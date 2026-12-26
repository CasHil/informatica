# Lesplan D1.13: Lijsten: veel waarden in één variabele

Vijf cijfers in vijf variabelen: om er één op te zoeken heb je een hele rij keuzes nodig. En bij dertig leerlingen? De klas bedenkt zelf hoe je "het cijfer met dit nummer" zou willen typen, en Python blijkt dat bijna zo te kunnen. Alleen begint een lijst bij 0. De leerlingen vragen elementen op, veranderen ze, voegen er een toe en weten wat er misgaat als het nummer te groot is.

| | |
| --- | --- |
| **Code** | D1.13 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: gegevens bewaren in een lijst), B2 (een eerste datastructuur: de rij met een index), C3 (gegevens representeren in een geschikte datastructuur) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.12 Scope: welke variabelen een functie kan zien |
| **Volgende les** | D1.14 Door een lijst lopen |
| **Voorkennis** | variabelen als vakjes, eerst rechts uitrekenen en dan links bewaren, `x = x + 1` (D1.2); `input()` en `int()` (D1.3); `if`, `elif`, `else` (D1.5, D1.6); `for` met `range()`, en dat `range(5)` de getallen 0 tot en met 4 levert (D1.8); `random.randint` als gegeven regel (D1.9, alleen in opdracht 7); een foutmelding lezen (D1.1). Voor vwo, opdracht 6: een kopie maakt geen draadje tussen vakjes (D1.2) en een functie heeft een eigen kader (D1.12) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een element van een lijst met een index **opvragen** en veranderen (toepassen). Je laat het zien bij moment 1, in opdracht 2 en door in één zin op te schrijven waarom `letters[1]` niet `"a"` is (exit-ticket vraag 1).
2. met `len()` de index van het laatste element **bepalen** en een `IndexError` herstellen (toepassen). Je laat het zien in exit-ticket vraag 2 en in opdracht 5c en 5d.
3. van een reeks opdrachten met `append()` en een toekenning **voorspellen** hoe de lijst er daarna uitziet (toepassen). Je laat het zien door de lijst na elke regel op te schrijven (opdracht 2) en in exit-ticket vraag 3.

De doelen komen op slide 6: de leerlingen bedenken eerst zelf dat ze "een naam plus een nummer" willen, daarna krijgt dat de namen lijst en index.

Woorden in deze les: **lijst**, **element**, **index** (geteld vanaf 0) en **lengte**. Zeg "vakje" voor de plek van een element, zoals sinds D1.2. Zeg op slide 5 tegen de klas dat "het element op plek 2" hetzelfde is als "het element met index 2"; de lessen hierna zeggen index.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `range(5)` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Zet de tweetallen aan het werk, laat de uitvoer voorspellen | Schrijft een rij `if` en `elif`, bedenkt een eigen schrijfwijze |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: de index | 7 | Speelt de computer, denkt hardop | Zegt vanaf klik 3 het element voor |
| 0:16 | Controle | 8 | Wisbordvraag | Schrijft op |
| 0:18 | Uitleg: `len` | 9 | Het laatste element en de `IndexError` | Voorspelt wat `cijfers[5]` doet |
| 0:22 | Controle | 10 | Wisbordvraag | Schrijft op |
| 0:24 | Uitleg: overschrijven | 11 | Een element een nieuwe waarde geven | Zegt welk vakje verandert |
| 0:26 | Uitleg: `append` | 12 | Een lege lijst laten groeien | Voorspelt waar het nieuwe vakje komt |
| 0:29 | Controle | 13 | Wisbordvraag | Schrijft op |
| 0:31 | Begeleide inoefening | 14 | Doet 2a voor, laat dan los | Werkblad opdracht 2: de lijst tekenen |
| 0:37 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7 of 9: 4 minuten, waarin de klas vanaf klik 3 meezegt of voorspelt.

> **Loopt de les uit?** Laat bij slide 3 twee tweetallen hun schrijfwijze alleen zeggen in plaats van opschrijven. Is dat niet genoeg, maak dan bij het zelfstandig werken havo alleen opdracht 3 en vwo alleen opdracht 4; de rest wordt huiswerk. Sla stap 4 (`append`), moment 3 en het exit-ticket nooit over: D1.14 bouwt op alle vier de stappen.

**Wat er uit D1.12 kan liggen.** Alleen als het daar nodig bleek:

- *Veel briefjes met 100 bij vraag 1 van het exit-ticket van D1.12.* Begin vóór slide 2 met dat programma op het bord (`def verander():` met `getal = 100`, daarna `getal = 7`, `verander()`, `print(getal)`). Teken twee kaders en speel de computer; veeg het kader uit als de functie klaar is. Dat kost drie minuten uit het zelfstandig werken: havo doet dan opdracht 4a tot en met 4c en neemt opdracht 3 mee als huiswerk, vwo doet 4a tot en met 4c en begint aan 6.
- *De vwo-instructie van D1.12 (slide 17 daar) is vervallen.* Haal de vwo-groep aan het begin van het zelfstandig werken drie minuten bij het bord en doe de instructie met de dia's van D1.12. Daarna maakt vwo hier alleen opdracht 4a tot en met 4c. Huiswerk vwo wordt dan: opdracht 6a tot en met 6e van D1.12 en van deze les opdracht 5 en 6; opdracht 7 vervalt voor hen. Samen ongeveer 35 minuten.

## Voorkennis activeren

**Slide 2, 3 minuten.** Welke getallen levert `range(5)`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (0 1 2 3 4).
- A (1 2 3 4 5): telt vanaf 1. Onthoud wie dat zijn; zij tellen straks ook de index vanaf 1.
- C: de stop doet mee. D: `range(5)` gelezen als het getal 5.

Vraag daarna mondeling, uit S.2: "Een vakje op het raster van de robot heette bijvoorbeeld C3. Waarom wijst zo'n naam precies één vakje aan?" Een letter en een nummer samen. Zeg: "In D1.8 zei ik: computers tellen vanaf 0, bij lijsten komt dat goed uit. Vandaag zie je waarom."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Je wilt één naam voor alle waarden, en een nummer dat je kunt uitrekenen | De woorden lijst, element en index |
| 1 | 7 | De index telt de stappen vanaf het begin; het eerste element heeft index 0 | Negatieve indexen (vwo, opdracht 5e tot en met 5g), stukken uit een lijst |
| 2 | 9 | `len()` geeft het aantal elementen; het laatste staat op `len - 1`, daarbuiten volgt een `IndexError` | `try` en `except` |
| 3 | 11 | Met `lijst[index] = waarde` overschrijf je een element | Twee namen voor één lijst (vwo, opdracht 6) |
| 4 | 12 | Met `append()` komt er achteraan een element bij; je kunt met een lege lijst beginnen | `insert`, `remove`, `pop`, `sort` |

Niet in deze les: door een lijst lopen (D1.14), lijsten in lijsten (D1.17) en tekst als rij tekens (D1.15). In opdracht 4 doet een `for` met `range` drie keer `append`; dat is de lus van D1.8 en loopt niet over de lijst. Dat kopiëren bij lijsten anders werkt (beloofd in D1.2) en dat een functie de inhoud van een lijst wel kan veranderen (beloofd in D1.12), staat in opdracht 6 voor vwo.

**Slides 3 tot 5, 8 minuten.**

1. Slide 3, 5 minuten: in tweetallen opdracht 1. Vijf cijfers in vijf variabelen: maak het programma af (a), bedenk wat er bij dertig leerlingen bij moet (b) en hoe je "het cijfer met dit nummer" zou willen typen (c). Zeg niets over lijsten. Vragen die helpen: "Wat staat er steeds opnieuw?" "Wat is het enige dat tussen de takken verschilt?"
2. Na drie minuten schrijven twee tweetallen hun schrijfwijze van c op het bord, zoals `cijfer(nummer)` of `cijfer_nummer`. Vraag: "Wat hebben deze ideeën gemeen?" Eén naam, en een nummer erbij.
3. Slide 4, 2 minuten: zo schrijft Python het. Iedereen voorspelt op het wisbordje: "Ik typ 1. Wat komt er op het scherm?" Dit is een voorspelling, geen controle; de meesten schrijven 7. Klik: 5. Vraag "Wat moet ik typen om de 7 te krijgen?" en leg nog niet uit waarom.
4. Slide 5, 1 minuut: één naam, en een nummer dat je kunt uitrekenen. Nu pas de namen: lijst, element, index.

**Verbinding:** op slide 7 koppel je de indexen onder de vakjes aan `range(5)` uit D1.8, en op slide 11 de toekenning `cijfers[0] = cijfers[0] + 1` aan `x = x + 1` uit D1.2.

