# Antwoorden H2.3: Practicum: een database voor een echte situatie

Alle SQL is uitgevoerd in `bouw.py` (SQLite 3.55, verwijzingen aan), met de rijen van `rijen.sql`.

## Opdracht 1

**a.**

| | vraag | antwoord | waarom |
| --- | --- | --- | --- |
| 1 | Hoeveel bestellingen deed elke leerling? | J | `bestellingen` heeft `leerling_id`; het pad leerlingen, bestellingen loopt |
| 2 | Hoe vaak is broodje kaas besteld? | N | `bestellingen` heeft geen kolom die naar `broodjes` wijst: het pad stopt |
| 3 | Welke leerlingen bestelden hummus? | N | het pad loopt van leerlingen naar bestellingen en stopt daar |

**b.** De verwijzing `broodje_id` in `bestellingen`. Dat is de N-kant: één broodje komt in veel bestellingen voor.

**c.** Twee: vraag 2 en 3. Vraag 1 werkt wel.

Zegt een leerling bij vraag 2 "ja, het broodje staat toch in het model"? Het broodje wel, maar niet bij welke bestelling het hoort.

## Opdracht 2

**a.**

```sql
SELECT leerlingen.naam, broodjes.broodje
FROM bestellingen
JOIN leerlingen ON bestellingen.leerling_id = leerlingen.leerling_id
JOIN broodjes ON bestellingen.broodje_id = broodjes.broodje_id;
```

Uitkomst met de kantinegegevens van de slides: Sam kaas, Noor hummus, Sam ham, Daan kaas, Noor hummus (vijf rijen).

**b.** Vier. Een pad met n tabellen heeft n min 1 `JOIN`s.

**c.** `SELECT leerlingen.naam, broodjes.broodje, bestellingen.datum`. De `FROM` en de `JOIN`s blijven gelijk: de datum staat al in `bestellingen`. Veelgemaakte fout: een extra `JOIN` toevoegen.

Veelgemaakte fouten:

- `FROM leerlingen` als begin. Dat kan ook, maar het is niet het midden van het pad. Zeg: "Klopt. Kijk welke kolommen er in de `ON` komen."
- `ON` zonder tabelnamen (`ON leerling_id = leerling_id`): SQLite zegt `ambiguous column name: leerling_id`. Zet de tabelnaam voor beide kolommen.
- `SELECT *`: dat mag, maar je ziet dan alle kolommen van drie tabellen naast elkaar.

## Opdracht 3 (mijlpaal 1)

**a.** Het ER-diagram. Vier entiteiten, met sleutel (onderstreept):

| entiteit | attributen | sleutel |
| --- | --- | --- |
| tafel | tafel, ruimte | tafel (de naam; die is uniek) |
| vrijwilliger | vrijwilliger_id, naam | vrijwilliger_id |
| bezoeker | bezoeker_id, naam, wijk | bezoeker_id |
| reparatie | reparatie_id, voorwerp, datum, uitkomst | reparatie_id |

Lijnen:

| lijn | werkwoord | bij het ene kader | bij het andere kader |
| --- | --- | --- | --- |
| tafel en vrijwilliger | zit aan | tafel: 1 | vrijwilliger: N |
| bezoeker en reparatie | brengt | bezoeker: 1 | reparatie: N |
| vrijwilliger en reparatie | repareert | vrijwilliger: 1 | reparatie: N |

Het getal staat bij het kader waar je naartoe kijkt: bij één tafel horen veel vrijwilligers, bij één vrijwilliger hoort één tafel. Zo staat het ook in H1.2.

**b.** De vragentest:

| vraag | pad | loopt het door? |
| --- | --- | --- |
| 1 Hoeveel spullen bracht elke bezoeker? | bezoekers, reparaties | ja |
| 2 Hoeveel repareerde elke vrijwilliger? | vrijwilligers, reparaties (met `WHERE uitkomst = 'gerepareerd'`) | ja |
| 3 Hoeveel per ruimte gerepareerd? | reparaties, vrijwilligers, tafels | ja (alleen als `reparaties` een verwijzing naar vrijwilligers heeft) |

**c.** `reparaties`, tussen `bezoekers` en `vrijwilligers`. Een bezoeker kan door veel vrijwilligers geholpen worden, en een vrijwilliger helpt veel bezoekers (veel-op-veel). De tussentabel heeft eigen gegevens: voorwerp, datum en uitkomst.

