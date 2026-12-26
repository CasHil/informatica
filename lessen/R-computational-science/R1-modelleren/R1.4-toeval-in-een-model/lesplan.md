# Lesplan R1.4: Toeval in een model

Sam fietst langs vijf stoplichten. Hoe lang staat hij stil? Iedereen gooit met een dobbelsteen en krijgt een andere rit. Niemand kan de volgende voorspellen. Maar zet je duizend ritten naast elkaar, dan verschijnt er een vaste vorm. De leerlingen leren een kans in Python op te schrijven, snappen waarom je een model met toeval vaak herhaalt en zorgen dat een ander precies dezelfde uitkomst krijgt.

| | |
| --- | --- |
| **Code** | R1.4 |
| **Domein** | R Computational science, subdomein R1 Modelleren |
| **Eindtermen** | R1 (aspecten van een andere wetenschap modelleren in computationele termen: een model met toeval), R2 (modellen en simulaties bouwen en gebruiken: een simulatie herhalen), D1 (programmacomponenten ontwikkelen: `random`, een functie met een lus) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R1.3 Een model laten lopen: stap voor stap in de tijd |
| **Volgende les** | R2.1 Een epidemie simuleren |
| **Voorkennis** | `random.randint` en `import random` (D1.9, D1.21), `for` met `range` en een totaal opbouwen (D1.8), functies met `return` (D1.10, D1.11), constanten bovenaan het programma (D1.20); model, aanname, simulatie en instelling (R1.1); toestand en modelregel (R1.2); een lus die een toestand stap voor stap bijwerkt (R1.3) |

**De woorden van thema R in dit model.** `wachten` is de toestand, `if random.random() < KANS_ROOD: wachten = wachten + 1` de modelregel, en `KANS_ROOD`, `LICHTEN` en `RITTEN` zijn de instellingen. "Elk licht is rood met kans 1/3 en de lichten beïnvloeden elkaar niet" is een aanname. De lus loopt over lichten, niet over tijd: toeval is de enige nieuwe stof.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een gebeurtenis met een gegeven kans in Python **schrijven** met `random.random() < kans` (toepassen). Je laat het zien bij controle 1 en 2 en exit-ticket vraag 1.
2. **uitleggen** waarom je een model met toeval vaak herhaalt en het gemiddelde neemt (begrijpen). Je laat het zien bij controle 3 en 4 en exit-ticket vraag 2.
3. in eigen woorden **uitleggen** wat `random.seed` doet en wanneer je het gebruikt (begrijpen). Je laat het zien bij controle 5 en exit-ticket vraag 3.

De doelen komen pas op slide 8: de klas ontdekt eerst zelf dat één rit niets zegt en veel ritten wel.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Twee wisbordvragen | Schrijft een letter op |
| 0:04 | Ontdekken: eigen rit | 4 | Geeft de regel, laat voorspellen | Voorspelt, gooit vijf keer, telt rood |
| 0:08 | Ontdekken: de klas | 5 | Turft de uitkomsten op het bord | Noemt de eigen uitkomst |
| 0:11 | Ontdekken: 1000 ritten | 6 en 7 | Laat voorspellen, klikt door de ritten | Tekent een voorspelling, vergelijkt |
| 0:14 | Leerdoelen | 8 | Noemt de drie doelen | Luistert |
| 0:15 | Uitleg: een kans in code | 9 | `random.random() < kans` met de balk | Zegt de kans bij een regel |
| 0:17 | Voordoen | 10 | Denkt hardop bij vijf stoplichten | Zegt mee vanaf licht 3 |
| 0:24 | Controle van begrip | 11 en 12 | Wisbordvraag, zelf een regel schrijven | Controle 1 en 2 |
| 0:27 | Uitleg: herhalen | 13 en 14 | Totaal en gemiddelde, wisbordvragen | Controle 3 en 4 |
| 0:31 | Uitleg: seed | 15 en 16 | `random.seed`, wisbordvraag | Voorspelt, controle 5 |
| 0:35 | Zelfstandig werken | 17 | Doet opdracht 1a samen voor, loopt daarna rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 7 minuten, en de klas zegt vanaf licht 3 mee.

