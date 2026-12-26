# Werkblad N1.6: Practicum: een testomgeving aanvallen en beveiligen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je bouwt een inlogprogramma, zoekt de zwakke plekken en maakt ze dicht.

> **Spelregels**
>
> 1. Alles op dit werkblad doe je alleen met het programma dat je zelf schrijft. Nooit op een systeem van school, nooit op een echte site of app.
> 2. Je probes roepen alleen jouw eigen `inloggen` aan, in jouw eigen bestand. Niet het programma van je buur.
> 3. Geen netwerk: je `import`eert niets als `requests`, `socket` of `urllib`. Je hebt ze vandaag niet nodig.
> 4. Gebruik alleen namen en pins die je zelf bedenkt. Nooit een pin of wachtwoord dat je echt gebruikt.
> 5. Zie je elders een zwakke plek? Dan meld je het en probeer je het niet uit.
> 6. Twijfel je of iets mag? Stop en vraag het.
>
> Binnendringen zonder toestemming heet computervredebreuk en is strafbaar.

Handtekening: ............................................  (ik heb de regels gelezen)

Vier keer laat je je werk aan de docent zien (M1 tot en met M4). De docent tekent dan af.

## Opdracht 1: Bouw de kluis

**a.** Voorspel wat deze drie regels printen.

```python
gebruikers = {"sam": "4821", "noor": "1590"}
print(gebruikers["noor"])
print("eva" in gebruikers)
print(gebruikers["sam"] != "4821")
```

Antwoord: ........ ........ ........

**b.** Pas de dictionary aan, zodat de tweede regel (`"eva" in gebruikers`) `True` print. De pin is tekst.

Nu bouw je je eigen kluis. Je programma krijgt een dictionary `gebruikers`: drie namen, elk met een pin van vier cijfers, als tekst. De functie `inloggen(naam, pin)` moet dit doen:

- Een goede pin geeft `"Welkom "` en de naam.
- Een verkeerde pin geeft een melding.
- Een onbekende naam geeft een melding.

**c.** Schrijf de dictionary en de functie. Kijk pas in het voorbeeld als je vastzit.

**d.** Schrijf deze drie tests onder je functie en laat ze slagen:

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

## Opdracht 2: Lees je code als een aanvaller

Beantwoord de drie vragen hieronder voor je eigen kluis, in één zin per vraag.

1. Wat verraadt de melding aan iemand die niet is ingelogd?

2. Hoe vaak mag iemand proberen?

3. Wat staat er leesbaar in je programma?

## Opdracht 3: Meet twee gaten

Zet onder je tests twee probes. Een gat is een zwakke plek in je eigen kluis. Een probe is een stukje code dat één gat test en meet. Hij roept alleen je eigen functie aan.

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

Geeft een functie twee waarden terug, dan zet Python ze tussen haakjes, bijvoorbeeld `('gevonden na', 5)`.

**a.** Wat geeft `str(42).zfill(4)`? ........

**b.** Voorspel wat `print(raad_pin("noor"))` laat zien. Draai het daarna.

Voorspelling: ........................  Uitvoer: ........................

**c.** Voorspel wat `bestaat` geeft voor deze namen. Draai het daarna en vul de tabel in.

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

**d.** Schrijf de twee gaten op die je gemeten hebt, elk in één zin met je meting erbij.

Gat 1: ............................................................

Gat 2: ............................................................

Afgetekend door docent (M2): .........

## Opdracht 4: Dicht de gaten en meet opnieuw

Elke fix doe je in vier stappen: de eis, de code, de tests, opnieuw meten.

**a.** Dicht gat 1 met één melding voor allebei.

1. Eis: een onbekende naam en een foute pin krijgen dezelfde melding: `"Naam of pin klopt niet"`.
2. Verander de code.
3. Voorspel welke tests nu falen, en waarom. Draai ze daarna. Python stopt bij de eerste `assert` die faalt: pas die aan en draai opnieuw om de volgende te zien. ........................................
4. Pas de tests aan de nieuwe eis aan en draai opnieuw.

**b.** Dicht gat 2 met een teller.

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

**c.** Draai de tests en de probes opnieuw. Vul de tabel in. Start daarna het programma opnieuw zonder probes. Zet dit onder je tests:

```python
for i in range(4):
    print(inloggen("sam", "0000"), "|", inloggen("eva", "0000"))
```

Zijn links en rechts in elke regel gelijk? Pas dan is gat 1 dicht.

| | voor de fix | na de fix |
| --- | --- | --- |
| `raad_pin("noor")` | | |
| `bestaat("sam")` | | |
| `bestaat("eva")` | | |

Geeft `bestaat` nu voor elke naam `True`? Dat is goed: de melding verraadt niet meer welke namen er zijn.

**d.** Schrijf een nadeel op van blokkeren na drie pogingen. ............................................

