# Werkblad K3.2: Programmeren in machinetaal

Naam: ............................................  Klas: ..............

**Dit leer je.** Je schrijft zelf kleine programma's in machinetaal en zoekt de fouten erin.

De machine heeft twintig cellen (0 tot en met 19). Een programma begint in cel 0 en eindigt met `STOP`. Cel 10 en verder gebruik je voor getallen. De instructiekaart staat op de achterkant.

## Opdracht 1: wissel twee getallen om

Heb je dit al op een kladblaadje gedaan? Ga dan door met opdracht 2.

Werk samen met je buur. Cel 10 bevat 7 en cel 11 bevat 2. Na afloop moet de 2 in cel 10 staan en de 7 in cel 11.

**a.** Schrijf het programma.

| cel | instructie |
| --- | --- |
| 0 | |
| 1 | |
| 2 | |
| 3 | |
| 4 | |
| 5 | |
| 6 | |
| 7 | |

**b.** Voer je programma regel voor regel uit. Wat staat er na afloop in cel 10 en cel 11?

cel 10: ..........   cel 11: ..........

**c.** Klopt het niet? Welke instructie gaat er dan mis?

.................................................................................................

## Opdracht 2: reken kaartjes en popcorn uit

Een bioscoopkaartje kost 4 en een portie popcorn kost 3. Cel 10 bevat het aantal kaartjes k, cel 11 het aantal porties p. Het totaal 4k + 3p moet in cel 12 komen en op het scherm.

**a.** Maak eerst een plan.

| | jouw plan |
| --- | --- |
| wat staat in cel 10, 11 en 12? | |
| wat doet A, in volgorde? | |

**b.** Schrijf het programma.

| cel | instructie |
| --- | --- |
| 0 | |
| 1 | |
| 2 | |
| 3 | |
| 4 | |
| 5 | |
| 6 | |
| 7 | |
| 8 | |
| 9 | |

**c.** Hoeveel instructies heeft je programma, `STOP` meegeteld? ..........

**d.** Test je programma met k = 2 en p = 3. Reken eerst zelf uit wat er op het scherm moet komen. ..........

## Opdracht 3: zoek de fout

Bij elk programma staat wat het moest doen. Voer het met de hand uit en vul de tabel in.

**a.** Het programma moet het getal in cel 10 plus 5 laten zien. Cel 10 bevat 7.

`LAAD 10`, `TEL 5`, `BEWAAR 10`, `TOON 10`, `STOP`

| op het scherm | foute instructie | zo moet die instructie zijn |
| --- | --- | --- |
| | | |

**b.** Het programma moet 3 × het getal in cel 10 laten zien. Cel 10 bevat 4.

`LAAD 10`, `TEL 10`, `TEL 11`, `BEWAAR 11`, `TOON 11`, `STOP`

| op het scherm | foute instructie | zo moet die instructie zijn |
| --- | --- | --- |
| | | |

**c.** (vwo) Het programma moet cel 10 plus cel 11 laten zien. Cel 10 bevat 4 en cel 11 bevat 5.

`LAAD 10`, `TEL 11`, `BEWAAR 12`, `TOON 12`

Er staat geen `STOP`, en toch werkt het. Leg uit waarom.

.................................................................................................

Schrijf op wat er gebeurt als cel 4 vooraf het getal 7 bevat.

.................................................................................................

## Opdracht 4: schuif drie getallen door

Cel 10 bevat a, cel 11 bevat b en cel 12 bevat c. Na afloop bevat cel 10 de oude b, cel 11 de oude c en cel 12 de oude a. Gebruik cel 13 als tijdelijke cel.

**a.** Schrijf het programma.

| cel | instructie |
| --- | --- |
| 0 | |
| 1 | |
| 2 | |
| 3 | |
| 4 | |
| 5 | |
| 6 | |
| 7 | |
| 8 | |

**b.** Test je programma met a = 1, b = 2 en c = 3. Wat staat er na afloop in de cellen?

cel 10: ..........   cel 11: ..........   cel 12: ..........   cel 13: ..........

## Opdracht 5: reken Celsius om naar Fahrenheit

Een vuistregel: Fahrenheit is ongeveer 2 × Celsius + 30. Celsius staat in cel 10. De uitkomst komt in cel 11 en op het scherm.

**a.** Schrijf het programma, met de instructies achter elkaar.

.................................................................................................

.................................................................................................

**b.** Cel 10 bevat 20. Reken eerst zelf uit wat er op het scherm moet komen. Klopt je programma? ..........

## Opdracht 6: de machine in Python

Hiervoor heb je een computer met Python nodig. Je docent geeft je het bestand `machine.py`; zet het in dezelfde map als je programma. Maak daar een nieuw Python-bestand en typ het voorbeeld hieronder over. Een programma schrijf je als tekst tussen drie aanhalingstekens; de beginwaarden van de cellen geef je als woordenboek (celnummer: getal).

