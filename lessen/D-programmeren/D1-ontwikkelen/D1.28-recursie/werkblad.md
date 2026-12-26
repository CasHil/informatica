# Werkblad D1.28: Recursie: een functie die zichzelf aanroept

Naam: ............................................  Klas: ..............

**Dit leer je.** Je speelt een functie na die zichzelf aanroept, en je weet wanneer zo'n functie handig is.

## Opdracht 1: tel de blokjes van een trap

Werk met je buur, op papier. Een trap van hoogte 4 ziet er zo uit. De eerste kolom is 1 blokje hoog, de tweede 2, enzovoort.

```text
         ▢
      ▢  ▢
   ▢  ▢  ▢
▢  ▢  ▢  ▢
```

**a.** Hoeveel blokjes heeft een trap van hoogte 4?

............................................................

**b.** Een trap van hoogte 9 heeft 45 blokjes. Hoeveel blokjes heeft een trap van hoogte 10? En een trap van hoogte 11? Niet tekenen.

............................................................

**c.** Hoe vond je b zo snel? Maak de zinnen af:

Een trap van hoogte 10 heeft ........ blokjes meer dan een trap van hoogte ........

Het aantal blokjes in een trap van hoogte n is ........ plus het aantal blokjes in een trap van hoogte ........

**d.** Stel dat je van geen enkele trap het antwoord krijgt. Bij welke hoogte weet je het aantal blokjes toch meteen?

............................................................

**e.** Kijk naar het spel voor de klas. Wie gaf als eerste een antwoord, en wie als laatste?

............................................................

**f.** Wat deden de anderen in de tussentijd?

............................................................

> **Zo werkt een recursieve functie.** De functie `blokjes` roept zichzelf aan. Elke aanroep krijgt een eigen kader met een eigen `n`; een kader dat op een antwoord wacht, blijft op de stapel liggen.

```python
1  def blokjes(n):
2      if n == 1:
3          return 1
4      return n + blokjes(n - 1)
```

| Woord | Betekenis | In `blokjes` |
| --- | --- | --- |
| recursieve functie | een functie die zichzelf aanroept | regel 4 roept `blokjes` aan |
| basisgeval | de waarde waarbij de functie zichzelf niet meer aanroept; vaak geeft hij dan meteen het antwoord | regel 2 en 3: `n` is 1 |
| recursieve stap | de functie roept zichzelf aan met een waarde die dichter bij het basisgeval ligt | regel 4: `n - 1` |

Een **kader** is het blok met de vakjes van één aanroep. De **bladwijzer** is de regel waar die aanroep wacht.

Naspelen doe je met een tabel: eerst de vragen van boven naar beneden, dan de antwoorden van onder naar boven.

| aanroep | n | wacht op | geeft terug |
| --- | --- | --- | --- |
| `blokjes(3)` | 3 | `blokjes(2)` | 3 + 3 = 6 |
| `blokjes(2)` | 2 | `blokjes(1)` | 2 + 1 = 3 |
| `blokjes(1)` | 1 | niets (basisgeval) | 1 |

## Opdracht 2: speel faculteit na

De faculteit van 4 is 4 × 3 × 2 × 1. Dat is het product van alle getallen van 4 tot en met 1.

```python
1  def faculteit(n):
2      if n == 1:
3          return 1
4      return n * faculteit(n - 1)
```

**a.** Samen: welke regels zijn het basisgeval?

............................................................

**b.** Welke regel is de recursieve stap?

............................................................

**c.** Komt elke stap dichter bij het basisgeval?

............................................................

**d.** Met je buur: speel `faculteit(4)` na. De eerste rij is half ingevuld.

| aanroep | n | wacht op | geeft terug |
| --- | --- | --- | --- |
| `faculteit(4)` | 4 | `faculteit(3)` | |
| | | | |
| | | | |
| | | | |

**e.** Alleen: wat geeft `faculteit(5)`? Gebruik je tabel van d.

............................................................

## Opdracht 3: print voor of na de aanroep (basisroute, 3d voor beide)

Op papier. Teken bij elke vraag de stapel kaders.

**a.** Deze functie ken je uit D1.12. Wat komt er op het scherm?

