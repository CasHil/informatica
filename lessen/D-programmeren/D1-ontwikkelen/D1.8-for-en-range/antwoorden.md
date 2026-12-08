# Antwoorden D1.8: Herhalen met for en range

Alle programma's zijn uitgevoerd met Python 3. De uitvoer staat erbij.

## Opdracht 1

**a.** (T1) Start 0, stop 4, stap 1.

```python
for i in range(4):
    print(i)
```

Ook goed: `range(0, 4)` of `range(0, 4, 1)`. Uitvoer: 0, 1, 2, 3.

**b.** (T1) Start 1, stop 11, stap 1.

```python
for i in range(1, 11):
    print(i)
```

De voorwaarde is `i <= 10`: de 10 doet nog mee. Bij `range` doet de stop niet mee, dus de stop is 11. Veelgemaakte fout: `range(1, 10)`, dat stopt bij 9.

**c.** (T1) Start 5, stop 50, stap 5.

```python
for i in range(5, 50, 5):
    print(i)
```

Uitvoer: 5, 10, 15, 20, 25, 30, 35, 40, 45. De voorwaarde is `i < 50`, dus 50 doet niet mee. Dat past precies op de stop van `range`.

Veelgemaakte fouten: `range(5, 45, 5)` (de laatste stap van de stop afgetrokken, dan ontbreekt 45), `range(5, 50)` (de stap vergeten) en `range(50, 5, 5)` (volgorde omgedraaid, levert niets).

## Opdracht 2

**a.** (T1)

| range | getallen | hoeveel? |
| --- | --- | --- |
| `range(6)` | 0, 1, 2, 3, 4, 5 | 6 |
| `range(3, 8)` | 3, 4, 5, 6, 7 | 5 |
| `range(0, 20, 5)` | 0, 5, 10, 15 | 4 |
| `range(1, 10, 2)` | 1, 3, 5, 7, 9 | 5 |
| `range(4, 4)` | geen enkel getal | 0 |

Bij `range(4, 4)` is de start al niet kleiner dan de stop. De lus maakt nul rondes. Dat is geen fout.

Veelgemaakte fout: de stop meetellen (bij `range(0, 20, 5)` ook 20 opschrijven).

**b.** (T1) Bijvoorbeeld:

1. `range(8)`
2. `range(10, 16)`
3. `range(0, 101, 10)`. Elke stop van 101 tot en met 110 is goed. Met stop 100 valt de 100 af.

## Opdracht 3

**a.** (T1)

```python
for i in range(1, 11):
    print(i, "x 7 =", i * 7)
```

Uitvoer: `1 x 7 = 7`, `2 x 7 = 14` en zo verder tot en met `10 x 7 = 70`.

Veelgemaakte fouten: `range(10)` (begint bij `0 x 7 = 0` en stopt bij 9) en `range(1, 10)` (stopt bij 9).

**b.** (T2)

```python
tafel = int(input("Welke tafel? "))
for i in range(1, 11):
    print(i, "x", tafel, "=", i * tafel)
```

Met 7 is de laatste regel `10 x 7 = 70`, met 12 is dat `10 x 12 = 120`. Wie `int()` vergeet, krijgt met 7 de regels `1 x 7 = 7`, `2 x 7 = 77`, `3 x 7 = 777`: tekst keer een getal herhaalt de tekst.

**c.** (T2) Vier regels in plaats van twee. Je spaart de start (`i = 1`) en de stap (`i = i + 1`) uit, en de voorwaarde zit in de `range`.

## Opdracht 4

**a.** (T1)

| ronde | `i` | `totaal` na het blok |
| --- | --- | --- |
| start | | 0 |
| 1 | 1 | 1 |
| 2 | 2 | 3 |
| 3 | 3 | 6 |
| 4 | 4 | 10 |
| 5 | 5 | 15 |

Het programma print `15`.

**b.** (T2) Verander de range in `range(1, 101)`. Uitvoer: `5050`. Dat is veel meer dan 1000.

**c.** (T2) `range(2, 101, 2)`. Uitvoer: `2550`. Ook goed: `range(2, 102, 2)`. Een oplossing met `if i % 2 == 0:` in het blok is ook goed, maar de stap is korter.

**d.** (I) Het programma print `5`. Elke ronde wordt `totaal` eerst weer 0 en daarna 0 + i. Na de laatste ronde zit er dus alleen de laatste `i` in. De startwaarde hoort vóór de lus: wat in het blok staat, gebeurt elke ronde opnieuw.

## Opdracht 5

(T2)

