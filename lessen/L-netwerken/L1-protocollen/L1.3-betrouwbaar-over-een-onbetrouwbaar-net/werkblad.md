# Werkblad L1.3: Betrouwbaar over een onbetrouwbaar net

Naam: ............................................  Klas: ..............

## Ontdekken: speel het kanaalspel

Begin pas als je docent het zegt. Jullie zijn met z'n drieën: zender (Z), kanaal (K) en ontvanger (O). K kijkt bij elk strookje naar het volgende getal op de kanaalkaart (die krijg je van je docent). Bij 1 of 2 raakt het strookje kwijt, anders geeft K het door.

**Ronde 1.** Alleen Z stuurt. O schrijft elke letter die aankomt bij het goede nummer.

| nummer | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| letter | | | | | | |

Het woord van O: ........................

**Ronde 2.** Nieuw woord. Nu mag O ook strookjes terugsturen. Schrijf op wat jullie hebben afgesproken.

..................................................................

| nummer | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| letter | | | | | | |

Het woord van O: ........................

Hoeveel strookjes stuurde Z in totaal? ........

## Opdracht 1: Tel de stukken in een verhaal met verlies

Een zender stuurt een woord in vier stukken. Een time-out is de tijd die de zender wacht op een bevestiging. Komt die niet, dan stuurt hij het stuk opnieuw.

| stap | wat er gebeurt |
| --- | --- |
| 1 | De zender stuurt stuk 1, 2, 3 en 4. |
| 2 | Stuk 3 raakt onderweg zoek. |
| 3 | De ontvanger bevestigt stuk 1, 2 en 4. |
| 4 | De bevestiging van stuk 2 raakt zoek. |
| 5 | De zender heeft bevestigingen voor stuk 1 en 4. Na de time-out stuurt hij stuk 2 en 3 opnieuw. |
| 6 | Stuk 2 en stuk 3 komen aan. De ontvanger bevestigt allebei. |
| 7 | Beide bevestigingen komen aan. |

**a.** Welk stuk kwam twee keer aan? ........

**b.** Wat doet de ontvanger met dat stuk als het de tweede keer aankomt?

..................................................................

**c.** Hoeveel stukken verstuurde de zender in totaal? ........

**d.** Hoeveel bevestigingen verstuurde de ontvanger in totaal? ........

**e.** Hoeveel bevestigingen raakten zoek? ........

**f.** Leg uit waarom de zender stuk 2 opnieuw stuurde, terwijl het was aangekomen.

..................................................................

## Opdracht 2: Speel een overdracht met dobbelstenen (havo)

Er zijn vijf stukken. Bij een worp van 1 of 2 raakt een stuk of een bevestiging kwijt. Elke keer dat iets door het kanaal gaat, gebruik je de volgende worp. Dit zijn de 15 worpen, in volgorde:

`3  1  6  5  2  |  4  6  4  |  5  1  |  6  |  4  |  2  |  5  |  3`

**a.** Vul de tabel in. Ronde 1 is al half ingevuld.

| ronde | zender stuurt | worpen | kwijt | ontvanger bevestigt | worpen | kwijt |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | stuk 1, 2, 3, 4, 5 | 3, 1, 6, 5, 2 | | | 4, 6, 4 | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |

**b.** Hoeveel rondes zijn er nodig? ........

**c.** Hoeveel stukken verstuurde de zender in totaal? ........

**d.** Welk stuk kwam twee keer aan? ........

## Opdracht 3: Kies TCP of UDP

TCP bevestigt elk stuk en stuurt opnieuw bij verlies. UDP stuurt en vergeet.

**a.** Kies voor elke toepassing TCP of UDP. Geef één reden.

| toepassing | TCP of UDP | reden |
| --- | --- | --- |
| een bestand downloaden | | |
| videobellen | | |
| een e-mail versturen | | |
| een online spel | | |

**b.** Leg uit waarom TCP voor een online spel niet altijd handig is.

..................................................................

## Opdracht 4: Redeneer over het herstel (vwo in de les, havo als huiswerk)

**a.** De time-out is te kort. Wat gebeurt er dan?

..................................................................

**b.** De time-out is te lang. Wat gebeurt er dan?

..................................................................

**c.** Leg uit waarom de zender niet kan weten of het stuk of de bevestiging kwijt is.

..................................................................

**d.** Stel: de ontvanger gooit een dubbel stuk weg en bevestigt het niet. Wat doet de zender dan?

..................................................................

**e.** Leg uit waarom dat een probleem is.

..................................................................

**f.** De ontvanger bevestigt al. Leg uit waarom stuknummers dan toch nodig zijn.

..................................................................

## Opdracht 5: Simuleer verlies in Python

De functie `stuur_stuk` stuurt een stuk steeds opnieuw, tot de bevestiging is aangekomen. Ze telt hoe vaak het stuk is verstuurd. `kans` is de kans dat iets kwijtraakt (0,25 is één op vier).

```python
import random

def stuur_stuk(kans):
    pogingen = 0
    while True:
        pogingen += 1
        aangekomen = random.random() > kans
        bevestigd = aangekomen and random.random() > kans
        if bevestigd:
            return pogingen

def stuur_woord(kans, stukken):
    totaal = 0
    for _ in range(stukken):
        totaal += stuur_stuk(kans)
    return totaal
```

**a.** Wat geeft `stuur_stuk(0)` terug? ........

**b.** Leg uit waarom.

..................................................................

**c.** Voorspel wat `stuur_woord(0, 6)` teruggeeft. ........

**d.** Controleer je antwoorden bij a en c op de computer.

**e.** Pas `stuur_stuk` aan: laat de functie bij elke poging `poging 1`, `poging 2`, enzovoort printen. Roep daarna `stuur_stuk(0.5)` een paar keer aan.

**f.** Schrijf een functie `gemiddeld(kans, stukken, herhalingen)`. Die roept `stuur_woord` zo vaak aan als `herhalingen` zegt, en geeft het gemiddelde terug.

**g.** Roep `gemiddeld(0.25, 6, 1000)` een paar keer aan. Rond welke waarde liggen de uitkomsten? ........

> **De formule.** Per stuk is het verwachte aantal keer sturen 1 / (1 − kans)², dus 1 gedeeld door (1 min kans) in het kwadraat.

**h.** (vwo) Bereken met de formule hoe vaak de zender gemiddeld stuurt bij zes stukken en kans 0,25. ........

**i.** (vwo) Vergelijk je antwoord met g. Wat zie je?

..................................................................

**j.** (vwo) Bereken hetzelfde bij kans 0,5. ........
