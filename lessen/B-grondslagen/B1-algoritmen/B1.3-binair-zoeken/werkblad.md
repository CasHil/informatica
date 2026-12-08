# Werkblad B1.3: Binair zoeken

Naam: ............................................  Klas: ..............

Bij alle opdrachten gebruik je deze gesorteerde lijst. Boven elk getal staat de plek (index).

| plek | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **getal** | 2 | 5 | 8 | 12 | 16 | 23 | 38 | 45 | 46 | 56 | 72 | 81 | 90 | 95 | 99 |

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Zo reken je het midden uit: tel `laag` en `hoog` op, deel door 2 en rond naar beneden af.

## Opdracht 1: samen zoeken

**a.** Zoek **23**. Vul per ronde de tabel in. Ronde 1 doen we samen.

| ronde | laag | hoog | midden | getal op midden | te klein, te groot of gevonden? |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 14 | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |

Aantal vergelijkingen: ........

**b.** Extra oefening. Zoek **90**. De eerste ronde is al ingevuld.

| ronde | laag | hoog | midden | getal op midden | te klein, te groot of gevonden? |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 14 | 7 | 45 | te klein |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |

Aantal vergelijkingen: ........

## Opdracht 2: zoeken naar iets wat er niet is (havo)

**a.** Zoek **60**. Dat getal staat niet in de lijst. Vul de tabel in tot je zeker weet dat het er niet in zit.

| ronde | laag | hoog | midden | getal op midden | te klein of te groot? |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 14 | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

**b.** Wat zijn `laag` en `hoog` na de laatste ronde?

**c.** Hoe weet het algoritme dat het mag stoppen? Schrijf het op in één zin.

**d.** Hoeveel vergelijkingen had lineair zoeken nodig gehad om zeker te weten dat 60 er niet in zit? Ga uit van lineair zoeken zoals in les B1.2, dat de hele lijst afloopt.

## Opdracht 3: voorspellen (havo en vwo)

**a.** Hoeveel vergelijkingen heb je in het ergste geval nodig? Halveer tot er één getal over is en tel alle stappen, ook de laatste. Bij een oneven aantal rond je naar beneden af (15 wordt 7). Voorbeeld voor 15 getallen: 15, 7, 3, 1. Dat zijn 4 vergelijkingen.

| aantal getallen | lineair zoeken (ergste geval) | binair zoeken (ergste geval) |
| --- | --- | --- |
| 8 | | |
| 32 | | |
| 500 | | |
| 1 000 000 | | |

**b.** De lijst van 1 000 000 getallen wordt twee keer zo lang. Hoeveel vergelijkingen komen erbij voor lineair zoeken? En voor binair zoeken?

**c.** Je zoekt een naam in de contacten op je telefoon. Leg in twee zinnen uit waarom je telefoon dat direct kan, ook met duizenden contacten.

## Opdracht 4: binair zoeken in Python (havo en vwo)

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

**a.** (traceren) Voorspel eerst, zonder de code te draaien. Wat geven deze drie aanroepen terug?

```python
print(binair_zoeken(getallen, 23))
print(binair_zoeken(getallen, 60))
print(binair_zoeken(getallen, 99))
```

Typ de code daarna over en controleer je voorspelling.

**b.** (traceren en uitleggen) Een klasgenoot heeft één regel anders geschreven:

```python
        elif lijst[midden] < doel:
            laag = midden
```

Bij `binair_zoeken(getallen, 23)` werkt het nog goed. Bij `binair_zoeken(getallen, 99)` niet.

1. Spoor met de hand na wat er gebeurt als je 99 zoekt. Schrijf per ronde `laag`, `hoog` en `midden` op.
2. Wat gaat er mis? Leg uit waarom dat bij 23 niet gebeurt.
3. Wat leert dit je over testen met maar één voorbeeld?

**c.** (schrijven, huiswerk) Pas de functie aan zodat hij ook telt hoeveel vergelijkingen hij doet. Laat hem de plek en het aantal teruggeven. Twee waarden geef je terug met een komma ertussen: `return midden, vergelijkingen`. Python laat dat zien als `(5, 3)`. Test met een grote lijst:

```python
groot = list(range(0, 3_000_000, 3))   # 1 000 000 getallen: 0, 3, 6, ...
print(binair_zoeken(groot, 2_999_997))
print(binair_zoeken(groot, 1))
```

Klopt het aantal met je voorspelling uit opdracht 3?

## Opdracht 5: redeneren (vwo)

**a.** In opdracht 3 heb je geteld. Het kan ook met een formule: het grootste aantal vergelijkingen voor n getallen is ⌊log₂ n⌋ + 1. Hierin is log₂ n de macht waartoe je 2 moet verheffen om n te krijgen (log₂ 8 = 3, want 2³ = 8), en ⌊x⌋ betekent: x naar beneden afgerond. Op je rekenmachine: log(n) / log(2). Controleer de formule voor n = 8, n = 15 en n = 500.

**b.** Een lijst heeft 2ᵏ − 1 getallen (bijvoorbeeld 7, 15 of 31). Hoeveel vergelijkingen zijn er hoogstens nodig, uitgedrukt in k? Leg uit waarom juist deze lengtes zo mooi uitkomen.

**c.** Binair zoeken klopt omdat één ding altijd waar blijft: *als het doel in de lijst zit, staat het op een plek van `laag` tot en met `hoog`*.

1. Leg uit waarom dit waar is vóór de eerste ronde.
2. Leg uit waarom het waar blijft na `laag = midden + 1`.
3. Wat volgt hieruit op het moment dat `laag` groter is dan `hoog`?

**d.** Noem twee situaties waarin lineair zoeken de betere keuze is.

## Opdracht 6: extra

Draai het raadspel om. Schrijf een programma waarin jij een getal van 1 tot en met 1000 in gedachten neemt en de computer het raadt. Na elke gok typ jij `h` (hoger), `l` (lager) of `g` (goed). De computer mag hoogstens 10 keer gokken.

Lukt dat? Waarom zijn 10 gokken altijd genoeg?
