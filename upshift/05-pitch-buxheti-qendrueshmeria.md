# 05. Pitch, buxheti, qëndrueshmëria

## Pitch 3 minuta (skripta)

| Koha | Kush | Çka thuhet / tregohet |
| --- | --- | --- |
| 0:00–0:30 | Greza | **Momenti.** "Arta është 19 vjeç, viti i parë, udhëton çdo ditë nga fshati. Një javë para provimit nuk fle. Ka një pyetje, por ka turp me e pyt." |
| 0:30–1:00 | Anila | **Problemi me numra.** Studimet në Kosovë: shumica e studentëve raportojnë ankth; pengesa kryesore është mosbesimi dhe turpi. Anketa jonë: X nga Y studentë të UMIB… (numrat tanë). Një citat. |
| 1:00–2:00 | Genti | **Demo live në telefon.** Rrjedha kryesore: stresi → "A don me pyt anonim?" → Silent Help → mentori përgjigjet. Në shqip. |
| 2:00–2:20 | Tringa | **Besimi.** Vetëm studentë të UMIB, anonimitet i vërtetë, rruga e krizës, nuk zëvendëson profesionistin. |
| 2:20–2:45 | Flutura | **Çka mësuam dhe ndryshuam** nga testimi (para/pas). Çka ekziston tashmë: platformë që punon, live. |
| 2:45–3:00 | Greza | **Kërkesa.** "Me grantin, një fakultet, një semestër, me [emri i mentorit/zyrës] si pronar. Matja: % e kërkesave të përgjigjura brenda 24 orësh." |

Rezervë: video e demos (`video/`) nëse interneti bie. Provoje 3 herë me kohëmatës.

## Buxheti i propozuar (deri 2,000 EUR, me konfirmu shumën)

| Zëri | EUR | Shënim |
| --- | --- | --- |
| Hosting dhe databazë 12 muaj (backend + Postgres i menaxhuar) | 300 | Tani: plane falas (Vercel, Render, Neon). Pilot i vërtetë ka nevojë për plan të paguar që nuk fle |
| Domen + email transaksional (verifikimi `@umib.net`) | 80 | |
| Kufi për AI (Study Assistant), me limit të fortë mujor | 150 | Ose e fikim në pilot |
| Rishikim privatësie/ligjor nga person i kualifikuar | 300 | Të dhëna mirëqenieje: e domosdoshme para pilotit |
| Trajnim i mentorëve (2 seanca) + materiale | 250 | Si përgjigjen, si e njohin rastin serioz |
| Promovim në kampus (postera, QR, ditë informimi) | 300 | Pa përdorues, s'ka ndikim |
| Testim me përdorues dhe aksesueshmëri (shpërblime të vogla për pjesëmarrës) | 200 | |
| Përkthim serbisht/turqisht (tekste të UI) | 250 | Gjithëpërfshirja |
| Rezervë | 170 | |
| **Totali** | **2,000** | |

Kodimi bëhet nga ekipi, nuk paguhet nga granti. Kjo duhet me u thënë.

## Business Model Canvas (shkurt)

| Blloku | CampusCare |
| --- | --- |
| Segmentet e klientëve | Studentët e UMIB (përdoruesit); fakulteti/universiteti (blerësi i mundshëm) |
| Propozimi i vlerës | Studentëve: ndihmë anonime, në shqip, në telefon. Universitetit: më pak braktisje, pasqyrë e agreguar e stresit, mentorim më efikas |
| Kanalet | Parlamenti studentor, asistentët, Instagram/Viber i fakultetit, QR në kampus |
| Marrëdhënia | Mentorë studentë dhe asistentë; njoftime të buta |
| Të ardhurat | Falas për studentët gjithmonë. Më vonë: licencë/vendosje për universitete tjera; grante (UNICEF, BE, fondacione); sponsorizim për Hackathons & Events |
| Burimet kryesore | Platforma (ekziston), mentorët, ekipi |
| Aktivitetet kryesore | Mirëmbajtja, onboarding i mentorëve, promovimi, matja |
| Partnerët | UMIB (QZHK, zyra e studentëve), parlamenti studentor, shërbimet e shëndetit mendor në Mitrovicë |
| Kostot | Hosting, email, AI, promovim (shih buxhetin) |

## Matjet e ndikimit (3 kryesore)

1. **% e kërkesave Silent Help që marrin përgjigje brenda 24 orësh.** Synimi i pilotit: 80%.
2. **Studentë aktivë në javë** gjatë sezonit të provimeve. Synimi: 150 në një fakultet.
3. **Studentë që thonë "e kërkova ndihmë që përndryshe s'do ta kërkoja"** (pyetje një-klik pas përgjigjes). Synimi: 50%.

Synimet janë hamendje fillestare; i rregullojmë pas anketës.

## Rreziqet dhe si i adresojmë (juria i do të thëna sinqerisht)

| Rreziku | Si |
| --- | --- |
| Një student në krizë reale | Rruga e krizës, kontaktet e verifikuara, "nuk zëvendëson ndihmën profesionale", trajnimi i mentorëve |
| Rrjedhje të të dhënave të ndjeshme | Vetëm studentë UMIB, rate limit, cookie httpOnly, audit logs (ekzistojnë), rishikim ligjor |
| Mentorët nuk përgjigjen | Pronar i emëruar, orar i qartë, njoftime; matja 1 e tregon menjëherë |
| Askush nuk e përdor | Pilot i vogël, promovim në sezonin e provimeve, ndryshime nga testimi |
| AI jep këshilla të gabuara | Etiketë "AI mund të gabojë", jo këshilla shëndetësore, limit kostoje |
| Ekipi diplomohet | Dokumentim (ekziston), pronar te universiteti, kod i hapur |

## Plani i pilotit (pas grantit, 3 muaj inkubim)

- **Muaji 1:** shqipja e plotë, email `@umib.net`, rishikimi i privatësisë, trajnimi i 5 mentorëve.
- **Muaji 2:** pilot në një fakultet gjatë provimeve, promovim.
- **Muaji 3:** matjet, raport për universitetin dhe UPSHIFT, vendim: zgjerim apo ndalim.
