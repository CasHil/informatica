# Lesplan B1.1: Wat is een algoritme?

| | |
| --- | --- |
| **Code** | B1.1 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (een oplossingsrichting uitwerken tot een algoritme; eisen aan een algoritme: precies, voor elke invoer, eindig) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Opus 5.5; nagekeken: Claude Fable 5.2 |
| **Vorige les** | geen directe voorganger: B1 begint in de tweede helft van leerjaar 4, na D2 (zie de voorgestelde volgorde in curriculum.md). De leerlingen hebben heel domein D gehad |
| **Volgende les** | B1.2 Lineair zoeken |
| **Voorkennis** | het stappenplan van de robot: alleen opdrachten die hij kent, op één manier uit te voeren, van boven naar beneden, `herhaal ... keer` (S.2); `while` en een spoortabel (D1.7); lijsten met een index en `append()` (D1.13); functies met parameters en `return` (D1.10, D1.11); sporen (D2.1); gewoon geval, randgeval en ongeldig (D2.3) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de drie eisen van een algoritme noemen (elke stap is precies, het werkt voor elke invoer, het stopt altijd) en bij een stappenplan dat niet aan een eis voldoet zeggen welke eis het is en een invoer geven waarbij het misgaat;
2. een algoritme in woorden voor een gegeven invoer stap voor stap uitvoeren in een spoortabel en de uitvoer bepalen;
3. bij een algoritme in woorden en de Python-functie ervan aanwijzen welke regel bij welke stap hoort.

Waarom dit ertoe doet: "het algoritme" van een app hoor je elke dag. Een algoritme is geen geheim apparaat maar een stappenplan dat altijd werkt, voor elke invoer. Alle lessen van B1 gaan over algoritmen: zoeken, sorteren, en hoe je bewijst dat ze kloppen en snel zijn. Daarvoor moet eerst helder zijn wat een algoritme is.

De doelen komen op slide 6, na het wisselgeld. Dat is een bewuste keuze: de leerlingen merken eerst zelf dat hun stappenplan voor één bedrag niet werkt voor een ander bedrag, en dat het moet ophouden. Daarna geef ik het een naam.

S.2 belooft dat het woord **algoritme** pas in deze les komt, met een echte definitie. Woorden in deze les: **algoritme**, **invoer** (waar het algoritme mee begint, hier het bedrag), **uitvoer** (wat eruit komt, hier de munten), **stap** (één regel van het algoritme, in S.2 "opdracht"), **spoortabel** en **sporen** zoals in D1.7 en D2.1.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over de robot van S.2, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Wisselgeld: laat 85 cent teruggeven, laat het stappenplan opschrijven en speelt daarna de kassa voor 140 cent | Rekent, schrijft in tweetallen een stappenplan, ziet het misgaan |
| 0:13 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1, controle 1 | 7, 8 | De drie eisen, daarna de shampoofles | Schrijft een letter, steekt op |
| 0:18 | Uitleg stap 2 en voordoen | 9 | Voert het wisselgeld-algoritme uit voor 140 cent, hardop | Kijkt, zegt mee vanaf klik 4 |
| 0:23 | Controle 2 | 10 | Wisbordvraag: 75 cent | Spoort in het hoofd, kiest een letter |
| 0:25 | Begeleide inoefening, controle 3 en 4 | 11, 12 | Spoortabel voor 190 cent, daarna het plan van Sam | Werkblad opdracht 1, schrijft letter en bedrag |
| 0:30 | Uitleg stap 3 | 13 | Hetzelfde algoritme in Python, regel voor regel | Zegt bij elke regel welke stap het is |
| 0:34 | Controle 5 | 14 | Wisbordvraag: welke regel? | Kiest een letter |
| 0:36 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, op papier |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

De tijden per fase: 3 + 10 + 1 + 4 + 5 + 2 + 5 + 4 + 2 + 10 + 4 = 50 minuten.

