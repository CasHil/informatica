# Lesplan D1.22: Practicum eigen programma, idee, eisen en ontwerp

| | |
| --- | --- |
| **Code** | D1.22 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: een eigen programma met functies, een lijst of dictionary, herhaling en keuze), A1 (ontwerpen en ontwikkelen: eisen opstellen, een ontwerp maken, plannen), A3 (samenwerken: in een tweetal taken verdelen en afspraken maken) |
| **Niveau** | havo en vwo, met eigen basiseisen voor het programma |
| **Duur** | 50 minuten; les 1 van een practicum van vier lessen (D1.22 tot en met D1.25) |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.21 Bibliotheken gebruiken |
| **Volgende les** | D1.23 Practicum eigen programma: de kern bouwen en testen |
| **Voorkennis** | eisen opschrijven voordat er code is, bouwen in fasen, een test heeft een invoer en een verwachte uitkomst (D1.9); functies, parameters en `return` (D1.10 tot en met D1.12); lijsten en lussen over een lijst (D1.13, D1.14); dictionaries en een lijst van dictionaries (D1.16, D1.17); tekstbestanden (D1.18); opdelen in deeltaken, de functiekaart, eerst het hoofdprogramma met voorlopige versies (D1.19); de vijf vragen voor leesbare code (D1.20); `random` en `math` met de kaart (D1.21) |

**Het practicum.** De leerlingen bouwen in vier lessen in tweetallen een eigen programma en leveren het in voor een cijfer. Ze kiezen uit een menu van zes ideeën of komen met een eigen idee dat jij goedkeurt.

| Les | Inhoud | Mijlpaal | Wie tekent af |
| --- | --- | --- | --- |
| D1.22 | Idee, eisen en ontwerp | 1: het ontwerp is goedgekeurd | jij |
| D1.23 | De kern bouwen en testen | 2: het geraamte draait | een buurtweetal |
| | | 3: de kern werkt en is getest | jij, met een regelvraag aan elke leerling |
| D1.24 | Uitbreiden en opknappen | 4: één uitbreiding werkt, alle tests zijn opnieuw gedaan | jij, met een regelvraag aan elke leerling |
| D1.25 | Afronden, presenteren en terugkijken | 5: ingeleverd en gedemonstreerd | jij |

**Voor de les.**

1. Deel de tweetallen in, op ongeveer gelijk tempo, en hang de lijst bij de deur. Bij een oneven aantal werkt één leerling alleen, met dezelfde eisen. Geen drietallen: de derde kijkt dan toe.
2. Beslis of de leerlingen een AI-hulp mogen gebruiken. De twee keuzes, het hele beoordelingsmodel en de handleiding voor het gesprek staan in de [antwoorden van D1.25](../D1.25-practicum-afronden/antwoorden.md).

Zeventig procent van het cijfer is voor het tweetal samen. Dertig procent is individueel: twee regelvragen bij mijlpaal 3 en 4 (één over code die de ander typte), het logboek en de demo. Wie zijn code niet kan uitleggen, krijgt eerst een gesprek en nog geen cijfer.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. van een idee voor een programma eisen **opstellen** die te testen zijn, en ze verdelen in een kern en uitbreidingen (creëren). Je laat het zien door een kern-eis te schrijven met een test erbij (een invoer en een verwachte uitkomst).
2. voor de kern een ontwerp **maken**: de gegevens (lijst, dictionary of een lijst van dictionaries), de deeltaken en bij elke functie een functiekaart (creëren). Je laat het zien door een functie uit je ontwerp te noemen met naam, erin en eruit.
3. met een partner een planning **maken** met per les een mijlpaal, en afspreken wie wat doet (toepassen). Je laat het zien door op te schrijven wat er na les 2 af is en wie de eerste functie typt.

De doelen komen op slide 5, nadat de klas uit zeven wensen de eerste drie heeft gekozen. De woorden kern en uitbreiding vallen pas daarna.

