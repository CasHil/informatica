# Lesplan E1.9: Een app ontleden in lagen

| | |
| --- | --- |
| **Code** | E1.9 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van digitale artefacten uitleggen met de lagen fysiek, logisch en toepassing, hun componenten en de interactie daartussen), A2 (informatica als perspectief: een systeem bekijken met de bril van de lagen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.8 Het web: client, server en HTTP |
| **Volgende les** | E2.1 Wat kan er misgaan? Bedreigingen |
| **Voorkennis** | de drie lagen fysiek, logisch en toepassing (E1.1), het besturingssysteem (E1.4), vertalen naar machinecode (E1.5), pakketjes (E1.6), adressen, DNS en routers (E1.7), verzoek, antwoord en statuscode (E1.8), een functie die een andere functie aanroept en een antwoord terugkrijgt (D1.11) |

Deze les gebruikt de drie lagen van E1.1. De vier netwerklagen van E1.6 passen erin: toepassing is de toepassingslaag, transport en internet zitten in het besturingssysteem (logisch), verbinding is wifi of kabel (fysiek). De database van een dienst zet je in de toepassingslaag (software van de dienst zelf) en de schijf in de fysieke laag. Andere bronnen delen de database soms anders in; zeg dat als een leerling ernaar vraagt.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de onderdelen van een app op de telefoon en op de server **indelen** in de fysieke, de logische of de toepassingslaag (toepassen). Je laat het zien door bij een berichten-app een onderdeel per laag te noemen.
2. **uitleggen** hoe één tik door de lagen reist: omlaag op de telefoon, over het netwerk, omhoog en omlaag op de server, en terug, waarbij een laag alleen met zijn buren praat (begrijpen). Je laat het zien door de lagen op te noemen waar een bericht doorheen gaat.
3. met de lagen **bepalen** in welke laag een storing zit, of welke laag verandert bij een wijziging (toepassen). Je laat het zien door bij "één app doet niets, de rest werkt" de laag te noemen.

De doelen komen pas op slide 6: de klas zet eerst zelf de reis van één tik op volgorde en ziet daarna dat die reis lagen heeft.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over het besturingssysteem | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Deelt kaartjes uit, laat de reis zien | Legt in tweetallen tien kaartjes op volgorde |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Voordoen | 7 en 8 | Ontleedt de rooster-app, wisbordvraag | Kijkt, schrijft een letter op |
| 0:17 | Uitleg: wie praat met wie | 9 en 10 | Laat de pijlen zien, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:22 | Uitleg: storingen | 11 en 12 | Vraagt steeds "wat werkt nog wel?", wisbordvraag | Voorspelt, schrijft een letter op |
| 0:26 | Begeleide inoefening | 13 en 14 | Doet 1a voor, laat dan los | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 en 17 | Exit-ticket met terugblik op E1 | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 9: 4 minuten, met een voorspelling vooraf en een wisbordvraag erna.

> **Loopt de les uit?** Doe van slide 11 één voorbeeld mondeling en ga meteen naar slide 12. Kort daarna het zelfstandig werken in: opdracht 4 (havo) en 5 (vwo) worden huiswerk. Sla het ontdekken en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** In welke laag hoort het besturingssysteem? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (de logische laag).
- A: denkt dat alles wat je niet ziet fysiek is. Fysiek is wat je kunt aanraken.
- C: haalt besturingssysteem en apps door elkaar. Een app doet iets voor jou, het besturingssysteem voor de apps.
- D: weet de drie lagen niet meer.

Vraag daarna: "En de browser?" (toepassingslaag). En: "Een functie roept een andere functie aan. Waar komt het antwoord terecht?" (bij de functie die aanriep). Zo gaat het straks ook tussen de lagen. Had minder dan 80% vraag 2 van het exit-ticket van E1.8 goed, vraag dan ook: "Welke is 404: de vrager of de server?"

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Eén tik reist omlaag, over het netwerk, omhoog en terug | De woorden onderdeel en interactie |
| 1 | 7 | Een onderdeel heeft één taak in één laag | Processor en werkgeheugen |
| 2 | 9 | Een laag praat alleen met zijn buren; HTTP en IP tussen gelijke lagen | Andere afspraken |
| 3 | 11 | "Wat werkt nog wel?" wijst de laag aan | Storingen in het netwerk (werkblad) |

**Slides 3 tot 5, 9 minuten.**

1. Slide 3: elk tweetal krijgt de tien [kaartjes](kaarten.md), door elkaar. "Je tikt op Morgen in de rooster-app. Leg de kaartjes op volgorde." 5 minuten. Zeg niets over lagen.
2. Loop rond. Twijfel zit meestal bij de pakketjes en de server. Helpende vragen: "Wat moet eerst gebeuren?" en "Wie weet wat een rooster is?"
3. Slide 4: klik de reis stap voor stap; de klas controleert de eigen volgorde. Vraag na klik 3: "Welke rij komt steeds terug?"
4. Slide 5: een leerling zegt de ontdekking in eigen woorden: omlaag, over het netwerk, omhoog.

De goede volgorde: F, C, H, A, J, D, B, I, E, G.

**Slide 9, 4 minuten.** Vraag eerst: "Praat de rooster-app rechtstreeks met de wifi-chip?" Klik dan:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Op de telefoon vraagt elke laag alleen de laag eronder. De app vraagt het besturingssysteem, dat vraagt de wifi-chip." |
| 2 | "Op de server gaat het precies zo." |
| 3 | "Tussen de twee computers gaan de pakketjes via routers. Een router heeft zelf ook lagen; die laten we weg." |
| 4 | "Toch praat elke laag met dezelfde laag aan de overkant: de app met het server-programma in HTTP, het besturingssysteem met het besturingssysteem in IP-pakketjes." |

**Slide 11, 3 minuten.** De klas voorspelt per rij welke laag het is. Zeg hardop: "Zijn alle apps stuk, dan kijk ik onder de apps. Is één app stuk, dan kijk ik in die app. Wat werkt nog wel?"

## Voordoen (hardop denken)

**Slide 7, 3 minuten.** Ontleed de rooster-app, één klik per computer. Stel bij elke laag dezelfde drie vragen:

1. "Wat ziet de gebruiker?"
2. "Wat regelt de software eronder?"
3. "Wat kun je aanraken?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Bovenaan wat de gebruiker ziet: de rooster-app. Daaronder het besturingssysteem: dat regelt de tik en het netwerk. Onderaan wat je kunt aanraken: het touchscreen en de wifi-chip." |
| 2 | "De server heeft ook drie lagen. Bovenaan het server-programma en de database met roosters. Daaronder een besturingssysteem. Onderaan een netwerkkaart en een schijf." |

Zeg hardop: "De database zet ik in de toepassingslaag: hij hoort bij de dienst. De schijf waar de gegevens op staan, is fysiek."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welk onderdeel hoort in de fysieke laag van de server? | D (de schijf) | 1 | Slide 7, klik 2: "Kan ik het aanraken?" |
| 1b | 8 | Is de hele telefoon één onderdeel in de fysieke laag? (ja of nee) | Nee | 1 | Slide 7: een onderdeel heeft één taak, zoals de wifi-chip |
| 2 | 10 | Wie geeft het verzoek door aan de wifi-chip? | B (het besturingssysteem) | 2 | Slide 9, klik 1, pijlen op het bord |
| 2b | 10 | Is transport een van de drie lagen van deze les? (ja of nee) | Nee | 2 | Herhaal: de drie lagen zijn fysiek, logisch en toepassing; transport hoort bij het netwerk |
| 3 | 12 | Rooster-app laadt niet, chat-app wel: waar zoek je? | A (rooster-app of rooster-server) | 3 | Nog een voorbeeld: alle apps stuk, wifi-icoon weg |
| 4 | 14 | Welk onderdeel zit op de server, niet op de telefoon? | C (database met berichten) | 1 | Doe opdracht 1c samen |

Wat een fout antwoord betekent:

- Moment 1, A: ziet de database als fysiek omdat er gegevens in staan. B of C: kiest een programma.
- Moment 1b, ja: de leerling ziet een apparaat als één onderdeel.
- Moment 2b, ja: de leerling mengt de lagen van E1.6 met de drie lagen.
- Moment 2, A: slaat een laag over; een app kent geen chips. C: haalt server en telefoon door elkaar. D: het scherm geeft niets door.
- Moment 3, B, C of D: zoekt onder de apps, terwijl die nog werken.
- Moment 4, A, B of D: noemt een onderdeel van de telefoon.

**Slide 13, 6 minuten: werkblad opdracht 1.** Noor stuurt Sam het bericht Hoi.

1. Doe 1a voor: "Wat ziet Noor? Het chatvenster. Dat zet ik in de toepassingslaag."
2. Tweetallen doen 1b: de logische en de fysieke laag van de telefoon. Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
3. Iedereen doet 1c alleen: de server. Daarna moment 4 op het wisbordje.

Wie snel klaar is, doet 1d.

## Zelfstandig werken

**Slide 15, 12 minuten.** Begin pas als moment 3 en 4 goed gingen.

De slide zegt het al: havo maakt opdracht 2, 3 en 4, vwo opdracht 2, 3 en 5. De eerste twee minuten werkt iedereen alleen. Alles gaat op papier.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Ontleed een berichten-app (d extra) | samen | samen |
| 2 | Wie vraagt wat aan wie? | in de les | in de les |
| 3 | Waar zit de storing? (e extra) | in de les | in de les |
| 4 | Wat verandert er? | in de les | extra |
| 5 | Eigen app, de database, grenzen van drie lagen | extra | in de les, c en d huiswerk |
| 6 | Ontleed een app die je zelf gebruikt | huiswerk | huiswerk |

Wie bij moment 3 of 4 fout had, maakt eerst met jou opdracht 1c. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 2 en 3) of "Wat is je volgende stap?" (opdracht 4 en 5). Stop na 12 minuten; wat niet af is, is huiswerk. Opdracht 6 kost thuis ongeveer 15 minuten.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Noem een onderdeel per laag. (doel 1)
2. Door welke lagen gaat een bericht? (doel 2)
3. Eén app doet niets, de rest werkt. Welke laag? (doel 3)
4. Welke les van E1 hielp je het meest?