Loopt de les uit: eerst laat ik de tweede ronde van de kassa vallen (slide 4: ik voer maar één stappenplan uit, scheelt 2 minuten). Dan kort ik het zelfstandig werken in tot 7 minuten: havo maakt opdracht 4 dan thuis, vwo opdracht 5. Controle 4 en 5 en het exit-ticket sla ik nooit over: B1.2 begint met een vraag over de eisen.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit S.2: welke opdracht kan de robot van het raster uitvoeren? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (`vooruit`). Dat is een van de drie opdrachten die hij kent, en hij kan hem maar op één manier uitvoeren.
- Wie A (loop naar de vlag) kiest, denkt dat de robot weet waar hij heen moet. Wie C (ga een stukje naar rechts) kiest, ziet niet dat "een stukje" op meer manieren kan. Wie D (teken een dak) kiest, is het huisje van S.2 vergeten: de robot vult nooit iets in.
- Vervolgvraag, mondeling: "Hoe heette zo'n lijst opdrachten?" Een stappenplan. "En als de computer het uitvoert?" Een programma.
- Brug naar vandaag: "Je hoort vaak: het algoritme van TikTok, het algoritme van de bank. Vandaag zoeken we uit wat dat woord precies betekent. Het begint bij de kassa."

S.2 is lang geleden. Ziet minder dan 80% het goede antwoord, dan zeg ik de drie eisen van S.2 nog één keer (de robot moet de opdracht kennen, een opdracht kan maar op één manier, de volgorde telt) en ga ik door. De vraag haalt op; hij hoeft niet perfect te gaan.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een stappenplan voor één bedrag is niet genoeg: het moet voor elk bedrag werken en ophouden (zelf ontdekt) | Nog geen woord "algoritme", geen Python |
| 1 | 7 | Een algoritme is een stappenplan met drie eisen: precies, voor elke invoer, stopt altijd | Geen bewijs dat een algoritme klopt (B1.8), geen tellen van stappen (B1.2, B1.7) |
| 2 | 9 | Een algoritme in woorden uitvoeren: steeds de stap die aan de beurt is, met een spoortabel | Geen nieuwe algoritmen: het wisselgeld is het enige voorbeeld in de uitleg |
| 3 | 13 | Een programma is een algoritme in een programmeertaal: elke stap in woorden hoort bij een of meer regels code | Geen andere talen, geen stroomdiagram |

Bewust niet in deze les: of een algoritme het beste antwoord geeft (correctheid, B1.8; vwo krijgt een voorproefje in opdracht 5), en welk algoritme het snelst is (B1.2 en verder). Dat er voor één probleem meer algoritmen zijn, komt alleen in de vooruitblik.

**Ontdekken (slide 3 tot en met 5, 10 minuten).**

1. Slide 3 (1 minuut). "Een klant krijgt 85 cent terug. Geef het terug met zo weinig mogelijk munten." Iedereen schrijft de munten op het wisbordje. Bijna iedereen heeft 50, 20, 10, 5: vier munten. Ik zeg erbij: we rekenen met munten van 5 cent en hoger, zoals bij de kassa in Nederland, waar het bedrag op 5 cent wordt afgerond.
2. Slide 4 (3 minuten). "Schrijf op hoe je dat deed, zodat een kassa het kan. Hoogstens vijf regels." Tweetallen schrijven op kladpapier. Ik zeg niet "voor elk bedrag"; dat moeten ze zelf merken.
3. Ik ben de kassa (4 minuten). "Er komt een nieuwe klant. Die krijgt 140 cent terug." Ik neem het papier van een tweetal en voer het letterlijk uit op het bord, net zo dom als de robot uit S.2. Wat ik verwacht, en wat ik dan doe:
   - "Geef 50, dan 20, dan 10, dan 5": ik geef 85 cent. "Maar de klant krijgt 140." Dit plan werkt alleen voor 85.
   - "Pak de grootste munt": ik pak 2 euro. "Nu krijgt de klant te veel." Er mist "die past".
   - "Pak steeds de grootste munt die past" zonder einde: ik geef 100, 20, 20, en daarna? "Er staat nergens wanneer ik moet ophouden. Ik blijf bij de la staan." Of: ik pak nog steeds munten van 0 cent.
   - Een plan dat werkt (grootste munt die past, tot er niets meer over is): ik voer het uit en geef 100, 20, 20. "Werkt. Zou het voor 35 cent ook werken?" Ja: 20, 10, 5.
   Daarna, als er tijd is, een tweede plan van een ander tweetal.
