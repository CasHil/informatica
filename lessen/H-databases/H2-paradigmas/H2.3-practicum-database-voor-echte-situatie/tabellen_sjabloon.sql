-- Sjabloon voor havo. Vervang elk rijtje puntjes door de regel(s) die in het commentaar staan,
-- bijvoorbeeld NOT NULL, PRIMARY KEY of REFERENCES tabel(kolom). Sla op als tabellen.sql.
-- Gebruik: typ in bouw.py eerst nieuw en daarna @tabellen.sql
CREATE TABLE tafels (
  tafel TEXT ........,                -- niet leeg, en de sleutel
  ruimte TEXT ........                -- niet leeg
);
CREATE TABLE vrijwilligers (
  vrijwilliger_id INTEGER ........,   -- de sleutel
  naam TEXT ........,                 -- niet leeg
  tafel TEXT ........                 -- niet leeg, en moet in tafels staan
);
CREATE TABLE bezoekers (
  bezoeker_id INTEGER ........,       -- de sleutel
  naam TEXT ........,                 -- niet leeg
  wijk TEXT                           -- mag leeg zijn
);
CREATE TABLE reparaties (
  reparatie_id INTEGER ........,      -- de sleutel
  bezoeker_id INTEGER ........,       -- niet leeg, en moet in bezoekers staan
  vrijwilliger_id INTEGER ........,   -- niet leeg, en moet in vrijwilligers staan
  voorwerp TEXT ........,             -- niet leeg
  datum TEXT ........,                -- niet leeg
  uitkomst TEXT ........              -- niet leeg
);
