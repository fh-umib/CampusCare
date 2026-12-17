# Genti: kampusi në 3D

**Qëllimi:** FIMK-ja dhe kampusi në 3D te `/muzeu/kampusi`. Vizitori fluturon mbi kampus, zbret te FIMK-ja, e prek dhe hyn në muze.

**Si:** e gjithë puna i jepet GPT-6.3 Astra në Codex **njëherësh**, me qëllimin e plotë te [`codex/GOAL.md`](codex/GOAL.md). Modeli bëhet një herë në Blender dhe del si një skedar `.glb`. Three.js vetëm e shfaq atë skedar, nuk ndërtohet dy herë. E kontrollojmë në fund.

**Nëse s'është gati të shtunën në mbrëmje:** mbetet vizatimi që është sot te `/muzeu/kampusi`, dhe në pitch tregojmë videon e fluturimit, nëse ajo ka dalë mirë.

| Kur | Çka |
|---|---|
| E enjte / e premte në mëngjes | G1 fotot, G2 përgatitja |
| E premte | G3 niset Astra |
| E shtunë | G4 kontrolli, PR-ja, vendimi në mbrëmje |

Përveç kësaj: ia dërgoj Fluturës dhe Tringës privatisht detajet e sigurisë, dhe ndihmoj me review kur Flutura është e zënë.

## G1 · Fotot e FIMK-së dhe konfirmimi i ndërtesës

**Issue:** [#11](https://github.com/fh-umib/CampusCare/issues/11)
<!-- labels: muzeu,3D,P1 | day: e premte në mëngjes -->

**Pse.** Videoja e UMIB-së i tregon pjesën e përparme, të pasme dhe kulmin. Nuk i tregon dy muret anësore dhe detajet afër tokës. Fotot e mia fitojnë mbi çdo foto tjetër.

**Çka bëj**
- [ ] Konfirmoj në vend: FIMK-ja është ndërtesa **mes** objektit të madh 6-katësh dhe Rektoratit (kështu thotë harta)
- [ ] Muri anësor nga objekti i madh, i tëri
- [ ] Muri anësor në anën tjetër, i tëri
- [ ] Pjesa e përparme nga larg, e tëra në një foto
- [ ] Hyrja: nga 10 m dhe nga afër (shkallët, rampa, shtyllat, dyert, tabela)
- [ ] Nga afër: paneli i kuq, guri krem, xhami
- [ ] Pjesa e pasme me aneksin prej druri
- [ ] I vendos te `CampusCare-3D/refs/genti/` në laptop

**Rregulla.** Telefoni horizontal, dritë dite, pa njerëz dhe pa targa. Fotot mbeten në laptop, nuk hyjnë në repo.

**Gati kur** dosja ka së paku dy muret anësore dhe hyrjen. Pa to puna nis gjithsesi, dhe muret anësore hamendësohen.

## G2 · Përgatitja e dosjes për Codex

**Issue:** [#12](https://github.com/fh-umib/CampusCare/issues/12)
<!-- labels: muzeu,3D,P1 | day: e premte -->

**Çka është gati:** `GOAL.md`, të dhënat e kampusit në metra, 18 foto referuese (vetëm në laptop) dhe kontrolli automatik `check_glb.py`, i provuar me një skedar të mirë dhe një të keq. Blender 5.3.1 punon brenda Codex-it.

**Çka mbetet**
- [ ] Kopje e veçantë e repos te `CampusCare-3D/site`, dega `genti/kampusi-3d` nga `main`
- [ ] Shtohet **një paketë** në `frontend`: `three` (mrdoob/three.js, MIT), dhe `@types/three` vetëm për zhvillim
- [ ] Lint dhe build kalojnë para se të nisë Astra
- [ ] Fotot e G1 janë në vend

**Gati kur** komanda e G3 mund të niset pa asnjë hap tjetër.

## G3 · Astra e ndërton kampusin, njëherësh

**Issue:** [#13](https://github.com/fh-umib/CampusCare/issues/13)
<!-- labels: muzeu,3D,P1 | day: e premte | needs: G2 -->

**Nisja** (PowerShell):

```powershell
codex -C "$HOME\Desktop\Programming\Projects\CampusCare-3D" -m gpt-6.3-astra -c model_reasoning_effort="high" -s workspace-write -a never --disable computer_use --disable browser_use_external --disable apps
```

Pastaj brenda Codex-it:

```text
/goal Read GOAL.md in this folder and finish everything in it. The goal is complete only when every box in section 9 is true.
```

**Pse me këto cilësime.** Shkruan vetëm në dosjen e vet, pa internet, pa e prekur ekranin ose shfletuesin. Nuk ndalet për të pyetur.

**Nëse ndalet:** `/goal resume`. Progresi është te `PROGRESS.md`, prandaj nuk fillon nga e para. Nëse mbarohet limiti i përdorimit, mbetet versioni i fundit i mirë te `out/campus.glb`.

**Çka del:** `campus.glb`, video fluturimi 12–15 s, një foto kryesore, pjesa për faqen në Three.js dhe `REPORT.md` me çka nuk u testua.

**Gati kur** të gjitha kutitë e pjesës 9 në `GOAL.md` janë të vërteta.

## G4 · Kontrolli në fund, PR-ja dhe vendimi i së shtunës

**Issue:** [#14](https://github.com/fh-umib/CampusCare/issues/14)
<!-- labels: muzeu,3D,P1 | day: e shtunë | needs: G3, FL3 -->

- [ ] `check_glb.py` kalon kur e nis unë, jo vetëm sipas raportit
- [ ] Krahas fotos: a e njeh FIMK-në dikush që nuk e ka parë modelin?
- [ ] Provuar në një telefon Android, një iPhone dhe laptopin e pitch-it
- [ ] Prekja e FIMK-së hap `/muzeu/fimk`; faqja lëviz me një gisht
- [ ] Me internet të ngadaltë ose pa WebGL del vizatimi, jo faqe e zbrazët
- [ ] Faqet e tjera të CampusCare nuk e shkarkojnë `three` (kontrollohet te build)
- [ ] Asnjë foto e UMIB-së apo logo në PR
- [ ] PR nga `genti/kampusi-3d`, review nga Flutura

**Vendimi, e shtunë në mbrëmje:** të gjitha po → 3D-ja del live. Ndryshe mbetet vizatimi, dhe videon e përdorim në pitch.
