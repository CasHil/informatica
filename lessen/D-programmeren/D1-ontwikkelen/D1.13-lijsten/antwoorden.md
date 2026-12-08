# Antwoorden D1.13: Lijsten, veel waarden onder één naam

Alle programma's zijn uitgevoerd met Python 3.13. De foutmeldingen zijn die van Python 3.11 en nieuwer.

## Opdracht Ontdekken

**a.** (T2) Met wat de leerlingen kennen, wordt het een rij keuzes:

```python
if nummer == 1:
    print(cijfer1)
elif nummer == 2:
    print(cijfer2)
elif nummer == 3:
    print(cijfer3)
elif nummer == 4:
    print(cijfer4)
else:
    print(cijfer5)
```

Twee takken en puntjes is genoeg. Het gaat erom dat de leerling ziet dat elke tak hetzelfde doet, met alleen een ander nummer.

**b.** (T2) Vijfentwintig variabelen erbij en vijfentwintig takken van twee regels: 75 regels. En bij elke nieuwe leerling weer drie.

**c.** (I) Eigen antwoord. Voorbeelden: `cijfer(nummer)`, `cijfer + nummer`, `cijfer_nummer`, "cijfer nummer". Alle goede ideeën hebben hetzelfde: één naam, en het nummer erbij. Python schrijft het zo:

```python
cijfers = [7, 5, 8, 6, 9]
nummer = int(input("Welk cijfer? "))
print(cijfers[nummer])
```

Bij nummer 1 print dit 5, niet 7: de index begint bij 0.

## Opdracht 1

**a.** (T1)

| na regel | de lijst `punten` | uitvoer |
| --- | --- | --- |
| 1 | `[3, 8, 5]` | |
| 2 | `[3, 8, 6]` | |
| 3 | `[3, 8, 6, 10]` | |
| 4 | `[3, 8, 6, 10]` | `8` |
| 5 | `[3, 8, 6, 10]` | `4` |

**b.** (T1)

| na regel | de lijst `namen` | uitvoer |
| --- | --- | --- |
| 1 | `["Sam", "Noor"]` | |
| 2 | `["Sam", "Noor", "Daan"]` | |
| 3 | `["Yara", "Noor", "Daan"]` | |
| 4 | `["Yara", "Noor", "Daan"]` | `Daan` |
| 5 | `["Yara", "Noor", "Daan"]` | `['Yara', 'Noor', 'Daan']` |

Bij regel 4: de lengte is 3, dus de index is 2. Python laat de namen bij regel 5 zien met enkele aanhalingstekens.

**c.** (T2)

| na regel | de lijst `rij` | toelichting |
| --- | --- | --- |
| 1 | `[1, 2]` | |
| 2 | `[1, 2, 3]` | eerst tussen de haakjes: 1 + 2 = 3 |
| 3 | `[6, 2, 3]` | `rij[2]` is 3, keer 2 is 6 |
| 4 | `[6, 2, 3, 3]` | de lengte is op dat moment 3 |

Uitvoer van regel 5: `[6, 2, 3, 3]`.

Veelgemaakte fouten: `[6, 2, 3, 4]` (het nieuwe vakje al meegeteld bij `len`; de computer rekent eerst uit wat er tussen de haakjes staat, dan komt het vakje erbij), `[1, 2, 3, 3]` (regel 3 overgeslagen), `[4, 2, 3, 3]` (bij `rij[2]` het element met index 1 gepakt).

## Opdracht 2

Labels: a tot en met c (R), d tot en met f (T1).

| | expressie | waarde |
| --- | --- | --- |
| a | `dagen[0]` | `"ma"` |
| b | `dagen[4]` | `"vr"` |
| c | `len(dagen)` | `5` |
| d | `dagen[len(dagen) - 1]` | `"vr"` |
| e | `dagen[5]` | fout: `IndexError: list index out of range` |
| f | `dagen[1 + 2]` | `"do"` |

