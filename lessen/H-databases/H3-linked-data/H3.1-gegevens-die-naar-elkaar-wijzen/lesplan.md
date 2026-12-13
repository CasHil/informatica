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
| **Voorkennis** | tabel, primaire sleutel en verwijzing (C5.1), een graaf met knopen en kanten (B1.9); de tabellen van H1 |

**De kern van de les.** Twee bronnen weten iets over "Sam", maar is het dezelfde Sam? De klas tekent eerst zelf de feiten van een school en een sportclub en loopt tegen die vraag aan. Daarna leert de klas een feit te schrijven als triple, met een eigen adres per ding, in Turtle.

**Nieuwe woorden.** **Triple**: een feit met drie delen, **onderwerp**, **predicaat** en **object**. **Adres (URI)**: een afgesproken naam die één ding aanwijst, zoals `ex:utrecht`. **Waarde**: een tekst of getal zonder adres, zoals `"Sam"`. **Turtle**: een schrijfwijze met één triple per regel. Zeg "adres" in plaats van URI of URL.

De klas kent de sleutel uit C5.1 en de graaf met knopen en kanten uit B1.9. Opdracht 6 gebruikt alleen lijsten, `if` en `for` (D1).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een feit als triple (onderwerp, predicaat, object) **tekenen** (toepassen). Je laat het zien door vier triples in één tekening te zetten en het aantal knopen te noemen;
2. **uitleggen** waarom een ding een eigen adres krijgt en waarom een naam niet genoeg is om twee bronnen te koppelen (begrijpen). Je laat het zien door in één zin op te schrijven hoe de computer weet dat twee bronnen dezelfde stad bedoelen;
3. een feit als Turtle-regel **schrijven** (toepassen). Je laat het zien door een feit als één regel op te schrijven en een gegeven regel in woorden te zeggen.

Waarom dit ertoe doet: gegevens staan verspreid over losse bronnen, van scholen, gemeenten en winkels. Met een eigen adres per ding kan een computer ze koppelen zonder dat iemand ze eerst in één tabel zet. De doelen komen op slide 7, na de ontdekking.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren en overzicht | 2 en 3 | Ophaalvraag over de sleutel (C5.1), dan het overzicht van de unit | Schrijft een letter op |
| 0:04 | Ontdekken | 4 tot en met 6 | Twee bronnen tekenen, de twee Sams | Tekent in tweetallen, vergelijkt |
| 0:14 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:15 | Uitleg en controle 1 | 8 en 9 | De triple, één klik per feit | Zegt mee, schrijft een letter op |
| 0:21 | Uitleg en controle 2 en 3 | 10 tot en met 12 | Elk ding een eigen adres | Schrijft een letter op |
| 0:27 | Uitleg en controle 4 | 13 en 14 | Turtle: de triples als tekst | Leest regels, schrijft een letter op |
| 0:31 | Begeleide inoefening, controle 5 | 15 en 16 | Opdracht 1: vier triples tekenen | Tekent, telt de knopen |
| 0:35 | Zelfstandig werken | 17 | Loopt rond | Werkblad, eigen route |
| 0:45 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 8: 5 minuten, met daarna een wisbordvraag.

> **Loopt de les uit?** Kort het zelfstandig werken in tot 6 minuten: iedereen maakt opdracht 3 en 4, opdracht 2 en 5 worden huiswerk. Sla de vooruitblik op slide 19 over. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Twee leerlingen heten Sam. Waarom werkt de tabel toch?

- Goed: B (de `leerling_id` is voor elke rij anders).
- A: kent de sleutel niet meer. Ga terug naar de kolom `leerling_id` uit C5.1.
- C of D: raadt.

Vraag daarna: "En als twee scholen allebei een leerling 12 hebben?" Laat het antwoord open: daar gaat de les over. Vraag ook mondeling: "Wat is in een graaf een knoop, en wat een kant?" (B1.9: een punt en een lijn ertussen). Weet de klas het niet meer, dan komt het terug op slide 8.

**Slide 3, 1 minuut.** Het overzicht van de unit: gegevens uit meer bronnen combineren met één vraag. Vandaag de feiten als triples met eigen adressen; in H3.2 stel je er een vraag aan met SPARQL. Verklap de ontdekking niet.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot en met 6 | Een feit is een pijl tussen twee dingen; een naam is niet genoeg om bronnen te koppelen | Woorden, schrijfwijze |
| 1 | 8 | De triple: onderwerp, predicaat, object | Adressen |
| 2 | 10 | Elk ding krijgt een eigen adres; teksten en getallen zijn waarden zonder adres | Echte webadressen |
| 3 | 13 | Turtle: één triple per regel, met `ex:` als afkorting | De puntkomma (verdieping) |

