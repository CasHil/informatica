# Antwoorden H2.4: Eindopdracht, model, database en verantwoording

Alle SQL is uitgevoerd met SQLite 3.53.1 en `PRAGMA foreign_keys = ON` (zoals `bouw.py`). Elke situatie heeft hieronder een uitwerking als maatstaf; de leerling mag een ander model hebben als het klopt.

## Opdracht 1 en 2

**1a.** (T2) Bijna iedereen kiest B. Een goed antwoord noemt de eis uit de situatie ("B zegt wat het café nodig heeft") of de prijs ("B zegt wat het niet kan").

**1b.** (T1) eis: "Het café legt ..."; voordeel: "Dat past ..."; prijs: "Het kost ..."; keuze: "Daarom ...". (In de lopende tekst van de slide staan ze in die volgorde.)

**2.** (T2) Een goed antwoord, als voorbeeld (de leerling mag anders, zolang de vier delen er zijn):

- Eis: het café wil per reparatie de bezoeker en de vrijwilliger kunnen opzoeken en in één keer een document met alles erin tonen.
- Voordeel: een document heeft alles bij elkaar, zonder `JOIN`.
- Prijs: telt het café per vrijwilliger, dan moet het alle documenten doorlopen; verandert de naam van een vrijwilliger, dan staat hij in veel documenten.
- Keuze: tabellen, tenzij het café vooral losse reparatiedossiers wil tonen.

Een antwoord zonder prijs of met een prijs die geen prijs is ("het is minder mooi") is niveau 1.

## De situaties

Niveau van de onderdelen van het werkblad (RTTI): stap 2a (T2), 2b (T2), 2c (T2), stap 3 (T2), stap 4 (T2), stap 5a (T2), 5b (T1), stap 6 onderdeel 1 tot en met 4 (I). Stap 6 onderdeel 5 (terugblik) krijgt geen label.

### Situatie A Padelclub De Smash

Model: `spelers`(speler_id, naam, niveau), `banen`(baan_id, baan, soort), `reserveringen`(reservering_id, speler_id, baan_id, datum). De tussentabel `reserveringen` ligt tussen `spelers` en `banen` (veel-op-veel), met `datum` als eigen gegeven. Verwijzingen: `reserveringen.speler_id` naar `spelers`, `reserveringen.baan_id` naar `banen`. Vwo-regel: `CHECK` op `niveau` met 'beginner', 'gevorderd'.

```sql
CREATE TABLE spelers (
  speler_id INTEGER PRIMARY KEY,
  naam TEXT NOT NULL,
  niveau TEXT NOT NULL
);
CREATE TABLE banen (
  baan_id INTEGER PRIMARY KEY,
  baan TEXT NOT NULL,
  soort TEXT NOT NULL
);
CREATE TABLE reserveringen (
  reservering_id INTEGER PRIMARY KEY,
  speler_id INTEGER NOT NULL REFERENCES spelers(speler_id),
  baan_id INTEGER NOT NULL REFERENCES banen(baan_id),
  datum TEXT NOT NULL
);
```

Rijen (drie, drie en acht):

```sql
INSERT INTO spelers (speler_id, naam, niveau) VALUES (1, 'Sam', 'beginner');
INSERT INTO spelers (speler_id, naam, niveau) VALUES (2, 'Noor', 'gevorderd');
INSERT INTO spelers (speler_id, naam, niveau) VALUES (3, 'Daan', 'beginner');
INSERT INTO banen (baan_id, baan, soort) VALUES (1, 'Baan 1', 'binnen');
INSERT INTO banen (baan_id, baan, soort) VALUES (2, 'Baan 2', 'binnen');
INSERT INTO banen (baan_id, baan, soort) VALUES (3, 'Baan 3', 'buiten');
INSERT INTO reserveringen (reservering_id, speler_id, baan_id, datum) VALUES (1, 1, 1, '2026-12-01');
INSERT INTO reserveringen (reservering_id, speler_id, baan_id, datum) VALUES (2, 1, 2, '2026-12-02');
INSERT INTO reserveringen (reservering_id, speler_id, baan_id, datum) VALUES (3, 2, 3, '2026-12-02');
INSERT INTO reserveringen (reservering_id, speler_id, baan_id, datum) VALUES (4, 3, 1, '2026-12-03');
INSERT INTO reserveringen (reservering_id, speler_id, baan_id, datum) VALUES (5, 1, 3, '2026-12-05');
INSERT INTO reserveringen (reservering_id, speler_id, baan_id, datum) VALUES (6, 2, 1, '2026-12-05');
INSERT INTO reserveringen (reservering_id, speler_id, baan_id, datum) VALUES (7, 3, 3, '2026-12-06');
INSERT INTO reserveringen (reservering_id, speler_id, baan_id, datum) VALUES (8, 1, 1, '2026-12-08');
```

