# CampusCare: pitch-i për UPSHIFT Mitrovica

E diel, 20 dhjetor 2026. **Flet: Flutura.** Tri minuta, një histori, pastaj pyetjet.

Ky tekst bazohet në planin e ekipit ([`Genti/PLANI-FINAL.md`](../../Genti/PLANI-FINAL.md), pikat 1, 8, 12–14) dhe vetëm në atë që punon live sot. Çka nuk është ndërtuar, nuk e tregojmë si të gatshme.

---

## Fjalia kryesore

> **Studentët e UMIB-së humbin afate sepse informacioni është i shpërndarë, dhe mbeten vetëm me problemet sepse kanë turp të pyesin. CampusCare është një vend i vetëm ku e gjejnë përgjigjen, ose e gjejnë njeriun që ua jep.**

Nëse juria mban mend vetëm një gjë, le të jetë kjo: **CampusCare thotë "nuk e di" kur nuk e di, dhe të çon te një njeri.**

---

## Teksti, minutë për minutë

Hapet në laptop para se të fillosh: tab 1 `/njoftimet`, tab 2 `/pyet`, tab 3 `/muzeu`. Adresa: https://campuscare-platform.vercel.app

| Koha | Çka tregon | Çka thua |
|---|---|---|
| **0:00** | Asgjë. Shiko jurinë. | "Kjo është Arta. Viti i parë, udhëton çdo ditë nga fshati. Ligjërata e saj u zhvendos në një orë tjetër. Askush nuk e fshehu: u shkrua në grupin e Viber-it. Por grupi ka 524 anëtarë, dhe mesazhi humbi mes qindra të tjerëve. Arta erdhi kot." |
| **0:25** | Numrat (shiko më poshtë) | "Ky nuk është rast i rrallë. [numri nga anketa]. Dhe kur nuk e gjejnë, shumë nuk pyesin, sepse kanë turp." |
| **0:45** | Tab 1: **Njoftimet** | "Në CampusCare çdo njoftim është në një vend. Datat e afateve vijnë nga kalendari zyrtar, me burim. Kur ndryshon ora ose salla, nuk shkruhet mesazh i ri: ndryshon i njëjti njoftim, dhe sheh çka ishte më parë. Kur anulohet, mbetet në listë, që askush të mos vijë kot." Kliko shembullin "u zhvendosën". |
| **1:15** | Tab 2: **Pyet**. Shkruaj: *Kur paraqiten provimet e janarit?* | "Arta pyet. Përgjigjja vjen për sekonda, në shqip, pa llogari, dhe me burimin poshtë." |
| **1:30** | Shkruaj: *Sa kushton parkingu te Fakulteti i Mjekësisë?* | "Tani pyet diçka që nuk e dimë. Shumica e aplikacioneve do ta shpiknin një përgjigje. CampusCare thotë: **Nuk e di.** Dhe i jep dy rrugë: njoftimet, ose **Pyet anonimisht** një mentor. Kur makina nuk e di, të çon te një njeri." |
| **1:55** | Tab 3: **/muzeu**. Kampusi 3D → FIMK → videoja → muri i arritjeve | "Dhe kjo është pjesa që e bën studentin të ndihet pjesë e fakultetit: kampusi ynë në 3D, i ndërtuar nga ekipi, dhe muzeu i FIMK-së me arritjet e studentëve. Është publik, pa llogari. Skanoni kodin QR dhe e keni në telefon tani." |
| **2:20** | Fytyra e jurisë, jo ekrani | "Rregulli ynë është i thjeshtë: **makina gjen dhe përgatit, njeriu vendos dhe kujdeset.** Mentorët e rinj presin aprovimin. Kërkesat anonime mbeten anonime. Kur dikush shkruan se është në krizë, nuk i përgjigjet makina: i shfaqet menjëherë karta e ndihmës." |
| **2:35** | | "Kërkojmë një pilot: **një departament, një semestër, 1,000 €**. Fillojmë me Njoftimet, sepse i duhen secilit student çdo ditë. Masim sa shpejt e gjen studenti një njoftim, dhe sa përgjigje janë të sakta." |
| **2:50** | | "Arta nuk duhet të vijë më kot. Faleminderit." |

**Pa lexuar nga ekrani.** Mësoje rendin, jo fjalët. Nëse humb fillin, kthehu te Arta.

---

## Numrat: vetëm të vërtetët

Te 0:25 thuaj **vetëm numra që i kemi matur vetë**. Rezultatet shkruhen te [`Anila/INTERVISTAT-DHE-REZULTATET.md`](../../Anila/INTERVISTAT-DHE-REZULTATET.md).

- **Nëse anketa ka rezultate:** p.sh. "X nga Y studentë që pyetëm kanë humbur të paktën një njoftim këtë semestër." Thuaj edhe Y, sa veta pyetëm.
- **Nëse matja Viber kundrejt CampusCare është bërë:** "Në Viber iu deshën mesatarisht A sekonda, në CampusCare B."
- **Nëse nuk kemi numra:** mos thuaj përqindje. Thuaj: "Grupet tona në Viber kanë 90 dhe 524 anëtarë. Në pilot e masim sa kohë i duhet studentit për ta gjetur një njoftim, dhe synimi ynë është nën 15 sekonda."

