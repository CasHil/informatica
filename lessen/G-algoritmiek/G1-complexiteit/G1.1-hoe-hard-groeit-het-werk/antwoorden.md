# Antwoorden G1.1: Hoe hard groeit het werk van een algoritme?

Rekenafspraak: 10⁹ stappen per seconde. Een dag is 86 400 s, dus 8,64 · 10¹³ stappen.

## Opdracht 1

Het voorbeeld in het kader is 7n: lineair, factor 2, 2 en 1,1.

**a.** (T1) De formule is 3n².

| factor | uitkomst |
| --- | --- |
| 10 naar 20 | 1200 / 300 = 4 |
| 20 naar 40 | 4800 / 1200 = 4 |
| 10 naar 11 | 363 / 300 = 1,21 |

Soort groei: **polynomiaal** (kwadratisch). Verdubbelen geeft steeds factor 4, één erbij maar iets meer dan 1.

**b.** (T1) De formule is 5 · 2ⁿ.

| factor | uitkomst |
| --- | --- |
| 10 naar 20 | 5 242 880 / 5120 = 1024 |
| 20 naar 40 | 5 497 558 138 880 / 5 242 880 = 1 048 576 |
| 10 naar 11 | 10 240 / 5120 = 2 |

Soort groei: **exponentieel**. Verdubbelen geeft niet steeds dezelfde factor (1024, dan 1 048 576), maar één n erbij geeft bij elke n precies × 2.

Veelgemaakte fouten:

- "Polynomiaal": de leerling deelt alleen 10 naar 20 en vergelijkt die factor niet met 20 naar 40.
- "× 1,1": de leerling kijkt naar het verschil (10 240 − 5120) of naar 11 / 10.
- "Exponentieel, want het getal is groot": het gaat om waar n staat, niet om de grootte.

## Opdracht 2

**a.** (T1)

| algoritme | n | stappen | tijd | haalbaar? |
| --- | --- | --- | --- | --- |
| n² | 1 000 000 | 10¹² | 1000 s, ongeveer 17 minuten | ja |
| n³ | 100 000 | 10¹⁵ | 10⁶ s, ongeveer 11,6 dagen | nee |
| 2ⁿ | 40 | 1 099 511 627 776 (ongeveer 1,1 · 10¹²) | ongeveer 1100 s, ongeveer 18 minuten | ja |
| 2ⁿ | 50 | 1 125 899 906 842 624 (ongeveer 1,13 · 10¹⁵) | ongeveer 1,13 · 10⁶ s, ongeveer 13 dagen | nee |

Bij n³ is n kleiner dan bij n², maar het is toch onhaalbaar. Ook een polynomiaal algoritme kan onhaalbaar worden, alleen bij een veel grotere n. Bespreek dat kort klassikaal.

**b.** (T1)

| n | 5 | 10 | 12 | 14 | 20 |
| --- | --- | --- | --- | --- | --- |
| X: 1000 · n | 5000 | 10 000 | 12 000 | 14 000 | 20 000 |
| Y: 2ⁿ | 32 | 1024 | 4096 | 16 384 | 1 048 576 |

**c.** (T1) Vanaf n = 14 (16 384 tegen 14 000). Daarna wordt het verschil steeds groter.

**d.** (T2) Een tabel met alleen kleine n kan misleiden. De factor 1000 valt weg tegen een macht met n erin.

## Opdracht 3 (havo)

**a.** (T1) 2²⁸ = 268 435 456 teams. Bij 10⁹ teams per seconde: ongeveer 0,27 seconden.

**b.** (T1) De tijd wordt 1000 keer zo kort.

- n = 50: 13 dagen / 1000 is ongeveer 1130 s, ongeveer 19 minuten. Haalbaar.
- n = 60: 37 jaar / 1000 is ongeveer 13 dagen. Niet haalbaar.

**c.** (T2) In een dag passen nu 8,64 · 10¹⁶ stappen. 2⁵⁶ ≈ 7,2 · 10¹⁶ past, 2⁵⁷ ≈ 1,44 · 10¹⁷ niet. Dus tot **n = 56**: maar 10 erbij.

**d.** (I) Nee. Elke n erbij verdubbelt het werk, en 2¹⁰ = 1024 is ongeveer 1000. Een computer die 1000 keer sneller is, wint dus maar 10 in n. Een beter algoritme helpt veel meer.

## Opdracht 4 (vwo)

**a.** (T2) (2n)ᵏ = 2ᵏ · nᵏ. Bij k = 2 is dat 4, bij k = 3 is het 8. De factor hangt niet af van n.

**b.** (T1) 2ⁿ⁺¹ = 2 · 2ⁿ. De factor is 2, bij elke n.

**c.** (I) Bij n = 10: 1,21. Bij n = 100: 1,0201. Niet vast: bij polynomiaal wordt de factor van één erbij steeds kleiner. Daarom hoort "één erbij geeft een vaste factor" bij exponentieel en "verdubbelen geeft een vaste factor" bij polynomiaal.

