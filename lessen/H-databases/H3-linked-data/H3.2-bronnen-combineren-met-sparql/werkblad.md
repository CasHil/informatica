# Werkblad H3.2: Bronnen combineren met SPARQL

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Alle namen en gegevens zijn verzonnen. Opdracht 0 tot en met 4 doe je op papier. Opdracht 5 tot en met 7 hebben een computer nodig (huiswerk). In elke query staat `PREFIX ex: <http://example.org/>` bovenaan; die laat je op papier weg.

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

Elke rij hierboven is eigenlijk een paar triples. De tabel leest als: `ex:leerling7 ex:naam "Daan"`, `ex:leerling7 ex:woontIn ex:utrecht`, `ex:leerling7 ex:zitInKlas ex:klas4b`. De predicaten heten `naam`, `woontIn`, `zitInKlas`, `ligtIn`, `aantalLeden`, `speeltBij`, `trainerVan`, `inProvincie`.

## Opdracht 0: zoek met de hand

**a.** (traceren) Welke leerlingen spelen bij een club in Utrecht? ........................................

**b.** (traceren) Hoe heten ze? ........................................

**c.** (uitleggen) Hoeveel keer moest je zoeken, en wat gebruikte je van de vorige keer?

.....................................................................................

## Opdracht 1: patronen schrijven (samen en alleen)

Schrijf het patroon of de patronen op die bij de vraag horen. Gebruik `?` voor wat je zoekt. Het eerste doen we samen.

**a.** (schrijven) Welke clubs liggen in Houten? `?club ex:ligtIn ex:houten .`

**b.** (schrijven) Wie speelt bij een club in Houten?

.....................................................................................

**c.** (schrijven) Hoe heten de spelers van clubs in Zwolle?

.....................................................................................

(uitleggen) Welke variabele staat in meer dan één patroon bij b en c? ........................................

## Opdracht 2: voorspel de rijen (basis, ongeveer 3 minuten)

Schrijf op wat in de tabel komt.

**a.** (traceren) `SELECT ?x WHERE { ?x ex:woontIn ex:zeist . }`

.....................................................................................

**b.** (traceren) `SELECT ?club WHERE { ?l ex:speeltBij ?club . ?l ex:woontIn ex:utrecht . }`

.....................................................................................

**c.** (traceren) `SELECT ?naam WHERE { ?club ex:ligtIn ex:utrecht . ?l ex:speeltBij ?club . ?l ex:naam ?naam . }`

.....................................................................................

## Opdracht 3: een vraag schrijven (basis en verdieping)

Schrijf de query (zonder de PREFIX-regel) en daarna de uitkomst. Basis: a, b en c (ongeveer 5 minuten). Verdieping: alleen a en b (ongeveer 3 minuten).

**a.** (schrijven) De namen van de leerlingen in klas4b.

.....................................................................................

**b.** (schrijven) De namen van de leerlingen die in Utrecht wonen en bij een club spelen.

.....................................................................................

**c.** (schrijven) De namen van de clubs waar leerlingen uit klas4b spelen. (Mag een naam twee keer in je antwoord staan?)

.....................................................................................

## Opdracht 4: verdieping (ongeveer 7 minuten)

**a.** (schrijven) In één query kan dezelfde variabele ook in drie patronen staan. Welke leerlingen wonen en spelen in dezelfde plaats? Schrijf de query en de uitkomst (namen).

Hulp: `?l ex:woontIn ?plaats .` en `?club ex:ligtIn ?plaats .`

.....................................................................................

**b.** (schrijven) Met `FILTER` selecteer je op een getal: `FILTER (?leden > 100)`. Schrijf de query voor de clubs (naam en aantal leden) met meer dan 100 leden. Zet er `ORDER BY DESC(?leden)` achter. Wat is de uitkomst?

.....................................................................................

**c.** (schrijven) Eén naam staat twee keer in het antwoord van 3c. Met welk woord achter `SELECT` voorkom je dat? (Het woord begint met een D en betekent "elk antwoord één keer".)

.....................................................................................

## Opdracht 5: dezelfde vraag in SQL (huiswerk, verdieping, ongeveer 15 minuten, computer)

Draai `python3 naar_sql.py`. Dat maakt de tabel `triples(onderwerp, predicaat, voorwerp, bron)` in `triples.db` (zonder `ex:` en zonder aanhalingstekens).

**a.** (traceren) Vergelijk: `SELECT ?club WHERE { ?club ex:ligtIn ex:utrecht . }` is in SQL

```sql
SELECT onderwerp FROM triples
WHERE predicaat = 'ligtIn' AND voorwerp = 'utrecht';
```

Draai het in `sqlite3` (of met Python en `sqlite3`). Klopt de uitkomst met 0a?

**b.** (schrijven) Schrijf de SQL-query voor opdracht 2c (namen van spelers van clubs in Utrecht). Je hebt de tabel `triples` drie keer nodig, met `JOIN` en bijnamen (`AS c`, `AS l`, `AS n`).

**c.** (uitleggen) Wat in SQL komt overeen met een gedeelde variabele in SPARQL? Waar zit het in jouw query?

## Opdracht 6: sparql.py (huiswerk, ongeveer 15 minuten, computer)

In de map staan `sparql.py`, `school.ttl`, `club.ttl`, `gemeente.ttl` en `vraag.rq`. In de `.ttl`-bestanden staat een puntkomma achter een regel: dat is de verkorting uit H3.1 opdracht 5 (hetzelfde onderwerp, een nieuw predicaat). Draai:

`python3 sparql.py vraag.rq school.ttl club.ttl gemeente.ttl`

**a.** (traceren) Voorspel de uitvoer van `vraag.rq` en vergelijk.

**b.** (schrijven) Voer opdracht 1b, 1c en 3b in als eigen query uit. Klopt je uitkomst?

**c.** (uitleggen) Maak een bestand `extra.ttl` met één feit: `ex:leerling12 ex:speeltBij ex:domtoren .` (begin met `@prefix ex: <http://example.org/> .`). Draai `vraag.rq` opnieuw met `extra.ttl` erbij. Wat verandert er, en wat heb je aan de query veranderd?

**d.** (traceren) Maak met opzet één fout: laat de `PREFIX`-regel weg. Wat meldt `sparql.py`?

## Opdracht 7: een echte kennisbank (extra, thuis, ongeveer 15 minuten, internet)

Op query.wikidata.org kun je SPARQL op de gegevens van Wikidata loslaten. Voer in:

```sparql
SELECT ?kat WHERE { ?kat wdt:P31 wd:Q146 . } LIMIT 10
```

**a.** (uitleggen) Wat staat er in de tabel? Wat betekent dit patroon in gewone woorden?

**b.** (uitleggen) Wikidata gebruikt nummers (Q146, P31) als adressen. Waarom is dat handig, en wat is lastig voor de lezer?
