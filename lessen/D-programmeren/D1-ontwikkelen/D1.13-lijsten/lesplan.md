# Lesplan D1.13: Lijsten, veel waarden onder één naam

| | |
| --- | --- |
| **Code** | D1.13 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: gegevens bewaren in een lijst), B2 (een eerste datastructuur: de rij met een index), C3 (gegevens representeren in een geschikte datastructuur) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.12 Wat een functie wel en niet kan zien (scope) |
| **Volgende les** | D1.14 Door een lijst lopen |
| **Voorkennis** | variabelen als vakjes, eerst rechts uitrekenen en dan links bewaren, `x = x + 1` (D1.2); `input()` en `int()` (D1.3); `if`, `elif`, `else` (D1.5, D1.6); `for` met `range()`, en dat `range(5)` de getallen 0 tot en met 4 levert (D1.8); `random.randint` als gegeven regel (D1.9, alleen in opdracht 6); een foutmelding lezen (D1.1). Voor vwo, opdracht 5: een kopie maakt geen draadje tussen vakjes (D1.2) en een functie heeft een eigen kader (D1.12) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een element van een lijst met een index **opvragen** en veranderen (toepassen). Je laat het zien door de uitvoer te voorspellen bij moment 1 en in opdracht 1, en in één zin op te schrijven waarom `letters[1]` niet `"a"` is (exit-ticket vraag 1);
2. met `len()` de index van het laatste element **bepalen** en een `IndexError` herstellen (toepassen). Je laat het zien door de laatste index van een lijst van 12 elementen te noemen en te zeggen wat index 12 doet (exit-ticket vraag 2), en door opdracht 4b en 4c te maken;
3. van een reeks opdrachten met `append()` en een toekenning **voorspellen** hoe de lijst er daarna uitziet (toepassen). Je laat het zien door de lijst na elke regel op te schrijven (opdracht 1) en de lijst van exit-ticket vraag 3.

Waarom dit ertoe doet: bijna alle gegevens komen in rijen. De cijfers van een klas, de berichten in een chat, de nummers in een afspeellijst. Met dertig losse variabelen kun je niet zeggen "pak het cijfer met dit nummer". Met een lijst wel: één naam, en een nummer dat je kunt uitrekenen. Alle lessen over algoritmen (zoeken, sorteren) werken daarna op lijsten.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen bedenken eerst zelf dat ze "een naam plus een nummer" willen. Daarna krijgt dat de namen lijst en index. De slide toont per doel het werkwoord en het criterium.

Woorden in deze les: **lijst** (de rij), **element** (één waarde in de lijst), **index** (het nummer van de plek, geteld vanaf 0), **lengte** (het aantal elementen). Ik zeg "vakje" voor de plek waar een element in zit, zoals bij variabelen sinds D1.2. "Plek" en "index" gebruik ik door elkaar en dat zeg ik op slide 5 ook tegen de klas: "het element op plek 2" is hetzelfde als "het element met index 2". De lessen hierna (D1.14 tot en met D1.18) zeggen "index", B1.3 zegt meestal "plek"; de foutmelding van Python zegt index.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over `range(5)`, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Zet tweetallen aan het werk, laat de uitvoer voorspellen, vraagt wat er vreemd is | Schrijft een rij `if` en `elif`, bedenkt een eigen schrijfwijze, voorspelt |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en voordoen | 7 | Speelt de computer, denkt hardop bij de index | Zegt vanaf klik 3 het element voor |
| 0:16 | Controle 1 | 8 | Wisbordvraag | Schrijft, steekt op |
| 0:18 | Uitleg stap 2 | 9 | `len`, het laatste element, de `IndexError` | Voorspelt wat `cijfers[5]` doet |
| 0:22 | Controle 2 | 10 | Wisbordvraag | Schrijft, steekt op |
| 0:24 | Uitleg stap 3 | 11 | Een element overschrijven | Zegt welk vakje verandert |
| 0:26 | Uitleg stap 4 | 12 | Een lege lijst laten groeien met `append` | Voorspelt waar het nieuwe vakje komt |
| 0:29 | Controle 3 | 13 | Wisbordvraag | Schrijft, steekt op |
| 0:31 | Begeleide inoefening en controle 4 | 14 | 1a op het bord, daarna loslaten | Werkblad opdracht 1: de lijst tekenen |
| 0:37 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, deels op de computer |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 8 + 1 + 4 + 2 + 4 + 2 + 2 + 3 + 2 + 6 + 9 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 7 of slide 9: 4 minuten, waarin de klas vanaf klik 3 meezegt of voorspelt.

