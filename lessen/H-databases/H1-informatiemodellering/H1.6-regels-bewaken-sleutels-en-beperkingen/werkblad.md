# Werkblad H1.6: Sleutels en regels: fouten in een database tegenhouden

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zorgt dat er geen onzin in je database kan komen.

Je bouwt de bieb van de vorige les opnieuw, nu met regels. Je docent deelt `bouw.py`, `rijen.sql` en `bieb_zonder_regels.sql` uit. Zet ze in één map. Gebruik deze `bouw.py`: alleen die controleert verwijzingen.

## Opdracht 1: wat accepteert de database?

De database van de vorige les heeft geen regels, behalve de primaire sleutels. Je docent voert de opdrachten uit op het scherm.

**a.** Voorspel bij elke opdracht of de database hem uitvoert of een fout geeft. Vul daarna in wat er echt gebeurt.

| | opdracht | jouw voorspelling | wat er gebeurt |
| --- | --- | --- | --- |
| 1 | lid 3 (Mila) toevoegen, terwijl lid 3 al bestaat | | |
| 2 | een lid toevoegen met `NULL` als naam | | |
| 3 | een uitlening van lid 9 toevoegen | | |
| 4 | een lid in klas 5X toevoegen | | |
| 5 | het nieuwe boek *Het Vierde Raam* toevoegen | | |

**b.** Welke opdrachten lukten, terwijl de database ze had moeten weigeren? Schrijf bij elke opdracht de regel op die ontbreekt, in gewone woorden.

.........................................................................................................

.........................................................................................................

## Opdracht 2: maak samen de tabel klassen

> **De drie regels van vandaag.** Je schrijft een regel achter het type van een kolom. `NULL` betekent: leeg.
>
> | regel | wat hij doet | voorbeeld |
> | --- | --- | --- |
> | `PRIMARY KEY` | elke waarde komt maar één keer voor | `lid_id INTEGER PRIMARY KEY` |
> | `NOT NULL` | de kolom mag niet leeg zijn | `naam TEXT NOT NULL` |
> | `REFERENCES` | de waarde moet in een andere tabel staan | `klas TEXT REFERENCES klassen(klas)` |

Typ eerst `nieuw`, zodat je met een lege database begint.

**a.** Vul aan en typ de opdracht in. `klas` en `mentor` mogen allebei niet leeg zijn.

```sql
CREATE TABLE klassen (klas TEXT ........ PRIMARY KEY, mentor TEXT ........);
```

**b.** Schrijf de opdrachten die de rijen (4H, Jansen) en (4V, De Wit) toevoegen, en typ ze.

.........................................................................................................

.........................................................................................................

**c.** Typ `INSERT INTO klassen (klas, mentor) VALUES ('4V', 'Bakker');`. Welke melding krijg je?

.........................................................................................................

**d.** Typ `INSERT INTO klassen (klas, mentor) VALUES (NULL, 'Bakker');`. Welke melding krijg je?

.........................................................................................................

**e.** Pas de opdracht van c aan, zodat hij wel lukt.

.........................................................................................................

## Opdracht 3: maak zelf de tabel leden

De tabel `leden` heeft de kolommen `lid_id` (heel getal, de sleutel), `naam` (tekst, niet leeg) en `klas` (tekst, niet leeg, moet in `klassen` staan).

**a.** Schrijf de opdracht die de tabel maakt, en typ hem.

.........................................................................................................

.........................................................................................................

**b.** Typ deze drie opdrachten over.

```sql
INSERT INTO leden (lid_id, naam, klas) VALUES (1, 'Sam', '4H');
INSERT INTO leden (lid_id, naam, klas) VALUES (2, 'Noor', '4V');
INSERT INTO leden (lid_id, naam, klas) VALUES (3, 'Daan', '4H');
```

**c.** Voeg een lid zonder naam toe. Welke melding krijg je?

.........................................................................................................

**d.** Voeg een lid in klas 5X toe. Welke melding krijg je?

.........................................................................................................

## Opdracht 4: maak boeken en uitleningen

**a.** Schrijf de opdracht die `boeken(boek_id, titel, schrijver)` maakt. Geen enkele kolom mag leeg zijn. Typ hem daarna.

.........................................................................................................

**b.** Schrijf de opdracht die `uitleningen(uitleen_id, lid_id, boek_id, datum)` maakt. `lid_id` verwijst naar `leden`, `boek_id` naar `boeken`. Geen enkele kolom mag leeg zijn. Typ hem daarna.

.........................................................................................................

.........................................................................................................

**c.** Welke tabellen moeten rijen hebben voordat je een uitlening kunt toevoegen?

.........................................................................................................

## Opdracht 5: vul de bieb en test de regels

**a.** Typ `@rijen.sql`. Dat voegt de leden 4 en 5, alle boeken en alle uitleningen toe. Typ daarna `tabellen`. Hoeveel rijen heeft elke tabel?

klassen: ........  leden: ........  boeken: ........  uitleningen: ........

