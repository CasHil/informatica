# Antwoorden I2.3: Hoe een neuraal netwerk werkt

## Opdracht 1

**a.** (T2) EN heeft precies **10** goede standen met knoppen van −3 tot en met 3: (w1, w2, b) = (1, 1, −1), (1, 2, −2), (1, 3, −3), (2, 1, −2), (2, 2, −3), (2, 2, −2), (2, 3, −3), (3, 1, −3), (3, 2, −3), (3, 3, −3). Elke stand uit dit rijtje is goed. Voorbeeld met (1, 1, −1):

| x1 | x2 | som | uitvoer | moet zijn |
| --- | --- | --- | --- | --- |
| 0 | 0 | −1 | 0 | 0 |
| 0 | 1 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 |

De som 0 geeft uitvoer 0: de som moet *groter* dan 0 zijn.

**b.** (T2) OF heeft **14** goede standen, bijvoorbeeld (1, 1, 0), (2, 2, −1), (3, 3, −2). Uitgewerkt voor (1, 1, 0): sommen 0, 1, 1, 2, uitvoer 0, 1, 1, 1.

**c.** (T2) Geen enkele stand werkt; het beste is 3 van de 4 rijen. Voorbeeld (1, 1, 0), dat is OF: rij 1, 2 en 3 kloppen, rij 4 niet (geeft 1, moet 0). Wie 4 van de 4 heeft, maakte een rekenfout: laat de som per rij zien.

Veelgemaakte fouten:

- De som 0 als uitvoer 1 tellen. Dan lijkt (1, 1, −1) ook OF.
- Alleen de rij (1, 1) nakijken en de andere rijen niet.

## Opdracht 2

**a.** (T1)

| x1 | x2 | som P | uitvoer P | som Q | uitvoer Q |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | −1 | 0 | 0 | 0 |
| 0 | 1 | 2 | 1 | 1 | 1 |
| 1 | 0 | 1 | 1 | −2 | 0 |
| 1 | 1 | 4 | 1 | −1 | 0 |

**b.** (T1) Neuron P geeft 0, 1, 1, 1: dat is **OF**.

**c.** (T1) Neuron Q geeft alleen een 1 als x1 0 is en x2 1 is.

Veelgemaakte fouten: de som van rij 1 voor Q (0) als uitvoer 1 opschrijven (0 is niet groter dan 0); het teken van −2 · 1 vergeten.

## Opdracht 3

**a.** (T1)

| x1 | x2 | som h1 | h1 | som h2 | h2 | som uit | uit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | −1 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 1 | 1 | 1 | −1 | 0 | 1 | 1 |

**b.** (T2) Het netwerk geeft 1 als x1 en x2 **gelijk** zijn (beide 0 of beide 1). h1 meldt "allebei aan" (EN), h2 meldt "allebei uit", en het laatste neuron is een OF van die twee.

**c.** (T1) h1, h2 en uit hebben elk 3 knoppen. Samen **9** knoppen.

Veelgemaakte fouten: bij rij (0, 1) de som 0 voor h1 en h2 als uitvoer 1 tellen; de uitvoer van h1 en h2 vergeten als invoer van het laatste neuron te gebruiken en x1 en x2 gebruiken.

## Opdracht 4

**a.** (T1) 2 · (3 + 1) + 1 · (2 + 1) = 8 + 3 = **11** knoppen. (Het laatste neuron heeft 2 invoeren, h1 en h2, dus 2 gewichten en 1 bias.)

**b.** (T2) Verborgen laag: 3 · (2 + 1) = 9. Uitvoerneuron: 3 invoeren, dus 3 gewichten en 1 bias: 4. Samen **13** knoppen.

**c.** (T2) **7¹³** = 96 889 010 407, ongeveer 97 miljard knopstanden. Alles proberen kan niet meer.

**d.** (T2) Verborgen laag: 16 · (784 + 1) = 12 560. Uitvoerlaag: 10 · (16 + 1) = 170. Samen **12 730** knoppen.

## Opdracht 5

**a.** (T2) Het uitvoerneuron moet 1 geven bij (h1, h2) = (0, 0) en (1, 1), en 0 bij (1, 0). Een goede stand: w1 = −1, w2 = 1, b = 1.

| x1 | x2 | h1 | h2 | som uit | uit | moet zijn |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 | 1 | 1 |

**b.** (T2) Er zijn 14 goede standen met knoppen van −3 tot en met 3, bijvoorbeeld (−2, 2, 1), (−1, 2, 1) en (−3, 3, 3). Controle bij (−2, 2, 1): sommen 1, −1, −1, 1, dus uitvoer 1, 0, 0, 1.

Veelgemaakte fouten: bij (h1, h2) = (1, 0) de som 0 als uitvoer 1 tellen; een stand zoeken met b = 0 (dan is bij (0, 0) de som 0 en de uitvoer 0, dus fout).

## Opdracht 6

**a.** (T1) Het programma print:

```
0 0 0
0 1 1
1 0 1
1 1 0
```

Dat is XOR: de kolom rechts geeft 1 als precies één van de twee 1 is.

**b.** (T2) Met bijvoorbeeld `return neuron(h1, h2, -1, 1, 1)` is de uitvoer 1, 0, 0, 1.

**c.** (T2) EN: **10**. OF: **14**. XOR: **0** (tabellen: OF `[[0,0,0],[0,1,1],[1,0,1],[1,1,1]]`, XOR `[[0,0,0],[0,1,1],[1,0,1],[1,1,0]]`).

**d.** (I) Dat ligt niet aan te weinig proberen. Eén neuron trekt één rechte lijn (waar de som 0 is), en geen rechte lijn scheidt de hoeken (0, 1) en (1, 0) van de hoeken (0, 0) en (1, 1).

**e.** (I) Ja, "gelijk": uitvoer 1, 0, 0, 1, de tabel `[[0,0,1],[0,1,0],[1,0,0],[1,1,1]]`. Het is XOR omgedraaid, met dezelfde schuine hoeken. Van de 16 mogelijke doelen lukken alleen deze twee niet. Dit is ook het netwerk van opdracht 3.

## Exit-ticket

1. (T1) Som: 1 · 1 + 2 · 0 + (−2) = −1. Niet groter dan 0, dus uitvoer **0**. (doel 1) Veelgemaakt: −1 (de som in plaats van de uitvoer) en 1 (de min bij b niet meegeteld).
2. (R) Eén neuron trekt één rechte lijn. Bij XOR liggen de twee hoeken met uitvoer 1 schuin tegenover elkaar: je hebt twee lijnen nodig. (doel 2) Veelgemaakt: "een computer kan het niet" of "er zijn te weinig knopstanden": dat noemt de lijn niet.
3. (T1) 1 · 1 + (−1) · 1 + 0 = 0. Niet groter dan 0, dus uitvoer **0**. (doel 3) Veelgemaakt: 1 (de som 0 meegeteld als aan).
