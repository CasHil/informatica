# Lesplan D1.28: Recursie: een functie die zichzelf aanroept

Hoeveel blokjes heeft een trap van hoogte 4? De eerste leerling vraagt het aan een buur, die moet een kleinere trap uitrekenen en vraagt het weer door. Pas bij hoogte 1 weet iemand het antwoord, en dan komen de getallen terug. Dat is recursie. De leerlingen spelen zo'n functie na op papier, wijzen aan waar hij stopt en bespreken wanneer een gewone lus handiger is.

| | |
| --- | --- |
| **Code** | D1.28 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal, met abstractie: een functie die zichzelf aanroept), B1 (een oplossingsrichting uitwerken tot een algoritme: een probleem oplossen met een kleinere versie van hetzelfde probleem, en die aanpak vergelijken met herhalen in een lus) |
| **Niveau** | alleen vwo; havo slaat deze les over. In het zelfstandig werken is er een basisroute en een verdiepingsroute |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.27 Objecten laten samenwerken |
| **Volgende les** | D2.1 Code lezen en de uitvoer voorspellen |
| **Voorkennis** | functies met parameters en `return`; de aanroep wordt vervangen door de waarde die terugkomt (D1.11); bij elke aanroep een kader met tijdelijke vakjes en een bladwijzer op de regel van de aanroep; een functie die een functie aanroept geeft een stapel kaders, het bovenste verdwijnt het eerst (D1.12, de vwo-instructie op slide 17 en opdracht 5, met in 5d de functie `aftellen` als vooruitblik); `if` (D1.5); `for` met `range` en een totaal opbouwen (D1.8); een lijst en een lus over een lijst (D1.13, D1.14); `type()` (D1.3, alleen in opdracht 5) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een recursieve functie met de hand **naspelen** (toepassen). Je laat het zien door de stapel kaders te tekenen en de uitkomst op te schrijven (controlemoment 1, opdracht 2d en 2e en exit-ticket vraag 2).
2. in een recursieve functie het basisgeval en de recursieve stap **aanwijzen** (begrijpen). Je laat het zien door ze aan te wijzen, de stap in te vullen en te zeggen wat er misgaat als de stap niet naar het basisgeval toe gaat (controlemoment 2, opdracht 2a tot en met 2c en exit-ticket vraag 1).
3. bij een probleem **beargumenteren** of een lus of recursie eenvoudiger is (evalueren). Je laat het zien door te kiezen en één reden op te schrijven (controlemoment 3 en exit-ticket vraag 3).

De doelen komen op slide 7, na het spel: de leerlingen vinden eerst zelf dat je een trap oplost met de trap eronder, en dat iemand het antwoord moet weten zonder te vragen.

Vaste woorden: **recursie** en een **recursieve functie** (een functie die zichzelf aanroept), het **basisgeval** (de waarde van n waarbij de functie het antwoord meteen geeft) en de **recursieve stap** (de aanroep van zichzelf met een waarde die dichter bij het basisgeval ligt). **Kader**, **bladwijzer** en **stapel** gebruik je zoals in D1.12. Het voorbeeld heet overal `blokjes(n)`: het aantal blokjes in een trap van hoogte n.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de stapel kaders | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 6 | Puzzel met de trap, spel met vier leerlingen, animatie | Opdracht 1, speelt of kijkt, voorspelt |
| 0:11 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg stap 1 en voordoen | 8 | Speelt de computer bij `blokjes(3)` | Zegt in welk kader Python is, rekent mee |
| 0:19 | Controle 1 | 9 | Wisbordvraag | Schrijft een letter op |
| 0:21 | Uitleg stap 2 | 10 en 11 | Benoemt basisgeval en stap; haalt het basisgeval weg | Wijst aan, voorspelt |
| 0:25 | Controle 2 | 12 | Wisbordvraag | Schrijft een letter op |
| 0:27 | Uitleg stap 3 | 13 | Zet de lus naast de recursie | Zegt welke eenvoudiger is en waarom |
| 0:30 | Controle 3 | 14 | Wisbordvraag | Schrijft een letter op |
| 0:32 | Begeleide inoefening | 15 | Doet 2a tot en met 2c op het bord | Opdracht 2 |
| 0:37 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Eigen route |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is 7 minuten: het voordoen op slide 8, met bij elke klik een vraag aan de klas.

