# Lesplan R2.6: Eindopdracht: een vraag uit een ander vak

| | |
| --- | --- |
| **Code** | R2.6 |
| **Domein** | R Computational science, subdomein R2 Simuleren |
| **Eindtermen** | R1 (modelleren), R2 (modellen en simulaties gebruiken om een verschijnsel te onderzoeken: een vraag stellen, een proef opzetten, uitvoeren en beoordelen, een conclusie trekken) |
| **Niveau** | havo en vwo, met een eigen route bij de eisen |
| **Duur** | 50 minuten (tweede en laatste les van de eindopdracht, laatste les van het thema) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R2.5 Practicum: een eigen model |
| **Volgende les** | geen: dit is de laatste les van thema R; daarna verslag en gesprek (buiten de les) |
| **Voorkennis** | de modelkaart, de handrekening, het controlefeit en een model dat draait (mijlpaal 2) (R2.5); een eerlijke proef, het plan van vijf regels, herhalen bij toeval en een conclusie in drie delen (R2.4); een model naast metingen leggen (R2.3); aanname en instelling (R1.1); toestand en modelregel (R1.2); de tijdstap (R1.3) |

**Wat deze les is.** Een practicum in vaste volgorde: mijlpaal 2 laten aftekenen, een vraag stellen en een proef plannen (mijlpaal 3), de proef doen en de conclusie schrijven (mijlpaal 4). Het verslag (mijlpaal 5) en het gesprek volgen na de les. De volledige rubric, het cijfer en de vragen voor het gesprek staan in de [antwoorden](antwoorden.md).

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
| 0:19 | Begeleide inoefening | 9 | De niveaus van de conclusie | Beoordeelt twee voorbeeldzinnen |
| 0:22 | Controle van begrip | 10 | Welke conclusie scoort het hoogst? | Schrijft een letter op |
| 0:24 | Planning | 11 | De route, inleverdatum en gesprek | Schrijft de data op |
| 0:25 | Controle van begrip | 12 | Een taalmodel schrijft je code | Schrijft een letter op |
| 0:27 | Zelfstandig werken, deel 1 | 13 | Tekent mijlpaal 3 af | Opdracht 2 op papier |
| 0:33 | Zelfstandig werken, deel 2 | 14 | Loopt rond, tekent mijlpaal 4 af | Opdracht 3 en 5 op de computer |
| 0:46 | Afsluiting | 15 | Exit-ticket, sluit het thema af | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 5 minuten, en de klas zegt mee.

> **Loopt de les uit?** Geef bij slide 9 één voorbeeldzin in plaats van twee (1 minuut) en vat slide 11 samen in één zin (1 minuut). Sla de drie controles, het aftekenen van mijlpaal 3 en het exit-ticket nooit over; mijlpaal 4 wordt dan huiswerk.

## Voorkennis activeren

**Slide 2, 1 minuut.** "Je model draait. Wat leg je naast de uitvoer?" Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C, je controlefeit.
- A (de uitvoer van je partner): kan dezelfde fout hebben. B (je vraag): die komt pas na het controleren. D (een tweede run): geeft zonder toeval hetzelfde.
- Onder de 80%: noem het controlefeit van het konijnenmodel (het aantal stopt bij de plaats) en ga door.

Daarna mondeling: "Wat doet `random.seed` in een model met toeval?" Goed: dezelfde seed geeft dezelfde run. Je hebt dat straks nodig bij de herhaling in het proefplan.

**Slide 3, 4 minuten.** Tweetallen laten aan een buurtweetal zien dat hun model draait; het buurtweetal tekent opdracht 1 af. Doe steekproeven: "Leg regel 4 uit." Wie nog geen werkend model heeft, repareert het nu en begint later aan deel 1.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 en 5 | Een goede vraag zegt wat je meet, wat je verandert en waarmee je vergelijkt | Een hypothese met kansrekening |
| 1 | 7 en 8 | Een proefplan van vijf regels, voordat je het programma draait | Formules voor het aantal runs |
| 2 | 9 | De niveaus van de conclusie (één onderdeel van de beoordeling) | De rest van de rubric; die staat op het werkblad |