Dit is een practicumles: er komt geen nieuwe Python bij. De instructie duurt 18 minuten, er is geen begeleide inoefening op papier, en de tweetallen werken 26 minuten aan hun eigen ontwerp.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: wat doe je eerst? | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Toont zeven wensen, onthult de verdeling | Kiest per tweetal drie wensen |
| 0:07 | Leerdoelen en route | 5 en 6 | Noemt de doelen, de vier lessen, beoordeling en eigen werk | Leest mee op het werkblad |
| 0:10 | Voordoen | 7 | Maakt hardop het ontwerp van de uitleenlijst | Zegt wat erin en eruit gaat |
| 0:15 | Controle van begrip | 8 en 9 | Twee wisbordvragen | Schrijft een letter op |
| 0:18 | Practicum, deel 1 | 10 | Keurt bij elk tweetal idee en kern | Werkblad stap 1 en 2 |
| 0:30 | Controle van begrip | 11 | Wisbordvraag over de gegevens | Pen neer, schrijft een letter op |
| 0:32 | Practicum, deel 2 | 12 | Loopt rond, tekent mijlpaal 1 af | Werkblad stap 3 tot en met 6 |
| 0:46 | Afsluiting | 13 en 14 | Exit-ticket, vooruitblik | Vult het briefje in, alleen |

Het langste stuk uitleg achter elkaar is 5 minuten (slide 7), met een voorspelling bij klik 4.

> **Loopt de les uit?** Doe op slide 7 klik 3 en 4 in één adem en verwijs naar D1.19. Is dat niet genoeg, dan wordt de planning (stap 6) huiswerk. Sla de goedkeuring van idee en kern, controle 4 en het exit-ticket nooit over: een tweetal met een te grote kern verliest les 2.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Je hebt een idee voor een programma. Wat doe je eerst?" Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (opschrijven wat het moet kunnen), zoals de eisen in D1.9.
- C (het hoofdprogramma typen): de eerste stap van het bouwen, maar dat is les 2. Vraag: "Hoe weet je welke functies je aanroept?" Uit het ontwerp.
- A (de moeilijkste functie): begint midden in het programma. Bezoek deze leerling straks het eerst.
- D (een bibliotheek importeren): die kies je pas als je weet wat je nodig hebt.

Vraag daarna mondeling:

1. "Hoe heette zo'n zin in D1.9, en wanneer was hij goed?" Een eis; hij is goed als je hem kunt testen.
2. "In S.2 splitste je een probleem in stukken. Waarom eerst in stukken?" Elk stuk is klein genoeg om te schrijven en te controleren.

Brugzin: "Bij het raadspel gaf ik je de eisen. Deze keer schrijf je ze zelf."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Eerst een klein deel dat al iets nuttigs doet: de kern | Soorten prioriteiten (P.2) |
| 1 | 6 | Vier lessen, vijf mijlpalen | Versiebeheer (P.4) |
| 2 | 7 | Een ontwerp is eisen, gegevens, deeltaken en functiekaarten op één blad | Stroomschema's (P.3) |

Niemand typt vandaag. Alle programma's werken met tekst (`input` en `print`), zonder bibliotheken die je moet installeren. Wie iets wil gebruiken dat de klas niet heeft gehad, moet het regel voor regel kunnen uitleggen.

**Slides 3 en 4, 4 minuten.**

1. Slide 3: "Ik leen vaak spullen uit en weet dan niet meer aan wie. Dit zijn mijn zeven wensen voor een uitleenlijst. Ik heb één les om te bouwen. Welke drie bouw ik eerst, zodat ik na die les al iets heb?" Eén wisbordje per tweetal, één minuut.
2. Bordjes omhoog. Tel hardop welke letters je veel ziet en vraag één tweetal: "Waarom deze drie?"
3. Klik 1, jouw drie (A, B en D): "Zonder toevoegen en tonen heb ik niets. Met tellen doet het al iets wat een papiertje niet kan. Een andere derde wens mag, zolang hij klein is." Klik 2: "Bewaren voelt belangrijk, maar ik kan zonder bestand alles testen." Klik 3: "Een bericht sturen kan ik niet met wat we geleerd hebben. Die streep ik weg. Dat is kiezen, geen falen."
4. Een leerling zegt wat we net deden. Dan klik 4 en slide 4: de kern en de uitbreidingen.

