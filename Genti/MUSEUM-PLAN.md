# UMIB Campus Museum: Genti's final plan

Version 1, 14 Dec 2026. Written by Genti with an AI assistant. **A proposal for the whole team to read and vote on, not a decision.** Section 17 has a voting table: put your name and your choice.

It merges three ideas: Tringa's museum (`upshift/10-muzeu-virtual.md` and `upshift/muzeu/`, PR #4 and #5), Flutura's "FIMK Living Museum" (her text, not yet in the repo) and Genti's campus flyover.

---

## 1. The idea in one paragraph

You open the site and see the UMIB campus from above, in 3D, like on a map. You tap the FIMK building and the camera flies down to its front entrance. At the door you choose the department: **Computer Science & Engineering** (the other departments are visible, marked "coming soon"). The camera moves through the door and the 3D ends: you are on a **normal, fast website** of that department with its achievements, projects, people, history, clubs and a wall for future ideas.

**3D only outside, plain web pages inside.** The 3D part is one model and a few camera flights, made once. Everything people actually read and that has to be updated every month is a normal website that works on every phone.

---

## 2. The three ideas (short)

### Tringa: "Muzeu Virtual i Departamentit"

- A big public museum inside CampusCare, at `/muzeu`, no login.
- 8 rooms: student projects, 360° walk, history with deep-zoom archive, skills map, "campus that cares" numbers, alumni, creative wall, semester exhibition. Plus QR codes, a screen in the hall, 3D objects, three languages.
- Strongest part: the rules. Consent from every person shown, a curator approves everything, safe uploads, numbers only for groups of 10 or more, **never** stress, mood or Silent Help data.
- About 8,200 € for the full version (minimal ~1,500 €), funders researched, phases until June 2027, 10 mockups.
- The museum is phase two; the pitch stays on CampusCare as student support.

### Flutura: "FIMK Living Museum"

- Problem: the faculty loses its memory. Projects, wins, clubs and stories disappear between generations.
- FIMK first, then other faculties, then all of UMIB. The museum is the main project; CampusCare is the bridge "from memory to action".
- Opening animation, "Enter the Museum", 6 rooms: Origins timeline, People & Voices (audio stories), Wall of Achievement, Student Innovation Lab, Clubs, 360° tour.
- QR route in the building, Museum Passport (stamps), Future Wall.
- Links to CampusCare: upcoming hackathons, find teammates (SkillMap), "Need support?" (Silent Help).
- Admin panel, Next.js, 3 months, 1,000 €. Pitch moment: the jury scans a QR. *"Mos e imagjinoni muzeun. Hyni në të."*

### Genti: "The campus from above"

- Outside in 3D: campus from above → tap the building → fly to the entrance → choose the department → through the door.
- Inside: a normal website, no 3D rooms (too much work, too heavy on phones).
- Achievements collected from the UMIB website and social media, curated by a person.

---

## 3. What we take from each plan

| From | We take | We leave for later or drop |
|---|---|---|
| **Genti** | The whole outside: 3D campus, fly to the entrance, department choice, fade into the website. Achievements from umib.net | |
| **Flutura** | The story ("from memory to action"), the inside sections (Origins, People & Voices, Achievements, Innovation Lab, Clubs, Future Wall), QR route, Passport (later), admin panel, the 3-month rhythm, 1,000 € budget, the QR pitch moment, the growth path FIMK → UMIB | 360° tour, Next.js (we keep one stack) |
| **Tringa** | All privacy and consent rules, curator role, safe uploads, the backend module and tables (simplified), funders list and sponsor packages, success measures, risk list, the first exhibit "Si u ndërtua CampusCare" | 360° walk, hall screen, 3D objects, skills map and "campus in numbers" (later, with the 10-person rule), 8,200 € as the starting budget |

---

## 4. The visitor's path, step by step

