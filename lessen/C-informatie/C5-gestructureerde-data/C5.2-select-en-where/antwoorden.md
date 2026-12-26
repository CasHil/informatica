# Antwoorden C5.2: SQL: gegevens opzoeken met SELECT en WHERE

Alle zoekopdrachten zijn uitgevoerd met Python 3 (`sqlite3`, via `vraag.py`) op `schooldb.sql`. De resultaten hieronder zijn de echte uitvoer. Bij een vraag zonder `ORDER BY` staan de rijen in de volgorde van de tabel (zo geeft SQLite ze hier terug; SQL belooft die volgorde niet, sorteren komt in C5.3).

## Opdracht 1

**a.** (T1) Bijvoorbeeld: "Geef de voornaam en de klas van de leerlingen die in Zeist wonen."

**b.** (T1) Kolommen: `voornaam` en `klas`. Rijen: de leerlingen met woonplaats Zeist (Sam, Milan en Fenna).

**c.** (T2) Eigen antwoord. Voorbeeld: "Welke docent geeft Engels?" kiest de kolom `docent` en de rij met `naam = 'Engels'`. Controleer dat er zowel kolommen als rijen gekozen zijn (ook als je alle rijen wilt).

## Opdracht 2

**Voorspel.** (T1) Noor, Yara, Lotte en Fenna: 4 rijen. Veelgemaakte fout: 8 rijen (alle leerlingen, de `WHERE` niet gelezen) of de klas erbij zetten (de `SELECT` niet gelezen).

**Pas aan.** (T1)

```sql
SELECT voornaam, woonplaats
FROM leerlingen
WHERE klas = '4H';
```

Geeft Sam (Zeist), Daan (Utrecht), Milan (Zeist) en Ravi (Bunnik): 4 rijen. Veelgemaakte fouten: `'4h'` of `4H` zonder aanhalingstekens; de kolom woonplaats vergeten.

**a.** (T1)

```sql
SELECT cijfer_id, vak_id, cijfer
FROM cijfers
WHERE cijfer < 5.5;
```

| cijfer_id | vak_id | cijfer |
| --- | --- | --- |
| 7 | 1 | 4.5 |
| 12 | 1 | 5.0 |
| 17 | 2 | 4.0 |
| 24 | 3 | 5.0 |

4 rijen. Veelgemaakte fout: `<=` in plaats van `<`: dan komt cijfer 13 en 21 (5.5, een voldoende) ook mee: 6 rijen.

**b.** (T1)

```sql
SELECT voornaam, klas
FROM leerlingen
WHERE woonplaats = 'Utrecht' AND klas = '4V';
```

| voornaam | klas |
| --- | --- |
| Noor | 4V |
| Lotte | 4V |

2 rijen. Veelgemaakte fouten: `SELECT *` (te veel kolommen), `OR` in plaats van `AND` (5 rijen: Noor, Daan, Yara, Lotte en Fenna, want elke 4V-leerling of elke Utrechter komt mee), `Utrecht` zonder aanhalingstekens (`no such column: Utrecht`).

## Opdracht 3

| | Zoekopdracht | Aantal rijen | Resultaat |
| --- | --- | --- | --- |
| a (T1) | `SELECT * FROM leerlingen WHERE woonplaats = 'Bunnik';` | 2 | Yara (4V) en Ravi (4H), met alle kolommen |
| b (T1) | `SELECT naam, docent FROM vakken;` | 4 | Wiskunde Smit, Engels Bakker, Informatica Visser, Biologie Mulder |
| c (T1) | `SELECT cijfer_id, cijfer FROM cijfers WHERE leerling_id = 7;` | 3 | (17, 4.0), (18, 6.0), (24, 5.0) |
| d (T1) | `SELECT voornaam FROM leerlingen WHERE klas = '4H' AND woonplaats = 'Zeist';` | 2 | Sam en Milan |

