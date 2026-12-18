# Werkblad J1.4: Recursie in plaats van lussen

Naam: ............................................  Klas: ..............

> **Het eerste en de rest.** Met `lijst[0]` pak je het eerste getal van een lijst. Met `lijst[1:]` pak je de rest: alles na het eerste, als nieuwe lijst. De oude lijst blijft zoals hij was. `[4][1:]` is `[]`, de lege lijst.

> **Kaders.** Elke aanroep van een functie krijgt een eigen **kader**: een stukje geheugen met eigen vakjes, zoals een eigen `lijst`. Roept een functie zichzelf aan, dan komt er een nieuw kader bovenop. Het oude kader wacht tot het antwoord terugkomt.

## Ontdekken: tel de rij op zonder iets door te krassen

Vier leerlingen staan op een rij: Sam heeft het kaartje 3, Noor 1, Daan 4 en Yara 2. Na Yara staat een lege stoel. Op het bord mag niets worden doorgekrast en niemand houdt een tussentotaal bij. Iedereen ziet alleen zijn eigen kaartje en mag alleen zijn buur rechts iets vragen. Aan Sam wordt gevraagd: wat is de som van de hele rij?

**a.** Wat kan Sam zelf weten, en wat moet hij aan Noor vragen?

**b.** Vul in wat iedereen zegt. Begin bij de lege stoel en werk van rechts naar links.

| wie | kaartje | vraagt aan de buur | antwoord van de buur | zegt zelf |
| --- | --- | --- | --- | --- |
| lege stoel | | | | |
| Yara | 2 | | | |
| Daan | 4 | | | |
| Noor | 1 | | | |
| Sam | 3 | | | |

**c.** Vergelijk het bord met een lus die een totaal bijhoudt. Wat valt je op?

**d.** Stel dat de lege stoel 5 zegt in plaats van 0. Wat zegt Sam dan?

**e.** Waarom moet de som van niemand 0 zijn?

## Opdracht 1: maak aantal(lijst) af

Deze functie telt hoeveel elementen een lijst heeft. Alleen in het basisgeval gebruikt hij `len`.

```python
def aantal(lijst):
    if len(lijst) == 0:
        return ...
    return ... + aantal(lijst[1:])
```

**a.** Hoeveel elementen heeft een lege lijst? Vul het eerste stuk in. Dit heet het basisgeval.

**b.** Vul het tweede stuk in. Dit heet de stap: de functie roept zichzelf aan met de rest. Tip: wat telt dit kader zelf mee, en wat vraag je door?

**c.** Wat geeft `aantal([7, 7, 7])`? Schrijf eerst je voorspelling op. Speel de aanroep daarna na: vul eerst de vragen in van boven naar beneden, dan de antwoorden van onder naar boven.

| aanroep | is de lijst leeg? | wat is de rest? | antwoord van de buur | geeft terug |
| --- | --- | --- | --- | --- |
| `aantal([7, 7, 7])` | | | | |
| `aantal([7, 7])` | | | | |
| `aantal([7])` | | | | |
| `aantal([])` | | | | |

Klopte je voorspelling? Het antwoord is: ........

## Opdracht 2: speel som en product na

Dit zijn de functies `som` en `product`:

```python
def som(lijst):
    if len(lijst) == 0:
        return 0
    return lijst[0] + som(lijst[1:])

def product(lijst):
    if len(lijst) == 0:
        return 1
    return lijst[0] * product(lijst[1:])
```

**a.** Speel `som([2, 5, 1])` na in de tabel. Tel daarna hoeveel kaders er op het hoogste punt tegelijk op de stapel liggen.

| aanroep | rest | antwoord van de buur | geeft terug |
| --- | --- | --- | --- |
| `som([2, 5, 1])` | | | |
| `som([5, 1])` | | | |
| `som([1])` | | | |
| `som([])` | | | |

Aantal kaders op het hoogste punt: ........

