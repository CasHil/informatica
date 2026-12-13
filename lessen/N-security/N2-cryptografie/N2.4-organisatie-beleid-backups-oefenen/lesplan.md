# Lesplan N2.4: Organisatie: beleid, back-ups en oefenen

| | |
| --- | --- |
| **Code** | N2.4 |
| **Domein** | N Security (keuzethema), subdomein N2 Maatregelen |
| **Eindtermen** | N2 (keuzes voor technische en organisatorische maatregelen verantwoorden: hier de organisatorische kant: back-upopzet, beleid met minste rechten en een geoefend draaiboek) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N2.3 Bewijzen wie je bent |
| **Volgende les** | N2.5 Eindopdracht: analyse en advies voor een echte toepassing |
| **Voorkennis** | een back-up als maatregel die herstelt, niet voorkomt, en als antwoord op water of een virus (E2.3); risico als kans maal gevolg met schalen van 1 tot 3 en de vier manieren om met een risico om te gaan (N1.5); activum, bedreiging en kwetsbaarheid (N1.1); mensen als kwetsbaarheid (N1.4); rest bij deling `%` (D1.4), `for` (D1.8) en een functie met `return` (D1.11), alleen opdracht 5 |

**Aansluiting.** De woorden uit N1 zijn bekend: activum, bedreiging en kwetsbaarheid (N1.1), de mens als zwakke plek (N1.4) en risico als kans maal gevolg met vier keuzes (N1.5). Koppel ze aan elke maatregel: een back-up, minste rechten en een draaiboek verkleinen het gevolg, de kans blijft gelijk. N2.1 tot en met N2.3 gaven technische maatregelen; deze les vult ze aan met organisatorische en beantwoordt de slotvraag van N2.3.

**Wat nieuw is.** E2.3 noemde de back-up als maatregel. Hier komt bij welke opzet een ramp echt overleeft (3-2-1 en een kopie die niet meeverandert), dat synchroniseren geen back-up is, hoeveel werk en tijd je kwijt bent, en wat een organisatie vooraf regelt: beleid met minste rechten en een geoefend draaiboek.

**Niet in deze les.** Back-upsoftware en prijzen, de AVG-meldplicht in detail, normen (ISO 27001, NEN), verzekeringen en forensisch onderzoek. De vakwoorden RPO en RTO noem je alleen.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een back-upopzet **beoordelen** op welke rampen hij overleeft, hem verbeteren met de 3-2-1-regel en een kopie die niet meeverandert, en uitleggen waarom synchroniseren geen back-up is (evalueren). Je ziet het als de leerling per ramp zegt of de opzet hem overleeft en op een briefje uitlegt waarom synchroniseren geen back-up is;
2. het dataverlies bij een back-upschema **uitrekenen** en met de hersteltijd de schade van een storing berekenen (toepassen; vwo: daarmee een schema kiezen met een reden: wat mag je kwijt, hoe lang mag het stil, wat kost het). Je ziet het als de leerling het dataverlies in uren en de schade in euro opschrijft;
3. bij een risico een organisatorische maatregel **kiezen** (beleid met wie, wat en wanneer, minste rechten, een geoefend draaiboek) en zeggen wat hij doet wat techniek niet doet (toepassen). Je ziet het als de leerling de maatregel kiest en opschrijft wat hij toevoegt aan techniek.

Waarom dit ertoe doet: de meeste schade ontstaat niet doordat versleuteling wordt gekraakt, maar doordat een back-up niet werkt, een account te veel mocht of niemand wist wat te doen. In de eindopdracht (N2.5) adviseren de leerlingen beide soorten maatregelen.

