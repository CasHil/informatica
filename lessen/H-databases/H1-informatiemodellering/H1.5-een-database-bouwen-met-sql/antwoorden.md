# Antwoorden H1.5: Een database bouwen met SQL

Alle antwoorden zijn uitgevoerd met `bouw.py` en `sqlite3` (SQLite 3.53.1). Meldingen kunnen in een andere SQLite-versie iets anders geformuleerd zijn; de oorzaak is gelijk.

## Opdracht 1

(T2) Een goed antwoord heeft deze volgorde:

1. Maak een tabel `leden` met drie kolommen: `lid_id`, `naam`, `klas`.
2. Zeg bij elke kolom welke soort waarde erin komt (getal of tekst).
3. Zet de rijen erin, één voor één.

De eerste twee regels mogen één stap zijn. Een leerling die de types vergeet, krijgt bij slide 4 de vraag: "Wat moet de computer weten over `naam`?" Dat is een goede ontdekking, geen fout.

## Opdracht 2

**a.** (T1) `CREATE TABLE klassen (klas TEXT PRIMARY KEY, mentor TEXT);`

**b.** (T1)

```sql
INSERT INTO klassen (klas, mentor) VALUES ('4H', 'Jansen');
INSERT INTO klassen (klas, mentor) VALUES ('4V', 'De Wit');
```

**c.** (R) `klassen(klas TEXT (sleutel), mentor TEXT)  2 rijen`.

## Opdracht 3

**a.** (T1) `CREATE TABLE leden (lid_id INTEGER PRIMARY KEY, naam TEXT, klas TEXT);`

**b.** (T1)

```sql
INSERT INTO leden (lid_id, naam, klas) VALUES (1, 'Sam', '4H');
INSERT INTO leden (lid_id, naam, klas) VALUES (2, 'Noor', '4V');
```

**c.** (T1) Sam, Daan en Ravi (3 rijen: lid_id 1, 3 en 5).

Veelgemaakte fouten: een komma na de laatste kolom (`klas TEXT,)`: de melding is `near ")": syntax error`), geen aanhalingstekens om `'4H'`, of een puntkomma vergeten (in `bouw.py` verschijnt dan `...`: typ de puntkomma).

## Opdracht 4

**a.** (T1)

```sql
CREATE TABLE boeken (boek_id INTEGER PRIMARY KEY, titel TEXT, schrijver TEXT);
INSERT INTO boeken (boek_id, titel, schrijver) VALUES (1, 'De Gouden Kaart', 'Mila Vos');
INSERT INTO boeken (boek_id, titel, schrijver) VALUES (2, 'Nachtvlucht', 'Joris Kok');
```

Daarna `@boeken_rest.sql` (3 rijen erbij, samen 5).

**b.** (T1) Nachtvlucht.

## Opdracht 5

**a.** (T1) `CREATE TABLE uitleningen (uitleen_id INTEGER PRIMARY KEY, lid_id INTEGER, boek_id INTEGER, datum TEXT);`

**b.** (R) klassen: 2, leden: 5, boeken: 5, uitleningen: 10.

**c.** (T1) 10 rijen. Uitlening 4: Noor, De Stille Stad, Tim Ouwens (mentor De Wit, datum 2026-10-05).

**d.** (T2) Nee. Alle tien de rijen van de lijst uit H1.4 komen terug, met dezelfde namen, mentoren, titels, schrijvers en data. Dat is de controle dat het splitsen niets heeft gekost.

**e.** (I) De computer meldt niets: `Gedaan.` De database controleert niet of lid 9 bestaat. `uitleningen` heeft nu 11 rijen, de query van c geeft nog 10 rijen: de JOIN laat de uitlening zonder lid weg (C5.4: alleen rijen met een partner). Een database die dit toelaat, heeft een fout die je pas ziet als je telt. H1.6 leert de database zo'n rij te weigeren.

## Opdracht 6 (vwo)

**a.** (T1) Bij 6 uitleningen staat Bakker (Sam drie keer, Daan twee keer, Ravi één keer). Je hebt 1 rij veranderd: de rij van 4H in `klassen`. In H1.4 moest je het in 6 rijen van de lijst doen.

**b.** (I) Zonder `WHERE` verandert `UPDATE` alle rijen van de tabel: ook 4V heeft dan mentor Bakker. `SELECT * FROM klassen;` geeft twee keer Bakker. Dit is de reden dat je bij een UPDATE altijd de WHERE controleert.

**c.** (I) Het gaat goed: de computer meldt `Gedaan.` en `typeof(naam)` is `text` (SQLite zet het getal om in tekst, bij een kolom van het type TEXT). Een type is in SQLite een voorkeur, geen harde eis: dat zie je ook als je tekst in een INTEGER-kolom zet. Alleen bij de sleutel `INTEGER PRIMARY KEY` is een tekst een fout (`datatype mismatch`). Regels die echt iets afdwingen, zijn H1.6.

## Opdracht 7

**a.** (T2)

```sql
CREATE TABLE concerten (concert TEXT PRIMARY KEY, datum TEXT);
CREATE TABLE bezoekers (bezoeker TEXT PRIMARY KEY, adres TEXT);
CREATE TABLE kaartjes (kaart INTEGER PRIMARY KEY, bezoeker TEXT, concert TEXT);
```

**b.** (T2)

```sql
SELECT kaartjes.kaart, bezoekers.bezoeker, bezoekers.adres, concerten.concert, concerten.datum
FROM kaartjes
JOIN bezoekers ON kaartjes.bezoeker = bezoekers.bezoeker
JOIN concerten ON kaartjes.concert = concerten.concert
ORDER BY kaartjes.kaart;
```

Uitkomst, 3 rijen: (1, Sam, Laan 12, Zomerfestival, 2026-07-04), (2, Noor, Kerkstraat 4, Zomerfestival, 2026-07-04), (3, Sam, Laan 12, Najaarsconcert, 2026-10-17).

## Exit-ticket

1. (T1) Doel 1. `CREATE TABLE concerten (concert TEXT PRIMARY KEY, datum TEXT);` Goed ook zonder `PRIMARY KEY`. Veelgemaakte fouten: de komma tussen de kolommen vergeten, het type voor de naam zetten (`datum TEXT` wordt `TEXT datum`), of `TABLE` vergeten.
2. (T1) Doel 2. `INSERT INTO concerten (concert, datum) VALUES ('Zomerfestival', '2026-07-04');` De datum met enkele aanhalingstekens, een tekst. Veelgemaakte fouten: de aanhalingstekens vergeten, `INTO` vergeten, of één waarde voor twee kolommen.
3. Vrij antwoord.

## Controlevragen op de slides

| Moment | Slide | Goed | Uitleg |
| --- | --- | --- | --- |
| Ophaalvraag | 2 | B | ON zegt welke rij bij welke rij hoort |
| 1 | 8 | C | Komma tussen de kolommen, TABLE erbij, eerst naam dan type |
| 2 | 10 | B | Aanhalingstekens om tekst, drie waarden voor drie kolommen, INTO |
| 3 | 12 | D | De tabel boeken bestaat nog niet, of heet anders |
| 4 | 15 | B | Een uitlening wijst naar een lid of boek dat niet bestaat; de JOIN laat hem weg |
