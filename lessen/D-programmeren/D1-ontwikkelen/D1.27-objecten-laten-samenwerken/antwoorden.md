# Antwoorden D1.27: Objecten laten samenwerken

Alle code is uitgevoerd met Python 3.13. De foutmeldingen zijn die van Python 3.11 en nieuwer.

## Ontdekken

**a.** (T2) Bijvoorbeeld:

1. Begin met een telling van 0.
2. Vraag de eerste speler: "Leef je nog?" Bij ja: tel er 1 bij.
3. Doe hetzelfde bij elke volgende speler.
4. Zeg de telling.

Het team roept dus van elke speler de methode `leeft()` aan. Na drie keer `daan.raak()` en één keer `yara.raak()` is het antwoord 2 (Noor en Yara).

**b.** (I) Nee. Het antwoord van net (2) klopt niet meer: Noor heeft nu 0 levens. Het team moet het opnieuw aan elke speler vragen. Het nieuwe antwoord is 1 (alleen Yara).

**c.** (I) De spelers zelf. Dat weet je doordat het tweede antwoord klopt, terwijl niemand het team iets heeft verteld over Noor. Met een lijstje van de levens had het team nog steeds 2 gezegd.

## Opdracht 1

**a.** (T1)

```python
    def totaal_levens(self):
        totaal = 0
        for speler in self.spelers:
            totaal = totaal + speler.levens
        return totaal
```

**b.** (T1)

```python
    def raak_iedereen(self):
        for speler in self.spelers:
            speler.raak()
```

Veelgemaakte fouten: `self.raak()` (dan vraag je het aan het team zelf, en een team heeft geen `raak`: `AttributeError: 'Team' object has no attribute 'raak'`), `for speler in spelers` zonder `self.` (`NameError`), en `self.spelers.raak()` (de lijst heeft geen `raak`, één speler wel).

Ook goed, maar minder mooi: `speler.levens = speler.levens - 1`. Dan staat de regel voor "geraakt worden" op twee plekken.

**c.** (T2)

```text
4
2
2
```

De kaarten: Sam 2 levens (één keer geraakt), Yara 0 (drie keer), Daan 2. De regel `blauw.spelers[2].raak()` raakt de kaart op index 2 van de lijst, en dat is de kaart van `daan` zelf. Totaal 2 + 0 + 2 = 4. Levend: Sam en Daan, dus 2. `daan.levens` is 2.

Veelgemaakte fouten: `4 2 3` of `5 2 3` (de leerling denkt dat de lijst een kopie van daan vasthoudt, of slaat de regel over), `4 3 2` (Yara met 0 levens telt mee als levend).

## Opdracht 2

**a.** (T1) Vier objecten: drie van de klasse `Nummer` en één van de klasse `Afspeellijst`.

| nr | naamkaartje | klasse | attributen |
| --- | --- | --- | --- |
| 1 | `zomer` | Nummer | titel "Zomerregen", artiest "De Kust", seconden 215 |
| 2 | `bus` | Nummer | titel "Nachtbus", artiest "Lijn 9", seconden 187 |
| 3 | `raam` | Nummer | titel "Open raam", artiest "De Kust", seconden 262 |
| 4 | `feest` | Afspeellijst | naam "Feest", nummers [1, 2, 3] |

**b.** (T1)

1. `"Zomerregen"`. De stappen: `feest` is de kaart van de afspeellijst; `.nummers` is de lijst op die kaart; `[0]` is de kaart op index 0 (kaart 1); `.titel` is de titel op die kaart.
2. `4`. De kaart op index 2 is "Open raam"; 262 // 60 = 4.
3. `3`
4. `"Feest"`

**c.** (T2) `self` hangt aan de kaart van de afspeellijst (kaart 4): `feest` staat voor de punt. `nummer` hangt aan de kaart van "Nachtbus" (kaart 2): `bus` staat tussen de haakjes.

**d.** (I) `feest` is een `Afspeellijst`, en die heeft de attributen `naam` en `nummers`, geen `titel`. De melding is `AttributeError: 'Afspeellijst' object has no attribute 'titel'`. De schrijver bedoelde `feest.naam`, of de titel van één van de nummers, bijvoorbeeld `feest.nummers[0].titel`.

## Opdracht 3

De twee klassen met alle methoden. Dit is ook het bestand `afspeellijst.py` dat je kunt klaarzetten (zonder de methoden `totale_duur`, `langste` en `toon`).

