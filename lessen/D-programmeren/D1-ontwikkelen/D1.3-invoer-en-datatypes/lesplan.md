# Lesplan D1.3: Invoer en datatypes

| | |
| --- | --- |
| **Code** | D1.3 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: invoer, variabelen en datatypes) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.2 Variabelen: een naam voor een waarde |
| **Volgende les** | D1.4 Rekenen en expressies |
| **Voorkennis** | `print()` met tekst en meerdere argumenten, opdrachten lopen van boven naar beneden, een foutmelding lezen (D1.1); een variabele als vakje met een naam, toekenning, `b = a` kopieert de waarde, `x = x + 1` (D1.2) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. met `input()` iets aan de gebruiker vragen en het antwoord in een variabele bewaren;
2. van een waarde het type noemen (`str`, `int` of `float`) en voorspellen wat `+` doet met twee teksten, met twee getallen en met een tekst en een getal;
3. tekst omzetten in een getal met `int()` of `float()` (en een getal in tekst met `str()`), zodat een programma met invoer kan rekenen.

Waarom dit ertoe doet: bijna elk programma krijgt gegevens van buiten, van een gebruiker, een bestand of een website. Die gegevens komen binnen als tekst. Wie het type van een waarde niet kent, krijgt 1515 waar hij 30 verwacht, of een programma dat stopt met een foutmelding.

De doelen komen op slide 6, na de proef met het programma dat verdubbelt. Dat is een bewuste keuze: de leerlingen zien eerst zelf dat de computer `"15"` en `15` verschillend behandelt, daarna geef ik dat verschil een naam.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over variabelen, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Laat de uitvoer voorspellen, voert het programma stap voor stap uit | Voorspelt, ziet 1515, zoekt met een buur de oorzaak |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 7 | Drie types met voorbeelden | Noemt bij een waarde het type |
| 0:14 | Uitleg stap 2 | 8 | `type()`, eerst voorspellen | Zegt per regel het type |
| 0:16 | Controle van begrip | 9 | Wisbordvraag | Schrijft, steekt op |
| 0:17 | Uitleg stap 3 | 10 | Drie proeven met `+` | Voorspelt elke uitkomst |
| 0:20 | Controle van begrip | 11 | Wisbordvraag | Schrijft, steekt op |
| 0:21 | Voordoen | 12, 13, 14 | Leest de foutmelding, herstelt het programma met `int()`, denkt hardop | Kijkt, voorspelt, zegt de types |
| 0:27 | Uitleg stap 5 | 15 | `float()` en `str()` naast `int()` | Zegt wat erin gaat en wat eruit komt |
| 0:29 | Controle van begrip | 16 | Wisbordvraag | Schrijft, steekt op |
| 0:30 | Begeleide inoefening | 17 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, op de computer |
| 0:46 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.2: wat print dit programma?

```python
a = 5
b = a
a = a + 1
print(a, b)
```

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (`6 5`).
- Wie A (`6 6`) kiest, denkt dat `b` aan `a` vastzit. Ik teken de twee vakjes op het bord en loop de regels na: `b = a` kopieert de waarde die er op dat moment in zit.
- Wie C of D kiest, voert `a = a + 1` niet of op het verkeerde vakje uit.

De vakjes heb ik de hele les nodig: het verschil tussen `"15"` en `15` is straks te zien in wat er in een vakje zit. Brug naar vandaag: "Tot nu toe stonden alle waarden al in het programma. Vandaag mag de gebruiker iets intypen."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | `input()` geeft terug wat je typt, en dat is voor de computer tekst, geen getal (zelf ontdekt) | Nog geen woord "type", geen oplossing |
| 1 | 7 | Elke waarde heeft een type: `str`, `int` of `float` | `bool` alleen als naam; geen afrondfouten bij kommagetallen |
| 2 | 8 | Met `type()` vraag je het type op | Geen andere ingebouwde functies |
| 3 | 10 | Wat `+` doet, hangt af van het type | Geen andere rekentekens (D1.4), geen tekst keer getal |
| 4 | 12, 13, 14 | `int()` maakt van tekst een heel getal | Geen foute invoer zoals "vijftien" |
| 5 | 15 | `float()` en `str()` doen hetzelfde in een andere richting | Geen f-strings: uitvoer blijft `print` met komma's |

