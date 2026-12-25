# Si punojmë te CampusCare

Jemi shumë veta dhe secili punon me agjentin e vet. Ky udhëzues na ndihmon të mos e prishim punën e njëri-tjetrit. Ndërtoje pjesën tënde sa më mirë dhe sa më shpejt që mundesh. Kur ngec, shkruaj.

**Detyra jote** është te [ekipi/](ekipi/README.md), në dosjen me emrin tënd: çka bën, cilët skedarë i ke, çka e ka dikush tjetër dhe kush pret kë.

## Herën e parë

1. Instalo [Node.js 22](https://nodejs.org) ose më të ri, [Git](https://git-scm.com) dhe [PostgreSQL](https://www.postgresql.org/download/).
2. Merre projektin:

   ```bash
   git clone https://github.com/fh-umib/CampusCare.git
   cd CampusCare
   npm ci
   ```

3. Krijoje bazën `campuscare`, kopjoji skedarët `.env` dhe lëshoji migracionet. Hapat janë te [README](README.md#how-to-run-the-project).
4. Jepja agjentit tënd skedarin [AGENTS.md](AGENTS.md). Claude Code dhe Codex e lexojnë vetë.

## Çdo detyrë

1. **Fillo nga `main` i ri.** Degën quaje me emrin tënd dhe detyrën:

   ```bash
   git fetch origin
   git switch -c elda/sot origin/main
   ```

2. **Një PR, një gjë.** Ndaje detyrën në copa të vogla. Një PR me 200 rreshta shikohet shpejt, një me 3000 rri në radhë.
3. **Provoje vetë**, në kompjuter dhe në madhësi telefoni:

   ```bash
   npm run lint
   npm test
   npm run build
   npm run check:pages
   ```

4. **Merre `main`-in edhe një herë** para se ta hapësh PR-në, dhe zgjidhi përplasjet te dega jote:

   ```bash
   git fetch origin
   git merge origin/main
   ```

5. **Hape PR-në** dhe trego çka bën, si e provove, dhe një foto nëse ndryshon pamja. Nëse nuk është gati, hape si *Draft*.
6. **E shikon së pari përgjegjësi i grupit tënd, pastaj Gentiani ose Flutura.** Ata e bashkojnë. Askush nuk shkruan drejt në `main`.
7. Sa të presësh, nis copën tjetër në degë të re nga `main`.

Nuk e bashkojmë një PR kur kontrollet janë të kuqe. Nëse `main` prishet, ndreqja e tij kalon para çdo gjëje tjetër.

## Ku shkon kodi

Çdo pjesë rri në dosjet e veta. Kështu dy veta rrallë e prekin të njëjtin skedar.

| Çka | Ku |
|---|---|
| Serveri | `backend/src/modules/<pjesa>/` |
| Faqja | `frontend/src/pages/` |
| Pjesët e faqes | `frontend/src/components/<pjesa>/` |
| Databaza | `backend/src/database/` |

Shembull i mirë për ta ndjekur: `backend/src/modules/announcements/`.

**Skedarët që i prekin të gjithë.** Këtu shto vetëm rreshtin tënd, dhe mos i rendit e mos i formato të tjerët:

- `frontend/src/routes/AppRoutes.tsx`
- `frontend/src/components/layout/AuthenticatedLayout.tsx`
- `backend/src/routes/index.ts`
- `frontend/src/styles/index.css`

**Pjesa e papërfunduar** mund të hyjë në `main`, por pa link në meny. Linkun e shton kur të jetë gati për studentët.

**Paketë të re** shto vetëm pasi të pyesësh Gentianin ose Fluturën. Shpesh e kemi diçka që e bën punën.

## Databaza

- Skedarin quaje me datë dhe orë: `backend/src/database/20270105_1430_tabelat_e_lendeve.sql`. Nuk ka numra me radhë dhe as listë për ta ndryshuar.
- Skedarin që është në `main` nuk e ndryshon më. Shton një të ri.
- Përdor vetëm tabela që janë tashmë në `main`.
- Tabelat e përbashkëta (fakultetet, lëndët, orari, rolet) i ndryshon vetëm personi që i ka detyrë. Nëse të mungon diçka, kërkoja.
- Te databaza e vërtetë migracionet i lëshon vetëm Flutura ose Gentiani.

Rregullat e plota: [DATABASE_MIGRATION_POLICY.md](docs/DATABASE_MIGRATION_POLICY.md).

## Shiko si duket para se të bashkohet

Vercel na lejon një numër të kufizuar publikimesh në ditë. Prandaj faqe prove merr vetëm dega që e ka `pamje-` në emër:

- `elda/sot`: pa faqe prove
- `elda/pamje-sot`: Vercel e nxjerr një link prove te PR-ja

Përdore kur ndryshon pamja. Mos dërgo çdo ndryshim të vogël veç e veç.

## Repo është publik

Krejt bota mund ta lexojë. Këtu nuk hyjnë kurrë:

- fjalëkalime, çelësa ose skedarë `.env`
- emaila, numra telefoni ose të dhëna të studentëve
- foto me njerëz që nuk e kanë dhënë pëlqimin
- skedarë mbi 25 MB

Nëse të ikën një çelës, mos e fshij vetëm nga kodi: ndërroje menjëherë dhe trego. Historia e Git-it e ruan.

## Çka shikojmë te një PR

- E bën atë që thotë, dhe asgjë tjetër.
- Teksti është shqip, i qartë, pa gabime.
- Punon në telefon, me tastierë, dhe kur nuk ka të dhëna.
- Serveri e kontrollon kush ka të drejtë, jo vetëm faqja.
- Çdo fakt e ka burimin. Asnjë numër i shpikur.
- Pjesa e re në server ka test.
- E kupton vetë kodin që e shkroi agjenti yt.
