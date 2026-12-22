# CampusCare: legal, hosting, identity, mobile, Classroom, SMU, governance

> **Hulumtim për ekipin, 22 dhjetor 2026. Teksti është në anglisht, përmbledhja shqip është te [README](README.md).** I mbledhur me AI nga faqe publike. Askush nga ekipi nuk e ka kontrolluar ende: hape burimin para se ta përdorësh një fakt.
>
> **Të vendosura pas hulumtimit, vlejnë mbi tekstin:** çdo student ka llogari umib.net · serverin e jep universiteti · AI-ja e vërtetë hyn në planin e shkurtit. Shih [planin e detajuar](../PLANI-I-DETAJUAR-SHKURT-2027.md).

Research date: 22 Dec 2026. Every factual claim has a source link. **[UNVERIFIED]** marks things I could not confirm from a primary source. This is research, not legal advice: the university's Data Protection Officer (DPO) and legal office must confirm section 1.

Short source keys used below:

- **[LAW]** Law No. 06/L-082 on Protection of Personal Data, English text, Official Gazette No. 6 of 25 Feb 2019: https://www.dataguidance.com/sites/default/files/law_no._06_l_-082_on_protection_of_personal_data_0.pdf (Albanian copy: https://rahovec.rks-gov.net/wp-content/uploads/2021/09/Ligji-Nr.-06-L-082-per-Mbrojtjen-e-te-Dhenave-Personale.pdf)
- **[LIST]** AIP Decision No. 22/2025 of 30 Apr 2025, list of adequate countries (scanned copy hosted by a law firm, not by AIP): https://vokshilata.com/wp-content/uploads/2025/06/VENDIM_NR._22_2025_Agjencia_per_Informim_dhe_Privatesi.pdf

---

## 1. Kosovo data protection law

### 1.1 The law and the regulator

