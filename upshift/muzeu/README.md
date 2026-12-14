# Muzeu Virtual i Departamentit, brenda CampusCare

Folderi i plotë për idenë e **Muzeut Virtual**: një pjesë e re e CampusCare, publike për këdo, që e tregon punën, njerëzit dhe historinë e departamentit tonë. Të dhënat vijnë nga CampusCare, por vetëm ato që lejohen: projektet me pëlqim dhe numra të përgjithshëm.

Përgatitur nga Tringa (me asistent AI), 14 dhjetor 2026. **Propozim për ekipin**, jo vendim. Përmbledhja e shkurtër dhe buxheti janë te [`../10-muzeu-virtual.md`](../10-muzeu-virtual.md).

> **Për t'u plotësuar:** emri zyrtar i departamentit. Në mockup shkruan "Muzeu Virtual i Departamentit". Të gjitha projektet, emrat dhe numrat në imazhe janë **shembuj**.

## Dokumentet

| Skedari | Çka ka |
| --- | --- |
| [`01-hulumtimi.md`](01-hulumtimi.md) | Si e bëjnë universitetet e tjera, çka mësojmë prej tyre, cilat mjete përdoren, burimet |
| [`02-dizajni-teknik.md`](02-dizajni-teknik.md) | Si ndërtohet brenda CampusCare: të dhënat, tabelat, API, faqet, privatësia, siguria, testet |
| [`03-financimi.md`](03-financimi.md) | Kush mund të na financojë (i hulumtuar), çka i kërkon secili, paketat e sponsorëve, kalendari i aplikimeve |
| [`04-realizimi.md`](04-realizimi.md) | Hap pas hapi: mbledhja e përmbajtjes, fotografimi 360°, pëlqimet (me tekste gati), kodet QR, hapja, mirëmbajtja |
| [`mockups/`](mockups/) | Burimi HTML i imazheve (hapen në çdo shfletues) |
| [`imazhe/`](imazhe/) | Imazhet e dizajnit |

## Si do të duket

### 1. Hyrja e muzeut (publike, pa login)
Kushdo e hap: studentët, maturantët, prindërit, diaspora. Sallat, ekspozita e semestrit dhe numrat kryesorë.

![Hyrja e muzeut](imazhe/01-hyrja.png)

### 2. Salla "Projektet e studentëve"
Projektet vijnë nga moduli **Hackathons & Events** i CampusCare ose dërgohen nga studentët. Filtra sipas vitit, llojit, teknologjisë dhe ndikimit.

![Salla e projekteve](imazhe/02-salla-projektet.png)

### 3. Faqja e një eksponati
Posteri me **zoom të thellë** (si te galeritë e muzeve të mëdha), video, model 3D, ekipi (vetëm me pëlqim), licenca dhe kodi QR në kampus.

![Eksponati](imazhe/03-eksponati.png)

### 4. Ecja virtuale 360° nëpër fakultet
Foto 360° të hollit, kabineteve dhe laboratorëve, me pika të klikueshme që lidhen me projektet që u bënë aty.

![Ecja 360](imazhe/04-ecja-360.png)

### 5. "Kampusi në numra"
Numra të përgjithshëm nga CampusCare (SkillMap, Silent Help, kërkesat në kampus). Grupet me më pak se 10 persona nuk shfaqen fare.

![Kampusi në numra](imazhe/05-kampusi-ne-numra.png)

### 6. Në celular, pas skanimit të QR-së te dera
I njëjti kod QR hap sallën e asaj hapësire dhe butonin "Thirr portierin" (plani 08).

![Celulari pas QR](imazhe/06-celulari-qr.png)

### 7. Ekrani në hollin e fakultetit
Modaliteti kiosk: eksponati i ditës, numrat e kampusit dhe kodi QR. Punon edhe kur bie interneti.

![Ekrani në holl](imazhe/07-ekrani-ne-holl.png)

### 8. Brenda CampusCare: studenti e dërgon projektin
Në 5 hapa, me pëlqim të veçantë për secilin anëtar të ekipit.

![Dërgo projektin](imazhe/08-dergo-projektin.png)

### 9. Paneli i kuratorit
Asgjë nuk publikohet pa shqyrtim. Lista e kontrollit para publikimit dhe raportimet me afat 48 orë.

![Paneli i kuratorit](imazhe/09-paneli-i-kuratorit.png)

### 10. Arkitektura: çka kalon nga CampusCare te muzeu dhe çka jo

![Arkitektura](imazhe/10-arkitektura.png)

## Vendimet që i duhen ekipit

| # | Vendimi | Propozimi |
| --- | --- | --- |
| V7 | A e pranojmë muzeun si fazën e dytë të projektit? | Po, me mockup për UPSHIFT dhe ndërtim pas punëtorisë |
| M1 | Emri i muzeut dhe i departamentit | Anila dhe Greza propozojnë 3 emra, ekipi voton |
| M2 | Kush është lead i muzeut | Genti (përvoja me galeri online) |
| M3 | Kush nga fakulteti bëhet kurator akademik | Ta pyesim shefin e departamentit këtë javë |
| M4 | Cilin financues e synojmë të parin | Fakulteti + Komuna + 2 sponsorë ([03](03-financimi.md)) |

## Si i rifreskojmë imazhet

Imazhet krijohen nga skedarët HTML te `mockups/`. Pas ndryshimit të një HTML-je, hapeni në shfletues ose bëni screenshot me Playwright (është në `node_modules` të projektit).
