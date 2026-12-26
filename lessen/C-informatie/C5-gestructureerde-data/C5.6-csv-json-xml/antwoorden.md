# Antwoorden C5.6: Gegevens in bestanden: CSV, JSON en XML

Alle code is uitgevoerd met Python 3 op de bestanden bij deze les (`maak_bestanden.py` maakt ze uit `schooldb.sql`). Grootte van de bestanden met alle acht leerlingen: `leerlingen.csv` 175 bytes, `leerlingen.json` 805, `leerlingen.xml` 1235.

## Opdracht 1

**a.** (T1) Bestand 1: de derde regel, het vierde veld (`Utrecht`). Bestand 2: de waarde na `"woonplaats":` bij Noor. Bestand 3: de tekst tussen `<woonplaats>` en `</woonplaats>` bij Noor.

**b.** (T1) Bestand 1: 1 keer (in de kopregel). Bestand 2: 2 keer (bij elke leerling). Bestand 3: 4 keer (begintag en eindtag, bij elke leerling). Het gaat om de nuance: CSV zet de namen van de kolommen één keer, JSON en XML bij elke leerling opnieuw.

**c.** (T1) Open antwoord. Meestal JSON of XML: daar staat bij elke waarde wat het is. Goed is elk antwoord met een reden.

**d.** (T1) CSV: de namen van de kolommen staan er maar één keer in.

**e.** (T2)

Bestand 1: er zijn twee gangbare oplossingen, en beide laten zien dat het niet netjes past.

```
voornaam,klas,vak,cijfer
Sam,4H,Wiskunde,6.5
Sam,4H,Engels,7.0
```

De andere oplossing is meer kolommen (`cijfer1`, `cijfer2`): dan weet je niet hoeveel kolommen genoeg zijn. Beide goed als de leerling merkt dat Sam moet worden herhaald of dat het aantal cijfers vastligt.

Bestand 2:

```
{
  "voornaam": "Sam",
  "klas": "4H",
  "cijfers": [
    {"vak": "Wiskunde", "cijfer": 6.5},
    {"vak": "Engels", "cijfer": 7.0}
  ]
}
```

Een vereenvoudigde vorm als `"cijfers": [6.5, 7.0]` is ook goed als de leerling het vak weglaat; dan ontbreekt wel het vak.

Bestand 3:

```
<leerling>
  <voornaam>Sam</voornaam>
  <klas>4H</klas>
  <cijfers>
    <cijfer vak="Wiskunde">6.5</cijfer>
    <cijfer vak="Engels">7.0</cijfer>
  </cijfers>
</leerling>
```

**f.** (T2) Meestal bestand 1: een CSV-regel heeft per kolom één waarde, dus een lijst past er niet in (zonder Sam te herhalen of kolommen te verzinnen). Dit is het idee van de les: CSV is plat.

## Opdracht 2

**a.** (T1)

```python
import csv
with open("leerlingen.csv", encoding="utf-8") as bestand:
    for rij in csv.DictReader(bestand):
        print(rij["voornaam"])
```

Uitvoer: Sam, Noor, Daan, Yara, Milan, Lotte, Ravi, Fenna, elk op een regel.

**b.** (T1)

```python
import json
with open("cijfers.json", encoding="utf-8") as bestand:
    leerlingen = json.load(bestand)
for c in leerlingen[1]["cijfers"]:
    print(c["cijfer"])
```

Uitvoer: 8.5, 9.0, 7.5, 8.5 (elk op een regel). Noor is index 1, `cijfers` is de lijst, `c` is steeds één dictionary met `vak` en `cijfer`. De getallen zijn al getallen: geen `float()` nodig.

**c.** (T1) 39.5. De zes cijfers voor Engels zijn 7.0, 9.0, 6.0, 5.5, 8.0 en 4.0; samen 39.5. Zonder `float()` zou `0 + "7.0"` een `TypeError` geven.

## Opdracht 3

| situatie | vorm | waarom |
| --- | --- | --- |
| a (T1) | CSV | de klaslijst is plat (een rij per leerling) en een spreadsheet leest CSV in rijen en kolommen (direct als het scheidingsteken past bij de regio-instelling, anders via importeren) |
| b (T2) | JSON | de lijst cijfers zit in de leerling; JSON heeft lijsten en getallen, en een app leest het direct in |
| c (T2) | CSV | alle metingen hebben dezelfde kolommen, en de namen van de kolommen staan maar één keer: dat scheelt veel bytes bij 100.000 rijen |
| d (T2) | XML | een officieel afgesproken indeling voor documenten (zoals bij RSS-feeds); dit is de typische keuze voor XML |

Bij d is JSON ook goed als het antwoord de lijst met labels noemt (JSON kent lijsten). Bij c is JSON niet goed: elke meting herhaalt de namen van de kolommen. Let op: dit is een vuistregel; veel programma's lezen meer dan één vorm.

## Opdracht 4 (havo)

