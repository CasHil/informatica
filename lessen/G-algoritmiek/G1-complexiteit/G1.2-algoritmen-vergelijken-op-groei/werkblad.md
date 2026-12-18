# Werkblad G1.2: Algoritmen vergelijken op groei

Naam: ............................................  Klas: ..............

Je mag bij alle opdrachten een rekenmachine gebruiken.

> **Wat je nodig hebt.** Een computer doet 10⁹ stappen per seconde. De zes groeiklassen, van langzaam naar snel groeiend: log₂ n, n, n · log₂ n, n², n³, 2ⁿ. log₂ n is hoe vaak je n kunt halveren tot er 1 over is. Op je rekenmachine: log(n) / log(2).

## Opdracht 1: het grootste n

Zoek het grootste n waarbij het algoritme niet meer stappen doet dan gegeven.

> **Machten van 2.** 2¹⁰ = 1024, ongeveer 10³. Dus 2²⁰ is ongeveer 10⁶, 2³⁰ ongeveer 10⁹ en 2⁴⁰ ongeveer 10¹².

**a.** n² stappen, hoogstens 10⁶: n = ........

**b.** n² stappen, hoogstens 10¹⁰: n = ........

**c.** 2ⁿ stappen, hoogstens 10¹². Reken na of 2⁴⁰ nog past: n = ........

## Opdracht 2: groeiklassen herkennen

**a.** Schrijf bij elk algoritme zijn groeiklasse.

| algoritme | groeiklasse |
| --- | --- |
| lineair zoeken | |
| binair zoeken | |
| selection sort | |
| merge sort | |
| alle teams langslopen (vorige les) | |

**b.** Vul de tabel in voor n = 1024. Gebruik log₂ 1024 = 10. Laat 2ⁿ leeg.

| groeiklasse | log₂ n | n | n · log₂ n | n² | n³ | 2ⁿ |
| --- | --- | --- | --- | --- | --- | --- |
| aantal stappen | | | | | | |

**c.** 2¹⁰²⁴ past niet op je rekenmachine. Is het groter of kleiner dan 10⁸⁰, ongeveer het aantal atomen in het heelal? Leg uit.

## Opdracht 3: een snellere computer (havo)

Een algoritme moet binnen een uur klaar zijn. In een uur doet de computer 3600 · 10⁹ = 3,6 · 10¹² stappen.

**a.** Het algoritme doet n² stappen. Tot welke n is het binnen een uur klaar?

**b.** Je koopt een computer die 100 keer sneller is. Tot welke n is het nu binnen een uur klaar? Hoeveel keer zo groot is dat n?

**c.** Een ander algoritme doet 2ⁿ stappen. Tot welke n is het binnen een uur klaar op de gewone computer?

**d.** Tot welke n is het 2ⁿ-algoritme binnen een uur klaar op de computer die 100 keer sneller is? Hoeveel n komt erbij?

## Opdracht 4: wie wint bij welke n?

Algoritme A doet 100 · n stappen. Algoritme B doet n² stappen.

**a.** Vul de tabel in.

| n | 10 | 50 | 100 | 200 |
| --- | --- | --- | --- | --- |
| A: 100 · n | | | | |
| B: n² | | | | |
| minste stappen | | | | |

**b.** Bij welke n doen A en B evenveel stappen?

**c.** Je moet 1 000 000 getallen verwerken. Welk algoritme kies je? Hoeveel keer zoveel stappen doet het andere?

## Opdracht 5: vaste factoren en snellere computers (vwo)

**a.** Algoritme C doet 20 · n · log₂ n stappen, algoritme D doet n². Vanaf welke n doet C minder stappen dan D? Begin bij n = 100.

**b.** Nu doet C 1000 · n · log₂ n stappen. Vanaf welke n doet C nu minder stappen dan D, ongeveer?

**c.** Wat zegt dit over een algoritme met een grote vaste factor?

**d.** Een computer wordt 1000 keer sneller. Laat met een formule zien dat het grootste n bij n² dan √1000 keer zo groot wordt.

**e.** Met welke factor wordt het grootste n bij n³ groter?

**f.** Hoeveel komt er bij 2ⁿ bij het grootste n bij? Leg uit waarom dat ongeveer log₂ 1000 is.

## Opdracht 6: sorteren in Python

Je docent geeft je het bestand `sorteren.py`. Open het in je programmeeromgeving. Het telt de vergelijkingen van selection sort en merge sort voor n = 250, 500, 1000, 2000 en 4000. Per n print het n, de twee tellingen en selection sort gedeeld door merge sort.

**a.** Hoeveel vergelijkingen doet selection sort bij n = 2000, denk je? Gebruik n(n − 1) / 2. En merge sort, met n · log₂ n?

**b.** Draai het programma en vul de tabel in.

| n | selection sort | merge sort | selection sort / merge sort |
| --- | --- | --- | --- |
| 1000 | | | |
| 2000 | | | |
| 4000 | | | |

**c.** Met welke factor groeit selection sort als n verdubbelt? En merge sort?

**d.** Hoeveel keer zoveel vergelijkingen doet selection sort als merge sort bij n = 1 000 000, ongeveer? Gebruik de formules.