> **Loopt de les uit?** Sla de klastelling op slide 5 over en ga meteen naar de 1000 ritten. Opdracht 2e vervalt dan; opdracht 3 en 4 worden huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slides 2 en 3, 4 minuten.** Twee wisbordvragen. Iedereen houdt het bordje tegelijk omhoog.

- Slide 2: wat kan `random.randint(1, 6)` geven? Goed: B (1 tot en met 6). A: de leerling denkt aan `range(1, 6)`, maar `randint` neemt beide grenzen mee.
- Slide 3: wat gebeurt er in elke ronde van de lus van de vallende bal? Goed: C (de toestand verandert volgens de modelregel). A: verwart toestand en instelling. B: de tijdstap blijft gelijk. D: denkt dat de lus steeds opnieuw begint.

Daarna mondeling: "Wat is `totaal` na `totaal = 0` en `for i in range(3): totaal = totaal + i`?" Drie; dat heb je nodig op slide 13.

Brug: "De bal viel elke keer hetzelfde. Maar een fietser bij een stoplicht? Vandaag zit er een dobbelsteen in de modelregel."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 7 | Eén uitkomst is toeval, veel uitkomsten samen niet | Namen, code |
| 1 | 9 | Een kans wordt `random.random() < kans` | Hoe de computer dat getal maakt |
| 2 | 13 | Herhaal het model en neem het gemiddelde | Spreiding, kansverdelingen |
| 3 | 15 | `random.seed` maakt toeval herhaalbaar | Hoe de formule achter `random` werkt |

**Slides 4 tot 7, 10 minuten.** Zeg tot slide 7 niets over gemiddelden of kansen.

1. Sam fietst langs 5 stoplichten. Iedereen schrijft eerst een voorspelling op: hoeveel minuten wacht Sam?
2. Iedereen rijdt één rit: vijf keer gooien, een 1 of een 2 is rood. Zonder dobbelsteen gebruikt de leerling de rij cijfers op het werkblad.
3. Turf alle uitkomsten op het bord (0 tot en met 5). Vraag: "Kun je zeggen hoe lang de volgende rit duurt?" (nee) en "Wat valt je op aan de klas als geheel?" (1 en 2 vaak, 5 bijna nooit).
4. Slide 6: de klas tekent eerst hoe 1000 ritten eruitzien. Klik dan door 1, 5, 30, 200 en 1000 ritten. De balken worden rustig en de gele driehoek (het gemiddelde) blijft rond 1,7 staan.
5. Een leerling zegt de ontdekking in eigen woorden. Pas daarna slide 7.

Helpende vragen: "Wat blijft er bij elke klik hetzelfde?" en "Welke balk beweegt het minst?"

**Slide 13, 3 minuten.** "Hoe kom ik van één rit aan een gemiddelde? Net als de totaaltelling van D1.8: optellen en delen door het aantal. Alleen is elke uitkomst nu een rit." Bij de uitvoer: "Vijf keer een derde is 1,67. De computer vindt ongeveer hetzelfde, zonder dat ik dat heb ingetypt." Vraag daarna op het wisbordje: "Een weermodel met toeval draait één keer en geeft 12 mm regen. Is 12 mm het gemiddelde van het model, ja of nee?" (controle 3).

**Slide 15, 3 minuten.** Laat per rij voorspellen. Zonder seed komen er twee verschillende reeksen, met `random.seed(7)` twee keer dezelfde. "Dezelfde seed, dezelfde getallen. Dat gebruik je bij testen, bij fouten zoeken en om een ander je resultaat te laten nakijken."

## Voordoen (hardop denken)

