# Lesplan B1.1: Wat is een algoritme?

| | |
| --- | --- |
| **Code** | B1.1 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (een oplossingsrichting uitwerken tot een algoritme; eisen aan een algoritme: precies, voor elke invoer, eindig; een algoritme opschrijven als stappenplan, in pseudocode, als flowchart en in Python) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Opus 5.5; nagekeken: Claude Fable 5.2 |
| **Vorige les** | geen directe voorganger: B1 begint in de tweede helft van leerjaar 4, na D2 (zie de voorgestelde volgorde in curriculum.md). De leerlingen hebben heel domein D gehad |
| **Volgende les** | B1.2 Lineair zoeken |
| **Voorkennis** | het stappenplan van de robot: alleen opdrachten die hij kent, op één manier uit te voeren, van boven naar beneden, `herhaal ... keer` (S.2); `while` en een spoortabel (D1.7); lijsten met een index en `append()` (D1.13); functies met parameters en `return` (D1.10, D1.11); sporen (D2.1); gewoon geval, randgeval en ongeldig (D2.3) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. van een stappenplan **beoordelen** of het een algoritme is, aan de hand van de drie eisen: elke stap is precies, het werkt voor elke invoer, het stopt altijd (analyseren). Je laat het zien door de eis te noemen die ontbreekt en een invoer te geven waarbij het misgaat;
2. een algoritme in woorden voor een gegeven invoer **uitvoeren** in een spoortabel (toepassen). Je laat het zien door de spoortabel in te vullen en de uitvoer op te schrijven;
3. bij een algoritme in woorden, in pseudocode, als flowchart en als Python-functie **aanwijzen** welk deel bij welke stap hoort (begrijpen). Je laat het zien door bij elke stap de regel in de pseudocode en in Python, en de vorm in de flowchart te noemen.

Waarom dit ertoe doet: "het algoritme" van een app hoor je elke dag. Een algoritme is geen geheim apparaat maar een stappenplan dat altijd werkt, voor elke invoer. Alle lessen van B1 gaan over algoritmen: zoeken, sorteren, en hoe je bewijst dat ze kloppen en snel zijn. Daarvoor moet eerst helder zijn wat een algoritme is.

De doelen komen op slide 7, na het wisselgeld. De slide toont per doel het werkwoord en het criterium. Dat is een bewuste keuze: de leerlingen merken eerst zelf dat hun stappenplan voor één bedrag niet werkt voor een ander bedrag, en dat het moet ophouden. Daarna geef ik het een naam.

S.2 belooft dat het woord **algoritme** pas in deze les komt, met een echte definitie. Woorden in deze les: **algoritme**, **invoer** (waar het algoritme mee begint, hier het bedrag), **uitvoer** (wat eruit komt, hier de munten), **stap** (één regel van het algoritme, in S.2 "opdracht"), **pseudocode** (een algoritme opgeschreven in vaste woorden zoals ZOLANG, ALS en ANDERS, zonder de regels van een programmeertaal), **flowchart** (een algoritme getekend met de vaste vormen van ISO 5807: afgerond voor begin en einde, scheef voor in- en uitvoer, een vierkant voor een opdracht, een ruit voor een vraag met ja en nee), **spoortabel** en **sporen** zoals in D1.7 en D2.1.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren en overzicht | 2, 3 | Vraag over de robot van S.2 en een traceervraag over `while`, daarna het overzicht van de unit | Schrijft een letter, steekt op, luistert |
| 0:03 | Ontdekken | 4, 5, 6 | Wisselgeld: laat 85 cent teruggeven, laat het stappenplan opschrijven en speelt daarna de kassa voor 140 cent | Rekent, schrijft in tweetallen een stappenplan, ziet het misgaan |
| 0:12 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1, controle 1 | 8, 9 | De drie eisen, daarna de shampoofles | Schrijft een letter, steekt op |
| 0:17 | Uitleg stap 2 en voordoen | 10 | Voert het wisselgeld-algoritme uit voor 140 cent, hardop | Kijkt, zegt mee vanaf klik 4 |
| 0:22 | Controle 2 | 11 | Wisbordvraag: 75 cent | Spoort in het hoofd, kiest een letter |
| 0:24 | Begeleide inoefening, controle 3 en 4 | 12, 13 | Spoortabel voor 190 cent, daarna het plan van Sam | Werkblad opdracht 1, schrijft letter en bedrag |
| 0:29 | Uitleg stap 3a | 14 | Hetzelfde algoritme in drie schrijfwijzen: stappenplan, pseudocode en flowchart | Voorspelt welke regel en vorm oplicht, wijst aan |
| 0:31 | Uitleg stap 3b | 15 | Hetzelfde algoritme in Python, regel voor regel | Zegt bij elke regel welke stap het is |
| 0:34 | Controle 5 | 16 | Wisbordvraag: welke regel? Daarna mondeling: welke regel in de pseudocode, welke vorm? | Kiest een letter |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, op papier |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 5 minuten, waarin de klas vanaf klik 4 meedoet.

