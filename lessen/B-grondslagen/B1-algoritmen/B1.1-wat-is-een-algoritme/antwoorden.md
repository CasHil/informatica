# Antwoorden B1.1: Wat is een algoritme?

## Opdracht 1

(T1) Wisselgeld voor 190 cent.

| | nog terug | munt in de hand | past hij? | gegeven |
| --- | --- | --- | --- | --- |
| 1 | 190 | 200 | nee | |
| 2 | 190 | 100 | ja | 100 |
| 3 | 90 | 100 | nee | |
| 4 | 90 | 50 | ja | 50 |
| 5 | 40 | 50 | nee | |
| 6 | 40 | 20 | ja | 20 |
| 7 | 20 | 20 | ja | 20 |

Daarna moet er niets meer terug (0): het algoritme stopt. Regel 8 blijft leeg.

Uitvoer: **100, 50, 20, 20** (vier munten).

Veelgemaakte fouten:

- 100, 50, 20, 10: na een munt die paste meteen naar de volgende munt. Dezelfde munt mag je opnieuw proberen (regel 7).
- Een regel "200, ja": niet gekeken of de munt past.
- Regel 3 overgeslagen: na 100 meteen 50 genomen. Dat geeft dezelfde uitvoer, maar het algoritme probeert 100 eerst nog een keer. Geef het goed, maar wijs erop.

## Opdracht 2

| | algoritme? | welke eis mist? | invoer waarbij het misgaat |
| --- | --- | --- | --- |
| a (T1) | nee | werkt niet voor elke invoer | elke lijst waarin het grootste getal niet vooraan staat, bijvoorbeeld 3, 8 (uitvoer 3, moet 8 zijn) |
| b (T1) | nee | stopt niet | er is geen invoer; het gaat altijd mis: 1, 3, 5, 7, 9, 11, ... Je komt nooit precies op 10 |
| c (T2) | nee | niet precies | "rondslingeren" en "opruimen" kun je op veel manieren uitvoeren. Elke kamer is goed als voorbeeld |
| d (T2) | ja | | geen: voor elk heel getal geeft het het goede antwoord en het stopt na één stap |

Bij b mag een leerling ook zeggen "werkt niet": dat klopt, maar het precieze probleem is dat het nooit stopt. Bij d kan een vwo-leerling opmerken dat 2,5 geen goed antwoord krijgt. Dat is waar: 2,5 is geen heel getal en dus ongeldige invoer. Het algoritme belooft alleen iets voor hele getallen.

## Opdracht 3

**a.** (T1)

| ronde | a | b |
| --- | --- | --- |
| start | 12 | 18 |
| 1 | 12 | 6 |
| 2 | 6 | 6 |

Na ronde 2 zijn `a` en `b` gelijk: het algoritme stopt. Ronde 3 blijft leeg. Uitvoer: **6**.

**b.** (T1)

| ronde | a | b |
| --- | --- | --- |
| start | 21 | 15 |
| 1 | 6 | 15 |
| 2 | 6 | 9 |
| 3 | 6 | 3 |
| 4 | 3 | 3 |

Uitvoer: **3**.

**c.** (T2) 5 − 0 = 5, dus `b` blijft 5 en `a` blijft 0. Er verandert niets, het algoritme stopt nooit. De eis "het stopt altijd" gaat mis. Daarom staat bij de invoer dat beide getallen groter dan 0 moeten zijn: 0 is ongeldige invoer, en daarvoor belooft het algoritme niets.

**d.** (I) 24 en 9 geeft 3; 35 en 14 geeft 7. Het algoritme geeft het grootste getal waardoor `a` en `b` allebei deelbaar zijn (de grootste gemene deler). Het is een van de oudste algoritmen die we kennen: het staat al bij Euclides, ruim 2000 jaar geleden.

**e.** (T2) Pseudocode:

```text
invoer: a, b
ZOLANG a ≠ b
    ALS a > b
        a ← a − b
    ANDERS
        b ← b − a
uitvoer: a
```

Eigen woorden zijn goed ("a wordt a min b", "zolang a en b niet gelijk zijn"), als elke stap precies is en de herhaling een stopvoorwaarde heeft. Flowchart: begin, parallellogram "invoer: a, b", ruit "a ≠ b ?". Ja: ruit "a > b ?"; ja: rechthoek "a ← a − b"; nee: rechthoek "b ← b − a"; beide pijlen gaan terug naar de eerste ruit. Nee (dus a = b): parallellogram "uitvoer: a", einde. Let op bij het nakijken: een ruit heeft twee uitgaande pijlen met "ja" en "nee" erbij; de herhaling is een pijl die terugloopt naar de ruit, geen aparte vorm. Veelgemaakte fouten: een rechthoek in plaats van een ruit voor de vraag, en een flowchart zonder pijl terug (dan is er geen herhaling).

