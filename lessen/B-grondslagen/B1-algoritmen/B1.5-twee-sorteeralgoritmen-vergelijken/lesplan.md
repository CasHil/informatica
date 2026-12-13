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

Aan het eind van de les kan de leerling:

1. insertion sort **uitvoeren** op een rij van hoogstens 8 getallen (toepassen). Je laat het zien door na elke ronde de rij op te schrijven.
2. voor selection sort en insertion sort op dezelfde rij de vergelijkingen en wissels **tellen** (toepassen). Je laat het zien door per algoritme twee getallen op te schrijven.
3. **kiezen** welk algoritme het beste past bij een gegeven rij (evalueren). Je laat het zien door het algoritme te noemen, met het beste of ergste geval van insertion sort als reden.

De doelen komen pas op slide 5: de klas bedenkt insertion sort eerst zelf met kaarten in de hand.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over selection sort, traceervraag over wisselen | Schrijft een letter op |
| 0:04 | Ontdekken | 3 en 4 | Kaartspel: houd je rij steeds gesorteerd | Legt kaarten op hun plek |
| 0:11 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:12 | Voordoen | 6 | Insertion sort hardop, telt mee | Zegt "wissel" of "ligt goed" |
| 0:18 | Controle van begrip | 7 | Wisbordvraag: de rij na ronde 3 | Kiest een letter |
| 0:20 | Uitleg: de wedstrijd | 8 en 9 | Beide algoritmen op een gesorteerde en een omgekeerde rij | Voorspelt de winnaar |
| 0:27 | Controle van begrip | 10 | Wisbordvraag: selection sort op een gesorteerde rij | Kiest een letter |
| 0:29 | Uitleg: beste en ergste geval | 11 | De tabel, met de woorden uit B1.2 | Voorspelt de rij "door elkaar" |
| 0:32 | Controle van begrip | 12 | Wisbordvraag: welk algoritme kies je? | Kiest een letter |
| 0:34 | Begeleide inoefening | 13 | Doet ronde 1 voor, laat dan los | Werkblad opdracht 1 |
| 0:39 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:47 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 6: 6 minuten, en de klas doet vanaf klik 6 mee.

> **Loopt de les uit?** Speel de wedstrijd op slide 9 maar half (klik 1 tot en met 3) en noem de eindstand. Kort daarna het zelfstandig werken in: opdracht 2 en 3 worden huiswerk. Sla controle 3 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** De rij 5 3 8 1 6. Hoe ziet hij eruit na ronde 1 van selection sort? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (1 3 8 5 6). De 1 wisselt met de 5.
- A (1 5 3 8 6): de leerling schuift op. Zeg: "Dat is een andere manier. Daar komen we zo op."
- C: de leerling ruilt buren. D: de leerling sorteert alles in één keer.

Daarna twee vragen, mondeling:

- `a = 3`, `b = 5`, `hulp = a`, `a = b`, `b = hulp`. "Wat zijn `a` en `b` nu?" 5 en 3. Wie "5 en 5" zegt, vergeet het hulpvakje.
- "Hoeveel vergelijkingen kostte ronde 1?" Vier. Schrijf "ronde 1: 4 vergelijkingen" op het bord.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee, en tussen de stappen doet de klas iets.

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Een nieuwe kaart schuif je naar zijn plek in het gesorteerde deel | De naam, tellen |
| 1 | 6 | Insertion sort in rondes, met vergelijkingen en wissels geteld | Code |
| 2 | 8 en 9 | Evenveel getallen, toch heel verschillend veel werk | De woorden beste en ergste geval |
| 3 | 11 | Beste en ergste geval gelden ook voor sorteren | Een formule (havo), groei met n (B1.7) |

**Slides 3 en 4, 7 minuten.** Zeg tot slide 4 niets over een naam.