**a.** (T1) 9. Noor 4, Yara 2, Lotte 3, Fenna 0: 4 + 2 + 3 + 0 = 9. Veelgemaakt: het aantal leerlingen in 4V (4) printen, of alle cijfers (24).

**b.** (T1) `TypeError: can only concatenate str (not "int") to str`. De waarde uit een CSV is tekst. De melding is gelijk in Python 3.8 en nieuwer.

**c.** (T1) `print(int(rij["leerling_id"]) + 1)`.

**d.** (T2)

```python
import json
with open("cijfers.json", encoding="utf-8") as bestand:
    leerlingen = json.load(bestand)
totaal = 0
for c in leerlingen[1]["cijfers"]:
    totaal = totaal + c["cijfer"]
print(round(totaal / len(leerlingen[1]["cijfers"]), 2))
```

Uitvoer: 8.38 (33,5 gedeeld door 4 is 8,375, afgerond 8.38). Een leerling die op naam wil zoeken in plaats van `[1]`, schrijft een `for`-lus met een `if leerling["voornaam"] == "Noor"`; ook goed.

## Opdracht 5 (vwo)

**a.** (T1) Sam 4 en Noor 4.

**b.** (T2) Fenna 0: `<cijfers>` is bij haar leeg, dus `len` is 0. Volledige uitvoer: Sam 4, Noor 4, Daan 4, Yara 2, Milan 4, Lotte 3, Ravi 3, Fenna 0. `.find("voornaam")` geeft het eerste kindelement met die tag, `.text` de tekst eruit (altijd tekst).

**c.** (I) Zonder `delimiter` ziet `DictReader` één lange kolomnaam, `'leerling_id;voornaam;klas;woonplaats'`, en `rij["voornaam"]` geeft een `KeyError: 'voornaam'`.

**d.** (T1) `csv.DictReader(bestand, delimiter=";")`. Een CSV-bestand is dus niet overal hetzelfde: een bestand zegt niet welk scheidingsteken het gebruikt. Dit geldt voor de Nederlandse regio-instellingen van gangbare spreadsheetprogramma's; bij andere instellingen kan het een komma zijn. Bron: Python 3-documentatie, csv — CSV File Reading and Writing (docs.python.org); RFC 4180 (rfc-editor.org); Microsoft Support (support.microsoft.com).

**e.** (T2)

```python
import csv
import json
leerlingen = []
with open("leerlingen.csv", encoding="utf-8") as bestand:
    for rij in csv.DictReader(bestand):
        leerlingen.append(rij)
with open("leerlingen_uit.json", "w", encoding="utf-8") as bestand:
    json.dump(leerlingen, bestand, indent=2, ensure_ascii=False)
```

**f.** (I) In het nieuwe bestand staat `"leerling_id": "1"` (met aanhalingstekens) en in `leerlingen.json` `"leerling_id": 1`. CSV kent geen getallen, dus `DictReader` leest ze als tekst en `json.dump` schrijft ze als tekst. Wil je getallen, dan zet je `int(rij["leerling_id"])` om vóór het opslaan.

## Opdracht 6 (extra)

**a.** (I) Na de eerste drie cijfers uit `cijfers.csv` (alle van Sam): `{"1": [{"vak": "Wiskunde", "cijfer": 6.5}, {"vak": "Engels", "cijfer": 7.0}, {"vak": "Informatica", "cijfer": 8.0}]}`.

**b.** (I) Een mogelijke aanpak: een lege dictionary, en per regel `if sleutel not in groepen: groepen[sleutel] = []`, dan `append`. Het cijfer eerst met `float()` omzetten.

## Exit-ticket

1. (R) XML. De waarde is `4H`, de tekst tussen de tags (doel 1). Wie "HTML" zegt: HTML heeft ook tags, maar andere; bij XML kies je de namen van de tags zelf. Veelgemaakte fout: `klas` als waarde noemen (de tagnaam in plaats van de tekst ertussen).
2. (R) Tekst (`str`), ook al staan er cijfers (doel 2). Met `int(...)` maak je er een getal van. Veelgemaakte fout: "getal", omdat het eruitziet als een getal.
3. (I) JSON: de lijst zit in de leerling, en JSON kent lijsten (doel 3). CSV kan het alleen met Sam herhaald; XML kan ook, maar is groter en voor dit doel niet nodig. Elk antwoord met een reden is goed. Veelgemaakte fout: "CSV, want dat is het kleinst" zonder te zeggen dat de lijst er dan niet in past.

## Veelgemaakte fouten

- CSV-waarden als getal gebruiken zonder `int()` of `float()`.
- `json.load` vergeten en het bestand met een `for`-lus regel voor regel lezen: dan zijn het teksten, geen dictionaries.
- `json.load(bestand)` verwarren met `json.loads` (van een tekst, met `s` van string): niet behandeld; de les gebruikt alleen `load`.
- Denken dat CSV, JSON en XML "dezelfde bestanden" zijn: de gegevens zijn gelijk, de vorm bepaalt wat je er makkelijk mee doet.
- Bij XML de eindtag vergeten of de tags verkeerd nesten.
