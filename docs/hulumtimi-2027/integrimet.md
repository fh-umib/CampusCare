# CampusCare: integrations research (for a "fully done" app by end of February 2027)

> **Hulumtim për ekipin, 22 dhjetor 2026. Teksti është në anglisht, përmbledhja shqip është te [README](README.md).** I mbledhur me AI nga faqe publike. Askush nga ekipi nuk e ka kontrolluar ende: hape burimin para se ta përdorësh një fakt.
>
> **Të vendosura pas hulumtimit, vlejnë mbi tekstin:** çdo student ka llogari umib.net · serverin e jep universiteti · AI-ja e vërtetë hyn në planin e shkurtit. Shih [planin e detajuar](../PLANI-I-DETAJUAR-SHKURT-2027.md).

Researched 22 Dec 2026. Pages were read as text only; nothing was installed, downloaded, signed up for or logged into. Anything I could not confirm is marked **unverified**. umib.net and smu.umib.net were read only through their public pages.

Repo check: the CampusCare repo has **no** service worker, web manifest, web push, ICS, cron, transactional email, Google/Microsoft sign-in, speechSynthesis or umib.net import code yet (grep over `frontend/` and `backend/`). Every item below is new work.

---

## 1. umib.net as a data source

**It is WordPress, and the public REST API and RSS are open.** (Tested 22 Dec 2026.)

| Probe | Result |
|---|---|
| `GET https://umib.net/wp-json/wp/v2/posts` | 200, JSON. `X-WP-Total: 4457` posts, 446 pages of 10 |
| `GET https://umib.net/feed/` | 200, `application/rss+xml` |
| `GET https://umib.net/category/njoftime/feed/` (per-category feed) | 200, RSS |
| `GET https://umib.net/wp-json/` | 200. Namespaces include `wp/v2`, `yoast/v1`, `wpml/v1` (multilingual, Albanian + English), `contact-form-7/v1`, `wp-statistics/v2`, `monsterinsights/v1` |
| `GET https://umib.net/robots.txt` | Yoast block: `User-agent: * / Disallow:` (empty, so nothing is disallowed). Sitemap: `http://umib.net/sitemap_index.xml` |

Sources: https://umib.net/wp-json/wp/v2/posts , https://umib.net/feed/ , https://umib.net/robots.txt , https://umib.net/wp-json/

**Categories that matter** (from `/wp-json/wp/v2/categories`, 67 total; post counts in brackets):

- General: `lajme` Lajme (2,584), `njoftime` Njoftime (880), `konkurse` (232), `bursa` (142), `erasmus` (70), `mobilitete` (64), `evente` (26), `praktike` (14), `trajnime` (24)
- **One category per faculty** (six faculties): `fakulteti-juridik` (1,124), `fakulteti-i-gjeoshkencave` (1,054), `fakulteti-i-edukimit` (922), `fakulteti-i-teknologjise-ushqimore` (916), `fakulteti-ekonomik` (881), `fakulteti-i-inxhinierise-mekanike-dhe-kompjuterike` (880)
- **Exam terms / schedules per faculty** ("afatet"): `afatet_edukim` (74), `afatet_fimk` (69), `afatet_gjeo` (48), `afatet_juridik` (44), `afatet_ekonomik` (41), `afatet_ftu` (41)
- Tags are barely used (14 tags, max 4 posts each), so filter by **category**, not tag.

Source: https://umib.net/wp-json/wp/v2/categories?per_page=100

**What exam schedules look like:** the `afatet_*` posts are short notices with the timetable as **PDF attachments**. Example: the FIMK September 2026 exam post links three PDFs under `/wp-content/uploads/2026/08/`. Older static "Orari i provimeve" pages per faculty date from 2022. So the API gives the *notice + link*, not structured exam rows. Parsing the PDFs is fragile; link to them instead.
Source: https://umib.net/orari-i-provimeve-per-afatin-e-shtatorit-2026-2/ ; https://umib.net/wp-json/wp/v2/pages?search=orari

