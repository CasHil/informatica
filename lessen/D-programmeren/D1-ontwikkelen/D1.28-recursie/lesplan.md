# Lesplan D1.28: Recursie: een functie die zichzelf aanroept

| | |
| --- | --- |
| **Code** | D1.28 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal, met abstractie: een functie die zichzelf aanroept), B1 (een oplossingsrichting uitwerken tot een algoritme: een probleem oplossen met een kleinere versie van hetzelfde probleem, en die aanpak vergelijken met herhalen in een lus) |
| **Niveau** | alleen vwo; havo slaat deze les over. In het zelfstandig werken is er een basisroute en een verdiepingsroute |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.27 Objecten laten samenwerken |
| **Volgende les** | D2.1 Code lezen: voorspel de uitvoer |
| **Voorkennis** | functies met parameters en `return`; de aanroep wordt vervangen door de waarde die terugkomt (D1.11); bij elke aanroep een kader met tijdelijke vakjes en een bladwijzer op de regel van de aanroep; een functie die een functie aanroept geeft een stapel kaders, het bovenste verdwijnt het eerst (D1.12, de vwo-instructie op slide 17 en opdracht 5, met in 5d de functie `aftellen` als vooruitblik); `if` (D1.5); `for` met `range` en een totaal opbouwen (D1.8); een lijst en een lus over een lijst (D1.13, D1.14); `type()` (D1.3, alleen in opdracht 5) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een recursieve functie met de hand **naspelen** (toepassen). Je laat het zien door de stapel kaders te tekenen en de uitkomst op te schrijven (controlemoment 1, opdracht 1b en 1c en exit-ticket vraag 2);
2. in een recursieve functie het basisgeval en de recursieve stap **aanwijzen** (begrijpen). Je laat het zien door ze aan te wijzen, de stap in te vullen en te zeggen wat er misgaat als de stap niet naar het basisgeval toe gaat (controlemoment 2, opdracht 1a en exit-ticket vraag 1);
3. bij een probleem **beargumenteren** of een lus of recursie eenvoudiger is (evalueren). Je laat het zien door te kiezen en één reden op te schrijven (controlemoment 3 en exit-ticket vraag 3).

Waarom dit ertoe doet: veel dingen bevatten een kleinere versie van zichzelf. Een map met mappen erin, een reactie op een reactie, een lijst in een lijst. Met een lus alleen kom je daar niet doorheen, met recursie in een paar regels. Het is ook de beste oefening in het lezen van de stapel kaders: wie een recursieve functie kan naspelen, begrijpt hoe functies werken. Het idee komt ook terug bij verdeel en heers (B1.6).

De doelen komen op slide 7, na het spel. Dat is een bewuste keuze: de leerlingen vinden eerst zelf dat je een trap oplost met de trap eronder, en dat iemand het antwoord moet weten zonder te vragen. De slide toont per doel het werkwoord en het criterium.

Vaste woorden in deze les: **recursie** en een **recursieve functie** (een functie die zichzelf aanroept). Het **basisgeval** is de invoer waarbij de functie het antwoord meteen geeft. De **recursieve stap** is de aanroep van zichzelf met een invoer die dichter bij het basisgeval ligt. **Kader**, **bladwijzer** en **stapel** gebruik ik zoals in D1.12. Het voorbeeld heet overal `blokjes(n)`: het aantal blokjes in een trap van hoogte n.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over de stapel kaders, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5, 6 | Geeft de puzzel met de trap, leidt het spel met vier leerlingen, speelt de animatie af | Lost de puzzel op, speelt of kijkt, voorspelt de antwoorden die terugkomen |
| 0:11 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en voordoen | 8 | Speelt de computer bij `blokjes(3)` | Zegt in welk kader Python is, rekent mee |
| 0:19 | Controle 1 | 9 | Wisbordvraag | Schrijft, steekt op |
| 0:21 | Uitleg stap 2 | 10, 11 | Benoemt basisgeval en recursieve stap; haalt het basisgeval weg | Wijst aan, voorspelt wat er gebeurt |
| 0:25 | Controle 2 | 12 | Wisbordvraag | Schrijft, steekt op |
| 0:27 | Uitleg stap 3 | 13 | Zet de lus naast de recursie | Zegt welke eenvoudiger is en waarom |
| 0:30 | Controle 3 | 14 | Wisbordvraag | Schrijft, steekt op |
| 0:32 | Begeleide inoefening en controle 4 | 15 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 8 + 1 + 7 + 2 + 4 + 2 + 3 + 2 + 5 + 9 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 7 minuten, met bij elke klik een vraag aan de klas.

