# Antwoorden B3.4: Van automaat naar programma

Alle code is met Python 3.13 uitgevoerd en alle uitkomsten zijn nagerekend.

## Opdracht 1

**b.** (T1) `"q1": {"a": "q0", "b": "q1"},`

**c.** (T1)

```python
tabel = {
    "q0": {"a": "q1", "b": "q0"},
    "q1": {"a": "q0", "b": "q1"},
}
begin = "q0"
eind = ["q0"]
```

Veelgemaakte fouten: de eindtoestand is niet q1 maar q0 (de laatste toestand op het papier is niet automatisch de eindtoestand); aanhalingstekens vergeten; a en b omgedraaid.

**d.** (T1)

| symbool | toestand voor | toestand na |
| --- | --- | --- |
| a | q0 | q1 |
| b | q1 | q1 |
| a | q1 | q0 |
| a | q0 | q1 |

Na het laatste symbool zit de automaat in q1, geen eindtoestand: `False`. Het woord heeft drie a's, dus een oneven aantal.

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

**b.** (T1) aabba: q0, q0, q0, q1, q1, q2. Het woord eindigt in q2: geaccepteerd.

**c.** (T1) abab: q0, q0, q1, q2, q2. Geaccepteerd.

**d.** (I) q2. Daarna blijft de automaat in q2, wat er ook komt (a en b wijzen allebei naar q2). Dat klopt: zodra `ba` is voorgekomen, blijft dat waar. De automaat accepteert dus alle woorden die `ba` bevatten.

## Opdracht 3

**b.** (T1)

| woord | uitkomst |
| --- | --- |
| ab | True |
| aab | True |
| abb | False |
| ba | False |
| abaab | True |
| (leeg woord) | False |

Het lege woord laat de lus nul keer lopen. De functie blijft in q0, en q0 staat niet in `eind`. Veel leerlingen voorspellen dit niet. Laat een leerling die het goed had uitleggen waarom de lus hier niets doet.

**c.** (T2) Met de tabel van opdracht 2 geeft `accepteert("aabba")` `True`, `accepteert("abab")` `True`, `accepteert("aab")` `False` en `accepteert("ba")` `True`. Dat klopt met de antwoorden van 2b en 2c. De functie is niet veranderd, alleen de gegevens.

## Opdracht 4

**a en b.** (T2)

| aanroep | uitkomst | waarom |
| --- | --- | --- |
| `accepteert("ab")` | True | q0, q1, q2; q2 staat in `eind` |
| `accepteert("a")` | False | q0, q1; q1 is geen eindtoestand |
| `accepteert("abb")` | False | in q2 is geen pijl voor b (leeg laatje), dus `return False` |
| `accepteert("ba")` | False | in q0 is geen pijl voor b |

**c.** (T2) Zonder de twee regels: `KeyError: 'b'`. In Python 3.11 en nieuwer staat in de foutmelding de regel `toestand = tabel[toestand][symbool]` met daaronder `~~~~~~~~~~~~~~~^^^^^^^^^`, waarmee Python aanwijst waar het misgaat; oudere versies laten die aanwijzing weg. Python zocht in het laatje q0 naar de sleutel `"b"` en die staat er niet. Dezelfde fout als in D1.16.

**d.** (I) De regels kijken eerst of de sleutel in het laatje staat. Zo niet, dan stopt de functie met `False` (de automaat zit vast, het woord is afgewezen) in plaats van met een foutmelding.

## Opdracht 5

**a.** (T2) Drie toestanden q0, q1, q2. q0: a naar q0, b naar q1. q1: a naar q1, b naar q2. q2: a naar q2, geen pijl voor b. Begin q0, eind q2.

**b.** (T2) `abab` True, `bb` True, `b` False, `bbb` False. De automaat accepteert woorden met precies twee b's. Elke b brengt je een toestand verder; de a's veranderen niets. Een derde b heeft geen pijl, dus het woord is afgewezen.

**c.** (I) 101 laatjes. Je moet kunnen onthouden hoeveel b's je al hebt gezien: 0 tot en met 100. Dat zijn 101 verschillende situaties, en elke situatie is een toestand, dus een laatje. (Een 101ste b heeft geen pijl.) Dit is de aanloop naar B3.5: een automaat onthoudt alleen via zijn toestanden.

**d.** (I) Eigen antwoord. Een goed antwoord merkt op dat je steeds meer toestanden nodig hebt als de woorden langer mogen worden, want elke extra a moet je onthouden. Een leerling die zegt dat het kan met "een teller", denkt aan een programma en niet aan een automaat. Laat dit staan; B3.5 gaat erover.

## Opdracht 6

(T2) Eén mogelijke oplossing:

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

## Exit-ticket

1. (T1) Doel 1. `"q1": {"a": "q1", "b": "q2"}`. Veelgemaakte fouten: sleutels en waarden omgedraaid, de toestand als sleutel vergeten, aanhalingstekens vergeten.
2. (T1) Doel 3. De lus stopt en de functie geeft `False` terug: het woord is afgewezen. Veelgemaakte fouten: "er komt een foutmelding" (dat gebeurt zonder de regel met `not in`) of "de lus gaat gewoon door".
3. Eigen antwoord, geen label.
