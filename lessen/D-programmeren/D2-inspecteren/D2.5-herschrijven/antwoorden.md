# Antwoorden D2.5: Code herschrijven zonder dat het gedrag verandert

Alle programma's zijn uitgevoerd met Python 3.13 op 2026-12-06. De herschreven versie onderaan geeft precies dezelfde uitvoer als `zwembad2.py`; dat is met `diff` nagelopen.

## Ontdekken

**a.** (T2) Drie regels: 5 (in `prijs`), 26 (in `tk`) en 35 (in `bon`). Regel 32 niet. De test op regel 55 verandert mee: `assert prijs(12, False) == 4`. Dat mag, want de wens verandert de eis (D2.4).

**b.** (I) Regel 26, in `tk`. De enige test van `tk` is `tk(familie) == 2`, en in de familie zit niemand van 12. Bij Ben van 12 staat op de bon `Ben kind 4`, en daaronder `Aantal kinderen: 0`:

```text
Zwembad De Plons
Ben kind 4
Aantal kinderen: 0
Totaal: 4
```

**c.** (I) Regel 32. Die 12 gaat over het aantal personen in een groep, niet over leeftijd. Hetzelfde getal, een andere betekenis. Na de verandering van Daan krijgt een groep van 13 personen geen melding meer, en geen test merkt het.

## Opdracht 1

**a.** (T1)

```python
def is_senior(leeftijd):
    return leeftijd >= 65
```

Ook goed, maar langer: `if leeftijd >= 65:` met `return True`, en daaronder `return False`.

**b.** (T1)

```python
assert is_senior(64) == False
assert is_senior(65) == True
```

**c.** (T2) Regel 7: `    if is_senior(leeftijd):`. Regel 37: `        elif is_senior(persoon["leeftijd"]):`.

**d.** (T1)

| | stap |
| --- | --- |
| 1 | Kopie bewaren en alle tests uitvoeren |
| 2 | `is_senior` met twee tests schrijven, alle tests |
| 3 | Regel 7 vervangen, alle tests |
| 4 | Regel 37 vervangen, alle tests |

Stap 3 en 4 mogen omgewisseld. Stap 2 moet eerst: een regel die `is_senior` aanroept voordat die bestaat, geeft een `NameError`.

Veelgemaakte fouten: `is_senior(persoon)` op regel 37 (de functie wil een leeftijd, geen dictionary); `elif persoon["leeftijd"] >= is_senior:` (de functie is geen getal); regel 7 en 37 in één stap.

## Opdracht 2

Het logboek na stap 8: na elke stap slagen alle tests. De regels die veranderen (nummers van het werkblad):

| stap | wat ik veranderde |
| --- | --- |
| 1 | `twaalf` en `assert tk(twaalf) == 0` erbij |
| 2 | `is_kind` bovenaan, met `assert is_kind(11) == True` en `assert is_kind(12) == False` |
| 3 | regel 5: `if is_kind(leeftijd):` |
| 4 | regel 26: `if is_kind(p["leeftijd"]):` |
| 5 | regel 35: `if is_kind(persoon["leeftijd"]):` |
| 6 | `is_senior` met twee tests |
| 7 | regel 7: `if is_senior(leeftijd):` |
| 8 | regel 37: `elif is_senior(persoon["leeftijd"]):` |

**d.** (T1) Nee. De bon is precies dezelfde:

```text
Alle tests geslaagd
Zwembad De Plons
Noor volwassene 5
Daan kind 4
Yara kind 0
Lies senior 5
Aantal kinderen: 2
Totaal: 14
```

**e.** (T2) Eigen antwoord. De meest gemaakte fout is `is_kind(p)` in `tk`; dan geeft `tk(familie)` een `TypeError` (`'<' not supported between instances of 'dict' and 'int'`). Goed is: terugdraaien met Ctrl+Z, en de stap opnieuw doen.

## Opdracht 3

