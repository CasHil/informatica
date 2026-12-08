# Werkblad L1.3: Betrouwbaar over een onbetrouwbaar net

Naam: ............................................  Klas: ..............

Alle woorden en getallen op dit blad zijn verzonnen.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Ontdekken: het kanaalspel (doe pas mee als de docent het zegt)

Jullie zijn met zijn drieën: zender (Z), kanaal (K) en ontvanger (O). Het kanaal gebruikt de kanaalkaart: per strookje het volgende getal. Bij 1 of 2 raakt het strookje kwijt, anders geeft K het door.

**Ronde 1.** Alleen Z stuurt. O schrijft op wat er aankomt, bij het nummer.

| nummer | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| letter | | | | | | |

Het woord van O: ........................

**Ronde 2.** Nieuw woord. Nu mag O strookjes terugsturen. Wat hebben jullie afgesproken?

..................................................................

| nummer | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| letter | | | | | | |

Het woord van O: ........................  Aantal strookjes dat Z in totaal stuurde: ........

## Opdracht 1: een verhaal met verlies (iedereen)

Een zender stuurt een woord in vier stukken.

| stap | wat er gebeurt |
| --- | --- |
| 1 | De zender stuurt stuk 1, 2, 3 en 4. |
| 2 | Stuk 3 raakt onderweg zoek. |
| 3 | De ontvanger bevestigt stuk 1, 2 en 4. |
| 4 | De bevestiging van stuk 2 raakt zoek. |
| 5 | De zender heeft bevestigingen voor stuk 1 en 4. Na de time-out stuurt hij stuk 2 en 3 opnieuw. |
| 6 | Stuk 2 en stuk 3 komen aan. De ontvanger bevestigt allebei. |
| 7 | Beide bevestigingen komen aan. |

**a.** Welk stuk kwam twee keer aan? ........ Wat doet de ontvanger met het tweede? ..................................................

**b.** Hoeveel stukken verstuurde de zender in totaal? ........

**c.** Hoeveel bevestigingen verstuurde de ontvanger in totaal? ........ Hoeveel daarvan raakten zoek? ........

**d.** Waarom stuurde de zender stuk 2 opnieuw, ook al was het aangekomen?

..................................................................

## Opdracht 2: zelf doen met dobbelstenen (havo)

Vijf stukken. Er zijn 15 worpen, in deze volgorde:

`3  1  6  5  2  |  4  6  4  |  5  1  |  6  |  4  |  2  |  5  |  3`

Bij 1 of 2 raakt het stuk of de bevestiging kwijt. Elke keer dat iets door het kanaal gaat, gebruik je de volgende worp. Vul de tabel in.

| ronde | zender stuurt | worpen | kwijt | ontvanger bevestigt | worpen | kwijt |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | stuk 1, 2, 3, 4, 5 | 3, 1, 6, 5, 2 | | | 4, 6, 4 | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |

**a.** Hoeveel rondes zijn er nodig? ........

**b.** Hoeveel stukken verstuurde de zender in totaal? ........ Welk stuk kwam twee keer aan? ........

## Opdracht 3: TCP of UDP? (iedereen)

TCP bevestigt elk stuk en stuurt opnieuw bij verlies. UDP stuurt en vergeet.

**a.** Kies voor elke toepassing TCP of UDP en geef één reden.

| toepassing | TCP of UDP | reden |
| --- | --- | --- |
| een bestand downloaden | | |
| videobellen | | |
| een e-mail versturen | | |
| een online spel | | |

**b.** Waarom is TCP voor een online spel niet altijd handig?

..................................................................

## Opdracht 4: redeneren (vwo)

**a.** De time-out is te kort. Wat gebeurt er?

**b.** De time-out is te lang. Wat gebeurt er?

**c.** Waarom kan de zender niet weten of het stuk of de bevestiging is kwijtgeraakt?

**d.** De ontvanger gooit een dubbel stuk weg en bevestigt het niet. Wat doet de zender? Waarom is dat een probleem?

**e.** Waarom zijn stuknummers nodig, als de ontvanger toch al bevestigt?

## Opdracht 5: simuleren in Python (huiswerk)

De functie `stuur_stuk` laat een stuk net zo lang opnieuw sturen tot de bevestiging is aangekomen. Ze telt hoeveel keer het stuk is verstuurd. `kans` is de kans dat iets kwijtraakt (0,25 is een op vier).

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

**a. (traceren)** Wat geeft `stuur_stuk(0)` terug? Waarom? Wat geeft `stuur_woord(0, 6)` terug?

**b. (schrijven)** Schrijf een functie `gemiddeld(kans, stukken, herhalingen)` die `stuur_woord` zo vaak aanroept als `herhalingen` aangeeft en het gemiddelde teruggeeft. Roep `gemiddeld(0.25, 6, 1000)` een paar keer aan. Welke waarde zit er ongeveer tussen?

**c. (vwo, uitleggen)** Per stuk is het verwachte aantal keer sturen gelijk aan 1 / (1 − kans)², dus 1 gedeeld door (1 min kans) in het kwadraat. Bereken dat voor kans 0,25 en voor zes stukken. Komt het in de buurt van wat je in b vond? Reken ook uit wat het is bij kans 0,5.
