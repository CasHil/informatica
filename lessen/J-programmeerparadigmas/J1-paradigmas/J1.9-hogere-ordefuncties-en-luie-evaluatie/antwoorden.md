# Antwoorden J1.9: Hogere-ordefuncties en luie evaluatie

Alle code is gedraaid met Python 3.11 of nieuwer.

## Opdracht 1

**a.** (T1) `[3, 6, 9, 12]`. `telwerk` geeft 1, 2, 3, 4, ... en `maal(3)` vermenigvuldigt elk getal met 3.

**b.** (T1) `[6, 7]`. De getallen groter dan 5 zijn 6, 7, 8, ...; er zijn er twee nodig.

**c.** (T1) `[9, 36, 81]`. Van binnen naar buiten: `telwerk` geeft 1, 2, 3, ...; `deelbaar_door(3)` laat 3, 6, 9, ... door; `kwadraat` maakt er 9, 36, 81 van; `neem` pakt er drie.

Veelgemaakte fouten: `[3, 6, 9]` (kwadraat vergeten), `[1, 4, 9]` (filter vergeten), `[9, 36, 81, 144]` (te veel getallen).

## Opdracht 2

**a.** (T1) Negen keer. Het eerste kwadraat boven 50 is 64 (8 in het kwadraat), het tweede is 81 (9 in het kwadraat); `kwadraat` draait dus voor 1 tot en met 9. Uitkomst: `[64, 81]`.

**b.** (T2) Nee. Er staat zoiets als `<map object at 0x7f...>` (het getal achter `0x` verschilt). Dat is geen lijst met uitkomsten: `map` geeft een recept terug dat nog niet gerekend heeft.

**c.** (T2) Eerst `[1, 4, 9]`, daarna `[]`. De eerste `list` haalt alle elementen uit het recept. Het recept is dan op. Wie het twee keer wil gebruiken, maakt een nieuwe `map`.

**d.** (I) `neem` vraagt maar drie keer om het volgende element, dus er worden maar drie kwadraten uitgerekend. `list` vraagt om alles, en bij een oneindige reeks is er altijd nog een volgend element.

## Opdracht 3

**a.** (T1) De eerste vier regels zijn `reken 1`, `toets 1`, `reken 2`, `toets 4`: elk getal gaat eerst door de hele keten. Er staat tien keer `reken`, voor 1 tot en met 10. Ook `groter_dan_50` draait tien keer; de uitkomst is `[64, 81, 100]`. Dit is de keten van slide 7.

**b.** (T2) Aanpassing van `telwerk`: `n = 1` wordt `n = 2` en `n = n + 1` wordt `n = n + 2`.

```python
def even():
    n = 2
    while True:
        yield n
        n = n + 2
```

`neem(even(), 5)` geeft `[2, 4, 6, 8, 10]`. Veelgemaakte fouten: `return` in plaats van `yield` (de functie stopt na het eerste getal), en `n = 2` binnen de lus (dan komt er steeds 2).

**c.** (T2)

```python
def fibonacci():
    a = 1
    b = 1
    while True:
        yield a
        volgende = a + b
        a = b
        b = volgende
```

`neem(fibonacci(), 8)` geeft `[1, 1, 2, 3, 5, 8, 13, 21]`. Veelgemaakte fout: `a = b` voor `volgende = a + b` zetten, waardoor de oude `a` kwijt is.

## Opdracht 4

**a.** (T2) Aanpassing van `groter_dan`: `>` wordt `<` en de naam verandert.

```python
def kleiner_dan(grens):
    def test(x):
        return x < grens
    return test
```

Uitkomst: `[1, 3, 2]`: de getallen kleiner dan 4, in dezelfde volgorde. Veelgemaakte fout: `return test(x)` met haakjes, of `return x < grens` zonder de binnenste functie.

**b.** (T2)

```python
def na_elkaar(f, g):
    def samen(x):
        return f(g(x))
    return samen
```

**c.** (T2)

```python
def plus_een(x):
    return x + 1
```

`na_elkaar(kwadraat, plus_een)(3)` is `kwadraat(plus_een(3))` = `kwadraat(4)` = **16**. `na_elkaar(plus_een, kwadraat)(3)` is `plus_een(kwadraat(3))` = `plus_een(9)` = **10**. De volgorde telt: `g` gaat eerst, `f` daarna.

**d.** (T2) `[4, 9, 16]`: eerst plus 1 (2, 3, 4), dan het kwadraat.

## Opdracht 5

**a.** (I) Je maakt een keten: de regels van het bestand, een filter dat `fout` zoekt, en `neem(..., 3)`. Het bestand wordt maar gelezen tot er drie regels gevonden zijn. Vaak is dat veel eerder dan het einde van het bestand. In het ergste geval staat de derde foutregel helemaal aan het eind of staat hij er niet: dan is toch het hele bestand doorgelezen, maar nog steeds één regel tegelijk, dus zonder tien miljoen regels tegelijk in het geheugen.

**b.** (T2) Er komt een `StopIteration`: de reeks is op voordat `neem` twaalf getallen heeft, en `next` meldt dat zo. `neem` wil twaalf getallen. Bij de tiende vraag is er niets meer.

**c.** (I) Nee. Het helpt niet als je alle elementen nodig hebt, bijvoorbeeld een som van de hele reeks: dan moet toch alles worden uitgerekend. Bij een oneindige reeks gaat dat zelfs nooit stoppen. Lui rekenen scheelt alleen als je maar een deel nodig hebt of als de reeks te groot is om in één keer te bewaren.

## Opdracht 6

(T2)

```python
def is_priem(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True


def priemgetallen():
    n = 2
    while True:
        if is_priem(n):
            yield n
        n = n + 1
```

`neem(priemgetallen(), 10)` geeft `[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]`. Veelgemaakte fout: `n = n + 1` binnen de `if` zetten. Dan blijft de lus hangen op het eerste getal dat geen priemgetal is (4).

**b.** (I) Ja, met `filter` en `telwerk()`:

```python
def priemgetallen():
    return filter(is_priem, telwerk())
```

`filter` is zelf lui. Het test pas een getal als erom gevraagd wordt, dus het einde van `telwerk()` is nooit nodig. `is_priem(1)` geeft `False`, dus 1 valt af.

## Exit-ticket (slide 17)

1. (T1, doel 1) Twee keer: één per uitkomst (1 en 4). Veelgemaakte fouten: 1 000 000 of "oneindig" (de leerling denkt dat alles toch wordt uitgerekend), en 1 (één aanroep voor twee uitkomsten).
2. (T2, doel 2)
```python
def oneven():
    n = 1
    while True:
        yield n
        n = n + 2
```
Veelgemaakte fouten: `return` in plaats van `yield`, en `n = 1` binnen de lus (dan komt steeds 1 uit).
3. (T2, doel 3)
```python
def plus(k):
    def tel_op(x):
        return x + k
    return tel_op
```
`plus(3)(4)` geeft 7. Veelgemaakte fout: `return tel_op(x)` met haakjes: dan geef je geen functie terug.
4. Vrije vraag (geen label).
