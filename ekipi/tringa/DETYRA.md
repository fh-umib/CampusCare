# Tringa: Tabelat e përbashkëta dhe mbrojtja e të dhënave

**Dega jote:** `tringa/tabelat`  
**Grupi:** Siguria dhe cilësia

**Qëllimi:** Të tjerët ndërtojnë mbi një themel të njëjtë, dhe studenti është zot i të dhënave të veta.

## Hapi i parë

Vizato tabelat që i duhen një lënde me orar, dhe bëj listën çka ruajmë sot për një student e pse.

Shkruaje te kjo dosje, në skedarin `ekipi/tringa/hapi-1.md`. Nuk të duhet kod për këtë.

## Çka bën ti

- **1. Tabelat, para gjithë të tjerave:** fakultetet, programet, lëndët, regjistrimi, sallat, orari, provimet dhe rolet (student, përfaqësues, moderator, staf, administrator).
- Një PR të vogël vetëm me tabelat dhe leximin e tyre. Elda, Elios, Learta dhe Albatriti po presin këtë.
- Të dhëna shembull për një program të FIMK-së, të shënuara “Shembull”.
- **2. Mbrojtjen e të dhënave:** pëlqimi, njoftimi i privatësisë, shkarkimi dhe fshirja e llogarisë, dhe kush çka mund të shohë.

## Çka nuk bën ti

| Kjo | E ka |
|---|---|
| Faqja dhe serveri i orarit | [Elda](../elda/DETYRA.md) |
| Provimet | [Elios](../elios/DETYRA.md) |
| Hyrja | [Zana](../zana/DETYRA.md) |
| Mbushja e listës së sallave | [Vesa](../vesa/DETYRA.md) |

## Skedarët e tu

Këta i ndryshon vetëm ti. Nëse të duhet diçka jashtë kësaj liste, pyete pronarin.

**I krijon ti:**

- `backend/src/modules/catalog/`
- `backend/src/modules/privacy/`
- `frontend/src/pages/PrivacyPage.tsx`

**Ekzistojnë:**

- `backend/src/modules/adminUsers/`
- `backend/src/modules/security/`
- `frontend/src/pages/AdminUsersPage.tsx`
- `frontend/src/pages/AuditLogsPage.tsx`
- `frontend/src/pages/ProfilePage.tsx`
- `frontend/src/services/adminUsersService.ts`
- `frontend/src/services/securityService.ts`
- `frontend/src/services/profileService.ts`
- `frontend/src/types/profile.ts`
- `frontend/src/types/roles.ts`
- `frontend/src/components/security/`
- `backend/src/types/profile.ts`
- `backend/src/types/roles.ts`
- `backend/src/middleware/authorizeRoles.ts`
- `backend/src/utils/adminAccess.ts`
- `backend/src/utils/adminAccess.test.ts`
- `backend/src/controllers/profile.controller.ts`
- `backend/src/services/profile.service.ts`
- `backend/src/repositories/profile.repository.ts`
- `backend/src/routes/profile.routes.ts`

## Kush pret kë

- Ti pret nga [Flutura](../flutura/DETYRA.md): kush përgjigjet për të dhënat te universiteti.
- Punën tënde e presin: [Elda](../elda/DETYRA.md), [Hana](../hana/DETYRA.md), [Learta](../learta/DETYRA.md), [Albatriti](../albatriti/DETYRA.md), [Elios](../elios/DETYRA.md), [Anila I.](../anila/DETYRA.md), [Vesa](../vesa/DETYRA.md), [Zana](../zana/DETYRA.md). Trego sapo të hyjë në `main`.

## Është gati kur

- [ ] Katër personat që presin e kanë provuar të ndërtojnë mbi tabelat.
- [ ] Studenti e fshin llogarinë vetë, dhe kontrollohet që nuk mbetet asgjë me emrin e tij.
- [ ] Çdo rol i ka provat e veta në server.

## Kujdes

- Pasi tabela hyn në `main`, nuk ndryshohet. Shtohet një skedar i ri. Prandaj tregoja Eldës, Eliosit, Leartës dhe Albatritit para se ta bashkosh.
- Stresi dhe disponimi janë të dhëna shëndetësore: pëlqim i veçantë, ose nuk hapen.

## Fjalia e parë për agjentin tënd

```text
Lexo AGENTS.md, CONTRIBUTING.md, ekipi/README.md dhe ekipi/tringa/DETYRA.md. Unë jam Tringa. Puno vetëm te skedarët që i kam në listë. Para se të shkruash kod, më trego me pak fjalë çka do të bësh dhe çka ekziston tashmë. Nëse diçka nuk është e qartë ose prek pjesën e tjetrit, ndalu dhe më pyet.
```
