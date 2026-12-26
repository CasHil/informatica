# Werkblad D2.3: Je programma testen

Naam: ............................................  Klas: ..............

> **Zo kies je testgevallen.** Een **testgeval** is één invoer met de uitkomst die je verwacht. Je kiest drie soorten:
>
> - **gewoon**: een waarde midden in een stuk;
> - **rand**: een waarde op een grens, en de waarde er vlak naast aan de andere kant;
> - **ongeldig**: een waarde die volgens de eis niet mag.
>
> De kolom **verwacht** vul je in uit de eis, voordat je het programma uitvoert.

## Ontdekken: waar zit de fout?

De eis voor de functie `oordeel(cijfer)`:

- een cijfer van 5,5 of hoger is `voldoende`;
- een cijfer lager dan 5,5 is `onvoldoende`;
- een cijfer onder de 1 of boven de 10 is `ongeldig`.

**a.** Drie tests kloppen: `oordeel(7)`, `oordeel(3)` en `oordeel(9)`. Is de functie goed? Omcirkel: ja / nee

**b.** Schrijf de tests op die je klas kiest.

| invoer | verwacht | gekregen | klopt het? |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

**c.** Bij welke invoer ging het mis?

**d.** Waarom vonden de eerste drie tests de fout niet?

## Opdracht 1: maak samen een testtabel

Dezelfde eis als hierboven. Er zijn twee nieuwe versies van `oordeel`, elk met een andere fout. Maak een testtabel waarmee je ze allebei vangt. Vul alleen invoer en verwacht in. Je docent doet rij 1 voor en test daarna versie B en C met jouw invoer.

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

De getallenlijn helpt. De functie rekent met halve punten, dus naast 5,5 ligt 5.

```text
 0   1   2   3   4   5   6   7   8   9   10   11
 |---|---|---|---|---|-.-|---|---|---|---|----|
     [   onvoldoende  ][    voldoende     ]
 ongeldig: alles onder de 1 en alles boven de 10
```

**a.** Welke rij van jouw tabel vangt de fout van versie B?

**b.** Welke rij vangt de fout van versie C?

**c.** Bij twee van de randen is de buitenste waarde ook een ongeldige invoer. Welke twee waarden zijn dat in jouw tabel?

## Opdracht 2: test de verzendkosten

De eis voor de functie `verzendkosten(bedrag)`:

- bij een bestelling van 20 euro of meer is verzenden gratis: de functie geeft `0`;
- onder de 20 euro kost verzenden 4 euro: de functie geeft `4`;
- een bedrag van 0 euro of lager is ongeldig: de functie geeft `-1`.

**a.** Bij welke twee bedragen slaat de uitkomst om?

**b.** Vul in de testtabel invoer en verwacht in. Kijk nog niet naar de code bij c.

| | soort | invoer | verwacht | gekregen | klopt het? |
| --- | --- | --- | --- | --- | --- |
| 1 | gewoon | | | | |
| 2 | gewoon | | | | |
| 3 | rand | | | | |
| 4 | rand | | | | |
| 5 | rand | | | | |
| 6 | rand | | | | |
| 7 | ongeldig | | | | |

**c.** Dit is de functie. Vul de laatste twee kolommen van je tabel in: spoor de code of voer hem uit.

```python
def verzendkosten(bedrag):
    if bedrag <= 0:
        return -1
    if bedrag > 20:
        return 0
    return 4
```

**d.** Welke rij klopt niet? ........

**e.** Welke regel van de functie is fout? Schrijf op hoe hij moet zijn.

**f.** Noor heeft alleen getest met 50, 8 en −5. Had zij de fout gevonden? Leg uit.

## Opdracht 3: schrijf tests als code

Een `assert` is een test in code: klopt hij, dan gebeurt er niets; klopt hij niet, dan stopt het programma met een `AssertionError`. Onder de functie van opdracht 2 (met de fout er nog in) staan deze regels. De functie staat op regel 1 tot en met 6, regel 7 is leeg.

```python
assert verzendkosten(50) == 0
assert verzendkosten(8) == 4
assert verzendkosten(20) == 0
assert verzendkosten(-5) == -1
print("Alle tests geslaagd")
```

