# Lesplan H1.4: Dubbele gegevens voorkomen: normaliseren

| | |
| --- | --- |
| **Code** | H1.4 |
| **Domein** | H Databases, subdomein H1 Informatiemodellering (keuzethema) |
| **Eindtermen** | H1 (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren; deze les: controleren of de tabellen van het model geen gegevens dubbel bewaren), met C5 als voorkennis |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H1.3 Van model naar tabellen |
| **Volgende les** | H1.5 Een database bouwen met SQL |
| **Voorkennis** | tabel, rij, kolom, primaire sleutel en verwijzing (C5.1); gegevens ophalen uit meer tabellen met JOIN (C5.4); het idee van model en tabellen uit H1.1 tot en met H1.3. De les is op papier |

**De kern van de les.** Een lijst die hetzelfde feit op meer plekken bewaart, spreekt zichzelf vroeg of laat tegen. De klas ontdekt eerst zelf drie fouten in de uitleenlijst van de bieb en knipt de lijst in tabellen; daarna krijgt het idee een naam: normaliseren. Het gereedschap is de test "de ... van de ...".

**Nieuwe woorden.** **Redundantie**: hetzelfde feit staat op meer dan één plek. **Normaliseren**: een tabel zo opdelen dat elk feit op één plek staat. **Eén waarde per cel.** **De test "de ... van de ..."**: is een kolom een eigenschap van waar de rij over gaat, of van iets anders? Een "ding" is een entiteit uit H1.1. "Anomalie" noem je alleen. De namen eerste, tweede en derde normaalvorm staan alleen in de vwo-opdracht 6.

**Namen als sleutel.** De lijsten gebruiken namen als sleutel om kort te blijven, terwijl de klas in H1.2 leerde dat een naam geen goede sleutel is. Zeg vooraf (slide 14) dat elke naam hier maar één keer voorkomt en dat je in het echt een nummer kiest; het werkblad zegt het ook. De bieb krijgt op slide 5 (klik 3) nummers: dat zijn de vier tabellen die H1.5 bouwt.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **voorspellen** welke fout dubbele gegevens geven bij wijzigen, toevoegen en verwijderen (begrijpen). Je laat het zien door in een lijst aan te wijzen wat dubbel staat en op te schrijven wat er misgaat;
2. per kolom van een lijst **bepalen** bij welk ding ze hoort, met de test "de ... van de ..." (toepassen). Je laat het zien door bij elke kolom de test hardop te zeggen en de kolom aan te wijzen die niet past;
3. een lijst **normaliseren** (toepassen): één waarde per cel, elk ding in een eigen tabel. Je laat het zien door de tabellen op te schrijven en een rij uit de lijst er weer uit terug te lezen.

De doelen komen op slide 7, na de ontdekking.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de schooldatabase | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot en met 6 | De uitleenlijst: drie fouten, dan knippen | Opdracht 1 in tweetallen |
| 0:12 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: redundantie | 8 en 9 | De drie fouten, controle 1 | Schrijft een letter op |
| 0:16 | Uitleg: één waarde per cel | 10 en 11 | Lijstje in een cel, controle 2 | Schrijft een letter op |
| 0:19 | Uitleg: de test | 12 en 13 | "De ... van de ...", controle 3 | Doet de test, schrijft op |
| 0:23 | Voordoen | 14 | Pizzabestellingen splitsen, hardop | Zegt de test mee |
| 0:28 | Begeleide inoefening | 15 en 16 | Sportclub samen, concertkaartjes alleen | Opdracht 2, controle 4 |
| 0:34 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 14: 5 minuten, en de klas zegt de test mee.

> **Loopt de les uit?** Sla klik 3 op slide 5 over (H1.5 begint met de tabellen met nummers). Doe controle 2 mondeling en kort het zelfstandig werken in tot 8 minuten: iedereen maakt opdracht 3a tot en met 3d. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Sam staat in `leerlingen` en heeft vier cijfers. Sam verhuist: hoeveel rijen pas je aan?

