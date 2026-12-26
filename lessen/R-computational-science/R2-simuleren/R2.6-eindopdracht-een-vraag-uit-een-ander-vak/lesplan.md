# Lesplan R2.6: Eindopdracht: een vraag beantwoorden met je model

"Wat gebeurt er met de konijnen als het eiland kleiner wordt?" Mooie vraag, maar een model kan er nog niets mee. Wat meet je, en waarmee vergelijk je? De klas maakt hem stap voor stap scherper. Daarna doen de leerlingen hetzelfde met hun eigen vraag uit een ander vak. Ze voeren een eerlijke proef uit met hun model en geven een antwoord, met de getallen en de voorwaarden erbij.

| | |
| --- | --- |
| **Code** | R2.6 |
| **Domein** | R Computational science, subdomein R2 Simuleren |
| **Eindtermen** | R1 (modelleren), R2 (modellen en simulaties gebruiken om een verschijnsel te onderzoeken: een vraag stellen, een proef opzetten, uitvoeren en beoordelen, een conclusie trekken) |
| **Niveau** | havo en vwo, met een eigen route bij de eisen |
| **Duur** | 50 minuten (tweede en laatste les van de eindopdracht, laatste les van het thema) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R2.5 Practicum: je eigen model bouwen |
| **Volgende les** | geen: dit is de laatste les van thema R; daarna verslag en gesprek (buiten de les) |
| **Voorkennis** | de modelkaart, de handrekening, het controlefeit en een model dat draait (mijlpaal 2) (R2.5); een eerlijke proef, het plan van vijf regels, herhalen bij toeval en een conclusie in drie delen (R2.4); een model naast metingen leggen (R2.3); aanname en instelling (R1.1); toestand en modelregel (R1.2); de tijdstap (R1.3) |

**Wat deze les is.** Een practicum in vaste volgorde: mijlpaal 2 laten aftekenen, een vraag stellen en een proef plannen (mijlpaal 3), de proef doen en de conclusie schrijven (mijlpaal 4). Het verslag (mijlpaal 5) en het gesprek volgen na de les. De rubric, het cijfer en de vragen voor het gesprek staan onder Zelfstandig werken.

**Wat terugkomt.** Het proefplan en de conclusie in drie delen komen uit R2.4; de tijdstap telt als instelling, dus die hoort bij wat gelijk blijft. Vwo noemt in de conclusie een aanname (R1.1).

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een vraag **stellen** die het eigen model kan beantwoorden, met iets om te meten, één instelling om te veranderen en wat gelijk blijft (toepassen). Je ziet het aan de vraag en het proefplan van opdracht 2.
2. een eerlijke proef **uitvoeren** met het model en de uitkomsten in een tabel zetten (toepassen). Je ziet het aan de tabel van opdracht 3.
3. een conclusie **schrijven** in drie delen: in dit model, met getallen, met voorwaarden (toepassen). Je ziet het aan de zin van opdracht 5.

De doelen komen op slide 6, nadat de klas heeft gezien dat de tijd tot een vol eiland nauwelijks meegroeit met de grootte van het eiland.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over het controlefeit | Schrijft een letter op |
| 0:01 | Voorkennis activeren | 3 | Doet steekproeven bij mijlpaal 2 | Laat het model zien aan een buurtweetal (opdracht 1) |
| 0:05 | Ontdekken | 4 | Plaats 500, 1000, 2000: hoeveel jaar? | Voorspelt |
| 0:08 | Ontdekken | 5 | Een vage vraag wordt scherp, 3 klikken | Zegt wat er ontbreekt |
| 0:11 | Leerdoelen | 6 | Noemt de doelen | Luistert |
| 0:12 | Controle van begrip | 7 | Welke proef is eerlijk? | Schrijft een letter op |
| 0:14 | Voordoen | 8 | Het proefplan voor sparen, 5 klikken | Zegt mee wat verandert en wat gelijk blijft |
| 0:19 | Begeleide inoefening | 9 | Deelt werkblad uit, niveaus van de conclusie | Beoordeelt twee voorbeeldzinnen |
| 0:22 | Controle van begrip | 10 | Welke conclusie scoort het hoogst? | Schrijft een letter op |
| 0:24 | Planning | 11 | De route, inleverdatum en gesprek | Schrijft de data op |
| 0:25 | Controle van begrip | 12 | Een AI-chatbot schrijft je code | Schrijft een letter op |
| 0:27 | Zelfstandig werken, deel 1 | 13 | Doet steekproeven bij mijlpaal 3 | Opdracht 2 op papier |
| 0:33 | Zelfstandig werken, deel 2 | 14 | Loopt rond, steekproeven bij mijlpaal 4 | Opdracht 3 en 5 op de computer |
| 0:46 | Afsluiting | 15 | Exit-ticket, sluit het thema af | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 5 minuten, en de klas zegt mee.

