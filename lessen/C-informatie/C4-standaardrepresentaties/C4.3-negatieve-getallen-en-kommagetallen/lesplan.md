# Lesplan C4.3: Negatieve getallen en kommagetallen

| | |
| --- | --- |
| **Code** | C4.3 |
| **Domein** | C Informatie, subdomein C4 Standaardrepresentaties |
| **Eindtermen** | C4 (standaardrepresentaties van getallen gebruiken en aan elkaar relateren), D1 (programmacode schrijven: kommagetallen vergelijken) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C4.2 Hexadecimaal en omrekenen |
| **Volgende les** | C4.4 Tekst: van ASCII tot Unicode |
| **Voorkennis** | binair, bit, byte en `2 ** n` getallen in n bits (C4.1), `float` (D1.3), het afrondverschil in `3.3333333333333335` (D1.4), de test van `gemiddelde(0.1, 0.2)` (D2.3), `//` en `%` (D1.4) |

Aanname over de buren: ik neem aan dat C4.4 tot en met C4.6 laten zien dat tekst, beeld en geluid ook rijen bytes zijn en dat ze geen negatieve getallen of floats nodig hebben. Ik doe in deze les dus alleen gehele getallen met min-teken in 8 bits en kommagetallen als idee. De opbouw van een echte `float` (teken, exponent, mantisse volgens IEEE 754) laat ik bewust weg: dat is niet nodig voor het examenprogramma op havo-niveau en past niet in de les. C4.7 en C4.8 kunnen op de byte uit deze les bouwen. D1.3 liet bewust een afrondverschil achterwege ("probeer 0.1 en 0.2"), D1.4 zei bij `3.3333333333333335` dat de computer een kommagetal met een beperkt aantal cijfers bewaart, en D2.3 (opdracht 6, extra) verwees voor de test van `gemiddelde(0.1, 0.2)` naar C4.3. Deze les maakt die drie beloftes waar. `round()` kwam in D2.3 alleen in die extra-opdracht voor: ik leg het hier in één zin uit. `abs()` is nergens geleerd en komt alleen in de vwo-route (met uitleg op het werkblad).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een byte **omzetten** naar een getal met min-teken (-128 tot en met 127) en een getal tussen -128 en 127 schrijven als byte, met twee-complement (toepassen). Je laat het zien door de plekwaarden op te tellen of de drie stappen (gewoon, omdraaien, 1 erbij) op te schrijven;
2. in eigen woorden **uitleggen** waarom een computer sommige kommagetallen, zoals 0,1, niet precies kan bewaren en waarom `0.1 + 0.2` daardoor niet precies `0.3` is (begrijpen). Je laat het zien door de reden in één zin op te schrijven;
3. twee kommagetallen in Python veilig **vergelijken** door eerst af te ronden met `round()`, in plaats van met `==` (vwo ook met een marge) (toepassen). Je laat het zien door uit vier vergelijkingen de veilige te kiezen en te zeggen hoe je dat doet.

Waarom dit ertoe doet: een teller die ineens negatief wordt of een uitkomst die net niet klopt, lijkt een programmeerfout, maar het is een gevolg van hoe bits getallen opslaan. Wie dat weet, herkent de fout en schrijft code die er niet in trapt.