De tijden per fase: 3 + 9 + 1 + 4 + 5 + 2 + 5 + 2 + 3 + 2 + 10 + 4 = 50 minuten.

Loopt de les uit: eerst voer ik bij de kassa (slide 5) maar één stappenplan uit in plaats van twee (scheelt 1 minuut). Dan laat ik van slide 14 klik 5 tot en met 7 weg (ik zeg wat er gebeurt en klik naar klik 8; scheelt 1 minuut). Dan kort ik het zelfstandig werken in tot 7 minuten: havo maakt opdracht 4 dan thuis, vwo opdracht 5. Controle 4 en 5 en het exit-ticket sla ik nooit over: B1.2 begint met een vraag over de eisen.

## Voorkennis activeren

**Slide 2, 2 minuten.** Eén ophaalvraag uit S.2: welke opdracht kan de robot van het raster uitvoeren? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (`vooruit`). Dat is een van de drie opdrachten die hij kent, en hij kan hem maar op één manier uitvoeren.
- Wie A (loop naar de vlag) kiest, denkt dat de robot weet waar hij heen moet. Wie C (ga een stukje naar rechts) kiest, ziet niet dat "een stukje" op meer manieren kan. Wie D (teken een dak) kiest, is het huisje van S.2 vergeten: de robot vult nooit iets in.
- Vervolgvraag, mondeling: "Hoe heette zo'n lijst opdrachten?" Een stappenplan. "En als de computer het uitvoert?" Een programma.
- Ophaalvraag uit een eerdere unit (D1.7), mondeling en als traceervraag: `i = 0`, dan `while i < 3:` met `i = i + 1` erin. "Welke waarde heeft `i` als de lus stopt?" Drie. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie 2 of 4 zegt, loopt een `while`-lus nog niet goed na; dan zeg ik bij slide 15 extra duidelijk de waarden hardop.
- Brug naar vandaag: "Je hoort vaak: het algoritme van TikTok, het algoritme van de bank. Vandaag zoeken we uit wat dat woord precies betekent. Het begint bij de kassa."

S.2 is lang geleden. Ziet minder dan 80% het goede antwoord, dan zeg ik de drie eisen van S.2 nog één keer (de robot moet de opdracht kennen, een opdracht kan maar op één manier, de volgorde telt) en ga ik door. De vraag haalt op; hij hoeft niet perfect te gaan.

