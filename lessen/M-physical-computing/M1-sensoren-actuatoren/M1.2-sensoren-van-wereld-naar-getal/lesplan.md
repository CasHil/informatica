# Lesplan M1.2: Sensoren, van de wereld naar een getal

| | |
| --- | --- |
| **Code** | M1.2 |
| **Domein** | M Physical computing, subdomein M1 Sensoren en actuatoren |
| **Eindtermen** | M1 (sensoren herkennen en functioneel beschrijven: wat voor getal ze geven en wat je ermee beslist) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M1.1 Een computer die voelt en beweegt |
| **Volgende les** | M1.3 Actuatoren: van een getal naar de wereld |
| **Voorkennis** | sensor, actuator, microcontroller, de keten merken, beslissen, doen, en een knopprogramma op de micro:bit of in de simulatie (M1.1); `if` en `else` (D1.5); `<` en `<=` (D1.5, D1.6); constanten met hoofdletters bovenaan het programma (D1.20); delen met `/` geeft een kommagetal en `round` (D1.4); functies met parameters en `return` (D1.10, D1.11); randgevallen kiezen bij tests (D2.3) |

**Aanname over de lessen om deze heen.** M1.1 heeft de keten, de drie namen, `start.py` en `sim_microbit.py` gegeven (zie het lesplan van M1.1, Materiaal). M1.3 gaat over de andere kant: een getal dat een actuator aanstuurt (`write_digital`, `write_analog`). Ruis en ijken komen in M1.4: daarom doe ik hier de omrekening met een gegeven verhouding (0 is 0 procent, het maximum is 100 procent) en kies de leerling een drempel zonder dat ik meetfouten uitleg. M1.4 gaat ervan uit dat de leerling `pin0.read_analog()` en het bereik 0 tot en met 1023 kent en een getal kan omrekenen met een gegeven formule; beide staan hier.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een sensor **bepalen** of hij digitaal (twee waarden) of analoog (veel waarden) is, en het bereik van `read_analog()` en `read_light_level()` noemen (begrijpen). Je laat het zien door bij vijf sensoren digitaal of analoog en het bereik op te schrijven;
2. met een drempel in een `if` van een sensorgetal een besluit maken, en **voorspellen** wat er gebeurt als het getal gelijk is aan de drempel (toepassen). Je laat het zien door bij een drempel en een meting op te schrijven of de lamp aan of uit is;
3. een ruwe sensorwaarde **omrekenen** naar procent, met de hand en in Python (toepassen). Je laat het zien door een gegeven waarde om te rekenen en de berekening op te schrijven.

Waarom dit ertoe doet: een computer begrijpt alleen getallen. Elke sensor, van een thermostaat tot een telefoon, geeft er één. Wat dat getal betekent, en welke grens een besluit maakt, bepaal jij. Zonder dit stuur je alleen op een gok.

De doelen komen op slide 6, na het kiezen van een grens. Dat is een bewuste keuze: de leerlingen ontdekken dat er geen "goed getal" is, daarna geef ik het een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

Tijden: 4 + 8 + 1 + 5 + 5 + 7 + 6 + 10 + 4 = 50 minuten.

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Traceervraag over het knopprogramma, wisbordjes, drie mondelinge vragen | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 3, 4, 5 | Dag aan lichtmetingen, "onder welk getal gaat de lamp aan?", schuif voor de grens | Schrijft een getal op, ziet wat het gevolg is |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en controle 1 | 7, 8 | De drempel in code, wisbordvraag over het randgeval | Voorspelt, schrijft, steekt op |
| 0:18 | Uitleg stap 2 en controle 2 | 9, 10 | Digitaal en analoog, bereiken, wisbordvraag | Voorspelt het bereik, schrijft, steekt op |
| 0:23 | Uitleg stap 3, voordoen en controle 3 | 11, 12, 13 | Omrekenen naar procent, hardop denken, wisbordvraag | Voorspelt, volgt, schrijft, steekt op |
| 0:30 | Begeleide inoefening en controle 4 | 14 | Meet het licht, kies een drempel | Meet, schrijft het getal op |
| 0:36 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 4 minuten, met een klik per denkstap. Daarna beantwoordt de klas slide 8.

