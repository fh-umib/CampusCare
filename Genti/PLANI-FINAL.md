# CampusCare: plani final për UPSHIFT dhe pilotin me UMIB

15 dhjetor 2026, Genti. **Propozim i plotë për ekipin. Vendosim bashkë, pika 16.**

Ky plan i bashkon të gjitha: kontrollin e kodit, planet e Tringës dhe të Fluturës, muzeun, grupin e Viber-it, ekipet për hackathone, SMU-në, StudentHub-in dhe AI-në. Idetë, vendimet dhe arsyet ruhen te [`idete/`](idete/README.md). Asgjë në kod nuk është ndryshuar ende.

Madhësia e punës: **S** = e vogël, **M** = mesatare, **L** = e madhe.

---

## 1. Ideja

> **Studentët e UMIB-së humbin afate sepse informacioni është i shpërndarë, dhe mbeten vetëm me problemet sepse kanë turp të pyesin. CampusCare është një vend i vetëm ku e gjejnë përgjigjen, ose e gjejnë njeriun që ua jep.**

Nuk ndërtojmë edhe dhjetë module. Çdo gjë hyn në **tri dyer**:

| Dera | Çka bën studenti | Çka zëvendëson |
|---|---|---|
| **GJEJ** | Njoftime, dokumente, sondazhe dhe asistenti që përgjigjet me burim | Lëvizjen pa fund nëpër Viber |
| **PYET** | Pyet studentët ose një mentor, me emër ose anonim | Heshtjen dhe turpin |
| **BASHKOHU** | Sfida, ekipe, ngjarje dhe arritjet e studentëve në hartën 3D | Discord-in për formimin e ekipeve |

**AI-ja i lidh të trija.** E gjen përgjigjen kur ekziston, dhe të çon te një njeri kur nuk ekziston.

---

## 2. Pse mund të fitojmë

| Çka kërkon UPSHIFT | Çka kemi ne |
|---|---|
| Problem i vërtetë, i thellë dhe i gjerë | Dy grupe në Viber, me 90 dhe 524 anëtarë, ku njoftimet humbin |
| Grupet me më pak mundësi | Vajzat, studentët nga fshatrat dhe viti i parë e kanë më vështirë të pyesin |
| Dëgjimi i përdoruesve | Anketa, provat me studentë dhe ndryshimet që i bëjmë pas tyre |
| Zgjidhje që funksionon | Aplikacion i ndërtuar, jo vetëm ide në letër |
| Vazhdimësi pas grantit | Kosto e vogël dhe një pilot i qartë me UMIB-në |

**Numri që do ta bindë jurinë.** Marrim 5 studentë dhe u themi: "Gjeje njoftimin e fundit për provimin X." E matim kohën në Viber, pastaj në CampusCare. Ky është numri ynë, jo i shpikur.

**A ekziston diçka e tillë?** Secila pjesë po, të gjitha bashkë nuk i gjetëm.

- **Jashtë:** Studo dhe UniNow (lajmet dhe orari), TalkCampus (mbështetje anonime), Concept3D (harta 3D).
- **Në Kosovë:** më i afërti është një chatbot për studentët, temë diplome në Prizren. Nuk pamë që është në përdorim.
- **Në pitch nuk themi "nuk ekziston asgjë e tillë".** Themi: "Jashtë, këto janë aplikacione të ndara. Ne i bashkojmë në shqip dhe fillojmë nga UMIB-ja."

Lista e plotë me linqe: [`idete/te-ngjashmet.md`](idete/te-ngjashmet.md).

**Rreziku më i madh:** të tregojmë gjithçka. Në skenë tregojmë **një histori**, jo listën e funksioneve.

---

## 3. Para se të fillojmë

