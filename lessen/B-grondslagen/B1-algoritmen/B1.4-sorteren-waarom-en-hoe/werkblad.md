# Werkblad B1.4: Sorteren: een lijst op volgorde zetten

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zet een rij getallen op volgorde, op de manier van een computer.

## Sorteer de kaartjes

Je krijgt per tweetal acht kaartjes. Leg ze in deze volgorde op de plekken: 61, 18, 4, 37, 12, 29, 85, 50. Sorteer ze van klein naar groot. Je mag alleen twee kaartjes met elkaar wisselen. Je buur turft elke wissel.

| plek | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| kaartje | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; |

Aantal wissels, eerste keer: ........ Begin opnieuw en probeer het met minder. Tweede keer: ........

## Opdracht 1: sorteer zes getallen

> **Zo werkt sorteren door selectie (selection sort).** Zoek elke ronde de kleinste in het ongesorteerde deel (rechts) en wissel hem met de eerste plek van dat deel. Ligt de kleinste daar al, dan wissel je niet. Het gesorteerde deel (links) groeit elke ronde met één. Bij n getallen ben je na n − 1 rondes klaar.

Sorteer `41 16 33 8 27 12` door selectie. Ronde 1 vul je samen met de klas in, ronde 2 met je buur en de rest alleen.

| ronde | ongesorteerd deel begint op plek | kleinste (op plek) | wissel plek ... met plek ... | rij na de ronde |
| --- | --- | --- | --- | --- |
| 1 | 0 | | | |
| 2 | 1 | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

## Opdracht 2: tel de wissels

**a.** Sorteer `9 4 7 1 8 2` door selectie. Vul de tabel in en tel de wissels.

| ronde | kleinste (op plek) | wissel plek ... met plek ... | rij na de ronde |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

Aantal wissels: ........

**b.** Sorteer `10 20 30 40 50` door selectie. Hoeveel rondes en hoeveel wissels zijn er nodig?

Rondes: ........  Wissels: ........

**c.** Merkt het algoritme dat de rij van b al gesorteerd was? Leg uit.

............................................................

## Opdracht 3: de code lezen

```python
def plek_van_kleinste(lijst, start):
    plek_kleinste = start
    for i in range(start + 1, len(lijst)):
        if lijst[i] < lijst[plek_kleinste]:
            plek_kleinste = i
    return plek_kleinste

def sorteer(lijst):
    for plek in range(len(lijst) - 1):
        k = plek_van_kleinste(lijst, plek)
        hulp = lijst[plek]
        lijst[plek] = lijst[k]
        lijst[k] = hulp
```

**a.** Vul de spoortabel in voor `plek_van_kleinste([30, 12, 25, 9, 14], 1)`. Schrijf onder de tabel wat de functie teruggeeft.

| i | `lijst[i]` | `lijst[plek_kleinste]` | kleiner? | `plek_kleinste` |
| --- | --- | --- | --- | --- |
| start | | | | 1 |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |

De functie geeft: ........

**b.** Iemand verandert in `plek_van_kleinste` het teken `<` in `>`. Hoe ziet de lijst `[4, 7, 1, 6, 3]` eruit na `sorteer`?

............................................................

**c.** De lus in `sorteer` loopt tot `len(lijst) - 1`, niet tot `len(lijst)`. Leg uit waarom dat genoeg is. Gaat het mis als je `len(lijst)` schrijft? Tip: hoeveel kaarten liggen er in die extra ronde nog in het ongesorteerde deel?

............................................................

## Opdracht 4: typen en testen (vwo)

Vul eerst de kolom "verwacht" in. Typ daarna beide functies over op de computer, laat de functie elke lijst uit de tabel sorteren en vul de kolom "gekregen" in. Heb je geen computer, vul dan alleen "verwacht" in. `sorteer` geeft niets terug, dus je print de lijst na de aanroep:

```python
getallen = [41, 16, 33, 8, 27, 12]
sorteer(getallen)
print(getallen)
```