## Voordoen (hardop denken)

Stel bij elke regel met rechte haken twee vragen hardop: "Hoeveel stappen opzij?" en "Wat zit daar?" Kan een leerling niet zeggen welk vakje bij een index hoort, ga dan terug naar slide 7 en laat die leerling bij de volgende klik de stappen tellen.

**Slide 7, 4 minuten.** Rechts één naam met een rij vakjes, en onder elk vakje de index.

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "Rechte haken: een lijst. Eén naam, `cijfers`, en een rij van vijf vakjes. Onder elk vakje zet ik hoeveel stappen het van het begin af ligt." |
| 2 | 2 | "`cijfers[0]`: nul stappen opzij, ik blijf bij het begin. Daar zit 7. Daarom begint de index bij 0." |
| 3 | 3 | "`cijfers[3]`: drie stappen opzij. Daar zit 6. Let op: dat is het vierde element." |
| 4 | 4 | "Een gewoon vakje `plek`, met 1 erin." |
| 5 | 5 | "Tussen de haken staat een som. Die reken ik eerst uit: 1 plus 1 is 2. Twee stappen opzij: 8. De index mag een variabele of een som zijn. Dat wilden jullie net." |

Vanaf klik 3 zegt de klas het element voor. Wijs na klik 5 de indexen aan: "0, 1, 2, 3, 4. Waar zagen we die getallen net?" Bij `range(5)`.

**Slide 9, 4 minuten.** Dezelfde lijst.

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "Dezelfde lijst: vijf vakjes." |
| 2 | 2 | "`len` is het Engelse length. De computer telt de vakjes: 5." |
| 3 | 3 | "De index van het laatste vakje is niet 5. De indexen lopen van 0 tot en met 4: altijd één minder dan de lengte." |
| 4 | 4 | "Vier stappen opzij: het laatste vakje, met 9. Dit werkt bij elke lijst." |
| 5 | 5 | "`cijfers[5]`: vijf stappen opzij, en daar is geen vakje. Python stopt met `IndexError: list index out of range`. Kijk dan naar twee dingen: hoe lang is de lijst, en welke index vroeg ik?" |

Laat de klas voor klik 5 hardop voorspellen. Wie "9" zegt, telt vanaf 1.

**Slide 11, 2 minuten.**

- Klik 2: "Links van de `=` staat `cijfers[1]`: een vakje, net als een variabele. Daar gaat 6 in; de 5 is weg."
- Klik 3: "Eerst rechts: in vakje 0 zit 7, plus 1 is 8. Dan links: de 8 gaat in vakje 0. Dit is `x = x + 1`, met een vakje van de lijst."
- Klik 4: "`print(cijfers)` zonder index laat de hele lijst zien."

**Slide 12, 3 minuten.** Laat voor klik 2 voorspellen waar het nieuwe vakje komt.

- Klik 1: "Twee rechte haken met niets ertussen: een lege lijst. De naam bestaat, vakjes zijn er nog niet."
- Klik 2: "`scores.append(12)`. Lees het als een zin: scores, zet 12 achteraan. Er komt een vakje bij."
- Klik 3: "Waar komt de 30? Achteraan, met index 1."
- Klik 5: "De lengte is meegegroeid: 2."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje. De voorspelling op slide 4 telt niet mee.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | `dieren = ["kat", "hond", "vis", "muis"]`: wat print `dieren[2]`? | B (vis) | 1 | Vier leerlingen voor de klas als lijst: "Hoeveel stappen vanaf het begin?" |
| 1b | 8 | `cijfer1`, `cijfer2` en `cijfer3`: is dat een lijst, ja of nee? | Nee | 1 | Zeg: een lijst is één naam voor een rij, dit zijn drie namen |
| 1c | 8 | Is de hele lijst `[7, 5, 8]` een element van die lijst, ja of nee? | Nee | 1 | Wijs bij `[7, 5, 8]` één element aan: een element is één waarde |
| 2 | 10 | Een lijst heeft 8 elementen. Welke index heeft het laatste? | A (7) | 2 | Slide 9, klik 3 en 4; schrijf de indexen onder een lijst van acht |
| 3 | 13 | `rij = [4, 8]`, dan `append(3)` en `rij[0] = 10` | A ([10, 8, 3]) | 1 en 3 | Teken de lijst op het bord en werk die regel voor regel bij |
| 4 | 14 | Werkblad 2c: de lijst die geprint wordt | [6, 2, 3, 3] | 1, 2 en 3 | 2c samen op het bord |