Loopt de les uit: eerst vervalt het opschrijven van de eigen schrijfwijzen op het bord bij slide 3 (ik laat twee tweetallen hun idee alleen zeggen, dat scheelt een minuut). Is dat niet genoeg, dan kort ik het zelfstandig werken in: havo doet alleen opdracht 2, vwo alleen opdracht 3, en de rest van de eigen route wordt huiswerk. Stap 4 (`append`), controle 3 en het exit-ticket sla ik nooit over: D1.14 bouwt op alle vier de stappen.

**Wat er uit D1.12 kan liggen.** D1.12 schuift in twee gevallen iets door naar deze les. Beide zijn voorwaardelijk; in een gewone les gebeurt er niets.

- *Veel briefjes met 100 bij vraag 1 van het exit-ticket van D1.12.* Dan begin ik, vóór slide 2, met dat programma op het bord (`def verander():` met `getal = 100`, daarna `getal = 7`, `verander()`, `print(getal)`). Ik teken twee kaders en speel de computer: "Regel 4: een vakje `getal` bij het hoofdprogramma, met 7. Regel 5: een aanroep, dus een nieuw kader. Regel 2: een toekenning in de functie. Waar komt dit vakje? In het kader. Nu zijn er twee vakjes `getal`. De functie is klaar: ik veeg het kader uit. Regel 6: welk vakje `getal` is er nog? Dat met 7." Dat kost drie minuten. Die haal ik uit het zelfstandig werken (zes minuten in plaats van negen): havo doet dan alleen opdracht 3a en 3b en neemt opdracht 2 mee als huiswerk (vijf minuten erbij), vwo doet opdracht 3a en 3b en begint aan 5.
- *De vwo-instructie van D1.12 (slide 17 daar) is vervallen.* Dan komt de vwo-groep aan het begin van het zelfstandig werken drie minuten bij het bord. Ik open het deck van D1.12 op slide 17 en doe de instructie uit dat lesplan. Daarna maakt vwo in deze les alleen opdracht 3a en 3b. Het huiswerk voor vwo wordt dan: opdracht 5 van D1.12 (a tot en met c) en van deze les opdracht 4 en 5; opdracht 6 vervalt voor hen. Samen ongeveer 35 minuten.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.8: welke getallen levert `range(5)`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (0 1 2 3 4). `range` begint bij 0 en de stop doet niet mee.
- Wie A (1 2 3 4 5) kiest, telt vanaf 1. Die leerling gaat straks ook de index vanaf 1 tellen; ik onthoud wie het zijn.
- Wie C kiest, laat de stop meedoen. Wie D kiest, ziet `range(5)` als het getal 5.

Tweede vraag, mondeling, uit S.2: "Een vakje op het raster van de robot heette bijvoorbeeld C3. Waarom wijst zo'n naam precies één vakje aan?" Een letter en een nummer samen: de letter zegt welke kolom, het nummer welke rij. Wie "gewoon omdat het zo heet" zegt, vraag ik wat er gebeurt als twee vakjes dezelfde naam hadden. Dat is het idee van vandaag: een naam plus een nummer.

