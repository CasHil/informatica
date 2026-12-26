# Lesplan D1.3: Invoer van de gebruiker en datatypes

Je typt je leeftijd in, het programma telt die bij zichzelf op en 15 wordt geen 30 maar 1515. Hoe kan dat? De klas vindt de aanhalingstekens die om de 15 staan: wat je intypt is voor Python altijd tekst. De leerlingen leren tekst en getallen uit elkaar houden en zetten het ene om in het andere, zodat een programma met de invoer kan rekenen.

| | |
| --- | --- |
| **Code** | D1.3 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: invoer, variabelen en datatypes) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.2 Variabelen: waarden onthouden |
| **Volgende les** | D1.4 Rekenen in Python |
| **Voorkennis** | `print()` met tekst en meerdere argumenten, opdrachten lopen van boven naar beneden, een foutmelding lezen (D1.1); een variabele als vakje met een naam, toekenning, `b = a` kopieert de waarde, `x = x + 1` (D1.2) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. met `input()` een vraag aan de gebruiker **schrijven** en het antwoord in een variabele bewaren (toepassen). Je laat het zien in een regel die om invoer vraagt en het antwoord bewaart.
2. van een waarde het type noemen (`str`, `int` of `float`) en **voorspellen** wat `+` doet met twee teksten, twee getallen of een tekst en een getal (toepassen). Je laat het zien door het type te noemen en de uitvoer op te schrijven.
3. tekst **omzetten** in een getal met `int()` of `float()`, en een getal in tekst met `str()` (toepassen). Je laat het zien door de omzetting op de goede plek in een programma te zetten.

De doelen komen pas op slide 6, na het programma dat verdubbelt: de klas ziet eerst zelf dat de computer `"15"` en `15` verschillend behandelt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over variabelen | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Laat voorspellen, voert het programma uit | Voorspelt, ziet 1515, zoekt de oorzaak |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: types | 7 en 8 | Drie types, dan `type()` | Noemt het type |
| 0:16 | Controle van begrip | 9 | Wisbordvraag | Schrijft op |
| 0:17 | Uitleg: `+` | 10 | Drie proeven met `+` | Voorspelt elke uitkomst |
| 0:20 | Controle van begrip | 11 | Wisbordvraag | Schrijft op |
| 0:21 | Voordoen | 12 tot 14 | Leest de foutmelding, herstelt met `int()` | Voorspelt, zegt de types |
| 0:27 | Uitleg: omzetten | 15 | `float()` en `str()` naast `int()` | Zegt wat erin gaat en eruit komt |
| 0:29 | Controle van begrip | 16 | Wisbordvraag | Schrijft op |
| 0:30 | Begeleide inoefening | 17 | Doet 1a voor, laat dan los | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route, op de computer |
| 0:46 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12 tot 14: 6 minuten, met een voorspelling bij elke klik.

> **Loopt de les uit?** Zeg op slide 15 alleen: "Voor een kommagetal gebruik je `float()`." `str()` komt dan in opdracht 7. Kort het zelfstandig werken in; wat niet af is, wordt huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat print `a = 5`, `b = a`, `a = a + 1`, `print(a, b)`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (`6 5`).
- A (`6 6`): `b` zit volgens de leerling vast aan `a`. Teken de twee vakjes en loop de regels na.
- C of D: `a = a + 1` niet of op het verkeerde vakje uitgevoerd.

Vraag daarna mondeling, uit S.2: "Wat deed de robot als er een fout in het stappenplan stond?" (precies wat er stond). Zeg: "Een computer doet wat er staat, niet wat je bedoelt. Dat merken jullie zo met `input()`."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | `input()` geeft tekst terug, geen getal | Het woord type, een oplossing |
| 1 | 7 | Elke waarde heeft een type: `str`, `int` of `float` | `bool`, afrondfouten |
| 2 | 8 | Met `type()` vraag je het type op | Andere ingebouwde functies |
| 3 | 10 | Wat `+` doet, hangt af van het type | Andere rekentekens (D1.4) |
| 4 | 12 tot 14 | `int()` maakt van tekst een heel getal | Foute invoer zoals "vijftien" |
| 5 | 15 | `float()` en `str()` doen hetzelfde, in een andere richting | f-strings |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 5 niets over tekst, getallen of types.

1. Slide 3. Zeg: "`input()` zet de vraag op het scherm, wacht tot je iets typt en Enter drukt, en geeft terug wat je typte." Vraag: "Ik typ 15. Wat komt er op het scherm?" Iedereen schrijft een voorspelling op; turf de antwoorden. Dit is moment 0.
2. Slide 4. Klik door. Zeg vooraf: "Let op wat er in het vakje komt." Bij klik 1 staat er `"15"` in het vakje, met aanhalingstekens. Laat voor klik 2 opnieuw voorspellen.
3. Na klik 3 staat er `Dubbel: 1515`. Een minuut in tweetallen: "Hoe komt dit?"
4. Een leerling verklaart het in eigen woorden. Dan slide 5.

