# Improve the frontend: plan

15 Dec 2026, written by Genti with an AI assistant. **A proposal for the team, not a decision.** Planning only: no app code was changed.

Checked on commit `31c79ac` (app code is the same as `main`). I ran the app locally with test accounts and used it as student, mentor and admin, at 375 px and 1440 px. Paths start at `frontend/src/` unless they say otherwise.

- **[V]** = verified: seen on screen, or read in the code.
- **[A]** = assumption: somebody must check it.
- **B1, B2…** = items in the backend plan, [`IMPROVE-BACKEND.md`](IMPROVE-BACKEND.md).

**The short version.** The idea is strong and the code works, but the main story breaks on screen. The chat crashes the whole app in current Chrome. After "very high stress" the app says "saved" and nothing else. The design looks like a template, and every page shows too much. Fix the story first, then the look, then the museum.

---

## 1. The ten changes that matter most

| # | Change | Items |
|---|---|---|
| 1 | Stop the white screen: the app dies when a student sends a chat message or leaves Silent Help | F1 |
| 2 | After high stress, ask gently: "Want to ask someone? You can stay anonymous." | F2 |
| 3 | Silent Help becomes three simple screens: my requests, new request, chat | F3 |
| 4 | One honest status and one place to reply | F4 |
| 5 | A calm help card that is always visible, and a plain page "what we store and who sees it" | F5 |
| 6 | Remove everything that is not true: "24/7 support", invented numbers, demo text | F6 |
| 7 | Albanian first on the main path, built so other languages can follow | F7 |
| 8 | First minute: no theme question, no second login, no jargon | F8 |
| 9 | Our own look: paper, ink, one quiet green, real photos. No glow, no gradients | F10, F13 |
| 10 | Fewer things per page and one menu on the phone | F9, F11, F12 |

---

## 2. Work items

Size: **S** = one small PR, **M** = one PR over several files, **L** = several PRs.

### P1: before the pitch (20 Dec)

Do them in this order. **F1 to F6 are not optional.** If time runs out, cut from the bottom.

| ID | What and why | Where | Size | Needs | Done when |
|---|---|---|---|---|---|
| **F1** | Fix the crash (section 3), and add one error screen so a bug never leaves a blank page | `components/support/SupportChat.tsx:6`, `App.tsx` | S | nothing | In current Chrome: send two messages, go to Dashboard, come back. No white screen |
| **F2** | Ask after a level 4 or 5 check-in (section 5). Today: "saved", and the form resets to Medium | `pages/StressTrackerPage.tsx:159-166`, `:483` | S | B7 (stop the alerts), or different text | Level 5 shows the card. "Yes" opens a new request with the category filled in. "Not now" closes it |
| **F3** | Silent Help: new request and chat get their own screens. No jump to the bottom. Charts go away for students | `pages/HelpRequestsPage.tsx`, `SupportChat.tsx:6`, `routes/AppRoutes.tsx:38` | M | F1 | On a phone, a new request fits on one screen. Opening the page starts at the top |
| **F4** | One reply box (the chat) and one status. Remove "Write a supportive reply", "Replies" and the "Mark…" buttons. A mentor who opens the page does not take a request by accident | `pages/HelpRequestsPage.tsx:228-242`, `:435`, `:521`, `SupportChat.tsx:4` | S | B3. Full "Take this request" button: B13 | Reply, then resolve: student, mentor and list show the same status |
| **F5** | Help card in ExamStress, Silent Help and MoodCampus, plus the page `/privacy` (section 7) | new `components/safety/HelpCard.tsx`, new `pages/PrivacyPage.tsx` | S | B1 and B2 before the text is true. Anila: contacts and text | Card visible without scrolling far. Page opens without login |
| **F6** | Remove false or invented content (list in section 4.3) | `components/layout/AuthenticatedLayout.tsx:260`, `pages/LandingPage.tsx:462-488`, `pages/DashboardPage.tsx:451-452`, `:535` | S | nothing | Every number on screen comes from data |
| **F7** | Albanian on the main path: landing, login, register, ExamStress, Silent Help, chat, help card, privacy (section 6) | new `i18n/`, the pages above | M | Team OK for one library. Anila checks the text | A full run from landing to "resolved" without an English word |
| **F8** | No theme question at the start. After register, go straight in | `App.tsx:8`, `context/ThemeContext.tsx:25`, `pages/RegisterPage.tsx:196-204` | S | B4 changes this for mentors | New visitor: landing → register → home. Three screens, not six |
| **F9** | Hide what is not ready: AI when it has no provider, the fake password reset (say "contact us"), PDF and audit in the demo | `components/layout/AuthenticatedLayout.tsx:28`, `pages/LoginPage.tsx`, `pages/ForgotPasswordPage.tsx:237` | S | B17 later | No screen says "demo mode" or "unavailable" |
| **F10** | First step of the new look, only on the main path: colours, one real font, no glow or gradient, one real photo on the landing page | `styles/readability.css:4-25`, `styles/index.css`, `tailwind.config.ts` | M | Team agrees on section 8 | Before and after screenshots side by side. Contrast still passes |