**g.** (T1) Index 2.

**h.** (I) De index begint bij 0, dus de vijf elementen hebben index 0 tot en met 4. Index 5 zou een zesde element zijn.

Veelgemaakte fout: bij a `"di"` en bij f `"wo"` (tellen vanaf 1).

## Opdracht 3

**a.** (T1) `['brood', 'melk', 'kaas']`

**b.** (T1)

```python
print("Eerste:", boodschappen[0])
print("Laatste:", boodschappen[len(boodschappen) - 1])
```

Uitvoer: `Eerste: brood` en `Laatste: kaas`. Wie `boodschappen[2]` schrijft, heeft een programma dat nu werkt en bij vijf elementen niet meer. Wie `boodschappen[3]` schrijft, krijgt een `IndexError`.

**c.** (T2)

```python
boodschappen = []
aantal = int(input("Hoeveel dingen? "))
for i in range(aantal):
    ding = input("Wat moet er op de lijst? ")
    boodschappen.append(ding)
print(boodschappen)
print("Eerste:", boodschappen[0])
print("Laatste:", boodschappen[len(boodschappen) - 1])
```

Veelgemaakte fout: de regel `boodschappen = []` in de lus zetten. Dan begint elke ronde met een lege lijst en print het programma alleen `['kaas']`.

Een leerling die 0 intypt bij het aantal, krijgt een `IndexError` op de regel met `Eerste:`: een lege lijst heeft geen element met index 0. Goed gevonden; een `if` eromheen lost het op.

## Opdracht 4

**a.** (T1) Bij 1 komt er 5 op het scherm: het tweede cijfer in plaats van het eerste. Bij 5 stopt het programma met `IndexError: list index out of range`: index 5 bestaat niet.

**b.** (T1) `print(cijfers[nummer - 1])`. Nummer 1 wordt index 0, nummer 5 wordt index 4.

**c.** (T2)

```python
cijfers = [7, 5, 8, 6, 9]
nummer = int(input("Welk cijfer wil je zien (1 tot en met 5)? "))
if nummer < 1 or nummer > len(cijfers):
    print("Dat nummer bestaat niet.")
else:
    print(cijfers[nummer - 1])
```

Ook goed: `if nummer >= 1 and nummer <= len(cijfers):` met de twee takken omgedraaid. Wie alleen `nummer > 5` controleert, mist de 0 en de negatieve getallen (zie d).

**d.** (I) Het programma print 9, het laatste cijfer. Nummer 0 wordt index -1, en een negatieve index telt in Python vanaf het einde: -1 is het laatste element, -2 het een na laatste. Dit is gevaarlijker dan een foutmelding, omdat het programma gewoon doorloopt met een verkeerd antwoord. Niemand merkt dat er iets mis is.

## Opdracht 5

**a en b.** (T2) Regel 4 print `5`. Regel 9 print `[99, 2, 3]`. De tweede is de verrassing: `p` is veranderd, terwijl het programma alleen iets met `q` deed.

**c.** (I) De tekening na regel 7: één rij vakjes `1 | 2 | 3`, met twee naamkaartjes eraan, `p` en `q`. Regel 8 (`q[0] = 99`) zegt: ga naar de rij waar het kaartje `q` aan hangt en stop 99 in vakje 0. Dat is dezelfde rij als waar `p` aan hangt, en die is nu `99 | 2 | 3`. `print(p)` kijkt naar die rij en ziet de 99.

Het verschil met de getallen: `b = 99` hangt het kaartje `b` aan een nieuwe waarde. `q[0] = 99` verandert een vakje in de rij en laat de kaartjes hangen waar ze hingen.

**d.** (T2) Regel 9 print nu `[1, 2, 3]`. `p.copy()` maakt een tweede rij met dezelfde elementen. De tekening: twee rijen, `p` aan `1 | 2 | 3` en `q` aan `99 | 2 | 3`.

**e.** (I) Uitvoer: `[0, 6, 7]`.

