# Werkblad D1.16: Dictionaries: opzoeken op naam

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Dit heb je nodig

- Een **dictionary** bewaart **paren**. Elk paar is een **sleutel** met de **waarde** die erbij hoort.
- Je zoekt op met de sleutel, niet met een index.
- Een sleutel komt maar één keer voor.

```python
cijfers = {"Sam": 6.5, "Noor": 8.0}     # accolades, sleutel: waarde, komma's ertussen

print(cijfers["Noor"])                  # opzoeken met de sleutel: 8.0
cijfers["Sam"] = 7.0                    # de sleutel bestaat al: de waarde verandert
cijfers["Daan"] = 5.5                   # de sleutel bestaat nog niet: er komt een paar bij

if "Yara" in cijfers:                   # vraag eerst of de sleutel bestaat
    print(cijfers["Yara"])
else:
    print("Yara staat er niet in")
```

Zoek je op met een sleutel die niet bestaat, dan stopt Python met een `KeyError`.

Print je een hele dictionary, dan laat Python tekst zien met enkele aanhalingstekens: `{'Sam': 7.0, 'Noor': 8.0, 'Daan': 5.5}`. Dat betekent hetzelfde.

## Opdracht 1: samen de voorraad bijhouden

De kantine houdt bij hoeveel er van elk product is.

```python
voorraad = {"appel": 12, "banaan": 7, "koek": 20}
```

**a.** (traceren) Deze twee regels worden uitgevoerd. Dit doen we samen.

```python
print(voorraad["banaan"])
voorraad["koek"] = 18
```

Uitvoer: ..............

De dictionary is nu: ............................................................

**b.** (traceren) Daarna komen deze twee regels. In tweetallen.

```python
voorraad["wrap"] = 5
voorraad["appel"] = voorraad["appel"] - 1
```

De dictionary is nu: ............................................................

**c.** (traceren) Daarna komen deze regels. Alleen.

```python
if "peer" in voorraad:
    print("Er zijn al peren")
else:
    voorraad["peer"] = 10
print(voorraad["peer"], voorraad["appel"])
```

Uitvoer: ..............

## Opdracht 2: voorspel (havo)

Op papier. Voer niets uit.

```python
hoofdsteden = {"Nederland": "Amsterdam", "België": "Brussel", "Frankrijk": "Parijs"}
```

Schrijf bij elk stukje code op wat er op het scherm komt. Elk stukje begint met de dictionary hierboven.

**a.** (traceren)

```python
print(hoofdsteden["België"])
```

**b.** (traceren)

```python
hoofdsteden["Spanje"] = "Sevilla"
hoofdsteden["Spanje"] = "Madrid"
print(hoofdsteden["Spanje"])
```

Hoeveel paren heeft de dictionary daarna?

**c.** (traceren)

```python
print(hoofdsteden["belgië"])
```

**d.** (traceren)

```python
if "Parijs" in hoofdsteden:
    print("ja")
else:
    print("nee")
```

**e.** (traceren)

```python
print(hoofdsteden[0])
```

**f.** (uitleggen) Bij c en e gaat het mis. Leg bij allebei in één zin uit waarom.

## Opdracht 3: de kantine (havo en vwo)

Op de computer. Begin met deze twee regels:

```python
prijzen = {"cola": 2.5, "thee": 2.0, "tosti": 3.5}
keuze = input("Wat wil je bestellen? ")
```

**a.** (schrijven) Maak het programma af. Staat de keuze op de kaart, dan print het programma de prijs, bijvoorbeeld `Dat kost 3.5 euro`. Staat de keuze er niet op, dan print het `Dat hebben we niet`. Test met `tosti` en met `pizza`.

**b.** (schrijven) De kantine verkoopt voortaan ook soep voor 3.0 euro, en de tosti wordt 4.0 euro. Regel dat met twee nieuwe regels direct onder regel 1. Verander regel 1 zelf niet. Test met `soep` en met `tosti`.

**c.** (schrijven, havo: huiswerk) Breid het programma uit.

1. Vraag ook hoeveel de klant er wil, en print het totaal. Drie tosti's kosten 12.0 euro.
2. Typ als bestelling `Cola`, met een hoofdletter. Wat gebeurt er, en waarom?
3. Los dat op. Geheugensteun uit D1.15: de methode `keuze.lower()` geeft dezelfde tekst in kleine letters terug. De tekst in `keuze` zelf verandert niet, dus bewaar de uitkomst.

