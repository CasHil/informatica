# Lesplan D1.7: Herhalen met while

| | |
| --- | --- |
| **Code** | D1.7 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: herhaling met een voorwaarde) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.6 Meer keuzes: elif, and, or, not |
| **Volgende les** | D1.8 Herhalen met for en range |
| **Voorkennis** | een stappenplan met `herhaal ... keer:` en een ingesprongen blok (S.2); variabelen als vakjes en `x = x + 1` met "eerst rechts uitrekenen" (D1.2); `input()` en `int()` (D1.3); rekenen (D1.4); vergelijkingen, `if` met een ingesprongen blok (D1.5); `elif`, `and`, `or` (D1.6; `not` staat daar alleen op het werkblad en is in deze les niet nodig) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een `while`-lus met de hand **uitvoeren** (toepassen). Je laat het zien door in een spoortabel per ronde de voorwaarde, de waarden van de variabelen en de uitvoer te noteren;
2. een tellus met `while` **schrijven** die optelt of aftelt (toepassen). Je laat het zien door een lus op te schrijven met een startwaarde, een voorwaarde en een stap;
3. **verklaren** waarom een lus oneindig doorloopt (begrijpen). Je laat het zien door op te schrijven welke regel het antwoord op de vraag niet verandert en hoe je de lus herstelt en een lopend programma stopt.

Waarom dit ertoe doet: een computer is goed in precies dat waar mensen slecht in zijn, namelijk duizend keer hetzelfde doen zonder fouten. Zonder herhaling moet jij elke stap zelf typen. Met herhaling typ je de stap één keer en zeg je erbij tot wanneer. Bijna elk programma dat je hierna schrijft, heeft een lus: een spel dat doorgaat tot je af bent, een app die blijft wachten op een bericht.

De doelen komen op slide 6, na de ontdekking. De slide toont per doel het werkwoord en het criterium. Dat is een bewuste keuze: de leerlingen zeggen eerst zelf, in gewone woorden, "herhaal dit zolang …". Daarna krijgt dat het woord `while`.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over `if` en `teller = teller - 1`, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Aftelprogramma: "nu vanaf 100". Laat het patroon zoeken | Telt regels, zoekt wat zich herhaalt, schrijft een zin met "herhaal" |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 en voordoen | 7 | Speelt de computer, denkt hardop, één klik per stap | Voorspelt naar welke regel de computer gaat |
| 0:17 | Controle van begrip | 8 | Wisbordvraag | Schrijft, steekt op |
| 0:19 | Uitleg stap 2 | 9 | Drie onderdelen van een tellus | Wijst start, voorwaarde en stap aan |
| 0:22 | Controle van begrip | 10 | Wisbordvraag | Schrijft, steekt op |
| 0:24 | Uitleg stap 3 | 11 | Een lus zonder stap: voorspellen, dan kijken. Laat zien hoe je stopt | Voorspelt de uitvoer |
| 0:28 | Controle van begrip | 12 | Wisbordvraag | Schrijft, steekt op |
| 0:30 | Begeleide inoefening | 13 | Spoortabel: ronde 1 op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, deels op de computer |
| 0:46 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 6 minuten, met een voorspelling van de klas bij klik 5 en vanaf klik 8 de drie zinnen mee.

Optelling: 3 + 7 + 1 + 6 + 2 + 3 + 2 + 4 + 2 + 6 + 10 + 4 = 50 minuten.

Loopt de les uit: sla op slide 11 het laten zien in de editor over (de animatie is genoeg; stoppen met de stopknop oefenen de leerlingen dan zelf bij opdracht 3) en kort het zelfstandig werken in. Havo doet dan alleen opdracht 2 en 3a; 3b en 3c worden huiswerk. Vwo doet alleen opdracht 3; opdracht 5 wordt helemaal huiswerk. Sla slide 12 (controle 4) en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.5 en D1.2. Wat komt er op het scherm?