1. **Problemi që e dërguam në aplikim** janë njoftimet e shpërndara. Pitch-i niset nga ky tekst:

   > Në fakultet njoftimet për ligjërata, orare, afate dhe ndryshime shpërndahen nëpër grupe në Viber, Classroom dhe faqe të ndryshme, dhe asnjëri nuk i ka të gjitha. Shumë studentë i humbasin afatet ose mësojnë vonë për një ligjëratë të anuluar, vetëm sepse nuk e kanë parë mesazhin në kohë.

   **Kë prek:** studentët e vitit të parë, ata që punojnë ose udhëtojnë nga fshatrat, dhe profesorët që i përsërisin të njëjtat njoftime.

   Prandaj **GJEJ** prin në pitch. Ndihma anonime dhe harta vijnë pas saj.
2. **Kodi ekzistues:** i pyesim organizatorët ditën e parë a lejohet, dhe e tregojmë hapur çka ishte gati dhe çka bëmë në punëtori.

---

## 4. Dera 1: GJEJ

### 4.1 Problemi

Në Viber, për të gjetur një dokument ose njoftim duhet të ngjitesh lart nëpër qindra mesazhe. Ndryshimi i një ore vjen si mesazh i ri, ndërsa i vjetri mbetet aty dhe duket ende i saktë.

### 4.2 Njoftimet

- Çdo njoftim ka: lëndën, datën, orën, sallën, afatin dhe kush e postoi.
- Statusi shihet menjëherë: **Aktiv**, **NDRYSHOI**, **U anulua**, **Skadoi**.
- Kur ndryshon diçka, përditësohet **i njëjti** njoftim. Shihet edhe çka ishte para.
- Studenti zgjedh lëndët e veta dhe sheh vetëm ato që i duhen.
- Postojnë vetëm përfaqësuesit, profesorët dhe stafi.
- Butoni **"Ndaje në Viber"**: shkruhet një herë këtu, linku shkon në grup.

### 4.3 Dokumentet

| Rregulli | Pse |
|---|---|
| Ndahen sipas **lëndës → vitit → llojit** (provim i kaluar, ushtrim, shënim, formular) | Gjenden pa kërkuar nëpër biseda |
| Kërkim edhe **brenda** tekstit të fotove | Sot provimet janë foto që nuk kërkohen dot |
| Versioni i ri e zëvendëson të vjetrin | Nuk ka "cili është i fundit?" |
| "Ruaje" për dokumentet e mia | Gati para provimit |
| Çdo dokument shikohet para se të dalë | Vetëm provime që kanë kaluar, pa emra dhe pa nota |

**Kurrë** nuk lejohet diçka nga një provim që ende nuk është mbajtur. Pa këtë rregull UMIB-ja nuk e pranon pilotin.

### 4.4 Sondazhet

Sondazhi ka afat. Kur mbyllet, rezultati ruhet te njoftimi: "U vendos: ora 13:00." Nuk humbet dhe nuk përsëritet.

---

## 5. Asistenti: "Pyet CampusCare"

Idenë e patën si Tringa ("Pyet fakultetin"), ashtu edhe Genti, dhe këtu janë bashkuar. Studenti pyet me fjalët e veta, në shqip. Asistenti përgjigjet **vetëm nga burimet tona të verifikuara** dhe e tregon burimin.

### 5.1 Si duket

> **Studenti:** Kur paraqiten provimet e janarit?
>
> **Asistenti:** Nga **19 deri më 30 janar 2027**. Provimet mbahen nga 2 deri më 27 shkurt. Në SMU: **Lëndët → Paraqit provimet**.
> *Burimi: Kalendari akademik 2026/2027, umib.net, versioni i 14 dhjetorit.*

> **Studenti:** A do ta shtyjë profesori kolokviumin?
>
> **Asistenti:** Nuk kam njoftim për këtë. **[Pyet studentët]** **[Pyet anonimisht]**

### 5.2 Nga e merr përgjigjen

| Burimi | Shembull |
|---|---|
| Njoftimet tona | "Kur është sesioni informues?" |
| Faqja e UMIB-së | Kalendari akademik, orari i mësimit, orari i provimeve |
| Udhëzuesit tanë për SMU-në | "Ku e gjej vërtetimin?" |
| Pyetjet që kanë marrë përgjigje të mirë | Nuk pyetet e njëjta gjë dhjetë herë |

