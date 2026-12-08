# Werkblad H2.3: Practicum, een database voor een echte situatie

Naam: ............................................  Klas: ..............  Partner: ............................................

Je bouwt met een partner de database van een repaircafé, in drie mijlpalen. Alle namen en gegevens zijn verzonnen. Je werkt met `bouw.py` (de versie van deze les, in de map met `rijen.sql`). Typer en meelezer: wissel bij elke mijlpaal.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

| Mijlpaal | Wat | Af om | Afgetekend door |
| --- | --- | --- | --- |
| 1 | Het model op papier, met de vragentest | | docent |
| 2 | De database draait: tabellen met regels, rijen geladen | | buurtweetal |
| 3 | De regels bewezen met drie foute rijen, en vraag 1 beantwoord | | docent |

## Opdracht 1: kan dit model de vragen aan?

De kantine heeft drie tabellen: `leerlingen(leerling_id, naam, klas)`, `bestellingen(bestelling_id, leerling_id, datum)` en `broodjes(broodje_id, broodje, prijs)`. Voorspel bij elke vraag: kan dit model hem beantwoorden? Schrijf J of N, vóór de docent klikt.

| | vraag | mijn voorspelling | wat gebeurt er |
| --- | --- | --- | --- |
| 1 | Hoeveel bestellingen deed elke leerling? | | |
| 2 | Hoe vaak is broodje kaas besteld? | | |
| 3 | Welke leerlingen bestelden hummus? | | |

**b.** (uitleggen) Wat ontbreekt in het model, en in welke tabel? ......................................................................

**c.** (uitleggen) Hoeveel vragen zijn er stuk door die ene ontbrekende kolom? ..........

## Opdracht 2: van pad naar SELECT

De vraag is: welke leerling bestelde welk broodje. Het pad is `leerlingen`, `bestellingen`, `broodjes`. Vul de `SELECT` in terwijl de docent hem bouwt (schrijven). Begin bij de tabel in het midden.

```sql
SELECT .......................................
FROM ................
JOIN ................ ON .............................. = ..............................
JOIN ................ ON .............................. = ..............................
```

**b.** (uitleggen) Hoeveel `JOIN`s heeft een pad met 5 tabellen? ..........

## Het verhaal: Repaircafé De Schroef

Repaircafé De Schroef is elke eerste zaterdag van de maand open in een buurthuis. Bezoekers brengen kapotte spullen mee: een fiets, een lamp, een jas. Het café heeft drie tafels: Fietsen (in de Hal), Elektronica (in Zaal 1) en Kleding (in Zaal 2). Aan elke tafel zitten vrijwilligers. Een vrijwilliger zit altijd aan één tafel.

Het café bewaart van elke vrijwilliger de naam, en van elke bezoeker de naam en de wijk (Noord, Zuid of Oost). Niet elke bezoeker wil zijn wijk zeggen.

Bij elke reparatie schrijft het café op: welke bezoeker het voorwerp bracht, welke vrijwilliger eraan werkte, wat het voorwerp is, de datum, en de uitkomst: gerepareerd, niet gelukt of onderdeel besteld. Komt een bezoeker volgende maand terug met hetzelfde voorwerp, dan is dat een nieuwe reparatie. Een bezoeker komt vaak terug en een vrijwilliger repareert vaak.

De drie vragen van het café:

1. Hoeveel spullen bracht elke bezoeker?
2. Hoeveel spullen repareerde elke vrijwilliger? (Alleen uitkomst gerepareerd telt.)
3. Hoeveel spullen zijn per ruimte gerepareerd?

## Opdracht 3: het model op papier (mijlpaal 1)

**a.** Teken het ER-diagram (H1.2): kaders met attributen, de sleutel onderstreept, lijnen met een werkwoord en een 1 of N bij elk kader. Gebruik de achterkant of een los blad.

**b.** De vragentest. Schrijf bij elke vraag het pad door je model op, en zet een kruisje als het pad doorloopt.

| vraag | pad (tabellen in volgorde) | loopt het door? |
| --- | --- | --- |
| 1 Hoeveel spullen bracht elke bezoeker? | | |
| 2 Hoeveel repareerde elke vrijwilliger? | | |
| 3 Hoeveel per ruimte gerepareerd? | | |

**c.** Eén van de entiteiten is eigenlijk een tussentabel tussen twee andere. Welke, en tussen welke twee? ...............................................

Mijlpaal 1 is af als: elke entiteit een sleutel heeft, elke lijn een 1 en een N, en alle drie de paden doorlopen. Docent: ............

## Opdracht 4: de database bouwen (mijlpaal 2)

Pak het namenblad (laatste bladzijde) bij het aftekenen van mijlpaal 1.

**a.** In welke volgorde vul je de rijen van de vier tabellen? Schrijf de pijlen: wie wijst naar wie?

.........................................................................................................

