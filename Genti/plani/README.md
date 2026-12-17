# Plani i punës: kush çka bën deri më 20 dhjetor

Propozim i Gentit, 17 dhjetor 2026. Çdo detyrë ka një [**issue**](https://github.com/fh-umib/CampusCare/issues), dhe **statusi jeton aty**, jo në këto skedarë. Nuk pajtohesh me një detyrë? Shkruaje te issue.

| Kush | Pjesa | Plani |
|---|---|---|
| Genti | Kampusi në 3D | [GENTI.md](GENTI.md) · [qëllimi për Codex](codex/GOAL.md) |
| Flutura | Muzeu, databaza, bashkimi i PR-ve | [FLUTURA.md](FLUTURA.md) |
| Tringa | CampusCare: backend | [TRINGA.md](TRINGA.md) |
| Anila | CampusCare: faqet dhe asistenti | [ANILA.md](ANILA.md) |

## Rruga deri te pitch-i

| Dita | Duhet të jetë live në mbrëmje |
|---|---|
| E enjte 17 | Hyrja me mentorë të aprovuar (FL1), llogaritë (FL2), pa faqe të bardhë (A1), pa tekste të pavërteta (A2), anonimiteti (T1), kriza (T2) |
| E premte 18 | Faktet (T6), Njoftimet (T4, A3), asistenti (A4), vendi për 3D (FL3). Astra nis (G3) |
| E shtunë 19 | Statusi (T3, A5), stresi (T5, A6), shqipja (A7), muzeu në telefon (FL5). **18:00** asistenti apo Njoftimet. **Në mbrëmje** 3D apo vizatim. **22:00** ngrirja |
| E diel 20 | Vetëm prova dhe pitch-i (FL7) |

Punëtoria ka edhe agjendën e vet, që ende nuk e dimë. Kur ka më pak kohë, secili shkurton nga fundi i listës së vet.

**Kush pret kë:** FL1 → T4 → A3 · T1 → T3 → A5 · T5 → A6 · T2, T6 → A4 · FL3 → G4 → FL5

## Kush prek çka

| Vendi | Vetëm |
|---|---|
| `frontend/src/pages/museum/`, përveç `campus3d/` | Flutura |
| `frontend/src/pages/museum/campus3d/`, `frontend/public/models/` | Genti |
| `frontend/src/` tjetër: `App.tsx`, `AppRoutes.tsx`, menuja | Anila |
| `backend/src/modules/ask/` | Anila |
| `backend/` tjetër: databaza, `migrate.ts` | Tringa. FL2 është e Fluturës |

Duhet të prekësh skedarin e dikujt tjetër? Shkruaji para se ta bësh.

## Si punojmë

1. Degë nga `main`: `emri/T4-njoftimet`. Një issue, një degë, një PR e vogël.
2. Në PR shkruaj `Closes #numri`. Issue mbyllet vetë kur bashkohet.
3. CI e gjelbër dhe një review. Review e bën Flutura, ose Genti kur ajo është e zënë. Askush nuk e bashkon PR-në e vet.
4. Merge në `main` del live menjëherë. PR me databazë: **së pari migrimi, pastaj merge.**
5. Në PR vendos një pamje para dhe pas, në telefon.
6. Repo është publik: asnjë fjalëkalim, çelës, email, emër studenti apo detaj sigurie.

## Nëse punon me Claude ose një asistent tjetër

Ngjite këtë dhe ndërroje numrin:

```text
Lexo issue-n #NUMRI në fh-umib/CampusCare dhe Genti/plani/README.md.
Puno në degë të re nga main. Prek vetëm skedarët e mi sipas tabelës "Kush prek çka".
Së pari lexo kodin dhe ma trego planin shkurt. Pastaj ndërtoje.
Mos shto paketa pa më pyetur. Mos shkruaj të dhëna private në kod, commit ose PR.
Në fund nis: npm run lint, npm run build, npm test --workspace backend.
Ma trego çka provove dhe çka nuk provove. Mos e bashko PR-në.
```
