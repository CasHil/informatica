# Werkblad B1.7: Efficiëntie: hoeveel stappen kost een algoritme?

Naam: ............................................  Klas: ..............

**Dit leer je.** Je voorspelt hoeveel werk een algoritme doet als de lijst veel langer wordt.

> **Zo doe je een verdubbelproef.** Eén vergelijking is één stap, en je kijkt steeds naar het ergste geval: de keer dat het algoritme de meeste stappen nodig heeft. Maak n (het aantal getallen) twee keer zo groot en kijk wat er met het aantal stappen gebeurt.

| als n verdubbelt, dan … | zo heet die groei | voorbeeld |
| --- | --- | --- |
| komt er één stap bij | zoals binair zoeken (vwo: logaritmisch) | binair zoeken |
| wordt het aantal stappen × 2 | lineair | lineair zoeken |
| wordt het aantal stappen × 4 | kwadratisch | selection sort, insertion sort in het ergste geval |

## Opdracht 1: maak de verdubbeltabel af

Vul de tabel in. n wordt steeds twee keer zo groot. Wat gebeurt er met de stappen: + 1, × 2 of × 4? Bij insertion sort is ongeveer × 4 goed genoeg.

| n | 100 | 200 | 400 | 800 |
| --- | --- | --- | --- | --- |
| lineair zoeken | 100 | | | |
| binair zoeken | 7 | | | |
| insertion sort, ergste geval | 4950 | | | |

## Opdracht 2: herken de groei

Dit zijn de stappen van drie onbekende algoritmen.

| n | 1000 | 2000 | 4000 | 8000 | 16 000 |
| --- | --- | --- | --- | --- | --- |
| P | 3 | 4 | 5 | 6 | |
| Q | 20 | 80 | 320 | 1280 | |
| R | 7 | 14 | 28 | 56 | |

**a.** Vul de laatste kolom in.

**b.** Schrijf op hoe elk algoritme groeit. Gebruik de namen uit de tabel bovenaan.

P groeit ......................  Q groeit ......................  R groeit ......................

**c.** Verdubbelt n, dan doet selection sort vier keer zoveel stappen. Leg uit waarom. Gebruik het aantal rondes en de lengte van een ronde.

............................................................................

## Opdracht 3: hoe lang duurt een miljoen getallen?

Een computer doet 1 miljard (1 000 000 000) vergelijkingen per seconde. Je hebt een lijst met 1 miljoen getallen.

> **Van vergelijkingen naar tijd.** Tijd in seconden = aantal vergelijkingen ÷ 1 000 000 000.

**a.** (voorbeeld) Lineair zoeken kost in het ergste geval 1 000 000 vergelijkingen. 1 000 000 ÷ 1 000 000 000 = 0,001 seconde.

**b.** Binair zoeken in 1 miljoen getallen kost hoogstens 20 vergelijkingen. Hoe lang duurt dat?

............................................................................

**c.** Selection sort doet bij 1 miljoen getallen ongeveer 500 000 000 000 vergelijkingen. Hoe lang duurt dat, in minuten?

............................................................................

**d.** Merge sort doet bij 1 miljoen getallen hoogstens ongeveer 20 000 000 vergelijkingen. Hoe lang duurt dat? Hoeveel keer zo snel is dat als selection sort bij c?

............................................................................

**e.** Daan zegt: "Koop gewoon een computer die 1000 keer zo snel is." Hoe lang doet selection sort dan over 1 miljoen getallen?

............................................................................

**f.** De lijst wordt daarna 1000 keer zo lang: 1 miljard getallen. Hoe lang doet de snelle computer van e dan over selection sort? Tip: 1000 keer zo lang is ongeveer tien keer verdubbelen. Wat doet elke verdubbeling met de stappen van selection sort?

............................................................................

## Opdracht 4: wie haalt wie in?

Algoritme P doet 500 stappen bij n = 10 en groeit lineair. Algoritme Q doet 5 stappen bij n = 10 en groeit kwadratisch.

| n | 10 | 20 | 40 | 80 | 160 | 320 | 640 | 1280 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P | 500 | | | | | | | |
| Q | 5 | | | | | | | |

**a.** Vul de tabel in.

**b.** Welk algoritme kies je bij n = 100? En bij n = 1 miljoen? Leg uit waarom.

............................................................................

............................................................................

**c.** (vwo) P doet 50 × n stappen en Q doet n² / 20 stappen. Controleer dat met twee kolommen uit je tabel.

............................................................................

**d.** (vwo) Bij welke n doen P en Q precies evenveel stappen?

............................................................................

## Opdracht 5: formules en namen (vwo)

**a.** Schrijf voor n getallen het aantal stappen in het ergste geval als formule: voor lineair zoeken, binair zoeken en selection sort.

............................................................................

**b.** Bij selection sort is de verhouding van 20 naar 10 getallen 190 / 45 ≈ 4,22. Reken de verhouding uit van 200 naar 100 en van 2000 naar 1000.

