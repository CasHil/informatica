# Antwoorden K4.3: Snellere processors: pijplijn en meer kernen

De Python-uitkomsten komen uit de functie van opdracht 6. Het aantal instructies en sprongen van de lussen komt uit `machine.py` van K3.3.

## Opdracht 1

**a.** (T2) Lading 1 begint in uur 1, lading 2 in uur 2, lading 3 in uur 3 en lading 4 in uur 4. Elke lading doet W, D en O in drie uren achter elkaar.

| | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| lading 1 | W | D | O | | | |
| lading 2 | | W | D | O | | |
| lading 3 | | | W | D | O | |
| lading 4 | | | | W | D | O |

**b.** (T1) 6 uur.

**c.** (T1) 12 uur (4 × 3).

**d.** (T1) Niets: er is geen lading meer om te wassen. Lading 4 zit al in de droger.

**e.** (T2) 12 uur: 3 + 9, dus n + 2 voor n ladingen. Achter elkaar zou het 30 uur zijn.

Veelgemaakte fout: de wasmachine pas weer laten starten als de lading is opgevouwen. Dat is achter elkaar plannen (12 uur). Vraag: "Wat doet de wasmachine in uur 2?"

## Opdracht 2

**a.** (T1) `SPRING 0` (500, cel 7) aan het eind van ronde 1 en van ronde 2, en `SPRING0 8` (1008, cel 1) bij de laatste test, want dan is A nul. Samen 3 sprongen. In ronde 1 en 2 springt `SPRING0 8` niet, want A is dan niet nul.

**b.** (T1) 19 + 2 + 3 × 2 = **27**.

**c.** (T1) 3 × 19 = **57**.

**d.** (T1) **4**: `SPRING 0` drie keer (drie rondes) en `SPRING0 8` één keer.

**e.** (T1) 27 + 2 + 4 × 2 = **37**. Zonder pijplijn zou het 81 zijn.

Veelgemaakte fout: `SPRING0` ook meetellen als hij niet springt. Dan komt de leerling bij 4 keer 2 op 5 sprongen.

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

Cel 2 wordt in klokslag 3 opgehaald en in klokslag 4 gedecodeerd, cel 3 wordt in klokslag 4 opgehaald. Na klokslag 4 zijn ze weg. Wie O en D in die vakken schrijft en ze doorstreept, heeft het ook goed.

**a.** (T1) 9 klokslagen.

**b.** (T1) 5 + 2 + 1 × 2 = 9. Klopt.

**c.** (T1) 5 × 3 = 15.

**d.** (T1) 5 + 2 = 7. De sprong kost dus 2 klokslagen.

## Opdracht 4

**a.** (T1) S wacht op P en Q. T wacht op S en R. P, Q en R wachten nergens op.

**b.** (T1) 5 tijdvakken.

**c.** (T1) 3 tijdvakken. Tijdvak 1: P en Q. Tijdvak 2: S en R. Tijdvak 3: T. Begin je met Q en R of met P en R, dan kost het 4 tijdvakken: S wacht dan nog op P of Q.

**d.** (I) 3 tijdvakken.

**e.** (I) De keten P, S, T (of Q, S, T) kan niet korter: S wacht op P, en T wacht op S. Meer kernen helpen niet bij taken die op elkaar wachten.

Veelgemaakte fout: "met 100 kernen is het 1 tijdvak". Vraag: "Welke taak kan pas beginnen als S klaar is?"

## Opdracht 5

**a.** (T2) `SPRING0 8` bij de laatste test: de machine gokt dat hij niet springt, maar hij springt wel. `SPRING 0` aan het eind van elke ronde is goed gegokt, en `SPRING0 8` in ronde 1 en 2 ook.

**b.** (T1) 1 keer.

**c.** (T1) 19 + 2 + 1 × 2 = **23**.

**d.** (T1) 27 + 2 + 1 × 2 = **31**.

**e.** (T1) 1 keer, bij het verlaten van de lus.

**f.** (I) Een lus springt elke ronde terug, en dat gokt de machine goed. Hij verlaat de lus maar één keer. De extra kosten blijven dus 2 klokslagen, hoe vaak de lus ook rondgaat. Daarom gokken echte processors bij een sprong terug meestal dat hij springt.

## Opdracht 6

```python
def klokslagen(spoor):
    sprongen = 0
    for i in range(len(spoor) - 1):
        if spoor[i + 1] != spoor[i] + 1:
            sprongen = sprongen + 1
    return len(spoor) + 2 + 2 * sprongen
```

**a.** (T2) Zie de code hierboven.

**b.** (T2) 9: 5 instructies en één sprong (van cel 1 naar cel 4), dus 5 + 2 + 2 = 9. Dat is het stukje van opdracht 3.

**c.** (T1) 37, hetzelfde als opdracht 2e: 27 instructies en 4 sprongen (drie keer van cel 7 naar cel 0 en één keer van cel 1 naar cel 8).

**d.** (T2) 83 instructies en 11 sprongen: 83 + 2 + 22 = **107**.

**e.** (T1) 3 × 83 = **249**.

**f.** (T2) Ongeveer 2,3 keer (249 / 107). Meer dan 3 keer kan nooit. Zonder sprongen zouden 83 instructies 85 klokslagen kosten, bijna 3 keer sneller; de sprongen drukken de winst.

Veelgemaakte fout: `range(len(spoor))` in plaats van `range(len(spoor) - 1)`. Dan geeft `spoor[i + 1]` de fout `IndexError: list index out of range`.

## Opdracht 7

De lus gaat n keer rond: 8n + 3 instructies. Zonder pijplijn kost dat 24n + 9 klokslagen.

**a.** (T2) Zonder gokken neemt de machine n + 1 sprongen: 8n + 3 + 2 + 2 × (n + 1) = **10n + 7**.

**b.** (I) Nee. 24n + 9 is altijd minder dan 2,5 × (10n + 7) = 25n + 17,5. De factor komt steeds dichter bij 2,4.

**c.** (I) Ja, vanaf 3 rondes. Met gokken kost het 8n + 7. Bij n = 2 is het 57 : 23 = 2,48, bij n = 3 is het 81 : 31 = 2,6.

## Controlemomenten en exit-ticket

- Voorkennis: 4 instructies van 3 stappen, achter elkaar: 12.
- Controle 1: 6 + 2 = 8. Controle 2: 2. Controle 3: 3. Controle 4: 37.
- Exit-ticket:
  1. (T1) Doel 1. 8 + 2 = 10. Veelgemaakte antwoorden: 24 (3 × 8, de overlap ontbreekt), 8 (het vullen vergeten) en 11 (3 + 8).
  2. (R) Doel 2. De twee instructies achter de sprong zitten al in de pijplijn, maar de machine weet pas bij het uitvoeren van de sprong waar het programma verdergaat. Die instructies zijn fout en worden weggegooid. Veelgemaakt: "de sprong is langzaam" of "de sprong duurt twee stappen langer".
  3. (T1) Doel 3. 2 tijdvakken: A en B tegelijk, daarna C. Veelgemaakte antwoorden: 1 (alles tegelijk) en 3 (één taak per tijdvak).
  4. Eigen antwoord, geen label.
