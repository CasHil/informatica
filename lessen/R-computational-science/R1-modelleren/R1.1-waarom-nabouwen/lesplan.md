# Lesplan R1.1: Modellen en simulaties: de werkelijkheid nabouwen

Er zwemmen 150 vissen in een vijver. Elk jaar komen er jonge bij en worden er veertig gevangen. Zijn er over acht jaar nog vissen? De klas stemt, en rekent het daarna jaar voor jaar uit. Eerst gaat het langzaam, dan ineens hard. Maar klopt dat ook in een echte vijver? De leerlingen ontdekken wat ze ongemerkt hebben aangenomen, en laten Python het rekenwerk overnemen om andere plannen te proberen.

| | |
| --- | --- |
| **Code** | R1.1 |
| **Domein** | R Computational science (keuzethema), subdomein R1 Modelleren |
| **Eindtermen** | R1 (aspecten van een andere wetenschap modelleren in computationele termen: hier een visbestand), D1 (een lus lezen en narekenen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | geen (eerste les van thema R; het thema bouwt op de kern, vooral D1) |
| **Volgende les** | R1.2 Een model maken: van metingen naar regels |
| **Voorkennis** | een variabele bijwerken uit zijn eigen oude waarde, `x = x + 1` (D1.2); `for` met `range` (D1.8); `while` met `and` (D1.6, D1.7); de spoortabel (D1.7); kommagetallen en `round()` (D1.3, C4.3); `print` met twee waarden (D1.1) |

**Termen voor heel thema R.** Deze les zet vier woorden vast: **model**, **aanname**, **simulatie** en **instelling**. Een instelling is een getal dat je kiest en dat in het model niet vanzelf verandert (groei, vangst, het beginaantal). Zeg niet "parameter": dat woord betekent sinds D1.11 iets anders. *Toestand* en *modelregel* komen in R1.2, *tijdstap* in R1.3, toeval in R1.4.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. in eigen woorden **uitleggen** wat een model is en een aanname van een gegeven model **noemen** (begrijpen). Je laat het zien op het exit-ticket.
2. een simulatie (een lus die een model laat draaien) **narekenen** (toepassen). Je laat het zien door bij controle 7 het aantal vissen na jaar 3 op te schrijven.
3. **aanwijzen** welke instelling je verandert om een wat-als-vraag te beantwoorden (toepassen). Je laat het zien bij controle 5 en werkblad opdracht 3.

De doelen komen pas op slide 9: de klas rekent eerst zelf met een model, en hoort daarna pas het woord.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over een lus, dan het overzicht | Schrijft een letter op |
| 0:03 | Ontdekken | 4 en 5 | Vijvervraag, dan jaar voor jaar | Stemt ja of nee, rekent drie jaren in tweetallen |
| 0:11 | Begrippen | 6 tot 8 | Vraagt wat de som wegliet, geeft model en aanname | Noemt wat ontbrak, controle 1 en 2 |
| 0:15 | Leerdoelen | 9 | Noemt de drie doelen | Luistert |
| 0:16 | Voordoen | 10 tot 12 | Denkt hardop bij de lus, geeft het woord simulatie | Zegt mee, controle 3 en 4 |
| 0:24 | Uitleg: instellingen | 13 tot 16 | Instelling, controle 5, wat-als-demo, controle 6 | Voorspelt, schrijft op |
| 0:31 | Begeleide inoefening | 17 | Ik doe, wij doen, jij doet | Werkblad opdracht 1, controle 7 |
| 0:36 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 6 minuten, en de klas zegt vanaf de tweede ronde mee.

> **Loopt de les uit?** Laat op slide 15 alleen vangst 30 en 20 zien, en kort het zelfstandig werken in tot 5 minuten; opdracht 3 wordt dan huiswerk. Sla slide 8 (aanname) en het exit-ticket nooit over.

## Voorkennis activeren

**Slides 2 en 3, 3 minuten.** Wat print een lus die `saldo = saldo * 2` drie keer doet? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (800): 100, 200, 400, 800.
- A (300): de leerling telt 100 + 200 en stopt.
- B (600): de leerling rekent 100 keer 2 keer 3.
- D (1600): een ronde te veel.

Daarna mondeling: "Welk type heeft `0.2`?" Een `float`. Twijfelt de klas, zeg dan dat 0.2 een kommagetal is: 20%.

Op slide 3 zeg je in een halve minuut wat het thema oplevert: "In vijf lessen bouw je zelf modellen. Vandaag reken je een vijver uit."

Heeft minder dan 80% slide 2 goed, doe de drie rondes dan eerst als spoortabel op het bord. Zonder dat patroon lukt de rest van de les niet.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 en 5 | Met één som die je jaar na jaar herhaalt, reken je de toekomst uit | De woorden model en simulatie, code |
| 1 | 6 tot 8 | Zo'n som is een **model**; wat het aanneemt is een **aanname** | Controleren of de aannames kloppen |
| 2 | 10 en 11 | Een lus laat het model draaien: een **simulatie** | Grafieken, bibliotheken |
| 3 | 13 tot 16 | De getallen bovenaan zijn **instellingen**: verander ze en draai opnieuw | Gevoeligheid (R1.5) |

**Slides 4 en 5, 8 minuten.**

1. Lees de drie regels van slide 4 voor. Iedereen schrijft ja of nee: zijn er over 8 jaar nog vissen? Tel de bordjes en zeg niet wie gelijk heeft.
2. Tweetallen rekenen 3 minuten jaar 1, 2 en 3 uit op papier.
3. Slide 5: vraag per jaar "Wat wordt het?" en klik dan. Bij jaar 8 komt er −15 uit: "Wat betekent dat?" De vijver is leeg.
4. Vraag: "Hadden we dit in het echt kunnen proberen?" (acht jaar wachten, vijver leeg) en "Wat was handig aan de som?" (je weet het voordat je iets kapotmaakt).

Helpende vragen: "Waar begin je bij het volgende jaar?" en "Welke som is steeds hetzelfde?"

**Slides 6 tot 8, 4 minuten.** Vraag eerst: "Wat uit de echte vijver zat niet in onze som?" Tweetallen, één minuut. Haal drie of vier antwoorden op (jonge vissen, roofvissen, voer, weer) en klik dan de vier aannames in. Slide 7 geeft het woord model; vraag op het wisbordje: "Is een plattegrond van school een model, ja of nee?" (controle 1). Slide 8 geeft het woord aanname; vraag op het wisbordje: "In een rekenmodel voor een busrit neem je aan dat elk stoplicht op groen staat. Is de reistijd van 12 minuten een aanname, ja of nee?" (controle 2).

**Slide 15, 3 minuten.** Begin met vangst 40: de lijn zakt naar nul.

1. "Welke vangst houdt de vijver precies op 150?" De klas schrijft een getal op.
2. Klik op 30: de lijn is vlak. Een leerling legt uit waarom: 20% van 150 is 30.
3. Klik op 29 en 31: na 20 jaar is het verschil groot.
4. Klik op 20: de lijn schiet omhoog naar 2017. Dat is de vraag van slide 16.
5. Zet het begin op 100 met vangst 30: nu zakt de lijn. Dat komt terug in opdracht 3.

**Verbinding:** op slide 10 wijst de klas aan welke regel de som van slide 5 is (regel 6).

## Voordoen (hardop denken)

**Slide 10, 6 minuten.** Het vijverprogramma, één klik per regel. De klas zegt mee vanaf de tweede ronde.

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "Ik maak een vakje vissen en zet er 150 in: het begin." |
| 2 | 2 | "De groei is 0,2. Dat is 20%." |
| 3 | 3 | "We vangen 40 per jaar." |
| 4 | 4 | "Ik tel de jaren. Ik begin bij 0." |
| 5 | 5 | "Zijn er nog vissen en is het nog geen jaar 20? Ja. Dan draait de lus." |
| 6 | 6 | "De som van net: 150 plus 0,2 keer 150, min 40. Dat is 140. Het nieuwe getal komt uit het oude." |
| 7 | 7 | "Een jaar verder." |
| 8 | 8 | "Laat het jaar en het aantal zien, afgerond: 1 en 140." |
| 9 | 5 | "Nog vissen? Ja. Terug naar boven." |
| 10 | 6 | "Dezelfde regel. Nu begint hij bij 140: dat geeft 128." |
| 11 | 7 | "Jaar 2." |
| 12 | 8 | "Weer een regel in de uitvoer." |
| 13 | 5 | "Zo gaat het door. Bij jaar 8 is vissen niet meer groter dan 0, en de lus stopt." |

Vraag na klik 12: "Welke regel is steeds hetzelfde, en welk getal steeds anders?" Regel 6, en vissen. Zeg bij klik 13 dat in het geheugen 140.0 staat; `round` maakt er alleen in de uitvoer 140 van.

**Slide 11, 1 minuut.** Het woord simulatie. "Waarom zou je nabouwen? In het echt duurt het te lang, is het te duur of kun je het niet terugdraaien. En je probeert snel veel varianten." Zeg erbij: een simulatie is zo goed als haar aannames. Vraag op het wisbordje: "Een dokter test een nieuw medicijn op echte patiënten. Is dat een simulatie, ja of nee?" (controle 3).

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Is een plattegrond van school een model, ja of nee? | Ja | 1 | Zeg dat een model ook een tekening of som is, niet alleen een maquette |
| 2 | 8 | Busritmodel: elk stoplicht groen, reistijd 12 minuten. Is 12 minuten een aanname, ja of nee? | Nee | 1 | Noem het verschil: een aanname kies je vooraf, 12 minuten is een uitkomst |
| 3 | 11 | Een dokter test een medicijn op echte patiënten. Is dat een simulatie, ja of nee? | Nee | 2 | Zet echt proberen naast het programma op slide 10 |
| 4 | 12 | Welke regel is de stap van één jaar? | B (regel 6) | 2 | Slide 10, klik 5 tot 8: welke regel doet de som? |
| 5 | 14 | We vangen 30 per jaar. Welke regel verander je? | A (regel 3) | 3 | Slide 10, klik 3 en 6: waar komt 40 vandaan? |
| 6 | 16 | Bij vangst 20 komen er 2017 vissen. Wat is er mis? | B (altijd ruimte) | 1 | Terug naar slide 6: welke aanname speelt mee? |
| 7 | 17 | Vijver B: vissen na jaar 3 | 233 (233,1 mag ook) | 2 | Jaar 3 samen: groei, optellen, aftrekken |

Wat een fout antwoord betekent:

- Moment 1, nee: de leerling denkt dat een model een schaalmodel of computerprogramma moet zijn.
- Moment 2, ja: de leerling haalt een aanname en een uitkomst door elkaar.
- Moment 3, ja: de leerling noemt elke proef een simulatie, ook in de echte wereld.
- Moment 4, A (regel 5): de leerling wijst de lus aan, niet de stap. C (regel 7): de jaarteller. D (regel 8): de uitvoer, die rekent niets.
- Moment 5, C (regel 6): de leerling past het model aan in plaats van de instelling. B (regel 4): verwarring met de jaarteller.
- Moment 6, A: de leerling geeft de computer de schuld. "Hij doet precies wat wij zeggen. Is de uitkomst gek, kijk dan naar de aannames."
- Moment 6, C of D: de leerling zoekt de fout in de instelling; het model heeft geen grens.
- Moment 7, 230 of 231: de groei is over 200 berekend in plaats van over 221. 243: de vangst is vergeten.

**Slide 17, 5 minuten: werkblad opdracht 1.** Vijver B: 200 vissen, groei 0,1, vangst 10.

- Jaar 1 doe jij op het bord: "200 plus 0,1 keer 200 is 220, min 10 is 210."
- Jaar 2 in tweetallen, dan klassikaal: 210 + 21 − 10 = 221.
- Jaar 3 alleen, op het wisbordje: moment 7.

## Zelfstandig werken

**Slide 18, 9 minuten.** Begin pas als moment 7 goed ging; doe anders eerst jaar 4 van opdracht 1 klassikaal. Alles in de les gaat op papier.

De slide geeft de route: havo maakt opdracht 2a, 2b en 3, vwo opdracht 2, 3 en 4. Iedereen maakt eerst opdracht 1 af. Wie klaar is, maakt opdracht 7. Opdracht 5 is huiswerk (computer, ongeveer 15 minuten); vwo maakt thuis ook opdracht 6 (ongeveer 15 minuten).

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Vijver B jaar voor jaar | samen | samen |
| 2 | De rij bij de kassa | a en b | in de les |
| 3 | Vijver met 100 vissen | in de les | in de les |
| 4 | Wanneer blijft het gelijk? | extra | in de les |
| 5 | Het programma draaien | huiswerk | huiswerk |
| 6 | Een grens van 300 vissen | extra | huiswerk |
| 7 | Zelf een model bedenken | extra | extra |

Vwo krijgt het niet allemaal af in 9 minuten. Zeg vooraf: "Vwo: eerst 2 en 3. Opdracht 4 als je tijd over hebt."

Loop eerst langs wie bij de wisbordjes twijfelde. Vraag bij opdracht 2: "Hoeveel komt er per minuut netto bij?" Wie 7, 10, 13 schrijft, vergeet dat de kassa ook mensen helpt.

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Op een briefje met naam, inleveren bij de deur:

1. Wat is een model? Noem één aanname van het vijvermodel. (doel 1)
2. 100 vissen, groei 0,5, vangst 40. Hoeveel vissen na jaar 1? (doel 2, antwoord 110)
3. Welke regel verander je voor groei 10%? (doel 3, antwoord regel 2)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %. Vraag 2: 110 … %, 150 … % (vangst vergeten), 60 … % (groei vergeten), anders … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, reken dan aan het begin van R1.2 eerst één vijverjaar voor op het bord.

**Slide 20.** Vooruitblik: "Ik gaf jullie 20% groei en 40 vangst. Maar waar komen zulke regels vandaan? Volgende les halen we een regel uit metingen."

## Differentiatie havo/vwo

- **Havo:** het model lezen, narekenen en een aanname noemen; een wat-als-vraag beantwoorden met een instelling.
- **Vwo:** ook uitleggen waarom een uitkomst niet klopt (opdracht 2d), een evenwicht verklaren (opdracht 4) en thuis een aanname in de code zetten (opdracht 6).
- **Sneller klaar:** opdracht 7, zelf een model bedenken.
- **Meer steun nodig:** doe jaar 1 van opdracht 1 nog eens voor. Laat bij opdracht 2 per minuut zeggen wat erbij komt en wat eraf gaat.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Model | model | Een nagebouwd stukje werkelijkheid met alleen wat je vraag nodig heeft | De vijversom: 150 plus 20% groei min 40 vangst | De echte vijver zelf |
| Aanname | aanname | Iets wat het model als waar neemt, ook als het in het echt niet precies klopt | Elk jaar precies 20% groei | Het aantal vissen na jaar 3 (een uitkomst) |
| Simulatie | simulatie | Een model laten draaien, hier met een lus | Het vijverprogramma | De vijver echt leegvissen |
| Instelling | instelling | Een getal dat je kiest en dat in het model niet vanzelf verandert | `vangst = 40` | `vissen` (verandert elke ronde) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een model is een maquette | Moment 1, nee; "Een kleine versie" (exit-ticket, vraag 1) | Eerst rekenen, dan pas het woord (slides 4 tot 7) | Slide 7: een model kan een som of tekening zijn | [Gobert e.a. (2010)](https://doi.org/10.1080/09500691003720671), schaal 'Models as Exact Replicas' |
| Wat de computer uitrekent, is waar (de computer laat geen onzin toe) | Moment 6, A; −15 of 2017 zonder vraag geloven | Vraag bij jaar 8: "Wat betekent −15?" | De computer rekent de aannames door, niet de werkelijkheid | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 4 |
| `round` verandert het getal in het geheugen | Denkt dat er 140 staat, niet 140.0 | Slide 10, klik 13 | Alleen de uitvoer wordt afgerond | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 50 en nr. 158 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 5 en 6; mag thuis.
- De getallen van de vijver en de kassa zijn bedoeld om mee te rekenen; het zijn geen metingen.
- Slide 15 is interactief. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
