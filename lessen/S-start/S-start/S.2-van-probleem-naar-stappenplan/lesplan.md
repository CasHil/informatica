# Lesplan S.2: Van probleem naar stappenplan

| | |
| --- | --- |
| **Code** | S.2 |
| **Domein** | Start (leerjaar 4), aanloop naar B Grondslagen en D Programmeren |
| **Eindtermen** | A2 (informatica als perspectief: een probleem opdelen en precies beschrijven), B1 (een oplossingsrichting uitwerken tot precieze stappen, de aanloop naar het algoritme) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | S.1 Wat is informatica? Een probleem oplossen zonder computer |
| **Volgende les** | D1.1 Je eerste programma: opdrachten in volgorde |
| **Voorkennis** | uit S.1: een computer lost een puzzel op door vaste stappen te volgen, zonder hem te snappen. Van buiten school: een routebeschrijving of recept volgen, de vakjes van zeeslag (A1, B3) |

Gebruik steeds het woord **stappenplan**; "algoritme" komt pas in B1.1. Elke regel van een stappenplan heet een **opdracht**. De leerlingen hebben geen computer nodig.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een stappenplan voor de robot stap voor stap **uitvoeren** en zeggen in welk vakje de robot eindigt en waar hij heen kijkt (toepassen). Je laat het zien door het eindvakje en de kijkrichting op te schrijven.
2. een probleem in stukken splitsen en er een stappenplan voor **schrijven** met alleen de opdrachten die de robot kent, en een fout in een stappenplan opsporen en verbeteren (toepassen). Je laat het zien door een stappenplan te schrijven of te verbeteren waarmee de robot op de vlag eindigt.
3. een stuk dat zich herhaalt korter **opschrijven** met `herhaal ... keer` (toepassen). Je laat het zien door een stappenplan met herhaling korter te schrijven.

De doelen komen pas op slide 5: de klas heeft dan bij het huisje zelf gevoeld waarom het precies moet.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over S.1 | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Is de robot, tekent zinnen letterlijk op het bord | Schrijft in tweetallen zinnen, leest voor |
| 0:12 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg en voordoen | 6 en 7 | Drie opdrachten; schrijft hardop een stappenplan | Voorspelt, zegt regels voor |
| 0:19 | Controle van begrip | 8 | Wisbordvraag | Voert drie opdrachten uit in het hoofd |
| 0:21 | Uitleg: een fout opsporen | 9 en 10 | Voert het stappenplan van Sam uit, wisbordvraag | Voorspelt, wijst de foute regel aan |
| 0:26 | Begeleide inoefening | 11 | Van A1 naar D4: voordoen, samen, alleen | Opdracht 1, is robot voor de buur |
| 0:32 | Uitleg: herhaling | 12 tot 14 | Twaalf regels, dan `herhaal`, wisbordvraag | Tekent de figuur, kiest een letter |
| 0:37 | Zelfstandig werken | 15 | Loopt rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik op Python | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 6 en 7: 6 minuten, en de klas zegt vanaf klik 4 de regels voor.

> **Loopt de les uit?** Laat bij het huisje maar één tweetal voorlezen. Kort het zelfstandig werken in; wat niet af is, is huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Waarom kon een computer de puzzel van de wolf, de geit en de kool oplossen?" Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (hij volgt vaste stappen). Laat een leerling de stappen van S.1 noemen.
- A of C: de leerling denkt dat een computer inzicht heeft.
- D: vraag "En bij een puzzel die niemand ooit heeft opgelost?"

Zeg daarna: "Iemand moet die stappen opschrijven. Vandaag ben jij dat."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | De robot doet wat er staat, niet wat je bedoelt | Vaste opdrachten, het raster |
| 1 | 6 en 7 | Een stappenplan: alleen opdrachten die de robot kent, één per regel, van boven naar beneden | Het woord algoritme, Python, "vooruit 3" |
| 2 | 9 en 10 | De robot merkt een fout niet; jij spoort hem op door regel voor regel uit te voeren | Foutmeldingen (D1.1) |
| 3 | 12 tot 14 | Een stuk dat zich herhaalt, schrijf je één keer op met `herhaal ... keer` | Herhalen tot iets waar is (D1.7), keuzes (D1.5) |

