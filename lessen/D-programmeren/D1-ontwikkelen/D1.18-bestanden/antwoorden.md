# Antwoorden D1.18: Bestanden lezen en schrijven

Alle code is uitgevoerd met Python 3.13. Foutmeldingen zijn die van Python 3.11 en nieuwer.

In deze antwoorden staat `\n` voor het regeleinde, als het ertoe doet waar het precies staat.

## Ontdekken (slide 3 en 4)

- De eerste keer print het gastenboek `Gasten: ['Sam']`. De tweede keer `Gasten: ['Noor']`. Sam is weg: de lijst stond in het geheugen, dat wordt leeg als het programma stopt, en regel 1 maakt bij de start weer een lege lijst.
- Op het wisbordje: vóór het stopt moet het spel de highscore opschrijven op een plek die blijft (een bestand). Bij de start moet het die plek teruglezen. "Opslaan" is goed als de leerling ook kan zeggen waar.

## Opdracht 1

**a.** (T1)

```text
- brood
- kaas
- appels
```

Geen lege regels ertussen: `strip()` haalt het regeleinde van elke regel af, en `print` zet er zelf één.

**b.** (T1) Vijf regels:

```text
brood
kaas
appels
melk
thee
```

`"a"` laat de drie regels staan. Achter melk staat een regeleinde, achter thee niet. Precies: `brood\nkaas\nappels\nmelk\nthee`.

**c.** (T1) Twee regels:

```text
brood
thee
```

Het eerste blok leest de vijf regels in de lijst `["brood", "kaas", "appels", "melk", "thee"]`. Dat de laatste regel geen regeleinde had, maakt niet uit: de lus geeft hem gewoon als laatste regel. Het tweede blok opent het bestand met `"w"`: het is meteen leeg. Daarna komen index 0 (brood) en index 4 (thee) erin, elk met een regeleinde.

Veelgemaakte fouten:

- Zeven regels: de leerling denkt dat `"w"` erachter schrijft.
- Brood en melk: de index geteld vanaf 1.
- `broodthee` op één regel: de `+ "\n"` niet gezien.

## Opdracht 2

**a.** (T1) In `hobbys.txt` staan drie regels: voetbal, gamen, tekenen. Op het scherm staat alleen `Klaar`: `write` schrijft naar het bestand, niet naar het scherm.

Kan de leerling het bestand niet vinden, dan is het programma niet bewaard, of in een andere map bewaard dan gedacht.

**b.** (T2) Na nog een keer uitvoeren met `"w"`: nog steeds 3 regels. `"w"` maakt het bestand eerst leeg en schrijft dan de drie hobby's opnieuw. Met `"a"`, twee keer uitgevoerd: 9 regels (3, dan 6, dan 9). `"a"` laat staan wat er staat en schrijft erachter.

**c.** (T2) Eén regel: `voetbalgamentekenen`. `write` schrijft precies de tekens die je geeft. Zonder `\n` komt de volgende tekst er direct achter.

**d.** (T1)

```python
with open("hobbys.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        print(regel.strip())
```

Uitvoer: voetbal, gamen en tekenen onder elkaar.

Veelgemaakte fout: `print(regel)` zonder `strip()`. Dan staat er een lege regel tussen de hobby's.

## Opdracht 3

**a.** (T2) Eén mogelijke oplossing:

```python
naam = input("Wie ben jij? ")
with open("gasten.txt", "a", encoding="utf-8") as bestand:
    bestand.write(naam + "\n")

print("Het gastenboek:")
with open("gasten.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        print(regel.strip())
```

Na drie keer uitvoeren met Sam, Noor en Daan:

```text
Het gastenboek:
Sam
Noor
Daan
```

De modus is `"a"`: de namen van de vorige keren moeten blijven staan. Met `"w"` staat er steeds alleen de laatste naam in. `"a"` maakt het bestand ook aan als het nog niet bestaat, dus de eerste keer gaat het vanzelf goed.

Punten om op te letten: twee keer `with open`, eerst om te schrijven en daarna om te lezen. Lezen en schrijven in hetzelfde blok doen we niet.

**b.** (T2)

```python
naam = input("Wie ben jij? ")
with open("gasten.txt", "a", encoding="utf-8") as bestand:
    bestand.write(naam + "\n")

print("Het gastenboek:")
teller = 0
with open("gasten.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        teller = teller + 1
        print(teller, regel.strip())
print("Er zijn", teller, "gasten.")
```

`teller = 0` staat vóór de lus, zoals het totaal in D1.8. De teller staat na het blok van `with` nog gewoon in het geheugen.

**c.** (I) Eén mogelijke oplossing:

```python
naam = input("Wie ben jij? ")

gasten = []
with open("gasten.txt", "a", encoding="utf-8") as bestand:
    bestand.write("")
with open("gasten.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        gasten.append(regel.strip())

if naam in gasten:
    print("Jij staat er al in.")
else:
    with open("gasten.txt", "a", encoding="utf-8") as bestand:
        bestand.write(naam + "\n")
    gasten.append(naam)

print("Het gastenboek:")
teller = 0
for gast in gasten:
    teller = teller + 1
    print(teller, gast)
print("Er zijn", teller, "gasten.")
```

Zonder `strip()` bij het inlezen werkt `if naam in gasten` nooit: in de lijst staat dan `"Sam\n"`, en dat is een andere tekst dan `"Sam"`. Dit is de fout die bij deze opdracht het meest voorkomt.

`in` kennen de leerlingen uit D1.16 als vraag of een sleutel in een dictionary zit. Bij een lijst vraagt het of iets een element is (tip 1).

Zonder tip 2 geeft de eerste keer uitvoeren in een lege map: `FileNotFoundError: [Errno 2] No such file or directory: 'gasten.txt'`.

## Opdracht 4

**a.** (T1) Twee regels:

```text
eentwee
drie
```

Precies: `eentwee\ndrie\n`. Achter `een` staat geen regeleinde.

**b.** (T1) Eén regel: `vier`. `"w"` maakt het bestand elke keer eerst leeg. Twee keer uitvoeren geeft hetzelfde als één keer.

**c.** (T2) `5 4`. In `regel` zit `"vier\n"`: vier letters en het regeleinde, samen vijf tekens. `strip()` haalt het regeleinde eraf: vier tekens.

**d.** (T2) Het bestand is geopend zonder modus, dus om te lezen. Dan mag je er niet in schrijven. Oplossing: de modus erbij zetten, `"a"` om erachter te schrijven of `"w"` om opnieuw te beginnen.

## Opdracht 5

**a.** (T2)

1. De laatste regel van de foutmelding:

   ```text
   FileNotFoundError: [Errno 2] No such file or directory: 'highscore.txt'
   ```

   Het bestand bestaat niet, en lezen uit een bestand dat niet bestaat, kan niet. Schrijven met `"w"` of `"a"` maakt het bestand aan; lezen niet.

2. Het programma dat het bestand maakt:

   ```python
   with open("highscore.txt", "w", encoding="utf-8") as bestand:
       bestand.write("0\n")
   ```

   Daarna print het eerste programma `De highscore is 0`.

**b.** (T2) Eén mogelijke oplossing:

```python
with open("highscore.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        highscore = int(regel.strip())
print("De highscore is", highscore)

score = int(input("Jouw score: "))
if score > highscore:
    print("Nieuw record!")
    with open("highscore.txt", "w", encoding="utf-8") as bestand:
        bestand.write(str(score) + "\n")
else:
    print("Geen record.")
```

Met de scores 12, 8 en 20 achter elkaar: eerst `De highscore is 0` en `Nieuw record!`, dan `De highscore is 12` en `Geen record.`, dan `De highscore is 12` en `Nieuw record!`. In het bestand staat daarna 20.

`int(regel.strip())` maakt van de tekst `"12"` het getal 12. (`int("12\n")` werkt toevallig ook, omdat `int` witruimte aan de randen negeert. We schrijven `strip()` toch, zodat het patroon bij lezen altijd hetzelfde is.)

**c.** (I)

1. De foutmelding eindigt met:

   ```text
   TypeError: write() argument must be str, not int
   ```

   Het bestand is daarna leeg: de oude highscore is weg. `"w"` heeft het bestand al leeg gemaakt bij het openen, vóór de regel met `write` misging. Bij de volgende keer uitvoeren doet de lus geen enkele ronde (er zijn geen regels), krijgt `highscore` geen waarde en volgt een `NameError`. De les: met `"w"` ben je de oude inhoud kwijt op het moment van openen.

2. Er is maar één highscore, en de nieuwe vervangt de oude: `"w"`. Met `"a"` komen alle records onder elkaar in het bestand. De lus leest ze allemaal en bewaart steeds de laatste in `highscore`. Het programma laat dan toevallig toch het hoogste zien, want elk nieuw record is hoger dan het vorige. Maar het bestand groeit zonder reden, en het programma klopt alleen dankzij dat toeval.

## Opdracht 6

**a, b en c.** (T2) Eén mogelijke oplossing:

```python
leerlingen = []
with open("cijfers.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        delen = regel.strip().split(";")
        leerling = {"naam": delen[0], "klas": delen[1], "cijfer": float(delen[2])}
        leerlingen.append(leerling)

print(leerlingen[0])

totaal = 0
for leerling in leerlingen:
    totaal = totaal + leerling["cijfer"]
print("Gemiddelde:", totaal / len(leerlingen))
```