De doelen komen op slide 5, na het terugtellen van de teller. Dat is een bewuste keuze: de leerlingen vinden eerst zelf dat 11111111 als -1 werkt. Doel 2 is bewust vaag geformuleerd, zodat het resultaat van de kommagetallen een verrassing blijft. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over 8 bits, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken deel 1 | 3, 4 | Laat de teller van 0 aftellen, geeft het idee een naam | Voorspelt de stand, zegt wat 11111111 betekent |
| 0:08 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:09 | Uitleg stap 1 en voordoen | 6, 7 | Leest 11111101, daarna wisbordvraag | Zegt de zin mee, schrijft een letter |
| 0:13 | Uitleg stap 2 en voordoen | 8, 9 | Schrijft -5, daarna wisbordvraag | Zegt de stappen mee, schrijft een letter |
| 0:18 | Uitleg stap 3 | 10 | Laat de teller omklappen na 127 | Voorspelt, zegt het bereik |
| 0:20 | Begeleide inoefening | 11 | 1a op het bord, 1b in tweetallen, 1c op wisbordje | Werkblad opdracht 1 |
| 0:23 | Ontdekken deel 2 | 12, 13 | Laat 0.1 + 0.2 voorspellen, bedient de kaarten met breuken | Voorspelt, probeert 0,3 te maken |
| 0:28 | Uitleg stap 4 | 14, 15, 16 | Laat zien dat 1/3 en 1/10 nooit ophouden, wisbordvraag | Zegt wat er na het afkappen overblijft, schrijft een letter |
| 0:32 | Uitleg stap 5 | 17, 18 | Laat zien hoe je veilig vergelijkt, wisbordvraag | Voorspelt, schrijft een letter |
| 0:35 | Zelfstandig werken | 19 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 20, 21 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 4 minuten, waarin de klas de stappen meezegt.

De tijden tellen op tot 50 minuten: 3 + 5 + 1 + 4 + 5 + 2 + 3 + 5 + 4 + 3 + 11 + 4 = 50. Dit is een volle les met twee delen: past in 50 minuten alleen omdat de vaste komma, de marge met `abs()` en de uitleg van IEEE 754 er bewust niet in zitten. Het tempo is hoog, vooral rond het omschakelen op 0:23.

Loopt de les uit: sla stap 3 (slide 10, het bereik van een byte) over en laat het bereik terugkomen in opdracht 2c; sla slide 15 (`format`) over; het zelfstandig werken kort ik in tot opdracht 2 en 5a. Controle 3, controle 4 en 5 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C4.1: hoeveel getallen passen in 8 bits? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (256), want 2 ** 8.
- Wie A (8) kiest, telt de bits.
- Wie B (64) kiest, rekent 8 keer 8.
- Wie D (255) kiest, noemt het grootste getal.
- Vervolgvraag, mondeling: "Wat is het grootste getal in één byte?" 255. Zeg: vandaag gaat de helft van die 256 getallen iets anders betekenen.
- Tweede vraag, mondeling, uit D1.3: "Welk datatype heeft het getal `0.1` in Python?" `float`. Dat heb ik straks nodig op slide 12. Wie het niet weet, hoort het antwoord van een buur.
- Was bij vraag 2 van het exit-ticket van C4.2 minder dan 80% goed, dan zet ik vóór de ophaalvraag eerst één hexgetal samen met de klas om naar decimaal.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een teller die onder 0 komt, wikkelt rond: 11111111 werkt als -1 (zelf ontdekt) | Nog geen -128 en geen regels |
| 1 | 6 | Lezen: de eerste plek is -128 in plaats van +128 | Nog niet schrijven |
| 2 | 8 | Schrijven: n gewoon, alle bits omdraaien, er 1 bijtellen | Waarom het werkt (vwo, opdracht 6) |
| 3 | 10 | Een byte met min-teken gaat van -128 tot en met 127; erboven klapt hij om | Geen andere manieren om negatieve getallen op te slaan |
| 4 | 14, 15 | 1/10 is in bits een eindeloze breuk; een computer bewaart een vast aantal bits en kapt af | Geen vaste komma, niet hoe de bits van een `float` zijn ingedeeld (teken, exponent, mantisse) |
| 5 | 17 | Rond kommagetallen af voor je ze vergelijkt, en reken geld in hele centen | Geen marge met `abs()` (alleen vwo, op het werkblad), geen `math.isclose`, geen `decimal` |

**Verbinding:** op slide 14 zeg ik dat 1/10 in bits eindeloos is, net als 1/3 in decimalen, en dat dit de 5 aan het eind van 3.3333333333333335 uit D1.4 verklaart (van een eerdere les naar nu).