**a.** (T1) Bijvoorbeeld `tel_kinderen`. De naam staat op regel 23 (de `def`), regel 42 (in `bon`), regel 63 (de test) en in de test `tk(twaalf)` van opdracht 2. Vergeet je er één, dan geeft Python een `NameError`. In een test zie je dat meteen. Regel 42 staat in `bon`, en die functie heeft geen test: die fout zie je pas als het hoofdprogramma de bon print, na `Alle tests geslaagd`. Lees dus de hele uitvoer.

**b.** (T1) `n` wordt `aantal`, `p` wordt `persoon` (de lijst heet `groep`, één element is een persoon, zoals in de andere functies).

**c.** (I) De 12 op regel 32 betekent iets anders: het aantal personen vanaf wanneer een groep zich bij de balie meldt. Als de kindergrens naar 13 gaat, moet de grote groep niet mee veranderen. Twee betekenissen, twee namen: bijvoorbeeld `GROTE_GROEP = 12`. Of de constante voor de grote groep toevallig hetzelfde getal heeft, maakt niet uit.

**d.** (T1) Bovenaan:

```python
KINDERGRENS = 12
SENIORGRENS = 65
GROTE_GROEP = 12
```

En `is_kind`, `is_senior` en regel 32 gebruiken ze. Dankzij opdracht 2 staat elke grens nog maar op één plek; daardoor is dit maar drie kleine stappen.

**e.** (T2) Meestal vraag 3: boven elke functie één zin die zegt wat hij doet. Ook de 6, 4, 5, 3 en 4 (prijzen, korting en de grens voor gratis) zijn getallen met een betekenis. Wie wil, maakt daar ook constanten van; dat is niet nodig voor deze opdracht.

## Opdracht 4

**a.** (T2)

```python
def prijs_van(persoon):
    return prijs(persoon["leeftijd"], persoon["pas"])
```

**b.** (T2) `assert prijs_van(familie[0]) == 5`. `familie[0]` is Noor: 41 jaar, met pas, dus 6 min 1 is 5. Ook goed: een test met een eigen dictionary, zoals `prijs_van({"naam": "Sem", "leeftijd": 8, "pas": False}) == 4`.

**c.** (T2) Drie stappen: de functie met de test, regel 18, regel 41. Na elke stap alle tests.

**d.** (I) Geen goed idee. Een nieuwe functie maakt het programma beter als hij dubbele code weghaalt (de vraag staat dan op één plek), of als zijn naam iets zegt wat je niet direct aan de code ziet (`is_kind` leest beter dan `leeftijd < 12`). `bedrag = bedrag - 1` staat maar op één plek en is al duidelijk; een functie maakt het programma alleen langer, en de lezer moet springen. Herschrijven is klaar als de volgende wens klein is en een lezer de code snapt, niet als er niets meer te veranderen valt.

## Opdracht 5

**a.** (T1) Eén regel: `KINDERGRENS = 12` wordt `KINDERGRENS = 13` (of, zonder opdracht 3: `return leeftijd < 13` in `is_kind`).

**b.** (T2) Drie tests falen en moeten mee veranderen:

```python
assert prijs(12, False) == 4
assert tel_kinderen(twaalf) == 1
assert is_kind(12) == True
```

Een goed nieuw paar bij de grens: `assert is_kind(13) == False` erbij.

**c.** (I) Nee. Het gedrag verandert: iemand van 12 betaalt nu 4 euro. Dat is een wens, en daarom veranderen er tests. Eerst herschrijven (gedrag gelijk), dan de wens (gedrag anders): twee aparte klussen.

## Opdracht 6

(T2) Eigen antwoord. Wat leerlingen vaak vinden: een `if` die in twee functies hetzelfde controleert, dezelfde regel met `print` in elke tak van een `if`, of een getal (een maximum, een prijs) dat op meer plekken staat.

## De herschreven versie

Na opdracht 2, 3 en 4. Dezelfde uitvoer als `zwembad2.py`.

