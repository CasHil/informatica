# Antwoorden D1.28: Recursie

Alle code is uitgevoerd met Python 3.13. De foutmelding is die van Python 3.11 en nieuwer; wat op oudere versies anders kan zijn, staat in het lesplan bij Materiaal.

## Ontdekken

**a.** (T1) 10 (1 + 2 + 3 + 4).

**b.** (T1) Hoogte 10: 55 (45 plus een kolom van 10). Hoogte 11: 66 (55 plus een kolom van 11).

**c.** (I) Het aantal blokjes in een trap van hoogte n is **n** plus het aantal blokjes in een trap van hoogte **n - 1**.

**d.** (T2) Bij hoogte 1: dat is één blokje.

**e.** (I) De leerling met het vel 1 gaf als eerste een antwoord, terwijl hij de vraag als laatste kreeg. De leerling met het vel 4 gaf als laatste antwoord, terwijl hij de vraag als eerste kreeg. De anderen wachtten op het antwoord van hun buur. Ze moesten intussen hun eigen getal onthouden.

## Opdracht 1

**a.** (T1) Het basisgeval is regel 2 en 3: bij n is 1 geeft de functie meteen 1 terug. De recursieve stap is regel 4: de functie roept zichzelf aan met n - 1. Elke stap maakt n één kleiner, dus voor elke n van 1 of hoger komt de functie bij 1 uit.

**b.** (T1)

| aanroep | n | wacht op | geeft terug |
| --- | --- | --- | --- |
| `faculteit(4)` | 4 | `faculteit(3)` | 4 × 6 = 24 |
| `faculteit(3)` | 3 | `faculteit(2)` | 3 × 2 = 6 |
| `faculteit(2)` | 2 | `faculteit(1)` | 2 × 1 = 2 |
| `faculteit(1)` | 1 | niets (basisgeval) | 1 |

De kolom "geeft terug" vul je van onder naar boven in.

**c.** (T1) 120. `faculteit(5)` wacht op `faculteit(4)`. Die geeft 24, en 5 × 24 = 120.

Veelgemaakte fouten: 15 (opgeteld in plaats van vermenigvuldigd), 24 (dat is `faculteit(4)`), 20 (alleen 5 × 4).

## Opdracht 2

**a.** (T1)

```text
3
2
1
```

Elk kader print eerst zijn eigen n en roept daarna de volgende aan. Het kader met n is 0 print niets.

**b.** (T2)

```text
1
2
3
```

Nu roept elk kader eerst de volgende aan en print pas daarna. Het kader met n is 3 wacht op het kader met n is 2, dat wacht op het kader met n is 1, dat wacht op het kader met n is 0. Dat laatste doet niets en is meteen klaar. Dan gaat het kader met n is 1 verder bij zijn bladwijzer en print 1. Daarna print het kader met n is 2, en als laatste dat met n is 3. De `print` staat na de aanroep, dus hij wordt uitgevoerd op de terugweg.

Veelgemaakte fout: `3 2 1`. De leerling leest de aanroep als "ga terug naar boven", zoals bij een lus, en vergeet dat het wachtende kader na de terugkeer nog een regel te doen heeft.

**c.** (T2)

```text
2
1
1
2
```

Elk kader print voor de aanroep (op de heenweg) en na de aanroep (op de terugweg).

**d.** (I) Het basisgeval is n is 0 (of kleiner). Dan is `n > 0` niet waar, het blok wordt overgeslagen en de functie roept zichzelf niet aan. Een basisgeval hoeft dus geen eigen `return` te hebben: het is elke invoer waarbij de functie zichzelf niet meer aanroept.

## Opdracht 3

**a.** (T1) Er is geen basisgeval. `som_tot(3)` vraagt `som_tot(2)`, dan 1, 0, -1, enzovoort. De stapel groeit tot Python stopt met `RecursionError: maximum recursion depth exceeded`. Dit gaat mis bij elke invoer. Oplossing: een basisgeval toevoegen.

```python
def som_tot(n):
    if n == 1:
        return 1
    return n + som_tot(n - 1)
```

**b.** (T2) `som_even(5)` vraagt `som_even(3)`, dan `som_even(1)`, dan `som_even(-1)`, `som_even(-3)`, enzovoort. De stap springt over het basisgeval heen: n wordt nooit precies 0. Het gaat mis bij elke oneven n (en bij elke negatieve n). Oplossing: het basisgeval ruimer maken.