Loopt de les uit: sla slide 9 en 10 samen in één minuut af (de leerlingen lezen de bereiken zelf van het scherm; doel 1 komt dan terug in het exit-ticket) en maak opdracht 3b en 4 huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit M1.1, als traceervraag: knop A is niet ingedrukt, wat zie je op het display? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (leeg): `is_pressed()` is onwaar, dus de `else` draait.
- Wie A kiest (blij gezicht), leest de `if` als "altijd".
- Wie C kiest (foutmelding), ziet geen fout: de code is goed, alleen de knop is los.
- Wie D kiest (verdrietig), haalt het gezicht uit M1.1 erbij dat hier niet in staat.
- Wat een fout antwoord zegt: wie dit niet kan nalopen, kan straks de drempel in een `if` niet lezen. Dan doe ik bij slide 7 extra tijd per regel.
- Vraag, mondeling: "Een nachtlamp gaat aan als het donker wordt. Wat is de sensor en wat de actuator?" (de lichtsensor en de lamp, M1.1). Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
- Ophaalvraag uit D1.4, mondeling: "Wat geeft `7 / 2` in Python?" (3,5; delen met `/` geeft een kommagetal). Dat heb ik bij het omrekenen op slide 12 nodig. Een fout antwoord (3) betekent dat `/` en `//` nog door elkaar lopen.
- Zaten bij het exit-ticket van M1.1 veel fouten in vraag 3 (de knopregel)? Zet dan eerst `if button_a.is_pressed():` op het bord en vraag waar de haakjes en de dubbele punt horen. Dat kost één minuut. Zaten er veel fouten in vraag 1 of 2? Vraag dan bij de nachtlamp ook naar de actuator en laat een leerling een sensor van de micro:bit noemen.
- Vervolgvraag mondeling: "Een knop geeft ja of nee. Wat geeft een lichtsensor aan de computer door?" Laat de klas zoeken. Het antwoord is een getal; dat is de les van vandaag.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een sensorgetal is geen besluit: jij kiest een grens (zelf ontdekt) | Nog geen code |
| 1 | 7 | De drempel als getal in een `if`, en het randgeval | Meetfouten en een flikkerende lamp (M1.4) |
| 2 | 9 | Digitaal is twee waarden, analoog is veel waarden, met een bereik | Hoe de omzetting werkt (alleen vwo, opdracht 6) |
| 3 | 11, 12 | Omrekenen van het bereik naar procent | Ijken met twee punten (M1.4), andere eenheden dan procent (alleen havo, opdracht 5) |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3: één dag aan metingen van een lichtsensor in een kamer, elk uur een getal van 0 (donker) tot 255 (fel). Iedereen schrijft op het wisbordje: onder welk getal moet de nachtlamp aan? Een getal, geen woord. Op mijn teken tegelijk omhoog. Ik schrijf de getallen op het bord.
2. Slide 4: de schuif is de grens, de gele staafjes zijn de uren waarop de lamp aan zou gaan. Ik zet de schuif op de getallen van de klas, een voor een, en vraag steeds: "Is dit wat jullie wilden?" Bij 20 gaat de lamp laat aan. Bij 100 gaat hij ook om 13 uur aan, midden op de dag, want er trok een wolk voorbij (95). Bij 150 brandt hij al om 8 uur.
3. De klas zegt: "Er is niet één goed getal; het hangt ervan af wat je wilt." Pas dan slide 5: "Een getal is geen oordeel. Jij kiest de drempel."

**Demo's.** Op slide 3 voorspelt de klas een grens, op slide 4 de uitkomst bij een grens. De klas let op welke uren geel worden. Een leerling verklaart waarom de lamp bij 100 om 13 uur aan gaat: het getal klopt, de grens maakt het besluit. Op slide 11 voorspelt de klas het procent bij 512, let ze op wat de uitvoer doet bij een andere schuifstand, en verklaart een leerling hoe 512 bij 50 komt.

**Verbinding:** op slide 7 wijs ik bij `licht < DREMPEL` de schuif van slide 4 aan: dezelfde grens in twee weergaven, de schuif en de code (van weergave naar weergave). Bij slide 12 koppel ik de formule aan de schaal van slide 11.

