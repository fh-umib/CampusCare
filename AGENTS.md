# Udhëzime për agjentët e kodimit

CampusCare është platformë për studentët e UMIB-së. Shumë veta punojnë njëkohësisht, secili me agjentin e vet. Rregullat për ekipin janë te [CONTRIBUTING.md](CONTRIBUTING.md). Lexoji para se të fillosh.

## Projekti

- `frontend/`: React 19, TypeScript, Vite, Tailwind. Kampusi 3D dhe muzeu janë te `frontend/src/pages/museum/`.
- `backend/`: Express, TypeScript, PostgreSQL, JWT, Socket.IO.
- Npm workspaces. Instalo nga rrënja me `npm ci`.

## Komandat

```bash
npm run dev:frontend
npm run dev:backend
npm run lint
npm test
npm run build
npm run check:pages    # pas npm run build
```

`npm test` i kërkon vlerat nga `backend/.env`. Kopjoje nga `backend/.env.example`.

## Kush je dhe çka ke detyrë

Lexoje `ekipi/README.md` dhe `ekipi/<emri>/DETYRA.md` të personit që po e ndihmon. Aty janë skedarët që i ka ai person dhe çka e ka dikush tjetër. Nëse puna kërkon një skedar jashtë listës, ndalu dhe pyet.

## Rregullat

1. Puno në degë `emri/detyra` nga `origin/main`. Kurrë drejt në `main`, kurrë `git push --force` te dega e tjetrit.
2. Bëj vetëm atë që u kërkua. Mos ndreq, mos riemërto dhe mos formato kod jashtë detyrës.
3. Para se të krijosh diçka të re, kërko a ekziston në repo.
4. Çdo pjesë rri në dosjen e vet. Te skedarët e përbashkët shto vetëm rreshtin tënd: `AppRoutes.tsx`, `AuthenticatedLayout.tsx`, `backend/src/routes/index.ts`, `styles/index.css`.
5. Migracionet quhen `VVVVMMDD_OOMM_emri.sql`. Mos ndrysho migracion që është në `main`. Përdor vetëm tabela që janë në `main`.
6. Mos lësho migracione, seed ose komanda fshirjeje te një databazë që nuk është lokale.
7. Mos shto paketa pa lejen e Gentianit ose të Fluturës.
8. Serveri i kontrollon rolet dhe pronësinë në çdo rrugë. Pyetjet SQL përdorin gjithmonë parametra.
9. Mos shkruaj çelësa, fjalëkalime, emaila ose të dhëna personale në kod, në teste ose në PR. Repo është publik.
10. Teksti që e sheh studenti është shqip, me ë dhe ç. Emrat në kod dhe komentet janë anglisht.
11. Mos shpik fakte, data ose numra. Nëse nuk ka burim, thuaje.
12. Funksionaliteti i ri në server ka test. Mos fshij dhe mos anashkalo teste që të kalojë kontrolli.
13. Para PR-së lëshoji komandat më lart dhe trego rezultatin e vërtetë. Nëse diçka nuk u provua, shkruaje.
