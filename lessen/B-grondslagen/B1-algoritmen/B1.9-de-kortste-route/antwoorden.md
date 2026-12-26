# Antwoorden B1.9: De kortste route vinden

## Opdracht 1

(T1) Kaart 3. De tabel toont wat er na elke ronde in de cel staat (verbeterde waarden vet; de oude waarde stond erdoor).

| ronde | vastgezet | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | A (0) | 5 (A) | · | 2 (A) | · | · |
| 2 | D (2) | **4 (D)** | · | 2 (A) | 6 (D) | · |
| 3 | B (4) | 4 (D) | 13 (B) | 2 (A) | 6 (D) | · |
| 4 | E (6) | 4 (D) | 13 (B), 15 is niet korter | 2 (A) | 6 (D) | 9 (E) |
| 5 | F (9) | 4 (D) | **11 (F)** | 2 (A) | 6 (D) | 9 (E) |
| 6 | C (11) | 4 (D) | 11 (F) | 2 (A) | 6 (D) | 9 (E) |

Controle: A 0, D 2, B 4, E 6, F 9, C 11.

**a.** (T1) 9, via A, D, E, F (2 + 4 + 3).

**b.** (T1) De klasgenoot gaat A, D (2), dan B (2), dan C (9), dan F (2): 15. Dijkstra geeft 9.

## Opdracht 2

**a.** (T1)

| ronde | vastgezet | B | C | D | E | F | G |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | A (0) | 9 (A) | 3 (A) | · | · | · | · |
| 2 | C (3) | **4 (C)** | 3 (A) | · | 5 (C) | · | · |
| 3 | B (4) | 4 (C) | 3 (A) | 13 (B) | 5 (C) | · | · |
| 4 | E (5) | 4 (C) | 3 (A) | **8 (E)** | 5 (C) | · | 9 (E) |
| 5 | D (8) | 4 (C) | 3 (A) | 8 (E) | 5 (C) | 12 (D) | 9 (E) |
| 6 | G (9) | 4 (C) | 3 (A) | 8 (E) | 5 (C) | 12 (D), 16 is niet korter | 9 (E) |
| 7 | F (12) | 4 (C) | 3 (A) | 8 (E) | 5 (C) | 12 (D) | 9 (E) |

**b.** (T1) A, C, E, D, F: 3 + 2 + 3 + 4 = 12.

**c.** (T2) A, C (3), B (1), D (9), E (3), G (4), F (7): 27.

**d.** (T2) Steeds de kortste kant nemen geeft hier een route die meer dan twee keer zo lang is. Dit is een tegenvoorbeeld, zoals in B1.8.

## Opdracht 3

**a.** (T2) 3. B (3) heeft een kleinere afstand dan C (4), dus B ligt eerst vast. Daarna geeft de kant C naar B 4 − 3 = 1, maar B ligt al vast en wordt niet meer bijgewerkt.

**b.** (T2) A, C, B: 4 + (−3) = 1. Het algoritme geeft dus een fout antwoord: dit is een tegenvoorbeeld.

**c.** (I) De redenering gaat ervan uit dat een route nooit korter wordt als je er een kant achter zet. Met een negatief gewicht kan dat wel: de omweg via C is korter.

**d.** (I) Bij gewichten van 0 of meer wordt een route nooit korter door er een kant achter te zetten. Een omweg via een knoop die verder weg ligt, is dus nooit korter.

## Opdracht 4

**a.** (T2) Bijvoorbeeld: een metrokaart (stations, spoorverbindingen, reistijd); het internet (computers en routers, kabels, vertraging); een routeplanner (kruisingen, wegen, kilometers); een groep vrienden (personen, vriendschappen, geen gewicht of de sterkte).

**b.** (T2) Dijkstra vanaf A: B 20 (A), C 35 (A). B vast (20): C wordt 30 (B), D wordt 60 (B). C vast (30): D wordt 45 (C), E wordt 60 (C). D vast (45): E via D is 65, niet korter. E vast (60). Kortste route A, B, C, E: 20 + 10 + 30 = 60 meter.

## Opdracht 5

**a.** (T1)

| n | 1 | 2 | 3 | 10 | 30 |
| --- | --- | --- | --- | --- | --- |
| routes | 2 | 4 | 8 | 1024 | 1 073 741 824 |

Elke ruit erbij maakt het aantal twee keer zo groot: 2ⁿ.

**b.** (T2) n = 30: 1 073 741 824 routes bij een miljoen per seconde is ongeveer 1074 seconden, dus bijna 18 minuten. n = 50: 2⁵⁰ is ongeveer 1,1 · 10¹⁵ routes: ongeveer 1,1 · 10⁹ seconden, dat is ongeveer 36 jaar.

**c.** (T1) 3 · 50 + 1 = 151 knopen, dus hoogstens 151 rondes.

**d.** (I) Per ronde kijkt de tabel naar hoogstens 151 knopen: ruim 20 000 kleine stappen, tegen 36 jaar rekenen. Het aantal routes wordt met elke ruit twee keer zo groot; het werk van Dijkstra groeit veel langzamer. Hoe je zulke groei vergelijkt, komt in B1.10.

## Opdracht 6

**a.** (T1) `{'A': 0, 'B': 3, 'C': 5, 'D': 8, 'E': 9, 'F': 11}` en `['A', 'B', 'C', 'E', 'F'] 11`. Dat zijn de afstanden van de kaart uit het begin van de les.

**b.** (T2) Ja. 10 is korter dan 11, dus de kortste route van A naar F is nu direct: `['A', 'F']` met afstand 10. De afstanden van B tot en met E blijven gelijk.

**c.** (T2) Zet de kanten in de dictionary: `"A": {"B": 9, "C": 3}`, `"B": {"A": 9, "C": 1, "D": 9}`, `"C": {"A": 3, "B": 1, "E": 2}`, `"D": {"B": 9, "E": 3, "F": 4}`, `"E": {"C": 2, "D": 3, "G": 4}`, `"F": {"D": 4, "G": 7}`, `"G": {"E": 4, "F": 7}`. Uitvoer voor F: route `['A', 'C', 'E', 'D', 'F']` en 12.

**d.** (I) Nee. De route wordt A, C, E, F: 16 + 14 + 12 = 42. De oude route A, B, C, E, F heeft vier kanten en wordt 11 + 40 = 51. Elke kant telt er 10 bij, dus een route met minder kanten wint.

## Exit-ticket

1. (T1, doel 3) Knopen zijn de stations, kanten de verbindingen tussen twee stations, gewichten de reistijden (of afstanden). Veelgemaakte fouten: knopen en kanten omdraaien, of de gewichten "de stations" noemen.
2. (T2, doel 2) Steeds de kortste kant: A naar B (1), dan B naar D (9): 10. Maar A naar C (2) en C naar D (3) is 5. Het eerste algoritme kiest op dat moment het beste, maar het totaal is slechter: een tegenvoorbeeld. Veelgemaakte fout: "het kost meer" zonder getallen, of A, C, D noemen zonder de 10 ertegenover te zetten.
3. (T1, doel 1) D = 5 via C. Veelgemaakte fouten: 10 via B (niet verbeterd) en 3 via C (alleen het gewicht van de laatste kant). (Na A en B vast: D is 1 + 9 = 10 via B. Na C vast: 2 + 3 = 5 is korter, dus D wordt 5 via C.)
