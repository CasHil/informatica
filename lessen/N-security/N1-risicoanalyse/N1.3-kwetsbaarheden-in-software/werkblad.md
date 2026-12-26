# Werkblad N1.3: Kwetsbare software: hoe een aanvaller binnenkomt

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt wat een programma kapot maakt en houdt dat tegen.

> **Alleen je eigen computer.** De programma's op dit werkblad zijn klein en bestaan niet echt. Je probeert niets uit op een echt systeem of op de computer van een ander.

## Opdracht 0: een kantine-bestelling testen

```python
PRIJS = 2.50

def bestel(aantal):
    return aantal * PRIJS

saldo = 10.0
saldo = saldo - bestel(2)
print(saldo)
```

**a.** Voorspel wat dit programma laat zien. ......

**b.** Vul de tabel in: wat geeft `bestel(...)`, en wat gebeurt er met het saldo?

| Invoer | Wat komt eruit? | Wat gebeurt er met het saldo van 10,0? |
| --- | --- | --- |
| `bestel(2)` | | |
| `bestel(0)` | | |
| `bestel(-3)` | | |
| `bestel(1000)` | | |
| `bestel("2")` | | |

**c.** Bedenk nog één invoer die het programma niet verwachtte. ............

## Wat je nu weet

| Woord | Wat het is |
| --- | --- |
| invoer | alles wat van buiten komt: getypt, een bestand, een bericht |
| kwetsbaarheid in software | een plek waar het programma invoer vertrouwt die het niet had mogen vertrouwen |
| invoercontrole | kijken of de invoer past (type, bereik, toegestane tekens) voor je rekent |
| injectie | gegevens die het programma als opdracht leest |
| bekende zwakke plek in een bibliotheek | andermans code waar iets mis mee is; het antwoord is updaten |

> **Drie vragen bij code, van jezelf of van een ander.**
>
> 1. Waar komt invoer binnen?
> 2. Wat neemt de code aan?
> 3. Wat gebeurt er als dat niet klopt?

## Opdracht 1: een kortingsfunctie testen

```python
def korting(prijs, percentage):
    return prijs * (100 - percentage) / 100
```

**a.** Vul de tabel in: wat geeft `korting(...)`? Eén uitkomst is een foutmelding.

| Invoer | Uitkomst | Klopt dat met wat de maker bedoelde? |
| --- | --- | --- |
| `korting(40, 25)` | | |
| `korting(40, 150)` | | |
| `korting(40, -50)` | | |
| `korting(-40, 25)` | | |
| `korting("40", 25)` | | |

**b.** Vul de ontbrekende voorwaarde in, zodat een percentage buiten 0 tot 100 wordt afgewezen.

```python
def korting_veilig(prijs, percentage):
    if prijs < 0:
        return "ongeldig: prijs onder 0"
    if ................................:
        return "ongeldig: percentage van 0 tot 100"
    return prijs * (100 - percentage) / 100
```

## Opdracht 2: een registratieformulier doorlichten

Een webshop vraagt bij het aanmaken van een account vijf dingen. Rij 1 is al ingevuld.

**a.** Schrijf bij elk veld wat er kan binnenkomen dat de maker niet bedacht, en welke controle je toevoegt.

| Veld | Wat kan er binnenkomen? | Controle |
| --- | --- | --- |
| leeftijd (hele jaren) | -4, 400, het woord "dertig" | type is een heel getal, van 0 tot en met 120 |
| naam | | |
| e-mailadres | | |
| wachtwoord | | |
| opmerking (vrije tekst) | | |

## Opdracht 3: de naamcontrole testen

```python
TOEGESTAAN = "abcdefghijklmnopqrstuvwxyz"

def naam_is_geldig(naam):
    if len(naam) == 0 or len(naam) > 20:
        return False
    for teken in naam.lower():
        if teken not in TOEGESTAAN:
            return False
    return True
```

`naam.lower()` maakt van alle letters kleine letters: `"Sam"` wordt `"sam"`.

**a.** Vul de tabel met de hand in: wat geeft `naam_is_geldig(...)`?

| Invoer | `True` of `False`? | Welke regel van de functie beslist? |
| --- | --- | --- |
| `"Sam"` | | |
| `""` | | |
| `"Noor2"` | | |
| `"Jan Jaap"` | | |
| `"Sam;rol=beheerder"` | | |

**b.** Leg uit waarom de naam `"Sam;rol=beheerder"` niet langs deze controle komt. ........

**c.** `"Jan Jaap"` wordt afgewezen. Is dat een fout in de controle of een keuze? ........

**d.** Noem een voordeel en een nadeel van deze controle. ........

## Opdracht 4: de controle uitvoeren en testen in Python

