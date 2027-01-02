# Modeli i përbashkët i muzeut

**Qëllimi:** një sallë, një kod. Tringa dhe Artiola e mbushin me tekst, pa e prekur kodin.

## Si është sot

- Ka vetëm një sallë: `/muzeu/fimk`, te `MuseumPage.tsx`.
- Përmbajtja e FIMK-së është te `museumContent.ts`, dhe emri i fakultetit është i shkruar aty.
- Gjashtë fakultetet janë tashmë në një listë te `campus3d/faculties.ts`, në degën e #83.

## Si do të jetë

- Adresa `/muzeu/:fakulteti`, me të njëjtat emra si te lista: `fimk`, `ekonomik`, `juridik`, `gjeoshkenca`, `ushqimore`, `edukim`.
- Një skedar përmbajtjeje për çdo fakultet te `frontend/src/pages/museum/content/`. Ata i shkruajnë Tringa (FIMK, Juridik, Ekonomik) dhe Artiola (Gjeoshkenca, Teknologji Ushqimore, Edukim).
- Salla hapet vetëm kur ka përmbajtje të kontrolluar. Deri atëherë mbetet "së shpejti".
- Çdo sallë e ka idenë e vet, por njësoj janë rendi, burimet dhe butoni "Hiqe këtë".

| Salla | Ideja |
|---|---|
| FIMK | Historia dhe muri i arritjeve, është live |
| Juridik | Salla e gjyqit |
| Ekonomik | Banka |
| Gjeoshkenca | Galeria e minierës |
| Teknologji Ushqimore | Laboratori dhe rafti i produkteve |
| Edukim | Galeria e arteve |

Çka kemi për secilën është te [plani i detajuar](../../docs/PLANI-I-DETAJUAR-SHKURT-2027.md).

## Me kë merrem vesh

- **Tringa:** `museumContent.ts` është te skedarët e Tringës, por forma e të dhënave varet nga modeli. E ndajmë bashkë para se të nisë kodi.
- **Anila I.:** kontrolli i dytë i çdo fakti.
- **Kujdes te Edukimi:** sipas konkurseve që i pamë nuk ka pranuar studentë të rinj. Pyetet fakulteti para se të shkruhet salla.

## Hapat kur të nisim

- [ ] Mbyllet #83, sepse aty është lista e fakulteteve
- [ ] Vendoset forma e skedarit të përmbajtjes me Tringën dhe Artiolën
- [ ] FIMK-ja kalon te modeli i ri, pa ndryshuar pamja
- [ ] Hapet salla e dytë, si provë që modeli punon
- [ ] U tregohet Tringës, Artiolës dhe Grezës kur hyn në `main`
