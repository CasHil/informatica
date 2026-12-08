# Werkblad D1.28: Recursie

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Ontdekken: een trap van blokjes

In tweetallen, op papier. Een trap van hoogte 4 ziet er zo uit. De eerste kolom is 1 blokje hoog, de tweede 2, enzovoort.

```text
         ▢
      ▢  ▢
   ▢  ▢  ▢
▢  ▢  ▢  ▢
```

**a.** Hoeveel blokjes heeft een trap van hoogte 4?

**b.** Een trap van hoogte 9 heeft 45 blokjes. Hoeveel blokjes heeft een trap van hoogte 10? En een trap van hoogte 11? Niet tekenen.

**c.** (uitleggen) Hoe vond je b zo snel? Maak de zin af:

Het aantal blokjes in een trap van hoogte n is ........ plus het aantal blokjes in een trap van hoogte ........

**d.** (uitleggen) Stel dat niemand je een antwoord cadeau geeft. Bij welke hoogte weet je het aantal blokjes toch meteen, zonder te rekenen?

**e.** (uitleggen) Na het spel voor de klas. Wie gaf als eerste een antwoord? Wie als laatste? Wat deden de anderen in de tussentijd?

## Dit heb je nodig

De functie uit de les:

```python
1  def blokjes(n):
2      if n == 1:
3          return 1
4      return n + blokjes(n - 1)
```

| Woord | Betekenis | In `blokjes` |
| --- | --- | --- |
| recursieve functie | een functie die zichzelf aanroept | regel 4 roept `blokjes` aan |
| basisgeval | de invoer waarbij de functie het antwoord meteen geeft, zonder zichzelf aan te roepen | regel 2 en 3 |
| recursieve stap | de functie roept zichzelf aan met een invoer die dichter bij het basisgeval ligt | regel 4: `n - 1` |

Elke aanroep krijgt een eigen kader met een eigen `n`. Een kader dat op een antwoord wacht, blijft op de stapel liggen. Naspelen doe je met een tabel: eerst de vragen van boven naar beneden, dan de antwoorden van onder naar boven.

| aanroep | n | wacht op | geeft terug |
| --- | --- | --- | --- |
| `blokjes(3)` | 3 | `blokjes(2)` | 3 + 3 = 6 |
| `blokjes(2)` | 2 | `blokjes(1)` | 2 + 1 = 3 |
| `blokjes(1)` | 1 | niets (basisgeval) | 1 |

## Opdracht 1: faculteit (samen)

De faculteit van 4 is 4 × 3 × 2 × 1.

```python
1  def faculteit(n):
2      if n == 1:
3          return 1
4      return n * faculteit(n - 1)
```

**a.** (uitleggen) Samen. Welke regels zijn het basisgeval? Welke regel is de recursieve stap? Komt elke stap dichter bij het basisgeval?

**b.** (traceren) In tweetallen. Speel `faculteit(4)` na. De eerste rij is half ingevuld.

| aanroep | n | wacht op | geeft terug |
| --- | --- | --- | --- |
| `faculteit(4)` | 4 | `faculteit(3)` | |
| | | | |
| | | | |
| | | | |

**c.** (traceren) Alleen. Wat geeft `faculteit(5)`? Gebruik je tabel van b.

## Opdracht 2: voor of na de aanroep (basisroute)

Op papier. Teken bij elke vraag de stapel kaders.

**a.** (traceren) Deze functie ken je uit D1.12. Wat komt er op het scherm?

```python
def aftellen(n):
    if n > 0:
        print(n)
        aftellen(n - 1)

aftellen(3)
```

**b.** (traceren) Twee regels zijn omgewisseld. Voorspel eerst. Wat komt er nu op het scherm?

```python
def tellen(n):
    if n > 0:
        tellen(n - 1)
        print(n)

tellen(3)
```

Leg het verschil met a uit. Welk kader print als eerste, en waarom?

**c.** (traceren, huiswerk) Wat komt er op het scherm?

```python
def heen_en_terug(n):
    if n > 0:
        print(n)
        heen_en_terug(n - 1)
        print(n)

heen_en_terug(2)
```

**d.** (uitleggen, huiswerk) Deze drie functies hebben geen `return` en geen regel die begint met `if n == ...: return`. Waar zit hun basisgeval?

## Opdracht 3: kapotte functies (basisroute en verdiepingsroute)

Op papier. Elke functie hieronder kan een `RecursionError` geven. Schrijf bij elke functie op: wat gaat er mis, bij welke invoer, en hoe los je het op?

**a.** (traceren en uitleggen; verdiepingsroute: sla a over)

```python
def som_tot(n):
    return n + som_tot(n - 1)

print(som_tot(3))
```

**b.** (traceren en uitleggen) Deze functie telt de even getallen op tot en met n. `som_even(6)` geeft 12. Wat gebeurt er bij `som_even(5)`?

```python
def som_even(n):
    if n == 0:
        return 0
    return n + som_even(n - 2)
```

**c.** (traceren en uitleggen; basisroute: huiswerk)

```python
def omhoog(n):
    if n == 0:
        return 0
    return 1 + omhoog(n + 1)

print(omhoog(3))
```

