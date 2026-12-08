# Antwoorden G1.1: Hoe hard groeit het werk?

Rekenafspraak: 10⁹ stappen per seconde. Een dag is 86 400 s, dus 8,64 · 10¹³ stappen.

## Opdracht 1

**a.** (T1) Voorbeeld voor de docent: lineair (7n), factor 2, 2 en 1,1.

**b.** (T1) De formule is 3n².

| factor | uitkomst |
| --- | --- |
| 10 naar 20 | 1200 / 300 = 4 |
| 20 naar 40 | 4800 / 1200 = 4 |
| 10 naar 11 | 363 / 300 = 1,21 |

Soort groei: **polynomiaal** (kwadratisch). Bij verdubbelen van n blijft de factor 4, bij één erbij is het maar iets meer dan 1.

**c.** (T1) De formule is 5 · 2ⁿ.

| factor | uitkomst |
| --- | --- |
| 10 naar 20 | 5 242 880 / 5120 = 1024 |
| 20 naar 40 | 5 497 558 138 880 / 5 242 880 = 1 048 576 |
| 10 naar 11 | 10 240 / 5120 = 2 |

Soort groei: **exponentieel**. Verdubbelen geeft niet steeds dezelfde factor (1024, dan 1 048 576). Maar één n erbij geeft bij elke n precies × 2.

Veelgemaakte fouten:

- "Polynomiaal", omdat de leerling alleen 10 naar 20 deelt (1024) en dat een gewone vermenigvuldiging vindt, of de factor van 20 naar 40 niet vergelijkt. Het patroon zit in de rij: bij polynomiaal blijft de factor bij verdubbelen gelijk. Hier niet (1024, dan 1 048 576).
- Antwoord "× 1,1": de leerling kijkt naar het verschil (10 240 − 5120 = 5120) of naar 11 gedeeld door 10.
- "Exponentieel, want het getal is groot": 5 · 2ⁿ is groot, maar 1000n is dat ook bij kleine n. Het gaat om waar n staat.

## Opdracht 2

| | stappen | tijd | haalbaar? |
| --- | --- | --- | --- |
| **a** (T1) n², n = 1 000 000 | 10¹² | 1000 s, ongeveer 17 minuten | ja |
| **b** (T1) n³, n = 100 000 | 10¹⁵ | 10⁶ s, ongeveer 11,6 dagen | nee |
| **c** (T1) 2ⁿ, n = 40 | 1 099 511 627 776 (ongeveer 1,1 · 10¹²) | ongeveer 1100 s, ongeveer 18 minuten | ja |
| **d** (T1) 2ⁿ, n = 50 | 1 125 899 906 842 624 (ongeveer 1,13 · 10¹⁵) | ongeveer 1,13 · 10⁶ s, ongeveer 13 dagen | nee |

Let op: bij b is n kleiner dan bij a, maar n³ groeit harder dan n². Een polynomiaal algoritme kan dus ook onhaalbaar worden; alleen duurt het veel langer voor dat gebeurt. Dat is een mooi punt voor een korte klassikale nabespreking.

**e.** (T2)

| n | 5 | 10 | 12 | 14 | 20 |
| --- | --- | --- | --- | --- | --- |
| X: 1000 · n | 5000 | 10 000 | 12 000 | 14 000 | 20 000 |
| Y: 2ⁿ | 32 | 1024 | 4096 | 16 384 | 1 048 576 |

Vanaf n = 14 is Y slechter (16 384 tegen 14 000), en het verschil wordt steeds groter. Een tabel met alleen kleine n kan misleiden: een groot getal als 1000 als factor valt weg tegen de groei van een macht met n erin.

## Opdracht 3 (havo)

**a.** (T1) 2²⁸ = 268 435 456 teams. Bij 10⁹ teams per seconde: ongeveer 0,27 seconden.

**b.** (T1) De nieuwe computer doet 10¹² stappen per seconde, dus de tijd wordt 1000 keer zo kort.

- n = 50: 13 dagen / 1000, ongeveer 1130 s, ongeveer 19 minuten. Haalbaar.
- n = 60: 36 jaar / 1000, ongeveer 13 dagen (13,3). Niet haalbaar binnen een dag.

**c.** (T2) Een dag is 8,64 · 10¹⁶ stappen op de nieuwe computer. 2⁵⁶ ≈ 7,2 · 10¹⁶ past, 2⁵⁷ ≈ 1,44 · 10¹⁷ niet. Dus tot **n = 56**: **10 erbij** (van 46). Elke n erbij verdubbelt, en 2¹⁰ = 1024 is ongeveer 1000. Een computer die 1000 keer sneller is, helpt bij een exponentieel algoritme dus maar 10 stappen in n. Een beter algoritme helpt veel meer.

## Opdracht 4 (vwo)

**a.** (T2) (2n)ᵏ = 2ᵏ · nᵏ. Bij k = 2 is de factor 4, bij k = 3 is hij 8. Nee, de factor hangt niet af van n: verdubbelen geeft bij nᵏ altijd × 2ᵏ.

**b.** (I)

1. 2ⁿ⁺¹ = 2 · 2ⁿ. De factor is 2 en hangt niet af van n.
2. ((n + 1) / n)² is bij n = 10 gelijk aan 1,21 en bij n = 100 gelijk aan 1,0201. Niet constant: bij polynomiaal wordt de stap van n naar n + 1 steeds kleiner. Daarom is "één erbij geeft een vaste factor" typisch exponentieel, en "verdubbelen geeft een vaste factor" typisch polynomiaal.

