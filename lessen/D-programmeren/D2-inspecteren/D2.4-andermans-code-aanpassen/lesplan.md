# Lesplan D2.4: Andermans code aanpassen

| | |
| --- | --- |
| **Code** | D2.4 |
| **Domein** | D Programmeren, subdomein D2 Inspecteren en aanpassen |
| **Eindtermen** | D2 (structuur en werking van gegeven programmacomponenten uitleggen, en ze aanpassen na evaluatie) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Opus 5.5; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D2.3 Testen: testgevallen en randen |
| **Volgende les** | D2.5 Herschrijven: zelfde gedrag, betere code |
| **Voorkennis** | eerst kijken, dan sporen, dan benoemen (D2.1); de functiekaart: naam, erin, eruit (D1.19); `print` tegenover `return` (D1.11); een uitbreiding in vier stappen: kopie, eis en test, bouwen, alle tests opnieuw (D1.24); testgevallen in drie soorten (gewoon geval, randgeval, ongeldig) en een test als `assert` (D2.3); verwacht en gekregen (D2.2); `if` zonder `else` (D1.5); een lijst van dictionaries doorlopen (D1.17) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een onbekend programma van 30 tot 50 regels **verkennen** (analyseren): het uitvoeren, en per functie een functiekaart invullen (erin, eruit, welke functies hij aanroept), zonder elke regel te sporen. Je laat het zien door de functiekaart van elke functie in te vullen;
2. bij een wens in welke functie en na welke regel de verandering moet komen **aanwijzen** (toepassen), en dat uitleggen met wat de regels ervoor en erna doen. Je laat het zien door functie en regel te noemen en te zeggen wat de regels ervoor en erna met `bedrag` doen;
3. een kleine verandering **doorvoeren** (toepassen) met de tests als vangnet: eerst de bestaande tests uitvoeren, de nieuwe test uit de wens opschrijven, één ding veranderen en alle tests opnieuw uitvoeren. Je laat het zien door de tests vóór en na de verandering uit te voeren en de nieuwe test uit de wens op te schrijven.

Waarom dit ertoe doet: bijna niemand begint met een leeg bestand. Je krijgt het programma van een klasgenoot, een voorbeeld van internet, of je eigen code van een half jaar geleden. Eindterm D2 vraagt dat je gegeven code kunt aanpassen. Wie verandert zonder te begrijpen, maakt iets stuk wat hij niet ziet. Wie eerst verkent en de tests als vangnet gebruikt, kan een programma aanpassen dat hij niet zelf heeft geschreven.

De doelen komen op slide 6, na de puzzel met de drie plekken. Dat is een bewuste keuze: de leerlingen merken eerst zelf dat dezelfde twee regels op drie plekken drie uitkomsten geven. De slide toont per doel het werkwoord en het criterium.

Wat al bekend is en wat nieuw is. In D1.24 hebben de leerlingen hun eigen programma uitgebreid in vier stappen: **kopie, eis en test, bouwen, alle tests**. Die vier stappen blijven. Nieuw is dat de code niet van henzelf is. Daarom komen er twee stappen vóór: **verkennen** en **de plek zoeken**. Nieuw is ook dat de computer de tests uitvoert: de asserts uit D2.3 staan al onder het programma.

