# Antwoorden K4.1: Van telefoon tot supercomputer

Alle getallen met het model zijn nagerekend in Python (tijd = 100 / klok × ((1 − p) + p / kernen), vermogen = 0,25 × kernen × klok³). De feitenkaart en de transistortellingen zijn afgerond en moeten nog worden nagekeken (zie Materiaal in het lesplan).

## Opdracht 1

| ronde | beste keuze | tijd | ter vergelijking |
| --- | --- | --- | --- |
| 1 (telefoon, goed te verdelen) | 16 kernen, 1 GHz (vermogen 4 W) | 15,6 | 2 kernen op 2 GHz: 27,5; 1 kern op 2 GHz: 50 |
| 2 (telefoon, na elkaar) | 2 kernen, 2 GHz (4 W) | 47,5 | 16 kernen op 1 GHz: 90,6 |
| 3 (laptop, na elkaar) | 1 kern, 4 GHz (16 W) | 25 | 8 kernen op 2 GHz: 45,6; 4 kernen op 4 GHz past niet (64 W) |

Leerlingen vullen eigen keuzes in; de tijd van een keuze die niet past (te heet) hoeft niet te worden ingevuld.

**a.** (T1) Het werk is goed te verdelen, dus elke extra kern pakt een stuk. En omdat een lage klok veel minder energie kost (acht keer minder bij 1 GHz dan bij 2 GHz), kun je er veel meer van binnen de 5 watt kwijt.

**b.** (T1) Het werk gaat bijna alles na elkaar. Extra kernen wachten dan, en ze kosten energie. Dan is het slimmer om de energie in één snelle kern te steken.

**c.** (I) Nee. Welke chip wint, hangt af van het apparaat (de grens) en van de taak. Er is dus geen beste chip, alleen een beste chip voor een apparaat en een taak.

## Opdracht 2

(T1)

| apparaat | grens | werk | keuze |
| --- | --- | --- | --- |
| supercomputer (weermodel) | stroom en koeling: miljoenen watts voor de hele machine | extreem goed te verdelen (veel stukjes atmosfeer tegelijk) | heel veel kernen, vaak met grafische chips |
| telefoon | batterij van een dag, geen ventilator, warmte door de behuizing | mix: veel kleine taken tegelijk en af en toe iets zwaars | meerdere kernen, een paar snelle en een paar zuinige; vaak een kleine instructieset (ARM) |
| server van een webwinkel | veel stroom mag, maar warmte en elektriciteitskosten tellen | veel gebruikers tegelijk: goed te verdelen over kernen | veel kernen per chip, veel geheugen, betrouwbaarheid |
| thermostaat | batterij van jaren, zeer goedkoop | één ding tegelijk en weinig | één kern, lage klok, kleine instructieset en weinig geheugen |

Een antwoord is goed als het bij elk apparaat de grens noemt, het werk benoemt (te verdelen of niet) en de keuze daaruit volgt. De precieze cijfers hoeven niet.

## Opdracht 3

| chip | kernen | klok | vermogen | tijd, p is 0,9 | tijd, p is 0,1 |
| --- | --- | --- | --- | --- | --- |
| A | 4 | 3 | 27 W | 10,8 | 30,8 |
| B | 8 | 2 | 16 W | 10,6 | 45,6 |
| C | 1 | 4 | 16 W | 25 | 25 |

**a.** (T1) Alle drie passen: 27 W, 16 W en 16 W zijn minder dan 30 W. Rij A staat op het werkblad als voorbeeld: 100 : 3 × (0,1 + 0,9 : 4) = 33,33 × 0,325 = 10,8. Rij B: vermogen 0,25 × 8 × 2 × 2 × 2 = 16 W; tijd bij p is 0,9: 50 × (0,1 + 0,9 : 8) = 50 × 0,2125 = 10,6; bij p is 0,1: 50 × (0,9 + 0,1 : 8) = 50 × 0,9125 = 45,6. Rij C: 1 kern, dus 25 bij elke p.

**b.** (T1) Bij p is 0,9: B (10,6), A is bijna even snel (10,8). Bij p is 0,1: C (25).

**c.** (T2) Gemiddelden: A (10,8 + 30,8) : 2 = 20,8; B (10,6 + 45,6) : 2 = 28,1; C (25 + 25) : 2 = 25. Chip A is de beste middenweg: nooit de beste, maar nooit slecht. Een leerling die C kiest omdat hij altijd 25 haalt, heeft ook een verdedigbare keuze als regelmaat belangrijker is dan het gemiddelde; goed als het gemotiveerd is.

## Opdracht 4 (vwo)

