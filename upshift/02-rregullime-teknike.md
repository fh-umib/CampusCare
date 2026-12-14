# 02 — Rregullime teknike

Kontrolli u bë më 14 dhjetor 2026, në degën `main` (commit `c02f307`).
Build, lint dhe testet e backend-it kalojnë. Problemet më poshtë nuk e prishin aplikacionin,
por **juria e UPSHIFT do të pyesë për privatësinë**, sepse platforma ruan të dhëna për stresin dhe mirëqenien e studentëve.

Prioriteti: 🔴 para punëtorisë · 🟠 gjatë/pas punëtorisë · 🟢 kur të kemi kohë

## 🔴 1. Fjalëkalimi i adminit dhe email-i personal janë publikë

Repo është **publik**. Në disa skedarë shkruhet email-i i adminit dhe fjalëkalimi demo `12345678`
(`backend/src/database/003_seed_demo_data.sql`, `005_configure_approved_admin.sql`, `database/README.md`, `seed.ts`, `seed_admin.ts`).

- [ ] **Menjëherë:** nëse admini në databazën e prodhimit (Neon/Render) e ka ende fjalëkalimin `12345678`, ndërrojeni.
      Përndryshe kushdo që e lexon repo-n mund të hyjë si admin në versionin live.
- [ ] Email-in e adminit nxirreni nga kodi: `backend/src/services/auth.service.ts:14` e ka `APPROVED_ADMIN_EMAIL` të shkruar në kod.
      Kalojeni në variabël mjedisi, p.sh. `ADMIN_EMAILS=a@x.com,b@y.com`, që të mund të ketë më shumë se një admin.
- [ ] Në seed dhe në dokumentacion përdorni `admin@campuscare.local` në vend të email-it personal.
- [ ] Fjalëkalimi demo të merret vetëm nga `DEMO_SEED_PASSWORD` dhe të mos shkruhet në README.

## 🔴 2. Kushdo mund të regjistrohet si mentor dhe t'i shohë të dhënat e mirëqenies

- `backend/src/utils/validation.ts:6` lejon regjistrim publik si `student` ose `mentor`.
- Mentorët dhe adminët shohin **të gjitha** regjistrimet e stresit dhe humorit (`mood.service.ts:43`, `canViewGlobalRecords`).

Pra një person që regjistrohet si "mentor" sheh të dhëna të ndjeshme të të gjithë studentëve. Këtë juria do ta pyesë sigurt.

- [ ] Mentorët e rinj të jenë "në pritje" derisa admini t'i aprovojë (fushë `is_approved` te `users`, kontroll në `authenticate`).
- [ ] Mentorët të shohin **vetëm statistika të agreguara** (mesatare, trende) të stresit/humorit, jo regjistrime të veçanta,
      përveç nëse studenti jep pëlqim (consent) që një mentor i caktuar t'i shohë.
- [ ] Prag minimal për statistika: mos trego grup më të vogël se 5 studentë (që të mos identifikohet dikush).

## 🟠 3. Lost & Found është i hapur pa login

E provova lokalisht: `GET /api/lost-found` kthen `200` pa login, bashkë me `userId` të raportuesit.
`help-requests` dhe `skills/students` tani kthejnë `401` (janë të mbrojtura).

- [ ] Vendosni `authenticate` te `GET /api/lost-found` dhe `/:id` (`lostFound.routes.ts:8-9`),
      ose hiqni `userId` dhe emrat nga përgjigjja për vizitorët pa login.
- [ ] Përditësoni `docs/ROLE_PERMISSION_MATRIX.md`: aty shkruhet ende që `help-requests` dhe `skills` janë publike,
      por tani janë të mbrojtura. Dokumentacioni i vjetër na dëmton nëse e lexon dikush nga juria.

## 🟠 4. Mbrojtje bazë kundër abuzimit

- [ ] Rate limiting për `/api/auth/login`, `/api/auth/register` dhe krijimin e kërkesave (p.sh. `express-rate-limit`).
      Tani mund të provohen fjalëkalime pa kufi.
- [ ] Security headers (`helmet`).
- [ ] Pagination në listat (help requests, lost & found, skills): tani kthejnë të gjitha rreshtat.
- [ ] Moderim i thjeshtë për tekstet anonime (raportim nga përdoruesit + fshehje nga admini), sepse anonimiteti tërheq edhe abuzim.

## 🟠 5. Detektimi i krizës punon vetëm në anglisht

`backend/src/modules/ai/ai.safety.ts:2` njeh vetëm fjalë angleze (`suicide`, `kill myself` ...).
Një student që shkruan në shqip nuk do të marrë përgjigjen e sigurisë.

- [ ] Shtoni fjalë kyçe në shqip (dhe serbisht nëse e shtojmë gjuhën); testoni në `ai.test.ts`.
- [ ] I njëjti kontroll të vlejë edhe te **Silent Help**, jo vetëm te AI: nëse një kërkesë anonime përmban gjuhë krize,
      t'i shfaqet studentit menjëherë kartela me numra ndihme (shih `03`) dhe të njoftohet mentori/psikologu.

## 🟠 6. Demo e sigurt

- [ ] Backend-i në Render: nëse është në planin falas, "fle" pas pak minutash pa trafik dhe zgjohet ngadalë (30–60 s).
      Hapeni `https://campus-care-backend-i27p.onrender.com/api/health` 5 minuta para prezantimit.
- [ ] Përgatitni llogari demo me të dhëna realiste **në shqip** (jo "Test test").
- [ ] Kini plan B: video e demos (repo ka tashmë `npm run video:render`) ose instalim lokal që punon pa internet.

## 🟢 7. Zhvillimi dhe dokumentacioni

- [ ] Nuk ka CI. Shtoni GitHub Actions që ekzekuton `npm run lint`, `npm run build` dhe testet në çdo PR,
      tani që jemi 3 veta në repo.
- [ ] `docs/testing-checklist.md` ka hapa të vjetër të migrimit; tani mjafton `npm run migrate` dhe `npm run seed`.
- [ ] Në README shtoni dy shënime për instalim në Mac:
  - porta 5000 është e zënë nga AirPlay Receiver; përdorni `PORT=5001` dhe ndryshoni `frontend/.env`;
  - npm 11 i bllokon skriptet e instalimit; pas `npm install` ekzekutoni `npm rebuild bcrypt esbuild`.
- [ ] Shtoni `CONTRIBUTING.md` të shkurtër: degë për çdo detyrë, PR, kush e rishikon.

## Ide të reja

-
