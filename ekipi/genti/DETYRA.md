# Gentiani: Kampusi 3D, muzeu dhe rishikimi

**Dega jote:** `genti/kampusi-3d-sallat`  
**Grupi:** Kampusi dhe muzeu

**Qëllimi:** Studenti hyn në kampus, zgjedh fakultetin dhe e gjen sallën, edhe në telefon.

## Hapi i parë

Mbylle #83: videoja përfundimtare e Objektit 1, dhe prova në një Android dhe një iPhone të vërtetë.

Shkruaje te kjo dosje, në skedarin `ekipi/genti/hapi-1.md`. Nuk të duhet kod për këtë.

## Çka bën ti

- Të dy ndërtesat që shtypen, me hyrjet e tyre ([#83](https://github.com/fh-umib/CampusCare/pull/83)).
- Modelin e përbashkët të muzeut `/muzeu/:fakulteti`, që Tringa dhe Artiola ta mbushin.
- Gjetjen e sallës në 3D: ndërtesa, kati, salla. Kodet i merr nga lista e Vesës. Kjo varet nga përgjigjja jote te #81.
- Listën e pamjeve që i duhen nga Greza dhe Anila V.
- Rishikimin e PR-ve, bashkë me Fluturën.

## Çka nuk bën ti

| Kjo | E ka |
|---|---|
| Tekstet dhe arritjet e muzeut | [Tringa](../tringa/DETYRA.md) dhe [Artiola](../artiola/DETYRA.md) |
| Lista e sallave | [Vesa](../vesa/DETYRA.md) |
| Fotot e kampusit | [Greza](../greza/DETYRA.md) |

## Skedarët e tu

Këta i ndryshon vetëm ti. Nëse të duhet diçka jashtë kësaj liste, pyete pronarin.

**Ekzistojnë:**

- `frontend/src/pages/museum/campus3d/`
- `frontend/src/pages/museum/MuseumPage.tsx`
- `frontend/src/pages/museum/MuseumExhibits.tsx`
- `frontend/src/pages/museum/museum.css`
- `frontend/src/routes/MuseumRoute.tsx`
- `frontend/public/models/`
- `Genti/`

## Kush pret kë

- Ti pret nga [Vesa](../vesa/DETYRA.md): kodet e sallave.
- Ti pret nga [Greza](../greza/DETYRA.md): fotot e një kati.
- Punën tënde e presin: [Tringa](../tringa/DETYRA.md), [Artiola](../artiola/DETYRA.md), [Greza](../greza/DETYRA.md). Trego sapo të hyjë në `main`.

## Është gati kur

- [ ] Hapet në një telefon të lirë me internet celular, ose kalon vetë te “Hyr direkt pa 3D”.
- [ ] Emri i Objektit 1 dhe ndarja e fakulteteve janë konfirmuar në vend.

## Kujdes

- Kjo është propozim nga detyrat që i ke shkruar vetë. Ndrysho çka nuk të përshtatet.

## Fjalia e parë për agjentin tënd

```text
Lexo AGENTS.md, CONTRIBUTING.md, ekipi/README.md dhe ekipi/genti/DETYRA.md. Unë jam Gentiani. Puno vetëm te skedarët që i kam në listë. Para se të shkruash kod, më trego me pak fjalë çka do të bësh dhe çka ekziston tashmë. Nëse diçka nuk është e qartë ose prek pjesën e tjetrit, ndalu dhe më pyet.
```