Loopt de les uit: eerst vervalt de animatie op slide 5 (het spel heeft hetzelfde laten zien; scheelt een minuut). Daarna kort ik stap 3 in: ik laat op slide 13 alleen de twee functies zien en zeg de regel erbij, zonder klassengesprek (scheelt een minuut); controle 3 blijft staan. Is dat niet genoeg, dan kort ik het zelfstandig werken in tot zes minuten; opdracht 3b wordt dan voor de basisroute huiswerk. Stap 1 (slide 8), stap 2 (slide 10 tot en met 12) en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.12. Python is op regel 2. Hoeveel kaders liggen er op de stapel?

```python
def kwadraat(x):
    return x * x

def plus_kwadraat(a, b):
    return a + kwadraat(b)

print(plus_kwadraat(1, 3))
```

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (2). Het kader van `plus_kwadraat` (met `a` en `b`, bladwijzer bij regel 7) en daarbovenop het kader van `kwadraat` (met `x`, bladwijzer bij regel 5).
- Wie A (1) kiest, denkt dat het onderste kader verdwijnt zodra de functie een andere aanroept.
- Wie C (3) kiest, telt het hoofdprogramma mee als kader.
- Wie D (0) kiest, denkt dat een kader pas bij `return` ontstaat.
- Vervolgvraag, mondeling: "Welk kader verdwijnt het eerst?" Het bovenste. "Wat doet `plus_kwadraat` intussen?" Wachten bij zijn bladwijzer. Dat wachten is vandaag het hele idee.
- Tweede vraag, mondeling, uit B1.3 (een eerdere unit): "Een gesorteerde lijst heeft 100 getallen. Hoeveel vergelijkingen kost binair zoeken hoogstens?" Zeven: 100, 50, 25, 12, 6, 3, 1. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. De les leunt er niet op: wie het niet meer weet, hoort het antwoord, en ik zeg erbij dat bij elke vergelijking de helft van het probleem overblijft. Dat idee, een kleinere versie van hetzelfde probleem, komt vandaag terug.

Terwijl de klas schrijft, spreek ik kort de leerlingen die bij het exit-ticket van D1.27 op vraag 3 het antwoord 350 gaven, met de tekening van slide 10 daar: één kaart, twee plekken die hem vasthouden. Dat heb ik in D1.27 beloofd. De les van vandaag leunt niet op objecten.

Valt de ophaalvraag tegen (minder dan 80% goed), dan teken ik de twee kaders op het bord en loop ik regel 7, 5 en 2 na. Zonder de stapel is recursie niet te volgen.

Waar deze les op bouwt, nagelopen in de lessen zelf:

