# Werkblad E1.2: Processor en geheugen

Naam: ............................................  Klas: ..............

Je kent drie lagen: fysieke laag, logische laag, toepassingslaag. Vandaag zitten we in de fysieke laag.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: jij bent de processor (samen met je buurman of buurvrouw)

Het geheugen is een rij dichte kluisjes met een nummer. Je mag alleen vragen stellen aan het geheugen. Rekenen doe je zelf.

**Opdracht:** tel de getallen in kluisje 0 tot en met 3 op en bewaar het totaal in kluisje 9.

Schrijf je vragen aan het geheugen op, in volgorde.

.................................................................................................

.................................................................................................

.................................................................................................

Hoeveel keer moest je iets aan het geheugen vragen? ..........

## Opdracht 2: voer de opdrachten uit (traceren, samen)

Het geheugen bevat op adres 0 tot en met 7: 4, 9, 2, 0, 8, 1, 5, 3. A en B zijn de twee vakjes van de processor.

```text
1  LEES 1 naar A
2  LEES 2 naar B
3  A = A + B
4  SCHRIJF A naar 3
5  LEES 0 naar B
6  A = A - B
7  SCHRIJF A naar 6
```

| regel | A | B | wat verandert er in het geheugen? |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |

Zo staat het geheugen aan het eind: .......  .......  .......  .......  .......  .......  .......  .......

## Opdracht 3: welk onderdeel? (havo)

Kies bij elke situatie: **processor**, **werkgeheugen** of **opslag**.

| situatie | onderdeel |
| --- | --- |
| a. Je typt een alinea in Word. Je hebt nog niet op Opslaan gedrukt. Waar staat de alinea? | |
| b. Je zet je telefoon uit. Je foto's staan er de volgende dag nog. Waar staan ze? | |
| c. Het getal 7 en het getal 5 worden bij elkaar opgeteld. Welk onderdeel doet dat? | |
| d. Je opent 30 tabbladen en de computer wordt traag. Welk onderdeel zit vol? | |
| e. Een telefoon heeft 8 GB en 128 GB. Welk getal hoort bij de opslag? | |
| f. Je start een spel. Het spel staat op de schijf. Waar komt een kopie van het spel te staan om te draaien? | |

## Opdracht 4: een tweede programma (havo en vwo)

Het geheugen bevat op adres 0 tot en met 7: 6, 2, 9, 4, 0, 7, 1, 5.

```text
1  LEES 0 naar A
2  LEES 2 naar B
3  A = A + B
4  SCHRIJF A naar 4
5  LEES 3 naar A
6  A = A + B
7  SCHRIJF A naar 5
```

**a.** (traceren) Wat staat in A en B na regel 7? A = ........  B = ........

**b.** (traceren) Zo staat het geheugen aan het eind: .......  .......  .......  .......  .......  .......  .......  .......

**c.** (uitleggen) In regel 6 telt de processor `A + B` op. Welke getallen zijn dat? Waarom is B nog steeds 9?

## Opdracht 5: schrijf zelf en redeneer (vwo)

**a.** (schrijven) Op adres 0 staat 3 en op adres 1 staat 8. Schrijf opdrachten (LEES, SCHRIJF) waarmee de twee getallen van plaats wisselen. Je mag A en B gebruiken.

.................................................................................................

.................................................................................................

**b.** (uitleggen) Waarom lukt dit niet met één vakje in de processor? Probeer het met alleen A.

**c.** Snel geheugen is duur en er past weinig van in een computer. Toch zou je alles in snel geheugen willen zetten. Geef twee redenen waarom een computer niet alleen uit razendsnel geheugen bestaat. Gebruik de woorden *werkgeheugen* en *opslag*.

## Opdracht 6: het geheugen nabouwen in Python (huiswerk, beide routes)

In Python bestaat het geheugen uit een lijst. De index is het adres. Voer dit uit met Thonny of een andere tool die je op school gebruikt.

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

**a.** (traceren) Voorspel eerst wat er wordt afgedrukt. Schrijf het op: ..............................................

**b.** (uitleggen) Voer het uit. Klopt je voorspelling met je antwoord bij opdracht 2? Waarom?

**c.** (traceren) Welke regel is "LEES 2 naar B", en welke is "SCHRIJF A naar 6"? Schrijf het regelnummer (tel de regels van boven af, de lege regel telt niet mee).

**d.** (schrijven) Schrijf in Python de regels 5 tot en met 7 van opdracht 4: LEES 3 naar A, A = A + B, SCHRIJF A naar 5. (De lijst `geheugen` en de vakjes `a` en `b` zijn al gevuld.)
