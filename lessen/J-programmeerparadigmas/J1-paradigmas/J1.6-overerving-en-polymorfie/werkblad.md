# Werkblad J1.6: Overerving en polymorfie

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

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

## Ontdekken: een nieuwe soort rekening

**a.** (schrijven) Een Betaalrekening mag tot 100 euro negatief staan. Je maakt een kopie van `Rekening` en noemt hem `Betaalrekening`. Welke methode moet je veranderen? Welke regel in die methode? Schrijf de nieuwe regel op.

**b.** (schrijven) Een Spaarrekening mag per keer hoogstens 50 euro opnemen. Welke methode verander je, en wat wordt de regel met `if`?

**c.** (uitleggen) Hoeveel methoden blijven in beide gevallen precies hetzelfde?

**d.** (uitleggen) De bank besluit dat `storten` voortaan een bedrag onder 0 moet weigeren. Op hoeveel plekken moet je dan code aanpassen als je drie kopieën hebt (Rekening, Betaalrekening, Spaarrekening)? Wat gaat er mis als je er één vergeet?

## Opdracht 1: samen schrijven (Bonusrekening)

Een Bonusrekening is een Rekening, maar krijgt bij elke storting 10 procent erbij, naar beneden afgerond (`bedrag // 10`). Alleen `storten` is anders.

```python
class ........(........):
    def storten(self, bedrag):
        self.saldo = ........
```

**a.** (schrijven) Vul de kop in: hoe heet de klasse en van welke klasse erft hij?

**b.** (schrijven) Vul de regel in `storten` in.

**c.** (traceren) Wat staat er op het scherm na dit programma? Schrijf eerst op, voordat je gaat kijken.

```python
yara = Bonusrekening("Yara", 100)
yara.storten(30)
print(yara.saldo)
```

Antwoord: ........

## Opdracht 2: waar zoekt Python?

De klassen:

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

(traceren) Vul in. Per aanroep: in welke klasse vindt Python de methode, en wat is de uitkomst? De objecten staan na elkaar in dit programma, dus het saldo gaat door.

```python
y = Bonusrekening("Yara", 0)
y.storten(50)
y.opnemen(10)
daan = Spaarrekening("Daan", 200)
daan.storten(10)
daan.opnemen(60)
```

| aanroep | klasse waar de methode staat | uitkomst |
| --- | --- | --- |
| `Bonusrekening("Yara", 0)` | | saldo van y: |
| `y.storten(50)` | | saldo van y: |
| `y.opnemen(10)` | | geeft terug, saldo van y: |
| `Spaarrekening("Daan", 200)` en `daan.storten(10)` | | saldo van daan: |
| `daan.opnemen(60)` | | geeft terug, saldo van daan: |

## Opdracht 3: zoek de fout

**a.** (uitleggen) Dit programma geeft een foutmelding.

```python
class Betaalrekening:
    def opnemen(self, bedrag):
        if self.saldo - bedrag < -100:
            return False
        self.saldo = self.saldo - bedrag
        return True

noor = Betaalrekening("Noor", 20)
```

Welke foutmelding krijg je? Wat is er vergeten achter de klassenaam?

**b.** (traceren en uitleggen) Hier staat een typfout in de naam van een methode. Er komt geen foutmelding.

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

Wat staat er op het scherm? Wat had er moeten staan, als de methode goed heette? Waarom geeft Python geen foutmelding?

**c.** (uitleggen, verdieping) Een klasgenoot wil een Spaarrekening met een eigen rente.

```python
class SpaarKapot(Rekening):
    def __init__(self, eigenaar, saldo, rente):
        self.rente = rente

s = SpaarKapot("Daan", 200, 5)
s.storten(10)
```

Welke foutmelding krijg je, en waarom? Welke regel heeft de klasse nodig?

## Opdracht 4: zelf typen (computer)

(schrijven) Typ `Rekening`, `Betaalrekening` en `Spaarrekening`. Voeg een `Jeugdrekening` toe waarbij je per keer hoogstens 20 euro mag opnemen. Voer dan dit uit:

```python
for bedrag in [60, 150]:
    for r in [Rekening("Sam", 80), Betaalrekening("Noor", 80),
              Spaarrekening("Daan", 80), Jeugdrekening("Yara", 80)]:
        print(bedrag, r.eigenaar, r.opnemen(bedrag), r.saldo)
```

Schrijf eerst op wat je verwacht. Moest je de lus aanpassen toen je de `Jeugdrekening` toevoegde?

## Opdracht 5: een eigen attribuut (verdieping)

De `Spaarrekening` uit opdracht 2 krijgt een `rente` in procenten. De methode `rente_bijschrijven` zet `saldo * rente // 100` bij het saldo. Je hebt een `__init__` met drie parameters nodig, en je roept de `__init__` van `Rekening` aan met `super().__init__(eigenaar, saldo)`.

**a.** (schrijven) Schrijf de klasse (alleen `__init__` en `rente_bijschrijven`).

**b.** (traceren) Wat staat er na dit programma op het scherm?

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

**a.** (uitleggen) Wat moet je aanpassen als er een vierde soort bijkomt? Vergelijk met de versie met subklassen.

**b.** (uitleggen) Wanneer vind je dit `if`-programma toch beter? Noem een situatie.

## Opdracht 7: sneller klaar

(schrijven) Maak de klassen `Dier`, `Hond` en `Kat`. `Dier` heeft een methode `geluid` die `"..."` teruggeeft. `Hond` overschrijft hem met `"Woef"` en `Kat` met `"Miauw"`. Wat print `[d.geluid() for d in [Dier(), Hond(), Kat()]]`?

## Vragen aan jezelf

- Kan ik een subklasse schrijven en een methode overschrijven?
- Kan ik bij een aanroep zeggen in welke klasse Python de methode vindt?
- Kan ik in één zin uitleggen wat polymorfie is?
