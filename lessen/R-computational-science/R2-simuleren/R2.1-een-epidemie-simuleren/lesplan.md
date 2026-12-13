# Lesplan R2.1: Een epidemie simuleren

| | |
| --- | --- |
| **Code** | R2.1 |
| **Domein** | R Computational science, subdomein R2 Simuleren |
| **Eindtermen** | R2 (modellen en simulaties bouwen en gebruiken om verschijnselen in een andere wetenschap te onderzoeken), R1 (aspecten van een andere wetenschap modelleren in computationele termen: toestanden en regels), D1 (programmacomponenten ontwikkelen: functie, lus, lijst) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R1.4 Toeval in een model |
| **Volgende les** | R2.2 Eenvoudige regels, ingewikkeld gedrag |
| **Voorkennis** | een kans in code, `random.random() < kans`, een model vaak herhalen en het gemiddelde nemen, `random.seed` (R1.4); lijsten, `.copy()`, `for` met `range`, functies met `return` (D1.8, D1.10, D1.11, D1.13, D1.14); model, aanname en instelling (R1.1), toestand en modelregel (R1.2), een lus die de toestand elke ronde bijwerkt (R1.3) |

**Woorden.** Wat in R1.4 een *rit* heette, heet hier een **run**: één keer het model draaien. Een run **komt op gang** als minstens 10 mensen ziek zijn geweest; R2.4 gebruikt dat ook. Zeg "instelling", niet "parameter" (zoals R1.1). Nieuw zijn `random.randrange`, `lijst.count`, `["V"] * 100` en het kopiëren van de toestand; leerlingen lezen die code alleen. `epidemie.py` komt terug in R2.4, dus verander het niet.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de drie toestanden van het model (vatbaar, besmet, hersteld) en de overgangen ertussen **beschrijven** (begrijpen). Je laat het zien door te zeggen wat er gebeurt als een hersteld persoon een besmette ontmoet.
2. één dag van het model met de hand **uitvoeren** met gegeven worpen van `random.random()` (toepassen). Je laat het zien door de rij "nieuw" in te vullen en te zeggen waarom het model in een kopie schrijft.
3. uit meerdere runs **concluderen** hoe vaak de epidemie niet op gang komt (analyseren). Je laat het zien door op te schrijven waarom één run niet genoeg is.

De doelen komen pas op slide 9: de klas ziet eerst zelf dat dezelfde regels soms een epidemie geven en soms niet.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Twee wisbordvragen, een mondelinge traceervraag | Schrijft een letter op |
| 0:04 | Overzicht van de unit | 4 | Zegt hoe de lessen van R2 samenhangen | Luistert |
| 0:05 | Ontdekken | 5 tot 8 | Leest de regels, laat voorspellen, klikt door de runs | Voorspelt, zegt wat opvalt |
| 0:13 | Leerdoelen | 9 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: toestanden | 10 en 11 | Wijst de pijlen aan, controle 1 en 2 | Schrijft op |
| 0:18 | Voordoen | 12 | Denkt hardop bij één dag | Zegt mee vanaf klik 4 |
| 0:26 | Uitleg: de code | 13 en 14 | Koppelt de code aan slide 12, controle 3 | Wijst regels aan, schrijft op |
| 0:30 | Uitleg: de lus | 15 | Laat de dagen herhalen, controle 4 | Vergelijkt met de grafiek, schrijft op |
| 0:33 | Controle van begrip | 16 en 17 | Twee wisbordvragen (controle 5 en 6) | Schrijft een letter op |
| 0:37 | Zelfstandig werken | 18 | Doet persoon 1 van opdracht 1a samen, loopt rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 8 minuten, en de klas zegt vanaf klik 4 mee.

> **Loopt de les uit?** Sla op slide 7 klik 2 en 3 over (ga van één run naar twintig) en schrap controle 6. Opdracht 2c, 3 en 4 worden dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slides 2 en 3, 4 minuten.** Iedereen houdt het wisbordje tegelijk omhoog.

- Slide 2: `random.random() < 0.15` is waar; hoe vaak bij 1000 keer? Goed: B (150). A: leest 0.15 als 15 keer. C: draait het teken om (850).
- Slide 3: een toevalsmodel is één keer gedraaid; wat doe je? Goed: C (vaak herhalen). D: een seed maakt een run herhaalbaar, maar niet representatief.

