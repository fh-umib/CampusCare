# Hapi 1: tabelat për një lëndë me orar, dhe çka ruajmë për një student

**Gjendja:** tetë tabelat e para janë bërë me kod: fakultetet, programet, lëndët, lëndët e programit, semestrat, lënda në semestër, programi i studentit dhe regjistrimi. Të tjerat janë ende propozim. I shohin Elda, Eliosi, Learta dhe Albatriti para se të bëhen, sepse pasi hyn në `main` tabela nuk ndryshohet më.

## 1. Vizatimi

```mermaid
erDiagram
    faculties ||--o{ programs : "ka"
    programs ||--o{ program_courses : "ka"
    courses ||--o{ program_courses : "mësohet te"
    courses ||--o{ course_offerings : "mbahet në"
    semesters ||--o{ course_offerings : "ka"
    course_offerings ||--o{ course_groups : "ndahet në"
    course_offerings ||--o{ enrolments : "ka studentë"
    users ||--o{ enrolments : "regjistrohet"
    users ||--o| student_programs : "studion te"
    programs ||--o{ student_programs : "ka"
    course_offerings ||--o{ schedule_slots : "ka orar"
    course_groups |o--o{ schedule_slots : "për grupin"
    rooms |o--o{ schedule_slots : "mbahet te"
    schedule_slots ||--o{ schedule_changes : "ndryshon"
    course_offerings ||--o{ exams : "ka provim"
    rooms |o--o{ exams : "mbahet te"
```

**Ideja kryesore:** lënda (`courses`) është e njëjtë çdo vit. Ajo që ndryshon është lënda **në një semestër** (`course_offerings`). Orari, provimet, regjistrimi, biseda dhe dokumentet lidhen me këtë të dytën, që viti i ri të mos përzihet me të vjetrin.

## 2. Tabelat

Çdo tabelë ka edhe `id`. Fusha me “?” mund të mbetet bosh.

| Tabela | Çka ruan | Fushat |
|---|---|---|
| `faculties` | Fakultetet | kodi, emri |
| `programs` | Programet | fakulteti, emri, niveli (bachelor, master), plani i studimit (p.sh. “2022” ose “2026-2031”), sa semestra?, shembull |
| `courses` | Lëndët | emri, kodi?, ECTS?, shembull |
| `program_courses` | Cila lëndë është te cili program | programi, lënda, semestri i studimit, obligative ose zgjedhore |
| `semesters` | Semestrat | viti akademik, dimëror ose veror, fillon, mbaron? |
| `course_offerings` | Lënda në një semestër | lënda, semestri |
| `course_groups` | Grupet | lënda në semestër, emri, ligjëratë ose ushtrime |
| `rooms` | Sallat | kodi si te dera, ndërtesa, kati, lloji, si arrihet?, a arrihet me karrocë? |
| `student_programs` | Ku studion studenti | studenti, programi, viti i studimit |
| `enrolments` | Lëndët e studentit | studenti, lënda në semestër, kur u konfirmua?, kush e konfirmoi?. Më vonë: grupi i ligjëratës?, grupi i ushtrimeve? |
| `schedule_slots` | Orari i javës | lënda në semestër, grupi?, lloji, dita, fillon, mbaron, salla?, ligjëruesi?, vlen prej, vlen deri, burimi?, shembull |
| `schedule_changes` | Ndryshimi për një datë | ora e orarit, data, anuluar ose zhvendosur, data, ora dhe salla e re?, shënim?, kush e shkroi?, kur |
| `exams` | Provimet | lënda në semestër, afati, data dhe ora, sa zgjat?, salla?, burimi?, shembull |

“Burimi” tregon nga erdhi orari ose provimi, për shembull linku te umib.net.

“Kush e shkroi” mbetet bosh kur fshihet llogaria e atij personi. Ndryshimi i orarit mbetet, dhe llogaria mund të fshihet.

### Një shembull

Krejt këto të dhëna janë të shpikura, vetëm që të shihet si lidhen.

