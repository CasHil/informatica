# Antwoorden C4.4: Tekst, van ASCII tot Unicode

Ankers: spatie is 32, A is 65, a is 97. Alle nummers hieronder zijn met Python gecontroleerd (`ord`, `chr`, `encode`).

## Opdracht 1

**a en b.** (T2) Een goed antwoord ligt dicht bij dit:

| soort teken | hoeveel? |
| --- | --- |
| kleine letters | 26 |
| hoofdletters | 26 |
| cijfers | 10 |
| spatie en leestekens | ongeveer 30 tot 33 (het ASCII-toetsenbord heeft er 33: spatie en 32 leestekens) |
| overige (Enter, Tab, ...) | een paar tot 33 (ASCII heeft er 33, stuurcodes genoemd) |

Samen ruim 90 en hoogstens 128. Neem elk antwoord tussen 90 en 130 aan als de leerling het per soort heeft opgeteld.

**c.** (T1)

| aantal bits | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- |
| aantal codes | 32 | 64 | 128 | 256 |

**d.** (T2) 7 bits, want 64 is te weinig en 128 past. Wie 8 kiest, heeft ook een werkend antwoord, maar gebruikt een bit meer dan nodig; het is een goed gesprek over ruimte voor later (dat is precies waar de les over gaat). Wie 6 kiest, heeft de hoofdletters of de leestekens vergeten.

## Opdracht 2

**a.** (T1)

| teken | nummer | acht bits | hex |
| --- | --- | --- | --- |
| D | 68 | 01000100 | 44 |
| a | 97 | 01100001 | 61 |
| g | 103 | 01100111 | 67 |

D is 65 + 3 = 68 (A, B, C, D: drie stappen na de A). De a is 97. De g is de zevende letter, dus 97 + 6 = 103. De bits staan in C4.1 en de hex in C4.2.

Veelgemaakte fout: de nummers van hoofdletters en kleine letters door elkaar halen (g als 71, dat is de hoofdletter G).

**b.** (T1) **Hey**: 72 is H (65 + 7), 101 is e (97 + 4), 121 is y (97 + 24).

**c.** (T1) **5 bytes**: het cijfer 5 is 1 byte, de spatie is 1 byte en het eurosymbool is 3 bytes, dus 1 + 1 + 3 = 5.

Veelgemaakte fouten: 3 (tekens in plaats van bytes), 4 (€ als twee bytes, of de spatie vergeten), 6 (spatie dubbel geteld of € als vier bytes).

## Opdracht 3

**a.** (T1) O is 79 (65 + 14), k is 107 (97 + 10), ! is 33 (uit de tabel). Antwoord: **79 107 33**.

**b.** (T1) 87 is W (65 + 22), 105 is i (97 + 8), 101 is e (97 + 4). Het woord is **Wie**.

**c.** (T2) Er komt een getal uit, **56**. `ord("7")` is het nummer van het teken 7, en dat is 55 (het teken 0 is 48, dus het teken 7 is 48 + 7). 55 + 1 is 56. Sam vergeet dat het teken 7 niet het getal 7 is. Wil je het getal 7, dan gebruik je `int("7")` uit D1.3.

**d.** (I) (vwo)

| teken | nummer | acht bits |
| --- | --- | --- |
| N | 78 | 01001110 |
| n | 110 | 01101110 |

Ze verschillen in één bit: de derde van links, de plek met waarde 32 (110 - 78 = 32). Elke hoofdletter en kleine letter verschillen precies 32. Dat is ook het verschil tussen 65 en 97. Dat de tabel zo is opgezet, maakt het omzetten tussen hoofdletter en kleine letter heel goedkoop voor een computer.

## Opdracht 4

**a.** (T1)

| tekst | aantal tekens | aantal bytes | hoe |
| --- | --- | --- | --- |
| Zoë | 3 | 4 | 1 + 1 + 2 |
| naïef | 5 | 6 | 1 + 1 + 2 + 1 + 1 |
| 10 € | 4 | 6 | 1 + 1 + 1 + 3 |
| 日本 | 2 | 6 | 3 + 3 |
| Hoi 😀 | 5 | 8 | 1 + 1 + 1 + 1 + 4 |

Veelgemaakte fout: bij 10 € de spatie vergeten (5 bytes) of 日本 als twee bytes tellen (4 bytes).

**b.** (I) Alle letters zonder accenten zitten in de eerste 128 code points. Daarvoor gebruikt UTF-8 één byte, met een 0 vooraan, en dat zijn precies dezelfde bits als ASCII. Elk teken is dus één byte, in beide.

**c.** (T2) 25 tekens (20 letters en 5 emoji) en 20 + 5 × 4 = **40 bytes**.

**d.** (I) Sam heeft het bestand in UTF-8 geschreven. De ë staat daarom als twee bytes in het bestand: **C3 en AB** (in bits 11000011 10101011). Noor leest met een westerse tabel, waarin elke byte één teken is. Ze leest C3 als Ã en AB als «, twee tekens, in plaats van één ë. Het bestand zelf is niet kapot: schrijver en lezer hebben niet dezelfde afspraak gebruikt. Daarom zet je bij `open` altijd `encoding="utf-8"`.

