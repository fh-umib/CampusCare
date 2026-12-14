# 10. Muzeu Virtual i Kampusit: projekti i plotë

Propozim nga Tringa (me asistent AI), 14 dhjetor 2026, për diskutim me ekipin. Është projekt i plotë që mund të financohet. Nuk e zëvendëson rrjedhën kryesore të CampusCare ([00](00-plani-i-ekipit.md), V2): **ndërtohet si modul i ri brenda CampusCare**.

**Frymëzimi:** [kontinuum.biz](https://kontinuum.biz) është galeria online e një piktori, me katalog veprash dhe imazhe me zoom të thellë. Na shërben vetëm si **shembull** se si duket një ekspozitë online e pastër dhe cilësore. Muzeu ynë është projekt **i ri**, për kampusin tonë, dhe ka shumë më tepër: ecje virtuale, projekte studentësh, të dhëna nga CampusCare dhe pika fizike në fakultet.

> **Paketa e detajuar është te [`muzeu/`](muzeu/README.md):** imazhet e dizajnit (10 ekrane), hulumtimi, dizajni teknik me tabela dhe API, financuesit e hulumtuar dhe plani i realizimit hap pas hapi.

---

## 1. Përmbledhja në një faqe

| | |
| --- | --- |
| **Emri (propozim)** | Muzeu Virtual i Kampusit, brenda CampusCare |
| **Problemi** | Puna e studentëve (projekte, hackathone, punime, art) zhduket pas semestrit. Historia e departamentit është nëpër arkiva dhe telefona. Maturantët dhe komuniteti nuk e shohin çka bëhet në UMIB. Studentët nuk kanë vend ku puna e tyre shihet dhe vlerësohet. |
| **Zgjidhja** | Një muze online, falas dhe publik: salla me projektet e studentëve, ecje virtuale 360° nëpër fakultet, histori, alumni dhe "kampusi në numra" nga CampusCare. Plus pika fizike në kampus: kode QR në mure dhe një ekran në holl. |
| **Për kë** | Studentët (krenari, portofol për punë), maturantët dhe prindërit (regjistrimi), stafi dhe fakulteti (imazhi), komuniteti i Mitrovicës dhe diaspora (lidhja me universitetin) |
| **Pse brenda CampusCare** | Llogaritë, rolet, eventet/hackathonet, SkillMap dhe analytics ekzistojnë. Muzeu i merr të dhënat prej aty, pa sistem të ri. |
| **Kostoja** | Faza 0 (punëtoria): **0 EUR**. Versioni i plotë 12 muaj: rreth **8,200 EUR** (seksioni 9) |
| **Kur** | Mockup për punëtorinë 18–20 dhjetor; MVP janar–mars 2027; versioni i plotë deri në qershor 2027 |

---

## 2. Çka ka muzeu: sallat

| # | Salla | Çka shihet | Nga vijnë të dhënat |
| --- | --- | --- | --- |
| 1 | **Projektet e studentëve** | Projekte me foto, video, link demo, ekipin, lëndën, vitin. Filtra sipas vitit, lëndës, teknologjisë | Moduli **Hackathons & Events** (`campus_events`, `event_teams`), plus dorëzime nga studentët me aprovim |
| 2 | **Ecje virtuale nëpër fakultet** | Panorama 360° e hollit, kabineteve (K1…), laboratorëve, bibliotekës. Me pika të klikueshme ("ky është laboratori ku u bë projekti X") | Foto 360° që i bëjmë vetë |
| 3 | **Historia e departamentit** | Foto të vjetra, dokumente, gjeneratat, profesorët, momentet kryesore në vijë kohore. Imazhet me zoom të thellë | Arkiva e fakultetit, e skanuar, me leje |
| 4 | **Harta e aftësive** | Vizualizim i aftësive në fakultet (p.sh. "120 studentë dinë Python") dhe si ndryshojnë çdo semestër | **SkillMap** (`student_skills`), vetëm numra të agreguar |
| 5 | **Kampusi që kujdeset** | "Këtë semestër: X kërkesa ndihme u morën, mesatarisht brenda Y orësh"; "Z kabinete u hapën pa pritje" | **Analytics** e CampusCare, vetëm të agreguar, grupe me min. 10 persona |
| 6 | **Alumni** | Histori të shkurtra: ku punojnë, çka këshillojnë, me foto dhe video | Formular me pëlqim |
| 7 | **Muri i krijimeve** | Art, fotografi, dizajn, poezi nga studentët | Dorëzime me aprovim |
| 8 | **Ekspozita e semestrit** | Një temë çdo semestër (p.sh. "AI në Kosovë", "Projektet që ndihmojnë Mitrovicën") | Kuratori + studentët |

**Ekspozita e parë (për punëtorinë):** *"Si u ndërtua CampusCare"*. Vetë projekti ynë bëhet eksponati i parë: skicat, versionet, ekipi, çka mësuam nga anketa. Kështu muzeu nis që në ditën e parë dhe juria e sheh të gjallë.

---

## 3. Si e përjeton vizitori

**Në telefon / kompjuter (pa login):**

1. Hap `campuscare…/muzeu` ose skanon një kod QR.
2. Sheh hartën e sallave. Zgjedh "Projektet e studentëve".
3. Hap një projekt: foto me zoom, video, ekipi (vetëm me pëlqim), link te demo, "projekte të ngjashme".
4. Mund ta ndajë me link. Çdo eksponat ka foto parapamjeje për Instagram, Viber, Facebook.
5. Kalon te "Ecja virtuale" dhe lëviz nga holli në K1, ku një pikë e klikueshme i tregon projektet që u bënë aty.

**Në kampus:**

- **Kode QR** pranë kabineteve dhe laboratorëve hapin sallën e asaj hapësire. Në holl, një QR hap gjithë muzeun.
- **Ekrani në holl** ("modaliteti kiosk") rrotullon eksponatet dhe "kampusin në numra". Pa tastierë dhe pa login, me rifillim automatik çdo natë.
- **Dita e hapur dhe regjistrimi:** maturantët e marrin muzeun në telefon dhe e shohin fakultetin para se me ardhë.

**Për studentin që ekspozon:**

1. Në CampusCare: "Dërgo projektin në muze" (nga një ekip i hackathonit ose projekt i ri).
2. Plotëson titullin, përshkrimin, lëndën, fotot dhe videon, dhe zgjedh licencën.
3. Çdo anëtar i ekipit e aprovon që emri i tij të shfaqet (pëlqim individual).
4. Kuratori e shqyrton dhe e publikon, ose kthen komente.
5. Studenti merr njoftim dhe link për CV / LinkedIn.

---

## 4. Teknologjia

Gjithçka me mjete **open source** dhe falas, brenda arkitekturës ekzistuese (React + Express + PostgreSQL).

| Pjesa | Mjeti | Licenca | Pse |
| --- | --- | --- | --- |
| Imazhe me zoom të thellë (arkiva, posterat) | **OpenSeadragon** + pllaka Deep Zoom | BSD-3 | Imazh i madh hapet shpejt edhe në telefon, si te kontinuum.biz |
| Krijimi i pllakave | **sharp** (`.tile()`) në backend | Apache-2.0 | Gjeneron pllakat automatikisht kur ngarkohet imazhi |
| Ecja virtuale 360° | **Pannellum** (ose Marzipano) | MIT (Apache-2.0) | Panorama me pika të klikueshme, pa server special |
| Objekte 3D (robotë, harduer, makete) | **`<model-viewer>`**, formati glTF | Apache-2.0 | 3D në shfletues, edhe AR në telefon |
| Video | Ngarkim i kufizuar ose link YouTube "unlisted" | | Nuk e rëndojmë serverin |
| Ruajtja e medias | Ruajtje objektesh e pajtueshme me S3 + CDN | | Imazhet nuk ruhen në databazë |
| Offline dhe kiosk | PWA (service worker) | | Ekrani në holl punon edhe kur bie interneti |

**Moduli i ri në backend: `backend/src/modules/museum/`** (sipas strukturës së `modules/`):

| Tabela | Çka ruan |
| --- | --- |
| `museum_rooms` | Sallat: emri (sq/en/sr), përshkrimi, renditja, a është publike |
| `museum_exhibits` | Eksponatet: salla, titulli, përshkrimi, lloji (projekt/histori/alumni/art/të dhëna), statusi (`draft`, `submitted`, `published`, `archived`), licenca, lidhja opsionale me `event_teams` |
| `museum_media` | Fotot, panoramat, modelet 3D, videot: lloji, rruga në ruajtje, pllakat, teksti alternativ, autori i fotos |
| `museum_credits` | Kush shfaqet te eksponati, me **pëlqimin e secilit** (data, a mund të tërhiqet) |
| `museum_hotspots` | Pikat e klikueshme në panorama që lidhen me eksponatet |
| `museum_stats_snapshots` | Numrat e agreguar nga CampusCare, të llogaritur një herë në natë, me pragun min. 10 |
| `museum_views` | Vizitat dhe skanimet QR, **pa të dhëna personale** (vetëm eksponati, data, burimi) |

**Rolet:**

- **Vizitori:** pa login, vetëm eksponatet e publikuara.
- **Studenti:** dërgon eksponate dhe aprovon kreditet e veta.
- **Kuratori** (leje e re, që e jep admini): një profesor, asistent ose student i caktuar. Shqyrton, publikon, arkivon.
- **Admini:** gjithçka, plus statistikat.

**Lidhja me pjesët ekzistuese:**

- Eksponati krijohet me një klik nga një ekip te **Hackathons & Events**.
- **SkillMap** dhe **Analytics** japin numra vetëm përmes `museum_stats_snapshots`. Muzeu **nuk** lexon kurrë direkt nga tabelat e stresit, humorit apo Silent Help.
- **Njoftimet** ekzistuese i përdorim për "projekti yt u publikua".

---

## 5. Privatësia, siguria dhe të drejtat (pjesa që s'guxojmë me e harru)

### Të drejtat e autorit dhe licencat

- Studenti mbetet **autori**. Kur e dërgon, i jep UMIB-it **leje jo-ekskluzive** për ta shfaqur në muze, dhe mund ta tërheqë kurdo.
- Zgjedh licencën: "Të gjitha të drejtat e rezervuara" ose Creative Commons (p.sh. CC BY-NC).
- Materiali i arkivës publikohet vetëm me **leje me shkrim nga fakulteti**. Për fotot e vjetra me njerëz, me leje ose pa fytyra të dallueshme.
- Muzika dhe imazhet e të tjerëve (nga interneti) nuk lejohen pa licencë.

### Pëlqimi i personave

- Çdo person që shfaqet me emër ose fytyrë jep **pëlqim individual**, të ruajtur në `museum_credits`.
- Kur dikush e tërheq pëlqimin, emri dhe fotoja hiqen brenda **48 orësh**.
- Fotot e hapësirave (360°) bëhen pa njerëz ose me fytyra të turbulluara.

### Të dhënat nga CampusCare

- Vetëm numra të **agreguar**, me grup minimal **10 persona**. Nëse grupi është më i vogël, numri nuk shfaqet.
- **Asnjëherë**: stresi, humori, Silent Help apo chat-i individual, as tekst prej tyre.
- Llogaritja bëhet një herë në natë dhe ruhet si "fotografi" e numrave, që muzeu publik të mos e prekë databazën e ndjeshme.
- Respektojmë ligjin e Kosovës për mbrojtjen e të dhënave personale. Para publikimit, rishikim nga dikush i kualifikuar (seksioni 9).

### Siguria e ngarkimeve

- Vetëm JPEG, PNG, WebP, glTF/GLB dhe MP4, me madhësi maksimale. **Pa SVG, pa HTML, pa skedarë ekzekutues.**
- Çdo imazh ri-kodohet me `sharp`, që të hiqen të dhënat e fshehura (EXIF, GPS).
- Kufizim i shpeshtësisë (rate limit) te ngarkimet. Asgjë nuk publikohet pa kuratorin.
- Butoni "Raporto" te çdo eksponat; kuratori reagon brenda 48 orësh.

### Aksesueshmëria

- Tekst alternativ i detyrueshëm për çdo imazh (pa të, eksponati s'mund të dërgohet).
- Titra për videot dhe audio-përshkrime për sallat kryesore.
- Navigim me tastierë, kontrast i mirë, madhësi e rregullueshme e tekstit.
- Gjuhët: shqip (kryesore), anglisht, serbisht (për gjithëpërfshirje në Mitrovicë, faza 2).

---

## 6. Fazat dhe afatet

| Faza | Kur | Çka del | Kostoja |
| --- | --- | --- | --- |
| **0. Prototipi për UPSHIFT** | 15–20 dhjetor 2026 | Një faqe mockup `/muzeu` me 1 sallë, 5 eksponate (përfshirë "Si u ndërtua CampusCare"), 1 panoramë 360° e hollit (bërë me telefon), 1 kod QR në pitch | 0 EUR |
| **1. MVP** | Janar – mars 2027 (inkubimi) | Moduli `museum` në backend, dërgimi dhe kurimi, 3 salla (Projektet, Ecja virtuale, Kampusi që kujdeset), 30 eksponate, QR në 10 hapësira | Pjesë e buxhetit, seksioni 9 |
| **2. Versioni i plotë** | Prill – qershor 2027 | Të gjitha 8 sallat, ecje 360° e gjithë fakultetit, 3D, ekrani në holl, anglisht + serbisht, **hapja zyrtare** (p.sh. në Ditën e hapur) | Pjesa më e madhe e buxhetit |
| **3. Qëndrueshmëria** | Nga shtatori 2027 | Një ekspozitë për semestër, fakultete të tjera, muzeu bëhet pjesë e një lënde (studentët e marketingut dhe të kompjuterikës e mbushin si projekt kursi) | Mirëmbajtja, seksioni 10 |

---

## 7. Kush çka bën

| Personi | Roli në muze | Detyrat kryesore |
| --- | --- | --- |
| **Genti** | Lead i muzeut dhe frontend | Shikuesi me zoom (përvoja e kontinuum.biz), ecja 360°, faqet publike, modaliteti kiosk, mockup-i për punëtorinë |
| **Flutura** | Tech lead dhe integrimi | Arkitektura, ruajtja e medias, deploy, review, lidhja me Events dhe SkillMap |
| **Tringa** | Backend, privatësia, siguria | Moduli `museum`, ngarkimet e sigurta, pëlqimet, numrat e agreguar me pragun 10, testet |
| **Anila** | Kuratorja e përmbajtjes | Mbledh projektet dhe arkivën, shkruan tekstet, mbledh pëlqimet, intervistat me alumni |
| **Greza** | Marketingu dhe partneritetet | Hapja, rrjetet sociale, sponsorët (paketat te seksioni 9), matjet |
| **Mentor nga fakulteti** (për t'u gjetur) | Kurator akademik | Aprovon arkivën, garanton cilësinë, e lidh me lëndët |

---

## 8. Matja e suksesit

| Treguesi | Synimi deri qershor 2027 |
| --- | --- |
| Eksponate të publikuara | 80 |
| Studentë që kanë dërguar një projekt | 50 |
| Vizitorë unikë në muaj (pa të dhëna personale) | 1,000 |
| Skanime QR në kampus në muaj | 300 |
| Vizitorë në hapjen zyrtare / Ditën e hapur | 150 |
| Eksponate me tekst alternativ dhe përshkrim të plotë | 100% |
| Sponsorë ose partnerë | 3 |

Synimet janë fillestare dhe i rregullojmë pas pilotit.

---

## 9. Buxheti i plotë (12 muaj)

**Të gjitha shumat janë vlerësime.** Për çdo blerje mbi 200 EUR, Greza merr **3 oferta** nga furnitorë lokalë para se me i fiksu.

| # | Zëri | EUR | Shënim |
| --- | --- | --- | --- |
| 1 | Kamera 360° | 400 | Për ecjen virtuale. Para blerjes provojmë panoramat me telefon |
| 2 | Trekëmbësh, ndriçim, sfond për fotografim | 250 | Për projekte dhe objekte |
| 3 | Skaner dokumentesh (A3) ose fotografim i arkivës | 300 | Për historinë e departamentit |
| 4 | Ekrani në holl: TV 55" + mini-PC + mbajtëse në mur | 900 | Modaliteti kiosk. Opsion më i lirë: një ekran që fakulteti e ka tashmë |
| 5 | Stendat dhe kodet QR në kampus (printim, pleksiglas) | 300 | Rreth 30 pika |
| 6 | Hosting, ruajtja e medias, CDN (12 muaj) | 360 | ~30 EUR/muaj, varet nga sasia e videove |
| 7 | Domeni | 20 | |
| 8 | Identiteti vizual i muzeut (logo, tipografi, posterat) | 400 | Honorar për një student/e të dizajnit |
| 9 | Fotografim profesional (2 ditë) | 400 | Hapësirat dhe eksponatet kryesore |
| 10 | Kuratori/ja e përmbajtjes, gjysmë orari, 6 muaj | 1,200 | Bursë studentore, 200 EUR/muaj |
| 11 | Bursa për zhvilluesit studentë gjatë ndërtimit (3 × 3 muaj) | 1,350 | 150 EUR/muaj/person. Pa këtë zë, puna mbetet vullnetare |
| 12 | Përkthimi në anglisht dhe serbisht | 300 | |
| 13 | Aksesueshmëria: titra dhe audio-përshkrime | 200 | |
| 14 | Rishikim ligjor: të drejtat e autorit, pëlqimet, të dhënat personale | 300 | Para hapjes publike |
| 15 | Hapja zyrtare + 2 ekspozita semestrale | 500 | Printime, ftesa, pritje modeste |
| 16 | Marketingu (fushata në rrjete, printime) | 300 | |
| 17 | Rezervë (~10%) | 720 | Për çmime që ndryshojnë |
| | **Totali** | **8,200** | |

**Versioni minimal, nëse s'ka financim të plotë (~1,500 EUR):** zërat 1, 5, 6, 7, 14 dhe një pjesë e 15 dhe 17. Ekrani përdoret ai i fakultetit, fotot i bën ekipi, dhe puna mbetet vullnetare.

### Nga vijnë paratë (financimi i plotë)

**Granti i UPSHIFT (deri 2,000 EUR) mbetet për CampusCare-n bazë** ([05](05-pitch-buxheti-qendrueshmeria.md)). Muzeu ka nevojë për burime shtesë, të kombinuara:

| Burimi | Si | Shuma e synuar |
| --- | --- | --- |
| **UMIB / fakulteti** | Ekrani, hapësira, kuratori akademik, ndoshta bursat. Muzeu i shërben drejtpërdrejt regjistrimit të studentëve | 1,500–2,500 (në natyrë + para) |
| **Komuna e Mitrovicës** | Partnere e UPSHIFT. Projekt rinor dhe kulturor për qytetin | 1,500–2,500 |
| **Sponsorë nga biznesi (kompani IT dhe lokale)** | Paketat më poshtë. Ata kërkojnë talente, dhe muzeu i tregon talentet | 1,500–3,000 |
| **Alumni dhe diaspora** | "Adopto një sallë", donacione të vogla, me emrin në sallë | 500–1,000 |
| **Thirrje për projekte rinore, kulturore dhe arsimore** | Thirrje kombëtare dhe ndërkombëtare për rininë, kulturën dhe arsimin. **Greza i gjen dhe i verifikon afatet.** | sipas thirrjes |
| **Inkubimi i UPSHIFT** | Mentorimi për me shkru aplikimet dhe me lidhë partnerët | (mbështetje, jo para) |

**Paketat për sponsorët (propozim):**

| Paketa | Shuma | Çka merr sponsori |
| --- | --- | --- |
| **Partner i sallës** | 1,000 EUR | Emri dhe logoja te një sallë (p.sh. "Projektet e studentëve, me mbështetjen e X") për 12 muaj, dhe prezantim në hapje |
| **Mbështetës** | 500 EUR | Logo në faqen "Mbështetësit" dhe në ekranin e hollit |
| **Mik i muzeut** | 100–250 EUR | Emri në faqen "Mbështetësit" |

Rregull: sponsori **nuk** ka qasje në të dhëna dhe **nuk** ndikon në përmbajtje. Kuratori vendos.

---

## 10. Qëndrueshmëria pas vitit të parë

- **Kostoja vjetore pas ndërtimit:** rreth 600–1,000 EUR (hosting, domeni, printime, një bursë e vogël kuratori).
- **Kush paguan:** fakulteti (si mjet regjistrimi dhe imazhi) + sponsorët e sallave që rinovohen çdo vit.
- **Kush e mbush:** muzeu bëhet **detyrë kursi**. Studentët e marketingut bëjnë fushatat dhe tekstet; studentët e kompjuterikës shtojnë funksione; çdo projekt i mirë i semestrit futet në muze.
- **Kush e mirëmban kodin:** kodi është në repo, i dokumentuar. Çdo vit një ekip i ri studentësh e merr si projekt.
- **Pronari:** një person i emëruar nga fakulteti (pa pronar, projekti vdes kur ekipi diplomohet).

---

## 11. Rreziqet

| Rreziku | Gjasat | Si e ulim |
| --- | --- | --- |
| Muzeu e turbullon historinë e pitch-it (wellbeing vs. muze) | E mesme | Në pitch: vetëm një slajd "vizioni". Lidhja: *CampusCare kujdeset për studentin edhe kur ka nevojë, edhe kur krijon diçka për t'u krenuar* |
| Pak projekte dërgohen | E mesme | Lidhja me lëndët, me hackathonet, dhe certifikatë/link për CV |
| Përmbajtje e papërshtatshme ose pa të drejta | E ulët | Kurimi para publikimit, licencat, butoni "Raporto" |
| Rrjedhje e të dhënave personale | E ulët | Vetëm numra të agreguar, pragu 10, asnjë lexim nga tabelat e ndjeshme |
| Nuk gjendet financimi i plotë | E mesme | Versioni minimal ~1,500 EUR; zgjerim kur vjen sponsori |
| Ekipi diplomohet | E lartë në 2–3 vjet | Pronar në fakultet, detyrë kursi, dokumentim |
| Video dhe imazhe e rrisin koston e hosting-ut | E mesme | Video vetëm si link, imazhet të kompresuara, kufi madhësie |
| Ekrani në holl prishet ose vidhet | E ulët | Mbajtëse e mbyllur, sigurim nga fakulteti, rifillim automatik |

---

## 12. Si e prezantojmë te UPSHIFT

- **Ku në pitch:** slajdi i fundit para kërkesës: "Çka vjen pas: Muzeu Virtual i Kampusit".
- **Demo:** 15 sekonda: skanojmë QR-në → hapet eksponati "Si u ndërtua CampusCare" → një lëvizje në panoramën 360° të hollit.
- **Fjalia:** *"Sot CampusCare i ndihmon studentët kur kanë nevojë. Nesër do ta tregojë botës çka krijojnë ata."*
- **Pyetje e mundshme e jurisë dhe përgjigjja:**
  - "Pse muze dhe jo vetëm ndihmë?" → Sepse studentët që shohin punën e tyre të vlerësuar kanë më shumë motivim, dhe muzeu i jep fakultetit arsye me e mbajtë CampusCare gjallë.
  - "Kush paguan?" → Seksioni 9: fakulteti, komuna, sponsorët e sallave, alumni, me versionin minimal si siguri.
  - "Po privatësia?" → Vetëm numra të agreguar, pëlqim për çdo emër, asnjë e dhënë mirëqenieje.

---

## 13. Detyrat e para (këtë javë)

- [ ] **Të gjithë:** a e pranojmë muzeun si fazë të dytë të projektit? (vendim V7)
- [ ] **Genti:** mockup-i i faqes `/muzeu` dhe 1 panoramë 360° e hollit me telefon (19 dhjetor)
- [ ] **Anila:** 5 eksponatet e para, përfshirë "Si u ndërtua CampusCare", me tekst dhe foto (18 dhjetor)
- [ ] **Greza:** lista e sponsorëve të mundshëm (5 kompani) dhe e thirrjeve për financim, me afate (20 dhjetor)
- [ ] **Tringa:** drafti i skemës së databazës `museum_*` dhe rregullat e privatësisë si teste (pas punëtorisë)
- [ ] **Flutura:** vendimi për ruajtjen e medias dhe kostoja e saj (pas punëtorisë)
- [ ] **Anila + Greza:** pyetja 15 e anketës (interesi për muzeun) dhe pyetja për sponsorët te bisedat me fakultetin
