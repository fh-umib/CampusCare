"""Checks campus.glb against the limits in GOAL-2.md. Plain Python, nothing to install.

Usage: python check_glb.py <campus.glb> <campus_local.json>
Exit code 0 = every check passed.
"""
import json
import struct
import sys
from pathlib import Path

REQUIRED = ["FIMK", "BIG_BUILDING", "RECTORATE", "DORMITORY", "CANTEEN", "GROUND", "ROADS", "TREES", "CITY"]
MAX_MB, MAX_TRIANGLES, MAX_DRAWS, MAX_MATERIALS, MAX_FIMK_TRIANGLES = 10, 250_000, 150, 35, 120_000
HEIGHTS = {"FIMK": (12, 24), "BIG_BUILDING": (20, 36), "RECTORATE": (6, 18), "DORMITORY": (14, 26), "CANTEEN": (5, 15)}
TOLERANCE = 3.0  # metres the model may stick out of the OpenStreetMap outline

results = []


def check(ok, text):
    results.append(ok)
    print(("PASS  " if ok else "FAIL  ") + text)


def multiply(a, b):
    return [[sum(a[i][k] * b[k][j] for k in range(4)) for j in range(4)] for i in range(4)]


def local_matrix(node):
    if "matrix" in node:
        m = node["matrix"]
        return [[m[c * 4 + r] for c in range(4)] for r in range(4)]
    tx, ty, tz = node.get("translation", (0, 0, 0))
    x, y, z, w = node.get("rotation", (0, 0, 0, 1))
    sx, sy, sz = node.get("scale", (1, 1, 1))
    return [
        [(1 - 2 * (y * y + z * z)) * sx, 2 * (x * y - z * w) * sy, 2 * (x * z + y * w) * sz, tx],
        [2 * (x * y + z * w) * sx, (1 - 2 * (x * x + z * z)) * sy, 2 * (y * z - x * w) * sz, ty],
        [2 * (x * z - y * w) * sx, 2 * (y * z + x * w) * sy, (1 - 2 * (x * x + y * y)) * sz, tz],
        [0, 0, 0, 1],
    ]


def main(glb_path, data_path):
    raw = Path(glb_path).read_bytes()
    magic, version, _ = struct.unpack("<4sII", raw[:12])
    length, kind = struct.unpack("<I4s", raw[12:20])
    check(magic == b"glTF" and version == 2 and kind == b"JSON", "valid GLB, glTF version 2")
    doc = json.loads(raw[20 : 20 + length])
    nodes, meshes, accessors = doc.get("nodes", []), doc.get("meshes", []), doc.get("accessors", [])

    size = len(raw) / 1024 / 1024
    check(size <= MAX_MB, f"file size {size:.2f} MB (limit {MAX_MB})")
    outside = [x["uri"] for x in doc.get("images", []) + doc.get("buffers", []) if not x.get("uri", "data:").startswith("data:")]
    check(not outside, f"no outside files {outside}")
    extra = set(doc.get("extensionsRequired", [])) - {"KHR_texture_transform", "EXT_texture_webp"}
    check(not extra, f"no extension that needs an extra decoder {sorted(extra)}")
    count = len(doc.get("materials", []))
    check(count <= MAX_MATERIALS, f"{count} materials (limit {MAX_MATERIALS})")

    def triangles(mesh):
        total = 0
        for p in mesh["primitives"]:
            index = p.get("indices", p["attributes"]["POSITION"])
            total += accessors[index]["count"] // 3
        return total

    def walk(index, parent, visit):
        node = nodes[index]
        world = multiply(parent, local_matrix(node))
        visit(node, world)
        for child in node.get("children", []):
            walk(child, world, visit)

    identity = [[float(i == j) for j in range(4)] for i in range(4)]
    scene_roots = doc["scenes"][doc.get("scene", 0)]["nodes"]
    found, draws, total = {}, 0, 0

    def collect(node, world):
        nonlocal draws, total
        if node.get("name") in REQUIRED:
            found.setdefault(node["name"], []).append((node, world))
        if "mesh" in node:
            mesh = meshes[node["mesh"]]
            draws += len(mesh["primitives"])
            total += triangles(mesh)

    for root in scene_roots:
        walk(root, identity, collect)
    check(total <= MAX_TRIANGLES, f"{total} triangles drawn (limit {MAX_TRIANGLES})")
    check(draws <= MAX_DRAWS, f"{draws} draw calls (limit {MAX_DRAWS})")
    for name in REQUIRED:
        check(len(found.get(name, [])) == 1, f"exactly one node named {name}")

    outlines = json.load(open(data_path, encoding="utf-8"))["campus_buildings"]
    for name, (low, high) in HEIGHTS.items():
        if len(found.get(name, [])) != 1:
            continue
        node, world = found[name][0]
        xs, ys, zs, tris = [], [], [], [0]

        def measure(n, w):
            if "mesh" not in n:
                return
            mesh = meshes[n["mesh"]]
            tris[0] += triangles(mesh)
            for p in mesh["primitives"]:
                a = accessors[p["attributes"]["POSITION"]]
                for cx in (a["min"][0], a["max"][0]):
                    for cy in (a["min"][1], a["max"][1]):
                        for cz in (a["min"][2], a["max"][2]):
                            v = [sum(w[r][c] * q for c, q in enumerate((cx, cy, cz, 1))) for r in range(3)]
                            xs.append(v[0]), zs.append(v[1]), ys.append(-v[2])  # glTF: y up, north = -z

        measure(node, world)
        for child in node.get("children", []):
            walk(child, world, measure)
        if not xs:
            check(False, f"{name} has no geometry")
            continue
        check(low <= max(zs) <= high, f"{name} top at {max(zs):.1f} m (expected {low} to {high})")
        check(-2 <= min(zs) <= 1, f"{name} stands on the ground (lowest point {min(zs):.1f} m)")
        ox, oy = zip(*outlines[name]["outline"])
        # Boxes of rotated parts are larger than the parts. Apply rotation and location in Blender before export.
        worst = max(abs(min(xs) - min(ox)), abs(max(xs) - max(ox)), abs(min(ys) - min(oy)), abs(max(ys) - max(oy)))
        check(worst <= TOLERANCE, f"{name} matches its map outline (largest difference {worst:.1f} m, limit {TOLERANCE})")
        if name == "FIMK":
            check(tris[0] <= MAX_FIMK_TRIANGLES, f"FIMK uses {tris[0]} triangles (limit {MAX_FIMK_TRIANGLES})")
            check(tris[0] >= 1500, f"FIMK is more than a box ({tris[0]} triangles)")

    print(f"\n{sum(results)} of {len(results)} checks passed")
    return 0 if all(results) else 1


sys.exit(main(sys.argv[1], sys.argv[2]))
