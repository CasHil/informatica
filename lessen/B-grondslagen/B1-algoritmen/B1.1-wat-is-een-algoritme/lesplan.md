# Lesplan B1.1: Wat is een algoritme?

| | |
| --- | --- |
| **Code** | B1.1 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (een oplossingsrichting uitwerken tot een algoritme; eisen aan een algoritme: precies, voor elke invoer, eindig; een algoritme opschrijven als stappenplan, in pseudocode, als flowchart en in Python) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Opus 5.5; nagekeken: Claude Fable 5.2 |
| **Vorige les** | geen directe voorganger: B1 begint in de tweede helft van leerjaar 4, na D2. De leerlingen hebben heel domein D gehad |
| **Volgende les** | B1.2 Lineair zoeken |
| **Voorkennis** | het stappenplan van de robot: alleen opdrachten die hij kent, op één manier uit te voeren, van boven naar beneden, `herhaal ... keer` (S.2); `while` en een spoortabel (D1.7); lijsten met een index en `append()` (D1.13); functies met parameters en `return` (D1.10, D1.11); sporen (D2.1); gewoon geval, randgeval en ongeldig (D2.3) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. van een stappenplan **beoordelen** of het een algoritme is, met de drie eisen: elke stap is precies, het werkt voor elke invoer, het stopt altijd (analyseren). Je laat het zien door de eis te noemen die ontbreekt en een invoer te geven waarbij het misgaat.
2. een algoritme in woorden voor een gegeven invoer **uitvoeren** in een spoortabel (toepassen). Je laat het zien door de spoortabel in te vullen en de uitvoer op te schrijven.
3. bij een algoritme in woorden, in pseudocode, als flowchart en in Python **aanwijzen** welk deel bij welke stap hoort (begrijpen). Je laat het zien door bij elke stap de regel of de vorm te noemen.

De doelen komen pas op slide 7, na het wisselgeld: de klas merkt eerst zelf dat een stappenplan voor elk bedrag moet werken en moet stoppen. S.2 belooft dat het woord **algoritme** pas in deze les komt. Nieuwe woorden: algoritme, invoer, uitvoer, pseudocode en flowchart.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over de robot van S.2, daarna het overzicht van B1 | Schrijft een letter op, luistert |
| 0:03 | Ontdekken | 4 tot 6 | Laat 85 cent teruggeven en een stappenplan schrijven, speelt de kassa | Rekent, schrijft in tweetallen een plan |
| 0:12 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: drie eisen | 8 en 9 | De eisen, daarna de shampoofles | Schrijft een letter op |
| 0:17 | Voordoen | 10 | Voert het wisselgeld uit voor 140 cent, hardop | Zegt mee vanaf klik 4 |
| 0:22 | Controle van begrip | 11 | Wisbordvraag: 75 cent | Kiest een letter |
| 0:24 | Begeleide inoefening | 12 en 13 | Spoortabel voor 190 cent, daarna het plan van Sam | Werkblad opdracht 1, letter en bedrag |
| 0:29 | Uitleg: drie schrijfwijzen | 14 | Stappenplan, pseudocode en flowchart naast elkaar | Wijst de regel en de vorm aan |
| 0:31 | Uitleg: Python | 15 | Koppelt elke groep regels aan een stap | Zegt het nummer van de stap |
| 0:34 | Controle van begrip | 16 | Wisbordvraag: welke regel? | Kiest een letter |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 5 minuten, en de klas zegt vanaf klik 4 mee.

> **Loopt de les uit?** Voer bij de kassa maar één stappenplan uit en sla op slide 14 klik 5 tot en met 7 over. Kort daarna het zelfstandig werken in tot 7 minuten. Sla controle 4 en 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** Welke opdracht kan de robot van S.2 uitvoeren? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (`vooruit`), een opdracht die hij kent en maar op één manier kan uitvoeren.
- A (loop naar de vlag): de leerling denkt dat de robot weet waar hij heen moet.
- C (een stukje naar rechts): de leerling ziet niet dat "een stukje" op meer manieren kan.
- D (teken een dak): de leerling vergeet dat de robot nooit iets invult.