De doelen staan pas op slide 6. De klas vindt eerst zelf wat een goede opzet heeft.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de back-up (controle 1) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Vier opzetten, vijf rampen, de zin | Voorspelt per ramp, zegt het patroon |
| 0:11 | Leerdoelen | 6 | Noemt de doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 7, 8 | De 3-2-1-regel, controle 2 | Koppelt regel aan ramp, steekt op |
| 0:15 | Uitleg stap 2 | 9, 10 | Dataverlies en hersteltijd, controle 3 | Voorspelt, rekent, steekt op |
| 0:21 | Uitleg stap 3 | 11, 12 | Minste rechten en beleid, controle 4 | Voorspelt, steekt op |
| 0:27 | Voordoen | 13 | Kiest een schema hardop met vier vragen | Zegt de vragen mee |
| 0:30 | Begeleide inoefening | 14, 15 | Draaiboek ordenen, controle 5 | Opdracht 1 |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Totaal: 3 + 8 + 1 + 3 + 6 + 6 + 3 + 5 + 10 + 4 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is 4 minuten (slide 9 en slide 11), steeds gevolgd door een controlemoment.

> **Loopt de les uit?** Sla eerst slide 12 over; die vraag staat ook in het exit-ticket en op het werkblad. Zeg daarna op slide 14 het draaiboek zelf voor en beperk het zelfstandig werken tot opdracht 2 en 3a. Het ontdekken, controle 3 en het exit-ticket blijven altijd.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Wat doet een back-up? Iedereen schrijft een letter en steekt op je teken tegelijk op.

- Goed: B, hij herstelt na de schade. A denkt dat een back-up de fout wegneemt, C verwart hem met een firewall, D met versleuteling.
- Minder dan 80% goed: zet voorkomen, buiten houden en herstellen op het bord, elk met een voorbeeld uit E2.3.
- Vraag daarna met een naamstokje: "Een risico is kans maal gevolg. Welke twee dingen vermenigvuldig je?" Je hebt het nodig op slide 11, waar het gevolg kleiner wordt.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een opzet overleeft meer rampen met meer kopieën, een andere plek en een kopie die niet meeverandert (zelf ontdekt) | Nog geen namen |
| 1 | 7 | De 3-2-1-regel, plus één die niet meeverandert; synchroniseren is geen back-up | Back-upsoftware, prijzen |
| 2 | 9 | Dataverlies (sinds de laatste back-up) en hersteltijd (hoe lang stil); een herstelproef | RPO en RTO als vakwoorden (alleen genoemd) |
| 3 | 11 | Minste rechten verkleint het gevolg; beleid legt het vast met wie, wat en wanneer | Normen en certificering |

**Slide 3, 2 minuten.** Studio Lente is een fotostudio van één fotograaf. Zeg dat er vier opzetten en vijf rampen komen, en dat de klas bij elke ramp de nummers opschrijft van de opzetten die de foto's behouden. De foto's zijn het activum, elke ramp is een bedreiging (N1.1).

**Slide 4, 5 minuten.** Lees op slide 4 bij klik 0 de vier opzetten voor. Laat bij klik 1 tot en met 5 per ramp eerst de bordjes omhoog gaan en geef dan het antwoord; de eindstand is 0, 2, 3 en 5 van 5. Laat na elke ramp een leerling met een naamstokje uitleggen waarom een opzet het wel of niet haalt.

**Slide 5, 1 minuut.** "Kopieën, een andere plek, en één die niet meeverandert." Laat een leerling het in eigen woorden zeggen. Helpt het niet, vraag dan: "Wat heeft opzet 4 wat opzet 3 niet heeft?"

Koppel op slide 11 klik 3 minste rechten aan de keuze "verkleinen" uit N1.5, en gebruik op slide 13 de som van slide 9 voor de schade in euro.

## Voordoen (hardop denken)

**Slide 9, 4 minuten (dataverlies).** Laat bij klik 1 voorspellen hoeveel uur werk er weg is. Daarna per klik: back-up om 02:00, storing om 16:00, 14 uur dataverlies, 4 uur herstel, en met een back-up elk uur hoogstens 1 uur verlies. Zeg: "Een back-up die je nooit hebt teruggezet, is een hoop. Daarom doe je een herstelproef."

