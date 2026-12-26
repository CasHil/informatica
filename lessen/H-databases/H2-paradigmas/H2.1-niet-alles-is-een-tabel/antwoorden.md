# Antwoorden H2.1: Databases zonder tabellen: documenten en grafen

Alle code is uitgevoerd met Python 3.11. De foutmelding in 2g is in alle versies van Python 3 hetzelfde.

## Opdracht 1

**a en b.**

```python
boek = {
    "titel": "Tijd voor thee",
    "soort": "roman",
    "auteurs": ["Mira Vos"],
    "paginas": 288,
    "jaar": 2020,
    "reviews": [{"lezer": "Yara", "punten": 5}],
}
```

Let op bij het corrigeren:

- `auteurs` is een lijst, ook met één auteur. Zonder blokhaken past een tweede auteur er later niet bij.
- `reviews` is een lijst met een dictionary erin, ook met één review.
- `288` en `2020` zijn getallen, geen tekst: geen aanhalingstekens. Titel en soort wel.
- De volgorde van de vakjes mag anders. Bij een dictionary maakt de volgorde niets uit.

## Opdracht 2 (havo)

| | uitkomst | uitleg |
| --- | --- | --- |
| **a** | `96` | het getal bij `duur` |
| **b** | `'Daan Kok'` | index 2 is het derde element |
| **c** | `'Milan'` | index 1 is de tweede beoordeling, daarvan de sleutel `kijker` |
| **d** | `3` | de lijst heeft drie acteurs |
| **e** | `7` | 4 plus 3 (de eerste en de derde beoordeling) |
| **f** | `False` | het vakje `jaar` bestaat niet |
| **g** | `KeyError: 'jaar'` | je vraagt naar een vakje dat er niet is |

**h.**

```python
if "jaar" in film:
    print(film["jaar"])
```

**h** is een aanpasopdracht: de regel `print(film["jaar"])` geeft `KeyError: 'jaar'`; met de `if` ervoor print hij niets.

Veelgemaakte fouten:

- b: `Noor Bos` (telt vanaf 1) of een foutmelding.
- c: `Yara` (index 0) of `5` (het cijfer in plaats van de sleutel `kijker`).
- e: `12` (alle drie opgeteld) of `9` (de tweede en de derde).
- h: `if film["jaar"]:` geeft dezelfde `KeyError`. Je moet vragen of het vakje er is, niet naar de waarde.

## Opdracht 3

**a.**

```python
vrienden = {
    "Yara": ["Noor", "Milan"],
    "Noor": ["Yara", "Sam"],
    "Milan": ["Yara", "Lotte"],
    "Sam": ["Noor"],
    "Lotte": ["Milan"],
}
```

Wat er nog bij moet: `"Yara"` in de lijsten van Noor en Milan, en de sleutels `"Sam"` (met `["Noor"]`) en `"Lotte"` (met `["Milan"]`). De volgorde in de lijsten mag anders. Veelgemaakte fout: elke vriendschap maar één keer opschrijven, dus Sam of Lotte ontbreekt als sleutel. Vraag: "Kun je van Sam zijn vrienden vinden?"

**b.**

| van | naar | aantal stappen | pad |
| --- | --- | --- | --- |
| Yara | Lotte | 2 | Yara, Milan, Lotte |
| Yara | Sam | 2 | Yara, Noor, Sam |

Er is geen kortere weg: ze zijn niet rechtstreeks bevriend.

**c.** **Sterrenkijken** (via Noor en via Milan) en **Tijd voor thee** (via Milan). *Code en koffie* valt af: dat las Yara zelf al.

**d.** **Yara.** Sam kent alleen Noor, en de vrienden van Noor zijn Yara en Sam zelf. Wie Sam zelf noemt, vergeet dat de weg terug naar Sam niet telt.

## Opdracht 4 (vwo)

**a.** **Document.** Elk soort voorwerp heeft andere vakjes (schilder, vindplaats, materiaal), en elke pagina toont alles van één voorwerp. Een tabel zou veel lege vakjes krijgen, of een tabel per soort.

**b.** **Tabel.** Veel gelijke rijen (uitleningen) die je moet tellen en groeperen. Dat is wat een tabel met een zoekopdracht goed kan.

