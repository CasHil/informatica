# Werkblad C5.4: SQL: tabellen combineren met JOIN

Naam: ............................................  Klas: ..............

**Dit leer je.** Je stelt één vraag over gegevens die in verschillende tabellen staan.

We gebruiken dezelfde schooldatabase (`schooldb.sql`) als de vorige lessen. Een query is een zoekopdracht. De drie tabellen staan onderaan dit werkblad, bij "Tabellen".

Schrijf een cijfer met een komma op papier (6,5). In SQL typ je een punt (6.5).

## Opdracht 1: zoek de partners

Dit zijn de onvoldoendes (cijfers onder 5,5) uit de tabel `cijfers`:

| cijfer_id | leerling_id | vak_id | cijfer | voornaam | naam van het vak |
| --- | --- | --- | --- | --- | --- |
| 7 | 3 | 1 | 4,5 | | |
| 12 | 5 | 1 | 5,0 | | |
| 17 | 7 | 2 | 4,0 | | |
| 24 | 7 | 3 | 5,0 | | |

**a.** Vul de laatste twee kolommen in. Gebruik de tabellen `leerlingen` en `vakken` onderaan.

**b.** Ravi staat twee keer in je antwoord. Leg uit waarom dat goed is.

........................................................................................................

**c.** Schrijf in één zin op hoe je de voornaam bij het eerste cijfer vond.

........................................................................................................

## Opdracht 2: voorspel, pas aan en schrijf een query met JOIN

**Voorspel.** Welke rijen geeft deze query?

```sql
SELECT leerlingen.voornaam, cijfers.cijfer
FROM cijfers
JOIN leerlingen
  ON cijfers.leerling_id = leerlingen.leerling_id
WHERE cijfers.cijfer < 5.5;
```

........................................................................................................

**Pas aan.** Pas de query aan, zodat hij alleen de onvoldoendes van na 31 oktober geeft. Welke rij blijft over?

........................................................................................................

Het patroon is steeds hetzelfde: `FROM` met de tabel waar je begint, dan per extra tabel een `JOIN ... ON`. Na `ON` staat welke rijen bij elkaar horen: die met dezelfde sleutel. Voor de punt staat de tabel, want een kolom als `leerling_id` staat in twee tabellen.

**a.** Welke cijfers heeft Noor? Maak de query af, met de naam van het vak en het cijfer.

```sql
SELECT vakken.naam, cijfers.cijfer
FROM cijfers
JOIN leerlingen ON cijfers.leerling_id = leerlingen.leerling_id
JOIN vakken ON ........................................
WHERE ........................................;
```

**b.** Welke leerlingen hebben een cijfer voor Informatica? Maak de query af, met de voornaam en het cijfer en het hoogste cijfer bovenaan.

```sql
SELECT ........................................
FROM cijfers
JOIN ........................................
JOIN ........................................
WHERE ........................................
ORDER BY ........................................;
```

**c.** Welke docent, welk vak en welk cijfer horen bij Ravi? Schrijf de hele query zelf op.

........................................................................................................

**d.** Hoeveel rijen verwacht je bij c? ........

## Opdracht 3: lezen, voorspellen en fouten opsporen

**a.** Schrijf op wat deze query geeft. De volgorde van de rijen mag anders zijn. Schrijf je antwoord onder de query.

```sql
SELECT leerlingen.voornaam, vakken.naam
FROM cijfers
JOIN leerlingen ON cijfers.leerling_id = leerlingen.leerling_id
JOIN vakken ON cijfers.vak_id = vakken.vak_id
WHERE cijfers.cijfer >= 9;
```

........................................................................................................

**b.** Iemand vergeet de ON-regel. Zonder ON combineert de database elke rij van `cijfers` met elke rij van `leerlingen`. Reken uit hoeveel rijen deze query geeft.

```sql
SELECT leerlingen.voornaam, cijfers.cijfer
FROM cijfers
JOIN leerlingen
WHERE cijfers.cijfer < 5.5;
```

