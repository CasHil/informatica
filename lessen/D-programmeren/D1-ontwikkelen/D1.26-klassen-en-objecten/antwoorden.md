# Antwoorden D1.26: Klassen en objecten

Alle code is uitgevoerd met Python 3.13. De foutmeldingen zijn die van Python 3.11 en nieuwer; wat op oudere versies anders is, staat in het lesplan bij Materiaal.

## Ontdekken

**a.** (T1)

```text
Noor 2
Daan 2
```

Daarna stopt het programma met een foutmelding. De laatste regel daarvan is `KeyError: 'levens'`.

**b.** (T2) Python stopt op regel 2, in de functie `raak` (aangeroepen vanaf regel 13). De fout is gemaakt op regel 9: daar staat `"leven"` in plaats van `"levens"`. De melding wijst dus naar een regel waar niets mis mee is.

**c.** (T1)

```python
def maak_speler(naam):
    speler = {"naam": naam, "levens": 3}
    return speler

noor = maak_speler("Noor")
daan = maak_speler("Daan")
yara = maak_speler("Yara")
```

Ook goed: `return {"naam": naam, "levens": 3}` op één regel. De sleutels staan nu op één plek. Elke speler die met deze functie wordt gemaakt, heeft dezelfde sleutels.

**d.** (I) Ze krijgen allebei een speler als eerste (en enige) parameter, en doen iets met de gegevens van die ene speler. Het zijn functies van een speler. `maak_speler` hoort er ook bij: die maakt een speler.

## Opdracht 1

**a.** (T1)

```python
    def leeft(self):
        return self.levens > 0
```

Ook goed is een versie met `if` en `else` die `True` of `False` teruggeeft. De vergelijking `self.levens > 0` is zelf al `True` of `False`.

**b.** (T1)

```python
    def genees(self, aantal):
        self.levens = self.levens + aantal
```

Veelgemaakte fouten: `self` vergeten als eerste parameter (`def genees(aantal):`), `levens` zonder `self.` ervoor, of `self.levens = aantal` (dan worden de levens vervangen en niet opgeteld).

**c.** (T1)

```text
6 2
True
```

De kaart van `noor`: 3, na twee keer `raak` 1, na `genees(5)` 6. De kaart van `daan`: 3, na één keer `raak` 2. `daan.leeft()` geeft `True`, want 2 is groter dan 0.

Veelgemaakte fouten: `6 3` (vergeten dat `daan.raak()` de kaart van daan verandert) en `5 2` (`genees(5)` gelezen als "zet de levens op 5").

## Opdracht 2

**a.** (T1) Twee objecten. Na regel 14:

| naamkaartje | klasse | naam | soort | honger |
| --- | --- | --- | --- | --- |
| `bo` | Huisdier | "Bo" | "hond" | 5 |
| `mik` | Huisdier | "Mik" | "kat" | 5 |

**b.** (T1)

```text
Bo is een hond met honger 1
Mik is een kat met honger 3
```

Bo eet twee keer: 5, 3, 1. Mik eet één keer: 5, 3.

**c.** (T1) Het object van `mik`: op regel 17 staat `mik` voor de punt.

**d.** (I) `__init__` van `Huisdier` heeft naast `self` twee parameters, `naam` en `soort`. Er is maar één waarde meegegeven, dus `soort` krijgt geen waarde. Python maakt het object dan niet.

Dit is handiger dan bij Yara, omdat de fout nu meteen komt op de regel waar hij is gemaakt. Bij de dictionary ging het maken goed en kwam de melding pas later, op een andere regel. Een huisdier zonder soort kan niet eens ontstaan.

## Opdracht 3

**a.** (T2) en **b.** (T2)

```python
class Rekening:
    def __init__(self, eigenaar):
        self.eigenaar = eigenaar
        self.saldo = 0

    def stort(self, bedrag):
        self.saldo = self.saldo + bedrag

    def neem_op(self, bedrag):
        if bedrag <= self.saldo:
            self.saldo = self.saldo - bedrag
        else:
            print("Te weinig saldo")
```

De uitvoer van de test bij a is `50`. De uitvoer van de test bij b:

```text
30
Te weinig saldo
30
```

Veelgemaakte fouten:

- `def stort(bedrag):` zonder `self`. De melding is dan `TypeError: Rekening.stort() takes 1 positional argument but 2 were given`. Die twee zijn het object voor de punt en de 50.
- `saldo` zonder `self.` ervoor. Dan zoekt Python een gewoon vakje `saldo` in het kader van de methode en vindt er geen (`NameError`, of `UnboundLocalError` als de naam ook links van de `=` staat).
- `self.saldo = 0` vergeten in `__init__`. Dan geeft de eerste `stort` een `AttributeError: 'Rekening' object has no attribute 'saldo'`.
- De vergelijking `bedrag < self.saldo`: dan kun je niet precies je hele saldo opnemen.

**c.** (T1)

```python
    def overzicht(self):
        print("Rekening van", self.eigenaar + ":", self.saldo, "euro")
```

```python
tweede = Rekening("Yara")
tweede.stort(10)
print(rekening.saldo, tweede.saldo)
rekening.overzicht()
```

```text
30 10
Rekening van Sam: 30 euro
```

Elk object heeft zijn eigen `saldo`. De dubbele punt plak je met `+` aan de naam vast; met een komma zou er een spatie voor komen.

## Opdracht 4

**a.** (T2), **b.** (T2), **c.** (T1) en **d.** (T1).

