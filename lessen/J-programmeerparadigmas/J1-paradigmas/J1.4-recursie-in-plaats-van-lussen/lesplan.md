# Lesplan J1.4: Recursie in plaats van lussen

| | |
| --- | --- |
| **Code** | J1.4 |
| **Domein** | J Programmeerparadigma's (keuzethema), subdomein J1 Alternatief paradigma |
| **Eindtermen** | J1 (van minstens één extra paradigma de kenmerken beschrijven en er programma's in ontwikkelen: in het functionele paradigma herhaal je met een functie die zichzelf aanroept in plaats van met een lus die een vakje verandert) |
| **Niveau** | havo en vwo, met een basisroute en een verdiepingsroute bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | J1.3 Functies als waarde: map, filter, reduce |
| **Volgende les** | J1.5 Objectgeoriënteerd: gegevens en gedrag samen |
| **Voorkennis** | `for` over een lijst met een totaal dat steeds groeit (D1.8, D1.14); lijsten, index en `len` (D1.13); functies met parameter en `return`, en het kader met tijdelijke vakjes dat bij een aanroep ontstaat en verdwijnt (D1.10, D1.11, D1.12); een functie zonder bijwerkingen verandert niets buiten zichzelf (J1.2); toestand, het woord paradigma (J1.1); `reduce` met een stand (J1.3) |

**Aanname.** Uit de lessen zelf (J1.1 tot en met J1.3) reken ik op: het woord paradigma, imperatief en declaratief, en toestand als "wat er op één moment in alle vakjes staat" (J1.1); zuivere functie en bijwerking (J1.2, een functie verandert niets buiten zichzelf); en uit J1.3 dat een functie een waarde is en dat `reduce` van een rij één waarde maakt met een stand die bij elk element verandert. Ik gebruik `map`, `filter`, `reduce` en `lambda` zelf niet. Vwo-leerlingen kennen recursie uit D1.28 (met getallen, `blokjes(n)`); havo-leerlingen hebben D1.26 tot en met D1.28 niet gehad en krijgen recursie hier voor het eerst. Deze les werkt met lijsten, `lijst[1:]` en een ander perspectief (niets verandert), en gaat niet uit van D1.28. Havo kent uit D1.12 het kader van één aanroep, maar niet een stapel kaders van functies die elkaar aanroepen. Dat leg ik in stap 2 uit. `lijst[1:]` is nieuw voor iedereen (D1.15 liet alleen `woord[0:3]` bij tekst zien, als extra) en komt in stap 1. Over de volgende les belooft J1.4 niets: J1.5 begint met een ander idee (objecten).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een recursieve functie op een lijst met de hand **naspelen** (toepassen). Je laat het zien door de kaders te tekenen en de uitkomst op te schrijven;
2. in een recursieve functie het basisgeval en de stap **invullen** en de fout **benoemen** als het basisgeval ontbreekt of de lijst niet kleiner wordt (toepassen). Je laat het zien door de ontbrekende stukken in te vullen en bij een kapotte functie de foutmelding te noemen;
3. een lus met een totaal en de recursieve versie **vergelijken** (analyseren). Je laat het zien door te zeggen welk vakje in de lus verandert, wat in de recursie daarvoor in de plaats komt, en welk deel van de lus het basisgeval wordt. Zelf omzetten oefent het werkblad (opdracht 4).

Waarom dit ertoe doet: in het functionele paradigma verandert niets nadat het is gemaakt (J1.2). Een lus kan dan niet, want een lus leeft van een vakje dat steeds een nieuwe waarde krijgt. Herhalen gaat daar met een functie die zichzelf aanroept. Wie dit snapt, begrijpt waarom talen als Haskell geen `for` of `while` hebben, en kan in J1.7 een probleem op drie manieren oplossen en de manieren vergelijken.

De slide toont per doel het werkwoord en het criterium. De doelen komen op slide 6, na het spel. Dat is een bewuste keuze: de leerlingen vinden eerst zelf dat je een rij kunt optellen zonder iets door te krassen, en dat iemand het antwoord zonder te vragen moet weten.

Vaste woorden in deze les: **recursie** en een **recursieve functie** (een functie die zichzelf aanroept). Het **basisgeval** is de invoer waarbij de functie het antwoord meteen geeft: hier de lege lijst. De **stap** is de aanroep van zichzelf met een kleinere invoer: hier de **rest** van de lijst (`lijst[1:]`). **Kader** en **bladwijzer** gebruik ik zoals in D1.12. De voorbeelden heten overal `som`, `aantal` en `product`.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over de lus met een totaal, wisbordjes, en een mondelinge vraag uit het dagelijks leven | Schrijft een letter, houdt het bordje omhoog, antwoordt |
| 0:04 | Ontdekken | 3, 4, 5 | Laat vier leerlingen de rij spelen met de regel dat niets doorgekrast mag worden, daarna de animatie | Bedenkt in tweetallen wat iedereen zegt, voorspelt de antwoorden |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 | 7 | De rest van een lijst, voorspellen met `lijst[0]` en `lijst[1:]` | Schrijft de uitkomst op en kijkt dan |
| 0:16 | Uitleg stap 2 en voordoen | 8 | Speelt de computer bij `som([3, 1])` | Zegt in welk kader Python is, rekent mee |
| 0:22 | Controle 1 | 9 | Wisbordvraag over het aantal kaders | Schrijft, steekt op |
| 0:24 | Uitleg stap 3 | 10, 11, 12 | Benoemt basisgeval en stap, laat twee kapotte versies zien | Voorspelt de foutmelding |
| 0:27 | Controle 2 | 13 | Wisbordvraag over een stap die niet kleiner wordt | Schrijft, steekt op |
| 0:29 | Uitleg stap 4 | 14 | Zet de lus naast de recursie | Zegt welk onderdeel waar terugkomt |
| 0:32 | Controle 3 | 15 | Wisbordvraag over het basisgeval van `product` | Schrijft, steekt op |
| 0:34 | Begeleide inoefening en controle 4 | 16 | 1a op het bord, 1b in tweetallen, 1c alleen | Werkblad opdracht 1 |
| 0:39 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, bijna alles op papier |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 6 minuten, waarin de klas bij elk kader hardop antwoordt op "In welk kader ben ik?".

Optelling: 4 + 8 + 1 + 3 + 6 + 2 + 3 + 2 + 3 + 2 + 5 + 7 + 4 = 50 minuten.

Loopt de les uit: eerst vervalt de animatie op slide 4 (het spel heeft hetzelfde laten zien; scheelt twee minuten). Daarna vervalt het voorspellen van de foutmeldingen op slide 11 en 12: ik laat ze direct zien en zeg de regel erbij (scheelt een minuut). Is dat niet genoeg, dan kort ik het zelfstandig werken in tot vijf minuten; opdracht 3b en 3d worden dan huiswerk. Stap 2 (slide 8), controle 1 tot en met 3 en het exit-ticket sla ik nooit over.

Huiswerk: basisroute ongeveer 25 minuten (opdracht 2b, 3c en 4a, deels op de computer), verdiepingsroute ongeveer 40 minuten (opdracht 4a, 4b, 5 en 6, op de computer). Wat van de eigen route in de les niet af is, komt erbij.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit D1.8 en D1.14: een lus met een totaal.

```python
totaal = 0
for getal in [3, 1, 4]:
    totaal = totaal + getal
```

Welke waarden staan na elkaar in het vakje `totaal`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (0, 3, 4, 8). Het vakje krijgt eerst 0 en daarna drie keer een nieuwe waarde.
- Wie A (3, 1, 4) kiest, kijkt naar de getallen in de lijst in plaats van naar het vakje `totaal`.
- Wie B (0, 8) kiest, ziet alleen begin en eind en niet wat er onderweg gebeurt.
- Wie D (3, 4, 8) kiest, vergeet de beginwaarde 0.
- Vervolgvraag, mondeling: "Hoe vaak is de inhoud van dat ene vakje veranderd?" Vier keer. Dat veranderen is de toestand uit J1.1, en het is straks het hele punt.
- Tweede ophaalvraag, mondeling, uit het dagelijks leven: "Je legt borden op een stapel. Welk bord pak je als eerste weer weg?" Het laatste dat erop kwam. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Dat heb ik straks nodig bij de kaders die op elkaar liggen. Wie "het onderste" zegt, denkt aan een rij en niet aan een stapel.

Valt de ophaalvraag tegen (minder dan 80% goed), dan speel ik de lus op het bord na met een vakje `totaal` dat ik doorkras. Het doorkrassen is ook de aanloop naar het spel.

Waar deze les op bouwt, uit de lessen zelf:

- D1.8 en D1.14: een lus loopt een lijst af en bouwt een totaal op in een vakje dat steeds verandert.
- D1.12: bij een aanroep krijgt de functie een kader met tijdelijke vakjes, de aanroep krijgt een bladwijzer, en het kader verdwijnt als de functie klaar is. Havo kent één kader tegelijk; vwo heeft op slide 17 van D1.12 een stapel gezien. Beide groepen zien hem hier opnieuw.
- D1.11: de aanroep wordt vervangen door de waarde die terugkomt. Dat gebruik ik bij elke terugkeer.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Je kunt een rij optellen zonder dat iets verandert: elk geeft zijn getal plus het antwoord van de buur; iemand weet het antwoord zonder te vragen (zelf ontdekt) | Nog geen code, geen namen |
| 1 | 7 | `lijst[0]` is het eerste, `lijst[1:]` is de rest, een nieuwe lijst | Geen andere vormen van `[a:b]` |
| 2 | 8, 9 | Een functie mag zichzelf aanroepen: elke aanroep krijgt een eigen kader met een eigen lijst en wacht bij zijn bladwijzer | Nog geen namen voor de twee delen |
| 3 | 10, 11, 12, 13 | Een recursieve functie heeft een basisgeval en een stap die de lijst kleiner maakt; zonder het ene volgt een `IndexError`, zonder het andere een `RecursionError` | Geen recursie met twee aanroepen per stap |
| 4 | 14, 15 | Een lus omzetten: de beginwaarde van de lus wordt het basisgeval, `for` met zijn totaal wordt de stap; in de recursie verandert niets | Geen versie met een extra parameter (verdiepingsroute, opdracht 6) |

Bewust niet in deze les: recursie als snelheidswinst (dat is het niet), de grens van de stapel verhogen, en bomen of geneste lijsten. Wat J1.7 later nodig heeft, vult J1.7 zelf in.

**Verbinding:** op slide 8 zeg ik bij klik 6 dat de drie kaders Sam, Noor en de lege stoel van het spel zijn (van spel naar geheugenbeeld), en op slide 14 zet ik de lus van de ophaalvraag naast de recursie (van lus naar recursie).

**Ontdekken (slide 3, 4 en 5, 8 minuten).**

1. Slide 3, eerst de gewone manier (1 minuut). Vier leerlingen staan voor de klas op een rij, elk met een kaartje: 3, 1, 4 en 2. Naast de laatste staat een lege stoel. Ik loop langs de rij met een totaal op het bord en kras het steeds door: 0, 3, 4, 8, 10. De klas telt hoe vaak het vakje veranderde: vijf waarden, vier keer veranderd.
2. Dan de nieuwe regel (slide 3, 3 minuten): op het bord mag niets worden doorgekrast, en niemand mag een tussentotaal bijhouden. Iedereen ziet alleen zijn eigen kaartje en mag zijn buur rechts iets vragen. Ik vraag alleen de eerste leerling: "Wat is de som van de hele rij?" In tweetallen bedenkt de klas wat elke leerling zegt (werkblad Ontdekken a en b). Ik laat daarna de vier leerlingen het uitspreken. Wat vaak gebeurt: eerst klinkt het als "ik weet het niet", dan zegt iemand "ik vraag Noor". Als niemand het bedenkt: "Wat kan Sam zelf weten? Wat moet hij aan Noor vragen?"
3. Slide 4 (3 minuten). Hetzelfde in beeld: de vraag gaat naar rechts (vier klikken), de lege stoel zegt 0 (klik 5), de antwoorden komen terug (klik 6 tot en met 9). Eerst voorspellen, per klik zegt de klas het getal. De klas let op welke leerling als eerste zijn antwoord weet; een leerling verklaart waarom dat de lege stoel is. Vraag bij klik 5: "Waarom niet 1?" Een andere som van niemand dan 0 maakt elke uitkomst fout (werkblad Ontdekken d).
4. Slide 5 (1 minuut). De ontdekking in één zin. Nu krijgt het een naam: recursie.

Ik zeg tot slide 5 de woorden recursie, basisgeval en functie niet. Vragen die helpen: "Wie in de rij kon antwoorden zonder te vragen?", "Wat zou er gebeuren zonder lege stoel?". Vwo-leerlingen kennen dit uit D1.28: ik vraag hen niets te verklappen en de rol van de laatste leerling te spelen.

## Voordoen (hardop denken)

**Slide 7, 3 minuten.** Voorspellen: bij elke rij eerst iedereen laten schrijven, dan klikken. Mijn zinnen: "`lijst[0]` is de plek met index 0: het eerste getal, 3. `lijst[1:]` betekent: vanaf index 1. Dat is alles behalve het eerste, een nieuwe lijst, `[1, 4]`. En `[4][1:]`: er is niets na het eerste. Dat is de lege lijst. Dat is de lege stoel."

**Slide 8, 6 minuten.** De functie `som(lijst)` en de aanroep `som([3, 1])`. Ik speel de computer, één klik per denkstap. Ik loop de code regel voor regel na en noem de waarden van `lijst` hardop. Haken leerlingen af (ze kunnen niet zeggen in welk kader ik ben), dan zet ik de klik terug en laat ik een leerling het kader aanwijzen waar ik net was. Bij elk kader stel ik dezelfde twee vragen: "In welk kader ben ik?" en "Weet dit kader het antwoord al?"

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "def: ik onthoud de naam som. Op regel 4 staat die naam zelf. Dat mag: ik voer het blok nu nog niet uit. Als het zover is, ken ik de naam al." |
| 2 | 6 | "Een aanroep. Bladwijzer bij regel 6, een kader, en lijst is [3, 1]. Dit is Sam, de eerste in de rij." |
| 3 | 2 | "Is lijst leeg? Nee, hij heeft twee getallen. Ik sla regel 3 over." |
| 4 | 4 | "3 plus som van de rest. De rest is [1]. Weet dit kader het antwoord al? Nee. Het moet het vragen. Bladwijzer bij regel 4 en een nieuw kader bovenop: lijst is [1]. Het kader met [3, 1] is niet weg. Het ligt eronder en wacht." |
| 5 | 2 | "Dezelfde functie, een ander kader. In welk kader ben ik? Dat met lijst [1]. Is die leeg? Nee." |
| 6 | 4 | "1 plus som van de rest. De rest is leeg. Weer wachten. Een derde kader: lijst is []. Drie kaders, drie vakjes lijst, drie verschillende waarden." |
| 7 | 2 | "Is lijst leeg? Ja." |
| 8 | 3 | "Dit kader hoeft niemand iets te vragen. Het geeft 0 terug. Dit is de lege stoel." |
| 9 | 4 | Eerst vragen: "Naar welk kader ga ik terug? Wat is lijst daar?" Dan: "Het bovenste kader verdwijnt. Ik ben terug bij de bladwijzer in het kader waar lijst [1] is. Op de plek van som([]) staat nu 0. 1 plus 0 is 1. Dat geeft dit kader terug." |
| 10 | 4 | "Ook dat kader verdwijnt. Terug in het kader waar lijst [3, 1] is. Op de plek van som([1]) staat 1. 3 plus 1 is 4." |
| 11 | 6 | "Het laatste kader verdwijnt. Op de plek van de aanroep staat 4. Dat print ik." |

De klas let op de stapel kaders, en een leerling verklaart waarom het kader met `[3, 1]` blijft liggen. Na klik 6 wijs ik op de stapel: "Dit zijn de leerlingen die stonden te wachten. Elk kader onthoudt zijn eigen lijst en zijn eigen plek." Na klik 11: "De vragen gingen omhoog op de stapel, de antwoorden kwamen van boven naar beneden terug. En zie je een vakje dat veranderde? Nee. Elk kader kreeg zijn lijst één keer."

**Slide 10, 1 minuut.** Dezelfde functie met regelnummers en namen. Klik 1: regel 2 en 3. "Hier roept de functie zichzelf niet aan. Dit is het antwoord dat je zo weet: het basisgeval." Klik 2: regel 4. "Hier roept de functie zichzelf aan met de rest. De rest is korter dan de lijst, dus elke stap komt dichter bij de lege lijst. Dat is de recursieve stap."

**Slide 11 en 12, 2 minuten.** Eerst voorspellen; de klas let op wat er bij de lege lijst gebeurt en op de `[1:]` in regel 4, en een leerling verklaart de foutmelding. Slide 11: "Ik haal regel 2 en 3 weg. Wat gebeurt er bij `som([3, 1])`?" Dan klikken: "som([3, 1]) vraagt som([1]), die vraagt som([]). Nu staat daar `lijst[0]` bij een lege lijst. Er is geen eerste getal: IndexError." Slide 12: "Hier is het basisgeval er wel, maar in regel 4 mist de `[1:]`. De lijst wordt nooit kleiner, dus de lege lijst komt nooit. Elke aanroep wacht op een nieuwe aanroep. Na ongeveer duizend kaders grijpt Python in: RecursionError." Ik benoem het verschil met een eeuwige `while`-lus: die blijft draaien, deze stopt met een melding, omdat elk wachtend kader geheugen kost.

**Slide 14, 3 minuten.** Links de lus, rechts de recursie, met regelnummers. Voor de klikken: "Wat in de linkerfunctie hoort bij de lege stoel?" Klik 1: "`totaal = 0` is de som van niemand. In de recursie is dat het basisgeval, 0." Klik 2: "De lus loopt de lijst af en telt elk getal erbij. De recursie telt het eerste erbij en geeft de rest door." Klik 3: "Kijk naar het vakje `totaal` links. Het verandert vier keer. Rechts is er niets om te kleuren: elk kader krijgt zijn lijst één keer en geeft één keer iets terug." Dan eerlijk: "In Python is de lus korter en sneller. De winst van recursie is hier niet snelheid, maar dat niets verandert."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje; een tweede leerling herhaalt een goed antwoord in eigen woorden. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken. De ophaalvraag (slide 2) en de voorspellingen op slide 4, 7, 11 en 12 zijn geen controlemomenten.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | `som([5, 2])`: hoeveel kaders liggen er tegelijk op de stapel? | B (3) | 1 | Terug naar slide 8, klik 4 tot en met 6; de kaders voor `som([5, 2])` samen op het bord |
| 2 | 13 | `product([2, 3])` met basisgeval maar stap `product(lijst[0:])`: wat gebeurt er? | A (een RecursionError) | 2 | `som([3, 1])` van slide 12 nog eens op het bord, met de vraag "Wordt de lijst kleiner?" |
| 3 | 15 | De lus voor een product begint met `totaal = 1`: welk basisgeval hoort erbij? | D (`return 1`) | 3 | Klik 1 van slide 14 nog eens, nu met `product` naast `som` |
| 4 | 16 | Werkblad 1c: wat geeft `aantal([7, 7, 7])`? | 3 | 1 en 2 (in 1a, 1b) | De tabel van 1c samen afmaken op het bord, zelfstandig werken inkorten |

**Begeleide inoefening (slide 16, 5 minuten), werkblad opdracht 1.** De functie `aantal(lijst)` telt de elementen van een lijst, zonder `len`.

- 1a (ik doe): het basisgeval. Ik zeg: "Hoeveel elementen heeft een lege lijst? Nul. Dat is wat de functie meteen weet." Ik schrijf `return 0` op de puntjes.
- 1b (wij doen, in tweetallen): de stap. "Wat telt dit kader zelf mee? Het eerste element, dus 1. En de rest vraag je door." Het antwoord is `1 + aantal(lijst[1:])`.
- 1c (jij doet): de tabel voor `aantal([7, 7, 7])` invullen: van boven naar beneden de vragen, daarna van onder naar boven de antwoorden. Daarna op het wisbordje het antwoord.

Wat de foute antwoorden betekenen:

- Ophaalvraag, antwoord A: de leerling denkt dat het vakje de getallen uit de lijst één voor één onthoudt. B: ziet alleen begin en eind. D: vergeet de beginwaarde. Vervolg: de lus naspelen op het bord met doorkrassen.
- Moment 1, antwoord A (2): de leerling vergeet dat de lege lijst een eigen kader heeft. Dit is de belangrijkste misconceptie van de les.
- Moment 1, antwoord C (4): telt het hoofdprogramma mee als kader. D (7): geeft de uitkomst in plaats van het aantal kaders.
- Moment 2, antwoord B (IndexError): de leerling verwart een ontbrekend basisgeval met een stap die niet kleiner wordt. C (6): leest wat de functie had moeten doen en ziet `[0:]` niet. D (1): denkt dat het basisgeval altijd bereikt wordt.
- Moment 3, antwoord A (`return 0`): de leerling kopieert het basisgeval van `som`. Het gevolg is dat elk product 0 wordt (opdracht 3c). B (`return lijst[0]`): kijkt in een lege lijst, een IndexError. C (`return None`): de functie geeft niets terug, en `lijst[0] * None` geeft een TypeError.
- Moment 4, antwoord 1: telt alleen het eerste kader. 4: telt de lege lijst mee als element. 7: telt de waarden op in plaats van de elementen.

## Zelfstandig werken

**Slide 17, 7 minuten.** Begin pas als moment 3 en 4 goed gingen. Gingen ze niet goed, maak dan eerst de tabel van 1c samen af op het bord en kort het zelfstandig werken in; wat dan niet lukt, wordt huiswerk.

De instructie telt mee in de zeven minuten en staat ook op de slide:

- Wat: basisroute opdracht 2a, 3a en 3b; verdiepingsroute opdracht 2b, 3c en 3d.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: zeven minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 4 en verder is huiswerk.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Basisroute | Verdiepingsroute |
| --- | --- | --- | --- | --- |
| 2a | vastzetting | `som([2, 5, 1])` naspelen met de kaders | in de les (3 min) | overslaan |
| 2b | vastzetting | `product([2, 3, 4])` naspelen | huiswerk (3 min) | in de les (3 min) |
| 3a | vastzetting | Kapotte functie: geen basisgeval, welke fout | in de les (2 min) | overslaan |
| 3b | vastzetting | Kapotte functie: de lijst wordt niet kleiner | in de les (2 min) | overslaan |
| 3c | verdieping | Basisgeval met de verkeerde waarde, `product` geeft altijd 0 | huiswerk (3 min) | in de les (2 min) |
| 3d | verdieping | Een basisgeval op `len(lijst) == 1`: wat gaat mis bij een lege lijst | overslaan | in de les (2 min) |
| 4a | synthese | `product` zelf schrijven en testen (computer) | huiswerk (10 min) | huiswerk (8 min) |
| 4b | synthese | `kwadrateer`: een lijst teruggeven zonder `append` (computer) | extra | huiswerk (10 min) |
| 5 | synthese | `omkeren` van een tekst (computer) | extra | huiswerk (10 min) |
| 6 | verdieping | De uitkomst als parameter meegeven (`som_acc`) (computer) | overslaan | huiswerk (12 min) |
| 7 | synthese | `maximum` zonder `max` over de hele lijst (computer) | extra | extra |

Wat de leerling in zeven minuten doet. Basisroute: opdracht 2a (3 minuten, op papier), dan 3a en 3b (4 minuten). Verdiepingsroute: 2b (3 minuten), dan 3c en 3d (4 minuten), alles op papier. Wie sneller is, begint aan 4a, maar de computer opstarten kost al twee minuten, dus de rest wordt huiswerk. Wie welke route neemt: ik wijs de basisroute aan voor wie bij moment 1 of 4 twijfelde, de rest kiest zelf. Wie bij moment 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan de makkelijkste opdracht, 2a, en gaat daarna zelfstandig verder.

Huiswerk basisroute: 2b, 3c en 4a, ongeveer 25 minuten. Huiswerk verdiepingsroute: 4a, 4b, 5 en 6, ongeveer 40 minuten, op de computer.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: bij 2a de tabel van onder naar boven invullen in plaats van eerst alle vragen, bij 3b de `[1:]` zien maar niet nagaan dat hij ontbreekt, en bij 3c het basisgeval zien maar niet het resultaat narekenen. Mijn vaste vraag: "Teken de kaders. Welk kader is als eerste klaar?" Ik geef opmerkingen over de aanpak, geen cijfer. Mijn vraag op aanpakniveau: "Hoe controleer je dat je tabel klopt?"

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur. Op de slide staat `dubbel_som(lijst)`: de som van alle getallen, elk keer twee, met een puntjes op de plek van het basisgeval.

1. Wat hoort op de puntjes? (doel 2; antwoord: `0`)
2. Wat geeft `dubbel_som([4, 1])`? (doel 1; antwoord: 10, want 2 * 4 + (2 * 1 + 0))
3. Een lus voor `dubbel_som` heeft een vakje dat steeds verandert. Welk? En wat verandert er in de recursieve versie? (doel 3; antwoord: `totaal`; in de recursie niets: elk kader krijgt zijn lijst één keer en het antwoord komt terug via `return`)
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: 0 … %, `lijst[0]` of 1 … %, anders … %. Vraag 2: 10 … %, 5 … %, 8 … %, anders … %. Vraag 3: vakje `totaal` en "niets verandert" beide goed … %, alleen `totaal` … %, anders … %. Is minder dan 80% goed bij vraag 1 of 2, dan begin ik de volgende les met één extra recursieve functie om na te spelen op het bord, twee kaders ver. Wie iets anders dan 0 schrijft, ziet het basisgeval nog niet als het antwoord bij de lege lijst. Die leerlingen geef ik hun briefje terug met de vraag om `dubbel_som([])` hardop te beantwoorden en dan `dubbel_som([5])` na te spelen, twee kaders ver. Ik beloof niets over J1.5: die les gaat over een ander idee.

Slide 19 is de vooruitblik: vandaag zat de herhaling in een functie die zichzelf aanroept, zonder dat een vakje veranderde. Volgende les kijken we naar een ander paradigma.

## Differentiatie havo/vwo

- **Basisroute (havo en wie meer steun nodig heeft):** recursieve functies naspelen met de kaders (opdracht 2a), kapotte functies herkennen (opdracht 3a en 3b) en thuis `product` schrijven (4a) en een basisgeval met de verkeerde waarde opsporen (3c). Dat is wat doel 1 tot en met 3 vragen.
- **Verdiepingsroute (vwo en wie snel is):** slaat 2a, 3a en 3b over en werkt de fijne kant uit: het basisgeval dat net verkeerd is (3c en 3d: een basisgeval op `len(lijst) == 1` werkt voor een lijst met elementen en loopt vast bij een lege lijst), een recursieve functie die een lijst teruggeeft (4b), een tekst omkeren (5) en de uitkomst als parameter meegeven (6). In opdracht 6 verhuist het vakje `totaal` van de lus naar een parameter: dat is de nauwste verbinding tussen lus en recursie.
- **Vwo en D1.28:** vwo-leerlingen hebben recursie al gezien. Voor hen is nieuw: lijsten en `lijst[1:]`, het basisgeval als antwoord bij de lege lijst, en het perspectief dat er niets verandert.
- **Sneller klaar (beide):** opdracht 7, `maximum` zonder `max` over de hele lijst.
- **Meer steun nodig:** de tabel van opdracht 1c gebruiken bij elke functie: per aanroep een rij, eerst alle vragen naar beneden, dan de antwoorden naar boven. Of het spel van slide 3 naspelen met kaartjes op tafel.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Basisgeval | basisgeval | Het antwoord dat de functie meteen weet, zonder zichzelf aan te roepen | `return 0` bij de lege lijst | `return lijst[0]` bij de lege lijst |
| Stap | stap | De aanroep van zichzelf met een kleinere invoer, de rest van de lijst | `lijst[0] + som(lijst[1:])` | `som(lijst)` |
| Kader | kader | De tijdelijke vakjes van één aanroep, met een eigen `lijst` | Het kader waar `lijst` `[1]` is | Het hoofdprogramma |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De functie begint opnieuw en de oude lijst is weg | Moment 1, antwoord A; de leerling kan bij de terugkeer niet zeggen wat `lijst` daar is | Het spel: elke leerling houdt zijn eigen kaartje vast | Slide 8, klik 4 tot en met 6: drie kaders, drie vakjes `lijst` | Hypothese |
| De lege lijst heeft geen kader of telt niet mee | Moment 1, antwoord A; het basisgeval ontbreekt in opdracht 1 | De lege stoel op slide 4, klik 5 | Zonder die stoel weet niemand het antwoord: spel nog eens | Hypothese |
| Recursie is een lus: na de aanroep ga je terug naar boven | De leerling verwacht dat het antwoord al bij de eerste aanroep klaar is | Slide 8: "In welk kader ben ik?" bij elke klik | Slide 8, klik 9 en 10: na de terugkeer gaat het kader verder bij zijn bladwijzer | Götschi, Sanders en Galpin (2003), "Mental models of recursion", SIGCSE |
| Het basisgeval is altijd 0 | Moment 3, antwoord A; `product` geeft altijd 0 | Slide 14, klik 1 vooraf noemen: het basisgeval is de beginwaarde van de lus | Opdracht 3c en slide 14, klik 1 | Hypothese |
| Een RecursionError is hetzelfde als een eeuwige lus | De leerling zegt "het loopt vast" | Slide 12 eerst laten voorspellen | Slide 12: de stapel groeit en raakt vol, Python stopt zelf met een melding | Hypothese |
| Zonder basisgeval krijg je ook een RecursionError | Moment 2, antwoord B | Slide 11 en 12 na elkaar laten voorspellen | Slide 11: de lijst wordt wel kleiner, tot hij leeg is, en dan ontbreekt de eerste. Een IndexError | Hypothese |
| Recursie is sneller of slimmer dan een lus | De leerling zegt "recursie is beter" bij de afsluiting | Slide 14: eerlijk zeggen dat de lus korter en sneller is | Slide 14, laatste zin: recursie verandert niets, daar draait het hier om. Opdracht 6c: ook de versie met een parameter loopt bij 2000 getallen tegen de grens aan | Hypothese |
| Een parameter wordt in de aanroep aangepast, zoals `append` | De leerling verwacht dat `lijst[1:]` de oude lijst korter maakt | Slide 7: de oude lijst eerst laten voorspellen | Slide 7: `lijst[1:]` geeft een nieuwe lijst, de oude blijft zoals hij was | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- J1.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Vier kaartjes met 3, 1, 4 en 2 en een stoel of krukje voor het spel op slide 3, plus bordruimte voor het doorkrassen. Het spel dient doel 1: de klas ontdekt dat elk deel alleen zijn eigen getal en het antwoord van de rest nodig heeft.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 4 tot en met 7. De opdracht Ontdekken en opdracht 1, 2 en 3 zijn op papier.
- De foutmeldingen op slide 11 en 12 (`IndexError: list index out of range` en `RecursionError: maximum recursion depth exceeded`) zijn die van Python 3.11 en nieuwer (nagelopen met 3.13). Wat op oudere versies anders is: tot en met Python 3.10 staat er achter de melding bij `RecursionError` vaak nog een stuk, zoals ` in comparison` (bij een vergelijking als `len(lijst) == 0`); de eerste vijf woorden zijn in elke versie van Python 3 gelijk. De `IndexError` is in elke versie gelijk. Boven de melding staat in elke versie een regel als `[Previous line repeated 996 more times]`; het getal verschilt. De grens zelf is standaard 1000 kaders; in een omgeving als Thonny kan hij iets lager uitvallen.
- Slide 4 gebruikt het eigen onderdeel `RijSom` (vier leerlingen met een getal, een lege stoel, de vraag naar rechts en de antwoorden naar links; dient doel 1). Slide 8 gebruikt de gedeelde `GeheugenSpoor`, met drie kaders op de stapel (doel 1). Slide 14 gebruikt het eigen onderdeel `Vertaal` (twee stukken code naast elkaar met paren die per klik oplichten; doel 3). Alle drie hangen alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
