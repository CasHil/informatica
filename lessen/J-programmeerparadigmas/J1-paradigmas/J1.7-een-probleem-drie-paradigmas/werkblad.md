# Werkblad J1.7: Eén programma in drie paradigma's

Naam: ............................................  Klas: ..............

**Dit leer je.** Je vergelijkt drie programma's die hetzelfde doen, maar anders zijn opgebouwd.

Een kassa rekent een winkelmand af. Producten van 5 euro of meer krijgen 1 euro korting. Dit is de mand:

```python
mand = [{"naam": "brood", "prijs": 3},
        {"naam": "kaas", "prijs": 7},
        {"naam": "melk", "prijs": 1},
        {"naam": "koffie", "prijs": 9}]
```

Sam, Noor en Daan schrijven elk een programma dat het totaal uitrekent.

**Sam**

```python
def totaal(mand):
    som = 0
    for product in mand:
        prijs = product["prijs"]
        if prijs >= 5:
            prijs = prijs - 1
        som = som + prijs
    return som
```

**Noor**

```python
def met_korting(product):
    if product["prijs"] >= 5:
        return product["prijs"] - 1
    return product["prijs"]

def totaal(mand):
    return sum(map(met_korting, mand))
```

**Daan** (de mand is hier een lijst met `Product`-objecten)

```python
class Product:
    def __init__(self, naam, prijs):
        self.naam = naam
        self.prijs = prijs

    def te_betalen(self):
        if self.prijs >= 5:
            return self.prijs - 1
        return self.prijs

def totaal(mand):
    som = 0
    for product in mand:
        som = som + product.te_betalen()
    return som
```

## Opdracht 1: vergelijk de drie programma's

**a.** Reken het totaal van de mand uit. ........

**b.** Vul de tabel in.

| | Sam | Noor | Daan |
| --- | --- | --- | --- |
| Welke variabele verandert van waarde? | | | |
| Waar staat de regel voor de korting? | | | |
| Wat valt je als eerste op aan de code? | | | |

## Opdracht 2: van lus naar filter en map

Dit programma geeft de namen van meer dan drie letters, in hoofdletters.

```python
def lange_namen(namen):
    uit = []
    for naam in namen:
        if len(naam) > 3:
            uit.append(naam.upper())
    return uit
```

**a.** De voorwaarde en de bewerking krijgen elk een eigen functie. `is_lang` staat er al. Vul `hoofdletters` in.

```python
def is_lang(naam):
    return len(naam) > 3

def hoofdletters(naam):
    return ..............................
```

**b.** Schrijf de functionele versie met `map`, `filter` en `list`.

```python
def lange_namen(namen):
    return ..............................................................
```

**c.** In de lus kreeg één variabele steeds iets erbij. Welke is dat, en wat is er in jouw versie mee gebeurd?

........................................

## Opdracht 3: zet zelf een lus om (havo)

**a.** Zet dit programma om naar een functionele versie met `is_even`, `kwadraat`, `filter` en `map`. Wat geeft `kwadraten_van_even([1, 2, 3, 4])`?

```python
def kwadraten_van_even(getallen):
    uit = []
    for getal in getallen:
        if getal % 2 == 0:
            uit.append(getal * getal)
    return uit
```

Jouw versie:

```python
def is_even(getal):
    ......................

def kwadraat(getal):
    ......................

def kwadraten_van_even(getallen):
    ......................
```

Uitkomst voor `[1, 2, 3, 4]`: ........

**b.** Zet dit programma om naar een versie met `filter` en `len`. Voer op de computer beide versies uit met `["Sam", "Noor", "Daan", "Yara", "Ali", "Mirthe"]`, en controleer dat ze hetzelfde geven.

```python
def aantal_lang(namen):
    aantal = 0
    for naam in namen:
        if len(naam) > 3:
            aantal = aantal + 1
    return aantal
```

## Opdracht 4: er komt een fles bij

De winkel verkoopt ook flessen. Een fles kost 1 euro **extra** (statiegeld) en krijgt nooit korting. Een fles cola van 2 euro kost dus 3 euro, en de mand met cola erbij 21 euro.

Bij Sam en Noor staat de fles zo in de mand: `{"naam": "cola", "prijs": 2, "soort": "fles"}`.

**a.** Wat pas je aan in elk programma? Schrijf per programma op welke regel of welk stuk.

| Programma | Wat pas je aan? |
| --- | --- |
| Sam | |
| Noor | |
| Daan | |

**b.** In welk programma blijft de lus in `totaal` gelijk? Leg uit waarom.

........................................................................

**c.** (vwo) De winkel heeft veertig soorten producten, elk met een eigen regel. Welk programma kies je? Geef één voordeel en één nadeel.

........................................................................

## Opdracht 5: schrijf de klasse Fles (vwo)

Een `Fles` is een soort `Product` (zie Daan) met een eigen `te_betalen`.

```python
class Fles(Product):
    def te_betalen(self):
        ......................

mand = [Product("brood", 3), Product("kaas", 7), Product("melk", 1),
        Product("koffie", 9), Fles("cola", 2)]
print(totaal(mand))
```

**a.** Vul de methode `te_betalen` in.

**b.** Wat print dit programma? Reken het na.

**c.** `totaal` roept bij een `Fles` en bij een `Product` op dezelfde manier `te_betalen()` aan. Hoe heet dat? Het woord komt uit de vorige les.

........................

## Opdracht 6: tel voldoendes met objecten (extra)

Dit is `aantal_voldoende` uit de les, met `filter`:

```python
def is_voldoende(cijfer):
    return cijfer >= 5.5

def aantal_voldoende(cijfers):
    return len(list(filter(is_voldoende, cijfers)))
```

**a.** Schrijf een objectgeoriënteerde versie: een klasse `Cijfer` met een methode `is_voldoende`, en een functie `aantal_voldoende` die de voldoendes in een lijst met `Cijfer`-objecten telt. Test met `4`, `5.5` en `8` (uitkomst 2).

**b.** Wat is er veranderd ten opzichte van de versie met `filter`, en wat niet?

........................................................................

**c.** Schrijf `aantal_voldoende` ook met alleen `map` en `sum`, zonder lus, `filter` en `len`. In de les gaf `sum` op de overgebleven cijfers het verkeerde antwoord. Waarom gaat het hier wel goed?

........................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Welke prijzen zijn 5 of hoger? Haal daar 1 af.
- **Opdracht 1, hint 2.** Zoek links van een `=` naar een naam die meer dan één keer een waarde krijgt.
- **Opdracht 2, hint 1.** Welke regel in de lus verandert de naam?
- **Opdracht 2, hint 2.** Begin met `filter(is_lang, namen)`: wie mag door? Daarna pas de bewerking.
- **Opdracht 3, hint 1.** Zoek in de lus de voorwaarde en de bewerking. Elk wordt een functie.
- **Opdracht 3, hint 2.** Kijk naar de regel met `if`. Die vraag geef je terug met `return`.
- **Opdracht 4, hint 1.** Waar in het programma staat nu de regel voor de korting?
- **Opdracht 4, hint 2.** Kijk bij Daan in de lus. Weet die lus welk soort product het is?
- **Opdracht 5, hint 1.** Lees bij opdracht 4 nog eens wat een fles kost.
- **Opdracht 6, hint 1.** Begin met `class Cijfer:` en een `__init__` die de waarde bewaart.
- **Opdracht 6, hint 2.** Bij c: typ `print(True + True)` en kijk wat eruit komt.
