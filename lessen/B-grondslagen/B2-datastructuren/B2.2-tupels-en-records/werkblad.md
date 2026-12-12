# Werkblad B2.2: Tupels en records

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Drie manieren om gegevens bij elkaar te bewaren:

- Een **tupel** is een vaste groep waarden in een vaste volgorde, met een vaste lengte: `(52.37, 4.89)`.
- Een **record** is een groep waarden met **veldnamen**, vaak van verschillende soorten. In Python is een record een dictionary: `{"naam": "Noor", "klas": "4a"}`.
- Een **rij** (in Python een lijst) bewaart veel waarden van hetzelfde soort, met een **index**: `[18, 21, 19]`.

De vier **elementaire datatypen**: tekst (`str`), geheel getal (`int`), kommagetal (`float`) en waar of onwaar (`bool`, de waarde is `True` of `False`).

Drie vragen om te kiezen: Zijn de waarden van hetzelfde soort? Is het aantal vast? Heeft elke waarde een eigen betekenis die je wilt kunnen zien?

## Opdracht 1: tupel, record of rij? (havo)

Kies bij elk gegeven tupel, record of rij en schrijf er een reden bij (hetzelfde soort waarden? vast aantal? eigen betekenis?).

| gegeven | tupel, record of rij? | reden |
| --- | --- | --- |
| de rapportcijfers van één leerling voor al zijn vakken | | |
| de afmetingen van een foto in pixels: `(1920, 1080)` | | |
| een film met titel, regisseur, jaar en of je hem gezien hebt | | |
| de namen van alle spelers in een team | | |
| de coördinaten van een speler op een spelbord: `(4, 7)` | | |

## Opdracht 2: een boek als record

Een boek in een bibliotheek heeft een titel ("Het geheim van de oude klok"), een auteur ("A. de Vries"), een jaar van uitgave (1998) en een veld dat zegt of het is uitgeleend (nee).

**a.** (schrijven) Vul de tabel in: veldnaam, waarde en datatype.

| veldnaam | waarde | datatype |
| --- | --- | --- |
| titel | "Het geheim van de oude klok" | |
| | | |
| | | |
| | | |

**b.** (schrijven) Schrijf het record als dictionary in Python. Begin zo: `boek = {"titel": ...`

**c.** (schrijven) Welke regel vraagt het jaar van het boek op? En welke regel zet `uitgeleend` op `True`?

## Opdracht 3: code lezen

```python
plek = (52.37, 4.89)
print(plek[0])
breedte, lengte = plek
print(lengte)
leerling = {"naam": "Noor", "klas": "4a", "kluisnummer": 214}
print(leerling["klas"])
leerling["klas"] = "4b"
print(leerling)
plek[0] = 53.0
```

**a.** (traceren) Wat print elke `print`? Schrijf de uitvoer op.

**b.** (traceren) De laatste regel geeft een foutmelding. Welke? Waarom mag dit bij `leerling` wel en bij `plek` niet?

**c.** (uitleggen) Wat zou `leerling[1]` doen? Waarom is `leerling["klas"]` beter dan een index?

## Opdracht 4: kiezen en verdedigen

Kies een tupel, een record of een rij. Schrijf in één zin waarom, met de drie vragen.

**a.** Een schaakprogramma bewaart de plaats van een stuk op het bord: een letter (de kolom) en een cijfer (de rij), bijvoorbeeld `("e", 4)`.

**b.** Een sportclub bewaart per lid naam, geboortedatum, of het contributie betaald heeft en het aantal wedstrijden dat het lid gespeeld heeft.

**c.** (lastig) Een pixel op het scherm heeft een rode, groene en blauwe waarde, bijvoorbeeld 200, 80 en 0. Kun je een tupel kiezen, of een record? Geef bij elk een goed argument en kies er dan één.

## Opdracht 5: een rij van records (vwo: 5a en 5b in de les; havo: huiswerk)

```python
leerlingen = [
    {"naam": "Noor", "klas": "4a", "kluisnummer": 214},
    {"naam": "Daan", "klas": "4b", "kluisnummer": 87},
    {"naam": "Eva",  "klas": "4a", "kluisnummer": 130},
]
```

**a.** (traceren) Wat geven `leerlingen[2]["naam"]` en `len(leerlingen)`? En `leerlingen[0]["kluisnummer"] + leerlingen[1]["kluisnummer"]`?

**b.** (schrijven) Schrijf een `for`-lus die de naam print van elke leerling uit klas `"4a"`.

**c.** (schrijven, vwo, huiswerk) Schrijf de functie `namen_in_klas(leerlingen, klas)` die een lijst teruggeeft met de namen van alle leerlingen uit die klas. Test met `"4a"` en met `"5c"`. Wat geeft de functie voor een klas zonder leerlingen?

## Opdracht 6: een record als klasse (vwo, huiswerk)

Je kent klassen uit D1.26.

**a.** (schrijven) Schrijf een klasse `Leerling` met de attributen `naam`, `klas` en `kluisnummer` (via `__init__`). Maak `noor = Leerling("Noor", "4a", 214)` en print haar klas.

**b.** (uitleggen) Hoort `klas` bij een record bij de veldnamen of bij de datatypen? Hoe heet een veldnaam bij een klasse, en hoe vraag je het veld op?

**c.** (uitleggen) Je typt per ongeluk `noor.kals`. Wat gebeurt er? En wat gebeurt er bij `leerling["kals"]` bij de dictionary? Welke manier vind je fijner, en waarom?

## Opdracht 7: een tupel met veldnamen (extra, met computer)

```python
from collections import namedtuple

Plek = namedtuple("Plek", ["breedte", "lengte"])
amsterdam = Plek(52.37, 4.89)
print(amsterdam.breedte)
print(amsterdam[1])
```

`namedtuple` maakt een tupel waarvan je de plekken ook bij hun naam kunt noemen.

**a.** (traceren) Voorspel wat de twee `print`-regels geven. Draai het daarna.

**b.** (uitleggen) Probeer `amsterdam.breedte = 53`. Wat gebeurt er? Is dit een tupel of een record? Leg uit.