Vaste woorden in deze les: de **wens** is wat het programma erbij moet kunnen (in het practicum heette dat een uitbreiding met een eis; ik zeg erbij dat een wens pas een eis is als je hem kunt testen). **Verkennen** is uitvoeren en kijken (D2.1) tot je van elke functie de functiekaart hebt. De **plek** is de functie en de regel waar de verandering komt. Het **vangnet** zijn de tests die er al zijn: ze vangen je op als je iets stukmaakt. **Sporen**, **functiekaart**, **gewoon geval**, **randgeval**, **verwacht** en **gekregen** zoals in D2.1 tot en met D2.3.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over alle tests opnieuw, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Laat een wens en drie plekken zien, turft de stemmen, voert daarna per plek de tests uit | Kiest een plek, voorspelt welke tests misgaan, zegt waarom plek C wel werkt |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 7 | Verkent hardop het hele programma: uitvoeren, dan de functiekaarten | Vult de kaarten van `totaal` en `prijs` in |
| 0:15 | Controle van begrip 1 | 8 | Wisbordvraag over de kaart van `bon` | Schrijft, steekt op |
| 0:17 | Voordoen (stap 2) | 9 | Zoekt hardop de plek voor de groepskorting | Zegt bij elke klik welke functie het is |
| 0:21 | Controle van begrip 2 | 10 | Wisbordvraag: welke functie verander je? | Schrijft, steekt op |
| 0:23 | Voordoen (stap 3) | 11 | Bouwt de groepskorting: tests, één verandering, alle tests | Voorspelt welke test nog niet klopt |
| 0:27 | Controle van begrip 3 | 12 | Wisbordvraag: een oude test klopt niet meer | Schrijft, steekt op |
| 0:29 | Begeleide inoefening, controle 4 | 13 | Eerste test op het bord, daarna loslaten; laat de verkeerde en de goede plek zien | Werkblad opdracht 1 |
| 0:35 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is 4 minuten (slide 7, 9 en 11), en elk stuk eindigt met een wisbordvraag of een opdracht.

Tijd: 3 + 7 + 1 + 4 + 2 + 4 + 2 + 4 + 2 + 6 + 10 + 5 = 50 minuten.

Loopt de les uit: op slide 4 klik ik plek A en B dan zonder voorspelronde door en vraag ik alleen bij plek C door. Scheelt dat te weinig, dan kort ik het zelfstandig werken in tot 7 minuten: opdracht 3 (havo) en opdracht 4 (vwo) worden dan helemaal huiswerk. Controle 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit het practicum (D1.24): je hebt een uitbreiding gebouwd en hij werkt. Welke tests doe je nu? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (alle tests, ook de oude).
- Wie A kiest (alleen de nieuwe test), is vergeten wat er in D1.24 gebeurde: een uitbreiding die zelf goed werkte, maakte een oude test fout.
- Wie C kiest, gelooft een programma dat bij één voorbeeld werkt (de misconceptie van D2.3).
- Wie D kiest, haalt soorten testgevallen en momenten door elkaar: randgevallen zijn belangrijk, maar na een verandering doe je alles.
- Vervolgvraag, mondeling: "Wie voerde die tests in het practicum uit?" Jijzelf, met de hand. "En sinds vorige les?" De computer, met `assert`.
- Brug: "In het practicum was het jouw programma. Je wist waar alles stond. Vandaag krijg je het programma van iemand anders."
- Tweede vraag, mondeling, uit D1.17 (een lijst van dictionaries doorlopen), als traceervraag omdat dit een programmeerles is. Op het bord: `groep` is een lijst met twee personen, Sam van 30 en Lot van 8, elk een dictionary met een `leeftijd`; daaronder `som = 0`, `for persoon in groep:` en `som = som + persoon["leeftijd"]`. "Wat is `som` na de lus?" Goed: 38. Ik wacht minstens drie seconden en kies een leerling met een naamstokje; een tweede leerling zegt het antwoord in eigen woorden na.
- Wie 30 of 8 zegt, ziet maar één persoon: de lus loopt de hele lijst af. Wie deze lus niet kan nalopen, kan nog geen functie als `totaal` lezen. Dan loop ik de lus eerst met de klas na voordat ik slide 3 laat zien.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Dezelfde regels doen op een andere plek iets anders: je kunt de plek niet kiezen zonder te weten wat de regels eromheen doen (zelf ontdekt) | Nog geen aanpak, nog niet het hele programma |
| 1 | 7 | Verkennen: eerst uitvoeren, dan van elke functie de functiekaart. Je hoeft niet elke regel te snappen | Geen regel voor regel sporen van het hele programma. Geen programma's over meer bestanden |
| 2 | 9 | De plek zoeken: van de wens naar de functie die erover gaat (volg de aanroep), en pas dan sporen, alleen die functie | Geen zoekfunctie van de editor als trucje los van begrip; ik noem hem één keer |
| 3 | 11 | Veranderen met een vangnet: de bestaande tests eerst, de nieuwe test uit de wens, één kleine verandering, alle tests opnieuw | Niets opknappen wat je tegenkomt (D2.5). Geen versiebeheer (P.4): de kopie is een bestand met een nieuwe naam, zoals in D1.24 |

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3: de functie `prijs` van zwembad De Plons, geschreven door Sam. De wens: kinderen onder de 4 zijn gratis. De twee nieuwe regels staan er al; alleen de plek ontbreekt. Dertig seconden, één letter op het wisbordje: A, B of C. Ik turf en zeg niet wat goed is. Veel leerlingen kiezen A ("eerst kijken of het gratis is").
2. Slide 4, de tests. Vijf tests: drie die Sam al had en twee nieuwe voor de wens. Vóór elke klik: "Welke tests gaan mis op deze plek?" De leerlingen schrijven het mee op het werkblad (opdracht Ontdekken b). De klas let op de lijst met tests: welke worden rood, en welk getal komt er dan uit?
3. Klik 1, plek A: de drie oude tests kloppen, de twee nieuwe niet. Een kind van 3 betaalt 4 euro. "Hoe kan dat? De regel staat er toch?" Een leerling spoort hardop: `bedrag` wordt 0, en de regel erna maakt er weer 4 van.
4. Klik 2, plek B: vier tests kloppen. Een kind van 3 met een pas betaalt −1 euro: het zwembad betaalt de peuter. Ik laat dat even hangen.
5. Klik 3, plek C: alle vijf goed.
6. Een leerling zegt in eigen woorden waarom C werkt en wat je moest weten om dat te zien. Daarna pas slide 5 met de zin "Eerst begrijpen, dan pas veranderen".