### 5.3 SMU-ja

SMU-ja ka 10 menu dhe dyzet e ca faqe. Ekziston udhëzuesi zyrtar dhe video manualet, por pak studentë i dinë. Asistenti e tregon rrugën:

| Pyetja | Rruga në SMU |
|---|---|
| Ku i paraqes provimet? | Lëndët → Paraqit provimet |
| Ku e shoh transkriptën? | Lëndët → Transkripta e notave |
| Ku e marr vërtetimin? | Shkarko → Vërtetimi ONLINE |
| Ku janë materialet e profesorit? | Shkarko → Shkarko materialet mësimore |
| Ku është syllabusi? | Shkarko → Syllabusi |
| Ku aplikoj për bursë? | Njoftimet/Tjera → Apliko për bursë |
| Ku është orari i provimeve? | Orari → Orari i provimeve |

**Kufiri ynë:** asistenti e mëson **rrugën**, jo të dhënat e studentit. Nuk kërkojmë kurrë fjalëkalimin e SMU-së dhe nuk lexojmë nota, pagesa apo dosje. Lidhja e drejtpërdrejtë bëhet vetëm nëse UMIB-ja e kërkon dhe e lejon.

### 5.4 Si punon (RAG, me fjalë të thjeshta)

1. Një njeri e aprovon çdo burim: teksti, linku, data dhe deri kur vlen.
2. Kur vjen pyetja, sistemi i gjen pjesët më të afërta.
3. AI-ja shkruan përgjigjen **vetëm** nga ato pjesë.
4. Datat dhe sallat merren nga të dhënat tona, nuk i shkruan AI-ja nga mendja.
5. Nuk ka burim? Atëherë thotë "nuk e di" dhe të çon te një njeri.

**Për pitch:** rreth 30 fakte të verifikuara mjaftojnë, dhe i japim të gjitha bashkë me pyetjen. Kërkimi i plotë (RAG) vjen në pilot, kur dokumentet shtohen.

**Pse duhet njeriu:** edhe kalendari zyrtar u ripublikua më 14 dhjetor me vite të korrigjuara. AI-ja nuk e di vetë cili version është i sakti.

### 5.5 Anonim ose me emër

- Asistenti përdoret **pa llogari**. Nuk ruajmë kush pyeti.
- Teksti i pyetjes shkon te një shërbim i jashtëm AI, prandaj shkruan qartë: "Mos shkruaj të dhëna personale."
- Pyetjet pa përgjigje numërohen pa emra. Kështu e dimë çka po kërkojnë studentët dhe çka mungon.

### 5.6 Prova para se ta tregojmë

20 pyetje të vërteta për pitch, 50 për pilot. Kalon vetëm nëse **asnjë datë nuk është e shpikur** dhe të paktën 9 nga 10 përgjigje janë të sakta.

---

## 6. Dera 2: PYET

| Ku | Kush përgjigjet | Emri |
|---|---|---|
| **Pyet studentët** | Të gjithë, sipas lëndës. Përgjigja më e mirë del lart | Me emër ose anonim |
| **Pyet një mentor** | Një mentor i aprovuar, në bisedë private | Anonim që në fillim |

**Rrjedha e stresit:** niveli 4 ose 5 → "Do të flasësh me dikë? Mund të mbetesh anonim." → biseda me mentorin → "A u ndihmove?"

- **Çka premtojmë:** studentët, mentorët dhe administratorët nuk e shohin emrin. Sistemi e ruan lidhjen për ta kthyer përgjigjen. Këtë e themi vetëm pasi të mbyllen punët B1 dhe B2.
- **Kartela "Të duhet ndihmë tani?"** shihet gjithmonë, me kontakte të konfirmuara. CampusCare nuk është shërbim emergjence.
- **Moderimi:** 2–3 moderatorë, butoni "Raporto", pa fyerje dhe pa emra njerëzish.

---

## 7. Dera 3: BASHKOHU

### 7.1 Ekipet për sfida dhe hackathone