**Demo's.** Op slide 3 voorspelt de klas de stand van de teller. Ze letten op de nullen en enen, en een leerling verklaart waarom 11111111 hier -1 is. Op slide 12 voorspelt de klas de uitvoer, letten ze op de laatste cijfers, en verklaart een leerling na slide 14 wat er gebeurd is. Op slide 13 letten ze op welke getallen precies lukken, en een leerling verklaart waarom 0,75 wel past en 0,3 niet.

Stap 4 is het antwoord op de belofte uit D1.4 en D2.3. De verschuivende komma van Python noem ik op slide 14 één zin lang (de komma staat niet vast, het aantal bits wel) en niet meer.

**Ontdekken deel 1 (slide 3 en 4, 5 minuten).**

1. Slide 3 (4 minuten). Vóór ik klik laat ik voorspellen: de teller staat op 00000000 en telt af. Ik klik vijf keer. Bij klik 1 zeg ik dat het net een kilometerteller van een auto is die achteruit rijdt. Vanaf klik 4 vraag ik: "Welk getal zou dit moeten zijn?" Klik 5 laat de kolom met min-teken zien: -1, -2, -3, -4, -5.
2. Slide 4 (1 minuut). De naam: een byte met een 1 vooraan is negatief, van 10000000 (-128) tot 01111111 (127). De formele naam is twee-complement. Ik zeg dat het voor elke lengte werkt.

Ik zeg tot klik 5 niets over -128 of over "de eerste bit is een min-teken". Vragen die helpen: "Wat staat er na 11111110?", "Wat moet 11111111 plus 1 geven?"

**Ontdekken deel 2 (slide 12 en 13, 5 minuten).**

1. Slide 12 (2 minuten). Iedereen voorspelt op een briefje wat `print(0.1 + 0.2)` en `print(0.1 + 0.2 == 0.3)` geven. Dan klik ik. De meesten zeggen 0.3 en True. De uitkomst is 0.30000000000000004 en False. Ik herinner aan D1.4 (3.3333333333333335) en D2.3 (de test van `gemiddelde(0.1, 0.2)`).
2. Slide 13 (3 minuten). Ik bedien de kaarten van een half tot 1/256 in het venster dat de klas ziet. De klas maakt eerst 0,75 en 0,625: dat lukt precies. Dan 0,3 (werkblad opdracht 3, in tweetallen, twee minuten): "Kom zo dichtbij als je kunt. Lukt het precies?" Ik klik "Zo dichtbij mogelijk": 0,30078125.

Ik zeg tot het einde van slide 13 niet waarom. Vragen die helpen: "Wat als er nog meer kaarten bij komen?" (dichterbij, maar niet precies) en "Welke getallen lukken wel precies?" (halven, kwarten, achtsten en hun optelsommen, zoals 3/4 en 5/8).

## Voordoen (hardop denken)

**Slide 6, 3 minuten.** 11111101 lezen. Eén klik per bit, dus acht klikken. Ik zeg bij elke bit dezelfde zin: "Is er een 1? Dan telt de plek mee."

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "De eerste plek is niet plus 128, maar min 128. Er staat een 1. Dus ik begin op min 128." |
| 2 | "Een 1 bij 64: dat telt mee. Min 128 plus 64 is min 64." |
| 3 | "Een 1 bij 32: min 64 plus 32 is min 32." |
| 4 | "Een 1 bij 16: min 32 plus 16 is min 16." |
| 5 | "Een 1 bij 8: min 16 plus 8 is min 8." |
| 6 | "Een 1 bij 4: min 8 plus 4 is min 4." |
| 7 | "Een 0 bij 2: telt niet mee. Nog steeds min 4." |
| 8 | "Een 1 bij 1: min 4 plus 1 is min 3. Dus 11111101 is -3, zoals op de teller." |

Vanaf klik 4 zegt de klas de zin mee.

