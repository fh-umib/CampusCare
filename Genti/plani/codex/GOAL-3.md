# GOAL 3: the last step to real

Your saved scene was opened, measured against the photos and tested on a copy. This file says what to change, in order of effect. It replaces the order in section 9 of `GOAL-2.md`; the points there that are not repeated here still count. Sections 3, 4, 7 and 8 of `GOAL-2.md` stay as they are.

The tests are in `owner-tests/`: two pictures and the two scripts that made them. Reuse the code.

## Do not touch, it already matches the photos

Measured, photo against render: road, herringbone path, slabs, gate beam and FIMK's sunlit stone are within a few percent. Keep their colours. Keep the framing of gate and entrance.

## 1. Tested, take these over first

| What | Now | Change to |
|---|---|---|
| **Bare trees** | Drawn sticks (`FILM • Bark`) | `tree_small_02` with its leaf faces deleted, 6 to 9 m high, random turn and size. Looks real, costs no render time |
| **Sun** | Strength 3.32, angle 4.2°, so almost no shadows | Strength 5.0, angle 0.8°, colour (1, 0.80, 0.58). Now tree shadows lie across road and lawn |
| **Visible sky** | Mostly a painted blue gradient | The real clouds of the EXR for camera rays, saturation about 1.15. Keep your own version for the light on surfaces |
| **Rectorate stone** | Same yellow as FIMK | Own copy of the material, colour × (0.82, 0.92, 1.35) |

**Not tested, only measured:**
- Red column of the Rectorate (`OBELISK • Blade`): the photo is (162, 89, 82), yours is (168, 49, 17). Much less orange, towards dusty red. Own copy of the material.
- FIMK's large window reflects too little: the photo is about 1.8 times brighter and more neutral.

## 2. Trees and ground

- Along the road and the park paths: regular rows as in photo 01 and `70-video2020-063s`. Mix bare trees, small dark conifers and a few ochre ones. At least three times as many as now. Never two equal ones side by side.
- No tree or lamp post right in front of the camera.
- Lawn: short turf clumps at 0.2 to 0.4 of their size, dense within 45 m of the camera path, lighter and yellower than now. 14,000 instances near the gate changed the render time very little. Further away: strong patches of brown and green, worn edges, mown differences. It must never look like one smooth surface.
- Leaves collect at kerbs, under trees and in corners, not evenly everywhere.
- Frame 181: there is a dark wedge at the lower left, and the lawn edge floats. Fix it.

## 3. Edges and surfaces

- Only 48 of 4,346 objects have a bevel. Give 3 to 10 mm to everything near the camera: stone corners, window frames, kerbs, steps, gate panels, sign plates, booth.
- Every stone and clay panel a little different in brightness (up to 4 %) and tilt (up to 0.2°). FIMK's big box is now one smooth wall in frame 277: joints and panels must be visible there.
- Faint dirt: under sills and roof edges, along the base, around drains, at the foot of columns.
- FIMK's back: same clay as the front. Remove the white band under the roof edge.

## 4. The town, weakest part of the view from above

- `City`, `TownGrey`, `TownWhite`, `TownSand`, `Plaster` and the roofs have no texture at all. Make three or four facade textures of your own with windows, balconies, shutters, stains and air conditioners, and use them with different scale and colour.
- At least eight building shapes, heights from 2 to 12 floors, none copied next to itself. Streets, yards, trees and parked cars between them.
- Hills: longer, softer, brown-grey, with haze growing with distance. No bumpy green.

## 5. Flags, cars, signs

- Flags drawn exactly, or left out: Kosovo, Albania, university, USA, EU (`42-greza-20`). The Albanian eagle and the map of Kosovo must be right.
- Cars: fine at a distance. Keep them at least 25 m from the camera, or rebuild them with round bodies, real wheels, dark glass and a clear coat.
- Door signs: logo with bright blue middle and white lines (`45-umib-logo-blue`). Gate letters bolder (`42-greza-27`).

## 6. Camera look, in the compositor

Computer pictures are too clean. Add, so weakly that nobody notices it: a softness of half a pixel, a glow around the brightest spots, corners about 10 % darker, fine film grain that changes from frame to frame, blacks slightly lifted. Put the sign test after it: the faculties must still be readable.

## 7. Order, limits, finish

1. `work/render_film.cmd` as in section 9 of `GOAL-2.md`.
2. Part 1 of this file, then frames 1, 181, 277, 373 and 490 at half size. Half size with 40 samples took 4 to 9 s a frame in the test.
3. Parts 2, 3, 5, 6. The same five frames again, beside their photos.
4. Start the film. It must run without you.
5. While it renders: part 4, then the web model and the page (section 8 of `GOAL-2.md`). Avoid GPU work of your own until the film is done.
6. Save your place in `PROGRESS.md` after every step. At 10 % of the usage limit: save, stop, wait.

**Finished** when a stranger needs more than a second to say whether the five frames are photos, the film is rendered and watched from start to end, and section 7 of `GOAL-2.md` is ticked honestly.

## 8. Result of the combined test

`owner-tests/all-fixes-left-before-right-after.jpg`, made with `t3.py` and `look.py`. Trees, sun, clouds, Rectorate stone and column, and calmer clay work well together: take that direction. Three things in the test are wrong, so do not copy them:
- The grain is far too strong. Use about a third of it.
- The turf clumps show as dark dots on a smooth lawn. They must have the colour of the ground and be much denser, or the ground must be rougher.
- The clouds at the gate are a little heavy. Thinner streaks, as in `42-greza-27`.

Full size, 64 samples: 21 to 52 s a frame.

## 9. The entrance is an open corridor, not a glass wall (owner's correction, do it with part 1)

The film ends here, so this is one of the most important places. Reference: `refs/46-entrance-corridor-brightened.jpg`, top row: the real entrance, brightened so that the inside is visible. Also `42-greza-04` and `42-greza-08`.

- It is **hollow**: a wide covered passage, open to the front, that runs deep into the building. Nothing closes it near the steps: no doors, no glass across it. Remove the glass wall that now stands across the back, and let the space go on at least 25 m, until it gets lost in the dark.
- **Columns** continue inside, one behind the other, cream-coloured, smaller with distance. They show the depth.
- **Ceiling:** light cream-brown, flat, with small round lamps in rows that lead inwards. It catches light from the paving outside and gets darker further in. It is not black.
- **Right side:** a long wall of tall dark glass with thin vertical frames, running inwards, with weak reflections. **Left side:** cream stone at the front, then open and dark.
- **Floor:** the same pale stone as the steps, continuing inside, slightly shiny, with the light from outside fading on it.
- The light must fall off softly from front to back. Give it enough light bounces, and a few weak warm lamps inside, so that the eye can look **into** it.
- The big white notice board is not in the photos. Remove it.
- As the camera comes closer in the last seconds, the columns inside must shift against each other. That is what makes it look hollow.

If sharper photos of the inside appear in `refs/`, they win over this text.