- D1.12: bij een aanroep krijgt de functie een kader met tijdelijke vakjes, de regel van de aanroep krijgt een bladwijzer, en het kader verdwijnt als de functie klaar is. De vwo-groep heeft daar op slide 17 gezien dat een functie een functie kan aanroepen, met een stapel kaders: "wat er het laatst bij kwam, gaat er het eerst weer af". Opdracht 5d liet `aftellen(3)` zien als vooruitblik, met de zin "dat komt terug in D1.28". Opdracht 2a van vandaag pakt die functie weer op.
- D1.10 (vwo-opdracht 5): twee bladwijzers tegelijk.
- D1.11: de aanroep wordt vervangen door de waarde die terugkomt. Dat gebruik ik bij elke terugkeer: "op de plek van blokjes(2) staat nu 3".
- De animatie op slide 8 is de gedeelde `GeheugenSpoor` van D1.10 tot en met D1.12. De leerlingen kennen het beeld.
- Binair zoeken (B1.3) hebben ze in leerjaar 4 gehad (volgorde in `curriculum.md`). Ik gebruik het alleen als mondelinge ophaalvraag; de les leunt er niet op.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5, 6 | Je lost een probleem op met het antwoord op een kleinere versie van hetzelfde probleem; ergens weet iemand het antwoord zonder te vragen (zelf ontdekt) | Nog geen code, geen namen |
| 1 | 8 | Een functie mag zichzelf aanroepen: elke aanroep krijgt een eigen kader en wacht bij zijn bladwijzer | Nog geen namen voor de twee delen |
| 2 | 10, 11 | Een recursieve functie heeft een basisgeval en een recursieve stap die ernaartoe werkt; anders groeit de stapel tot Python stopt | Geen functie met twee recursieve aanroepen (verdiepingsroute, opdracht 6) |
| 3 | 13 | Een rij loop je af met een lus; recursie past bij iets wat een kleinere versie van zichzelf bevat | Geen uitwerking van geneste lijsten (verdiepingsroute, opdracht 5) |

Bewust niet in deze les: recursie met twee aanroepen per stap (Fibonacci, alleen in opdracht 6), efficiëntie van recursie (B1.7), verdeel en heers (B1.6), de grens van Python verhogen, en het bewijs dat een recursieve functie klopt (B1.8).

**Ontdekken (slide 3 tot en met 6, 8 minuten).**

1. Slide 3 en het werkblad, opdracht Ontdekken a tot en met d, in tweetallen (3 minuten). Een trap van blokjes: de eerste kolom is 1 hoog, de tweede 2, enzovoort. a: tel de blokjes in de trap van hoogte 4 (10). b: een trap van hoogte 9 heeft 45 blokjes; hoeveel heeft hoogte 10, en hoogte 11 (55 en 66)? c: hoe vond je b zo snel? d: bij welke hoogte weet je het antwoord zonder te rekenen? Ik bespreek het hoe: "Hoe wist je hoogte 10 zo snel?" Ik gebruikte hoogte 9 en telde een kolom van 10 erbij. "En als ik hoogte 9 niet had gegeven?" Dan vraag ik hoogte 8. "Waar houdt dat op?" Bij hoogte 1.
2. Slide 4, het spel (3 minuten). Vier leerlingen op een rij voor de klas, met de vellen 4, 3, 2 en 1. De regels staan op de slide. Ik vraag de leerling met 4: "Hoeveel blokjes heeft een trap van hoogte 4?" Die weet het niet zeker en vraagt de buur: "Hoeveel heeft hoogte 3?" Zo verder. De leerling met 1 zegt meteen: "1." Dan komen de antwoorden terug: "3" (1 plus mijn 2), "6", "10". De rest van de klas vult vraag e in: wie gaf als eerste een antwoord, wie als laatste, en wat deden de anderen intussen?
3. Nabespreken, nog op slide 4: de vraag ging heen, de antwoorden kwamen in omgekeerde volgorde terug. Wie wachtte, moest zijn eigen getal onthouden en weten aan wie hij moest antwoorden.
4. Slide 5 (1 minuut). Hetzelfde in beeld voor hoogte 5. Eerst voorspellen: "Wat komt er rechts te staan als ik klik?" Vier klikken heen, één voor het basisgeval, vier terug. Voor elke klik terug zegt de klas het getal.
5. Slide 6 (1 minuut). De ontdekking in één zin: los het op met een kleinere versie van hetzelfde probleem. Nu krijgt het een naam: recursie.

**Wat de klas voorspelt bij de animaties (slide 5, 8 en 11).** Op slide 5 voorspelt de klas voor elke klik wat er rechts komt te staan. Op slide 8 zegt ze voor klik 9 naar welk kader ik terugga en wat n daar is, en op slide 11 voorspelt ze wat er zonder basisgeval gebeurt. Ik zeg waarop ze moet letten: in welk kader ben ik, en weet dit kader het antwoord al? Na slide 5 verklaart een leerling waarom de antwoorden in omgekeerde volgorde terugkomen.

