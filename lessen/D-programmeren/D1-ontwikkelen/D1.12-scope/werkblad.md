# Werkblad D1.12: Scope: welke variabelen een functie kan zien

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leert waarom een programma soms niet kan vinden wat je net hebt uitgerekend.

## Opdracht 1: voorspel

Doe deze opdracht met je buur. Schrijf bij elk programma op wat er volgens jullie op het scherm komt. Probeer het niet uit: het gaat om jullie voorspelling.

**a.**

```python
def feest():
    leeftijd = 16
    print("Binnen:", leeftijd)

leeftijd = 15
feest()
print("Buiten:", leeftijd)
```

..............................................................................

**b.**

```python
def bereken():
    totaal = 3 + 4

bereken()
print(totaal)
```

..............................................................................

**c.**

```python
def verhoog(x):
    x = x + 1

score = 10
verhoog(score)
print(score)
```

..............................................................................

**d.** Wacht tot de bespreking. Wat hebben de drie programma's gemeen? Schrijf de regel op in één zin.

..............................................................................

## Opdracht 2: teken de vakjes

> **Zo werken lokale en globale variabelen**
>
> - Bij elke aanroep krijgt een functie een **eigen kader** met vakjes. Als de functie klaar is, verdwijnt het kader.
> - Een vakje in zo'n kader heet een **lokale variabele**. Ook een parameter is een lokale variabele.
> - Het **hoofdprogramma** zijn de regels die niet in een `def` staan. Een vakje daarvan heet een **globale variabele**.
> - Waar je een variabele kunt gebruiken, heet de **scope** van die variabele. Bij een lokale variabele is dat alleen binnen de functie.
> - Een functie krijgt gegevens **via de parameters** en geeft de uitkomst terug **met return**. Zo zie je al aan de aanroep wat de functie gebruikt.
>
> ```python
> def verhoog(x):             # x is lokaal: een vakje in het kader van verhoog
>     x = x + 1
>     return x                # alleen de waarde gaat terug, het kader verdwijnt
>
> score = 10                  # score is globaal: een vakje van het hoofdprogramma
> score = verhoog(score)      # de waarde 10 gaat erin, de waarde 11 komt terug
> ```

Vul bij elk moment in welke vakjes er zijn en wat erin zit. Bestaat een kader niet (meer), zet er dan een streep door. Programma a doen we samen, b doe je met je buur en c alleen.

**a.** Vul de tabel in en schrijf de uitvoer op.

```python
1  def korting(prijs):
2      prijs = prijs - 5
3      return prijs
4
5  prijs = 20
6  nieuw = korting(prijs)
7  print(prijs, nieuw)
```

| moment | vakjes van het hoofdprogramma | kader van `korting` |
| --- | --- | --- |
| net na regel 5 | | |
| net na regel 2 | | |
| net na regel 6 | | |

Uitvoer: ..........

**b.** Vul de tabel in en schrijf de uitvoer op.

```python
1  def wissel(a, b):
2      hulp = a
3      a = b
4      b = hulp
5
6  a = 1
7  b = 2
8  wissel(a, b)
9  print(a, b)
```

| moment | vakjes van het hoofdprogramma | kader van `wissel` |
| --- | --- | --- |
| net na regel 7 | | |
| net na regel 4 | | |
| net na regel 8 | | |

Uitvoer: ..........

**c.** Schrijf de uitvoer op.

```python
1  def verdubbel(getal):
2      getal = getal * 2
3      return getal
4
5  getal = 4
6  verdubbel(getal)
7  antwoord = verdubbel(getal)
8  print(getal, antwoord)
```

Uitvoer: ..........

## Opdracht 3: wat verandert er wel en niet? (havo)

Doe deze opdracht op papier. Schrijf bij elk programma op wat er op het scherm komt. Krijg je een foutmelding, schrijf dan op op welke regel en waarom.

**a.**

```python
1  def reset():
2      score = 0
3
4  score = 50
5  reset()
6  print(score)
```

..............................................................................

**b.**

```python
1  def maak_groet():
2      groet = "Hoi"
3
4  maak_groet()
5  print(groet)
```

..............................................................................

**c.**

```python
1  def plus(a):
2      a = a + 5
3      return a
4
5  a = 1
6  b = plus(a)
7  print(a, b)
```

..............................................................................

**d.**

```python
1  def toon():
2      print(naam)
3
4  naam = "Yara"
5  toon()
```

..............................................................................

## Opdracht 4: de uitkomst naar buiten krijgen

Doe deze opdracht op de computer.

```python
1  def bereken_totaal(prijs, aantal):
2      totaal = prijs * aantal
3
4  bereken_totaal(3, 4)
5  print("Je betaalt", totaal)
```

**a.** Typ het programma over en start het. Welke foutmelding krijg je?

..............................................................................

**b.** Welke regel noemt de foutmelding? ..........

**c.** De functie heeft `totaal` toch uitgerekend. Leg uit waarom regel 5 er niet bij kan.

..............................................................................

**d.** Verbeter het programma zonder `print` in de functie te zetten. Je verandert iets op twee plekken. Er moet `Je betaalt 12` op het scherm komen.

**e.** Daan voegt alleen `return totaal` toe aan de functie. De foutmelding blijft. Wat is Daan vergeten?

..............................................................................

## Opdracht 5: een functie die naar buiten kijkt

```python
punten = 0
bonus = 10

def geef_bonus():
    nieuw = punten + bonus
    print(nieuw)

geef_bonus()
print(punten)
```

