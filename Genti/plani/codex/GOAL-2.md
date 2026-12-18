# GOAL 2: make it look real

You are GPT-6.3 Astra. You finished `GOAL.md` in 24 minutes. The shapes and counts are good. The owner's verdict: **"I need it more realistic. Better graphics, better materials, better lighting, colours."** He also wants a different flight and the real sign over the door.

This round is about **quality, not speed**. You have the whole night. Nobody is there to answer, so do not stop to ask. Do not finish early: work until a person could take a frame of the video for a real photo at first glance, or until you can prove with pictures that three more rounds changed nothing visible.

Everything in `GOAL.md` still holds, except where this file says otherwise. Where they disagree, **this file wins**. The first version is saved in `v1/`. Never change that folder. Use it for before-and-after comparisons.

---

## 1. What changes

| Was | Now |
|---|---|
| Flight starts high over the park | Starts **outside the campus gate** and drives in, see section 3 |
| Sign `FIMK` over the door | The **real sign**, see section 4 |
| No logo anywhere | The real signs carry the university's round seal, so redraw the real one exactly, see section 4 |
| Video rendered with EEVEE | Video and poster rendered with **Cycles** on the GPU |
| One model for everything | One script, **two outputs**: a rich film scene, and a light web model |
| Own materials only | You may also use everything in `assets/` (free CC0 files, put there by the owner). If `assets/` is missing or empty, build your own and say so in the report |
| 6 MB, 150,000 triangles, 120 draws, 25 materials | **10 MB, 250,000 triangles, 150 draws, 35 materials.** `checks/check_glb.py` already knows this |
| The page flies through the 3D model, then you look around | **New page flow, see section 8:** look at the campus from above, tap FIMK, the film plays, choose a faculty |
| Six files in `site/` | The list in section 8 |

Pictures in `refs/` are still for **looking only**: never as textures, never copied to `out/` or `site/`. Still no people and no readable car plates.

## 2. What is wrong now

These were found by putting your renders beside the photos. Fix every line. Find the ones that are missing here yourself.

**Light and colour**

1. Shadows are strongly blue. The car park behind FIMK and the court of the big building look like **water**. Real shadows are soft, dark and nearly neutral.
2. The light is flat and grey, with no feeling of a time of day. Wanted: low warm sun from the south-west, long soft shadows, a real sky with thin clouds, like `42-greza-05`, `42-greza-08` and `42-greza-19`.
3. A white fog ring starts right behind the campus and swallows the town. In photo 01 the air is clear, with only a little haze on the hills.
4. The cream stone is too white. In the photos it is a **warm tan**, with clear, thin, dark joints between the panels.
5. The terracotta has two different colours: salmon in front, dark brown-red like brick at the back (view C). It is one material: matt, warm red-orange panels with thin dark joints and tiny differences from panel to panel.

**Glass**: the thing that gives it away most

6. Every pane is the same flat blue-grey. Real glass here is dark and mirrors the sky, the clouds, the evening light and the building opposite. Look at `42-greza-08`: in one window you see the sunset, in the next the projecting box.
7. Every pane must sit at a very slightly different angle (a few tenths of a degree), so that reflections break from pane to pane. Behind the glass: a dim interior with floor edges, some blinds, a few ceiling lights.
8. The light bands at each floor are too pale and too even.

**FIMK**

9. The entrance recess is far too shallow and too bright. In `42-greza-08` and `42-greza-04` it is a **deep dark passage**: dark ceiling with small round lamps, several columns one behind the other, dark glass on the right and far at the back.
10. Missing small things at the entrance: the thin lamp post, the round wooden bin, the benches with iron legs, the bike rack, the red alarm box, the notice board. Small real things make it believable.
11. The tops of the end panels show red on the roof. The parapet is white with a dark metal edge.

**Other buildings**

12. Rectorate pyramid: four flat sides of dark, almost black glass with thin frames. Yours is light blue and looks round.
13. Rectorate end wall: separate square windows on both sides of a dark recessed middle (`79-video2019-010s`, `42-greza-15`), not long strips.
14. The plaza in the park is a clear shape: a round sun, an open book, and a pointed shield below, with `UMIB` in white stones (`79-video2019-030s`, `70-video2020-063s`). Make it recognisable from the air.
15. The gate is a placeholder. The flight now starts there, so it must become one of the best parts of the model, see section 3.