**Verbinding:** op slide 8 zeg ik bij elk kader welke leerling uit het spel van slide 4 dat is (van weergave naar weergave: het spel en de stapel kaders), en de animatie is dezelfde `GeheugenSpoor` als in D1.12 (waar de klas kaders leerde).

Ik zeg tot slide 6 de woorden recursie, basisgeval en functie niet. Vragen die helpen: "Wat heb je nodig om hoogte 10 te weten?", "Wie in de rij kon antwoorden zonder te vragen?".

## Voordoen (hardop denken)

Bij code loop ik elke regel na en noem ik de waarden hardop: in welk kader ik ben, wat n daar is en wat het kader teruggeeft. Zie ik leerlingen afhaken (ze kijken weg of kunnen niet zeggen in welk kader Python is), dan stop ik, stel ik de vaste vraag "In welk kader ben ik?" aan een leerling die ik met een naamstokje kies en ga ik één klik terug.

**Slide 8, 7 minuten.** De functie `blokjes(n)` en de aanroep `blokjes(3)`. Ik speel de computer, één klik per denkstap. Bij elk kader stel ik dezelfde twee vragen: "In welk kader ben ik?" en "Weet dit kader het antwoord al?"

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "def: ik onthoud de naam blokjes. Op regel 4 staat die naam ook. Dat mag: ik voer het blok nu nog niet uit. Als het zover is, ken ik de naam al." |
| 2 | 6 | "Een aanroep. Bladwijzer bij regel 6, een kader, en n is 3. Dit is de eerste leerling in de rij." |
| 3 | 2 | "Is n gelijk aan 1? Nee, n is 3. Ik sla regel 3 over." |
| 4 | 4 | "n plus blokjes(n - 1). Dat is 3 plus blokjes(2). Weet dit kader het antwoord al? Nee. Het moet het vragen. Bladwijzer bij regel 4, en een nieuw kader bovenop: n is 2. Het kader met n is 3 is niet weg. Het ligt eronder en wacht." |
| 5 | 2 | "Dezelfde functie, een ander kader. In welk kader ben ik? Dat met n is 2. Is n gelijk aan 1? Nee." |
| 6 | 4 | "2 plus blokjes(1). Weer wachten. Een derde kader: n is 1. Drie kaders, drie vakjes n, drie verschillende waarden." |
| 7 | 2 | "Is n gelijk aan 1? Ja." |
| 8 | 3 | "Dit kader hoeft niemand iets te vragen. Het geeft 1 terug. Dit is de leerling met het vel 1." |
| 9 | 4 | Eerst vragen: "Naar welk kader ga ik terug? Wat is n daar?" Dan: "Het bovenste kader verdwijnt. Ik ben terug bij de bladwijzer in het kader waar n 2 is. Op de plek van blokjes(1) staat nu 1. 2 plus 1 is 3. Dat geeft dit kader terug." |
| 10 | 4 | "Ook dat kader verdwijnt. Terug in het kader waar n 3 is. Op de plek van blokjes(2) staat 3. 3 plus 3 is 6." |
| 11 | 6 | "Het laatste kader verdwijnt. Op de plek van de aanroep staat 6. Dat print ik." |

Na klik 6 wijs ik op de stapel: "Dit zijn de leerlingen die stonden te wachten. Elk kader onthoudt zijn eigen n en zijn eigen plek." Na klik 11: "De vragen gingen omhoog op de stapel, de antwoorden kwamen van boven naar beneden terug."

**Slide 10, 2 minuten.** Dezelfde functie, nu met namen. Klik 1: regel 2 en 3 lichten op. "Hier roept de functie zichzelf niet aan. Dit is het antwoord dat je zo weet: het basisgeval." Klik 2: regel 4. "Hier roept de functie zichzelf aan, met n - 1. Dat is de recursieve stap. n - 1 ligt dichter bij 1 dan n: elke stap komt dichter bij het basisgeval."

