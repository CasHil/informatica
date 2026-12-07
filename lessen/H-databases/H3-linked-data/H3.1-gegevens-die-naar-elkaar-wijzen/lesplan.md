# Lesplan H3.1: Linked data: gegevens die naar elkaar wijzen

| | |
| --- | --- |
| **Code** | H3.1 |
| **Domein** | H Databases, subdomein H3 Linked data (keuzethema, alleen vwo) |
| **Eindtermen** | H3 (data uit verschillende bronnen met elkaar in verband brengen; deze les: een feit als triple met eigen adressen), met C5 en B2 als voorkennis |
| **Niveau** | alleen vwo, met een basisroute en een verdiepingsroute bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H2.4 Eindopdracht: model, database en verantwoording (vwo-vervolg op het thema) |
| **Volgende les** | H3.2 Bronnen combineren met SPARQL |
| **Voorkennis** | tabel, primaire sleutel en verwijzing (C5.1), een graaf met knopen en kanten (B1.9, B2.4); de tabellen van H1 |

**Aanname:** de klas heeft de lessen van H1 gehad en H2.1 (documenten en grafen). Het woord "graaf" kent de klas uit B2.4. Ik neem over H2.2 tot en met H2.4 niets aan; de les begint in C5.1 en B2.4, niet in H2. Python-opdracht 6 gebruikt alleen lijsten, `if` en `for` (D1).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een feit uit een gegeven zin opschrijven en tekenen als triple (onderwerp, predicaat, object);
2. uitleggen waarom een ding een eigen adres (URI) krijgt en waarom een naam niet genoeg is om twee bronnen aan elkaar te knopen;
3. een paar regels Turtle lezen (en tekenen) en schrijven.

Waarom dit ertoe doet: het web is vol gegevens in losse bronnen, van scholen, gemeenten en winkels. Met een eigen adres per ding kan een computer ze aan elkaar knopen, zonder dat iemand ze eerst in één tabel stopt.

De doelen komen op slide 6, na de ontdekking. De leerlingen tekenen eerst zelf twee bronnen en lopen zelf tegen de twee Sams aan. Daarna krijgt het een naam.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de primaire sleutel (C5.1), wisbordjes | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 3, 4, 5 | Geeft twee bronnen, laat de tekeningen zien, benoemt de ontdekking | Tekent in tweetallen, vergelijkt, zegt wat er mis kan |
| 0:14 | Leerdoelen | 6 | Benoemt drie doelen en het waarom | Luistert |
| 0:15 | Uitleg stap 1, controle 1 | 7, 8 | De triple, één klik per feit | Zegt de drie zinnen mee, schrijft, steekt op |
| 0:21 | Uitleg stap 2, controle 2 en 3 | 9, 10, 11 | De URI: elk ding een adres | Schrijft, steekt op |
| 0:27 | Uitleg stap 3, controle 4 | 12, 13 | Turtle: de triples als tekst | Leest regels, schrijft, steekt op |
| 0:31 | Begeleide inoefening, controle 5 | 14, 15 | Vier triples tekenen: ik doe, wij doen, jij doet | Tekent, schrijft het aantal knopen |
| 0:35 | Zelfstandig werken | 16 | Loopt rond | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 4 + 10 + 1 + 6 + 6 + 4 + 4 + 10 + 5 = 50 minuten.

Loopt de les uit: kort het zelfstandig werken in (opdracht 2 en 5 worden dan huiswerk; basis en verdieping houden opdracht 3 en 4, samen 6 minuten) en sla de vooruitblik op slide 18 over. Het exit-ticket vervalt nooit.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit C5.1: twee leerlingen heten Sam, waarom werkt de tabel toch? Iedereen schrijft een letter, op mijn teken tegelijk omhoog.

- Goed antwoord: B (de `leerling_id` is voor elke rij anders).
- Wie A kiest, kent de sleutel niet: terug naar C5.1, de kolom `leerling_id`.
- Wie C of D kiest, raadt.
- Vervolgvraag, mondeling: "En als twee verschillende scholen allebei een leerling 12 hebben?" Ik laat het hangen: daar komen we vandaag op terug.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Elk feit is een pijl tussen twee dingen, en een naam is niet genoeg om twee bronnen te koppelen (zelf ontdekt) | Geen woorden, geen schrijfwijze |
| 1 | 7 | De triple: onderwerp, predicaat, object | Geen adressen |
| 2 | 9 | Elk ding krijgt een eigen adres (URI); teksten en getallen zijn waarden zonder adres | Geen schrijfwijze, geen echte URL's |
| 3 | 12 | Turtle: één triple per regel, `ex:` als afkorting | Geen puntkomma (verdieping), geen andere schrijfwijzen |

