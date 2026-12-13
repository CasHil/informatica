# Antwoorden D1.17: Een lijst van dictionaries

Alle code is uitgevoerd met Python 3.11 of nieuwer.

De lijst bij opdracht 2 en 6:

```python
leerlingen = [
    {"naam": "Sam", "klas": "4A", "cijfer": 6.5},
    {"naam": "Noor", "klas": "4B", "cijfer": 8.0},
    {"naam": "Daan", "klas": "4A", "cijfer": 5.5},
    {"naam": "Yara", "klas": "4B", "cijfer": 7.0}
]
```

## Opdracht 1

**a.** (T1) 5.5. Je pakt eerst de derde kaart (die van Daan) en leest daarop het cijfer.

**b.** (T1) Noor en Yara. Je gaat alle kaarten langs, kijkt bij elke kaart naar de klas en schrijft de naam op als daar 4B staat.

**c.** (T1) 6.75. Je telt de vier cijfers op (6.5 + 8.0 + 5.5 + 7.0 = 27) en deelt door het aantal kaarten (4).

**d.** (T2) Eén kaart past in een dictionary: elk gegeven heeft een naam (naam, klas, cijfer). De stapel past in een lijst: veel dezelfde dingen op volgorde. Ook het bespreken waard: drie losse lijsten. Dat is het probleem van D1.16: de lijsten kunnen uit elkaar gaan lopen.

## Opdracht 2

**a.** (T1)

| expressie | welke kaart? | welke sleutel? | waarde |
| --- | --- | --- | --- |
| `leerlingen[0]["naam"]` | index 0, de kaart van Sam | naam | `"Sam"` |
| `leerlingen[3]["cijfer"]` | index 3, de kaart van Yara | cijfer | `7.0` |
| `leerlingen[2]` | index 2, de kaart van Daan | geen | de hele kaart: `{"naam": "Daan", "klas": "4A", "cijfer": 5.5}` |

Veelgemaakte fout: bij de derde regel "Daan" of 5.5 invullen. Zonder tweede paar haken krijg je de hele dictionary.

**b.** (T1)

```text
Noor 4B
Yara 4B
```

Sam (6.5) en Daan (5.5) vallen af. `>=` betekent groter dan of gelijk aan: Yara met precies 7.0 doet mee.

**c.** (T1) `6.75`. Het totaal groeit per ronde: 6.5, 14.5, 20.0, 27.0. Daarna 27.0 gedeeld door `len(leerlingen)`, en dat is 4.

Veelgemaakte fouten:

- `27.0`: de deling op de laatste regel vergeten.
- `9.0`: gedeeld door 3. `len(leerlingen)` telt de kaarten in de lijst, niet de sleutels op een kaart.
- Vier getallen onder elkaar: de leerling denkt dat de `print` in de lus staat, maar die regel springt niet in.

## Opdracht 3

**a.** (T1)

| expressie | waarde |
| --- | --- |
| `nummers[1]["titel"]` | `"Nachtbus"` |
| `nummers[3]["seconden"]` | `150` |
| `len(nummers)` | `4` |
| `nummers[0]["artiest"]` | `"De Lantaarns"` |

**b.** (T1)

| gevraagd | expressie |
| --- | --- |
| de artiest van het derde nummer | `nummers[2]["artiest"]` (het derde nummer heeft index 2) |
| het aantal seconden van het eerste nummer | `nummers[0]["seconden"]` |

**c.** (T1)

```text
Nachtbus
Stil water
```

240 en 200 zijn groter dan 190; 180 en 150 niet.

**d.** (T2) `nummers` is de lijst, en een lijst heeft indexen, geen sleutels. De klasgenoot vergeet eerst een kaart te pakken. Goed is:

```python
print(nummers[0]["titel"])
```

## Opdracht 4

De lijst, om klaar te zetten als `nummers.py`:

```python
nummers = [
    {"titel": "Zomerregen", "artiest": "De Lantaarns", "seconden": 180},
    {"titel": "Nachtbus", "artiest": "Mila", "seconden": 240},
    {"titel": "Stil water", "artiest": "De Lantaarns", "seconden": 200},
    {"titel": "Op de fiets", "artiest": "Jort", "seconden": 150}
]
```

