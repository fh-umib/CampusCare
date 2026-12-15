# Tekstet në shqip: draft për rrugën e demos (F7)

Draft by Anila, 15 Dec 2026, for Genti (i18n). Order follows `Genti/IMPROVE-FRONTEND.md` §6: **ExamStress → Silent Help → chat → help card → privacy**.
Rules from the team: informal "ti", gender-neutral where possible, short labels for phones, no ALL CAPS, Albanian is the source language.
**Open question for the team:** "mentor" vs. "shok mbështetës" (vote item 11). I write **[mentor]** below so it can be swapped in one go.

## 1. Menuja

| English | Shqip |
|---|---|
| Silent Help | Ndihmë |
| ExamStress | Stresi |
| MoodCampus | Humori |
| Skill Map | Aftësitë |
| Lost & Found | Gjëra të humbura |
| Events / Hackathons | Ngjarje |
| Notifications | Njoftimet |
| Profile | Profili |
| Log out | Dil |

## 2. Stresi (StressTrackerPage)

| English | Shqip |
|---|---|
| Log stress | Shëno stresin |
| View records | Shiko shënimet |
| Pressure becomes easier to manage when you can see it clearly. | Presioni përballohet më lehtë kur e sheh qartë. |
| Log exam pressure | Shëno presionin para provimit |
| Subject | Lënda |
| e.g. Databases | p.sh. Bazat e të dhënave |
| Stress level from 1 to 5 | Niveli i stresit, nga 1 deri në 5 |
| Optional note | Shënim (nëse do) |
| What is making this subject feel difficult right now? | Çka po e bën këtë lëndë të vështirë tani? |
| Saving check-in... | Po ruhet… |
| Stress by subject | Stresi sipas lëndëve |
| Stress over time | Stresi me kalimin e kohës |
| No stress signals yet / No ExamStress data yet | Ende s'ke shënuar asgjë |
| Highest pressure subjects | Lëndët me më shumë presion |
| Average stress | Mesatarja e stresit |
| Last check-in | Shënimi i fundit |
| *(new, after level 4–5)* | **Duket si javë e rëndë. Do të flasësh me dikë? Mund të mbetesh anonim.** [Po, pyet anonimisht] [Jo tani] |

## 3. Ndihmë (HelpRequestsPage)

| English | Shqip |
|---|---|
| Create a safe help request | Kërko ndihmë |
| Share only what you feel comfortable sharing. Your request can stay anonymous. | Shkruaj vetëm aq sa ndihesh rehat. Kërkesa jote mund të mbetet anonime. |
| You do not need to handle everything alone. | Nuk ke pse t'i përballosh të gjitha vetëm. |
| Anonymous / Named | Anonim / Me emër |
| Academic and emotional concerns | Për mësime ose kur nuk ndihesh mirë |
| Create a request | Kërkesë e re |
| View my requests | Kërkesat e mia |
| Search title, description, or category | Kërko sipas titullit, përshkrimit ose kategorisë |
| All statuses / categories / priorities | Të gjitha |
| No replies yet | Ende pa përgjigje |
| Write a supportive reply | Shkruaj një përgjigje |
| Reply with clarity, kindness, and one useful next step. | Përgjigju qartë, me mirësi, dhe me një hap të dobishëm. |
| Offer a clear next step without asking for private information. | Jep një hap të qartë, pa kërkuar të dhëna personale. |
| Send reply | Dërgo |

**Statuses** (one status, B3/F4):

| English | Shqip |
|---|---|
| Open / Waiting | Në pritje |
| Answered | Ka përgjigje |
| Resolved / Closed | E zgjidhur |

## 4. Biseda (SupportChat)

| English | Shqip |
|---|---|
| Loading secure conversation… | Po hapet biseda… |
| Conversation could not be loaded | Biseda nuk u hap |
| Retry | Provo prapë |
| Secure support conversation | Biseda me [mentorin] |
| No messages yet. Start with a clear, respectful note. | Ende s'ka mesazhe. Shkruaj lirshëm, me respekt. |
| Send message | Dërgo |
| Resolve | U zgjidh |
| *(new, after resolve)* | A të ndihmoi kjo bisedë? [Po] [Pak] [Jo] |

## 5. Kartela "Të duhet ndihmë tani?" (from IMPROVE-FRONTEND §7.2)

> **Të duhet ndihmë tani?**
> CampusCare nuk është shërbim emergjence dhe askush nuk e shikon gjatë gjithë kohës.
> - Emergjenca: **[numri, i konfirmuar]**
> - Këshillimi në UMIB: **[zyra, orari, kontakti]**
> - Linjë ndihme: **[emri, orari]**

⚠️ **The placeholders stay until someone has phoned each number and UMIB confirms it in writing.** My task: ask the counselling office and the student office (interviews).

## 6. Faqja "Çka ruajmë dhe kush e sheh" (/privacy)

Publish only after B1, B2, B7 and B20 are done (team rule).

| Çka shkruan ti | Ti | [Mentori] | Admini |
|---|---|---|---|
| Kërkesa anonime dhe biseda | Po | Tekstin, jo emrin tënd | As emrin, as bisedën |
| Stresi dhe humori | Po | Vetëm totalet | Vetëm totalet |
| Aftësitë | Po | Po, me emër | Po, me emër |
| Gjërat e humbura | Po | Po | Po |
| Pyetjet për asistentin | Po | Jo | Jo. Shkojnë te një shërbim i jashtëm AI |

Never write "askush s'mund ta dijë kurrë kush je".

## 7. Hiqet, sepse nuk është e vërtetë (F6, from IMPROVE-FRONTEND §4.3)

- "24/7 support" in the sidebar (`AuthenticatedLayout.tsx:260`)
- Fake landing numbers: "2 open requests", "6 profile skills", "3.1 weekly average", "72%" (`LandingPage.tsx`)
- "High attention", "Standard queue", "System OK" (`DashboardPage.tsx`)
- "Private check-in" on ExamStress (until B7)
- "Active student confirmation" in onboarding (`OnboardingPage.tsx`)
- "0 replies" / "Latest reply: none yet" (an old counter the chat doesn't fill)
