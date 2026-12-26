# Antwoorden G3.1: Logica: precies opschrijven wat een programma doet

## Opdracht 1

| Zin | Formule |
| --- | --- |
| a. Knop én niet overbelast | k ∧ ¬o |
| b. Overbelast, dan niet rijden | o → ¬r |
| c. Rijdt alleen als de deur dicht is | r → d |

Veelgemaakte fouten: bij c is d → r fout (dat zegt dat de lift altijd rijdt als de deur dicht is). Bij a is ¬(k ∧ o) fout (de ontkenning gaat over de hele combinatie).

## Opdracht 2 (havo)

**a.**

| p | q | p ∧ ¬q | ¬p ∨ q | p → q |
| --- | --- | --- | --- | --- |
| W | W | O | W | W |
| W | O | W | O | O |
| O | W | O | W | W |
| O | O | O | W | W |

**b.** ¬p ∨ q en p → q zijn in alle rijen gelijk. (p ∧ ¬q is juist de ontkenning van p → q.)

**c.**

| o | r | o → ¬r |
| --- | --- | --- |
| W | W | O (kruisje) |
| W | O | W |
| O | W | W |
| O | O | W |

De eis is alleen onwaar als de lift overbelast is en toch rijdt.

**d.** `not o or not r`.

## Opdracht 3

**a.** r → d is onwaar als r waar is en d onwaar: de lift rijdt terwijl de deur niet dicht is.

**b en c.** `(False, False, True)`: deur niet dicht, niet overbelast, knop ingedrukt. De functie geeft `True and not False = True`, dus de lift rijdt met een open deur: r waar en d onwaar. Dat is een tegenvoorbeeld. Het is de enige van de acht combinaties.

**d.** `return deur_dicht and knop and not overbelast`. Bij `(False, False, True)` geeft dat `False`: de eis klopt. De andere combinaties blijven goed: de lift rijdt alleen als de deur dicht is. `return False` voldoet ook aan de eis, maar dan rijdt de lift nooit: niet goed.

**e en f.** Voorspelling: één tegenvoorbeeld (zie b en c). Eerste keer: `Tegenvoorbeeld: False False True`. Na de verbetering: geen uitvoer. **g.** Met drie ja-nee-invoeren zijn er maar 2³ = 8 gevallen. Dan kun je alle gevallen nalopen en niet alleen een paar tests doen; bij gewone getallen kan dat niet. (Het bestand `lift.py` bevat de eerste versie.)

## Opdracht 4 (vwo)

**a.**

| p | q | ¬(p ∧ q) | ¬p ∨ ¬q |
| --- | --- | --- | --- |
| W | W | O | O |
| W | O | W | W |
| O | W | W | W |
| O | O | W | W |

**b.** De twee kolommen zijn gelijk: ¬(p ∧ q) betekent hetzelfde als ¬p ∨ ¬q. **c.** In Python: `not a or not b`. (Dit is de wet van De Morgan.)

**d.**

| p | q | p → q | q → p |
| --- | --- | --- | --- |
| W | W | W | W |
| W | O | O | W |
| O | W | W | O |
| O | O | W | W |

**e.** De straat is nat zonder regen: een schoonmaakwagen of een sproeier heeft de straat nat gemaakt. De straat is nat (q waar), het regent niet (p onwaar): p → q klopt, q → p niet. Dat is rij 3.

## Opdracht 5 (vwo)

**a.**

| o | k | r | eis 1 | eis 2 | beide |
| --- | --- | --- | --- | --- | --- |
| W | W | W | O | W | O |
| W | W | O | W | O | O |
| W | O | W | O | W | O |
| W | O | O | W | W | W |
| O | W | W | W | W | W |
| O | W | O | W | O | O |
| O | O | W | W | W | W |
| O | O | O | W | W | W |

**b.** o waar en k waar: rij 1 en 2 hebben allebei "beide" onwaar. Een lift die overbelast is en waarbij een knop is ingedrukt kan niet aan beide eisen voldoen: eis 1 wil niet rijden, eis 2 wil rijden. De eisen spreken elkaar tegen.

**c en d.** Eis 2 wordt (k ∧ ¬o) → r: knop ingedrukt en niet overbelast, dan rijden. Controle: bij o waar is k ∧ ¬o onwaar, dus de eis is waar; bij o = W, k = W, r = O zijn nu eis 1 (W) en eis 2 (W) beide waar. Voor o onwaar verandert niets.

**e. (extra)** Bijvoorbeeld p → (p ∨ q). In alle vier de rijen is de formule W: is p waar, dan is p ∨ q ook waar. Ook p → p en p ∨ ¬p zijn goed. Aan zo'n eis heb je niets: elk programma voldoet eraan, dus hij vindt nooit een fout.

## Exit-ticket

1. a → d. Veelgemaakte antwoorden: d → a (de zin omgedraaid) en a ∧ d (het gelezen als "en").
2. Alleen als p waar is en q onwaar. Veelgemaakte antwoorden: onwaar als p onwaar is, onwaar als q onwaar is, en onwaar als p en q allebei onwaar zijn.
3. Een bedrag groter dan het saldo en kleiner dan 100, bijvoorbeeld saldo 50 en bedrag 80: de functie geeft toch `True`. Veelgemaakte antwoorden: een bedrag dat binnen het saldo past, zoals saldo 50 en bedrag 20 (dan is de eis niet gebroken), en een bedrag van 100 of meer, zoals 150 (dan geeft de functie `False`).
