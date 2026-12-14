# 02. Dizajni teknik: si ndërtohet muzeu brenda CampusCare

Muzeu **nuk është aplikacion i veçantë**. Është një modul i ri (`museum`) në backend-in Express dhe një pjesë e re publike në frontend-in React. Kështu përdorim login-in, rolet, audit log-un dhe databazën që tashmë i kemi.

Diagrami: [`imazhe/10-arkitektura.png`](imazhe/10-arkitektura.png)

## 1. Rregulla kryesore e privatësisë

> **Muzeu nuk lexon kurrë direkt nga tabelat private të CampusCare.** Merr vetëm (a) eksponate që dikush i dërgon vetë me pëlqim dhe (b) numra të agreguar që krijohen një herë në natë, me kufi minimal 10.

| Tabela në CampusCare | A shkon në muze? | Si |
| --- | --- | --- |
| `campus_events`, `event_teams`, `event_team_members` | Po, me pëlqim | Studenti e importon projektin e ekipit, secili anëtar zgjedh si shfaqet |
| `skills`, `student_skills` | Vetëm numra | "124 studentë kanë Python"; aftësitë me < 10 persona fshihen |
| `help_requests`, `help_replies` | Vetëm numra | Numri i kërkesave në javë dhe koha mesatare e përgjigjes; **asnjë tekst, kategori e ndjeshme apo emër** |
| Kërkesat në kampus (moduli i ri, plani 08) | Vetëm numra | Sa kërkesa u kryen, koha mesatare |
| `stress_records`, `mood_records` | **Kurrë** | As të agreguara. Rrezik i lartë dhe s'ka vlerë për vizitorin |
| `support_*`, `ai_*`, `notifications`, `lost_found_items` | **Kurrë** | |
| `users`, `user_profiles` | Vetëm emri që personi e zgjedh për eksponat | Kurrë email, numër studenti, foto profili pa pëlqim |

## 2. Tabelat e reja (migrimi `013_museum.sql`)

