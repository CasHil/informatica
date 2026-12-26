# Antwoorden D2.3: Je programma testen

Alle programma's zijn uitgevoerd met Python 3.11 en 3.13.

## Ontdekken

**a.** (T1) Eigen antwoord. De meeste leerlingen omcirkelen ja. Het eerlijke antwoord is: dat weet je nog niet.

**b.** (T1) De tests van de klas. Versie A geeft bij elk cijfer het goede oordeel, behalve bij 5,5:

| invoer | verwacht | gekregen | klopt het? |
| --- | --- | --- | --- |
| 5.5 | voldoende | onvoldoende | nee |

**c.** (T1) Bij 5,5.

**d.** (I) 7, 3 en 9 liggen midden in een stuk. De fout zit precies op de grens tussen onvoldoende en voldoende. In de code staat `cijfer > 5.5` waar `cijfer >= 5.5` moest staan; voor alle andere cijfers geven die twee hetzelfde antwoord.

## Opdracht 1

Voorbeeld van een goede tabel. Andere gewone waarden zijn ook goed; bij de randen gaat het om het paar.

| | soort | invoer | verwacht | gekregen (versie B) | gekregen (versie C) |
| --- | --- | --- | --- | --- | --- |
| 1 | gewoon | 7 | voldoende | voldoende | voldoende |
| 2 | gewoon | 3 | onvoldoende | onvoldoende | onvoldoende |
| 3 | rand bij 5,5 | 5.5 | voldoende | voldoende | voldoende |
| 4 | rand bij 5,5 | 5 | onvoldoende | onvoldoende | onvoldoende |
| 5 | rand bij 10 | 10 | voldoende | **ongeldig** | voldoende |
| 6 | rand bij 10 | 10.5 | ongeldig | ongeldig | ongeldig |
| 7 | rand bij 1 | 1 | onvoldoende | onvoldoende | onvoldoende |
| 8 | rand bij 1 | 0.5 | ongeldig | ongeldig | **onvoldoende** |

**a.** (T1) Rij 5: versie B noemt een 10 ongeldig (in de code staat `cijfer >= 10` waar `cijfer > 10` moest staan).

**b.** (T1) Rij 8: versie C noemt 0,5 onvoldoende (de controle op "onder de 1" ontbreekt). Elke invoer onder de 1 vangt deze fout, dus ook 0.

**c.** (T2) 10,5 en 0,5 (of 11 en 0, als je die koos): ze liggen net buiten de geldige cijfers.

Veelgemaakte fouten:

- Twee waarden aan dezelfde kant van een grens (9 en 10): daarmee test je de grens maar half.
- Bij 10 "ongeldig" verwachten: de eis zegt bóven de 10. Een 10 is een geldig cijfer.
- De kolom gekregen invullen met wat je verwacht. Gekregen komt van de demo.

## Opdracht 2

**a.** (T1) Bij 20 euro (van 4 naar 0) en bij 0 euro (van ongeldig naar 4).

**b en c.** (T1) Voorbeeld van een goede tabel:

| | soort | invoer | verwacht | gekregen | klopt het? |
| --- | --- | --- | --- | --- | --- |
| 1 | gewoon | 50 | 0 | 0 | ja |
| 2 | gewoon | 8 | 4 | 4 | ja |
| 3 | rand | 20 | 0 | 4 | **nee** |
| 4 | rand | 19.99 | 4 | 4 | ja |
| 5 | rand | 0 | -1 | -1 | ja |
| 6 | rand | 0.01 | 4 | 4 | ja |
| 7 | ongeldig | -5 | -1 | -1 | ja |

Wie 19 en 1 kiest in plaats van 19.99 en 0.01, heeft het ook goed: het gaat om een waarde aan elke kant van de grens.

**d.** (T2) Rij 3: bij 20 euro.

**e.** (T2) Regel 4: `if bedrag > 20:` moet `if bedrag >= 20:` zijn. De eis zegt "20 euro of meer".

**f.** (I) "Hij werkt." Haar drie tests kloppen alle drie. Ze heeft twee gewone gevallen en één ongeldige invoer getest, en geen enkele rand.

## Opdracht 3

