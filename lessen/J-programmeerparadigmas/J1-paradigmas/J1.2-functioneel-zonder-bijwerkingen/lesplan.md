# Lesplan J1.2: Functioneel, functies zonder bijwerkingen

| | |
| --- | --- |
| **Code** | J1.2 |
| **Domein** | J Programmeerparadigma's, subdomein J1 Alternatief paradigma |
| **Eindtermen** | J1 (van het functionele paradigma de kenmerken beschrijven en er programma's in ontwikkelen: zuivere functies zonder bijwerkingen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | J1.1 Meer dan één manier van denken |
| **Volgende les** | J1.3 Functies als waarde: map, filter, reduce |
| **Voorkennis** | functies met parameters en `return`, een parameter krijgt de waarde (D1.11, D1.12); lijsten, `append` (D1.13); `for` over een lijst (D1.14); `random.randint` (D1.9; `random()` zonder argumenten wordt op slide 10 en 11 in één zin uitgelegd); toestand, imperatief en declaratief, het woord paradigma (J1.1) |

**Aansluiting op de buurlessen.** Gebruik de woorden paradigma, imperatief, declaratief en toestand uit J1.1. Dat een functie een meegegeven lijst kan veranderen, kennen alleen vwo-leerlingen uit D1.13 (opdracht 5); voor havo is het nieuw, en daarmee begint de les. J1.3 gebruikt de woorden zuiver en bijwerking uit deze les.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitleggen** wat een bijwerking is (begrijpen). Je laat het zien door drie soorten te noemen: een meegegeven lijst veranderen, een globale variabele veranderen, iets tonen of opslaan.
2. van een functie **bepalen** of hij zuiver is: zelfde invoer, zelfde uitkomst, geen bijwerking (toepassen). Je laat het zien met Z of N, en bij N de reden.
3. een functie die een lijst verandert **herschrijven** tot een zuivere functie die een nieuwe lijst teruggeeft (toepassen). Je laat het zien door de functie op te schrijven.

De doelen komen op slide 7, nadat de klas zelf heeft gezien dat een functie meer kan doen dan een waarde teruggeven.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een getal in een functie | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 6 | Twee programma's voorspellen, animatie met naamkaartjes | Voorspelt twee lijsten, ziet de verrassing |
| 0:12 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: bijwerking | 8 en 9 | Drie soorten bijwerkingen, wisbordvraag | Schrijft een letter op |
| 0:17 | Uitleg: zuiver | 10 en 11 | Zuivere functie, vijf functies beoordelen | Schrijft vijf keer Z of N |
| 0:23 | Voordoen | 12 en 13 | Maakt hardop een nieuwe lijst, wisbordvraag | Zegt mee wat er in het geheugen staat |
| 0:30 | Uitleg: functioneel | 14 | Noemt het paradigma | Luistert |
| 0:32 | Begeleide inoefening | 15 | Herschrijft samen, laat dan los | Schrijft de functie op papier |
| 0:36 | Zelfstandig werken | 16 | Loopt rond | Werkblad, eigen route |
| 0:45 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 5 minuten, waarin de klas meezegt wat er in het geheugen staat.

> **Loopt de les uit?** Sla slide 14 over; de naam functioneel komt terug in de vooruitblik en in J1.3. Opdracht 3 wordt dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit D1.12: `verhoog(a)` hoogt een getal op en geeft het terug, maar de uitkomst wordt niet bewaard. Wat print `print(a)`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (5). De functie rekent met een eigen vakje en de uitkomst wordt weggegooid.
- B (6): denkt dat de functie het vakje `a` verandert. Bij lijsten blijkt dat soms wel zo te zijn: de brug naar de ontdekking.
- C (`None`): haalt `print` en `return` door elkaar.

Vraag daarna mondeling (B3.1): "Een garagedeur heeft één knop. Wat zijn de twee toestanden, en wat is de invoer?" Goed: open en dicht; drukken op de knop. Dat verschil heb je straks nodig bij "zelfde invoer, zelfde uitkomst".

Lieten de briefjes van J1.1 zien dat veel leerlingen een paradigma voor een taal houden, zeg dan eerst: "Een paradigma is een manier van denken, geen taal." Brugzin: "Een getal in een functie kan niets buiten de functie veranderen. Geldt dat voor alles wat je meegeeft?"

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Een functie kan een meegegeven lijst veranderen (zelf ontdekt) | Nog geen naam; geen `copy()` |
| 1 | 8 | Bijwerking: alles wat een functie doet buiten zijn `return`, in drie soorten | Geen formele definitie van zuiver |
| 2 | 10 | Zuivere functie: zelfde invoer, zelfde uitkomst, geen bijwerking | Nog niet waarom het functioneel heet |
| 3 | 12 | Een nieuwe lijst teruggeven in plaats van de oude te veranderen | Geen `map` en `filter` (J1.3), geen recursie (J1.4) |
| 4 | 14 | Functioneel: een programma van alleen zuivere functies | Geen talen als Haskell |

**Slide 3, 3 minuten.** `verdubbel` verdubbelt elk getal in de lijst die hij krijgt en geeft die lijst terug. Iedereen schrijft op wat `nieuw` en `punten` printen. Klik: allebei `[6, 10]`. Veel leerlingen verwachten `[3, 5]` voor `punten`; laat die verrassing even staan.

**Slide 4, 3 minuten.** De naamkaartjes laten zien waarom: `punten` en `lijst` hangen aan dezelfde rij vakjes. Zeg: "Bij een getal krijgt de functie de waarde. Bij een lijst krijgt hij de lijst zelf." Na de laatste klik legt een leerling uit waarom ook `punten` veranderd is.

**Slide 5, 2 minuten.** Een tweede `verdubbel`, nu met een nieuwe lijst `resultaat`. Laat weer voorspellen: `[6, 10]` en `[3, 5]`. Laat de klas letten op het aantal rijen in het geheugen.

**Slide 6, 1 minuut.** Een leerling zegt het verschil tussen de twee functies in eigen woorden. Pas daarna komt het woord bijwerking.

**Slide 8, 3 minuten.** De drie soorten bijwerkingen. Zeg erbij dat het scherm buiten de functie staat, dus `print` is ook een bijwerking. `global` noem je alleen; leerlingen schrijven het niet (D1.12 raadde het af).

**Slide 10, 3 minuten.** Zuiver: zelfde invoer, zelfde uitkomst, geen bijwerking. Leg `random()` in één zin uit: het geeft elke keer een ander getal tussen 0 en 1.

**Slide 14, 2 minuten.** Functioneel: een programma van alleen zuivere functies. Koppel het aan J1.1: imperatief verandert de toestand, functioneel maakt nieuwe waarden. Stel daarna moment 3b: is `som(kwadrateer(lijst))` functioneel, en een functie die de globale `totaal` ophoogt?

## Voordoen (hardop denken)

**Slide 12, 5 minuten.** `met_extra` geeft een nieuwe lijst terug in plaats van de oude te veranderen. Eén klik per denkstap.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "`a` is de lijst `[1, 2]`. Eén naamkaartje, één rij vakjes." |
| 2 | "Ik roep `met_extra` aan. `lijst` hangt aan dezelfde rij, en `getal` is 3. Nu zijn er twee namen aan één rij." |
| 3 | "`lijst + [getal]` maakt een nieuwe rij met 1, 2, 3. De oude rij blijft zoals hij was. `nieuwe` hangt aan de nieuwe rij." |
| 4 | "`return nieuwe`: de functie is klaar en de kaartjes van de functie verdwijnen. `b` hangt aan de nieuwe rij, `a` nog aan de oude." |
| 5 | "`print(a)`: `[1, 2]`. Niets veranderd." |
| 6 | "`print(b)`: `[1, 2, 3]`. De uitkomst is nieuw." |

Kan de klas niet zeggen aan welke rij `a` hangt, zet de klik dan terug en laat een leerling die rij aanwijzen. Slotzin: "Een zuivere functie maakt nieuwe waarden en verandert er geen."

## Begeleide inoefening en controle van begrip

**Slide 15, 4 minuten.** Ik doe: `met_extra` van slide 12. Wij doen: `voeg_toe`; de klas zegt de regel en jij schrijft hem op. Help met een vraag, niet met het antwoord: "Wat weet je nu al?" Jij doet: iedereen schrijft moment 4 op papier.

Iedereen antwoordt tegelijk op het wisbordje. Wacht drie seconden en kies de beurt met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Welke functie heeft een bijwerking? | C (`l.append(1)`) | 1 | Slide 4 nog eens: wat gebeurt er met de rij van de aanroeper? |
| 2 | 11 | Zuiver of niet, vijf functies | Z N N Z N | 2 | Vraag per functie: zelfde invoer, zelfde uitkomst? Verandert er iets buiten? |
| 3 | 13 | Wat print `print(cijfers)` na `sorted(cijfers)`? | D (`[3, 1, 2]`) | 2 en 3 | Slide 12: `sorted` maakt een nieuwe lijst, net als `+` |
| 3b | 14 | Is een programma van `som(kwadrateer(lijst))` functioneel? En een functie die de globale `totaal` ophoogt? (ja of nee) | Ja, nee | 1 | Herhaal: functioneel is alleen zuivere functies; een globale variabele veranderen is een bijwerking |
| 4 | 15 | Schrijf `voeg_toe` zuiver | `return lijst + [naam]` | 3 | Doe slide 12 samen, met `voeg_toe` in plaats van `met_extra` |

- Moment 1, B (`l + [1]`): denkt dat `+` de lijst verandert. A of D: vraag "Wat verandert er buiten de functie?"
- Moment 2: `print(x)` als Z: er verandert niets in het geheugen, maar het scherm staat buiten de functie. `random()` als Z: er verandert niets, maar dezelfde aanroep geeft een andere uitkomst.
- Moment 3, A: denkt dat `sorted` de lijst zelf sorteert. B (`None`): verwart `sorted` met `sort()`.
- Moment 3b, ja bij de tweede: de leerling ziet een bijwerking niet als de functie niets print. Vraag: "Wat verandert er buiten de functie?"
- Moment 4: `lijst.append(naam)` met `return lijst` verandert de oude lijst nog steeds. Laat de aanroeper `print(a)` doen.

## Zelfstandig werken

**Slide 16, 9 minuten.** Begin pas als moment 3 en 4 goed gingen; doe anders eerst een tweede voorbeeld klassikaal (`verwijder_laatste`). Zeg de zes punten:

1. Wat: havo opdracht 1 en 2; vwo opdracht 2 en 3a.
2. Hoe: alleen; de eerste twee minuten zonder hulp.
3. Hoe lang: negen minuten, met de timer.
4. Hulp: eerst je buur, dan jij.
5. Het werk: jij kijkt mee. Wat niet af komt, is huiswerk.
6. Klaar: opdracht 5.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Naamkaartjes tekenen en de uitvoer voorspellen | in de les | niet |
| 2 | vastzetting | Zes functies: zuiver of niet, op papier | in de les | in de les |
| 3 | synthese | Functies zuiver maken in Python | huiswerk | 3a in de les, 3b en 3c huiswerk |
| 4 | verdieping | `sort` tegenover `sorted`; rekenen en tonen splitsen | niet | huiswerk |
| 5 | synthese | Drie zuivere functies samenstellen | extra | extra |

Huiswerk: havo en vwo ongeveer 15 minuten. Begin bij wie fout zat bij moment 3 of 4 en werk samen aan opdracht 2. Vraag bij opdracht 3: "Hoe controleer je dat de oude lijst ongemoeid blijft?"

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Op een briefje, met naam, inleveren bij de deur:

1. Wat is een bijwerking? Noem drie soorten. (doel 1)
2. Is `def f(l): l.append(1)` zuiver? Schrijf een zuivere versie. (doel 2 en 3; goed: nee, `def f(l): return l + [1]`)
3. Wat snap je nog niet helemaal?

Is minder dan 80% goed bij vraag 2, begin J1.3 dan met één extra functie om zuiver te maken op het bord.

**Slide 18, 1 minuut.** Vooruitblik: als functies zuiver zijn, kun je ze als waarde doorgeven. Dat is J1.3.

## Differentiatie havo/vwo

- **Havo:** naamkaartjes tekenen, bijwerkingen herkennen en wegwerken met een nieuwe lijst (opdracht 1, 2 en 3).
- **Vwo:** ook dat `append` op een lijst die de functie zelf maakt geen bijwerking is, en `sort` tegenover `sorted` (opdracht 3c en 4). Daarbij: bijwerkingen kun je niet weglaten, dus je zet ze aan de rand van het programma.
- **Extra (beide):** opdracht 5, drie zuivere functies samenstellen.
- **Meer steun:** neem bij opdracht 3 de vorm van slide 12 over.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Bijwerking | bijwerking | Alles wat een functie doet buiten zijn `return` | `lijst.append(5)` op een meegegeven lijst | `return x + 1` |
| Zuivere functie | zuivere functie | Zelfde invoer, zelfde uitkomst, geen bijwerking | `sorted(lijst)` | `random()` |
| Functioneel | functioneel | Een programma van alleen zuivere functies | `som(kwadrateer(lijst))` | Een functie die de globale `totaal` ophoogt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een functie kan niets buiten zichzelf veranderen | De verrassing op slide 3 | Eerst voorspellen op slide 3, dan pas de animatie | Slide 4: twee namen, één rij | Hypothese |
| `+` verandert de lijst, net als `append` | Moment 1, B | Slide 12 laat de nieuwe rij zien | Slide 12 nog eens, klik 3 | Hypothese |
| `print` is geen bijwerking | Moment 2, regel 3 | Slide 8: het scherm staat buiten de functie | Vraag: "Wat verandert er buiten de functie?" | Hypothese |
| Zuiver betekent goed, bijwerkingen zijn slecht | "Bijwerkingen zijn slecht" | Slide 8: je moet weten waar ze zitten | Een programma moet iets doen; zet de bijwerkingen aan de rand | Hypothese |
| `append` op een eigen nieuwe lijst is een bijwerking | Opdracht 3c (vwo) | Slide 5: de nieuwe lijst is van de functie zelf | Niemand buiten de functie merkt het | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3.11 of nieuwer, bijvoorbeeld met Thonny, voor opdracht 3.
- Slide 4 en 12 zijn interactief en werken met klikken. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
