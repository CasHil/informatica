# Antwoorden B1.3: Binair zoeken: snel zoeken in een gesorteerde lijst

De lijst bij opdracht 1 en 2:

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **getal** | 2 | 5 | 8 | 12 | 16 | 23 | 38 | 45 | 46 | 56 | 72 | 81 | 90 | 95 | 99 |

## Opdracht 1

(T1)

| ronde | laag | hoog | midden | getal op midden | besluit |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 14 | 7 | 45 | te groot, dus `hoog` = 6 |
| 2 | 0 | 6 | 3 | 12 | te klein, dus `laag` = 4 |
| 3 | 4 | 6 | 5 | 23 | gevonden op index 5 |

**3** vergelijkingen. Ronde 4 blijft leeg.

Veelgemaakte fout: 4 vergelijkingen, omdat de leerling na de vondst doorgaat.

## Opdracht 2

**a.** (T1)

| ronde | laag | hoog | midden | getal op midden | besluit |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 14 | 7 | 45 | te klein, dus `laag` = 8 |
| 2 | 8 | 14 | 11 | 81 | te groot, dus `hoog` = 10 |
| 3 | 8 | 10 | 9 | 56 | te klein, dus `laag` = 10 |
| 4 | 10 | 10 | 10 | 72 | te groot, dus `hoog` = 9 |

Ronde 5 blijft leeg.

**b.** (T1) `laag` = 10 en `hoog` = 9.

**c.** (T1) `laag` is groter dan `hoog`: er is geen index meer over waar 60 kan staan. In de code is `laag <= hoog` dan niet meer waar, de lus stopt en de functie geeft -1 terug.

## Opdracht 3

**a.** (T1)

| aantal getallen | lineair zoeken | binair zoeken | halveren |
| --- | --- | --- | --- |
| 8 | 8 | 4 | 8, 4, 2, 1 |
| 32 | 32 | 6 | 32, 16, 8, 4, 2, 1 |
| 500 | 500 | 9 | 500, 250, 125, 62, 31, 15, 7, 3, 1 |
| 1 000 000 | 1 000 000 | 20 | twintig getallen |

Veelgemaakte fout: de laatste stap niet meetellen (3, 5, 8 en 19). Ook het laatste getal dat over is, moet je bekijken.

**b.** (T2) Lineair zoeken: 1 000 000 erbij. Binair zoeken: 1 erbij, dus 21.

## Opdracht 4

**a.** (T1) `5`, `-1` en `14`.

**b.** (T2)

| ronde | laag | hoog | midden | getal op midden |
| --- | --- | --- | --- | --- |
| 1 | 0 | 14 | 7 | 45 |
| 2 | 7 | 14 | 10 | 72 |
| 3 | 10 | 14 | 12 | 90 |
| 4 | 12 | 14 | 13 | 95 |
| 5 | 13 | 14 | 13 | 95 |

**c.** (T2) Vanaf ronde 5 verandert er niets meer: (13 + 14) // 2 = 13, en `laag` wordt weer 13. De lus stopt nooit. Bij 23 gaat het goed, omdat 23 gevonden wordt voordat `laag` en `hoog` naast elkaar staan. Eén voorbeeld dat goed gaat, bewijst dus niet dat de code klopt.

## Opdracht 5

(T2) Eén mogelijke oplossing:

```python
def binair_zoeken(lijst, doel):
    laag = 0
    hoog = len(lijst) - 1
    vergelijkingen = 0
    while laag <= hoog:
        midden = (laag + hoog) // 2
        vergelijkingen += 1
        if lijst[midden] == doel:
            return midden, vergelijkingen
        elif lijst[midden] < doel:
            laag = midden + 1
        else:
            hoog = midden - 1
    return -1, vergelijkingen
```

Uitvoer: `(999999, 20)` en `(-1, 20)`. Allebei het ergste geval: 20 vergelijkingen, zoals in opdracht 3.

Let op: wie bij "niet gevonden" alleen `return -1` laat staan, krijgt `-1` in plaats van `(-1, 20)`. Dat is ook goed, als de leerling het verschil kan uitleggen.

## Opdracht 6

**a.** (T2)

| n | log₂ n | ⌊log₂ n⌋ + 1 | geteld in opdracht 3 |
| --- | --- | --- | --- |
| 8 | 3 | 4 | 4 |
| 15 | ongeveer 3,9 | 4 | 4 (voorbeeld) |
| 500 | ongeveer 8,97 | 9 | 9 |

**b.** (I) `laag = midden + 1` gebeurt alleen als het getal op `midden` kleiner is dan het doel. De lijst is gesorteerd, dus alle getallen op index `midden` en lager zijn ook kleiner dan het doel. Daar kan het doel niet staan. Als het in de lijst staat, staat het dus op een index van `midden + 1` tot en met `hoog`.

**c.** (I) Dan is er geen index meer van `laag` tot en met `hoog`. Het doel staat dus niet in de lijst, en -1 teruggeven is juist.

## Opdracht 7

**a.** (T2) Eén mogelijke oplossing:

```python
laag = 1
hoog = 1000
gokken = 0
while laag <= hoog:
    gok = (laag + hoog) // 2
    gokken += 1
    antwoord = input(f"Is het {gok}? (h/l/g) ")
    if antwoord == "g":
        print(f"Geraden in {gokken} keer.")
        break
    elif antwoord == "h":
        laag = gok + 1
    else:
        hoog = gok - 1
else:
    print("Dat kan niet kloppen. Heb je steeds eerlijk geantwoord?")
```

**b.** (I) Tien gokken zijn altijd genoeg: 1000, 500, 250, 125, 62, 31, 15, 7, 3, 1 zijn tien stappen. Anders gezegd: 2¹⁰ = 1024 is meer dan 1000.

**c.** (I) **489** getallen. Met gok 1 vind je 1 getal, met gok 2 nog 2, dan 4, 8 en zo verder. Na 9 gokken heb je er 1 + 2 + 4 + … + 256 = 511 gehad. De andere 1000 − 511 = 489 getallen kosten 10 gokken.

## Exit-ticket

1. (R) In een gesorteerde lijst weet je na één vergelijking welke helft afvalt: alles links is kleiner, alles rechts is groter. Zonder volgorde weet je dat niet.
2. (T1) 7 (100, 50, 25, 12, 6, 3, 1). Veelgemaakte antwoorden: 6 (de laatste vergelijking niet meegeteld), 50 (één keer halveren) en 100 (lineair gedacht).
3. Eigen antwoord, zonder label. Gebruik de antwoorden voor de start van B1.4.
