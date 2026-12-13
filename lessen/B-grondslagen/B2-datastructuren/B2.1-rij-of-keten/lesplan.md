# Lesplan B2.1: Rij of keten: array en gekoppelde lijst

| | |
| --- | --- |
| **Code** | B2.1 |
| **Domein** | B Grondslagen, subdomein B2 Datastructuren |
| **Eindtermen** | B2 (abstracte datastructuren vergelijken op elegantie en efficiëntie: de rij (array) en de keten (gekoppelde lijst), vergeleken met stappen tellen als in B1.7) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B1.9 De kortste route: een algoritme op een graaf (voor vwo B1.10). Deze les leunt alleen op B1.7 |
| **Volgende les** | B2.2 Tupels en records |
| **Voorkennis** | een lijst maken, een element opvragen met een index (vanaf 0) en `len` (D1.13); een dictionary in een lijst en `["sleutel"]` (D1.16, D1.17); `None` als "niets" (D1.11); `for` met `range()` (D1.8); stappen tellen en de verdubbelproef: twee keer zoveel getallen, hoeveel keer zoveel werk (B1.7). Vwo, opdracht 5: een functie die een lijst verandert via zijn parameter (vwo-opdrachten D1.13 en D1.14), voor 5b `while` (D1.7), en voor 5c de klassen uit D1.26. Nieuw in 5b is de schrijfwijze `is not None` ("is niet niets"); het werkblad legt hem in één zin uit |

De klas kent uit B1.7 stappen tellen, het ergste geval en de verdubbelproef. Zeg "twee keer zoveel" en "blijft gelijk"; het woord "constant" kent B1.7 niet, dus dat laat je weg. Geen verwijderen, geen staartwijzer of dubbele wijzers (de regel "achteraan toevoegen kost n" is juist het punt), geen O-notatie en geen klassen voor havo.

Woorden in deze les: **rij** (vakterm **array**, wat een Python-lijst van binnen is), **keten** (vakterm **gekoppelde lijst**), **knoop**, **wijzer** en **kop**. **Index** is een plek in een rij. De nummers van het geheugen in de Python-code (slide 14) heten **vakjesnummer**, zodat niemand ze verwart met de plaats in de keten.

De telregels staan bovenaan het werkblad: een vakje of knoop bekijken, een element verplaatsen of neerzetten, een knoop maken en een wijzer aanpassen kosten elk 1 stap. De rij heeft achteraan altijd nog een leeg vakje; de keten heeft alleen een kop.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een keten met knopen, wijzers en een kop **tekenen** en er een knoop in invoegen, voorin of na een gegeven knoop, met de wijzers in de goede volgorde (toepassen). Je laat het zien door de keten na het invoegen te tekenen.
2. de stappen **tellen** voor opvragen op index, voorin invoegen en achteraan toevoegen, in een rij en in een keten, en **voorspellen** wat er gebeurt als n twee keer zo groot wordt (toepassen). Je laat het zien door de stappen bij n = 1000 en n = 2000 in te vullen.
3. bij een taak een rij of een keten **kiezen** en die keuze met stappen **verdedigen** (evalueren). Je laat het zien in één zin met het aantal stappen.

Waarom het ertoe doet: geen structuur wint overal, en de keuze bepaalt of een programma snel blijft bij 100 000 namen. Dat is eindterm B2: vergelijken op efficiëntie en elegantie. De doelen komen op slide 9, na de ontdekking.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis en overzicht | 2, 3 | Wisbordvraag over het laatste element, dan de unit | Schrijft een letter op |
| 0:03 | Ontdekken | 4 tot 8 | Yara dringt voor, de keten, het vijfde element zoeken | Voorspelt elk getal, tekent met de buur |
| 0:13 | Leerdoelen | 9 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg en controle 1 | 10, 11 | Knoop, wijzer en kop; wisbordvraag | Schrijft een letter op |
| 0:17 | Voordoen en controle 2 | 12, 13 | Mila invoegen na Noor, hardop; wisbordvraag | Telt mee |
| 0:22 | Uitleg | 14 | De keten in Python | Volgt de wijzers |
| 0:25 | Uitleg en controle 3 | 15, 16 | Dezelfde taken bij n = 1000 en 2000 | Voorspelt elk getal |
| 0:29 | Controle 4 | 17 | Welke structuur past bij een taak? | Schrijft een letter op |
| 0:31 | Begeleide inoefening | 18 | Opdracht 1a tot en met 1c: ik, wij, jij | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 19 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 20, 21 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 4 minuten, waarin de klas meetelt.

