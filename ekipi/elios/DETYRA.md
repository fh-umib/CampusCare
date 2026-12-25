# Elios: Orari në kalendarin e telefonit

**Dega jote:** `elios/kalendari`  
**Grupi:** Përditë

**Qëllimi:** Me një klikim, ligjëratat, provimet dhe afatet hyjnë në kalendarin e telefonit.

## Hapi i parë

Shtoje orarin tënd të një jave në kalendarin e telefonit. Shëno çka të duhej: ora, salla, lënda, kujtesa.

Shkruaje te kjo dosje, në skedarin `ekipi/elios/hapi-1.md`. Nuk të duhet kod për këtë.

## Çka bën ti

- Kalendarin si skedar `.ics` dhe si link që përditësohet vetë.
- Orën e saktë edhe kur ndërron ora verore dhe dimërore (zona `Europe/Tirane`, me të njëjtën orë si Kosova).
- Linkun personal që nuk e hamend dot dikush tjetër, dhe një buton për ta ndërruar.

## Pastaj: Faqja e provimeve

E nis kur e para është në `main`.

- Data, ora dhe salla e çdo provimi, me numërimin e ditëve që kanë mbetur.
- Formulari ku stafi i shkruan provimet, me të njëjtat rregulla si orari i Eldës.

## Çka nuk bën ti

| Kjo | E ka |
|---|---|
| Orari i ligjëratave dhe faqja “Sot” | [Elda](../elda/DETYRA.md) |
| Tabelat | [Tringa](../tringa/DETYRA.md) |
| Paraqitja e provimeve, sepse ajo mbetet te SMU | Askush |

## Skedarët e tu

Këta i ndryshon vetëm ti. Nëse të duhet diçka jashtë kësaj liste, pyete pronarin.

**I krijon ti:**

- `backend/src/modules/calendar/`
- `backend/src/modules/exams/`
- `frontend/src/pages/ExamsPage.tsx`
- `frontend/src/components/calendar/`

## Kush pret kë

- Ti pret nga [Tringa](../tringa/DETYRA.md): tabelat e orarit dhe të provimeve.
- Ti pret nga [Elda](../elda/DETYRA.md): leximi i orarit nga serveri.

## Është gati kur

- [ ] Orari hapet saktë në një iPhone dhe në një Android të vërtetë.
- [ ] Kur ndryshon salla, ndryshon edhe në kalendar.

## Kujdes

- Kalendari akademik ka vetëm afatet, jo orarin e provimeve. Mos shkruaj datë provimi pa burim.

## Fjalia e parë për agjentin tënd

```text
Lexo AGENTS.md, CONTRIBUTING.md, ekipi/README.md dhe ekipi/elios/DETYRA.md. Unë jam Elios. Puno vetëm te skedarët që i kam në listë. Para se të shkruash kod, më trego me pak fjalë çka do të bësh dhe çka ekziston tashmë. Nëse diçka nuk është e qartë ose prek pjesën e tjetrit, ndalu dhe më pyet.
```
