# Werkblad D1.8: Herhalen met for en range

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat de computer iets een vast aantal keer doen, met minder regels dan eerst.

> **Zo werkt een for-lus.** In `for i in range(...)` krijgt `i` elke ronde het volgende getal van `range`. `range` levert de getallen vanaf de start, steeds de stap erbij, tot vóór de stop. De stop doet niet mee. Tel je steeds 1 verder en wil je tot en met 10, dan is de stop 11.

```python
for i in range(1, 10, 3):   # i wordt 1, dan 4, dan 7
    print(i)                # het blok: wordt voor elk getal één keer uitgevoerd
```

| je schrijft | je krijgt | onthoud |
| --- | --- | --- |
| `range(5)` | 0, 1, 2, 3, 4 | begint bij 0, vijf getallen |
| `range(2, 7)` | 2, 3, 4, 5, 6 | start en stop |
| `range(1, 10, 3)` | 1, 4, 7 | start, stop en stap |

Weet je vooraf hoe vaak? Dan `for`. Moet het doorgaan tot er iets gebeurt? Dan `while`.

## Opdracht 1: schrijf de while-lus als for-lus

Schrijf eerst de start, de stop en de stap op. Schrijf daarna de lus met `for`. Lus a doen we samen, lus b doe je met je buur en lus c alleen.

**a.**

```python
i = 0
while i < 4:
    print(i)
    i = i + 1
```

start: ........ stop: ........ stap: ........

met `for`: ....................................................

**b.** Let op het teken in de voorwaarde.

```python
i = 1
while i <= 10:
    print(i)
    i = i + 1
```

start: ........ stop: ........ stap: ........

met `for`: ....................................................

**c.**

```python
i = 5
while i < 50:
    print(i)
    i = i + 5
```

start: ........ stop: ........ stap: ........

met `for`: ....................................................

## Opdracht 2: welke getallen komen eruit? (havo)

**a.** Schrijf op welke getallen elke range oplevert. Teken een getallenlijn als dat helpt: een dichte stip voor de start, een open rondje voor de stop.

| range | getallen | hoeveel? |
| --- | --- | --- |
| `range(6)` | | |
| `range(3, 8)` | | |
| `range(0, 20, 5)` | | |
| `range(1, 10, 2)` | | |
| `range(4, 4)` | | |

**b.** Schrijf een range die precies deze getallen oplevert.

| getallen | range |
| --- | --- |
| 0, 1, 2, 3, 4, 5, 6, 7 | |
| 10, 11, 12, 13, 14, 15 | |
| 0, 10, 20, 30, tot en met 100 | |

## Opdracht 3: print de tafel van 7

**a.** Dit programma moet de tafel van 7 printen, van `1 x 7 = 7` tot en met `10 x 7 = 70`. Vul de range in. Typ het programma daarna over en test het.

```python
for i in range(......):
    print(i, "x 7 =", i * 7)
```

**b.** Laat het programma eerst vragen welke tafel je wilt zien. Let op: de 7 staat er twee keer, ook in de tekst. Test met 7 en met 12.

**c.** Stel dat je a met `while` maakt. Schrijf op hoeveel regels je dan nodig hebt. Schrijf ook op welke je nu uitspaart.

## Opdracht 4: bouw een totaal op

```python
totaal = 0
for i in range(1, 6):
    totaal = totaal + i
print(totaal)
```

**a.** Vul de spoortabel in. Wat print het programma?

| ronde | `i` | `totaal` na het blok |
| --- | --- | --- |
| start | | 0 |
| 1 | 1 | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |

**b.** Laat het programma alle getallen van 1 tot en met 100 optellen. Schrijf eerst op of je meer of minder dan 1000 verwacht. Voer het daarna uit en schrijf de uitkomst op.

**c.** Tel nu alleen de even getallen van 2 tot en met 100 op. Schrijf de uitkomst op.

**d.** Yara zet de regel `totaal = 0` in het blok, als eerste regel onder `for`. Schrijf op wat het programma van a dan print. Leg in één zin uit waarom.

**e.** (extra) Schrijf een programma dat vraagt hoeveel cijfers je hebt, daarna elk cijfer vraagt en aan het eind het gemiddelde print.

## Opdracht 5: kies for of while

Kies bij elke situatie `for` of `while`. Schrijf in een paar woorden op waarom.