> **Loopt de les uit?** Sla slide 14 over en loop `pak` op het bord na; de code staat in opdracht 4. Is dat niet genoeg, kort dan het zelfstandig werken in tot 7 minuten en geef opdracht 3c mee als huiswerk. Sla controle 4 en het exit-ticket nooit over: daar zit doel 3.

## Voorkennis activeren

**Slide 2, 3 minuten.** `print(lijst[len(lijst) - 1])` bij een lijst van vijf namen. Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (Lars). `len` is 5, de laatste index is 4.
- A (Eva): telt vanaf 1. C (Sam): weet niet wat de index doet. D: gebruikt `len(lijst)` zelf als index, de `IndexError` uit D1.13.
- Zeg erbij: "Python springt hier in één keer naar vakje 4." Zeg nog niet waarom dat kan.
- Vraag mondeling: "Lineair zoeken kost bij 1000 namen 1000 vergelijkingen. Hoeveel keer zoveel bij 2000?" Twee keer zoveel. Wie "één erbij" zegt, haalt binair zoeken (B1.3) erdoor; dat komt terug bij controle 3.

**Slide 3, binnen dezelfde 3 minuten.** Het overzicht van unit B2: elke manier om gegevens te bewaren past bij andere taken, en we vergelijken ze door stappen te tellen. Verklap de ontdekking niet.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 8 | Wat de rij snel kan, is traag in de keten, en andersom | Geen namen, geen code |
| 1 | 10 | De bouwstenen: knoop, wijzer, kop | Geen dubbele wijzers, geen staartwijzer |
| voordoen | 12 | Invoegen na een knoop: eerst zoeken, dan twee wijzers in de goede volgorde | Geen verwijderen |
| 2 | 14 | Een keten in Python: een lijst van dictionaries, met vakjesnummers als wijzer | Geen klassen voor havo |
| 3 | 15 | Dezelfde taken bij n = 1000: het verschil wordt groot | Geen O-notatie |

**Slides 4 tot 8, 10 minuten: ontdekken.** Laat bij elke slide eerst voorspellen op het wisbordje.

1. Slide 4 (2 minuten): "Yara dringt voor. Hoeveel namen schuiven op?" Na de klik: vijf, plus Yara neerzetten is zes stappen.
2. Slide 5 (2 minuten): "Kan Yara voorin zonder dat iemand opschuift?" Tweetallen tekenen een idee. Zeg niets over pijlen. Loopt een tweetal vast, vraag dan: "Wat als elke naam wist wie er na hem komt?"
3. Slide 6 (2 minuten): de keten. Vergelijk met wat de klas tekende. Twee stappen, en niemand verhuist.
4. Slide 7 (3 minuten): "Zoek het vijfde element." De rij springt: één stap. De keten loopt vijf knopen langs.
5. Slide 8 (1 minuut): een leerling zegt de ontdekking in eigen woorden. Noem dan pas de woorden array en gekoppelde lijst.

**Slide 15, 2 minuten.** Zet rij en keten naast elkaar: wat de een in één stap doet, kost de ander n stappen. Dat is de verdubbelproef van B1.7, nu voor twee structuren.

## Voordoen (hardop denken)

**Slide 12, 4 minuten: Mila invoegen na Noor.** Eén klik per denkstap; de klas telt mee.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst de rij. Mila moet in vakje 2, daar staat Daan. Daan moet opschuiven, en Eva ook, anders overschrijf ik haar. Dus van achteren: Lars, Eva, Daan. Drie stappen." |
| 2 | "Vakje 2 is vrij. Mila erin. Vier stappen." |
| 3 | "Nu de keten. Ik heb alleen de kop. Mila moet achter Noor. Ik begin bij Sam. Stap 1." |
| 4 | "Dit is Noor. Stap 2." |
| 5 | "Een nieuwe knoop voor Mila. Haar wijzer wijst naar Daan. Stap 3." |
| 6 | "Pas nu wijst Noor naar Mila. Stap 4. Eerst Mila naar Daan, dan Noor naar Mila, anders ben ik Daan kwijt." |

Slotzin: "Vier tegen vier. In het midden wint niemand: de rij moet opschuiven, de keten moet zoeken."