### Mijlpaal 1: wat je ziet en wat je vraagt

| Je ziet | Je vraagt | Mijlpaal 1? |
| --- | --- | --- |
| Een kader per entiteit met sleutel, lijnen met 1 en N op de goede plek | "Welk pad loopt vraag 3?" Antwoord: reparaties, vrijwilligers, tafels | Ja |
| De 1 en de N omgekeerd (N bij de tafel) | "Hoeveel vrijwilligers heeft één tafel? En hoeveel tafels één vrijwilliger?" | Nee, eerst omdraaien |
| De verwijzing naar vrijwilliger in `tafels` | "Kan een tafel dan twee vrijwilligers hebben?" | Nee: de verwijzing hoort aan de N-kant |
| `naam` als sleutel van bezoekers | "Wat als er twee Sams komen?" (H1.2) | Nee, een nummer erbij |
| De tafel ook als attribuut van reparaties | "Staat dit feit al ergens anders?" Via de vrijwilliger ken je de tafel (H1.4) | Nee, uit de reparatie halen |
| De uitkomst als aparte entiteit met drie rijen | "Is dat een soort ding of een waarde?" Beide kan; het namenblad kiest voor een tekstkolom | Ja, maar het namenblad past; bespreken in H2.4 |
| Het voorwerp als aparte entiteit | idem: één reparatie, één voorwerp, dus een kolom volstaat | Ja, maar bij het namenblad blijven |

## Opdracht 4 (mijlpaal 2)

**a.** `tafels` eerst, dan `vrijwilligers` en `bezoekers` (in elke volgorde), `reparaties` als laatste. `vrijwilligers` wijst naar `tafels`, en `reparaties` wijst naar `bezoekers` en `vrijwilligers`. Zo doet `rijen.sql` het ook.

**b.** De uitwerking van het sjabloon. De tabellen mogen ook in een andere volgorde staan.

```sql
CREATE TABLE tafels (
  tafel TEXT NOT NULL PRIMARY KEY,
  ruimte TEXT NOT NULL
);
CREATE TABLE vrijwilligers (
  vrijwilliger_id INTEGER PRIMARY KEY,
  naam TEXT NOT NULL,
  tafel TEXT NOT NULL REFERENCES tafels(tafel)
);
CREATE TABLE bezoekers (
  bezoeker_id INTEGER PRIMARY KEY,
  naam TEXT NOT NULL,
  wijk TEXT
);
CREATE TABLE reparaties (
  reparatie_id INTEGER PRIMARY KEY,
  bezoeker_id INTEGER NOT NULL REFERENCES bezoekers(bezoeker_id),
  vrijwilliger_id INTEGER NOT NULL REFERENCES vrijwilligers(vrijwilliger_id),
  voorwerp TEXT NOT NULL,
  datum TEXT NOT NULL,
  uitkomst TEXT NOT NULL
);
```

De sleutel van `tafels` is tekst, dus `NOT NULL` erbij: SQLite laat een tekstsleutel anders leeg (H1.6). De wijk heeft geen `NOT NULL`, want niet iedereen geeft hem op.

**c.**

```
bezoekers(bezoeker_id INTEGER (sleutel), naam TEXT NOT NULL, wijk TEXT)  6 rijen
reparaties(reparatie_id INTEGER (sleutel), bezoeker_id INTEGER NOT NULL -> bezoekers(bezoeker_id), vrijwilliger_id INTEGER NOT NULL -> vrijwilligers(vrijwilliger_id), voorwerp TEXT NOT NULL, datum TEXT NOT NULL, uitkomst TEXT NOT NULL)  14 rijen
tafels(tafel TEXT (sleutel), ruimte TEXT NOT NULL)  3 rijen
vrijwilligers(vrijwilliger_id INTEGER (sleutel), naam TEXT NOT NULL, tafel TEXT NOT NULL -> tafels(tafel))  5 rijen
```

Over `reparaties`: 14 rijen, en twee verwijzingen (`->`), naar `bezoekers` en naar `vrijwilligers`. De tabellen staan op alfabet, dus het buurtweetal ziet 6, 14, 3 en 5 rijen.

### Mijlpaal 2: wat je ziet en wat je vraagt

