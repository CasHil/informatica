# Werkblad B1.10: Hoe snel groeit het aantal stappen?

Naam: ............................................  Klas: ..............

**Dit leer je.** Je rekent uit of een algoritme bij heel veel gegevens nog op tijd klaar is.

> **Zo vergelijk je groei.** Reken met een computer die 1 miljard (10⁹) stappen per seconde doet; een rekenmachine mag. **Exponentieel** is 2ⁿ: groeit n met 1, dan verdubbelt het aantal stappen. **Polynomiaal** is een macht van n (n, n², n³, ...). In **O-notatie** houd je de grootste term (het grootste deel van de som) en laat je de vaste factor weg: 3n² + 5n + 20 is O(n²).

## Opdracht 1: schrijf in O-notatie

**a.** Vul de tabel in.

| stappen | O-notatie |
| --- | --- |
| 5n³ + 2n | |
| n² + 1000n + 50 | |
| 2ⁿ + n⁵ | |

**b.** Een algoritme met 2ⁿ stappen doet bij n = 40 ongeveer 18 minuten. Je krijgt een computer die 1024 keer zo snel is. Schrijf op tot welke n je nu in 18 minuten komt. 1024 is 2¹⁰.

............................................................................

## Opdracht 2: hoe lang moet je wachten? (basis)

**a.** Vul in hoe lang het duurt. Kies een eenheid die past: microseconde, milliseconde, seconde, minuut of jaar.

1 microseconde is een miljoenste seconde, 1 milliseconde een duizendste. Een jaar is ongeveer 32 miljoen seconden. Voorbeeld: 400 stappen : 1 000 000 000 per seconde = 0,000 000 4 seconde = 0,4 microseconde.

| n | n² stappen | tijd | 2ⁿ stappen | tijd |
| --- | --- | --- | --- | --- |
| 20 | 400 | 0,4 microseconde | 1 048 576 | |
| 40 | 1600 | | 1 099 511 627 776 | |
| 60 | 3600 | | 1,15 · 10¹⁸ | |

**b.** Je koopt een computer die 1 000 000 keer zo snel is. Hoe lang duurt 2ⁿ bij n = 60 nu?

............................................................................

**c.** Met dezelfde snelle computer neem je n = 80 (2⁸⁰ is ongeveer 1,2 · 10²⁴ stappen). Hoe lang duurt het nu?

............................................................................

**d.** Schrijf op wat je van b en c leert over een snellere computer.

............................................................................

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

**b.** Leg uit waarom je de 100 in 100n² mag weglaten.

............................................................................

**c.** Een klasgenoot zegt: "100n² + 5000 is O(5000), want 5000 is het grootste getal." Leg uit wat er niet klopt.

............................................................................

## Opdracht 4: wat O precies zegt (verdieping)

3n² + 5n + 20 is O(n²), want er bestaan een vaste factor c en een grens n₀ waarvoor het aantal stappen vanaf n₀ hoogstens c · n² is. In de les zag je c = 4 en n₀ = 8.

**a.** Vul de tabel in. Zet een rondje om elke n waarbij 3n² + 5n + 20 kleiner is dan of gelijk is aan 4n².

| n | 3n² + 5n + 20 | 4n² |
| --- | --- | --- |
| 7 | | |
| 8 | | |
| 9 | | |

**b.** Neem c = 5. Vanaf welke n geldt 3n² + 5n + 20 ≤ 5n²? Reken n = 4 en n = 5 na.

............................................................................

**c.** Is n² ook O(n³)? Leg uit met c en n₀.

............................................................................

**d.** Is n² ook O(n)? Leg uit waarom.

............................................................................

**e.** Binair zoeken is O(log n): log n is hoe vaak je n kunt halveren. Dan is het ook O(n), want O betekent "hoogstens". Wat vertelt O(log n) je dat O(n) niet vertelt?

............................................................................

## Opdracht 5: wie wint uiteindelijk? (verdieping)

Bij kleine n is n¹⁰ veel groter dan 2ⁿ. Bij n = 10 is het 10¹⁰ tegen 1024.

**a.** Reken 2ⁿ en n¹⁰ uit bij n = 50, 58 en 59. Schrijf op vanaf welke n 2ⁿ groter is.

............................................................................

**b.** Schrijf op wat je hiervan leert over polynomiale en exponentiële groei, ook als de macht heel groot is.

............................................................................

## Opdracht 6: cadeaus kiezen

Je hebt n cadeaus. Je bekijkt elke combinatie van cadeaus om te zien of die binnen je budget past. Elk cadeau zit er wel of niet bij.

**a.** Schrijf op hoeveel combinaties er zijn bij n = 10, 20, 30 en 40.

............................................................................

**b.** Leg uit waarom er twee keer zoveel combinaties zijn als er één cadeau bij komt.

............................................................................

**c.** Een computer bekijkt 10⁹ combinaties per seconde. Hoe lang duurt n = 40? En n = 50 (2⁵⁰ is ongeveer 1,1 · 10¹⁵)?

............................................................................

**d.** Een webwinkel heeft 100 cadeaus. Leg uit waarom alle combinaties proberen daar geen goed algoritme is.

............................................................................

## Opdracht 7: meten met Python (extra)

Open `rugzak.py`. Het bekijkt alle combinaties van n cadeaus en meet de tijd voor n = 10 tot en met 16.

**a.** Stel dat n = 16 ongeveer 0,09 seconde kost. Schrijf op hoeveel seconden je bij n = 20 verwacht.

............................................................................

**b.** Verander `range(10, 17)` in `range(10, 21)` en voer het programma uit. Klopt je voorspelling? Leg uit waarom niet precies.

............................................................................

**c.** Tot welke n kom je binnen een uur (3600 seconden)? Ga uit van je antwoord bij a, en reken met twee keer zo lang voor elk cadeau erbij.

............................................................................

**d.** Bedenk hoe het programma combinaties kan overslaan. Wanneer weet je zeker dat een hele groep combinaties te duur is?

............................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Welk deel van de som wordt bij grote n het grootst?
- **Opdracht 1, hint 2.** Bij b: hoeveel keer moet je verdubbelen om bij 1024 te komen?
- **Opdracht 2, hint 1.** Deel het aantal stappen door 1 miljard. Dan heb je seconden.
- **Opdracht 2, hint 2.** Bij n = 20 en 2ⁿ: 1 048 576 / 1 000 000 000 is ongeveer 0,001 seconde.
- **Opdracht 3, hint 1.** Zoek eerst de grootste term. Streep daarna het getal ervoor weg.
- **Opdracht 3, hint 2.** Bij c: vul voor n eens 1000 in.
- **Opdracht 4, hint 1.** Reken eerst 3n² uit, tel er dan 5n en 20 bij op.
- **Opdracht 4, hint 2.** Bij c en d: bestaat er een vaste c die bij elke grote n groot genoeg is?
- **Opdracht 5, hint 1.** Schrijf beide uitkomsten als een getal maal een macht van 10.
- **Opdracht 6, hint 1.** Schrijf alle combinaties op van 2 cadeaus, en daarna van 3.
- **Opdracht 6, hint 2.** Bij c: deel het aantal combinaties door 10⁹.
- **Opdracht 7, hint 1.** Hoeveel keer zo lang duurt het met één cadeau erbij?
- **Opdracht 7, hint 2.** Bij d: kies de cadeaus één voor één. Waar let je na elke keuze op?
