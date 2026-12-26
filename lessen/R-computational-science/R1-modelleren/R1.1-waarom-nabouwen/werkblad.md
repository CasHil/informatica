# Werkblad R1.1: Modellen en simulaties: de werkelijkheid nabouwen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat de computer vooruit rekenen en je zegt wat hij daarbij aanneemt.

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

1. ........................................
2. ........................................

**c.** (vwo) Welke instelling verander je, zodat de rij niet langer wordt? Welke waarde geef je die instelling?

Instelling: ........................ Waarde: ........

**d.** (vwo) Hoeveel mensen staan er volgens het model na 60 minuten in de rij? Waarom klopt dat niet in het echt?

Aantal: ........ Waarom niet: ..................................................

## Opdracht 3: wat als de vijver kleiner begint?

De vijver begint nu met 100 vissen. De groei is 0,2 en de vangst is 30.

**a.** Vul de tabel in.

| jaar | groei (0,2 × het aantal) | aantal vissen |
| --- | --- | --- |
| 0 | | 100 |
| 1 | | |
| 2 | | |

**b.** Schrijf op: gaat het aantal vissen omhoog, omlaag of blijft het gelijk?

Het aantal: ........................

## Opdracht 4: wanneer blijft het gelijk? (vwo)

Met 150 vissen, groei 0,2 en vangst 30 blijft het aantal precies 150.

**a.** Bij welke vangst blijven 100 vissen precies 100?

Vangst: ........

**b.** Leg uit hoe je dat ziet zonder jaren uit te rekenen.

..................................................................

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

**a.** Typ het programma over en draai het. Schrijf op in welk jaar de vijver leeg is: ........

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

Bedenk een situatie die je niet echt kunt uitproberen, maar wel kunt nabouwen. Kies uit je eigen leven of uit een ander vak. 
**a.** Schrijf op wat je vraag is, wat er in je model zit en wat je weglaat.

..................................................................

**b.** Bestaat er iets in jouw lijst 'weglaten' dat het antwoord kan omdraaien? Leg uit.

..................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Welk aantal vissen gebruik je om de groei van dit jaar te berekenen?
- **Opdracht 1, hint 2.** Bij jaar 1 reken je eerst 0,1 × 200 uit. Tel dat bij 200 op en haal de vangst eraf.
- **Opdracht 2, hint 1.** Kijk naar één minuut. Wat komt erbij en wat gaat eraf?
- **Opdracht 2, hint 2.** Een aanname is iets wat het model als waar neemt. Kijk in de eerste twee zinnen naar de vaste getallen.
- **Opdracht 3, hint 1.** Reken de groei uit met het aantal van het jaar ervoor.
- **Opdracht 3, hint 2.** Jaar 1 begint zo: 0,2 × 100.
- **Opdracht 4, hint 1.** Hoeveel vissen komen er in één jaar bij als je er 100 hebt?
- **Opdracht 4, hint 2.** Reken bij 150 vissen uit hoeveel er in één jaar bijkomen. Kijk dan naar de vangst.
- **Opdracht 5, hint 1.** Krijg je een foutmelding? Kijk naar de dubbele punt en het inspringen.
- **Opdracht 6, hint 1.** Lees de twee nieuwe regels hardop. Wat gebeurt er als er meer dan 300 vissen zijn?
- **Opdracht 7, hint 1.** Denk aan iets wat te lang duurt, te duur is of niet terug te draaien is.
