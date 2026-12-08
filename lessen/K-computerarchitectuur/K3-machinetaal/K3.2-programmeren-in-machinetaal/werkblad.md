# Werkblad K3.2: Programmeren in machinetaal

Naam: ............................................  Klas: ..............

Je kent de instructiekaart uit K3.1 (op de achterkant). De machine heeft twintig cellen (0 tot en met 19). Een programma begint in cel 0 en eindigt met `STOP`. Cel 10 en verder gebruik je voor gegevens.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: twee getallen omwisselen (met je buurman of buurvrouw)

(schrijven) Cel 10 bevat 7 en cel 11 bevat 2. Schrijf een programma dat ze omwisselt: na afloop staat de 2 in cel 10 en de 7 in cel 11.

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

**a.** (traceren) Voer je programma uit, regel voor regel. Wat staat er in cel 10 en 11 na afloop? ..........  ..........

**b.** (uitleggen) Klopt het? Zo niet: welke instructie maakt het mis?

.................................................................................................

## Opdracht 2: kaartjes en popcorn (samen)

(schrijven) Een bioscoopkaartje kost 4, een portie popcorn kost 3. Cel 10 bevat het aantal kaartjes k, cel 11 het aantal porties p. Het totaal 4k + 3p moet in cel 12 komen en op het scherm.

| | jouw plan |
| --- | --- |
| Geheugenplan (cel 10, 11, 12) | |
| De formule | |
| In woorden (wat doet A, in volgorde?) | |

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

**a.** (traceren) Hoeveel instructies is dit, STOP meegeteld? ..........

**b.** (traceren) Test: k is 2 en p is 3. Wat komt er op het scherm? Reken eerst zelf het antwoord uit, voor je het programma uitvoert. ..........

## Opdracht 3: drie cellen laten doorschuiven

(schrijven) Cel 10 bevat a, cel 11 bevat b en cel 12 bevat c (bijvoorbeeld 1, 2 en 3). Na afloop moet cel 10 de oude b bevatten, cel 11 de oude c en cel 12 de oude a. Gebruik cel 13 als tijdelijke cel.

**a.** (schrijven) Schrijf het programma.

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

**b.** (traceren) Controleer met a is 1, b is 2 en c is 3. Wat staat er na afloop in cel 10, 11, 12 en 13? ..........  ..........  ..........  ..........

## Opdracht 4: temperatuur (havo in de les, vwo huiswerk)

Een vuistregel om graden Celsius om te rekenen naar Fahrenheit: 2 × C + 30 (dat is een benadering). C staat in cel 10, de uitkomst komt in cel 11 en op het scherm.

**a.** (schrijven) Schrijf het programma. ....................................................................

**b.** (traceren) Controleer: wat komt er op het scherm bij C is 20? Reken eerst zelf. ..........

## Opdracht 5: zoek de fout

Bij elk programma staat wat het moest doen. De cellen vooraf staan erbij. Voer uit met de hand, zeg wat er op het scherm komt, zeg welke instructie de fout veroorzaakt en schrijf het goede programma.

**a.** (traceren) Moet: het getal in cel 10 plus 5 laten zien. Cel 10 bevat 7.
`LAAD 10`, `TEL 5`, `BEWAAR 10`, `TOON 10`, `STOP`

Op het scherm: ..........   Fout in instructie: ..........   Goed: ..........

**b.** (traceren) Moet: 3 × het getal in cel 10 laten zien. Cel 10 bevat 4.
`LAAD 10`, `TEL 10`, `TEL 11`, `BEWAAR 11`, `TOON 11`, `STOP`

Op het scherm: ..........   Fout in instructie: ..........   Goed: ..........

**c.** (uitleggen; vwo) Moet: cel 10 plus cel 11 laten zien. Cel 10 bevat 4, cel 11 bevat 5.
`LAAD 10`, `TEL 11`, `BEWAAR 12`, `TOON 12` (geen `STOP`)

Dit programma werkt toch. Waarom? Zet het getal 7 in cel 4. Wat gebeurt er dan?

.................................................................................................

## Opdracht 6: de machine in Python (huiswerk)

Zet `machine.py` in dezelfde map als je programma. Een programma schrijf je als tekst met drie aanhalingstekens; de beginwaarden van cellen geef je als woordenboek.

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

**a.** (traceren) Voorspel wat de spoortabel laat zien, voer uit en vergelijk. Bij welke stap staat de 7 voor het eerst in cel 12? ..........

**b.** (traceren) Zet in `wissel` de regels `LAAD 11` en `BEWAAR 10` als eerste twee (het programma van opdracht 1) en voer uit. Wat zie je?

.................................................................................................

**c.** (schrijven) Typ je programma van opdracht 2 in en test het met drie keer andere getallen. Schrijf de drie tests op (k, p, scherm).

.................................................................................................

**d.** (uitleggen) Haal in `wissel` de regel `STOP` weg en voeg `6: 7` toe aan de beginwaarden: `{10: 7, 11: 2, 6: 7}`. Welke melding krijg je? Waarom?

.................................................................................................

## Opdracht 7: omwisselen zonder tijdelijke cel (vwo)

Je kunt twee cellen ook omwisselen met alleen optellen en aftrekken, zonder derde cel. Cel 10 bevat a en cel 11 bevat b.

**a.** (traceren) Welke waarde krijgt cel 10 als je `LAAD 10`, `TEL 11`, `BEWAAR 10` uitvoert?

.................................................................................................

**b.** (schrijven) Maak het programma af zodat a en b van plaats wisselen (hoogstens 9 instructies, STOP meegeteld).

.................................................................................................

**c.** (uitleggen) Vergelijk met het wisselprogramma uit de les (met een tijdelijke cel): hoeveel instructies, en hoeveel cellen heb je nodig?

.................................................................................................

## De instructiekaart (achterkant)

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
