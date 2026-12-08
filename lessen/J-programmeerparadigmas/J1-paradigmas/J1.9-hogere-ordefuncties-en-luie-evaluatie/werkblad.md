# Werkblad J1.9: Lui rekenen en functies die functies maken

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

In het bestand `lui.py` staan deze functies al klaar:

```python
def kwadraat(x):            # x * x
def groter_dan_50(x):       # x > 50
def neem(reeks, n):         # de eerste n elementen van een luie reeks, in een lijst
def telwerk():              # een luie reeks: 1, 2, 3, ... zonder einde
def groter_dan(grens):      # geeft een functie terug: x > grens
def maal(k):                # geeft een functie terug: x * k
def deelbaar_door(d):       # geeft een functie terug: x % d == 0
```

`map` en `filter` rekenen pas als iemand om het volgende element vraagt (met `next`, `list` of een `for`-lus). `neem` vraagt n keer.

## Ontdekken

**a.** (traceren) Voorspel wat het scherm toont, voordat je de uitkomst ziet:

```python
def kwadraat(x):
    print("reken", x)
    return x * x

m = map(kwadraat, [1, 2, 3])
print("klaar met map")
```

**b.** (traceren) Je roept daarna `next(m)` twee keer aan en dan `list(m)`. Welke getallen komen eruit, en waarom zit het eerste getal er niet meer in?

## Opdracht 1: samen een keten lezen

Schrijf de lijst op die eruit komt.

**a.** (ik doe, traceren) `neem(map(maal(3), telwerk()), 4)`

**b.** (wij doen, traceren) `neem(filter(groter_dan(5), telwerk()), 2)`

**c.** (jij doet, traceren) `neem(map(kwadraat, filter(deelbaar_door(3), telwerk())), 3)`

## Opdracht 2: lui rekenen begrijpen (basis, op papier)

**a.** (traceren) Hoe vaak wordt `kwadraat` aangeroepen bij deze regel? Wat komt eruit?

```python
neem(filter(groter_dan_50, map(kwadraat, range(1, 1_000_000))), 2)
```

**b.** (uitleggen) Wat toont `print(map(kwadraat, [1, 2, 3]))`? Wat zegt dat over `map`?

**c.** (uitleggen) Wat toont de tweede `print`? Leg uit.

```python
m = map(kwadraat, [1, 2, 3])
print(list(m))
print(list(m))
```

**d.** (uitleggen) `neem(map(kwadraat, telwerk()), 3)` is snel klaar. `list(map(kwadraat, telwerk()))` stopt nooit. Leg het verschil uit in twee zinnen.

## Opdracht 3: zelf luie reeksen maken (computer)

Open `lui.py`.

**a.** (traceren) Zet in `kwadraat` een regel `print("reken", x)` en draai `neem(filter(groter_dan_50, map(kwadraat, range(1, 1_000_000))), 3)`. Hoeveel keer staat er `reken`? Klopt dat met slide 7?

**b.** (schrijven) Schrijf een luie reeks `even()` met `yield` die 2, 4, 6, 8, ... geeft. Controleer met `neem(even(), 5)`.

**c.** (schrijven, verdieping) Schrijf een luie reeks `fibonacci()` die 1, 1, 2, 3, 5, 8, ... geeft: elk getal is de som van de twee getallen ervoor. Hint: je hebt drie variabelen nodig, bijvoorbeeld `a`, `b` en `volgende`. Controleer met `neem(fibonacci(), 8)`.

## Opdracht 4: functies die functies maken

**a.** (schrijven) Schrijf `kleiner_dan(grens)`, die een functie teruggeeft. Gebruik hem zo en voorspel eerst de uitkomst:

```python
print(list(filter(kleiner_dan(4), [1, 5, 3, 8, 2])))
```

**b.** (schrijven, verdieping) Schrijf `na_elkaar(f, g)`, die een nieuwe functie teruggeeft: eerst `g` op `x`, daarna `f` op het resultaat. Met `plus_een(x)` die `x + 1` geeft: wat geven `na_elkaar(kwadraat, plus_een)(3)` en `na_elkaar(plus_een, kwadraat)(3)`? Waarom is het verschil er?

**c.** (traceren, verdieping) Wat geeft `list(map(na_elkaar(kwadraat, plus_een), [1, 2, 3]))`?

## Opdracht 5: redeneren (verdieping)

**a.** (uitleggen) Een logbestand heeft tien miljoen regels. Je zoekt de eerste drie regels waar het woord `fout` in staat. Leg uit hoe een keten van luie stappen daarbij helpt, en wat er in het ergste geval gebeurt.

**b.** (traceren) Wat gebeurt er bij `neem(filter(groter_dan_50, range(1, 60)), 12)`? Waarom? (Er zijn maar 9 getallen groter dan 50 in `range(1, 60)`: 51 tot en met 59.)

**c.** (uitleggen) Is luie evaluatie altijd sneller? Noem een geval waarin het niets helpt.

## Opdracht 6: extra

(schrijven) Schrijf een luie reeks `priemgetallen()` die 2, 3, 5, 7, ... geeft. Je mag een hulpfunctie `is_priem(n)` gebruiken. Controleer met `neem(priemgetallen(), 10)`.