Bij 3b haal je de `WHERE` weg en voeg je een kolom toe: alle rijen doen mee. Wie hier `WHERE` toevoegt: een vraag kiest ook rijen, maar dat mogen ze allemaal zijn.

**e.** (T1) Eigen antwoord. Goed is: de leerling vergelijkt met de tabel hierboven en noemt wat hij verkeerd las (tabel, rijen of kolommen).

**f.** (I)

| Wat je typt | Melding of resultaat |
| --- | --- |
| `SELEKT * FROM leerlingen;` | `Fout: near "SELEKT": syntax error` |
| `SELECT * FROM leerlingen WHERE woonplaats = Zeist;` | `Fout: no such column: Zeist` |
| `SELECT * FROM leerlingen WHERE woonplaats = 'zeist';` | geen melding, 0 rijen |

**g.** (I) Het eerste woord is geen SQL-woord (typefout). Zonder aanhalingstekens leest SQLite `Zeist` als de naam van een kolom, en die bestaat niet. Bij `'zeist'` klopt de zoekopdracht, maar tekst is hoofdlettergevoelig: er is geen rij met precies `zeist`, dus 0 rijen. Een zoekopdracht zonder fout kan dus toch niets opleveren; dat is geen foutmelding. De exacte tekst van de melding kan per SQLite-versie iets verschillen.

## Opdracht 4 (havo)

**a.** (T1)

```sql
SELECT cijfer_id, cijfer FROM cijfers WHERE vak_id = 2 AND cijfer >= 8;
```

| cijfer_id | cijfer |
| --- | --- |
| 5 | 9.0 |
| 16 | 8.0 |

**b.** (T2)

```sql
SELECT * FROM cijfers WHERE datum > '2026-10-31';
```

6 rijen: cijfer_id 19 tot en met 24.

**c.** (T2) `>` werkt omdat de datum als jaar-maand-dag is opgeschreven: dan staat de volgorde van de tekst gelijk aan de volgorde in de tijd. Bij dag-maand-jaar werkt het niet.

**d.** (T1)

```sql
SELECT * FROM cijfers WHERE leerling_id = 3 AND cijfer < 6;
```

1 rij: cijfer_id 7 (leerling 3, vak 1, 4.5, 2026-09-18). Het cijfer 6.0 (cijfer_id 8 en 20) valt af, want 6.0 is niet kleiner dan 6.

**e.** (T1)

```sql
SELECT voornaam FROM leerlingen WHERE woonplaats <> 'Zeist';
```

5 rijen: Noor, Daan, Yara, Lotte, Ravi.

## Opdracht 5 (vwo)

**a.** (I)

| Zoekopdracht | Aantal | Voornamen |
| --- | --- | --- |
| zonder haakjes | 5 | Noor, Yara, Lotte, Ravi, Fenna |
| met haakjes | 1 | Ravi |

**b.** (I) Zonder haakjes gaat `AND` eerder dan `OR`: de zoekopdracht betekent "4V, of (Bunnik en Ravi)". Met haakjes: "(4V of Bunnik), en Ravi". Regel: `AND` bindt sterker dan `OR`; zet haakjes zodat het duidelijk is wat je bedoelt.

**c.** (T2) `SELECT voornaam FROM leerlingen WHERE klas = '4V' OR woonplaats = 'Bunnik';`: 5 rijen: Noor, Yara, Lotte, Ravi, Fenna. (Yara voldoet aan allebei en komt één keer voor.)

**d.** (T2)

```sql
SELECT * FROM cijfers WHERE (vak_id = 1 OR vak_id = 3) AND cijfer < 5.5;
```

3 rijen: cijfer_id 7, 12 en 24.

**e.** (T2) Zonder haakjes (`WHERE vak_id = 1 OR vak_id = 3 AND cijfer < 5.5`) geeft SQL 11 rijen: alle tien cijfers voor Wiskunde, plus cijfer 24 (Informatica, 5.0). Dat komt doordat `AND` eerder gaat: "vak 1, of (vak 3 en onder 5.5)".

