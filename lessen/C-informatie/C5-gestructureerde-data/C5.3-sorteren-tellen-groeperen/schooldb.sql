-- schooldb.sql: een kleine, verzonnen schooldatabase voor unit C5.
-- Alle namen en cijfers zijn verzonnen.
-- Gebruik (SQLite):
--   sqlite3 school.db < schooldb.sql
-- of in Python:
--   import sqlite3
--   db = sqlite3.connect(":memory:")
--   db.executescript(open("schooldb.sql", encoding="utf-8").read())
-- Of plak dit hele script in een gratis browsertool zoals sqliteonline.com
-- of de SQLite-modus van DB Fiddle en druk op Run.
--
-- Drie tabellen, 36 rijen:
--   leerlingen (8 rijen)  vakken (4 rijen)  cijfers (24 rijen)
-- Bewust zo gekozen:
--   Fenna (leerling 8) heeft nog geen cijfers.
--   Biologie (vak 4) heeft nog geen cijfers.
--   Er zijn onvoldoendes (onder 5.5) en gelijke cijfers.

DROP TABLE IF EXISTS cijfers;
DROP TABLE IF EXISTS leerlingen;
DROP TABLE IF EXISTS vakken;

CREATE TABLE leerlingen (
    leerling_id INTEGER PRIMARY KEY,
    voornaam    TEXT NOT NULL,
    klas        TEXT NOT NULL,
    woonplaats  TEXT NOT NULL
);

CREATE TABLE vakken (
    vak_id INTEGER PRIMARY KEY,
    naam   TEXT NOT NULL,
    docent TEXT NOT NULL
);

CREATE TABLE cijfers (
    cijfer_id   INTEGER PRIMARY KEY,
    leerling_id INTEGER NOT NULL REFERENCES leerlingen(leerling_id),
    vak_id      INTEGER NOT NULL REFERENCES vakken(vak_id),
    cijfer      REAL NOT NULL,
    datum       TEXT NOT NULL   -- jaar-maand-dag, zo sorteert het goed
);

INSERT INTO leerlingen (leerling_id, voornaam, klas, woonplaats) VALUES
    (1, 'Sam',   '4H', 'Zeist'),
    (2, 'Noor',  '4V', 'Utrecht'),
    (3, 'Daan',  '4H', 'Utrecht'),
    (4, 'Yara',  '4V', 'Bunnik'),
    (5, 'Milan', '4H', 'Zeist'),
    (6, 'Lotte', '4V', 'Utrecht'),
    (7, 'Ravi',  '4H', 'Bunnik'),
    (8, 'Fenna', '4V', 'Zeist');

INSERT INTO vakken (vak_id, naam, docent) VALUES
    (1, 'Wiskunde',    'Smit'),
    (2, 'Engels',      'Bakker'),
    (3, 'Informatica', 'Visser'),
    (4, 'Biologie',    'Mulder');

INSERT INTO cijfers (cijfer_id, leerling_id, vak_id, cijfer, datum) VALUES
    ( 1, 1, 1, 6.5, '2026-09-18'),
    ( 2, 1, 2, 7.0, '2026-09-25'),
    ( 3, 1, 3, 8.0, '2026-10-02'),
    ( 4, 2, 1, 8.5, '2026-09-18'),
    ( 5, 2, 2, 9.0, '2026-09-25'),
    ( 6, 2, 3, 7.5, '2026-10-02'),
    ( 7, 3, 1, 4.5, '2026-09-18'),
    ( 8, 3, 2, 6.0, '2026-09-25'),
    ( 9, 3, 3, 7.0, '2026-10-02'),
    (10, 4, 1, 7.5, '2026-09-18'),
    (11, 4, 3, 9.5, '2026-10-02'),
    (12, 5, 1, 5.0, '2026-09-18'),
    (13, 5, 2, 5.5, '2026-09-25'),
    (14, 5, 3, 6.5, '2026-10-02'),
    (15, 6, 1, 9.0, '2026-09-18'),
    (16, 6, 2, 8.0, '2026-09-25'),
    (17, 7, 2, 4.0, '2026-09-25'),
    (18, 7, 3, 6.0, '2026-10-02'),
    (19, 1, 1, 7.5, '2026-11-06'),
    (20, 3, 1, 6.0, '2026-11-06'),
    (21, 5, 1, 5.5, '2026-11-06'),
    (22, 6, 1, 8.0, '2026-11-06'),
    (23, 2, 3, 8.5, '2026-11-13'),
    (24, 7, 3, 5.0, '2026-11-13');
