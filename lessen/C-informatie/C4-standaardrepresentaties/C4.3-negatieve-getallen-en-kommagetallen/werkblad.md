# Werkblad C4.3: Negatieve getallen en kommagetallen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Deel 1: negatieve getallen in een byte

In dit werkblad hebben alle bytes acht bits. De plekken zijn **-128**, 64, 32, 16, 8, 4, 2, 1. Staat er vooraan een 1, dan telt -128 mee.

## Opdracht 1: samen lezen en schrijven

**a.** Welk getal is 11111110?

**b.** Welk getal is 10110000?

**c.** Schrijf -20 als byte. Doe het in drie stappen: 20 gewoon, alle bits omdraaien, er 1 bijtellen. Lees je antwoord terug.

## Opdracht 2: omzetten (havo en vwo)

**a.** Welk getal is elke byte?

1. 00000111
2. 10000000
3. 11111111
4. 11100111

**b.** Schrijf als byte:

1. -1
2. -9
3. -100
4. 100

**c.** Wat is het kleinste en wat is het grootste getal dat in één byte past? Schrijf ze ook als bits.

**d.** Een teller staat op 01111111 (127) en telt 1 op. Wat staat er daarna in de teller? Welk getal is dat? Wat is er met het getal gebeurd?

## Deel 2: kommagetallen

## Opdracht 3: kommagetallen met kaarten

De kaarten hebben een half, een kwart, een achtste, een zestiende, enzovoort. Elke kaart is de helft van de kaart ervoor.

**a.** Welke kaarten zet je open voor 0,75? En voor 0,625?

**b.** Probeer 0,3 te maken met acht kaarten (tot en met 1/256). Welke waarde kom je het dichtst bij, en hoe groot is het verschil?

**c.** Waarom lukt 0,75 precies en 0,3 niet? Schrijf één zin.

## Opdracht 4: wanneer past een getal precies? (havo)

**a.** Welke van deze getallen kun je precies maken met kaarten van een half, kwart, achtste en zestiende (en kleiner)? Kruis aan.

- [ ] 0,5
- [ ] 0,2
- [ ] 0,375
- [ ] 0,1
- [ ] 0,625
- [ ] 0,9

**b.** Welke breuken zie je terug bij de getallen die wel passen? Kijk naar wat onder de streep staat als je er een breuk van maakt (0,375 is 3/8).

**c.** (huiswerk) Welke kaarten zet je open om 0,6875 precies te maken? Gebruik de kaarten van een half tot en met een zestiende. Tip: 0,6875 is 11/16.

## Opdracht 5: veilig vergelijken (havo en vwo)

**a.** (traceren) Voorspel zonder Python of het `True` of `False` is:

```python
print(0.5 + 0.25 == 0.75)
print(0.1 + 0.2 == 0.3)
print(round(0.1 + 0.2, 2) == 0.3)
print(abs(0.1 + 0.2 - 0.3) < 0.000001)   # alleen vwo
```

`abs(x)` geeft x zonder min-teken, dus het verschil tussen twee getallen. De vierde regel kijkt of dat verschil heel klein is: een marge.

**b.** (schrijven) Schrijf een regel Python die veilig controleert of `0.1 * 3` gelijk is aan `0.3`. (Vwo: schrijf ook een versie met een marge.)

**c.** (uitleggen) Een webshop rekent met bedragen in euro's als kommagetal: 0.10 plus 0.20. Waarom kan dat misgaan? Wat is een beter idee? Geef een voorbeeld met centen.

## Opdracht 6: waarom werkt dit? (vwo)

**a.** Laat zien dat 5 + (-5) gelijk is aan 0 in een byte. Tel 00000101 en 11111011 op en laat zien wat er met de negende bit gebeurt.

**b.** Leg uit waarom "alle bits omdraaien en er 1 bijtellen" altijd het getal met een min-teken geeft. Hint: n plus alle bits omgedraaid van n is 11111111, dat is 255.

**c.** Hoe groot is het bereik van een getal met 16 bits met min-teken? En met 32 bits? Schrijf het als macht van 2.

**d.** Zet 0,1 om naar bits met herhaald verdubbelen. Verdubbel steeds het deel achter de komma; komt er een 1 of meer voor de komma, schrijf dan een 1 op en haal die 1 weg. Begin met 0,1: 0,2 (0), 0,4 (0), 0,8 (0), 1,6 (1), ... Doe tien stappen en zoek het patroon. (Reken met breuken of met een rekenmachine; let op afrondingen.)

## Opdracht 7: Python laat het zien (huiswerk, computer nodig)

**a.** (uitleggen) Draai: `print(format(0.1, ".20f"))`, `print(format(0.5, ".20f"))` en `print(format(0.3, ".20f"))`. Welk getal is precies en welke niet? Hoe past dat bij opdracht 4a?

**b.** (traceren) Voorspel en draai: `print(0.1 * 3)`, `print(1.1 + 2.2)` en `print(0.5 * 3)`.

**c.** (schrijven) Schrijf een functie `bijna_gelijk(a, b)` die `True` teruggeeft als het verschil van a en b kleiner is dan 0.000001. Test met `0.1 + 0.2` en `0.3`.

## Opdracht 8: extra, een teller die omklapt

Een spel bewaart de score in één byte met min-teken. De score begint op 120 en gaat per ronde 5 omhoog. Wat is de score na 1, 2 en 3 rondes? Wat gaat er mis? Wat zou je anders kunnen doen?