Vraag 1: Hoeveel reserveringen heeft elke speler gemaakt?

```sql
SELECT spelers.naam, COUNT(*)
FROM reserveringen
JOIN spelers ON reserveringen.speler_id = spelers.speler_id
GROUP BY spelers.naam;
```

```
naam  COUNT(*)
----  --------
Daan  2
Noor  2
Sam   4
(3 rijen)
```

Vraag 2: Hoeveel reserveringen heeft elke baan?

```sql
SELECT banen.baan, COUNT(*)
FROM reserveringen
JOIN banen ON reserveringen.baan_id = banen.baan_id
GROUP BY banen.baan;
```

```
baan    COUNT(*)
------  --------
Baan 1  4
Baan 2  1
Baan 3  3
(3 rijen)
```

Vraag 3: Welke speler reserveerde welke baan, en wanneer?

```sql
SELECT spelers.naam, banen.baan, reserveringen.datum
FROM reserveringen
JOIN spelers ON reserveringen.speler_id = spelers.speler_id
JOIN banen ON reserveringen.baan_id = banen.baan_id;
```

```
naam  baan    datum
----  ------  ----------
Sam   Baan 1  2026-12-01
Sam   Baan 2  2026-12-02
Noor  Baan 3  2026-12-02
Daan  Baan 1  2026-12-03
Sam   Baan 3  2026-12-05
Noor  Baan 1  2026-12-05
Daan  Baan 3  2026-12-06
Sam   Baan 1  2026-12-08
(8 rijen)
```

Foute rij (verwijzing naar een speler of baan die er niet is): `INSERT INTO reserveringen (reservering_id, speler_id, baan_id, datum) VALUES (99, 9, 1, '2026-12-31');` geeft `Fout: FOREIGN KEY constraint failed`. Een tweede foute rij: een rij zonder datum geeft `NOT NULL constraint failed: reserveringen.datum`.

### Situatie B Dierenopvang Het Zonnehuis

Model: `dieren`(dier_id, naam, soort), `adoptanten`(adoptant_id, naam, woonplaats), `adopties`(adoptie_id, dier_id, adoptant_id, datum). De tussentabel `adopties` ligt tussen `dieren` en `adoptanten` (veel-op-veel), met `datum` als eigen gegeven. Verwijzingen: `adopties.dier_id` naar `dieren`, `adopties.adoptant_id` naar `adoptanten`. Vwo-regel: `CHECK` op `soort` met 'kat', 'hond', 'konijn'.

```sql
CREATE TABLE dieren (
  dier_id INTEGER PRIMARY KEY,
  naam TEXT NOT NULL,
  soort TEXT NOT NULL
);
CREATE TABLE adoptanten (
  adoptant_id INTEGER PRIMARY KEY,
  naam TEXT NOT NULL,
  woonplaats TEXT
);
CREATE TABLE adopties (
  adoptie_id INTEGER PRIMARY KEY,
  dier_id INTEGER NOT NULL REFERENCES dieren(dier_id),
  adoptant_id INTEGER NOT NULL REFERENCES adoptanten(adoptant_id),
  datum TEXT NOT NULL
);
```

Rijen (drie, drie en acht):

