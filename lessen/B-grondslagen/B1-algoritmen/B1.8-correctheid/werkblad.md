# Werkblad B1.8: Correctheid, klopt het altijd?

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een **tegenvoorbeeld** is één invoer waarbij een programma een verkeerde uitvoer geeft. Eén tegenvoorbeeld bewijst dat het fout is. Geslaagde tests bewijzen niet dat het goed is.

De zes soorten **randlijsten**: leeg, één getal, al gesorteerd, omgekeerd, dubbele getallen, allemaal gelijk.

De **preconditie** is wat waar moet zijn voordat een algoritme begint (de voorwaarde vooraf). De **postconditie** is wat het algoritme daarna belooft, als de preconditie klopte (de garantie achteraf). Je controleert een postconditie met een test.

De **zin** bij selection sort (een invariant): *na ronde k staan de k kleinste getallen vooraan, op volgorde*.

## Opdracht 1: samen een testtabel maken

De eis voor `is_gesorteerd(lijst)`: de functie geeft `True` als geen getal kleiner is dan het getal ervoor, anders `False`. Kies zelf een lijst bij elke soort en vul de kolom "verwacht" in met behulp van de eis, voordat je de code leest. Rij 1 doen we samen.

| | soort | invoer | verwacht | vangt versie |
| --- | --- | --- | --- | --- |
| 1 | gewoon, al op volgorde | | | |
| 2 | gewoon, door elkaar | | | |
| 3 | leeg | | | |
| 4 | één getal | | | |
| 5 | met dubbele getallen, op volgorde | | | |
| 6 | alleen het laatste paar staat verkeerd | | | |

Op het bord zie je drie foute versies, A, C en D. Schrijf in de laatste kolom bij elke rij welke versie die rij vangt (of laat de kolom leeg).

**a.** (uitleggen) Welke rij vangt versie A? Wat doet A fout?

**b.** (uitleggen) Welke rij vangt versie C? Wat doet C fout?

**c.** (uitleggen) Welke rij vangt versie D? Wat doet D fout?

**d.** Versie B slaagt voor alle zes rijen. Weet je nu zeker dat B altijd klopt? Leg uit.

## Opdracht 2: tegenvoorbeelden zoeken

Bij elke functie hoort een eis. Zoek een lijst waarbij de functie een verkeerde uitkomst geeft. Schrijf op wat je verwacht en wat de functie geeft. Lukt het niet? Schrijf "geen gevonden".

**a.** (traceren, havo) Eis: geef het kleinste getal van een lijst met minstens één getal.

```python
def kleinste_getal(lijst):
    kleinste = 100
    for getal in lijst:
        if getal < kleinste:
            kleinste = getal
    return kleinste
```

**b.** (traceren) Eis: geef de plek (index) van het kleinste getal van een lijst met minstens één getal. Bij gelijke kleinste getallen de eerste plek.

```python
def plek_kleinste(lijst):
    plek = 0
    for i in range(1, len(lijst) - 1):
        if lijst[i] < lijst[plek]:
            plek = i
    return plek
```

**c.** (traceren) Eis: tel hoeveel getallen in de lijst groter zijn dan `grens`.

```python
def aantal_groter(lijst, grens):
    aantal = 0
    for getal in lijst:
        if getal > grens:
            aantal = aantal + 1
    return aantal
```

Probeer minstens vier van de zes randlijsten. Heb je geen tegenvoorbeeld gevonden, weet je dan zeker dat de functie klopt? Wat kun je nog doen?

## Opdracht 3: de zin bij selection sort

**a.** (traceren) Voer selection sort uit op `8 5 2 6 9 3`. Schrijf na elke ronde de hele rij op en ook de getallen die vooraan vaststaan. Controleer of dat de k kleinste getallen zijn, op volgorde.

| na ronde | de hele rij | vooraan (k getallen) | de k kleinste, op volgorde? |
| --- | --- | --- | --- |
| 0 | 8 5 2 6 9 3 | (niets) | ja |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

**b.** (uitleggen) Waarom blijft de zin waar? Vul in (havo) of schrijf in je eigen woorden (vwo, drie zinnen).

1. Vóór ronde 1 staan er ........ getallen vooraan. Dat klopt, want ........
2. Stel dat de zin klopt na ronde k. In ronde k + 1 zoek je de ........ van de rest. Alles vooraan is ........ dan alles in de rest. Dus dit getal komt direct ........ de getallen die al vooraan staan.
3. Na de laatste ronde staan er ........ getallen vooraan. Het laatste getal is dan het ........ . En het stopt, want er zijn maar ........ rondes.

## Opdracht 4: een foute versie

Iemand schrijft selection sort, maar zoekt de kleinste in de **hele** lijst in plaats van in de rest:

```python
def sorteer_fout(lijst):
    for plek in range(len(lijst) - 1):
        k = plek_van_kleinste(lijst, 0)
        hulp = lijst[plek]
        lijst[plek] = lijst[k]
        lijst[k] = hulp
```

Hier is `plek_van_kleinste(lijst, start)` de functie uit B1.4: de plek van de kleinste vanaf `start`.

**a.** (traceren) Voer `sorteer_fout` uit op `5 3 4 1 2`. Schrijf de rij na elke ronde op. In welke ronde klopt de zin voor het eerst niet meer? Welke twee getallen staan er dan vooraan, en welke hadden er moeten staan?

