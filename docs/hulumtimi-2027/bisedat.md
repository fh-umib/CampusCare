# CampusCare: chat, groups and communities — research findings

> **Hulumtim për ekipin, 22 dhjetor 2026. Teksti është në anglisht, përmbledhja shqip është te [README](README.md).** I mbledhur me AI nga faqe publike. Askush nga ekipi nuk e ka kontrolluar ende: hape burimin para se ta përdorësh një fakt.
>
> **Të vendosura pas hulumtimit, vlejnë mbi tekstin:** çdo student ka llogari umib.net · serverin e jep universiteti · AI-ja e vërtetë hyn në planin e shkurtit. Shih [planin e detajuar](../PLANI-I-DETAJUAR-SHKURT-2027.md).

Checked 22 Dec 2026. Prices are from the vendors' own pages on that date unless marked. "Unverified" = I could not confirm it on a primary source in this pass. No personal data in this file.

Context: UMIB, ~1,400 active students, 6 faculties. Existing stack: React 19 + Vite (Vercel), Express + PostgreSQL (Neon) + JWT + Socket.IO (Render). The app already has persisted 1-to-1 support chat (persist before broadcast, client message UUID dedupe, typing, per-conversation read timestamps), `event_team_messages`, a `notifications` table + bell, `audit_logs`, and announcements with kinds.

---

## 1. Build vs embed

### Recommendation (one line)

**Build: extend the existing Socket.IO + Postgres chat into spaces / channels / DMs. Do not embed a third-party chat.** Running cost about **$15–50 per month** against **$3,600–4,800 per year** for a hosted chat API, and no self-hosted suite fits without a user cap, a missing Albanian UI, or a second login and a second app.

Why, in order of weight:

1. **The scale is tiny.** ~1,500 monthly users and a few hundred concurrent sockets is well inside one Node process. Socket.IO's own benchmark charts go to 10,000 clients on one node, memory "should scale linearly" with clients; the first hard ceiling it names is ~1,000 connections at the default 1,024 open-file limit, which is a config value. A university course chat with 1,400 students and "over 1000 students online at once" ran on one self-hosted server (Zulip, TUM case study).
2. **The hard parts already exist in the repo:** JWT socket handshake, authorised rooms, persist-then-broadcast, idempotent client message ids, rate limiting, read timestamps, notifications, audit log. Channels are the same pattern with a membership table.
3. **The value of CampusCare is integration**, not chat on its own: a schedule change posted by a professor must become an announcement, a notification in the right category, and a message in the right class group; a file in chat must land in the documents vault. An embedded product keeps its own users, permissions, notifications and files, so every one of those links becomes sync code.
4. **Money and data.** Hosted APIs put all student messages (including minors') on a US vendor and cost thousands per year for 1,500 users. The bill never ends.
5. **Albanian UI and one identity.** Own code = Albanian from day one, one login, one notification bell.
6. **A big student workforce is good at feature work** (reactions, polls, pins) and bad at operating someone else's server (Matrix/Mattermost upgrades, bridges, push gateways).

Risks of building, and how to contain them:

- **Mobile push** is the weakest point of a web app (section 4). Plan the PWA + Web Push from week 1.
- **Moderation tooling must be built** (reports, timeouts, audit). It is small but must not slip to "later" (section 5).
- **Scope creep.** No E2EE, no voice/video calls, no voice messages, no federation, no bots in v1.
- **Reliability.** Leave Render's free tier: a free web service "spins down" after 15 minutes without traffic and takes about a minute to wake, which kills realtime.

### What it costs at ~1,500 MAU

| Option | Licence | Cost at ~1,500 MAU | Verdict |
|---|---|---|---|
| **Build on Socket.IO + Postgres** | own code | Render $7 (512 MB) or $25 (2 GB) + Neon usage + R2 (10 GB free) ≈ **$15–50/mo** | **Recommended** |
| Stream Chat | proprietary SaaS | Free "Build" stops at 1,000 MAU / 100 concurrent. "Start" **$399/mo** annual ($499 monthly), 10,000 MAU, 500 concurrent | Best SDK, too expensive, data leaves |
| Sendbird | proprietary SaaS | Starter 5K **$349/mo** annual ($399 monthly); concurrency capped at 5% of MAU limit (= 250) | Expensive, concurrency tight |
| CometChat | proprietary SaaS | Basic 1,000-MAU tier $239/mo annual + $0.10 per extra MAU, or 10,000 tier **$299/mo** annual | Expensive |
| TalkJS | proprietary SaaS | Basic **€249/mo**, 10,000 MAU, but group chats max **100 participants** (Growth €499: 300) | Class groups do not fit |

| Option | Licence | Cost at ~1,500 MAU | Verdict |
|---|---|---|---|
| Matrix (Synapse + matrix-js-sdk or Element) | Synapse AGPL-3.0 or commercial; matrix-js-sdk Apache-2.0 | Software free; one VPS (cost unverified) | Powerful, too heavy for 9 weeks |
| Mattermost | Team Edition MIT; Entry/Enterprise commercial | Team Edition is for "under 250 activated users"; free Entry shows only 10,000 messages of history; paid = contact sales | Does not fit 1,400 users for free |
| Rocket.Chat | Community MIT (core); EE dirs commercial | Community "up to 100 concurrent users", 10,000 push/month; Starter free up to 50 users; paid = quote | Caps too low |
| Zulip | Apache-2.0 | Self-hosted free, unlimited users, but mobile push free only up to 10 users unless sponsored (education may qualify); Cloud education non-profit $0.67/user/mo ≈ **$1,005/mo** | Best self-hosted fit, but separate app, no Albanian |
| Supabase Realtime / Ably / Pusher | SaaS transports | Supabase Pro $25/mo (500 concurrent, 5M msgs); Ably Pro $29/mo at 1K MAU + $0.05/extra MAU; Pusher Startup $49/mo (500 concurrent) | Transport only: replaces Socket.IO, which already works |

### Per-option notes

**Hosted chat APIs (Stream, Sendbird, TalkJS, CometChat)**
- Integration with own JWT: all use the same pattern (your backend mints a user token with the vendor secret after your own login). 1–2 weeks to a working chat with their React components. Lowest effort of all options.
- Moderation included: yes (word lists, block, flag/review; AI moderation on higher tiers at CometChat). TalkJS: word blacklists and contact masking on all plans.
- Albanian: not built in. Stream's React SDK "ships English only; every other language is a dictionary you register" (`registerTranslation("sq", …)`); Day.js has an `sq` locale. Others: unverified, assume custom strings.
- Mobile push: included, but needs a native app or their web push setup.
- Attachments: included (TalkJS 100 MB max per file on Basic/Growth).
- Risks: yearly cost for ever; vendor lock-in; student data (17-year-olds included) processed abroad by a US company, which needs a transfer assessment under Kosovo's data protection law; announcements, documents and notification categories still have to be bridged into their model. Stream's "Maker" credit ($100/mo) is for teams under 5 people and under $10k monthly revenue, so a large team probably does not qualify.

**Matrix**
- Effort: high. Synapse supports a JWT login type (`org.matrix.login.jwt`), so the CampusCare backend can sign users in, but you then either embed Element (an iframe app with its own UX) or build your own UI on matrix-js-sdk (rooms, sync, E2EE key handling). Realistically 4–6 weeks before feature parity with what the repo has today (my estimate).
- Moderation: room power levels, bans, redactions; server-side tools (Draupnir-type bots) are a separate thing to run (unverified detail).
- Albanian: Element Web ships `sq.json` (checked in the public repo).
- Push: needs Element mobile apps or your own push gateway.
- Risks: operations (upgrades, media store, database growth), E2EE support burden. TU Dresden's Matrix terms show the real cost: sessions removed after 120 days of inactivity, users told to export keys, "encrypted messages received while your login was inactive can't be recovered". Federation means the university "cannot delete" data on other servers. Dendrite/Conduit status: unverified, not evaluated further.
- When it would be right: if UMIB wanted an interoperable, long-term messenger run by an IT department, as German/Austrian universities do. Not for a 9-week student build.

**Mattermost**
- Team Edition (MIT) is "for small teams… under 250 activated users"; v11 lowered the limit from 1,000 to 250 (forum reports disagree whether it is hard). Free "Entry" shows only "10,000 Channel messages history across all channels". Professional is for "up to 250 users"; prices are no longer on the page (contact sales).
- No Albanian in the shipped locales (checked the repo's i18n folder).
- Verdict: ruled out by size and language.

**Rocket.Chat**
- Community (MIT): "up to 100 concurrent users" and 10,000 push notifications per month per the docs; Starter free up to 50 users; paid plans by quote. Has an Albanian locale file (`sq.i18n.json`, checked).
- A German university's Rocket.Chat service is reported as being discontinued on 31 March 2026 in favour of Matrix (from a search snippet; the page now returns 404, unverified).
- Verdict: caps too low for 1,400 students without a paid quote.

**Zulip**
- Apache-2.0, self-hosted with no user cap. Mobile push on the free self-hosted plan only for up to 10 users, unless the organisation gets the free Community plan ("many education and non-profit organizations" are eligible, by application). Cloud: free plan keeps 10,000 messages of search history and 5 GB; education non-profit Standard $0.67/user/month annual.
- No Albanian locale in the repo (checked). No embed SDK; it would be a second app with its own UI (unverified whether a deep embed is possible).
- Topic-per-channel model is excellent for course Q&A (TUM: "1500+ messages per homework exercise" stayed manageable) but is not what Viber users expect.
- Verdict: the right choice if the decision were "run a separate chat tool". It is not the decision here.

**Realtime transports (Supabase Realtime, Ably, Pusher)**
- They replace the socket layer only. Channels, permissions, history, moderation and UI are still yours. Socket.IO already does this job in the repo at no extra cost. No reason to switch.

---

## 2. Minimum feature set to replace a Viber class group

How the big products structure it (this decides the model):

- **Viber**: group = max 250 members, phone numbers visible, new members do **not** see earlier messages. Community = unlimited members, phone numbers hidden, **full history for new members**, super-admins/admins, posting can be restricted to admins. Channel = one-way broadcast.
- **WhatsApp Communities**: one announcement group where admins post + up to 100 topic groups; 2,000 members per community (secondary sources for the 100 figure). Groups support polls, reactions, files, events.
- **Discord**: server → categories → channels; roles and permissions; announcement channels; threads and forum channels; polls (max 10 answers, up to 32 days); AutoMod; per-server and per-channel notification levels.
- **Slack**: workspace → channels; threads; pins; mentions and keywords; notification schedule; admins can restrict edit/delete.
- **Telegram**: groups up to 200,000; channels for broadcast; topics inside groups; admins choose whether new members see history; pinned messages notify all; polls up to 12 options.

Structure to copy: **Discord's "space with channels" + WhatsApp's "one admin-only announcement channel per space" + Viber Community's "new members see history, phone numbers hidden".**

- Space types: Faculty → Programme+Year (the "class group") → Course; plus student-created Clubs and Event/Hackathon spaces.
- Every official space gets `#njoftime` (staff and class reps post, everyone reads) and `#biseda` (everyone posts). Course spaces add `#materiale` (linked to the documents vault).
- Membership of official spaces is **automatic from programme/year**, never by invite. This is the main thing Viber cannot do.

### Must-have for launch (students would refuse to switch without these)

| # | Feature | Why |
|---|---|---|
| 1 | Auto-created groups per faculty / programme+year / course | Removes the "who has the link" step; the group is full on day 1 |
| 2 | Admin-only announcement channel per space | WhatsApp, Viber and Discord all separate official posts from chatter; fixes "the notice got buried" |
| 3 | Direct messages (1-to-1) | Half of Viber use; with message requests for strangers (section 5) |
| 4 | Student-created groups with invite link + QR | The Discord/hackathon use case; private by default |
| 5 | Photo and file attachments (PDF, DOCX, PPTX, XLSX, images) that never expire | A common complaint: Viber media that stop opening |

| # | Feature | Why |
|---|---|---|
| 6 | Reply-to (quote) | Baseline in every messenger; a busy group is unreadable without it |
| 7 | @mentions incl. `@të-gjithë` restricted to moderators | Needed for "mentions only" notifications to work |
| 8 | Reactions | Cuts "ok / faleminderit" noise; doubles as a quick acknowledgement |
| 9 | Pinned messages | Schedule, exam dates and rules live here in Viber groups today |
| 10 | Polls | Listed in today's Viber usage; class reps use them weekly |

| # | Feature | Why |
|---|---|---|
| 11 | Mute + notify level per channel (all / mentions / none) | Without it people disable notifications for the whole app |
| 12 | Unread markers and counts | Already half-built (read timestamps) |
| 13 | Search inside a channel and across my channels | "Where is that file / date" is the daily question |
| 14 | Edit (15 min) and delete own message; moderator delete | WhatsApp allows edits for 15 minutes with an "edited" label; unlimited edits let people rewrite history in disputes |
| 15 | Report, block, moderator roles, timeouts, audit log | A university-run chat cannot open without them (section 5) |
| 16 | Web push on phone | No push = students keep Viber as the alert channel |

### Later (after launch)

| Feature | Why later |
|---|---|
| Threads / topics | Reply-to covers 90%. Add Telegram-style topics or Discord-style threads for course Q&A once volume shows the need |
| Voice messages | Popular on Viber, but unsearchable, hard to moderate, storage-heavy |
| Per-message read receipts in groups | Discord and Slack have none; costly rows. Keep unread cursors; give staff a "seen by N" count on announcements |
| "Seen" in DMs | Optional, user-switchable |
| Voice/video calls, screen share | Different product; link out to Meet/Teams |

| Feature | Why later |
|---|---|
| Forwarding between channels | Nice, also a spam vector |
| Scheduled messages for staff | Useful for professors; small job after launch |
| Bots / integrations / webhooks | After the core is stable |
| Presence (online dot) | Low value, privacy cost; show only in DMs if at all |
| Custom emoji, stickers, GIF search | Fun, zero need |

Limits worth copying: message 2,000–4,000 characters (Discord 2,000; the repo already validates 2,000); poll max 10 options (Discord) or 12 (Telegram); file 50 MB (Viber API file limit) with 25 MB as a starting cap; pins max 50 per channel (Discord's pin page size, the cap itself unverified).

---

## 3. Data model and scaling sketch (build option)

### Tables

```sql
-- Containers
spaces(id uuid pk, kind text check (kind in ('faculty','cohort','course','club','event')),
       parent_space_id uuid null, name text, slug text unique,
       visibility text check (visibility in ('official','open','private')),
       source_key text unique null,        -- e.g. '<faculty>/<programme>/<year>' for enrolment sync
       created_by uuid, created_at timestamptz, archived_at timestamptz null);

channels(id uuid pk, space_id uuid null,   -- null for DMs
         kind text check (kind in ('text','announcement','dm','group_dm')),
         name text, topic text,
         posting_policy text default 'everyone',  -- 'everyone' | 'moderators'
         slowmode_seconds int default 0,
         last_message_id bigint null,      -- for cheap unread checks
         dm_key text unique null,          -- 'lowUuid:highUuid' so a DM pair is unique
         created_at timestamptz, archived_at timestamptz null);

-- Who is where, with what power and what settings
space_members(space_id, user_id, role text check (role in ('owner','moderator','member')),
              joined_at, primary key (space_id, user_id));

channel_members(channel_id, user_id,
                last_read_message_id bigint default 0,
                notify_level text null,    -- null = inherit; 'all'|'mentions'|'none'
                muted_until timestamptz null,
                joined_at, primary key (channel_id, user_id));
-- index channel_members(user_id)

-- Messages: bigint identity id = ordering key and pagination cursor
messages(id bigint generated always as identity pk,
         channel_id uuid not null, author_id uuid null,
         kind text default 'text',         -- 'text'|'system'|'poll'
         body varchar(4000), reply_to_id bigint null,
         client_message_id uuid null,
         mentions_everyone boolean default false,
         created_at timestamptz default now(), edited_at timestamptz null,
         deleted_at timestamptz null, deleted_by uuid null,
         pinned_at timestamptz null, pinned_by uuid null,
         search tsvector generated always as (to_tsvector('simple', coalesce(body,''))) stored,
         unique (channel_id, author_id, client_message_id));
-- index messages(channel_id, id desc)                              -- history
-- index messages(channel_id, pinned_at) where pinned_at is not null -- pins
-- gin  index messages(search)                                       -- search

message_mentions(message_id bigint, user_id uuid, primary key (message_id, user_id));
-- index message_mentions(user_id, message_id desc)   -- "my mentions"

message_reactions(message_id bigint, user_id uuid, emoji varchar(16),
                  created_at, primary key (message_id, user_id, emoji));

attachments(id uuid pk, message_id bigint null, document_id uuid null, -- link to documents vault
            uploader_id uuid, storage_key text, file_name text, mime text,
            size_bytes bigint, sha256 char(64), scan_status text default 'pending',
            created_at);

polls(message_id bigint pk, question varchar(300), multi boolean, anonymous boolean, closes_at timestamptz);
poll_options(id uuid pk, message_id bigint, position int, label varchar(80));
poll_votes(option_id uuid, user_id uuid, message_id bigint, primary key (option_id, user_id));

-- Safety
reports(id uuid pk, reporter_id, message_id bigint, channel_id uuid, reason text, note text,
        snapshot jsonb,                    -- reported message + N before/after, frozen at report time
        status text default 'open', handled_by uuid null, handled_at, resolution text);
user_blocks(blocker_id, blocked_id, created_at, primary key (blocker_id, blocked_id));
sanctions(id uuid pk, user_id, space_id uuid null, kind text check (kind in ('timeout','ban')),
          until timestamptz null, reason text, issued_by uuid, created_at);
invites(code text pk, space_id uuid, created_by uuid, expires_at, max_uses int, uses int default 0);

-- Notifications
push_subscriptions(id uuid pk, user_id, endpoint text unique, p256dh text, auth text,
                   user_agent text, created_at, last_success_at);
notification_prefs(user_id, category text, in_app boolean, push boolean,
                   digest text default 'off',   -- 'off'|'daily'|'weekly'
                   primary key (user_id, category));
-- users: quiet_start time, quiet_end time, timezone
-- notifications (existing): add category, channel_id, message_id, collapse_key
```

Notes:

- Reuse the existing `audit_logs` table for every moderator action.
- `event_team_messages` and the Discord-invite column become a migration into `spaces(kind='event')` + one channel per team; the support chat stays separate (different privacy rules: admins must not read it).
- Albanian has no built-in Postgres text-search dictionary (from general knowledge, unverified here), so use the `simple` configuration plus `unaccent` so `e` finds `ë` and `c` finds `ç`. Add `pg_trgm` later for partial-word search.

### Pagination and unread

- History: keyset, never OFFSET: `where channel_id = $1 and id < $before order by id desc limit 50`.
- After reconnect: `where channel_id = $1 and id > $lastSeen order by id limit 200`. Socket.IO says connection state recovery "will not always be successful" and the Redis adapter does not support it, so the REST catch-up is the real mechanism. The repo already refetches on remount.
- Unread badge: compare `channels.last_message_id` with `channel_members.last_read_message_id`; count only when opening the list, capped at "99+". Mention badge from `message_mentions`.

### Fan-out

- On connect a socket joins `user:<id>` (exists) and `channel:<id>` for each membership (10–30 rooms per student).
- Send path: validate → rate-limit → insert → `io.to('channel:<id>').emit('message:new', …)` → enqueue notification job. A 1,400-member announcement emit is one room broadcast; trivial.
- The heavy part is **push**, not sockets: compute recipients (members − muted − notify level − quiet hours − currently viewing), then send Web Push in a background worker (a jobs table or pg-boss), in batches, deleting subscriptions that return 404/410. Never in the request path.

### Presence and typing

- Typing: transient, throttled, 3-second expiry (exists).
- Presence: in-memory `userId → socket count`. Do not persist. Show only in DMs, or not at all in v1.

### One instance or more

- **One instance is enough** for ~1,500 MAU and a few hundred concurrent. Use a paid always-on Render instance ($7 with 512 MB works; $25 with 2 GB gives headroom for uploads and push bursts). Load-test 500–1,000 sockets (k6 or Artillery) in week 8.
- Prepare, do not deploy, horizontal scaling: with several nodes Socket.IO needs an adapter (Redis: Render Key Value $10/mo for 250 connections) **and** sticky sessions, unless long-polling is disabled, in which case "sticky sessions are no longer required". There is also a Postgres adapter (LISTEN/NOTIFY) that avoids Redis; whether it works through Neon's pooled connection is unverified. With the Redis adapter, if Redis drops, packets only reach clients on the same node — one more reason the REST catch-up must exist.
- Second instance only when p95 send latency or memory says so, not before.

### Volume and retention (estimate, my assumptions)

- 1,400 users × 20 messages/day ≈ 28,000/day ≈ 10 million/year; at ~300–500 bytes per row with indexes ≈ 3–5 GB/year. Neon charges $0.35 per GB-month. No partitioning needed below ~100 million rows.
- Attachments in object storage (Cloudflare R2: 10 GB free, then $0.015–0.0185 per GB-month, no egress fee), never in Postgres. Upload by presigned URL so files do not pass through the Node process.
- Proposed retention (needs sign-off by the university's data protection officer):
  - Class/course channels: current academic year + 1, then archive read-only, delete at 24 months.
  - DMs and student-created groups: 12 months rolling (Freiburg keeps chat histories "at most 12 months").
  - Chat attachments: deleted 12 months after last access unless saved to the documents vault (TU Dresden deletes files "12 months after last access" and says chat is "not intended for longer-term storage").
  - Deleted messages: soft delete, hard delete after 30 days. Report snapshots: 12 months.
  - Accounts: deactivate when the student leaves; TU Dresden deactivates the chat account 15 months after the login expires.

---

## 4. Notification design

### How Discord and Slack model it

- **Discord**: per server: All Messages / Only @mentions / Nothing, plus toggles "Suppress @everyone and @here" and "Suppress All Role @mentions", plus mute. Per channel: override with the same levels, or "Use Server Default". "Nothing" still lets the unread dot show; "Mute" silences everything. (Help-centre page blocks automated fetch; taken from Discord's blog and search snippets of the help article.)
- **Slack**: "Everything" or "Mentions and direct messages"; channel-specific exceptions; keyword alerts; thread-reply setting; a **notification schedule** that pauses outside chosen hours; mobile push delayed until the desktop is inactive.

Take from both: a three-level setting inherited space → channel, mentions as the default for big groups, a schedule (quiet hours), and "do not push to the phone if the web app is open and focused".

### Categories for CampusCare

| Category (Albanian label) | Source | Default |
|---|---|---|
| 1. Njoftime zyrtare | Faculty / dean's office / student office announcements | In-app + push, instant. In-app cannot be switched off |
| 2. Ligjërata & orari | Existing kinds `ligjerate`, `salle`; only my courses | In-app + push, instant |
| 3. Provime & afate | Existing kinds `provim`, `afat` | In-app + push, instant, plus a reminder 24 h before |
| 4. Evente & hackathone | Events module, team invites | In-app; push only for events I marked or teams I am in |
| 5. Grupe & biseda | DMs, mentions, replies to me, group messages | DMs and mentions: push. Other messages: per-channel level |

| Category (Albanian label) | Source | Default |
|---|---|---|
| 6. Dokumente | New file in my course / my upload was commented | In-app + daily digest, no push |
| 7. Ndihmë | Mentor replies (support chat) | Push with neutral text only ("Ke një përgjigje të re"), never the content |
| 8. Llogaria & siguria | Login, moderation actions on me, report outcomes | Always on |

The bell gets the same eight filters as tabs/chips. `tjeter` announcements go to category 1 or 4 depending on the author's role.

### Per-channel settings

- Levels: **Default / Të gjitha / Vetëm përmendjet / Asgjë**, plus **Hesht për 1 orë / 8 orë / 24 orë / derisa ta ndez**.
- Defaults: DMs and groups up to 20 members = all; larger groups = mentions only; announcement channels = all.
- `@të-gjithë` only for moderators and staff, with a per-user "suppress @të-gjithë" switch (Discord's toggle).

### Instant vs digest, quiet hours

- Instant: categories 1, 2, 3, 7, 8 and DMs/mentions in 5.
- Digest: one push or email at 18:00 with counts for categories 4 and 6 and unread group activity. Weekly email digest optional. A digest is also the fallback for students who never enable push.
- Quiet hours default 22:00–07:00: pushes are held and delivered as one summary in the morning. Exception: an "urgent" flag on official announcements, limited by role and by quota (for example 2 per month per faculty) so it stays meaningful.
- Collapse bursts: if a channel gets 30 messages in 2 minutes, send one push ("12 mesazhe të reja në …"), replaced in place.

### Web Push facts that shape the design

- A push service only has to accept a payload of **4,096 bytes**; larger can get HTTP 413. Keep the encrypted payload under ~3 KB: `{type, category, channelId, messageId, title ≤ 60 chars, body ≤ 120 chars, url}`. The client fetches the rest.
- Use the `Topic` header (one topic per channel) so a newer push replaces a queued one; `Urgency: high` only for DMs, mentions and official urgent posts; `TTL` 24 h for announcements, 1 h for chat. VAPID JWT expiry max 24 h (12 h recommended).
- **iOS**: Web Push works only from iOS/iPadOS 16.4 and only for a web app **added to the Home Screen**, with permission asked "in response to direct user interaction". So onboarding needs an "install CampusCare" step with screenshots, and the permission prompt must come from a button, never on page load.
- Android Chrome: works from the browser, better when installed.
- If push opt-in stays low after the pilot, wrap the same web app in a native shell (Capacitor or similar) for store distribution and native push. Decide with pilot numbers, not now.

---

## 5. Safety and moderation for a university-run chat

### What other universities publish

- **University of Freiburg (Matrix terms of use)**: real name and account are visible to other internal users; "users are not anonymous"; confidential, highly personal and health-related information "may not be communicated" in the messenger; formal decisions must go through another channel; room admins/moderators must remove illegal content and report it to a named office; accounts can be suspended; log data is analysed only on reasonable suspicion of misuse; chat histories kept at most 12 months; data deleted 12 months after access ends.
- **TU Dresden (Matrix terms of use)**: account tied to the university login; deactivated 15 months after the login expires; files deleted 12 months after last access; chat is not long-term storage; E2EE key loss is the user's problem; federated copies cannot be deleted by the university.
- **Discord Student Hubs**: entry only with a school-issued email; hubs are "not affiliated with or managed by a school or school staff"; servers are student-run and may include non-students. Reported problem: school mail filters block the verification email.
- **US universities on Discord** (from search summaries): official servers follow university rules while unofficial ones are not moderated by staff and violations go to the dean of students (UNT); a student organisation "is responsible for managing and moderating" its own server (DePaul); organisation servers should reference the student code of conduct and register with the student-involvement office (CU Boulder; page needs login, unverified in detail).
- **TUM (Zulip)**: self-hosting was chosen because cloud tools were "non-starters" under European student-data rules.

Lessons: tie accounts to enrolment; no anonymity towards the institution; say in writing what must not be posted; make group owners responsible; staff act on reports instead of reading along; fixed retention; logs only on suspicion.

### Kosovo law points (Law No. 06/L-082 on Protection of Personal Data, text checked)

- Art. 7: a child's consent for information society services is valid from **16**; under 16 needs parental consent. A 17-year-old first-year can consent alone, but is still a minor, so safer defaults apply.
- Art. 16: right to erasure "without undue delay". Art. 33: breach notification to the Information and Privacy Agency within **72 hours**. Art. 35: data protection impact assessment for high-risk processing. Art. 37: a public body must designate a data protection officer. Storage limitation: delete or anonymise when the purpose is fulfilled.
- Action: get the university's data protection officer to approve the retention table, the report/break-glass procedure and a short impact assessment **before** launch. Whether the legal basis is consent or public task is a question for them (not legal advice).

### Rules to build in

**Identity and roles**
1. Only verified, enrolled students and staff. Real name shown in official spaces. No guest accounts in v1.
2. Roles: Student, Class representative (moderator of the cohort space), Group owner/moderator (student-created groups), Staff/Professor (post in announcement channels of their courses), Faculty moderator (2–3 named staff who handle reports), Admin (technical, no message reading).
3. Every moderator action (delete, timeout, ban, role change, report decision) goes to `audit_logs` with actor, target, reason. Moderators cannot edit other people's messages, only remove them.

**Reporting and enforcement**
4. Report on every message and profile: reasons (harassment, hate, sexual content, spam, private data/grades, other). The report stores a snapshot of the message plus a few before and after, so later deletion does not erase evidence.
5. Routing: group moderators first for spam/off-topic; harassment, threats, sexual content and anything involving a minor go straight to faculty moderators. Target: first response within one working day; reporter gets a result notification.
6. Ladder: delete → warning → timeout (1 h / 24 h / 7 d) → space ban → account suspension by the faculty under the student code of conduct. Appeals to a person who did not make the decision.
7. Block: a blocked user cannot DM you, and their messages are collapsed in shared groups. Blocking is silent.

**Abuse prevention**
8. DMs: free between members of the same cohort/course or after any earlier exchange; otherwise a **message request** that must be accepted. Limit new DM requests (for example 10 per day).
9. Rate limits: about 5 messages per 5 seconds per user per channel, slowmode option per channel, upload limits per hour, link limits for accounts younger than 7 days. `@të-gjithë` for moderators only.
10. Word filter: an Albanian + English list per space with three actions (block, flag for review, allow) and whole-word matching, as Discord's AutoMod does (keyword lists, exemptions by role/channel, timeout as a response). Keep the list editable by faculty moderators; expect false positives.
11. Files: allow-list of types (pdf, docx, pptx, xlsx, png, jpg, zip), size cap, checksum, virus scan before the file becomes downloadable, served from a separate download domain with `Content-Disposition: attachment`.

**Encryption**
12. **No end-to-end encryption in v1, not for groups and not for DMs.** Groups need server-side search, history for new members, reporting and moderation; Discord text and Telegram cloud chats work the same way (Telegram: cloud chats use "server-client encryption", only secret chats are client-client). E2EE on the web means key backup, multi-device and lost-key support, which is what the Matrix universities warn their users about.
13. Instead: TLS in transit, encryption at rest (provider level), DM content **not readable by admins or staff in any normal screen** (the repo already does this for support chat). Access to DM content only (a) through a report, limited to the reported snapshot, or (b) break-glass for a legal request, approved by two named people and written to the audit log. Say this openly in the rules, so nobody believes DMs are secret from the institution in every case.
14. If E2EE for DMs is wanted later, add it as an opt-in "private chat" mode and accept that reports from it rely on the reporter's device submitting the content.

**Minors (17-year-olds)**
15. Same rules for everyone are simpler than an age flag: message requests, no public profile fields beyond name/programme/year, no phone numbers shown (Viber Communities hide numbers; plain Viber groups show them), no location sharing, no disappearing messages.
16. Any report involving sexual content or grooming is escalated the same day to the faculty and handled under the university's procedures and the law; moderators do not investigate on their own.
17. Staff ↔ student DMs are allowed but always retained for the full retention period and never deletable by the staff member alone.

**Keeping grade lists with names out**
18. Written rule: no grades with names, ID numbers or other personal data of third parties in any channel. A national news report describes the data protection authority's position that universities must prevent publication of grade lists with names and that the closed student system is the right place (secondary source, paywalled, unverified in detail).
19. Product help so the rule is easy to follow: when staff or class reps attach a spreadsheet/PDF in an announcement channel, show a check ("A përmban ky dokument nota me emra?") and offer the alternative: a results notice that says "Notat u publikuan në SMU" (the university's student system) with a link. A later step: per-student private result notifications. Reports with reason "private data" get priority and the file is hidden while under review.

**Retention and deletion on request**
20. Retention as in section 3. A student can export their own messages and request erasure: profile removed, messages in groups shown as "Përdorues i fshirë" (content of ordinary messages kept anonymised or deleted according to the officer's decision), DMs deleted on their side, uploads removed unless adopted into the official documents vault. Report evidence is kept for its own period.
21. Publish short rules in Albanian (one page), shown at first login and linked in every space: who can use it, what is forbidden, what is not private, how to report, what happens next, how long data is kept, who to contact.

---

## 6. Adoption and migration from Viber

### What the evidence says

- **Students choose messengers for convenience, familiarity, peers and real-time replies.** Small studies in several countries find a strong preference for WhatsApp/Telegram over institutional systems, with the LMS seen as "a repository for course content"; one calls it "a significant mismatch between students' communication habits and institutional platform offerings" (Ghana, n=37, mixed methods; similar findings from Indonesia, South Africa and Namibia). Small samples, self-reported.
- **Campus apps fail when they are "not useful enough often enough"** and when they do not connect to the university's real systems (vendor blogs: treat as opinion). A conference case credits "the commitment from all university teams to promote the mobile app" as critical.
- **A staff-led switch works.** At TUM one department moved a 1,400-student course to a self-hosted chat; students "initially asked for Slack", accepted the tool because the course ran there, and it grew to 4,400 users by word of mouth among instructors.
- **Platforms get replaced** if they stay a side tool: one university is reported to be closing its Rocket.Chat service after years (unverified).
- **Network-effect theory**: start with the smallest self-sustaining group ("atomic network"), dense rather than big; "if you can build one, you can build a second". For workplace chat "under ten in a single company might be enough". For CampusCare the atomic network is **one class group (one programme-year, 40–120 students) with its class rep and at least one professor posting there**.
- **Discord Student Hubs** show the limit of student-only spaces: they are unaffiliated, optional, and nothing official happens there.

Conclusion: students will not move because the app is nicer. They move when (a) the group is already full when they open it, (b) information they need appears there first or only there, (c) the files and schedule they hunt for in Viber are easier to find, and (d) their class rep and professors are there.

### Is a one-way bridge CampusCare → Viber realistic?

| Route | Works? | Limits and cost |
|---|---|---|
| Viber **bot** posting into existing class groups | **No** | A bot can only message users who subscribed to it, one-to-one. No API to post into ordinary groups |
| Viber bot broadcasting to subscribed students | Technically yes, not worth it | Bots created since 5 Feb 2024 are commercial: **€100 per month per bot** maintenance plus per-message fees for bot-initiated messages; broadcast max 300 receivers per call |
| Viber **Channels Post API** | **Yes, for a Channel** | Only the Channel's super admin can get the token (Channel info → Developer Tools); text up to 7,000 chars, file up to 50 MB; a webhook must be set; no price on the page (cost unverified); covers Channels only, not Communities or groups |
| Class rep taps "Share to Viber" on an announcement | Yes | Manual; a deep link with prefilled text (URL scheme unverified) |

So: a bridge into the **existing** Viber groups is not possible by API. What is possible is **one official Viber Channel per faculty** that CampusCare posts to automatically. Use it as a funnel: each post is the headline plus a link, with the full text, the file and the discussion only in CampusCare. Announce an end date for the mirror (end of the semester) from the start. Never bridge Viber → CampusCare; unofficial Viber/WhatsApp clients are against the platforms' terms and a security risk.

### Rollout strategy: one faculty first

**Phase 0, before launch (January 2027)**
1. Pick the pilot faculty (FIMK) and get a written decision from the dean: from the first day of the summer semester, official announcements, schedule changes and exam notices of this faculty are published in CampusCare first.
2. Import programme/year (and if possible course) enrolment so every student lands in the right spaces automatically. If enrolment data is not available, students pick programme+year at first login and class reps confirm.
3. Recruit every class representative of the pilot faculty as moderators; one training hour; they are the people who run the Viber groups today, so they decide whether this works.
4. Seed content before anyone joins: pinned schedule, exam calendar, the last two years of past exams and materials in the documents vault. An empty group on day 1 is the cold start problem in one screen.
5. Closed beta with 2–3 class groups (one per year) for two weeks; fix what they hate; measure push opt-in.

**Phase 1, launch (start of summer semester, mid/late February 2027)**
6. Launch per class, in the lecture hall: QR on the projector, 5 minutes, install to Home Screen, enable notifications, first poll answered live. Class rep leads it.
7. Same day: the class rep pins "we have moved" in the Viber group; the official Viber Channel mirror starts posting headlines with links.
8. Professors post in the course announcement channel (a 2-minute guide; posting must be faster than writing in Viber). One reluctant professor's notices can be entered by the class rep on their behalf.
9. Things that exist **only** in CampusCare: documents vault with past exams, exam/deadline reminders, hackathon team channels, polls that count.

**Phase 2, weeks 2–8**
10. Weekly numbers per class group: activated accounts / enrolled, weekly active users, push opt-in, messages per group, time-to-first-response on reports. Target for the pilot: ≥ 70% of enrolled students activated in 2 weeks, ≥ 50% weekly active by week 4, ≥ 60% push opt-in among actives (targets are my proposal).
11. Fix the three most-reported annoyances every week and tell the students ("ju kërkuat, e rregulluam"); UCL-style co-design is the cheapest retention tool.
12. Do not ban Viber. Let private friend groups stay there; aim to win the **class group** and the **official channel**. When the class group in Viber goes quiet for two weeks, the class rep archives it.

**Phase 3, next faculties (after the pilot semester data)**
13. Roll out faculty by faculty with the same playbook, using pilot class reps as trainers. Do not open all six faculties at once: six half-empty networks are worse than one full one.

### Stop signs

- Fewer than 40% weekly active in the pilot faculty after 4 weeks → pause expansion, interview class reps, fix, relaunch.
- Push opt-in under 30% → native wrapper becomes the priority.
- Professors not posting → the dean's decision is not being applied; this is a management problem, not a product one.

---

## 9-week build order for the chat part (22 Dec 2026 → end Feb 2027)

| Week | Deliverable |
|---|---|
| 1 | Schema + migrations; spaces/channels/membership API; authorisation tests; move to an always-on Render instance |
| 2 | Channel messaging over Socket.IO (send, history keyset, reconnect catch-up), unread cursors, DMs |
| 3 | Reply-to, mentions, reactions, pins, edit/delete windows |
| 4 | Attachments (presigned upload to object storage, scan, link to documents vault), polls |
| 5 | Notification categories, per-channel levels, quiet hours, Web Push + PWA install flow, digest job |

| Week | Deliverable |
|---|---|
| 6 | Moderation: reports with snapshot, roles, timeouts/bans, word filter, rate limits, audit log screens, rules page |
| 7 | Search, invite links + QR, student-created groups, enrolment sync, Viber Channel mirror |
| 8 | Load test (500–1,000 sockets), security review, closed beta with 2–3 class groups, data-protection sign-off |
| 9 | Fixes from beta, class-rep training, launch in the pilot faculty |

Parallel tracks for the large team: (a) backend realtime, (b) chat UI, (c) notifications/PWA, (d) moderation/admin, (e) QA + load tests, (f) rollout/content seeding with class reps. One owner per track; one person owns the schema.

---

## Open items / unverified

- Discord and Viber help-centre pages block automated fetch; their details come from developer docs, vendor blogs and search snippets of the help articles.
- Mattermost, Rocket.Chat paid prices: not published (contact sales).
- Ably price at exactly 1,500 MAU: computed from the 1K tier + stated overage; the slider value was not readable.
- Cost of a VPS for Matrix; Dendrite/Conduit maturity; Zulip deep-embed; Neon + LISTEN/NOTIFY through the pooler; Viber Channel API pricing and deep-link scheme; pin cap on Discord; the German university Rocket.Chat shutdown; the Kosovo news report on grade lists.
- Whether enrolment data (programme/year/course) can be imported, was not checked; it decides how well auto-groups work.
- Search was done with the built-in web search and direct fetches of vendor pages (Brave returned HTTP 429).

---

## Sources

Pricing and plans
- https://getstream.io/chat/pricing/
- https://sendbird.com/pricing/chat
- https://talkjs.com/pricing/
- https://www.cometchat.com/pricing
- https://supabase.com/pricing
- https://ably.com/pricing
- https://pusher.com/channels/pricing/
- https://mattermost.com/pricing/
- https://docs.mattermost.com/product-overview/editions-and-offerings.html
- https://forum.mattermost.com/t/mattermost-v11-changes-in-free-offerings/25126
- https://rocketchat.com/pricing
- https://docs.rocket.chat/docs/our-plans
- https://zulip.com/plans/
- https://zulip.com/for/education/
- https://render.com/pricing
- https://render.com/docs/free
- https://neon.com/pricing
- https://developers.cloudflare.com/r2/pricing/

Licences, SDKs, translations
- https://github.com/element-hq/synapse
- https://element-hq.github.io/synapse/latest/jwt.html
- https://github.com/matrix-org/matrix-js-sdk/blob/develop/LICENSE
- https://github.com/zulip/zulip/blob/main/LICENSE
- https://github.com/RocketChat/Rocket.Chat/blob/develop/LICENSE
- https://github.com/RocketChat/Rocket.Chat/blob/develop/packages/i18n/src/locales/sq.i18n.json
- https://github.com/element-hq/element-web/tree/develop/apps/web/src/i18n/strings
- https://github.com/mattermost/mattermost/tree/master/webapp/channels/src/i18n
- https://github.com/zulip/zulip/tree/main/locale
- https://getstream.io/chat/docs/sdk/react/guides/theming/translations/

Socket.IO and Web Push
- https://socket.io/docs/v4/using-multiple-nodes/
- https://socket.io/docs/v4/redis-adapter/
- https://socket.io/docs/v4/postgres-adapter/
- https://socket.io/docs/v4/connection-state-recovery
- https://socket.io/docs/v4/performance-tuning/
- https://socket.io/docs/v4/memory-usage/
- https://web.dev/articles/push-notifications-web-push-protocol
- https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/

How messengers structure things
- https://help.viber.com/hc/en-us/articles/9412733574173-Compare-between-Communities-Channels-and-groups
- https://help.viber.com/hc/articles/9340728226077-Communities-knowledge-base-for-admins
- https://faq.whatsapp.com/495856382464992
- https://faq.whatsapp.com/438859978317289/
- https://techcrunch.com/2023/05/22/whatsapp-now-lets-you-edit-messages-with-a-15-minute-time-limit
- https://telegram.org/faq
- https://docs.discord.com/developers/resources/poll
- https://docs.discord.com/developers/resources/message
- https://docs.discord.com/developers/resources/auto-moderation
- https://discord.com/safety/auto-moderation-in-discord
- https://support.discord.com/hc/en-us/articles/215253258 (Notifications Settings 101)
- https://discord.com/blog/how-to-manage-your-discord-desktop-notifications
- https://support.discord.com/hc/en-us/articles/360032008192 (Announcement Channels)
- https://slack.com/help/articles/201355156-Configure-your-Slack-notifications
- https://slack.com/help/articles/202395258-Edit-or-delete-messages

Viber APIs
- https://developers.viber.com/docs/api/rest-bot-api/
- https://developers.viber.com/docs/tools/channels-post-api/
- https://help.viber.com/hc/articles/15247629658525-Bot-commercial-model
- https://help.viber.com/hc/en-us/articles/15383950711197

University deployments and policies
- https://matrix.uni-freiburg.de/terms_of_use
- https://doc.matrix.tu-dresden.de/en/termsofuse
- https://zulip.com/case-studies/tum/
- https://element.io/case-studies/university-of-innsbruck
- https://media.ccc.de/v/matrix-conf-2025-74813-building-matrix-powered-campus-communication-platform-thousands-students
- https://support.discord.com/hc/articles/4406046651927 (Student Hubs FAQ)
- https://support.discord.com/hc/articles/4407546283031 (Student Hubs guidelines)
- https://unt.edu/social/social-media-guidelines.html
- https://dehub.depaul.edu/osi/!-discord-servers/
- https://oit.colorado.edu/services/web-content-applications/discord/recommendations-student-administrators
- https://www.uni-kassel.de/its/en/it-dienste-software/rocketchat-team-chat-kommunikation.html (404 on fetch)

Law
- https://www.dataguidance.com/sites/default/files/law_no._06_l_-082_on_protection_of_personal_data_0.pdf (Law No. 06/L-082, Arts. 7, 16, 33, 35, 37)
- https://telegrafi.com/universiteti-prishtines-ua-shkele-privatesine-studenteve/ (paywalled; snippet only)

Adoption
- https://arxiv.org/abs/2603.07186
- https://link.springer.com/article/10.1007/s10639-021-10631-y
- https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5768847/
- https://modolabs.com/industry/higher-education/campus-engagement-app/
- https://resources.readyeducation.com/blog/why-mobile-apps-fail
- https://events.educause.edu/annual-conference/2019/agenda/making-campus-apps-work-connect-with-students-drive-engagement
- https://timeshighereducation.com/node/720856
- https://www.lennysnewsletter.com/p/the-atomic-network
- https://a16z.com/books/the-cold-start-problem/
