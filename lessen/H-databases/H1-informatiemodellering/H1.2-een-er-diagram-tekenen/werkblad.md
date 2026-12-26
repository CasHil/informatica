# Werkblad H1.2: ER-diagram: je database tekenen

Naam: ............................................  Klas: ..............

Teken met potlood en liniaal.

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

**a.** Je zoekt een lid op met alleen de naam. Welke rijen kun je dan niet uit elkaar houden?

.............................................................................................

**b.** Welke rijen kun je niet uit elkaar houden met naam en geboortejaar samen?

.............................................................................................

**c.** Welke rijen kun je niet uit elkaar houden met alle drie de gegevens?

.............................................................................................

**d.** Wat moet je doen om elk lid altijd precies één keer terug te vinden?

.............................................................................................

## Opdracht 2: samen tekenen

> **Zo teken je een ER-diagram.** Een entiteit is een kader met de naam in enkelvoud. Onder de naam staan de attributen. De sleutel krijgt een streep eronder. Tussen twee kaders staat een lijn met een werkwoord. Bij elk kader staat een 1 of een N: het getal zegt hoeveel van dat kader er horen bij één van het andere kader.

Teken mee met de klas.

**a.** Teken Lid en Team uit het verhaal van Smash (vorige les): twee kaders met attributen en een onderstreepte sleutel, een lijn met "speelt in", een 1 en een N.

Ruimte voor tekening:

|   |   |
| --- | --- |
|   |   |
|   |   |
|   |   |
|   |   |

**b.** Teken Team en Trainer, met sleutels, een werkwoord op de lijn en de getallen.

|   |   |
| --- | --- |
|   |   |
|   |   |
|   |   |
|   |   |

**c.** Een film draait meerdere keren. Een vertoning is van één film. Teken dit zelf: twee kaders met sleutel en attributen, een lijn met een werkwoord en de getallen.

|   |   |
| --- | --- |
|   |   |
|   |   |
|   |   |
|   |   |

**d.** Schrijf je lijn op in twee zinnen.

Zin 1: ...............................................................................

Zin 2: ...............................................................................

## Opdracht 3: bibliotheek De Leeshoek tekenen

De Leeshoek is een bibliotheek. Leden lenen boeken. Van een lid bewaart de bieb de naam en de woonplaats. Van een boek de titel en het jaar van verschijnen. Een lid leent meerdere boeken, en een boek wordt door de jaren heen door meerdere leden geleend. Elk boek staat in één afdeling. Een afdeling heeft meerdere boeken. Van een afdeling bewaart de bieb de naam en de verdieping.

**a.** Teken het ER-diagram op een leeg vel: drie kaders met attributen en een onderstreepte sleutel, twee lijnen met een werkwoord en getallen.

**b.** Schrijf beide lijnen op in twee zinnen.

> **Zo controleer je je diagram.**
>
> - Heeft elk kader een sleutel met een streep eronder?
> - Staat de naam van elke entiteit in enkelvoud?
> - Staat bij elke lijn een werkwoord en bij beide kanten een getal?
> - Staat het getal bij het kader waar je naartoe kijkt?

## Opdracht 4: diagrammen lezen

In deze tekeningen staat het getal bij het kader waar je naartoe kijkt.

```
a.  Mentor  1 --- begeleidt --- N  Leerling
b.  Leerling  N --- volgt --- N  Vak
c.  Land  1 --- heeft --- N  Stad
d.  Persoon  1 --- heeft --- N  Geboorteplaats
```

**a.** Schrijf diagram a, b en c elk op in twee zinnen.

**b.** Een persoon is in één plaats geboren. In een plaats kunnen veel personen geboren zijn. Wat klopt er niet aan diagram d?

**c.** Teken diagram d goed.

## Opdracht 5: andere notaties en betere sleutels (vwo)

**a.** Teken de lijn tussen Leerling en Vak uit diagram b van opdracht 4 met een kraaienpoot. Gebruik de poot voor "veel" en een streepje voor "één".

**b.** Teken de lijn tussen Mentor en Leerling uit diagram a van opdracht 4 met een kraaienpoot.

Een lid van Smash heeft een e-mailadres. Je overweegt dat als sleutel te gebruiken.

**c.** Noem één voordeel van het e-mailadres als sleutel.

**d.** Noem twee nadelen.

## Opdracht 6: je eigen situatie

Kies een situatie die je kent (een app, je sportclub, je school, een webwinkel). Teken een ER-diagram met minstens drie entiteiten. Zet er attributen en sleutels in, geef de lijnen een werkwoord en getallen. Schrijf bij elke lijn de twee zinnen.
