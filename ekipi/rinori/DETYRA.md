# Rinori: Serveri dhe kopjet rezervë

**Dega jote:** `rinori/serveri`  
**Grupi:** Siguria dhe cilësia

**Qëllimi:** CampusCare punon pa u ndalur, dhe kur diçka bie, ekipi e merr vesh i pari.

## Hapi i parë

Shkruaj në një faqe çka duhet të kontrollojmë rregullisht që faqja të mos bjerë dhe të mos humbin të dhënat.

Shkruaje te kjo dosje, në skedarin `ekipi/rinori/hapi-1.md`. Nuk të duhet kod për këtë.

## Çka bën ti

- Kopjen rezervë çdo natë, dhe provën e rikthimit te një databazë tjetër.
- Njoftimin kur faqja ose serveri bie.
- Punët që lëshohen vetë, për shembull marrja e njoftimeve çdo orë.
- Planin e kalimit te serveri i universitetit: çka duhet, hapat, dhe si kthehemi mbrapa nëse nuk punon.

## Pastaj: Faqja e provës

E nis kur e para është në `main`.

- Një kopje e CampusCare me të dhëna shembull, ku ekipi i provon gjërat e reja.
- Databaza e provës është e ndarë. Nuk kopjohen të dhëna të studentëve.

## Çka nuk bën ti

| Kjo | E ka |
|---|---|
| Migracionet te databaza e vërtetë | [Flutura](../flutura/DETYRA.md) |
| Testet e faqeve | [Enesi](../enesi/DETYRA.md) |
| Hyrja | [Zana](../zana/DETYRA.md) |

## Skedarët e tu

Këta i ndryshon vetëm ti. Nëse të duhet diçka jashtë kësaj liste, pyete pronarin.

**I krijon ti:**

- `docs/serveri/`

**Ekzistojnë:**

- `.github/workflows/`
- `backend/src/config/`
- `backend/src/server.ts`
- `backend/src/app.ts`
- `backend/src/utils/logger.ts`
- `backend/src/middleware/securityHeaders.ts`
- `frontend/vercel.json`

## Kush pret kë

- Ti pret nga [Flutura](../flutura/DETYRA.md): qasja te serveri, dhe kontakti me IT-në e universitetit.
- Punën tënde e presin: [Hana](../hana/DETYRA.md), [Learta](../learta/DETYRA.md), [Enesi](../enesi/DETYRA.md). Trego sapo të hyjë në `main`.

## Është gati kur

- [ ] Kopja rezervë është rikthyer një herë me sukses, dhe hapat janë të shkruar.
- [ ] Kur e ndalim serverin e provës, njoftimi vjen brenda pesë minutash.

## Kujdes

- Mos shkruaj në repo adresa serverësh, fjalëkalime ose si anashkalohet mbrojtja.
- Kopja rezervë ka të dhëna të studentëve. Ruhet e mbyllur dhe jo në laptopë.
- Asgjë nuk fshihet te databaza e vërtetë.

## Fjalia e parë për agjentin tënd

```text
Lexo AGENTS.md, CONTRIBUTING.md, ekipi/README.md dhe ekipi/rinori/DETYRA.md. Unë jam Rinori. Puno vetëm te skedarët që i kam në listë. Para se të shkruash kod, më trego me pak fjalë çka do të bësh dhe çka ekziston tashmë. Nëse diçka nuk është e qartë ose prek pjesën e tjetrit, ndalu dhe më pyet.
```
