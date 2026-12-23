# CampusCare: student-life features research (benchmark, UMIB services, ideas, engagement, metrics)

> **Hulumtim për ekipin, 22 dhjetor 2026. Teksti është në anglisht, përmbledhja shqip është te [README](README.md).** I mbledhur me AI nga faqe publike. Askush nga ekipi nuk e ka kontrolluar ende: hape burimin para se ta përdorësh një fakt.
>
> **Të vendosura pas hulumtimit, vlejnë mbi tekstin:** çdo student ka llogari umib.net · serverin e jep universiteti · AI-ja e vërtetë hyn në planin e shkurtit. Shih [planin e detajuar](../PLANI-I-DETAJUAR-SHKURT-2027.md).

Researched 22 Dec 2026. Public pages only; nothing installed, downloaded to keep, signed up for or logged into. umib.net was read through its public pages and public WordPress REST API (plain GET).

How to read the confidence marks:

- **(vendor)** = the number comes from the company that sells the product, or from its customer speaking in the vendor's own material. Treat as marketing.
- **(unverified)** = I could not open the original source, or found nothing either way.
- **(search summary)** applies to these without being repeated each time: Fizz, UCF/Modo, Airship, Localytics, YouGov, the WhatsApp-group studies, Discord community posts, TalkCampus, Tuudo and the European Youth Card. Their figures come from the search engine's summary of the cited page, not a full read of it. Open the link before quoting one in a funding document.
- No mark = read directly on the cited page (umib.net pages, the Ex Libris survey, the UCL case study, the Illinois survey, the Ready Education slides, vendor product pages, App Store listings).

No personal names, emails or phone numbers are included. A few umib.net post URLs contain a person's name in the slug; those were left out on purpose.

---

## 1. Benchmark of campus "super-apps"

### 1.1 Who has what

| Feature | Apps that have it | Note |
|---|---|---|
| Timetable / today's classes | Studo, UniNow, campusM, Ellucian, CampusGroups, MySEEU, UEK Schedule (PL), Mobilny USOS (PL) | The one feature every academic app leads with |
| Grades + "new grade" push | Studo, UniNow, Ellucian, MySEEU | Always read from the official student system |
| Exam results / exam dates | MySEEU, Studo, UniNow | |
| University mail inside the app | Studo, UniNow | |
| Course documents / LMS link | Studo (course documents), UniNow (ILIAS/Moodle links), campusM | Mostly links to Moodle, not own storage |
| Course or campus chat | Studo (course chat), CampusGroups (messaging), Goin', Fizz (DMs), Discord Hubs | Official apps keep chat per course; social apps keep it per interest |
| News / official notices + push | All official apps; Studo "Newsroom", campusM, MySEEU (news filter + subscriptions) | |
| Canteen menu | Studo, UniNow | Core in German-speaking countries |
| Library (loans, renew, search) | UniNow, campusM, MySEEU, Tuudo | |
| Campus map / wayfinding | Modo, campusM, Studo (2D or 3D), UEK Schedule | |
| Events + clubs / groups | CampusGroups, Modo, UniNow (events), Discord Hubs, Goin' | CampusGroups is the reference for club management |
| Attendance check-in | campusM, Studo (digital attendance list), MySEEU (view), CampusGroups (event/study-table check-in) | |
| Digital student ID | Studo (Campus Card, European Student Card), UniNow (some universities), Modo (University of Houston), Tuudo (Finland) | Always issued with the university |
| Jobs / internships | Studo, UniNow, Tuudo, campusM | Also how Studo/UniNow earn money |
| Polls / quick surveys | campusM (Quick Polls), Studo, Fizz | |
| Fees / finances | MySEEU, Ellucian, campusM (finance enquiries) | |
| Anonymous community feed | Fizz (YikYak-style) | Needs heavy moderation |
| Student marketplace | Fizz | Not found in any official campus app |
| Anonymous peer mental-health support | TalkCampus; Studo ("Mental Health Chat" module) | CampusCare already has this |
| Pre-arrival community for new students | Unibuddy Community, Goin' | |
| Role-based home ("personas") | Modo, Ellucian, campusM | First-year vs senior vs commuter see different things |
| Transport / bus times | campusM (travel info) | Student quote in the Ex Libris survey names bus times next to timetable |
| "Verified facts with source" Q&A, changed-announcement history, 3D museum | none found | CampusCare's own ground |

