# Antwoorden B2.2: Tupels en records: gegevens die bij elkaar horen

Drie vragen om te kiezen: Zijn het veel waarden van hetzelfde soort? Is het aantal vast (nee: rij)? Is er een vaste afspraak over de volgorde (ja: tupel, nee: record)? Datatypen: tekst (`str`), geheel getal (`int`), kommagetal (`float`), waar of onwaar (`bool`).

## Opdracht 1

(T1)

| gegeven | tupel, record of rij? | reden |
| --- | --- | --- |
| alle cijfers die één leerling dit jaar voor wiskunde haalt | rij | veel waarden van hetzelfde soort (cijfers); na elke toets komt er een bij |
| de afmetingen van een foto in pixels: 1920 breed en 1080 hoog | tupel | twee waarden in een vaste volgorde (breedte, hoogte) met een vaste lengte |
| een film met titel, regisseur, jaar en of je hem gezien hebt | record | verschillende soorten waarden (tekst, tekst, geheel getal, waar of onwaar); vast aantal (vier), en geen vaste afspraak over de volgorde: je hebt namen nodig |
| de namen van alle spelers in een team | rij | veel waarden van hetzelfde soort (tekst); er kunnen spelers bij komen of af gaan |
| de plek van een speler op een spelbord: x is 4 en y is 7 | tupel | twee waarden in een vaste volgorde (x, y) met een vaste lengte |

Veelgemaakte fouten: "rij" voor de coördinaten of de foto (twee getallen van hetzelfde soort: de leerling let niet op de betekenis van elke plek) en "tupel" voor de film (de leerling vergeet dat er vier soorten waarden zijn die elk een naam verdienen).

## Opdracht 2

**a.** (T1)

| veldnaam | waarde | datatype |
| --- | --- | --- |
| titel | "Sterrenrace" | tekst (`str`) |
| maker | "Studio Noord" | tekst (`str`) |
| jaar | 2021 | geheel getal (`int`) |
| uitgespeeld | False | waar of onwaar (`bool`) |

De veldnamen mogen anders heten (bijvoorbeeld `uitgespeeld` of `is_uitgespeeld`), als ze maar duidelijk zijn. Een jaar als tekst (`"2021"`) is geen goed datatype als je ermee wilt rekenen of vergelijken; als een leerling dat toch kiest, vraag ik: "Kun je 2021 + 1 doen?"

**b.** (T1)

```python
game = {"titel": "Sterrenrace", "maker": "Studio Noord", "jaar": 2021, "uitgespeeld": False}
```

Over meerdere regels mag ook. Veelgemaakte fouten: een lijst met rechte haken (dan is er geen veldnaam), `False` als tekst (`"False"`) en een veldnaam zonder aanhalingstekens.

**c.** (T1) `game["jaar"]`, bijvoorbeeld in `print(game["jaar"])`. Veelgemaakte fout: `game[2]` (een index bij een dictionary geeft een `KeyError`).

**d.** (T1) `game["uitgespeeld"] = True`.

## Opdracht 3

**a.** (T1) De uitvoer, regel voor regel:

```text
52.37
4.89
4a
{'naam': 'Noor', 'klas': '4b', 'kluisnummer': 214}
```

De eerste `print` pakt de eerste waarde van het tupel. `breedte, lengte = plek` pakt beide uit; de tweede `print` geeft `lengte`. De derde geeft de klas, daarna wordt de klas veranderd en print Python de dictionary met de nieuwe klas.

**b.** (T1) De regel probeert de eerste waarde van het tupel `plek` te veranderen. Dat kan niet: Python geeft `TypeError: 'tuple' object does not support item assignment`.

**c.** (T2) Een tupel is een vaste groep: je kunt er geen waarde in veranderen. Een dictionary (een record) is wel te veranderen, dus `leerling["klas"] = "4b"` mag. Veelgemaakte fout: "omdat het ronde haken zijn" (de leerling noemt het teken, niet de eigenschap).

**d.** (T2) `leerling[1]` geeft `KeyError: 1`, want de dictionary heeft geen sleutel `1`; de sleutels zijn `"naam"`, `"klas"` en `"kluisnummer"`.

**e.** (I) Aan de veldnaam zie je meteen wat het is, en de volgorde van de velden maakt niet uit: bij een index gaat het mis zodra iemand de velden in een andere volgorde zet (slide 7, klik 4).

## Opdracht 4

**a.** (T2) Een tupel: twee waarden (kolom en hoogte) in een vaste volgorde, met een vaste lengte; een schaakbord verandert niet van maat. Een record met de veldnamen `kolom` en `hoogte` mag ook, als de leerling zegt dat de namen helpen. Geen goed antwoord: "een rij", want de waarden zijn niet van hetzelfde soort (een letter en een cijfer) en de plek van elke waarde heeft een eigen betekenis.

**b.** (T2) Een record: een vast aantal waarden (vier), en geen vaste afspraak over de volgorde. Je hebt dus namen nodig. Veldnamen zoals `naam`, `geboortedatum`, `contributie_betaald` en `wedstrijden`. Veel leden samen zijn een rij van records.

