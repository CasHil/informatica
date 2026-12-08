# Werkblad C5.6: Gegevens als bestand

Naam: ............................................  Klas: ..............

De bestanden `leerlingen.csv`, `leerlingen.json`, `leerlingen.xml`, `cijfers.csv`, `cijfers.json` en `cijfers.xml` staan in de map van de les. Ze komen uit de schooldatabase van C5.1 tot en met C5.5. Op papier gebruik je de fragmenten hieronder.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: dezelfde gegevens, drie bestanden (samen, 5 minuten)

Hier staan twee leerlingen in drie bestanden. Het zijn dezelfde gegevens (de kolom `leerling_id` is hier weggelaten om ruimte te besparen).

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

**a.** (traceren) Streep Noors woonplaats aan in alle drie de bestanden.

**b.** (traceren) Hoe vaak staat het woord `woonplaats` in elk bestand? Bestand 1: ........ Bestand 2: ........ Bestand 3: ........

**c.** (uitleggen) Welk bestand vind je het makkelijkst te lezen, en welk is het kortst? Waarom?

.......................................................................................................

**d.** (schrijven) Sam heeft twee cijfers: Wiskunde 6,5 en Engels 7,0. Schrijf ze erbij, in alle drie de bestanden. Maak hiervoor de bestanden hieronder af.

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

**e.** (uitleggen) In welk bestand vond je d het lastigst? Waarom?

.......................................................................................................

## Opdracht 2: lezen met Python (begeleid, 6 minuten)

**2a.** (ik doe, schrijven) Lees `leerlingen.csv` met `csv.DictReader` en print de voornaam van elke leerling.

```python
import csv
with open("leerlingen.csv", encoding="utf-8") as bestand:
    for rij in csv.DictReader(bestand):
        print(.....................)
```

**2b.** (wij doen, schrijven) Lees `cijfers.json` met `json.load` en print alle cijfers van Noor, elk op een nieuwe regel. Noor is de tweede leerling.

```python
import json
with open("cijfers.json", encoding="utf-8") as bestand:
    leerlingen = json.load(bestand)
for c in ...........................:
    print(...........................)
```

**2c.** (jij doet, traceren) Wat print dit programma? Schrijf eerst op wat je verwacht.

```python
import csv
totaal = 0
with open("cijfers.csv", encoding="utf-8") as bestand:
    for rij in csv.DictReader(bestand):
        if rij["vak"] == "Engels":
            totaal = totaal + float(rij["cijfer"])
print(totaal)
```

Verwacht: ........

## Opdracht 3: welke vorm kies je? (4 minuten, havo en vwo)

(uitleggen) Kies CSV, JSON of XML en zeg in één zin waarom.

| situatie | vorm | waarom |
| --- | --- | --- |
| **a.** Je wilt de klaslijst (een rij per leerling) openen in een spreadsheet | | |
| **b.** Een app vraagt aan een server: één leerling, met een lijst cijfers erin | | |
| **c.** Een sensor schrijft 100.000 metingen op, één rij per meting, en het bestand moet zo klein mogelijk zijn | | |
| **d.** Een nieuwssite deelt artikelen (kop, tekst, auteur, een lijst labels) in een officieel afgesproken indeling | | |

Vul in: ik kies bij **c** de vorm ........, want ........................................

## Opdracht 4: Python lezen en schrijven (havo)

**4a.** (traceren, 3 minuten) Wat print dit programma? Gebruik `cijfers.json`.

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

Het aantal cijfers per leerling staat in de tabel onderaan dit werkblad.

Het programma print: ........

**4b.** (traceren en schrijven, 3 minuten) Dit programma geeft een foutmelding.

```python
import csv
with open("leerlingen.csv", encoding="utf-8") as bestand:
    for rij in csv.DictReader(bestand):
        print(rij["leerling_id"] + 1)
```

Welke melding verwacht je? ........................................ Schrijf de regel zo op dat het wel werkt: ........................................

**4c.** (schrijven, huiswerk, 15 minuten, computer) Schrijf een programma dat het gemiddelde van Noors cijfers uit `cijfers.json` print, afgerond op twee cijfers achter de komma.

## Opdracht 5: vorm en bibliotheek (vwo)

**5a.** (traceren, 4 minuten) XML lezen. Wat print dit programma? Gebruik `cijfers.xml`. Elk `<cijfers>` is een lijst; `len` telt de dingen erin.

```python
import xml.etree.ElementTree as ET
boom = ET.parse("cijfers.xml")
for leerling in boom.getroot():
    naam = leerling.find("voornaam").text
    aantal = len(leerling.find("cijfers"))
    print(naam, aantal)
```

Print de eerste twee regels op: ........................ Fenna heeft geen cijfers. Wat print het programma bij haar? ........

**5b.** (uitleggen, 4 minuten) Een spreadsheet in een Nederlandse instelling maakt van de komma een puntkomma, omdat de komma al het decimaalteken is. Het bestand ziet er dan zo uit:

```
leerling_id;voornaam;klas;woonplaats
1;Sam;4H;Zeist
```

Je leest het met `csv.DictReader(bestand)` en print `rij["voornaam"]`. Wat gebeurt er? Welke aanpassing maakt het goed? (Tip: `DictReader` heeft een parameter `delimiter`.)

.......................................................................................................

**5c.** (schrijven, huiswerk, 20 minuten, computer) Schrijf een programma dat `leerlingen.csv` leest en het resultaat met `json.dump(lijst, bestand, indent=2, ensure_ascii=False)` naar `leerlingen_uit.json` schrijft (het bestand open je met `"w"`). Kijk naar het bestand: wat is er veranderd aan `leerling_id` ten opzichte van `leerlingen.json`, en waarom?

## Opdracht 6: extra voor iedereen

(schrijven) Maak van `cijfers.csv` een JSON-bestand zoals `cijfers.json`: per leerling een lijst cijfers. Je hebt hiervoor een dictionary nodig die per `leerling_id` een lijst bijhoudt. Eerst op papier: hoe ziet de dictionary eruit na de eerste drie regels van `cijfers.csv`?

## Fragment: aantal cijfers per leerling (voor 4a)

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