**a.** (T1) 1 kern: 100; 2 kernen: 100 × (0,1 + 0,45) = 55; 4 kernen: 100 × (0,1 + 0,225) = 32,5; 8 kernen: 100 × (0,1 + 0,1125) = 21,25; 64 kernen: 100 × (0,1 + 0,0140625) = 11,4.

**b.** (I) De kortste tijd is 10: het niet verdeelbare deel (10%) blijft 10 als je oneindig veel kernen hebt (100 × 0,1). Dat is de wet van Amdahl: de versnelling is hoogstens 1 : (1 − p), hier 10 keer.

**c.** (I) Een supercomputer met miljoenen kernen heeft alleen zin als het werk bijna helemaal te verdelen is (p dichtbij 1). Is 1% van het werk niet te verdelen, dan is de versnelling hoogstens 100 keer, hoeveel kernen er ook zijn. Weermodellen en natuurkundige simulaties lenen zich daarvoor, een lange reeks stappen die op elkaar bouwen niet.

## Opdracht 5 (vwo)

**a.** (T1) Zonder `MAAL`: 6 slagen. Met `MAAL`: 1 + m + 1 = m + 2 slagen.

**b.** (T2) m + 2 < 6, dus m < 4: bij 1, 2 of 3 slagen is het programma met `MAAL` sneller; bij m = 4 even snel (6 tegen 6); bij 5 of meer langzamer.

**c.** (I) Zonder `MAAL`: 11 slagen (`LAAD`, negen keer `TEL`, `BEWAAR`). Met `MAAL` weer m + 2, sneller als m < 9. Een ontwerper heeft dus meer reden voor `MAAL` als programma's vaak grote vermenigvuldigingen met een vast getal hebben; bij 5 × x en een `MAAL` van 5 slagen loont het niet. De afweging hangt af van wat de chip gaat doen, en van wat de vermenigvuldiger de chip kost.

## Opdracht 6

**a.** (T1) Tussen 2000 en 2020 zitten 20 jaar, dus 10 verdubbelingen (2^10 = 1024). 42 miljoen × 1024 = ongeveer 43 miljard. De echte chip van 2020 had ongeveer 16 miljard: dezelfde orde van grootte (een factor 2,7 verschil), dus de verwachting klopt redelijk. (Vanaf 1971: 2300 × 2^25 = ongeveer 77 miljard voor 2021.)

**b.** (T2) Een goed antwoord noemt: de grens (batterij van maanden of jaren, klein, goedkoop: energie telt het zwaarst), het werk (af en toe een kort berichtje, niet te verdelen), de keuze (één kern, lage klok, kleine instructieset, weinig geheugen), en liefst één afweging (bijvoorbeeld: een hogere klok kost veel meer energie). Een antwoord met "zo snel mogelijk" voor een fietsslot is niet goed.

## Controlevragen en exit-ticket

| Moment | Goed antwoord |
| --- | --- |
| Ophaalvraag (slide 2) | B: `LAAD x`, twee keer `TEL x` |
| Controle 1 (slide 10) | C: energiegebruik |
| Controle 2 (slide 14) | D: bijna niets |
| Controle 3 (slide 16) | A: programma's korter, chip ingewikkelder |
| Controle 4 (slide 17) | B: heel veel kernen en grafische chips |

Exit-ticket:

1. (R) Doel 2. Moore gaf steeds meer transistors, maar een hogere klok kost veel meer energie en een chip kan maar een beperkte hoeveelheid warmte kwijt; dus kregen de transistors elk een eigen kern. Veelgemaakte antwoorden: "kernen zijn goedkoper dan GHz" (de reden is warmte, niet prijs) en "een hogere klok kan niet meer" (hij kan wel, maar de energie stijgt veel sneller dan de snelheid).
2. (T1) Doel 1. Veel kernen: weerberekening, beeld bewerken, veel gebruikers tegelijk; één kern: een reeks stappen die elk het resultaat van de vorige nodig hebben. Veelgemaakt: twee taken noemen zonder te zeggen of ze te verdelen zijn, of "een spel" voor veel kernen zonder reden.
3. (R) Doel 3. Voordeel: kortere programma's; nadeel: een ingewikkelder chip (meer transistors) of een langzamere instructie. Veelgemaakte antwoorden: "altijd sneller" (MAAL duurt langer dan TEL) en alleen het voordeel noemen.
4. Eigen antwoord, geen label. Gebruik deze antwoorden voor de start van K4.2.

## Veelgemaakte fouten

- Denken dat meer kernen of een hogere klok altijd beter is.
- De kosten van een hogere klok lineair denken (dubbel is dubbel in plaats van acht keer).
- Bij opdracht 3 het vermogen vergeten te controleren: een chip die te heet wordt, is geen oplossing.
- Bij opdracht 5 `MAAL` tellen als één instructie én één slag.
- De wet van Moore zien als natuurwet.
