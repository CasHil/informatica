# Werkblad J1.7: Eén probleem, drie paradigma's

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een kassa rekent een winkelmand af. Producten van 5 euro of meer krijgen 1 euro korting. Dit is de mand:

```python
mand = [{"naam": "brood", "prijs": 3},
        {"naam": "kaas", "prijs": 7},
        {"naam": "melk", "prijs": 1},
        {"naam": "koffie", "prijs": 9}]
```

Drie leerlingen schrijven een programma dat het totaal uitrekent.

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

## Opdracht 1: wat verandert, waar woont de regel

(traceren en uitleggen) Het totaal dat alle drie uitrekenen: ........

| | Sam | Noor | Daan |
| --- | --- | --- | --- |
| Welke variabele verandert van waarde? | | | |
| Waar staat de regel voor de korting? | | | |
| Welk kenmerk valt het eerst op? | | | |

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

**a.** (schrijven) De voorwaarde krijgt een functie. De eerste is al ingevuld; vul de tweede in.

```python
def is_lang(naam):
    return len(naam) > 3

def hoofdletters(naam):
    return ..............................
```

**b.** (schrijven) Schrijf de functionele versie. Gebruik `map`, `filter` en `list`.

```python
def lange_namen(namen):
    return ..............................................................
```

**c.** (uitleggen) Welke variabele die in de lus veranderde, is er niet meer?

........................................

## Opdracht 3: zelf omzetten (havo)

**a.** (schrijven) Zet dit programma om naar een functionele versie, met `is_even`, `kwadraat`, `filter` en `map`. Geef daarna aan wat `kwadraten_van_even([1, 2, 3, 4])` oplevert.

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

**b.** (schrijven, huiswerk) Zet dit om naar `filter` en `len`, voer beide versies uit en laat zien dat de uitkomst gelijk is voor `["Sam", "Noor", "Daan", "Yara", "Ali", "Mirthe"]`.

```python
def aantal_lang(namen):
    aantal = 0
    for naam in namen:
        if len(naam) > 3:
            aantal = aantal + 1
    return aantal
```

## Opdracht 4: een nieuwe eis

De winkel verkoopt ook flessen. Een fles kost 1 euro **extra** (statiegeld) en krijgt nooit korting. Een fles cola van 2 euro kost dus 3 euro. Met de fles cola erbij is het totaal van de mand 21.

**a.** (uitleggen) Wat pas je aan in elk programma? Schrijf in één of twee zinnen op welke regel of welk stuk.

| Programma | Wat pas je aan? |
| --- | --- |
| Sam | |
| Noor | |
| Daan | |

**b.** (uitleggen) In welk programma blijft de lus in `totaal` gelijk, en waarom?

........................................................................

**c.** (uitleggen, vwo) De winkel heeft veertig soorten producten, elk met een eigen regel. Welk programma zou je kiezen? Geef één voordeel en één nadeel van je keuze.

........................................................................

## Opdracht 5: de klasse Fles schrijven (vwo)

(schrijven) Schrijf op papier de klasse `Fles`. Het is een soort `Product` (zie Daan) met een eigen `te_betalen`. Laat zien dat de mand met `Fles("cola", 2)` erbij 21 oplevert.

```python
class Fles(Product):
    def te_betalen(self):
        ......................

mand = [Product("brood", 3), Product("kaas", 7), Product("melk", 1),
        Product("koffie", 9), Fles("cola", 2)]
print(totaal(mand))
```

Welk woord uit de vorige les noem je wat hier gebeurt als `totaal` een `Fles` en een `Product` op dezelfde manier aanroept? ........................

## Opdracht 6: extra

(schrijven) Schrijf `aantal_voldoende` objectgericht: een klasse `Cijfer` met een methode `is_voldoende`, en een functie die de objecten telt. Voer uit met `[4, 5.5, 8]` (uitkomst 2). Wat is er in vergelijking met de `filter`-versie veranderd, en wat niet?

........................................................................
