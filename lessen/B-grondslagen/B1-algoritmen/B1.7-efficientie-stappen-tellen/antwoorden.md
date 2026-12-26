# Antwoorden B1.7: Efficiëntie: hoeveel stappen kost een algoritme?

Alle getallen zijn nagerekend met Python 3.13 (`verdubbelproef.py`, dat je bij deze les downloadt, en een telversie van merge sort).

## Opdracht 1

(T1)

| n | 100 | 200 | 400 | 800 |
| --- | --- | --- | --- | --- |
| lineair zoeken | 100 | 200 | 400 | 800 |
| binair zoeken | 7 | 8 | 9 | 10 |
| insertion sort, ergste geval | 4950 | ongeveer 19 800 | ongeveer 79 200 | ongeveer 316 800 |

Precies is insertion sort in het ergste geval n(n − 1)/2: 19 900, 79 800 en 319 600. Met × 4 schat je steeds iets te laag; dat is goed genoeg. Bij controle 3 is alles tussen 300 000 en 320 000 goed.

Veelgemaakte fouten: × 2 gebruiken bij insertion sort (39 600 bij n = 800), en bij binair zoeken × 2 gebruiken in plaats van + 1.

## Opdracht 2

**a.** (T1)

| n | 1000 | 2000 | 4000 | 8000 | 16 000 |
| --- | --- | --- | --- | --- | --- |
| P | 3 | 4 | 5 | 6 | **7** |
| Q | 20 | 80 | 320 | 1280 | **5120** |
| R | 7 | 14 | 28 | 56 | **112** |

**b.** (T1) P groeit zoals binair zoeken (+ 1), Q groeit kwadratisch (× 4), R groeit lineair (× 2).

**c.** (T2) Er zijn twee keer zoveel rondes, en elke ronde is twee keer zo lang: 2 × 2 = 4.

## Opdracht 3

**a.** Voorbeeld op het werkblad: 0,001 seconde (een duizendste seconde).

**b.** (T1) 20 / 1 000 000 000 = 0,000 000 02 seconde. Onmerkbaar.

**c.** (T1) 500 000 000 000 / 1 000 000 000 = 500 seconden, ruim 8 minuten.

**d.** (T1) 20 000 000 / 1 000 000 000 = 0,02 seconde: twee honderdste seconde. Dat is 25 000 keer zo snel als selection sort, op dezelfde computer. (Precies doet merge sort bij 1 miljoen getallen hoogstens 18 951 425 vergelijkingen.)

**e.** (T2) 500 / 1000 = 0,5 seconde.

**f.** (T2) Tien keer verdubbelen is bij kwadratische groei tien keer × 4: 4¹⁰ ≈ 1 000 000 keer zoveel werk. 0,5 seconde × 1 000 000 = 500 000 seconden, bijna 6 dagen. De snellere computer verliest het van de groei. (Precies: ongeveer 5 × 10¹⁷ vergelijkingen; met 10¹² per seconde is dat ongeveer 5,8 dagen.)

## Opdracht 4

**a.** (T1)

| n | 10 | 20 | 40 | 80 | 160 | 320 | 640 | 1280 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P | 500 | 1000 | 2000 | 4000 | 8000 | 16 000 | 32 000 | 64 000 |
| Q | 5 | 20 | 80 | 320 | 1280 | 5120 | 20 480 | 81 920 |

**b.** (T2) Bij n = 100 kies je Q: Q zit tussen 320 en 1280, P tussen 4000 en 8000 (precies: Q 500, P 5000). Bij n = 1 miljoen kies je P: Q heeft P bij 1280 al ingehaald, en daarna wordt Q bij elke verdubbeling × 4 en P maar × 2. Een goed antwoord zegt dat het om de groei gaat en niet om het beginpunt.

**c.** (I) n = 10 geeft 50 × 10 = 500 en 100 / 20 = 5. n = 640 geeft 32 000 en 409 600 / 20 = 20 480.

**d.** (I) 50n = n² / 20 geeft n = 1000. Dan doen ze allebei 50 000 stappen.

## Opdracht 5

**a.** (R) Lineair zoeken: n. Binair zoeken: ⌊log₂ n⌋ + 1. Selection sort: n(n − 1)/2.

**b.** (T1) 200 naar 100: 19 900 / 4950 ≈ 4,02. 2000 naar 1000: 1 999 000 / 499 500 ≈ 4,002.