> **Loopt de les uit?** Sla eerst de animatie op slide 5 over: het spel liet hetzelfde zien. Laat daarna op slide 13 alleen de twee functies zien en zeg de regel erbij, zonder klassengesprek; controle 3 blijft. Is dat niet genoeg, kort dan het zelfstandig werken in tot zes minuten; 4b wordt dan voor de basisroute huiswerk. Sla slide 8, slide 10 tot en met 12 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een ophaalvraag uit D1.12: Python is op regel 2. Hoeveel kaders liggen er op de stapel? Iedereen houdt het wisbordje tegelijk omhoog.

```python
def kwadraat(x):
    return x * x

def plus_kwadraat(a, b):
    return a + kwadraat(b)

print(plus_kwadraat(1, 3))
```

- Goed: B (2). Het kader van `plus_kwadraat` en daarbovenop dat van `kwadraat`.
- A (1): denkt dat het onderste kader verdwijnt zodra de functie een andere aanroept.
- C (3): telt het hoofdprogramma mee als kader.
- D (0): denkt dat een kader pas bij `return` ontstaat.

Vraag daarna mondeling:

1. "Welk kader verdwijnt het eerst?" Het bovenste. "Wat doet `plus_kwadraat` intussen?" Wachten bij zijn bladwijzer. Dat wachten is vandaag het hele idee.
2. Uit B1.3: "Een gesorteerde lijst heeft 100 getallen. Hoeveel vergelijkingen kost binair zoeken hoogstens?" Zeven. Zeg erbij dat bij elke vergelijking een kleinere versie van hetzelfde probleem overblijft.

Spreek terwijl de klas schrijft kort de leerlingen die bij het exit-ticket van D1.27 op vraag 3 het antwoord 350 gaven, met de tekening van slide 10 daar.

Minder dan 80% goed: teken de twee kaders op het bord en loop regel 7, 5 en 2 na. Zonder de stapel is recursie niet te volgen.

Deze les bouwt op D1.12 (kaders, bladwijzers, de stapel en `aftellen` uit opdracht 5d, die in opdracht 3a terugkomt), op D1.11 (de aanroep wordt vervangen door de waarde die terugkomt) en op de animaties met kaders uit D1.10 tot en met D1.12.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Je lost een probleem op met een kleinere versie ervan; ergens weet iemand het antwoord zonder te vragen (zelf ontdekt) | Code, namen |
| 1 | 8 | Een functie mag zichzelf aanroepen: elke aanroep krijgt een eigen kader en wacht bij zijn bladwijzer | Namen voor de twee delen |
| 2 | 10 en 11 | Een basisgeval en een stap die ernaartoe werkt; anders groeit de stapel tot Python stopt | Twee aanroepen per stap (opdracht 7) |
| 3 | 13 | Een rij loop je af met een lus; recursie past bij iets wat een kleinere versie van zichzelf bevat | Geneste lijsten uitwerken (opdracht 6) |

Niet in deze les: efficiëntie van recursie (B1.7), verdeel en heers (B1.6), de grens van Python verhogen en het bewijs dat een recursieve functie klopt (B1.8).

**Slides 3 tot 6, 8 minuten: ontdekken.** Noem de woorden recursie, basisgeval en functie nog niet.

1. Slide 3: opdracht 1a tot en met 1d in tweetallen, 3 minuten. Bespreek het hoe: "Hoe wist je hoogte 10 zo snel?" Hoogte 9 plus een kolom van 10. "En zonder hoogte 9?" Dan vraag ik hoogte 8. "Waar houdt dat op?" Bij hoogte 1.
2. Slide 4: het spel, 3 minuten. Vier leerlingen op een rij met de vellen 4, 3, 2 en 1. Vraag de leerling met 4: "Hoeveel blokjes heeft een trap van hoogte 4?" Die vraagt de buur, enzovoort. De leerling met 1 zegt meteen "1", dan komen 3, 6 en 10 terug. De klas vult 1e en 1f in.
3. Bespreek na: de vraag ging heen, de antwoorden kwamen in omgekeerde volgorde terug. Wie wachtte, moest zijn eigen getal onthouden.
4. Slide 5: hetzelfde in beeld voor hoogte 5, 1 minuut. Voor elke klik terug zegt de klas het getal.
5. Slide 6: "Los het op met een kleinere versie van hetzelfde probleem. Dat heet recursie." (1 minuut)

Helpende vragen: "Wat heb je nodig om hoogte 10 te weten?" en "Wie in de rij kon antwoorden zonder te vragen?"