Helpende vragen: "Wat kun je met alleen wens C?" en "Welke wens kun je testen zonder de andere?"

**Slide 6, 2 minuten: de route.** Wijs vier dingen aan op het werkblad, in deze volgorde:

1. Vier lessen, vijf mijlpalen, vandaag het ontwerp.
2. Het tweetal: typer en meelezer, per functie wisselen.
3. Het cijfer: het programma telt voor jullie samen; uitleggen, logboek en demo voor jou alleen.
4. De drie regels over eigen werk, met jouw keuze over AI-hulp.

Vragen over de beoordeling beantwoord je straks aan tafel.

**Verbinding:** op slide 7 komen de boom en de functiekaart van D1.19 terug, en de lijst van dictionaries als de kaarten van D1.17.

## Voordoen (hardop denken)

**Slide 7, 5 minuten: van kern naar ontwerp.** Het ontwerpblad van de uitleenlijst vult zich in vier klikken; het is hetzelfde blad als op het werkblad. Noem de voorbeeldwaarden hardop. Haakt een tweetal af, geef dan eerst een voorbeeldwaarde en vraag daarna naar de functie.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Een eis begint met 'Het programma', en ik moet hem kunnen testen. Het programma zegt hoeveel spullen één persoon heeft. Test: Noor heeft er twee, dan moet er 2 staan." |
| 2 | "Wat moet het programma onthouden? Per spul: wat het is en wie het heeft. Dat is een dictionary, en ik heb er veel: een lijst van dictionaries, zoals de kaarten van D1.17. Ik schrijf één voorbeeld uit." |
| 3 | "Elke eis is hier één deeltaak: vraag een spul, toon de lijst, tel per persoon. Het menu dat steeds terugkomt, laat ik in het hoofdprogramma." |
| 4 | Vraag eerst: "`tel_spullen`: wat gaat erin?" Klik. "De lijst en een naam; eruit komt een getal. Uit `toon_lijst` komt niets: die laat alleen iets zien. Dat schrijf ik op, dan haal ik `print` en `return` straks niet door elkaar." |

Slotzin: "Dit blad is mijn bouwtekening. Volgende les typ ik alleen nog wat hier staat."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga bij moment 2 tot en met 4 pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | Welke drie wensen bouw je eerst? (per tweetal) | Drie kleine wensen die samen iets doen, zoals A, B en D | 1 | Niets: dit is het begin |
| 2 | 8 | Welke eis kun je testen? | C (toont alle spullen met een nummer) | 1 | Per optie: "Wat typ ik, en wat moet ik zien?" |
| 3 | 9 | Dobbelspel: welke wens hoort in de kern? | A (gooien tot je stopt of 1 gooit) | 1 | Slide 3: "Wat kun je met alleen deze wens?" |
| 4 | 11 | Cijferoverzicht: elk cijfer heeft een vak en een getal. Welke structuur? | B (een dictionary per cijfer, in een lijst) | 2 | De kaarten van D1.17: één kaart, een stapel |

Wat een fout antwoord betekent:

- Moment 2, A (gebruiksvriendelijk) of B (werkt goed): een wens, geen eis; je kunt er geen invoer en uitkomst bij bedenken. D (gebruikt een for-lus): zegt hoe de code eruitziet, niet wat de gebruiker merkt.
- Moment 3, B (highscore in een bestand): zonder spel is er geen score. C en D: mooi, maar het spel werkt ook zonder. Dat maakt ze uitbreidingen.
- Moment 4, A (twee losse lijsten): verschuift er één, dan klopt niets meer (D1.16). C: in een tekst kun je niet rekenen. D: dan kun je er niet met een lus langs.

