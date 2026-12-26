# Antwoorden D1.10: Functies: een stuk code een naam geven

Alle code is uitgevoerd met Python 3.15 en alle uitkomsten zijn daarmee nagekeken. De foutmeldingen zijn die van Python 3.11 en nieuwer; wat er in oudere versies anders is, staat in het lesplan onder Materiaal.

## Opdracht 1

**a.** (T1) Drie regels: regel 4, 8 en 12.

**b.** (T1) Op twintig plekken.

**c.** (T2) Je vergeet er makkelijk één, of je maakt op één plek een typfout. Dan zijn de refreinen niet meer gelijk en dat zie je pas als je het hele lied naleest.

**d.** (I) In een liedboekje staat het refrein één keer uitgeschreven. Daarna staat er alleen nog het woord "Refrein". Dat wil je in een programma ook: het blok één keer schrijven, het een naam geven en daarna alleen de naam noemen.

Het gaat er bij d om dat de leerling het idee zelf zegt. De woorden "functie", "def" en "aanroepen" komen pas daarna.

## Opdracht 2

**a.** (T1) Volgorde: 1, 4, 5, 2, 6, 7, 2, 8, 2.

```text
Een
Klap!
Twee
Klap!
Klap!
```

**b.** (T1) Volgorde: 1, 5, 8, 2, 3, 9, 10, 6.

```text
Klaar?
Af!
Rennen
Gehaald
```

**c.** (T2)

```text
tak
tik
tik
tak
```

De volgorde van de regels bij c is 1, 4, 7, 5, 8, 9, 2, 8, 9, 2, 8, 10, 5. Die hoeven leerlingen niet op te schrijven. Regel 8 komt drie keer langs: de derde keer merkt de lus dat hij klaar is.

Veelgemaakte fouten:

- De volgorde begint met 1, 2: de leerling voert het blok uit bij het lezen van de definitie. Vraag: "Staat er op regel 1 een aanroep of een definitie?"
- Regel 1 (en 5) ontbreekt: niet fout gedacht, wel afgesproken dat de regel met `def` meetelt. Python doet daar iets: hij onthoudt de naam.
- Na het blok gaat de leerling door met de regel onder het blok (bij a: na regel 2 naar regel 4). De leerling vergeet de bladwijzer. Laat een pijl terug tekenen naar de aanroep.
- Bij c `tak tik tak`: de lus doet de aanroep twee keer. `tik tak tik tik tak`: de def-blokken zijn als uitvoer gelezen.

## Opdracht 3

**a.** (T2) Er gebeurt niets, ook geen foutmelding. `groet` zonder haakjes is alleen de naam, geen aanroep. Verbetering: `groet()`.

**b.** (T2) `NameError: name 'groet' is not defined`. Python leest van boven naar beneden en kent de naam op regel 1 nog niet. Verbetering: de definitie boven de aanroep zetten.

**c.** (T2) `IndentationError: expected an indented block after function definition on line 1`. Het programma start niet. Het blok van de functie moet ingesprongen staan. Verbetering: vier spaties voor `print("Hoi")`. "Een foutmelding, want het blok is niet ingesprongen" is genoeg.

**d.** (T2) Er gebeurt niets. De functie is gedefinieerd, maar wordt nergens aangeroepen. Verbetering: onderaan, tegen de kantlijn, `groet()` toevoegen.

## Opdracht 4

**a.** (T1) De regels `print("3")`, `print("2")`, `print("1")` en `print("Start!")` staan er twee keer: regel 2 tot en met 5 en regel 7 tot en met 10.

**b.** (T1)

```python
def aftellen():
    print("3")
    print("2")
    print("1")
    print("Start!")

print("Ronde 1")
aftellen()
print("Ronde 2")
aftellen()
```

Negen regels code (de lege regel niet meegeteld), tegen tien eerst. De winst zit nu nog niet in de lengte, maar in vraag c.

**c.** (T2) Twee regels: `print("Ronde 3")` en `aftellen()`. Zonder functie waren het er vijf.

