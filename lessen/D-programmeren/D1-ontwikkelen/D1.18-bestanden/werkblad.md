# Werkblad D1.18: Bestanden lezen en schrijven

Naam: ............................................  Klas: ..............

> **Zo werkt een bestand.** Wat in variabelen staat, is weg als het programma stopt. Een bestand op de schijf van de computer blijft. Aan het eind van elke regel in een bestand staat een regeleinde: `\n`. Dat is één teken.

```python
# schrijven
with open("gasten.txt", "w", encoding="utf-8") as bestand:
    bestand.write("Sam" + "\n")     # write zet zelf geen regeleinde: dat doe jij

# lezen, regel voor regel
with open("gasten.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        naam = regel.strip()        # strip() geeft de regel zonder regeleinde terug
        print(naam)
```

| modus | betekenis | wat er al in het bestand stond |
| --- | --- | --- |
| geen | lezen | blijft staan |
| `"w"` | schrijven | is weg: het bestand wordt eerst leeg gemaakt |
| `"a"` | erachter schrijven | blijft staan, het nieuwe komt erachter |

Met `"w"` en `"a"` maakt Python het bestand aan als het nog niet bestaat. Alles in een tekstbestand is tekst: een getal schrijf je met `str()` en lees je terug met `int()`. `encoding="utf-8"` zorgt dat letters als é goed blijven. Bewaar je programma eerst in je eigen map; het tekstbestand komt in dezelfde map.

## Opdracht 1: de boodschappenlijst

Doe dit op papier. In het bestand `boodschappen.txt` staan drie regels:

```text
brood
kaas
appels
```

**a.** Wat zet dit programma op het scherm?

```python
with open("boodschappen.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        print("-", regel.strip())
```

**b.** Daarna wordt dit programma uitgevoerd. Wat staat er nu in het bestand?

```python
with open("boodschappen.txt", "a", encoding="utf-8") as bestand:
    bestand.write("melk\n")
    bestand.write("thee")
```

**c.** Daarna wordt dit programma uitgevoerd. Wat staat er nu in het bestand?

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

Doe dit op de computer.

**a.** Typ dit programma over en voer het uit. Open daarna `hobbys.txt` uit je map met een teksteditor, zoals Kladblok. Wat staat erin?

```python
hobbys = ["voetbal", "gamen", "tekenen"]
with open("hobbys.txt", "w", encoding="utf-8") as bestand:
    for hobby in hobbys:
        bestand.write(hobby + "\n")
print("Klaar")
```

**b.** Voer het programma nog een keer uit. Hoeveel regels heeft het bestand nu?

**c.** Verander `"w"` in `"a"` en voer het programma twee keer uit. Hoeveel regels heeft het bestand nu? Leg het verschil met b uit.

**d.** Zet `"w"` terug en haal `+ "\n"` weg. Voer het programma uit. Wat staat er nu in het bestand, en hoe komt dat? Zet `+ "\n"` daarna weer terug en voer het programma nog een keer uit.

**e.** Schrijf een tweede programma dat `hobbys.txt` leest en elke hobby op het scherm zet, zonder lege regels ertussen.

## Opdracht 3: een gastenboek dat onthoudt

Doe dit op de computer.

**a.** Dit gastenboek moet elke naam bewaren in `gasten.txt` en daarna alle gasten printen. Voorspel wat er gebeurt als je het twee keer uitvoert, eerst met `Sam` en daarna met `Noor`. Voer het programma uit en vergelijk.

```python
naam = input("Wie ben jij? ")
with open("gasten.txt", "w", encoding="utf-8") as bestand:
    bestand.write(naam + "\n")

print("Het gastenboek:")
with open("gasten.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        print(regel.strip())
```

Pas het programma aan zodat het gastenboek alle namen onthoudt, en voer het drie keer uit met drie verschillende namen.

**b.** Welke modus had je nodig om het op te lossen? Waarom?

**c.** Zet voor elke gast een nummer en print aan het eind hoeveel gasten er zijn. Gebruik een vakje dat elke ronde 1 groter wordt.

```text
1 Sam
2 Noor
3 Daan
Er zijn 3 gasten.
```