| Hapi | Shembull |
|---|---|
| Lënda | “Shembull: Lënda A”, te një program i FIMK-së, semestri 3 |
| Në semestër | 2026/27, dimëror |
| Orari | e hënë, 09:00 – 10:30, ligjëratë, salla `SH-1` |
| Ndryshimi | vetëm për një të hënë: salla bëhet `SH-2` |
| Çka sheh studenti te “Sot” | Lënda A, 09:00, `SH-2`, me shenjën “ndryshuar” |

Orari i javës nuk preket kur ndryshon një ditë. Ndryshimi shkruhet si rresht i ri, prandaj historia mbetet vetë.

## 3. Rolet

Sot një llogari ka një rol: `student`, `mentor` ose `admin`. Na duhen edhe përfaqësues, moderator dhe staf.

**Vendosur me Fluturën:** `users.role` mbetet siç është, dhe shtohet një tabelë `role_assignments`: personi, roli (përfaqësues, moderator, staf), për cilin fakultet, program ose lëndë, kush ia dha?, prej kur dhe deri kur.

- Përfaqësuesi mbetet student. Me një rol të vetëm do të duhej të zgjidhnim njërin.
- Stafi i një fakulteti e ndryshon vetëm orarin e atij fakulteti.
- Roli merret mbrapsht pa e prekur llogarinë.
- “Kush ia dha” mbetet bosh kur fshihet llogaria e atij që e dha. Roli mbetet.

- Moderatori është gjithmonë për një lëndë, jo për krejt programin.
- Roli për një program ose fakultet vlen edhe për lëndët brenda tij.
- Rolet i jep dhe i merr vetëm administratori, dhe çdo herë shkruhet te historia e veprimeve.
- Administratori e bën këtë te “Përdoruesit”: e hap personin, pastaj “Rolet shtesë”.

**Kush është vërtet në lëndë:** studenti i zgjedh vetë lëndët, pastaj përfaqësuesi e konfirmon. Kur lënda nuk ka përfaqësues, e bën administratori. Bisedat dhe dokumentet thërrasin `catalogService.isConfirmed(userId, offeringId)`, jo `isEnrolled`.

**Si e kontrollon moduli yt rolin:** thirre te serveri `roleAssignmentsService.hasRoleForOffering(userId, 'moderator', offeringId)` nga `backend/src/modules/adminUsers/`. Për krejt fakultetin është `hasRoleForFaculty`. Rolet e veta studenti i lexon te `/api/catalog/me/roles`.

## 4. Çka ruajmë sot për një student

E lexuar nga tabelat që janë në `main`.

| Çka | Ku | Pse | Kur fshihet llogaria |
|---|---|---|---|
| Emri, emaili, fjalëkalimi i koduar, roli | `users` | Hyrja | Fshihet |
| Viti, drejtimi, arsyeja e anëtarësimit, çfarë ndihme do | `user_profiles` | Profili | Fshihet |
| Rolet: përfaqësues, moderator ose staf, për ku dhe prej kur deri kur | `role_assignments` | Kush çka mund të bëjë | Fshihet |
| Aftësitë, niveli, a është i lirë | `student_skills` | Harta e aftësive | Fshihet |
| **Stresi:** niveli, lënda, shënimi | `stress_records` | Studenti e përcjell veten | Fshihet |
| **Disponimi** dhe shënimi | `mood_records` | Studenti e përcjell veten | Fshihet |
| Kërkesat për ndihmë dhe përgjigjet | `help_requests`, `help_replies` | Ndihma nga mentori | Fshihet |
| Biseda me mentorin | `support_conversations`, `support_messages` | Ndihma nga mentori | Fshihet |
| Bisedat me ndihmësin AI dhe sa përdoret | `ai_conversations`, `ai_messages`, `ai_usage_daily` | Historia dhe kufiri ditor | Fshihet te ne |
| Njoftimet dhe cilat janë lexuar | `notifications`, `notification_reads` | Njoftimet | Fshihet |
| Sendet e humbura që i ka lajmëruar | `lost_found_items` | Kthimi i sendit | Fshihet |
| Interesimi për ngjarje, ekipet dhe mesazhet e ekipit | `event_interests`, `event_teams`, `event_team_members`, `event_team_messages` | Hackathonet | Fshihet. Ekipin e merr anëtari më i vjetër, dhe emri, përshkrimi, qëllimi dhe shënimi i ekipit mbeten; ekipi pa anëtarë të tjerë fshihet |
| Veprimet: hyrja, ndryshimi i profilit, regjistrimi i stresit ose i disponimit | `audit_logs` | Siguria dhe historia e vet studentit | Fshihet |

