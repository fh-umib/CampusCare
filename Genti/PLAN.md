# CampusCare: improvement plan, job split and winning ideas

Draft v0.1, 14 Dec 2026, written by Genti with an AI assistant. **A proposal for the team to discuss, not a decision.** Facts about the code come from the repo itself (checked on commit `c02f307`). Everything else is marked as an assumption.

## 0. To confirm first

- **The problem we stated in the UPSHIFT application.** The plan must match it. Whatever we pitch has to be the same problem.
- **Judging criteria and grant rules.** We have not read them yet. Ask the organizers (kosovoupshift@gmail.com) or check the info pack. Until then the winning ideas below are assumptions about what a social-impact jury values: a sharp problem, proof that real people have it, a solution that works, and a way to keep it alive.
- **Each person's real skills.** Section 3 is a first guess. Swap roles freely.
- **Workshop hours per day** (Fri 18 to Sun 20 Dec).

## 1. Where the project stands (facts)

- Full-stack app: React 19 + Vite + TypeScript (about 12k lines), Express + TypeScript (about 6.6k lines), PostgreSQL, JWT, Socket.IO.
- Roles: student, mentor, admin. Modules: Silent Help, ExamStress, MoodCampus, SkillMap, Lost & Found, Hackathons & Events, AI Study Assistant, realtime Student–Mentor chat, analytics with PDF reports, audit logs, optional admin 2FA, notifications.
- Health: production build passes, lint is clean, 71 backend tests pass.
- Gaps found: the UI is English only (no i18n). No PWA (no manifest or service worker). No CI (no `.github`). No frontend tests (only a few smoke scripts). No public live URL in the docs. Login token is kept in local storage. No rate limiting. "Forgot password" is only a request flow. Admin login is tied to one hard-coded email. The main bundle is one 823 kB file. One page is 1,658 lines (`OpportunitiesPage.tsx`). Types are duplicated between frontend and backend.

## 2. Improvement plan, by angle

Priority: **P1** = needed for the workshop pitch, **P2** = good to have, **P3** = later.

### Problem and product focus
- **P1** Pick ONE hero flow and make it excellent; the other modules support it. CampusCare has nine modules, and juries reward a sharp story. Candidate heroes: (a) anonymous support + mentor chat for exam stress, (b) one place for faculty announcements and campus information, (c) both, told as "students never feel alone or uninformed".
- **P1** Write the problem in one sentence, name the users (first-year students, students who commute, students who work) and the moment it hurts.
- **P2** Remove or hide modules that do not serve the hero flow for the demo (feature flags), instead of deleting code.

### Evidence and validation (outside the code)
- **P1** A short student survey at UMIB (20 to 50 answers, 8 questions) in the first workshop day. Numbers and quotes go into the pitch.
- **P1** 3 to 5 short interviews: a student, a mentor or assistant, someone from the faculty office or career center.
- **P2** A letter or message of support from a lecturer, the career center or the student council.

### Features
- **P1** Albanian UI (i18n), English kept as second language. This is the biggest gap for Kosovo students.
- **P1** Announcements / Campus Board (new module): admins and mentors post, students get role-targeted notifications. The `notifications` table, bell and Socket.IO realtime already exist, so this is mostly one new module.
- **P2** Exam calendar linked to ExamStress: show stress next to upcoming exams, send a gentle nudge before a spike.
- **P2** Mentor availability and booking, so a Silent Help request can turn into a real conversation.
- **P2** Study groups from SkillMap: match people who can help with people who need help in the same subject.
- **P3** AI Study Assistant grounded in course material that lecturers upload, with a clear "AI can be wrong" label.

### UX and design
- **P1** Mobile first check: students use phones. Test every hero-flow screen at 375 px.
- **P1** Make the first 60 seconds obvious: landing, role choice, first action, with no dead ends. Keep the existing calm, readable style (the repo has a readability audit).
- **P2** PWA: installable on the home screen, with an offline page.
- **P2** Accessibility pass: keyboard use, contrast, focus states, screen-reader labels.

### Privacy, safety and trust (important: this app handles wellbeing data)
- **P1** A clear "what we store and who sees it" screen, in plain Albanian.
- **P1** A crisis path: if a request shows serious distress, show a real helpline or the faculty contact. State clearly that CampusCare does not replace professional help.
- **P1** Restrict sign-up to university emails (`@umib.net`) with email verification. This also helps the "trust" story.
- **P2** Move the token from local storage to an httpOnly cookie, add rate limiting and a real password reset.
- **P2** Replace the single hard-coded admin email with an admin flag in the database. Replace the seeded demo admin with a neutral demo account before any public demo.
- **P2** Review local data-protection rules before any real pilot (needs someone qualified, not the team alone).

