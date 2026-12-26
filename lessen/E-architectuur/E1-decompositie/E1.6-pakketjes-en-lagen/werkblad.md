# Werkblad E1.6: Hoe een bericht over internet reist

Naam: ............................................  Klas: ..............

**Dit leer je.** Je ontdekt hoe een bericht van jouw telefoon bij een andere telefoon komt.

Een bericht gaat in **pakketjes** door het netwerk. Elk pakketje heeft een buitenkant met **Aan**, **Van** en het **stuknummer** ("stuk 2 van 4"). Een **router** is een apparaat dat pakketjes doorstuurt. Onderweg geeft elke router het pakketje door aan een buur. Het netwerk heeft vier lagen:

| laag | wat de laag doet |
| --- | --- |
| **toepassing** | De app maakt het bericht en laat het zien |
| **transport** | Knipt het bericht in stukken, telt ze en vraagt een ontbrekend stuk opnieuw |
| **internet** | Zet Aan en Van op het pakketje en kiest de weg |
| **verbinding** | Brengt het pakketje over wifi of kabel naar de volgende buur |

## Opdracht 1: welke laag is dit?

Schrijf bij elke situatie de laag.

| nr | situatie | laag |
| --- | --- | --- |
| 1 | Je browser laat het bericht zien. | |
| 2 | Stuk 2 wordt opnieuw gevraagd. | |
| 3 | Het pakketje krijgt Aan en Van. | |
| 4 | Een pakketje gaat over wifi naar de router thuis. | |
| 5 | Een bericht van 400 woorden wordt in 10 stukken geknipt. | |
| 6 | Een router kiest welke buur het pakketje krijgt. | |

## Opdracht 2: zet de zin weer in elkaar

Sam stuurt Noor een zin in vijf stukken:

| stuk | inhoud |
| --- | --- |
| 1 | Noor, ik ben laat |
| 2 | want mijn bus |
| 3 | reed niet |
| 4 | maar ik kom |
| 5 | zo snel mogelijk |

Bij Noor komen aan, in deze volgorde: stuk 3, stuk 1, stuk 5, stuk 2. Stuk 4 is onderweg verloren gegaan.

**a.** Welk stuk mist Noor, als ze de stukken op nummer legt? ........

**b.** Wat stuurt Noor terug naar Sam?

..................................................................................................

**c.** Stel dat Noor de zin zonder stuk 4 leest. Wat denkt ze dan dat Sam bedoelt? Waarom is dat een probleem?

..................................................................................................

..................................................................................................

**d.** Schrijf de hele zin op, zoals Noor hem leest als stuk 4 er ook is.

..................................................................................................

## Opdracht 3: de kabel valt uit

Sam zit bij Z, Yara bij O. A tot en met E zijn routers. Dit zijn de verbindingen:

![Het netwerk](figuren/netwerk.svg)

Z-A, Z-B, A-C, B-C, A-D, B-E, C-D, C-E, D-O, E-O

**a.** Noem één weg van Z naar O. ....................................

**b.** De verbinding A-D valt uit. Noem een weg van Z naar O zonder A-D. ....................................

**c.** Is er één verbinding die Yara onbereikbaar maakt als hij uitvalt? Schrijf ja of nee, en hoe je dat hebt gecontroleerd. Hoeveel verbindingen moeten er minstens uitvallen, en welke?

..................................................................................................

**d.** Waarom is het handig dat een pakketje meer dan één weg kan nemen?

..................................................................................................

## Opdracht 4: kleine of grote pakketjes? (vwo)

Een bericht heeft 60 woorden. De buitenkant van elk pakketje neemt evenveel ruimte in als **5 woorden**.

**a.** Vul de tabel in. Rond het percentage af op één decimaal.

| woorden per stuk | aantal pakketjes | woorden over het netwerk, buitenkant meegeteld | deel buitenkant |
| --- | --- | --- | --- |
| 3 | | | |
| 12 | | | |

