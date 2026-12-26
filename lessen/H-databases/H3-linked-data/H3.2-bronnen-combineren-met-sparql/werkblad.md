# Werkblad H3.2: SPARQL: gegevens uit meer bronnen combineren

Naam: ............................................  Klas: ..............

SPARQL is de taal waarmee je vragen stelt aan triples. Opdracht 0 tot en met 4 maak je op papier, opdracht 5 tot en met 7 op de computer. Elke query begint met `PREFIX ex: <http://example.org/>`; op papier laat je die regel weg (hij zegt wat `ex:` betekent).

## De gegevens (drie bronnen)

**School** (wie woont waar, wie zit in welke klas)

| leerling | naam | woont in | klas |
| --- | --- | --- | --- |
| leerling12 | Sam | utrecht | klas4b |
| leerling31 | Noor | houten | klas4a |
| leerling7 | Daan | utrecht | klas4b |
| leerling9 | Yara | zeist | klas4b |
| leerling5 | Mees | zwolle | klas4a |

**Clubs** (waar ligt een club, wie speelt waar)

| club | naam | ligt in | aantal leden |
| --- | --- | --- | --- |
| rijnoord | Hockeyclub Rijnoord | utrecht | 240 |
| domtoren | Schaakclub Domtoren | utrecht | 35 |
| zwaluwen | Volleybalclub Zwaluwen | houten | 90 |
| ijsselstreek | Atletiekclub IJsselstreek | zwolle | 150 |

Spelers: leerling7 en leerling9 spelen bij rijnoord, leerling31 bij zwaluwen, leerling5 bij ijsselstreek. Trainer: trainer3 (naam Sam) is trainer van rijnoord.

**Gemeente** (in welke provincie ligt een plaats)

utrecht, houten en zeist liggen in provincieUtrecht. zwolle ligt in overijssel.

> **Elke rij is een paar triples.** De rij van Daan staat als `ex:leerling7 ex:naam "Daan" .`, `ex:leerling7 ex:woontIn ex:utrecht .` en `ex:leerling7 ex:zitInKlas ex:klas4b .` De predicaten heten `naam`, `woontIn`, `zitInKlas`, `ligtIn`, `aantalLeden`, `speeltBij`, `trainerVan` en `inProvincie`.

## Opdracht 0: zoek met de hand

**a.** Welke leerlingen spelen bij een club in Utrecht?

.........................................................................................................

**b.** Hoe heten ze?

.........................................................................................................

**c.** Hoe vaak moest je zoeken, en wat gebruikte je steeds van de vorige keer?

.........................................................................................................

## Opdracht 1: schrijf patronen

Schrijf de patronen op die bij de vraag horen. Zet een `?` voor wat je zoekt. Vraag a staat er al, en vraag b doe je samen met je docent.

**a.** Welke clubs liggen in Houten? `?club ex:ligtIn ex:houten .`

**b.** Voeg een patroon toe aan a, zodat je ook ziet wie bij een club in Houten speelt.

.........................................................................................................

**c.** Hoe heten de spelers van clubs in Zwolle?

.........................................................................................................

**d.** Welke variabele staat bij b en c in meer dan één patroon?

.........................................................................................................

## Opdracht 2: voorspel de uitkomst (havo)

Schrijf op wat er in de tabel van de uitkomst komt.

**a.** `SELECT ?x WHERE { ?x ex:woontIn ex:zeist . }`

.........................................................................................................

**b.** `SELECT ?club WHERE { ?l ex:speeltBij ?club . ?l ex:woontIn ex:utrecht . }`

.........................................................................................................

**c.** `SELECT ?naam WHERE { ?club ex:ligtIn ex:utrecht . ?l ex:speeltBij ?club . ?l ex:naam ?naam . }`

.........................................................................................................

## Opdracht 3: schrijf een query

Schrijf de query zonder de `PREFIX`-regel, en daarna de uitkomst.

**a.** Geef de namen van de leerlingen in klas4b.

.........................................................................................................

**b.** Geef de namen van de leerlingen die in Utrecht wonen en bij een club spelen.

.........................................................................................................

**c.** (havo) Geef de namen van de clubs waar leerlingen uit klas4b spelen. Mag een naam twee keer in de uitkomst staan?

