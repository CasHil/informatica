# Werkblad D1.27: Objecten laten samenwerken

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat meerdere objecten samen een klus doen, zoals een team met spelers.

## Opdracht 1: hoeveel spelers leven nog?

Vier klasgenoten spelen elk een object: drie spelers en team Rood. Elke speler heeft een kaart met naam en levens. Het team mag die kaarten niet lezen.

**a.** De docent roept `rood.aantal_levend()` aan. Schrijf in stappen op wat het team moet doen om het antwoord te geven.

............................................................

............................................................

............................................................

**b.** Noor wordt daarna drie keer geraakt. De docent roept opnieuw `rood.aantal_levend()` aan. Mag het team het antwoord van net geven? Waarom wel of niet?

............................................................

**c.** Wat houdt het team vast: de spelers zelf, of een lijstje met hun levens? Hoe weet je dat?

............................................................

## De klassen Speler en Team

> **Weet je nog (D1.26)?** Een klasse is de mal, een object is één ding uit die mal. Een attribuut is een eigenschap (`noor.levens`), een methode een functie in de klasse (`noor.raak()`). `self` is het object voor de punt. `__init__` vult een nieuw object.

Bij de volgende opdrachten gebruik je de klasse `Speler` uit D1.26 en de klasse `Team`:

```python
class Speler:
    def __init__(self, naam):
        self.naam = naam
        self.levens = 3

    def raak(self):
        self.levens = self.levens - 1

    def leeft(self):
        return self.levens > 0

class Team:
    def __init__(self, naam):
        self.naam = naam
        self.spelers = []

    def voeg_toe(self, speler):
        self.spelers.append(speler)

    def aantal_levend(self):
        aantal = 0
        for speler in self.spelers:
            if speler.leeft():
                aantal = aantal + 1
        return aantal
```

> **Zo lees je een uitdrukking met meer punten.** Lees van links naar rechts. Bij elke stap sta je op één kaart of in één lijst.

| `rood` | `.spelers` | `[1]` | `.naam` |
| --- | --- | --- | --- |
| de kaart van het team | de lijst op die kaart | de kaart op index 1 | de naam op die kaart |

Teken een object als een kaart met een nummer. Een lijst die objecten vasthoudt, teken je met de nummers van die kaarten:

```text
  noor               daan               rood
┌──────────── 1 ┐  ┌──────────── 2 ┐  ┌───────────── 3 ┐
│ Speler        │  │ Speler        │  │ Team           │
│ naam   "Noor" │  │ naam   "Daan" │  │ naam    "Rood" │
│ levens 3      │  │ levens 3      │  │ spelers [1, 2] │
└───────────────┘  └───────────────┘  └────────────────┘
```

## Opdracht 2: geef het team twee methoden erbij

Op papier.

**a.** Samen op het bord: pas `aantal_levend` aan tot de methode `totaal_levens`. Die geeft terug hoeveel levens alle spelers van het team samen hebben.

............................................................

............................................................

............................................................

**b.** Met je buur: pas `aantal_levend` aan tot de methode `raak_iedereen`. Die zorgt dat elke speler van het team één keer geraakt wordt.

............................................................

............................................................

**c.** Alleen: wat print dit programma? Teken eerst de vier kaarten.

```python
sam = Speler("Sam")
yara = Speler("Yara")
daan = Speler("Daan")
blauw = Team("Blauw")
blauw.voeg_toe(sam)
blauw.voeg_toe(yara)
blauw.voeg_toe(daan)
sam.raak()
yara.raak()
yara.raak()
yara.raak()
blauw.spelers[2].raak()
print(blauw.totaal_levens())
print(blauw.aantal_levend())
print(daan.levens)
```

............................................................

............................................................

............................................................

## Opdracht 3: lees de afspeellijst (basisroute)

Op papier. Na opdracht 2 kies je een route: basis (opdracht 3, dan 4a) of verdieping (4a, dan 6a en 6b). Klaar? Opdracht 7. De klasse `Nummer` ken je van het huiswerk van D1.26.

```python
 1  class Nummer:
 2      def __init__(self, titel, artiest, seconden):
 3          self.titel = titel
 4          self.artiest = artiest
 5          self.seconden = seconden
 6
 7      def minuten(self):
 8          return self.seconden // 60
 9
10  class Afspeellijst:
11      def __init__(self, naam):
12          self.naam = naam
13          self.nummers = []
14
15      def voeg_toe(self, nummer):
16          self.nummers.append(nummer)
17
18  zomer = Nummer("Zomerregen", "De Kust", 215)
19  bus = Nummer("Nachtbus", "Lijn 9", 187)
20  raam = Nummer("Open raam", "De Kust", 262)
21  feest = Afspeellijst("Feest")
22  feest.voeg_toe(zomer)
23  feest.voeg_toe(bus)
24  feest.voeg_toe(raam)
```

