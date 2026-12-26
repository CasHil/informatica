# Antwoorden K3.3: Lussen en geheugen in machinetaal

Alle uitkomsten zijn uitgerekend met `machine.py`, dat je bij deze les downloadt. Het productprogramma met `SPRING0`: 113, 1008, 314, 413, 112, 215, 412, 500, 0, met cel 12 tot en met 15 gelijk aan 0, 2, 1, 4.

## Opdracht 1

**a.** (T1) Elke ronde is acht instructies (cel 0 tot en met 7); cel 1 verandert niets.

| na ronde | aantal (cel 13) | uitkomst (cel 12) |
| --- | --- | --- |
| 0 (begin) | 2 | 0 |
| 1 | 1 | 4 |
| 2 | 0 | 8 |
| 3 | -1 | 12 |
| 4 | -2 | 16 |

**b.** (T1) Na ronde 2: de uitkomst 8 is goed (4 keer 2) en het aantal is 0. Dat is het moment om te stoppen.

**c.** (I) Cel 1 moet kijken of het aantal 0 is, en alleen dan naar STOP (cel 8) springen. Anders gewoon verder. Dat is `SPRING0 8` (1008), vlak na `LAAD 13`, zodat A het aantal bevat.

Veelgemaakte fout: "cel 1 moet naar STOP springen". Dan stopt de machine meteen. De sprong moet voorwaardelijk zijn.

## Opdracht 2

**a.** (T2)

| cel | woorden | getal | deel |
| --- | --- | --- | --- |
| 0 | `LAAD 13` | 113 | test |
| 1 | `SPRING0 8` | 1008 | test |
| 2 | `TEL 12` | 212 | werk |
| 3 | `BEWAAR 12` | 412 | werk |
| 4 | `LAAD 13` | 113 | aftellen |
| 5 | `AFTREK 14` | 314 | aftellen |
| 6 | `BEWAAR 13` | 413 | aftellen |
| 7 | `SPRING 0` | 500 | terug |
| 8 | `STOP` | 0 | |

Veelgemaakte fouten: `LAAD 12` (112) in cel 2, waardoor n kwijt is en de som 0 blijft, en 108 voor `SPRING0 8` (de opcode is 10, niet 1).

**b.** (T1) 6 (3 + 2 + 1), na 27 instructies: drie rondes van 8, plus `LAAD 13`, `SPRING0 8` en `STOP`.

**c.** (I) `SPRING0` verandert A niet. Na cel 0 en 1 bevat A dus nog steeds n, en `TEL 12` telt de som daarbij op. Een `LAAD` zou n overschrijven.

## Opdracht 3

**a.** (T1)

| na ronde | aantal | uitkomst |
| --- | --- | --- |
| 0 (begin) | 3 | 0 |
| 1 | 2 | 7 |
| 2 | 1 | 14 |
| 3 | 0 | 21 |

**b.** (T2) 27 instructies: drie rondes van 8 (24), en daarna `LAAD 13`, `SPRING0 8` en `STOP` (3).

**c.** (T2) Uitkomst 0, na 3 instructies: `LAAD 13` (A is 0), `SPRING0 8` springt meteen, `STOP`. Dat klopt: 0 × 7 = 0.

## Opdracht 4

**a.** (T2)

| welke instructie is 411? | wat staat er in cel 13 na ronde 1? | uitkomst na 4 rondes | stopt de machine? |
| --- | --- | --- | --- |
| `BEWAAR 11` | 2 | 16 | nee |

Het nieuwe aantal (1) komt in cel 11 in plaats van cel 13. Cel 13 blijft 2, dus A is bij de test nooit 0. De uitkomst groeit: 4, 8, 12, 16.

**b.** (T2)

| welke instructie is 407? | wat staat er in cel 7 na ronde 1? | wat gebeurt er als de teller bij cel 7 komt? |
| --- | --- | --- |
| `BEWAAR 7` | 4 | de machine meldt "cel 7 bevat 4: dat is geen instructie" |

