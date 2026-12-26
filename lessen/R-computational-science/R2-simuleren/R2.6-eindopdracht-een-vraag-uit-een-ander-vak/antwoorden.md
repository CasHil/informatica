# Antwoorden R2.6: Eindopdracht: een vraag beantwoorden met je model

Alle getallen zijn nagerekend met Python 3.15, met de modellen uit de antwoorden van R2.5 (model A met `random.seed(s)` voor s van 1 tot 20; de rest heeft geen toeval).

## Slides: antwoorden op de wisbordvragen

- Slide 2 (ophaalvraag): (R) C (het controlefeit).
- Slide 4: (T2) B (12, 13 en 15 jaar bij plaats 500, 1000 en 2000, groei 0,5, begin 20: een tot twee jaar per verdubbeling).
- Slide 7 (controle 1): (T1) C (alleen de plaats veranderen).
- Slide 10 (controle 2): (T2) A.
- Slide 12 (controle 3): (T1) D.
- Voorbeeld op slide 8: model D, inleg 50, 100 en 150 geeft 23, 15 en 11 jaar tot een saldo van 3000 (begin 1000, rente 0,02).

## Exit-ticket

1. (T1) Wat is jouw vraag en wat verander je? Doel 1. Goed: een vraag met één getal om te meten en één veranderde instelling. Veelgemaakte fouten: een vage vraag ("Wat gebeurt er als ...?"), of twee instellingen die veranderen.
2. (T2) Wat is je conclusie in drie delen? Doel 3. Goed: in dit model, met getallen, met voorwaarden. Veelgemaakte fouten: de voorwaarden ontbreken (niveau 2), of de conclusie gaat over de echte wereld (niveau 1).
3. (R) Wanneer lever je in en wat gebeurt er dan? Geen leerdoel; dit is organisatie. Goed: de inleverdatum en een gesprek van ongeveer vijf minuten.

## RTTI van het werkblad

- Opdracht 1 (mijlpaal 2 laten aftekenen): T1.
- Opdracht 2 (vraag en proefplan): T2, een nieuwe vraag bij het eigen model.
- Opdracht 3 (proef en tabel): T2.
- Opdracht 4 (vwo, tweede proef): T2.
- Opdracht 5 (conclusie): T2; de aanname bij vwo: I.
- Opdracht 6 (verslag): T2.

## Voorbeeldvragen per model, met antwoord

Een leerling mag een eigen vraag kiezen. Deze vragen laten zien dat elk model in de les een antwoord kan geven. Gebruik ze als een leerling vastzit.

| Model | Vraag | Verander | Gelijk | Meet | Antwoord |
| --- | --- | --- | --- | --- | --- |
| A verval | Na hoeveel stappen is de helft over, bij kans 0,05, 0,1 en 0,2? | kans | begin 1000, 20 seeds | eerste stap met 500 of minder, gemiddeld over 20 runs | 14,0 (13 tot 15), 7,1 (6 tot 8), 3,9 (3 tot 4) |
| B konijnen | Na hoeveel jaar is het eiland voor 90% vol, bij plaats 500, 1000, 2000? | plaats | groei 0,5, begin 20 | eerste jaar met 90% van de plaats | 12, 13, 15 jaar |
| B konijnen (vwo) | Idem, bij groei 0,25, 0,5 en 1,0? | groei | plaats 1000, begin 20 | eerste jaar met 900 | 26, 13, 7 jaar |
| C springer | Welke snelheid heeft de springer na 60 s bij c = 0,002, 0,0032, 0,005? | c | g = 9,8, begin 0 | snelheid na 60 s | 70,0; 55,3; 44,3 m/s |
| D sparen | Na hoeveel jaar is het saldo 3000 bij inleg 50, 100, 150? | inleg | begin 1000, rente 0,02 | eerste jaar met 3000 of meer | 23, 15, 11 jaar |
| D sparen (vwo) | Idem, bij rente 0,01, 0,02, 0,04? | rente | begin 1000, inleg 100 | eerste jaar met 3000 of meer | 17, 15, 12 jaar |
| E medicijn | Wat is de hoogste hoeveelheid bij een interval van 6, 8 en 12 uur? | interval | dosis 100, afbraak 0,15 | hoogste waarde in de laatste twee intervallen | 160,6; 137,5; 116,6 mg |
| E medicijn (vwo) | Idem bij afbraak 0,1, 0,15, 0,2? | afbraak | dosis 100, interval 8 | hoogste waarde in de laatste 16 uur | 175,6; 137,5; 120,2 mg |

Opmerkingen bij de tabel:

