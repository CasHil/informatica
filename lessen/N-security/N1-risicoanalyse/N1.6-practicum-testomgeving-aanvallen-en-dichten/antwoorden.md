# Antwoorden N1.6: Een testomgeving aanvallen en dichten

Alle code en alle uitvoer zijn met Python 3.13 gedraaid. De tests lopen eerst, de probes daarna, in hetzelfde bestand. Pins en namen zijn verzonnen.

## Opdracht 1: de kluis (M1)

**b.** (T1) en **c.** (T1): het hele bestand na M1 (versie 1):

```python
gebruikers = {"sam": "4821", "noor": "1590", "daan": "7305"}


def inloggen(naam, pin):
    if naam not in gebruikers:
        return "Onbekende gebruiker"
    if gebruikers[naam] != pin:
        return "Verkeerde pin"
    return "Welkom " + naam


assert inloggen("sam", "4821") == "Welkom sam"
assert inloggen("sam", "0000") == "Verkeerde pin"
assert inloggen("eva", "1234") == "Onbekende gebruiker"
print("tests goed")
```

Uitvoer: `tests goed`.

Wat ik zoek bij het aftekenen: de pin staat als tekst tussen aanhalingstekens (`"4821"`, niet `4821`; anders is `"4821" != 4821` altijd waar), de melding is een tekst die de test precies herkent, en er zijn drie tests (een goed geval, een foute pin, een onbekende naam). Een leerling die een vierde test voor de lege naam toevoegt (`inloggen("", "")` geeft `"Onbekende gebruiker"`) krijgt een compliment: dat is een ongeldig geval uit D2.3.

Veelgemaakte fouten:

- De pin als getal (`"sam": 4821`). Dan geeft de test met `"4821"` een verkeerde pin. Oplossing: tekst, en dat past bij een pin als `"0042"`.
- `==` waar `!=` moet staan, en andersom: de test met de goede pin geeft dan `"Verkeerde pin"`.
- `return "Welkom", naam` met een komma: dat geeft een tuple en de test faalt.

## Opdracht 2: de drie aanvallersvragen

1. (T1) De melding verraadt of de naam bestaat: "Onbekende gebruiker" betekent dat er geen account is, "Verkeerde pin" betekent dat het account wel bestaat.
2. (R) Zo vaak als je wilt: er is geen teller.
3. (R) De pins zelf, in de code (de dictionary `gebruikers`).

## Opdracht 3: de metingen (M2)

**a.** (T2) `raad_pin("noor")` geeft `('gevonden na', 1591)`. Noors pin is `"1590"`, de 1591e pin vanaf `"0000"`. Wie 1590 voorspelt, vergeet dat tellen bij 1 begint.

**b.** (T1)

| naam | uitvoer | waarom |
| --- | --- | --- |
| sam | True | "Verkeerde pin": het account bestaat |
| eva | False | "Onbekende gebruiker": er is geen account |
| daan | True | idem |
| joep | False | idem |

**c.** (R) Gat 1: de melding verraadt welke namen bestaan (`bestaat` geeft True voor sam en daan, False voor eva en joep). Gat 2: er is geen grens aan het aantal pogingen (Noors pin gevonden na 1591 pogingen, in een fractie van een seconde).

Voor de leerling zonder `bestaat`-meting: de melding "Onbekende gebruiker" is al genoeg om gat 1 aan te tonen, maar de meting laat zien hoeveel namen je zo kunt controleren.

## Opdracht 4: dichten en opnieuw meten (M3)

Het hele bestand na gat 1 en gat 2 (versie 2):

```python
gebruikers = {"sam": "4821", "noor": "1590", "daan": "7305"}
pogingen = {}


def inloggen(naam, pin):
    if naam not in pogingen:
        pogingen[naam] = 0
    if pogingen[naam] >= 3:
        return "Geblokkeerd"
    if naam in gebruikers and gebruikers[naam] == pin:
        pogingen[naam] = 0
        return "Welkom " + naam
    pogingen[naam] = pogingen[naam] + 1
    return "Naam of pin klopt niet"


assert inloggen("sam", "4821") == "Welkom sam"
assert inloggen("sam", "0000") == "Naam of pin klopt niet"
assert inloggen("eva", "1234") == "Naam of pin klopt niet"
inloggen("daan", "0000")
inloggen("daan", "0001")
inloggen("daan", "0002")
assert inloggen("daan", "7305") == "Geblokkeerd"
print("tests goed")
```

