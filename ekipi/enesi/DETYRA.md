# Enesi: Provat dhe “Raporto një problem”

**Dega jote:** `enesi/provat`  
**Grupi:** Siguria dhe cilësia

**Qëllimi:** Studentët nuk i gjejnë gabimet para nesh, dhe kur i gjejnë, e dinë çka po bëhet.

## Hapi i parë

Hape CampusCare në telefonin tënd dhe shkruaj 10 gjëra që nuk punojnë ose nuk kuptohen.

Shkruaje te kjo dosje, në skedarin `ekipi/enesi/hapi-1.md`. Nuk të duhet kod për këtë.

## Çka bën ti

- Listën e provës për çdo pjesë të re: telefoni, madhësia, çka u provua, çka doli.
- “Raporto një problem” me gjendjen: u pranua, po zgjidhet, u krye.
- Studenti e sheh gjendjen e raportit të vet.

## Pastaj: Testet automatike për faqet

E nis kur e para është në `main`.

- Kompjuteri i hap faqet vetë dhe tregon kur diçka prishet. Për faqet publike e kemi nisur te `.github/scripts/check-pages.mjs`.
- Ti i shton faqet pas hyrjes, me llogari prove.

## Çka nuk bën ti

| Kjo | E ka |
|---|---|
| Raportimi i mesazheve të këqija në bisedë | [Albatriti](../albatriti/DETYRA.md) |
| Ndreqja e gabimit, sepse atë e bën pronari i pjesës | Pronari i pjesës |
| Serveri dhe CI-ja | [Rinori](../rinori/DETYRA.md) |

## Skedarët e tu

Këta i ndryshon vetëm ti. Nëse të duhet diçka jashtë kësaj liste, pyete pronarin.

**I krijon ti:**

- `backend/src/modules/problemReports/`
- `frontend/src/pages/ReportProblemPage.tsx`

**Ekzistojnë:**

- `.github/scripts/`
- `frontend/scripts/`

## Kush pret kë

- Ti pret nga [Rinori](../rinori/DETYRA.md): faqja e provës. Deri atëherë provon në kompjuterin tënd.
- Punën tënde e presin: [Erza Z.](../erza-z/DETYRA.md). Trego sapo të hyjë në `main`.

## Është gati kur

- [ ] Çdo pjesë e re provohet në së paku tre telefona para hapjes.
- [ ] Një raport kalon nga “u pranua” te “u krye” pa humbur.

## Kujdes

- Gabimin e sigurisë nuk e shkruan në issue publik. Ia tregon Fluturës ose Gentianit direkt.
- Mos prano foto ekrani me të dhëna të studentëve në raporte pa i paralajmëruar.

## Fjalia e parë për agjentin tënd

```text
Lexo AGENTS.md, CONTRIBUTING.md, ekipi/README.md dhe ekipi/enesi/DETYRA.md. Unë jam Enesi. Puno vetëm te skedarët që i kam në listë. Para se të shkruash kod, më trego me pak fjalë çka do të bësh dhe çka ekziston tashmë. Nëse diçka nuk është e qartë ose prek pjesën e tjetrit, ndalu dhe më pyet.
```
