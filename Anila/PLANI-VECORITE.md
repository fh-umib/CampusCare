# Plan for Flutura: the assistant and the parts around it

18 Dec 2026, Anila. **A proposal for Flutura to decide on, not a decision.**
For each part: how it works, how it looks, how it connects with the AI and the rest, who does it, and how big it is.

The demo already shows all of it (PR #54), with examples clearly marked "Shembull". This plan is how to make each part **real**.

Sizes: **S** = under a day · **M** = 2–3 days · **L** = a week or more.

---

## 0. The common base: one assistant, one way of answering

Everything goes through **one assistant, "Pyet CampusCare"** (`/pyet`, `POST /api/ask`). There is no second chatbot. A question goes through four steps:

```
question
  → 1. crisis check (Tringa's shared isCrisis, T2)   → help card, nothing else
  → 2. understand the question                        → a topic + details (month, room code, course…)
  → 3. find the answer in OUR data                    → facts, rooms, events, polls, announcements
  → 4. show it with its source                        → or "Nuk e di" + a person to ask
```

**How the AI fits in (after the pitch).** The AI does **only step 2**: it reads a messy question ("kur i jep provimet e janarit a duhet me i paraqit") and returns a topic and details. **It never writes the answer.** The answer text always comes from our data, so it cannot invent a date, a room or a name.

- **Today, without AI:** step 2 is the word matcher in `ask.match.ts`. It got 20 out of 20 test questions right with zero wrong dates, and it stays as the fallback when the AI is off or out of quota.
- **With AI:** we give the model the question and a short list of possible topics. It must answer only with a topic id from that list, or "unknown". We reuse Flutura's `ai.provider.ts` (OpenAI client and limits).
- **Privacy:** before anything goes to OpenAI, remove numbers that look like student IDs, phone numbers and emails. Questions are never stored, not even in the AI logs. Tringa checks this.
- **Test:** the 20-question test grows with every topic below. Every PR has to keep zero wrong answers.

**Where facts live.** They move from `facts.ts` (code) to a **table `ask_facts`**, so they can be added and checked without a programmer:
- an admin form to add a fact (source, version, expiry date);
- a second person marks it checked (T6), and their role is recorded;
- the demo switch `ASK_INCLUDE_UNCHECKED` stays for demos only.

| Who | Size |
|---|---|
| Anila: facts, tests · Flutura: AI step 2 · Tringa: privacy, T2 | `ask_facts` + form: M · AI step: M |

---

## 1. SMU, calendar, general info

- **How it works:** this part already exists (36 facts, PR #40). New facts are added through the form in §0.
- **How it looks:** as now: a short answer, the source with a link, "Vlen deri më …".
- **Connects with:** Njoftimet. If an announcement changes a date ("NDRYSHOI"), the assistant shows the announcement **above** the calendar fact, because the newest official word wins.
- **Who:** Anila collects the facts, Tringa or Greza does the second check. **Size:** S per batch of facts.

---

## 2. Campus plan: where each class, cabinet and office is

- **How it works:**
  - Anila and Greza walk the building with `Anila/K2-KAMPUSI.md`.
  - The data goes into a table `campus_places`: code (S105), name, building, floor, wing, directions, accessible yes/no, checked by (role), date.
  - A question with a room code ("ku është S105", "s 105", "salla 105") is matched **exactly** against the code; this needs no AI. A name ("biblioteka", "zyra e studentëve") goes through the normal topic step.
- **How it looks:**
  - **Answer card:** "S105 · Kati 1 · shkallët majtas nga hyrja, dera e tretë djathtas".
  - **New page `/kampusi`:** search on top, then the list by floor. Later, a simple drawn floor plan (SVG, no photos of people).
- **Connects with:**
  - Njoftimet: an announcement "NDRYSHOI: S105 → S201" links to both rooms.
  - Hackathons and events: the place of an event links to the room.
- **Who:** Anila + Greza (data) · Genti (page and floor plan) · Flutura (table and route). **Size:** data M · page M · floor plan L (after the pitch).

---

## 3. UMIB history and news

- **How it works:**
  - **History:** the museum and the assistant share **one source of text**. `museumContent.ts` moves to the backend (or a shared JSON), and both read it, so they can never say different things. The FIMK achievements are already in the assistant (PR #52).
  - **Founding history of UMIB:** only from an official page, with its link. Until then the answer is "Nuk e di".
  - **News:** "çfarë ka të re?" gives the 3 newest active announcements from Njoftimet.
- **How it looks:** answer cards with a link "Shiko në muze" or "Shiko njoftimin".
- **Who:** Anila (text and sources) · Flutura (museum, shared source). **Size:** S–M.

---

## 4. Announcements and notifications (Njoftimet)

- **How it works:**
  - Tringa's T4 table and routes replace the example announcements on `/njoftimet` (A3, PR #41).
  - Only **approved mentors and admins** post.
  - Each change keeps the old value, so the page can show NDRYSHOI with the old value struck through.
- **Notifications:**
  - Students follow "Lëndët e mia" (already on the phone, A3).
  - When an announcement for one of those courses changes or is cancelled, the existing notification bell shows it.
  - Later: an email or push notification only if the student turns it on.
- **Connects with the assistant:** "a u ndryshua provimi i matematikës?" searches announcements by course and shows the card with its status.
- **Who:** Tringa (T4) · Anila (page, done) · Genti (bell). **Size:** M.

---

## 5. Hackathons and events

- **What exists (Flutura):** table `campus_events` (title, `start_date`, `registration_deadline`, status `upcoming` / `registration_open` / `closed` / `completed`), teams and requests to join, page `/opportunities`.
- **How it connects with the assistant:**
  - "cilat evente vijnë?" / "kur është hakatoni i ardhshëm?" asks `campus_events` for status `upcoming` or `registration_open`, ordered by date, at most 3.
  - The answer: title · date · "regjistrimi deri më …" · a link to `/opportunities/:id`.
  - **Dates come from the table**, never written by the AI.
- **What is needed:** a small **public read route** with only the safe fields (title, dates, status, link), because today the page needs a login. No team members or messages in it.
- **How it looks:** up to 3 small event cards inside the answer, plus a "Shiko të gjitha" link.
- **Who:** Flutura (route; she knows the module) · Anila (questions and tests). **Size:** S.

---

## 6. Polls (Sondazhet)

- **How it works:**
  - **Tables:** `polls` (question, options, who asked, closes on, course or everyone), `poll_options`, `poll_votes`.
  - **One vote per student, without knowing who voted what.** The vote row stores `voter_key = HMAC(user_id + poll_id, server secret)` and the option. Nobody, admins included, can turn the key back into a person.
  - **Results only after 5 votes** (small-groups rule, T5). This is already in the demo.
  - **Who creates polls:** only approved mentors and admins. Students vote, after logging in.
  - When a poll closes, its results stay visible but nobody can vote.
- **How it looks:** the demo page `/sondazhet` (PR #54). It has buttons to vote, bars after voting, and "Rezultatet shfaqen kur të kenë votuar të paktën 5 veta".
- **Connects with:**
  - The assistant: "a ka sondazhe?" lists the open ones.
  - Notifications: a new poll for one of "Lëndët e mia" shows in the bell.
  - Analytics: admins see the number of polls and votes, never who voted.
- **Who:** Tringa (votes and privacy) · Anila (page, done as demo) · Flutura (roles). **Size:** M.

---

## 7. Student elections (Zgjedhjet studentore)

- **How it works: information only.**
  - A table `elections` holds the official dates and steps (announcement, candidate lists, campaign, voting day, results), each **with its official source link**.
  - Only an admin enters them, and a second person checks them.
- **No voting in CampusCare.** A real vote needs verified student identity and the university's approval; a mistake there would hurt trust in the whole app.
- **Candidates:** only the lists as UMIB publishes them, with the link. No extra personal data.
- **How it looks:** the section on `/sondazhet` (demo, PR #54): five steps, each "Pritet", then "Sot", then "U krye", with dates once official.
- **Connects with:**
  - The assistant: "kur janë zgjedhjet?" answers only from this table. Until then, it says "datat zyrtare nuk janë shpallur ende" (already in the demo).
  - Njoftimet: each step can also be an announcement.
- **Who:** Anila (sources, texts) · Flutura (admin form). **Size:** S–M.

---

## Order I suggest

| When | What |
|---|---|
| **Demo (now)** | Merge #40 → #41, #43, #52 → #44 → #54. Set `ASK_INCLUDE_UNCHECKED=true` on the demo server only. Walk the building for K2 during the workshop days at UMIB |
| **Week 1 after the pitch** | §5 public events route (S) · §1 second check of the facts (T6) · §2 real campus data |
| **Week 2** | §0 `ask_facts` table + form · §4 T4 announcements · §6 polls |
| **Week 3** | §0 the AI step (Flutura) · §2 `/kampusi` page · §7 elections table |

## Questions for Flutura

1. Is the order above right, or does something else come first?
2. AI step 2: do we use the same OpenAI model and daily limit as the study assistant, or a separate, smaller limit?
3. The public events route (§5): is it OK to show event titles and dates without a login?
4. Polls (§6): do students vote only after logging in? (I propose yes.)
5. Who does the second check (T6) of the facts before the demo?