```python
# Kassa van zwembad De Plons. Gemaakt door Sam, uitgebreid door Daan.

KINDERGRENS = 12
SENIORGRENS = 65
GROTE_GROEP = 12

def is_kind(leeftijd):
    return leeftijd < KINDERGRENS

def is_senior(leeftijd):
    return leeftijd >= SENIORGRENS

def prijs(leeftijd, heeft_pas):
    bedrag = 6
    if is_kind(leeftijd):
        bedrag = 4
    if is_senior(leeftijd):
        bedrag = 5
    if heeft_pas:
        bedrag = bedrag - 1
    if leeftijd < 4:
        bedrag = 0
    return bedrag

def prijs_van(persoon):
    return prijs(persoon["leeftijd"], persoon["pas"])

def totaal(groep):
    som = 0
    for persoon in groep:
        som = som + prijs_van(persoon)
    if len(groep) >= 5:
        som = som - 3
    return som

def tel_kinderen(groep):
    aantal = 0
    for persoon in groep:
        if is_kind(persoon["leeftijd"]):
            aantal = aantal + 1
    return aantal

def bon(groep):
    print("Zwembad De Plons")
    if len(groep) > GROTE_GROEP:
        print("Grote groep: meld je bij de balie")
    for persoon in groep:
        if is_kind(persoon["leeftijd"]):
            soort = "kind"
        elif is_senior(persoon["leeftijd"]):
            soort = "senior"
        else:
            soort = "volwassene"
        print(persoon["naam"], soort, prijs_van(persoon))
    print("Aantal kinderen:", tel_kinderen(groep))
    print("Totaal:", totaal(groep))

familie = [
    {"naam": "Noor", "leeftijd": 41, "pas": True},
    {"naam": "Daan", "leeftijd": 9, "pas": False},
    {"naam": "Yara", "leeftijd": 2, "pas": False},
    {"naam": "Lies", "leeftijd": 70, "pas": False},
]
twaalf = [{"naam": "Ben", "leeftijd": 12, "pas": False}]

# De tests
assert prijs(30, False) == 6
assert prijs(8, False) == 4
assert prijs(12, False) == 6
assert prijs(8, True) == 3
assert prijs(3, True) == 0
assert prijs(64, False) == 6
assert prijs(65, False) == 5
assert prijs(70, True) == 4
assert totaal([]) == 0
assert totaal(familie) == 14
assert tel_kinderen(familie) == 2
assert tel_kinderen(twaalf) == 0
assert is_kind(11) == True
assert is_kind(12) == False
assert is_senior(64) == False
assert is_senior(65) == True
assert prijs_van(familie[0]) == 5
print("Alle tests geslaagd")

# Hoofdprogramma
bon(familie)
```

## Exit-ticket

```python
def huur_fiets(dagen):
    if dagen >= 7:
        return dagen * 8 - 5
    return dagen * 8

def huur_step(dagen):
    if dagen >= 7:
        return dagen * 5 - 5
    return dagen * 5
```

1. (T2) (b) is herschrijven: de uitkomsten blijven gelijk, en de tests ook. (a) verandert de uitkomst bij 7 dagen of meer: dat is een wens, en een test verandert mee. (doel 1) Veelgemaakte fouten: (a) kiezen omdat het kleiner lijkt, of (b) kiezen zonder te zeggen dat de tests gelijk blijven.
2. (T2) (doel 2)

```python
def huur(dagen, dagprijs):
    if dagen >= 7:
        return dagen * dagprijs - 5
    return dagen * dagprijs

def huur_fiets(dagen):
    return huur(dagen, 8)
```

3. (T1) Vóór de eerste stap, en na elke stap: tests, `huur` maken (met een eigen test), tests, `huur_fiets` aanpassen, tests, `huur_step` aanpassen, tests. (doel 3) Veelgemaakte fout: alleen "aan het eind" de tests uitvoeren.

Nagerekend: voor 1, 6, 7 en 10 dagen geven `huur(dagen, 8)` en `huur(dagen, 5)` hetzelfde als de oude functies. Bijvoorbeeld `huur_fiets(3)` is 24, `huur_fiets(7)` is 51, `huur_step(7)` is 30.

Veelgemaakte fout bij vraag 2: `return dagen * 8 - 5` in `huur` laten staan. Dan werkt `huur` alleen voor fietsen; de parameter `dagprijs` moet de 8 en de 5 vervangen.