## Opdracht 5 (vwo)

**a.** (T2) 233 is 11101001. In 11 bits: 000 11101001, dus verdeeld over het patroon `110xxxxx 10xxxxxx`: de eerste vijf x'en zijn 00011 en de laatste zes 101001.

- Eerste byte: 110 + 00011 = **11000011** = C3.
- Tweede byte: 10 + 101001 = **10101001** = A9.

Dus é is **C3 A9**, zoals Python het laat zien (`b'\xc3\xa9'`).

**b.** (T2) 231 is 11100111. In 11 bits: 00011100111. Eerste byte 110 + 00011 = 11000011 (C3), tweede byte 10 + 100111 = 10100111 (A7). Dus ç is **C3 A7**. Python geeft `c3 a7`.

**c.** (I) Een vervolgbyte begint altijd met 10. Een eerste byte begint nooit met 10 (die begint met 0, 110, 1110 of 11110). Een lezer die midden in een bestand begint, slaat alle bytes over die met 10 beginnen en vindt zo het begin van het eerstvolgende teken. Raakt één byte kwijt, dan gaat hooguit één teken fout, en de lezer pakt daarna zelf de draad weer op. (Dit is een extra, geen eis: een goed antwoord noemt dat een vervolgbyte herkenbaar is aan de 10.)

**d.** (T2)

| bits | 2 ** n - 1 | in hex |
| --- | --- | --- |
| 7 | 127 | 7F |
| 11 | 2047 | 7FF |
| 16 | 65535 | FFFF |

Dit zijn precies de bovengrenzen U+007F, U+07FF en U+FFFF uit de hulptabel. Het aantal bits dat past, bepaalt hoe groot het code point mag zijn voor dat aantal bytes. Een lezer die zo redeneert, snapt de hele tabel.

## Opdracht 6

**a.** (T1) De uitvoer:

```
H 72
o 111
i 105
! 33
```

**b.** (T2)

1. `kdoor`. Je maakt het leesbaar met `versleutel("kdoor", -3)`: een negatieve stap schuift terug.
2. `versleutel("xyz", 3)` geeft `{|}`. Na de z (122) komen in de tabel geen letters meer maar de tekens `{`, `|` en `}` (123, 124, 125). De functie weet niet dat het alfabet daar ophoudt.
3. (vwo) Met de hint:

```python
def versleutel(tekst, stap):
    nieuw = ""
    for teken in tekst:
        nieuw = nieuw + chr((ord(teken) - ord("a") + stap) % 26 + ord("a"))
    return nieuw
```

`versleutel("xyz", 3)` geeft `abc` en `versleutel("kdoor", -3)` geeft `hallo`. Deze versie werkt alleen voor kleine letters: een spatie of hoofdletter gaat mis.

**c.** (T1) Bijvoorbeeld `len("Noor".encode("utf-8"))` is 4 en `len("Hoi 😀".encode("utf-8"))` is 8. Elke naam zonder accenten heeft evenveel bytes als tekens.

**d.** (T2) De eerste uitvoer is `Zoë`, de tweede is `ZoÃ«`. In de teksteditor staat meestal `Zoë`: de editor kiest zelf een afspraak (UTF-8) en heeft het bestand goed gelezen. Dit laat zien dat de bytes in het bestand niet veranderen, maar dat de lezer ze anders uitlegt.

## Opdracht 7

**a.** (T2) Uitvoer: `['Banaan', 'Citroen', 'appel']` en `True`.

**b.** (I) Python vergelijkt teken voor teken op nummer. Hoofdletters hebben nummers 65 tot en met 90 en kleine letters 97 tot en met 122, dus `"Z" < "a"` (90 < 97). Alle woorden met een hoofdletter komen dus voor alle woorden met een kleine letter. Oplossing: zet eerst elk woord met `lower()` om naar kleine letters (D1.15) en vergelijk die.

## Exit-ticket

**1.** (T1) Doel 1. A is 65, dus E is 65 + 4 = **69**. Veelgemaakte fouten: 5 (de plek in het alfabet), 101 (de kleine e) en 68 (één te weinig geteld).

**2.** (R) Doel 2. Het nummer van één teken in Unicode. Veelgemaakte fouten: "een byte in een bestand", "een lettertype" en "het aantal bits van een teken".

**3.** (T1) Doel 3. **5** bytes: Z, o en ! zijn elk één byte en de ë is er twee. Veelgemaakte fouten: 4 (tekens in plaats van bytes) en 6 (de ë als drie bytes of de ! dubbel).

**4.** (R) Doel 3. Zodat schrijver en lezer dezelfde afspraak gebruiken en letters als é en ë goed blijven. Veelgemaakte fouten: "omdat Python het wil" of "zodat het bestand kleiner wordt".

Onderaan het briefje staat wat de leerling nog niet snapt. Dat krijgt geen label.
