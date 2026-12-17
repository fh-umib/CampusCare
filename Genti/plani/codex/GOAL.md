# GOAL: UMIB campus in 3D, from empty folder to web page, in one run

You are GPT-6.3 Astra in Codex CLI on Windows 11. Work alone until every box in section 9 is true. Nobody reviews stages. The owner looks only at the end.

**What it is for.** A university museum page. A visitor flies over the campus of University "Isa Boletini" in Mitrovica, lands at the faculty FIMK, taps it and enters its museum hall. On 20 December it is shown to a jury for about 30 seconds, on a projector and on their phones.

**What matters, in this order.** 1) FIMK is recognisable at once to a student who walks in every day. 2) It runs smoothly on a normal phone. 3) It looks calm and real, like an architect's model in late-afternoon light. 4) Everything else.

---

## 1. Rules

1. Write only inside this folder. Do not read other folders on this PC, except Blender and Node themselves.
2. No downloads, no package installs, no web search, no online services. Everything you need is here. If something is missing, build it yourself or leave it out and write it in `REPORT.md`.
3. Pictures and video frames in `refs/` may come from anywhere: the team, UMIB, Google, social media. Study all of them closely, more angles mean a better model. The model itself is yours: build it from `data/` and what you see, with no imported 3D meshes or map tiles.
4. `refs/` is for **looking only**. Never use those pictures as textures, never copy them into `out/` or `site/`. All materials are your own: plain colours, procedural, or small textures you bake.
5. No git commits, pushes, branches or pull requests.
6. No people, no readable car plates, no university logo. The sign above the FIMK door is a plain blue plate with the text `FIMK`.
7. This runs overnight and nobody is there to answer. Do not stop to ask. Choose the simplest option that fits this file, and note the choice in `REPORT.md`.
8. Never say something works unless you ran it or looked at the picture.

## 2. What is in this folder

| Path | What |
|---|---|
| `data/campus_local.json` | Real outlines in metres: 5 campus buildings with floor counts, 293 city buildings, 87 paths and roads, campus boundary. x = east, y = north, z = up |
| `refs/` | **All pictures, in one folder**, about 120. The best ones are listed in section 3 |
| `refs-duplicates/` | Doubles and useless files. Ignore it |
| `checks/` | Ready commands, tested in this sandbox: `check_glb.py` (the automatic check), `build_site.cmd`, `view_site.mjs`. Do not edit them |
| `work/` | Your scripts, `.blend` files and test renders |
| `out/` | Finished files only |
| `site/` | A checkout of the website. Part B happens here. If it is missing, do part A and stop |

Blender 5.3.1, always without a window:

```
"C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --factory-startup --python-exit-code 1 --python work\build_campus.py
```

Plain `python` is **not** available in the sandbox. Use the one inside Blender, with the standard library and numpy only:

```
"C:\Program Files\Blender Foundation\Blender 5.3\5.3\python\bin\python.exe" -X utf8 checks\check_glb.py out\campus.glb data\campus_local.json
```

Tested on this PC inside the Codex sandbox: the `BLENDER_EEVEE` render works (about 8 s for a first frame), and so do the `.glb` export and H.264 video (`image_settings.media_type = "VIDEO"`, then `file_format = "FFMPEG"`, `ffmpeg.format = "MPEG4"`, `ffmpeg.codec = "H264"`). Cycles runs on the Intel Arc GPU through oneAPI. If EEVEE ever crashes, use Cycles with few samples.

## 3. Reference pictures