**a.** Wat komt er op het scherm?

..............................................................................

**b.** Welke vakjes van het hoofdprogramma leest de functie? ..........

**c.** Na de aanroep moet `punten` echt 10 zijn. Herschrijf het programma: de functie krijgt `punten` en `bonus` als parameters en geeft de nieuwe punten terug. De functie print zelf niets.

**d.** Vergelijk je nieuwe aanroep met `geef_bonus()`. Welke vakjes gebruikt de functie, en waar blijft de uitkomst? Bij welke aanroep kun je dat zien?

..............................................................................

Noor probeert het zo:

```python
teller = 0

def tel():
    teller = teller + 1

tel()
print(teller)
```

**e.** (vwo) Start het programma. Welke foutmelding krijg je?

..............................................................................

**f.** (vwo) Leg de foutmelding uit met deze regel: staat er in een functie `naam = ...`, dan is dat een eigen vakje van de functie.

..............................................................................

**g.** (vwo) Python heeft het woord `global` om dit toch te laten werken. Los het op zonder dat woord.

## Opdracht 6: een stapel kaders (vwo)

Doe deze opdracht op papier.

```python
1  def kwadraat(x):
2      return x * x
3
4  def som_kwadraten(x, y):
5      return kwadraat(x) + kwadraat(y)
6
7  print(som_kwadraten(3, 4))
```

**a.** Wat komt er op het scherm? ..........

**b.** Python is voor de tweede keer op regel 2. Teken de kaders die er op dat moment zijn, met de vakjes en hun waarden.

**c.** Bij welke regels liggen op dat moment de bladwijzers? ..........

**d.** Er zijn op dat moment twee vakjes die `x` heten. Welke gebruikt regel 2?

..............................................................................

**e.** Hoe weet Python dat?

..............................................................................

Een functie mag ook zichzelf aanroepen:

```python
def aftellen(n):
    if n > 0:
        print(n)
        aftellen(n - 1)

aftellen(3)
```

**f.** Wat komt er op het scherm?

..............................................................................

**g.** Teken de stapel kaders van `aftellen` op het moment dat die het hoogst is. Zet in elk kader de waarde van `n`.

..............................................................................

**h.** Zet in `aftellen` de regel `print(n)` onder de regel `aftellen(n - 1)`. Voorspel wat er op het scherm komt en leg het uit met je stapel kaders.

## Opdracht 7: twee keer dezelfde naam

```python
def maak_naam():
    naam = "Daan"
    return naam

maak_naam()
print(naam)
```

**a.** Dit programma geeft een foutmelding. Welke?

..............................................................................

**b.** Waarom krijg je die foutmelding?

..............................................................................

**c.** Verbeter het programma door één regel te veranderen. Schrijf de nieuwe regel op.

..............................................................................

Twee functies gebruiken allebei een variabele `uitkomst`:

```python
def som(a, b):
    uitkomst = a + b
    return uitkomst

def product(a, b):
    uitkomst = a * b
    return uitkomst

print(som(2, 3), product(2, 3))
```

**d.** Voorspel wat er op het scherm komt. ..........

**e.** Zitten de twee vakjes `uitkomst` elkaar in de weg? Leg uit waarom.

..............................................................................

**f.** Stel dat twee klasgenoten elk een van deze functies hebben geschreven, zonder te overleggen. Waarom is het dan prettig dat variabelen in een functie lokaal zijn?

..............................................................................

**g.** (extra) Schrijf een programma dat `1`, `2`, `3`, `2`, `1` onder elkaar print. Elke variabele heet `getal`. Gebruik twee functies zonder parameters.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Volg de regels in de volgorde waarin Python ze uitvoert. Gok gerust: het is een voorspelling.
- **Opdracht 2, hint 1.** Maak voor elke naam een vakje. Staat het bij het hoofdprogramma of in het kader van de functie?
- **Opdracht 2, hint 2.** Wat gaat er bij de aanroep de functie in: het vakje of de waarde? Lees in het kader wat er na afloop gebeurt.
- **Opdracht 3, hint 1.** Teken eerst voor elk programma twee vakken: hoofdprogramma en kader.
- **Opdracht 3, hint 2.** Bij a: in welk vak zet je het vakje van `score = 0`? Kijk dan waar regel 6 staat.
- **Opdracht 4, hint 1.** Waar zit het vakje `totaal`? Bestaat dat nog op regel 5?
- **Opdracht 4, hint 2.** Bij d: welk woord stuurt een waarde uit de functie? Kijk daarna wat regel 4 met die waarde doet.
- **Opdracht 5, hint 1.** Zoek bij elke naam eerst in het kader, daarna bij het hoofdprogramma.
- **Opdracht 5, hint 2.** Bij c begin je met `def geef_bonus(punten, bonus):`. Hoe komt de uitkomst terug?
- **Opdracht 6, hint 1.** Begin op regel 7. Teken een kader bij elke aanroep en streep het door als de functie klaar is.
- **Opdracht 6, hint 2.** Eerst komt het kader van `som_kwadraten`, met `x` 3 en `y` 4. Wat komt daarbovenop?
- **Opdracht 7, hint 1.** Wat gebeurt er op de regel `maak_naam()` met de waarde die terugkomt?
- **Opdracht 7, hint 2.** Bij g: hoeveel vakjes `getal` kunnen er tegelijk bestaan?
- **Opdracht 7, hint 3.** Bij g: teken de kaders. Wanneer kan een eerder `getal` nog een keer op het scherm komen?
