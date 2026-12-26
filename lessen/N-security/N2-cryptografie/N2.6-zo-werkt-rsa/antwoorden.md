# Antwoorden N2.6: Hoe RSA-versleuteling werkt

Alle getallen zijn met Python nagerekend (Python 3.13; elke versie vanaf 3.8 geeft hetzelfde).

## Opdracht 1: Maak een sleutel

**a.** (T1) n = 3 × 11 = **33**. phi = (3 - 1) × (11 - 1) = 2 × 10 = **20**.

**b.** (T1)

| d | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 × d | 3 | 6 | 9 | 12 | 15 | 18 | 21 | 24 | 27 |
| rest bij 20 | 3 | 6 | 9 | 12 | 15 | 18 | 1 | 4 | 7 |

d = **7**.

**c.** (T1) p = 3, q = 23, e = 3: n = **69**, phi = 2 × 22 = **44**, d = **15** (3 × 15 = 45, rest bij 44 is 1; kleinere d geeft geen 1).

**d.** (T1) m = 5: 5 tot de 3 is 125, 125 - 3 × 33 = 26. Het versleutelde getal is **26**.

**e.** (T1) `pow(26, 7, 33)` geeft **5**, de E.

Veelgemaakte fouten: phi = 3 × 11 = 33 (dat is n); phi = (3 + 1) × (11 + 1); d als 20 + 1 = 21 (dat is 3 × 7 en zegt niets).

## Opdracht 2: Voer het programma uit

**a.** (T1) `[17, 14]` (H = 8 geeft 17, I = 9 geeft 14). Slide 9 gaf 17 voor de H.

**b.** (T1) Ronde 2: letter I, m = **9**, `pow(9, 3, 55)` = **14** (729 min 13 × 55 is 14), `uit` is **[17, 14]**.

**c.** (T1) `ontsleutel([31, 20, 15, 11])` geeft **ZOEK**.

**d.** (T1) **0**: voor geen enkele m gaat er iets mis.

**e.** (T1) **51**: bijna alles gaat mis.

**f.** (T2) Alleen een d met `e * d % phi == 1` werkt gegarandeerd. Een leerling die ook d = 7 probeert, ziet 0 fouten en heeft gelijk: bij n = 55 werkt elke d met `3 * d % 20 == 1`, omdat 20 het kleinste getal is dat zowel in 4 als in 10 past (de kleinste gemene veelvoud van p - 1 en q - 1). Dat is niet nodig voor de les. Zeg alleen: "de d uit phi werkt altijd; soms werkt ook een kleinere".

**g.** (T1) `versleutel("HALLO")` geeft `[17, 1, 23, 23, 20]`. Twee dezelfde letters geven twee dezelfde getallen.

**h.** (I) Dat verraadt patronen: de aanvaller telt hoe vaak een getal voorkomt, zoals bij het Caesar-geheimschrift. Dat is een zwakte van letter voor letter versleutelen.

## Opdracht 3: Maak je eigen sleutel

**a.** (T1) n = 7 × 11 = **77**, phi = 6 × 10 = **60**.

**b.** (T1) 7 en 60 hebben geen gemeenschappelijke deler (60 = 2 × 2 × 3 × 5).

**c.** (T2) Voorbeeldcode:

```python
phi = 60
e = 7
d = 1
while e * d % phi != 1:
    d = d + 1
print(d)
```

Uitvoer: **43** (7 × 43 = 301, 5 × 60 = 300, rest 1).

**d.** (I) 5 is een deler van 60. Dan is `5 * d % 60` altijd een veelvoud van 5: 0, 5, 10, ... Het wordt dus nooit 1, en er bestaat geen d. (Een leerling die antwoordt "5 is geen goede e omdat phi deelbaar is door 5" heeft het.)

**e.** (T1) T = 20: `pow(20, 7, 77)` is **48**. Terug: `pow(48, 43, 77)` is **20**.

## Opdracht 4: Kraak de sleutel als aanvaller (verdieping)

**a.** (T2) De voorwaarde is `n % p == 0`. Uitvoer: `(11, 13)`. p = **11**, q = **13**.

**b.** (T1) phi = 10 × 12 = **120**.