| File | Shows |
|---|---|
| `01-campus-aerial-from-west.jpg` | Whole campus. Left: the big building. Middle: **FIMK**. Right: the Rectorate. **Main reference** |
| `02-fimk-front-crop.jpg` | FIMK's full front, enlarged. **Count strips and panels here** |
| `73-video2023-0110`, `0135`, `0160`, `0185` | FIMK front and roof from the drone, sharp. **Best for proportions** |
| `73-video2023-0710`, `0735`, `0760`, `0785`, `0810` | FIMK's **whole back**, the wooden annex, the roof plant |
| `70-video2020-063s-STRAIGHT-DOWN` | All three buildings, roads, paving and park from straight above. **Use it for the ground and the roof outlines** |
| `42-greza-03`, `04`, `05`, `07`, `08`, `10`, `40` | FIMK at eye height, December 2026: entrance, left wing, box, paving. **Best for materials and small details** |
| `42-greza-02`, `09`, `17`, `19`, `28` | FIMK's box and right wing from the street |
| `42-greza-26`, `42-greza-41` | FIMK's two **end walls**: right wing, left wing |
| `10` to `14` | Older, smaller frames of FIMK's front, roof and back |
| `15`, `22`, `73-video2023-0485`, `0910`, `0935` | Campus from the Rectorate side, and from the north |
| `20`, `21` | The **big building** from straight above, and its own wooden annex. Not FIMK |
| `23`, `24`, `25` | The **big building** front and side. Not FIMK |
| `30`, `31` | Rectorate: front with the red obelisk, side |
| `40`, `42-greza-24`, `25`, `27`, `41` | Campus gate and its booth. Round stone plaza in the park |
| `50-…`, `60-…` | Found online by the team: UMIB's site, Google, social media. Mixed quality, some old |
| `70-`, `73-`, `79-video…` | Frames from UMIB's drone videos of 2020, 2023 and 2019. The number is the second in the video; in `73-` it is tenths of a second |

**Your first job, before any Blender work: analyse every picture in `refs/`.** Open each one, not only 01 to 41, and write `PICTURES.md`:

- A table: file, building, side, what it adds, how good it is. Skip doubles, interiors and old construction photos, and say so in one word.
- For each side of FIMK, the best two or three pictures to work from.
- What you learned that section 4 does not say or gets wrong: counts, proportions, materials, colours, small details. **What you can clearly see wins over section 4.** If two pictures disagree, the newer one wins.
- What no picture shows.

From `.mp4`, `.mov` or `.webm` files, save useful frames to `work/frames/` with Blender and analyse those too. If a file cannot be opened, list it and go on. Then start part A, and keep going back to these pictures while you model.

The big building and FIMK look alike. Do not mix them up: **FIMK is the lower one, between the big building and the Rectorate.** The sign above its door confirms it (`42-greza-08`): Fakulteti i Inxhinierisë Mekanike dhe Kompjuterike.

## 4. FIMK, read from the pictures

The outline is a long bar from north-west to south-east, about 115 m, with a box to the south-west (street side) and an annex to the north-east (parking side). Directions below are for someone standing in the park and looking at the front.

**Front**

- **Left wing:** 5 terracotta vertical panels with 4 recessed dark glass strips between them, full height. Each strip is 3 storeys of dark glass with a lighter blue-green band at each floor, and a cream panel at the bottom.
- **Link, right of the left wing:** cream frame, set back. A wide 2-storey window with a light band in the middle. Below it, the **main entrance**: an open recess with thin round white columns, glass doors behind, wide low steps, a ramp on the right. Blue sign plate above.
- **Projecting box:** the strongest shape. Two blank cream stone faces, with one narrow vertical glass slot between them, slightly off centre. It stands on white columns over a recessed glass ground floor, with a low terrace and railing. Its left and right sides have a very large dark glass opening in a thick cream frame. It is about one storey higher than the wings.
- **Right wing:** like the left one but longer. A thin sliver of terracotta in the corner beside the box, then 5 glass strips and 5 terracotta panels, taking turns, ending with a panel at the outer corner.
- White plinth along the bottom, with small low windows.

**Back**

- Terracotta walls with dark horizontal windows in 3 rows: 4 columns on the wing next to the big building, 5 on the other.
- Middle: a tall cream frame with very large dark glass; beside it a lower cream part with a wide 2-storey window and a narrow dark louvre panel.
- **Annex:** two separate volumes clad in brown wood panels on a white-grey base, with flat white roofs that slope slightly. Between them a lower light roof, glass doors and steps.

**Roof:** flat, grey-brown gravel, white parapet with a dark edge. A cream stair block above the middle. Two rows of white cooling units at the back, a few silver ducts, one unit on the left wing.

**Heights are not measured.** Wings are roughly 14 to 16 m to the parapet, the box one storey more. Solve it: place a camera that matches picture 01 using the known outlines of three buildings, then read the heights off the picture. Write the numbers you used in `REPORT.md`.

**End walls** (short sides of the wings, no ordinary windows on either)