**a.** (T1) De eerste twee beweringen zijn waar: er gebeurt niets. De derde is niet waar (`verzendkosten(20)` geeft 4): het programma stopt op regel 10 met een `AssertionError`. `Alle tests geslaagd` komt niet op het scherm; ook de test met −5 wordt niet meer uitgevoerd.

```text
Traceback (most recent call last):
  File "verzendkosten.py", line 10, in <module>
    assert verzendkosten(20) == 0
           ^^^^^^^^^^^^^^^^^^^^^^
AssertionError
```

**b.** (T1) De voorspelling klopt als de leerling regel 10 en een `AssertionError` had. Na het herstel (`>=` op regel 4) print het programma `Alle tests geslaagd`.

**c.** (T2) Bijvoorbeeld:

```python
assert verzendkosten(19.99) == 4
assert verzendkosten(0) == -1
assert verzendkosten(0.01) == 4
```

Als alles klopt, zie je alleen `Alle tests geslaagd`.

**d.** (I) Een `assert` die klopt, laat niets zien. Niets betekent hier: alle beweringen waren waar. Zet onderaan een `print`, dan zie je dat het programma het eind heeft gehaald.

Veelgemaakte fouten: bij a denken dat alle vier de asserts worden uitgevoerd en je een lijstje krijgt; `assert verzendkosten(20) = 0` met één `=` (dat is een syntaxfout).

## Opdracht 4

**a en b.** (T2)

| | soort | invoer | verwacht | gekregen |
| --- | --- | --- | --- | --- |
| 1 | gewoon | `[6, 4, 8]` | 7.0 | 7.0 |
| 2 | rand: het laagste staat vooraan | `[4, 6, 8]` | 7.0 | 7.0 |
| 3 | rand: het laagste komt twee keer voor | `[4, 4, 9]` | 6.5 | 6.5 |
| 4 | rand: alle cijfers gelijk | `[7, 7, 7]` | 7.0 | 7.0 |
| 5 | rand: twee cijfers | `[6, 8]` | 8.0 | 8.0 |
| 6 | rand: één cijfer | `[7]` | dat zegt de eis niet | `ZeroDivisionError: division by zero` |

Bij rij 3 valt één 4 af: (4 + 9) / 2 = 6,5. Wie 9.0 verwacht, laat beide vieren vallen; de eis zegt "het laagste cijfer", en dat is er één.

**c.** (T2) Bij rij 6: een uitvoeringsfout. `len(cijfers) - 1` is 0.

**d.** (I) De eis zegt er niets over. Als het enige cijfer niet meetelt, blijft er niets over om een gemiddelde van te nemen. De test heeft een gat in de eis gevonden. Goede voorstellen: "bij één cijfer is dat cijfer het eindcijfer", of "de functie werkt alleen voor twee of meer cijfers en geeft anders -1". Daarna pas de functie aan de eis aan, met een `if` bovenaan.

**e.** (T2)

```python
assert eindcijfer([6, 4, 8]) == 7.0
assert eindcijfer([4, 4, 9]) == 6.5
assert eindcijfer([6, 8]) == 8.0
```

**f.** (I) De lege lijst `[]`. Dan stopt de functie al op regel 2 met `IndexError: list index out of range`: er is geen eerste cijfer. Ook goed: het laagste cijfer staat achteraan, bijvoorbeeld `[8, 6, 4]`. Verwacht en gekregen zijn dan allebei 7.0.

## Opdracht 5

**a en b.** (T2)

| | soort | invoer | verwacht | gekregen |
| --- | --- | --- | --- | --- |
| 1 | gewoon | `"15"` | 15 | 15 |
| 2 | rand | `"0"` | 0 | 0 |
| 3 | ongeldig | `"vijf"` | -1 | -1 |
| 4 | ongeldig | `""` | -1 | -1 |
| 5 | ongeldig | `"-3"` | -1 | -1 |
| 6 | ongeldig | `"12.5"` | -1 | -1 |
| 7 | ? | `" 15"` | -1 volgens de eis | -1 |

