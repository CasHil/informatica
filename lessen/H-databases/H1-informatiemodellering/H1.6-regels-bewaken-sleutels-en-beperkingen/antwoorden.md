# Antwoorden H1.6: Sleutels en regels: fouten in een database tegenhouden

Alle meldingen zijn uitgevoerd met `bouw.py` en `sqlite3` (met `PRAGMA foreign_keys = ON`). Een andere SQLite-versie kan een melding iets anders formuleren; de oorzaak is dezelfde.

## Opdracht 1

**a.**

| | wat er gebeurt |
| --- | --- |
| 1 | fout: `UNIQUE constraint failed: leden.lid_id` |
| 2 | gaat goed: het lid zonder naam staat in de tabel |
| 3 | gaat goed: de uitlening van lid 9 staat erin |
| 4 | gaat goed: het lid in klas 5X staat erin |
| 5 | gaat goed, en terecht: het is een gewoon nieuw boek |

De meeste leerlingen voorspellen dat 1 goed gaat en 2 tot en met 4 fout. Dat is de verrassing: een database zonder regels accepteert veel.

**b.**

- 2: "een lid heeft altijd een naam"
- 3: "een uitlening hoort bij een lid dat bestaat"
- 4: "een lid zit in een klas die bestaat"

Opdracht 5 hoort hier niet bij.

## Opdracht 2

**a.** `CREATE TABLE klassen (klas TEXT NOT NULL PRIMARY KEY, mentor TEXT NOT NULL);` De volgorde `PRIMARY KEY NOT NULL` is ook goed.

**b.**

```sql
INSERT INTO klassen (klas, mentor) VALUES ('4H', 'Jansen');
INSERT INTO klassen (klas, mentor) VALUES ('4V', 'De Wit');
```

**c.** `UNIQUE constraint failed: klassen.klas`: klas 4V bestaat al.

**d.** `NOT NULL constraint failed: klassen.klas`.

**e.** Gebruik een klas die nog niet bestaat, bijvoorbeeld `INSERT INTO klassen (klas, mentor) VALUES ('5A', 'Bakker');`. Alleen de mentor aanpassen helpt niet: de klas moet anders zijn.

## Opdracht 3

**a.**

```sql
CREATE TABLE leden (
  lid_id INTEGER PRIMARY KEY,
  naam TEXT NOT NULL,
  klas TEXT NOT NULL REFERENCES klassen(klas)
);
```

**b.**

```sql
INSERT INTO leden (lid_id, naam, klas) VALUES (1, 'Sam', '4H');
INSERT INTO leden (lid_id, naam, klas) VALUES (2, 'Noor', '4V');
INSERT INTO leden (lid_id, naam, klas) VALUES (3, 'Daan', '4H');
```

**c.** `NOT NULL constraint failed: leden.naam`.

**d.** `FOREIGN KEY constraint failed`.

## Opdracht 4

**a.** `CREATE TABLE boeken (boek_id INTEGER PRIMARY KEY, titel TEXT NOT NULL, schrijver TEXT NOT NULL);`

**b.**

```sql
CREATE TABLE uitleningen (
  uitleen_id INTEGER PRIMARY KEY,
  lid_id INTEGER NOT NULL REFERENCES leden(lid_id),
  boek_id INTEGER NOT NULL REFERENCES boeken(boek_id),
  datum TEXT NOT NULL
);
```

**c.** `klassen`, `leden` en `boeken`: een uitlening verwijst naar een lid en een boek, en een lid verwijst naar een klas. Reken `leden` en `boeken` ook goed: daar verwijst de uitlening zelf naar. SQLite laat je `uitleningen` wel eerder maken, maar een `INSERT` geeft dan `no such table: main.leden`. Andere databases eisen de volgorde al bij `CREATE TABLE`. Maak dus eerst de tabellen waarnaar verwezen wordt.

## Opdracht 5

**a.** klassen: 3 (4H, 4V en de klas uit opdracht 2e; 2 als je die opdracht niet hebt getypt), leden: 5, boeken: 5, uitleningen: 10.

