# Elda: Faqja “Sot”

**Dega jote:** `elda/sot`  
**Grupi:** Përditë

**Qëllimi:** Studenti e hap në mëngjes dhe për 20 sekonda e di a mbahet ligjërata dhe ku.

## Hapi i parë

Skico në letër çka do të doje ta shihje vetë në mëngjes. Shkruaj si vjen orari te grupi yt: PDF, Viber, tabela te dera.

Shkruaje te kjo dosje, në skedarin `ekipi/elda/hapi-1.md`. Nuk të duhet kod për këtë.

## Çka bën ti

- Faqen `/sot`: ligjëratat e ditës me orë, sallë dhe grup, dhe një shenjë të qartë kur diçka ndryshon ose anulohet.
- Afatet dhe provimet që afrohen, të lexuara nga pjesët e Eliosit dhe të Hanës.
- Pamjen kur s'ka ligjërata, kur s'ka internet, dhe kur studenti nuk i ka zgjedhur ende lëndët.
- Serverin e orarit: leximin, shkrimin dhe historinë e ndryshimeve.

## Pastaj: Faqja ku fakulteti e shkruan orarin

E nis kur e para është në `main`.

- Një formular i thjeshtë: lënda, dita, ora, salla, grupi, profesori.
- Ndryshimi i sallës ose i orës shkruhet vetëm këtu, dhe del vetë te “Sot”.
- E hap vetëm kush e ka rolin e stafit. Rolin e kontrollon serveri.

## Çka nuk bën ti

| Kjo | E ka |
|---|---|
| Tabelat e lëndëve dhe të orarit | [Tringa](../tringa/DETYRA.md) |
| Provimet dhe kalendari i telefonit | [Elios](../elios/DETYRA.md) |
| Njoftimet dhe dërgimi i tyre në telefon | [Hana](../hana/DETYRA.md) |
| Lista e sallave | [Vesa](../vesa/DETYRA.md) |

## Skedarët e tu

Këta i ndryshon vetëm ti. Nëse të duhet diçka jashtë kësaj liste, pyete pronarin.

**I krijon ti:**

- `frontend/src/pages/TodayPage.tsx`
- `frontend/src/pages/ScheduleEditPage.tsx`
- `frontend/src/components/schedule/`
- `backend/src/modules/schedule/`

## Kush pret kë

- Ti pret nga [Tringa](../tringa/DETYRA.md): tabelat e lëndëve dhe të orarit.
- Ti pret nga [Zana](../zana/DETYRA.md): fakulteti, viti dhe lëndët e studentit.
- Punën tënde e presin: [Elios](../elios/DETYRA.md). Trego sapo të hyjë në `main`.

## Është gati kur

- [ ] Pesë studentë e hapin faqen dhe secili e gjen ligjëratën e radhës për më pak se 20 sekonda.
- [ ] Një ndryshim salle del te “Sot” pa e shkruar dy herë.
- [ ] Me të dhëna shembull duket qartë që janë shembull.

## Kujdes

- Orarin e vërtetë të FIMK-së ende nuk e kemi. Puno me një javë shembull, të shënuar “Shembull”. Mos shpik orar.

## Fjalia e parë për agjentin tënd

```text
Lexo AGENTS.md, CONTRIBUTING.md, ekipi/README.md dhe ekipi/elda/DETYRA.md. Unë jam Elda. Puno vetëm te skedarët që i kam në listë. Para se të shkruash kod, më trego me pak fjalë çka do të bësh dhe çka ekziston tashmë. Nëse diçka nuk është e qartë ose prek pjesën e tjetrit, ndalu dhe më pyet.
```