**Slide 3, 1 minuut: het overzicht van de unit.** Voorstructurering voordat de ontdekking begint: wat B1 oplevert en hoe de lessen samenhangen. Vier punten. Het woord algoritme komt pas op slide 8; het overzicht spreekt van stappenplannen. Ik zeg: "Alles in B1 draait om stappenplannen die altijd werken. Eerst vandaag: wat is zo'n plan precies. Dan zoeken, dan sorteren, en aan het eind: klopt het en hoe snel is het?"

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6 | Een stappenplan voor één bedrag is niet genoeg: het moet voor elk bedrag werken en ophouden (zelf ontdekt) | Nog geen woord "algoritme", geen Python |
| 1 | 8 | Een algoritme is een stappenplan met drie eisen: precies, voor elke invoer, stopt altijd | Geen bewijs dat een algoritme klopt (B1.8), geen tellen van stappen (B1.2, B1.7) |
| 2 | 10 | Een algoritme in woorden uitvoeren: steeds de stap die aan de beurt is, met een spoortabel | Geen nieuwe algoritmen: het wisselgeld is het enige voorbeeld in de uitleg |
| 3a | 14 | Je kunt hetzelfde algoritme op meer manieren opschrijven: als stappenplan, in pseudocode en als flowchart. Elke stap hoort in alle drie bij een eigen regel of vorm | Geen ISO-regels voor alle symbolen (alleen begin en einde, in- en uitvoer, opdracht en vraag), geen eigen pseudocode schrijven in de les |
| 3b | 15 | Een programma is een algoritme in een programmeertaal: elke stap in woorden hoort bij een of meer regels code | Geen andere talen |

Bewust niet in deze les: of een algoritme het beste antwoord geeft (correctheid, B1.8; vwo krijgt een voorproefje in opdracht 5), en welk algoritme het snelst is (B1.2 en verder). Dat er voor één probleem meer algoritmen zijn, komt alleen in de vooruitblik.

**Ontdekken (slide 4 tot en met 6, 9 minuten).**

1. Slide 4 (1 minuut). "Een klant krijgt 85 cent terug. Geef het terug met zo weinig mogelijk munten." Iedereen schrijft de munten op het wisbordje. Bijna iedereen heeft 50, 20, 10, 5: vier munten. Ik zeg erbij: we rekenen met munten van 5 cent en hoger, zoals bij de kassa in Nederland, waar het bedrag op 5 cent wordt afgerond.
2. Slide 5 (3 minuten). "Schrijf op hoe je dat deed, zodat een kassa het kan. Hoogstens vijf regels." Tweetallen schrijven op kladpapier. Ik zeg niet "voor elk bedrag"; dat moeten ze zelf merken.
3. Ik ben de kassa (3 minuten). "Er komt een nieuwe klant. Die krijgt 140 cent terug." Ik neem het papier van een tweetal en voer het letterlijk uit op het bord, net zo dom als de robot uit S.2. Wat ik verwacht, en wat ik dan doe:
   - "Geef 50, dan 20, dan 10, dan 5": ik geef 85 cent. "Maar de klant krijgt 140." Dit plan werkt alleen voor 85.
   - "Pak de grootste munt": ik pak 2 euro. "Nu krijgt de klant te veel." Er staat niet bij dat de munt moet passen.
   - "Pak steeds de grootste munt die past" zonder einde: ik geef 100, 20, 20, en daarna? "Er staat nergens wanneer ik moet ophouden. Ik blijf bij de la staan." Of: ik pak nog steeds munten van 0 cent.
   - Een plan dat werkt (grootste munt die past, tot er niets meer over is): ik voer het uit en geef 100, 20, 20. "Werkt. Zou het voor 35 cent ook werken?" Ja: 20, 10, 5.
   Daarna, als er tijd is, een tweede plan van een ander tweetal.
4. Slide 6 (2 minuten). Eerst de wisbordjes: "Wat moet een goed stappenplan kunnen, behalve precies zijn? Schrijf het in een paar woorden." Ik verzamel op het bord en haal er twee dingen uit, in hun woorden: het moet werken **voor elk bedrag**, en het moet **ophouden**. Dan pas de zin van slide 6.

**Verbinding:** op slide 14 licht bij elke klik dezelfde stap op in het stappenplan, de pseudocode en de flowchart, en op slide 15 zegt de klas bij elke groep regels welke stap in woorden dat is, die we op slide 10 hardop uitvoerden (van weergave naar weergave). Op slide 4 en 5 hoort het wisselgeld bij de kassa in de winkel, iets wat de leerlingen zelf kennen (de stof en de leefwereld).

