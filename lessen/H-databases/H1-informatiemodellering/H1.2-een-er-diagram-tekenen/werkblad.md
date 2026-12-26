# Werkblad H1.2: ER-diagram: je database tekenen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je tekent wat een database moet bewaren, zo dat iedereen het hetzelfde leest.

Teken met potlood en liniaal.

## Opdracht 1: elk lid precies één keer terugvinden

Smash heeft er nieuwe leden bij. Dit zijn zes leden:

| rij | naam | geboortejaar | woonplaats |
| --- | --- | --- | --- |
| 1 | Sam | 2009 | Zeist |
| 2 | Noor | 2009 | Zeist |
| 3 | Sam | 2010 | Utrecht |
| 4 | Sam | 2009 | Zeist |
| 5 | Yara | 2005 | Zeist |
| 6 | Daan | 1998 | Utrecht |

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

Zo zit Smash in elkaar. Een lid heeft een naam en een geboortejaar, een team een naam en een trainingsdag. Een trainer heeft een naam en een diploma. Elk lid speelt in één team. Elk team heeft één trainer, en een trainer mag meerdere teams hebben.

**a.** Teken Lid en Team: twee kaders met attributen en een onderstreepte sleutel, een lijn met "speelt in", een 1 en een N.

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

**c.** Een film draait meerdere keren. Een vertoning is van één film. Van een film bewaar je de titel, van een vertoning de tijd. Teken dit zelf: twee kaders met sleutel en attributen, een lijn met een werkwoord en de getallen.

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

**a.** Schrijf in je schrift diagram a, b en c elk op in twee zinnen.

**b.** Een persoon is in één plaats geboren. In een plaats kunnen veel personen geboren zijn. Wat klopt er niet aan diagram d?

**c.** Teken diagram d goed in je schrift.

## Opdracht 5: andere notaties en betere sleutels (vwo)

Teken a en b in je schrift.

**a.** Teken de lijn tussen Leerling en Vak uit diagram b van opdracht 4 met een kraaienpoot. Gebruik de poot voor "veel" en een streepje voor "één".

**b.** Teken de lijn tussen Mentor en Leerling uit diagram a van opdracht 4 met een kraaienpoot.

Een lid van Smash heeft een e-mailadres. Je denkt erover dat als sleutel te gebruiken. Schrijf c en d in je schrift.

**c.** Noem één voordeel van het e-mailadres als sleutel.

**d.** Noem twee nadelen.

## Opdracht 6: je eigen situatie

Kies een situatie die je kent (een app, je sportclub, je school, een webwinkel). Teken op een leeg vel een ER-diagram met minstens drie entiteiten. Zet er attributen en sleutels in, geef de lijnen een werkwoord en getallen. Schrijf bij elke lijn de twee zinnen.

## Opdracht 7 (extra): een lijn naar hetzelfde kader

Nieuwe leden van Smash krijgen een maatje. Dat is ook een lid. Elk nieuw lid heeft één maatje. Eén maatje kan meerdere nieuwe leden helpen.

**a.** Teken dit op een leeg vel met alleen het kader Lid. Zet er een werkwoord en getallen bij.

**b.** Mag een lid volgens jouw tekening zijn eigen maatje zijn? Leg uit wat je nog moet afspreken.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Zoek eerst de rijen met Sam. Waarin verschillen ze?
- **Opdracht 1, hint 2.** Twee rijen zijn helemaal gelijk. Hoe zou een vereniging die twee toch uit elkaar houden?
- **Opdracht 2, hint 1.** Stel bij c twee vragen: over één film en over één vertoning.
- **Opdracht 2, hint 2.** Bij één vertoning hoort één film. Waar zet je die 1?
- **Opdracht 3, hint 1.** Van welke drie dingen bewaart de bieb gegevens? Teken eerst die kaders.
- **Opdracht 3, hint 2.** Kies per kader een sleutel, bijvoorbeeld een nummer. Zet er een streep onder.
- **Opdracht 4, hint 1.** Lees a zo: bij één mentor hoort het getal dat bij Leerling staat.
- **Opdracht 4, hint 2.** Bij b: hoeveel geboorteplaatsen heeft één persoon volgens diagram d?
- **Opdracht 5, hint 1.** Kijk bij a naar de getallen van diagram b. Welk teken hoort bij N?
- **Opdracht 5, hint 2.** Bij d: een sleutel is altijd uniek en verandert nooit. Geldt dat ook voor een e-mailadres?
- **Opdracht 6, hint 1.** Denk aan een app die je vaak gebruikt. Over welke soorten dingen bewaart die iets?
- **Opdracht 6, hint 2.** Begin met twee kaders en één lijn. Voeg daarna het derde kader toe.
- **Opdracht 7, hint 1.** Een lijn mag beginnen en eindigen bij hetzelfde kader.
- **Opdracht 7, hint 2.** Teken een lus aan het kader Lid. Zet bij elk uiteinde wie daar staat: maatje of nieuw lid.
