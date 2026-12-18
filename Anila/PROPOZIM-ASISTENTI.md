# Proposal: the CampusCare assistant that knows UMIB

18 Dec 2026, Anila. **A proposal for the team, not a decision.** Flutura divides the roles.

## The idea

One assistant where a student asks in their own words, in Albanian, and gets an answer with its source:

- **SMU:** where to register exams, get a certificate, see grades, find the syllabus.
- **Calendar:** exam periods, registration, transfers, deadlines.
- **Campus plan:** where each class, cabinet and office is (floor, room, how to get there).
- **UMIB history:** the faculties, the building, people and dates.
- **News and announcements:** what changed today, what was cancelled.
- **General info:** library hours, scholarships, who to ask for what.

When the assistant does not know, it says **"Nuk e di"** and sends the student to a person (Njoftimet, or an anonymous question to a mentor). It never guesses.

This is the "Pyet CampusCare" assistant from section 5 of `PLANI-FINAL.md`, which both Tringa ("Pyet fakultetin") and Genti proposed. It grows from what already works. It is not a second chatbot.

## What already exists (PR #40, A4)

- `POST /api/ask` and the page `/pyet`, open without an account.
- 36 facts (29 from the official calendar, 7 SMU guides) ([K1-FAKTET.md](K1-FAKTET.md)), each with its source, version and expiry date.
- Works without ë/ç and forgives typos. When two answers fit, the student chooses.
- 20-question test: 20/20, zero wrong dates.
- Crisis words give the help card, not an answer. Questions are never stored.

So the new topics are mostly **new facts**, in the same shape, with a source.

## Who does what (proposal)

| Part | Who | What exactly |
|---|---|---|
| Owner; SMU, calendar, info, notifications | **Anila** | Collect and write the facts with sources; keep the test questions; say "Nuk e di" where we have no source |
| Campus plan (classes, cabinets, offices) | **Anila + Greza** | No document has this. Walk the building floor by floor and write room, floor, wing and directions. Greza asks staff while doing interviews. Photos only of signs, never of people |
| UMIB history | **Anila**, from Flutura's museum text | Turn `museumContent.ts` into facts with a source, so the assistant and the museum say the same thing |
| Real AI (language model) | **Flutura** | She built the AI module and its provider connection. The model only **understands the question and picks among our facts**. It never writes a date, a room or a name itself |
| Safety and privacy | **Tringa** | Shared `isCrisis` (T2), no stored questions, second check of every fact (T6), nothing private sent to the AI service |
| Screens and map look | **Genti** | The `/pyet` page, a simple floor map later, Albanian texts with me |

## When

The plan says: **"Not before the pitch: … any new AI."** So, two steps:

1. **For the demo (now):** add campus-plan and history facts to the assistant that already works. No AI service, so it cannot invent anything, and it works even without internet to OpenAI.
2. **After the pitch:** Flutura adds the language model on top, only to understand more ways of asking. The answer text still comes from our facts.

## Started (18 Dec)

- PR #40: Flutura's fix is done. "vetvrasje" written without ë now shows the help card.
- **PR #52 (A8): first step.** The assistant knows FIMK's achievements, from the museum text, each with its umib.net article.
- [K2-KAMPUSI.md](K2-KAMPUSI.md): the sheet for walking the building.

## Events, hackathons, polls, student elections

| Topic | In the app today? | In the assistant? | Proposal |
|---|---|---|---|
| **Hackathons and events** | Yes: "Hakatone dhe evente" (`/opportunities`), built by Flutura. Events, teams, requests to join | No | After the pitch: "What events are coming?" answers with the next events from that page, with a link. They are posted by people, not official, so the answer says who posted it |
| **Past wins** | In the museum | **Yes, PR #52** | Done |
| **Polls (sondazhe)** | **No.** Only named in the plan ("GJEJ: njoftime, dokumente, sondazhe") | No | A small feature: a mentor or admin asks one question, students answer anonymously, results shown only above a minimum number of answers (small-groups rule, T5). Needs an owner |
| **Student elections (zgjedhjet studentore)** | **No** | No | **Information only:** dates, how to vote, candidates' lists, from the **official** source (student parliament / umib.net), as normal facts. **No voting in CampusCare**: a real vote needs verified student identity and the university's approval |

## Rules for every fact

- One source per fact: a document, a link, or "checked on site by Anila, date".
- A second person checks it before it goes live (`checked: true`, task T6).
- Each fact has an expiry date. An expired fact is never shown.
- No names, phone numbers or emails of real people, unless the office published them itself.
- Rooms and offices change: each campus fact says when it was checked.

## What I need from the team

- **Flutura:** yes or no on this split, and on "facts first, AI after the pitch".
- **Tringa:** when T2 (`isCrisis`) is ready, so the assistant uses the shared one.
- **Greza:** an hour together to walk the building for the campus plan.
- **Anyone:** test questions. Write how *you* would ask, with your own typos; I add them to the test.