**Not before the pitch:** the museum site, new modules, rewriting big files, Serbian or Turkish.

### P2: before and during the pilot

| ID | What and why | Where | Size | Needs | Done when |
|---|---|---|---|---|---|
| **F11** | One menu on the phone: four items and "More". Small header. Today two menus and the header take 30% of the screen | `components/layout/AuthenticatedLayout.tsx:275-356` | M | Team vote on the 3 groups | Every module reachable in two taps. Header under 60 px |
| **F12** | Simpler pages: one main action, then the list. Charts only with at least 5 entries | all module pages, `pages/DashboardPage.tsx` | L | F13 | Student home under 2 phone screens (today 5) |
| **F13** | Small design system: `Button`, `Card`, `Field`, `Status`, `Icon`, `Page`. Move pages to it one at a time | new `components/ui/*`, `styles/` | L | F10 | No page has its own `<style>` block or its own `Icon` |
| **F14** | Mentor queue: waiting first, oldest on top, "Take this request", "Hand over", "I'm available" | `pages/HelpRequestsPage.tsx:690-710` | M | B13, B14 | Two mentors cannot take the same request. Opening takes nothing |
| **F15** | Student controls: withdraw, close, reopen, "Did this help?" | Silent Help screens | M | B15 | All four work on a phone |
| **F16** | Mentor and admin wellbeing pages: totals only, "not enough data" for small groups. Remove the boards that are always empty | `pages/StressTrackerPage.tsx`, `pages/MoodCampusPage.tsx` | M | B20 | No "0 total records" next to a chart with data |
| **F17** | Finish Albanian on all pages. Add a language switch | `i18n/` | L | F7 | A check in CI finds no text outside the language files |
| **F18** | Consent screen, "delete my account", "download my data" | new screens, `pages/ProfilePage.tsx` | M | B22, B23 | No mood, stress or help before consent. Contacts stay visible |
| **F19** | Feedback button on every page (section 11) | layout, new small form | S | one new table and endpoint, not in the backend plan yet | Message arrives with page name and screen width, no user name |
| **F20** | Load pages only when needed. Today everybody downloads all of it in one 823 KB file | `routes/AppRoutes.tsx:2-22`, `pages/OpportunitiesPage.tsx:1575` | S | move `OpportunitiesDashboardCard` to its own file first | First JS file under 350 KB |
| **F21** | Tests: one browser test of the main flow with two accounts, and small tests for the status and prompt rules | new `frontend/e2e/`, CI | M | B9. A test tool: team OK | CI fails if the flow breaks |
| **F22** | Accessibility pass (section 10.3) | all pages | M | F13 | Main flow works with keyboard only and with a screen reader |
| **F23** | Museum: clickable prototype, then department pages with real content, no 3D yet (section 9) | separate site (Genti's option A) | L | Team votes, 15 to 20 approved items | 5 to 10 students find an achievement without help |
| **F24** | Museum: the 3D campus as a layer on top of F23 | separate site | L | F23, decision on the 3D source | Works on a normal phone. The page is complete without it |

### P3: later

| ID | What | Size |
|---|---|---|
| **F25** | Serbian and Turkish | M each |
| **F26** | Shared types with the backend (with B30) | M |
| **F27** | App icon on the phone's home screen, then notifications | M |
| **F28** | More departments, QR route, audio stories | L |

---

## 3. The crash [V]

**What happens.** A student has at least one request. They send a chat message, or tap any other menu item. The whole app turns white. Only a reload helps. Sending a second request does the same. The message or request is saved, but the student cannot know that.

**Why.** `components/support/SupportChat.tsx:6`:

```ts
useEffect(()=>end.current?.scrollIntoView({behavior:'smooth'}),[messages]);
```

The effect returns whatever `scrollIntoView()` returns. That used to be nothing. In current Chrome it is a Promise. React takes it for a clean-up function, calls it, and fails with `destroy is not a function`. There is no error screen, so nothing is left on the page.

**How sure.** Seen in Chrome 156 with the dev server **and** with the production build. Genti's own Chrome (159) also returns a Promise. The live demo has the same line in its JavaScript. I did not log in to the live demo to trigger it. Other browsers: not tested [A].

**Fix.** Braces around the body, so nothing is returned. Scroll the message box, not the page: that also fixes the jump to the bottom. ESLint is clean on this code, so only a browser test (F21) would have caught it.

**For the pitch:** test the demo on the exact laptop and browser we will use.

---

## 4. Screen by screen

### 4.1 Measured on a phone (375 × 812) [V]

"Small text" = pieces of text under 12 px.

| Screen | Length in phone screens | Small text |
|---|---|---|
| Landing | 9.3 | 88 of 128 |
| Student home | 5.0 | 53 of 100 |
| ExamStress | 4.6 | 68 of 103 |
| Silent Help | 5.9 | 65 of 109 |
| MoodCampus | 5.1 | 67 of 92 |
| SkillMap | 4.3 | 75 of 95 |
| Lost & Found | 5.8 | 88 of 112 |
| Profile | 6.8 | 95 of 132 |
| Mentor home | 4.5 | 44 of 87 |
| Admin home | 6.2 | 75 of 127 |

Nothing scrolls sideways on any page. That part is done well. The problem is length and tiny text, and this was with almost no data in the app.

### 4.2 What each screen does

| Screen | Works | Confuses or breaks | Looks generic |
|---|---|---|---|
| **Theme question** (first thing anyone sees) | Choice is saved | Asks about colours before saying what the app is (`App.tsx:8`) | Dark card, glow circles, a quote |
| **Landing** | Buttons visible at once, honest list of modules | Invented activity (4.3). "Admin accounts are created manually" is shown to students (`LandingPage.tsx:554`, `:618`) | Fake dashboard picture, "workspace", "role-aware" |
| **Start / role** | Roles are clear | One extra step. Most people are students | Pills and number boxes |
| **Register** | Short form | "Step 2 of 4", but there are no four steps. No word about privacy. Then it logs you out and asks you to log in (`RegisterPage.tsx:197-200`) | Dark banner above the form pushes the first field to 490 px |
| **Login** | Clear errors, 2FA works in code | "Forgot password" ends with "no email has been sent" (`ForgotPasswordPage.tsx:237`) | "Return to your personal space" |
| **Student home** | "Ask anonymously" is the first button | Five number cards for a person with one entry each | Coloured icon, line and number on each card |
| **ExamStress** | Good form, large level buttons, kind words | No way to get help after level 5. The kind text disappears when you save. Two charts show the same thing. On desktop the cards cut the value: "Alg…", "Dec …" | Four charts for two entries |
| **Silent Help, student** | Anonymous is on by default. Chat says "your identity remains hidden" | Opens at the **bottom** of the page (scrolled 3,988 of 3,988 px). Two boxes to write in. Category starts at "Programming". Shows the student "Medium priority", which we invent in the browser (`HelpRequestsPage.tsx:70-78`) | Snapshot cards, journey, three charts |
| **Silent Help, mentor** | Sees "Anonymous Student" everywhere | Just opening the page **takes** the first request, and the student is told "a mentor is now supporting you". Also lands far down the page | "Guidance console", charts above the queue |
| **Silent Help, admin** | No access to chats | Shows a reply box that always fails with 403. Shows the full text of requests | Six number cards |
| **MoodCampus** | Friendly words, quick | Same length problem. "100% steady" after one entry | Donut for one entry |
| **SkillMap** | Clear levels | Raw codes: "open_to_projects" (`SkillMapPage.tsx:16`). "12% growth" on day 0. Real names visible to all students, not explained | Text down to 7.8 px |
| **Lost & Found** | Clear lost or found choice | Charts of reports by location for one report | Same cards again. Smallest text in the app, 7.7 px |
| **Events** | Clean, short, good empty state. The best page | No events, so it looks unused | Little |
| **AI assistant** | Honest privacy notice | "Demo mode… does not have an active AI provider configured" shown to students | Technical text |
| **Profile** | Own activity visible | Longest page. Email shown with capital letters | Twelve sections |
| **Mentor home** | Request count is right | "High attention" is always 30% of open requests (`DashboardPage.tsx:451`) | Same cards |
| **Admin home** | Real totals | "System OK" is fixed text (`DashboardPage.tsx:535`). "Priority is not stored in the current schema" shown to users | Seven chart blocks |
| **Mentor and admin ExamStress** | Totals by subject | Says "0 total records" above a chart that has data. Small groups are not handled yet (B20) | Empty boards |
| **Users, Audit** | Plain and clear, good filters | Waits for B1 | Little |

### 4.3 Remove, because it is not true [V]

- "24/7 support" in the sidebar (`AuthenticatedLayout.tsx:260`). **Dangerous in a wellbeing app.**
- Landing preview: "Workspace active", "2 open requests", "6 profile skills", "3.1 weekly average", "72%" (`LandingPage.tsx:462-488`).
- "High attention" and "Standard queue" (`DashboardPage.tsx:451-452`), "System OK" (`:535`).
- "Private check-in" on ExamStress, until B7 stops the alert to mentors and admins.
- "Active student confirmation" in onboarding: it confirms nothing (`OnboardingPage.tsx:272`).
- "0 replies", "Latest reply: none yet", "Replies recorded 0". They read an old list that the chat does not fill.

### 4.4 Correction to our own notes

Some of our documents say mentors see every student's stress and mood. **The code no longer allows that.** They only get totals. The screens were never changed to match, which is why they look broken (F16).

---

## 5. The main flow, as a student lives it

**Today [V].** Ana logs level 5. She reads "Take a breath and reach out." She saves. The text disappears and the slider goes back to Medium. If she finds Silent Help herself, the page opens at the bottom. She writes. A mentor opens the page, perhaps by accident, and she is told that help started. The mentor answers and resolves. Her page still says "Open, 0 replies".

**Proposed.** Five screens, one thing on each.

### Screen 1: check-in

Subject, level, optional note. Nothing pre-selected (today it starts at 3). Charts move below "Show my history".

### Screen 2: the question

Replaces the green "saved" box, in the same place. It is a card, not a pop-up, and it never blocks.

| Case | Shown |
|---|---|
| Level 1 to 3 | "Saved." and nothing else |
| Level 4 or 5 | The question card |
| "Not now" | Card closes. Not again that day |
| Level 5 three times in 7 days | The help card, larger, above the question |
| A request is already open | "You have an open conversation" with a link |
| Could not save | Error. Text stays. The question still appears: help must not depend on saving |

| | Albanian (draft, Anila decides) | English |
|---|---|---|
| Title | U ruajt. Do të flasësh me dikë? | Saved. Want to talk to someone? |
| Text | Një mentor i fakultetit mund të të përgjigjet. Mentori nuk e sheh emrin tënd. | A mentor from the faculty can answer. The mentor does not see your name. |
| Yes | Po, shkruaj anonimisht | Yes, write anonymously |
| No | Jo tani | Not now |
| Below | Nëse je në rrezik, mos prit përgjigje këtu. Shiko kontaktet. | If you are in danger, don't wait for an answer here. See contacts. |

No diagnosis, no "we noticed that you…", no red. The private note is never copied into the request.

### Screen 3: new request (`/silent-help/new`)

| | Albanian (draft) | English |
|---|---|---|
| Title | Çfarë po të shqetëson? | What is on your mind? |
| Field | Shkruaj sa të duash. Mos e shkruaj emrin ose numrin e studentit. | Write as much as you like. Don't write your name or student number. |
| Topic | Provimet · Një lëndë · Projekti ose grupi · Diçka tjetër | Exams · A subject · Project or team · Something else |
| Anonymous (on) | Dërgo anonimisht. Mentorët dhe administratorët nuk e shohin emrin tënd. | Send anonymously. Mentors and admins don't see your name. |
| Link | Çfarë ruajmë dhe kush e sheh | What we store and who sees it |
| Button | Dërgo | Send |

- One text field. No separate title: we send the topic as the title. That also keeps the student's words out of notifications.
- Coming from ExamStress, the topic is already "Exams".
- "Admins don't see your name" is only allowed on screen after B1 and B2.
- Errors: too many requests (B6), no internet (text stays), no mentor free (say it **before** sending, B14).

### Screen 4: the conversation (`/silent-help/:id`)

Phone: full screen, messages in the middle, box at the bottom. No charts.

| Status | Albanian (draft) | English |
|---|---|---|
| Waiting | U dërgua. Po presim një mentor. | Sent. Waiting for a mentor. |
| Taken | Një mentor e lexoi dhe po të përgjigjet. | A mentor has read it and is answering. |
| Answered | Ke një përgjigje. | You have an answer. |
| Closed | Biseda u mbyll. | The conversation is closed. |

Say "usually within 24 hours" only when real mentors and a coordinator exist (B14).

The student's own messages should show "You (anonymous)". Today they show the student's **real name** inside the anonymous chat. The mentor does not see it, but the student cannot know that.

### Screen 5: the end

"A u ndihmove?" Po / Pjesërisht / Jo ("Did this help?" Yes / Partly / No). Then "Shkruaj përsëri" (reopen). Needs B15.

**Done when:** two phones, two people, the whole flow in front of us, nobody explains anything.

---

## 6. Languages

**Today [V]:** everything is English and written inside the pages. `index.html:2` says `lang="en"`. Dates are fixed to English (`utils/formatDate.ts:2`).

**Proposal**

- One library: `react-i18next`, the same choice as in Tringa's plan and the museum plan. Needs the team's OK before installing.
- Files by topic, not by page: `i18n/sq/{common,auth,stress,help,safety}.json`, then the same for `en`.
- Keys describe meaning (`help.status.waiting`), never the English sentence.
- Albanian is the source. If a text is missing, show English and report it in CI.
- The backend sends codes, the frontend shows the text. Today notifications are stored as finished English sentences: new ones should store a type and values (backend need, not in the B list yet).
- Dates and numbers from the browser's own formatter, with the chosen language. Set `<html lang>` too.

**Ready for Serbian and Turkish later**

- No sentences glued together from pieces. Plurals through the library: Serbian has more plural forms than Albanian.
- Leave a third more space in buttons. Never cut a label ("Dashbo…" is cut today).
- No all-capitals labels. Turkish i/İ goes wrong easily, and they are hard to read anyway. There are 35 such style rules today.
- The font must have ë ç, č ć š ž đ, ğ ı ş.
- Decide: Serbian in Latin, Cyrillic, or both.

**Order:** (1) ExamStress, question, Silent Help, chat, help card, privacy. (2) Landing, login, register. (3) Home, MoodCampus, notifications. (4) Everything else. Admin last.

**Names:** keep "CampusCare". Proposal for the menu: *Ndihmë* (Silent Help), *Stresi*, *Humori*, *Aftësitë*, *Gjëra të humbura*, *Ngjarje*. Use informal "ti", and wording that fits any gender.

---

## 7. Trust and safety

### 7.1 Page "What we store and who sees it" (`/privacy`)

Open without login. Linked from register, new request and the menu. One table, not legal text:

| You write | You see it | Mentor | Admin |
|---|---|---|---|
| Anonymous request and chat | Yes | The text, not your name | Not your name, not the chat |
| Stress and mood | Yes | Only totals | Only totals |
| Skills | Yes | Yes, with your name | Yes, with your name |
| Lost & Found report | Yes | Yes | Yes |
| AI questions | Yes | No | No. They go to an outside service |

Then three short answers: how long we keep it, how to delete it, who runs the app.

**The table describes the goal.** It becomes true with B1, B2, B7 and B20. Publish it only after those. The backend plan (8.3) has a draft text: use one text, not two. Never write "nobody can ever know who you are".

### 7.2 The help card

One quiet card. No red, no alarm icon, no pop-up. Same place every time.

| | Albanian (draft) | English |
|---|---|---|
| Title | Të duhet ndihmë tani? | Need help now? |
| Text | CampusCare nuk është shërbim emergjence. Askush nuk e shikon gjatë gjithë kohës. | CampusCare is not an emergency service. Nobody watches it all the time. |
| 1 | Emergjenca: **[numri, i konfirmuar]** | Emergency: **[number, confirmed]** |
| 2 | Këshillimi në UMIB: **[emri i zyrës, orari, kontakti]** | Counselling at UMIB: **[office, hours, contact]** |
| 3 | Linjë ndihme: **[emri, orari]** | Helpline: **[name, hours]** |

- **Always there** in ExamStress, MoodCampus, Silent Help and the AI page. It never waits for word detection. Detection (B8) only makes it larger.
- On a phone, numbers are buttons that call.
- Works without login. The text is part of the app, so it shows even when the server is asleep.
- **Placeholders stay until someone has phoned the number and UMIB confirmed it in writing.** Do not show the card publicly with invented contacts. In the pitch, say they are being confirmed.

---

## 8. Visual direction: "paper, ink, stone" (proposal)

**Why it looks AI-made today [V]:** dark navy gradient banner on every page, cyan glow, glass cards, small spaced capitals above every title, a coloured icon tile on every card, hover lift, at least five accent colours, and no real photo anywhere. The fonts "Sora" and "DM Sans" are named in the code but **never loaded**, so titles fall back to an Arial-like font.

**The idea.** CampusCare should feel like a well-made faculty notice: calm, printed, local. Mitrovica is a mining city, so the colours come from stone and minerals, not from neon.

| Role | Colour | Contrast (calculated) |
|---|---|---|
| Page (paper) | `#F6F4EF` | |
| Card | `#FFFFFF`, 1 px line `#D9D5CB`, no shadow | |
| Text (ink) | `#1F2A2E` | 13.4 on paper |
| Second text | `#56605F` | 5.9 on paper |
| **Main green** (buttons, links) | `#1F6B5E` | 6.3 with white |
| Waiting (ochre) | `#7E5214` on `#F5EAD6` | 5.7 |
| Problem (brick) | `#943629` on `#F6E4DF` | 6.1 |

One accent: green. Ochre and brick only mean "waiting" and "problem". Violet and blue go away. `readability.css` already has the right names (`--cc-primary`, `--cc-warning`…), so most of this is changing values in one place. The green stays close to the old one, so people still recognise us.

- **Type.** Titles: Source Serif 4. Text: Source Sans 3. Free, and served from our own site. Check the letters from section 6 before choosing [A]. Sizes: 14, 16, 20, 26, 34. **Nothing under 14 px**, except 12 px for dates.
- **Space.** Steps of 4, 8, 12, 16, 24, 40. One column on phones. Corners 8 px. Buttons at least 44 px high.
- **Photos.** Real UMIB: the campus, the FIMK entrance, a lab, hands on a keyboard. Natural colour, no teal filter. One on landing, one on register. Never a sad stock student next to stress.
- **Icons.** One set, one thin line, only in the menu and on buttons.
- **Motion.** Short fades. No pulsing dots, no lift. The "reduce motion" setting is already respected in places: keep that.
- **Charts.** One colour, a number next to every bar, only with enough data.
- **Dark mode.** Keep it, follow the phone's setting, and build it from the same names. Today it needs about 100 `!important` rules.
- **Words.** No "workspace", "console", "role-aware", "journey", "signal", "pulse".

**Order:** tokens and font → `Button`, `Field`, `Card`, `Status` → main path → home → the rest. Never all pages at once.

---

## 9. The 3D campus and achievements

Builds on [`MUSEUM-PLAN.md`](MUSEUM-PLAN.md) and [`3d-sources/README.md`](3d-sources/README.md). The votes are open. I assume Genti's option A: a separate public site, 3D outside, normal pages inside. If the team picks Tringa's `/muzeu` inside the app, sections 9.2 to 9.4 still hold, but the 3D must load only on that page.

### 9.1 Way in

- From CampusCare: one link, "Muzeu i kampusit", on the landing page and under "Kampusi" in the menu. Not on the stress or help screens.
- From the museum: a small "Ke nevojë për ndihmë?" link to CampusCare. No private data crosses, not even totals.
- From a QR code or a shared link: straight to the page, never through the 3D.

### 9.2 The path

| Step | Visitor sees | Rules |
|---|---|---|
| 1. Above | Still picture of the campus at once, with real buttons: "FIMK", "Skip to achievements". 3D fades in when ready | Text and buttons are normal HTML, on top |
| 2. Tap FIMK | Camera flies to the entrance, about 2 seconds. Other buildings: "soon" | Second tap skips the flight |
| 3. At the door | A real photo of the FIMK entrance. Departments listed, one active | The 3D is not good enough up close, so the photo takes over |
| 4. Through the door | The photo grows and fades into the page, under a second | The web address changes. "Back" works |
| 5. Inside | A normal, fast website | No 3D code running |

### 9.3 Inside

- **Start:** one featured story with a large photo, the three newest achievements, "Send us yours".
- **Achievements:** list by year. Filter by type. No ranking, no scores.
- **One achievement:** photo, what, who, when, "what happened next", source link, "Remove this".
- **Projects:** problem, result, team, photo, link. First one: how we built CampusCare.
- **People & voices, History, Clubs:** hidden until there are at least three real items. An empty museum is worse than a small one.
- **Submit:** one page, works on a phone. Everyone named confirms by link (backend plan 7.3).

Same type and spacing as CampusCare, but larger photos and more serif. It should feel like a magazine, not a dashboard.

### 9.4 Phone, slow internet, accessibility

- **The page is complete without 3D.** 3D is an extra layer, never the only way.
- Skip the 3D when: "reduce motion" or data saving is on, the phone is weak, or it has not loaded after a few seconds. Then: still picture with the same buttons.
- Budget (proposal): first view under 1 MB without 3D. An own campus model under 5 MB. 3D code loads after the page is usable.
- Every building is also in a normal list, reachable by keyboard and read by a screen reader. The canvas itself is hidden from screen readers.
- Buttons "Pause" and "Skip". Nothing spins for ever. Stop drawing when the tab is hidden.
- Images have an Albanian description. Audio and video have text.

### 9.5 Which 3D

The two documents do not say the same thing yet:

| | Google's live 3D | Own model from OpenStreetMap |
|---|---|---|
| Look | Real | Simple, our own style |
| Cost | Paid per use, price **not checked** | Free, with credit |
| Phone and data | Heavy, not tested [A] | We control the size |
| Depends on | Google, a billing card | Us |

**Proposal:** build F23 (pages) first, because both need it. Then try both with only the FIMK flight, on one ordinary phone, and choose. My guess is the simple model wins for a student budget [A]. No scanning by phone or drone in either case.

**For the pitch:** a clickable prototype with one still picture and the FIMK photo is enough. Keep it to one slide. The pitch is about stress to help.

---

## 10. Code health

### 10.1 Size and structure [V]

| Fact | Number |
|---|---|
| Total in `src/` | 12,163 lines |
| `OpportunitiesPage.tsx` | 1,658 |
| `HelpRequestsPage.tsx`, `StressTrackerPage.tsx` | 739, 721 |
| `DashboardPage.tsx`, `LandingPage.tsx` | 689, 650 |
| JavaScript, one file for everyone | 823 KB (225 KB compressed) |
| Own `Icon` function | in 8 pages |
| Type files with the same name in backend and frontend | 9 |

- Split a big page **when we change it**, not before. Pattern: `pages/help/` with `RequestList`, `NewRequest`, `Conversation`, `MentorQueue`.
- Mentor, admin and student share one file with many `if` branches. Give each role its own component.
- `SupportChat.tsx`, `supportService.ts` and `realtime.ts` are written in very long lines. That is where the crash was hiding. Format them in the same PR as F1.
- Add a formatter, so this does not come back (team OK first).
- `index.html` has only a title. Add icon, description and a share picture.

### 10.2 Tests

Today there are no frontend unit tests, only four smoke scripts in `frontend/scripts/`, not run automatically. None of them covers Silent Help or ExamStress.

1. One browser test: level 5 → question → request → mentor answers → resolve → student sees "closed".
2. The same on phone width.
3. Small tests: when the question appears, which status text is shown.

### 10.3 Accessibility

**Good already [V]:** skip link, focus outline, labels on menus, "typing" read aloud, strong contrast since November.

**To fix:** text under 12 px, level 4 and 5 shown mainly by colour, two menus read one after the other, charts without a text version, the page jump in chat, browser pop-ups for rename and confirm (`AIStudyAssistantPage.tsx:29`, `:34`, `LostFoundPage.tsx:155`). Not tested with a real screen reader.

---

## 11. The pilot: a student's first minute

| Moment | What they see |
|---|---|
| Poster or link | One sentence: "Pyet pa e thënë emrin. Dikush nga fakulteti përgjigjet." (Ask without saying your name. Someone from the faculty answers.) |
| Landing | The same sentence, one photo, two buttons: "Kërko ndihmë" and "Hyr". How it works in three lines. The help card. Link to privacy |
| Register | Name, university email, password. Consent in plain words. Role choice only behind "I am a mentor" |
| Email check | "Check your email" (B16) |
| Home | "Si je sot?" with two choices: "Regjistro stresin" and "Pyet dikë". Nothing else until they have used one |
| First evening | Nothing. No reminders unless they ask for them |

**Onboarding:** no tour, no checklist. Study year and department are asked later, when they are useful (SkillMap).

**Feedback button (F19):** on every page, "Diçka nuk shkon?" One text field, optional yes or no to contact. It sends the page name and screen width, not the account. On Silent Help it says: "Don't write private things here."

**What we watch:** how many get from landing to a sent request, where they stop, how many come back. Counts only. No outside tracking tools.

**Before the pilot:** five students, one phone each, one task: "You are stressed about an exam. Ask for help." We stay silent and write down where they stop. Fix, then repeat with five others.

---

## 12. Agree and differ

**Agree:** stress to help in 24 hours, Albanian first, three menu groups, hiding AI, PDF and audit in the demo, all consent and privacy rules, no museum before the help flow works.

| Topic | Their plan | My proposal |
|---|---|---|
| Campus requests with a QR code at the door | P1 if the staff says yes | Picture only. This week goes to the main flow |
| Museum look | Teal and slate, gradients instead of photos | Section 8, real photos |
| Museum place | Inside the app at `/muzeu` | Separate site, shared backend (Genti's option A) |
| First museum features | 360° walk, hall screen | Good pages first, then the flight |
| Backend plan P1 | Eleven items | Frontend needs four of them first: B1, B2, B3, B7 |

**Owners (proposal):** Genti F2, F3, F5, F7, F8, F10. Flutura F1, F4 and F9. Anila all Albanian text, contacts, photos. Tringa tests the flow with three accounts. Greza checks every claim on screen (F6) against the pitch.

---

## 13. Open questions

**For the team**

1. Do we accept the direction in section 8? If not, what do you want to keep?
2. Albanian only for the pitch, or with a language switch?
3. May we add one language library and one test tool?
4. Which menu names (section 6)?
5. Does the AI assistant stay hidden in the demo?
6. Museum: separate site or inside the app? Who pays if we use Google's 3D?
7. Which laptop, browser and phone do we use on stage?

**For UMIB**

1. Which contacts may we print on the help card, with which hours?
2. Which photos of the campus and FIMK may we use?
3. What are the official Albanian names of the departments?

**Not checked**

- The live demo after login. I only opened its first page and read its public code.
- Safari, Firefox, and a real phone. Phone screens were a 375 px window in Chrome.
- A second mentor at the same time. The lock was read in the code, not tried.
- Events with real content: the local database had none.
- Dark mode on every page, and a real screen reader.
- Google 3D: price and speed on phones.
- The Albanian drafts. A native speaker in the team must read them aloud.
