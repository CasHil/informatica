# Antwoorden C5.3: SQL: sorteren, tellen en groeperen

Alle zoekopdrachten zijn uitgevoerd met Python 3 (`sqlite3`, via `vraag.py`) op `schooldb.sql`. De resultaten hieronder zijn de echte uitvoer. Zonder `ORDER BY` belooft SQL geen volgorde; bij gelijke waarden in een `ORDER BY` ook niet. In SQLite komen gelijke waarden hier in de volgorde van de tabel; zeg dat niet als regel tegen de leerlingen.

## Opdracht 1

**a.** (T1)

| vak_id | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| aantal cijfers | 10 | 6 | 8 | 0 |

**b.** (T2) Goede aanpakken: streepjes per vak_id terwijl je de kolom afloopt; of eerst alle rijen van vak 1 aanstrepen, dan vak 2, enzovoort; of de rijen eerst op vak_id sorteren en dan per blok tellen. Alle drie zijn dezelfde twee stappen: gelijke waarden bij elkaar zetten, dan per stapel tellen. Dat is wat `GROUP BY` met `COUNT(*)` doet.

**c.** (T1) Ja: 10 + 6 + 8 + 0 = 24 rijen. Vak 4 (Biologie) heeft nog geen cijfers, dus 0.

## Opdracht 2

**Voorspel.** (T1) 4.0, 5.0, 6.0: de drie cijfers van leerling 7, van laag naar hoog. Veelgemaakte fout: 4.0, 6.0, 5.0 (de volgorde van de tabel aanhouden in plaats van sorteren).

**Pas aan.** (T1)

```sql
SELECT cijfer
FROM cijfers
WHERE leerling_id = 7
ORDER BY cijfer DESC;
```

Geeft 6.0, 5.0, 4.0. Veelgemaakte fouten: `DESC` voor `ORDER BY` of voor `WHERE`; `DESC` weglaten.

**a.** (T1)

```sql
SELECT woonplaats, COUNT(*) AS aantal
FROM leerlingen
GROUP BY woonplaats
ORDER BY woonplaats;
```

| woonplaats | aantal |
| --- | --- |
| Bunnik | 2 |
| Utrecht | 3 |
| Zeist | 3 |

3 rijen; 2 + 3 + 3 = 8 leerlingen. De naam `aantal` mag anders, de `AS` mag ook weg (dan heet de kolom `COUNT(*)`).

**b.** (T1)

```sql
SELECT voornaam
FROM leerlingen
WHERE klas = '4H'
ORDER BY voornaam DESC;
```

Resultaat: Sam, Ravi, Milan, Daan. Veelgemaakte fouten: `ORDER BY` voor `WHERE` (`near "WHERE": syntax error`); `DESC` vergeten (Daan, Milan, Ravi, Sam); `klas = 4H` zonder aanhalingstekens.

## Opdracht 3

| | Zoekopdracht | Resultaat |
| --- | --- | --- |
| a (T1) | `SELECT cijfer_id, cijfer FROM cijfers WHERE vak_id = 2 ORDER BY cijfer;` | 6 rijen: (17, 4.0), (13, 5.5), (8, 6.0), (2, 7.0), (16, 8.0), (5, 9.0). Bovenaan cijfer_id 17 |
| b (T1) | `SELECT COUNT(*) FROM cijfers WHERE leerling_id = 7;` | één rij: 3 |
| c (T1) | `SELECT klas, COUNT(*) AS aantal FROM leerlingen GROUP BY klas;` | 2 rijen: 4H 4 en 4V 4 |
| d (T2) | `SELECT leerling_id, COUNT(*) AS aantal FROM cijfers GROUP BY leerling_id;` | 7 rijen: leerling 1: 4, 2: 4, 3: 4, 4: 2, 5: 4, 6: 3, 7: 3. Fenna (8) staat er niet bij |

Bij 3d zeggen veel leerlingen "8 rijen". Fenna heeft geen cijfers, dus er is geen groep voor leerling_id 8. Dit hoort bij de ontdekking van slide 4 (vak 4) en komt terug bij C5.4 (JOIN).

## Opdracht 4

**a.** (T1) Eigen antwoord. Goed is: de leerling vergelijkt met de resultaten hierboven en noemt wat hij verkeerd las.

**b.** (I)

| Wat je typt | Wat je ziet |
| --- | --- |
| `SELECT vak_id, COUNT(*) FROM cijfers;` | Eén rij: `1  24`. Geen foutmelding |
| `SELECT vak_id, COUNT(*) AS aantal FROM cijfers GROUP BY vak_id WHERE aantal > 5;` | `Fout: near "WHERE": syntax error` |

**c.** (I) Eerste: zonder `GROUP BY` telt `COUNT(*)` alle 24 rijen als één groep, en SQLite zet er een willekeurige `vak_id` naast (hier 1). Dat getal betekent niets. Andere databases geven hierbij een foutmelding. Regel: elke kolom in `SELECT` is de kolom waarop je groepeert, of een telling.
Tweede: `WHERE` hoort vóór `GROUP BY`; de volgorde van de delen ligt vast. Alleen verplaatsen helpt niet: met `WHERE` vóór `GROUP BY` krijg je `misuse of aggregate: COUNT()`. `WHERE` kiest de rijen, en dan is er nog niet geteld. Vraagt iemand hoe het wel kan: dat heet `HAVING` en hoort niet bij deze les. De tekst van de melding kan per SQLite-versie iets verschillen.

## Opdracht 5 (havo)

**a.** (T2)

```sql
SELECT vak_id, COUNT(*) AS onvoldoendes
FROM cijfers
WHERE cijfer < 5.5
GROUP BY vak_id;
```

