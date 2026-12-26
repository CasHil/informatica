# Werkblad J1.9: Hogere-ordefuncties en luie evaluatie

Naam: ............................................  Klas: ..............

**Dit leer je.** Je maakt reeksen zonder einde en functies die zelf weer functies maken.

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

## Opdracht 1: lees een keten

Een keten lees je van binnen naar buiten: de binnenste functie werkt eerst. Schrijf bij elke regel de lijst op die eruit komt.

**a.** `neem(map(maal(3), telwerk()), 4)`

lijst: ........................................

**b.** `neem(filter(groter_dan(5), telwerk()), 2)`

lijst: ........................................

**c.** `neem(map(kwadraat, filter(deelbaar_door(3), telwerk())), 3)`

lijst: ........................................

## Opdracht 2: hoe vaak wordt er gerekend?

**a.** Hoe vaak wordt `kwadraat` aangeroepen bij deze regel? En wat komt eruit?

```python
neem(filter(groter_dan_50, map(kwadraat, range(1, 1_000_000))), 2)
```

(`1_000_000` is een miljoen. De streepjes maken het leesbaar.)

aantal keer: ..........  uitkomst: ....................

**b.** Zie je bij `print(map(kwadraat, [1, 2, 3]))` de lijst `[1, 4, 9]`? Schrijf op wat je denkt en wat dat over `map` zegt.

................................................................

**c.** Wat tonen de twee `print`-regels? Leg uit waarom de tweede anders is.

```python
m = map(kwadraat, [1, 2, 3])
print(list(m))
print(list(m))
```

eerste regel: ....................  tweede regel: ....................

waarom: .........................................................

**d.** `neem(map(kwadraat, telwerk()), 3)` is snel klaar, maar `list(map(kwadraat, telwerk()))` stopt nooit. Leg het verschil uit in twee zinnen.

## Opdracht 3: maak zelf een luie reeks (computer)

Open `lui.py` van je docent.

**a.** Zet in `kwadraat` de regel `print("reken", x)` en in `groter_dan_50` de regel `print("toets", x)`. Schrijf op welke vier regels je als eerste verwacht. Draai daarna het bestand: de keten staat er onderaan al. Hoe vaak staat er `reken`?

**b.** Dit is `telwerk` uit `lui.py`. Pas hem aan tot een luie reeks `even()` die 2, 4, 6, 8, ... geeft. Controleer met `print(neem(even(), 5))`.

```python
def telwerk():
    n = 1
    while True:
        yield n
        n = n + 1
```

**c.** Schrijf een luie reeks `fibonacci()` die 1, 1, 2, 3, 5, 8, ... geeft: elk getal is de som van de twee getallen ervoor. Je hebt drie variabelen nodig, bijvoorbeeld `a`, `b` en `volgende`. Controleer met `print(neem(fibonacci(), 8))`.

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

Schrijf een luie reeks `priemgetallen()` die 2, 3, 5, 7, ... geeft. Je mag een hulpfunctie `is_priem(n)` schrijven. Controleer met `print(neem(priemgetallen(), 10))`.

**b.** Kun je dezelfde reeks maken zonder eigen `yield`, met functies uit deze les? Probeer het en leg uit waarom het werkt.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Welke functie staat het diepst tussen de haakjes? Schrijf eerst haar getallen op.
- **Opdracht 1, hint 2.** Bij c begin je met 1, 2, 3, 4, ... Welke daarvan zijn deelbaar door 3?
- **Opdracht 2, hint 1.** Bij a: hoeveel kwadraten boven 50 wil `neem` hebben?
- **Opdracht 2, hint 2.** Bij a: reken de kwadraten van 1, 2, 3 uit. Ga door tot je er genoeg boven 50 hebt.
- **Opdracht 2, hint 3.** Bij c en d: wie vraagt om het volgende getal, en hoe vaak?
- **Opdracht 3, hint 1.** Bij b: bij welk getal begin je, en hoeveel komt er elke keer bij?
- **Opdracht 3, hint 2.** Bij c: begin met `a = 1` en `b = 1`. In de lus geef je eerst `a` terug met `yield`.
- **Opdracht 4, hint 1.** Bij a: welke regel doet de vergelijking?
- **Opdracht 4, hint 2.** Bij b: maak binnen `na_elkaar` een functie met `x`, net als `test` in `groter_dan`.
- **Opdracht 5, hint 1.** Hoeveel regels moet je lezen als de eerste drie foutregels bovenaan staan?
- **Opdracht 5, hint 2.** Bij b: tel hoeveel getallen er door het filter komen. Wat gebeurt er als `neem` er nog een vraagt?
- **Opdracht 6, hint 1.** Neem `telwerk` als begin. Welke getallen wil je niet teruggeven?
- **Opdracht 6, hint 2.** Bij b: welke functies uit de les zijn zelf al lui?
