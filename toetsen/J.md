# Toetsvragen J: Programmeerparadigma's

## J1.1-1 (T1, havo en vwo)

Zegt de regel vooral hoe of vooral wat? Geef bij elke regel een reden.

1. `levens = levens - 1`
2. `hoogste = max(scores)`

### Antwoord

- (1) 1: hoe. Jij schrijft een stap op en de toestand van `levens` verandert.
- (1) 2: wat. Je zegt dat je de hoogste wilt, niet hoe die gevonden wordt.

## J1.1-2 (R, havo en vwo)

Wat is een programmeerparadigma?

- A. Een taal waarin je programma's schrijft.
- B. Een manier van denken over programma's.
- C. Een programma dat code controleert.

### Antwoord

- (1) B

## J1.1-3 (I, havo en vwo)

Iemand zegt: "Bij declaratief programmeren snapt de computer vanzelf wat je bedoelt." Beoordeel dat. Gebruik `sorted(namen)` als voorbeeld.

### Antwoord

- (1) Niet waar: iemand heeft de stappen van `sorted` al geschreven. De computer voert die uit.
- (1) Je moet nog steeds precies zeggen wat je wilt. `sorted(namen)` zet hoofdletters voor kleine letters, ook als je dat niet bedoelde.

## J1.1-4 (T1, havo en vwo)

Gegeven is `getallen = [3, 8, 2]`. Schrijf code die de som uitrekent op een imperatieve manier. Schrijf daarna een declaratieve regel die hetzelfde doet.

### Antwoord

- (1) Een lus met een teller, bijvoorbeeld `som = 0` en dan `for g in getallen: som = som + g`.
- (1) `som = sum(getallen)`

## J1.2-1 (T1, havo en vwo)

```python
stand = 0

def a(x):
    return x * 2 + 1

def b(x):
    global stand
    stand = stand + x
    return stand
```

Welke functie is zuiver? Leg uit waarom de andere dat niet is.

### Antwoord

- (1) `a`. Een reden hoeft niet: dezelfde invoer geeft altijd dezelfde uitkomst, en er verandert niets buiten de functie.
- (1) `b` verandert `stand` buiten de functie. Bij dezelfde invoer komt er de tweede keer iets anders uit.

## J1.2-2 (T2, havo en vwo)

```python
def halveer(getallen):
    for i in range(len(getallen)):
        getallen[i] = getallen[i] / 2
    return getallen
```

Leg uit wat de bijwerking van deze functie is. Schrijf een zuivere versie.

### Antwoord

- (1) De functie verandert de lijst van degene die de functie aanroept.
- (1) De zuivere versie maakt een nieuwe lijst en laat de oude met rust.
- (1) Bijvoorbeeld `return [g / 2 for g in getallen]`.

## J1.2-3 (I, havo en vwo)

Een team heeft honderd zuivere functies en één functie die alles naar een bestand schrijft. Een lid zegt: "Die ene is niet zuiver, dus ons programma is niet functioneel." Beoordeel dat. Waarom is het handig dat de rest wel zuiver is?

### Antwoord

- (1) Niet waar: de kern van een functioneel programma bestaat uit zuivere functies. Ergens moet het programma ook iets naar buiten sturen.
- (1) Zuivere functies kun je los testen: je geeft invoer en vergelijkt de uitkomst, zonder bestand.

## J1.3-1 (T1, havo en vwo)

```python
def plus_tien(x):
    return x + 10

def is_groot(x):
    return x > 20

getallen = [5, 15, 25]
print(list(map(plus_tien, getallen)))
print(list(filter(is_groot, getallen)))
```

Schrijf de uitvoer op.

### Antwoord

- (1) `[15, 25, 35]`
- (1) `[25]`

## J1.3-2 (T1, havo en vwo)

Gegeven is `woorden = ["ui", "banaan", "kiwi", "citroen"]`. Schrijf code met `filter` die alleen woorden van meer dan 4 letters overhoudt. Een hulpfunctie erbij mag. Wat is de uitkomst?

### Antwoord

- (1) Een hulpfunctie die True of False geeft, bijvoorbeeld `def lang(w): return len(w) > 4`. Ook goed: een `lambda` in de `filter`.
- (1) `list(filter(lang, woorden))`, met `lang` zonder haakjes.
- (1) `['banaan', 'citroen']`

## J1.3-3 (R, havo en vwo)