**b.** (traceren, huiswerk) Voer `sorteer_fout` uit op `1 2 3` (al op volgorde) en op `2 1`. Welke slaagt, welke faalt? Welke van de zes randlijsten vangt de fout dus, en waarom is `2 1` te kort?

## Opdracht 5: een ander algoritme, een andere zin (vwo)

Insertion sort (B1.5): in ronde k haal je het getal op plek k en schuif je het naar links tot het op de goede plek ligt in het deel vóór dat getal.

**a.** (traceren) Voer insertion sort uit op `7 2 9 4 1` en schrijf de rij na elke ronde op (ronde 1 gebruikt het getal op plek 1, ronde 4 het getal op plek 4).

**b.** (uitleggen) Klopt de zin "na ronde k staan de k kleinste vooraan" bij insertion sort? Geef een tegenvoorbeeld uit je tabel. Formuleer daarna een zin die wel na elke ronde waar blijft.

**c.** (uitleggen, huiswerk) Leg uit waarom jouw zin waar blijft na elke ronde en wat hij zegt na de laatste ronde.

**d.** (extra) Het wisselgeld-algoritme uit B1.1 kiest steeds de grootste munt die past. Met munten van 4, 3 en 1 cent: geef het kleinste bedrag onder de 10 cent waarvoor het niet het kleinste aantal munten geeft. In het bestand `munten.py` staat een functie `minimaal` die het echte kleinste aantal berekent (je hoeft niet te snappen hoe). Test met die functie of het algoritme voor alle bedragen tot en met 1000 cent klopt, met de euromunten 200, 100, 50, 20, 10, 5, 2 en 1. Is dat een bewijs?

## Opdracht 6: klopt het én stopt het? (vwo, huiswerk)

Uit B1.3 weet je dat bij binair zoeken altijd waar blijft: *als het doel in de lijst zit, staat het van `laag` tot en met `hoog`*.

**a.** (traceren) Een klasgenoot schreef `laag = midden` in plaats van `laag = midden + 1`. Blijft de zin dan waar? Stopt het programma altijd? Gebruik je spoortabel van B1.3 opdracht 4b.

**b.** (uitleggen) Bij de goede versie wordt het aantal plekken tussen `laag` en `hoog` (hoog − laag + 1) bij elke ronde kleiner. Leg uit waarom. Waarom geldt dat niet voor de foute versie?

**c.** Een algoritme klopt als twee dingen waar zijn. Welke twee? Welke van de twee gold niet voor de foute versie?

## Opdracht 7: Python (huiswerk)

Dit is het programma van de zwarte doos:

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

**a.** (schrijven) Schrijf drie `assert`-regels (D2.3) die bij dit programma falen: één met de lijst `[3, 1, 3]` uit de les, één met een eigen lijst met dubbele getallen, en één met een lijst waarin alle getallen gelijk zijn.

**b.** (schrijven) Repareer de functie. Hint: tel bij elk getal ook de gelijke getallen die eerder in de lijst staan. Daarvoor heb je de plekken nodig: gebruik `for i in range(len(lijst))` en `for j in range(len(lijst))`, en tel ook mee als `lijst[j] == lijst[i]` en `j < i`.

**c.** (uitleggen) Test je reparatie met veel lijsten. `sorted(lijst)` geeft een gesorteerde kopie; hier gebruik je het alleen als controle.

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

Het programma maakt 10 000 korte lijsten (0 tot en met 6 getallen, elk van 1 tot en met 5) en vergelijkt jouw uitkomst met die van `sorted`.

Is dit een bewijs dat je reparatie klopt? Waarom wel of niet?

## Opdracht 8: voorwaarde vooraf, garantie achteraf (huiswerk)

Dit is binair zoeken uit B1.3:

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

**a.** (uitleggen) Is elke zin een preconditie of een postconditie? Zet een kruis.

| zin | preconditie | postconditie |
| --- | --- | --- |
| `binair_zoeken`: de lijst is gesorteerd | | |
| `binair_zoeken`: de uitkomst is de plek van het doel, of −1 als het doel er niet in staat | | |
| `grootste_getal(lijst)`: de lijst heeft minstens één getal | | |
| `grootste_getal(lijst)`: de uitkomst staat in de lijst en geen getal in de lijst is groter | | |

**b.** (traceren) Dit is een goede versie van `grootste_getal`, met `grootste = lijst[0]` als startwaarde. Wat gebeurt er bij `grootste_getal([])`? Welke preconditie wordt dan geschonden, en wie heeft de fout gemaakt: de functie of degene die hem aanroept?

**c.** (schrijven) Je roept `binair_zoeken(lijst, doel)` aan met `lijst = [4, 9, 13, 21, 27, 35, 42]` en `doel = 27`. Schrijf twee `assert`-regels (D2.3): één die de preconditie controleert vóór de aanroep, en één die de postconditie controleert na de aanroep. Zet het getal 4 er niet in: de regels moeten voor elk doel werken. Tip: `sorted(lijst)` geeft een gesorteerde kopie.

**d.** (uitleggen, vwo) Neem nu `lijst = [35, 9, 21, 42, 4, 27, 13]`, die niet gesorteerd is. Zoek elk van de zeven getallen op met `binair_zoeken`. Bij welke getallen geeft het programma toch het goede antwoord? Wat zegt dat over een test op een lijst die de preconditie schendt?
