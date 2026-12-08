# Werkblad D1.26: Klassen en objecten

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Ontdekken: drie spelers

In tweetallen, op papier. Een spel houdt drie spelers bij. Elke speler is een dictionary.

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

**a.** (traceren) Voorspel wat er op het scherm komt.

**b.** (uitleggen) Op welke regel stopt Python? Op welke regel is de fout gemaakt?

**c.** (schrijven) Schrijf een functie `maak_speler(naam)` die een speler maakt en teruggeeft, zo dat deze fout niet meer kan. Schrijf ook op hoe regel 7, 8 en 9 dan worden.

**d.** (uitleggen) Kijk naar de functies `raak` en `leeft`. Wat hebben ze gemeen?

## Dit heb je nodig

De klasse `Speler` uit de les:

```python
class Speler:
    def __init__(self, naam):
        self.naam = naam
        self.levens = 3

    def raak(self):
        self.levens = self.levens - 1
```

| Woord | Betekenis | Voorbeeld |
| --- | --- | --- |
| klasse | de mal waarmee je objecten maakt | `class Speler:` |
| object | één ding dat met de mal is gemaakt | `noor = Speler("Noor")` |
| attribuut | een eigenschap van een object | `noor.levens` |
| methode | een functie in een klasse | `noor.raak()` |
| `self` | het object waar de methode voor werkt: het object voor de punt | bij `noor.raak()` is dat het object van `noor` |

Een object teken je als een kaart met een naamkaartje eraan:

```text
  noor
┌───────────────┐
│ Speler        │
│ naam   "Noor" │
│ levens 3      │
└───────────────┘
```

## Opdracht 1: twee methoden erbij (samen)

**a.** (schrijven) Samen op het bord. Schrijf de methode `leeft`. Hij geeft `True` terug als de speler nog minstens één leven heeft, en anders `False`.

**b.** (schrijven) In tweetallen. Schrijf de methode `genees`. Hij krijgt een aantal mee en telt dat bij de levens op. Zo roep je hem aan: `noor.genees(2)`.

**c.** (traceren) Alleen. De klasse heeft nu de methoden `raak`, `leeft` en `genees`. Voorspel de uitvoer. Teken eerst de twee kaarten.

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

## Opdracht 2: een klasse lezen (basisroute)

Op papier.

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

**a.** (traceren) Hoeveel objecten maakt dit programma? Teken van elk object de kaart zoals hij is na regel 14.

**b.** (traceren) Wat komt er op het scherm?

**c.** (uitleggen) Python voert regel 17 uit en is op regel 8. Wat is `self` op dat moment?

**d.** (uitleggen) Iemand voegt deze regel toe: `luna = Huisdier("Luna")`. Python geeft:

```text
TypeError: Huisdier.__init__() missing 1 required positional argument: 'soort'
```

Leg uit wat deze melding zegt. Waarom is dit handiger dan wat er bij Yara gebeurde in de opdracht Ontdekken?

## Opdracht 3: een bankrekening (basisroute en verdiepingsroute)

Op de computer.

**a.** (schrijven) Schrijf een klasse `Rekening`. Een rekening heeft een `eigenaar` (die geef je mee bij het maken) en een `saldo` dat begint op 0. Schrijf de methode `stort`, die een bedrag bij het saldo optelt. Test met:

```python
rekening = Rekening("Sam")
rekening.stort(50)
print(rekening.saldo)
```

Er moet `50` op het scherm komen.

**b.** (schrijven, basisroute: huiswerk) Schrijf de methode `neem_op`. Hij haalt een bedrag van het saldo af, maar alleen als er genoeg op staat. Anders print hij `Te weinig saldo` en verandert het saldo niet. Test met:

```python
rekening.neem_op(20)
print(rekening.saldo)
rekening.neem_op(100)
print(rekening.saldo)
```

Schrijf eerst op wat je verwacht. Voer het daarna uit.

**c.** (schrijven, huiswerk) Maak een tweede rekening voor Yara en stort er 10 euro op. Laat zien dat het saldo van Sam niet verandert. Schrijf daarna een methode `overzicht` die een regel print als `Rekening van Sam: 30 euro`.

