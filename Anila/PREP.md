# CampusCare × UPSHIFT: Anila's prep notes

Prepared 15 Dec 2026 from the `fh-umib/CampusCare` repo (main branch + open PRs #2–#6).
Local clone: `C:\Users\anila\Desktop\UPSHIFT\CampusCare`

---

## 1. The challenge in one look

| | |
|---|---|
| **What** | UNICEF UPSHIFT Mitrovica, a social-innovation programme |
| **Who can join** | Ages **15–24**, the whole Municipality of Mitrovica (every member must be in range) |
| **Apply by** | Wed **16 Dec**. The team has already applied (5 people) |
| **Workshop** | **Fri 18 to Sun 20 Dec**, all five, every day |
| **Prize** | Grants for the best teams. Unconfirmed: "3 projects × 1,000 €" |
| **Values the jury looks for** | A real community problem, inclusion (young people with fewer chances), listening to users, sustainability, teamwork |
| **Not known yet** | Grant size, judging criteria, whether pre-existing code is allowed (Tringa emails `qzhk@umib.net`) |

## 2. The team and your role

| Person | Role |
|---|---|
| Flutura | Tech lead: CI, deploys, merges PRs, live demo |
| Genti | Frontend + UX, Albanian (i18n), demo, 3D map / museum |
| Tringa | Backend, security, QA |
| **Anila (you)** | **Research & content: survey, interviews, Albanian texts.** Marketing plan with Greza |
| Greza | Pitch deck, impact numbers, backup video, budget slide |

So you mostly don't need to code. Your work is **the evidence and the words**. The plan calls your numbers "the number that will convince the jury".

## 3. What is built (the app today)

Live demo: https://campuscare-platform.vercel.app
Stack: React + TypeScript (Vite, Tailwind) · Node/Express · PostgreSQL · JWT auth · realtime chat (sockets) · OpenAI-based AI module.

Working modules: **Silent Help** (anonymous questions → mentors, with realtime chat), **Exam Stress** tracker, **Mood** check-ins, **Skill Map**, **Lost & Found**, **Opportunities**, **Hackathons & Events** (teams, requests, team chat), **AI Study Assistant** (in code, but no AI account is connected yet), notifications, analytics + PDF reports, admin users/audit log, 2FA.

## 4. How good is it? (honest verdict)

**Strong for a student team.** It is a real, deployed full-stack app, not a mock-up. It has a clean modular backend, ~70+ backend tests, CI that runs lint, build and tests on every PR (merged today, passing), plus docs for nearly every module. Most teams at a 3-day workshop arrive with an idea. You arrive with a working product. That is the biggest advantage.

**Weaknesses (the team already knows most of them):**

| Issue | Severity | Status |
|---|---|---|
| Anyone can register as **mentor** and see every student's stress/mood data | 🔴 | Fix in PR #3 (Tringa), not merged yet |
| Admin email and demo password are visible in the **public** repo SQL/README | 🔴 | Flutura changes the live password; Tringa removes them from the repo |
| Lost & Found list is readable without login | 🟠 | To do |
| AI crisis detection understands only **English** keywords | 🟠 | To do (Albanian keywords) |
| Whole UI is in English, pages too long for phones | 🟠 | Genti (i18n) + **your Albanian texts** |
| Untrue marketing text ("24/7 support", invented numbers) | 🟠 | F6: remove. **Good task for you** to spot them |
| Page goes blank in new Chrome when sending a message | 🟠 | F1, first fix |
| Too many features for a 3-minute pitch | Strategy | Plan says tell **one story**, not a feature list |

## 5. ⚠️ Two plans that don't agree yet: raise this with the team

- **Tringa/Flutura plan (`upshift/00`, V1):** the problem is *stress + shame to ask*. Hero flow: stress → anonymous help within 24h. New "Announcements" module postponed.
- **Genti's newest plan (`Genti/PLANI-FINAL.md`, 15 Dec):** says the problem **submitted in the application** was *scattered announcements* (Viber groups with 90 and 524 members). So **"GJEJ" (find) leads**: an announcements page + an AI assistant that answers only from verified sources and says "nuk e di" when it doesn't know. Three doors: **Gjej · Pyet · Bashkohu**.

**Why it matters for you:** the survey must measure the problem the pitch will use. The safe move is to measure **both** (the survey below does).
You also have a vote in the decision table (PLANI-FINAL §16, 11 decisions). Read it before the team meeting.

## 6. Your tasks (from the plans), in priority order

1. **Survey online today/tomorrow**, shared in student groups. Target **40+ answers by Thu 17**. Draft below.
2. **3–5 interviews** by Thu 17: a first-year student, a student who commutes from a village, an assistant/mentor, the student office (5 most common questions) and student parliament. Ask the counselling office for the **official crisis contact** for the app.
3. **Staff talks** (porter, cleaners, secretary), only if "Campus requests" stays in scope.
4. **"Viber vs CampusCare" timing test:** 5 students, "find the latest notice for exam X". Time it in Viber, then in the app. This is the headline number in Genti's plan.
5. **Results sheet for Fri 18:** the 5 key numbers + 3 short quotes (no names).
6. **Albanian texts:** demo-path screens, the crisis card, the privacy screen. Also help collect and check the **~30 verified facts + 7 SMU guides** the AI assistant will answer from (task K1).
7. **1-page marketing plan** with Greza: QR codes, year ambassadors, 15-second IG/TikTok videos, an exam-season campaign. Funnel: saw → registered → first action → returned within 7 days.

## 7. Survey draft: ready for Google Forms (under 3 minutes)

> *Anketa është anonime dhe vullnetare. Përdoret vetëm për projektin studentor CampusCare në programin UPSHIFT. Nuk mbledhim emra, email apo numra telefoni.*

1. Në cilin vit studimesh je? *(I / II / III / Master / Shkollë e mesme)*
2. Ku jeton gjatë studimeve? *(Në qytet / Udhëtoj nga fshati / Udhëtoj nga komunë tjetër)*
3. Ku i merr njoftimet e fakultetit? *(Ueb-faqja / Viber-WhatsApp / Facebook / Instagram / Classroom / Tabela / Shokët)* — zgjedhje të shumta
4. **Sa herë ke humbur një njoftim (orë e ndryshuar, ligjëratë e anuluar, afat) këtë semestër?** *(Asnjëherë / 1–2 / 3–5 / Më shumë)*
5. Sa kohë të duhet zakonisht për ta gjetur një njoftim ose dokument të vjetër në grup? *(Nën 1 min / 1–5 min / Mbi 5 min / Zakonisht nuk e gjej)*
6. Sa shpesh ndihesh i/e stresuar nga studimet në sezonin e provimeve? *(1–5)*
7. A ke hezituar ndonjëherë të pyesësh ose të kërkosh ndihmë? Pse? *(Turp / Nuk di kujt / Nuk kam kohë / Nuk besoj se ndihmon / Nuk kam hezituar / Tjetër)*
8. A do të pyesje më lehtë nëse askush nuk e di që je ti (anonim)? *(Po / Ndoshta / Jo)*
9. Sa shpesh e përdor AI-në (ChatGPT, Gemini etj.) për studime? *(Kurrë / Ndonjëherë / Çdo javë / Çdo ditë)*
10. A do ta përdorje një asistent që përgjigjet në shqip për afatet, oraret dhe SMU-në, **me burim zyrtar**? *(Po / Ndoshta / Jo)*
11. A do të të interesonte të shohësh projektet dhe arritjet e studentëve në një hartë të kampusit? *(Po / Ndoshta / Jo)*
12. Ku e sheh më shpejt një njoftim? *(Instagram / TikTok / Viber-WhatsApp / Facebook / Tabela / Profesori në ligjëratë)*
13. Nëse do të kishe një aplikacion për njoftimet, për të pyetur anonimisht dhe për të gjetur ekip, a do ta përdorje? *(Po / Ndoshta / Jo)*
14. Çka do të duhej të kishte patjetër? *(tekst i lirë, opsionale)*

**Pitch numbers to pull:** % who missed a notice (Q4), % who take more than 5 min or never find it (Q5), % with stress 4–5 (Q6), % who hesitated + top reason (Q7), % who'd ask more easily anonymously (Q8), % "Po" (Q10, Q13). Split the answers by Q2 (village/commuters) to back up the inclusion story. Add 2–3 quotes from Q14.

Ethics: no names, emails or phone numbers. No diagnosis questions. No photos of students without permission.

## 8. Things only you or the team can answer

- Which problem sentence did the team actually submit? (Flutura/Greza should have the form.)
- Are you and Greza joining the vote table and the daily 15-minute evening call?
- Who holds the Google account for the survey and the shared results sheet?

## 9. Where to read more (in the clone)

- Newest master plan: PR #6 → `Genti/PLANI-FINAL.md`
- Team plan + tasks: PR #4 → `upshift/00-plani-i-ekipit.md`, `07-detyrat.md`, `09-hulumtimi-dhe-marketingu.md` (written **for you and Greza**)
- Official programme facts: PR #6 → `Genti/upshift-pdf/SUMMARY.md`
- Virtual museum idea: PR #5 (mockups in `upshift/muzeu/`)
- Code map for AI agents: `Genti/graphify/GRAPH_REPORT.md`

To view a branch's files locally: `git switch genti/museum-plan` (then `git switch main` to go back).
Team rule: never push to `main`. Use a branch with your name (`anila/...`) and a small PR.
