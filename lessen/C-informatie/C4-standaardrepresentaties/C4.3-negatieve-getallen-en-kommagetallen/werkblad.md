# Werkblad C4.3: Negatieve getallen en kommagetallen in de computer

Naam: ............................................  Klas: ..............

> **Zo werkt een byte met min-teken.** De plekken zijn **-128**, 64, 32, 16, 8, 4, 2 en 1. Staat er vooraan een 1, dan telt -128 mee. Een negatief getal schrijf je in drie stappen: schrijf het getal zonder min-teken als byte, draai alle bits om en tel er 1 bij.

## Opdracht 1: lees en schrijf een byte

**a.** Welk getal is 11111110?

**b.** Welk getal is 10110000?

**c.** Schrijf -20 als byte.

20 als byte: ........  Omgedraaid: ........  Plus 1: ........

**d.** Lees je antwoord bij c terug. Komt er -20 uit?

## Opdracht 2: omzetten

**a.** Welk getal is elke byte?

1. 00000111
2. 10000000
3. 11111111
4. 11100111

**b.** Schrijf als byte.

| getal | zonder min-teken | omgedraaid | plus 1 |
| --- | --- | --- | --- |
| -1 | | | |
| -9 | | | |
| -100 | | | |
| 100 | | | |

**c.** Wat is het kleinste getal dat in één byte past? En het grootste? Schrijf ze ook als bits.

**d.** Een teller staat op 01111111 (127) en telt 1 op. Welk getal staat er daarna in de teller?

## Opdracht 3: maak kommagetallen met kaarten

> **Kaarten achter de komma.** Elke kaart is de helft van de kaart ervoor.
>
> | 1/2 | 1/4 | 1/8 | 1/16 | 1/32 | 1/64 | 1/128 | 1/256 |
> | --- | --- | --- | --- | --- | --- | --- | --- |
> | 0,5 | 0,25 | 0,125 | 0,0625 | 0,03125 | 0,015625 | 0,0078125 | 0,00390625 |

**a.** Welke kaarten leg je open voor 0,75? En voor 0,625?

**b.** Kom met deze acht kaarten zo dicht mogelijk bij 0,3. Welke waarde krijg je?

**c.** Hoe groot is het verschil met 0,3?

**d.** Leg in één zin uit waarom 0,75 wel precies lukt en 0,3 niet.

## Opdracht 4: wanneer past een getal precies? (havo)

**a.** Kruis aan welke getallen je precies kunt maken met de kaarten.

- [ ] 0,5
- [ ] 0,2
- [ ] 0,375
- [ ] 0,1
- [ ] 0,625
- [ ] 0,9

**b.** Schrijf de getallen die wel passen als breuk, bijvoorbeeld 0,375 = 3/8. Wat valt op aan het getal onder de streep?

**c.** Welke kaarten leg je open voor 0,6875? Dat is 11/16.

## Opdracht 5: kommagetallen veilig vergelijken

**a.** Is elke regel `True` of `False`? Voorspel zonder Python.

```python
print(0.5 + 0.25 == 0.75)
print(0.1 + 0.2 == 0.3)
print(round(0.1 + 0.2, 2) == 0.3)
print(abs(0.1 + 0.2 - 0.3) < 0.000001)   # alleen vwo
```

`abs(x)` haalt het min-teken weg. De vierde regel kijkt dus of het verschil tussen de twee getallen heel klein is.

**b.** Schrijf een regel Python die met `round()` controleert of `0.1 * 3` gelijk is aan `0.3`.

**c.** (vwo) Schrijf dezelfde controle met `abs()`.

**d.** Een webshop rekent bedragen in euro's als kommagetal: `0.10 + 0.20`. Leg uit waarom dat mis kan gaan.

**e.** Hoe kan de webshop beter rekenen? Geef een voorbeeld met centen.

## Opdracht 6: waarom werkt het? (vwo)

**a.** Tel 00000101 (5) en 11111011 (-5) onder elkaar op. Wat gebeurt er met de negende bit?

**b.** Leg uit waarom "alle bits omdraaien en er 1 bijtellen" altijd het getal met een min-teken geeft. Gebruik dit: een getal plus datzelfde getal met alle bits omgedraaid is 11111111, dat is 255.

**c.** Van welk getal tot welk getal loopt een getal met min-teken in 16 bits? En in 32 bits? Schrijf het met machten van 2.

**d.** Zet 0,1 om naar bits. Verdubbel steeds wat er achter de komma staat. Staat er daarna een 1 voor de komma, dan is de bit 1 en haal je die 1 weg. Anders is de bit 0. Vul de tabel in. Welk patroon zie je?

| stap | begin | verdubbeld | bit |
| --- | --- | --- | --- |
| 1 | 0,1 | 0,2 | 0 |
| 2 | 0,2 | 0,4 | 0 |
| 3 | 0,4 | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |
| 8 | | | |
| 9 | | | |
| 10 | | | |

## Opdracht 7: controleer met Python

**a.** Draai deze drie regels. `".20f"` laat 20 cijfers achter de komma zien. Welk getal bewaart Python precies?

```python
print(format(0.1, ".20f"))
print(format(0.5, ".20f"))
print(format(0.3, ".20f"))
```

**b.** Voorspel wat deze regels printen. Draai ze daarna.

```python
print(0.1 * 3)
print(1.1 + 2.2)
print(0.5 * 3)
```

**c.** Schrijf een functie `bijna_gelijk(a, b)` die `True` teruggeeft als het verschil tussen a en b kleiner is dan 0.000001. Test hem met `0.1 + 0.2` en `0.3`.
