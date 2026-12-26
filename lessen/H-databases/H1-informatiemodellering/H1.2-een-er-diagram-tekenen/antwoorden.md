# Antwoorden H1.2: ER-diagram: je database tekenen

## Opdracht 1

**a.** Nee. Sam komt drie keer voor (rij 1, 3 en 4).

**b.** Rij 1 en 4 (Sam, 2009).

**c.** Nog steeds rij 1 en 4 (Sam, 2009, Zeist). Twee leden kunnen dus alles delen.

**d.** Een gegeven bedenken dat voor elk lid anders is, bijvoorbeeld een lidnummer (lid_id) dat de club uitdeelt en dat nooit verandert. Dat is een sleutel.

## Opdracht 2

Het getal staat bij het kader waar je naartoe kijkt.

**a.** Lid (lid_id, naam, geboortejaar) en Team (team_id, naam, trainingsdag). De lijn heet "speelt in". Bij Lid staat N, bij Team staat 1. Zinnen: een lid speelt in één team. Een team heeft veel leden.

**b.** Team (team_id, naam, trainingsdag) en Trainer (trainer_id, naam, diploma). De lijn heet "heeft als trainer". Bij Team staat N, bij Trainer staat 1. Zinnen: een team heeft één trainer. Een trainer traint veel teams.

**c en d.** Film (film_id, titel) en Vertoning (vertoning_id, tijd). De lijn heet bijvoorbeeld "wordt vertoond als". Bij Film staat 1, bij Vertoning staat N. Zinnen: een film heeft veel vertoningen. Een vertoning is van één film.

Veelgemaakte fouten:

- Geen sleutel getekend, of de naam als sleutel genomen terwijl twee dingen dezelfde naam kunnen hebben.
- De getallen bij het verkeerde kader: de leerling zet het getal bij het kader waar de lijn vandaan komt. Laat de twee zinnen voorlezen: de zinnen kloppen dan niet met het verhaal.
- Een lijn zonder werkwoord, of met de naam van de entiteit erop.
- Entiteit in meervoud (Leden), of een exemplaar (Sam) als kader.

## Opdracht 3

**a.** Drie kaders:

| entiteit | attributen | sleutel |
| --- | --- | --- |
| Lid | lid_id, naam, woonplaats | lid_id |
| Boek | boek_id, titel, jaar | boek_id |
| Afdeling | afdeling_id, naam, verdieping | afdeling_id |

Twee lijnen, met de zinnen van **b**:

- Lid en Boek: werkwoord "leent". N bij Lid en N bij Boek (veel-op-veel). Zinnen: een lid leent veel boeken. Een boek wordt door veel leden geleend.
- Afdeling en Boek: werkwoord "bevat" (of "staat in"). 1 bij Afdeling, N bij Boek. Zinnen: een afdeling bevat veel boeken. Een boek staat in één afdeling.

Het gegeven "wanneer is het geleend" staat niet in het verhaal: het hoort bij de combinatie van lid en boek, net als "betaald" bij lid en toernooi. Dat komt in H1.3.

Een andere sleutelnaam (lidnummer, id) is goed, als er een sleutel staat die uniek is.

## Opdracht 4

**a.** Diagram a: een mentor begeleidt veel leerlingen. Een leerling heeft één mentor. Diagram b: een leerling volgt veel vakken. Een vak wordt door veel leerlingen gevolgd. Diagram c: een land heeft veel steden. Een stad hoort bij één land.

**b en c.** De 1 en de N staan omgewisseld. Diagram d zegt: bij één geboorteplaats één persoon, en bij één persoon veel geboorteplaatsen. Goed is: **N** bij Persoon (veel personen bij één plaats) en **1** bij Geboorteplaats (één plaats bij één persoon). Zinnen: een persoon is in één plaats geboren. In een plaats zijn veel personen geboren.

## Opdracht 5

**a.** Poot bij Leerling en poot bij Vak: een veel-op-veel lijn heeft twee poten.

**b.** Streepje bij Mentor, poot bij Leerling.

**c.** Het gegeven bestaat al, je hoeft geen nummer te bedenken, en het is meestal uniek.

**d.** Twee van deze nadelen: een e-mailadres kan veranderen, een lid kan er geen hebben, twee leden (een gezin) kunnen er een delen, en het is een persoonsgegeven dat je dan overal herhaalt. Een sleutel moet uniek zijn, nooit leeg zijn en nooit veranderen.

## Opdracht 6

Eigen antwoord. Controleer vier dingen: elk kader heeft een sleutel, de namen zijn enkelvoud, elke lijn heeft een werkwoord en twee getallen, en de twee zinnen kloppen met de getallen.

## Opdracht 7 (extra)

**a.** (T2) Eén kader Lid (lid_id, naam, geboortejaar) met een lijn van Lid naar Lid, bijvoorbeeld "is maatje van". Aan de kant van het maatje staat 1, aan de kant van de nieuwe leden N. Zinnen: een nieuw lid heeft één maatje. Een maatje helpt veel nieuwe leden.

**b.** (I) Ja, de tekening verbiedt dat niet: beide uiteinden van de lijn wijzen naar Lid. Je moet er een aparte regel bij afspreken: je maatje is altijd een ander lid.

## Controlemomenten in de les

| Moment | Slide | Goed |
| --- | --- | --- |
| Ophaalvraag | 2 | B (één schrijver, veel boeken) |
| 1 | 7 | D (bedenk een ritnummer) |
| 2 | 10 | A (een klant plaatst veel bestellingen) |
| 3 | 12 | C (de 1 en de N staan omgewisseld) |
| 4 | 13 | B (Film 1, Vertoning N) |

## Exit-ticket

1. Kinderopvang: Kind (kind_id, naam, geboortedatum), Groep (groep_id, naam, ruimte), sleutels onderstreept, lijn met werkwoord (bijvoorbeeld "zit in"), **N** bij Kind en **1** bij Groep. Een andere sleutelnaam is goed. De naam van de groep als sleutel is goed als de leerling zegt dat groepsnamen uniek zijn, maar het nummer is veiliger. Veelgemaakte antwoorden: de N bij het verkeerde kader, een kader zonder sleutel, en een lijn zonder werkwoord.
2. Een kind zit in één groep. Een groep heeft veel kinderen. Veelgemaakte antwoorden: de zinnen omgedraaid (een groep zit in één kind) en alleen de zin voor één kant.
3. Open vraag. Noteer na de les per antwoord het percentage (zie het lesplan); is minder dan 80% goed bij de plek van de getallen, dan doe je aan het begin van H1.3 één diagram hardop met de klas.
