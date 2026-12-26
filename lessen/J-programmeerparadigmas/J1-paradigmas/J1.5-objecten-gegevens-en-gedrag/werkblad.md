# Werkblad J1.5: Objectgeoriënteerd programmeren: gegevens en gedrag samen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leert een nieuwe manier om gegevens in een programma te bewaren.

## Ontdekken: wie mag aan de kaart komen?

Noor heeft een kaart met saldo 20.

**a.** In ronde 1 pakte de docent de kaart af en schreef -30 op. Noem twee dingen die zo mis kunnen gaan bij een echte bank.

**b.** In ronde 2 mocht de docent alleen iets tegen Noor roepen, en besliste Noor zelf. Vul in wat er op haar kaart staat.

| bericht | mag het? | saldo daarna |
| --- | --- | --- |
| Noor, stort 30 | | |
| Noor, neem 80 op | | |
| Noor, neem 15 op | | |

**c.** Wie weet in ronde 2 het saldo van Noor, en wie beslist of een opname mag?

In de rest van dit werkblad werk je met de klasse `Rekening`: een rekening met een eigenaar en een saldo.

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

> **Klasse en object.** Een **klasse** is de mal (een vorm, zoals een koekjesvorm), een **object** is één ding dat met de mal is gemaakt, zoals `sam = Rekening("Sam", 100)`. `__init__` vult een nieuw object met zijn gegevens. In een methode is `self` het object dat voor de punt staat: bij `sam.storten(30)` is `self` het object `sam`.

## Opdracht 1: voorspel, pas aan en schrijf de klasse Boek

**a.** Voorspel wat dit programma print, met de klasse `Rekening` hierboven.

```python
noor = Rekening("Noor", 20)
noor.storten(5)
print(noor.opnemen(10))
print(noor.saldo)
```

Antwoord: ........

**b.** Verander één getal in het programma van a, zodat de opname mislukt. Wat print het programma dan?

Antwoord: ........

Een bibliotheek wil boeken bijhouden. Een boek heeft een titel en onthoudt of het is uitgeleend. Een boek lenen lukt alleen als het niet al is uitgeleend.

```python
class Boek:
    def __init__(self, titel):
        self.titel = ........
        self.uitgeleend = ........

    def uitlenen(self):
        ........
```

**c.** Vul `__init__` in. Een nieuw boek is niet uitgeleend.

**d.** Schrijf de methode `uitlenen`. Is het boek al uitgeleend, dan geeft hij `False` terug. Anders wordt `uitgeleend` `True` en geeft hij `True` terug.

**e.** Voorspel wat dit programma print.

```python
b = Boek("Max")
print(b.uitlenen(), b.uitlenen())
```

Antwoord: ........

## Opdracht 2: volg twee rekeningen

Gebruik de klasse `Rekening` van vóór opdracht 1. Teken zo nodig twee kaarten naast elkaar.

```python
sam = Rekening("Sam", 100)
noor = Rekening("Noor", 20)
sam.storten(50)
noor.opnemen(30)
noor.storten(15)
sam.opnemen(150)
noor.opnemen(35)
```

Vul na elke aanroep in wat hij teruggeeft en wat de saldo's zijn. Geeft een methode niets terug, laat dat vak dan leeg.

| aanroep | geeft terug | saldo van sam | saldo van noor |
| --- | --- | --- | --- |
| begin | | 100 | 20 |
| `sam.storten(50)` | | | |
| `noor.opnemen(30)` | | | |
| `noor.storten(15)` | | | |
| `sam.opnemen(150)` | | | |
| `noor.opnemen(35)` | | | |

## Opdracht 3: zoek de fout

**a.** Dit programma geeft de foutmelding `UnboundLocalError: cannot access local variable 'saldo' where it is not associated with a value`.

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

Wat is er mis met `saldo = saldo + bedrag`? Schrijf ook de goede regel op.

**b.** In deze klasse is `self` vergeten. Python zegt: `TypeError: Rekening.storten() takes 1 positional argument but 2 were given`.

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

Leg uit hoeveel waarden Python meegeeft aan `storten` en hoeveel parameters de methode heeft. Schrijf ook de goede regel op.

**c.** (verdieping) Een klasgenoot schrijft `opnemen` zo:

```python
def opnemen(self, bedrag):
    if bedrag >= self.saldo:
        return False
    self.saldo = self.saldo - bedrag
    return True
```

