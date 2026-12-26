# Werkblad D1.17: Een lijst van dictionaries

Naam: ............................................  Klas: ..............

**Dit leer je.** Je bewaart van veel leerlingen meerdere gegevens tegelijk en haalt eruit wat je zoekt.

Van vier leerlingen is een kaart gemaakt.

| | kaart 1 | kaart 2 | kaart 3 | kaart 4 |
| --- | --- | --- | --- | --- |
| **naam** | Sam | Noor | Daan | Yara |
| **klas** | 4A | 4B | 4A | 4B |
| **cijfer** | 6.5 | 8.0 | 5.5 | 7.0 |

## Opdracht 1: zoeken in de kaarten

Gebruik de kaarten hierboven. Let op hoe je zoekt: wat doe je eerst, wat daarna?

**a.** Welk cijfer staat er op de derde kaart?

..............................................................................

**b.** Wie zitten er in 4B?

..............................................................................

**c.** Wat is het gemiddelde cijfer van de vier leerlingen?

..............................................................................

**d.** Je wilt de kaarten in Python bewaren. Welke structuur past bij één kaart? En welke bij de hele stapel?

..............................................................................

<div style="page-break-before: always"></div>

## Opdracht 2: lezen, lopen en rekenen

Gebruik de lijst `leerlingen` hieronder, met de vier kaarten van het begin (Daan heeft 5.5).

> **Zo zet je de kaarten in Python.** De stapel is een lijst, en elke kaart is een dictionary. Je zoekt eerst de kaart en dan de sleutel: `leerlingen[1]` is de hele kaart van Noor, en `leerlingen[1]["cijfer"]` is 8.0.

```python
leerlingen = [
    {"naam": "Sam", "klas": "4A", "cijfer": 6.5},
    {"naam": "Noor", "klas": "4B", "cijfer": 8.0},
    {"naam": "Daan", "klas": "4A", "cijfer": 5.5},
    {"naam": "Yara", "klas": "4B", "cijfer": 7.0}
]

for leerling in leerlingen:            # leerling is elke ronde één hele kaart
    print(leerling["naam"])            # op die kaart zoek je met een sleutel

leerlingen[2]["cijfer"] = 6.0          # iets veranderen op één kaart

nieuw = {"naam": "Tess", "klas": "4A", "cijfer": 7.5}
leerlingen.append(nieuw)               # een kaart toevoegen aan de lijst
```

**a.** Vul de tabel in.

| expressie | welke kaart? | welke sleutel? | waarde |
| --- | --- | --- | --- |
| `leerlingen[0]["naam"]` | | | |
| `leerlingen[3]["cijfer"]` | | | |
| `leerlingen[2]` | | geen | |

**b.** Wat zet deze lus op het scherm?

```python
for leerling in leerlingen:
    if leerling["cijfer"] >= 7:
        print(leerling["naam"], leerling["klas"])
```

Uitvoer: ..............................

**c.** Wat zet dit programma op het scherm?

```python
totaal = 0
for leerling in leerlingen:
    totaal = totaal + leerling["cijfer"]
print(totaal / len(leerlingen))
```

Uitvoer: ..............

## Opdracht 3: een afspeellijst lezen (havo)

Doe dit op papier.

```python
nummers = [
    {"titel": "Zomerregen", "artiest": "De Lantaarns", "seconden": 180},
    {"titel": "Nachtbus", "artiest": "Mila", "seconden": 240},
    {"titel": "Stil water", "artiest": "De Lantaarns", "seconden": 200},
    {"titel": "Op de fiets", "artiest": "Jort", "seconden": 150}
]
```

**a.** Vul de tabel in.

| expressie | waarde |
| --- | --- |
| `nummers[1]["titel"]` | |
| `nummers[3]["seconden"]` | |
| `len(nummers)` | |
| `nummers[0]["artiest"]` | |

**b.** Schrijf de expressie op.

| gevraagd | expressie |
| --- | --- |
| de artiest van het derde nummer | |
| het aantal seconden van het eerste nummer | |

**c.** Wat zet deze lus op het scherm?

```python
for nummer in nummers:
    if nummer["seconden"] > 190:
        print(nummer["titel"])
```

Uitvoer: ..............................

**d.** Een klasgenoot wil de titel van het eerste nummer printen en schrijft `print(nummers["titel"])`. Python geeft deze foutmelding:

```text
TypeError: list indices must be integers or slices, not str
```

Dat betekent: tussen de haken van een lijst hoort een heel getal, geen tekst. Schrijf de regel goed op.

..............................................................................

## Opdracht 4: de afspeellijst in Python

Doe dit op de computer. Begin met de lijst `nummers` van opdracht 3.

**a.** Zet deze lus onder de lijst `nummers`. Voorspel wat hij print, voer het programma uit en vergelijk.

```python
for nummer in nummers:
    print(nummer["titel"])
```

Pas de lus nu aan, zodat hij van elk nummer de titel én de artiest print, bijvoorbeeld `Zomerregen van De Lantaarns`.

**b.** Schrijf een tweede lus die alleen de titels print van de nummers van De Lantaarns.

**c.** Laat de gebruiker een nummer toevoegen. Vraag met `input` om de titel, de artiest en het aantal seconden, maak er een dictionary van en zet die met `append` in de lijst. Het aantal seconden moet een getal zijn. Print daarna het aantal nummers.