**Verbinding:** op slide 8 zeg je bij elk kader welke leerling uit het spel het is; de animatie is dezelfde als in D1.12.

## Voordoen (hardop denken)

Noem bij elke regel hardop in welk kader je bent, wat n daar is en wat het kader teruggeeft. Haken leerlingen af, stel dan "In welk kader ben ik?" aan een leerling met een naamstokje en ga één klik terug.

**Slide 8, 7 minuten: `blokjes(3)`.** Vraag bij elk kader: "In welk kader ben ik?" en "Weet dit kader het antwoord al?"

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "def: ik onthoud de naam blokjes. Dat hij op regel 4 ook staat, mag: ik voer het blok nu nog niet uit." |
| 2 | 6 | "Een aanroep: bladwijzer, een kader, n is 3. Dit is de eerste leerling in de rij." |
| 3 | 2 | "Is n gelijk aan 1? Nee." |
| 4 | 4 | "3 plus blokjes(2). Dit kader weet het niet en vraagt het. Een nieuw kader bovenop: n is 2. Het kader met n is 3 ligt eronder en wacht." |
| 5 | 2 | "Dezelfde functie, een ander kader: n is 2. Is n gelijk aan 1? Nee." |
| 6 | 4 | "2 plus blokjes(1). Een derde kader: n is 1. Drie kaders, drie vakjes n." |
| 7 | 2 | "Is n gelijk aan 1? Ja." |
| 8 | 3 | "Dit kader hoeft niemand iets te vragen: het geeft 1 terug. De leerling met het vel 1." |
| 9 | 4 | Vraag eerst: "Naar welk kader ga ik terug? Wat is n daar?" Dan: "Op de plek van blokjes(1) staat nu 1. 2 plus 1 is 3." |
| 10 | 4 | "Terug in het kader waar n 3 is. 3 plus 3 is 6." |
| 11 | 6 | "Het laatste kader verdwijnt. Op de plek van de aanroep staat 6. Dat print ik." |

Zeg na klik 6: "Dit zijn de leerlingen die stonden te wachten. Elk kader onthoudt zijn eigen n." Na klik 11: "De vragen gingen omhoog op de stapel, de antwoorden kwamen van boven naar beneden terug."

**Slide 10, 2 minuten.** Klik 1, regel 2 en 3: "Hier roept de functie zichzelf niet aan. Dit is het basisgeval." Klik 2, regel 4: "Hier wel, met n - 1: de recursieve stap. Elke stap komt dichter bij het basisgeval."

**Slide 11, 2 minuten.** Vraag eerst: "Ik haal regel 2 en 3 weg. Wat gebeurt er bij blokjes(3)?" Dan klikken: "3 vraagt 2, 2 vraagt 1, dan 0, -1, -2. Niemand weet het antwoord, de stapel groeit. Na ongeveer duizend kaders stopt Python: RecursionError." Benoem het verschil met een eeuwige `while`-lus: die blijft draaien, deze stopt met een melding omdat elk wachtend kader geheugen kost.

**Slide 13, 3 minuten.** Links de recursieve `blokjes`, rechts dezelfde functie met een lus. "Allebei geven ze voor 4 het getal 10. De lus heeft één kader; de recursieve versie heeft er voor n is 1000 duizend. Een rij loop je af met een lus." Klik: "Recursie past als het ding een kleinere versie van zichzelf bevat, zoals lijsten in lijsten waarvan je niet weet hoe diep ze gaan."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | `blokjes(4)`: hoeveel kaders op het hoogste punt? | C (4) | 1 | Slide 8, klik 4 tot en met 6; de stapel voor `blokjes(4)` op het bord |
| 1b | 9 | `plus_kwadraat` roept `kwadraat` aan. Is `plus_kwadraat` een recursieve functie, ja of nee? | Nee | 1 | Zeg: recursief is een functie die zichzelf aanroept |
| 2 | 12 | `tel(n)` met stap `tel(n + 1)`: wat gebeurt er bij `tel(3)`? | A (een RecursionError) | 2 | `tel(3)` drie kaders ver naspelen: "Kom ik dichter bij 0?" |
| 2b | 12 | Is `return n + blokjes(n - 1)` het basisgeval, ja of nee? | Nee | 2 | Slide 10: het basisgeval geeft het antwoord meteen |
| 3 | 14 | Waar past recursie het best bij? | D (mappen met mappen erin) | 3 | Bij elke optie: "Zit er een kleinere versie van hetzelfde ding in?" |
| 4 | 15 | Opdracht 2e: wat geeft `faculteit(5)`? | 120 | 1 | De tabel van 2d samen afmaken, zelfstandig werken korter |

