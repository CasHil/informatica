# Lesplan J1.4: Recursie in plaats van lussen

| | |
| --- | --- |
| **Code** | J1.4 |
| **Domein** | J Programmeerparadigma's (keuzethema), subdomein J1 Alternatief paradigma |
| **Eindtermen** | J1 (van minstens één extra paradigma de kenmerken beschrijven en er programma's in ontwikkelen: in het functionele paradigma herhaal je met een functie die zichzelf aanroept in plaats van met een lus die een vakje verandert) |
| **Niveau** | havo en vwo, met een basisroute en een verdiepingsroute bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | J1.3 Functies als waarde: map, filter, reduce |
| **Volgende les** | J1.5 Objectgeoriënteerd: gegevens en gedrag samen |
| **Voorkennis** | `for` over een lijst met een totaal dat steeds groeit (D1.8, D1.14); lijsten, index en `len` (D1.13); functies met parameter en `return`, en het kader met tijdelijke vakjes dat bij een aanroep ontstaat en verdwijnt (D1.10, D1.11, D1.12); een functie zonder bijwerkingen verandert niets buiten zichzelf (J1.2); toestand, het woord paradigma (J1.1); `reduce` met een stand (J1.3) |

**Aansluiting op de buurlessen.** Gebruik paradigma, imperatief, declaratief en toestand (J1.1), zuivere functie en bijwerking (J1.2) en uit J1.3 dat `reduce` met een stand van een rij één waarde maakt. `map`, `filter`, `reduce` en `lambda` komen hier niet voor.

Vwo kent recursie met getallen uit D1.28; voor havo is recursie nieuw. Havo kent uit D1.12 het kader van één aanroep, maar nog geen stapel kaders; dat komt in stap 2. `lijst[1:]` is voor iedereen nieuw en komt in stap 1.

Woorden in deze les: **recursie** en **recursieve functie** (een functie die zichzelf aanroept), **basisgeval** (de invoer waarbij de functie het antwoord meteen weet, hier de lege lijst), **stap** (de aanroep van zichzelf met de **rest** van de lijst, `lijst[1:]`), en **kader** en **bladwijzer** zoals in D1.12.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een recursieve functie op een lijst met de hand **naspelen** (toepassen). Je laat het zien door de kaders te tekenen en de uitkomst op te schrijven.
2. in een recursieve functie het basisgeval en de stap **invullen**, en de fout **benoemen** als het basisgeval ontbreekt of de lijst niet kleiner wordt (toepassen). Je laat het zien door de ontbrekende stukken in te vullen en bij een kapotte functie de foutmelding te noemen.
3. een lus met een totaal en de recursieve versie **vergelijken** (analyseren). Je laat het zien door te zeggen welk vakje in de lus verandert, wat de recursie daarvoor in de plaats doet en welk deel van de lus het basisgeval wordt.

De doelen komen op slide 6, nadat de klas in het spel heeft ontdekt dat je een rij kunt optellen zonder iets door te krassen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de lus met een totaal | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 5 | Vier leerlingen spelen de rij, daarna de animatie | Bedenkt in tweetallen wat iedereen zegt |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: de rest | 7 | `lijst[0]` en `lijst[1:]` | Voorspelt en kijkt |
| 0:16 | Voordoen | 8 en 9 | Speelt de computer bij `som([3, 1])`, wisbordvraag | Zegt in welk kader Python is |
| 0:24 | Uitleg: basisgeval en stap | 10 tot 13 | Benoemt de twee delen, twee kapotte versies, wisbordvraag | Voorspelt de foutmelding |
| 0:29 | Uitleg: lus en recursie | 14 en 15 | Zet de lus naast de recursie, wisbordvraag | Zegt wat waar terugkomt |
| 0:34 | Begeleide inoefening | 16 | Werkblad 1a voor, 1b samen, 1c alleen | Werkblad opdracht 1 |
| 0:39 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route, op papier |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 6 minuten, waarin de klas bij elk kader zegt waar Python is.

> **Loopt de les uit?** Laat eerst de animatie op slide 4 weg; het spel liet hetzelfde zien. Laat daarna de foutmeldingen op slide 11 en 12 meteen zien in plaats van ze te laten voorspellen. Kort zo nodig het zelfstandig werken in tot vijf minuten. Sla slide 8, de wisbordvragen en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Ophaalvraag uit D1.8 en D1.14: welke waarden krijgt `totaal` na elkaar in deze lus? Iedereen houdt het wisbordje tegelijk omhoog.

```python
totaal = 0
for getal in [3, 1, 4]:
    totaal = totaal + getal
```

- Goed: C (0, 3, 4, 8).
- A (3, 1, 4): kijkt naar de lijst in plaats van naar `totaal`.
- B (0, 8): ziet alleen begin en eind.
- D (3, 4, 8): vergeet de beginwaarde.

Vraag daarna: "Hoe vaak veranderde de inhoud van dat ene vakje?" Dat veranderen is de toestand uit J1.1, en daar draait de les om. Vraag ook: "Je legt borden op een stapel. Welk bord pak je als eerste weer weg?" Het laatste; dat heb je straks nodig bij de stapel kaders.

Valt de ophaalvraag tegen, speel de lus dan op het bord na met een vakje `totaal` dat je steeds doorkrast. Dat doorkrassen is meteen de aanloop naar het spel.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Je kunt een rij optellen zonder dat iets verandert: elk geeft zijn getal plus het antwoord van de buur (zelf ontdekt) | Nog geen code of namen |
| 1 | 7 | `lijst[0]` is het eerste, `lijst[1:]` de rest, als nieuwe lijst | Andere vormen van `[a:b]` |
| 2 | 8 en 9 | Een functie mag zichzelf aanroepen; elke aanroep krijgt een eigen kader en wacht bij zijn bladwijzer | Nog geen namen voor de twee delen |
| 3 | 10 tot 13 | Basisgeval en stap; zonder basisgeval een `IndexError`, zonder kleinere lijst een `RecursionError` | Recursie met twee aanroepen per stap |
| 4 | 14 en 15 | De beginwaarde van de lus wordt het basisgeval; in de recursie verandert niets | De versie met een extra parameter (opdracht 6) |

**Slide 3, 4 minuten.** Vier leerlingen staan voor de klas met de kaartjes 3, 1, 4 en 2, met een lege stoel ernaast. Loop eerst langs de rij met een totaal op het bord en kras het steeds door: 0, 3, 4, 8, 10.

Dan de nieuwe regel: niets doorkrassen, geen tussentotaal, en iedereen mag alleen zijn buur rechts iets vragen. Vraag de eerste leerling: "Wat is de som van de hele rij?" Tweetallen bedenken wat iedereen zegt (werkblad Ontdekken a en b); daarna spreken de vier leerlingen het uit. Komt niemand op het idee, vraag dan: "Wat kan Sam zelf weten? Wat moet hij aan Noor vragen?"

**Slide 4, 3 minuten.** Dezelfde rij in beeld. Laat de klas per klik het getal zeggen en vraag wie als eerste het antwoord weet: de lege stoel. Vraag bij klik 5: "Waarom zegt de lege stoel niet 1?"

**Slide 5, 1 minuut.** De ontdekking in één zin, en de naam: recursie. Zeg tot hier de woorden recursie en basisgeval niet. Vraag vwo-leerlingen die dit uit D1.28 kennen om niets te verklappen.

**Slide 7, 3 minuten.** Laat bij elke rij eerst schrijven, dan klikken. "`lijst[0]` is het eerste getal, 3. `lijst[1:]` is alles vanaf index 1: een nieuwe lijst, `[1, 4]`. En `[4][1:]` is de lege lijst: dat is de lege stoel."

**Slides 10 tot 12, 3 minuten.** Slide 10 benoemt de twee delen: regel 2 en 3 zijn het basisgeval, regel 4 de stap met een kortere lijst. Laat op slide 11 en 12 eerst voorspellen. Zonder basisgeval komt `som([])` bij `lijst[0]` van een lege lijst: `IndexError`. Zonder `[1:]` wordt de lijst nooit kleiner en grijpt Python na ongeveer duizend kaders in: `RecursionError`.

**Slide 14, 3 minuten.** Links de lus, rechts de recursie. Klik 1: "`totaal = 0` is de som van niemand: het basisgeval." Klik 2: "De lus telt elk getal erbij; de recursie telt het eerste erbij en geeft de rest door." Klik 3: "Links verandert `totaal` vier keer, rechts verandert niets." Zeg er eerlijk bij dat de lus in Python korter en sneller is; de winst van recursie is hier dat niets verandert.

## Voordoen (hardop denken)

**Slide 8, 6 minuten.** Speel de computer bij `som([3, 1])`, één klik per denkstap. Stel bij elk kader twee vragen: "In welk kader ben ik?" en "Weet dit kader het antwoord al?"

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "def: ik onthoud de naam som. Dat regel 4 die naam gebruikt, mag: ik voer het blok nog niet uit." |
| 2 | 6 | "Een aanroep: bladwijzer bij regel 6, een kader, `lijst` is [3, 1]. Dit is Sam." |
| 3 | 2 | "Is `lijst` leeg? Nee. Regel 3 sla ik over." |
| 4 | 4 | "3 plus som van de rest, [1]. Weet dit kader het antwoord? Nee. Bladwijzer bij regel 4 en een nieuw kader bovenop. Het kader met [3, 1] wacht eronder." |
| 5 | 2 | "Dezelfde functie, een ander kader: `lijst` is [1]. Leeg? Nee." |
| 6 | 4 | "1 plus som van de rest. Een derde kader: `lijst` is []. Drie kaders, drie vakjes `lijst`, drie waarden." |
| 7 | 2 | "Is `lijst` leeg? Ja." |
| 8 | 3 | "Dit kader hoeft niemand iets te vragen: het geeft 0 terug. Dit is de lege stoel." |
| 9 | 4 | "Naar welk kader ga ik terug? Het bovenste kader verdwijnt. Op de plek van som([]) staat 0. 1 plus 0 is 1." |
| 10 | 4 | "Terug in het kader met [3, 1]. Op de plek van som([1]) staat 1. 3 plus 1 is 4." |
| 11 | 6 | "Het laatste kader verdwijnt. Op de plek van de aanroep staat 4. Dat print ik." |

Zeg na klik 6: "Dit zijn de leerlingen die stonden te wachten." Zeg na klik 11: "De vragen gingen de stapel op, de antwoorden kwamen terug. Veranderde er een vakje? Nee." Kan de klas niet zeggen in welk kader je bent, zet de klik dan terug en laat een leerling het kader aanwijzen.

## Begeleide inoefening en controle van begrip

**Slide 16, 5 minuten.** Werkblad opdracht 1, `aantal(lijst)`.

- Ik doe 1a: "Hoeveel elementen heeft een lege lijst? Nul." Schrijf `return 0` op de puntjes.
- Wij doen 1b in tweetallen: het eerste element telt 1 mee, de rest vraag je door: `1 + aantal(lijst[1:])`.
- Jij doet 1c: de tabel voor `aantal([7, 7, 7])`, daarna het antwoord op het wisbordje.

Iedereen antwoordt tegelijk. Wacht drie seconden en kies de beurt met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | `som([5, 2])`: hoeveel kaders liggen er tegelijk op de stapel? | B (3) | 1 | Slide 8, klik 4 tot en met 6 nog eens; teken de kaders van `som([5, 2])` samen op het bord |
| 2 | 13 | `product([2, 3])` met basisgeval, maar met stap `product(lijst[0:])`: wat gebeurt er? | A (`RecursionError`) | 2 | Slide 12 nog eens, met de vraag "Wordt de lijst kleiner?" |
| 3 | 15 | De lus voor een product begint met `totaal = 1`. Welk basisgeval hoort erbij? | D (`return 1`) | 3 | Klik 1 van slide 14 nog eens, met `product` naast `som` |
| 4 | 16 | Werkblad 1c: wat geeft `aantal([7, 7, 7])`? | 3 | 1 en 2 | Maak de tabel van 1c samen af en kort het zelfstandig werken in |

- Moment 1, A (2): vergeet dat de lege lijst een eigen kader heeft; dit is de belangrijkste misvatting. C (4): telt het hoofdprogramma mee. D (7): geeft de uitkomst.
- Moment 2, B: verwart een ontbrekend basisgeval met een lijst die niet kleiner wordt. C: ziet de `[0:]` niet. D: denkt dat het basisgeval altijd komt.
- Moment 3, A: kopieert het basisgeval van `som`, dus elk product wordt 0. B: kijkt in een lege lijst. C: met `None` kun je niet rekenen.
- Moment 4, 1: telt alleen het eerste kader. 4: telt de lege lijst als element. 7: telt de waarden op.

## Zelfstandig werken

**Slide 17, 7 minuten.** Begin pas als moment 3 en 4 goed gingen. Zeg de zes punten:

1. Wat: basisroute opdracht 2a, 3a en 3b; verdiepingsroute opdracht 2b, 3c en 3d.
2. Hoe: alleen, op papier; de eerste twee minuten zonder hulp.
3. Hoe lang: zeven minuten, met de timer.
4. Hulp: eerst je buur, dan jij.
5. Het werk: jij kijkt mee. Opdracht 4 en verder is huiswerk.
6. Klaar: opdracht 7.

Wijs de basisroute aan wie twijfelde bij moment 1 of 4; de rest kiest zelf.

| Opdracht | Soort | Inhoud | Basisroute | Verdiepingsroute |
| --- | --- | --- | --- | --- |
| 2a | vastzetting | `som([2, 5, 1])` naspelen met kaders | in de les | niet |
| 2b | vastzetting | `product([2, 3, 4])` naspelen | huiswerk | in de les |
| 3a, 3b | vastzetting | Geen basisgeval; een lijst die niet kleiner wordt | in de les | niet |
| 3c | verdieping | Basisgeval met de verkeerde waarde | huiswerk | in de les |
| 3d | verdieping | Basisgeval op één element | niet | in de les |
| 4a | synthese | `product` zelf schrijven (computer) | huiswerk | huiswerk |
| 4b | synthese | `kwadrateer`: een lijst teruggeven zonder `append` | extra | huiswerk |
| 5 | synthese | `omkeren` van een tekst | extra | huiswerk |
| 6 | verdieping | De uitkomst als parameter meegeven | niet | huiswerk |
| 7 | synthese | `maximum` zonder `max` over de hele lijst | extra | extra |

Huiswerk: basisroute ongeveer 25 minuten, verdiepingsroute ongeveer 40 minuten, op de computer. Wat je vaak ziet: de tabel van onder naar boven invullen, bij 3b niet zien dat `[1:]` ontbreekt, bij 3c de uitkomst niet narekenen. Vraag dan: "Teken de kaders. Welk kader is als eerste klaar?"

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Op de slide staat `dubbel_som(lijst)`: de som van alle getallen, elk keer twee, met puntjes op de plek van het basisgeval. Vier vragen op een briefje, met naam, inleveren bij de deur:

1. Wat hoort op de puntjes? (doel 2; goed: `0`)
2. Wat geeft `dubbel_som([4, 1])`? (doel 1; goed: 10)
3. Een lus voor `dubbel_som` heeft een vakje dat steeds verandert. Welk, en wat verandert er in de recursieve versie? (doel 3; goed: `totaal`; in de recursie niets)
4. Wat snap je nog niet?

Is minder dan 80% goed bij vraag 1 of 2, begin de volgende les dan met één recursieve functie om op het bord na te spelen, twee kaders ver. Geef wie iets anders dan 0 schreef het briefje terug met de vraag `dubbel_som([])` hardop te beantwoorden.

**Slide 19, 1 minuut.** Vooruitblik: vandaag zat de herhaling in een functie die zichzelf aanroept. Volgende les komt een ander paradigma.

## Differentiatie havo/vwo

- **Basisroute (havo en wie meer steun nodig heeft):** naspelen (2a), kapotte functies herkennen (3a en 3b), en thuis `product` schrijven (4a) en een verkeerd basisgeval opsporen (3c).
- **Verdiepingsroute (vwo en wie snel is):** een basisgeval dat net niet klopt (3c en 3d), een functie die een lijst teruggeeft (4b), een tekst omkeren (5) en de uitkomst als parameter (6). In opdracht 6 wordt het vakje `totaal` van de lus een parameter.
- **Vwo en D1.28:** nieuw is hier de lijst met `lijst[1:]`, het basisgeval bij de lege lijst en het idee dat niets verandert.
- **Extra (beide):** opdracht 7, `maximum`.
- **Meer steun:** gebruik bij elke functie de tabel van opdracht 1c, of speel het spel van slide 3 na met kaartjes op tafel.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Basisgeval | basisgeval | Het antwoord dat de functie meteen weet, zonder zichzelf aan te roepen | `return 0` bij de lege lijst | `return lijst[0]` bij de lege lijst |
| Stap | stap | De aanroep van zichzelf met een kleinere invoer | `lijst[0] + som(lijst[1:])` | `som(lijst)` |
| Kader | kader | De tijdelijke vakjes van één aanroep, met een eigen `lijst` | Het kader waarin `lijst` `[1]` is | Het hoofdprogramma |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De functie begint opnieuw en de oude lijst is weg | Moment 1, A; weet bij de terugkeer niet wat `lijst` daar is | Het spel: iedereen houdt zijn eigen kaartje vast | Slide 8, klik 4 tot en met 6: drie kaders, drie vakjes `lijst` | Hypothese |
| De lege lijst heeft geen kader | Moment 1, A; basisgeval ontbreekt in opdracht 1 | De lege stoel op slide 4, klik 5 | Zonder die stoel weet niemand het antwoord | Hypothese |
| Na de aanroep ga je terug naar boven, zoals bij een lus | Verwacht dat het antwoord al bij de eerste aanroep klaar is | Slide 8: "In welk kader ben ik?" | Slide 8, klik 9 en 10: het kader gaat verder bij zijn bladwijzer | Götschi, Sanders en Galpin (2003), "Mental models of recursion", SIGCSE |
| Het basisgeval is altijd 0 | Moment 3, A; `product` geeft altijd 0 | Slide 14, klik 1: het basisgeval is de beginwaarde van de lus | Opdracht 3c | Hypothese |
| Een `RecursionError` is een eeuwige lus | "Het loopt vast" | Slide 12 eerst laten voorspellen | De stapel raakt vol en Python stopt zelf met een melding | Hypothese |
| Zonder basisgeval krijg je ook een `RecursionError` | Moment 2, B | Slide 11 en 12 na elkaar laten voorspellen | Slide 11: de lijst wordt wel leeg, en dan ontbreekt het eerste getal | Hypothese |
| Recursie is sneller of slimmer dan een lus | "Recursie is beter" | Slide 14: de lus is in Python korter en sneller | Opdracht 6c: ook met een parameter loopt 2000 getallen tegen de grens | Hypothese |
| `lijst[1:]` maakt de oude lijst korter | Verwacht dat de oude lijst verandert | Slide 7: eerst de oude lijst laten voorspellen | `lijst[1:]` geeft een nieuwe lijst; de oude blijft zoals hij was | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- J1.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Vier kaartjes met 3, 1, 4 en 2, een stoel en bordruimte voor het spel op slide 3.
- Computers met Python, bijvoorbeeld met Thonny, voor opdracht 4 tot en met 7. Ontdekken en opdracht 1 tot en met 3 zijn op papier.
- De foutmeldingen op slide 11 en 12 zijn die van Python 3.11 en nieuwer. Tot en met 3.10 staat er achter `RecursionError` soms nog iets als ` in comparison`. De grens is standaard 1000 kaders; in Thonny kan hij iets lager zijn.
- Slide 4 (`RijSom`), slide 8 (`GeheugenSpoor`) en slide 14 (`Vertaal`) hangen alleen aan het kliknummer: vooruit, terug en springen geven hetzelfde beeld.
