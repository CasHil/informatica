# Werkblad D1.10: Functies: een stuk code een naam geven

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leert wat je doet met regels die steeds terugkomen in je programma.

## Opdracht 1: verander het refrein

Dit programma print een lied met drie coupletten. Na elk couplet komt het refrein. Je werkt met je buur.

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

**a.** De band wil dat het refrein eindigt op `tot de bel gaat!` in plaats van `tot het werkt!`. Omcirkel elke regel die je moet aanpassen. Hoeveel zijn het er?

**b.** Het lied krijgt twintig coupletten. Op hoeveel plekken moet je de regel dan aanpassen?

**c.** Wat kan er dan misgaan?

**d.** In een liedboekje staat het refrein niet na elk couplet helemaal uitgeschreven. Hoe lost een liedboekje dit op? Hoe zou je dat in een programma willen doen?

## Opdracht 2: speel de computer

> **Zo werkt een functie.** Een functie is een blok code met een naam. Met `def` maak je de functie; er gebeurt dan nog niets op het scherm. Met de naam en twee haakjes roep je de functie aan, zo vaak als je wilt.

```python
def refrein():              # definitie: Python onthoudt het blok onder de naam refrein
    print("La la la")       # het blok staat ingesprongen
    print("Wij gaan door")

refrein()                   # aanroep: Python springt naar het blok, voert het uit en komt terug
```

De definitie staat boven de eerste aanroep.

Schrijf de regelnummers op in de volgorde waarin Python ze uitvoert. Schrijf daarna de uitvoer op. De regel met `def` telt mee, want daar onthoudt Python de naam. Lege regels sla je over. Gaat Python na de functie terug naar de aanroep, dan schrijf je dat regelnummer niet nog een keer op. Programma a doen we samen, b doe je met je buur en c alleen.

**a.**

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

**b.**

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

**c.** Schrijf hier alleen de uitvoer op.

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

## Opdracht 3: wat gaat hier mis?

Bij elk programma wil de maker dat er `Hoi` op het scherm komt. Schrijf op wat er in plaats daarvan gebeurt. Schrijf daaronder het verbeterde programma.

**a.**

```python
def groet():
    print("Hoi")

groet
```

**b.**

```python
groet()

def groet():
    print("Hoi")
```

**c.**

```python
def groet():
print("Hoi")

groet()
```

**d.**

```python
def groet():
    print("Hoi")
```

## Opdracht 4: haal het kopieerwerk weg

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

**a.** Welke regels staan er twee keer in? Zet er een streep naast.

**b.** Herschrijf het programma op de computer met een functie `aftellen()`. De uitvoer blijft precies gelijk. Uit hoeveel regels bestaat je programma nu?

**c.** Voeg een ronde 3 toe. Hoeveel regels kost dat?

**d.** (vwo) In de functie staan drie regels die op elkaar lijken. Vervang ze door een lus; de aanroepen blijven gelijk. Wat merkt de rest van het programma van deze verandering?

## Opdracht 5: geef een lijn een naam (havo)

**a.** Schrijf op de computer een functie `lijn()` die een streep van tien streepjes print: `----------`. Gebruik de functie in een programma dat dit laat zien:

```text
----------
Welkom
----------
Menu
----------
```

**b.** De streep moet van sterretjes worden: `**********`. Pas je programma aan en test het. Op hoeveel plekken moest je iets veranderen?

**c.** Hoeveel plekken waren het geweest zonder functie?

## Opdracht 6: een functie die een functie aanroept (vwo)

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

**a.** Schrijf de uitvoer op.

**b.** Schrijf de regelnummers op in de volgorde waarin Python ze uitvoert.

**c.** Een bladwijzer is de regel van een aanroep: daar gaat Python verder als de functie klaar is. Als Python op regel 2 is, liggen er twee bladwijzers. Bij welke regels liggen ze de eerste keer? En de tweede keer?

**d.** Sam zet het blok van `kop` boven het blok van `lijn`. De regels 9 tot en met 11 blijven onderaan staan. Werkt het programma nog? Voorspel het en test het daarna.

**e.** Leg uit waarom.

## Opdracht 7: schrijf je eigen lied

**a.** Schrijf een programma dat een lied, een gedicht of een yell print met minstens drie coupletten en een refrein van minstens twee regels. Zet het refrein in een functie.

**b.** Verander één regel van het refrein. Controleer dat hij overal verandert.

**c.** (extra) Print `Hoi` precies 16 keer. Gebruik geen lus, en zet `print` maar één keer in je programma. Met hoe weinig aanroepregels lukt dat?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Zoek eerst het woord `werkt`. Op welke regels staat het?
- **Opdracht 1, hint 2.** Tel bij b per couplet hoe vaak de regel met `werkt` voorkomt.
- **Opdracht 2, hint 1.** Kijk eerst welke regels tegen de kantlijn staan. Daar loopt Python van boven naar beneden.
- **Opdracht 2, hint 2.** Bij a begint de volgorde met 1, 4, 5. Waar gaat Python na regel 5 heen?
- **Opdracht 3, hint 1.** Kijk naar drie dingen: de haakjes, het inspringen en de volgorde.
- **Opdracht 3, hint 2.** Zoek bij elk programma de aanroep. Staat die er, en staat die op de goede plek?
- **Opdracht 4, hint 1.** Welke regels horen samen bij het aftellen? Die komen onder `def aftellen():`.
- **Opdracht 4, hint 2.** Begin met `def aftellen():` en zet daaronder ingesprongen `print("3")`.
- **Opdracht 5, hint 1.** Welke regel komt drie keer op het scherm? Die hoort in de functie.
- **Opdracht 5, hint 2.** Begin met `def lijn():`. Zet daaronder ingesprongen één `print`.
- **Opdracht 6, hint 1.** Volg het programma vanaf regel 9. Leg bij elke aanroep een vinger bij die regel.
- **Opdracht 6, hint 2.** Op regel 10 spring je naar regel 4. Het blok van `kop` begint met weer een aanroep.
- **Opdracht 7, hint 1.** Schrijf eerst je refrein. Zet daar `def refrein():` boven en laat de regels inspringen.
- **Opdracht 7, hint 2.** Bij c: maak eerst een functie met de `print`. Maak dan een functie die die twee keer aanroept.