```python
class Nummer:
    def __init__(self, titel, artiest, seconden):
        self.titel = titel
        self.artiest = artiest
        self.seconden = seconden

    def minuten(self):
        return self.seconden // 60

    def toon(self):
        print(self.titel, "van", self.artiest, "duurt", self.minuten(), "minuten")

nummers = [
    Nummer("Zomerregen", "De Kust", 215),
    Nummer("Nachtbus", "Lijn 9", 187),
    Nummer("Open raam", "De Kust", 262)
]

for nummer in nummers:
    nummer.toon()

totaal = 0
for nummer in nummers:
    totaal = totaal + nummer.seconden
print(totaal)
```

```text
Zomerregen van De Kust duurt 3 minuten
Nachtbus van Lijn 9 duurt 3 minuten
Open raam van De Kust duurt 4 minuten
664
```

In `toon` roept het object een eigen methode aan: `self.minuten()`. Wie daar `minuten()` zonder `self.` schrijft, krijgt een `NameError`. Wie de haakjes vergeet (`self.minuten`), krijgt geen getal maar een regel met `<bound method ...>`.

De lus is dezelfde als in D1.17. Het verschil: `nummer["titel"]` is `nummer.titel` geworden, en het object kan zelf iets doen (`nummer.toon()`).

## Opdracht 5

**a.** (I)

1. Nee. Er komt `-10` op het scherm. Python verbiedt niemand om een attribuut van buiten de klasse te veranderen.
2. `-2`: 3 min 5.
3. De aangepaste methode staat hieronder. De regel "nooit onder 0" staat nu op één plek. Iedereen die `raak` aanroept, houdt zich er vanzelf aan. Zonder methode moet elke plek in het programma die een leven afhaalt, zelf aan de regel denken.
4. Buiten de klasse verander je een attribuut niet rechtstreeks. Je gebruikt de methoden. Het is een afspraak: Python dwingt hem niet af.

```python
    def raak(self):
        if self.levens > 0:
            self.levens = self.levens - 1
```

**b.** (I) Er komt `3` op het scherm. `noor.leven = 2` maakt stil een nieuw attribuut `leven` op de kaart van noor. Het attribuut `levens` blijft 3. Dat is dezelfde soort fout als bij Yara: een toekenning aan een naam die nog niet bestaat, maakt die naam aan.

Een klasse beschermt tegen een object dat scheef wordt gemaakt: `__init__` geeft elk object dezelfde attributen, en wie een waarde vergeet, krijgt meteen een melding. Een klasse beschermt niet tegen een tikfout in een toekenning aan een attribuut. Lezen van een attribuut dat niet bestaat geeft wel een melding (`AttributeError`), net als een `KeyError` bij een dictionary.

**c.** (T2) Zonder `__str__` print Python iets als `<__main__.Speler object at 0x7f41...>`: de klasse en de plek in het geheugen. Met `__str__` komt er `Noor (3 levens)`.

`print` vraagt het object om een tekst, en Python roept daarvoor `__str__` aan. De andere methode die Python zelf aanroept is `__init__`. Aan de twee streepjes voor en na de naam zie je dat een methode zo'n vaste rol heeft.

## Opdracht 6

**a.** (T2) en **b.** (T1)

```python
import random

class Dobbelsteen:
    def __init__(self, zijden):
        self.zijden = zijden
        self.worpen = 0

    def gooi(self):
        self.worpen = self.worpen + 1
        return random.randint(1, self.zijden)

zes = Dobbelsteen(6)
twintig = Dobbelsteen(20)
print(zes.gooi())
print(zes.gooi())
print(twintig.gooi())
print(zes.worpen, twintig.worpen)
```

De eerste drie regels van de uitvoer zijn elke keer anders. De laatste regel is altijd `2 1`.

**c.** (I) Elke dobbelsteen telt zijn eigen worpen. Met gewone variabelen heb je er voor elke dobbelsteen een nodig (`worpen_zes`, `worpen_twintig`, ...), en moet je bij elke worp zelf de goede ophogen. Met tien dobbelstenen zijn dat tien variabelen en tien plekken waar het mis kan gaan. Als attribuut hoort de teller bij het object en houdt `gooi` hem zelf bij.

## Opdracht 7

(T2)

```python
class Speler:
    def __init__(self, naam):
        self.naam = naam
        self.rugzak = []

    def pak(self, voorwerp):
        self.rugzak.append(voorwerp)

    def toon(self):
        print(self.naam, "heeft", len(self.rugzak), "voorwerpen:")
        for voorwerp in self.rugzak:
            print("-", voorwerp)

noor = Speler("Noor")
daan = Speler("Daan")
noor.pak("touw")
noor.pak("lamp")
noor.toon()
daan.toon()
```

```text
Noor heeft 2 voorwerpen:
- touw
- lamp
Daan heeft 0 voorwerpen:
```

Elke speler krijgt in `__init__` een eigen lege lijst. Daarom blijft de rugzak van Daan leeg.

## Exit-ticket

1. (T1, doel 1) `bo = Hond("Bo")`. Veelgemaakte fouten: `bo = Hond(self, "Bo")` (de leerling geeft `self` zelf mee) en `bo = Hond.__init__("Bo")` (de leerling roept de maker zelf aan).
2. (T1, doel 2) `self.trucs = self.trucs + 1`. Bij `bo.leer()` is `self` het object van `bo`: het object voor de punt. Veelgemaakte fouten: `trucs = trucs + 1` zonder `self.`, en "self is de klasse Hond".
3. (T1, doel 3) `0`. `mik` is een ander object met een eigen attribuut `trucs`. De twee aanroepen veranderen alleen de kaart van `bo`. Veelgemaakte fout: 2 (de leerling denkt dat alle honden één teller delen).
4. Eigen antwoord, geen label.