```sql
INSERT INTO dieren (dier_id, naam, soort) VALUES (1, 'Fien', 'kat');
INSERT INTO dieren (dier_id, naam, soort) VALUES (2, 'Bram', 'hond');
INSERT INTO dieren (dier_id, naam, soort) VALUES (3, 'Pip', 'konijn');
INSERT INTO adoptanten (adoptant_id, naam, woonplaats) VALUES (1, 'Lotte', 'Utrecht');
INSERT INTO adoptanten (adoptant_id, naam, woonplaats) VALUES (2, 'Ravi', 'Zwolle');
INSERT INTO adoptanten (adoptant_id, naam, woonplaats) VALUES (3, 'Mila', NULL);
INSERT INTO adopties (adoptie_id, dier_id, adoptant_id, datum) VALUES (1, 1, 1, '2026-03-04');
INSERT INTO adopties (adoptie_id, dier_id, adoptant_id, datum) VALUES (2, 2, 1, '2026-03-09');
INSERT INTO adopties (adoptie_id, dier_id, adoptant_id, datum) VALUES (3, 3, 2, '2026-04-11');
INSERT INTO adopties (adoptie_id, dier_id, adoptant_id, datum) VALUES (4, 1, 3, '2026-05-02');
INSERT INTO adopties (adoptie_id, dier_id, adoptant_id, datum) VALUES (5, 2, 2, '2026-06-14');
INSERT INTO adopties (adoptie_id, dier_id, adoptant_id, datum) VALUES (6, 3, 3, '2026-06-20');
INSERT INTO adopties (adoptie_id, dier_id, adoptant_id, datum) VALUES (7, 1, 2, '2026-07-01');
INSERT INTO adopties (adoptie_id, dier_id, adoptant_id, datum) VALUES (8, 2, 3, '2026-08-15');
```

Vraag 1: Hoeveel adopties was er per adoptant?

```sql
SELECT adoptanten.naam, COUNT(*)
FROM adopties
JOIN adoptanten ON adopties.adoptant_id = adoptanten.adoptant_id
GROUP BY adoptanten.naam;
```

```
naam   COUNT(*)
-----  --------
Lotte  2
Mila   3
Ravi   3
(3 rijen)
```

Vraag 2: Hoe vaak is elk dier geadopteerd?

```sql
SELECT dieren.naam, COUNT(*)
FROM adopties
JOIN dieren ON adopties.dier_id = dieren.dier_id
GROUP BY dieren.naam;
```

```
naam  COUNT(*)
----  --------
Bram  3
Fien  3
Pip   2
(3 rijen)
```

Vraag 3: Welk dier ging naar welke adoptant, en wanneer?

```sql
SELECT dieren.naam AS dier, adoptanten.naam AS adoptant, adopties.datum
FROM adopties
JOIN dieren ON adopties.dier_id = dieren.dier_id
JOIN adoptanten ON adopties.adoptant_id = adoptanten.adoptant_id;
```

```
dier  adoptant  datum
----  --------  ----------
Fien  Lotte     2026-03-04
Bram  Lotte     2026-03-09
Pip   Ravi      2026-04-11
Fien  Mila      2026-05-02
Bram  Ravi      2026-06-14
Pip   Mila      2026-06-20
Fien  Ravi      2026-07-01
Bram  Mila      2026-08-15
(8 rijen)
```

Foute rij (verwijzing naar een dier of adoptant die er niet is): `INSERT INTO adopties (adoptie_id, dier_id, adoptant_id, datum) VALUES (99, 9, 1, '2026-12-31');` geeft `Fout: FOREIGN KEY constraint failed`. Een tweede foute rij: een rij zonder datum geeft `NOT NULL constraint failed: adopties.datum`.

### Situatie C Schoolradio

Model: `programmas`(programma_id, titel, thema), `presentatoren`(presentator_id, naam, klas), `uitzendingen`(uitzending_id, programma_id, presentator_id, datum). De tussentabel `uitzendingen` ligt tussen `programmas` en `presentatoren` (veel-op-veel), met `datum` als eigen gegeven. Verwijzingen: `uitzendingen.programma_id` naar `programmas`, `uitzendingen.presentator_id` naar `presentatoren`. Vwo-regel: `CHECK` op `thema` met 'muziek', 'nieuws', 'quiz'.