| vak_id | onvoldoendes |
| --- | --- |
| 1 | 2 |
| 2 | 1 |
| 3 | 1 |

**b.** (T1) `SELECT COUNT(*) FROM cijfers WHERE cijfer >= 8;`: één rij, 8.

**c.** (T2)

```sql
SELECT leerling_id, COUNT(*) AS onvoldoendes
FROM cijfers
WHERE cijfer < 5.5
GROUP BY leerling_id;
```

| leerling_id | onvoldoendes |
| --- | --- |
| 3 | 1 |
| 5 | 1 |
| 7 | 2 |

**d.** (T2) De andere leerling_id's (1, 2, 4, 6 en 8) staan er niet bij: zij hebben geen onvoldoendes, dus er is geen rij van hen die de `WHERE` doorlaat en dus geen groep.

**e.** (T1) `SELECT cijfer_id, cijfer FROM cijfers WHERE leerling_id = 3 ORDER BY cijfer DESC;` geeft vier rijen: (9, 7.0), (8, 6.0), (20, 6.0), (7, 4.5). De twee rijen met 6.0 mogen in de andere volgorde komen: gelijke waarden hebben geen vaste volgorde.

## Opdracht 6 (vwo)

**a.** (T2) `SELECT cijfer_id, cijfer FROM cijfers ORDER BY vak_id DESC, cijfer DESC;`: 24 rijen; de eerste drie zijn cijfer_id 11 (9.5), 23 (8.5) en 3 (8.0), allemaal vak 3. De tweede kolom beslist alleen bij gelijke waarde in de eerste. Bij gelijke waarden in beide kolommen (cijfer_id 10 en 19: allebei vak 1 en 7.5) is de volgorde nog steeds niet vastgelegd.

**b.** (T2)

```sql
SELECT vak_id, AVG(cijfer) AS gemiddelde
FROM cijfers
GROUP BY vak_id;
```

| vak_id | gemiddelde |
| --- | --- |
| 1 | 6.8 |
| 2 | 6.583333333333333 |
| 3 | 7.25 |

Afronden kan met `ROUND(AVG(cijfer), 1)`: 6.8, 6.6 en 7.3. Hetzelfde idee als `COUNT(*)`: een functie over een hele groep. Ook `MAX(cijfer)` en `MIN(cijfer)` werken zo (maximum per vak: 9.0, 9.0 en 9.5).

**c.** (T1) Twee rijen, bijvoorbeeld `Sam 4` bij 4H en `Noor 4` bij 4V.

**d.** (I) Een groep bevat vier leerlingen en dus vier voornamen; welke de database toont is toevallig. Een kolom in `SELECT` die niet de groep is en geen telling, heeft geen betekenis. Andere databases weigeren de zoekopdracht.

**e.** (I) `WHERE` gaat eerst: de rijen met een cijfer onder 5.5 blijven over (4 rijen). Daarna maakt `GROUP BY` groepen van die rijen: 3 groepen (vak 1, 2 en 3). Als je het omdraait (eerst groeperen, dan filteren) klopt de telling niet meer: dan tel je alle cijfers per vak. Daarom staat `WHERE` ook vóór `GROUP BY` in de zoekopdracht.

## Opdracht 7

**a.** (T2)

```python
aantallen = {}
for cijfer in cijfers:
    vak = cijfer["vak_id"]
    if vak in aantallen:
        aantallen[vak] += 1
    else:
        aantallen[vak] = 1
print(aantallen)
```

Uitvoer: `{1: 10, 2: 6, 3: 8}`. Dat is hetzelfde als 1a en als het resultaat van `GROUP BY vak_id`; vak 4 ontbreekt ook hier. Elke sleutel van de dictionary is een groep, de waarde is `COUNT(*)`.

**b.** (I)

```python
aantallen = {}
for cijfer in cijfers:
    if cijfer["cijfer"] < 5.5:
        vak = cijfer["vak_id"]
        if vak in aantallen:
            aantallen[vak] += 1
        else:
            aantallen[vak] = 1
print(aantallen)
```

Uitvoer: `{1: 2, 2: 1, 3: 1}`.

**c.** (I) De `if cijfer["cijfer"] < 5.5` is de `WHERE`. De dictionary die per `vak_id` telt is de `GROUP BY` met `COUNT(*)`.

**d.** (I) Met alleen `cijfers` kan het niet: vak 4 komt in die tabel niet voor. Lees ook de tabel `vakken`, geef elk vak eerst 0 en tel daarna.

```python
aantallen = {}
for vak in lees_tabel("vakken"):
    aantallen[vak["vak_id"]] = 0
for cijfer in cijfers:
    aantallen[cijfer["vak_id"]] += 1
print(aantallen)
```

Uitvoer: `{1: 10, 2: 6, 3: 8, 4: 0}`. Typ je `4` er zelf bij, dan werkt het ook, maar niet meer als er een vak bij komt.

## Exit-ticket

1. (T1) Eén rij met het getal 8 (doel 2): vak 3 heeft acht cijfers. Wie 3 of 24 zegt, leest `COUNT(*)` niet als aantal rijen na `WHERE`.
2. (T1) `SELECT voornaam FROM leerlingen ORDER BY voornaam DESC;` (doel 1). Resultaat: Yara, Sam, Ravi, Noor, Milan, Lotte, Fenna, Daan. Veelgemaakte fouten: `DESC` vergeten (Daan bovenaan), `ORDER BY` zonder kolom, of `SELECT *`.
3. (T1) Drie rijen (doel 3): Bunnik 2, Utrecht 3 en Zeist 3. De volgorde van de rijen mag anders zijn. Wie 8 antwoordt, denkt dat `GROUP BY` alle rijen laat staan.