Ik haal dit op omdat de indexen van een lijst met vijf elementen precies deze vijf getallen zijn. In D1.8 heb ik gezegd: "Computers tellen vanaf 0. Bij lijsten komt dat heel goed uit." Mijn brugzin: "Vandaag zie je waarom." Na slide 7 wijs ik terug: onder de vakjes staat 0 1 2 3 4.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Je wilt één naam voor alle waarden, en een nummer dat je kunt uitrekenen (zelf ontdekt) | Nog geen woorden "lijst", "element" of "index" |
| 1 | 7 | De index telt de stappen vanaf het begin van de lijst; het eerste element heeft daarom index 0 | Geen negatieve indexen (extra, opdracht 7), geen stukken uit een lijst |
| 2 | 9 | `len()` geeft het aantal elementen; het laatste staat op `len - 1`, daarbuiten krijg je een `IndexError` | Geen `try` en `except` |
| 3 | 11 | Een element is een vakje: met `lijst[index] = waarde` overschrijf je het | Geen twee namen voor dezelfde lijst (vwo, opdracht 5) |
| 4 | 12 | Met `append()` komt er achteraan een element bij; je kunt beginnen met een lege lijst | Geen `insert`, `remove`, `pop` of `sort` |

**Verbinding:** op slide 7 koppel ik de indexen onder de vakjes aan `range(5)` uit D1.8 (dezelfde getallen 0 tot en met 4), en op slide 11 de toekenning `cijfers[0] = cijfers[0] + 1` aan `x = x + 1` uit D1.2.

Bewust niet in deze les: door een lijst lopen met een lus (D1.14). In opdracht 3 staat wel een `for` met `range` die drie keer `append` doet; dat is de lus van D1.8 en loopt niet over de lijst. Ook niet: lijsten in lijsten (D1.17) en tekst als rij tekens (D1.15).

D1.2 belooft dat deze les laat zien dat kopiëren bij lijsten anders werkt, en D1.12 dat een functie de inhoud van een lijst wel kan veranderen. Dat staat in opdracht 5, voor vwo in de les en voor havo als extra. Het is geen klassikale stap: het is een vijfde idee, en havo heeft het de komende lessen niet nodig, want hun functies lezen een lijst alleen en geven een waarde terug. Loopt een havoleerling er toch tegenaan, dan verwijs ik naar het blok onder opdracht 5.

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3 (5 minuten). Werkblad, opdracht Ontdekken, in tweetallen. Vijf cijfers in vijf variabelen, en een regel die een nummer vraagt. Opdracht a: maak het programma af met wat je kent. Dat wordt een rij `if` en `elif`. Opdracht b: wat moet erbij als de klas dertig leerlingen heeft? Opdracht c: bedenk zelf hoe je "het cijfer met dit nummer" zou willen typen.
2. Ik loop rond en zeg niets over lijsten. Vragen die helpen: "Wat staat er steeds opnieuw?" "Wat is het enige dat tussen de takken verschilt?" (het nummer achter de naam). Wie bij a alle vijf de takken uitschrijft, zeg ik: twee is genoeg, zet puntjes.
3. Na drie minuten schrijven twee tweetallen hun schrijfwijze van c op het bord. Ik verwacht dingen als `cijfer(nummer)`, `cijfer + nummer`, `cijfer_nummer` en "cijfer nummer". Ik vraag: "Wat hebben deze ideeën gemeen?" Eén naam, en een nummer erbij.
4. Slide 4 (2 minuten). Zo schrijft Python het: drie regels, ook bij dertig cijfers. Iedereen voorspelt op het wisbordje: "Ik typ 1. Wat komt er op het scherm?" Dit is een voorspelling, geen controlemoment. Ik verwacht vooral 7. Klik: 5. De klas let op welk element bij nummer 1 hoort; een leerling zegt wat opvalt. Ik laat de klas zeggen wat er vreemd is en vraag: "Wat moet ik typen om de 7 te krijgen?" Ik leg nog niet uit waarom.
5. Slide 5 (1 minuut). De zin van de klas: één naam, en een nummer dat je kunt uitrekenen. Nu pas de namen: lijst, element, index.

