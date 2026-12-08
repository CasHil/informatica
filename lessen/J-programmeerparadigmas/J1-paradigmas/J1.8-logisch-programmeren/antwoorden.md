# Antwoorden J1.8: Feiten en regels

De acht feiten: `ouder(sam, noor)`, `ouder(sam, yara)`, `ouder(noor, daan)`, `ouder(noor, fenna)`, `ouder(yara, mees)`, `vrouw(noor)`, `vrouw(yara)`, `vrouw(fenna)`. Alle uitvoer is gedraaid met `logica.py`.

## Ontdekken

**a.** (R) Noor en Yara.

**b.** (R) Yara.

**c.** (T1) Sam. Sam is ouder van Yara en Yara is ouder van Mees. Het feit "Sam is grootouder van Mees" staat nergens, maar volgt uit twee feiten met Yara als schakel.

**d.** (T2) "X is grootouder van Z als X ouder is van Y en Y ouder is van Z." Een goed antwoord noemt de schakel Y die in beide feiten voorkomt. Leerlingen die namen gebruiken ("Sam is grootouder als hij ouder is van iemand die ouder is van iemand") zijn er bijna: vraag dan om letters voor de personen.

## Opdracht 1

**a.** (T1) `ouder(X, mees)`: alleen feit 5 past. Antwoord: X = yara.

**b.** (T1) `ouder(noor, K), vrouw(K)`: eerst `ouder(noor, K)`: K = daan (feit 3) of K = fenna (feit 4). Daarna `vrouw(daan)`: geen feit. `vrouw(fenna)`: feit 8. Antwoord: K = fenna.

**c.** (T1) `ouder(X, Y), vrouw(Y)`: eerst alle vijf de `ouder`-feiten, daarna de vrouw-feiten voor Y.

| X | Y | past? |
| --- | --- | --- |
| sam | noor | ja (feit 6) |
| sam | yara | ja (feit 7) |
| noor | daan | nee |
| noor | fenna | ja (feit 8) |
| yara | mees | nee |

Aantal antwoorden: **3** (X = sam, Y = noor; X = sam, Y = yara; X = noor, Y = fenna). Veelgemaakte fouten: 5 (alleen het eerste doel geteld), 8 (alle feiten geteld), 2 (Fenna gemist, of de vrouw-feiten niet in de goede kolom gezocht).

## Opdracht 2

**a.** (T1) `ouder(sam, Y), ouder(Y, Z)`. Antwoorden: Z = daan (via Y = noor), Z = fenna (via Y = noor), Z = mees (via Y = yara).

**b.** (T1) `ouder(M, daan), vrouw(M)`. Antwoord: M = noor. Ook goed: `vrouw(M), ouder(M, daan)`: de volgorde van de doelen maakt voor het antwoord niet uit.

**c.** (I) Er is geen X en Y waarvoor X ouder is van Y en Y ouder is van X: geen feit heeft de omgekeerde tegenhanger. Een leerling die zegt "dan zouden ze elkaars ouder zijn" heeft het idee. Let op: het antwoord is een lege lijst, de computer vindt dus geen fout, hij vindt gewoon niets.

## Opdracht 3

**a.** (T1) Gedraaid:

1. `[{'K': 'daan'}, {'K': 'fenna'}]`
2. `[{'X': 'noor', 'Y': 'daan'}, {'X': 'noor', 'Y': 'fenna'}, {'X': 'yara', 'Y': 'mees'}]` (de ouders die een vrouw zijn)
3. `[]` (Sam is geen vrouw in deze feiten: geen antwoord)
4. `[{}]` (Noor is een vrouw: één antwoord zonder gaten, dus "ja")

**b.** (T2) Met `["ouder", "daan", "lars"]` erbij: `vraag([["ouder", "sam", "A"], ["ouder", "A", "B"], ["ouder", "B", "C"]])` geeft `[{'A': 'noor', 'B': 'daan', 'C': 'lars'}]`. Lars is een achterkleinkind van Sam. De motor hoeft niet aangepast te worden voor drie doelen.

**c.** (T2)

```python
def kleinkinderen_van(naam):
    namen = []
    for antwoord in vraag([["ouder", naam, "Y"], ["ouder", "Y", "Z"]]):
        namen.append(antwoord["Z"])
    return namen
```

`kleinkinderen_van("sam")` geeft `['daan', 'fenna', 'mees']` en `kleinkinderen_van("noor")` geeft `[]`. Veelgemaakte fout: `antwoord["Y"]` teruggeven (dat zijn de kinderen). Of de naam als variabele gebruiken: `naam` heeft een kleine letter nodig, dus `"sam"` werkt en een naam als `"Sam"` maakt er per ongeluk een variabele van.

