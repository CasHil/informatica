# Antwoorden R1.3: Een model laten lopen: stap voor stap in de tijd

Alle getallen en uitvoer zijn nagerekend met Python 3.13.

## Opdracht 1

**a.** (T1)

| tijdstap | stap | plaats na de stap | snelheid na de stap |
| --- | --- | --- | --- |
| 1 seconde | 1 | 0 | 9,8 |
| 0,5 seconde | 1 | 0 | 4,9 |
| 0,5 seconde | 2 | 2,45 | 9,8 |

Veelgemaakte fout: de plaats met de nieuwe snelheid uitrekenen (9,8 meter bij tijdstap 1). Zie slide 11 en 12.

**b.** (T1) 0,5 seconde (2,45 meter). Wie 0,25 seconde probeert, krijgt 0; 0,6125; 1,8375 en 3,675 meter.

**c.** (T1)

| stap | plaats na de stap | snelheid na de stap |
| --- | --- | --- |
| 1 | 0 | 0,4 |
| 2 | 0,1 | 0,8 |
| 3 | 0,3 | 1,2 |
| 4 | 0,6 | 1,6 |

**d.** (T1) 0,8 − 0,6 = 0,2 meter. Dat is de echte afstand gedeeld door het aantal stappen (0,8 : 4), net als op aarde.

## Opdracht 2

**a.** (T1)

| stap | plaats | snelheid |
| --- | --- | --- |
| 1 | 0 | 9,8 |
| 2 | 9,8 | 19,6 |
| 3 | 29,4 | 29,4 |

**b.** (T1) `3` (3 stappen maal `dt` = 1).

**c.** (T1)

| stap | plaats | snelheid |
| --- | --- | --- |
| 1 | 0 | 4,9 |
| 2 | 2,45 | 9,8 |
| 3 | 7,35 | 14,7 |
| 4 | 14,7 | 19,6 |
| 5 | 24,5 | 24,5 |

**d.** (T1) `2.5` (5 stappen maal 0,5).

**e.** (T2) 0,5 seconde: 2,5 ligt dichter bij 2,02 dan 3. Met `dt = 0.1` zijn het 21 stappen (2,1), met `dt = 0.01` 203 stappen (Python print `2.0300000000000002`: een kommagetal is een benadering, C4.3).

## Opdracht 3

**a.** (T1)

| stappen | 10 | 20 | 40 | 100 | 1000 |
| --- | --- | --- | --- | --- | --- |
| **fout in meter** | 0,49 | 0,245 | 0,1225 | 0,049 | 0,0049 |

Twee keer zoveel stappen geeft de helft van de fout. De fout is 4,9 gedeeld door het aantal stappen.

**b.** (T2) Er komt steeds 4,9 uit. 4,9 : 0,001 = 4900 stappen.

**c.** (T2) Ongeveer 0,005 seconde. Een fout van 0,001 meter is voor een vallende bal ruim goed genoeg.

## Opdracht 4

**a.** (T2) Stap 3: `9,8 · (2/n) · (1/n)`. Stap `k + 1`: `9,8 · (k/n) · (1/n) = 9,8 · k / n²`, want de snelheid aan het begin van die stap is `9,8 · k/n`.

**b.** (I) Totaal = `9,8/n² · (0 + 1 + ... + (n − 1)) = 9,8/n² · n(n − 1)/2 = 4,9 · (n − 1)/n`. Voor n = 10: 4,9 · 0,9 = 4,41. De fout is `4,9 − 4,9 · (n − 1)/n = 4,9/n`.

**c.** (I) (4,41 + 5,39) : 2 = 4,9.

**d.** (I) (2,45 + 7,35) : 2 = 4,9. Het gemiddelde is precies de echte waarde: de ene volgorde zit 4,9/n te laag, de andere 4,9/n te hoog. Dat geldt bij deze regels, waar de snelheid gelijkmatig toeneemt; bij andere regels niet vanzelf.

## Opdracht 5

**a.** (T1) `4.41`. Zonder `round` print Python `4.410000000000001` (C4.3).

**b.** (T1)

| stappen | gevallen na 1 s | fout |
| --- | --- | --- |
| 1 | 0 | 4,9 |
| 2 | 2,45 | 2,45 |
| 10 | 4,41 | 0,49 |
| 100 | 4,851 | 0,049 |
| 1000 | 4,8951 | 0,0049 |

**c.** (T2) Het duurt even (een halve seconde tot een paar seconden, afhankelijk van de computer) en er komt `4.9` uit. De fout is 0,00000049: te klein om te zien met `round(plaats, 4)`.

**d.** (T2) Meer stappen kosten meer rekentijd, maar het antwoord wordt niet merkbaar beter.

## Opdracht 6

**a.** (T2)

| `dt` | 1 | 0.1 | 0.01 |
| --- | --- | --- | --- |
| **het programma print** | `6` | `5.1000000000000005` | `5.01` |

**b.** (T2) In het echt 5 seconde (20 = 0,8 · t²). De fout is ongeveer even groot als de tijdstap.

**c.** (I) Nee. Na 5 seconden heeft de computer 20 − 4 · `dt` meter gerekend, dus altijd minder dan 20. Hij doet daarom nog een stap en print meer dan 5.

## Exit-ticket

1. (T1) Doel 1. Tien keer zoveel stappen en een ongeveer tien keer kleinere fout. Veelgemaakte antwoorden: een tien keer grotere fout, of een fout die gelijk blijft.
2. (T1) Doel 2. Na stap 1: plaats 0, snelheid 0,8. Na stap 2: plaats 0 + 0,8 · 0,5 = 0,4. Veelgemaakte antwoorden: 0,8 (de snelheid in plaats van de plaats) en 1,2 (de volgorde omgedraaid).
3. (T1) Doel 3. `stappen = 100`. Veelgemaakt antwoord: `dt = 0.01` (alleen de tijdstap aangepast).
4. Eigen antwoord, zonder label. Gebruik de antwoorden voor het begin van R1.4.
