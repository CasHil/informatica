# Werkblad G1.2: Algoritmen vergelijken op groei

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Bij alle opdrachten mag je een rekenmachine gebruiken. Een computer doet **10⁹ stappen per seconde**. De zes groeiklassen van de les, van langzaam naar snel groeiend: **log₂ n**, **n**, **n · log₂ n**, **n²**, **n³**, **2ⁿ**. Hierin is log₂ n hoe vaak je n kunt halveren tot er 1 overblijft (op je rekenmachine: log(n) / log(2)).

## Opdracht 1: het grootste n (samen)

Gezocht: het grootste n waarvoor het aantal stappen hoogstens het genoemde aantal is.

**a. (ik doe)** n² met 10⁶ stappen. Het antwoord is de wortel van 10⁶: n = ........

**b. (wij doen)** n² met 10¹⁰ stappen: n = ........

**c. (jij doet)** 2ⁿ met 10¹² stappen. Tip: 2¹⁰ = 1024, 2²⁰ ongeveer 10⁶, 2³⁰ ongeveer 10⁹ en 2⁴⁰ ongeveer 10¹². Reken zelf na of 2⁴⁰ nog past: n = ........

## Opdracht 2: groeiklassen kennen

**a.** Koppel elk algoritme aan zijn groeiklasse.

| algoritme | groeiklasse |
| --- | --- |
| lineair zoeken (B1.2) | |
| binair zoeken (B1.3) | |
| selection sort (B1.5) | |
| merge sort (B1.6) | |
| alle teams langslopen (G1.1) | |

**b.** Vul in voor n = 1024 (log₂ 1024 = 10).

| groeiklasse | log₂ n | n | n · log₂ n | n² | n³ | 2ⁿ |
| --- | --- | --- | --- | --- | --- | --- |
| aantal stappen | | | | | | |

Bij 2ⁿ past het getal niet op je rekenmachine. Schrijf op hoe groot het ongeveer is (aantal cijfers) en of het groter is dan het geschatte aantal atomen in het waarneembare heelal, ongeveer 10⁸⁰.

## Opdracht 3: snellere computers (havo)

Een algoritme moet binnen **één uur** klaar zijn. Een uur is 3600 seconden, dat zijn 3,6 · 10¹² stappen op een computer van 10⁹ stappen per seconde.

**a.** Het algoritme doet n² stappen. Tot welke n lukt dat binnen een uur?

**b.** Je koopt een computer die 100 keer sneller is. Tot welke n lukt het nu? Hoeveel keer zo groot is dat n?

**c. (huiswerk)** Het algoritme doet 2ⁿ stappen. Tot welke n lukt het binnen een uur op de gewone computer? Tot welke n op de computer die 100 keer sneller is? Hoeveel n erbij is dat?

## Opdracht 4: wie wint bij welke n?

Algoritme A doet 100 · n stappen. Algoritme B doet n² stappen.

**a.** Vul de tabel in.

| n | 10 | 50 | 100 | 200 |
| --- | --- | --- | --- | --- |
| A: 100 · n | | | | |
| B: n² | | | | |
| minste stappen | | | | |

**b.** Bij welke n doen ze evenveel stappen (het kruispunt)?

**c.** Je moet 1 000 000 getallen verwerken. Welk algoritme kies je? Hoeveel stappen scheelt dat ongeveer?

## Opdracht 5: verdieping (vwo)

**a.** Algoritme C doet 20 · n · log₂ n stappen, algoritme D doet n². Bij welke n is C voor het eerst beter dan D? Zoek met je rekenmachine; begin bij n = 100.

**b.** Nu doet C 1000 · n · log₂ n stappen. Bij welke n is C beter dan D, ongeveer? Wat zegt dit over een algoritme met een grote vaste factor?

**c. (huiswerk)** Een computer wordt 1000 keer sneller. Bij een algoritme met n² stappen wordt het grootste n √1000 keer zo groot. Laat met een formule zien waarom, en bereken die factor. Wat is de factor bij n³? Bij 2ⁿ: hoeveel erbij, en waarom is het ongeveer log₂ 1000?

## Opdracht 6: sorteren in Python (huiswerk, beide routes)

Open `sorteren.py`. Het telt de vergelijkingen van selection sort en merge sort bij een lijst met willekeurige getallen, voor n = 250, 500, 1000, 2000 en 4000.

**a.** (traceren) Voorspel eerst: hoeveel vergelijkingen doet selection sort bij n = 2000? (Gebruik n(n − 1) / 2.) En ongeveer hoeveel merge sort (n · log₂ n)?

**b.** (traceren) Draai het programma en vul de tabel in. De laatste kolom is selection sort gedeeld door merge sort.

| n | selection sort | merge sort | deling |
| --- | --- | --- | --- |
| 1000 | | | |
| 2000 | | | |
| 4000 | | | |

**c.** (uitleggen) Bij elke verdubbeling van n: met welke factor groeit selection sort? En merge sort? Klopt dat met n² en n · log₂ n?

**d.** (uitleggen) Schat hoeveel keer zoveel vergelijkingen selection sort nodig heeft als merge sort bij n = 1 000 000. Gebruik de formules.
