# Werkblad J1.4: Recursie in plaats van lussen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leert een nieuwe manier om iets te herhalen, zonder lus.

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

> **Het eerste en de rest.** Met `lijst[0]` pak je het eerste getal van een lijst. Met `lijst[1:]` pak je de rest: alles na het eerste, als nieuwe lijst. De oude lijst blijft zoals hij was. `[4][1:]` is `[]`, de lege lijst.

> **Kaders.** Elke aanroep van een functie krijgt een eigen **kader**: een stukje geheugen met eigen vakjes, zoals een eigen `lijst`. Roept een functie zichzelf aan, dan komt er een nieuw kader bovenop. Het oude kader wacht tot het antwoord terugkomt.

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

Je roept `som_kapot([4, 2, 6])` aan. Welke foutmelding krijg je? Bij welke aanroep gaat het mis, en hoeveel kaders liggen er dan op de stapel?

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

Welk vakje uit de lus is in `som_acc` een parameter geworden?

**c.** Probeer `som_acc(list(range(2000)), 0)`. Wat gebeurt er, en waarom helpt de parameter niet?

## Opdracht 7: zoek het grootste getal (extra)

Schrijf `maximum(lijst)`: het grootste getal van een lijst die niet leeg is, zonder lus en zonder `max` over de hele lijst. Tip: het basisgeval is een lijst met één getal. In de stap mag je `max(a, b)` van twee getallen gebruiken.

**a.** Schrijf de functie en test haar met `maximum([4, 9, 2])`.

**b.** Iemand neemt als basisgeval de lege lijst, met `return 0`. Bestaat er een lijst waarbij dat een fout antwoord geeft? Schrijf een voorbeeld op.

**c.** Je kunt de lijst ook in twee helften delen. Het grootste getal is dan de grootste van twee antwoorden. Bij acht getallen is `lijst[:4]` de eerste helft en `lijst[4:]` de tweede. Hoeveel kaders liggen er bij acht getallen hoogstens tegelijk op de stapel? En bij jouw functie van a?

## Controleer jezelf

- Kan ik bij een recursieve functie aanwijzen wat het basisgeval is en wat de stap?
- Kan ik uitleggen wat er mis gaat als het basisgeval ontbreekt, en wat als de lijst niet kleiner wordt?
- Kan ik van een lus met een totaal zeggen wat het basisgeval wordt?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk naar de rij `aantal([])` in de tabel. Hoeveel elementen tel je daar?
- **Opdracht 1, hint 2.** Stel dat de buur de rest al heeft geteld. Wat tel jij er zelf bij?
- **Opdracht 2, hint 1.** Welke rij in de tabel weet zijn antwoord zonder iets te vragen?
- **Opdracht 2, hint 2.** Begin onderaan: `som([])` geeft 0. Dus `som([1])` geeft 1 + 0.
- **Opdracht 3, hint 1.** Schrijf de aanroepen onder elkaar. Wordt de lijst steeds kleiner?
- **Opdracht 3, hint 2.** Kom je bij de lege lijst uit? Kijk wat de functie daar doet.
- **Opdracht 4, hint 1.** Kijk naar `som`. Wat moet anders als je gaat vermenigvuldigen?
- **Opdracht 4, hint 2.** Bij b: wat is het kwadraat van niets? Let op wat je teruggeeft: welke soort waarde?
- **Opdracht 5, hint 1.** Stel dat de rest al is omgekeerd. Waar komt het eerste teken?
- **Opdracht 5, hint 2.** Voor `"ab"` heb je eerst `"b"` nodig en daarna `"a"`.
- **Opdracht 6, hint 1.** Schrijf per aanroep op wat er in `lijst` en in `totaal` staat.
- **Opdracht 6, hint 2.** De tweede aanroep is `som_acc([1, 4], 3)`.
- **Opdracht 7, hint 1.** Wat is het grootste getal van een lijst met alleen 5?
- **Opdracht 7, hint 2.** Stel dat je het grootste getal van de rest al weet. Wat moet je dan nog doen?