**Slide 11, 2 minuten.** Eerst voorspellen, hardop: "Ik haal regel 2 en 3 weg. Wat gebeurt er bij blokjes(3)?" Dan klikken. Mijn zinnen: "blokjes(3) vraagt blokjes(2). Die vraagt blokjes(1). Die vraagt blokjes(0). Dan -1, dan -2. Niemand weet het antwoord. Elk kader wacht, de stapel groeit. Na ongeveer duizend kaders grijpt Python in: RecursionError. Maximum recursion depth: de grootste hoogte van de stapel." Ik benoem het verschil met een eeuwige `while`-lus: die blijft draaien, deze stopt met een melding, omdat elk wachtend kader geheugen kost.

**Slide 13, 3 minuten.** Links de recursieve `blokjes`, rechts dezelfde functie met een `for`-lus. Mijn zinnen: "Allebei geven ze voor 4 het getal 10. De lus heeft één kader en één vakje totaal. De recursieve versie heeft voor n is 1000 duizend kaders, en loopt dan tegen de grens van Python aan. Dit probleem is een rij getallen, en een rij loop je af met een lus." Dan de klik: "Wanneer dan wel recursie? Als het ding zelf een kleinere versie van zichzelf bevat. Kijk naar deze lijst: er zitten lijsten in, en daarin weer lijsten. Ik weet vooraf niet hoe diep. Een lus loopt één laag af. Een recursieve functie zegt bij elke binnenste lijst: dit is hetzelfde probleem, kleiner. Dat vraag ik aan mezelf."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken. De puzzel en de voorspellingen op slide 5, 8 en 11 zijn geen controlemomenten.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | `blokjes(4)`: hoeveel kaders liggen er op het hoogste punt? | C (4) | 1 | Terug naar slide 8, klik 4 tot en met 6; de stapel voor `blokjes(4)` samen op het bord |
| 2 | 12 | `tel(n)` met basisgeval `n == 0` en stap `tel(n + 1)`: wat gebeurt er bij `tel(3)`? | A (een RecursionError) | 2 | `tel(3)` op het bord naspelen, drie kaders ver, met de vraag "Kom ik dichter bij 0?" |
| 3 | 14 | Waar past recursie het best bij? | D (bestanden tellen in mappen met mappen erin) | 3 | Bij elk van de vier opties de vraag: "Zit er een kleinere versie van hetzelfde ding in?" |
| 4 | 15 | Werkblad 1c: wat geeft `faculteit(5)`? | 120 | 1 (en 2 in 1a) | De tabel van 1b samen afmaken op het bord, zelfstandig werken inkorten |

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 1.** De functie `faculteit(n)`: n keer alle hele getallen eronder, tot en met 1.

- 1a: basisgeval en recursieve stap aanwijzen. Ik doe het op het bord (ik doe, jullie helpen): "Waar roept de functie zichzelf niet aan? Regel 2 en 3: het basisgeval. Waar wel? Regel 4: de stap. Komt n - 1 dichter bij 1? Ja, zolang n groter is dan 1."
- 1b: de tabel voor `faculteit(4)`, in tweetallen (wij doen). Van boven naar beneden de vragen, daarna de laatste kolom van onder naar boven: de antwoorden. De eerste rij vul ik voor.
- 1c: `faculteit(5)`, alleen (jij doet). Wie 1b snapt, heeft één regel nodig: 5 keer 24. Daarna op het wisbordje het antwoord.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (1): de leerling denkt dat een functie die zichzelf aanroept zijn eigen kader opnieuw gebruikt, en dat n wordt overschreven. Dit is de belangrijkste misconceptie van de les.
- Moment 1, antwoord B (3): het aantal van slide 8 onthouden, niet nagespeeld.
- Moment 1, antwoord D (10): de uitkomst in plaats van het aantal kaders.
- Moment 2, antwoord B (3): de leerling leest wat de functie had moeten doen en ziet de plus niet.
- Moment 2, antwoord C (0): de leerling denkt dat een basisgeval altijd bereikt wordt, of dat de functie meteen het basisgeval teruggeeft.
- Moment 2, antwoord D (4): één stap nagespeeld en gestopt.
- Moment 3, antwoord A of C: de leerling denkt dat recursie hoort bij alles waar je een antwoord opbouwt. Dat zijn de recepten van D1.14, met één lus.
- Moment 3, antwoord B: de leerling ziet recursie als een ander woord voor herhalen.
- Moment 4, 15: opgeteld in plaats van vermenigvuldigd (de leerling speelt `blokjes` na). 24: `faculteit(4)`. 20: alleen de laatste stap, 5 keer 4.

