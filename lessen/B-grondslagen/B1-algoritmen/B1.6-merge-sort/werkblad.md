# Werkblad B1.6: Merge sort: een snelle manier om te sorteren

Naam: ............................................  Klas: ..............

> **Zo voeg je samen.** Je hebt twee gesorteerde rijen. Vergelijk steeds de eerste twee getallen die nog niet gebruikt zijn. De kleinste gaat achter in de uitkomst. Is één rij op, dan gaat de rest van de andere rij er zonder vergelijken achter.

> **Zo werkt merge sort** (sorteren door samenvoegen). Splits de rij steeds in het midden, tot je losse getallen hebt. Een rijtje van één is altijd gesorteerd. Voeg daarna steeds twee rijtjes samen, tot je weer één rij hebt.

## Opdracht 1: sorteer acht getallen met merge sort

Sorteer **14 3 9 21 7 18 2 11** met merge sort. Vul de tabel in, met bij elke samenvoeging het aantal vergelijkingen.

| stap | rijtjes | vergelijkingen |
| --- | --- | --- |
| begin | 14 3 9 21 7 18 2 11 | |
| splitsen in twee | ............ \| ............ | |
| splitsen in vier | ...... \| ...... \| ...... \| ...... | |
| losse getallen | 14 \| 3 \| 9 \| 21 \| 7 \| 18 \| 2 \| 11 | |
| samenvoegen tot paren | ...... \| ...... \| ...... \| ...... | ... + ... + ... + ... |
| samenvoegen tot vieren | ............ \| ............ | ... + ... |
| samenvoegen tot acht | ........................ | ... |

Totaal aantal vergelijkingen: ........ Selection sort doet er op 8 getallen 28.

## Opdracht 2: twee rijen samenvoegen

**a.** (havo) Voeg **3 8 10 15** en **1 9 12** samen. Schrijf elke vergelijking op, bijvoorbeeld "3 of 1? 1".

Uitkomst: ...................................   Aantal vergelijkingen: ........

**b.** (havo) Welke getallen gingen er bij a zonder vergelijken achter? Leg uit waarom.

**c.** Dit is de functie `samenvoegen`. Vul de vijf gaten `________` in.

```python
def samenvoegen(links, rechts):
    uitkomst = []
    i = 0
    j = 0
    while i < len(links) and ________:
        if links[i] <= rechts[j]:
            uitkomst.append(links[i])
            ________
        else:
            uitkomst.append(rechts[j])
            ________
    while i < len(links):
        uitkomst.append(________)
        i = i + 1
    while ________:
        uitkomst.append(rechts[j])
        j = j + 1
    return uitkomst
```

**d.** Leg uit waarom de twee lussen onderaan nodig zijn. Wat gaat er mis zonder?

## Opdracht 3: samenvoegen testen

**a.** Wat geeft `samenvoegen([2, 6], [1, 3, 9])` terug? Loop de functie uit opdracht 2c na en vul de tabel in. Elke rij is één ronde van de eerste lus. Schrijf bij "vergelijking" de twee getallen die je vergelijkt, bijvoorbeeld "2 of 1?".

| ronde | `i` | `j` | vergelijking | gaat erachter |
| --- | --- | --- | --- | --- |
| 1 | 0 | 0 | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |

Wat geeft de functie terug? ........................

**b.** Typ je functie uit opdracht 2c over op de computer en print `samenvoegen([2, 6], [1, 3, 9])`. Klopt de uitvoer met je antwoord bij a?

**c.** Zet deze tests onder je functie. Welke van de drie zijn gewone gevallen, en welke is een randgeval?

```python
assert samenvoegen([1, 4, 6], [2, 3, 9]) == [1, 2, 3, 4, 6, 9]
assert samenvoegen([3, 8, 10, 15], [1, 9, 12]) == [1, 3, 8, 9, 10, 12, 15]
assert samenvoegen([], [2, 5]) == [2, 5]
print("Alle tests geslaagd")
```

**d.** Voer het programma uit. Krijg je een `AssertionError`, zoek dan de fout in je functie.

**e.** Haal de twee lussen onderaan weg en voer de tests opnieuw uit. Bij welke test stopt het programma? Klopt dat met je antwoord bij 2d?

**f.** Schrijf zelf nog twee tests: één waarin `rechts` leeg is, en één met getallen die in allebei de rijen voorkomen (bijvoorbeeld `[2, 2]` en `[2]`).

## Opdracht 4: merge sort met recursie (vwo)

Met recursie laat je de computer ook het splitsen doen. `lijst[:midden]` is een nieuwe lijst met de elementen vóór index `midden`, en `lijst[midden:]` een lijst met de elementen vanaf index `midden`.

```python
def samenvoeg_sorteer(lijst):
    if ________:
        return lijst
    midden = len(lijst) // 2
    links = ________
    rechts = ________
    return samenvoegen(links, rechts)
```

**a.** Vul de drie gaten in.

**b.** Welke regel is het basisgeval, en welke regels zijn de recursieve stap?

**c.** Speel `samenvoeg_sorteer([5, 1, 7, 3])` na. Vul de tabel in met de aanroepen in de volgorde waarin ze beginnen.

| volgorde | aanroep | geeft terug |
| --- | --- | --- |
| 1 | `samenvoeg_sorteer([5, 1, 7, 3])` | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |
| 6 | | |
| 7 | | |

**d.** Teken de stapel kaders op het moment dat `samenvoeg_sorteer([5])` bezig is.

**e.** Hoeveel keer wordt `samenvoeg_sorteer` aangeroepen bij een lijst van 8 getallen? En bij `[4, 1, 3]`? Wat geeft `samenvoeg_sorteer([4, 1, 3])` terug?

**f.** (extra) Test je functie met 1000 willekeurige getallen. Maak de lijst met een lus en `random.randint(1, 10000)`. Controleer daarna met een tweede lus dat elk getal kleiner dan of gelijk aan het volgende is.

## Opdracht 5: merge sort op 16 getallen (extra)

Merge sort sorteert 16 getallen.

**a.** Hoeveel samenvoegingen zijn er in de laag van paren, van vieren, van achten en van zestien?

**b.** Hoeveel vergelijkingen kost een samenvoeging in elke laag hoogstens? Dat is één minder dan het aantal getallen in de uitkomst.

**c.** Hoeveel vergelijkingen doet merge sort dus hoogstens bij 16 getallen? Selection sort doet er 15 + 14 + … + 1 = 120. Wat valt je op als je dat vergelijkt met 17 tegen 28 bij 8 getallen?
