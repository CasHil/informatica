# Werkblad R2.4: Experimenteren met een simulatie

Naam: ............................................  Klas: ..............

Je werkt met het epidemiemodel uit les R2.1 (een ziekte die zich door een groep verspreidt): 100 mensen, elke persoon is **V** (vatbaar), **B** (besmet) of **H** (hersteld of gevaccineerd, dus immuun). Eén persoon begint besmet. Een besmette persoon ontmoet elke dag `contacten` willekeurige mensen; een vatbare wordt dan besmet met kans `kans`. Elke besmette persoon herstelt per dag met kans `herstel`. Een gevaccineerde begint als H.

Het bestand `epidemie.py` krijg je van je docent. Het heeft een functie `proef`, die het model vaak draait (`herhalingen` is het aantal runs):

```python
gemiddelde, kleinste, grootste, op_gang = proef(gevaccineerd, herhalingen=100,
    contacten=4, kans=0.15, herstel=0.2, seed=None)
```

- `gemiddelde`: hoeveel mensen gemiddeld ziek zijn geweest in een run (de eerste zieke telt mee)
- `kleinste`, `grootste`: de kleinste en de grootste uitkomst van alle runs
- `op_gang`: in hoeveel runs de epidemie op gang kwam, dus 10 of meer mensen ziek geweest
- `seed=1`: dan krijgt iedereen precies dezelfde getallen. Zonder `seed` krijg je elke keer andere getallen. Een seed gebruik je om je programma te controleren, niet om te meten.

> **Een conclusie heeft drie delen.** Je zegt dat het **in dit model** zo is, je noemt **getallen**, en je noemt de **voorwaarden**: hoeveel runs, en welke instellingen gelijk bleven.

## Opdracht 1: een proef beoordelen

Een proef met 100 runs per kans. Niemand gevaccineerd, 4 contacten per dag, herstel 0,2.

| kans | 0,05 | 0,10 | 0,15 | 0,20 | 0,30 |
| --- | --- | --- | --- | --- | --- |
| **gemiddeld ziek geweest** | 6,8 | 47,1 | 69,7 | 83,3 | 95,8 |
| **kleinste uitkomst** | 1 | 1 | 1 | 1 | 1 |
| **grootste uitkomst** | 52 | 93 | 100 | 100 | 100 |
| **op gang (van 100 runs)** | 20 | 62 | 74 | 85 | 96 |

**a.** Wat is veranderd en wat is gelijk gebleven? Is dit dus een eerlijke proef?

**b.** Schrijf een conclusie met de drie delen.

**c.** Sam en Noor schrijven elk een conclusie bij deze tabel. Wat is goed en wat niet?

- Sam: "Een besmettelijke ziekte is gevaarlijk: bij kans 0,30 worden altijd bijna alle mensen ziek."
- Noor: "In dit model komt de epidemie bij kans 0,30 in 96 van de 100 runs op gang, en bij 0,05 in 20 (100 runs, niemand gevaccineerd, 4 contacten, herstel 0,2)."

**d.** Bij kans 0,30 is de kleinste uitkomst nog steeds 1. Hoe kan dat?

## Opdracht 2: een proef met de contacten

Open `epidemie.py`. Typ onder de regel `# ---- Hier begint jouw proef ----` dit:

```python
for contacten in [1, 2, 3, 4, 5]:
    gemiddelde, kleinste, grootste, op_gang = proef(0, 100, contacten=contacten, seed=1)
    print(contacten, round(gemiddelde, 1), kleinste, grootste, op_gang)
```

**a.** Draai het programma en vul de tabel in.

| contacten per dag | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| **gemiddeld ziek geweest** | | | | | |
| **kleinste uitkomst** | | | | | |
| **grootste uitkomst** | | | | | |
| **op gang (van 100 runs)** | | | | | |

**b.** Wat is veranderd en wat is gelijk gebleven? Is dit een eerlijke proef?

**c.** Schrijf een conclusie met de drie delen.

**d.** Bij 4 contacten kwam de epidemie in 74 runs op gang. Haal `seed=1` weg en draai het programma twee keer. Krijg je weer 74? Leg uit.

## Opdracht 3: waarom de kleinste uitkomst 1 is (vwo)

In elke proef is de kleinste uitkomst 1, ook bij 5 contacten.

**a.** Wat is er gebeurd in een run met uitkomst 1?

**b.** Reken uit hoe groot de kans is dat de eerste zieke op één dag niemand besmet, met 4 contacten en kans 0,15.

**c.** Waarom komt de epidemie nooit in alle 100 runs op gang?

## Opdracht 4: hoeveel runs zijn genoeg?

```python
for seed in [1, 2, 3, 4, 5, 6]:
    print(seed, round(proef(40, 5, seed=seed)[0], 1))
```

Dit draait zes keer dezelfde proef van 5 runs, met 40 gevaccineerden, elke keer met een andere seed. De `[0]` pakt het eerste getal van het antwoord: het gemiddelde.

**a.** Draai het. Verander daarna de `5` in `100` en daarna in `500`. Schrijf telkens de laagste en de hoogste van de zes uitkomsten op.

| runs per proef | laagste | hoogste |
| --- | --- | --- |
| 5 | | |
| 100 | | |
| 500 | | |

**b.** Hoeveel runs kies je voor een proef in de les? Leg uit waarom niet 5 en niet 500.

## Opdracht 5: een onderzoeksvraag

Vanaf hoeveel gevaccineerden komt de epidemie in hoogstens 1 op de 20 runs (5 procent) op gang?

**a.** Schrijf je plan op: wat verander je, wat blijft gelijk, wat meet je, en hoeveel runs? Gebruik 400 runs per instelling.

**b.** Probeer 70, 75 en 80 gevaccineerden. Vul de tabel in.

| gevaccineerd | 70 | 75 | 80 | |
| --- | --- | --- | --- | --- |
| **op gang (van 400 runs)** | | | | |

**c.** De 5 procent wordt bereikt tussen twee van die drie waarden. Probeer een waarde daartussen en zet die in de laatste kolom.

**d.** Schrijf een conclusie met de drie delen.

## Opdracht 6: een regel zoeken (vwo)

Het getal `contacten × kans ÷ herstel` heet het **basisgetal**: hoeveel mensen één besmette persoon gemiddeld besmet, als iedereen vatbaar is. Voor de gewone instellingen is dat 4 × 0,15 ÷ 0,2 = 3.

Een vuistregel uit de epidemiologie (het onderzoek naar de verspreiding van ziektes) zegt: een uitbraak groeit gemiddeld niet meer als het deel van de groep dat gevaccineerd is groter is dan 1 − 1 ÷ basisgetal.

**a.** Reken uit welk deel van de groep volgens de regel gevaccineerd moet zijn.

**b.** Vergelijk met je antwoord bij opdracht 5. Past het? Leg het verschil uit.

**c.** Verander `contacten` in 2. Wat is nu het basisgetal, en wat zegt de regel?

**d.** Zoek met 400 runs bij welk aantal gevaccineerden de epidemie nu in hoogstens 1 op de 20 runs op gang komt.

**e.** Het verschil met de regel gaat bij beide proeven dezelfde kant op. Noem een reden die te maken heeft met de aannames van het model of met de afspraak "op gang".