Wat doen `map`, `filter` en `reduce` met een lijst?

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: `map` zet elk element om, `filter` houdt de elementen over waarvoor het antwoord True is, en `reduce` maakt van de lijst één waarde.

## J1.3-4 (I, havo en vwo)

Iemand schrijft `map(dubbel(), getallen)` en krijgt een foutmelding. Leg uit wat er misgaat en waarom `dubbel` zonder haakjes wel werkt.

### Antwoord

- (1) Met haakjes roep je `dubbel` meteen aan, zonder invoer. Dat geeft een fout.
- (1) Zonder haakjes geef je de functie zelf mee, als waarde. `map` roept die daarna aan voor elk element.

## J1.4-1 (T1, havo en vwo)

```python
def f(lijst):
    if lijst == []:
        return 0
    return lijst[0] + f(lijst[1:])

print(f([4, 1, 6]))
```

Schrijf op met welke lijsten `f` wordt aangeroepen, in volgorde. Wat komt er op het scherm?

### Antwoord

- (1) `[4, 1, 6]`, `[1, 6]`, `[6]` en `[]`.
- (1) `11`

## J1.4-2 (T2, havo en vwo)

Vul de functie aan, zodat `grootste` recursief het grootste getal van een niet-lege lijst geeft.

```python
def grootste(lijst):
    if len(lijst) == 1:
        return ...
    rest = grootste(...)
    if lijst[0] > rest:
        return lijst[0]
    return ...
```

### Antwoord

- (1) `return lijst[0]` in het basisgeval.
- (1) `rest = grootste(lijst[1:])`
- (1) `return rest`

## J1.4-3 (T1, havo en vwo)

In een recursieve functie staat per ongeluk `som(lijst)` in plaats van `som(lijst[1:])`. Er is wel een basisgeval voor de lege lijst. Wat gebeurt er, en waarom helpt het basisgeval niet?

### Antwoord

- (1) De functie roept zichzelf steeds aan met dezelfde lijst, tot Python stopt met een foutmelding.
- (1) De lijst wordt nooit kleiner, dus het basisgeval wordt nooit bereikt.

## J1.4-4 (T1, havo en vwo)

```python
def g(n):
    if n == 0:
        return 1
    return 2 * g(n - 1)

print(g(3))
```

Schrijf op wat elke aanroep teruggeeft, te beginnen bij het basisgeval. Wat komt er op het scherm?

### Antwoord

- (1) `g(0)` geeft 1, `g(1)` geeft 2 en `g(2)` geeft 4.
- (1) `8`

## J1.5-1 (T1, havo en vwo)

```python
class Spaarpot:
    def __init__(self, start):
        self.geld = start

    def haal(self, bedrag):
        if bedrag <= self.geld:
            self.geld = self.geld - bedrag

rood = Spaarpot(10)
blauw = Spaarpot(4)
rood.haal(3)
blauw.haal(6)
print(rood.geld, blauw.geld)
```

Schrijf de uitvoer op. Welk object is `self` bij `blauw.haal(6)`?

### Antwoord

- (1) `7 4`: uit blauw kan geen 6, want daar zit maar 4 in.
- (1) `blauw`

## J1.5-2 (T2, havo en vwo)

```python
class Lamp:
    def __init__(self):
        self.aan = False
        self.keren = 0
```

Schrijf een methode `druk` die de lamp aanzet als die uit is, en uitzet als die aan is. Elke keer dat de lamp aangaat, telt `keren` er 1 bij.

### Antwoord

- (1) `def druk(self):` met in de methode overal `self.` voor de gegevens.
- (1) `self.aan` wisselt: van False naar True en andersom.
- (1) `self.keren = self.keren + 1`, alleen als de lamp aangaat.

## J1.5-3 (R, havo en vwo)

Wat is het verschil tussen een klasse en een object?

### Antwoord

- (1) Een klasse is de mal: die beschrijft welke gegevens en methoden er zijn.
- (1) Een object is één ding dat met die mal is gemaakt, met eigen gegevens.

## J1.5-4 (I, havo en vwo)

Een spel bewaart de levens van elke speler in losse variabelen: `levens1`, `levens2` en `levens3`. Er komen misschien honderd spelers. Geef twee redenen waarom een klasse `Speler` beter past. Noem ook een geval waarin een klasse overdreven is.

### Antwoord

