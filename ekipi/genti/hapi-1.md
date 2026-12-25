# Hapi 1: mbyllja e #83

**Qëllimi:** hyrja e Objektit 1 del në faqe me video të pastër, dhe dimë që punon në telefon të vërtetë.

## Çka është gati

- Shtypen të dy ndërtesat, dhe secila e ka videon e vet.
- Pas videos zgjidhet fakulteti. Hapet vetëm FIMK-ja, të tjerat tregojnë "së shpejti".
- Modeli për telefon është 5,2 MB, më parë ishte 9,2 MB.
- Provat e qasshmërisë dhe të vizitës kalojnë në katër madhësi ekrani, në kompjuter.
- Skena, rruga e kamerës dhe katër pamje prove në cilësi të plotë janë gati.

## Çka mbetet

### 1. Videoja përfundimtare

Ajo që është tani është provë, më e butë dhe me më shumë zhurmë.

- [ ] Laptopi në rrymë, gjumi i fikur. Sipas provës zgjat rreth 7 orë e gjysmë. Nëse ndalet, vazhdon aty ku mbeti.
- [ ] Në dosjen `CampusCare-3D`: `.\work\render_film2.cmd`
- [ ] Prit deri sa te `work/film2.log` të shkruajë **ASSEMBLED** dhe **END**.
- [ ] Lësho katër komandat te `REPORT-5.md`, pjesa "Owner handoff": publikimi, ndërtimi, vizita dhe telefoni vertikal. Ndalu nëse njëra dështon.
- [ ] Shikoje videon nga fillimi në fund, dhe lexoje tabelën shkronjë për shkronjë.

### 2. Prova në telefon të vërtetë

Një Android dhe një iPhone, me internet celular, jo Wi-Fi.

| Çka provohet | Android | iPhone |
|---|---|---|
| `/muzeu` hapet, dhe shihet diçka derisa ngarkohet | | |
| Kampusi rrotullohet me gisht | | |
| Shtypet Objekti 2, videoja luan, zgjidhet FIMK-ja | | |
| Shtypet Objekti 1, videoja luan, dalin katër fakultetet | | |
| Butoni që e ndal lëvizjen | | |
| Kthimi prapa nga video dhe nga salla | | |
| "Hyr direkt në muze, pa kampusin 3D" | | |
| Telefoni kthehet anash | | |

Shkruaj edhe modelin e telefonit dhe sa zgjati hapja.

### 3. Konfirmimi në vend

- [ ] A quhet vërtet "Objekti 1"?
- [ ] Cili fakultet është në cilën ndërtesë? Tani kemi shkruar:
  - **Objekti 2:** FIMK, Ekonomik
  - **Objekti 1:** Juridik, Gjeoshkenca, Teknologji Ushqimore, Edukim

Nëse ndryshon, ndërrohet një rresht te `frontend/src/pages/museum/campus3d/faculties.ts`.

### 4. Mbyllja

- [ ] `main` bashkohet te dega e #83, që t'i dalin kontrollet e reja.
- [ ] #83 del nga *Draft* dhe Flutura e shikon.

**Kujdes me radhën:** pasi të hyjë `main`, dega nuk merr më faqe prove, sepse nuk e ka `pamje-` në emër. Prova në telefon bëhet para kësaj, ose në një degë `genti/pamje-objekti-1`. Faqja e provës kërkon hyrje në Vercel, prandaj për telefona të tjerë i kërkohet Fluturës një link i hapur.

## Pikat e dobëta që i dimë

- Thellësia e platformës, pjerrësia e rampës dhe dyert e brendshme të Objektit 1 janë vlerësuar nga fotot.
- Videoja është e gjerë, prandaj në telefon vertikal priten anët.
- Disa pemë ndryshojnë vend mes modelit dhe videos.