## Opdracht 6

**a.** (T2)

```python
for leerling in leerlingen:
    if leerling["klas"] == "4H" and leerling["woonplaats"] == "Zeist":
        print(leerling["voornaam"])
```

Uitvoer: `Sam` en `Milan`, gelijk aan 3d.

**b.** (T2)

```python
for cijfer in cijfers:
    if cijfer["cijfer"] < 5.5:
        print(cijfer["cijfer_id"], cijfer["cijfer"])
```

Uitvoer: `7 4.5`, `12 5.0`, `17 4.0`, `24 5.0`. Dezelfde rijen als 2a, zonder de kolom `vak_id`.

**c.** (I)

```python
for leerling in leerlingen:
    if (leerling["klas"] == "4V" or leerling["woonplaats"] == "Bunnik") and leerling["voornaam"] == "Ravi":
        print(leerling["voornaam"])
```

Uitvoer: `Ravi`.

**d.** (I)

| SQL | Python |
| --- | --- |
| `=` | `==` |
| `<>` | `!=` |
| `AND` | `and` |
| `FROM leerlingen` | `for leerling in leerlingen:` |
| `SELECT voornaam` | `print(leerling["voornaam"])` |

De `WHERE` is de `if` in de lus. Het verschil: in SQL zeg je wat je wilt hebben, in Python schrijf je hoe de computer het moet zoeken.

## Opdracht 7 (extra)

**a.** (T1)

```sql
SELECT voornaam, klas
FROM leerlingen
WHERE klas = '4V'
  AND woonplaats = 'Utrecht';
```

De vinkjes bij voornaam en klas bepalen de kolommen van `SELECT`. De twee voorwaarden in twee kolommen worden samen `AND`. Tekst staat tussen enkele aanhalingstekens.

**b.** (T1) Noor (4V, Utrecht) en Lotte (4V, Utrecht): 2 rijen. De woonplaats staat niet in het resultaat, maar de voorwaarde werkt wel.

**c.** (T2) Vinkjes bij voornaam en klas, voorwaarde `< 4` onder leerling_id.

**d.** (T2) `SELECT voornaam, klas FROM leerlingen WHERE leerling_id < 4;` Resultaat: Sam (4H), Noor (4V) en Daan (4H).

**e.** (I) Voorbeeld: een voordeel is dat je geen regels hoeft te onthouden en geen schrijffout in `SELECT` of `WHERE` kunt maken. Een nadeel is dat een formulier minder kan dan SQL en dat SQL overal werkt waar een database is. Elk redelijk antwoord met één voordeel en één nadeel is goed.

**f.** (I) Niet met één regel voorwaarden: voorwaarden in twee kolommen betekenen samen `AND`. Goed is bijvoorbeeld: een tweede regel voorwaarden die "of" betekent (`4V` onder klas op regel 1, `Bunnik` onder woonplaats op regel 2). Een rij doet mee als hij aan minstens één regel voldoet. In SQL: `WHERE klas = '4V' OR woonplaats = 'Bunnik'`: 5 rijen (Noor, Yara, Lotte, Ravi, Fenna). Ook goed: het formulier twee keer invullen en de dubbele namen weghalen.

## Exit-ticket

1. (R) `SELECT` kiest de kolommen, `WHERE` kiest de rijen (doel 1). Ook goed: `FROM` kiest de tabel. Wie ze omdraait, leest `WHERE` als "welke gegevens".
2. (T1) `SELECT voornaam FROM leerlingen WHERE klas = '4H';` (doel 2). Resultaat: Sam, Daan, Milan, Ravi. Fouten: `SELECT *`, `klas = 4H` zonder aanhalingstekens, `WHERE` voor `FROM`.
3. (T1) 2 rijen (doel 3): cijfer_id 5 (9.0) en 16 (8.0). Wie 3 antwoordt, telt 7.0 mee: 7.0 is niet groter dan 7.
