# Werkblad H2.4: Eindopdracht: je eigen database ontwerpen en bouwen

Naam: ............................................  Klas: ..............  Inleveren uiterlijk: ..............

**Dit leer je.** Je ontwerpt en bouwt zelf een database en legt uit waarom je hem zo maakt.

Je maakt in je eentje een database voor een situatie naar keuze. Daarbij schrijf je een verantwoording waarin je tabellen afweegt tegen een ander paradigma. Je werkt met `bouw.py` van het practicum met het repaircafé, en je zet de tabellen en de rijen samen in `tabellen.sql`.

## De regels over eigen werk

1. Hulp vragen om iets te begrijpen mag altijd: aan de docent, een klasgenoot, je eerdere werkbladen over databases. Of een AI-hulp mag, en waarvoor, zegt de docent: ..................................
2. Code van een ander of van een AI-hulp neem je niet over. Een kort stukje dat je hebt gevonden (hoogstens vijf regels) mag alleen als de bron in je logboek staat.
3. Je moet elke regel van je database kunnen uitleggen. Wat je niet kunt uitleggen, telt niet mee. De docent kan je vragen een regel uit te leggen.

## De planning

Schrijf bij elke mijlpaal op welke dag je hem af wilt hebben. Mijlpaal 1 loopt je buur in de les met je na. Bij de andere plak je het bewijs in je werkblad.

| Mijlpaal | Wat | Bewijs | Af op | Afgetekend door |
| --- | --- | --- | --- | --- |
| 1 | Het model (stap 1 en 2) | tekening, paden van de vragen | | je buur |
| 2 | De database draait (stap 3 en 4) | uitvoer van `nieuw`, `@tabellen.sql`, `tabellen` | | jezelf |
| 3 | Vragen en foute rijen (stap 5) | uitvoer van drie vragen, twee foute rijen met melding | | jezelf |
| 4 | De verantwoording (stap 6) | stap 6 ingevuld | | jezelf |

## Opdracht 1: vergelijk twee uitleggen

Doe opdracht 1 en 2 vlak voor stap 6. Ze helpen je bij je eigen afweging. Vwo mag opdracht 1 overslaan.

**A.** "Ik kies een relationele database, want dat is het makkelijkst. Een documentdatabase is slechter."

**B.** "Het café legt van elke reparatie dezelfde zes gegevens vast en telt per vrijwilliger. Dat past op vaste kolommen. Wil het later foto's per reparatie, dan past dat slecht. Daarom tabellen, en foto's naast de tabellen."

**a.** Welke uitleg overtuigt jou, A of B? Leg uit waarom.

.........................................................................................................

**b.** Een afweging heeft vier delen: eis, voordeel, prijs en keuze. Schrijf bij elk deel de eerste woorden van de zin in uitleg B.

| deel | begint met |
| --- | --- |
| eis | |
| voordeel | |
| prijs | |
| keuze | |

## Opdracht 2: schrijf een afweging

Het repaircafé overweegt de reparaties als documenten te bewaren: elke reparatie een document met de gegevens van de bezoeker en de vrijwilliger erin. Schrijf voor documenten één zin per deel.

- **Eis** (wat het café wil weten of doen): .................................................................
- **Voordeel** van documenten voor die eis: .................................................................
- **Prijs** (wat wordt lastiger): .................................................................
- **Keuze** (en wanneer je van mening zou veranderen): .................................................................

## Stap 1: kies een situatie (3 minuten)

Kies een situatie uit de bijlage, of bedenk er zelf een. Een eigen situatie keurt de docent eerst goed. Ze heeft minstens drie entiteiten, een veel-op-veel verband met een tussentabel, en drie vragen die de database moet beantwoorden.

Mijn situatie: ...............................................

## Stap 2: het model (mijlpaal 1, 9 minuten)

**a.** Teken het ER-diagram op een los blad: kaders met attributen en sleutel, lijnen met een werkwoord en een 1 of N bij elk kader.

**b.** Doe de vragentest. Schrijf bij elke vraag het pad op, en zet een kruisje als het pad doorloopt.

| vraag | pad | loopt het door? |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |

**c.** Welke tabel is je tussentabel, en tussen welke twee tabellen ligt hij?

.........................................................................................................

> **Mijlpaal 1 is af als** elke entiteit een sleutel heeft, elke lijn een 1 en een N op de goede plek, de tussentabel eigen gegevens heeft (zoals een datum) en alle drie de paden doorlopen. Je buur loopt deze punten met je na en zet een paraaf.

Paraaf van je buur: ............

Zet een foto van je model in de leeromgeving vóór je weggaat. Je hoort vóór je thuis gaat bouwen of je verder kunt.

## Stap 3: zet het model om in tabellen

**a.** Schrijf per tabel de kolommen op, met type en regel.

| tabel | kolom | type | regel (`PRIMARY KEY`, `NOT NULL`, `REFERENCES ...`) |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |

**b.** In welke volgorde vul je de rijen?

.........................................................................................................

## Stap 4: bouw de database (mijlpaal 2)

**a.** Schrijf `tabellen.sql`, met de tabellen en de rijen, en sla het op in de map van `bouw.py`. Dit moet erin staan:

| | Havo | Vwo |
| --- | --- | --- |
| Tabellen | drie, met `PRIMARY KEY` en `NOT NULL` waar nodig, en `REFERENCES` bij elke verwijzing | vier (een extra entiteit met een één-op-veel verband, zelf bedacht, bijvoorbeeld een locatie of een begeleider; overleg met de docent) |
| Rijen | 3 rijen in elk van de twee andere tabellen, 8 in de tussentabel | idem, en 3 in de vierde tabel |
| Extra regel | niet verplicht | een `CHECK` op een kolom met vaste waarden (zoals bij het repaircafé, opdracht 6; welke kolom staat in de bijlage) |
| Het bestand | draait vanaf nul: `nieuw` en dan `@tabellen.sql` geeft nergens een fout | idem |

SQL op papier telt niet mee voor onderdeel 3 en 4. Heb je thuis geen computer? Werk dan op school.

**b.** Typ in `bouw.py` `nieuw`, `@tabellen.sql` en `tabellen`. Plak de uitvoer hier of in een apart bestand, of schrijf het aantal tabellen en rijen op.

.........................................................................................................

## Stap 5: test met vragen en foute rijen (mijlpaal 3)

**a.** Schrijf de drie vragen als `SELECT`. Vraag 1 en 2 hebben een `JOIN` en `COUNT` met `GROUP BY`; vraag 3 heeft twee `JOIN`s. Zet bij elke vraag het pad en het aantal `JOIN`s, en plak de uitvoer.

**b.** Probeer minstens twee foute rijen. Schrijf de rij, de melding en de regel die hem tegenhield op.

| foute rij | melding | regel |
| --- | --- | --- |
| | | |
| | | |

## Stap 6: schrijf de verantwoording (mijlpaal 4)

Schrijf in hele zinnen. Gebruik "omdat" en "daarom".

**1. Het model.** Noem twee keuzes die je moest maken, bijvoorbeeld aan welke kant de verwijzing komt, wat de sleutel is, of iets een kolom of een tabel wordt. Schrijf bij elke keuze de opties op, wat je koos en waarom.

.........................................................................................................

.........................................................................................................

**2. Geen dubbele gegevens.** Noem één gegeven dat je dubbel had kunnen bewaren en leg uit hoe je model dat voorkomt (zoals in de les over dubbele gegevens).

.........................................................................................................

**3. Regels.** Noem drie regels in je database en welke fout elke regel voorkomt. Verwijs naar de foute rijen van stap 5.

.........................................................................................................

**4. De afweging.** Beantwoord eerst de drie vragen om een vorm te kiezen (uit de les over welk paradigma past) voor je situatie: hebben alle dingen dezelfde vakjes, wat gebeurt het vaakst, en hoe erg is een tegenspraak? Vul daarna de vier delen in voor documenten of voor een graaf. Havo kiest er één, vwo doet allebei.

.........................................................................................................

| | documenten | graaf |
| --- | --- | --- |
| Eis uit mijn situatie | | |
| Voordeel | | |
| Prijs | | |
| Keuze en wanneer ik anders zou kiezen | | |

