# Genti's folder — map of the code and the team plan

Shared notes for the whole team (Flutura, Tringa, Anila, Greza, Genti) and for any coding agent (Claude, Codex, Copilot) working on CampusCare. Nothing here is used by the app; it is safe to read, copy or delete.

| File | What it is |
| --- | --- |
| **`MEGA-PLANI.md`** | **The road, step by step** (Albanian, by Flutura, 16 Dec): today → workshop → pilot → growth. Joins every team doc, resolves the conflicts, roles, what Genti asked of Flutura, the museum inside CampusCare, financing options for the team to decide, the new votes. |
| `FLUTURA-FIMK-LIVING-MUSEUM.md` | Flutura's full museum plan: rooms, "from memory to action", QR route, admin panel, 12 weeks, 1,000 € proposal, the pitch moment. |
| **`PLANI-FINAL.md`** | **Start here.** The final plan in Albanian: three doors (Gjej, Pyet, Bashkohu), the assistant, where we use AI and where not, teams, the 3D map, the pitch demo, the UMIB pilot and the voting table. |
| `CampusCare - Plani per Grezen.docx` | The short version: two pages in Albanian, written for Greza, good for anyone who wants the idea quickly. Download it to open it in Word. |
| **`idete/`** | The team's brain of ideas: every idea with its status, decisions and why, lessons, how SMU, StudentHub and Viber fit together, and a short diary. Add yours. |
| [`plani/`](plani/README.md) | **Who does what until 20 Dec:** one plan per person (in Albanian), each task with its GitHub issue, and the full goal for Codex (3D). |
| `IMPROVE-FRONTEND.md` | Detailed frontend work items (F1–F28): the crash, the main flow, Albanian, the new look, accessibility. |
| `IMPROVE-BACKEND.md` | Detailed backend work items (B1–B34): status, timers, impact numbers, museum data, pilot rules. Public version, without security details. |
| `graphify/GRAPH_REPORT.md` | The architecture on one page: main parts, the most connected files, surprising links. **Agents: read this first, before opening code.** |
| `graphify/graph.json` | The full code graph (1,234 nodes, 3,222 edges). Built from commit `c02f307`, code only, no AI service was used. |
| `PLAN.md` | Earlier draft (14 Dec), kept for reference: what to improve (every angle), who does what, and ideas to win the challenge. A proposal to discuss, not a decision. |
| `MUSEUM-PLAN.md` | The museum in detail: 3D campus outside, normal website inside. Merges Tringa's, Flutura's and Genti's ideas, with tools, timeline, roles, budget and a voting table. |
| `NOTES-2026-12-14.md` | Notes from 14 Dec: how the museum idea grew, what each plan is best at, what to do and not do, facts checked, open questions. |
| `upshift-pdf/` | The official UPSHIFT Mitrovica announcement (PDF, Albanian) and `SUMMARY.md`: the facts, what it does not say, what it means for our plan, questions for the organisers. |
| `3d-sources/` | How we build the 3D campus: our own Blender model, shown with Three.js. Steps, rules, sources (map data, UMIB's videos and photos) and why not Google's 3D. |

## Using the graph

The graph tells you which files depend on what, so you open only the files that matter.

1. Read `graphify/GRAPH_REPORT.md` (about 14 KB).
2. Ask the graph, using **real names from the code** (`AppError`, `useAuth`, `AppRoutes`), not plain sentences:

```bash
graphify explain "AppError" --graph Genti/graphify/graph.json
graphify path "LoginPage" "AuthContext" --graph Genti/graphify/graph.json
graphify query "useAuth" --graph Genti/graphify/graph.json
```

3. Open only the files it points to (`file:line` is in the output).

The graph is a snapshot. After pulling new code, check `git rev-parse --short HEAD` against the commit in the report; if they differ it may be stale. Refresh it from the repo root:

```bash
graphify extract . --code-only --no-viz
graphify cluster-only . --no-viz
cp graphify-out/GRAPH_REPORT.md graphify-out/graph.json Genti/graphify/
```

Always use `--code-only`. Without it, Graphify sends docs and images to an outside AI service. Do not run `graphify install` or any `graphify hook install`: they change global settings and git hooks. Graphify is `graphifyy` on PyPI (Apache-2.0, from `Graphify-Labs/graphify`).

## Running the project

See the root `README.md`. It needs Node, PostgreSQL, `backend/.env` and `frontend/.env` (copy from the `.env.example` files, never commit the real ones). Demo seed: `npm run migrate` then `npm run seed` inside `backend/`.
