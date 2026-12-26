# Werkblad P.5: Eindproject 5: de kern bouwen

Naam: ............................................  Groep: ..............

Opdracht 2 en 6 doe je eerst alleen. De andere opdrachten doe je met je groep.

## Opdracht 1: welke drie vakjes bouw je eerst? (groep)

In ronde 1 bouwen jullie maar drie van de negen vakjes. Een vakje is één eis in één onderdeel, werk voor één persoon in één les. Kleur de drie die jullie kiezen.

| | M1 tonen | M2 invoeren | M3 toevoegen |
| --- | --- | --- | --- |
| **Scherm** | | | |
| **Logica** | | | |
| **Gegevens** | | | |

Leg in één zin uit waarom jullie deze drie kiezen.

...............................................................................................

## Opdracht 2: schrijf je stand-up (alleen)

Een stand-up is een korte ronde waarin iedereen drie vragen beantwoordt. Beantwoord elke vraag in één zin waar een ander iets aan heeft. Lees ze daarna staand voor in je groep.

1. Wat heb ik vorige les afgemaakt? ...................................................................

2. Wat ga ik nu doen? ..................................................................................

3. Waar loop ik op vast? ...............................................................................

De planner houdt de tijd en zet blokkades op het bord. Praat er pas na de stand-up over.

## Opdracht 3: kies de dunste lijn van jullie product (groep)

Kies de moet-eis waar jullie gebruiker het meest aan heeft. Die bouwen jullie eerst door alle onderdelen heen. Dat heet de dunste lijn: één eis die door alles loopt, ook als alles nog voorlopig is.

- Eis: ........................................................................................
- Criterium uit P.2: ......................................................................

| Onderdeel | Functie (uit de functiekaart) | Eigenaar | Voorlopige versie: wat geeft hij nu? | Echt klaar als |
| --- | --- | --- | --- | --- |
| Scherm | | | | |
| Logica | | | | |
| Gegevens | | | | |
| Test | | | | |

## Opdracht 4: zet het delen op (groep)

De repository is de gedeelde map van je groep met alle versies. Werk steeds in deze volgorde: **ophalen, werken, vastleggen, delen.** Begin dus altijd met ophalen.

| Handeling | Met knoppen | In de terminal |
| --- | --- | --- |
| De repository van de groep op je computer zetten (eenmalig) | ........................ | `git clone <adres>` |
| Ophalen wat anderen deelden | ........................ | `git pull` |
| Vastleggen (zoals in P.4) | ........................ | `git add .` en `git commit -m "boodschap"` |
| Delen met de groep | ........................ | `git push` |

Vul samen met je docent de kolom met knoppen in. Het adres van de repository van je groep: ................................

- Wordt delen geweigerd? Dan heb je niet eerst opgehaald. Haal op, voer het programma uit en deel opnieuw.
- Krijg je een melding over een conflict? Stop en roep je docent. Twee mensen veranderden hetzelfde bestand; dat is niet erg.

## Opdracht 5: bouw samen het geraamte (groep)

Eén leerling typt, de rest leest mee en zegt wat er getypt moet worden. Wissel per bestand van typer. Elk onderdeel krijgt een eigen bestand met een voorlopige versie. Een geraamte is een programma met van elk onderdeel een voorlopige versie. Zo ziet het geraamte van de aanwezigheidslijst eruit:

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

> **Een eigen bestand importeren.** Dat gaat net als bij `random`: `import logica`, en dan `logica.percentage(s)`. Het bestand `logica.py` staat in dezelfde map.

Onderzoek eerst dit voorbeeld.

**a.** Wat print `hoofd.py` met dit geraamte? Schrijf je voorspelling op. Typ de vier bestanden over en voer `hoofd.py` uit. Klopt het?

...............................................................................................

**b.** Verander in `logica.py` `return 0` in `return 50`. Wat print `hoofd.py` nu?

...............................................................................................

**c.** Maak nu hetzelfde voor jullie eigen dunste lijn, met de functiekaarten uit P.3:

1. Maak per onderdeel een bestand. Geef elke functie een voorlopige versie die past bij de functiekaart.
2. Voer `hoofd.py` uit. Draait het van begin tot eind? ........
3. Leg vast met een boodschap die zegt wat er nu werkt, en deel.
4. Iedereen haalt op en voert het programma uit.

## Opdracht 6: maak je eigen functie echt (alleen)

Op het bord staat welke functie van jou is. Vul eerst de kolom Verwacht in, voordat je iets uitvoert. Voorbeeld: test `percentage(Mila)`, verwacht 80.

| Test (invoer) | Verwacht | Gekregen | Klopt? |
| --- | --- | --- | --- |
| | | | |
| | | | |

1. Maak je functie echt.
2. Test hem los en vul de tabel verder in.
3. Leg vast met een goede boodschap.
4. Haal op, voer het hele programma uit en deel.

Een test schrijf je in `tests.py` met `assert`, zoals bij de aanwezigheidslijst:

```python
import gegevens
import logica

assert logica.percentage(gegevens.spelers[0]) == 80
assert logica.percentage(gegevens.spelers[1]) == 50
print("Alle tests geslaagd")
```

Slagen alle tests, dan staat er `Alle tests geslaagd`. Slaagt een test niet, dan krijg je een `AssertionError` met de regel van die test.

## Opdracht 7: controleer of de kern klaar is (groep)

De kern is klaar als het criterium slaagt. Iemand die de functie niet schreef, controleert dat.

- Criterium: ........................................................................................
- Wie controleert? (niet de bouwer van die functie) ................................
- Gebeurt wat het criterium zegt? Ja / nee. Zo nee: wat gebeurde er? ...............................

Zet de taken die af zijn op het bord in Klaar.

**Afteken-punt: de kern werkt.** Je docent kijkt naar het programma, de geschiedenis (iedereen een commit) en het bord, en stelt één vraag over een regel code.

Afgetekend door docent: ............................................

## Opdracht 8: welk bestand importeert welk bestand? (vwo)

**a.** Teken een pijl van bestand A naar bestand B als A het bestand B importeert.

**b.** De regel is: scherm roept logica aan, logica leest de gegevens, nooit andersom. Klopt jullie tekening met die regel?

**c.** Python vindt het goed als `logica.py` het bestand `scherm.py` importeert. Leg uit waarom dat toch een slecht idee is. Denk aan testen en aan een ander scherm.

...............................................................................................

## Huiswerk (ongeveer 10 tot 15 minuten)

1. Maak je eigen taak af, leg vast en deel.
2. Werk het bord bij.
3. Schrijf je stand-up voor P.6, zoals in opdracht 2.
4. Vul je logboek in: wat deed ik, wat deden de anderen, welke hulp of bron heb ik gebruikt?