Daarna twee vragen, mondeling:

- "Hoe heette zo'n lijst opdrachten?" Een stappenplan.
- `i = 0`, dan `while i < 3:` met `i = i + 1` erin. "Welke waarde heeft `i` als de lus stopt?" Drie. Wie 2 of 4 zegt, loopt een `while`-lus nog niet goed na: zeg op slide 15 de waarden extra duidelijk.

Heeft minder dan 80% B, noem dan de eisen van S.2 nog één keer en ga door. Sluit af met: "Je hoort vaak: het algoritme van TikTok. Vandaag zoeken we uit wat dat woord precies betekent."

**Slide 3, 1 minuut.** Het overzicht van B1. "Alles in B1 draait om stappenplannen die altijd werken. Vandaag: wat is zo'n plan precies? Dan zoeken, dan sorteren, en aan het eind: klopt het, en hoe snel is het?" Zeg het woord algoritme nog niet.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee, en tussen de stappen doet de klas iets.

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 6 | Een plan moet voor elk bedrag werken en stoppen | Het woord algoritme, Python |
| 1 | 8 | Een algoritme is een stappenplan met drie eisen | Bewijzen dat het klopt (B1.8) |
| 2 | 10 | Een algoritme uitvoeren met een spoortabel | Andere algoritmen |
| 3a | 14 | Hetzelfde algoritme als stappenplan, pseudocode en flowchart | Alle ISO-symbolen |
| 3b | 15 | Een programma is een algoritme in een programmeertaal | Andere talen |

**Slides 4 tot 6, 9 minuten.** Zeg tot slide 6 het woord algoritme niet.

1. Slide 4: "Geef 85 cent terug met zo weinig mogelijk munten." Bijna iedereen schrijft 50, 20, 10, 5. Zeg erbij dat we rekenen met munten van 5 cent en hoger, zoals bij de kassa.
2. Slide 5: tweetallen schrijven in drie minuten op hoe ze dat deden, zodat een kassa het kan. Zeg niet "voor elk bedrag"; dat moeten ze zelf merken.
3. Wees de kassa: "Een nieuwe klant krijgt 140 cent terug." Voer het plan van een tweetal letterlijk uit op het bord, zie de tabel hieronder.
4. Slide 6: "Wat moet een goed plan kunnen, behalve precies zijn?" Haal uit de wisbordjes "voor elk bedrag" en "ophouden". Laat pas dan de zin zien.

| Het plan van het tweetal | Wat de kassa doet |
| --- | --- |
| "Geef 50, 20, 10 en 5" | Geeft 85 cent. "Maar de klant krijgt 140." |
| "Pak de grootste munt" | Pakt 2 euro: te veel. Er staat niet dat de munt moet passen |
| "Pak de grootste munt die past", zonder einde | Geeft 100, 20, 20 en blijft bij de la staan |
| Een plan dat werkt | Geeft 100, 20, 20. "Werkt het ook voor 35?" 20, 10, 5 |

**Slides 8 en 9, 4 minuten.** "Zo'n stappenplan heet een algoritme." Koppel elke eis aan wat de klas zag:

- Precies: "Dat kenden jullie van de robot: een stukje naar rechts kon niet."
- Elke invoer: "De invoer is waar het algoritme mee begint, hier het bedrag. Het plan voor 85 ging mis bij 140."
- Stoppen: "Het plan zonder einde liet de kassa eeuwig bij de la staan."

Zeg erbij: "Wat eruit komt, heet de uitvoer." Vraagt iemand naar 3 cent: "Bij een algoritme spreek je af welke invoer mag. Elke invoer betekent: elke invoer die mag." Daarna controle 1 (slide 9).

**Slide 14, 2 minuten.** Links het stappenplan, in het midden pseudocode, rechts een flowchart. Vraag eerst: "Wat is de middelste kolom, denk je?" Zeg dan:

- "Pseudocode is bijna Python, maar zonder de regels van een taal. Een mens leest het, een computer niet. De pijl betekent 'wordt'."
- "Een flowchart is een tekening met vaste vormen. Afgerond is begin of einde, scheef is invoer of uitvoer, een rechthoek is een opdracht, een ruit is een vraag."

Klik acht keer: voor 60 cent licht elke stap in alle drie de vormen tegelijk op. Laat de klas vóór elke klik de regel en de vorm aanwijzen. Een leerling legt uit waarom de ruit "munten[i] ≤ bedrag?" bij stap 3 en bij stap 4 oplicht.

**Slide 15, 3 minuten.** Vraag bij elke klik: "Welke stap in woorden is dit?" De klas zegt het nummer. Zeg de waarden van `bedrag`, `i` en `munten[i]` hardop, en benoem drie dingen:

- "De munten staan van groot naar klein. De volgende munt is de volgende index: `i = i + 1`."
- "ZOLANG wordt `while`, ALS wordt `if`, ANDERS wordt `else`, de pijl wordt `=`."
- "Het algoritme is het idee. Het programma is één manier om het op te schrijven."

Haakt iemand af, ga dan terug naar slide 10.

**Verbinding:** het wisselgeld komt van de kassa, die de leerlingen kennen. Op slide 14 en 15 zie je dezelfde stappen als op slide 10, in een andere vorm.

## Voordoen (hardop denken)

**Slide 10, 5 minuten.** Het wisselgeld voor 140 cent, één klik per denkstap. Stel bij elke stap dezelfde drie vragen:

1. "Hoeveel moet er nog terug?"
2. "Welke munt heb ik in mijn hand?"
3. "Past hij?"

| Klik | Stap | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "De invoer is 140 cent. Ik neem de grootste munt, 2 euro." |
| 2 | 4 | "Nog 140. 2 euro is 200 cent: past niet. Ik neem de volgende munt, 1 euro." |
| 3 | 3 | "Nog 140. 1 euro past. Ik geef hem en trek hem af. Nog 40." |
| 4 | 4 | "Nog 40. Ik heb nog steeds 1 euro. Past niet. Volgende: 50 cent." |
| 5 | 4 | "Nog 40. 50 cent past niet. Volgende: 20 cent." |
| 6 | 3 | "Nog 40. 20 past. Geven. Nog 20." |
| 7 | 3 | "Nog 20. Ik houd 20 vast en pak niet meteen de volgende. Past. Nog 0." |
| 8 | 2 | "Moet er nog iets terug? Nee, dus ik stop. De uitvoer is 100, 20, 20." |

Vanaf klik 4 zegt de klas de drie vragen mee en voorspelt het antwoord. Benoem twee dingen: na een munt die paste, probeer je dezelfde munt opnieuw (klik 7), en stap 2 zorgt dat het algoritme stopt (klik 8). Laat daarna zien hoe dit een spoortabel wordt: één regel per klik, zoals in werkblad opdracht 1.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Shampoofles: wat gebeurt er? | C (je houdt nooit op) | 1 | "Waar staat wanneer je stopt?" |
| 1b | 9 | Zijn de munten in de la de invoer van het wisselgeld-algoritme? (ja of nee) | Nee | 1 | "Welk getal verschilt per klant?" (het bedrag is de invoer) |
| 2 | 11 | Welke munten bij 75 cent? | A (50, 20, 5) | 2 | Terug naar slide 10, klik 2 tot en met 4 |
| 3 | 12 | Opdracht 1: de uitvoer bij 190 cent | 100, 50, 20, 20 | 2 | Maak de tabel samen af op het bord |
| 3b | 12 | Als je alleen "100, 50, 20, 20" opschrijft, is dat een spoortabel? (ja of nee) | Nee | 2 | Wijs op de kolommen: een spoortabel toont elke stap en tussenwaarde |
| 4 | 13 | Welke eis ontbreekt bij Sams plan? Bij welk bedrag gaat het mis? | B, met elk bedrag behalve 85 | 1 | Voer Sams plan uit voor 140 |
| 5 | 16 | Welke regel hoort bij "neem de volgende munt"? | D (regel 10) | 3 | Slide 14 en 15 nog een keer |
| 5b | 16 | Is `while bedrag > 0:` pseudocode? (ja of nee) | Nee | 3 | Zet slide 14 naast 15: pseudocode is voor mensen, dit is Python |

