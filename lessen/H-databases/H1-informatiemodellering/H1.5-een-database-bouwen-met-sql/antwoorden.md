# Antwoorden H1.5: Een database bouwen met SQL

Alle antwoorden zijn uitgevoerd met `bouw.py` en `sqlite3`. Een andere SQLite-versie kan een melding iets anders formuleren; de oorzaak is dezelfde.

## Opdracht 1

Bij stappen over de tabel, de kolommen en de soort waarde hoort `CREATE TABLE`. Bij stappen over de rijen hoort `INSERT INTO`.

Een goed blaadje noemt eerst de tabel met zijn kolommen en dan de rijen. Wie de soort waarde vergeet, krijgt bij slide 4 de vraag: "Wat moet de computer weten over `naam`?" Dat is een ontdekking, geen fout.

## Opdracht 2

**a.** `CREATE TABLE klassen (klas TEXT PRIMARY KEY, mentor TEXT);`

**b.** De computer meldt `no such column: Jansen`: tekst zonder aanhalingstekens leest hij als een kolomnaam. De werkende opdracht: `INSERT INTO klassen VALUES ('4H', 'Jansen');`. Veelgemaakte fout: de aanhalingstekens om `'4H'` weghalen in plaats van ze om Jansen te zetten.

**c.**

```sql
INSERT INTO klassen (klas, mentor) VALUES ('4H', 'Jansen');
INSERT INTO klassen (klas, mentor) VALUES ('4V', 'De Wit');
```

**d.** `klassen(klas TEXT (sleutel), mentor TEXT)  2 rijen`

## Opdracht 3

**a.** `CREATE TABLE leden (lid_id INTEGER PRIMARY KEY, naam TEXT, klas TEXT);`

**b.**

```sql
INSERT INTO leden (lid_id, naam, klas) VALUES (1, 'Sam', '4H');
INSERT INTO leden (lid_id, naam, klas) VALUES (2, 'Noor', '4V');
```

**c.** Sam, Daan en Ravi.

Veelgemaakte fouten: een komma na de laatste kolom (`klas TEXT,)` geeft `near ")": syntax error`), geen aanhalingstekens om `'4H'`, of de puntkomma vergeten (`bouw.py` toont dan `...`: typ alsnog de puntkomma).

## Opdracht 4

**a.** `CREATE TABLE boeken (boek_id INTEGER PRIMARY KEY, titel TEXT, schrijver TEXT);`

**b.**

```sql
INSERT INTO boeken (boek_id, titel, schrijver) VALUES (1, 'De Gouden Kaart', 'Mila Vos');
INSERT INTO boeken (boek_id, titel, schrijver) VALUES (2, 'Nachtvlucht', 'Joris Kok');
```

`@boeken_rest.sql` voegt er 3 rijen aan toe, samen 5.

**c.** Nachtvlucht.

## Opdracht 5

**a.** `CREATE TABLE uitleningen (uitleen_id INTEGER PRIMARY KEY, lid_id INTEGER, boek_id INTEGER, datum TEXT);`

**b.** klassen: 2, leden: 5, boeken: 5, uitleningen: 10.

**c.** 10 rijen. Uitlening 4: Noor, De Stille Stad, Tim Ouwens (klas 4V, mentor De Wit, datum 2026-10-05).

**d.** Nee. Alle tien de rijen van de lijst uit H1.4 komen terug, met dezelfde namen, mentoren, titels, schrijvers en data. Het splitsen heeft dus niets gekost.

**e.** Geen fout: de computer meldt `Gedaan.` De database controleert niet of lid 9 bestaat.

**f.** `uitleningen` telt 11 rijen, de zoekopdracht geeft er nog 10.

**g.** Een JOIN houdt alleen rijen over die een partner hebben (C5.4). De uitlening van lid 9 heeft geen partner in `leden` en valt weg. Zo'n fout zie je pas als je telt. In H1.6 leer je de database zo'n rij te weigeren.

## Opdracht 6 (vwo)

**a.** Bij 6 uitleningen staat Bakker (Sam drie keer, Daan twee keer, Ravi één keer). Je hebt 1 rij veranderd: de rij van 4H in `klassen`. In H1.4 waren het er 6.