**b.**

| opdracht | melding | regel |
| --- | --- | --- |
| uitlening van lid 9 | `FOREIGN KEY constraint failed` | `REFERENCES leden(lid_id)`: lid 9 bestaat niet |
| datum `NULL` | `NOT NULL constraint failed: uitleningen.datum` | `NOT NULL` |
| `uitleen_id` 10 bestaat al | `UNIQUE constraint failed: uitleningen.uitleen_id` | `PRIMARY KEY` |

**c.** De database weigert: `FOREIGN KEY constraint failed`. Uitleningen 1, 3 en 7 verwijzen nog naar boek 1.

**d.** Eerst die uitleningen weggooien, of ze naar een ander boek laten verwijzen. Een boek zonder uitleningen kan wel meteen weg.

## Opdracht 6 (vwo)

**a.** Ja: er staan twee rijen met een lege `code`. SQLite weigert bij een `TEXT PRIMARY KEY` geen `NULL`. Dat is een eigenaardigheid van SQLite; bij `INTEGER PRIMARY KEY` kan het niet.

**b.** Zet er `NOT NULL` bij: `code TEXT NOT NULL PRIMARY KEY`. Daarom staat dat ook in `klassen`.

**c.** `UNIQUE constraint failed: bezoekers.email`.

**d.** `UNIQUE` bij twee kolommen lukt. Bij `PRIMARY KEY` op twee kolommen meldt SQLite `table "..." has more than one primary key`. Een tabel heeft dus één primaire sleutel, maar meer kolommen kunnen `UNIQUE` zijn. Een `UNIQUE`-kolom mag in SQLite bovendien meer keren leeg zijn, als je er geen `NOT NULL` bij zet.

**e.** `CHECK constraint failed: datum LIKE '____-__-__'`.

**f.** De database accepteert `2026-13-45`: het heeft de goede vorm (tien tekens, streepjes op de goede plek). De regel controleert alleen de vorm, niet of het een echte datum is.

## Opdracht 7

**a.**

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

**b.** `FOREIGN KEY constraint failed`.

**c.** Eerst Zomerfestival (2026-07-04) in `concerten` en Sam (Laan 12) in `bezoekers`, dan het kaartje.

**d.** (extra) Ja. Bijvoorbeeld een bezoeker met een lege tekst als naam: `INSERT INTO bezoekers (bezoeker, adres) VALUES ('', 'Laan 12');`. Dat lukt, want `''` is niet `NULL`. Andere goede voorbeelden: een concert met datum `gisteren`, of twee keer een kaartje voor Sam bij hetzelfde concert. Een goed antwoord noemt ook de regel die ontbreekt, zoals `CHECK` of `UNIQUE`.

## Exit-ticket

1. Doel 1. `CREATE TABLE kaartjes (kaart INTEGER PRIMARY KEY, bezoeker TEXT NOT NULL REFERENCES bezoekers(bezoeker), concert TEXT NOT NULL REFERENCES concerten(concert));` Zonder `NOT NULL` is ook goed, als beide `REFERENCES` kloppen. Veelgemaakte fouten: een `REFERENCES` vergeten, `REFERENCES` bij `kaart`, of `NOT NULL` vóór het type.
2. Doel 2 en 3. Eerst `concerten` en `bezoekers` (in elke volgorde), dan `kaartjes`: het kaartje verwijst naar allebei. Veelgemaakte fouten: `kaartjes` eerst, of `bezoekers` vergeten.
3. Eigen antwoord.

## Controlevragen op de slides

| Moment | Slide | Goed | Uitleg |
| --- | --- | --- | --- |
| Ophaalvraag | 2 | B | `lid_id` in `uitleningen` verwijst naar lid 4 in `leden` |
| 1 | 8 | A | naam, type, dan `NOT NULL` |
| 2 | 10 | D | `lid_id` en `boek_id` verwijzen naar andere tabellen |
| 3 | 12 | C | lid 3 bestaat niet |
| 4 | 14 | B | een verwijzing naar een rij die niet bestaat |
