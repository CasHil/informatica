# Antwoorden J2.2: Practicum: een programma omzetten naar een ander paradigma

Alle code is uitgevoerd met Python 3.13 en geeft de zes regels van het vangnet:

```text
['Sam', 'Daan', 'Yara']
Daan
Sam 6.2 voldoende
Noor 5.0 onvoldoende
Daan 8.3 voldoende
Yara 5.5 voldoende
```

Berekening: Sam (7,0 + 5,0 + 6,5) : 3 = 6,17, afgerond 6,2. Noor (4,5 + 5,0 + 5,5) : 3 = 5,0. Daan (8,5 + 9,0 + 7,5) : 3 = 8,33, afgerond 8,3. Yara (5,0 + 5,5 + 6,0) : 3 = 5,5 precies. Wie in `startcode.py` `>=` in `>` verandert, krijgt `['Sam', 'Daan']` en "Yara 5.5 onvoldoende".

## Ophaalvraag (slide 2) en controles

- Ophaalvraag: (R) B (het gedrag).
- Mondelinge vraag uit D1.8: (T1) `totaal` is 10.0 en de functie geeft 5.0 terug. Wie 10.0 teruggeeft, vergeet de deling door `len`.
- Controle 1: (T1) D (Yara).
- Controle 2: (T1) A (`self.` voor `cijfers`).
- Controle 3: (T1) C (de laatste stap bekijken).

## De functionele route (stap 3 tot en met 5: T2)

```python
from functools import reduce

leerlingen = [
    {"naam": "Sam", "cijfers": [7.0, 5.0, 6.5]},
    {"naam": "Noor", "cijfers": [4.5, 5.0, 5.5]},
    {"naam": "Daan", "cijfers": [8.5, 9.0, 7.5]},
    {"naam": "Yara", "cijfers": [5.0, 5.5, 6.0]},
]


def gemiddelde(cijfers):
    return sum(cijfers) / len(cijfers)


def is_voldoende(leerling):
    return gemiddelde(leerling["cijfers"]) >= 5.5


def naam_van(leerling):
    return leerling["naam"]


def namen_voldoende(leerlingen):
    return list(map(naam_van, filter(is_voldoende, leerlingen)))


def hoogste(a, b):
    if gemiddelde(b["cijfers"]) > gemiddelde(a["cijfers"]):
        return b
    return a


def beste(leerlingen):
    return reduce(hoogste, leerlingen, leerlingen[0])["naam"]


def regel(leerling):
    uitslag = "voldoende"
    if not is_voldoende(leerling):
        uitslag = "onvoldoende"
    return leerling["naam"] + " " + str(round(gemiddelde(leerling["cijfers"]), 1)) + " " + uitslag


def rapport(leerlingen):
    return list(map(regel, leerlingen))


print(namen_voldoende(leerlingen))
print(beste(leerlingen))
for lijn in rapport(leerlingen):
    print(lijn)
```

Wat dit laat zien: elke functie geeft een waarde terug en verandert niets buiten zichzelf. `rapport` geeft een lijst met tekstregels terug; het hoofdprogramma print. Alternatief voor `beste` zonder `reduce` (voor wie verder wil; `key=` is niet geleerd): `max(leerlingen, key=gemiddelde_van)` met een functie `gemiddelde_van(leerling)`; dit geeft hier dezelfde uitkomst, ook bij gelijke gemiddelden (de eerste blijft staan). Ook goed: een `beste` die een lus gebruikt, maar dan staat er een veranderende variabele in het programma: het wordt een gemengde oplossing. Dat mag, maar zeg het in de vergelijking.

## De objectgeoriënteerde route (stap 3 tot en met 5: T2)

```python
class Leerling:
    def __init__(self, naam, cijfers):
        self.naam = naam
        self.cijfers = cijfers

    def gemiddelde(self):
        totaal = 0
        for cijfer in self.cijfers:
            totaal = totaal + cijfer
        return totaal / len(self.cijfers)

    def is_voldoende(self):
        return self.gemiddelde() >= 5.5

    def regel(self):
        uitslag = "voldoende"
        if not self.is_voldoende():
            uitslag = "onvoldoende"
        return self.naam + " " + str(round(self.gemiddelde(), 1)) + " " + uitslag


class Klas:
    def __init__(self, leerlingen):
        self.leerlingen = leerlingen

    def namen_voldoende(self):
        namen = []
        for leerling in self.leerlingen:
            if leerling.is_voldoende():
                namen.append(leerling.naam)
        return namen

    def beste(self):
        beste_leerling = self.leerlingen[0]
        for leerling in self.leerlingen:
            if leerling.gemiddelde() > beste_leerling.gemiddelde():
                beste_leerling = leerling
        return beste_leerling.naam

    def rapport(self):
        for leerling in self.leerlingen:
            print(leerling.regel())


klas = Klas([
    Leerling("Sam", [7.0, 5.0, 6.5]),
    Leerling("Noor", [4.5, 5.0, 5.5]),
    Leerling("Daan", [8.5, 9.0, 7.5]),
    Leerling("Yara", [5.0, 5.5, 6.0]),
])
print(klas.namen_voldoende())
print(klas.beste())
klas.rapport()
```

Wat dit laat zien: de gegevens (`naam`, `cijfers`) en het gedrag (`gemiddelde`, `is_voldoende`, `regel`) zitten samen in `Leerling`. `Klas` houdt een lijst met `Leerling`-objecten vast en roept hun methoden aan. Binnen de methoden staan lussen en variabelen die veranderen (imperatief): het paradigma dat overheerst is objectgeoriënteerd. Noemt een leerling dat, dan is dat goed.

## Mijlpaal 2: wat je wilt horen bij "Wijs aan waar het paradigma zit"