**b.** Typ deze drie opdrachten. Schrijf bij elke de melding op en de regel die de rij tegenhield.

| opdracht | melding | regel |
| --- | --- | --- |
| `INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum) VALUES (11, 9, 1, '2026-11-09');` | | |
| `INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum) VALUES (11, 1, 1, NULL);` | | |
| `INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum) VALUES (10, 1, 1, '2026-11-09');` | | |

**c.** `DELETE` gooit rijen weg. Typ `DELETE FROM boeken WHERE boek_id = 1;`. Wat gebeurt er? Leg uit waarom.

.........................................................................................................

**d.** Wat moet je eerst doen om boek 1 wel weg te kunnen gooien?

.........................................................................................................

## Opdracht 6: meer regels (vwo)

**a.** Typ `CREATE TABLE code_test (code TEXT PRIMARY KEY, x TEXT);`. Voeg daarna twee rijen toe met `NULL` als `code`. Gaat dat goed?

.........................................................................................................

**b.** Hoe zorg je ervoor dat een tekstkolom als sleutel nooit leeg is?

.........................................................................................................

**c.** Een e-mailadres mag maar één keer voorkomen. Maak `bezoekers(bezoeker, email)` met `UNIQUE` achter `email`. Voeg Sam toe met `sam@voorbeeld.nl`, en daarna Noor met hetzelfde adres. Welke melding krijg je?

.........................................................................................................

**d.** Maak een tabel met `UNIQUE` bij twee kolommen. Lukt dat? En met `PRIMARY KEY` bij twee kolommen? Wat is dus het verschil?

.........................................................................................................

**e.** Met `CHECK (datum LIKE '____-__-__')` achter een kolom moet een datum eruitzien als `2026-11-09` (elke `_` is één teken). Maak een tabel met zo'n kolom en voeg de datum `gisteren` toe. Welke melding krijg je?

.........................................................................................................

**f.** Voeg nu de datum `2026-13-45` toe. Wat gebeurt er? Wat controleert de regel dus niet?

.........................................................................................................

## Opdracht 7: bouw de ticketsite met regels

Bouw de tabellen `concerten(concert, datum)`, `bezoekers(bezoeker, adres)` en `kaartjes(kaart, bezoeker, concert)` uit de vorige lessen, met de regels die erbij horen. Typ eerst `nieuw`.

**a.** Schrijf de drie `CREATE TABLE`-opdrachten, in de goede volgorde.

.........................................................................................................

.........................................................................................................

.........................................................................................................

**b.** Voeg een kaartje toe voor Sam bij het Zomerfestival, terwijl `bezoekers` en `concerten` nog leeg zijn. Welke melding krijg je?

.........................................................................................................

**c.** Welke rijen moet je eerst toevoegen?

.........................................................................................................

**d.** (extra) Bestaat er een rij die door al je regels komt, maar toch niet klopt? Bedenk er een en typ hem. Schrijf op welke regel je nog zou willen.

.........................................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Vraag je bij elke rij af: heeft de database hiervoor een regel?
- **Opdracht 1, hint 2.** De database kent nu alleen de primaire sleutels. Welke kolommen zijn dat?
- **Opdracht 2, hint 1.** Kijk in het kader bij opdracht 2. Welke regel gaat over leeg zijn?
- **Opdracht 2, hint 2.** Bij e: welke waarde uit je opdracht van c bestaat al in `klassen`?
- **Opdracht 3, hint 1.** Kijk naar de voorbeelden in het kader. Elke regel komt achter het type.
- **Opdracht 3, hint 2.** De laatste kolom krijgt twee regels: `klas TEXT NOT NULL REFERENCES klassen(klas)`.
- **Opdracht 4, hint 1.** Welke kolommen van `uitleningen` wijzen naar een andere tabel?
- **Opdracht 4, hint 2.** Begin zo: `lid_id INTEGER NOT NULL REFERENCES leden(lid_id)`.
- **Opdracht 5, hint 1.** Lees het woord vóór `constraint failed`. NOT NULL hoort bij `NOT NULL`, UNIQUE bij `PRIMARY KEY` en FOREIGN KEY bij `REFERENCES`.
- **Opdracht 5, hint 2.** Bij c: kijk of boek 1 nog in `uitleningen` staat.
- **Opdracht 6, hint 1.** Bij b: welke regel uit het kader verbiedt een lege waarde?
- **Opdracht 6, hint 2.** Bij e: zet `CHECK (...)` op de plek waar anders `NOT NULL` staat.
- **Opdracht 7, hint 1.** Welke tabel verwijst naar de andere twee? Die maak je als laatste.
- **Opdracht 7, hint 2.** De eerste is `CREATE TABLE concerten (concert TEXT NOT NULL PRIMARY KEY, datum TEXT NOT NULL);`.
- **Opdracht 7, hint 3.** Bij d: neem je regels één voor één. Welke onzin laat elke regel toch door?
