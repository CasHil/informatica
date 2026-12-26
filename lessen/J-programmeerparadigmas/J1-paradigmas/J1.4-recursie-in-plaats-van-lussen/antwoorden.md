# Antwoorden J1.4: Recursie in plaats van lussen

Alle code is uitgevoerd met Python 3.13; de foutmeldingen zijn die van 3.11 en nieuwer.

## Ophaalvraag (slide 2)

Antwoord C: 0, 3, 4, 8. Het vakje krijgt de beginwaarde 0 en daarna drie keer een nieuwe waarde. Veelgemaakte fouten: A (de getallen uit de lijst), B (alleen begin en eind), D (de beginwaarde vergeten).

## Ontdekken

**a.** (T1) Sam kent zijn eigen kaartje (3). Hij kan niet weten wat de anderen hebben. Hij vraagt aan Noor: wat is de som van jou en wat daarna komt?

**b.** (T1)

| wie | kaartje | vraagt aan de buur | antwoord van de buur | zegt zelf |
| --- | --- | --- | --- | --- |
| lege stoel | | | | 0 |
| Yara | 2 | wat is de som van de rest? | 0 | 2 + 0 = 2 |
| Daan | 4 | wat is de som van de rest? | 2 | 4 + 2 = 6 |
| Noor | 1 | wat is de som van de rest? | 6 | 1 + 6 = 7 |
| Sam | 3 | wat is de som van de rest? | 7 | 3 + 7 = 10 |

De som van de rij is 10 (3 + 1 + 4 + 2 = 10).

**c.** (I) Op het bord is niets doorgekrast. Elk antwoord is één keer opgeschreven. Bij een lus verandert het vakje `totaal` steeds (0, 3, 4, 8, 10).

**d.** (I) Dan zegt Yara 2 + 5 = 7, Daan 11, Noor 12 en Sam 15. De uitkomst is 5 te groot.

**e.** (I) 0 verandert niets aan een som. Elk ander getal komt er bij de uitkomst bij.

## Opdracht 1

**a.** (T1) 0: een lege lijst heeft geen elementen. `return 0`.

**b.** (T1) `1 + aantal(lijst[1:])`: het eerste element telt 1 mee, de rest vraag je door.

**c.** (T1)

| aanroep | is de lijst leeg? | wat is de rest? | antwoord van de buur | geeft terug |
| --- | --- | --- | --- | --- |
| `aantal([7, 7, 7])` | nee | `[7, 7]` | 2 | 1 + 2 = 3 |
| `aantal([7, 7])` | nee | `[7]` | 1 | 1 + 1 = 2 |
| `aantal([7])` | nee | `[]` | 0 | 1 + 0 = 1 |
| `aantal([])` | ja | | | 0 |

`aantal([7, 7, 7])` is **3**. Veelgemaakte fouten: 1 (alleen het eerste kader), 4 (de lege lijst als element tellen), 7 (de waarden optellen).

## Opdracht 2

**a.** (T1)

| aanroep | rest | antwoord van de buur | geeft terug |
| --- | --- | --- | --- |
| `som([2, 5, 1])` | `[5, 1]` | 6 | 2 + 6 = 8 |
| `som([5, 1])` | `[1]` | 1 | 5 + 1 = 6 |
| `som([1])` | `[]` | 0 | 1 + 0 = 1 |
| `som([])` | | | 0 |

`som([2, 5, 1])` is **8**. Op het hoogste punt liggen er **4** kaders, met de lijsten `[2, 5, 1]`, `[5, 1]`, `[1]` en `[]`.

**b.** (T2)

| aanroep | rest | antwoord van de buur | geeft terug |
| --- | --- | --- | --- |
| `product([2, 3, 4])` | `[3, 4]` | 12 | 2 * 12 = 24 |
| `product([3, 4])` | `[4]` | 4 | 3 * 4 = 12 |
| `product([4])` | `[]` | 1 | 4 * 1 = 4 |
| `product([])` | | | 1 |

`product([2, 3, 4])` is **24**. Veelgemaakte fout: het basisgeval 0 gebruiken (zie 3c).

## Opdracht 3

**a.** (T1) `IndexError: list index out of range`. Het gaat mis bij `som_kapot([])`: de lijst is leeg, dus `lijst[0]` bestaat niet. Er liggen dan vier kaders op de stapel. Er is geen basisgeval dat de lege lijst opvangt. De lijst wordt wel steeds kleiner (`[4, 2, 6]`, `[2, 6]`, `[6]`, `[]`).

**b.** (T1) `RecursionError: maximum recursion depth exceeded`. In de stap staat `aantal_kapot(lijst)` in plaats van `aantal_kapot(lijst[1:])`. De lijst wordt nooit kleiner, dus de lege lijst komt nooit en het basisgeval wordt nooit gebruikt. Er komen steeds meer wachtende kaders totdat Python na ongeveer duizend kaders ingrijpt.

