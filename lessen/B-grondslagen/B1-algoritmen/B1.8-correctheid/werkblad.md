# Werkblad B1.8: Correctheid, klopt het altijd?

Naam: ............................................  Klas: ..............

> **Tegenvoorbeeld en randlijsten.** Een tegenvoorbeeld is één invoer waarbij een programma een verkeerde uitvoer geeft. Eén tegenvoorbeeld bewijst dat het fout is; geslaagde tests bewijzen niet dat het goed is. Test daarom altijd de zes soorten randlijsten: leeg, één getal, al gesorteerd, omgekeerd, dubbele getallen, allemaal gelijk.

## Opdracht 1: maak een testtabel

De eis voor `is_gesorteerd(lijst)`: de functie geeft `True` als geen getal kleiner is dan het getal ervoor, en anders `False`.

Kies bij elke soort een lijst. Vul in wat de functie volgens de eis moet geven.

| | soort | invoer | verwacht |
| --- | --- | --- | --- |
| 1 | gewoon, al op volgorde | | |
| 2 | gewoon, door elkaar | | |
| 3 | leeg | | |
| 4 | één getal | | |
| 5 | met dubbele getallen, op volgorde | | |
| 6 | alleen het laatste paar staat verkeerd | | |

Dit zijn vier versies van `is_gesorteerd`. Drie zijn fout.

```python
# versie A
def is_gesorteerd(lijst):
    for i in range(len(lijst) - 2):
        if lijst[i] > lijst[i + 1]:
            return False
    return True

# versie B
def is_gesorteerd(lijst):
    for i in range(len(lijst) - 1):
        if lijst[i] > lijst[i + 1]:
            return False
    return True

# versie C
def is_gesorteerd(lijst):
    for i in range(len(lijst) - 1):
        if lijst[i] >= lijst[i + 1]:
            return False
    return True

# versie D
def is_gesorteerd(lijst):
    vorige = lijst[0]
    for getal in lijst:
        if getal < vorige:
            return False
        vorige = getal
    return True
```

**a.** Welke rij van je tabel vangt versie A? Wat doet A fout?

**b.** Welke rij vangt versie C? Wat doet C fout?

**c.** Welke rij vangt versie D? Wat doet D fout?

**d.** Versie B slaagt voor alle zes rijen. Weet je nu zeker dat B altijd klopt? Leg uit waarom.

## Opdracht 2: zoek een tegenvoorbeeld

Zoek bij elke functie een lijst waarbij de uitkomst niet klopt met de eis. Schrijf op wat je verwacht en wat de functie geeft. Lukt het niet, schrijf dan "geen gevonden".

**a.** (havo) Eis: geef het kleinste getal van een lijst met minstens één getal.

```python
def kleinste_getal(lijst):
    kleinste = 100
    for getal in lijst:
        if getal < kleinste:
            kleinste = getal
    return kleinste
```

**b.** Eis: geef de index van het kleinste getal van een lijst met minstens één getal. Zijn er meer kleinste getallen, dan de eerste index.

```python
def plek_kleinste(lijst):
    plek = 0
    for i in range(1, len(lijst) - 1):
        if lijst[i] < lijst[plek]:
            plek = i
    return plek
```

**c.** Eis: tel hoeveel getallen in de lijst groter zijn dan `grens`.

```python
def aantal_groter(lijst, grens):
    aantal = 0
    for getal in lijst:
        if getal > grens:
            aantal = aantal + 1
    return aantal
```

**d.** Stel: je probeert bij c vier randlijsten en vindt geen tegenvoorbeeld. Weet je dan zeker dat de functie klopt? Leg uit waarom.

## Opdracht 3: de zin bij selection sort

> **De zin bij selection sort.** Na ronde k staan de k kleinste getallen vooraan, op volgorde. Deze zin is vóór de eerste ronde waar en blijft na elke ronde waar. Zo'n zin heet een invariant.

**a.** Voer selection sort uit op `8 5 2 6 9 3`. Vul na elke ronde de tabel in.

