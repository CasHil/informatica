# Werkblad B2.2: Tupels en records: gegevens die bij elkaar horen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je bewaart gegevens die bij elkaar horen zo, dat niemand hoeft te raden wat ze zijn.

> **Drie manieren om gegevens bij elkaar te bewaren.**
>
> - Een **tupel** is een vaste groep waarden in een vaste volgorde: `(52.37, 4.89)`. Je verandert er niets in.
> - Een **record** is een groep waarden met **veldnamen**, vaak van verschillende soorten. In Python is een record een dictionary: `{"naam": "Noor", "klas": "4a"}`.
> - Een **rij** (in Python een lijst) bewaart veel waarden van hetzelfde soort, met een **index**: `[18, 21, 19]`.
>
> Elke waarde heeft een **datatype**: tekst (`str`), geheel getal (`int`), kommagetal (`float`) of waar of onwaar (`bool`, de waarde `True` of `False`).

> **Zo kies je.** Stel jezelf drie vragen.
>
> 1. Zijn het veel waarden van hetzelfde soort?
> 2. Is het aantal vast? Nee: kies een rij. Ja: ga naar vraag 3.
> 3. Is er een vaste afspraak over de volgorde, zoals eerst x en dan y? Ja: kies een tupel. Nee: kies een record, want dan heb je namen nodig.

## Opdracht 1: kies tupel, record of rij (havo)

Vul de tabel in. Schrijf bij de reden het antwoord op een van de drie vragen.

| gegeven | tupel, record of rij? | reden |
| --- | --- | --- |
| alle cijfers die één leerling dit jaar voor wiskunde haalt | | |
| de afmetingen van een foto in pixels: 1920 breed en 1080 hoog | | |
| een film met titel, regisseur, jaar en of je hem gezien hebt | | |
| de namen van alle spelers in een team | | |
| de plek van een speler op een spelbord: x is 4 en y is 7 | | |

## Opdracht 2: schrijf een game als record

Een game heeft een titel ("Sterrenrace"), een maker ("Studio Noord"), een jaar van uitgave (2021) en een veld dat zegt of je hem hebt uitgespeeld (nee).

**a.** Vul de tabel in: veldnaam, waarde en datatype.

| veldnaam | waarde | datatype |
| --- | --- | --- |
| titel | "Sterrenrace" | |
| | | |
| | | |
| | | |

**b.** Schrijf het record als dictionary in Python. Begin zo: `game = {"titel": ...`

................................................................

**c.** Schrijf de regel die het jaar van de game opvraagt.

................................................................

**d.** Schrijf de regel die `uitgespeeld` op `True` zet.

................................................................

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

**a.** Schrijf op wat elke `print` geeft. Er zijn vier `print`-regels.

1. ........ 2. ........ 3. ........ 4. ........................

**b.** De laatste regel geeft een foutmelding. Wat probeert die regel te doen? ................................

**c.** Leg uit waarom je de klas van `leerling` wel mag veranderen en een waarde in `plek` niet.

................................................................

**d.** Wat gebeurt er bij `leerling[1]`? ................................

**e.** Waarom is `leerling["klas"]` beter dan een index?

................................................................

## Opdracht 4: kies en verdedig

Kies een tupel, een record of een rij. Schrijf in één zin waarom, met de drie vragen.

**a.** Een schaakprogramma bewaart de plaats van een stuk op het bord: een letter (de kolom) en een cijfer (hoe ver naar boven), bijvoorbeeld e en 4.

................................................................

**b.** Een sportclub bewaart per lid de naam, de geboortedatum, of het lid de contributie heeft betaald en hoeveel wedstrijden het lid heeft gespeeld.

................................................................

**c.** Een pixel op het scherm heeft een rode, een groene en een blauwe waarde, bijvoorbeeld 200, 80 en 0. Geef een argument voor een tupel en een argument voor een record.

Tupel: ........................ Record: ........................

**d.** Kies bij c een tupel of een record, en schrijf waarom.

................................................................

## Opdracht 5: een rij van records

```python
leerlingen = [
    {"naam": "Noor", "klas": "4a", "kluisnummer": 214},
    {"naam": "Daan", "klas": "4b", "kluisnummer": 87},
    {"naam": "Eva",  "klas": "4a", "kluisnummer": 130},
]
```

**a.** Wat geven `leerlingen[2]["naam"]`, `len(leerlingen)` en `leerlingen[0]["kluisnummer"] + leerlingen[1]["kluisnummer"]`?

**b.** Schrijf (op papier of in de computer) een `for`-lus die de naam print van elke leerling uit klas `"4a"`.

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

**e.** Bestaat er een tupel waarin je toch iets kunt veranderen? Voer uit: `t = ([1, 2], 3)`, dan `t[0].append(4)` en `print(t)`. Probeer ook `t[0] = [9]`. Leg uit wat je ziet.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Stel bij elk gegeven de drie vragen uit het kader, één voor één.
- **Opdracht 1, hint 2.** Voorbeeld: de prijzen op een bon zijn allemaal getallen en het aantal verschilt. Dat is een rij.
- **Opdracht 2, hint 1.** Voor b: kijk in het kader bovenaan hoe een record in Python eruitziet.
- **Opdracht 2, hint 2.** Voor c en d: je noemt het record en daarna de veldnaam tussen vierkante haken.
- **Opdracht 3, hint 1.** Kijk per regel of er een index of een veldnaam tussen de haken staat.
- **Opdracht 3, hint 2.** Een index begint bij 0. Dus `plek[0]` is de eerste waarde van `plek`.
- **Opdracht 4, hint 1.** Welke van de drie vragen geeft hier de doorslag?
- **Opdracht 4, hint 2.** Schrijf je antwoord zo: *Een ..., want het aantal is ... en over de volgorde is wel / geen vaste afspraak.*
- **Opdracht 5, hint 1.** Eerst de index, dan de veldnaam. Welk record pak je met index 2?
- **Opdracht 5, hint 2.** Bij b: begin met `for leerling in leerlingen:` en zet daarin een `if`.
- **Opdracht 5, hint 3.** Bij c: maak vóór de lus een lege lijst `resultaat = []`. Geef die pas na de lus terug.
- **Opdracht 6, hint 1.** In `__init__` zet je elk gegeven in `self`, zoals `self.naam = naam`.
- **Opdracht 7, hint 1.** Een `namedtuple` kun je op twee manieren opvragen. Met een naam en met een index.
- **Opdracht 7, hint 2.** Bij e: verandert het tupel zelf, of iets wat erin zit?
