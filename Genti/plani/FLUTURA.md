# Flutura: muzeu, databaza dhe bashkimi i PR-ve

**Qëllimi:** muzeu është gati për jurinë, edhe pa 3D. Çka hyn në `main` punon live.

Muzeu M0 është tashmë live (PR #9). Këtu është çka i duhet para pitch-it. Nuk prek skedarët e 3D-së: ata i sjell Genti në PR-në e vet.

| Kur | Çka |
|---|---|
| E enjte | FL1 databaza dhe PR #3, FL2 llogaritë |
| E premte | FL3 vendi për 3D, FL4 përmbajtja |
| E shtunë | FL5 telefoni dhe QR, FL6 vendimi për AI-në, bashkimi i PR-ve |
| E diel | FL7 demo gati |

**Renditja kur bashkohen PR-të**
1. PR me ndryshim në databazë: **së pari** `npm run migrate` në prodhim, **pastaj** merge. Vlen për PR #3 (`012`) dhe Njoftimet (`013`).
2. Merge në `main` del live menjëherë. Pas çdo merge: hyrja, një kërkesë, `/muzeu`.
3. Një PR në një kohë. Nëse diçka prishet: `Revert` në GitHub, pastaj e rregullojmë në qetësi.
4. **Nga e shtuna në 22:00 nuk bashkohet asgjë**, përveç rregullimit të një gabimi që e ndal demon.
5. Kur je e zënë, review e bën Genti.

## FL1 · Databaza e prodhimit, pastaj merge i PR #3

**Issue:** [#15](https://github.com/fh-umib/CampusCare/issues/15)
<!-- labels: operime,siguri,P1 | day: e enjte -->

**Pse.** PR #3 (aprovimi i mentorëve) është i aprovuar. Nëse bashkohet para databazës, **askush nuk hyn dot**.

- [ ] Kopje rezervë e databazës, ose degë te Neon
- [ ] `npm run migrate` në prodhim. Duhet të shkruajë `Migration completed: 012_mentor_approval.sql`
- [ ] Merge i PR #3
- [ ] Provë live: hyn studenti, hyn mentori i vjetër, mentori i ri pret aprovimin, admini e aprovon
- [ ] Kontrollohet lista e mentorëve ekzistues, sepse ata mbeten të aprovuar

**Gati kur** të pesë provat kalojnë live. **Këtë e pret Tringa** për Njoftimet.

## FL2 · Llogari të reja për demon, cilësimet e adminit jashtë kodit

**Issue:** [#16](https://github.com/fh-umib/CampusCare/issues/16)
<!-- labels: siguri,backend,P1 | day: e enjte -->

Kodi në planin e backend-it: **B5**. Detajet i dërgon Genti privatisht. Mos i shkruaj këtu.

- [ ] Fjalëkalimi live i adminit është ndërruar
- [ ] Llogari të reja për demon: student, mentor, admin
- [ ] Asnjë email apo fjalëkalim i vërtetë në repo ose në seed
- [ ] Fjalëkalimet ndahen vetëm privatisht

**Gati kur** një person i dytë e konfirmon.

## FL3 · Vendi për 3D-në te faqja e kampusit

**Issue:** [#17](https://github.com/fh-umib/CampusCare/issues/17)
<!-- labels: muzeu,frontend,P1 | day: e premte -->

**Pse.** Ti e bën vendin, Genti e sjell modelin. Kështu punojmë njëkohësisht pa i prekur skedarët e njëri-tjetrit.

**Skedarët e tu:** `frontend/src/pages/museum/MuseumPage.tsx` (`CampusMap`), `museum.css`, dhe një zëvendësues i zbrazët `frontend/src/pages/museum/campus3d/Campus3D.tsx`, që Genti e ndërron.

**Marrëveshja**

```ts
type Campus3DProps = {
  onOpenFimk: () => void; // vizitori zgjodhi FIMK-në, faqja vendos ku shkon
  onFail: (reason: 'no-webgl' | 'load-error' | 'timeout') => void; // shfaqe vizatimin
};
export default function Campus3D(props: Campus3DProps);
```

- [ ] Ngarkohet me `React.lazy`, vetëm te `/muzeu/kampusi`
- [ ] Vizatimi i sotëm mbetet dhe del kur: 3D-ja është e fikur, thirret `onFail`, ose komponenti rrëzohet (error boundary)
- [ ] Një vlerë e vetme `SHOW_3D` e ndez ose e fik. Tani `false`
- [ ] Butoni "Hyr në FIMK" punon gjithmonë, me 3D dhe pa të
- [ ] Vendi ka lartësi fikse, që faqja të mos kërcejë

**Gati kur:** me `SHOW_3D = false` faqja është si sot. Me `true` dhe një `onFail` provë del vizatimi.

## FL4 · Përmbajtja e muzeut dhe "Hiqe këtë"

**Issue:** [#18](https://github.com/fh-umib/CampusCare/issues/18)
<!-- labels: muzeu,frontend,P1 | day: e premte -->

**Skedarët:** `frontend/src/pages/museum/museumContent.ts`, `MuseumPage.tsx`.

- [ ] Të 5 arritjet krahasohen edhe një herë me lajmin: viti, vendi, emri i garës
- [ ] "Si u ndërtua CampusCare" përmend vetëm atë që punon live
- [ ] **"Hiqe këtë"** te çdo arritje: si kontaktohet ekipi dhe afati 48 orë. Sot mungon. Kontakti duhet të jetë adresë e ekipit, jo personale
- [ ] Asnjë emër personi dhe asnjë foto pa leje
- [ ] Një fjali te hyrja: ky është prototip i studentëve, jo faqe zyrtare e UMIB-së

**Gati kur** një person i dytë i ka hapur të gjitha linket.

## FL5 · Muzeu në telefon dhe QR-ja e pitch-it

**Issue:** [#19](https://github.com/fh-umib/CampusCare/issues/19)
<!-- labels: muzeu,P1 | day: e shtunë | needs: FL3, FL4 -->

Në pitch juria e skanon QR-në. Aty nuk ka provë të dytë.

- [ ] QR te slide-i hap `https://campuscare-platform.vercel.app/muzeu` pa llogari dhe pa pyetje për ngjyrat
- [ ] Provuar në Android dhe iPhone, me internet telefoni, jo vetëm me WiFi
- [ ] Skanohet nga 4–5 metra në projektor
- [ ] Rruga e plotë: hyrja → kampusi → FIMK → projekti → një nga tri dyert
- [ ] Dikush jashtë ekipit e provon pa ndihmë. Ku ndalet, aty rregullojmë
- [ ] Pamje të ruajtura të çdo hapi, nëse bie interneti

**Gati kur** dy telefona e kryejnë rrugën pa ndihmë.

## FL6 · Llogaria e AI-së: po ose jo

**Issue:** [#20](https://github.com/fh-umib/CampusCare/issues/20)
<!-- labels: operime,P2 | day: e shtunë, 18:00 -->

Asistenti i Anilës (A4) punon **edhe pa AI**: i gjen faktet me kërkim dhe e tregon burimin. AI-ja vetëm e kupton më mirë pyetjen. Prandaj kjo nuk e ndal më pitch-in.

- [ ] Vendos kush e hap llogarinë. Me kufi mujor shpenzimi
- [ ] Çelësi vetëm te Render dhe në `.env`, kurrë në repo ose në chat
- [ ] Pa çelës: "AI Study Assistant" fshihet nga menuja para demos

**Vendimi në 18:00:** A4 i kalon 20 pyetjet → asistenti prin në demo. Nuk i kalon → prijnë Njoftimet.

## FL7 · Demo gati: zgjimi, video rezervë, ngrirja

**Issue:** [#21](https://github.com/fh-umib/CampusCare/issues/21)
<!-- labels: operime,P1 | day: e diel | needs: FL5 -->

- [ ] E shtunë në mbrëmje: prova e plotë e pitch-it me kronometër, në laptopin e pitch-it
- [ ] Video rezervë e krejt demos, e ruajtur **në laptop**, jo vetëm online
- [ ] Llogaritë e demos të hyra paraprakisht në dy dritare
- [ ] Të dhënat e demos: pa emra të vërtetë, pa tekst prove
- [ ] 10 minuta para pitch-it: hapet `/api/health` dhe një kërkesë. Kërkesa e parë ka marrë 17–27 sekonda
- [ ] Në pitch nuk themi "plotësisht anonime" nëse T1 nuk është live

**Gati kur** ngarkimi i parë para pitch-it është nën 3 sekonda.
