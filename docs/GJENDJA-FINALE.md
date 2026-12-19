# CampusCare: gjendja finale para pitch-it

E shtunë, 19 dhjetor 2026, para mbylljes së orës 22:00. **Pas kësaj nuk bashkohet asgjë deri pas pitch-it.**

`main` në 5b0b43f. Vercel, Render dhe CI janë të gjithë në këtë commit.

| | Adresa |
|---|---|
| Aplikacioni | https://campuscare-platform.vercel.app |
| Muzeu dhe kampusi 3D (publik, kodi QR) | https://campuscare-platform.vercel.app/muzeu |
| Backend-i | https://campus-care-backend-i27p.onrender.com/api/health |
| Pitch-i | [`pitch/PITCH.md`](pitch/PITCH.md) |

---

## Çka punon live

Çdo rresht u provua në adresën e vërtetë më 19.12.

| Pjesa | Çka bën | PR |
|---|---|---|
| **Njoftimet** | Një vend për të gjitha njoftimet. 6 data nga kalendari zyrtar 2026/2027 me burim, 2 shembuj të shënuar "Shembull" që tregojnë "ndryshuar" dhe "anuluar". Ndryshimi e përditëson të njëjtin njoftim dhe ruan çka ishte më parë | #41, #55, #68 |
| **Pyet CampusCare** | Përgjigje vetëm nga fakte të kontrolluara, gjithmonë me burim. "Nuk e di" kur nuk ka përgjigje, me rrugën drejt pyetjes anonime. Kalon 20/20 pyetjet e provës | #40, #49, #50, #52 |
| **Ndihma** | Kërkesa anonime mbeten anonime kudo. Një kërkesë ka një status. Fjalët e krizës në shqip shfaqin kartën e ndihmës | #42, #43, #51, #53, #57, #58 |
| **Muzeu dhe kampusi 3D** | `/muzeu` hap kampusin 3D → FIMK → videoja → zgjedhja e fakultetit → muzeu i FIMK-së me murin e arritjeve. Pa llogari. "Hiqe këtë" për çdo arritje. Nëse 3D nuk hapet, kalon vetë te muzeu | #9, #10, #45, #46, #66 |
| **Siguria** | Mentorët e rinj presin aprovimin e adminit. Mbrojtja standarde e hyrjes dhe e formave. Adresa e adminit dhe fjalëkalimet jashtë kodit | #3, #47, #59 |
| **Të humburat** | Të njëjtat rregulla si modulet tjera | #60 |
| **Shqipja dhe tekstet** | Rruga e demos në shqip. U hoqën tekstet e pavërteta dhe numrat e shpikur | #39, #44 |
| **Puna e përditshme** | CI (lint, build, testet) në çdo PR. Backend-i mbahet zgjuar gjatë punëtorisë | #7, #48 |

Testet e backend-it: **129/129**. Lint dhe build pa gabime.

### Databaza (Neon)

- Kopje rezervë para ndryshimeve: dega `backup-para-pitch-19dhjetor` (fshihet vetë pas 7 ditësh).
- Migrimet 012, 013 dhe 014 u ekzekutuan në një transaksion. Të 25 llogaritë ekzistuese mbeten aktive.
- Admini ka fjalëkalim të ri, të vendosur nga Flutura. Nuk ruhet askund përveç si bcrypt hash.

---

## Kush çka bëri

| Kush | Çka |
|---|---|
| **Flutura** | Udhëheqja teknike, review dhe merge, T1–T8, FL2–FL7, migrimet dhe publikimi. Flet në pitch |
| **Genti** | Plani final, kampusi 3D dhe filmi, videoja e demos |
| **Tringa** | Aprovimi i mentorëve, rregullimi i skadimit të njoftimeve, plani i sigurisë |
| **Anila** | Pyet CampusCare, faktet K1, Njoftimet në faqe, tekstet shqip, Ndihma, materialet në letër (#65) |
| **Greza** | Puna pa kod dhe materialet në letër (#65) |

---

## Çka nuk është gati, me ndershmëri

| Çka | Gjendja |
|---|---|
| Model gjuhësor (AI) te Pyet | Nuk është lidhur. Pyet punon me fakte të kontrolluara. Vendim për pilotin |
| "Email → njoftim" me AI | Vetëm ide. Nuk tregohet si e gatshme |
| Numrat e anketës dhe matja Viber kundrejt CampusCare | Shabllonet janë gati te [`Anila/INTERVISTAT-DHE-REZULTATET.md`](../Anila/INTERVISTAT-DHE-REZULTATET.md). Në pitch thuhen vetëm numrat e matur |
| Qasshmëria (shkronja, kontrast, tastierë) | Në punë, #65 |
| Ngjarjet, sondazhet, zgjedhjet | Propozim pas pitch-it, #54 dhe #56 |
| Numrat zyrtarë të ndihmës në krizë | Presin konfirmimin nga UMIB-ja |
| Server që nuk fle | Plani falas fle pas pasivitetit. Në pilot, nga buxheti |

---

## Para pitch-it (e diel)

- [ ] Prova në Android dhe iPhone me të dhëna mobile, pastaj "Gati" te #69
- [ ] Videoja e Gentit e regjistruar dhe në laptop
- [ ] Prova me orë, nën 3 minuta
- [ ] `/api/health` 10 minuta para, `/muzeu` i hapur një herë
- [ ] Kodi QR nga 4–5 metra

## Pas pitch-it

- [ ] Ndërrimi i fjalëkalimit të databazës në Neon dhe përditësimi i `DATABASE_URL` në Render
- [ ] Shembujt "Shembull" fshihen para çdo pilot-i
- [ ] Vendimi për AI-në dhe për #54, #56
- [ ] Takimi me fakultetin për pilotin