- Functioneel: "Hier, `list(map(naam_van, filter(is_voldoende, leerlingen)))`: een functie krijgt een andere functie, en er verandert niets buiten de functie." Of: "`gemiddelde` verandert geen variabele buiten zichzelf."
- Objectgeoriënteerd: "Hier, `class Leerling`: de naam en de cijfers horen bij het object, en `is_voldoende` gebruikt `self.cijfers`." Of: "`klas.beste()` roept `leerling.gemiddelde()` aan."
- Niet goed: "Hier staat `def`" (dat staat overal) of "Het is nieuwer".

## De vergelijking (stap 6, I): een voorbeeld en wat je beoordeelt

Voorbeeld (objectgeoriënteerd):

| | Voorbeeldantwoord |
| --- | --- |
| **Wat bleef gelijk en wat veranderde?** | De uitvoer is gelijk. De cijfers zijn nu van het object `Leerling`, en `namen_voldoende` loopt over objecten |
| **Waar zit het paradigma?** | `self.cijfers` in `gemiddelde`: de gegevens horen bij het object |
| **Criterium 1** | Begrijpelijk: gelijk. `leerling.is_voldoende()` leest als een zin, maar je moet `self` begrijpen. Testbaar: gelijk, want ook de oude `is_voldoende` kon je los testen, met één dictionary; nu maak je daarvoor één `Leerling` |
| **Een nadeel** | Meer regels voor hetzelfde resultaat: de klassen komen erbij. Voor vier leerlingen is de oude versie korter |

Een vergelijking is goed als ze een criterium noemt met een reden, een nadeel noemt dat echt een nadeel is, en niet zegt dat de nieuwe versie "gewoon beter" is. Dat laatste is een zwak argument uit J2.1. "Sneller" zonder meting: zwak.

## De wijzigingstest (stap 7, vwo, I)

**a.** Nieuwe eis: 5,0 tot 5,5 is "herkansing". Een werkende oplossing per versie, met uitvoer "Noor 5.0 herkansing":

Oude versie, in `rapport`:

```python
        g = gemiddelde(leerling["cijfers"])
        if g >= 5.5:
            uitslag = "voldoende"
        elif g >= 5.0:
            uitslag = "herkansing"
        else:
            uitslag = "onvoldoende"
```

Functionele versie, een nieuwe functie en `regel` roept ze aan:

```python
def uitslag_van(leerling):
    g = gemiddelde(leerling["cijfers"])
    if g >= 5.5:
        return "voldoende"
    if g >= 5.0:
        return "herkansing"
    return "onvoldoende"
```

Objectgeoriënteerde versie, in `Leerling.regel`:

```python
        g = self.gemiddelde()
        if g >= 5.5:
            uitslag = "voldoende"
        elif g >= 5.0:
            uitslag = "herkansing"
        else:
            uitslag = "onvoldoende"
```

Typische telling: oude versie 3 regels vervangen door 7 (één functie), functionele versie één functie erbij van 8 regels en 1 regel aangepast, objectgeoriënteerde versie 3 regels vervangen door 7 (één methode). Alle drie grijpen in op één plek.

**b.** Het goede antwoord: bij dit kleine programma maakt het paradigma voor deze eis geen verschil, want de uitslag werd al op één plek bepaald. Een leerling die schrijft dat het nieuwe paradigma "veel beter" wijzigbaar is, heeft de data niet gelezen. Het verschil zou groot worden bij een eis die veel soorten leerlingen of uitslagen invoert; daarover ging J1.7 (de fles).

**c.** (I) Een goed antwoord noemt een eis en telt de plekken in beide versies. Voorbeeld: leerlingen met een extra herexamencijfer rekenen hun gemiddelde anders. Objectgeoriënteerd maak je een subklasse met een eigen `gemiddelde`. In de oude versie komt er een `if` in elke functie die het gemiddelde anders nodig heeft, of in `gemiddelde` zelf. Ook goed: "bij dit programma niet, want elke regel staat al op één plek".

Gevaar bij de oude versie: de regel `if not is_voldoende(...)` blijft misschien staan naast de nieuwe `if`. Controleer de volgorde: de eerste voorwaarde moet 5,5 zijn.

## Veelgemaakte fouten

- `namen_voldoende` geeft een `filter`-object op het scherm: `list(...)` vergeten.
- `map(naam_van, ...)` zonder `filter` ervoor: alle namen, niet alleen de voldoendes.
- `filter(is_voldoende(leerling), ...)` met haakjes en argument: de functie wordt aangeroepen in plaats van doorgegeven.
- `self` vergeten in de methode: `NameError: name 'cijfers' is not defined`. `self` vergeten tussen de haakjes van `def`: `TypeError` over het aantal argumenten.
- De uitvoer is gelijk maar `rapport` print en geeft niets terug, terwijl `map` een waarde nodig heeft (functionele route): `None` in de lijst.
- Een leerling die `>=` per ongeluk in `>` verandert: de uitvoer klopt niet meer bij Yara. Dit liet slide 3 zien.
- De test aanpassen in plaats van de code: dat is het gedrag veranderen.

## Exit-ticket

1. (R, doel 1) Het gedrag, dus de uitvoer, bleef gelijk. De code veranderde. Veelgemaakte fout: "het aantal regels" of "de uitvoer veranderde".
2. (T2, doel 2) Functioneel: een regel met `map` of `filter`, of een functie zonder bijwerking. Objectgeoriënteerd: een klasse met attribuut en methode, of `self.cijfers`. Veelgemaakte fout: "hier staat `def`", dat staat overal.
3. (I, doel 3) Een criterium met een reden. Onvoldoende: "beter" zonder reden, of "sneller" zonder meting.