1. `for`: je weet vooraf dat het tien keer is.
2. `while`: je weet niet na hoeveel pogingen de pincode goed is.
3. `for`: je weet vooraf welke getallen je langsgaat (`range(1, 501)`).
4. `while`: je weet niet na hoeveel worpen de 6 valt.
5. `for`: het aantal leerlingen staat vast (`range(28)`).
6. `while`: je stopt als er iets gebeurt (het bedrag komt boven de 1000). Wie het beginbedrag kent, zou de rondes vooraf kunnen uitrekenen, maar de lus hoeft dat niet te weten.

Alles wat met `for` kan, kan ook met `while`. Andersom niet altijd. De vraag is welke lus het duidelijkst zegt wat je bedoelt.

## Opdracht 6

**a.** (T2)

| range | uitkomst |
| --- | --- |
| `range(10, 0, -1)` | 10, 9, 8, 7, 6, 5, 4, 3, 2, 1 |
| `range(10, 0, -3)` | 10, 7, 4, 1 |
| `range(1, 10, -1)` | geen enkel getal |

Ook hier doet de stop niet mee: de 0 komt er niet in voor.

**b.** (T2)

```python
for i in range(5, 0, -1):
    print(i)
print("Start!")
```

Uitvoer: 5, 4, 3, 2, 1 en `Start!`.

**c.** (I) Met een negatieve stap gaat de range door zolang het getal groter is dan de stop. De start is 1, en 1 is niet groter dan de stop 10. Er komt dus geen enkel getal uit. De range gaat niet "de andere kant op tot hij er is": hij stopt meteen.

## Opdracht 7

**a.** (T2)

```text
1 2 3 
2 4 6 
3 6 9 
```

**b.** (I) 9 keer. De buitenste lus maakt 3 rondes. In elke ronde loopt de binnenste lus helemaal opnieuw, ook 3 rondes. Dat is 3 keer 3.

**c.** (T2) Verander beide ranges in `range(1, 11)`. De binnenste `print` wordt 10 keer 10 is 100 keer uitgevoerd.

```python
for rij in range(1, 11):
    for kolom in range(1, 11):
        print(rij * kolom, end=" ")
    print()
```

De laatste rij is `10 20 30 40 50 60 70 80 90 100`. De kolommen staan niet netjes onder elkaar, omdat de getallen niet even breed zijn. Dat is goed zo.

## Opdracht 8

**a.** (T2)

```python
aantal = int(input("Hoeveel cijfers? "))
totaal = 0
for i in range(aantal):
    cijfer = float(input("Cijfer: "))
    totaal = totaal + cijfer
print("Gemiddelde:", totaal / aantal)
```

Met de invoer 3, 7, 8 en 6 print het programma `Gemiddelde: 7.0`. Bij 0 cijfers geeft het programma een ZeroDivisionError. Wie dat opmerkt en oplost met een `if`, verdient een compliment.

**b.** (T2)

```python
for getal in range(1, 31):
    if getal % 15 == 0:
        print("FizzBuzz")
    elif getal % 3 == 0:
        print("Fizz")
    elif getal % 5 == 0:
        print("Buzz")
    else:
        print(getal)
```

De eerste vijftien regels: 1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz. Ook goed: `getal % 3 == 0 and getal % 5 == 0` als eerste voorwaarde. Die voorwaarde moet bovenaan staan, anders komt `elif` er nooit aan toe.

## Slides

- Slide 2: A (0 1 2).
- Slide 3: 0, 1, 2, 3, 4, elk op een eigen regel.
- Slide 8: B (4 keer).
- Slide 9: `range(2, 7)` levert 2, 3, 4, 5, 6.
- Slide 10: `range(1, 10, 3)` levert 1, 4, 7.
- Slide 11: B, `range(2, 10, 2)`. A levert 2, 4, 6. C levert 2 tot en met 8. D levert niets.
- Slide 14: C (30).
- Slide 15: B (while).

## Exit-ticket

1. (T1) `range(4)` levert 0, 1, 2, 3. `range(3, 9, 2)` levert 3, 5, 7. Veelgemaakte fouten: 1, 2, 3, 4 voor `range(4)` (tellen zoals mensen tellen) en 3, 5, 7, 9 voor `range(3, 9, 2)` (de stop doet mee gerekend).
2. (T1) `for i in range(1, 6):` met `print(i)` in het blok. Veelgemaakte fouten: `range(1, 5)` (de stop is het laatste getal gerekend, dan stopt de lus bij 4) en `range(5)` (begint bij 0).
3. (T1) `6`. Het totaal wordt 1, 3 en 6 (0 + 1 + 2 + 3). Veelgemaakte fouten: `3` (de rondes geteld) en `10` (de stop 4 meegerekend).
4. (T1) `for`: je weet vooraf dat het tien keer is. Veelgemaakte fout: `while`, omdat je "vraagt" (de leerling kijkt naar de invoer en niet naar de vraag of je vooraf weet hoe vaak).

Gebruik vraag 1 en 4 voor de start van D1.9.