- **Right wing** (`42-greza-26`): two blank terracotta faces, one standing slightly further out. Between them a narrow open stair recess, full height, cream inside, with landings and dark railings. White plinth.
- **Left wing** (`42-greza-41`): two blank terracotta faces with one narrow dark glass strip between them. A white service door at the bottom, near the back corner.

## 5. Everything else

| Part | Detail |
|---|---|
| Big building | Medium: same family as FIMK but taller. Cream box on columns in front, terracotta wings with glass strips, cream middle, wooden annex behind. No logo |
| Rectorate | Medium: two storeys, cream stone, square dark windows, dark glass pyramid on the roof, flat canopy, tall thin orange-red obelisk at the entrance |
| Dormitory, canteen | Simple: pale walls, rows of windows, grey-blue roof |
| City | Plain pale blocks from the outlines, 5 to 9 m high where the floor count is unknown, muted tiled-roof colour on the small ones. One joined mesh, or a few |
| Ground | Grass, park paths, round stone plaza, street, parking behind FIMK, square paving and lawns in front of the entrance. Soft fade to the horizon colour at the edge, no hard square |
| Trees | Two or three low-detail shapes, instanced. Autumn mix of green, ochre and rust, like picture 01. Rows along the two park paths |

**Look:** late-afternoon sun from the south-west, soft shadows, muted real colours sampled by eye from picture 01. Glass is dark and slightly reflective. No neon, no glow, no night, no lens flare, no toy look.

## 6. Part A: Blender

1. Write **one script**, `work/build_campus.py`, that builds everything from `data/` with named constants at the top. Running it again gives the same result. No hand edits.
2. First a rough version: all outlines raised to height, exported and passing the check. Copy it to `out/campus.glb`. **From then on `out/campus.glb` is always the best version that passes**, so there is always something to show.
3. Then FIMK in detail. Then the rest.
4. After each larger change, render the same five views to `work/views/` and **look at them**: A same view as picture 01, B as 02, C as 13, D at eye height in front of the entrance, E from straight above. Compare C also with `73-video2023-0710`, D with `42-greza-08`, E with `70-video2020-063s`. Put your render beside the reference, list the three biggest differences, fix them, repeat. Stop when the remaining differences would not be noticed by a student.
5. Export `out/campus.glb` and save `out/campus.blend`.

**Limits (the check enforces most of them)**

- Whole file 6 MB at most. 150,000 triangles, 120 draw calls, 25 materials. FIMK 60,000 triangles at most.
- Join parts that share a material. Do not make a separate object for every panel or window frame.
- Exactly one node with each name: `FIMK`, `BIG_BUILDING`, `RECTORATE`, `DORMITORY`, `CANTEEN`, `GROUND`, `ROADS`, `TREES`, `CITY`. Parts are children of these. The obelisk is its own node, `OBELISK`. Steps, ramps and terraces belong to `GROUND`.
- Buildings stay within 3 m of their map outline. Apply rotation and scale before export.
- No Draco, Meshopt or KTX2 compression: the page has no decoder for them. JPEG or WebP textures, 1024 px at most, only where they earn their size.
- No faces fighting for the same plane, no flipped normals, no floating parts. Write your own test for these in `work/` and run it.

**Flight video:** `out/flight.mp4`, 1920 × 1080, 30 fps, H.264, 12 to 15 s, 25 MB at most, no sound. Start high over the park looking east at all three buildings, sink and turn towards FIMK, glide along its front, end in front of the entrance, as if about to walk in. One smooth move, slow at both ends. Save the same camera path as `out/camera_path.json`: a list of `{t, position, target}` with t from 0 to 1, in the coordinates of the exported file (y up). This video is also the backup for the pitch, so it must look good by itself.

Also render `out/poster.jpg`, 1600 × 900: the best still of the campus.

## 7. Part B: the web page

Only when part A passes. Work in `site/`, a React 19 + Vite 6 + TypeScript website. `three` is already installed. Use `three` with `three/addons` only, no other package.

Create only these files:

```
site/frontend/public/models/campus-v1.glb                       copy of out/campus.glb
site/frontend/public/models/campus-v1.jpg                       poster, 200 KB at most
site/frontend/src/pages/museum/campus3d/Campus3D.tsx            default export
site/frontend/src/pages/museum/campus3d/campusScene.ts          three.js code, no React
site/frontend/src/pages/museum/campus3d/cameraPath.ts           points from out/camera_path.json
site/frontend/src/pages/museum/campus3d/campus3d.css            class names start with mz3d-
```

