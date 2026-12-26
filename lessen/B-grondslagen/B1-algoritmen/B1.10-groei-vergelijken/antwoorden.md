# Antwoorden B1.10: Hoe snel groeit het aantal stappen?

## Opdracht 1

**a.** (T1) O(n³); O(n²); O(2ⁿ), want elke macht van n verliest uiteindelijk van 2ⁿ.

**b.** (T2) 1024 keer sneller is tien keer verdubbelen van het budget (2¹⁰ = 1024), dus tien n erbij: **n = 50**. Controle: 2⁵⁰ stappen is ongeveer 1,13 · 10¹⁵; op een computer van 1024 · 10⁹ stappen per seconde is dat ongeveer 1100 seconden, ruim 18 minuten.

## Opdracht 2

**a.** (T1)

| n | n² stappen | tijd | 2ⁿ stappen | tijd |
| --- | --- | --- | --- | --- |
| 20 | 400 | 0,4 microseconde | 1 048 576 | ongeveer 1 milliseconde |
| 40 | 1600 | 1,6 microseconde | 1 099 511 627 776 | ongeveer 1100 seconden, dus 18 minuten |
| 60 | 3600 | 3,6 microseconde | 1,15 · 10¹⁸ | 1,15 · 10⁹ seconden, dus ongeveer 37 jaar |

**b.** (T1) Eén miljoen keer sneller: 1,15 · 10⁹ / 10⁶ = ongeveer 1150 seconden, dus ongeveer 19 minuten.

**c.** (T2) 1,2 · 10²⁴ / (10⁹ · 10⁶) = 1,2 · 10⁹ seconden, dus ongeveer 38 jaar.

**d.** (T2) 2⁸⁰ is 2²⁰ ≈ 10⁶ keer zoveel als 2⁶⁰. Twintig erbij bij n maakt het voordeel van een miljoen keer snellere computer dus weer ongedaan.

## Opdracht 3

**a.** (T1) O(n); O(n²); O(n²); O(n³); O(2ⁿ); O(2ⁿ) (2ⁿ wint van n¹⁰, en de 5 is een vaste factor).

**b.** (T2) Een vaste factor verandert niet wat verdubbelen doet (twee keer zoveel n geeft nog steeds vier keer zoveel stappen). De O-notatie zegt hoe de groei is, niet hoe groot de stappen zijn.

**c.** (I) Het grootste getal is niet de grootste term bij grote n. Voor grote n wint 100n² van 5000. Het antwoord is O(n²). De constante 5000 telt alleen bij kleine n.

## Opdracht 4

**a.** (T1) Bij n = 8 en n = 9, niet bij n = 7.

| n | 3n² + 5n + 20 | 4n² |
| --- | --- | --- |
| 7 | 202 | 196 |
| 8 | 252 | 256 |
| 9 | 308 | 324 |

Bij n = 7 is 202 groter dan 196, bij n = 8 en n = 9 niet. Daarna blijft het zo: het verschil 4n² − (3n² + 5n + 20) = n² − 5n − 20 is bij n = 8 gelijk aan 4 en wordt bij elke grotere n groter.

**b.** (T2) n = 4: 3 · 16 + 20 + 20 = 88, en 5n² = 80: 88 > 80. n = 5: 75 + 25 + 20 = 120, en 5n² = 125: 120 ≤ 125. Dus vanaf n = 5 geldt het (n₀ = 5, c = 5).

**c.** (I) Ja: neem c = 1 en n₀ = 1, want n² ≤ n³ voor n ≥ 1.

**d.** (I) Nee: n² / n = n wordt willekeurig groot, dus geen vaste c werkt.

**e.** (I) O(log n) zegt dat het aantal stappen hoogstens met log n meegroeit: n verdubbelen geeft maar één stap erbij. O(n) laat ook toe dat het werk met n meegroeit. O(log n) is de scherpste grens en zegt dus het meest.

## Opdracht 5

**a.** (T1) n = 50: 2⁵⁰ ≈ 1,13 · 10¹⁵; 50¹⁰ ≈ 9,8 · 10¹⁶, dus n¹⁰ is groter. n = 58: 2⁵⁸ ≈ 2,88 · 10¹⁷; 58¹⁰ ≈ 4,31 · 10¹⁷, dus n¹⁰ is nog groter. n = 59: 2⁵⁹ ≈ 5,76 · 10¹⁷; 59¹⁰ ≈ 5,11 · 10¹⁷, dus 2ⁿ is groter. Vanaf n = 59 (en daarna blijft dat zo).