## Voordoen (hardop denken)

Bij alle code in deze les loop ik de code regel voor regel na en zeg ik de waarden hardop: hoeveel stappen opzij, en wat daar zit. Haakt een leerling af (hij kan niet zeggen welk vakje bij een index hoort), dan ga ik terug naar de indexen onder de vakjes op slide 7 en laat ik hem bij de volgende klik de stappen tellen.

**Slide 7, 4 minuten.** Rechts staat het geheugen: één naam met een rij vakjes, en onder elk vakje de index. Ik speel de computer, één klik per denkstap. Bij elke regel met rechte haken stel ik dezelfde twee vragen hardop: "Hoeveel stappen opzij?" en "Wat zit daar?"

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "Rechte haken: dit wordt een lijst. Eén naam, `cijfers`, en daarachter een rij van vijf vakjes. De naam wijst naar het begin van de rij. Onder elk vakje zet ik hoeveel stappen het van het begin af ligt." |
| 2 | 2 | "`cijfers[0]`. Hoeveel stappen opzij? Nul. Ik blijf bij het begin staan. Wat zit daar? 7. Daarom begint de index bij 0: het eerste element is nul stappen ver." |
| 3 | 3 | "`cijfers[3]`. Hoeveel stappen opzij? Drie. Eén, twee, drie. Wat zit daar? 6. Let op: dat is het vierde element." |
| 4 | 4 | "Een gewoon vakje `plek`, met 1 erin." |
| 5 | 5 | "Tussen de haken staat een som. Die reken ik eerst uit, zoals altijd: in `plek` zit 1, plus 1 is 2. Twee stappen opzij: 8. De index mag dus een variabele of een som zijn. Dat is wat jullie net wilden." |

De klas let op het aantal stappen en welk vakje daarbij hoort. Vanaf klik 3 zegt de klas het element voor ik klik, en een leerling verklaart waarom `cijfers[0]` het eerste element is. Na klik 5 wijs ik de indexen aan: "0, 1, 2, 3, 4. Waar zagen we die vijf getallen net?" Bij `range(5)`.

**Slide 9, 4 minuten.** Dezelfde lijst.

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "Dezelfde lijst: vijf vakjes." |
| 2 | 2 | "`len` is het Engelse length, lengte. De computer telt de vakjes: 5." |
| 3 | 3 | "Wat is de index van het laatste vakje? Niet 5. De indexen beginnen bij 0, dus ze lopen tot en met 4. Altijd één minder dan de lengte." |
| 4 | 4 | "Vier stappen opzij: het laatste vakje, met 9. Dit werkt bij elke lijst, hoe lang hij ook is." |
| 5 | 5 | "Nu `cijfers[5]`. Vijf stappen opzij: daar is geen vakje. Python stopt en zegt `IndexError: list index out of range`. De index ligt buiten de lijst. Bij deze fout kijk ik naar twee dingen: hoe lang is de lijst, en welke index vroeg ik?" |

Voor klik 5 laat ik de klas hardop voorspellen. De klas let op de stippellijn: dat vakje bestaat niet, en een leerling verklaart waarom Python stopt. Wie "9" zegt, telt vanaf 1.

**Slide 11, 2 minuten.**

- Klik 2: "Links van de `=` staat `cijfers[1]`. Dat is een vakje, net als een variabele. Eén stap opzij, en daar gaat 6 in. De 5 is weg."
- Klik 3: "Eerst rechts. In vakje 0 zit 7, plus 1 is 8. Dan links: de 8 gaat in vakje 0. Dit is `x = x + 1` uit D1.2, met een vakje van de lijst."
- Klik 4: "`print(cijfers)` zonder index laat de hele lijst zien."

**Slide 12, 3 minuten.**

