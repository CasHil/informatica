# Werkblad B2.1: Rij of keten

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Zo tellen we stappen in deze les:

- Een vakje of een knoop bekijken: **1 stap**.
- Een element naar een ander vakje zetten (opschuiven of neerzetten): **1 stap**.
- Een nieuwe knoop maken of een wijzer aanpassen: **1 stap**.

De rij heeft altijd nog een leeg vakje achteraan. De keten heeft alleen een kop.

Bij opdracht 1 gebruik je deze twee manieren om dezelfde vijf namen te bewaren:

| index | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **rij** | Sam | Noor | Daan | Eva | Lars | (leeg) |

Keten: `kop → Sam → Noor → Daan → Eva → Lars → ×`

## Opdracht 1: samen tellen

**a.** Je vraagt het element met index 3 op (Eva). Hoeveel stappen?

Rij: ........ Keten: ........

**b.** Yara moet voorin. Hoeveel stappen? Teken de keten erna.

Rij: ........ Keten: ........

**c.** Mo moet achteraan, na Lars. Hoeveel stappen?

Rij: ........ Keten: ........

Zet bij de keten een streepje voor elke knoop die je bekijkt: ........

**d.** (huiswerk) Mo moet na Eva komen, midden in de keten. Welke twee wijzers pas je aan, en in welke volgorde? Hoeveel stappen kost het in de rij en in de keten?

Rij: ........ Keten: ........

## Opdracht 2: bij 1000 en bij 2000 namen

**a.** Vul in hoeveel stappen het kost. Gebruik de telregels. Bij de rij is er nog genoeg ruimte achteraan.

| taak | rij, n = 1000 | rij, n = 2000 | keten, n = 1000 | keten, n = 2000 |
| --- | --- | --- | --- | --- |
| het laatste element opvragen (index n − 1) | | | | |
| voorin invoegen | | | | |
| achteraan toevoegen | | | | |

**b.** Kijk per rij van de tabel wat er gebeurt als n twee keer zo groot wordt. Schrijf erbij: *blijft gelijk* of *twee keer zoveel*.

| taak | rij | keten |
| --- | --- | --- |
| het laatste element opvragen | | |
| voorin invoegen | | |
| achteraan toevoegen | | |

## Opdracht 3: kiezen

Kies een rij of een keten. Schrijf er het aantal stappen bij dat je keuze verdedigt.

**a.** Een muziekspeler bewaart 5000 nummers. De gebruiker springt vaak naar nummer 3000. Er komt zelden een nummer bij.

**b.** Een logboek krijgt elke seconde een nieuwe regel, en die komt **voorin**. Het programma leest alleen de bovenste tien regels. Er zijn 100 000 regels.

**c.** Acht spelers zitten in een kring en spelen om de beurt. Steeds komt er iemand tussen twee spelers in. Niemand vraagt ooit: "Wie is de vijfde?"

## Opdracht 4: een keten in Python

Hier staat een keten in een lijst van dictionaries. De wijzer is het nummer van een vakje in `geheugen`. `None` betekent: er komt niets meer.

```python
geheugen = [
    {"naam": "Yara", "volgende": 4},
    {"naam": "Daan", "volgende": 2},
    {"naam": "Eva",  "volgende": None},
    {"naam": "Sam",  "volgende": 1},
    {"naam": "Noor", "volgende": 3},
]
kop = 0

def pak(geheugen, kop, index):
    plek = kop
    for stap in range(index):
        plek = geheugen[plek]["volgende"]
    return geheugen[plek]["naam"]
```

**a.** (traceren) Volg `pak(geheugen, kop, 3)` met een spoortabel. Wat geeft de functie terug?

| na lus | plek | naam in dat vakje |
| --- | --- | --- |
| 0 (begin) | | |
| 1 | | |
| 2 | | |
| 3 | | |

Teken ook de keten met pijlen: in welke volgorde staan de namen?

**b.** (traceren en uitleggen, huiswerk)

