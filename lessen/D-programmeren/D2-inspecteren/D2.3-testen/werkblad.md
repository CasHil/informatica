# Werkblad D2.3: Testen

Naam: ............................................  Klas: ..............

Een **testgeval** is één invoer met de uitkomst die je verwacht. Je kiest testgevallen in drie soorten:

- **gewoon**: een waarde midden in een stuk (het gewone geval uit het practicum);
- **rand**: een waarde op een grens, en de waarde er vlak naast aan de andere kant (samen een paar randgevallen);
- **ongeldig**: een waarde die volgens de eis niet mag.

De kolom **verwacht** vul je in uit de eis, vóór je het programma uitvoert.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Tussen haakjes staat wat je doet: traceren (de code nalopen of narekenen), uitleggen (in woorden zeggen wat er aan de hand is) of schrijven (zelf iets opschrijven of bedenken).

## Ontdekken: waar zit de fout?

De eis voor de functie `oordeel(cijfer)`:

- een cijfer van 5,5 of hoger is `voldoende`;
- een cijfer lager dan 5,5 is `onvoldoende`;
- een cijfer onder de 1 of boven de 10 is `ongeldig`.

**a.** (uitleggen) Drie tests kloppen: `oordeel(7)`, `oordeel(3)` en `oordeel(9)`. Is de functie goed? Omcirkel: ja / nee

**b.** (schrijven) Schrijf de tests mee die de klas doet.

| invoer | verwacht | gekregen | klopt het? |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

**c.** (uitleggen) Bij welke invoer ging het mis?

**d.** (uitleggen) Waarom vonden de eerste drie tests de fout niet?

## Opdracht 1: samen een testtabel maken

Dezelfde eis als hierboven. Er zijn twee nieuwe versies van `oordeel`, elk met een andere fout. Maak een testtabel waarmee je ze allebei vangt. Vul alleen invoer en verwacht in. Rij 1 doen we samen.

| | soort | invoer | verwacht | gekregen (versie B) | gekregen (versie C) |
| --- | --- | --- | --- | --- | --- |
| 1 | gewoon | | | | |
| 2 | gewoon | | | | |
| 3 | rand bij 5,5 | | | | |
| 4 | rand bij 5,5 | | | | |
| 5 | rand bij 10 | | | | |
| 6 | rand bij 10 | | | | |
| 7 | rand bij 1 | | | | |
| 8 | rand bij 1 | | | | |

Hulp: de getallenlijn. De functie rekent met halve punten, dus naast 5,5 ligt 5.

```text
 0   1   2   3   4   5   6   7   8   9   10   11
 |---|---|---|---|---|-.-|---|---|---|---|----|
     [   onvoldoende  ][    voldoende     ]
 ongeldig: alles onder de 1 en alles boven de 10
```

**a.** (uitleggen) Welke rij van jouw tabel vangt de fout van versie B?

**b.** (uitleggen) Welke rij vangt de fout van versie C?

**c.** (uitleggen) Bij twee van de randen is de buitenste waarde ook een ongeldige invoer. Welke twee waarden zijn dat in jouw tabel?

## Opdracht 2: verzendkosten (havo en vwo)

De eis voor de functie `verzendkosten(bedrag)`:

- bij een bestelling van 20 euro of meer is verzenden gratis: de functie geeft `0`;
- onder de 20 euro kost verzenden 4 euro: de functie geeft `4`;
- een bedrag van 0 euro of lager is ongeldig: de functie geeft `-1`.

**a.** (uitleggen) Bij welke twee bedragen slaat de uitkomst om?

**b.** (schrijven) Maak de testtabel. Vul eerst alleen invoer en verwacht in. Dek dan de code hieronder af met je hand.

| | soort | invoer | verwacht | gekregen | klopt het? |
| --- | --- | --- | --- | --- | --- |
| 1 | gewoon | | | | |
| 2 | gewoon | | | | |
| 3 | rand | | | | |
| 4 | rand | | | | |
| 5 | rand | | | | |
| 6 | rand | | | | |
| 7 | ongeldig | | | | |

**c.** (traceren) Dit is de functie. Bepaal voor elke rij wat je krijgt: spoor de code, of voer hem uit. Vul de laatste twee kolommen in.

```python
def verzendkosten(bedrag):
    if bedrag <= 0:
        return -1
    if bedrag > 20:
        return 0
    return 4
```

**d.** (uitleggen) Welke rij klopt niet? Welke regel van de functie is fout, en hoe moet hij zijn?

**e.** (uitleggen) Noor heeft alleen getest met 50, 8 en −5. Wat had zij over deze functie gezegd?

## Opdracht 3: tests als code (havo en vwo)

Onder de functie van opdracht 2 (met de fout er nog in) staan deze regels. De functie staat op regel 1 tot en met 6, regel 7 is leeg.

```python
assert verzendkosten(50) == 0
assert verzendkosten(8) == 4
assert verzendkosten(20) == 0
assert verzendkosten(-5) == -1
print("Alle tests geslaagd")
```

**a.** (traceren) Voorspel wat er gebeurt als je het programma uitvoert. Op welke regel stopt het? Komt `Alle tests geslaagd` op het scherm? Wordt de test met −5 nog uitgevoerd?

