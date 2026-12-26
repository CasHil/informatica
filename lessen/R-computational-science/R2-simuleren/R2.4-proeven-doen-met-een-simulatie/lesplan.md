# Lesplan R2.4: Experimenteren met een simulatie

Sam en Noor doen dezelfde proef met hetzelfde programma. Sam vindt 27,6 zieken, Noor 1,2. Wie heeft een fout gemaakt? Niemand: ze herhaalden het gewoon te weinig. De klas ziet de uitkomsten naar elkaar toe kruipen als je vaker draait. De leerlingen zetten daarna een eerlijke proef op over vaccineren, veranderen één ding tegelijk en schrijven op wat je wel en niet mag concluderen.

| | |
| --- | --- |
| **Code** | R2.4 |
| **Domein** | R Computational science, subdomein R2 Simuleren |
| **Eindtermen** | R2 (modellen en simulaties gebruiken om een verschijnsel te onderzoeken: een proef met een simulatie opzetten, uitvoeren en beoordelen), R1 (modelleren: instellingen en toeval in een model) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R2.3 Klopt het model? Vergelijken met metingen |
| **Volgende les** | R2.5 Practicum: je eigen model bouwen |
| **Voorkennis** | het epidemiemodel met de toestanden V, B en H, een run en "op gang komen" (R2.1); een model met toeval vaak herhalen, het gemiddelde en `random.seed` (R1.4); het woord instelling (R1.1); lijsten, `len` en een lus met een totaal die resultaten verzamelt (D1.8, D1.13, D1.14); functies met parameters en `return` (D1.10, D1.11) |

**Het bestand.** `epidemie.py` is het model van R2.1 met dezelfde uitkomsten bij dezelfde seed, plus drie dingen: de instellingen zijn argumenten van `dag` en `een_run`, er is een instelling `gevaccineerd` (mensen die als H beginnen), en er is een functie `proef`. Leerlingen lezen de code van `proef` niet. Wat je in deze les leert, gebruiken ze in R2.6: hoeveel runs, wat je meldt, één instelling tegelijk en wat je mag concluderen.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een proef met toeval **samenvatten** met het gemiddelde, de kleinste en de grootste uitkomst en het aantal runs waarin de epidemie op gang kwam (toepassen). Je laat het zien door te zeggen of vijf runs genoeg zijn en wat je van honderd runs meldt.
2. een eerlijke proef **opzetten**: één instelling veranderen en de rest gelijk houden (toepassen). Je laat het zien door de twee proeven te kiezen die één instelling verschillen en te noemen wat gelijk blijft.
3. een conclusie **schrijven** die in het model blijft (toepassen). Je laat het zien met één zin met "in dit model", getallen en de voorwaarden.

De doelen komen pas op slide 5: de klas ziet eerst dat twee proeven van vijf runs met dezelfde instellingen 27,6 en 1,2 geven.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over één run, een mondelinge traceervraag | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Twee proeven van 5 runs, daarna 5, 100 en 500 runs | Kiest wie een fout maakte, voorspelt |
| 0:10 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: meer dan het gemiddelde | 6 en 7 | De verdeling van 100 runs, de functie `proef`, controle 1 | Voorspelt het gemiddelde, schrijft op |
| 0:14 | Controle van begrip | 8 | Wisbordvraag: hoe ging één run? (controle 2) | Schrijft een letter op |
| 0:15 | Uitleg: één ding tegelijk | 9 | Twee dingen tegelijk veranderd | Zegt dat je niet weet waardoor |
| 0:17 | Controle van begrip | 10 | Welke twee proeven vergelijk je? (controle 3) | Schrijft een letter op |
| 0:19 | Voordoen | 11 | Maakt hardop het plan van een proef | Zegt mee |
| 0:24 | De uitkomsten | 12 | Onthult de uitkomsten rij voor rij | Voorspelt elk getal |
| 0:27 | Uitleg: de conclusie | 13 | De drie delen van een conclusie | Maakt samen de zin |
| 0:29 | Controle van begrip | 14 | Welke conclusie mag je trekken? (controle 4) | Schrijft een letter op |
| 0:30 | Begeleide inoefening | 15 | Deelt werkblad uit, opdracht 1 (controle 5) | Schrijft een conclusie op het wisbordje |
| 0:36 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelde | Werkblad opdracht 2 op de computer |
| 0:46 | Afsluiting | 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen met de uitkomsten op slide 11 tot en met 13: 10 minuten, en de klas zegt steeds mee of voorspelt.