**Slide 8, 4 minuten.** -5 schrijven. Eén klik per stap.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik wil -5. Ik schrijf eerst 5 gewoon op, met acht bits: 00000101." |
| 1 | "Nu draai ik elke bit om: een 0 wordt een 1 en een 1 wordt een 0. Dat is 11111010." |
| 2 | "Dan tel ik er 1 bij: 11111010 plus 1 is 11111011. Dat is -5." |
| 3 | "Ik controleer altijd: min 128 plus 64 plus 32 plus 16 plus 8 plus 2 plus 1. Dat is min 5. Het klopt." |

Op slide 12, 15 en 17 staat code. Daar loop ik de regel na en zeg ik de uitkomst hardop; haakt een leerling af, dan ga ik terug naar de kaarten op slide 13 en laat ik de klas eerst zeggen welke getallen precies passen.

Ik zeg expliciet: dit is een recept, het waarom komt bij de vwo-opdracht. Wel laat ik 5 + (-5) zien: 00000101 + 11111011 geeft 100000000, de negende bit valt weg, er blijft 00000000 over.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welk getal is 11110000? | B (-16) | 1 | Terug naar slide 6, nog een keer met 11110000, klas zegt de zin mee |
| 2 | 9 | Hoe schrijf je -6 als byte? | A (11111010) | 1 | Nog één voorbeeld op het bord: -3 (11111101), teruglezen |
| 3 | 11 | Schrijf -20 als byte (wisbordje, schrijven) | 11101100 | 1 | Nog één voorbeeld op het bord: -9; zelfstandig werken beperken tot opdracht 2 |
| 4 | 16 | Waarom is `0.1 + 0.2` niet precies `0.3`? | C (0,1 is in bits eindeloos en wordt afgekapt) | 2 | Slide 14 nog een keer, klik 3 tot en met 6 |
| 5 | 18 | Welke vergelijking is veilig? | B (`round(0.1 + 0.2, 2) == 0.3`) | 3 | Slide 17 nog een keer, daarna samen `0.1 * 3 == 0.3` veilig maken |

**Begeleide inoefening (slide 11, 3 minuten), werkblad opdracht 1.**

- 1a (11111110): ik schrijf de optelling op het bord, de klas zegt het mee (ik doe, jullie helpen). Antwoord -2.
- 1b (10110000): in tweetallen (wij doen). Antwoord -80.
- 1c (-20): alleen (jij doet). Daarna op het wisbordje, klik op de slide voor het antwoord (11101100).

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (240): de leerling leest het als een gewoon getal. Vraag: "Welke plek is de eerste?" Antwoord C (-112): de leerling ziet de 1 als min-teken en leest de rest gewoon (1110000 is 112). Antwoord D (-15): rekenfout of één te laag.
- Moment 2, antwoord B (11111001): de leerling draait om maar vergeet er 1 bij te tellen. Antwoord C (10000110): de leerling zet alleen een 1 voor 6, dan geeft 6 + (-6) geen 0. Antwoord D (00000110): het min-teken vergeten.
- Moment 3, antwoord 11101011: 1 niet bijgeteld. Antwoord 10010100: alleen een 1 voor 00010100. Antwoord 00010100: min-teken vergeten.
- Moment 4, antwoord A: de leerling denkt dat Python een bug heeft. Antwoord B: Python bewaart kommagetallen wel, maar sommige alleen bij benadering. Antwoord D: groot en klein door elkaar met precies en niet precies.
- Moment 5, antwoord A: rechtstreeks vergelijken is False. Antwoord C: `int` kapt af op een heel getal, en 0 is niet 0.3. Antwoord D: het verschil is ongeveer 5,6 maal 10 tot de min 17, niet precies 0.

## Zelfstandig werken

