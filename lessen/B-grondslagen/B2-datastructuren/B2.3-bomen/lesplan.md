# Lesplan B2.3: Bomen

| | |
| --- | --- |
| **Code** | B2.3 |
| **Domein** | B Grondslagen, subdomein B2 Datastructuren |
| **Eindtermen** | B2 (abstracte datastructuren vergelijken op elegantie en efficiëntie: de zoekboom, vergeleken met een gesorteerde lijst en met een keten, met stappen tellen als in B1.7) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B2.2 Stapel en wachtrij |
| **Volgende les** | B2.4 Grafen |
| **Voorkennis** | binair zoeken met laag, hoog en midden, en dat het hoogstens ⌊log₂ n⌋ + 1 vergelijkingen kost (havo: door te halveren en te tellen; B1.3); de keten met knopen, wijzers en kop, `None` als einde, en de telregels van B2.1: een knoop bekijken is 1 stap, een nieuwe knoop maken is 1 stap, een element opschuiven is 1 stap; een dictionary met drie sleutels en opzoeken met `["sleutel"]` (D1.16, D1.17); een `while`-lus met een voorwaarde (D1.7); `None` als "niets" (D1.11). Nieuw en in één zin uitgelegd op slide 11: de schrijfwijze `is not None`. Vwo, opdracht 6c: `not` (D1.6) en twee namen voor dezelfde dictionary (D1.13, vwo-opdracht 5). Vwo, opdracht 7: recursie (D1.28) |

**Aansluiting op B2.1 en B2.2.** B2.1 gaf de woorden knoop, wijzer en kop, en liet zien dat een rij bij invoegen opschuift (n opschuiven en één neerzetten). B2.2 eindigde met de vraag "wat als elke knoop twee volgende heeft?"; de ontdekking van deze les begint bij binair zoeken, en de brug op slide 2 en slide 5 pakt die vraag op.

**Aansluiting op B2.4.** B2.4 (grafen) neemt aan dat deze les de woorden knoop en kant voor een boom gebruikte. Dat gebeurt op slide 7. De vooruitblik op slide 20 belooft alleen dat een boom precies één route per knoop heeft en dat een graaf er meer kan hebben; B2.4 heeft zelf zijn ontdekking.

**Wat deze les niet doet.** Geen verwijderen uit een boom, geen boom in balans houden (AVL- of rood-zwartbomen), geen doorlopen van een boom (voororde, inorde), geen bomen met meer dan twee kinderen (mappen op een computer worden in één zin genoemd), geen O-notatie. Invoegen in code is alleen voor vwo (opdracht 6c). Geen klassen: een knoop is een dictionary, zodat havo de code kan lezen. Recursie (`diepte`) is alleen een extra voor vwo (opdracht 7).

Woorden in deze les: **boom** (knopen met kanten ertussen, geen kringen), **wortel** (de bovenste knoop), **kind** (een knoop direct onder een andere knoop, met een kant ertussen; kinderen, een linker- en een rechterkind), **blad** (een knoop zonder kinderen; bladeren), **kant** (de lijn tussen een knoop en zijn kind; soms tak), **zoekboom** (een boom waarin links alles kleiner is en rechts alles groter), **in balans** (een boom waarin elk niveau zo vol mogelijk is) en **scheef** (een boom die op een keten lijkt). Het woord **niveau** gebruik ik voor een rij knopen op dezelfde afstand van de wortel; het woord "diepte" laat ik weg, tenzij een leerling erom vraagt.

Telregel (dezelfde als in B2.1): een knoop bekijken is 1 stap, een nieuwe knoop maken is 1 stap. Zoeken kost dus het aantal knopen dat je bekijkt. Invoegen kost het aantal knopen dat je bekijkt plus 1. Bij de gesorteerde lijst tel ik op dezelfde manier: eerst de plek zoeken (een vergelijking is 1 stap, B1.3), dan opschuiven en neerzetten (B2.1).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een zoekboom **tekenen** door getallen in een gegeven volgorde in te voegen, en de woorden wortel, kind en blad gebruiken (toepassen). Je laat het zien door de boom te tekenen en de wortel en de bladeren te benoemen;
2. een getal **zoeken** in en **invoegen** in een zoekboom door bij elke knoop links of rechts te gaan, en het aantal stappen tellen (toepassen). Je laat het zien door de route en het aantal stappen op te schrijven;
3. **voorspellen** hoeveel knopen je bekijkt als de getallen in een gegeven volgorde zijn ingevoegd (in balans of scheef), en zo een zoekboom met een gesorteerde lijst vergelijken (toepassen). Je laat het zien door dat aantal op te schrijven voor een gegeven volgorde en de stappen bij de lijst, de boom in balans en de scheve boom te noemen.

