# CampusCare: plani i detajuar deri në fund të shkurtit 2027

22 dhjetor 2026. Ky është plani i punës për ekipin. Për fakultetin dhe për printim është [PDF-ja me 3 faqe](CampusCare-Plani-Shkurt-2027.pdf). Hulumtimi me burime është te [`hulumtimi-2027/`](hulumtimi-2027/README.md).

> **I barazuar me dokumentin final për profesorin** ([#81](https://github.com/fh-umib/CampusCare/pull/81)), 23 dhjetor. Të mbyllura: votimi prove, bisedat për çdo lëndë, serveri nga universiteti, fakultetet tjera në mars dhe prill, hapja e madhe në vjeshtë. Ende të hapura: ofruesi i AI-së dhe hyrja rezervë.

## Ideja

**Lënda i mban krejt.** Universiteti → fakulteti → programi dhe viti → lënda. Çdo lëndë i ka vetë bisedën, dokumentet, orarin dhe njoftimet e veta. Studenti hyn me llogarinë umib.net dhe i gjen gati.

| Pjesa | Çka merr studenti |
|---|---|
| **Sot** | Ligjëratat e ditës me sallë dhe ndryshime, afatet, provimet që afrohen |
| **Njoftimet** | Njoftimet e fakultetit dhe lajmet nga umib.net, të ndara në kategori |
| **Bisedat** | Grupe për lëndë dhe vit, grupe që i hapin studentët, mesazhe private, sondazhe |
| **Dokumentet** | Skedarët e lëndës, që hapen në shfletues, gjenden me kërkim dhe nuk skadojnë |
| **Kampusi** | Kampusi 3D, muzeu me gjashtë salla, gjetja e sallave dhe zyrave |

Rreth tyre mbeten Ndihma pa emër, Pyet CampusCare, ngjarjet, bursat dhe Erasmusi.

**Lidhim, nuk rindërtojmë.** Notat, paraqitja e provimeve dhe pagesat mbeten te SMU. CampusCare e çon studentin atje.

## Çka është vendosur

- Serverin dhe mirëmbajtjen e tij i jep universiteti.
- Hyrja bëhet me llogarinë umib.net, që e ka çdo student.
- Pyet sot jep përgjigje të gatshme. AI-ja e vërtetë hyn në planin e shkurtit.
- Sondazhet dhe zgjedhjet studentore hyjnë në plan, me një votim prove deri më 15 shkurt.
- FIMK-ja hapet e para. Fakultetet tjera hyjnë me radhë.

## Kur quhet i kryer

1. FIMK-ja e përdor çdo ditë, me orarin e vërtetë të semestrit veror dhe historinë e ndryshimeve.
2. Studenti hyn me umib.net, jep pëlqimin, dhe mund t'i shkarkojë e t'i fshijë të dhënat e veta.
3. Bisedat kanë moderim që nga dita e parë.
4. Dokumenti kontrollohet për viruse, hapet si PDF dhe gjendet me kërkim.
5. Pyet i kalon 100 pyetje të vërteta pa asnjë datë të shpikur, dhe e tregon burimin.
6. Muzeu ka gjashtë salla, dhe në kampusin 3D shtypen të dy ndërtesat.
7. Gjithçka është në shqip, punon në telefon dhe e plotëson WCAG 2.2 AA.
8. Letrat për mbrojtjen e të dhënave janë gati para studentëve të vërtetë.

## Kalendari

| Kur | Faza | Përfundon me |
|---|---|---|
| 23 dhjetor – 3 janar | Përgatitja | Plani i pranuar, pjesët e ndara, serveri i kërkuar |
| 4 – 17 janar | Themelet | Hyrja me umib.net, tabela e fakulteteve dhe lëndëve, serveri, versioni i parë i bisedave dhe dokumenteve, faqet në shqip |
| 18 – 31 janar | Ndërtimi | Sot, Njoftimet, Bisedat, Dokumentet, Sondazhet dhe AI-ja punojnë. Sallat FIMK, Ekonomik dhe Juridik |
| 1 – 15 shkurt | Provat | 30–50 studentë, persona me aftësi të kufizuara, siguria, votimi i provës. Tri sallat tjera |
| 16 – 28 shkurt | Hapja | FIMK-ja, klasë pas klase |

Provimet e janarit janë 2–27 shkurt dhe semestri veror nis më 16 shkurt. Prandaj ndërtimi mbyllet deri më 31 janar, dhe asnjë pjesë nuk varet nga një person i vetëm.

## Pjesët e punës

Emrat dhe detyrat janë te [#84](https://github.com/fh-umib/CampusCare/issues/84). Secila pjesë ka një përgjegjës dhe një zëvendës.

### A. Platforma dhe siguria
- Serveri i universitetit: Docker, HTTPS me WebSocket, kopje rezervë çdo natë, mjedis prove. Vlerësimi ynë: 4 vCPU, 16 GB RAM, 300 GB disk.
- Hyrja me Google vetëm për umib.net. Domenin e kontrollon serveri, jo shfletuesi.
- Tabelat fakultet, program, vit, lëndë dhe regjistrim. Rolet: student, përfaqësues, moderator, staf, administrator. **Kjo bëhet e para, sepse pjesët tjera e presin.**
- Pëlqimi, shkarkimi dhe fshirja e të dhënave, regjistri i veprimeve.

### B. Bisedat dhe sondazhet
- Zgjerohet biseda që e kemi (Socket.IO dhe PostgreSQL). Nuk blihet shërbim i jashtëm.
- Për hapjen: grupe automatike, kanal njoftimesh, mesazhe private, grupe me ftesë, skedarë, përgjigje, përmendje, reagime, mesazhe të fiksuara, sondazhe, heshtje sipas grupit, të palexuara, kërkim, ndryshim dhe fshirje, raportim e bllokim, njoftim në telefon.
- Rregull: në biseda nuk ngarkohen lista notash me emra.

### C. Zgjedhjet studentore
- Një faqe për programet e kandidatëve. Një student, një votë, dhe vota është e fshehtë.
- Lista e atyre që kanë votuar ruhet ndarë nga votat.
- Rregullat dhe datat i cakton universiteti. Deri atëherë bëhet vetëm votim prove.
- Fillojmë nga shembulli i Anilës te [#54](https://github.com/fh-umib/CampusCare/pull/54).

### D. Dokumentet
- Ngarkimi → kontrolli i llojit dhe i viruseve → PDF për shikim → teksti për kërkim → publikimi.
- Rendi: lënda → lloji (ligjëratë, ushtrime, provim i kaluar, shënime, projekt) → viti akademik.
- Fillimisht 50 MB për skedar. Nuk pranohen libra të skanuar. Profesori e heq materialin e vet me një klik.

### E. Sot, Njoftimet dhe orari
- Orari dhe provimet si të dhëna të vërteta, me historinë e ndryshimeve.
- Lajmet nga umib.net me kategori për çdo fakultet dhe me linkun e burimit.
- Tetë kategori njoftimesh: zyrtare, ligjërata, provime dhe afate, ngjarje, biseda, dokumente, ndihmë, llogaria. Menjëherë vijnë vetëm ato që nxitojnë, të tjerat një herë në ditë. Nga ora 22:00 deri në 07:00 ka qetësi.
- Orari në kalendarin e telefonit, dhe një faqe "Ku e gjej këtë?" me linqet e SMU-së.

### F. AI-ja te Pyet
- Kërkon vetëm në dokumentet e UMIB-së dhe përgjigjet me burim. Kur nuk e gjen, thotë "Nuk e di" dhe e çon te një mentor.
- Ndihmon edhe për mësim: shpjegon materialin e lëndës dhe bën pyetje ushtrimi.
- Kërkesat pa emër dhe bisedat nuk i jepen AI-së. Fjalët e krizës kapen para AI-së.
- Kufi mujor i shpenzimit. **Ofruesi ende nuk është zgjedhur.**

### G. Muzeu dhe kampusi 3D
- Muzeu bëhet një shabllon që punon për çdo fakultet: `/muzeu/:fakulteti`.
- Të dy ndërtesat shtypen në kampusin 3D. Hyrja e dytë është ndërtuar dhe mbetet filmi përfundimtar.
- Gjetja e sallave: ndërtesa → kati → salla.
- "Hyr direkt pa 3D" mbetet për telefonat e dobët.

| Salla | Ideja | Çka kemi |
|---|---|---|
| FIMK | Historia dhe muri i arritjeve | Është live. Korrigjohet BlockJump, shtohen CED Balkans 2021, JunctionX 2025 dhe STEM 2025 |
| Juridik | Salla e gjyqit | Histori me data, vendi i parë 2019, vendi i dytë 2017 |
| Ekonomik | Banka | Gjenerata e parë 2017, vizita dhe ushtrime në terren |
| Gjeoshkenca | Galeria e minierës | Historia që nga 1961, Trepça, konferenca IMGC, dy çmime |
| Teknologji Ushqimore | Laboratori dhe rafti i produkteve | Djathi nga hirra, produktet nga mollët, 15 laboratorë |
| Edukim | Galeria e arteve | Ekspozitat dhe murali. Teksti bëhet bashkë me fakultetin |

### H. Përmbajtja
- Një person për fakultet i kontrollon faktet te burimi para se të dalin në muze ose te Pyet.
- Lista e lëndëve dhe orari i FIMK-së, dhe tekstet shqip për çdo faqe të re.

### I. Pamja dhe qasshmëria
- Një sistem i vetëm i pamjes, që krejt faqet të duken si një aplikacion.
- Kontroll automatik dhe kontroll me lexues ekrani në telefon. Butoni "Dëgjo".
- Dy raunde prove me organizatat e personave me aftësi të kufizuara.

### J. Provat dhe hapja
- Çdo PR provohet para bashkimit. Prova bëhen edhe në telefona të vërtetë, Android dhe iPhone.
- Trajnimi i përfaqësuesve të grupeve, posterët me QR dhe ndihma në javën e parë.
- Matja te FIMK-ja: 60% e studentëve e përdorin brenda katër javësh, një njoftim gjendet për më pak se 20 sekonda, 150 dokumente në tetë javët e para.

### K. Të dhënat dhe marrëveshjet
- Vendimi me shkrim i UMIB-së që CampusCare është sistem i saj, dhe kush përgjigjet për të dhënat.
- Vlerësimi i ndikimit në mbrojtjen e të dhënave, njoftimi i privatësisë dhe procedura 72-orëshe për shkeljet.
- "Si ndihesh", stresi dhe kërkesat për ndihmë trajtohen si të dhëna shëndetësore: pëlqim i veçantë, ose nuk hapen.
- Kush e mirëmban CampusCare kur ne të diplomojmë.

## Pas shkurtit

Fakultetet tjera hyjnë me radhë në mars dhe prill. Hapja e madhe është në vjeshtë, me studentët e rinj.

Puna që vjen më pas: bisedat dhe orari i pesë fakulteteve tjera, aplikacioni në App Store, afatet nga Google Classroom, të dhënat nga SMU pa nota, pllakat në Braille dhe videot në gjuhën e shenjave.

## Rreziqet

| Rreziku | Çka bëjmë |
|---|---|
| Studentët mbeten në Viber | Njoftimet zyrtare dalin së pari në CampusCare. Fillojmë me një fakultet dhe me përfaqësuesit e grupeve |
| Bisedë pa moderim | Raportimi, bllokimi dhe rolet janë gati para hapjes |
| Skedarë me virus ose libra të skanuar | Kontroll para publikimit dhe heqje brenda 24 orëve |
| Shumë njerëz në një kod | Pjesë të ndara, PR të vogla dhe rishikim për secilën |
| Provimet në mes | Përgjegjës dhe zëvendës, dhe ndërtimi mbyllet në janar |