Stap 5 is geen nieuw idee maar hetzelfde idee nog twee keer. Als de les uitloopt, kort ik stap 5 in tot één zin ("voor een kommagetal gebruik je `float()`") en gaat `str()` mee in het werkblad (opdracht 7).

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3. Ik vertel één ding vooraf: "`input()` zet de vraag op het scherm, wacht tot je iets typt en op Enter drukt, en geeft terug wat je typte." Daarna: "Ik typ 15. Wat komt er op het scherm?" Iedereen schrijft een voorspelling op het wisbordje. De meeste leerlingen schrijven `Dubbel: 30`. Ik turf de antwoorden en zeg niet wie gelijk heeft.
2. Slide 4. Ik voer het programma stap voor stap uit. Bij klik 1 komt de vraag op het scherm, typ ik 15 en staat er `"15"` in het vakje, met aanhalingstekens. Ik vraag: "Wat valt je op aan het vakje?" Voor klik 2 vraag ik opnieuw om een voorspelling.
3. Na klik 3 staat er `Dubbel: 1515`. Een minuut in tweetallen: "Hoe komt dit?"
4. Een leerling zegt het in eigen woorden. Daarna pas slide 5: voor de computer is `"15"` geen getal.

Ik zeg tot slide 5 niets over tekst, getallen of types. Vragen die helpen: "Wat is het verschil met het vakje van vorige les?", "Wat zou jij doen als iemand je vraagt om 'appel' en 'taart' op te tellen?"

Wie een computer open heeft staan, mag het programma na slide 4 zelf draaien met een andere invoer (bijvoorbeeld `ha`). Dat geeft `haha`, en dan is het plakken niet meer te missen.

## Voordoen (hardop denken)

**Slide 12, 2 minuten.** Het programma dat ik eigenlijk wilde: je leeftijd volgend jaar. Voor de klik vraag ik: "Ik typ 15. Wat gebeurt er op regel 2?" Wat ik hardop zeg:

- "In het vakje leeftijd zit `"15"`, met aanhalingstekens. Dat is tekst."
- "Op regel 2 staat tekst plus een getal. Dat was proef 3 van net: dat kan Python niet."
- Na de klik: "Ik lees de foutmelding zoals in les D1.1. TypeError: er klopt iets niet met het type. Concatenate betekent aan elkaar plakken. Python zegt: ik kan alleen tekst aan tekst plakken, niet een int."
- "Wat heb ik dus nodig? Een manier om van de tekst `"15"` het getal 15 te maken."

**Slide 13, 3 minuten.** Eén klik per denkstap. Bij elke regel stel ik mezelf dezelfde twee vragen, zodat de leerlingen het patroon horen:

1. "Wat zit er in het vakje?"
2. "Welk type is dat?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik vraag de leeftijd en typ 15. Wat zit er in het vakje tekst? `"15"`, met aanhalingstekens. Welk type is dat? Een str. Daar kan ik niet mee rekenen." |
| 2 | "Nu het nieuwe: `int(tekst)`. Ik geef de tekst `"15"` aan int, en ik krijg het getal 15 terug. Dat stop ik in een nieuw vakje, leeftijd. Kijk naar de twee vakjes: links `"15"`, rechts 15. Het vakje tekst is niet veranderd." |
| 3 | "Wat zit er in leeftijd? 15, zonder aanhalingstekens. Welk type? Een int. Dus nu telt de plus gewoon op: 15 plus 1 is 16." |
| 4 | "Print laat 16 zien. Precies wat ik wilde." |