Ik zeg tot slide 5 niets over de term drempel. Vragen die helpen: "Waarom 20? Waarom 100?", "Is dit een fout van de sensor, of van de grens?" (de grens; het getal om 13 uur klopt gewoon).

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** De drempel in code, één klik per denkstap. Ik loop de code regel voor regel na en noem de waarden hardop: bij `licht` 80 en `DREMPEL` 100 is `80 < 100` waar, dus het hartje. Haakt een leerling af, dan ga ik een klik terug en laat ik een leerling de regel in eigen woorden zeggen voordat ik doorga.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Dit is het knopprogramma van vorige les, maar nu met een getal in plaats van een knop." |
| 1 | "`DREMPEL` staat bovenaan, met hoofdletters: een getal dat ik kan veranderen zonder de rest aan te raken." |
| 2 | "`licht` is wat de sensor nu zegt, een getal van 0 tot 255. `read_light_level()` meet met de lampjes van het display zelf." |
| 3 | "`licht < DREMPEL`: is het getal kleiner dan mijn grens? Dat is het besluit." |
| 4 | "Ja: het hartje aan. Nee: het display leeg." |
| 5 | "`sleep(200)`: vijf keer per seconde kijken is genoeg." |

**Slide 12, 3 minuten.** Omrekenen, één klik per stap, met de gedachte uitgesproken:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "De sensor geeft 512. Dat is een getal tussen 0 en 1023, maar wat zegt dat mij?" |
| 2 | "Ik wil procent. Eerst keer 100: dat geeft 51200. Dan delen door het grootste getal dat de sensor kan geven, 1023: bijna 50,05. Afronden met `round`: 50." |
| 3 | "Dat is een half draaiknopje, dus 50 procent. Het klopt met wat ik net zag op de schuif." |

Ik zeg erbij: "Waarde gedeeld door het maximum is een deel van het geheel. Keer 100 maakt er procent van." De formule voor een andere sensor gaat net zo: `round(waarde * 100 / maximum)`.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | `DREMPEL` is 100, de sensor geeft 100: brandt de lamp? | D (uit, want 100 < 100 is onwaar) | 2 | Nog twee voorbeelden op het bord: 99 en 101 |
| 2 | 10 | Welk getal kan `pin0.read_digital()` niet geven? | C (512) | 1 | Slide 9, klik 2 en 4 |
| 3 | 13 | De sensor geeft 256: hoeveel procent ongeveer? | A (25%) | 3 | Slide 11, schuif naar 256 en 512 |
| 4 | 14 | Schrijf het getal dat jouw sensor in het donker geeft | een getal dicht bij 0 | 2, 3 | Samen het programma bekijken (zie hieronder) |

**Begeleide inoefening (slide 14, 6 minuten), werkblad opdracht 1.**

- Ik doe: ik voeg `print(licht)` toe aan het programma van slide 7, start het en laat zien waar de uitvoer verschijnt (micro:bit: seriële console in de editor, nakijken, zie Materiaal; simulatie: in de gewone uitvoer).
- Wij doen: één tweetal laat zijn getal zien, eerst zonder en dan met de hand op het display (op de micro:bit). In de simulatie geeft `sim.wereld.licht` een vaste reeks; dan lezen we samen een paar getallen uit de uitvoer.
- Jij doet: iedereen meet en schrijft het getal op het wisbordje, met de hand erop. Controle 4: op mijn teken omhoog. Daarna kiest ieder een drempel tussen het donkerste en het lichtste getal.
- Tweetallen: ik stel ze samen en leg uit waarom. De bestuurder typt en zegt wat hij doet, de navigator denkt mee en let op fouten. Ze wisselen na ongeveer vijf minuten.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (aan): de leerling leest `<` als "kleiner dan of gelijk aan". Schrijf `<` en `<=` onder elkaar; dat zijn twee verschillende vragen.
- Moment 1, antwoord B: de leerling denkt dat de lamp zelf kiest. Het besluit staat in het programma.
- Moment 1, antwoord C: de leerling verwacht een fout bij een getal dat gelijk is aan de drempel. Elk getal mag in een vergelijking; de uitkomst is hier onwaar.
- Moment 2, antwoord A of B: de leerling leest de vraag omgedraaid ("welk kan wel"). Lees hem hardop.
- Moment 2, antwoord D: het verschil tussen digitaal en analoog is nog niet duidelijk. Terug naar slide 9, klik 2 en 4.
- Moment 3, antwoord B (10%): de leerling deelt door 10 zoals bij "van 1023 naar 100". Vraag: "Is 256 de helft van 1023?" (nee, een kwart).
- Moment 3, antwoord C (50%): de leerling ziet 256 als de helft van 512 en vergeet dat de schaal tot 1023 loopt. Teken de schaal van 0 tot 1023 op het bord en zet 256 erop.
- Moment 3, antwoord D (256%): de leerling schrijft de waarde over. Vraag: "Kan het meer dan 100 procent zijn?"
- Moment 4, een getal boven 150 op de micro:bit: de hand dekt niet de lampjes af; de sensor ziet nog licht. Hand erop en nog een keer.

