# Antwoorden K4.3: Sneller dan één instructie tegelijk

De Python-uitkomsten zijn uitgerekend met de functie uit opdracht 6, en de klokslagen van de lussen met `machine.py` uit K3.3 (tellen van instructies en genomen sprongen).

## Opdracht 1

**a.** (T2) De snelste planning: lading 1 begint in uur 1, lading 2 in uur 2, lading 3 in uur 3, lading 4 in uur 4. Elke lading doet W, D, O in drie opeenvolgende uren.

| | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| lading 1 | W | D | O | | | |
| lading 2 | | W | D | O | | |
| lading 3 | | | W | D | O | |
| lading 4 | | | | W | D | O |

**b.** (T1) 6 uur. Achter elkaar: 12 uur (4 × 3).

**c.** (T1) Niets: er is geen lading meer om te wassen (lading 4 wordt al gedroogd).

**d.** (T2) 12 uur (3 + 9, dus n + 2 voor n ladingen). Achter elkaar zou het 30 uur zijn.

Veelgemaakte fout: een leerling laat de wasmachine pas weer starten als de lading is opgevouwen. Dat is het achter elkaar plannen (12 uur). Vraag: "Wat doet de wasmachine in uur 2?"

## Opdracht 2

**a.** (T1) Genomen: SPRING 0 (500, cel 7) aan het eind van ronde 1 en van ronde 2 (2 keer), en SPRING0 8 (1008, cel 1) bij de laatste test, want dan is A nul (1 keer). Samen 3 sprongen. De SPRING0 8 in ronde 1 en 2 wordt niet genomen (A is niet nul). Klokslagen: 19 + 2 + 3 × 2 = **27**. Zonder pijplijn: 3 × 19 = **57**.

**b.** (T1) 7 keer 3 doet 3 rondes: SPRING 0 gaat 3 keer, SPRING0 8 één keer, samen **4** sprongen. Klokslagen: 27 + 2 + 4 × 2 = **37**. (Zonder pijplijn: 81.)

Veelgemaakte fout: SPRING0 ook meetellen als hij niet wordt genomen. Dan komt de leerling uit op 6 sprongen bij opdracht 2a.

## Opdracht 3

(T1) Het tijdschema:

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cel 0 LAAD 13 | O | D | U | | | | | | |
| cel 1 SPRING 4 | | O | D | U | | | | | |
| cel 2 AFTREK 14 | | | X | X | | | | | |
| cel 3 BEWAAR 13 | | | | X | | | | | |
| cel 4 TEL 15 | | | | | O | D | U | | |
| cel 5 BEWAAR 12 | | | | | | O | D | U | |
| cel 6 STOP | | | | | | | O | D | U |

(In de cellen met X stond eerst O en D van cel 2 in klokslag 3 en 4, en O van cel 3 in klokslag 4. Je mag dat zo tekenen: ze zijn in elk geval weg na klokslag 4.)

**a.** (T1) 9 klokslagen. Formule: 5 + 2 + 1 × 2 = 9. Klopt.

**b.** (T1) Zonder pijplijn: 5 instructies × 3 = 15. Met pijplijn maar zonder de sprong: 5 + 2 = 7. De sprong kost dus 2 klokslagen.

## Opdracht 4

**a.** (T1) S wacht op P en Q. T wacht op S en R. P, Q en R wachten op niets.

**b.** (T1) 5 tijdvakken.

**c.** (T1) 3 tijdvakken. Tijdvak 1: P en Q (of Q en R). Tijdvak 2: S en R. Tijdvak 3: T.

**d.** (I) Ook 3. De keten P, S, T (of Q, S, T) kan niet korter: S wacht op P, en T wacht op S. Meer kernen helpen niet voor taken die op elkaar wachten.

Veelgemaakte fout: "100 kernen is 1 tijdvak". Vraag: "Welke taak kan pas beginnen als S klaar is?"

## Opdracht 5

**a.** (T2) SPRING0 8 wordt in de laatste test genomen, terwijl de machine gokt dat hij niet wordt genomen: 1 keer fout. De SPRING 0 aan het eind van de rondes is goed gegokt (hij wordt altijd genomen), en SPRING0 8 in ronde 1 en 2 ook (niet genomen).

**b.** (T1) 19 + 2 + 1 × 2 = **23** klokslagen.

**c.** (T1) 27 + 2 + 1 × 2 = **31** klokslagen.

**d.** (I) 1 keer fout, bij de uitgang. Een lus springt in elke ronde terug (goed gegokt) en verlaat de lus maar één keer. De extra kosten zijn dus altijd 2 klokslagen, hoe vaak de lus ook draait. Daarom gokken echte processors bij een sprong terug meestal dat hij wordt genomen.

## Opdracht 6

```python
def klokslagen(spoor):
    sprongen = 0
    for i in range(len(spoor) - 1):
        if spoor[i + 1] != spoor[i] + 1:
            sprongen = sprongen + 1
    return len(spoor) + 2 + 2 * sprongen
```

**a.** (T2) `klokslagen([0, 1, 4, 5, 6])` geeft 9: 5 instructies, één sprong (van cel 1 naar cel 4): 5 + 2 + 2 = 9. Dat is het fragment van opdracht 3.

**b.** (T1) 37, gelijk aan opdracht 2b: 27 instructies en 4 sprongen (drie keer van cel 7 naar cel 0 en één keer van cel 1 naar cel 8).

**c.** (T2) 10 rondes: 83 instructies, 11 genomen sprongen, dus 83 + 2 + 22 = **107** klokslagen. Zonder pijplijn: 3 × 83 = **249**. De pijplijn is ongeveer 2,3 keer sneller. Meer dan 3 keer kan nooit: hoe langer het programma, hoe dichter de winst bij 3 komt, maar de sprongen drukken dat (zonder sprongen zou 83 instructies 85 klokslagen kosten, bijna 3 keer sneller).

Veelgemaakte fout: `range(len(spoor))` in plaats van `range(len(spoor) - 1)`. Dan geeft `spoor[i + 1]` een IndexError (`list index out of range`; het wordt in Python 3.11 en nieuwer zo gemeld).

## Controlemomenten en exit-ticket

- Voorkennis: 4 instructies van 3 stappen, achter elkaar: 12.
- Controle 1: 6 + 2 = 8. Controle 2: 2. Controle 3: 3. Controle 4: 37.
- Exit-ticket:
  1. (T1) Doel 1. 8 + 2 = 10. Veelgemaakte antwoorden: 24 (3 × 8, de overlap ontbreekt), 8 (het vullen vergeten) en 11 (3 + 8).
  2. (R) Doel 2. De twee instructies achter de sprong zijn al in de band, maar de machine weet pas bij het uitvoeren van de sprong waar het programma verdergaat. Die instructies zijn fout en worden weggegooid. Veelgemaakt: "de sprong is langzaam" of "de sprong duurt twee stappen langer".
  3. (T1) Doel 3. 2 tijdvakken: A en B tegelijk, daarna C. Veelgemaakte antwoorden: 1 (alles tegelijk) en 3 (C telt als aparte stap zonder kernen te gebruiken).
  4. Eigen antwoord, geen label.
