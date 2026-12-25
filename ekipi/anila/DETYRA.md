# Anila I.: Faktet dhe burimet

**Dega jote:** `anila/faktet`  
**Grupi:** Përgjigjet

**Qëllimi:** Asnjë fakt nuk del në faqe pa burim dhe pa dy persona që e kanë parë.

## Hapi i parë

Bëj listën e fakteve që presin ende kontrollin e dytë (`checked: false`), dhe kush mund t'i shikojë.

Shkruaje te kjo dosje, në skedarin `ekipi/anila/hapi-1.md`. Nuk të duhet kod për këtë.

## Çka bën ti

- Kontrollin e fakteve të Pyet dhe të muzeut: burimi, data kur u lexua, dhe deri kur vlen.
- Konfirmimin e rrugëve të SMU-së me një student që hyn në SMU, buton për buton.
- Rregullin me një faqe: çka quhet burim i mirë dhe çka jo.

## Pastaj: Faqja për faktet

E nis kur e para është në `main`.

- Një vend ku faktet shtohen, kontrollohen nga një i dytë dhe skadojnë vetë, pa e prekur kodin.
- Ruhet kush e shtoi dhe kush e kontrolloi. I njëjti person nuk mund t'i bëjë të dyja.

## Çka nuk bën ti

| Kjo | E ka |
|---|---|
| Si i zgjedh Pyet përgjigjet | [Bleoni](../bleoni/DETYRA.md) |
| Mbledhja e historisë së muzeut | [Arianiti](../arianiti/DETYRA.md) |
| Teksti i udhëzuesit | [Kroni](../kroni/DETYRA.md) |
| Fotot e kampusit | [Anila V.](../anila-v/DETYRA.md) dhe [Greza](../greza/DETYRA.md) |

## Skedarët e tu

Këta i ndryshon vetëm ti. Nëse të duhet diçka jashtë kësaj liste, pyete pronarin.

**I krijon ti:**

- `backend/src/modules/facts/`
- `frontend/src/pages/FactsAdminPage.tsx`

**Ekzistojnë:**

- `backend/src/modules/ask/facts.ts`
- `Anila/`

## Kush pret kë

- Ti pret nga [Tringa](../tringa/DETYRA.md): roli që i lejon kontrolluesit të hyjnë te faqja e fakteve.
- Punën tënde e presin: [Bleoni](../bleoni/DETYRA.md). Trego sapo të hyjë në `main`.

## Është gati kur

- [ ] Lista e fakteve të pakontrolluara është zero, ose ato nuk shfaqen.
- [ ] Fakti i skaduar hiqet vetë nga përgjigjet.

## Kujdes

- Dosjen `Anila/` e ka shkruar Anila V. Aty janë faktet e para me burim. Pyete atë kur diçka nuk është e qartë.
- Formën e `facts.ts` mos e ndrysho pa e pyetur Bleonin, sepse Pyet lexon prej aty.

## Fjalia e parë për agjentin tënd

```text
Lexo AGENTS.md, CONTRIBUTING.md, ekipi/README.md dhe ekipi/anila/DETYRA.md. Unë jam Anila I. Puno vetëm te skedarët që i kam në listë. Para se të shkruash kod, më trego me pak fjalë çka do të bësh dhe çka ekziston tashmë. Nëse diçka nuk është e qartë ose prek pjesën e tjetrit, ndalu dhe më pyet.
```
