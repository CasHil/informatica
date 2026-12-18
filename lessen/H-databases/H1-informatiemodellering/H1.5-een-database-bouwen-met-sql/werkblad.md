# Werkblad H1.5: Een database bouwen met SQL

Naam: ............................................  Klas: ..............

Je bouwt de database van de schoolbieb uit de vorige les: vier tabellen. Je docent deelt `bouw.py` en drie bestanden uit: `leden_rest.sql`, `boeken_rest.sql` en `uitleningen_rijen.sql`. Zet ze in één map en start `bouw.py` (bijvoorbeeld in Thonny).

Achter `sql>` typ je een opdracht, met een puntkomma aan het eind. Verder kun je typen:

| je typt | wat het doet |
| --- | --- |
| `tabellen` | toont de tabellen, met hun kolommen en het aantal rijen |
| `@leden_rest.sql` | voert alle opdrachten in dat bestand uit |
| `nieuw` | gooit de hele database weg, zodat je opnieuw kunt beginnen |

## Opdracht 1: wat moet een lege computer weten?

De computer weet nog niets. Schrijf in gewone woorden op wat hij moet doen om deze tabel te maken. Schrijf één stap per regel.

| lid_id | naam | klas |
| --- | --- | --- |
| 1 | Sam | 4H |
| 2 | Noor | 4V |
| 3 | Daan | 4H |

.........................................................................................................

.........................................................................................................

.........................................................................................................

## Opdracht 2: maak samen de tabel klassen

De tabel `klassen` heeft de kolommen `klas` (tekst, de sleutel) en `mentor` (tekst).

**a.** Vul aan:

```sql
CREATE TABLE klassen (klas ........ PRIMARY KEY, mentor ........);
```

**b.** Iemand wil een rij toevoegen en typt dit:

```sql
INSERT INTO klassen VALUES ('4H', Jansen);
```

Voorspel eerst wat de computer meldt. Typ de opdracht daarna. Schrijf de opdracht op die wel werkt.

.........................................................................................................

**c.** Schrijf de opdrachten die de rijen (4H, Jansen) en (4V, De Wit) toevoegen.

.........................................................................................................

.........................................................................................................

**d.** Typ `tabellen`. Wat staat er achter `klassen`?

.........................................................................................................

## Opdracht 3: maak zelf de tabel leden

De tabel `leden` heeft de kolommen `lid_id` (heel getal, de sleutel), `naam` (tekst) en `klas` (tekst).

| lid_id | naam | klas |
| --- | --- | --- |
| 1 | Sam | 4H |
| 2 | Noor | 4V |
| 3 | Daan | 4H |
| 4 | Yara | 4V |
| 5 | Ravi | 4H |

**a.** Schrijf de opdracht die de tabel maakt.

.........................................................................................................

**b.** Schrijf de opdrachten voor de rijen 1 en 2. Voeg daarna de rijen 3 tot en met 5 toe met `@leden_rest.sql`.

.........................................................................................................

.........................................................................................................

**c.** Typ `SELECT * FROM leden WHERE klas = '4H';`. Welke namen komen eruit?

.........................................................................................................

## Opdracht 4: maak de tabel boeken

De tabel `boeken` heeft de kolommen `boek_id` (heel getal, de sleutel), `titel` (tekst) en `schrijver` (tekst).

**a.** Schrijf de opdracht die de tabel maakt.

.........................................................................................................

**b.** Schrijf de opdrachten voor de rijen (1, De Gouden Kaart, Mila Vos) en (2, Nachtvlucht, Joris Kok). Voeg daarna de rest toe met `@boeken_rest.sql`.

.........................................................................................................

.........................................................................................................

**c.** Typ `SELECT titel FROM boeken WHERE schrijver = 'Joris Kok';`. Welke titel komt eruit?

.........................................................................................................

## Opdracht 5: maak uitleningen en controleer

**a.** De tabel `uitleningen` heeft de kolommen `uitleen_id`, `lid_id` en `boek_id` (hele getallen, `uitleen_id` is de sleutel) en `datum` (tekst). Schrijf de opdracht die de tabel maakt. Voer hem uit en typ daarna `@uitleningen_rijen.sql`.

.........................................................................................................

**b.** Typ `tabellen`. Hoeveel rijen heeft elke tabel?

klassen: ........  leden: ........  boeken: ........  uitleningen: ........

**c.** Deze query zet de vier tabellen weer aan elkaar. Typ hem over.

```sql
SELECT uitleningen.uitleen_id, leden.naam, leden.klas, klassen.mentor,
       boeken.titel, boeken.schrijver, uitleningen.datum
FROM uitleningen
JOIN leden ON uitleningen.lid_id = leden.lid_id
JOIN klassen ON leden.klas = klassen.klas
JOIN boeken ON uitleningen.boek_id = boeken.boek_id
ORDER BY uitleningen.uitleen_id;
```

Hoeveel rijen komen eruit? ........ Wat staat er bij uitlening 4?

naam: ........................  titel: ........................  schrijver: ........................

**d.** Vergelijk de uitkomst met de uitleenlijst uit de vorige les. Is er iets verloren gegaan?

.........................................................................................................

**e.** Typ `INSERT INTO uitleningen VALUES (11, 9, 1, '2026-11-09');`. Lid 9 bestaat niet. Wat meldt de computer?

.........................................................................................................

**f.** Hoeveel rijen telt `uitleningen` nu? En hoeveel rijen geeft de query van c nu?

`uitleningen`: ........  de query: ........

**g.** Leg het verschil uit.

.........................................................................................................

## Opdracht 6: verander de mentor (vwo)

Mevrouw Bakker wordt de nieuwe mentor van 4H. In de vorige les moest je dat in zes rijen van de uitleenlijst aanpassen.

**a.** `UPDATE` past bestaande rijen aan. Typ `UPDATE klassen SET mentor = 'Bakker' WHERE klas = '4H';` en daarna de query van opdracht 5c. Bij hoeveel uitleningen staat nu Bakker? En hoeveel rijen heb je zelf veranderd?

Uitleningen met Bakker: ........  Zelf veranderd: ........

**b.** Wat gebeurt er als je `WHERE klas = '4H'` weglaat? Voorspel het eerst. Typ het daarna en kijk met `SELECT * FROM klassen;`.

.........................................................................................................

**c.** Typ `INSERT INTO leden VALUES (7, 5, '4H');`. De naam is nu een getal. Gaat dat goed? Wat zegt dat over een type in SQLite?

.........................................................................................................

## Opdracht 7: bouw de database van de ticketsite

In de vorige les maakte je deze tabellen: `kaartjes(kaart, bezoeker, concert)`, `bezoekers(bezoeker, adres)` en `concerten(concert, datum)`.

| concert | datum |
| --- | --- |
| Zomerfestival | 2026-07-04 |
| Najaarsconcert | 2026-10-17 |

| bezoeker | adres |
| --- | --- |
| Sam | Laan 12 |
| Noor | Kerkstraat 4 |

| kaart | bezoeker | concert |
| --- | --- | --- |
| 1 | Sam | Zomerfestival |
| 2 | Noor | Zomerfestival |
| 3 | Sam | Najaarsconcert |

**a.** Schrijf de drie opdrachten die de tabellen maken. Kies zelf de types. Voeg daarna de rijen toe.

.........................................................................................................

.........................................................................................................

.........................................................................................................

**b.** (vwo) Schrijf een query die per kaartje het nummer, de bezoeker, het adres, het concert en de datum toont.

.........................................................................................................

.........................................................................................................