Balkan / Albanian-language picture:

- **MySEEU (SEEU, Tetovo)** is the only regional example found: transcript, schedule, attendance, exams, finances, library, graduation requests, WiFi request, a home screen with today's classes + news, notification subscriptions; English, Albanian, Macedonian. 5 App Store ratings, so adoption is unknown.
- **UBT (Kosovo):** web tools only (Mail, SMIS, Moodle, "Orari ditor", groups) per its site navigation; no official student app found (**unverified**, quick search).
- **University of Prishtina, AAB, RIT Kosovo, University of Tirana:** nothing found in a quick search (**unverified**, not exhaustive).
- **"Okienko" (Poland):** no app with this name was found in two searches (**unverified** that it exists under that name). Closest Polish examples: Mobilny USOS (University of Warsaw) and UEK Schedule (Kraków: widgets, notifications, class notes, campus map, calendar export, Teams/Moodle links).

Takeaway: nobody in Kosovo has a student-life app. Every official app worldwide is built on the student system's data (timetable, grades). CampusCare cannot get SMU data by February (see [integrimet.md](integrimet.md)), so its daily driver has to be a timetable it collects itself, plus the things official apps do badly: peer chat, shared documents, verified answers, changes you can trust.

Sources:

- Studo B2B modules: https://studo.com/en/solutions/campus-app
- Studo App Store: https://apps.apple.com/us/app/studo-university-student-app/id1095630119
- UniNow App Store: https://apps.apple.com/de/app/uninow-studium-campus-jobs/id969806189
- UniNow at Uni Stuttgart: https://www.student.uni-stuttgart.de/en/uni-a-to-z/UniNow-App/
- campusM / Ex Libris 2019/20 survey: https://knowledge.exlibrisgroup.com/@api/deki/files/86180/Understanding_the_Digital_Lives_of_University_Students_2020.pdf?revision=3
- Modo: https://modolabs.com/industry/higher-education/campus-engagement-app/
- Ellucian Experience: https://www.ellucian.com/solutions/ellucian-experience
- CampusGroups: https://www.readyeducation.com/campusgroups
- Goin': https://goinconnect.com/
- Unibuddy Community: https://unibuddy.com/community
- Fizz: https://techcrunch.com/2022/11/23/fizz-college-social-app-series-a/ ; https://fortune.com/2024/07/20/mark-zuckerberg-facebook-marketplace-empire-gen-z-fizz-college/
- Discord Student Hubs: https://discord.com/blog/discover-your-next-favorite-campus-club-in-student-hubs ; https://support.discord.com/hc/articles/4406046651927
- TalkCampus: https://www.sydney.edu.au/students/support/wellbeing/talkcampus.html ; https://www.york.ac.uk/students/support/health/247-talk-campus/
- Tuudo: https://diak.fi/en/studying/support-and-services/ict-services/tuudo
- MySEEU: https://apps.apple.com/us/app/myseeu/id1534302567
- UBT navigation: https://www.ubt-uni.net/
- Mobilny USOS: https://en.uw.edu.pl/mobile-usos-application/ ; UEK Schedule: https://apps.apple.com/us/app/uek-schedule/id6468822571

### 1.2 The numbers that exist

