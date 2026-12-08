# Werkblad B1.4: Sorteren, waarom en hoe

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Het kaartjesspel

Leg je acht kaartjes in deze volgorde op de plekken: 61, 18, 4, 37, 12, 29, 85, 50. Je mag alleen twee kaartjes van plek laten wisselen. Je buur turft elke wissel.

| plek | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| kaartje | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; |

Aantal wissels, eerste keer: ........ tweede keer: ........

**Sorteren door selectie (selection sort).** Elke ronde: zoek de kleinste in het ongesorteerde deel (rechts), en wissel hem met de eerste plek van dat deel. Het gesorteerde deel (links) groeit elke ronde met één. Bij n getallen ben je na n − 1 rondes klaar.

## Opdracht 1: samen sorteren

Sorteer `41 16 33 8 27 12` door selectie. Ronde 1 doen we samen, ronde 2 met je buur, de rest alleen.

| ronde | ongesorteerd deel begint op plek | kleinste (op plek) | wissel plek ... met plek ... | rij na de ronde |
| --- | --- | --- | --- | --- |
| 1 | 0 | | | |
| 2 | 1 | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

## Opdracht 2: nog een keer (havo)

**a.** Sorteer `9 4 7 1 8 2` door selectie. Maak een tabel zoals bij opdracht 1. Hoeveel wissels waren er nodig?

**b.** (huiswerk, havo en vwo) Sorteer `10 20 30 40 50` door selectie. Hoeveel rondes doet het algoritme? Hoeveel wissels? Merkt het algoritme dat de rij al klaar was?

## Opdracht 3: de code lezen (vwo in de les; havo huiswerk)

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

**a.** (traceren) Spoor `plek_van_kleinste([30, 12, 25, 9, 14], 1)`. Wat geeft de functie terug?

| i | `lijst[i]` | `lijst[plek_kleinste]` | kleiner? | `plek_kleinste` |
| --- | --- | --- | --- | --- |
| start | | | | 1 |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |

**b.** (traceren) Iemand verandert in regel 4 het teken `<` in `>`. Wat doet `sorteer` dan met de lijst `[4, 7, 1, 6, 3]`? Wat is de lijst na afloop?

**c.** (uitleggen) De lus in `sorteer` loopt tot `len(lijst) - 1`, niet tot `len(lijst)`. Waarom is dat genoeg? Gaat het mis als je `len(lijst)` schrijft?

## Opdracht 4: typen en testen (vwo huiswerk, computer; havo extra)

(schrijven) Typ beide functies over. Maak eerst de testtabel af, voer daarna de tests uit. Omdat `sorteer` niets teruggeeft, print je de lijst na de aanroep:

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

## Opdracht 5: loont sorteren? (havo en vwo)

Zeg bij elke situatie of het loont om de lijst eerst te sorteren. Geef in één zin de reden.

**a.** Je zoekt één keer of Daan in de klassenlijst van 28 leerlingen staat.

**b.** Een woordenboekapp zoekt bij elke letter die je typt in 200 000 woorden.

**c.** Een spel laat de tien hoogste scores zien, van hoog naar laag.

**d.** Je telt één keer alle metingen in een lijst op om het gemiddelde te berekenen.

## Opdracht 6: redeneren (vwo)

**a.** Na elke ronde van sorteren door selectie gelden er twee dingen voor het linkerdeel (de plekken voor de grenslijn). Welke twee? Kijk naar slide 6 of je kaartjes.

**b.** Leg uit waarom sorteren door selectie bij n getallen nooit meer dan n − 1 wissels doet.

**c.** Bij het kaartjesspel lukte het niemand met minder dan 7 wissels. Bedenk een rij van acht kaartjes waarbij één wissel genoeg is. Doet sorteren door selectie dan ook maar één wissel?

## Opdracht 7: extra

**a.** (uitleggen) Wat doet `sorteer` met `["Noor", "Daan", "Sam", "Yara"]`? Waarom werkt dat?

**b.** (schrijven) Pas de code aan zodat de lijst van groot naar klein komt te staan. Welke regel verander je?

---

## Kaartjes (de docent knipt ze vooraf uit; één setje per tweetal)

| | | | |
| :---: | :---: | :---: | :---: |
| **61** | **18** | **4** | **37** |
| **12** | **29** | **85** | **50** |