**Ground and plants**

16. Grass is a blurred green carpet. Real grass here is short, patchy, green and brown, with bare earth at the edges and **fallen leaves** (`42-greza-12`, `42-greza-26`).
17. Trees are toy shapes in bright red and orange. Use real trees with trunks, branches and leaves. Colours: mostly dull green and ochre, a little rust. Mix sizes. Include small dark conifers and thin young trees with bare branches.
18. Paving is clean and even. Real slabs differ in tone, some are stained, the joints are dark with earth and moss, and darker bands cross them (`42-greza-08`, `42-greza-34`). The footpath along the road is grey herringbone brick (`42-greza-27`).
19. The road needs asphalt grain, patches, kerbs, drain covers, white lines and the zebra crossing.
20. No cars, street lamps, hedges, flag poles or sign boards, so the place looks abandoned. Add them. Cars: 8 to 12 simple but good ones in the real parking places, in grey, white, black and dark blue, plates blank.

**Background**

21. The town is a few pale boxes with empty grass between them. In photo 01 a **dense town** starts right behind the campus: red tiled roofs, white and grey houses, rows of white blocks with 8 to 12 floors. Give houses pitched roofs, windows and different plaster colours. Fill gaps beyond the map data with believable houses out to the hills.
22. The hills are grey paper shapes with sharp peaks. Real ones are long, rounded and wooded, with one taller cone-shaped hill in the north-west (`70-video2020-036s`).

## 3. The new flight

The owner's words: it should start at the real entrance of the campus, pass the Rectorate, then turn right to FIMK.

The road runs straight from the gate into the campus. Driving in, the **Rectorate is on the left and FIMK is on the right**. See `42-greza-27` (the gate from outside), `73-video2023-0035` (the gate and the road) and `70-video2020-063s` (the gate is at the left edge).

| Seconds | Camera |
|---|---|
| 0 to 4 | Outside the gate on the road, about 2.5 m high, looking in, close to the view of `42-greza-27`. The lettering on the beam is readable. The barrier **opens** while the camera starts to move |
| 4 to 7 | Through the gate, under the beam, booth on the right. Never through a solid part |
| 7 to 12 | Along the road, rising gently to about 6 m. The view turns a little left to the Rectorate with its red obelisk, flags and dark pyramid. FIMK's right wing and box grow ahead on the right |
| 12 to 17 | Past FIMK's projecting box, with the reflections moving over its glass. Then a wide smooth **turn to the right** into the entrance court, sinking to about 2 m |
| 17 to 21 | Slowly across the paving to the steps. Ends in front of the entrance with the whole sign readable and the dark passage behind, as if about to walk in. Holds for one second |

- 20 to 22 seconds, 1920 × 1080, **24 fps**, H.264, high quality, 60 MB at most, no sound.
- One smooth move, like a good drone pilot: slow at both ends, no jerk at the turn, horizon always level, lens about 24 to 28 mm. Plot speed and turning rate per frame and remove every spike.
- Light motion blur. A little depth of field at most.
- Write the same path to `out/camera_path.json` in the old format. The web page plays the film itself, not this path, see section 8.

**The gate**, from `42-greza-22`, `24`, `25`, `27` and `40-gate`: a long beam clad in light grey metal panels with visible joints, on round columns. Raised metal letters in two lines: `UNIVERSITETI I MITROVICËS - UNIVERSITY OF MITROVICA` and below it `"ISA BOLETINI"`, with the round seal on the left. Dark slanted screens at the side. A small booth with windows, a dark roof edge and an air conditioner. Red barrier posts with a white arm. Lamp post, kerbs, herringbone footpath, bushes.

## 4. The signs

**Over FIMK's door** (`42-greza-08`, `42-greza-04`). Dark blue plate, about 2.9 times as wide as high, with a round light metal seal on the left and white text, left-aligned, on three lines:

```
- Fakulteti i Inxhinierisë Mekanike
  dhe Kompjuterike
- Fakulteti Ekonomik
```

Exactly these words, with correct ë. Same place and size as in the photo: above the single column, under the long window. A clean sans-serif font that is already on this PC. Convert it to geometry or bake it into a texture. It must be sharp in the last second of the video and on the web page at phone size.