**b.** Speel `product([2, 3, 4])` na. Teken zelf een tabel zoals bij a.

## Opdracht 3: zoek wat er misgaat

**a.** Hier ontbreekt een basisgeval.

```python
def som_kapot(lijst):
    return lijst[0] + som_kapot(lijst[1:])
```

Je roept `som_kapot([3, 1])` aan. Welke foutmelding krijg je, en bij welke aanroep gaat het mis?

**b.** Hier is wel een basisgeval, maar de lijst wordt niet kleiner.

```python
def aantal_kapot(lijst):
    if len(lijst) == 0:
        return 0
    return 1 + aantal_kapot(lijst)
```

Je roept `aantal_kapot([7, 7])` aan. Welke foutmelding krijg je, en waarom komt het basisgeval nooit?

**c.** Hier heeft het basisgeval de verkeerde waarde.

```python
def product_kapot(lijst):
    if len(lijst) == 0:
        return 0
    return lijst[0] * product_kapot(lijst[1:])
```

Wat geeft `product_kapot([2, 3, 4])`? Wat is het goede basisgeval? Leg uit waarom.

**d.** (verdieping) Hier kijkt het basisgeval naar één element.

```python
def aantal_een(lijst):
    if len(lijst) == 1:
        return 1
    return 1 + aantal_een(lijst[1:])
```

Wat geven `aantal_een([7, 7, 7])` en `aantal_een([])`? Wat moet je veranderen?

## Opdracht 4: schrijf zelf een recursieve functie

Voor opdracht 4 tot en met 7 heb je een computer nodig.

**a.** Schrijf een recursieve functie `product(lijst)` zonder lus. Schrijf eerst op wat je verwacht bij `product([2, 3, 4])`, `product([5])` en `product([])`. Test daarna.

**b.** (verdieping) Een functie kan ook een lijst teruggeven. Schrijf `kwadrateer(lijst)`, die van elk getal het kwadraat in een nieuwe lijst zet, zonder lus en zonder `append`. Tip: met `[lijst[0] ** 2] + ...` plak je twee lijsten achter elkaar. Test met `kwadrateer([1, 2, 3])`.

## Opdracht 5: keer een tekst om (verdieping)

Een tekst werkt als een lijst: `tekst[0]` is het eerste teken, `tekst[1:]` de rest.

**a.** Schrijf `omkeren(tekst)`. Het basisgeval is de lege tekst `""`. In de stap zet je het eerste teken achter de omgekeerde rest. Wat geeft `omkeren("Noor")`?

**b.** Speel `omkeren("abc")` na in een tabel met kaders.

## Opdracht 6: geef de uitkomst mee (verdieping)

```python
def som_acc(lijst, totaal):
    if len(lijst) == 0:
        return totaal
    return som_acc(lijst[1:], totaal + lijst[0])

print(som_acc([3, 1, 4], 0))
```

**a.** Speel de aanroep na. Wat staat er in `totaal` in elk kader?

**b.** Vergelijk met deze lus:

```python
totaal = 0
for getal in [3, 1, 4]:
    totaal = totaal + getal
```

Welk vakje van de lus zit in `som_acc` als parameter in de aanroep?

**c.** Probeer `som_acc(list(range(2000)), 0)`. Wat gebeurt er, en waarom helpt de parameter niet?

## Opdracht 7: zoek het grootste getal (extra)

Schrijf `maximum(lijst)`: het grootste getal van een lijst die niet leeg is, zonder lus en zonder `max` over de hele lijst. Tip: het basisgeval is een lijst met één getal. In de stap mag je `max(a, b)` van twee getallen gebruiken.

## Controleer jezelf

- Kan ik bij een recursieve functie aanwijzen wat het basisgeval is en wat de stap?
- Kan ik uitleggen wat er mis gaat als het basisgeval ontbreekt, en wat als de lijst niet kleiner wordt?
- Kan ik van een lus met een totaal zeggen wat het basisgeval wordt?
