# Werkblad R1.1: Modellen en simulaties: de werkelijkheid nabouwen

Naam: ............................................  Klas: ..............

> **Zo reken je één jaar uit.** Nieuw aantal = oud aantal + groei × oud aantal − vangst. Voorbeeld met 150 vissen, groei 0,2 en vangst 40: 150 + 0,2 × 150 − 40 = 140.

## Opdracht 1: reken een andere vijver uit

Vijver B begint met 200 vissen. De groei is 0,1 en de vangst is 10.

Vul de tabel in tot en met jaar 3. Klaar? Ga door tot en met jaar 5.

| jaar | groei (0,1 × het aantal) | aantal vissen |
| --- | --- | --- |
| 0 | | 200 |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |

## Opdracht 2: de rij bij de kassa

Elke minuut komen er 3 klanten bij de rij, en de kassa helpt er 2. Nu staan er 4 mensen in de rij.

**a.** Vul de tabel in.

| minuut | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| **mensen in de rij** | 4 | | | |

**b.** Noem twee aannames van dit model.

**c.** (vwo) Welke instelling verander je, zodat de rij niet langer wordt? Welke waarde geef je die instelling?

**d.** (vwo) Hoeveel mensen staan er volgens het model na 60 minuten in de rij? Waarom klopt dat niet in het echt?

## Opdracht 3: wat als de vijver kleiner begint?

De vijver begint nu met 100 vissen. De groei is 0,2 en de vangst is 30.

**a.** Vul de tabel in.

| jaar | groei (0,2 × het aantal) | aantal vissen |
| --- | --- | --- |
| 0 | | 100 |
| 1 | | |
| 2 | | |

**b.** Gaat het aantal vissen omhoog, omlaag of blijft het gelijk?

## Opdracht 4: wanneer blijft het gelijk? (vwo)

Met 150 vissen, groei 0,2 en vangst 30 blijft het aantal precies 150.

**a.** Bij welke vangst blijven 100 vissen precies 100?

**b.** Leg uit hoe je dat ziet zonder jaren uit te rekenen.

## Opdracht 5: draai het vijverprogramma

```python
vissen = 150
groei = 0.2
vangst = 40
jaar = 0
while vissen > 0 and jaar < 20:
    vissen = vissen + groei * vissen - vangst
    jaar = jaar + 1
    print(jaar, round(vissen))
```

**a.** Typ het programma over en draai het. In welk jaar is de vijver leeg?

**b.** Verander alleen `vangst` in `30`. Voorspel eerst wat het programma print. Draai het daarna.

**c.** Zet `vangst` terug op `40` en verander `groei` in `0.3`. Voorspel eerst: is de vijver na 8 jaar leeg? Draai het daarna.

**d.** Zet `groei` terug op `0.2`, `vissen` op `100` en `vangst` op `30`. Klopt de uitvoer met je tabel bij opdracht 3?

## Opdracht 6: geef de vijver een grens (vwo)

Met vangst 20 groeit het aantal vissen in het model steeds harder: na 20 jaar zijn het er 2017. Zet deze twee regels in het programma van opdracht 5, direct onder `vissen = vissen + groei * vissen - vangst` en even ver ingesprongen:

```python
    if vissen > 300:
        vissen = 300
```

**a.** Welke aanname voeg je hiermee aan het model toe?

**b.** Zet `vissen` op `150`, `groei` op `0.2` en `vangst` op `20` en draai het programma. Wat gebeurt er nu met het aantal vissen?

**c.** Wat moet je over een echte vijver weten om een goede grens te kiezen?

## Opdracht 7: bedenk zelf een model (extra)

Bedenk een situatie die je niet echt kunt uitproberen, maar wel kunt nabouwen. Kies uit je eigen leven of uit een ander vak. Schrijf op wat je vraag is, wat er in je model zit en wat je weglaat.
