# Werkblad N1.6: Een testomgeving aanvallen en dichten

Naam: ............................................  Klas: ..............

**Spelregels.**

1. Alles op dit werkblad doe je alleen met je eigen programma op je eigen computer. Nooit op school, nooit op een echte site of app.
2. Je probes roepen alleen jouw eigen `inloggen` aan, in jouw eigen bestand. Niet het programma van je buur.
3. Geen netwerk: je `import`eert niets als `requests`, `socket` of `urllib`. Je hebt ze vandaag niet nodig.
4. Alleen verzonnen namen en pins. Nooit een pin of wachtwoord dat je echt gebruikt.
5. Zie je elders een zwakke plek? Dan meld je het en probeer je het niet uit.
6. Twijfel je of iets mag? Stop en vraag het.

Binnendringen zonder toestemming heet computervredebreuk en is strafbaar.

Handtekening: ............................................  (ik heb de regels gelezen)

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: de kluis bouwen (M1)

Schrijf een programma met een dictionary `gebruikers` (drie namen, elk met een pin van vier cijfers, als tekst) en een functie `inloggen(naam, pin)`.

**a.** De eisen:

- Een goede pin geeft `"Welkom "` en de naam.
- Een verkeerde pin geeft een melding.
- Een onbekende naam geeft een melding.

**b.** (schrijven) Schrijf de functie. Kijk pas in het voorbeeld als je vastzit.

**c.** (schrijven) Schrijf drie tests met `assert` en laat ze slagen:

```python
assert inloggen("sam", "4821") == "Welkom sam"
assert inloggen("sam", "0000") == "Verkeerde pin"
assert inloggen("eva", "1234") == "Onbekende gebruiker"
```

Voorbeeld (typ het over en lees het goed):

```python
gebruikers = {"sam": "4821", "noor": "1590", "daan": "7305"}

def inloggen(naam, pin):
    if naam not in gebruikers:
        return "Onbekende gebruiker"
    if gebruikers[naam] != pin:
        return "Verkeerde pin"
    return "Welkom " + naam
```

Afgetekend door docent (M1): .........

## Opdracht 2: lees je code als een aanvaller

Beantwoord de drie vragen voor je eigen kluis (uitleggen). Eén zin per vraag.

1. Wat verraadt de melding aan iemand die niet is ingelogd?

2. Hoe vaak mag iemand proberen?

3. Wat staat er leesbaar in je programma?

## Opdracht 3: twee metingen (M2)

Zet onder je tests twee probes. Een probe is een stukje code dat één zwakke plek test en meet. Ze roepen alleen je eigen functie aan.

```python
def raad_pin(naam):
    for getal in range(10000):
        pin = str(getal).zfill(4)
        antwoord = inloggen(naam, pin)
        if antwoord == "Welkom " + naam:
            return "gevonden na", getal + 1
        if antwoord == "Geblokkeerd":
            return "geblokkeerd na", getal


def bestaat(naam):
    return inloggen(naam, "0000") != "Onbekende gebruiker"
```

`str(getal).zfill(4)` vult links aan met nullen: 7 wordt `"0007"`.

**a.** (traceren) Voorspel wat `print(raad_pin("noor"))` laat zien. Draai het daarna.

Voorspelling: ........................  Uitvoer: ........................

**b.** (traceren) Voorspel en draai `bestaat` voor deze namen. Vul de tabel in.

```python
for naam in ["sam", "eva", "daan", "joep"]:
    print(naam, bestaat(naam))
```

| naam | voorspelling | uitvoer |
| --- | --- | --- |
| sam | | |
| eva | | |
| daan | | |
| joep | | |

**c.** (uitleggen) Welke twee gaten heb je nu gemeten? Schrijf elk in één zin met je meting erbij.

Gat 1: ............................................................

Gat 2: ............................................................

Afgetekend door docent (M2): .........

## Opdracht 4: dichten en opnieuw meten (M3)

Elke fix doe je in vier stappen: de eis, de code, de tests, opnieuw meten.

**a. (schrijven) Gat 1: een gelijke melding.**

1. Eis: een onbekende naam en een foute pin krijgen dezelfde melding: `"Naam of pin klopt niet"`.
2. Verander de code.
3. Draai de tests. Welke falen, en waarom? ........................................
4. Pas de tests aan de nieuwe eis aan en draai opnieuw.

**b. (schrijven) Gat 2: een teller.**

