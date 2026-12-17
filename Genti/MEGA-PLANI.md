# CampusCare × UPSHIFT: MEGA PLANI

**Rruga e plotë, hap pas hapi: nga sot (e mërkurë, 16 dhjetor 2026) te punëtoria, piloti dhe më tutje.**

Shkruar nga Flutura (tech lead), 16 dhjetor 2026. Ky plan i merr pjesët më të mira nga të gjitha dokumentet e ekipit dhe i lidh në një rrugë:

| Nga kush | Dokumenti | Çka morëm |
|---|---|---|
| Genti | [`PLANI-FINAL.md`](PLANI-FINAL.md) | Problemi i aplikimit, tri dyert, asistenti me "nuk e di", demo, piloti P0–P4, AI po/jo, SMU/StudentHub |
| Genti | [`IMPROVE-BACKEND.md`](IMPROVE-BACKEND.md), [`IMPROVE-FRONTEND.md`](IMPROVE-FRONTEND.md) | Lista e punëve B1–B34 dhe F1–F28, rruga e krizës, gjërat jo të vërteta që hiqen |
| Genti | [`MUSEUM-PLAN.md`](MUSEUM-PLAN.md), [`idete/`](idete/README.md) | Kampusi nga lart, tabelat `museum_*`, mjetet falas, "me dhe pa grant", sistemet e ngjashme, mësimet |
| Flutura | [`FLUTURA-FIMK-LIVING-MUSEUM.md`](FLUTURA-FIMK-LIVING-MUSEUM.md) | Muzeu i gjallë, dhomat, "Nga kujtesa te veprimi", QR, paneli i adminit, 12 javët, momenti "Hyni në të" |
| Tringa | `upshift/00–10` dhe `upshift/muzeu/` (PR #2, #4, #5) | Aprovimi i mentorëve (PR #3), anketa, muri i privatësisë, k ≥ 10, pëlqimet, financuesit, rregulli "3 oferta mbi 200 €" |
| Anila | `Anila/` (dega `anila/folder`) | Anketa me 14 pyetje, 30 faktet nga kalendari zyrtar, tekstet shqip, shabllonet e intervistave, review i PR #6 |

**Si lidhet me `PLANI-FINAL.md`:** `PLANI-FINAL.md` mbetet përshkrimi i produktit (çka ndërtojmë). Ky plan është **rruga** (kush, kur, në çfarë renditje) dhe i zgjidh mospërputhjet mes planeve. Pas votimit, `upshift/00` dhe planet e vjetra bëhen arkiv. Kështu kemi **një** plan, jo tre (vërejtja e Anilës, pika 10).

**Shenjat në këtë plan:**

- ✅ **e verifikuar**: e kontrolluar në kod, në faqe zyrtare ose me provë.
- ❓ **e pakonfirmuar**: duhet pyetur ose provuar para se ta themi në pitch.
- 🗳️ **propozim**: e vendosim bashkë, me votë.

---

## 1. Plani në një faqe

**Problemi (ai që e dërguam në aplikim):** njoftimet e fakultetit humbin nëpër grupe të mëdha Viber-i dhe Classroom. Studenti humb ndryshime orari, afate dhe ligjërata të anuluara. Ata që udhëtojnë nga fshati, që punojnë, ose që kanë turp të pyesin, humbin më së shumti.

**Fjalia që i lidh të gjitha (🗳️):**

> **Informacioni humbet: sot nëpër grupe, dhe me vite nga kujtesa e fakultetit. CampusCare e mban, e gjen dhe ta jep kur të duhet.**

- **Sot** → tri dyert e Gentit: **Gjej** (njoftimet dhe asistenti me burim), **Pyet** (anonim te një njeri), **Bashkohu** (ekipe, ngjarje).
- **Me vite** → **Muzeu virtual i FIMK-së**, brenda CampusCare, i hapur për këdo pa llogari. Nga kujtesa te veprimi.

**Vendimi i Fluturës (16 dhjetor):** muzeu virtual ndërtohet **brenda CampusCare**, si pjesë **publike** që e sheh kushdo: studentët, nxënësit e shkollave të mesme, prindërit, alumni dhe publiku. Arsyeja: një muze i tillë do të ishte mundësi e mirë për promovimin e fakultetit tonë. Hollësitë teknike janë te pika 7.

**Pse mund të fitojmë:**

1. Kemi aplikacion që punon dhe është online ✅. Shumica e ekipeve vijnë me ide.
2. Problemi është i vërtetë dhe i matshëm: matja "Viber kundrejt CampusCare" dhe anketa.
3. AI që thotë **"nuk e di"** dhe të çon te njeriu. Kjo mbahet mend.
4. Muzeu i jep projektit **publikun e gjithë Mitrovicës** (të rinjtë 15–24, edhe nxënësit), jo vetëm studentët. Kjo e mbyll boshllëkun që e gjeti Anila: programi është për gjithë komunën.

**Tri gjërat më të rëndësishme deri të premten:** (1) anketa dhe matja me numra të vërtetë, (2) demo pa asnjë prishje, (3) asnjë premtim në pitch që kodi nuk e mban.

---

## 2. Çka e dimë dhe çka nuk e dimë

### E dimë ✅

| Fakti | Nga |
|---|---|
| Aplikimet mbyllen të mërkurën, 16 dhjetor. Ne kemi aplikuar si ekip prej 5 vetash | Njoftimi zyrtar; ditari i Gentit |
| Punëtoria: e premte 18 – e diel 20 dhjetor, në UMIB. Mosha 15–24 | Njoftimi zyrtar |
| Programi është për të rinjtë e gjithë komunës së Mitrovicës | `upshift-pdf/SUMMARY.md` |
| Aplikacioni është online: frontend në Vercel, backend në Render, databaza në Neon | Kontrolluar sot: të dyja përgjigjen 200 |
| **Backend-i fle.** Kërkesa e parë sot zgjati **17.5 sekonda**, më 15 dhjetor 27 sekonda | Matur sot dhe më 15 dhjetor |
| CI kontrollon çdo PR me lint, build dhe të gjitha testet e backend-it (71) | PR #7, në `main` |
| Aprovimi i mentorëve (PR #3) punon: u provua në databazë bosh, me API dhe në shfletues | Komenti te PR #3 |
| Faqja zbardhet në Chrome-in e ri kur dërgohet mesazh. **Ende nuk është rregulluar në `main`** | `SupportChat.tsx:6`, kontrolluar sot |
| Fjalët e krizës janë vetëm në anglisht | `ai.safety.ts:2`, kontrolluar sot |
| Lista e "Lost & Found" lexohet pa hyrje në llogari | `lostFound.routes.ts:8`, kontrolluar sot |
| Asistenti i AI-së ekziston në kod, por nuk është i lidhur me asnjë shërbim | `PLANI-FINAL.md` §17 |
| Kalendari akademik 2026/27 ka datat për 30 faktet e para | `Anila/K1-FAKTET.md` |

### Nuk e dimë ❓ (dhe kush e pyet)

| Pyetja | Kush | Si |
|---|---|---|
| Sa është granti dhe sa projekte fitojnë ("3 × 1,000 €" u tha në grup, jo zyrtarisht) | Tringa | Email te `qzhk@umib.net` |
| Si vlerësohet pitch-i, sa zgjat | Tringa | Po ai email; ose ditën e parë |
| A lejohet kodi që ekzistonte para punëtorisë | Tringa | Po ai email. Propozim nëse jo: e prezantojmë si "prototipi ynë" dhe tregojmë çka ndërtuam gjatë punëtorisë |
| Agjenda e punëtorisë ditë për ditë | Të gjithë | Ditën e parë. Plani i ditëve (pika 5) përshtatet |
| A ekziston diku në Kosovë një muze virtual universiteti | Anila | Kërkim para pitch-it. **Deri atëherë themi "nuk gjetëm", jo "nuk ekziston"** |
| Kush e hap llogarinë e AI-së dhe vë kufi shpenzimi | Flutura vendos sot (pika 6) | |
| Sa mirë përgjigjet modeli në shqip | Genti + Anila | Testi me 20 pyetje |
| Kontakti zyrtar i krizës për kartelën | Anila | Intervista me këshillimin |
| A na lejon UMIB-ja të përdorim fotot, tekstin e SMU-së dhe arkivin | Pas punëtorisë | Letra për UMIB-në (P0) |

---

## 3. Si i zgjidhëm mospërputhjet

| # | Mospërputhja | Opsionet | Propozimi | Pse |
|---|---|---|---|---|
| 1 | Cili problem prin në pitch | Stresi (upshift/00) · Njoftimet (PLANI-FINAL) · Kujtesa (muzeu) | **Njoftimet prijnë**, muzeu e zgjeron si "me vite" | Pitch-i duhet të përputhet me aplikimin. Flutura votoi po, Anila po në draftin e saj |
| 2 | Çka prin në demo | Asistenti · Faqja e njoftimeve | **Asistenti, vetëm nëse çelësi i AI-së dhe 30 faktet e kontrolluara janë gati deri të shtunën në mbrëmje.** Përndryshe prin faqja e Njoftimeve | Vota e Fluturës. Nuk rrezikojmë një AI që shpik para jurisë |
| 3 | Ku jeton muzeu | Faqe e ndarë (Genti, opsioni A) · Brenda CampusCare (Tringa, opsioni C) · Krejt i pavarur | **Brenda CampusCare, publik, pa llogari** (vendimi i Fluturës) | Një adresë, një projekt, një deploy. Rreziqet e opsionit C (3D e rëndë, publiku afër ekraneve private) i zgjidhim te pika 7 |
| 4 | Sa kohë merr muzeu në pitch | ~20 s (vota e Fluturës më 15 dhjetor) · Pitch i tërë (plani FIMK Living Museum) | **Rreth 30 sekonda, në fund, me QR-në "Hyni në të"** 🗳️ | Muzeu është momenti "WOW" që e mbyll historinë, pa e humbur problemin e aplikimit |
| 5 | Teknologjia e muzeut | Next.js (plani FIMK) · React + Vite (CampusCare) | **React + Vite**, si CampusCare | Një stack për ekipin. Genti propozoi të njëjtën |
| 6 | 3D apo 360° | Fluturim 3D (Genti) · Panorama 360° (Flutura, Tringa) · Dhoma 3D | **Për punëtorinë: as njëra.** Foto e kampusit me ndërtesa të klikueshme. **Për pilotin:** panorama + hotspots së pari, fluturimi 3D vetëm nëse ka kohë 🗳️ | Flutura: "360 panoramas + hotspots, jo gjithë universiteti në 3D". Genti: 3D-ja e Google-it kërkon billing, çmimi i pakontrolluar. Dhomat 3D: të gjithë thanë jo |
| 7 | Kush është "mentori" | Mentor · Shok mbështetës · tjetër | E testojmë 2–3 emra në intervista, vendosim të shtunën 🗳️ | Te StudentHub "mentor" është profesori i temës |
| 8 | Stresi dhe humori | Prijnë (upshift/00) · Mbeten, por jo në pitch | **Mbeten në aplikacion, por jo në demo**. Pas stresit 4–5 vetëm pyetja "Do të flasësh me dikë?" | Tri dyert. Fokus te një histori |

---

## 4. Rolet

Rolet e planit të Fluturës, të lidhura me ato që i kemi votuar ose propozuar deri tani.

| Roli | Kush | Statusi | Çka bën |
|---|---|---|---|
| **Project Lead** | **e hapur** | 🗳️ votojmë sot | Koordinimi, komunikimi me UPSHIFT dhe UMIB, vendos kur ka ngecje |
| **Technical Lead** | **Flutura** | ✅ vendosur | CI, deploy, review dhe merge, demo live, siguria e adminit, databaza, vendimi për ruajtjen e skedarëve |
| **UX / Museum Experience** | **Genti** | ✅ frontend/UX vendosur; muzeu 🗳️ | Shqipja (i18n), telefoni, rruga e demos, harta, faqet e muzeut, demo në pitch |
| **Backend, siguria, QA** | **Tringa** | propozuar më 15 dhjetor | Aprovimi i mentorëve, privatësia, testet, email-i te organizatorët |
| **Content & Research** | **Anila** | Anila e votoi vetë | Anketa, intervistat, 30 faktet (K1), tekstet shqip, përmbajtja e muzeut |
| **Media & Community** | **Greza** | propozuar, Greza duhet të pajtohet | Pitch deck, video rezervë, numrat e ndikimit, QR dhe fushata |

Të gjithë marrin pjesë në testim dhe në pitch. Greza ende nuk është në repo: duhet emri i saj në GitHub.

---

## 5. Hapat, nga i pari te i fundit

### FAZA 0. Sot, e mërkurë 16 dhjetor: përgatitja

| # | Hapi | Kush | Gati kur |
|---|---|---|---|
| 0.1 | Të gjithë e lexojnë këtë plan dhe pikat 1–3, 11–13 të `PLANI-FINAL.md` (30 min) | Të gjithë | Çdokush shkruan "lexova" në grup |
| 0.2 | **Anketa online**, nga drafti i Anilës (`Anila/PREP.md` §7), plus pyetja për muzeun te pika 8 | Anila (Google Forms), Greza e shpërndan | Linku në grupet e studentëve **dhe** te të paktën një shkollë e mesme. Synimi: 40+ përgjigje deri të enjten në mbrëmje |
| 0.3 | Email te `qzhk@umib.net` me 4 pyetjet ❓ (granti, vlerësimi, kodi ekzistues, agjenda) | Tringa | Dërguar sot |
| 0.4 | `npm run migrate` në databazën e prodhimit, **pastaj** merge i PR #3 | Flutura | Hyrja në demo punon pas merge. Pa migrim, hyrja prishet |
| 0.5 | Ndërrimi i fjalëkalimit të adminit live dhe përgatitja e B5 (detajet privatisht) | Flutura | Konfirmuar nga një person i dytë |
| 0.6 | Vendimi kush e hap llogarinë e AI-së, me kufi mujor shpenzimi | Flutura | Çelësi vetëm në `.env` dhe te Render, **kurrë në repo** |
| 0.7 | Thirrje 15 min në mbrëmje: votimi i mbetur (pika 13) | Të gjithë | Tabela e votave plot |
| 0.8 | Greza në repo | Greza dërgon emrin në GitHub, Flutura e fton | |

### FAZA 1. E enjte 17 dhjetor: dita e ndërtimit dhe e provave

**Kodi: lista A e Gentit, në këtë renditje.** Çdo punë në degë të vet, PR i vogël, CI e gjelbër, një review.

| # | Puna | ID | Kush (propozim) | Gati kur |
|---|---|---|---|---|
| 1.1 | Rregullo zbardhjen e faqes | F1 | Genti | Mesazhi dërgohet në Chrome pa faqe të bardhë |
| 1.2 | Llogari të reja për demon, konfigurimi i adminit jashtë kodit | B5 | Flutura | Asnjë email apo fjalëkalim real në repo ose në seed |
| 1.3 | Anonimiteti kudo, i provuar me tri llogari | B1, B2 | Tringa | Askush nuk e sheh emrin e studentit anonim, në asnjë pamje |
| 1.4 | Një status, një vend për përgjigje. Mentori nuk e merr kërkesën vetëm duke hapur faqen | B3, F4 | Tringa + Genti | Studentit nuk i thuhet "ndihma filloi" pa përgjigje |
| 1.5 | Hiq çdo gjë që nuk është e vërtetë ("24/7 support", numrat e shpikur) | F6 | Genti, Anila i gjen | Lista e `IMPROVE-FRONTEND.md` §4.3 e zbrazët |
| 1.6 | Fjalët e krizës në shqip, me dhe pa ë/ç. Kontrolli i krizës para kufijve të AI-së | B8 | Tringa | Teste për "vetëvrasje", "vetevrasje" etj. kalojnë |
| 1.7 | Faqja **Njoftime**: lista, kërkimi, "NDRYSHOI" | N1 | Genti + Flutura | Matja e Viber-it mund të bëhet në të |
| 1.8 | **Asistenti** me ~30 fakte, burim dhe "nuk e di" | A1 | Flutura + Genti | Testi me 20 pyetje: asnjë datë e shpikur |
| 1.9 | Faktet e Anilës kontrollohen nga një person i dytë, udhëzuesit e SMU-së konfirmohen në SMU | K1 | Anila + Tringa | Kolona "Kontrolluar nga" plot |

**Pa kod:**

| # | Puna | Kush | Gati kur |
|---|---|---|---|
| 1.10 | 3–5 intervista (shabllonet e Anilës: viti i parë, udhëtar nga fshati, mentor, sekretaria, këshillimi) | Anila + Greza | Shënimet pa emra në `Anila/INTERVISTAT-DHE-REZULTATET.md` |
| 1.11 | Matja "Viber kundrejt CampusCare" me 5 studentë. **Rregulli i Anilës:** kush s'e gjen në 2 min, shkruhet "jo, 120+ s". Nuk rrumbullakojmë në favorin tonë | Anila + Genti | Tabela plot |
| 1.12 | Drafti i pitch-it dhe slides (pika 9) | Greza + Flutura | Lexohet me zë në 3 minuta |
| 1.13 | Prova në telefonat tanë dhe në laptopin e demos | Të gjithë | Lista e gjërave që ngatërrojnë |

### FAZA 2. Punëtoria, 18–20 dhjetor

Agjendën e organizatorëve nuk e dimë ❓. Ky është plani ynë brenda saj.

**E premte, 18: dëgjojmë dhe tregojmë problemin**

- Numrat e anketës dhe të matjes në një faqe (Anila): N, % që kanë humbur njoftim, % mbi 5 min, koha Viber → CampusCare, tri citate pa emra.
- E tregojmë problemin, jo aplikacionin. E dëgjojmë çka thonë mentorët e UPSHIFT dhe e shkruajmë.
- Pyesim organizatorët për çdo ❓ që ka mbetur.
- **Në mbrëmje:** çka ndryshojmë nga ajo që dëgjuam? Një rresht për secilën gjë te `idete/mesimet.md`.

**E shtunë, 19: ndërtojmë dhe provojmë**

- Lista B e Gentit, vetëm nëse lista A është gati: pas stresit "Do të flasësh me dikë?" (B7, F2), shqip në rrugën e demos (F7), **prototipi i muzeut M0** (pika 7), email → njoftim (A2).
- **Ora 18:00, pika e vendimit:** a janë çelësi i AI-së dhe 30 faktet gati? Po → asistenti prin. Jo → Njoftimet prijnë.
- Testojmë demon me 2–3 njerëz jashtë ekipit.
- **Nëse nuk mjafton koha, shkurtojmë kështu:** M0 bëhet foto e klikueshme → A2 bëhet vizatim → F7 vetëm në ekranet e demos. **Lista A nuk shkurtohet.**

**E diel, 20: pitch-i**

- Para pitch-it: e zgjojmë backend-in 10 minuta më herët (B11), sepse kërkesa e parë merr 17–27 sekonda.
- Video rezervë e regjistruar dhe përgjigje të ruajtura, nëse bie interneti.
- Demo në laptopin dhe shfletuesin që e kemi provuar.
- Pas pitch-it: shënojmë çdo pyetje të jurisë.

### FAZA 3. Pas punëtorisë: 21 dhjetor – janar

| # | Hapi | Kush |
|---|---|---|
| 3.1 | Retro 30 min: çka shkoi mirë, çka jo, pyetjet e jurisë | Të gjithë |
| 3.2 | Përgjigje në çdo vërejtje të jurisë dhe të mentorëve | Project Lead |
| 3.3 | Biseda me Ass. Agonin për StudentHub-in (niveli 0–1 nga `PLANI-FINAL.md` §9) | Genti |
| 3.4 | Letër për UMIB-në (P0): person përgjegjës, koordinator, leje për fotot dhe arkivin, kontakti i krizës, personi për mbrojtjen e të dhënave | Project Lead + Flutura |
| 3.5 | Një person i kualifikuar për ligjin e të dhënave dhe për rrugën e krizës, para pilotit | Tringa |
| 3.6 | Mbledhja e përmbajtjes së muzeut fillon: kërkojmë materiale te fakulteti, klubet dhe alumni, me pëlqim | Anila + Greza |
| 3.7 | Server i ndarë për pilotin, kopje rezervë e provuar (B24) | Flutura |

### FAZA 4. Piloti: një semestër

Sipas kalendarit zyrtar (faktet 3 dhe 5 te `Anila/K1-FAKTET.md`, ende pa kontrollin e dytë): provimet e janarit mbahen 02.02 – 27.02.2027, semestri veror zgjat 16.02 – 31.05.2027. **Propozimi 🗳️:** nuk bëjmë prova me studentë gjatë provimeve. Piloti hapet me semestrin veror.

Bashkojmë hapat P0–P4 të Gentit me 12 javët e muzeut të Fluturës:

| Kur (propozim) | CampusCare (P0–P4) | Muzeu (12 javët e Fluturës) |
|---|---|---|
| Janar | **P0** Marrëveshja me fakultetin | Javët 1–4: intervista, mbledhja e materialeve, Figma, testi me 5–10 studentë |
| Shkurt (nga 16.02) | **P1 GJEJ**: njoftimet, dokumentet, asistenti, njoftimi në telefon | Javët 5–6: databaza `museum_*`, historia dhe zërat |
| Mars | **P2 PYET**: pyetjet dhe mentorët, së pari me 15–20 vullnetarë | Javët 7–8: projektet, klubet, panoramat, lidhjet me CampusCare |
| Prill | **P3 BASHKOHU**: lista e pritjes, ekipet, arritjet | Javët 9–10: paneli i adminit, 5 pikat QR, qasshmëria |
| Maj | **P4 Raporti** për UMIB-në | Javët 11–12: testi me studentë, hapja zyrtare |

**Duhet para pilotit** (nga Genti): hyrja me llogarinë e universitetit, pëlqimi dhe "fshije llogarinë time", server që nuk fle, kopje rezervë e provuar, kërkesat pa përgjigje kalojnë te koordinatori.

**Kur ndalemi** (nga Genti): i ndalim kërkesat e reja po atë ditë nëse zbulohet identiteti i një studenti, nëse një rast i rëndë trajtohet keq, ose nëse mbesin më pak se 2 mentorë. Asistentin e ndalim nëse jep datë të gabuar.

### FAZA 5. Qëndrueshmëria dhe rritja

- Muzeu: çdo vit shtohet një kapitull i ri; studentët, klubet dhe alumni dërgojnë histori; fakulteti i publikon arritjet vetë përmes panelit të adminit.
- CampusCare: përfaqësuesit e vitit postojnë njoftimet këtu; UMIB-ja vendos për fakultetet tjera pas raportit P4.
- Rruga e rritjes: **FIMK → fakultetet tjera → UMIB → universitete të tjera.** Universiteti ruhet te cilësimet që nga fillimi, që e njëjta gjë të hapet diku tjetër.

---

## 6. Çka i kërkoi Genti Fluturës, dhe ku jemi

| Kërkesa | Statusi |
|---|---|
| **B9** CI në çdo PR, me thonjëza te rruga e testeve | ✅ PR #7, në `main`. 71 teste |
| **B4** Testi i aprovimit të mentorëve (PR #3) | ✅ i provuar dhe aprovuar. Mbetet: migrimi në prodhim, pastaj merge (hapi 0.4) |
| **B5** Llogari të reja për demon, konfigurimi i adminit jashtë kodit | ⏳ hapat 0.5 dhe 1.2. Detajet privatisht |
| **B11** Demo e zgjuar dhe e pastër | ⏳ matur sot: 17.5 s kërkesa e parë. Zgjohet para pitch-it, video rezervë |
| **B24** Server i ndarë për pilotin, kopje rezervë e provuar | ⏳ faza 3 (hapi 3.7) |
| Konfirmimi i hostimit (Vercel, Render, Neon) | ✅ të tria punojnë sot |
| Vendimi për ruajtjen e skedarëve të muzeut | ⏳ pas grantit; për punëtorinë s'na duhet |
| Votat për `PLANI-FINAL.md` §16 | ✅ postuar më 15 dhjetor |
| Plani i plotë i Fluturës në repo | ✅ ky dokument dhe `FLUTURA-FIMK-LIVING-MUSEUM.md` |

---

## 7. Muzeu virtual brenda CampusCare

### Çka vendosëm

Muzeu është **pjesë e CampusCare**, në adresën e aplikacionit (p.sh. `/muzeu`), **publik**: e hap kushdo pa llogari. Emri pune: **Muzeu virtual i FIMK-së** (FIMK Living Museum).

### Pse ka kuptim

- **Promovimi i fakultetit.** Nxënësit dhe prindërit e shohin fakultetin para se ta vizitojnë. Mund ta lidhim nga umib.net dhe nga QR-të në fakultet.
- **Gjithë komuna, jo vetëm studentët.** I përgjigjet pikës më të dobët që gjeti Anila: programi është për të rinjtë 15–24 të gjithë Mitrovicës.
- **Nga kujtesa te veprimi** (Flutura). Te një projekt i vjetër: "Gjej ekip →" hap SkillMap. Te një hackathon: "Mundësitë e tanishme →" hap Ngjarjet. Te jeta studentore: "Të duhet ndihmë?" hap Ndihmën.
- **A ekziston diku tjetër në Kosovë?** ❓ Nuk e kemi kontrolluar me kujdes. Para pitch-it e kërkojmë (Anila). Në pitch themi vetëm atë që e gjejmë: "nuk gjetëm" ose emrin e atij që ekziston.

### Si e bëjmë të sigurt dhe të lehtë brenda aplikacionit

Genti kishte dy frikë për muzeun brenda aplikacionit. I zgjidhim kështu:

| Frika | Zgjidhja |
|---|---|
| 3D-ja e rëndon aplikacionin e studentëve | Faqet e muzeut ngarkohen veçmas, vetëm kur dikush i hap (code splitting me `React.lazy`). Për punëtorinë nuk ka 3D fare |
| Publiku afër ekraneve private | Muzeu lexon vetëm nga një **API publike vetëm për lexim**, që kthen vetëm përmbajtje të aprovuar. Asnjë e dhënë nga stresi, humori, Ndihma apo bisedat. Rregulli i Tringës: grupet nën 10 veta nuk shfaqen |
| Vizitori i parë e sheh pyetjen për ngjyrat | Rruga `/muzeu` e anashkalon pyetjen e temës (`App.tsx:8` sot e shfaq para çdo faqeje) |
| Fotot me të dhëna të fshehura | Ngarkimi i fotove pastron GPS/EXIF (Genti: `sharp`) |
| Njerëz pa pëlqim | Çdo person i emëruar jep pëlqim; heqja brenda 48 orësh kur kërkohet; butoni "Hiqe këtë" në çdo faqe |

### M0: çka tregojmë në punëtori (propozim)

Prototip i klikueshëm, **pa kod të ri në backend**:

1. Hyrja: *"Çdo gjeneratë lë diçka pas. Çka do të lërë e jona?"* → **Hyr në muze**.
2. Foto e kampusit me FIMK-në të klikueshme.
3. Faqja e FIMK-së: 3–5 arritje me burim publik (vetëm titull, përmbledhja jonë dhe linku, derisa të kemi leje për foto).
4. Një projekt: **"Si u ndërtua CampusCare"**.
5. Butonat "nga kujtesa te veprimi" që hapin Ngjarjet, SkillMap dhe Ndihmën.
6. QR që e hap në telefon.

**Nuk e tregojmë në punëtori:** fluturimin 3D, panoramat, zërat e regjistruar (pa pëlqim të shkruar), pasaportën, Future Wall. Këto janë për pilotin.

### Pas punëtorisë

Faqet e Fluturës brenda muzeut, të gjitha si faqe normale: Origjina (timeline), Njerëzit dhe zërat, Muri i arritjeve, Laboratori i inovacionit, Klubet, Ecja në fakultet (panorama), Muri i së ardhmes. Tabelat dhe rregullat: `MUSEUM-PLAN.md` §5–§7 dhe `upshift/muzeu/02-dizajni-teknik.md`. Paneli i adminit që fakulteti ta përditësojë vetë.

---

## 8. Hulumtimi

**Anketa:** 14 pyetjet e Anilës (`Anila/PREP.md` §7), pa emra, email apo telefona. Propozim: shtojmë një pyetje nga plani i muzeut:

> 15. A e di cilat projekte ose gara kanë fituar studentët e fakultetit para teje? *(Po / Pak / Jo)*

**Intervistat para punëtorisë:** 3–5, sipas shabllonit të Anilës. **Pas punëtorisë**, për muzeun: 10–15 studentë, 2–3 profesorë ose staf, disa alumni (Flutura, Faza 0).

**Matja:** "Viber kundrejt CampusCare", 5 studentë, me kronometër. Ky është numri kryesor i pitch-it.

**Rregulli:** asnjë numër në pitch që nuk e kemi matur. Ku ende s'kemi numër, slide-i shkruan "po e masim", jo një numër të shpikur.

---

## 9. Pitch-i: tri minuta, një histori

Kohëzgjatjen zyrtare nuk e dimë ❓. Ky draft është për 3 minuta.

| Koha | Çka tregojmë | Çka themi |
|---|---|---|
| 0:00 | Telefoni me qindra mesazhe në grup | *Arta, viti i parë, udhëton çdo ditë nga fshati. E humbi ndryshimin e orës. Jo se nuk u lajmërua, por se nuk e gjeti.* |
| 0:20 | Numrat tanë | "X nga Y studentë kanë humbur një njoftim këtë semestër. Në Viber u desh Z sekonda, këtu W." *(vetëm numra të matur)* |
| 0:40 | **GJEJ**: asistenti ose faqja e njoftimeve, me **burim dhe datë** | "Në shqip, me burim zyrtar." |
| 1:05 | Asistenti thotë **"nuk e di"** → Arta pyet anonimisht → dikush përgjigjet | "Kur AI-ja nuk e di, nuk shpik. Të çon te një njeri." |
| 1:35 | **BASHKOHU**: një ngjarje, "Gjej ekip" | "Nga ndihma te bashkimi." |
| 1:55 | **Muzeu**: "Dhe çka ndodh me informacionin pas pesë vjetësh?" QR në ekran | **"Mos e imagjinoni muzeun. Hyni në të."** Juria e skanon në telefon |
| 2:25 | Piloti, kërkesa, buxheti | "Një departament, një semestër." |
| 2:45 | Mesazhi final | "Informacioni nuk duhet të humbë: as sot, as pas dhjetë vjetësh." |

**Momenti që mbahet mend:** "nuk e di" (Genti) dhe "Hyni në të" (Flutura).

**Çka nuk themi në pitch derisa të jetë e vërtetë në kod:** "anonime plotësisht" (vetëm pas B1, B2 dhe merge të B4), "24/7", "nuk ekziston asgjë e tillë", çdo numër i pamatur.

**Pyetjet që mund t'i bëjë juria:** a ekziston diçka e ngjashme (përgjigja: `idete/te-ngjashmet.md`, "jashtë janë aplikacione të ndara, ne i bashkojmë në shqip"), kush e mirëmban pas grantit (paneli i adminit + UMIB), si e mbroni privatësinë (pika 10), pse jo vetëm Viber (kërkimi, "NDRYSHOI", burimi).

---

## 10. Rregullat që nuk i thyejmë

1. **Repo është publik.** Asnjë `.env`, fjalëkalim, çelës, email personal, emër nga anketa apo intervista.
2. Askush nuk shkruan drejt në `main`. Degë → PR i vogël → CI e gjelbër → një review.
3. AI-ja gjen dhe përgatit, njeriu vendos dhe kujdeset. **Pa AI** në bisedat me mentorin, stresin, krizën dhe notat.
4. Stresi, humori, Ndihma dhe bisedat **kurrë** nuk dalin në muze, në statistika publike apo te sistemet tjera.
5. Kartela e krizës shfaqet gjithmonë, jo vetëm kur njihen fjalët. Kontaktet konfirmohen me telefon para se t'i shfaqim. Në kartelë shkruan qartë se askush nuk e shikon aplikacionin ditë e natë.
6. Asnjë person në muze pa pëlqim. Asnjë foto nga umib.net apo arkivi pa leje me shkrim.
7. Google Maps dhe Google Earth: vetëm për t'i parë. **Propozim për Gentin:** fotoja `3d-sources/google-earth-fimk-reference.jpg` hiqet nga repo publik dhe zëvendësohet me link (vërejtja e Anilës, pika 6).

---

## 11. Financimi: e vendos ekipi

**Kjo pjesë nuk është vendim.** Shuma e grantit nuk është konfirmuar ❓. Më poshtë janë tri propozimet që kemi, që ekipi të vendosë bashkë pasi të na përgjigjen organizatorët.

| Zëri | Flutura (FIMK Living Museum) | Genti (`PLANI-FINAL.md`) | Genti (`MUSEUM-PLAN.md`) |
|---|---|---|---|
| Server, domain, ruajtje | 150 | 250 | 150 |
| Pajisje për foto, zë (dhe 360 te Flutura) | 250 | | 150 |
| Prodhimi i medias / foto, zë, përkthime | 200 | 150 | 200 |
| QR dhe shtypi | 150 | 120 | 150 |
| Prova dhe punëtori me studentë | 150 | 170 | 150 |
| Harta 3D | | 100 | |
| AI me kufi mujor | | 60 | |
| Rezervë | 100 | 150 | 200 |
| **Gjithsej** | **1,000** | **1,000** | **1,000** |

**Ku pajtohen të tre:** nuk blejmë laptopë, syze VR, reklama apo softuer të shtrenjtë; ka rezervë; paratë shkojnë për përmbajtje, prova dhe server, jo për teknologji "për efekt". Rregulli i Tringës: 3 oferta për çdo gjë mbi 200 €.

**Pyetjet për ekipin:**

1. A ndajmë një buxhet për CampusCare dhe muzeun bashkë, apo dy pjesë?
2. A na duhet pajisje 360, apo fillojmë me panorama nga telefoni dhe 360 vetëm nëse ka më shumë para (siç e thotë edhe plani i Fluturës)?
3. A paguajmë AI-në nga granti, apo kërkojmë kredite falas?
4. Nëse granti është më i madh se 1,000 €: lista e Fluturës "nëse financimi është më i madh" dhe lista e financuesve të Tringës (`upshift/muzeu/03-financimi.md`).

---

## 12. Si e matim suksesin (synime, jo rezultate)

| Pjesa | Numri | Synimi | Nga |
|---|---|---|---|
| GJEJ | Koha për ta gjetur një njoftim | Nën 15 sekonda | Genti |
| GJEJ | Njoftime të hapura brenda 24 orësh | Mbi 70% e studentëve aktivë | Genti |
| Asistenti | Përgjigje të sakta | Mbi 90%, asnjë datë e shpikur | Genti |
| PYET | Kërkesa me përgjigje brenda 24 orësh | Mbi 80% | Genti |
| BASHKOHU | Studentë pa ekip që gjejnë ekip | Mbi 70% | Genti |
| Muzeu | Vizitorë | 100+ | Flutura |
| Muzeu | Studentë që japin feedback | 30+ | Flutura |
| Muzeu | Projekte / histori të dokumentuara | 10+ (Genti: 20+ arritje në hartë) | Flutura, Genti |
| Muzeu | Histori personale | 5+ | Flutura |
| Muzeu | Pika QR | 5 | Flutura |
| Muzeu | "A mësove diçka për fakultetin që nuk e dije?" | Pyetja kryesore pas vizitës | Flutura |
| Ura | Klikime Muzeu → CampusCare | Matim, pa synim deri pas muajit të parë | Flutura |

Vizitat numërohen pa të dhëna personale (tabela `museum_views` vetëm me numra).

---

## 13. Votojmë sot (vendimet e reja)

Vendimet 1–11 të `PLANI-FINAL.md` §16 mbeten. Këto janë të reja:

| # | Vendimi | Propozimi | Flutura | Genti | Tringa | Anila | Greza |
|---|---|---|---|---|---|---|---|
| M1 | Fjalia që i lidh: "Informacioni humbet, sot dhe me vite" | Po | | | | | |
| M2 | Muzeu brenda CampusCare, publik, pa llogari | **Po** (vendimi i Fluturës) | Po | | | | |
| M3 | Sa kohë muzeu në pitch | ~30 s në fund, me QR | | | | | |
| M4 | 3D apo panorama në pilot | Panorama + hotspots së pari | | | | | |
| M5 | Teknologjia e muzeut | React + Vite, si CampusCare | | | | | |
| R1 | Project Lead | E hapur | | | | | |
| R2 | Greza: Media & Community + pitch | Po, nëse pajtohet Greza | | | | | |
| P1 | Piloti hapet me semestrin veror (16.02.2027) | Po | | | | | |
| F1 | Financimi | Pas përgjigjes së organizatorëve (pika 11) | | | | | |

---

## 14. Rreziqet

| Rreziku | Çka bëjmë |
|---|---|
| Demo prishet para jurisë | F1 së pari; prova në laptopin e demos; video rezervë; backend-i zgjohet 10 min më herët |
| AI-ja shpik një datë | Vetëm 30 fakte të kontrolluara; "nuk e di"; vendimi i së shtunës 18:00 |
| Premtojmë anonimitet që kodi s'e mban | Nuk e themi derisa B1, B2 dhe B4 të jenë në `main` dhe të provuara |
| Kodi ekzistues nuk lejohet | E pyesim sot; e prezantojmë si prototip |
| Pak përgjigje në anketë | Greza dhe Anila e shpërndajnë në grupet e viteve dhe në një shkollë të mesme; tregojmë N-në e vërtetë |
| Muzeu e merr gjithë vëmendjen dhe problemi humbet | ~30 s, në fund. Problemi i aplikimit prin |
| Muzeu nuk ka material | Histori me zë dhe dërgesa nga studentët, alumni dhe klubet (Flutura) |
| Muzeu bëhet i vjetër | Paneli i adminit + një kapitull në vit + lidhja me CampusCare |
| Shumë punë, pak kohë | Lista A nuk shkurtohet, gjithçka tjetër po |
| Pesë plane, pesë drejtime | Ky plan pas votimit bëhet i vetmi; të tjerët arkiv |

---

## 15. Rregullimi i repos pas votimit

| PR | Çka bëhet |
|---|---|
| **#3** (Tringa, aprovimi i mentorëve) | Migrimi në prodhim → merge (Flutura, hapi 0.4) |
| **#6** (Genti, plani final) + ky plan | Merge në `main` pas votimit, me vërejtjet e Anilës |
| **#2, #4, #5** (planet e para dhe muzeu i Tringës) | Pjesët e mira janë marrë këtu dhe te `PLANI-FINAL.md`. Pas votimit: merge si arkiv ose mbyllen, me pëlqimin e Tringës |
| `anila/folder` | Anila hap PR; merge pas një review |

---

## 16. Burimet

- UPSHIFT në Kosovë: https://www.unicef.org/kosovoprogramme/upshift
- Kalendari akademik 2026/2027: https://umib.net/wp-content/uploads/2026/12/KALENDARI-2026-2027.pdf
- Njoftimi zyrtar: [`upshift-pdf/SUMMARY.md`](upshift-pdf/SUMMARY.md)
- Sistemet e ngjashme: [`idete/te-ngjashmet.md`](idete/te-ngjashmet.md)
- Planet e ekipit: PR #2, #3, #4, #5, #6 dhe dega `anila/folder`