```python
class Nummer:
    def __init__(self, titel, artiest, seconden):
        self.titel = titel
        self.artiest = artiest
        self.seconden = seconden

    def minuten(self):
        return self.seconden // 60


class Afspeellijst:
    def __init__(self, naam):
        self.naam = naam
        self.nummers = []

    def voeg_toe(self, nummer):
        self.nummers.append(nummer)

    def totale_duur(self):
        totaal = 0
        for nummer in self.nummers:
            totaal = totaal + nummer.seconden
        return totaal

    def langste(self):
        langste = self.nummers[0]
        for nummer in self.nummers:
            if nummer.seconden > langste.seconden:
                langste = nummer
        return langste

    def toon(self):
        print(self.naam + ":")
        for nummer in self.nummers:
            print("-", nummer.titel, "(" + str(nummer.minuten()) + " min)")


zomer = Nummer("Zomerregen", "De Kust", 215)
bus = Nummer("Nachtbus", "Lijn 9", 187)
raam = Nummer("Open raam", "De Kust", 262)
feest = Afspeellijst("Feest")
feest.voeg_toe(zomer)
feest.voeg_toe(bus)
feest.voeg_toe(raam)
```

**a.** (T1) `print(feest.totale_duur())` geeft `664` (215 + 187 + 262).

Veelgemaakte fouten: `self.nummers.seconden` (`AttributeError: 'list' object has no attribute 'seconden'`: de lijst heeft geen seconden, één nummer wel), en `return` ingesprongen in de lus (dan komt alleen het eerste nummer terug: 215).

**b.** (T2) `print(feest.langste().titel)` geeft `Open raam`. `feest.langste()` is een object van de klasse `Nummer`: de kaart van "Open raam" zelf. Daarom kun je er meteen `.titel` achter zetten. Het onthoudvakje `langste` in de methode houdt een hele kaart vast, zoals in opdracht 4 van D1.17.

**c.** (T1) De uitvoer van `feest.toon()`:

```text
Feest:
- Zomerregen (3 min)
- Nachtbus (3 min)
- Open raam (4 min)
```

De afspeellijst rekent de minuten niet zelf uit. Hij vraagt het aan het nummer.

## Opdracht 4

**a.** (T2)

```text
Open raam (live)
Open raam (live)
```

**b.** (I) Er zijn nog steeds drie kaarten van de klasse `Nummer`. De kaart van "Open raam" wordt op drie plekken vastgehouden: door het naamkaartje `raam`, door de lijst van `feest` (index 2) en door de lijst van `rustig` (index 0). Het object is gedeeld. De regel `raam.titel = ...` verandert die ene kaart, en beide lijsten kijken naar dezelfde kaart.

| nr | naamkaartje | klasse | attributen |
| --- | --- | --- | --- |
| 1 | `zomer` | Nummer | Zomerregen, 215 |
| 2 | `bus` | Nummer | Nachtbus, 187 |
| 3 | `raam` | Nummer | Open raam, 262 |
| 4 | `feest` | Afspeellijst | nummers [1, 2, 3] |
| 5 | `rustig` | Afspeellijst | nummers [3, 1] |

**c.** (T2) `feest.totale_duur()` geeft `702` (215 + 187 + 300). `rustig.totale_duur()` geeft `515` (300 + 215). Beide lijsten zien de nieuwe duur.

**d.** (I) Er komt `Zomerregen` op het scherm. `Nummer(...)` met haakjes maakt een nieuwe kaart. De waarden zijn overgenomen, maar het is een ander object: wat je aan `remix` verandert, verandert `zomer` niet.

Delen wil je als het om hetzelfde ding gaat: hetzelfde nummer in twee afspeellijsten, dezelfde leerling in twee klassen. Verbeter je de titel, dan moet dat overal kloppen. Een los exemplaar wil je als de twee daarna hun eigen weg gaan: een remix, of een bestelling waarin de prijs moet blijven zoals hij bij het bestellen was.

## Opdracht 5

**a.** (T2) De kaarten na regel 24:

| nr | naamkaartje | klasse | attributen |
| --- | --- | --- | --- |
| 1 | `zwaard` | Wapen | naam "zwaard", schade 4 |
| 2 | `stok` | Wapen | naam "stok", schade 2 |
| 3 | `noor` | Strijder | naam "Noor", levens 10, wapen: kaart 1 |
| 4 | `daan` | Strijder | naam "Daan", levens 10, wapen: kaart 2 |

De uitvoer:

```text
Noor slaat Daan met zwaard
Daan slaat Noor met stok
Noor slaat Daan met zwaard
8 2
```

Daan krijgt twee keer 4 schade: 10, 6, 2. Noor krijgt één keer 2 schade: 8.

**b.** (I)