- Goed: C (1). Elk cijfer verwijst met `leerling_id` naar de rij van Sam.
- A (4): de leerling denkt dat de woonplaats bij elk cijfer staat.
- B (14): de leerling denkt aan de grote lijst uit C5.1.
- D (24): de leerling telt alle cijfers.

Vraag daarna mondeling, uit C5.4: "Hoe zet je twee tabellen weer samen in een zoekopdracht?" (met `JOIN ... ON`). Dat heb je straks nodig bij het teruglezen. Zeg dan: "Vorige les eindigde met de vraag hoe je voorkomt dat een feit op twee plekken staat. Vandaag zien jullie zelf wat er misgaat."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot en met 6 | Dubbele gegevens geven fouten; knip de lijst in tabellen over één ding | Namen |
| 1 | 8 | Redundantie geeft drie fouten | Gegevens die met opzet dubbel staan (opdracht 7) |
| 2 | 10 | Eén waarde per cel | Eerste normaalvorm (opdracht 6) |
| 3 | 12 | Een kolom hoort bij het ding dat ze beschrijft | Pijlen (opdracht 6) |

**Slide 3, 5 minuten: werkblad opdracht 1a tot en met 1c, in tweetallen.** De bieb houdt alle uitleningen bij in één lijst. Lees de drie vragen voor en zeg niets over normaliseren. Helpende vragen: "Wat staat hier steeds opnieuw?" en "Wat moet je verzinnen om die regel te schrijven?"

**Slide 4, 2 minuten.** Laat twee tweetallen hun antwoord zeggen, klik dan per vraag:

1. Zes plekken voor de mentor van 4H.
2. Het nieuwe boek: je moet een lid en een datum verzinnen.
3. Rij 4 wissen: het boek en Tim Ouwens zijn weg.

Vraag: "Alle drie komen door hetzelfde. Waardoor?" Een leerling zegt dat verschillende dingen door elkaar staan, en dat gegevens dubbel staan.

**Slide 5, 2 minuten: werkblad opdracht 1d.** De tweetallen zetten letters onder de kolommen die bij hetzelfde ding horen (1 minuut). Klik 1 toont de vier groepen in kleur, klik 2 de vier tabellen. Laat een leerling uitleggen waarom `klas` en `mentor` samen een tabel krijgen. Vraag: "Hoe weet je nu welk lid bij uitlening 4 hoort?" Klik 3: met een nummer, zoals in C5.1.

**Slide 6.** "Elke tabel gaat over één soort ding." Een leerling zegt het in eigen woorden. Zeg dan: "Dit knippen heet normaliseren."

**Slide 8, 1 minuut.** Eén nieuw woord: redundantie. Wijs bij elke fout terug naar opdracht 1a, 1b en 1c. Zeg erbij dat zo'n fout in het boek een anomalie heet.

**Slide 10, 1 minuut.** "Hoe zoek je iedereen die judo doet?" In "tennis, judo" moet je in de tekst zoeken. Zeg: "De eerste regel van normaliseren: één waarde per cel."

**Slide 12, 2 minuten.** Doe de test voor met de uitleenlijst: "Waar gaat één rij over? Over een uitlening. De datum van de uitlening: klinkt goed. De mentor van de uitlening? Klinkt gek, het is de mentor van de klas. Dus een eigen tabel."

## Voordoen (hardop denken)

**Slide 14, 5 minuten.** De pizzeria: `bestellingen(bestel_id, klant, adres, pizza, prijs)`. Zeg vooraf: "Hier komt elke naam maar één keer voor. In het echt kies je een nummer." Eén klik per denkstap, steeds met de zin "de ... van de bestelling".

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Waar gaat één rij over? Over één bestelling. `bestel_id` is voor elke rij anders: dat is de sleutel." |
| 2 | "De klant van de bestelling. Klinkt goed, dus klant blijft." |
| 3 | "Het adres van de bestelling? Nee, het adres van de klant. Noor staat er drie keer met Kerkstraat 4." |
| 4 | "De pizza van de bestelling. Klinkt goed, blijft." |
| 5 | "De prijs van de bestelling? Nee, de prijs van de pizza. Margherita staat er drie keer met 9." |
| 6 | "Drie dingen: bestelling, klant, pizza. Elk een eigen tabel." |
| 7 | "Kan ik bestelling 3 nog teruglezen? Noor, Salami. Adres Kerkstraat 4, prijs 11. Niets kwijt, niets dubbel." |