.........................................................................................................

## Opdracht 4: combineer meer patronen (vwo)

**a.** Welke leerlingen wonen en spelen in dezelfde plaats? Schrijf de query en de namen in de uitkomst. Gebruik `?l ex:woontIn ?plaats .` en `?club ex:ligtIn ?plaats .`

.........................................................................................................

**b.** Met `FILTER (?leden > 100)`, binnen de accolades van `WHERE` en na de patronen, houd je alleen rijen over met meer dan 100 leden. Schrijf de query voor de naam en het aantal leden van die clubs, met `ORDER BY DESC(?leden)` erachter (sorteert van hoog naar laag). Schrijf ook de uitkomst op.

.........................................................................................................

**c.** De query `SELECT ?clubnaam WHERE { ?l ex:zitInKlas ex:klas4b . ?l ex:speeltBij ?club . ?club ex:naam ?clubnaam . }` geeft één naam twee keer. Welk woord zet je achter `SELECT` om elk antwoord maar één keer te krijgen? Het begint met een D.

.........................................................................................................

## Opdracht 5: stel dezelfde vraag in SQL (vwo)

Je docent deelt `naar_sql.py` uit. Start `python3 naar_sql.py`. Dat maakt in `triples.db` de tabel `triples(onderwerp, predicaat, voorwerp, bron)`, zonder `ex:` en zonder aanhalingstekens. `voorwerp` is hier het object van de triple.

**a.** De query `SELECT ?club WHERE { ?club ex:ligtIn ex:utrecht . }` is in SQL:

```sql
SELECT onderwerp FROM triples
WHERE predicaat = 'ligtIn' AND voorwerp = 'utrecht';
```

Voer deze SQL uit, in `sqlite3` of met Python. Klopt de uitkomst met de tabel Clubs bovenaan het werkblad?

.........................................................................................................

**b.** Schrijf de SQL voor opdracht 2c: de namen van spelers van clubs in Utrecht. Je hebt de tabel `triples` drie keer nodig, met `JOIN` en de bijnamen `AS c`, `AS l` en `AS n`.

.........................................................................................................

.........................................................................................................

**c.** Wat komt in SQL overeen met een variabele die in twee patronen staat? Wijs het aan in je query.

.........................................................................................................

## Opdracht 6: draai je queries met sparql.py

Je docent deelt `sparql.py`, `school.ttl`, `club.ttl`, `gemeente.ttl` en `vraag.rq` uit. Zet ze in één map. De puntkomma in de `.ttl`-bestanden is de verkorting van vorige les: hetzelfde onderwerp, een nieuw predicaat. Start:

`python3 sparql.py vraag.rq school.ttl club.ttl gemeente.ttl`

**a.** Voorspel de uitvoer van `vraag.rq`. Vergelijk daarna.

.........................................................................................................

**b.** Voer je antwoorden op 1b, 1c en 3b uit als eigen query. Klopt je uitkomst?

.........................................................................................................

**c.** Maak een bestand `extra.ttl` met de regel `@prefix ex: <http://example.org/> .` en het feit `ex:leerling12 ex:speeltBij ex:domtoren .` Start `vraag.rq` opnieuw met `extra.ttl` erbij. Wat verandert er in de uitvoer?

.........................................................................................................

**d.** Moest je de query daarvoor aanpassen? Leg uit waarom wel of niet.

.........................................................................................................

**e.** Haal de `PREFIX`-regel uit `vraag.rq` en start opnieuw. Wat meldt `sparql.py`?

.........................................................................................................

## Opdracht 7: vraag een echte kennisbank (extra)

Op query.wikidata.org stel je SPARQL-vragen aan de gegevens van Wikidata. Voer in (`wdt:P31` betekent "is een", `wd:Q146` is "huiskat"):

```sparql
SELECT ?kat WHERE { ?kat wdt:P31 wd:Q146 . } LIMIT 10
```

**a.** Wat zegt dit patroon in gewone woorden?

.........................................................................................................

**b.** Wikidata gebruikt nummers als adressen, zoals Q146 en P31. Noem een voordeel en een nadeel daarvan.

.........................................................................................................