**Over the big building's door** (`42-greza-36`): the same plate with four lines: `- Fakulteti i Teknologjisë Ushqimore`, `- Fakulteti i Gjeoshkencave`, `- Fakulteti i Edukimit`, `- Fakulteti Juridik`.

**The logo is the real university logo, not a simplified one.** Reference: `refs/43-umib-logo.jpg` (left: the clean line version, middle and right: how it looks on the building), also `42-greza-21`, `42-greza-30` and `42-greza-23`. Redraw it exactly as clean vector shapes:
- Outer ring, white, with dark blue-grey capitals running round it: `UNIVERSITETI • ISA BOLETINI • UNIVERSITY` over the top, `MITROVICË` at the bottom with three small stars on each side.
- Inner disc, blue-grey. In it, in white: an open book with several pages on each side, a half sun rising behind it, and below it a wide pointed shield like a cut diamond, with thin lines running to the point.

Where it goes:
- **Gate:** the same drawing, all in polished metal. Raised, mirror-like, no blue and no white (`42-greza-27`).
- **Both door signs:** white ring, blue middle, on the dark blue plate (`42-greza-36`).
- **Red column of the Rectorate:** white and blue-grey, with the raised dark letters above it: `UNIVERSITETI - UNIVERSITY`, `"ISA BOLETINI"`, `MITROVICË` (`42-greza-30`).
- **Front of the big building's box** (`73-video2023-0110`).

Compare each one with the reference at full size. Any student here knows this logo and sees a wrong one at once.

The web page's small label stays `FIMK`.

## 5. How to make it real

**Film scene (no limits except memory and time)**

- `work/build_campus.py` stays the single source. Put things that are only for the film in a collection called `FILM`, which is never exported.
- **Sky:** light the scene with one real sky from `assets/` plus a matching sun lamp in the same direction. Turn it so that the sun stands in the south-west and the entrance court gets warm light. Try both skies on the same frame, then choose.
- **Materials:** colour, roughness and bump for everything the camera comes close to. Nothing is perfectly clean, flat or one colour. Vary each panel and slab a little in tone and roughness. Add faint dirt near the ground, under window sills and at the joints.
- **Edges:** a small bevel on stone, frames, steps and kerbs, so that edges catch the light.
- **Real depth:** panel joints, window frames, reveals, handrails and the sign plate have thickness.
- **Plants:** real tree and grass models, instanced, with random size, rotation and tint. Full grass only near the camera path.
- **Colour:** AgX, natural contrast, exposure like a good phone photo. Compare with the photos, not with other renders.

**Cycles on this laptop, measured on your first scene:** Intel Arc 140V through oneAPI, 1920 × 1080, 96 samples with denoising, 25 s for a frame over the park and 46 s in front of the entrance.

- Budget: **45 s per frame on average, 7 hours at most for the whole video.** Measure five frames along the path before you start the long render, and lower samples, light bounces or grass until it fits.
- Render single PNG frames to `work/film_frames/` in a background process, skipping frames that exist, so an interruption costs nothing. Look in on it regularly. Build the MP4 from the frames at the end, with Blender.
- First render 24 frames in a row from two places and check them for **flicker** and crawling noise.

**Web model**

- Bake what makes it look real and costs a phone nothing: soft shadows and bounced light from Cycles into one or two textures on a second UV set, for the ground and FIMK first.
- Good small tiling textures for stone, terracotta, paving, asphalt and grass, 512 to 1024 px, WebP.
- Reflections from a small blurred version of the same sky, `campus-v1-env.hdr`. Filmic tone mapping. The sun in the same direction as in the film.
- Trees as a few crossed leaf cards with soft edges, not solid lumps.
- The web page should look like the same place at the same hour as the film. Your code refuses files over 6 MB: raise that to 10.
- The web model is now seen **from above, from every side**. Put the quality where that view needs it: roofs with their real plant and gravel, all three buildings, the gate, the park with its plaza, roads, car parks, trees, the near town. Bake light for all of it, not only for FIMK.

## 6. Order of work

1. Read `PROGRESS.md`, then this file. Open the photos named here again, **one by one at full size**, not only as small sheets. Note in `work/REVIEW-2.md` what you see in each that your model lacks.
2. New camera path with a quick EEVEE preview, `out/flight_preview.mp4`. Check it from start to end. From then on there is always a new video to show.
3. Signs and gate. Then light and sky. Then glass, stone, terracotta, paving. Then plants and ground. Then town and hills. Then the small things.
4. Review rounds in Cycles on eight fixed views, at full size, each beside its photo:

| View | Beside |
|---|---|
| Gate from outside | `42-greza-27` |
| Rectorate from the road | `42-greza-20`, `73-video2023-0085` |
| FIMK box and right wing from the street | `42-greza-28` |
| Court with the box | `42-greza-05` |
| Entrance, end of the flight | `42-greza-08` |
| FIMK back | `73-video2023-0710` |
| FIMK front from the air | `73-video2023-0135` |
| Whole campus | `01-campus-aerial-from-west` |

   In each round, write the **five things that most give it away as computer-made**, fix them, render again. At least **six rounds**. Judge like a strict photographer who wants to prove it is fake. Crop into details too: one window, one corner, one step, one tree.
5. Long Cycles render of the video. While it runs, build the web model and the page, as long as that does not slow the render much.
6. Poster in Cycles, 1920 × 1080: the best frame of the court with the sign.
7. Final checks, then the report.

Update `PROGRESS.md` after every step. If you are interrupted, continue from there. If usage or time runs low: video first, web page second, views from behind last.

## 7. Done means all of this

- [ ] `out/flight.mp4` follows section 3, is rendered in Cycles, and you looked at a frame from every second of it
- [ ] The barrier opens, the camera touches nothing, and the speed has no jumps
- [ ] In the last second the sign can be read word for word, and it matches section 4 letter by letter
- [ ] All 22 points of section 2 are fixed. `work/REVIEW-2.md` names for each one the render that proves it
- [ ] At least six review rounds are written down, with pictures in `work/rounds/`
- [ ] `out/before-after.jpg`: five pairs, `v1` beside now, and the photo beside them
- [ ] `check_glb.py` passes on `out/campus.glb`, and the counts of `GOAL.md` section 9 are still right
- [ ] `out/poster.jpg`, `out/camera_path.json` and `out/campus.blend` are new and belong to the same version of the model
- [ ] `build_site.cmd` ends with `SITE BUILD OK`, the page has no errors at both sizes, and you went through the whole flow of section 8 in Edge at both sizes, with a picture of each step in `work/web/`
- [ ] The view from above was compared with `01-campus-aerial-from-west` and `73-video2023-0135` in at least three rounds, from four sides
- [ ] Only the files listed in section 8 were changed in `site/`
- [ ] `REPORT.md` is rewritten: what changed, numbers, which files from `assets/` were used, what was not tested, and the five weakest points, honestly

## 8. The web page: from above, film, choice

This is what the owner wants to reach in the end, for everybody to see: **very realistic, on the website.** It replaces the page behaviour in `GOAL.md` section 7 (the list that starts with "Poster first"). Everything else there still holds.

**Step 1, from above.** Poster, then the 3D model, seen from a drone's height with the whole campus in the frame. It turns slowly by itself until the visitor touches it. Drag spins it **all the way round**, wheel or pinch zooms, a limited tilt. Never under the ground, never lost in the town. On a phone one finger sideways spins, up and down still scrolls the page. There is no 3D flight at the start any more.

**Step 2, tap FIMK.** Only FIMK can be chosen. It lights up gently on hover and has its label `FIMK`, always readable. The button `Hyr në FIMK` under the picture does the same.

**Step 3, the film.** The camera glides towards the gate for about one second while the picture fades into the film, which begins outside the gate. The film fills the same frame and ends at FIMK's entrance.
- Muted, `playsInline`, started by the tap. Begin loading it quietly once the model is ready, so it starts at once.
- A button `Kalo videon` jumps to step 4.
- If the film fails or does not start within 4 seconds, go to step 4. Nobody gets stuck.
- With `prefers-reduced-motion`, skip the film and go to step 4.

**Step 4, the choice.** The last frame stays, as a sharp still that matches the film's end exactly, with no jump. Over it, two large buttons, named as on the sign:
- `Fakulteti i Inxhinierisë Mekanike dhe Kompjuterike` calls `onOpenFimk()`
- `Fakulteti Ekonomik` calls `onOpenEkonomik()`. If the page does not pass that function, the button is shown disabled with the small text `së shpejti`
- `Kthehu te kampusi` goes back to step 1, at the same view as before