**e.** Welke eigenschap raakt dat nadeel: vertrouwelijkheid, integriteit of beschikbaarheid? ............................................

Afgetekend door docent (M3): .........

## Opdracht 5: Schrijf een melding

> **Een melding heeft drie delen**
>
> 1. Wat ik vond, met mijn meting.
> 2. Wat een aanvaller daarmee kon.
> 3. Wat ik deed, en het bewijs dat het dicht is (en het nadeel).

**a.** Schrijf een melding over gat 2 (de pogingen).

**b.** Schrijf een melding over gat 1 (de namen).

Afgetekend door docent (M4): .........

## Opdracht 6: Dicht het derde gat (extra)

De pins staan leesbaar in je programma. Sla daarom alleen een hash met zout op, zoals je bij wachtwoorden leerde.

**a.** Maak een versie met `registreren(naam, pin)`. Hij bewaart een zout (een willekeurig getal als tekst) en de hash van zout plus pin. `inloggen` vergelijkt de hash van wat iemand typt met de bewaarde hash. Begin zo:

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

**b.** Meet hoe snel je tienduizend hashes maakt:

```python
import time

start = time.perf_counter()
for getal in range(10000):
    maak_hash(str(getal).zfill(4), "x7")
print(time.perf_counter() - start)
```

Uitvoer: ........ seconde.

**c.** Er zijn maar tienduizend pins van vier cijfers. Iemand heeft de hashes en de zouten gekopieerd. Leg met je meting uit of de hash een korte pin dan beschermt.

**d.** Noem een betere maatregel dan alleen hashen.

## Opdracht 7: Beoordeel of je kluis nu veilig is

Je kluis heeft nu een teller. Schrijf in vier of vijf zinnen op:

1. Twee risico's die nog over zijn (bijvoorbeeld: Sam wordt buitengesloten; of de blokkade gaat nooit meer weg).
2. Welke eigenschap (vertrouwelijkheid, integriteit, beschikbaarheid) elk risico raakt.
3. Kans en gevolg van elk risico, van 1 tot 3 (zoals in de risicoanalyse van de zwemclub), en je keuze: verkleinen, vermijden, overdragen of accepteren.
4. Welke maatregel je zou kiezen en wat die kost.

**5.** (extra) Kun je de blokkade zo maken dat niemand Sam kan buitensluiten, en toch niet alle pins te proberen zijn? Leg uit. ........

## Zo word je beoordeeld

Eerst moet je binnen de spelregels blijven. Daarna tellen vijf onderdelen: de kluis en zijn tests (15%), gaten aantonen met een meting (25%), dichten en opnieuw bewijzen (25%), je melding (20%) en de afweging, dus het nadeel van je oplossing (15%).

Voor niveau 3: test ook een lege naam, schrijf bij elk gat welke eigenschap het raakt, zet in je melding ook het nadeel van je oplossing, en maak opdracht 6.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Bij a: zoekt `in` bij een dictionary naar namen of naar pins?
- **Opdracht 1, hint 2.** Bij c: welke twee dingen moet de functie nakijken, en in welke volgorde?
- **Opdracht 1, hint 3.** Faalt een test? Vergelijk de melding letter voor letter met de test.
- **Opdracht 2, hint 1.** Zet de meldingen van je functie onder elkaar en vergelijk ze.
- **Opdracht 2, hint 2.** Stel je voor dat je de hele dag blijft raden. Wat houdt je tegen?
- **Opdracht 3, hint 1.** Bij a: wat betekent de 4 in `zfill(4)`?
- **Opdracht 3, hint 2.** Bij b: met welke pin begint de lus, en welke poging is dat?
- **Opdracht 3, hint 3.** Bij d: wat weet je nu na het draaien wat je niet hoorde te weten?
- **Opdracht 4, hint 1.** Bij a: zoek alle regels met `return` die een melding geven.
- **Opdracht 4, hint 2.** Bij b: moet de blokkade voor of na de controle van de pin komen?
- **Opdracht 4, hint 3.** Bij d: wat heeft iemand nodig om de teller van Sam te laten oplopen?
- **Opdracht 5, hint 1.** Zoek in opdracht 3 de getallen en namen op. Dat is je meting.
- **Opdracht 6, hint 1.** Bij a: welke twee dingen bewaar je per naam?
- **Opdracht 6, hint 2.** Bij c: hoe lang heeft iemand nodig voor alle pins?
- **Opdracht 7, hint 1.** Denk aan Sam, aan degene die raadt en aan degene die het bestand ziet.
- **Opdracht 7, hint 2.** Bij 5: wat weet je programma over wie er aan het typen is?

## Exit-ticket

1. Een webwinkel telt geen pogingen bij het inloggen. Wat doe je?

2. Noem een gat uit je kluis en hoe je dat gemeten hebt.

3. Noem een nadeel van blokkeren na drie pogingen.