## Zelfstandig werken

**Slide 15, 10 minuten.** Alleen starten als moment 3 en 4 goed gingen. Anders eerst opdracht 3 klassikaal en de tijd voor zelfstandig werken inkorten.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: opdracht 1 tot en met 4 voor iedereen; thuis havo opdracht 5, vwo opdracht 6.
- Hoe: alleen, behalve opdracht 1c in je tweetal. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 5 of 6 en wat niet af is, doe je thuis.
- Klaar: opdracht 5 of 6.

Budget (de computer en de editor staan al aan vanaf de begeleide inoefening):

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1a, 1b | vastzetting | De dag met drempel 100 en een eigen drempel (1c is de meting in de begeleide inoefening; de simulatieregels en de vraag naar de tijden zijn extra) | 3 | in de les | in de les |
| 2 | vastzetting | Vijf sensoren: digitaal of analoog, met bereik | 1 | in de les | in de les |
| 3a, 3c | vastzetting | Omrekentabel en een losse som | 3 | in de les | in de les |
| 3b, 4 | synthese | De functies `naar_procent` en `lamp_aan` schrijven en testen | 3 | begin in de les | begin in de les |
| 5 | verdieping | Een andere eenheid: graden uit een ruwe waarde | 10 | huiswerk | extra |
| 6 | verdieping | Hoe fijn is een stap? Het aantal bits en de stapgrootte | 10 | extra | huiswerk |

Huiswerk: havo ongeveer 10 minuten (opdracht 5), vwo ongeveer 10 minuten (opdracht 6). Wie opdracht 3b of 4 niet af heeft, maakt die eerst af (ongeveer 8 minuten erbij).

Ik loop eerst langs de tweetallen die bij de wisbordjes twijfelden. Wie bij moment 3 of 4 onder de balk zat, werkt eerst met mij aan opdracht 1b, de makkelijkste. Opdracht 3b en 4 kunnen op elke computer met Python; alleen 1c gebruikt de micro:bit of de simulatie. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Wat is je volgende stap?", bij 3 en 4 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Welk bereik heeft `pin0.read_analog()`? (doel 1; antwoord: 0 tot en met 1023)
2. `DREMPEL` is 60 en de sensor geeft 59. Lamp aan of uit? Waarom? (doel 2; antwoord: aan, want 59 < 60 is waar)
3. De sensor geeft 1023. Hoeveel procent is dat? (doel 3; antwoord: 100)

Na de les noteer ik per vraag het percentage: goed … %, fout … %. Is minder dan 80% goed bij vraag 2, dan begin ik M1.3 met één herhaling van `<` en `<=`. Is het bij vraag 3 minder dan 80%, dan begin ik M1.3 met één omrekenvoorbeeld.

Slide 17 is de vooruitblik: nu is de wereld een getal. Hoe maak je van een getal licht, geluid of beweging? Dat is M1.3.

## Differentiatie havo/vwo

