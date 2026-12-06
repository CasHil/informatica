# Werkblad B3.4: Van automaat naar programma

Naam: ............................................  Klas: ..............

Dit is de functie uit de les. Hij werkt voor elke automaat; alleen `tabel`, `begin` en `eind` verschillen.

```python
def accepteert(woord):
    toestand = begin
    for symbool in woord:
        if symbool not in tabel[toestand]:
            return False
        toestand = tabel[toestand][symbool]
    return toestand in eind
```

Een laatje in de tabel is de toestand waar je vertrekt. Daarin staat per symbool de toestand waar je heen gaat.

## Opdracht 1: samen (even aantal a's)

Deze automaat accepteert woorden met een even aantal a's. Je kent hem uit de vorige les: q0 heette daar even en q1 oneven. q0 is de begintoestand en ook de eindtoestand.

![Automaat met q0 en q1: a wisselt van toestand, b blijft](afb/even-a.svg)

**a.** Het laatje van q0 doen we samen: `"q0": {"a": "q1", "b": "q0"},`

**b.** Schrijf het laatje van q1 op. Kijk naar de pijlen die uit q1 vertrekken.

`"q1": ..................................................................,`

**c.** Maak de drie regels af.

```python
tabel = {
    "q0": {"a": "q1", "b": "q0"},
    ..............................................,
}
begin = "........"
eind = [........]
```

**d.** Voorspel `accepteert("abaa")`. Vul de spoortabel in. Het begin is al gedaan.

| symbool | toestand voor | toestand na |
| --- | --- | --- |
| a | q0 | q1 |
| b | q1 | |
| a | | |
| a | | |

Is het woord geaccepteerd? Schrijf op: `True` of `False`: ........

## Opdracht 2: papier (bevat ba)

Deze automaat accepteert woorden waarin ergens `ba` staat. Begin q0, eind q2.

![Automaat met q0, q1 en q2: ba levert een eindtoestand op](afb/bevat-ba.svg)

**a.** Schrijf de tabel, `begin` en `eind` op. Elke toestand heeft hier voor a en b een pijl.

```python
tabel = {
    ..........................................................,
    ..........................................................,
    ..........................................................,
}
begin = "........"
eind = [........]
```

**b.** Volg het woord **aabba** door de tabel. Schrijf de toestand na elk symbool op: q0, ........ Is het geaccepteerd?

**c.** Volg het woord **abab** op dezelfde manier. Is het geaccepteerd?

**d.** In welke toestand kom je zodra `ba` is voorgekomen? Wat doen a en b daarna? Waarom moet dat zo?

## Opdracht 3: computer

**a.** Typ de functie hierboven over in je editor, met deze tabel (de automaat "eindigt op ab" van de les):

```python
tabel = {
    "q0": {"a": "q1", "b": "q0"},
    "q1": {"a": "q1", "b": "q2"},
    "q2": {"a": "q1", "b": "q0"},
}
begin = "q0"
eind = ["q2"]
```

**b.** Voorspel eerst, draai dan. Gebruik `print(accepteert("ab"))` en zo verder.

| woord | mijn voorspelling | uitkomst |
| --- | --- | --- |
| ab | | |
| aab | | |
| abb | | |
| ba | | |
| abaab | | |
| (leeg woord, `""`) | | |

**c.** Vervang `tabel`, `begin` en `eind` door die van opdracht 2 en test vier woorden. Laat de functie ongemoeid. Klopt het met je antwoorden van 2b en 2c?

## Opdracht 4: geen pijl (huiswerk)

Deze automaat accepteert alleen het woord `ab`. Veel pijlen ontbreken, en `q2` heeft een leeg laatje. Afspraak uit de les: is er geen pijl, dan zit de automaat vast en is het woord afgewezen.

```python
tabel = {"q0": {"a": "q1"}, "q1": {"b": "q2"}, "q2": {}}
begin = "q0"
eind = ["q2"]
```

**a.** Voorspel zonder te draaien: `accepteert("ab")`, `accepteert("a")`, `accepteert("abb")`, `accepteert("ba")`.

**b.** Draai ze. Klopt het?

**c.** Haal in de functie de twee regels met `if` en `return False` weg. Draai `accepteert("ba")`. Welke foutmelding krijg je? Welke sleutel kon Python niet vinden?

**d.** Zet de regels terug. Leg in één zin uit wat die twee regels doen.

## Opdracht 5: terug van tabel naar tekening (vwo)

```python
tabel = {
    "q0": {"a": "q0", "b": "q1"},
    "q1": {"a": "q1", "b": "q2"},
    "q2": {"a": "q2"},
}
begin = "q0"
eind = ["q2"]
```

**a.** Teken de automaat. Let op: q2 heeft geen pijl voor b.

**b.** Welke woorden accepteert hij? Test `abab`, `bb`, `b` en `bbb` en formuleer het in één zin.

**c.** Je wilt een automaat die woorden accepteert met precies 100 b's. Hoeveel laatjes heeft de tabel dan minstens? Leg uit.

**d.** Kun je ook een automaat maken voor "evenveel a's als b's", voor woorden van elke lengte? Schrijf op wat je denkt, ook als je het niet zeker weet. Daar kijken we in B3.5 naar.

## Opdracht 6: extra

Schrijf één functie `accepteert(tabel, begin, eind, woord)` die alles als parameter krijgt, zodat je hem met elke automaat kunt aanroepen. Test hem met de tabellen van opdracht 1, 2 en 5. Laat daarna de gebruiker met `input()` een woord intypen en print `geaccepteerd` of `afgewezen`.
