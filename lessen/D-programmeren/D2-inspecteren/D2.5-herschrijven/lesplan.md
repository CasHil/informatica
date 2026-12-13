# Lesplan D2.5: Herschrijven, zelfde gedrag, betere code

| | |
| --- | --- |
| **Code** | D2.5 |
| **Domein** | D Programmeren, subdomein D2 Inspecteren en aanpassen |
| **Eindtermen** | D2 (structuur en werking van gegeven programmacomponenten uitleggen, en ze aanpassen na evaluatie: de structuur verbeteren zonder de werking te veranderen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Opus 5.5; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D2.4 Andermans code aanpassen |
| **Volgende les** | D2.6 Elkaars code beoordelen |
| **Voorkennis** | opknappen zonder dat de uitvoer verandert: namen, constanten, commentaar, volgorde (D1.20); een functie die `True` of `False` teruggeeft (D1.19); een vergelijking geeft zelf `True` of `False` (D1.5); testgevallen en `assert` (D2.3); verkennen, de plek zoeken, de tests als vangnet, een test alleen aanpassen als de wens de eis verandert (D2.4); het zoekgebied (D1.23); het zwembadprogramma van Sam (D2.4) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. van een verandering **onderscheiden** of het herschrijven is (de code verandert, het gedrag niet, de tests blijven gelijk) of een wens (het gedrag verandert, een test verandert mee) (analyseren). Je laat het zien bij controle 1 en exit-ticket vraag 1.
2. een stuk code dat op meer plekken staat in één functie **zetten**, en die functie op elke plek aanroepen (toepassen). Je laat het zien bij controle 4, opdracht 1 en exit-ticket vraag 2.
3. in kleine stappen **herschrijven**: vóór de eerste stap het vangnet nakijken, na elke stap alle tests uitvoeren, en bij een test die mislukt de laatste stap terugdraaien (toepassen). Je laat het zien bij controle 2 en 3, opdracht 2 en exit-ticket vraag 3.

De doelen komen op slide 6, na de puzzel met de vier twaalven: de klas merkt eerst zelf dat dubbele code een wens gevaarlijk maakt.

Vaste woorden: **herschrijven** is de code veranderen zonder het gedrag te veranderen (noem één keer "refactoren"). **Gedrag** is wat het programma doet bij elke invoer. **Dubbele code** is hetzelfde stuk code op meer plekken. Een **stap** is één kleine verandering waarna je alle tests uitvoert. **Terugdraaien** is de laatste stap ongedaan maken met Ctrl+Z. In D1.20 heette herschrijven "opknappen" en vergeleek de klas de uitvoer met het oog; nu zijn de tests het bewijs. Op de slides is een test die slaagt groen en een test die mislukt rood.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over opknappen in D1.20 | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | De kindergrens naar 13: twee pogingen | Zoekt de regels op het werkblad |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: herschrijven of wens | 7 | Zet de twee naast elkaar | Zegt wat er met de tests gebeurt |
| 0:14 | Controle 1 | 8 | Wisbordvraag: welke is herschrijven? | Schrijft een letter op |
| 0:16 | Voordoen: in kleine stappen | 9 | Zet de kindertest stap voor stap in een functie | Voorspelt na elke stap de tests |
| 0:23 | Controle 2 | 10 | Wisbordvraag: wat na één stap? | Schrijft een letter op |
| 0:25 | Voordoen: terugdraaien | 11 | Een stap gaat mis: Ctrl+Z en opnieuw | Zegt waar de fout zit |
| 0:28 | Controle 3 | 12 | Wisbordvraag: een test mislukt, wat eerst? | Schrijft een letter op |
| 0:30 | Begeleide inoefening, controle 4 | 13 | Doet 1a voor, laat dan los | Opdracht 1 |
| 0:36 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 7 minuten, en de klas zegt bij klik 3, 4 en 5 "groen" of "rood".

> **Loopt de les uit?** Laat op slide 4 de poging van Daan (klik 3) weg; die vraag komt terug in opdracht 3c. Is dat niet genoeg, vertel slide 11 in twee zinnen en kort het zelfstandig werken in tot 7 minuten; stap 6 tot en met 8 van opdracht 2 worden dan huiswerk. Sla controle 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** In D1.20 controleerde je na elke stap van het opknappen één ding. Wat? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (dezelfde uitvoer bij dezelfde invoer).
- B (korter): denkt dat opknappen inkorten is.
- C: noemt één van de vijf vragen in plaats van de controle bij elke stap.
- D (sneller): denkt aan de computer; opknappen is voor de lezer.

Vraag daarna: "Hoe controleerde je dat in D1.20? En sinds D2.3?" Met het oog; nu met asserts. Schrijf op het bord `def is_groot(x):` met `return x > 10` en vraag: "Wat geeft `is_groot(12)`? En `is_groot(10)`?" `True` en `False`. Wie "niets" zegt, denkt dat een vergelijking alleen in een `if` iets doet; loop de functie dan eerst samen na.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Wat op meer plekken staat, vergeet je bij een wens op één plek | Een naam, een oplossing |
| 1 | 7 | Herschrijven: de code verandert, het gedrag en de tests niet | Nieuwe wensen tijdens het herschrijven |
| 2 | 9 | Dubbele code naar één functie: vangnet, functie met tests, dan elke plek apart | Alles in één keer; klassen |
| 3 | 11 | Mislukt een test, draai de laatste stap terug | Versiebeheer; de debugger |

**Slides 3 tot 5, 7 minuten.** Zeg tot slide 5 niets over herschrijven.

1. Slide 3: het programma van Daan staat op het werkblad; alle tests slagen. De wens: kinderen tot 13 jaar betalen 4 euro. Eén minuut alleen: Ontdekken a. Op het wisbordje de regelnummers. Turf, zonder te zeggen wat goed is.
2. Slide 4, klik 1: Noor veranderde regel 5 en 35, en de test op regel 55. Alles groen. Vraag: "Klaar?"
3. Klik 2: Ben van 12 komt zwemmen. Op de bon staat `Ben kind 4`, maar `Aantal kinderen: 0`. Vraag: "Welke regel vergat Noor? Waarom zag geen test het?"
4. Klik 3: Daan veranderde alle vier de twaalven. Weer groen, maar een groep van 13 krijgt geen melding meer. Regel 32 gaat over groepen.
5. Een leerling zegt wat er bij allebei misging. Dan slide 5.

**Slide 7, 3 minuten.** Links de wens uit D2.4, rechts herschrijven.

- "Vorige les bouwde ik een wens. Het programma ging iets anders doen, en er kwam een test bij."
- Klik: "Nu verander ik de code, maar het programma doet precies hetzelfde. Dat heet herschrijven. De tests verander ik niet; ze moeten na elke stap allemaal slagen."
- "In D1.20 vergeleek je de uitvoer met je oog. Nu doet de computer dat, met alle tests tegelijk."

**Verbinding:** herschrijven is het opknappen uit D1.20, met de tests uit D2.3 als bewijs. De wens uit D2.4 is het tegenovergestelde: daar verandert het gedrag wel.

## Voordoen (hardop denken)

**Slide 9, 7 minuten.** De vraag "is dit een kind?" staat drie keer in het programma. Eén klik is één stap. Stel jezelf steeds twee vragen: "Wat is de kleinste stap die ik nu kan zetten?" en "Zijn de tests nog groen?" Vóór klik 3, 4 en 5 zegt de klas "groen" of "rood".

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Drie keer `< 12`, drie keer dezelfde vraag. Eerst het vangnet: alle tests slagen." |
| 1 | "Is alles wat ik aanraak getest? `tk` niet bij 12. Ik zet er eerst een test bij: Ben van 12, verwacht 0 kinderen." |
| 2 | "De nieuwe functie `is_kind`, met twee tests: 11 is een kind, 12 niet. Nog niemand roept hem aan. Groen." |
| 3 | "Eén plek: in `prijs` wordt het `if is_kind(leeftijd):`. Alle tests. Groen." |
| 4 | "Dan `tk`: `is_kind(p["leeftijd"])`. Alle tests. Groen." |
| 5 | "Dan de bon. Groen. De vraag staat nu op één plek." |
| 6 | "Nu de wens: één regel, 12 wordt 13. Dat is geen herschrijven meer, dus tests over 12 veranderen mee." |

Haakt een leerling af, ga dan een klik terug en laat de klas voorspellen wat de tests doen.

**Slide 11, 3 minuten.**

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Een andere keer. In `tk` typ ik snel `is_kind(p)`. Rood: een TypeError." |
| vóór 1 | "Waar zit de fout? Vóór deze stap was alles groen. Het zoekgebied is die ene regel." |
| 1 | "Ik repareer niet in code die rood is. Ctrl+Z: alles groen." |
| 2 | "Dezelfde stap opnieuw. `is_kind` wil een leeftijd, geen hele persoon. Groen." |

Sluit af met: "Kleine stappen zijn niet traag. Grote stappen zijn traag, want dan zoek je een fout in alles tegelijk."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welke verandering is herschrijven? | C (`tk` heet voortaan `tel_kinderen`) | 1 | Slide 7: bij elke optie "verandert er een test?" |
| 1b | 8 | De kindergrens gaat van 12 naar 13. Is dat herschrijven, ja of nee? | Nee | 1 | Slide 7: de wens verandert het gedrag, dus een test verandert mee |
| 2 | 10 | `prijs` gebruikt nu `is_kind`. Wat doe je nu? | B (alle tests uitvoeren) | 3 | Slide 9, klik 3 en 4 |
| 2b | 10 | Je laat drie plekken tegelijk `is_kind` aanroepen en voert daarna de tests uit. Is dat één stap, ja of nee? | Nee | 3 | Slide 9: één plek per stap, daarna alle tests |
| 3 | 12 | Na je vierde stap mislukt een test. Wat eerst? | C (de laatste stap terugdraaien) | 3 | Slide 11, klik 1 |
| 4 | 13 | Schrijf regel 37 op met `is_senior` | `elif is_senior(persoon["leeftijd"]):` | 2 | Slide 9, klik 4: wat wordt het argument? |

Wat een fout antwoord betekent:

- Moment 1, A of D: ziet elke verandering als herschrijven. Vraag: "Moet er een test veranderen?" B: het programma doet iets nieuws, dus het gedrag verandert.
- Moment 1b, ja: de leerling denkt dat elke verandering van de code herschrijven is. Moment 2b, ja: de leerling denkt dat een stap alles tegelijk mag aanraken.
- Moment 2, A: wil drie plekken tegelijk. C: dan staat de vraag er weer twee keer. D: ziet tests als iets wat in de weg zit.
- Moment 3, A: vergeet dat het vóór de laatste stap groen was. B: de test heeft gelijk. D: dan stapelen de fouten op.
- Moment 4, `is_senior(persoon)`: dezelfde fout als op slide 11. `is_senior >= 65`: ziet de functie als een getal.

**Slide 13, 6 minuten: werkblad opdracht 1, op papier.**

1. 1a schrijf je op het bord; de klas zegt voor: `return leeftijd >= 65`.
2. 1b in tweetallen: het paar 64 en 65.
3. 1c alleen. Regel 37 op het wisbordje (moment 4).
4. Wie klaar is, maakt 1d; de rest doet dat bij het zelfstandig werken.

## Zelfstandig werken

**Slide 14, 9 minuten.** Begin pas als moment 4 goed ging; schrijf anders regel 7 en 37 samen op het bord. De eerste twee minuten werkt iedereen alleen. Wie bij moment 4 fout zat, doet opdracht 2 met jou, eerst alleen `is_kind`.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2 | `is_kind` en `is_senior` invoeren, stap voor stap, met logboek | in de les | in de les |
| 3 | Namen, constanten, en een getal met twee betekenissen | 3a tot en met 3c huiswerk | huiswerk |
| 4 | Een dubbele aanroep, en wanneer je stopt | extra | 4a en 4b in de les, rest huiswerk |
| 5 | De wens in de herschreven versie | huiswerk | huiswerk |
| 6 | Je eigen practicumprogramma herschrijven | extra | extra |

Havo is de hele tijd bezig met opdracht 2; wie `is_senior` niet af heeft, maakt het thuis. Huiswerk: havo ongeveer 20 minuten, vwo ongeveer 30 minuten, met een computer. Zonder computer kan opdracht 2 op papier: schrijf na elke stap de veranderde regel op en spoor één test.

Loop eerst langs wie bij moment 4 `is_senior(persoon)` schreef. Vraag: "Was het groen voor je begon?", "Wat was je laatste stap?" en "Moest je een test veranderen? Dan was het geen herschrijven."

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Twee functies van een fietsverhuur met bijna dezelfde regels. Drie vragen op een briefje met naam, inleveren bij de deur.

1. Welke verandering is herschrijven, en waarom? (a) De korting vanaf 7 dagen wordt 6 euro. (b) De bijna dubbele regels gaan naar één functie `huur(dagen, dagprijs)`. (doel 1: b, het gedrag en de tests blijven gelijk)
2. Schrijf `huur(dagen, dagprijs)` en de nieuwe regel in `huur_fiets`. (doel 2: `huur` met `if dagen >= 7: return dagen * dagprijs - 5` en anders `return dagen * dagprijs`; in `huur_fiets` wordt het `return huur(dagen, 8)`)
3. Drie stappen: `huur` maken, `huur_fiets` laten aanroepen, `huur_step` laten aanroepen. Wanneer voer je de tests uit? (doel 3: vóór de eerste stap en na elke stap)

Is minder dan 80% goed bij vraag 3, begin D2.6 dan met de wisbordvraag: "Wanneer voer je de tests uit als je iets verandert?"

**Slide 16, 1 minuut.** "Je kunt nu code lezen, fouten zoeken, testen, aanpassen en herschrijven. Maar wat is goede code? Volgende les beoordeel je elkaars practicumprogramma."

## Differentiatie havo/vwo

- **Havo:** één stuk dubbele code naar een functie, met een logboek (opdracht 2). Namen en het getal met twee betekenissen (3a tot en met 3c) zijn huiswerk.
- **Vwo:** daarna een dubbele aanroep met een dictionary (opdracht 4), en thuis de vraag wanneer herschrijven niets meer oplevert (4d).
- **Sneller klaar:** opdracht 6. Dat programma wordt volgende les door klasgenoten beoordeeld.
- **Meer steun nodig:** bij opdracht 2 alleen `is_kind`, met de regels van slide 9 als voorbeeld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Code veranderen zonder ander gedrag | herschrijven | De code verandert, het gedrag en de tests blijven gelijk | Drie keer `< 12` vervangen door `is_kind` | De kindergrens naar 13 |
| Wat het programma erbij moet kunnen | wens | Het gedrag verandert, dus een test verandert mee | Kinderen tot 13 betalen 4 euro | Een functie `is_kind` maken |
| Eén kleine verandering | stap | Eén verandering, daarna alle tests | Alleen `prijs` laat `is_kind` aanroepen | Drie plekken tegelijk |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Herschrijven is elke verandering aan code | Moment 1, A of D | Wens en herschrijven naast elkaar (slide 7) | "Verandert er een test?" | hypothese |
| Alle tests slagen, dus het is goed | Vindt de poging van Noor klaar | Eerst laten voorspellen (slide 4) | Slide 4, klik 2; slide 9, klik 1 | hypothese |
| Hetzelfde getal is dezelfde constante | Vervangt ook de 12 op regel 32 | Vraag waarom regel 32 er niet bij hoort | Slide 4, klik 3; opdracht 3c | hypothese |
| Kleine stappen kosten te veel tijd | Moment 2, A | "Groen of rood?" na elke stap (slide 9) | Slide 11: in tien seconden terug | hypothese |
| Bij een rode test ga je zoeken | Moment 3, A | Vóór de stap was het groen (slide 11) | Terugdraaien | hypothese |
| Een test die in de weg zit, pas je aan | Moment 2, D; moment 3, B | Bij herschrijven veranderen tests niet (slide 7) | Alleen een wens verandert een test | hypothese |
| Meer functies is altijd beter | Maakt een functie voor elke regel | Noem opdracht 4d bij slide 9 | Opdracht 4d | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- [`zwembad2.py`](zwembad2.py): zet het klaar waar de leerlingen bestanden ophalen. Laat de leerlingen het bij binnenkomst openen; daarna gaat het scherm omlaag tot het zelfstandig werken.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Computers met Python 3 voor opdracht 2.
- Slide 4, 9, 11 en 13 zijn animaties. Je kunt erin terugklikken of naar een slide springen: het beeld blijft hetzelfde.
- De `TypeError` op slide 11 (`'<' not supported between instances of 'dict' and 'int'`) is in elke versie van Python 3 gelijk; vanaf 3.11 staan er dakjes onder (nagelopen met 3.13 op 6 december 2026).