Vraagt een leerling naar twee klanten met dezelfde naam: "Goed gezien. Dat los je op met een nummer, zoals in H1.5."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders volgt de actie uit de laatste kolom.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Rij 3 wordt gewist. Wat weet je niet meer? | B (dat Wolk bestaat, en van wie) | 1 | Slide 4, klik 3; dan rij 1 wissen op het bord |
| 1b | 9 | Mondeling: in `cijfers` staat `leerling_id = 3` bij vier cijfers. Is dat redundantie, ja of nee? | Nee (een verwijzing, het gegeven over de leerling staat één keer) | 1 | Vraag: "Staat hier een gegeven over de leerling, of alleen zijn nummer?" |
| 2 | 11 | Hoe maak je van "tennis, judo" één waarde per cel? | D (Noor twee rijen) | 3 | Slide 10: "Hoe zoek je iedereen die judo doet?" |
| 3 | 13 | Welke kolom hoort niet bij de reis? | A (land) | 2 | De test hardop bij alle vier de kolommen |
| 4 | 16 | Welke tabellen horen bij de concertkaartjes? | C | 3 | Opdracht 3a en 3b klassikaal |
| 4b | 16 | Mondeling: je haalt de kolom `mentor` uit de uitleenlijst zodat hij niet dubbel staat. Is dat normaliseren, ja of nee? | Nee (je raakt de mentor kwijt; de kolom krijgt een eigen tabel) | 3 | Terug naar slide 6: elke tabel gaat over één soort ding, er gaat niets verloren |

Wat een fout antwoord betekent:

- Moment 1, A: de leerling denkt dat wissen alleen dat kaartje raakt. C: verwart wat dubbel staat (Zee) met wat één keer staat (Wolk). D: telt kaartjes.
- Moment 2, A, B of C: het lijstje blijft in de cel staan. Vraag: "Staan er nu twee waarden in één cel?"
- Moment 3, B of C: de leerling doet de test niet. D: denkt dat de sleutel er niet bij hoort.
- Moment 1b, ja: de leerling denkt dat elke waarde die vaker voorkomt dubbel is. Moment 4b, ja: de leerling ziet weghalen voor splitsen aan.
- Moment 4, A: het adres staat nog bij het kaartje. B: concert en datum hangen aan de bezoeker. D: het kaartje verwijst nergens meer naar. Vraag: "Kun je kaart 3 nog teruglezen?"

**Slide 15, 3 minuten: werkblad opdracht 2a tot en met 2d.** De klas zegt de test, jij klikt. Klik 1: de trainer hoort bij de sport. Klik 2: twee tabellen; lees samen inschrijving 5 terug. Zegt een leerling dat Sam nog twee keer staat: "Klopt, en dat mag. In `inschrijvingen` is Sam een verwijzing, geen feit over Sam."

**Slide 16, 3 minuten: controle 4 en opdracht 2e.** Eén minuut stil nadenken met de test, dan de wisbordjes. Daarna schrijft iedereen de tabellen op.

## Zelfstandig werken

**Slide 17, 11 minuten.** Begin pas als moment 3 en 4 goed gingen. Vertel:

- Havo: opdracht 3 en 4. Vwo: opdracht 3 en 6a tot en met 6c.
- De eerste twee minuten werkt iedereen alleen. Hulp: eerst je buur, dan de docent.
- Klaar: opdracht 5.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 3 | Dierenarts: drie tabellen uit één lijst | in de les | in de les | havo 7, vwo 5 |
| 4 | Zomerkamp: één waarde per cel, dan splitsen | in de les | thuis | 4 |
| 5 | Is deze tabel goed? | thuis | extra | |
| 6a tot en met 6c | Wat bepaalt wat? | niet | in de les | 6 |
| 6d en 6e | Normaalvormen | niet | thuis | |
| 7 | Soms mag het dubbel | thuis | thuis | |