Vanaf klik 3 laat ik de klas de twee vragen beantwoorden. Ik benoem bij klik 2 expliciet dat `int()` het vakje `tekst` niet verandert, maar een nieuwe waarde teruggeeft. Dat komt terug in opdracht 1c.

**Slide 14, 1 minuut.** De korte schrijfwijze. Ik lees de regel van binnen naar buiten voor: "Vraag de leeftijd. Dat geeft tekst. Maak daar een heel getal van. Stop dat in het vakje leeftijd." Ik wijs de twee haakjes aan het eind aan: één sluit `input`, één sluit `int`.

## Begeleide inoefening en controle van begrip

Vijf momenten waarop iedereen antwoordt: een voorspelling (moment 0) en vier controles. Bij de controles geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 0 | 3 | Je typt 15. Wat komt er op het scherm? | `Dubbel: 1515` (bijna niemand heeft dit goed, en dat is de bedoeling) | 1 | Niets: dit is de voorspelling voor de ontdekking |
| 1 | 9 | Wat is het type van `"3.5"`? | C (`str`) | 2 | Drie waarden op het bord (`4`, `"4"`, `4.0`), samen het type erbij |
| 2 | 11 | Wat print `print("2" + "2")`? | B (`22`) | 2 | Terug naar slide 10, proef 2 opnieuw |
| 3 | 16 | De gebruiker typt 2.50. Wat maakt er een getal van? | B (`float(prijs)`) | 3 | Terug naar de tabel van slide 15: wat gaat erin, wat komt eruit? |
| 4 | 17 | Wat print het programma van opdracht 1c? | `88 9` | 1, 2, 3 | 1c samen met vakjes op het bord |

**Begeleide inoefening (slide 17, 6 minuten), werkblad opdracht 1.** Drie korte programma's op papier. De gebruiker typt steeds 8. Bij elk programma vullen de leerlingen in wat er na elke regel in de vakjes zit (met of zonder aanhalingstekens) en wat er op het scherm komt.

- 1a: ik vul de vakjes op het bord in, de klas zegt voor (ik doe, jullie helpen).
- 1b: in tweetallen (wij doen).
- 1c: alleen (jij doet).
- Na 1c op het wisbordje: wat print het programma?

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (`float`): de leerling kijkt naar wat er tussen de aanhalingstekens staat. Vraag: "Waar zie je aan dat iets tekst is?"
- Moment 1, antwoord A (`int`): de leerling ziet een getal en let niet op de punt en niet op de aanhalingstekens.
- Moment 2, antwoord A (`4`): de leerling denkt dat Python cijfers in een tekst herkent.
- Moment 2, antwoord C (`2 2`): verward met `print("2", "2")`, waar de komma een spatie geeft.
- Moment 2, antwoord D (foutmelding): verward met tekst plus getal.
- Moment 3, antwoord A (`int(prijs)`): richting goed, maar `int("2.50")` geeft een foutmelding (ValueError). Een heel getal heeft geen punt.
- Moment 3, antwoord C (`str(prijs)`): richting omgedraaid, `prijs` is al tekst.
- Moment 3, antwoord D (`type(prijs)`): opvragen verward met omzetten.
- Moment 4, antwoord `16 9`: de leerling denkt dat `int(x)` het vakje `x` zelf verandert. `int(x)` geeft een nieuwe waarde terug, en die gaat in `y`.
- Moment 4, antwoord `88 81`: de leerling plakt ook bij `y`. Terug naar de vraag "welk type zit er in y?"

## Zelfstandig werken