> **Loopt de les uit?** Sla slide 7 (de functie `proef`) en slide 12 (de uitkomsten rij voor rij) over; noem de uitkomsten bij slide 13. Opdracht 2 wordt dan deels huiswerk. Sla controle 4, controle 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een run van de epidemie geeft 3 zieken. Wat zegt dat? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (misschien kwam de epidemie niet op gang), zoals bij sommige runs in R2.1.
- A: trekt een conclusie uit één run.
- B: ziet toeval als een fout. Vraag: "Hoe vaak gooi je een zes met een dobbelsteen?"
- D: denkt dat het model altijd hetzelfde geeft.

Daarna mondeling: "`resultaten = [10, 20, 60]`, `totaal = 0`, dan `for r in resultaten: totaal = totaal + r`, dan `print(totaal / len(resultaten))`. Wat komt er op het scherm?" 30.0. Wie 90 zegt, vergeet te delen; wie 20 zegt, pakt het middelste getal. Je hebt het gemiddelde straks nodig bij `proef`.

Zeg dan: "Dus je draait vaker. Maar hoe vaak? En wat doe je met al die runs?"

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Vijf runs zijn te weinig: het gemiddelde schommelt van 1 tot 28 | Een formule voor het aantal runs |
| 1 | 6 en 7 | Meld meer dan het gemiddelde: kleinste, grootste, hoe vaak op gang | Standaarddeviatie |
| 2 | 9 en 10 | Verander één instelling tegelijk | Het woord "variabele" |
| 3 | 13 | Een conclusie: in dit model, met getallen, met voorwaarden | Significantie |

**Slides 3 en 4, 7 minuten.**

1. Slide 3: "Sam en Noor doen dezelfde proef: 100 mensen, 40 gevaccineerd. Elk draait 5 runs. Sam krijgt 27,6, Noor 1,2. Wie heeft een fout gemaakt?" Goed: D (niemand).
2. Vraag: "Wat zegt Sam? Wat zegt Noor?" Sam zegt dat vaccineren weinig helpt, Noor dat het bijna alles stopt. Vraagt iemand ernaar: Sam en Noor zijn twee van de zes proeven op slide 4.
3. Slide 4: elke stip is een proef, elke rij zes keer dezelfde proef. Laat vóór elke klik voorspellen hoe ver de stippen uit elkaar liggen. 5 runs: 1,2 tot 28,0. 100 runs: 15,0 tot 21,7. 500 runs: 20,0 tot 20,6.
4. Een leerling zegt de ontdekking: vijf runs is te weinig.

**Slide 6, 2 minuten.** Honderd runs zonder vaccinatie, per tiental. Laat eerst het gemiddelde voorspellen. Klik: 76,3, in een lege kolom. "In 19 runs kwam de epidemie niet op gang, in 81 werd bijna iedereen ziek. Het gemiddelde past bij geen enkele run."

**Slide 7, 1 minuut.** Lees de regel van links naar rechts: links vier namen, rechts de functie. Noem de waarden: 69,65, 1, 100 en 74. "Wat zegt kleinste = 1? En 74?" Vraag daarna op het wisbordje: "Je draait `een_run(0)` één keer en krijgt 92 zieken. Is dat een proef, ja of nee?" (controle 1).

**Slide 9, 2 minuten.** P en Q verschillen in twee instellingen. Klik: "Komt dat door het vaccin of door minder contacten?" "Dat weet je niet. Een eerlijke proef verandert één instelling en houdt de rest gelijk."

**Slide 13, 2 minuten.** Bouw met de klas de zin op, één deel per klik: "In dit model daalt het gemiddelde aantal mensen dat ziek is geweest van 69,7 naar 5,6 als het aantal gevaccineerden van 0 naar 60 gaat (100 runs per instelling, 4 contacten per dag, kans 0,15, herstel 0,2)." Zeg erbij: "Of het in het echt zo is, weet je pas als je met metingen vergelijkt, zoals in R2.3."

