# CampusCare: përmbledhja e UPSHIFT-it

21 dhjetor 2026. Punëtoria u mbajt në Mitrovicë, 18–20 dhjetor 2026. Ky dokument e mbyll atë fazë: çka ndërtuam, çka punon dhe çka mbetet hapur. Plani për vitin 2027 është te [`PLANI-2027.md`](PLANI-2027.md).

`main` është në `466c3e3`. Më 21 dhjetor, faqja kryesore, `/muzeu/fimk`, `/njoftimet`, `/pyet` dhe backend-i u hapën pa gabim.

| | Adresa |
|---|---|
| Aplikacioni | https://campuscare-platform.vercel.app |
| Muzeu dhe kampusi 3D | https://campuscare-platform.vercel.app/muzeu |
| Pitch-i | [`pitch/PITCH.md`](pitch/PITCH.md) |

## Çka ndërtuam

36 PR të bashkuara, 130 nga 130 teste të backend-it kalojnë.

| Pjesa | Çka punon sot | Kufiri i sotëm |
|---|---|---|
| **Njoftimet** | Lënda, data, salla dhe burimi. Ndryshimi ruan çka ishte më parë, dhe anulimi mbetet në listë | Nuk ka fakultet te njoftimi. Nuk ka njoftim në telefon |
| **Pyet** | Përgjigjet nga faktet e kalendarit, me burim. Kur nuk e di, thotë "Nuk e di" | Faktet për SMU-në dhe arritjet presin kontrollin e dytë, prandaj live nuk shfaqen ende |
| **Ndihma** | Kërkesa anonime, bisedë me mentorin, karta e ndihmës kur njihen fjalë krize | Karta nuk ka ende numra, sepse asnjë kontakt nuk është konfirmuar |
| **Muzeu** | Historia e FIMK-së nga viti 1961 dhe 7 arritje, secila me burim | Vetëm FIMK-ja |
| **Kampusi 3D** | Kampusi, filmi deri te hyrja dhe zgjedhja e fakultetit | Fakulteti Ekonomik është "së shpejti". Të tjerët nuk janë ende |
| **Siguria** | Mentorët presin aprovimin, administratori nuk e sheh tekstin e kërkesës, hyrja ka kufi provash | Shih "Para studentëve të vërtetë" |
| **Qasshmëria** | Butoni "Aa" për shkronja dhe kontrast, rruga me tastierë | Lexuesi i ekranit nuk është provuar në telefon të vërtetë |

## Kush çka bëri

| Kush | Çka |
|---|---|
| **Flutura** | Udhëheqja, review dhe merge, databaza dhe publikimi, siguria, prezantimi |
| **Genti** | Plani, kampusi 3D, filmi, kontrolli i versionit final |
| **Tringa** | Aprovimi i mentorëve, faqja kryesore, muzeu, qasshmëria |
| **Anila** | Pyet, faktet, Njoftimet dhe Ndihma në faqe, tekstet shqip, materialet në letër |
| **Greza** | Puna pa kod dhe materialet në letër |

## Çka mbetet hapur

### Këtë javë

- [ ] **Flutura:** ndërro fjalëkalimin e databazës në Neon dhe përditëso `DATABASE_URL` në Render
- [ ] **Flutura:** shëno këtu rezultatin e pitch-it dhe çka tha juria
- [ ] **Flutura:** konfirmo a u provua live rruga e studentit të ri: regjistrimi, hyrja, kërkesa te Ndihma (#74)
- [ ] **Ekipi:** vendos për fotot nga umib.net. Sot janë në muze me burim, por pa leje me shkrim
- [ ] **Flutura:** mbyll #21, #62, #64, #69, #74 dhe #77 pasi pikat e mbetura të kalojnë te plani

### Para studentëve të vërtetë

Këto i gjetëm duke e krahasuar kodin me listat tona. Pa to nuk hapet asnjë pilot:

| Çka mungon | Pse duhet |
|---|---|
| Pëlqimi dhe njoftimi i privatësisë te regjistrimi | Ruajmë llogari dhe kërkesa të ndjeshme |
| "Fshije llogarinë time" | Studenti duhet të mund të largohet |
| Kthimi i fjalëkalimit me email | Sot nuk dërgojmë asnjë email. Kush e harron fjalëkalimin, mbetet jashtë |
| Verifikimi që llogaria është e një studenti | Sot regjistrohet kushdo |
| Kontakte ndihme të konfirmuara | Karta e ndihmës është pa numra |
| Një listë e vetme e fjalëve të krizës | Pyet dhe Ndihma përdorin dy lista të ndara (#63) |
| Server që nuk fle | Më 21 dhjetor kërkesa e parë zgjati 15 sekonda |
| Kopje rezervë e provuar | Kopja e 19 dhjetorit fshihet vetë pas 7 ditësh |
| Shembujt "Shembull" jashtë Njoftimeve | Studenti nuk duhet t'i marrë për të vërtetë |

### Pamja dhe tekstet

- Paneli, Si ndihesh, Të humburat, Aftësitë, Hakatone, Profili dhe faqet e adminit janë ende pjesërisht në anglisht (#77)
- Kartat e ngushta te "Si ndihesh" dhe "Stresi i provimeve" (#77)
- Shkronjat e Njoftimeve, Pyet dhe hyrjes ndryshojnë nga faqja kryesore (#77)

### Numrat që nuk i kemi

Anketa, intervistat dhe matja "Viber kundrejt CampusCare" nuk kanë rezultate në repo. Pa to nuk mund të themi sa ndihmon CampusCare. Matja bëhet para pilotit, që të kemi me çka ta krahasojmë.
