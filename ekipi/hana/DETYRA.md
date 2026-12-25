# Hana: Njoftimet

**Dega jote:** `hana/njoftimet`  
**Grupi:** Përditë

**Qëllimi:** Njoftimi zyrtar del në CampusCare vetë, me linkun e burimit, dhe studenti sheh vetëm çka i duhet.

## Hapi i parë

Shiko njoftimet e fundit te umib.net. Shkruaj cilat i duhen vërtet një studenti dhe cilat jo, me linkun e secilit.

Shkruaje te kjo dosje, në skedarin `ekipi/hana/hapi-1.md`. Nuk të duhet kod për këtë.

## Çka bën ti

- Marrjen e njoftimeve nga burimi publik `https://umib.net/feed/`, të ndara sipas fakultetit.
- Çdo njoftim ruan titullin, datën, një përmbledhje të shkurtër dhe linkun. Teksti i plotë lexohet te umib.net.
- I njëjti njoftim nuk del dy herë, edhe kur umib.net e ndryshon.
- Kur umib.net nuk hapet, faqja tregon njoftimet e fundit dhe kur u morën.

## Pastaj: Njoftimet në telefon

E nis kur e para është në `main`.

- Studenti e shton CampusCare në ekranin e telefonit dhe zgjedh cilat njoftime i vijnë.
- Menjëherë vijnë vetëm ato që nxitojnë. Të tjerat vijnë një herë në ditë. Nga ora 22:00 deri në 07:00 ka qetësi.
- Një funksion i vetëm për dërgim, që e përdorin edhe bisedat, provimet dhe bursat.

## Çka nuk bën ti

| Kjo | E ka |
|---|---|
| Ndryshimi i orës ose i sallës së ligjëratës | [Elda](../elda/DETYRA.md) |
| Mesazhet e bisedave | [Albatriti](../albatriti/DETYRA.md) |
| Afatet e bursave | [Devletja](../devletja/DETYRA.md) |

## Skedarët e tu

Këta i ndryshon vetëm ti. Nëse të duhet diçka jashtë kësaj liste, pyete pronarin.

**I krijon ti:**

- `backend/src/modules/umibNews/`

**Ekzistojnë:**

- `backend/src/modules/announcements/`
- `frontend/src/pages/AnnouncementsPage.tsx`
- `frontend/src/services/announcementService.ts`
- `frontend/src/types/announcement.ts`
- `frontend/src/components/layout/NotificationBell.tsx`
- `frontend/src/services/notificationService.ts`
- `frontend/src/types/notification.ts`
- `backend/src/types/notification.ts`
- `backend/src/controllers/notification.controller.ts`
- `backend/src/services/notification.service.ts`
- `backend/src/repositories/notification.repository.ts`
- `backend/src/routes/notification.routes.ts`

## Kush pret kë

- Ti pret nga [Tringa](../tringa/DETYRA.md): tabela e fakulteteve, për ndarjen e njoftimeve.
- Ti pret nga [Rinori](../rinori/DETYRA.md): puna që lëshohet vetë çdo orë në server.
- Punën tënde e presin: [Devletja](../devletja/DETYRA.md). Trego sapo të hyjë në `main`.

## Është gati kur

- [ ] Një njoftim i ri i fakultetit del në CampusCare pa e shkruar askush.
- [ ] Provohet një ditë e tërë pa dyfishime.
- [ ] Linku e hap gjithmonë njoftimin e duhur te umib.net.

## Kujdes

- Mos i kopjo fotot nga umib.net pa leje me shkrim. Përdor vetëm titullin, përmbledhjen dhe linkun.
- Çdo dërgim në telefon kalon nga funksioni yt. Askush tjetër nuk dërgon vetë.

## Fjalia e parë për agjentin tënd

```text
Lexo AGENTS.md, CONTRIBUTING.md, ekipi/README.md dhe ekipi/hana/DETYRA.md. Unë jam Hana. Puno vetëm te skedarët që i kam në listë. Para se të shkruash kod, më trego me pak fjalë çka do të bësh dhe çka ekziston tashmë. Nëse diçka nuk është e qartë ose prek pjesën e tjetrit, ndalu dhe më pyet.
```