```python
def som_even(n):
    if n <= 0:
        return 0
    return n + som_even(n - 2)
```

Dan stopt de functie altijd. `som_even(6)` geeft nog steeds 12. `som_even(5)` geeft nu 9 (5 + 3 + 1): de functie stopt, maar telt de oneven getallen op. Wie dat opmerkt, heeft een goed punt: een functie die stopt, is nog geen functie die klopt. Netter is om bij een oneven n eerst 1 af te trekken.

**c.** (T2) Er is een basisgeval, maar de stap gaat de verkeerde kant op: `omhoog(3)` vraagt `omhoog(4)`, dan 5, 6, enzovoort. n komt nooit bij 0. Het gaat mis bij elke n groter dan 0. Oplossing: `n - 1` in plaats van `n + 1`. Dan geeft `omhoog(3)` het getal 3.

**d.** (I) Een recursieve functie stopt alleen als er een basisgeval is en elke recursieve stap dichter bij dat basisgeval komt, zodat hij er ook echt uitkomt.

## Opdracht 4

**a.** (T2)

```python
def macht(grondtal, n):
    if n == 0:
        return 1
    return grondtal * macht(grondtal, n - 1)

print(macht(2, 10))
print(macht(3, 4))
print(macht(5, 0))
```

```text
1024
81
1
```

Veelgemaakte fouten: het basisgeval `return 0` (dan is elke uitkomst 0, want alles wordt met 0 vermenigvuldigd), `macht(grondtal - 1, n)` (het verkeerde argument wordt kleiner, en n komt nooit bij 0), en de `return` vergeten voor de recursieve aanroep (dan komt er `None` terug).

**b.** (T2)

```python
def macht_lus(grondtal, n):
    uitkomst = 1
    for i in range(n):
        uitkomst = uitkomst * grondtal
    return uitkomst
```

Welke eenvoudiger leest, is een mening; allebei de antwoorden zijn goed als de reden klopt. De recursieve versie heeft voor `macht(2, 10)` elf kaders nodig (n is 10, 9, ... tot en met 0). De lus heeft er één.

**c.** (I) `blokjes(100)` en `blokjes_lus(100)` geven allebei 5050. `blokjes_lus(2000)` geeft 2001000. `blokjes(2000)` geeft `RecursionError: maximum recursion depth exceeded`.

De grootste n die nog werkt, ligt net onder de 1000. In een los programma met Python 3.13 is het 999; in een omgeving als Thonny kan het iets lager zijn. Python staat standaard hooguit 1000 kaders op de stapel toe, en het hoofdprogramma en de omgeving gebruiken er zelf ook een paar. De recursieve versie heeft voor n is 2000 tweeduizend wachtende kaders nodig. De lus heeft er altijd één, met één vakje `totaal`.

## Opdracht 5

**a.** (T2) 21 (5 + 2 + 3 + 1 + 4 + 6). Er zijn vier lijsten: de buitenste, `[2, 3]`, `[1, [4, 6]]` en `[4, 6]`.

**b.** (I)

```python
def som_alles(doos):
    totaal = 0
    for ding in doos:
        if type(ding) == list:
            totaal = totaal + som_alles(ding)
        else:
            totaal = totaal + ding
    return totaal

doos = [5, [2, 3], [1, [4, 6]]]
print(som_alles(doos))
print(som_alles([1, 2, 3]))
print(som_alles([]))
```

```text
21
6
0
```

De functie wordt voor `doos` vier keer aangeroepen: één keer per lijst. Veelgemaakte fouten: de `return` in de lus zetten (dan komt alleen het eerste ding terug: 5), en `som_alles(ding)` aanroepen zonder de uitkomst bij `totaal` op te tellen.

**c.** (I) Het basisgeval is een doos zonder dozen erin (ook de lege doos): dan komt de lus nooit op de regel met `som_alles(ding)` en roept de functie zichzelf niet aan. Er staat geen aparte `if` voor; het basisgeval zit in de `else`.

Met lussen in lussen heb je voor elke laag een eigen lus nodig. Twee lagen: een lus in een lus. Drie lagen: drie lussen. Je moet vooraf weten hoeveel lagen er zijn, en dat weet je hier niet. De recursieve functie zegt bij elke binnenste doos: dit is hetzelfde probleem, kleiner. Elke laag krijgt zo zijn eigen kader met zijn eigen lus.

**d.** (I)

```python
def diepte(doos):
    diepst = 0
    for ding in doos:
        if type(ding) == list:
            d = diepte(ding)
            if d > diepst:
                diepst = d
    return diepst + 1
```