**Slide 4, 3 minuten.** "Plaats 500, 1000 of 2000: na hoeveel jaar is het eiland voor 90% vol?" Laat eerst voorspellen. Goed: B, een paar jaar langer; het model geeft 12, 13 en 15 jaar. De meesten denken aan dubbel zo lang. Vraag "Waarom niet?" en laat een leerling het uitleggen: in het begin remt het model nog bijna niet, dus de plaats telt pas aan het eind.

**Slide 5, 3 minuten.** Een vage vraag wordt in drie klikken scherp. Laat voor elke klik opschrijven wat er ontbreekt en vraag steeds: "Kun je dit getal meten?" Zeg tot slot: "Een goede vraag zegt wat je verandert, wat je meet en waarmee je vergelijkt."

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** Het proefplan voor model D (sparen), één klik per regel.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst de vraag, precies: na hoeveel jaar is het saldo 3000, bij drie inleggen?" |
| 2 | "Ik verander één ding: de inleg, 50, 100 en 150." |
| 3 | "Al het andere blijft gelijk: begin 1000, rente 0,02." |
| 4 | "Ik meet het eerste jaar met een saldo van 3000 of meer." |
| 5 | "Hoe vaak? Eén keer: dit model heeft geen toeval. Bij verval of de epidemie herhaal ik juist vaak." |

De uitkomst is 23, 15 en 11 jaar. Vraag: "Halveert de tijd als je twee keer zoveel inlegt?" Nee, 15 tegen 23, want ook de rente over het begin telt mee. Sluit af met: "Dit is mijn plan. Pas als het klopt, draai ik het programma."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; doe anders eerst de actie uit de laatste kolom.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke proef is eerlijk bij de vraag over de plaats? | C: alleen de plaats veranderen | 2 | Een kolom per instelling op het bord; kruis aan wat verandert |
| 2 | 10 | Welke conclusie scoort het hoogst? | A: in dit model, 12, 13 en 15 jaar, met voorwaarden | 3 | Leg elke optie langs de drie delen |
| 3 | 12 | Je laat een taalmodel je code schrijven. Wat doe je? | D: opschrijven wat het deed en de code kunnen uitleggen | 3 | Lees "Eigen werk" op het werkblad samen |

Wat een fout antwoord betekent:

- Moment 1, A: verandert twee dingen (R2.4). B: heeft niets om mee te vergelijken. D: verandert het begin, en dat is ook een instelling.
- Moment 2, B: springt van het model naar de echte wereld. C: denkt dat het model iets bewijst. D: klopt niet, de plaats maakt wel iets uit, alleen weinig.
- Moment 3, A en B: verzwijgen de hulp. C: is overschrijven.

**Slide 9, 3 minuten.** De niveaus van de conclusie, met een voorbeeldzin per niveau bij het konijnenmodel (de zinnen staan in de antwoorden). Lees daarna twee zinnen voor; de klas steekt 0 tot 3 vingers op voor het niveau.

## Zelfstandig werken

**Slide 13, 6 minuten: opdracht 2, op papier.** Iedereen werkt alleen, op het model van het tweetal, met een eigen vraag. Teken mijlpaal 3 af als er een vraag staat met iets om te meten, één instelling met waarden verandert, staat wat gelijk blijft en de herhaling genoemd is (bij toeval minstens 20 runs, vwo 50). Ontbreekt er iets, geef dan één opmerking; zit een leerling vast, pak dan een voorbeeldvraag uit de antwoorden.

**Slide 14, 13 minuten: opdracht 3 en 5, op de computer.** Iedereen draait een eigen proef met het gezamenlijke model. Teken mijlpaal 4 af bij een tabel met minstens drie waarden en een conclusie in drie delen. Zeg om 0:44: "Schrijf in je logboek wat af is en wat je thuis doet."

De eerste twee minuten van elk deel werkt iedereen alleen. Begin bij wie bij controle 1 of 2 fout zat, met het proefplan voor model D zoals op slide 8. Zie je twee veranderde instellingen, een conclusie zonder voorwaarden of een model met toeval dat één keer gedraaid is, vraag dan: "Wat veranderde je? Wat bleef gelijk? Hoe vaak draaide je?"

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Mijlpaal 2 laten aftekenen | in de les | in de les |
| 2 | Vraag en proefplan | in de les; bij toeval 20 runs | in de les; bij toeval 50 runs |
| 3 | De proef | in de les | in de les |
| 4 | Een tweede proef | extra | thuis |
| 5 | Conclusie | drie delen | drie delen en een aanname |
| 6 | Verslag | thuis | thuis |

