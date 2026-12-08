# Lesplan B1.5: Twee sorteeralgoritmen vergelijken

| | |
| --- | --- |
| **Code** | B1.5 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (standaardalgoritmen herkennen en gebruiken: insertion sort naast selection sort; efficiëntie onderzoeken: twee algoritmen vergelijken door vergelijkingen en wissels te tellen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Opus 5.5; nagekeken: Claude Fable 5.2 |
| **Vorige les** | B1.4 Sorteren: waarom en hoe |
| **Volgende les** | B1.6 Verdeel en heers: merge sort |
| **Voorkennis** | selection sort (sorteren door selectie) met de hand: in elke ronde het kleinste getal van het ongesorteerde deel zoeken en het naar voren wisselen (B1.4); een vergelijking tellen als maat voor het werk, en het beste en het ergste geval bij lineair zoeken (B1.2, B1.3). Alleen voor de Python-opdracht (huiswerk): een lijst, een index en `len()` (D1.13), `for` met `range(start, stop, stap)` (D1.8), `while` met `and` en `not` (D1.6, D1.7), twee waarden teruggeven met `return a, b` (B1.3, opdracht 4c), `random.shuffle` verandert de lijst zelf (D1.21) |

**Aansluiting op B1.4.** Nagekeken in het lesplan en het werkblad van B1.4:

1. B1.4 noemt het algoritme **sorteren door selectie (selection sort)** en zet beide namen op het bord. Ik zeg vanaf nu selection sort, en noem de Nederlandse naam bij de ophaalvraag en op het werkblad. Het nieuwe algoritme krijgt op dezelfde manier twee namen: **insertion sort (sorteren door invoegen)**.
2. De werkwijze uit B1.4: in elke **ronde** zoek je het kleinste getal in het **ongesorteerde deel** en **wissel** je het met het eerste getal van dat deel. Het **gesorteerde deel** groeit van links naar rechts. Een rij van n getallen heeft n − 1 rondes. Ook het woord **plek** voor de index komt uit B1.4.
3. B1.4 heeft het totale aantal vergelijkingen van selection sort niet geteld (dat laat B1.4 bewust over aan later in B1). Het tellen doe ik in deze les voor; de ophaalvraag gaat alleen over de werkwijze.
4. Een wissel tel ik alleen als er echt twee kaarten van plek ruilen, net als B1.4 (slide 6: "wisselen met zichzelf hoeft niet"; werkblad opdracht 2b). Op een gesorteerde rij doet selection sort dus 0 wissels.
5. B1.4 heeft de functies `plek_van_kleinste` en `sorteer` laten zien, maar alleen vwo heeft ze in de les gespoord. Het programma in opdracht 5 is daarom gegeven en wordt alleen uitgevoerd.
6. De kaartjes van B1.4 hebben andere getallen (61, 18, 4, …). Voor deze les en B1.6 maak ik per tweetal een nieuw setje met 1 tot en met 8: met kleine getallen zie je sneller waar een kaart hoort.

Woorden in deze les: **insertion sort**, sorteren door invoegen (nieuw), **vergelijking** (twee getallen bekijken: welke is groter?), **wissel** (twee kaarten ruilen van plek), **ronde**, **gesorteerd deel**, **beste geval** en **ergste geval** (allebei uit B1.2, daar voor lineair zoeken; nieuw is dat je ze hier bij sorteren gebruikt: de rij waarop het algoritme het minste of het meeste werk heeft). Ik zeg "plek" voor de plaats van een kaart in de rij; in code heet dat de index, zoals in D1.13 en B1.3. Elke kaart is in de animaties een staaf: hoe groter het getal, hoe hoger de staaf.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. insertion sort **uitvoeren** op een rij van hoogstens 8 getallen (toepassen). Je laat het zien door na elke ronde de rij op te schrijven;
2. voor selection sort en insertion sort op dezelfde rij het aantal vergelijkingen en wissels **tellen** (toepassen). Je laat het zien door per algoritme twee getallen op te schrijven;
3. **kiezen** welk van de twee algoritmen het beste past bij een gegeven rij (evalueren). Je laat het zien door het algoritme te noemen en als reden het beste of ergste geval van insertion sort te geven.

Waarom dit ertoe doet: er bestaan tientallen sorteeralgoritmen, en "welke is de snelste?" heeft geen vast antwoord. Het hangt af van wat je sorteert. Een rij die bijna goed staat (een klassenlijst waar één naam bij komt) is iets heel anders dan een rij die helemaal door elkaar staat. Wie leert tellen in plaats van gokken, kan dat zelf uitzoeken.

De doelen komen op slide 5, na het kaartspel. De slide toont per doel het werkwoord en het criterium. Dat is een bewuste keuze: de leerlingen bedenken insertion sort eerst zelf met kaarten in hun hand. Daarna krijgt het een naam.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over selection sort, wisbordjes, en een traceervraag over de wisselpuzzel | Schrijft een letter, steekt op, zegt de waarden |
| 0:04 | Ontdekken | 3, 4 | Kaartspel: houd je rij steeds gesorteerd | Draait kaarten om, legt ze op hun plek, zegt hoe |
| 0:11 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Voordoen | 6 | Denkt hardop bij insertion sort, telt mee | Kijkt, zegt vanaf ronde 3 "wissel" of "ligt goed" |
| 0:18 | Controle 1 | 7 | Wisbordvraag: de rij na ronde 3 | Schrijft, steekt op |
| 0:20 | Uitleg stap 2 | 8 | Wedstrijd op een gesorteerde rij, eerst voorspellen | Voorspelt de winnaar, kijkt |
| 0:24 | Uitleg stap 2 | 9 | Wedstrijd op een omgekeerde rij, eerst voorspellen | Voorspelt, kijkt |
| 0:27 | Controle 2 | 10 | Wisbordvraag: selection sort op 6 gesorteerde getallen | Schrijft, steekt op |
| 0:29 | Uitleg stap 3 | 11 | De tabel; beste en ergste geval ophalen uit B1.2 | Voorspelt de rij "door elkaar" |
| 0:32 | Controle 3 | 12 | Wisbordvraag: welk algoritme kies je? | Schrijft, steekt op |
| 0:34 | Begeleide inoefening, controle 4 | 13 | Ronde 1 op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:39 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:47 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 6: 6 minuten, waarin de klas vanaf klik 6 meedoet.

Samen: 4 + 7 + 1 + 6 + 2 + 4 + 3 + 2 + 3 + 2 + 5 + 8 + 3 = 50 minuten.

Loopt de les uit: dan laat ik de wedstrijd op de omgekeerde rij (slide 9) maar voor de helft spelen (klik 1 tot en met 3, dan "en zo gaat het door") en noem ik de eindstand. Scheelt dat te weinig, dan wordt het zelfstandig werken korter en zijn opdracht 2 en 3 helemaal huiswerk. Controle 3 en het exit-ticket sla ik nooit over: daar zit doel 3.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit B1.4. De rij is 5 3 8 1 6. Hoe ziet de rij eruit na ronde 1 van selection sort? Iedereen schrijft een letter, op mijn teken tegelijk omhoog.

- Goed antwoord: B (1 3 8 5 6). Het kleinste getal is 1, dat wisselt met de 5 vooraan.
- Wie A (1 5 3 8 6) kiest, schuift alles op in plaats van te wisselen. Dat is niet fout gedacht, het is zelfs precies het idee van vandaag. Ik zeg: "Dat is een andere manier. Daar komen we zo op."
- Wie C (3 5 1 6 8) kiest, ruilt buren. Terug naar de regel van B1.4: zoek eerst het kleinste.
- Wie D (1 3 5 6 8) kiest, sorteert alles in één keer en ziet de ronde nog niet als één stap.
- Ophaalvraag uit een eerdere unit (D1.2), mondeling en als traceervraag: `a = 3`, `b = 5`, `hulp = a`, `a = b`, `b = hulp`. "Welke waarden hebben `a` en `b` nu?" `a` is 5 en `b` is 3. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie "5 en 5" zegt, vergeet het hulpvakje; dat is de wissel die ik straks bij elke wissel tel.
- Vervolgvraag, mondeling: "Hoeveel getallen moest je bekijken om zeker te weten dat 1 de kleinste is?" Alle vijf, dus vier vergelijkingen. Ik schrijf "ronde 1: 4 vergelijkingen" op het bord. Dat tellen komt straks terug.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een nieuwe kaart schuif je naar zijn plek in het gesorteerde deel (zelf ontdekt) | Nog geen naam, nog niet tellen |
| 1 | 6 | Insertion sort in rondes, met vergelijkingen en wissels geteld | Geen code |
| 2 | 8, 9 | Even veel getallen, toch heel verschillend veel werk: het hangt af van de volgorde | De woorden beste en ergste geval zeg ik hier nog niet |
| 3 | 11 | Beste en ergste geval (bekend van lineair zoeken) gelden ook voor een sorteeralgoritme: bij insertion sort verschillen ze, bij selection sort niet | Geen formule voor havo; hoe het werk groeit met n komt in B1.7 |

**Verbinding:** op slide 11 haal ik het beste en het ergste geval van lineair zoeken (B1.2) terug en laat ik zien dat ze ook voor sorteren gelden (van de vorige les naar deze). Op slide 8 en 9 zet ik de animaties van beide algoritmen naast elkaar op dezelfde rij en op slide 11 in een tabel (van weergave naar weergave).

Bewust niet in deze les: Python-code in de les zelf (het programma is huiswerk en wordt alleen uitgevoerd, niet geschreven), bubble sort, en de vraag hoe het werk groeit als de rij langer wordt. Dat laatste is B1.7. In deze les blijft n steeds 5, 6 of 8.

**Ontdekken (slide 3 en 4, 7 minuten).**

1. Elk tweetal krijgt een stapel van 8 kaartjes met de getallen 1 tot en met 8, geschud, dicht. Opdracht op slide 3: "Pak steeds de bovenste kaart en leg hem meteen op de goede plek in je rij. Na elke kaart is je rij gesorteerd." Eén leerling legt, de ander vertelt hardop wat de eerste doet. Na de eerste stapel wisselen ze. (3 minuten)
2. Ik loop rond en luister. Ik zeg nog niets over een naam. Vragen die helpen: "Waar begin je te kijken als er een kaart bij komt?" "Moet je de kaarten links nog bekijken als je de plek al weet?"
3. Klassikaal (3 minuten): "Wat deed je met een nieuwe kaart?" Ik schrijf de woorden van een leerling op het bord. Meestal: "Van rechts af kijken of de kaart ervoor groter is, en hem erlangs schuiven tot hij past." Dan: "Is dit hetzelfde als vorige les?" Nee. Bij selection sort zoek je in de rest naar het kleinste. Hier pak je wat er komt en zoek je de plek in het deel dat al klaar is. B1.4 heeft beloofd dat we vandaag twee manieren vergelijken; wie bij het kaartjesspel van B1.4 kaarten naar links liet schuiven, noem ik nu bij naam: "Jij deed dit vorige les al."
4. Slide 4 (1 minuut): de zin "Pak de volgende kaart en schuif hem naar zijn plek". Nu krijgt het een naam: insertion sort, sorteren door invoegen. Zo sorteren veel mensen de kaarten in hun hand bij een kaartspel.

## Voordoen (hardop denken)

**Slide 6, 6 minuten.** Dezelfde rij als bij de ophaalvraag: 5 3 8 1 6. Eén klik per denkstap. Eerst spreek ik af wat ik tel, want dat moet voor beide algoritmen hetzelfde zijn:

- "Een **vergelijking** is: twee getallen bekijken en zeggen welke groter is. Een **wissel** is: twee kaarten ruilen van plek."
- "Bij insertion sort laat ik de nieuwe kaart naar links zakken. Steeds vraag ik: is de buur links groter? Ja: wissel. Nee: hij ligt goed, de ronde is klaar. Elke keer dat ik die vraag stel, is één vergelijking."

In deze les staat geen code op de slides: het programma van opdracht 5 is huiswerk en wordt alleen uitgevoerd, dus het regel voor regel nalopen van code komt hier niet voor. Elke ronde zeg ik dezelfde twee zinnen, zodat de leerlingen het patroon horen: "Ik pak de volgende kaart." en "Is de buur links groter?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eén kaart alleen is altijd gesorteerd. Het gesorteerde deel is de 5. Donker betekent: gesorteerd." |
| 2 | "Ronde 1. Ik pak de volgende kaart: de 3." |
| 3 | "Is de buur links groter? 5 is groter dan 3: wissel. De 3 staat vooraan, verder kan niet. Eén vergelijking, één wissel." |
| 4 | "Ronde 2. Ik pak de 8." |
| 5 | "Is 5 groter dan 8? Nee. De 8 ligt goed. Ik hoef de 3 niet meer te bekijken: links van de 5 is alles nog kleiner." |
| 6 | "Ronde 3. Ik pak de 1." |
| 7 | "Is 8 groter dan 1? Ja: wissel." |
| 8 | "Is 5 groter dan 1? Ja: wissel." |
| 9 | "Is 3 groter dan 1? Ja: wissel. Vooraan: ronde klaar. Deze ronde kostte drie vergelijkingen en drie wissels." |
| 10 | "Ronde 4. Ik pak de 6." |
| 11 | "Is 8 groter dan 6? Ja: wissel." |
| 12 | "Is 5 groter dan 6? Nee: ligt goed. Klaar. Zeven vergelijkingen, vijf wissels." |

Vanaf klik 6 laat ik de klas "wissel" of "ligt goed" zeggen voordat ik klik. Waarop de klas let: de buur links van de kaart die zakt. Na klik 12 verklaart een leerling waarom de 3 bij klik 5 niet meer bekeken hoeft te worden. Bij klik 12 wijs ik naar het bord: selection sort deed op deze rij 4 + 3 + 2 + 1 = 10 vergelijkingen en 3 wissels. "Insertion sort: minder vergelijkingen, meer wissels. Is dat altijd zo? Dat zoeken we uit."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Rij 6 3 8 2 5 4. Hoe ziet de rij eruit na ronde 3 van insertion sort? | C (2 3 6 8 5 4) | 1 | Ronde 1 tot en met 3 samen doen met kaartjes vooraan in de klas |
| 2 | 10 | Selection sort op 6 getallen die al gesorteerd zijn. Hoeveel vergelijkingen? | A (15) | 2 | Terug naar slide 8, en op het bord 5 + 4 + 3 + 2 + 1 uitschrijven |
| 3 | 12 | Een gesorteerde lijst van 1000 namen krijgt achteraan één naam erbij. Welk algoritme is het snelst klaar? | B (insertion sort) | 3 | Terug naar slide 11: welke rij lijkt hierop? |
| 4 | 13 | Werkblad opdracht 1: na ronde 5 het totaal aantal vergelijkingen en wissels | 12 vergelijkingen, 9 wissels | 1, 2 | Ronde 4 en 5 samen op het bord |

**Uitleg stap 2: de wedstrijd (slide 8 en 9, 7 minuten).** Slide 8 krijgt 4 minuten, slide 9 gaat sneller (3 minuten): de klas kent de animatie dan al. Selection sort en insertion sort sorteren tegelijk dezelfde 8 getallen. Eén klik is één ronde voor allebei.

- Slide 8, de rij 1 2 3 4 5 6 7 8, al gesorteerd. Waarop de klas let: de twee tellers. Eerst voorspellen, handen omhoog: "Wie is eerder klaar? Of doen ze evenveel?" De meeste leerlingen zeggen: allebei bijna niets, de rij is al klaar.
- Klik 1: "Selection sort zoekt het kleinste. Hij weet niet dat de 1 al vooraan staat, dus hij moet alle zeven anderen bekijken. Insertion sort pakt de 2, vraagt één keer: is 1 groter? Nee. Klaar."
- Klik 2 tot en met 7 laat ik de klas de tellers voorspellen. Eindstand: selection sort 28 vergelijkingen en 0 wissels, insertion sort 7 en 0.
- Slotzin: "Selection sort merkt niet dat de rij al klaar is. Hij doet altijd hetzelfde zoekwerk." Een leerling verklaart in eigen woorden waarom selection sort 28 doet. B1.4 liet deze vraag liggen (werkblad opdracht 2b, en het exit-ticket van wie na ronde 2 al een gesorteerde rij had): hier komt het antwoord.
- Slide 9, dezelfde getallen omgekeerd: 8 7 6 5 4 3 2 1. Weer eerst voorspellen. Na klik 1 bij insertion sort: "De 7 moet helemaal naar voren." Na klik 4 bij selection sort: "Kijk, na vier rondes staat alles al goed, maar hij blijft zoeken." Eindstand: selection sort 28 en 4, insertion sort 28 en 28.
- Slotzin: "Nu is insertion sort niet sneller. En hij wisselt veel vaker: elke kaart moet helemaal langs alle anderen."

**Uitleg stap 3 (slide 11, 3 minuten).** De tabel met beide rijen, en een derde rij die door elkaar staat (5 2 7 1 8 3 6 4). Voor ik klik: "Wat doet selection sort hier?" Na de wedstrijd zegt de klas: 28. Dan klik ik: selection sort 28 en 5, insertion sort 18 en 13. Daarna haal ik twee woorden uit B1.2 terug: "Bij lineair zoeken had je een beste geval en een ergste geval. Wat was dat ook alweer?" (doel vooraan: 1 vergelijking; doel achteraan of weg: n.) Dan:

- "Bij sorteren werkt het net zo. Het **beste geval** is de rij waarop het algoritme het minste werk heeft. Voor insertion sort is dat een gesorteerde rij."
- "Het **ergste geval** is de rij waarop het meeste werk nodig is. Voor insertion sort is dat een omgekeerde rij."
- "Bij selection sort zijn het beste en het ergste geval voor vergelijkingen gelijk: altijd 28."

**Begeleide inoefening (slide 13, 5 minuten), werkblad opdracht 1.** Insertion sort op 4 7 2 9 5 1.

- Ronde 1 doe ik voor op het bord, de klas zegt voor (ik doe): "Ik pak de 7. Is 4 groter? Nee: ligt goed. Eén vergelijking, nul wissels."
- Ronde 2 en 3 in tweetallen (wij doen).
- Ronde 4 en 5 alleen (jij doet).
- Daarna op het wisbordje: het totaal aantal vergelijkingen en wissels. Pas dan klik ik.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (3 6 8 2 5 4): de leerling telt de rondes verkeerd, of begint bij ronde 0 met de eerste kaart. Laat zien: ronde 1 pakt de tweede kaart.
- Moment 1, antwoord B (2 3 8 6 5 4): dit is selection sort na ronde 1 en 2. De leerling haalt de twee algoritmen door elkaar. Vraag: "Pak je het kleinste, of de volgende?"
- Moment 1, antwoord D: de leerling sorteert alles in één keer en kijkt niet per ronde.
- Moment 2, antwoord B (5): dit is insertion sort. De leerling denkt dat elk algoritme merkt dat de rij klaar is.
- Moment 2, antwoord C (0): dezelfde gedachte, nog sterker. Terug naar klik 1 van slide 8.
- Moment 2, antwoord D (36): de leerling rekent 6 × 6, alles met alles. Laat de rondes uitschrijven: 5, 4, 3, 2, 1.
- Moment 3, antwoord A: de leerling onthoudt dat selection sort weinig wissels doet, maar ziet niet dat het zoeken hier het meeste werk is (meer dan 500 000 vergelijkingen tegen hoogstens 1999).
- Moment 3, antwoord C: de leerling denkt dat het werk alleen van de lengte afhangt. Dat is precies wat deze les weerlegt: terug naar slide 11.
- Moment 3, antwoord D: half goed. Het werk van insertion sort hangt van de naam af (hoe ver hij naar voren moet), maar het is altijd minder dan bij selection sort.
- Moment 4, 11 vergelijkingen: de leerling is in ronde 5 de laatste vergelijking vergeten, of in ronde 1 de vergelijking waarbij de kaart goed lag. Ook "nee" is een vergelijking. 10 of 8 wissels: een wissel in ronde 5 vergeten.

## Zelfstandig werken

**Slide 14, 8 minuten.** Alleen starten als moment 3 en 4 goed gingen. Ging moment 4 slecht, dan doe ik opdracht 1 ronde 4 en 5 klassikaal en kort ik het zelfstandig werken in; opdracht 2 wordt dan huiswerk.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 3 en 4a tot en met 4c.
- Hoe: alleen, op papier. De kaartjes mogen op tafel blijven. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet en wat niet af is, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Selection sort op dezelfde rij als opdracht 1, en vergelijken | in de les | overslaan | 4 |
| 3 | verdieping | Kiezen: welk algoritme past bij deze rij? | in de les | in de les | 4 (havo), 3 (vwo) |
| 4 | verdieping | Redeneren: 100 getallen, de formule, nooit meer dan | overslaan | in de les 4a tot en met 4c, 4d huiswerk | 5 (vwo) |
| 5 | vastzetting | Python: het telprogramma uitvoeren op 100 getallen | huiswerk | huiswerk | 15 |
| 6 | synthese | Bijna gesorteerd | extra | extra | 10 |

Wat er in acht minuten past: Havo: opdracht 2 (4 minuten) en opdracht 3 (4 minuten). Vwo: opdracht 3 (3 minuten) en 4a tot en met 4c (5 minuten). Alles gebeurt op papier; in de les gaat geen computer aan.

Huiswerk: havo ongeveer 15 minuten (opdracht 5, inclusief computer opstarten en het bestand openen). Vwo ongeveer 20 minuten (4d en opdracht 5). Het bestand `sorteertellen.py` uit deze map zet ik vooraf klaar in de digitale leeromgeving; overtypen hoeft niet.

Ik loop eerst langs de leerlingen die bij moment 1 of 4 twijfelden. Wie bij moment 3 of 4 fout had, werkt de eerste minuten met mij aan de makkelijkste opdracht van de route: opdracht 2 (havo) of opdracht 3 (vwo). Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Hoe controleer je dat?", bij opdracht 4 "Wat is je volgende stap?"

## Afsluiting (exit-ticket)

**Slide 15, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Voer insertion sort uit op 4 1 3 2. Schrijf de rij na elke ronde. (doel 1; antwoord: 1 4 3 2, dan 1 3 4 2, dan 1 2 3 4)
2. Hoeveel vergelijkingen en hoeveel wissels deed je? (doel 2; antwoord: 6 en 4)
3. Een rij van 1000 getallen staat al op volgorde. Welk algoritme is sneller klaar, en waarom? (doel 3; insertion sort: 999 vergelijkingen, want elke kaart ligt meteen goed; selection sort zoekt elke ronde de hele rest af, 499 500 vergelijkingen. Het getal hoeft er niet bij, de reden wel)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: 6 en 4 … %, anders … %. Vraag 3: insertion sort met reden … %, insertion sort zonder reden … %, "even snel" … %. Wie "even snel, want even lang" schrijft, heeft doel 3 nog niet. Is minder dan 80% goed bij vraag 3, dan krijgen die leerlingen in B1.6 bij de ophaalvraag een extra mondelinge vraag van mij ("En als de rij al gesorteerd is?"); die staat ook in het lesplan van B1.6 en kost daar geen extra tijd.

Slide 16 is de vooruitblik: op een omgekeerde rij doen allebei 28 vergelijkingen. Kan het met veel minder? Volgende les: verdeel en heers.

## Differentiatie havo/vwo

- **Havo:** (vastzetting en verdieping) tellen met de hand, per ronde. Selection sort op de rij van opdracht 1 (opdracht 2) hoort bij de basis: zo telt de leerling beide algoritmen op dezelfde rij. Geen formule: opdracht 4 slaat havo over, en bij opdracht 5 voorspelt havo met de tabel van 8 getallen die op het werkblad staat.
- **Vwo:** (verdieping) slaat opdracht 2 over (dat tellen zit al in de wedstrijd) en redeneert in opdracht 4: het aantal vergelijkingen van selection sort als som 1 + 2 + … + (n − 1) = n(n − 1)/2, het beste en ergste geval van insertion sort voor n = 100, en waarom insertion sort nooit meer vergelijkingen doet dan selection sort. Hoe dat aantal groeit als n groter wordt, komt in B1.7.
- **Sneller klaar (beide):** opdracht 6 (synthese), een rij die bijna gesorteerd is.
- **Meer steun nodig:** bij opdracht 1 en 2 mogen de kaartjes van het ontdekken op tafel blijven. Met kaarten tellen is makkelijker dan op papier.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Insertion sort | insertion sort (sorteren door invoegen) | Elke ronde de volgende kaart naar links laten zakken tot hij goed ligt | De rondes van slide 6 | Het kleinste in de rest zoeken (selection sort) |
| Vergelijking | vergelijking | Twee getallen bekijken en zeggen welke groter is, ook als het antwoord "nee" is | 4 > 7? nee: één vergelijking | Twee kaarten ruilen |
| Wissel | wissel | Twee kaarten ruilen van plek | 7 > 2? ja: wissel | Een kaart die al goed ligt, met zichzelf ruilen |
| Beste en ergste geval | beste geval, ergste geval | De rij waarop het algoritme het minste, of het meeste, werk heeft | Gesorteerd (beste) en omgekeerd (ergste) bij insertion sort | Het gemiddelde |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Insertion sort en selection sort zijn hetzelfde, want bij allebei groeit links een gesorteerd deel | Antwoord B bij moment 1 | Het kaartspel eerst zonder naam laten doen en daarna naast selection sort zetten | Vraag: "Pak je het kleinste uit de rest, of gewoon de volgende?" Bij selection sort ligt het gesorteerde deel vast, bij insertion sort kan er nog een kaart tussen komen | Hypothese |
| Een algoritme doet voor n getallen altijd evenveel werk | Antwoord C bij moment 3; "even snel" op het exit-ticket | Slide 8 en 9 eerst laten voorspellen | Slide 8 en 9 naast elkaar: zelfde getallen, 7 tegen 28 | Hypothese |
| Een algoritme merkt vanzelf dat de rij al klaar is | Antwoord B of C bij moment 2 | Bij klik 1 van slide 8 hardop zeggen wat selection sort weet | Klik 1 van slide 8: selection sort weet pas dat 1 de kleinste is als hij alle anderen heeft bekeken | Hypothese |
| Minder vergelijkingen betekent altijd beter | Kiest insertion sort bij opdracht 3b (zware dozen) | De twee tellers apart noemen: vergelijkingen en wissels | Opdracht 3b: als wisselen het dure werk is, wint selection sort | Hypothese |
| Een vergelijking die "nee" oplevert, telt niet | 11 in plaats van 12 bij moment 4 | Bij ronde 1 op het bord de "nee" hardop meetellen | De vraag "is de buur groter?" kost evenveel werk, wat het antwoord ook is | Hypothese |

## Materiaal

- Unplugged-alternatief: [Sorteren met kaarten](https://www.informaticaunplugged.nl/de-werkvormen/sorteren-met-kaarten/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-SA 4.0, ongeveer 25 minuten). Gebruik: werkbladen II tot IV vergelijken andere sorteermethodes; als extra oefening bij doel 3. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- B1.5` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Per tweetal een stapel van 8 kaartjes met de getallen 1 tot en met 8 (dient doel 1: insertion sort zelf ontdekken; een nieuw setje; de kaartjes van B1.4 hebben andere getallen). Bewaar ze: B1.6 gebruikt dezelfde stapels.
- Wisbordjes en stiften (controle van begrip bij doel 1, 2 en 3), briefjes voor het exit-ticket.
- Het programma [`sorteertellen.py`](sorteertellen.py) voor opdracht 5 (dient doel 2: tellen), vooraf klaargezet in de digitale leeromgeving. Het telt vergelijkingen en wissels precies zoals in de les. Het draait in elke Python 3-omgeving, bijvoorbeeld Thonny. In deze les komt geen foutmelding voor, dus er is geen verschil tussen Python 3.11 en oudere versies.
- Slide 6, 8 en 9 zijn animaties die alleen aan het kliknummer hangen: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