**Mijlpaal 1 aftekenen** gaat in twee rondes:

1. **Deel 1, idee en kern.** Een halve minuut per tafel. Lees de kern-eisen en vraag: "Kunnen jullie dit in één les bouwen?" Schuif bij twijfel een eis door naar de uitbreidingen. Zet een paraaf bij "idee en kern".
2. **Deel 2, het ontwerp.** Kijk naar drie dingen: is elke kern-eis te testen, staat er één voorbeeld van de gegevens, en heeft elke functie een kaart met erin en eruit? Wat je vandaag niet haalt, teken je in D1.23 af terwijl het tweetal het geraamte typt.

## Zelfstandig werken

**Slide 10 en 12, samen 26 minuten**, met de wisbordvraag van slide 11 ertussen. Begin pas als moment 2 en 3 goed gingen; neem anders moment 2 nog eens door met een tweede voorbeeld. De eerste twee minuten van elk deel werkt iedereen zonder hulp. Typer en meelezer wisselen per stap.

| Stap op het werkblad | Inhoud | Tijd | Deel |
| --- | --- | --- | --- |
| 1 | Een idee kiezen uit het menu, of een eigen idee | 4 minuten | 1 |
| 2 | Drie of vier kern-eisen, minstens twee uitbreidingen | 6 minuten | 1 |
| | Idee en kern laten goedkeuren | 2 minuten | 1 |
| 3 | De gegevens, met één voorbeeld | 3 minuten | 2 |
| 4 | De deeltaken in een boom | 3 minuten | 2 |
| 5 | Een functiekaart per functie | 5 minuten | 2 |
| 6 | De planning en de afspraken | 3 minuten | 2 |

De tijd is krap: wat niet af is, is huiswerk. Wie bij moment 2 of 3 fout had, begint met jou aan stap 2, met het ingevulde blad van de uitleenlijst (in de antwoorden) ernaast. Wie klaar is, schrijft bij elke uitbreiding alvast een eis en een test.

Houd de tijd in de gaten:

- 0:22: elk tweetal heeft een idee. Wie nog twijfelt, krijgt van jou het idee dat het dichtst bij hun gesprek ligt.
- 0:30: wisbordvraag van slide 11, ook voor wie nog aan de eisen werkt.
- 0:44: "Pen neer. Schrijf in je logboek wat af is en wat je thuis doet."

Wat je vaak ziet, en wat je dan vraagt:

- Een kern met zes eisen: "Welke twee kun je weglaten, en werkt het dan nog?"
- Een eigen idee met plaatjes of geluid: "Hoe ziet het eruit met alleen tekst?" Past het niet, dan kiest het tweetal uit het menu.
- Bij "eruit" overal `print`: "Wat kan het hoofdprogramma met die uitkomst doen?" (D1.11)
- Eén leerling schrijft alles: geef de ander de pen voor de volgende stap.

**Huiswerk:** het ontwerp afmaken en bij elke kern-eis een test schrijven; vwo ook een randgeval. Havo ongeveer 15 minuten, vwo ongeveer 20 minuten. Wie mijlpaal 1 al heeft, schrijft alleen de tests. Typen mag nog niet.

## Afsluiting (exit-ticket)

**Slide 13, 4 minuten.** Ieder schrijft een eigen briefje met naam; zo zie je of beide partners het ontwerp kennen.

1. Schrijf één kern-eis op, met een test erbij. (doel 1: begint met "Het programma", de test heeft een invoer en een uitkomst)
2. Noem één functie uit jullie ontwerp: naam, erin, eruit. (doel 2)
3. Wat is af aan het eind van les 2, en wie typt de eerste functie? (doel 3)
4. Wat is nog onduidelijk aan de opdracht?

