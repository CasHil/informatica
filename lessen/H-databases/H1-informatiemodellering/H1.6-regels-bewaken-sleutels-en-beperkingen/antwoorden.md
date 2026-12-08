# Antwoorden H1.6: Regels bewaken

Alle meldingen en uitkomsten zijn uitgevoerd met `bouw.py` en `sqlite3` (SQLite 3.53.1, `PRAGMA foreign_keys = ON`). De tekst van de meldingen kan in een andere SQLite-versie iets verschillen; de oorzaak is gelijk.

## Opdracht 1

**a.** (T1)

| | voorspelling (goed antwoord) | wat gebeurt er |
| --- | --- | --- |
| 1 | fout | `UNIQUE constraint failed: leden.lid_id` |
| 2 | gaat goed | het lid zonder naam staat in de tabel |
| 3 | gaat goed | de uitlening van lid 9 staat erin |
| 4 | gaat goed | het lid in klas 5X staat erin |
| 5 | gaat goed | terecht: dit is een goed boek |

De meeste leerlingen voorspellen 1 goed en 2 tot en met 4 fout. Dat is het verrassende: een database zonder regels is slapper dan je denkt.

**b.** (T2) Opdracht 2: "een lid heeft altijd een naam" (de kolom mag niet leeg zijn: `NOT NULL`). Opdracht 3: "een uitlening hoort bij een lid dat bestaat" (`REFERENCES`). Opdracht 4: "een lid zit in een klas die bestaat" (`REFERENCES`). Opdracht 5 hoort niet bij deze lijst.

## Opdracht 2

**a.** (T1) `CREATE TABLE klassen (klas TEXT NOT NULL PRIMARY KEY, mentor TEXT NOT NULL);` (volgorde `NOT NULL PRIMARY KEY` of `PRIMARY KEY NOT NULL` mag).

**b.** (T1)

```sql
INSERT INTO klassen (klas, mentor) VALUES ('4H', 'Jansen');
INSERT INTO klassen (klas, mentor) VALUES ('4V', 'De Wit');
```

**c.** (T1) `UNIQUE constraint failed: klassen.klas`: de sleutel komt al voor.

**d.** (T1) `NOT NULL constraint failed: klassen.klas`.

## Opdracht 3

**a.** (T1)

```sql
CREATE TABLE leden (
  lid_id INTEGER PRIMARY KEY,
  naam TEXT NOT NULL,
  klas TEXT NOT NULL REFERENCES klassen(klas)
);
```

**b.** (T1)

```sql
INSERT INTO leden (lid_id, naam, klas) VALUES (1, 'Sam', '4H');
INSERT INTO leden (lid_id, naam, klas) VALUES (2, 'Noor', '4V');
INSERT INTO leden (lid_id, naam, klas) VALUES (3, 'Daan', '4H');
```

**c.** (T1) Een lid zonder naam: `NOT NULL constraint failed: leden.naam`. Een lid in klas 5X: `FOREIGN KEY constraint failed`.

## Opdracht 4

**a.** (T1) `CREATE TABLE boeken (boek_id INTEGER PRIMARY KEY, titel TEXT NOT NULL, schrijver TEXT NOT NULL);`

**b.** (T2)

```sql
CREATE TABLE uitleningen (
  uitleen_id INTEGER PRIMARY KEY,
  lid_id INTEGER NOT NULL REFERENCES leden(lid_id),
  boek_id INTEGER NOT NULL REFERENCES boeken(boek_id),
  datum TEXT NOT NULL
);
```

**c.** (T2) `leden` en `boeken`: een uitlening mag alleen naar een bestaand lid en boek wijzen. In SQLite mag `CREATE TABLE uitleningen` ook eerder, maar een `INSERT` met een verwijzing naar een tabel die niet bestaat, geeft `no such table: main.leden`. Andere databases eisen de volgorde al bij `CREATE TABLE`. Het verstandige antwoord: eerst de tabellen waarnaar verwezen wordt.

## Opdracht 5

**a.** (R) klassen: 2, leden: 5, boeken: 5, uitleningen: 10.

**b.** (T2)

| opdracht | melding | regel |
| --- | --- | --- |
| uitlening van lid 9 | `FOREIGN KEY constraint failed` | lid 9 bestaat niet: `REFERENCES leden(lid_id)` |
| datum `NULL` | `NOT NULL constraint failed: uitleningen.datum` | `NOT NULL` |
| uitleen_id 10 bestaat al | `UNIQUE constraint failed: uitleningen.uitleen_id` | `PRIMARY KEY` |