**Huiswerk.** Havo: opdracht 5 en 7, ongeveer 15 minuten. Vwo: opdracht 4, 6d, 6e en 7, ongeveer 25 minuten. Wie opdracht 3 niet af heeft, maakt 3e en 3f thuis.

Wie bij moment 3 of 4 fout had, maakt eerst met jou opdracht 3a tot en met 3c. Vraag bij elke kolom: "Zeg de test hardop." Vraag bij opdracht 3 en 4: "Hoe controleer je dat je niets kwijt bent?"

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje met naam:

1. Noem twee fouten die dubbele gegevens geven. (doel 1)
2. `afspraken(afspraak, patiënt, tandarts, kamer)`: welke kolom hoort er niet in, en waar zet je hem? (doel 2 en 3; `kamer`, in `tandartsen(tandarts, kamer)`)
3. Wat snap je nog niet helemaal?

Na de les: vraag 2 goed … %, `patiënt` weggehaald … %, `kamer` laten staan … %. Is minder dan 80% goed bij vraag 2, begin H1.5 dan met één extra splitsopgave op het bord.

**Slide 19, 1 minuut.** "We hebben nu vier tabellen op papier: `uitleningen`, `leden`, `klassen` en `boeken`. Volgende les bouwen we ze met SQL."

## Differentiatie havo/vwo

- **Havo:** de test en het splitsen (opdracht 3 en 4).
- **Vwo:** opdracht 6: pijlen tussen kolommen en de namen eerste, tweede en derde normaalvorm. Een kolom die van een deel van een sleutel van twee kolommen afhangt (6d) is nieuw.
- **Sneller klaar:** opdracht 5, met 5e: de tabellen van H1.3 controleren.
- **Meer steun nodig:** opdracht 3a tot en met 3c samen, kolom voor kolom met de test.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Redundantie | redundantie | Hetzelfde feit staat op meer dan één plek | De mentor van 4H in zes rijen | `leerling_id` in `cijfers`: een verwijzing |
| Normaliseren | normaliseren | Een tabel zo opdelen dat elk feit op één plek staat | De uitleenlijst in vier tabellen knippen | Een kolom weghalen waardoor gegevens verdwijnen |
| De test | de test "de ... van de ..." | Klinkt "de kolom van de rij" gek, dan hoort de kolom bij een ander ding | "Het adres van de bestelling" | "De datum van de reis" |

| Misconceptie | Herkennen | Herstellen |
| --- | --- | --- |
| Elke waarde die vaker voorkomt is dubbel | Wil `leerling_id` uit `cijfers` halen (opdracht 5a) | "Staat hier een gegeven over de leerling, of alleen zijn nummer?" |
| Een lijstje in een cel is hetzelfde als meer rijen | A, B of C bij moment 2 | "Hoe zoek je iedereen die judo doet?" |
| Alles splitsen is beter | Maakt van elke kolom een tabel | Een kolom die bij de rij hoort ("de datum van de reis") blijft |
| Na het splitsen is informatie weg | "Nu weet je niet welke klant bij welke bestelling hoort" | Lees een rij terug (slide 14, klik 7): de verwijzing houdt het verband vast |
| De sleutel hoort er niet bij | D bij moment 3 | Begin de test altijd met "waar gaat één rij over?" |
| Een naam is een goede sleutel | "Wat als er twee Sams zijn?" | Goed gezien: in het echt een nummer, zoals de bieb op slide 5 (klik 3) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, potloden, briefjes voor het exit-ticket. Er zijn geen computers nodig.
- De namen eerste, tweede en derde normaalvorm (Codd, jaren 70) komen uit de databasetheorie; het examenprogramma zegt alleen "een informatiemodel opstellen". Kijk na welke woorden jouw schoolboek gebruikt.
