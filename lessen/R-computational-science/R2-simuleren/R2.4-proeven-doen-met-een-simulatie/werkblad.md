# Werkblad R2.4: Experimenteren met een simulatie

Naam: ............................................  Klas: ..............

**Dit leer je.** Je doet proeven met een model van een ziekte en schrijft op wat je mag concluderen.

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

**a.** Schrijf op wat verandert en wat gelijk blijft.

Verandert: ..........................................

Gelijk: ..........................................

Is dit een eerlijke proef? ja / nee

**b.** Schrijf een conclusie met de drie delen.

..........................................

**c.** Sam en Noor schrijven elk een conclusie bij deze tabel. Schrijf bij allebei op wat goed is en wat niet.

- Sam: "Een besmettelijke ziekte is gevaarlijk: bij kans 0,30 worden altijd bijna alle mensen ziek."
- Noor: "In dit model komt de epidemie bij kans 0,30 in 96 van de 100 runs op gang, en bij 0,05 in 20 (100 runs, niemand gevaccineerd, 4 contacten, herstel 0,2)."

Sam: ..........................................

Noor: ..........................................

**d.** Bij kans 0,30 is de kleinste uitkomst nog steeds 1. Leg uit hoe dat kan.

..........................................

## Opdracht 2: een proef met de contacten

Open de nieuwe `epidemie.py` van deze les, niet die van R2.1. Typ onder de regel `# ---- Hier begint jouw proef ----` dit:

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

**b.** Schrijf op wat verandert en wat gelijk blijft. Is dit een eerlijke proef?

..........................................

**c.** Schrijf een conclusie met de drie delen.

..........................................

**d.** Bij 4 contacten kwam de epidemie in 74 runs op gang. Haal `seed=1` weg en draai het programma twee keer. Krijg je weer 74? Leg uit.

..........................................

## Opdracht 3: waarom de kleinste uitkomst 1 is (vwo)

In elke proef is de kleinste uitkomst 1, ook bij 5 contacten.

**a.** Beschrijf wat er gebeurt in een run met uitkomst 1.

..........................................

**b.** Reken uit hoe groot de kans is dat de eerste zieke op één dag niemand besmet, met 4 contacten en kans 0,15. Kans: ..................

**c.** Leg uit waarom de epidemie niet in alle 100 runs op gang komt.

..........................................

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

..........................................

## Opdracht 5: een onderzoeksvraag

Vanaf hoeveel gevaccineerden komt de epidemie in hoogstens 1 op de 20 runs (5 procent) op gang?

**a.** Schrijf je plan op. Gebruik 400 runs per instelling.

Ik verander: ..........................................

Gelijk blijft: ..........................................

Ik meet: ..........................................

**b.** Probeer 70, 75 en 80 gevaccineerden. Vul de tabel in.

| gevaccineerd | 70 | 75 | 80 | |
| --- | --- | --- | --- | --- |
| **op gang (van 400 runs)** | | | | |

**c.** De 5 procent wordt bereikt tussen twee van die drie waarden. Probeer een waarde daartussen en zet die in de laatste kolom.

**d.** Schrijf een conclusie met de drie delen.

..........................................

## Opdracht 6: een regel zoeken (vwo)

Het getal `contacten × kans ÷ herstel` heet het **basisgetal**: hoeveel mensen één besmette persoon gemiddeld besmet, als iedereen vatbaar is. Voor de gewone instellingen is dat 4 × 0,15 ÷ 0,2 = 3.

Een vuistregel uit de epidemiologie (het onderzoek naar de verspreiding van ziektes) zegt: een uitbraak groeit gemiddeld niet meer als het deel van de groep dat gevaccineerd is groter is dan 1 − 1 ÷ basisgetal.

**a.** Reken uit welk deel van de groep volgens de regel gevaccineerd moet zijn. ..................

**b.** Vergelijk met je antwoord bij opdracht 5. Past het? Leg het verschil uit.

..........................................

**c.** Verander `contacten` in 2. Wat is nu het basisgetal, en wat zegt de regel?

..........................................

**d.** Zoek met 400 runs bij welk aantal gevaccineerden de epidemie nu in hoogstens 1 op de 20 runs op gang komt. ..................

**e.** Het verschil met de regel gaat bij beide proeven dezelfde kant op. Noem een reden die te maken heeft met de aannames van het model of met de afspraak "op gang".

..........................................

## Opdracht 7: wanneer is één run genoeg? (extra)

Bestaat er een instelling waarbij één run al genoeg is? Bedenk er een. Controleer je idee met `proef` en 100 runs. Leg uit waarom het klopt.

..........................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Vergelijk de kolommen. Welk getal is in elke kolom anders, en wat staat erboven de tabel?
- **Opdracht 1, hint 2.** Bij b: leg het kader naast je zin. Staan alle drie de delen erin?
- **Opdracht 1, hint 3.** Bij d: wat moet er in één run gebeuren als alleen de eerste zieke ziek wordt?
- **Opdracht 2, hint 1.** Krijg je een foutmelding? Kijk of de regel onder `for` is ingesprongen.
- **Opdracht 2, hint 2.** Bij c: neem de kolom met 1 contact en de kolom met 5 contacten.
- **Opdracht 2, hint 3.** Bij d: lees bovenaan het blad wat `seed` doet.
- **Opdracht 3, hint 1.** Bij b: hoe groot is de kans dat één ontmoeting niet besmet? Hoeveel ontmoetingen zijn er?
- **Opdracht 3, hint 2.** Bij c: denk aan de eerste dag, met de eerste zieke alleen.
- **Opdracht 4, hint 1.** Kijk hoe ver de laagste en de hoogste uit elkaar liggen in elke rij.
- **Opdracht 5, hint 1.** Bij b: reken eerst uit hoeveel runs 1 op de 20 van 400 is.
- **Opdracht 5, hint 2.** Typ `print(proef(70, 400, seed=1)[3])`. De `[3]` pakt het vierde getal: hoe vaak op gang.
- **Opdracht 6, hint 1.** Reken eerst `1 ÷ basisgetal` uit, en trek dat daarna van 1 af.
- **Opdracht 6, hint 2.** Bij e: lees de regel nog eens, woord voor woord. Vergelijk dat met wat jij bij d hebt gemeten.
- **Opdracht 7, hint 1.** Wanneer doet toeval er niet meer toe? Kijk naar de getallen die je in `proef` kunt invullen.
