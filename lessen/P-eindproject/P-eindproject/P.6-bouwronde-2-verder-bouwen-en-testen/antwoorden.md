# Antwoorden P.6: Eindproject 6: verder bouwen en testen

De code is uitgevoerd met Python 3.13. Het voorbeeld is de aanwezigheidslijst voor Noor, trainer van een jeugdteam.

## Opdracht 1: de testtabel

(T2) De ingevulde tabel voor het voorbeeld, na het uitvoeren van `tests.py` op de kern uit P.5 (waar `percentage` nog door nul deelt). M2 en M3 zijn dan nog niet gebouwd: hun criterium staat in de tabel, hun test schrijft de groep in opdracht 4, vóór de code.

| Eis | Criterium | Test | Eigenaar | Uitslag |
| --- | --- | --- | --- | --- |
| M1 | Mila met 8 van 10 toont 80% | `percentage(mila) == 80` | Lotte | groen |
| M1 | Finn zonder trainingen toont nog geen training | `percentage(finn) is None` | Lotte | rood: `ZeroDivisionError` |
| M2 | Mila aanwezig geregistreerd: 9 van 11 | komt in opdracht 4: `mila["aanwezig"] == 9` en `mila["trainingen"] == 11` na `registreer(mila, True)` | Daan | taak op het bord |
| M3 | Finn toegevoegd: staat erin met 0 van 0 | komt in opdracht 4: `spelers[0] == {"naam": "Finn", "aanwezig": 0, "trainingen": 0}` na `voeg_toe(spelers, "Finn")` | Yara | taak op het bord |

`tests.py` van het voorbeeld aan het eind van de les, met de tests van M2 en M3 erbij. Na opdracht 1 staan alleen de eerste regels en de test van Finn erin; de rest komt in opdracht 4:

```python
import logica

mila = {"naam": "Mila", "aanwezig": 8, "trainingen": 10}
assert logica.percentage(mila) == 80

logica.registreer(mila, True)
assert mila["aanwezig"] == 9 and mila["trainingen"] == 11

spelers = []
logica.voeg_toe(spelers, "Finn")
assert spelers[0] == {"naam": "Finn", "aanwezig": 0, "trainingen": 0}

finn = {"naam": "Finn", "aanwezig": 0, "trainingen": 0}
assert logica.percentage(finn) is None
print("Alle tests geslaagd")
```

Met `percentage` zoals in P.5 eindigt de uitvoering bij de laatste test met:

```
ZeroDivisionError: division by zero
```

(Daarboven staan de regels met de plek in `logica.py`, regel 2.) Een test voor `registreer` of `voeg_toe` die al in `tests.py` staat voor de functie bestaat, geeft een `AttributeError` en stopt de rest: schrijf die test dus pas als je de functie begint. Met de reparatie hieronder:

```
Alle tests geslaagd
```

Waar je op let:

- Het verwachte antwoord komt uit het criterium. Een test als `assert percentage(finn) == percentage(finn)` slaagt altijd en test niets.
- Elke moet-eis heeft minstens één test; een eis met alleen een gewoon geval is zwak (vraag: "Wat is de gekste invoer?").
- Een criterium dat te vaag is om te testen ("het scherm ziet er goed uit") gaat terug naar P.2: de groep maakt het concreet of laat het vallen.

**Welke eisen hadden geen test (opdracht 2)?** In het voorbeeld had alleen M1 voor Mila en Joep een test (uit P.5, zie slide 4); het randgeval van Finn had niets, en M2 en M3 waren nog niet gebouwd.

## Opdracht 2 en 3: bugkaart en reparatie

**Opdracht 2** (T1) en **opdracht 3** (T1). Bij opdracht 2 is de voorspelling goed als de leerling de test van een randgeval of een eis zonder code als rood noemt. In het voorbeeld is dat de test van Finn bij M1; de tests van M2 en M3 bestaan nog niet.

Een goede bugkaart voor het voorbeeld:

- Ik deed: Finn toevoegen en de percentages tonen.
- Ik verwachtte: `nog geen training` bij Finn.
- Het gebeurde: het programma stopte met `ZeroDivisionError`.
- Eigenaar en ronde: Lotte, ronde 2.

Niet goed: "percentage is stuk", "het werkt niet", "Lotte maakte een fout" (een persoon, geen gedrag), of een kaart zonder eigenaar.

De reparatie in vijf stappen:

| Stap | Wat |
| --- | --- |
| Naspelen | `tests.py` uitvoeren: de test van Finn stopt met `ZeroDivisionError` |
| Inperken | de melding noemt regel 2 van `percentage` in `logica.py`; daar delen we door `trainingen`; bij Finn is dat 0; onderdeel: logica |
| Vermoeden | de fout komt doordat `trainingen` 0 is |
| Herstellen | eerst kijken of er trainingen zijn; zo niet `None` teruggeven |
| Opnieuw testen | alle tests uitvoeren, en kijken wat het scherm doet |

```python
def percentage(speler):
    if speler["trainingen"] == 0:
        return None
    deel = speler["aanwezig"] / speler["trainingen"]
    return round(100 * deel)
```

`python3 tests.py` geeft nu `Alle tests geslaagd`. Maar het scherm van P.5 print nu `Finn None%`, want `str(None) + "%"` is `None%`. Dat is de tweede bug, in een ander onderdeel:

```python
def toon_percentages(spelers):
    for s in spelers:
        p = logica.percentage(s)
        if p is None:
            print(s["naam"], "nog geen training")
        else:
            print(s["naam"], str(p) + "%")
```

Uitvoer met Mila (8 van 10) en Finn (0 van 0):

