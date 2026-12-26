# Werkblad G3.1: Logica: precies opschrijven wat een programma doet

Naam: ............................................  Klas: ..............

Opdracht 1 doe je samen met de klas. Daarna werk je zelf. Havo: opdracht 2 en 3. Vwo: opdracht 3 en 4. Klaar? Havo gaat verder met opdracht 4, vwo met opdracht 5.

> **Zo lees je een formule.** **W** betekent waar, **O** onwaar. De tekens zijn ¬ (niet), ∧ (en), ∨ (of) en → (als, dan). Eerst komt ¬, dan ∧, dan ∨ en dan →; twijfel je, zet dan haakjes.

> **Zo werkt als-dan.** p → q is alleen onwaar als p waar is en q onwaar. In Python schrijf je het als `not p or q`.

## Opdracht 1: zinnen vertalen

Dit zijn stellingen over een lift. **d**: de deur is dicht. **o**: de lift is overbelast. **k**: een knop is ingedrukt. **r**: de lift rijdt.

Schrijf bij elke zin de formule.

| Zin | Formule |
| --- | --- |
| a. Een knop is ingedrukt en de lift is niet overbelast. | |
| b. Is de lift overbelast, dan rijdt hij niet. | |
| c. De lift rijdt alleen als de deur dicht is. | |

Vast? Schrijf eerst op welke stellingen in de zin staan en geef ze een letter. Zoek dan het woord tussen de stellingen: en, of of als-dan.

## Opdracht 2: waarheidstabellen invullen (havo, 5 minuten)

**a.** Vul de tabel in.

| p | q | p ∧ ¬q | ¬p ∨ q | p → q |
| --- | --- | --- | --- | --- |
| W | W | | | |
| W | O | | | |
| O | W | | | |
| O | O | | | |

**b.** Schrijf op welke twee kolommen in alle rijen gelijk zijn.

**c.** De eis uit opdracht 1b is o → ¬r. Zet een kruisje in de rij waarin de eis onwaar is.

| o | r | o → ¬r |
| --- | --- | --- |
| W | W | |
| W | O | |
| O | W | |
| O | O | |

**d.** Schrijf o → ¬r in Python zonder het teken →. Gebruik `not` en `or`.

## Opdracht 3: een lift met een eis (6 minuten)

```python
def lift_rijdt(deur_dicht, overbelast, knop):
    return knop and not overbelast
```

De eis is r → d. Met r bedoelen we: `lift_rijdt` geeft `True`. Met d bedoelen we: `deur_dicht` is `True`.

**a.** Schrijf op wanneer de eis onwaar is: welke waarde (W of O) hebben r en d dan?

**b.** Zoek een invoer `(deur_dicht, overbelast, knop)` waarbij de eis onwaar wordt.

**c.** Reken uit wat de functie bij die invoer geeft. Leg uit waarom dat een tegenvoorbeeld is.

**d.** Verander regel 2 zodat de functie aan de eis voldoet. Controleer je antwoord met de invoer van b.

### Alle gevallen nalopen met Python

**e.** Open `lift.py` (je docent geeft je het bestand). Het bestand loopt alle acht combinaties af en print elk tegenvoorbeeld van de eis. Schrijf eerst op hoeveel tegenvoorbeelden je verwacht. Draai het bestand en schrijf op wat je ziet.

**f.** Verander `lift_rijdt` in het bestand zoals in d en draai het opnieuw. Schrijf op wat je nu ziet.

**g.** Leg uit waarom het goed is dat je hier alle gevallen kunt nalopen.

## Opdracht 4: twee wetten met tabellen (vwo, 5 minuten)

**a.** Vul de tabel in.

| p | q | ¬(p ∧ q) | ¬p ∨ ¬q |
| --- | --- | --- | --- |
| W | W | | |
| W | O | | |
| O | W | | |
| O | O | | |

**b.** Vergelijk de twee laatste kolommen. Wat zie je?

**c.** Schrijf `not (a and b)` in Python op met `not a`, `not b` en `or`, zonder haakjes.

**d.** Vul de tabel in.

| p | q | p → q | q → p |
| --- | --- | --- | --- |
| W | W | | |
| W | O | | |
| O | W | | |
| O | O | | |

**e.** "Als het regent, is de straat nat" is p → q. Beschrijf een situatie waarin die zin klopt, maar de omgekeerde zin ("Als de straat nat is, regent het") niet.

## Opdracht 5: twee eisen die elkaar tegenspreken (vwo)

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

**b.** Bij welke invoer (o, k) is er geen enkele r waarbij beide eisen waar zijn?

**c.** Verander eis 2 zo dat het conflict weg is. De lift moet nog wel rijden als een knop is ingedrukt en hij niet overbelast is.

**d.** Controleer met de tabel dat het conflict weg is.
