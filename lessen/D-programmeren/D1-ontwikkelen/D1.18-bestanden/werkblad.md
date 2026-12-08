# Werkblad D1.18: Bestanden lezen en schrijven

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Dit heb je nodig

- Wat in variabelen staat, staat in het **geheugen**. Dat wordt leeg als het programma stopt.
- Een **bestand** staat op de schijf en blijft. Een tekstbestand bestaat uit regels tekst.
- Aan het eind van elke regel staat een **regeleinde**. In Python schrijf je dat als `\n`. Het is één teken.

**Lezen**, regel voor regel:

```python
with open("gasten.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        naam = regel.strip()        # strip() geeft de regel terug zonder regeleinde
        print(naam)
```

**Schrijven**:

```python
with open("gasten.txt", "w", encoding="utf-8") as bestand:
    bestand.write("Sam" + "\n")     # write zet zelf geen regeleinde: dat doe jij
```

| modus | betekenis | wat gebeurt er met wat er al stond? |
| --- | --- | --- |
| geen | lezen | blijft staan |
| `"w"` | schrijven | is weg: het bestand wordt eerst leeg gemaakt |
| `"a"` | erachter schrijven | blijft staan, het nieuwe komt erachter |

- Met `"w"` en `"a"` maakt Python het bestand aan als het nog niet bestaat.
- Het blok onder `with` is ingesprongen. Na het blok sluit Python het bestand vanzelf.
- Alles in een tekstbestand is tekst. Een getal schrijf je met `str()` en lees je terug met `int()`.
- Bewaar je programma eerst in je eigen map. Het tekstbestand komt in dezelfde map.

## Opdracht 1: samen de boodschappenlijst

Op papier. In het bestand `boodschappen.txt` staan drie regels:

```text
brood
kaas
appels
```

**a.** (traceren) Wat zet dit programma op het scherm? Dit doen we samen.

```python
with open("boodschappen.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        print("-", regel.strip())
```

**b.** (traceren) Daarna wordt dit programma uitgevoerd. Wat staat er nu in het bestand? In tweetallen.

```python
with open("boodschappen.txt", "a", encoding="utf-8") as bestand:
    bestand.write("melk\n")
    bestand.write("thee")
```

**c.** (traceren) Daarna wordt dit programma uitgevoerd. Wat staat er nu in het bestand? Alleen.

```python
producten = []
with open("boodschappen.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        producten.append(regel.strip())

with open("boodschappen.txt", "w", encoding="utf-8") as bestand:
    bestand.write(producten[0] + "\n")
    bestand.write(producten[4] + "\n")
```

## Opdracht 2: een bestand maken en bekijken (havo)

Op de computer. Bewaar je programma eerst in je eigen map.

**a.** (schrijven) Typ dit programma over en voer het uit.

```python
hobbys = ["voetbal", "gamen", "tekenen"]
with open("hobbys.txt", "w", encoding="utf-8") as bestand:
    for hobby in hobbys:
        bestand.write(hobby + "\n")
print("Klaar")
```

Zoek het bestand `hobbys.txt` op in je map en open het met een teksteditor (bijvoorbeeld Kladblok). Wat staat erin?

**b.** (uitleggen) Voer het programma nog een keer uit. Hoeveel regels heeft het bestand nu? Verander daarna `"w"` in `"a"` en voer het programma twee keer uit. Hoeveel regels nu? Leg het verschil uit.

**c.** (uitleggen) Zet `"w"` terug en haal `+ "\n"` weg. Voer het programma uit en bekijk het bestand. Wat zie je, en hoe komt dat? Zet `+ "\n"` daarna weer terug en voer het programma nog één keer uit.

**d.** (schrijven) Schrijf een tweede programma dat `hobbys.txt` leest en elke hobby op het scherm zet, zonder lege regels ertussen.

## Opdracht 3: het gastenboek dat onthoudt (havo en vwo)

Op de computer. Het gastenboek van het begin van de les vergat alles. Nu niet meer.

**a.** (schrijven) Schrijf een programma dat:

1. vraagt wie je bent;
2. die naam achter in het bestand `gasten.txt` schrijft;
3. daarna het hele bestand leest en alle gasten onder elkaar op het scherm zet.

Voer het programma drie keer uit, met drie verschillende namen. Welke modus heb je bij stap 2 nodig, en waarom?

**b.** (schrijven, havo: huiswerk) Zet voor elke gast een nummer en print aan het eind hoeveel gasten er zijn:

```text
1 Sam
2 Noor
3 Daan
Er zijn 3 gasten.
```

Tip: gebruik een teller die in de lus elke ronde 1 groter wordt.

**c.** (schrijven, havo: huiswerk) Wie al in het gastenboek staat, hoeft er niet nog een keer in. Lees het bestand eerst in een lijst `gasten`. Schrijf de naam alleen in het bestand als hij nog niet in de lijst staat.