1. Eis: na drie foute pogingen voor één naam geeft `inloggen` altijd `"Geblokkeerd"`, ook bij de goede pin.
2. Bovenaan komt `pogingen = {}`. In `inloggen`: een naam die nog niet in `pogingen` staat, krijgt 0. Is de teller 3 of meer, dan `"Geblokkeerd"`. Bij een goede pin zet je de teller op 0. Bij een foute pin tel je er één bij. Dit doe je ook voor namen die niet bestaan.
3. Voeg een test toe: drie keer fout met `"daan"`, dan de goede pin, dan moet er `"Geblokkeerd"` staan:

```python
inloggen("daan", "0000")
inloggen("daan", "0001")
inloggen("daan", "0002")
assert inloggen("daan", "7305") == "Geblokkeerd"
```

4. Draai alle tests. Ze moeten slagen. Zet de test met daan als laatste.

**c. (traceren) Hertest.** Draai de tests én de probes opnieuw. Wat zie je nu?

| | voor de fix | na de fix |
| --- | --- | --- |
| `raad_pin("noor")` | | |
| `bestaat("sam")` | | |
| `bestaat("eva")` | | |

**d.** (uitleggen) Welk nadeel heeft blokkeren na drie pogingen? Welke eigenschap (vertrouwelijkheid, integriteit, beschikbaarheid) raakt dat? ............................................

Afgetekend door docent (M3): .........

## Opdracht 5: een melding schrijven (M4)

Een melding heeft drie delen:

1. Wat ik vond, met mijn meting.
2. Wat een aanvaller daarmee kon.
3. Wat ik deed, en het bewijs dat het dicht is (en het nadeel).

**a.** (uitleggen) Schrijf een melding over gat 2 (de pogingen). In de les.

**b.** (uitleggen) Schrijf een melding over gat 1 (de namen). Huiswerk.

Afgetekend door docent (M4): .........

## Opdracht 6: het derde gat (verdieping)

De pins staan leesbaar in je programma. Sla alleen een hash met zout op. Dit is de aanpak uit E2.3.

**a.** (schrijven) Maak een versie met `registreren(naam, pin)`. Hij bewaart een zout (een willekeurig getal als tekst) en de hash van zout plus pin. `inloggen` vergelijkt de hash van wat iemand typt met de bewaarde hash. Begin zo:

```python
import hashlib
import random

gebruikers = {}
zouten = {}
pogingen = {}


def maak_hash(pin, zout):
    return hashlib.sha256((zout + pin).encode()).hexdigest()
```

Schrijf `registreren` en pas `inloggen` aan. Roep `registreren("sam", "4821")` en de andere twee aan. Je tests moeten blijven slagen.

**b.** (traceren) Meet hoe snel je tienduizend hashes maakt:

```python
import time

start = time.perf_counter()
for getal in range(10000):
    maak_hash(str(getal).zfill(4), "x7")
print(time.perf_counter() - start)
```

Uitvoer: ........ seconde.

**c.** (uitleggen) Er zijn maar tienduizend pins van vier cijfers. Wat zegt je meting over de veiligheid van een hash van een korte pin, als iemand de hash heeft? Wat is een betere maatregel dan alleen hashen?

## Opdracht 7: is hij nu veilig? (huiswerk)

Je kluis heeft een teller. (uitleggen) Schrijf op, in vier of vijf zinnen:

1. Twee risico's die nog over zijn (bijvoorbeeld: Sam wordt buitengesloten; of de blokkade gaat nooit meer weg).
2. Welke eigenschap (vertrouwelijkheid, integriteit, beschikbaarheid) elk risico raakt.
3. Kans en gevolg van elk risico, van 1 tot 3 (N1.5), en je keuze: verkleinen, vermijden, overdragen of accepteren.
4. Welke maatregel je zou kiezen en wat die kost.

## Zo word je beoordeeld

Eerst moet je binnen de spelregels blijven. Daarna tellen vijf onderdelen: de kluis en zijn tests (15%), gaten aantonen met een meting (25%), dichten en opnieuw bewijzen (25%), je melding (20%) en de afweging, dus het nadeel van je oplossing (15%).

## Exit-ticket

1. Een webwinkel telt geen pogingen bij het inloggen. Wat doe je?

2. Noem een gat uit je kluis en hoe je dat gemeten hebt.

3. Noem een nadeel van blokkeren na drie pogingen.
