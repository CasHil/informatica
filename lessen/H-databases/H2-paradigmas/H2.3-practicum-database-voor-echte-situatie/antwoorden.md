# Antwoorden H2.3: Practicum, een database voor een echte situatie

Alle SQL is uitgevoerd met SQLite 3.53.1 (Python 3.11 of nieuwer, `PRAGMA foreign_keys = ON` zoals in `bouw.py`). De uitkomsten zijn die van `rijen.sql`.

## Opdracht 1: kan dit model de vragen aan?

| | vraag | antwoord | waarom |
| --- | --- | --- | --- |
| 1 (T1) | Hoeveel bestellingen deed elke leerling? | J | `bestellingen` heeft `leerling_id`; het pad leerlingen, bestellingen loopt |
| 2 (T1) | Hoe vaak is broodje kaas besteld? | N | `bestellingen` heeft geen kolom die naar `broodjes` wijst: het pad stopt |
| 3 (T1) | Welke leerlingen bestelden hummus? | N | het pad loopt van leerlingen naar bestellingen en stopt daar |

**b.** (T1) Een verwijzing `broodje_id` in `bestellingen` (de tabel aan de N-kant: één broodje komt in veel bestellingen voor).

**c.** (T1) Twee (vraag 2 en 3). Eén ontbrekende verwijzing breekt dus meer dan één vraag. Vraag 1 werkt wel.

Als leerlingen bij vraag 2 "ja" zeggen: "het broodje staat toch in het model?" Het broodje wel, maar niet bij welke bestelling. Zonder verwijzing weet de database niet wie wat bestelde.

## Opdracht 2: van pad naar SELECT

**a.** (T1)

```sql
SELECT leerlingen.naam, broodjes.broodje
FROM bestellingen
JOIN leerlingen ON bestellingen.leerling_id = leerlingen.leerling_id
JOIN broodjes ON bestellingen.broodje_id = broodjes.broodje_id;
```

Uitkomst met de kantinegegevens van het deck: Sam kaas, Noor hummus, Sam ham, Daan kaas, Noor hummus (vijf rijen).

**b.** (T1) Vier: vijf tabellen, dus vijf min één. Een pad met n tabellen heeft n min 1 `JOIN`s.

Veelgemaakte fouten:

- `FROM leerlingen` als begin. Dat kan ook, als je de verwijzingen goed om zet; het is alleen niet het midden van het pad. Zeg: "klopt, kijk eens welke kant de `ON` op moet".
- `ON` zonder tabelnamen (`ON leerling_id = leerling_id`): SQLite zegt `ambiguous column name: leerling_id`. Zeg: beide met tabelnaam ervoor.
- `SELECT *`: dat mag, maar je ziet dan alle kolommen van drie tabellen naast elkaar.

## Opdracht 3: het model op papier (mijlpaal 1)

**a.** (T2) Het ER-diagram. Vier entiteiten, met sleutel (onderstreept):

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

Het getal staat bij het kader waar je naartoe kijkt: bij één tafel horen veel vrijwilligers, bij één vrijwilliger hoort één tafel. Zo is het ook in H1.2 gebruikt.

**b.** (T2) De vragentest:

| vraag | pad | loopt het door? |
| --- | --- | --- |
| 1 Hoeveel spullen bracht elke bezoeker? | bezoekers, reparaties | ja |
| 2 Hoeveel repareerde elke vrijwilliger? | vrijwilligers, reparaties (met `WHERE uitkomst = 'gerepareerd'`) | ja |
| 3 Hoeveel per ruimte gerepareerd? | reparaties, vrijwilligers, tafels | ja (alleen als `reparaties` een verwijzing naar vrijwilligers heeft) |

**c.** (I) `reparaties` is de tussentabel tussen `bezoekers` en `vrijwilligers`: een bezoeker kan door veel vrijwilligers geholpen worden, en een vrijwilliger helpt veel bezoekers (veel-op-veel). De tussentabel heeft eigen gegevens van de combinatie: voorwerp, datum en uitkomst. Leerlingen die dit zien, noemen het meestal pas bij het schrijven van `reparaties` met twee verwijzingen.

### Mijlpaal 1: wat ik zie en wat ik vraag

| Ik zie | Ik vraag | Mijlpaal 1? |
| --- | --- | --- |
| Een kader per entiteit met sleutel, lijnen met 1 en N op de goede plek | "Welk pad loopt vraag 3?" Antwoord: reparaties, vrijwilligers, tafels | Ja |
| De 1 en de N omgekeerd (N bij de tafel) | "Hoeveel vrijwilligers heeft één tafel? En hoeveel tafels één vrijwilliger?" | Nee, eerst omdraaien |
| De verwijzing naar vrijwilliger in `tafels` | "Kan een tafel dan twee vrijwilligers hebben?" | Nee: de verwijzing hoort aan de N-kant |
| `naam` als sleutel van bezoekers | "Wat als er twee Sams komen?" (H1.2) | Nee, een nummer erbij |
| De tafel ook als attribuut van reparaties | "Staat dit feit al ergens anders?" Via de vrijwilliger ken je de tafel (H1.4) | Nee, uit de reparatie halen |
| De uitkomst als aparte entiteit met drie rijen | "Is dat een soort ding of een waarde?" Beide kan; het namenblad kiest voor een tekstkolom | Ja, maar het namenblad past; bespreken in H2.4 |
| Het voorwerp als aparte entiteit | idem: één reparatie, één voorwerp, dus een kolom volstaat | Ja, maar bij het namenblad blijven |

