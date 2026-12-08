# Werkblad H1.6: Regels bewaken

Naam: ............................................  Klas: ..............

Je bouwt de bieb van H1.5 opnieuw, nu met regels. Alle namen en gegevens zijn verzonnen. Je gebruikt `bouw.py` van deze les (die controleert verwijzingen; de versie van H1.5 doet dat niet). Typ `nieuw` om met een lege database te beginnen. In de map staan `rijen.sql` en `bieb_zonder_regels.sql`.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

De drie regels van vandaag:

| regel | wat hij doet | je schrijft |
| --- | --- | --- |
| `PRIMARY KEY` | elke waarde maar één keer | `lid_id INTEGER PRIMARY KEY` |
| `NOT NULL` | de kolom mag niet leeg zijn | `naam TEXT NOT NULL` |
| `REFERENCES` | de waarde moet in een andere tabel staan | `klas TEXT REFERENCES klassen(klas)` |

## Opdracht 1: wat accepteert de database?

**a.** (traceren) De H1.5-database heeft geen regels, behalve de primaire sleutels. Voorspel bij elke opdracht of hij goed gaat of een fout geeft, vóór de docent klikt.

| | opdracht | jouw voorspelling | wat gebeurt er |
| --- | --- | --- | --- |
| 1 | lid 3 (Mila) toevoegen, terwijl lid 3 al bestaat | | |
| 2 | een lid met `NULL` als naam | | |
| 3 | een uitlening van lid 9 | | |
| 4 | een lid in klas 5X | | |
| 5 | het nieuwe boek *Het Vierde Raam* | | |

**b.** (uitleggen) Bij welke gelukte opdrachten had de database moeten weigeren? Schrijf voor elke de regel op in gewone woorden.

.........................................................................................................

.........................................................................................................

## Opdracht 2: de tabel klassen (wij doen)

**a.** (schrijven) Vul aan. Zowel `klas` als `mentor` mag niet leeg zijn.

```sql
CREATE TABLE klassen (klas TEXT ........ PRIMARY KEY, mentor TEXT ........);
```

**b.** (schrijven) Voeg de rijen (4H, Jansen) en (4V, De Wit) toe.

.........................................................................................................

**c.** (traceren) Voeg nu een tweede rij met klas 4V toe: `INSERT INTO klassen (klas, mentor) VALUES ('4V', 'Bakker');` Welke melding krijg je? .........................

**d.** (traceren) Probeer een rij met `NULL` als klas. Welke melding krijg je? .........................

## Opdracht 3: de tabel leden (jij doet)

De tabel `leden` heeft `lid_id` (heel getal, sleutel), `naam` (tekst, niet leeg) en `klas` (tekst, niet leeg, moet in `klassen` staan).

**a.** (schrijven) Schrijf de opdracht die de tabel maakt.

.........................................................................................................

**b.** (schrijven) Voeg Sam (4H), Noor (4V) en Daan (4H) toe, met lid_id 1, 2 en 3.

.........................................................................................................

**c.** (traceren) Probeer twee foute rijen. Welke melding krijg je? Een lid zonder naam: ......................... Een lid in klas 5X: .........................

## Opdracht 4: boeken en uitleningen

**a.** (schrijven) Maak `boeken(boek_id, titel, schrijver)`. Alle kolommen zijn verplicht (niet leeg).

.........................................................................................................

**b.** (schrijven) Maak `uitleningen(uitleen_id, lid_id, boek_id, datum)`. `lid_id` en `boek_id` wijzen naar `leden` en `boeken`. Alle kolommen zijn verplicht.

.........................................................................................................

.........................................................................................................

**c.** (uitleggen) Welke tabel moet er eerst zijn, voor je rijen aan `uitleningen` kunt toevoegen? .........................

## Opdracht 5: de bieb vullen en testen

**a.** (traceren) Typ `@rijen.sql`. Dit bestand voegt de rest toe: leden 4 en 5, alle boeken en alle uitleningen. Typ `tabellen`. Hoeveel rijen hebben de vier tabellen? klassen: ........ leden: ........ boeken: ........ uitleningen: ........

**b.** (traceren) Probeer deze drie rijen toe te voegen. Schrijf de melding op en zeg welke regel hem tegenhield.

| opdracht | melding | regel |
| --- | --- | --- |
| `INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum) VALUES (11, 9, 1, '2026-11-09');` | | |
| `INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum) VALUES (11, 1, 1, NULL);` | | |
| `INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum) VALUES (10, 1, 1, '2026-11-09');` | | |

**c.** (uitleggen) Probeer `DELETE FROM boeken WHERE boek_id = 1;`. Wat gebeurt er, en waarom? Wat moet je eerst doen om dat boek wel te kunnen weggooien?

.........................................................................................................

## Opdracht 6: meer regels (vwo)

**a.** (uitleggen) Maak `CREATE TABLE code_test (code TEXT PRIMARY KEY, x TEXT);` en voeg twee rijen met `NULL` als `code` toe. Gaat het goed? Wat betekent dat voor een tekstkolom als sleutel? Hoe voorkom je het?

.........................................................................................................

**b.** (schrijven) Een bezoeker mag zijn e-mailadres maar één keer gebruiken. Schrijf `bezoekers(bezoeker, email)` met `UNIQUE` achter `email`, voeg Sam toe met `sam@voorbeeld.nl` en probeer daarna Noor met hetzelfde adres. Welke melding krijg je? Verschilt dit van `PRIMARY KEY`?

.........................................................................................................

**c.** (schrijven) Een datum moet eruitzien als `2026-11-09`. Dat dwing je af met `CHECK (datum LIKE '____-__-__')` achter de kolom. Schrijf een tabel met zo'n regel en probeer de datum `gisteren`. Welke melding krijg je? Wat controleert de regel niet? (Probeer `2026-13-45`.)

.........................................................................................................

## Opdracht 7: de concertkaartjes (klaar? doe deze)

Bouw de tabellen `concerten(concert, datum)`, `bezoekers(bezoeker, adres)` en `kaartjes(kaart, bezoeker, concert)` uit H1.4, met de regels die erbij horen.

**a.** (schrijven) Schrijf de drie `CREATE TABLE`-opdrachten, in de goede volgorde.

.........................................................................................................

.........................................................................................................

**b.** (traceren) Voeg een kaartje toe voor Sam bij het Zomerfestival, terwijl er nog niets in `bezoekers` en `concerten` staat. Welke melding? Welke rijen voeg je eerst toe?

.........................................................................................................