## Opdracht 4

**a.** (T1)

| stap in woorden | regel(s) |
| --- | --- |
| 1. Neem de grootste munt. | 4 (en 2: de lijst staat van groot naar klein, dus index 0 is de grootste) |
| 2. Zolang er nog iets terug moet: | 5 |
| 3. Past de munt? Geef hem en trek hem af. | 6, 7 en 8 |
| 4. Past hij niet? Neem de volgende munt. | 9 en 10 |
| de uitvoer | 11 |

Regel 3 (`terug = []`) hoort bij geen stap: dat is het lege bakje waarin de uitvoer komt. Zet een leerling hem bij stap 1 of bij de uitvoer, dan rekenen we dat goed.

**b.** (T1)

```text
[50, 10, 5]
[200, 20, 20, 5]
```

**c.** (T2) Bij 3 cent past geen enkele munt. `i` wordt 1, 2, 3, 4, 5 en dan 6. Bij de volgende ronde vraagt regel 6 om `munten[6]`, en die bestaat niet: de lijst heeft indexen 0 tot en met 5. Python stopt met

```text
IndexError: list index out of range
```

3 is ongeldige invoer: het algoritme belooft alleen iets voor veelvouden van 5. In woorden staat er bij stap 4 "neem de volgende munt", maar er is geen volgende munt.

**d.** (T1) `wisselgeld(0)` geeft `[]`: de lus begint niet eens, er hoeft niets terug. Dat is een randgeval dat goed gaat. `wisselgeld(5)` geeft `[5]`, na vijf munten die niet passen.

**e.** (T1) De gaten, in volgorde: `bedrag > 0`, `≤`, `bedrag − munten[i]` en `ANDERS`. De ruit "past de munt?" hoort bij de regel `ALS munten[i] ≤ bedrag`. Het vierkant op de nee-tak hoort bij `ANDERS` met `i ← i + 1`: "neem de volgende munt". Veelgemaakte fout: `<` in plaats van `≤` (dan past een munt van precies het bedrag niet) of het aftrekken vergeten.

## Opdracht 5

**a.** (T2) `[4, 1, 1]`: 4 past (nog 2), 4 past niet, 3 past niet, 1 past (nog 1), 1 past (nog 0).

**b.** (T2) Ja, met twee munten: 3 en 3.

**c.** (I) Het algoritme is precies en stopt altijd (het bedrag wordt bij elke gegeven munt kleiner, en er is een munt van 1). Het geeft ook altijd het goede bedrag terug. Maar het probleem was "met zo weinig mogelijk munten", en daarvoor geeft het niet voor elke invoer de goede uitvoer: bij 6 cent zijn het er drie in plaats van twee. Met deze munten is het dus geen goed algoritme voor dit probleem. Met de euromunten gaat het wel altijd goed; dat bewijzen valt buiten deze les (in B1.8 gaat het over bewijzen dat een algoritme klopt).

**d.** (T2) Eén mogelijke oplossing:

```python
def aftrekken(a, b):
    while a != b:
        if a > b:
            a = a - b
        else:
            b = b - a
    return a

print(aftrekken(12, 18))
print(aftrekken(7, 7))
```

Uitvoer: `6` en `7`. Bij twee gelijke getallen begint de lus niet en is de uitvoer meteen `a`.

## Opdracht 6

Eigen antwoorden. Voorbeelden:

**a.** (T2) Welke video's je eerder afkeek, hoe lang je naar een video keek, wat je liket, wat mensen die op jou lijken bekijken, het tijdstip.

**b.** (T1) De volgende video (of een rij video's).

**c.** (I) De invoer is enorm en verandert steeds. Je ziet de stappen niet en je weet niet wat "de goede uitvoer" is volgens de makers. Je kunt het dus niet sporen of testen zoals in deze les.

## Exit-ticket

1. (T1) Doel 1. Nee. Het stopt nooit: 50, 47, 44, ..., 5, 2, −1, ... Op 0 kom je niet uit, want 50 is geen veelvoud van 3. Veelgemaakte antwoorden: "ja, het stopt bij 0" (de leerling leest "stop als je op 0 uitkomt" als een garantie en rekent niet door) en "nee, het is niet precies" (een andere eis genoemd: de stappen zelf zijn wel precies).
2. (T1) Doel 2. 100, 50, 10. Veelgemaakte antwoorden: 100, 20, 20, 20 (de grootste munt die past, 50, overgeslagen) en 100, 50, 20 (niet gecontroleerd of 20 past: dat is te veel).
3. Eigen antwoord, geen label. Gebruik deze antwoorden voor de start van B1.2.