**d.** Reken met een lus uit hoe lang de hele afspeellijst duurt. Print het in seconden, en ook in minuten en seconden (gebruik `//` en `%`).

**e.** Print de titel van het langste nummer. Begin met `langste = nummers[0]` en onthoud in `langste` steeds de hele kaart van het langste nummer tot nu toe.

**f.** "Stil water" blijkt 210 seconden te duren. Schrijf de regel die dat verandert. Zet hem boven je lus van d en voer opnieuw uit. Wat staat er nu op het scherm?

## Opdracht 5: een lijst in een dictionary (vwo)

Een waarde in een dictionary kan ook een lijst zijn.

```python
leerling = {"naam": "Sam", "cijfers": [6.5, 7.0, 7.5]}
```

**a.** Vul de tabel in. Lees van links naar rechts.

| expressie | waarde |
| --- | --- |
| `leerling["cijfers"]` | |
| `leerling["cijfers"][0]` | |
| `len(leerling["cijfers"])` | |

**b.** Schrijf op de computer een functie `gemiddelde(cijfers)` die het gemiddelde van een lijst cijfers teruggeeft. Print daarmee van elke leerling de naam en het gemiddelde:

```python
klas = [
    {"naam": "Sam", "cijfers": [6.5, 7.0, 7.5]},
    {"naam": "Noor", "cijfers": [8.0, 9.0]},
    {"naam": "Daan", "cijfers": [5.5, 6.0, 6.5, 7.0]}
]
```

**c.** Print de naam van de leerling met het hoogste gemiddelde.

**d.** Daan haalt een 8.0. Schrijf één regel die dat cijfer aan zijn lijst toevoegt.

**e.** Wat is het nieuwe gemiddelde van Daan?

## Opdracht 6: is de lusvariabele een kopie? (vwo)

Gebruik de lijst `leerlingen` met de vier kaarten van het begin.

**a.** Iedereen krijgt een half punt erbij. Wat print dit programma? Schrijf eerst je voorspelling op en voer het daarna uit.

```python
for leerling in leerlingen:
    leerling["cijfer"] = leerling["cijfer"] + 0.5
print(leerlingen[0]["cijfer"])
```

**b.** Wat print dit programma? Schrijf eerst je voorspelling op en voer het daarna uit.

```python
getallen = [1, 2, 3]
for getal in getallen:
    getal = getal + 10
print(getallen)
```

**c.** Bij a verandert de lijst, bij b niet. Leg uit waarom. Kijk naar wat er links van de `=` staat.

**d.** Maak de zin af: "De lusvariabele `leerling` is geen kopie van de kaart, maar …"

## Opdracht 7: een leerling zoeken (extra)

Schrijf een functie `zoek(leerlingen, naam)` die de kaart teruggeeft van de leerling met die naam. Staat de naam er niet in, dan geeft de functie `None` terug.

Gebruik de functie in een programma dat om een naam vraagt en het cijfer van die leerling print, of `Die leerling ken ik niet`.

In D1.16 vond je een cijfer in één stap met `cijfers["Daan"]`. Hier heb je een lus nodig. Wat is het voordeel van een lijst van dictionaries, en wat het nadeel?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Zoek eerst de goede kaart. Kijk daarna pas naar de regel die je nodig hebt.
- **Opdracht 1, hint 2.** Bij c: tel de vier cijfers op. Door hoeveel kaarten deel je?
- **Opdracht 2, hint 1.** Stel bij elke expressie twee vragen: welke kaart, en welke sleutel?
- **Opdracht 2, hint 2.** De eerste kaart heeft index 0.
- **Opdracht 2, hint 3.** Bij b en c: ga de kaarten één voor één langs en schrijf per ronde op wat er gebeurt.
- **Opdracht 3, hint 1.** De nummering begint bij 0. Welk nummer is dan `nummers[1]`?
- **Opdracht 3, hint 2.** Bij d: een lijst wil eerst een index, pas daarna een sleutel.
- **Opdracht 4, hint 1.** Bij a en b: wat is `nummer` in elke ronde?
- **Opdracht 4, hint 2.** Bij c: maak eerst een dictionary met dezelfde drie sleutels. Gebruik `int()` voor de seconden.
- **Opdracht 4, hint 3.** Bij d: zet vóór de lus `totaal = 0`. Bij e: vergelijk `nummer["seconden"]` met `langste["seconden"]`.
- **Opdracht 5, hint 1.** Lees van links naar rechts. Wat krijg je na de eerste haken: een getal, een tekst of een lijst?
- **Opdracht 5, hint 2.** Bij b: de functie krijgt alleen de lijst `leerling["cijfers"]`.
- **Opdracht 5, hint 3.** Bij d: zoek eerst de kaart van Daan, dan zijn lijst. Gebruik daarna `append`.
- **Opdracht 6, hint 1.** Bij a en b: schrijf je eerste idee op, ook als je twijfelt. Daarna zie je of het klopt.
- **Opdracht 6, hint 2.** Bij c: teken de lusvariabele als een naamkaartje met een lijntje, zoals in D1.13. Waar wijst het lijntje naartoe na de regel met de `=`?
- **Opdracht 7, hint 1.** Welke lus kijkt op elke kaart naar de naam?
- **Opdracht 7, hint 2.** Begin met `for leerling in leerlingen:` en vergelijk `leerling["naam"]` met `naam`.
- **Opdracht 7, hint 3.** `return None` staat na de lus, niet erin.
