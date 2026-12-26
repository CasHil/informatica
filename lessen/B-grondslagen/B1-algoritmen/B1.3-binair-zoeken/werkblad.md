# Werkblad B1.3: Binair zoeken: snel zoeken in een gesorteerde lijst

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt een getal in een lijst op volgorde, met weinig stappen.

Bij opdracht 1 en 2 gebruik je deze gesorteerde lijst. Boven elk getal staat de index.

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **getal** | 2 | 5 | 8 | 12 | 16 | 23 | 38 | 45 | 46 | 56 | 72 | 81 | 90 | 95 | 99 |

> **Zo werkt één ronde.** Midden = (`laag` + `hoog`) gedeeld door 2, naar beneden afgerond. Is het getal op het midden te klein, dan wordt `laag` = midden + 1. Is het te groot, dan wordt `hoog` = midden − 1.

## Opdracht 1: zoek 23

Vul per ronde een rij in. Stop zodra je 23 hebt gevonden.

| ronde | laag | hoog | midden | getal op midden | te klein, te groot of gevonden? |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 14 | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |

Hoeveel vergelijkingen had je nodig? ........

## Opdracht 2: zoek 60

60 staat niet in de lijst.

**a.** Vul de tabel in tot je zeker weet dat 60 er niet in staat. Kijk na elke ronde: is er nog een index over? Misschien heb je niet alle rijen nodig.

| ronde | laag | hoog | midden | getal op midden | te klein of te groot? |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 14 | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

**b.** Schrijf op wat `laag` en `hoog` zijn na je laatste ronde.

`laag` = ........  `hoog` = ........

**c.** Schrijf in één zin waaraan je ziet dat je kunt stoppen.

............................................................

## Opdracht 3: hoeveel vergelijkingen?

**a.** Vul de tabel in. Het gaat om het ergste geval: het grootste aantal vergelijkingen dat je ooit nodig hebt.

> **Zo tel je bij binair zoeken.** Halveer het aantal steeds, naar beneden afgerond, tot je bij 1 bent. Tel alle getallen in je rijtje. Bij 15 getallen: 15, 7, 3, 1. Dat zijn 4 vergelijkingen.
>
> Tel vergelijkingen, geen regels code: `binair_zoeken` is langer dan `lineair_zoeken`, maar doet veel minder vergelijkingen.

| aantal getallen | lineair zoeken | binair zoeken |
| --- | --- | --- |
| 8 | | |
| 32 | | |
| 500 | | |
| 1 000 000 | | |

**b.** De lijst van 1 000 000 getallen wordt twee keer zo lang. Hoeveel vergelijkingen komen erbij bij lineair zoeken? En bij binair zoeken?

Lineair: ..........  Binair: ..........

## Opdracht 4: binair zoeken in Python

Dit is de functie uit de les:

```python
def binair_zoeken(lijst, doel):
    laag = 0
    hoog = len(lijst) - 1
    while laag <= hoog:
        midden = (laag + hoog) // 2
        if lijst[midden] == doel:
            return midden
        elif lijst[midden] < doel:
            laag = midden + 1
        else:
            hoog = midden - 1
    return -1

getallen = [2, 5, 8, 12, 16, 23, 38, 45, 46, 56, 72, 81, 90, 95, 99]
```

**a.** Wat printen deze drie regels? Schrijf je voorspelling op.

```python
print(binair_zoeken(getallen, 23))
print(binair_zoeken(getallen, 60))
print(binair_zoeken(getallen, 99))
```

Uitvoer: ........ , ........ , ........

**b.** Een klasgenoot verandert één regel:

```python
        elif lijst[midden] < doel:
            laag = midden
```

Zoek 99 met de hand met deze versie. Vul vijf rondes in.

| ronde | laag | hoog | midden | getal op midden |
| --- | --- | --- | --- | --- |
| 1 | 0 | 14 | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

**c.** Leg uit wat er misgaat en waarom het bij 23 wel goed gaat.

............................................................

## Opdracht 5: tel de vergelijkingen

Typ de code van opdracht 4 over en voer de drie regels van 4a uit. Klopt de uitvoer met wat je verwachtte?