```sql
CREATE TABLE programmas (
  programma_id INTEGER PRIMARY KEY,
  titel TEXT NOT NULL,
  thema TEXT NOT NULL
);
CREATE TABLE presentatoren (
  presentator_id INTEGER PRIMARY KEY,
  naam TEXT NOT NULL,
  klas TEXT NOT NULL
);
CREATE TABLE uitzendingen (
  uitzending_id INTEGER PRIMARY KEY,
  programma_id INTEGER NOT NULL REFERENCES programmas(programma_id),
  presentator_id INTEGER NOT NULL REFERENCES presentatoren(presentator_id),
  datum TEXT NOT NULL
);
```

Rijen (drie, drie en acht):

```sql
INSERT INTO programmas (programma_id, titel, thema) VALUES (1, 'Pauzemix', 'muziek');
INSERT INTO programmas (programma_id, titel, thema) VALUES (2, 'Nieuws op school', 'nieuws');
INSERT INTO programmas (programma_id, titel, thema) VALUES (3, 'Het Spel van de Week', 'quiz');
INSERT INTO presentatoren (presentator_id, naam, klas) VALUES (1, 'Yara', '4V');
INSERT INTO presentatoren (presentator_id, naam, klas) VALUES (2, 'Daan', '4H');
INSERT INTO presentatoren (presentator_id, naam, klas) VALUES (3, 'Milan', '5V');
INSERT INTO uitzendingen (uitzending_id, programma_id, presentator_id, datum) VALUES (1, 1, 1, '2026-11-02');
INSERT INTO uitzendingen (uitzending_id, programma_id, presentator_id, datum) VALUES (2, 1, 2, '2026-11-09');
INSERT INTO uitzendingen (uitzending_id, programma_id, presentator_id, datum) VALUES (3, 2, 1, '2026-11-03');
INSERT INTO uitzendingen (uitzending_id, programma_id, presentator_id, datum) VALUES (4, 3, 3, '2026-11-04');
INSERT INTO uitzendingen (uitzending_id, programma_id, presentator_id, datum) VALUES (5, 1, 1, '2026-11-16');
INSERT INTO uitzendingen (uitzending_id, programma_id, presentator_id, datum) VALUES (6, 2, 3, '2026-11-10');
INSERT INTO uitzendingen (uitzending_id, programma_id, presentator_id, datum) VALUES (7, 3, 2, '2026-11-11');
INSERT INTO uitzendingen (uitzending_id, programma_id, presentator_id, datum) VALUES (8, 1, 2, '2026-11-23');
```

Vraag 1: Hoeveel keer is elk programma uitgezonden?

```sql
SELECT programmas.titel, COUNT(*)
FROM uitzendingen
JOIN programmas ON uitzendingen.programma_id = programmas.programma_id
GROUP BY programmas.titel;
```

```
titel                 COUNT(*)
--------------------  --------
Het Spel van de Week  2
Nieuws op school      2
Pauzemix              4
(3 rijen)
```

Vraag 2: Hoeveel keer heeft elke presentator gepresenteerd?

```sql
SELECT presentatoren.naam, COUNT(*)
FROM uitzendingen
JOIN presentatoren ON uitzendingen.presentator_id = presentatoren.presentator_id
GROUP BY presentatoren.naam;
```

```
naam   COUNT(*)
-----  --------
Daan   3
Milan  2
Yara   3
(3 rijen)
```

Vraag 3: Welke presentator deed welk programma, en wanneer?

```sql
SELECT programmas.titel, presentatoren.naam, uitzendingen.datum
FROM uitzendingen
JOIN programmas ON uitzendingen.programma_id = programmas.programma_id
JOIN presentatoren ON uitzendingen.presentator_id = presentatoren.presentator_id;
```

```
titel                 naam   datum
--------------------  -----  ----------
Pauzemix              Yara   2026-11-02
Pauzemix              Daan   2026-11-09
Nieuws op school      Yara   2026-11-03
Het Spel van de Week  Milan  2026-11-04
Pauzemix              Yara   2026-11-16
Nieuws op school      Milan  2026-11-10
Het Spel van de Week  Daan   2026-11-11
Pauzemix              Daan   2026-11-23
(8 rijen)
```