Helpende vragen: "Wat is het verschil met het vakje van vorige les?" en "Wat doe jij als iemand vraagt om 'appel' en 'taart' op te tellen?"

**Slides 7 en 8, 4 minuten.** Vraag bij elk voorbeeld: "Waar zie je dat aan?" Laat bij `type()` eerst voorspellen. Sluit slide 8 af met moment 1 op het wisbordje: "In `leeftijd = 15`: is `leeftijd` het type van de waarde, ja of nee?" (nee: `leeftijd` is de naam van de variabele, het type is `int`).

**Slide 10, 3 minuten.** Laat elke proef voorspellen voordat je klikt: twee getallen, twee teksten, een tekst en een getal.

**Slide 15, 2 minuten.** Wijs per functie aan wat erin gaat en wat eruit komt.

**Verbinding:** zeg op slide 4 en 13 dat de vakjes van D1.2 nu een type hebben: `"15"` of `15`, en dat verschil bepaalt wat `+` doet.

## Voordoen (hardop denken)

**Slide 12, 2 minuten.** Vraag voor de klik: "Ik typ 15. Wat gebeurt er op regel 2?" Zeg daarna:

- "In het vakje leeftijd zit `"15"`. Dat is tekst."
- "Tekst plus een getal: dat was proef 3. Dat kan Python niet."
- "TypeError: er klopt iets niet met het type. Concatenate betekent aan elkaar plakken."
- "Ik heb dus een manier nodig om van `"15"` het getal 15 te maken."

**Slide 13, 3 minuten.** Stel bij elke regel dezelfde twee vragen: "Wat zit er in het vakje?" en "Welk type is dat?" Vanaf klik 3 beantwoordt de klas ze.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik typ 15. In het vakje tekst zit `"15"`, een str. Daar kan ik niet mee rekenen." |
| 2 | "`int(tekst)` geeft het getal 15 terug. Dat gaat in een nieuw vakje, leeftijd. Het vakje tekst is niet veranderd." |
| 3 | "In leeftijd zit 15, een int. Nu telt de plus gewoon op: 16." |
| 4 | "Print laat 16 zien. Precies wat ik wilde." |

Zeg bij klik 2 duidelijk dat `int()` het vakje niet verandert maar een nieuwe waarde teruggeeft. Dat komt terug in opdracht 1c.

**Slide 14, 1 minuut.** Lees de regel van binnen naar buiten: "Vraag de leeftijd. Dat geeft tekst. Maak daar een heel getal van. Stop dat in het vakje leeftijd." Wijs de twee haakjes aan het eind aan: één sluit `input`, één sluit `int`. Sluit af met moment 4 op het wisbordje: "Verandert `y = int(x)` het vakje `x`, ja of nee?" (nee: `int()` geeft een nieuwe waarde terug, in `x` blijft tekst zitten).

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje. Moment 0 is een voorspelling: daar mag de klas het fout hebben.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 0 | 3 | Je typt 15. Wat komt er op het scherm? | `Dubbel: 1515` | 1 | Niets: dit is de voorspelling |
| 1 | 8 | In `leeftijd = 15`: is `leeftijd` het type van de waarde, ja of nee? | Nee | 2 | Wijs op de tabel van slide 7: `leeftijd` is de naam, `int` het type |
| 2 | 9 | Wat is het type van `"3.5"`? | C (`str`) | 2 | `4`, `"4"` en `4.0` op het bord, samen het type erbij |
| 3 | 11 | Wat print `print("2" + "2")`? | B (`22`) | 2 | Terug naar slide 10, proef 2 |
| 4 | 14 | Verandert `y = int(x)` het vakje `x`, ja of nee? | Nee | 3 | Terug naar slide 13, klik 2: het vakje `tekst` blijft `"15"` |
| 5 | 16 | De gebruiker typt 2.50. Wat maakt er een getal van? | B (`float(prijs)`) | 3 | Terug naar de tabel van slide 15 |
| 6 | 17 | Wat print opdracht 1c? | `88 9` | 1, 2, 3 | 1c samen met vakjes op het bord |

Wat een fout antwoord betekent:

- Moment 1, ja: de leerling verwart de naam van de variabele met het type van de waarde erin.
- Moment 2, A of B: de leerling kijkt naar wat er tussen de aanhalingstekens staat. Vraag: "Waar zie je aan dat iets tekst is?"
- Moment 3, A (`4`): Python herkent volgens de leerling cijfers in tekst. C (`2 2`): verward met `print("2", "2")`. D: verward met tekst plus getal.
- Moment 4, ja: de leerling denkt dat `int()` het vakje zelf overschrijft. `int()` geeft altijd een nieuwe waarde terug.
- Moment 5, A (`int(prijs)`): goede richting, maar `int("2.50")` geeft een ValueError. C: richting omgedraaid. D: opvragen verward met omzetten.
- Moment 6, `16 9`: `int(x)` verandert volgens de leerling het vakje `x`. `88 81`: ook bij `y` geplakt.