Na de les: vraag 1 goed … %, eis zonder test … %. Vraag 2: eruit is een waarde of "niets" … %, "print" … %. Vraag 3 goed … %. Leg de briefjes per tweetal naast elkaar: schrijven partners een andere kern op, begin in D1.23 bij dat tweetal. Heeft minder dan 80% vraag 2 goed, begin D1.23 dan met één functiekaart op het bord en het verschil tussen `print` en `return`.

**Slide 14.** Vooruitblik: volgende les draait het programma al na tien minuten, met voorlopige versies.

## Differentiatie havo/vwo

- **Havo:** minstens drie eigen functies, een lijst of dictionary, een bestand of een bibliotheek, en één gebouwde uitbreiding. De kern heeft drie eisen. Het ingevulde blad van de uitleenlijst mag ernaast liggen.
- **Vwo:** minstens vier eigen functies, een lijst van dictionaries, een tekstbestand lezen of schrijven, en twee gebouwde uitbreidingen. Bij de kern ook een randgeval als test (een lege lijst, een naam die niet voorkomt).
- **Sneller klaar:** bij elke uitbreiding een eis, een test en de functiekaart die erbij hoort.
- **Meer steun nodig:** kies uit de eerste drie ideeën van het menu; die lijken op de quiz en het cijferrapport van D1.19 en de prijskaart van D1.16.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Kern | kern | Het kleine deel dat je eerst bouwt en dat al iets nuttigs doet | Toevoegen, tonen en tellen in de uitleenlijst | Een bericht sturen |
| Eis | eis | Een zin die begint met "Het programma" en die je kunt testen | "Het programma zegt hoeveel spullen één persoon heeft" | "Het moet leuk zijn" |
| Uitbreiding | uitbreiding | Iets wat erbij kan nadat de kern werkt | Bewaren in een bestand | Een spul toevoegen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Je begint met alles wat je wilt | Een kern met zes eisen | Slide 3: wat heb je na één les? | Doorschuiven naar de uitbreidingen is geen verlies | hypothese |
| De kern is het saaie deel | Wil met de highscore beginnen | Moment 3 | Zonder spel is er niets om te bewaren | hypothese |
| Een eis is een wens | Moment 2, A of B | Slide 7, klik 1: wat typ ik, wat zie ik? | Dezelfde toets bij de eigen eis | hypothese |
| Een eis is een stukje code | "Het programma gebruikt een lijst" | Een eis begint met "Het programma" | Een eis zegt wat de gebruiker merkt (D1.9) | hypothese |
| Ontwerpen is tijdverlies | "Mogen we al beginnen?" | Slide 6: mijlpaal 1 is het ontwerp | Zonder mijlpaal 1 begint les 2 niet | hypothese |
| De gegevens bedenk je tijdens het typen | Stap 3 leeg | Slide 7, klik 2 | Eén voorbeeld uitschrijven met echte waarden | hypothese |
| In een tweetal doet de beste het werk | Eén leerling schrijft alles | Slide 6: typer en meelezer | Wissel per stap; de regelvraag gaat over wat de ander typte | hypothese |

## Materiaal

- Het deck (`slides.md`), het [werkblad](werkblad.md) (één per leerling; ze bewaren het vier lessen en leveren het in met het programma) en de [antwoorden](antwoorden.md) met het ingevulde ontwerp van de uitleenlijst, voorbeelden per idee en de criteria voor mijlpaal 1.
- De lijst met tweetallen bij de deur.
- Wisbordjes en stiften (bij slide 3 één per tweetal), naamstokjes, briefjes voor het exit-ticket, een pen om af te tekenen.
- Geen computers. De kaart van `random` en `math` uit D1.21 mag erbij.
- Slide 6 toont de route; die komt in D1.23 tot en met D1.25 terug.