## Opdracht 4

**a.** (T1)

1. `{'X': 'noor'}`
2. `None`: Y heeft al de waarde noor, het feit heeft yara op die plek.
3. `None`: X wordt sam, daarna moet X ook noor zijn. Dezelfde variabele heeft overal dezelfde waarde.
4. `{'Y': 'noor', 'Z': 'daan'}`: Y is al noor en het feit heeft noor op die plek, Z wordt daan.

**b.** (T2) Zonder de aanpassing geeft de vraag 9 antwoorden, waaronder `P = sam, X = noor, Y = noor`: iemand is zijn eigen zus. De motor kent geen "niet dezelfde". Aanpassing in `zoek`:

```python
def zoek(doelen, n, antwoord):
    if n == len(doelen):
        return [antwoord]
    doel = doelen[n]
    if doel[0] == "ongelijk":
        if antwoord[doel[1]] != antwoord[doel[2]]:
            return zoek(doelen, n + 1, antwoord)
        return []
    gevonden = []
    for feit in feiten:
        nieuw = past(doel, feit, antwoord)
        if nieuw is not None:
            gevonden = gevonden + zoek(doelen, n + 1, nieuw)
    return gevonden
```

Vraag `[["ouder", "P", "X"], ["ouder", "P", "Y"], ["ongelijk", "X", "Y"]]` geeft 4 antwoorden: noor en yara (twee keer, in beide volgorden) en daan en fenna (idem). Het doel `ongelijk` staat na de twee `ouder`-doelen: pas dan hebben X en Y een waarde. Zet je het eerst, dan geeft `antwoord["X"]` een `KeyError`.

## Opdracht 5

**a.** (T1) `grootouders_van_lus("mees")` geeft `['sam']`, hetzelfde als de vraag met X = sam.

**b.** (I) Nee. De lusversie zoekt omhoog (via `feit[2] == naam`). Voor de kleinkinderen moet je een nieuwe functie schrijven met de plekken omgedraaid. De regel in de motor werkt in beide richtingen: `[["ouder", "sam", "Y"], ["ouder", "Y", "Z"]]` vindt kleinkinderen, `[["ouder", "X", "Y"], ["ouder", "Y", "mees"]]` vindt grootouders. Alleen waar de vaste naam staat, verandert.

**c.** (I) Voorbeeld van een goed antwoord: In de lusversie bepaal ik de volgorde (eerst alle feiten langs, dan binnenin nog een lus) en welke plek ik vergelijk. In de motorversie schrijf ik alleen op wat waar moet zijn, en de computer zoekt zelf welke feiten erbij passen. Dat is het verschil tussen een stappenplan opschrijven (imperatief) en feiten en regels opschrijven (logisch).

## Opdracht 6

**a.** (T2)

```python
def voorouders(naam):
    resultaat = []
    for antwoord in vraag([["ouder", "X", naam]]):
        resultaat.append(antwoord["X"])
        resultaat = resultaat + voorouders(antwoord["X"])
    return resultaat
```

`voorouders("daan")` geeft `['noor', 'sam']`, `voorouders("mees")` geeft `['yara', 'sam']`, `voorouders("sam")` geeft `[]`. Basisgeval: iemand zonder ouders in de feiten. De lus over `vraag(...)` heeft dan nul keer een rondje, dus er wordt niet verder gezocht. Dit is recursie (D1.28) op het niveau van Python, buiten de motor. In echt Prolog schrijf je dit als twee regels waarvan de tweede zichzelf aanroept.

**b.** (I) `[{}]` is één antwoord zonder gaten: het feit klopt, de vraag is "ja". `[]` is geen enkel antwoord: het klopt niet, "nee". Een lege lijst is dus iets anders dan een lijst met een lege dictionary.

## Exit-ticket (slide 18)

1. (T1, doel 1) `ouder(sam, Y), vrouw(Y)` geeft Y = noor en Y = yara. Daan en Mees staan er niet in, want Sam is niet hun ouder. Veelgemaakte fout: alleen Y = noor (het tweede antwoord gemist, de lus stopt na het eerste passende feit).
2. (T2, doel 2) `ouder(X, Y), ouder(Y, daan)`: X = sam (via Y = noor). Veelgemaakte fout: `ouder(X, Y), ouder(Z, daan)`, waarin de gedeelde variabele ontbreekt; dan is Y niet de schakel.
3. (R, doel 3) Ik schrijf feiten en regels op, dus wat waar is. De motor zoekt zelf uit welke feiten bij elkaar passen. Veelgemaakte fout: "ik schrijf op hoe de computer zoekt", of "de computer doet alles zelf".