- Tip 1: `in` ken je van de dictionary (D1.16). Het werkt ook bij een lijst: `if naam in gasten:` vraagt of de naam een element van de lijst is.
- Tip 2: lezen uit een bestand dat nog niet bestaat, geeft een foutmelding. Open het bestand daarom eerst één keer met `"a"` en schrijf er een lege tekst in: `bestand.write("")`. Dan bestaat het zeker.

## Opdracht 4: voorspel (havo en vwo, huiswerk)

Op papier. Voer niets uit.

**a.** (traceren) Wat staat er na dit programma in `test.txt`?

```python
with open("test.txt", "w", encoding="utf-8") as bestand:
    bestand.write("een")
    bestand.write("twee\n")
    bestand.write("drie\n")
```

**b.** (traceren) Daarna wordt dit programma twee keer achter elkaar uitgevoerd. Wat staat er nu in `test.txt`?

```python
with open("test.txt", "w", encoding="utf-8") as bestand:
    bestand.write("vier\n")
```

**c.** (traceren) Daarna wordt dit programma uitgevoerd. Wat komt er op het scherm? Leg uit waarom de twee getallen verschillen.

```python
with open("test.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        print(len(regel), len(regel.strip()))
```

**d.** (uitleggen) Dit programma geeft een foutmelding die eindigt met `io.UnsupportedOperation: not writable`. Wat is er mis, en hoe los je het op?

```python
with open("test.txt", encoding="utf-8") as bestand:
    bestand.write("vijf\n")
```

## Opdracht 5: een highscore (vwo)

Op de computer, in een nieuwe, lege map.

**a.** (traceren) Typ dit programma over en voer het uit.

```python
with open("highscore.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        highscore = int(regel.strip())
print("De highscore is", highscore)
```

1. Lees de laatste regel van de foutmelding. Wat is er aan de hand?
2. Schrijf een tweede programma van twee regels dat het bestand `highscore.txt` maakt met het getal 0 erin. Voer het één keer uit. Werkt het eerste programma nu?

**b.** (schrijven) Breid het eerste programma uit. Het vraagt om je score. Is die hoger dan de highscore, dan print het `Nieuw record!` en schrijft het de nieuwe highscore in het bestand. Voer het een paar keer uit met verschillende scores. Blijft de hoogste bewaard?

Let op: `write` wil tekst. Een getal maak je tekst met `str()`.

**c.** (uitleggen, huiswerk)

1. Haal `str()` weg en haal een nieuw record. Welke foutmelding krijg je? Kijk daarna in het bestand. Wat is er met de oude highscore gebeurd, en waarom?
2. Waarom gebruik je hier `"w"` en niet `"a"`? Wat zou het programma met `"a"` als highscore laten zien na drie records?

## Opdracht 6: een tabel in een tekstbestand (vwo, huiswerk)

Op de computer. Vorige les stonden de leerlingen in het programma zelf. Nu komen ze uit een bestand.

Maak met een teksteditor het bestand `cijfers.txt` met deze vier regels. Druk ook na de laatste regel op Enter, zodat achter elke regel een regeleinde staat:

```text
Sam;4A;6.5
Noor;4B;8.0
Daan;4A;5.5
Yara;4B;7.0
```

Nieuw: `split(";")` knipt een tekst in stukken op elke puntkomma en geeft een lijst terug. `"Sam;4A;6.5".split(";")` geeft `["Sam", "4A", "6.5"]`.

**a.** (schrijven) Schrijf een programma dat het bestand leest en er een lijst van dictionaries van maakt, zoals in D1.17: elke leerling een dictionary met de sleutels `naam`, `klas` en `cijfer`. Print de eerste dictionary om te controleren.

**b.** (uitleggen) Het cijfer moet een getal zijn, geen tekst. Hoe zie je aan wat je bij a print of dat zo is? Pas je programma zo nodig aan met `float()`.

**c.** (schrijven) Print het gemiddelde cijfer.

**d.** (schrijven) Laat het programma aan het eind een regel voor Tess (4A, 7.5) achter in het bestand zetten. Voer het programma daarna nog een keer uit. Wat is het gemiddelde nu?

**e.** (uitleggen) Waarom staat er in het bestand een puntkomma tussen de gegevens, en geen spatie? Bedenk een naam waarbij een spatie misgaat.

## Opdracht 7: extra

(schrijven) Maak een boodschappenlijst die blijft bestaan.

1. Bij de start leest het programma `boodschappen.txt` in een lijst.
2. Daarna toont het een menu: `t` = tonen, `n` = nieuw product, `w` = alles wissen, `s` = stoppen. Het menu komt terug tot je `s` kiest.
3. Bij het stoppen schrijft het programma de hele lijst terug naar het bestand.

Schrijf twee functies: `lees_lijst()`, die de lijst teruggeeft, en `schrijf_lijst(producten)`. Welke modus gebruikt `schrijf_lijst`, en waarom?
