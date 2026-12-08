# Werkblad B1.10: Groei vergelijken

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

We rekenen met een computer die 1 miljard (10⁹) stappen per seconde doet. Een rekenmachine mag.

**Exponentieel**: een algoritme met 2ⁿ stappen. Groeit n met 1, dan verdubbelt het aantal stappen.
**Polynomiaal**: een macht van n (n, n², n³, ...).
**O-notatie**: houd de grootste term, laat de vaste factor weg. 3n² + 5n + 20 is O(n²).

## Opdracht 1: samen in O-notatie

| stappen | O-notatie |
| --- | --- |
| a. 5n³ + 2n | |
| b. n² + 1000n + 50 | |
| c. 2ⁿ + n⁵ | |

**d.** Een algoritme met 2ⁿ stappen kost bij n = 40 ongeveer 18 minuten. Je krijgt een computer die 1024 keer zo snel is. Tot welke n kom je nu in 18 minuten? Hint: 1024 is 2¹⁰.

## Opdracht 2: wachten (basis)

**a.** Vul in hoeveel tijd het kost op de computer van 10⁹ stappen per seconde.

| n | n² stappen | tijd | 2ⁿ stappen | tijd |
| --- | --- | --- | --- | --- |
| 20 | 400 | | 1 048 576 | |
| 40 | 1600 | | 1 099 511 627 776 | |
| 60 | 3600 | | 1,15 · 10¹⁸ | |

Schrijf de tijd in de eenheid die past (microseconde, milliseconde, seconde, minuut, jaar).

**b.** Je koopt een computer die 1 000 000 keer zo snel is. Hoe lang duurt 2ⁿ bij n = 60 nu?

**c.** Dezelfde nieuwe computer, maar n = 80 (2⁸⁰ is ongeveer 1,2 · 10²⁴ stappen). Hoe lang duurt het nu? Wat leer je hiervan?

## Opdracht 3: O-notatie (basis helemaal, verdieping alleen a)

**a.** Schrijf in O-notatie:

| stappen | O-notatie |
| --- | --- |
| 3n + 7 | |
| n² + n | |
| 100n² + 5000 | |
| n³ + 2n² | |
| 2ⁿ + n³ | |
| 5 · 2ⁿ + 3n¹⁰ | |

**b.** Waarom mag je de 100 in 100n² weglaten?

**c.** Een klasgenoot zegt: "100n² + 5000 is O(5000), want 5000 is het grootste getal." Wat is er mis?

## Opdracht 4: wat O precies zegt (verdieping)

3n² + 5n + 20 is O(n²) omdat er een vaste factor c en een grens n₀ bestaan waarvoor het aantal stappen vanaf n₀ hoogstens c · n² is. In de les zagen we c = 4 en n₀ = 8.

**a.** Controleer voor n = 7, 8 en 9 dat 3n² + 5n + 20 ≤ 4n² vanaf n = 8 geldt, en niet bij n = 7.

**b.** Probeer c = 5. Vanaf welke n geldt 3n² + 5n + 20 ≤ 5n²? Reken n = 4 en n = 5 na.

**c.** (huiswerk) Is n² ook O(n³)? Is n² ook O(n)? Leg uit met c en n₀. Is binair zoeken O(n)? Waarom zeggen we toch O(log n) en niet O(n)?

## Opdracht 5: wie wint uiteindelijk? (verdieping)

Voor kleine n is n¹⁰ veel groter dan 2ⁿ (bij n = 10: 10¹⁰ tegenover 1024).

**a.** Reken met je rekenmachine 2ⁿ en n¹⁰ uit bij n = 50, 58 en 59. Vanaf welke n is 2ⁿ groter dan n¹⁰?

**b.** Wat leer je hiervan over polynomiale en exponentiële groei, ook als de macht heel groot is?

## Opdracht 6: cadeaus kiezen (huiswerk)

Je hebt n cadeaus en wilt alle combinaties bekijken die in je budget passen. Elk cadeau zit er wel of niet bij.

**a.** Hoeveel combinaties zijn er bij n = 10, 20, 30 en 40? Waarom twee keer zoveel bij één cadeau erbij?

**b.** Een computer bekijkt 10⁹ combinaties per seconde. Hoe lang duurt n = 40? En n = 50 (2⁵⁰ is ongeveer 1,1 · 10¹⁵)?

**c.** Waarom is "alle combinaties proberen" geen goed algoritme voor een webwinkel met 100 cadeaus? Wat zou je zoeken?

## Opdracht 7: meten met Python (extra)

Open `rugzak.py`. Het bekijkt alle combinaties van n cadeaus en meet de tijd.

**a.** (traceren) Voorspel: n = 16 kost ongeveer 0,09 seconde. Hoeveel seconden verwacht je bij n = 20? Hint: dat is vier keer één cadeau erbij.

**b.** (schrijven) Verander `range(10, 17)` in `range(10, 21)` en voer het programma uit. Klopt je voorspelling? Waarom niet precies?

**c.** (uitleggen) Tot welke n kom je binnen een uur (3600 seconden)? Ga uit van je antwoord bij a en van het gegeven dat één erbij twee keer zo lang duurt.