| situatie | `for` of `while`? | waarom? |
| --- | --- | --- |
| Je print tien keer "Gefeliciteerd!". | | |
| Je blijft om een pincode vragen tot de gebruiker de goede intypt. | | |
| Je telt alle getallen van 1 tot en met 500 bij elkaar op. | | |
| Je gooit met een dobbelsteen tot je een 6 gooit. | | |
| Je vraagt van elk van de 28 leerlingen in de klas het cijfer. | | |
| Je verdubbelt een bedrag tot het boven de 1000 euro uitkomt. | | |

## Opdracht 6: tel af met een negatieve stap (vwo)

De stap mag ook negatief zijn. Dan loopt de range naar beneden. Ook nu stopt hij vóór de stop.

**a.** Voorspel wat deze ranges opleveren. Controleer daarna op de computer met `for i in range(...): print(i)`.

| range | voorspelling | uitkomst |
| --- | --- | --- |
| `range(10, 0, -1)` | | |
| `range(10, 0, -3)` | | |
| `range(1, 10, -1)` | | |

**b.** Schrijf het aftelprogramma van vorige les (5, 4, 3, 2, 1, Start!) met een for-lus.

**c.** Leg uit waarom `range(1, 10, -1)` niets oplevert. Gebruik de woorden start, stop en stap. Schrijf een of twee zinnen.

## Opdracht 7: een lus in een lus (vwo)

In het blok van een lus mag weer een lus staan. `end=" "` zorgt dat `print` na het getal een spatie zet in plaats van naar een nieuwe regel te gaan. Een lege `print()` begint een nieuwe regel.

```python
for rij in range(1, 4):
    for kolom in range(1, 4):
        print(rij * kolom, end=" ")
    print()
```

**a.** Wat komt er op het scherm? Voorspel het en voer het programma daarna uit.

**b.** Hoe vaak wordt de regel `print(rij * kolom, end=" ")` uitgevoerd? Leg uit hoe je daaraan komt.

**c.** Pas het programma aan zodat het alle tafels van 1 tot en met 10 laat zien, in tien rijen van tien.

**d.** Hoe vaak wordt de binnenste `print` nu uitgevoerd?

## Opdracht 8 (extra): andere getallen uit dezelfde range

Gebruik bij deze opdracht alleen ranges met één getal, zoals `range(5)`. In het blok mag je rekenen.

**a.** Print 5, 4, 3, 2, 1.

**b.** Print 10, 8, 6, 4, 2.

**c.** Print 1, 2, 4, 8, 16, 32. Lukt dat ook?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Met welk getal begint `i`? Dat is de start. Welk getal staat in de voorwaarde?
- **Opdracht 1, hint 2.** Bij a begint `i` bij 0 en stopt vóór 4. Dus is de stop 4.
- **Opdracht 2, hint 1.** Begin bij de start. Stop vóór het getal dat de stop is.
- **Opdracht 2, hint 2.** Bij b: het eerste getal is de start. Welk getal moet nét niet meer meedoen?
- **Opdracht 3, hint 1.** Met welke `i` moet de tafel beginnen? En met welke moet hij eindigen?
- **Opdracht 3, hint 2.** Bij b: zet de vraag in een vakje `tafel` met `int(input(...))`. Gebruik dat vakje in plaats van 7.
- **Opdracht 4, hint 1.** Tel elke ronde de `i` op bij wat er al in `totaal` zat.
- **Opdracht 4, hint 2.** Bij b en c verander je alleen de `range`. Bij c gebruik je ook een stap.
- **Opdracht 4, hint 3.** Bij e: begin met `aantal = int(input("Hoeveel cijfers? "))` en `totaal = 0`.
- **Opdracht 5, hint 1.** Stel per regel de vraag: weet je vooraf hoe vaak?
- **Opdracht 6, hint 1.** Begin bij de start en tel de stap erbij. Bij -1 wordt het getal steeds 1 kleiner.
- **Opdracht 6, hint 2.** Bij b: je begint bij 5. Vóór welk getal moet de range stoppen?
- **Opdracht 7, hint 1.** Volg eerst alleen `rij = 1`. Welke waarden krijgt `kolom`?
- **Opdracht 7, hint 2.** Bij c verander je allebei de ranges.
- **Opdracht 8, hint 1.** Schrijf onder elkaar wat `i` is en welk getal je wilt zien. Zie je een rekenregel?
- **Opdracht 8, hint 2.** Bij c: hoe kom je van het ene getal naar het volgende? Of zoek een teken uit D1.4 dat past.