| soort | lijst vooraf | verwacht na `sorteer` | gekregen |
| --- | --- | --- | --- |
| gewoon | `[41, 16, 33, 8, 27, 12]` | | |
| rand: al gesorteerd | `[10, 20, 30, 40, 50]` | | |
| rand: omgekeerd | `[50, 40, 30, 20, 10]` | | |
| rand: dubbele getallen | `[3, 1, 3, 2]` | | |
| rand: één element | `[5]` | | |
| rand: lege lijst | `[]` | | |

## Opdracht 5: is sorteren de moeite waard?

Is het de moeite waard (loont het) om de lijst eerst te sorteren? Schrijf bij elke situatie ja of nee, met de reden in één zin.

**a.** Je zoekt één keer of Daan in de klassenlijst van 28 leerlingen staat.

Ja / nee, want: ........................................

**b.** Een woordenboekapp zoekt bij elke letter die je typt in 200 000 woorden.

Ja / nee, want: ........................................

**c.** Een spel laat de tien hoogste scores zien, van hoog naar laag.

Ja / nee, want: ........................................

**d.** Je telt één keer alle metingen in een lijst op om het gemiddelde te berekenen.

Ja / nee, want: ........................................

## Opdracht 6: waarom het werkt (vwo)

**a.** Na elke ronde gelden er twee dingen voor het gesorteerde deel links. Welke twee?

............................................................

**b.** Leg uit waarom sorteren door selectie bij n getallen nooit meer dan n − 1 wissels doet.

............................................................

**c.** Bij het kaartjesspel lukte het niemand met minder dan 7 wissels. Bedenk een rij van acht kaartjes waarbij één wissel genoeg is.

............................................................

**d.** Doet sorteren door selectie bij jouw rij van c ook maar één wissel?

............................................................

## Opdracht 7: kan het beter? (extra)

**a.** Wat doet `sorteer` met `["Noor", "Daan", "Sam", "Yara"]`? Waarom werkt dat?

............................................................

**b.** Nu mogen getallen dubbel voorkomen. Zoek een rij van drie getallen die je met één wissel kunt sorteren, terwijl sorteren door selectie er twee doet.

............................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Welk getal is het kleinste van de hele rij? Op welke plek staat het?
- **Opdracht 1, hint 2.** Ronde 1: 8 staat op plek 3. Wissel plek 0 met plek 3.
- **Opdracht 1, hint 3.** Ronde 2 begint op plek 1. Kijk niet meer naar plek 0.
- **Opdracht 2, hint 1.** Doe het net als bij opdracht 1.
- **Opdracht 2, hint 2.** Ronde 1 bij a: de kleinste is 1, op plek 3.
- **Opdracht 2, hint 3.** Kijk bij c wat het algoritme in elke ronde toch doet.
- **Opdracht 3, hint 1.** Begin bij `start`: welk getal staat op plek 1?
- **Opdracht 3, hint 2.** Vergelijk bij i = 2 het getal 25 met 12.
- **Opdracht 3, hint 3.** Bij c: waar staat het grootste getal na alle andere rondes?
- **Opdracht 4, hint 1.** Kijk bij "verwacht" alleen naar het eindresultaat: hoe hoort de rij eruit te zien?
- **Opdracht 4, hint 2.** Print je `None`? Print dan de lijst, niet `sorteer(getallen)`.
- **Opdracht 5, hint 1.** Hoe vaak wordt er in dezelfde lijst gezocht?
- **Opdracht 5, hint 2.** Bij c en d: moet de app zoeken, of iets anders doen?
- **Opdracht 6, hint 1.** Kijk naar slide 6 of je eigen tabel: wat weet je van de linkerkant?
- **Opdracht 6, hint 2.** Hoeveel wissels doet één ronde hoogstens?
- **Opdracht 6, hint 3.** Bij c: begin met een rij die al goed ligt.
- **Opdracht 7, hint 1.** Bij a: hoe zet jij namen op volgorde?
- **Opdracht 7, hint 2.** Bij b: neem twee gelijke getallen en één getal dat anders is.
- **Opdracht 7, hint 3.** Zet het grootste getal vooraan. Tel dan de wissels van het algoritme.

<div style="page-break-before: always"></div>

## Kaartjes (voor de docent: print deze bladzijde één keer per tweetal)

| | | | |
| :---: | :---: | :---: | :---: |
| **61** | **18** | **4** | **37** |
| **12** | **29** | **85** | **50** |