Daarna mondeling: "`totaal = 0`, dan `for i in range(4): totaal = totaal + i`. Wat is `totaal` aan het eind?" Zes. Wie 4 of 10 zegt, vergeet dat `range(4)` bij 0 begint en bij 3 stopt. Loop dan `range(3)` samen op het bord door: dat heb je nodig bij `range(AANTAL)` op slide 13.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 5 tot 8 | Dezelfde regels geven soms geen epidemie | Toestanden, code |
| 1 | 10 | Drie toestanden en de pijlen ertussen | Vaccineren, een vierde toestand, de dood |
| 2 | 13 | Lees uit gisteren, schrijf in een kopie | Hoe `randrange` werkt, behalve "een nummer van 0 tot 99" |
| 3 | 15 | De dag herhalen en per dag de besmette mensen tellen | Gemiddelde, een grafiek tekenen (R2.3, R2.4) |

**Slide 4, 1 minuut.** "Vandaag een epidemie met toeval. Daarna regels die samen een patroon maken, dan de vraag of een model klopt en hoe je er proeven mee doet. Aan het eind bouw je zelf een model."

**Slides 5 tot 8, 8 minuten.**

1. Lees de vier regels voor (slide 5). Zeg erbij dat de getallen bij geen echte ziekte horen.
2. Iedereen voorspelt de vorm van de curve op het wisbordje (slide 6). Laat het antwoord pas na de runs zien.
3. Slide 7, klik 1: één run. "Waarom daalt het weer?" Minder gezonde mensen over, en mensen herstellen.
4. Klik 2 en 3: drie en acht runs. Bij de vijfde run zwijg je even en vraag je: "Wat is daar gebeurd?" Een leerling legt het uit: de eerste besmette herstelde voordat hij iemand besmette.
5. Klik 4: twintig runs, vier komen niet op gang (geel). Pas daarna slide 8.

Zeg op slide 8: "Dit is het idee uit R1.4: één run zegt weinig."

**Slide 10, 3 minuten.** Wijs de drie toestanden (V, B, H) en de pijlen aan. Vraag daarna op het wisbordje: "Is `CONTACTEN = 4` een toestand van dit model, ja of nee?" (controle 1).

## Voordoen (hardop denken)

**Slide 12, 8 minuten.** Acht mensen, twee ontmoetingen per besmette, `KANS = 0.5`, `HERSTEL = 0.2`. Zeg bij elke ontmoeting dezelfde drie zinnen:

1. "Met wie praat hij?"
2. "Is die persoon gezond? Dan gooi ik."
3. "Is de worp kleiner dan de kans?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Gisteren: 2 en 5 zijn besmet, 7 is hersteld. Ik lees uit de bovenste rij en schrijf in de onderste." |
| 1 | "2 ontmoet 3. Gezond? Ja, ik gooi: 0,08. Kleiner dan 0,5, dus 3 wordt besmet, in de onderste rij." |
| 2 | "2 ontmoet 7. Gezond? Nee, hersteld. Ik gooi niet en er gebeurt niets." |
| 3 | "2 gooit voor herstel: 0,02. Kleiner dan 0,2, dus 2 is hersteld." |
| 4 | "5 ontmoet 4. Gezond, ik gooi: 0,71. Niet kleiner dan 0,5, dus niets." |
| 5 | "5 ontmoet 0. Gezond, ik gooi 0,93. Niets." |
| 6 | "5 gooit voor herstel: 0,48. Niet kleiner dan 0,2, dus 5 blijft besmet." |
| 7 | "3 was gisteren nog gezond. Hij besmet vandaag niemand, want ik las uit de bovenste rij." |

Vanaf klik 4 zegt de klas de drie zinnen mee.

**Slide 13, 3 minuten.** Vraag bij elke gemarkeerde regel: "Welke klik van de vorige slide is dit?" Zeg de waarden hardop. Bij klik 3: "`random.randrange(AANTAL)` kiest een nummer van 0 tot en met 99. Staat links van `and` iets onwaars, dan kijkt Python rechts niet meer. Daarom gooit hij niet bij een hersteld persoon." Haakt iemand af, ga dan terug naar slide 12.

