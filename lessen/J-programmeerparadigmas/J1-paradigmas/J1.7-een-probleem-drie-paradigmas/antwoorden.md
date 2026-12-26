# Antwoorden J1.7: Eén programma in drie paradigma's

Alle code is uitgevoerd met Python 3.15. Alle uitkomsten zijn nagerekend: de mand geeft 18 (3 + 6 + 1 + 8), met een fles cola van 2 erbij 21 (18 + 3).

## Ophaalvraag (slide 2)

(T1) C. `noteer` verandert de lijst buiten de functie. De andere drie geven alleen een waarde terug.

## Opdracht 1

**a.** (T1) 18 (3 + 6 + 1 + 8). Wie 20 heeft, vergat de korting; wie 19 heeft, gaf maar één product korting.

**b.** (T1)

| | Sam | Noor | Daan |
| --- | --- | --- | --- |
| Welke variabele verandert van waarde? | `som` (vier keer: 0, 3, 9, 10, 18) en `prijs` (bij kaas en koffie) | Geen | `som` (in `totaal`) |
| Waar staat de regel voor de korting? | In de lus van `totaal` | In de functie `met_korting` | In de methode `te_betalen` van `Product` |
| Wat valt je als eerste op aan de code? | Een variabele die steeds verandert in een lus | Functies die niets buiten zichzelf veranderen; `map` en `sum` | Een klasse met gegevens (`prijs`) en gedrag (`te_betalen`) |

Daans `totaal` heeft nog steeds een lus en een variabele die verandert (`som`): een programma is zelden zuiver één paradigma. Bij Daan overheerst objectgeoriënteerd, omdat de kortingsregel bij het product staat. Reken "ook imperatief" ook goed.

## Opdracht 2

**a.** (T1)

```python
def hoofdletters(naam):
    return naam.upper()
```

**b.** (T1)

```python
def lange_namen(namen):
    return list(map(hoofdletters, filter(is_lang, namen)))
```

Voor `["Sam", "Noor", "Daan", "Yara", "Ali", "Mirthe"]` geven beide versies `['NOOR', 'DAAN', 'YARA', 'MIRTHE']`.

Veelgemaakte fouten:

- `list(...)` vergeten: dan print je een `map`-object.
- Eerst `map`, dan `filter` (`filter(is_lang, map(hoofdletters, namen))`). Dat geeft hier toevallig hetzelfde, omdat hoofdletters de lengte niet veranderen. Zodra de bewerking de voorwaarde verandert, maakt de volgorde wel uit.
- `filter(is_lang(naam), namen)`: dan roep je de functie aan in plaats van hem door te geven.

**c.** (T1) `uit`, de lijst die in de lus groeide met `uit.append`. Die is weg: de functionele versie bouwt geen lijst op die verandert.

## Opdracht 3 (havo)

**a.** (T1)

```python
def is_even(getal):
    return getal % 2 == 0

def kwadraat(getal):
    return getal * getal

def kwadraten_van_even(getallen):
    return list(map(kwadraat, filter(is_even, getallen)))
```

`kwadraten_van_even([1, 2, 3, 4])` geeft `[4, 16]`.

**b.** (T1)

```python
def is_lang(naam):
    return len(naam) > 3

def aantal_lang(namen):
    return len(list(filter(is_lang, namen)))
```

Beide versies geven 4 voor de zes namen (Noor, Daan, Yara, Mirthe).

## Opdracht 4

**a.** (T2) Verwachte antwoorden (de details mogen verschillen):

| Programma | Wat pas je aan? |
| --- | --- |
| Sam | In de lus een `if` erbij voor een fles: de prijs plus 1 en geen korting. Het product heeft daarvoor een gegeven nodig dat zegt dat het een fles is (bijvoorbeeld `"soort": "fles"`). De lus zelf wordt langer |
| Noor | In `met_korting` een `if` erbij voor een fles (prijs plus 1). `totaal` verandert niet |
| Daan | Een nieuwe klasse `Fles(Product)` met een eigen `te_betalen` (prijs plus 1). Niets in `totaal` verandert |

Een werkende Sam met een fles:

```python
def totaal(mand):
    som = 0
    for product in mand:
        prijs = product["prijs"]
        if "soort" in product:
            prijs = prijs + 1
        elif prijs >= 5:
            prijs = prijs - 1
        som = som + prijs
    return som
```

Noor lijkt hierop, in `met_korting`. Beide geven 21 met `{"naam": "cola", "prijs": 2, "soort": "fles"}` in de mand.

**b.** (T2) Bij Daan. De lus roept `product.te_betalen()` aan en weet niet of het een gewoon product of een fles is. Dat is polymorfie uit J1.6.

**c.** (I, vwo) Er is geen goed of fout; let op de afweging. Een goed antwoord kiest Daan (elke soort een eigen klasse met een eigen `te_betalen`; de lus blijft klein) en noemt als nadeel: veel klassen, meer regels vooraf. Een ander goed antwoord kiest Noor of Sam met een tabel van regels per soort, en noemt als nadeel: één functie die steeds langer wordt en bij elke nieuwe soort moet worden aangepast. Onvoldoende is een antwoord zonder nadeel ("is gewoon beter"). Dit is het onderwerp van J2.1.

## Opdracht 5 (vwo)

**a.** (T2)

```python
class Fles(Product):
    def te_betalen(self):
        return self.prijs + 1
```

**b.** (T1) `21`: 3 + 6 + 1 + 8 + 3.

**c.** (T1) **Polymorfie**: dezelfde aanroep, `product.te_betalen()`, doet iets anders per soort object. Ook goed: overschrijven (van een methode).

## Opdracht 6 (extra)

**a.** (T2)

```python
class Cijfer:
    def __init__(self, waarde):
        self.waarde = waarde

    def is_voldoende(self):
        return self.waarde >= 5.5

def aantal_voldoende(cijfers):
    aantal = 0
    for cijfer in cijfers:
        if cijfer.is_voldoende():
            aantal = aantal + 1
    return aantal
```

`aantal_voldoende([Cijfer(4), Cijfer(5.5), Cijfer(8)])` geeft 2.

**b.** (I) Veranderd: de regel `>= 5.5` staat nu bij het cijfer, in een klasse. Niet veranderd: tellen hoeveel er voldoende zijn. In deze versie doet een lus met een teller dat weer, dus hij is deels imperatief. Wie `filter` met `Cijfer.is_voldoende` gebruikt in plaats van de lus, mengt twee paradigma's; dat mag in Python.

**c.** (I)

```python
def aantal_voldoende(cijfers):
    return sum(map(is_voldoende, cijfers))
```

Voor `[4, 5.5, 8]` geeft dit 2. `map` maakt er `False`, `True`, `True` van. Python telt `True` als 1 en `False` als 0, dus `sum` telt de voldoendes. In de les telde `sum` de cijfers zelf op: 13,5.

## Exit-ticket

1. (T1, doel 1) Objectgeoriënteerd: gegevens (`prijs`) en gedrag (`te_betalen`) zitten samen in een klasse. Ook goed: de kortingsregel zit bij het product. Niet goed: "er is een lus". Veelgemaakte fout: imperatief, omdat Daans `totaal` een lus en een veranderende `som` heeft.
2. (T1, doel 2)
```python
def is_even(getal):
    return getal % 2 == 0

def aantal_even(lijst):
    return len(list(filter(is_even, lijst)))
```
`aantal_even([1, 2, 4, 7])` geeft 2, `aantal_even([])` geeft 0. Veelgemaakte fouten: `sum` of `map` in plaats van `len` (telt de waarden op in plaats van de overgebleven getallen), en `filter` zonder `list(...)` of `len`.
3. (T2, doel 3) Bij Daan: een nieuwe subklasse `Fles`. Ook goed: Noor, als de leerling uitlegt dat `totaal` niet verandert (wel `met_korting`). Bij Noor is de lus er niet.

## Veelgemaakte fouten in het hele werkblad

- `print(filter(...))`: toont een `filter`-object. `list()` heb je nodig als je de lijst zelf wilt zien; `sum` kan er direct mee rekenen.
- `map(is_lang, namen)` waar `filter` moest: `map` geeft `True` en `False` terug, geen namen.
- In opdracht 1 bij Noor "som" noemen: er is geen variabele die verandert. Wijs op `sum` als functie.