Ik zeg tot slide 6 het woord algoritme niet. De kassa is vriendelijk en dom, net als de robot van S.2: hij vult nooit iets in.

**Stap 1 (slide 8 en 9, 4 minuten).** Nu het woord: "Zo'n stappenplan heet een algoritme." Ik klik de drie eisen een voor een op en koppel elke eis aan wat we zagen:

- "Elke stap is precies. Dat kenden jullie al van de robot: 'een stukje naar rechts' kon niet."
- "Het werkt voor elke invoer. De invoer is waar het algoritme mee begint: hier het bedrag. Het plan voor 85 cent faalde bij 140." Vraagt iemand naar 3 cent of 2,37 euro: "Bij een algoritme spreek je af welke invoer mag. Hier: een bedrag in stappen van 5 cent. Elke invoer betekent: elke invoer die mag." Dat staat ook op het werkblad; vwo zoekt in opdracht 4c uit wat er bij 3 cent gebeurt.
- "Het stopt altijd. Het plan zonder einde liet de kassa eeuwig bij de la staan."
- "En wat eruit komt, heet de uitvoer: de munten."

Daarna controle 1 met de shampoofles (slide 9).

**Stap 3a (slide 14, 2 minuten).** Eén nieuw idee: hetzelfde algoritme kun je op meer manieren opschrijven. Het wisselgeld-algoritme staat links als stappenplan, in het midden als pseudocode en rechts als flowchart. Eerst voorspellen: "Wat is de middelste kolom, denk je?" Daarna zeg ik wat elke vorm is:

- Pseudocode: "bijna Python, maar zonder de regels van een taal. Een mens leest het, een computer niet. Vaste woorden in hoofdletters: ZOLANG, ALS, ANDERS. De pijl ← is 'wordt': `i ← 0` is 'i wordt 0'."
- Flowchart: "een tekening met vaste vormen (ISO 5807). Afgerond is begin of einde, scheef is invoer of uitvoer, een vierkant is een opdracht, een ruit is een vraag met ja en nee. De pijl die omhoog terugloopt is de herhaling."

Dan klik ik acht keer: voor 60 cent voert het algoritme steeds één stap uit, en die stap licht in alle drie de vormen tegelijk op. Vóór elke klik wijst de klas de regel in de pseudocode en de vorm in de flowchart aan. Waarop de klas let: dat dezelfde stap overal oplicht. Een leerling verklaart waarom de ruit "munten[i] ≤ bedrag?" bij zowel stap 3 als stap 4 oplicht: dat is de vraag "past de munt?". Ik zeg erbij dat een flowchart bij een groot programma een kluwen wordt, en dat programmeurs daarom meestal pseudocode of meteen code schrijven.

**Stap 3b (slide 15, 3 minuten).** Dezelfde vier stappen, nu als Python-functie. Bij elke klik licht een groep regels op en vraag ik: "Welke stap in woorden is dit?" De klas zegt het nummer. Ik loop de code regel voor regel na en noem de waarden van `bedrag`, `i` en `munten[i]` hardop. Haken leerlingen af, dan ga ik terug naar de stappen in woorden op slide 10 en loop ik één regel opnieuw na met de waarden. Drie dingen benoem ik hardop: "De munten staan in een lijst, van groot naar klein. 'De volgende munt' is dus de volgende index: `i = i + 1`." Dan: "Vergelijk met de pseudocode van de vorige slide: ZOLANG wordt `while`, ALS wordt `if`, ANDERS wordt `else`, de pijl ← wordt `=`." En: "Het algoritme is het idee. Het programma is één manier om het op te schrijven. Je kunt hetzelfde algoritme in Python schrijven, in pseudocode, in een flowchart of in woorden zoals net."

## Voordoen (hardop denken)

**Slide 10, 5 minuten.** Het wisselgeld-algoritme voor 140 cent. Links de vier stappen in woorden, rechts het bedrag dat nog terug moet, de munten in de la met de munt die ik vasthoud, en de munten die ik al gaf. Eén klik per denkstap. Bij elke stap stel ik dezelfde drie vragen hardop, zodat de leerlingen het patroon horen:

