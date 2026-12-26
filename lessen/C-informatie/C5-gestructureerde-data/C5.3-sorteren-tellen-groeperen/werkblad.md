# Werkblad C5.3: SQL: sorteren, tellen en groeperen

Naam: ............................................  Klas: ..............

Bij de opdrachten gebruik je deze drie tabellen. Het zijn dezelfde als vorige les.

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

**cijfers**

| cijfer_id | leerling_id | vak_id | cijfer | datum |
| --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 6.5 | 2026-09-18 |
| 2 | 1 | 2 | 7.0 | 2026-09-25 |
| 3 | 1 | 3 | 8.0 | 2026-10-02 |
| 4 | 2 | 1 | 8.5 | 2026-09-18 |
| 5 | 2 | 2 | 9.0 | 2026-09-25 |
| 6 | 2 | 3 | 7.5 | 2026-10-02 |
| 7 | 3 | 1 | 4.5 | 2026-09-18 |
| 8 | 3 | 2 | 6.0 | 2026-09-25 |
| 9 | 3 | 3 | 7.0 | 2026-10-02 |
| 10 | 4 | 1 | 7.5 | 2026-09-18 |
| 11 | 4 | 3 | 9.5 | 2026-10-02 |
| 12 | 5 | 1 | 5.0 | 2026-09-18 |
| 13 | 5 | 2 | 5.5 | 2026-09-25 |
| 14 | 5 | 3 | 6.5 | 2026-10-02 |
| 15 | 6 | 1 | 9.0 | 2026-09-18 |
| 16 | 6 | 2 | 8.0 | 2026-09-25 |
| 17 | 7 | 2 | 4.0 | 2026-09-25 |
| 18 | 7 | 3 | 6.0 | 2026-10-02 |
| 19 | 1 | 1 | 7.5 | 2026-11-06 |
| 20 | 3 | 1 | 6.0 | 2026-11-06 |
| 21 | 5 | 1 | 5.5 | 2026-11-06 |
| 22 | 6 | 1 | 8.0 | 2026-11-06 |
| 23 | 2 | 3 | 8.5 | 2026-11-13 |
| 24 | 7 | 3 | 5.0 | 2026-11-13 |

> **Vijf delen.** Een zoekopdracht heeft nu tot vijf delen, in deze vaste volgorde:
>
> ```sql
> SELECT kolommen
> FROM tabel
> WHERE voorwaarde
> GROUP BY kolom
> ORDER BY kolom;
> ```

## Opdracht 1: tel de cijfers per vak

**a.** Tel in de tabel cijfers hoeveel cijfers elk vak heeft. Werk in tweetallen.

| vak_id | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| aantal cijfers | | | | |

**b.** Beschrijf of teken hoe je het hebt geteld.

........................................................................................................

**c.** Klopt het totaal met het aantal rijen van de tabel cijfers?

## Opdracht 2: voorspel, pas aan en schrijf een zoekopdracht

**Voorspel.** Welke cijfers geeft deze zoekopdracht, en in welke volgorde?

```sql
SELECT cijfer
FROM cijfers
WHERE leerling_id = 7
ORDER BY cijfer;
```

Cijfers: ........................................

**Pas aan.** Pas de zoekopdracht aan, zodat het hoogste cijfer bovenaan staat.

........................................................................................................

**a.** Hoeveel leerlingen wonen er in elke woonplaats? Sorteer op woonplaats.

```sql
SELECT ...................................
FROM ......................................
GROUP BY ..................................
ORDER BY ..................................;
```

**b.** Geef de voornamen van de leerlingen uit 4H, van Z naar A. Schrijf de hele zoekopdracht op je wisbordje en hier:

........................................................................................................

## Opdracht 3: zoekopdrachten aanpassen en schrijven

Pas eerst twee zoekopdrachten aan (a en b) en schrijf er daarna zelf twee (c en d). Schrijf ook je voorspelling op.