> **Loopt de les uit?** Geef bij slide 9 één voorbeeldzin in plaats van twee (1 minuut) en vat slide 11 samen in één zin (1 minuut). Sla de drie controles, de controle van mijlpaal 3 en het exit-ticket nooit over; mijlpaal 4 wordt dan huiswerk.

## Voorkennis activeren

**Slide 2, 1 minuut.** "Je model draait. Wat leg je naast de uitvoer?" Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C, je controlefeit.
- A (de uitvoer van je partner): kan dezelfde fout hebben. B (je vraag): die komt pas na het controleren. D (een tweede run): geeft zonder toeval hetzelfde.
- Onder de 80%: noem het controlefeit van het konijnenmodel (het aantal stopt bij de plaats) en ga door.

Daarna mondeling: "Wat doet `random.seed` in een model met toeval?" Goed: dezelfde seed geeft dezelfde run. Je hebt dat straks nodig bij de herhaling in het proefplan.

**Slide 3, 4 minuten.** Tweetallen laten aan een buurtweetal zien dat hun model draait; de punten staan op de dia. Aftekenen (opdracht 1) doen ze bij slide 9, als ze het werkblad krijgen. Doe steekproeven: "Leg regel 4 uit." Wie zonder werkend model komt, krijgt de uitwerking van model D, vult daarmee de vraag en het proefplan in en repareert het eigen model thuis.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 en 5 | Een goede vraag zegt wat je meet, wat je verandert en waarmee je vergelijkt | Een hypothese met kansrekening |
| 1 | 7 en 8 | Een proefplan van vijf regels, voordat je het programma draait | Formules voor het aantal runs |
| 2 | 9 | De niveaus van de conclusie (één onderdeel van de beoordeling) | De rest van de rubric; die staat op het werkblad |

**Slide 4, 3 minuten.** "Plaats 500, 1000 of 2000: na hoeveel jaar is het eiland voor 90% vol?" Laat eerst voorspellen. Goed: B, een paar jaar langer; het model geeft 12, 13 en 15 jaar. De meesten denken aan twee keer zo lang. Vraag "Waarom niet?" en laat een leerling het uitleggen: in het begin remt het model nog bijna niet, dus de plaats telt pas aan het eind.

**Slide 5, 3 minuten.** Een vage vraag wordt in drie klikken scherp. Laat voor elke klik opschrijven wat er ontbreekt en vraag steeds: "Kun je dit getal meten?" Zeg tot slot: "Een goede vraag zegt wat je verandert, wat je meet en waarmee je vergelijkt."

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** Het proefplan voor model D (sparen), één klik per regel.

De zinnen per klik staan in de notities.

De uitkomst is 23, 15 en 11 jaar. Vraag: "Halveert de tijd als je twee keer zoveel inlegt?" Nee, 15 tegen 23, want ook de rente over het begin telt mee. Sluit af met: "Dit is mijn plan. Pas als het klopt, draai ik het programma."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; doe anders eerst de actie uit de laatste kolom.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke proef is eerlijk bij een vraag over de groei? | C: groei 0,25, 0,5 en 1,0, steeds plaats 1000 en begin 20 | 2 | Een kolom per instelling op het bord; kruis aan wat verandert |
| 1b | 7 | Een tweetal draait eerst het programma en bedenkt dan wat het meet. Is dat een proefplan? (ja of nee) | Nee | 2 | Zeg: het plan staat er vóór de run, met de vijf regels van slide 8 |
| 2 | 10 | Welke conclusie scoort het hoogst? | A: in dit model, 12, 13 en 15 jaar, met voorwaarden | 3 | Leg elke optie langs de drie delen |
| 3 | 12 | Je laat een AI-chatbot je code schrijven. Wat doe je? | D: opschrijven wat het deed en de code kunnen uitleggen | 3 | Lees "Eigen werk" op het werkblad samen |