```python
teller = 3
if teller > 0:
    print(teller)
    teller = teller - 1
print(teller)
```

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (3 en 2). Het blok onder `if` wordt één keer uitgevoerd, daarna gaat de computer verder onder het blok.
- Wie B (3 en 3) kiest, vergeet dat `teller = teller - 1` het vakje verandert. Laat de regel hardop lezen met "wordt".
- Wie C (3, 2, 1 en 0) kiest, denkt dat `if` het blok herhaalt. Dat doet `if` niet. Ik zeg: "Onthoud dit antwoord. Vandaag leer je het woord dat dit wel doet."
- Wie D (alleen 2) kiest, slaat de `print` in het blok over.
- Vervolgvraag, mondeling: "Welke regels horen bij de `if`?" Regel 3 en 4, want die springen in.
- Ophaalvraag uit een eerdere unit (S.2), mondeling: "In S.2 schreef je `herhaal 4 keer:` voor het vierkant. Wat wist je daar vooraf over de herhaling?" Hoe vaak het blok moest draaien. Ik geef de beurt willekeurig. Dat is het verschil met vandaag: straks weet je het aantal niet vooraf, maar alleen wanneer het ophoudt.
- De opener is een traceervraag. Wie hem fout heeft, kan de lus van vandaag nog niet nalopen: dan loop ik de vijf regels eerst samen na en noem ik de waarde van `teller` hardop.

Deze vraag haalt precies de drie dingen op die een lus nodig heeft: een voorwaarde, een ingesprongen blok en een vakje dat verandert.

Aansluiting op D1.6: havo heeft daar `not` (opdracht 5) als huiswerk gekregen. Daar is in deze drie minuten geen ruimte voor, en `not` komt in deze les niet voor. Ik leg de uitwerking van D1.6 opdracht 5 bij binnenkomst klaar en beantwoord vragen erover tijdens het zelfstandig werken. Ging vraag 3 van het exit-ticket van D1.6 (een voorwaarde opschrijven) slecht, dan laat ik na slide 5 de klas de voorwaarde voor het aftellen (`teller > 0`) zelf op het wisbordje schrijven voordat ik slide 7 laat zien.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Je wilt een blok herhalen zolang iets waar is (zelf ontdekt) | Nog geen `while`, geen code voor de lus |
| 1 | 7 | `while` controleert de voorwaarde, voert het blok uit en springt terug naar de voorwaarde | Geen `break`, geen `continue`, geen `while True` |
| 2 | 9 | Een tellus heeft drie onderdelen: start, voorwaarde, stap | Geen `for` (D1.8), geen `+=` in de uitleg |
| 3 | 11 | Verandert er niets aan de voorwaarde, dan stopt de lus nooit | Geen lussen in lussen |

De lus die stopt als er iets gebeurt (sparen tot 100 euro) is geen aparte uitlegstap. Hij komt in de begeleide inoefening, met dezelfde regels als de tellus. Het woord "lus" gebruik ik vanaf slide 5, "ronde" voor één keer het blok doorlopen. Het woord "spoortabel" is nieuw: eerdere lessen gebruiken het niet. Ik noem het op slide 13 ("een tabel waarin je het spoor van de computer bijhoudt: per ronde één regel") en teken de eerste regel voor.

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3. Een aftelprogramma van zes regels: `print(5)` tot en met `print(1)` en `print("Start!")`. "De raket moet aftellen vanaf 100. Hoeveel regels wordt het programma dan?" Op het wisbordje. Antwoord: 101. "Wie heeft daar zin in?" Niemand. "En als het daarna vanaf 1000 moet?"
2. Slide 4. Hetzelfde programma, nu met een variabele: `print(teller)` en `teller = teller - 1`, steeds opnieuw. "Kijk goed. Wat staat hier steeds opnieuw?" Tweetallen, dertig seconden. Dan: "Schrijf op je wisbordje één zin die de computer vertelt wat hij moet doen. Begin met: Herhaal …"
3. Ik lees drie bordjes voor. Ik verwacht "Herhaal dit 5 keer", "Herhaal tot teller 0 is" en "Herhaal zolang teller groter is dan 0". Ik vraag: "Wanneer moet hij ophouden?" en "Hoe weet de computer dat?"
4. Slide 5. De zin van de klas: herhaal dit blok zolang het waar is. Nu pas de naam: het Engelse woord voor zolang is `while`.

**Verbinding:** op slide 7 wordt de zin van de klas van slide 5 ("herhaal zolang het waar is") de regel `while teller > 0:` (van woorden naar code).

Ik zeg tot slide 5 het woord `while` niet. Vragen die helpen: "Welke twee regels zijn het?", "Wat is er anders bij elke herhaling?" (alleen wat er in het vakje zit).

