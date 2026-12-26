# Werkblad D1.26: Klassen en objecten

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zet gegevens en de functies die erbij horen samen op één plek in je programma.

## Opdracht 1: drie spelers

Werk met je buur, op papier. Een spel houdt drie spelers bij. Elke speler is een dictionary.

```python
 1  def raak(speler):
 2      speler["levens"] = speler["levens"] - 1
 3
 4  def leeft(speler):
 5      return speler["levens"] > 0
 6
 7  noor = {"naam": "Noor", "levens": 3}
 8  daan = {"naam": "Daan", "levens": 3}
 9  yara = {"naam": "Yara", "leven": 3}
10
11  spelers = [noor, daan, yara]
12  for speler in spelers:
13      raak(speler)
14      print(speler["naam"], speler["levens"])
```

**a.** Wat komt er op het scherm?

............................................................

............................................................

............................................................

**b.** Op welke regel stopt Python? En op welke regel is de fout gemaakt?

............................................................

**c.** Schrijf een functie `maak_speler(naam)` die een speler maakt en teruggeeft. Met die functie kan deze fout niet meer gebeuren.

............................................................

............................................................

............................................................

**d.** Schrijf regel 7, 8 en 9 opnieuw, nu met `maak_speler`.

............................................................

............................................................

............................................................

**e.** Kijk naar de functies `raak` en `leeft`. Wat hebben ze gemeen? Let op de parameter.

............................................................

> **Zo ziet een klasse eruit.** Een klasse zet de maker en de functies van een speler bij elkaar onder één naam. De maker heet `__init__`; Python roept hem zelf aan als je `Speler("Noor")` schrijft.

```python
class Speler:
    def __init__(self, naam):
        self.naam = naam
        self.levens = 3

    def raak(self):
        self.levens = self.levens - 1

noor = Speler("Noor")
noor.raak()
print(noor.levens)
```

| Woord | Betekenis | Voorbeeld |
| --- | --- | --- |
| klasse | de mal (vorm) waarmee je objecten maakt | `class Speler:` |
| object | één ding dat met de mal is gemaakt | `noor = Speler("Noor")` |
| attribuut | een eigenschap van een object | `noor.levens` |
| methode | een functie in een klasse | `noor.raak()` |
| `self` | het object voor de punt | bij `noor.raak()` is dat het object van `noor` |

In een methode zet je altijd `self.` voor een attribuut. Zonder `self.` zoekt Python een gewone variabele.

Een object teken je als een kaart met een naamkaartje eraan:

```text
  noor
┌───────────────┐
│ Speler        │
│ naam   "Noor" │
│ levens 3      │
└───────────────┘
```

## Opdracht 2: geef de speler twee methoden erbij

Op papier. Je schrijft de methoden in de klasse `Speler` hierboven.

**a.** Samen op het bord: schrijf de methode `leeft`. Hij geeft `True` terug als de speler nog minstens één leven heeft, en anders `False`.

............................................................

............................................................

**b.** Met je buur: schrijf de methode `genees`. Hij krijgt een aantal mee en telt dat bij de levens op. Zo roep je hem aan: `noor.genees(2)`.

............................................................

............................................................

**c.** Alleen: wat print dit programma? Teken eerst de twee kaarten.

```python
noor = Speler("Noor")
daan = Speler("Daan")
noor.raak()
noor.raak()
noor.genees(5)
daan.raak()
print(noor.levens, daan.levens)
print(daan.leeft())
```

............................................................

............................................................

## Opdracht 3: lees de klasse Huisdier (basisroute)

Op papier. Na opdracht 2 kies je een route: basis (opdracht 3, dan 4a) of verdieping (6a tot en met 6g). Klaar? Opdracht 7.

```python
 1  class Huisdier:
 2      def __init__(self, naam, soort):
 3          self.naam = naam
 4          self.soort = soort
 5          self.honger = 5
 6
 7      def eet(self):
 8          self.honger = self.honger - 2
 9
10      def beschrijf(self):
11          print(self.naam, "is een", self.soort, "met honger", self.honger)
12
13  bo = Huisdier("Bo", "hond")
14  mik = Huisdier("Mik", "kat")
15  bo.eet()
16  bo.eet()
17  mik.eet()
18  bo.beschrijf()
19  mik.beschrijf()
```

**a.** Hoeveel objecten maakt dit programma? Teken van elk object de kaart zoals hij is na regel 14.

**b.** Wat komt er op het scherm?

............................................................

............................................................

**c.** Python voert regel 17 uit en is op regel 8. Welk object is `self` op dat moment?

............................................................

**d.** Iemand voegt deze regel toe: `luna = Huisdier("Luna")`. Python geeft:

```text
TypeError: Huisdier.__init__() missing 1 required positional argument: 'soort'
```

Wat zegt deze melding?

............................................................

**e.** Waarom is deze melding handiger dan wat er bij Yara gebeurde in opdracht 1?

............................................................

## Opdracht 4: de klasse Rekening aanpassen en uitbreiden

Op de computer.

**a.** In de methode `stort` hieronder zit een fout. Voorspel eerst wat dit programma print en schrijf het op de stippellijn. Typ het over, voer het uit en vergelijk. Pas `stort` daarna aan, zodat het nieuwe bedrag bij het saldo wordt opgeteld en het programma `50` print.

```python
class Rekening:
    def __init__(self, eigenaar):
        self.eigenaar = eigenaar
        self.saldo = 0

    def stort(self, bedrag):
        self.saldo = bedrag

rekening = Rekening("Sam")
rekening.stort(30)
rekening.stort(20)
print(rekening.saldo)
```

............................................................