Wat een fout antwoord betekent:

- Moment 1b, ja: de leerling ziet een plan als iets wat je achteraf opschrijft.
- Moment 1, A: verandert twee dingen (R2.4). B: heeft niets om mee te vergelijken. D: verandert het begin, en dat is ook een instelling.
- Moment 2, B: springt van het model naar de echte wereld. C: denkt dat het model iets bewijst. D: klopt niet, de plaats maakt wel iets uit, alleen weinig.
- Moment 3, A en B: verzwijgen de hulp. C: is overschrijven.

**Slide 9, 3 minuten.** De niveaus van de conclusie, met een voorbeeldzin per niveau bij het konijnenmodel (de zinnen staan onder Zelfstandig werken). Lees daarna twee zinnen voor; de klas steekt 0 tot 3 vingers op voor het niveau. Help wie twijfelt met een vraag: "Wat weet je nu al over de drie delen?"

## Zelfstandig werken

**Slide 13, 6 minuten: opdracht 2, op papier.** Iedereen werkt alleen, op het model van het tweetal, met een eigen vraag. Dertig keer aftekenen past niet in zes minuten. Daarom controleert de buur de vier punten van opdracht 2d en tekent af; jij doet steekproeven (bij toeval minstens 20 runs, vwo 50). Vast? Eerst een hint achter op het werkblad, dan de buur, dan jij. Zit een leerling vast, pak dan een voorbeeldvraag uit de tabel hieronder.

**Slide 14, 13 minuten: opdracht 3 en 5, op de computer.** Iedereen draait een eigen proef met het gezamenlijke model. De buur tekent mijlpaal 4 af bij een tabel met minstens drie waarden en een conclusie in drie delen; jij doet steekproeven. Zeg om 0:44: "Schrijf in je logboek wat af is en wat je thuis doet."

De eerste twee minuten van elk deel werkt iedereen alleen. Begin bij wie bij controle 1 of 2 fout zat, met het proefplan voor model D zoals op slide 8. Zie je twee veranderde instellingen, een conclusie zonder voorwaarden of een model met toeval dat één keer gedraaid is, vraag dan: "Wat veranderde je? Wat bleef gelijk? Hoe vaak draaide je?"

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Mijlpaal 2 laten aftekenen | in de les | in de les |
| 2 | Vraag en proefplan | in de les; bij toeval 20 runs | in de les; bij toeval 50 runs |
| 3 | De proef | in de les | in de les |
| 4 | Een tweede proef | extra | thuis |
| 5 | Conclusie | drie delen | drie delen en een aanname |
| 6 | Verslag | thuis | thuis |
| 7 | Waar houdt je conclusie op? | extra | extra |

**Huiswerk:** mijlpaal 4 als die nog niet af is, en het verslag. Havo ongeveer 45 minuten, vwo ongeveer 60 (met de tweede proef). Daarna volgt het gesprek.

### Mijlpalen aftekenen

- **Mijlpaal 2** (het model draait en klopt): het programma draait zonder fouten, de eerste twee stappen zijn gelijk aan de handrekening, en in het logboek staat of de uitvoer klopt met het controlefeit.
- **Mijlpaal 3** (vraag en proefplan, de buur controleert, jij doet steekproeven): een vraag met iets om te meten, één instelling die verandert (met waarden), wat gelijk blijft en de herhaling.
- **Mijlpaal 4** (proeven en conclusie, de buur controleert, jij doet steekproeven): een tabel met minstens drie waarden en een conclusie in drie delen.
- **Mijlpaal 5**: verslag ingeleverd en gesprek gehad.

### Voorbeeldvragen per model

Een leerling mag een eigen vraag kiezen. Gebruik deze vragen als iemand vastzit. Bij model A is het antwoord een gemiddelde over 20 runs (seed 1 tot en met 20).