**Slide 4, 3 minuten tekenen, werkblad opdracht 0.** In tweetallen tekenen ze de vier feiten als puntjes en pijlen. Zeg niets over triples.

**Slide 5, 5 minuten.** Laat de tekening zien die de meeste tweetallen maken: één Sam, één Utrecht. Vraag: "Is de Sam van de school de trainer?" Klik 1 laat de twee pijlen bij Sam oplichten. Een leerling legt uit waarom dezelfde naam geen bewijs is. Koppel het aan C5.1: daar maakte de sleutel twee gelijke namen toch verschillend.

**Slide 6, 1 minuut.** "Dezelfde naam is niet hetzelfde ding." Bij Utrecht klopt het gelijkstellen waarschijnlijk, bij Sam is het een gok.

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** Eén klik per feit. Stel bij elke klik dezelfde drie vragen: wat is het onderwerp, wat is het predicaat (het verband), wat is het object?

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Sam woont in Utrecht. Onderwerp: Sam. Predicaat: woont in. Object: Utrecht. Twee knopen en één pijl. Dit is een graaf, zoals in B1.9, maar nu staat er tekst op de pijl." |
| 2 | "Noor woont in Houten. Zelfde vorm, andere knopen." |
| 3 | "Sam is trainer van Rijnoord. Sam is weer onderwerp en heeft nu twee pijlen." |
| 4 | "Rijnoord is object van het vorige feit en onderwerp van dit feit. Een knoop kan beide zijn. Bij Utrecht komen twee pijlen aan, uit twee bronnen." |

**Slide 10, 4 minuten.** Vraag eerst: "Hier staan weer de namen. Wat gaat er mis?" (Sam kan twee mensen zijn.)

1. Klik 1: "Nu krijgt elk ding een eigen adres: de school noemt haar leerling `leerling12`, de club haar trainer `trainer3`. Twee adressen, dus twee knopen. 'Sam' is een waarde: tekst tussen aanhalingstekens, zonder adres."
2. Klik 2: "Utrecht heeft één adres, `ex:utrecht`, en beide bronnen gebruiken het. Daardoor hangen de tekeningen daar aan elkaar."

Zeg erbij: ook een predicaat heeft een adres, net zoals een kolomnaam steeds terugkomt.

**Slide 13, 3 minuten.** Lees regel voor regel en zeg welk deel onderwerp, predicaat en object is. "`ex:` is een afkorting voor het begin van het adres. Dingen beginnen met `ex:`, waarden staan tussen aanhalingstekens, en elke regel eindigt met een punt. Elke regel is één pijl uit de tekening." Haakt iemand af, teken de regel dan eerst als pijl op het bord.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders volgt de actie uit de laatste kolom.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Wat is het predicaat in `leerling12 woontIn utrecht`? | C (woontIn) | 1 | Slide 8, klik 1 en 2; de klas stelt de drie vragen |
| 1b | 9 | Mondeling: is `leerling12 woontIn` een triple, ja of nee? | Nee (er is geen object) | 1 | Slide 8: "Onderwerp, predicaat, object: drie delen" |
| 2 | 11 | Welk deel is een waarde en geen ding? | A ("Sam") | 2 | Slide 10, klik 1: rechthoek tegenover afgeronde knoop |
| 3 | 12 | Twee bronnen bedoelen dezelfde plaats. Wat doen ze? | B (hetzelfde adres gebruiken) | 2 | Slide 10, klik 2: twee pijlen naar `ex:utrecht` |
| 3b | 12 | Mondeling: is de tekst "Utrecht" een adres, ja of nee? En `ex:utrecht`? | Nee, en ja | 2 | Slide 10: tekst tussen aanhalingstekens is een waarde |
| 4 | 14 | Wat zegt `ex:leerling31 ex:woontIn ex:houten .`? | D (leerling31 woont in houten) | 3 | Lees samen `ex:rijnoord ex:ligtIn ex:utrecht .` op het bord |
| 5 | 16 | Hoeveel knopen heeft je tekening van de vier triples? | C (5) | 1 en 3 | Maak opdracht 1 klassikaal af; daarna alleen opdracht 3 en 4 |

Wat een fout antwoord betekent:

- Moment 1b, ja: de leerling ziet een triple als elk stukje met een onderwerp. Moment 3b, ja bij "Utrecht": de leerling ziet geen verschil tussen tekst en adres.
- Moment 1, A of B: noemt het onderwerp of het object. D: ziet de triple nog als één geheel.
- Moment 2, B of C: ziet geen verschil tussen tekst en adres. D: denkt dat een predicaat geen adres heeft.
- Moment 3, A: denkt nog aan de twee Sams. D: denkt dat de computer gokt; bij linked data spreek je juist af.
- Moment 4, A: draait onderwerp en object om; lees van links naar rechts. B of C: leest het predicaat niet mee.
- Moment 5, 6: tekent klas4b twee keer, maar hetzelfde adres is één knoop. 3: laat de waarden weg. 4: mist een knoop.

