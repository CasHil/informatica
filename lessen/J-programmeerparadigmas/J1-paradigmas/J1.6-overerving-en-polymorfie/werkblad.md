# Werkblad J1.6: Overerving en polymorfie: klassen uitbreiden

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leert slim omgaan met code die bijna hetzelfde is.

Je werkt met de klasse `Rekening` uit de vorige les.

```python
class Rekening:
    def __init__(self, eigenaar, saldo):
        self.eigenaar = eigenaar
        self.saldo = saldo

    def storten(self, bedrag):
        self.saldo = self.saldo + bedrag

    def opnemen(self, bedrag):
        if bedrag > self.saldo:
            return False
        self.saldo = self.saldo - bedrag
        return True
```

## Ontdekken: wat verander je in een kopie?

**a.** Een Betaalrekening mag tot 100 euro onder nul staan. Je maakt een kopie van `Rekening` met de naam `Betaalrekening`. Welke regel verander je, en hoe wordt hij?

**b.** Bij een Spaarrekening mag je per keer hoogstens 50 euro opnemen. Welke regel verander je nu, en hoe wordt hij?

**c.** Hoeveel methoden blijven in beide kopieën precies hetzelfde?

**d.** De bank wil dat `storten` voortaan een bedrag onder 0 weigert. Je hebt drie klassen: Rekening, Betaalrekening en Spaarrekening. Op hoeveel plekken moet je de code aanpassen? En wat gaat er mis als je er één vergeet?

## Opdracht 1: voorspel, pas aan en schrijf de Bonusrekening

**a.** Een Betaalrekening mag tot 100 euro onder nul staan. Voorspel wat dit programma print.

```python
class Betaalrekening(Rekening):
    def opnemen(self, bedrag):
        if self.saldo - bedrag < -100:
            return False
        self.saldo = self.saldo - bedrag
        return True

noor = Betaalrekening("Noor", 20)
print(noor.opnemen(150))
print(noor.saldo)
```

Antwoord: ........

**b.** Verander één getal in de klasse `Betaalrekening`, zodat de opname van 150 wel lukt. Wat print het programma dan?

Antwoord: ........

Een Bonusrekening is een Rekening, maar krijgt bij elke storting 10 procent erbij, naar beneden afgerond (`bedrag // 10`). Alleen `storten` is anders.

```python
class ........(........):
    def storten(self, bedrag):
        self.saldo = ........
```

**c.** Vul de kop in: hoe heet de klasse, en van welke klasse erft hij?

**d.** Vul de regel in `storten` in.

**e.** Wat print dit programma? Schrijf het op voordat je gaat kijken.

```python
yara = Bonusrekening("Yara", 100)
yara.storten(30)
print(yara.saldo)
```

Antwoord: ........

## Opdracht 2: in welke klasse vindt Python de methode?

```python
class Betaalrekening(Rekening):
    def opnemen(self, bedrag):
        if self.saldo - bedrag < -100:
            return False
        self.saldo = self.saldo - bedrag
        return True

class Spaarrekening(Rekening):
    def opnemen(self, bedrag):
        if bedrag > 50 or bedrag > self.saldo:
            return False
        self.saldo = self.saldo - bedrag
        return True

class Bonusrekening(Rekening):
    def storten(self, bedrag):
        self.saldo = self.saldo + bedrag + bedrag // 10
```

Dit programma draait van boven naar beneden:

```python
y = Bonusrekening("Yara", 0)
y.storten(50)
y.opnemen(10)
daan = Spaarrekening("Daan", 200)
daan.storten(10)
daan.opnemen(60)
```

Vul de tabel in. Schrijf per regel op in welke klasse Python de methode vindt, en wat de uitkomst is.

| regel | klasse waar de methode staat | uitkomst |
| --- | --- | --- |
| `y = Bonusrekening("Yara", 0)` | | saldo van y: |
| `y.storten(50)` | | saldo van y: |
| `y.opnemen(10)` | | geeft terug: ......, saldo van y: |
| `daan = Spaarrekening("Daan", 200)` en `daan.storten(10)` | | saldo van daan: |
| `daan.opnemen(60)` | | geeft terug: ......, saldo van daan: |

## Opdracht 3: zoek de fout

**a.** Dit programma geeft een foutmelding. Typ het over als je niet zeker weet wat Python zegt.

```python
class Betaalrekening:
    def opnemen(self, bedrag):
        if self.saldo - bedrag < -100:
            return False
        self.saldo = self.saldo - bedrag
        return True

noor = Betaalrekening("Noor", 20)
```

Welke foutmelding krijg je? En wat ontbreekt er achter de naam van de klasse?

**b.** In deze klasse staat een typfout in de naam van de methode.

```python
class Betaalrekening(Rekening):
    def opnemn(self, bedrag):
        if self.saldo - bedrag < -100:
            return False
        self.saldo = self.saldo - bedrag
        return True

noor = Betaalrekening("Noor", 20)
print(noor.opnemen(100))
```

Wat print dit programma? En waarom geeft Python geen foutmelding?

> **Zo roep je de bovenklasse aan.** Een eigen `__init__` vervangt die van `Rekening`. Zet daarom als eerste regel `super().__init__(eigenaar, saldo)`: dan vult `Rekening` de eigenaar en het saldo in.

**c.** (verdieping) Een klasgenoot wil een spaarrekening met een eigen rente.

