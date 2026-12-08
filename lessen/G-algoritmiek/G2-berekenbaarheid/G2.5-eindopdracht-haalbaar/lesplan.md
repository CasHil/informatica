# Lesplan G2.5: Eindopdracht: is dit probleem haalbaar?

| | |
| --- | --- |
| **Code** | G2.5 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G2 Berekenbaarheid (met G1 Complexiteit als stof) |
| **Eindtermen** | G1 (complexiteit van algoritmen: havo klassieke moeilijke problemen herkennen en omgaan met onhaalbare groei, vwo het verschil tussen exponentieel en polynomiaal uitleggen), G2 (berekeningen karakteriseren op verschillende abstractieniveaus; klassieke onberekenbare problemen herkennen) |
| **Niveau** | havo en vwo, met eigen eisen per onderdeel in het beoordelingsmodel |
| **Duur** | 50 minuten; eindopdracht. De les sluit thema G voor het schoolexamen af, samen met het practicum G2.4 |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G2.4 Practicum: een moeilijk probleem aanpakken |
| **Volgende les** | geen les meer in thema G voor het schoolexamen (vwo volgt G1.6 en G3.1 apart) |
| **Voorkennis** | het stopprobleem (G2.3); de Turingmachine en de abstractieniveaus Python, machinetaal en Turingmachine (G2.1, G2.2); haalbaar als "binnen de tijd die je wilt wachten", 10⁹ stappen per seconde, polynomiaal en exponentieel (G1.1, G1.2); alle routes en het aantal routes (G1.3); rugzak, kleuren, kandidaat en nakijken (G1.4); de gulzige regel en de kwaliteit in procenten (G1.5); de meetkaart, de factor en de grens van een minuut (G2.4) |