| | Opdracht | Jouw zoekopdracht | Voorspelling |
| --- | --- | --- | --- |
| a | Pas `SELECT cijfer_id, cijfer FROM cijfers WHERE vak_id = 2;` aan: het laagste cijfer bovenaan | | Hoeveel rijen? Welk cijfer_id staat bovenaan? |
| b | Pas `SELECT cijfer FROM cijfers WHERE leerling_id = 7;` aan: hoeveel cijfers heeft leerling 7? | | Welk getal? |
| c | Schrijf zelf: hoeveel leerlingen zitten er in elke klas? | | Hoeveel rijen? |
| d | Schrijf zelf: hoeveel cijfers staan er per leerling_id in de tabel cijfers? | | Hoeveel rijen? Staat Fenna (leerling_id 8) erbij? |

## Opdracht 4: uitvoeren en controleren

Start `vraag.py` (of het programma in de browser met `schooldb.sql`), zoals je docent liet zien.

**a.** Voer 3a tot en met 3d uit. Bij welke klopte je voorspelling niet, en wat had je anders moeten lezen?

**b.** Voer deze twee zoekopdrachten uit. Schrijf op wat je ziet.

| Wat je typt | Wat je ziet |
| --- | --- |
| `SELECT vak_id, COUNT(*) FROM cijfers;` | |
| `SELECT vak_id, COUNT(*) AS aantal FROM cijfers GROUP BY vak_id WHERE aantal > 5;` | |

**c.** Leg bij elke zoekopdracht van b uit wat er mis is.

## Opdracht 5: zelf zoekopdrachten maken (havo)

**a.** Schrijf een zoekopdracht: hoeveel onvoldoendes (onder 5.5) heeft elk vak? Geef per vak_id het aantal.

**b.** Schrijf een zoekopdracht: hoeveel cijfers zijn 8 of hoger?

**c.** Schrijf een zoekopdracht: hoeveel onvoldoendes heeft elke leerling? Geef per leerling_id het aantal.

**d.** Welke leerling_id's staan niet in het resultaat van c, en waarom?

**e.** Schrijf een zoekopdracht: cijfer_id en cijfer van alle cijfers van leerling 3, het hoogste cijfer bovenaan.

## Opdracht 6: meer met groepen (vwo)

**a.** Je sorteert op twee kolommen: `SELECT cijfer_id, cijfer FROM cijfers ORDER BY vak_id DESC, cijfer DESC`. Eerst op vak_id van hoog naar laag, en binnen een vak het hoogste cijfer eerst. Voorspel welke drie cijfer_id's bovenaan staan, en voer hem dan uit.

**b.** Naast `COUNT(*)` bestaan `AVG` (gemiddelde), `MAX` en `MIN`. Schrijf een zoekopdracht die per vak_id het gemiddelde cijfer geeft, met de naam `gemiddelde`, en voer hem uit.

**c.** Voer `SELECT voornaam, COUNT(*) FROM leerlingen GROUP BY klas;` uit. Welke voornaam staat er bij elke klas?

**d.** Leg uit waarom die voornaam bij c geen betekenis heeft.

**e.** `WHERE` en `GROUP BY` doen allebei iets met rijen. Leg het verschil uit met `WHERE cijfer < 5.5 GROUP BY vak_id`: welke van de twee gebeurt eerst?

## Opdracht 7: groeperen in Python

Je docent geeft je `schooldata.py` en `schooldb.sql`. Zet ze in dezelfde map. Je hebt eerder met een dictionary geteld.

```python
from schooldata import lees_tabel

cijfers = lees_tabel("cijfers")
```

**a.** Schrijf een programma dat met een lus en een dictionary telt hoeveel cijfers elk vak_id heeft. Print de dictionary en vergelijk met 1a.

**b.** (vwo) Pas het programma aan zodat het alleen de onvoldoendes telt (onder 5.5).

**c.** (vwo) Welk deel van je programma is de `WHERE`, en welk deel de `GROUP BY`?