Foute rij (verwijzing naar een programma of presentator die er niet is): `INSERT INTO uitzendingen (uitzending_id, programma_id, presentator_id, datum) VALUES (99, 9, 1, '2026-12-31');` geeft `Fout: FOREIGN KEY constraint failed`. Een tweede foute rij: een rij zonder datum geeft `NOT NULL constraint failed: uitzendingen.datum`.

### Situatie D Boekenruilkast

Model: `boeken`(boek_id, titel, genre), `ruilers`(ruiler_id, naam, wijk), `ruilen`(ruil_id, boek_id, ruiler_id, datum). De tussentabel `ruilen` ligt tussen `boeken` en `ruilers` (veel-op-veel), met `datum` als eigen gegeven. Verwijzingen: `ruilen.boek_id` naar `boeken`, `ruilen.ruiler_id` naar `ruilers`. Vwo-regel: `CHECK` op `genre` met 'avontuur', 'thriller'.

```sql
CREATE TABLE boeken (
  boek_id INTEGER PRIMARY KEY,
  titel TEXT NOT NULL,
  genre TEXT NOT NULL
);
CREATE TABLE ruilers (
  ruiler_id INTEGER PRIMARY KEY,
  naam TEXT NOT NULL,
  wijk TEXT
);
CREATE TABLE ruilen (
  ruil_id INTEGER PRIMARY KEY,
  boek_id INTEGER NOT NULL REFERENCES boeken(boek_id),
  ruiler_id INTEGER NOT NULL REFERENCES ruilers(ruiler_id),
  datum TEXT NOT NULL
);
```

Rijen (drie, drie en acht):

```sql
INSERT INTO boeken (boek_id, titel, genre) VALUES (1, 'De Gouden Kaart', 'avontuur');
INSERT INTO boeken (boek_id, titel, genre) VALUES (2, 'Nachtvlucht', 'thriller');
INSERT INTO boeken (boek_id, titel, genre) VALUES (3, 'De Stille Stad', 'thriller');
INSERT INTO ruilers (ruiler_id, naam, wijk) VALUES (1, 'Sam', 'Noord');
INSERT INTO ruilers (ruiler_id, naam, wijk) VALUES (2, 'Noor', 'Zuid');
INSERT INTO ruilers (ruiler_id, naam, wijk) VALUES (3, 'Ravi', NULL);
INSERT INTO ruilen (ruil_id, boek_id, ruiler_id, datum) VALUES (1, 1, 1, '2026-10-03');
INSERT INTO ruilen (ruil_id, boek_id, ruiler_id, datum) VALUES (2, 1, 2, '2026-10-10');
INSERT INTO ruilen (ruil_id, boek_id, ruiler_id, datum) VALUES (3, 2, 3, '2026-10-10');
INSERT INTO ruilen (ruil_id, boek_id, ruiler_id, datum) VALUES (4, 3, 1, '2026-10-17');
INSERT INTO ruilen (ruil_id, boek_id, ruiler_id, datum) VALUES (5, 2, 2, '2026-10-24');
INSERT INTO ruilen (ruil_id, boek_id, ruiler_id, datum) VALUES (6, 3, 3, '2026-10-24');
INSERT INTO ruilen (ruil_id, boek_id, ruiler_id, datum) VALUES (7, 1, 3, '2026-11-07');
INSERT INTO ruilen (ruil_id, boek_id, ruiler_id, datum) VALUES (8, 2, 1, '2026-11-14');
```

Vraag 1: Hoeveel boeken heeft elke ruiler meegenomen of gebracht?

```sql
SELECT ruilers.naam, COUNT(*)
FROM ruilen
JOIN ruilers ON ruilen.ruiler_id = ruilers.ruiler_id
GROUP BY ruilers.naam;
```

```
naam  COUNT(*)
----  --------
Noor  2
Ravi  3
Sam   3
(3 rijen)
```

Vraag 2: Hoe vaak is elk boek geruild?