**Slides 3 en 4, 9 minuten.** Jij bent de robot: vriendelijk en dom. Je vult nooit iets in.

1. Slide 3, 2 minuten: tweetallen schrijven in hoogstens zes zinnen hoe jij het huisje moet tekenen. Zeg niets over hoe precies het moet.
2. Zet de projectie op zwart of ga met je rug naar het scherm staan: "De robot kent de tekening niet." Een tweetal leest zin voor zin voor, en jij voert elke zin letterlijk uit op het bord (5 minuten). Bijvoorbeeld:
   - "Teken een vierkant": een piepklein vierkant in een hoek.
   - "Zet er een dak op": "Wat is een dak?"
   - "Trek een lijn naar rechts": een lijn van een halve meter. "Je zei niet hoe lang."
   - "En nog een keer": "Wat nog een keer?"
3. Een tweede tweetal verbetert eerst twee minuten zijn zinnen en leest dan voor. Het wordt beter, zelden goed.
4. Slide 4, 2 minuten: "Wat moet er beter aan jullie zinnen? Eén woord." Haal uit hun woorden drie eisen: de robot moet de opdracht **kennen**, een opdracht kan maar op **één manier**, en de **volgorde** telt. Pas dan de zin van slide 4.

**Slide 6, 2 minuten.** Tik in de demo elke knop één keer aan. "Vooruit: één vakje in de richting waarin hij kijkt. Draaien: een kwartslag op zijn plek." Laat de robot omlaag kijken en vraag: "Ik tik draai links. Waar kijkt hij heen?" (voor de klas naar rechts). Links en rechts zijn van de robot.

**Slides 12 tot 14, 5 minuten.** Iedereen tekent eerst de figuur van de twaalf regels op het wisbordje; klik dan door: een vierkant. Vraag: "Kijk naar de lijst. Wat valt je op?" Laat twee leerlingen voorstellen hoe het korter kan. Op slide 13 is één klik één ronde: "De robot doet nog steeds twaalf opdrachten. Jij schrijft vier regels." Het inspringen komt in Python precies zo terug.

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** De robot staat op C1 en kijkt omhoog, de vlag staat op E3. Splits eerst het probleem; zeg daarna bij elke regel dezelfde drie zinnen: "Waar staat hij? Waar kijkt hij heen? Wat moet er nu gebeuren?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik kijk eerst naar het hele probleem. De vlag staat twee rijen hoger en twee kolommen naar rechts. Drie stukken: omhoog, draaien, naar rechts." |
| 1 | "Hij staat op C1 en kijkt omhoog, de goede kant. Eén vakje omhoog: vooruit." |
| 2 | "Hij staat op C2 en moet naar rij 3. 'Twee keer vooruit' kent hij niet, dus ik schrijf de regel nog een keer." |
| 3 | "Hij staat op C3, de goede rij. Nu naar rechts. 'Ga naar rechts' kent hij niet. Eerst draaien: draai rechts. Hij blijft op C3." |
| 4 | "Hij kijkt naar rechts. Vooruit: hij staat op D3." |
| 5 | "Nog een vakje: vooruit. Hij staat op de vlag. Vijf regels, drie stukken. Ik lees het stappenplan nog één keer na." |

Vanaf klik 4 zegt de klas de regel voor je klikt. Zeg erbij: splitsen komt vóór schrijven, en draaien en lopen zijn twee opdrachten.

**Slide 9, 3 minuten.** Het stappenplan van Sam staat er al. Iedereen voorspelt op het wisbordje: komt de robot op de vlag, en in welk vakje eindigt hij? Voer het dan uit, één klik per regel:

- Na regel 2: "Hij staat op C3. Tot hier doet hij wat Sam bedoelde."
- Na regel 3: "Draai links. Hij kijkt naar links, maar Sam wilde naar rechts. De robot zegt niets."
- Na regel 5: "Hij staat op A3. Hij weet niet dat er een vlag is. Alleen jij ziet dat het fout is."