Uitvoer:

```text
{'naam': 'Sam', 'klas': '4A', 'cijfer': 6.5}
Gemiddelde: 6.75
```

Bij b: zonder `float()` print Python `'cijfer': '6.5'`, met aanhalingstekens. Dat is tekst. Het optellen bij c geeft dan een `TypeError`. Met `float()` staat er `6.5` zonder aanhalingstekens.

`regel.strip().split(";")` lees je van links naar rechts: eerst het regeleinde eraf, dan knippen. Zonder `strip()` zou het laatste stuk `"6.5\n"` zijn. (`float` kan daar toevallig tegen, een vergelijking als `delen[1] == "4A"` op het laatste stuk van een regel niet.)

**d.** (T2) Onderaan het programma:

```python
with open("cijfers.txt", "a", encoding="utf-8") as bestand:
    bestand.write("Tess;4A;7.5\n")
```

Bij de tweede keer uitvoeren leest het programma vijf leerlingen en is het gemiddelde 6.9 (34.5 gedeeld door 5). Let op: elke keer uitvoeren zet Tess er nog een keer achter. Dat is wat `"a"` doet.

Valkuil: staat er in `cijfers.txt` geen regeleinde achter de laatste regel (de leerling drukte in de teksteditor niet op Enter na `Yara;4B;7.0`), dan komt Tess achter Yara op dezelfde regel: `Yara;4B;7.0Tess;4A;7.5`. De tweede keer uitvoeren stopt dan met `ValueError: could not convert string to float: '7.0Tess'`. Het werkblad waarschuwt hiervoor. Het is dezelfde fout als bij moment 2 in de les: `"a"` schrijft precies achter het laatste teken. Herstellen: het bestand openen in de teksteditor en de regel op de goede plaats splitsen.

**e.** (I) Een spatie kan ook in een gegeven zelf voorkomen, bijvoorbeeld in een naam als "Anne Fleur" of "Van Dijk". `split(" ")` zou die naam in twee stukken knippen, en dan staat de klas op de verkeerde plek. Een puntkomma komt in namen, klassen en cijfers niet voor.

Voor de docent: dit is in het klein wat een csv-bestand is. De `csv`-module en databases komen later; hier gaat het erom dat leerlingen zien dat een tabel in een tekstbestand past, en dat lezen het omgekeerde is van schrijven.

## Opdracht 7

(I) Eén mogelijke oplossing:

```python
def lees_lijst():
    producten = []
    with open("boodschappen.txt", "a", encoding="utf-8") as bestand:
        bestand.write("")
    with open("boodschappen.txt", encoding="utf-8") as bestand:
        for regel in bestand:
            producten.append(regel.strip())
    return producten

def schrijf_lijst(producten):
    with open("boodschappen.txt", "w", encoding="utf-8") as bestand:
        for product in producten:
            bestand.write(product + "\n")

producten = lees_lijst()
keuze = input("t = tonen, n = nieuw, w = wissen, s = stoppen: ")
while keuze != "s":
    if keuze == "t":
        for product in producten:
            print("-", product)
    elif keuze == "n":
        producten.append(input("Wat moet erbij? "))
    elif keuze == "w":
        producten = []
    keuze = input("t = tonen, n = nieuw, w = wissen, s = stoppen: ")
schrijf_lijst(producten)
print("Bewaard:", len(producten), "producten.")
```

`schrijf_lijst` gebruikt `"w"`: het programma heeft de hele lijst in het geheugen en schrijft alles opnieuw op. Met `"a"` zouden de producten die er al stonden bij elke keer stoppen dubbel in het bestand komen.

De twee regels met `"a"` in `lees_lijst` zorgen dat het bestand bestaat (tip 2 van opdracht 3c).

Dit is het hele patroon van de les in één programma: teruglezen bij de start, werken in het geheugen, opschrijven voor het stopt.

## Exit-ticket

1. (R) Doel 1. Een lijst staat in het geheugen van het programma, en het geheugen wordt leeg als het programma stopt. Een bestand staat op de schijf en blijft daar tot iemand het weghaalt of overschrijft. Veelgemaakte fouten: alleen "een lijst verdwijnt" zonder reden, of denken dat een bestand ook verdwijnt als het programma stopt.
2. (T1) Doel 2. `["kat", "hond"]`: een lijst met twee teksten, zonder regeleinde, dankzij `strip()`. Fout die veel zegt: `["kat\n", "hond\n"]` (strip vergeten) of `"kat hond"` (één tekst in plaats van een lijst).
3. (T1) Doel 3. Eén regel: vis. `"w"` maakt het bestand eerst leeg; kat en hond zijn weg. Wie drie dieren opschrijft, haalt `"w"` en `"a"` door elkaar.
4. Eigen antwoord.
