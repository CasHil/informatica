# Werkblad E1.2: Processor en geheugen

Naam: ............................................  Klas: ..............

## Opdracht 1: jij bent de processor

Werk samen met je buur. Jullie zijn de processor (het onderdeel dat rekent), je docent is het geheugen. Het geheugen is een rij dichte kluisjes met een nummer. Je mag het geheugen alleen iets vragen; rekenen doe je zelf.

Tel de getallen in kluisje 0 tot en met 3 op en bewaar het totaal in kluisje 9.

**a.** Schrijf je vragen aan het geheugen op, in volgorde.

.................................................................................................

.................................................................................................

.................................................................................................

**b.** Hoeveel vragen had je nodig? ..........

> **De opdrachten.** `LEES 1 naar A`: haal de inhoud van adres 1 en zet die in A. `SCHRIJF A naar 3`: zet wat in A staat op adres 3; wat daar stond, is weg. `A = A + B`: de processor rekent zelf, het geheugen doet niets. A en B zijn de twee vakjes van de processor.

## Opdracht 2: voer het programma uit

Zo staat het geheugen aan het begin:

| adres | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **inhoud** | 4 | 9 | 2 | 0 | 8 | 1 | 5 | 3 |

```text
1  LEES 1 naar A
2  LEES 2 naar B
3  A = A + B
4  SCHRIJF A naar 3
5  LEES 0 naar B
6  A = A - B
7  SCHRIJF A naar 6
```

**a.** Vul per regel A en B in, en wat er in het geheugen verandert. Regel 1 is al ingevuld.

| regel | A | B | wat verandert er in het geheugen? |
| --- | --- | --- | --- |
| 1 | 9 | – | niets (alleen gelezen) |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |

**b.** Vul in hoe het geheugen er aan het eind uitziet.

| adres | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **inhoud** | | | | | | | | |

## Opdracht 3: welk onderdeel? (havo)

**a.** Schrijf bij elke situatie het onderdeel: **processor**, **werkgeheugen** of **opslag**.

| nr | situatie | onderdeel |
| --- | --- | --- |
| 1 | Je typt een alinea in Word, maar slaat nog niet op. Waar staat de alinea? | |
| 2 | Je zet je telefoon uit. De volgende dag staan je foto's er nog. Waar staan ze? | |
| 3 | 7 en 5 worden opgeteld. Wie doet dat? | |
| 4 | Je opent 30 tabbladen en de computer wordt traag. Wat zit er vol? | |
| 5 | Je start een spel dat in de opslag staat. Waar komt de kopie te staan die draait? | |

**b.** Een telefoon heeft "8 GB" en "128 GB". Welk getal is de opslag?

## Opdracht 4: een tweede programma

Zo staat het geheugen aan het begin:

| adres | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **inhoud** | 6 | 2 | 9 | 4 | 0 | 7 | 1 | 5 |

```text
1  LEES 0 naar A
2  LEES 2 naar B
3  A = A + B
4  SCHRIJF A naar 4
5  LEES 3 naar A
6  A = A + B
7  SCHRIJF A naar 5
```

**a.** Wat staat er in A en B na regel 7? A = ........  B = ........

**b.** Vul in hoe het geheugen er aan het eind uitziet.

| adres | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **inhoud** | | | | | | | | |

**c.** Welke twee getallen telt de processor op in regel 6? En waarom staat er in B dan nog 9?

**d.** Verander alleen regel 5, zodat er na afloop op adres 5 het getal 6 + 9 + 4 = 19 staat. Schrijf de nieuwe regel 5 op.

.................................................................................................

## Opdracht 5: twee getallen omwisselen (vwo)

**a.** Op adres 0 staat 3 en op adres 1 staat 8. Schrijf een programma dat de twee getallen omwisselt. Je mag A en B gebruiken.

.................................................................................................

.................................................................................................

**b.** Probeer het met alleen A, en gebruik van het geheugen alleen adres 0 en 1. Waarom lukt dat niet?

**c.** Waarom bestaat een computer niet alleen uit razendsnel werkgeheugen? Geef twee redenen. Gebruik de woorden *werkgeheugen* en *opslag*.

## Opdracht 6: het geheugen in Python

In Python kun je het geheugen nabouwen met een lijst. De index is het adres.

```python
geheugen = [4, 9, 2, 0, 8, 1, 5, 3]
a = geheugen[1]
b = geheugen[2]
a = a + b
geheugen[3] = a
b = geheugen[0]
a = a - b
geheugen[6] = a
print(geheugen)
```

**a.** Wat print dit programma? Schrijf eerst je voorspelling op.

..............................................

**b.** Typ het programma over en voer het uit. Waarom is de uitvoer hetzelfde als je antwoord bij opdracht 2?

**c.** Welke regel doet `LEES 2 naar B`? En welke `SCHRIJF A naar 6`? Tel de regels vanaf de bovenste.

**d.** Schrijf regel 5 tot en met 7 van opdracht 4 in Python. De lijst `geheugen` en de variabelen `a` en `b` bestaan al.
