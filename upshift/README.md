# UPSHIFT Mitrovicë 2026: CampusCare

Folderi i ekipit për garën UPSHIFT. Këtu është çka kërkon gara, çka duhet me ndrru te CampusCare, dhe çka duhet me dorëzu. Nuk preket kodi i aplikacionit.

Shkruar nga Tringa me një asistent AI, 14 dhjetor 2026. **Është propozim për diskutim.** Plotëson [`Genti/PLAN.md`](../Genti/PLAN.md), nuk e zëvendëson. Ku pajtohemi, e përmendi shkurt dhe e lë te plani i Gentit.

## Datat që s'guxojmë me i harru

| Data | Çka |
| --- | --- |
| **E mërkurë 16 dhjetor 2026** | **Afati i aplikimit** (formulari online). Drafti i përgjigjeve: [`06-aplikimi-drafti.md`](06-aplikimi-drafti.md) |
| E premte 18 – e diel 20 dhjetor | Punëtoria në Universitetin "Isa Boletini" |
| Pas punëtorisë | Ekipet më të mira: grant (deri **2,000 EUR** sipas UNICEF Kosovo) + rreth 3 muaj inkubim me mentor |

Kontakt për pyetje: `qzhk@umib.net` (universiteti) dhe `kosovoupshift@gmail.com` (UPSHIFT, sipas Gentit). Mosha e lejuar: **15–24 vjeç**, secili anëtar duhet me e kontrollu.

## Skedarët

| Skedari | Çka ka |
| --- | --- |
| [`00-plani-i-ekipit.md`](00-plani-i-ekipit.md) | **Fillo këtu.** Plani i përbashkët: vendimet, rolet, rregullat e punës, renditja, dhe problemet e sigurisë që mungonin |
| [`01-gara-dhe-kerkesat.md`](01-gara-dhe-kerkesat.md) | Çka është UPSHIFT, fazat e punëtorisë, kriteret, çka duhet me dorëzu, burimet |
| [`02-problemi-dhe-deshmite.md`](02-problemi-dhe-deshmite.md) | Problemi në një fjali, të dhëna nga studimet në Kosovë, pema e problemit, 5 pse, personat |
| [`03-ndryshimet-ne-campuscare.md`](03-ndryshimet-ne-campuscare.md) | Çka me ndrru në kod, e kontrolluar në repo, me prioritet dhe përgjegjës |
| [`04-anketa-dhe-intervistat.md`](04-anketa-dhe-intervistat.md) | Pyetjet e anketës dhe udhëzuesi i intervistave, gati për përdorim |
| [`05-pitch-buxheti-qendrueshmeria.md`](05-pitch-buxheti-qendrueshmeria.md) | Skripta e pitch-it 3 minuta, buxheti 2,000 EUR, modeli i biznesit, matjet e ndikimit, rreziqet |
| [`06-aplikimi-drafti.md`](06-aplikimi-drafti.md) | Përgjigje të gatshme për formularin e aplikimit |
| [`07-detyrat.md`](07-detyrat.md) | Lista e detyrave me data dhe kush i bën |
| [`08-plani-i-permiresimit.md`](08-plani-i-permiresimit.md) | Plani i përmirësimit: "Një buton, dikush përgjigjet", kërkesat në kampus (QR te kabinetet), AI, muzeu virtual, çka heqim, çka na fiton |
| [`09-hulumtimi-dhe-marketingu.md`](09-hulumtimi-dhe-marketingu.md) | Për Grezën dhe Anilën: çka duhet me ditë, pyetjet shtesë, intervistat me stafin, plani i marketingut |
| [`10-muzeu-virtual.md`](10-muzeu-virtual.md) | Projekti i plotë i Muzeut Virtual të Kampusit: sallat, teknologjia, privatësia, fazat, buxheti 8,200 EUR, financimi, sponsorët, qëndrueshmëria |
| [`muzeu/`](muzeu/README.md) | Paketa e detajuar e muzeut: 10 imazhe të dizajnit, hulumtimi, dizajni teknik, financuesit, realizimi hap pas hapi |

## Ideja kryesore në një paragraf

Shumica e studentëve në Kosovë raportojnë ankth dhe stres, por nuk kërkojnë ndihmë sepse nuk u besojnë shërbimeve dhe e kanë zor me fol hapur. CampusCare u jep studentëve të UMIB një vend të sigurt, anonim dhe në shqip ku mund të kërkojnë ndihmë akademike e emocionale, të gjejnë mentor dhe shokë studimi, dhe të marrin informata të fakultetit. Pjesa më e madhe e kodit **ekziston dhe punon**. Për UPSHIFT na duhet: me e ngushtu historinë në një problem, me e provu me studentë të vërtetë, me e bo në shqip dhe mobile-first, me shtu besimin (email i universitetit, privatësi, rruga e krizës) dhe me tregu si mbijeton pas grantit.

## Rregullat e punës (njëjtë si te Genti)

- Asnjë push direkt në `main`: branch, pull request i vogël, një review.
- Asnjë fjalëkalim, `.env` ose të dhënë reale studentësh në repo.
- Para se me thanë "u krye": `npm run lint`, `npm run build`, `npm test --workspace backend`.