**b.** (schrijven) (computer) Typ de functie en de tests over. Voer uit en controleer je voorspelling. Herstel de functie en voer opnieuw uit.

**c.** (schrijven) (computer) Schrijf de andere randgevallen uit je tabel van opdracht 2 er als `assert` bij. Voer uit. Wat zie je als alles klopt?

**d.** (uitleggen) Yara haalt de regel met `print` weg en voert uit. Ze ziet niets en zegt: "Mijn tests doen het niet." Wat zeg je tegen Yara?

## Opdracht 4: een lijst testen (vwo, havo extra)

Dit is `eindcijfer` uit de vorige les, zonder de fout. De eis: het eindcijfer is het gemiddelde van je cijfers, waarbij het laagste cijfer niet meetelt.

```python
def eindcijfer(cijfers):
    laagste = cijfers[0]
    totaal = 0
    for cijfer in cijfers:
        if cijfer < laagste:
            laagste = cijfer
        totaal = totaal + cijfer
    totaal = totaal - laagste
    return totaal / (len(cijfers) - 1)
```

Bij een lijst zijn de randen anders dan bij één getal: denk aan de kortste lijst, aan gelijke waarden en aan de plek van het laagste cijfer.

**a.** (schrijven) Vul bij elk testgeval in wat je verwacht volgens de eis. Reken met de hand.

| | soort | invoer | verwacht | gekregen |
| --- | --- | --- | --- | --- |
| 1 | gewoon | `[6, 4, 8]` | | |
| 2 | rand: het laagste staat vooraan | `[4, 6, 8]` | | |
| 3 | rand: het laagste komt twee keer voor | `[4, 4, 9]` | | |
| 4 | rand: alle cijfers gelijk | `[7, 7, 7]` | | |
| 5 | rand: twee cijfers | `[6, 8]` | | |
| 6 | rand: één cijfer | `[7]` | | |

**b.** (traceren) Bepaal bij elke rij wat je krijgt, door de code te sporen of uit te voeren. Bij welke rij gaat het mis, en welke soort fout is dat (D2.2)?

**c.** (uitleggen) Wat zegt de eis over een lijst met één cijfer? Is de functie hier fout, of de eis? Schrijf op wat jij in de eis zou zetten.

**d.** (schrijven) Schrijf rij 1, 3 en 5 op als `assert`.

**e.** (uitleggen) Welk testgeval ontbreekt nog in de tabel? Wat gebeurt er dan?

## Opdracht 5: invoer die geen getal is (vwo huiswerk, havo extra)

Een gebruiker kan ook iets typen wat geen getal is. `int("vijf")` geeft een `ValueError` en het programma stopt (D1.3). Deze functie controleert de tekst eerst. De methode `isdigit()` geeft `True` als een tekst alleen uit cijfers bestaat en niet leeg is.

```python
def lees_leeftijd(tekst):
    if tekst.isdigit():
        return int(tekst)
    return -1
```

De eis: de functie krijgt de tekst die de gebruiker typte. Is die tekst een heel getal van 0 of hoger, dan geeft de functie dat getal. Anders geeft hij `-1`.

**a.** (schrijven) Vul in wat je verwacht volgens de eis.

| | soort | invoer | verwacht | gekregen |
| --- | --- | --- | --- | --- |
| 1 | gewoon | `"15"` | | |
| 2 | rand | `"0"` | | |
| 3 | ongeldig | `"vijf"` | | |
| 4 | ongeldig | `""` | | |
| 5 | ongeldig | `"-3"` | | |
| 6 | ongeldig | `"12.5"` | | |
| 7 | ? | `" 15"` (met een spatie ervoor) | | |

**b.** (schrijven) Typ de functie over en schrijf rij 1 tot en met 6 als `assert`. Voer uit. Kloppen ze?

**c.** (uitleggen) Rij 7: wat zegt de eis? Wat doet de functie? Wat zou een gebruiker willen? Schrijf op wat je zou veranderen: de eis of de functie.

**d.** (schrijven) Schrijf een programma dat de leeftijd vraagt met `input`, en opnieuw vraagt zolang `lees_leeftijd` het antwoord afkeurt.

## Opdracht 6: extra

**a.** (traceren) Een test die liegt. Voorspel wat er gebeurt, voer het daarna uit.

```python
def gemiddelde(a, b):
    return (a + b) / 2

assert gemiddelde(7, 8) == 7.5
assert gemiddelde(0.1, 0.2) == 0.15
print("Alle tests geslaagd")
```

Print daarna `gemiddelde(0.1, 0.2)`. Wat zie je? De functie is goed; de computer kan sommige kommagetallen niet precies bewaren (daarover gaat een latere les, C4.3). Herstel de test met `round(gemiddelde(0.1, 0.2), 2) == 0.15`: `round(x, 2)` rondt af op twee cijfers achter de komma.

**b.** (schrijven) Neem een functie met `return` uit je eigen programma van het practicum (D1.22 tot en met D1.25). Schrijf de eis op in één zin. Maak een testtabel met minstens één gewoon geval, twee randgevallen en één ongeldige invoer, en schrijf ze als `assert`. Vind je een fout?