Zeg de regel: "Zoek de eerste regel waarna de robot niet meer staat of kijkt zoals jij bedoelde."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Robot op B2, kijkt omhoog: vooruit, draai rechts, vooruit. Waar eindigt hij? | A (C3) | 1 | Nog één vanaf A1; de klas schuift mee met een vinger |
| 1b | 8 | Is "ga naar rechts" een opdracht die deze robot kent? (ja of nee) | Nee | 2 | Wijs op slide 6: draaien en lopen zijn twee opdrachten |
| 1c | 8 | Is "ga naar de vlag" een stappenplan voor deze robot? (ja of nee) | Nee | 2 | Herhaal: een stappenplan heeft alleen opdrachten die de robot kent |
| 2 | 9 | Komt de robot van Sam op de vlag? En waar eindigt hij? | Nee, A3 | 1 | Samen uitvoeren, na elke regel het vakje opschrijven |
| 3 | 10 | Welke regel moet Sam verbeteren? | B (regel 3) | 2 | "Na welke regel kijkt de robot voor het eerst verkeerd?" |
| 4 | 11 | Welke draai is nodig na drie keer vooruit? | rechts | 2 | Een leerling loopt de robot voor de klas |
| 5 | 11 | Hoeveel opdrachten heeft jouw stappenplan? | 7 (8 is ook goed) | 2 | Opdracht 2a samen |
| 6 | 12 | Welke figuur loopt de robot? | een vierkant | 1 | De regels in groepjes van drie doorklikken |
| 7 | 14 | herhaal 3 keer: vooruit, draai links. Hoeveel opdrachten? | D (6) | 3 | De zes opdrachten uitschrijven, met een haak om elke ronde |
| 7b | 14 | Dezelfde drie regels vier keer onder elkaar schrijven: is dat een herhaling met `herhaal`? (ja of nee) | Nee | 3 | Laat slide 13 nog eens zien: één keer schrijven, met `herhaal ... keer` erboven |

Wat een fout antwoord betekent:

- Moment 1, B (B4): slaat het draaien over. C (C4): denkt dat de robot bij een draai opschuift. D (C2): vergeet de eerste regel.
- Moment 1b, ja: denkt dat draaien en lopen één opdracht zijn.
- Moment 1c, ja: verwart een doel in gewone taal met een stappenplan van vaste opdrachten.
- Moment 2, ja: leest wat Sam bedoelde in plaats van wat er staat. Precies de fout van het huisje.
- Moment 3, C of D: wijst aan waar je het ziet misgaan, niet waar het misgaat.
- Moment 4, links: kijkt vanuit zichzelf. Laat het werkblad een kwartslag draaien.
- Moment 5, 6: de draai vergeten. 9 of meer: vier keer vooruit van rij 1 naar rij 4, of een omweg.
- Moment 7, B (3): telt de rondes. A (2): leest de herhaling niet mee. C (5): telt op in plaats van te vermenigvuldigen.
- Moment 7b, ja: verwart steeds opnieuw uitschrijven met een herhaling.

**Slide 11, 6 minuten: opdracht 1.** De robot moet van A1 naar D4.

1. Splits hardop ("eerst omhoog naar rij 4, dan draaien, dan naar kolom D") en schrijf het eerste stuk op het bord: drie keer `vooruit`.
2. "Welke draai?" Iedereen schrijft links of rechts op: moment 4. Help wie twijfelt met een vraag: "Waar kijkt de robot nu heen?"
3. Iedereen schrijft het laatste stuk alleen (1b). Daarna ruilen de buren: de een leest voor, de ander is de robot (1c).
4. Moment 5: het aantal opdrachten (1d). Tik een stappenplan van 7 in de demo, en daarna een van 8: "Allebei goed. Eén is korter."

## Zelfstandig werken

**Slide 15, 9 minuten.** Begin pas als moment 5 en 7 goed gingen. Zo niet, doe dan eerst opdracht 2a en 4a klassikaal en kort de tijd in.

De slide zegt het al: havo maakt opdracht 2, 3 en 4a, vwo opdracht 2a, 4 en 5a. De eerste twee minuten werkt iedereen alleen. Wat niet af is, is huiswerk.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Van A1 naar de vlag | samen (slide 11) | samen (slide 11) |
| 2 | Een stappenplan uitvoeren | in de les | a in de les |
| 3 | Een fout opsporen (havo) | in de les | overslaan |
| 4 | Korter schrijven met herhaal | a in de les, b en c huiswerk | in de les |
| 5 | Waarom werkt het? (vwo) | overslaan | a in de les, b tot en met e huiswerk |
| 6 | Een trap en een eigen opdracht (extra) | wie klaar is | wie klaar is |