1. "Hoeveel moet er nog terug?"
2. "Welke munt heb ik in mijn hand?"
3. "Past hij?"

Wat ik hardop zeg per klik:

| Klik | Stap | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "De invoer is 140 cent. Stap 1: ik neem de grootste munt, 2 euro." |
| 2 | 4 | "Hoeveel moet er nog terug? 140. Welke munt heb ik? 2 euro, dat is 200 cent. Past hij? Nee, 200 is meer dan 140. Stap 4: ik neem de volgende munt, 1 euro." |
| 3 | 3 | "Nog 140. Ik heb 1 euro. Past hij? Ja. Stap 3: ik geef hem en trek hem af. Nog 40." |
| 4 | 4 | "Nog 40. Ik heb nog steeds 1 euro in mijn hand. Past hij? Nee. Volgende munt: 50 cent." |
| 5 | 4 | "Nog 40. 50 cent past niet. Volgende: 20 cent." |
| 6 | 3 | "Nog 40. 20 past. Geven. Nog 20." |
| 7 | 3 | "Nog 20. Ik houd 20 vast, ik pak niet meteen de volgende. Past hij? Ja. Geven. Nog 0." |
| 8 | 2 | "Stap 2: moet er nog iets terug? Nee. Dus ik stop. De uitvoer is 100, 20, 20: drie munten." |

Vanaf klik 4 zegt de klas de drie vragen mee en voorspelt het antwoord voor ik klik. Waarop de klas let: de munt in mijn hand en of hij past. Na klik 8 verklaart een leerling waarom 20 twee keer wordt gegeven. Twee dingen benoem ik expliciet. Bij klik 7: na een munt die paste, probeer ik dezelfde munt nog een keer; daarom kan 20 twee keer gegeven worden. Bij klik 8: stap 2 is de rem; zonder die stap stopt het algoritme nooit.

Daarna laat ik zien hoe dit in een spoortabel komt (dat is de tabel van werkblad opdracht 1): één regel per klik, met de kolommen nog terug, munt in de hand, past hij?, gegeven.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Shampoofles: inwrijven, uitspoelen, herhalen. Je doet precies wat er staat. Wat gebeurt er? | C (je houdt nooit op) | 1 | Vraag: "Waar staat wanneer je stopt?" Vergelijk met stap 2 van het wisselgeld |
| 2 | 11 | Welke munten geeft het algoritme bij 75 cent? | A (50, 20, 5) | 2 | Terug naar slide 10, klik 2 tot en met 4, met de drie vragen |
| 3 | 12 | Werkblad 1: de uitvoer bij 190 cent | 100, 50, 20, 20 | 2 | De tabel samen afmaken op het bord, zelfstandig werken inkorten |
| 4 | 13 | Sam schreef: geef 50, dan 20, dan 10, dan 5. Welke eis ontbreekt? Schrijf een bedrag op waarbij het misgaat | B (werkt niet voor elke invoer), met een bedrag dat niet 85 is | 1 | Voer Sams plan op het bord uit voor 140 |
| 5 | 16 | Welke regel van de functie hoort bij "neem de volgende munt"? Daarna mondeling: welke regel van de pseudocode, welke vorm in de flowchart? | D (regel 10); `i ← i + 1`; het vierkant op de nee-tak van de ruit "munten[i] ≤ bedrag?" | 3 | Slide 14 en 15 nog een keer, de klas zegt bij elke groep regels de stap en wijst de pseudocode en de vorm aan |

**Begeleide inoefening (slide 12 en 13, 5 minuten: 3 voor de spoortabel, 2 voor het plan van Sam), werkblad opdracht 1.** Het wisselgeld-algoritme voor 190 cent, in een spoortabel. De la met munten staat op de slide.