Uitvoer: `tests goed`.

**a.** (T1) Na alleen de gelijke melding falen twee tests: die van de foute pin en die van de onbekende naam, want ze verwachten nog de oude meldingen. De eis is veranderd; de tests beschreven het gat. Een leerling die de code terugdraait in plaats van de tests aan te passen, begrijpt de vraag niet: laat hem de eis hardop zeggen.

**b.** (T2) Zie hierboven. Op de derde foute poging geeft de functie nog `"Naam of pin klopt niet"`; pas de vierde poging geeft `"Geblokkeerd"`. Dat zijn drie echte pogingen. De probe ziet de blokkade bij de vierde poging (getal 3) en meldt daarom `('geblokkeerd na', 3)`.

**c.** (T1)

| | voor de fix | na de fix |
| --- | --- | --- |
| `raad_pin("noor")` | `('gevonden na', 1591)` | `('geblokkeerd na', 3)` |
| `bestaat("sam")` | True | True |
| `bestaat("eva")` | False | True |

Na de fix geeft `bestaat` voor alle namen True: de melding verraadt niets meer. (`bestaat("daan")` geeft ook True doordat daan geblokkeerd is: de uitkomst `"Geblokkeerd"` is niet gelijk aan `"Onbekende gebruiker"`, maar dat zegt niets over of daan bestaat, want elke naam wordt na drie pogingen geblokkeerd.)

Een leerling die `pogingen` pas aanmaakt voor namen in `gebruikers`, laat gat 1 half open: `bestaat("sam")` geeft na vier pogingen `"Geblokkeerd"`, `bestaat("eva")` blijft `"Naam of pin klopt niet"`. De namen komen dan toch terug. Dat is de hertest van opdracht 4c in actie. Let op: `bestaat` zelf geeft hier nog steeds True voor beide namen, want hij vergelijkt alleen met de oude melding. Laat hem `inloggen("sam", "0000")` en `inloggen("eva", "0000")` vier keer aanroepen en de antwoorden naast elkaar zetten: bij sam staat er de vierde keer "Geblokkeerd", bij eva niet.

**d.** (I) Een aanvaller die Sams naam kent, kan drie keer iets fout invullen en Sam is buitengesloten. Dat raakt de beschikbaarheid. Je dicht een gat voor vertrouwelijkheid en maakt er een voor beschikbaarheid. Goed is ook: Sam typt zelf drie keer fout en komt niet meer binnen.

## Opdracht 5: de melding (M4)

**a.** (T2) Voorbeeld voor gat 2, zo ongeveer verwacht ik het (ik lees op drie dingen):

> **Wat ik vond.** De kluis liet onbeperkt pogingen toe. Met een probe van tienduizend pins vond ik Noors pin na 1591 pogingen, in minder dan een seconde.
> **Wat een aanvaller kon.** Elk account met een pin van vier cijfers kon in een fractie van een seconde worden geopend.
> **Wat ik deed.** Ik heb een teller per naam gemaakt die na drie fouten blokkeert. Mijn probe stopt nu na drie pogingen (`geblokkeerd na 3`) en alle tests slagen. Nadeel: een aanvaller kan een gebruiker buitensluiten.

**b.** (T2) Voorbeeld voor gat 1: "De melding bij een onbekende naam was anders dan bij een foute pin. Met `bestaat` kon ik zien dat sam en daan bestaan en eva en joep niet. Een aanvaller kan zo een lijst met namen opbouwen. Ik heb één melding voor beide gemaakt; `bestaat` geeft nu voor alle namen True en de tests zijn aangepast."

Waar ik op let: staat er een meting in (een aantal, geen "veel")? Staat er wat een aanvaller kon? Staat er hoe de leerling weet dat het dicht is (de probe die nu stopt)? Het nadeel noemen hoort bij een eerlijke melding.

## Opdracht 6: het derde gat (verdieping)

**a.** (T2) Het hele bestand (versie 3):

