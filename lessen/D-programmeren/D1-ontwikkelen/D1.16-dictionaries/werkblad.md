# Werkblad D1.16: Dictionaries: opzoeken op naam

Naam: ............................................  Klas: ..............

**Dit leer je.** Je bewaart gegevens zo dat je ze op naam terugvindt, zoals prijzen of cijfers.

> **Zo werkt een dictionary.** Een dictionary bewaart paren: een **sleutel** met de **waarde** die erbij hoort. Je zoekt op met de sleutel, en elke sleutel komt maar één keer voor.

```python
cijfers = {"Sam": 6.5, "Noor": 8.0}

print(cijfers["Noor"])        # opzoeken met de sleutel: 8.0
cijfers["Sam"] = 7.0          # de sleutel bestaat al: de waarde verandert
cijfers["Daan"] = 5.5         # de sleutel bestaat nog niet: er komt een paar bij

if "Yara" in cijfers:         # vraag eerst of de sleutel bestaat
    print(cijfers["Yara"])
else:
    print("Yara staat er niet in")
```

Zoek je op met een sleutel die niet bestaat, dan stopt Python met een `KeyError`. Print je een hele dictionary, dan zet Python enkele aanhalingstekens om tekst: `{'Sam': 7.0}`. Dat betekent hetzelfde.

## Opdracht 1: de voorraad bijhouden

De kantine houdt bij hoeveel er van elk product is.

```python
voorraad = {"appel": 12, "banaan": 7, "koek": 20}
```

**a.** Deze twee regels worden uitgevoerd. Wat komt er op het scherm, en hoe ziet de dictionary er daarna uit?

```python
print(voorraad["banaan"])
voorraad["koek"] = 18
```

Uitvoer: ..............

De dictionary is nu: ............................................................

**b.** Daarna komen deze twee regels. Hoe ziet de dictionary er nu uit?

```python
voorraad["wrap"] = 5
voorraad["appel"] = voorraad["appel"] - 1
```

De dictionary is nu: ............................................................

**c.** Daarna komen deze regels. Wat komt er op het scherm?

```python
if "peer" in voorraad:
    print("Er zijn al peren")
else:
    voorraad["peer"] = 10
print(voorraad["peer"], voorraad["appel"])
```

Uitvoer: ..............

## Opdracht 2: wat komt er op het scherm? (havo)

Doe dit op papier, zonder computer.

```python
hoofdsteden = {"Nederland": "Amsterdam", "België": "Brussel", "Frankrijk": "Parijs"}
```

Schrijf bij elk stukje code op wat er op het scherm komt. Elk stukje begint met de dictionary hierboven. Geeft Python een foutmelding, schrijf dan `fout`.

**a.**

```python
print(hoofdsteden["België"])
```

Uitvoer: ..............

**b.** Wat komt er op het scherm? En hoeveel paren heeft de dictionary daarna?

```python
hoofdsteden["Spanje"] = "Sevilla"
hoofdsteden["Spanje"] = "Madrid"
print(hoofdsteden["Spanje"])
```

Uitvoer: ..............  Aantal paren: ..........

**c.**

```python
print(hoofdsteden["belgië"])
```

Uitvoer: ..............

**d.**

```python
if "Parijs" in hoofdsteden:
    print("ja")
else:
    print("nee")
```

Uitvoer: ..............

**e.**

```python
print(hoofdsteden[0])
```

Uitvoer: ..............

**f.** Bij c en e gaat het mis. Leg bij allebei in één zin uit waarom.

..............................................................................

## Opdracht 3: de kantine

Doe dit op de computer. Dit programma zoekt een prijs op:

```python
prijzen = {"cola": 2.5, "thee": 2.0, "tosti": 3.5}
keuze = input("Wat wil je bestellen? ")
print("Dat kost", prijzen[keuze], "euro")
```

**a.** Voorspel wat het programma doet bij `tosti` en bij `pizza`. Voer het programma uit en vergelijk. Pas het daarna aan met `if keuze in prijzen:`, zodat het bij `pizza` niet stopt met een foutmelding maar `Dat hebben we niet` print.

**b.** De kantine verkoopt voortaan ook soep voor 3.0 euro, en de tosti wordt 4.0 euro. Schrijf daarvoor twee nieuwe regels code, direct onder regel 1. Verander regel 1 zelf niet. Test met `soep` en met `tosti`.

**c.** Laat het programma ook vragen hoeveel de klant er wil, en print het totaal. Drie tosti's kosten 12.0 euro.

**d.** Typ als bestelling `Cola`, met een hoofdletter. Wat gebeurt er, en waarom?

..............................................................................

**e.** Los dat op met `keuze = keuze.lower()`. Die regel maakt van wat je typt kleine letters.

## Opdracht 4: lijst of dictionary?

**a.** Kies bij elke situatie: een lijst of een dictionary? Zet een kruisje.

| situatie | lijst | dictionary |
| --- | --- | --- |
| 1. De temperatuur van elke dag van de afgelopen week, op volgorde | | |
| 2. Het telefoonnummer bij elke naam in je contacten | | |
| 3. De spelers van een spel, in de volgorde waarin ze aan de beurt zijn | | |
| 4. Het aantal doelpunten van elke speler van een team | | |
| 5. De woorden van een zin, op volgorde | | |
| 6. De voorraad van elk product in een winkel | | |