1. **Landing (3D campus).** The campus seen from above, slow rotation, labels on the buildings (faculties, rectorate, library). One line of text: *"Every generation leaves something behind."* and a "Skip to the museum" link.
2. **Tap a building.** The camera flies to its entrance in about 2 seconds. In the first version only the FIMK building is active; the others show "coming soon".
3. **At the door.** A small panel with the departments of the building. Only Computer Science & Engineering is active at first.
4. **Through the door.** The camera moves into the doorway, the screen fades, the department website opens.
5. **Inside.** A normal website (section 5). A button "Back to the campus" flies you back out.
6. **QR in the real building.** Each QR code opens the matching page directly, without the 3D.
7. **Weak phone, slow internet or "reduce motion" turned on.** The 3D is skipped. The visitor sees a still picture of the campus with tappable buildings, or a short video of the same flight.
8. **CampusCare links** (if the team chooses it, section 6): "Upcoming hackathons", "Find teammates", "Need support?".

---

## 5. Inside the department: the website

| Page | What is on it | Where the content comes from |
|---|---|---|
| **Home of the department** | Short intro, newest achievements, featured project, "add your story" button | Picked by the curator |
| **Achievements** | Competitions, hackathons, awards, publications, scholarships, mobility. Each card: who, what, when, how, what happened next, and a link to the source | umib.net (candidates), student submissions. A person approves each one |
| **Projects (Innovation Lab)** | Photos, short video, team, technologies, problem, result, GitHub or demo link, QR. First project: "Si u ndërtua CampusCare" | Student submissions with consent; hackathon teams from CampusCare Events |
| **People & Voices** | A photo and a 30–60 s audio or video: students, alumni, professors, club members | Interviews we record, with written consent |
| **History** | A simple timeline of the department | Faculty archive, with written permission |
| **Clubs** | What each club does, results, how to join | The clubs fill their own page |
| **Future Wall** | Ideas and problems students want to solve next | Student posts, moderated |
| **About** | Who made it, how to submit, how to ask for removal, privacy | Us |

Rules for every page:

- **No rankings, no grades, no GPA.** Many kinds of wins count.
- Every named person gives consent. Removal within 48 hours when asked.
- Photos from umib.net or the archive only with written permission. Until then: headline, our own one-line summary, and a link to the original.
- Nothing from CampusCare's private data (stress, mood, Silent Help, chat) is ever shown.

---

## 6. Architecture: inside CampusCare or not?

**Option A (recommended): a separate public site with CampusCare's backend.**

```
   Visitor (no login)                       Student (logged in)
          |                                          |
   [ Museum site ]  <--- links both ways --->  [ CampusCare app ]
   3D campus + pages                           help, events, SkillMap
          |                                          |
          +------------> [ CampusCare backend ] <----+
                         Express + PostgreSQL
                         new module: museum
                         (public API: read-only, approved content only)
```

- One backend and one database to look after. The museum reuses CampusCare's accounts, roles, audit log, events and notifications.
- The museum site is light and public. The heavy 3D code never loads inside the student app, and the private student screens never sit on a public site.
- UMIB can link it from umib.net and adopt it later.

**Option B: fully standalone.** Its own small backend and admin panel, no CampusCare. Simplest to explain and to hand over, but we lose the "from memory to action" links and rebuild logins and roles.

