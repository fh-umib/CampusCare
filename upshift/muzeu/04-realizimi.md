# 04. Realizimi hap pas hapi

Si e kthejmë idenë në muze të vërtetë: përmbajtja, fotot, pëlqimet, kodet QR, hapja dhe mirëmbajtja. Pjesa teknike është te [02](02-dizajni-teknik.md), paratë te [03](03-financimi.md).

## 1. Fazat

| Faza | Kur | Rezultati | Kostoja |
| --- | --- | --- | --- |
| **0. Prototipi** | 15–20 dhjetor 2026 | Imazhet në këtë folder, 1 panoramë 360° e hollit me telefon, 1 kod QR në pitch | 0 EUR |
| **1. Pilot** | Janar–shkurt 2027 | `/muzeu` live me 1 sallë ("Projektet"), 10 eksponate, kuratori, pëlqimet | ~300 EUR (hosting, printime) |
| **2. Muzeu i plotë** | Mars–qershor 2027 | 8 salla, ecja 360° e katit 1, "Kampusi në numra", kodet QR, ekrani në holl, EN/SR | Sipas financimit |
| **3. Rutina** | Nga shtatori 2027 | Ekspozitë e re çdo semestër, muzeu pjesë e një lënde | ~600–1,000 EUR/vit |

## 2. Kush bën çka