**c.** (I) (2n)(2n − 1)/2 gedeeld door n(n − 1)/2 is 2(2n − 1)/(n − 1). Voor grote n is 2n − 1 bijna 2(n − 1), dus de verhouding is bijna 2 × 2 = 4.

**d.** (T1) P: O(log n), Q: O(n²), R: O(n).

**e.** (T2) Als je de stappen bij 2000 deelt door die bij 1000, staat die / 2 boven en onder de deelstreep en valt hij weg. Een vast getal ervoor of erachter verandert niets aan wat verdubbelen doet.

## Opdracht 6

**a.** (T1)

| n | lineair | binair | selection sort |
| --- | --- | --- | --- |
| 500 | 500 | 9 | 124 750 |
| 1000 | 1000 | 10 | 499 500 |
| 2000 | 2000 | 11 | 1 999 000 |
| 4000 | 4000 | 12 | 7 998 000 |
| 4000 gedeeld door 2000 | 2 | 12 / 11 ≈ 1,09 (+ 1) | ≈ 4,00 |

Deze getallen zijn bij elke uitvoering hetzelfde: lineair en binair zoeken zoeken een getal dat er niet in zit, en selection sort doet altijd evenveel vergelijkingen. Bij binair zoeken zegt het verschil meer dan de verhouding: steeds + 1. De voorspelling voor selection sort is ongeveer × 4: elke verdubbeling van n geeft bij kwadratische groei vier keer zoveel. Wie × 2 voorspelt, rekent nog lineair.

**b.** (T1) De functie staat boven het hoofdprogramma, onder `selectie_sorteer`.

**c.** (T2) Eén mogelijke aanpassing van de lus in het hoofdprogramma:

```python
    random.shuffle(rij)
    selectie = selectie_sorteer(rij)
    random.shuffle(rij)
    gesorteerd, v_merge = samenvoeg_tel(rij)
    print(n, lineair, binair, selectie, v_merge, sep="\t")
```

Uitvoer van merge sort in een proef (de getallen verschillen per keer een beetje): 3853, 8654, 19 400, 42 847. Bij verdubbelen wordt het steeds ongeveer × 2,2.

**d.** (I) Iets meer dan × 2: tussen lineair en kwadratisch in, veel dichter bij lineair. (Informatici noemen dit n log n; dat hoeft de leerling niet te weten.)

## Opdracht 7

**a.** (T1) Bijvoorbeeld: 1000: 0,015 s, 2000: 0,07 s, 4000: 0,33 s, 8000: 1,3 s. Elke computer geeft andere seconden.

**b.** (T2) Steeds ongeveer × 4. Bij kleine n schommelt het meer, bijvoorbeeld tussen 3,5 en 8.

**c.** (T2) De seconden van een klasgenoot zijn anders, maar de verhouding is ook ongeveer 4. Daarom tellen we stappen: die schommelen niet.

**d.** (I) Selection sort niet: het doet bij elke lijst van n getallen n(n − 1)/2 vergelijkingen, ook als de lijst al gesorteerd is. Insertion sort wel: bij een gesorteerde lijst doet het er maar n − 1.

## Exit-ticket

1. (T1, doel 1) Lineair zoeken: 1000 en 2000. Binair zoeken: 10 en 11. Veelgemaakte fouten: bij binair zoeken 20 of 18 (× 2 gebruiken in plaats van + 1), en bij lineair zoeken 1000 en 1500 of 1001 en 1002 (geen × 2).
2. (T2, doel 2) Ongeveer 4 × 4950 = 19 800 (precies 19 900). De groei heet kwadratisch. Waarom: bij twee keer zoveel getallen zijn er twee keer zoveel rondes, en elke ronde is ook twee keer zo lang. In de stippendriehoek: twee keer zo breed en twee keer zo hoog. Een antwoord tussen 19 000 en 20 000 met een van deze twee redenen is goed. Veelgemaakte fouten: 9900 (× 2, lineair), 4951 (+ 1, zoals binair zoeken) en "kwadratisch" zonder reden of met de reden "het is een groot getal".
3. (T2, doel 3) K. K: 300, 600, 1200, 2400, 4800, 9600. L: 20, 80, 320, 1280, 5120, 20 480. Bij n = 320 doet K 9600 stappen en L 20 480. Veelgemaakte fout: L kiezen, omdat 20 minder is dan 300 (alleen naar het begin kijken).
