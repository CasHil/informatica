# Werkblad R2.1: Een epidemie simuleren

Naam: ............................................  Klas: ..............

**Dit leer je.** Je speelt een ziekte na en onderzoekt met de computer hoe die zich verspreidt.

> **Het model.** Elke persoon is **V** (vatbaar, gezond), **B** (besmet) of **H** (hersteld). Een besmette persoon ontmoet per dag `CONTACTEN` willekeurige mensen. Is zo iemand gezond, dan wordt hij besmet met kans `KANS`. Elke besmette persoon herstelt per dag met kans `HERSTEL`, en hersteld blijft hersteld. Bij elke kans gooit de computer een getal tussen 0 en 1: is die worp kleiner dan de kans, dan gebeurt het.

Dit is de code voor één dag:

```python
def dag(toestand):
    nieuw = toestand.copy()
    for i in range(AANTAL):
        if toestand[i] == "B":
            for ontmoeting in range(CONTACTEN):
                ander = random.randrange(AANTAL)
                if toestand[ander] == "V" and random.random() < KANS:
                    nieuw[ander] = "B"
            if random.random() < HERSTEL:
                nieuw[i] = "H"
    return nieuw
```

`random.randrange(AANTAL)` geeft een willekeurig nummer van 0 tot en met `AANTAL` − 1: de persoon die iemand ontmoet.

## Opdracht 1: één dag met de hand

Zes mensen, nummer 0 tot en met 5. Elke besmette persoon ontmoet maar **één** persoon per dag. `KANS = 0.4` en `HERSTEL = 0.25`.

| nummer | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **gisteren** | V | B | V | V | B | H |
| **nieuw** | | | | | | |

Eerst is persoon 1 aan de beurt, dan persoon 4. Persoon 1 ontmoet persoon 3. Persoon 4 ontmoet persoon 5. Dit zijn de worpen, in deze volgorde. De computer gebruikt er alleen een als de code erom vraagt.

`0.35   0.80   0.10   0.60`

**a.** Vul de rij "nieuw" in.

**b.** Schrijf bij elke worp waarvoor de computer hem gebruikt.

| worp | 0.35 | 0.80 | 0.10 | 0.60 |
| --- | --- | --- | --- | --- |
| **gebruikt voor** | | | | |

**c.** Is er een worp die de computer niet gebruikt? Leg uit.

..................................................................

**d.** Kan iemand die vandaag besmet raakt, vandaag al een ander besmetten? Welke regel in de code bepaalt dat?

..................................................................

## Opdracht 2: tien runs

Open `epidemie.py` (dat bestand krijg je van je docent; bijvoorbeeld in Thonny) en draai het. Het programma draait het model tien keer, met seed 1 tot en met 10. Eén keer het model draaien heet een **run**. Per seed print het drie getallen: de seed, de piek (het hoogste aantal besmette mensen op één dag) en hoeveel mensen ziek zijn geweest.

De epidemie komt **niet op gang** als minder dan 10 mensen ziek zijn geweest.

**a.** Voorspel eerst: bij hoeveel van de 10 runs komt de epidemie niet op gang? ........

**b.** Draai het programma en vul de tabel in.

| seed | piek | ziek geweest | niet op gang? |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |
| 8 | | | |
| 9 | | | |
| 10 | | | |

Aantal runs dat niet op gang kwam: ........

**c.** Vergelijk de runs die wel op gang kwamen met de runs die niet op gang kwamen. Wat valt je op?

..................................................................

## Opdracht 3: minder contacten (havo)

Je verandert `CONTACTEN = 4` in `CONTACTEN = 2`.

**a.** Voorspel: komt de epidemie vaker of minder vaak op gang? En wordt de piek hoger of lager?

Op gang: vaker / minder vaak. Piek: hoger / lager.

**b.** Verander de regel, draai het programma en vul de tabel in.

| seed | piek | ziek geweest | niet op gang? |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |
| 8 | | | |
| 9 | | | |
| 10 | | | |

**c.** Bij hoeveel runs kwam de epidemie niet op gang? Klopte je voorspelling?

Aantal runs: ........ Voorspelling klopte: ja / nee

**d.** Kijk naar de runs die wel op gang kwamen. Wat gebeurt er met de piek en met het aantal mensen dat ziek is geweest, vergeleken met 4 contacten?

..................................................................

**e.** Bij 1 contact per dag komt de epidemie bijna nooit op gang. Leg uit hoe het toch een keer kan gebeuren.

..................................................................

## Opdracht 4: een getal dat voorspelt (vwo)

> **R₀.** Een besmette persoon is gemiddeld `1 / HERSTEL` dagen besmet: bij `HERSTEL = 0.2` is dat 5 dagen. Elke dag besmet hij gemiddeld `CONTACTEN × KANS` mensen, zolang bijna iedereen nog gezond is. Samen geeft dat het gemiddelde aantal mensen dat één besmette persoon besmet: R₀ = CONTACTEN × KANS × (1 / HERSTEL). Is R₀ kleiner dan 1, dan besmet een zieke gemiddeld minder dan één ander.

**a.** Bereken R₀.

| CONTACTEN | 1 | 2 | 4 | 8 |
| --- | --- | --- | --- | --- |
| **R₀** | | | | |

**b.** Draai `epidemie.py` met `CONTACTEN = 1` en met `CONTACTEN = 8`. Vul in.

| CONTACTEN | runs niet op gang (van de 10) |
| --- | --- |
| 1 | |
| 8 | |

**c.** Past dat bij je R₀ uit a? Leg uit.

..................................................................

**d.** Bij 1 contact kwam de epidemie in één run toch op gang, terwijl R₀ kleiner is dan 1. Hoe kan dat? En hoe kan het dat bij 8 contacten één run niet op gang kwam?

..................................................................

**e.** Eén run is niet genoeg om een getal als R₀ te meten. Wat doe je om uit simulaties een betrouwbaar getal te halen?

..................................................................

## Opdracht 5: langer besmet (extra)

Je verandert `HERSTEL = 0.2` in `HERSTEL = 0.1`: mensen blijven dan gemiddeld langer besmet. `CONTACTEN` staat weer op 4.

**a.** Voorspel: wat gebeurt er met de piek?

De piek wordt: hoger / lager / gelijk.

**b.** Draai het programma. Wat gebeurt er met de piek en met het aantal mensen dat ziek is geweest? Klopte je voorspelling?

..................................................................

**c.** Houd `HERSTEL` op 0.1. Zoek een `KANS` waarbij de piek weer ongeveer zo hoog is als bij opdracht 2. Leg uit wat je daaraan ziet.

..................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Uit welke rij leest de code: gisteren of nieuw?
- **Opdracht 1, hint 2.** Persoon 1 ontmoet 3. Kijk eerst of 3 gisteren gezond was.
- **Opdracht 2, hint 1.** Elke regel uitvoer heeft drie getallen. Welk getal zegt of de run op gang kwam?
- **Opdracht 3, hint 1.** Verander alleen de regel met `CONTACTEN =`.
- **Opdracht 3, hint 2.** Vergelijk met opdracht 2: hoeveel mensen kan een zieke nu per dag besmetten?
- **Opdracht 4, hint 1.** Bereken eerst hoeveel dagen iemand gemiddeld besmet is.
- **Opdracht 4, hint 2.** Bij c: vergelijk R₀ met 1.
- **Opdracht 5, hint 1.** Hoeveel dagen is iemand nu gemiddeld besmet?
- **Opdracht 5, hint 2.** Bij c: verander alleen `KANS` een klein stukje. Kijk welke kant de piek op gaat.
