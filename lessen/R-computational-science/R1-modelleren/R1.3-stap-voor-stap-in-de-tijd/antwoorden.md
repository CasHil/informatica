# Antwoorden R1.3: Stap voor stap in de tijd

## Opdracht 1

**a.** (T1)

| tijdstap | stap | plaats na de stap | snelheid na de stap |
| --- | --- | --- | --- |
| 1 seconde | 1 | 0 | 9,8 |
| 0,5 seconde | 1 | 0 | 4,9 |
| 0,5 seconde | 2 | 2,45 | 9,8 |

De tijdstap van 0,5 seconde komt het dichtst bij 4,9 meter (2,45 meter). Als ze 0,25 seconde proberen: 0, 0,6125, 1,8375 en 3,675 meter.

Veelgemaakte fout: de plaats met de nieuwe snelheid uitrekenen (9,8 meter bij tijdstap 1). Dat geeft een ander antwoord; zie slide 11 en 12.

**b.** (T1)

| stap | plaats na de stap | snelheid na de stap |
| --- | --- | --- |
| 1 | 0 | 0,4 |
| 2 | 0,1 | 0,8 |
| 3 | 0,3 | 1,2 |
| 4 | 0,6 | 1,6 |

De fout is 0,8 − 0,6 = 0,2 meter. De fout is de echte afstand gedeeld door het aantal stappen: 0,8 gedeeld door 4 is 0,2. Dezelfde regel als op de aarde.

## Opdracht 2

**a.** (T1)

| stap | plaats | snelheid |
| --- | --- | --- |
| 1 | 0 | 9,8 |
| 2 | 9,8 | 19,6 |
| 3 | 29,4 | 29,4 |

Na stap 3 is de plaats 29,4, dus 20 of meer. Het programma print 3 (stappen 3 maal dt 1).

**b.** (T1) Tabel voor `dt = 0.5`:

| stap | plaats | snelheid |
| --- | --- | --- |
| 1 | 0 | 4,9 |
| 2 | 2,45 | 9,8 |
| 3 | 7,35 | 14,7 |
| 4 | 14,7 | 19,6 |
| 5 | 24,5 | 24,5 |

Na stap 5 is de plaats 24,5, dus 20 of meer. Vijf stappen. Het programma print 2.5.

**c.** (T2) De tijdstap van 0,5 geeft 2,5 en `dt = 1` geeft 3. Dichter bij 2,02 is 0,5. Met `dt = 0.1` zijn het 21 stappen, dus 2,1; met `dt = 0.01` zijn het 203 stappen, dus 2,03. Ja, een kleinere tijdstap geeft een beter antwoord, maar ook meer stappen. (Het programma in deze opdracht print `stappen * dt`; bij 203 stappen komt er 2.0300000000000002 uit door afrondverschil. Dat is C4.3: `round(stappen * dt, 2)` geeft 2.03.)

## Opdracht 3

**a.** (T1) Bij 20 stappen: 0,245. Bij 40 stappen: 0,1225. (Twee keer zoveel stappen, de fout wordt de helft. Controle: 4,655 en 4,7775.)

**b.** (T1) Bij 1000 stappen: 0,0049 (tien keer 100 stappen, dus tien keer kleiner dan 0,049).

**c.** (T2) Fout = 4,9 gedeeld door het aantal stappen. Voor een fout kleiner dan 0,001 heb je meer dan 4900 stappen nodig. Een miljoen stappen per seconde: 4900 stappen duren ongeveer 0,005 seconde. Een fout van 0,001 meter is voor een vallende bal goed genoeg; je hoeft niet veel kleiner te kiezen.

## Opdracht 4 (vwo)

**a.** (T2) In stap 3 valt de bal `9,8 · (2/n) · (1/n)`. In stap `k + 1` valt hij `9,8 · (k/n) · (1/n) = 9,8 · k / n²` (de snelheid aan het begin van die stap is `9,8 · k/n`).

**b.** (I) Totaal = `9,8/n² · (0 + 1 + 2 + ... + (n − 1)) = 9,8/n² · n(n − 1)/2 = 4,9 · (n − 1)/n`. Voor n = 10: 4,9 · 0,9 = 4,41. Klopt. De fout is `4,9 − 4,9 · (n − 1)/n = 4,9/n`. Dat is de regel van de les, nu bewezen.

**c.** (I) Het gemiddelde van 4,41 en 5,39 is 4,9. Met 2 stappen: het gemiddelde van 2,45 en 7,35 is 4,9. Bij deze regels geeft het gemiddelde van de twee volgordes precies de echte waarde: de ene volgorde ligt even ver onder als de andere boven de waarheid (4,9/n eronder, 4,9/n erboven). Dit geldt voor een rechte-lijn-snelheid; bij andere regels is het gemiddelde niet automatisch exact. Dat is wat betere rekenmethodes uitbuiten, buiten het bereik van deze les.

## Opdracht 5

**a.** (T1) `4.41`. (Zonder afronden komt er 4.410000000000001 uit: een kommagetal is een benadering, C4.3.)

**b.** (T1)

| stappen | gevallen na 1 s | fout |
| --- | --- | --- |
| 1 | 0 | 4,9 |
| 2 | 2,45 | 2,45 |
| 10 | 4,41 | 0,49 |
| 100 | 4,851 | 0,049 |
| 1000 | 4,8951 | 0,0049 |

**c.** (T2) Met tien miljoen stappen duurt het even (een halve seconde tot een paar seconden, afhankelijk van de computer). De fout is dan 0,00000049, onzichtbaar in `round(plaats, 4)`: je krijgt 4,9. Verder hoeven is niet nodig: meer stappen kost tijd en levert geen merkbaar beter antwoord.

## Opdracht 6

(T2) Voor de maan: `dt = 1` geeft 6 stappen, dus 6 seconde; `dt = 0.1` geeft 51 stappen, dus 5,1 seconde; `dt = 0.01` geeft 501 stappen, dus 5,01 seconde. De echte valtijd is 5 seconde (20 = 0,8 · t²). De fout is ongeveer de tijdstap.

## Exit-ticket

1. (T1) Doel 1. Tien keer zoveel stappen en ongeveer tien keer kleinere fout. Veelgemaakte antwoorden: tien keer zoveel stappen en een tien keer grotere fout, of een fout die even groot blijft.
2. (T1) Doel 2. Snelheid na stap 1: 0,8. Plaats na stap 1: 0. Plaats na stap 2: 0 + 0,8 · 0,5 = 0,4. Veelgemaakte antwoorden: 0,8 (de snelheid in plaats van de plaats) en 1,2 (de volgorde omgedraaid: de nieuwe snelheid voor de plaats).
3. (T1) Doel 3. Regel 2: `stappen = 100`. Veelgemaakte antwoorden: `dt = 0.01` (alleen de tijdstap aangepast) en regel 3.
4. Eigen antwoord, geen label. Gebruik deze antwoorden voor het begin van R1.4.
