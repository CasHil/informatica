# Werkblad J1.4: Recursie in plaats van lussen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een lijst is in dit werkblad een rij getallen. Met `lijst[0]` pak je het eerste getal. Met `lijst[1:]` pak je de rest: alles na het eerste, als nieuwe lijst. De oude lijst blijft zoals hij was. Bij `[4][1:]` krijg je `[]`, de lege lijst.

## Ontdekken: de rij met de lege stoel

Vier leerlingen staan op een rij: Sam heeft het kaartje 3, Noor 1, Daan 4 en Yara 2. Na Yara staat een lege stoel. Regels: op het bord mag niets worden doorgekrast, niemand houdt een tussentotaal bij, en iedereen ziet alleen zijn eigen kaartje en zijn buur rechts. Aan Sam wordt gevraagd: wat is de som van de hele rij?

**a.** (uitleggen) Wat kan Sam zelf weten, en wat moet hij aan Noor vragen?

**b.** (uitleggen) Vul in wat iedereen zegt. Begin met de lege stoel en werk van rechts naar links.

| wie | kaartje | vraagt aan de buur | antwoord van de buur | zegt zelf |
| --- | --- | --- | --- | --- |
| lege stoel | | | | |
| Yara | 2 | | | |
| Daan | 4 | | | |
| Noor | 1 | | | |
| Sam | 3 | | | |

**c.** (uitleggen) Wat valt je op aan wat er op het bord staat, vergeleken met een lus die een totaal bijhoudt?

**d.** (uitleggen) Stel dat de lege stoel 5 zegt in plaats van 0. Wat zegt Sam dan? Waarom moet de som van niemand 0 zijn?

## Opdracht 1: samen schrijven (aantal)

Deze functie telt hoeveel elementen een lijst heeft, zonder `len` te gebruiken.

```python
def aantal(lijst):
    if len(lijst) == 0:
        return ...
    return ... + aantal(lijst[1:])
```

**a.** (schrijven) Hoeveel elementen heeft een lege lijst? Vul het eerste stuk in. Dit heet het basisgeval.

**b.** (schrijven) Wat telt dit kader zelf mee, en wat geef je door aan de buur? Vul het tweede stuk in.

**c.** (traceren) Speel `aantal([7, 7, 7])` na. Eerst de vragen van boven naar beneden, dan de antwoorden van onder naar boven.

| aanroep | is de lijst leeg? | wat is de rest? | antwoord van de buur | geeft terug |
| --- | --- | --- | --- | --- |
| `aantal([7, 7, 7])` | | | | |
| `aantal([7, 7])` | | | | |
| `aantal([7])` | | | | |
| `aantal([])` | | | | |

Wat geeft `aantal([7, 7, 7])`? ........

## Opdracht 2: naspelen

De functies `som` en `product`:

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

**a.** (traceren) Speel `som([2, 5, 1])` na. Hoeveel kaders liggen er op het hoogste punt?

| aanroep | rest | antwoord van de buur | geeft terug |
| --- | --- | --- | --- |
| `som([2, 5, 1])` | | | |
| `som([5, 1])` | | | |
| `som([1])` | | | |
| `som([])` | | | |

**b.** (traceren) Speel `product([2, 3, 4])` na met dezelfde soort tabel. Teken de tabel zelf.

## Opdracht 3: wat gaat er mis?

**a.** (uitleggen) Er ontbreekt een basisgeval.

```python
def som_kapot(lijst):
    return lijst[0] + som_kapot(lijst[1:])
```

Je roept `som_kapot([3, 1])` aan. Welke foutmelding krijg je? Bij welke aanroep gaat het mis, en waarom?

**b.** (uitleggen) Er is wel een basisgeval, maar de lijst wordt niet kleiner.

```python
def aantal_kapot(lijst):
    if len(lijst) == 0:
        return 0
    return 1 + aantal_kapot(lijst)
```

Je roept `aantal_kapot([7, 7])` aan. Welke foutmelding krijg je? Waarom komt het basisgeval nooit?

**c.** (uitleggen) Het basisgeval heeft de verkeerde waarde.

```python
def product_kapot(lijst):
    if len(lijst) == 0:
        return 0
    return lijst[0] * product_kapot(lijst[1:])
```

Wat geeft `product_kapot([2, 3, 4])`? Wat is het goede basisgeval, en waarom is dat het product van niemand?

**d.** (uitleggen, verdieping) Het basisgeval kijkt naar één element.

```python
def aantal_een(lijst):
    if len(lijst) == 1:
        return 1
    return 1 + aantal_een(lijst[1:])
```

Wat geeft `aantal_een([7, 7, 7])`? Wat geeft `aantal_een([])`, en waarom? Wat moet je veranderen?

## Opdracht 4: zelf schrijven (computer)

**a.** (schrijven) Schrijf een recursieve functie `product(lijst)` zonder lus. Test met `product([2, 3, 4])`, `product([5])` en `product([])`. Welke uitkomsten verwacht je? Schrijf eerst op, test dan.

**b.** (schrijven, verdieping) Een functie kan ook een lijst teruggeven. Maak `kwadrateer(lijst)`, die van elk getal het kwadraat in een nieuwe lijst zet, zonder lus en zonder `append`. Hint: `[lijst[0] ** 2] + ...` plakt twee lijsten achter elkaar. Test met `kwadrateer([1, 2, 3])`.

## Opdracht 5: een tekst omkeren (verdieping, computer)

Een tekst werkt als een lijst: `tekst[0]` is het eerste teken, `tekst[1:]` de rest.

**a.** (schrijven) Maak `omkeren(tekst)`: het basisgeval is de lege tekst `""`, in de stap zet je het eerste teken achter de omgekeerde rest. Wat geeft `omkeren("Noor")`?

**b.** (traceren) Speel `omkeren("abc")` na in een tabel met kaders.

## Opdracht 6: de uitkomst meegeven (verdieping, computer)

```python
def som_acc(lijst, totaal):
    if len(lijst) == 0:
        return totaal
    return som_acc(lijst[1:], totaal + lijst[0])

print(som_acc([3, 1, 4], 0))
```

**a.** (traceren) Speel de aanroep na. Wat staat er in `totaal` in elk kader?

**b.** (uitleggen) Vergelijk met de lus van de ophaalvraag. Welk vakje van de lus zit hier als parameter in de aanroep?

**c.** (uitleggen) Probeer `som_acc(list(range(2000)), 0)`. Wat gebeurt er, en waarom helpt de parameter niet?

## Opdracht 7: sneller klaar (schrijven, computer)

Maak `maximum(lijst)`: het grootste getal van een niet-lege lijst, zonder `max` over de hele lijst en zonder lus. Hint: het basisgeval is een lijst met één getal. In de stap mag je `max(a, b)` van twee getallen gebruiken.

## Vragen aan jezelf

- Kan ik bij een recursieve functie aanwijzen wat het basisgeval is en wat de stap?
- Kan ik uitleggen wat er mis gaat als het basisgeval ontbreekt, en wat als de lijst niet kleiner wordt?
- Kan ik van een lus met een totaal zeggen wat het basisgeval wordt?