**d.** Wie al in het gastenboek staat, hoeft er niet nog een keer in. Lees het bestand eerst in een lijst `gasten`, en schrijf de naam alleen in het bestand als hij nog niet in de lijst staat.

Met `if naam in gasten:` vraag je of de naam in de lijst staat. Lezen uit een bestand dat nog niet bestaat, geeft een foutmelding. Open het daarom eerst met `"a"` en schrijf er een lege tekst in: `bestand.write("")`.

## Opdracht 4: wat staat er in het bestand?

Doe dit op papier, zonder computer.

**a.** Wat staat er na dit programma in `test.txt`?

```python
with open("test.txt", "w", encoding="utf-8") as bestand:
    bestand.write("een")
    bestand.write("twee\n")
    bestand.write("drie\n")
```

**b.** Daarna wordt dit programma twee keer achter elkaar uitgevoerd. Wat staat er nu in `test.txt`?

```python
with open("test.txt", "w", encoding="utf-8") as bestand:
    bestand.write("vier\n")
```

**c.** Daarna wordt dit programma uitgevoerd. Wat komt er op het scherm?

```python
with open("test.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        print(len(regel), len(regel.strip()))
```

**d.** Waarom zijn de twee getallen bij c verschillend?

**e.** Dit programma geeft een foutmelding die eindigt met `io.UnsupportedOperation: not writable`. Wat is er mis, en hoe los je het op?

```python
with open("test.txt", encoding="utf-8") as bestand:
    bestand.write("vijf\n")
```

## Opdracht 5: een highscore (vwo)

Doe dit op de computer, in een nieuwe, lege map.

**a.** Typ dit programma over en voer het uit. Wat zegt de laatste regel van de foutmelding?

```python
with open("highscore.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        highscore = int(regel.strip())
print("De highscore is", highscore)
```

**b.** Schrijf een programma van twee regels dat `highscore.txt` maakt met het getal 0 erin. Voer het één keer uit. Werkt het programma van a nu?

**c.** Breid het programma van a uit. Het vraagt om je score. Is die hoger dan de highscore, dan print het `Nieuw record!` en schrijft het de nieuwe highscore in het bestand. Test met een paar scores.

**d.** Vervang in je programma van c alles tussen de haakjes van `write` door alleen `score` en haal een nieuw record. Welke foutmelding krijg je? Wat staat er daarna in het bestand?

**e.** Waarom gebruik je hier `"w"` en niet `"a"`?

## Opdracht 6: een tabel in een tekstbestand (vwo)

Doe dit op de computer. Maak met een teksteditor het bestand `cijfers.txt` met deze vier regels. Druk ook na de laatste regel op Enter.

```text
Sam;4A;6.5
Noor;4B;8.0
Daan;4A;5.5
Yara;4B;7.0
```

`split(";")` knipt een tekst in stukken op elke puntkomma: `"Sam;4A;6.5".split(";")` geeft `["Sam", "4A", "6.5"]`.

**a.** Schrijf een programma dat het bestand leest en er een lijst van dictionaries van maakt, zoals in D1.17, met de sleutels `naam`, `klas` en `cijfer`. Print de eerste dictionary.

**b.** Het cijfer moet een getal zijn, geen tekst. Hoe zie je dat aan wat je bij a print? Pas je programma zo nodig aan met `float()`.

**c.** Print het gemiddelde cijfer.

**d.** Laat het programma aan het eind een regel voor Tess (4A, 7.5) achter in het bestand zetten. Voer het programma nog een keer uit. Wat is het gemiddelde nu?

**e.** Waarom staat er een puntkomma tussen de gegevens, en geen spatie? Noem een naam waarbij een spatie misgaat.

## Opdracht 7: een boodschappenlijst die blijft (extra)

Schrijf een programma met twee functies: `lees_lijst()`, die de lijst uit `boodschappen.txt` teruggeeft, en `schrijf_lijst(producten)`.

- Bij de start leest het programma de lijst.
- Daarna toont het een menu: `t` = tonen, `n` = nieuw product, `w` = alles wissen, `s` = stoppen. Het menu komt terug tot je `s` kiest.
- Bij het stoppen schrijft het programma de hele lijst terug naar het bestand.

Welke modus gebruikt `schrijf_lijst`? Waarom?