**a.** Hoeveel objecten zijn er na regel 24? Teken de kaarten met hun nummers en naamkaartjes.

**b.** Wat geven deze uitdrukkingen? Vul de tabel in.

| uitdrukking | uitkomst |
| --- | --- |
| `feest.nummers[0].titel` | |
| `feest.nummers[2].minuten()` | |
| `len(feest.nummers)` | |
| `feest.naam` | |

**c.** Schrijf de vier leesstappen op van `feest.nummers[0].titel`.

............................................................

**d.** Python voert `feest.voeg_toe(bus)` uit en is op regel 16. Aan welke kaart hangt `self`? En aan welke kaart hangt `nummer`?

............................................................

**e.** `print(feest.titel)` geeft een `AttributeError`. Leg uit waarom.

............................................................

**f.** Wat bedoelde de schrijver waarschijnlijk?

............................................................

## Opdracht 4: breid de afspeellijst uit

Op de computer. Typ de klassen van opdracht 3 over, of open het bestand dat je docent heeft klaargezet.

**a.** Schrijf de methode `totale_duur` van `Afspeellijst`. Hij geeft het aantal seconden van alle nummers samen terug. Test met `print(feest.totale_duur())`; er moet `664` komen.

**b.** Schrijf de methode `langste`. Hij geeft het nummer terug dat het langst duurt: het hele object, niet alleen de titel. Houd het langste nummer tot nu toe bij, zoals je in D1.14 het grootste getal bijhield. Weet je het niet meer? Begin met het eerste nummer als langste. Is een volgend nummer langer, dan wordt dat het langste. Test met:

```python
print(feest.langste().titel)
```

**c.** Lees de testregel van links naar rechts. Wat is `feest.langste()`?

............................................................

**d.** Schrijf de methode `toon`. Hij print de naam van de lijst en daaronder van elk nummer de titel en het aantal minuten. De minuten vraagt de afspeellijst aan het nummer met `nummer.minuten()`:

```text
Feest:
- Zomerregen (3 min)
- Nachtbus (3 min)
- Open raam (4 min)
```

## Opdracht 5: zet één nummer in twee lijsten

Op de computer. Ga verder met het programma van opdracht 4.

**a.** Voeg deze regels toe. Wat printen de laatste twee regels? Schrijf het eerst op en voer het daarna uit.

```python
rustig = Afspeellijst("Rustig")
rustig.voeg_toe(raam)
rustig.voeg_toe(zomer)
raam.titel = "Open raam (live)"
print(feest.nummers[2].titel)
print(rustig.nummers[0].titel)
```

............................................................

............................................................

**b.** Teken de kaarten na `rustig.voeg_toe(zomer)`. Hoeveel kaarten van de klasse `Nummer` zijn er?

**c.** Leg met je tekening uit wat je bij a zag. Gebruik het woord gedeeld: één kaart die op meer dan één plek wordt vastgehouden.

............................................................

**d.** Voeg toe: `raam.seconden = 300`. Wat geven `feest.totale_duur()` en `rustig.totale_duur()` nu? Reken het eerst uit.

............................................................

**e.** Alleen de verdiepingsroute. Soms wil je juist geen gedeeld object. Zo maak je een los exemplaar:

```python
remix = Nummer(zomer.titel, zomer.artiest, zomer.seconden)
remix.titel = "Zomerregen (remix)"
print(zomer.titel)
```

Wat komt er op het scherm, en waarom?

............................................................

**f.** Alleen de verdiepingsroute. Noem een situatie waarin je een object wilt delen, en een waarin je een los exemplaar wilt.

............................................................

## Opdracht 6: laat twee strijders vechten (verdiepingsroute)

Een attribuut kan ook precies één ander object vasthouden. En een methode kan een object als parameter krijgen.