4. Slide 5 (2 minuten). Eerst de wisbordjes: "Wat moet een goed stappenplan kunnen, behalve precies zijn? Schrijf het in een paar woorden." Ik verzamel op het bord en haal er twee dingen uit, in hun woorden: het moet werken **voor elk bedrag**, en het moet **ophouden**. Dan pas de zin van slide 5.

Ik zeg tot slide 5 het woord algoritme niet. De kassa is vriendelijk en dom, net als de robot van S.2: hij vult nooit iets in.

**Stap 1 (slide 7 en 8, 4 minuten).** Nu het woord: "Zo'n stappenplan heet een algoritme." Ik klik de drie eisen een voor een op en koppel elke eis aan wat we zagen:

- "Elke stap is precies. Dat kenden jullie al van de robot: 'een stukje naar rechts' kon niet."
- "Het werkt voor elke invoer. De invoer is waar het algoritme mee begint: hier het bedrag. Het plan voor 85 cent faalde bij 140." Vraagt iemand naar 3 cent of 2,37 euro: "Bij een algoritme spreek je af welke invoer mag. Hier: een bedrag in stappen van 5 cent. Elke invoer betekent: elke invoer die mag." Dat staat ook op het werkblad; vwo zoekt in opdracht 4c uit wat er bij 3 cent gebeurt.
- "Het stopt altijd. Het plan zonder einde liet de kassa eeuwig bij de la staan."
- "En wat eruit komt, heet de uitvoer: de munten."

Daarna controle 1 met de shampoofles (slide 8).

**Stap 3 (slide 13, 4 minuten).** Dezelfde vier stappen, nu als Python-functie. Bij elke klik licht een groep regels op en vraag ik: "Welke stap in woorden is dit?" De klas zegt het nummer. Twee dingen benoem ik hardop: "De munten staan in een lijst, van groot naar klein. 'De volgende munt' is dus de volgende index: `i = i + 1`." En: "Het algoritme is het idee. Het programma is één manier om het op te schrijven. Je kunt hetzelfde algoritme in Python schrijven, in een andere taal, of in woorden zoals net."

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Het wisselgeld-algoritme voor 140 cent. Links de vier stappen in woorden, rechts het bedrag dat nog terug moet, de munten in de la met de munt die ik vasthoud, en de munten die ik al gaf. Eén klik per denkstap. Bij elke stap stel ik dezelfde drie vragen hardop, zodat de leerlingen het patroon horen:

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

Vanaf klik 4 zegt de klas de drie vragen mee en voorspelt het antwoord voor ik klik. Twee dingen benoem ik expliciet. Bij klik 7: na een munt die paste, probeer ik dezelfde munt nog een keer; daarom kan 20 twee keer gegeven worden. Bij klik 8: stap 2 is de rem; zonder die stap stopt het algoritme nooit.

Daarna laat ik zien hoe dit in een spoortabel komt (dat is de tabel van werkblad opdracht 1): één regel per klik, met de kolommen nog terug, munt in de hand, past hij?, gegeven.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Shampoofles: inwrijven, uitspoelen, herhalen. Je doet precies wat er staat. Wat gebeurt er? | C (je houdt nooit op) | 1 | Vraag: "Waar staat wanneer je stopt?" Vergelijk met stap 2 van het wisselgeld |
| 2 | 10 | Welke munten geeft het algoritme bij 75 cent? | A (50, 20, 5) | 2 | Terug naar slide 9, klik 2 tot en met 4, met de drie vragen |
| 3 | 11 | Werkblad 1: de uitvoer bij 190 cent | 100, 50, 20, 20 | 2 | De tabel samen afmaken op het bord, zelfstandig werken inkorten |
| 4 | 12 | Sam schreef: geef 50, dan 20, dan 10, dan 5. Welke eis mist? Schrijf er een bedrag bij waarbij het misgaat | B (werkt niet voor elke invoer), met een bedrag dat niet 85 is | 1 | Voer Sams plan op het bord uit voor 140 |
| 5 | 14 | Welke regel van de functie hoort bij "neem de volgende munt"? | D (regel 10) | 3 | Slide 13 nog een keer, de klas zegt bij elke groep regels de stap |

