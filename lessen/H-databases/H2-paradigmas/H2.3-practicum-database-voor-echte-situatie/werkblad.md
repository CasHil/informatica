# Werkblad H2.3: Practicum: een database voor een echte situatie

Naam: ............................................  Klas: ..............  Partner: ............................................

**Dit leer je.** Je ontwerpt en bouwt een database die de vragen van zijn gebruikers kan beantwoorden.

Je bouwt met je partner de database van een repaircafé, in drie mijlpalen. Eén van jullie typt, de ander leest mee. Wissel bij elke mijlpaal. Je docent deelt `bouw.py`, `rijen.sql` en `tabellen_sjabloon.sql` uit.

| Mijlpaal | Wat | Tijd | Afgetekend door |
| --- | --- | --- | --- |
| 1 | Het model op papier, getest met de vragen | 8 min | docent |
| 2 | De database draait: tabellen met regels, rijen geladen | 11 min | buurtweetal (het tweetal naast je) |
| 3 | De regels bewezen met drie foute rijen, en vraag 1 beantwoord | 7 min | buurtweetal |

## Opdracht 1: test het model van de kantine

De kantine heeft drie tabellen: `leerlingen(leerling_id, naam, klas)`, `bestellingen(bestelling_id, leerling_id, datum)` en `broodjes(broodje_id, broodje, prijs)`.

**a.** Voorspel bij elke vraag of dit model hem kan beantwoorden. Schrijf J of N op voordat de docent klikt.

| | vraag | mijn voorspelling | na de klik: J of N |
| --- | --- | --- | --- |
| 1 | Hoeveel bestellingen deed elke leerling? | | |
| 2 | Hoe vaak is broodje kaas besteld? | | |
| 3 | Welke leerlingen bestelden hummus? | | |

**b.** Welke kolom ontbreekt, en in welke tabel?

.........................................................................................................

**c.** Hoeveel vragen gaan er mis door die ene ontbrekende kolom?

.........................................................................................................

> **Zo werkt het.** Een pad is de rij tabellen waar je langs komt om een vraag te beantwoorden, met een verwijzing tussen elke twee. Stopt het pad ergens, dan mist je model iets. Dat testen heet de vragentest.

## Opdracht 2: zet een pad om in een SELECT

De vraag is: welke leerling bestelde welk broodje? Het pad is `leerlingen`, `bestellingen`, `broodjes`.

**a.** Vul de `SELECT` in terwijl de docent hem bouwt. Begin bij de tabel in het midden (de tabel met de verwijzingen).

```sql
SELECT .......................................
FROM ................
JOIN ................ ON .............................. = ..............................
JOIN ................ ON .............................. = ..............................
```

**b.** Hoeveel `JOIN`s heeft een pad met 5 tabellen?

.........................................................................................................

**c.** Pas de `SELECT` uit a aan, zodat hij ook de datum van de bestelling toont.

.........................................................................................................

## Het verhaal: Repaircafé De Schroef

Repaircafé De Schroef is elke eerste zaterdag van de maand open in een buurthuis. Bezoekers brengen kapotte spullen mee: een fiets, een lamp, een jas. Het café heeft drie tafels: Fietsen (in de Hal), Elektronica (in Zaal 1) en Kleding (in Zaal 2). Aan elke tafel zitten vrijwilligers. Een vrijwilliger zit altijd aan één tafel.

Het café bewaart van elke vrijwilliger de naam, en van elke bezoeker de naam en de wijk (Noord, Zuid of Oost). Niet elke bezoeker wil zijn wijk zeggen.

Bij elke reparatie schrijft het café op: welke bezoeker het voorwerp bracht, welke vrijwilliger eraan werkte, wat het voorwerp is, de datum, en de uitkomst: gerepareerd, niet gelukt of onderdeel besteld. Komt een bezoeker volgende maand terug met hetzelfde voorwerp, dan is dat een nieuwe reparatie. Een bezoeker komt vaak terug en een vrijwilliger repareert vaak.

De drie vragen van het café:

1. Hoeveel spullen bracht elke bezoeker?
2. Hoeveel spullen repareerde elke vrijwilliger? (Alleen uitkomst gerepareerd telt.)
3. Hoeveel spullen zijn per ruimte gerepareerd?