- Voor klik 2 voorspelt de klas waar het nieuwe vakje komt, en een leerling verklaart waarom daar.
- Klik 1: "Twee rechte haken met niets ertussen: een lege lijst. De naam bestaat, vakjes zijn er nog niet. De lengte is 0."
- Klik 2: "`scores.append(12)`. Ik lees het als een zin: scores, zet 12 achteraan. Eerst de lijst, dan een punt, dan wat de lijst moet doen. Er komt een vakje bij."
- Klik 3: "Nog een keer. Waar komt de 30? Achteraan. Welke index krijgt hij? 1."
- Klik 5: "De lengte is meegegroeid: 2."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje; een tweede leerling herhaalt een goed antwoord in eigen woorden. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken. De voorspelling op slide 4 telt niet mee: die komt vóór de uitleg.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | `dieren = ["kat", "hond", "vis", "muis"]`: wat print `dieren[2]`? | B (vis) | 1 | Vier leerlingen voor de klas als lijst; ik wijs er een aan: "Hoeveel stappen vanaf het begin?" |
| 2 | 10 | Een lijst heeft 8 elementen. Welke index heeft het laatste? | A (7) | 2 | Terug naar slide 9, klik 3 en 4; de indexen onder een lijst van acht op het bord schrijven |
| 3 | 13 | `rij = [4, 8]`, dan `append(3)` en `rij[0] = 10`: hoe ziet de lijst eruit? | A ([10, 8, 3]) | 1, 3 | De lijst op het bord tekenen en regel voor regel bijwerken; een leerling zegt voor |
| 4 | 14 | Werkblad 1c: de lijst die geprint wordt | [6, 2, 3, 3] | 1, 2, 3 | 1c samen op het bord, zelfstandig werken inkorten |

**Begeleide inoefening (slide 14, 6 minuten), werkblad opdracht 1.** De leerlingen schrijven na elke regel op hoe de lijst eruitziet.

- 1a: ik teken de lijst op het bord en werk hem per regel bij, de klas zegt voor (ik doe, jullie helpen). Ik teken de indexen er steeds onder.
- 1b: in tweetallen (wij doen). Een lijst met namen. Bij het nabespreken zeg ik erbij dat Python tekst in een lijst met enkele aanhalingstekens laat zien.
- 1c: alleen (jij doet). Daarna op het wisbordje de lijst die geprint wordt.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (hond): de leerling telt vanaf 1. Dit is de fout die deze vraag moet vangen.
- Moment 1, antwoord C (muis): de leerling telt vanaf 1 en schuift daarna nog op, of gokt het einde. Antwoord D: de 2 wordt gelezen als een aantal ("de eerste twee").
- Moment 2, antwoord B (8): de lengte wordt gebruikt als laatste index. Dat geeft de `IndexError` van slide 9. Antwoord C (9): één erbij in plaats van eraf. Antwoord D: index en element door elkaar.
- Moment 3, antwoord B ([4, 8, 3]): de toekenning aan `rij[0]` is overgeslagen. Antwoord C: de leerling denkt dat een toekenning een vakje toevoegt. Antwoord D: `append` zet het element vooraan.
- Moment 4, `[6, 2, 3, 4]`: de leerling telt het vakje dat `append` nog moet maken al mee; de lengte wordt eerst bepaald, daarna komt het vakje erbij. `[1, 2, 3, 3]`: de regel `rij[0] = ...` is overgeslagen. `[4, 2, 3, 3]`: bij `rij[2]` is het element met index 1 gepakt.

## Zelfstandig werken

