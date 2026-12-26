# Werkblad C5.6: Gegevens in bestanden: CSV, JSON en XML

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leest gegevens uit drie soorten bestanden en kiest wat past.

De bestanden `leerlingen.csv`, `leerlingen.json`, `leerlingen.xml`, `cijfers.csv`, `cijfers.json` en `cijfers.xml` krijg je van je docent. Ze komen uit de schooldatabase van de vorige lessen. Op papier gebruik je de fragmenten hieronder.

## Opdracht 1: dezelfde gegevens, drie bestanden

Hier staan twee leerlingen in drie bestanden, met dezelfde gegevens. De kolom `leerling_id` is weggelaten om ruimte te besparen.

**Bestand 1**

```
voornaam,klas,woonplaats
Sam,4H,Zeist
Noor,4V,Utrecht
```

**Bestand 2**

```
[
  {
    "voornaam": "Sam",
    "klas": "4H",
    "woonplaats": "Zeist"
  },
  {
    "voornaam": "Noor",
    "klas": "4V",
    "woonplaats": "Utrecht"
  }
]
```

**Bestand 3**

```
<leerlingen>
  <leerling>
    <voornaam>Sam</voornaam>
    <klas>4H</klas>
    <woonplaats>Zeist</woonplaats>
  </leerling>
  <leerling>
    <voornaam>Noor</voornaam>
    <klas>4V</klas>
    <woonplaats>Utrecht</woonplaats>
  </leerling>
</leerlingen>
```

**a.** Streep Noors woonplaats aan in alle drie de bestanden.

**b.** Tel hoe vaak het woord `woonplaats` in elk bestand staat. Bestand 1: ........ Bestand 2: ........ Bestand 3: ........

**c.** Welk bestand vind je het makkelijkst te lezen? Waarom?

.......................................................................................................

**d.** Welk bestand is het kortst? Waarom?

.......................................................................................................

**e.** Sam heeft twee cijfers: Wiskunde 6,5 en Engels 7,0. Maak de drie bestanden hieronder af, met die cijfers erbij. Bedenk zelf hoe ze erin passen; daar gaat vraag f over.

Bestand 1:

```
voornaam,klas,woonplaats
Sam,4H,Zeist
```

Bestand 2:

```
{
  "voornaam": "Sam",
  "klas": "4H",
```

Bestand 3:

```
<leerling>
  <voornaam>Sam</voornaam>
  <klas>4H</klas>
```

**f.** Bij welk bestand vond je e het lastigst? Waarom?

.......................................................................................................

## Opdracht 2: lezen met Python

> `csv.DictReader` maakt van elke regel een dictionary. De eerste regel van het bestand geeft de sleutels. `json.load` leest het hele bestand in één keer.

**a.** Lees `leerlingen.csv` met `csv.DictReader`. Maak het programma af zodat het de voornaam van elke leerling print.

```python
import csv
with open("leerlingen.csv", encoding="utf-8") as bestand:
    for rij in csv.DictReader(bestand):
        print(.....................)
```

**b.** Lees `cijfers.json` met `json.load`. Maak het programma af zodat het alle cijfers van Noor print, elk op een nieuwe regel. Noor is de tweede leerling.

```python
import json
with open("cijfers.json", encoding="utf-8") as bestand:
    leerlingen = json.load(bestand)
for c in ...........................:
    print(...........................)
```

**c.** Schrijf op wat dit programma print.

In `cijfers.csv` staan zes regels met Engels. De cijfers zijn 7.0, 9.0, 6.0, 5.5, 8.0 en 4.0.

```python
import csv
totaal = 0
with open("cijfers.csv", encoding="utf-8") as bestand:
    for rij in csv.DictReader(bestand):
        if rij["vak"] == "Engels":
            totaal = totaal + float(rij["cijfer"])
print(totaal)
```

Het programma print: ........

## Opdracht 3: kies een vorm

Kies bij elke situatie CSV, JSON of XML en zeg in één zin waarom.

| situatie | vorm | waarom |
| --- | --- | --- |
| **a.** Je wilt de klaslijst (een rij per leerling) openen in een spreadsheet | | |
| **b.** Een app vraagt aan een server: één leerling, met een lijst cijfers erin | | |
| **c.** Een sensor schrijft 100.000 metingen op, één rij per meting, en het bestand moet zo klein mogelijk zijn | | |
| **d.** Een nieuwssite deelt artikelen (kop, tekst, auteur, een lijst labels) in een officieel afgesproken indeling | | |

## Opdracht 4: Python lezen en schrijven (havo)

**a.** Schrijf op wat dit programma print. Gebruik `cijfers.json` en de tabel onderaan dit werkblad.

```python
import json
with open("cijfers.json", encoding="utf-8") as bestand:
    leerlingen = json.load(bestand)
aantal = 0
for leerling in leerlingen:
    if leerling["klas"] == "4V":
        aantal = aantal + len(leerling["cijfers"])
print(aantal)
```