## Opdracht 3: teken het model op papier (mijlpaal 1)

**a.** Teken het ER-diagram op de achterkant of op een los blad: kaders met attributen, de sleutel onderstreept, en lijnen met een werkwoord en een 1 of N bij elk kader.

**b.** Doe de vragentest. Schrijf bij elke vraag het pad door je model op, en zet een kruisje als het pad doorloopt.

| vraag | pad (tabellen in volgorde) | loopt het door? |
| --- | --- | --- |
| 1 Hoeveel spullen bracht elke bezoeker? | | |
| 2 Hoeveel repareerde elke vrijwilliger? | | |
| 3 Hoeveel per ruimte gerepareerd? | | |

**c.** Eén van de entiteiten is eigenlijk een tussentabel. Welke, en tussen welke twee entiteiten?

.........................................................................................................

> **Mijlpaal 1 is af als** elke entiteit een sleutel heeft, elke lijn een 1 en een N, en alle drie de paden doorlopen. Bij het aftekenen krijg je het namenblad (laatste bladzijde).

## Opdracht 4: bouw de database (mijlpaal 2)

**a.** Schrijf op in welke volgorde je de rijen van de vier tabellen vult. Een rij kan alleen verwijzen naar een rij die al bestaat.

.........................................................................................................

**b.** Schrijf `tabellen.sql` met de namen van het namenblad. Havo: open `tabellen_sjabloon.sql`, vul de puntjes in en sla het op als `tabellen.sql`. Vwo: schrijf het zelf. Elke tabel krijgt een sleutel, `NOT NULL` waar het verhaal zegt dat iets er altijd is, en `REFERENCES` bij elke verwijzing. De wijk mag leeg blijven.

**c.** Open `bouw.py` in Thonny en klik op de groene startknop. Typ deze vier regels:

```
nieuw
@tabellen.sql
@rijen.sql
tabellen
```

Je moet vier tabellen zien, met 3, 5, 6 en 14 rijen, en pijlen (`->`) achter de verwijzingen. Schrijf op wat `tabellen` over `reparaties` zegt.

.........................................................................................................

Het buurtweetal leest de verwijzingen voor en tekent af: ............ (naam)

## Opdracht 5: bewijs dat het werkt (mijlpaal 3)

**a.** Voorspel bij elke foute rij welke melding komt: `UNIQUE`, `NOT NULL` of `FOREIGN KEY`. Typ de rij daarna in `bouw.py` en schrijf de melding op.

| rij | voorspelling | echte melding | welke regel hield hem tegen? |
| --- | --- | --- | --- |
| 1 een reparatie van vrijwilliger 9: `INSERT INTO reparaties (reparatie_id, bezoeker_id, vrijwilliger_id, voorwerp, datum, uitkomst) VALUES (15, 1, 9, 'fiets', '2026-11-07', 'gerepareerd');` | | | |
| 2 een vrijwilliger zonder tafel: `INSERT INTO vrijwilligers (vrijwilliger_id, naam) VALUES (6, 'Eva');` | | | |
| 3 een tweede tafel Kleding: `INSERT INTO tafels (tafel, ruimte) VALUES ('Kleding', 'Hal');` | | | |

**b.** Beantwoord vraag 1: hoeveel spullen bracht elke bezoeker? Havo: vul de puntjes in. Vwo: schrijf de `SELECT` zelf.

```sql
SELECT bezoekers.naam, COUNT(*)
FROM ..............
JOIN bezoekers ON ............................ = ............................
GROUP BY ..............;
```

Uitkomst:

.........................................................................................................

Het buurtweetal tekent af: ............ (naam)

**c.** Beantwoord vraag 2: hoeveel spullen repareerde elke vrijwilliger? Alleen `gerepareerd` telt. Schrijf de `SELECT` en de uitkomst op.

.........................................................................................................

.........................................................................................................

**d.** Beantwoord vraag 3: hoeveel spullen zijn per ruimte gerepareerd? Schrijf de `SELECT` en de uitkomst op.

.........................................................................................................

.........................................................................................................

## Opdracht 6: breid het model uit (vwo)