**Slide 18, 10 minuten.** Alleen starten als moment 3 en 4 goed gingen. Anders eerst opdracht 1c klassikaal met vakjes op het bord, en de tijd voor zelfstandig werken inkorten: iedereen doet dan alleen opdracht 3.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2 | Bij acht waarden het type noemen (papier) | in de les | overslaan |
| 3 | Programma schrijven: naam en leeftijd vragen, leeftijd volgend jaar tonen | in de les | in de les |
| 4 | Een fout opsporen en herstellen in een programma met punten | in de les beginnen, thuis afmaken | in de les |
| 5 | Randgevallen voorspellen en testen: `int("vijf")`, `int("2.9")`, `int(2.9)` | extra | 5a in de les beginnen, de rest thuis |
| 6 | Programma: twee prijzen optellen met `float()` | huiswerk | huiswerk |
| 7 | Tekst en getal aan elkaar plakken met `str()` | extra | extra |

Haalbaarheid: opdracht 2 kost twee minuten en opdracht 3 vijf tot zes minuten (de editor starten, vijf regels typen en twee keer testen). Daarna is er nog twee tot drie minuten over. Dat is genoeg om opdracht 4 over te typen en de foutmelding te zien (4a), niet om hem af te maken. Vwo slaat opdracht 2 over, maakt opdracht 3 en 4 af en begint aan de voorspellingen van 5a. De laatste opdracht van de route gaat dus mee naar huis, samen met opdracht 6. Dat is thuis ongeveer een kwartier.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: de tweede haak vergeten bij `int(input("..."))`, en een komma typen waar een punt moet.

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Noor typt 12 bij `x = input("Getal? ")`. Welk type heeft `x`, en wat print `print(x + x)`? (doel 1 en 2; antwoord: `str`, en er komt `1212` op het scherm)
2. Schrijf de code die een leeftijd vraagt en er een heel getal van maakt. (doel 1 en 3; antwoord: `leeftijd = int(input("Leeftijd? "))`, of in twee regels)
3. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 1. Dat bepaalt de start van D1.4: bij veel foute antwoorden begin ik daar met het programma van slide 3.

Slide 20 is de vooruitblik: je programma kan nu getallen vragen, maar alleen nog optellen. Hoeveel uur is 200 minuten?

## Differentiatie havo/vwo

- **Havo:** types herkennen (opdracht 2) hoort bij de basis. Omzetten gebeurt steeds met invoer die klopt: de gebruiker typt een getal als er om een getal gevraagd wordt.
- **Vwo:** slaat opdracht 2 over en onderzoekt in opdracht 5 (begin in de les, de rest thuis) wat er aan de randen gebeurt: tekst die geen getal is (`int("vijf")`), een kommagetal naar `int()`, en het verschil tussen een TypeError en een ValueError. Dat is de aanloop naar testen met randgevallen in D2.3.
- **Sneller klaar (beide):** opdracht 7, plakken met `str()`.
- **Meer steun nodig:** bij opdracht 3 staat het programma in twee regels (eerst `input()`, dan `int()`), zoals op slide 13. De korte vorm van slide 14 hoeft niet.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Als je cijfers typt, geeft `input()` een getal | Voorspelt 30 op slide 3; vergeet `int()` in opdracht 3 | Slide 4, klik 1: de aanhalingstekens in het vakje |
| Het type hangt af van wat erin staat, niet van de aanhalingstekens | Antwoord B bij moment 1 | `4`, `"4"` en `4.0` naast elkaar op het bord, met `type()` |
| `int(x)` verandert het vakje `x` | Antwoord `16 9` bij moment 4; schrijft `int(leeftijd)` op een losse regel | Slide 13, klik 2: twee vakjes, het vakje tekst blijft gelijk |
| `+` betekent altijd optellen | Antwoord A bij moment 2 | Slide 10: wat `+` doet, hangt af van het type |
| Een kommagetal schrijf je met een komma | Typt `2,50` en krijgt een ValueError | Python schrijft een punt: `2.50` |
| `print` laat aanhalingstekens zien bij tekst | Schrijft `"88"` als uitvoer | In het vakje staan ze wel, op het scherm niet: vergelijk geheugen en uitvoer op slide 4 |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3 tot en met 7.
- Slide 4, 8, 10 en 13 hangen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
