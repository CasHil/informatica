# Werkblad I2.3: Hoe een neuraal netwerk werkt

Naam: ............................................  Klas: ..............

**Dit leer je.** Je rekent zelf met een klein netwerk dat aan of uit kiest.

> **Zo rekent een neuron.** som = w1 · x1 + w2 · x2 + b. Is de som **groter dan 0**, dan is de uitvoer 1. Anders is de uitvoer 0.

## Opdracht 1: knopstanden zoeken

De getallen w1, w2 en b zijn de knoppen; een knopstand is een keuze voor alle drie. Kies voor elke knop een geheel getal van −3 tot en met 3. Reken per rij de som uit en kijk of de uitvoer klopt.

**a.** Zoek een stand voor **EN**: de uitvoer is alleen 1 als x1 en x2 allebei 1 zijn.

w1 = ........  w2 = ........  b = ........

| x1 | x2 | som | uitvoer | moet zijn |
| --- | --- | --- | --- | --- |
| 0 | 0 | | | 0 |
| 0 | 1 | | | 0 |
| 1 | 0 | | | 0 |
| 1 | 1 | | | 1 |

**b.** Zoek een stand voor **OF**: de uitvoer is 1 als minstens één van de twee 1 is.

w1 = ........  w2 = ........  b = ........

| x1 | x2 | som | uitvoer | moet zijn |
| --- | --- | --- | --- | --- |
| 0 | 0 | | | 0 |
| 0 | 1 | | | 1 |
| 1 | 0 | | | 1 |
| 1 | 1 | | | 1 |

**c.** Zoek een stand voor **XOR**: de uitvoer is 1 als precies één van de twee 1 is. Probeer drie standen en schrijf op hoeveel rijen kloppen.

| w1 | w2 | b | aantal rijen dat klopt (van de 4) |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

## Opdracht 2: twee neuronen

Neuron **P** heeft w1 = 2, w2 = 3 en b = −1. Neuron **Q** heeft w1 = −2, w2 = 1 en b = 0.

**a.** Vul de tabel in.

| x1 | x2 | som P | uitvoer P | som Q | uitvoer Q |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | | | | |
| 0 | 1 | | | | |
| 1 | 0 | | | | |
| 1 | 1 | | | | |

**b.** Welke functie rekent neuron P: EN, OF of XOR?

**c.** Wanneer geeft neuron Q een 1? Schrijf het op in één zin.

## Opdracht 3: een netwerk met twee lagen

Dit netwerk heeft twee neuronen in de verborgen laag (de laag tussen invoer en uitvoer), h1 en h2, en één uitvoerneuron.

- h1: w1 = 1, w2 = 1, b = −1
- h2: w1 = −1, w2 = −1, b = 1
- uit: krijgt h1 en h2 als invoer, met w1 = 1, w2 = 1 en b = 0

**a.** Vul de tabel in. De eerste rij staat er al.

| x1 | x2 | som h1 | h1 | som h2 | h2 | som uit | uit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | −1 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | | | | | | |
| 1 | 0 | | | | | | |
| 1 | 1 | | | | | | |

**b.** Wanneer geeft dit netwerk een 1? Schrijf het op in één zin.

**c.** Hoeveel knoppen heeft dit netwerk? Knoppen zijn de gewichten en de biassen samen.

## Opdracht 4: knoppen tellen

Elk neuron heeft evenveel gewichten als invoeren, plus één bias.

**a.** Een netwerk heeft 2 invoeren, 2 neuronen in de verborgen laag en 1 uitvoerneuron. Hoeveel knoppen heeft het?

**b.** Nu heeft de verborgen laag 3 neuronen. Er zijn nog steeds 2 invoeren en 1 uitvoerneuron. Hoeveel knoppen heeft het netwerk?

**c.** Elke knop van het netwerk bij **b** kan 7 waarden hebben. Hoeveel knopstanden zijn er? Schrijf het op als macht.

**d.** (vwo) Een foto van 28 bij 28 pixels geeft 784 invoeren. Het netwerk heeft 16 neuronen in de verborgen laag en 10 uitvoerneuronen. Elk neuron in de verborgen laag krijgt alle 784 invoeren. Elk uitvoerneuron krijgt de 16 uitvoeren van de verborgen laag. Hoeveel knoppen heeft het netwerk?