## Zelfstandig werken

**Slide 16, 9 minuten.** Begin pas als moment 2 en 4 goed gingen. Anders maak ik de tabel van 1b samen af op het bord en kort ik het zelfstandig werken in; wat dan niet lukt, wordt huiswerk.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: basisroute 2a, 2b, dan 3a, 3b en 3d; verdiepingsroute 3b, 3c, 3d, dan 5a en 5b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Basisroute | Verdiepingsroute |
| --- | --- | --- | --- | --- |
| 2a, 2b | vastzetting | De volgorde van de uitvoer: printen voor of na de recursieve aanroep | in de les | overslaan |
| 2c, 2d | verdieping | Printen voor en na; waar het basisgeval zit zonder `return` | huiswerk | overslaan |
| 3a | vastzetting | Een kapotte functie: geen basisgeval | in de les | overslaan (dit is slide 11) |
| 3b, 3d | vastzetting | Het basisgeval overslaan; de regel in één zin | in de les | in de les |
| 3c | verdieping | Een stap die de verkeerde kant op gaat | huiswerk | in de les |
| 4a | synthese | `macht` recursief schrijven | huiswerk | huiswerk |
| 4b | synthese | `macht` met een lus, en vergelijken | huiswerk | overslaan |
| 4c | verdieping | De grens van de stapel opzoeken | overslaan | huiswerk |
| 5a | verdieping | Getallen optellen in lijsten in lijsten, op papier | overslaan | in de les |
| 5b | synthese | `som_alles` schrijven | overslaan | in de les; thuis afmaken |
| 5c, 5d | verdieping | Waarom een lus hier niet volstaat; de diepte van een lijst | overslaan | huiswerk |
| 6 | verdieping | Fibonacci: twee aanroepen per stap, aanroepen tellen | overslaan | huiswerk |
| 7 | verdieping | De torens van Hanoi | extra | extra |

Wat de leerling in negen minuten doet. Basisroute: opdracht 2a en 2b (4 minuten), daarna 3a, 3b en 3d (5 minuten), alles op papier. Verdiepingsroute: opdracht 3b, 3c en 3d (4 minuten, op papier), daarna 5a op papier en een begin met 5b op de computer (5 minuten). In vijf minuten krijgt bijna niemand 5b af: de computer moet nog aan en de functie is nieuw. Wat er dan staat, maken ze thuis af.

Wie bij moment 2 of 4 nog onder de balk zat, werkt de eerste minuten met mij aan opdracht 2a, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Wat is je volgende stap?", bij 3 en 5 "Hoe controleer je dat?".

Wie welke route neemt: ik wijs de basisroute aan voor wie bij moment 1 of 4 twijfelde, de rest kiest zelf.

Huiswerk basisroute: 2c, 2d, 3c, 4a en 4b, ongeveer 25 minuten, deels op de computer. Huiswerk verdiepingsroute: 5b afmaken, 4a, 4c, 5c, 5d en 6, ongeveer 45 minuten, op de computer. Wat van de eigen route in de les niet af is, komt erbij.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: bij 2b de uitvoer `3 2 1` (de leerling vergeet dat de `print` pas na de terugkeer komt), bij 3 het basisgeval wel vinden maar niet nagaan of de stap er aankomt, en bij 5b de `return` in de lus zetten. Mijn vaste vraag: "Teken de stapel. Welk kader is als eerste klaar?" Bij opdracht 2: "Welk kader print als eerste?"

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur. Op de slide staat de functie `keer(a, b)`, die a keer b uitrekent door a steeds op te tellen. In de recursieve stap ontbreekt één stuk: `return a + keer(a, ...)`.