Kjo e zëvendëson kanalin në Discord. **Pjesa më e madhe është e gatshme në kod:** ngjarjet, ekipet, kërkesat, aftësitë dhe biseda e ekipit.

| Hapi | Çka ndodh | Gati? |
|---|---|---|
| 1 | Del sfida, me afatin dhe linkun zyrtar | Po |
| 2 | Studenti shtyp **"Kam aplikuar"** | E re |
| 3 | Zgjedh: "kam ekip" ose "më gjeni ekip", aftësitë dhe kohën e lirë | Pjesërisht |
| 4 | Hyn në **listën e pritjes** | E re |
| 5 | Organizatori i ndan në ekipe, me sugjerime sipas aftësive | E re |
| 6 | **Studenti e pranon ose e refuzon** ekipin | E re |
| 7 | Hapet biseda private e ekipit | Po |

- **Organizatorët:** Genti, Flutura dhe studentë që i zgjedh ekipi. Roli vlen për një sfidë, jo për gjithë aplikacionin.
- Listën e pritjes e shohin vetëm organizatorët.
- Sugjerimi balancon aftësitë dhe përzien vitet. **Vendos njeriu**, dhe askush nuk merr pikë apo renditje.
- Thirrjet me zë mbeten në Discord ose Meet. Ne zëvendësojmë organizimin.

### 7.2 Arritjet dhe harta 3D

**Rrethi që e bën CampusCare të gjallë:**

> Sfida → ekipi → projekti → **arritja shfaqet në hartë** → studenti i ri e sheh dhe thotë "edhe unë mundem" → sfida tjetër

**Rruga e vizitorit:** kampusi nga lart → prek FIMK-në → kamera zbret te hyrja → zgjedh departamentin → kalon derën → hapet faqja normale dhe e shpejtë me arritjet, projektet dhe zërat e studentëve.