............................................................................

**c.** Leg met de formule uit waarom die verhouding steeds dichter bij 4 komt.

............................................................................

............................................................................

Informatici schrijven de soort groei kort op: **O(log n)** voor groei zoals binair zoeken (logaritmisch), **O(n)** voor lineair en **O(n²)** voor kwadratisch. Getallen als "/ 2" en "+ 1" laten ze weg.

**d.** Schrijf op welke naam bij P, Q en R uit opdracht 2 hoort.

............................................................................

**e.** Leg uit waarom je de "/ 2" in n(n − 1)/2 mag weglaten als je alleen wilt weten wat verdubbelen doet.

............................................................................

## Opdracht 6: de verdubbelproef in Python

Open het bestand `verdubbelproef.py` dat je docent heeft klaargezet. Het telt de vergelijkingen van lineair zoeken, binair zoeken en selection sort bij 500, 1000, 2000 en 4000 getallen.

**a.** Schrijf eerst op: hoeveel keer zo groot wordt het aantal vergelijkingen van selection sort als n van 2000 naar 4000 gaat? Voer dan het programma uit en vul de tabel in. Reken in de laatste rij uit hoeveel keer zo groot de waarde bij 4000 is als bij 2000. Klopt je voorspelling?

| n | lineair | binair | selection sort |
| --- | --- | --- | --- |
| 500 | | | |
| 1000 | | | |
| 2000 | | | |
| 4000 | | | |
| 4000 gedeeld door 2000 | | | |

**b.** (vwo) Hieronder staat merge sort met een teller `v` die de vergelijkingen telt: de recursieve functie van merge sort, met het samenvoegen erin. Hij geeft de gesorteerde lijst en het aantal vergelijkingen terug. Zet de functie in het bestand, vóór het hoofdprogramma.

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

**c.** (vwo) Roep `samenvoeg_tel` in de lus van het hoofdprogramma aan met een geschudde rij, en print het aantal vergelijkingen als vijfde kolom. Hoeveel keer zo groot wordt het aantal als n verdubbelt?

............................................................................

**d.** (vwo) Groeit merge sort lineair, kwadratisch of iets daartussen?

............................................................................

## Opdracht 7: meet de seconden (extra)

Seconden zeggen iets over de computer, de verhouding bij verdubbelen iets over het algoritme. `time.perf_counter()` geeft een tijd in seconden. Het verschil tussen twee metingen is de tijd van het stuk ertussen.

```python
import time

begin = time.perf_counter()
# ... hier het sorteren ...
eind = time.perf_counter()
print(round(eind - begin, 3), "seconden")
```

**a.** Meet hoe lang `selectie_sorteer` uit `verdubbelproef.py` doet over 1000, 2000, 4000 en 8000 geschudde getallen.

............................................................................

**b.** Schrijf op hoeveel keer zo lang het steeds duurt als n verdubbelt.

............................................................................

**c.** Vergelijk met een klasgenoot. Zijn de seconden gelijk? En de verhoudingen?

............................................................................

**d.** Bestaat er een lijst waarbij selection sort minder vergelijkingen doet dan anders? En bij insertion sort? Leg uit.

............................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Zoek in de tabel bovenaan wat verdubbelen bij elk algoritme doet.
- **Opdracht 1, hint 2.** Lineair zoeken doe je × 2. Van 100 ga je dus naar 200.
- **Opdracht 2, hint 1.** Kijk naar twee getallen naast elkaar. Komt er iets bij, of gaat het keer iets?
- **Opdracht 2, hint 2.** Bij Q: deel 80 door 20.
- **Opdracht 3, hint 1.** Welk getal deel je door 1 000 000 000?
- **Opdracht 3, hint 2.** Bij c: deel eerst door 1 000 000 000. Reken de seconden daarna om naar minuten.
- **Opdracht 3, hint 3.** Bij f: elke verdubbeling is × 4, en dat tien keer achter elkaar.
- **Opdracht 4, hint 1.** Welke groei heeft P, en wat is dus het volgende getal?
- **Opdracht 4, hint 2.** P gaat van 500 naar 1000. Q groeit kwadratisch, dus 5 × 4.
- **Opdracht 5, hint 1.** Bij a: denk aan 7 + 6 + … + 1 bij 8 getallen.
- **Opdracht 5, hint 2.** Bij c: vul in de formule eerst 2n in op de plek van n.
- **Opdracht 6, hint 1.** Kijk bij a naar de tabel bovenaan: welke groei heeft selection sort?
- **Opdracht 6, hint 2.** Bij c: kijk hoe het hoofdprogramma `selectie_sorteer` aanroept.
- **Opdracht 7, hint 1.** Zet de regel met `begin` vlak voor het sorteren.
- **Opdracht 7, hint 2.** Bij d: wat doet elk algoritme met een lijst die al gesorteerd is?