| na ronde | de hele rij | vooraan (k getallen) | de k kleinste, op volgorde? |
| --- | --- | --- | --- |
| 0 | 8 5 2 6 9 3 | (niets) | ja |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

**b.** Leg uit waarom de zin waar blijft. Havo: vul de zinnen in. Vwo: schrijf het in drie eigen zinnen.

1. Vóór ronde 1 staan er ........ getallen vooraan. Dat klopt, want ........
2. Stel dat de zin klopt na ronde k. In ronde k + 1 zoek je de ........ van de rest. Alles vooraan is ........ dan alles in de rest. Dus dit getal komt direct ........ de getallen die al vooraan staan.
3. Na de laatste ronde staan er ........ getallen vooraan. Het laatste getal is dan het ........ . En het stopt, want er zijn maar ........ rondes.

## Opdracht 4: vind de ronde waarin het misgaat

Iemand schrijft selection sort, maar zoekt de kleinste in de **hele** lijst in plaats van in de rest:

```python
def sorteer_fout(lijst):
    for plek in range(len(lijst) - 1):
        k = plek_van_kleinste(lijst, 0)
        hulp = lijst[plek]
        lijst[plek] = lijst[k]
        lijst[k] = hulp
```

`plek_van_kleinste(lijst, start)` geeft de index van het kleinste getal vanaf index `start`.

**a.** Voer `sorteer_fout` uit op `5 3 4 1 2`. Vul de rij na elke ronde in.

| na ronde | rij |
| --- | --- |
| 0 | 5 3 4 1 2 |
| 1 | |
| 2 | |
| 3 | |
| 4 | |

**b.** In welke ronde klopt de zin voor het eerst niet meer? Welke twee getallen staan er dan vooraan, en welke hadden er moeten staan?

**c.** Voer `sorteer_fout` uit op `1 2 3` en op `2 1`. Welke van de twee gaat fout?

**d.** Leg uit waarom het bij `2 1` toch goed gaat.

## Opdracht 5: een andere zin bij insertion sort (vwo)

Insertion sort: in ronde k pak je het getal op index k en schuif je het naar links, tot het goed ligt in het deel ervóór.

**a.** Voer insertion sort uit op `7 2 9 4 1`. Vul de rij na elke ronde in.

| na ronde | rij |
| --- | --- |
| 0 | 7 2 9 4 1 |
| 1 | |
| 2 | |
| 3 | |
| 4 | |

**b.** Klopt de zin "na ronde k staan de k kleinste vooraan" bij insertion sort? Geef een tegenvoorbeeld uit je tabel.

**c.** Schrijf een zin op die bij insertion sort wel na elke ronde waar blijft.

**d.** Leg uit waarom jouw zin na elke ronde waar blijft, en wat hij zegt na de laatste ronde.

**e.** (extra) Het wisselgeld-algoritme uit de eerste les over algoritmen kiest steeds de grootste munt die past. Met munten van 4, 3 en 1 cent: bij welk bedrag onder de 10 cent geeft het niet het kleinste aantal munten?

**f.** (extra) Het bestand `munten.py` test het algoritme voor alle bedragen tot en met 1000 cent, met de euromunten 200, 100, 50, 20, 10, 5, 2 en 1. Voer het uit. Is de uitkomst een bewijs dat het algoritme altijd klopt?

## Opdracht 6: repareer de zwarte doos

Dit is het sorteerprogramma van de zwarte doos. Het gaat fout bij dubbele getallen.

```python
def plaats_sorteer(lijst):
    uitkomst = [0] * len(lijst)
    for getal in lijst:
        plek = 0
        for ander in lijst:
            if ander < getal:
                plek = plek + 1
        uitkomst[plek] = getal
    return uitkomst
```

**a.** Wat geeft `plaats_sorteer([4, 4, 7])` terug? Schrijf je voorspelling op. Voer de functie daarna uit en vergelijk.