- Regel 1 en 2: ik vul ze in op het bord, de klas zegt voor (ik doe, jullie helpen).
- Regel 3 en 4: in tweetallen (wij doen).
- De rest: alleen (jij doet).
- Daarna op het wisbordje: de uitvoer. Dat is moment 3.

Direct daarna moment 4 (slide 13): Sams plan. Iedereen schrijft een letter en een bedrag.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (één keer wassen): de leerling leest "herhalen" als "doe het nog één keer" en vult zelf een einde in. Precies wat de robot niet doet. Antwoord B: idem, met één herhaling. Antwoord D: de leerling zoekt een andere fout ("wat is inwrijven?"). Zeg: dat klopt, maar het grote probleem is dat er nergens staat wanneer je stopt.
- Moment 2, antwoord B (50, 10, 10, 5): de leerling slaat 20 over; hij pakt na 50 meteen de volgende munt in plaats van de grootste die past. Antwoord C (20, 20, 20, 10, 5): de leerling begint niet bij de grootste munt. Antwoord D (50, 25): de leerling verzint een munt die niet in de la ligt.
- Moment 3, 100, 50, 20, 10: de leerling probeert 20 maar één keer (de fout van klik 7). Uitvoer met 200: de leerling vergelijkt niet of de munt past.
- Moment 4, antwoord A: de leerling vindt het plan vaag; het is juist heel precies, alleen voor één bedrag. Antwoord C: het plan stopt wel, na vier munten. Antwoord D: de leerling test alleen met 85. Elk bedrag behalve 85 is goed bij het tweede deel. Wie 85 invult, ziet het verschil tussen een gewoon geval en een geval dat het plan breekt nog niet.
- Moment 5, antwoord A (regel 4): dat is stap 1, de grootste munt nemen (`i = 0`). Antwoord B (regel 6): dat is de vraag of de munt past. Antwoord C (regel 8): dat is het aftrekken.

## Zelfstandig werken

**Slide 17, 10 minuten.** Alleen starten als moment 4 en 5 goed gingen. Anders bespreek ik opdracht 2a klassikaal (2 minuten) en kort ik het zelfstandig werken in. Alles in de les is op papier; er zijn geen computers nodig.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3a, 3b, 4a en 4b; vwo opdracht 2, 3a, 3c en 4a tot en met 4c.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat niet af is en wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Vier stappenplannen: algoritme of niet, welke eis mist, bij welke invoer gaat het mis? | in de les (4 min) | in de les (3 min) |
| 3 | verdieping | Een ander algoritme sporen: aftrekken tot twee getallen gelijk zijn | 3a en 3b in de les (3 min) | 3a in de les (1 min), 3c in de les (2 min) |
| 4 a en b | vastzetting | De Python-functie: regels bij stappen, uitvoer voorspellen | in de les (3 min) | in de les (2 min) |
| 4c | verdieping | Wat doet de functie bij 3 cent? | extra | in de les (2 min) |
| 3e | synthese | Het aftrekalgoritme van opdracht 3 als pseudocode en als flowchart | huiswerk (7 min) | huiswerk (7 min) |
| 4d | vastzetting | De functie overtypen en testen op de computer | huiswerk (10 min) | huiswerk (10 min) |
| 4e | vastzetting | De pseudocode van het wisselgeld-algoritme aanvullen en bij de flowchart aanwijzen | huiswerk (3 min) | huiswerk (3 min) |
| 5 | synthese | Redeneren: een la met munten van 1, 3 en 4; het algoritme van opdracht 3 in Python | niet | huiswerk (15 min) |
| 6 | verdieping | Extra: invoer en uitvoer van een algoritme in een app | extra | extra |

Wat de leerling in tien minuten doet. Havo: opdracht 2 (4 minuten), 3a en 3b (3 minuten), 4a en 4b (3 minuten). Vwo: opdracht 2 (3 minuten), 3a en 3c (3 minuten), 4a tot en met 4c (4 minuten). Wat niet af is, gaat mee als huiswerk.

