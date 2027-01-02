# Hysnija: Sondazhet, klubet dhe votimi prove

**Dega jote:** `hysnija/sondazhet`  
**Grupi:** Studentët

**Qëllimi:** Studentët votojnë në sondazhe të shpejta, i gjejnë klubet, dhe votimi prove kalon pa gabime.

## Hapi i parë

Bëj listën e klubeve që ekzistojnë, dhe shkruaj 3 sondazhe që do t'u duheshin studentëve.

Shkruaje te kjo dosje, në skedarin `ekipi/hysnija/hapi-1.md`. Nuk të duhet kod për këtë.

## Çka bën ti

- **1. Sondazhet.** Një student, një përgjigje. Rezultati del pa emra.
- **2. Klubet.** Çdo klub e ka faqen e vet, me një përgjegjës që e ka pranuar.
  - Faqja e parë `/klubet` është gati, me katër klubet e FIMK-së: **Programim**, **Cyber Security**, **Data Science** dhe **Dizajn grafik**. Të dhënat i dha udhëheqja e klubeve më 02.01.2027.
  - Ende nuk dihen: orari i semestrit të ri, sallat dhe data e regjistrimit. Kur të vijnë, ndrysho vetëm `frontend/src/content/clubs.ts`.
  - Klubet e fakulteteve të tjera shtohen kur të kenë burim të sigurt.
- **3. Votimi prove.** Lista e atyre që kanë votuar ruhet ndarë nga votat, që vota të mbetet e fshehtë. Kandidatët janë të shpikur dhe shënohen “Provë”.
- Shiko shembullin e Anila V. te [#54](https://github.com/fh-umib/CampusCare/pull/54) për ide. Mos e merr të gjithë atë degë, sepse është e vjetër.

## Pastaj: Ngjarjet e klubeve

E nis kur e para është në `main`.

- Klubi e shpall ngjarjen, dhe studenti regjistrohet me një prekje.

## Çka nuk bën ti

| Kjo | E ka |
|---|---|
| Hackathonet dhe bursat | [Devletja](../devletja/DETYRA.md) |
| Hyrja me llogari umib.net | [Zana](../zana/DETYRA.md) |
| Grupet e studimit | [Albatriti](../albatriti/DETYRA.md) |

## Skedarët e tu

Këta i ndryshon vetëm ti. Nëse të duhet diçka jashtë kësaj liste, pyete pronarin.

**I krijon ti:**

- `backend/src/modules/polls/`
- `backend/src/modules/clubs/`
- `backend/src/modules/elections/`
- `frontend/src/pages/PollsPage.tsx`
- `frontend/src/pages/TrialVotePage.tsx`

**Ekzistojnë:**

- `frontend/src/pages/ClubsPage.tsx`
- `frontend/src/content/clubs.ts`

## Kush pret kë

- Ti pret nga [Zana](../zana/DETYRA.md): hyrja me umib.net, për votimin prove.
- Ti pret nga [Flutura](../flutura/DETYRA.md): rregullat e zgjedhjeve nga universiteti.

## Është gati kur

- [ ] Një sondazh i vërtetë është kryer.
- [ ] Votimi prove: askush nuk voton dy herë, dhe as administratori nuk sheh kush votoi për kë.
- [ ] Një person tjetër e ka provuar ta thyejë dhe nuk ka mundur.

## Kujdes

- **Zgjedhjet e vërteta nuk bëhen në CampusCare pa vendim të universitetit.** Deri atëherë çdo faqe e votimit e ka fjalën “Provë”.
- Mos përdor emra të kandidatëve të vërtetë.
- Emrat e profesorëve dhe të studentëve që i udhëheqin klubet nuk shkruhen në repo.

## Fjalia e parë për agjentin tënd

```text
Lexo AGENTS.md, CONTRIBUTING.md, ekipi/README.md dhe ekipi/hysnija/DETYRA.md. Unë jam Hysnija. Puno vetëm te skedarët që i kam në listë. Para se të shkruash kod, më trego me pak fjalë çka do të bësh dhe çka ekziston tashmë. Nëse diçka nuk është e qartë ose prek pjesën e tjetrit, ndalu dhe më pyet.
```