## Voordoen (hardop denken)

**Slide 11, 5 minuten.** Het plan van een proef, één klik per regel. Dezelfde vijf regels gebruiken de leerlingen in R2.6.

De zinnen per klik staan in de notities.

Sluit af met: "Dit is mijn plan. Pas als het klopt, draai ik het programma."

**Slide 12, 3 minuten.** Elke klik onthult één rij; de klas voorspelt eerst. Bij 40 gevaccineerden: "Is 19,3 de helft van 69,7?" Nee, het daalt sneller. Bij 60: "Wat zegt 21 van 100?" In één op de vijf runs komt het nog op gang.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Je draait `een_run(0)` één keer en krijgt 92 zieken. Is dat een proef, ja of nee? | Nee | 1 | Zeg: één keer draaien is een run; een proef is een reeks runs (`proef(0, 100)`) |
| 2 | 8 | 100 runs: gemiddeld 50, kleinste 1, grootste 99, 50 keer op gang. Hoe ging één run meestal? | B (bijna niemand of bijna iedereen) | 1 | Slide 6: welk getal laat de twee groepen zien? |
| 3 | 10 | Welke twee proeven laten het effect van vaccineren zien? | A (P en Q) | 2 | Tabel op het bord, omcirkel wat verschilt |
| 4 | 14 | Welke conclusie mag je trekken? | C | 3 | Slide 13: leg elke optie langs de drie delen |
| 5 | 15 | Eén zin als conclusie bij de tabel met de kans | Zin met de drie delen | 3 | Opdracht 1c samen |

Wat een fout antwoord betekent:

- Moment 1, ja: de leerling verwart één run met een hele proef van veel runs.
- Moment 2, A: kijkt alleen naar het gemiddelde; daarom schrijf je alle vier de getallen op. C: neemt de grootste uitkomst voor wat altijd gebeurt. D: ziet niet dat de helft op gang kwam en de helft niet.
- Moment 3, B (P en R): die verschillen ook in contacten. C of D: verschillen in twee of meer instellingen.
- Moment 4, A: te sterk, in 21 runs kwam het wel op gang. B: springt van model naar echt. D: een regel uit vijf punten.
- Moment 5: ontbreekt "in dit model", vraag dan: "Over welke wereld praat je?" Ontbreken de voorwaarden: "Hoe vaak draaiden we, en wat bleef gelijk?"

**Slide 15, 6 minuten: werkblad opdracht 1.**

1. Ik doe: opdracht 1a. "Alleen de kans verandert, de rest blijft gelijk, 100 runs. Eerlijk."
2. Wij doen: de conclusie met de drie delen op het bord.
3. Jij doet: iedereen schrijft een zin voor de kleinste en de grootste kans op het wisbordje (moment 5). Klik daarna voor de voorbeeldzin.

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als moment 4 en 5 goed gingen; doe anders eerst opdracht 1c samen.

Iedereen maakt opdracht 2. Vwo maakt ook 3b, terwijl de computer opstart; 3a en 3c maakt vwo thuis. Wie klaar is, begint aan opdracht 4 of 5. De eerste twee minuten werkt iedereen alleen. Vast? Eerst een hint achter op het werkblad, dan je buur, dan jij.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Een proef beoordelen | samen | samen |
| 2 | Een proef met de contacten (computer) | in de les | in de les |
| 3 | Waarom de kleinste uitkomst 1 is | extra | 3b in de les, 3a en 3c thuis |
| 4 | Hoeveel runs zijn genoeg? | huiswerk | huiswerk |
| 5 | Een onderzoeksvraag met 400 runs | huiswerk | huiswerk |
| 6 | Een regel zoeken (het basisgetal) | niet | huiswerk |
| 7 | Wanneer is één run genoeg? | extra | extra |

Huiswerk: havo ongeveer 25 minuten, vwo ongeveer 35 minuten. Wie niet kan draaien, maakt opdracht 2b en 2c met deze uitkomsten (contacten: gemiddelde / kleinste / grootste / op gang) en draait thuis: 1: 3,2 / 1 / 31 / 8; 2: 22,2 / 1 / 83 / 45; 3: 52,4 / 1 / 96 / 62; 4: 69,7 / 1 / 100 / 74; 5: 81,8 / 1 / 100 / 84.