| Finding | Number | Source quality |
|---|---|---|
| Students who prefer one app for all of their studies | 9 out of 10 | Ex Libris/Alterline survey, 2,176 students, 6 institutions, Oct–Nov 2019. Vendor-commissioned, promoted inside the campusM app (so biased toward app users) |
| Most important digital services | Institutional mobile app 53%, course timetable 51%, lecture recordings/notes 48%, student portal 39%, VLE 27%, library catalogue 24%, website 15% | Same survey |
| Use phone for university at least once a day | 88% | Same survey |
| How often app owners use the campus app | 72% at least daily; 88% a few times a week or more; 80% would recommend it | Same survey (vendor) |
| Confident their personal data is kept private | 31% | Same survey |
| Features rated "high" usefulness | Class schedule 78%, grades 74%, campus maps 67%, course content 62%, registration 62%, events 59%, safety alerts 58%, advisor appointments 54%, office hours 38%, library 35%, job help 27% | University of Illinois student survey, 252 responses, about 2015. Independent but old and US |
| Push vs email | Weekly email open rate 5%; push open rate 40–60% | UCL case study (vendor-published, UCL staff quoted) |
| App opens per student | 821 per year (about 2–3 a day); 1M sessions a year at a 12,756-student university | Youngstown State (vendor webinar slides) |
| Peer answers | "Peer answers in less than 10 mins" | Sierra College slide (vendor) |
| Daily active rate | "85% daily active user rates" | Studo marketing page (vendor, no method given) |
| Daily active rate, anonymous campus feed | 50–60% of users daily | Fizz co-founder to TechCrunch (company claim) |
| Regular use of official app | 90% of freshmen, 84% of undergraduates | UCF via Modo case study (vendor) |
| Studo scale | about 70,000 monthly active users over about 60 universities | Austrian grant record, seen only in a search snippet (**unverified**) |
| Most-used functions, one US campus | LMS access first, student portal second; bus tracker and dining in the top five at another | CSUSM and Minnesota State Mankato pages, seen only in search snippets; direct fetch failed (**unverified**) |

Sources:

- Ex Libris survey (link above). UCL case study: https://exlibrisgroup.com/wp-content/uploads/Case-Study-University-College-London.pdf
- Illinois survey: https://publish.illinois.edu/mobile/?p=87
- Ready Education / Youngstown State / Sierra College slides: https://www.insidehighered.com/sites/default/server_files/media/Ready%20Education%20final%20slides_0.pdf
- Fizz DAU claim: https://techcrunch.com/2022/11/23/fizz-college-social-app-series-a/
- UCF: https://go.modolabs.com/ucf-campus-case-study
- Studo grant record: https://projekte.ffg.at/projekt/3008807/pdf
- CSUSM: https://www.csusm.edu/iits/spotlights/spring19/sp19-campus-app.html ; Mankato: https://blog.mnsu.edu/csu/?p=14139

### 1.3 What students use daily (ranking, my synthesis of the above)

1. **Timetable: today's classes, room, and changes to them.** Top of every survey and the first screen of every official app.
2. **Notices that something changed** (lecture moved, exam rescheduled), by push.
3. **Deadlines** (exam registration, assignment, scholarship). "Assessment deadlines" sit in the "absolutely vital" group in the Ex Libris survey.
4. **Grades and exam results.** At UMIB this is SMU: link to it, never copy it.
5. **Course materials** (lecture notes, slides, past exams). 48% name this as a most important service.
6. **Chat with classmates** (per course / per year group).
7. **University mail.**
8. **Campus map / where is this room or office.**
9. **Canteen menu** (daily where a canteen works).
10. **Events and clubs.**
11. **Library** (hours, loans, e-resources).
12. **Transport / bus times** (matters for commuters).
13. **Attendance check-in.**
14. **Jobs and internships.**
15. **Digital student card, marketplace, polls** (weekly, not daily).

Items 1–3, 5, 6, 8 and 10 are fully in CampusCare's hands. Items 4 and 7 are links. Items 9, 11, 12 depend on whether UMIB has the service and someone to keep it current.

---

## 2. What UMIB students need, and where it lives today

General picture of umib.net: almost everything a student needs is published as a **news post with a PDF or Word attachment**, per faculty, at irregular times. Nothing is structured (no dates, rooms or hours as text). Several services have no page at all.