**Slide 15, 5 minuten: opdracht 2.**

1. 2a tot en met 2c samen op het bord: "Waar roept de functie zichzelf niet aan? Regel 2 en 3: het basisgeval. Waar wel? Regel 4: de stap. Komt n - 1 dichter bij 1? Ja."
2. 2d in tweetallen: de tabel voor `faculteit(4)`. Eerst de vragen van boven naar beneden, dan de antwoorden van onder naar boven. Vul de eerste rij voor.
3. 2e alleen, daarna het antwoord op het wisbordje.

Wat een fout antwoord betekent:

- Moment 1: A (1) denkt dat de functie zijn eigen kader opnieuw gebruikt en n overschrijft, de belangrijkste misconceptie van de les; B (3) onthoudt slide 8 in plaats van na te spelen; D (10) geeft de uitkomst.
- Moment 1b, ja: de leerling noemt elke functie die een functie aanroept recursief. Moment 2b, ja: de leerling haalt basisgeval en stap door elkaar.
- Moment 2: B (3) leest wat de functie had moeten doen; C (0) denkt dat een basisgeval altijd bereikt wordt; D (4) speelt één stap na en stopt.
- Moment 3: A of C denkt dat recursie hoort bij alles waar je iets opbouwt (dat zijn de recepten van D1.14); B ziet recursie als een ander woord voor herhalen.
- Moment 4: 15 telt op in plaats van te vermenigvuldigen; 24 is `faculteit(4)`; 20 is alleen 5 keer 4.

## Zelfstandig werken

**Slide 16, 9 minuten.** Begin pas als moment 2 en 4 goed gingen. De eerste twee minuten werkt iedereen alleen en zonder hulp; daarna eerst de buur, dan jij. Wijs de basisroute aan wie bij moment 1 of 4 twijfelde; de rest kiest zelf.

| Opdracht | Inhoud | Basisroute | Verdiepingsroute |
| --- | --- | --- | --- |
| 3a tot en met 3c | Printen voor of na de aanroep | in de les (4 min) | overslaan |
| 3d en 3e | Printen voor en na; basisgeval zonder `return` | huiswerk | overslaan |
| 4a | Geen basisgeval | in de les | overslaan (dat is slide 11) |
| 4b en 4d | Over het basisgeval heen springen; de regel in één zin | in de les (samen met 4a 5 min) | in de les |
| 4c | Een stap de verkeerde kant op | huiswerk | in de les (4b tot en met 4d: 4 min) |
| 5a | `macht` recursief | huiswerk | huiswerk |
| 5b tot en met 5d | `macht` met een lus, en vergelijken | huiswerk | overslaan |
| 5e tot en met 5g | De grens van de stapel opzoeken | overslaan | huiswerk |
| 6a tot en met 6c | Lijsten in lijsten optellen | overslaan | in de les (5 min), 6c thuis af |
| 6d tot en met 6f | Waarom een lus niet volstaat; de diepte | overslaan | huiswerk |
| 7 | Fibonacci: aanroepen tellen | extra | huiswerk |

Huiswerk: basisroute ongeveer 25 minuten, verdiepingsroute ongeveer 45 minuten, deels op de computer. Wat van de eigen route in de les niet af is, komt erbij.

Wie bij moment 2 of 4 twijfelde, werkt de eerste minuten met jou aan opdracht 3a. Vraag bij opdracht 3 "Welk kader print als eerste?", bij opdracht 4 en 6 "Hoe controleer je dat?", en steeds: "Teken de stapel. Welk kader is als eerste klaar?"

Wat je vaak ziet:

- Bij 3b de uitvoer `3 2 1`: de leerling vergeet dat de `print` pas na de terugkeer komt.
- Bij opdracht 4 het basisgeval wel vinden, maar niet nagaan of de stap er aankomt.
- Bij 6c de `return` in de lus.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur. Op de slide staat `keer(a, b)`, die a keer b uitrekent door a steeds op te tellen; in de stap ontbreekt één stuk: `return a + keer(a, ...)`.

1. Wat hoort op de puntjes? Welke regels zijn het basisgeval? (doel 2: `b - 1`; regel 2 en 3)
2. Wat geeft `keer(4, 3)`? (doel 1: 12)
3. Lus of recursie: wat is hier eenvoudiger, en waarom? (doel 3: een lus, of gewoon `a * b`; het is een rij optellingen)
4. Wat snap je nog niet?

