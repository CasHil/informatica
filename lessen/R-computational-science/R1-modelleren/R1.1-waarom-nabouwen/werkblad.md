# Werkblad R1.1: Een vijver nabouwen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Het vijvermodel uit de les:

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

Elk jaar komt er groei bij en gaat de vangst eraf. Het nieuwe aantal wordt altijd uit het aantal van het jaar ervoor gemaakt.

## Opdracht 1: een andere vijver (samen)

Vijver B: `vissen = 200`, `groei = 0.1`, `vangst = 10`. Vul de tabel in. Jaar 1 doen we samen.

| jaar | groei (0,1 maal het aantal) | nieuw aantal vissen |
| --- | --- | --- |
| 0 | | 200 |
| 1 | | |
| 2 | | |
| 3 | | |

Extra (wie klaar is): jaar 4 en jaar 5.

## Opdracht 2: de kassa

Een supermarkt wil weten hoe lang de rij bij de kassa wordt. Het model: elke minuut komen er 3 klanten bij de rij en de kassa verwerkt er 2. Er staan nu 4 mensen in de rij.

**a.** Hoeveel mensen staan er na 1, 2 en 3 minuten in de rij?

**b.** Noem twee aannames van dit model.

**c.** (vwo) Welke getallen zijn de instellingen van dit model? Welke instelling verander je zodat de rij niet langer wordt? En waarom is de uitkomst na 60 minuten onrealistisch?

## Opdracht 3: wat als? (vijver uit de les)

**a.** Vangst 30 en het begin is 100 vissen in plaats van 150. Reken twee jaar uit. Gaat het aantal omhoog, omlaag of blijft het gelijk?

**b.** (vwo) Bij 150 vissen en vangst 30 blijft het aantal gelijk. Hoeveel vangst houdt 100 vissen gelijk? Leg uit hoe je dat zonder rekenen kunt zien.

## Opdracht 4: draai het zelf (huiswerk, computer, ongeveer 15 minuten)

**a.** (schrijven) Typ het programma bovenaan over en draai het. Klopt de uitvoer met de les?

**b.** (traceren) Verander alleen `vangst` in 30. Wat print het programma? Voorspel eerst.

**c.** (traceren) Zet vangst weer op 40 en verander alleen `groei` in 0.3. Is de vijver nog leeg na 8 jaar? Voorspel eerst en kijk dan naar het laatste getal.

**d.** (traceren) Zet `vissen` op 100 en `vangst` op 30. Klopt dat met je antwoord bij opdracht 3a?

## Opdracht 5: een grens (vwo, huiswerk, ongeveer 15 minuten)

Met vangst 20 groeit de vijver in het model oneindig. Dat is een aanname die niet klopt. Zet na regel 6 deze twee regels (ze horen in de lus, net zo ver ingesprongen als regel 6):

```python
    if vissen > 300:
        vissen = 300
```

**a.** (uitleggen) Welke aanname maak je hiermee?

**b.** (traceren) Draai het programma met vangst 20. Wat gebeurt er nu met het aantal vissen? Hoe zie je dat het model bijgewerkt is?

**c.** Is 300 een goede grens voor een echte vijver? Wat zou je moeten weten om dat te kiezen?

## Opdracht 6: extra

Bedenk een situatie uit je eigen leven of een ander schoolvak waar je iets niet echt kunt proberen, maar wel kunt nabouwen. Schrijf op: wat is je vraag, wat moet er in je model, en wat laat je weg?
