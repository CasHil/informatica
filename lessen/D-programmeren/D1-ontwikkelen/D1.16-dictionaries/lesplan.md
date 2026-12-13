# Lesplan D1.16: Dictionaries: opzoeken op naam

| | |
| --- | --- |
| **Code** | D1.16 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: gegevens bewaren in een dictionary), B2 (datastructuren vergelijken: opzoeken met een index in een lijst tegenover opzoeken op sleutel in een dictionary), C3 (gegevens representeren in een geschikte datastructuur) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.15 Tekst als rij tekens |
| **Volgende les** | D1.17 Structuren in elkaar: een lijst van dictionaries |
| **Voorkennis** | een lijst maken, een element opvragen en veranderen met zijn index, de index begint bij 0, `append`, `len`, de `IndexError` (D1.13); met `for` door een lijst lopen (D1.14); variabelen als vakjes, eerst rechts uitrekenen en dan bewaren (D1.2); `input()` en `int()` (D1.3); `if` en `else` (D1.5); een foutmelding lezen: de laatste regel zegt wat er mis is (D1.1) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een dictionary met tekst als sleutels **schrijven** en voorspellen wat `d[sleutel]` oplevert (toepassen). Je laat het zien door de uitvoer van `print(prijzen["thee"])` op te schrijven.
2. met `d[sleutel] = waarde` een waarde **veranderen of een paar toevoegen** (toepassen). Je laat het zien door op te schrijven hoe de dictionary er daarna uitziet.
3. **uitleggen** waardoor een `KeyError` ontstaat en hoe `in` die voorkomt (begrijpen). Je laat het zien bij `punten["Yara"]`.

De doelen komen op slide 6, na de ontdekking: de klas schrijft eerst zelf op hoe je een naam en een cijfer bij elkaar houdt.

Vaste woorden: **dictionary**, **sleutel**, **waarde**, **paar**. Op de slides is een paar een laatje: op het laatje staat de sleutel, erin zit de waarde. Zeg "index" bij een lijst en "sleutel" bij een dictionary, en haal ze nooit door elkaar.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een index in een lijst | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Laat opzoeken in twee lijsten, laat één lijst verschuiven | Zoekt op, schrijft een betere manier op |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Voordoen: opzoeken | 7 | Laatjes: maken en opzoeken | Zegt de uitkomst voor de klik |
| 0:16 | Controle 2 | 8 | Wisbordvraag | Schrijft een letter op |
| 0:18 | Voordoen: toekennen | 9 | Laatjes: veranderen en toevoegen | Voorspelt wat er gebeurt |
| 0:22 | Controle 3 | 10 | Wisbordvraag | Schrijft een letter op |
| 0:24 | Voordoen: `KeyError` en `in` | 11 | Laatjes: een sleutel die niet bestaat | Voorspelt, kijkt |
| 0:28 | Controle 4 | 12 | Wisbordvraag | Schrijft een letter op |
| 0:30 | Begeleide inoefening | 13 | Doet 1a voor, laat dan los | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is 4 minuten (slide 7, 9 of 11). Na elk stuk volgt een wisbordvraag.

> **Loopt de les uit?** Sla op slide 7 de tweede opzoeking (klik 3 en 4) over en doe 1b klassikaal. Is dat niet genoeg, kort dan het zelfstandig werken in tot zes minuten: havo maakt opdracht 2, vwo opdracht 3. Sla slide 11 en 12 en het exit-ticket nooit over: zonder `in` lopen de programma's van D1.17 vast.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat print `namen[2]` bij `["Sam", "Noor", "Daan", "Yara"]`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (Daan).
- A (Noor): de leerling telt vanaf 1.
- C (Yara): telt vanaf 0, maar één te ver.
- D (foutmelding): denkt dat index 2 niet bestaat, of dat er een naam tussen de haken hoort.

Vraag daarna: "Welke index heeft Yara? Hoe weet je dat?" Index 3: je moet de lijst aflopen en tellen. Dat tellen is de eerste van de twee stappen op slide 3.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Bewaar een waarde bij zijn eigen naam, niet op een index | De woorden dictionary, sleutel, waarde |
| 1 | 7 | Accolades en paren `sleutel: waarde`; opzoeken met `d[sleutel]` | Iets veranderen |
| 2 | 9 | `d[sleutel] = waarde`: bestaat de sleutel, dan verandert de waarde, anders komt er een paar bij | Een paar weghalen (`del`, opdracht 7) |
| 3 | 11 | Een sleutel die niet bestaat geeft een `KeyError`; met `in` vraag je het eerst | `.get()`, `try` |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 5 niets over dictionaries.