| Je ziet | Wat is er mis | Je vraagt |
| --- | --- | --- |
| `Fout: table vrijwilligers has no column named naam` bij `@rijen.sql` | een kolomnaam wijkt af van het namenblad | "Wat staat in het namenblad, en wat heb jij getypt?" Pas `tabellen.sql` aan, typ `nieuw`, begin opnieuw |
| `Fout: table tafels already exists` | `nieuw` vergeten | "Wat doet `nieuw`?" |
| `Fout: UNIQUE constraint failed` bij `@rijen.sql` | `rijen.sql` is al een keer geladen | `nieuw`, dan opnieuw |
| `Fout: FOREIGN KEY constraint failed` bij `@rijen.sql` | een verwijzing wijst naar een rij die er niet is, bijvoorbeeld een tafel die anders heet | "Staat die tafel in `tafels`?" Let op hoofdletters |
| `tabellen` toont geen pijlen | `REFERENCES` vergeten | "Welke kolommen wijzen naar een andere tabel?" |
| Alles is goed, maar `wijk` is `NOT NULL` | te strak | Het verhaal zegt dat niet iedereen zijn wijk geeft |

## Opdracht 5 (mijlpaal 3)

**a.**

| rij | melding | welke regel hield hem tegen? |
| --- | --- | --- |
| 1 vrijwilliger 9 | `Fout: FOREIGN KEY constraint failed` | `REFERENCES vrijwilligers(vrijwilliger_id)`: vrijwilliger 9 bestaat niet |
| 2 vrijwilliger zonder tafel | `Fout: NOT NULL constraint failed: vrijwilligers.tafel` | `NOT NULL` achter `tafel` |
| 3 tweede tafel Kleding | `Fout: UNIQUE constraint failed: tafels.tafel` | de sleutel van `tafels`: elke waarde één keer |

**b.**

```sql
SELECT bezoekers.naam, COUNT(*)
FROM reparaties
JOIN bezoekers ON reparaties.bezoeker_id = bezoekers.bezoeker_id
GROUP BY bezoekers.naam;
```

```
naam  COUNT(*)
----  --------
Daan  2
Mila  2
Noor  2
Ravi  2
Sam   4
Yara  2
(6 rijen)
```

**c.**

```sql
SELECT vrijwilligers.naam, COUNT(*)
FROM reparaties
JOIN vrijwilligers ON reparaties.vrijwilliger_id = vrijwilligers.vrijwilliger_id
WHERE reparaties.uitkomst = 'gerepareerd'
GROUP BY vrijwilligers.naam;
```

```
naam   COUNT(*)
-----  --------
Fenna  2
Joris  2
Lotte  1
Milan  1
Ties   3
(5 rijen)
```

**d.** Het pad is reparaties, vrijwilligers, tafels: twee `JOIN`s.

```sql
SELECT tafels.ruimte, COUNT(*)
FROM reparaties
JOIN vrijwilligers ON reparaties.vrijwilliger_id = vrijwilligers.vrijwilliger_id
JOIN tafels ON vrijwilligers.tafel = tafels.tafel
WHERE reparaties.uitkomst = 'gerepareerd'
GROUP BY tafels.ruimte;
```

```
ruimte  COUNT(*)
------  --------
Hal     4
Zaal 1  3
Zaal 2  2
(3 rijen)
```

Zonder `WHERE` zijn de aantallen 6, 5 en 3: dan tellen ook de mislukte reparaties mee. Die uitkomst ziet er goed uit, maar beantwoordt een andere vraag.

### Mijlpaal 3: wat je ziet en wat je vraagt

| Je ziet | Je vraagt | Mijlpaal 3? |
| --- | --- | --- |
| Drie meldingen op het scherm en de leerling zegt bij elke welke regel het was | "Welke regel hield deze rij tegen?" (aan de leerling die niet getypt heeft) | Ja |
| Een foute rij die wel lukt | "Staat `PRAGMA foreign_keys = ON` aan?" In `bouw.py` wel; in een ander programma controleren | Nee: eerst de regel in `tabellen.sql` herstellen |
| Vraag 1 met `COUNT(*)` en een kolom, maar zonder `GROUP BY` | "Hoeveel rijen verwacht je?" Antwoord: zes, één per bezoeker | Nee, `GROUP BY` toevoegen |
| Vraag 1 zonder `JOIN` (alleen `bezoeker_id`) | "Wie is bezoeker 1? Kan een lezer dat weten?" | Ja, maar de namen ontbreken: de `JOIN` erbij |
| Vraag 1 goed, rest nog niet | Niets: 5c en 5d zijn huiswerk | Ja |