**Verbinding:** op slide 11 zeg ik hardop dat de vier stappen uit het practicum (D1.24) hier terugkomen, met verkennen en de plek zoeken ervoor (van de vorige les naar deze les). Op slide 9 koppel ik de functiekaart van slide 7 aan de plek in de code (van weergave naar weergave).

Ik zeg tot slide 5 niets over een aanpak. Wie C koos omdat "het onderaan hoort", vraag ik: "Is onderaan altijd goed?" Dat antwoord komt bij opdracht 1 terug: daar is onderaan fout.

## Voordoen (hardop denken)

Het programma staat op het werkblad, met regelnummers: 46 regels, drie functies, de tests van Sam en het hoofdprogramma. Op de slides staat steeds alleen het stuk waar ik over praat. Ik loop de code regel voor regel na en zeg de waarden hardop (bij `totaal` wordt `som` 5, dan 9, dan 9). Haakt een leerling af, dan ga ik terug naar de functiekaart, laat ik een leerling de eerste ronde van de lus met de waarden van de eerste persoon nalopen, en ga ik daarna pas verder.

**Slide 7, 4 minuten. Verkennen.**

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Dit programma heb ik niet geschreven. Ik ga er niets aan veranderen voor ik weet wat elk deel doet." |
| 1 | "Eerst uitvoeren. Ik zie een bon met drie namen en een totaal. Bovenaan staat Alle tests geslaagd: er zitten dus tests in, en ze kloppen." |
| 2 | "Dan kijken, zoals in D2.1. Waar begint het? De regels met def slaat Python op. Regel 29 draait als eerste: de lijst familie. Dan de tests van Sam, regel 36 tot en met 43; daarom stond Alle tests geslaagd bovenaan. Regel 46 is het hoofdprogramma: het roept bon aan met de lijst familie." |
| vóór 3 | "Vul op je werkblad de kaart van totaal en van prijs in. Erin, eruit. Eén minuut." |
| 3 | "bon: erin gaat een lijst met personen. Eruit komt niets: hij print. Hij roept prijs en totaal aan." |
| 4 | "totaal: erin dezelfde lijst, eruit één getal. Hij roept prijs aan, voor elke persoon één keer." |
| 5 | "prijs: erin een leeftijd en of iemand een pas heeft, eruit een bedrag. Hij roept niemand aan." |
| na 5 | "Ik heb nog geen enkele regel gespoord. Ik weet nu wát elk deel doet, nog niet hóé. Dat is genoeg om de weg te vinden." |

