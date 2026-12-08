# Werkblad J1.5: Objectgeoriënteerd: gegevens en gedrag samen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een kaart is een rekening met een eigenaar en een saldo. In dit werkblad werk je met deze klasse. Je hebt hem ook op het scherm gezien.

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

## Ontdekken: wie mag aan de kaart komen?

Noor heeft een kaart met saldo 20.

**a.** (uitleggen) In ronde 1 pakte de docent de kaart af en schreef -30 op. Noem twee dingen die zo mis kunnen gaan bij een echte bank.

**b.** (uitleggen) In ronde 2 mocht de docent alleen iets tegen Noor roepen. Noor beslist zelf. Vul in wat er op haar kaart staat.

| bericht | mag het? | saldo daarna |
| --- | --- | --- |
| Noor, stort 30 | | |
| Noor, neem 80 op | | |
| Noor, neem 15 op | | |

**c.** (uitleggen) Wie weet bij ronde 2 het saldo van Noor, en wie beslist of een opname mag?

## Opdracht 1: samen schrijven (Boek)

Een bibliotheek wil boeken bijhouden. Een boek heeft een titel en onthoudt of het is uitgeleend. Een boek lenen lukt alleen als het niet al is uitgeleend.

```python
class Boek:
    def __init__(self, titel):
        self.titel = ........
        self.uitgeleend = ........

    def uitlenen(self):
        ........
```

**a.** (schrijven) Vul `__init__` in. Een nieuw boek is niet uitgeleend.

**b.** (schrijven) Schrijf de methode `uitlenen`. Als het boek al is uitgeleend, geeft hij `False` terug. Anders wordt `uitgeleend` waar en geeft hij `True` terug.

**c.** (traceren) Wat staat er op het scherm na dit programma? Schrijf eerst op, voordat je gaat kijken.

```python
b = Boek("Max")
print(b.uitlenen(), b.uitlenen())
```

Antwoord: ........

## Opdracht 2: kaarten volgen (traceren)

Gebruik de klasse `Rekening` van het begin. Teken zo nodig twee kaarten naast elkaar.

```python
sam = Rekening("Sam", 100)
noor = Rekening("Noor", 20)
sam.storten(50)
noor.opnemen(30)
noor.storten(15)
sam.opnemen(150)
noor.opnemen(35)
```

Vul in na elke aanroep. Wat geeft de aanroep terug? Een methode die niets teruggeeft, laat je leeg.

| aanroep | geeft terug | saldo van sam | saldo van noor |
| --- | --- | --- | --- |
| begin | | 100 | 20 |
| `sam.storten(50)` | | | |
| `noor.opnemen(30)` | | | |
| `noor.storten(15)` | | | |
| `sam.opnemen(150)` | | | |
| `noor.opnemen(35)` | | | |

## Opdracht 3: zoek de fout

**a.** (uitleggen) Dit programma geeft een foutmelding.

```python
class Rekening:
    def __init__(self, eigenaar, saldo):
        self.eigenaar = eigenaar
        self.saldo = saldo

    def storten(self, bedrag):
        saldo = saldo + bedrag

sam = Rekening("Sam", 100)
sam.storten(30)
```

Welke foutmelding krijg je? Wat is er mis met `saldo = saldo + bedrag`? Schrijf de goede regel op.

**b.** (uitleggen) In deze klasse is `self` vergeten.

```python
class Rekening:
    def __init__(self, eigenaar, saldo):
        self.eigenaar = eigenaar
        self.saldo = saldo

    def storten(bedrag):
        self.saldo = self.saldo + bedrag

sam = Rekening("Sam", 100)
sam.storten(30)
```

Welke foutmelding krijg je? Hoeveel waarden geeft Python mee aan `storten`, en hoeveel parameters heeft de methode? Hoe maak je het goed?

**c.** (uitleggen, verdieping) Een klasgenoot schrijft `opnemen` zo:

```python
def opnemen(self, bedrag):
    if bedrag >= self.saldo:
        return False
    self.saldo = self.saldo - bedrag
    return True
```

Het programma lijkt te werken. Bedenk een aanroep waarbij het fout gaat: een rekening met saldo 20, en een bedrag. Wat zou er moeten gebeuren, en wat gebeurt er?

## Opdracht 4: zelf typen (schrijven, computer)

Typ de klasse `Rekening` van het begin in je editor. Test met:

```python
sam = Rekening("Sam", 100)
sam.storten(30)
print(sam.saldo)
print(sam.opnemen(200))
print(sam.opnemen(130))
print(sam.saldo)
```

Schrijf eerst op wat je verwacht en vergelijk dan met de uitvoer.

## Opdracht 5: overboeken (schrijven, verdieping)

Een methode kan ook met een tweede object werken. Schrijf `overboeken(self, ander, bedrag)` in de klasse `Rekening`: het bedrag gaat van deze rekening (`self`) naar de rekening `ander`. Lukt het niet omdat het saldo te laag is, dan verandert niets en geeft de methode `False` terug. Anders `True`. Hint: gebruik `opnemen` en `storten`, die kennen de regels al.

Wat staat er na dit programma op het scherm?

```python
sam = Rekening("Sam", 100)
noor = Rekening("Noor", 20)
print(sam.overboeken(noor, 30))
print(sam.saldo, noor.saldo)
print(sam.overboeken(noor, 100))
print(sam.saldo, noor.saldo)
```

## Opdracht 6: een eigen klasse ontwerpen (verdieping, computer)

Ontwerp de klasse `Thermostaat`. De thermostaat heeft een `instelling` (de gewenste temperatuur) die begint op 18. De methode `warmer` zet hem 1 omhoog, maar niet hoger dan 25. De methode `koeler` zet hem 1 omlaag, maar niet lager dan 10.

**a.** (schrijven) Schrijf de klasse. Test met tien keer `warmer()` en daarna twintig keer `koeler()`. Wat zijn de instellingen na die twee reeksen?

**b.** (traceren) Maak twee thermostaten. Roep bij één `warmer` aan. Wat is de instelling van de ander?

## Opdracht 7: sneller klaar (schrijven)

Geef elke `Rekening` een lijst `geschiedenis`. In `__init__` begint hij leeg (`[]`). Bij elke geslaagde storting of opname komt er een tupel achteraan, bijvoorbeeld `("storten", 30)`. Wat staat er na het programma van opdracht 2 in de geschiedenis van `noor`?

## Vragen aan jezelf

- Kan ik bij een aanroep zeggen welk object `self` is?
- Kan ik uitleggen wat `__init__` doet op het moment dat een object wordt gemaakt?
- Kan ik twee kenmerken van objectgeoriënteerd programmeren noemen en in code laten zien?