**Slide 15, 3 minuten.** "`["V"] * AANTAL` maakt een lijst met honderd keer V. `count` telt de B's." Klik: de eerste zestien waarden zijn die van de eerste run op slide 7. Vraag daarna op het wisbordje: "De computer rekent dag 14 van de epidemie door. Is dat een run, ja of nee?" (controle 4).

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Is `CONTACTEN = 4` een toestand van dit model, ja of nee? | Nee | 1 | Zeg: `CONTACTEN` is een instelling die vast blijft; een toestand (V, B of H) verandert tijdens de run |
| 2 | 11 | Hersteld ontmoet besmette: wat gebeurt er? | D (niets) | 1 | Terug naar slide 10, wijs elke pijl aan |
| 3 | 14 | Waarom werkt de code in een kopie? | C | 2 | Slide 12, klik 7: de bovenste rij veranderde niet |
| 4 | 15 | De computer rekent dag 14 van de epidemie door. Is dat een run, ja of nee? | Nee | 3 | Zeg: dag 14 is één stap; een run is het hele model van dag 0 tot dag 50 |
| 5 | 16 | `KANS` staat op 0. Wat zie je? | A | 1 en 3 | Wijs de pijl van V naar B nog eens aan |
| 6 | 17 | 4 van 20 runs niet op gang. Bij 100 runs? | B (20 tot 25) | 3 | Terug naar de twintig runs op slide 7 |

Wat een fout antwoord betekent:

- Moment 1, ja: de leerling haalt een vaste instelling (`CONTACTEN`) en een veranderende toestand (V, B of H) door elkaar.
- Moment 2, A: ziet niet dat er geen pijl terug is. C: denkt dat een hersteld persoon besmettelijk blijft.
- Moment 3, A of D: zoekt het bij `random` of de seed. Het gaat erom dat iedereen tegelijk verandert.
- Moment 4, ja: de leerling verwart één dag met een hele run van 50 dagen.
- Moment 5, B: leest `KANS` als 100%. D: vergeet de kans op herstel.
- Moment 6, A: denkt dat 4 van 20 toeval was. C: denkt aan munt opgooien. Over 2000 runs komt ongeveer een kwart niet op gang; bij 100 runs kan 18 of 30 ook.

**Samen oefenen vóór het zelfstandig werken (werkblad opdracht 1a).** Doe persoon 1 van opdracht 1a samen op het wisbordje voordat de klas zelf verdergaat. Geef hulp als vraag: "Wat is de toestand van persoon 3 gisteren?", "Is 0,35 kleiner dan 0,4?", "In welke rij schrijf je het resultaat?". Daarna maken de leerlingen persoon 4 en de rest van opdracht 1 zelf af.

## Zelfstandig werken

**Slide 18, 9 minuten.** Begin pas als controle 5 en 6 goed gingen; doe anders eerst heel opdracht 1 klassikaal. Opdracht 1 is op papier, dus leerlingen beginnen terwijl de computer opstart.

Iedereen maakt opdracht 1 en 2. Wie klaar is: havo opdracht 3, vwo opdracht 4, daarna opdracht 5. De eerste twee minuten werkt iedereen alleen.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Eén dag met de hand (papier) | in de les | in de les |
| 2 | `epidemie.py` draaien, tien runs | in de les | in de les |
| 3 | Minder contacten | in de les of huiswerk (10 min) | overslaan |
| 4 | R₀ uitrekenen en vergelijken met de runs | extra | in de les of huiswerk (12 min) |
| 5 | Langer besmet | extra | extra |

Werk de eerste minuten met wie bij controle 5 of 6 fout zat aan opdracht 1. Vraag tijdens het rondlopen bij opdracht 1 "Hoe weet je dat je die worp goed gebruikt hebt?" en bij opdracht 2 en 3 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Op een briefje met naam, inleveren bij de deur:

1. Noem de drie toestanden. (doel 1, antwoord vatbaar, besmet, hersteld)
2. Een besmette ontmoet een gezonde, de worp is 0,31 en `KANS` is 0,15. Wat gebeurt er? (doel 2, antwoord niets)
3. Waarom is één run niet genoeg? (doel 3, antwoord toeval: pas na veel runs zie je het patroon)
4. Wat snap je nog niet?

