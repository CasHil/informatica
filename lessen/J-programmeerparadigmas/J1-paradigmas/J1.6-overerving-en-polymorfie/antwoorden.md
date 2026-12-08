# Antwoorden J1.6: Overerving en polymorfie

Alle code is uitgevoerd met Python 3.13; de foutmeldingen zijn die van 3.11 en nieuwer.

## Ophaalvraag (slide 2)

(T1) Antwoord C: `False 130`. Na `storten(30)` is het saldo 130; `opnemen(200)` is meer dan 130, dus `False` en het saldo blijft 130. Veelgemaakte fouten: A (de controle vergeten), B (de storting vergeten), D (de 200 erbij tellen).

## Ontdekken

**a.** (T1) De methode `opnemen`. De regel `if bedrag > self.saldo:` wordt `if self.saldo - bedrag < -100:`. Alles wat daarna komt kan hetzelfde blijven.

**b.** (T1) Ook `opnemen`. De regel wordt `if bedrag > 50 or bedrag > self.saldo:`.

**c.** (T1) Twee van de drie methoden: `__init__` en `storten`.

**d.** (I) Op drie plekken. Als je er één vergeet, gedraagt die soort rekening zich anders dan de andere twee, terwijl de bank dat niet wil. Dat is het nadeel van kopiëren.

## Opdracht 1

**a.** (T1) `class Bonusrekening(Rekening):`

**b.** (T1) `self.saldo = self.saldo + bedrag + bedrag // 10`

**c.** (T1) 133: 100 + 30 + 30 // 10 = 100 + 30 + 3. Veelgemaakte fouten: 130 (de eigen `storten` van de subklasse niet gebruikt), 100 (de storting niet gezien), 163 (10 procent van 100 in plaats van van 30).

## Opdracht 2

(T1)

| aanroep | klasse waar de methode staat | uitkomst |
| --- | --- | --- |
| `Bonusrekening("Yara", 0)` | Rekening (`__init__`) | saldo van y: 0 |
| `y.storten(50)` | Bonusrekening | saldo van y: 55 (0 + 50 + 5) |
| `y.opnemen(10)` | Rekening | geeft `True`, saldo van y: 45 |
| `Spaarrekening("Daan", 200)` en `daan.storten(10)` | Rekening (`__init__` en `storten`) | saldo van daan: 210 |
| `daan.opnemen(60)` | Spaarrekening | geeft `False` (60 is meer dan 50), saldo van daan: 210 |

Veelgemaakte fout: `y.opnemen(10)` bij Bonusrekening zoeken: die klasse heeft geen eigen `opnemen`, dus Python gaat naar Rekening.

## Opdracht 3

**a.** (T1) `TypeError: Betaalrekening() takes no arguments`. Achter de klassenaam ontbreekt `(Rekening)`. Zonder de bovenklasse heeft de klasse geen `__init__` en zijn er dus geen parameters. Goed: `class Betaalrekening(Rekening):`.

**b.** (T2) `False`. Er had `True` moeten staan: 20 - 100 is -80, niet onder -100. Python geeft geen foutmelding, want `opnemen` bestaat gewoon in de bovenklasse `Rekening`, en die wordt uitgevoerd omdat de subklasse geen methode met precies die naam heeft: 100 is meer dan 20, dus `False`. Een typfout in de naam geeft dus geen overschrijving en geen fout.

**c.** (I) `AttributeError: 'SpaarKapot' object has no attribute 'saldo'`. De `__init__` van de subklasse overschrijft die van `Rekening`, en zet alleen `rente`. `saldo` wordt nooit gezet. Wat er mist: `super().__init__(eigenaar, saldo)` als eerste regel.

## Opdracht 4

(T2) Uitvoer:

```
60 Sam True 20
60 Noor True 20
60 Daan False 80
60 Yara False 80
150 Sam False 80
150 Noor True -70
150 Daan False 80
150 Yara False 80
```

De lus hoefde niet te veranderen: dezelfde aanroep `r.opnemen(bedrag)` werkt voor elke soort. De `Jeugdrekening`:

```python
class Jeugdrekening(Rekening):
    def opnemen(self, bedrag):
        if bedrag > 20 or bedrag > self.saldo:
            return False
        self.saldo = self.saldo - bedrag
        return True
```

## Opdracht 5

**a.** (T2)

```python
class Spaarrekening(Rekening):
    def __init__(self, eigenaar, saldo, rente):
        super().__init__(eigenaar, saldo)
        self.rente = rente

    def rente_bijschrijven(self):
        self.saldo = self.saldo + self.saldo * self.rente // 100
```

**b.** (T2)

```
210
True 200
```

200 + 200 * 5 // 100 = 200 + 10 = 210. `opnemen(10)` is `True` en het saldo wordt 200. Deze Spaarrekening is die van opdracht 2 met zijn eigen `opnemen`: 10 is niet meer dan 50 en niet meer dan 210, dus het mag. Alleen `__init__` en `rente_bijschrijven` staan in de klasse van 5a erbij; `opnemen` blijft zoals in opdracht 2.

## Opdracht 6

**a.** (I) In de `if`-versie moet je in `opnemen` een `elif` bijschrijven en alle plaatsen waar `soort` wordt gecontroleerd nalopen (hier één methode, maar bij meer methoden is het elke methode). In de versie met subklassen schrijf je een nieuwe subklasse en pas je niets aan wat er al staat. De lus bij de aanroep verandert in beide gevallen niet, maar alleen bij subklassen blijft de bestaande code onaangeroerd.

**b.** (I) Bijvoorbeeld: als er maar twee soorten zijn die nooit veranderen, en het verschil één regel is, kan één klasse met een `if` korter en overzichtelijker zijn. Of: als je alle soorten bij elkaar wilt zien om te vergelijken. Overerving loont bij veel soorten die nog groeien, of als elke soort meerdere methoden anders doet.

## Opdracht 7

(T2)

```python
class Dier:
    def geluid(self):
        return "..."

class Hond(Dier):
    def geluid(self):
        return "Woef"

class Kat(Dier):
    def geluid(self):
        return "Miauw"
```

`[d.geluid() for d in [Dier(), Hond(), Kat()]]` geeft `['...', 'Woef', 'Miauw']`.

## Exit-ticket (slide 15)

1. (T1, doel 2) `k.storten(20)` geeft niets terug (er staat geen `return` in `storten`), en `k.saldo` is daarna 120. De methode komt uit `Rekening`. Veelgemaakte fouten: een foutmelding (de leerling zoekt `storten` alleen in `Kluisrekening`), 20 of 100 in `k.saldo`, of `True` als terugkeerwaarde.
2. (T1, doel 2) `k.opnemen(5)` geeft `False`. Python voert de `opnemen` van Kluisrekening uit, want die zoekt hij eerst: in de klasse van het object. Veelgemaakte fout: `True`, met de `opnemen` van `Rekening` als methode (de bovenklasse wint volgens de leerling).
3. (R, doel 3) Polymorfie: dezelfde aanroep op objecten van verschillende soorten, en elk object doet wat bij zijn eigen soort hoort.
4. Vrije vraag (geen label).