Waarom dit ertoe doet: een gesorteerde lijst zoekt snel (binair zoeken, B1.3) maar kost bij invoegen veel opschuiven (B2.1). Een keten voegt snel in maar zoekt traag. Een boom kan allebei, als hij in balans is. Dat is de vergelijking van eindterm B2, in één les.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen tekenen eerst zelf de routes van binair zoeken en zien dat dat een boom is. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over binair zoeken, wisbordjes; mondeling een vraag over een dictionary | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3 | Geeft zeven getallen en vraagt om alle routes van binair zoeken | Tekent met de buur |
| 0:06 | Ontdekken | 4 | Laat de kaart per niveau zien en de route naar 19 | Vergelijkt met de eigen tekening, zegt links of rechts |
| 0:09 | Ontdekken | 5 | De ontdekking in één zin, dan het woord boom | Zegt de ontdekking in eigen woorden |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 7 | De woorden wortel, kind en blad | Wijst knopen aan |
| 0:13 | Controle 1 | 8 | Wisbordvraag over bladeren | Schrijft, steekt op |
| 0:14 | Uitleg stap 2, voordoen | 9 | Zoeken in de boom, hardop | Zegt links of rechts voor de klik |
| 0:17 | Controle 2 | 10 | Wisbordvraag: zoek 11 | Schrijft, steekt op |
| 0:18 | Uitleg stap 2, vervolg | 11 | De zoekregel in Python | Volgt de code regel voor regel |
| 0:21 | Uitleg stap 3, voordoen | 12 | Invoegen, hardop, zeven getallen | Zegt vanaf klik 4 mee |
| 0:25 | Controle 3 | 13 | Wisbordvraag: voeg 15 in | Schrijft, steekt op |
| 0:26 | Uitleg stap 4 | 14 | Dezelfde getallen op volgorde: de scheve boom | Voorspelt, tekent, kijkt |
| 0:29 | Controle 4 | 15 | Wisbordvraag: 1 tot 5 op volgorde | Schrijft, steekt op |
| 0:30 | Uitleg stap 4, vervolg | 16 | Lijst, boom in balans en scheve boom naast elkaar | Schrijft per rij drie getallen, kijkt dan |
| 0:32 | Begeleide inoefening, controle 5 | 17 | Opdracht 1 van het werkblad: ik, wij, jij | Tekent de boom, voegt 45 in |
| 0:37 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

Samen (één getal per rij van de tabel): 3 + 3 + 3 + 1 + 1 + 2 + 1 + 3 + 1 + 3 + 4 + 1 + 3 + 1 + 2 + 5 + 9 + 4 = 50 minuten (de laatste rij is exit-ticket 3 plus vooruitblik 1).

Het langste stuk uitleg achter elkaar zijn slide 11 en 12: 7 minuten, waarin de klas bij elke stap zegt wat er gebeurt.

Loopt de les uit: sla slide 11 (de code) over; de leerlingen lezen `zoek` dan in opdracht 6a. Scheelt dat te weinig, dan wordt het zelfstandig werken 7 minuten en vervalt opdracht 4 voor havo (huiswerk). Controle 4 en het exit-ticket sla ik nooit over: daar zit doel 3.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit B1.3: binair zoeken in 15 getallen, hoogstens hoeveel vergelijkingen? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (4). 15, 7, 3, 1 halveren geeft vier keer kijken.
- Wie B (7) kiest, geeft de index van het midden of het aantal getallen in een helft.
- Wie C (8) kiest, rondt 15 gedeeld door 2 naar boven af.
- Wie D (15) kiest, denkt aan lineair zoeken.
- Mondeling, uit D1.16 (een eerdere unit): `knoop = {"waarde": 14, "links": None}`. "Wat geeft `knoop["waarde"]`? En `knoop["links"]`?" Veertien en `None`. Ik kies een leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen. Wie dit niet weet, haakt straks af bij slide 11; ik loop die code dan extra langzaam na.
- Brug: "Vier. Onthoud dat getal; het komt zo terug in een plaatje." De vorige les eindigde met "wat als elke knoop twee volgende heeft?". Dat plaatje maken we vandaag.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | De routes van binair zoeken vormen een boom: elk getal heeft precies één route (zelf ontdekt) | Nog geen namen behalve boom |
| 1 | 7 | De woorden wortel, kind en blad | Geen diepte of hoogte (ik zeg niveau), geen ouders |
| 2 | 9, 11 | Zoeken in een zoekboom: kleiner naar links, groter naar rechts. Een knoop is een dictionary | Geen invoegen in code (vwo) |
| 3 | 12 | Invoegen is zoeken tot je een lege plek vindt; daar komt de nieuwe knoop | Geen verwijderen |
| 4 | 14, 16 | De volgorde van invoegen bepaalt de vorm: in balans of scheef, en dat zie je aan het aantal stappen | Geen balanceren, geen formules |