**Slide 9, 4 minuten. De plek zoeken.** De wens: een groep van 5 of meer personen krijgt 3 euro korting op het totaal.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Waar zou jij beginnen te zoeken? Niet bij regel 1. Ik begin bij wat ik op het scherm zie veranderen." |
| 1 | "De wens gaat over het totaal. Op de bon staat de tekst Totaal. Die zoek ik in de code: regel 27, in bon. Maar bon rekent daar niet. Hij print wat totaal teruggeeft." |
| 2 | "Dus ik volg de aanroep. De functie totaal maakt het getal. Daar moet ik zijn." |
| 3 | "Nu pas spoor ik, en alleen deze vijf regels. De familie: 5, 4 en 0. som wordt 5, dan 9, dan 9. Regel 17 geeft 9 terug. Dat klopt met de bon." |
| 4 | "De korting gaat over de hele groep, niet over één persoon. Dus niet in de lus. Na de lus, als de som klaar is, en vóór de return." |

Vóór klik 1 en klik 2 zegt de klas welke functie het is; daarna klik ik. Een leerling verklaart waarom het die functie is. De zoekfunctie van de editor (Ctrl+F) noem ik bij klik 1: handig om de tekst `Totaal` te vinden, maar hij zegt niet of je op de goede plek bent.

**Slide 11, 4 minuten. Veranderen met een vangnet.**

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Eerst voer ik uit wat er al is. Twee tests voor totaal, allebei goed. Het werkte dus voordat ik begon. Gaat er straks iets mis, dan ligt het aan mij. En ik bewaar een kopie, zoals in het practicum." |
| vóór 1 | "De wens zegt: vanaf 5 personen. Welke twee groepen test ik?" De klas noemt de rand: 4 en 5. |
| 1 | "Vier volwassenen: 24, geen korting. Vijf volwassenen: 30 min 3 is 27. Dat haal ik uit de wens, niet uit de code. De laatste klopt nog niet. Logisch: de korting is nog niet gebouwd. Ik weet nu wel dat mijn test een fout kan vinden." |
| 2 | "Nu de verandering. Twee regels, na de lus. Verder raak ik niets aan. De naam som zou ik zelf anders kiezen, maar dat is een andere klus." |
| 3 | "Alle tests opnieuw, ook de oude. Vier keer goed. De wens werkt en ik heb niets stukgemaakt." |

Bij deze demo voorspelt de klas welke test niet klopt, let ze op de lijst met tests en verklaart een leerling na klik 1 waarom die ene test rood is.

Slotzin: "Zes stappen: verkennen, de plek zoeken, en dan de vier uit het practicum. Kopie, eis en test, bouwen, alle tests."

## Begeleide inoefening en controle van begrip

Vier controlemomenten na de uitleg. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Na elke vraag wacht ik minstens drie seconden, en bij een mondelinge vervolgvraag geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort voordat het zelfstandig werken begint. (De stemming op slide 3 is ook een wisbordronde, maar telt niet als controle: hij komt vóór de uitleg.)

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Wat komt er uit `bon(groep)`? | C (niets, hij print de bon) | 1 | Terug naar slide 7, klik 3; een leerling wijst op het werkblad aan waar in `bon` een `return` staat (nergens) |
| 2 | 10 | Een pas moet 2 euro korting geven. Welke functie verander je? | A (`prijs`) | 2 | Terug naar slide 9: samen vanaf de bon de aanroep volgen tot de functie die het bedrag maakt |
| 3 | 12 | De nieuwe test klopt, een oude test niet meer. Wat doe je? | B (nalopen wat mijn verandering nog meer raakt) | 3 | Terug naar slide 4, klik 2: daar klopte de nieuwe test en was het programma toch fout |
| 4 | 13 | Na welke regel zet je de twee nieuwe regels? Schrijf ook de test op voor een senior met een pas | na regel 6 (na regel 4 is ook goed); `prijs(70, True) == 4` | 2, 3 | Samen `prijs(70, True)` sporen met de regels op de verkeerde plek, daarna pas de demo |