Schrijf één rij van je database als document, of als een paar knopen met lijnen (zoals in de les over documenten en grafen).

.........................................................................................................

**5. Terugblik.** Wat was het lastigst, en wat doe je een volgende keer anders? Noem het moment in je werk waarop je dat merkte.

.........................................................................................................

**6. (extra)** Bestaat er een vraag over je situatie die geen enkele `SELECT` op je database kan beantwoorden? Schrijf er een op. Zeg wat je aan het model moet toevoegen.

.........................................................................................................

## Stap 7: controleer wat je inlevert

| | Klopt |
| --- | --- |
| Het model (foto of scan), met de paden van de vragen | |
| `tabellen.sql` met alle tabellen en rijen; `nieuw` en `@tabellen.sql` geeft geen fout | |
| De uitvoer van de drie vragen en van de foute rijen | |
| De verantwoording (stap 6) | |
| Het logboek: wat ik heb gedaan, en hulp of bronnen die ik heb gebruikt | |

Logboek: ............................................................................................

Verklaring: dit heb ik zelf gemaakt. Wat ik van anderen of van een AI-hulp heb gebruikt, staat in mijn logboek. Ik kan elke regel van mijn database uitleggen.

Handtekening: ............................................  Datum: ..............

## De beoordeling

Zes onderdelen, met een weging. Per onderdeel een niveau: 0 nog niet, 1 begin, 2 op niveau, 3 sterk. Alles op niveau 2 is een 7,0. De afweging telt even zwaar als de database.

| Onderdeel | 0 Nog niet | 1 Begin | 2 Op niveau | 3 Sterk |
| --- | --- | --- | --- | --- |
| **1 Model** (20) | Geen model, of het past niet bij de situatie | Entiteiten en attributen, maar sleutels of 1 en N ontbreken of staan verkeerd | Alle entiteiten met sleutel, 1 en N goed, de tussentabel herkend met eigen gegevens, de drie vragen hebben een pad | Als 2, en de paden staan opgeschreven en een keuze in het model is uitgelegd |
| **2 Tabellen en geen dubbele gegevens** (15) | De tabellen volgen het model niet | Tabellen met sleutels, maar een verwijzing aan de verkeerde kant, of een cel met meer waarden, of een gegeven dubbel | Elk kader een tabel, verwijzing aan de N-kant, tussentabel met twee verwijzingen, geen gegeven dubbel | Als 2, en je wijst in de verantwoording een gegeven aan dat je niet dubbel bewaart en laat zien hoe |
| **3 Database met regels** (20) | De database draait niet | Draait, maar alleen sleutels en geen of weinig rijen | Draait vanaf nul zonder fout, met de eisen van stap 4 voor jouw niveau, rijen in de goede volgorde | Als 2, en havo: een extra regel naar keuze (`CHECK` of `UNIQUE`, zelf uitgezocht en uitgelegd); vwo: een tweede `CHECK` of `UNIQUE`, en je legt uit waarom de vierde tabel nodig is |
| **4 Vragen en foute rijen** (15) | Geen vragen | Minder dan drie vragen werken, of geen foute rij is geprobeerd | Drie vragen werken, vraag 3 met twee `JOIN`s, de uitvoer is erbij; twee foute rijen met melding en regel | Als 2, en bij elke vraag staat het pad, en je hebt een vierde vraag van jezelf |
| **5 Afweging tussen paradigma's** (20) | Geen afweging | Een paradigma genoemd, met een voordeel dat niet bij de situatie hoort ("het is makkelijk") | Eis uit je situatie, voordeel én prijs, keuze; havo voor één paradigma naar keuze (documenten of graaf), vwo voor beide; één rij als document (bij graaf: een paar knopen met lijnen) | Als 2, en je zegt wanneer je anders zou kiezen (als de situatie groeit of verandert) |
| **6 Verantwoording en eigen werk** (10) | Leeg, of niet van jou | Algemene zinnen ("het ging goed") | Elk antwoord noemt een keuze en een reden uit je eigen situatie; je legt een gevraagde regel uit | Als 2, en je benoemt een fout in je eigen werk, hoe je hem hebt gevonden en wat je anders doet |

