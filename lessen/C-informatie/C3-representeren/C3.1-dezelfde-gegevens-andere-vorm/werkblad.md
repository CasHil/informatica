# Werkblad C3.1: Dezelfde gegevens op verschillende manieren opschrijven

Naam: ............................................  Klas: ..............

**Dit leer je.** Je schrijft dezelfde gegevens op verschillende manieren op en merkt wat dat uitmaakt.

## Opdracht 1: staat het erin?

Vier leerlingen: Sam (4B, 7,5), Noor (4A, 6,0), Daan (4B, 5,0) en Yara (4A, 8,5). Dit zijn dezelfde gegevens in vier vormen.

**Vorm 1: twee lijsten**

```python
namen = ["Sam", "Noor", "Daan", "Yara"]
cijfers = [7.5, 6.0, 5.0, 8.5]
```

**Vorm 2: een dictionary**

```python
cijfers = {"Sam": 7.5, "Noor": 6.0, "Daan": 5.0, "Yara": 8.5}
```

**Vorm 3: een lijst van dictionaries**

```python
leerlingen = [
    {"naam": "Sam", "klas": "4B", "cijfer": 7.5},
    {"naam": "Noor", "klas": "4A", "cijfer": 6.0},
    {"naam": "Daan", "klas": "4B", "cijfer": 5.0},
    {"naam": "Yara", "klas": "4A", "cijfer": 8.5},
]
```

**Vorm 4: een tekstbestand** (`leerlingen.txt`)

```
Sam;4B;7.5
Noor;4A;6.0
Daan;4B;5.0
Yara;4A;8.5
```

**a.** Staat het antwoord op de vraag in deze vorm? Schrijf ja of nee.

| vraag | vorm 1 | vorm 2 | vorm 3 | vorm 4 |
| --- | --- | --- | --- | --- |
| Welke klas heeft Daan? | | | | |
| Welk cijfer heeft Noor? | | | | |
| Wie zit in 4A? | | | | |

**b.** Schrijf op welke vormen de klas weglaten.

................................................................................

## Opdracht 2: drie boeken in twee vormen

| titel | schrijver | jaar |
| --- | --- | --- |
| Zomerwind | Noor Smit | 2011 |
| Nachtvuur | Daan Bos | 2019 |
| Maanbrug | Noor Smit | 2015 |

**a.** Schrijf de boeken als lijst van dictionaries. Gebruik de sleutels `"titel"`, `"schrijver"` en `"jaar"`.

................................................................................

................................................................................

................................................................................

**b.** Schrijf de boeken als dictionary met de titel als sleutel en het jaar als waarde.

................................................................................

**c.** Welke vraag kun je met de dictionary van b niet meer beantwoorden?

................................................................................

## Opdracht 3: wat staat er na de lus?

Gebruik de lijst `leerlingen` van vorm 3: elk element is een kaart. Schrijf op wat er na de lus in de variabele staat.

`append` zet iets achteraan in de lijst.

**a.**

```python
namen = []
for kaart in leerlingen:
    namen.append(kaart["naam"])
```

In `namen`: ........................................................

**b.**

```python
klassen = {}
for kaart in leerlingen:
    klassen[kaart["naam"]] = kaart["klas"]
```

In `klassen`: ........................................................

**c.**

```python
cijfers = []
for kaart in leerlingen:
    cijfers.append(kaart["cijfer"])
```

In `cijfers`: ........................................................

**d.** Kun je met de lijst van c zeggen wie een 6,0 heeft? Leg uit.

................................................................................

## Opdracht 4: de uitleningen van de bieb

Daan leent boek 207 op maandag en moet het vrijdag inleveren. Sam leent boek 15 op dinsdag en moet het donderdag inleveren.

**a.** Schrijf de uitlening van Daan als dictionary met de sleutels `"wie"`, `"boek"`, `"uitgeleend"` en `"inleveren"`.

................................................................................

**b.** Schrijf beide uitleningen als lijst van dictionaries.

................................................................................

................................................................................

**c.** Iemand bewaart alleen `{"Daan": "vrijdag", "Sam": "donderdag"}`. Welke twee gegevens zijn verloren?

................................................................................

**d.** Noem een vraag die je daardoor niet meer kunt beantwoorden.

................................................................................

## Opdracht 5: een tekstbestand inlezen (vwo)

Dit programma leest vorm 4 in en maakt er vorm 3 van:

```python
leerlingen = []
with open("leerlingen.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        deel = regel.strip().split(";")
        leerlingen.append({"naam": deel[0], "klas": deel[1], "cijfer": float(deel[2])})
```

> **Twee nieuwe functies.** `split(";")` knipt een tekst bij elke puntkomma in stukken en geeft een lijst met de stukken. `float()` maakt van een tekst een kommagetal.

**a.** Wat is `deel` bij de regel `Noor;4A;6.0`?

................................................................................

**b.** Wat staat er na de lus in `leerlingen[1]`?

................................................................................

**c.** Je laat `float()` weg. Noem een berekening met de cijfers die dan misgaat.

................................................................................

**d.** Gaat er bij het omzetten van vorm 4 naar vorm 3 iets verloren? En andersom?

................................................................................

## Opdracht 6: je eigen gegevens (extra)

Kies vijf series, liedjes of spellen met elk drie gegevens, bijvoorbeeld titel, jaar en cijfer.

**a.** Schrijf ze in alle vier de vormen.

**b.** Vul in welke gegevens elke vorm niet bewaart.

| vorm | niet bewaard |
| --- | --- |
| twee lijsten | |
| dictionary | |
| lijst van dictionaries | |
| tekstbestand | |

**c.** Kan vorm 1 met een derde lijst alles bewaren? Leg uit wat er misgaat als je uit maar één lijst iets weghaalt.

................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Zoek in de vorm het woord `klas`, of tekst zoals `4A`.
- **Opdracht 1, hint 2.** Begin met vorm 1. Zie je daar ergens `4B` bij Daan?
- **Opdracht 2, hint 1.** Kijk naar vorm 3 en vorm 2 van opdracht 1. Zo moeten jouw antwoorden eruitzien.
- **Opdracht 2, hint 2.** Het eerste boek in a begint zo: `{"titel": "Zomerwind",`.
- **Opdracht 3, hint 1.** Welke sleutel pakt de lus uit elke kaart?
- **Opdracht 3, hint 2.** Speel de lus voor de eerste kaart, die van Sam. Wat komt erbij?
- **Opdracht 4, hint 1.** Een uitlening is één kaart. Welke sleutel krijgt welke waarde?
- **Opdracht 4, hint 2.** Bij c: vergelijk met de vier sleutels van a. Welke zie je niet terug?
- **Opdracht 5, hint 1.** Bij a: waar staan de puntkomma's? Daar knipt `split(";")`.
- **Opdracht 5, hint 2.** Bij b: `leerlingen[1]` is de tweede kaart. Welke regel van het bestand is dat?
- **Opdracht 6, hint 1.** Bij c: in twee lijsten hoort de eerste naam bij het eerste cijfer. Wat als er één cijfer wegvalt?