**d.** (T2) 2²ⁿ = (2ⁿ)². Als n verdubbelt, wordt het aantal stappen in het kwadraat genomen. Controle: n = 10 geeft 1024, n = 20 geeft 1 048 576 = 1024².

**e.** (T2) n ≤ log₂(8,64 · 10¹³) ≈ 46,3, dus haalbaar tot **n = 46**. Dat klopt met slide 15: n = 46 duurt ongeveer 19,5 uur, n = 47 ruim een dag.

## Opdracht 5 (vwo)

**a.** (T1)

| n | 100 | 1000 | 2000 |
| --- | --- | --- | --- |
| 1,01ⁿ | ongeveer 2,7 | ongeveer 20 959 | ongeveer 4,4 · 10⁸ |
| n² | 10 000 | 1 000 000 | 4 000 000 |

**b.** (T2) Vanaf **n = 1466** (bij 1465 nog niet). Met stappen van 100 vindt de leerling: tussen 1400 en 1500. Dat is goed.

**c.** (T2) Tot ongeveer **n = 3225** (1,01³²²⁵ ≈ 8,6 · 10¹³). Bij n = 3226 niet meer.

**d.** (I) Het algoritme met n² stappen. 1,01ⁿ lijkt lang onschuldig, maar verliest uiteindelijk altijd: bij n = 3225 doet n² maar ongeveer 10⁷ stappen (10 milliseconden). Een exponentieel algoritme is gevaarlijk als je niet weet hoe groot n wordt.

## Opdracht 6

Eén uitvoer (de tijden verschillen per computer):

| n | 17 | 18 | 19 | 20 | 21 |
| --- | --- | --- | --- | --- | --- |
| seconden | 0,007 | 0,014 | 0,027 | 0,055 | 0,108 |

**a.** (T1) 2²⁰ = 1 048 576 teams. Ongeveer 2 keer zo lang als n = 19.

**b.** (R) Zie de tabel. De kolom `2 ** n` gaat van 131 072 tot 2 097 152.

**c.** (I) De verhoudingen liggen dicht bij 2 (hier 2,0; 1,9; 2,0; 2,0). Op een andere computer schommelen ze meer. Ze zijn niet precies 2, omdat de metingen klein zijn en de computer ook ander werk doet.

**d.** (T2) Van n = 21 naar n = 30 is 9 keer verdubbelen: 2⁹ = 512 keer zo lang. 512 × 0,1 s is ongeveer 55 seconden. Een leerling die opmerkt dat een lijst met 2³⁰ getallen niet in het geheugen past, verdient een compliment: daar loopt het programma eerder op vast dan op de tijd.

## Opdracht 7 (extra)

(I) Ja. Bijvoorbeeld n² + 2ⁿ⁻⁶⁰. Tot n = 40 is het tweede deel kleiner dan 0,000001 stap, dus de proefjes geven de factoren van n². Bij n = 100 is het ongeveer 1,1 · 10¹² stappen en bepaalt de macht alles. Goed is ook: "tot n = 40 n² stappen, daarna 2ⁿ". De conclusie: vier getallen laten een patroon zien, maar bewijzen niets. Daarvoor heb je de formule of de code nodig.

## Controlemomenten (slides)

| Moment | Goed | Toelichting |
| --- | --- | --- |
| Ophaalvraag (slide 2) | C, 90 000 | 3² = 9 keer 10 000 |
| 1 (slide 9) | Nee | complexiteit is groei met n, niet seconden op één computer |
| 2 (slide 11) | B, 2ⁿ | alleen hier staat n in de macht |
| 3 (slide 13) | C, exponentieel | 800 · 2ⁿ⁻¹⁰, elke n erbij is × 2 |
| 4 (slide 15) | A, n = 46 | 18 minuten · 2⁶ is ongeveer 19,5 uur |
| 5 (slide 16) | exponentieel, × 2 | opdracht 1b, 5 · 2ⁿ |

## Exit-ticket

1. (T1) **Exponentieel**: elke n erbij verdubbelt. 128, 256, 512, **1024** bij n = 10. Veelgemaakte fouten: "polynomiaal" (de leerling ziet de stappen verdubbelen en denkt aan n verdubbelen), 224 (er steeds 32 bij), 640 (10 keer 64).
2. (R) Een goed antwoord zegt dat n in de macht staat, en noemt één verschil: bij exponentieel geeft één n erbij een vaste factor, bij polynomiaal geeft verdubbelen van n een vaste factor. "Het groeit heel hard" of "het is een macht" is niet genoeg.
3. (T2) n²: 10¹⁰ stappen is 10 seconden, **haalbaar**. 2ⁿ: al bij n = 60 duurt het 37 jaar, dus bij n = 100 000 **onhaalbaar**. Veelgemaakte fouten: "n² is onhaalbaar, want 10¹⁰ is groot" (niet vergeleken met een dag) en "2ⁿ is haalbaar" (gerekend met n = 40 of 46).
