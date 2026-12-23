# CampusCare — Document hub ("Dokumentet"): research and plan

> **Hulumtim për ekipin, 22 dhjetor 2026. Teksti është në anglisht, përmbledhja shqip është te [README](README.md).** I mbledhur me AI nga faqe publike. Askush nga ekipi nuk e ka kontrolluar ende: hape burimin para se ta përdorësh një fakt.
>
> **Të vendosura pas hulumtimit, vlejnë mbi tekstin:** çdo student ka llogari umib.net · serverin e jep universiteti · AI-ja e vërtetë hyn në planin e shkurtit. Shih [planin e detajuar](../PLANI-I-DETAJUAR-SHKURT-2027.md).

Researched 22 Dec 2026. Prices are from the vendors' own pages on that date unless marked. Items I could not confirm on a primary source are marked **[unverified]**. Nothing was installed, bought or signed up for.

Context: React 19 + Vite on Vercel, Express + TypeScript on Render, PostgreSQL on Neon, plain SQL migrations with UUID keys, roles `student | mentor | admin`. No file storage today. About 1,400 active students, 6 faculties, UI in Albanian. Deadline: end of February 2027.

---

## 0. The short version

- **Storage:** Cloudflare R2, one bucket in the EU jurisdiction. About **$9–42 per year** for 50–200 GB, downloads free. Runner-up: Backblaze B2 (EU Central), about $3–16 per year.
- **Processing box:** one small VM with 4–8 GB RAM for ClamAV + LibreOffice (Gotenberg) + a worker. On a university server this costs nothing; rented it is about €204–432 per year. Render's small instances cannot run ClamAV (it needs about 3 GiB RAM).
- **Uploads** go from the browser straight to storage with a presigned URL. The API never carries file bytes.
- **Every file is quarantined, scanned and type-checked before anyone can open it.**
- **Viewing:** everything is shown as a PDF in pdf.js. Office files are converted to PDF once, at upload. No Microsoft or Google viewer embeds.
- **Search:** Postgres full-text search with `unaccent` + `pg_trgm` (both available on Neon). No extra search server.
- **Legal:** the hub should be login-only, run under the faculty's name, with an uploader declaration, a report button, and removal within 24 hours. Students' own notes are safe; scanned textbooks are not; slides and past exams need the professor's say.
- **Not Nextcloud.** It is a folder drive, and folders are the Viber problem again. Build it in CampusCare on an S3-compatible store.

---

## 1. Storage

### 1.1 Price table (vendor pages, 22 Dec 2026)

| Provider | Storage price | Egress (downloads) | Free tier / minimum | EU region |
|---|---|---|---|---|
| Cloudflare R2 | $0.0185/GB-mo (see note) | Free | 10 GB, 1M writes, 10M reads per month | Yes, `eu` jurisdiction |
| Backblaze B2 | $6.95/TB-mo (= $0.00695/GB) | Free up to 3x stored, then $0.01/GB | First 10 GB free | Yes, Amsterdam |
| AWS S3 (Frankfurt) | $0.0245/GB-mo | First 100 GB/mo free, then about $0.09/GB | $200 credits for new accounts | Yes |
| Supabase Storage | Pro $25/mo incl. 100 GB, then $0.0213/GB | 250 GB incl., then $0.09/GB | Free: 1 GB, 50 MB per file, project pauses after 1 week idle | Yes (region per project) **[region list not re-checked]** |
| Wasabi | from $7.99/TB-mo | "Free", but only if egress ≤ stored volume | 1 TB minimum charge, 90-day minimum retention | Yes **[regions not re-checked]** |
| Bunny Storage | $0.01/GB-mo (1 region), $0.02 (2 regions) | Free API egress; CDN $0.01/GB in Europe | $1/month minimum | Yes (Frankfurt, London, Stockholm) |
| Hetzner Object Storage | €6.49/mo flat, includes 1 TB | 1 TB/mo included | No free tier | Yes, Germany / Finland |
| Self-hosted (Garage, SeaweedFS) | Hardware only | Free | — | On campus |

Notes:

- **R2 price change.** Cloudflare's page says Standard storage is moving from $0.015 to $0.0185 per GB-month: new subscriptions from 1 Jan 2027 pay $0.0185 at once; subscriptions started before that keep $0.015 until 15 Mar 2027. Egress stays free. Writes $4.50 per million, reads $0.36 per million (beyond the free tier).
- **AWS S3** figures for Frankfurt ($0.0245/GB, PUT $0.0054 per 1,000, GET $0.0043 per 10,000) were read from AWS's own public price list API (published 14 Dec 2026). The $0.09/GB egress figure is AWS's own example for Ireland; the Frankfurt egress row was not read directly **[unverified for Frankfurt]**.
- **Wasabi** is a bad fit: 1 TB minimum bill for 50–200 GB of data, 90-day minimum retention, and its free-egress rule expects monthly downloads to stay below what is stored. A document hub is read far more than it is written.
- **Bunny's S3-compatible API** is in public preview (changelog entry of July 2026, seen through search, **[status not confirmed on the docs page]**); it must be switched on when the storage zone is created and has no object versioning.
- **MinIO: do not start with it.** The community edition went into maintenance mode in late 2025 and the GitHub repository is archived (read-only) as of 2026. No security fixes reach it.
- **Garage** (self-hosted) supports presigned URLs, multipart upload, CORS, and lifecycle rules for expiration and aborting incomplete multipart uploads. It has no versioning and no bucket policies (it uses its own per-key permissions).
- **SeaweedFS** (Apache-2.0) lists presigned URLs, multipart, versioning and lifecycle rules in its S3 gateway and is actively developed.