**Verbinding:** op slide 5 koppel ik twee weergaven van hetzelfde: de kaart van binair zoeken (B1.3) is de boom. Op slide 11 koppel ik de code van `zoek` aan de zinnen die ik op slide 9 hardop zei.

**Ontdekken (slide 3 tot en met 5, 9 minuten).**

1. Slide 3 (3 minuten): zeven getallen, `3 7 11 14 19 23 28`. "Binair zoeken kijkt eerst naar 14. Teken elke plek waar het kunt kijken, en trek een lijn van waar je was naar waar je daarna kijkt." Tweetallen, op kladpapier. Ik zeg geen woorden als boom of wortel. Vragen die helpen: "Waar kijk je als 14 te klein is?" "Welke getallen kun je daarna nog tegenkomen?" "Hoeveel plekken zijn er in totaal?"
2. Slide 4 (3 minuten): de kaart per niveau, daarna de route naar 19. Ik vergelijk met wat de klas tekende. Bij elke stap van de route zegt de klas links of rechts. Een leerling zegt dat elk getal precies één route heeft.
3. Slide 5 (1 minuut): de ontdekking in één zin. Nu krijgt het plaatje zijn naam: een boom, op zijn kop, met de wortel bovenaan.

## Voordoen (hardop denken)

**Slide 9, 3 minuten: zoeken.** De boom van slide 4 staat er al. Eén klik per zoekopdracht. Voor elke stap zegt de klas links of rechts; ik zeg waarop ze let (het getal tegenover de knoop) en een leerling verklaart waarom die kant klopt.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik zoek 19. Ik begin bij de wortel: 14. 19 is groter dan 14, dus rechts. 23. 19 is kleiner dan 23, dus links. 19: gevonden. Drie knopen bekeken." |
| 2 | "Nu 20. 14: rechts. 23: links. 19: 20 is groter, dus rechts. Daar is niets. 20 zit er niet in. Ook drie knopen bekeken." |

Dan: "In een zoekboom staat links van elke knoop alles wat kleiner is, en rechts alles wat groter is. Daarom kun je na elke stap de helft weggooien. Dat is dezelfde reden als bij binair zoeken."

**Slide 11, 3 minuten: de code.** Ik loop de code regel voor regel na en noem de waarden hardop: welke knoop, welk getal, welke kant. Haakt een leerling af, dan ga ik terug naar de zinnen van slide 9 en doe ik `zoek(boom, 20)` nog een keer langs de boom. Ik leg per klik één stuk uit.

- Klik 1: "Een knoop is een dictionary: de waarde, en een kind links en een kind rechts. Heeft een knoop geen kind, dan staat er `None`. Dat ken je van het einde van de keten."
- Klik 2: "Ik begin bij de wortel. Zolang er een knoop is, ga ik door. `is not None` lees je als: is niet niets."
- Klik 3: "Is dit het getal? Dan klaar: `True`."
- Klik 4: "Te klein? Dan naar links. Anders naar rechts."
- Klik 5: "Als de lus stopt, was er geen knoop meer: het getal zit er niet in."

Een waarde in een dictionary kan dus weer een dictionary zijn. De schrijfwijze is dezelfde als bij een lijst van dictionaries (D1.17): eerst de ene sleutel, dan de volgende (`boom["links"]["waarde"]`). Dat zeg ik in één zin.