**Slide 10, 7 minuten.** Eén klik per licht. Zeg bij elk licht dezelfde drie zinnen: "Welk getal komt er?", "Is dat kleiner dan een derde?", "Dus rood of groen?" De getallen komen uit `random.seed(1)`.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Sam fietst weg. Wachten is nul. Rechts een balk van nul tot één. Het rode stuk is alles kleiner dan een derde." |
| 1 | "Licht 1. De computer trekt 0,134. Kleiner dan een derde? Ja. Rood, wachten wordt 1." |
| 2 | "Licht 2. 0,847. Veel groter dan een derde. Groen, ik fiets door." |
| 3 | "Licht 3. 0,764. Groen." (de klas zegt mee) |
| 4 | "Licht 4. 0,255. Kleiner dan een derde. Rood, wachten wordt 2." |
| 5 | "Licht 5. 0,495. Groen." |
| 6 | "Alle lichten gehad. De functie geeft 2 terug. Dit was één rit; de volgende trekt vijf nieuwe getallen." |

Zeg erbij: "Het rode stuk is een derde van de balk, dus een derde van de lichten is rood." Haakt iemand af, laat dan de balk van slide 9 zien en ga een klik terug.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 11 | Welke regel geeft 25% kans? | D (`random.random() < 0.25`) | 1 | Teken de balk van slide 9: welk stuk is dat? |
| 2 | 12 | Schrijf de regel voor 7 van de 10 keer | `random.random() < 0.7` | 1 | Doe werkblad opdracht 1d samen |
| 3 | 13 | Een weermodel met toeval draait één keer en geeft 12 mm regen. Is 12 mm het gemiddelde, ja of nee? | Nee | 2 | Zeg opnieuw: één run is toeval, een gemiddelde maak je uit veel runs |
| 4 | 14 | Het gemiddelde van 1000 ritten wordt ongeveer …? | A (1,7) | 2 | Terug naar slide 10: een derde van vijf lichten |
| 5 | 16 | `random.seed(5)` bovenaan, twee keer draaien. Wat klopt? | C (twee keer hetzelfde) | 3 | Terug naar slide 15 |

Wat een fout antwoord betekent:

- Moment 1, A (`< 25`): de kans in procenten; `random.random()` is nooit groter dan 1, dus dit is altijd waar. B (`> 0.25`): omgedraaid, 75% kans. C (`== 0.25`): een getal is bijna nooit precies 0,25.
- Moment 2, `> 0.7`: omgedraaid, 30% kans. `70`: dezelfde fout als A.
- Moment 3, ja: de leerling ziet één enkele simulatie-uitkomst aan voor het gemiddelde.
- Moment 4, B (3,3): rekent met 10 lichten. C (5): elk licht rood. D (precies 2): verwacht een rond getal.
- Moment 5, A: denkt dat toeval altijd verandert. D: herhaalbaar is niet hetzelfde als voorspelbaar.

**Samen oefenen vóór het zelfstandig werken (werkblad opdracht 1a).** Doe licht 1 en 2 van opdracht 1a samen op het wisbordje voordat de klas zelf verdergaat. Geef hulp als vraag: "Wat is de grens voor rood?", "Is 0,52 kleiner dan 0,3?". Daarna maken de leerlingen licht 3 en 4 en de rest van opdracht 1 alleen af.

## Zelfstandig werken

**Slide 17, 11 minuten, waarvan 2 voor het opstarten van de computer.** Begin pas als controle 4 en 5 goed gingen; doe anders eerst heel opdracht 1 klassikaal.

Iedereen maakt opdracht 1 (op papier, alleen, terwijl de computers opstarten) en opdracht 2 (in tweetallen die jij samenstelt). De bestuurder typt en zegt hardop wat hij doet, de navigator denkt mee; na drie minuten wisselen ze. Wie klaar is: havo opdracht 3, vwo opdracht 4, daarna opdracht 5.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Een rit nalopen op papier | in de les | in de les |
| 2 | Het model draaien, seeds proberen | in de les | in de les |
| 3 | 10 of 1000 ritten? | klaar of huiswerk | overslaan |
| 4 | Ritten zonder wachten, narekenen | extra | klaar of huiswerk |
| 5 | Een busrit | extra | extra |