**c.** (T2) Met de lus voor e = 7: d = **103** (7 × 103 = 721 = 6 × 120 + 1).

**d.** (T1) Met n = 143 en d = 103: `ontsleutel([104, 115, 47, 132])` geeft **ZOEK**.

**e.** (T1) De meting hangt af van de computer: ongeveer **0,4 seconde** (0,2 tot 1 seconde is goed).

**f.** (I) Schatting voor priemgetallen van 20 cijfers: dat zijn 12 cijfers meer. Elke twee cijfers per priemgetal erbij is honderd keer zoveel werk, dus zes keer honderd keer zoveel: 10 tot de macht 12 keer zoveel. Dat is ongeveer 4 maal 10 tot de macht 11 seconden, rond de **12 000 jaar**. Goed is: tienduizenden jaren of "veel langer dan een mensenleven". Een leerling die 10 seconden of 100 seconden zegt, denkt nog lineair: terug naar slide 5.

## Opdracht 5: Lees een bericht zonder d (verdieping)

**a.** (T2) De tabel koppelt 1 aan A, 26 aan P, 15 aan E, 23 aan L, enzovoort.

**b.** (T2) `APPEL`.

**c.** (I) De aanvaller heeft het slot ook: hij versleutelt alle mogelijke berichten (26 letters) en legt ze naast het onderschepte bericht. Dat werkt zolang er weinig mogelijke berichten zijn.

**d.** (I) Wat helpt: veel langere blokken (een bericht van 200 cijfers kan niet in een tabel), en willekeurige opvulling (padding) zodat elke versleuteling van hetzelfde bericht anders is. Echte RSA versleutelt ook daarom meestal een korte, willekeurige sessiesleutel.

## Opdracht 6: Zet een handtekening (extra)

**a.** (T1) `pow(8, 27, 55)` is **2**. `pow(2, 3, 55)` is **8**. Je krijgt de oorspronkelijke 8 terug.

**b.** (I) Alleen wie d kent, kan s berekenen waarvoor `pow(s, e, n)` weer m geeft. Iedereen heeft e en n, dus iedereen kan controleren. Dat is een handtekening: iedereen ziet dat het van Sam komt. Dit klopt alleen als d echt geheim is. Bij N2.3 wordt de hash van het bericht zo ondertekend, niet het bericht zelf.

**c.** (I) Ja. Kies eerst s en reken dan `m = pow(s, 3, 55)`. Met s = 7 is m = 13: de controle klopt, zonder d. Eve kan niet kiezen welk bericht er uitkomt. Daarom ondertekent Sam de hash: Eve zou dan een bericht moeten vinden waarvan de hash precies m is, en dat lukt niet.

## Exit-ticket

1. (R) Uit n en e alleen kun je d niet uitrekenen. Daarvoor heb je p en q nodig, en n ontbinden in p en q kost voor een grote n te veel werk. (Een antwoord dat alleen zegt "omdat het een slot is" of "omdat het geheim is" heeft het niet.)
2. (T1) 4 tot de 3 is 64. 64 - 33 = **31**.
3. (T1) **Ja.** phi = 4 × 12 = 48. 5 × 29 = 145. 145 = 3 × 48 + 1, dus de rest is 1.

Misverstanden bij het exit-ticket:

- Vraag 1 (doel 1): "omdat het alleen het slot is" (geen redenering), of "omdat niemand de priemgetallen kan raden" (ontbinden is geen raden maar veel rekenen).
- Vraag 2 (doel 2): 64 als antwoord (rest vergeten); 12 (4 maal 3).
- Vraag 3 (doel 3): phi = 5 × 13 = 65 (dat is n); 145 % 65 gebruiken in plaats van % 48.

## Controlevragen op de slides (uitwerking)

| Controle | Slide | Antwoord |
| --- | --- | --- |
| 1 | 2 | C, alleen Sam |
| 2 | 3 | A, 1 (37 = 3 × 12 + 1) |
| 3 | 8 | B, 14 (729 - 13 × 55 = 14) |
| 4 | 10 | D, n en e |
| 5 | 12 | A, p en q |
| 6 | 13 | C, 11 (phi = 2 × 16 = 32; 3 × 11 = 33, rest 1) |
