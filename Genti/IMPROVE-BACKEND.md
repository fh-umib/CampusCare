# Improve the backend: plan

15 Dec 2026, Genti. **A proposal for the team, not a decision.** Planning only: no app code was changed.

Checked on commit `31c79ac` (the app code is the same as `main`, `65b8c94`). Paths are from the repo root.

- **[V]** = verified: read in the code, or shown with a throwaway script against stubs.
- **[A]** = assumption: somebody must check it.

**This is the public version.** The repo is public, so the security details are left out. Genti has the full version and shares it privately with the people who do that work.

**The short version.** The chat hides names well, and everything around it must follow the same rule before anyone says "anonymous" on stage (B1, B2). After that the biggest risk is not code: it is a student who writes and gets no answer.

---

## 1. The ten changes that matter most

| # | Change | Items |
|---|---|---|
| 1 | Private student actions stay private everywhere, in every view | B1 |
| 2 | One safe "presenter" builds every help-request response | B2 |
| 3 | A request has one status. A mentor's reply makes it "answered", closing the chat closes it | B3 |
| 4 | No dead ends: unanswered requests are released, escalated, and the student is told the truth | B13, B14 |
| 5 | Mentors are approved before they can help (PR #3) | B4, B12 |
| 6 | The crisis message works in Albanian, always, before any limit is checked | B8 |
| 7 | Accounts: new demo logins, settings kept out of the code, login limits, verified university email | B5, B6, B16 |
| 8 | High stress asks **the student** "want to ask someone?". It stops alerting mentors who can do nothing with it | B7 |
| 9 | Impact numbers that are correct, and hidden when the group is small | B19, B20 |
| 10 | CI that runs all the tests (Linux runs 14 of 71 today), and a pilot server separate from the demo | B9, B24 |

---

## 2. Work items

Size: **S** = one small PR, **M** = one PR with a migration or several files, **L** = several PRs. "FE" = needed from the frontend.

### P1: before the pitch (20 Dec)

Ten of eleven are small. If time runs out, cut from the bottom. **B1, B2 and B5 are not optional.**

| ID | What and why | Where | Size | Needs | Done when |
|---|---|---|---|---|---|
| **B1** | Private student actions (help request, mood, stress, AI) stay out of every staff view | Private version | S | nothing | A staff member cannot find them by list or by search. The student still sees their own history |
| **B2** | One function shapes a help request for the person who looks at it, used everywhere. Only the assigned mentor can change a status | Private version | S | FE: the admin list shows the category, not a title | Tests for every role and every endpoint |
| **B3** | Mentor reply sets `answered`. Closing the chat sets `closed`. Today neither happens, so an answered request still looks open | `backend/src/modules/support/support.repository.ts:28`, `:30`; `backend/src/repositories/helpRequest.repository.ts:147` | S | FE: remove the "Mark open / answered / closed" buttons, keep "Resolve" | Test: reply, then close; list, chat and dashboard agree each time |
| **B4** | Merge PR #3 (mentor approval), after one real browser test and one run of migration `012` on an empty database | PR #3 | S | FE part is already in the PR | A new mentor cannot log in until approved, tried by hand |
| **B5** | New demo logins, and admin settings moved out of the code | Private version | S | Flutura for the live server | Confirmed by a second person |
| **B6** | Standard protection: security headers, limits on repeated tries, clean error messages | Private version | S | FE: show the "too many attempts" message | Tests for each |
| **B7** | Stress level 4 or 5: stop the alerts to all mentors and admins. Offer the student a Silent Help draft instead | `backend/src/services/stress.service.ts:44-61` | S | FE: the card "Want to ask someone? Anonymous." that opens Silent Help with the category filled in | Test: level 5 creates no mentor or admin notification |
| **B8** | Crisis words in Albanian as well as English. Check **before** the daily AI limit. Use the same check in Silent Help (title, text, chat) | `backend/src/modules/ai/ai.safety.ts:2`, `ai.service.ts:31-33`, `backend/src/services/helpRequest.service.ts:42`, `backend/src/modules/support/support.service.ts:20` | M | FE: a help card that is **always visible**. Anila: confirmed contacts and Albanian text | Tests: with and without ë/ç; a student over the AI limit still gets the card |
| **B9** | CI on every PR: lint, build, all backend tests. Put quotes around the test path | `backend/package.json` (`test`), new `.github/workflows/ci.yml` | S | Flutura | The Linux run reports 71 or more tests, not 14 |
| **B10** | Lost & Found follows the same login and privacy rules as the other modules | Private version | S | FE: small change on the page | Tests pass |
| **B11** | Demo is awake and clean. The first request on 15 Dec took **27 seconds**, the next one 0.3 | Hosting, `backend/src/database/seed.ts` | S | Flutura, Genti for demo data | First load under 3 seconds just before the pitch. Backup video ready |

**Not before the pitch:** the museum backend, campus requests (`staff` role), cookies, password reset, any new AI.

### P2: before and during the pilot

| ID | What and why | Where | Size | Needs | Done when |
|---|---|---|---|---|---|
| **B12** | When a mentor loses approval, their open cases go back to the queue at once | Private version | S | B4 | Tested with a second mentor |
| **B13** | Taking a request is a clear action. Add release, hand over, a limit per mentor and an "I'm available" switch. Today just opening a request claims the chat | `support.service.ts`, `support.repository.ts`, `frontend/src/components/support/SupportChat.tsx` | M | FE: "Take this request", "Hand over", available switch | Opening does not claim. Two mentors cannot both take it. The limit holds |
| **B14** | A scheduled job finds requests without an answer and follows section 5.3. Add an intake on/off switch | new `backend/src/modules/support/support.jobs.ts` | M | B13, a server that does not sleep, a coordinator | Test with a fake clock: each step happens once |
| **B15** | Student can withdraw, close and reopen. Record who closed it and why | `support.service.ts:20`, `:22` | S | B3; FE: buttons | The cases in section 5.4 pass |
| **B16** | University email with a verification link | `auth.service.ts` | M | Email sender; UMIB confirms the student domain; FE: "check your email" | An unverified account cannot send a request |
| **B17** | Real password reset. Until then say "contact us"; today the form does nothing | `auth.service.ts:97-103` | M | B16; FE | The link works once and expires. The answer is the same whether or not the account exists |
| **B18** | Stronger login sessions for the pilot | Private version | L | FE at the same time | Logout ends the session everywhere |
| **B19** | Correct impact numbers (section 6) | `backend/src/modules/analytics/analytics.repository.ts:55-57` | M | B3; FE: show median and "not enough data" | A test with known times gives known numbers |
| **B20** | Small-group rule: hide any number based on fewer than 5 different students | statistics modules | M | FE: "not enough data" state | Test: 4 students hidden, 5 shown |
| **B21** | Show staff rounded dates instead of exact times | Private version | S | FE: show "today", not the second | Test on response shape |
| **B22** | Store consent: which text version, when. No wellbeing feature before consent | new table, checked in `helpRequest`, `stress`, `mood` and `ai` services | M | FE: consent screen; approved text | Without consent these features return a clear error; contacts stay visible |
| **B23** | Delete my account, download my data, automatic deletion after set times | no such endpoint today; `010_hackathons_events.sql:9-27` blocks deleting some users | M | FE: profile page | Test: after deletion no row with that user or their text is left |
| **B24** | Separate pilot server and database. Backups with a **tested restore**. Error and uptime alerts | hosting | M | Flutura, budget | A restore was done once and written down |
| **B25** | Tests against a real PostgreSQL in CI. Today no test runs any SQL | new `backend/test/integration/` | M | B9 | Migrations run from zero in CI; the B1, B2 and B20 checks run on real rows |
| **B26** | Reliability fixes: (a) a failed notification must not fail a saved request, (b) long chats must show the **newest** 200 messages, (c) limit description length, (d) only students create requests | `helpRequest.service.ts:42-68`, `support.repository.ts:27` | S | nothing | One test for each |
| **B27** | Museum base: own schema, own database user, items, people, consent, approval (section 7) | new `backend/src/modules/museum/` | L | B1 to B16 done; UMIB permission | The museum database user cannot read a wellbeing table (tested) |
| **B28** | umib.net import into a review queue | new script | M | B27, permission for more than headline and link | Running it twice adds nothing twice; nothing is published by itself |
| **B29** | Safe image upload | new, with `sharp` | M | B27, file storage | Location data removed; a fake image is refused |

### P3: later

| ID | What | Size |
|---|---|---|
| **B30** | One `shared/` package for request, support and analytics types | M |
| **B31** | Move old `help_replies` into `support_messages`, then remove the old read path and the unused `createReply` (`helpRequest.repository.ts:129`) | M |
| **B32** | Change old `TIMESTAMP` columns to `TIMESTAMPTZ` | M |
| **B33** | Redis for chat and rate limits, only if we ever run two servers | M |
| **B34** | Other faculties, future wall, visit counts | L |

---

## 3. Anonymity

### 3.1 The promise we can keep

> "Mentors and admins do not see who you are. The system stores the link, because it has to show the answer to you."

Do not say "nobody can ever know". The database stores the owner of every request (`002_init_modules.sql:3`, `008_realtime_support_chat.sql:4`), and people with database access could look it up. Saying that openly is better than being caught out.

### 3.2 What already works [V]

- Chat history and live messages show mentors "Anonymous Student", with no ID or email (`support.repository.ts:14-20`, `support.service.ts:13`). There is a test for it.
- "Typing" shows only "Student" (`realtime.server.ts:27`).
- Admins cannot open chats (`support.service.ts:11`).
- Mentors and admins cannot read individual mood or stress records through those modules. They are limited to the owner (`mood.service.ts:17`, `stress.service.ts:21`).
- New notifications about a request contain no name.

### 3.3 What is left to do

B1, B2, B10, B13, B20 and B21 finish the promise. The exact findings are in the private version.

The text itself can also identify a student, and no code can fix that. The screen should say: "Don't write your name or student number."

**How to test it by hand.** Use **three** accounts (student, mentor, admin), not two, and somebody outside the team.

---

## 4. Accounts and access

| Topic | What to do |
|---|---|
| **Sign-up** | B16. For the pitch say "we will verify university emails in the pilot", not "only UMIB students can join" |
| **Mentor approval** | Merge PR #3: the default, the tests and the audit entries are good. Then B12. Somebody must review the existing mentors after the migration |
| **Admin** | For the pilot: two named admins, two-factor login required for both |
| **Limits** | B6. Limit by account first: on campus Wi-Fi many students may share one address [A] |
| **Password reset** | Hide it now, B17 for the pilot |

Good already: passwords use bcrypt, the role is read from the database on every request, students cannot read each other's requests, SQL uses parameters, admin 2FA exists.

---

## 5. How the main flow should work

### 5.1 From stress to help

1. The student saves a check-in. **Nobody else is told.** Today every mentor and admin gets an alert with no name and no request (`stress.service.ts:44-61`). They cannot act on it, and the student did not ask for it.
2. Level 4 or 5: the app asks "Want to ask someone? Anonymous."
3. "Yes" opens Silent Help with the category `academic_stress` filled in. The private note is **never** copied by itself.
4. "No" closes the card. No second question that day.
5. Level 5 three times in 7 days: show the contacts card. No diagnosis, no label, no alert to others.
6. Save only `source = exam_stress` on the request, so we can count how often this path is used. Do not store a link to the stress entry.

### 5.2 One status, one place

Today there are two statuses that do not follow each other [V]:

- A mentor replies in the chat: the request stays "open".
- A mentor presses "Resolve": the chat closes, the request stays "open".
- A mentor presses "Mark closed": the request closes, the chat stays open.

Proposal: the conversation is the truth, the request status follows in the same database transaction.

`waiting → taken → answered → closed`, and `closed → answered` when reopened.

New columns on `support_conversations`: `claimed_at`, `first_reply_at`, `last_student_message_at`, `reminded_at`, `escalated_at`, `closed_by`, `close_reason`.

### 5.3 What happens in each case

The hours are proposals. The team and the coordinator decide them.

| Case | What the system does | What the student sees |
|---|---|---|
| New request, mentors available | Alert to available mentors, without the title | "Sent. A mentor usually answers within 24 hours." |
| **No mentor available** (none approved, all full, holidays) | Save the request, alert the coordinator | Said **before** sending: "No mentor is free now. We answer by [day]. If it is urgent: [contacts]." |
| Not taken after 4 working hours | Remind mentors once, alert the coordinator | Nothing new |
| Taken, no reply after 4 working hours | Remind that mentor. After 8: release to the queue | "We are finding another mentor." |
| **24 hours without an answer** | Coordinator must assign or answer. Counts as missed | An honest message with other contacts. Never silence |
| Mentor full (5 open cases) | Cannot take more | Nothing |
| Mentor leaves or loses approval | Open cases go back to the queue | "A new mentor will continue." |
| Student silent for 7 days after a reply | Ask once; close after 7 more days | "Still need help? You can reopen this." |
| Intake switched off (stop rule) | New requests refused, open chats continue | A clear message and the contacts |

The **coordinator** is one named person. They see counts, waiting times and who is free, and can reassign. They see no names and no text. Start with a flag on the user, like Tringa's curator idea, not a fourth role.

These timers need a server that stays awake (B24). A sleeping server runs no timers.

### 5.4 Closing and reopening

- The assigned mentor or the student can close. An admin cannot.
- The student can withdraw a request that nobody has answered. Its text is deleted.
- The student can reopen within 14 days. It returns to the same mentor if available, otherwise to the queue. After 14 days: a new request.
- After closing, one tap: "Did this help?" and "Would you have asked without this app?" (Tringa's third measure, a good one). Store the answer without a name.

### 5.5 Crisis path

**Rule: the contacts never depend on software recognising words.** The card is always visible in Silent Help, ExamStress and the AI assistant. Word detection only makes it bigger.

- Detection runs in our own backend. The text is not sent to an AI service for this.
- A match shows the card to the student at once. The request is still sent.
- Today the AI assistant checks its 2-second and daily limits **before** the crisis check (`ai.service.ts:31-33`) [V]. A student over the limit gets an error instead of help. Move the check to the first line.
- Words like "vetëvrasje" need tests with and without ë/ç. The current `\b` pattern does not treat these letters as part of a word.
- The mentor gets one button, "I'm worried about this student". It sends the card again and alerts the coordinator, without an identity.
- **Nobody watches the app day and night. Say so on the card.**
- Version 1 has no "reveal identity" function. Whether one may ever exist, and who decides, is for UMIB and a qualified person, in writing, before the pilot.
- Contacts (112 and local services) must be phoned and confirmed before we show them [A].

### 5.6 AI and private data

AI study messages go to an outside company (`ai.provider.ts:27`) [V]. Mood, stress and Silent Help text must never go there. I agree with Tringa's rule: no exception without consent. Mentor drafts by AI (her A4) should wait until after the pilot.

---

## 6. Impact numbers

### 6.1 Is the response time wrong today? Yes [V]

- `analytics.repository.ts:57` measures replies in `help_replies`. **Nothing writes to that table any more.** The only function that does (`helpRequest.repository.ts:129`) is never called; all replies go to `support_messages`.
- So every reply given in the chat is ignored. The number is empty, or it comes from old demo rows.
- "Answered requests" (`:56`) is wrong too: it counts a status that only changes when someone presses a button.
- The PDF report repeats both numbers (`backend/src/modules/reports/report.service.ts:11`).

### 6.2 What to measure

| Number | Definition | Watch out |
|---|---|---|
| **Answered within 24 hours** | Requests with a mentor reply within 24 hours ÷ all requests at least 24 hours old | Unanswered ones count as "no". Automatic messages are not replies |
| **Time to first reply** | **Median**, from asking to the first mentor message | Always show how many are still unanswered next to it |
| **Returning students** | Students active again on another day within 7 days ÷ students whose 7 days are over | A login is not activity |
| **Would not have asked otherwise** | "Yes" ÷ answers to the one-tap question | Say how many answered |

Base query for the first two (runs on our schema, tested read-only on a local database):

```sql
WITH r AS (
  SELECT sc.student_user_id, sc.created_at AS asked_at,
         (SELECT MIN(m.created_at) FROM support_messages m
           WHERE m.conversation_id = sc.id AND m.sender_role = 'mentor') AS first_reply_at
  FROM support_conversations sc
  WHERE sc.created_at >= $1 AND sc.created_at < $2
    AND sc.created_at <= NOW() - INTERVAL '24 hours'
)
SELECT COUNT(DISTINCT student_user_id) AS students, COUNT(*) AS requests,
       COUNT(*) FILTER (WHERE first_reply_at <= asked_at + INTERVAL '24 hours') AS answered_24h,
       PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY first_reply_at - asked_at) AS median_first_reply
FROM r;
```

Use only requests made after migration `008`. Older ones got the migration time as their start (`008_realtime_support_chat.sql:31-35`).

### 6.3 Rules for small groups

- Count **different students**, not records. One student with six check-ins is still one student.
- Fewer than 5 students: "not enough data", inside the app. Anything public: at least 10, as in Tringa's museum plan.
- If one hidden value can be worked out from the total, hide the total as well.
- Mentors and admins get fixed weeks and months. No free date range, no hour-by-hour map.
- Apply the rule in the backend, not on the screen.

### 6.4 For the pitch

**We have no real users to measure yet. Never show demo numbers as impact.** Use survey numbers and say the pilot targets are targets.

I would **drop "average stress before and after help"** from Tringa's list. The groups are too small, many other things change stress in exam season, and it joins two private records per student. It sounds like a medical claim.

---

## 7. 3D campus and achievements

### 7.1 One backend or two?

| | Shared, no walls | **Shared, with walls (recommended)** | Separate backend |
|---|---|---|---|
| Work for us | Lowest | A bit more | Highest: second login, server and backups |
| A bug in the public part can reach private data | Yes | No: its database user has no access | No |
| Public traffic can slow the help chat | Yes | No: visitors read ready-made files | No |
| Can be given to UMIB later | Hard | Possible: own schema and files | Easy |

**Recommendation: same repo and same PostgreSQL server, with three walls.** This is Genti's option A, made stricter.

1. Own schema `museum` and **own database user** with no rights on `public`. A rule in the database, not a promise in the code.
2. Visitors never call the wellbeing backend. When a curator publishes, we write JSON files to a CDN and the public site reads those.
3. Museum tables never store a CampusCare user ID for a person shown. Otherwise the museum would reveal who has an account in a wellbeing app.

Go to a separate backend if UMIB wants to run the museum itself, or if the team splits.

**For the workshop: no backend.** One JSON file with about 20 items, the same shape as the future API.

### 7.2 Data model

Fewer tables than Tringa's design, same rules. One `items` table means one approval flow.

| Table | Main fields |
|---|---|
| `faculties` | `slug`, names (sq/en/sr), `is_active` |
| `buildings` | `slug`, name, `model_node` (its name in the 3D file), map position, `is_active` |
| `departments` | `faculty_id`, `building_id`, `slug`, names, `is_active` |
| `items` | `kind` (achievement, project, history, voice, club), `faculty_id`, `department_id`, title and summary (sq/en), `happened_on`, `source_url`, `source_type` (umib_net, submission, staff), `status`, `submitted_by_email` (private), `reviewed_by`, `published_at` |
| `people` | `display_name`, `contact_email` (private), `is_minor` |
| `item_people` | `item_id`, `person_id`, role, `consent_status`, `consent_text_version`, `consented_at` |
| `media` | `item_id`, `storage_key`, sizes, `alt_sq`, `credit`, `licence` |
| `import_candidates` | `source`, `source_id` (unique together), title, link, date, category, `decision` |
| `removal_requests` | `item_id`, reason, `status`, `created_at`, `resolved_at` |

No scores, grades or rankings in the schema.

### 7.3 Approval, consent, removal

`draft → submitted → changes_requested → published → hidden → removed`

An item can be published only if:

1. the reviewer is not the person who submitted it;
2. **every** named person said yes. "No answer" means no;
3. every image has a description, a credit and a licence;
4. for anyone under 18, a parent has also agreed.

**We differ from Tringa on one point:** people confirm through a personal email link, not through a CampusCare account. Alumni and professors have no account, and wall 3 stays intact.

**Removal:** a "Remove this" link on every page. The item is hidden **at once**, then we review. All copies gone within 48 hours, so public files are cached for minutes, not days.

### 7.4 Public read API

Read-only, versioned, same shape as the files:

- `GET /museum/v1/campus`: faculties, buildings, departments, what is active
- `GET /museum/v1/departments/:slug/items?kind=&year=&page=`
- `GET /museum/v1/items/:slug`
- `POST /museum/v1/removal-requests`: the only public write. Strict limit, same answer every time

Test: compare the list of keys. No email, no internal ID, no unpublished item.

### 7.5 Images

Accept JPEG, PNG and WebP, check the real file type, maximum 10 MB. Save again with `sharp` as WebP in three sizes, which also removes location data. Random names, file storage outside the database. No SVG or HTML. Video only as a link.

### 7.6 Import from umib.net

Checked 15 Dec [V]: the public WordPress API answers and reports 4,449 posts. Each post has an ID, date, link, title and categories.

1. A script reads new posts from chosen categories, slowly, and saves only ID, title, link, date and category.
2. Keywords ("çmim", "medalje", "fitues") only sort the list. They decide nothing.
3. Anila accepts or rejects each one and writes our own one-line summary.
4. No photos and no full text without written permission.
5. A headline with a person's name needs that person's yes, or a title without the name.
6. Posts are checked again every month. If UMIB changed or removed one, the card goes back to review.

### 7.7 The wall to the private side

Tringa's design allows weekly Silent Help counts in the public museum, for groups of 10 or more. **I would show none.** A public "requests this week" number adds little and makes students wonder what else is counted. Mood, stress, help, chat and AI data: never, not even as totals. Skills and event totals can come later, with the 10-person rule.

---

## 8. Ready for a UMIB pilot?

### 8.1 Where it runs

| Topic | Today | For the pilot |
|---|---|---|
| Hosting | Render answers for the backend [V]; docs say Vercel and Neon. 27-second first request [V] | A plan that does not sleep. An EU region for all parts; today's region is unknown [A] |
| Environments | One live server with demo accounts | **demo** (fake data, for juries) and **pilot** (real students, no demo accounts). Different databases and secrets |
| Backups | Unknown [A] | Daily, kept 30 days. One restore done for real |
| Monitoring | Logs only | Uptime check on `/api/ready`, error alerts without message text, an alert when the 24-hour job stops |

### 8.2 How long we keep data (proposal, a qualified person must approve)

| Data | Keep |
|---|---|
| Chat and request text | 90 days after closing, or the end of the pilot |
| Mood and stress | Until the student deletes it, at most 30 days after the pilot |
| AI chats | 30 days |
| Notifications | 60 days |
| Audit entries | 6 months, without wellbeing values |
| Server logs | 14 days |
| Backups | 30 days. Deleted data stays in backups until then: say so |

Today there is **no way to delete an account** [V]. Deleting a user by hand also leaves their request text behind, and fails if they ever joined an event team.

### 8.3 Consent text (draft, true only after B1, B2, B7, B13, B20 and B23)

> **What happens to what you write**
> Mentors and admins do not see your name when you ask anonymously. Mentors read what you write, so don't include your name.
> Our system stores which account sent it, to show you the answer. The few people who run the system could look this up. We don't, unless the law requires it.
> Your mood and stress entries are only for you. The faculty sees totals, and only for groups of 5 or more.
> You can delete your account and your data at any time.
> AI study questions go to an outside service. Don't write private things there.
> CampusCare is not an emergency service, and nobody watches it day and night. In danger, call [confirmed number].
> Taking part is your choice. It has no effect on your studies.

Albanian text: Anila. Legal check: a qualified person. Some first-year students may be under 18: ask UMIB how to handle this.

### 8.4 Who the mentors are

- 5 to start (Tringa's number): teaching assistants and older students, each with a name UMIB confirms.
- A short training: how to answer, what not to promise, when to pass it on. A signed confidentiality rule.
- One coordinator with a replacement, named in writing by UMIB.
- A student can choose "not a mentor from my department", because a mentor may also be the person who grades them.
- Mentors are not therapists, and the app says so.

### 8.5 What to ask UMIB for

1. A named owner for the pilot, and the coordinator.
2. Mentor names and time for them: 2 hours a week each is a starting guess.
3. The exact student email domain.
4. A contact for students in crisis, with opening hours, confirmed by phone.
5. The person responsible for data protection, and who is legally responsible for the data.
6. Permission for news headlines, links and photos, and a content owner for the museum.
7. Their own servers, yes or no. An address under `umib.net`.

### 8.6 Start and stop rules

**Start only if:** B1 to B16 and B19 to B26 are done; an outside person tried the anonymity check; 5 mentors are trained; contacts are confirmed; the legal check is done; a restore was tested.

**Stop new requests the same day if:**

- any student's identity leaks;
- a serious case is handled badly;
- fewer than 2 mentors are active;
- fewer than half of the requests are answered within 24 hours, two weeks in a row;
- UMIB's owner leaves and nobody replaces them.

Stopping means: intake off, open chats finished, contacts shown, students told why. It is better to close than to leave people without an answer.

---

## 9. Code health

**CI.** There is none. One trap [V]: the test command has no quotes around its path. On Linux and Mac the shell then finds only one folder level: **5 test files with 14 tests run, 8 files are skipped, and the result is green.** On Windows all 71 run. With quotes all 71 run everywhere (tried with Node 24). Pin the Node version in `package.json`, because older versions do not understand the quoted path. Make CI fail if the count drops.

**Test gaps.**

- No test runs SQL. A wrong filter or a broken query would pass.
- Three tests try to write an audit entry to whatever database `.env` points to. They still pass when it fails. Replace it with a stub, and let tests refuse a database that is not local.
- The response-time query has no test, which is how it stayed wrong.

**Shared types.** Request and support types exist twice, in the backend and the frontend. Share only those that B2 and B3 change. No big refactor before the pilot.

**Migrations.**

- Numbers: `012` is PR #3, `013` is taken by Tringa's museum design. Proposal: the number is given at merge time, support changes first.
- New files must be added by hand to the list in `migrate.ts:4-14`. CI should check that.
- Old tables use `TIMESTAMP` without a time zone, new ones use `TIMESTAMPTZ`. Mixing them gives wrong hours if the database time zone changes. The query in 6.2 avoids this.
- `docs/DATABASE_MIGRATION_POLICY.md` and `backend/src/database/README.md` still stop at `006`.

---

## 10. Where we agree and differ with the team

**Agree:** the stress-to-help flow in 24 hours, PR #3, the standard protections (B6, B10), crisis words in Albanian, hiding "forgot password", 5-person and 10-person limits, no museum backend before the workshop.

| Topic | Their plan | My proposal |
|---|---|---|
| University email | Domain check is enough for the pitch | Don't claim it until the link works |
| Mentors see individual mood and stress (PR #3 text, `upshift/00`) | Needs a fix | The code already limits mentors to totals. What is left is B1 and B20 |
| Testing anonymity | Two accounts | Three accounts, and check the server's answers |
| Stress before and after help | Show it | Drop it |
| Campus requests with a QR code | P1 if the staff says yes | Prototype only. A new role and API this week takes Tringa away from B1 to B8 |
| Museum numbers from Silent Help | Totals for 10 or more | None |

**Owners (proposal):** Tringa B1 to B3, B6 to B8 and B10. Flutura B4, B5, B9, B11 and B24. Genti the frontend parts. Anila contacts and texts. Greza checks that every claim in the pitch is true.

---

## 11. Open questions

**For the team**

1. Are we fine with "mentors and admins cannot see you" instead of "nobody can"?
2. Should admins see the text of requests at all? I say no.
3. Who may be the coordinator during the pilot?
4. Who does B5 on the live server, and who confirms it?
5. Are 4, 8 and 24 hours realistic for mentors during exams?
6. Does the AI assistant stay on in the pilot? Turning it off removes a cost and an outside company.
7. Does museum backend work wait until the help flow is ready? I say yes.

**For UMIB**

1. Who owns the pilot, and who answers when a student is in danger?
2. What is the student email domain?
3. Which data-protection rules apply, and who signs?
4. May a system ever reveal an anonymous student in an emergency? Who decides?
5. How do we handle students under 18?
6. May we use news headlines, photos and archive material?

**Not checked**

- Settings, region, backups and data of the live server. Only its health pages were opened.
- PR #3 in a browser, or its migration on a real database.
- Known weaknesses in the installed packages.
- The law. Nothing here is legal advice.