1. Elk tweetal krijgt een geschudde stapel kaartjes 1 tot en met 8. "Pak steeds de bovenste kaart en leg hem meteen op de goede plek in je rij." De een legt, de ander vertelt hardop wat de eerste doet. Na één stapel wisselen ze.
2. Loop rond. Helpende vragen: "Waar begin je te kijken als er een kaart bij komt?" "Moet je de kaarten links nog bekijken als je de plek al weet?"
3. Vraag klassikaal: "Wat deed je met een nieuwe kaart?" Schrijf de woorden van een leerling op het bord. "Is dit hetzelfde als vorige les?" Nee: nu pak je wat er komt, in plaats van het kleinste te zoeken.
4. Slide 4: geef de naam, insertion sort of sorteren door invoegen. Zo sorteren veel mensen de kaarten in hun hand.

**Slides 8 en 9, 7 minuten.** Selection sort en insertion sort sorteren tegelijk dezelfde 8 getallen; één klik is één ronde voor allebei. Laat steeds eerst voorspellen: "Wie is eerder klaar?"

| Slide | Rij | Wat je zegt | Eindstand |
| --- | --- | --- | --- |
| 8, klik 1 | 1 tot en met 8 | "Selection sort weet niet dat de 1 al vooraan staat. Insertion sort vraagt één keer: is 1 groter? Nee." | |
| 8, klik 7 | | "Selection sort merkt niet dat de rij al klaar is." | 28 en 0 tegen 7 en 0 |
| 9, klik 4 | 8 tot en met 1 | "Na vier rondes staat alles goed, maar selection sort blijft zoeken." | |
| 9, klik 7 | | "Nu is insertion sort niet sneller, en hij wisselt veel vaker." | 28 en 4 tegen 28 en 28 |

Een leerling legt uit waarom selection sort op de gesorteerde rij 28 vergelijkingen doet. Dat is het antwoord op opdracht 2c van B1.4.

**Slide 11, 3 minuten.** De tabel krijgt een derde rij: 5 2 7 1 8 3 6 4. Vraag eerst: "Wat doet selection sort hier?" 28. Klik: selection sort 28 en 5, insertion sort 18 en 13. Haal dan de woorden uit B1.2 terug:

- "Het **beste geval** is de rij waarop een algoritme het minste werk heeft. Voor insertion sort is dat een gesorteerde rij."
- "Het **ergste geval** is de rij waarop het meeste werk nodig is. Voor insertion sort is dat een omgekeerde rij."
- "Bij selection sort zijn die twee voor vergelijkingen gelijk: altijd 28."

**Verbinding:** het beste en ergste geval ken je van lineair zoeken (B1.2). Op slide 8 en 9 zie je beide algoritmen naast elkaar, op slide 11 in een tabel.

## Voordoen (hardop denken)

**Slide 6, 6 minuten.** Dezelfde rij als bij de ophaalvraag: 5 3 8 1 6. Spreek eerst af wat je telt:

- "Een **vergelijking** is: twee getallen bekijken en zeggen welke groter is. Een **wissel** is: twee kaarten ruilen."
- "Ik laat de nieuwe kaart naar links zakken. Is de buur links groter, dan wissel ik. Zo niet, dan ligt hij goed."

Zeg elke ronde dezelfde twee zinnen: "Ik pak de volgende kaart." en "Is de buur links groter?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eén kaart alleen is altijd gesorteerd. Het gesorteerde deel is de 5." |
| 2 en 3 | "Ronde 1: ik pak de 3. Is 5 groter dan 3? Ja: wissel. Eén vergelijking, één wissel." |
| 4 en 5 | "Ronde 2: de 8. Is 5 groter? Nee, de 8 ligt goed. De 3 hoef ik niet te bekijken." |
| 6 tot 9 | "Ronde 3: de 1. 8 groter? Wissel. 5 groter? Wissel. 3 groter? Wissel. Drie vergelijkingen, drie wissels." |
| 10 tot 12 | "Ronde 4: de 6. 8 groter? Wissel. 5 groter? Nee. Samen zeven vergelijkingen en vijf wissels." |