## Opdracht 4: de database bouwen (mijlpaal 2)

**a.** (T1) De pijlen: `vrijwilligers` wijst naar `tafels`; `reparaties` wijst naar `bezoekers` en `vrijwilligers`. Vullen van wat niemand aanwijst of alleen wijst naar iets dat er al is: `tafels` eerst, dan `vrijwilligers` en `bezoekers` (in elke volgorde), `reparaties` als laatste. `rijen.sql` doet dit.

**b.** (T2) `tabellen.sql` (de uitwerking van het sjabloon; het mag ook in een andere volgorde):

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

De sleutel van `tafels` is een tekst: `NOT NULL` erbij (SQLite laat een tekstsleutel anders leeg toe, H1.6 opdracht 6). De wijk heeft geen `NOT NULL`: het verhaal zegt dat niet iedereen hem opgeeft.

**c.** (T1) `nieuw`, `@tabellen.sql`, `@rijen.sql`, `tabellen`:

```
bezoekers(bezoeker_id INTEGER (sleutel), naam TEXT NOT NULL, wijk TEXT)  6 rijen
reparaties(reparatie_id INTEGER (sleutel), bezoeker_id INTEGER NOT NULL -> bezoekers(bezoeker_id), vrijwilliger_id INTEGER NOT NULL -> vrijwilligers(vrijwilliger_id), voorwerp TEXT NOT NULL, datum TEXT NOT NULL, uitkomst TEXT NOT NULL)  14 rijen
tafels(tafel TEXT (sleutel), ruimte TEXT NOT NULL)  3 rijen
vrijwilligers(vrijwilliger_id INTEGER (sleutel), naam TEXT NOT NULL, tafel TEXT NOT NULL -> tafels(tafel))  5 rijen
```

Controle voor het buurtweetal: vier tabellen; 6, 14, 3 en 5 rijen (alfabetische volgorde); `reparaties` heeft twee pijlen (`->`).

### Mijlpaal 2: wat ik zie en wat ik vraag

| Ik zie | Wat is er mis | Ik vraag |
| --- | --- | --- |
| `Fout: table vrijwilligers has no column named naam` bij `@rijen.sql` | een kolomnaam wijkt af van het namenblad | "Wat staat in het namenblad, en wat heb jij getypt?" Pas `tabellen.sql` aan, typ `nieuw`, begin opnieuw |
| `Fout: table tafels already exists` | `nieuw` vergeten | "Wat doet `nieuw`?" |
| `Fout: UNIQUE constraint failed` bij `@rijen.sql` | `rijen.sql` is al een keer geladen | `nieuw`, dan opnieuw |
| `Fout: FOREIGN KEY constraint failed` bij `@rijen.sql` | een verwijzing wijst naar een rij die er niet is, bijvoorbeeld een tafel die anders heet | "Staat die tafel in `tafels`?" Let op hoofdletters |
| `tabellen` toont geen pijlen | `REFERENCES` vergeten | "Welke kolommen wijzen naar een andere tabel?" |
| Alles is goed, maar `wijk` is `NOT NULL` | te strak | Het verhaal zegt dat niet iedereen zijn wijk geeft |

## Opdracht 5: bewijs dat het werkt (mijlpaal 3)

**a.** (T2)

| rij | melding | welke regel hield hem tegen? |
| --- | --- | --- |
| 1 vrijwilliger 9 | `Fout: FOREIGN KEY constraint failed` | `REFERENCES vrijwilligers(vrijwilliger_id)`: vrijwilliger 9 bestaat niet |
| 2 vrijwilliger zonder tafel | `Fout: NOT NULL constraint failed: vrijwilligers.tafel` | `NOT NULL` achter `tafel` |
| 3 tweede tafel Kleding | `Fout: UNIQUE constraint failed: tafels.tafel` | de sleutel van `tafels`: elke waarde één keer |

**b.** (T2) Vraag 1:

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

**c.** (T2) Vraag 2:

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

**d.** (T2) Vraag 3: twee `JOIN`s (reparaties, vrijwilligers, tafels).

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

Zonder `WHERE` zijn de aantallen 6, 5 en 3 (alle reparaties, ook de mislukte). Wie dat vergeet, ziet een uitkomst die er goed uitziet maar een andere vraag beantwoordt: laat de klas de `WHERE` terug lezen aan de vraag.

### Mijlpaal 3: wat ik zie en wat ik vraag

