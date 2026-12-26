# Werkblad R1.3: Een model laten lopen: stap voor stap in de tijd

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat de computer een val in kleine stappen uitrekenen en controleert het antwoord.

> **Zo rekent de computer een vallende bal.** De bal begint met snelheid 0 en plaats 0. Doe in elke stap van `dt` seconden **eerst** de plaats en **dan** de snelheid:
>
> 1. plaats wordt plaats + snelheid × `dt` (met de snelheid van het begin van de stap)
> 2. snelheid wordt snelheid + `g` × `dt` (`g` is 9,8 op aarde en 1,6 op de maan)

## Opdracht 1: hoe ver valt de bal in 1 seconde?

**a.** Op aarde is `g` = 9,8. Vul de tabel in.

| tijdstap | stap | plaats na de stap | snelheid na de stap |
| --- | --- | --- | --- |
| 1 seconde | 1 | | |
| 0,5 seconde | 1 | | |
| 0,5 seconde | 2 | | |

**b.** In het echt valt de bal in 1 seconde 4,9 meter. Welke tijdstap komt daar het dichtst bij?

Tijdstap: ........ seconde

**c.** Op de maan is `g` = 1,6. Reken 4 stappen van 0,25 seconde. Stap 1 staat er al.

| stap | plaats na de stap | snelheid na de stap |
| --- | --- | --- |
| 1 | 0 | 0,4 |
| 2 | | |
| 3 | | |
| 4 | | |

**d.** Op de maan valt de bal in het echt 0,8 meter in 1 seconde. Hoe groot is de fout na 4 stappen?

Fout: ........ meter

## Opdracht 2: hoe lang duurt het om 20 meter te vallen?

Dit programma stopt zodra de bal 20 meter of meer gevallen is. Het print het aantal stappen maal `dt`.

```python
g = 9.8
dt = 0.5
plaats = 0
snelheid = 0
stappen = 0
while plaats < 20:
    plaats = plaats + snelheid * dt
    snelheid = snelheid + g * dt
    stappen = stappen + 1
print(stappen * dt)
```

**a.** Neem `dt = 1`. Vul de tabel in tot de plaats 20 of meer is. Je hebt niet alle regels nodig.

| stap | plaats | snelheid |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |

**b.** Schrijf op wat het programma print bij `dt = 1`: ........

**c.** Neem `dt = 0.5`. Vul de tabel in tot de plaats 20 of meer is.

| stap | plaats | snelheid |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |
| 6 | | |
| 7 | | |

**d.** Schrijf op wat het programma print bij `dt = 0.5`: ........

**e.** In het echt duurt de val 2,02 seconde. Welke tijdstap komt daar het dichtst bij?

Tijdstap: ........

## Opdracht 3: hoe groot is de fout?

Na 1 seconde vallen ligt de computer er steeds een stukje naast. Dat stukje heet de fout.

**a.** Vul de tabel in.

| stappen | 10 | 20 | 40 | 100 | 1000 |
| --- | --- | --- | --- | --- | --- |
| **fout in meter** | 0,49 | | | 0,049 | |

**b.** Reken bij 10, 20 en 100 stappen uit: stappen × fout. Wat valt je op? Hoeveel stappen heb je dus nodig voor een fout van 0,001 meter?

Dit valt op: ............................ Aantal stappen: ................

**c.** Een computer doet een miljoen stappen per seconde. Hoe lang rekent hij over de stappen van vraag b?

Tijd: ................ seconde

## Opdracht 4: waar komt de fout vandaan? (4a en 4b: vwo)

Neem `n` stappen in 1 seconde, dus `dt = 1/n`. Na `k` stappen is de snelheid `9,8 · k/n`.

**a.** In stap 1 valt de bal 0 meter. In stap 2 valt hij `9,8 · (1/n) · (1/n)`. Hoeveel valt hij in stap 3? En in stap `k + 1`?

Stap 3: ........................ Stap `k + 1`: ........................

**b.** Tel alle stappen op en gebruik `0 + 1 + 2 + ... + (n − 1) = n(n − 1)/2`. Laat zien dat de bal na 1 seconde `4,9 · (n − 1)/n` meter gevallen is. Hoe groot is de fout dan?

..................................................................

Fout: ........................

**c.** Draai de twee regels in de lus om: eerst de snelheid, dan de plaats. Met 10 stappen valt de bal dan 5,39 meter. Bereken het gemiddelde van 4,41 en 5,39.

Gemiddelde: ........

**d.** Met 2 stappen valt de bal 2,45 meter, en omgedraaid 7,35 meter. Bereken het gemiddelde. Wat valt je op?

Gemiddelde: ........ Dit valt op: ........................................

## Opdracht 5: de val in Python

```python
g = 9.8
stappen = 10
dt = 1 / stappen
plaats = 0
snelheid = 0
for stap in range(stappen):
    plaats = plaats + snelheid * dt
    snelheid = snelheid + g * dt
print(round(plaats, 4))
```

**a.** Voorspel wat het programma print. Typ de code daarna over en controleer.

**b.** Draai het programma voor 1, 2, 10, 100 en 1000 stappen. Vul de tabel in.

| stappen | gevallen na 1 s | fout (4,9 min dat getal) |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 10 | | |
| 100 | | |
| 1000 | | |

**c.** Probeer `stappen = 10000000` (tien miljoen). Schrijf op wat je merkt.

..................................................................

**d.** Leg uit waarom nog meer stappen geen zin heeft.

..................................................................

## Opdracht 6: 20 meter vallen op de maan (extra)

**a.** Verander in het programma van opdracht 2 `g` in `1.6`. Draai het voor drie tijdstappen.

| `dt` | 1 | 0.1 | 0.01 |
| --- | --- | --- | --- |
| **het programma print** | | | |

**b.** Schat hoe lang de val van 20 meter op de maan in het echt duurt: ........ seconde

**c.** Bestaat er een `dt` waarbij het programma precies die tijd print? Leg uit.

..................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Met welke snelheid begint de stap?
- **Opdracht 1, hint 2.** Bij 0,5 seconde en stap 1 reken je eerst 0 + 0 × 0,5. Reken daarna de snelheid uit.
- **Opdracht 2, hint 1.** Kijk na elke regel van je tabel: is de plaats al 20 of meer?
- **Opdracht 2, hint 2.** Bij `dt = 1` en stap 1 reken je 0 + 0 × 1 voor de plaats. Doe daarna de snelheid.
- **Opdracht 3, hint 1.** Vergelijk 10 stappen met 100 stappen. Wat gebeurt er met de fout?
- **Opdracht 3, hint 2.** Hoe vaak gaat 10 in 20? Kijk wat dat met de fout doet.
- **Opdracht 4, hint 1.** Met welke snelheid begint stap 3?
- **Opdracht 4, hint 2.** Schrijf bij b de eerste vier stappen onder elkaar. Wat staat in elke regel?
- **Opdracht 5, hint 1.** Verander alleen de regel met `stappen =`.
- **Opdracht 6, hint 1.** Voor 1 seconde valt de bal op de maan 0,8 meter. Na 2 seconden is het vier keer zoveel.
- **Opdracht 6, hint 2.** Kijk bij je drie uitkomsten aan welke kant van je schatting ze liggen.