**Ontdekken (slide 3, 4 en 5, 10 minuten).**

1. Slide 3: de klas tekent in tweetallen drie minuten de vier feiten als puntjes en pijlen op opdracht 0 van het werkblad. Ik zeg niets over triples.
2. Slide 4: ik laat de tekening zien die de meeste tweetallen maakten (één Sam, één Utrecht) en vraag of de Sam van de school de trainer is. Klik 1 laat de twee pijlen bij Sam oplichten.
3. Slide 5: "Dezelfde naam is niet hetzelfde ding."

Vragen die helpen: "Wat weet je nu wat in één lijst niet stond?", "Hoe zeker ben je daarvan?" Bij Utrecht klopt het gelijkstellen waarschijnlijk, bij Sam is het een gok.

## Voordoen (hardop denken)

**Slide 7, 5 minuten.** Eén klik per feit. Ik zeg bij elke klik dezelfde drie zinnen: "Wie of wat is het onderwerp?" "Wat is het predicaat, dus het verband?" "Wat is het object?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Sam woont in Utrecht. Onderwerp: Sam. Predicaat: woont in. Object: Utrecht. Twee knopen en één pijl. Dit is een graaf, zoals in B2.4, maar nu staat er een tekst op elke pijl." |
| 2 | "Noor woont in Houten. Zelfde vorm, andere knopen." |
| 3 | "Sam is trainer van Rijnoord. Sam is weer onderwerp. Sam heeft nu twee pijlen weg." |
| 4 | "Rijnoord is hier object van klik 3 en onderwerp van dit feit. Een knoop kan beide zijn. Zo hangen de bronnen aan elkaar: bij Utrecht komen twee pijlen aan, uit twee bronnen." |

**Slide 9, 4 minuten.** Voor de klik: "Hier staan weer de namen. Wat gaat er mis?" (Sam is twee mensen.) Klik 1: "Nu krijgt elk ding een eigen adres. De school noemt zijn leerling leerling12, de club zijn trainer trainer3. Twee adressen, dus twee knopen. 'Sam' is alleen een tekst: een waarde, tussen aanhalingstekens, zonder eigen adres." Klik 2: "Utrecht heeft maar één adres, `ex:utrecht`. Allebei de bronnen gebruiken het. Daardoor klikken de tekeningen op die plek aan elkaar vast. Niemand hoeft ze te plakken."

**Slide 12, 3 minuten.** Regel 1: "ex: is een afkorting voor het begin van het adres." Regel 3: "Ik lees van links naar rechts: onderwerp leerling12, predicaat naam, object de waarde Sam, en een punt als sluiting." Regel 3 tot 5: "Dingen beginnen met ex:. Waarden staan tussen aanhalingstekens. Elke regel is één pijl uit de tekening."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten; iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder bij ongeveer 80% goed.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Wat is het predicaat in `leerling12 woontIn utrecht`? | C (woontIn) | 1 | Slide 7 klik 1 en 2 nog eens, de klas zegt de drie zinnen |
| 2 | 10 | Welk deel is een waarde, geen ding? | A ("Sam") | 2 | Slide 9 klik 1: rechthoek tegenover afgeronde knoop |
| 3 | 11 | Twee bronnen bedoelen dezelfde plaats: wat doen ze? | B (hetzelfde adres) | 2 | Slide 9 klik 2, de twee pijlen naar `ex:utrecht` |
| 4 | 13 | Wat zegt `ex:leerling31 ex:woontIn ex:houten .`? | D (leerling31 woont in houten) | 3 | Eén regel erbij op het bord: `ex:rijnoord ex:ligtIn ex:utrecht .` |
| 5 | 15 | Hoeveel knopen heeft jouw tekening van de vier triples? | C (5) | 1 en 3 | Opdracht 1 klassikaal afmaken (3 minuten), dan nog 7 minuten zelfstandig werken: alleen opdracht 3 en 4 |

Wat de foute antwoorden betekenen:

- Moment 1, A of B: onderwerp of object genoemd. Terug naar de drie kleuren op slide 7. D: de triple nog als één stuk.
- Moment 2, B of C: geen verschil tussen tekst en adres. D: het predicaat gezien als iets anders dan een ding; ook het predicaat heeft een adres.
- Moment 3, A: nog bij de eerste tekening (twee Sams). D: gokken; linked data is juist afspreken zodat de computer niet hoeft te gokken.
- Moment 4, A: onderwerp en object omgedraaid; de pijl wijst van links naar rechts. B of C: predicaat niet meegelezen.
- Moment 5, 6: klas4b twee keer getekend (hetzelfde adres is één knoop). 3: de waarden weggelaten. 4: een knoop of waarde gemist.