### 1.2 Feature check for the two finalists

| Need | Cloudflare R2 | Backblaze B2 |
|---|---|---|
| Presigned upload (PUT) | Yes | Yes |
| Presigned download (GET) | Yes, up to 7 days expiry | Yes |
| HTML form POST with size policy | No | No |
| Multipart upload | Yes, up to 10,000 parts | **[not on the page I read]** |
| Lifecycle rules | Delete after N days, move to Infrequent Access, abort multipart, prefix filters | **[not re-checked]** |
| EU data residency | `eu` jurisdiction: objects stay in the EU; cannot be changed later | Region is fixed per account at signup |
| Limits worth knowing | Presigned URLs do not work on a custom domain; single PUT up to 5 GiB | No object tagging, limited ACLs |

### 1.3 Cost for CampusCare, year one

Assumptions: 1,400 students; 50 GB (low) to 200 GB (high) stored; 100–300 GB downloaded per month (about 40,000 opens of a 3 MB file is 120 GB). These are upper bounds: the store starts empty and fills up over the year.

| Provider | 50 GB | 200 GB | Comment |
|---|---|---|---|
| Cloudflare R2 | about $9/yr | about $42/yr | (GB − 10 free) × $0.0185 × 12; downloads free |
| Backblaze B2 | about $3/yr | about $16/yr | Downloads free up to 3x stored; above that $0.01/GB |
| Bunny Storage | $12/yr (minimum) | $24/yr | Plus $1–3/mo if served through the CDN |
| AWS S3 Frankfurt | about $15/yr | about $59/yr | Plus up to about $216/yr egress at 300 GB/mo |
| Hetzner | €78/yr | €78/yr | Flat |
| Wasabi | about $96/yr | about $96/yr | 1 TB minimum |
| Supabase Pro | $300/yr | about $326/yr | Only worth it if the whole backend moved there |

### 1.4 Recommendation

**Cloudflare R2, one bucket created with the EU jurisdiction.**

- Downloads are free without a cap. This workload is download-heavy and hard to predict (exam weeks), so free egress removes the only cost that could surprise the faculty.
- S3 API, so the code uses the standard AWS SDK and stays portable.
- Presigned PUT and GET, lifecycle rules for cleaning quarantine and failed uploads.
- Cost is small enough to be a rounding error in the budget: about $9–42 per year.

Trade-offs to accept: presigned URLs live on Cloudflare's `r2.cloudflarestorage.com` host, not on a CampusCare domain (this is actually good for security, see 2.6); there is no POST policy, so the size limit is enforced by signing the upload and checking afterwards (2.2).

If the faculty prefers the cheapest possible bill, **Backblaze B2 in EU Central** does the same job for a third of the price. Open the account in the EU region from the start; it cannot be changed.

### 1.5 Migration path to a university server

Design for it from day one, so the move is a config change:

1. **Only the S3 API.** Use `@aws-sdk/client-s3` and `@aws-sdk/s3-request-presigner`. No provider-specific SDK or feature (no R2 Workers bindings, no public bucket).
2. **Database stores keys, never URLs.** A file row holds `bucket` + `storage_key`; URLs are signed at request time.
3. **Content-addressed keys** (`files/ab/cd/<sha256>`). They are stable across providers and make copying idempotent.
4. **When the server is ready:** run Garage (or SeaweedFS) on it, copy with `rclone sync` from R2, compare counts and checksums, switch the endpoint and credentials in the environment, keep R2 read-only for a month, then keep it as the off-site backup (or drop it).
5. **Stage it.** The processing VM (section 2.5) is the natural first thing to place on a university server. Storage can follow later. A university server needs: backups to a second location, a public HTTPS endpoint with enough upload bandwidth, someone responsible for patching. If any of these is missing, stay on R2 and use the university server only for processing.

Sources:
- https://developers.cloudflare.com/r2/pricing/
- https://developers.cloudflare.com/r2/reference/data-location/
- https://developers.cloudflare.com/r2/api/s3/presigned-urls/
- https://developers.cloudflare.com/r2/buckets/object-lifecycles/
- https://developers.cloudflare.com/r2/platform/limits/
- https://www.backblaze.com/cloud-storage/pricing
- https://www.backblaze.com/docs/cloud-storage-data-regions
- https://www.backblaze.com/docs/cloud-storage-s3-compatible-api
- https://aws.amazon.com/s3/pricing/ and the public price list https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonS3/current/eu-central-1/index.json
- https://supabase.com/pricing
- https://wasabi.com/pricing and https://wasabi.com/pricing/faq
- https://bunny.net/pricing/storage/ , https://bunny.net/pricing/cdn/ , https://bunny.net/docs/storage/s3
- https://www.hetzner.com/storage/object-storage/
- https://github.com/minio/minio (archived notice)
- https://garagehq.deuxfleurs.fr/documentation/reference-manual/s3-compatibility/
- https://github.com/seaweedfs/seaweedfs

---

## 2. Upload pipeline

### 2.1 The six steps

