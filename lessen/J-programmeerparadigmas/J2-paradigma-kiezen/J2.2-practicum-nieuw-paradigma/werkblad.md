# Werkblad J2.2: Practicum, een programma in een nieuw paradigma

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Je zet vandaag een programma om van imperatief naar een nieuw paradigma. Het gedrag verandert niet; de code wel. Het vangnet is de uitvoer.

## Het programma (`startcode.py`)

Een klas met vier leerlingen. Het programma geeft de namen van de leerlingen met een voldoende gemiddelde (5,5 of hoger), de leerling met het hoogste gemiddelde, en een rapport.

```python
leerlingen = [
    {"naam": "Sam", "cijfers": [7.0, 5.0, 6.5]},
    {"naam": "Noor", "cijfers": [4.5, 5.0, 5.5]},
    {"naam": "Daan", "cijfers": [8.5, 9.0, 7.5]},
    {"naam": "Yara", "cijfers": [5.0, 5.5, 6.0]},
]


def gemiddelde(cijfers):
    totaal = 0
    for cijfer in cijfers:
        totaal = totaal + cijfer
    return totaal / len(cijfers)


def is_voldoende(leerling):
    return gemiddelde(leerling["cijfers"]) >= 5.5


def namen_voldoende(leerlingen):
    namen = []
    for leerling in leerlingen:
        if is_voldoende(leerling):
            namen.append(leerling["naam"])
    return namen


def beste(leerlingen):
    beste_leerling = leerlingen[0]
    for leerling in leerlingen:
        if gemiddelde(leerling["cijfers"]) > gemiddelde(beste_leerling["cijfers"]):
            beste_leerling = leerling
    return beste_leerling["naam"]


def rapport(leerlingen):
    for leerling in leerlingen:
        uitslag = "voldoende"
        if not is_voldoende(leerling):
            uitslag = "onvoldoende"
        print(leerling["naam"], round(gemiddelde(leerling["cijfers"]), 1), uitslag)


print(namen_voldoende(leerlingen))
print(beste(leerlingen))
rapport(leerlingen)
```

## Het vangnet

Zo ziet de uitvoer eruit. Jouw omzetting klopt pas als de uitvoer **precies** zo is. Regel 1 en 2 zijn voor havo mijlpaal 3; vwo doet alle zes.

```text
['Sam', 'Daan', 'Yara']
Daan
Sam 6.2 voldoende
Noor 5.0 onvoldoende
Daan 8.3 voldoende
Yara 5.5 voldoende
```

Let op Yara: zij heeft precies 5,5 en is dus voldoende.

## Mijlpalen

| # | Mijlpaal | Paraaf docent |
| --- | --- | --- |
| 1 | Route gekozen en `startcode.py` geeft de uitvoer van het vangnet | |
| 2 | Eerste stuk omgezet, vangnet groen (ik wijs aan waar het paradigma zit) | |
| 3 | De uitvoer is gelijk (havo: regel 1 en 2, vwo: alle zes) | |
| 4 | De vergelijking in vier zinnen (huiswerk) | |

## Stap 1: opstarten (3 minuten, traceren)

Open `startcode.py`, voer het uit en vergelijk de uitvoer met het vangnet. Staat er iets anders? Kijk dan of de getallen goed zijn.

## Stap 2: kies je route (1 minuut, uitleggen)

Ik kies: functioneel / objectgeoriënteerd (omcirkel). Mijn reden in één zin:

........................................................................

## Stap 3: zet het eerste stuk om (6 minuten, schrijven)

Doe één stap tegelijk en voer na elke stap uit: de uitvoer moet gelijk blijven.

**Functionele route.** Bouwstenen:

- `gemiddelde` kan korter: `sum` en `len`.
- `namen_voldoende` wordt een `filter` met `is_voldoende`, en een `map` die de naam pakt. Je hebt een functie `naam_van(leerling)` nodig.
- Niets in je functies verandert iets buiten die functie, en er is geen `print` in een functie die iets moet teruggeven.

**Objectgeoriënteerde route.** Bouwstenen:

- Een klasse `Leerling` met `__init__(self, naam, cijfers)` en de methoden `gemiddelde(self)` en `is_voldoende(self)`.
- De vier leerlingen maak je zo:

```python
klas = [
    Leerling("Sam", [7.0, 5.0, 6.5]),
    Leerling("Noor", [4.5, 5.0, 5.5]),
    Leerling("Daan", [8.5, 9.0, 7.5]),
    Leerling("Yara", [5.0, 5.5, 6.0]),
]
```

- In een methode staat `self.cijfers`, niet `cijfers`.
- Een methode mag een andere methode van hetzelfde object aanroepen: `self.gemiddelde()`.

## Stap 4: de rest van het basisdeel (8 minuten, schrijven)

Zet `namen_voldoende` en `beste` om.

**Functionele route.** Voor `beste` gebruik je `reduce`: `from functools import reduce`. Je schrijft een functie `hoogste(a, b)` die van twee leerlingen degene met het hoogste gemiddelde teruggeeft (bij gelijke gemiddelden de eerste). Dan geeft `reduce(hoogste, leerlingen, leerlingen[0])` de beste leerling (de beginwaarde is de eerste leerling, zoals in J1.3).

**Objectgeoriënteerde route.** Een klasse `Klas` met `__init__(self, leerlingen)`, een methode `namen_voldoende(self)` en een methode `beste(self)`. `Klas` bewaart de lijst met `Leerling`-objecten in `self.leerlingen`. Een methode van `Klas` roept methoden van `Leerling` aan, bijvoorbeeld `leerling.is_voldoende()`.

## Stap 5: `rapport` (vwo, 6 minuten, schrijven)

Zet ook `rapport` om. Functioneel: een functie `regel(leerling)` die een tekst teruggeeft; het hoofdprogramma print. Objectgeoriënteerd: een methode `regel(self)` bij `Leerling` en een methode `rapport(self)` bij `Klas`. Vergelijk met de laatste vier regels van het vangnet.

## Stap 6: de vergelijking (huiswerk, 10 minuten, uitleggen)

Schrijf vier zinnen. Gebruik de keuzekaart van J2.1.

| | Jouw zin |
| --- | --- |
| **Wat bleef gelijk en wat veranderde?** | |
| **Waar zit het paradigma?** (noem een regel) | |
| **Criterium 1** (begrijpelijk, wijzigbaar of testbaar): beter, slechter of gelijk, en waarom | |
| **Een nadeel van de nieuwe versie** | |

## Stap 7: de wijzigingstest (vwo, huiswerk, 15 minuten, schrijven)

Nieuwe eis: een gemiddelde van 5,0 tot 5,5 is niet "onvoldoende" maar "herkansing". Noor krijgt dan "Noor 5.0 herkansing".

Voer de eis door in de oude versie (`startcode.py`) en in jouw nieuwe versie. Tel per versie hoeveel regels je aanpast of toevoegt.

| | Oude versie | Nieuwe versie |
| --- | --- | --- |
| Regels aangepast of toegevoegd | | |
| In hoeveel functies of methoden ingegrepen | | |

Wat zegt dit over het criterium wijzigbaar bij dit programma?

........................................................................

## Logboek

Wat is af en wat doe ik thuis?

........................................................................