1. Wat hoort op de puntjes? Welke regels zijn het basisgeval? (doel 2, antwoord: `b - 1`; regel 2 en 3)
2. Wat geeft `keer(4, 3)`? (doel 1, antwoord: 12)
3. Lus of recursie: wat is hier eenvoudiger, en waarom? (doel 3, antwoord: een lus, of gewoon `a * b`; het is een rij optellingen, er zit niets in wat zichzelf bevat)
4. Wat snap je nog niet?

Na de les sorteer ik de briefjes op vraag 1. Wie `b + 1` of `b` schrijft, ziet nog niet dat de stap naar het basisgeval toe moet. Die leerlingen geef ik hun briefje terug met de vraag om `keer(4, 2)` na te spelen met hun eigen antwoord, drie kaders ver. Ik beloof geen tijd in D2.1: die les is voor havo en vwo samen en gaat over iets anders.

Na de les noteer ik per antwoord het percentage. Vraag 1: `b - 1` … %, `b + 1` of `b` … %, anders … %. Vraag 2: 12 … %, 16 of 7 … %, anders … %. Vraag 3: lus … %, recursie … %. Is bij vraag 1 minder dan 80% goed, dan gebeurt dat terugkijken met de briefjes, niet in D2.1: die les is voor de hele groep.

Slide 18 is de vooruitblik: vandaag speelde je een functie na die zichzelf aanroept. Vanaf volgende les lees je code van iemand anders en voorspel je wat hij doet.

## Differentiatie havo/vwo

Deze les is alleen voor vwo. Havo slaat D1.26, D1.27 en D1.28 over en gaat na het practicum verder met D2.1. Recursie hoort voor havo niet bij de stof. De vooruitblik in D1.12 (opdracht 5d) was ook alleen voor vwo.

Binnen vwo zijn er twee routes in het zelfstandig werken:

- **Basisroute:** recursieve functies naspelen met aandacht voor de volgorde (opdracht 2, vastzetting), kapotte functies herkennen en herstellen (opdracht 3, vastzetting), en thuis één recursieve functie schrijven en vergelijken met een lus (opdracht 4a en 4b, synthese). Dat is wat doel 1 tot en met 3 vragen.
- **Verdiepingsroute:** slaat de naspeelopdracht en opdracht 3a over en werkt het geval uit waar recursie echt nodig is: getallen optellen in lijsten die lijsten bevatten, zonder te weten hoe diep (opdracht 5, verdieping en synthese). Thuis zoeken ze de grens van de stapel op (4c) en tellen ze de aanroepen van een functie die zichzelf twee keer aanroept (opdracht 6, verdieping, Fibonacci). Dat laatste is de aanloop naar efficiëntie in B1.7: `fib(30)` doet meer dan anderhalf miljoen aanroepen.
- **Sneller klaar (beide):** opdracht 7 (verdieping), de torens van Hanoi: een puzzel die met recursie in vijf regels past.
- **Meer steun nodig:** de tabel van opdracht 1b gebruiken bij elke functie: per aanroep een rij, eerst alle vragen naar beneden, dan de antwoorden naar boven. Of het spel van slide 4 naspelen met briefjes op tafel.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Recursieve functie | recursieve functie | Een functie die zichzelf aanroept | `blokjes(n)` | `plus_kwadraat`, die een andere functie aanroept |
| Basisgeval | basisgeval | De invoer waarbij de functie het antwoord meteen geeft, zonder zichzelf aan te roepen | Regel 2 en 3 van `blokjes` (`n == 1`) | De regel met `blokjes(n - 1)` |
| Recursieve stap | recursieve stap | De aanroep van zichzelf met een invoer die dichter bij het basisgeval ligt | `n + blokjes(n - 1)` | `tel(n + 1)`: dat komt niet dichter bij het basisgeval |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De functie begint opnieuw en de oude n is weg | Antwoord A bij moment 1; kan bij de terugkeer niet zeggen wat n is | Op slide 8 (klik 4) zeg ik dat het kader met n is 3 niet weg is maar eronder wacht | Slide 8, klik 4 tot en met 6: drie kaders, drie vakjes n. Het spel: elke leerling houdt zijn eigen vel vast | Hypothese |
| Recursie is een lus: na de aanroep ga je terug naar boven | Verwacht bij opdracht 2b de uitvoer `3 2 1`; vergeet wat er na de aanroep nog moet gebeuren | Op slide 8 (klik 9) vraag ik "Naar welk kader ga ik terug?" voordat ik klik | Slide 8, klik 9 en 10: na de terugkeer gaat het kader verder bij zijn bladwijzer. Opdracht 2 | Kahney (1983), What do novice programmers know about recursion? (CHI '83), over het lusmodel van recursie |
| Het basisgeval is waar de functie begint | Leest regel 2 en 3 als "de eerste stap" (opdracht 1a) | Bij het nabespreken van het spel vraag ik wie de vraag als laatste kreeg en als eerste antwoordde (werkblad e) | Het spel: de leerling met het vel 1 kreeg de vraag als laatste en antwoordde als eerste | Hypothese |
| Als er een basisgeval is, stopt het altijd | Antwoord C bij moment 2; ziet bij opdracht 3b geen probleem | Op slide 10 (klik 2) zeg ik dat n - 1 dichter bij 1 ligt dan n | Moment 2 en opdracht 3: speel na of de stap bij het basisgeval uitkomt | Hypothese |
| Een RecursionError is hetzelfde als een eeuwige lus | Zegt "het loopt vast" of "het blijft doorgaan" (slide 11) | Op slide 11 benoem ik het verschil met een eeuwige `while`-lus | Slide 11: de stapel groeit en raakt vol, Python stopt zelf met een melding | Hypothese |
| Recursie is altijd slimmer of sneller dan een lus | Kiest bij moment 3 een rij; schrijft alles recursief (opdracht 4b) | Op slide 13 zet ik de lus en de recursie naast elkaar | Slide 13: de lus heeft één kader. Opdracht 4c: `blokjes(2000)` lukt alleen met de lus | Hypothese |
| De functie moet het antwoord op de kleinere vraag zelf uitrekenen | Probeert in de stap alles uit te schrijven; vertrouwt de aanroep niet (opdracht 4a, 5b; geen controlemoment) | Het spel: elke leerling vertrouwt het antwoord van zijn buur | "Vraag het aan je buur." Je hoeft alleen te zeggen wat jij met het antwoord van je buur doet | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.28` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (de controlemomenten, doel 1 tot en met 3), briefjes voor het exit-ticket.
- Vier vellen A4 met de getallen 4, 3, 2 en 1 voor het spel (het doel is dat de klas zelf ontdekt dat je een kleinere versie van het probleem oplost; voorbereiding op doel 1).
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 4, 5b, 5d, 6 en 7. De opdracht Ontdekken en opdracht 1, 2, 3 en 5a zijn op papier.
- De foutmelding op slide 11 (`RecursionError: maximum recursion depth exceeded`) is die van Python 3.11 en nieuwer (nagelopen met Python 3.11, 3.12 en 3.13). Wat op oudere versies anders is: tot en met Python 3.10 staat er achter de melding vaak nog een stuk, zoals ` in comparison` (nagelopen met 3.10: bij `blokjes` en bij de functies van opdracht 3b en 3c, die een vergelijking bevatten); de grootste n waarbij `blokjes(n)` nog werkt (opdracht 4c) is daar 998 in plaats van 999. De eerste vijf woorden zijn in elke versie van Python 3 gelijk. Boven de melding staat in elke versie een regel als `[Previous line repeated 996 more times]`; het getal verschilt per versie en per programma. De grens zelf is standaard 1000 kaders; in een omgeving als Thonny kan hij iets lager uitvallen, omdat de omgeving zelf ook kaders gebruikt.
- Slide 8 gebruikt de gedeelde `GeheugenSpoor`, met drie kaders op de stapel. Slide 3 en 5 gebruiken het eigen onderdeel `Trap`: de trap van blokjes, met per hoogte één regel (eerst de vraag die wacht, dan het antwoord dat terugkomt). Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