1. Slide 3: twee lijsten, `namen` en `cijfers`. Wisbordje: "Welk cijfer heeft Daan? Hoeveel stappen kostte dat?" 5.5, in twee stappen. Klik 1 en 2 laten die stappen zien.
2. Klik 3: Noor gaat van school. Iemand haalt haar uit `namen` en vergeet `cijfers`. Wisbordje: "Welk cijfer geeft het programma nu voor Daan?" Klik 4: 8.0, het cijfer van Noor. Vraag: "Er komt geen foutmelding. Waarom is dat juist erg?"
3. Slide 4: tweetallen, één minuut: "Schrijf de gegevens zo op dat een naam en zijn cijfer nooit uit elkaar raken." Laat twee bordjes zien. Vraag: "Noor gaat weg. Wat streep je door?" Klik.
4. Slide 5: bewaar elke waarde bij zijn eigen naam. Nu pas de woorden dictionary, sleutel, waarde en paar.

**Verbinding:** op slide 5 haal je de vraag uit D1.15 terug: een telefoonnummer zoek je op naam. Op slide 7 zet je `namen[2]` naast `cijfers["Daan"]`: dezelfde haken, maar een index tegenover een sleutel.

## Voordoen (hardop denken)

Op slide 7, 9 en 11 staat dezelfde dictionary `cijfers` als rij laatjes. Eén klik per denkstap. Klopt een voorspelling niet, ga dan een klik terug en doe die stap nog eens met laatjes op het bord.

**Slide 7, 4 minuten: maken en opzoeken.** Je vaste vragen: "Welke sleutel staat tussen de haken?" en "Wat zit er in dat laatje?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Accolades. Elk paar is een sleutel, een dubbele punt en een waarde. Tussen de paren komma's." |
| 1 | "`cijfers["Daan"]`: tussen de haken staat geen index maar een sleutel. Ik zoek het laatje Daan." |
| 2 | "Daarin zit 5.5. Eén stap, en ik hoef niet te weten waar het laatje staat." |
| 3 | "`cijfers["Sam"]`: wat komt er op het scherm?" De klas zegt het. |
| 4 | "Welke sleutel? Sam. Wat zit erin? 6.5." |

**Slide 9, 4 minuten: veranderen en toevoegen.** Je vaste vraag: "Bestaat de sleutel al?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "`cijfers["Daan"] = 6.0`. Daan heeft een herkansing gemaakt. Wat gebeurt er met de laatjes?" |
| 1 en 2 | "Bestaat de sleutel Daan al? Ja. Dan komt de nieuwe waarde in de plaats van de oude." |
| 3 | "`cijfers["Tess"] = 7.5`. Bestaat Tess al? Nee. Een fout, of een nieuw laatje?" Laat de klas gokken. |
| 4 | "Python maakt een nieuw paar: Tess, 7.5." |
| 5 | "Een sleutel komt maar één keer voor. Toekennen is dus veranderen of toevoegen." |

**Slide 11, 4 minuten: de sleutel bestaat niet.**

| Klik | Wat je zegt |
| --- | --- |
| 0 | "`cijfers["Finn"]`. Finn zit niet in deze klas. Wat doet Python? Schrijf het op." |
| 1 | "Ik zoek het laatje Finn. Het is er niet." |
| 2 | "Python stopt met een KeyError. Key betekent sleutel. In D1.13 gaf een index die niet bestaat een IndexError; dit is hetzelfde soort fout." |
| 3 | "Daarom vraag ik het eerst: `if "Finn" in cijfers:`. Het antwoord is True of False. Hier False." |
| 4 | "Dus het blok onder else. Geen fout." |

