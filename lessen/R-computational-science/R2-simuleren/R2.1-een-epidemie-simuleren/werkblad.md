# Werkblad R2.1: Een epidemie simuleren

Naam: ............................................  Klas: ..............

Het model uit de les: elke persoon is **V** (vatbaar, gezond), **B** (besmet) of **H** (hersteld). Een besmette persoon ontmoet per dag een aantal willekeurige mensen. Is zo iemand gezond, dan wordt hij besmet met kans `KANS`. Elke besmette persoon herstelt per dag met kans `HERSTEL`. `KANS`, `HERSTEL` en `CONTACTEN` zijn instellingen van het model. Hersteld blijft hersteld. Alle mensen veranderen tegelijk: je leest uit de toestand van gisteren en schrijft in een kopie.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: één dag met de hand (alle routes, 4 minuten, op papier)

Zes mensen, nummer 0 tot en met 5. Elke besmette persoon ontmoet maar **één** persoon per dag. `KANS = 0.4` en `HERSTEL = 0.25`.

| nummer | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **gisteren** | V | B | V | V | B | H |
| **nieuw** (invullen) | | | | | | |

Eerst doet de computer persoon 1, dan persoon 4. Persoon 1 ontmoet persoon 3. Persoon 4 ontmoet persoon 5. De computer heeft deze worpen klaarliggen, in deze volgorde, en gebruikt er alleen een als de code erom vraagt:

`0.35   0.80   0.10   0.60`

**a.** (traceren) Vul de rij "nieuw" in. Een worp telt als kleiner dan de kans, dan gebeurt het.

**b.** (uitleggen) Schrijf bij elke worp waarvoor hij wordt gebruikt. Eén worp blijft over: welke, en waarom?

**c.** (uitleggen) Persoon 3 is vandaag besmet geraakt. Besmet hij vandaag al iemand? Welke regel in de code zorgt daarvoor?

## Opdracht 2: het model draaien (alle routes, 5 minuten, computer)

Open het bestand `epidemie.py` in je programmeertool (bijvoorbeeld Thonny) en draai het. Voor tien seeds (1 tot en met 10) laat het programma zien: de hoogste piek van het aantal besmette mensen, en hoeveel mensen ziek zijn geweest.

**a.** Voorspel eerst: bij hoeveel van de 10 runs komt de epidemie niet op gang? Zeg dat het geval is als minder dan 10 mensen ziek zijn geweest. Mijn voorspelling: ........

**b.** Vul in.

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

**c.** Wat valt je op aan de runs die wel op gang kwamen? Lijken ze op elkaar? Hoe ziet het eruit bij de runs die niet op gang kwamen?

## Opdracht 3: minder contacten (havo, 10 minuten, computer)

Verander `CONTACTEN = 4` in `CONTACTEN = 2`. Voorspel eerst of de epidemie vaker of minder vaak op gang komt, en of de piek hoger of lager wordt.

**a.** Draai opnieuw met seed 1 tot en met 10. Vul de tabel in.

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

**b.** Bij hoeveel runs kwam de epidemie niet op gang? Was je voorspelling goed?

**c.** Bij runs die wel op gang komen: is de piek hoger of lager dan bij 4 contacten? Het aantal mensen dat ziek is geweest?

**d.** Je ziet het niet in dit bestand, maar bij 1 contact per dag komt het bijna nooit op gang. Waarom is het dan toch mogelijk dat een epidemie met 1 contact soms wel doorgaat?

## Opdracht 4: een getal dat voorspelt (vwo, 12 minuten, papier en computer)

Een besmette persoon is gemiddeld `1 / HERSTEL` dagen besmet (kans 0,2 per dag op herstel: gemiddeld 5 dagen). Elke dag besmet hij gemiddeld `CONTACTEN × KANS` gezonde mensen. Samen: het gemiddelde aantal nieuwe besmettingen per besmette persoon, in een groep waar bijna iedereen nog gezond is:

R₀ = CONTACTEN × KANS × (1 / HERSTEL)

**a.** Bereken R₀ voor het model uit de les (4 contacten), voor 2 contacten, voor 1 contact en voor 8 contacten.

**b.** Draai `epidemie.py` met `CONTACTEN = 1` en `CONTACTEN = 8`. Bij hoeveel van de 10 runs komt de epidemie niet op gang? Hoort dit bij je R₀ uit a?

**c.** Bij 1 contact kwam in één run (seed 7) de epidemie toch op gang, terwijl R₀ kleiner is dan 1. Hoe kan dat? Bij 8 contacten kwam ook één run niet op gang. Hoe kan dat?

**d.** Eén run is niet genoeg om een getal als R₀ te meten. Wat moet je doen om uit simulaties een betrouwbaar getal te halen?

## Opdracht 5: extra (15 minuten, computer)

Zet `HERSTEL` op `0.1`: mensen blijven gemiddeld langer besmet. Voorspel eerst wat er met de piek gebeurt. Draai met seed 1 tot en met 10. Wat gebeurt er met de piek en met het aantal mensen dat ziek is geweest? Klopt dat met wat je verwachtte?