```python
import hashlib
import random

gebruikers = {}
zouten = {}
pogingen = {}


def maak_hash(pin, zout):
    return hashlib.sha256((zout + pin).encode()).hexdigest()


def registreren(naam, pin):
    zout = str(random.randint(1000, 9999))
    zouten[naam] = zout
    gebruikers[naam] = maak_hash(pin, zout)


def inloggen(naam, pin):
    if naam not in pogingen:
        pogingen[naam] = 0
    if pogingen[naam] >= 3:
        return "Geblokkeerd"
    if naam in gebruikers and gebruikers[naam] == maak_hash(pin, zouten[naam]):
        pogingen[naam] = 0
        return "Welkom " + naam
    pogingen[naam] = pogingen[naam] + 1
    return "Naam of pin klopt niet"


registreren("sam", "4821")
registreren("noor", "1590")
registreren("daan", "7305")

assert inloggen("sam", "4821") == "Welkom sam"
assert inloggen("sam", "0000") == "Naam of pin klopt niet"
assert inloggen("eva", "1234") == "Naam of pin klopt niet"
inloggen("daan", "0000")
inloggen("daan", "0001")
inloggen("daan", "0002")
assert inloggen("daan", "7305") == "Geblokkeerd"
print("tests goed")
```

De tests slagen. Met de probes eronder geeft `raad_pin("noor")` weer `('geblokkeerd na', 3)` en `bestaat` voor alle namen True.

Let op: de pins staan nog in de aanroepen van `registreren` onderaan. In een echt programma typt de gebruiker zijn pin bij het aanmaken en komt hij nooit in de code. Voor deze oefening is dat goed genoeg; het hoort bij de bespreking.

**b.** (T1) Ongeveer **0,01 seconde** voor tienduizend hashes (0,005 tot 0,05 seconde is goed; het hangt van de computer af).

**c.** (I) Er zijn maar tienduizend pins van vier cijfers, en tienduizend hashes maken kost ongeveer 0,01 seconde. Wie de hashes en het zout in handen heeft, kan dus alle pins in een blink nalopen: een hash redt een korte pin niet. De teller helpt hier niet, want die staat in je programma en niet bij iemand die de hashes heeft gekopieerd. Een betere maatregel: een langer wachtwoord (lengte weegt zwaarder, E2.3) en een trage hash. Een extra stap bij het inloggen (tweede stap) helpt ook. Ik verwacht een van deze.

## Opdracht 7: is hij nu veilig? (huiswerk)

(I) Een goed antwoord noemt twee risico's, de eigenschap erbij, kans en gevolg (1 tot 3), de keuze (verkleinen, vermijden, overdragen of accepteren) en een maatregel met een prijs. Bijvoorbeeld (kans en gevolg zijn een schatting, een stap verschil is goed als er een reden bij staat):

1. Buitensluiten: een aanvaller blokkeert Sam door drie keer fout in te vullen (beschikbaarheid). Maatregel: de blokkade vervalt na tien minuten; prijs: een aanvaller krijgt na tien minuten weer drie pogingen.
2. De pins zijn kort: tienduizend mogelijkheden (vertrouwelijkheid). Maatregel: een langer wachtwoord; prijs: de gebruiker moet het onthouden.
3. Niemand merkt dat een naam wordt aangevallen: de blokkade gebeurt stil. Maatregel: na drie fouten krijgt de beheerder een melding; prijs: iemand moet ernaar kijken. (Dit is signaleren, geen van de drie eigenschappen rechtstreeks; het is goed als de leerling dat zegt.)

Elk antwoord dat een risico, een eigenschap, kans en gevolg met reden en een maatregel met prijs noemt, is goed. Voorbeeld bij 1: kans 2 (een aanvaller hoeft alleen Sams naam te weten), gevolg 2 (Sam kan een tijd niet inloggen), risico 4, midden, verkleinen met een blokkade die na tien minuten vervalt. Een leerling die "het is nu helemaal veilig" schrijft, begrijpt de afweging niet.

## Exit-ticket

1. (T1) Niet proberen, wel melden bij de eigenaar (de ICT-beheerder, een docent). Zonder toestemming binnendringen is computervredebreuk, ook als je het goed bedoelt. Alleen "niet doen" zonder reden is half goed. (Doel 1.) Veelgemaakte fouten: "even proberen en daarna melden" (een goede bedoeling zet de wet niet opzij) en "een programma schrijven dat pins probeert".
2. (T1) Bijvoorbeeld: onbeperkt pogingen, gemeten met de probe (Noor na 1591 pogingen); of de melding verraadt welke namen bestaan, gemeten met `bestaat` (sam en daan ja, eva en joep nee). (Doel 2.) Veelgemaakte fouten: een gat noemen zonder meting ("het is onveilig") en "de pin staat in de code" zonder te zeggen hoe je dat mat.
3. (R) Een aanvaller kan Sam buitensluiten door drie keer iets fout in te vullen; of Sam sluit zichzelf buiten na een typefout. (Doel 3.) Veelgemaakte fouten: "het programma wordt trager" of "niets, nu is hij veilig".