## Opdracht 6 (vwo)

**a.** `CHECK (uitkomst IN ('gerepareerd', 'niet gelukt', 'onderdeel besteld'))` achter de kolom `uitkomst`. Zo wordt ook een typefout als `gerepareed` geweigerd, die anders uit de telling van vraag 2 zou vallen.

**b.** `Fout: CHECK constraint failed: uitkomst IN ('gerepareerd', 'niet gelukt', 'onderdeel besteld')`

**c.**

```sql
CREATE TABLE helpers (
  helper_id INTEGER PRIMARY KEY,
  reparatie_id INTEGER NOT NULL REFERENCES reparaties(reparatie_id),
  vrijwilliger_id INTEGER NOT NULL REFERENCES vrijwilligers(vrijwilliger_id)
);
```

`helpers` is een tussentabel: één reparatie heeft één of meer helpers, en een vrijwilliger helpt bij veel reparaties.

**d.** `vrijwilliger_id` verdwijnt uit `reparaties`. Vraag 2 loopt nu reparaties, helpers, vrijwilligers. De `SELECT` begint bij `helpers`, de tabel met de twee verwijzingen:

```sql
SELECT vrijwilligers.naam, COUNT(*)
FROM helpers
JOIN reparaties ON helpers.reparatie_id = reparaties.reparatie_id
JOIN vrijwilligers ON helpers.vrijwilliger_id = vrijwilligers.vrijwilliger_id
WHERE reparaties.uitkomst = 'gerepareerd'
GROUP BY vrijwilligers.naam;
```

Met één helper per reparatie uit `rijen.sql`, plus Lotte bij reparatie 1 en Milan bij reparatie 5, geeft dit: Fenna 2, Joris 2, Lotte 2, Milan 2, Ties 3. Vraag 3 krijgt nu drie `JOIN`s: reparaties, helpers, vrijwilligers, tafels.

**e.** (I) Ja. Een goed antwoord noemt een rij die niet klopt, maar wel wordt geaccepteerd, en een regel ertegen. Twee voorbeelden:

- Een reparatie met datum `'2026-13-45'`. Regel achter `datum`: `CHECK (date(datum) IS datum)`.
- Twee keer dezelfde vrijwilliger als helper bij één reparatie. Regel onderaan `helpers`: `UNIQUE (reparatie_id, vrijwilliger_id)`.

## Exit-ticket

1. Doel 1. Het pad van "welke klanten kochten een fietsbel" stopt bij `bestellingen`: er is geen verwijzing naar `producten`. Goed antwoord: `product_id` in `bestellingen` (of: een kolom die naar `producten` wijst). Veelgemaakte fouten: "`naam` van het product" (die staat er al in `producten`) en een extra kolom in `klanten`: dat volgt het pad niet.
2. Doel 2. `klanten` en `producten` eerst, in elke volgorde; `bestellingen` als laatste. Veelgemaakte fouten: `bestellingen` als eerste (de volgorde van weggooien, of het eerste in de lijst) en `klanten` als laatste.
3. Doel 3. `JOIN vrijwilligers ON reparaties.vrijwilliger_id = vrijwilligers.vrijwilliger_id` en `JOIN tafels ON vrijwilligers.tafel = tafels.tafel`. Veelgemaakte fouten: de tweede `JOIN` weglaten en de kanten omdraaien (`ON tafels.tafel = reparaties.tafel`): vraag "heeft `reparaties` een kolom `tafel`?"

## Na de les

- Sorteer de briefjes op vraag 1 en 3. Wie vraag 1 fout heeft, beheerst de vragentest nog niet; wie vraag 3 fout heeft, kan een pad nog niet in `JOIN`s omzetten. Loop in H2.4 eerst langs die leerlingen.
- Tweetallen die mijlpaal 2 niet haalden, laden `rijen.sql` met de `tabellen.sql` uit opdracht 4b, zodat ze vraag 1 toch kunnen doen.
- De mijlpalen zijn geen cijfer. Noteer ze wel, zodat je in H2.4 weet wie het practicum afrondde.
