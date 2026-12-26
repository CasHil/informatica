# Werkblad E1.2: Processor en geheugen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je ontdekt hoe een computer rekent en waar hij getallen bewaart.

## Opdracht 1: jij bent de processor

Werk samen met je buur. Jullie zijn de processor (het onderdeel dat rekent), je docent is het geheugen. Het geheugen is een rij dichte kluisjes met een nummer. Je mag het geheugen alleen iets vragen; rekenen doe je zelf.

Tel de getallen in kluisje 0 tot en met 3 op en bewaar het totaal in kluisje 9.

**a.** Schrijf je vragen aan het geheugen op, in volgorde.

.................................................................................................

.................................................................................................

.................................................................................................

**b.** Hoeveel vragen had je nodig? ..........

## Opdracht 2: voer het programma uit

> **De opdrachten.** `LEES 5 naar A`: haal de inhoud van adres 5 en zet die in A. `SCHRIJF A naar 7`: zet wat in A staat op adres 7; wat daar stond, is weg. `A = A + B`: de processor rekent zelf, het geheugen doet niets. A en B zijn de twee vakjes van de processor.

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

**a.** Vul per regel A en B in, en wat er in het geheugen verandert. Regel 1 is al ingevuld. Verandert A of B niet, schrijf dan het oude getal op.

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
| 4 | Je opent 30 tabbladen tegelijk. De computer wordt traag: er is bijna geen plek meer voor wat je nu gebruikt. Wat zit er vol? | |
| 5 | Je start een spel dat in de opslag staat. Waar komt de kopie te staan die draait? | |

**b.** Een telefoon heeft "8 GB" en "128 GB" (GB zegt hoeveel erin past). Welk getal is de opslag? ........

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

**c.** Welke twee getallen telt de processor op in regel 6? En waarom staat er in B dan nog 9? Schrijf twee zinnen.

.................................................................................................

**d.** Verander alleen regel 5, zodat er na afloop op adres 5 het getal 6 + 9 + 4 = 19 staat. Schrijf de nieuwe regel 5 op.

.................................................................................................

## Opdracht 5: twee getallen omwisselen (vwo)

**a.** Op adres 0 staat 3 en op adres 1 staat 8. Schrijf een programma dat de twee getallen omwisselt. Je mag A en B gebruiken.

.................................................................................................

.................................................................................................

**b.** Probeer het met alleen A, en gebruik van het geheugen alleen adres 0 en 1. Waarom lukt dat niet? Schrijf twee zinnen.

.................................................................................................

**c.** Werkgeheugen is per GB veel duurder dan opslag. Iemand bouwt een laptop met heel veel werkgeheugen en zonder opslag. Geef twee redenen waarom dat geen goed idee is. Gebruik de woorden *werkgeheugen* en *opslag*. Schrijf het op je eigen papier.

## Opdracht 6: het geheugen in Python

In Python kun je het geheugen nabouwen met een lijst. De index is het adres.

Zonder Python: doe a, c en d op papier.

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

**b.** Typ het programma over en voer het uit. Thuis geen Python? Doe dit op school. Waarom is de uitvoer hetzelfde als je antwoord bij opdracht 2?

**c.** Welke regel doet `LEES 2 naar B`? En welke `SCHRIJF A naar 6`? Tel de regels vanaf de bovenste.

**d.** Schrijf regel 5 tot en met 7 van opdracht 4 in Python. De lijst `geheugen` en de variabelen `a` en `b` bestaan al.

**e.** (extra) Wissel in Python `geheugen[0]` en `geheugen[1]` om zonder `a`, `b` of een derde vakje. Kan de processor dat ook met alleen A? Leg uit.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Hoe weet het geheugen welk kluisje je bedoelt?
- **Opdracht 1, hint 2.** Vraag eerst wat er in kluisje 0 zit. Vergeet niet dat je het totaal ook moet bewaren.
- **Opdracht 2, hint 1.** Bij LEES verandert alleen A of B. Bij welke opdracht verandert het geheugen?
- **Opdracht 2, hint 2.** Regel 2: kijk in de tabel bij adres 2. Dat getal komt in B, en A blijft gelijk.
- **Opdracht 3, hint 1.** Vraag bij elke situatie: wordt hier gerekend, even bewaard of blijvend bewaard?
- **Opdracht 3, hint 2.** Wat niet is opgeslagen, verdwijnt als de stroom uitvalt. Welk onderdeel is dat?
- **Opdracht 4, hint 1.** Werk regel voor regel en schrijf A en B na elke regel op.
- **Opdracht 4, hint 2.** Bij d: welk getal wil je in A houden, en welk getal moet in B komen?
- **Opdracht 5, hint 1.** Wat gebeurt er met de 8 als je meteen de 3 op adres 1 schrijft?
- **Opdracht 5, hint 2.** Lees eerst beide getallen. Schrijf daarna pas.
- **Opdracht 6, hint 1.** Vergelijk elke Python-regel met een regel van opdracht 2. Het nummer tussen `[ ]` is het adres.
- **Opdracht 6, hint 2.** Bij e: zet eerst de som van de twee getallen in `geheugen[0]`.
