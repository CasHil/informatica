# Werkblad R1.4: Toeval in een model

Naam: ............................................  Klas: ..............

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

**b.** Hoeveel minuten wacht de fietser?

**c.** Een tweede rit krijgt de getallen `0.04   0.61   0.33   0.30`. Hoeveel minuten wacht de fietser nu? Let op het laatste getal.

**d.** Schrijf de regel die een licht met kans 0,3 rood maakt. Begin met `if`.

## Opdracht 2: draai het model

Typ dit programma over (bijvoorbeeld in Thonny) en draai het. De getallen in hoofdletters bovenaan zijn instellingen die je mag veranderen.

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

**a.** Wat print het programma?

**b.** Draai het nog een keer. Komt er hetzelfde uit? Waarom?

**c.** Verander `random.seed(3)` in `random.seed(4)`, daarna in 5 en 6. Vul de tabel in.

| seed | gemiddelde wachttijd |
| --- | --- |
| 3 | |
| 4 | |
| 5 | |
| 6 | |

**d.** Wat valt je op aan de vier uitkomsten?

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

**a.** In welke kolom liggen de getallen dichter bij elkaar?

**b.** Met de hand rekenen geeft 5 × 1/3 = 1,67. Welke kolom komt daar het dichtst bij?

**c.** Je wilt iemand laten zien dat jouw uitkomst klopt. Wat geef je die persoon, behalve het programma?

## Opdracht 4: hoe vaak hoeft Sam niet te wachten? (vwo)

**a.** Zet `KANS_ROOD` op `1 / 3`. Pas het programma van opdracht 2 aan, zodat het telt hoeveel ritten 0 minuten duren:

1. Zet `nul = 0` boven de lus.
2. Zet in de lus de uitkomst van `rit()` in `wachttijd`, en tel 1 op bij `nul` als `wachttijd` 0 is.
3. Print aan het eind `nul / RITTEN`.

Draai het met 1000 ritten en seed 3, 4 en 5. Schrijf de drie uitkomsten op.

**b.** Reken het met de hand uit. Elk licht is groen met kans 2/3, en de lichten beïnvloeden elkaar niet. De kans dat alle vijf groen zijn is (2/3) × (2/3) × (2/3) × (2/3) × (2/3). Schrijf die kans als kommagetal.

**c.** Waarom komt de simulatie niet precies uit op je berekening?

**d.** Wanneer kies je voor rekenen, en wanneer voor simuleren?

## Opdracht 5: een busrit (extra)

Een bus stopt bij 10 haltes. Bij elke halte stapt met kans 0,5 iemand uit, en dan duurt de stop 1 minuut. Hoeveel minuten duurt een rit gemiddeld langer?

**a.** Voorspel het gemiddelde met de hand.

**b.** Pas het programma van opdracht 2 aan en noem de functie `busrit`. Welk gemiddelde vindt je programma bij 1000 ritten?
