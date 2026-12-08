# Werkblad C4.4: Tekst, van ASCII tot Unicode

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: ontwerp het toetsenbord

Elk teken krijgt een eigen code van evenveel bits. Je wilt alles kunnen typen wat je voor Nederlandse tekst nodig hebt. Werk in tweetallen.

**a.** Vul de tabel in. Schat hoeveel het er per soort zijn.

| soort teken | voorbeelden | hoeveel? |
| --- | --- | --- |
| kleine letters | a b c | |
| hoofdletters | A B C | |
| cijfers | 0 1 2 | |
| spatie en leestekens | . , ! ? ( ) | |
| overige (Enter, Tab, ...) | | |

**b.** Hoeveel tekens zijn het samen, ongeveer? ........

**c.** Vul in hoeveel verschillende codes je krijgt.

| aantal bits | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- |
| aantal codes | | | | |

**d.** Hoeveel bits kies je, zodat alles past maar niet meer bits dan nodig? ........

## Hulp bij opdracht 2 tot en met 5

De **ASCII-tabel** staat achterop dit werkblad. Je hoeft hem niet uit je hoofd te leren: onthoud drie ankers en tel vanaf daar.

| teken | nummer |
| --- | --- |
| spatie | 32 |
| A | 65 |
| a | 97 |

**UTF-8** gebruikt per teken een aantal bytes dat afhangt van het code point:

| code point | bytes | voorbeelden |
| --- | --- | --- |
| U+0000 tot en met U+007F | 1 | A, 5, spatie, ! |
| U+0080 tot en met U+07FF | 2 | é, ë, ï, ç, ñ |
| U+0800 tot en met U+FFFF | 3 | €, 日, ✓ |
| U+10000 tot en met U+10FFFF | 4 | 😀 |

## Opdracht 2: samen omzetten

**a.** Zet de tekst **Dag** om in ASCII-nummers, in acht bits en in hex. Tip: D is de vierde letter na de A (A, B, C, D).

| teken | nummer | acht bits | hex |
| --- | --- | --- | --- |
| D | | | |
| a | | | |
| g | | | |

**b.** Welke tekst hoort bij de nummers 72, 101 en 121?

**c.** Hoeveel bytes is de tekst `5 €` in UTF-8? Tel de spatie mee. Schrijf eerst op hoeveel bytes elk teken heeft.

## Opdracht 3: ASCII (havo en vwo)

**a.** Zet de tekst **Ok!** om in ASCII-nummers. Schrijf bij elk teken hoe je aan het nummer komt.

**b.** Welk woord hoort bij 87, 105 en 101?

**c.** Sam typt `print(ord("7") + 1)` en verwacht dat er 8 uitkomt. Wat komt er echt uit? Leg uit waarom.

**d.** (vwo) De hoofdletter **N** heeft nummer 78 en de kleine letter **n** nummer 110. Schrijf beide nummers als acht bits. In hoeveel bits verschillen ze, en welke plek is dat? Wat is dus het verschil tussen een hoofdletter en de kleine letter erbij?

## Opdracht 4: bytes tellen in UTF-8 (havo en vwo)

**a.** Vul de tabel in. Zoek bij elk teken in de hulptabel hoeveel bytes het nodig heeft. De code points: ë is U+00EB, ï is U+00EF, € is U+20AC, 日 is U+65E5, 本 is U+672C, 😀 is U+1F600.

| tekst | aantal tekens | aantal bytes |
| --- | --- | --- |
| Zoë | | |
| naïef | | |
| 10 € | | |
| 日本 | | |
| Hoi 😀 | | |

**b.** Een tekst met alleen letters zonder accenten is in UTF-8 even groot als in ASCII. Leg uit waarom.

**c.** Een bericht heeft 20 letters zonder accenten en 5 emoji. Hoeveel tekens zijn dat? Hoeveel bytes?

**d.** Sam schrijft een bestand `gasten.txt` met `encoding="utf-8"`. Er staat de naam Zoë in. Noor leest het bestand met een westerse codetabel en ziet ZoÃ«. Leg uit wat er is gebeurd. Welke bytes staan er voor de ë in het bestand?

## Opdracht 5: UTF-8 met de hand (vwo)

UTF-8 zet de bits van het code point in een vast patroon. De x'en zijn de bits van het nummer, van rechts naar links ingevuld:

| aantal bytes | patroon | bits voor het nummer |
| --- | --- | --- |
| 1 | `0xxxxxxx` | 7 |
| 2 | `110xxxxx 10xxxxxx` | 11 |
| 3 | `1110xxxx 10xxxxxx 10xxxxxx` | 16 |
| 4 | `11110xxx 10xxxxxx 10xxxxxx 10xxxxxx` | 21 |

**a.** Het code point van é is U+00E9, dat is 233, in acht bits 11101001. Vul de 11 plekken van het twee-bytepatroon: zet het nummer rechts en vul links aan met nullen. Schrijf de twee bytes op in bits en in hex.

**b.** Doe hetzelfde voor ç, U+00E7 (231). Controleer je antwoord in Python met `"ç".encode("utf-8").hex(" ")`.

**c.** Alle vervolgbytes beginnen met `10`, en geen enkel ander byte begint zo. Leg uit hoe een lezer die ergens midden in een tekst begint, toch kan zien waar een teken begint. Wat gebeurt er als één byte onderweg kwijtraakt?

**d.** Bereken het grootste getal dat in 7, 11 en 16 bits past (`2 ** n - 1`). Vergelijk met de hulptabel. Wat valt je op?

## Opdracht 6: Python (huiswerk, computer nodig)

**a.** (traceren) Voorspel wat dit programma op het scherm zet. Draai het daarna.

```python
for teken in "Hoi!":
    print(teken, ord(teken))
```

**b.** (uitleggen en schrijven) Een geheimschrift van Julius Caesar schuift elke letter een aantal plekken op.

```python
def versleutel(tekst, stap):
    nieuw = ""
    for teken in tekst:
        nieuw = nieuw + chr(ord(teken) + stap)
    return nieuw

print(versleutel("hallo", 3))
```

1. Voorspel de uitvoer en controleer. Hoe maak je het geheime bericht weer leesbaar?
2. Probeer `versleutel("xyz", 3)`. Wat gaat er mis, en waarom?
3. (vwo) Pas de functie aan zodat na de z weer de a komt. Hint: `(ord(teken) - ord("a") + stap) % 26 + ord("a")` werkt voor kleine letters.

**c.** (schrijven) Bereken met `len(tekst.encode("utf-8"))` hoeveel bytes je voornaam heeft, en hoeveel een zin met een emoji.

**d.** (uitleggen) Schrijf en lees een bestand met twee verschillende afspraken:

```python
with open("test.txt", "w", encoding="utf-8") as bestand:
    bestand.write("Zoë")

with open("test.txt", encoding="utf-8") as bestand:
    print(bestand.read())

with open("test.txt", encoding="latin-1") as bestand:
    print(bestand.read())
```

Wat zie je? Open `test.txt` ook in een teksteditor.

## Opdracht 7: extra, zo sorteert Python tekst

**a.** (traceren) Voorspel de uitvoer. Draai het daarna.

```python
print(sorted(["appel", "Banaan", "Citroen"]))
print("Z" < "a")
```

**b.** Verklaar het resultaat met de ASCII-nummers. Bedenk hoe je alle woorden toch op alfabet krijgt, ook als sommige met een hoofdletter beginnen.

## De ASCII-tabel

De nummers van 32 tot en met 126. Het nummer van een teken is het getal in de eerste kolom plus het getal in de kopregel. Bij A: 64 + 1 = 65. De nummers 0 tot en met 31 en 127 zijn stuurcodes: 9 is Tab en 10 is Enter (in Python `\n`).

| nr | +0 | +1 | +2 | +3 | +4 | +5 | +6 | +7 | +8 | +9 | +10 | +11 | +12 | +13 | +14 | +15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **32** | spatie | ! | " | &#35; | $ | % | &amp; | ' | ( | ) | &#42; | + | , | - | . | / |
| **48** | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | : | ; | &lt; | = | &gt; | ? |
| **64** | @ | A | B | C | D | E | F | G | H | I | J | K | L | M | N | O |
| **80** | P | Q | R | S | T | U | V | W | X | Y | Z | &#91; | &#92; | &#93; | ^ | &#95; |
| **96** | &#96; | a | b | c | d | e | f | g | h | i | j | k | l | m | n | o |
| **112** | p | q | r | s | t | u | v | w | x | y | z | { | &#124; | } | &#126; | DEL |