**Huiswerk:** mijlpaal 4 als die nog niet af is, en het verslag. Havo ongeveer 45 minuten, vwo ongeveer 60 (met de tweede proef). Daarna volgt het gesprek.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten (0:46 tot 0:50).** Op een briefje met naam, ieder voor zich, inleveren bij de deur:

1. Wat is jouw vraag en wat verander je? (doel 1; goed: een vraag met iets om te meten en één veranderde instelling)
2. Wat is je conclusie in drie delen? (doel 3; goed: in dit model, getallen, voorwaarden)
3. Wanneer lever je in en wat gebeurt er dan? (de inleverdatum en het gesprek)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Er is geen volgende les; bespreek een conclusie zonder voorwaarden in het gesprek, met de vraag "Waarom trek je deze conclusie en niet een sterkere?".

Sluit het thema af (laatste minuut): "Jullie hebben een model gebouwd, getest en er iets mee onderzocht. Een model is niet waar; dat zeg je in je conclusie."

## Differentiatie havo/vwo

- **Havo:** één proef met één instelling en drie waarden, één controlefeit, een conclusie in drie delen.
- **Vwo:** twee proeven (de tweede thuis, opdracht 4), twee controlefeiten en 50 runs bij een model met toeval. De conclusie noemt ook een aanname, bijvoorbeeld "de groei is constant" bij de konijnen.
- **Sneller klaar:** opdracht 4.
- **Meer steun nodig:** model D of B, een voorbeeldvraag uit de antwoorden, en het proefplan samen invullen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Eerlijke proef | eerlijke proef | Je verandert één instelling en houdt de rest gelijk | Alleen de plaats veranderen: 500, 1000, 2000 | Plaats én groei tegelijk veranderen |
| Proefplan | proefplan | Vraag, ik verander, gelijk, ik meet, herhaling | Het plan voor sparen op slide 8 | Eerst draaien en dan bedenken wat je meet |
| Conclusie | conclusie | In dit model, met getallen, met voorwaarden | "In dit model duurt het 12, 13 en 15 jaar (groei 0,5, begin 20)" | "Grote eilanden zijn beter voor echte konijnen" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Dubbel zo groot is dubbel zo lang | A bij slide 4 | Eerst laten voorspellen | Slide 4: 12, 13, 15 jaar | hypothese |
| Een vage vraag is genoeg | "Wat gebeurt er als ...?" op het werkblad | Slide 5: vraag steeds wat je meet | "Welk getal schrijf je op?" | hypothese |
| Twee instellingen tegelijk veranderen | A bij controle 1 | Slide 8: "ik verander één ding" | Een kolom per instelling op het bord | hypothese |
| Een model bewijst hoe het in het echt is | C bij controle 2 | Slide 9: "in dit model" | Laat de conclusie beginnen met "in dit model" | hypothese |
| Hulp van een taalmodel is eigen werk | A of B bij controle 3 | "Eigen werk" op het werkblad en slide 12 | Opschrijven waarvoor je hulp had en de code kunnen uitleggen | hypothese |

## Materiaal

- Het deck (`slides.md`), het [werkblad](werkblad.md) (één per leerling, met het werkblad van R2.5 erbij) en de [antwoorden](antwoorden.md), met de rubric, het cijfer, voorbeeldvragen per model en de vragen voor het gesprek.
- Wisbordjes en stiften, briefjes voor het exit-ticket, een pen om af te tekenen. Computers vanaf het begin.
- Bepaal vóór de les de inleverdatum van het verslag en de dagen van de gesprekken (slide 11). Reken op ongeveer 5 minuten per leerling.
- Te laat inleveren, herkansing en de weging van het cijfer volgen de regels van de school (PTA); de rubric bepaalt alleen de punten.
- De getallen op de slides (12, 13 en 15 jaar; 23, 15 en 11 jaar) komen uit de programma's van model B en D in de antwoorden van R2.5 en zijn nagerekend met Python 3.15.