```python
 1  class Wapen:
 2      def __init__(self, naam, schade):
 3          self.naam = naam
 4          self.schade = schade
 5
 6  class Strijder:
 7      def __init__(self, naam, wapen):
 8          self.naam = naam
 9          self.levens = 10
10          self.wapen = wapen
11
12      def krijg_schade(self, schade):
13          self.levens = self.levens - schade
14          if self.levens < 0:
15              self.levens = 0
16
17      def val_aan(self, ander):
18          print(self.naam, "slaat", ander.naam, "met", self.wapen.naam)
19          ander.krijg_schade(self.wapen.schade)
20
21  zwaard = Wapen("zwaard", 4)
22  stok = Wapen("stok", 2)
23  noor = Strijder("Noor", zwaard)
24  daan = Strijder("Daan", stok)
25  noor.val_aan(daan)
26  daan.val_aan(noor)
27  noor.val_aan(daan)
28  print(noor.levens, daan.levens)
```

**a.** Op papier: teken de vier kaarten na regel 24.

**b.** Wat print het hele programma?

............................................................

............................................................

............................................................

............................................................

Python voert regel 25 uit en is op regel 13. Beantwoord c tot en met e op papier en controleer ze daarna op de computer.

**c.** Welke methoden zijn er op dat moment bezig?

............................................................

**d.** Wat is `self` in `val_aan`? En wat is `self` in `krijg_schade`?

............................................................

**e.** Waarom roept `val_aan` de methode `ander.krijg_schade(...)` aan, en schrijft hij niet zelf `ander.levens = ander.levens - 4`?

............................................................

**f.** Voeg deze regels onderaan toe. Wat printen ze? Schrijf het eerst op.

```python
yara = Strijder("Yara", zwaard)
zwaard.schade = 6
yara.val_aan(noor)
noor.val_aan(yara)
print(noor.levens, yara.levens)
```

............................................................

............................................................

............................................................

**g.** Leg uit waarom de slag van Noor nu ook harder aankomt.

............................................................

## Opdracht 7: ontwerp een winkelwagen (extra)

Op de computer. Je ontwerpt zelf twee klassen die samenwerken.

Een webwinkel heeft producten (een naam en een prijs in hele euro's) en een winkelwagen. In de wagen kun je producten leggen. De wagen kan het totaalbedrag geven en een bon printen.

**a.** Vul op papier de tabel in.

| klasse | attributen | methoden |
| --- | --- | --- |
| | | |
| | | |

**b.** Welke klasse houdt objecten van de andere klasse vast?

............................................................

**c.** Schrijf de twee klassen. Test met een wagen met drie producten.

**d.** Een product wordt 5 euro duurder nadat het in de wagen is gelegd. Verandert het totaal van de wagen?

............................................................

**e.** Is dat wat een webwinkel wil? Wat zou je anders kunnen doen?

............................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Wie weet of een speler nog leeft: het team of de speler zelf?
- **Opdracht 1, hint 2.** Begin je stappen met: tel vanaf 0 en vraag de eerste speler of hij nog leeft.
- **Opdracht 2, hint 1.** Kijk in `aantal_levend`. Welke regels blijven hetzelfde, en welke regel telt?
- **Opdracht 2, hint 2.** Bij b: in de lus staat nog maar één regel. Vóór de punt staat de speler.
- **Opdracht 2, hint 3.** Bij c: `blauw.spelers[2]` is de derde kaart in de lijst. Welk naamkaartje heeft die ook?
- **Opdracht 3, hint 1.** Elke keer `Nummer(...)` of `Afspeellijst(...)` is een nieuwe kaart.
- **Opdracht 3, hint 2.** Lees van links naar rechts. Schrijf bij elke punt op welke kaart je bent.
- **Opdracht 4, hint 1.** Bij a: kijk hoe `aantal_levend` een lijst langsloopt. Wat tel je nu op?
- **Opdracht 4, hint 2.** Bij b: begin met `langste = self.nummers[0]` en vergelijk de `seconden`.
- **Opdracht 5, hint 1.** Teken eerst de kaarten. Hoe vaak staat er `Nummer(...)` in je programma?
- **Opdracht 5, hint 2.** Bij c: wijs vanuit beide lijsten naar de kaart van "Open raam".
- **Opdracht 6, hint 1.** Volg regel 25. Welke strijder staat voor de punt, en wie staat tussen de haakjes?
- **Opdracht 6, hint 2.** Bij f: hoeveel kaarten `Wapen` met de naam zwaard zijn er?
- **Opdracht 7, hint 1.** Welke dingen uit het verhaal worden een klasse? Denk aan `Nummer` en `Afspeellijst`.
- **Opdracht 7, hint 2.** De wagen begint met `self.producten = []`.