- The law is **Law No. 06/L-082 on Protection of Personal Data**, published in Official Gazette No. 6 on 25 Feb 2019. Number and year confirmed. Art. 1(2) says it is aligned with the EU GDPR. [LAW]
- It applies to public and private bodies (Art. 2). [LAW]
- The regulator is the **Information and Privacy Agency (AIP)**: https://aip.rks-gov.net/
- I found no sign that a newer general data protection law has replaced it; a 2026 ministry regulation still cites 06/L-082 as its basis (https://mapl.rks-gov.net/wp-content/uploads/2026/08/anglisht.pdf). A separate law for law-enforcement data is in the pipeline, which does not affect CampusCare (https://kryeministri.rks-gov.net/wp-content/uploads/2026/02/Programi-i-Projekligjeve-per-vitet-2026-2028.pdf). **[UNVERIFIED]** against the Assembly / Official Gazette site itself.

### 1.2 What the law requires (article by article)

| Topic | Rule | Article |
|---|---|---|
| Legal basis | One of: consent, contract, legal obligation, vital interests, **public-interest task / official authority**, legitimate interests. Legitimate interests is **not available to public authorities** doing their tasks. | Art. 5 |
| Consent | Controller must be able to prove it; request must be clearly separate from other matters; withdrawal as easy as giving; consent tied to a service that does not need the data is suspect. | Art. 6 |
| Minors | Consent for online services is valid from **16**. Under 16 needs parental consent, with reasonable verification. | Art. 7 |
| Special categories | "Data concerning health" is prohibited to process unless an exception applies; the usable one here is **explicit consent for a specified purpose**. Such data must be "protected in a special manner and classified". | Art. 8 |
| Health data definition | "Data concerning health" covers **physical or mental health**. | Art. 3(1.21) |
| Principles | Purpose limitation, minimisation, **storage limitation** (delete or anonymise when the purpose is met), accountability. | Art. 4 |
| Information duty | Privacy notice at the moment of collection. | Art. 12 |
| Data subject rights | Access, rectification, erasure, restriction, portability, objection. Reply **within 1 month**, extendable by 2 months; free of charge. | Art. 11, 14–21 |
| Privacy by design | Required. | Art. 24 |
| Processor contract | Written contract with fixed content (instructions only, confidentiality, security, sub-processor approval, help with rights, delete/return at end, audits). Sub-processors need controller authorisation. | Art. 27, 32 |
| People under authority | Anyone with access processes only on the controller's instructions. | Art. 28 |
| Records of processing | Written register of processing. The under-250-staff exemption does **not** apply when special categories are processed. | Art. 29 |
| Security | Pseudonymisation/encryption, resilience, restore ability, regular testing. | Art. 31 |
| Breach to AIP | **Within 72 hours** of becoming aware, unless unlikely to create risk. Processor tells controller "without undue delay". All breaches documented. | Art. 33 |
| Breach to people | Without undue delay if high risk. | Art. 34 |
| DPIA | Required before high-risk processing; explicitly for **large-scale special-category data**. | Art. 35 |
| Prior consultation | Consult AIP if the DPIA shows high residual risk; AIP answers within 8 weeks (+6). | Art. 36 |
| DPO | **Mandatory for every public authority or body**; contact details published and communicated to AIP; reports to top management; may be staff or contracted. | Art. 37–39 |
| Internal acts | Controller describes security procedures in internal acts and **appoints in writing** the persons responsible. | Art. 40 |
| Transfers abroad | Only to countries on AIP's adequacy list; otherwise **AIP authorisation first**. | Art. 44–49 |
| Fines | 20,000–40,000 for a legal person (no legal basis, special-category breaches, transfer breaches); 1,000–2,000 for the responsible person of a state body; "serious" violations 20,000–40,000. (Amounts are in euro; the currency symbol is missing in the extracted text.) | Art. 92, 105 |

All rows: [LAW]. AIP's own FAQ confirms the DPO duty for public bodies and that the appointment must be notified to AIP by e-mail or post: https://aip.rks-gov.net/pyetje-te-shpeshta-mdhp/

AIP guidance that exists and should be used:

- DPIA guide (published May 2025): https://aip.rks-gov.net/agjencia-per-informim-dhe-privatesi-aip-njofton-se-eshte-bere-publikimi-i-udhezuesit-per-vleresimin-e-ndikimit-mbi-mbrojtjen-e-te-dhenave-vnmdh-nje-dokument-thelbesor-per-zbatimin-e-ligjit-nr-06/
- Breach notification guide: https://aip.rks-gov.net/agjencia-publikon-udhezuesin-per-njoftimin-e-shkeljeve-te-te-dhenave-personale-2/

### 1.3 Are stress and mood check-ins "health data"?

The law defines health data as data on physical **or mental** health (Art. 3(1.21)) [LAW]. A self-reported stress or mood score tied to an account very plausibly falls inside that. **[UNVERIFIED]**: no AIP decision on exactly this was found. Safe course: treat check-ins and help requests as special-category data (explicit opt-in consent, DPIA, strongest protection).

### 1.4 Hosting outside Kosovo

- Transfers are allowed without authorisation only to countries on AIP's list (Art. 44–46). Anything else needs AIP authorisation first (Art. 49), and the transfer must be written into the records of processing (Art. 29(1.4)–(1.5), Art. 50). [LAW]
- The current list I found, **Decision No. 22/2025 of 30 Apr 2025** (it repeals Decision 31/2024 of 17 Apr 2024): all **27 EU member states**; **Iceland, Liechtenstein, Norway**; and, by applying European Commission adequacy decisions directly: Argentina, Andorra, Canada, Guernsey, Isle of Man, Jersey, Faroe Islands, Israel, Switzerland, New Zealand, Uruguay, Japan, **United Kingdom**, South Korea, **United States (under the EU–US Data Privacy Framework decision of 10 Jul 2023)**, and **Albania** (AIP Decision 21/2025). [LIST]
- So: **hosting in an EU region (Frankfurt, Helsinki, Nuremberg) is allowed without AIP authorisation.** US hosting is covered only via the Data Privacy Framework decision, which in the EU model covers certified companies; whether each vendor is certified must be checked at https://www.dataprivacyframework.gov/ **[UNVERIFIED for Vercel, Render, Neon]**.
- Caveats: the copy of the decision is hosted by a law firm, not AIP; I could not find the list on AIP's site, and I did not check whether it changed after April 2025. **[UNVERIFIED as current]**. Ask the DPO to confirm with AIP.
- AIP enforces this. A July 2026 AIP decision reportedly treated **remote access from a non-listed country** to a database hosted in Kosovo as an international transfer and ordered fixes to the processing register, consent forms and processor arrangement (news report, not the decision itself): https://veriu.info/sigma-lejoi-transferimin-nderkombetar-te-te-dhenave-personale-te-klienteve-aip-maqedonia-e-veriut-nuk-ka-nivel-adekuat-te-mbrojtjes/ . Lesson: support access by a vendor outside listed countries also counts.

### 1.5 Who is what

- **Controller: the University (UMIB)**. It decides the purposes; it is a public body; duties in Art. 23–40 sit with it. [LAW]
- **Student team**: two clean options.
  1. Students work **under the authority of the controller** (Art. 28, Art. 31(4), Art. 40(2)): the university appoints them in writing, each signs a confidentiality and access undertaking. No separate processor contract. Simplest while the team is not a legal entity.
  2. The team becomes a **legal entity** (student association, NGO, company) and signs a **processor contract** with the content of Art. 27(3) and Art. 32. Needed if the team is paid as a supplier. Warning: if the team decides purposes or means on its own, the law treats it as a controller (Art. 27(9)). [LAW]
- **Hosting companies** (Vercel, Render, Neon, Hetzner, KREN) are processors or sub-processors: each needs a data processing agreement accepted by the university (Art. 27). [LAW]

### 1.6 Checklist: must exist before real students use it

| # | Item | Owner / signs |
|---|---|---|
| 1 | Decision making CampusCare an official university system, naming purposes and the responsible unit | Rector / Steering Council |
| 2 | DPO designated, contact published, AIP notified (Art. 37) | University |
| 3 | Legal basis table per feature (below) | DPO + team |
| 4 | DPIA completed and signed off; prior consultation with AIP if high residual risk (Art. 35–36) | DPO, university management |
| 5 | Record of processing activities entry (Art. 29), incl. hosting countries | DPO |
| 6 | Privacy notice in Albanian and English (Art. 12); terms of use and community rules | University, drafted by team |
| 7 | Separate **explicit consent** screen for mood/stress check-ins and help requests, with withdraw and delete (Art. 6, 8) | Team builds, DPO approves |
| 8 | Agreement university ↔ student team (option 1 or 2 in 1.5), incl. code licence and handover | Rector's office, team members |
| 9 | Data processing agreements with every hosting vendor; accounts owned by the university, not by a student | University IT |
| 10 | Internal act on security + written list of people with production access (Art. 40) | University IT, DPO |
| 11 | Breach procedure with the 72-hour clock, one named contact (Art. 33–34) | DPO |
| 12 | Retention schedule and deletion jobs (Art. 4(5)); account deletion and data export in the app (Art. 14–19) | Team |
| 13 | Peer-mentor confidentiality undertaking, training, and a crisis escalation route to professional services | University student services |
| 14 | Moderation policy for chat and documents; report and block functions | Team + student services |
| 15 | Minimum age 16 in the terms (Art. 7) | Team |

Suggested legal basis per feature (to be confirmed by the DPO):

| Feature | Basis |
|---|---|
| Accounts, notifications, events, timetable | Public-interest task of the university, Art. 5(1.5) |
| Chat, groups, document hub | Public-interest task or consent; terms of use accepted |
| Help requests to mentors, mood/stress check-ins | **Explicit consent**, Art. 8(2.1), optional, never a condition of using the rest |
| Aggregated statistics | Anonymised only; Art. 8(2.10) for statistics |

Engineering consequences: check-in tables encrypted at field level and separated from identity; no staff or mentor view of an individual's check-ins; "anonymous" help requests must be anonymous in the database, not only in the UI; audit log of admin access; short retention (for example, raw check-ins deleted or aggregated after one academic year).

---

## 2. Who should own and host it

### 2.1 Facts per option

**(a) Keep Vercel + Render + Neon, EU regions**

- Render has a **Frankfurt** region: https://render.com/docs/regions
- Render prices: web service 512 MB $7/mo, 1 CPU/2 GB $25/mo, 2 CPU/4 GB $85/mo; Key Value 256 MB $10/mo; persistent disk $0.25/GB-month; Hobby workspace $0, Pro workspace $25/mo; WebSockets supported on all tiers: https://render.com/pricing
- Render free tier is not usable for production: web service sleeps after 15 min idle, about 1 min wake-up; free Postgres expires after 30 days: https://render.com/docs/free
- Neon has **Frankfurt** and London regions: https://neon.com/docs/introduction/regions
- Neon prices: Free = 100 CU-hours and 1 GB per project, 6-hour restore history; Launch = $0.106/CU-hour, $0.35/GB-month, restore history up to 7 days; Scale = $0.222/CU-hour, 30 days, SOC 2/HIPAA: https://neon.com/pricing
- Vercel: Hobby $0 with hard caps; Pro $20/mo plus $20 per developer seat: https://vercel.com/pricing and https://vercel.com/docs/plans/hobby . Whether Hobby is limited to non-commercial use was not confirmed on the pages read. **[UNVERIFIED]**

**(b) University server / UMIB IT**: no public information on capacity, backup or on-call. **[UNVERIFIED]**; ask IT.

**(c) KREN**

- UMIB is a KREN member: https://kren-ks.eu/
- KREN offers "professional hosting and virtual machines for academic and research platforms" on a hybrid cloud (Azure Stack Hub + VMware + cloud NAS for backups), with data kept on infrastructure **in Kosovo**; requests go through its helpdesk portal; reply usually within one working day: https://kren-ks.eu/services/data-center/
- Price, VM sizes and SLA are not published. **[UNVERIFIED]**; likely no fee for members but that is my assumption.
- KREN also offers Microsoft 365 for public universities, Moodle, eduroam, and an AI API: https://kren-ks.eu/
- Identity: see section 3.

**(d) EU VPS (Hetzner)**, prices read on Hetzner's pages on 22 Dec 2026, excl. VAT:

| Plan | Specs | Helsinki | Germany |
|---|---|---|---|
| CPX22 | 2 vCPU, 4 GB, 80 GB | €16.99 | €19.99 |
| CPX32 | 4 vCPU, 8 GB, 160 GB | €30.49 | €35.99 |
| CPX42 | 8 vCPU, 16 GB, 320 GB | €59.49 | €69.99 |

- Source: https://www.hetzner.com/cloud/regular-performance/ . 20 TB traffic included in the EU.
- Cheaper "cost-optimized" plans are listed (CX23 4 GB €5.99, CX33 8 GB €8.99, CAX21 Arm 8 GB €10.99) but the page shows them as **currently unavailable**: https://www.hetzner.com/cloud/cost-optimized/
- Automatic backups: 7 daily slots (https://docs.hetzner.com/cloud/servers/backups-snapshots/overview); price "from €1.098" on the €5.49 plan, i.e. about 20% of the server price (my inference from that figure). Snapshots €0.0143/GB-month.
- Object Storage (S3-compatible, EU): €6.49/mo incl. 1 TB storage and 1 TB egress: https://www.hetzner.com/storage/object-storage/

### 2.2 Comparison

| Option | Monthly cost | Control | Legal comfort | Effort |
|---|---|---|---|---|
| (a) Vercel/Render/Neon EU | about $45–75 | Medium | OK: EU region is on the list; vendors are US companies, so DPAs + DPF check | Lowest, already running |
| (b) UMIB server | Hardware already paid | Highest | Best on paper (Kosovo) | High; depends on IT's backup and uptime |
| (c) KREN VM | Not published | High | **Best**: data stays in Kosovo, public academic operator | Medium; request + Docker setup |
| (d) Hetzner VPS | €27–50 | High | Good: German company, EU data | Medium; team runs Postgres and backups |

Cost workings: (a) Render 1 CPU/2 GB $25 + Neon Launch roughly $10–25 at this size (0.25 CU always on ≈ 182 CU-h ≈ $19, plus a few GB storage) + EU object storage about €6.49 + Vercel $0–20. (d) CPX22 or CPX32 + 20% backups + Object Storage €6.49.

### 2.3 Recommendation

1. **Launch (February): stay on the current stack, upgraded to paid plans in Frankfurt**, with all accounts owned and paid by the university. Reason: no migration during the build crunch, managed Postgres with point-in-time restore, WebSockets work on Render. Budget **about $50–75 per month (roughly €45–70)**.
2. **Make the app portable now** (one Dockerfile for the API, Docker Compose file, S3-compatible storage API, plain Postgres with no vendor-only features).
3. **Ask KREN for a VM in January** (4 vCPU, 8 GB, 100+ GB, backup storage) through UMIB IT. If granted and tested, move production there in the summer break: data in Kosovo, no transfer question, and the identity federation is next door. Hetzner CPX32 (about €43–50/mo with backups and object storage) is the fallback if KREN cannot provide it.

Production architecture for about 1,500 users (same on any option):

- **Frontend**: static React build on a CDN (Vercel) under the university subdomain.
- **API + chat**: one Node/Express process with Socket.IO or ws, 2 GB RAM is ample for 1,500 mostly idle connections; add Redis pub/sub only when a second instance is needed.
- **Database**: PostgreSQL in the EU; point-in-time restore at least 7 days; nightly encrypted dump to a second location; restore test once per semester.
- **Files**: S3-compatible object storage, private bucket, short-lived signed URLs, size cap (for example 25 MB), allow-list of types (pdf, docx, pptx, xlsx, images, zip), virus scan on upload, per-user quota, content hash de-duplication to keep it light.
- **Push**: Web Push (VAPID) first; FCM/APNs when native apps exist.
- **Ops**: error tracking, uptime check, audit log, secrets only in the platform's secret store, staging environment with fake data.

---

## 3. Domain and identity

### 3.1 What is already true

- `umib.net` mail is on **Google**.
- KREN's identity federation lists UMIB as a member with scope `umib.net`. The identity provider is hosted by KREN and authenticates through **Microsoft Entra ID**; federation policy approved 2 Nov 2026; KREN is an **eduGAIN candidate**, not yet a full member; no service providers are registered yet: https://md.kren-ks.eu/members.html , https://kren-ks.eu/services/edugain/
- Joining as a service provider is free, needs SAML-style metadata on an HTTPS domain you control, contacts, and a request from an authorised representative; a service-only provider must be sponsored by a member institution: https://md.kren-ks.eu/join.html
- **Every student has an `@umib.net` account** (confirmed by the team, 22 Dec 2026).

### 3.2 Subdomain (for example `campuscare.umib.net`)

University IT adds DNS records at the `umib.net` DNS host: one CNAME for the frontend pointing to the hosting provider's target, one CNAME or A record for the API (for example `api.campuscare.umib.net`). TLS certificates are issued automatically by the host. Needs a written request to IT plus the decision in checklist item 1. (Standard practice; no source needed beyond the host's domain docs.)

### 3.3 Google sign-in with university accounts

Two ways:

| | Internal | External + domain check |
|---|---|---|
| Where the Google Cloud project lives | Inside the university's Google Cloud organisation | Anywhere (for example a student's project) |
| Who can sign in | Only accounts of that organisation | Any Google account; the app must reject others |
| Google verification | Not needed for internal-only apps | Brand verification needed once published; unverified apps are capped at 100 users |
| Recommended | **Yes** | Only as a stopgap |