1. **Ask.** The browser checks extension and size, computes the SHA-256 of the file (Web Crypto), and calls `POST /api/documents/uploads` with name, size, type, hash and the course it belongs to. The API checks login, quota and rate limit. If a clean file with the same hash already exists, it skips the upload and links the new document to the existing file (dedup). Otherwise it creates a `files` row with status `pending` and returns a presigned PUT URL valid for 10 minutes, pointing at `quarantine/<upload-id>`.
2. **Upload.** The browser PUTs the file straight to R2 with a progress bar. The Render API never sees the bytes.
3. **Confirm.** The browser calls `POST /api/documents/uploads/:id/complete`. The API does a HEAD on the object, checks the real size against the declared size and the limit, and queues a scan job.
4. **Check.** The worker streams the object and: recomputes SHA-256; detects the real type from magic bytes; checks type against the allow-list and against the extension; opens Office files as zip and rejects any with a macro project; applies the zip rules; scans with ClamAV. Fail on any step means the object is deleted and the uploader is told why.
5. **Process.** For a clean file the worker copies it to `files/<sha256>`, makes the preview PDF (Office files), the thumbnail, the compressed image variant, and extracts text for search. Then it deletes the quarantine object.
6. **Publish.** Status becomes `published`, or `pending_review` for categories that need a human (past exams, first upload of a new account). Downloads and previews go through `GET /api/documents/:id/url`, which checks login and returns a presigned GET valid for 1–5 minutes, and writes a download log row.

Safety nets: an R2 lifecycle rule deletes anything under `quarantine/` after 2 days and aborts unfinished multipart uploads after 1 day (R2 does the latter after 7 days by default). A sweep job every 10 minutes picks up files stuck in `pending` or `scanning`.

### 2.2 Presigned uploads and size limits

- R2 and B2 support presigned **PUT** only, not browser POST forms. So S3's `content-length-range` policy is not available.
- Sign the `Content-Type` in the URL; a different type fails with 403 (documented by Cloudflare). Signing `Content-Length` the same way should pin the size **[to be tested on R2; not stated in their docs]**.
- Always verify after upload (step 3). That check is the real limit.
- Set CORS on the bucket to the CampusCare origins only, methods PUT/GET/HEAD.
- Treat presigned URLs as bearer tokens: short expiry, never logged.

Suggested limits (tune after a month of real use):

| Limit | Value |
|---|---|
| Per file, documents | 50 MB |
| Per file, images | 15 MB (stored compressed) |
| Per file, zip | 100 MB |
| Per student, total stored | 1 GB |
| Per student, per day | 20 files or 300 MB |
| Upload URL lifetime | 10 minutes |

### 2.3 Resumable uploads

