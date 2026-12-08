# Werkblad C5.4: Tabellen combineren met JOIN

Naam: ............................................  Klas: ..............

We gebruiken de schooldatabase (`schooldb.sql`) uit C5.1 tot en met C5.3. De drie tabellen staan onderaan dit werkblad, bij "Tabellen".

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Schrijf een cijfer met een komma op papier (6,5). In SQL typ je een punt (6.5).

## Opdracht 1: zoek de partners (samen, 5 minuten)

Dit zijn de onvoldoendes (cijfers onder 5,5), uit de tabel `cijfers`:

| cijfer_id | leerling_id | vak_id | cijfer | voornaam | naam van het vak |
| --- | --- | --- | --- | --- | --- |
| 7 | 3 | 1 | 4,5 | | |
| 12 | 5 | 1 | 5,0 | | |
| 17 | 7 | 2 | 4,0 | | |
| 24 | 7 | 3 | 5,0 | | |

**a.** (traceren) Vul de laatste twee kolommen in. Gebruik de tabellen `leerlingen` en `vakken` onderaan.

**b.** (uitleggen) Ravi staat twee keer in je antwoord. Waarom is dat goed?

**c.** (uitleggen) Schrijf in één zin op hoe je de voornaam van het eerste cijfer vond.

## Opdracht 2: samen een query schrijven (begeleid)

Eén vraag per onderdeel. Het patroon is steeds hetzelfde: `FROM` met de tabel waar je start, dan per extra tabel een `JOIN ... ON`.

**a.** (ik doe, schrijven) Welke cijfers heeft Noor? Toon de naam van het vak en het cijfer.

```sql
SELECT vakken.naam, cijfers.cijfer
FROM cijfers
JOIN leerlingen ON cijfers.leerling_id = leerlingen.leerling_id
JOIN vakken ON ........................................
WHERE ........................................;
```

**b.** (wij doen, schrijven) Welke leerlingen hebben een cijfer voor Informatica? Toon de voornaam en het cijfer, met het hoogste cijfer bovenaan.

```sql
SELECT ........................................
FROM cijfers
JOIN ........................................
JOIN ........................................
WHERE ........................................
ORDER BY ........................................;
```

**c.** (jij doet, schrijven) Welke docent, welk vak en welk cijfer hoort bij Ravi? Schrijf de hele query zelf op.

Hoeveel rijen verwacht je? ........

## Opdracht 3: lezen, voorspellen, fouten opsporen (ongeveer 2 minuten per onderdeel)

**a.** (traceren) Schrijf op wat deze query geeft. De volgorde van de rijen mag anders zijn. Gebruik de tabel `cijfers` onderaan.

```sql
SELECT leerlingen.voornaam, vakken.naam
FROM cijfers
JOIN leerlingen ON cijfers.leerling_id = leerlingen.leerling_id
JOIN vakken ON cijfers.vak_id = vakken.vak_id
WHERE cijfers.cijfer >= 9;
```

**b.** (traceren en uitleggen) Iemand vergeet de ON-regel:

```sql
SELECT leerlingen.voornaam, cijfers.cijfer
FROM cijfers
JOIN leerlingen
WHERE cijfers.cijfer < 5.5;
```

Zonder ON weet de database niet welke rijen bij elkaar horen. Hij combineert dan elke rij van `cijfers` met elke rij van `leerlingen`. Hoeveel rijen krijg je? Reken het uit.

Hoeveel rijen: ........ Welke regel moet erbij?

**c.** (uitleggen) Je typt `SELECT leerling_id, cijfers.cijfer FROM cijfers JOIN leerlingen ON cijfers.leerling_id = leerlingen.leerling_id` en krijgt de melding `ambiguous column name: leerling_id`. Wat betekent dat, en hoe los je het op?

## Opdracht 4: zelf schrijven (havo, ongeveer 7 minuten)

**a.** (schrijven) Per vak: de naam van het vak en het aantal cijfers. Welk vak komt niet voor in je resultaat?

**b.** (schrijven) Welke leerlingen uit Utrecht hebben een cijfer van 8 of hoger? Toon voornaam, vaknaam en cijfer.

**c.** (schrijven, extra) Hoeveel onvoldoendes (onder 5,5) heeft elke docent gegeven? De docent met de meeste bovenaan.

## Opdracht 5: LEFT JOIN (vwo, ongeveer 7 minuten)

Voorbeeld (slide 13): het aantal cijfers per leerling, ook voor Fenna, die geen cijfers heeft. `LEFT JOIN` houdt alle rijen van de tabel links ervan, ook als ze geen partner hebben. De kolommen van `cijfers` zijn dan leeg. `COUNT(cijfers.cijfer_id)` telt alleen rijen waar die kolom niet leeg is, dus Fenna krijgt 0.

```sql
SELECT leerlingen.voornaam, COUNT(cijfers.cijfer_id) AS aantal
FROM leerlingen
LEFT JOIN cijfers
  ON cijfers.leerling_id = leerlingen.leerling_id
GROUP BY leerlingen.voornaam;
```

**a.** (schrijven) Per vak: de naam van het vak en het aantal cijfers, ook voor een vak zonder cijfers. Schrijf de query met `LEFT JOIN` en `COUNT(cijfers.cijfer_id)`.

**b.** (uitleggen) Wat geeft `COUNT(*)` bij Biologie als je het in 5a gebruikt in plaats van `COUNT(cijfers.cijfer_id)`? Leg uit waarom.

**c.** (schrijven, extra) Welke leerlingen hebben nog geen cijfer voor Wiskunde? Tip: zet de voorwaarde voor het vak in de ON-regel met `AND`, en zoek de rijen waar `cijfers.cijfer_id IS NULL`.

## Opdracht 6: controleer op de computer (huiswerk, ongeveer 15 minuten)

Zet `schooldb.sql` en `vraag.py` in één map en start `python3 vraag.py` (zoals bij C5.2 en C5.3), of plak `schooldb.sql` in het gereedschap dat we bij C5.1 gebruikten. Typ een query, sluit af met een puntkomma en kijk naar het resultaat.

Een query over meer regels mag: `vraag.py` wacht tot de puntkomma. In Python kan het ook zelf:

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript(open("schooldb.sql", encoding="utf-8").read())
for rij in db.execute("SELECT voornaam FROM leerlingen"):
    print(rij)
```

Voer je antwoorden van opdracht 2 tot en met 4 (vwo: 5) uit. Klopt het aantal rijen met wat je verwachtte? Zo niet: wat was het verschil?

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
