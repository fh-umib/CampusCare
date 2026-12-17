"""Turns the OpenStreetMap file into plain metres for Blender.

Usage: python make_campus_data.py <umib-campus-osm.geojson> <campus_local.json>
Frame: x = metres east, y = metres north, z = up. Origin = ORIGIN below.
"""
import json
import math
import sys

ORIGIN = (42.8818, 20.8592)  # lat, lon, between the two faculty buildings
NAMES = {
    "way/699897396": "FIMK",
    "way/595915497": "BIG_BUILDING",
    "way/699897395": "RECTORATE",
    "way/808529484": "DORMITORY",
    "way/808529485": "CANTEEN",
}
LEVELS = {"FIMK": 4, "BIG_BUILDING": 6, "RECTORATE": 2, "DORMITORY": 5, "CANTEEN": 2}
CITY_RADIUS = 420  # metres

KX = 111320 * math.cos(math.radians(ORIGIN[0]))
KY = 111080  # metres per degree of latitude near 42.9 N


def metres(point):
    lon, lat = point[:2]
    return [round((lon - ORIGIN[1]) * KX, 2), round((lat - ORIGIN[0]) * KY, 2)]


def centre(ring):
    return [sum(p[0] for p in ring) / len(ring), sum(p[1] for p in ring) / len(ring)]


def main(source, target):
    features = json.load(open(source, encoding="utf-8"))["features"]
    out = {
        "attribution": "© OpenStreetMap contributors, ODbL 1.0 (openstreetmap.org/copyright)",
        "frame": "x east, y north, z up, metres",
        "origin_lat_lon": ORIGIN,
        "campus_buildings": {},
        "city_buildings": [],
        "paths": [],
        "campus_boundary": None,
    }
    for f in features:
        p, g = f["properties"], f["geometry"]
        if g["type"] == "LineString":
            line = [metres(c) for c in g["coordinates"]]
            if any(math.hypot(*c) < CITY_RADIUS for c in line):
                out["paths"].append({"kind": p.get("highway"), "line": line})
            continue
        if g["type"] != "Polygon":
            continue
        ring = [metres(c) for c in g["coordinates"][0]][:-1]
        if f["id"] in NAMES:
            name = NAMES[f["id"]]
            out["campus_buildings"][name] = {"osm": f["id"], "levels": LEVELS[name], "outline": ring}
        elif p.get("amenity") == "university":
            out["campus_boundary"] = ring
        elif p.get("building") and math.hypot(*centre(ring)) < CITY_RADIUS:
            levels = p.get("building:levels")
            out["city_buildings"].append({"levels": float(levels) if levels else None, "outline": ring})
    json.dump(out, open(target, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print({k: len(v) for k, v in out.items() if isinstance(v, (list, dict))})


main(sys.argv[1], sys.argv[2])