**Slide 19, 11 minuten.** Begin pas als moment 3 goed ging en moment 4 en 5 ook. Gingen ze niet goed, doe dan eerst opdracht 1c klassikaal en laat iedereen alleen opdracht 2 doen.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: havo opdracht 2, 4 en 5a; vwo opdracht 2b, 5, 6a en 6b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 8, of opdracht 7 thuis.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2a | vastzetting | Vier bytes lezen (2 minuten) | in de les | overslaan |
| 2b | vastzetting | Vier getallen schrijven (havo 3 minuten, vwo 2 minuten voor -100 en 100) | in de les | in de les |
| 2c | verdieping | Kleinste en grootste getal (1 minuut) | in de les | overslaan |
| 2d | verdieping | Teller op 127 plus 1 (1 minuut) | in de les | overslaan |
| 4 | verdieping | Welke getallen passen precies, en 0,6875 in kaarten (a en b 1,5 minuut, c 1,5 minuut) | in de les | geen |
| 5a | vastzetting | Vier vergelijkingen voorspellen (1,5 minuut; de vierde met `abs()` alleen vwo) | in de les | in de les |
| 5b en 5c | verdieping | Veilig vergelijken, geld in centen; 5b is een synthese | huiswerk | in de les voor b (1 minuut), c huiswerk |
| 6a en 6b | verdieping | Optellen laat 5 + (-5) nul geven, en waarom het omdraaien werkt (4 minuten) | geen | in de les |
| 6c en 6d | verdieping | Bereik van 16 en 32 bits, 0,1 in bits met verdubbelen | geen | huiswerk |
| 7 | vastzetting | Python: `format(..., ".20f")`, `bijna_gelijk` (computer starten kost al twee minuten; 7c is een synthese) | huiswerk | huiswerk |
| 8 | verdieping | Een score die omklapt | extra | extra |

Haalbaarheid: havo doet 2a tot en met 2d (7 minuten), 5a (1,5 minuut) en 4a en 4b (1,5 minuut), samen ongeveer 10 minuten; 4c is huiswerk. Vwo doet 2b (2 minuten), 5a en 5b (2,5 minuten) en 6a en 6b (4 minuten), samen ongeveer 9 minuten, en begint bij tijdsoverschot aan 5c. Opdracht 3 (de kaarten) is al in de les gedaan als ontdekking op slide 13.

Huiswerk: havo ongeveer 15 minuten (opdracht 4c, 5b, 5c en opdracht 7a en 7b), vwo ongeveer 20 minuten (opdracht 5c, 6c, 6d en opdracht 7).

Wie bij moment 3, 4 of 5 onder de balk bleef, werkt de eerste minuten met mij aan de makkelijkste opdracht (2a) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?" (teruglezen), bij opdracht 4 en 5 "Wat is je volgende stap?". Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: het min-teken vergeten bij het schrijven, en "alle bits omdraaien" zonder de 1 erbij.

## Afsluiting (exit-ticket)

**Slide 20, 3 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur. Onderaan schrijven ze wat ze nog niet snappen.

1. Zet 11110110 om naar een getal. (doel 1; antwoord: -10)
2. Schrijf -9 als byte. (doel 1; antwoord: 11110111)
3. Waarom is 0.1 + 0.2 niet precies 0.3? (doel 2; antwoord: 0,1 is in bits een eindeloze breuk, de computer bewaart een vast aantal bits en kapt af)
4. Hoe vergelijk je kommagetallen veilig? (doel 3; antwoord: eerst afronden met `round()`, daarna vergelijken)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed (-10) … %, fout … %. Vraag 2: goed (11110111) … %, 11110110 … %, anders … %. Vraag 3: goed … %, "Python heeft een bug" … %, anders … %. Vraag 4: `round()` … %, `==` … %, anders … %. Is minder dan 80% goed bij vraag 3, dan ga ik in C4.4 tijdens de tweetallen van de eerste opdracht eerst naar die leerlingen en teken ik een minuut 1/3 in decimalen naast 0,1 in bits.