**Slide 13, 3 minuten (Webwinkel Bloem).** De winkel is open van 08:00 tot 22:00, verkoopt 12 bestellingen per uur van ongeveer 30 euro en maakt nu één back-up per nacht. Zeg per klik:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Wat mag ik kwijt? In het slechtste geval valt het uit vlak voor sluiting. Dan ben ik 14 uur open geweest sinds de back-up: 14 keer 12 is 168 bestellingen. Keer 30 euro: 5040 euro." |
| 2 | "Hoe lang mag het stil? Elk uur stil is 12 bestellingen, 360 euro. Twee uur is 720 euro. Dat is mijn grens voor de hersteltijd." |
| 3 | "Wat kost het? Elk uur een back-up kost 50 euro per maand extra, dat is 600 euro per jaar." |
| 4 | "Keuze: elk uur een back-up. Dan is het slechtste geval 1 uur, 360 euro; dat scheelt 4680 euro per storing. Ook een kopie elders en offline. De grens: zonder herstelproef weet ik niet of het herstel 2 uur kost." |

Sluit af met: "Wat mag ik kwijt, hoe lang mag het stil, wat kost het, wat is de grens. Die vier vragen gebruiken jullie zo zelf."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje; wacht minstens drie seconden. Ga pas verder bij ongeveer 80% goed, anders doe je eerst wat in de laatste kolom staat.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Een back-up: wat doet hij? | B (herstelt na de schade) | voorkennis | Voorkomen, buiten houden, herstellen op het bord |
| 2 | 8 | De cloudmap synchroniseert alles. Is dat een back-up? | D (nee, een gewiste of versleutelde map wordt ook bijgewerkt) | 1 | Slide 4, klik 3 en 4: wat gebeurde er met opzet 3? |
| 3 | 10 | Back-up om 02:00, storing om 16:00: hoeveel uur kwijt? | B (14 uur) | 2 | Nog een voorbeeld: back-up 22:00, storing 03:00 (5 uur) |
| 3b | 10 | Het systeem ligt 4 uur stil. Is dat het dataverlies? (ja of nee) | Nee, dat is de hersteltijd | 2 | Zeg: dataverlies is het werk sinds de laatste back-up; hersteltijd is hoe lang het stil ligt |
| 3c | 10 | Je bent 14 uur werk kwijt. Is dat de hersteltijd? (ja of nee) | Nee, dat is het dataverlies | 2 | Slide 9, klik 2 en 3 apart noemen |
| 4 | 12 | Account van een stagiair gehackt: welke maatregel helpt? | C (alleen de rechten die hij nodig heeft) | 3 | Slide 11, klik 1 en 3 naast elkaar |
| 5 | 15 | Een draaiboek dat nooit is geoefend: wat gaat er mis? (schrijf en toon) | een ding dat pas bij het oefenen blijkt | 3 | Een brandoefening op school: wat leer je daarvan? |

Wat de foute antwoorden betekenen:

- Moment 2: A ziet alleen de plek, B verwart een veilige plek met terug kunnen draaien, C weet niet wat synchroniseren is.
- Moment 3b of 3c, ja: de leerling haalt dataverlies en hersteltijd door elkaar.
- Moment 3: A rekent vanaf 14:00, C vanaf 00:00, D neemt de hele dag.
- Moment 4: A beschermt een ander account, B verandert niets aan de rechten, D maakt het erger. Vraag na het goede antwoord: "Welke van de vier keuzes uit N1.5 is dit?" (verkleinen).
- Moment 5: "niets" ziet niet dat een plan op papier nog niets bewijst; bij iets vaags vraag je "wat precies?".

**Slide 14 en 15, 5 minuten (opdracht 1).** Begin hardop: "Zaterdag 08:00, alles onleesbaar. De versleuteling gaat over het netwerk, dus eerst loskoppelen: A." Tweetallen zetten de rest in volgorde; klik 2 toont A, C, D, E, F. Vraag "Waarom nooit B?" en laat daarna op slide 15 iedereen één ding opschrijven dat misgaat bij een niet geoefend draaiboek (controle 5).

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als controle 4 en 5 goed gingen; zo niet, doe eerst een voorbeeld samen en beperk het werk tot opdracht 2 en 3a. Geen computer in de les.