```python
class SpaarKapot(Rekening):
    def __init__(self, eigenaar, saldo, rente):
        self.rente = rente

s = SpaarKapot("Daan", 200, 5)
s.storten(10)
```

Welke foutmelding krijg je, en waarom? Schrijf de regel op die de klasse mist.

## Opdracht 4: voeg een Jeugdrekening toe

Hiervoor heb je een computer nodig. Typ `Rekening`, `Betaalrekening` en `Spaarrekening` over.

**a.** Schrijf de klasse `Jeugdrekening`. Daarmee mag je per keer hoogstens 20 euro opnemen.

**b.** Wat print deze lus? Schrijf eerst je voorspelling op. Voer de code daarna uit en controleer.

```python
for bedrag in [60, 150]:
    for r in [Rekening("Sam", 80), Betaalrekening("Noor", 80),
              Spaarrekening("Daan", 80), Jeugdrekening("Yara", 80)]:
        print(bedrag, r.eigenaar, r.opnemen(bedrag), r.saldo)
```

**c.** Moest je de lus aanpassen toen je de `Jeugdrekening` toevoegde? Leg uit waarom.

**d.** Zet in `Rekening` de methode `leeghalen(self)`, met één regel: `return self.opnemen(self.saldo)`. Wat geeft `Rekening("Sam", 80).leeghalen()`, en wat geeft `Spaarrekening("Daan", 80).leeghalen()`? Welke `opnemen` voert Python uit?

## Opdracht 5: geef de spaarrekening rente (verdieping)

De `Spaarrekening` uit opdracht 2 houdt zijn eigen `opnemen` en krijgt er een `rente` in procenten bij. De methode `rente_bijschrijven` telt `saldo * rente // 100` bij het saldo op.

**a.** Schrijf de nieuwe `__init__` (met drie parameters na `self`; zie het kader bij opdracht 3c) en de methode `rente_bijschrijven`.

**b.** Wat print dit programma?

```python
s = Spaarrekening("Daan", 200, 5)
s.rente_bijschrijven()
print(s.saldo)
print(s.opnemen(10), s.saldo)
```

## Opdracht 6: overerving of een `if`? (verdieping)

Een collega schrijft het zonder subklassen:

```python
class Rekening:
    def __init__(self, soort, eigenaar, saldo):
        self.soort = soort
        self.eigenaar = eigenaar
        self.saldo = saldo

    def opnemen(self, bedrag):
        if self.soort == "betaal":
            grens = -100
        elif self.soort == "spaar" and bedrag > 50:
            return False
        else:
            grens = 0
        if self.saldo - bedrag < grens:
            return False
        self.saldo = self.saldo - bedrag
        return True
```

**a.** Er komt een vierde soort rekening bij. Wat moet je in deze versie aanpassen? En wat in de versie met subklassen?

**b.** Noem een situatie waarin je deze versie met `if` beter vindt.

## Opdracht 7: dieren die geluid maken (extra)

**a.** Schrijf de klassen `Dier`, `Hond` en `Kat`. `Dier` heeft een methode `geluid` die `"..."` teruggeeft. `Hond` en `Kat` erven van `Dier`; bij `Hond` geeft `geluid` `"Woef"` terug, bij `Kat` `"Miauw"`.

**b.** Wat print dit programma?

```python
for d in [Dier(), Hond(), Kat()]:
    print(d.geluid())
```

**c.** Een `Puppy` is een `Hond` die alles twee keer zegt. Schrijf de klasse zonder het woord `"Woef"` te typen. Met `super().geluid()` vraag je het geluid van de bovenklasse op. Wat hoor je van de puppy als `Hond` voortaan `"Waf"` zegt?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Reken eerst 20 min 150 uit. Is dat onder -100?
- **Opdracht 1, hint 2.** Bij c: kijk hoe de eerste regel van `class Betaalrekening(Rekening):` is opgebouwd.
- **Opdracht 1, hint 3.** Bij d: kijk naar `storten` in `Rekening`. Wat krijgt deze rekening extra?
- **Opdracht 2, hint 1.** Kijk eerst in de klasse van het object. Staat de methode daar niet?
- **Opdracht 2, hint 2.** `Bonusrekening` heeft geen `__init__`. Dus die komt uit `Rekening`.
- **Opdracht 3, hint 1.** Vergelijk de eerste regel van de klasse met die uit opdracht 1.
- **Opdracht 3, hint 2.** Bij b: lees de naam van de methode letter voor letter.
- **Opdracht 3, hint 3.** Bij c: welke regel zet `self.saldo`? Wordt die nog uitgevoerd?
- **Opdracht 4, hint 1.** Kijk naar `Spaarrekening`. Welk getal moet anders?
- **Opdracht 4, hint 2.** Bij d: wie is `self`? Begin bij die klasse te zoeken.
- **Opdracht 5, hint 1.** Begin je `__init__` met `super().__init__(eigenaar, saldo)`.
- **Opdracht 6, hint 1.** Tel in beide versies welke bestaande regels je moet openen.
- **Opdracht 7, hint 1.** `Hond` begint met `class Hond(Dier):` en heeft een eigen `geluid`.
- **Opdracht 7, hint 2.** Bij c: hoe kom je in `Puppy` aan het geluid van `Hond` zonder het te typen?