| Personi | Roli te muzeu |
| --- | --- |
| **Genti** | Lead i muzeut dhe frontend: faqet publike, zoom, 360°, kiosk (ka përvojë me galeri online) |
| **Flutura** | Tech lead: arkitektura, rishikimi i PR-ve, integrimi me CampusCare |
| **Tringa** | Backend dhe siguria: migrimi, API, pëlqimet, agregimi k ≥ 10, ngarkimi i sigurt, testet |
| **Anila** | Përmbajtja dhe financimi: tekstet e sallave, intervistat me alumni, aplikimet për grante |
| **Greza** | Marketingu dhe sponsorët: emri, identiteti vizual, kodet QR, rrjetet, Dita e hapur, paketat e sponsorëve |
| **Kuratori akademik** (profesor, për t'u gjetur) | Aprovon përmbajtjen, mbron muzeun brenda fakultetit |
| **Kuratori student** (bursë) | Radha e shqyrtimit, raportimet, ekspozita e semestrit |

## 3. Mbledhja e përmbajtjes

### Projektet (salla 1)
1. Eksportohen projektet nga **Hackathons & Events** në CampusCare.
2. Ekipet njoftohen në CampusCare: "A doni ta dërgoni projektin në muze?"
3. Për projektet e vjetra pa CampusCare: email te profesorët e lëndëve. Kërkohen poster, foto, video, link.
4. Synimi për pilotin: **10 projekte**, nga të paktën 3 vite të ndryshme.

### Historia e departamentit (salla 3)
- Pyetet sekretaria, biblioteka dhe profesorët më të vjetër për foto, dokumente dhe gazeta.
- Skanohen me të paktën 600 dpi (për zoom të thellë). Origjinalet kthehen në ditën e njëjtë.
- Për çdo dokument shënohet: kush e dha, viti, kush shfaqet aty, a lejohet publikimi.

### Alumni (salla 6)
- Anila interviston 5 alumni (15 min, me telefon ose online), me pyetjet: ku punon sot, çka mësove këtu që të ndihmon, çka do t'i thoshe studentit të vitit të parë.
- Çdo intervistë ka pëlqimin me shkrim (modeli B më poshtë).

## 4. Fotografimi 360°

| Opsioni | Pajisja | Cilësia | Kostoja |
| --- | --- | --- | --- |
| Prototipi | Telefoni me Google Street View ose kamera e telefonit në modalitet panoramë | E mjaftueshme për demo | 0 |
| Pilot / i plotë | Kamerë 360° konsumatore (huazohet nga fakulteti ose sponsori) | E mirë | Huazim ose sponsorizim **(çmimi të merret nga 3 oferta)** |

**Lista e kontrollit për ditën e fotografimit:**
- [ ] Leje nga fakulteti për hapësirat dhe orarin.
- [ ] Fotografimi kur hapësirat janë **bosh** (para orës 8 ose në fundjavë). Pa studentë në foto, ose me pëlqim.
- [ ] Mbyllen monitorët dhe tabelat me informata personale (orare me emra, nota).
- [ ] Trekëmbësh në lartësinë e syve (~1.6 m), qendra e dhomës.
- [ ] Dritat ndezur, perdet të hapura njëlloj në çdo dhomë.
- [ ] 2 foto për çdo pikë (rezervë).
- [ ] Lista e pikave: holli, K1–K6, laboratorët, biblioteka, amfiteatri.
- [ ] Pas fotografimit: kontrollohen të gjitha fotot për fytyra dhe targa. Turbullohen para ngarkimit.

## 5. Pëlqimet (tekste gati për përdorim)

> Këta tekste janë **draft**. Para përdorimit i shikon dikush nga fakulteti që merret me çështjet juridike. Ruhet versioni (p.sh. `v1`) në `museum_credits.consent_text_version`.

### Modeli A: anëtar i ekipit të një projekti (brenda CampusCare)

> Ekipi yt e ka dërguar projektin **[titulli]** në Muzeun Virtual të Departamentit. Muzeu është **publik**: kushdo në internet mund ta shohë.
>
> Zgjidh si do të shfaqesh:
> ○ Me emër të plotë ○ Vetëm emri dhe iniciali ○ Pa emër ("anëtar i ekipit") ○ Nuk dua të shfaqem fare
>
> Mund ta ndryshosh ose ta tërheqësh kurdo te "Projektet e mia". Ndryshimi zbatohet brenda 48 orësh. Muzeu nuk merr kurrë të dhëna nga stresi, humori, Silent Help apo chat-i yt.

### Modeli B: person i fotografuar ose i intervistuar (në letër ose formular)

> Unë, ________________, pajtohem që [fotoja / intervista / video] ime të publikohet në Muzeun Virtual të Departamentit, në [UMIB], i cili është publik në internet.
> Emri im të shfaqet: ☐ i plotë ☐ vetëm emri ☐ pa emër.
> E di që mund ta tërheq këtë pëlqim kurdo duke shkruar te [email-i i kuratorit], dhe materiali hiqet brenda 7 ditësh.
> Data: ______ Nënshkrimi: ______
> (Për persona nën 18 vjeç, nënshkruan edhe prindi.)

### Modeli C: materiale arkivore (nga fakulteti)

> Departamenti/Fakulteti lejon publikimin e materialeve të listuara më poshtë në Muzeun Virtual, me licencën ______. Materialet ku shfaqen persona publikohen vetëm pasi kuratori të ketë kontrolluar që nuk përmbajnë të dhëna të ndjeshme.

### Licencat që propozojmë

| Përmbajtja | Licenca e paracaktuar |
| --- | --- |
| Projektet e studentëve | CC BY-NC 4.0 (të tjerët mund ta ndajnë me emrin tonë, jo për para), ose "të gjitha të drejtat e rezervuara" nëse ekipi e do |
| Kodi | Licenca që ka repo-ja e ekipit |
| Fotot 360° të fakultetit | Të fakultetit, me leje për muzeun |
| Materialet arkivore | Sipas modelit C |

## 6. Kodet QR në kampus

- Një kod për çdo hapësirë (`/m/K1`, `/m/HOLL-1`, ...). Kodi hap sallën e asaj hapësire dhe butonin "Thirr portierin" (plani 08).
- Madhësia: të paktën **4 × 4 cm**, ngjitur në lartësinë e syve pranë derës, me tekstin "Skano: çka u bë në këtë dhomë".
- Material: ngjitëse e laminuar, që zgjat.
- Linku është i shkurtër dhe i yni, që të mos ndryshohet kodi nëse ndryshon faqja.
- Leje nga fakulteti para se me i ngjit.

## 7. Hapja

| Kur | Çka |
| --- | --- |
| 2 javë para | Greza: postime "Dërgo projektin tënd", poster në holl |
| 1 javë para | Testim me 5 studentë dhe 2 profesorë (5 detyra: gjej një projekt, hap 360°, skano QR, dërgo projekt, ndrysho emrin) |
| Dita e hapjes | Prezantim në holl me ekranin, dekani/shefi i departamentit hap muzeun, sponsorët falënderohen |
| Java e parë | Postim çdo ditë me një eksponat; linku te maturantët dhe shkollat e mesme të Mitrovicës |
| Dita e hapur e universitetit | Ekrani në holl + tableta me ecjen 360° |

## 8. Si e matim suksesin (KPI)

| Treguesi | Synimi në 6 muajt e parë |
| --- | --- |
| Eksponate të publikuara | 40 |
| Studentë që kanë dërguar projekt | 30 |
| Vizita në muze | 5,000 |
| Skanime QR | 500 |
| Koha mesatare e shqyrtimit nga kuratori | < 5 ditë |
| Raportime për privatësi të pazgjidhura pas 48 orësh | 0 |
| Maturantë që thonë se e panë muzeun (anketë në regjistrim) | 10% |

## 9. Mirëmbajtja (që muzeu mos me vdekë)

1. **Lëndë:** propozohet që një lëndë (p.sh. projekt i vitit të tretë) ta ketë si detyrë "dërgoje projektin në muze". Kështu muzeu rritet vetë çdo semestër.
2. **Kuratori student** me bursë ndërrohet çdo vit dhe e trajnon pasardhësin.
3. **Ekspozita e semestrit:** një temë e re çdo semestër (p.sh. "AI në projektet tona", "Projektet për Mitrovicën").
4. **Kontroll tremujor:** linqet e prishura, pëlqimet e tërhequra, përditësimi i librarive, kostoja e hostingut.
5. **Dokumentimi:** si shtohet sallë, panoramë, si bëhet backup. Në `docs/` të repo-s.

## 10. Rreziqet kryesore dhe si i trajtojmë

| Rreziku | Si e trajtojmë |
| --- | --- |
| Dikush shfaqet pa dashje | Pëlqim për secilin, fotografim i hapësirave bosh, raportim me afat 48 orë |
| Muzeu mbetet bosh | Lënda + import automatik nga Hackathons & Events + ekspozita e semestrit |
| Probleme me të drejtat e autorit | Licenca e detyrueshme, modeli C për arkivën, heqje e shpejtë |
| Kostot rriten nga videot | Videot vetëm si link (YouTube/Vimeo), kufi madhësie |
| Ekipi diplomohet | Dokumentim, kuratori student, pronësia te departamenti |
| Dikush përpiqet me gjet persona nga "Kampusi në numra" | Pragu k ≥ 10 në databazë, pa kategori të ndjeshme |

## 11. Hapat e parë (këtë javë)

- [ ] Ekipi lexon këtë PR dhe vendos V7 dhe M1–M4 (README).
- [ ] Tringa + Flutura: pyesin shefin e departamentit për emrin, kuratorin akademik dhe ekranin.
- [ ] Genti: bën panoramën e parë 360° të hollit me telefon për pitch-in.
- [ ] Greza: 3 propozime për emrin e muzeut dhe një kod QR provë për pitch-in.
- [ ] Anila: shton pyetjen e muzeut në anketë ([01](01-hulumtimi.md), seksioni 5).
