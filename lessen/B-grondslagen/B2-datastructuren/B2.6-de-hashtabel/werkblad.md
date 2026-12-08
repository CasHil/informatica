# Werkblad B2.6: De hashtabel

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

De hashfunctie van de les: tel de codes van alle letters van de sleutel op en neem de rest bij delen door het aantal emmers. De code van een letter is het getal dat `ord` geeft:

| A | B | C | D | E | F | G | H | I | J | K | L | M | N | O | P | Q | R | S | T | U | V | W | X | Y | Z |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 |

| a | b | c | d | e | f | g | h | i | j | k | l | m | n | o | p | q | r | s | t | u | v | w | x | y | z |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 97 | 98 | 99 | 100 | 101 | 102 | 103 | 104 | 105 | 106 | 107 | 108 | 109 | 110 | 111 | 112 | 113 | 114 | 115 | 116 | 117 | 118 | 119 | 120 | 121 | 122 |

Zo reken je met `%`: 177 % 7 is de rest bij het delen van 177 door 7. 7 × 25 = 175, dus de rest is 2.

## Opdracht 1: samen vullen

(traceren) Een tabel met **7 emmers** (0 tot en met 6). Zet de namen er in deze volgorde in. Bij een botsing zet je de naam achter de naam die er al staat. Bo is als voorbeeld al ingevuld.

| naam | codes | som | som % 7 = emmer |
| --- | --- | --- | --- |
| Bo | 66, 111 | 177 | 2 |
| Ravi | | | |
| Kai | | | |
| Mila | | | |
| Fenna | | | |
| Lars | | | |

| emmer | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| namen | | | | | | | |

Zoek **Lars**. In welke emmer kijk je en hoeveel namen vergelijk je? ........

## Opdracht 2: nog een tabel

Weer 7 emmers. Zet deze zes namen erin, in deze volgorde: Max, Anne, Cato, Nina, Bram, Noor.

**a.** (traceren) Vul de tabel in. Van drie namen staat de som er al.

| naam | codes | som | emmer |
| --- | --- | --- | --- |
| Max | | | |
| Anne | 65, 110, 110, 101 | 386 | |
| Cato | 67, 97, 116, 111 | 391 | |
| Nina | 78, 105, 110, 97 | 390 | |
| Bram | | | |
| Noor | | | |

**b.** (traceren) Zet de namen in de emmers.

| emmer | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| namen | | | | | | | |

**c.** Welke emmer is het drukst, en hoeveel namen staan erin?

**d.** Hoeveel namen vergelijk je als je Noor zoekt? En als je Tim zoekt (T = 84, i = 105, m = 109)?

## Opdracht 3: sneller en trager

**a.** Een hashfunctie geeft altijd 0. Er staan 1000 namen in de tabel. Hoeveel namen vergelijk je gemiddeld als je een naam zoekt? Leg uit waarom dit net zo traag is als zoeken in een lijst.

**b.** Nu een goede hashfunctie die de 1000 namen gelijkmatig over 10 emmers verdeelt. Hoeveel namen staan er per emmer, en hoeveel vergelijk je gemiddeld?

**c.** Twee verschillende namen kunnen in dezelfde emmer komen, ook bij een goede hashfunctie. Leg uit waarom dat niet te voorkomen is.

**d.** In B2.5 stond in de kostentabel: zoeken in een dictionary kost 1 stap. Klopt dat altijd? Leg uit wanneer niet.

## Opdracht 4: een hashtabel in Python (huiswerk)