**Begeleide inoefening (slide 13, 6 minuten), werkblad opdracht 1.** De wens: wie 65 jaar of ouder is, betaalt 5 euro. Een pas geeft ook dan 1 euro korting.

- 1a, welke functie: de klas roept het (`prijs`). En de eerste test, een gewoon geval, vul ik op het bord in: `prijs(70, False)`, verwacht 5 (ik doe, jullie helpen).
- 1b, de andere drie tests: in tweetallen (wij doen). De rand bij 65 is een paar: 64 en 65. De vierde test is de senior met een pas.
- 1c, de plek: alleen (jij doet).
- Daarna controle 4 op het wisbordje, en dan pas de demo. Klik 1: de regels staan onderaan, net als de regels voor gratis. Vier nieuwe tests, één klopt niet: de senior met een pas betaalt 5. Klik 2: de regels na regel 6. Alles goed. "Vorige keer was onderaan goed. Nu niet. Waarom?" De regel voor gratis moest de pas overschrijven; de regel voor senioren moet vóór de pas komen.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A: de leerling denkt dat `bon` het totaal teruggeeft omdat hij het laat zien. `print` tegenover `return` (D1.11).
- Moment 1, antwoord D: bijna hetzelfde; de leerling ziet tekst op het scherm als iets wat eruit komt.
- Moment 1, antwoord B: de leerling verwart `bon` met een functie die een lijst maakt; hij heeft de kaart niet ingevuld.
- Moment 2, antwoord C: de leerling zoekt de plek waar hij het resultaat ziet, niet waar het gemaakt wordt.
- Moment 2, antwoord B: de leerling denkt dat alles met geld in `totaal` zit. `totaal` telt alleen op.
- Moment 2, antwoord D: de leerling verwart de gegevens (wie heeft een pas) met de regel (wat een pas waard is).
- Moment 3, antwoord A of D: de leerling ziet een test die niet klopt als een probleem van de test. Een test verander je alleen als de wens de eis verandert.
- Moment 3, antwoord C: de leerling vindt de nieuwe test genoeg.
- Moment 4, "na regel 10" of "na regel 8": de leerling doet de vorige verandering na. Dan betaalt een senior met een pas 5 euro.
- Moment 4, verwacht 5 bij de senior met een pas: de leerling heeft de tweede zin van de wens niet gebruikt.

## Zelfstandig werken

**Slide 14, 10 minuten.** Alleen starten als moment 4 goed ging. Anders bouw ik opdracht 2 klassikaal op mijn scherm, en beginnen de leerlingen daarna aan opdracht 3 of 4.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: opdracht 2; daarna havo 3a en 3b, vwo 4a en 4b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, staat hieronder.
- Klaar: opdracht 6.

De computers staan sinds het begin van de les aan, met `zwembad.py` open (zie Materiaal). Zonder computers kan de les op papier: bij opdracht 2 staat een papieren route.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | De wens van opdracht 1 bouwen: kopie, tests erbij, twee regels, alle tests | in de les | in de les |
| 3 | verdieping | Op de bon staat bij 65 jaar en ouder `senior`: verwachte bon opschrijven, plek zoeken, bouwen | 3a en 3b in de les, de rest huiswerk | huiswerk |
| 4 | synthese | Een nieuwe functie `tel_kinderen` met tests, en hem aanroepen in `bon` | extra | 4a en 4b in de les, de rest huiswerk |
| 5 | verdieping | De kindergrens gaat van 12 naar 13: alle plekken vinden, en een test die terecht verandert | extra | huiswerk |
| 6 | synthese | Maandagkorting: een parameter erbij, en alles wat daardoor mee verandert | extra | extra |

Wat de leerling in tien minuten doet.

