# 03 — Çka duhet shtuar për UPSHIFT

CampusCare teknikisht ka shumë module. Për UPSHIFT nuk na duhen module të reja të mëdha.
Na duhen gjërat që e bëjnë platformën **të përdorshme nga studentët e Mitrovicës** dhe **të sigurt për temat e ndjeshme**.

Renditja është sipas rëndësisë për jurinë.

## 1. Gjuha shqipe (më e rëndësishmja) 🔴

E gjithë ndërfaqja tani është **vetëm në anglisht** (p.sh. "Student support platform", "Go to dashboard").
Për një projekt komunitar në Kosovë kjo është dobësia më e dukshme.

- [ ] Shtoni `react-i18next` në `frontend` dhe nxirrni tekstet në `frontend/src/locales/sq.json` dhe `en.json`.
- [ ] Shqipja të jetë gjuha kryesore; anglishtja opsionale.
- [ ] **Para punëtorisë** përktheni të paktën rrugën e demos:
      Landing → Regjistrim/Login → Dashboard → Silent Help → MoodCampus → Profili.
- [ ] Pas punëtorisë: pjesa tjetër (19 faqe në `frontend/src/pages`).
- [ ] **Opsion i fortë për UPSHIFT:** gjuha serbe (`sr.json`). Kjo e hap platformën për studentët e komuniteteve joshumicë
      në Mitrovicë, që është prioritet i UPSHIFT. Ta diskutojmë si ekip para se ta premtojmë.

## 2. Kartela "Ndihmë urgjente" 🔴

Një platformë që flet për stres dhe mirëqenie **duhet** t'i tregojë studentit ku të shkojë kur është në rrezik.

- [ ] Buton/kartelë "Ke nevojë për ndihmë tani?" në çdo faqe të mirëqenies (MoodCampus, ExamStress, Silent Help).
- [ ] Përmbajtja: numri i emergjencave në Kosovë (**112**), shërbimi psikologjik i universitetit (nëse ekziston),
      dhe linja ndihme për shëndetin mendor në Kosovë.
      **Kujdes:** verifikoni çdo numër me burim zyrtar para se ta publikoni. Një numër i gabuar këtu është rrezik real.
- [ ] Kur një kërkesë anonime ose bisedë me AI përmban gjuhë krize (në shqip!), kjo kartelë shfaqet automatikisht (shih `02`, pika 5).
- [ ] Shkruani një **protokoll krize** njëfaqësh: kush njoftohet, sa shpejt, çka bën mentori. Juria do ta pyesë.

## 3. Pëlqimi dhe privatësia të dukshme në UI 🔴

- [ ] Gjatë regjistrimit: tekst i thjeshtë në shqip "Çka ruajmë, kush e sheh, si e fshin" + checkbox pëlqimi.
- [ ] Te MoodCampus/ExamStress: zgjedhje "Lejo mentorin tim të i shohë këto" (fikur si parazgjedhje).
- [ ] Butoni "Fshij të dhënat e mia" te Profili.
- [ ] Faqe e shkurtër "Privatësia" (në footer). E tregojmë në pitch si pikë të fortë.

## 4. Mentorë të verifikuar 🟠

- [ ] Aprovimi i mentorëve nga admini (shih `02`, pika 2).
- [ ] Badge "Mentor i verifikuar" dhe fusha e ekspertizës (p.sh. "Matematikë", "Programim", "Mirëqenie").
- [ ] Tre lloje mentorësh: **profesorë/asistentë**, **studentë të viteve të larta** (peer mentors), **staf i universitetit/psikolog**.
      Peer mentors janë ideja më e lehtë për t'u nisur dhe më e qëndrueshme.

## 5. Funksionim i mirë në telefon 🟠

Shumica e studentëve do ta hapin nga telefoni.

- [ ] Bëjeni PWA (manifest + service worker, `vite-plugin-pwa`), që të instalohet si aplikacion në telefon.
- [ ] Testoni rrugën e demos në një ekran 375px të gjerë.
- [ ] Njoftime push për përgjigjet e Silent Help (opsionale, pas punëtorisë).

## 6. Matja e ndikimit 🟠

UPSHIFT kërkon rezultate të matshme. Platforma ka tashmë analitikë; na duhet një pamje për ndikimin.

- [ ] Faqe "Ndikimi" për adminin: studentë aktivë, kërkesa të përgjigjura, koha mesatare e përgjigjes,
      trendi i stresit gjatë sezonit të provimeve. Vetëm numra agregatë.
- [ ] Pyetësor i shkurtër brenda aplikacionit pas çdo kërkese të përgjigjur: "A të ndihmoi? (1–5)".
- [ ] Eksport PDF i raportit mujor (moduli i raporteve ekziston tashmë, duhet përshtatur).

## 7. Ide që e lidhin projektin me komunitetin 🟢

- **Rruga e studentit të vitit të parë:** udhëzues "Java e parë në UMIB" (ku janë sallat, si regjistrohen provimet, kë ta pyesësh).
- **Studentët që udhëtojnë:** grupe studimi online sipas lëndës, për ata që s'mund të qëndrojnë pas mësimit.
- **Partneritete:** QZHK e UMIB (zyra që e organizon garën), Parlamenti Studentor, organizata lokale të rinisë.
- **Bursa dhe mundësi:** moduli "Opportunities" ekziston; mbusheni me mundësi reale për studentët e Kosovës.

## Çka NUK duhet bërë tani

- Mos shtoni module të reja të mëdha para punëtorisë. Juria preferon pak gjëra që punojnë mirë.
- Mos premtoni "terapi" ose "diagnozë". CampusCare **lidh** studentët me ndihmën, nuk e zëvendëson profesionistin.

## Ide të reja

-