```python
def mijn_hash(sleutel, grootte):
    totaal = 0
    for letter in sleutel:
        totaal = totaal + ord(letter)
    return totaal % grootte


def maak_tabel(grootte):
    emmers = []
    for nummer in range(grootte):
        emmers.append([])
    return emmers


def zet_erin(emmers, sleutel, waarde):
    nummer = mijn_hash(sleutel, len(emmers))
    emmers[nummer].append([sleutel, waarde])


def zoek(emmers, sleutel):
    nummer = mijn_hash(sleutel, len(emmers))
    for paar in emmers[nummer]:
        if paar[0] == sleutel:
            return paar[1]
    return "niet gevonden"


tabel = maak_tabel(7)
cijfers = [["Max", 8], ["Anne", 6], ["Cato", 9], ["Nina", 7], ["Bram", 5], ["Noor", 9]]
for paar in cijfers:
    zet_erin(tabel, paar[0], paar[1])
print(tabel)
print(zoek(tabel, "Noor"))
print(zoek(tabel, "Tim"))
```

Elke emmer is een lijst. Een sleutel en zijn waarde staan samen in een lijstje van twee: `paar[0]` is de sleutel, `paar[1]` de waarde.

**a.** (traceren) Voorspel eerst wat `print(tabel)` laat zien (kijk naar je antwoord bij opdracht 2). Voer de code daarna uit.

**b.** (schrijven) Pas `zoek` aan zodat hij een lijst van twee teruggeeft: de waarde en het aantal paren dat hij vergeleken heeft, bijvoorbeeld `[9, 3]` voor Noor. Test met "Noor", "Anne" en "Tim".

**c.** (schrijven, verdieping) Laat `mijn_hash` altijd `0` teruggeven. Wat verandert er in `print(tabel)`? Hoeveel vergelijkingen kost Noor nu?

## Opdracht 5: waarom een lijst geen sleutel mag zijn (verdieping)

Python weigert dit:

```python
cijfers = {["Sam"]: 7}
```

Dat geeft een `TypeError`. In de laatste regel van de melding staat `unhashable type: 'list'`: van een lijst kan Python geen hashwaarde maken.

**a.** (traceren) Stel dat Python dit wel toeliet, met een hashfunctie die de codes van alle letters in de lijst optelt. De sleutel `["Sam"]` komt in emmer 9 (tabel van 10). Daarna doe je `sleutel.append("Eva")`. Wat is de nieuwe som, en in welke emmer zoekt Python nu naar de sleutel?

**b.** (uitleggen) Wat gaat er mis met de waarde die je erbij bewaarde?

**c.** (uitleggen) Waarom kunnen teksten en getallen wel een sleutel zijn?

## Opdracht 6: de tabel groeit (huiswerk)

**a.** Een tabel heeft 10 emmers en 30 sleutels, gelijkmatig verdeeld. Hoeveel vergelijkingen kost zoeken gemiddeld? En na groeien naar 30 emmers, als de sleutels weer gelijkmatig verdeeld zijn?

**b.** Bij groeien krijgt elke sleutel een nieuwe emmer. Reken het uit voor "Sem" (som 293): welke emmer bij 10 emmers, welke bij 20? Waarom kun je de sleutels niet gewoon laten staan?

**c.** Groeien kost veel stappen, want alle sleutels verhuizen. Toch is een dictionary gemiddeld snel. Leg in twee zinnen uit waarom, als de tabel steeds twee keer zo groot wordt. Denk aan `append` in B2.1, opdracht 6.

**d.** (uitleggen, verdieping; basis: extra) Bekijk hoe een echte dictionary groeit. `sys.getsizeof(d)` geeft het aantal bytes geheugen dat de dictionary `d` gebruikt.

```python
import sys

d = {}
vorige = sys.getsizeof(d)
for i in range(1, 101):
    d[i] = i
    grootte = sys.getsizeof(d)
    if grootte != vorige:
        print("sleutel", i, "van", vorige, "naar", grootte, "bytes")
        vorige = grootte
```

Bij welke sleutels groeit de dictionary? Python begint met een tabel van 8 plekken en maakt hem steeds twee keer zo groot: 16, 32, 64, 128. Hoeveel sleutels staan er in elke tabel op het moment dat hij groeit, en welk deel van de tabel is dat ongeveer?

## Opdracht 7: extra

Zoek twee namen die niet op elkaar lijken en bij 10 emmers in dezelfde emmer komen. Controleer met Python. Hoeveel namen moet je proberen voordat je er twee vindt?
