# Werkblad D1.11: Parameters en return

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Dit heb je nodig:

```python
def dubbel(x):          # x is een parameter: een vakje van de functie
    return x * 2        # return geeft een waarde terug aan de aanroep

print(dubbel(4) + 1)    # 4 is het argument. dubbel(4) wordt 8, dus hier staat print(8 + 1)
```

- Een **parameter** is een vakje van de functie. Het wordt bij elke aanroep gevuld.
- Een **argument** is de waarde die je bij de aanroep tussen de haakjes zet.
- Bij meer parameters telt de volgorde: het eerste argument gaat in de eerste parameter.
- `return` geeft een waarde terug. Die waarde komt op de plek van de aanroep.
- `print` zet iets op het scherm. `return` geeft iets terug aan het programma. Een functie zonder `return` geeft `None` terug: niets.

## Opdracht 1: samen, bouw je eigen machines

**a.** (traceren) Deze doen we samen.

```python
def plus_drie(getal):
    return getal + 3
```

| aanroep | wordt vervangen door |
| --- | --- |
| `plus_drie(4)` | |
| `plus_drie(10)` | |
| `plus_drie(4) * 2` | |

**b.** (schrijven) In tweetallen. Schrijf een functie `kwadraat(x)` die `x` keer `x` teruggeeft.

```python
def ..........................
    ..........................
```

Wat print `print(kwadraat(3) + kwadraat(4))`? ..........

**c.** (schrijven) Alleen. Schrijf een functie `gemiddelde(a, b)` die het gemiddelde van twee getallen teruggeeft.

```python
def ..........................
    ..........................
```

Wat print `print(gemiddelde(6, 9))`? ..........

Stel dat er in je functie `print` staat in plaats van `return`. Wat komt er dan op het scherm? (uitleggen) ..........

## Opdracht 2: print of return? (havo)

Op papier. Schrijf bij elk programma op wat er op het scherm komt. Komt er niets, schrijf dan "niets".

**a.** (traceren)

```python
def dubbel(x):
    return x * 2

dubbel(5)
```

**b.** (traceren)

```python
def dubbel(x):
    print(x * 2)

dubbel(5)
```

**c.** (traceren)

```python
def dubbel(x):
    print(x * 2)

antwoord = dubbel(5)
print(antwoord)
```

**d.** (traceren)

```python
def dubbel(x):
    return x * 2

antwoord = dubbel(5)
print(antwoord + 1)
```

**e.** (uitleggen) Bij programma c verander je de laatste regel in `print(antwoord + 1)`. Wat gebeurt er, en waarom?

## Opdracht 3: de kamer (havo en vwo)

Op de computer.

**a.** (schrijven) Schrijf een functie `oppervlakte(lengte, breedte)` die de oppervlakte van een rechthoek teruggeeft. Test met `print(oppervlakte(3, 5))`. Er moet `15` komen te staan.

**b.** (schrijven) Een huis heeft een kamer van 4 bij 5 meter en een kamer van 3 bij 3 meter. Laat je programma de totale oppervlakte uitrekenen met twee aanroepen in één som:

```python
totaal = .......................... + ..........................
print(totaal)
```

**c.** (schrijven) Schrijf ook een functie `omtrek(lengte, breedte)`. Test met `print(omtrek(4, 5))`. Er moet `18` komen te staan.

**d.** (schrijven en uitleggen, huiswerk) Maak er een programma van dat de lengte en de breedte aan de gebruiker vraagt en de oppervlakte en de omtrek laat zien. Staan de `input()`-regels in de functies of erbuiten? Leg je keuze uit.

## Opdracht 4: een functie die kiest (vwo, voor havo extra)

**a.** (schrijven) Schrijf een functie `oordeel(cijfer)` die de tekst `"voldoende"` teruggeeft als het cijfer 5.5 of hoger is, en anders `"onvoldoende"`. Test met 7.2, 5.4 en 5.5.

**b.** (traceren) Voorspel eerst, test daarna. Wat print dit programma?

```python
def test(x):
    if x > 10:
        return "groot"
    return "klein"

print(test(15))
print(test(3))
```

**c.** (uitleggen) In het programma van b staat geen `else`. Waarom print `test(15)` toch niet ook `klein`? Wat doet `return` dus nog meer dan een waarde teruggeven?

**d.** (traceren) Wat print dit programma? Welke regel wordt nooit uitgevoerd?

```python
def proef(x):
    return x + 1
    print("klaar")

print(proef(1))
```

## Opdracht 5: machines koppelen (vwo, huiswerk)

```python
def dubbel(x):
    return x * 2

def plus_een(x):
    return x + 1
```

**a.** (traceren) Reken uit zoals Python: begin bij de binnenste aanroep en schrijf elke stap op een nieuwe regel.

```text
dubbel(plus_een(3))
```

```text
plus_een(dubbel(3))
```

```text
dubbel(dubbel(dubbel(1)))
```

**b.** (schrijven) Bij wiskunde heb je functies gezien zoals f(x) = 2x + 1. Schrijf een functie `machine(x)` die hetzelfde doet als de tweede machine uit de les (2 wordt 5, 4 wordt 9, 10 wordt 21), en die alleen `dubbel` en `plus_een` gebruikt.

**c.** (uitleggen) Maakt de volgorde waarin je twee machines koppelt uit? Leg uit met je antwoorden bij a.

## Opdracht 6: raad de machine, en een fout (huiswerk)

**a.** (schrijven) Schrijf bij elke tabel een functie die erbij past.

| `m1`: erin | eruit |
| --- | --- |
| 1 | 3 |
| 2 | 6 |
| 5 | 15 |

| `m2`: erin | eruit |
| --- | --- |
| 2 | 4 |
| 3 | 9 |
| 5 | 25 |

| `m3`: erin (twee getallen) | eruit |
| --- | --- |
| 2 en 3 | 7 |
| 1 en 5 | 7 |
| 4 en 0 | 8 |

**b.** (traceren, uitleggen en schrijven) Dit programma moet de prijs met btw uitrekenen. Bij 100 euro moet er `121.0` op het scherm komen.

```python
def btw(prijs):
    print(prijs * 0.21)

totaal = 100 + btw(100)
print(totaal)
```

1. Wat komt er op het scherm als je het programma start?
2. Wat zit er op de plek van `btw(100)` als de functie klaar is?
3. Verbeter het programma. Je verandert één woord.

## Opdracht 7: extra, hoger of lager

In D1.9 maakte je het spel "raad het getal". Schrijf een functie `vergelijk(gok, geheim)` die een van de drie teksten `"hoger"`, `"lager"` of `"goed"` teruggeeft.

**a.** (schrijven) Test de functie los: `print(vergelijk(50, 73))` moet `hoger` laten zien.

**b.** (schrijven) Gebruik de functie in je spel. De lus stopt als de functie `"goed"` teruggeeft.

**c.** (uitleggen) De functie print zelf niets. Waarom is dat handig als je het spel later in een andere taal wilt laten praten?