- (1) Elke speler wordt een object met eigen gegevens. Honderd spelers zijn dan honderd objecten uit dezelfde mal.
- (1) De methoden die bij een speler horen, staan op één plek. Ook goed: een andere juiste tweede reden, bijvoorbeeld dat je alle spelers in één lijst zet en met een lus langsgaat.
- (1) Bijvoorbeeld bij een kort script dat één keer een getal uitrekent en niets hoeft te onthouden.

## J1.6-1 (T1, havo en vwo)

```python
class Voertuig:
    def wielen(self):
        return 4

    def tekst(self):
        return "wielen: " + str(self.wielen())

class Motor(Voertuig):
    def wielen(self):
        return 2

class Bus(Voertuig):
    pass

for v in [Motor(), Bus()]:
    print(v.tekst())
```

Schrijf de uitvoer op. In welke klasse vindt Python de methode `tekst` voor een `Motor`?

### Antwoord

- (1) `wielen: 2` en daarna `wielen: 4`.
- (1) In `Voertuig`, want in `Motor` staat die methode niet.

## J1.6-2 (T2, havo en vwo)

```python
class Kaartje:
    def prijs(self):
        return 12
```

Schrijf een subklasse `Kinderkaartje` waarvan de prijs de helft is van een gewoon kaartje. Als de gewone prijs verandert, moet de kinderprijs mee veranderen. Hoe reken je daarna de totale prijs uit van een lijst `mand` met allebei de soorten?

### Antwoord

- (1) `class Kinderkaartje(Kaartje):` met een eigen methode `prijs`.
- (1) `return super().prijs() / 2`, dus niet het getal 6.
- (1) `sum(k.prijs() for k in mand)`, of een lus. Je hoeft de soort niet te controleren.

## J1.6-3 (T1, havo en vwo)

```python
class Dier:
    def eet(self):
        return "gras"

class Leeuw(Dier):
    def eet(self):
        return "vlees"

class Koe(Dier):
    pass
```

Wat geeft `Leeuw().eet()` en wat geeft `Koe().eet()`? Hoe heet het dat dezelfde aanroep bij verschillende klassen iets anders doet?

### Antwoord

- (1) `"vlees"` en `"gras"`.
- (1) Polymorfie. Ook goed: polymorfisme.

## J1.7-1 (T1, havo en vwo)

Drie programma's tellen hoeveel fietsen er te huur zijn. Bij welk paradigma hoort elk kenmerk? Kies uit imperatief, functioneel en objectgeoriënteerd.

1. Een variabele `n` wordt in een lus steeds 1 hoger.
2. Elke fiets is een object dat zelf weet of het verhuurd is.
3. Het antwoord is één uitdrukking met `filter`, en er verandert niets.

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: 1 imperatief, 2 objectgeoriënteerd, 3 functioneel.

## J1.7-2 (I, havo en vwo)

Een programma dat woorden telt, bestaat in een versie met een lus en in een functionele versie. Er komt een eis bij: woorden met een hoofdletter tellen niet mee. Leg voor beide versies uit waar je ingrijpt. In welke versie is de kans op een fout kleiner, en waarom?

### Antwoord

- (1) In de lus komt er een `if` bij, of verandert de voorwaarde van de `if` die er al staat. In de functionele versie verandert alleen de hulpfunctie, of er komt een `filter` bij.
- (1) Een keuze met een reden, bijvoorbeeld: de functionele versie, want de hulpfunctie kun je los testen. Ook goed: weinig verschil, want beide programma's zijn heel kort.

## J1.7-3 (T2, havo en vwo)

Een programma beheert een parkeerplaats. In de functionele versie geeft `parkeer(plekken, auto)` een nieuwe lijst terug. In de objectgeoriënteerde versie heeft een object `plein` de methode `parkeer(auto)`. Schrijf voor beide versies de regel waarmee je `"XX-11"` parkeert. Wat moet je bij de functionele versie niet vergeten?

### Antwoord

- (1) `plekken = parkeer(plekken, "XX-11")`
- (1) `plein.parkeer("XX-11")`
- (1) De nieuwe lijst bewaren, want de oude lijst verandert niet.

## J1.8-1 (T1, vwo)

Dit zijn de feiten: `ouder(ann, bas)`, `ouder(ann, cor)`, `ouder(bas, dia)` en `ouder(cor, evi)`. Geef alle antwoorden op `ouder(ann, X)`. Geef ook alle antwoorden op `ouder(X, Y), ouder(Y, dia)`.

### Antwoord

- (1) X is bas, en X is cor.
- (1) X is ann en Y is bas.