| Model | Vraag | Verander | Gelijk | Antwoord |
| --- | --- | --- | --- | --- |
| A verval | Na hoeveel stappen is de helft over? | kans 0,05, 0,1 en 0,2 | begin 1000 | 14,0; 7,1; 3,9 |
| B konijnen | Na hoeveel jaar is het eiland voor 90% vol? | plaats 500, 1000, 2000 | groei 0,5, begin 20 | 12, 13, 15 jaar |
| B konijnen (vwo) | Idem | groei 0,25, 0,5, 1,0 | plaats 1000, begin 20 | 26, 13, 7 jaar |
| C springer | Welke snelheid na 60 s? | c 0,002, 0,0032, 0,005 | g 9,8, begin 0 | 70,0; 55,3; 44,3 m/s |
| D sparen | Na hoeveel jaar is het saldo 3000? | inleg 50, 100, 150 | begin 1000, rente 0,02 | 23, 15, 11 jaar |
| D sparen (vwo) | Idem | rente 0,01, 0,02, 0,04 | begin 1000, inleg 100 | 17, 15, 12 jaar |
| E medicijn | Wat is de hoogste hoeveelheid? | interval 6, 8, 12 uur | dosis 100, afbraak 0,15 | 160,6; 137,5; 116,6 mg |
| E medicijn (vwo) | Idem | afbraak 0,1, 0,15, 0,2 | dosis 100, interval 8 | 175,6; 137,5; 120,2 mg |

### Een conclusie op drie niveaus (model B)

- **Niveau 1:** "Op een groot eiland duurt het langer." Geen getallen, en het eiland is geen echt eiland.
- **Niveau 2:** "In dit model duurt het bij plaats 500, 1000 en 2000 12, 13 en 15 jaar voor het eiland voor 90% vol is."
- **Niveau 3:** dezelfde zin, plus de voorwaarden: "(groei 0,5, begin 20 konijnen, één run per plaats). De plaats telt dus weinig: een eiland dat vier keer zo groot is, kost maar drie jaar extra."
- **Vwo, niveau 3:** ook een aanname: "Dit geldt als de instelling groei (0,5) elk jaar hetzelfde blijft. In het echt kan een strenge winter of een ziekte de groei in sommige jaren verlagen, en dan duurt het langer."

### Beoordelen

Punten per onderdeel = weging × niveau : 3. Niveau 0 betekent dat het onderdeel ontbreekt. Cijfer = 1 + 9 × punten : 100. Overal niveau 2 geeft 66,7 punten en een 7,0. De niveaus 3, 3, 2, 2, 2, 3, 1 geven 75 punten en een 7,8. Havo en vwo gebruiken dezelfde rubric; vwo heeft extra eisen voor niveau 3.

| Onderdeel (weging) | Niveau 1 | Niveau 2 | Niveau 3 |
| --- | --- | --- | --- |
| Modelkaart en model (25, samen) | Kaart onvolledig, of model past niet bij de kaart | Volledige kaart, model draait zoals de kaart | Ook namen bovenaan en leesbare code |
| Controle van het model (10, samen) | Controlefeit, uitvoer er niet naast gelegd | Handrekening en uitvoer naast het controlefeit | Ook een gevonden verschil met oorzaak (vwo: tweede controlefeit) |
| Vraag en proefplan (15) | Vage vraag, of plan onvolledig | Precieze vraag en de vijf regels van het plan | Ook een reden voor de waarden en het aantal runs |
| Proeven en resultaten (15) | Geen tabel, of twee instellingen veranderd | Eén instelling, drie waarden, tabel | Ook herhaling bij toeval met kleinste en grootste, of een tweede proef (vwo: tweede proef verplicht) |
| Conclusie (15) | Zonder getallen, of over de echte wereld | In dit model, met getallen | Ook voorwaarden (vwo: en een aanname) |
| Verslag (5) | Een of twee delen ontbreken | Alle zes delen | Ook getallen kloppen, hulp vermeld, code erbij |
| Uitleg in het gesprek (15) | Legt een deel uit, met hulp | Legt code, keuzes en proef uit | Ook voorspellen en zeggen wat het model niet kan |

Het tweetal krijgt voor modelkaart en model en voor de controle dezelfde niveaus. Kan een partner in het gesprek de eigen code niet uitleggen, dan krijgt die partner voor die twee onderdelen een eigen niveau, hoogstens 1. De rest is individueel: partners hebben verschillende vragen en verslagen op hetzelfde model. Identieke verslagen: eerst een gesprek met beiden. Een cijfer volgt pas als het verslag is ingeleverd en het gesprek is gehad.

### Het gesprek (5 minuten per leerling)