```sql
SELECT boeken.titel, COUNT(*)
FROM ruilen
JOIN boeken ON ruilen.boek_id = boeken.boek_id
GROUP BY boeken.titel;
```

```
titel            COUNT(*)
---------------  --------
De Gouden Kaart  3
De Stille Stad   2
Nachtvlucht      3
(3 rijen)
```

Vraag 3: Welk boek ging naar welke ruiler, en wanneer?

```sql
SELECT boeken.titel, ruilers.naam, ruilen.datum
FROM ruilen
JOIN boeken ON ruilen.boek_id = boeken.boek_id
JOIN ruilers ON ruilen.ruiler_id = ruilers.ruiler_id;
```

```
titel            naam  datum
---------------  ----  ----------
De Gouden Kaart  Sam   2026-10-03
De Gouden Kaart  Noor  2026-10-10
Nachtvlucht      Ravi  2026-10-10
De Stille Stad   Sam   2026-10-17
Nachtvlucht      Noor  2026-10-24
De Stille Stad   Ravi  2026-10-24
De Gouden Kaart  Ravi  2026-11-07
Nachtvlucht      Sam   2026-11-14
(8 rijen)
```

Foute rij (verwijzing naar een boek of ruiler die er niet is): `INSERT INTO ruilen (ruil_id, boek_id, ruiler_id, datum) VALUES (99, 9, 1, '2026-12-31');` geeft `Fout: FOREIGN KEY constraint failed`. Een tweede foute rij: een rij zonder datum geeft `NOT NULL constraint failed: ruilen.datum`.


**De vierde tabel (vwo).** De leerling bedenkt zelf een één-op-veel verband en keurt het met mij. Voorbeelden: A `locaties`(locatie_id, naam) met `banen.locatie_id`; B `hokken`(hok_id, naam) met `dieren.hok_id`; C `studios`(studio_id, naam) met `uitzendingen.studio_id`; D `kasten`(kast_id, plek) met `ruilen.kast_id`. De verwijzing staat aan de N-kant; het verhaal blijft kloppen en de drie vragen veranderen niet.

## De afweging: een voorbeeld per situatie

Alleen als maatstaf: de leerling schrijft hem in eigen woorden en met de eigen situatie.

| Situatie | Eis | Voordeel | Prijs | Keuze |
| --- | --- | --- | --- | --- |
| A Padelclub | tellen per speler en per baan | tabellen: `COUNT` en `GROUP BY` | een document per speler: een baan wijzigen betekent alle documenten aanpassen | tabellen |
| B Dierenopvang | per dier alles in één overzicht tonen, met wisselende gegevens per soort | documenten: konijnen en honden hebben andere velden | tellen en regels (een adoptie hoort bij een bestaand dier) zijn lastiger | tabellen voor de kern, documenten voor aanvullende dierfiches (hybride) |
| C Schoolradio | welke presentatoren met elkaar werkten | graaf: lijnen tussen presentatoren en programma's | tellen per programma is lastiger | tabellen, graaf als de netwerkvraag hoofdvraag wordt |
| D Boekenruilkast | wie ruilde met wie via welk boek | graaf | tellen en regels | tabellen |

Niveau 3 voegt toe wanneer de leerling anders zou kiezen: "als de club een open boekenlijst met allerlei eigenschappen krijgt, kies ik documenten".

## Het beoordelingsmodel

De niveaus staan in het werkblad ("De beoordeling"). Hier staat hoe ik ze toepas.

| # | Onderdeel | Eindterm | Weging | Waar ik het zie |
| --- | --- | --- | --- | --- |
| 1 | Model | H1 | 20 | tekening, mijlpaal 1, paden van de vragen |
| 2 | Tabellen en geen dubbele gegevens | H1 | 15 | stap 3, `tabellen.sql`, verantwoording 2 |
| 3 | Database met regels | H1 | 20 | `tabellen.sql`, uitvoer van stap 4 |
| 4 | Vragen en foute rijen | H1 | 15 | stap 5 |
| 5 | Afweging tussen paradigma's | H2 | 20 | verantwoording 4 |
| 6 | Verantwoording en eigen werk | H1, H2 | 10 | verantwoording 1, 3 en 5, het logboek, de regelvragen |
| | **Totaal** | | **100** | |