**Slide 15, 9 minuten.** Begin pas als moment 4 goed ging. Anders doe ik 1c samen op het bord en maakt iedereen daarna opdracht 2; opdracht 3 wordt dan huiswerk.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 3 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Acht keer voorspellen: index, `len`, de laatste, een `IndexError`. Op papier | in de les | overslaan |
| 3 a en b | vastzetting | Een boodschappenlijst opbouwen met `append` in een lus; het eerste en laatste element printen | in de les | in de les |
| 3c | verdieping | De gebruiker kiest zelf het aantal | huiswerk als het niet af is | huiswerk als het niet af is |
| 4 a tot c | verdieping | Nummer 1 is index 0: de fout vinden en herstellen, en een onmogelijk nummer afvangen | huiswerk | huiswerk |
| 4d | verdieping | Uitzoeken waarom nummer 0 geen fout geeft | overslaan | huiswerk |
| 5 a tot d | verdieping | Twee namen, één lijst | extra | in de les |
| 5e | verdieping | Een functie verandert een lijst | extra | huiswerk |
| 6 a tot d | synthese | Turven met een lijst: zestig worpen met een dobbelsteen | huiswerk | huiswerk |
| 6e | verdieping | Een dobbelsteen met acht kanten | overslaan | huiswerk |
| 7 | synthese | Twee elementen wisselen, negatieve indexen | extra | extra |

Wat de leerling in negen minuten doet: havo acht korte voorspellingen op papier (4 minuten) en opdracht 3a en 3b op de computer: vijf regels overtypen, uitvoeren, twee regels erbij (5 minuten). Vwo: opdracht 3a en 3b (4 minuten) en opdracht 5a tot en met 5d: twee voorspellingen, uitvoeren, een tekening en één proef (5 minuten).

Huiswerk havo: opdracht 4a tot en met 4c en opdracht 6a tot en met 6d, ongeveer 25 minuten (op de computer). Huiswerk vwo: opdracht 4 met 4d erbij, 5e en opdracht 6 met 6e erbij, ongeveer 30 minuten. Wat van de eigen route in de les niet af is, komt erbij.

Wie bij moment 3 of 4 fout had, werkt de eerste minuten met mij aan opdracht 2 en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Hoe controleer je dat?", bij 5 "Wat is je volgende stap?". Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie bij opdracht 3: de regel `boodschappen = []` in de lus zetten (dan blijft alleen het laatste element over), en `boodschappen[3]` voor het laatste element. Bij de eerste vraag ik: "Hoe vaak maak je een lege lijst?" Bij de tweede: "Hoe lang is de lijst, en welke index vraag je?"

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. `letters = ["a", "b", "c"]`. Wat is `letters[1]`? Waarom niet "a"? (doel 1; antwoord: b, want de index telt de stappen vanaf het begin en "a" heeft index 0)
2. Een lijst heeft 12 elementen. Welke index heeft het laatste? En wat gebeurt er bij index 12? (doel 2; antwoord: 11, en een `IndexError`)
3. Wat print het programma op de slide? `rij = [2, 4]`, `rij.append(6)`, `rij[1] = 5`, `print(rij)`. (doel 3; antwoord: `[2, 5, 6]`)
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: b … %, a … %, anders … %. Vraag 2: 11 … %, 12 … %, anders … %. Vraag 3: `[2, 5, 6]` … %, anders … %. Is minder dan 80% goed bij vraag 1 of 2, dan doe ik bij de ophaalvraag van D1.14 over `len` en de laatste index één extra voorbeeld op het bord voor ik verder ga.

Slide 17 is de vooruitblik: je kunt nu één element pakken. Hoe tel je ze allemaal op?

## Differentiatie havo/vwo

