# Werkblad B1.10: Hoe snel groeit het aantal stappen?

Naam: ............................................  Klas: ..............

> **Zo vergelijk je groei.** Reken met een computer die 1 miljard (10⁹) stappen per seconde doet; een rekenmachine mag. **Exponentieel** is 2ⁿ: groeit n met 1, dan verdubbelt het aantal stappen. **Polynomiaal** is een macht van n (n, n², n³, ...). In **O-notatie** houd je de grootste term (het grootste deel van de som) en laat je de vaste factor weg: 3n² + 5n + 20 is O(n²).

## Opdracht 1: schrijf in O-notatie

**a.** Vul de tabel in.

| stappen | O-notatie |
| --- | --- |
| 5n³ + 2n | |
| n² + 1000n + 50 | |
| 2ⁿ + n⁵ | |

**b.** Een algoritme met 2ⁿ stappen doet bij n = 40 ongeveer 18 minuten. Je krijgt een computer die 1024 keer zo snel is. Tot welke n kom je nu in 18 minuten? 1024 is 2¹⁰.

## Opdracht 2: hoe lang moet je wachten? (basis)

**a.** Vul in hoe lang het duurt. Kies een eenheid die past: microseconde, milliseconde, seconde, minuut of jaar.

| n | n² stappen | tijd | 2ⁿ stappen | tijd |
| --- | --- | --- | --- | --- |
| 20 | 400 | | 1 048 576 | |
| 40 | 1600 | | 1 099 511 627 776 | |
| 60 | 3600 | | 1,15 · 10¹⁸ | |

**b.** Je koopt een computer die 1 000 000 keer zo snel is. Hoe lang duurt 2ⁿ bij n = 60 nu?

**c.** Met dezelfde snelle computer neem je n = 80 (2⁸⁰ is ongeveer 1,2 · 10²⁴ stappen). Hoe lang duurt het nu?

**d.** Wat leer je van b en c over een snellere computer?

## Opdracht 3: O-notatie

**a.** Vul de tabel in.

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

3n² + 5n + 20 is O(n²), want er bestaan een vaste factor c en een grens n₀ waarvoor het aantal stappen vanaf n₀ hoogstens c · n² is. In de les zag je c = 4 en n₀ = 8.

**a.** Vul de tabel in. Bij welke n is 3n² + 5n + 20 kleiner dan of gelijk aan 4n²?

| n | 3n² + 5n + 20 | 4n² |
| --- | --- | --- |
| 7 | | |
| 8 | | |
| 9 | | |

**b.** Neem c = 5. Vanaf welke n geldt 3n² + 5n + 20 ≤ 5n²? Reken n = 4 en n = 5 na.

**c.** Is n² ook O(n³)? Leg uit met c en n₀.

**d.** Is n² ook O(n)? Leg uit waarom.

**e.** Binair zoeken is ook O(n). Waarom zeggen we toch O(log n), de klasse van binair zoeken (log n: hoe vaak je n kunt halveren)?

## Opdracht 5: wie wint uiteindelijk? (verdieping)

Bij kleine n is n¹⁰ veel groter dan 2ⁿ. Bij n = 10 is het 10¹⁰ tegen 1024.

**a.** Reken 2ⁿ en n¹⁰ uit bij n = 50, 58 en 59. Vanaf welke n is 2ⁿ groter?

**b.** Wat leer je hiervan over polynomiale en exponentiële groei, ook als de macht heel groot is?

## Opdracht 6: cadeaus kiezen

Je hebt n cadeaus en wilt alle combinaties bekijken die in je budget passen. Elk cadeau zit er wel of niet bij.

**a.** Hoeveel combinaties zijn er bij n = 10, 20, 30 en 40?

**b.** Leg uit waarom er twee keer zoveel combinaties zijn als er één cadeau bij komt.

**c.** Een computer bekijkt 10⁹ combinaties per seconde. Hoe lang duurt n = 40? En n = 50 (2⁵⁰ is ongeveer 1,1 · 10¹⁵)?

**d.** Een webwinkel heeft 100 cadeaus. Waarom is alle combinaties proberen daar geen goed algoritme?

## Opdracht 7: meten met Python (extra)

Open `rugzak.py`. Het bekijkt alle combinaties van n cadeaus en meet de tijd voor n = 10 tot en met 16.

**a.** Stel dat n = 16 ongeveer 0,09 seconde kost. Hoeveel seconden verwacht je bij n = 20?

**b.** Verander `range(10, 17)` in `range(10, 21)` en voer het programma uit. Klopt je voorspelling? Waarom niet precies?

**c.** Tot welke n kom je binnen een uur (3600 seconden)? Ga uit van je antwoord bij a, en reken met twee keer zo lang voor elk cadeau erbij.