**b.** (I) Een exponentiële groei haalt elke macht van n in, ook een hoge, alleen bij een grotere n. Uiteindelijk wint exponentieel altijd.

## Opdracht 6

**a.** (T1) 2¹⁰ = 1024; 2²⁰ = 1 048 576; 2³⁰ = 1 073 741 824; 2⁴⁰ ≈ 1,1 · 10¹².

**b.** (T2) Elke combinatie die er al was, kun je maken met of zonder het nieuwe cadeau. Dat zijn er dus twee keer zoveel.

**c.** (T1) n = 40: ongeveer 1100 seconden, dus 18 minuten. n = 50: ongeveer 1,1 · 10⁶ seconden, dus ongeveer 13 dagen.

**d.** (I) Bij 100 cadeaus zijn het 2¹⁰⁰ combinaties: op deze computer bijna 3000 keer de leeftijd van het heelal. Je zoekt een slimmer algoritme dat niet alle combinaties bekijkt (bijvoorbeeld door na te gaan welke combinaties je kunt overslaan). Voor dit soort problemen (rugzakprobleem) is een snel algoritme niet altijd bekend; dat komt terug in keuzethema G (les G1.6, P en NP), als de klas dat thema kiest.

## Opdracht 7

**a.** (T2) n = 20 is vier keer één erbij na n = 16: 2⁴ = 16 keer zoveel, dus ongeveer 16 · 0,09 = 1,4 seconden. Op een andere computer is 0,09 een ander getal; de factor 16 blijft.

**b.** (I) De tijden verdubbelen ongeveer bij elke n erbij, maar steeds iets meer dan dat: n = 20 kost eerder 20 dan 16 keer zoveel als n = 16 (bij het nalopen gemeten op een drukke computer: 0,065 s bij n = 16 en 1,5 s bij n = 20, een factor 23; de getallen verschillen per computer en per keer). Er zijn twee oorzaken. De computer doet ook andere dingen, dus elke meting schommelt. En het programma bekijkt bij elke combinatie alle n cadeaus: het doet n · 2ⁿ stappen, niet 2ⁿ. In O-notatie is dat O(n · 2ⁿ); de 2ⁿ bepaalt het beeld.

**c.** (T2) Met 1,4 seconden bij n = 20 en steeds een verdubbeling: n = 30 is 2¹⁰ = 1024 keer zoveel, ongeveer 1400 seconden; n = 31 ongeveer 2900 seconden; n = 32 ongeveer 5800 seconden, en dat is meer dan een uur. Je komt dus tot n = 31. Reken je de extra factor n mee, dan is het n = 30. Hoe dan ook: een uur wachten in plaats van een seconde levert maar ongeveer elf cadeaus extra op.

**d.** (I) Kies de cadeaus één voor één. Is het totaal al hoger dan het budget, dan hoef je niets meer toe te voegen: elke grotere combinatie is ook te duur, want prijzen zijn positief. Dat scheelt veel werk bij een laag budget. Past alles in het budget, dan zijn er nog steeds 2ⁿ combinaties.

## Exit-ticket

1. (T1, doel 1) Bij 2ⁿ ongeveer 10 erbij (1000 keer sneller is bijna 10 verdubbelingen). Bij n² wordt de grootste n ongeveer 32 keer zo groot. Veelgemaakte fouten: "1000 erbij" of "1000 keer zo groot" bij 2ⁿ (lineair denken).
2. (T1, doel 2) Op volgorde: n, n², n³, 2ⁿ. 7n³ + 100n is O(n³). Veelgemaakte fouten: 2ⁿ vóór n³ zetten (kijken naar kleine n), O(7n³) (de factor niet weglaten) en O(n⁴) (de machten optellen).
3. (I, doel 3) "O(n²)" zegt: vanaf een zekere n zijn het hoogstens een vaste factor keer n² stappen. Niet altijd sneller dan O(n): bij kleine n kan een O(n²)-algoritme minder stappen doen, bijvoorbeeld n² tegenover 100n bij n < 100. Veelgemaakte fouten: "O(n) is altijd sneller" of "O(n²) is altijd trager", en "het is precies n²" (O als gelijkheid).