**d.** (uitleggen) Maak de zin af: "Een recursieve functie stopt alleen als ..."

## Opdracht 4: zelf schrijven, en vergelijken met een lus (huiswerk)

Op de computer.

**a.** (schrijven) Schrijf een recursieve functie `macht(grondtal, n)` die grondtal tot de macht n uitrekent, zonder `**` te gebruiken. Bedenk eerst:

- Het basisgeval: elk getal tot de macht 0 is 1.
- De recursieve stap: 2⁵ is 2 keer 2⁴.

Test: `macht(2, 10)` moet 1024 geven, `macht(3, 4)` moet 81 geven en `macht(5, 0)` moet 1 geven.

**b.** (schrijven; basisroute) Schrijf dezelfde functie met een `for`-lus en noem hem `macht_lus`. Welke van de twee vind je eenvoudiger te lezen? Welke heeft de meeste kaders nodig voor `macht(2, 10)`, en hoeveel?

**c.** (traceren en uitleggen; verdiepingsroute) Typ de functie `blokjes` over en ook de versie met een lus:

```python
def blokjes_lus(n):
    totaal = 0
    for i in range(1, n + 1):
        totaal = totaal + i
    return totaal
```

Roep allebei aan met 100 en met 2000. Wat gebeurt er? Zoek met proberen de grootste n waarbij `blokjes(n)` nog werkt. Leg uit waar die grens vandaan komt, en waarom de lus er geen last van heeft.

## Opdracht 5: dozen in dozen (verdiepingsroute)

Een lijst kan lijsten bevatten, en die weer lijsten:

```python
doos = [5, [2, 3], [1, [4, 6]]]
```

**a.** (traceren) Op papier. Tel alle getallen in `doos` bij elkaar op. Hoeveel lijsten zijn er in totaal, de buitenste meegeteld?

**b.** (schrijven) Op de computer; wat in de les niet af is, maak je thuis af. Schrijf een functie `som_alles(doos)` die alle getallen optelt, hoe diep ze ook zitten. Loop met een `for`-lus door de doos. Bij elk ding zijn er twee mogelijkheden: het is een getal, of het is zelf weer een doos. Met `type(ding) == list` vraag je of iets een lijst is.

Test: `som_alles(doos)` moet 21 geven, `som_alles([1, 2, 3])` moet 6 geven en `som_alles([])` moet 0 geven.

**c.** (uitleggen, huiswerk) Waar zit in jouw functie het basisgeval? Waarom lukt dit niet met alleen lussen in lussen, als je vooraf niet weet hoe diep de dozen gaan?

**d.** (schrijven, huiswerk) Schrijf een functie `diepte(doos)` die teruggeeft hoeveel lagen diep de dozen gaan. `diepte([1, 2])` is 1, `diepte(doos)` is 3.

## Opdracht 6: twee aanroepen per stap (verdiepingsroute, huiswerk)

De rij van Fibonacci begint met 1 en 1. Elk volgend getal is de som van de twee ervoor: 1, 1, 2, 3, 5, 8, ...

```python
def fib(n):
    if n <= 2:
        return 1
    return fib(n - 1) + fib(n - 2)
```

**a.** (traceren) Op papier. Teken alle aanroepen die nodig zijn voor `fib(5)` als een boom: bovenaan `fib(5)`, daaronder de twee aanroepen die hij doet, enzovoort. Hoeveel aanroepen zijn het samen? Hoe vaak wordt `fib(2)` uitgerekend?

**b.** (traceren) Op de computer. Roep `fib(10)`, `fib(25)`, `fib(32)` en `fib(36)` aan. Wat merk je? Ga niet hoger dan 38.

**c.** (uitleggen en schrijven) `fib(30)` doet 1 664 079 aanroepen. Leg met je boom van a uit waarom dat er zoveel zijn. Schrijf daarna een versie met een lus die elk getal van de rij maar één keer uitrekent.

**d.** (uitleggen) Bij `blokjes` was de recursie hooguit onhandig. Wat is hier het probleem? Wat zegt dit over de keuze tussen een lus en recursie?

## Opdracht 7: extra, de torens van Hanoi

Drie stokken: A, B en C. Op A ligt een stapel schijven, de grootste onderop. Je moet de hele stapel naar C brengen. Je mag één schijf tegelijk verplaatsen, en nooit een grotere op een kleinere leggen.

Het idee: om n schijven van A naar C te brengen, breng je eerst n - 1 schijven naar B, dan de grootste naar C, en dan de n - 1 schijven van B naar C.

```python
def hanoi(n, van, naar, via):
    if n > 0:
        hanoi(n - 1, van, via, naar)
        print("Schijf", n, "van", van, "naar", naar)
        hanoi(n - 1, via, naar, van)

hanoi(3, "A", "C", "B")
```

**a.** (traceren) Voer het programma uit en speel de zetten na met drie muntjes of papiertjes van verschillende grootte.

**b.** (uitleggen) Hoeveel zetten zijn er nodig voor 3, 4 en 5 schijven? Zie je de regel? Hoeveel voor 10?

**c.** (uitleggen) Waar zit het basisgeval? Waarom is dit met een lus veel lastiger te schrijven?