Het antwoord "Herhaal dit 5 keer" is ook goed gedacht, en het ligt voor de hand: zo schreven de leerlingen het in het stappenplan van S.2 (`herhaal 4 keer:`). Dat is de lus van volgende les (`for`). Ik zeg dat erbij, zodat die leerling zich niet afgewezen voelt. Daarna vraag ik door naar een zin die ook werkt als je het aantal niet weet.

## Voordoen (hardop denken)

**Slide 7, 6 minuten.** Ik speel de computer. Het programma telt af vanaf 3. Eén klik per stap. Bij elke terugkeer naar regel 2 zeg ik dezelfde drie zinnen, zodat de leerlingen het patroon horen:

1. "Ik ben terug bij de vraag."
2. "Wat zit er nu in het vakje?"
3. "Is het nog waar?"

Voor klik 5 vraag ik de klas: "Het blok is klaar. Naar welke regel ga ik nu?" Iedereen houdt het regelnummer met de vingers omhoog. Veel leerlingen zeggen 5. Dan klik ik: de gemarkeerde regel springt omhoog naar 2. Dat is het hele idee van een lus. De klas let op naar welke regel de gemarkeerde regel springt en wat er dan in het vakje zit. Een leerling verklaart waarom de computer terugspringt.

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "Vakje teller, daar gaat 3 in. Niets nieuws." |
| 2 | 2 | "Hier staat een vraag: is teller groter dan 0? Ik kijk in het vakje: 3. 3 is groter dan 0, dus waar. Dan mag ik het blok in, net als bij if." |
| 3 | 3 | "Ik laat zien wat er in teller zit: 3." |
| 4 | 4 | "Eerst rechts: 3 min 1 is 2. Die 2 gaat in het vakje. Nu is het blok uit." |
| 5 | 2 | "Bij if ging ik nu verder naar beneden. Bij while spring ik terug naar de vraag. Ik ben terug bij de vraag. Wat zit er nu in het vakje? 2. Is het nog waar? 2 is groter dan 0, ja." |
| 6 | 3 | "Dezelfde regel als net, andere uitvoer: 2." |
| 7 | 4 | "2 min 1 is 1." |
| 8 | 2 | "Ik ben terug bij de vraag. Wat zit er nu in het vakje? 1. Is het nog waar? Ja." |
| 9 | 3 | "Ik laat 1 zien." |
| 10 | 4 | "1 min 1 is 0. Let op: de lus stopt nu nog niet. Ik moet eerst terug naar de vraag." |
| 11 | 2 | "Ik ben terug bij de vraag. Wat zit er nu in het vakje? 0. Is het nog waar? 0 is niet groter dan 0. Niet waar. Ik sla het blok over." |
| 12 | 5 | "Ik ga verder onder het blok: Start! De vraag is vier keer gesteld, het blok is drie keer uitgevoerd." |

Ik loop de code regel voor regel na en noem bij elke regel de waarde van `teller` hardop. Haken leerlingen af (ze noemen bij klik 5 regel 5 of kijken niet meer mee), dan ga ik terug naar klik 1 en laat ik een leerling aanwijzen welke regel nu aan de beurt is. Vanaf klik 8 zegt de klas de drie zinnen mee. Ik benoem expliciet twee dingen: de vraag wordt alleen bovenaan gesteld, niet halverwege het blok (klik 10), en de vraag wordt één keer vaker gesteld dan het blok wordt uitgevoerd (klik 12).

**Slide 9, 3 minuten.** Dezelfde code, nu met drie klikken. Bij elke klik licht één regel op en vraag ik: "Wat gebeurt er als ik deze regel weghaal?"

- Klik 1, de start (`teller = 3`): "Zonder deze regel bestaat het vakje niet. Python geeft een NameError."
- Klik 2, de voorwaarde (`while teller > 0:`): "Dit is de vraag. Zolang het antwoord ja is, ga ik door."
- Klik 3, de stap (`teller = teller - 1`): "Deze regel zorgt dat het antwoord ooit nee wordt. Wat als ik hem vergeet? Dat zien we zo."

