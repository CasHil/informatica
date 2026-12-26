# Werkblad B1.3: Binair zoeken: snel zoeken in een gesorteerde lijst

Naam: ............................................  Klas: ..............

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

**a.** Vul de tabel in tot je zeker weet dat 60 er niet in staat.

| ronde | laag | hoog | midden | getal op midden | te klein of te groot? |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 14 | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

**b.** Wat zijn `laag` en `hoog` na je laatste ronde?

**c.** Waaraan zie je dat je kunt stoppen? Schrijf het op in één zin.

## Opdracht 3: hoeveel vergelijkingen?

**a.** Vul de tabel in. Het gaat om het ergste geval: het grootste aantal vergelijkingen dat je ooit nodig hebt.

> **Zo tel je bij binair zoeken.** Halveer het aantal steeds, naar beneden afgerond, tot je bij 1 bent. Tel alle getallen in je rijtje. Bij 15 getallen: 15, 7, 3, 1. Dat zijn 4 vergelijkingen.

| aantal getallen | lineair zoeken | binair zoeken |
| --- | --- | --- |
| 8 | | |
| 32 | | |
| 500 | | |
| 1 000 000 | | |

**b.** De lijst van 1 000 000 getallen wordt twee keer zo lang. Hoeveel vergelijkingen komen erbij bij lineair zoeken? En bij binair zoeken?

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

**a.** Wat printen deze drie regels? Schrijf eerst je voorspelling op. Typ de code daarna over en controleer.

```python
print(binair_zoeken(getallen, 23))
print(binair_zoeken(getallen, 60))
print(binair_zoeken(getallen, 99))
```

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

**c.** Wat gaat er mis? En waarom gaat het bij 23 wel goed?

## Opdracht 5: tel de vergelijkingen

Pas de functie uit opdracht 4 aan, zodat hij ook telt hoeveel vergelijkingen hij doet. Geef de index en het aantal samen terug met `return midden, vergelijkingen`. Python print dat als `(5, 3)`.

Test je functie met een lijst van een miljoen getallen:

```python
groot = list(range(0, 3_000_000, 3))   # 0, 3, 6, ... (1 000 000 getallen)
print(binair_zoeken(groot, 2_999_997))
print(binair_zoeken(groot, 1))
```

Klopt het aantal met je antwoord bij opdracht 3?

## Opdracht 6: waarom het altijd werkt (vwo)

**a.** Het ergste geval kun je ook uitrekenen: ⌊log₂ n⌋ + 1. Controleer de formule voor n = 8, n = 15 en n = 500.

> **Uitleg bij de formule.** log₂ n is de macht waartoe je 2 moet verheffen om n te krijgen: log₂ 8 = 3, want 2³ = 8. Op je rekenmachine: log(n) ÷ log(2). ⌊x⌋ betekent: rond x naar beneden af.

**b.** Binair zoeken werkt omdat dit altijd waar blijft: *als het doel in de lijst staat, staat het op een index van `laag` tot en met `hoog`.* Leg uit waarom dat nog steeds waar is na `laag = midden + 1`.

**c.** Wat weet je dus zeker als `laag` groter is dan `hoog`?

## Opdracht 7: de computer raadt (extra)

Schrijf een programma dat jouw getal raadt. Jij neemt een getal van 1 tot en met 1000 in gedachten. Na elke gok typ jij `h` (hoger), `l` (lager) of `g` (goed). De computer mag hoogstens 10 keer gokken.

Waarom zijn 10 gokken altijd genoeg?