**c.** **Graaf.** De vraag gaat over verbindingen, en het aantal stappen ligt van tevoren niet vast.

**d.** Een document kan binnen één vakje een lijst hebben (`auteurs`) en een lijst met dictionaries (`reviews`). In een tabel mag elke cel maar één waarde hebben. Wil je het toch in tabellen, dan heb je meer tabellen nodig (boeken, auteurs, reviews) en koppelingen ertussen. Ook hebben documenten niet allemaal dezelfde vakjes: een e-boek heeft `bestandsgrootte_mb` en geen `paginas`.

Veelgemaakte fout bij a: "tabel, want een museum heeft een database". De leerling kiest op gewoonte. Vraag: "Hoeveel lege vakjes krijg je?"

## Opdracht 5

**a.**

```
Aantal pagina's samen: 552
Tips voor Sam: ['Code en koffie', 'Sterrenkijken']
```

**b.** Het totaal wordt **840** (552 plus 288). De komma ontbreekt vaak: dan geeft `json.load` een foutmelding (`json.decoder.JSONDecodeError`, de tekst verschilt per versie). Het nieuwe boek heeft `paginas`, dus de `if` in `pagina_totaal` telt het mee.

**c.** Toevoegen:

```python
print("Tips voor Lotte:", tips("Lotte"))
```

Uitkomst: `Tips voor Lotte: ['Sterrenkijken']`. Lotte kent alleen Milan, en Milan las alleen *Sterrenkijken*, dat Lotte nog niet las.

**d.**

```python
def boeken_van(auteur, boeken):
    titels = []
    for boek in boeken:
        if auteur in boek["auteurs"]:
            titels.append(boek["titel"])
    return titels
```

`boeken_van("Eva Lind", boeken)` geeft `['Het stille meer', 'Sterrenkijken']`. Elk document heeft `auteurs`, dus een controle met `in boek` is hier niet nodig.

**e.**

```python
def gemiddelde(boek):
    totaal = 0
    for review in boek["reviews"]:
        totaal = totaal + review["punten"]
    return totaal / len(boek["reviews"])
```

Na opdracht 5b staat ook *Tijd voor thee* in `boeken.json`: *Het stille meer* 4.5, *Code en koffie* 4.0, *Sterrenkijken* 4.0 en *Tijd voor thee* 5.0. Het hoogste gemiddelde heeft dan **Tijd voor thee** (één review). Wie 5b oversloeg, vindt **Het stille meer**; dat is ook goed.

## Opdracht 6 (extra)

**a.** Eigen antwoord. Controleer op een lijst, een lijst met dictionaries, aanhalingstekens en komma's. De klasgenoot controleert de vijf uitkomsten.

**b.** Een goed antwoord noemt een vraag die veel documenten tegelijk nodig heeft. Twee voorbeelden: "Hoeveel afleveringen zijn er per jaar?" past beter bij een tabel, want je telt veel gelijke rijen. "Welke spelers hebben via via samen gespeeld?" past beter bij een graaf, want je volgt lijnen.

## Exit-ticket

1. Doel 1. `{"titel": "Sterrenkijken", "soort": "e-boek", "auteurs": ["Eva Lind"], "bestandsgrootte_mb": 4.2, "jaar": 2022}`. Geen vakje `paginas`. Streng nakijken op: `auteurs` als lijst. Reviews mogen erbij, maar hoeven niet. Veelgemaakte fouten: `auteurs` als tekst zonder blokhaken, en `paginas` toch erbij zetten of op 0 laten staan.
2. Doel 1. `{"Sam": ["Noor", "Daan"], "Noor": ["Sam", "Yara"], "Daan": ["Sam"], "Yara": ["Noor"]}`. Elke vriendschap bij beide kanten. Veelgemaakte fouten: de lijnen maar één kant op opschrijven (Sam kent Noor, maar Noor kent Sam niet), of Yara als sleutel vergeten.
3. Doel 3. De **graaf**: de verbindingen zijn het gegeven en je volgt lijnen, ook als je het aantal stappen niet kent. Veelgemaakte fouten: "tabel, want je kunt koppelen" (het kan, maar het kost per stap een koppeling) en "document, want het ook kan".
4. Eigen antwoord. Gebruik de antwoorden voor de start van H2.2.