1. "Wat doet regel … van je programma?" Een regel naar keuze.
2. "Wat verandert er in je uitkomst als je … verandert? Voorspel het eerst." Laat de leerling daarna draaien.
3. "Hoe weet je dat je model klopt?" Controlefeit en handrekening.
4. "Waarom trek je deze conclusie en niet een sterkere?" Voorwaarden.
5. "Wat kan jouw model niet?" Dit hoort bij niveau 3.

Niveau 2 haalt wie vraag 1 tot en met 4 beantwoordt. Niveau 3 haalt wie ook vraag 5 beantwoordt, met een voorspelling bij vraag 2 die uitkomt. Kan de leerling een programma of verslag niet uitleggen, dan is het gesprek niveau 0 en volgt eerst een nieuw gesprek. Voor een klas van 28 leerlingen is dat ongeveer 140 minuten.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten (0:46 tot 0:50).** Op een briefje met naam, ieder voor zich, inleveren bij de deur:

1. Wat is jouw vraag en wat verander je? (doel 1; goed: een vraag met iets om te meten en één veranderde instelling)
2. Wat is je conclusie in drie delen? (doel 3; goed: in dit model, getallen, voorwaarden)
3. Wanneer lever je in en wat gebeurt er dan? (de inleverdatum en het gesprek)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Er is geen volgende les; bespreek een conclusie zonder voorwaarden in het gesprek, met de vraag "Waarom trek je deze conclusie en niet een sterkere?".

Sluit het thema af (laatste minuut): "Jullie hebben een model gebouwd, getest en er iets mee onderzocht. Een model is niet waar; dat zeg je in je conclusie."

## Differentiatie havo/vwo

- **Havo:** één proef met één instelling en drie waarden, één controlefeit, een conclusie in drie delen.
- **Vwo:** twee proeven (de tweede thuis, opdracht 4), twee controlefeiten en 50 runs bij een model met toeval. De conclusie noemt ook een aanname, bijvoorbeeld "de instelling groei is elk jaar hetzelfde" bij de konijnen.
- **Sneller klaar:** opdracht 4 of 7.
- **Meer steun nodig:** model D of B, een voorbeeldvraag uit de tabel, en het proefplan samen invullen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Eerlijke proef | eerlijke proef | Je verandert één instelling en houdt de rest gelijk | Alleen de plaats veranderen: 500, 1000, 2000 | Plaats én groei tegelijk veranderen |
| Proefplan | proefplan | Vraag, ik verander, gelijk, ik meet, herhaling | Het plan voor sparen op slide 8 | Eerst draaien en dan bedenken wat je meet |
| Conclusie | conclusie | In dit model, met getallen, met voorwaarden | "In dit model duurt het 12, 13 en 15 jaar (groei 0,5, begin 20)" | "Grote eilanden zijn beter voor echte konijnen" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Twee keer zo groot is twee keer zo lang (lineair denken) | A bij slide 4 | Eerst laten voorspellen | Slide 4: 12, 13, 15 jaar | [De Bock e.a. (2013)](https://doi.org/10.1007/s10763-013-9475-z), inleiding |
| Twee instellingen tegelijk veranderen levert een bruikbare vergelijking op | A bij controle 1 | Slide 8: "ik verander één ding" | Een kolom per instelling op het bord | [Peteranderl en Edelsbrunner (2020)](https://doi.org/10.3389/fpsyg.2020.531565), inleiding, over 'understanding' van confounded vergelijkingen |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling, met het werkblad van R2.5 erbij. Deel het nieuwe blad pas uit bij slide 9: het verklapt wat een goede vraag is.
- Per leerling een wisbordje, een stift en een briefje voor het exit-ticket. Een computer per leerling, vanaf het begin. Een paar prints van model D uit de [antwoorden van R2.5](../R2.5-practicum-een-eigen-model/antwoorden.md), voor wie zonder werkend model komt.
- Bepaal vóór de les de inleverdatum van het verslag en de dagen van de gesprekken (slide 11). Reken op ongeveer 5 minuten per leerling.
- Te laat inleveren, herkansing en de weging van het cijfer volgen de regels van de school (PTA); de rubric bepaalt alleen de punten.
- De getallen op de slides (12, 13 en 15 jaar; 23, 15 en 11 jaar) komen uit de programma's van model B en D uit R2.5 en zijn nagerekend met Python 3.15.