If `Campus3D.tsx` already exists, it is a teammate's empty stand-in: replace it. **Do not edit any other file in `site/`.** A teammate connects the component to the page. The agreement with them is exactly this:

```ts
type Campus3DProps = {
  /** The visitor chose FIMK. The page decides where to go. */
  onOpenFimk: () => void;
  /** 3D cannot run here. The page shows the drawing instead. Called at most once. */
  onFail: (reason: 'no-webgl' | 'load-error' | 'timeout') => void;
};
export default function Campus3D(props: Campus3DProps);
```

Behaviour:

- Poster first, then the model with a small progress text, then the flight plays once. A visible button `Kalo fluturimin` skips it.
- After the flight: drag to look around, pinch or wheel to zoom, with limits so that nobody ends up under the ground or lost in the city. On a phone, one finger still scrolls the page: use `touch-action: pan-y`, and two fingers turn the model.
- FIMK reacts to hover and has a small label `FIMK`, always readable. Tapping the building or the label calls `onOpenFimk()`. A tap is not a drag.
- A real HTML button `Hyr në FIMK` under the canvas does the same, for keyboard and screen readers. The canvas has `role="img"` and a short Albanian description.
- `prefers-reduced-motion`: no flight, start at the last camera point.
- `onFail` when WebGL is missing, the model fails to load or is not a GLB (this host answers unknown addresses with `index.html` and status 200, so check the first four bytes are `glTF`), or nothing is ready after 20 s.
- Pixel ratio 2 at most, 1.5 on small screens. Render only when something moves. Pause when the tab is hidden or the canvas is off screen.
- On unmount free everything: frames, listeners, geometries, materials, textures, controls, renderer. React StrictMode mounts twice in development: no second canvas, no leak.
- Small line under the canvas: `Model i thjeshtuar. Të dhënat e hartës: © OpenStreetMap contributors`, linked to `https://www.openstreetmap.org/copyright`.
- All visible text in Albanian with correct ë and ç. Type and colours come from the museum's own CSS variables in `museum.css` (`--mz-paper`, ink, green). Works in its light and dark theme.

Check it with the ready commands, from the main folder:

```
checks\build_site.cmd
node checks/view_site.mjs /muzeu/kampusi 5
```

- `npm run build` and the Vite dev server fail in this sandbox, because esbuild may not list the user folder. That is not your bug. `build_site.cmd` does the same work another way.
- `view_site.mjs` opens the built site in headless Edge at 1440 × 900 and 375 × 812 and saves both pictures in `work/web/`. It renders without a graphics card, so it is slow: judge the look and the errors there, not the speed.
- Nothing shows your component yet. For testing, load it with `React.lazy` from a temporary page, confirm in the build output that `three` is in its own chunk, look at the pictures, then undo the temporary page. The build also changes `site/frontend/tsconfig.tsbuildinfo`; that is fine.
- Speed on real phones cannot be tested here. Say so in `REPORT.md`.

## 8. Keep going, and leave a trail

- Keep `PROGRESS.md` short and current: done, doing, next, numbers. If you are interrupted, read it first and continue from there. Never start over.
- Order if usage runs low: picture analysis → rough model → FIMK detail → flight video → web page → the rest of the campus.
- Same error three times: change the approach.
- `work/` may be messy. `out/` may not.

## 9. Done means all of this

- [ ] `check_glb.py` on `out/campus.glb` prints that all checks passed
- [ ] `PICTURES.md` covers every file in `refs/`
- [ ] Renders A to E exist, and you looked at each one beside its reference
- [ ] Counted in your own render: left wing 5 panels and 4 glass strips, right wing 5 and 5 plus the thin sliver, back windows in 3 rows with 4 and 5 columns, both end walls as in section 4
- [ ] `out/flight.mp4` plays, has the right length and size, and you looked at frames from its start, middle and end
- [ ] `out/poster.jpg`, `out/camera_path.json` and `out/campus.blend` exist
- [ ] `build_site.cmd` ends with `SITE BUILD OK`, `view_site.mjs` shows no page error, and only the six listed files were added or replaced in `site/`
- [ ] `REPORT.md`, one page: what was built, numbers against the limits, heights used, what was guessed, what was **not** tested, and the three weakest points