| Service | Where it is now | How structured | In the app |
|---|---|---|---|
| News, notices | umib.net posts, one category per faculty | Structured (REST API, RSS) | **Import** (already planned) |
| Academic calendar | One PDF per year | PDF only | **Manual entry** once a year (about 20 dates) + link; feeds calendar and "Dita ime" |
| Lecture timetable (orari) | One post per faculty/programme at semester start, PDF **or Word** attached | Files only; formats differ per programme | **Import the post + link**; structured rows by **manual entry** (class rep or faculty officer) |
| Exam schedule | Posts per exam term per faculty, PDFs, often re-issued ("orari i plotësuar") | Files only; 21 exam posts Apr–Oct 2026 | **Import notice + link**; rows by manual entry; "changed, old version shown" fits exactly |
| Consultation hours | Occasional PDF per faculty (FTU Nov 2026, Economics Mar 2026, Geosciences 2023) | PDF, irregular; some faculties none found | **Manual entry** by faculty officer or the professor; shown on the office page |
| Library | Landing page, no opening hours, no catalogue; links to EBSCO and BNEUF; rules PDF; a six-link "Biblioteka online" page | Static, thin | **Manual entry** (hours, rules, links) by the library; drop the link to the general free-e-book site (licensing unclear) |
| Dormitory and canteen | News only: inaugurated 6 Mar 2024, 279 beds, canteen for 500. No page on applying, prices, menu or whether it operates | Nothing structured (**unverified** if operating) | **Ask the rectorate**; if operating, manual entry of menu/hours by the operator |
| Scholarships | `/bursat/` shows one PDF; `bursa` category has 142 posts; ministry calls are PDFs on the ministry site | Posts structured, deadlines inside PDFs | **Import** by category; deadline typed in by a moderator → deadline tracker |
| Erasmus+ / mobility | "Mundësi për studentë": dated posts, 17 pages, several calls a month; categories `erasmus`, `mobilitete` | Structured posts; deadline in text | **Import** + moderator-confirmed deadline |
| Career centre | qzhk.umib.net (WordPress, REST API answers publicly), "Njoftime pune" page, an "E-Karriera" login portal; `praktike`, `trajnime` categories; "Mundësi punësimi" page per faculty | Semi-structured | **Import/link**; career centre posts directly later |
| Student parliament | One page: 10 members, a Facebook page, news; last election news June 2025; no rules or election calendar on the page | Static | **Manual**: parliament gets its own page, polls and announcements channel |
| Clubs, organisations | No page found | None | **Manual**: club pages are new value |
| Sports | News only (sports fields started Nov 2022, a tournament in 2023) | None | **Manual** events by organisers |
| Health, counselling | No counselling-service page found (**unverified** whether a psychologist exists). Mental-health events exist (2024 conference, 2026 project) | None | CampusCare mentors + crisis card stay the entry point; ask UMIB who the official contact is |
| Transport | No urban timetable found online for Mitrovica (**unverified** that none exists). Intercity times on a third-party booking site. Municipality ran a bus-stop tender in Mar 2026 | None | **Link** to intercity listings; commuter board by students; ask the municipality for lines |
| Student ID, discounts | Photo "for ID" at registration; no discounts page. European Youth Card exists in Kosovo (ages 16–29) | None | **Link** to the youth card; local discount list by the parliament |
| New students | "Studentët e rinj" page; handbook is a 2021 flipbook of 30 page images (not searchable); Erasmus "Survival Guide" PDF | Static, dated | **Rewrite** as checked facts + "Java e parë" checklist |
| Fees, payment slips, certificates, exam registration | SMU; fee rules in a 2021 ministry PDF | SMU, login | **Deep link** only |
| Rules (rregulloret), syllabuses, staff lists | Pages with PDFs per faculty; staff pages updated Dec 2026; SMU public pages | Semi-structured | **Link**; feed "Pyet" facts; syllabus link per course space |
| Complaints, feedback | A Google Form linked on the homepage; whistleblower page; student-evaluation reports under Quality | Form only | **Link** from the feedback box; route by topic |
| Alumni | Google Form to join, success stories page | Static | **Link**; later an alumni/career board |

Three things to ask UMIB once, in one message: (1) is the dormitory/canteen operating and who runs it, (2) is there an official counselling contact, (3) one named officer per faculty who owns timetable, exam schedule and consultation hours in the app.

Sources:

- Menu and pages: https://umib.net/
- Calendar: https://umib.net/kalendaret-akademik/ (2026–27 file: https://umib.net/wp-content/uploads/2026/12/KALENDARI-2026-2027.pdf)
- Timetable posts (search): https://umib.net/wp-json/wp/v2/posts?search=orari&per_page=30&_fields=date,link,title
- Example timetable post (PDF + two .docx): https://umib.net/orari-i-mesimit-per-semestrin-dimeror-te-vitit-akademik-2026-2027-per-tri-programet-e-fimk/
- Consultation hours example: https://umib.net/orari-i-konsultimeve-ne-fakultetin-e-teknologjise-ushqimore-per-semestrin-dimeror-te-vitit-akademik-2026-2027/
- Library: https://umib.net/biblo/ ; https://umib.net/biblioteka-online/
- Dormitory and canteen: https://umib.net/ne-11-vjetorin-e-uibm-u-peruruan-mensa-dhe-konvikti/
- Scholarships: https://umib.net/bursat/
- Opportunities / Erasmus: https://umib.net/mundesi-per-studente/
- Career centre: https://qzhk.umib.net/ ; https://qzhk.umib.net/njoftime-pune/
- Student parliament: https://umib.net/parlamenti-studentor/
- New students: https://umib.net/studentet-e-rinj/ ; https://umib.net/studentet-e-rinj/aplikimi-dhe-regjistrimi/ ; https://umib.net/manual-per-studente/ ; https://umib.net/studentet-e-rinj/rekreacioni/
- Sports fields: https://umib.net/nis-ndertimi-i-fushave-sportive-ne-kampusin-universitar/
- Mental-health conference: https://umib.net/ka-filluar-ne-uibm-konferenca-dyditore-rendesia-e-shendetit-mendor-dhe-parandalimi-i-vetevrasjeve/
- Intercity buses (third party): https://travel.gjirafa.com/sq/city/mitrovice
- Bus-stop tender: https://mitroviceejugut.rks-gov.net/wp-content/uploads/2026/03/Thirrje-per-Shprehje-Interesi.pdf
- European Youth Card Kosovo: https://eyca.org/about-us/organisation/kosovo
- Alumni: https://umib.net/alumni/

---

## 3. Ideas: value, effort, dependency

Effort: S = one small team, a week or two; M = one team most of the build; L = several teams or outside parties. "Now" = in the 9-week build.

| Idea | Value | Effort | Depends on | When |
|---|---|---|---|---|
| **"Dita ime" home**: today's lectures, changes, deadlines, events, unread | High | M | Timetable data (next row) | **Now** |
| **Timetable + exam schedule**, structured, with change history and calendar feed | High | M–L | One data owner per programme (class rep or faculty officer); TA tool export if offered | **Now** |
| **Course spaces**: per course a channel + its documents + study group (chat and document hub joined) | High | M | Course list per programme (from syllabus pages) | **Now** |
| **Notification centre** with groups (events, lecturers, deadlines, clubs) and per-group mute | High | M | Push (planned) | **Now** |
| **Deadline tracker**: exam registration, scholarships, Erasmus | High | S–M | News import + a moderator confirming each date | **Now** |
| **Room/office finder** on the 3D campus (building → floor → room), QR on doors, consultation hours shown | High | M | Room list; facilities' OK for QR stickers; hours from faculty | **Now** (QR can follow) |
| **"Java e parë"** checklist + freshman guide from checked facts | Med–High | S | Student services to check the facts | **Now** |
| **Club and organisation pages** with "join" and events | Med | S | Parliament / clubs to fill them | **Now** |
| **Polls + feedback-to-faculty box** with visible status (received, answered) | Med–High | S | A faculty contact who commits to answer | **Now** |
| **Opportunity board**: internships, jobs, trainings | Med | S | Import from career centre site and categories | **Now** |
| Exam countdown + stress check-in prompt | Med | S | Exam dates | **Now** (part of "Dita ime") |
| Achievements feeding the museum automatically | Med | S | Events/teams data already in app | **Now** if a team is free |
| Read aloud and other accessibility items | High for some | M | See integrations notes | **Now** (already planned there) |
| Consultation **booking** | Med | M | Professors actually using it | Later; start with display only |
| Tutoring / peer-mentor marketplace | Med | M | Rules on paid tutoring; moderation | Later; unpaid "I can help with X" via skills map now |
| Student marketplace (books, rooms) | Med | M | Moderation, scam and safety rules | Later |
| Carpooling / commuter board | Med | M | Safety and liability rules; critical mass per village | Later; simple "who travels from X" list at most |
| Digital student card | High | L | UMIB + SMU verification | Later |
| Parliament elections (binding vote) | High | L | Verified identity, election rules, audit | Later; non-binding polls now |
| Canteen menu | Med | S | A working canteen and someone posting daily | Later (after the answer from UMIB) |
| Attendance | Low for students | M | Overlaps SMU and the TA's tool | Don't build |
| Grades, exam registration | High | — | SMU | Link only |
| Alumni network / mentoring | Med | M | Alumni office | Later |