Wat een fout antwoord betekent:

- Moment 1, A (hond): telt vanaf 1. Dit moet deze vraag vangen. D: de 2 gelezen als een aantal.
- Moment 1b, ja: de leerling ziet de nummers in de namen als een lijst. Moment 1c, ja: de leerling haalt de lijst en een element door elkaar.
- Moment 2, B (8): de lengte gebruikt als laatste index. C (9): één erbij in plaats van eraf.
- Moment 3, B ([4, 8, 3]): de toekenning overgeslagen. C: een toekenning voegt volgens de leerling een vakje toe. D: `append` zet het element vooraan.
- Moment 4, `[6, 2, 3, 4]`: het vakje van `append` al meegeteld; de lengte wordt eerst bepaald. `[1, 2, 3, 3]`: regel 3 overgeslagen. `[4, 2, 3, 3]`: bij `rij[2]` het element met index 1 gepakt.

**Slide 14, 6 minuten: werkblad opdracht 2.** De leerlingen schrijven na elke regel op hoe de lijst eruitziet.

1. 2a teken jij op het bord, met de indexen eronder; de klas zegt voor.
2. 2b in tweetallen. Zeg bij de bespreking dat Python tekst in een lijst met enkele aanhalingstekens laat zien.
3. 2c alleen. Daarna de geprinte lijst op het wisbordje (moment 4).

## Zelfstandig werken

**Slide 15, 9 minuten.** Begin pas als moment 4 goed ging. Anders doe je 2c samen op het bord, maakt iedereen opdracht 3 en wordt opdracht 4 huiswerk.

De slide geeft de route: havo maakt opdracht 3 en 4, vwo opdracht 4 en 6. De eerste twee minuten werkt iedereen alleen. Wie klaar is, begint aan opdracht 7. Opdracht 3 is op papier, opdracht 4 op de computer, opdracht 6 eerst op papier en dan op de computer.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | Het cijfer met dat nummer | samen | samen |
| 2 | vastzetting | De lijst na elke regel tekenen | samen | samen |
| 3 | vastzetting | Voorspellen: index, `len`, de laatste, een `IndexError` | in de les | overslaan |
| 4a tot c | vastzetting | Een boodschappenlijst met `append` in een lus; het eerste en laatste element | in de les | in de les |
| 4d | verdieping | De gebruiker kiest zelf het aantal | huiswerk als het niet af is | huiswerk als het niet af is |
| 5a tot d | verdieping | Nummer 1 is index 0: de fout herstellen en een onmogelijk nummer afvangen | huiswerk | huiswerk |
| 5e tot g | verdieping | Waarom nummer 0 geen fout geeft | overslaan | huiswerk |
| 6a tot f | verdieping | Twee namen, één lijst | overslaan | in de les |
| 6g en h | verdieping | Een functie verandert een lijst | overslaan | huiswerk |
| 7a tot g | synthese | Turven met een lijst: zestig worpen | huiswerk | huiswerk |
| 7h en i | verdieping | Een dobbelsteen met acht kanten | overslaan | huiswerk |

Huiswerk havo: opdracht 5a tot en met 5d en 7a tot en met 7g, ongeveer 25 minuten op de computer. Huiswerk vwo: opdracht 5, 6g, 6h en 7, ongeveer 30 minuten. Wat van de eigen route niet af is, komt erbij.

Wie bij moment 3 of 4 fout had, begint met jou aan opdracht 3. Loop daarna eerst langs wie twijfelde. Veel gezien bij opdracht 4:

- `boodschappen = []` in de lus, zodat alleen het laatste element overblijft. Vraag: "Hoe vaak maak je een lege lijst?"
- `boodschappen[3]` voor het laatste element. Vraag: "Hoe lang is de lijst, en welke index vraag je?"

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. `letters = ["a", "b", "c"]`. Wat is `letters[1]`? Waarom niet "a"? (doel 1, antwoord b)
2. Een lijst heeft 12 elementen. Welke index heeft het laatste? Wat gebeurt er bij index 12? (doel 2, antwoord 11 en een `IndexError`)
3. Wat print `rij = [2, 4]`, `rij.append(6)`, `rij[1] = 5`, `print(rij)`? (doel 3, antwoord `[2, 5, 6]`)
4. Wat snap je nog niet?

