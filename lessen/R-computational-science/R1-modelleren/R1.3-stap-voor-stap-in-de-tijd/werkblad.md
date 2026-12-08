# Werkblad R1.3: Stap voor stap in de tijd

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

De regels van een vallende bal (zonder luchtweerstand). De bal begint met snelheid 0 en afstand 0. In elke stap van `dt` seconden doe je **eerst** de plaats en **dan** de snelheid:

1. plaats wordt plaats plus snelheid maal `dt` (met de snelheid van het begin van de stap)
2. snelheid wordt snelheid plus `g` maal `dt` (`g` is 9,8 op aarde en 1,6 op de maan)

## Opdracht 1: aarde en maan

**a.** Aarde, `g = 9,8`. Vul de tabel in voor 1 seconde. De echte afstand is 4,9 meter.

| tijdstap | stap | plaats na de stap | snelheid na de stap |
| --- | --- | --- | --- |
| 1 seconde | 1 | | |
| 0,5 seconde | 1 | | |
| 0,5 seconde | 2 | | |

Welke tijdstap komt het dichtst bij 4,9 meter? ..........

**b.** Maan, `g = 1,6`, 4 stappen van 0,25 seconde (samen 1 seconde). Stap 1 doen we samen.

| stap | plaats na de stap | snelheid na de stap |
| --- | --- | --- |
| 1 | 0 | 0,4 |
| 2 | | |
| 3 | | |
| 4 | | |

De echte afstand op de maan is 0,8 meter. Hoeveel is de fout na 4 stappen? ..........

## Opdracht 2: hoe lang duurt het om 20 meter te vallen?

Met een `while`-lus stop je zodra de bal 20 meter of meer gevallen is. Je telt de stappen en vermenigvuldigt met `dt`.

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

**a.** (traceren) Reken met de hand voor `dt = 1`. Vul de tabel in en stop als plaats 20 of meer is.

| stap | plaats | snelheid |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |

Het programma print: ..........

**b.** (traceren) Reken met de hand voor `dt = 0.5`. Hoeveel stappen? Wat print het programma? (Een tabel van 5 regels is genoeg.)

**c.** (uitleggen) De echte valtijd is 2,02 seconde. Welke van de twee tijdstappen geeft het beste antwoord? Verwacht je dat `dt = 0.1` nog beter is?

## Opdracht 3: de fout voorspellen

Bij 10 stappen is de plaats na 1 seconde 4,41 meter (fout 0,49). Bij 100 stappen is dat 4,851 (fout 0,049).

**a.** Wat verwacht je voor de fout bij 20 stappen? En bij 40 stappen? (Denk: elke keer twee keer zoveel stappen.)

**b.** Wat verwacht je voor de fout bij 1000 stappen?

**c.** Een computer doet een miljoen stappen per seconde. Hoeveel stappen heb je nodig voor een fout kleiner dan 0,001 meter? Hoe lang rekent de computer daar ongeveer over?

## Opdracht 4: waarom 4,9 gedeeld door het aantal stappen (vwo; 4a en 4c in de les, 4b thuis)

Neem `n` stappen in 1 seconde, dus `dt = 1/n`. Na `k` stappen is de snelheid `9,8 · k/n`.

**a.** In stap 1 valt de bal 0 meter. In stap 2 valt hij `9,8 · (1/n) · (1/n)`. Schrijf op hoeveel hij in stap 3 en in stap `k + 1` valt.

**b.** Tel alle stappen op. Gebruik `0 + 1 + 2 + ... + (n − 1) = n(n − 1)/2`. Laat zien dat de plaats na 1 seconde gelijk is aan `4,9 · (n − 1)/n`. Wat is dan de fout?

**c.** Draai nu de twee regels in de lus om (eerst de snelheid, dan de plaats). Met 10 stappen komt er 5,39 uit. Bereken het gemiddelde van 4,41 en 5,39. Wat valt je op? Probeer hetzelfde met 2 stappen (2,45 en 7,35).

## Opdracht 5: Python (huiswerk, computer, ongeveer 15 minuten)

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

**a.** (traceren) Voorspel de uitvoer voor `stappen = 10`. Typ de code over en controleer.

**b.** (traceren) Draai het programma voor 1, 2, 10, 100 en 1000 stappen. Vul de tabel in.

| stappen | gevallen na 1 s | fout (4,9 min dat getal) |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 10 | | |
| 100 | | |
| 1000 | | |

**c.** (uitleggen) Probeer `stappen = 10000000` (tien miljoen). Wat merk je? Waarom hoef je niet verder te gaan?

## Opdracht 6: extra

Hoe lang duurt het om 20 meter te vallen op de maan (`g = 1.6`)? (schrijven) Pas het programma van opdracht 2 aan en draai het voor `dt = 1`, `dt = 0.1` en `dt = 0.01`. Welke waarde verwacht je voor de echte valtijd?