**Begeleide inoefening (slide 11 en 12, 5 minuten: 3 voor de spoortabel, 2 voor het plan van Sam), werkblad opdracht 1.** Het wisselgeld-algoritme voor 190 cent, in een spoortabel. De la met munten staat op de slide.

- Regel 1 en 2: ik vul ze in op het bord, de klas zegt voor (ik doe, jullie helpen).
- Regel 3 en 4: in tweetallen (wij doen).
- De rest: alleen (jij doet).
- Daarna op het wisbordje: de uitvoer. Dat is moment 3.

Direct daarna moment 4 (slide 12): Sams plan. Iedereen schrijft een letter en een bedrag.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (één keer wassen): de leerling leest "herhalen" als "doe het nog één keer" en vult zelf een einde in. Precies wat de robot niet doet. Antwoord B: idem, met één herhaling. Antwoord D: de leerling zoekt een andere fout ("wat is inwrijven?"). Zeg: dat klopt, maar het grote probleem is dat er nergens staat wanneer je stopt.
- Moment 2, antwoord B (50, 10, 10, 5): de leerling slaat 20 over; hij pakt na 50 meteen de volgende munt in plaats van de grootste die past. Antwoord C (20, 20, 20, 10, 5): de leerling begint niet bij de grootste munt. Antwoord D (50, 25): de leerling verzint een munt die niet in de la ligt.
- Moment 3, 100, 50, 20, 10: de leerling probeert 20 maar één keer (de fout van klik 7). Uitvoer met 200: de leerling vergelijkt niet of de munt past.
- Moment 4, antwoord A: de leerling vindt het plan vaag; het is juist heel precies, alleen voor één bedrag. Antwoord C: het plan stopt wel, na vier munten. Antwoord D: de leerling test alleen met 85. Elk bedrag behalve 85 is goed bij het tweede deel. Wie 85 invult, ziet het verschil tussen een gewoon geval en een geval dat het plan breekt nog niet.
- Moment 5, antwoord A (regel 4): dat is stap 1, de grootste munt nemen (`i = 0`). Antwoord B (regel 6): dat is de vraag of de munt past. Antwoord C (regel 8): dat is het aftrekken.

## Zelfstandig werken

**Slide 15, 10 minuten.** Alleen starten als moment 4 en 5 goed gingen. Anders bespreek ik opdracht 2a klassikaal (2 minuten) en kort ik het zelfstandig werken in. Alles in de les is op papier; er zijn geen computers nodig.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2 | Vier stappenplannen: algoritme of niet, welke eis mist, bij welke invoer gaat het mis? | in de les (4 min) | in de les (3 min) |
| 3 | Een ander algoritme sporen: aftrekken tot twee getallen gelijk zijn | 3a en 3b in de les (3 min) | 3a in de les (1 min), 3c in de les (2 min) |
| 4 a en b | De Python-functie: regels bij stappen, uitvoer voorspellen | in de les (3 min) | in de les (2 min) |
| 4c | Wat doet de functie bij 3 cent? | extra | in de les (2 min) |
| 4d | De functie overtypen en testen op de computer | huiswerk (10 min) | huiswerk (10 min) |
| 5 | Redeneren: een la met munten van 1, 3 en 4; het algoritme van opdracht 3 in Python | niet | huiswerk (15 min) |
| 6 | Extra: invoer en uitvoer van een algoritme in een app | extra | extra |

Wat de leerling in tien minuten doet. Havo: opdracht 2 (4 minuten), 3a en 3b (3 minuten), 4a en 4b (3 minuten). Vwo: opdracht 2 (3 minuten), 3a en 3c (3 minuten), 4a tot en met 4c (4 minuten). Wat niet af is, gaat mee als huiswerk.

Huiswerk havo: opdracht 4d en wat van de eigen route niet af is, ongeveer 15 minuten. Huiswerk vwo: opdracht 4d en 5, ongeveer 25 minuten.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Bij opdracht 2 zie ik vaak dat leerlingen een plan "niet precies" noemen omdat het in gewone taal staat. Mijn vraag: "Kun je deze stap op twee manieren uitvoeren?"

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. "Begin bij 50. Trek er steeds 3 af. Stop als je op 0 uitkomt." Is dit een algoritme? Welke eis mist? (doel 1, antwoord: nee, het stopt nooit: 50, 47, ..., 5, 2, −1, en 0 komt nooit)
2. Voer het wisselgeld-algoritme uit voor 160 cent. Welke munten geeft het? (doel 2, antwoord: 100, 50, 10)
3. Wat snap je nog niet helemaal?