Huiswerk havo: opdracht 3e, 4d en 4e en wat van de eigen route niet af is, ongeveer 20 minuten. Huiswerk vwo: opdracht 3e, 4d, 4e en 5, ongeveer 35 minuten.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Bij opdracht 2 zie ik vaak dat leerlingen een plan "niet precies" noemen omdat het in gewone taal staat. Mijn vraag: "Kun je deze stap op twee manieren uitvoeren?" Wie bij moment 4 of 5 fout had, werkt de eerste minuten met mij aan opdracht 2a en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Hoe controleer je dat?", bij opdracht 4 "Wat is je volgende stap?"

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. "Begin bij 50. Trek er steeds 3 af. Stop als je op 0 uitkomt." Is dit een algoritme? Welke eis ontbreekt? (doel 1, antwoord: nee, het stopt nooit: 50, 47, ..., 5, 2, −1, en 0 komt nooit)
2. Voer het wisselgeld-algoritme uit voor 160 cent. Welke munten geeft het? (doel 2, antwoord: 100, 50, 10)
3. Wat snap je nog niet helemaal?

Doel 3 heb ik bij moment 5 bij iedereen gecontroleerd; het komt terug in werkblad opdracht 4.

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: 100, 50, 10 … %, anders … %. De ophaalvraag van B1.2 gaat weer over de eisen, met een stappenplan dat misgaat als het gezochte er niet is (het werkt niet voor elke invoer). Is minder dan 80% goed bij vraag 1, dan neem ik aan het begin van B1.2 een minuut extra voor de vervolgvraag en laat ik de drie eisen nog één keer opnoemen. Is minder dan 80% goed bij vraag 2, dan laat ik bij de opener van B1.2 eerst één kassa-uitvoer op het bord zien.

**Slide 19, 1 minuut.** Vooruitblik: "Ook dit is een algoritme voor wisselgeld: geef steeds 5 cent tot er niets meer terug moet. Precies, voor elk bedrag, het stopt. Maar bij 85 cent geeft het 17 munten. Voor één probleem bestaan vaak meer algoritmen, en het ene doet veel meer werk dan het andere. Volgende les: zoeken, en tellen hoeveel werk dat is."

## Differentiatie havo/vwo