**Slide 12, 4 minuten: invoegen.** Eén klik per getal. Ik denk hardop en laat de klas vanaf klik 4 meezeggen.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Een lege boom. 14 wordt de wortel. Eén stap." |
| 2 | "7. Ik begin bij de wortel. 7 is kleiner dan 14, dus links. Daar is niets. Hier komt 7. Twee stappen: één bekeken, één gemaakt." |
| 3 | "23. Groter dan 14: rechts. Leeg. Twee stappen." |
| 4 | "3. Kleiner dan 14: links, 7. Kleiner dan 7: links. Leeg. Drie stappen." |
| 5 tot 7 | "11, 19, 28. Elk drie stappen. Samen 17 stappen voor zeven getallen." |

Slotzin: "Dit is precies de boom van het begin. De volgorde 14, 7, 23, 3, 11, 19, 28 maakt hem."

**Slide 14, 3 minuten: op volgorde invoegen.** Ik zeg waarop de klas let: hoeveel kinderen elke knoop krijgt. Een leerling verklaart daarna waarom de boom scheef wordt. Eerst voorspellen: de klas tekent één minuut zelf de boom van 3, 7, 11, 14, 19, 23, 28 (van klein naar groot). Daarna klik ik door. Klik 1 tot en met 3 hardop: "3 is de wortel. 7 is groter: rechts. 11 is groter dan 3 en groter dan 7: weer rechts. Zie je wat er gebeurt? Elke knoop krijgt alleen een rechterkind." Klik 4 tot en met 7 zegt de klas voor. Bij klik 7: "Samen 28 stappen, net waren het er 17." Klik 8, zoek 28: "Zeven knopen bekeken. Dit is een keten (B2.1)."

**Slide 16, 2 minuten: de tabel.** Ik zeg waarop de klas let: waar het getal van de boom in balans verschilt van dat van de scheve boom. Een leerling verklaart dat verschil. Twee rondes, één per rij van de tabel. Per ronde schrijft iedereen drie getallen op het wisbordje (lijst, boom in balans, scheve boom); daarna klik ik de drie cellen open.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Een wortel met twee kinderen, elk kind weer twee kinderen, verder niets: hoeveel bladeren? | C (4) | 1 | Slide 7, klik 3, een leerling wijst de bladeren aan |
| 2 | 10 | Zoek 11 in de boom: hoeveel knopen bekijk je? | B (3) | 2 | Slide 9 opnieuw, de klas zegt bij elke knoop links of rechts |
| 3 | 13 | Voeg 15 in: waar komt de nieuwe knoop? | C (links van 19) | 2 | Slide 12 opnieuw, klik 5 en 6, de klas zegt de route voor 15 |
| 4 | 15 | 1, 2, 3, 4, 5 op volgorde ingevoegd: hoeveel knopen voor 5? | D (5) | 3 | Slide 14 tot en met klik 4, een leerling tekent de boom op het bord |
| 5 | 17 | Opdracht 1c: waar komt 45 in de boom van 40, 20, 60, 10, 30, 50, 70? | links van 50 (4 stappen) | 1, 2 | Opdracht 1c samen op het bord, route zeggen bij elke knoop |

**Begeleide inoefening (slide 17, 5 minuten), werkblad opdracht 1.** Voeg in deze volgorde in: 40, 20, 60, 10, 30, 50, 70.

- 1a, ik doe: 40, 20, 60 op het bord. Bij elk getal zeg ik links of rechts.
- 1b, wij doen: 10 en 30, in tweetallen, twee minuten. 10 links van 20, 30 rechts van 20.
- 1c, jij doet: 50 en 70 alleen. Daarna voegt iedereen 45 in. Na een minuut op het wisbordje: waar komt 45? Pas dan klik ik.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (2): de leerling telt de kinderen van de wortel. Antwoord B (3): de leerling telt de niveaus. Antwoord D (7): de leerling telt alle knopen.
- Moment 2, antwoord A (2): de leerling telt de kanten in plaats van de knopen. Antwoord C (4): de leerling loopt door na het vinden. Antwoord D (7): de leerling zoekt lineair.
- Moment 3, antwoord A of B (links of rechts van 11): de leerling gaat bij de wortel naar links, maar 15 is groter dan 14. Soms is de gedachte dat 15 "zo dicht mogelijk bij 14" moet komen. Antwoord D (rechts van 19): de leerling vergelijkt niet met 19.
- Moment 4, antwoord A of B: de leerling denkt aan een boom in balans (drie niveaus voor vijf knopen). Antwoord C (4): de leerling mist de laatste knoop.
- Moment 5, rechts van 50: de leerling vergelijkt niet met 50. Links van 60: de leerling stopt bij 60 en vergelijkt 45 niet met 50.

