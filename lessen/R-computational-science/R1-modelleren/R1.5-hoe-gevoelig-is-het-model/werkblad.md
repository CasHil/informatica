# Werkblad R1.5: Hoe gevoelig is een model?

Naam: ............................................  Klas: ..............

**Dit leer je.** Je test welk getal in een model de uitkomst het meest verandert.

> **Zo meet je de gevoeligheid.** Draai het model met de gewone waarden: dat is de basis. Maak één instelling 10% hoger en draai het opnieuw. Reken dan uit: (nieuw − basis) : basis × 100. Rond af op één decimaal; een daling krijgt een min-teken.

## Opdracht 1: welke instelling telt het zwaarst in de app?

Een app krijgt elke week nieuwe gebruikers en verliest er ook. Het model:

```python
def gebruikers(start, groei, vertrek, weken):
    n = start
    for week in range(weken):
        n = n + groei * n - vertrek * n
    return n
```

`gebruikers(1000, 0.10, 0.04, 20)` geeft 3207: de basis. In de tabel is steeds één instelling 10% hoger.

| instelling | uitkomst na 20 weken | verschil in % |
| --- | --- | --- |
| basis | 3207 | |
| start 1100 | 3528 | |
| groei 0,11 | 3870 | |
| vertrek 0,044 | 2974 | |

**a.** Reken het verschil in procenten uit voor start.

Verschil: ........ %

**b.** Reken het verschil in procenten uit voor groei.

Verschil: ........ %

**c.** Reken het verschil in procenten uit voor vertrek.

Verschil: ........ %

**d.** Zet de drie instellingen op volgorde van invloed, de grootste eerst. Het min-teken laat je weg.

1. ................ 2. ................ 3. ................

**e.** Je mag één instelling nauwkeuriger meten. Welke kies je? Leg uit waarom.

..................................................................

## Opdracht 2: dag 5, dag 12 en dag 30

Typ dit programma over. De functie `simuleer` is het algenmodel van de vijver. Hier is `n` het aantal algen: hoe voller de vijver, hoe minder groei.

```python
def simuleer(start, groei, maximum, dagen):
    n = start
    for dag in range(dagen):
        n = n + groei * n * (1 - n / maximum)
    return n

def gevoeligheid(basis, nieuw):
    return round((nieuw - basis) / basis * 100, 1)

dagen = 5
basis = simuleer(10, 0.5, 1000, dagen)
print("start  ", gevoeligheid(basis, simuleer(11, 0.5, 1000, dagen)))
print("groei  ", gevoeligheid(basis, simuleer(10, 0.55, 1000, dagen)))
print("maximum", gevoeligheid(basis, simuleer(10, 0.5, 1100, dagen)))
```

**a.** Draai het programma voor `dagen = 5`, `dagen = 12` en `dagen = 30`. Vul de tabel in.

| dagen | start +10% | groei +10% | maximum +10% | gevoeligste |
| --- | --- | --- | --- | --- |
| 5 | | | | |
| 12 | | | | |
| 30 | | | | |

**b.** Op dag 30 maakt de groei niets meer uit. Leg uit hoe dat komt.

..................................................................

## Opdracht 3: een uitkomst als bereik

Gebruik `simuleer` uit opdracht 2. Schrijf elk antwoord op als "tussen … en …".

Zo print je het aantal algen: `print(simuleer(10, 0.4, 1000, 12))`.

**a.** De groei ligt tussen 0,4 en 0,6. Hoeveel algen zijn er na 12 dagen?

Tussen ........ en ........

**b.** Het maximum ligt tussen 900 en 1100. Hoeveel algen zijn er na 12 dagen?

Tussen ........ en ........

**c.** De start ligt tussen 9 en 11. Hoeveel algen zijn er na 12 dagen?

Tussen ........ en ........

**d.** De beste schatting is steeds 656. Bij welke vraag is het bereik het breedst?

Vraag: ........

**e.** Welke instelling loont het dus het meest om nauwkeuriger te meten voor dag 12?