Hoeveel rijen: ........

**c.** Welke regel moet er bij b bij?

........................................................................................................

**d.** Je typt `SELECT leerling_id, leerlingen.voornaam, cijfers.cijfer FROM cijfers JOIN leerlingen ON cijfers.leerling_id = leerlingen.leerling_id` en krijgt de melding `ambiguous column name: leerling_id`. Leg uit wat dat betekent. (`ambiguous` is Engels voor: kan meer dan één ding betekenen.)

........................................................................................................

**e.** Verbeter de query van d.

........................................................................................................

## Opdracht 4: zelf schrijven (havo)

**a.** Schrijf een query: per vak de naam van het vak en het aantal cijfers.

........................................................................................................

**b.** Welk vak komt niet voor in je resultaat van a?

........................................................................................................

**c.** Schrijf een query: welke leerlingen uit Utrecht hebben een cijfer van 8 of hoger? Toon voornaam, vaknaam en cijfer.

........................................................................................................

**d.** (extra) Schrijf een query: hoeveel onvoldoendes (onder 5,5) heeft elke docent gegeven? De docent met de meeste bovenaan.

........................................................................................................

## Opdracht 5: LEFT JOIN (vwo)

> **LEFT JOIN.** `LEFT JOIN` houdt alle rijen van de tabel links ervan, ook als ze geen partner hebben. De kolommen van de andere tabel zijn dan leeg. `COUNT(cijfers.cijfer_id)` telt alleen rijen waar die kolom niet leeg is.

Voorbeeld: het aantal cijfers per leerling, ook voor Fenna, die geen cijfers heeft. Fenna krijgt 0.

```sql
SELECT leerlingen.voornaam, COUNT(cijfers.cijfer_id) AS aantal
FROM leerlingen
LEFT JOIN cijfers
  ON cijfers.leerling_id = leerlingen.leerling_id
GROUP BY leerlingen.voornaam;
```

**a.** Schrijf een query met `LEFT JOIN` en `COUNT(cijfers.cijfer_id)`: per vak de naam van het vak en het aantal cijfers, ook voor een vak zonder cijfers.

........................................................................................................

**b.** Wat geeft `COUNT(*)` bij Biologie als je het in 5a gebruikt in plaats van `COUNT(cijfers.cijfer_id)`? ........

**c.** Leg uit waarom.

........................................................................................................

**d.** (extra) Schrijf een query: welke leerlingen hebben nog geen cijfer voor Wiskunde? Tip: zet de voorwaarde voor het vak met `AND` in de ON-regel, en zoek de rijen waar `cijfers.cijfer_id IS NULL` (leeg is).

........................................................................................................

**e.** (extra) Er komt een tweede Sam op school. Dan klopt het voorbeeld niet meer. Welke kolom zet je er in `GROUP BY` bij?

........................................................................................................

## Opdracht 6: controleer op de computer

Zet `schooldb.sql` en `vraag.py` in één map. Open `vraag.py` en start het programma. Typ je zoekopdracht achter `sql>` en eindig met een puntkomma. Druk op Enter. Of plak `schooldb.sql` in het programma in de browser. Een query over meer regels mag: `vraag.py` wacht tot de puntkomma.

Je kunt het ook zelf in Python doen:

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript(open("schooldb.sql", encoding="utf-8").read())
for rij in db.execute("SELECT voornaam FROM leerlingen"):
    print(rij)