Pas daarna de functie aan, zodat hij ook telt hoeveel vergelijkingen hij doet. Geef de index en het aantal samen terug met `return midden, vergelijkingen`. Python print dat als `(5, 3)`. Tel één vergelijking per ronde van de lus. Geef ook het aantal terug als het getal er niet in zit: `return -1, vergelijkingen`.

Test je functie met een lijst van een miljoen getallen:

```python
groot = list(range(0, 3_000_000, 3))   # 0, 3, 6, ... (1 000 000 getallen)
print(binair_zoeken(groot, 2_999_997))
print(binair_zoeken(groot, 1))
```

Vergelijk het aantal met je antwoord bij opdracht 3. Geen computer? Schrijf de nieuwe regels op papier.

............................................................

## Opdracht 6: waarom het altijd werkt (vwo)

**a.** Het ergste geval kun je ook uitrekenen: ⌊log₂ n⌋ + 1. Controleer de formule voor n = 8, n = 15 en n = 500.

n = 8: ........  n = 15: ........  n = 500: ........

> **Uitleg bij de formule.** log₂ n is de macht waartoe je 2 moet verheffen om n te krijgen: log₂ 8 = 3, want 2³ = 8. Op je rekenmachine: log(n) ÷ log(2). ⌊x⌋ betekent: rond x naar beneden af.

**b.** Binair zoeken werkt omdat dit altijd waar blijft: *als het doel in de lijst staat, staat het op een index van `laag` tot en met `hoog`.* Leg uit waarom dat nog steeds waar is na `laag = midden + 1`.

............................................................

**c.** Wat weet je dus zeker als `laag` groter is dan `hoog`?

............................................................

## Opdracht 7: de computer raadt (extra)

**a.** Schrijf een programma dat jouw getal raadt. Jij neemt een getal van 1 tot en met 1000 in gedachten. Na elke gok typ jij `h` (hoger), `l` (lager) of `g` (goed). De computer mag hoogstens 10 keer gokken.

**b.** Leg uit waarom 10 gokken altijd genoeg zijn.

............................................................

**c.** Zoek uit voor hoeveel van de 1000 getallen je programma precies 10 gokken nodig heeft. Leg uit hoe je dat weet, zonder ze allemaal te proberen.

............................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Tel `laag` en `hoog` van ronde 1 op. Wat is de helft?
- **Opdracht 1, hint 2.** Ronde 1: midden is 7. Daar staat 45. Is dat te klein of te groot voor 23?
- **Opdracht 2, hint 1.** Doe hetzelfde als bij opdracht 1. Kijk na elke ronde welke grens verschuift.
- **Opdracht 2, hint 2.** Ronde 1: 45 is kleiner dan 60, dus `laag` wordt 8.
- **Opdracht 2, hint 3.** Kijk bij c naar `laag` en `hoog`: welke is groter?
- **Opdracht 3, hint 1.** Halveer het aantal en rond naar beneden af. Schrijf elk getal op.
- **Opdracht 3, hint 2.** Bij 8 begint het rijtje met 8, 4. Ga zo door tot 1 en tel de getallen.
- **Opdracht 4, hint 1.** Volg de functie met `laag` en `hoog`, net als in opdracht 1.
- **Opdracht 4, hint 2.** Bij b: `laag` wordt nu `midden`, zonder + 1.
- **Opdracht 4, hint 3.** Kijk bij c wat er na ronde 4 nog verandert.
- **Opdracht 5, hint 1.** Maak vóór de lus een variabele die bij 0 begint.
- **Opdracht 5, hint 2.** Tel in de lus, na het berekenen van `midden`, 1 bij die variabele op.
- **Opdracht 6, hint 1.** Bij a: reken eerst log(n) ÷ log(2) uit op je rekenmachine. Rond af naar beneden en tel er 1 bij op.
- **Opdracht 6, hint 2.** Bij b: de lijst is gesorteerd. Wat weet je over alles links van `midden`?
- **Opdracht 7, hint 1.** Gebruik `laag`, `hoog` en `gok`, zoals in de functie van opdracht 4.
- **Opdracht 7, hint 2.** Begin met `laag = 1` en `hoog = 1000`.
- **Opdracht 7, hint 3.** Bij c: hoeveel getallen raad je in de eerste gok, in de tweede, in de derde?