**Jashtë databazës sonë:**

- Pyetja për ndihmësin AI dhe deri në tetë mesazhet e fundit të bisedës shkojnë te OpenAI. Emrin dhe emailin nuk ia dërgojmë, por studenti mund t'i shkruajë vetë në tekst.
- Pyetjet te “Pyet CampusCare” nuk ruhen.
- Në shfletues ruhen hyrja, pamja, lëndët e zgjedhura te Njoftimet, njoftimet e fundit dhe rezultati i hartës së aftësive.

**Janë bërë:** te `/privatesia` studenti i shkarkon të dhënat e veta dhe e fshin llogarinë me fjalëkalim. Llogaritë e mentorëve dhe të administratorëve nuk fshihen aty.

**Çka mungon sot:** pëlqimi, njoftimi i privatësisë dhe një afat sa kohë i mbajmë të dhënat.

**Kur shton tabelë me `users(id)`:** shkruaj `ON DELETE CASCADE` ose `SET NULL`. Pa këtë, llogaria nuk mund të fshihet dhe testi ndalet. Shtoje tabelën edhe te shkarkimi, në `backend/src/modules/privacy/privacy.repository.ts`.

### Çka shtojnë tabelat e reja

Për studentin shtohen vetëm programi, viti dhe lëndët me grupin. Nuk ruajmë nota, numër personal, adresë ose pagesa. Kur fshihet llogaria, fshihen edhe këto.

### Çka duhet rregulluar te privatësia

1. Stresi dhe disponimi trajtohen si të dhëna shëndetësore: pëlqim i veçantë, ose nuk hapen.
2. Teksti pa emër mund ta tregojë prapë personin. Prandaj te fshirja hiqet krejt, jo vetëm emri.

## 5. Pyetjet para se ta bëj kodin

**Elda**
1. A mjafton një orar javor me ndryshime për data të veçanta? A ka lëndë që mbahen çdo të dytën javë?
2. A mund ta ketë e njëjta orë dy grupe ose dy salla?

**Eliosi**
1. A mbahet një provim në disa salla njëherësh?
2. A të duhet gjithmonë ora e mbarimit, apo mjafton sa zgjat?

**Learta**
1. A i lidhim dokumentet me lëndën në semestër, që të dihet viti akademik?
2. A duhet t'i shohë studenti edhe dokumentet e viteve të kaluara?

**Albatriti** (u përgjigj)
1. Një bisedë për krejt lëndën në atë semestër. Bisedat për grupe shtohen më vonë, nëse duhen.
2. Moderatori është për një lëndë, jo për krejt programin.

**Hana**
1. Te njoftimet lënda sot është vetëm tekst. A e lidhim me lëndën në semestër?

**Vesa**
1. A përsëritet i njëjti kod salle në të dy ndërtesat? Propozimi im: kodi është i vetëm brenda ndërtesës.

**Zana**
1. U vendos: studenti i zgjedh vetë lëndët, dhe përfaqësuesi e konfirmon. Hyrja vetëm i ruan te `enrolments`, pa konfirmim.

**Flutura** (u përgjigj)
1. Rolet: po, në tabelë të veçantë.
2. Kush përgjigjet për të dhënat: Flutura e pyet universitetin. Tabelat nuk e presin këtë.
3. Programi shembull: “Shkenca Kompjuterike dhe Inxhinieri”, i shënuar “Shembull”.

## 6. Pastaj

1. PR-ja e parë: tetë tabelat, leximi i tyre dhe një program i shënuar “Shembull”.
2. I mbledh përgjigjet dhe e ndreq vizatimin.
3. Skedari i dytë: orari, ndryshimet, provimet, sallat dhe grupet.
4. PR për rolet.
5. PR për privatësinë.

Te databaza e vërtetë nuk lëshoj asgjë. Atë e bën Flutura pasi ta kontrollojmë.