Wat een fout antwoord betekent:

- Moment 1, A of B: de leerling bedenkt zelf een einde. D: klopt ook, maar het grootste probleem is dat er nergens staat wanneer je stopt.
- Moment 1b, ja: de leerling verwart wat vast in het algoritme staat met de invoer.
- Moment 2, B: na 50 meteen de volgende munt. C: niet bij de grootste munt begonnen. D: een munt die niet in de la ligt.
- Moment 3, 100, 50, 20, 10: de leerling probeert 20 maar één keer. Een 200 in de uitvoer: niet gekeken of de munt past.
- Moment 3b, ja: de leerling verwart het eindantwoord met een spoortabel.
- Moment 4, A: het plan is juist heel precies, alleen voor één bedrag. C: het stopt wel. D, of het bedrag 85: de leerling test alleen met het voorbeeld.
- Moment 5, A (regel 4): dat is stap 1. B (regel 6): de vraag of de munt past. C (regel 8): het aftrekken.
- Moment 5b, ja: de leerling verwart pseudocode met echte code in Python.

Vraag na moment 5 mondeling: "En welke regel van de pseudocode, en welke vorm?" Goed: `i ← i + 1` en de rechthoek op de nee-tak.

**Slides 12 en 13, 5 minuten: werkblad opdracht 1.** Het wisselgeld voor 190 cent in een spoortabel.

- Regel 1 en 2 vul jij op het bord in; de klas zegt voor.
- Regel 3 en 4 in tweetallen. Help wie vastloopt met een vraag: "Welke munt heb je nog vast?"
- De rest alleen. Daarna de uitvoer op het wisbordje (moment 3).
- Direct daarna Sams plan op slide 13 (moment 4).

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als moment 4 en 5 goed gingen; anders bespreek je eerst opdracht 2a klassikaal. Alles gaat op papier.

De slide noemt de route: havo maakt opdracht 2, 3a, 3b, 4a en 4b, vwo opdracht 2, 3a, 3c en 4a tot en met 4c. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Wisselgeld voor 190 cent | samen | samen |
| 2 | vastzetting | Vier stappenplannen: algoritme of niet? | in de les | in de les |
| 3 | verdieping | Het aftrekalgoritme uitvoeren | 3a en 3b | 3a en 3c |
| 4 | vastzetting | De Python-functie: regels bij stappen, uitvoer | 4a en 4b; 4d huiswerk | 4a tot en met 4c; 4d huiswerk |
| 5 | synthese | Pseudocode aanvullen, pseudocode en flowchart maken | huiswerk | huiswerk |
| 6 | synthese | Munten van 4, 3 en 1 cent; aftrekken in Python | niet | huiswerk |
| 7 | verdieping | Invoer en uitvoer van een video-app | extra | extra |

Huiswerk: havo opdracht 4d en 5 (ongeveer 20 minuten), vwo opdracht 4d, 5 en 6 (ongeveer 35 minuten). Wie bij moment 4 of 5 fout had, maakt eerst met jou opdracht 2a. Vraag bij opdracht 2: "Kun je deze stap op twee manieren uitvoeren?"

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. "Begin bij 50. Trek er steeds 3 af. Stop als je op 0 uitkomt." Is dit een algoritme? (doel 1, antwoord: nee, het stopt nooit)
2. Welke munten geeft het wisselgeld-algoritme bij 160 cent? (doel 2, antwoord: 100, 50, 10)
3. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, vraag 2 goed … %. Heeft minder dan 80% vraag 1 goed, neem dan aan het begin van B1.2 een minuut extra voor de eisen. Heeft minder dan 80% vraag 2 goed, doe dan eerst één kassa-uitvoer op het bord.