1. Twee: `val_aan` (aangeroepen op regel 25, wacht op regel 19) en `krijg_schade`.
2. In `val_aan` is `self` de kaart van `noor` en `ander` de kaart van `daan`. In `krijg_schade` is `self` de kaart van `daan`: op regel 19 staat `ander` voor de punt, en `ander` hangt aan de kaart van daan.
3. De regel dat levens niet onder 0 komen, staat in `krijg_schade`. Als `val_aan` zelf in de levens van de ander gaat rekenen, moet die regel daar nog een keer staan. Nu weet alleen de strijder zelf hoe hij schade verwerkt. Komt er later een schild bij, dan verander je één methode.

**c.** (I)

```text
Yara slaat Noor met zwaard
Noor slaat Yara met zwaard
2 4
```

Noor en Yara houden hetzelfde object `zwaard` vast (kaart 1). De regel `zwaard.schade = 6` verandert die ene kaart. Yara slaat Noor: 8 - 6 = 2. Noor slaat Yara met hetzelfde zwaard: 10 - 6 = 4. Wil je dat elke strijder een eigen zwaard heeft, dan maak je er twee: twee keer `Wapen("zwaard", 4)`.

## Opdracht 6

**a.** (T2) Een mogelijk ontwerp:

| Klasse | Attributen | Methoden |
| --- | --- | --- |
| `Product` | `naam`, `prijs` | geen nodig |
| `Winkelwagen` | `producten` (een lijst met objecten van `Product`) | `leg_erin(product)`, `totaal()`, `bon()` |

De winkelwagen houdt producten vast. Een product weet niets van de wagen.

**b.** (T2)

```python
class Product:
    def __init__(self, naam, prijs):
        self.naam = naam
        self.prijs = prijs


class Winkelwagen:
    def __init__(self):
        self.producten = []

    def leg_erin(self, product):
        self.producten.append(product)

    def totaal(self):
        totaal = 0
        for product in self.producten:
            totaal = totaal + product.prijs
        return totaal

    def bon(self):
        for product in self.producten:
            print(product.naam, product.prijs)
        print("Totaal:", self.totaal())


boek = Product("boek", 15)
pen = Product("pen", 2)
tas = Product("tas", 30)
wagen = Winkelwagen()
wagen.leg_erin(boek)
wagen.leg_erin(pen)
wagen.leg_erin(tas)
wagen.bon()
```

```text
boek 15
pen 2
tas 30
Totaal: 47
```

In `bon` roept de wagen een eigen methode aan: `self.totaal()`. Andere namen en een andere opbouw zijn goed, zolang de wagen de producten zelf vasthoudt en het totaal uitrekent door ze langs te lopen.

**c.** (I) Ja. Na `tas.prijs = tas.prijs + 5` geeft `wagen.totaal()` 52: de wagen houdt het product zelf vast en vraagt de prijs op het moment van de aanroep. Zolang de klant nog winkelt, is dat meestal wat je wilt. Na het afrekenen niet: dan moet de prijs vastliggen. Een oplossing is bij het afrekenen het totaal bewaren in een attribuut, of voor de bestelling losse exemplaren maken (opdracht 4d).

## Opdracht 7 (extra, buiten de lesstof)

**a.** (T2) `yara = Genezer("Yara")` werkt: de `__init__` van `Speler` wordt gebruikt. `yara.levens` is 3, en `yara.raak()` werkt ook. Een genezer heeft alles wat een speler heeft. Andersom niet: `sam.genees(yara)` geeft `AttributeError: 'Speler' object has no attribute 'genees'`.

**b.** (I) Ja. `aantal_levend` roept van elk object in de lijst `leeft()` aan, en een genezer heeft die methode ook. Het team hoeft niet te weten welke soort speler het vasthoudt, zolang het object de methode `leeft` heeft.

**c.** (I) Bijvoorbeeld. Heeft: een klas heeft leerlingen, een auto heeft wielen, een afspeellijst heeft nummers. Is: een hond is een dier, een e-book is een boek, een keeper is een speler.

## Exit-ticket

1. (T1, doel 1) `Zeewind`. De kast, zijn lijst boeken, de kaart op index 1 (het tweede boek, `b`), de titel op die kaart. Veelgemaakte fout: `Duinpad` (de leerling telt de indexen vanaf 1).
2. (T1, doel 2) `boek.paginas`. Veelgemaakte fouten: `self.boeken.paginas` (de lijst heeft geen paginas, één boek wel) en `paginas` zonder `boek.` ervoor.
3. (T2, doel 3) `450`. De kast houdt boek `b` zelf vast. Na `b.paginas = 250` staat op die kaart 250, en 200 + 250 = 450. Veelgemaakte fout: `350` (de leerling denkt dat de kast een kopie van het boek heeft, met nog 150 pagina's).
4. Eigen antwoord, geen label.
