# 01. Hulumtimi: si e bëjnë të tjerët dhe çka mësojmë

Hulumtim i bërë më 14 dhjetor 2026. Burimet janë në fund. Ku një fakt nuk u verifikua plotësisht, shkruan **(për t'u verifikuar)**.

## 1. Universitete që kanë bërë diçka të ngjashme

| Kush | Çka bënë | Çka mësojmë |
| --- | --- | --- |
| **Bahçeşehir University** (Turqi), fakulteti i arkitekturës dhe dizajnit | Ekspozitë online e punimeve të studentëve 2020–2022. Sallat u bashkuan në një model dhe u bënë ture 360° | Ekspozita e studentëve funksionon edhe online; studentët e shohin si vlerë për portofolin |
| **Hochschule Wismar** (Gjermani) | Tur 360° i një hapësire praktike që studentët e përditësojnë çdo vit; video 360° e ekspozitës vjetore të Fakultetit të Dizajnit | Përmbajtja mbahet gjallë kur bëhet **detyrë e përvitshme e studentëve** |
| **UNSW Sydney** | "Luminocity": tur 360° me realitet të përzier që nis nga galeria e fakultetit dhe tregon projektet e studentëve | Lidhja hapësirë fizike ↔ projekt (pikat në panoramë) e bën turin interesant |
| **University of Stirling** (Skoci) | Tur 360° i koleksionit të artit, i ndërtuar nga **një student** si projekt kursi | Një student mund ta bëjë versionin e parë; s'duhet kompani e jashtme |
| **Cal State San Bernardino** | Tur 360° i një ekspozite të departamentit me H5P, që të mbetet online pasi mbyllet ekspozita | Muzeu virtual e ruan punën pasi ekspozita fizike mbaron |
| **Johns Hopkins University** | Studentët e një kursi historie ndërtuan ekspozita virtuale | Muzeu mund të jetë **mjet mësimi**: studentët hulumtojnë dhe shkruajnë për eksponatet |

**Përfundimi:** asnjëri nga këta shembuj nuk e lidh muzeun me një platformë studentore si CampusCare. Këtu është risia jonë: muzeu **mbushet vetë** nga projektet që tashmë ekzistojnë në CampusCare, dhe tregon numra të vërtetë (por anonimë) për jetën në kampus.

## 2. Mjetet teknike që përdorin muzetë

| Nevoja | Mjeti | Kush e përdor / pse | Licenca |
| --- | --- | --- | --- |
| Zoom i thellë në imazhe të mëdha | **OpenSeadragon** | Nationalmuseum (Suedi) dhe Harvard Art Museums e përdorin me IIIF për zoom të butë në imazhe me rezolucion të lartë | BSD-3 |
| Standardi i imazheve të muzeve | **IIIF** (Image API) | Lejon me ndërru shikuesin pa e rindërtu faqen. Shikues të njohur: OpenSeadragon, Mirador, Universal Viewer | Standard i hapur |
| Krijimi i pllakave të zoom-it | **sharp** (libraria e Node) | Funksioni `tile()` krijon pllaka Deep Zoom ose IIIF kur ngarkohet imazhi **(për t'u verifikuar në versionin që instalojmë)** | Apache-2.0 |
| Panorama 360° | **Pannellum** | HTML5 + WebGL, skedarë statikë, hostohet kudo | MIT |
| Alternativë për 360° | **Marzipano** | Më fleksibël, por kërkon më shumë kod | Apache-2.0 |
| Objekte 3D dhe AR | **`<model-viewer>`** (Google) | Formatet glTF/GLB; AR në Android përmes Scene Viewer. **Për iPhone duhet edhe skedar USDZ** | Apache-2.0 |
| Ture 360° pa kod | Cloudpano, H5P | Të shpejta, por me abonim ose jashtë sistemit tonë | Komerciale / të përziera |

**Zgjedhja jonë:** OpenSeadragon + sharp + Pannellum + model-viewer, të gjitha falas, open source dhe brenda React + Express që kemi. Kështu të dhënat mbeten te ne dhe s'paguajmë abonim.

## 3. kontinuum.biz si shembull cilësie

[kontinuum.biz](https://kontinuum.biz) është galeria online e piktorit Harald Wicht (Gjermani). Faqen e ka bërë **Genti**. Çka merr si shembull:

- **Katalogu i veprave** ("Werkverzeichnis", 84 vepra) me imazhe në madhësi relative të vërtetë.
- **Zoom i thellë** me nivele (p.sh. "Stufe 1/12"), me teknikë pllakash si IIIF.
- Dy gjuhë (DE/EN) dhe faqe "Aktuelles" (lajme).

Te muzeu ynë përdorim të njëjtën filozofi, **imazhe cilësore që hapen shpejt**, por shtojmë ecjen 360°, projektet, të dhënat e CampusCare dhe pikat fizike në kampus.

## 4. Çka i bën muzetë virtualë të dështojnë (dhe si i shmangim)

| Problemi i zakonshëm | Si e shmangim |
| --- | --- |
| Hapet me bujë, pastaj askush s'e përditëson | Muzeu bëhet detyrë kursi dhe ka kurator të emëruar ([04](04-realizimi.md)) |
| Imazhet janë të rënda dhe hapen ngadalë në telefon | Pllaka zoom-i, WebP, CDN, kufi madhësie |
| Ture 360° te platforma të jashtme që mbyllen ose kërkojnë pagesë | Pannellum në serverin tonë |
| Probleme me të drejtat e autorit dhe fotot e njerëzve | Licencë dhe pëlqim për çdo eksponat ([02](02-dizajni-teknik.md), [04](04-realizimi.md)) |
| Askush s'e di që ekziston | Kode QR në kampus, ekran në holl, Dita e hapur, rrjetet ([../09-hulumtimi-dhe-marketingu.md](../09-hulumtimi-dhe-marketingu.md)) |

## 5. Çka duhet me i pyt studentët dhe stafin (për Grezën dhe Anilën)

Shtesë për anketën ([../09-hulumtimi-dhe-marketingu.md](../09-hulumtimi-dhe-marketingu.md), pyetja 15):

- A do ta dërgoje projektin tënd në muze? Çka do të të motivonte (CV, çmim, certifikatë, vlerësim në lëndë)?
- Çka do të doje me pa më shumë: projektet, historinë, ecjen 360°, alumni, numrat e kampusit?
- (Për stafin) A ka foto dhe dokumente të vjetra të departamentit? Kush i ka?
- (Për shefin e departamentit) A mund të bëhet muzeu pjesë e një lënde ose e Ditës së hapur?

## Burimet

- [Hochschule Wismar: 360° applications](https://www.hs-wismar.de/en/hochschule/einrichtungen/deq/e-learning/flagship-projects/360-applications/)
- [CSUSB: virtual tours of museum exhibitions](https://www.csusb.edu/inside/article/562645/faculty-and-staff-present-work-keep-museum-exhibitions-creating-virtual-tours)
- [JHU: virtual museum exhibit in a course](https://ii.library.jhu.edu/2021/04/16/expanding-students-research-skills-with-a-virtual-museum-exhibit/)
- [University of Stirling: 360-degree tour of the Art Collection](https://www.stir.ac.uk/news/2020/april-2020-news/new-360-degree-tour-of-university-art-collection/)
- [UNSW: Luminocity 360 tour](https://www.inside.unsw.edu.au/innovation-and-engagement/virtual-tour-takes-unsw-exhibition-360-degrees-around-the-world)
- [EAAE/ARCC 2024: online exhibition of student work (Bahçeşehir)](https://publishings.eaae.eu/index.php/jp/article/download/392/371)
- [IIIF showcase](https://showcase.iiif.io) · [IIIF viewers](https://iiif.io/get-started/iiif-viewers) · [Harvard Art Museums and IIIF](https://iiif.harvard.edu/collaborators/harvard-art-museums)
- [Pannellum documentation](https://pannellum.org/documentation/overview/)
- [model-viewer (Google)](https://developers.google.com/ar/develop/webxr/model-viewer) · [Introducing model-viewer](https://web.dev/blog/introducing-model-viewer)
- [kontinuum.biz](https://kontinuum.biz)