```
Mila 80%
Finn nog geen training
```

**Hoeveel tests in de laatste stap?** Alle tests die op dat moment in `tests.py` staan (bij opdracht 3 die van Mila en Finn; aan het eind van de les vier `assert`-regels), plus het scherm met de hand. Een reparatie kan een ander onderdeel raken: dit is het voorbeeld.

**Zoekgebied (opdracht 4):** wat nieuw is sinds de laatste keer dat alle tests slaagden: de nieuwe functie en de regel die hem aanroept.

## Opdracht 4: verder bouwen

(T2) Voorbeeld voor M3, een speler toevoegen, met de test eerst:

```python
spelers = []
logica.voeg_toe(spelers, "Finn")
assert spelers[0] == {"naam": "Finn", "aanwezig": 0, "trainingen": 0}
```

```python
def voeg_toe(spelers, naam):
    spelers.append({"naam": naam, "aanwezig": 0, "trainingen": 0})
```

En M2, de aanwezigheid van een training invoeren:

```python
def registreer(speler, was_er):
    speler["trainingen"] = speler["trainingen"] + 1
    if was_er:
        speler["aanwezig"] = speler["aanwezig"] + 1
```

Test: Mila 8 van 10, `registreer(mila, True)` geeft 9 van 11. Een veelgemaakte fout is `registreer(mila, False)` testen en vergeten dat `trainingen` ook dan omhoog gaat (die test is een tweede criterium: Mila 8 van 11).

## Opdracht 5: afteken-punt

(T1) Waar je op let:

1. Elk criterium van elke moet-eis heeft een test in de gedeelde versie.
2. `python3 tests.py` op de gedeelde versie na ophalen; elke rode test heeft een bugkaart met drie zinnen en een eigenaar.
3. Minstens twee moet-eisen werken en slagen voor al hun tests.
4. Eén vraag aan één leerling: "Welke stap van D2.2 doe je nu, en waarom?" Een goed antwoord noemt de stap en wat hij oplevert (bijvoorbeeld "inperken: ik wil weten in welk onderdeel het zit"). Een zwak antwoord: "ik kijk gewoon waar het fout gaat".

Een groep zonder tests voor een gebouwde moet-eis tekent niet af. Een groep met een rode test, een bugkaart en een eigenaar wel.

## Opdracht 6 (vwo)

**a.** (T1) Meestal 13.

**b.** (T1) `round(100 * 1 / 8)` geeft 12.

**c.** (T2) 3 van 8 geeft 38 (37,5 wordt 38), 5 van 8 geeft 62 (62,5 wordt 62). Python rondt een half af naar het dichtstbijzijnde even getal, dus 12,5 wordt 12 en 37,5 wordt 38. Dat is geen toeval maar de afspraak van Python; ook `round(0.5)` is 0 en `round(1.5)` is 2.

**d.** (I) Het is een keuze die de gebruiker raakt, dus de trainer beslist, niet de programmeur. Is 13 gewenst, dan vervangt de groep `round` door een eigen afronding, bijvoorbeeld `int(100 * deel + 0.5)`, en schrijft de test `percentage` van 1 van 8 gelijk aan 13. Een test legt de keuze vast, zodat hij niet stilletjes verandert. Elk antwoord dat de gebruiker noemt en een test voorstelt, is goed.

```python
>>> int(100 * 1 / 8 + 0.5)
13
```

## Extra: alles groen en toch fout?

(I) Ja: een test controleert alleen de invoer die erin staat. Bij de aanwezigheidslijst voegt `voeg_toe(spelers, "Finn")` twee keer twee spelers met de naam Finn toe. Alle tests blijven groen. Een goede test: na twee keer toevoegen is `len(spelers) == 1`. Elk antwoord met een invoer, het foute gedrag en een test die rood wordt, is goed. De groep maakt er een bugkaart van.

## Exit-ticket

1. (T2) Doel 1. Een test met invoer en verwacht uit een criterium, bijvoorbeeld `percentage(finn) is None` bij "Finn toont nog geen training". Veelgemaakte fouten: "ik test of het werkt", of een test zonder verwachte uitkomst.
2. (R) Doel 2. Alle tests opnieuw uitvoeren (en kijken naar elk onderdeel). Veelgemaakte fouten: alleen de rode test herhalen, of vastleggen zonder uitvoeren.
3. (T1) Doel 3. Een kaart met drie zinnen en een eigenaar. Zie opdracht 2 en 3. Veelgemaakte fouten: "het werkt niet" (geen drie delen) en een naam als oorzaak ("Lotte maakte een fout") in plaats van gedrag.
4. Wat snap je nog niet? Geen doel.

## Na de les

| Wat | Waar je het ziet | Wat je doet in P.7 |
| --- | --- | --- |
| Een groep zonder test voor een moet-eis | Afteken-punt | Tijdens de voorbereiding van de demo eerst naar die groep |
| Een groep die na een reparatie alleen de rode test herhaalt | Exit-ticket, vraag 2 | Eén voorbeeld: de tweede bug op het scherm |
| Bugs zonder kaart | Bord | De planner zet ze erop voor de demo |
| Een groep zonder tweede werkende moet-eis | Afteken-punt | Samen kiezen wat er in de demo getoond kan worden |

## Materiaalcontrole

- `logica.py` (`percentage` met en zonder de controle op nul, `registreer`, `voeg_toe`), `scherm.py` en `tests.py` zijn uitgevoerd met Python 3.13; de uitvoer hierboven is die van die uitvoering.
- `round(12.5)`, `round(37.5)` en `round(62.5)` geven 12, 38 en 62 in Python 3.