Huiswerk: havo ongeveer 10 minuten (opdracht 3), vwo ongeveer 12 minuten (opdracht 4).

Loop eerst langs wie bij controle 1 of 2 twijfelde. Vraag bij opdracht 1 "Hoe controleer je dat?" en bij opdracht 2 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Op een briefje met naam, inleveren bij de deur:

1. Schrijf de regel voor 20% kans. (doel 1, antwoord `random.random() < 0.2`)
2. Een model gaf bij één rit 4 minuten wachten. Is dat het gemiddelde? (doel 2, antwoord nee)
3. Waarom zet je `random.seed` bovenaan je programma? (doel 3)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1: `< 0.2` … %, `> 0.2` … %, anders … %. Vraag 2: nee … %, ja … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, bespreek dan aan het begin van R2.1 de ophaalvraag van slide 3 uitgebreider.

**Slide 19.** Vooruitblik: "Volgende les verspreidt een ziekte zich door toevallige ontmoetingen. Dezelfde ingrediënten, in een groter model."

## Differentiatie havo/vwo

- **Havo:** het gemiddelde schatten door te herhalen en het vergelijken met 5 keer een derde. Opdracht 3 laat zien waarom herhalen helpt.
- **Vwo:** opdracht 4: de simulatie schat een kans, en de leerling rekent die na met (2/3)⁵. Alleen onafhankelijke kansen vermenigvuldigen, geen formele kansrekening.
- **Sneller klaar:** opdracht 5, de busrit.
- **Meer steun nodig:** doe opdracht 1 klassikaal. Geef bij opdracht 2 het programma geprint mee, zodat de leerling alleen hoeft over te typen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Kans | kans | Een getal van 0 tot 1 dat zegt hoe vaak iets gebeurt | `random.random() < 0.25` is in een kwart van de keren waar | De uitkomst van één rit |
| Gemiddelde | gemiddelde | Alle uitkomsten opgeteld, gedeeld door het aantal ritten | 1,689 bij 1000 ritten | De uitkomst van één rit |
| Seed | seed | Een getal waarmee `random` steeds dezelfde reeks getallen geeft | `random.seed(3)` | Een getal dat de kans verandert |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een simulatie met toeval voorspelt één uitkomst (de volgende rit) | Moment 3, ja; "Het model zegt 4 minuten" (exit-ticket, vraag 2) | Eerst één rit, dan de hele klas (slide 5) | Slide 6: de eerste rit ligt ver van het gemiddelde | [Konold (1989)](https://doi.org/10.1207/s1532690xci0601_3), samenvatting, blz. 61 |
| Als je de volgende uitkomst niet kunt voorspellen, valt er niets te zeggen | "Dat weet je niet" bij controle 4 | Eerst voorspellen, dan de balken rustig zien worden | Slide 6 en controle 4 | [Konold (1989)](https://doi.org/10.1207/s1532690xci0601_3), blz. 62 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Dobbelstenen (een per tweetal) of een dobbelsteenapp; zonder dobbelsteen de rij cijfers op het werkblad.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny) voor opdracht 2 tot en met 5.
- Met dezelfde seed geeft `random.random()` in elke Python-versie dezelfde getallen; `random.randint` niet (bron: Python-documentatie, module random, "Notes on Reproducibility", https://docs.python.org/3/library/random.html, geraadpleegd 8 december 2026). Daarom gebruikt het werkblad alleen `random.random()`.
- De 1000 ritten op slide 6 komen uit het programma van opdracht 2 met `random.seed(3)`. De ritten zonder seed op slide 15 komen uit seed 11 en 12; op een andere computer komen zonder seed andere getallen.
