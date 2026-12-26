# Werkblad B2.1: Array of gekoppelde lijst

Naam: ............................................  Klas: ..............

**Dit leer je.** Je bewaart namen op twee manieren en telt welke manier het minste werk kost.

> **Zo tel je stappen.** Een vakje of een knoop bekijken is 1 stap. Een element naar een ander vakje zetten (opschuiven of neerzetten) is 1 stap. Een nieuwe knoop maken, met zijn wijzer erin, is 1 stap. De kop of de wijzer van een andere knoop aanpassen is ook 1 stap. De rij heeft altijd nog een leeg vakje achteraan; van de keten ken je alleen de kop.

Bij opdracht 1 gebruik je deze twee manieren om dezelfde vijf namen te bewaren:

| index | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **rij** | Sam | Noor | Daan | Eva | Lars | (leeg) |

Keten: `kop → Sam → Noor → Daan → Eva → Lars → ×`

## Opdracht 1: tel de stappen

**a.** Je vraagt het element met index 3 op (Eva). Hoeveel stappen?

Rij: ........ Keten: ........

**b.** Yara moet voorin. Hoeveel stappen? Teken ook de keten erna.

Rij: ........ Keten: ........

Tekening: ............................................................

**c.** Mo moet achteraan, na Lars. Hoeveel stappen? Zet bij de keten een streepje voor elke knoop die je bekijkt.

Rij: ........ Keten: ........

**d.** Mo moet nu niet achteraan, maar na Eva komen, midden in de keten. Welke twee wijzers pas je aan, en in welke volgorde?

Eerst: ........................ Daarna: ........................

**e.** Hoeveel stappen kost Mo na Eva in de rij en in de keten?

Rij: ........ Keten: ........

## Opdracht 2: bij 1000 en bij 2000 namen

**a.** Vul in hoeveel stappen het kost. Bij de rij is er achteraan nog genoeg ruimte.

| taak | rij, n = 1000 | rij, n = 2000 | keten, n = 1000 | keten, n = 2000 |
| --- | --- | --- | --- | --- |
| het laatste element opvragen (index n − 1) | | | | |
| voorin invoegen | | | | |
| achteraan toevoegen | | | | |

**b.** Wat gebeurt er met het aantal stappen als n twee keer zo groot wordt? Schrijf *blijft gelijk* of *twee keer zoveel*.

| taak | rij | keten |
| --- | --- | --- |
| het laatste element opvragen | | |
| voorin invoegen | | |
| achteraan toevoegen | | |

## Opdracht 3: kies een rij of een keten

Kies bij elke situatie een rij of een keten. Schrijf onder elke situatie: *Ik kies ..., want dat kost ... stappen.*

**a.** Een muziekspeler bewaart 5000 nummers. De gebruiker springt vaak naar nummer 3000. Er komt zelden een nummer bij.

................................................................

**b.** Een logboek krijgt elke seconde een nieuwe regel, en die komt **voorin**. Het programma leest alleen de bovenste tien regels. Er zijn 100 000 regels.

................................................................

**c.** Acht spelers zitten in een kring en spelen om de beurt. Soms komt er iemand tussen twee spelers in. Reken voor de rij en de keten uit hoeveel stappen dat hoogstens kost. Is er een duidelijke winnaar? Schrijf op wat je kiest en waarom.

................................................................

(vwo) Stel dat het programma de knoop van de speler die aan de beurt is al weet. Hoeveel stappen kost het dan om iemand achter die speler te zetten?

................................................................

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

**a.** Volg `pak(geheugen, kop, 3)` in de tabel. Wat geeft de functie terug?

| na lus | plek | naam in dat vakje |
| --- | --- | --- |
| 0 (begin) | | |
| 1 | | |
| 2 | | |
| 3 | | |

**b.** Teken de keten met pijlen, hieronder. Zo zie je de volgorde van de namen.

................................................................

**c.** Met welke index geeft `pak(geheugen, kop, ...)` het woord `"Eva"`? Index: ........

**d.** `pak(geheugen, kop, 5)` geeft een foutmelding. Welke waarde heeft `plek` na de vijfde keer door de lus? Leg uit waarom het dan misgaat.

`plek` is ........ Het gaat mis, want ........................................

**e.** Mo moet voorin. Python doet dit: `geheugen.append({"naam": "Mo", "volgende": 0})` en daarna `kop = 5`. Welke dictionaries in de lijst zijn veranderd? Hoeveel stappen kost dit?

Veranderd: ........................ Stappen: ........

**f.** Mo moet niet voorin, maar na Daan. Pas de code van e aan en schrijf de twee regels op die dat doen.

```python


```

## Opdracht 5: zelf schrijven (vwo)

Je gebruikt `geheugen`, `kop` en `pak` uit opdracht 4. Schrijf je code op papier of in de computer.

