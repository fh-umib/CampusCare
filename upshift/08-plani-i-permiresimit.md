# 08. Plani i përmirësimit: çka shtojmë, çka heqim, çka na fiton garën

Propozim nga Tringa (me asistent AI), 14 dhjetor 2026, për diskutim me ekipin. Ndërtohet mbi [00](00-plani-i-ekipit.md) dhe [03](03-ndryshimet-ne-campuscare.md); nuk i ndryshon vendimet V1–V5, por propozon një **V6** (seksioni 1).

## 1. Ideja që i lidh të gjitha: "Një buton, dikush përgjigjet"

Planet deri tani kanë një rrezik: CampusCare ka shumë module, dhe ideja e re (kërkesat në kampus, muzeu, AI) mund ta shpërndajë historinë edhe më shumë. Propozimi im është që të gjitha t'i lidhim me **një mesazh të vetëm**:

> **Në UMIB, kur ke nevojë, shtyp një buton dhe dikush të përgjigjet: mentori kur je i stresuar, portieri kur kabineti është i mbyllur, fakulteti kur ke pyetje.**

Pse funksionon:

- **Silent Help** dhe **kërkesat në kampus** janë i njëjti model: kërkesë → dikush e merr → statusi → e masim sa shpejt u përgjigj. Kodi ekzistues (njoftimet, Socket.IO, statuset, analytics) e mbulon pjesën më të madhe.
- Juria e sheh **në sekonda**: skanojmë kodin QR te dera e K1 në skenë dhe telefoni i portierit bie. Kjo mbahet mend më shumë se një grafik stresi.
- E përfshin **stafin** (portieri, pastruesja, sekretaria, IT), jo vetëm studentët. UPSHIFT do ndikim në komunitet, dhe kjo e tregon.
- Numri i ndikimit është i thjeshtë dhe i vërtetë: **"koha mesatare deri te përgjigjja"** për të gjitha llojet e kërkesave.

**V6 (vendim për ekipin):** a e bëjmë këtë mesazhin e pitch-it? Rrjedha kryesore e V2 (stresi → ndihma brenda 24 orësh) mbetet. Kërkesat në kampus bëhen rrjedha e dytë, e shkurtër dhe vizuale.

## 2. Çka shtojmë

**P1** = para punëtorisë ose gjatë saj (deri 20 dhjetor) · **P2** = 3 muajt e inkubimit · **P3** = vizion për pitch-in.

### 2.1 Kërkesat në kampus: "Thirr për kabinetin" (P1, version i vogël)

Problemi: kabineti K1 është i mbyllur, s'dihet kush i ka çelësat, ose klasa nuk është pastruar, projektori nuk punon, ngrohja është e fikur. Sot studentët e asistentët vrapojnë nëpër korridore ose presin.

Si punon:

1. Në derën e çdo kabineti ngjitet një **kod QR** (p.sh. `campuscare…/k/K1`).
2. Studenti ose profesori e skanon dhe zgjedh me një prekje: **Hape kabinetin · Pastrim · Projektori/IT · Ngrohja/drita · Tjetër**.
3. Kërkesa i shkon në kohë reale **personit përgjegjës**: portierit (çelësat), pastrueses, IT-së.
4. Përgjegjësi shtyp **"Po vij"** dhe pastaj **"U krye"**. Studenti merr njoftim.
5. Admini sheh: sa kërkesa, në cilat kabinete, sa shpejt u kryen.

Si e bëjmë të thjeshtë për stafin (shumë nuk duan aplikacion të ri):

- **Pilot P1:** një **ekran i vetëm te portieri** (tablet ose laptop) me listën e kërkesave dhe dy butona të mëdhenj. Pa regjistrim për secilin punëtor.
- Rol i ri në backend: `staff`, me qasje **vetëm** te kërkesat e kampusit. Nuk sheh asgjë nga Silent Help apo stresi.
- Kërkesat për kabinetet **nuk** janë anonime (duhet me ditë kush pret te dera), por ruhet vetëm emri, pa të dhëna tjera.
- Kufi: një kërkesë e hapur për kabinet dhe lloj, kufizim i shpeshtësisë (rate limit), që të mos abuzohet.

Çka ekziston tashmë: njoftimet, Socket.IO, statuset (te Lost & Found dhe Silent Help), analytics, audit logs. **Lost & Found** kalon brenda këtij grupi "Kampusi".

**Para se me e ndërtu:** Anila dhe Greza pyesin portierin dhe pastrueset a do ta përdornin, dhe si punon sot (shih [09](09-hulumtimi-dhe-marketingu.md)). Pa "po" nga ta, e tregojmë vetëm si prototip.

### 2.2 AI: ku na ndihmon vërtet (P1–P2)

Studentët tashmë e përdorin AI-në. Pyetja nuk është "a kemi AI", por **ku AI-ja e shkurton kohën deri te ndihma pa rrezikuar privatësinë**.

