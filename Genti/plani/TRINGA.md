# Tringa: backend-i i CampusCare

**Qëllimi:** kur themi "anonime" në pitch, është e vërtetë. Dhe Njoftimet kanë një backend që punon.

Skedarët e tu janë te `backend/`. Faqet i bën Anila. Ju lidh vetëm forma e përgjigjes te T4, ndaj mos e ndërroni pa i thënë njëra-tjetrës.

| Kur | Çka |
|---|---|
| E enjte | T1 privatësia, T2 kriza |
| E premte | T6 faktet (punë e shkurtër, e pret Anila), T4 Njoftimet, T3 statusi |
| E shtunë | T5 stresi. T7 dhe T8 vetëm nëse ka kohë |

**Nëse nuk mjafton koha, shkurto nga fundi.** T1 nuk shkurtohet.

## T1 · Kërkesat anonime mbeten anonime kudo

**Issue:** [#22](https://github.com/fh-umib/CampusCare/issues/22)
<!-- labels: siguri,backend,P1 | day: e enjte -->

Në planin e backend-it: **B1 dhe B2**. Detajet i dërgon Genti privatisht, sepse repo është publike. Mos i shkruaj në issue, PR apo commit: mjafton "rregullon B1, B2, detajet privatisht".

- [ ] Veprimet private të studentit nuk dalin në asnjë pamje të stafit, as me kërkim
- [ ] Një funksion i vetëm e formon përgjigjen për secilin rol, dhe përdoret kudo
- [ ] Vetëm mentori i caktuar e ndërron statusin
- [ ] Teste për çdo rol dhe çdo endpoint
- [ ] Provë me **tri** llogari: student, mentor, admin. Shiko përgjigjen e serverit (Network), jo vetëm ekranin

**Gati kur** stafi nuk e gjen dot se kush pyeti, as me listë, as me kërkim, dhe studenti ende e sheh historinë e vet. **Pa këtë live, në pitch nuk themi "anonime".**

## T2 · Fjalët e krizës në shqip, para çdo kufiri

**Issue:** [#23](https://github.com/fh-umib/CampusCare/issues/23)
<!-- labels: siguri,backend,P1 | day: e enjte -->

**Pse.** Sot kontrolli njeh vetëm anglisht (`backend/src/modules/ai/ai.safety.ts:2`). Dhe te asistenti kufijtë kontrollohen **para** krizës (`ai.service.ts:31-33`), prandaj një student mbi limit merr gabim në vend të ndihmës.

- [ ] Modul i ri `backend/src/modules/safety/crisis.ts` me një funksion `isCrisis(text)`
- [ ] Teksti normalizohet para kërkimit: shkronja të vogla, `ë → e`, `ç → c`. Shprehja `\b` nuk i njeh këto shkronja si pjesë të fjalës
- [ ] Njeh shqip dhe anglisht. Lista e fjalëve shikohet bashkë me Anilën
- [ ] Te asistenti kontrolli bëhet i pari, para limitit 2-sekondësh dhe ditor
- [ ] I njëjti kontroll te Ndihma anonime (titulli, teksti) dhe te biseda. **Kërkesa dërgohet gjithsesi.** Përgjigjja ka vetëm `showHelpCard: true`
- [ ] Asnjë numër telefoni në përgjigje derisa Anila ta ketë konfirmuar
- [ ] Teksti nuk ruhet në log dhe nuk shkon te AI-ja

**Testet:** me dhe pa ë/ç, me shkronja të mëdha, brenda një fjalie, dhe fjali të zakonshme që **nuk** duhet të kapen ("po vdes nga lodhja para provimit").

**Gati kur** testet kalojnë dhe një student mbi limitin ditor e merr ndihmën.

## T3 · Një kërkesë, një status

**Issue:** [#24](https://github.com/fh-umib/CampusCare/issues/24)
<!-- labels: backend,P1 | day: e premte | needs: T1 -->

**Pse.** Sot mentori përgjigjet në bisedë, por kërkesa mbetet "open". E mbyll bisedën, kërkesa prapë mbetet "open". Dhe mjafton ta **hapë** faqen që kërkesa t'i caktohet, ndërsa studentit i thuhet se ndihma filloi.

**Ku:** `backend/src/modules/support/support.repository.ts:28` dhe `:30`, `support.service.ts` (`join`, `send`), `backend/src/repositories/helpRequest.repository.ts:147`.

- [ ] Përgjigjja e parë e mentorit: kërkesa bëhet `answered`
- [ ] Mbyllja e bisedës: kërkesa bëhet `closed`
- [ ] Të dyja ndryshimet në **një transaksion**
- [ ] Mentori e merr kërkesën kur **përgjigjet**, jo kur e hap. Njoftimi "ndihma filloi" shkon atëherë
- [ ] Nëse dy mentorë përgjigjen njëkohësisht, fiton i pari, tjetri merr mesazh të qartë

**Gati kur** testi "përgjigju, pastaj mbyll" jep të njëjtin status në listë, bisedë dhe dashboard. Pastaj Anila nis A5.

## T4 · Njoftimet: databaza dhe API-ja

**Issue:** [#25](https://github.com/fh-umib/CampusCare/issues/25)
<!-- labels: backend,P1 | day: e premte | needs: FL1 -->

**Pse.** Ky është problemi që e dërguam në aplikim: njoftimet e shpërndara. Kur ndryshon diçka, përditësohet **i njëjti** njoftim dhe shihet çka ishte para.

**Nis pas merge të PR #3**, sepse të dyja e prekin `migrate.ts`. Skedarët: `backend/src/database/013_announcements.sql`, `migrate.ts`, dosja e re `backend/src/modules/announcements/`, një rresht te `routes/index.ts`. Merr si shembull `modules/events/`.

| Endpoint | Kush | Çka |
|---|---|---|
| `GET /api/announcements?q=&course=` | Kushdo, **pa llogari** | Lista, më i riu i pari |
| `GET /api/announcements/:id` | Kushdo, pa llogari | Një njoftim. Ky link shkon në Viber |
| `POST /api/announcements` | Mentor i aprovuar, admin | I ri |
| `PATCH /api/announcements/:id` | Kush e postoi, admin | Ndryshon orën, sallën, afatin |
| `POST /api/announcements/:id/cancel` | Kush e postoi, admin | Anulohet, por mbetet në listë |

**Forma e përgjigjes (marrëveshja me Anilën)**

```ts
type Announcement = {
  id: string;
  title: string;
  body: string;
  course: string | null;
  kind: 'ligjerate' | 'provim' | 'afat' | 'salle' | 'tjeter';
  startsAt: string | null;    // ISO me zonë kohore
  room: string | null;
  deadlineAt: string | null;
  postedAs: string;           // p.sh. "Administrata e FIMK-së". Roli, jo emri
  sourceUrl: string | null;
  status: 'aktiv' | 'ndryshoi' | 'anuluar' | 'skaduar';
  previous: { startsAt?: string | null; room?: string | null; deadlineAt?: string | null } | null;
  createdAt: string;
  updatedAt: string;
};
```

- [ ] `previous` mban vetëm fushat që ndryshuan. Të tjerat mungojnë
- [ ] `skaduar` llogaritet nga koha, nuk ruhet
- [ ] Kërkimi gjen me dhe pa ë/ç
- [ ] Përgjigjja nuk ka asnjë ID përdoruesi dhe asnjë email
- [ ] `sourceUrl` pranon vetëm `https://`
- [ ] Teste: lista pa llogari, studenti nuk poston, ndryshimi e mbush `previous`, anulimi, skadimi
- [ ] 6–8 njoftime për demon: ose të vërteta nga umib.net me link, ose me fjalën "Shembull" në titull. **Asnjë njoftim i shpikur në emër të UMIB-së**

⚠️ **Para merge:** Flutura e nis `npm run migrate` në prodhim. Shkruaje në krye të PR-së.

**Gati kur** Anila e ndërton faqen pa të pyetur për asnjë fushë.

## T5 · Stresi i lartë nuk i njofton të gjithë mentorët

**Issue:** [#26](https://github.com/fh-umib/CampusCare/issues/26)
<!-- labels: backend,P1 | day: e shtunë -->

**Pse.** Sot niveli 4 ose 5 u dërgon njoftim të gjithë mentorëve dhe adminëve (`backend/src/services/stress.service.ts:44-61`). Ata nuk mund të bëjnë asgjë me të, dhe studenti nuk e ka kërkuar.

- [ ] Hiqen njoftimet për mentorët dhe adminin. Mbetet ai për vetë studentin
- [ ] Test: niveli 5 nuk krijon asnjë njoftim për stafin
- [ ] Kontrollohet edhe `mood.service.ts` për të njëjtën gjë

**Gati kur** testi kalon. Pastaj Anila nis A6, ku vetë studenti vendos a do të pyesë dikë.

## T6 · Kontrolli i dytë i fakteve

**Issue:** [#27](https://github.com/fh-umib/CampusCare/issues/27)
<!-- labels: permbajtja,P1 | day: e premte në mëngjes -->

**Pse.** Asistenti tregon vetëm fakte që i kanë parë dy vetë. Anila i mblodhi, ti i kontrollon.

- [ ] 30 faktet e `K1-FAKTET.md` (dega `anila/folder`) krahas kalendarit zyrtar, datë për datë
- [ ] Të dy vitet e dyshimta që i gjeti Anila: shkruaj çka thotë PDF-ja dhe çka supozojmë ne
- [ ] 7 rrugët në SMU i hap në llogarinë tënde dhe krahason emrat e butonave. **Asnjë pamje me të dhënat e tua**
- [ ] Kolona "Kontrolluar nga" plotësohet. Çka nuk konfirmohet, asistenti nuk e tregon

**Gati kur** asnjë rresht nuk ka kolonë të zbrazët.

## T7 · Mbrojtja standarde e hyrjes dhe e formave

**Issue:** [#28](https://github.com/fh-umib/CampusCare/issues/28)
<!-- labels: siguri,backend,P2 | day: nëse ka kohë | needs: T1 -->

Në planin e backend-it: **B6**. Detajet privatisht nga Genti. Nëse duhet paketë e re, pyet Fluturën para se ta shtosh.

- [ ] Kufi për provat e përsëritura, **së pari sipas llogarisë**: në WiFi-n e kampusit shumë studentë mund të kenë të njëjtën adresë
- [ ] Mesazhe gabimi pa të dhëna teknike
- [ ] Test për secilën

**Gati kur** testet kalojnë dhe demo nuk bllokohet nga përdorimi normal.

## T8 · Gjërat e humbura: të njëjtat rregulla si modulet tjera

**Issue:** [#29](https://github.com/fh-umib/CampusCare/issues/29)
<!-- labels: siguri,backend,P2 | day: nëse ka kohë | needs: T1 -->

Në planin e backend-it: **B10**. Detajet privatisht nga Genti.

- [ ] Rregullat e hyrjes dhe të privatësisë si te modulet tjera
- [ ] Anila e përshtat faqen, nëse ndryshon përgjigjja
- [ ] Teste

**Gati kur** testet kalojnë dhe faqja punon si më parë për studentin.