Na de les: vraag 1 goed … %. Vraag 2 goed … %. Vraag 3: toepassingslaag … %, andere laag … %. Heeft minder dan 80% vraag 2 of 3 goed, begin E2.1 dan met één mondelinge vraag over de lagen. Het lesplan van E2.1 rekent daar niet op, dus houd er een paar minuten voor vrij.

**Slide 17.** Vooruitblik op E2: elke laag en elke verbinding is een plek waar iets mis kan gaan.

## Differentiatie havo/vwo

- **Havo:** een app in lagen zetten, een reis volgen en een storing of wijziging aan een laag koppelen (opdracht 4).
- **Vwo:** opdracht 5: een eigen app ontleden, een reden voor en tegen de indeling van de database, en wat drie lagen goed en slecht beschrijven (A2).
- **Sneller klaar:** opdracht 1d of 3e.
- **Meer steun nodig:** laat de leerling bij opdracht 1 slide 4 erbij houden als geheugensteun.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Onderdeel | onderdeel | Iets met één taak in één laag | de wifi-chip | de hele telefoon |
| Laag | laag | Fysiek, logisch of toepassing | het besturingssysteem in de logische laag | de vier netwerklagen van E1.6 |
| Interactie | praten met de buren | Een laag vraagt alleen de laag eronder of erboven | de app vraagt het besturingssysteem | de app bedient de wifi-chip zelf |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een app praat rechtstreeks met de hardware | Moment 2, A | Laat eerst voorspellen (slide 9) | Slide 9, klik 1 | hypothese |
| Alles wat je niet ziet, is fysiek | Slide 2, A | Vraag bij elk onderdeel "kan ik het aanraken?" | Fysiek is wat je kunt aanraken | hypothese |
| Een database is fysiek | Moment 1, A | Noem database en schijf apart (slide 7) | De database is software, de schijf het ding | hypothese |
| De server is één ding | Zet "de server" in één cel | Laat de server apart zien (slide 7, klik 2) | Ook de server heeft drie lagen | hypothese |
| Een storing zit altijd in de telefoon | Opdracht 3d | Zeg vooraf "wat werkt nog wel?" (slide 11) | Het kan ook het netwerk zijn | hypothese |
| Bij een andere telefoon verandert de server | Opdracht 4c | Vraag eerst welke laag verandert | Alleen de app op de telefoon wordt opnieuw gebouwd | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- De [kaartjes](kaarten.md): één set van tien per tweetal, geknipt en geschud.
- Wisbordjes en stiften, briefjes voor het exit-ticket. Computers zijn niet nodig.
- Slide 4, 7, 9 en 11 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- rooster.example.nl hoort bij het voorbeelddomein example.nl (RFC 2606). Echte apps gebruiken meestal https en soms andere afspraken dan GET; dat laat de les weg. Versleuteling komt in E2.2.
