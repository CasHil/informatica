# Werkblad D1.17: Een lijst van dictionaries

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## De kaarten

Van vier leerlingen is een kaart gemaakt.

| | kaart 1 | kaart 2 | kaart 3 | kaart 4 |
| --- | --- | --- | --- | --- |
| **naam** | Sam | Noor | Daan | Yara |
| **klas** | 4A | 4B | 4A | 4B |
| **cijfer** | 6.5 | 8.0 | 5.5 | 7.0 |

## Opdracht Ontdekken (in tweetallen)

Beantwoord a, b en c met de kaarten. Let op hoe je zoekt: wat doe je eerst, wat daarna?

**a.** Welk cijfer staat er op de derde kaart?

**b.** Wie zitten er in 4B?

**c.** Wat is het gemiddelde cijfer van de vier leerlingen?

**d.** (uitleggen) Je wilt deze kaarten in een Python-programma bewaren. Welke structuur die je kent, past bij één kaart? En welke bij de hele stapel?

## Dit heb je nodig

Lees dit pas na de bespreking van de opdracht hierboven.

```python
leerlingen = [
    {"naam": "Sam", "klas": "4A", "cijfer": 6.5},
    {"naam": "Noor", "klas": "4B", "cijfer": 8.0},
    {"naam": "Daan", "klas": "4A", "cijfer": 5.5},
    {"naam": "Yara", "klas": "4B", "cijfer": 7.0}
]
```

- De stapel is een **lijst**. Elke kaart is een **dictionary**. Tussen de kaarten staan komma's.
- Opzoeken: **eerst de kaart, dan de sleutel**. `leerlingen[1]` is de hele kaart van Noor. `leerlingen[1]["cijfer"]` is 8.0.
- In een lus is de lusvariabele elke ronde **één hele kaart**:

```python
for leerling in leerlingen:        # leerling is één kaart
    print(leerling["naam"])        # op die kaart zoek je met een sleutel
```

- Veranderen doe je op één kaart: `leerlingen[2]["cijfer"] = 6.0`
- Een kaart toevoegen doe je aan de lijst:

```python
nieuw = {"naam": "Tess", "klas": "4A", "cijfer": 7.5}
leerlingen.append(nieuw)
```

## Opdracht 1: samen lezen, lopen, rekenen

Gebruik de lijst `leerlingen` uit "Dit heb je nodig".

**a.** (traceren) Wat leveren deze expressies op? De eerste doen we samen.

| expressie | welke kaart? | welke sleutel? | waarde |
| --- | --- | --- | --- |
| `leerlingen[0]["naam"]` | | | |
| `leerlingen[3]["cijfer"]` | | | |
| `leerlingen[2]` | | geen | |

**b.** (traceren) Wat zet deze lus op het scherm? In tweetallen.

```python
for leerling in leerlingen:
    if leerling["cijfer"] >= 7:
        print(leerling["naam"], leerling["klas"])
```

**c.** (traceren) Wat zet dit programma op het scherm? Alleen.

```python
totaal = 0
for leerling in leerlingen:
    totaal = totaal + leerling["cijfer"]
print(totaal / len(leerlingen))
```

## Opdracht 2: een afspeellijst lezen (havo)

Op papier.

```python
nummers = [
    {"titel": "Zomerregen", "artiest": "De Lantaarns", "seconden": 180},
    {"titel": "Nachtbus", "artiest": "Mila", "seconden": 240},
    {"titel": "Stil water", "artiest": "De Lantaarns", "seconden": 200},
    {"titel": "Op de fiets", "artiest": "Jort", "seconden": 150}
]
```

**a.** (traceren) Wat leveren deze expressies op?

1. `nummers[1]["titel"]`
2. `nummers[3]["seconden"]`
3. `len(nummers)`
4. `nummers[0]["artiest"]`

**b.** (schrijven) Schrijf de expressie op.

1. De artiest van het derde nummer.
2. Het aantal seconden van het eerste nummer.

**c.** (traceren) Wat zet deze lus op het scherm?

```python
for nummer in nummers:
    if nummer["seconden"] > 190:
        print(nummer["titel"])
```

**d.** (uitleggen) Een klasgenoot wil de titel van het eerste nummer printen en schrijft `print(nummers["titel"])`. Python geeft een foutmelding die eindigt met:

```text
TypeError: list indices must be integers or slices, not str
```

In gewoon Nederlands: tussen de haken van een lijst hoort een heel getal, geen tekst. Leg uit wat de klasgenoot vergeet, en schrijf de regel goed op.

## Opdracht 3: de afspeellijst in Python (havo en vwo)

