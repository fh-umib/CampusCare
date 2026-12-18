# Anila: faqet e CampusCare dhe asistenti

**Qëllimi:** studenti e gjen njoftimin, merr përgjigje me burim dhe nuk sheh kurrë faqe të bardhë.

Skedarët e tu janë te `frontend/src/`, përveç dosjes `pages/museum/`, dhe dosja e re `backend/src/modules/ask/`. **Vetëm ti** i prek `App.tsx`, `routes/AppRoutes.tsx` dhe menunë te `AuthenticatedLayout.tsx`, që të mos përplaseni.

| Kur | Çka |
|---|---|
| E enjte | A1 rrëzimi, A2 tekstet e pavërteta, fillon A4 |
| E premte | A4 asistenti, A3 Njoftimet |
| E shtunë | A5 një vend për përgjigje, A6 kartela e ndihmës, A7 shqipja |

**Nëse nuk mjafton koha, shkurto nga fundi:** A7 vetëm në ekranet e demos, pastaj A6. A1 deri A4 nuk shkurtohen.

Para se të nisësh: bashko `anila/folder` me një PR të vogël, që faktet dhe tekstet t'i kenë të gjithë.

## A1 · Faqja zbardhet kur dërgohet një mesazh

**Issue:** [#30](https://github.com/fh-umib/CampusCare/issues/30)
<!-- labels: bug,frontend,P1 | day: e enjte, e para -->

**Shkaku.** `frontend/src/components/support/SupportChat.tsx:6`:

```ts
useEffect(()=>end.current?.scrollIntoView({behavior:'smooth'}),[messages]);
```

Pa kllapa gjarpëruese, `useEffect` e merr si "pastrim" atë që kthen `scrollIntoView`. Në Chrome të ri ajo kthen një Promise, dhe React rrëzohet me "destroy is not a function".

- [ ] Funksioni me `{ }`, që të mos kthejë asgjë
- [ ] Lëviz vetëm kutia e mesazheve, jo krejt faqja
- [ ] Një error boundary te `App.tsx`: mesazh në shqip dhe butoni "Rifillo faqen", në vend të faqes së bardhë
- [ ] `SupportChat.tsx` formatohet në rreshta normalë në të njëjtën PR. Gabimi u fsheh sepse krejt kodi ishte në pak rreshta

**Gati kur**, në Chrome të fundit: dërgon dy mesazhe, shkon te Dashboard, kthehesh. Asnjë faqe e bardhë, asnjë gabim në Console.

## A2 · Hiqet çdo gjë që nuk është e vërtetë

**Issue:** [#31](https://github.com/fh-umib/CampusCare/issues/31)
<!-- labels: frontend,P1 | day: e enjte -->

**Pse.** Juria mund të pyesë "nga vjen ky numër?". Dhe "24/7" është i rrezikshëm në një aplikacion për mirëqenie.

| Teksti | Ku |
|---|---|
| "24/7 support" | `components/layout/AuthenticatedLayout.tsx:260` |
| "Workspace active", "2 open requests", "6 profile skills", "3.1 weekly average", "72%" dhe shiritat | `pages/LandingPage.tsx:462-488` |
| "High attention" dhe "Standard queue", të llogaritura me 30% | `pages/DashboardPage.tsx:451-452` |
| "System OK", "Modules operational" | `pages/DashboardPage.tsx:535`, `:367` |
| "Private check-in", deri sa T5 të jetë live | `pages/StressTrackerPage.tsx:82`, `:396` |
| "Active student confirmation" | `pages/OnboardingPage.tsx:272` |
| "0 replies", "Latest reply: none yet" | `pages/HelpRequestsPage.tsx`, me A5 |

- [ ] Hiqen ose zëvendësohen me të dhëna të vërteta. Asnjë numër i ri i shpikur
- [ ] Harrimi i fjalëkalimit nuk premton email: "Na shkruaj" deri sa të punojë
- [ ] Faqja nuk mbetet me vrima në 375 px

**Gati kur** çdo numër në ekran vjen nga databaza.

## A3 · Faqja e Njoftimeve

**Issue:** [#32](https://github.com/fh-umib/CampusCare/issues/32)
<!-- labels: frontend,P1 | day: e premte | needs: T4 -->

**Pse.** Ky është ekrani kryesor i pitch-it. Me të matet edhe "Viber kundrejt CampusCare".

**Nuk pret Tringën:** forma e përgjigjes është e shkruar te [T4](TRINGA.md). Nis me të dhëna prove në të njëjtën formë, pastaj lidhe.

**Skedarë të rinj:** `pages/AnnouncementsPage.tsx`, `services/announcementService.ts`, `types/announcement.ts`. Rrugët `/njoftimet` dhe `/njoftimet/:id`, **jashtë** `ProtectedRoute`.

- [ ] Kërkimi lart, i pari. Gjen me dhe pa ë/ç
- [ ] Statusi shihet menjëherë me fjalë dhe ngjyrë, jo vetëm me ngjyrë: Aktiv, **NDRYSHOI**, U anulua, Skadoi
- [ ] Te NDRYSHOI shihet e vjetra e vijëzuar dhe e reja: ~~10:00, S105~~ → **12:00, S201**
- [ ] "Lëndët e mia": studenti zgjedh, ruhet në telefon
- [ ] "Ndaje në Viber": butoni e kopjon linkun. Linku hapet **pa llogari** dhe pa pyetjen për ngjyrat (`App.tsx`, si te muzeu)
- [ ] Forma për postim, vetëm për mentorin e aprovuar dhe adminin
- [ ] Gjendja e zbrazët dhe ajo pa internet thonë çka të bësh
- [ ] Provuar në 375 px dhe me tastierë

**Gati kur** dikush jashtë ekipit e gjen një ndryshim salle pa ndihmë.

## A4 · "Pyet CampusCare": përgjigje me burim, ose "nuk e di"

**Issue:** [#33](https://github.com/fh-umib/CampusCare/issues/33)
<!-- labels: frontend,backend,P1 | day: e enjte – e premte | needs: T2, T6 -->

**Pse.** Studenti pyet me fjalët e veta dhe merr datën e saktë, me burim. Kur nuk e dimë, e themi dhe e çojmë te një njeri.

**Si punon, pa rrezik.** Versioni i parë punon **pa AI**: i krahason fjalët e pyetjes me faktet. Nëse shtohet AI-ja, ajo vetëm **zgjedh cili fakt përshtatet**. Datën dhe tekstin i shkruan gjithmonë kodi ynë nga lista, prandaj asnjë datë nuk mund të shpiket.

**Backend**, dosja e re `backend/src/modules/ask/`:
- [ ] `facts.ts`: faktet nga `K1-FAKTET.md`. Çdo fakt: `id`, disa mënyra si pyetet, `answer`, `sourceName`, `sourceUrl`, `sourceVersion`, `validUntil`, `checked`
- [ ] Vetëm faktet me `checked: true` kthehen. Kontrolli është T6
- [ ] `POST /api/ask` me `{ question }`, pa llogari, 300 shkronja më së shumti
- [ ] Përgjigjja: `{ status: 'found' | 'choose' | 'unknown' | 'help', facts: [...] }`. Dy fakte të ngjashme → `choose`, studenti zgjedh. Nuk hamendësojmë
- [ ] Përdor `isCrisis` nga T2: në krizë kthehet `help` dhe del kartela e ndihmës
- [ ] Teksti i pyetjes **nuk ruhet** askund. Numërohet vetëm sa herë s'kemi ditur

**Faqja** `/pyet`, pa llogari:
- [ ] Një fushë, tre pyetje shembull, përgjigjja me burim, version dhe link
- [ ] "Nuk e di" ofron dy rrugë: "Shiko njoftimet" dhe "Pyet anonimisht"
- [ ] Rreshti: "Mos shkruaj të dhëna personale."

**Testi i 20 pyetjeve** (automatik, në repo): 14 që i dimë me fjalë të ndryshme dhe gabime shkrimi, 4 që nuk i dimë, 2 për të njëjtën gjë me vit tjetër. **Kalon vetëm me zero data të gabuara** dhe së paku 18 nga 20.

**Gati kur** testi kalon deri të shtunën në 18:00. Atëherë asistenti prin në demo. Ndryshe prin A3.

## A5 · Ndihma: një vend për përgjigje

**Issue:** [#34](https://github.com/fh-umib/CampusCare/issues/34)
<!-- labels: frontend,P1 | day: e shtunë | needs: A1, T3 -->

**Pse.** Sot mentori ka dy kuti përgjigjeje dhe butona "Mark open / answered / closed". Dhe faqja e hap vetë kërkesën e parë.

**Ku:** `pages/HelpRequestsPage.tsx:228-242`, `:248`, `:435`, `:521`, `components/support/SupportChat.tsx`.

- [ ] Mbetet vetëm biseda. Hiqen "Write a supportive reply", "Replies" dhe butonat "Mark…"
- [ ] Mbetet një buton: "U zgjidh"
- [ ] Faqja nuk zgjedh vetë asnjë kërkesë. Mentori e prek një
- [ ] Studentit i thuhet e vërteta: "U dërgua" → "Një mentor po të përgjigjet" vetëm pas përgjigjes së parë
- [ ] Këshillë e vogël te forma: "Mos e shkruaj emrin ose numrin e studentit"

**Gati kur** përgjigjesh, mbyll, dhe studenti, mentori dhe lista e tregojnë të njëjtin status.

## A6 · Pas stresit: "Do të flasësh me dikë?"

**Issue:** [#35](https://github.com/fh-umib/CampusCare/issues/35)
<!-- labels: frontend,P1 | day: e shtunë | needs: T5 -->

**Ku:** `pages/StressTrackerPage.tsx:150-168`, skedar i ri `components/safety/HelpCard.tsx`.

- [ ] Pas nivelit 4 ose 5 del një kartelë, jo dritare që bllokon: "Do të flasësh me dikë? Mund të mbetesh anonim."
- [ ] "Po" e hap Ndihmën me kategorinë `academic_stress`. Shënimi privat **nuk** kopjohet kurrë
- [ ] "Jo tani" e mbyll, pa pyetje të dytë atë ditë
- [ ] `HelpCard` shihet gjithmonë te Stresi, Ndihma dhe Humori, me tekstin nga `TEKSTET-SHQIP.md`
- [ ] **Vetëm kontakte që dikush i ka thirrur dhe konfirmuar.** Ndryshe karta del pa numra
- [ ] Faqja `/privacy` pret: botohet kur janë live T1, T5 dhe rregulli për grupet e vogla

**Gati kur** niveli 5 e tregon kartelën, "Po" e hap formën e plotësuar, dhe asnjë njoftim nuk shkon te stafi.

## A7 · Shqip në rrugën e demos

**Issue:** [#36](https://github.com/fh-umib/CampusCare/issues/36)
<!-- labels: frontend,P1 | day: e shtunë -->

- [ ] Një skedar `frontend/src/i18n/sq.ts` me tekstet nga `TEKSTET-SHQIP.md`. Pa paketë të re
- [ ] Ekranet e demos: hyrja, login, menuja, Njoftimet, Pyet, Stresi, Ndihma, biseda
- [ ] Menuja e thjeshtuar: **Gjej · Pyet · Bashkohu**
- [ ] Pa pyetjen për ngjyrat në fillim (`App.tsx`): merret cilësimi i telefonit
- [ ] Faqja ka `lang="sq"`, që lexuesit e ekranit ta lexojnë si shqip
- [ ] Mesazhet e gabimit që dalin në demo janë shqip

**Gati kur** kalon krejt rrugën e demos pa parë asnjë fjalë anglisht.