Cijfer: punten per onderdeel is weging maal niveau gedeeld door 3. Cijfer is 1 plus 9 maal (totaal gedeeld door 100).

## Exit-ticket (alleen, op een apart briefje met je naam)

1. Welke tabel is jouw tussentabel, en waarom?
2. Schrijf de eis van je afweging.
3. Welk onderdeel van de beoordeling is nu je zwakste, en wat doe je thuis?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Lees uitleg B zin voor zin. Wat vertelt elke zin je?
- **Opdracht 2, hint 1.** Begin niet bij documenten, maar bij iets wat het café vaak wil weten.
- **Opdracht 2, hint 2.** Bij de prijs: de naam van een vrijwilliger verandert. Op hoeveel plekken staat die?
- **Stap 1, hint 1.** Weet je niet wat je moet kiezen? Kijk welke situatie op het repaircafé lijkt.
- **Stap 2, hint 1.** Onderstreep in je situatie de dingen waarvan iets wordt bewaard.
- **Stap 2, hint 2.** Bij elke lijn: hoeveel van het ene horen bij één van het andere? Kijk daarna andersom.
- **Stap 2, hint 3.** Lees in je situatie de zin met het woord "vaak". Over welke twee dingen gaat die?
- **Stap 3, hint 1.** Elk kader wordt een tabel. Aan welke kant van de lijn staat de N?
- **Stap 4, hint 1.** Krijg je een foutmelding? Lees hem hardop. Welke tabel of kolom noemt hij?
- **Stap 4, hint 2.** Maak eerst één tabel die werkt. Voeg daarna pas de volgende toe.
- **Stap 5, hint 1.** Schrijf eerst het pad op. De tabel met de verwijzingen komt achter `FROM`.
- **Stap 5, hint 2.** Bij een foute rij: maak iets leeg, of verwijs naar iets wat niet bestaat.
- **Stap 6, hint 1.** Gebruik de vier delen uit opdracht 1: eerst wat jouw situatie nodig heeft.

&nbsp;

---

## Bijlage: de situaties

### Situatie A Padelclub De Smash

Padelclub De Smash heeft drie banen, twee binnen en één buiten. Spelers (beginner of gevorderd) reserveren een baan op een datum. Een speler reserveert vaak, en een baan wordt vaak gereserveerd.

De drie vragen:

1. Hoeveel reserveringen heeft elke speler gemaakt?
2. Hoeveel reserveringen heeft elke baan?
3. Welke speler reserveerde welke baan, en wanneer?

### Situatie B Dierenopvang Het Zonnehuis

Dierenopvang Het Zonnehuis bewaart de dieren (naam en soort: kat, hond of konijn) en de mensen die een dier adopteren (naam, en soms de woonplaats). Bij elke adoptie hoort een datum. Een adoptant kan meer dieren adopteren, en een dier kan opnieuw geadopteerd worden als het is teruggebracht.

De drie vragen:

1. Hoeveel adopties waren er per adoptant?
2. Hoe vaak is elk dier geadopteerd?
3. Welk dier ging naar welke adoptant, en wanneer?

### Situatie C Schoolradio

Schoolradio zendt programma's uit (titel en thema: muziek, nieuws of quiz). Presentatoren (naam en klas) presenteren een programma op een datum. Een programma wordt vaak uitgezonden en een presentator doet meer programma's.

De drie vragen:

1. Hoeveel keer is elk programma uitgezonden?
2. Hoeveel keer heeft elke presentator gepresenteerd?
3. Welke presentator deed welk programma, en wanneer?

### Situatie D Boekenruilkast

De Boekenruilkast bewaart boeken (titel en genre) en ruilers (naam, en soms de wijk). Elke keer dat een ruiler een boek brengt of meeneemt, noteert het buurthuis de datum. Een ruiler ruilt vaak en een boek wordt vaak geruild.

De drie vragen:

1. Hoeveel boeken heeft elke ruiler meegenomen of gebracht?
2. Hoe vaak is elk boek geruild?
3. Welk boek is door welke ruiler gebracht of meegenomen, en wanneer?

Voor vwo: een `CHECK` op `niveau` (A), `soort` (B), `thema` (C) of `genre` (D).
