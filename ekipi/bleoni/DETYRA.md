# Bleoni: Pyet CampusCare, ndihmësi me AI

**Dega jote:** `bleoni/pyet-ai`  
**Grupi:** Përgjigjet

**Qëllimi:** Studenti pyet shqip dhe merr përgjigje me burim. Kur nuk e gjen, thotë “Nuk e di”.

## Hapi i parë

Mblidh 20 pyetje që studentët i bëjnë vërtet, me përgjigjen e saktë dhe burimin.

Shkruaje te kjo dosje, në skedarin `ekipi/bleoni/hapi-1.md`. Nuk të duhet kod për këtë.

## Çka bën ti

- Kërkimin nëpër dokumentet publike të UMIB-së, me përgjigje që e tregon burimin.
- Provën me 100 pyetje: të sakta, të gabuara, dhe pyetje ku përgjigjja e duhur është “Nuk e di”.
- Kufirin mujor të shpenzimit, dhe çka ndodh kur arrihet.
- Kalimin te mentori kur nuk ka përgjigje.

## Pastaj: AI për mësim

E nis kur e para është në `main`.

- Studenti ia jep një ligjëratë, dhe AI-ja ia shpjegon, ia përmbledh dhe i bën pyetje ushtrimi.
- Vazhdo nga `AIStudyAssistantPage.tsx`, që ekziston.

## Çka nuk bën ti

| Kjo | E ka |
|---|---|
| Lista e fakteve dhe kontrolli i tyre | [Anila I.](../anila/DETYRA.md) |
| Fjalët e krizës dhe kartela e ndihmës | [Flutura](../flutura/DETYRA.md) |
| Ngarkimi i dokumenteve | [Learta](../learta/DETYRA.md) |
| Udhëzuesi i vitit të parë | [Kroni](../kroni/DETYRA.md) |

## Skedarët e tu

Këta i ndryshon vetëm ti. Nëse të duhet diçka jashtë kësaj liste, pyete pronarin.

**Ekzistojnë:**

- `backend/src/modules/ai/`
- `backend/src/modules/ask/ask.match.ts`
- `backend/src/modules/ask/ask.routes.ts`
- `backend/src/modules/ask/ask.text.ts`
- `backend/src/modules/ask/ask.test.ts`
- `frontend/src/pages/AskPage.tsx`
- `frontend/src/services/askService.ts`
- `frontend/src/types/ask.ts`
- `frontend/src/pages/AIStudyAssistantPage.tsx`
- `frontend/src/services/aiService.ts`
- `frontend/src/types/ai.ts`

## Kush pret kë

- Ti pret nga [Flutura](../flutura/DETYRA.md): ofruesi i AI-së, që ende nuk është zgjedhur.
- Ti pret nga [Anila I.](../anila/DETYRA.md): faktet e kontrolluara nga dy veta.

## Është gati kur

- [ ] 100 pyetje të vërteta kalojnë pa asnjë datë të shpikur.
- [ ] Çdo përgjigje e ka linkun e burimit.
- [ ] Pyetja për krizë kapet para se të shkojë te AI-ja.

## Kujdes

- Bisedat, kërkesat pa emër, stresi dhe disponimi nuk i jepen kurrë AI-së.
- Çelësi i AI-së nuk hyn në kod, në PR dhe as në bisedë. Atë e vendos Flutura.
- `ai.safety.ts` dhe `ask.safety.ts` nuk i ndryshon pa Fluturën.

## Fjalia e parë për agjentin tënd

```text
Lexo AGENTS.md, CONTRIBUTING.md, ekipi/README.md dhe ekipi/bleoni/DETYRA.md. Unë jam Bleoni. Puno vetëm te skedarët që i kam në listë. Para se të shkruash kod, më trego me pak fjalë çka do të bësh dhe çka ekziston tashmë. Nëse diçka nuk është e qartë ose prek pjesën e tjetrit, ndalu dhe më pyet.
```
