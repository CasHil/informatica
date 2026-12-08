# Werkblad D1.10: Functies

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht Ontdekken: het lied (in tweetallen)

Dit programma print een lied met drie coupletten. Na elk couplet komt het refrein.

```python
print("Maandag om half negen")
print("Wij typen door,")
print("wij testen door,")
print("tot het werkt!")
print("Een fout op regel tien")
print("Wij typen door,")
print("wij testen door,")
print("tot het werkt!")
print("Nog een keer proberen")
print("Wij typen door,")
print("wij testen door,")
print("tot het werkt!")
```

**a.** (traceren) De band wil dat het refrein eindigt op `tot de bel gaat!` in plaats van `tot het werkt!`. Omcirkel elke regel die je moet aanpassen. Hoeveel zijn het er?

**b.** (uitleggen) Het lied krijgt twintig coupletten. Op hoeveel plekken moet je de regel dan aanpassen? Wat kan er misgaan?

**c.** (uitleggen) In een liedboekje staat het refrein niet na elk couplet helemaal uitgeschreven. Hoe lost een liedboekje dit op? Hoe zou je dat in een programma willen doen?

## Dit heb je nodig

Lees dit pas na de bespreking van de opdracht hierboven.

```python
def refrein():              # definitie: Python onthoudt het blok onder de naam refrein
    print("La la la")       # het blok staat ingesprongen
    print("Wij gaan door")

refrein()                   # aanroep: Python springt naar het blok, voert het uit en komt terug
```

- Een **functie** is een blok code met een naam.
- Met `def` **definieer** je de functie. Er gebeurt dan nog niets op het scherm.
- Met de naam en twee haakjes **roep** je de functie **aan**. Zo vaak als je wilt.
- De definitie staat boven de eerste aanroep.

## Opdracht 1: samen, speel de computer

Schrijf de regelnummers op in de volgorde waarin Python ze uitvoert. Schrijf daarna de uitvoer op. De regel met `def` telt mee: daar onthoudt Python de naam. Lege regels sla je over.

**a.** (traceren) Deze doen we samen.

```python
1  def klap():
2      print("Klap!")
3
4  print("Een")
5  klap()
6  print("Twee")
7  klap()
8  klap()
```

Volgorde: ..........................................................

Uitvoer:

**b.** (traceren) In tweetallen.

```python
1   def start():
2       print("Klaar?")
3       print("Af!")
4
5   def finish():
6       print("Gehaald")
7
8   start()
9   print("Rennen")
10  finish()
```

Volgorde: ..........................................................

Uitvoer:

**c.** (traceren) Alleen. Bij de lus hoef je alleen de uitvoer op te schrijven.

```python
1   def tik():
2       print("tik")
3
4   def tak():
5       print("tak")
6
7   tak()
8   for i in range(2):
9       tik()
10  tak()
```

Uitvoer:

## Opdracht 2: een lijn met een naam (havo)

Op de computer.

**a.** (schrijven) Schrijf een functie `lijn()` die een streep van tien streepjes print: `----------`. Gebruik de functie in een programma dat dit laat zien:

```text
----------
Welkom
----------
Menu
----------
```

**b.** (schrijven) De streep moet van sterretjes worden: `**********`. Op hoeveel plekken pas je je programma aan? Doe het en test.

**c.** (uitleggen) Hoeveel plekken waren het geweest zonder functie?

## Opdracht 3: weg met het kopieerwerk (havo en vwo)

```python
print("Ronde 1")
print("3")
print("2")
print("1")
print("Start!")
print("Ronde 2")
print("3")
print("2")
print("1")
print("Start!")
```

**a.** (traceren) Welke regels staan er twee keer in? Zet er een streep naast.

**b.** (schrijven) Herschrijf het programma op de computer met een functie `aftellen()`. De uitvoer blijft precies gelijk. Uit hoeveel regels bestaat je programma nu?

**c.** (schrijven) Voeg een ronde 3 toe. Hoeveel regels kost dat?

**d.** (schrijven; vwo, voor havo extra) In de functie staan drie regels die op elkaar lijken. Vervang ze door een lus. De aanroepen blijven gelijk. Wat merkt de rest van het programma van deze verandering?

## Opdracht 4: wat gaat hier mis? (huiswerk)

Bij elk programma wil de maker dat er `Hoi` op het scherm komt. Schrijf op wat er in plaats daarvan gebeurt, en verbeter het programma.

**a.** (uitleggen)

```python
def groet():
    print("Hoi")

groet
```

**b.** (uitleggen)

```python
groet()

def groet():
    print("Hoi")
```

**c.** (uitleggen)

```python
def groet():
print("Hoi")

groet()
```

**d.** (uitleggen)

```python
def groet():
    print("Hoi")
```

## Opdracht 5: een functie die een functie aanroept (vwo)

```python
1   def lijn():
2       print("-----")
3
4   def kop():
5       lijn()
6       print("MENU")
7       lijn()
8
9   print("Start")
10  kop()
11  print("Einde")
```

**a.** (traceren) Schrijf de uitvoer op.

**b.** (traceren) Schrijf de regelnummers op in de volgorde waarin Python ze uitvoert.

**c.** (uitleggen) Als Python op regel 2 is, liggen er twee bladwijzers. Bij welke regels liggen ze de eerste keer? En de tweede keer?

**d.** (uitleggen) Sam zet het blok van `kop` boven het blok van `lijn`. De regels 9 tot en met 11 blijven onderaan staan. Werkt het programma nog? Voorspel eerst, test het daarna en leg uit.

## Opdracht 6: je eigen lied (huiswerk)

(schrijven) Schrijf een programma dat een lied, een gedicht of een yell print met minstens drie coupletten en een refrein van minstens twee regels. Het refrein staat in een functie. Verander daarna één regel van het refrein en controleer dat hij overal verandert.

## Opdracht 7: extra, drie keer gooien

In D1.9 gebruikte je `random.randint`. Dit programma gooit één keer met een dobbelsteen:

```python
import random

worp = random.randint(1, 6)
print("Je gooit", worp)
```

**a.** (schrijven) Maak er een functie `gooi()` van en roep hem drie keer aan.

**b.** (schrijven) Roep de functie nu tien keer aan zonder tien regels te typen.

**c.** (schrijven) Laat de functie ook `Zes!` printen als de worp een zes is. Op hoeveel plekken moest je iets veranderen?
