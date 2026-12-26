# Werkblad B3.4: Een automaat programmeren in Python

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat de computer controleren of een automaat een rij letters goedkeurt.

Dit is de functie uit de les. Hij werkt voor elke automaat: alleen `tabel`, `begin` en `eind` verschillen.

```python
def accepteert(woord):
    toestand = begin
    for symbool in woord:
        if symbool not in tabel[toestand]:
            return False
        toestand = tabel[toestand][symbool]
    return toestand in eind
```

> **Zo lees je de tabel.** Elke toestand heeft een laatje. Daarin staat per symbool de toestand waar je naartoe gaat. `"q0": {"a": "q1", "b": "q0"}` betekent: in q0 ga je met a naar q1 en met b blijf je in q0.

## Opdracht 1: schrijf de tabel van een even aantal a's

Deze automaat accepteert woorden met een even aantal a's. Je kent hem uit de vorige les: q0 heette daar even en q1 oneven. q0 is de begintoestand en ook de eindtoestand.

![Automaat met q0 en q1: a wisselt van toestand, b blijft](afb/even-a.svg)

```python
tabel = {
    "q0": {"a": "q1", "b": "q0"},
    "q1": ..................................................,
}
begin = "........"
eind = [........]
```

**a.** Vul het laatje van q1 in. Kijk naar de pijlen die uit q1 vertrekken.

**b.** Vul `begin` en `eind` in.

**c.** Volg het woord abaa. Vul de spoortabel in; de eerste rij staat er al.

| symbool | toestand voor | toestand na |
| --- | --- | --- |
| a | q0 | q1 |
| b | q1 | |
| a | | |
| a | | |

**d.** Wat geeft `accepteert("abaa")`: `True` of `False`? ........

## Opdracht 2: schrijf de tabel van bevat ba

Deze automaat accepteert woorden waarin ergens `ba` staat. De begintoestand is q0, de eindtoestand q2.

![Automaat met q0, q1 en q2: ba levert een eindtoestand op](afb/bevat-ba.svg)

**a.** Vul de laatjes van q1 en q2, `begin` en `eind` in. Het laatje van q0 staat er al.

```python
tabel = {
    "q0": {"a": "q0", "b": "q1"},
    ..........................................................,
    ..........................................................,
}
begin = "........"
eind = [........]
```

**b.** Volg het woord aabba. Schrijf na elk symbool de toestand op. Wordt het geaccepteerd?

q0, ..................................................  ........

**c.** Volg het woord abab op dezelfde manier. Wordt het geaccepteerd?

q0, ..................................................  ........

**d.** In welke toestand kom je zodra `ba` is voorgekomen? Leg uit waarom je daarna altijd in die toestand blijft.

..................................................................................

## Opdracht 3: draai de functie

**a.** Typ de functie hierboven over in je editor, met deze tabel. Deze automaat accepteert de woorden die op ab eindigen.

```python
tabel = {
    "q0": {"a": "q1", "b": "q0"},
    "q1": {"a": "q1", "b": "q2"},
    "q2": {"a": "q1", "b": "q0"},
}
begin = "q0"
eind = ["q2"]
```

**b.** Voorspel eerst wat `accepteert` geeft. Draai daarna, bijvoorbeeld met `print(accepteert("ab"))`.

| woord | mijn voorspelling | uitkomst |
| --- | --- | --- |
| `"ab"` | | |
| `"aab"` | | |
| `"abb"` | | |
| `"ba"` | | |
| `"abaab"` | | |
| `""` (het lege woord) | | |

**c.** Vervang `tabel`, `begin` en `eind` door die van opdracht 2. Verander de functie niet. Draai `accepteert` met aabba, abab, aab en ba. Klopt het met je antwoorden bij 2b en 2c?

## Opdracht 4: als een pijl ontbreekt

Geen computer thuis? Maak dan a en e op papier.