Doel 3 heb ik bij moment 5 bij iedereen gecontroleerd; het komt terug in werkblad opdracht 4.

Na de les sorteer ik de briefjes op vraag 1. De ophaalvraag van B1.2 gaat weer over de eisen, met een stappenplan dat misgaat als het gezochte er niet is (het werkt niet voor elke invoer). Bij veel fouten op vraag 1 neem ik daar de tijd voor de vervolgvraag.

**Slide 17, 1 minuut.** Vooruitblik: "Ook dit is een algoritme voor wisselgeld: geef steeds 5 cent tot er niets meer terug moet. Precies, voor elk bedrag, het stopt. Maar bij 85 cent geeft het 17 munten. Voor één probleem bestaan vaak meer algoritmen, en het ene doet veel meer werk dan het andere. Volgende les: zoeken, en tellen hoeveel werk dat is."

## Differentiatie havo/vwo

- **Havo:** de drie eisen herkennen in stappenplannen uit het dagelijks leven, algoritmen in woorden sporen en de stappen terugvinden in een gegeven Python-functie. De nadruk ligt op een invoer vinden waarbij een plan misgaat.
- **Vwo:** doet hetzelfde sneller en redeneert over de randen: wat het wisselgeld-algoritme doet met een ongeldige invoer (3 cent geeft een `IndexError`), waarom het aftrekalgoritme bij 0 niet stopt, en in opdracht 5 een la met munten van 1, 3 en 4 cent, waar het algoritme wel stopt maar niet het kleinste aantal munten geeft. Dat is de aanloop naar correctheid in B1.8. Vwo schrijft thuis zelf een algoritme in Python.
- **Sneller klaar (beide):** opdracht 6.
- **Meer steun nodig:** bij opdracht 2 de drie eisen als vragen naast het werkblad: "Kun je de stap op twee manieren doen? Bestaat er een invoer waarbij het misgaat? Kan het eeuwig doorgaan?"

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een algoritme is iets geheims van een app of een computer | "Een recept is geen algoritme, er zit geen computer in" | Het wisselgeld werkt met de hand. De computer voert het alleen sneller uit |
| Een stappenplan dat bij mijn voorbeeld werkt, is goed | Sams plan goedkeuren; antwoord D bij moment 4 | De kassa met een tweede bedrag; vraag: "Welke invoer breekt het?" (zoals een randgeval in D2.3) |
| Herhalen stopt vanzelf | Antwoord A of B bij moment 1 | "Waar staat wanneer je ophoudt?" Wijs stap 2 van het wisselgeld aan |
| Een algoritme en een programma zijn hetzelfde | "Het algoritme is de Python-code" | Slide 13: één algoritme, twee schrijfwijzen. In B1.2 komt hetzelfde zoekalgoritme in woorden en in Python |
| Na een munt die past ga je naar de volgende munt | Uitvoer 100, 50, 20, 10 bij 190 | Slide 9, klik 7: ik houd 20 vast en probeer hem opnieuw |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B1.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, kladpapier voor de stappenplannen bij slide 4, briefjes voor het exit-ticket.
- Geen computers in de les. Opdracht 4d en 5 (vwo) zijn huiswerk op de computer, met Python (bijvoorbeeld Thonny).
- Slide 3, 9 en 11 gebruiken het onderdeel `Wisselgeld` uit `components/` (op slide 3 en 11 alleen de la met munten, zonder stappen). Op slide 9 hangt het beeld alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Foutmelding in de antwoorden (opdracht 4c): `IndexError: list index out of range`. Die tekst is in elke versie van Python 3 gelijk. Vanaf Python 3.11 staan onder de regel in de traceback soms dakjes (`^^^^`) die de plek aanwijzen; in oudere versies ontbreken die.
- Over de munten: de les rekent met munten van 5 cent en hoger, omdat Nederlandse winkels contante bedragen afronden op 5 cent. Munten van 1 en 2 cent bestaan wel; voor het algoritme maakt het niets uit, de lijst wordt alleen langer.