Sorteer de briefjes na de les op vraag 1. Wie `b + 1` of `b` schrijft, ziet nog niet dat de stap naar het basisgeval toe moet. Geef die leerlingen hun briefje terug met de vraag `keer(4, 2)` na te spelen, drie kaders ver; D2.1 is voor havo en vwo samen en gaat over iets anders.

**Slide 18.** De vooruitblik: "Vandaag speelde je een functie na die zichzelf aanroept. Vanaf volgende les lees je code van iemand anders en voorspel je wat hij doet."

## Differentiatie havo/vwo

Deze les is alleen voor vwo. Havo slaat D1.26, D1.27 en D1.28 over en gaat na het practicum verder met D2.1. Recursie hoort voor havo niet bij de stof. De vooruitblik in D1.12 (opdracht 5d) was ook alleen voor vwo.

- **Basisroute:** recursieve functies naspelen met aandacht voor de volgorde (opdracht 3), kapotte functies herstellen (opdracht 4) en thuis één recursieve functie schrijven en vergelijken met een lus (5a tot en met 5d). Dat is wat doel 1 tot en met 3 vragen.
- **Verdiepingsroute:** slaat opdracht 3 en 4a over en werkt het geval uit waar recursie echt nodig is: lijsten in lijsten (opdracht 6). Thuis zoeken ze de grens van de stapel op (5e tot en met 5g) en tellen ze de aanroepen van Fibonacci (opdracht 7), de aanloop naar efficiëntie in B1.7.
- **Sneller klaar:** opdracht 7.
- **Meer steun nodig:** de leerling gebruikt bij elke functie de tabel van opdracht 2d: per aanroep een rij, eerst de vragen naar beneden, dan de antwoorden naar boven. Of hij speelt het spel na met briefjes op tafel.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Recursieve functie | recursieve functie | Een functie die zichzelf aanroept | `blokjes(n)` | `plus_kwadraat`, die een andere functie aanroept |
| Basisgeval | basisgeval | De waarde van n waarbij de functie het antwoord meteen geeft | Regel 2 en 3 van `blokjes` | De regel met `blokjes(n - 1)` |
| Recursieve stap | recursieve stap | De aanroep van zichzelf, dichter bij het basisgeval | `n + blokjes(n - 1)` | `tel(n + 1)` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De functie begint opnieuw en de oude n is weg (één n voor alle aanroepen) | Moment 1, A | Slide 8, klik 4: het kader met n is 3 wacht eronder | Slide 8, klik 4 tot en met 6; in het spel houdt elke leerling zijn eigen vel vast | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 61; [Haberman en Averbuch (2002)](https://doi.org/10.1145/544414.544441), inleiding (Kahney: ‘copies model’ van experts tegenover ‘loop model’ van beginners) |
| Recursie is een lus: na de aanroep ga je terug naar boven | `3 2 1` bij opdracht 3b | Slide 8, klik 9: "Naar welk kader ga ik terug?" | Slide 8, klik 9 en 10; opdracht 3 | [Hamouda e.a. (2017)](https://doi.org/10.1080/08993408.2017.1414728), §4.2.1, nr. 1 en 2 (backward flow) en §4.1 (confusion with loop structure); [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 61 |
| Met een basisgeval stopt het altijd | Moment 2, C; ziet bij 4b geen probleem | Slide 10, klik 2: n - 1 ligt dichter bij 1 | Speel na of de stap bij het basisgeval uitkomt | [Hamouda e.a. (2017)](https://doi.org/10.1080/08993408.2017.1414728), §4.2.2, nr. 3 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Vier vellen A4 met de getallen 4, 3, 2 en 1 voor het spel.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 5, 6c tot en met 6f en 7d tot en met 7f. Opdracht 1 tot en met 4, 6a, 6b en 7a tot en met 7c zijn op papier.
- Slide 3, 5 en 8 zijn animaties. Je kunt erin terugklikken of naar een slide springen: het beeld blijft hetzelfde.
- De melding op slide 11 (`RecursionError: maximum recursion depth exceeded`) is die van Python 3.11 en nieuwer (nagelopen met 3.11 tot en met 3.13 en met 3.15). Tot en met 3.10 staat er soms nog iets achter, zoals ` in comparison`, en is de grootste n bij opdracht 5f 998 in plaats van 999. In Thonny kan de grens iets lager uitvallen.