**d.** (I) Met een `while`:

```python
def aftellen():
    getal = 3
    while getal > 0:
        print(getal)
        getal = getal - 1
    print("Start!")
```

Of met `for i in range(3, 0, -1): print(i)`, als de leerling `range` met drie getallen kent. De rest van het programma merkt er niets van: de aanroepen blijven `aftellen()` en de uitvoer is gelijk. Dat is het punt: wie de functie aanroept, hoeft niet te weten hoe hij het vanbinnen doet.

## Opdracht 5

**a.** (T1)

```python
def lijn():
    print("----------")

lijn()
print("Welkom")
lijn()
print("Menu")
lijn()
```

**b.** (T1) Op één plek: de regel in de functie.

```python
def lijn():
    print("**********")
```

**c.** (T1) Drie plekken.

Veelgemaakte fouten: `lijn` zonder haakjes (er gebeurt niets, en er komt geen foutmelding), de dubbele punt na `def lijn()` vergeten (`SyntaxError`), het blok niet ingesprongen (`IndentationError`).

## Opdracht 6

**a.** (T1)

```text
Start
-----
MENU
-----
Einde
```

**b.** (T1) 1, 4, 9, 10, 5, 2, 6, 7, 2, 11.

**c.** (I) De eerste keer bij regel 10 (de aanroep van `kop`) en bij regel 5 (de eerste aanroep van `lijn`). De tweede keer bij regel 10 en regel 7. Python gaat steeds terug naar de bladwijzer die hij het laatst heeft gelegd.

**d.** (T2) Ja, het werkt en de uitvoer is gelijk.

**e.** (I) Bij een definitie onthoudt Python alleen de naam en het blok. Hij voert het blok niet uit, dus hij merkt dan nog niet dat er `lijn()` in staat. Pas bij de aanroep op regel 10 voert hij het blok van `kop` uit, en dan kent hij `lijn` al. Het gaat alleen mis als de aanroep `kop()` boven een van de twee definities staat.

## Opdracht 7

**a.** (T2) Eigen werk. Let op:

- het refrein staat één keer in het programma, in een functie met een naam die zegt wat het is;
- de definitie staat bovenaan, de coupletten en de aanroepen staan eronder;
- er zijn minstens drie aanroepen.

**b.** (T1) Eén regel in de functie aanpassen is genoeg: alle refreinen veranderen mee.

**c.** (I) Het kan met acht aanroepregels, door steeds te verdubbelen:

```python
def een():
    print("Hoi")

def twee():
    een()
    een()

def vier():
    twee()
    twee()

def acht():
    vier()
    vier()

acht()
acht()
```

Minder lukt niet: met zeven aanroepregels kom je hoogstens tot 12 keer. Eén functie met vier keer `een()` erin, die je vier keer aanroept (4 keer 4), kost ook acht regels.

## Exit-ticket

1. (T1) Een goed antwoord:

   ```python
   def hoera():
       print("Hoera!")

   hoera()
   hoera()
   ```

   Let op de dubbele punt, het inspringen en de haakjes bij de twee aanroepen. Veelgemaakte fouten: `hoera` zonder haakjes bij de aanroep (er gebeurt niets), de dubbele punt vergeten (`SyntaxError`), het blok niet laten inspringen (`IndentationError`) en de aanroep vergeten (er komt niets op het scherm).

2. (T1) De uitvoer is:

   ```text
   2
   1
   3
   ```

   Wie `1 2 1 3` schrijft, voert het blok uit bij de definitie. Wie `1 2 3` schrijft, leest van boven naar beneden zonder op de aanroep te letten.

3. (R) Goed is elk antwoord met een van deze twee: je hoeft iets maar op één plek te veranderen (minder kans op fouten), of het programma wordt korter en leesbaarder doordat het blok een naam heeft. Veelgemaakte fout: "dan is het programma sneller" (de computer is niet sneller, de maker is dat) en "dan hoef je minder te typen" zonder te noemen waarom dat helpt.