**b.** Eén pakketje gaat verloren. Hoeveel woorden moeten er opnieuw over het netwerk bij stukken van 3? En bij stukken van 12?

Stukken van 3: ........ Stukken van 12: ........

**c.** Wat is het voordeel van kleine pakketjes, en wat het nadeel? Schrijf het op in twee zinnen.

..................................................................................................

..................................................................................................

## Opdracht 5: knip zelf een zin in stukken

**a.** Bedenk een zin van 15 woorden. Knip hem in vijf stukken van drie woorden. Schrijf op elk stuk een buitenkant: Aan, Van en "stuk … van 5".

**b.** Schud de stukken. Laat iemand thuis de zin in elkaar zetten, zonder dat die de zin kent. Wat op de buitenkant hielp het meest?

..................................................................................................

**c.** Haal één stuk weg en laat het opnieuw doen. Wat zei de ander?

..................................................................................................

## Opdracht 6: bevestigingen (vwo)

Yara stuurt voor elk pakketje dat aankomt een korte bevestiging terug: "stuk 2 ontvangen". Komt er geen bevestiging, dan stuurt Sam dat stuk opnieuw.

**a.** Sam stuurt een bericht van 5 pakketjes en er gaat niets mis. Hoeveel pakketjes en bevestigingen gaan er samen over het netwerk? ........

**b.** De bevestiging van stuk 2 gaat verloren. Wat doet Sam? En wat heeft Yara daardoor twee keer?

..................................................................................................

**c.** Hoe ziet Yara dat ze een stuk dubbel heeft?

..................................................................................................

## Opdracht 7: lagen en een lastig stuk (extra)

> **Andere modellen.** Ons model heeft vier lagen. Zo wordt het TCP/IP-model ook vaak beschreven. In dit vak gebruiken we voor TCP/IP de versie met vijf lagen: die splitst onze laag verbinding in **datalink** (de afspraken tussen twee buren) en **fysiek** (de kabel of het radiosignaal zelf). Het OSI-model heeft zeven lagen.

**a.** Een pakketje gaat over een netwerkkabel. Welke laag hoort bij de kabel zelf in ons model? En in het TCP/IP-model?

.................................................................................................

**b.** Stel dat op elk pakketje alleen "stuk 2" staat, zonder "van 4". Bestaat er een geval waarin Yara niet merkt dat er een stuk mist? Leg uit.

..................................................................................................

**c.** Sam mag maar op één pakketje iets extra's schrijven. Lost dat het probleem op? Wat doet Yara als juist dat pakketje verloren gaat?

..................................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk in de tabel bovenaan. Welke klus lijkt op deze situatie?
- **Opdracht 1, hint 2.** Vraag bij elke situatie: wordt er iets getoond, geknipt, geadresseerd of overgebracht?
- **Opdracht 2, hint 1.** Kijk naar de nummers van de stukken die aankwamen. Welk nummer zie je niet?
- **Opdracht 2, hint 2.** Bij c: lees stuk 1, 2, 3 en 5 achter elkaar. Wat lijkt de bus te doen?
- **Opdracht 3, hint 1.** Begin in de tekening bij Z. Naar welke plekken loopt een lijn?
- **Opdracht 3, hint 2.** Bij c: streep om de beurt één lijn door. Kun je nog van Z naar O?
- **Opdracht 4, hint 1.** Hoeveel stukken van 3 woorden passen in 60 woorden?
- **Opdracht 4, hint 2.** Bij 3 woorden per stuk heb je 20 pakketjes. Elk pakketje krijgt er 5 woorden buitenkant bij.
- **Opdracht 5, hint 1.** Kijk naar de drie dingen die op de buitenkant horen.
- **Opdracht 6, hint 1.** Sam wacht op de bevestiging van stuk 2. Wat weet Sam als die niet komt?
- **Opdracht 7, hint 1.** Bij b: er mist één stuk. Bij welk stuk zie je geen gat in de nummers?
- **Opdracht 7, hint 2.** Stel dat stuk 1, 2 en 3 er zijn. Hoeveel stukken waren het?