**c.** (T2) 2²ⁿ = (2ⁿ)². Bij verdubbelen van n wordt het aantal stappen gekwadrateerd. Controle: n = 10 geeft 1024, n = 20 geeft 1 048 576 = 1024².

**d.** (T2) 2ⁿ ≤ 8,64 · 10¹³ geeft n ≤ log₂(8,64 · 10¹³) ≈ 46,3. Dus tot **n = 46** haalbaar, wat klopt met opdracht 3c en slide 15 (n = 46 is ongeveer 19,5 uur, n = 47 ruim een dag).

## Opdracht 5 (vwo, huiswerk)

**a.** (T1)

| n | 1,01ⁿ | n² |
| --- | --- | --- |
| 100 | ongeveer 2,7 | 10 000 |
| 1000 | ongeveer 20 959 | 1 000 000 |
| 2000 | ongeveer 4,4 · 10⁸ (439 miljoen) | 4 000 000 |

**b.** (T2) Vanaf **n = 1466** is 1,01ⁿ groter dan n² (bij n = 1465 nog niet). Een leerling die tussen 1400 en 1500 uitkomt, heeft het goed gedaan.

**c.** (I) Haalbaar tot ongeveer **n = 3225** (1,01³²²⁵ is ongeveer 8,6 · 10¹³). Bij n = 3226 niet meer. Een exponentieel algoritme met klein grondtal lijkt lang onschuldig en wint van n² pas na meer dan 1400. Maar uiteindelijk verliest elk exponentieel algoritme van elk polynomiaal algoritme: bij n = 3225 is n² maar ongeveer 10⁷ stappen (10 milliseconden). Een exponentieel algoritme is vooral gevaarlijk als je niet weet hoe groot n gaat worden.

## Opdracht 6

Eén uitvoer (jouw tijden verschillen):

| n | 17 | 18 | 19 | 20 | 21 |
| --- | --- | --- | --- | --- | --- |
| seconden | 0,007 | 0,014 | 0,027 | 0,055 | 0,108 |

**a.** (traceren, T1) 2²⁰ = 1 048 576 teams. Ongeveer 2 keer zo lang als n = 19.

**b.** (traceren, R) Zie de tabel; de kolom `2 ** n` toont 131 072 tot en met 2 097 152.

**c.** (uitleggen, I) De verhoudingen zijn ongeveer 2,0; 1,9; 2,0; 2,0. Ze liggen dicht bij 2, maar bij jouw computer schommelen ze meer (bij kleine n ook 1,5 of 2,5). Het is niet precies 2 omdat de meting klein is (milliseconden), de computer ook andere dingen doet en Python het geheugen soms herindeelt.

**d.** (uitleggen, T2) Van n = 21 naar n = 30 zijn 9 stappen: 2⁹ = 512 keer zo lang. 512 × 0,1 s is ongeveer 55 seconden. Op papier haalbaar, maar de lijst met 2³⁰ (ruim een miljard) getallen past niet in het geheugen van een gewone computer. De tijd is hier niet het eerste probleem; dat is een bonus voor een leerling die hierop komt.

## Controlemomenten (slides)

| Moment | Goed | Toelichting |
| --- | --- | --- |
| Ophaalvraag (slide 2) | C, 90 000 | 3² = 9 keer 10 000 |
| 1 (slide 11) | B, 2ⁿ | alleen hier staat n in de macht |
| 2 (slide 13) | C, exponentieel | 800 · 2ⁿ⁻¹⁰, elke n erbij is × 2 |
| 3 (slide 15) | A, n = 46 | 18 minuten · 2⁶ = ongeveer 19,5 uur |
| 4 (slide 16) | exponentieel, × 2 | 5 · 2ⁿ |

## Exit-ticket

1. (T1) Doel 1. **Exponentieel.** Elke n erbij is twee keer zoveel: 32, 64, 128, 256 (n = 8), 512 (n = 9), **1024** (n = 10). Bij n = 5 hoort 2ⁿ. Veelgemaakte fouten: "kwadratisch" of "polynomiaal" omdat het getal elke keer verdubbelt (de leerling ziet verdubbelen van de stappen en niet van n); 160, 192, 224 (er telkens 32 bij, lineair denken); 640 (10 keer 64, de factor van n loopt mee).
2. (R) Doel 2. Een goed antwoord noemt dat n in de macht staat, en één verschil met polynomiaal: bij exponentieel geeft één n erbij een vaste factor (vaak × 2), bij polynomiaal geeft verdubbelen van n een vaste factor. "Heel snel groeien" of "heel groot" is niet genoeg: het is niet gekoppeld aan waar n staat. Veelgemaakte fouten: "het groeit heel hard", "het is een heel groot getal", "het is een macht" (dan ook n² of n³).
3. (T2) Doel 3. n² bij n = 100 000: 10¹⁰ stappen is 10 seconden, **haalbaar**. 2ⁿ bij n = 100 000 is nog veel meer dan 2⁶⁰ (36 jaar), dus **onhaalbaar**; al bij n = 60 is het niet meer haalbaar. Veelgemaakte fouten: "n² is onhaalbaar, want 10¹⁰ is een groot getal" (de leerling vergelijkt niet met de grens van een dag); "2ⁿ is haalbaar" (de leerling rekent met n = 40 of 46 en niet met 100 000).