**b.** Hoe kies je tussen een lijst en een dictionary? Leg het uit in één of twee zinnen.

..............................................................................

**c.** Schrijf situatie 4 als dictionary in Python, met drie spelers. Schrijf daaronder de regel die één speler een doelpunt erbij geeft.

## Opdracht 5: stemmen tellen (vwo)

De klas stemt over het eten op het schoolfeest. Dit programma telt de stemmen:

```python
stemmen = ["pizza", "friet", "pizza", "sushi", "pizza", "friet"]
telling = {}
for stem in stemmen:
    if stem in telling:
        telling[stem] = telling[stem] + 1
    else:
        telling[stem] = 1
print(telling)
```

Regel 2 maakt een lege dictionary: accolades met niets ertussen.

**a.** Vul de tabel in: hoe ziet `telling` eruit na elke ronde?

| ronde | `stem` | sleutel bestaat al? | `telling` na deze ronde |
| --- | --- | --- | --- |
| 1 | "pizza" | | |
| 2 | "friet" | | |
| 3 | "pizza" | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |

**b.** Typ het programma over en controleer je tabel. Zet daarna twee stemmen bij in de lijst, waarvan één voor iets nieuws. Moet je de rest van het programma aanpassen?

**c.** Een klasgenoot vindt de `if` en `else` overbodig en schrijft in de lus alleen:

```python
    telling[stem] = telling[stem] + 1
```

Wat gebeurt er, en bij welke stem? Leg uit met de regel "eerst rechts uitrekenen".

## Opdracht 6: door een dictionary lopen (vwo)

Je kunt met `for` door een dictionary lopen. De lusvariabele krijgt dan elke ronde de volgende **sleutel**.

```python
cijfers = {"Sam": 6.5, "Noor": 8.0, "Daan": 5.5, "Yara": 7.0}
for naam in cijfers:
    print(naam, cijfers[naam])
```

**a.** Wat print dit programma? Schrijf eerst je voorspelling op. Typ het programma daarna over en controleer.

**b.** Laat het programma het gemiddelde cijfer uitrekenen en printen. Gebruik een totaal dat je elke ronde ophoogt, zoals in D1.8. `len(cijfers)` geeft het aantal paren.

**c.** Laat het programma de naam printen van de leerling met het hoogste cijfer. Houd twee vakjes bij: `hoogste` en `beste`. Begin met `hoogste = 0` en `beste = ""`; dat kan, want een cijfer is nooit lager dan 0.

**d.** Je zoekt het cijfer van Daan. Waarom heb je daar geen lus voor nodig?

## Opdracht 7: een overhoorprogramma (extra)

Schrijf een overhoorprogramma dat begint met deze dictionary:

```python
woorden = {"hond": "dog", "kat": "cat", "vis": "fish"}
```

- Het programma vraagt steeds om een Nederlands woord en print de vertaling. Het gaat door tot je `stop` typt.
- Kent het programma het woord niet, dan vraagt het om de vertaling en zet het het nieuwe paar in de dictionary. Vraag je het woord later nog eens, dan kent het programma het wel.
- Met `del woorden["kat"]` haal je een paar weg. Typ je `vergeet`, dan vraagt het programma welk woord weg moet en haalt het dat paar weg.

Wat moet je controleren voordat je `del` gebruikt?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Vraag bij elke regel met `=`: bestaat deze sleutel al?
- **Opdracht 1, hint 2.** Bij b: reken eerst `voorraad["appel"] - 1` uit. Bewaar dat bij `appel`.
- **Opdracht 2, hint 1.** Kijk wat er precies tussen de haken staat. Is dat een sleutel, teken voor teken?
- **Opdracht 2, hint 2.** Bij d: waar zoekt `in`, bij de sleutels of bij de waarden? Kijk naar het voorbeeld bovenaan.
- **Opdracht 3, hint 1.** Bij a: vraag eerst of `keuze` in `prijzen` zit, en zoek pas daarna op.
- **Opdracht 3, hint 2.** Bij b: een toekenning verandert een prijs of voegt een product toe.
- **Opdracht 3, hint 3.** Bij c: wat `input` geeft, is tekst. Maak er met `int()` een getal van.
- **Opdracht 4, hint 1.** Vraag bij elke situatie: zoek je op een naam, of gaat het om de volgorde?
- **Opdracht 4, hint 2.** Bij c: waarop zoek je in situatie 4? Dat wordt de sleutel.
- **Opdracht 5, hint 1.** Vraag bij elke ronde: staat deze stem al als sleutel in `telling`?
- **Opdracht 5, hint 2.** In ronde 1 is `telling` leeg. De sleutel `pizza` krijgt de waarde 1.
- **Opdracht 6, hint 1.** Wat zit er in `naam`: de sleutel of de waarde?
- **Opdracht 6, hint 2.** Bij b: zet vóór de lus `totaal = 0` en tel elke ronde `cijfers[naam]` erbij.
- **Opdracht 6, hint 3.** Bij c: wanneer heb je een nieuwe beste? Bedenk welke vakjes dan moeten veranderen.
- **Opdracht 7, hint 1.** Welke drie dingen kan iemand typen? Denk aan `stop`, `vergeet` en een woord.
- **Opdracht 7, hint 2.** Begin met een `while`-lus die doorgaat zolang het woord niet `stop` is.
- **Opdracht 7, hint 3.** Wat gebeurt er als je een woord weghaalt dat er niet in staat? Probeer het.