Numri 013 sepse 012 e merr miratimi i mentorëve (PR #3).

```sql
CREATE TABLE museum_rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(60) UNIQUE NOT NULL,          -- 'projektet', 'historia', ...
  title_sq TEXT NOT NULL, title_en TEXT, title_sr TEXT,
  description_sq TEXT, description_en TEXT, description_sr TEXT,
  cover_media_id UUID,
  sort_order INT NOT NULL DEFAULT 0,
  is_public BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE museum_exhibits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID NOT NULL REFERENCES museum_rooms(id),
  slug VARCHAR(120) UNIQUE NOT NULL,
  title TEXT NOT NULL,
  summary VARCHAR(280) NOT NULL,
  body_md TEXT,                               -- teksti i gjatë (Markdown, pastruar)
  kind VARCHAR(30) NOT NULL,                  -- project | archive | artwork | alumni | exhibition
  academic_year VARCHAR(9),                   -- '2026/27'
  source_event_id UUID REFERENCES campus_events(id),
  source_team_id UUID REFERENCES event_teams(id),
  tags TEXT[] NOT NULL DEFAULT '{}',
  license VARCHAR(40) NOT NULL,               -- 'CC-BY-NC-4.0', 'all-rights-reserved', ...
  demo_url TEXT, repo_url TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft','submitted','changes_requested','published','archived','removed')),
  submitted_by UUID REFERENCES users(id),
  reviewed_by UUID REFERENCES users(id),
  review_note TEXT,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX museum_exhibits_public_idx ON museum_exhibits(room_id, published_at DESC) WHERE status = 'published';

CREATE TABLE museum_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  exhibit_id UUID REFERENCES museum_exhibits(id) ON DELETE CASCADE,
  kind VARCHAR(20) NOT NULL CHECK (kind IN ('image','deepzoom','video','model3d','panorama','document')),
  storage_key TEXT NOT NULL,                  -- rruga në object storage, jo URL e plotë
  tiles_key TEXT,                             -- prefiksi i pllakave DZI/IIIF
  width INT, height INT, bytes INT,
  alt_sq TEXT NOT NULL,                       -- teksti alternativ është i detyrueshëm
  alt_en TEXT, alt_sr TEXT,
  credit TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  processing VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (processing IN ('pending','ready','failed'))
);

CREATE TABLE museum_credits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  exhibit_id UUID NOT NULL REFERENCES museum_exhibits(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),           -- null për persona jashtë CampusCare (p.sh. alumni)
  role_label TEXT,                            -- 'Backend dhe siguria'
  display_mode VARCHAR(20) NOT NULL DEFAULT 'pending'
    CHECK (display_mode IN ('pending','full_name','first_name_initial','anonymous','declined')),
  consent_at TIMESTAMPTZ,
  consent_text_version VARCHAR(20),           -- cilin version të tekstit të pëlqimit e pranoi
  UNIQUE (exhibit_id, user_id)
);

CREATE TABLE museum_hotspots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  panorama_media_id UUID NOT NULL REFERENCES museum_media(id) ON DELETE CASCADE,
  yaw REAL NOT NULL, pitch REAL NOT NULL,
  kind VARCHAR(20) NOT NULL CHECK (kind IN ('info','exhibit','scene')),
  label_sq TEXT NOT NULL, label_en TEXT, label_sr TEXT,
  target_exhibit_id UUID REFERENCES museum_exhibits(id),
  target_media_id UUID REFERENCES museum_media(id)
);

CREATE TABLE museum_places (                  -- hapësirat fizike me kod QR
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(20) UNIQUE NOT NULL,           -- 'K1', 'HOLL-1', 'LAB-HW'
  name TEXT NOT NULL,
  room_id UUID REFERENCES museum_rooms(id),
  panorama_media_id UUID REFERENCES museum_media(id)
);

CREATE TABLE museum_stats_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  metric VARCHAR(60) NOT NULL,                -- 'skills.count', 'help.weekly', 'help.median_reply_hours'
  period VARCHAR(20) NOT NULL,                -- '2026-W50', '2026/27-W'
  dimension TEXT,                             -- 'Python' ose null
  value NUMERIC NOT NULL,
  computed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (metric, period, dimension)
);

CREATE TABLE museum_views (                   -- statistika vizitash pa të dhëna personale
  day DATE NOT NULL,
  exhibit_id UUID REFERENCES museum_exhibits(id) ON DELETE CASCADE,
  source VARCHAR(10) NOT NULL,                -- 'web' | 'qr' | 'kiosk'
  views INT NOT NULL DEFAULT 0,
  PRIMARY KEY (day, exhibit_id, source)
);

CREATE TABLE museum_reports (                 -- raportimet nga vizitorët
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  exhibit_id UUID NOT NULL REFERENCES museum_exhibits(id) ON DELETE CASCADE,
  reason VARCHAR(30) NOT NULL,                -- 'privacy' | 'copyright' | 'inappropriate' | 'error'
  message VARCHAR(1000),
  status VARCHAR(20) NOT NULL DEFAULT 'open' CHECK (status IN ('open','resolved','rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  resolved_by UUID REFERENCES users(id)
);
```

Të gjitha ID-të janë UUID, njëlloj si te tabelat ekzistuese (`users`, `campus_events`).

**Roli i kuratorit:** nuk e shtojmë si rol të katërt në `users.role`, që të mos prekim kodin ekzistues. Shtojmë `users.is_museum_curator BOOLEAN DEFAULT false`, të cilin e ndez admini. Admini ka gjithmonë të drejta kuratori.

## 3. Rregullat e publikimit (në backend, me teste)

Një eksponat kalon në `published` vetëm kur:

1. Kuratori e aprovon (`reviewed_by` ≠ dërguesi; askush s'e aprovon punën e vet).
2. **Asnjë** `museum_credits.display_mode = 'pending'`. Kush zgjedh `declined` nuk shfaqet fare.
3. Çdo media ka `processing = 'ready'` dhe `alt_sq` jo bosh.
4. Licenca është zgjedhur.

Tërheqja e pëlqimit: kur dikush ndryshon `display_mode`, API publike e kthen ndryshimin menjëherë (cache max 1 orë), dhe CDN pastrohet brenda 48 orësh. Ky afat shkruhet në tekstin e pëlqimit.

## 4. Agregimi i natës (`museum.snapshot.job.ts`)

- Ekzekutohet çdo natë në 03:00, me `node-cron` ose me cron në server.
- Llogarit vetëm numrat në tabelën 1 dhe i shkruan në `museum_stats_snapshots`.
- **Pragu k ≥ 10:** çdo vlerë që bazohet në më pak se 10 persona nuk ruhet fare (jo vetëm fshihet në UI).
- Për Silent Help ruhet vetëm numri total në javë, jo kategoritë, sepse një kategori e rrallë mund ta tregojë personin.
- Test: me 9 studentë që kanë "Robotikë", snapshot-i nuk ka rresht për "Robotikë".

## 5. API

### Publike (pa login, vetëm GET, me rate limit dhe cache)

| Rruga | Çka kthen |
| --- | --- |
| `GET /api/museum/rooms` | Sallat publike me numrin e eksponateve |
| `GET /api/museum/rooms/:slug/exhibits?year=&kind=&tag=&page=` | Eksponatet e publikuara të sallës |
| `GET /api/museum/exhibits/:slug` | Eksponati, media, kreditet (vetëm emrat e lejuar) |
| `GET /api/museum/places/:code` | Hapësira e skanuar me QR: salla, panorama, eksponatet |
| `GET /api/museum/tour` | Panoramat dhe pikat për ecjen 360° |
| `GET /api/museum/stats?period=` | Snapshot-et e agreguara |
| `GET /api/museum/kiosk` | Paketë e vogël për ekranin në holl (eksponati i ditës + numrat) |
| `POST /api/museum/exhibits/:slug/report` | Raportim (i vetmi POST publik; rate limit i fortë, captcha e thjeshtë ose honeypot) |

Përgjigjet publike **nuk përmbajnë kurrë** `user_id`, email apo ID të brendshme të ekipit. (E kundërta e problemit që Flutura gjeti te `GET /api/lost-found`.)

### Për studentët (login)

`GET /api/museum/my/exhibits`, `POST /api/museum/exhibits` (draft, ose import nga `source_team_id`), `PATCH /api/museum/exhibits/:id`, `POST /api/museum/exhibits/:id/media` (ngarkim), `POST /api/museum/exhibits/:id/submit`, `GET/PATCH /api/museum/my/credits/:id` (zgjedhja e emrit).

### Për kuratorin

`GET /api/museum/review`, `POST /api/museum/review/:id/publish`, `POST /api/museum/review/:id/request-changes`, `POST /api/museum/exhibits/:id/archive`, CRUD për sallat, vendet dhe pikat 360°, `GET/PATCH /api/museum/reports`. Çdo veprim shkruhet në `audit_logs`.

## 6. Ngarkimi i sigurt i medias

1. Kufijtë: imazh ≤ 25 MB, video ≤ 200 MB ose vetëm link (YouTube/Vimeo), model 3D ≤ 30 MB, max 12 skedarë për eksponat.
2. Kontrollohet lloji i vërtetë i skedarit (magic bytes), jo vetëm prapashtesa. SVG dhe HTML nuk lejohen.
3. **sharp** e ri-kodon imazhin (WebP/JPEG), **heq EXIF dhe GPS**, dhe krijon pllakat e zoom-it kur imazhi është mbi 4000 px.
4. Panoramat 360° (equirectangular, raport 2:1) zvogëlohen në 8000 px dhe 4000 px për celular.
5. Skedarët ruhen në object storage me emër të rastësishëm. Asgjë nuk ekzekutohet nga ai folder.
6. Përpunimi bëhet në një radhë pune (job), jo gjatë kërkesës HTTP.

## 7. Frontend (React)

| Rruga | Faqja | Mockup |
| --- | --- | --- |
| `/muzeu` | Hyrja | 01 |
| `/muzeu/salla/:slug` | Salla me filtra | 02 |
| `/muzeu/eksponat/:slug` | Eksponati me zoom, video, 3D | 03 |
| `/muzeu/360` dhe `/muzeu/360/:place` | Ecja 360° | 04 |
| `/muzeu/numrat` | Kampusi në numra | 05 |
| `/m/:code` | Hyrja e shkurtër nga kodi QR | 06 |
| `/muzeu/kiosk` | Ekrani në holl | 07 |
| `/app/muzeu/projektet-e-mia`, `/app/muzeu/dergo` | Brenda CampusCare | 08 |
| `/app/muzeu/kuratori` | Paneli i kuratorit | 09 |

- Pjesa publike ngarkohet me `React.lazy`, që libraritë e rënda (OpenSeadragon, Pannellum, model-viewer) të mos e rëndojnë pjesën tjetër të CampusCare.
- Gjuhët: shqip (kryesore), anglisht, serbisht. Teksti i UI në skedarë i18n; teksti i eksponateve në kolonat `_sq/_en/_sr`.
- Qasshmëria: tekst alternativ i detyrueshëm, navigim me tastierë në zoom dhe 360°, kontrast AA, titra për video.
- Meta tags (Open Graph) për çdo eksponat që linku të duket mirë kur ndahet në rrjete sociale.
- Kiosk: PWA me service worker që ruan paketën e fundit; rifreskohet çdo 10 minuta; s'ka butona që të çojnë jashtë muzeut.

## 8. Siguria

- Rate limit për API publike (p.sh. 120 kërkesa në minutë për IP) dhe për raportimet (5 në orë).
- `museum_views` numëron pa IP dhe pa cookie. S'ka nevojë për banner cookie-sh.
- Markdown-i i eksponateve pastrohet (pa HTML, pa script).
- Kuratori s'mund ta aprovojë eksponatin ku është vetë në kredite.
- Linqet e jashtme (`demo_url`, `repo_url`) vetëm `https://`, me `rel="noopener noreferrer"`.
- Backup i databazës dhe i object storage, të paktën javor.

## 9. Testet që duhen (node:test, si te pjesa tjetër)

- Eksponati me një kredit `pending` nuk publikohet.
- Eksponati `draft` kthen 404 në API publike.
- API publike nuk kthen kurrë `user_id` apo email (test me snapshot të çelësave).
- Snapshot-i me 9 persona nuk ruhet; me 10 ruhet.
- Kuratori nuk e aprovon dot punën e vet.
- Ngarkimi i një skedari `.html` të riemërtuar `.jpg` refuzohet.
- EXIF/GPS mungon pas përpunimit.

## 10. Hostimi dhe kostot teknike

| Pjesa | Opsioni i lirë (fillimi) | Opsioni kur rritet |
| --- | --- | --- |
| Frontend | Vercel (siç e kemi tani) | I njëjti |
| Backend + PostgreSQL | Serveri ekzistues i CampusCare | VPS i veçantë ~10–20 €/muaj |
| Media | Object storage S3-compatible me tarifë të ulët për trafik, ~5 €/muaj për 100 GB **(çmimet për t'u verifikuar para blerjes)** | Serveri i universitetit, nëse IT e lejon |
| CDN | Plani falas i një CDN | I njëjti |
| Domain | Nën-domain i universitetit (p.sh. `muzeu.<departamenti>.umib.net`) **(të pyetet IT)** | |

## 11. Renditja e ndërtimit (për Gentin dhe Fluturën)

1. Migrimi + modeli + API publike vetëm-lexim me të dhëna testuese.
2. Faqet 01, 02, 03 (pa zoom, vetëm imazh) → **demo e parë**.
3. Dërgimi i projektit dhe pëlqimet (08) + paneli i kuratorit (09).
4. Ngarkimi me sharp dhe zoom i thellë.
5. Ecja 360° dhe kodet QR.
6. Snapshot-et dhe "Kampusi në numra".
7. Kiosk, gjuhët EN/SR, 3D.