**a.** Voorspel wat er gebeurt als je het programma uitvoert. Op welke regel stopt het? En komt `Alle tests geslaagd` op het scherm?

**b.** Typ op de computer de functie en de tests over en voer uit. Klopt je voorspelling? Herstel daarna de functie en voer opnieuw uit.

**c.** Schrijf de andere randgevallen uit je tabel van opdracht 2 erbij als `assert`. Wat zie je als alles klopt?

**d.** Yara haalt de regel met `print` weg en voert uit. Ze ziet niets en zegt: "Mijn tests doen het niet." Wat zeg je tegen Yara?

## Opdracht 4: test een functie met een lijst (vwo)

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

**a.** Vul bij elk testgeval in wat je verwacht volgens de eis. Reken met de hand.

| | soort | invoer | verwacht | gekregen |
| --- | --- | --- | --- | --- |
| 1 | gewoon | `[6, 4, 8]` | | |
| 2 | rand: het laagste staat vooraan | `[4, 6, 8]` | | |
| 3 | rand: het laagste komt twee keer voor | `[4, 4, 9]` | | |
| 4 | rand: alle cijfers gelijk | `[7, 7, 7]` | | |
| 5 | rand: twee cijfers | `[6, 8]` | | |
| 6 | rand: één cijfer | `[7]` | | |

**b.** Vul de kolom gekregen in: spoor de code of voer hem uit.

**c.** Bij welke rij gaat het mis? Welke soort fout is dat?

**d.** De eis zegt niets over een lijst met één cijfer. Schrijf op wat jij in de eis zou zetten.

**e.** Schrijf rij 1, 3 en 5 op als `assert`.

**f.** Welk testgeval ontbreekt nog in de tabel? Wat gebeurt er dan?

## Opdracht 5: test invoer die geen getal is (vwo)

`int("vijf")` geeft een `ValueError`, en dan stopt het programma. Deze functie controleert de tekst daarom eerst. `isdigit()` geeft `True` als een tekst niet leeg is en alleen uit cijfers bestaat.

```python
def lees_leeftijd(tekst):
    if tekst.isdigit():
        return int(tekst)
    return -1
```

De eis: de functie krijgt de tekst die de gebruiker typte. Is die tekst een heel getal van 0 of hoger, dan geeft de functie dat getal. Anders geeft hij `-1`.

**a.** Vul in wat je verwacht volgens de eis.

| | soort | invoer | verwacht | gekregen |
| --- | --- | --- | --- | --- |
| 1 | gewoon | `"15"` | | |
| 2 | rand | `"0"` | | |
| 3 | ongeldig | `"vijf"` | | |
| 4 | ongeldig | `""` | | |
| 5 | ongeldig | `"-3"` | | |
| 6 | ongeldig | `"12.5"` | | |
| 7 | ? | `" 15"` (met een spatie ervoor) | | |

**b.** Typ de functie over en schrijf rij 1 tot en met 6 als `assert`. Kloppen ze als je het programma uitvoert?

**c.** Kijk naar rij 7. Wat zou een gebruiker willen? Schrijf op wat je zou veranderen: de eis of de functie.

**d.** Schrijf een programma dat de leeftijd vraagt met `input`, en opnieuw vraagt zolang `lees_leeftijd` het antwoord afkeurt.

## Opdracht 6: test slimmer (extra)

```python
def gemiddelde(a, b):
    return (a + b) / 2

assert gemiddelde(7, 8) == 7.5
assert gemiddelde(0.1, 0.2) == 0.15
print("Alle tests geslaagd")
```

**a.** Wat gebeurt er als je dit uitvoert? Voorspel eerst en voer het daarna uit.

**b.** Print `gemiddelde(0.1, 0.2)`. Wat zie je?

> **Kommagetallen.** De functie is goed, maar de computer kan sommige kommagetallen niet precies bewaren (daar leer je later meer over). `round(x, 2)` rondt `x` af op twee cijfers achter de komma.

**c.** Herstel de test met `round`. Schrijf de nieuwe regel op.

**d.** Neem een functie met `return` uit je eigen programma van het practicum. Schrijf de eis op in één zin. Maak een testtabel met minstens één gewoon geval, twee randgevallen en één ongeldige invoer, en schrijf ze als `assert`. Vind je een fout?