| # | Ideja | Kujt i ndihmon | Prioriteti | Kujdes |
| --- | --- | --- | --- | --- |
| A1 | **AI Study Assistant në shqip** (ekziston, vetëm në anglisht): udhëzimet dhe përgjigjet në shqip | Studentët | P1 | Etiketa "AI mund të gabojë" |
| A2 | **"Pyet fakultetin"**: AI përgjigjet për rregulloret, afatet, orarin e provimeve, vetëm nga dokumentet zyrtare që i ngarkon admini, me link te burimi | Studentët, sekretaria (më pak pyetje të njëjta) | P2 | Kur nuk e di, thotë "nuk e di" dhe e dërgon te sekretaria |
| A3 | **Ndarja automatike e kërkesave**: Silent Help dhe kërkesat në kampus kategorizohen ("provim", "stres", "projektori") dhe shkojnë te personi i duhur | Mentorët, stafi | P2 | Për Silent Help: së pari me fjalë kyçe në shqip, pa e dërguar tekstin jashtë. AI e jashtme vetëm me pëlqim të qartë |
| A4 | **Draft përgjigjeje për mentorin**: AI propozon, mentori e redakton dhe e dërgon vetë | Mentorët (përgjigje më e shpejtë) | P2 | Asnjëherë dërgim automatik. Studenti flet gjithmonë me njeri |
| A5 | **Përmbledhje javore për adminin** në shqip, vetëm nga numra të agreguar | Fakulteti | P3 | Asnjë e dhënë individuale |
| A6 | **Detektimi i krizës në shqip** (Flutura, 3.4): fjalë kyçe në shqip te AI dhe te Silent Help | Studentët në rrezik | **P1** | Me teste; kontaktet e verifikuara |

Rregull për të gjitha: **të dhënat e mirëqenies (stresi, humori, Silent Help) nuk i dërgohen AI-së së jashtme pa pëlqimin e studentit.** Këtë e shkruajmë në ekranin e privatësisë. Kostoja e AI ka kufi mujor (shih buxhetin te [05](05-pitch-buxheti-qendrueshmeria.md)).

### 2.3 Muzeu virtual i kampusit (P3 vizion, P2 version i parë)

**Çka është kontinuum.biz:** galeria online e piktorit Harald Wicht, e ndërtuar nga **Genti**. Ka katalog me 84 vepra, një shikues imazhesh me zoom të thellë (IIIF) dhe faqe në gjermanisht dhe anglisht. Nuk është tur 3D apo VR. Pikërisht kjo na vlen: **Genti e di si bëhet një galeri online e bukur dhe e shpejtë**, dhe këtë përvojë e sjellim te CampusCare.

**Ideja:** "Muzeu i gjallë i departamentit". Një ekspozitë online që rritet çdo semestër, plus pika fizike në kampus.

| Salla | Çka ka | Nga vijnë të dhënat |
| --- | --- | --- |
| Projektet e studentëve | Projekte, postera, demo, ekipet, çmimet | Moduli **Hackathons & Events** (ekziston) + ngarkim nga studentët, me aprovim |
| Historia e departamentit | Foto, dokumente, profesorë, gjenerata | Arkiva e fakultetit, të skanuara, me shikuesin me zoom si te kontinuum.biz |
| Aftësitë e fakultetit | "Harta" e aftësive që kanë studentët (p.sh. sa njerëz dinë React, statistikë, dizajn) | **SkillMap**, vetëm numra të agreguar |
| Kampusi në numra | "Këtë semestër: X kërkesa ndihme u morën, mesatarisht brenda Y orësh", "Z kabinete u hapën pa pritje" | **Analytics**, vetëm të agreguar, grupe me min. 10 persona |
| Alumni | Ku punojnë ish-studentët, histori të shkurtra | Formular me pëlqim |

**Në kampus:**

- Kode QR në mure, pranë kabineteve dhe në hollin e fakultetit, që hapin "sallën" përkatëse në telefon.
- Opsionale (P3): një ekran në hollin që shfaq muzeun dhe "kampusin në numra" në kohë reale.

**Pse ia vlen:**

- Ditë të hapura dhe regjistrimi: maturantët shohin çka bëjnë studentët.
- Krenari dhe motivim për studentët, sepse puna e tyre shihet.
- Qëndrueshmëria: muzeu i jep fakultetit arsye me e mbajtë CampusCare gjallë pas grantit.

**Privatësia:** asnjë e dhënë mirëqenieje individuale në muze. Numrat vetëm të agreguar. Fotot dhe emrat vetëm me pëlqim.

**Për punëtorinë:** nuk e ndërtojmë. Bëjmë **një faqe mockup** dhe një slajd "vizioni pas grantit". Për ndërtimin: Genti (galeria/IIIF) + Flutura (integrimi).

### 2.4 Shtesa tjera që u shtojnë vlerë studentëve