**b.** Schrijf de methode `neem_op`. Hij haalt een bedrag van het saldo af, maar alleen als er genoeg op staat. Anders print hij `Te weinig saldo` en blijft het saldo gelijk. Schrijf eerst op wat je verwacht bij deze test. Voer hem daarna uit.

```python
rekening.neem_op(20)
print(rekening.saldo)
rekening.neem_op(100)
print(rekening.saldo)
```

............................................................

**c.** Maak een tweede rekening voor Yara en stort er 10 euro op. Laat zien dat het saldo van Sam niet verandert.

**d.** Schrijf een methode `overzicht` die een regel print als `Rekening van Sam: 30 euro`.

## Opdracht 5: maak van een dictionary een klasse

Op de computer. In D1.17 was een nummer in een afspeellijst een dictionary:

```python
nummer = {"titel": "Zomerregen", "artiest": "De Kust", "seconden": 215}
```

**a.** Schrijf een klasse `Nummer` met de attributen `titel`, `artiest` en `seconden`. Alle drie geef je mee bij het maken.

**b.** Schrijf een methode `minuten` die teruggeeft hoeveel hele minuten het nummer duurt. Gebruik `//` (hoe vaak past 60 erin).

**c.** Schrijf een methode `toon` die een regel print als `Zomerregen van De Kust duurt 3 minuten`.

**d.** Maak een lijst met deze drie nummers als objecten. Loop met een `for`-lus door de lijst en roep van elk nummer `toon` aan.

| titel | artiest | seconden |
| --- | --- | --- |
| Zomerregen | De Kust | 215 |
| Nachtbus | Lijn 9 | 187 |
| Open raam | De Kust | 262 |

**e.** Tel in een tweede lus de seconden van alle nummers op en print het totaal.

Bewaar dit programma. Je hebt de klasse `Nummer` volgende les weer nodig.

## Opdracht 6: wat regelt een klasse wel en niet? (verdiepingsroute)

Op de computer, met de klasse `Speler` uit het voorbeeld na opdracht 1. Schrijf je antwoorden in je schrift.

```python
noor = Speler("Noor")
noor.levens = -10
print(noor.levens)
```

**a.** Voer dit uit. Geeft Python een foutmelding?

**b.** Maak een nieuwe speler en roep vijf keer `raak()` aan. Hoeveel levens heeft hij dan?

**c.** Pas `raak` aan zodat de levens nooit onder 0 komen. Waarom is het handig dat deze regel maar op één plek staat?

**d.** Wat spreek je met je medeprogrammeurs af over `noor.levens = ...` buiten de klasse?

**e.** Wat print dit programma? Schrijf het eerst op en voer het daarna uit.

```python
noor = Speler("Noor")
noor.leven = 2
print(noor.levens)
```

**f.** Wat is hier gebeurd? Vergelijk het met regel 9 van opdracht 1.

**g.** Tegen welke fout beschermt een klasse dus wel, en tegen welke niet?

**h.** Voer `print(noor)` uit. Wat zie je?

**i.** Zet deze methode in de klasse en voer `print(noor)` opnieuw uit. Wie roept `__str__` aan? En welke andere methode roept Python ook zelf aan?

```python
    def __str__(self):
        return self.naam + " (" + str(self.levens) + " levens)"
```

## Opdracht 7: geef een speler een rugzak (extra)

**a.** Schrijf een klasse `Speler` waarin elk object een attribuut `rugzak` heeft dat begint als lege lijst. De methode `pak(voorwerp)` zet een voorwerp (een tekst) in de rugzak. De methode `toon` print de naam, het aantal voorwerpen en daaronder elk voorwerp op een eigen regel.

Maak twee spelers. Geef de ene een touw en een lamp. Laat zien dat de rugzak van de andere leeg blijft.

**b.** Kunnen twee spelers samen één rugzak hebben? Dan ziet Daan ook het touw van Noor. Zoek een regel code die dat doet en leg uit waarom het werkt.

............................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Bij b: bij welke speler stopt Python? Zoek op waar die speler is gemaakt.
- **Opdracht 1, hint 2.** Bij c: in de functie staan de sleutels maar één keer. Alleen de naam krijg je mee.
- **Opdracht 2, hint 1.** Kijk naar `raak`. Wat staat vooraan tussen de haakjes, en wat staat voor `levens`?
- **Opdracht 2, hint 2.** Bij c: teken twee kaarten met `levens 3`. Pas na elke regel alleen de juiste kaart aan.
- **Opdracht 3, hint 1.** Elke keer `Huisdier(...)` is een nieuwe kaart. Tel die regels.
- **Opdracht 3, hint 2.** Bij b: houd per kaart de `honger` bij, regel voor regel.
- **Opdracht 4, hint 1.** Bij a: wat zit er in `saldo` na de eerste `stort`, en wat na de tweede?
- **Opdracht 4, hint 2.** Bij b: begin met `if bedrag` en vergelijk het met het saldo van dit object.
- **Opdracht 5, hint 1.** Kijk hoe `Speler` in het kader zijn attributen krijgt. Welke drie heb jij nodig?
- **Opdracht 5, hint 2.** Begin met `def __init__(self, titel, artiest, seconden):`.
- **Opdracht 6, hint 1.** Bij c: welke vraag stel je met `if` vóórdat er een leven af gaat?
- **Opdracht 6, hint 2.** Bij f: lees de naam van het attribuut in de tweede regel letter voor letter.
- **Opdracht 7, hint 1.** In `__init__` begint `self.rugzak` als lege lijst. Met `append` zet je er iets in.
- **Opdracht 7, hint 2.** Bij b: denk aan de twee naamkaartjes. Kan een lijst er ook twee krijgen?