Werk de eerste minuten met wie bij moment 4 of 5 fout zat aan opdracht 2a. Vraag bij opdracht 2 "Hoe controleer je dat dit een eerlijke proef is?" en bij opdracht 4 en 5 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Op een briefje met naam, inleveren bij de deur:

1. Een proef van vijf runs geeft 2,0. Is dat genoeg? Leg uit. (doel 1, antwoord te weinig runs: draai er ongeveer honderd en meld gemiddelde, kleinste en grootste uitkomst)
2. Je test de contacten. Wat houd je gelijk? (doel 2, antwoord alle andere instellingen en het aantal runs)
3. Schrijf een conclusie: 20 gevaccineerd geeft gemiddeld 45,2 ziek geweest, 60 geeft 5,6 (100 runs). (doel 3, antwoord een zin met de drie delen)

Na de les: vraag 1: vaker draaien … %, het werkt … %. Vraag 2: alle andere instellingen … %, anders … %. Vraag 3: alle drie de delen … %, anders … %. Heeft minder dan 80% vraag 3 goed, laat dan aan het begin van R2.5 de conclusies van Sam en Noor uit opdracht 1c naast elkaar zien.

Vooruitblik: "Volgende les bouw je een eigen model van iets uit een ander vak. De les daarna beantwoord je er een vraag mee, met proeven zoals vandaag."

## Differentiatie havo/vwo

- **Havo:** opdracht 2 in de les, opdracht 4 en 5 thuis. Het basisgetal komt niet voor.
- **Vwo:** opdracht 3b in de les, 3a, 3c en 6 thuis: een vuistregel uit de epidemiologie vergelijken met de eigen uitkomst. Een vwo-conclusie noemt ook welke aanname van het model de uitkomst kan beïnvloeden.
- **Sneller klaar:** opdracht 4 of 5, of dezelfde proef met de kans in plaats van de contacten.
- **Meer steun nodig:** opdracht 1 nog eens samen; bij opdracht 2 alleen 1, 3 en 5 contacten.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Run | run | Eén keer het model draaien | `een_run(0)` | `proef(0, 100)` |
| Proef | proef | Een reeks runs met dezelfde instellingen, samengevat in een paar getallen | `proef(40, 100)` | Eén run |
| Eerlijke proef | eerlijke proef | Eén instelling verandert, de rest blijft gelijk | P en Q op slide 10 | P en R op slide 10 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een paar runs zijn representatief voor het model (vijf runs is genoeg) | Exit-ticket vraag 1 | Laat op slide 4 eerst voorspellen | Slide 4: van 1,2 tot 28,0 | [Tversky en Kahneman (1971)](https://doi.org/10.1037/h0031322), blz. 105 (samenvatting) |
| Twee instellingen tegelijk veranderen is handig | Moment 3, B, C of D | Vraag bij elke tabel welke instellingen verschillen | Slide 9: "het vaccin of de contacten?" | [Peteranderl en Edelsbrunner (2020)](https://doi.org/10.3389/fpsyg.2020.531565), inleiding, over 'understanding' van confounded vergelijkingen |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Deel het werkblad pas uit op slide 15: het verklapt wat de klas eerst zelf ontdekt.
- Per leerling een wisbordje, een stift en een briefje voor het exit-ticket.
- Het bestand `epidemie.py` in deze map, op de leeromgeving. Een computer per leerling met Python 3.11 of nieuwer (bijvoorbeeld Thonny) vanaf 0:36. Een proef van 500 runs duurt minder dan een seconde.
- De getallen op de dia's komen uit dit programma: slide 3 en 4 uit `proef(40, n, seed=z)`, slide 6 uit `random.seed(3)` en honderd keer `een_run(0)`, slide 7, 9, 12 en 15 uit `proef(...)` met `seed=1`. Verander je `epidemie.py`, dan kunnen die getallen afwijken.
- Het model is een sterke vereenvoudiging: geen leeftijden of groepen, en iedereen ontmoet iedereen even vaak. De getallen zeggen niets over echte ziektes.