Het programma print: ........

Dit programma geeft een foutmelding:

```python
import csv
with open("leerlingen.csv", encoding="utf-8") as bestand:
    for rij in csv.DictReader(bestand):
        print(rij["leerling_id"] + 1)
```

**b.** Welke melding verwacht je?

........................................................................................................

**c.** Verbeter de laatste regel zodat het programma werkt.

........................................................................................................

**d.** Schrijf op de computer een programma dat het gemiddelde van Noors cijfers uit `cijfers.json` print, afgerond op twee cijfers achter de komma.

## Opdracht 5: vorm en bibliotheek (vwo)

> **Zo werkt het.** `getroot()` is het bovenste ding, hier `<leerlingen>`. Een lus erover geeft elke `<leerling>`. `find("voornaam")` zoekt het stuk daarin en `.text` is de waarde.

Elk `<cijfers>` in `cijfers.xml` is een lijst; `len` telt de dingen erin.

```python
import xml.etree.ElementTree as ET
boom = ET.parse("cijfers.xml")
for leerling in boom.getroot():
    naam = leerling.find("voornaam").text
    aantal = len(leerling.find("cijfers"))
    print(naam, aantal)
```

**a.** Schrijf de eerste twee regels op die dit programma print.

........................................................................................................

**b.** Fenna heeft geen cijfers. Schrijf op wat het programma bij haar print: ........

Een spreadsheet met Nederlandse instellingen maakt van de komma een puntkomma, omdat de komma al het decimaalteken is:

```
leerling_id;voornaam;klas;woonplaats
1;Sam;4H;Zeist
```

**c.** Je leest dit bestand met `csv.DictReader(bestand)` en print `rij["voornaam"]`. Wat gebeurt er?

........................................................................................................

**d.** Welke aanpassing maakt het goed? Tip: `DictReader` heeft een parameter `delimiter`.

........................................................................................................

**e.** Schrijf op de computer een programma dat `leerlingen.csv` leest en het resultaat met `json.dump(lijst, bestand, indent=2, ensure_ascii=False)` naar `leerlingen_uit.json` schrijft. Open het bestand met `"w"`.

**f.** Vergelijk `leerling_id` in `leerlingen_uit.json` en `leerlingen.json`. Schrijf op wat anders is en waarom.

........................................................................................................

Heb je thuis geen computer? Schrijf 4d of 5e dan op papier.

## Opdracht 6: van CSV naar JSON (extra)

Je maakt van `cijfers.csv` een JSON-bestand zoals `cijfers.json`: per leerling een lijst cijfers. Daarvoor heb je een dictionary nodig die per `leerling_id` een lijst bijhoudt.

**a.** Schrijf op papier hoe de dictionary eruitziet na de eerste drie cijfers. Het zijn drie cijfers van leerling 1: Wiskunde 6.5, Engels 7.0 en Informatica 8.0.

........................................................................................................

**b.** Schrijf het programma. Opslaan doe je met `json.dump(groepen, bestand, indent=2)`. Open het bestand met `"w"`.

## Tabel: aantal cijfers per leerling (voor 4a)

| leerling | klas | aantal cijfers |
| --- | --- | --- |
| Sam | 4H | 4 |
| Noor | 4V | 4 |
| Daan | 4H | 4 |
| Yara | 4V | 2 |
| Milan | 4H | 4 |
| Lotte | 4V | 3 |
| Ravi | 4H | 3 |
| Fenna | 4V | 0 |

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Bij e: kijk in bestand 2 en 3 hoe de stukken in elkaar staan.
- **Opdracht 1, hint 2.** Bij bestand 1 staan de namen van de kolommen boven. Waar kan het vak staan?
- **Opdracht 2, hint 1.** `rij` is een dictionary. Welke sleutel heb je nodig?
- **Opdracht 2, hint 2.** Bij b begin je met `leerlingen[1]`. Welke sleutel geeft de lijst?
- **Opdracht 3, hint 1.** Heeft elke rij dezelfde kolommen, of zit er een lijst in?
- **Opdracht 3, hint 2.** Vraag daarna: wie leest het bestand, en moet het klein zijn?
- **Opdracht 4, hint 1.** Bij a: welke leerlingen komen door de `if`? Kijk in de tabel onderaan.
- **Opdracht 4, hint 2.** Bij b en c: is `rij["leerling_id"]` tekst of een getal?
- **Opdracht 5, hint 1.** Bij a: de lus begint bij de eerste leerling in het bestand. Wat telt `len`?
- **Opdracht 5, hint 2.** Bij c: waar knipt `DictReader` een regel, als je niets zegt?
- **Opdracht 6, hint 1.** De sleutel is `leerling_id`. De waarde is een lijst.
- **Opdracht 6, hint 2.** Bestaat de sleutel nog niet, maak dan eerst een lege lijst. Gebruik daarna `append`.