**Slide 19, 1 minuut.** "Ook dit is een algoritme: geef steeds 5 cent tot er niets meer terug moet. Maar bij 85 cent geeft het 17 munten. Volgende les: zoeken, en tellen hoeveel werk dat is."

## Differentiatie havo/vwo

- **Havo:** de drie eisen herkennen, algoritmen in woorden uitvoeren en de stappen terugvinden in een Python-functie. De nadruk ligt op een invoer vinden waarbij een plan misgaat.
- **Vwo:** redeneert ook over de randen: 3 cent geeft een `IndexError` (opdracht 4c), het aftrekalgoritme stopt niet bij 0 (opdracht 3c), en met munten van 4, 3 en 1 cent geeft het wisselgeld niet het kleinste aantal munten (opdracht 6). Dat bereidt correctheid in B1.8 voor.
- **Sneller klaar:** opdracht 7.
- **Meer steun nodig:** zet bij opdracht 2 de drie eisen als vragen op het bord: "Kun je de stap op twee manieren doen? Bij welke invoer gaat het mis? Kan het eeuwig doorgaan?"

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Algoritme | algoritme | Een stappenplan dat precies is, voor elke invoer werkt en altijd stopt | Het wisselgeld-algoritme | "Pak de grootste munt", zonder einde |
| Invoer en uitvoer | invoer, uitvoer | Waar het algoritme mee begint, en wat eruit komt | Invoer 140 cent, uitvoer 100, 20, 20 | De munten in de la |
| Pseudocode | pseudocode | Een algoritme in vaste woorden, zonder de regels van een programmeertaal | `ZOLANG bedrag > 0` | `while bedrag > 0:` |
| Spoortabel | spoortabel | Een tabel met een regel per stap, die laat zien hoe de waarden veranderen | De tabel van opdracht 1 | Alleen het eindantwoord |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een algoritme is iets geheims van een computer | "Een recept is geen algoritme" | Begin met het wisselgeld op papier | De computer voert het alleen sneller uit | hypothese |
| Een plan dat bij mijn voorbeeld werkt, is goed | Moment 4, D | Voer het plan uit met een tweede bedrag (slide 5) | "Welke invoer breekt het?" | hypothese |
| Herhalen stopt vanzelf | Moment 1, A of B | Zeg dat de kassa nooit iets invult | Wijs stap 2 van het wisselgeld aan | hypothese |
| Een algoritme en een programma zijn hetzelfde | "Het algoritme is de Python-code" | Eerst de eisen (slide 8), dan pas code | Slide 14 en 15: één algoritme, vier schrijfwijzen | hypothese |
| Pseudocode kun je uitvoeren | "Typ de pseudocode maar in" | Zeg dat pseudocode voor mensen is | Zet slide 14 en 15 naast elkaar | hypothese |
| Na een munt die past, ga je naar de volgende munt | 100, 50, 20, 10 bij 190 | Zeg bij klik 7 dat je de munt vasthoudt | Slide 10, klik 7 | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, kladpapier voor de stappenplannen (slide 5), briefjes voor het exit-ticket.
- Geen computers in de les. Opdracht 4d en 6 zijn huiswerk op de computer, met Python (bijvoorbeeld Thonny).
- De flowchart op slide 14 gebruikt vier vormen van ISO 5807. Pseudocode heeft geen vaste norm; zeg dat ook tegen de klas.
- De foutmelding in opdracht 4c, `IndexError: list index out of range`, is in elke versie van Python 3 gelijk. Vanaf 3.11 staan er soms dakjes (`^^^^`) onder de regel.
- De les rekent met munten van 5 cent en hoger, omdat Nederlandse winkels contante bedragen afronden op 5 cent.