## Opdracht 5: zelf de knoppen van een netwerk zetten (vwo)

Het XOR-netwerk uit de les heeft twee neuronen in de verborgen laag:

- h1 rekent OF: w1 = 1, w2 = 1, b = 0
- h2 rekent EN: w1 = 1, w2 = 1, b = −1

Het uitvoerneuron krijgt h1 en h2 als invoer, met w1 = 1, w2 = −1 en b = 0.

**a.** Verander alleen de drie knoppen van het uitvoerneuron, zodat het netwerk 1, 0, 0, 1 geeft. Laat met de tabel zien dat het klopt.

w1 = ........  w2 = ........  b = ........

| x1 | x2 | h1 | h2 | som uit | uit | moet zijn |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | | | | | 1 |
| 0 | 1 | | | | | 0 |
| 1 | 0 | | | | | 0 |
| 1 | 1 | | | | | 1 |

**b.** Zoek een tweede stand die ook werkt, met een andere w1. Schrijf w1, w2 en b op.

## Opdracht 6: het netwerk in Python (extra)

```python
def neuron(x1, x2, w1, w2, b):
    som = w1 * x1 + w2 * x2 + b
    if som > 0:
        return 1
    return 0

def netwerk(x1, x2):
    h1 = neuron(x1, x2, 1, 1, 0)
    h2 = neuron(x1, x2, 1, 1, -1)
    return neuron(h1, h2, 1, -1, 0)

for x1 in [0, 1]:
    for x2 in [0, 1]:
        print(x1, x2, netwerk(x1, x2))
```

**a.** Wat print het programma? Schrijf eerst je voorspelling op en controleer die daarna.

**b.** Verander het uitvoerneuron zoals in opdracht 5a. Print het programma nu 1, 0, 0, 1?

**c.** Dit programma telt hoeveel standen van w1, w2 en b (van −3 tot en met 3) EN halen. Elke rij van `tabel` is `[x1, x2, gewenste uitvoer]`. Zet het onder je programma en voer het uit. Verander daarna de tabel voor OF en voor XOR.

```python
tabel = [[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]]   # EN

def klopt(w1, w2, b, tabel):
    for rij in tabel:
        if neuron(rij[0], rij[1], w1, w2, b) != rij[2]:
            return False
    return True

aantal = 0
for w1 in range(-3, 4):
    for w2 in range(-3, 4):
        for b in range(-3, 4):
            if klopt(w1, w2, b, tabel):
                aantal = aantal + 1
print(aantal)
```

| doel | EN | OF | XOR |
| --- | --- | --- | --- |
| aantal standen | | | |

**d.** De computer probeert alle 343 standen. Leg uit waarom hij er voor XOR geen enkele vindt.

**e.** Bestaat er naast XOR nog een doel dat één neuron niet kan? Zoek met je programma en schrijf de tabel op.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Begin met w1 = 1 en w2 = 1. Verander daarna alleen b.
- **Opdracht 1, hint 2.** Bij EN: rij (1, 1) heeft som w1 + w2 + b. Die moet boven 0.
- **Opdracht 2, hint 1.** Vul x1 en x2 in de som in. Let op de min bij Q.
- **Opdracht 2, hint 2.** Rij (0, 1) van P: 2 · 0 + 3 · 1 − 1. Is dat groter dan 0?
- **Opdracht 3, hint 1.** Reken eerst h1 en h2 uit. Die twee zijn de invoer van `uit`.
- **Opdracht 3, hint 2.** Rij (0, 1): som h1 is 1 · 0 + 1 · 1 − 1.
- **Opdracht 4, hint 1.** Tel per neuron de gewichten en tel er één bias bij.
- **Opdracht 4, hint 2.** Bij c: bij 3 knoppen waren het 7 ** 3 standen.
- **Opdracht 5, hint 1.** Schrijf eerst per rij h1 en h2 op. Welke paren moeten 1 geven?
- **Opdracht 5, hint 2.** Bij (0, 0) zijn h1 en h2 allebei 0. Wat moet b dan zijn?
- **Opdracht 6, hint 1.** Bij d: denk aan het vierkant. Wat kan één lijn niet?
- **Opdracht 6, hint 2.** Bij e: draai in de XOR-tabel alle uitvoeren om.
