# Werkblad C3.1: Dezelfde gegevens, andere vorm

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Dit heb je nodig

Een **representatie** is de vorm waarin je gegevens vastlegt. Dezelfde gegevens kunnen in meer dan één vorm. Elke vorm bewaart iets anders.

Vier leerlingen: Sam (4B, 7,5), Noor (4A, 6,0), Daan (4B, 5,0) en Yara (4A, 8,5).

**1. Twee lijsten**

```python
namen = ["Sam", "Noor", "Daan", "Yara"]
cijfers = [7.5, 6.0, 5.0, 8.5]
```

**2. Een dictionary**

```python
cijfers = {"Sam": 7.5, "Noor": 6.0, "Daan": 5.0, "Yara": 8.5}
```

**3. Een lijst van dictionaries**

```python
leerlingen = [
    {"naam": "Sam", "klas": "4B", "cijfer": 7.5},
    {"naam": "Noor", "klas": "4A", "cijfer": 6.0},
    {"naam": "Daan", "klas": "4B", "cijfer": 5.0},
    {"naam": "Yara", "klas": "4A", "cijfer": 8.5},
]
```

**4. Een tekstbestand** (`leerlingen.txt`)

```
Sam;4B;7.5
Noor;4A;6.0
Daan;4B;5.0
Yara;4A;8.5
```

Een kaart omzetten met een lus, zoals in de les:

```python
cijfers = {}
for kaart in leerlingen:
    naam = kaart["naam"]
    cijfers[naam] = kaart["cijfer"]
```

## Opdracht 1: staat het erin?

(uitleggen) Schrijf ja of nee: staat het antwoord in deze vorm?

| vraag | 1 twee lijsten | 2 dictionary | 3 lijst van dictionaries | 4 tekstbestand |
| --- | --- | --- | --- | --- |
| a. Welke klas heeft Daan? | | | | |
| b. Welk cijfer heeft Noor? | | | | |
| c. Wie zit in 4A? | | | | |

Welke twee vormen laten de klas weg?

## Opdracht 2: samen, drie boeken

| titel | schrijver | jaar |
| --- | --- | --- |
| Zomerwind | Noor Smit | 2011 |
| Nachtvuur | Daan Bos | 2019 |
| Maanbrug | Noor Smit | 2015 |

**a.** (schrijven) Schrijf de boeken als lijst van dictionaries. Gebruik de sleutels `"titel"`, `"schrijver"` en `"jaar"`.

**b.** (schrijven) Schrijf de boeken als dictionary met de titel als sleutel en het jaar als waarde.

**c.** (uitleggen) Welke vraag kun je met de dictionary van b niet meer beantwoorden?

## Opdracht 3: wat staat er na de lus? (havo en vwo)

Gebruik de lijst `leerlingen` van vorm 3 hierboven. Schrijf op wat er na elke lus in de variabele staat (traceren).

**a.**

```python
namen = []
for kaart in leerlingen:
    namen.append(kaart["naam"])
```

**b.**

```python
klassen = {}
for kaart in leerlingen:
    klassen[kaart["naam"]] = kaart["klas"]
```

**c.**

```python
cijfers = []
for kaart in leerlingen:
    cijfers.append(kaart["cijfer"])
```

**d.** (uitleggen) Kun je met de lijst uit c zeggen wie een 6,0 heeft? Leg uit.

## Opdracht 4: de uitlening van de bieb (havo; vwo huiswerk)

In C2.1 kwam een uitlening voor: Daan leent boek 207 op maandag en moet het vrijdag inleveren. Sam leent boek 15 op dinsdag en moet het donderdag inleveren.

**a.** (schrijven) Schrijf de uitlening van Daan als kaart (dictionary) met de sleutels `"wie"`, `"boek"`, `"uitgeleend"` en `"inleveren"`.

**b.** (schrijven) Schrijf beide uitleningen als lijst van dictionaries.

**c.** (uitleggen) Iemand bewaart alleen `{"Daan": "vrijdag", "Sam": "donderdag"}`. Welke twee gegevens zijn verloren? Welke vraag kun je daardoor niet meer beantwoorden?

## Opdracht 5: een tekstbestand inlezen (vwo)

In `leerlingen.txt` staat vorm 4. Dit programma maakt er vorm 3 van:

```python
leerlingen = []
with open("leerlingen.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        deel = regel.strip().split(";")
        leerlingen.append({"naam": deel[0], "klas": deel[1], "cijfer": float(deel[2])})
```

`split(";")` knipt een tekst bij elke puntkomma in stukken en geeft een lijst met de stukken terug. `float()` maakt van een tekst een kommagetal.

**a.** (traceren) Wat is `deel` bij de regel `Noor;4A;6.0`? Wat staat er in `leerlingen[1]` na de lus?

**b.** (uitleggen) In het bestand staat "6.0" als tekst. Wat gebeurt er als je `float()` weglaat? Noem een berekening die dan misgaat.

**c.** (uitleggen) Gaat er bij het omzetten van vorm 4 naar vorm 3 iets verloren? En andersom?

**d.** (uitleggen) Waarom noemen we een tekstbestand een representatie waarin alles tekst is?

## Opdracht 6: je eigen gegevens (extra)

(schrijven) Kies vijf series, liedjes of spelletjes met drie gegevens (bijvoorbeeld titel, jaar, cijfer). Schrijf ze in alle vier de vormen. Maak een tabel: welke vorm bewaart welk gegeven niet?
