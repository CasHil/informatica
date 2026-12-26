# Werkblad B1.4: Sorteren: een lijst op volgorde zetten

Naam: ............................................  Klas: ..............

## Sorteer de kaartjes

Knip de acht kaartjes onderaan dit blad uit. Leg ze in deze volgorde op de plekken: 61, 18, 4, 37, 12, 29, 85, 50. Sorteer ze van klein naar groot. Je mag alleen twee kaartjes met elkaar wisselen. Je buur turft elke wissel.

| plek | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| kaartje | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; |

Aantal wissels, eerste keer: ........ Begin opnieuw en probeer het met minder. Tweede keer: ........

> **Zo werkt sorteren door selectie (selection sort).** Zoek elke ronde de kleinste in het ongesorteerde deel (rechts) en wissel hem met de eerste plek van dat deel. Het gesorteerde deel (links) groeit elke ronde met één. Bij n getallen ben je na n − 1 rondes klaar.

## Opdracht 1: sorteer zes getallen

Sorteer `41 16 33 8 27 12` door selectie. Ronde 1 vul je samen met de klas in, ronde 2 met je buur en de rest alleen.

| ronde | ongesorteerd deel begint op plek | kleinste (op plek) | wissel plek ... met plek ... | rij na de ronde |
| --- | --- | --- | --- | --- |
| 1 | 0 | | | |
| 2 | 1 | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

## Opdracht 2: tel de wissels

**a.** Sorteer `9 4 7 1 8 2` door selectie. Maak een tabel zoals bij opdracht 1. Hoeveel wissels waren er nodig?

**b.** Sorteer `10 20 30 40 50` door selectie. Hoeveel rondes en hoeveel wissels zijn er nodig?

**c.** Merkt het algoritme dat de rij van b al gesorteerd was? Leg uit.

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

**a.** Vul de spoortabel in voor `plek_van_kleinste([30, 12, 25, 9, 14], 1)`. Wat geeft de functie terug?

| i | `lijst[i]` | `lijst[plek_kleinste]` | kleiner? | `plek_kleinste` |
| --- | --- | --- | --- | --- |
| start | | | | 1 |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |

**b.** Iemand verandert in `plek_van_kleinste` het teken `<` in `>`. Hoe ziet de lijst `[4, 7, 1, 6, 3]` eruit na `sorteer`?

**c.** De lus in `sorteer` loopt tot `len(lijst) - 1`, niet tot `len(lijst)`. Leg uit waarom dat genoeg is. Gaat het mis als je `len(lijst)` schrijft?

## Opdracht 4: typen en testen (vwo)

Vul eerst de kolom "verwacht" in. Typ daarna beide functies over op de computer, laat de functie elke lijst uit de tabel sorteren en vul de kolom "gekregen" in. `sorteer` geeft niets terug, dus je print de lijst na de aanroep:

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

## Opdracht 5: loont sorteren?

Loont het om de lijst eerst te sorteren? Schrijf bij elke situatie ja of nee, met de reden in één zin.

**a.** Je zoekt één keer of Daan in de klassenlijst van 28 leerlingen staat.

**b.** Een woordenboekapp zoekt bij elke letter die je typt in 200 000 woorden.

**c.** Een spel laat de tien hoogste scores zien, van hoog naar laag.

**d.** Je telt één keer alle metingen in een lijst op om het gemiddelde te berekenen.

## Opdracht 6: waarom het werkt (vwo)

**a.** Na elke ronde gelden er twee dingen voor het gesorteerde deel links. Welke twee?

**b.** Leg uit waarom sorteren door selectie bij n getallen nooit meer dan n − 1 wissels doet.

**c.** Bij het kaartjesspel lukte het niemand met minder dan 7 wissels. Bedenk een rij van acht kaartjes waarbij één wissel genoeg is.

**d.** Doet sorteren door selectie bij jouw rij van c ook maar één wissel?

## Opdracht 7: andere volgordes (extra)

**a.** Wat doet `sorteer` met `["Noor", "Daan", "Sam", "Yara"]`? Waarom werkt dat?

**b.** Je wilt de lijst van groot naar klein sorteren. Welke regel verander je, en hoe?

---

## Kaartjes om uit te knippen

| | | | |
| :---: | :---: | :---: | :---: |
| **61** | **18** | **4** | **37** |
| **12** | **29** | **85** | **50** |
