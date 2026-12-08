# Werkblad R2.4: Proeven doen met een simulatie

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Het model

Het epidemiemodel van R2.1: een groep van 100 mensen, elke persoon is **V** (vatbaar), **B** (besmet) of **H** (hersteld of gevaccineerd, dus immuun). Eén persoon begint besmet. Een besmette persoon ontmoet elke dag `contacten` willekeurige mensen. Is zo iemand vatbaar, dan wordt hij besmet met kans `kans`. Elke besmette persoon herstelt per dag met kans `herstel`. Een **gevaccineerde** begint als H.

Het bestand `epidemie.py` heeft de functies `dag` en `een_run` uit R2.1 (met `gevaccineerd` erbij) en de functie `proef`:

```python
gemiddelde, kleinste, grootste, op_gang = proef(gevaccineerd, herhalingen=100,
    contacten=4, kans=0.15, herstel=0.2, seed=None)
```

- `gemiddelde`: het gemiddelde aantal mensen dat in een run ziek is geweest (de eerste zieke meegeteld)
- `kleinste`, `grootste`: de kleinste en de grootste uitkomst van alle runs
- `op_gang`: in hoeveel runs de epidemie **op gang** kwam: 10 of meer mensen ziek geweest (zoals in R2.1)
- `seed=1`: dan krijgt iedereen precies dezelfde getallen, handig om te controleren. Laat je `seed` weg, dan krijg je elke keer andere getallen. Een seed gebruik je om je programma te controleren, niet om te meten: dan heb je maar één rij toevalsgetallen.

Wat je niet hoeft te weten: hoe `proef` precies werkt.

## Opdracht 1: samen, een proef beoordelen

Een proef met 100 runs per kans. Niemand gevaccineerd, 4 contacten per dag, herstel 0,2.

| kans | 0,05 | 0,10 | 0,15 | 0,20 | 0,30 |
| --- | --- | --- | --- | --- | --- |
| gemiddeld ziek geweest | 6,8 | 47,1 | 69,7 | 83,3 | 95,8 |
| kleinste uitkomst | 1 | 1 | 1 | 1 | 1 |
| grootste uitkomst | 52 | 93 | 100 | 100 | 100 |
| op gang (van 100 runs) | 20 | 62 | 74 | 85 | 96 |

**a.** Is dit een eerlijke proef? Wat is veranderd en wat is gelijk gebleven?

**b.** Schrijf een conclusie met de drie delen: in dit model, met getallen, met voorwaarden. Ik doe de eerste helft voor, jullie maken hem af.

**c.** Twee leerlingen schrijven een conclusie bij deze tabel. Wat is er goed en wat niet?

- Sam: "Een besmettelijke ziekte is gevaarlijk: bij kans 0,30 worden altijd bijna alle mensen ziek."
- Noor: "In dit model komt de epidemie bij kans 0,30 in 96 van de 100 runs op gang, en bij 0,05 in 20 (100 runs, niemand gevaccineerd, 4 contacten, herstel 0,2)."

**d.** Bij kans 0,30 is de kleinste uitkomst nog steeds 1. Hoe kan dat?

## Opdracht 2: een proef met de contacten (computer)

(schrijven) Open `epidemie.py`. Typ onder de regel `# ---- Hier begint jouw proef ----` dit:

```python
for contacten in [1, 2, 3, 4, 5]:
    gemiddelde, kleinste, grootste, op_gang = proef(0, 100, contacten=contacten, seed=1)
    print(contacten, round(gemiddelde, 1), kleinste, grootste, op_gang)
```

Draai het programma en vul de tabel in.

| contacten per dag | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| gemiddeld ziek geweest | | | | | |
| kleinste uitkomst | | | | | |
| grootste uitkomst | | | | | |
| op gang (van 100 runs) | | | | | |

**a.** (uitleggen) Wat is veranderd en wat is gelijk gebleven? Is het een eerlijke proef?

**b.** (uitleggen) Schrijf een conclusie met de drie delen.

**c.** (traceren) Bij 4 contacten staat jouw `op_gang` bij 74. Je haalt `seed=1` weg en draait opnieuw. Verwacht je weer 74? Probeer het twee keer.

**d.** (uitleggen, vwo) In elke proef is de kleinste uitkomst 1, ook bij 5 contacten. Wat betekent dat, en hoe vaak verwacht je het? Tip: reken uit hoe groot de kans is dat de eerste zieke op een dag niemand besmet, met 4 contacten en kans 0,15.

## Opdracht 3: hoeveel runs? (huiswerk, computer)

```python
for seed in [1, 2, 3, 4, 5, 6]:
    print(seed, round(proef(40, 5, seed=seed)[0], 1))
```

Draai dit en verander daarna de `5` in `100` en in `500`. (Bij 500 runs duurt het even, maar minder dan een seconde.)

**a.** (traceren) Schrijf bij elke keer op: de laagste en de hoogste waarde van de zes gemiddelden.

| runs per proef | laagste | hoogste |
| --- | --- | --- |
| 5 | | |
| 100 | | |
| 500 | | |

**b.** (uitleggen) Welk aantal runs kies je voor een proef in de les? Leg uit waarom niet 5 en niet 500.

## Opdracht 4: een onderzoeksvraag (huiswerk, computer)

Vraag: vanaf hoeveel gevaccineerden is het zeldzaam dat de epidemie op gang komt, dat wil zeggen in hoogstens 1 op de 20 runs (5 procent)?

**a.** Schrijf je plan op: wat verander je, wat blijft gelijk, wat meet je, hoeveel runs? Gebruik 400 runs per instelling.

**b.** (schrijven) Probeer 70, 75 en 80 gevaccineerden. Wat vind je?

**c.** (schrijven) Probeer ook een waarde tussen de twee waarden waar het kantelt. Schrijf een conclusie met de drie delen.

## Opdracht 5: een regel zoeken (vwo, huiswerk, computer)

Het getal `contacten × kans ÷ herstel` heet hier het **basisgetal**: hoeveel mensen één besmette persoon gemiddeld besmet, als iedereen vatbaar is. Voor de standaardinstelling is dat 4 × 0,15 ÷ 0,2 = 3.

**a.** Een vuistregel uit de epidemiologie (het onderzoek naar de verspreiding van ziektes) zegt: een uitbraak groeit gemiddeld niet meer als het deel van de groep dat gevaccineerd is groter is dan 1 min 1 gedeeld door het basisgetal. Reken dit uit voor de standaardinstelling.

**b.** Vergelijk met jouw antwoord op opdracht 4. Past het? Leg het verschil uit.

**c.** Verander `contacten` naar 2. Wat is nu het basisgetal en wat zegt de regel? Zoek met 400 runs bij welk aantal gevaccineerden de epidemie in hoogstens 1 op de 20 runs op gang komt.

**d.** Het verschil met de regel gaat bij beide proeven dezelfde kant op. Noem een reden die met de aannames van het model of de afspraak "op gang" te maken heeft.
