# Werkblad H1.2: Een ER-diagram tekenen

Naam: ............................................  Klas: ..............

Alle clubs, personen en gegevens in dit werkblad zijn verzonnen. Teken met potlood en liniaal.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: elk lid precies één keer terugvinden

Smash heeft er nieuwe leden bij. Dit zijn zes leden:

| naam | geboortejaar | woonplaats |
| --- | --- | --- |
| Sam | 2009 | Zeist |
| Noor | 2009 | Zeist |
| Sam | 2010 | Utrecht |
| Sam | 2009 | Zeist |
| Yara | 2005 | Zeist |
| Daan | 1998 | Utrecht |

**a.** Kun je elk lid precies één keer terugvinden met alleen de naam? Welke rijen zijn dan niet te onderscheiden?

.............................................................................................

**b.** En met naam en geboortejaar samen? En met alle drie de gegevens?

.............................................................................................

**c.** Wat moet je doen om elk lid altijd precies één keer terug te vinden?

.............................................................................................

## Opdracht 2: samen tekenen

**Afspraken voor het tekenen.** Een entiteit is een kader met de naam in enkelvoud. Onder de naam staan de attributen. De sleutel krijgt een streep eronder. Tussen twee kaders staat een lijn met een werkwoord. Bij elk kader staat een 1 of een N: het getal zegt hoeveel van dat kader er horen bij één van het andere kader.

**a.** Teken de kaders van Lid en Team uit het verhaal van Smash (H1.1). Zet de attributen erin en onderstreep de sleutel. Teken de lijn met het werkwoord "speelt in" en de 1 en de N, samen met de klas.

Ruimte voor tekening:

|   |   |
| --- | --- |
|   |   |
|   |   |
|   |   |
|   |   |

**b.** Teken nu samen met de klas Team en Trainer, met sleutels, een werkwoord op de lijn en de getallen.

|   |   |
| --- | --- |
|   |   |
|   |   |
|   |   |
|   |   |

**c.** Een film draait meerdere keren. Een vertoning is van één film. Teken dit zelf (jij doet): twee kaders met sleutel en attributen, een lijn met een werkwoord en de getallen. Lees je lijn voor in twee zinnen.

|   |   |
| --- | --- |
|   |   |
|   |   |
|   |   |
|   |   |

Zin 1: ...............................................................................

Zin 2: ...............................................................................

## Opdracht 3: bibliotheek De Leeshoek tekenen

De Leeshoek is een bibliotheek. Leden lenen boeken. Van een lid bewaart de bieb de naam en de woonplaats. Van een boek de titel en het jaar van verschijnen. Een lid leent meerdere boeken, en een boek wordt door de jaren heen door meerdere leden geleend. Elk boek staat in één afdeling. Een afdeling heeft meerdere boeken. Van een afdeling bewaart de bieb de naam en de verdieping.

Teken het ER-diagram op een leeg vel: drie kaders met attributen en een onderstreepte sleutel, twee lijnen met een werkwoord en getallen. Lees daarna beide lijnen voor in twee zinnen.

Controleer jezelf met deze vragen:

- Heeft elk kader een sleutel met een streep eronder?
- Staat de naam van elke entiteit in enkelvoud?
- Staat bij elke lijn een werkwoord en bij beide kanten een getal?
- Staat het getal bij het kader waar je naartoe kijkt?

## Opdracht 4: diagrammen lezen (havo in de les, vwo huiswerk)

In deze tekeningen staat het getal bij het kader waar je naartoe kijkt.

```
a.  Mentor  1 --- begeleidt --- N  Leerling
b.  Leerling  N --- volgt --- N  Vak
c.  Land  1 --- heeft --- N  Stad
d.  Persoon  1 --- heeft --- N  Geboorteplaats
```

**a.** Lees diagram a, b en c voor in twee zinnen.

**b.** Een persoon is in één plaats geboren. In een plaats kunnen veel personen geboren zijn. Wat klopt er niet aan diagram d? Teken het goed.

## Opdracht 5: andere notaties en betere sleutels (vwo in de les)

**a.** Teken de lijn tussen Leerling en Vak uit diagram b van opdracht 4 met een kraaienpoot. Gebruik de poot voor "veel" en een streepje voor "één".

**b.** Teken de lijn tussen Mentor en Leerling uit diagram a van opdracht 4 met een kraaienpoot.

**c.** Een lid van Smash heeft een e-mailadres. Is dat een goede sleutel? Noem één voordeel en twee nadelen.

## Opdracht 6: je eigen situatie (huiswerk)

Kies een situatie die je kent (een app, je sportclub, je school, een webwinkel). Teken een ER-diagram met minstens drie entiteiten. Zet er attributen en sleutels in, geef de lijnen een werkwoord en getallen. Schrijf bij elke lijn de twee zinnen.

## Exit-ticket

Naam: ............................................

1. Een kinderopvang bewaart kinderen (naam, geboortedatum) en groepen (naam, ruimte). Elk kind zit in één groep. Een groep heeft meerdere kinderen. Teken het ER-diagram met sleutels.

2. Lees je lijn voor in twee zinnen.

3. Wat snap je nog niet helemaal?