The buttons must be readable on the picture, at least 44 px high, reachable by keyboard, with the focus moved to the first one. They must not cover the sign. On a phone they may sit under the picture.

**The agreement with the teammate grows by one optional line**, the rest is unchanged:

```ts
onOpenFimk: () => void;
onOpenEkonomik?: () => void;
onFail: (reason: 'no-webgl' | 'load-error' | 'timeout') => void;
```

**Files in `site/`, all paths below `site/frontend/`:**

| File | Limit |
|---|---|
| `public/models/campus-v1.glb` | 10 MB |
| `public/models/campus-v1.jpg`, poster **from above**, same view as the first 3D frame | 300 KB |
| `public/models/campus-v1-env.hdr`, if used | 1 MB |
| `public/models/campus-v1-film.mp4`, 1080p | 14 MB |
| `public/models/campus-v1-film-720.mp4`, for phones | 6 MB |
| `public/models/campus-v1-entrance.jpg`, last frame of the film | 350 KB |
| `src/pages/museum/campus3d/Campus3D.tsx`, `campusScene.ts`, `campus3d.css` | |
| `src/pages/museum/campus3d/cameraPath.ts` | Delete it if nothing uses it |

Both films: H.264, `yuv420p`, fast start, no sound track. `ffmpeg` is installed on this PC. Until the Cycles film is ready, build and test the page with `out/flight_preview.mp4`, then swap in the real one.

**Priority:** 1. the film, 2. the view from above, 3. the page flow. All three are needed.

## 9. Last fixes, after focus 7 and drive 1

Gate, entrance and route are approved: keep their look, framing and start. Usage is limited, so work in this order, with few and small test renders, and write every finished step into `PROGRESS.md`.

1. **`work/render_film.cmd` first.** It renders the film from a saved, self-contained `.blend` to `work/film_frames/`, skips frames that exist, and builds the MP4 at the end. The owner can start it with a double click, so the long render needs no usage from you. Test it on three frames and write the seconds per frame into `PROGRESS.md`.
2. **Rectorate** (`42-greza-20`, `21`, `29`, `30`): it is a yellow box now. Paler grey-cream stone, real windows with depth, the dark canopy with the blue letters `Rektorati`, the wide red column that narrows to the top with the logo and lettering, five flags, hedges, cars in front.
3. **Camera, frames 205 to 240:** a lamp post cuts through the picture and only lawn is visible. Turn back to FIMK sooner and keep posts out of the near view.
4. **Lawn:** behind the first metres it looks like smooth green felt. Short, patchy, brown-green, with leaves and worn edges everywhere the camera looks.
5. **Colours:** stone a little less yellow; tiles less orange, more brown-red (`44-gate-from-street`, `42-greza-19`). Remove the white band under FIMK's roof edge: in the photos there is only a thin dark line.
6. **Life:** 8 to 12 parked cars with blank plates, a few larger bare trees, thin streaky clouds as in `42-greza-08`.
7. **Logo on the door signs:** bright blue middle with white **lines**, as in `45-umib-logo-blue`. The text round the ring stays as in `43-umib-logo`.
8. **Gate letters** bolder, as in `42-greza-27`.

Then one look at eight frames along the route, start the film with the script, and build the view from above and the page (section 8) while it renders. The fence and pillars on the street (`44-gate-from-street`) only matter for the view from above: simple is enough.

**Seen in `work/rounds/round1`, add to the list above:**
- **Flags must be right or not there.** The eagle on the Albanian flag and the map on Kosovo's are blobs now. Draw them correctly: this is shown in Kosovo, and everybody will look.
- **Cars** look like toys. Softer bodies, real wheels, dark glass, reflections. If they stay toys, keep them far from the camera.
- **View from above** (it opens the web page, so it counts as much as the film): the park is too empty and its lawn one flat green. Many more trees in rows along the paths, the plaza in clear shapes with `UMIB`, worn grass, cars on the road. The white blocks behind are copies of each other: fewer, different heights, balconies, some further away. The hills are too green and bumpy: longer, softer, hazier, brown-grey in December.
- **FIMK back:** tiles are darker and redder than at the front. One material.
- **Box view:** a bare tree stands right in front of the lens. Move it.