- **Havo:** alles tot en met opdracht 4 in de les. Opdracht 5 (graden uit een ruwe waarde, met een gegeven formule) als huiswerk. Het besluit mag in gewone woorden.
- **Vwo:** opdracht 6 als huiswerk: een sensor met meer bits heeft fijnere stappen, en de stapgrootte is het bereik gedeeld door het aantal stappen. Het vwo ziet in de inleiding van opdracht 6 waarom 1023 en niet 1024 het maximum is (10 bits geven 1024 getallen, van 0 tot en met 1023) en gebruikt dat in 6a.
- **Sneller klaar (beide):** opdracht 5 of, als die al is gedaan, de dag in de simulatie met een eigen drempel (opdracht 1c) en zoeken naar de drempel die het minst vaak schakelt.
- **Meer steun nodig:** opdracht 1a en 3a met de tabel van slide 11 erbij; de eerste omrekening samen met mij.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Drempel | drempel | Het getal waarbij een besluit omslaat | `DREMPEL = 100` in `licht < DREMPEL` | Het getal dat de sensor geeft |
| Digitaal | digitaal | Een sensor met twee waarden | `button_a.is_pressed()`: `True` of `False` | `pin0.read_analog()` |
| Analoog | analoog | Een sensor met een heel bereik aan waarden | `pin0.read_analog()`: 0 tot en met 1023 | `pin0.read_digital()` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het sensorgetal is zelf het besluit of "de" waarheid | Leerling zoekt "het goede getal" voor een grens | Slide 3 en 4: de klas kiest eerst zelf een grens | Slide 4: dezelfde getallen, een andere grens, een ander gedrag | Hypothese |
| `<` en `<=` doen hetzelfde | Antwoord A bij moment 1 | Controle 1 vraagt naar het getal gelijk aan de drempel | `<` en `<=` onder elkaar, met 100 als voorbeeld | Hypothese |
| Een sensor geeft altijd 0 tot 100 | Leerling kent de procentschaal van het scherm | Slide 9 toont per sensor een eigen bereik | Slide 9: elke sensor heeft een eigen bereik, daarom rekenen we om | Hypothese |
| Omrekenen is delen door 10 of 100 | Antwoord B bij moment 3 | Slide 11: eerst voorspellen bij 512 | Teken de schaal van 0 tot 1023 en zet er 256 en 512 op | Hypothese |
| De lichtsensor is een apart onderdeel | Zoekt het ding op het bord | Ik zeg bij slide 7 dat het display zelf licht meet | Het display meet zelf licht met zijn lampjes (nakijken, zie Materiaal) | Hypothese |
| Een groter getal betekent iets "beters" | Verwart licht en donker | De dag op slide 3 laat zien dat 0 donker is en 255 fel | Het getal is hoger bij meer licht; de richting is een afspraak van de sensor | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- M1.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Micro:bits met USB-kabels, of computers met `start.py` en `sim_microbit.py` uit M1.1 (`materiaal/` van M1.1). Een draaiknop (potmeter) op pin0 is een mooi extra, maar niet nodig: de les werkt met de lichtsensor van het display.
- De simulatie voor de docent (`MicrobitSim`, slide 11) en de afspraken over de Python-simulatie staan in het lesplan van M1.1. Dit deck laadt `MicrobitSim.vue` uit de map van M1.1.
- Slide 3, 4 en 11 zijn interactief of tonen een schuif en hangen niet aan het kliknummer: bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Eigen onderdeel: `components/DrempelDag.vue` (een dag aan metingen met een schuif voor de grens; de uitkomst klopt met opdracht 1 en antwoorden). Het dient doel 2: de klas ziet wat een grens met het besluit doet.
- De micro:bit of de simulatie dient doel 2 en 3 (zelf een getal meten en een drempel kiezen); `MicrobitSim` op slide 11 dient doel 3.
- De dag aan lichtmetingen is verzonnen (24 getallen, met een wolk om 13 uur) en geen echte meting.
- Voor een echte micro:bit gelden deze punten. Het bereik van `display.read_light_level()` (0 tot 255) en van `pin0.read_analog()` (0 tot 1023) staat in de MicroPython-documentatie van de micro:bit (microbit-micropython.readthedocs.io). Of het display tegelijk als lamp en als lichtsensor werkt: bij flikkeren neemt de leerling `print(licht)` in plaats van het hartje. `print` gaat op de micro:bit naar de seriële console van de editor (in python.microbit.org te openen) (bron: BBC micro:bit MicroPython docs (pin.html, display.html) en Python Editor user guide, https://microbit-micropython.readthedocs.io/en/v2-docs/pin.html, geraadpleegd 2026-12-07).
- Python 3.11 of nieuwer. De les toont geen foutmeldingen, dus er is geen verschil met oudere versies.