Vanaf klik 6 zegt de klas "wissel" of "ligt goed" voordat je klikt. Na klik 12 legt een leerling uit waarom de 3 bij klik 5 niet meer bekeken hoeft te worden. Wijs dan naar het bord: selection sort deed hier 10 vergelijkingen en 3 wissels. "Minder vergelijkingen, meer wissels. Is dat altijd zo?"

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | 6 3 8 2 5 4: de rij na ronde 3 van insertion sort? | C (2 3 6 8 5 4) | 1 | Doe ronde 1 tot en met 3 met kaartjes voor de klas |
| 2 | 10 | Selection sort op 6 gesorteerde getallen: hoeveel vergelijkingen? | A (15) | 2 | Schrijf 5 + 4 + 3 + 2 + 1 uit op het bord |
| 3 | 12 | 1000 gesorteerde namen, achteraan één erbij. Welk algoritme is het snelst? | B (insertion sort) | 3 | Terug naar slide 11: welke rij lijkt hierop? |
| 4 | 13 | Opdracht 1: totaal aantal vergelijkingen en wissels | 12 en 9 | 1 en 2 | Ronde 4 en 5 samen op het bord |

Wat een fout antwoord betekent:

- Moment 1, A: ronde 1 pakt de tweede kaart, niet de eerste. B: dat is selection sort; vraag: "Pak je het kleinste, of de volgende?" D: alles in één keer gesorteerd.
- Moment 2, B (5) of C (0): de leerling denkt dat elk algoritme merkt dat de rij klaar is. D (36): alles met alles vergeleken.
- Moment 3, A: de leerling onthoudt dat selection sort weinig wisselt, maar hier is zoeken het werk. C: de leerling denkt dat het werk alleen van de lengte afhangt. D: half goed; het werk hangt van de naam af, maar is altijd minder dan bij selection sort.
- Moment 4, 11 vergelijkingen: een "nee" niet geteld. 10 of 8 wissels: een wissel in ronde 5 vergeten.

**Slide 13, 5 minuten: werkblad opdracht 1.** Insertion sort op 4 7 2 9 5 1.

- Ronde 1 doe jij voor: "Ik pak de 7. Is 4 groter? Nee. Eén vergelijking, nul wissels."
- Ronde 2 en 3 in tweetallen.
- Ronde 4 en 5 alleen. Daarna het totaal op het wisbordje (moment 4).

## Zelfstandig werken

**Slide 14, 8 minuten.** Begin pas als moment 3 en 4 goed gingen. Alles gaat op papier; de kaartjes mogen op tafel blijven.

De slide noemt de route: havo maakt opdracht 2 en 3, vwo opdracht 3 en 4a tot en met 4c. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Insertion sort met tellen | samen | samen |
| 2 | vastzetting | Selection sort op dezelfde rij, vergelijken | in de les | niet |
| 3 | verdieping | Welk algoritme past bij deze rij? | in de les | in de les |
| 4 | verdieping | 100 getallen, de formule, nooit meer dan | niet | 4a tot en met 4c in de les, 4d huiswerk |
| 5 | vastzetting | Het telprogramma uitvoeren op 100 getallen | huiswerk | huiswerk |
| 6 | synthese | Een rij die bijna goed staat | extra | extra |

Huiswerk: havo opdracht 5 (ongeveer 15 minuten), vwo opdracht 4d en 5 (ongeveer 20 minuten). Zet `sorteertellen.py` vooraf klaar in de digitale leeromgeving. Wie bij moment 3 of 4 fout had, maakt eerst met jou opdracht 2 (havo) of 3 (vwo).

## Afsluiting (exit-ticket)

