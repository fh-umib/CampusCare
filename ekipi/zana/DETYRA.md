# Zana: Hyrja me llogarinë umib.net

**Dega jote:** `zana/hyrja`  
**Grupi:** Siguria dhe cilësia

**Qëllimi:** Studenti hyn me një klikim, dhe vetëm llogaritë e UMIB-së kanë qasje.

## Hapi i parë

Pyet 5 studentë nga fakultete të ndryshme si e përdorin llogarinë umib.net dhe ku ngecin. Përgjigjet i shkruan pa emra.

Shkruaje te kjo dosje, në skedarin `ekipi/zana/hapi-1.md`. Nuk të duhet kod për këtë.

## Çka bën ti

- Hyrjen me Google vetëm për umib.net. Domenin e kontrollon serveri, jo vetëm butoni.
- Lidhjen me llogaritë që ekzistojnë, që askush të mos humbë qasjen.
- Hyrjen e parë: studenti zgjedh fakultetin, programin, vitin dhe lëndët. Pa këtë, “Sot” dhe bisedat nuk e dinë çka t'i tregojnë.
- Çka ndodh kur studenti nuk ka llogari umib.net ose Google-i nuk punon.

## Çka nuk bën ti

| Kjo | E ka |
|---|---|
| Rolet dhe tabelat | [Tringa](../tringa/DETYRA.md) |
| Udhëzuesi i aplikacionit pas hyrjes | [Aulona](../aulona/DETYRA.md) |
| Serveri | [Rinori](../rinori/DETYRA.md) |

## Skedarët e tu

Këta i ndryshon vetëm ti. Nëse të duhet diçka jashtë kësaj liste, pyete pronarin.

**I krijon ti:**

- `frontend/src/pages/ChooseCoursesPage.tsx`

**Ekzistojnë:**

- `frontend/src/pages/LoginPage.tsx`
- `frontend/src/pages/RegisterPage.tsx`
- `frontend/src/pages/ForgotPasswordPage.tsx`
- `frontend/src/pages/RoleEntryPage.tsx`
- `frontend/src/context/AuthContext.tsx`
- `frontend/src/services/authService.ts`
- `frontend/src/types/auth.ts`
- `frontend/src/components/auth/`
- `backend/src/types/auth.ts`
- `backend/src/middleware/authenticate.ts`
- `backend/src/middleware/attemptLimiter.ts`
- `backend/src/utils/token.ts`
- `backend/src/utils/password.ts`
- `backend/src/services/auth.mentorApproval.test.ts`
- `backend/src/repositories/user.repository.ts`
- `backend/src/types/user.ts`
- `backend/src/controllers/auth.controller.ts`
- `backend/src/services/auth.service.ts`
- `backend/src/repositories/auth.repository.ts`
- `backend/src/routes/auth.routes.ts`

## Kush pret kë

- Ti pret nga [Flutura](../flutura/DETYRA.md): çelësat e Google-it. I krijon dhe i vendos vetë Flutura.
- Ti pret nga [Tringa](../tringa/DETYRA.md): tabelat e fakulteteve dhe të lëndëve.
- Punën tënde e presin: [Elda](../elda/DETYRA.md), [Hysnija](../hysnija/DETYRA.md). Trego sapo të hyjë në `main`.

## Është gati kur

- [ ] Llogaria jashtë umib.net refuzohet nga serveri, dhe ka test për këtë.
- [ ] Pesë studentë hyjnë me një klikim, pa ndihmë.
- [ ] Llogaritë e vjetra vazhdojnë të punojnë.

## Kujdes

- Çelësat nuk shkruhen kurrë në kod, në PR ose në bisedë.
- Paketë të re nuk shton pa e pyetur Gentianin ose Fluturën.

## Fjalia e parë për agjentin tënd

```text
Lexo AGENTS.md, CONTRIBUTING.md, ekipi/README.md dhe ekipi/zana/DETYRA.md. Unë jam Zana. Puno vetëm te skedarët që i kam në listë. Para se të shkruash kod, më trego me pak fjalë çka do të bësh dhe çka ekziston tashmë. Nëse diçka nuk është e qartë ose prek pjesën e tjetrit, ndalu dhe më pyet.
```