## J1.9-1 (T2, vwo)

```python
def tellen():
    n = 1
    while True:
        yield n
        n = n + 1

def test(x):
    print("T", x)
    return x % 3 == 0

rij = filter(test, tellen())
print(next(rij))
```

Wat komt er op het scherm? Leg uit waarom dit programma niet eeuwig doorgaat.

### Antwoord

- (1) `T 1`, `T 2`, `T 3` en dan `3`.
- (1) `filter` is lui: die vraagt pas een volgend getal als dat nodig is.
- (1) `next` vraagt om één element. Na de 3 wordt er niets meer gevraagd.

## J2.1-1 (T1, havo en vwo)

Kies bij elk probleem het paradigma dat het best past: functioneel, objectgeoriënteerd of imperatief. Geef bij elk een reden.

1. Een app voor een dierentuin met honderd dieren. Elk dier heeft een verblijf, een gewicht en een gezondheid die veranderen.
2. Uit een lijst looptijden de ongeldige weghalen, de rest omzetten in seconden en de snelste geven.
3. Een programma dat een nieuwe laptop klaarmaakt met zes vaste stappen achter elkaar.

### Antwoord

- (1) 1: objectgeoriënteerd, want er blijven dingen bestaan die veranderen.
- (1) 2: functioneel, want gegevens gaan door een reeks bewerkingen.
- (1) 3: imperatief, want het is een vaste volgorde van stappen.

## J2.1-2 (I, havo en vwo)

Een ontwikkelaar schrijft: "Ik kies functioneel, want dat is modern en ik vind het mooi." Beoordeel dit argument. Schrijf een beter argument voor een programma dat kassabonnen optelt. Gebruik daarin ook een criterium.

### Antwoord

- (1) Een zwak argument: het zegt niets over het probleem.
- (1) Een reden uit het probleem, bijvoorbeeld: "De bonnen gaan door een reeks bewerkingen: filteren, omrekenen, optellen."
- (1) Een criterium, bijvoorbeeld: "Elke stap is een zuivere functie, dus ik kan elke stap los testen."

## J2.1-3 (R, havo en vwo)

Met welke drie criteria vergelijk je twee oplossingen in verschillende paradigma's?

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: begrijpelijk, wijzigbaar en testbaar.

## J2.2-1 (T2, havo en vwo)

```python
def aantal_warm(dagen):
    n = 0
    for graden in dagen:
        if graden >= 25:
            n = n + 1
    return n
```

Zet deze functie om naar een functionele versie. Een hulpfunctie erbij mag. Welke test moet in elk geval in je vangnet zitten, en waarom?

### Antwoord

- (1) Een hulpfunctie, bijvoorbeeld `def warm(g): return g >= 25`. Ook goed: een `lambda` in de `filter`.
- (1) `return len(list(filter(warm, dagen)))`
- (1) Een dag van precies 25 graden, want op de grens gaat het bij omzetten het makkelijkst mis. Ook goed: een lege lijst, met een reden.

## J2.2-2 (T1, havo en vwo)

Je zet een programma om naar een ander paradigma. Zet de stappen in de goede volgorde.

- a. Eén stuk code veranderen.
- b. De uitvoer van het oude programma bewaren, met grensgevallen.
- c. De nieuwe uitvoer vergelijken met de bewaarde uitvoer.

Waar zoek je als de uitvoer opeens niet meer klopt?

### Antwoord

- (1) b, a, c.
- (1) In de code die je hebt veranderd sinds de uitvoer nog klopte.

## J2.3-1 (I, havo en vwo)

Een leerling schrijft in de verantwoording van de eindopdracht alleen voordelen van het gekozen paradigma. Welke twee dingen ontbreken er? Leg uit waarom dat de verantwoording minder sterk maakt.

### Antwoord

- (1) Een nadeel, en een ander paradigma dat ook had gekund.
- (1) Zonder die twee zie je niet dat er echt gekozen is. Elke keuze heeft een prijs, en die moet bij dit probleem te dragen zijn.

## J2.3-2 (T1, havo en vwo)

Je bouwt als eindopdracht een systeem voor laadpalen. Een paal is vrij, bezet of kapot, en dat verandert de hele dag. Welk paradigma past daarbij? Geef een reden die uit het probleem volgt.

### Antwoord

- (1) Objectgeoriënteerd.
- (1) Een laadpaal blijft bestaan en verandert: hij is vrij, bezet of kapot, en hij onthoudt dat zelf.