| Ik zie | Ik vraag | Mijlpaal 3? |
| --- | --- | --- |
| Drie meldingen op het scherm en de leerling zegt bij elke welke regel het was | "Welke regel hield deze rij tegen?" (aan de leerling die niet getypt heeft) | Ja |
| Een foute rij die wel lukt | "Staat `PRAGMA foreign_keys = ON` aan?" In `bouw.py` wel; in een ander programma controleren | Nee: eerst de regel in `tabellen.sql` herstellen |
| Vraag 1 met `COUNT(*)` en een kolom, maar zonder `GROUP BY` | "Hoeveel rijen verwacht je?" Antwoord: zes, één per bezoeker | Nee, `GROUP BY` toevoegen |
| Vraag 1 zonder `JOIN` (alleen `bezoeker_id`) | "Wie is bezoeker 1? Kan een lezer dat weten?" | Ja, maar de namen ontbreken: de `JOIN` erbij |
| Vraag 1 goed, rest nog niet | Niets: 5c en 5d zijn huiswerk | Ja |

## Opdracht 6 (vwo)

**a.** (T2) `CHECK (uitkomst IN ('gerepareerd', 'niet gelukt', 'onderdeel besteld'))` achter de kolom, in de `CREATE TABLE`. De rij met `kapot` geeft: `CHECK constraint failed: uitkomst IN ('gerepareerd', 'niet gelukt', 'onderdeel besteld')`. Een typefout in de uitkomst (`gerepareed`) wordt zo ook geweigerd; de rij zou anders in de telling van vraag 2 verloren gaan.

**b.** (I) Nieuw stuk van het model: tussen `reparaties` en `vrijwilligers` komt een tussentabel `helpers`: één reparatie heeft één of meer helpers, een vrijwilliger helpt bij veel reparaties. De 1 staat bij reparatie en vrijwilliger, de N bij helpers.

```sql
CREATE TABLE helpers (
  helper_id INTEGER PRIMARY KEY,
  reparatie_id INTEGER NOT NULL REFERENCES reparaties(reparatie_id),
  vrijwilliger_id INTEGER NOT NULL REFERENCES vrijwilligers(vrijwilliger_id)
);
```

De kolom `vrijwilliger_id` verdwijnt uit `reparaties`. Het pad van vraag 2 wordt: reparaties, helpers, vrijwilligers; de `SELECT` begint bij `helpers`, de tabel met de twee verwijzingen:

```sql
SELECT vrijwilligers.naam, COUNT(*)
FROM helpers
JOIN reparaties ON helpers.reparatie_id = reparaties.reparatie_id
JOIN vrijwilligers ON helpers.vrijwilliger_id = vrijwilligers.vrijwilliger_id
WHERE reparaties.uitkomst = 'gerepareerd'
GROUP BY vrijwilligers.naam;
```

Met de rijen van `rijen.sql` omgezet naar `helpers` (veertien rijen, één helper per reparatie) en twee extra helpers (Lotte bij reparatie 1, Milan bij reparatie 5) geeft dit: Fenna 2, Joris 2, Lotte 2, Milan 2, Ties 3. Vraag 3 wordt ook langer (drie `JOIN`s): het pad is reparaties, helpers, vrijwilligers, tafels. Dat laat zien dat een wijziging van het model doorwerkt in alle vragen die het pad gebruiken.

## Exit-ticket

1. (T1) Doel 1. Het pad van "welke klanten kochten een fietsbel" stopt bij `bestellingen`: er is geen verwijzing naar `producten`. Goed antwoord: `product_id` in `bestellingen` (of: een kolom die naar `producten` wijst). Veelgemaakte fouten: "`naam` van het product" (die staat er al in `producten`) en een extra kolom in `klanten`: dat volgt het pad niet.
2. (T1) Doel 2. `klanten` en `producten` eerst, in elke volgorde; `bestellingen` als laatste. Veelgemaakte fouten: `bestellingen` als eerste (de volgorde van weggooien, of het eerste in de lijst) en `klanten` als laatste.
3. (T1) Doel 3. `JOIN vrijwilligers ON reparaties.vrijwilliger_id = vrijwilligers.vrijwilliger_id` en `JOIN tafels ON vrijwilligers.tafel = tafels.tafel`. Veelgemaakte fouten: de tweede `JOIN` weglaten en de kanten omdraaien (`ON tafels.tafel = reparaties.tafel`): vraag "heeft `reparaties` een kolom `tafel`?"

## Wat ik na de les doe

- Briefjes sorteren op vraag 1 en 3. Wie vraag 1 fout heeft, kent de vragentest nog niet; wie vraag 3 fout heeft, kan een pad niet in `JOIN`s omzetten. In H2.4 loop ik eerst langs die leerlingen.
- Tweetallen die mijlpaal 2 niet haalden, kunnen `rijen.sql` met het model van de antwoorden (opdracht 4b) laden, zodat ze bij vraag 1 toch iets te zien krijgen.
- De afgetekende mijlpalen zijn geen cijfer. Ik noteer ze wel, zodat ik in H2.4 weet wie het practicum afrondde.