- **A:** het antwoord is een gemiddelde over 20 runs (seed 1 tot 20). De spreiding laat zien waarom je herhaalt: bij kans 0,1 geven de 20 runs 6 tot 8 stappen. Bij begin 200, 1000 en 5000 atomen is het gemiddelde 7,15, 7,1 en 7,0: het begin doet er nauwelijks toe, een goede vraag voor vwo.
- **B:** de tijd stijgt met een tot twee jaar per verdubbeling van de plaats, en daalt als de groei groter is. Bij begin 5, 20 en 100 konijnen: 17, 13 en 9 jaar. Bij groei boven 2 gaat het model heen en weer springen (zie antwoorden R2.5): dat is een eigenschap van het model, een goed punt voor "wat het model niet kan".
- **C:** met g = 3,7 (andere planeet, zelfde c) komt het model op 34,0 m/s, met g = 24,8 op 88,0 m/s. Een echte springer heeft op een andere planeet ook een andere luchtweerstand: een model dat dit negeert is een vereenvoudiging, geen waarheid.
- **D:** het model heeft geen toeval, dus één run is genoeg. Wie toch herhaalt en ziet dat er steeds hetzelfde uitkomt, mag dat bij "herhaling" opschrijven.
- **E:** het model is geen medisch advies. Het dal (het laagste uitvoerpunt in het laatste interval) is bij interval 8 gelijk aan 44,1 mg.

## Opdracht 7 (extra)

(I) Het antwoord hangt van het model af. Goed: de leerling voorspelt, probeert een waarde ver buiten de tabel en zegt of de conclusie nog klopt. Voorbeelden: bij model B met groei 2,5 en plaats 1000 springt het aantal heen en weer en gaat het boven de plaats uit. Bij model D met inleg 0 en rente 0 haalt het saldo nooit 3000.

## Een conclusie op de drie niveaus (model B)

- **Niveau 1:** "Op een groot eiland duurt het langer." (geen getallen, en het eiland is geen echt eiland)
- **Niveau 2:** "In dit model duurt het bij plaats 500, 1000 en 2000 12, 13 en 15 jaar voor het eiland voor 90% vol is."
- **Niveau 3:** "In dit model duurt het bij plaats 500, 1000 en 2000 12, 13 en 15 jaar voor het eiland voor 90% vol is (groei 0,5, begin 20 konijnen, één run per plaats, het eerste jaar met 90% van de plaats). De plaats telt dus weinig: een eiland dat vier keer zo groot is, kost maar drie jaar extra."
- **Vwo, niveau 3:** idem, plus: "Dit geldt als de instelling groei (0,5) elk jaar hetzelfde blijft; in het echt kan een strenge winter of een ziekte de groei in sommige jaren verlagen, en dan zou het langer duren."

## Rubric: niveaus 0 tot 3

Punten per onderdeel = weging × niveau / 3.

| Onderdeel (weging) | Niveau 0 | Niveau 1 | Niveau 2 | Niveau 3 |
| --- | --- | --- | --- | --- |
| **Modelkaart en model** (25, samen) | geen kaart en geen werkend model | kaart onvolledig, of model draait maar komt niet overeen met de kaart | volledige kaart (toestand, modelregel, instellingen, begin en duur) en het model draait zoals de kaart | idem, met instellingen met namen bovenaan, leesbare code en een kaart die klopt met elke regel |
| **Controle van het model** (10, samen) | geen controlefeit | controlefeit, maar de uitvoer is er niet naast gelegd | handrekening van twee stappen én uitvoer vergeleken met het controlefeit | idem, plus een gevonden verschil met de opgeschreven oorzaak, of een tweede controlefeit (vwo verplicht) |
| **Vraag en proefplan** (15) | geen vraag | vraag vaag, of een onderdeel van het plan ontbreekt | precieze vraag (iets te meten) en de vijf regels van het plan | idem, met een reden voor de gekozen waarden en voor het aantal runs |
| **Proeven en resultaten** (15) | geen resultaten | resultaten zonder tabel, of meer dan één instelling veranderd | eerlijke proef: één instelling, minstens drie waarden, tabel met getallen | idem, plus herhaling bij toeval met kleinste en grootste uitkomst, of een tweede proef (vwo verplicht) |
| **Conclusie** (15) | geen conclusie | zonder getallen, of over de echte wereld | in dit model, met getallen | idem, met voorwaarden (vwo: ook een aanname die kan vertekenen) |
| **Verslag** (5) | niet ingeleverd | één of twee delen ontbreken | alle zes delen | alle delen, getallen kloppen met de proef, hulp is vermeld, code toegevoegd |
| **Uitleg in het gesprek** (15) | kan de eigen code niet uitleggen | legt een deel uit, maar alleen met hulp | legt de code, de keuzes en de proef uit | idem, voorspelt wat er verandert als een instelling anders wordt, en zegt wat het model niet kan |

