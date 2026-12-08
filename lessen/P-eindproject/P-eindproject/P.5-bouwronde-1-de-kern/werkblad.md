# Werkblad P.5: Bouwronde 1, de kern

Naam: ............................................  Groep: ..............

Dit werkblad heeft acht opdrachten. Opdracht 1, 3, 5 en 8 doe je met je groep op het groepsblad. Opdracht 4 en 7 doe je ook met je groep, maar die schrijf je op je eigen blad. Opdracht 2 en 6 doe je eerst alleen.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: drie vakjes (groep, 1 minuut)

Jullie bouwen in ronde 1 maar drie vakjes. Kleur er drie.

| | M1 tonen | M2 invoeren | M3 toevoegen |
| --- | --- | --- | --- |
| **Scherm** | | | |
| **Logica** | | | |
| **Gegevens** | | | |

Waarom deze drie? Schrijf één zin.

...............................................................................................

## Opdracht 2: stand-up (alleen, daarna in de groep, 2 minuten)

Schrijf je stand-up in drie zinnen, een per vraag. Een zin noemt iets waar een ander wat aan heeft.

1. Wat heb ik vorige les afgemaakt? ...................................................................

2. Wat ga ik nu doen? ..................................................................................

3. Waar loop ik op vast? ...............................................................................

Regels: staand, een zin per vraag, de planner houdt de tijd en noteert blokkades op het bord. Er wordt in de stand-up niet over gepraat.

## Opdracht 3: de dunste lijn van jullie product (groep, 1 minuut)

Welke moet-eis wordt jullie dunste lijn? Kies de eis die het meeste waarde heeft voor jullie gebruiker. Vul in:

- Eis: ........................................................................................
- Acceptatiecriterium uit P.2: ......................................................................

| Onderdeel | Functie of onderdeel (uit de functiekaart) | Eigenaar | Voorlopige versie, wat geeft hij nu? | Echt klaar als |
| --- | --- | --- | --- | --- |
| Scherm | | | | |
| Logica | | | | |
| Gegevens | | | | |
| Test | | | | |

## Opdracht 4: het delen opzetten (groep, 3 minuten)

De werkwijze is steeds: **ophalen, werken, vastleggen, delen.** Begin nooit met werken zonder eerst op te halen.

| Handeling | Met knoppen | In de terminal |
| --- | --- | --- |
| De repository van de groep op je computer zetten (eenmalig) | ........................ | `git clone <adres>` |
| Ophalen wat anderen deelden | ........................ | `git pull` |
| Vastleggen (zoals in P.4) | ........................ | `git add .` en `git commit -m "boodschap"` |
| Delen met de groep | ........................ | `git push` |

De linkerkolom vult je docent met je in. Het adres van de repository van de groep: ................................

- Wordt delen geweigerd, dan heb je niet eerst opgehaald. Haal op, voer het programma uit, deel opnieuw.
- Krijg je een melding over een conflict, dan stop je en roep je de docent. Dat is niet erg: twee mensen veranderden hetzelfde bestand.

## Opdracht 5: het geraamte samen bouwen (groep, 8 minuten)

Eén typer, de rest leest mee en noemt wat er getypt moet worden (de typer wisselt per bestand). Gebruik de functiekaarten uit P.3. Elk onderdeel krijgt een eigen bestand met een voorlopige versie. Zo ziet het geraamte van de aanwezigheidslijst eruit, als voorbeeld:

`gegevens.py`

```python
spelers = [
    {"naam": "Mila", "aanwezig": 8, "trainingen": 10},
    {"naam": "Joep", "aanwezig": 5, "trainingen": 10},
]
```

`logica.py`

```python
def percentage(speler):
    return 0
```

`scherm.py`

```python
import logica


def toon_percentages(spelers):
    for s in spelers:
        print(s["naam"], str(logica.percentage(s)) + "%")
```

`hoofd.py`

```python
import gegevens
import scherm

scherm.toon_percentages(gegevens.spelers)
```

Een eigen bestand importeer je net als `random`: `import logica`, en dan `logica.percentage(s)`. Het staat in dezelfde map.

Doe dit voor jullie eigen dunste lijn:

1. Maak per onderdeel een bestand en geef elke functie een voorlopige versie die past bij de functiekaart.
2. Voer `hoofd.py` uit. Draait het van begin tot eind? ........
3. Leg vast met een boodschap die zegt wat er nu werkt. Deel. Iedereen haalt op en voert uit.

## Opdracht 6: je eigen functie echt maken (alleen, 10 minuten)

Je eigenaar staat op het bord. Schrijf eerst op wat je verwacht, voor je uitvoert.

| Test (invoer) | Verwacht | Gekregen | Klopt? |
| --- | --- | --- | --- |
| | | | |
| | | | |

1. Maak je functie echt.
2. Test hem los, zoals in D1.23.
3. Leg vast met een goede boodschap.
4. Haal op, voer het hele programma uit, deel.

In `tests.py` kun je een test opschrijven met `assert`. Voorbeeld voor de aanwezigheidslijst:

```python
import gegevens
import logica

assert logica.percentage(gegevens.spelers[0]) == 80
assert logica.percentage(gegevens.spelers[1]) == 50
print("Alle tests geslaagd")
```

Slaagt alles, dan staat er `Alle tests geslaagd`. Slaagt iets niet, dan staat er een `AssertionError` met de regel van de test die niet slaagt.

## Opdracht 7: is de kern klaar? (groep, 4 minuten)

De kern is klaar als het acceptatiecriterium slaagt, gecontroleerd door iemand die de functie niet schreef.

- Criterium: ........................................................................................
- Wie controleert? (niet de bouwer van die functie) ................................
- Gebeurde het wat het criterium zegt? Ja / nee. Zo nee: wat gebeurde er? ...............................

Werk het bord bij: taken die af zijn naar Klaar.

**Afteken-punt: de kern werkt.** Je docent kijkt naar de uitvoering, de geschiedenis (iedereen een commit), het bord en stelt één regelvraag.

Afgetekend door docent: ............................................

## Opdracht 8 (vwo): klopt de lijn met de onderdelen? (groep, 3 minuten)

a. Welk bestand importeert welk bestand? Teken pijlen op het groepsblad: een pijl van A naar B als A het bestand B importeert.

b. De regel van de onderdelen: scherm roept logica aan, logica leest de gegevens, nooit andersom. Klopt jullie tekening daarmee?

c. Python laat het toe dat `logica.py` het bestand `scherm.py` importeert. Waarom is dat toch een slecht idee? Denk aan testen en aan een ander scherm.

...............................................................................................

## Huiswerk (ongeveer 10 tot 15 minuten)

1. Maak je eigen taak af als hij niet af is, en leg vast en deel.
2. Werk het bord bij.
3. Schrijf je stand-up voor P.6 in drie zinnen (opdracht 2).
4. Schrijf je logboekregel voor deze les: wat deed ik, wat deden de anderen, welke hulp of bron heb ik gebruikt.