**Slide 17, 6 minuten: werkblad opdracht 1.** Op papier; de gebruiker typt steeds 8.

1. 1a vul je in op het bord; de klas zegt voor.
2. 1b in tweetallen: de een zegt wat er in het vakje komt, de ander schrijft. Vraag bij wie twijfelt: "Welk type zit er na regel 1 in `x`?"
3. 1c alleen. Daarna de uitvoer op het wisbordje (moment 6).

## Zelfstandig werken

**Slide 18, 10 minuten.** Begin pas als moment 5 en 6 goed gingen. Anders doe je 1c klassikaal en maakt iedereen alleen opdracht 3.

De slide geeft de route: havo maakt opdracht 2, 3 en 4, vwo 3, 4 en 5. Wie moment 5 of 6 lastig vond, begint met 3. Opdracht 2 is op papier, de rest op de computer. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 7. Huiswerk (ongeveer een kwartier): de laatste opdracht van je route en opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Bij acht waarden het type noemen | in de les | overslaan |
| 3 | vastzetting | Een fout opsporen en herstellen | in de les | in de les |
| 4 | synthese | Naam en leeftijd vragen, leeftijd volgend jaar tonen | beginnen, thuis afmaken | in de les |
| 5 | verdieping | Randgevallen: `int("vijf")`, `int("2.9")`, `int(2.9)` | extra | 5a in de les, de rest thuis |
| 6 | synthese | Twee prijzen optellen met `float()` | huiswerk | huiswerk |
| 7 | verdieping | Plakken met `str()` | extra | extra |

Loop eerst langs wie bij de wisbordjes twijfelde. Wie moment 5 of 6 fout had, schrijft opdracht 4 eerst met jou in twee regels, zoals op slide 13. Vraag over de aanpak: "Hoe controleer je dat?" of "Wat is je volgende stap?" Veel gezien: de tweede haak vergeten bij `int(input("..."))`, en een komma typen waar een punt moet.

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Noor typt 12 bij `x = input("Getal? ")`. Welk type heeft `x`, en wat print `print(x + x)`? (doel 2, `str` en `1212`)
2. Schrijf de code die een leeftijd vraagt en er een heel getal van maakt. (doel 1 en 3, `leeftijd = int(input("Leeftijd? "))`)
3. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, `str` maar `24` … %, `int` … %, anders … %. Vraag 2 goed … %, `int()` vergeten … %. Heeft minder dan 80% vraag 1 goed, vraag dan bij de ophaalvraag van D1.4 bij elk antwoord welk type in het vakje zit.

**Slide 20, 1 minuut.** Vooruitblik: je programma kan nu getallen vragen, maar alleen optellen. Hoeveel uur is 200 minuten?

## Differentiatie havo/vwo

- **Havo:** types herkennen (opdracht 2) hoort bij de basis. Omzetten gebeurt steeds met invoer die klopt.
- **Vwo:** slaat opdracht 2 over en onderzoekt in opdracht 5 de randen: tekst die geen getal is, een kommagetal naar `int()`, en het verschil tussen een TypeError en een ValueError. Dat is de aanloop naar testen in D2.3.
- **Sneller klaar:** opdracht 7, plakken met `str()`.
- **Meer steun nodig:** opdracht 4 in twee regels (eerst `input()`, dan `int()`), zoals op slide 13.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Type | type | Het soort waarde; dat bepaalt wat je ermee kunt doen | `str`, `int` en `float` | De naam van de variabele |
| Tekst | tekst (type `str`) | Tekens tussen aanhalingstekens, ook als het cijfers zijn | `"15"` | `15` |
| Omzetten | omzetten | Van een waarde een nieuwe waarde van een ander type maken | `int("15")` geeft `15` | Het vakje zelf veranderen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Als je cijfers typt, geeft `input()` een getal | Voorspelt 30 op slide 3; vergeet `int()` | Laat eerst voorspellen (slide 3) | Slide 4, klik 1: de aanhalingstekens in het vakje | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 160 |
| Het type hangt af van wat erin staat | B bij moment 2 | Vraag bij elk voorbeeld "waar zie je dat?" | `4`, `"4"` en `4.0` naast elkaar, met `type()` | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 160 |
| `int(x)` verandert het vakje `x` | Ja bij moment 4; `16 9` bij moment 6 | Zeg bij slide 13 dat `int()` een nieuwe waarde teruggeeft | Slide 13, klik 2: het vakje tekst blijft gelijk | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 50 |
| `print` laat aanhalingstekens zien bij tekst | Schrijft `"88"` als uitvoer | Houd geheugen en scherm apart (slide 4) | In het vakje staan ze, op het scherm niet | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 158 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 3 tot en met 7.