Havo en vwo hebben dezelfde rubric; vwo heeft extra eisen voor niveau 3 (tweede controlefeit, tweede proef, bij toeval minstens 50 runs, aanname in de conclusie). Voor niveau 2 geldt in beide routes hetzelfde.

## Het cijfer

Punten = som van weging × niveau / 3. Cijfer = 1 + 9 × punten / 100, afgerond op één decimaal.

| Niveaus (in de volgorde van de tabel) | Punten | Cijfer |
| --- | --- | --- |
| 3, 3, 3, 3, 3, 3, 3 | 100,0 | 10,0 |
| 3, 2, 3, 2, 2, 2, 2 | 80,0 | 8,2 |
| 3, 3, 2, 2, 2, 3, 1 | 75,0 | 7,8 |
| 2, 2, 2, 2, 2, 2, 2 | 66,7 | 7,0 |
| 1, 1, 1, 1, 1, 1, 1 | 33,3 | 4,0 |
| 0, 0, 0, 0, 0, 0, 0 | 0,0 | 1,0 |

Voorwaarden voor een cijfer:

- Het verslag is ingeleverd en het gesprek is gehad. Anders geen cijfer, of eerst een gesprek.
- Te laat inleveren, herkansing en de weging van dit cijfer in het geheel volgen de regels van de school (PTA); de rubric bepaalt alleen de punten.

## Individueel en samen

- Modelkaart en model (25) en controle (10) maakt het tweetal samen: beiden krijgen dezelfde niveaus. Kan een partner in het gesprek de eigen code niet uitleggen, dan krijgt die partner voor deze twee onderdelen een eigen niveau (maximaal 1).
- Vraag, proeven, conclusie, verslag en gesprek zijn individueel. Twee partners hebben dus verschillende vragen en verslagen op hetzelfde model.
- Identieke verslagen van twee partners: een gesprek met beiden voor er een cijfer komt.

## Eigen werk en hulp (ook van een taalmodel)

- Toegestaan: hulp van de partner bij het model, een voorbeeld uit de les, een uitleg van een website of een taalmodel.
- Voorwaarde: de leerling schrijft in het logboek en onderaan het verslag waarvoor de hulp was, en kan de code uitleggen.
- Niet toegestaan: werk overschrijven; een programma of verslag laten schrijven door een ander of door een taalmodel zonder dat de leerling het kan uitleggen.
- Een verslag of programma dat de leerling in het gesprek niet kan uitleggen: niveau 0 voor het gesprek en eerst een nieuw gesprek.

## Het gesprek (5 minuten per leerling)

Vragen, in deze volgorde:

1. "Wat doet regel ... van je programma?" (een regel naar keuze)
2. "Wat verandert er in je uitkomst als je ... verandert? Voorspel het eerst." (laat de leerling voorspellen en daarna draaien)
3. "Hoe weet je dat je model klopt?" (controlefeit en handrekening)
4. "Waarom trek je deze conclusie en niet een sterkere?" (voorwaarden)
5. "Wat kan jouw model niet?" (niveau 3 voor het gesprek)

Niveau 2 haalt de leerling die vraag 1 tot 4 beantwoordt; niveau 3 ook vraag 5 en een voorspelling bij vraag 2 die uitkomt.

## Mijlpalen aftekenen

- **Mijlpaal 2** (het model draait en klopt): zie antwoorden R2.5.
- **Mijlpaal 3** (vraag en proefplan): een vraag met iets om te meten; één instelling verandert, met waarden; wat gelijk blijft staat erbij; herhaling genoemd (bij toeval minstens 20 runs, vwo 50).
- **Mijlpaal 4** (proeven en conclusie): een tabel met minstens drie waarden; een conclusie in drie delen.
- **Mijlpaal 5**: verslag ingeleverd en het gesprek gehad.

## Planning (docent)

| wanneer | wat |
| --- | --- |
| Voor R2.5 | model en rubric uitgelegd; de inleverdatum bepaald (aanbevolen: vijf schooldagen na R2.6) |
| R2.5 | mijlpaal 1, het begin van het model |
| Tussen R2.5 en R2.6 | mijlpaal 2 thuis |
| R2.6 | mijlpaal 2 laten aftekenen, 3 en 4 afronden |
| Na R2.6 | verslag thuis, daarna 5 minuten per leerling voor het gesprek: voor een klas van 28 leerlingen ongeveer 3 lessen werktijd of 140 minuten |
