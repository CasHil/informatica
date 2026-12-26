# Werkblad H1.5: Een database bouwen met SQL

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zet tabellen van papier in een database op de computer en controleert of alles klopt.

Je bouwt de database van de schoolbieb uit de vorige les: vier tabellen. Je docent deelt `bouw.py` en vier bestanden uit: `leden_rest.sql`, `boeken_rest.sql`, `uitleningen_rijen.sql` en `zoekopdracht.txt`. Zet ze in één map en start `bouw.py` (bijvoorbeeld in Thonny).

Achter `sql>` typ je een SQL-opdracht, met een puntkomma aan het eind. Verder kun je typen:

| je typt | wat het doet |
| --- | --- |
| `tabellen` | toont de tabellen, met hun kolommen en het aantal rijen |
| `@leden_rest.sql` | voert alle opdrachten in dat bestand uit |
| `nieuw` | gooit de hele database weg, zodat je opnieuw kunt beginnen |

## Opdracht 1: welke SQL-opdracht hoort bij jouw stap?

Aan het begin van de les schreef je stappen op een blaadje. Zet bij elke stap op je blaadje `CREATE TABLE` of `INSERT INTO`.

## Opdracht 2: maak samen de tabel klassen

De tabel `klassen` heeft de kolommen `klas` (tekst, de sleutel) en `mentor` (tekst).

**a.** Vul aan en typ de opdracht in:

```sql
CREATE TABLE klassen (klas ........ PRIMARY KEY, mentor ........);
```

**b.** Iemand wil een rij toevoegen en typt dit:

```sql
INSERT INTO klassen VALUES ('4H', Jansen);
```

Voorspel eerst wat de computer meldt.

Voorspelling: ...........................................................................................

Typ de opdracht. Schrijf daarna de opdracht op die wel werkt.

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

**b.** Schrijf de opdrachten voor de rijen 1 en 2 en typ ze. Voeg daarna de rijen 3 tot en met 5 toe met `@leden_rest.sql`.

.........................................................................................................

.........................................................................................................

**c.** Typ `SELECT * FROM leden WHERE klas = '4H';`. Welke namen komen eruit?

.........................................................................................................

## Opdracht 4: maak de tabel boeken

De tabel `boeken` heeft de kolommen `boek_id` (heel getal, de sleutel), `titel` (tekst) en `schrijver` (tekst).

**a.** Schrijf de opdracht die de tabel maakt.

.........................................................................................................

**b.** Schrijf de opdrachten voor de rijen (1, De Gouden Kaart, Mila Vos) en (2, Nachtvlucht, Joris Kok) en typ ze. Voeg daarna de rest toe met `@boeken_rest.sql`.

.........................................................................................................

.........................................................................................................

**c.** Typ `SELECT titel FROM boeken WHERE schrijver = 'Joris Kok';`. Welke titel komt eruit?

.........................................................................................................

## Opdracht 5: maak uitleningen en controleer

**a.** De tabel `uitleningen` heeft de kolommen `uitleen_id`, `lid_id` en `boek_id` (hele getallen, `uitleen_id` is de sleutel) en `datum` (tekst). Schrijf de opdracht die de tabel maakt. Voer hem uit en typ daarna `@uitleningen_rijen.sql`.

.........................................................................................................

**b.** Typ `tabellen`. Hoeveel rijen heeft elke tabel?

klassen: ........  leden: ........  boeken: ........  uitleningen: ........

**c.** Deze zoekopdracht zet de vier tabellen weer aan elkaar. Kopieer hem uit `zoekopdracht.txt` en plak hem achter `sql>`.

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

**d.** De uitleenlijst uit de vorige les had 10 uitleningen. Is er bij het splitsen iets verloren gegaan? Leg uit hoe je dat ziet.

.........................................................................................................

**e.** Typ `INSERT INTO uitleningen VALUES (11, 9, 1, '2026-11-09');`. Lid 9 bestaat niet. Wat meldt de computer?

.........................................................................................................

**f.** Hoeveel rijen telt `uitleningen` nu? En hoeveel rijen geeft de zoekopdracht van c nu?

`uitleningen`: ........  de zoekopdracht: ........

**g.** Leg het verschil uit.

.........................................................................................................

## Opdracht 6: verander de mentor (vwo)

Mevrouw Bakker wordt de nieuwe mentor van 4H. In de vorige les moest je dat in zes rijen van de uitleenlijst aanpassen.

**a.** `UPDATE` past bestaande rijen aan. Typ `UPDATE klassen SET mentor = 'Bakker' WHERE klas = '4H';` en daarna de zoekopdracht van opdracht 5c. Bij hoeveel uitleningen staat nu Bakker? En hoeveel rijen heb je zelf veranderd?

Uitleningen met Bakker: ........  Zelf veranderd: ........

**b.** Wat gebeurt er als je `WHERE klas = '4H'` weglaat? Voorspel het eerst. Typ het daarna en kijk met `SELECT * FROM klassen;`.

.........................................................................................................

**c.** Typ `INSERT INTO leden VALUES (7, 5, '4H');`. De naam is nu een getal. Gaat dat goed? Typ daarna `SELECT typeof(naam) FROM leden WHERE lid_id = 7;`. Wat zegt dat over een type in SQLite?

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

**b.** (vwo) Schrijf een zoekopdracht die per kaartje het nummer, de bezoeker, het adres, het concert en de datum toont.

.........................................................................................................

.........................................................................................................

**c.** (extra) Bestaat er een geval waarin deze zoekopdracht méér rijen geeft dan er kaartjes zijn? Bedenk hoe, en probeer het uit.

```sql
SELECT * FROM kaartjes JOIN concerten ON kaartjes.concert = concerten.concert;
```

.........................................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 2, hint 1.** Kijk bij a in de tekst boven de vraag. Wat voor soort waarde is `klas`?
- **Opdracht 2, hint 2.** Vergelijk bij b `'4H'` met `Jansen`. Wat staat er om het ene wel en om het andere niet?
- **Opdracht 3, hint 1.** Kijk naar je opdracht voor `klassen`. Welke delen veranderen voor `leden`?
- **Opdracht 3, hint 2.** De eerste regel begint zo: `CREATE TABLE leden (lid_id INTEGER PRIMARY KEY,`.
- **Opdracht 4, hint 1.** Tel hoeveel kolommen `boeken` heeft. Zoveel waarden heeft elke rij.
- **Opdracht 4, hint 2.** Zie je `no such column`? Kijk dan of elke tekst tussen enkele aanhalingstekens staat.
- **Opdracht 5, hint 1.** Werkt `@uitleningen_rijen.sql` niet? Kijk of `tabellen` de tabel `uitleningen` toont.
- **Opdracht 5, hint 2.** Bij g: kijk naar lid 9. Staat die in `leden`?
- **Opdracht 6, hint 1.** Kijk in de tabel `klassen`: in hoeveel rijen staat de mentor van 4H?
- **Opdracht 7, hint 1.** Begin met `concerten`. Welke kolom is voor elk concert anders?
- **Opdracht 7, hint 2.** Bij b: kijk naar de zoekopdracht van 5c. Je hebt nu twee keer `JOIN` nodig.
- **Opdracht 7, hint 3.** Bij c: `JOIN` zoekt bij elk kaartje alle rijen die passen. Hoeveel kunnen dat er zijn?