**b.** Schrijf drie `assert`-regels die bij dit programma falen: één met `[3, 1, 3]`, één met een eigen lijst met dubbele getallen en één met een lijst waarin alle getallen gelijk zijn.

**c.** Repareer de functie. Tel bij elk getal ook de gelijke getallen die eerder in de lijst staan: gebruik `for i in range(len(lijst))` en `for j in range(len(lijst))`, en tel ook mee als `lijst[j] == lijst[i]` en `j < i`.

**d.** Test je reparatie met dit programma. Het maakt 10 000 korte lijsten (0 tot en met 6 getallen van 1 tot en met 5) en vergelijkt jouw uitkomst met `sorted(lijst)`, een gesorteerde kopie. Wat print het?

```python
import random

fouten = 0
for test in range(10000):
    lijst = []
    for i in range(random.randint(0, 6)):
        lijst.append(random.randint(1, 5))
    if plaats_sorteer(lijst) != sorted(lijst):
        print("fout bij", lijst)
        fouten = fouten + 1
print("aantal fouten:", fouten)
```

**e.** Is dit een bewijs dat je reparatie klopt? Leg uit waarom.

## Opdracht 7: voorwaarde vooraf, garantie achteraf

De **preconditie** is wat waar moet zijn voordat een algoritme begint. De **postconditie** is wat het algoritme daarna belooft, als de preconditie klopte.

Dit is binair zoeken:

```python
def binair_zoeken(lijst, doel):
    laag = 0
    hoog = len(lijst) - 1
    while laag <= hoog:
        midden = (laag + hoog) // 2
        if lijst[midden] == doel:
            return midden
        elif lijst[midden] < doel:
            laag = midden + 1
        else:
            hoog = midden - 1
    return -1
```

**a.** Is elke zin een preconditie of een postconditie? Zet een kruis.

| zin | preconditie | postconditie |
| --- | --- | --- |
| `binair_zoeken`: de lijst is gesorteerd | | |
| `binair_zoeken`: de uitkomst is de plek van het doel, of −1 als het doel er niet in staat | | |
| `grootste_getal(lijst)`: de lijst heeft minstens één getal | | |
| `grootste_getal(lijst)`: de uitkomst staat in de lijst en geen getal in de lijst is groter | | |

**b.** Een goede versie van `grootste_getal` begint met `grootste = lijst[0]`. Wat gebeurt er bij `grootste_getal([])`?

**c.** Welke preconditie wordt dan geschonden? Wie maakt de fout: de functie, of wie hem aanroept?

**d.** Je roept `binair_zoeken(lijst, doel)` aan met `lijst = [4, 9, 13, 21, 27, 35, 42]` en `doel = 27`. Schrijf twee `assert`-regels: één die vóór de aanroep de preconditie controleert, en één die erna de postconditie controleert. De regels moeten voor elk doel werken, dus zet de uitkomst 4 er niet in. `sorted(lijst)` geeft een gesorteerde kopie.

**e.** (vwo) Neem nu `lijst = [35, 9, 21, 42, 4, 27, 13]`, die niet gesorteerd is. Zoek elk van de zeven getallen op met `binair_zoeken`. Bij welke getallen geeft het toch het goede antwoord?

**f.** (vwo) Wat zegt een geslaagde test op een lijst die de preconditie schendt?

Bij binair zoeken blijft altijd waar: *als het doel in de lijst staat, staat het op een index van `laag` tot en met `hoog`*.

**g.** (vwo) Een klasgenoot schrijft `laag = midden` in plaats van `laag = midden + 1`. Zoek met die versie 99 in `[2, 5, 8, 12, 16, 23, 38, 45, 46, 56, 72, 81, 90, 95, 99]`. Wat gaat er mis?

**h.** (vwo) Bij de goede versie wordt het aantal indexen van `laag` tot en met `hoog` elke ronde kleiner. Leg uit waarom. Waarom geldt dat niet bij de versie van g?

**i.** (vwo) Een algoritme is correct als twee dingen waar zijn. Welke twee? Welke van de twee is niet waar bij de versie van g?