Na de les: vraag 2: niets … %, besmet … %, anders … %. Vraag 3: toeval en veel runs … %, anders … %. Heeft minder dan 80% vraag 2 goed, doe aan het begin van R2.2 nog eens één dag met de hand. Bij vraag 3: begin met de twintig runs van slide 7.

**Slide 20.** "In R2.2 een model zonder toeval, waarin regels voor één cel samen een verrassend patroon maken."

## Differentiatie havo/vwo

- **Havo:** de dag lezen, met de hand uitvoeren en uit tien runs een conclusie trekken. Opdracht 3 laat zien wat minder contacten doen.
- **Vwo:** opdracht 4. R₀ is een gemiddelde: het voorspelt wat er in veel runs gebeurt, niet in één run. Geen formele kansrekening.
- **Sneller klaar:** opdracht 5.
- **Meer steun nodig:** doe opdracht 1 klassikaal, en laat bij opdracht 2 alleen de kolom "ziek geweest" invullen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Toestand | toestand | Wat een persoon nu is: vatbaar, besmet of hersteld | Persoon 2 is besmet (B) | `KANS`: dat is een instelling |
| Run | run | Eén keer het model draaien, van dag 0 tot de laatste dag | Seed 5, honderd mensen, vijftig dagen | Eén dag in het model |
| Instelling | instelling | Een getal bovenaan het programma dat je kunt veranderen | `CONTACTEN = 4` | `toestand`: die verandert tijdens de run |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Dezelfde regels geven altijd dezelfde uitkomst | Verbaasd bij de vijfde run (slide 7) | Eerst laten voorspellen (slide 6) | Slide 7, klik 4: vier van twintig | hypothese |
| Een hersteld persoon kan weer besmet worden | Moment 2, A | Wijs elke pijl aan: er is geen pijl terug | Het schema op slide 10 | hypothese |
| Mensen veranderen één voor één | Moment 3, A of D; opdracht 1d | Zeg op slide 12 steeds dat je uit de bovenste rij leest | Slide 12: de bovenste rij blijft staan | hypothese |
| Het model voorspelt wat er echt gebeurt | "Dus zoveel mensen worden ziek" | Zeg op slide 5 dat de getallen bij geen echte ziekte horen | R2.3 vergelijkt een model met metingen | hypothese |
| Een gemiddelde zegt wat elke run doet | Opdracht 4d | Zeg bij R₀ steeds "gemiddeld" | Eén run is één rit, het gemiddelde is de hele klas (R1.4) | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Het bestand [epidemie.py](epidemie.py) op de leeromgeving; overtypen kost te veel tijd. Computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny).
- `random.random()` geeft bij dezelfde seed altijd dezelfde reeks, maar `random.randrange` kan per Python-versie iets afwijken (Python-documentatie, module random, "Notes on Reproducibility", geraadpleegd 8 december 2026); de conclusie blijft.
- De grafiek op slide 7 gebruikt dit model met `random.seed(5)` en twintig runs achter elkaar; de eerste run heeft een piek van 33 mensen op dag 17 en 95 mensen ziek geweest. Het voorbeeld op slide 12 gebruikt `random.seed(59)`.
- Het SIR-model komt van Kermack en McKendrick: "A Contribution to the Mathematical Theory of Epidemics", Proc. R. Soc. Lond. A 115 (772), 700-721, 1927, doi:10.1098/rspa.1927.0118, https://math.unm.edu/~sulsky/mathcamp/KermackMcKendrick1927.pdf (geraadpleegd 8 december 2026). De getallen (4 ontmoetingen, 15% besmetting, 20% herstel) horen bij geen echte ziekte.
- R₀ in opdracht 4 volgt het RIVM: H. Heesterbeek, Infectieziekten-Bulletin 4(2), 1993, https://rivm.nl/sites/default/files/2018-11/1993_02.pdf (geraadpleegd 8 december 2026). Er staan geen waarden van echte ziektes bij; laat een leerling die ernaar vraagt het zelf opzoeken.
