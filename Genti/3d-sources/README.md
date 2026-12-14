# 3D sources: everything we found for a super realistic campus

Collected 14 Dec 2026 for the museum's 3D campus ([`../MUSEUM-PLAN.md`](../MUSEUM-PLAN.md), section 7). Goal: the campus as real as possible, **without** scanning it ourselves.

## The big find: Google already has the campus in real 3D

Google Earth shows the UMIB campus as **photorealistic 3D**: real walls, windows, trees, the "UIBM" letters in the grass. Imagery date in Google Earth: **20 Sep 2026**. See [`google-earth-fimk-reference.jpg`](google-earth-fimk-reference.jpg) (FIMK building, screenshot from Google Earth; © Google, for reference only).

Google sells exactly this 3D to websites as **Photorealistic 3D Tiles** (Map Tiles API). Our site can **stream it live**, then put our own things on top: tappable buildings, labels, the camera flight to the FIMK entrance. It is the most realistic option and needs no modelling.

| | |
| --- | --- |
| **Viewer** | `3d-tiles-renderer` (NASA-AMMOS, open source, for Three.js and React Three Fiber; has a Google example and an attribution overlay). Or CesiumJS |
| **Needs** | A Google Cloud project, Map Tiles API key, **billing switched on** |
| **Cost** | Paid per request (Enterprise SKU). Current prices and any free allowance **not checked**: look at Google's live pricing page before switching it on |
| **Rules** | Google logo and data credits always visible (they change with the view). For display only: no downloading, no exporting to Blender, no measuring or analysis |
| **Limits** | We can't edit it. Close up (at the door) it gets blurry and "melted" |

**So the best mix is:** Google's real 3D for the flight over the campus → at the FIMK entrance switch to a **real photo** (Street View-style or our own photo of the door) → through the door into the website.

## Everything else we can use

| Source | What it gives | Status |
| --- | --- | --- |
| **OpenStreetMap** ([`umib-campus-osm.geojson`](umib-campus-osm.geojson)) | 354 building outlines, 99 paths/roads, 7 areas around the campus. Named: **Faculty of Mechanical and Computer Engineering (4 floors)**, **Rectorate (2 floors)**, the faculties building (6 floors: Mining, Food Tech, Education, Economics, Law), **UIBM Dormitory (5)** and **Canteen (2)** (both tagged "under construction") | Downloaded. Licence: ODbL, credit "© OpenStreetMap contributors". For our own stylised model or as a fallback when Google 3D is off |
| **Google Street View** | 360° photos along Ukshin Kovaqica and at the campus gate, **March 2026**, very sharp (gate, sign "Universiteti i Mitrovicës Isa Boletini", buildings behind) | Can be shown live on our site through the Street View API (same Google key, paid). Good for the "arrive at the entrance" moment |
| **umib.net photos** | Campus photos in UMIB's own media library, e.g. `Kampusi2-scaled.jpg`, `Kampusi7-scaled.jpg` (Nov–Dec 2024), `fimk1–3.jpg` (Nov 2026), plus `/galeria/` | Free to use for us as UMIB students; ask the faculty for a one-line OK before the public launch. Use for wall textures, the entrance image, the website |
| **UMIB videos** ([umib.net/en/videos](https://umib.net/en/videos), section "University Campus") | "Kampusi Universitar 2020", "Universiteti Isa Boletini – Mitrovicë 2023", "UMIB shortclip 2019", "8 vjetori UIBM". Likely aerial shots | Reference for colours, heights, angles; clips usable in the museum with UMIB's OK |
| **Google Earth** (desktop / web) | Any angle of the campus, measurements (ruler tool), building heights | Reference while building and for slides |
| **Kosovo Cadastral Agency (AKK) orthophotos** | Official aerial photos of Kosovo | Paid by tariff (2024 rules), no free download found. Not needed if we use Google |
| **NASA SRTM** | Ground heights | Public domain, ~30 m detail. Only for our own model; Google 3D already has the ground |
| **Poly Haven** | Free sky, textures, trees (CC0) | For our own model's look |

## Recommended build (no scanning)

1. **Campus flight:** Google Photorealistic 3D Tiles in Three.js (`3d-tiles-renderer`), our labels and tappable buildings from the OpenStreetMap outlines on top.
2. **Arrive at FIMK:** the camera ends at the entrance; fade into a **real photo** of the FIMK door (umib.net photo or Street View).
3. **Choose the department, go through the door:** the normal website.
4. **Fallback** (no Google key, weak phone, or billing off): our own model from OpenStreetMap + umib.net photos on the walls, or a recorded video of the flight.

## To check before building

- [ ] Google Map Tiles pricing today and how many visits a free allowance (if any) covers
- [ ] Who owns the Google Cloud billing account (not a personal card without a budget alert)
- [ ] One-line OK from the faculty for umib.net photos and videos
- [ ] The official names of the buildings and departments (OpenStreetMap names are in English and partly outdated)