```python
def aftellen(n):
    if n > 0:
        print(n)
        aftellen(n - 1)

aftellen(3)
```

............................................................

**b.** Twee regels zijn omgewisseld. Wat komt er nu op het scherm?

```python
def tellen(n):
    if n > 0:
        tellen(n - 1)
        print(n)

tellen(3)
```

............................................................

**c.** Welk kader print nu als eerste, en waarom?

............................................................

**d.** Beide routes. Wat komt er op het scherm?

```python
def heen_en_terug(n):
    if n > 0:
        print(n)
        heen_en_terug(n - 1)
        print(n)

heen_en_terug(2)
```

............................................................

**e.** Deze drie functies hebben geen `return`. Bij welke waarde van `n` roepen ze zichzelf niet meer aan? Dat is hun basisgeval.

............................................................

## Opdracht 4: repareer kapotte functies

Op papier. Elke functie hieronder kan een `RecursionError` geven: Python stopt omdat er te veel aanroepen op elkaar liggen. Vul bij elke functie de tabel eronder in.

**a.** Alleen de basisroute. Wat gebeurt er bij `som_tot(3)`?

```python
def som_tot(n):
    return n + som_tot(n - 1)

print(som_tot(3))
```

| wat gaat er mis? | bij welke waarde van n? | hoe los je het op? |
| --- | --- | --- |
| | | |

**b.** Deze functie telt de even getallen op tot en met n. `som_even(6)` geeft 12. Wat gebeurt er bij `som_even(5)`?

```python
def som_even(n):
    if n == 0:
        return 0
    return n + som_even(n - 2)
```

| wat gaat er mis? | bij welke waarde van n? | hoe los je het op? |
| --- | --- | --- |
| | | |

**c.** Alleen de basisroute. Wat gebeurt er bij `omhoog(3)`?

```python
def omhoog(n):
    if n == 0:
        return 0
    return 1 + omhoog(n + 1)

print(omhoog(3))
```

| wat gaat er mis? | bij welke waarde van n? | hoe los je het op? |
| --- | --- | --- |
| | | |

**d.** Maak de zin af: "Een recursieve functie stopt alleen als ..."

............................................................

## Opdracht 5: schrijf macht, en vergelijk met een lus

Op de computer.

**a.** Schrijf een recursieve functie `macht(grondtal, n)` die grondtal tot de macht n uitrekent, zonder `**` te gebruiken. Bedenk eerst:

- Het basisgeval: elk getal tot de macht 0 is 1.
- De recursieve stap: 2⁵ is 2 keer 2⁴.

Test: `macht(2, 10)` moet 1024 geven, `macht(3, 4)` moet 81 geven en `macht(5, 0)` moet 1 geven.

**b.** Alleen de basisroute. Schrijf dezelfde functie met een `for`-lus en noem hem `macht_lus`.

**c.** Alleen de basisroute. Welke van de twee vind je eenvoudiger te lezen? Waarom?

............................................................

**d.** Alleen de basisroute. Welke van de twee heeft de meeste kaders nodig voor `macht(2, 10)`, en hoeveel?

............................................................

**e.** Alleen de verdiepingsroute. Typ de functie `blokjes` over en ook deze versie met een lus. Roep allebei aan met 100 en met 2000. Wat gebeurt er?

```python
def blokjes_lus(n):
    totaal = 0
    for i in range(1, n + 1):
        totaal = totaal + i
    return totaal
```

............................................................

**f.** Alleen de verdiepingsroute. Zoek met proberen de grootste n waarbij `blokjes(n)` nog werkt.

............................................................

**g.** Alleen de verdiepingsroute. Waar komt die grens vandaan? En waarom heeft de lus er geen last van?

............................................................

## Opdracht 6: tel dozen in dozen op (verdiepingsroute)

Een lijst kan lijsten bevatten, en die weer lijsten:

```python
doos = [5, [2, 3], [1, [4, 6]]]
```

**a.** Op papier: tel alle getallen in `doos` bij elkaar op.

............................................................

**b.** Hoeveel lijsten zijn er in totaal, de buitenste meegeteld?

............................................................