**Begeleide inoefening (slide 14, 3 minuten), werkblad opdracht 1.** Ik doe regel 1 op het bord (twee knopen, een pijl met naam, de waarde als rechthoek, hardop: "Onderwerp leerling7, predicaat naam, object een waarde: rechthoek."). Wij doen regel 2 en 3 in tweetallen, een minuut. Jij doet regel 4 alleen. Ik loop rond en kijk of klas4b één keer getekend is.

## Zelfstandig werken

**Slide 16, 10 minuten.** Alleen starten als moment 4 en 5 goed gingen. Anders eerst opdracht 1 klassikaal afmaken en het zelfstandig werken inkorten.

| Opdracht | Inhoud | Basisroute | Verdiepingsroute | Minuten |
| --- | --- | --- | --- | --- |
| 2 | Turtle lezen | in de les | overslaan | 3 |
| 3 | Turtle schrijven | in de les | in de les | 3 |
| 4 | Dezelfde naam, hetzelfde ding? | in de les | in de les | 3 |
| 5 | Puntkomma en `owl:sameAs` | niet | in de les | 4 |
| 6 | Python: triples in een lijst | huiswerk | huiswerk | 15 |

Opdracht 6 is huiswerk; wie vroeg klaar is, begint op papier met 6a (voorspellen). Basis: 3 + 3 + 3 = 9 minuten. Verdieping: 3 + 3 + 4 = 10 minuten. Huiswerk: opdracht 6, ongeveer 15 minuten, computer nodig; wie opdracht 4 of 2 niet af had, maakt die eerst (ongeveer 5 minuten extra). Opdracht 0 tot en met 5 gaan op papier, dus er is geen opstarttijd.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten, slide 18 de vooruitblik.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Schrijf in Turtle: leerling5 zit in klas4a. (doel 1 en 3; antwoord: `ex:leerling5 ex:zitInKlas ex:klas4a .`)
2. Twee bronnen noemen allebei een stad Zwolle. Hoe weet de computer dat het dezelfde is? (doel 2; antwoord: ze gebruiken hetzelfde adres, `ex:zwolle`)
3. Wat snap je nog niet helemaal?

Goed 1 of 2 niet: begin H3.2 met een wisbordvraag over Turtle lezen. Slide 18 is de vooruitblik: de gegevens staan er nu, hoe stel je er een vraag aan? Dat doet H3.2 met SPARQL.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over; het thema loopt voor havo van H1.1 tot en met H2.4.
- **Vwo basis:** opdracht 2, 3 en 4: een triple lezen, schrijven en de reden voor een adres.
- **Vwo verdieping:** opdracht 3, 4 en 5: de puntkomma als verkorting en `owl:sameAs` als brug tussen twee adressen voor één ding.
- **Sneller klaar:** opdracht 6 (Python). **Meer steun nodig:** opdracht 1 klassikaal, daarna opdracht 2.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Gelijke naam is gelijk ding | Tekent één Sam | Slide 4: de twee Sams, koppel aan `leerling_id` |
| Een waarde is ook een ding met adres | Zet aanhalingstekens weg of zet ze om een adres | Rechthoek tegenover afgeronde knoop |
| Het predicaat is geen ding | Antwoord D bij moment 2 | Ook een predicaat is hergebruikbaar, zoals een kolomnaam |
| De pijl wijst naar het onderwerp | Antwoord A bij moment 4 | Lees van links naar rechts: onderwerp, predicaat, object |
| Hetzelfde adres hoeft niet in beide bronnen | Antwoord A of D bij moment 3 | Slide 9 klik 2 |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- H3.1` vanuit `tooling/projects/informatica`). Slide 4, 7 en 9 hangen aan het kliknummer, dus voor- en achteruit klikken en springen werken.
- [Werkblad](werkblad.md) (één per leerling, met ruimte voor opdracht 0) en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 6 (huiswerk).
- Alle adressen met `http://example.org/` zijn verzonnen. Bron voor `owl:sameAs` (opdracht 5): W3C, OWL 2 Web Ontology Language, 2012. De puntkomma in Turtle: W3C Turtle, 2014. De namespace van `owl:` is `http://www.w3.org/2002/07/owl#`.
