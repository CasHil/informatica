# Lesplan G1.5: Goed genoeg: heuristieken

| | |
| --- | --- |
| **Code** | G1.5 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G1 Complexiteit |
| **Eindtermen** | G1 (complexiteit van algoritmen: havo klassieke moeilijke problemen herkennen en omgaan met onhaalbare groei, vwo het verschil tussen exponentiële en polynomiale complexiteit uitleggen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G1.4 Meer moeilijke problemen: rugzak, roosters, kleuren |
| **Volgende les** | G1.6 P en NP (alleen vwo); anders G2.1 Wat is rekenen? De Turingmachine |
| **Voorkennis** | 2ⁿ en "tien erbij is 1024 keer zoveel" (G1.1, G1.4); alles proberen en nakijken, het rugzakprobleem met 10 kilo (G1.4); het handelsreizigersprobleem als "kortste ronde langs alle steden" (G1.3); polynomiaal en exponentieel (G1.1); lijsten, dictionaries en een functie met `return` (D1.10, D1.13, D1.16) voor het code-slide en het huiswerk |

**Aanname over G1.2, G1.3 en G1.6.** Van G1.2 en G1.3 neem ik de titels aan uit curriculum.md. Ik neem aan dat G1.3 het handelsreizigersprobleem heeft laten zien als "de kortste ronde langs alle steden" met alles proberen als trage aanpak, en dat dit hier dus een bekend probleem is. De gulzige regel "steeds naar de dichtstbijzijnde stad" ontdekken de leerlingen in deze les zelf; ik neem aan dat G1.3 hem niet heeft gegeven. Als G1.3 hem al had, is slide 6 herhaling en kan de les iets sneller (slide 6 in vier minuten). G1.6 (alleen vwo) komt in de slidenotities één keer voor als vervolg; ik beloof verder niets over wat daar staat. Havo gaat na deze les naar G2.1: de laatste slide is een vraag ("Is alles uit te rekenen?"), geen belofte over een slot in die les.

**Nieuwe woorden in deze les.** **Gulzige regel** (steeds de beste keuze van dit moment, nooit terug). **Heuristiek**: een regel die snel een goede oplossing geeft zonder garantie dat het de beste is. **Kwaliteit** van een oplossing: hoeveel procent langer dan (minimum) of hoeveel procent van (maximum) de beste. **Verbeteren door ruilen**: een kruising weghalen door het stuk ertussen om te keren (de naam 2-opt noem ik niet). **Kandidaat** en **nakijken** zijn uit G1.4.

Wat deze les niet doet: slimme exacte methoden (vertakken en afkappen, dynamisch programmeren), meer heuristieken (genetische algoritmen, simulated annealing), bewijzen dat de gulzige route hooguit een vaste factor slechter is, en P en NP.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een gulzige regel stap voor stap **uitvoeren** (de dichtstbijzijnde nog niet bezochte stad, of het voorwerp met de meeste punten per kilo) en zo een oplossing bouwen (toepassen). Je laat het zien door bij elke stap de gekozen stad of het gekozen voorwerp op te schrijven;
2. **uitrekenen** hoeveel procent langer een route is dan de beste (of hoeveel procent van het beste een rugzak haalt) (toepassen). Je laat het zien door het percentage met de som op te schrijven;
3. **uitleggen** wat het weghalen van een kruising met de route doet en wanneer je stopt met verbeteren (begrijpen). Je laat het zien door dat in twee zinnen op te schrijven.

Waarom dit ertoe doet: bezorgdiensten, roosters en planningen lossen bijna altijd een probleem op waarbij alles proberen onhaalbaar is. Ze gebruiken regels die snel een goede oplossing geven. Wie dat begrijpt, weet ook dat "goed" en "beste" niet hetzelfde zijn, en kan meten hoe goed een oplossing is.

De doelen komen op slide 5, na het zoeken van een ronde: de leerlingen hebben dan zelf al een regel gebruikt. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag: 50 voorwerpen alles proberen, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3 | Geeft de kaart met negen steden en twee minuten | Zoekt een korte ronde, rekent de lengte uit met de tabel |
| 0:07 | Ontdekken | 4 | Bedient de kaart, laat klassenrondes zien, toont de beste | Vertelt welke regel hij volgde |
| 0:10 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1, voordoen | 6 | De gulzige regel, één klik per stad; geeft de namen gulzig en heuristiek | Voorspelt de volgende stad |
| 0:16 | Controle 1 | 7 | Wisbordvraag: waar gaat de regel heen | Schrijft, steekt op |
| 0:17 | Uitleg stap 2 | 8 | De regel als programma, per klik een stuk | Zegt wat elke regel doet |
| 0:20 | Controle 2 | 9 | Wisbordvraag: hoeveel afstanden bij 20 steden | Schrijft, steekt op |
| 0:21 | Uitleg stap 3 | 10 | Verdeling van alle 20 160 rondes, kwaliteit in procenten | Voorspelt waar de gulzige route zit |
| 0:24 | Controle 3 | 11 | Wisbordvraag: hoeveel procent langer | Schrijft, steekt op |
| 0:25 | Uitleg stap 4, voordoen | 12 | Kruisingen weghalen, twee klikken per ronde | Wijst de kruising aan |
| 0:30 | Controle 4 | 13 | Wisbordvraag: wat weet je zeker | Schrijft, steekt op |
| 0:31 | Begeleide inoefening | 14, 15, 16 | Rugzak met twee regels: ik doe, wij doen; controle 5 | Werkblad opdracht 2, schrijft, steekt op |
| 0:35 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 3 (voorkennis) + 4 (zoeken) + 3 (klassenrondes) + 1 (doelen) + 5 (gulzig) + 1 (controle 1) + 3 (programma) + 1 (controle 2) + 3 (kwaliteit) + 1 (controle 3) + 5 (kruisingen) + 1 (controle 4) + 4 (rugzak met controle 5) + 10 (zelfstandig) + 5 (exit-ticket 4 en vooruitblik 1) = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen van de gulzige regel op slide 6 (5 minuten), waarin de klas voor elke klik de volgende stad voorspelt. Het voordoen van de kruisingen op slide 12 duurt ook 5 minuten.

Loopt de les uit: slide 8 (de regel als programma) sla ik over en ik zeg alleen "één keer langs alle steden per stap": controle 2 gaat dan over de som 19 × 20 die ik op het bord zet. Daarna kort ik het zelfstandig werken in tot 7 minuten (opdracht 3 en 5a, de rest huiswerk). Controle 1, 3, 4 en 5 en het exit-ticket sla ik nooit over: daar zitten alle drie de doelen.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit G1.4: bij 40 voorwerpen kost alles proberen 18 minuten; hoe lang bij 50? Iedereen schrijft een letter, op mijn teken tegelijk omhoog.

- Goed: C (ongeveer 13 dagen). Tien voorwerpen erbij is 2¹⁰ = 1024 keer zoveel werk, en 18 minuten × 1000 is ongeveer 13 dagen.
- Wie A kiest, rekent lineair (tien erbij, tien keer zoveel).
- Wie B kiest, schat een factor 100.
- Wie D heeft het getal voor 60 voorwerpen onthouden.
- Vervolgvraag: "Kunnen we dit dan nooit oplossen?" Laat de vraag hangen: het wordt de vraag van de les.
- Tweede vraag, mondeling, uit B1.2 (een eerdere unit): "Je zoekt met lineair zoeken in een lijst van 1000 getallen. Hoeveel vergelijkingen in het ergste geval?" 1000: één keer langs alles. Dat heb ik straks nodig bij slide 8, waar de gulzige regel per stap één keer langs alle steden loopt. Ik wacht minstens drie seconden en kies een leerling met een naamstokje.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een goede ronde vinden gaat met een regel, ook zonder alles te proberen (zelf ontdekt) | Nog geen naam voor de regel |
| 1 | 6 | De gulzige regel: steeds de beste keuze van nu, nooit terug. Zo'n snelle regel zonder garantie heet heuristiek | Geen andere heuristieken |
| 2 | 8 | De regel is snel: één keer langs alle steden per stap, dus ongeveer n × n | Geen formele O-notatie |
| 3 | 10 | Kwaliteit meten: procent langer dan de beste | Geen bewezen grenzen |
| 4 | 12 | Verbeteren: een kruising weghalen maakt de route korter; stoppen als er geen ruil meer is | De naam 2-opt, andere soorten ruil |

**Ontdekken (slide 3 en 4, 7 minuten).**

1. Slide 3, 4 minuten: de kaart met negen steden, begin en eind in A. Ze schrijven de route als letters en tellen de afstanden uit de tabel op (werkblad opdracht 1). Ik zeg niets over een aanpak. Ik loop rond en kijk welke regel ze volgen ("dichtstbij", "geen kruisingen", "eerst links, dan rechts").
2. Slide 4, 3 minuten: ik toets twee of drie routes van leerlingen in met de kaart (laagste, hoogste, een tussenin) en schrijf de regels die ze volgden op het bord. Dan "Toon de beste": 21,8. Vraag: "Mensen zijn hier goed in. Een computer kan niet kijken. Welke regel moet je hem geven?" Dat is de ontdekking: je beschrijft de regel uit je hoofd, in stappen.
3. Zeg tot slide 6 niets over "gulzig" of "heuristiek".

**Verbinding:** op slide 8 laat ik bij elke regel code de zin aanwijzen die ik op slide 6 hardop zei (van weergave naar weergave: de route op de kaart en het programma). Op slide 14 en 15 koppel ik de gulzige regel terug aan de rugzak van G1.4.

Bij de demo's (slide 4, 6, 10, 12 en 15) voorspelt de klas eerst en ik zeg waar ze op moet letten: op slide 4 op welke regel de routes volgen, op slide 6 op de steden die al bezocht zijn, op slide 10 op waar 28,3 tussen de 20 160 rondes valt, op slide 12 op welke kanten kruisen, op slide 15 op wat de kolom per kilo verandert. Een leerling verklaart telkens het verschil tussen voorspelling en beeld.

Vragen die helpen: "Waar begon je?", "Waarom ging je daarheen?", "Wat deed je als je vastzat?"

## Voordoen (hardop denken)

**Slide 6, 5 minuten.** Eén klik per stap. Voor elke klik vraagt de klas welke stad ik kies. Bij elke klik zeg ik dezelfde twee zinnen: "Welke steden heb ik nog niet? Welke ligt het dichtst bij waar ik nu sta?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik begin in A. Mijn regel: steeds naar de dichtstbijzijnde stad die ik nog niet had." |
| 1 | "Vanuit A: C ligt op 1,0, D op 3,2. C is het dichtst. Ik ga naar C." |
| 2 | "Vanuit C: B is 4,0, D is 4,1. Net B. A telt niet mee: die had ik al." |
| 3 | "Vanuit B: F ligt op 2,2. Dat is het dichtst." |
| 4 | "Vanuit F: B is dichterbij, maar die had ik al. I is 3,0, H is 3,6. Dus I." |
| 5 | "Vanuit I: H is 3,2." |
| 6 | "Vanuit H: D is 1,0." |
| 7 | "Nu zit ik in D en heb ik nog twee steden over: G op 7,3 en E op 7,6. Dat is een lange stap. De regel zegt: de kleinste." |
| 8 | "G naar E is 1,0." |
| 9 | "Alles bezocht. Terug naar A: 5,7. Totaal 28,3." |

De code op slide 8 loop ik regel voor regel na en ik zeg de waarden van `kortste` en `beste` hardop (bijvoorbeeld "kortste is 1000, beste is leeg; stad B op 4,1: dichterbij, dus kortste wordt 4,1"). Haakt een leerling af, dan ga ik terug naar slide 6 en laat ik de keuze voor één stap met de vinger op de kaart zien.

Daarna de namen: "Een regel die steeds het beste van nu kiest en nooit terugkijkt, heet gulzig. Een regel die snel een goede oplossing geeft zonder te beloven dat het de beste is, heet een heuristiek." En: "De beste ronde was 21,8. Dit is 28,3. We zijn er niet, maar dicht genoeg?" Dat is de vraag van stap 3.

**Slide 12, 5 minuten (kruisingen).** Twee klikken per ronde.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Dit is de gulzige route, 28,3. Kijk eens: welke lijnen kruisen?" (laat ze zoeken) |
| 1 | "C–B en D–G kruisen. Als twee kanten kruisen, loop ik een omweg." |
| 2 | "Ik haal die twee weg en maak er twee nieuwe van door het stuk ertussen om te keren. Nu 24,3." |
| 3 | "Nog een kruising: C–D en E–A." |
| 4 | "Ruilen. Nu 22,7." |
| 5 | "Nog een: C–E en G–B." |
| 6 | "Ruilen. 21,8 en geen kruising meer. Ik stop." |

Eerlijk erbij: "Dit was toevallig de beste route. Zonder kruisingen kan een route nog steeds niet de beste zijn." (opdracht 5 laat dat zien.)

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | In F, bezocht A, C en B: waar gaat de gulzige regel heen? | B (I, op 3,0) | 1 | Slide 6 klik 4 terug: "Mag ik hier nog heen?" |
| 2 | 9 | 20 steden: hoeveel afstanden bekijkt de regel? | A (ongeveer 400) | 2 | Slide 8 terug en de lus samen tellen |
| 3 | 11 | 28,3 tegenover 21,8: hoeveel procent langer? | D (30%) | 2 | De som op het bord: verschil gedeeld door de beste |
| 4 | 13 | Je haalt een kruising weg: wat weet je zeker? | A (korter) | 3 | Slide 12 klik 1 en 2 terug: tel de lengte voor en na |
| 5 | 16 | 28 van 30 punten: hoeveel procent van het beste? | C (93%) | 1 en 2 | Opdracht 2c samen doen |

**Begeleide inoefening (slide 14 tot en met 16, 4 minuten), werkblad opdracht 2.** Ik doe: de rugzak van G1.4 met de regel "meeste punten eerst" (slide 14): tent, eten, slaapzak, dan past niets meer: 24 punten, 80% van de beste. Wij doen: de regel "meeste punten per kilo" (slide 15): de klas vult de kolom op het werkblad in en voorspelt wat erin gaat; dan klik ik. Camera, regenjas, waterfles, eten, kookset: 28 punten, 9 kilo. Jij doet: moment 5, het percentage op een wisbordje. Zeg: "Dezelfde aanpak, een andere regel, een veel betere uitkomst: de keuze van de regel doet ertoe."

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling kijkt niet of B al bezocht is. C: pakt de op één na dichtstbijzijnde. D: kiest op iets anders dan afstand.
- Moment 2, B: telt één keer langs de steden. C: denkt dat "veel" gelijk is aan exponentieel. D: verwart de regel met alles proberen.
- Moment 3, A: geeft het verschil en deelt niet. B: deelt andersom (21,8 gedeeld door 28,3). C: geeft het percentage van het beste (130%), niet "langer".
- Moment 4, B: denkt dat "geen kruising" "de beste" betekent. C: ziet niet dat de ruil iets oplevert. D: slide 12 klik 2 en 4 laten juist nieuwe kruisingen zien.
- Moment 5, A of B: geeft het verschil in punten als percentage. D: deelt andersom.

## Zelfstandig werken

**Slide 17, 10 minuten.** Alleen starten als moment 1, 3 en 5 goed gingen. Gingen ze slecht, dan doe ik opdracht 3a klassikaal en de leerlingen doen alleen opdracht 3.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 3, 4 en 5; vwo opdracht 4, 5 en 6. Twijfel je, begin dan met opdracht 3.
- Hoe: alleen, op papier, rekenmachine mag. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: het volgende onderdeel van je route, daarna opdracht 7b.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | Gulzige route vanaf een andere stad, lengte en procenten | in de les (3a tot en met 3c), 3d huiswerk | overslaan | 4 |
| 4 | vastzetting | Kwaliteit in procenten, vier uitkomsten | 4a in de les, 4b huiswerk | 4a en 4b in de les | 3 (vwo 2) |
| 5 | vastzetting | Kruisingen weghalen op de route van 3d | 5a en 5b in de les | 5a, 5b en 5c in de les | 3 (vwo 3) |
| 6 | verdieping | Wanneer gaat gulzig mis, hoe lang duurt het | niet | 6a en 6b in de les, 6c huiswerk | 5 |
| 7 | synthese | Python: `rondes.py`, alle beginsteden | huiswerk | huiswerk | 15 |

Wat in tien minuten past, opstarten meegeteld: werkblad pakken en kaart erbij 1 minuut. Havo: opdracht 3a tot en met 3c (3 minuten), opdracht 4a (3 minuten), opdracht 5a en 5b (3 minuten). Vwo: opdracht 4a en 4b (2 minuten), opdracht 5 (3 minuten), opdracht 6a en 6b (4 minuten). Alles op papier; een rekenmachine mag.

Huiswerk havo: opdracht 3d, 4b, 5c en opdracht 7 (15 minuten, computer opstarten meegeteld): ongeveer 25 minuten. Huiswerk vwo: opdracht 6c (3 minuten) en opdracht 7 (15 minuten): ongeveer 20 minuten. Het bestand [`rondes.py`](rondes.py) staat klaar; het draait in een paar seconden in elke Python 3-omgeving, bijvoorbeeld Thonny, en gebruikt alleen wat in D1 is geleerd. Alle routes proberen (8 × 7 × ... × 1 = 40 320) kost ongeveer een seconde.

Wie bij moment 1, 3 of 5 fout had, werkt de eerste minuten met mij aan de makkelijkste opdracht (3a) en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die twijfelden. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 en 4 vraag ik "Hoe controleer je dat?", bij 5 en 6 "Wat is je volgende stap?".

De opdrachten op het werkblad lezen geen code; alleen opdracht 7 gaat over een programma (huiswerk, `rondes.py`). Daarom staan er geen labels traceren, uitleggen of schrijven bij de opdrachten.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Je staat in H. Nog niet bezocht: B 4,5, D 1,0, F 3,6. Waar gaat de gulzige regel heen? (doel 1: naar D, op 1,0)
2. Gulzig 24, het beste is 30. Hoeveel procent van het beste? (doel 2: 80%)
3. Je haalt een kruising weg. Wat gebeurt er met de lengte? Wanneer stop je? (doel 3: korter; stoppen als geen ruil de route nog korter maakt)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed (D) … %, fout … %. Vraag 2: 80% … %, 6, 20% of 25% … %, anders … %. Vraag 3: korter en stoppen als geen ruil korter maakt … %, anders … %. Is minder dan 80% goed bij vraag 2, dan begin ik de volgende les met één extra percentageopgave. Wie 6, 20% of 25% schrijft, rekent met het verschil in plaats van met het beste; die leerlingen krijgen opdracht 4a opnieuw.

**Slide 19, 1 minuut.** Vooruitblik: sommige problemen zijn te zwaar om te proberen, en dan neem je genoegen met goed genoeg. Maar is alles wat je kunt opschrijven ook uit te rekenen? Dat is een andere vraag. Geen belofte over een antwoord.

## Differentiatie havo/vwo

- **Havo:** de gulzige regel uitvoeren en de kwaliteit uitrekenen (opdracht 3 en 4), kruisingen weghalen (opdracht 5). Geen gerichte vraag naar een tegenvoorbeeld.
- **Vwo:** daarnaast een voorbeeld waarbij de gulzige regel ver naast de beste zit (opdracht 6a: 63%), en het verband met de groei uit G1.1: de gulzige regel is n × n (polynomiaal), alles proberen is (n−1)!/2 (opdracht 6b en 6c). Ze koppelen dit aan het verschil tussen exponentieel en polynomiaal, en zien dat een heuristiek een prijs heeft: geen garantie.
- **Sneller klaar (beide):** opdracht 7b, de gulzige regel vanaf alle beginsteden en de kortste nemen.
- **Meer steun nodig:** begin met opdracht 3 en doe de gulzige regel met de vinger op de kaart, een stad per stap.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Steeds het beste van nu | gulzige regel | Een regel die steeds de beste keuze van dit moment neemt en nooit terugkijkt | Steeds naar de dichtstbijzijnde stad die je nog niet had | Alle rondes proberen |
| Snelle regel zonder garantie | heuristiek | Een regel die snel een goede oplossing geeft, zonder te beloven dat het de beste is | De gulzige regel bij de rugzak | Alle rugzakken proberen |
| Een kruising weghalen | ruil | Twee kruisende kanten vervangen door twee nieuwe, door het stuk ertussen om te keren | C–B en D–G ruilen (slide 12) | Een stad overslaan |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De gulzige regel geeft de beste oplossing | Zegt "dit is dus de beste ronde" (bij slide 6) | Slide 6: ik zeg erbij dat de beste ronde 21,8 was | Slide 10: 28,3 tegenover 21,8; opdracht 3d: 30,5 vanaf een andere stad | Hypothese |
| Een stad die je al had mag nog (je kijkt alleen naar afstand) | Antwoord A bij moment 1 | Bij elke klik op slide 6 dezelfde twee zinnen: "Welke steden heb ik nog niet?" | Bezochte steden grijs maken (slide 6) | Hypothese |
| Een heuristiek is een slordig algoritme | Zegt "dat is gokken" (bij slide 6) | Slide 8: de regel als programma laat zien dat hij uit duidelijke stappen bestaat | Het is een duidelijke regel met stappen; alleen de garantie ontbreekt | Hypothese |
| Geen kruisingen betekent de beste route | Antwoord B bij moment 4 | Slide 12: ik zeg eerlijk dat de beste route toeval was | Opdracht 5c: 29% langer dan de beste | Hypothese |
| Procent langer en procent van het beste door elkaar | Antwoord C bij moment 3, A of B bij moment 5 | Slide 10: de som op het bord, "verschil gedeeld door de beste" | Eerst vragen: moet het groter of kleiner zijn om beter te zijn? | Hypothese |
| Een slimme regel is een snelle computer | Zegt "gewoon een snellere computer" (bij slide 9) | Slide 2 en 9: tien erbij is 1000 keer zoveel; de regel is n × n | Slide 2 en 9 nog eens laten zien | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- G1.5` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) met [kaart](kaart.svg) en de afstandstabel (print het werkblad met de kaart; ze dienen doel 1 en 3), [antwoorden](antwoorden.md) en [`rondes.py`](rondes.py) voor opdracht 7 (doel 1).
- Wisbordjes en stiften (controle van begrip bij alle drie de doelen), briefjes voor het exit-ticket, rekenmachines (doel 2), eventueel een liniaal.
- Alle getallen zijn met Python nagerekend: de kaart (negen steden, coördinaten op een rooster van 1 tot 10), de beste ronde (21,8) uit alle 20 160 rondes, de gulzige route vanaf A (28,3, korter dan 20 085 van de 20 160 rondes, 74 rondes zijn korter), het gemiddelde van alle rondes (41,9), de kruisingenreeks van slide 12 (28,3, 24,3, 22,7, 21,8) en de route van opdracht 5 (30,5, 28,2, 28,1).
- 10⁹ stappen per seconde is de rekenafspraak van G1.1; 19!/2 is ongeveer 6,1 × 10¹⁶ routes (20 steden), 24!/2 is ongeveer 3,1 × 10²³ (25 steden).
- Op slide 12 loopt de kant C–D (klik 2 en 3) vlak langs stad A: wijs de uiteinden aan als de klas twijfelt.
- Slide 4 is interactief en hangt niet aan het kliknummer: bedien hem in het venster dat de klas ziet. Slide 6, 10, 12, 14 en 15 hangen alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Feiten over de echte wereld die ik in de les alleen mondeling noem: dat bezorgdiensten en roosters heuristieken gebruiken. Nakijken: een bron voor deze bewering is niet opgezocht; noem hem als "bijvoorbeeld" en niet als cijfer.