Op de slide staat:

- Wat: havo opdracht 2, 3, 4a en 4b; vwo opdracht 2 (met 2d en 2e) en 3 (met 3c tot en met 3e). Thuis: 2c, 4d en 5.
- Hoe: alleen. De eerste twee minuten loop je alleen rond.
- Hulp: eerst je buur, dan de docent.
- Klaar: opdracht 6.

| Opdracht | Inhoud | Havo | Vwo | Minuten (havo / vwo) |
| --- | --- | --- | --- | --- |
| 2a en 2b | Drie opzetten beoordelen op vier rampen | in de les | in de les | 3 / 3 |
| 2c | Opzet X verbeteren | thuis | thuis | 1 |
| 2d en 2e | De vier regels op opzet Z: welke mist, wat voeg je toe | niet | in de les | 2 |
| 3a en 3b | Dataverlies en omzet uitrekenen | in de les | in de les | 3 / 2 |
| 3c tot en met 3e | Twee schema's vergelijken met verwachte schade (N1.5) | niet | begin in de les, rest thuis | 2 in de les, 3 thuis |
| 4a tot en met 4c | Een rechtentabel maken, wat ziet de aanvaller | in de les | thuis | 3 |
| 4d | Een beleidsregel schrijven | thuis | thuis | 2 |
| 5 | Python: dataverlies met `%` | thuis | thuis | 15 |
| 6 | Kiezen binnen een budget | extra | extra | 8 |

Wie controle 4 of 5 fout had, begint met jou aan opdracht 2a. Geef tijdens het rondlopen opmerkingen over de aanpak, geen cijfer: "Hoe controleer je dat?" bij opdracht 2 en 3, "Wat is je volgende stap?" bij opdracht 4.

**Huiswerk.** Havo: opdracht 2c, 4d en 5, ongeveer 18 minuten. Vwo: daarnaast 4a tot en met 4c, de rest van 3c tot en met 3e en 5f en 5g, ongeveer 29 minuten. Weinig tijd: laat 5f, 5g en 4d vallen.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Waarom is synchroniseren geen back-up? (doel 1)
2. Back-up om 22:00, storing om 03:00: wat is het dataverlies? Het herstel duurt 3 uur en elk uur stil kost 100 euro: wat kost het stilliggen? (doel 2; 5 uur en 300 euro; 500 euro haalt dataverlies en hersteltijd door elkaar)
3. Noem een organisatorische maatregel en wat hij doet wat techniek niet doet. (doel 3)
4. Wat snap je nog niet helemaal?

Tel na de les per vraag hoeveel procent goed is. Is dat bij een vraag minder dan 80%, begin N2.5 dan met één voorbeeld op het bord van wat daar misging.

**Slide 18, 1 minuut.** N2.5 is de eindopdracht: de leerling kiest technische en organisatorische maatregelen voor een toepassing. De vier vragen van slide 13 komen terug in de kolom "afweging".

## Differentiatie havo/vwo

