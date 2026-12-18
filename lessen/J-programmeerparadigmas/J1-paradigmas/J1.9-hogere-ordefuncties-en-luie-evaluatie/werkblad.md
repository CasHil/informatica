# Werkblad J1.9: Lui rekenen en functies die functies maken

Naam: ............................................  Klas: ..............

In het bestand `lui.py` staan deze functies al klaar (je docent geeft je het bestand):

```python
def kwadraat(x):            # x * x
def groter_dan_50(x):       # x > 50
def neem(reeks, n):         # de eerste n elementen van een luie reeks, in een lijst
def telwerk():              # een luie reeks: 1, 2, 3, ... zonder einde
def groter_dan(grens):      # geeft een functie terug: x > grens
def maal(k):                # geeft een functie terug: x * k
def deelbaar_door(d):       # geeft een functie terug: x % d == 0 (rest 0)
```

> **Lui rekenen.** `map` en `filter` rekenen pas als iemand om het volgende element vraagt. Dat doen `next`, `list` en een `for`-lus. `neem` vraagt precies n keer.

## Ontdekken: wanneer rekent `map`?

**a.** Wat verschijnt er op het scherm? Schrijf je voorspelling op.

```python
def kwadraat(x):
    print("reken", x)
    return x * x

m = map(kwadraat, [1, 2, 3])
print("klaar met map")
```

**b.** Daarna roep je twee keer `next(m)` aan, en dan `list(m)`. Welke getallen komen eruit?

**c.** Waarom staan 1 en 4 niet in de uitkomst van `list(m)`?

## Opdracht 1: lees een keten

Een keten lees je van binnen naar buiten: de binnenste functie werkt eerst. Schrijf bij elke regel de lijst op die eruit komt.

**a.** `neem(map(maal(3), telwerk()), 4)`

**b.** `neem(filter(groter_dan(5), telwerk()), 2)`

**c.** `neem(map(kwadraat, filter(deelbaar_door(3), telwerk())), 3)`

## Opdracht 2: hoe vaak wordt er gerekend?

**a.** Hoe vaak wordt `kwadraat` aangeroepen bij deze regel? En wat komt eruit?

```python
neem(filter(groter_dan_50, map(kwadraat, range(1, 1_000_000))), 2)
```

(`1_000_000` is een miljoen; de streepjes maken het leesbaar.)

**b.** Wat toont `print(map(kwadraat, [1, 2, 3]))`? Wat zegt dat over `map`?

**c.** Wat tonen de twee `print`-regels? Leg uit waarom de tweede anders is.

```python
m = map(kwadraat, [1, 2, 3])
print(list(m))
print(list(m))
```

**d.** `neem(map(kwadraat, telwerk()), 3)` is snel klaar, maar `list(map(kwadraat, telwerk()))` stopt nooit. Leg het verschil uit in twee zinnen.

## Opdracht 3: maak zelf een luie reeks (computer)

Open `lui.py` van je docent.

**a.** Zet in `kwadraat` de regel `print("reken", x)`. Draai `neem(filter(groter_dan_50, map(kwadraat, range(1, 1_000_000))), 3)`. Hoe vaak staat er `reken` op het scherm?

**b.** Dit is `telwerk` uit `lui.py`. Pas hem aan tot een luie reeks `even()` die 2, 4, 6, 8, ... geeft. Controleer met `neem(even(), 5)`.

```python
def telwerk():
    n = 1
    while True:
        yield n
        n = n + 1
```

**c.** Schrijf een luie reeks `fibonacci()` die 1, 1, 2, 3, 5, 8, ... geeft: elk getal is de som van de twee getallen ervoor. Je hebt drie variabelen nodig, bijvoorbeeld `a`, `b` en `volgende`. Controleer met `neem(fibonacci(), 8)`.

## Opdracht 4: functies die functies maken

**a.** Dit is `groter_dan` uit `lui.py`. Pas hem aan tot `kleiner_dan(grens)`.

```python
def groter_dan(grens):
    def test(x):
        return x > grens
    return test
```

Voorspel daarna wat deze regel print, en controleer:

```python
print(list(filter(kleiner_dan(4), [1, 5, 3, 8, 2])))
```

**b.** Schrijf `na_elkaar(f, g)`. Die geeft een nieuwe functie terug: eerst `g` op `x`, daarna `f` op de uitkomst.

**c.** Schrijf ook `plus_een(x)`, die `x + 1` teruggeeft. Wat geven `na_elkaar(kwadraat, plus_een)(3)` (maak de functie, roep hem aan met 3) en `na_elkaar(plus_een, kwadraat)(3)`? Waarom verschillen ze?

**d.** Wat geeft `list(map(na_elkaar(kwadraat, plus_een), [1, 2, 3]))`?

## Opdracht 5: wanneer helpt lui rekenen? (verdieping)

**a.** Een logbestand heeft tien miljoen regels. Je zoekt de eerste drie regels met het woord `fout` erin. Leg uit hoe een keten van luie stappen daarbij helpt. Wat gebeurt er in het ergste geval?

**b.** In `range(1, 60)` zijn maar 9 getallen groter dan 50: 51 tot en met 59. Wat gebeurt er bij `neem(filter(groter_dan_50, range(1, 60)), 12)`? Waarom?

**c.** Is lui rekenen altijd sneller? Noem een geval waarin het niets helpt.

## Opdracht 6: priemgetallen (extra)

Schrijf een luie reeks `priemgetallen()` die 2, 3, 5, 7, ... geeft. Je mag een hulpfunctie `is_priem(n)` schrijven. Controleer met `neem(priemgetallen(), 10)`.