`diepte([1, 2])` geeft 1 en `diepte(doos)` geeft 3. De functie zoekt de diepste doos die erin zit (het recept voor het grootste uit D1.14) en telt er 1 bij op voor de doos zelf.

## Opdracht 6

**a.** (T2)

```text
fib(5)
├─ fib(4)
│  ├─ fib(3)
│  │  ├─ fib(2)
│  │  └─ fib(1)
│  └─ fib(2)
└─ fib(3)
   ├─ fib(2)
   └─ fib(1)
```

Samen 9 aanroepen. `fib(2)` wordt drie keer uitgerekend, `fib(3)` twee keer.

**b.** (T1) `fib(10)` geeft 55 en `fib(25)` geeft 75025, allebei zonder merkbare wachttijd. `fib(32)` geeft 2178309 en `fib(36)` geeft 14930352, en daar moet je op wachten: een paar tellen, afhankelijk van de computer. Elke stap hoger duurt ruim anderhalf keer zo lang.

**c.** (I) Elke aanroep doet zelf twee aanroepen, en die doen er weer twee. De boom wordt bij elke stap omlaag bijna twee keer zo breed. Dezelfde getallen worden steeds opnieuw uitgerekend: in de boom van `fib(5)` staat `fib(3)` al twee keer, in die van `fib(30)` honderdduizenden keren.

```python
def fib_lus(n):
    vorige = 1
    huidige = 1
    for i in range(n - 2):
        nieuw = vorige + huidige
        vorige = huidige
        huidige = nieuw
    return huidige
```

`fib_lus(30)` geeft 832040 na 28 rondes van de lus.

**d.** (I) Bij `blokjes` deed de recursieve versie evenveel werk als de lus: één aanroep per getal, alleen met meer kaders. Bij `fib` doet de recursieve versie veel meer werk dan nodig, omdat hij hetzelfde steeds opnieuw uitrekent. De rij van Fibonacci is een rij: je loopt hem af met een lus. Dat een probleem recursief is op te schrijven, betekent nog niet dat dat de beste manier is om het uit te rekenen. Hoeveel werk een algoritme doet, komt terug in B1.7.

## Opdracht 7

**a.** (T1) De uitvoer voor drie schijven:

```text
Schijf 1 van A naar C
Schijf 2 van A naar B
Schijf 1 van C naar B
Schijf 3 van A naar C
Schijf 1 van B naar A
Schijf 2 van B naar C
Schijf 1 van A naar C
```

**b.** (T2) 3 schijven: 7 zetten. 4 schijven: 15. 5 schijven: 31. Elke schijf erbij is twee keer het vorige aantal plus 1, want je verplaatst de kleinere stapel twee keer en de grootste schijf één keer. De regel: 2ⁿ - 1. Voor 10 schijven zijn dat 1023 zetten.

**c.** (I) Het basisgeval is n is 0: nul schijven verplaatsen is niets doen. Dan is `n > 0` niet waar en roept de functie zichzelf niet aan.

Met een lus moet je zelf bijhouden welke deelstapel je aan het verplaatsen bent, en waar je daarna mee verder moet. Bij recursie doet de stapel kaders dat: elk wachtend kader onthoudt zijn eigen n, zijn eigen stokken en de regel waar het was.

## Exit-ticket

1. (T1, doel 2) Op de puntjes hoort `b - 1`. Het basisgeval is regel 2 en 3 (`if b == 0: return 0`). Veelgemaakte fouten: `b + 1` (de stap loopt weg van het basisgeval), `b` (er verandert niets, dus de stapel groeit eindeloos) en `a - 1` (het verkeerde argument wordt kleiner).
2. (T1, doel 1) 12. `keer(4, 3)` = 4 + `keer(4, 2)` = 4 + 4 + `keer(4, 1)` = 4 + 4 + 4 + `keer(4, 0)` = 12 + 0. Veelgemaakte fouten: 16 (één keer te veel opgeteld) en 7 (4 + 3).
3. (I, doel 3) Een lus (of gewoon `a * b`). Het is een rij van b optellingen; er zit niets in wat een kleinere versie van zichzelf bevat. Een lus heeft één kader, en bij een grote b loopt de recursieve versie tegen de grens van de stapel aan. Veelgemaakte fout: "recursie, want dat is korter", zonder te kijken naar het soort probleem.
4. Eigen antwoord, geen label.