| Ideja | Pse | Prioriteti |
| --- | --- | --- |
| **Njoftimet e fakultetit** (Announcements, V3 e ka P2) | Studentët i humbin njoftimet në Viber/Facebook | P2 |
| **Orari i mentorëve dhe rezervimi** | Silent Help bëhet takim i vërtetë | P2 |
| **Kalendari i provimeve + ExamStress** | Kujtesë e butë para afatit | P2 |
| **Grupe studimi nga SkillMap** | Kush di e ndihmon kë nuk di, në të njëjtën lëndë | P2 |
| **PWA** (instalim në telefon, njoftime) | Pa e kërku në App Store | P2 |
| **Shqip + gati për serbisht/turqisht** | Gjithëpërfshirja (UPSHIFT e vlerëson) | P1 shqip, P2 tjerat |

## 3. Çka heqim ose fshehim

Nuk fshijmë kod që punon. **Fshehim** atë që e turbullon historinë dhe **heqim** atë që e dëmton besimin.

| Çka | Veprimi | Pse |
| --- | --- | --- |
| Email-i personal i adminit dhe fjalëkalimi demo në repo | **Hiqe** (Tringa, në punë) | Repo publik |
| "Forgot password" që vetëm "pranon kërkesën" | **Zëvendëso** me "Kontakto adminin" derisa të kemi reset të vërtetë | Një funksion që s'bën asgjë e prish besimin |
| Regjistrimi i lirë si mentor | **U rregullua**: aprovim nga admini ([PR `tringa/mentor-approval`](https://github.com/fh-umib/CampusCare/pull/new/tringa/mentor-approval)) | Mentorët shohin të dhëna të ndjeshme |
| Mentorët shohin stresin/humorin individual të të gjithëve | **Kufizo** në statistika të agreguara, përveç me pëlqim | Privatësia |
| 9 module në menu njëra pas tjetrës | **Grupoji në 3:** **Ndihma** (Silent Help, chat, stresi, humori, AI) · **Kampusi** (kërkesat, Lost & Found, njoftimet) · **Komuniteti** (SkillMap, eventet, muzeu) | Studenti e kupton menjëherë ku me shku |
| Raportet PDF, grafiqet e AI analytics, auditi në demo | **Fshihi nga demo/pitch** (mbeten për adminin) | Juria s'ka kohë për to |
| Teksti i faqes kryesore në anglisht dhe "marketingu" i përgjithshëm | **Rishkruaje** në shqip me mesazhin e seksionit 1 | Flet për UMIB, jo për "university environments" |

## 4. Çka na fiton garën (renditur sipas peshës)

1. **Dëshmi nga njerëz të vërtetë:** numrat e anketës, citatet, dhe "po" nga portieri, mentori ose sekretaria ([09](09-hulumtimi-dhe-marketingu.md)).
2. **Demo live në skenë:** skanimi i QR-së te K1 dhe telefoni që bie; Silent Help në shqip.
3. **Besimi:** vetëm studentë UMIB, mentorë të aprovuar, privatësia e qartë, rruga e krizës, AI pa të dhëna të ndjeshme.
4. **Ndikim në komunitet, jo vetëm te studentët:** stafi, fakulteti, maturantët (muzeu).
5. **Pilot i qartë dhe i vogël:** një fakultet, një semestër, pronar i emëruar, matje e qartë (koha deri te përgjigjja).
6. **Shpërndarja:** plan marketingu nga Greza dhe Anila, që e kanë lëndë ([09](09-hulumtimi-dhe-marketingu.md)). Juria pyet gjithmonë "si do t'i gjeni përdoruesit?".

## 5. Kush çka bën (propozim, sipas roleve te [00](00-plani-i-ekipit.md))

| Puna | Kush | Kur |
| --- | --- | --- |
| Vendimi V6 dhe kjo listë | Të gjithë | E martë 15 |
| Hulumtimi me studentë dhe staf, plani i marketingut | **Greza + Anila** | Nga e marta 15 ([09](09-hulumtimi-dhe-marketingu.md)) |
| Backend për kërkesat në kampus: tabela, roli `staff`, API, rate limit | Tringa | 16–17 (vetëm nëse stafi thotë "po") |
| Ekrani i portierit, faqja e QR-së, grupimi i menysë në 3 | Genti | 17–19 |
| AI në shqip (A1) dhe kriza në shqip (A6) | Tringa (backend), Genti (UI) | 17–18 |
| Mockup i muzeut virtual (një faqe) | Genti | 19 |
| Integrimi, deploy, kodet QR për demo | Flutura | 18–19 |
| Pitch me mesazhin "Një buton, dikush përgjigjet" | Greza (me të gjithë) | 19–20 |

Nëse koha nuk mjafton, **renditja e prerjes** është: muzeu (vetëm slajd) → AI A2–A5 (vetëm slajd) → kërkesat në kampus (vetëm prototip pa staf real). Silent Help në shqip, kriza dhe besimi **nuk preken**.