Asnjë numër i rrumbullakuar në favorin tonë.

---

## Rezerva, nëse diçka nuk punon

| Problemi | Çka bën |
|---|---|
| Interneti bie | Videoja e Gentit (demo e regjistruar). Pastaj pamjet te [`pamje-rezerve/`](pamje-rezerve/) |
| Backend-i fle (pritje e gjatë) | Hape https://campus-care-backend-i27p.onrender.com/api/health 10 minuta para pitch-it. Nëse prapë vonon, kalo te videoja pa u ndalur |
| Kampusi 3D hapet ngadalë (9 MB) | Hape `/muzeu` një herë para pitch-it, që të ruhet. Nëse ngec, `/muzeu?3d=0` hap muzeun direkt |
| QR nuk skanohet | Shkruaje adresën: **campuscare-platform.vercel.app/muzeu** |

Kodi QR: [`qr-muzeu.png`](qr-muzeu.png) (për shtyp) dhe [`qr-muzeu.svg`](qr-muzeu.svg). Hap `/muzeu`.

---

## Pyetjet e jurisë: përgjigje të shkurtra dhe të ndershme

**"A përdorni AI?"**
Sot Pyet përgjigjet vetëm nga fakte që i ka kontrolluar njeriu, me burim, dhe kalon 20 nga 20 pyetjet tona të provës. Kjo është me qëllim: më mirë "nuk e di" se një datë e shpikur. Në pilot shtojmë një model gjuhësor që kërkon nëpër të njëjtat burime, me të njëjtin rregull. Rreth 5 dollarë për 1,000 pyetje, me kufi mujor.

**"Pse jo thjesht Viber ose Google Classroom?"**
Viber-i mbetet për bisedë. Por aty njoftimet humbin, nuk kërkohen dhe nuk ndryshojnë: shkruhet mesazh i ri. Te ne çdo njoftim ka lëndën, datën, sallën dhe burimin, dhe ndryshimet shihen.

**"Kush i poston njoftimet? Po nëse dikush poston gënjeshtra?"**
Vetëm mentorët e aprovuar dhe administratori. Llogaria e re e mentorit pret aprovimin e administratorit para se të postojë.

**"Si e mbroni anonimitetin?"**
Kërkesa anonime nuk e tregon emrin askund, as te mentori. E kemi kontrolluar dhe testuar këto ditë. Para pilotit e provon edhe dikush jashtë ekipit.

**"Çka ndodh kur një student është në krizë?"**
Fjalët e krizës njihen në shqip, edhe kur studenti ka arritur kufirin e mesazheve, dhe studentit i shfaqet menjëherë karta e ndihmës. Makina nuk bisedon me të. Numrat zyrtarë të ndihmës i vendosim kur i konfirmon UMIB-ja.

**"Çka ekzistonte para punëtorisë?"**
Baza e aplikacionit ishte nga më parë. Gjithçka që e bëmë këto ditë është në GitHub, PR për PR, me datë: Njoftimet, Pyet, muzeu dhe kampusi 3D, ndreqjet e sigurisë dhe aprovimi i mentorëve. Lista: [`../GJENDJA-FINALE.md`](../GJENDJA-FINALE.md).

**"A keni folur me UMIB-në?"**
*Flutura: thuaje gjendjen e vërtetë.* Hapi i parë i pilotit është një takim me fakultetin dhe një person përgjegjës me shkrim.

**"Si vazhdon pas grantit?"**
Kostoja është e vogël: pjesa më e madhe është serveri dhe databaza, 250 € në buxhetin e pilotit. Nëse piloti tregon që studentët e përdorin, UMIB-ja vendos për fakultetet tjera.

**"Ku shkojnë 1,000 €?"**
Server dhe databazë që nuk flenë 250, provat me studentë 170, foto dhe kontroll i përkthimeve 150, QR dhe shtyp 120, harta 3D 100, AI me kufi 60, rezervë 150. Pa laptopë, pa reklama. Janë vlerësime.

**"Pse muzeu 3D? A nuk është zbukurim?"**
Muzeu është dera që e hap studenti pa llogari, nga një kod QR në korridor. Aty sheh çka kanë arritur studentët si ai. Kjo e sjell në aplikacion, dhe aty i gjen njoftimet.

**"Po personat me aftësi të kufizuara?"**
Butonat janë të mëdhenj dhe faqja punon në telefon. Shkronjat më të mëdha, kontrasti dhe rruga vetëm me tastierë janë puna e radhës (#65).

Nëse nuk e di përgjigjen: "Nuk e di ende, dhe nuk dua ta shpik. Do ta shënoj." Kjo përputhet me gjithë idenë tonë.

---

## Lista për të dielën në mëngjes

- [ ] Prova me orë në laptopin e pitch-it: nën 3:00
- [ ] Interneti i sallës: hap të tria tab-et dhe `/api/health`
- [ ] Kodi QR skanohet nga 4–5 metra
- [ ] Videoja e Gentit në laptop, jo vetëm online
- [ ] Pamjet rezervë në laptop
- [ ] Numrat e anketës te 0:25, ose fjalia pa numra