Het programma lijkt te werken. Een rekening heeft saldo 20. Bij welk bedrag gaat `opnemen` fout? Schrijf op wat er zou moeten gebeuren en wat er gebeurt.

## Opdracht 4: typ en test de klasse Rekening

Voor deze opdracht heb je een computer nodig. Typ de klasse `Rekening` van vóór opdracht 1 in je editor. Schrijf eerst op wat je verwacht bij deze test, en vergelijk het dan met de uitvoer:

```python
sam = Rekening("Sam", 100)
sam.storten(30)
print(sam.saldo)
print(sam.opnemen(200))
print(sam.opnemen(130))
print(sam.saldo)
```

## Opdracht 5: schrijf overboeken (verdieping)

Een methode kan ook met een tweede object werken. Schrijf `overboeken(self, ander, bedrag)` in de klasse `Rekening`: het bedrag gaat van deze rekening (`self`) naar de rekening `ander`. Lukt het niet omdat het saldo te laag is, dan verandert niets en geeft de methode `False` terug. Anders geeft hij `True` terug. Tip: gebruik `opnemen` en `storten`; die kennen de regels al.

Voorspel daarna wat dit programma print.

```python
sam = Rekening("Sam", 100)
noor = Rekening("Noor", 20)
print(sam.overboeken(noor, 30))
print(sam.saldo, noor.saldo)
print(sam.overboeken(noor, 100))
print(sam.saldo, noor.saldo)
```

## Opdracht 6: ontwerp een thermostaat (verdieping)

Voor deze opdracht heb je een computer nodig.

Ontwerp de klasse `Thermostaat`. De thermostaat heeft een `instelling` (de gewenste temperatuur) die begint op 18. De methode `warmer` zet hem 1 omhoog, maar niet hoger dan 25. De methode `koeler` zet hem 1 omlaag, maar niet lager dan 10.

**a.** Schrijf de klasse. Test met tien keer `warmer()` en daarna twintig keer `koeler()`. Wat is de instelling na elke reeks?

**b.** Maak twee thermostaten en roep bij één `warmer` aan. Wat is de instelling van de ander?

## Opdracht 7: houd een geschiedenis bij (extra)

Geef elke `Rekening` een lijst `geschiedenis`. In `__init__` begint die leeg (`[]`). Bij elke gelukte storting of opname komt er een tupel achteraan, bijvoorbeeld `("storten", 30)`. 
**a.** Pas de klasse aan. Wat staat er na het programma van opdracht 2 in de geschiedenis van `noor`?

**b.** Kun je met alleen `storten` en `opnemen` het saldo van `noor` toch onder nul krijgen? Schrijf de aanroep op en herstel de klasse.

## Controleer jezelf

- Kan ik bij een aanroep zeggen welk object `self` is?
- Kan ik uitleggen wat `__init__` doet op het moment dat een object wordt gemaakt?
- Kan ik twee kenmerken van objectgeoriënteerd programmeren noemen en in code laten zien?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Wat is het saldo na `storten(5)`? Schrijf dat eerst op.
- **Opdracht 1, hint 2.** Bij c en d: kijk hoe `__init__` en `opnemen` van `Rekening` zijn geschreven.
- **Opdracht 2, hint 1.** Kijk per regel eerst wie er voor de punt staat.
- **Opdracht 2, hint 2.** Begin met `sam.storten(50)`. Wiens saldo verandert, en wat wordt het?
- **Opdracht 3, hint 1.** Waar staat het saldo van een object: in een los vakje of op de kaart?
- **Opdracht 3, hint 2.** Bij c: vergelijk de regel met de `if` in `opnemen` bovenaan het blad. Wat is anders?
- **Opdracht 4, hint 1.** Teken een kaart van Sam en streep na elke aanroep het saldo door.
- **Opdracht 5, hint 1.** Van welke kaart gaat geld af, en op welke komt het erbij?
- **Opdracht 5, hint 2.** Welke methode van `self` vertelt je of het bedrag eraf kan?
- **Opdracht 6, hint 1.** Kijk naar `__init__` van `Rekening`. Welke waarde krijgt `instelling` meteen?
- **Opdracht 6, hint 2.** `warmer` lijkt op `opnemen`: eerst een `if`, dan pas veranderen. Welke grens hoort erbij?
- **Opdracht 7, hint 1.** Op welke regel is een storting of opname zeker gelukt?
- **Opdracht 7, hint 2.** Bij b: probeer als bedrag eens iets wat geen echte klant zou doen.
