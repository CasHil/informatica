# Werkblad R1.5: Hoe gevoelig is het model?

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Gevoeligheid = hoeveel procent de uitkomst verandert als je één instelling 10% verandert. Het recept: draai het model met de basiswaarden, verander één instelling, draai opnieuw, en reken (nieuw min basis) delen door basis, keer 100.

## Opdracht 1: samen rekenen

Een app krijgt elke week nieuwe gebruikers en verliest er ook. Het model:

```python
def gebruikers(start, groei, vertrek, weken):
    n = start
    for week in range(weken):
        n = n + groei * n - vertrek * n
    return n
```

Basis: `gebruikers(1000, 0.10, 0.04, 20)` geeft 3207. Hieronder staat steeds één instelling 10% hoger.

| instelling | uitkomst na 20 weken | verschil in % |
| --- | --- | --- |
| basis | 3207 | |
| a. start 1100 | 3528 | |
| b. groei 0,11 | 3870 | |
| c. vertrek 0,044 | 2974 | |

Rond af op één decimaal. Een daling schrijf je met een min-teken.

**d.** Zet de drie instellingen op volgorde van invloed (grootste eerst): ..........................

**e.** Je mag één instelling nauwkeuriger meten. Welke kies je, en waarom?

## Opdracht 2: dag 5, dag 12 en dag 30 (Python)

Typ dit programma over. De functie `simuleer` is het algenmodel uit de les.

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

**a.** (traceren) Draai het programma voor `dagen = 5`, `dagen = 12` en `dagen = 30`. Vul de tabel in.

| dagen | start +10% | groei +10% | maximum +10% | gevoeligste |
| --- | --- | --- | --- | --- |
| 5 | | | | |
| 12 | | | | |
| 30 | | | | |

**b.** (uitleggen) Op dag 5 is de gevoeligste instelling dezelfde als op dag 12, maar op dag 30 niet. Leg in één of twee zinnen uit wat er op dag 30 met het meer is, en waarom daardoor de groei niet meer uitmaakt.

## Opdracht 3: een uitkomst als bereik

Gebruik `simuleer` uit opdracht 2.

**a.** (traceren) De groei is gemeten als "tussen 0,4 en 0,6". Wat voorspel je voor het aantal algen na 12 dagen? Schrijf het op als "tussen ... en ...".

**b.** (traceren) Het maximum is "tussen 900 en 1100". Wat voorspel je na 30 dagen?

**c.** (traceren) De start is "tussen 9 en 11". Wat voorspel je na 5 dagen? Rond af op één decimaal.

**d.** Bij welke van a, b en c is het bereik van de uitkomst het breedst? En bij welke is meten van die instelling dus het meest de moeite waard? (Kijk naar het bereik als percentage van de beste schatting.)

## Opdracht 4: is 10% overal gelijk? (verdieping)

**a.** (traceren) Draai de groei voor 12 dagen met 1%, 10% en 50% hoger dan 0,5 (dus 0,505, 0,55 en 0,75). Vul de tabel in.

| groei hoger met | groei | uitkomst na 12 dagen | verschil in % |
| --- | --- | --- | --- |
| 1% | 0,505 | | |
| 10% | 0,55 | | |
| 50% | 0,75 | | |

**b.** Deel het verschil in procenten door de verandering van de groei (1, 10 en 50). Wat valt je op?

**c.** Wat zegt dit over een uitspraak als "de groei heeft een gevoeligheid van 18,2%"?

## Opdracht 5: twee dingen tegelijk (verdieping)

**a.** (traceren) Verander de groei naar 0,55 (10% hoger) én het maximum naar 900 (10% lager). Wat is de uitkomst na 12 dagen en hoeveel procent verschilt dat met de basis?

**b.** (traceren) Draai los: alleen het maximum 10% lager. Hoeveel procent verschilt dat?

**c.** Tel de twee losse effecten bij elkaar op (groei +10% geeft 18,2%). Komt dat uit op het effect van a? Geef een verklaring.

## Opdracht 6: een model dat elke fout uitvergroot (huiswerk)

Dit model heeft maar één regel. Het is een bekend voorbeeld van een model dat veel te gevoelig is.

```python
x = 0.5
y = 0.5001           # bijna hetzelfde begin
for stap in range(1, 31):
    x = 3.9 * x * (1 - x)
    y = 3.9 * y * (1 - y)
    if stap % 5 == 0:
        print(stap, round(x, 3), round(y, 3))
```

**a.** (traceren) Draai het programma. Bij welke stap zie je voor het eerst dat x en y duidelijk verschillen?

**b.** (schrijven) Pas het programma aan zodat het de eerste stap zoekt waarbij `abs(x - y)` groter is dan 0,01. Welke stap is dat? (`abs()` geeft de waarde zonder min-teken: `abs(-3)` is 3.)

**c.** Het startverschil is 0,0001. Wat zou dit betekenen als x een weersverwachting is en het beginverschil een meetfout van een thermometer?