```python
from machine import draai

wissel = """
LAAD 10
BEWAAR 12
LAAD 11
BEWAAR 10
LAAD 12
BEWAAR 11
STOP
"""
draai(wissel, {10: 7, 11: 2}, spoor=True)
```

**a.** Voorspel eerst wat de tabel na stap 2 laat zien. Voer het programma daarna uit: bij welke stap staat de 7 voor het eerst in cel 12? ..........

**b.** Verander `wissel` in het programma `LAAD 11`, `BEWAAR 10`, `LAAD 10`, `BEWAAR 11`, `STOP` en voer het uit. Wat staat er na afloop in cel 10 en cel 11?

.................................................................................................

**c.** Typ je programma van opdracht 2 in. Test het met drie andere waarden van k en p, en schrijf ze op.

| k | p | op het scherm |
| --- | --- | --- |
| | | |
| | | |
| | | |

**d.** Haal in `wissel` de regel `STOP` weg en zet `6: 7` bij de beginwaarden: `{10: 7, 11: 2, 6: 7}`. Welke melding krijg je? En waarom?

.................................................................................................

## Opdracht 7: wissel zonder tijdelijke cel (extra)

Je kunt twee getallen ook omwisselen met alleen optellen en aftrekken. Cel 10 bevat a en cel 11 bevat b.

**a.** Je voert `LAAD 10`, `TEL 11`, `BEWAAR 10` uit. Wat staat er dan in cel 10?

.................................................................................................

**b.** Maak het programma af, zodat a en b van plaats wisselen. Gebruik hoogstens 9 instructies, `STOP` meegeteld.

.................................................................................................

**c.** Vergelijk met het wisselprogramma met een tijdelijke cel. Vul de tabel in.

| | instructies | cellen |
| --- | --- | --- |
| met tijdelijke cel | | |
| zonder tijdelijke cel | | |

**d.** Bestaat er een geval waarin je programma van b mislukt, terwijl het wisselprogramma met een tijdelijke cel wel werkt? Geef twee getallen en leg uit.

.................................................................................................

## De instructiekaart

| getal | instructie | wat gebeurt er |
| --- | --- | --- |
| 0 | `STOP` | de machine houdt op |
| 1nn | `LAAD n` | A wordt de inhoud van cel n |
| 2nn | `TEL n` | A wordt A plus de inhoud van cel n |
| 3nn | `AFTREK n` | A wordt A min de inhoud van cel n |
| 4nn | `BEWAAR n` | cel n krijgt de inhoud van A |
| 5nn | `SPRING n` | de teller wordt n |
| 6ww | `LAAD #w` | A wordt het getal w |
| 7ww | `TEL #w` | A wordt A plus het getal w |
| 8ww | `AFTREK #w` | A wordt A min het getal w |
| 9nn | `TOON n` | de inhoud van cel n komt op het scherm |

nn is een celnummer en ww een getal, allebei met twee cijfers. Een lege cel bevat 0, en dat is `STOP`. In A en in een cel past hoogstens 9999.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Speel je programma na. Wat staat er na elke regel in cel 10 en cel 11?
- **Opdracht 1, hint 2.** Zoek de regel waarna een getal nergens meer staat. Kijk naar de lege cellen.
- **Opdracht 2, hint 1.** Er is geen instructie voor keer. Hoe maak je 4 keer k met optellen?
- **Opdracht 2, hint 2.** Begin met `LAAD 10`. Dan zit k één keer in A.
- **Opdracht 3, hint 1.** Schrijf na elke instructie op wat er in A staat. Een lege cel bevat 0.
- **Opdracht 3, hint 2.** Bij a en b: na welke regel is A voor het eerst anders dan de bedoeling?
- **Opdracht 3, hint 3.** Bij c: zoek 7 op de kaart. Wat kan de machine met een getal dat geen instructie is?
- **Opdracht 4, hint 1.** Welk getal ben je als eerste kwijt als je cel 10 overschrijft?
- **Opdracht 4, hint 2.** Begin met `LAAD 10` en `BEWAAR 13`.
- **Opdracht 5, hint 1.** Hoe maak je 2 keer iets? En is 30 een celnummer of een getal?
- **Opdracht 5, hint 2.** Begin met `LAAD 10` en `TEL 10`.
- **Opdracht 6, hint 1.** Lees de tabel van boven naar beneden. Kijk in de laatste kolom.
- **Opdracht 6, hint 2.** Kijk bij d waar de teller heen gaat na de laatste instructie.
- **Opdracht 7, hint 1.** Cel 10 bevat nu de som. Wat krijg je als je daar b van aftrekt?
- **Opdracht 7, hint 2.** Na die aftrekking staat a weer in A. In welke cel wil je a hebben?
- **Opdracht 7, hint 3.** Bij d: lees de regel onder de instructiekaart. Welke stap van je programma kan daar last van krijgen?