Op de computer. Begin met de lijst `nummers` van opdracht 2. Je docent zegt of je die moet overtypen of kunt openen.

**a.** (schrijven) Schrijf een lus die van elk nummer de titel en de artiest print, bijvoorbeeld `Zomerregen van De Lantaarns`.

**b.** (schrijven) Schrijf een tweede lus die alleen de titels print van de nummers van De Lantaarns.

**c.** (schrijven, havo: huiswerk) Laat de gebruiker een nummer toevoegen. Vraag met `input` om de titel, de artiest en het aantal seconden. Maak er een dictionary van en zet die met `append` in de lijst. Print daarna het aantal nummers en draai je lus van a nog een keer. Let op: het aantal seconden moet een getal zijn, geen tekst.

## Opdracht 4: rekenen met de afspeellijst (havo en vwo, huiswerk)

Ga verder met het programma van opdracht 3.

**a.** (schrijven) Reken met een lus uit hoe lang de hele afspeellijst duurt, in seconden. Print daarna ook de minuten en de seconden die overblijven. Geheugensteun uit D1.4: `//` en `%`.

**b.** (schrijven) Print de titel van het langste nummer. Tip: gebruik het recept van D1.14 voor het grootste. Begin met de eerste kaart (`langste = nummers[0]`) en onthoud in `langste` steeds de hele kaart van het langste nummer tot nu toe.

**c.** (schrijven) "Stil water" blijkt 210 seconden te duren. Schrijf de regel die dat verandert. Welke uitkomsten van a veranderen daardoor?

## Opdracht 5: een lijst in een dictionary (vwo)

Structuren kunnen ook andersom in elkaar zitten: een dictionary waarin een waarde een lijst is.

```python
leerling = {"naam": "Sam", "cijfers": [6.5, 7.0, 7.5]}
```

**a.** (traceren) Op papier. Lees weer van links naar rechts. Wat leveren deze expressies op?

1. `leerling["cijfers"]`
2. `leerling["cijfers"][0]`
3. `len(leerling["cijfers"])`

**b.** (schrijven) Op de computer. Schrijf een functie `gemiddelde(cijfers)` die een lijst met cijfers krijgt en het gemiddelde teruggeeft met `return`. Gebruik de functie om van elke leerling de naam en het gemiddelde te printen:

```python
klas = [
    {"naam": "Sam", "cijfers": [6.5, 7.0, 7.5]},
    {"naam": "Noor", "cijfers": [8.0, 9.0]},
    {"naam": "Daan", "cijfers": [5.5, 6.0, 6.5, 7.0]}
]
```

**c.** (schrijven, huiswerk)

1. Print de naam van de leerling met het hoogste gemiddelde.
2. Daan haalt een 8.0. Schrijf één regel die dat cijfer aan zijn lijst toevoegt. Lees je regel van links naar rechts: wat is elk stuk?
3. Wat is zijn nieuwe gemiddelde?

## Opdracht 6: is de lusvariabele een kopie? (vwo, huiswerk)

Gebruik de lijst `leerlingen` uit "Dit heb je nodig".

**a.** (traceren) Iedereen krijgt een half punt erbij. Voorspel eerst wat dit programma print. Voer het daarna uit.

```python
for leerling in leerlingen:
    leerling["cijfer"] = leerling["cijfer"] + 0.5
print(leerlingen[0]["cijfer"])
```

**b.** (traceren) Dit programma ken je in een andere vorm uit D1.14. Voorspel ook hier eerst. Voer het daarna uit.

```python
getallen = [1, 2, 3]
for getal in getallen:
    getal = getal + 10
print(getallen)
```

**c.** (uitleggen) Bij a verandert de lijst, bij b niet. Leg het verschil uit. Kijk goed wat er links van de `=` staat: bij a staat daar een sleutel op een kaart, bij b de lusvariabele zelf. Gebruik het woord naamkaartje uit opdracht 5 van D1.13.

**d.** (uitleggen) Maak de zin af: "De lusvariabele `leerling` is geen kopie van de kaart, maar ..."

## Opdracht 7: extra

(schrijven) Schrijf een functie `zoek(leerlingen, naam)` die door de lijst loopt en de kaart teruggeeft van de leerling met die naam. Staat de naam er niet in, dan geeft de functie `None` terug.

Gebruik de functie in een programma dat om een naam vraagt en het cijfer van die leerling print, of `Die leerling ken ik niet`.

Denkvraag: in D1.16 vond je een cijfer in één stap met `cijfers["Daan"]`. Hier heb je een lus nodig. Wat is het voordeel van de lijst van dictionaries, en wat is het nadeel?