The ten for the 9-week build, in build order:

1. Timetable + exam schedule (data model, entry screens for class reps, change history).
2. "Dita ime" home on top of it (with exam countdown).
3. Notification centre + push groups.
4. Course spaces (chat channel + documents + study group per course), plus free student groups for hackathons and events.
5. News import with deadline tracker.
6. Room/office finder with consultation hours.
7. "Java e parë" + freshman guide.
8. Club pages.
9. Polls + feedback box.
10. Opportunity board.

A note on "replace Viber": I found no published case of a campus app replacing students' main messenger. Research on WhatsApp study groups finds student-run groups get the most participation. Aim to win the **year-group and course** traffic (announcements, files that stay openable, searchable history) and let private chat stay where it is. Measure it (section 5) rather than assume it.

Sources: https://link.springer.com/content/pdf/10.1007/s10639-021-10631-y.pdf (survey of 1,752 undergraduates on academic messaging groups; small effects); https://openjournals.ljmu.ac.uk/JSML/article/download/1821/1800/15148 (review; student-to-student groups had higher participation).

---

## 4. What brings students back daily, and what kills an app

Five design principles:

**1. Open on "today", built on the timetable.** One personal screen: next lecture and room, what changed, what is due, what is on. Evidence: timetable is the top-rated feature in both surveys (51% most important service; 78% "high"); 9 in 10 want one app; phones are preferred for "a simple information check". MySEEU, Studo and UniNow all open on today's classes.

**2. Every item has an owner, a source and a date; nothing official is copied.** Show "Burimi" and "Verifikuar më" on timetable rows, facts and deadlines; expire what nobody re-confirmed; deep-link to SMU for grades, payments and exam registration. Evidence: only 31% of students trust that their data is handled privately; UniNow's public reviews complain about timetables that must be typed in by hand and about logins that stopped working; UCL calls timetable, library and VLE "hygiene factors" that must simply be right. (Direct published evidence that stale data kills campus apps is thin; this principle rests on those reviews and on reasoning.)

**3. Push that is timely, chosen and rare.** Students pick groups (my programme, my courses, events, clubs); schedule changes always go out; broadcasts stay at a few per week. Evidence: UCL sees 40–60% push opens against 5% for weekly email; Airship's 63-million-user study found about 3x better 90-day retention for users who received any push (vendor data, 2016); a 1,000-person Localytics survey found 37–46% would disable notifications at 2–5 a week from one app, and about a third would stop using it at 6–10 (2017; outlets report the bracket differently); YouGov 2021: when pushes are too frequent 39% turn them off and 8% delete the app.

**4. No login wall, one-tap sign-in.** Public content (news, timetable, map, facts) readable without an account; sign in only to post, chat, upload or ask for help; use the identity students already have. Evidence: UniNow makes its account optional; Discord Student Hubs users report being locked out because school mail systems block the verification email; SMU locks an account for 60 minutes after failed logins, so students already associate logins with friction.

**5. Seed the community, make contributing a side effect, moderate from day one.** Pre-create every course space with its syllabus link and last year's materials; make uploading a file one tap from the chat; give class reps and mentors visible roles; clear rules and a report button. Evidence: participation inequality (about 90% read, 9% contribute a little, 1% most); students who exchanged many messages had 98% continued enrolment against 78% for those with few, and event-goers 95% against 81% (vendor study, correlation only); "look and feel" was voted the most important aspect by UCL's student testers; anonymous campus feeds bring moderation problems, so keep anonymity only where CampusCare already uses it (help requests).

Sources:

- Surveys and UCL: links in section 1.
- Airship retention study: https://www.airship.com/newsroom/urban-airships-mobile-app-retention-study-for-key-industry-verticals/
- Localytics via MarketingProfs: https://www.marketingprofs.com/charts/2018/33486/how-many-mobile-push-notifications-are-too-many ; via MediaPost: https://www.mediapost.com/publications/article/267101/push-notifications-require-more-personalization.html
- YouGov 2021: https://yougov.com/en-us/articles/36287-how-consumers-feel-about-push-notifications-2021
- Discord verification complaints: https://support.discord.com/hc/en-us/community/posts/4409722576279-School-hub-verification-oversight-PLEASE-FIX-THIS
- Participation inequality: https://www.nngroup.com/articles/participation-inequality/
- Anonymous-feed problems: https://seattlespectator.com/?p=26689

---

## 5. Measuring a pilot at one faculty (about 500 students)

Targets are my proposals; benchmarks next to them are the closest published numbers, mostly vendor-reported and from mandatory official apps, so read them as ceilings.

| Metric | Pilot target | Closest benchmark |
|---|---|---|
| **Activation**: verified accounts / enrolled students | 60% by week 4, 75% by week 8 | 84% of undergraduates use UCF's official app regularly (vendor) |
| Onboarded: picked programme + year + at least one notification group | 80% of accounts | none found |
| **Weekly active** / accounts | 50% (stretch 65%) | 88% of campusM owners use it a few times a week or more (vendor survey, self-selected) |
| Daily active / weekly active | 35–40% | 72% of campusM owners daily (same); Fizz 50–60% daily (company claim) |
| Day-30 retention of new accounts | 40%+ | Generic education apps about 8% at day 30 (OneSignal 2024, seen in a secondary guide, **unverified**) |
| Push opt-in / push open rate | 60% / 30%+ | Strong apps above 50% opt-in (Airship, 2015, vendor); UCL 40–60% opens |
| **Time to find an announcement** | Median under 20 seconds for "when and where is exam X", tested with 10 students; measure the same task in Viber and on umib.net first | none found; set your own baseline |
| Official notice → push | Under 30 minutes after it appears on umib.net | follows from a 15–30 minute import |
| Reach of a schedule change | 70% of the affected group opened it within 24 h | UCL push opens 40–60% |
| **Documents** | 150+ files in 8 weeks; 60% of courses with 3+ files; uploaders at least 5–10% of users; every file still opens | 90-9-1 rule: expect about 10% to contribute |
| Course spaces alive | 70% of year groups with 20+ messages a week | none found |
| **Help requests** | Median first reply under 2 hours in daytime, 90% under 12 hours; crisis card instant | Sierra College "peer answers in less than 10 mins" (vendor); crisis lines answer in minutes but are not comparable |
| "Pyet" | 0 wrong answers; unanswered question turned into a checked fact within 3 working days | none |
| Data freshness | 100% of timetable changes entered before the lecture; 95% of facts confirmed in the last 90 days | none |
| Viber displacement | 80% of class reps post official notices in CampusCare first | none |
| Satisfaction | 80% would recommend | 80% for campusM (vendor survey) |

How to measure: count events server-side without storing who read what where it is sensitive (help, mood); run the "time to find" test before launch and again in week 6; a five-question in-app poll in week 4 and week 8.

Sources: links in sections 1 and 4; retention guide: https://getstream.io/blog/app-retention-guide ; Airship opt-in study: https://www.airship.com/newsroom/New-Urban-Airship-Study-Finds-Massive-Difference-in-Opt-In-Rates/

---

## 6. Gaps in this research

- No independent, recent usage data per feature exists in public; the daily-use ranking is a synthesis of two surveys plus what the apps put first.
- Regional apps (University of Prishtina, AAB, RIT Kosovo, University of Tirana) and "Okienko" were not found; that is a quick search, not proof they do not exist.
- Dormitory/canteen operation, a counselling service, urban bus lines and student discounts at UMIB could not be confirmed from public pages.
- Two US usage pages (CSUSM, Mankato) and two documents (Studo grant record, OneSignal benchmark) were seen only as search snippets.