## Opdracht 4: lijst of dictionary? (havo en vwo, huiswerk)

Kies bij elke situatie: een lijst of een dictionary?

**a.** De temperatuur van elke dag van de afgelopen week, op volgorde.

**b.** Het telefoonnummer bij elke naam in je contacten.

**c.** De spelers van een spel, in de volgorde waarin ze aan de beurt zijn.

**d.** Het aantal doelpunten van elke speler van een team.

**e.** De woorden van een zin, op volgorde.

**f.** De voorraad van elk product in een winkel.

**g.** (uitleggen) Leg in één of twee zinnen uit hoe je kiest tussen een lijst en een dictionary.

**h.** (schrijven) Schrijf situatie d op als dictionary in Python, voor drie spelers. Schrijf daaronder de regel die één speler een doelpunt erbij geeft.

## Opdracht 5: tellen met een dictionary (vwo)

De klas stemt over het eten op het schoolfeest. Dit programma telt de stemmen:

```python
stemmen = ["pizza", "friet", "pizza", "sushi", "pizza", "friet"]
telling = {}
for stem in stemmen:
    if stem in telling:
        telling[stem] = telling[stem] + 1
    else:
        telling[stem] = 1
print(telling)
```

Regel 2 maakt een lege dictionary: accolades met niets ertussen.

**a.** (traceren) Speel de computer. Vul in hoe `telling` eruitziet na elke ronde van de lus.

| ronde | `stem` | sleutel bestaat al? | `telling` na deze ronde |
| --- | --- | --- | --- |
| 1 | "pizza" | | |
| 2 | "friet" | | |
| 3 | "pizza" | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |

**b.** (schrijven) Typ het programma over en controleer je tabel. Voeg daarna twee stemmen toe aan de lijst, waarvan één voor iets nieuws. Hoef je de rest van het programma aan te passen?

**c.** (uitleggen, huiswerk) Een klasgenoot vindt de `if` en `else` overbodig en schrijft in de lus alleen:

```python
    telling[stem] = telling[stem] + 1
```

Wat gebeurt er, en bij welke stem? Leg uit met de regel "eerst rechts uitrekenen".

## Opdracht 6: door een dictionary lopen (vwo, huiswerk)

Je kunt met `for` door een dictionary lopen. De lusvariabele krijgt dan elke ronde de volgende **sleutel**.

```python
cijfers = {"Sam": 6.5, "Noor": 8.0, "Daan": 5.5, "Yara": 7.0}
for naam in cijfers:
    print(naam, cijfers[naam])
```

**a.** (traceren) Voorspel de uitvoer. Typ het programma daarna over en controleer.

**b.** (schrijven) Laat het programma het gemiddelde cijfer uitrekenen en printen. Gebruik een totaal, zoals in D1.8. `len(cijfers)` geeft het aantal paren.

**c.** (schrijven) Laat het programma de naam printen van de leerling met het hoogste cijfer. Tip: houd twee vakjes bij, `hoogste` en `beste`, en pas ze in de lus aan als je een hoger cijfer tegenkomt. In D1.14 begon je met het eerste element. Een dictionary heeft geen index 0. Begin hier met `hoogste = 0` en `beste = ""`: dat kan, want een cijfer is nooit lager dan 0.

**d.** (uitleggen) Je zoekt het cijfer van Daan. Waarom heb je daar geen lus voor nodig?

## Opdracht 7: extra

Maak een overhoorprogramma. (schrijven)

```python
woorden = {"hond": "dog", "kat": "cat", "vis": "fish"}
```

1. Het programma vraagt steeds om een Nederlands woord en print de vertaling. Het gaat door tot je `stop` typt.
2. Kent het programma het woord niet, dan vraagt het om de vertaling en zet het het nieuwe paar in de dictionary. Vraag je het woord later nog eens, dan kent het programma het wel.
3. Met `del woorden["kat"]` haal je een paar weg. Voeg een manier toe om een woord te vergeten: typ je `vergeet`, dan vraagt het programma welk woord weg moet. Wat moet je eerst controleren voor je `del` gebruikt?