**a.** Schrijf een functie `voorin(geheugen, kop, naam)` die een nieuwe knoop voorin zet en de **nieuwe kop** teruggeeft. Test hem zo:

```python
kop = voorin(geheugen, kop, "Mo")
print(pak(geheugen, kop, 0), pak(geheugen, kop, 1))
```

**b.** Schrijf een functie `lengte(geheugen, kop)` die telt hoeveel knopen de keten heeft. Je weet het aantal niet vooraf, dus gebruik een `while`. `plek is not None` betekent: er is nog een knoop.

**c.** Hoeveel stappen kost `lengte` bij n knopen?

**d.** (extra) Ken je klassen? Bouw dan `kop → Sam → Noor → Daan` met een klasse `Knoop` met twee attributen: `naam` en `volgende`. Schrijf `pak(kop, index)` zonder de lijst `geheugen`. Wat is hier de wijzer?

## Opdracht 6: waarom `append` toch ongeveer één stap is (vwo)

Een rij heeft een vast aantal vakjes. Is de rij vol, dan maakt de computer een nieuwe rij met **twee keer zoveel vakjes** en kopieert alle elementen daarheen (1 stap per element). Daarna past het nieuwe element erin (1 stap).

**a.** Begin met een lege rij met 1 vakje en voeg acht getallen toe. Vul de tabel in.

| toevoeging | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| elementen kopiëren | | | | | | | | |
| vakjes na afloop | | | | | | | | |

**b.** Hoeveel stappen zijn het in totaal voor 8 toevoegingen? En voor 16?

**c.** Deel bij b het totaal door het aantal toevoegingen. Wat valt op?

**d.** Waarom kun je dan zeggen dat `append` "gemiddeld ongeveer een vast aantal stappen" kost, ook al is één keer kopiëren duur?

## Opdracht 7: meet de tijd (extra)

Dit programma zet n getallen in een Python-lijst: achteraan met `append`, of voorin met `lijst.insert(0, x)` (dat zet `x` op index 0). `time.perf_counter()` geeft een tijd in seconden. In `25_000` zijn de streepjes alleen voor de leesbaarheid: het getal is 25000.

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

**a.** Voorspel: wat gebeurt er met de tijd van `append` als n twee keer zo groot wordt? En met die van `insert(0, ...)`?

**b.** Voer het programma uit. Hoeveel keer zo lang duurt n = 100 000 als n = 50 000? Klopt je voorspelling?

**c.** Waarom is `insert(0, ...)` veel langzamer dan `append`, terwijl het dezelfde Python-lijst is?

**d.** Dit kan zonder computer. Bedenk één extra wijzer waarmee achteraan toevoegen in een keten altijd snel gaat. Hoeveel stappen kost het dan? Gaat het *weghalen* van de laatste knoop nu ook snel? Leg uit.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Lees de telregels bovenaan. Wat moet je bij deze vraag bekijken, verplaatsen of aanpassen?
- **Opdracht 1, hint 2.** In de keten begin je altijd bij de kop. Zet een streepje voor elke stap, ook voor de eerste knoop.
- **Opdracht 2, hint 1.** Doe het eerst met vijf namen, zoals bij opdracht 1. Welk getal hangt van het aantal namen af?
- **Opdracht 2, hint 2.** Voorbeeld bij 10 namen: het laatste element opvragen kost in de keten 10 stappen.
- **Opdracht 3, hint 1.** Welke taak komt in deze situatie steeds terug?
- **Opdracht 3, hint 2.** Tel die taak voor allebei: eerst de rij, dan de keten. Bij de keten tel je ook het zoeken mee.
- **Opdracht 4, hint 1.** Begin bij `kop`. Kijk in `geheugen` in dat vakje: wat staat er bij `volgende`?
- **Opdracht 4, hint 2.** Vakje 0 is de eerste dictionary. Daar staat Yara, en haar `volgende` is 4. Ga dus naar vakje 4.
- **Opdracht 5, hint 1.** Wat moet de nieuwe knoop als `volgende` krijgen? En in welk vakje komt hij?
- **Opdracht 5, hint 2.** Bij b: begin met `teller = 0` en `plek = kop`. Zolang `plek` geen `None` is, ga je door.
- **Opdracht 6, hint 1.** Kijk per toevoeging eerst: is er nog een leeg vakje?
- **Opdracht 6, hint 2.** Bij toevoeging 2 is de rij van 1 vakje vol. Maak 2 vakjes en kopieer 1 element.
- **Opdracht 7, hint 1.** Wat moet er bij `insert(0, ...)` met de andere elementen gebeuren?
- **Opdracht 7, hint 2.** Bij d: je hebt de kop al. Welke knoop moet je ook meteen kunnen vinden?