**b.** (schrijven) Schrijf `tabellen.sql`. Havo: open `tabellen_sjabloon.sql` en vul de gaten (`........`) in. Vwo: schrijf het zelf, met het model naast je. Elke tabel krijgt: een sleutel, `NOT NULL` waar het verhaal zegt dat iets er altijd is, en `REFERENCES` bij elke verwijzing. De wijk van een bezoeker mag leeg blijven.

**c.** (traceren) In `bouw.py` typ je achter elkaar:

```
nieuw
@tabellen.sql
@rijen.sql
tabellen
```

Controleer: zijn het vier tabellen, met 3, 5, 6 en 14 rijen? Staan de pijlen (`->`) achter de verwijzingen? Schrijf op wat `tabellen` zegt over `reparaties`:

.........................................................................................................

Tweetal ernaast leest de verwijzingen voor en tekent af: ............ (naam)

## Opdracht 5: bewijs dat het werkt (mijlpaal 3)

**a.** (traceren) Voorspel bij elke foute rij welke melding komt (`UNIQUE`, `NOT NULL` of `FOREIGN KEY`). Typ hem daarna in `bouw.py` en schrijf de melding op.

| rij | voorspelling | echte melding | welke regel hield hem tegen? |
| --- | --- | --- | --- |
| 1 een reparatie van vrijwilliger 9: `INSERT INTO reparaties (reparatie_id, bezoeker_id, vrijwilliger_id, voorwerp, datum, uitkomst) VALUES (15, 1, 9, 'fiets', '2026-11-07', 'gerepareerd');` | | | |
| 2 een vrijwilliger zonder tafel: `INSERT INTO vrijwilligers (vrijwilliger_id, naam) VALUES (6, 'Eva');` | | | |
| 3 een tweede tafel Kleding: `INSERT INTO tafels (tafel, ruimte) VALUES ('Kleding', 'Hal');` | | | |

**b.** (schrijven) Vraag 1 (hoeveel spullen bracht elke bezoeker). Havo: vul de gaten in. Vwo: schrijf het zelf.

```sql
SELECT bezoekers.naam, COUNT(*)
FROM ..............
JOIN bezoekers ON ............................ = ............................
GROUP BY ..............;
```

Uitkomst: ..................................................................................................

Docent tekent af: ............

**c.** (huiswerk, schrijven) Vraag 2: hoeveel spullen repareerde elke vrijwilliger? Alleen `gerepareerd` telt. Schrijf de `SELECT`, voer hem uit, schrijf de uitkomst op.

.........................................................................................................

.........................................................................................................

**d.** (huiswerk, schrijven) Vraag 3: hoeveel spullen zijn per ruimte gerepareerd? Hoeveel `JOIN`s heeft het pad? ......

.........................................................................................................

.........................................................................................................

## Opdracht 6 (alleen vwo, huiswerk)

**a.** (schrijven) Het café wil dat `uitkomst` alleen `gerepareerd`, `niet gelukt` of `onderdeel besteld` kan zijn. Welke regel voeg je toe in `CREATE TABLE`? Typ een rij met uitkomst `kapot` en schrijf de melding op.

.........................................................................................................

**b.** (schrijven) Soms werken twee vrijwilligers aan één voorwerp. Dan is er een veel-op-veel verband tussen reparaties en vrijwilligers. Teken het nieuwe stuk van het model en schrijf de `CREATE TABLE` van de nieuwe tabel `helpers(helper_id, reparatie_id, vrijwilliger_id)`. Wat verdwijnt er uit `reparaties`, en hoe verandert het pad van vraag 2?

.........................................................................................................

.........................................................................................................

.........................................................................................................

## Exit-ticket (alleen, op een apart briefje met je naam)

1. Het model `klanten(klant_id, naam)`, `bestellingen(bestelling_id, klant_id, datum)` en `producten(product_id, naam, prijs)`. De vraag: welke klanten kochten een fietsbel? Wat ontbreekt?
2. In welke volgorde vul je `klanten`, `bestellingen` en `producten`?
3. Het pad is `reparaties`, `vrijwilligers`, `tafels`. Schrijf de twee `JOIN`-regels (`FROM reparaties` staat er al).

&nbsp;

---

## Namenblad (pas na mijlpaal 1, afknippen)

Gebruik precies deze namen, zodat `rijen.sql` past. Datums staan als tekst, zoals `2026-11-07`.

| tabel | kolommen |
| --- | --- |
| `tafels` | `tafel` (tekst), `ruimte` (tekst) |
| `vrijwilligers` | `vrijwilliger_id` (heel getal), `naam` (tekst), `tafel` (tekst) |
| `bezoekers` | `bezoeker_id` (heel getal), `naam` (tekst), `wijk` (tekst) |
| `reparaties` | `reparatie_id` (heel getal), `bezoeker_id` (heel getal), `vrijwilliger_id` (heel getal), `voorwerp` (tekst), `datum` (tekst), `uitkomst` (tekst) |