Deze automaat accepteert alleen het woord `ab`. Veel pijlen ontbreken, en q2 heeft een leeg laatje. Ontbreekt de pijl, dan zit de automaat vast en is het woord afgewezen.

```python
tabel = {"q0": {"a": "q1"}, "q1": {"b": "q2"}, "q2": {}}
begin = "q0"
eind = ["q2"]
```

**a.** Voorspel zonder te draaien wat `accepteert` geeft.

| aanroep | mijn voorspelling | uitkomst |
| --- | --- | --- |
| `accepteert("ab")` | | |
| `accepteert("a")` | | |
| `accepteert("abb")` | | |
| `accepteert("ba")` | | |

**b.** Draai de vier aanroepen en vul de laatste kolom in.

**c.** Haal in de functie de twee regels met `if` en `return False` weg. Draai `accepteert("ba")`. Welke foutmelding krijg je?

..................................................................................

**d.** Welke sleutel kon Python niet vinden, en in welk laatje? ..................

**e.** Leg in één zin uit wat de regels met `if` en `return False` doen. Heb je ze weggehaald, zet ze dan terug.

..................................................................................

## Opdracht 5: van tabel naar tekening (vwo)

```python
tabel = {
    "q0": {"a": "q0", "b": "q1"},
    "q1": {"a": "q1", "b": "q2"},
    "q2": {"a": "q2"},
}
begin = "q0"
eind = ["q2"]
```

**a.** Teken de automaat op de achterkant. Let op: q2 heeft geen pijl voor b.

**b.** Wordt het woord geaccepteerd? Schrijf ja of nee.

abab ........ bb ........ b ........ bbb ........

**c.** Welke woorden accepteert deze automaat? Schrijf het op in één zin.

..................................................................................

**d.** Je wilt een automaat voor de woorden met precies 100 b's. Hoeveel laatjes heeft de tabel minstens? Leg uit waarom.

..................................................................................

**e.** Kan een automaat de woorden herkennen met evenveel a's als b's, van elke lengte? Schrijf op wat je denkt, ook als je het niet zeker weet.

..................................................................................

## Opdracht 6: één functie voor elke automaat (extra)

**a.** Schrijf een functie `accepteert(tabel, begin, eind, woord)` die alles als parameter krijgt. Test hem met de tabellen van opdracht 1, 2 en 5.

**b.** Laat de gebruiker met `input()` een woord intypen. Print `geaccepteerd` of `afgewezen`.

**c.** Bedenk een tabel met een eindtoestand, maar zo dat geen enkel woord wordt geaccepteerd. Test hem met je functie.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Leg je vinger op q1. Waar gaat de pijl met a heen, en waar de pijl met b?
- **Opdracht 1, hint 2.** Het laatje van q1 begint zo: `{"a": "q0",`.
- **Opdracht 2, hint 1.** Kijk per toestand welke pijlen er vertrekken.
- **Opdracht 2, hint 2.** Het laatje van q1 begint zo: `"q1": {"a": "q2",`.
- **Opdracht 3, hint 1.** Krijg je een foutmelding? Kijk naar de dubbele punten, de komma's en het inspringen.
- **Opdracht 3, hint 2.** Zet `tabel`, `begin` en `eind` boven de regel met `print`.
- **Opdracht 4, hint 1.** Kijk in het laatje van de toestand waar je bent. Staat de letter erin?
- **Opdracht 4, hint 2.** Bij abb: na a ben je in q1, na b in q2. Wat zit er in laatje q2?
- **Opdracht 5, hint 1.** Begin met drie cirkels en de beginpijl. Teken dan per laatje de pijlen.
- **Opdracht 5, hint 2.** Bij c: tel hoeveel b's je nodig hebt om in q2 te komen.
- **Opdracht 6, hint 1.** Zet `tabel`, `begin` en `eind` tussen de haakjes, vóór `woord`.
- **Opdracht 6, hint 2.** Bij c: moet er een pijl naar de eindtoestand gaan?