Zeg na klik 2: "Toekennen aan een sleutel die er niet is, mag: dan komt hij erbij. Opzoeken met een sleutel die er niet is, mag niet."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Is `[6.5, 8.0, 5.5]` een dictionary, ja of nee? | Nee | 1 | Zet een lijst naast `cijfers` op het bord: rechte haken zonder sleutels tegenover accolades met paren |
| 2 | 8 | Wat print `prijzen["thee"]`? | A (2.0) | 1 | Stel samen de twee vragen bij `prijzen["tosti"]` |
| 3 | 10 | Hoe ziet `speler` eruit na twee toekenningen? | A (3 paren, levens is 2) | 2 | Slide 9, klik 1 tot en met 4 opnieuw |
| 4 | 12 | `if "Daan" in punten:` met een `else`: wat komt er op het scherm? | A (onbekend) | 3 | Speel het programma na met laatjes op het bord |
| 5 | 13 | Werkblad 1c: de uitvoer | `10 11` | 2 en 3 | Doe 1c samen op het bord |

Wat een fout antwoord betekent:

- Moment 1, Ja: de leerling ziet het verschil niet tussen een lijst (waarden op index) en een dictionary (paren van sleutel en waarde).
- Moment 2, B (thee): denkt dat je de sleutel terugkrijgt. C (2.5): pakt de eerste waarde. D (fout): verwacht een getal tussen de haken.
- Moment 3, B (twee keer levens): denkt dat toekennen altijd een paar toevoegt. C (levens is 5): telt op. D (fout): denkt dat een nieuwe sleutel niet mag.
- Moment 4, C (KeyError): ziet niet dat de opzoeking wordt overgeslagen. B (0): denkt dat een ontbrekende sleutel 0 is. D (Daan): leest de voorwaarde als een opdracht.
- Moment 5, KeyError: leest `voorraad["peer"] = 10` als opzoeken. `10 12`: vergeet de verandering uit 1b. Alleen `10`: denkt dat de laatste regel bij het `else`-blok hoort.

Bij moment 3 beschrijft de dictionary voor het eerst één ding. Zeg: "De sleutels zijn hier de eigenschappen van één speler." D1.17 begint met deze speler.

**Slide 13, 6 minuten: werkblad opdracht 1.**

- 1a teken en vul jij in op het bord; de klas zegt voor. Vraag bij elke regel: "Bestaat de sleutel al?"
- 1b in tweetallen: de een schrijft en zegt wat hij doet, de ander let op fouten. Help met een vraag ("Bestaat de sleutel al? Wat reken je eerst rechts uit?"), niet met het antwoord. Bij `appel`: eerst rechts uitrekenen (12 - 1), dan bewaren.
- 1c alleen. Daarna moment 5 op het wisbordje.

## Zelfstandig werken

**Slide 14, 10 minuten.** Begin pas als moment 4 en 5 goed gingen. Anders doe je 1c samen op het bord en kort je het zelfstandig werken in.

De slide zegt het al: havo maakt opdracht 2, dan 3a en 3b; vwo maakt opdracht 3, dan 5a en 5b. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | De voorraad bijhouden | samen | samen |
| 2 | vastzetting | Vijf voorspellingen, met een `KeyError` door een hoofdletter | in de les | overslaan |
| 3a en 3b | vastzetting | De kantine: programma testen en aanpassen met `in`, een product toevoegen | in de les | in de les |
| 3c tot 3e | verdieping | Het totaal; hoofdletters opvangen met `.lower()` | huiswerk | in de les of huiswerk |
| 4 | verdieping | Lijst of dictionary kiezen | huiswerk | huiswerk |
| 5a en 5b | verdieping | Stemmen tellen met een dictionary | extra | in de les |
| 5c | verdieping | Waarom de `if` met `in` nodig is | extra | huiswerk |
| 6 | verdieping | Met `for` door een dictionary: gemiddelde en hoogste | overslaan | huiswerk |
| 7 | synthese | Een overhoorprogramma | extra | extra |

Huiswerk havo is ongeveer 20 minuten, vwo ongeveer 25 minuten. Wie bij moment 4 of 5 fout had, maakt eerst met jou havo 2a of vwo 3a.

Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2 en 3a) of "Hoe controleer je dat?" (3b en 5). Wat je vaak ziet:

- Ronde haken in plaats van rechte: `prijzen("thee")`.
- Geen aanhalingstekens om de sleutel: Python zoekt dan een variabele `thee` en geeft een `NameError`.
- Een hoofdletter die niet klopt.
- Bij 3a de opzoeking vóór de `if`: dan komt de `KeyError` toch.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Op de slide staat `punten = {"Sam": 3, "Noor": 5}`, daarna `punten["Sam"] = 4` en `punten["Daan"] = 1`. Vier vragen op een briefje met naam:

1. Hoe ziet `punten` er nu uit? (doel 1 en 2, antwoord `{"Sam": 4, "Noor": 5, "Daan": 1}`)
2. `punten["Yara"]` opzoeken: wat gaat er mis, en hoe voorkom je dat? (doel 3)
3. De prijs per product: lijst of dictionary? (dictionary, want je zoekt op naam)
4. Wat snap je nog niet?

Na de les: vraag 1 goed … %, twee keer Sam … %. Vraag 2: `KeyError` met `in` … %, alleen `KeyError` … %. Vraag 3: dictionary … %. Heeft minder dan 80% vraag 1 goed, teken dan aan het begin van D1.17 de laatjes op het bord.

**Slide 16.** Vooruitblik: bij een naam hoort nu één waarde. Wat als je van elke leerling ook de klas wilt weten?

## Differentiatie havo/vwo

- **Havo:** een dictionary lezen, veranderen en aanvullen, en een `KeyError` voorkomen. Opdracht 2 en 3 horen bij de basis.
- **Vwo:** slaat opdracht 2 over en gebruikt de dictionary als gereedschap: tellen hoe vaak iets voorkomt (opdracht 5) en met een lus door een dictionary lopen (opdracht 6). Die lus is voor havo geen leerstof in deze unit.
- **Sneller klaar:** opdracht 7, een overhoorprogramma.
- **Meer steun nodig:** teken bij opdracht 2 en 3 eerst de laatjes, en stel bij elke regel de vraag: "Bestaat de sleutel al?"

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Dictionary | dictionary | Een verzameling paren die je opzoekt met een sleutel | `{"Sam": 6.5, "Noor": 8.0}` | Een lijst |
| Sleutel | sleutel | Het label waarmee je een waarde opzoekt; komt één keer voor | `"Daan"` in `cijfers["Daan"]` | Een index zoals `2` |
| Waarde | waarde | Wat bij een sleutel hoort en wat je terugkrijgt | `5.5` bij `"Daan"` | De sleutel zelf |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een dictionary heeft indexen | `cijfers[0]`; moment 2, D | Zet op slide 7 `namen[2]` naast `cijfers["Daan"]` | Op het laatje staat een sleutel, geen nummer; opdracht 2e | hypothese |
| Je krijgt de sleutel terug | Moment 2, B | Stel bij elke opzoeking de twee vragen | "Welke sleutel? Wat zit erin?" | hypothese |
| Toekennen voegt altijd een paar toe | Moment 3, B; twee keer Sam in het exit-ticket | Begin elke toekenning met "Bestaat de sleutel al?" | Slide 9, klik 1 en 2 | hypothese |
| Een ontbrekende sleutel heeft de waarde 0 | Moment 4, B | Laat slide 11 eerst voorspellen | Slide 11, klik 2: een `KeyError` | hypothese |
| Opzoeken maakt een sleutel aan | Voorspelt een nieuw laatje op slide 11 | Zeg het verschil tussen toekennen en opzoeken | Toekennen mag, opzoeken niet | hypothese |
| `in` kijkt ook naar de waarden | "ja" bij opdracht 2d | Zeg bij `in` steeds "sleutel" | `in` leest alleen de labels op de laatjes | hypothese |
| Hoofdletters maken niet uit | Opdracht 2c; `Cola` bij opdracht 3 | Laat 2c eerst voorspellen | Een sleutel moet teken voor teken gelijk zijn; opdracht 3e | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3, 5b, 6 en 7. Opdracht 1, 2, 4 en 5a zijn op papier.
- De laatste regel van een `KeyError` is in elke versie van Python 3 gelijk. Vanaf 3.11 staat er een extra regel met `~` en `^` onder het stuk code waar het misging.
- Python zet in een geprinte dictionary enkele aanhalingstekens om tekst: `{'Sam': 6.5}`. Dat betekent hetzelfde; het werkblad zegt het ook.