Cel 7 bevatte `SPRING 0` (500); de uitkomst 4 staat er nu overheen. Het programma heeft zichzelf overschreven. De machine voert 7 instructies uit en loopt vast bij de achtste.

## Opdracht 5

**a.** (T2)

| cel | woorden | getal |
| --- | --- | --- |
| 2 | `AFTREK 14` | 314 |
| 3 | `BEWAAR 13` | 413 |
| 4 | `LAAD 12` | 112 |
| 5 | `TEL 15` | 215 |
| 6 | `BEWAAR 12` | 412 |

**b.** (I) Het is precies hetzelfde programma als het productprogramma. Alleen de gegevens betekenen iets anders: cel 14 is de deler die je aftrekt, cel 15 is de 1 die je optelt.

**c.** (T2) 3 (12 gedeeld door 4), na 27 instructies.

**d.** (T2) 9, 5, 1, -3, -7. Cel 13 wordt nooit precies 0, dus `SPRING0` springt nooit en de machine stopt niet.

**e.** (I) Een sprong als A kleiner is dan nul, met een vrije opcode, bijvoorbeeld 11 (1108 springt dan naar cel 8). De machine stopt dan bij -3, maar de uitkomst is 4 in plaats van 3: er is één ronde te veel gedraaid, en dat moet het programma nog rechtzetten. Echte processors hebben zulke sprongen; deze machine heeft er maar één.

## Opdracht 6

**a.** (T1) Uitkomst 42, na 51 instructies (6 rondes van 8, plus 3).

**b.** (T2) `DEEL` is dezelfde tekst als `PRODUCT`; alleen de gegevens zijn anders. Cel 12 wordt 3, na 27 instructies.

**c.** (I) `machine.MachineFout: na 2000 stappen nog niet gestopt: zit er een lus in?` Het aantal wordt 9, 5, 1, -3, … en is nooit 0, dus de lus stopt nooit. Een test op nul werkt hier niet.

## Opdracht 7

**a.** (I) Het programma past zijn eigen `TEL`-instructie aan. `TEL 16` is het getal 216; 1 erbij geeft `TEL 17`. Een goed programma staat in cel 0 tot en met 11:

`LAAD 15`, `SPRING0 11`, `AFTREK 13`, `BEWAAR 15`, `LAAD 14`, `TEL 16`, `BEWAAR 14`, `LAAD 5`, `TEL #1`, `BEWAAR 5`, `SPRING 0`, `STOP`

Cel 14 wordt 24, na 47 instructies.

**b.** (I) Bij dit programma staat in cel 5 het getal 220 (`TEL 20`). Elke ronde kwam er 1 bij, ook na het laatste getal.

## Exit-ticket

1. (T1) Doel 1. Cel 9 (A is 0, 1009 is `SPRING0 9`, de sprong wordt genomen). Bij A gelijk aan 3 zou het cel 5 zijn. Veelgemaakte fouten: cel 5 (1009 gelezen als `LAAD 9`, of gedacht dat bij nul niet wordt gesprongen) en cel 10 (de opcode als celnummer).
2. (R) Doel 2. De SPRING terug (500) herhaalt de lus. SPRING0 stopt de lus als A nul is (de test). Veelgemaakte fouten: "SPRING0 herhaalt" (de leerling ziet de test als werk) en "SPRING0 springt altijd".
3. (T2) Doel 3. Cel 3 is een instructie van het programma. BEWAAR zet er een getal in, dus de machine voert die cel straks als instructie uit en dat gaat mis (of het programma doet iets anders). Gebruik alleen cellen voor gegevens of vrije cellen. Veelgemaakte fouten: "BEWAAR 3 is veilig, want het is een gewone cel" en alleen zeggen dat het fout gaat, zonder te zeggen dat cel 3 een instructie is.
4. Eigen antwoord, zonder label.
