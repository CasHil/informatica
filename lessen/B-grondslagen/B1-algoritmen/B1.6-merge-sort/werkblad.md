# Werkblad B1.6: Verdeel en heers: merge sort

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

**Samenvoegen:** je hebt twee gesorteerde rijen. Vergelijk steeds de eerste twee getallen die nog niet gebruikt zijn. De kleinste gaat achter in de uitkomst. Is één rij op, dan gaat de rest van de andere rij er zonder vergelijken achter.

**Merge sort (sorteren door samenvoegen):** splits de rij steeds in twee helften tot je losse getallen hebt. Een rijtje van één is altijd gesorteerd. Voeg daarna steeds twee rijtjes samen tot je weer één rij hebt. Bij het splitsen kijk je niet naar de getallen: je knipt in het midden.

## Opdracht 1: samen merge sort

Sorteer **14 3 9 21 7 18 2 11** met merge sort. Vul de ruit in. Schrijf bij elke samenvoeging hoeveel vergelijkingen het kostte.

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

## Opdracht 2: samenvoegen

**a.** (havo) Voeg **3 8 10 15** en **1 9 12** samen. Schrijf elke vergelijking op, bijvoorbeeld "3 of 1? 1".

Uitkomst: ...................................   Aantal vergelijkingen: ........

Welke getallen gingen er zonder vergelijken achter? Waarom?

**b.** (havo en vwo; uitleggen, schrijven) Hieronder staat de hele functie `samenvoegen`. Op vijf plekken staat `________`. Vul ze in.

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

Waarom zijn de twee lussen onderaan nodig? Wat gaat er mis zonder?

## Opdracht 3: samenvoegen testen (huiswerk, havo en vwo)

(schrijven) Typ je functie uit opdracht 2b over. Zet er deze tests onder, zoals in D2.3:

```python
assert samenvoegen([1, 4, 6], [2, 3, 9]) == [1, 2, 3, 4, 6, 9]
assert samenvoegen([3, 8, 10, 15], [1, 9, 12]) == [1, 3, 8, 9, 10, 12, 15]
assert samenvoegen([], [2, 5]) == [2, 5]
print("Alle tests geslaagd")
```

**a.** (uitleggen) Welke van de drie tests is een gewoon geval en welke een randgeval?

**b.** (traceren) Voer het programma uit. Krijg je een `AssertionError`? Zoek dan de fout in je functie.

**c.** (schrijven) Schrijf zelf nog twee tests: één waarin `rechts` leeg is, en één met getallen die in allebei de rijen voorkomen (bijvoorbeeld `[2, 2]` en `[2]`).

**d.** (uitleggen) Haal de twee lussen onderaan even weg en voer de tests opnieuw uit. Bij welke test stopt het programma? Klopt dat met je antwoord bij 2b?

## Opdracht 4: merge sort met recursie (vwo)

Met recursie (D1.28) kun je het splitsen ook door de computer laten doen. `lijst[:midden]` is een nieuwe lijst met de elementen vóór index `midden`, en `lijst[midden:]` met de elementen vanaf index `midden`. Het werkt zoals `woord[0:3]` bij tekst (D1.15): de stop doet niet mee.

```python
def samenvoeg_sorteer(lijst):
    if ________:
        return lijst
    midden = len(lijst) // 2
    links = ________
    rechts = ________
    return samenvoegen(links, rechts)
```

**a.** (schrijven) Vul de drie gaten in. Welke regel is het basisgeval, en welke regels zijn de recursieve stap?

**b.** (traceren; huiswerk) Speel `samenvoeg_sorteer([5, 1, 7, 3])` na. Schrijf alle aanroepen op in de volgorde waarin ze beginnen, en wat elke aanroep teruggeeft. Teken de stapel kaders op het moment dat `samenvoeg_sorteer([5])` bezig is.

**c.** (traceren; huiswerk) Hoeveel keer wordt `samenvoeg_sorteer` aangeroepen bij een lijst van 8 getallen? En bij 3 getallen, zoals `[4, 1, 3]`? Wat geeft die laatste aanroep terug?

**d.** (schrijven; huiswerk) Test je functie met 1000 willekeurige getallen. Maak de lijst met een lus en `random.randint(1, 10000)`. Controleer daarna met een tweede lus dat elk getal kleiner dan of gelijk aan het volgende is.

## Opdracht 5: extra

Merge sort sorteert 16 getallen.

**a.** Hoeveel samenvoegingen zijn er in de laag van paren, van vieren, van achten en van zestien?

**b.** Hoeveel vergelijkingen kost elke samenvoeging hoogstens? Tip: hoogstens één minder dan het aantal getallen in de uitkomst.

**c.** Hoeveel vergelijkingen doet merge sort dus hoogstens bij 16 getallen? Selection sort doet er 15 + 14 + … + 1 = 120. Wat valt je op als je dit vergelijkt met 17 tegen 28 bij 8 getallen?
