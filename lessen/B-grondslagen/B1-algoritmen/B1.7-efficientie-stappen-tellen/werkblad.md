# Werkblad B1.7: Efficiëntie: stappen tellen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

We tellen **stappen**: één vergelijking is één stap. We nemen steeds het ergste geval. **n** is het aantal getallen.

Een **verdubbelproef**: maak n twee keer zo groot en kijk wat er met het aantal stappen gebeurt.

| als n verdubbelt, dan … | zo heet die groei | voorbeeld |
| --- | --- | --- |
| komt er één stap bij | zoals binair zoeken (vwo: logaritmisch) | binair zoeken |
| wordt het aantal stappen × 2 | lineair | lineair zoeken |
| wordt het aantal stappen × 4 | kwadratisch | selection sort, insertion sort in het ergste geval |

## Opdracht 1: samen een verdubbeltabel

Vul de tabel in. Verdubbel steeds vanuit de eerste kolom. De eerste rij doen we samen.

| n | 100 | 200 | 400 | 800 |
| --- | --- | --- | --- | --- |
| lineair zoeken | 100 | | | |
| binair zoeken | 7 | | | |
| insertion sort, ergste geval | 4950 | | | |

## Opdracht 2: welke groei? (havo en vwo)

Drie onbekende algoritmen. Hoe groeit elk van de drie? Vul ook de laatste kolom in.

| n | 1000 | 2000 | 4000 | 8000 | 16 000 |
| --- | --- | --- | --- | --- | --- |
| P | 3 | 4 | 5 | 6 | |
| Q | 20 | 80 | 320 | 1280 | |
| R | 7 | 14 | 28 | 56 | |

P groeit ......................  Q groeit ......................  R groeit ......................

## Opdracht 3: een miljoen getallen (havo: a tot en met d in de les, e huiswerk; vwo: huiswerk)

Een computer doet 1 miljard (1 000 000 000) vergelijkingen per seconde. Je hebt een lijst met 1 miljoen getallen.

**a.** Hoe lang duurt lineair zoeken in het ergste geval?

**b.** Hoe lang duurt binair zoeken? (Binair zoeken in 1 miljoen getallen: 20 vergelijkingen, zie B1.3.)

**c.** Selection sort doet bij 1 miljoen getallen ongeveer 500 000 000 000 vergelijkingen. Hoe lang duurt dat? Reken om naar minuten.

**d.** Vorige les vroegen we: 17 tegen 28, en bij een miljoen getallen? Merge sort doet bij 1 miljoen getallen hoogstens ongeveer 20 000 000 vergelijkingen. Hoe lang duurt dat? Vergelijk het met je antwoord bij c.

**e.** Daan zegt: "Koop gewoon een computer die 1000 keer zo snel is." Hoe lang duurt selection sort dan? En als de lijst daarna 1000 keer zo lang wordt (1 miljard getallen)? Tip: 1000 keer zo lang is ongeveer tien keer verdubbelen.

## Opdracht 4: een inhaalrace (havo en vwo)

Algoritme P doet 500 stappen bij n = 10 en groeit lineair. Algoritme Q doet 5 stappen bij n = 10 en groeit kwadratisch.

| n | 10 | 20 | 40 | 80 | 160 | 320 | 640 | 1280 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P | 500 | | | | | | | |
| Q | 5 | | | | | | | |

**a.** Vul de tabel in.

**b.** Welk algoritme kies je voor n = 100? En voor n = 1 miljoen? Leg uit.

**c.** (vwo) P doet 50 × n stappen en Q doet n² / 20 stappen. Controleer dat met twee kolommen uit je tabel. Bij welke n doen ze precies evenveel?

## Opdracht 5: formules en namen (vwo)

**a.** Schrijf voor n getallen het aantal stappen in het ergste geval als formule: voor lineair zoeken, voor binair zoeken (B1.3) en voor selection sort (B1.5).

**b.** Bij selection sort is de verhouding van 20 naar 10 getallen 190 / 45 ≈ 4,22. Reken de verhouding uit van 200 naar 100 en van 2000 naar 1000. Leg met de formule uit waarom die steeds dichter bij 4 komt.

**c.** Informatici schrijven de soort groei kort op: **O(log n)** voor groei zoals binair zoeken (logaritmisch), **O(n)** voor lineair en **O(n²)** voor kwadratisch. Ze laten daarbij getallen als "/ 2" en "+ 1" weg. Welke naam hoort bij elk algoritme uit opdracht 2? Waarom mag je de "/ 2" in n(n − 1)/2 weglaten als je alleen wilt weten wat verdubbelen doet?

## Opdracht 6: de verdubbelproef met Python (huiswerk)

Open het bestand `verdubbelproef.py`. Je docent heeft het voor je klaargezet. Het telt de vergelijkingen van lineair zoeken, binair zoeken en selection sort bij 500, 1000, 2000 en 4000 getallen.

**a.** (traceren, havo en vwo) Voorspel eerst de tabel, vul hem dan in met de uitvoer. Reken in de laatste rij de verhouding uit (deel door de waarde erboven).

| n | lineair | binair | selection sort |
| --- | --- | --- | --- |
| 500 | | | |
| 1000 | | | |
| 2000 | | | |
| 4000 | | | |
| verhouding 4000 / 2000 | | | |

**b.** (schrijven, vwo) Zet de telversie van merge sort hieronder in het bestand, vóór het hoofdprogramma. Het is de recursieve functie uit B1.6, opdracht 4, met het samenvoegen erin en een teller. De functie geeft twee dingen terug: de gesorteerde lijst en het aantal vergelijkingen. De regel `links, v_links = ...` vangt die twee in twee vakjes op.

```python
def samenvoeg_tel(lijst):
    if len(lijst) <= 1:
        return lijst, 0
    midden = len(lijst) // 2
    links, v_links = samenvoeg_tel(lijst[:midden])
    rechts, v_rechts = samenvoeg_tel(lijst[midden:])
    v = v_links + v_rechts
    uitkomst = []
    i = 0
    j = 0
    while i < len(links) and j < len(rechts):
        v = v + 1
        if links[i] <= rechts[j]:
            uitkomst.append(links[i])
            i = i + 1
        else:
            uitkomst.append(rechts[j])
            j = j + 1
    while i < len(links):
        uitkomst.append(links[i])
        i = i + 1
    while j < len(rechts):
        uitkomst.append(rechts[j])
        j = j + 1
    return uitkomst, v
```

Roep de functie in de lus van het hoofdprogramma aan met een geschudde rij en print het aantal vergelijkingen als vijfde kolom. Wat is de verhouding bij verdubbelen? Is merge sort lineair, kwadratisch of iets daartussen?

## Opdracht 7: extra, seconden meten

Seconden zeggen iets over de computer, maar de verhouding bij verdubbelen zegt iets over het algoritme. Meet dat zelf. `time.perf_counter()` geeft een tijd in seconden; het verschil tussen twee metingen is de tijd die het stuk ertussen kostte.

```python
import time

begin = time.perf_counter()
# ... hier het sorteren ...
eind = time.perf_counter()
print(round(eind - begin, 3), "seconden")
```

Meet hoe lang selection sort erover doet om 1000, 2000, 4000 en 8000 getallen te sorteren. Wat is de verhouding bij verdubbelen? Vergelijk met een klasgenoot: zijn de seconden gelijk? En de verhoudingen?
