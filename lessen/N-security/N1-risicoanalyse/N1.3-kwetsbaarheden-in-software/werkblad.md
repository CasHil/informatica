# Werkblad N1.3: Kwetsbaarheden in software

Naam: ............................................  Klas: ..............

Alle programma's op dit werkblad zijn klein en verzonnen, voor op je eigen computer. Je probeert niets uit op een echt systeem of op de computer van een ander.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 0: de kantine-bestelling (ontdekken, in de les)

```python
PRIJS = 2.50

def bestel(aantal):
    return aantal * PRIJS

saldo = 10.0
saldo = saldo - bestel(2)
print(saldo)
```

**a.** (traceren) Voorspel wat dit programma laat zien. ......

**b.** (traceren) Wat geeft `bestel(...)` voor deze invoer, en wat gebeurt er met het saldo?

| Invoer | Wat komt eruit? | Wat gebeurt er met het saldo van 10,0? |
| --- | --- | --- |
| `bestel(2)` | | |
| `bestel(0)` | | |
| `bestel(-3)` | | |
| `bestel(1000)` | | |
| `bestel("2")` | | |

**c.** Bedenk zelf nog één invoer die het programma niet verwachtte. ............

## Wat je nu weet

| Woord | Wat het is |
| --- | --- |
| invoer | alles wat van buiten komt: getypt, een bestand, een bericht |
| kwetsbaarheid in software | een plek waar het programma invoer vertrouwt die het niet had mogen vertrouwen |
| invoercontrole | kijken of de invoer past (type, bereik, toegestane tekens) voor je rekent |
| injectie | gegevens die het programma als opdracht leest |
| bekende zwakke plek in een bibliotheek | andermans code waar iets mis mee is; het antwoord is updaten |

Drie vragen bij andermans of je eigen code:

1. Waar komt invoer binnen?
2. Wat neemt de code aan?
3. Wat gebeurt er als dat niet klopt?

## Opdracht 1: korting in een webshop (samen)

```python
def korting(prijs, percentage):
    return prijs * (100 - percentage) / 100
```

**a.** (traceren) Wat geeft `korting(...)` voor deze invoer? Een kolom is een foutmelding.

| Invoer | Uitkomst | Klopt dat met wat de maker bedoelde? |
| --- | --- | --- |
| `korting(40, 25)` | | |
| `korting(40, 150)` | | |
| `korting(40, -50)` | | |
| `korting(-40, 25)` | | |
| `korting("40", 25)` | | |

**b.** (schrijven) Extra steun. Vul de ontbrekende regels in.

```python
def korting_veilig(prijs, percentage):
    if prijs < 0:
        return "ongeldig: prijs onder 0"
    if ................................:
        return "ongeldig: percentage van 0 tot 100"
    return prijs * (100 - percentage) / 100
```

## Opdracht 2: een registratieformulier doorlichten (havo en vwo)

Een webshop vraagt bij het aanmaken van een account vijf dingen. Zet bij elk veld wat er kan binnenkomen dat de maker niet bedacht, en welke controle je zou toevoegen. Rij 1 doen we samen.

| Veld | Wat kan er binnenkomen? | Controle |
| --- | --- | --- |
| leeftijd (hele jaren) | -4, 400, het woord "dertig" | type is een heel getal, van 0 tot en met 120 |
| naam | | |
| e-mailadres | | |
| wachtwoord | | |
| opmerking (vrije tekst) | | |

## Opdracht 3: de naamcontrole testen (havo en vwo)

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

**a.** (traceren) Wat geeft `naam_is_geldig(...)` voor deze invoer? Doe het met de hand.

| Invoer | `True` of `False`? | Welke regel beslist? |
| --- | --- | --- |
| `"Sam"` | | |
| `""` | | |
| `"Noor2"` | | |
| `"Jan Jaap"` | | |
| `"Sam;rol=beheerder"` | | |

**b.** (uitleggen) Leg uit waarom `"Sam;rol=beheerder"` met deze controle niet meer kan doen wat het op slide 11 deed.

**c.** (uitleggen) `"Jan Jaap"` wordt afgewezen. Is dat een fout in de controle of een keuze? Noem een voordeel en een nadeel.

## Opdracht 4: Python, uitvoeren, testen, uitbreiden (huiswerk)

**a.** (traceren) Typ `bestel` en `bestel_veilig` over. Klopt de uitvoer met opdracht 0 en met slide 8?

```python
PRIJS = 2.50

def bestel_veilig(aantal):
    if type(aantal) != int:
        return "ongeldig: geen heel getal"
    if aantal < 1 or aantal > 10:
        return "ongeldig: kies 1 tot en met 10"
    return aantal * PRIJS
```

**b.** (schrijven) Schrijf vier `assert`-tests (zoals in D2.3): een gewoon geval, een randgeval aan beide kanten (10 en 11) en een ongeldig geval. Alle vier moeten slagen.

**c.** (schrijven) De kantine staat maximaal 4 broodjes per bestelling toe. Pas de functie aan en pas je tests aan. Welke test moest je veranderen en waarom?

**d.** (schrijven, vwo) Schrijf `wachtwoord_is_geldig(wachtwoord)`: minstens 12 en hoogstens 64 tekens. Test met `"kort"`, een zin van 20 tekens en een tekst van 65 tekens. Waarom is er een maximum?

## Opdracht 5: één controle is niet genoeg (vwo)

**a.** Een app controleert bij het invullen dat het aantal tussen 1 en 10 ligt. De bestelling gaat daarna naar een server. Waarom moet de server dezelfde controle nog een keer doen? Denk aan: waar staat de app?

**b.** Je kunt een controle op twee manieren schrijven: "weiger alles met ; of =" of "laat alleen letters toe". Waarom is de tweede manier sterker? Noem een teken dat je vergeet bij de eerste.

## Opdracht 6: eigen code doorlichten (extra)

Pak een programma dat je zelf schreef (bijvoorbeeld uit D1.22 tot en met D1.25). Beantwoord de drie vragen: waar komt invoer binnen, wat neemt de code aan, wat gebeurt er als dat niet klopt? Schrijf drie ongeldige testgevallen op, voer ze uit en repareer wat breekt. Alleen je eigen code, nooit die van een ander.

Tweede deel: kies een bibliotheek die je gebruikt heeft. Wat zou je doen als er een zwakke plek in werd gemeld? Schrijf drie stappen.

## Exit-ticket (knip af en lever in)

Naam: ............................................

1. Welke invoer breekt `def half(x): return 100 / x`, en wat raakt dat?
2. Wat is injectie, in één zin?
3. Wat snap je nog niet helemaal?