Deze opdracht maak je thuis. Heb je thuis geen computer, schrijf dan bij **a**, **b** en **c** op wat je verwacht.

```python
PRIJS = 2.50

def bestel_veilig(aantal):
    if type(aantal) != int:
        return "ongeldig: geen heel getal"
    if aantal < 1 or aantal > 10:
        return "ongeldig: kies 1 tot en met 10"
    return aantal * PRIJS
```

**a.** Typ `bestel` en `bestel_veilig` over en draai ze met de invoer van opdracht 0b. Vergelijk de uitvoer van beide functies. ........

**b.** De kantine staat nu hoogstens 4 broodjes per bestelling toe. Pas de grens en de melding aan. Wat geeft `bestel_veilig(5)` nu? ........

**c.** Schrijf vier `assert`-tests voor je nieuwe functie, een gewoon geval, de randen 4 en 5, en een ongeldig geval. Alle vier moeten slagen. ........

**d.** De kantine verhoogt de grens naar 6. Welke van je vier tests moet je veranderen, en waarom? ........

**e.** (vwo) Schrijf `wachtwoord_is_geldig(wachtwoord)`: minstens 12 en hoogstens 64 tekens. Test hem met `"kort"`, een zin van 20 tekens en een tekst van 65 tekens. ........

**f.** (vwo) Leg uit waarom er een maximum is. ........

## Opdracht 5: uitleggen waarom één controle niet genoeg is (vwo)

**a.** Een app controleert bij het invullen dat het aantal tussen 1 en 10 ligt. Daarna gaat de bestelling naar een server. Leg uit waarom de server dezelfde controle nog een keer moet doen. Denk aan: waar staat de app? ........

**b.** Je kunt een controle op twee manieren schrijven: "weiger alles met ; of =" of "laat alleen letters toe". Leg uit waarom de tweede manier sterker is. ........

**c.** Noem een teken dat je bij de eerste manier makkelijk vergeet. ........

## Opdracht 6: je eigen code doorlichten (extra)

Gebruik alleen je eigen code, nooit die van een ander.

**a.** Kies een programma dat je zelf schreef, bijvoorbeeld uit het practicum eigen programma. Beantwoord de drie vragen uit het kader. ........

**b.** Schrijf drie ongeldige testgevallen op, voer ze uit en repareer wat breekt. ........

**c.** In een bibliotheek die je gebruikt, wordt een zwakke plek gemeld. Schrijf de drie stappen op die je dan zet. ........

**d.** Bestaat er een functie die bij geen enkele invoer kapot kan? Geef een voorbeeld en leg uit wat je eraan hebt. ........

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 0, hint 1.** Reken eerst wat `bestel(...)` geeft. Haal dat daarna van 10,0 af.
- **Opdracht 0, hint 2.** Bij c: denk aan alles wat iemand kan typen, niet alleen aan hele getallen.
- **Opdracht 1, hint 1.** Vul de getallen in bij de regel na `return`. Reken eerst de haakjes uit.
- **Opdracht 1, hint 2.** Bij b: aan welke twee kanten kan een percentage buiten de grens vallen?
- **Opdracht 2, hint 1.** Probeer per veld: niets, heel veel en een ander soort waarde.
- **Opdracht 2, hint 2.** Welke tekens horen niet in dit veld?
- **Opdracht 3, hint 1.** Kijk per invoer eerst naar de lengte. Loop daarna de tekens één voor één na.
- **Opdracht 3, hint 2.** Bij b: zoek in de naam het eerste teken dat niet in `TOEGESTAAN` staat.
- **Opdracht 3, hint 3.** Bij d: bedenk echte namen van mensen die je kent.
- **Opdracht 4, hint 1.** Bij b: op hoeveel plekken in de functie staat de grens?
- **Opdracht 4, hint 2.** Bij c: een test begint met `assert bestel_veilig(2) ==`. Wat verwacht je?
- **Opdracht 4, hint 3.** Bij e: `len(wachtwoord)` geeft het aantal tekens. Je hebt twee grenzen.
- **Opdracht 5, hint 1.** Wie heeft de app in handen, en wie de server?
- **Opdracht 5, hint 2.** Bij b en c: hoeveel tekens moet je bij elke manier zelf bedenken?
- **Opdracht 6, hint 1.** Zoek in je programma elke plek met `input`.
- **Opdracht 6, hint 2.** Bij d: wat doet een functie met de invoer als ze die niet gebruikt?

## Exit-ticket (knip af en lever in)

Naam: ............................................

1. Welke invoer breekt `def half(x): return 100 / x`, en welke eigenschap (geheim, kloppend of bereikbaar) raakt dat?
2. Wat is injectie, in één zin?
3. Wat snap je nog niet helemaal?