**Option C: a page inside the CampusCare app** (`/muzeu`, as in Tringa's design). Least setup, but the 3D adds weight to the student app and mixes public visitors with private screens.

---

## 7. Tools, software, technologies and languages

### The 3D outside: a scripted pipeline, not hand modelling

Inspiration: the video "How to Build a Walkable 3D City with Claude Code and Blender" (Jordan Gizmos, 30 Nov 2026, 3 min). He builds all of Rome (70,000 buildings, hills, about 30,000 trees) from free map data with scripts, then the same code builds Florence in seconds. His free guide: gizmo-labs.com/guides/claude-code-blender-city. **We need only the UMIB campus, a few hundred metres, so it is far easier**: no tiling, no level-of-detail system, no millions of polygons.

**The pipeline (each step a script we keep in the repo, so it can be re-run for any building or faculty later):**

| Step | What happens | Tool | Data licence |
|---|---|---|---|
| 1. Get the map | Download the campus area (buildings, paths, green areas, trees) | OpenStreetMap through the Overpass API, a small script | Free with the credit "© OpenStreetMap contributors" |
| 2. Get the ground | Ground heights for the campus area | NASA SRTM elevation data | Public domain. Only about 30 m detail, so the campus will look almost flat; optional |
| 3. Fix the map | Add or correct missing buildings, entrances, heights (floors × about 3.2 m) from our own photos and a walk around the campus | Edit OpenStreetMap itself (helps everyone) or a small corrections file in the repo | Our own work |
| 4. Build the 3D | Raise every building outline to its height, add roofs, paths, grass, trees | **Blender** run by a **Python** script (Blender's own scripting) | |
| 5. Detail the stars | Only FIMK (and later the rectorate) get real detail: entrance, windows, colours, logo | Blender by hand, using our photos | |
| 6. Ground look | Stylised colours (grass, paths, roads) | Blender materials | Ours |
| 7. Export | One compressed `.glb` file for the web, plus the camera flights | Blender export + **glTF-Transform** | |
| 8. Show it | The model, tap on buildings, camera flights | **Three.js** + **React Three Fiber** + **drei** | |
| 9. Fallback | The same flights as short MP4 videos and one still image | Blender render | |

**From the written guide** (gizmo-labs.com/guides/claude-code-blender-city, read 14 Dec 2026). It describes the pipeline, it does not publish the code, and it stops at Blender renders (no web viewer). What we copy:

- **One config file** for the place: an anchor point (latitude, longitude) and a box around the campus. 1 Blender unit = 1 metre, Z up.
- **Stages as commands** (the guide uses a Makefile: fetch → ground → process → preview → scene), so anyone in the team can rebuild the model with one command.
- **Blender run headless by a Python script** (`blender --background --python build_scene.py`), no clicking.
- **Heights in this order:** OSM `height` tag → `building:levels` × floor height → our own measurement from photos. (The guide estimates from nearby buildings; for a campus we can just count the floors.)
- **A quick 2D plot of the map before building in 3D**, to catch missing or wrong buildings early.
- **Instances for repeated things** (trees, lamps) to keep the file small.
- **Free CC0 assets** from Poly Haven (sky, textures, trees). CC0 means free to use, no credit needed.
- **Named camera positions** in the config; we turn them into the camera flights on the website.

What we skip from the guide:

- **The satellite photo layer.** The guide itself says it has no licence to sell that imagery and uses it only for teaching. We don't use it.
- **City-scale tricks** (regional OSM downloads with osmium, 500 m tiles, two detail zones): a campus is a few hundred metres, so a single Overpass query is enough.
- **4K film-quality renders** (minutes per frame): we need a light `.glb` for phones, plus short fallback videos.
- **Their paid build service.** Not needed.

What we add that the guide does not have: export to compressed `.glb`, the Three.js / React Three Fiber viewer, tappable buildings, camera flights and the fade into the website.

**Not to do from the video:**

- **Satellite photo as the ground texture.** The video uses Esri / Maxar imagery. Their terms for reuse on a public website are not checked; Google's are not allowed (see below). We use stylised colours instead. If we want a photo look later, we check the Esri terms first.
- **Tiling and level-of-detail systems.** Needed for a city, not for a campus. Extra work for nothing.
- **Walking around freely in 3D.** Fixed camera flights are easier to build, work better on phones and tell the story. Free walking can come later.

**Google Maps and Google Earth: only to look at.** Google's Maps terms (sections 2.1, 2.2, 2.4) forbid copying its content, building a product on it and making another map from it. We do not import Google's 3D or trace its satellite images. We may look at it to understand how the campus looks.

**Claude Code / AI coding agents** may help write the pipeline scripts (as in the video). The person who merges the code checks it and runs the tests, like any other code.

### The website inside

| Job | Tool | Notes |
|---|---|---|
| Language | **TypeScript** | Same as CampusCare |
| Framework | **React** + **Vite** + **React Router** | Same as CampusCare, one stack for the team |
| Styling | **Tailwind CSS** | Same as CampusCare |
| Languages of the site | Albanian first, English second, with **react-i18next** | Serbian later |
| Images | Resized, compressed WebP; lazy loading | |
| Audio and video | Short MP4 / audio files, or unlisted YouTube links for long videos | Subtitles and transcripts |
| QR codes | Generated with an open-source QR library, printed on plaques | |
| Design before coding | **Figma** (free plan) | Flutura's step: test the pages with 5–10 students first |

### The backend (if Option A or C)

| Job | Tool | Notes |
|---|---|---|
| Server | **Node.js + Express + TypeScript** | CampusCare's existing backend, new module `backend/src/modules/museum/` |
| Database | **PostgreSQL** + plain SQL migrations | Like the existing `0xx_*.sql` files |
| Image uploads | **sharp** | Resize, strip hidden data (GPS, EXIF), refuse anything that is not JPEG, PNG, WebP, MP4 |
| File storage | An S3-compatible storage service | To decide (Flutura): cost and free limits |
| Achievement candidates from umib.net | A small **TypeScript** script that reads the public WordPress API of umib.net (`/wp-json/wp/v2/posts`, FIMK has its own category) | Only collects candidates; a person approves |
| Visit counting | Our own table, counts only, **no personal data** | |

### Tables (simplified from Tringa's design)

| Table | Holds |
|---|---|
| `museum_places` | Buildings and departments, which is active, which camera flight opens it |
| `museum_items` | Everything shown inside: type (achievement, project, voice, history, club, idea), title, text, date, status (`draft`, `submitted`, `published`, `archived`), source link |
| `museum_media` | Photos, audio, video of an item, with alt text and author |
| `museum_people` | Who appears on an item, with their consent (date, can be withdrawn) |
| `museum_views` | Visit counts per page and QR, no personal data |

### Content, media and testing tools

| Job | Tool |
|---|---|
| Photos of buildings and people | Phone cameras |
| Audio stories | Phone + a cheap clip-on microphone; editing in **Audacity** (free) |
| Video clips | **DaVinci Resolve** (free) or **CapCut** |
| Testing on phones | **Playwright** (automated checks on phone screen sizes) + real phones of the team |
| Speed and accessibility | **Lighthouse** in Chrome |
| Code checks | The same lint, build and tests as CampusCare, on every pull request |
| Hosting | Same as CampusCare's docs: Vercel (front end), Render (backend), Neon (database). To confirm by Flutura |

**Languages used:** TypeScript (front end, backend, scripts), SQL (database), HTML/CSS through React and Tailwind, Python (Blender scripts for the 3D pipeline). Content in Albanian and English.

---

## 8. Where the content comes from

1. **umib.net**: it runs on WordPress and has a public read API. When checked on 14 Dec it had 4,446 posts, with a category per faculty (FIMK about 880 posts). A script lists candidate posts; Anila approves the real achievements.
2. **Social media** (UMIB's Facebook, Instagram, LinkedIn, YouTube): **no scraping** (against their rules). Only official embeds of single posts, with permission, or we ask UMIB's media office for photos.
3. **Students, alumni, professors, clubs**: a submission form. Everyone named gives consent.
4. **Faculty archive**: only with written permission from the faculty.
5. **Our own recordings**: interviews for People & Voices.

**First step:** ask UMIB in writing (Tringa already writes to `qzhk@umib.net`): may we show headlines, links, photos and archive material, and who at the faculty will own the museum long term?

---

## 9. Privacy, rights and safety (Tringa's rules, kept)

- The student stays the author; they allow display and can withdraw any time.
- Consent stored for every named person; removal within 48 hours.
- Photos of spaces without people or with blurred faces.
- Only approved content is public; a "Report" button on every item.
- Safe uploads (file types, size limits, hidden data removed), rate limits.
- The museum never reads CampusCare's stress, mood, Silent Help or chat tables. Any number shown comes from groups of at least 10 people.
- A qualified person checks copyright and data protection before the public launch.

---

## 10. Accessibility and speed

- Mobile first. The 3D is optional; every page works without it.
- "Reduce motion" respected, keyboard use, good contrast, alt text required for every image, subtitles for video, transcripts for audio.
- Speed goals: the inside pages load fast on mobile data; the 3D model loads in the background with a progress bar and a "Skip" button.

---

## 11. Phases and timeline

### Phase 0: UPSHIFT workshop (18–20 Dec 2026)

- Blender: FIMK modelled with care, the other buildings as simple blocks. One camera flight: campus → FIMK entrance → door.
- Department choice panel, fade into the website.
- Inside: Achievements with about 20 real items from umib.net (headline + link), Projects with "Si u ndërtua CampusCare", one People & Voices clip.
- One QR code for the jury.

### Phase 1: MVP (3 months, Jan – Mar 2027), Flutura's rhythm adapted

| Week | Work |
|---|---|
| 1 | Interviews with 10–15 students, 2–3 staff, a few alumni; UMIB permission letter |
| 2 | Collect photos, stories, documents; photograph all buildings for the model |
| 3 | Figma prototype of the inside pages; storyboard of the camera flights |
| 4 | Test the prototype with 5–10 students, fix |
| 5 | Backend module, tables, public API; run the 3D pipeline for the whole campus (map → Blender → `.glb`) |
| 6 | Achievements + Projects pages; umib.net candidate script |
| 7 | People & Voices + History + Clubs pages |
| 8 | 3D flyover on the site, fallbacks (video and still image), CampusCare links |
| 9 | Admin / curator panel, submission form with consent |
| 10 | QR plaques in the building, accessibility pass, Albanian + English |
| 11 | Testing with students on their phones, fixes |
| 12 | Launch at the faculty, feedback, first report |

### Phase 2 (spring – summer 2027)

More departments of FIMK, Museum Passport, Future Wall growing, first sponsors.

### Phase 3 (from autumn 2027)

Other faculties as their buildings "open", then the whole UMIB. The rectorate becomes the entrance for UMIB history and UMIB-wide achievements.

---

## 12. Who does what (proposal)

> **15 Dec 2026: roles are still in discussion.** This is an earlier proposal. The team decides together.

| Person | Role | Main tasks |
|---|---|---|
| **Genti** | Museum lead + 3D | Blender model, camera flights, 3D on the site, fallbacks, coordination of the museum |
| **Flutura** | Tech lead + inside website | Architecture, the department pages, CampusCare links, deploy, reviews, file storage decision |
| **Tringa** | Backend + privacy | `museum` module, tables, safe uploads, consent, admin/curator panel, permission letter to UMIB, funders |
| **Anila** | Content curator | Achievements from umib.net, projects, history, interviews, texts in Albanian |
| **Greza** | Media + community | Photos of the buildings for the model, audio and video, QR plaques, social media, sponsors |

Everyone tests on their own phone and takes part in the pitch.

---

## 13. Budget

### Base: 1,000 € (fits a grant)

| Item | EUR |
|---|---|
| Audio kit (clip-on microphones) and a phone tripod | 150 |
| QR plaques and printing | 150 |
| Media production and editing (photos, audio, video) | 200 |
| Hosting, domain, file storage (12 months) | 150 |
| User tests and workshops with students | 150 |
| Reserve | 200 |
| **Total** | **1,000** |

All software in this plan is free. No 360° camera, no VR, no laptops, no paid software (Flutura's "what not to buy" list).

### If more money comes

In this order: drone photos for a more realistic campus model (with permission), more audio and video, more QR points, a touch screen at the faculty entrance. For bigger funding, Tringa's funders list and sponsor packages (`upshift/muzeu/03-financimi.md`).

**To check with the organisers:** the size of the UPSHIFT grant (Tringa wrote up to 2,000 €; Flutura assumed 1,000 €).

### With and without the grant: what to do and what not to do

| | **Without the grant (0 €, volunteer)** | **With the grant (about 1,000–2,000 €)** |
|---|---|---|
| **Do** | Free software only (all of section 7). Phone photos and phone audio. Free hosting tiers. Stylised 3D from OpenStreetMap. FIMK + Computer Science & Engineering only. Headline + link for umib.net news. Printed paper QR codes | Everything on the left, plus: clip-on microphones, QR plaques, paid hosting and file storage for 12 months, a domain, small payments for media editing, user-test sessions with students, a reserve |
| **Maybe** | A second department if content is ready | Drone photos of the campus for a more realistic model (only with permission to fly); a touch screen at the faculty entrance if the faculty gives one or pays half |
| **Don't** | Don't promise the whole UMIB at once. Don't build 3D rooms inside. Don't scrape Facebook or Instagram. Don't copy Google Maps. Don't publish anyone without consent | Don't buy laptops, VR headsets, a 360° camera "for the effect", paid 3D software or ads. Don't spend on decoration. Don't pay for anything we can do free. Get 3 offers for anything over 200 € (Tringa's rule) |
| **Pitch it as** | "It already works and costs almost nothing to keep" | "The grant buys content and reach, not technology" |

**Always (with or without money):** a named owner at the faculty, written permission from UMIB, consent for every person, nothing from CampusCare's private data.

---

## 14. How we measure success (pilot targets, not results)

- 100+ visitors, 30+ students giving feedback
- 20+ achievements and 10+ projects published, 5+ voices recorded
- 5 QR points in the building
- Clicks from the museum to CampusCare (if Option A)
- The key question after a visit: *"Did you learn something about the faculty you did not know before?"*

---

## 15. Risks

| Risk | What we do |
|---|---|
| The 3D takes too long | Low-detail model, one flight first; the website works without it |
| Heavy on phones | Compressed model, video and still-image fallbacks, "Skip" button |
| Not enough content | umib.net archive, interviews, student submissions |
| UMIB or a person does not allow use of content | Headline + link only until permission; consent and fast removal |
| The museum confuses the pitch about student support | Decision 2 in section 17 |
| Nobody updates it after us | Admin panel, a named owner at the faculty, a new "chapter" every year |
| Copying map data we may not use | OpenStreetMap + our own photos; Google only to look at |

---

## 16. The pitch

1. Start with a question (Flutura): *"A e dimë sot çfarë kanë ndërtuar studentët e fakultetit tonë pesë apo dhjetë vjet më parë? Dhe nëse nuk e dimë ne, si do ta dijë studenti që vjen pas nesh?"*
2. The problem with our survey numbers.
3. The wow: a QR on the screen, the jury scans, the campus opens on their phones; on the big screen we fly into FIMK and through the door.
4. Inside: one achievement, one project, one voice.
5. The bridge to CampusCare (if chosen).
6. The ask, budget and the path FIMK → UMIB.

---

## 17. Decisions: vote here

Write your name and choice in a pull request comment, or edit this table.

| # | Decision | Options | Genti's proposal | Flutura | Tringa | Anila | Greza |
|---|---|---|---|---|---|---|---|
| D1 | The problem sentence | Must match what we submitted in the application | Keep what we submitted | | | | |
| D2 | Museum in the pitch | Main story / "what comes next" slide | Decide together after D1 | | | | |
| D3 | CampusCare | A separate site + shared backend / B standalone / C page inside the app | **A** | | | | |
| D4 | Outside 3D, inside normal website | Yes / No (3D rooms inside) | **Yes** | | | | |
| D5 | First building and department | FIMK, Computer Science & Engineering | **Yes** | | | | |
| D6 | Name | "FIMK Living Museum" / "Muzeu Virtual" / other | Open | | | | |
| D7 | Budget base | 1,000 € base / Tringa's full version | **1,000 € base** | | | | |
| D8 | Roles | Section 12 | **As in section 12** | | | | |

---

## Sources

- Tringa: `upshift/10-muzeu-virtual.md` and `upshift/muzeu/` (PR #4 and #5).
- Flutura: "FIMK Living Museum", her text shared with the team on 14 Dec.
- Genti: `Genti/PLAN.md` section 7 and this file.
- umib.net public WordPress API and OpenStreetMap: checked 14 Dec 2026.
- Google Maps Additional Terms of Service (google.com/help/terms_maps, sections 2.1, 2.2, 2.4), read 14 Dec 2026. Not legal advice.