```

**a.** Voer je queries van opdracht 2 tot en met 4 uit (vwo: ook 5).

**b.** Bij welke query klopte het aantal rijen niet met wat je verwachtte? Wat was het verschil?

........................................................................................................

**c.** (extra) Bestaat er een ON-regel waarmee een `JOIN` van `cijfers` en `vakken` méér dan 24 rijen geeft? Bedenk er een en voorspel het aantal rijen.

........................................................................................................

## Tabellen

**leerlingen**

| leerling_id | voornaam | klas | woonplaats |
| --- | --- | --- | --- |
| 1 | Sam | 4H | Zeist |
| 2 | Noor | 4V | Utrecht |
| 3 | Daan | 4H | Utrecht |
| 4 | Yara | 4V | Bunnik |
| 5 | Milan | 4H | Zeist |
| 6 | Lotte | 4V | Utrecht |
| 7 | Ravi | 4H | Bunnik |
| 8 | Fenna | 4V | Zeist |

**vakken**

| vak_id | naam | docent |
| --- | --- | --- |
| 1 | Wiskunde | Smit |
| 2 | Engels | Bakker |
| 3 | Informatica | Visser |
| 4 | Biologie | Mulder |

**cijfers** (24 rijen)

| cijfer_id | leerling_id | vak_id | cijfer | datum |
| --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 6,5 | 2026-09-18 |
| 2 | 1 | 2 | 7,0 | 2026-09-25 |
| 3 | 1 | 3 | 8,0 | 2026-10-02 |
| 4 | 2 | 1 | 8,5 | 2026-09-18 |
| 5 | 2 | 2 | 9,0 | 2026-09-25 |
| 6 | 2 | 3 | 7,5 | 2026-10-02 |
| 7 | 3 | 1 | 4,5 | 2026-09-18 |
| 8 | 3 | 2 | 6,0 | 2026-09-25 |
| 9 | 3 | 3 | 7,0 | 2026-10-02 |
| 10 | 4 | 1 | 7,5 | 2026-09-18 |
| 11 | 4 | 3 | 9,5 | 2026-10-02 |
| 12 | 5 | 1 | 5,0 | 2026-09-18 |
| 13 | 5 | 2 | 5,5 | 2026-09-25 |
| 14 | 5 | 3 | 6,5 | 2026-10-02 |
| 15 | 6 | 1 | 9,0 | 2026-09-18 |
| 16 | 6 | 2 | 8,0 | 2026-09-25 |
| 17 | 7 | 2 | 4,0 | 2026-09-25 |
| 18 | 7 | 3 | 6,0 | 2026-10-02 |
| 19 | 1 | 1 | 7,5 | 2026-11-06 |
| 20 | 3 | 1 | 6,0 | 2026-11-06 |
| 21 | 5 | 1 | 5,5 | 2026-11-06 |
| 22 | 6 | 1 | 8,0 | 2026-11-06 |
| 23 | 2 | 3 | 8,5 | 2026-11-13 |
| 24 | 7 | 3 | 5,0 | 2026-11-13 |

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Welk nummer in de rij zegt wie het cijfer haalde?
- **Opdracht 1, hint 2.** Bij het eerste cijfer staat `leerling_id` 3. Zoek 3 in de tabel `leerlingen`.
- **Opdracht 2, hint 1.** Na `ON` staan twee kolommen met hetzelfde soort nummer, uit twee tabellen.
- **Opdracht 2, hint 2.** Bij `JOIN vakken` hoort `ON cijfers.` gevolgd door het nummer van het vak.
- **Opdracht 2, hint 3.** Bij c: begin met `FROM cijfers`, zet er twee keer `JOIN ... ON` onder en kies dan pas de rijen.
- **Opdracht 3, hint 1.** Bij b: hoeveel onvoldoendes zijn er, en hoeveel leerlingen? Elk bij elk.
- **Opdracht 3, hint 2.** Bij d: in welke tabellen staat een kolom `leerling_id`?
- **Opdracht 4, hint 1.** Welke tabellen heb je nodig? Zoek elke kolom die je wilt zien op.
- **Opdracht 4, hint 2.** "Per vak" betekent `GROUP BY` op de naam van het vak.
- **Opdracht 5, hint 1.** Welke tabel wil je helemaal houden? Die staat vóór `LEFT JOIN`.
- **Opdracht 5, hint 2.** Bij a begin je met `FROM vakken`.
- **Opdracht 6, hint 1.** Bij c: hoeveel partners heeft een cijfer nu? Wanneer zijn dat er meer?
