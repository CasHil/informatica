# Werkblad B2.2: Tupels en records: gegevens die bij elkaar horen

Naam: ............................................  Klas: ..............

> **Drie manieren om gegevens bij elkaar te bewaren.**
>
> - Een **tupel** is een vaste groep waarden in een vaste volgorde: `(52.37, 4.89)`. Je verandert er niets in.
> - Een **record** is een groep waarden met **veldnamen**, vaak van verschillende soorten. In Python is een record een dictionary: `{"naam": "Noor", "klas": "4a"}`.
> - Een **rij** (in Python een lijst) bewaart veel waarden van hetzelfde soort, met een **index**: `[18, 21, 19]`.
>
> Elke waarde heeft een **datatype**: tekst (`str`), geheel getal (`int`), kommagetal (`float`) of waar of onwaar (`bool`, de waarde `True` of `False`).

> **Zo kies je.** Stel jezelf drie vragen. Zijn de waarden van hetzelfde soort? Is het aantal vast? Heeft elke waarde een eigen betekenis die je wilt kunnen zien?

## Opdracht 1: kies tupel, record of rij (havo)

Vul de tabel in. Schrijf bij de reden het antwoord op een van de drie vragen.

| gegeven | tupel, record of rij? | reden |
| --- | --- | --- |
| alle cijfers die één leerling dit jaar voor wiskunde haalt | | |
| de afmetingen van een foto in pixels: `(1920, 1080)` | | |
| een film met titel, regisseur, jaar en of je hem gezien hebt | | |
| de namen van alle spelers in een team | | |
| de coördinaten van een speler op een spelbord: `(4, 7)` | | |

## Opdracht 2: schrijf een boek als record

Een boek in de bibliotheek heeft een titel ("Het geheim van de oude klok"), een auteur ("A. de Vries"), een jaar van uitgave (1998) en een veld dat zegt of het is uitgeleend (nee).

**a.** Vul de tabel in: veldnaam, waarde en datatype.

| veldnaam | waarde | datatype |
| --- | --- | --- |
| titel | "Het geheim van de oude klok" | |
| | | |
| | | |
| | | |

**b.** Schrijf het record als dictionary in Python. Begin zo: `boek = {"titel": ...`

**c.** Schrijf de regel die het jaar van het boek opvraagt.

**d.** Schrijf de regel die `uitgeleend` op `True` zet.

## Opdracht 3: lees de code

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

`breedte, lengte = plek` pakt het tupel uit: de eerste waarde gaat in `breedte`, de tweede in `lengte`.

**a.** Schrijf op wat elke `print` geeft.

**b.** De laatste regel geeft een foutmelding. Welke?

**c.** Leg uit waarom je de klas van `leerling` wel mag veranderen en een waarde in `plek` niet.

**d.** Wat gebeurt er bij `leerling[1]`?

**e.** Waarom is `leerling["klas"]` beter dan een index?

## Opdracht 4: kies en verdedig

Kies een tupel, een record of een rij. Schrijf in één zin waarom, met de drie vragen.

**a.** Een schaakprogramma bewaart de plaats van een stuk op het bord: een letter (de kolom) en een cijfer (de rij), bijvoorbeeld `("e", 4)`.

**b.** Een sportclub bewaart per lid de naam, de geboortedatum, of het lid de contributie heeft betaald en hoeveel wedstrijden het lid heeft gespeeld.

**c.** Een pixel op het scherm heeft een rode, een groene en een blauwe waarde, bijvoorbeeld 200, 80 en 0. Geef een argument voor een tupel en een argument voor een record.

**d.** Kies bij c een tupel of een record, en schrijf waarom.

## Opdracht 5: een rij van records

```python
leerlingen = [
    {"naam": "Noor", "klas": "4a", "kluisnummer": 214},
    {"naam": "Daan", "klas": "4b", "kluisnummer": 87},
    {"naam": "Eva",  "klas": "4a", "kluisnummer": 130},
]
```

**a.** Wat geven `leerlingen[2]["naam"]`, `len(leerlingen)` en `leerlingen[0]["kluisnummer"] + leerlingen[1]["kluisnummer"]`?

**b.** Schrijf een `for`-lus die de naam print van elke leerling uit klas `"4a"`.

**c.** Schrijf de functie `namen_in_klas(leerlingen, klas)`. Die geeft een lijst terug met de namen van alle leerlingen uit die klas. Test hem met `"4a"`.

**d.** Wat geeft je functie bij `"5c"`, een klas zonder leerlingen?

## Opdracht 6: maak een record als klasse (vwo)

Je kent klassen uit de les over klassen (class, `__init__`, attributen).

**a.** Schrijf een klasse `Leerling` met de attributen `naam`, `klas` en `kluisnummer` (via `__init__`). Maak `noor = Leerling("Noor", "4a", 214)` en print haar klas.

**b.** Welk deel van je klasse is de veldnaam van het record? Hoe vraag je dat veld op?

**c.** Je typt per ongeluk `noor.kals`. Wat gebeurt er?

**d.** Wat gebeurt er bij `leerling["kals"]` als `leerling` een dictionary is?

**e.** Welke van de twee manieren vind je fijner? Schrijf waarom.

## Opdracht 7: een tupel met veldnamen (extra)

Je hebt een computer nodig.

```python
from collections import namedtuple

Plek = namedtuple("Plek", ["breedte", "lengte"])
amsterdam = Plek(52.37, 4.89)
print(amsterdam.breedte)
print(amsterdam[1])
```

Met `namedtuple` maak je een tupel waarvan je de plekken ook bij hun naam kunt noemen.

**a.** Voorspel wat de twee `print`-regels geven.

**b.** Voer het programma uit. Klopt je voorspelling?

**c.** Voeg de regel `amsterdam.breedte = 53` toe. Wat gebeurt er?

**d.** Is `amsterdam` een tupel of een record? Leg uit.
