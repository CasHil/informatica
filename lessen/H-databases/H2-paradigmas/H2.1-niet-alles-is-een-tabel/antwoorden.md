# Antwoorden H2.1: Niet alles is een tabel

Alle code is uitgevoerd met Python 3.11 of nieuwer. De foutmelding in 2g is in alle versies van Python 3 hetzelfde.

## Opdracht 1

**a en b.** (T1)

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

## Opdracht 2

| | uitkomst | uitleg |
| --- | --- | --- |
| **a** (T1) | `96` | het getal bij `duur` |
| **b** (T1) | `'Daan Kok'` | index 2 is het derde element |
| **c** (T1) | `'Milan'` | index 1 is de tweede beoordeling, daarvan de sleutel `kijker` |
| **d** (T1) | `3` | de lijst heeft drie acteurs |
| **e** (T1) | `7` | 4 plus 3 (de eerste en de derde beoordeling) |
| **f** (T1) | `False` | het vakje `jaar` bestaat niet |
| **g** (T1) | `KeyError: 'jaar'` | je vraagt naar een vakje dat er niet is |

**h.** (T2)

```python
if "jaar" in film:
    print(film["jaar"])
```

Veelgemaakte fouten:

- b: `Noor Bos` (telt vanaf 1) of een foutmelding.
- c: `Yara` (index 0) of `5` (het cijfer in plaats van de sleutel `kijker`).
- e: `12` (alle drie opgeteld) of `9` (de tweede en de derde).
- h: `if film["jaar"]:` geeft dezelfde `KeyError`. Je moet vragen of het vakje er is, niet naar de waarde.

## Opdracht 3

**a.** (T1)

```python
vrienden = {
    "Yara": ["Noor", "Milan"],
    "Noor": ["Yara", "Sam"],
    "Milan": ["Yara", "Lotte"],
    "Sam": ["Noor"],
    "Lotte": ["Milan"],
}
```

De volgorde in de lijsten mag anders. Veelgemaakte fout: elke vriendschap maar één keer opschrijven, dus Sam of Lotte ontbreekt als sleutel. Vraag: "Kun je van Sam zijn vrienden vinden?"

**b.** (T1) Van Yara naar Lotte: **2 stappen**, Yara, Milan, Lotte. Van Yara naar Sam: **2 stappen**, Yara, Noor, Sam. Er is geen kortere weg: ze zijn niet rechtstreeks bevriend.

**c.** (T2) De tips voor Yara: **Sterrenkijken** (via Noor en via Milan) en **Tijd voor thee** (via Milan). *Code en koffie* valt af: die las Yara zelf al. Twee stappen langs de lijnen: eerst vrienden, dan boeken.

**d.** (T2) Sam kent alleen Noor. Vrienden van Noor: Yara en Sam zelf. Dus **Yara**. (Sam kent Yara niet, maar Yara is een vriend van een vriend.) Een leerling die Sam zelf noemt, vergeet dat de weg terug naar Sam telt als niet nieuw.

## Opdracht 4 (vwo)

**a.** (T2) **Document.** Elk soort voorwerp heeft andere vakjes (schilder, vindplaats, materiaal), en elke pagina toont alles van één voorwerp. Een tabel zou veel lege vakjes krijgen, of een tabel per soort.

**b.** (T2) **Tabel.** Veel gelijke rijen (uitleningen) die je moet tellen en groeperen. Dat is wat een tabel met een zoekopdracht goed kan.

**c.** (T2) **Graaf.** De vraag gaat over verbindingen, en het aantal stappen ligt van tevoren niet vast.

**d.** (I) Een document kan binnen één vakje een lijst hebben (`auteurs`) en een lijst met dictionaries (`reviews`). In een tabel mag elke cel maar één waarde hebben. Wil je het toch in tabellen, dan heb je meer tabellen nodig (boeken, auteurs, reviews) en koppelingen ertussen. Ook hebben documenten niet allemaal dezelfde vakjes: een e-boek heeft `bestandsgrootte_mb` en geen `paginas`.

Veelgemaakte fout bij a: "tabel, want een museum heeft een database". De leerling kiest op gewoonte. Vraag: "Hoeveel lege vakjes krijg je?"

## Opdracht 5

**a.** (T1)

```
Aantal pagina's samen: 552
Tips voor Sam: ['Code en koffie', 'Sterrenkijken']
```

**b.** (T1) Het totaal wordt **840** (552 plus 288). De komma ontbreekt vaak: dan geeft `json.load` een foutmelding (`json.decoder.JSONDecodeError`, de tekst verschilt per versie). Het nieuwe boek heeft `paginas`, dus de `if` in `pagina_totaal` telt het mee.

**c.** (T2) Toevoegen:

```python
print("Tips voor Lotte:", tips("Lotte"))
```

Uitkomst: `Tips voor Lotte: ['Sterrenkijken']`. Lotte kent alleen Milan, en Milan las alleen *Sterrenkijken*, dat Lotte nog niet las.

**d.** (T2)

```python
def boeken_van(auteur, boeken):
    titels = []
    for boek in boeken:
        if auteur in boek["auteurs"]:
            titels.append(boek["titel"])
    return titels
```

`boeken_van("Eva Lind", boeken)` geeft `['Het stille meer', 'Sterrenkijken']`. Alle drie de documenten hebben `auteurs`, dus hier is geen controle met `in boek` nodig.

**e.** (I)

```python
def gemiddelde(boek):
    totaal = 0
    for review in boek["reviews"]:
        totaal = totaal + review["punten"]
    return totaal / len(boek["reviews"])
```

*Het stille meer* 4.5, *Code en koffie* 4.0, *Sterrenkijken* 4.0. Het hoogste gemiddelde heeft **Het stille meer**.

## Exit-ticket

1. (T1) Doel 1. `{"titel": "Sterrenkijken", "soort": "e-boek", "auteurs": ["Eva Lind"], "bestandsgrootte_mb": 4.2, "jaar": 2022}`. Geen vakje `paginas`. Streng nakijken op: `auteurs` als lijst. Reviews mogen erbij, maar hoeven niet. Veelgemaakte fouten: `auteurs` als tekst zonder blokhaken, en `paginas` toch erbij zetten of op 0 laten staan.
2. (T1) Doel 1. `{"Sam": ["Noor", "Daan"], "Noor": ["Sam", "Yara"], "Daan": ["Sam"], "Yara": ["Noor"]}`. Elke vriendschap bij beide kanten. Veelgemaakte fouten: de lijnen maar één kant op opschrijven (Sam kent Noor, maar Noor kent Sam niet), of Yara als sleutel vergeten.
3. (T2) Doel 3. De **graaf**: de verbindingen zijn het gegeven en je volgt lijnen, ook als je het aantal stappen niet kent. Veelgemaakte fouten: "tabel, want je kunt koppelen" (het kan, maar het kost per stap een koppeling) en "document, want het ook kan".
4. Eigen antwoord, geen label. Gebruik deze antwoorden voor de start van H2.2.
