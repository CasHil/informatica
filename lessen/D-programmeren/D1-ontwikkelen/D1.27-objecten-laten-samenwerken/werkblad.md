# Werkblad D1.27: Objecten laten samenwerken

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Ontdekken: het rollenspel

Vier klasgenoten spelen een object: drie spelers en team Rood. Het team mag de kaarten van de spelers niet lezen.

**a.** (uitleggen) De docent roept `rood.aantal_levend()` aan. Schrijf in stappen op wat het team moet doen om het antwoord te geven.

**b.** (uitleggen) Noor wordt daarna drie keer geraakt. De docent roept opnieuw `rood.aantal_levend()` aan. Mag het team het antwoord van net geven? Waarom wel of niet?

**c.** (uitleggen) Wat houdt het team vast: de spelers zelf, of een lijstje met hun levens? Hoe weet je dat?

## Dit heb je nodig

De klasse `Speler` uit D1.26 en de klasse `Team` uit de les:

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

Een uitdrukking met meer punten lees je van links naar rechts. Bij elke stap sta je op één kaart of in één lijst:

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

## Opdracht 1: twee methoden voor het team (samen)

**a.** (schrijven) Samen op het bord. Schrijf de methode `totaal_levens` van `Team`. Hij geeft terug hoeveel levens alle spelers van het team samen hebben.

**b.** (schrijven) In tweetallen. Schrijf de methode `raak_iedereen` van `Team`. Hij zorgt dat elke speler van het team één keer geraakt wordt.

**c.** (traceren) Alleen. Voorspel de uitvoer. Teken eerst de vier kaarten.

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

## Opdracht 2: een afspeellijst lezen (basisroute)

Op papier. De klasse `Nummer` ken je van het huiswerk van D1.26.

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

**a.** (traceren) Hoeveel objecten zijn er na regel 24? Teken de kaarten met hun nummers en naamkaartjes.

**b.** (traceren) Wat geven deze uitdrukkingen? Schrijf bij de eerste ook de vier leesstappen op.

1. `feest.nummers[0].titel`
2. `feest.nummers[2].minuten()`
3. `len(feest.nummers)`
4. `feest.naam`

**c.** (uitleggen) Python voert `feest.voeg_toe(bus)` uit en is op regel 16. Aan welke kaart hangt `self`? Aan welke kaart hangt `nummer`?

**d.** (uitleggen) `print(feest.titel)` geeft een `AttributeError`. Leg uit waarom. Wat bedoelde de schrijver waarschijnlijk?

## Opdracht 3: de afspeellijst uitbreiden (basisroute en verdiepingsroute)

Op de computer. Typ de klassen van opdracht 2 over, of open het bestand dat je docent heeft klaargezet.

**a.** (schrijven) Schrijf de methode `totale_duur` van `Afspeellijst`. Hij geeft het aantal seconden van alle nummers samen terug. Test met `print(feest.totale_duur())`. Er moet `664` komen.

**b.** (schrijven, huiswerk) Schrijf de methode `langste`. Hij geeft het nummer terug dat het langst duurt: het hele object, niet alleen de titel. Gebruik het recept van D1.14 voor het grootste zoeken. Test met:

```python
print(feest.langste().titel)
```

Lees deze regel van links naar rechts. Wat is `feest.langste()`?

**c.** (schrijven, huiswerk) Schrijf de methode `toon`. Hij print de naam van de lijst en daaronder van elk nummer de titel en het aantal minuten. De minuten vraagt de afspeellijst aan het nummer met `nummer.minuten()`:

```text
Feest:
- Zomerregen (3 min)
- Nachtbus (3 min)
- Open raam (4 min)
```

## Opdracht 4: één nummer, twee lijsten (huiswerk)

Op de computer. Ga verder met het programma van opdracht 3.

**a.** (traceren) Voeg dit toe. Voorspel eerst wat de laatste twee regels printen. Voer het daarna uit.

