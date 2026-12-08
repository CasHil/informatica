# Werkblad H2.4: Eindopdracht, model, database en verantwoording

Naam: ............................................  Klas: ..............  Inleveren uiterlijk: ..............

Je maakt alleen een database voor een situatie naar keuze, met een verantwoording waarin je tabellen afweegt tegen een ander paradigma. Alle situaties en namen zijn verzonnen. Je werkt met `bouw.py` van H2.3 (`rijen` laad je zelf).

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## De regels over eigen werk

1. Hulp vragen om iets te begrijpen mag altijd: aan de docent, een klasgenoot, je werkbladen van H1 en H2. Of een AI-hulp mag, en waarvoor, zegt de docent: ..................................
2. Code van een ander of van een AI-hulp neem je niet over. Een kort stukje dat je hebt gevonden (hoogstens vijf regels) mag alleen als de bron in je logboek staat.
3. Je moet elke regel van je database kunnen uitleggen. Wat je niet kunt uitleggen, telt niet mee. De docent kan je vragen een regel uit te leggen.

## De planning

Zet bij elke mijlpaal de dag waarop je hem af hebt. Alleen mijlpaal 1 teken ik in de les af; bij de andere plak je het bewijs in je werkblad.

| Mijlpaal | Wat | Bewijs | Af op | Afgetekend |
| --- | --- | --- | --- | --- |
| 1 | Het model | tekening, paden van de vragen | | docent |
| 2 | De database draait | uitvoer van `nieuw`, `@tabellen.sql`, `tabellen` | | jezelf |
| 3 | Vragen en foute rijen | uitvoer van drie vragen, twee foute rijen met melding | | jezelf |
| 4 | De verantwoording | stap 6 ingevuld | | jezelf |

## Opdracht 1: welke uitleg overtuigt?

**a.** Welke uitleg overtuigt jou, A of B? Waarom? ......................................................................

**b.** Zoek in uitleg B de vier delen en schrijf bij elk deel de eerste woorden van de zin.

| deel | begint met |
| --- | --- |
| eis | |
| voordeel | |
| prijs | |
| keuze | |

## Opdracht 2: een afweging maken

Het repaircafé wil de reparaties ook als documenten bewaren: elke reparatie een document met de gegevens van de bezoeker en de vrijwilliger erin. Schrijf één zin per deel.

- **Eis** (wat het café wil weten of doen): .................................................................
- **Voordeel** van documenten voor die eis: .................................................................
- **Prijs** (wat wordt lastiger): .................................................................
- **Keuze** (en wanneer je van mening zou veranderen): .................................................................

## Stap 1: kies een situatie (3 minuten)

Kies een situatie uit de bijlage, of bedenk er zelf een. Een eigen situatie moet door de docent worden goedgekeurd: minstens drie entiteiten, een veel-op-veel verband met een tussentabel, en drie vragen die de database moet beantwoorden. Mijn situatie: ...............................................

## Stap 2: het model (mijlpaal 1, 9 minuten)

**a.** Teken het ER-diagram op een los blad: kaders met attributen en sleutel, lijnen met een werkwoord en een 1 of N bij elk kader.

**b.** De vragentest: schrijf bij elke vraag het pad op en zet een kruisje als het doorloopt.

| vraag | pad | loopt het door? |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |

**c.** Welke tabel is je tussentabel, en tussen welke twee? ...............................................

Afgetekend door de docent: ............

## Stap 3: van model naar tabellen

(schrijven) Schrijf per tabel de kolommen met type en regel. Zet erachter welke tabel moet bestaan voordat je rijen kunt laden.

| tabel | kolom | type | regel (`PRIMARY KEY`, `NOT NULL`, `REFERENCES ...`) |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |

In welke volgorde vul je de rijen? ......................................................................

## Stap 4: de database bouwen (mijlpaal 2)

(schrijven) Wat er in `tabellen.sql` en de rijen moet staan:

| | Havo | Vwo |
| --- | --- | --- |
| Tabellen | drie, met `PRIMARY KEY` en `NOT NULL` waar nodig, en `REFERENCES` bij elke verwijzing | vier (een extra entiteit met een één-op-veel verband, zelf bedacht, bijvoorbeeld een locatie of een begeleider; overleg met de docent) |
| Rijen | 3 in de twee basistabellen, 8 in de tussentabel | idem, en 3 in de vierde tabel |
| Extra regel | niet verplicht | een `CHECK` op een kolom met vaste waarden (bij een kaart: zie de bijlage) |
| Het bestand | draait vanaf nul: `nieuw` en dan `@tabellen.sql` geeft nergens een fout | idem |

Plak hier of in een apart bestand de uitvoer van `nieuw`, `@tabellen.sql` en `tabellen` (of schrijf het aantal tabellen en rijen op): ..................................

## Stap 5: vragen en foute rijen (mijlpaal 3)

**a.** (schrijven) Schrijf de drie vragen als `SELECT`. Vraag 1 en 2 hebben een `JOIN` en `COUNT` met `GROUP BY`; vraag 3 heeft twee `JOIN`s. Schrijf bij elke vraag het pad en het aantal `JOIN`s. Plak de uitvoer.

**b.** (uitleggen) Probeer minstens twee foute rijen. Schrijf op: de rij, de melding, en welke regel hem tegenhield.

| foute rij | melding | regel |
| --- | --- | --- |
| | | |
| | | |

## Stap 6: de verantwoording (mijlpaal 4)

Schrijf in volle zinnen. Gebruik "omdat" en "daarom".

**1. Het model.** Noem twee keuzes die je moest maken (bijvoorbeeld: aan welke kant de verwijzing komt, wat de sleutel is, of iets een kolom of een tabel wordt). Zet bij elke keuze wat de opties waren, wat je koos en waarom.

.........................................................................................................

.........................................................................................................

**2. Geen dubbele gegevens.** Noem één gegeven dat je dubbel had kunnen bewaren en leg uit hoe je model dat voorkomt (H1.4).

.........................................................................................................

**3. Regels.** Noem drie regels in je database en welke fout elke regel voorkomt. Verwijs naar de foute rijen van stap 5.

.........................................................................................................

**4. De afweging.** Wat is de hoofdvraag van je situatie? Gebruik de drie vragen van H2.2 (lijken alle dingen op elkaar, wat gebeurt het vaakst, hoe erg is een tegenspraak). Schrijf dan de vier delen voor het paradigma documenten of graaf (havo: één van de twee, vwo: allebei). Schrijf één rij van je eigen database als document, of een paar knopen met lijnen (zoals in H2.1).

| | documenten | graaf |
| --- | --- | --- |
| Eis uit mijn situatie | | |
| Voordeel | | |
| Prijs | | |
| Keuze en wanneer ik anders zou kiezen | | |

Eén rij van mijn database als document: ..................................................................

**5. Terugblik.** Wat was het lastigst? Wat doe je een volgende keer anders? Noem een moment uit het werk waar je dat hebt geleerd.

.........................................................................................................

## Stap 7: wat je inlevert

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

1. Hoeveel adopties was er per adoptant?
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
3. Welk boek ging naar welke ruiler, en wanneer?

Voor vwo: een `CHECK` op `niveau` (A), `soort` (B), `thema` (C) of `genre` (D).