**Slide 11, 4 minuten.** Hetzelfde programma zonder de stap. Eerst voorspellen op het wisbordje: "Wat komt er op het scherm?" Dan klik ik.

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "Vakje teller, 3 erin." |
| 2 | 2 | "3 groter dan 0? Waar." |
| 3 | 3 | "Ik laat 3 zien. Het blok is nu al klaar." |
| 4 | 2 | "Ik ben terug bij de vraag. Wat zit er nu in het vakje? Nog steeds 3. Niemand heeft er iets aan veranderd. Is het nog waar? Ja." |
| 5 | 3 | "Weer 3." |
| 6 | 2 | "Terug bij de vraag. Nog steeds 3. Nog steeds waar." |
| 7 | 3 | "Weer 3. Hoe vaak moet ik nog klikken? Dit houdt nooit op. De computer vindt dat niet erg. Die gaat door tot jij hem stopt." |

De klas let op wat er in het vakje `teller` staat bij elke terugkeer naar de vraag. Een leerling verklaart waarom de lus nooit stopt. Daarna laat ik het echt zien in de editor: het scherm loopt vol met drieën. Ik stop het programma met de stopknop van de editor (in Thonny de rode knop Stop) of met Ctrl + C in het venster met de uitvoer. Ik zeg: "Een oneindige lus is geen ramp. Je computer gaat er niet kapot van. Je stopt hem, en je zoekt welke regel de voorwaarde had moeten veranderen."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag op slide 2. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij moment 1 hoort geen norm: dat is de ontdekking. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 4 | Schrijf één zin die begint met "Herhaal …" | Een zin met "zolang" of "tot" en de teller | 2 | Niets: de zinnen zijn het begin van de uitleg |
| 2 | 8 | Wat print de lus met `n = 1` en `while n < 4`? | A (1 2 3) | 1 | Terug naar slide 7, klik 10 en 11: de vraag wordt bovenaan gesteld |
| 3 | 10 | Welke voorwaarde laat de lus 2, 4, 6, 8, 10 printen? | B (`getal <= 10`) | 2 | Samen op het bord de laatste ronde nalopen met `getal < 10` |
| 4 | 12 | Wat doet de lus met `x = 10`, `while x > 0` en `x = x + 1`? | C (stopt nooit) | 3 | Drie rondes op het bord: 10, 11, 12. "Komt x ooit bij 0?" |
| 5 | 13 | Wat print het spaarprogramma? | 4 | 1 | Opdracht 1 klassikaal afmaken, tijd voor zelfstandig werken inkorten |

**Begeleide inoefening (slide 13, 6 minuten), werkblad opdracht 1.** Een spaarprogramma: Noor heeft 50 euro en spaart 15 euro per week. Na hoeveel weken heeft ze minstens 100 euro? De leerlingen vullen een spoortabel in: per ronde de vraag, het saldo en de weken.

- Ronde 1: ik vul de tabel op het bord in, de klas zegt voor (ik doe, jullie helpen). Ik zeg weer de drie zinnen: "Ik ben bij de vraag. Wat zit er in saldo? 50. Is 50 kleiner dan 100? Ja."
- Ronde 2: in tweetallen (wij doen).
- Ronde 3 en verder: alleen (jij doet).
- Daarna op het wisbordje: wat print het programma?

Ik benoem na afloop het verschil met de tellus: hier weet je vooraf niet hoeveel rondes het worden. De lus stopt als er iets gebeurt.

Wat de foute antwoorden betekenen:

- Moment 2, antwoord B (1 2 3 4): de leerling leest `<` als "tot en met". Bij n = 4 is `4 < 4` niet waar.
- Moment 2, antwoord C (0 1 2 3): de leerling begint altijd bij 0 en kijkt niet naar de startwaarde.
- Moment 2, antwoord D (1 1 1 en verder): de leerling ziet de stap niet als deel van het blok.
- Moment 3, antwoord A (`getal < 10`): de laatste ronde ontbreekt, de lus print 2 tot en met 8. De rand is de plek waar het misgaat: altijd de laatste ronde narekenen.
- Moment 3, antwoord C (`getal == 10`): de leerling schrijft op wanneer de lus moet stoppen in plaats van wanneer hij door moet gaan. Bij de start is 2 niet gelijk aan 10, dus de lus doet niets.
- Moment 3, antwoord D (`getal > 10`): teken omgedraaid, de lus doet niets.
- Moment 4, antwoord A (telt af): de leerling leest wat de schrijver bedoelde, niet wat er staat.
- Moment 4, antwoord B (print één keer 10): de leerling denkt aan `if`.
- Moment 5, antwoord 3: de leerling stopt bij 95, omdat dat "bijna 100" is, of telt de laatste ronde niet. Antwoord 5: de leerling telt de vraag die nee oplevert mee als ronde. Antwoord 110: de leerling geeft het saldo, niet de weken.

