# Werkblad D1.8: Herhalen met for en range

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Dit heb je nodig:

```python
for i in range(1, 10, 3):   # i wordt 1, dan 4, dan 7
    print(i)                # het blok: wordt voor elk getal één keer uitgevoerd
```

| je schrijft | je krijgt | onthoud |
| --- | --- | --- |
| `range(5)` | 0, 1, 2, 3, 4 | begint bij 0, vijf getallen |
| `range(2, 7)` | 2, 3, 4, 5, 6 | start en stop |
| `range(1, 10, 3)` | 1, 4, 7 | start, stop en stap |

- De **stop doet niet mee**. Wil je tot en met 10, dan is de stop 11.
- Weet je vooraf hoe vaak? Dan `for`. Moet het doorgaan tot er iets gebeurt? Dan `while`.

## Opdracht 1: samen, van while naar for

Schrijf elke tellus als for-lus. Schrijf eerst de start, de stop en de stap op.

**a.** (schrijven) Deze doen we samen.

```python
i = 0
while i < 4:
    print(i)
    i = i + 1
```

**b.** (schrijven) In tweetallen. Let op het teken in de voorwaarde.

```python
i = 1
while i <= 10:
    print(i)
    i = i + 1
```

**c.** (schrijven) Alleen.

```python
i = 5
while i < 50:
    print(i)
    i = i + 5
```

## Opdracht 2: welke getallen komen eruit? (havo)

**a.** (traceren) Schrijf op welke getallen elke range oplevert. Teken een getallenlijn als dat helpt: een dichte stip voor de start, een open rondje voor de stop.

| range | getallen | hoeveel? |
| --- | --- | --- |
| `range(6)` | | |
| `range(3, 8)` | | |
| `range(0, 20, 5)` | | |
| `range(1, 10, 2)` | | |
| `range(4, 4)` | | |

**b.** (schrijven) Andersom. Schrijf een range die precies deze getallen oplevert.

1. 0, 1, 2, 3, 4, 5, 6, 7
2. 10, 11, 12, 13, 14, 15
3. 0, 10, 20, 30, tot en met 100

## Opdracht 3: de tafel van 7 (havo en vwo, computer)

**a.** (schrijven) Dit programma moet de tafel van 7 printen, van `1 x 7 = 7` tot en met `10 x 7 = 70`. Vul de range in, typ het programma over en test het.

```python
for i in range(......):
    print(i, "x 7 =", i * 7)
```

**b.** (schrijven) Pas het programma aan zodat het eerst vraagt welke tafel je wilt zien. Test met 7 en met 12.

**c.** (uitleggen) Hoeveel regels had je nodig gehad met `while`? Welke regels spaar je uit?

## Opdracht 4: een totaal opbouwen (havo en vwo)

```python
totaal = 0
for i in range(1, 6):
    totaal = totaal + i
print(totaal)
```

**a.** (traceren) Papier. Vul de spoortabel in. Wat print het programma?

| ronde | `i` | `totaal` na het blok |
| --- | --- | --- |
| start | | 0 |
| 1 | 1 | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |

**b.** (schrijven) Computer. Pas het programma aan zodat het alle getallen van 1 tot en met 100 optelt. Voorspel eerst: is de uitkomst meer of minder dan 1000?

**c.** (schrijven) Computer. Tel nu alleen de even getallen van 2 tot en met 100 op.

**d.** (uitleggen) Yara zet de regel `totaal = 0` in het blok, als eerste regel onder `for`. Wat print het programma van 4a dan? Leg uit waarom.

## Opdracht 5: for of while? (havo en vwo, papier)

Dit is uitleggen: kies en geef een reden.

Kies bij elke situatie `for` of `while` en schrijf in een paar woorden op waarom.

1. Je print tien keer "Gefeliciteerd!".
2. Je blijft om een pincode vragen tot de gebruiker de goede intypt.
3. Je telt alle getallen van 1 tot en met 500 bij elkaar op.
4. Je gooit met een dobbelsteen tot je een 6 gooit.
5. Je vraagt van elk van de 28 leerlingen in de klas het cijfer.
6. Je verdubbelt een bedrag tot het boven de 1000 euro uitkomt.

## Opdracht 6: aftellen met een negatieve stap (vwo)

De stap mag ook negatief zijn. Dan loopt de range naar beneden, en stopt hij vóór de stop.

**a.** (traceren) Voorspel wat deze ranges opleveren. Controleer daarna op de computer met `for i in range(...): print(i)`.

| range | voorspelling | uitkomst |
| --- | --- | --- |
| `range(10, 0, -1)` | | |
| `range(10, 0, -3)` | | |
| `range(1, 10, -1)` | | |

**b.** (schrijven) Schrijf het aftelprogramma van vorige les (5, 4, 3, 2, 1, Start!) met een for-lus.

**c.** (uitleggen) Leg uit waarom `range(1, 10, -1)` niets oplevert. Gebruik de woorden start, stop en stap.

## Opdracht 7: een lus in een lus (vwo)

In het blok van een lus mag weer een lus staan. Typ dit programma over. `end=" "` zorgt dat `print` na het getal een spatie zet en niet naar een nieuwe regel gaat. Een lege `print()` begint een nieuwe regel.

```python
for rij in range(1, 4):
    for kolom in range(1, 4):
        print(rij * kolom, end=" ")
    print()
```

**a.** (traceren) Voorspel eerst wat er op het scherm komt. Voer het programma daarna uit.

**b.** (uitleggen) Hoe vaak wordt de regel `print(rij * kolom, end=" ")` uitgevoerd? Leg uit hoe je daaraan komt.

**c.** (schrijven) Pas het programma aan zodat het alle tafels van 1 tot en met 10 laat zien, in tien rijen van tien. Hoe vaak wordt de binnenste `print` nu uitgevoerd?

## Opdracht 8: extra

**a.** (schrijven) Het gemiddelde. Schrijf een programma dat eerst vraagt hoeveel cijfers je hebt, daarna elk cijfer vraagt en aan het eind het gemiddelde print. Je hebt een for-lus, `input()` in het blok en een totaal nodig.

**b.** (schrijven) Fizz Buzz. Print de getallen 1 tot en met 30 onder elkaar. Is het getal deelbaar door 3, print dan `Fizz` in plaats van het getal. Is het deelbaar door 5, print dan `Buzz`. Is het deelbaar door 3 en door 5, print dan `FizzBuzz`. Tip: `getal % 3 == 0`.