In het kader van `maak_nul` zit één vakje: de parameter `lijst`. Daar zit geen kopie van de lijst in. Het is een tweede naamkaartje aan de rij van `punten`, net als `q = p`. De regel `lijst[0] = 0` verandert een vakje in die rij. Als de functie klaar is, verdwijnt het kader en dus het naamkaartje `lijst`. De rij blijft bestaan, met de 0 erin.

De regel van D1.12 klopt nog steeds: een toekenning aan een naam in een functie (`lijst = [0, 0, 0]`) zou alleen het lokale naamkaartje omhangen, en `punten` zou niet veranderen. Wat nieuw is: via een naamkaartje kun je wel de inhoud van de rij veranderen.

## Opdracht 6

**a.** (T1) `[2, 0, 1, 4, 0, 1]`. De worp is 4, dus de index is 3. In dat vakje zat 3, er komt 1 bij.

**b.** (I) De worpen lopen van 1 tot en met 6, de indexen van 0 tot en met 5. Met `- 1` komt worp 1 in vakje 0 en worp 6 in vakje 5. Zonder de `- 1` geeft een 6 een `IndexError`, en vakje 0 blijft altijd 0.

**c.** (T2) De uitvoer is elke keer anders, bijvoorbeeld `[14, 9, 6, 14, 7, 10]`. De som is altijd 60: elke worp verhoogt precies één teller met 1, en er zijn zestig worpen.

**d.** (T1) `print("Aantal zessen:", tellers[5])`. Ook goed: `tellers[len(tellers) - 1]`.

**e.** (I) De lijst krijgt acht nullen (`tellers = [0, 0, 0, 0, 0, 0, 0, 0]`) en de worp wordt `random.randint(1, 8)`. Verander je alleen de worp, dan geeft een 7 of 8 een `IndexError`. Verander je alleen de lijst, dan blijven de laatste twee tellers altijd 0.

## Opdracht 7

**a.** (T2) `kaarten[-1]` is `"boer"` en `kaarten[-2]` is `"vrouw"`. Een negatieve index telt vanaf het einde. Bij `kaarten[-5]` krijg je een `IndexError`: de lijst heeft vier elementen, dus -4 is het eerste.

**b.** (T2)

```python
kaarten = ["aas", "heer", "vrouw", "boer"]
laatste = len(kaarten) - 1
hulp = kaarten[0]
kaarten[0] = kaarten[laatste]
kaarten[laatste] = hulp
print(kaarten)
```

Uitvoer: `['boer', 'heer', 'vrouw', 'aas']`. Zonder hulpvakje raak je een element kwijt: na `kaarten[0] = kaarten[laatste]` staat er twee keer `"boer"` in de lijst.

## Exit-ticket

1. (R, doel 1) `"b"`. De index telt de stappen vanaf het begin van de lijst. `"a"` staat aan het begin en heeft index 0. Veelgemaakt antwoord: `"a"`, de leerling telt vanaf 1.
2. (T1, doel 2) Index 11. Bij index 12 krijg je een `IndexError`: de indexen lopen van 0 tot en met 11. Veelgemaakte antwoorden: 12 (de lengte als laatste index) en 13.
3. (T1, doel 3) `[2, 5, 6]`. De 6 komt achteraan, daarna wordt het element met index 1 (de 4) een 5. Veelgemaakte antwoorden: `[2, 4, 6]` (de toekenning overgeslagen) en `[2, 4, 6, 5]` (de toekenning voegt een vakje toe).
4. Eigen antwoord, geen label. Gebruik vraag 1 en 2 voor de ophaalvraag van D1.14: bij veel fouten krijgt die een extra voorbeeld.

## Slide 12, als iemand het vraagt

`scores = []` gevolgd door `scores[0] = 12` geeft `IndexError: list assignment index out of range`. Vakje 0 bestaat nog niet; een vakje erbij kan alleen met `append`.
