# Werkblad D1.12: Wat een functie wel en niet kan zien

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht Ontdekken: voorspel (in tweetallen)

Schrijf bij elk programma op wat er volgens jullie op het scherm komt. Niet uitproberen: het gaat om jullie voorspelling.

**a.** (traceren)

```python
def feest():
    leeftijd = 16
    print("Binnen:", leeftijd)

leeftijd = 15
feest()
print("Buiten:", leeftijd)
```

**b.** (traceren)

```python
def bereken():
    totaal = 3 + 4

bereken()
print(totaal)
```

**c.** (traceren)

```python
def verhoog(x):
    x = x + 1

score = 10
verhoog(score)
print(score)
```

**d.** (uitleggen) Na de bespreking: wat hebben deze drie programma's gemeen? Schrijf de regel op in één zin.

## Dit heb je nodig

Lees dit pas na de bespreking van de opdracht hierboven.

- Bij elke aanroep krijgt een functie een **eigen kader** met vakjes. Als de functie klaar is, verdwijnt het kader.
- Een vakje in zo'n kader heet een **lokale variabele**. Ook een parameter is een lokale variabele.
- Een vakje van het hoofdprogramma heet een **globale variabele**.
- Een functie krijgt zijn gegevens **via de parameters** en geeft zijn uitkomst terug **met return**.

```python
def verhoog(x):             # x is lokaal: een vakje in het kader van verhoog
    x = x + 1
    return x                # alleen de waarde gaat terug, het kader verdwijnt

score = 10                  # score is globaal: een vakje van het hoofdprogramma
score = verhoog(score)      # de waarde 10 gaat erin, de waarde 11 komt terug
```

## Opdracht 1: samen, teken de vakjes

Vul bij elk moment in welke vakjes er zijn en wat erin zit. Bestaat een kader niet (meer), zet er dan een streep door.

**a.** (traceren) Deze doen we samen.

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

**b.** (traceren) In tweetallen.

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

**c.** (traceren) Alleen.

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

## Opdracht 2: wat verandert er wel en niet? (havo)

Op papier. Schrijf bij elk programma op wat er op het scherm komt. Is het een foutmelding, schrijf dan op welke regel hem geeft en waarom.

**a.** (traceren)

```python
1  def reset():
2      score = 0
3
4  score = 50
5  reset()
6  print(score)
```

**b.** (traceren)

```python
1  def maak_groet():
2      groet = "Hoi"
3
4  maak_groet()
5  print(groet)
```

**c.** (traceren)

```python
1  def plus(a):
2      a = a + 5
3      return a
4
5  a = 1
6  b = plus(a)
7  print(a, b)
```

**d.** (traceren)

```python
1  def toon():
2      print(naam)
3
4  naam = "Yara"
5  toon()
```

## Opdracht 3: de uitkomst naar buiten krijgen (havo en vwo)

Op de computer.

```python
1  def bereken_totaal(prijs, aantal):
2      totaal = prijs * aantal
3
4  bereken_totaal(3, 4)
5  print("Je betaalt", totaal)
```

**a.** (traceren) Typ het programma over en start het. Welke foutmelding krijg je, en op welke regel?

**b.** (uitleggen) De functie heeft `totaal` toch uitgerekend. Leg uit waarom regel 5 er niet bij kan.

**c.** (schrijven) Verbeter het programma zonder `print` in de functie te zetten. Je moet op twee plekken iets veranderen. Er moet `Je betaalt 12` komen te staan.

**d.** (uitleggen) Daan voegt alleen `return totaal` toe aan de functie. De foutmelding blijft. Wat is hij vergeten?

## Opdracht 4: een functie die naar buiten kijkt (huiswerk; onderdeel d alleen vwo)

```python
punten = 0
bonus = 10

def geef_bonus():
    nieuw = punten + bonus
    print(nieuw)

geef_bonus()
print(punten)
```

**a.** (traceren) Wat komt er op het scherm? Welke vakjes van het hoofdprogramma leest de functie?

**b.** (schrijven) Na de aanroep moet `punten` echt 10 zijn. Herschrijf het programma: de functie krijgt `punten` en `bonus` als parameters en geeft de nieuwe punten terug. De functie print zelf niets.

**c.** (uitleggen) Kijk naar de aanroep in jouw nieuwe programma. Wat kun je daaraan zien, wat je aan `geef_bonus()` niet kon zien?

**d.** (traceren, uitleggen en schrijven; vwo) Noor probeert het zo:

```python
teller = 0

def tel():
    teller = teller + 1

tel()
print(teller)
```

Start het programma. Welke foutmelding krijg je? Leg hem uit met de regel "een toekenning in een functie maakt altijd een eigen vakje". Python heeft het woord `global` om dit toch te laten werken. Los het op zonder dat woord.

## Opdracht 5: een stapel kaders (vwo)

Op papier.

```python
1  def kwadraat(x):
2      return x * x
3
4  def som_kwadraten(x, y):
5      return kwadraat(x) + kwadraat(y)
6
7  print(som_kwadraten(3, 4))
```

**a.** (traceren) Wat komt er op het scherm?

**b.** (traceren) Python is voor de tweede keer op regel 2. Teken de kaders die er op dat moment zijn, met de vakjes en hun waarden. Bij welke regels liggen de bladwijzers?

**c.** (uitleggen) Er zijn op dat moment twee vakjes die `x` heten. Welke gebruikt regel 2? Hoe weet Python dat?

**d.** (traceren) Vooruitblik. Een functie mag ook zichzelf aanroepen:

```python
def aftellen(n):
    if n > 0:
        print(n)
        aftellen(n - 1)

aftellen(3)
```

Wat komt er op het scherm? Hoeveel kaders van `aftellen` liggen er op de stapel op het moment dat de stapel het hoogst is, en wat zit er in elk vakje `n`?

## Opdracht 6: twee keer dezelfde naam (huiswerk)

**a.** (uitleggen en schrijven) Dit programma geeft een foutmelding. Welke, en waarom? Verbeter het door één regel te veranderen.

```python
def maak_naam():
    naam = "Daan"
    return naam

maak_naam()
print(naam)
```

**b.** (traceren) Twee functies gebruiken allebei een variabele `uitkomst`. Voorspel wat er op het scherm komt. Zitten de twee elkaar in de weg?

```python
def som(a, b):
    uitkomst = a + b
    return uitkomst

def product(a, b):
    uitkomst = a * b
    return uitkomst

print(som(2, 3), product(2, 3))
```

**c.** (uitleggen) Stel dat twee klasgenoten elk een van deze functies hebben geschreven, zonder met elkaar te overleggen. Waarom is het prettig dat variabelen in een functie lokaal zijn?

## Opdracht 7: extra, raad het getal met functies

Bouw het spel uit D1.9 om, zodat het uit functies bestaat en geen enkele functie een vakje van het hoofdprogramma gebruikt.

**a.** (schrijven) Schrijf een functie `vraag_gok()` die om een getal vraagt en het teruggeeft als heel getal.

**b.** (schrijven) Schrijf een functie `speel(geheim)` die het spel speelt tot het getal geraden is, en die het aantal pogingen teruggeeft.

**c.** (uitleggen) Het hoofdprogramma kiest het geheime getal, roept `speel` aan en print in hoeveel keer het geraden is. Welke variabelen in jouw programma zijn lokaal, en welke globaal?