Sources: internal vs external, 100-user cap, 7-day token expiry in testing: https://support.google.com/cloud/answer/15549945 ; verification exemptions and brand-verification requirements (domain ownership in Search Console, homepage, privacy policy on the same domain): https://developers.google.com/identity/protocols/oauth2/production-readiness/brand-verification

The `hd` parameter only shapes the account chooser; the server must check the `hd` claim in the ID token equals `umib.net`: https://developers.google.com/identity/openid-connect/openid-connect

Steps for the university's Workspace admin:

1. Create a Google Cloud project under the `umib.net` organisation, owned by an IT role account; add two team members as editors.
2. OAuth consent screen: user type **Internal**; app name, support contact, the subdomain as authorised domain.
3. Create a Web OAuth client with the production and staging origins and redirect URLs; hand the client ID and secret to the team through a secret store, never chat.
4. Admin console → Security → API controls → App access control: mark the client ID **Trusted** (or "Specific Google data") for the student organisational units. For users the admin has designated under 18, unconfigured third-party apps are blocked until the admin does this: https://knowledge.workspace.google.com/admin/getting-started/editions/manage-access-to-unconfigured-third-party-apps-for-users-designated-as-under-18 and https://developers.google.com/classroom/best-practices/access-control-enhancements
5. Later, if Classroom is added: enable Classroom → Data access → Classroom API for student units (section 5).