```python
rustig = Afspeellijst("Rustig")
rustig.voeg_toe(raam)
rustig.voeg_toe(zomer)
raam.titel = "Open raam (live)"
print(feest.nummers[2].titel)
print(rustig.nummers[0].titel)
```

**b.** (uitleggen) Teken de kaarten na `rustig.voeg_toe(zomer)`. Hoeveel kaarten van de klasse `Nummer` zijn er? Leg met je tekening uit wat je bij a zag. Gebruik het woord gedeeld.

**c.** (traceren) Voeg toe: `raam.seconden = 300`. Wat geven `feest.totale_duur()` en `rustig.totale_duur()` nu? Reken het eerst uit.

**d.** (traceren en uitleggen, verdiepingsroute) Soms wil je juist geen gedeeld object. Zo maak je een los exemplaar:

```python
remix = Nummer(zomer.titel, zomer.artiest, zomer.seconden)
remix.titel = "Zomerregen (remix)"
print(zomer.titel)
```

Wat komt er op het scherm, en waarom? Noem een situatie waarin je een object wilt delen, en een waarin je een los exemplaar wilt.

## Opdracht 5: een strijder met een wapen (verdiepingsroute)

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

**a.** (traceren) Op papier. Teken de vier kaarten na regel 24. Voorspel daarna de uitvoer van het hele programma.

**b.** (traceren en uitleggen, huiswerk) Op papier, daarna controleren op de computer. Python voert regel 25 uit en is op regel 13.

1. Welke methoden zijn er op dat moment bezig?
2. Wat is `self` in `val_aan`? Wat is `self` in `krijg_schade`?
3. Waarom roept `val_aan` de methode `ander.krijg_schade(...)` aan, en schrijft hij niet zelf `ander.levens = ander.levens - 4`?

**c.** (traceren en uitleggen, huiswerk) Voeg onderaan toe. Voorspel eerst.

```python
yara = Strijder("Yara", zwaard)
zwaard.schade = 6
yara.val_aan(noor)
noor.val_aan(yara)
print(noor.levens, yara.levens)
```

Leg uit waarom de slag van Noor nu ook harder aankomt.

## Opdracht 6: een winkelwagen ontwerpen (verdiepingsroute, huiswerk)

Op de computer. Je ontwerpt zelf twee klassen die samenwerken.

Een webwinkel heeft producten (een naam en een prijs in hele euro's) en een winkelwagen. In de wagen kun je producten leggen. De wagen kan het totaalbedrag geven en een bon printen.

**a.** (schrijven) Schrijf eerst op papier voor elke klasse op: welke attributen heeft een object, en welke methoden? Welke klasse houdt objecten van de andere klasse vast?

**b.** (schrijven) Schrijf de twee klassen. Test met een wagen met drie producten.

**c.** (uitleggen) Een product wordt 5 euro duurder nadat het in de wagen is gelegd. Verandert het totaal van de wagen? Is dat wat een webwinkel wil? Wat zou je anders kunnen doen?

## Opdracht 7: extra, buiten de lesstof

Dit hoort niet bij de stof van deze les en wordt niet getoetst. Het is voor wie verder wil kijken.

Soms is een nieuwe klasse bijna hetzelfde als een bestaande. Een genezer is een speler die ook nog iemand kan genezen. Dan hoef je de klasse `Speler` niet over te typen:

```python
class Genezer(Speler):
    def genees(self, ander):
        ander.levens = ander.levens + 1
```

De naam tussen de haakjes zegt: een `Genezer` is een `Speler`, met alles wat daarbij hoort. Dat heet overerving.

**a.** (traceren) Maak een genezer `yara` en een speler `sam`. Onderzoek: heeft `yara` een attribuut `levens`? Kan `yara` geraakt worden? Kan `sam` iemand genezen?

**b.** (uitleggen) Voeg `yara` toe aan een team. Werkt `aantal_levend` nog? Waarom hoefde je de klasse `Team` niet aan te passen?

**c.** (uitleggen) Vandaag hield een team spelers vast: een team hééft spelers. Bij overerving ís een genezer een speler. Bedenk voor elk van de twee nog een eigen voorbeeld.