| Hapi | Çka | Kur |
|---|---|---|
| **M0** | Prototipi i Fluturës është live te [`/muzeu`](https://campuscare-platform.vercel.app/muzeu), me kampusin si vizatim. Propozimi i Gentit: vizatimin e zëvendëson **kampusi në 3D**, me FIMK-në të klikueshme. Nëse s'është gati deri të shtunën në mbrëmje, mbetet vizatimi | Pitch 🗳️ M4 |
| **M1** | Faqja e departamentit me 15–20 arritje të aprovuara | Pilot |
| **M2** | Krejt kampusi në 3D me hollësi. Modeli ynë në Blender, falas, pa Google. Hollësitë: [`3d-sources/`](3d-sources/README.md) | Pilot |
| **M3** | "Dërgo arritjen tënde", me aprovim | Pilot |
| **M4** | Ngjarjet e ditës mbi ndërtesa: "Çka ka sot në FIMK?" | Më vonë |

**Rregullat:** askush nuk publikohet pa pëlqim, "Hiqe këtë" është në çdo faqe, pa renditje, dhe asgjë nga stresi apo bisedat private nuk kalon këtu. Çdo gjë punon edhe pa 3D.

---

## 8. Ku e përdorim AI-në, dhe ku jo

Kjo mund të na dallojë nga të tjerët. Shumë ekipe do të thonë "kemi AI". Ne tregojmë **pse pikërisht këtu**.

> **Rregulli ynë: AI-ja gjen dhe përgatit. Njeriu vendos dhe kujdeset.**

### Po

| ID | Ku | Çka fiton studenti | Kush e kontrollon | Kur |
|---|---|---|---|---|
| **A1** | Asistenti me burime | Përgjigje për sekonda, edhe natën | Burimet i aprovon njeriu | Pitch |
| **A2** | **Email ose foto → njoftim i rregullt.** AI-ja e nxjerr lëndën, datën, sallën dhe afatin | Njoftimi del i plotë dhe i kërkueshëm | Përfaqësuesi e kontrollon para se ta publikojë | Pitch |
| **A3** | Leximi i dokumenteve të fotografuara dhe propozimi i lëndës e vitit | Provimet e vjetra gjenden me kërkim | Moderatori | Pilot |
| **A4** | "Kjo është pyetur më parë" | Përgjigje pa pritur | Studenti zgjedh | Pilot |
| **A5** | Përmbledhja "Çka ndryshoi këtë javë", sipas lëndëve të tua | Asgjë nuk humbet | Vetëm nga njoftimet e aprovuara | Pilot |
| **A6** | Drafte të përkthimit në serbisht, turqisht dhe anglisht | Më shumë komunitete | Një njeri që e di gjuhën | Pilot |

### Jo

| Ku | Pse |
|---|---|
| Bisedat me mentorin | Aty duhet njeri. AI-ja nuk i lexon |
| Stresi dhe humori | Pa diagnoza dhe pa parashikime |
| Krizat | Shfaqen menjëherë kontaktet, jo një bisedë me AI |
| Ndarja përfundimtare e ekipeve | Sugjeron, por vendos organizatori dhe pranon studenti |
| Notat dhe renditja e studentëve | Kurrë |
| Publikimi pa kontroll | Asgjë nuk del vetë |

**Lidhja me UNICEF-in.** Udhëzimet e tyre për AI-në dhe fëmijët (versioni 3.0, dhjetor 2025) kërkojnë, ndër të tjera, siguri, mbrojtje të të dhënave, drejtësi, transparencë dhe përfshirje. Ne u përgjigjememi me: burim në çdo përgjigje, "nuk e di" kur nuk e di, pa llogari, pa të dhëna private dhe me njeri në fund.

**Sa kushton.** Me modelin që është tashmë në kod, një pyetje me rreth 5,000 tokenë (copa teksti) kushton afërsisht gjysmë centi (dollarë). **1,000 pyetje janë rreth 5 dollarë.** Vëmë kufi ditor dhe kufi mujor.

---

## 9. Një sistem për studentin: SMU, StudentHub dhe CampusCare

> **SMU-ja di kush je. StudentHub-i di çka ke në mësim. CampusCare të ndihmon ta gjesh, të pyesësh dhe të bashkohesh.**

StudentHub-i i Ass. Agonit e ka tashmë orarin, detyrat, provimet, prezencën dhe temën e diplomës. **Nuk i ndërtojmë përsëri. I lidhim.**

| Niveli | Çka | Leja | Kur |
|---|---|---|---|
| **0** | Linqe dhe udhëzues: "Ku e gjej këtë?" | Asnjë | Pitch |
| **1** | Hyrja me llogarinë e universitetit | UMIB-ja | Pilot |
| **2** | **"Dita ime"**: orari dhe afatet nga StudentHub-i, vetëm për lexim, me pëlqimin e studentit | Ass. Agoni | Pilot |
| **3** | Njoftimi shkruhet një herë dhe del në të dy vendet | Ass. Agoni | Pilot |
| **4** | Lidhja me SMU-në | UMIB-ja dhe kompania që e mirëmban | Vetëm nëse e kërkon UMIB-ja |

- **Hapi i parë është një bisedë, jo kod.** E pyesim Ass. Agonin a do të na këshillonte dhe çka planifikon vetë. Si partner na e shton besimin te fakulteti.
- Stresi, pyetjet anonime dhe bisedat **nuk kalojnë kurrë** te sistemet tjera.
- Te StudentHub-i "mentor" është profesori i temës. Që të mos ngatërrohet, ne i gjejmë një emër tjetër, p.sh. "shok mbështetës".

**Universitete të tjera.** UMIB-ja është e para. Nga fillimi e ruajmë universitetin te cilësimet dhe te çdo e dhënë, që e njëjta gjë të hapet edhe diku tjetër. Asgjë më shumë tani. Në pitch është një fjali: "Fillojmë këtu. E njëjta gjë mund të punojë edhe në universitete të tjera."

Hollësitë dhe pyetjet për Ass. Agonin: [`idete/sistemet.md`](idete/sistemet.md).

---

## 10. Çka rregullojmë në kodin e sotëm

| Çka gjetëm | Pse ka rëndësi |
|---|---|
| Faqja zbardhet në Chrome-in e ri kur dërgon mesazh | Mund të ndodhë para jurisë |
| Anonimiteti mbahet në bisedë, por jo ende kudo rreth saj | Është premtimi ynë kryesor |
| Mentori e merr kërkesën vetëm duke hapur faqen | Studentit i thuhet gabimisht se ndihma filloi |
| Kërkesa mbetet "e hapur" edhe pas përgjigjes | Studenti mendon se askush nuk u përgjigj |
| "24/7 support" dhe numra të shpikur | Nuk është e vërtetë |
| Gjithçka në anglisht, faqe shumë të gjata | Studentët tanë flasin shqip dhe përdorin telefonin |

**Pamja e re:** e qetë, letër e çelët, shkrim i errët, **një** e gjelbër dhe foto të vërteta nga kampusi. Tri dyert janë menuja: *Gjej · Pyet · Bashkohu*.

---

## 11. Faza 1: deri të dielën, 20 dhjetor

Kush e bën secilën punë është ende në diskutim (pika 15).

### A. E detyrueshme, në këtë renditje

| ID | Çka | Madhësia |
|---|---|---|
| **F1** | Rregullojmë zbardhjen e faqes | S |
| **B5** | Përgatisim llogari të reja për demon dhe e pastrojmë konfigurimin e administratorit | S |
| **B1, B2** | E forcojmë anonimitetin dhe e provojmë me tri llogari | S, S |
| **B3, F4** | Një status i vetëm dhe një vend për përgjigje | S, S |
| **F6** | Heqim çdo gjë që nuk është e vërtetë | S |
| **N1** | Faqja **Njoftime**: lista, kërkimi, "NDRYSHOI" | M |
| **A1** | **Asistenti** me rreth 30 fakte, burim dhe "nuk e di" | M |
| **K1** | Mbledhja dhe kontrolli i 30 fakteve dhe 7 udhëzuesve për SMU-në | M |

### B. Shumë e dëshirueshme

| ID | Çka | Madhësia |
|---|---|---|
| **A2** | Email → njoftim | M |
| **B7, F2** | Pas stresit të lartë: "Do të flasësh me dikë?" | S, S |
| **F7** | Shqip në rrugën e demos | M |
| **M0** | Kampusi në 3D te muzeu, në vend të vizatimit (🗳️ M4) | M |
| **B4** | Aprovimi i mentorëve (PR-ja e Tringës) | S |

### C. Vetëm si vizatim në pitch

"Kam aplikuar" dhe ndarja e ekipeve, biblioteka e dokumenteve.

**Nëse nuk mjafton koha, shkurtojmë kështu:** M0 mbetet vizatim → A2 bëhet vizatim → F7 vetëm në ekranet e demos. **Lista A nuk shkurtohet.**

### D. Pa kod, po aq e rëndësishme

- Anketa me 30+ përgjigje, edhe nga shkollat e mesme. Pyetje e re: "Sa herë ke humbur një njoftim këtë semestër?"
- Matja "Viber kundrejt CampusCare" me 5 studentë.
- Pitch-i dhe një video rezervë.
- Biseda me Ass. Agonin për StudentHub-in.
- Prova në telefonat tanë: shënojmë çka na ngatërron.

---

## 12. Demo: tri minuta, një histori

*Arta, viti i parë, udhëton çdo ditë nga fshati.*

| Koha | Çka tregojmë | Çka themi |
|---|---|---|
| 0:00 | Telefoni me qindra mesazhe në grup | "Arta e humbi ndryshimin e orës. Jo se nuk u lajmërua, por se nuk e gjeti." |
| 0:25 | Numrat tanë nga anketa dhe matja | "X nga Y studentë kanë humbur një njoftim." |
| 0:45 | Pyet asistentin, merr datën dhe **burimin** | "Dhjetë sekonda, në shqip, pa llogari." |
| 1:10 | Përfaqësuesja ngjit një email, del njoftimi gati | "AI-ja e përgatit. Njeriu e kontrollon." |
| 1:35 | Asistenti thotë **"nuk e di"** → Arta pyet anonimisht → mentori përgjigjet | "Kur AI-ja nuk e di, nuk shpik. Të çon te një njeri." |
| 2:10 | Harta: kampusi nga lart → FIMK → një arritje e studentëve | "Dhe këtu sheh çka kanë bërë studentët si ti." |
| 2:30 | Piloti, buxheti, kërkesa | "Një departament, një semestër, 1,000 €." |

**Momenti që mbahet mend është "nuk e di".** Të gjithë tregojnë AI që di gjithçka. Ne tregojmë AI që e di kur duhet njeriu.

**Rezerva:** video e regjistruar dhe përgjigje të ruajtura, nëse bie interneti.

---

## 13. Faza 2: piloti me UMIB

**Propozimi:** Shkenca Kompjuterike dhe Inxhinieri, një semestër, 5 mentorë, 2–3 moderatorë, 1 koordinator.

| Hapi | Çka hapet | Vazhdojmë kur |
|---|---|---|
| **P0. Marrëveshja** | Takim me fakultetin | UMIB-ja cakton një person përgjegjës, me shkrim |
| **P1. GJEJ** | Njoftimet, dokumentet, sondazhet, asistenti, njoftimi në telefon | Përfaqësuesit postojnë çdo njoftim këtu |
| **P2. PYET** | Pyetjet dhe mentorët, së pari me 15–20 vullnetarë | Dikush jashtë ekipit e provon anonimitetin |
| **P3. BASHKOHU** | Lista e pritjes, ekipet, arritjet, harta 3D | Kemi 15+ arritje të aprovuara |
| **P4. Raporti** | Numrat dhe çka mësuam | UMIB-ja vendos për fakultetet tjera |

Fillojmë me **GJEJ** sepse i duhet secilit student çdo ditë dhe ka më pak rrezik. Kur studentët vijnë vetë, dy dyert tjera kanë kuptim.

**Duhet para pilotit:** hyrja me llogarinë e universitetit, pëlqimi dhe "fshije llogarinë time", server i ndarë që nuk fle, kopje rezervë e provuar, kërkesat pa përgjigje kalojnë te koordinatori.

**Pa njoftim në telefon askush nuk e lë Viber-in.** Kjo është puna e parë teknike e pilotit.

### Çka i kërkojmë UMIB-së

1. Një person përgjegjës dhe një koordinator.
2. 5 mentorë dhe kush poston njoftime zyrtare.
3. Domenin e email-it të studentëve.
4. Leje për kalendarin, oraret, lajmet, fotot dhe udhëzuesin e SMU-së.
5. Cilat provime të kaluara lejohen te Dokumentet.
6. Kontaktin zyrtar për studentët në krizë dhe personin për mbrojtjen e të dhënave.

### Çka matim (synime, jo rezultate)

| Numri | Synimi |
|---|---|
| Koha për ta gjetur një njoftim | Nën 15 sekonda |
| Njoftime të hapura brenda 24 orësh | Mbi 70% e studentëve aktivë |
| Përgjigje të sakta të asistentit | Mbi 90%, asnjë datë e shpikur |
| Kërkesa te mentori me përgjigje brenda 24 orësh | Mbi 80% |
| Studentë pa ekip që gjejnë ekip | Mbi 70% |
| Arritje në hartë | 20+ |

### Kur ndalemi

I ndalim kërkesat e reja po atë ditë nëse zbulohet identiteti i një studenti, nëse një rast i rëndë trajtohet keq, ose nëse mbesin më pak se 2 mentorë. Asistentin e ndalim nëse jep datë të gabuar, derisa ta gjejmë arsyen.

---

## 14. Buxheti: 1,000 €

Në grupin e drejtimit u njoftua se zgjidhen **tri projekte me nga 1,000 €**. E konfirmojmë me organizatorët.

| Çka | € |
|---|---|
| Serveri dhe databaza që nuk flenë | 250 |
| Provat dhe punëtoritë me studentë | 170 |
| Foto, zë dhe kontroll i përkthimeve | 150 |
| Kodet QR dhe shtypi | 120 |
| Harta 3D (modeli ynë është falas, shuma mbetet e lirë) | 100 |
| AI-ja, me kufi mujor | 60 |
| Rezervë | 150 |
| **Gjithsej** | **1,000** |

Shumat janë vlerësime. Nuk blejmë laptopë, syze VR apo reklama.

---

## 15. Rolet

**Ndarja e roleve dhe e detyrave është ende në diskutim.** E vendosim bashkë, të pestë.

**Propozimi i Gentit, 16 dhjetor:**

| Kush | Çka |
|---|---|
| Genti dhe Flutura | Muzeu: Genti e ndërton kampusin në 3D, Flutura e vendos te faqja e muzeut |
| Tringa dhe Anila | CampusCare: gabimet, privatësia, njoftimet, asistenti |
| Greza | Puna pa kod: anketa, intervistat, testimi në telefon, video rezervë |
| Flutura, me ndihmën e Gentit | Review dhe merge. Askush nuk e bën merge PR-në e vet pa review |

Për kodin vlen një rregull që tani: çdo punë në degë të vet, me PR të vogël. Askush nuk shkruan drejt në `main`.

---

## 16. Votojmë

| # | Vendimi | Propozimi im | Flutura | Tringa | Anila | Greza |
|---|---|---|---|---|---|---|
| 1 | Fjalia e pitch-it, mbi problemin që e dërguam | Pika 1 | | | | |
| 2 | Tri dyert: Gjej, Pyet, Bashkohu | Po | | | | |
| 3 | Çka prin në pitch | Asistenti me burime dhe "nuk e di" | | | | |
| 4 | Ku nuk e përdorim AI-në | Lista te pika 8 | | | | |
| 5 | Viber-i | Marrim njoftimet, dokumentet dhe pyetjet. Biseda e lirë mbetet atje | | | | |
| 6 | Kush i ndan ekipet | Organizatorët për secilën sfidë, studenti pranon | | | | |
| 7 | Muzeu | Faqe publike e ndarë, i njëjti projekt | | | | |
| 8 | A i lexon administratori kërkesat private? | Jo | | | | |
| 9 | Rolet | Propozimi te pika 15 | | | | |
| 10 | SMU dhe StudentHub | I lidhim, nuk i zëvendësojmë | | | | |
| 11 | Emri në vend të "mentor" | "Shok mbështetës" ose tjetër | | | | |

---

## 17. Çka nuk e dimë ende

- A pranohemi, dhe si vlerësohet pitch-i.
- A lejohet kodi që ekzistonte para punëtorisë.
- Kush e hap llogarinë për AI-në. Sot asistenti në aplikacion nuk është i lidhur.
- Sa mirë përgjigjet modeli në shqipen e përditshme. E provojmë me 20 pyetje.
- Si punon modeli ynë 3D në një telefon të zakonshëm.
- A na lejon UMIB-ja ta përdorim tekstin e udhëzuesit të SMU-së. Deri atëherë shkruajmë tonët dhe vendosim linkun.
- A na lejon Ass. Agoni ta lidhim StudentHub-in, dhe a është për krejt UMIB-në.
- Çka kërkon ligji për të dhënat e studentëve. Duhet dikush i kualifikuar.

---

## Burimet

- UPSHIFT në Kosovë: https://www.unicef.org/kosovoprogramme/upshift
- UNICEF, AI-ja dhe fëmijët, versioni 3.0: https://www.unicef.org/innocenti/reports/policy-guidance-ai-children
- Kalendari akademik 2026/2027: https://umib.net/wp-content/uploads/2026/12/KALENDARI-2026-2027.pdf
- Çmimet e AI-së: https://developers.openai.com/api/docs/pricing
- Sistemet e ngjashme: [`idete/te-ngjashmet.md`](idete/te-ngjashmet.md)
- Planet e ekipit: PR #2, #4, #5 dhe #6; `MUSEUM-PLAN.md` në këtë dosje
