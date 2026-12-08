# Antwoorden I2.3: Een netwerk van binnen

Alle antwoorden zijn nagerekend met Python.

## Opdracht 1

**a.** (T2) EN heeft precies **10** goede standen met knoppen van −3 tot en met 3: (w1, w2, b) = (1, 1, −1), (1, 2, −2), (1, 3, −3), (2, 1, −2), (2, 2, −3), (2, 2, −2), (2, 3, −3), (3, 1, −3), (3, 2, −3), (3, 3, −3). Elke stand die hier staat is goed. Voorbeeld met (1, 1, −1):

| x1 | x2 | som | uitvoer | moet zijn |
| --- | --- | --- | --- | --- |
| 0 | 0 | −1 | 0 | 0 |
| 0 | 1 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 |

De som 0 geeft uitvoer 0: de som moet *groter* dan 0 zijn.

**b.** (T2) OF heeft **14** goede standen, bijvoorbeeld (1, 1, 0), (2, 2, −1), (3, 3, −2). Uitgewerkt voor (1, 1, 0): sommen 0, 1, 1, 2, uitvoer 0, 1, 1, 1.

**c.** (T2) Geen enkele stand werkt. Het beste is 3 van de 4 rijen goed. Voorbeeld (1, 1, 0) (dat is OF): rijen 1, 2, 3 kloppen, rij 4 niet (geeft 1, moet 0). Wie 4 van 4 rapporteert, heeft een rekenfout gemaakt: laat de som per rij zien.

Veelgemaakte fouten:

- De som 0 als uitvoer 1 tellen. Dan lijkt (1, 1, −1) ook OF.
- Alleen de rij (1, 1) nakijken en de andere rijen niet.

## Opdracht 2

(T1)

| x1 | x2 | som P | uitvoer P | som Q | uitvoer Q |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | −1 | 0 | 0 | 0 |
| 0 | 1 | 2 | 1 | 1 | 1 |
| 1 | 0 | 1 | 1 | −2 | 0 |
| 1 | 1 | 4 | 1 | −1 | 0 |

**a.** (T1) Neuron P geeft 0, 1, 1, 1: dat is **OF**.

**b.** (T1) Neuron Q geeft alleen 1 als x1 uit is en x2 aan is: "x2 aan en x1 niet".

Veelgemaakte fouten: de som van rij 1 voor Q (0) als uitvoer 1 opschrijven (0 is niet groter dan 0); het teken van −2 · 1 vergeten.

## Opdracht 3

(T1)

| x1 | x2 | som h1 | h1 | som h2 | h2 | som uit | uit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | −1 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 1 | 1 | 1 | −1 | 0 | 1 | 1 |

**a.** (T2) Het netwerk geeft 1 als x1 en x2 **gelijk** zijn (beide 0 of beide 1). h1 meldt "allebei aan" (EN), h2 meldt "allebei uit", en het laatste neuron is een OF van die twee.

**b.** (T1) h1: 3 knoppen, h2: 3 knoppen, uit: 3 knoppen. Samen **9** knoppen.

Veelgemaakte fouten: bij rij (0, 1) de som 0 voor h1 en h2 als uitvoer 1 tellen; de uitvoer van h1 en h2 vergeten als invoer van het laatste neuron te gebruiken en x1 en x2 gebruiken.

## Opdracht 4

**a.** (T1) 2 · (2 + 1) + 1 · (2 + 1) = 6 + 3 = **9** knoppen. (Het laatste neuron heeft 2 invoeren, h1 en h2, dus 2 gewichten en 1 bias.)

**b.** (T2) Verborgen laag: 3 · (2 + 1) = 9. Uitvoerneuron: 3 invoeren, dus 3 gewichten en 1 bias: 4. Samen **13** knoppen. Knopstanden: 7 ** 13 = 7¹³ = 96 889 010 407, ongeveer **97 miljard**. Alles proberen kan niet meer.

**c.** (T2) Verborgen laag: 16 · (784 + 1) = 12 560. Uitvoerlaag: 10 · (16 + 1) = 170. Samen **12 730** knoppen. (Een echt netwerk voor het herkennen van cijfers heeft er meestal veel meer.)

## Opdracht 5

**a.** (T2) De uitvoer 1, 0, 0, 1 vraagt dat het laatste neuron 1 geeft bij (h1, h2) = (0, 0) en (1, 1), en 0 bij (1, 0). Een goede stand: w1 = −1, w2 = 1, b = 1.

| x1 | x2 | h1 (OF) | h2 (EN) | som uit | uit |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 | 1 |

De som van uit is −h1 + h2 + 1.

**b.** (T2) Er zijn in totaal 14 goede standen met knoppen van −3 tot en met 3, bijvoorbeeld (−2, 2, 1), (−1, 2, 1), (−3, 3, 3). Controle bij (−2, 2, 1): sommen 1, 0, 0, 1, dus uitvoer 1, 0, 0, 1.

Veelgemaakte fouten: bij (h1, h2) = (1, 0) de som 0 als uitvoer 1 tellen; een stand zoeken met b = 0 (dan is bij (0, 0) de som 0 en de uitvoer 0, dus fout).

## Opdracht 6

**a.** (T1) Uitvoer van het programma:

```
0 0 0
0 1 1
1 0 1
1 1 0
```

Dat is XOR: de kolom rechts geeft 1 als precies één van de twee 1 is.

**b.** (T2) Met bijvoorbeeld `return neuron(h1, h2, -1, 1, 1)` is de uitvoer 1, 0, 0, 1.

**c.** (T2) EN: **10**. OF: **14**. XOR: **0** (tabellen: OF `[[0,0,0],[0,1,1],[1,0,1],[1,1,1]]`, XOR `[[0,0,0],[0,1,1],[1,0,1],[1,1,0]]`).

**d.** (I) Er is geen stand met 4 van 4: de computer probeert alle 343 standen en geen enkele werkt. De reden is niet dat de computer te weinig probeert, maar dat een enkel neuron één rechte lijn trekt (som is nul op een lijn) en XOR een lijn nodig heeft die de gele hoeken (0, 1) en (1, 0) van de witte (0, 0) en (1, 1) scheidt. Zo'n lijn bestaat niet.

## Exit-ticket

1. (T1) Som: 1 · 1 + 2 · 0 + (−2) = −1. Niet groter dan 0, dus uitvoer **0**. (doel 1) Veelgemaakt: −1 (de som in plaats van de uitvoer) en 1 (de min bij b niet meegeteld).
2. (R) Eén neuron trekt één rechte lijn. Bij XOR liggen de twee hoeken met uitvoer 1 schuin tegenover elkaar: je hebt twee lijnen nodig. (doel 2) Veelgemaakt: "een computer kan het niet" of "er zijn te weinig knopstanden": dat noemt de lijn niet.
3. (T1) 1 · 1 + (−1) · 1 + 0 = 0. Niet groter dan 0, dus uitvoer **0**. (doel 3) Veelgemaakt: 1 (de som 0 meegeteld als aan).