Na de les: vraag 1 b … %, a … %. Vraag 2 11 … %, 12 … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 1 of 2 goed, doe dan bij de ophaalvraag van D1.14 één extra voorbeeld met `len` en de laatste index.

**Slide 17.** Vooruitblik: je kunt nu één element pakken. Hoe tel je ze allemaal op?

## Differentiatie havo/vwo

- **Havo:** een lijst maken, lezen, veranderen en laten groeien, en de `IndexError` herkennen (opdracht 3 en 4).
- **Vwo:** slaat opdracht 3 over en onderzoekt in opdracht 6 wat er gebeurt als twee namen naar dezelfde lijst wijzen, met in 6g en 6h de link naar D1.12: een functie kan de inhoud van een lijst die ze meekrijgt wel veranderen. Thuis ook 5e tot en met 5g (waarom geeft nummer 0 geen fout?) en 7h en 7i.
- **Sneller klaar:** opdracht 7, turven met een lijst.
- **Meer steun nodig:** schrijf bij opdracht 3 eerst de indexen boven de lijst, zoals in het kader bij opdracht 2. Teken bij opdracht 4 de lijst na elke ronde op papier.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een rij waarden onder één naam | lijst | Eén naam voor een rij waarden | `cijfers = [7, 5, 8]` | `cijfer1`, `cijfer2`, `cijfer3` |
| Eén waarde in de lijst | element | Eén waarde in de lijst | de 8 in `[7, 5, 8]` | de hele lijst |
| Het nummer van de plek | index | Het aantal stappen vanaf het begin, te beginnen bij 0 | index 2 in `[7, 5, 8]` | het element zelf |
| Het aantal elementen | lengte | Het aantal elementen, uit te rekenen met `len()` | `len([7, 5, 8])` is 3 | de laatste index |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het eerste element heeft index 1 | Voorspelt 7 op slide 4; A bij moment 1 | Laat slide 4 eerst voorspellen | Slide 7, klik 2: het eerste element is nul stappen ver | [Mazumder (2024)](https://ninercommons.charlotte.edu/record/2718), tabel 8.1 (MI4) |
| De laatste index is gelijk aan de lengte | B bij moment 2; `boodschappen[3]` bij opdracht 4 | Laat bij slide 9 voorspellen wat `cijfers[5]` doet | Slide 9, klik 3 tot en met 5 | [Alzahrani en Vahid (2021)](https://peer.asee.org/36814.pdf), tabel 9, 'Referencing data out of bounds' en tabel 8, 'Off by 1'; [Mazumder (2024)](https://ninercommons.charlotte.edu/record/2718), tabel 8.1 (MI5) |
| De index en het element zijn hetzelfde | D bij moment 2; "het cijfer 3" voor `cijfers[3]` | Stel bij elke regel de twee vragen | Steeds die twee vragen | [Mazumder (2024)](https://ninercommons.charlotte.edu/record/2718), tabel 8.1 (MI7) |
| Een toekenning aan `lijst[i]` voegt een vakje toe | C bij moment 3; `scores[0] = 12` op een lege lijst | Slide 11: het vakje bestaat al | Een vakje erbij kan alleen met `append` | [Alzahrani en Vahid (2021)](https://peer.asee.org/36814.pdf), tabel 9, 'Indexing into empty' |
| `q = p` maakt een tweede lijst | Verrast bij opdracht 6a | Laat 6a eerst voorspellen | Opdracht 6c: twee naamkaartjes aan één rij vakjes | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 66 en 67; [Kohn (2017)](https://doi.org/10.3929/ethz-a-010871088), §5.2.1; [Mazumder (2024)](https://ninercommons.charlotte.edu/record/2718), tabel 8.1 (MA3) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 4 tot en met 7. Opdracht 1, 2 en 3 zijn op papier.
- `IndexError: list index out of range` (slide 9) is in elke versie van Python 3 gelijk. Vanaf Python 3.11 staat er boven de melding een regel met `~` en `^` onder de code; de slide toont alleen de laatste regel. Een toekenning buiten de lijst geeft `IndexError: list assignment index out of range` (als iemand het vraagt bij slide 12).
- Slide 7, 9, 11 en 12 zijn animaties. Je kunt erin terugklikken of naar een slide springen: het beeld blijft hetzelfde.
- Alleen als het uit D1.12 doorschuift: de dia's van D1.12, klaargezet op slide 17.
