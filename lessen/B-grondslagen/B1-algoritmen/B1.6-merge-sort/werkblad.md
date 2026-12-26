# Werkblad B1.6: Merge sort: een snelle manier om te sorteren

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leert een snelle manier om een lange rij getallen op volgorde te zetten.

> **Zo voeg je samen.** Je hebt twee gesorteerde rijen. Vergelijk steeds de eerste twee getallen die nog niet gebruikt zijn. De kleinste gaat achter in de uitkomst. Is één rij op, dan gaat de rest van de andere rij er zonder vergelijken achter. In de code houden `i` en `j` bij waar je in elke rij bent. Zo'n getal heet een wijzer.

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

............................................................................

............................................................................

Uitkomst: ...................................   Aantal vergelijkingen: ........

**b.** (havo) Schrijf op wat er bij a zonder vergelijken achter de uitkomst kwam. Leg uit waarom dat kan.

............................................................................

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

**d.** Leg uit wat er misgaat zonder de twee lussen onderaan.

............................................................................

## Opdracht 3: samenvoegen testen

**a.** Loop `samenvoegen([2, 6], [1, 3, 9])` na met de functie uit opdracht 2c. Vul de tabel in. Elke rij is één ronde van de eerste lus. Schrijf bij "vergelijking" de twee getallen die je vergelijkt, bijvoorbeeld "2 of 1?".

| ronde | `i` | `j` | vergelijking | gaat erachter |
| --- | --- | --- | --- | --- |
| 1 | 0 | 0 | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |

Wat geeft de functie terug? ........................

**b.** Typ je functie uit opdracht 2c over op de computer en print `samenvoegen([2, 6], [1, 3, 9])`. Klopt de uitvoer met je antwoord bij a?

**c.** Zet deze tests onder je functie. Schrijf op dit blad naast elke `assert`: gewoon geval of randgeval.

```python
assert samenvoegen([1, 4, 6], [2, 3, 9]) == [1, 2, 3, 4, 6, 9]
assert samenvoegen([3, 8, 10, 15], [1, 9, 12]) == [1, 3, 8, 9, 10, 12, 15]
assert samenvoegen([], [2, 5]) == [2, 5]
print("Alle tests geslaagd")
```

**d.** Voer het programma uit. Krijg je een `AssertionError`, zoek dan de fout in je functie.

**e.** Haal de twee lussen onderaan weg en voer de tests opnieuw uit. Schrijf op bij welke test het programma stopt. Klopt dat met 2d?

............................................................................

**f.** Schrijf zelf nog twee tests: één waarin `rechts` leeg is, en één met getallen die in allebei de rijen voorkomen (bijvoorbeeld `[2, 2]` en `[2]`).

## Opdracht 4: merge sort met recursie (vwo)

Met recursie laat je de computer ook het splitsen doen. `lijst[:midden]` is een nieuwe lijst met de elementen vóór index `midden`, en `lijst[midden:]` een lijst met de elementen vanaf index `midden`.

Wil je het moeilijker? Dek de code hieronder af en schrijf `samenvoeg_sorteer` eerst zelf.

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

**b.** Schrijf op welke regel het basisgeval is en welke regels de recursieve stap zijn.

............................................................................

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

**d.** Teken hieronder de stapel kaders op het moment dat `samenvoeg_sorteer([5])` bezig is.

&nbsp;

&nbsp;

**e.** Hoeveel keer wordt `samenvoeg_sorteer` aangeroepen bij een lijst van 8 getallen? En bij `[4, 1, 3]`? Schrijf ook op wat die laatste aanroep teruggeeft.

............................................................................

**f.** (extra) Test je functie met 1000 willekeurige getallen. Zet bovenaan `import random`. Maak de lijst met een lus en `random.randint(1, 10000)`. Controleer daarna met een tweede lus dat elk getal kleiner dan of gelijk aan het volgende is.

## Opdracht 5: merge sort op 16 getallen (extra)

Merge sort sorteert 16 getallen.

**a.** Hoeveel samenvoegingen zijn er in de laag van paren, van vieren, van achten en van zestien?

**b.** Hoeveel vergelijkingen kost een samenvoeging in elke laag hoogstens? Dat is één minder dan het aantal getallen in de uitkomst.

**c.** Hoeveel vergelijkingen doet merge sort dus hoogstens bij 16 getallen? Selection sort doet er 15 + 14 + … + 1 = 120. Wat valt je op als je dat vergelijkt met 17 tegen 28 bij 8 getallen?

............................................................................

**d.** Bestaat er een volgorde van 1 tot en met 8 waarbij merge sort maar 12 vergelijkingen doet? En 11? Leg uit.

............................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Splits eerst de rij. Kijk nog niet welk getal groot of klein is.
- **Opdracht 1, hint 2.** Het eerste paar is 14 en 3. Welke van die twee komt vooraan?
- **Opdracht 2, hint 1.** Kijk steeds alleen naar het eerste getal van elke rij dat je nog niet gebruikte.
- **Opdracht 2, hint 2.** Bij c: de eerste lus gaat alleen door als er in allebei de rijen nog iets over is.
- **Opdracht 3, hint 1.** `i` en `j` zijn de waarden aan het begin van de ronde. Welke twee getallen horen daarbij?
- **Opdracht 3, hint 2.** In ronde 1 vergelijk je 2 en 1. De 1 komt van rechts, dus welke wijzer wordt 1 hoger?
- **Opdracht 4, hint 1.** Wanneer hoef je niets meer te sorteren?
- **Opdracht 4, hint 2.** `links` is het gesorteerde eerste deel. Welke functie sorteert een lijst?
- **Opdracht 4, hint 3.** Bij c: eerst wordt de hele linkerhelft afgemaakt, daarna pas de rechterhelft.
- **Opdracht 5, hint 1.** Bij 16 getallen maak je eerst paren. Hoeveel paren zijn dat?
- **Opdracht 5, hint 2.** Bij d: hoeveel vergelijkingen kost een samenvoeging minstens?