1. Met welke derde parameter geeft `pak(geheugen, kop, ...)` het woord `"Eva"`?
2. `pak(geheugen, kop, 5)` geeft een foutmelding. Volg de lus met de hand: welke waarde heeft `plek` na de vijfde keer? Leg uit waarom Python dan vastloopt. (Met een computer: draai het en schrijf de laatste regel van de foutmelding over.)
3. Mo moet voorin. Python doet dit: `geheugen.append({"naam": "Mo", "volgende": 0})` en daarna `kop = 5`. Welke dictionaries in de lijst zijn nu veranderd? Hoeveel stappen kost dit (telregels)?

## Opdracht 5: zelf schrijven (vwo)

Je gebruikt `geheugen`, `kop` en `pak` uit opdracht 4.

**a.** (schrijven) Schrijf een functie `voorin(geheugen, kop, naam)` die een nieuwe knoop voorin zet en de **nieuwe kop** teruggeeft. Test hem:

```python
kop = voorin(geheugen, kop, "Mo")
print(pak(geheugen, kop, 0), pak(geheugen, kop, 1))
```

**b.** (schrijven) Schrijf een functie `lengte(geheugen, kop)` die telt hoeveel knopen de keten heeft. Je weet het aantal niet vooraf, dus je gebruikt een `while`. Tip: `plek is not None` betekent "`plek` is niet `None`": er is nog een knoop. Hoeveel stappen (knopen bekijken) kost dat bij n knopen?

**c.** (schrijven, extra, alleen als je klassen uit D1.26 kent) Bouw `kop → Sam → Noor → Daan` met een klasse `Knoop` die twee attributen heeft: `naam` en `volgende`. Schrijf `pak(kop, index)` zonder lijst `geheugen`. Wat is hier de wijzer?

## Opdracht 6: waarom `append` toch ongeveer één stap is (vwo, huiswerk)

Een rij heeft een vast aantal vakjes. Wat als ze allemaal vol zijn? In deze opdracht lost de computer dat zo op: als de rij vol is, maakt hij een nieuwe rij met **twee keer zoveel vakjes** en kopieert alle elementen daarheen (1 stap per element). Daarna past het nieuwe element erin (1 stap).

**a.** Begin met een lege rij met 1 vakje. Voeg acht getallen toe. Maak een tabel: bij welke toevoeging moet er gekopieerd worden, en hoeveel elementen?

**b.** Hoeveel stappen zijn het in totaal voor 8 toevoegingen? En voor 16? Wat valt op als je het totaal deelt door het aantal toevoegingen?

**c.** Waarom kun je dan zeggen dat `append` "gemiddeld ongeveer een vast aantal stappen" kost, ook al is één keer kopiëren duur?

## Opdracht 7: tijd meten (extra, met computer)

Hier meet je twee manieren om n getallen in een Python-lijst te zetten: achteraan met `append`, of voorin met `lijst.insert(0, x)` (dat zet `x` op index 0). `time.perf_counter()` geeft een tijd in seconden; het verschil tussen twee metingen is hoe lang het stuk ertussen duurde (B1.7).

```python
import time

def tijd(n, voorin):
    lijst = []
    begin = time.perf_counter()
    for i in range(n):
        if voorin:
            lijst.insert(0, i)
        else:
            lijst.append(i)
    return time.perf_counter() - begin

for n in (25_000, 50_000, 100_000):
    print(n, round(tijd(n, False), 4), round(tijd(n, True), 4))
```

**a.** (traceren) Voorspel voor je het draait: wat gebeurt er met de tijd van `append` als n twee keer zo groot wordt? En met die van `insert(0, ...)`? Denk aan opdracht 2 en aan de verdubbelproef uit B1.7.

**b.** Draai het programma. Klopt je voorspelling? Reken de verhouding tussen n = 50 000 en n = 100 000 uit.

**c.** (uitleggen) Waarom is `insert(0, ...)` veel langzamer dan `append`, terwijl het dezelfde Python-lijst is?