```python
assert lees_leeftijd("15") == 15
assert lees_leeftijd("0") == 0
assert lees_leeftijd("vijf") == -1
assert lees_leeftijd("") == -1
assert lees_leeftijd("-3") == -1
assert lees_leeftijd("12.5") == -1
```

Alle zes kloppen. Een minteken en een punt zijn geen cijfers, dus `isdigit()` geeft bij rij 5 en 6 `False`.

**c.** (I) Volgens de eis is `" 15"` geen heel getal: er staat een spatie in. De functie geeft `-1`, dus hij doet wat de eis zegt. Een gebruiker die per ongeluk een spatie typt, vindt dat vervelend. Een goed voorstel: de eis aanpassen ("spaties voor en achter tellen niet mee") en in de functie eerst `tekst = tekst.strip()` doen (D1.18). Het punt van de opdracht: een test laat zien wat de functie doet; of dat gewenst is, staat in de eis.

**d.** (T2)

```python
leeftijd = lees_leeftijd(input("Hoe oud ben je? "))
while leeftijd == -1:
    print("Typ alleen een heel getal, bijvoorbeeld 15.")
    leeftijd = lees_leeftijd(input("Hoe oud ben je? "))
print("Je bent", leeftijd, "jaar.")
```

Dit is wat D1.3 beloofde: een programma dat de invoer controleert en het opnieuw vraagt, in plaats van te stoppen met een `ValueError`.

## Opdracht 6

**a.** (I) De eerste bewering is waar. De tweede niet: het programma stopt met een `AssertionError` op regel 5.

**b.** (I) `0.15000000000000002`. De functie is goed; de test vergelijkt een kommagetal te precies.

**c.** (T2) `assert round(gemiddelde(0.1, 0.2), 2) == 0.15`. Daarmee slaagt de test.

**d.** (T2) Eigen werk. Let bij het nabespreken op: komt verwacht uit de eis, en zit er bij elke grens een paar?

## Controlevragen op de slides

| Slide | Vraag | Antwoord |
| --- | --- | --- |
| 2 | Geen melding, verkeerde uitkomst | C: denkfout |
| 3 | Is de functie goed? | dat weet je nog niet; versie A is fout bij 5,5 |
| 8 | Welke invoer is een randgeval? | B: 20 (het paar: 19,99 of 19) |
| 10 | Waar komt verwacht vandaan? | D: uit de eis |
| 12 | Wat gebeurt er? | A: `AssertionError` op regel 5, want `7 // 2` is 3 |
| 13 | Randgevallen bij de bovenste grens | 10 met voldoende, 10,5 (of 11) met ongeldig |

De functie bij slide 9 en 11 (de code staat niet op de slides). De fout zit op regel 6: `>` moet `>=` zijn.

```python
def tarief(leeftijd):
    if leeftijd < 0:
        return "ongeldig"
    elif leeftijd < 12:
        return "kind"
    elif leeftijd > 65:
        return "senior"
    else:
        return "volwassene"

assert tarief(8) == "kind"
assert tarief(12) == "volwassene"
assert tarief(65) == "senior"
print("Alle tests geslaagd")
```

De drie versies van `oordeel` in de demo:

| versie | fout | wordt gevangen door |
| --- | --- | --- |
| A | 5,5 is onvoldoende (`>` in plaats van `>=`) | 5.5 |
| B | 10 is ongeldig (`>= 10` in plaats van `> 10`) | 10 |
| C | onder de 1 is onvoldoende (de controle ontbreekt) | 0 of 0.5 |

## Exit-ticket

1. (T1, doel 1) Bijvoorbeeld: gewoon 150 (of 90); randgevallen 120 en 119. Veelgemaakte fouten: twee randgevallen aan dezelfde kant (120 en 121); 120 een gewoon geval noemen.
2. (T1, doel 2) 150 geeft `True`, 120 geeft `True` ("120 cm of langer"), 119 geeft `False`. Dat volgt uit de eis. Veelgemaakte fout: bij 120 `False` verwachten ("langer dan 120").
3. (T1, doel 3) `assert mag_erin(120) == True` of `assert mag_erin(119) == False`. Veelgemaakte fouten: een assert met één `=`; `assert mag_erin(120) == "True"` met aanhalingstekens (dat is tekst, geen `True`).