Wie bij moment 5 of 7 fout had, maakt eerst met jou opdracht 2a. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 2) of "Wat is je volgende stap?" (opdracht 3 en 4). Wie vastloopt, schuift een gum als robot over het raster.

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** De robot staat op A1 en kijkt omhoog: vooruit, draai rechts, vooruit, vooruit. Een briefje met naam, inleveren bij de deur:

1. Waar eindigt de robot, en waar kijkt hij heen? (doel 1: C2, naar rechts)
2. De vlag staat op B3. Verbeter het stappenplan. (doel 2: vooruit, vooruit, draai rechts, vooruit)
3. Schrijf korter: vooruit, draai links, vooruit, draai links. (doel 3: herhaal 2 keer: vooruit, draai links)

Na de les: per vraag goed … %. Zet wie bij vraag 2 vastliep in D1.1 naast iemand die het goed had.

**Slide 17, 1 minuut.** "Onze robot kent drie opdrachten. Python kent er meer, maar de regels blijven: alleen opdrachten die hij kent, precies opgeschreven, van boven naar beneden."

## Differentiatie havo/vwo

- **Havo:** stappenplannen uitvoeren, schrijven en verbeteren, en een gegeven herhaling korter opschrijven. De nadruk ligt op precies lezen wat er staat.
- **Vwo:** schrijft zelf herhalingen (ook een rechthoek) en redeneert over stappenplannen in het algemeen: waarom een vierkant altijd sluit, dat één draaiopdracht genoeg is, en waarom m + k + 1 opdrachten niet korter kan. Dat is de aanloop naar correctheid en efficiëntie in B1.
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** een gum met een pijltje als robot op het werkblad. Draai bij een draai het werkblad mee.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Stappenplan | stappenplan | Opdrachten onder elkaar, in volgorde, die de robot allemaal kent | `vooruit`, `draai rechts`, `vooruit` | "Ga naar de vlag" |
| Opdracht | opdracht | Eén regel van een stappenplan | `draai links` | "Ga naar rechts" |
| Herhaling | herhaling | Een stuk dat je één keer opschrijft met `herhaal ... keer` erboven | `herhaal 4 keer:` met drie regels eronder | Dezelfde drie regels vier keer uitschrijven |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De robot begrijpt wat ik bedoel | "Teken een dak"; moment 2, ja | Voer op slide 3 elke zin letterlijk uit | Het huisje: de robot vult nooit iets in | hypothese |
| Links en rechts zijn links en rechts van mij | `draai links` waar rechts nodig is | Zeg op slide 6: "Links en rechts zijn van de robot" | Werkblad meedraaien, of opstaan en lopen | hypothese |
| Bij draaien schuift de robot ook op | Moment 1, C | Tik op slide 6 elke knop één keer aan | Kijk na de draai naar het vakje | hypothese |
| Het aantal vakjes is het rijnummer | Vier keer vooruit van rij 1 naar rij 4 | Tel op slide 7 de stappen, niet de vakjes | "Van 1 naar 4 is drie stappen" | hypothese |
| De fout zit waar je het ziet misgaan | Moment 3, C of D | Laat op slide 9 eerst voorspellen | Zoek de eerste regel waarna de robot anders staat of kijkt | hypothese |
| Er is maar één goed stappenplan | "Maar ik heb iets anders dan het bord" | Laat op slide 11 twee goede stappenplannen zien | Een van 7 en een van 8, allebei goed | hypothese |
| `herhaal 3 keer` voert drie opdrachten uit | Moment 7, B | Eén klik per ronde op slide 13 | De rondes uitschrijven | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, kladpapier voor de zinnen bij het huisje, een bordstift voor jou als robot, briefjes voor het exit-ticket.
- Slide 6 en 11 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Bij het voorlezen op slide 3 ziet de klas het huisje, de robot niet: zet de projectie op zwart of ga met je rug naar het scherm staan.