**Slide 14, 3 minuten: de keten in Python.** Klik 1: "Sam staat in vakje 0, zijn wijzer is 2. In vakje 2 staat Noor, die wijst naar 1: Daan. Daan wijst naar 3: Eva. Eva wijst naar `None`: het einde." Teken de pijlen mee op het bord. Klik 2: "`pak(geheugen, 0, 3)` loopt langs 0, 2, 1, 3. Daar staat Eva." Vraag: "En `pak(geheugen, 0, 2)`?" Daan.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat, met een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 11 | Je hebt alleen de kop. Hoeveel knopen bekijk je om Eva te vinden? | C (4) | 1, 2 | Slide 7 opnieuw, de klas telt mee |
| 1b | 11 | Namen op briefjes, en op elk briefje staat wie er daarna komt. Is dat een rij? (ja of nee) | Nee | 1 | Herhaal: in een rij liggen de elementen naast elkaar in vakjes; wijzers horen bij een keten |
| 2 | 13 | Wat gaat mis als Noor eerst naar Mila wijst? | A (de rest van de keten is kwijt) | 1 | Slide 12, klik 5 en 6 andersom; de klas zegt wat er gebeurt |
| 2b | 13 | Index 3 van een rij. Is dat een wijzer? (ja of nee) | Nee | 1 | Herhaal: een wijzer zegt welke knoop er na deze komt; een index is een plek in de rij |
| 3 | 16 | Rij van 1000: voorin invoegen kost 1001 stappen. En bij 2000? | D (2001) | 2 | Rijen van 4 en 8 op het bord, tel de verplaatsingen |
| 4 | 17 | 1000 berichten, nieuwste voorin, je leest de eerste tien: welke structuur? | B (keten, voorin is 2 stappen) | 3 | Schrijf per structuur beide taken uit: invoegen en lezen |
| 4b | 17 | Een rij met een leeg vakje achteraan. Is dat een keten? (ja of nee) | Nee | 3 | Herhaal: een keten bestaat uit knopen met wijzers; een leeg vakje is gewoon ruimte in een rij |
| 5 | 18 | Opdracht 1c: Mo achteraan | rij 1, keten 7 | 1, 2 | Opdracht 1c samen op het bord |

Wat een fout antwoord betekent:

- Moment 1b, ja: de leerling ziet een rij overal waar namen bij elkaar staan.
- Moment 2b, ja: de leerling ziet een wijzer als een plaatsnummer.
- Moment 4b, ja: de leerling noemt elke lijst met een staart een keten.
- Moment 1: B (3) telt de wijzers in plaats van de knopen; A (1) denkt aan een rij; D (5) loopt door tot Lars.
- Moment 2: C (de volgorde maakt niet uit) ziet de wijzers als losse dingen; laat het op papier proberen met één potlood. B of D: leest de vraag niet goed.
- Moment 3: A (1002) denkt aan "één erbij" zoals bij binair zoeken. B (1001) denkt dat het gelijk blijft; dat geldt voor de keten. C (4002) denkt kwadratisch.
- Moment 4: A kijkt alleen naar het lezen en vergeet het invoegen. D denkt dat je in een keten kunt springen.
- Moment 5: rij 6 of keten 2 kopieert 1b; achteraan heeft de rij nog een leeg vakje, en de keten moet eerst het einde zoeken. Keten 5 of 6 vergeet de nieuwe knoop of de wijzer van Lars.

**Slide 18, 5 minuten: werkblad opdracht 1a tot en met 1c.**

- 1a, ik doe: index 3 opvragen. "Rij: één stap. Keten: Sam, Noor, Daan, Eva: vier stappen." Wijs de knopen aan.
- 1b, wij doen: Yara voorin, in tweetallen, 2 minuten. Rij 6, keten 2.
- 1c, jij doet: Mo achteraan, alleen. Na 2 minuten op het wisbordje (moment 5). Rij 1, keten 7.

1d en 1e zijn huiswerk: Mo na Eva, met de wijzers in de goede volgorde (rij 2, keten 6).

## Zelfstandig werken

**Slide 19, 10 minuten.** Begin pas als moment 3, 4 en 5 goed gingen. Ging moment 5 slecht, doe dan 1c eerst klassikaal en geef havo opdracht 3 mee als huiswerk.

Op de slide staat:

- Havo: opdracht 2, 3, 4a en 4b. Vwo: opdracht 2, 3, 5a, 5b en 5c.
- Alleen, op papier. De eerste twee minuten zonder hulp.
- Vast? Eerst je buur, dan ik.
- Klaar? Opdracht 7, met de computer.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1d, 1e | Mo na Eva: wijzers en stappen | huiswerk | huiswerk |
| 2 | Stappen bij n = 1000 en n = 2000 | in de les, 4 min. | in de les, 3 min. |
| 3 | Kiezen in drie situaties | in de les, 3 min. | in de les, 2 min. |
| 4a, 4b | `pak` volgen en de keten tekenen | in de les, 3 min. | huiswerk |
| 4c tot en met 4f | Index van Eva, de foutmelding, Mo voorin, Mo na Daan | huiswerk | huiswerk |
| 5a tot en met 5c | `voorin` en `lengte` schrijven, stappen van `lengte` | overslaan | in de les, 5 min. |
| 5d | De keten als klasse (D1.26) | overslaan | extra |
| 6 | Waarom `append` gemiddeld een vast aantal stappen kost | overslaan | huiswerk |
| 7 | Tijd meten: `insert(0, …)` tegen `append` | extra | extra |