Een leerling die als derde bij `PRIMARY KEY` zegt "dubbele sleutel" heeft het goed.

**c.** (I) `FOREIGN KEY constraint failed`. Er wijzen nog uitleningen naar boek 1 (uitleningen 1, 3 en 7). Je moet eerst die uitleningen weggooien (of laten wijzen naar een ander boek); dan kan het boek weg. Een boek zonder uitleningen (bijvoorbeeld een nieuw boek 6) kan wel zomaar worden weggegooid.

## Opdracht 6 (vwo)

**a.** (I) Het gaat goed: er staan twee rijen met `code` leeg, want SQLite weigert bij een `TEXT PRIMARY KEY` geen lege waarde (een eigenaardigheid van SQLite die om historische redenen bleef; bij `INTEGER PRIMARY KEY` kan het niet). Een sleutel die leeg mag zijn, is geen goede sleutel. Voorkom het met `NOT NULL` erbij: `code TEXT NOT NULL PRIMARY KEY`. Dat staat daarom in `klassen`.

**b.** (T2) `UNIQUE constraint failed: bezoekers.email`. Hetzelfde soort fout als bij `PRIMARY KEY`. Het verschil: een tabel heeft één primaire sleutel, maar meer kolommen kunnen `UNIQUE` zijn; en een `UNIQUE`-kolom mag in SQLite meer keren leeg zijn (als je geen `NOT NULL` toevoegt).

**c.** (T2) `CHECK constraint failed: datum LIKE '____-__-__'`. De regel controleert alleen de vorm: tien tekens met streepjes op de goede plaats. `2026-13-45` voldoet aan die vorm en wordt dus geaccepteerd, terwijl het geen datum is. Wie strenger wil zijn, moet meer in `CHECK` zetten of de datum in het programma controleren.

## Opdracht 7

**a.** (T2)

```sql
CREATE TABLE concerten (concert TEXT NOT NULL PRIMARY KEY, datum TEXT NOT NULL);
CREATE TABLE bezoekers (bezoeker TEXT NOT NULL PRIMARY KEY, adres TEXT NOT NULL);
CREATE TABLE kaartjes (
  kaart INTEGER PRIMARY KEY,
  bezoeker TEXT NOT NULL REFERENCES bezoekers(bezoeker),
  concert TEXT NOT NULL REFERENCES concerten(concert)
);
```

`concerten` en `bezoekers` mogen in elke volgorde, maar vóór `kaartjes`.

**b.** (I) `FOREIGN KEY constraint failed`. Eerst `INSERT` in `concerten` (Zomerfestival, 2026-07-04) en in `bezoekers` (Sam, Laan 12), dan het kaartje.

## Exit-ticket

1. (T1) Doel 1. `CREATE TABLE kaartjes (kaart INTEGER PRIMARY KEY, bezoeker TEXT NOT NULL REFERENCES bezoekers(bezoeker), concert TEXT NOT NULL REFERENCES concerten(concert));` Goed ook zonder `NOT NULL`, als beide `REFERENCES` kloppen. Veelgemaakte fouten: een `REFERENCES` vergeten (het kaartje wijst dan nergens naar), `REFERENCES` op de verkeerde kolom (`kaart`), of `NOT NULL` voor het type zetten.
2. (T2) Doel 3 en 2. Eerst `concerten` en `bezoekers` (in elke volgorde), dan `kaartjes`: het kaartje wijst naar beide. Veelgemaakte fouten: `kaartjes` eerst (de database weigert, want bezoeker en concert bestaan nog niet), of alleen `concerten` en `kaartjes` noemen en `bezoekers` vergeten.
3. Vrij antwoord.

## Controlevragen op de slides

| Moment | Slide | Goed | Uitleg |
| --- | --- | --- | --- |
| Ophaalvraag | 2 | B | `lid_id` in `uitleningen` wijst naar lid 4 in `leden` |
| 1 | 8 | A | naam, type, dan `NOT NULL` |
| 2 | 10 | D | `lid_id` en `boek_id` wijzen naar andere tabellen |
| 3 | 12 | C | lid 3 bestaat niet |
| 4 | 14 | B | een verwijzing wijst naar een rij die niet bestaat |