### Code quality and architecture
- **P2** Split `OpportunitiesPage.tsx` (1,658 lines) into smaller components. Add route-level code splitting to cut the 823 kB bundle.
- **P2** Share types between frontend and backend (one `shared/` package) instead of duplicating them.
- **P3** Continue the planned move from layer folders to feature modules (`backend/src/modules/README.md`).
- Use the Graphify report before big changes: it shows what depends on what (for example `AppError` is used by 68 places, so changing it is risky).

### Testing and delivery
- **P1** GitHub Actions: lint, build and backend tests on every pull request. Keeps `main` green while five people push.
- **P1** Deploy a live demo (the repo's own audit doc points to Vercel for the frontend and Render with a managed Postgres for the backend). Seed it with realistic demo data.
- **P2** A handful of frontend tests on the hero flow, plus the existing smoke scripts.
- **P1** A recorded demo video as a backup in case the internet fails on stage. The repo already has a Remotion showcase video setup.

### Impact and sustainability (what a social-impact jury asks)
- **P1** Three impact numbers we can really measure (for example: time to find a faculty announcement, requests answered within 24 hours, students who return in a week).
- **P2** A one-slide model for staying alive: free for students; hosting on free tiers at first; later a faculty or university licence, or a grant. State real costs honestly (hosting, AI usage cap).
- **P2** A pilot plan: one faculty, one semester, one named owner (a mentor or office), and a way to stop if it does not work.

## 3. Job division (proposal, adjust to real skills)

| Person | Main role | First tasks |
| --- | --- | --- |
| Genti | Tech lead and integration | CI, deploy, announcements module, code review and merges, keep the graph fresh |
| Flutura | Frontend and UX owner (she wrote most of it) | Hero-flow polish, mobile pass, Albanian UI wiring, demo data |
| Tringa | Backend, security and QA | Email verification (`@umib.net`), rate limiting, tests, crisis-path and privacy screen logic |
| Anila | Research and content | Survey, interviews, Albanian copy and translations, user stories |
| Greza | Pitch and impact | Deck, impact numbers, demo script and video, sustainability slide |

Everyone: test the hero flow on your own phone and report what confuses you. Anila and Greza do not need to code to be decisive; the evidence and the story are what win the grant.

## 4. Suggested timeline

- **Before the workshop** (small, optional): confirm the problem sentence, read the criteria, list demo-account needs, decide the hero flow. Do not start big builds.
- **Day 1 (Fri 18)**: sharpen the problem, run the survey and interviews, choose the hero flow, set up CI and the live demo.
- **Day 2 (Sat 19)**: build the announcements module and Albanian UI, polish the hero flow, collect results, draft the deck.
- **Day 3 (Sun 20)**: freeze features at midday, rehearse the pitch 3 times, record the backup video, final test on phones.
- **After**: keep what the jury liked, fix the privacy and security items before any real student data.

## 5. Winning ideas

1. **One problem, one hero flow, real numbers.** "X of 40 students at UMIB told us…" beats a long feature list.
2. **Albanian and mobile first.** It shows we built it for this place, not copied a generic app.
3. **Trust as the feature.** University-email sign-up, anonymity that the docs say is protected (verify it before we claim it on stage), a visible privacy screen and a safe crisis path. Few student projects do this.
4. **Live and working.** A real link the jury can open on their phones, not slides about a plan.
5. **A pilot with a named owner.** One faculty, one semester, one person responsible. Shows it can start on Monday.
6. **Honest limits.** Say what it does not do (no diagnosis, AI can be wrong). Juries trust teams that name their risks.
7. **A team story.** Five students, different strengths, each person visible in the pitch.
8. **A 3-minute demo script, rehearsed.** Problem, a student's moment, the flow, the numbers, the ask.

## 6. How we work together

- Never push straight to `main`: branch, small pull request, one review from a teammate.
- One person per area (section 3) so we do not edit the same file.
- Write secrets only in `.env` files, never in the repo. Do not commit demo passwords or real student data.
- Agents (Claude, Codex, Copilot): read `Genti/graphify/GRAPH_REPORT.md` first, change only what the task needs, run `npm run lint`, `npm run build` and `npm test --workspace backend` before you say it is done.
