# Werkblad J2.2: Practicum: een programma omzetten naar een ander paradigma

Naam: ............................................  Klas: ..............

**Dit leer je.** Je bouwt een programma om naar een andere stijl en controleert of het nog klopt.

Je zet een programma om van imperatief naar een ander paradigma. De code verandert, het gedrag niet. Het vangnet is de uitvoer.

## Het programma (`startcode.py` krijg je van je docent)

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

Dit is de uitvoer van `startcode.py`. Jouw omzetting klopt pas als de uitvoer **precies** zo is. Havo zet het programma voor uitvoerregel 1 en 2 om, vwo alle zes.

```text
['Sam', 'Daan', 'Yara']
Daan
Sam 6.2 voldoende
Noor 5.0 onvoldoende
Daan 8.3 voldoende
Yara 5.5 voldoende
```

Let op Yara: zij heeft precies 5,5 gemiddeld, en dat is voldoende.

## Mijlpalen

| # | Mijlpaal | Paraaf |
| --- | --- | --- |
| 1 | Route gekozen, en `startcode.py` geeft de uitvoer van het vangnet | |
| 2 | Eerste stuk omgezet, de uitvoer klopt nog, en ik wijs aan waar het paradigma zit | |
| 3 | De uitvoer is gelijk aan het vangnet (havo: uitvoerregel 1 en 2, vwo: alle zes) | |
| 4 | De vergelijking in vier zinnen | |

## Stap 1: start het programma

Open `startcode.py` en voer het uit. Vergelijk de uitvoer met het vangnet. Staat er iets anders? Kijk dan of je de cijfers goed hebt.

## Stap 2: kies je route

Omcirkel je route: functioneel / objectgeoriënteerd. Schrijf je reden op in één zin.

........................................................................

## Stap 3: zet het eerste stuk om

Zet één stukje tegelijk om. Voer na elk stukje het programma uit: de uitvoer moet gelijk blijven.

**Functionele route.**

- Maak `gemiddelde` korter met `sum` en `len`.
- Maak van `namen_voldoende` een `filter` met `is_voldoende`, en een `map` die de naam pakt. Daarvoor schrijf je een functie `naam_van(leerling)`.
- Een functie verandert niets buiten zichzelf. Een functie die iets moet teruggeven, bevat geen `print`.

**Objectgeoriënteerde route.**

- Schrijf een klasse `Leerling` met `__init__(self, naam, cijfers)` en de methoden `gemiddelde(self)` en `is_voldoende(self)`.
- Maak de vier leerlingen zo:

```python
klas = [
    Leerling("Sam", [7.0, 5.0, 6.5]),
    Leerling("Noor", [4.5, 5.0, 5.5]),
    Leerling("Daan", [8.5, 9.0, 7.5]),
    Leerling("Yara", [5.0, 5.5, 6.0]),
]
```

- In een methode schrijf je `self.cijfers`, niet `cijfers`.
- Een methode mag een andere methode van hetzelfde object aanroepen: `self.gemiddelde()`.
- Laat de oude functies en de oude lijst staan. Zet de klasse en `klas` erboven of eronder.
- Controleer met `print(klas[3].gemiddelde(), klas[3].is_voldoende())`. Er moet `5.5 True` komen.

## Stap 4: zet `namen_voldoende` en `beste` om

**Functionele route.** Voor `beste` gebruik je `reduce` (`from functools import reduce`). Schrijf een functie `hoogste(a, b)` die van twee leerlingen degene met het hoogste gemiddelde teruggeeft; bij gelijke gemiddelden is dat `a`. Dan geeft `reduce(hoogste, leerlingen, leerlingen[0])` de beste leerling: `reduce` vergelijkt steeds de beste tot nu toe met de volgende leerling.

**Objectgeoriënteerde route.** Schrijf een klasse `Klas` met `__init__(self, leerlingen)` en de methoden `namen_voldoende(self)` en `beste(self)`. `Klas` bewaart de lijst met `Leerling`-objecten in `self.leerlingen`. Een methode van `Klas` roept methoden van `Leerling` aan, zoals `leerling.is_voldoende()`. Maak daarna `mijn_klas = Klas(klas)` en print daarmee uitvoerregel 1 en 2.

**Beide routes.** Vervang onderaan de twee oude print-regels door die van jouw versie. Haal de controleregel van stap 3 weg. Vwo doet bij stap 5 hetzelfde met `rapport(leerlingen)`.

## Stap 5: zet `rapport` om (vwo)

Zet ook `rapport` om, en vergelijk met de laatste vier regels van het vangnet.

- Functioneel: een functie `regel(leerling)` geeft een tekst terug. Het hoofdprogramma print.
- Objectgeoriënteerd: een methode `regel(self)` bij `Leerling` en een methode `rapport(self)` bij `Klas`.

## Stap 6: vergelijk de oude en de nieuwe versie

Vul de tabel in. Gebruik de keuzekaart van vorige les (probleem, keuze, voordeel, nadeel, alternatief).

| | Jouw zin |
| --- | --- |
| **Wat bleef gelijk en wat veranderde?** | |
| **Waar zit het paradigma?** Noem een regel. | |
| **Begrijpelijk, wijzigbaar of testbaar:** is de nieuwe versie beter, slechter of gelijk? Waarom? | |
| **Een nadeel van de nieuwe versie** | |

## Stap 7: voer een nieuwe eis door (vwo)

Nieuwe eis: een gemiddelde vanaf 5,0 en onder 5,5 is niet "onvoldoende" maar "herkansing". Noor krijgt dan "Noor 5.0 herkansing".

**a.** Voer de eis door in `startcode.py` en in jouw nieuwe versie. Tel per versie wat je aanpast.

| | Oude versie | Nieuwe versie |
| --- | --- | --- |
| Regels aangepast of toegevoegd | | |
| Aantal functies of methoden waarin je iets veranderde | | |

**b.** Wat zegt dit over hoe wijzigbaar de twee versies zijn?

........................................................................

**c.** (extra) Bedenk een eis die in je nieuwe versie op minder plekken ingrijpt dan in de oude. Lukt dat niet bij dit programma? Leg uit waarom.

........................................................................

## Logboek

Wat is af, en wat doe je thuis?

........................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Stap 1, hint 1.** Vergelijk regel voor regel. Bij welke leerling zie je het verschil?
- **Stap 3, hint 1.** Kies één functie. Verander alleen die en voer het programma uit.
- **Stap 3, hint 2.** Functioneel: welke functie telt een lijst op, en welke telt de getallen? Kijk ook wat `map` je geeft.
- **Stap 3, hint 3.** Objectgeoriënteerd: begin met `class Leerling:`. Wat moet `__init__` op `self` bewaren?
- **Stap 4, hint 1.** Functioneel: welke van twee leerlingen geeft `hoogste(a, b)` terug?
- **Stap 4, hint 2.** Objectgeoriënteerd: kopieer de oude lus. Waar haalt de methode nu de lijst en de naam vandaan?
- **Stap 5, hint 1.** Laat `regel` de tekst met `return` teruggeven. Het printen gebeurt daarbuiten.
- **Stap 6, hint 1.** Leg de oude en nieuwe `is_voldoende` naast elkaar. Wat moet een lezer weten om ze te snappen?
- **Stap 7, hint 1.** Zoek eerst waar het woord `onvoldoende` wordt gekozen.
- **Stap 7, hint 2.** Bij c: in welke versie staat elk soort gedrag op een eigen plek?