**b.** Zonder `WHERE` verandert `UPDATE` alle rijen: ook 4V krijgt mentor Bakker. `SELECT * FROM klassen;` toont twee keer Bakker. Controleer bij een `UPDATE` dus altijd de `WHERE`.

**c.** Het gaat goed: de computer meldt `Gedaan.` SQLite zet het getal 5 om in de tekst '5' (`typeof(naam)` is `text`). Een type is in SQLite een voorkeur, geen harde eis. Alleen bij `INTEGER PRIMARY KEY` is tekst een fout (`datatype mismatch`). Regels die echt iets afdwingen, komen in H1.6.

## Opdracht 7

**a.**

```sql
CREATE TABLE concerten (concert TEXT PRIMARY KEY, datum TEXT);
CREATE TABLE bezoekers (bezoeker TEXT PRIMARY KEY, adres TEXT);
CREATE TABLE kaartjes (kaart INTEGER PRIMARY KEY, bezoeker TEXT, concert TEXT);
INSERT INTO concerten (concert, datum) VALUES ('Zomerfestival', '2026-07-04');
INSERT INTO concerten (concert, datum) VALUES ('Najaarsconcert', '2026-10-17');
INSERT INTO bezoekers (bezoeker, adres) VALUES ('Sam', 'Laan 12');
INSERT INTO bezoekers (bezoeker, adres) VALUES ('Noor', 'Kerkstraat 4');
INSERT INTO kaartjes (kaart, bezoeker, concert) VALUES (1, 'Sam', 'Zomerfestival');
INSERT INTO kaartjes (kaart, bezoeker, concert) VALUES (2, 'Noor', 'Zomerfestival');
INSERT INTO kaartjes (kaart, bezoeker, concert) VALUES (3, 'Sam', 'Najaarsconcert');
```

**b.** (vwo)

```sql
SELECT kaartjes.kaart, bezoekers.bezoeker, bezoekers.adres, concerten.concert, concerten.datum
FROM kaartjes
JOIN bezoekers ON kaartjes.bezoeker = bezoekers.bezoeker
JOIN concerten ON kaartjes.concert = concerten.concert
ORDER BY kaartjes.kaart;
```

Uitkomst, 3 rijen: (1, Sam, Laan 12, Zomerfestival, 2026-07-04), (2, Noor, Kerkstraat 4, Zomerfestival, 2026-07-04) en (3, Sam, Laan 12, Najaarsconcert, 2026-10-17).

**c.** (extra) Ja, als een concert twee keer in `concerten` staat, bijvoorbeeld Zomerfestival met twee data. Dan staat elk kaartje voor dat concert twee keer in de uitkomst: 5 rijen bij 3 kaartjes. Dat lukt alleen zonder `PRIMARY KEY` op `concert`. Met `PRIMARY KEY` weigert de database de tweede rij: `UNIQUE constraint failed: concerten.concert`. Wie die melding krijgt, heeft het ook goed ontdekt.

## Exit-ticket

1. Doel 1. `CREATE TABLE concerten (concert TEXT PRIMARY KEY, datum TEXT);` Zonder `PRIMARY KEY` is ook goed. Veelgemaakte fouten: de komma tussen de kolommen vergeten, het type vóór de naam (`TEXT datum`), of `TABLE` vergeten.
2. Doel 2. `INSERT INTO concerten (concert, datum) VALUES ('Zomerfestival', '2026-07-04');` De datum is tekst, dus met enkele aanhalingstekens. Veelgemaakte fouten: aanhalingstekens vergeten, `INTO` vergeten, of één waarde voor twee kolommen.
3. Eigen antwoord.

## Controlevragen op de slides

| Moment | Slide | Goed | Uitleg |
| --- | --- | --- | --- |
| Ophaalvraag | 2 | B | ON zegt welke rij bij welke rij hoort |
| 1 | 8 | C | Komma tussen de kolommen, TABLE erbij, eerst naam dan type |
| 2 | 10 | B | Aanhalingstekens om tekst, drie waarden voor drie kolommen, INTO |
| 3 | 12 | D | De tabel boeken bestaat nog niet, of heet anders |
| 4 | 15 | B | Een uitlening verwijst naar een lid of boek dat niet bestaat; de JOIN laat hem weg |