## Opdracht 4: van dictionary naar klasse (huiswerk)

Op de computer. In D1.17 was een nummer in een afspeellijst een dictionary:

```python
nummer = {"titel": "Zomerregen", "artiest": "De Kust", "seconden": 215}
```

**a.** (schrijven) Schrijf een klasse `Nummer` met de attributen `titel`, `artiest` en `seconden`. Alle drie geef je mee bij het maken.

**b.** (schrijven) Schrijf een methode `minuten` die teruggeeft hoeveel hele minuten het nummer duurt (gebruik `//`), en een methode `toon` die een regel print als `Zomerregen van De Kust duurt 3 minuten`.

**c.** (schrijven) Maak een lijst met deze drie nummers als objecten. Loop met een `for`-lus door de lijst en roep van elk nummer `toon` aan.

| titel | artiest | seconden |
| --- | --- | --- |
| Zomerregen | De Kust | 215 |
| Nachtbus | Lijn 9 | 187 |
| Open raam | De Kust | 262 |

**d.** (schrijven) Tel in een tweede lus de seconden van alle nummers op en print het totaal.

Bewaar dit programma. Je hebt de klasse `Nummer` volgende les weer nodig.

## Opdracht 5: wat regelt een klasse wel en niet? (verdiepingsroute)

Op de computer, met de klasse `Speler` uit de les.

**a.** (traceren, uitleggen en schrijven) Voer uit:

```python
noor = Speler("Noor")
noor.levens = -10
print(noor.levens)
```

1. Geeft Python een foutmelding?
2. Roep nu vijf keer `noor.raak()` aan bij een nieuwe speler. Hoeveel levens heeft hij dan?
3. Pas `raak` aan zodat de levens nooit onder 0 komen. Waarom is het handig dat je deze regel maar op één plek hoeft te schrijven?
4. Wat spreek je met je medeprogrammeurs af over `noor.levens = ...` buiten de klasse?

**b.** (traceren en uitleggen, huiswerk) Voorspel eerst. Voer het daarna uit.

```python
noor = Speler("Noor")
noor.leven = 2
print(noor.levens)
```

Wat is hier gebeurd? Vergelijk het met regel 9 van de opdracht Ontdekken. Tegen welke fout beschermt een klasse dus wel, en tegen welke niet?

**c.** (uitleggen, huiswerk) Voer `print(noor)` uit. Wat zie je? Voeg deze methode toe aan de klasse en voer het opnieuw uit:

```python
    def __str__(self):
        return self.naam + " (" + str(self.levens) + " levens)"
```

Wie roept `__str__` aan? Welke andere methode ken je die Python zelf aanroept?

## Opdracht 6: een dobbelsteen (verdiepingsroute, huiswerk)

Op de computer. Je gebruikt `random.randint` uit D1.21.

**a.** (schrijven) Schrijf een klasse `Dobbelsteen`. Bij het maken geef je het aantal zijden mee. Een dobbelsteen houdt ook bij hoe vaak ermee gegooid is (`worpen`, begint op 0). De methode `gooi` telt 1 bij `worpen` op en geeft een willekeurig getal van 1 tot en met het aantal zijden terug.

**b.** (schrijven) Maak een dobbelsteen met 6 zijden en een met 20 zijden. Gooi twee keer met de eerste en één keer met de tweede. Print van allebei `worpen`.

**c.** (uitleggen) Waarom is `worpen` een attribuut en geen gewone variabele in het hoofdprogramma? Wat zou er lastig worden met tien dobbelstenen?

## Opdracht 7: extra

(schrijven) Geef een speler een rugzak. Schrijf een klasse `Speler` waarin elk object een attribuut `rugzak` heeft dat begint als lege lijst. De methode `pak(voorwerp)` zet een voorwerp (een tekst) in de rugzak. De methode `toon` print de naam, het aantal voorwerpen en daaronder elk voorwerp op een eigen regel.

Maak twee spelers. Geef de ene een touw en een lamp. Laat zien dat de rugzak van de andere leeg blijft.
