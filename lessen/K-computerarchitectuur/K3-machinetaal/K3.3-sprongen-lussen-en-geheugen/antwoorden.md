# Antwoorden K3.3: Sprongen, lussen en het geheugen

Alle uitkomsten zijn uitgerekend met `machine.py` uit deze map (en de getallen vergeleken met de Vue-motor in `components/motor.ts`). Productprogramma in getallen: 113, 1008, 314, 413, 112, 215, 412, 500, 0, met cel 12 tot en met 15 gelijk aan 0, 2, 1, 4.

## Opdracht 1

**a.** (T1) Met `TEL #0` (700) in cel 1 doet de machine in elke ronde acht instructies (cel 0 tot en met 7); cel 1 verandert niets.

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

(T2) De tabel invullen:

| cel | woorden | getal | deel |
| --- | --- | --- | --- |
| 0 | LAAD 13 | 113 | test |
| 1 | SPRING0 8 | 1008 | test |
| 2 | TEL 12 | 212 | werk |
| 3 | BEWAAR 12 | 412 | werk |
| 4 | LAAD 13 | 113 | aftellen |
| 5 | AFTREK 14 | 314 | aftellen |
| 6 | BEWAAR 13 | 413 | aftellen |
| 7 | SPRING 0 | 500 | terug |
| 8 | STOP | 0 | |

**a.** (T1) 6 (3 + 2 + 1). De machine voert 27 instructies uit (3 rondes van 8, plus LAAD, SPRING0 en STOP).

**b.** (I) SPRING0 verandert A niet. Na cel 0 en 1 is A dus nog steeds n. TEL 12 telt de som erbij, zodat A n plus de som is. Een LAAD in cel 2 zou n overschrijven.

Veelgemaakte fouten: LAAD 12 (112) in cel 2: dan raakt n kwijt en is de som na ronde één alleen nog 0. Of 1008 lezen als LAAD 8: de opcode is 10, niet 1.

## Opdracht 3

**a.** (T1)

| na ronde | aantal | uitkomst |
| --- | --- | --- |
| 0 (begin) | 3 | 0 |
| 1 | 2 | 7 |
| 2 | 1 | 14 |
| 3 | 0 | 21 |

**b.** (T2) 27 instructies: drie rondes van 8 (24), en daarna LAAD 13, SPRING0 8 en STOP (3).

**c.** (T2) De machine doet LAAD 13 (A is 0), SPRING0 8 springt direct, STOP. De uitkomst is 0 (0 keer 7), in 3 instructies. Dat klopt: 0 keer iets is 0.

## Opdracht 4

**a.** (T2) 411 is `BEWAAR 11`: het nieuwe aantal komt in cel 11 (een vrije cel) in plaats van cel 13. Het aantal in cel 13 blijft 2, dus A is bij de test steeds 2 en de machine stopt nooit. De uitkomst groeit 4, 8, 12, 16 (na ronde 4). Cel 11 krijgt steeds de waarde 1.

**b.** (T2) 407 is `BEWAAR 7`. Na de eerste ronde bevat cel 7 het getal 4 (de uitkomst) in plaats van 500 (`SPRING 0`). De teller komt in cel 7, de machine haalt 4 op als instructie en meldt: `cel 7 bevat 4: dat is geen instructie` (in `machine.py`; de Vue-machine op de slide zegt hetzelfde). Het programma heeft zichzelf overschreven. De machine voert 7 instructies uit en faalt bij de achtste.

## Opdracht 5

**a.** (T2)

| cel | woorden | getal |
| --- | --- | --- |
| 2 | AFTREK 14 | 314 |
| 3 | BEWAAR 13 | 413 |
| 4 | LAAD 12 | 112 |
| 5 | TEL 15 | 215 |
| 6 | BEWAAR 12 | 412 |

Opvallend: het is precies hetzelfde programma als bij vermenigvuldigen. Alleen de betekenis van de gegevens is anders: cel 14 is nu de deler die je aftrekt, cel 15 is de 1 die je erbij telt.

**b.** (T2) Cel 12 is 3 (12 gedeeld door 4). De machine voert 27 instructies uit: drie rondes van 8 en de laatste test met STOP.

**c.** (T2) Cel 13 wordt achtereenvolgens 9, 5, 1, -3, -7. Het wordt nooit precies 0, dus SPRING0 springt nooit en de machine stopt nooit. (`machine.py` meldt na 2000 stappen: "na 2000 stappen nog niet gestopt: zit er een lus in?")

**d.** (I) Een sprong die springt als A kleiner is dan nul. Hij is een nieuwe instructie en krijgt een vrij getal, bijvoorbeeld opcode 11 (dus 1108 voor "spring naar cel 8"). Dan stopt de machine bij -3, maar de uitkomst is dan 4 en niet 3: er is één ronde te veel gedraaid, en dat moet het programma nog corrigeren. Echte processors hebben zulke voorwaardelijke sprongen; deze machine heeft er maar één.

## Opdracht 6

**a.** (T1) Uitkomst 42, in 51 instructies (6 rondes van 8, plus 3): `draai(PRODUCT, {12: 0, 13: 6, 14: 1, 15: 7})` en dan `machine.cellen[12]` en `machine.stappen`.

**b.** (T2) Het programma is gelijk aan `PRODUCT`; de gegevens zijn anders. `DEEL` bijvoorbeeld als kopie van `PRODUCT` met `{12: 0, 13: 12, 14: 4, 15: 1}`: cel 12 wordt 3 na 27 stappen.

**c.** (I) Met 13 in cel 13: `machine.MachineFout: na 2000 stappen nog niet gestopt: zit er een lus in?` Het aantal wordt 9, 5, 1, -3, ... en is nooit 0, dus de lus eindigt nooit. De test op nul is te streng voor deze som.

## Exit-ticket

1. (T1) Doel 1. Cel 9 (A is 0, 1009 is `SPRING0 9`, de sprong wordt genomen). Bij A gelijk aan 3 zou het cel 5 zijn. Veelgemaakte fouten: cel 4 (1009 gelezen als `LAAD 9`, of gedacht dat bij nul niet wordt gesprongen) en cel 10 (de opcode als celnummer).
2. (R) Doel 2. De SPRING terug (500) herhaalt de lus. SPRING0 stopt de lus als A nul is (de test). Veelgemaakte fouten: "SPRING0 herhaalt" (de leerling ziet de test als werk) en "SPRING0 springt altijd".
3. (T2) Doel 3. Cel 3 is een instructie van het programma. BEWAAR zet er een getal in, dus de machine voert die cel straks als instructie uit en dat gaat mis (of het programma doet iets anders). Gebruik alleen cellen voor gegevens of vrije cellen. Veelgemaakte fouten: "BEWAAR 3 is veilig, want het is een gewone cel" en alleen zeggen dat het fout gaat, zonder te zeggen dat cel 3 een instructie is.
4. Wat snap je nog niet? Eigen antwoord, geen label.
