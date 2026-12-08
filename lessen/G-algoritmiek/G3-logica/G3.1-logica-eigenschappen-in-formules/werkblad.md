# Werkblad G3.1: Logica

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

**W** betekent waar, **O** onwaar. Tekens: ¬ (niet), ∧ (en), ∨ (of), → (implicatie: als, dan). Voorrang: ¬ eerst, dan ∧, dan ∨, dan →. Bij twijfel zet je haakjes.

De waarheidstabel van p → q: alleen onwaar als p waar is en q onwaar. In Python: `not p or q`.

## Opdracht 1: zinnen vertalen (iedereen, begeleide inoefening)

Stellingen over een lift: **d**: de deur is dicht. **o**: de lift is overbelast. **k**: een knop is ingedrukt. **r**: de lift rijdt.

| Zin | Formule |
| --- | --- |
| a. Een knop is ingedrukt en de lift is niet overbelast. | |
| b. Is de lift overbelast, dan rijdt hij niet. | |
| c. De lift rijdt alleen als de deur dicht is. | |

## Opdracht 2: tabellen (basis, 5 minuten)

**a.** Vul de tabel in.

| p | q | p ∧ ¬q | ¬p ∨ q | p → q |
| --- | --- | --- | --- | --- |
| W | W | | | |
| W | O | | | |
| O | W | | | |
| O | O | | | |

**b.** Welke twee kolommen zijn in alle rijen gelijk?

**c.** De eis uit opdracht 1b is o → ¬r. In welke rij van de tabel hieronder is de eis onwaar? Zet een kruisje.

| o | r | o → ¬r |
| --- | --- | --- |
| W | W | |
| W | O | |
| O | W | |
| O | O | |

**d.** (schrijven) Schrijf o → ¬r in Python zonder het teken →, met `not` en `or`.

## Opdracht 3: een lift met een eis (iedereen, 6 minuten, daarna huiswerk)

```python
def lift_rijdt(deur_dicht, overbelast, knop):
    return knop and not overbelast
```

Eis: r → d. Met r bedoelen we: `lift_rijdt` geeft `True`. Met d: `deur_dicht` is `True`.

**a.** Wanneer is de eis onwaar? Schrijf het op als r en d, W of O.

**b.** (traceren) Zoek een invoer `(deur_dicht, overbelast, knop)` waarbij de eis onwaar wordt. Wat geeft de functie? Is dat een tegenvoorbeeld?

**c.** (schrijven) Verander regel 2 zodat de eis klopt. Controleer je antwoord met de invoer van b.

**d. (traceren en uitleggen; huiswerk, 10 minuten)** Open `lift.py`. Het bestand loopt alle acht combinaties af en print elk tegenvoorbeeld van de eis. Draai het. Verander dan `lift_rijdt` zoals in c en draai het opnieuw. Wat zie je? Waarom is het goed dat je hier alle gevallen kunt nalopen?

## Opdracht 4: twee wetten met tabellen (verdieping, 5 minuten)

**a.** Vul de tabel in.

| p | q | ¬(p ∧ q) | ¬p ∨ ¬q |
| --- | --- | --- | --- |
| W | W | | |
| W | O | | |
| O | W | | |
| O | O | | |

**b.** (schrijven) Wat zie je? Schrijf `not (a and b)` in Python op zonder haakjes om `a and b`.

**c.** Vul de tabel in.

| p | q | p → q | q → p |
| --- | --- | --- | --- |
| W | W | | |
| W | O | | |
| O | W | | |
| O | O | | |

**d.** "Als het regent, is de straat nat" is p → q. Geef een situatie waarin de omgekeerde zin ("Als de straat nat is, regent het") niet klopt, terwijl de eerste wel klopt.

## Opdracht 5: twee eisen die elkaar tegenspreken (verdieping, huiswerk, 10 minuten)

Een lift moet aan twee eisen voldoen. Eis 1: o → ¬r (overbelast, dan niet rijden). Eis 2: k → r (knop ingedrukt, dan rijden).

**a.** Vul de tabel in.

| o | k | r | eis 1 | eis 2 | beide |
| --- | --- | --- | --- | --- | --- |
| W | W | W | | | |
| W | W | O | | | |
| W | O | W | | | |
| W | O | O | | | |
| O | W | W | | | |
| O | W | O | | | |
| O | O | W | | | |
| O | O | O | | | |

**b.** Welke invoer (o, k) heeft geen enkele uitkomst r waarbij beide eisen waar zijn?

**c.** Verander eis 2 zodat het conflict weg is, maar de lift wel rijdt als een knop is ingedrukt en hij niet overbelast is. Controleer met de tabel.
