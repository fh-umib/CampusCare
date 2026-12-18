# Review: PR #6, "CampusCare: plani final për UPSHIFT, idetë e ekipit dhe harta 3D" (Genti)

Reviewed 15 Dec 2026 at commit `4bcda87` (branch `genti/museum-plan`). This is a review only: nothing approved or merged.
The PR has 20 files: Markdown, a PDF, an image, GeoJSON and one Word summary (listed at the end).

## Verdict

**Strong plan, recommend we vote on it as the base plan, with the fixes below.** It is the only document that pulls everything together (code review, Tringa's and Flutura's plans, the museum, SMU/StudentHub, AI) and it starts from the problem text we actually **submitted** in the application. That alone makes it a better base than V1 in `upshift/00` (stress + shame), which risks a pitch that doesn't match our application.

## What is very good

1. **Three doors: Gjej · Pyet · Bashkohu.** It turns ten scattered modules into one simple story a jury can repeat.
2. **"Nuk e di" as the memorable moment.** An AI that knows when to hand over to a human is a real differentiator and fits UNICEF's AI guidance.
3. **A clear AI yes/no list (§8).** No AI in mentor chats, stress, crises or grades. This shows mature judgment, which judges value.
4. **Honest about competition (§2).** "Abroad these are separate apps. We bring them together in Albanian" is defensible. "Nothing like this exists" would not be.
5. **A realistic cut list (§11).** It says what gets dropped if time runs out, and list A is protected.
6. **Measurable pilot targets and stop rules (§13).** Rare in student pitches, and convincing.
7. **Privacy limits.** Never ask for the SMU password, consent before publishing, "Hiqe këtë" on every page.

## Issues to fix before we vote

| # | Where | Issue | Suggestion |
|---|---|---|---|
| 1 | §2, §12 | **The community fit is weak.** The official PDF says the programme is for young people aged 15–24 across the whole municipality. The plan is almost entirely about UMIB students | Add one line plus one demo beat for high-school students and young people from villages ("see the university before you arrive", one entry point for all communities). Survey high-school students too (§11-D already suggests it) |
| 2 | §11 | **Too much for 3 days.** List A alone has the announcements page (M), the assistant (M), 30 checked facts (M) plus five fixes; list B adds the 3D map | Agree with Flutura's condition: if the AI key and 30 facts aren't ready by Saturday, the **Announcements page leads**. Name **one person who owns the AI key** today (§17 still says "unknown") |
| 3 | §14 | The **1,000 € budget is unconfirmed** (the PDF gives no amount) | Show it as "Pilot budget (assumes 1,000 €)" until organisers confirm |
| 4 | §8 | AI cost "≈ $5 per 1,000 questions" relies on a price page, not a test | Run the 20-question test and report the real cost and accuracy |
| 5 | §6 | "Studentët, mentorët dhe administratorët nuk e shohin emrin" is a promise. The code doesn't keep it yet (B1/B2, and anyone can still register as a mentor until PR #3 merges) | Keep the plan's own rule: **don't say it in the pitch until B1, B2 and B4 are merged and tested** |
| 6 | `3d-sources/google-earth-fimk-reference.jpg` | A **Google Earth screenshot committed to a public repo**. Genti's own notes say Google's terms forbid copying | Remove the image from the PR and link to the Google Earth view instead |
| 7 | `3d-sources` | Google Photorealistic 3D Tiles needs **billing on a Google Cloud account**. Pricing not checked | Keep M0 as "photo or OSM model" for the pitch. Only consider Google 3D for the pilot |
| 8 | §12 demo | Slide 0:25 says "X nga Y studentë": **depends on our survey** | Survey must ask about missed announcements (my draft does: Q4, Q5) |
| 9 | Size | 2,400 lines across 19 files. Hard for 5 people to read before Friday | Keep `PLANI-FINAL.md` as the single source and link the rest as appendices |
| 10 | Language | Two PRs (#4 and #6) both claim to be "the" plan | After the vote, close or merge one so the team has **one** plan |

## The Word file: `Genti/CampusCare - Plani per Grezen.docx` (added in `4bcda87`)

A 2-page summary of `PLANI-FINAL.md` for Greza (and us). It ends by asking "Çka do të ndryshoje ti?"

**Good:** short and clear, written in plain Albanian, and honest (it says Flutura built the app, the 1,000 € is unconfirmed, and roles aren't decided). It credits each person's ideas and leads with the problem from our application.

**What I'd change:**

| # | Issue | Suggestion |
|---|---|---|
| 1 | "Çka do të bëjmë" lists **four** parts (Gjej, Pyet, Bashkohu, Harta 3D). The plan has **three** doors, with the map under Bashkohu | Put the map inside Bashkohu, so the doc says "three doors" like the plan |
| 2 | "Ka funksionuar më parë… ka fituar një aplikacion i studentëve…" has no name or source | Name it and link it, or remove it. A jury may ask |
| 3 | Same community gap as the plan: only UMIB students. The programme is for ages 15–24 across all of Mitrovica | Add one line: high-school students and young people from villages and all communities |
| 4 | "E masim" (we measure it), but the survey and interviews aren't mentioned anywhere in "Si vazhdojmë" | Add: "Anketa (40+ përgjigje) dhe intervista para punëtorisë: Anila dhe Greza" |
| 5 | Inclusion line: "ata që kanë turp të pyesin" | Good. Back it up with survey Q7/Q8 numbers once we have them |
| 6 | A binary .docx in Git can't be reviewed line by line, and it will drift from `PLANI-FINAL.md` | Fine for sharing. Treat `PLANI-FINAL.md` as the source and re-export the doc after the vote |

## My votes (draft, Anila to confirm)

| # | Decision | Draft vote |
|---|---|---|
| 1 | Pitch sentence = submitted problem | Yes |
| 2 | Three doors | Yes |
| 3 | What leads | Assistant + "nuk e di", fall back to Announcements (as Flutura said) |
| 4 | Where no AI | Yes |
| 5 | Viber | Yes |
| 6 | Who forms teams | Yes |
| 7 | Museum | Yes, separate page, ~20 s in the pitch |
| 8 | Admin reads private requests | No |
| 9 | Roles | Anila: research, survey, interviews, Albanian texts, fact checking (K1) |
| 10 | SMU / StudentHub | Connect, don't replace |
| 11 | Name for "mentor" | "Shok mbështetës" is clear. Test 2–3 options in the survey/interviews |

## Files in the PR

`Genti/PLANI-FINAL.md` (main plan), `MUSEUM-PLAN.md`, `IMPROVE-FRONTEND.md`, `IMPROVE-BACKEND.md`, `PLAN.md` (updated), `NOTES-2026-12-14.md`, `README.md`, `idete/` (7 files: ideas, decisions, lessons, systems, similar apps, diary), `upshift-pdf/` (official PDF + summary), `3d-sources/` (README, OSM GeoJSON, Google Earth screenshot), `CampusCare - Plani per Grezen.docx` (2-page summary).