**c.** (I) Tupel: drie getallen in een vaste volgorde (rood, groen, blauw), net als een coördinaat; kort op te schrijven. Record: de veldnamen `rood`, `groen` en `blauw` voorkomen dat je de volgorde moet onthouden; je weet meteen wat 80 is. De kracht van het record is hier leesbaarheid, die van het tupel kortheid.

**d.** (I) Beide is goed, als de reden klopt. "Een rij" is geen goed antwoord: er zijn altijd precies drie waarden met elk een eigen betekenis (al zijn ze van hetzelfde soort). Een leerling die een rij kiest, haalt "hetzelfde soort" door elkaar met "veel van hetzelfde soort".

## Opdracht 5

**a.** (T1) `leerlingen[2]["naam"]` geeft `Eva`, `len(leerlingen)` geeft `3`, en `214 + 87` is `301`. Eerst de index, dan de veldnaam. Veelgemaakte fout: `Daan` voor `leerlingen[2]` (de leerling telt vanaf 1).

**b.** (T1)

```python
for leerling in leerlingen:
    if leerling["klas"] == "4a":
        print(leerling["naam"])
```

Uitvoer: `Noor` en `Eva`.

**c.** (T2)

```python
def namen_in_klas(leerlingen, klas):
    resultaat = []
    for leerling in leerlingen:
        if leerling["klas"] == klas:
            resultaat.append(leerling["naam"])
    return resultaat
```

`namen_in_klas(leerlingen, "4a")` geeft `['Noor', 'Eva']`. Veelgemaakte fout: `return` binnen de lus (dan komt er maar één naam terug).

**d.** (T2) `[]`: een lege lijst, want er is geen leerling in die klas.

## Opdracht 6

**a.** (T2)

```python
class Leerling:
    def __init__(self, naam, klas, kluisnummer):
        self.naam = naam
        self.klas = klas
        self.kluisnummer = kluisnummer

noor = Leerling("Noor", "4a", 214)
print(noor.klas)
```

De uitvoer is `4a`.

**b.** (T1) Het attribuut: `self.klas` in `__init__` maakt het veld. Je vraagt het op met een punt: `noor.klas`. Het datatype staat er niet bij: Python bepaalt dat uit de waarde.

**c.** (T1) `AttributeError: 'Leerling' object has no attribute 'kals'`. Het programma stopt bij de typfout.

**d.** (T1) `KeyError: 'kals'`. Ook dan stopt het programma.

**e.** (I) De klasse is fijner in een groter programma: de editor kent de attributen en vult ze aan. In de klasse zie je op één plek welke velden elke leerling krijgt. Voor een klein programma is de dictionary eenvoudiger, want je schrijft geen klasse. Allebei goed als de reden klopt.

## Opdracht 7

**a.** (T1) `52.37` en `4.89`: `amsterdam.breedte` is het eerste veld, `amsterdam[1]` de tweede waarde.

**b.** (T1) Ja, als a goed was.

**c.** (T1) Een `AttributeError`: het blijft een tupel, en dat kun je niet veranderen. De tekst van de melding verschilt per Python-versie.

**d.** (I) Allebei: een record met veldnamen dat je niet kunt veranderen, een tupel met namen. Het laat zien dat tupel en record geen gescheiden werelden zijn: het verschil zit in de namen en in de vraag of je het moet kunnen veranderen.

**e.** (I) `print(t)` geeft `([1, 2, 4], 3)`. Het tupel bevat nog steeds dezelfde lijst, maar die lijst zelf is veranderd. `t[0] = [9]` geeft een `TypeError`: je mag geen andere waarde in het tupel zetten. Een goed antwoord zegt dat het tupel vast is, maar een lijst erin niet.

## Exit-ticket

1. (T1, doel 1) Een plek op een raster (x is 3, y is 5) is een tupel (twee waarden in een vaste volgorde, een vaste lengte). De prijzen op een kassabon zijn een rij (veel waarden van hetzelfde soort, het aantal verschilt per bon). Een speler met naam en score is een record (vast aantal, geen vaste afspraak over de volgorde, dus namen nodig). Veelgemaakte fouten: "rij" voor de plek (twee getallen van hetzelfde soort, maar met een eigen betekenis per plek) en "tupel" voor de speler.
2. (T1, doel 2) Bijvoorbeeld `fiets = {"merk": "Gazelle", "kleur": "rood", "versnellingen": 7}`: veldnamen als tekst, de waarden `"Gazelle"` en `"rood"` als tekst en `7` als geheel getal. Eigen merk en kleur zijn goed. Veelgemaakte fouten: een lijst `["Gazelle", "rood", 7]` (geen veldnamen) en `7` als tekst (`"7"`).
3. (T2, doel 3) Een rij van records. Veel leerlingen van hetzelfde soort vormen een rij, elke leerling is een record met de velden `naam` en `klas`. Veelgemaakte fouten: "een record" (alle 500 in één record: je kunt ze dan niet opvragen) en "een tupel" (een tupel heeft een vaste lengte en is niet bedoeld om te groeien).
