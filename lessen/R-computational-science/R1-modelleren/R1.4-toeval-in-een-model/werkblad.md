# Werkblad R1.4: Toeval in een model

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat de computer met toeval rekenen en ontdekt wat je dan kunt voorspellen.

## Jouw rit langs vijf stoplichten

Sam fietst langs 5 stoplichten. Gooi bij elk licht een dobbelsteen: een 1 of een 2 is rood. Bij rood wacht Sam 1 minuut.

Mijn voorspelling: ........ minuten. Mijn rit: ........ minuten.

Geen dobbelsteen? Lees vijf cijfers uit deze rij. Begin bij je nummer op de klassenlijst en ga aan het eind vooraan verder.

`4 1 6 3 5 2 2 6 3 1 5 4 6 6 2 3 1 4 5 3 6 2 4 1 5 3 6 4 2 5 1 3 6 4 5 2 3 1 6 5 4 3 2 6 1 5 4 3 2 6`

## Opdracht 1: loop een rit na

Een fietser komt langs 4 stoplichten. Elk licht is rood met kans 0,3. Een licht is rood als het getal van `random.random()` **kleiner** is dan 0,3.

**a.** Schrijf bij elk licht rood of groen.

| licht | getal | rood of groen? |
| --- | --- | --- |
| 1 | 0.52 | |
| 2 | 0.18 | |
| 3 | 0.91 | |
| 4 | 0.27 | |

**b.** Schrijf op hoeveel minuten de fietser wacht: ........

**c.** Een tweede rit krijgt de getallen `0.04   0.61   0.33   0.30`. Schrijf op hoeveel minuten de fietser nu wacht: ........

**d.** Schrijf de regel die een licht met kans 0,3 rood maakt. Begin met `if`.

..................................................................

## Opdracht 2: draai het model

Typ dit programma over (bijvoorbeeld in Thonny) en draai het. De getallen in hoofdletters bovenaan zijn instellingen die je mag veranderen.

De computer maakt toevalsgetallen met een formule. Het getal waarmee die formule begint, heet de **seed**.

```python
import random

KANS_ROOD = 1 / 3
LICHTEN = 5
RITTEN = 1000

def rit():
    wachten = 0
    for licht in range(LICHTEN):
        if random.random() < KANS_ROOD:
            wachten = wachten + 1
    return wachten

random.seed(3)
totaal = 0
for keer in range(RITTEN):
    totaal = totaal + rit()
print(totaal / RITTEN)
```

**a.** Schrijf op wat het programma print: ........

**b.** Draai het nog een keer. Komt er hetzelfde uit? Leg uit waarom.

..................................................................

**c.** Verander `random.seed(3)` in `random.seed(4)`, daarna in 5 en 6. Vul de tabel in.

| seed | gemiddelde wachttijd |
| --- | --- |
| 3 | |
| 4 | |
| 5 | |
| 6 | |

**d.** Schrijf op wat je opvalt aan de vier uitkomsten.

..................................................................

**e.** Zet `random.seed(3)` terug en verander `KANS_ROOD` in `0.5`. Voorspel eerst het gemiddelde. Draai het daarna.

Mijn voorspelling: ........ Uitkomst: ........

## Opdracht 3: hoeveel ritten zijn genoeg? (havo)

Zet eerst `KANS_ROOD` terug op `1 / 3`. Zet dan `RITTEN = 10`. Draai het programma met seed 1, 2, 3, 4 en 5. Zet daarna `RITTEN = 1000` en doe hetzelfde. Vul de tabel in.

| seed | gemiddelde bij 10 ritten | gemiddelde bij 1000 ritten |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |

**a.** Schrijf op in welke kolom de getallen dichter bij elkaar liggen: ........

**b.** Met de hand rekenen geeft 5 × 1/3 = 1,67. Schrijf op welke kolom daar het dichtst bij komt: ........

**c.** Je wilt iemand laten zien dat jouw uitkomst klopt. Wat geef je die persoon, behalve het programma?

..................................................................

## Opdracht 4: hoe vaak hoeft Sam niet te wachten? (vwo)

**a.** Zet `KANS_ROOD` op `1 / 3`. Pas het programma van opdracht 2 aan, zodat het telt hoeveel ritten 0 minuten duren:

1. Zet `nul = 0` boven de lus.
2. Zet in de lus de uitkomst van `rit()` in `wachttijd`, en tel 1 op bij `nul` als `wachttijd` 0 is.
3. Print aan het eind `nul / RITTEN`.

Draai het met 1000 ritten en seed 3, 4 en 5. Schrijf de drie uitkomsten op.

Seed 3: ........ Seed 4: ........ Seed 5: ........

**b.** Reken met de hand uit hoe groot de kans op 0 minuten is. Elk licht is groen met kans 2/3, en de lichten beïnvloeden elkaar niet. Schrijf de kans als kommagetal: ........

**c.** Leg uit waarom de simulatie niet precies op je berekening uitkomt.

..................................................................

**d.** Bij b kon je de kans uitrekenen. Wanneer lukt dat niet meer, en kies je voor simuleren? Denk aan een model waarin veel dingen elkaar beïnvloeden.

..................................................................

## Opdracht 5: een busrit (extra)

Een bus stopt bij 10 haltes. Bij elke halte stapt met kans 0,5 iemand uit, en dan duurt de stop 1 minuut. Hoeveel minuten duurt een rit gemiddeld langer?

**a.** Voorspel het gemiddelde met de hand: ........ minuten

**b.** Pas het programma van opdracht 2 aan en noem de functie `busrit`. Welk gemiddelde vindt je programma bij 1000 ritten? ........

**c.** Een andere bus heeft 20 haltes, met kans 0,25 per halte. Is de kans op een rit zonder stops even groot? Voorspel, reken na en leg uit.

..................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Vergelijk elk getal met 0,3.
- **Opdracht 1, hint 2.** Kijk bij c goed naar het teken `<` en naar het laatste getal.
- **Opdracht 2, hint 1.** Krijg je een foutmelding? Kijk naar de dubbele punten en het inspringen.
- **Opdracht 2, hint 2.** Bij b: kijk naar de regel vlak boven `totaal = 0`.
- **Opdracht 3, hint 1.** Zoek in elke kolom het kleinste en het grootste getal.
- **Opdracht 4, hint 1.** Bij a: waar in het programma van opdracht 2 wordt `rit()` aangeroepen?
- **Opdracht 4, hint 2.** Bij b: begin met twee lichten. Hoe groot is de kans dat ze allebei groen zijn?
- **Opdracht 5, hint 1.** Welke instellingen uit opdracht 2 horen nu bij de bus?
- **Opdracht 5, hint 2.** Bij c: hoe groot is de kans dat er bij één halte niemand uitstapt?