**Slide 15, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Voer insertion sort uit op 4 1 3 2. Schrijf de rij na elke ronde op. (doel 1, antwoord: 1 4 3 2, 1 3 4 2, 1 2 3 4)
2. Hoeveel vergelijkingen en wissels waren dat? (doel 2, antwoord: 6 en 4)
3. Een rij van 1000 getallen staat al op volgorde. Welk algoritme is sneller klaar, en waarom? (doel 3, antwoord: insertion sort, want elke kaart ligt meteen goed)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 met reden … %, "even snel" … %. Heeft minder dan 80% vraag 3 goed, stel dan in B1.6 bij de ophaalvraag de extra vraag "En als de rij al gesorteerd is?".

**Slide 16.** "Op een omgekeerde rij doen allebei 28 vergelijkingen. Kan het met veel minder? Volgende les: verdeel en heers."

## Differentiatie havo/vwo

- **Havo:** tellen met de hand, per ronde. Selection sort op de rij van opdracht 1 (opdracht 2) hoort bij de basis. Geen formule: bij opdracht 5 voorspelt havo met de tabel van 8 getallen.
- **Vwo:** slaat opdracht 2 over en redeneert in opdracht 4: n(n − 1)/2 vergelijkingen voor selection sort, het beste en ergste geval van insertion sort, en waarom insertion sort nooit meer vergelijkingen doet.
- **Sneller klaar:** opdracht 6, een rij die bijna goed staat.
- **Meer steun nodig:** laat de leerling bij opdracht 1 en 2 met de kaartjes werken.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Insertion sort | insertion sort (sorteren door invoegen) | Elke ronde de volgende kaart naar links laten zakken tot hij goed ligt | De rondes van slide 6 | Het kleinste in de rest zoeken |
| Vergelijking | vergelijking | Twee getallen bekijken en zeggen welke groter is, ook als het antwoord nee is | 4 > 7? Nee | Twee kaarten ruilen |
| Wissel | wissel | Twee kaarten van plek ruilen | 7 > 2? Ja: wissel | Een kaart die al goed ligt |
| Beste en ergste geval | beste geval, ergste geval | De rij waarop het algoritme het minste of het meeste werk heeft | Gesorteerd en omgekeerd bij insertion sort | Het gemiddelde |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Insertion sort en selection sort zijn hetzelfde | Moment 1, B | Laat het kaartspel eerst zonder naam doen | "Pak je het kleinste uit de rest, of de volgende?" | hypothese |
| Een algoritme doet bij n getallen altijd evenveel werk | Moment 3, C; "even snel" op het exit-ticket | Laat slide 8 en 9 eerst voorspellen | Slide 8 en 9 naast elkaar: 7 tegen 28 | hypothese |
| Een algoritme merkt vanzelf dat de rij klaar is | Moment 2, B of C | Zeg bij slide 8, klik 1 wat selection sort weet | Slide 8, klik 1 | hypothese |
| Minder vergelijkingen is altijd beter | Insertion sort bij opdracht 3b | Noem de twee tellers apart | Opdracht 3b: wisselen is daar het dure werk | hypothese |
| Een "nee" telt niet als vergelijking | 11 bij moment 4 | Tel bij ronde 1 de "nee" hardop mee | De vraag kost evenveel werk, wat het antwoord ook is | hypothese |

## Materiaal

- Het deck (`slides.md`), het [werkblad](werkblad.md) (één per leerling) en de [antwoorden](antwoorden.md).
- Per tweetal een stapel kaartjes 1 tot en met 8. Bewaar ze: B1.6 gebruikt dezelfde stapels.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Het programma [`sorteertellen.py`](sorteertellen.py) voor opdracht 5, vooraf klaargezet in de digitale leeromgeving. Het draait in elke Python 3-omgeving, bijvoorbeeld Thonny.
- Unplugged, als extra oefening bij doel 3: [Sorteren met kaarten](https://www.informaticaunplugged.nl/de-werkvormen/sorteren-met-kaarten/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-SA 4.0), werkbladen II tot IV. Haal de bestanden van hun site.
