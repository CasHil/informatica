# Lesplan J1.3: Functies als waarde, map, filter en reduce

| | |
| --- | --- |
| **Code** | J1.3 |
| **Domein** | J Programmeerparadigma's, subdomein J1 Alternatief paradigma |
| **Eindtermen** | J1 (van het functionele paradigma de kenmerken beschrijven en er programma's in ontwikkelen: functies als waarde, map, filter en reduce) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | J1.2 Functioneel: functies zonder bijwerkingen |
| **Volgende les** | J1.4 Recursie in plaats van lussen |
| **Voorkennis** | functies met parameters en `return` (D1.11); een nieuwe lijst opbouwen met een lus en `append`, `for` over een lijst (D1.13, D1.14); zuivere functies en bijwerkingen (J1.2); hoe en wat, imperatief en declaratief (J1.1) |

**Aansluiting op de buurlessen.** Gebruik bijwerking en zuivere functie uit J1.2. Leg niet uit waarom `map` en `filter` pas een lijst laten zien met `list()` eromheen: dat is luie evaluatie en hoort bij J1.9 (vwo). Hier is `list(...)` een vast patroon. `lambda` staat alleen in opdracht 4 (vwo); latere lessen gaan er niet van uit dat iedereen het kent.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. het verschil **uitleggen** tussen een functie doorgeven (`dubbel`, zonder haakjes) en zijn uitkomst (`dubbel(5)`), en waarom dat kan: een functie is ook een waarde (begrijpen). Je laat het zien in één zin.
2. de uitkomst van `map`, `filter` en `reduce` **voorspellen** voor een korte lijst (toepassen). Je laat het zien door de uitkomst op te schrijven.
3. een opdracht over een lijst **oplossen** met één regel `map` of `filter` (toepassen). Je laat het zien door die regel te schrijven.

De doelen komen op slide 7, nadat de klas zelf heeft gevonden dat je de rekenstap kunt meegeven.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `kwadrateer` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 6 | Twee bijna gelijke functies, één functie voor alle drie | Telt de regels die verschillen, schrijft een eigen versie |
| 0:12 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: functie als waarde | 8 en 9 | Met en zonder haakjes, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:17 | Voordoen: map en filter | 10 tot 12 | De lopende band, drie regels voorspellen | Zegt mee wat de band doet |
| 0:27 | Voordoen: reduce | 13 en 14 | Reduce met een stand, wisbordvraag | Zegt mee wat de stand wordt |
| 0:32 | Begeleide inoefening | 15 | Eén regel samen, dan alleen | Schrijft één regel |
| 0:36 | Zelfstandig werken | 16 | Loopt rond | Werkblad, eigen route |
| 0:45 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen van map en filter op slide 10 en 11: 7 minuten, met bij elk element een voorspelling.

> **Loopt de les uit?** Sla slide 11 (filter) over en behandel filter alleen met het rijtje op slide 12. Opdracht 2c wordt dan ook voor vwo huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit J1.2: wat geeft `kwadrateer([1, 2, 3])`? De functie maakt met een lus een nieuwe lijst. Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (`[1, 4, 9]`).
- A (`[1, 2, 3]`): denkt dat er niets verandert; vraag wat `getal * getal` doet.
- C (14): telt de kwadraten op.
- D (`None`): mist de `return`.

Vraag daarna: "Verandert deze functie de lijst van de aanroeper?" Nee, hij is zuiver. Tweede vraag, mondeling (D1.14): "Met welke waarde begin je een totaal, en wat gebeurt er als je met 1 begint?" Met 0; anders is het totaal 1 te groot. Dat heb je straks nodig bij de beginwaarde van `reduce`.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Twee lussen verschillen in één rekenstap, en die kun je meegeven (zelf ontdekt) | Nog geen `map` |
| 1 | 8 | Een functie is een waarde: zonder haakjes geef je hem zelf door | Geen `lambda` |
| 2 | 10 en 11 | `map` zet elk element om, `filter` houdt over wat True geeft | Geen luie evaluatie: `list()` is een vast patroon |
| 3 | 13 | `reduce`: een stand die bij elk element verandert | Geen `reduce` zonder beginwaarde |

**Slide 3, 3 minuten.** `verdubbel` en `kwadrateer` zijn bijna gelijk. Iedereen schrijft op hoeveel van de vier regels in de functie verschillen, zonder de naam mee te tellen. Goed: één, de regel met `append`.

**Slide 4, 3 minuten.** Er komt een derde functie bij, `plus_een`. Tweetallen schrijven op papier één functie `pas_toe` die alle drie kan: wat moet je extra meegeven? Wie "keer 2" zegt, vraag je: "En voor kwadrateren?" Laat wie "de rekenstap" of "een functie" zegt het uitleggen.

**Slide 5, 2 minuten.** Laat `pas_toe(lijst, bewerking)` zien: `bewerking(getal)` vervangt de regel die verschilde.

**Slide 6, 1 minuut.** Een leerling zegt in eigen woorden: "Een functie kun je doorgeven, net als een getal." Zeg tot hier de woorden map, filter en hogere-ordefunctie niet.

**Slide 8, 3 minuten.** Een functie in een vakje: zonder haakjes is het de functie, met haakjes de uitkomst. Laat per rij eerst voorspellen.

## Voordoen (hardop denken)

**Slide 10, 4 minuten.** Map: de band met `[3, 5, 2, 7]` en de functie `dubbel`, één klik per element.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "3 gaat door `dubbel`: `dubbel(3)` is 6. Die 6 komt onderaan." |
| 2 | "5 gaat door `dubbel`: 10." |
| 3 | "2 wordt 4." |
| 4 | "7 wordt 14. Elk element gaat door dezelfde functie. Er komen er evenveel uit als erin gingen, in dezelfde volgorde." |

Zeg daarna: "Dit is jullie `pas_toe`. Python heeft het al: `map`." Laat `list(map(dubbel, punten))` zien en zeg: "`list` maakt er een gewone lijst van; dat schrijven we er steeds omheen."

**Slide 11, 3 minuten.** Filter: de band met `[4, 7, 10, 3, 6]` en de functie `even`. Laat bij elk element voorspellen of het erdoor komt.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "4: `even(4)` is True. Mag erdoor." |
| 2 | "7: False. Valt af." |
| 3 | "10: True, door." |
| 4 | "3: False, af." |
| 5 | "6: True. Er komen er drie uit: 4, 10 en 6. Minder dan erin gingen, in dezelfde volgorde." |

**Slide 13, 4 minuten.** Reduce: de band met `[3, 5, 2, 4]`, de functie `plus` en beginwaarde 0.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "De stand begint op 0. `plus(0, 3)` is 3: de nieuwe stand." |
| 2 | "`plus(3, 5)` is 8." |
| 3 | "`plus(8, 2)` is 10." |
| 4 | "`plus(10, 4)` is 14. Er blijft één waarde over: de stand." |

Laat de klas daarna zeggen wat er gebeurt met `maal` en beginwaarde 1. Kan de klas niet zeggen wat er onderaan komt, zet de klik dan terug en laat een leerling het element zelf door de functie halen.

## Begeleide inoefening en controle van begrip

**Slide 15, 4 minuten.** Ik doe: `list(map(len, namen))` met `namen = ["Sam", "Noor", "Yara"]` geeft `[3, 4, 4]`; ook `len` kun je doorgeven. Wij doen: moment 4, de regel samen opbouwen. Help met een vraag, niet met het antwoord: "Wat weet je nu al?" Jij doet: werkblad opdracht 1.

Iedereen antwoordt tegelijk. Wacht drie seconden en kies de beurt met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Welke aanroep geeft `dubbel` zelf door? | C (`pas_toe(l, dubbel)`) | 1 | Slide 8 nog eens: haakjes betekent uitvoeren |
| 2 | 12 | Drie regels voorspellen | `[2, 4]`, `[2, 4]`, `[False]` | 2 | Terug naar slide 10 en 11: wat gaat erin, wat komt eruit? |
| 3 | 14 | Wat geeft `reduce(maal, [1, 2, 3, 4], 1)`? | D (24) | 2 | Schrijf op het bord stand voor stand uit, zoals op slide 13 |
| 3b | 14 | Komt er bij `reduce(plus, [3, 5], 0)` een lijst uit? (ja of nee) | Nee, één waarde (8) | 2 | Schrijf de stand voor stand op het bord, zoals op slide 13 |
| 4 | 15 | Eén regel: alle voldoendes uit `cijfers` | `list(filter(voldoende, cijfers))` | 3 | Zet de drie bouwstenen op het bord: functie, lijst, `list` eromheen |

- Moment 1, A of B: zet haakjes achter de functie. A geeft een `TypeError` (er ontbreekt een argument); bij B wordt 4 doorgegeven, en 4 is geen functie. Laat de foutmelding zien. D: tekst is geen functie.
- Moment 2, derde regel `[]`: denkt dat `map` met een ja-nee-functie ook filtert.
- Moment 3, A (10): telt op in plaats van te vermenigvuldigen. B (4): alleen het laatste getal. C (1): alleen de beginwaarde.
- Moment 3b, ja: de leerling denkt dat `reduce` een lijst teruggeeft, zoals `map` en `filter`.
- Moment 4, `filter(voldoende(cijfers))`: haakjes. Zonder `list` print Python `<filter object at ...>`; zeg alleen dat `list()` nodig is.

## Zelfstandig werken

**Slide 16, 9 minuten.** Begin pas als moment 3 en 4 goed gingen; doe anders eerst een tweede voorbeeld klassikaal (`verhoog` met `map`). Zeg de zes punten:

1. Wat: havo opdracht 1, 2a en 2b; vwo opdracht 1, 2a, 2b en 2c.
2. Hoe: alleen; de eerste twee minuten zonder hulp.
3. Hoe lang: negen minuten, met de timer.
4. Hulp: eerst je buur, dan jij.
5. Het werk: jij kijkt mee. Wat niet af komt, is huiswerk.
6. Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Zes regels: de uitvoer voorspellen, daarna controleren in Python | in de les | in de les |
| 2a, 2b | vastzetting | Een regel aanpassen tot de voldoendes, en cijfers ophogen | in de les | in de les |
| 2c | verdieping | Totaal met `reduce` | huiswerk | in de les |
| 2d | synthese | Filter, map en reduce samen | huiswerk | huiswerk |
| 3 | verdieping | Sinaasappelpers, zeef en weegschaal | huiswerk | niet |
| 4 | verdieping | Dezelfde regels met `lambda` | niet | huiswerk |
| 5 | verdieping | Een lus tegenover `map` en `filter` | niet | huiswerk |
| 6 | synthese | Een eigen `mijn_filter` schrijven | extra | extra |

Huiswerk: havo ongeveer 15 minuten, vwo ongeveer 20 minuten (laat opdracht 5 weg als het te veel is). Begin bij wie fout zat bij moment 3 of 4 en werk samen aan opdracht 1. Vraag bij opdracht 2: "Hoe weet je dat je regel de goede lijst geeft?"

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Op een briefje, met naam, inleveren bij de deur:

1. Wat is het verschil tussen `dubbel` en `dubbel(5)`? (doel 1)
2. Wat geven `list(map(dubbel, [1, 2, 3]))` en `list(filter(even, [1, 2, 3, 4]))`? (doel 2; goed: `[2, 4, 6]` en `[2, 4]`)
3. Schrijf één regel die van `cijfers` alleen de voldoendes geeft. (doel 3; goed: `list(filter(voldoende, cijfers))`)
4. Wat snap je nog niet helemaal?

Is minder dan 80% goed bij vraag 1, begin J1.4 dan met `dubbel` tegenover `dubbel(5)` op het bord. Is minder dan 80% goed bij vraag 2 of 3, begin dan met één extra regel `map` of `filter`.

**Slide 18, 1 minuut.** Vooruitblik: soms roept een functie zichzelf aan in plaats van een lus. Dat is J1.4.

## Differentiatie havo/vwo

- **Havo:** `map`, `filter` en `reduce` met eigen `def`-functies (opdracht 1 en 2). Geen `lambda`.
- **Vwo:** ook `lambda` als korte schrijfwijze (opdracht 4) en de vergelijking van een lus met `map` en `filter` (opdracht 5).
- **Extra (beide):** opdracht 6, een eigen `mijn_filter`.
- **Meer steun:** neem bij opdracht 2 het voorbeeld van slide 5 over.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Map | `map` | Zet elk element om; er komen er evenveel uit als erin gingen | `list(map(dubbel, [1, 2]))` | `list(filter(even, [1, 2]))` |
| Filter | `filter` | Houdt over wat True geeft; er komen er minder uit | `list(filter(even, [1, 2, 4]))` | `list(map(even, [3]))` |
| Reduce | `reduce` | Maakt van een lijst één waarde met een stand | `reduce(plus, [3, 5], 0)` | `list(map(plus, [3, 5]))` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Je zet haakjes achter de functie die je doorgeeft | `map(dubbel(), lijst)`; moment 1, A of B | Slide 8: eerst voorspellen per rij | Zonder haakjes de functie, met haakjes de uitkomst; laat de `TypeError` zien | Hypothese |
| `map` laat elementen vallen als de functie False geeft | Moment 2, derde regel | Zet slide 10 en 11 naast elkaar | Map zet om, filter houdt over | Hypothese |
| `reduce` geeft een lijst | Moment 3b, ja | Slide 13: de stand per klik | Eén stand, aan het eind één waarde | Hypothese |
| De volgorde van de argumenten doet er niet toe | `map(lijst, dubbel)` | Zeg steeds `pas_toe(lijst, bewerking)` in dezelfde volgorde | Bij `map` eerst de functie, dan de lijst; de foutmelding helpt | Hypothese |
| `map` is altijd beter dan een lus | "De lus is slechter" | Noem opdracht 5 vooraf als vergelijking | Ze zeggen hetzelfde op een andere manier; kies wat het best leest (J2.1) | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3.11 of nieuwer, bijvoorbeeld met Thonny, voor opdracht 1 en 2.
- `reduce` staat in `functools`: `from functools import reduce`.
- Foutmeldingen voor het gesprek (niet op de slides): `TypeError: 'int' object is not callable` als je `dubbel(2)` doorgeeft, en `TypeError: dubbel() missing 1 required positional argument: 'x'` bij `dubbel()`.
- Slide 10, 11 en 13 zijn interactief en werken met klikken. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