..................................................................

## Opdracht 4: geeft elke verandering dezelfde gevoeligheid? (verdieping)

**a.** Maak de groei 1%, 10% en 50% hoger dan 0,5. Draai het model voor 12 dagen. Vul de tabel in.

| groei hoger met | groei | uitkomst na 12 dagen | verschil in % |
| --- | --- | --- | --- |
| 1% | 0,505 | | |
| 10% | 0,55 | | |
| 50% | 0,75 | | |

**b.** Deel elk verschil in procenten door de verandering van de groei (1, 10 en 50). Wat valt je op?

..................................................................

**c.** Iemand zegt: "De groei heeft een gevoeligheid van 18,2%." Wat moet die persoon er altijd bij zeggen?

..................................................................

## Opdracht 5: twee instellingen tegelijk (verdieping)

De basis na 12 dagen is 656,05 algen.

**a.** Maak de groei 0,55 (10% hoger) én het maximum 900 (10% lager). Hoeveel procent verschilt de uitkomst na 12 dagen met de basis?

Verschil: ........ %

**b.** Maak nu alleen het maximum 900. Hoeveel procent verschilt de uitkomst?

Verschil: ........ %

**c.** Alleen de groei 10% hoger gaf 18,2%. Tel de twee losse effecten op. Is dat gelijk aan je antwoord bij a?

Som: ........ % Gelijk: ja / nee

**d.** Verklaar het verschil.

..................................................................

## Opdracht 6: een kleine fout die groot wordt

Dit model heeft maar één regel, maar het vergroot elk verschil in het begin uit.

```python
x = 0.5
y = 0.5001           # bijna hetzelfde begin
for stap in range(1, 31):
    x = 3.9 * x * (1 - x)
    y = 3.9 * y * (1 - y)
    if stap % 5 == 0:
        print(stap, round(x, 3), round(y, 3))
```

**a.** Draai het programma. Bij welke stap zie je voor het eerst dat x en y verschillen?

Stap: ........

**b.** Pas het programma aan, zodat het de eerste stap zoekt waarbij `abs(x - y)` groter is dan 0,01. Welke stap is dat? (`abs()` haalt het min-teken weg: `abs(-3)` is 3.)

Stap: ........

**c.** Stel dat x een weersverwachting is, en het verschil van 0,0001 een meetfout van een thermometer. Wat betekent dit model dan voor de verwachting?

..................................................................

## Opdracht 7: blijft klein ook klein? (extra)

**a.** Vervang in opdracht 6 beide keren `3.9` door `2.5`. Voorspel eerst: wordt het verschil tussen x en y groter of kleiner? Controleer het.

..................................................................

**b.** Zoek een getal tussen 2.5 en 3.9 waarbij x en y na een tijd meer dan 0,01 verschillen. Zoek daarna een getal waarbij dat niet gebeurt. Leg uit wat dat zegt over voorspellen.

..................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Welk getal uit de tabel is de basis?
- **Opdracht 1, hint 2.** Bij a reken je eerst 3528 − 3207 uit. Deel dat door de basis.
- **Opdracht 2, hint 1.** Krijg je een foutmelding? Kijk naar de komma in `0.5`: in Python is dat een punt.
- **Opdracht 2, hint 2.** Bij b: kijk hoeveel algen er op dag 30 zijn en vergelijk met het maximum.
- **Opdracht 3, hint 1.** Je draait het model twee keer: met het laagste en met het hoogste getal.
- **Opdracht 4, hint 1.** Hoe groot is 1% van 0,5?
- **Opdracht 5, hint 1.** Reken steeds vanaf dezelfde basis, 656,05.
- **Opdracht 6, hint 1.** Vergelijk in elke regel van de uitvoer het tweede en het derde getal.
- **Opdracht 6, hint 2.** Zet een `if` in de lus, onder de regel van `y`.
- **Opdracht 7, hint 1.** Laat de lus tot 100 doorgaan.