## Beoordelingsmodel

Dit model gebruik ik bij het nakijken van de kluis, de metingen en de meldingen na de les. De leerlingen krijgen de korte versie vooraf (de spelregels, de vijf onderdelen met hun weging en de aftekenmomenten staan op het werkblad). Of dit practicum meetelt voor het schoolexamen, beslist de sectie in het PTA; nakijken.

**Poortwachter: binnen de regels.** Geen punten, maar een voorwaarde. Alles gebeurde in het eigen programma, zonder netwerk (geen `import` van een netwerkmodule), met verzonnen namen en pins, en de probes riepen alleen het eigen `inloggen` aan. Wie dit overtreedt (bijvoorbeeld een echt account probeert of een andere computer), krijgt eerst een gesprek en nog geen cijfer. Zegt een leerling alleen iets over "het bij school proberen", dan is dat een gesprek, geen overtreding, zolang er niets is gedaan.

**Criteria en weging.**

| Criterium | Weging | Waar ik het zie |
| --- | --- | --- |
| 1 De kluis en zijn tests | 15% | M1: kluis.py draait, drie tests, goede melding |
| 2 Gaten aantonen met een meting | 25% | M2: opdracht 2 en 3 (aantal pogingen, de namen) |
| 3 Dichten en opnieuw bewijzen | 25% | M3: tests aangepast bewust, teller, hertest met probes (opdracht 4) |
| 4 De melding | 20% | M4: opdracht 5, drie delen, meting, bewijs |
| 5 De afweging | 15% | Controle 4, opdracht 4d en 7 (huiswerk, beide routes), exit-ticket vraag 3 |

**Niveaus per criterium (0 tot en met 3).**

| Criterium | 0 nog niet | 1 basis | 2 goed | 3 uitstekend |
| --- | --- | --- | --- | --- |
| 1 Kluis en tests | draait niet of geen tests | draait, één test | draait, drie tests slagen | ook een test voor een ongeldig geval (lege naam) |
| 2 Meten | geen meting | één gat benoemd | beide gaten met een meting (1591, namen) | meting plus uitleg welke eigenschap het raakt |
| 3 Dichten | niets gedicht | één gat dicht | beide dicht, tests aangepast, hertest gedaan | ook gezien dat een fix tests kapotmaakt en dat bewust opgelost, of (verdieping) gat 3 gedicht met een hash en zout |
| 4 Melding | ontbreekt of alleen "het was kapot" | twee van de drie delen | drie delen, met meting | drie delen, met het nadeel en het bewijs (de probe die nu stopt) |
| 5 Afweging | geen nadeel genoemd | nadeel genoemd (buitensluiten) | nadeel plus eigenschap (beschikbaarheid) | twee risico's, eigenschap, kans en gevolg, keuze en maatregel met prijs (opdracht 7) |

**Het cijfer.** Per criterium: niveau gedeeld door 3, maal de weging. Tel de vijf op: dat is het totaal tussen 0 en 1. Cijfer = 1 + 9 × totaal, afgerond op een decimaal. Voorbeeld: alle vijf niveau 2 geeft 2/3 van elke weging, dus totaal 0,667 en cijfer 1 + 9 × 0,667 = 7,0. Niveaus 3, 2, 2, 2 en 1 geven 15 + 16,7 + 16,7 + 13,3 + 5 = 66,7%, ook een 7,0.

**Individueel.** Het werk is individueel. Twee leerlingen met identieke bestanden en meldingen: ik vraag elk om zijn eigen kluis uit te leggen (een regel van `inloggen`). Wie dat niet kan, krijgt eerst een gesprek.

## Controlevragen op de slides (uitwerking)

| Controle | Slide | Antwoord |
| --- | --- | --- |
| 1 | 2 | B, een zwakke plek in het systeem |
| 2 | 4 | C, niet proberen, wel melden |
| 3 | 10 | A, 1591 |
| 4 | 13 | C, een aanvaller kan Sam buitensluiten |