**a.** (T1) Eerst print de lus alleen de vier titels (`Zomerregen`, `Nachtbus`, `Stil water`, `Op de fiets`). Na het aanpassen:

```python
for nummer in nummers:
    print(nummer["titel"], "van", nummer["artiest"])
```

Uitvoer:

```text
Zomerregen van De Lantaarns
Nachtbus van Mila
Stil water van De Lantaarns
Op de fiets van Jort
```

**b.** (T1)

```python
for nummer in nummers:
    if nummer["artiest"] == "De Lantaarns":
        print(nummer["titel"])
```

Uitvoer: `Zomerregen` en `Stil water`.

**c.** (T2) Eén mogelijke oplossing, onder de lijst:

```python
titel = input("Titel: ")
artiest = input("Artiest: ")
seconden = int(input("Seconden: "))
nieuw = {"titel": titel, "artiest": artiest, "seconden": seconden}
nummers.append(nieuw)

print("Aantal nummers:", len(nummers))
for nummer in nummers:
    print(nummer["titel"], "van", nummer["artiest"])
```

Het aantal nummers is 5.

Punten om op te letten:

- De sleutels van de nieuwe kaart zijn precies zo gespeld als in de lijst. Bij `"Titel"` met een hoofdletter geeft de lus een `KeyError: 'titel'` zodra hij bij de nieuwe kaart komt.
- In de dictionary staan de variabelen zonder aanhalingstekens (`"titel": titel`): links de sleutel, rechts het vakje met de invoer.
- Zonder `int()` is het aantal seconden tekst. Dat merk je pas bij 4d: optellen geeft dan een `TypeError`.

**d.** (T2)

```python
totaal = 0
for nummer in nummers:
    totaal = totaal + nummer["seconden"]
print(totaal, "seconden")
print(totaal // 60, "minuten en", totaal % 60, "seconden")
```

Met de vier nummers van opdracht 2: `770 seconden` en `12 minuten en 50 seconden`. Wie bij c een nummer heeft toegevoegd, krijgt een hoger totaal.

**e.** (T2)

```python
langste = nummers[0]
for nummer in nummers:
    if nummer["seconden"] > langste["seconden"]:
        langste = nummer
print(langste["titel"])
```

Uitvoer: `Nachtbus`.

Dit is het recept van D1.14: begin met het eerste element en onthoud het grootste tot nu toe. Het onthoudvakje bevat hier een hele kaart, zodat je aan het eind elke eigenschap van het langste nummer kunt printen. Ook goed: twee vakjes bijhouden, het aantal seconden en de titel. Wie met `langste = 0` begint, krijgt hier ook het goede antwoord, omdat een nummer nooit korter dan 0 seconden is.

**f.** (T1) `nummers[2]["seconden"] = 210`. De regel moet vóór de lus van d staan. Het totaal wordt 780 seconden: 13 minuten en 0 seconden. Het langste nummer blijft Nachtbus (240).

## Opdracht 5

**a.** (T2)

1. De hele lijst: `[6.5, 7.0, 7.5]`
2. `6.5`: eerst de sleutel `cijfers` (dat geeft de lijst), dan index 0 van die lijst.
3. `3`

**b.** (T2)

```python
def gemiddelde(cijfers):
    totaal = 0
    for cijfer in cijfers:
        totaal = totaal + cijfer
    return totaal / len(cijfers)

klas = [
    {"naam": "Sam", "cijfers": [6.5, 7.0, 7.5]},
    {"naam": "Noor", "cijfers": [8.0, 9.0]},
    {"naam": "Daan", "cijfers": [5.5, 6.0, 6.5, 7.0]}
]

for leerling in klas:
    print(leerling["naam"], gemiddelde(leerling["cijfers"]))
```

Uitvoer:

```text
Sam 7.0
Noor 8.5
Daan 6.25
```

De functie weet niets van leerlingen of dictionaries: hij krijgt een lijst met getallen via zijn parameter en geeft één getal terug (D1.12). Daardoor werkt hij voor elke lijst met cijfers. Het is dezelfde functie als in opdracht 5a van D1.14.

**c.** (I) Eén mogelijke oplossing:

```python
beste = klas[0]
for leerling in klas:
    if gemiddelde(leerling["cijfers"]) > gemiddelde(beste["cijfers"]):
        beste = leerling
print(beste["naam"])
```

