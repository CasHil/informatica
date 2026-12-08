# Werkblad I2.3: Een netwerk van binnen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een **neuron** rekent zo: `som = w1 · x1 + w2 · x2 + b`. Is de som **groter dan 0**, dan is de uitvoer 1. Anders is de uitvoer 0.

## Opdracht 1: knopstanden zoeken

Kies voor w1, w2 en b een geheel getal van −3 tot en met 3. Reken per rij de som uit en kijk of de uitvoer klopt.

**a.** Doel **EN**: de uitvoer is alleen 1 als x1 en x2 allebei 1 zijn.

w1 = ........  w2 = ........  b = ........

| x1 | x2 | som | uitvoer | moet zijn |
| --- | --- | --- | --- | --- |
| 0 | 0 | | | 0 |
| 0 | 1 | | | 0 |
| 1 | 0 | | | 0 |
| 1 | 1 | | | 1 |

**b.** Doel **OF**: de uitvoer is 1 als minstens één van de twee 1 is. Maak zelf de tabel in je schrift.

w1 = ........  w2 = ........  b = ........

**c.** Doel **XOR**: de uitvoer is 1 als precies één van de twee 1 is (0, 1, 1, 0). Probeer drie standen.

| w1 | w2 | b | hoeveel van de 4 rijen kloppen? |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

## Opdracht 2: twee neuronen (havo en vwo)

Neuron **P** heeft w1 = 2, w2 = 3 en b = −1. Neuron **Q** heeft w1 = −2, w2 = 1 en b = 0.

| x1 | x2 | som P | uitvoer P | som Q | uitvoer Q |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | | | | |
| 0 | 1 | | | | |
| 1 | 0 | | | | |
| 1 | 1 | | | | |

**a.** Welke logische functie (EN, OF, XOR) is neuron P?

**b.** Beschrijf in een zin wanneer neuron Q 1 geeft.

## Opdracht 3: een netwerk (samen)

Dit netwerk heeft twee neuronen in de verborgen laag en één uitvoerneuron.

- h1: w1 = 1, w2 = 1, b = −1
- h2: w1 = −1, w2 = −1, b = 1
- uit: krijgt h1 en h2 als invoer, met w1 = 1, w2 = 1 en b = 0

De rij (0, 0) doen we samen.

| x1 | x2 | som h1 | h1 | som h2 | h2 | som uit | uit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | −1 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | | | | | | |
| 1 | 0 | | | | | | |
| 1 | 1 | | | | | | |

**a.** Wanneer geeft dit netwerk 1? Zeg het in een zin.

**b.** Hoeveel knoppen (gewichten en biassen samen) heeft dit netwerk?

## Opdracht 4: knoppen tellen

Elk neuron heeft evenveel gewichten als invoeren, plus één bias.

**a.** Een netwerk heeft 2 invoeren, 2 neuronen in de verborgen laag en 1 uitvoerneuron. Hoeveel knoppen?

**b.** Nu 3 neuronen in de verborgen laag, nog steeds 2 invoeren en 1 uitvoerneuron. Hoeveel knoppen? Als elke knop 7 waarden kan hebben: hoeveel knopstanden zijn er? Schrijf het als macht.

**c.** (Vwo) Een foto van 28 bij 28 pixels geeft 784 invoeren. Het netwerk heeft 16 neuronen in de verborgen laag en 10 uitvoerneuronen. Hoeveel knoppen? Alle 16 neuronen krijgen alle 784 invoeren; alle 10 uitvoerneuronen krijgen alle 16 uitvoeren van de verborgen laag.

## Opdracht 5: zelf een netwerk afstellen (vwo in de les, havo extra)

Het XOR-netwerk uit de les heeft h1 = OF (w1 = 1, w2 = 1, b = 0) en h2 = EN (w1 = 1, w2 = 1, b = −1). Het laatste neuron heeft w1 = 1, w2 = −1 en b = 0.

**a.** Verander alleen de drie knoppen van het laatste neuron zo dat het netwerk de uitvoer 1, 0, 0, 1 geeft voor de invoeren (0,0), (0,1), (1,0), (1,1). Laat zien dat het klopt met een tabel.

**b.** Er zijn meer goede standen dan je eerste. Vind er een tweede, met een andere w1.

## Opdracht 6: Python (huiswerk, computer nodig)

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

**a.** (traceren) Schrijf eerst op wat het programma volgens jou print. Voer het dan uit.

**b.** (schrijven) Verander het laatste neuron zoals in opdracht 5a en voer het opnieuw uit. Klopt de uitvoer 1, 0, 0, 1?

**c.** (schrijven) Dit programma telt hoeveel standen van w1, w2 en b (van −3 tot en met 3) een doel halen. Voer het uit voor EN, OF en XOR door de tabel te veranderen.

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

Elke rij van `tabel` is `[x1, x2, gewenste uitvoer]`.

**d.** (uitleggen) Leg uit waarom de uitkomst voor XOR 0 is, ook al probeert de computer alle 343 standen.