**a.** Het café wil dat `uitkomst` alleen `gerepareerd`, `niet gelukt` of `onderdeel besteld` kan zijn. Schrijf op welke regel je aan `CREATE TABLE` toevoegt.

.........................................................................................................

**b.** Typ `nieuw`, `@tabellen.sql` en `@rijen.sql`. Voeg dan een reparatie toe met uitkomst `kapot`. Schrijf de melding op.

.........................................................................................................

**c.** Soms werken twee vrijwilligers aan één voorwerp. Schrijf de `CREATE TABLE` van een nieuwe tabel `helpers(helper_id, reparatie_id, vrijwilliger_id)`.

.........................................................................................................

.........................................................................................................

**d.** Welke kolom verdwijnt dan uit `reparaties`, en welk pad loopt vraag 2 nu?

.........................................................................................................

**e.** (extra) Bestaat er een foute rij die al je regels toch toelaten? Typ er een. Bedenk daarna een regel die hem tegenhoudt.

.........................................................................................................

## Exit-ticket (alleen, op een apart briefje met je naam)

1. Het model is `klanten(klant_id, naam)`, `bestellingen(bestelling_id, klant_id, datum)` en `producten(product_id, naam, prijs)`. De vraag is: welke klanten kochten een fietsbel? Wat ontbreekt?
2. In welke volgorde vul je `klanten`, `bestellingen` en `producten`?
3. Het pad is `reparaties`, `vrijwilligers`, `tafels`. Schrijf de twee `JOIN`-regels. `FROM reparaties` staat er al.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Leg je vinger op de eerste tabel van de vraag. Kun je over een verwijzing naar de volgende?
- **Opdracht 1, hint 2.** Kijk welke kolommen `bestellingen` heeft. Welke wijst naar `leerlingen`, en welke naar `broodjes`?
- **Opdracht 2, hint 1.** Welke tabel wijst naar de andere twee? Die komt achter `FROM`.
- **Opdracht 2, hint 2.** Na `ON` staat links de kolom die wijst: `bestellingen.leerling_id`.
- **Opdracht 3, hint 1.** Onderstreep in het verhaal de dingen waarvan het café iets bewaart.
- **Opdracht 3, hint 2.** Bij elke lijn: hoeveel van het ene horen bij één van het andere? Kijk daarna andersom.
- **Opdracht 3, hint 3.** Begin met de kaders tafel en vrijwilliger. Een vrijwilliger zit aan één tafel.
- **Opdracht 4, hint 1.** Welke tabel verwijst nergens naar? Die kun je als eerste vullen.
- **Opdracht 4, hint 2.** Krijg je een foutmelding? Lees hem voor. Vergelijk je namen met het namenblad.
- **Opdracht 5, hint 1.** Wat is er vreemd aan de rij: iets leeg, iets dubbel of iets dat niet bestaat?
- **Opdracht 5, hint 2.** Bij b: zoek in welke tabel de verwijzing naar de bezoeker staat. Die komt achter `FROM`.
- **Opdracht 5, hint 3.** Bij c is de volgorde: `SELECT`, `FROM`, `JOIN ... ON`, `WHERE`, `GROUP BY`.
- **Opdracht 6, hint 1.** Voorbeeld met een andere kolom: `maat TEXT NOT NULL CHECK (maat IN ('S', 'M', 'L'))`. Alleen die drie waarden mogen.
- **Opdracht 6, hint 2.** Bij c: `helpers` lijkt op `reparaties`. Hij heeft ook twee verwijzingen.

&nbsp;

---

## Namenblad (je krijgt het bij mijlpaal 1)

Gebruik precies deze namen, zodat `rijen.sql` past. Een datum is tekst, zoals `2026-11-07`.

| tabel | kolommen |
| --- | --- |
| `tafels` | `tafel` (tekst), `ruimte` (tekst) |
| `vrijwilligers` | `vrijwilliger_id` (heel getal), `naam` (tekst), `tafel` (tekst) |
| `bezoekers` | `bezoeker_id` (heel getal), `naam` (tekst), `wijk` (tekst) |
| `reparaties` | `reparatie_id` (heel getal), `bezoeker_id` (heel getal), `vrijwilliger_id` (heel getal), `voorwerp` (tekst), `datum` (tekst), `uitkomst` (tekst) |