**c.** Op de computer: schrijf een functie `som_alles(doos)` die alle getallen optelt, hoe diep ze ook zitten. Loop met een `for`-lus door de doos. Bij elk ding zijn er twee mogelijkheden: het is een getal, of het is zelf weer een doos. Met `type(ding) == list` vraag je of iets een lijst is.

Test: `som_alles(doos)` moet 21 geven, `som_alles([1, 2, 3])` moet 6 geven en `som_alles([])` moet 0 geven.

**d.** Bij welke dozen roept jouw functie zichzelf niet aan? Dat is het basisgeval.

............................................................

**e.** Waarom lukt dit niet met alleen lussen in lussen, als je vooraf niet weet hoe diep de dozen gaan?

............................................................

**f.** Schrijf een functie `diepte(doos)` die teruggeeft hoeveel lagen diep de dozen gaan. `diepte([1, 2])` is 1, `diepte(doos)` is 3.

## Opdracht 7: tel de aanroepen van Fibonacci (extra)

De rij van Fibonacci begint met 1 en 1. Elk volgend getal is de som van de twee ervoor: 1, 1, 2, 3, 5, 8, ...

```python
def fib(n):
    if n <= 2:
        return 1
    return fib(n - 1) + fib(n - 2)
```

**a.** Op papier: teken alle aanroepen die nodig zijn voor `fib(5)` als een boom. Bovenaan `fib(5)`, daaronder de twee aanroepen die hij doet, enzovoort.

**b.** Hoeveel aanroepen zijn het samen?

............................................................

**c.** Hoe vaak wordt `fib(2)` uitgerekend?

............................................................

**d.** Op de computer: roep `fib(10)`, `fib(25)`, `fib(32)` en `fib(36)` aan. Wat merk je? Ga niet hoger dan 38: dan duurt het veel te lang.

............................................................

**e.** `fib(30)` doet 1 664 079 aanroepen. Leg met je boom van a uit waarom dat er zoveel zijn.

............................................................

**f.** Schrijf een versie met een lus die elk getal van de rij maar één keer uitrekent.

**g.** Bij `blokjes` was de recursie hooguit onhandig. Wat is hier het probleem?

............................................................

**h.** Wat zegt dit over de keuze tussen een lus en recursie?

............................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Wat is er bij hoogte 10 nieuw, vergeleken met hoogte 9?
- **Opdracht 1, hint 2.** Bij c: tel voor hoogte 4 de laatste kolom en de rest van de trap apart.
- **Opdracht 2, hint 1.** Leg de code van `faculteit` naast die van `blokjes`. Wat is hetzelfde?
- **Opdracht 2, hint 2.** Bij d: de tweede rij begint met `faculteit(3)`. Vul eerst alle vragen in, van boven naar beneden.
- **Opdracht 3, hint 1.** Teken voor elke aanroep een kader. Wat doet dat kader als eerste: printen of aanroepen?
- **Opdracht 3, hint 2.** Bij b: `tellen(3)` roept eerst `tellen(2)` aan. De `print(3)` moet dus wachten.
- **Opdracht 4, hint 1.** Schrijf de waarden van `n` op die na elkaar komen. Waar stopt het?
- **Opdracht 4, hint 2.** Bij b: begin met 5 en trek er steeds 2 af. Kom je op 0?
- **Opdracht 5, hint 1.** Kijk naar `blokjes`. Wat wordt jouw basisgeval, en wat jouw stap?
- **Opdracht 5, hint 2.** Begin met `if n == 0:` en daaronder `return 1`.
- **Opdracht 6, hint 1.** Wat doe je als `ding` een getal is? En wie kan een kleinere doos optellen?
- **Opdracht 6, hint 2.** Begin met `totaal = 0` en `for ding in doos:`, en daarbinnen een `if` met `type(ding) == list`.
- **Opdracht 6, hint 3.** Speel je functie na met alleen de binnenste doos. Wat komt eruit, en waar heb je dat nodig?
- **Opdracht 7, hint 1.** Zet onder `fib(5)` eerst `fib(4)` en `fib(3)`. Wat roept elk daarvan aan?
- **Opdracht 7, hint 2.** Bij f: onthoud steeds alleen de laatste twee getallen van de rij.
