# Werkblad L1.3: Wat als een pakketje zoekraakt?

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zorgt dat een heel woord aankomt, ook als onderweg iets zoekraakt.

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

Er zijn vijf stukken. Bij een worp van 1 of 2 raakt een stuk of een bevestiging kwijt. Elke keer dat iets door het kanaal gaat, gebruik je de volgende worp. Dit zijn de worpen, in volgorde:

`3  1  6  5  2  4  6  4  5  1  6  4  2  5  3`

In elke ronde stuurt de zender alle stukken die nog niet bevestigd zijn. Daarna bevestigt de ontvanger elk stuk dat aankwam.

**a.** Vul de tabel in. Het begin van ronde 1 staat er al. Je hebt niet alle regels nodig.

| ronde | zender stuurt | worpen | kwijt | ontvanger bevestigt | worpen | kwijt |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | stuk 1, 2, 3, 4, 5 | 3, 1, 6, 5, 2 | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |

**b.** Hoeveel rondes zijn er nodig? ........

**c.** Hoeveel stukken verstuurde de zender in totaal? ........

**d.** Welk stuk kwam twee keer aan? ........

## Opdracht 3: Kies TCP of UDP

TCP bevestigt elk stuk en stuurt opnieuw bij verlies. UDP stuurt en vergeet.

**a.** Kies voor elke toepassing TCP of UDP. Geef één reden.

| toepassing | TCP of UDP | reden |
| --- | --- | --- |
| een werkstuk inleveren | | |
| live meekijken met een wedstrijd | | |
| een betaling doen | | |
| een walkietalkie-app | | |

**b.** Leg uit waarom TCP voor live meekijken niet altijd handig is.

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

## Opdracht 6: Weet de ontvanger het wel zeker? (extra)

De ontvanger stuurt een bevestiging. Die kan zoekraken. De ontvanger wil zeker weten dat de zender hem heeft gekregen.

**a.** Bedenk een afspraak waarmee de ontvanger dat te weten komt.

..................................................................

**b.** Bekijk je laatste bericht. Wat weet de afzender ervan als dat bericht zoekraakt?

..................................................................

**c.** Bestaat er een afspraak waarbij allebei het helemaal zeker weten? Leg uit.

..................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk bij stap 5 en 6. Welke stukken had de ontvanger daarvoor al?
- **Opdracht 1, hint 2.** Bij c: tel eerst de stukken van stap 1, en daarna wat later opnieuw ging.
- **Opdracht 1, hint 3.** Bij d: tel elk stuk dat de ontvanger bevestigt, ook in stap 6.
- **Opdracht 2, hint 1.** Streep elke worp door die je gebruikt hebt. Zo weet je waar je bent.
- **Opdracht 2, hint 2.** Na de vijf stukken komt de 4. Die hoort bij de bevestiging van het eerste stuk dat aankwam.
- **Opdracht 3, hint 1.** Vraag bij elke toepassing: wat is erger, een gat of even wachten?
- **Opdracht 4, hint 1.** Speel de zender: je wacht en er komt niets. Wat doe je?
- **Opdracht 4, hint 2.** Bij f: de ontvanger krijgt twee keer de letter A. Is dat dezelfde?
- **Opdracht 5, hint 1.** Kijk wanneer `bevestigd` waar is. Wat moet daarvoor gelukt zijn?
- **Opdracht 5, hint 2.** Bij f: tel in een lus de uitkomsten bij elkaar op. Deel daarna.
- **Opdracht 6, hint 1.** Kijk na jouw afspraak wie er nog iets niet zeker weet.
- **Opdracht 6, hint 2.** Kijk steeds naar het allerlaatste bericht van je afspraak.