**Slide 15, 3 minuten, werkblad opdracht 1.**

1. Teken regel 1 op het bord en zeg: "Onderwerp leerling7, predicaat naam, object een waarde: een rechthoek."
2. De tweetallen tekenen regel 2 en 3 (1 minuut).
3. Iedereen tekent regel 4 alleen. Kijk of klas4b één keer getekend is.

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als controle 4 en 5 goed gingen. Alles gaat op papier. Vertel:

- Basis: opdracht 2, 3 en 4. Verdieping: opdracht 3, 4 en 5. Laat leerlingen die controle 4 en 5 vlot goed hadden de verdieping kiezen.
- De eerste twee minuten werkt iedereen alleen. Hulp: eerst je buur, dan de docent.
- Klaar: begin op papier met opdracht 6a.

| Opdracht | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- |
| 2 | Turtle lezen | in de les | niet | 3 |
| 3 | Een Turtle-regel aanpassen en Turtle schrijven | in de les | in de les | 3 |
| 4 | Dezelfde naam, hetzelfde ding? | in de les | in de les | 3 |
| 5 | Puntkomma en `owl:sameAs` | niet | in de les | 4 |
| 6 | Python: zoeken in triples | thuis | thuis | 15 |

**Huiswerk.** Opdracht 6, ongeveer 15 minuten, met computer. Wie opdracht 2 of 4 niet af had, maakt die eerst.

Wie bij controle 4 of 5 fout had, maakt eerst met jou opdracht 2. Vraag tijdens het rondlopen: "Wat is je volgende stap?" of "Hoe controleer je dat?"

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje met naam:

1. Schrijf in Turtle: leerling5 zit in klas4a. (doel 1 en 3; `ex:leerling5 ex:zitInKlas ex:klas4a .`)
2. Twee bronnen noemen allebei een stad Zwolle. Hoe weet de computer dat het dezelfde stad is? (doel 2; ze gebruiken hetzelfde adres, `ex:zwolle`)
3. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, vraag 2 goed … %. Heeft minder dan 80% vraag 1 of 2 goed, begin H3.2 dan met de wisbordvraag over Turtle lezen (slide 2 van H3.2).

**Slide 19, 1 minuut.** Vooruitblik: de gegevens staan er nu, maar hoe stel je er een vraag aan? Dat doe je in H3.2 met SPARQL.

## Differentiatie havo/vwo

- **Havo:** volgt deze les niet; het thema loopt voor havo van H1.1 tot en met H2.4.
- **Vwo basis:** opdracht 2, 3 en 4: een triple lezen en schrijven, en uitleggen waarom een ding een adres krijgt.
- **Vwo verdieping:** opdracht 3, 4 en 5: de puntkomma als verkorting, en `owl:sameAs` om twee adressen voor één ding te koppelen.
- **Sneller klaar:** opdracht 6 (Python).
- **Meer steun nodig:** opdracht 1 klassikaal, daarna opdracht 2.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een feit in drie delen | triple | Een feit met onderwerp, predicaat en object | `ex:leerling7 ex:zitInKlas ex:klas4b .` | Een hele tabelrij |
| De eigen naam van een ding | adres (URI) | Een afgesproken naam die één ding aanwijst | `ex:utrecht` | De tekst "Utrecht" |
| Tekst of getal zonder adres | waarde | Een eindpunt van een pijl dat geen ding is | `"Sam"` | `ex:rijnoord` |

| Misconceptie | Herkennen | Herstellen |
| --- | --- | --- |
| Gelijke naam is gelijk ding | Tekent één Sam | Slide 5: de twee Sams, net als twee rijen met een eigen `leerling_id` |
| Een waarde is ook een ding met een adres | Laat de aanhalingstekens weg, of zet ze om een adres | Rechthoek tegenover afgeronde knoop (slide 10) |
| Een predicaat is geen ding | D bij controle 2 | Ook een predicaat heeft een adres, zoals een kolomnaam steeds terugkomt |
| De pijl wijst naar het onderwerp | A bij controle 4 | Lees van links naar rechts: onderwerp, predicaat, object |
| Bronnen hoeven niet hetzelfde adres te gebruiken | A of D bij controle 3 | Slide 10, klik 2: twee pijlen naar `ex:utrecht` |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Slide 5, 8 en 10 hebben een animatie. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Voor opdracht 6 (huiswerk): een computer met Python.
- De adressen met `http://example.org/` zijn voorbeeldadressen. Bronnen: W3C, OWL 2 Web Ontology Language, 2012 (`owl:sameAs`, met als namespace `http://www.w3.org/2002/07/owl#`), en W3C, Turtle, 2014 (de puntkomma).
