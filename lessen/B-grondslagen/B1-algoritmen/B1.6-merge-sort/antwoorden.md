# Antwoorden B1.6: Merge sort: een snelle manier om te sorteren

Alle code is uitgevoerd; alle tellingen zijn nagerekend met een telversie van dezelfde functies.

## Opdracht 1

(T1)

| stap | rijtjes | vergelijkingen |
| --- | --- | --- |
| begin | 14 3 9 21 7 18 2 11 | |
| splitsen in twee | 14 3 9 21 \| 7 18 2 11 | |
| splitsen in vier | 14 3 \| 9 21 \| 7 18 \| 2 11 | |
| losse getallen | 14 \| 3 \| 9 \| 21 \| 7 \| 18 \| 2 \| 11 | |
| samenvoegen tot paren | 3 14 \| 9 21 \| 7 18 \| 2 11 | 1 + 1 + 1 + 1 |
| samenvoegen tot vieren | 3 9 14 21 \| 2 7 11 18 | 3 + 3 |
| samenvoegen tot acht | 2 3 7 9 11 14 18 21 | 7 |

Totaal: **17 vergelijkingen**, tegen 28 bij selection sort.

Uitwerking van 3 14 en 9 21: 3 of 9? 3. 14 of 9? 9. 14 of 21? 14. Dan 21 erachter: 3 vergelijkingen.
Uitwerking van de laatste: 3 of 2? 2. 3 of 7? 3. 9 of 7? 7. 9 of 11? 9. 14 of 11? 11. 14 of 18? 14. 21 of 18? 18. Dan 21 erachter: 7 vergelijkingen.

Veelgemaakte fouten: op waarde splitsen (de kleine getallen links); de paren achter elkaar plakken (3 14 9 21) in plaats van samenvoegen; de laatste kaart meetellen als vergelijking.

## Opdracht 2

**a.** (T1) 3 of 1? 1. 3 of 9? 3. 8 of 9? 8. 10 of 9? 9. 10 of 12? 10. 15 of 12? 12. Nu is de rechterrij op.

Uitkomst: **1 3 8 9 10 12 15**, **6 vergelijkingen**.

**b.** (T2) De 15. De rechterrij was op, dus er was niets meer om hem mee te vergelijken. De linkerrij is gesorteerd, dus wat over is, is groter dan alles in de uitkomst.

**c.** (T2)

```python
def samenvoegen(links, rechts):
    uitkomst = []
    i = 0
    j = 0
    while i < len(links) and j < len(rechts):
        if links[i] <= rechts[j]:
            uitkomst.append(links[i])
            i = i + 1
        else:
            uitkomst.append(rechts[j])
            j = j + 1
    while i < len(links):
        uitkomst.append(links[i])
        i = i + 1
    while j < len(rechts):
        uitkomst.append(rechts[j])
        j = j + 1
    return uitkomst
```

Ook goed: `i += 1` in plaats van `i = i + 1`.

**d.** (T2) De eerste lus stopt zodra één rij op is. In de andere rij staan dan nog getallen. Zonder de twee lussen onderaan ontbreken die getallen in de uitkomst: `samenvoegen([1, 4, 6], [2, 3, 9])` geeft dan `[1, 2, 3, 4, 6]`, de 9 is weg. Van de twee lussen onderaan doet er altijd hoogstens één iets.

## Opdracht 3

**a.** (T1)

| ronde | `i` | `j` | vergelijking | gaat erachter |
| --- | --- | --- | --- | --- |
| 1 | 0 | 0 | 2 of 1? | 1 (rechts) |
| 2 | 0 | 1 | 2 of 3? | 2 (links) |
| 3 | 1 | 1 | 6 of 3? | 3 (rechts) |
| 4 | 1 | 2 | 6 of 9? | 6 (links) |

Na ronde 4 is `links` op. De tweede lus onderaan doet niets, de derde zet de 9 erachter. De functie geeft `[1, 2, 3, 6, 9]` terug, na vier vergelijkingen.

Veelgemaakte fouten: `i` en `j` na de ronde invullen in plaats van aan het begin; de 9 vergeten omdat die zonder vergelijken erachter gaat.

**b.** (T1) De uitvoer is `[1, 2, 3, 6, 9]`, hetzelfde als bij a.

**c.** (T1) De eerste twee zijn gewone gevallen (de tweede met rijen van ongelijke lengte). De derde is een randgeval: één rij is leeg.

**d.** (T1) Met de functie uit 2c: `Alle tests geslaagd`.

**e.** (I) Het programma stopt al bij de eerste test, met een `AssertionError` op die regel: de uitkomst is `[1, 2, 3, 4, 6]` in plaats van `[1, 2, 3, 4, 6, 9]`. Ook de derde test zou falen (uitkomst `[]`), maar die wordt niet meer bereikt.

**f.** (T2) Bijvoorbeeld:

```python
assert samenvoegen([7], []) == [7]
assert samenvoegen([2, 2], [2]) == [2, 2, 2]
```

Beide slagen.

## Opdracht 4

**a.** (T2)

```python
def samenvoeg_sorteer(lijst):
    if len(lijst) <= 1:
        return lijst
    midden = len(lijst) // 2
    links = samenvoeg_sorteer(lijst[:midden])
    rechts = samenvoeg_sorteer(lijst[midden:])
    return samenvoegen(links, rechts)
```

**b.** (T2) Basisgeval: `if len(lijst) <= 1: return lijst` (een rijtje van hoogstens één is gesorteerd). Recursieve stap: de twee aanroepen op de helften; die zijn korter, dus ze komen dichter bij het basisgeval. `len(lijst) == 1` is bijna goed, maar gaat mis bij een lege lijst: dan roept de functie zichzelf steeds opnieuw aan met een lege lijst, tot de `RecursionError`.

**c.** (T2)

| volgorde | aanroep | geeft terug |
| --- | --- | --- |
| 1 | `samenvoeg_sorteer([5, 1, 7, 3])` | `[1, 3, 5, 7]` (als laatste klaar) |
| 2 | `samenvoeg_sorteer([5, 1])` | `[1, 5]` |
| 3 | `samenvoeg_sorteer([5])` | `[5]` |
| 4 | `samenvoeg_sorteer([1])` | `[1]` |
| 5 | `samenvoeg_sorteer([7, 3])` | `[3, 7]` |
| 6 | `samenvoeg_sorteer([7])` | `[7]` |
| 7 | `samenvoeg_sorteer([3])` | `[3]` |

**d.** (T2) Stapel als `samenvoeg_sorteer([5])` bezig is, van onder naar boven: het kader van `[5, 1, 7, 3]` (bladwijzer op de regel `links = ...`), het kader van `[5, 1]` (bladwijzer op `links = ...`), het kader van `[5]` bovenaan.

**e.** (T2) Bij 8 getallen: 1 + 2 + 4 + 8 = **15** aanroepen. Bij `[4, 1, 3]`: **5** aanroepen (`[4, 1, 3]`, `[4]`, `[1, 3]`, `[1]`, `[3]`), en de uitkomst is `[1, 3, 4]`. De helften zijn hier ongelijk (1 en 2); dat maakt niets uit.

**f.** (T2) Eén mogelijke oplossing:

```python
import random

getallen = []
for k in range(1000):
    getallen.append(random.randint(1, 10000))
gesorteerd = samenvoeg_sorteer(getallen)

goed = True
for k in range(len(gesorteerd) - 1):
    if gesorteerd[k] > gesorteerd[k + 1]:
        goed = False
print(len(gesorteerd), goed)
```

Uitvoer: `1000 True`.

## Opdracht 5

**a.** (T2) 8 samenvoegingen tot paren, 4 tot vieren, 2 tot achten, 1 tot zestien.

**b.** (T2) Hoogstens 1, 3, 7 en 15.

**c.** (I) 8 × 1 + 4 × 3 + 2 × 7 + 1 × 15 = **49**, tegen 120 bij selection sort. Bij 8 getallen was het 17 tegen 28. De rij is twee keer zo lang: selection sort doet ruim vier keer zoveel werk, merge sort bijna drie keer. Hoe dat verder gaat bij grotere rijen, is de vraag van B1.7.

Nagerekend: van 20 000 willekeurige rijen van 16 getallen had geen enkele meer dan 49 vergelijkingen nodig.

**d.** (I) 12 kan, bijvoorbeeld met 1 2 3 4 5 6 7 8: 4 × 1 voor de paren, 2 × 2 voor de vieren en 4 voor de laatste. 11 kan niet: elke samenvoeging kost minstens zoveel vergelijkingen als het kortste rijtje lang is.

## Exit-ticket

1. (T1) Doel 1. 1 2 3 6 8 9, met **5** vergelijkingen (1 of 2, 6 of 2, 6 of 3, 6 of 9, 8 of 9; dan 9 erachter). Veelgemaakte antwoorden: 6 (de laatste kaart als vergelijking geteld) en 9 (alles met alles vergeleken, 3 × 3).
2. (T1) Doel 2. Splitsen: 7 3 \| 5 1, dan 7 \| 3 \| 5 \| 1. Samenvoegen: 3 7 \| 1 5, dan 1 3 5 7. Veelgemaakte antwoorden: 3 1 \| 7 5 en 1 3 \| 5 7 (gesplitst op waarde) en 3 7 5 1 (de paren achter elkaar geplakt).
3. (T2) Doel 3. `[1, 2, 3, 4]`. De eerste lus draait **drie** keer (1 of 2, 4 of 2, 4 of 3). Daarna is rechts op en zet de lus onderaan de 4 erachter. Veelgemaakte antwoorden: `[1, 4, 2, 3]` (de rijen achter elkaar geplakt) en vier keer (de laatste kaart als ronde geteld).