## Zelfstandig werken

**Slide 18, 9 minuten.** Begin pas als moment 3, 4 en 5 goed gingen. Ging moment 5 slecht, dan doe ik opdracht 1c eerst klassikaal en wordt opdracht 4 voor havo huiswerk.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3 en 4; vwo opdracht 3, 4 en 6c.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 5c.

Tijdsindeling per route (in de les gaat alles op papier; de computer is alleen thuis nodig, voor het testen van 6c en voor opdracht 7):

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Zoeken in een boom, hoeveel niveaus | in de les | huiswerk | 3 |
| 3 | vastzetting | Invoegen: 45, 5 en 65 | in de les | in de les | 3 (havo), 2 (vwo) |
| 4 | verdieping | Op volgorde invoegen: de scheve boom (4a, 4b, 4d); 4c en 4e zijn huiswerk | in de les | in de les | 3 |
| 5 | verdieping | Lijst, boom in balans of scheef: kiezen | huiswerk | huiswerk | 5 |
| 6a, 6b | vastzetting | `zoek` volgen met een spoortabel, en een dictionary in een dictionary | huiswerk | huiswerk | 7 |
| 6c | synthese | `invoegen` afmaken, op papier: drie regels invullen (testen op de computer is huiswerk) | overslaan | in de les | 4 |
| 7 | verdieping | De diepte met een recursieve functie (D1.28) | overslaan | extra | 10 |

Havo: 3 + 3 + 3 = 9 minuten. Vwo: 2 + 3 + 4 = 9 minuten.

Huiswerk: havo ongeveer 16 minuten (4c, 4e, 5, 6a en 6b). Vwo ongeveer 24 minuten (2, 4c, 4e, 5, 6a, 6b en 6c testen).

Ik loop eerst langs de leerlingen die bij moment 2 of 3 twijfelden. Wie bij moment 3, 4 of 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 3, het getal 45, waarvan de route in opdracht 1c al is voorgedaan, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Hoe controleer je dat?", bij opdracht 4 en 6 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 19, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur. Onderaan schrijft de leerling wat hij nog niet snapt. De vragen staan op de slide in kort Nederlands; ik lees ze voluit voor.

1. Voeg 5, 3 en 8 in (in die volgorde). Teken de boom, benoem wortel en bladeren. (doel 1; 5 wortel, 3 links, 8 rechts; 3 en 8 zijn bladeren)
2. Voeg daarna 4 in. Waar komt 4, en hoeveel stappen kost dat? (doel 2; antwoord: rechts van 3; 3 stappen: 5 en 3 bekijken, één knoop maken)
3. 1 tot 6 op volgorde ingevoegd: hoeveel knopen voor 6? (doel 3; antwoord: 6; de boom is scheef, een keten)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: rechts van 3 en 3 stappen … %, anders … %. Vraag 3: 6 … %, 3 … % (de leerling denkt dat een boom altijd snel is), anders … %. Is minder dan 80% goed bij vraag 3, dan toon ik aan het begin van B2.4 slide 14 van deze les (1 tot 5 op volgorde) en laat ik de klas het aantal knopen voor 5 nog een keer zeggen, voordat B2.4 begint.

Slide 20 is de vooruitblik: in een boom is er van de wortel naar elke knoop precies één route. Wat als je knopen op meer dan één manier kunt bereiken, zoals vrienden in een vriendengroep? Dat is een graaf (B2.4).

## Differentiatie havo/vwo