**Havo en vwo.** Het model is hetzelfde; het verschil zit in de eisen van stap 4 (vier tabellen en een `CHECK` voor vwo) en in onderdeel 5 (vwo wijst twee paradigma's af of aan, havo één).

**Het cijfer.** Punten per onderdeel = weging × niveau : 3. Het cijfer = 1 + 9 × (totaal : 100), afgerond op één decimaal. Alles op niveau 1 is 4,0; alles op niveau 2 is 7,0; alles op niveau 3 is 10,0. De grens voor een 5,5 ligt bij 50 punten.

**Voorbeeld.** Niveaus 2, 2, 3, 2, 1, 2 geven 13,3 + 10 + 20 + 10 + 6,7 + 6,7 = 66,7 punten. Het cijfer is 1 + 9 × 0,667 = 7,0. Wie de database goed maakt maar de afweging overslaat (onderdeel 5 niveau 0, rest 3): 80 punten, cijfer 8,2; het onderdeel telt 20 van de 100 en dat zeg ik bij slide 9.

**Voorwaarden.**

- Wie een database niet kan uitleggen bij twee gevraagde regels, krijgt eerst een gesprek en nog geen cijfer. Wat de leerling daarna niet kan uitleggen, telt niet mee bij onderdeel 2, 3 en 4.
- Niet op tijd ingeleverd: wat er is, wordt beoordeeld; verder gelden de regels van de school.
- De opdracht is individueel; samenwerken bij het begrijpen mag, het eigen werk niet delen. Twee bijna gelijke inleveringen zijn reden voor een gesprek met beide leerlingen.
- Of de school een PTA-eis heeft voor de weging van deze opdracht, zoek ik vooraf op (nakijken: examenreglement en PTA).

## Eigen werk en AI-hulp

Dezelfde afspraak als in het practicum van D1.22 tot en met D1.25: de keuze en de handleiding staan in de [antwoorden van D1.25](../../../D-programmeren/D1-ontwikkelen/D1.25-practicum-afronden/antwoorden.md). Voor deze opdracht gelden bovendien:

- **Signalen:** een database met veel meer tabellen of regels dan de les gaf (triggers, views, `ALTER TABLE`); een afweging die over alle paradigma's tegelijk een algemeen verhaal vertelt zonder de eigen situatie; een verantwoording zonder de foute rijen van stap 5.
- **Het gesprek (3 minuten, steekproef van ongeveer een op de vier leerlingen en bij elke twijfel):** (1) "Laat de database één foute rij weigeren en zeg welke regel hem tegenhield." (2) "Wijs in je model de tussentabel aan en zeg waarom hij nodig is." (3) "Wat verandert in je afweging als je situatie groeit?" Op niveau als de leerling het in eigen woorden zegt en de uitvoer klopt.

## Exit-ticket

1. (T2) Doel 1. De tabel met twee verwijzingen, met als reden het veel-op-veel verband en de eigen gegevens (bijvoorbeeld `reserveringen` tussen `spelers` en `banen`, met een datum). Veelgemaakte fouten: een tabel met alleen eigen gegevens noemen, of de tabel met de meeste kolommen.
2. (T2) Doel 2. Eén zin uit de eigen situatie, zoals "De club telt reserveringen per baan". Veelgemaakte fouten: een kenmerk van het paradigma ("tabellen zijn handig") en een keuze in plaats van een eis ("ik kies tabellen").
3. Doel 3. Geen label: een onderdeel uit de beoordeling van het werkblad met één actie voor thuis. Veelgemaakte fout: "alles" of een onderdeel zonder actie.

## Wat ik na de les doe

- De briefjes sorteren op vraag 1 (tussentabel) en 3 (zwakste onderdeel). Een leerling die vraag 1 niet kan, heeft het model niet begrepen: vóór het inleveren een gesprek van twee minuten.
- De inleverlijst (stap 7) naast de planning leggen: wie na twee dagen mijlpaal 2 niet heeft, vraagt hulp.