- **Havo:** (vastzetting en verdieping) de drie eisen herkennen in stappenplannen uit het dagelijks leven, algoritmen in woorden sporen en de stappen terugvinden in een gegeven Python-functie. De nadruk ligt op een invoer vinden waarbij een plan misgaat.
- **Vwo:** (verdieping en synthese) doet hetzelfde sneller en redeneert over de randen: wat het wisselgeld-algoritme doet met een ongeldige invoer (3 cent geeft een `IndexError`), waarom het aftrekalgoritme bij 0 niet stopt, en in opdracht 5 een la met munten van 1, 3 en 4 cent, waar het algoritme wel stopt maar niet het kleinste aantal munten geeft. Dat is de aanloop naar correctheid in B1.8. Vwo schrijft thuis zelf een algoritme in Python. Alle leerlingen schrijven thuis een tweede algoritme (aftrekken) als pseudocode en tekenen de flowchart (opdracht 3e).
- **Sneller klaar (beide):** opdracht 6.
- **Meer steun nodig:** bij opdracht 2 de drie eisen als vragen naast het werkblad: "Kun je de stap op twee manieren doen? Bestaat er een invoer waarbij het misgaat? Kan het eeuwig doorgaan?"

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Algoritme | algoritme | Een stappenplan met drie eisen: elke stap precies, werkt voor elke invoer, stopt altijd | Het wisselgeld-algoritme van de kassa | "Pak de grootste munt" zonder wanneer je stopt |
| Invoer en uitvoer | invoer, uitvoer | Waar het algoritme mee begint, en wat eruit komt | Invoer 140 cent, uitvoer 100, 20, 20 | De munten in de la |
| Pseudocode | pseudocode | Een algoritme opgeschreven in vaste woorden (ZOLANG, ALS, ANDERS, ←) zonder de regels van een programmeertaal | `ZOLANG bedrag > 0` | `while bedrag > 0:` (dat is Python) |
| Spoortabel | spoortabel | Een tabel met een regel per stap die laat zien hoe de waarden veranderen | De tabel van opdracht 1 voor 190 cent | Alleen het eindantwoord opschrijven |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een algoritme is iets geheims van een app of een computer | "Een recept is geen algoritme, er zit geen computer in" | Begin met het wisselgeld op papier (slide 4 en 5), nog zonder computer | Het wisselgeld werkt met de hand. De computer voert het alleen sneller uit | Hypothese |
| Een stappenplan dat bij mijn voorbeeld werkt, is goed | Sams plan goedkeuren; antwoord D bij moment 4 | Het plan van de leerlingen zelf uitvoeren met een tweede bedrag (slide 5) | De kassa met een tweede bedrag; vraag: "Welke invoer breekt het?" (zoals een randgeval in D2.3) | Hypothese |
| Herhalen stopt vanzelf | Antwoord A of B bij moment 1 | Zeggen dat de kassa nooit iets invult (slide 5) | "Waar staat wanneer je ophoudt?" Wijs stap 2 van het wisselgeld aan | Hypothese |
| Een algoritme en een programma zijn hetzelfde | "Het algoritme is de Python-code" | Slide 8 eerst met de eisen, pas op slide 14 en 15 de pseudocode en de code | Slide 14 en 15: één algoritme, vier schrijfwijzen. In B1.2 komt hetzelfde zoekalgoritme in woorden en in Python | Hypothese |
| Pseudocode is een programmeertaal die je kunt uitvoeren | "Typ de pseudocode maar in" | Slide 14: pseudocode is voor mensen, `←` en ZOLANG bestaan niet in Python | Slide 14 en 15 naast elkaar: wat verandert er tussen pseudocode en Python (ZOLANG wordt `while`, ← wordt `=`)? | Hypothese |
| Na een munt die past ga je naar de volgende munt | Uitvoer 100, 50, 20, 10 bij 190 | Bij klik 7 hardop zeggen dat ik de munt vasthoud | Slide 10, klik 7: ik houd 20 vast en probeer hem opnieuw | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B1.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (controle van begrip bij doel 1, 2 en 3), kladpapier voor de stappenplannen bij slide 5 (dient doel 1: de leerlingen ontdekken de eisen), briefjes voor het exit-ticket.
- Geen computers in de les. Opdracht 4d en 5 (vwo) zijn huiswerk op de computer, met Python (bijvoorbeeld Thonny).
- Slide 14 gebruikt het onderdeel `DrieVormen` (dient doel 3: dezelfde stap in stappenplan, pseudocode en flowchart). Het voert het wisselgeld-algoritme voor 60 cent uit; het beeld hangt alleen aan het kliknummer, dus terug en springen geven hetzelfde beeld. De flowchart gebruikt vier vormen van ISO 5807 (afgerond: begin en einde, scheef: in- en uitvoer, rechthoek: opdracht, ruit: vraag). De ISO-norm zelf is niet nodig in de les. De pseudocode is hier een eigen, Nederlandse schrijfwijze (ZOLANG, ALS, ANDERS, ←): pseudocode heeft geen vaste norm, en dat zeg ik de klas ook.
- Slide 4, 10 en 12 gebruiken het onderdeel `Wisselgeld` uit `components/` (dient doel 2: het algoritme uitvoeren; op slide 4 en 12 alleen de la met munten, zonder stappen). Op slide 10 hangt het beeld alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Foutmelding in de antwoorden (opdracht 4c): `IndexError: list index out of range`. Die tekst is in elke versie van Python 3 gelijk. Vanaf Python 3.11 staan onder de regel in de traceback soms dakjes (`^^^^`) die de plek aanwijzen; in oudere versies ontbreken die.
- Over de munten: de les rekent met munten van 5 cent en hoger, omdat Nederlandse winkels contante bedragen afronden op 5 cent. Munten van 1 en 2 cent bestaan wel; voor het algoritme maakt het niets uit, de lijst wordt alleen langer.
