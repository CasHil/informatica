# Antwoorden B3.4: Een automaat programmeren in Python

Alle code is met Python 3.13 uitgevoerd en alle uitkomsten zijn nagerekend.

## Opdracht 1

**a.** (T1) `"q1": {"a": "q0", "b": "q1"},`

**b.** (T1) `begin = "q0"` en `eind = ["q0"]`.

Veelgemaakte fouten: q1 als eindtoestand (de laatste toestand op het papier is niet vanzelf de eindtoestand), aanhalingstekens vergeten, a en b omgedraaid.

**c.** (T1)

| symbool | toestand voor | toestand na |
| --- | --- | --- |
| a | q0 | q1 |
| b | q1 | q1 |
| a | q1 | q0 |
| a | q0 | q1 |

**d.** (T1) `False`. Na het laatste symbool zit de automaat in q1, en dat is geen eindtoestand. Het woord heeft drie a's: een oneven aantal.

## Opdracht 2

**a.** (T2)

```python
tabel = {
    "q0": {"a": "q0", "b": "q1"},
    "q1": {"a": "q2", "b": "q1"},
    "q2": {"a": "q2", "b": "q2"},
}
begin = "q0"
eind = ["q2"]
```

**b.** (T1) q0, q0, q0, q1, q1, q2. Het woord eindigt in q2: geaccepteerd.

**c.** (T1) q0, q0, q1, q2, q2. Geaccepteerd.

**d.** (I) In q2. a en b wijzen daar allebei naar q2 zelf. Dat moet zo: zodra `ba` is voorgekomen, bevat het woord `ba`, wat er ook nog volgt.

## Opdracht 3

**b.** (T1)

| woord | uitkomst |
| --- | --- |
| `"ab"` | True |
| `"aab"` | True |
| `"abb"` | False |
| `"ba"` | False |
| `"abaab"` | True |
| `""` (het lege woord) | False |

Bij het lege woord loopt de lus nul keer. De functie blijft in q0, en q0 staat niet in `eind`. Veel leerlingen voorspellen dit niet; laat iemand die het goed had uitleggen waarom.

**c.** (T2) aabba: `True`. abab: `True`. aab: `False`. ba: `True`. Dat klopt met 2b en 2c. De functie is niet veranderd, alleen de gegevens.

## Opdracht 4

**a en b.** (T2)

| aanroep | uitkomst | waarom |
| --- | --- | --- |
| `accepteert("ab")` | True | q0, q1, q2; q2 staat in `eind` |
| `accepteert("a")` | False | q0, q1; q1 is geen eindtoestand |
| `accepteert("abb")` | False | q2 heeft geen pijl voor b (leeg laatje), dus `return False` |
| `accepteert("ba")` | False | q0 heeft geen pijl voor b |

**c.** (T2) `KeyError: 'b'`. In Python 3.11 en nieuwer wijst de foutmelding met `~~~~~~~~~~~~~~~^^^^^^^^^` onder `tabel[toestand][symbool]` aan waar het misgaat; oudere versies laten die regel weg. Dezelfde fout als in D1.16.

**d.** (T2) De sleutel `"b"`, in het laatje van q0.

**e.** (I) De regels kijken eerst of het symbool in het laatje staat. Staat het er niet in, dan geeft de functie `False` terug (de automaat zit vast, het woord is afgewezen) in plaats van een foutmelding.

## Opdracht 5

**a.** (T2) Drie toestanden. q0: a naar q0, b naar q1. q1: a naar q1, b naar q2. q2: a naar q2, geen pijl voor b. Beginpijl naar q0, ring om q2.

**b.** (T2) abab: ja. bb: ja. b: nee. bbb: nee.

**c.** (T2) De woorden met precies twee b's. Elke b brengt je een toestand verder, de a's veranderen niets, en een derde b heeft geen pijl.

**d.** (I) 101 laatjes. De automaat moet onthouden hoeveel b's hij al heeft gezien: 0 tot en met 100. Dat zijn 101 situaties, en elke situatie is een toestand, dus een laatje. Een 101ste b heeft geen pijl. Dit is de aanloop naar B3.5: een automaat onthoudt alleen met zijn toestanden.

**e.** (I) Eigen antwoord. Een goed antwoord merkt op dat je steeds meer toestanden nodig hebt als de woorden langer mogen worden. Wie zegt "met een teller", denkt aan een programma en niet aan een automaat. Laat dit staan; B3.5 gaat erover.

## Opdracht 6

**a en b.** (T2) Eén mogelijke oplossing:

```python
def accepteert(tabel, begin, eind, woord):
    toestand = begin
    for symbool in woord:
        if symbool not in tabel[toestand]:
            return False
        toestand = tabel[toestand][symbool]
    return toestand in eind

tabel_even_a = {"q0": {"a": "q1", "b": "q0"}, "q1": {"a": "q0", "b": "q1"}}
woord = input("Woord: ")
if accepteert(tabel_even_a, "q0", ["q0"], woord):
    print("geaccepteerd")
else:
    print("afgewezen")
```

**c.** (I) De eindtoestand is dan niet bereikbaar: er loopt geen pijl naartoe vanaf de begintoestand. Voorbeeld: `tabel = {"q0": {"a": "q0", "b": "q0"}, "q1": {}}` met `begin = "q0"` en `eind = ["q1"]`. Elk woord blijft in q0 en wordt afgewezen.

## Exit-ticket

1. (T1) Doel 1. `"q1": {"a": "q1", "b": "q2"}`. Veelgemaakte fouten: sleutels en waarden omgedraaid, de toestand als sleutel vergeten, aanhalingstekens vergeten.
2. (T1) Doel 3. De lus stopt en de functie geeft `False` terug: het woord is afgewezen. Veelgemaakte fouten: "er komt een foutmelding" (dat gebeurt zonder de regel met `not in`) of "de lus gaat gewoon door".
3. Eigen antwoord, geen label.
