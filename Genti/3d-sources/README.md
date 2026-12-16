# 3D campus: how we build it

Updated 16 Dec 2026. **The plan changed:** we build our own model in Blender. Google's paid 3D is dropped.

**Status:** Blender is ready and tested. The campus is not modelled yet. 3D at the workshop is Genti's proposal (vote M4 in PR #8); the team decides.

## In short

- **One model, built once.** Blender builds the campus and exports one file (`.glb`). Three.js only shows that file on the website.
- **No cost.** Blender and Three.js are free, and so is the map data.
- **No copying from Google.** [Google's rules](https://about.google/brand-resource-center/products-and-services/geo-guidelines/) don't allow making 3D models from Google Earth. We may look at it to understand the campus, nothing more.
- **The drawing in `/muzeu/kampusi` stays as the backup** if the 3D isn't ready by Saturday evening, 19 Dec.

## Steps

| # | What | Tool | Who (proposal) |
|---|---|---|---|
| 1 | Photos of FIMK: every side, the entrance, the sign | Phone | Genti |
| 2 | Raise every building from the map outlines, as simple blocks | Blender, run by a Python script | Genti |
| 3 | Build FIMK in detail: entrance, windows, colours | Blender, run by a Python script | Genti |
| 4 | Compare with the real campus and fix | Our eyes | Genti, Flutura |
| 5 | Export one light file, record the flight as a short video | Blender | Genti |
| 6 | Put it in the museum: fly in, tap FIMK, open its page | Three.js | Flutura, Genti |

**For the pitch:** FIMK, simple blocks around it, one flight, one tap. The rest of the campus in detail is for the pilot.

## Rules for the model

- **Light enough for phones.** Few separate parts, small file. Tested on an ordinary phone before the pitch.
- **Loads only when someone opens the museum**, never inside the student app.
- **Weak phone, slow internet or "reduce motion":** the short video or the drawing is shown instead.

## What we build it from

| Source | What it shows |
|---|---|
| [`umib-campus-osm.geojson`](umib-campus-osm.geojson) | 354 building outlines and 99 paths around the campus. Credit: "© OpenStreetMap contributors" (ODbL) |
| [UMIB video, 2023](https://www.youtube.com/watch?v=RP5r5Qotvl8) | From the air: the gate, the big buildings, the Rectorate |
| [UMIB video, "Kampusi Universitar 2020"](https://www.youtube.com/watch?v=N2OLft1tmlI) | From straight above, plus walls and roof up close |
| [Aerial photo, umib.net](https://umib.net/wp-content/uploads/2024/11/Kampusi9-scaled.jpg) | The whole campus, sharp |
| [Front of a big building, umib.net](https://umib.net/wp-content/uploads/2018/09/kampusi.jpg) | Windows and panels |
| Our own photos | FIMK's entrance and any side the footage misses |
| [Poly Haven](https://polyhaven.com) | Free sky, textures and trees (CC0) |

UMIB's photos and videos are **references to look at while building**. We don't put them in the repo or on the site without UMIB's written OK.

## Tools

- **Blender 5.3.1.** Tested on 16 Dec with a small block, run from a script: both render engines and the web export work.
- **AI that writes the Blender scripts:** proposal is GPT-6.3 Astra in Codex. In [one public test](https://note.com/tank_ai/n/n1ab57be0fd5b?hl=en) it checked its own model for parts that touch or float, and fixed them. A person checks every result.
- **Claude** for the website part.

## Why not Google's live 3D

It looks the most real, but it needs a billing account, is blurry up close, and can't be edited. [Price on 16 Dec 2026](https://developers.google.com/maps/billing-and-pricing/pricing): 1,000 free loads a month, then $6 per 1,000.

## To check

- [ ] Which building is which: OpenStreetMap's names are in English and partly outdated
- [ ] How the model runs on an ordinary phone
- [ ] UMIB's written OK, if we ever want to show their photos or videos