**c.** (T2) `product_kapot([2, 3, 4])` geeft **0**: het basisgeval 0 wordt aan het einde met alles vermenigvuldigd, dus elk product is 0. Het goede basisgeval is 1, want vermenigvuldigen met 1 verandert niets, net zoals optellen van 0 niets verandert. Het sluit aan op de lus: die begint met `totaal = 1`.

**d.** (I) `aantal_een([7, 7, 7])` geeft 3: 1 + 1 + 1, de laatste aanroep ziet een lijst met één element en geeft 1. `aantal_een([])` geeft een `RecursionError`: `len([]) == 1` is niet waar en `[][1:]` is weer `[]`, dus de lijst wordt niet kleiner. Je hoeft het basisgeval alleen te veranderen in `len(lijst) == 0` met `return 0`. Vwo-bonus: de eerste versie werkt wel voor lijsten die niet leeg zijn. Een basisgeval op de lege lijst is de veiligste keuze, omdat de rest van elke lijst ooit leeg wordt.

## Opdracht 4

**a.** (T2)

```python
def product(lijst):
    if len(lijst) == 0:
        return 1
    return lijst[0] * product(lijst[1:])
```

`product([2, 3, 4])` is 24, `product([5])` is 5 en `product([])` is 1.

**b.** (T2)

```python
def kwadrateer(lijst):
    if len(lijst) == 0:
        return []
    return [lijst[0] ** 2] + kwadrateer(lijst[1:])
```

`kwadrateer([1, 2, 3])` is `[1, 4, 9]`; `kwadrateer([])` is `[]`. Het basisgeval is hier een lege lijst: bij het plakken van lijsten is dat het getal dat niets verandert, net zoals 0 bij een som.

## Opdracht 5

```python
def omkeren(tekst):
    if tekst == "":
        return ""
    return omkeren(tekst[1:]) + tekst[0]
```

**a.** (T2) `omkeren("Noor")` is `"rooN"`.

**b.** (T1)

| aanroep | rest | antwoord van de buur | geeft terug |
| --- | --- | --- | --- |
| `omkeren("abc")` | `"bc"` | `"cb"` | `"cb" + "a"` = `"cba"` |
| `omkeren("bc")` | `"c"` | `"c"` | `"c" + "b"` = `"cb"` |
| `omkeren("c")` | `""` | `""` | `"" + "c"` = `"c"` |
| `omkeren("")` | | | `""` |

## Opdracht 6

**a.** (T2) De kaders: `som_acc([3, 1, 4], 0)`, `som_acc([1, 4], 3)`, `som_acc([4], 4)` en `som_acc([], 8)`. In het laatste kader geeft `return totaal` de 8 terug. Die 8 gaat zonder bewerking door alle kaders terug.

**b.** (I) Het vakje `totaal` van de lus: het zit hier als parameter in de aanroep en wordt in elk kader als nieuwe waarde doorgegeven. Niets verandert, er komt steeds een nieuw kader met een nieuwe waarde.

**c.** (I) `RecursionError: maximum recursion depth exceeded`. Ook deze versie heeft voor 2000 getallen 2001 kaders nodig, meer dan de grens van ongeveer 1000: de parameter verhelpt het aantal wachtende kaders niet. Sommige talen (zoals Haskell) zien dat de aanroep het laatste is en gebruiken het kader opnieuw (staartrecursie); Python doet dat niet.

## Opdracht 7 (T2)

```python
def maximum(lijst):
    if len(lijst) == 1:
        return lijst[0]
    return max(lijst[0], maximum(lijst[1:]))
```

**a.** `maximum([4, 9, 2])` is 9. Het basisgeval is een lijst met één getal, omdat er voor een lege lijst geen grootste getal is.

**b.** (I) Ja, elke lijst met alleen negatieve getallen. Voor `[-3, -5]` komt er dan 0 uit, en 0 zit niet in de lijst.

**c.** (I)

```python
def maximum(lijst):
    if len(lijst) == 1:
        return lijst[0]
    helft = len(lijst) // 2
    return max(maximum(lijst[:helft]), maximum(lijst[helft:]))
```

Met helften liggen er bij acht getallen hoogstens 4 kaders tegelijk op de stapel (8, 4, 2 en 1 getal). De functie van a heeft er 8. De tweede helft begint pas als de eerste klaar is.

## Exit-ticket (slide 18)

1. (T1) `0`: de som van niemand. Veelgemaakte fouten: `1` (de leerling denkt aan het product), `lijst[0]` (kijkt in een lege lijst) of `None`.
2. (T1) `dubbel_som([4, 1])` is **10**: 2 * 4 + (2 * 1 + 0). Veelgemaakte fouten: 5 (de waarden niet verdubbeld), 8 (de lege lijst niet meegeteld en alleen het eerste getal verdubbeld) of 18.
3. (I) In de lus verandert het vakje `totaal`. In de recursieve versie verandert niets: elk kader krijgt zijn lijst één keer en het antwoord komt terug via `return`. Veelgemaakte fout: "de lijst verandert", terwijl `lijst[1:]` een nieuwe lijst maakt.
4. Vrije vraag, geen label.