**Aansluiting op G2.2 en G2.3.** G2.3 geeft het stopprobleem als: er bestaat geen programma `stopt(programma, invoer)` dat voor elk programma en elke invoer zegt of het stopt; het bewijs is `dwars(dwars)` met een tegenspraak; onberekenbaar is iets anders dan te traag; de drie woorden makkelijk, te traag en onmogelijk (M, T, O) staan op G2.3 slide 16. Daar bouw ik op. G2.2 en G2.1 leveren de Turingmachine en de drie abstractieniveaus (Python, machinetaal, Turingmachine). Niet in G2.3 of G2.1 behandeld, en dus alleen als extra (niveau 3): dat onberekenbaar niet van de programmeertaal afhangt (werkblad 3e). Ook "wat wél kan" bij Noor (tijdslimiet, beperkte soorten programma's) komt uit G2.3 opdracht 4b en 6c; wie dat huiswerk niet deed, vindt het op het werkblad terug als vraag 3c.

**Wat G2.4 hier belooft en wat hier staat.** G2.4 heeft beloofd: (1) dat de meetkaart het bewijs is in deze les (casus 2); (2) een extra voorspelling aan het begin voor wie bij het exit-ticket van G2.4 vraag 1 fout had (hieronder, bij Voorkennis activeren); (3) mijlpaal 4 en 5 met de docent als aftekenaar; (4) dat wie de meetkaart niet af heeft, begint met wat er wel is (zie Materiaal: reserve-meetkaart en de regel in de antwoorden).

**De eindopdracht in het kort.** Elke leerling schrijft een advies aan drie opdrachtgevers (Yara, Sam en Noor) en geeft bij elk probleem aan of het haalbaar, te traag of onmogelijk is. Bij Sam gebruikt de leerling de eigen meetkaart uit G2.4. Het advies telt samen met het practicum voor het cijfer van thema G. Het beoordelingsmodel (zeven onderdelen, niveaus, weging, cijfer) staat in de [antwoorden](antwoorden.md); een korte versie voor de leerling staat op het werkblad.

**Nieuwe woorden in deze les.** **Advies** (vier zinnen: soort, cijfers, advies, wat ik niet zeker weet). **Haalbaar**, **te traag** en **onmogelijk** als de drie soorten antwoord op "kan dat?"; "onmogelijk" is hier hetzelfde als **onberekenbaar**. **Haalbaar** is uit G1.1, **heuristiek** en **kwaliteit** uit G1.5, **meetkaart**, **factor** en **grens** uit G2.4, **stopprobleem** uit G2.3.

Wat deze les niet doet: nieuwe stof. Geen nieuwe onberekenbare problemen, geen bewijzen, geen P en NP, geen logica. Alles wat vandaag voorkomt, is eerder geleerd (op werkblad 3e na, een extra vraag); nieuw is dat de leerling het zelf op een rij zet en onderbouwt.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een probleem **indelen** (begrijpen) als haalbaar, te traag of onmogelijk, en die keuze met één reden onderbouwen. Je laat het zien door bij drie problemen de soort en een reden op te schrijven;
2. met de eigen meetkaart (of een rekensom met 10⁹ stappen per seconde) **uitrekenen** (toepassen) of een probleem van een gegeven grootte haalbaar is, en daarop een aanpak kiezen: alles proberen of een gulzige regel. Je laat het zien door bij casus 2 een tijd met eenheid op te schrijven;
3. een advies **schrijven** (creëren) dat zegt wat de leerling gemeten heeft, wat hij adviseert en wat hij niet zeker weet. Je laat het zien door bij elke casus een advies van vier zinnen te schrijven, met een zin over wat je niet zeker weet.

Waarom dit ertoe doet: wie een probleem krijgt, moet voor hij begint kunnen zeggen of een computer het kan, of het te lang duurt, of het nooit kan. Dat bespaart weken werk en voorkomt dat iemand een belofte doet die niet waar te maken is.

De doelen komen op slide 5, na de ontdekking: de leerlingen hebben de drie soorten dan zelf gevonden. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

Dit is een eindopdracht en wijkt af van het lesmodel: de instructie duurt 17 minuten, het schrijven 25. Het lesmodel noemt 10 tot 15 minuten zelfstandig werken; hier is het langer omdat de leerlingen een eindproduct maken dat meetelt, en de uitleg is niets anders dan het ophalen van wat ze eerder leerden.

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over het stopprobleem, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4 | Vijf situaties, één voor één: "kan dat?" met A, B of C | Kiest, zegt waarom, ziet de indeling |
| 0:09 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:10 | Uitleg, voordoen | 6 | Bouwt een advies in vier zinnen op, één klik per zin | Leest mee, zegt de vraag bij elke zin |
| 0:14 | Controle 1 | 7 | Wisbordvraag: haalbaar of niet | Schrijft, steekt op |
| 0:15 | Controle 2 | 8 | Wisbordvraag: de rekensom | Schrijft, steekt op |
| 0:16 | Controle 3 | 9 | Wisbordvraag: een eerlijke slotzin | Schrijft, steekt op |
| 0:17 | Opzet | 10, 11 | Legt de drie vragen, de planning en de beoordeling uit | Pakt meetkaart en werkblad |
| 0:20 | Eindopdracht | 12 | Zet de klok, tekent mijlpaal 4 af met regelvragen, loopt rond | Schrijft het advies voor Yara, Sam en Noor |
| 0:45 | Afsluiting | 13, 14 | Exit-ticket, inleveren, afronding van thema G | Vult het briefje in, levert in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 6: 4 minuten, waarin de klas bij elke zin de vraag zegt.

Tijdsom: 3 (voorkennis) + 6 (ontdekken) + 1 (doelen) + 4 (voordoen) + 3 (controle 1, 2, 3) + 3 (opzet) + 25 (eindopdracht) + 5 (exit-ticket 4 en afronding 1) = 50 minuten.

Loopt de les uit: de vijfde situatie op slide 3 (de rugzak met 60 voorwerpen) valt weg; de klas heeft de drie soorten dan al gezien. Daarna kort ik de opzet in (slide 10 en 11 samen in twee minuten). Controle 1 tot en met 3 en het exit-ticket sla ik nooit over. Wie om 0:44 niet klaar is, levert in wat er staat, met de zin bij casus 3 als eerste die mag wegvallen; wat mist, is huiswerk (maximaal 15 minuten, de volgende schooldag inleveren).

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit G2.3: kan één programma van elk programma zeggen of het stopt? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (nee, dat is bewezen onmogelijk).
- Wie A (ja, met genoeg geheugen) kiest, denkt dat het een kwestie van geheugen is.
- Wie C (ja, maar het duurt jaren) kiest, verwart onmogelijk met te traag. Dat verschil is het onderwerp van vandaag.
- Wie D (dat weet nog niemand) kiest, weet niet dat het bewezen is.
- Vervolgvraag, mondeling: "Wat is dan het verschil met een probleem dat veertig jaar duurt?" Laat de vraag hangen: het wordt de ontdekking.
- Tweede vraag, mondeling, uit G1.4 (een eerdere unit): "Een rugzak met 20 voorwerpen: hoeveel rugzakken zijn er om te proberen?" Goed: 2 tot de 20, ongeveer een miljoen. Dat heb ik straks nodig bij casus 2. Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen.

Terwijl de klas schrijft, geef ik de leerlingen die bij het exit-ticket van G2.4 vraag 1 fout hadden een briefje: "Een rondreis met 12 steden duurt 3 minuten. 13 steden?" (36 minuten). Zij schrijven het antwoord op de achterkant van hun bordje, in stilte, zonder dat de rest het hoort. Ik loop er in de eerste twee minuten langs.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Dezelfde vraag "kan dat?" heeft drie soorten antwoord: haalbaar, te traag, onmogelijk (zelf ontdekt) | Nog geen advies, geen cijfers |
| 1 | 6 | Een advies in vier zinnen: soort, cijfers, advies, wat ik niet zeker weet | Geen nieuwe soorten problemen |

Er is bewust maar één nieuw idee naast de ontdekking: de vorm van het advies. De rest is het op een rij zetten van wat de leerlingen weten.

**Ontdekken (slide 3 en 4, 6 minuten).**

1. Slide 3, klik 0: "Situatie 1: het hoogste getal zoeken in een lijst van een miljoen getallen. Kan een computer dat? A: ja, in seconden. B: ja, maar het duurt jaren. C: nee, nooit voor elk geval." Iedereen schrijft een letter. Bordjes omhoog.
2. Als de klas verdeeld is, zeggen een leerling met A en een leerling met B hun reden. Dan klik ik: de situatie valt in het vak.
3. Zo vijf keer. Het volgende is de verrassing: situatie 4 (twee gelijke scores in 100 000, alle paren vergelijken) klinkt als B maar is A (5 seconden). En situatie 3 (stopt elk programma?) is C, hoeveel jaar je ook wacht.
4. Slide 3, klik 5: "Wat is het verschil tussen B en C?" De klas zegt: bij B kan het in principe wel, bij C kan het nooit.
5. Slide 4: de namen. A is haalbaar, B te traag, C onmogelijk (onberekenbaar).

Bij de situaties op slide 3 let de klas op hoeveel stappen het zijn en hoe snel de computer is; de leerling die het verschil tussen B en C zegt, verklaart het.

**Verbinding:** op slide 4 verbind ik de drie vakken met het practicum van G2.4 (de grens van een minuut is het verschil tussen haalbaar en te traag) en met G2.3 (onmogelijk, hoe snel de computer ook is): de vorige lessen naar vandaag.

Ik zeg tot slide 4 niets over de namen. Vragen die helpen: "Hoe kom je daaraan?", "Hoeveel stappen is dat?", "Wat zou er veranderen met een computer die duizend keer zo snel is?"

## Voordoen (hardop denken)

**Slide 6, 4 minuten.** Een advies voor Daan, die een toetsrooster met 40 vakken wil. Eén klik per zin. Ik zeg steeds eerst de vraag, dan de zin.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Wat voor probleem is dit? Vakken met dezelfde leerlingen mogen niet op hetzelfde tijdstip: dat is het kleurprobleem uit G1.4. Dit kost te veel om alles te proberen. Dat zeg ik meteen, in de eerste zin." |
| 2 | "Wat kost het? Ik reken. Vijf tijdstippen en veertig vakken: 5 tot de 40ste, ongeveer 9 maal 10 tot de 27 roosters. Een computer doet 10 tot de 9 per seconde. Dat is ongeveer 3 maal 10 tot de 11 jaar. Een cijfer, geen gevoel." |
| 3 | "Wat adviseer ik? Een gulzige regel: elk vak het eerste tijdstip dat nog vrij is. Dat is snel." |
| 4 | "Wat weet ik niet? Ik heb niet gemeten hoe goed die regel is, en ook niet of hij met 5 tijdstippen altijd een rooster vindt. Dat schrijf ik op, want Daan beslist erop." |

Ik zeg erbij: "In jullie advies staat hetzelfde: soort, cijfers, advies, wat je niet zeker weet. Bij onmogelijke problemen is zin 3 anders: dan adviseer je wat wél kan."

## Begeleide inoefening en controle van begrip

Drie controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort; pas daarna begint het schrijven. Daarvoor kwam al de ophaalvraag (slide 2) en de drie keuzes met A, B, C van de ontdekking, waar ik ook iedereen liet antwoorden.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | 50 pakketten wegen: past het in de bakfiets? | A (haalbaar: 50 keer optellen) | 1 | Slide 3: wat moet je doen, en hoeveel stappen? Controleren is iets anders dan de beste kiezen |
| 2 | 8 | 5 × 10⁹ stappen, 10⁹ per seconde: hoe lang? | C (5 s) | 2 | Op het bord 5 000 000 000 : 1 000 000 000 |
| 3 | 9 | Welke slotzin hoort bij een eerlijk advies? | B (ik heb op drie kaarten gemeten; bij 20 adressen weet ik het niet) | 3 | Slide 6 klik 4 terug: "Wat moet Daan nog weten voordat hij beslist?" |

**Ik doe, wij doen, jij doet.** Ik doe: het advies voor Daan (slide 6). Wij doen: de controles en de ontdekking, waar de klas elke keer meedoet en ik de redenen laat zeggen. Jij doet: de eindopdracht.

Wat de foute antwoorden betekenen:

- Moment 1, B (te traag): de leerling ziet "pakketten" en "bakfiets" en denkt aan het rugzakprobleem. Hier hoef je niet te kiezen, alleen op te tellen en te vergelijken. C (onmogelijk): ziet het niet als rekenprobleem. D (dat weet je pas na meten): weet niet dat je dit uit de aard van het probleem kunt zeggen.
- Moment 2, A (0,005 s): deelt andersom. B (5000 s): rekent met 10⁶ stappen per seconde. D (50 jaar): vergelijkt met het rugzakprobleem en rekent niet.
- Moment 3, A of C: doet alsof drie metingen een bewijs zijn (G2.4, controle 4). D: denkt dat een snellere computer het oplost (G2.4: 1000 keer sneller is tien voorwerpen erbij).

## Zelfstandig werken

**Slide 12, 25 minuten.** Alleen starten als moment 1 en 2 goed gingen. Gingen ze slecht, dan doe ik casus 1 klassikaal en de leerlingen beginnen bij casus 2.

De instructie telt mee in de 25 minuten. Slide 10 (drie vragen) toont het wat en de hulp; de rest zeg ik:

- Wat: de drie casussen op het werkblad (Yara, Sam, Noor), in het eigen spoor en niveau.
- Hoe: alleen; je schrijft je eigen advies. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: 25 minuten, met de timer op slide 12.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: je levert het advies in en het telt mee voor het cijfer (dit is een eindopdracht, zie hierboven). Tijdens het rondlopen geef ik opmerkingen, geen cijfer.
- Klaar: de inleverlijst nalopen.

Elke leerling schrijft zijn eigen advies op het werkblad; zie ook de planning daar. Mijlpaal 4: het advies heeft cijfers (docent, bij casus 2, met een regelvraag aan elke leerling). Mijlpaal 5: ingeleverd om 0:44.

| Casus | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 Yara | vastzetting | 100 000 scores, alle paren: haalbaar met de rekensom | in de les | in de les, plus 1 miljoen scores | 4 (vwo 5) |
| 2 Sam | synthese | Rondreis langs 20 adressen of lading van 50 pakketten, met de eigen meetkaart | in de les | in de les, plus 2d (1000 keer sneller); 2e (n × n) is huiswerk | 10 (vwo 11) |
| 3 Noor | verdieping | Een app die van elk programma zegt of het stopt: onmogelijk | in de les | in de les, met het bewijs in eigen woorden | 7 (vwo 8) |
| Nalopen | – | Inleverlijst: bij elke casus de vier zinnen, eenheden erbij | in de les | in de les, tijdens het schrijven al afvinken | 4 (vwo 1) |

Het lijkt veel, en het is krap. Daarom heeft elke casus een schrijfframe met de beginzinnen, en staan de hulpgetallen (faculteiten, machten van twee) op het werkblad, zodat niemand 19! met de hand hoeft uit te rekenen. Wie casus 2 in tien minuten klaar heeft, is op schema; wie langer doet, schrijft casus 3 korter (alleen de eerste twee zinnen).

Tijdbewaking: 0:24 "Wie is aan casus 2 begonnen?" 0:30 "Staat er in casus 2 een getal met een eenheid?" 0:36 "Noor: wat kan er wél?" 0:41 "Inleverlijst. Staat bij elke casus een zin over wat je niet zeker weet?" 0:44 "Handen van het toetsenbord, inleveren."

Wie bij een controlemoment onder de balk zat, werkt de eerste minuten met mij aan casus 1 (de makkelijkste) en gaat daarna zelfstandig verder. Naast de regelvragen geef ik opmerkingen over de aanpak, geen cijfer: "Hoe controleer je dat?" bij casus 1 en 2, "Waarom is dit onmogelijk en niet te traag?" bij casus 3.

**Mijlpaal 4: regelvragen.** Elke leerling krijgt één vraag over casus 2 tijdens het schrijven: "Hoe kom je aan dit getal?", "Wat gebeurt er met de tijd als je computer twee keer zo snel is?", "Waarom de gulzige regel en niet alles proberen?", "Waar komt dit percentage vandaan?" (de meetkaart). Het antwoord noteer ik met een niveau van 0 tot 3 op mijn lijst (zie de antwoorden).

**Huiswerk.** Havo: alleen voor wie het advies niet af had om 0:44: afmaken, ongeveer 10 minuten. Vwo: casus 2 vraag 2e (ongeveer 5 minuten), en wie niet af was maakt af, samen ongeveer 15 minuten. Inleveren de volgende schooldag. Wat daarna binnenkomt, beoordeel ik als gewoon; wat niet binnenkomt, krijgt bij die onderdelen niveau 0.

## Afsluiting (exit-ticket)

**Slide 13, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur, direct na het inleveren van het advies:

1. Een app moet van elk programma zeggen of het stopt. Haalbaar, te traag of onmogelijk? (doel 1: onmogelijk)
2. Bij n = 30 duurt het 3 uur en elke stap erbij is twee keer zoveel. Hoe lang bij n = 33? (doel 2: 24 uur, want drie stappen = 8 keer zoveel)
3. Schrijf de slotzin van een advies over een probleem dat je niet volledig hebt gemeten. (doel 3: een zin die zegt wat niet gemeten is)

Na de les noteer ik per antwoord het percentage. Vraag 1: onmogelijk … %, te traag … %, haalbaar … %. Vraag 2: 24 uur … %, anders (bijvoorbeeld 9 uur of 6 uur) … %. Vraag 3: slotzin met wat niet gemeten is … %, slotzin zonder voorbehoud … %. Er is geen volgende les in dit thema: ik gebruik de percentages voor de regelvragen en voor een eventueel gesprek met een leerling, niet voor het begin van een volgende les. Na de les sorteer ik op vraag 1: wie "te traag" schrijft, verwart onmogelijk met te traag en krijgt bij onderdeel 5 een vraag extra tijdens de regelvragen. Dit briefje telt niet voor het cijfer; het is mijn controle op de doelen, en een leidraad voor wie ik nog een gesprek geef.

**Slide 14, 1 minuut.** Afronding: thema G is hiermee af. "Wat kan, wat kan niet, wat kost het?" Geen belofte over een volgende les in dit thema. Wie vwo doet, volgt G1.6 (P en NP) en G3.1 (logica) apart; ik noem ze alleen bij naam als een leerling erom vraagt.

## Differentiatie havo/vwo

- **Havo:** casus 1 met de rekensom (5 seconden) en het woord haalbaar; casus 2 met de eigen meetkaart: de tijd voor 20 adressen of 50 pakketten, de gulzige regel met de gemeten kwaliteit en zin 4; casus 3 met "bewezen onmogelijk, ook niet met snellere computers" en wat wél kan. Een rekenmachine mag.
- **Vwo:** daarnaast bij casus 1 het vervolg met 1 miljoen scores (honderd keer zoveel tijd: kwadratisch, polynomiaal) tegenover de rugzak (tien erbij is 1024 keer zoveel: exponentieel); bij casus 2 waarom een snellere computer niet helpt (1000 keer sneller geeft tien voorwerpen of twee steden erbij) en (als huiswerk, 2e) het verschil in groei tussen de gulzige regel (n × n) en alles proberen ((n−1)! of 2ⁿ); bij casus 3 de bewijsgedachte in eigen woorden.
- **Sneller klaar (beide):** de verbetering uit G1.5 (kruisingen weghalen) of een tweede gulzige regel noemen bij casus 2 en zeggen wat je daarvan nog niet weet; of een vierde probleem verzinnen en indelen.
- **Meer steun nodig:** het werkblad heeft schrijfframes met beginzinnen per casus. Wie de meetkaart niet af heeft, gebruikt de reserve-meetkaart (antwoorden) en kan daarmee hoogstens niveau 2 halen bij onderdeel 4; de onderdelen 1 en 2 (practicum) blijven bij wat de leerling zelf heeft gedaan.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Haalbaar | haalbaar | Het lukt binnen de tijd die je wilt wachten | 5 × 10⁹ paren vergelijken: 5 seconden | De beste route langs 25 steden |
| Te traag | te traag | Het kan in principe, maar alles proberen duurt jaren | De beste rugzak met 60 voorwerpen | Een lijst van een miljoen getallen doorlopen |
| Onmogelijk | onmogelijk (ook: onberekenbaar) | Er is geen programma voor, hoe snel de computer ook is | Het stopprobleem | Een berekening die een week duurt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Onmogelijk is hetzelfde als te traag; met snellere computers komt het wel | Antwoord C bij de ophaalvraag, "te traag" bij exit-vraag 1 | Op slide 4 het verschil tussen B en C laten zeggen | De ontdekking: situatie 2 en situatie 3 naast elkaar; een snellere computer schuift B een paar stappen op, C verandert niet | Hypothese |
| Moeilijk betekent altijd exponentieel of onmogelijk | Noemt bij Yara "te traag" | Op slide 3 situatie 4 laten voorspellen vóór het klikt | Situatie 4: alle paren zijn veel stappen, maar kwadratisch groeit nog haalbaar | Hypothese |
| Controleren is net zo moeilijk als het beste vinden | Antwoord B bij controle 1 | Bij controle 1 eerst vragen: moet je kiezen of alleen nakijken? | G1.4: nakijken van één kandidaat is makkelijk, de beste kiezen niet | Hypothese |
| Een meting op drie kaarten bewijst dat de regel goed is | Antwoord A of C bij controle 3 | In zin 4 van het voorbeeldadvies laten horen wat niet gemeten is | G2.4, controle 4: een meting is geen garantie | Hypothese |
| Een heuristiek is geen oplossing | "Dan is het probleem dus niet opgelost" | Een heuristiek een duidelijke regel noemen (slide 4) | Een heuristiek lost het probleem op voor gebruik, niet voor het bewijs dat het de beste is | Hypothese |
| Het stopprobleem komt door een slecht programma | Zegt "dat moet je beter schrijven" (casus 3) | Bij de ophaalvraag zeggen dat het bewezen is | Het is bewezen dat geen enkel programma het kan, niet dat nog niemand het goed genoeg schreef | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- G2.5` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md): één per leerling, met de drie casussen, de hulpgetallen, schrijfframes, de planning, de inleverlijst, het logboek en de korte versie van de beoordeling. [Antwoorden](antwoorden.md): modelantwoorden per casus voor beide sporen en beide niveaus, het volledige beoordelingsmodel met niveaus en weging, het cijfer berekenen, de lijst voor de regelvragen, de reserve-meetkaarten, de regels voor eigen werk en AI-hulp.
- Het schrijfframe en de componenten `Drievakken.vue` (doel 1) en `Advies.vue` (doel 3) dienen de doelen waar ze bij horen.
- De meetkaart van G2.4 bij elke leerling. Wie hem is vergeten of niet af heeft, krijgt de reserve-meetkaart uit de antwoorden (spoor A of spoor B).
- Wisbordjes en stiften, rekenmachines, briefjes voor het exit-ticket, mijn lijst voor de regelvragen. Computers zijn niet nodig; ze mogen, om een som te controleren.
- Alle getallen op de slides en in de antwoorden zijn met Python nagerekend: 24! gedeeld door 10⁹ is ongeveer 6,2 × 10¹⁴ seconden (ongeveer 20 miljoen jaar), 2⁶⁰ ongeveer 36 jaar, 100 000 scores geven 4 999 950 000 paren (ongeveer 5 seconden), 1 miljoen scores 499 999 500 000 paren (ongeveer 500 seconden), 5⁴⁰ ongeveer 9,1 × 10²⁷ roosters (ongeveer 2,9 × 10¹¹ jaar). Het jaartal 1936 bij het stopprobleem (Turing) staat alleen in de slidenotities. Nakijken: de exacte publicatiedatum van dat artikel heb ik niet opgezocht; noem alleen 1936 als bijvoorbeeld.
- Slide 3, 6 en 12 hangen alleen aan het kliknummer (`Drievakken`, `Advies`, `Mijlpalen`): vooruit, terug en direct naar de slide springen geven hetzelfde beeld. De klok op slide 12 is interactief en hangt niet aan het kliknummer: bedien hem in het venster dat de klas ziet.
- `Mijlpalen.vue` staat ook in de map van G2.4 (zelfde bestand). Als een derde les het nodig heeft, verhuist het naar `addon/components/`.