## Zelfstandig werken

**Slide 14, 10 minuten.** Begin pas als moment 4 en 5 goed gingen. Gingen ze niet goed, maak dan opdracht 1 klassikaal af en laat iedereen daarna alleen opdracht 3a tot en met 3c doen.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3a tot en met 3c; vwo opdracht 3 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Spoortabel alleen invullen (papier) | in de les | overslaan |
| 3 | vastzetting (3a, 3b), verdieping (3c), synthese (3d) | Tellussen schrijven: aftellen vanaf 100, optellen, de tafel van 7 | 3a, 3b en 3c in de les, 3d huiswerk | in de les |
| 4 | verdieping | Vijf lussen die niet doen wat de schrijver wil: wat gebeurt er, en herstel (papier) | huiswerk (4a tot en met 4d) | huiswerk (alle vijf) |
| 5 | synthese | Blijf om het wachtwoord vragen tot het klopt | huiswerk | in de les |
| 6 | synthese | Na hoeveel jaar is je spaargeld verdubbeld? | extra | huiswerk |
| 7 | synthese | De rij van 3n + 1 | extra | extra |

Wie bij moment 4 of 5 fout had, werkt de eerste minuten met mij aan opdracht 2, waarvan ronde 1 al is ingevuld, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Wat is je volgende stap?", bij opdracht 3 en 4 "Hoe controleer je dat?" en bij een oneindige lus "Welke regel moet het antwoord op de vraag veranderen?".

Haalbaarheid: opdracht 2 kost drie minuten. Opdracht 3a is vijf regels overtypen en uitvoeren (twee minuten), 3b is één getal veranderen (één minuut), 3c is drie dingen aanpassen (drie minuten). Havo is dan rond. Vwo doet opdracht 3 in zes minuten (3d erbij) en heeft vier minuten voor opdracht 5a en 5b; 5c mag thuis af.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: de stap staat niet ingesprongen en hoort dus niet bij het blok (oneindige lus), en de dubbele punt achter de voorwaarde ontbreekt. Wie in een oneindige lus zit, laat ik eerst zelf stoppen met de stopknop. Daarna vraag ik: "Welke regel moet het antwoord op de vraag veranderen? Wordt die regel uitgevoerd?"

Opdracht 5 (een lus met `input()` erin) is voor iedereen nodig in het practicum van D1.9. Havo maakt hem daarom als huiswerk. Ik kom erop terug in D1.8 bij slide 15 (het wachtwoordprogramma is daar de vraag "for of while?") en in D1.9 bij het plan van fase 2.

Huiswerk, ongeveer 20 minuten voor beide routes:

- **Havo:** 3d, 4a tot en met 4d (papier) en opdracht 5 (computer).
- **Vwo:** opdracht 4 helemaal (papier), 5c afmaken en opdracht 6 (computer).

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat komt er op het scherm? Het programma staat op de slide: `n = 1`, `while n < 10:`, in het blok `n = n * 2`, daarna `print(n)` buiten het blok. (doel 1, uitvoeren; antwoord: 16)
2. Schrijf een lus die 10, 20, 30, 40 en 50 onder elkaar print. (doel 2, schrijven)
3. Daan vergeet de regel `teller = teller - 1` in zijn aftelprogramma. Wat gebeurt er? En wat doet hij dan? (doel 3, verklaren; antwoord: de lus stopt nooit en blijft hetzelfde getal printen; hij stopt het programma met de stopknop of Ctrl + C en zet de regel in het blok)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: 16 … %, 8 … %, anders … %. Vraag 2: goed … %, `getal < 50` of `< 51` zonder startwaarde … %, stap vergeten … %. Vraag 3: de lus stopt nooit en de stap in het blok … %, alleen "stopt nooit" … %, anders … %. Is minder dan 80% goed bij vraag 2, dan schrijf ik aan het begin van D1.8 de drie onderdelen van de tellus (start, voorwaarde, stap) op het bord en laat ik de klas ze aanwijzen, voordat ik de ophaalvraag stel.

Slide 16 is de vooruitblik: start, voorwaarde en stap staan nu op drie regels. Volgende les past dat op één regel.

## Differentiatie havo/vwo