### 3.4 KREN federation / eduGAIN (second sign-in, later)

Possible and free, and it would make CampusCare the first registered service in the Kosovo federation, but it is new (policy approved Nov 2026) and the protocol is SAML rather than the Google button the app would already have. Recommendation: Google Internal sign-in for February; register with KREN federation afterwards if the university prefers Microsoft/Entra accounts or wants other Kosovo universities to log in.

---

## 4. Mobile delivery

### 4.1 Costs and account rules

| Item | Fact | Source |
|---|---|---|
| Google Play fee | US$25 one-time | https://support.google.com/googleplay/android-developer/answer/6112435 |
| Play organisation account | Needs a D-U-N-S number (free, can take up to 30 days), organisation website, verified contacts | https://support.google.com/googleplay/android-developer/answer/13628312 |
| Play personal account | New personal accounts must run a closed test with **12 testers for 14 consecutive days** before production | https://support.google.com/googleplay/android-developer/answer/14151465 |
| Apple Developer Program | US$99 per year | https://developer.apple.com/support/enrollment/ |
| Apple organisation enrolment | Legal entity, D-U-N-S (required for educational institutions, optional for government), work e-mail on the organisation's domain, public website, person with authority to bind | https://developer.apple.com/support/enrollment/ and https://developer.apple.com/support/D-U-N-S/ |
| D-U-N-S timing (Apple) | Up to 5 business days from D&B, then up to 2 more for Apple | https://developer.apple.com/support/D-U-N-S/ |
| Apple fee waiver | For nonprofits, **accredited educational institutions** and government entities that publish only free apps. The page no longer lists eligible countries; eligibility is by organisation type and recognition by the local accrediting body. Requested during enrolment or later by the account holder. | https://developer.apple.com/support/fee-waiver |