- **Havo:** opdracht 2: de kopie bewaren (1 minuut), vier tests typen (2 minuten), twee regels typen en uitvoeren (2 minuten), 2e beantwoorden (1 minuut). Samen 6 minuten. Dan opdracht 3a en 3b op papier: de verwachte bon en de plek (4 minuten).
- **Vwo:** opdracht 2 (5 minuten), dan opdracht 4a en 4b: de functiekaart en de tests van `tel_kinderen` (5 minuten).

Huiswerk: havo opdracht 3c tot en met 3e, ongeveer 10 minuten met een computer. Vwo opdracht 3, de rest van opdracht 4 en opdracht 5, ongeveer 30 minuten. Wie thuis geen Python heeft, schrijft de veranderde regels op papier en spoort de tests.

Wie bij moment 4 onder de balk bleef, werkt de eerste minuten met mij aan opdracht 2, de makkelijkste, met de papieren route, en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die bij moment 4 "na regel 10" schreven. Mijn vaste vragen, op het niveau van de aanpak en zonder cijfer: "Heb je de tests uitgevoerd vóór je iets veranderde?", "Welke functie maakt dit getal?", "Wat doen de regels vóór en na jouw plek met `bedrag`?", "Welke tests voer je nu uit?"

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Een functie van zeven regels die de leerlingen nog niet kennen, `bezorgkosten(afstand, spoed)`. De wens: wie binnen 1 kilometer woont, betaalt niets voor bezorgen; spoed kost ook dan 2 euro. Drie vragen op een briefje met naam, inleveren bij de deur:

1. Vul de functiekaart in: wat gaat erin, wat komt eruit? (doel 1; erin een afstand en of het spoed is, eruit de kosten als getal)
2. Na welke regel zet je de nieuwe regels, en waarom daar? (doel 2; na regel 4 of na regel 2: vóór de regels over spoed, want spoed moet er nog bij kunnen)
3. Schrijf één nieuwe test als assert. Welke tests voer je na de verandering uit? (doel 3; bijvoorbeeld `assert bezorgkosten(0.5, True) == 2`; alle tests, ook de oude)

Na de les sorteer ik de briefjes op vraag 2. Wie "na regel 6" schrijft, doet de zwembadles na (daar was onderaan goed) en kijkt nog niet naar wat de regels eromheen doen.

Na de les noteer ik per vraag het percentage: vraag 1 goed … %, fout … %; vraag 2 goed … %, fout … % (waarvan "na regel 6" … %); vraag 3 goed … %, fout … %. Heeft minder dan 80% vraag 2 goed, dan begin ik de volgende les met één extra opgave: een korte functie, waarbij iedereen op een wisbordje zet na welke regel de nieuwe regels komen en waarom daar.

**Slide 16, 1 minuut.** Vooruitblik: het programma van Sam werkt, en je hebt er dingen bij gebouwd. Mooier is het er niet op geworden: de 12 staat er twee keer in, en na vandaag de 65 ook. In D2.5 knap je het op zonder dat het iets anders gaat doen.

## Differentiatie havo/vwo