**Can the backend pull official news automatically? Yes.** Suggested design:

- Cron every 15–30 min: `GET /wp-json/wp/v2/posts?after=<last_seen>&per_page=20&_fields=id,date,modified,link,title,excerpt,categories` (WP REST supports `after`; a `modified_after` filter also exists in recent WordPress versions, **unverified** for this site's WP version).
- Store `wp_id`, title, excerpt, `link` (shown as **"Burimi: umib.net"**), `date`, `modified`, and category mapped to faculty. If `modified` changes, reuse CampusCare's existing "changed announcement, old version shown" feature.
- Per-faculty feeds feed straight into the **faculty museums** in the 3D campus: each of the six museums can show a live "Lajmet e fakultetit" wall plus its `afatet_*` exam notices.
- Show title, short excerpt and link, with the source credited.
- Be polite: one request per run, `_fields` to keep responses small, a clear User-Agent, back-off on errors.

**Risks:** Cloudflare could challenge datacenter IPs (Render, Fly) (**unverified**; it worked from here). The site structure is ad hoc (new categories appear per project), and schedules stay as PDFs.

---

## 2. SMU (the UMIB student system)

- URL: **https://smu.umib.net**. Title "SMU – Sistemi i Menaxhimit Universitar". Footer: **"© Unisoft 2026 – SMU Mitrovicë"**. Vendor identity beyond the footer (the company's site, other clients) is **unverified**. The University of Prizren has a public tender for "licenca të SMU – Sistemit të Menaxhimit Universitar dhe mirëmbajtja", which suggests the same product line at another public university (**unverified** that it's the same vendor).
  Sources: https://smu.umib.net/ ; https://uni-prizren.com/wp-content/uploads/2023/05/22-28-Kontrata-per-Sistemin-e-Menaxhimit-Universitar.pdf ; UMIB article on SMU modules: https://www.umib.net/en/?p=37287
- Login is username + password (`/Account/Login`), with no Google/Microsoft sign-in observed.
- **Public pages without login** (good deep-link targets): online admission `/AplikimiFindApp`, transfer `/StudentiKerkesaTrasnfer`, payment slips `/GjenerimiFletepageses`, diploma status `/DiplomaOnline`, official holidays `/Holidays`, regulations `/RregulloretPublic`, admission results `/ShpalljaRezultateveProvimPranues`.
- **Public API: none found** (**unverified** whether the vendor offers one privately).

**Realistic options:**

| Option | Value | Effort | Needs UMIB? | Notes |
|---|---|---|---|---|
| Deep links to the public SMU pages above, in Albanian, from the right CampusCare screens | Med | S | No | Do this now |
| CSV export from student services (e.g. list of active student index numbers + faculty, for sign-up checks; exam dates) | High | M | **Yes**, plus a data-processing agreement under Kosovo Law 06/L-082 | Manual upload by an admin each semester |
| Official API through UMIB and the vendor | High | L | **Yes**, plus the vendor | Not realistic by February; start the conversation |
| Scraping behind login, or asking students for SMU passwords | — | — | — | **Don't.** Security, legal and trust risk |

---

## 3. Student identity (who counts as a real UMIB student)

Evidence:

- `umib.net` mail runs on **Google Workspace** (the homepage "Email" button opens Google mail: https://umib.net/).
- UMIB published Google Meet + Google Classroom how-to videos in March 2020: https://umib.net/video-udhezuese-per-perdorimin-e-google-meet-dhe-google-classroom/
- **Every student has an `@umib.net` account** (confirmed by the team, 22 Dec 2026).

**Decision:**

- **Primary:** "Kyçu me Google", passing `hd=umib.net` as a UI hint and **verifying the signed ID token's `hd` claim server-side**. Google warns the `hd` request parameter alone does not restrict access. Source: https://developers.google.com/identity/openid-connect/openid-connect

---

## 4. Notifications

**Web Push (PWA).**
- iOS/iPadOS **16.4+** supports Web Push **only for web apps added to the Home Screen**. Permission may be requested only after a direct user action (a tap). It uses the standard W3C Push API, Notifications API and Service Workers. Source: https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/
- Android Chrome and desktop browsers support it without installing. The server signs pushes with VAPID keys (RFC 8292); no paid provider is needed.
- Value **High**, effort **M**, cost **€0**, no UMIB dependency. Risks: iOS users must install the PWA first (needs an in-app "Shto në ekranin kryesor" guide); permission fatigue (let students pick per faculty / per type).

**Email (transactional: verification codes, mentor replies, a weekly digest).**

| Provider | Free tier | Cheapest paid |
|---|---|---|
| Resend | 3,000 emails/month, **100/day**, 3 domains | Pro $20/month, 50,000 emails |
| Brevo | **300/day** (~9,000/month), no card; account must be approved for sending | from $9/month for 5,000 emails |

Sources: https://resend.com/pricing ; https://www.brevo.com/products/transactional-email/ and https://www.brevo.com/features/email-api/ (Brevo's pricing page did not render as text; the figures come from Brevo's own product pages).

- An email to all ~1,400 students in one day exceeds both free daily caps, so use email for transactional mail only and push for broadcasts.
- **Render's free tier blocks outbound ports 25, 465 and 587** (https://render.com/docs/free), so send through the provider's **HTTP API**, not SMTP.
- You need a sending domain you control. A project domain is fine; using umib.net would need UMIB IT to add DNS records.

**Viber.**
- **Bots:** Viber's help center states that chatbots created on or after **5 Feb 2024** pay a **€100/month maintenance fee per bot**, plus charges for chatbot-initiated messages, which vary by country. Seen in Viber's own help-center article via search; the page returned 403 to a direct fetch. Sources: https://help.viber.com/hc/articles/15247629658525-Bot-commercial-model ; FAQ https://help.viber.com/hc/en-us/articles/15383950711197 . **Too expensive for a student project.**
- **Channels Post API:** posts text (up to 7,000 characters) and links to a **Viber Channel**. Only a **Channel super admin** can get the token (from the channel's "Developer Tools"). Needs a webhook with a trusted SSL certificate and has rate limits. The docs mention **no cost** (**unverified** that it is free). Source: https://developers.viber.com/docs/tools/channels-post-api/
- **Realistic path:** if UMIB or the student parliament owns an official Viber Channel and its super admin agrees, CampusCare can auto-post verified announcements there with a link back. Value **High** (students already live in Viber), effort **S–M**, but **needs UMIB/parliament**. Risk: whoever holds the token can post as the channel.

---

## 5. Calendar (ICS feeds)

- iCalendar is RFC 5545 (events are `VEVENT`, reminders are `VALARM`). Source: https://www.rfc-editor.org/rfc/rfc5545
- Google Calendar: "Other calendars → From URL" subscribes to a public calendar URL. Source: https://support.google.com/calendar/answer/37100
- iPhone: Calendar → Add Calendar → **Add Subscription Calendar** → paste the `.ics` URL. Tapping an `.ics` link also works. Source: https://support.apple.com/en-us/102301 ; https://support.apple.com/guide/iphone/use-multiple-calendars-iph3d1110d4/ios
- **Plan:** `GET /api/calendar/:faculty.ics` (public events and exam-term notices with the umib.net link) plus an optional private per-user feed with an unguessable token (saved events). Use stable `UID`s so changes update instead of duplicating.
- Value **High** (exam dates are the #1 student need), effort **S**, cost €0, no UMIB dependency for the format. Exact exam rows need structured data (admin entry or a CSV from the faculty), since umib.net only has PDFs.
- Risk: Google refreshes subscribed calendars slowly (delay **unverified**; Google's page doesn't state it). Tell students "changes can take hours; the app is always current".

---

## 6. Accessibility integrations

**Text-to-speech in Albanian (sq):**
- Web Speech API voices depend on the device: `getVoices()` returns the voices available on the current device. Source: https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/getVoices
- **Android:** Google lists Albanian among the Google Text-to-Speech languages TalkBack supports, though "some devices may not support all languages". Source: https://support.google.com/accessibility/android/answer/11101402
- **Edge/Windows:** a Microsoft voice catalogue entry names "Microsoft Anila Online (Natural) – Albanian (Albania)". Whether it shows up in Edge's `speechSynthesis.getVoices()` is **unverified**.
- **iOS Safari, Chrome on desktop: no Albanian voice found** (**unverified**). Expect no `sq` voice there.
- **Azure Speech:** Albanian neural voices **`sq-AL-AnilaNeural`** and **`sq-AL-IlirNeural`**; the free F0 tier includes **0.5 million neural TTS characters per month**. Sources: https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=tts ; https://azure.microsoft.com/en-us/pricing/details/speech/
- **Google Cloud TTS:** Albanian is **not** in the supported voice list (checked; the page lists no "Albanian"). Source: https://docs.cloud.google.com/text-to-speech/docs/list-voices-and-types
- Need: the Kosovo Association of the Blind has said publicly that Albanian lacks speech synthesis, which limits blind users' IT use (article is dated). Source: https://telegrafi.com/personat-e-verber-ballafaqohen-shume-sfida-qe-kerkojne-angazhim-institucional/
- **Design:** a "Dëgjo" button. Use the device `sq` voice if one exists; otherwise the backend generates MP3 with Azure `sq-AL` for **public text only** (announcements, facts, room pages) and **caches it** by content hash. Never send help requests or mood check-ins to TTS. Value High for blind/low-vision and dyslexic students; effort M; cost €0 within the free tier. Needs an Azure account (sign-up is the team's decision).

**Braille signage + QR/NFC:** put tactile/Braille room signs with a QR code (and optionally an NFC tag) that opens `campuscare…/dhoma/<id>`: an accessible page with room name, floor, faculty, step-free route, nearest accessible toilet and today's events, with "Dëgjo". The Kosovo Association of the Blind has produced Braille materials before (USAID-supported legal brochures), so it is a natural partner for checking signs. Physical signs **need UMIB facilities' permission**. Braille sign standards were not researched (**unverified**). Source for the association's Braille work: https://2012-2017.usaid.gov/sites/default/files/success/files/Drejt%C3%ABsia%20e%20Verb%C3%ABr%20-%20B%C3%ABrja%20e%20Gjykatave%20t%C3%AB%20Qasshme%20p%C3%ABr%20Personat%20me%20Pengesa%20n%C3%AB%20t%C3%AB%20Pamur.pdf

**Sign language:** Kosovo Sign Language (GJSHK) was recognised by the government on 29 Sept 2010 and is estimated as the first language of about 5,000 deaf people. The Kosovo Association of the Deaf reports an interpreter shortage. Source: https://telegrafi.com/gjuhen-e-shenjave-une-jam-barabarte/ (and related coverage https://telegrafi.com/sfidat-e-personave-te-shurdher-ne-kosove-veshtiresi-ne-shkrim-dhe-lexim/). No GJSHK online dictionary or video library was found (**unverified** whether one exists). Idea: short captioned GJSHK videos for 3–5 key screens (how to ask for help, crisis card, how to sign in), made with the deaf association. Effort M; needs the partner.

**WCAG 2.2 AA tooling:**
- **axe-core** has rules for WCAG 2.0/2.1/**2.2** A/AA/AAA and finds "on average 57% of WCAG issues" automatically; the rest need manual review. Licence MPL-2.0. Source: https://github.com/dequelabs/axe-core
- Lighthouse's accessibility audit (built into Chrome DevTools) runs a subset of these checks (not re-checked in this research).
- Plan: axe in Playwright tests on every page in CI, plus a manual WCAG 2.2 AA pass: keyboard-only use, focus visible, target size, contrast, screen reader (TalkBack + NVDA), 200% zoom, reduced motion for the 3D campus, and a **non-3D list alternative for every 3D feature**.

**Kosovo organizations that could test the app** (names and websites only):

| Organization | Focus | Website |
|---|---|---|
| Kosovo Disability Forum (KDF) | Umbrella of disabled people's organisations; associate member of the European Disability Forum | EDF profile: https://www.edf-feph.org/our-members/kosovo-disability-forum/ (own site kdf-ks.org **unverified**) |
| HANDIKOS (Association of Paraplegics and Child Paralysis of Kosovo) | Physical disabilities; ~14 centres | http://handi-kos.org (referenced by the World Bank) |
| Shoqata e të Verbërve të Kosovës (Kosovo Association of the Blind) | Blind and low vision; 13 branches | Own site **unverified**; https://www.govserv.org/XK/Pristina/210859695789339/ |
| Shoqata Kosovare e të Shurdhërve (Kosovo Association of the Deaf) | Deaf / GJSHK | Own site **unverified**; coverage: https://telegrafi.com/gjuhen-e-shenjave-une-jam-barabarte/ |
| Sindroma Down Kosova (South Mitrovica activity) and "Më mbështesni" (North Mitrovica) | Intellectual/developmental disabilities, local to Mitrovica | https://www.kosovo-online.com/sq/lajm/shoqeri/femijet-me-aftesi-te-kufizuara-zhvillimore-bashkuan-veriun-dhe-jugun-banoret-e |
| Building the Balkans | Ran an inclusion training at UMIB (5–6 Sept 2026) | https://umib.net/ne-uibm-u-mbajt-trajnim-per-gjitheperfshirjen-e-te-rinjve-me-aftesi-te-kufizuara/ |

Also relevant: UMIB ran a HERAS+ project, "Equality through education – raising awareness of the rights of persons with disabilities" (2022): https://umib.net/uibm-vleresohet-si-model-per-kushtet-qe-ka-krijuar-per-personat-me-aftesi-te-kufizuara/ . South Mitrovica has a 2025–2027 municipal action plan for persons with disabilities: https://kk.rks-gov.net/mitroviceejugut/wp-content/uploads/sites/18/2024/12/Planit-i-veprimit-per-PAK-Mitrovice-e-Jugut.pdf

---

## 7. Hosting so it doesn't sleep

**Today:** a Render free web service **spins down after 15 minutes without traffic** and takes **about one minute** to wake. The workspace gets 750 free instance hours/month, and outbound SMTP ports are blocked. A sleeping server also means **no cron** (news import, reminders) and dropped Socket.IO connections. Source: https://render.com/docs/free

| Option | Always-on price | Notes |
|---|---|---|
| **Render** smallest paid instance | **$7/month** (512 MB, <1 CPU), Hobby workspace $0 | Zero migration; same dashboard. https://render.com/pricing |
| **Fly.io** shared-cpu-1x 512 MB | **$3.69/month** (256 MB: $2.19); prices quoted for US regions, EU regions may differ | Free plan: $1 credit; $5/month of usage once a card is added. Needs Docker/fly config. https://docs.fly.io/about/pricing |
| **Railway** Hobby | **$5/month** incl. $5 usage; Hobby and up are always-on (Free plan sleeps after 5–10 min) | https://railway.com/pricing |
| **Koyeb** | No free compute listed; Pro plan $29/month + compute | https://www.koyeb.com/pricing |
| **University server** | €0 cash | **Needs UMIB IT**: a VM, a domain/subdomain, TLS, someone responsible for patching. Best long-term ownership story, slowest to arrange |

**Database (Neon free plan):** 100 CU-hours per project per month, scale to zero after 5 minutes, 1 GB storage per project, **point-in-time restore window of 6 hours** (1 GB limit), 1 manual snapshot, 5 GB egress. Hitting the compute or egress limit **suspends compute until next month**. The Launch plan (pay-as-you-go, no minimum) gives up to 7 days of restore history at $0.106/CU-hour. Source: https://neon.com/pricing
- Risk: an always-on backend that polls the DB every few minutes keeps Neon awake and can burn the 100 CU-hours. Make cron jobs light and let the DB idle.
- Add a **nightly `pg_dump`** (e.g. a scheduled GitHub Action to private storage), since 6 hours of history is too short for real student data.

**Decision, 22 Dec 2026:** the university hosts CampusCare. The table stays for comparison.

---

## 8. AI for "Pyet CampusCare" (optional; design only)

**Design (retrieval over the checked-facts table only):**
1. **Crisis words first:** the existing crisis-card check runs **before** anything else; AI never handles crisis messages.
2. **Retrieve:** search only `checked_facts` (Postgres full-text search, or vector search with pgvector if Neon supports it; **not re-checked here**), top 5 facts with scores.
3. **Gate:** if the best score is under a threshold, answer **"Nuk e di"** plus "Pyet një mentor" **without calling the model**.
4. **Generate:** the model sees only those facts and must answer in Albanian, citing fact IDs. If the facts don't contain the answer, it must say "Nuk e di".
5. **Validate server-side:** every cited ID must be in the retrieved set and the answer must cite at least one. Otherwise fall back to showing the matching fact cards verbatim. Each answer shows "Burimi: …" (the fact's source link) and "Verifikuar më: <date>".
6. **Eval set:** ~100 real student questions, including ~30 with no answer in the table. Track wrong answers (must be ~0) and correct refusals before turning it on.

**Main risks:**
- **Hallucination:** handled by the retrieval gate, fact-ID validation, verbatim fallback, the eval set, and a "Raporto gabim" button on every answer.
- **Privacy of student questions:** questions can reveal health, mental-health or personal problems. Send **no identity** (no user ID, name or email); strip emails, phone numbers and index numbers before sending; keep logs short (e.g. 30 days, question text only, unlinked from the user); choose a provider with no training on API data and minimal retention. Kosovo's Law No. 06/L-082 on Protection of Personal Data is GDPR-aligned and enforced by the Information and Privacy Agency, so write a short privacy notice and a data-processing record. Sources: https://www.dlapiperdataprotection.com/?c=XK&t=law ; https://aip.rks-gov.net/?p=393
- **Cost control:** answer cache keyed on the normalised question, per-user rate limit, a hard daily budget with a kill switch (falls back to plain search), a small model, short max output, and only the top facts in the prompt.

**Decision, 22 Dec 2026:** real AI is part of the February scope (see the plan). This design is the starting point; the provider is still open.

---

## 9. Other cheap wins

- **Offline PWA:** a service worker caches the app shell, today's announcements, room pages and the crisis card (cache-first for the shell, stale-while-revalidate for data). Value High (spotty campus Wi-Fi, mobile data cost), effort S–M, €0. Source: https://web.dev/articles/offline-cookbook
- **QR codes on doors** linking to room pages (the same pages as the Braille signs): S effort, printing costs only, **needs UMIB facilities' permission**. Also a strong demo for the faculty museums: a QR at each faculty entrance opens that faculty's museum.
- **Indoor map data:** map the campus buildings in OpenStreetMap with Simple Indoor Tagging (`indoor=room/corridor`, `level=*`). The 3D campus and a 2D accessible map can share one source. Effort M. Source: https://wiki.openstreetmap.org/wiki/Simple_Indoor_Tagging
- **Privacy-friendly analytics:** Vercel Web Analytics is free on Hobby up to **50,000 events/month** (collection pauses after a 3-day grace period, no charge): https://vercel.com/docs/analytics/limits-and-pricing . Or self-host **Plausible CE** (free, AGPLv3, no cookies): https://plausible.io/self-hosted-web-analytics , or **Umami** (open source, no cookies): https://docs.umami.is/docs/ . No cookie banner needed with these. Never track help-request or mood pages by content.
- **Faculty museums × umib.net:** each of the six faculty categories plus its `afatet_*` category gives every museum live, sourced content at no cost. This makes the "museums for the other faculties" plan cheaper.

---

## 10. Evaluation of each integration

| # | Integration | Value | Effort | Cost | Needs UMIB? | Main risk |
|---|---|---|---|---|---|---|
| A | Always-on backend (Render $7 or Fly ~$4) + nightly DB dump | High | S | ~$4–7/month | No (Yes if a uni server) | Neon CU-hour burn; who pays |
| B | umib.net news/notices import (WP REST cron, per-faculty, source link) | High | M | €0 | No | Cloudflare blocking; PDFs not structured |
| C | PWA: installable + offline | High | S–M | €0 | No | Stale cache bugs |
| D | Web Push (per faculty / type) | High | M | €0 | No | iOS needs Home Screen install |
| E | Student check: Google sign-in with `hd=umib.net` (or fallback) | High | M | €0 | Yes (sign-in app) | Set-up by UMIB IT |
| F | ICS calendar feeds | High | S | €0 | No (exam data: Yes for structured rows) | Slow Google refresh |
| G | Transactional email (Resend/Brevo over HTTP API) | Med | S | €0 | No (Yes if sending from umib.net) | Daily caps (100 / 300) |
| H | Accessibility: axe in CI + WCAG 2.2 AA pass + "Dëgjo" (device voice → Azure sq-AL fallback) + test with KDF member orgs | High | M | €0 (Azure free tier) | No (partners: their time) | No sq voice on iOS; partner availability |
| I | QR codes on doors / faculty entrances → room/museum pages | Med | S | Printing | **Yes** (facilities) | Signs removed or outdated |
| J | Privacy analytics (Vercel WA / Plausible / Umami) | Med | S | €0 | No | Sensitive pages tracked by mistake |
| K | Viber Channel auto-post | High | S–M | €0 (**unverified**) | **Yes** (channel owner) | Token power; channel ownership |
| L | Viber bot | Med | M | **€100/month** + messages | Maybe | Cost; ruled out |
| M | SMU deep links | Med | S | €0 | No | Links change |
| N | SMU CSV / API | High | M / L | €0 | **Yes** (+ vendor, + DPA) | Personal data handling |
| O | AI Pyet (RAG over checked facts) | Med | M–L | Pay per use | No | Hallucination, privacy, cost |
| P | Sign language videos | Med | M | €0 (partner time) | No | Production quality |
| Q | Braille signs + NFC | Med | M | Signs/tags | **Yes** | Standards not researched |
| R | OSM indoor mapping | Med | M | €0 | No (building access) | Time-consuming |

## 11. Top 8 for the 9-week plan (29 Dec 2026 – 28 Feb 2027)

| Rank | Item | Why first | Suggested weeks |
|---|---|---|---|
| 1 | **A. Always-on hosting + backups** | Nothing else (cron, push, sockets) works on a sleeping server | W1 |
| 2 | **E. Student identity check** | "Ready for real students" needs real-student-only access | W3–4 |
| 3 | **B. umib.net official news import** | Instant real, trusted content; feeds the faculty museums | W2–3 |
| 4 | **C. PWA + offline** | Prerequisite for iOS push; works on bad Wi-Fi | W3–4 |
| 5 | **D. Web Push** | Replaces "did you see it in Viber?" | W4–5 |
| 6 | **F. ICS calendar feeds** | Exam dates in the student's own calendar | W5 |
| 7 | **H. Accessibility pass + "Dëgjo" + partner testing** | UMIB brands itself on accessibility; the app should match | W5–8 (book partners in W2) |
| 8 | **G. Transactional email** | Codes, mentor-reply alerts, weekly digest | W6 |

Next in line if time allows: **M** SMU deep links (half a day), **J** analytics (half a day), **I** QR codes (needs facilities' OK), **K** Viber Channel auto-post (needs a channel owner). After launch: **O** AI Pyet, **N** SMU CSV/API, **P**/**Q**/**R**.
