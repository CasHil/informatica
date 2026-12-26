# Antwoorden J1.6: Overerving en polymorfie: klassen uitbreiden

Alle code is uitgevoerd met Python 3.15; de foutmeldingen zijn die van 3.11 en nieuwer.

## Ophaalvraag (slide 2)

(T1) Antwoord C: `False 130`. Na `storten(30)` is het saldo 130; `opnemen(200)` is meer dan 130, dus `False` en het saldo blijft 130. Veelgemaakte fouten: A (de controle vergeten), B (de storting vergeten), D (de 200 erbij tellen).

## Ontdekken

**a.** (T1) De regel `if bedrag > self.saldo:` in `opnemen` wordt `if self.saldo - bedrag < -100:`. De rest blijft hetzelfde.

**b.** (T1) Weer die regel in `opnemen`. Hij wordt `if bedrag > 50 or bedrag > self.saldo:`.

**c.** (T1) Twee van de drie: `__init__` en `storten`.

**d.** (I) Op drie plekken. Vergeet je er één, dan accepteert die soort rekening nog steeds een bedrag onder 0, terwijl de bank dat niet wil. Dat is het nadeel van kopiëren.

## Opdracht 1

**a.** (T1) `False` en `20`. Het saldo na de opname zou 20 - 150 = -130 zijn, en dat is onder -100. Dus de opname mislukt en het saldo blijft 20. Veelgemaakte fout: `True` en `-130` (de grens van -100 niet gelezen).

**b.** (T1) Zet de grens op -130 of lager, bijvoorbeeld `< -150`. Dan lukt de opname: het programma print `True` en `-130`. Veelgemaakte fout: het getal 150 in het programma aanpassen in plaats van de grens in de klasse.

**c.** (T1) `class Bonusrekening(Rekening):`

**d.** (T1) `self.saldo = self.saldo + bedrag + bedrag // 10`

**e.** (T1) 133: 100 + 30 + 30 // 10 = 100 + 30 + 3.

Veelgemaakte fouten: 130 (de eigen `storten` van de subklasse niet gebruikt), 100 (de storting niet gezien) en 163 (10 procent van 100 in plaats van van 30).

## Opdracht 2

(T1)

| regel | klasse waar de methode staat | uitkomst |
| --- | --- | --- |
| `y = Bonusrekening("Yara", 0)` | Rekening (`__init__`) | saldo van y: 0 |
| `y.storten(50)` | Bonusrekening | saldo van y: 55 (0 + 50 + 5) |
| `y.opnemen(10)` | Rekening | geeft `True`, saldo van y: 45 |
| `daan = Spaarrekening("Daan", 200)` en `daan.storten(10)` | Rekening (`__init__` en `storten`) | saldo van daan: 210 |
| `daan.opnemen(60)` | Spaarrekening | geeft `False` (60 is meer dan 50), saldo van daan: 210 |

Veelgemaakte fout: Bonusrekening noemen bij `y.opnemen(10)`. Die klasse heeft geen eigen `opnemen`, dus Python gaat naar Rekening.

## Opdracht 3

**a.** (T1) `TypeError: Betaalrekening() takes no arguments`. Achter de klassenaam ontbreekt `(Rekening)`. Zonder de bovenklasse heeft de klasse geen `__init__` en zijn er dus geen parameters. Goed: `class Betaalrekening(Rekening):`.

**b.** (T2) `False`. Python geeft geen foutmelding, want `opnemen` bestaat gewoon in de bovenklasse `Rekening`. De subklasse heeft geen methode met precies die naam, dus Python voert die van `Rekening` uit: 100 is meer dan 20, dus `False`. Met de goede naam had er `True` gestaan (20 - 100 is -80, niet onder -100).

**c.** (I) `AttributeError: 'SpaarKapot' object has no attribute 'saldo'`. De `__init__` van de subklasse overschrijft die van `Rekening`, en zet alleen `rente`. `saldo` wordt nooit gezet. De ontbrekende regel: `super().__init__(eigenaar, saldo)`, als eerste regel van `__init__`.

## Opdracht 4

**a.** (T2)

```python
class Jeugdrekening(Rekening):
    def opnemen(self, bedrag):
        if bedrag > 20 or bedrag > self.saldo:
            return False
        self.saldo = self.saldo - bedrag
        return True
```

**b.** (T2)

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

**c.** (I) Nee. Dezelfde aanroep `r.opnemen(bedrag)` werkt voor elke soort: elk object voert zijn eigen `opnemen` uit. Dat is polymorfie.

**d.** (T2) `True` en `False`. Python vindt `leeghalen` in `Rekening`. Bij Sam voert `self.opnemen` de methode van `Rekening` uit. Bij Daan is `self` een Spaarrekening, dus Python voert haar eigen `opnemen` uit: 80 is meer dan 50. Veelgemaakte fout: twee keer `True`, omdat `leeghalen` in `Rekening` staat.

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

200 + 200 * 5 // 100 = 200 + 10 = 210. Daarna voert Python de eigen `opnemen` van Spaarrekening uit: 10 is niet meer dan 50 en niet meer dan 210, dus `True`, en het saldo wordt 200.

## Opdracht 6

**a.** (I) In deze versie schrijf je een `elif` bij in `opnemen`, en loop je elke methode na die naar `soort` kijkt. In de versie met subklassen schrijf je alleen een nieuwe subklasse en blijft de bestaande code zoals hij is.

**b.** (I) Bijvoorbeeld: als er maar twee soorten zijn die nooit veranderen, en het verschil één regel is, kan één klasse met een `if` korter en overzichtelijker zijn. Of: als je alle soorten bij elkaar wilt zien om te vergelijken. Overerving loont bij veel soorten die nog groeien, of als elke soort meerdere methoden anders doet.

## Opdracht 7

**a.** (T2)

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

**b.** (T1) Drie regels: `...`, `Woef` en `Miauw`.

**c.** (I)

```python
class Puppy(Hond):
    def geluid(self):
        return super().geluid() + " " + super().geluid()
```

Nu zegt de puppy `Woef Woef`. Zegt `Hond` voortaan `"Waf"`, dan zegt de puppy vanzelf `Waf Waf`. Zij erft ook die wijziging.

## Exit-ticket (slide 15)

1. (T2, doel 1)

   ```python
   class Kluisrekening(Rekening):
       def opnemen(self, bedrag):
           return False
   ```

   Veelgemaakte fouten: `(Rekening)` vergeten, `self` vergeten, of `__init__` en `storten` overtypen.
2. (T1, doel 2) `k.saldo` is 120. `storten` staat in `Rekening`, `opnemen` in `Kluisrekening`. Veelgemaakte fouten: 115 (de `opnemen` van `Rekening` gebruikt) en 100 (de storting niet gezien).
3. (R, doel 3) Polymorfie: dezelfde aanroep op objecten van verschillende soorten, en elk object doet wat bij zijn eigen soort hoort.
4. Vrije vraag (geen label).