- **Havo:** een lijst maken, lezen, veranderen en laten groeien, en de `IndexError` herkennen. Opdracht 2 (voorspellen op papier, vastzetting) hoort bij de basis.
- **Vwo:** slaat de voorspelopdracht over en onderzoekt in opdracht 5 (verdieping) wat er gebeurt als twee namen naar dezelfde lijst wijzen, met in 5e de link naar D1.12: een functie kan de inhoud van een lijst die hij meekrijgt wel veranderen. In het huiswerk hoort 4d erbij (waarom geeft nummer 0 het laatste cijfer en geen fout?) en 6e.
- **Sneller klaar (beide):** opdracht 7, twee elementen wisselen met een hulpvakje (de wissel uit D1.2) en negatieve indexen onderzoeken.
- **Meer steun nodig:** bij opdracht 2 eerst de indexen boven de lijst schrijven, zoals in het blok "Dit heb je nodig". Bij opdracht 3 de lijst na elke ronde op papier tekenen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een rij waarden onder één naam | lijst | Eén naam voor een rij waarden | `cijfers = [7, 5, 8]` | `cijfer1`, `cijfer2`, `cijfer3` |
| Eén waarde in de lijst | element | Eén waarde in de lijst | de 8 in `[7, 5, 8]` | de hele lijst |
| Het nummer van de plek | index | Het aantal stappen vanaf het begin, te beginnen bij 0 | index 2 in `[7, 5, 8]` | het element zelf |
| Het aantal elementen | lengte | Het aantal elementen, uit te rekenen met `len()` | `len([7, 5, 8])` is 3 | de laatste index |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het eerste element heeft index 1 | Voorspelt 7 op slide 4; antwoord A bij moment 1 | Bij slide 4 eerst laten voorspellen en dan "stappen vanaf het begin" zeggen | Slide 7, klik 2: de index is het aantal stappen vanaf het begin, en het eerste element is nul stappen ver | Hypothese |
| De laatste index is gelijk aan de lengte | Antwoord B bij moment 2; `boodschappen[3]` bij opdracht 3 | Bij slide 9 vooraf laten voorspellen wat `cijfers[5]` doet | Slide 9, klik 3 tot en met 5: vijf vakjes, laatste index 4, en het vakje met de stippellijn | Hypothese |
| De index en het element zijn hetzelfde | Antwoord D bij moment 2; zegt "het cijfer 3" voor `cijfers[3]` | Bij elke regel twee vragen stellen: "Hoeveel stappen opzij?" en "Wat zit daar?" | Steeds die twee vragen stellen | Hypothese |
| Een toekenning aan `lijst[i]` voegt een vakje toe | Antwoord C bij moment 3; `scores[0] = 12` op een lege lijst | Slide 11 laten zien dat het vakje al bestaat | Slide 11: het vakje bestond al en krijgt een nieuwe waarde. Een vakje erbij kan alleen met `append` | Hypothese |
| `append` geeft een nieuwe lijst terug | Schrijft `rij = rij.append(3)`, daarna is `rij` `None` | `append` als zin uitspreken: "rij, zet 3 achteraan" | De zin van slide 12: de lijst zelf verandert, er komt niets terug | Hypothese |
| `q = p` maakt een tweede lijst | Verrast bij opdracht 5a | Eerst laten voorspellen bij opdracht 5a | Opdracht 5c: twee naamkaartjes aan één rij vakjes | Hypothese |

Deze misconcepties worden getoetst bij moment 1 tot en met 3 en in het exit-ticket (misconceptie 6 alleen bij vwo, opdracht 5).

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.13` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Doel: iedereen antwoordt tegelijk bij elk controlemoment (doel 1 tot en met 3).
- Naamstokjes voor de willekeurige beurt.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3 tot en met 7. De opdracht Ontdekken en opdracht 1 en 2 zijn op papier.
- De foutmelding `IndexError: list index out of range` op slide 9 is in elke versie van Python 3 gelijk. Vanaf Python 3.11 staat er in het venster boven de melding een extra regel met tekens (`~` en `^`) onder het stuk code waar het misging; in 3.10 en ouder ontbreekt die regel. De slide toont alleen de laatste regel. De melding bij een toekenning buiten de lijst (antwoorden, slide 12) is `IndexError: list assignment index out of range`, ook in elke versie. Nagelopen met Python 3.13.
- Slide 7, 9, 11 en 12 gebruiken het gedeelde onderdeel `LijstSpoor` uit `addon/components/` (doel 1, 2 en 3): de code met de regel die nu draait, en een lijst als rij vakjes met de index eronder. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. D1.14 en D1.15 gebruiken hetzelfde onderdeel.
- Alleen als het uit D1.12 doorschuift: het deck van D1.12, klaargezet op slide 17.