- **Havo:** tekenen en tellen op papier (opdracht 2, 3, 4) en de code lezen en volgen (6a, 6b). De zoekboom wordt niet zelf geschreven. Opdracht 5 (kiezen) is huiswerk.
- **Vwo:** daarnaast `invoegen` schrijven met een `while`-lus (6c). Hier maken ze gebruik van het feit dat een variabele naar dezelfde dictionary kan wijzen (D1.13, vwo-opdracht 5): `knoop["links"] = ...` verandert de boom zelf. Als extra de diepte met een recursieve functie (opdracht 7, alleen voor wie D1.28 heeft gehad).
- **Sneller klaar (beide):** opdracht 5c: waarom een gesorteerde lijst met `append` beter is dan een zoekboom als de getallen altijd op volgorde binnenkomen.
- **Meer steun nodig:** bij opdracht 1 de boom van 40, 20 en 60 al getekend, en bij opdracht 3 de eerste route voorgedaan.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Zoekboom | zoekboom | Een boom waarin links alles kleiner is en rechts alles groter | De boom van 14, 7, 23, 3, 11, 19, 28 | Een boom waarin de getallen door elkaar staan |
| Blad | blad | Een knoop zonder kinderen | 3, 11, 19 en 28 in de boom van slide 7 | 7, want 7 heeft twee kinderen |
| In balans | in balans | Elk niveau zo vol mogelijk | De boom die je invoegt in de volgorde 14, 7, 23, 3, 11, 19, 28 | De boom van 3, 7, 11, 14, 19, 23, 28 (scheef) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een zoekboom is altijd snel | Antwoord A of B bij moment 4, antwoord 3 bij exit-vraag 3 | Op slide 14 eerst zelf laten tekenen, voor ik klik | Slide 14: dezelfde getallen op volgorde, zeven knopen onder elkaar | Hypothese |
| Links van een knoop staat alleen zijn linkerkind, rechts alleen zijn rechterkind | Antwoord A of B bij moment 3, "15 past niet naast 14" | Op slide 9 zeggen dat links alles staat wat kleiner is | Slide 9: links staat alles wat kleiner is, ook de kleinkinderen | Hypothese |
| De wortel is het kleinste (of grootste) getal | Zet 3 bovenaan | Op slide 7 zeggen dat de wortel de bovenste knoop is | Slide 12: de wortel is het eerste getal dat je invoegt | Hypothese |
| Een knoop heeft altijd twee kinderen | Tekent bij 1c een boom met bladeren op twee niveaus | Op slide 7 zeggen dat een knoop hoogstens twee kinderen heeft | Slide 14: bij een scheve boom heeft elke knoop één kind | Hypothese |
| Invoegen kost één stap, je zet het er gewoon neer | Schrijft 1 stap bij opdracht 3 | Op slide 12 hardop "één bekeken, één gemaakt" zeggen | Slide 12: eerst zoeken, dan maken | Hypothese |
| Een boom en een keten hebben niets met elkaar te maken | Mist het verband bij opdracht 4d | Op slide 5 zeggen dat ook een boom uit knopen bestaat | Slide 14: de scheve boom is een keten (B2.1) | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B2.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, kladpapier, briefjes voor het exit-ticket. Doel: wisbordjes bij elk controlemoment (doel 1, 2 en 3); kladpapier om op slide 3 zelf de routes te tekenen (doel 1).
- Computers met Python zijn in de les niet nodig; thuis voor het testen van 6c en voor opdracht 7 (dient doel 2: invoegen in code controleren). Er komt geen foutmelding in de les voor.
- De code op slide 11 past zonder verkleinen op de slide (11 regels).
- Het woord kring valt één keer, bij slide 5: een boom heeft geen kringen. B2.4 bouwt daarop.
- Slide 4, 7, 9, 12 en 14 zijn animaties waarvan de stand alleen van het kliknummer afhangt: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. Het pad dat oplicht (met een kleine vertraging per knoop) is alleen versiering van die ene stand.
- De getallen op slide 16 zijn nageteld met code die de stappen telt: een boom in balans met 1023 knopen heeft tien niveaus (1 + 2 + 4 + … + 512 = 1023), en binair zoeken in 1023 getallen kost hoogstens ⌊log₂ 1023⌋ + 1 = 10 vergelijkingen (B1.3). Invoegen in de gesorteerde lijst is in het ergste geval 10 (plek zoeken) + 1023 (opschuiven) + 1 (neerzetten) = 1034. Wie het zoeken vergeet, komt op 1024; het beeld verandert daar niet door.
- "Willekeurige volgorde" (opdracht 5b): een zoekboom van 1000 getallen in willekeurige volgorde wordt in de praktijk ruim 20 niveaus diep (uitgeprobeerd met 200 bomen: 18 tot 29, gemiddeld 22), dus ongeveer twee keer zo diep als een boom in balans, en lang niet 1000.
