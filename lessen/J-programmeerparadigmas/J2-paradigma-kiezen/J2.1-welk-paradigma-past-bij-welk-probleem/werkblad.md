# Werkblad J2.1: Welk paradigma past bij welk probleem?

Naam: ............................................  Klas: ..............

**Dit leer je.** Je kiest welke manier van programmeren bij een probleem past, en legt uit waarom.

## Opdracht 1: kies bij elk probleem een paradigma

Doe dit met je tweetal. Schrijf bij elk probleem I, F of O op, en in vijf woorden waarom. I is imperatief, F is functioneel, O is objectgeoriënteerd.

| # | Probleem | I, F of O | Waarom (vijf woorden) |
| --- | --- | --- | --- |
| 1 | Meetwaarden van een weerstation filteren (foute eruit), omrekenen naar graden en het gemiddelde bepalen | | |
| 2 | Een spel met monsters. Elk monster heeft levens, een plek en eigen gedrag. Er komen nieuwe soorten bij | | |
| 3 | Een script dat elke avond drie bestanden hernoemt en kopieert, in vaste volgorde | | |
| 4 | Een webwinkel met klanten en bestellingen. Een bestelling is eerst besteld, dan betaald, dan verstuurd | | |
| 5 | Controleren of afspraken in een agenda elkaar overlappen | | |
| 6 | Een raadspel: de computer vraagt steeds opnieuw tot het getal geraden is | | |

Bij welke twee problemen twijfelde je? ........................................

> **De drie vragen.** Stel ze bij elk probleem.
> 1. Blijven er dingen bestaan die veranderen? Ja: objectgeoriënteerd (O).
> 2. Gaan gegevens door een reeks bewerkingen? Ja: functioneel (F).
> 3. Is het een vaste volgorde van stappen? Ja: imperatief (I).

> **De keuzekaart.** Met vijf zinnen onderbouw je een keuze.
>
> | | Zo begint je zin |
> | --- | --- |
> | **Probleem** | Het programma moet ... |
> | **Ik kies** | ... , omdat ... |
> | **Het helpt bij** | twee van begrijpelijk, wijzigbaar en testbaar: ... |
> | **Het kost** | ... |
> | **Ook mogelijk** | ... , maar ... |
>
> Begrijpelijk: leest een ander het snel? Wijzigbaar: hoeveel moet je aanpassen bij een nieuwe eis? Testbaar: kun je een deel apart testen?

## Opdracht 2: keuzekaart voor de sensoren

Een app rekent elk uur de temperaturen van 100 sensoren om van graden Fahrenheit naar Celsius. Daarna berekent hij per dag het gemiddelde. Vul de keuzekaart in.

| | Jouw zin |
| --- | --- |
| **Probleem** | |
| **Ik kies** | |
| **Het helpt bij** | |
| **Het kost** | |
| **Ook mogelijk** | |

## Opdracht 3: maak zelf een keuzekaart

**a.** Een rooster: elke les heeft een docent, een lokaal en een tijdstip. Het programma controleert dat geen docent en geen lokaal twee keer op hetzelfde tijdstip voorkomt. Vul de keuzekaart in.

| | Jouw zin |
| --- | --- |
| **Probleem** | |
| **Ik kies** | |
| **Het helpt bij** | |
| **Het kost** | |
| **Ook mogelijk** | |

**b.** Een bioscoop met vijf zalen. Een stoel is vrij, gereserveerd of bezet, en een reservering verloopt na tien minuten. Het programma houdt dit allemaal bij. Vul de keuzekaart in.

| | Jouw zin |
| --- | --- |
| **Probleem** | |
| **Ik kies** | |
| **Het helpt bij** | |
| **Het kost** | |
| **Ook mogelijk** | |

## Opdracht 4: twee keer ja (vwo)

Een weerstation heeft twintig sensoren. Elke sensor onthoudt zijn naam en zijn laatste meting. Komt er lang niets binnen, dan kan een sensor zeggen "ik ben stuk". Elk uur worden alle laatste metingen omgerekend en gemiddeld.

**a.** Welke twee van de drie vragen zijn hier ja?

........................................................................

**b.** Beschrijf een oplossing met twee paradigma's. Zeg bij elk onderdeel welk paradigma je gebruikt en waarom.

........................................................................

........................................................................

**c.** Wat kost het om twee paradigma's te mengen? En wat levert het op?

........................................................................

## Opdracht 5: maak een zwak argument sterker (extra)

Een zwak argument noemt het probleem niet. Een klasgenoot zegt drie dingen. Schrijf bij elke zin op wat er zwak aan is. Schrijf er daarna een sterkere zin van, met het probleem erin.

| Zin | Wat is er zwak aan? | Sterkere zin |
| --- | --- | --- |
| "Ik kies objectgeoriënteerd, want dat is nieuwer." | | |
| "Ik gebruik een lus, want ik ken niets anders." | | |
| "Functioneel is altijd sneller, dus ik kies dat voor het rooster." | | |

**b.** Telt "ik ken niets anders" echt nooit mee? Bedenk een geval waarin het wel een goede reden is, en zeg wat je er dan bij vertelt.

........................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Vraag je bij elk probleem af: moet het programma iets onthouden dat later verandert?
- **Opdracht 1, hint 2.** Bij 1 gaan de metingen door filteren, omrekenen en middelen. Blijft er iets bestaan?
- **Opdracht 2, hint 1.** Schrijf eerst op wat er met een temperatuur gebeurt, stap voor stap.
- **Opdracht 2, hint 2.** Onthoudt een sensor hier iets? Kies daarna bij welke van de drie vragen het ja is.
- **Opdracht 3, hint 1.** Begin met het probleem in één zin. Stel dan de drie vragen.
- **Opdracht 3, hint 2.** Bij a: verandert er iets aan het rooster, of controleer je het alleen? Bij b: wat verandert er aan een stoel?
- **Opdracht 4, hint 1.** Splits het verhaal: wat onthoudt een sensor, en wat gebeurt er elk uur met de metingen?
- **Opdracht 4, hint 2.** Het onthouden hoort bij een klasse `Sensor`. Welk paradigma past bij het omrekenen?
- **Opdracht 5, hint 1.** Vraag je bij elke zin af: zegt deze zin iets over wat het programma moet doen?
- **Opdracht 5, hint 2.** Bij b: denk aan een kleine klus die morgen af moet, en aan wie de code moet lezen.