Vwo maakt 4a en 4b thuis, omdat 5a tot en met 5c dezelfde code gebruiken. Loop eerst langs wie bij moment 2 of 3 twijfelde. Wie bij moment 3, 4 of 5 onder de 80% zat, begint met jou aan opdracht 2a. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 2 en 4) of "Wat is je volgende stap?" (opdracht 3 en 5).

## Afsluiting (exit-ticket)

**Slide 20, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur. Lees de vragen voluit voor.

1. Teken Yara voorin bij `kop → Sam → Noor`. (doel 1: een knoop Yara wijst naar Sam en de kop wijst naar Yara; Sam en Noor veranderen niet)
2. Bij 500 namen: hoeveel stappen kost een nieuwe naam voorin, in de rij en in de keten? (doel 2: rij 501, keten 2)
3. Index 300 opvragen, er wordt nooit ingevoegd: rij of keten, en waarom? (doel 3: de rij, één stap tegen 301)

Noteer na de les per vraag het percentage goed. Heeft minder dan 80% vraag 2 goed, laat dan aan het begin van de volgende les slide 6 zien en laat de stappen opnieuw tellen.

**Slide 21, 1 minuut.** Vooruitblik op B2.2: hoe bewaar je één ding met meerdere eigenschappen, zoals een leerling met naam, klas en cijfer?

## Differentiatie havo/vwo

- **Havo:** tellen met plaatjes en tabellen. De Python-keten wordt gelezen en met een spoortabel gevolgd, niet geschreven.
- **Vwo:** zelf `voorin` en `lengte` schrijven (opdracht 5). Opdracht 6 laat zien waarom `append` ondanks het kopiëren gemiddeld een vast aantal stappen kost, zonder O-notatie.
- **Sneller klaar:** opdracht 7 meet met `time.perf_counter()` dat `insert(0, …)` bij twee keer zoveel namen ongeveer vier keer zo lang duurt en `append` twee keer zo lang. Vwo kan ook 5d maken.
- **Meer steun nodig:** laat de tekening bij opdracht 1 ernaast liggen en vul bij opdracht 2 de kolom voor n = 1000 samen in.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Rij | rij (array) | Alle elementen naast elkaar in vakjes met een index | Een Python-lijst | Briefjes die naar elkaar wijzen |
| Keten | keten (gekoppelde lijst) | Elk element in een eigen knoop, vast aan de volgende met een wijzer | `kop → Sam → Noor` | Een rij met een leeg vakje achteraan |
| Wijzer | wijzer | Zegt waar de volgende knoop staat | `"volgende": 2` | De index van een vakje in een rij |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een keten is altijd sneller, want er schuift niets | Kiest bij opdracht 3 steeds de keten | Laat slide 7 eerst voorspellen | Slide 7: het vijfde element kost vijf stappen | hypothese |
| In een keten kun je naar een index springen | A bij moment 1 | Zeg dat je alleen de kop kent (slide 10) | Slide 10 opnieuw | hypothese |
| Je telt de wijzers in plaats van de knopen | B bij moment 1, keten 3 bij 1a | Lees de telregels hardop voor opdracht 1 | Een knoop bekijken is een stap | hypothese |
| De volgorde van de wijzers maakt niet uit | C bij moment 2 | Zeg bij slide 12, klik 6: "let op de volgorde" | Op papier met één potlood | hypothese |
| Invoegen in een keten kost altijd twee stappen | Zegt dit bij Mila na Noor | Slide 12: eerst zoeken, dan de wijzers | Alleen voorin is het twee | hypothese |
| Het vakjesnummer is de plaats in de keten | Zegt dat Noor op plek 1 staat | Zeg "vakjesnummer", niet "plek" | Slide 14: Noor staat in vakje 2, maar is de tweede | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 7 en voor wie opdracht 4 en 5 wil uitproberen. `lijst.insert(0, x)` is nieuw; het werkblad legt het in één zin uit.
- De foutmelding bij opdracht 4d is `TypeError: list indices must be integers or slices, not NoneType`. In Python 3.10 en ouder ontbreken alleen de `^^^^`-tekens in de traceback.
- Slide 4, 6, 7, 10, 12 en 15 zijn animaties: vooruit en terug klikken geeft steeds hetzelfde beeld.
- Bron: CPython maakt een vol geraakte lijst ongeveer een achtste groter, niet twee keer zo groot (`list_resize` in `Objects/listobject.c`). Opdracht 6 rekent met verdubbelen; het gemiddelde per `append` blijft in beide gevallen een vast getal.