- **Havo:** een spoortabel alleen invullen (opdracht 2) hoort bij de basis, net als tellussen schrijven op de computer (opdracht 3a tot en met 3c). De lus met invoer (opdracht 5) is huiswerk met een programma dat al klaarstaat.
- **Vwo:** slaat opdracht 2 over, schrijft ook de tafel van 7 (3d) en maakt in de les de lus met invoer (opdracht 5). Vwo krijgt in opdracht 4e een lus die net naast de stopwaarde stapt (`i != 10` met stappen van 2), en redeneert in opdracht 6 over een lus waarvan je het aantal rondes niet vooraf kunt weten, en over wanneer die lus nooit stopt (rente 0).
- **Sneller klaar (beide):** opdracht 7, de rij van 3n + 1, met een `if` in de lus.
- **Meer steun nodig:** bij opdracht 2 is de eerste ronde al ingevuld. Wie vastloopt bij opdracht 3c, schrijft eerst de drie onderdelen in woorden op: waar begin ik, tot wanneer ga ik door, wat verandert er.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Lus | lus | Een blok dat de computer herhaalt zolang de voorwaarde waar is | `while teller > 0:` met het blok eronder | Een `if`, die het blok één keer uitvoert |
| Ronde | ronde | Één keer het blok doorlopen | Het blok dat `3` laat zien | De vraag die "niet waar" oplevert |
| Tellus | tellus | Een lus met een start, een voorwaarde en een stap | Aftellen van 3 naar 1 | De lus die om een wachtwoord blijft vragen |
| Spoortabel | spoortabel | Een tabel met per ronde één regel voor de vraag en de vakjes | Werkblad opdracht 1 | De uitvoer van het programma |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De lus stopt op het moment dat de voorwaarde niet meer waar is, midden in het blok | Zegt bij slide 7, klik 10: "nu stopt hij"; antwoord 8 bij exit-ticket vraag 1 | Bij klik 10 vragen: "Wordt de vraag nu gesteld?" | Slide 7, klik 10 en 11: de vraag wordt alleen bovenaan gesteld | Hypothese |
| `while` is een `if` die toevallig een ander woord heeft | Antwoord B bij moment 4; voert het blok één keer uit | Voor klik 5 de klas laten voorspellen naar welke regel de computer gaat | Slide 7, klik 5: de gemarkeerde regel springt terug | Hypothese |
| De voorwaarde zegt wanneer de lus stopt | Antwoord C bij moment 3 (`getal == 10`) | Hardop lezen: "zolang … ga ik door" | Lees hardop: "zolang … ga ik door" en reken de eerste ronde na | Hypothese |
| De computer snapt wat ik bedoel en stopt vanzelf | Antwoord A bij moment 4; verbaasd bij een oneindige lus | Eerst laten voorspellen wat er zonder stap gebeurt (slide 11) | Slide 11: niemand verandert het vakje, dus het antwoord blijft ja | Pea (1986), Language-independent conceptual "bugs" in novice programming, Journal of Educational Computing Research 2(1) (de "superbug") |
| `<` en `<=` maken niets uit | Antwoord A bij moment 3; een getal te weinig of te veel | Altijd de laatste ronde met de hand narekenen | Altijd de laatste ronde met de hand narekenen | Hypothese |
| De teller verandert vanzelf | Vergeet de stap; zegt "hij telt toch af?" | Klik 3 van slide 9 laten voorspellen: wat als deze regel ontbreekt? | Slide 9, klik 3: deze regel doet het werk | Hypothese |
| Een oneindige lus maakt de computer kapot | Schrikt, sluit het hele programma of zet de computer uit | Vooraf zeggen hoe je stopt (stopknop, Ctrl + C) | Zelf laten stoppen met de stopknop of Ctrl + C | Hypothese |
| Wat inspringt, bepaal je zelf voor de netheid | De stap staat tegen de kantlijn (werkblad 4d) | Bij slide 7 benoemen dat alleen het ingesprongen deel herhaald wordt | Alleen wat inspringt, hoort bij het blok en wordt herhaald | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.7` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3, 5, 6 en 7. Zoek vooraf op hoe je in de editor van school een lopend programma stopt.
- Een editor op het grote scherm voor de oneindige lus bij slide 11, om doel 3 zichtbaar te maken.
- Slide 7, 9 en 11 hangen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. De code-animatie gebruikt het gedeelde onderdeel `<CodeSpoor>`.