- **Not needed for the first version.** At 50 MB a failed upload is simply retried.
- If large files become common: **S3 multipart** with presigned part URLs (Uppy's AWS S3 plugin does this in the browser; parts are retried one by one). R2 supports multipart up to 10,000 parts.
- **tus** is a clean resumable protocol (HEAD for the offset, PATCH to continue), but it needs a tus server in front of storage. That is one more service to run for little gain here. Supabase Storage has tus built in (6 MB chunks), which only matters if Supabase were the store.

### 2.4 Type checking

Never trust the extension or the browser's `Content-Type`. The worker decides from the bytes (the `file-type` library reads magic numbers and recognises docx/pptx/xlsx inside their zip container).

| Group | Allowed | Notes |
|---|---|---|
| Documents | pdf, docx, pptx, xlsx, odt, odp, ods, txt, md, csv | Core set |
| Images | jpg, png, webp, heic | Re-encoded; EXIF (GPS) stripped |
| Code and notebooks | c, cpp, h, java, py, js, ts, sql, html, css, json, ipynb, m, r | Stored and served as plain text, always as a download, never rendered |
| Archives | zip | Max 100 MB, max 500 entries, no nested archives, no blocked types inside, uncompressed total capped (zip-bomb guard) |
| Old Office | doc, ppt, xls | Accept only if the scan is clean; show the converted PDF by default and label the original "format i vjetër" |

Blocked outright: exe, msi, bat, cmd, com, scr, ps1, vbs, sh, jar, apk, dll, lnk, iso, img, and the macro formats **docm, pptm, xlsm, dotm, potm, xltm**. Also reject any docx/pptx/xlsx that contains `vbaProject.bin` (a macro file renamed to look harmless).

### 2.5 Malware scanning

| Option | Verdict | Why |
|---|---|---|
| **ClamAV, self-hosted (`clamav/clamav` image)** | **Use this** | Free, open source, scans archives and Office files. Needs RAM: ClamAV's docs recommend 3 GiB minimum, 4 GiB preferred; about 1.2 GiB just for signatures and up to 2.4 GiB briefly during the daily reload. |
| ClamAV REST wrapper containers | Optional | Community images that put an HTTP API in front of clamd. Convenient, but third-party code: read it before use **[not vetted]**. Talking to clamd directly over TCP (INSTREAM) from Node avoids the extra layer. |
| VirusTotal public API | **Not allowed** | Their docs: 500 requests/day, 4/minute, and "must not be used in commercial products or services" nor in business workflows that do not contribute new files. It also means sending students' files to a third party. |
| VirusTotal premium | No | Paid, and same privacy problem. |
| Cloudflare WAF malicious-upload detection | No | Enterprise plan with a paid add-on only; and it scans requests passing through Cloudflare's proxy, not direct-to-R2 uploads. |

Where to run it: Render's $7 instance has 512 MB and the 2 GB one costs $25/month; the first size that fits ClamAV comfortably is 4 GB at $85/month. Better:

- **University server VM** (4 GB minimum, 8 GB comfortable): ClamAV + Gotenberg + the worker in Docker Compose. Cost: nothing.
- **Or a rented EU VM:** Hetzner CPX22 (2 vCPU, 4 GB) €16.99–19.99/month, CPX32 (4 vCPU, 8 GB) €30.49–35.99/month, excluding VAT.

Queue: a `jobs` table in Postgres with `FOR UPDATE SKIP LOCKED` (or `pg-boss`). No Redis needed. To avoid keeping Neon awake with constant polling, the API pokes the worker over HTTPS when a job is created, and the worker also sweeps every 10 minutes.

Honest limit: ClamAV catches known malware, not everything. The real protection is the combination: allow-list, macro ban, files never served from the app's own origin, and Office files shown as converted PDFs.

### 2.6 Serving files safely

- Files come from the storage host, not from the CampusCare domain, so a malicious HTML or SVG file cannot run with the app's cookies.
- Presigned GETs set `response-content-disposition: attachment` for everything except the preview PDF, thumbnails and images.
- Buckets are private. No public bucket, no `r2.dev` URL (Cloudflare says it is rate-limited and not for production).

### 2.7 Dedup, quotas, rate limits

- `files.sha256` is unique. Two students uploading the same slides produce two `documents` rows at most, and one stored object. On the document page show "Ky dokument ekziston tashmë" with a link, so the second student is steered to the existing entry instead.
- A takedown marks the hash as blocked, so the same file cannot be re-uploaded (Studocu calls this "stay-down").
- Quota = sum of sizes of the user's current file versions. Rate limits live in the API (the project already has a security module).

Sources:
- https://developers.cloudflare.com/r2/api/s3/presigned-urls/
- https://docs.aws.amazon.com/AmazonS3/latest/API/sigv4-HTTPPOSTConstructPolicy.html (POST policy, for comparison)
- https://tus.io/protocols/resumable-upload
- https://supabase.com/docs/guides/storage/uploads/resumable-uploads
- https://docs.clamav.net/manual/Installing/Docker.html
- https://docs.virustotal.com/docs/public-vs-premium-api
- https://developers.cloudflare.com/waf/detections/malicious-uploads
- https://render.com/pricing
- https://www.hetzner.com/cloud/regular-performance/
- https://github.com/sindresorhus/file-type

---

## 3. Viewing without downloading

### 3.1 Recommendation: one viewer, PDF everywhere

| File | What the student sees | How |
|---|---|---|
| PDF | The PDF itself | pdf.js in the page, loaded only when a document is opened |
| docx, pptx, xlsx, odt, odp, ods, old Office | A PDF made at upload | Gotenberg (LibreOffice headless) on the worker VM |
| Images | A compressed WebP | `sharp`: longest side 1600 px for viewing, 320 px thumbnail |
| txt, md, code | Plain text in a `<pre>`, first 200 KB | Fetched as text, escaped, never rendered as HTML |
| zip | File list only | Read from the archive index during processing |

The original file is always kept and offered under "Shkarko origjinalin".

### 3.2 Office conversion

- **Gotenberg** is a Docker image that wraps LibreOffice behind one HTTP route (`POST /forms/libreoffice/convert`), accepts Word, Excel, PowerPoint and OpenDocument, and returns a PDF. Its install guide asks for at least 512 Mi of memory; give it 1–2 GB for big slide decks **[peak memory for large pptx not documented; test with real UMIB slides]**.
- Run it as a job, not on demand: convert once after the scan, store `previews/<sha256>.pdf`. Converting takes seconds; students never wait for it.
- Running conversion on files that already passed the scan, inside a container with no network access and a timeout, keeps the risk low.
- Fidelity: fonts are the usual problem. Install the common free metric-compatible fonts (Liberation, Carlito, Caladea, DejaVu, Noto) in the image so Albanian `ë` and `ç` and Calibri/Cambria layouts survive.
- It can run on a small instance, but not together with ClamAV in under 4 GB.

### 3.3 Why not the Microsoft or Google viewer embeds

- Both fetch the file themselves, so the file must be reachable from the public internet without login. That means handing a signed link to a third party for every view; a tester in Microsoft's own Q&A found a removed document stayed viewable through the viewer until the next day (cached).
- Neither is a supported product with terms for this use: Microsoft's community answers give no commitment on lifetime, and cite a 10 MB limit **[unverified, forum source]**. The Google Docs viewer URL is likewise undocumented **[unverified]**.
- They break the "light" goal: each view loads a heavy third-party app.

### 3.4 Keeping it light on mobile data

- Lists show a 320 px WebP thumbnail (first page), about 10–25 KB each, lazy-loaded.
- Show the file size before any download ("PDF · 2,4 MB").
- pdf.js with HTTP range requests loads only the pages being read, not the whole file. R2 serves range requests **[standard S3 behaviour; not re-checked on R2 docs]**.
- Load the pdf.js bundle only on the viewer route (dynamic import), so the rest of the app stays small.
- Phone photos of the whiteboard are typically 3–8 MB; the viewing copy is a few hundred KB.
- Optional later: offline pinning of a document (service worker cache).

Sources:
- https://mozilla.github.io/pdf.js/
- https://gotenberg.dev/docs/convert-with-libreoffice/convert-to-pdf and https://gotenberg.dev/docs/getting-started/installation
- https://sharp.pixelplumbing.com/
- https://learn.microsoft.com/en-us/answers/questions/5191451/what-is-the-status-of-view-officeapps-live-com

---

## 4. Organisation and search

### 4.1 Taxonomy

```
Fakulteti → Programi (BSc/MSc) → Lënda (viti, semestri) → Dokumenti (lloji, viti akademik)
```

- **Courses are seeded by admins** from the official curricula, not typed by students. This is what stops "Baza e te dhenave", "BD", "Databaza" becoming three places.
- **Document type** (fixed list): Ligjëratë, Ushtrime, Laboratorike, Kollokfium/Provim i kaluar, Shënime, Përmbledhje, Projekt/Seminar, Skriptë, Tjetër.
- **Academic year** (e.g. 2026/27) on every document, so old material stays findable and visibly dated.
- **Tags** are free but suggested from existing ones; lower-cased; at most 5 per document.
- **No personal names needed.** A document is identified by course + type + academic year + title ("Ligjërata 4 — Normalizimi"). The upload form has no professor field, and the rules say not to put names in titles.
- **Versions:** "Ngarko version të ri" adds a file to the same document. The latest is shown; older ones stay in history. Votes and comments stay with the document.
- **"Verifikuar" badge:** given by a class representative or an assistant for that programme and year (a scoped permission on top of the existing `mentor` role), meaning "this is the right material for this course".
- **"E dobishme"**: one helpful vote per student per document. No star ratings (too few votes per document to mean anything).
- **Report button** on every document with fixed reasons: të drejta autori, lëndë e gabuar, të dhëna personale, përmbajtje e papërshtatshme, virus/skedar i dëmtuar, tjetër.
- **Default view** for a student: their own programme and semester, newest and most helpful first.

### 4.2 Search in Postgres

- **No Albanian stemmer exists in Postgres**, so use the `simple` configuration (no stemming) with the `unaccent` dictionary in front. Then `çështje`, `ceshtje` and `Çështje` all match. Students mostly type without `ë` and `ç`, so this is the part that matters.
- Put `unaccent` inside a text search configuration, not as a function call. The PostgreSQL docs show this pattern (`ALTER TEXT SEARCH CONFIGURATION ... ALTER MAPPING ... WITH unaccent, <dictionary>`). A `to_tsvector('sq', ...)` call with a named configuration can then be used in a stored generated column and a GIN index, which a bare `unaccent()` call cannot (it is not immutable).
- Weights: title A; course name, tags and type B; description C; extracted file text D (cap the stored text at about 1 MB per file).
- **`pg_trgm`** on title and course name for typos and partial words ("normalizm" finds "normalizimi") and for autocomplete.
- Both `unaccent` and `pg_trgm` are on Neon's supported extension list.
- This is enough for tens of thousands of documents. A separate search engine is not needed.

### 4.3 Text extraction

- **Simplest path:** every Office file already becomes a PDF (3.2), so extract text from PDFs only, with one tool: `pdfjs-dist` (`getTextContent`) in Node, or `pdftotext` from poppler in the worker image.
- If text is wanted straight from the originals: `mammoth` for docx, `officeparser` for pptx/xlsx/odt.
- Text files and code are indexed as they are (size-capped).

### 4.4 OCR for photographed pages (optional, later)

- Tesseract has Albanian data: the language code is `sqi`, shipped as `tesseract-data-sqi` on Arch and `tesseract-ocr-data-sqi` on Alpine, from the official tessdata repositories (Apache-2.0). **[File seen in distro packages; the GitHub file list was truncated when checked.]**
- Run `sqi+eng` as a low-priority job, only for images and for PDFs with no text layer. `tesseract.js` works in Node without a system install, but the native binary in the worker image is faster.
- Expect poor results on angled whiteboard photos and handwriting. Treat OCR text as a search aid only, never show it as the document. This belongs after launch.

Sources:
- https://www.postgresql.org/docs/current/unaccent.html
- https://www.postgresql.org/docs/current/pgtrgm.html
- https://neon.com/docs/extensions/pg-extensions
- https://github.com/tesseract-ocr/tessdata_fast , https://archlinux.org/packages/extra/any/tesseract-data-sqi/ , https://pkgs.alpinelinux.org/package/v3.21/community/x86_64/tesseract-ocr-data-sqi
- https://github.com/mwilliamson/mammoth.js , https://github.com/harshankur/officeParser

---

## 5. Copyright and academic integrity

Not legal advice. The faculty's legal office should read this section before launch; the points marked [unverified] are the ones to put in front of them.

### 5.1 The law in Kosovo

Verified:

- The current act is **Law No. 08/L-205 on Copyright and Related Rights**, published in Official Gazette No. 22/2023 on 12 Oct 2023, in force from 27 Oct 2023. It repealed Law No. 04/L-065 (2011) and its amendments 05/L-047 (2016) and 06/L-120 (2019). (Official Gazette record.)
- It was written to match EU law, including the InfoSoc Directive 2001/29/EC and the Digital Single Market Directive (EU) 2019/790. (Law-firm newsletter; AIPPI note.)
- It keeps a **private-use exception**: a lawfully published work may be reproduced for private and personal use without the author's consent. (AIPPI note; fragment of the English text seen in search.)
- It has an exception for **teaching or scientific research** ("për mësimdhënie ose kërkim shkencor në të gjitha nivelet", fragment of the Albanian text seen in search).
- **Articles 59–63** carry over the EU rules on online content-sharing platforms: a platform avoids liability for users' uploads only under conditions, including acting promptly to remove or block material once it knows it is infringing. (AIPPI note.)
- Disputes about platforms' use of protected content can go to mediation under the law. (Law-firm newsletter.)

Not verified — the official PDF sits behind bot protection and could not be read:

- The exact article numbers and wording of the private-use and teaching exceptions. **[unverified]**
- Whether the teaching exception follows Article 5 of the EU directive: digital use for illustration in teaching, under the responsibility of an educational establishment, in a secure electronic environment open only to its students and teaching staff, with the source named. **[unverified; this is the EU model the law was patterned on]**
- Who owns material made by a professor as part of the job (author or university). **[unverified]**
- Whether a non-profit, login-only university repository counts as an "online content-sharing service provider" at all. The EU definition excludes non-profit educational and scientific repositories. **[unverified for Kosovo]**
- Personal data falls under Kosovo's data protection law (Law No. 06/L-082).

What this means in practice:

- **Private use does not cover sharing.** A student may copy a chapter for themselves; uploading it for 1,400 others is making it available to the public, which the exception does not reach.
- **The teaching exception favours an official, closed system.** If it follows the EU model, it helps only when the platform is run under the faculty's responsibility and is open only to its own students and staff. That is a strong reason to make the hub login-only and to have the faculty, not a student group, as the named operator.

### 5.2 Risk by type of content

| Content | Risk | Why | Rule |
|---|---|---|---|
| A student's own notes, summaries, solved exercises | Low | The student is the author | Allowed |
| Lecture slides | Medium | The professor (or the university) is the author; often also contain images from textbooks | Allowed unless the professor objects; professors can claim and remove |
| Past exams and colloquia | Medium–high | Authored by the professor; some reuse questions; integrity issue | Only where the course allows it; held for review |
| Scanned or downloaded textbooks, whole chapters | High | Classic infringement; publishers do act | Not allowed |
| Paid course material, solution manuals | High | Same | Not allowed |
| Current assignments, live exam questions, other students' work | High (integrity) | Cheating, not copyright | Not allowed |
| Grade lists, attendance sheets, anything with names, ID numbers, phone numbers | High (privacy) | Personal data of others | Not allowed |
| Open-licensed material, official public documents | Low | Licence allows it | Allowed, state the source |

### 5.3 How the big platforms handle it

- **Studocu** (its own Copyright & DSA page): a notice-and-action procedure; valid notices lead to removal "generally within 24 hours"; automated filters block clearly infringing uploads; removed files cannot be re-uploaded ("stay-down"); a strike for each removed or blocked upload, five strikes suspend uploading; counter-notice and complaint routes; yearly transparency reports. Its help pages say takedown requests must come from the rights holder or an authorised agent and that uploading infringing material breaks the Terms of Use.
- Even so, a Dutch university has sued Studocu over professors' materials, arguing the university owns them (press report). Notice-and-takedown lowers the risk; it does not make slides free to share.
- **Course Hero:** rights holders use a takedown form; university copyright offices report about 48 hours to removal and tell professors the request must come from the author personally **[from university guidance pages, not Course Hero's own page, which could not be read]**.

The lesson for CampusCare: it has an advantage no commercial platform has. The professors are inside the system. Give them a one-click claim instead of a legal form.

### 5.4 Proposed rules (Rregullorja e Dokumenteve)

1. **Login only.** Only UMIB accounts see or download documents. Nothing is public or indexed by search engines.
2. **Uploader declaration**, ticked on every upload: "Ky material është imi, ose kam leje ta ndaj, dhe nuk përmban të dhëna personale të të tjerëve."
3. **Own work is welcome:** notes, summaries, solved exercises, project reports.
4. **Slides:** allowed by default only if the professor has not opted out. Each professor (or the department) can set "mos lejo ngarkimin e materialeve të mia" per course, and can claim any document as theirs to remove it at once, without giving a reason.
5. **Past exams:** only for courses where the professor has allowed it. They stay in `pending_review` until a class representative or assistant approves.
6. **No books:** no scanned or downloaded textbooks, no whole chapters, no paid material, no solution manuals. Link to the library or the legal source instead.
7. **No cheating material:** no current assignments, no live exam content, no one else's graded work.
8. **No personal data:** no grade lists, no attendance sheets, no screenshots of chats with names or numbers.
9. **Report button** on every document. A report with reason "të drejta autori" or "të dhëna personale" hides the document from everyone but moderators immediately, pending review.
10. **Takedown within 24 hours** of a valid notice (same day for personal data). A contact address for rights holders outside the university is published on the page.
11. **Stay-down:** a removed file's hash is blocked from re-upload.
12. **Strikes:** three upheld removals in a semester suspend a student's upload right for that semester; repeated or deliberate cases go to the faculty.
13. **Appeal:** the uploader is told why and can answer once; a second moderator decides.
14. **Audit:** every moderation action is logged (who, what, when, why). Publish simple numbers each semester (uploaded, removed, why).
15. **Uploader identity:** shown to moderators always; shown to students as the uploader chooses (name or "Student i vitit 3").

Decisions the faculty has to make before launch: who the named operator is; the default for slides (opt-out as above, or opt-in per professor); whether past exams are allowed at all; who handles takedowns during holidays.

Sources:
- https://gzk.rks-gov.net/ActDetail.aspx?ActID=83132 (Official Gazette record of Law 08/L-205)
- https://mkrs-ks.org/repository/docs/LAW_NO._08_L-205_ON_COPYRIGHT_AND_RELATED_RIGHTS.pdf (official English text; could not be opened by the tools, open it in a browser)
- https://www.aippi.org/news/new-law-on-copyright-entered-into-force-in-kosovo/
- http://www.bogalaw.com/pdf/Law%20On%20Copyright%20and%20Related%20Rights%20-%20Kosovo.pdf
- https://commons.wikimedia.org/wiki/Commons:Copyright_rules_by_territory/Kosovo
- https://eur-lex.europa.eu/eli/dir/2019/790/oj (EU model: Article 5 teaching, Article 17 platforms)
- https://www.studocu.com/blog/de/copyright-dsa
- https://help.studocu.com/hc/en-us/articles/360047260712-How-do-I-report-copyrighted-materials-on-Studocu
- https://siliconcanals.com/?p=113718 (press report on the university lawsuit)
- https://copyright.universityofcalifornia.edu/ownership/protect-course-materials.html
- https://copyright.psu.edu/2017/08/requesting-removal-of-infringing-material

---

## 6. Comparable products

| Product | What it does well | What to copy | What to avoid |
|---|---|---|---|
| Studocu | Course-first structure, ratings, previews | Course → type browsing, "helpful" votes, 24 h takedown, stay-down | Paywall and upload-to-unlock; fights with universities |
| Course Hero | Huge library | Takedown form | Same paywall model; reputation as a cheating site |
| Moodle and similar LMS | Official files per course, placed by teachers | Link out to it for official material | Students cannot contribute; access tied to enrolment and ends with the course |
| Google Classroom / shared drives | Familiar, free previews | Fast preview, simple sharing | Folder chaos, no course metadata, needs a Workspace tenant; a shared drive holds up to 1 million items and 600 direct members |
| Nextcloud | Self-hosted drive with previews, sync, antivirus and office apps | Nothing needed for this use | See below |
| Discord | Channels per topic | — | 20 MB cap for free accounts (Discord's help article); links shared outside Discord expire after 24 hours (press report, 2023) |
| Viber | Everyone already has it | — | See below |

**Why Viber files stop opening.** Viber's own help page says: "Any media files that aren't opened will be deleted after 14 days as we don't keep your data on Rakuten Viber's servers." Files live on phones, not on a server. If a student did not open a file within 14 days, joined the group later, changed phone, cleared storage, or has "Keep media" set to a week or a month, the file is gone for them. That is the exact problem the hub solves, and it is worth saying in the launch message. (Viber's maximum file size is commonly given as 200 MB **[unverified, third-party sources]**.)

**UMIB's own LMS.** I found no public information on whether UMIB runs Moodle or another LMS **[unverified]**. If it does, the hub should link to it for official material rather than duplicate it.

**Could Nextcloud be the backend instead of building?**

| For | Against |
|---|---|
| Ready today: upload, preview, sharing, mobile apps | It is a folder tree. No faculty → course → type model, no "verified" badge, no helpful votes, no review queue, no takedown flow |
| Antivirus app (ClamAV) and office viewers exist | A second login and a second UI unless SSO is built; students leave CampusCare to use it |
| Fully on a university server | A PHP stack to install, patch and upgrade (PHP 8.3+, MariaDB or PostgreSQL, 512 MB per PHP process recommended); someone must own it for years |
| | Full-text search needs yet another service |
| | Folders drift into the same mess as a group chat |

Verdict: build the hub inside CampusCare on S3-compatible storage. The parts that are hard to build (storage, scanning, conversion) are bought or reused; the part that makes it useful (course structure, moderation, search) is small and is the product. Revisit Nextcloud only if the faculty separately wants a staff file drive.

Sources:
- https://help.viber.com/hc/en-us/articles/9085121209117-Manage-your-desktop-settings
- https://support.discord.com/hc/en-us/articles/25444343291031-File-Attachments-FAQ
- https://www.engadget.com/discord-is-switching-to-expiring-links-for-files-shared-off-platform-202533531.html
- https://support.google.com/a/users/answer/7338880
- https://docs.nextcloud.com/server/stable/admin_manual/installation/system_requirements.html

---

## 7. Data model and effort

### 7.1 Tables (sketch, in the project's SQL style)

```sql
-- Catalogue (seeded by admins)
faculties   (id uuid pk, name, slug unique)
programmes  (id uuid pk, faculty_id fk, name, level check in ('bsc','msc'), slug)
courses     (id uuid pk, programme_id fk, name, code, study_year smallint,
             semester smallint, is_active bool,
             allow_slides bool default true, allow_past_exams bool default false)

-- Stored objects (one row per unique file content)
files (
  id uuid pk,
  sha256 char(64) unique not null,
  size_bytes bigint not null,
  mime_detected text not null,          -- from magic bytes, not from the browser
  ext text not null,
  storage_key text not null,            -- files/ab/cd/<sha256>
  status text check in ('pending','scanning','clean','rejected','blocked'),
  reject_reason text,
  scanned_at timestamptz, scanner_version text,
  preview_key text,                     -- previews/<sha256>.pdf (null for PDFs)
  thumb_key text,
  page_count int,
  extracted_text text,                  -- capped
  created_at timestamptz
)

-- What students see
documents (
  id uuid pk,
  course_id fk not null,
  uploader_id fk users on delete set null,
  title varchar(200) not null,
  description text,
  doc_type text check in ('lecture','exercises','lab','past_exam','notes',
                          'summary','project','script','other'),
  academic_year char(7) not null,       -- '2026/27'
  language char(2) default 'sq',
  status text check in ('processing','pending_review','published','hidden','removed'),
  current_version_id uuid,
  show_uploader bool default true,
  verified_by fk users, verified_at timestamptz,
  helpful_count int default 0, download_count int default 0,
  search tsvector generated always as (...) stored,   -- title A, tags/course B, description C, text D
  created_at, updated_at, deleted_at
)

document_versions (id uuid pk, document_id fk, file_id fk, version_no int,
                   original_filename text, note text, uploaded_by fk, created_at,
                   unique (document_id, version_no))

tags              (id uuid pk, name citext unique)
document_tags     (document_id fk, tag_id fk, primary key (document_id, tag_id))
document_votes    (document_id fk, user_id fk, created_at, primary key (document_id, user_id))

document_reports  (id uuid pk, document_id fk, reporter_id fk,
                   reason check in ('copyright','wrong_course','personal_data',
                                    'inappropriate','malware','other'),
                   details text, status check in ('open','upheld','dismissed'),
                   resolved_by fk, resolved_at, resolution_note, created_at)

document_downloads (id bigserial pk, document_id fk, version_id fk, user_id fk,
                    kind check in ('preview','download'), created_at)

upload_sessions   (id uuid pk, user_id fk, file_id fk, declared_size bigint,
                   declared_sha256 char(64), declaration_accepted_at timestamptz,
                   expires_at, completed_at)

blocked_hashes    (sha256 char(64) pk, reason, blocked_by fk, created_at)   -- stay-down
course_stewards   (course_id or programme_id + study_year, user_id, role)   -- class reps, assistants
professor_optouts (course_id fk, set_by fk, scope, created_at)
jobs              (id, kind, payload jsonb, status, attempts, run_after, locked_at)
```

Indexes: GIN on `documents.search`; GIN trigram on `documents.title` and `courses.name`; btree on `documents (course_id, status, created_at desc)`; unique on `files.sha256`.

Notes:

- `files` is separate from `documents` so dedup, scanning and takedown work on content, while titles, courses and votes belong to the document.
- `document_downloads` grows fast. Keep 90 days of rows and roll older ones into daily counts. It also holds personal data (who opened what), so keep it out of general analytics.
- Moderation actions go into the existing security/audit module rather than a new table.
- Storage objects are deleted only by a job, 30 days after a file has no remaining live version (so mistakes can be undone), except for takedowns, which delete at once.

### 7.2 Tasks

Sizes are relative, for one student developer: **S** = a few days, **M** = about a week, **L** = two weeks or more.

| # | Task | Size | Depends on |
|---|---|---|---|
| 1 | R2 bucket (EU), CORS, lifecycle rules, keys in Render env | S | Faculty pays / account owner decided |
| 2 | Migrations: catalogue, files, documents, versions, tags, votes, reports, downloads, jobs | M | — |
| 3 | Seed faculties, programmes and courses from the official curricula | M | Curricula from the faculty |
| 4 | Upload API: start, complete, quota, rate limit, dedup, presigned PUT | M | 1, 2 |
| 5 | Upload UI: drag and drop, client checks, hashing, progress, declaration, course picker | M | 4 |
| 6 | Worker VM: Docker Compose with ClamAV, Gotenberg, worker; deploy and monitoring | M | Server or rented VM |
| 7 | Worker: job queue, type sniffing, macro and zip rules, ClamAV scan, promote or reject | L | 2, 6 |
| 8 | Worker: Office → PDF, thumbnails, image compression | M | 7 |
| 9 | Worker: text extraction and search index | S | 8 |
| 10 | Browse UI: faculty → programme → course → documents, filters, sorting | M | 2, 3 |
| 11 | Document page: pdf.js viewer, image and text preview, download, versions | M | 8 |
| 12 | Search API and UI: full-text + trigram, autocomplete | M | 9 |
| 13 | Helpful votes, tags, "my uploads" page | S | 10 |
| 14 | Report button, moderation queue, hide / remove / restore, strikes, stay-down | M | 2 |
| 15 | Verified badge and class-rep / assistant permissions | S | 14 |
| 16 | Professor opt-out and one-click claim | S | 14 |
| 17 | Rules page (Rregullorja), takedown contact, upload declaration text in Albanian | S | Faculty legal review |
| 18 | Notifications: scan result, new document in my course, report outcome | S | Existing notification module |
| 19 | Security review of the whole upload path; abuse tests (renamed exe, macro docx, zip bomb, oversize, expired URL) | M | 4–8 |
| 20 | Load and data-use test on a phone over mobile data; tune limits | S | 11 |
| 21 | Admin statistics: storage used, uploads, removals per semester | S | 14 |
| 22 | OCR for images and scanned PDFs (Tesseract `sqi+eng`) | M | After launch |
| 23 | Multipart / resumable uploads for files over 50 MB | M | Only if needed |
| 24 | Move storage to a university server (Garage + rclone, backup plan) | L | After launch; server available |

A sensible split for three or four developers: one on storage + upload API (1, 2, 4), one on the worker (6–9), one or two on the UI (5, 10–13), and moderation + rules (14–17) shared once the core works. Tasks 1–12, 14, 17 and 19 are the launch set; 13, 15, 16, 18, 20, 21 are polish that fits before the end of February if the launch set lands in January; 22–24 are for after.

### 7.3 Risks to plan around

- **Empty shelves.** A hub with nothing in it stays empty. Before launch, have class representatives upload the current semester's material for each course, and ask a few willing professors to place their slides officially.
- **The server decision.** If the university server is not ready in January, rent the small VM for a few months; do not block the worker on it.
- **Legal sign-off** on section 5.4 takes calendar time. Start it first, not last.
- **Bills in a student's name.** The R2 account and any VM should belong to the faculty, not to a student's personal card.