- **Is Kosovo eligible for the waiver? [UNVERIFIED].** Apple's page gives no country list. The 2018 launch was US-only and was later widened to a handful of countries (press reports: https://www.imore.com/apple-extends-developer-membership-fee-exemptions-australia-canada-and-more). Plan to pay $99 and request the waiver anyway.
- **Apple enrolment from Kosovo: risk. [UNVERIFIED]** Several Apple developer-forum threads in 2026 have titles reporting enrolment and payment errors for Kosovo (for example https://developer.apple.com/forums/thread/817336 and https://developer.apple.com/forums/thread/840945); I could not open the threads, so treat as anecdotal. Start the Apple enrolment early because of this.
- Whether Kosovo is a supported Google Play developer-registration country was not confirmed (the supported-locations page did not render). **[UNVERIFIED]**; many Kosovo developers publish on Play, so likely yes.

### 4.2 Review rules for apps with chat and uploads

Apple guideline 1.2 (user-generated content) requires: a filter for objectionable material, a report mechanism with timely response, the ability to block abusive users, and published contact information. Apps used primarily for "random or anonymous chat" or bullying can be removed. Other relevant rules: 4.2 (must be more than a repackaged website), 4.8 (an extra login option is **not** required when an education app requires an existing education account), 5.1.1(v) (in-app account deletion when the app supports account creation). https://developer.apple.com/app-store/review/guidelines/

Google Play UGC policy requires: users accept terms that define and prohibit objectionable content before posting; robust ongoing moderation; **in-app reporting** of content and users (explicitly also for apps limited to one school); **blocking** for any one-to-one contact such as direct messages. https://support.google.com/googleplay/android-developer/answer/9876937

Apple also offers **unlisted distribution** (link-only, not searchable), explicitly meant for audiences such as higher-education students; it still goes through App Review: https://developer.apple.com/support/unlisted-app-distribution/

Note for CampusCare: the anonymous help-request feature must be presented as a moderated peer-support channel inside a verified university community, not as anonymous chat.

### 4.3 Push

- Web Push works on Android browsers and, on iPhone, **only for web apps added to the Home Screen, iOS 16.4 or later**, with permission asked after a tap: https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/
- Capacitor's push plugin uses Firebase Cloud Messaging on Android and APNs tokens on iOS; iOS needs the Push Notifications capability, which requires the paid Apple account: https://capacitorjs.com/docs/apis/push-notifications

### 4.4 Recommendation

| When | Ship |
|---|---|
| By end of February | **PWA** (installable, offline shell, Web Push) as the official channel on every phone, plus the **Android app (Capacitor) on Google Play** if the university's organisation account is ready |
| March–May | **iOS app (Capacitor)** on the App Store, unlisted or public, after Apple enrolment, moderation features and account deletion are in place |

Start in week 1 (long lead times, zero code): the university requests its **D-U-N-S number**, then opens the **Google Play organisation account** and **Apple organisation enrolment with fee-waiver request**, all on a university role mailbox. Store accounts must belong to the university, not to a student.

Effort: the React app is reused as is. New work is native push, deep links, file picker and download handling, sign-in redirect inside the web view, store listings, privacy labels / data-safety forms, and a Mac for iOS builds. The report, block and moderation features are needed for the web version anyway.

---

## 5. Google Classroom integration

- The Classroom API has student-level read scopes: `classroom.courses.readonly`, `classroom.coursework.me.readonly`, `classroom.announcements.readonly`, `classroom.student-submissions.me.readonly`: https://developers.google.com/workspace/classroom/guides/auth
- `courses.courseWork.list` accepts `classroom.coursework.me.readonly`; students see published course work: https://developers.google.com/workspace/classroom/reference/rest/v1/courses.courseWork/list
- Each course-work item carries `title`, `dueDate`, `dueTime`, `workType`, `alternateLink` (a link back into Classroom): https://developers.google.com/workspace/classroom/reference/rest/v1/courses.courseWork
- Verification: public (External) apps that request sensitive or restricted scopes need Google's scope verification, which can take days to weeks; **Internal apps in the university's own organisation are exempt**: https://developers.google.com/identity/protocols/oauth2/production-readiness/brand-verification . Google's Classroom add-on guide speaks of "Sensitive" Classroom scopes (3–5 working days). The exact label of each scope is shown in the Cloud Console, not in the docs. **[UNVERIFIED per scope]**
- Admin switches: (1) Admin console → Apps → Google Workspace → Classroom → **Data access → Classroom API** lets users grant apps access to their Classroom data, per domain or organisational unit (https://support.google.com/edu/classroom/answer/6250906); (2) App access control: app marked Trusted or given the specific Classroom scopes; users designated under 18 are blocked from unconfigured apps and see "your administrator needs to review" (links in 3.3).
- Under-18 students cannot approve an unconfigured app themselves; once the admin configures the app they can sign in. Most university students are 18+, but first-years can be 17, so the admin must configure the app either way.

**Verdict: realistic.** With the Internal OAuth app and the two admin switches, "My deadlines from Classroom" is a normal feature: list the student's active courses, list course work per course, show items with a due date, link back to Classroom. Limits: only teachers who actually post assignments with due dates will show up; the API is per-user and rate-limited, so cache per student and refresh on open; store only title, course, due date and link; add it to the privacy notice and the DPIA. Ship it after the February core (it is additive) unless the admin switches are done early.

---

## 6. Student information system (SMU)

- The footer of `smu.umib.net` reads "© Unisoft 2026 - SMU Mitrovicë" and links to the vendor: https://smu.umib.net
- Vendor: **UniSoft**, a software company in Prishtina; products listed: SMU, eLibrary, eQuality, eSummer University; services include system integration, mobile and web development: https://unisoft-rks.com
- Same product at other public universities: Gjilan (https://smu.uni-gjilan.net) and Prizren (https://smu.uni-prizren.com) show the same UniSoft footer. Prizren published a framework contract for SMU licences and maintenance (document link returned 404 when I tried to open it; details from the search snippet only, **[UNVERIFIED]**): https://uni-prizren.com/wp-content/uploads/2023/05/22-28-Kontrata-per-Sistemin-e-Menaxhimit-Universitar.pdf
- University of Prishtina uses a different system, SEMS, which it describes as its own platform: https://fim.uni-pr.edu/page.aspx?id=2%2C22
- UMIB describes SMU modules: applications, payments, assessments, ID cards, diploma, library, quality assurance: https://www.umib.net/en/?p=37287
- **No public API or integration documentation exists** on the vendor's site. Any integration is a commercial and contractual matter between the university and the vendor.

Realistic official paths, cheapest first:

1. **SSO only**: no SMU link. University Google sign-in proves "this is a UMIB student"; students pick faculty, programme and year themselves on first login. Zero dependency; available in February.
2. **Scheduled export**: university IT (or the vendor, under the maintenance contract) drops a CSV once per night or per semester into a secure location; CampusCare imports it. Cheap, robust, no live coupling. Best value.
3. **Read-only API or database views** from the vendor: a paid change request under the university's contract; right answer long-term (live exam terms), slow to procure.
4. Never: scraping SMU or asking students for their SMU password.

Minimal dataset that makes CampusCare much better, without grades:

| File | Fields |
|---|---|
| Students | university e-mail (join key), faculty, programme, level, year/semester, active status |
| Courses | code, name, ECTS, programme, semester, lecturer name |
| Exam terms | exam period, course code, date, time, room |
| Calendar | semester dates, registration and exam-application deadlines, holidays |

Excluded on purpose: grades, personal ID numbers, payments, addresses. With this, groups and notification filters fill themselves (programme + year), each student gets "my exams" and "my courses", and the document hub is organised by real course codes. The export is a new processing purpose: add it to the register and DPIA.

---

## 7. Sustainability and governance

### 7.1 Examples

| Project | What happened | Source |
|---|---|---|
| UniNow (Germany) | Students built an exam-results app; the computer-science faculty backed it; the university rolled it out campus-wide under its own name; founders formed a company in 2016 on graduating; first outside university in 2017; part of a job-portal company since 2022; 114 partner universities in 2025 | https://uninow.com/uninow/our-story |
| Studo (Austria) | One student's timetable/room app in 2014 spread by word of mouth; company 2015; single app 2016; **official app of its home university in Nov 2018** through a cooperation agreement that gives students the full version free; 16 partner universities by end of 2019 | https://www.tugraz.at/en/news/article/studo-vom-startup-zum-partner-fuer-digitalisierung0 |
| Penn Labs (USA) | Student organisation, 12 years running, 11 open-source student-built products, about 100k unique users, kept online by sponsors | https://pennlabs.org/ |
| Cornell AppDev (USA) | Student project team of 50+; each app has a "pod"; team lead, design lead, product lead rotate every spring; students teach for-credit intro courses that feed recruitment; a faculty adviser oversees | https://bowers.cornell.edu/news-stories/student-app-developers-enrich-life-campus-and-beyond |
| TUM Campus App (Germany) | Open-source, volunteer-developed, GPL-3.0, describes itself as an unofficial guide | https://github.com/TUM-Dev/Campus-Flutter |
| UNISpoT (Split, Croatia) | Balkan example: built by a student-centre employee with engineering students, small start budget from the university, presented as the university's official app | https://total-croatia-news.com/lifestyle/unispot-app-to-improve-life-quality-of-college-students-in-split/ |

No Kosovo, Albania or North Macedonia example was found. **[UNVERIFIED that none exists]**

### 7.2 Lessons

1. **A faculty sponsor turns a student app into a system.** Both UniNow and Studo became official only when the university adopted them formally. Get the decision and the agreement in writing early.
2. **Graduation is the main risk.** The projects that survived either became a company (UniNow, Studo) or a standing student organisation with yearly leadership rotation and a faculty adviser (Cornell AppDev, Penn Labs). Decide which one CampusCare is.
3. **Recruit through teaching.** Cornell feeds its team from student-taught courses; for UMIB, tie CampusCare to course projects, internships and diploma theses so new maintainers arrive every year.
4. **Focus on one product** and stay close to users (Studo's own lesson).
5. **Accounts and data belong to the institution**; code can be open. Student-run projects that last keep infrastructure, domains and store accounts with the organisation, not individuals.

### 7.3 Licence choice

| Choice | Effect | Fit |
|---|---|---|
| MIT | Anyone may reuse, including closed commercial forks | Good for goodwill, weak protection (https://choosealicense.com/licenses/mit/) |
| AGPL-3.0 | Anyone running a modified version as a network service must publish their changes | Good if other universities should reuse it but not privatise it (https://choosealicense.com/licenses/agpl-3.0/) |
| Private repo + written agreement | Authors keep copyright; the university gets a perpetual, irrevocable licence to use and modify | Simplest for February; keeps a later company or open-source release possible |

Recommendation: private repository with a written team agreement and a perpetual licence to the university now; decide on AGPL-3.0 open-sourcing after launch. Whatever the licence, secrets and student data never enter the repository.

### 7.4 Simple governance model

| Role | Who | Duty |
|---|---|---|
| Owner / controller | University (vice-rector or dean as sponsor) | Budget, decisions, signs agreements |
| Steering group | Sponsor, DPO, IT, student services, 2 student leads; meets monthly | Priorities, policy, incidents |
| DPO | University DPO | DPIA, register, breach contact, rights requests |
| Maintainers | Student club: tech lead, product lead, design lead, moderators lead; each with a deputy from a younger year | Build, review, release |
| IT liaison | UMIB IT | DNS, Google admin, SMU export, account ownership |
| On-call | 2-person weekly rota from maintainers, IT as escalation | Uptime alerts, 72-hour breach clock |
| Moderation | Trained student moderators + student services | Reports within 24 hours |

Yearly handover (each May–June): elect next leads from the deputies; rotate every password and key; remove graduates' production access; update the runbook (deploy, restore, breach, moderation); run one restore drill with the new team; steering group signs off. Small stipends or ECTS credit for leads, paid from the faculty funding, keep the roles filled.

---

## 8. What to start in the first week (long lead times)

1. University decision + sponsor + DPO involvement (unblocks everything legal).
2. D-U-N-S number request for the university (unblocks both app stores).
3. Request to IT: subdomain, Google Cloud project with Internal OAuth client, app marked Trusted, Classroom API data access.
4. Request to KREN helpdesk through IT: VM for CampusCare; ask about cost and SLA.
5. Letter to the SMU vendor through the university: nightly or per-semester export of the minimal dataset.
6. Move hosting accounts to a university-owned role mailbox and paid EU plans; accept the vendors' data processing agreements.
7. Start the DPIA using AIP's guide.

## 9. Open items I could not verify

- Whether AIP's adequacy list changed after Decision 22/2025; the copy read is not from AIP's site.
- Whether a stress/mood score is formally "health data" in AIP's view (treated as yes here).
- KREN VM price, sizes, SLA.
- The Google Workspace edition UMIB uses.
- Apple fee waiver and smooth enrolment for a Kosovo institution; Google Play registration country support for Kosovo.
- Sensitivity label of each Classroom scope (irrelevant if the app is Internal).
- Data Privacy Framework certification of Vercel, Render and Neon; Vercel Hobby usage terms.
- Any existing SMU API; content of other universities' SMU contracts.