Slide 21 is de vooruitblik (1 minuut): we hebben getallen in bits gezet, maar een tekst is ook een rij getallen. Hoeveel bits heeft een letter minstens nodig? Dat is de volgende les, C4.4.

## Differentiatie havo/vwo

- **Havo:** bytes lezen en schrijven met het recept (omdraaien en 1 erbij), het bereik -128 tot en met 127, uitleggen waarom 0,1 niet past met een eindeloze breuk en vergelijken met `round()`. Geen bewijs, geen IEEE 754, geen `abs()`.
- **Vwo:** daarnaast waarom het recept werkt (opdracht 6a en 6b: n plus omgedraaid is 255), het bereik van 16 en 32 bits, 0,1 in bits met herhaald verdubbelen (opdracht 6d), en vergelijken met een marge (`abs()`, opdracht 5a en 7c).
- **Sneller klaar (beide):** opdracht 8, een score die omklapt.
- **Meer steun nodig:** opdracht 1b en 1c hebben de plekken -128, 64, ... voorgedrukt. Wie vastloopt bij schrijven, legt eerst 20 gewoon neer met de kaarten uit C4.1.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Min-teken in een byte | twee-complement | Een byte waarvan de eerste plek -128 telt, zodat je negatieve getallen kunt bewaren | 11111110 is -2 | 11111110 als 254 |
| Overloop | overloop | Een uitkomst die buiten het bereik valt, waardoor de teller omklapt | 127 plus 1 geeft -128 | 100 plus 5 in een byte |
| Kommagetal in de computer | kommagetal | Een getal achter de komma dat met een vast aantal bits wordt bewaard, vaak bij benadering | 0.1 | 3 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De eerste bit is alleen een min-teken, de rest is het getal | Antwoord B bij moment 1 (-112) | Op slide 6 elke plek hardop met zijn waarde noemen, ook de -128 | Slide 6: de eerste plek telt -128, de rest telt gewoon | Hypothese |
| Alle bits omdraaien is genoeg | Antwoord B bij moment 2, 11101011 bij moment 3 | Het recept altijd in drie stappen opzeggen en teruglezen | Slide 8, klik 2: de 1 erbij; laat 5 + (-5) zien | Hypothese |
| Een byte kan elk getal opslaan | Antwoord "geen probleem" bij opdracht 2d en 8 | Op slide 10 eerst laten voorspellen wat na 127 komt | Slide 10: na 127 komt -128 | Hypothese |
| Een computer rekent met kommagetallen fout | Zegt "Python heeft een bug", antwoord A bij moment 4 | Op slide 12 eerst laten voorspellen en de uitkomst niet verklaren | Slide 14 en 15: een vast aantal bits, het getal wordt afgekapt | Hypothese |
| Kleine getallen passen altijd precies | Zegt "0,3 is toch klein" bij slide 13 of opdracht 4a | Op slide 13 eerst 0,75 en 0,625 laten maken | Alleen breuken met een macht van 2 onder de streep passen | Hypothese |
| `==` is genoeg bij kommagetallen | Antwoord A bij moment 5 | Op slide 17 de vergelijking pas na het afronden laten zien | Slide 12 en 17: eerst afronden | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C4.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket en voor de voorspelling op slide 12 (dient doel 2).
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 7, mag thuis (dient doel 2 en 3). Alle uitvoer in de les is nagelopen met Python 3.13: `0.30000000000000004` voor `0.1 + 0.2` en `0.10000000000000000555` voor `format(0.1, ".20f")`. Dit geldt voor elke Python 3 op een gewone computer (64 bits float). Er staan geen foutmeldingen in deze les.
- Slide 13 is interactief (de kaarten klik je zelf open en dicht, ze dienen doel 2) en hangt niet aan het kliknummer. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. Slide 3, 6, 8, 10 en 14 hangen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- In de uitleg schrijf ik komma's (0,1), in code staat een punt (0.1), zoals Python het wil. Zeg dat expliciet bij slide 12.