- **Havo:** een wens bouwen binnen één functie, op een plek die samen is gezocht (opdracht 2), en daarna een tweede wens in een functie die print: de test is dan de bon die je vooraf opschrijft (opdracht 3).
- **Vwo:** doet opdracht 2 sneller en bouwt daarna een wens waarvoor een nieuwe functie nodig is, met eigen tests (opdracht 4). In het huiswerk (opdracht 5) zoekt vwo alle plekken waar één getal terugkomt, en legt uit waarom een test daar terecht verandert.
- **Sneller klaar (beide):** opdracht 6, waar een extra parameter door het hele programma heen doorwerkt.
- **Meer steun nodig:** bij opdracht 2 eerst de papieren route (de functie overschrijven met de nieuwe regels en `prijs(70, True)` sporen), en bij opdracht 3 alleen 3a en 3b.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Overzicht van wat een functie doet | functiekaart | Per functie wat erin gaat, wat eruit komt en wat hij aanroept | De kaart van `totaal`: een lijst erin, een getal eruit, roept `prijs` aan | Een regel voor regel nagelopen functie |
| Waar de verandering komt | plek | De functie en de regel waar de nieuwe regels komen | `totaal`, na de lus en vóór de `return` | De plek waar je het resultaat op het scherm ziet |
| Wat het programma erbij moet kunnen | wens | Een nieuwe eigenschap die pas een eis is als je hem kunt testen | Kinderen onder de 4 zijn gratis | "Maak het mooier" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Ik moet eerst elke regel begrijpen | Begint bij regel 1 te sporen en komt niet aan de wens toe | Op slide 7 zeggen dat ik nog geen regel heb gespoord | Slide 7: de functiekaarten zijn genoeg; sporen doe je alleen in de functie die je verandert | Hypothese |
| De plek is waar ik het resultaat zie | Antwoord C bij moment 2; wil de korting in `bon` bouwen | Slide 9: eerst de klas laten zeggen welke functie het is | Slide 9, klik 1 en 2: volg de aanroep naar de functie die het getal maakt | Hypothese |
| Nieuwe regels horen bovenaan (of onderaan) | Kiest A op slide 3, "na regel 10" bij moment 4 | De puzzel op slide 3 en 4 laten stemmen vóór het antwoord | De puzzel en opdracht 1 naast elkaar: de ene keer is onderaan goed, de andere keer fout. Vraag: "Wat doen de regels erna met `bedrag`?" | Hypothese |
| Mijn nieuwe test klopt, dus het is af | Antwoord C bij moment 3; voert alleen de nieuwe assert uit | Bij slide 11 zeggen dat de bestaande tests eerst komen | Slide 4, plek B: de test voor het kind van 3 klopte, en de peuter met pas kreeg geld toe | Hypothese |
| Een oude test die niet meer klopt, is verouderd | Antwoord A of D bij moment 3; haalt een assert weg | Zeggen dat een test alleen verandert als de wens de eis verandert | Opdracht 5: een test verander je alleen als de wens de eis verandert. Anders heeft de test gelijk | Hypothese |
| Nu ik er toch ben, verbeter ik de rest ook | Hernoemt variabelen van Sam tijdens opdracht 2 | Op slide 11 hardop kiezen om de naam `som` te laten staan | Eén ding tegelijk. Gaat er iets mis, dan weet je niet waardoor. Opknappen is D2.5 | Hypothese |
| Code van een ander is fout als hij anders is dan ik het zou doen | "Dit is raar geschreven, ik begin opnieuw" | Op slide 7 benadrukken dat de tests zeggen of het werkt | De tests zeggen of het werkt. Smaak is geen fout | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D2.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Het programma [`zwembad.py`](zwembad.py) uit deze map (dient doel 1 tot en met 3). Zet het vóór de les klaar op de plek waar de leerlingen bestanden ophalen. Het staat ook met regelnummers op het werkblad.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3 (doel 3, opdracht 2). Welke editor maakt niet uit; Thonny is een voorbeeld. Bij binnenkomst starten de leerlingen de computer en openen ze `zwembad.py`; daarna gaat het scherm omlaag tot het zelfstandig werken. Zonder computers: opdracht 2 heeft een papieren route, en opdracht 3 tot en met 5 kunnen op papier.
- De enige foutmelding in deze les is de `AssertionError` uit D2.3 (antwoorden, opdracht 2). De melding is die van Python 3.11 en nieuwer (nagelopen met Python 3.13 op 2026-12-06). Op Python 3.10 en ouder ontbreekt de regel met dakjes (`^^^^`); de rest is gelijk.
- Slide 4, 11 en 13 gebruiken het gedeelde onderdeel `Vangnet` (uit `addon/components/`, ook gebruikt in D2.5); slide 7 en 9 gebruiken `Plattegrond` uit de map `components/` van deze les. Beide hangen alleen aan het kliknummer: vooruit klikken, terug klikken en direct naar de slide springen geven hetzelfde beeld.
