# 00. Plani i përbashkët i ekipit

> **Përditësim, 15 dhjetor:** problemi që e dërguam në aplikim janë **njoftimet e shpërndara** (shih V1 më poshtë), jo stresi.
> Plani më i ri që i përputhet aplikimit është [`Genti/PLANI-FINAL.md`](../Genti/PLANI-FINAL.md) (PR #6), me votimin në pikën 16.
> Ky skedar mbetet për rolet, rregullat e punës dhe problemet e sigurisë në seksionin 3.

Ky ishte plani i përbashkët i 14 dhjetorit. I bashkon tri propozimet e asaj dite:

- [`Genti/PLAN.md`](../Genti/PLAN.md): përmirësimet sipas këndvështrimeve, ndarja e roleve, idetë për fitore;
- `upshift/01–07` (Tringa): kërkesat e garës, problemi me burime, anketa, pitch, buxheti, detyrat;
- kontrolli i kodit nga Flutura: disa probleme sigurie që mungonin te dy planet (seksioni 3 më poshtë).

Detajet mbeten në skedarët e tyre. Këtu janë vendimet, rolet, renditja dhe çka mungonte.
Lista e detyrave me `[ ]` është vetëm te [`07-detyrat.md`](07-detyrat.md).

## 1. Vendime që duhet t'i marrim bashkë (sot ose nesër)

| # | Vendimi | Opsionet | Propozimi |
| --- | --- | --- | --- |
| V1 | Fjalia e problemit | **E zgjidhur më 15 dhjetor.** Në aplikim dërguam problemin e njoftimeve: | *"Në fakultet njoftimet për ligjërata, orare, afate dhe ndryshime shpërndahen nëpër grupe në Viber, Classroom dhe faqe të ndryshme, dhe asnjëri nuk i ka të gjitha. Shumë studentë i humbasin afatet ose mësojnë vonë për një ligjëratë të anuluar, vetëm sepse nuk e kanë parë mesazhin në kohë."* Pitch-i niset nga ky tekst; ndihma anonime vjen pas saj (`Genti/PLANI-FINAL.md`, pika 3). |
| V2 | Rrjedha kryesore (hero flow) | Te Genti: (a) ndihmë anonime, (b) njoftime, (c) të dyja | "Nga stresi te ndihma brenda 24 orësh" ([03](03-ndryshimet-ne-campuscare.md), B.1). Përdor vetëm module që ekzistojnë. |
| V3 | Moduli i ri "Announcements" | Genti e ka P1; Tringa thotë "pa module të reja para punëtorisë" | E kalojmë në **P2**. Nuk i shërben rrjedhës kryesore dhe merr kohë. |
| V4 | Rolet | Tabela te Genti dhe te [03](03-ndryshimet-ne-campuscare.md) D | Si më poshtë (seksioni 2). Më 14 dhjetor Flutura dhe Genti i ndërruan rolet: Flutura tech lead, Genti frontend dhe UX. Secili e konfirmon. |
| V5 | Kontakti me organizatorët | `qzhk@umib.net` (njoftimi i UMIB) dhe `kosovoupshift@gmail.com` (te Genti) | Pyetjet i dërgon Tringa te `qzhk@umib.net`, me kopje te tjetra. |

## 2. Rolet

| Personi | Roli | Fusha e vet (vetëm ky person i ndryshon këto skedarë) |
| --- | --- | --- |
| **Flutura** | Tech lead dhe integrimi | CI, deploy, review dhe merge i PR-ve, demo live në prodhim, siguria e llogarisë së adminit |
| **Genti** | Frontend dhe UX | Rrjedha kryesore në UI, shqipja (i18n), mobile, të dhënat demo, demo në pitch, `Genti/graphify` |
| **Tringa** | Backend, siguria, QA | Email `@umib.net`, admini pa email në kod, rate limit + helmet, rruga e krizës (backend), testet, rregullimet e seksionit 3 |
| **Anila** | Hulumtimi dhe përmbajtja | Anketa, intervistat, tekstet në shqip |
| **Greza** | Pitch dhe ndikimi | Deck-u, numrat e ndikimit, video rezervë, slajdi i qëndrueshmërisë |

> Anila dhe Greza ende nuk janë në repo në GitHub. Nëse duan t'i shohin dokumentet direkt, Flutura i fton.

## 3. Çka mungonte te planet (kontrolli i kodit, 14 dhjetor)

Këto i kontrollova në kod dhe lokalisht. I shtova si detyra te [07](07-detyrat.md).

### 🔴 3.1 Fjalëkalimi i adminit në prodhim

Repo është publik dhe disa skedarë (`backend/src/database/003_seed_demo_data.sql`, `005_configure_approved_admin.sql`,
`backend/src/database/README.md`) e tregojnë email-in e adminit bashkë me fjalëkalimin demo.
**Flutura** e ndërron fjalëkalimin e adminit në databazën live sot, para çdo gjëje tjetër.
Pastaj **Tringa** i heq nga repo email-in personal dhe fjalëkalimin, bashkë me detyrën "admin pa email në kod".

### 🔴 3.2 Kushdo mund të bëhet mentor dhe t'i shohë të dhënat e mirëqenies

- Regjistrimi publik lejon rolin `mentor` (`backend/src/utils/validation.ts:6`).
- Mentorët dhe adminët shohin të dhënat e stresit/humorit të **të gjithë** studentëve
  (`backend/src/services/mood.service.ts:43`, `canViewGlobalRecords`).

Pra kushdo që regjistrohet si "mentor" i sheh të dhënat më të ndjeshme të platformës. Te të dy planet flitet për
"vetëm studentë UMIB", por jo për mentorët. Kjo duhet para se të themi në pitch "të dhënat tuaja janë të sigurta".
**Propozim:** mentorët e rinj presin aprovimin e adminit; mentorët shohin vetëm statistika të agreguara (min. 5 studentë),
përveç kur studenti jep pëlqim. Kjo i shkon **Tringës** (P1, së paku aprovimi).

### 🟠 3.3 Lost & Found është i hapur pa login

`GET /api/lost-found` kthen `200` pa login, bashkë me `userId` të raportuesit (`lostFound.routes.ts:8-9`).
`help-requests` dhe `skills` janë tashmë të mbrojtura (kthejnë `401`).
`docs/ROLE_PERMISSION_MATRIX.md` është i vjetër: thotë që edhe ato janë publike. Ta përditësojmë.

### 🟠 3.4 Detektimi i krizës te AI njeh vetëm anglishten

`backend/src/modules/ai/ai.safety.ts:2` kërkon vetëm fjalë angleze (`suicide`, `kill myself` ...).
Kur e bëjmë aplikacionin në shqip, një student që shkruan në shqip nuk e merr përgjigjen e sigurisë.
Shtohen fjalë kyçe në shqip, me teste në `ai.test.ts`. I njëjti kontroll duhet edhe te Silent Help (rruga e krizës, [03](03-ndryshimet-ne-campuscare.md) B.4).

### 🟢 3.5 Instalimi në Mac (për këdo që e nis lokalisht)

- Porta 5000 është e zënë nga AirPlay Receiver i macOS. Nisni backend-in me `PORT=5001` dhe ndryshoni `frontend/.env` në `http://localhost:5001`.
- npm 11 i bllokon skriptet e instalimit. Pas `npm install` ekzekutoni `npm rebuild bcrypt esbuild`, përndryshe `bcrypt` nuk punon.

## 4. Si punojmë (një rregull për të gjithë)

1. **Asnjë push direkt në `main`.** Commit-i i parë i Gentit (`65b8c94`) shkoi direkt në `main`. Nuk prishi asgjë,
   por që të mos përsëritet, Flutura (admin i repo-s) e aktivizon mbrojtjen e degës `main`: PR i detyrueshëm me 1 review.
2. Një degë për çdo detyrë, me emrin tënd: `genti/i18n-hero-flow`, `tringa/umib-email-signup`, `flutura/ci`.
3. Secili ndryshon vetëm skedarët e fushës së vet (seksioni 2). Kur duhet me prek skedarin e dikujt tjetër, shkruaji më parë.
4. Para PR-së: `npm run lint`, `npm run build`, `npm test --workspace backend`.
5. Asnjë `.env`, fjalëkalim ose e dhënë reale studentësh në repo. Repo është publik.
6. Agjentët (Claude, Codex, Copilot) lexojnë së pari `Genti/graphify/GRAPH_REPORT.md` dhe këtë skedar.
7. Takim i shkurtër çdo mbrëmje (15 min, online): çka u krye, çka bllokon, çka nesër. Statusi shënohet te [07](07-detyrat.md).

## 5. Renditja e punës

| Kur | Çka duhet me qenë gati |
| --- | --- |
| **E hënë 14** | Fjalëkalimi i adminit i ndërruar. Vendimet V1–V5. Rolet e konfirmuara. |
| **E martë 15** | Anketa online dhe e shpërndarë. Degët e para të hapura (i18n, `@umib.net`, CI). |
| **E mërkurë 16** | Afati i aplikimit (e kemi aplikuar; kontrolloni që teksti përputhet me V1). Mentorët me aprovim. |
| **E enjte 17** | Rrjedha kryesore në shqip në demo live. Rate limit + helmet. CI jeshile. Prova e parë e pitch-it. |
| **E premte 18** | Rezultatet e anketës. Intervistat. Pyetjet te organizatorët. |
| **E shtunë 19** | Lidhja ExamStress → Silent Help, kartela e krizës, testim me 5 studentë, draft i deck-ut. |
| **E diel 20** | Ngrirja e funksioneve në mesditë. Pitch 3 herë. Video rezervë. Test final në telefona. |

Detyrat e sakta, me emër për secilën, janë te [07-detyrat.md](07-detyrat.md).