Uitvoer: `Noor`. Het recept van D1.14: begin met de eerste kaart en onthoud de beste tot nu toe. Ook goed: het hoogste gemiddelde en de naam in twee vakjes bijhouden.

**d.** (T2) `klas[2]["cijfers"].append(8.0)`. Van links naar rechts: `klas` is de lijst, `[2]` de kaart van Daan, `["cijfers"]` de lijst met zijn cijfers, en `.append(8.0)` zet er een cijfer achter.

**e.** (T1) 6.6 (33.0 gedeeld door 5).

## Opdracht 6

**a.** (T2) `7.0`. De lijst is veranderd: elke leerling heeft een half punt erbij (7.0, 8.5, 6.0 en 7.5).

**b.** (T2) `[1, 2, 3]`. De lijst is niet veranderd.

**c.** (I) Bij a staat links van de `=` een sleutel op de kaart: `leerling["cijfer"]`. De lusvariabele `leerling` is op dat moment een naamkaartje aan de kaart zelf, dezelfde die in de lijst zit. Je verandert dus iets óp de kaart, en die kaart zit in de lijst. Dit is `q[0] = 99` uit opdracht 5 van D1.13: via een tweede naamkaartje verander je de inhoud.

Bij b staat links van de `=` de lusvariabele zelf. `getal = getal + 10` hangt het naamkaartje `getal` aan een nieuwe waarde. Aan de lijst wordt niets veranderd; in de volgende ronde krijgt `getal` gewoon het volgende element. Dat liet slide 13 van D1.14 zien.

**d.** (I) "... de kaart zelf. `leerling` is in die ronde een tweede naamkaartje aan dezelfde dictionary die in de lijst zit."

Voor de docent: vwo heeft dit eerder gezien bij lijsten (D1.13, opdracht 5: twee namen, één lijst; D1.14, opdracht 5c: een functie die een lijst verandert). Nieuw is dat het ook voor de lusvariabele en voor een dictionary geldt. D1.14 noemt de lusvariabele "een los vakje met een kopie van de waarde". Bij getallen en tekst merk je het verschil met een naamkaartje nooit, omdat je die niet van binnen kunt veranderen. Een dictionary en een lijst wel. Havo heeft opdracht 5 van D1.13 niet gemaakt; daarom is deze opdracht alleen voor vwo.

## Opdracht 7

(I)

```python
def zoek(leerlingen, naam):
    for leerling in leerlingen:
        if leerling["naam"] == naam:
            return leerling
    return None

naam = input("Welke leerling? ")
kaart = zoek(leerlingen, naam)
if kaart == None:
    print("Die leerling ken ik niet")
else:
    print(kaart["cijfer"])
```

Met `Daan`: `5.5`. Met `Finn`: `Die leerling ken ik niet`.

De `return` in de lus stopt de functie meteen bij de eerste kaart die klopt. De regel `return None` wordt alleen bereikt als de lus alle kaarten heeft gehad zonder iets te vinden. Dit is lineair zoeken (B1.2).

Voordeel: bij elke leerling passen meer gegevens (ook de klas), en je kunt op elk gegeven zoeken en selecteren, bijvoorbeeld iedereen uit 4B. Nadeel: zoeken op naam kost een lus over alle kaarten, terwijl een dictionary met de naam als sleutel dat in één stap doet.

## Exit-ticket

1. (T1) Doel 1. `kat`. De kaart op index 1 is die van Mik; bij de sleutel `soort` staat kat. Veelgemaakte fouten: `hond` (geteld vanaf 1) en `4` of `9` (de verkeerde sleutel).
2. (T1) Doel 2. Eén mogelijke oplossing:

   ```python
   for dier in dieren:
       print(dier["naam"])
   ```

   Fout die veel zegt: `print(dieren["naam"])` in de lus. De lijst heeft geen sleutels; de lusvariabele `dier` is de kaart.
3. (T1) Doel 3. `dieren[0]["leeftijd"] = 5`. Het eerste dier staat op index 0. Veelgemaakte fouten: `dieren[1]["leeftijd"] = 5` (geteld vanaf 1) en `dieren["leeftijd"] = 5` (de kaart overgeslagen).
4. Eigen antwoord. Wie vraag 2 fout heeft, help ik bij het zelfstandig werken van D1.18 als eerste op weg.