- **Havo:** opzetten beoordelen (opdracht 2a tot en met 2c), dataverlies en omzet uitrekenen (3a en 3b) en een rechtentabel maken (4a tot en met 4c), met de vier vragen bij een back-upschema.
- **Vwo:** daarnaast de vier regels op een opzet toepassen (2d en 2e), twee schema's vergelijken met de verwachte schade uit N1.5 (3c tot en met 3e) en het model met een interval in Python (5f en 5g). De rechtentabel doet vwo thuis; doel 3 is al gecontroleerd bij controle 4 en 5.
- **Sneller klaar:** opdracht 6, kiezen binnen een budget, met restrisico.
- **Meer steun nodig:** opdracht 1 samen met jou, de vier vragen van slide 13, en opdracht 3a met de klok op een tekening.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Back-up | back-up | Een kopie waarmee je na de schade herstelt, en die niet meeverandert | Een schijf die offline bij familie ligt | Een cloudmap die alles bijwerkt (synchroniseren) |
| Dataverlies | dataverlies | Het werk sinds de laatste back-up dat je kwijt bent | Back-up 02:00, storing 16:00: 14 uur | De tijd dat het systeem stil ligt |
| Hersteltijd | hersteltijd | Hoe lang het stil ligt tot alles terug is | Terugzetten kost 4 uur | De uren werk die je kwijt bent |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een cloudmap is een back-up | Moment 2, antwoord A of B | Eerst laten voorspellen wat er met opzet 3 gebeurt (slide 4) | Slide 4, opzet 3: wissen en ransomware gaan mee | Hypothese |
| Een back-up op dezelfde plek is genoeg | Opzet 2 wordt gekozen | Per ramp vragen waar de kopie ligt | Slide 4, klik 1 en 5: dezelfde tas, hetzelfde kantoor | Hypothese |
| Een back-up werkt, want hij is gemaakt | "We hebben een back-up" | Bij slide 14 vragen waarom stap D terugzetten is | Pas een herstelproef laat zien of het werkt | Hypothese |
| Een back-up voorkomt de bedreiging | Moment 1, antwoord A | Voorkomen, buiten houden en herstellen naast elkaar zetten | Hij herstelt; voorkomen doen updates en minste rechten | Hypothese |
| Beleid is een document in een la | "We hebben een beleid" | Bij elke regel vragen: wie, wat en wanneer | Een regel zegt wie, wat en wanneer, en je oefent hem | Hypothese |
| Minste rechten is wantrouwen | "Dan vertrouw je ze niet" | Op slide 11 over het account praten, niet over de persoon | Het verkleint het gevolg als een account wordt gehackt | Hypothese |
| Losgeld betalen lost het op | Opdracht 1a, keuze B | Op slide 14 vragen wat B garandeert | Geen garantie, het geld gaat naar de aanvaller, en die komt vaak terug | Hypothese |
| Dataverlies en hersteltijd zijn hetzelfde | Exit-ticket vraag 2: 500 euro | Op slide 9 klik 2 en 3 apart noemen | Dataverlies is wat je kwijt bent, hersteltijd hoe lang het stil ligt | Hypothese |

## Materiaal

- De [dia's](slides.md). De animatie op slide 4 dient doel 1, die op slide 9 doel 2 en die op slide 11 doel 3; je kunt ze terugklikken.
- Het [werkblad](werkblad.md), één per leerling.
- Wisbordjes, stiften, briefjes voor het exit-ticket en een rekenmachine.
- Python voor opdracht 5 (thuis); in de les is geen computer nodig.
- De organisaties, namen en bedragen bestaan niet echt en zijn nagerekend met Python 3; de 50 euro per maand op slide 13 is een rekenvoorbeeld. De rampen zijn denkoefeningen op papier; niets wordt aangevallen of uitgeprobeerd.
- De 3-2-1-regel is een bekende vuistregel met varianten, zoals een extra kopie die offline of onveranderbaar is (bron: CISA #StopRansomware, https://www.cisa.gov/stopransomware; NCSC, Back-ups, ncsc.nl/onderwerpen/back-ups; Peter Krogh (2005), The DAM Book; geraadpleegd 2026-12-08). Of een clouddienst oude versies bewaart, verschilt per dienst.
- Een datalek met persoonsgegevens moet zo mogelijk binnen 72 uur bij de Autoriteit Persoonsgegevens worden gemeld, tenzij een risico voor personen onwaarschijnlijk is; dit staat alleen in de sprekersnotities (bron: AVG art. 33, https://eur-lex.europa.eu/eli/reg/2016/679/oj; autoriteitpersoonsgegevens.nl/themas/beveiliging/datalekken; geraadpleegd 2026-12-08).
- Politie en NCSC raden af losgeld te betalen; de les gebruikt dat als redenering, niet als regel (bron: NCSC, Ransomware, https://www.ncsc.nl/onderwerpen/ransomware; politie.nl/onderwerpen/ransomware.html; geraadpleegd 2026-12-08).
