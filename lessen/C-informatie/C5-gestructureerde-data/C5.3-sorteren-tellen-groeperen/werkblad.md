# Werkblad C5.3: Sorteren, tellen en groeperen

Naam: ............................................  Klas: ..............

Alle namen en cijfers zijn verzonnen. Bij de opdrachten gebruik je deze drie tabellen. Het zijn dezelfde als vorige les.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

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

Een zoekopdracht heeft nu tot vijf delen. De volgorde ligt vast.

```sql
SELECT kolommen
FROM tabel
WHERE voorwaarde
GROUP BY kolom
ORDER BY kolom;
```

## Opdracht 1: hoeveel cijfers heeft elk vak? (in tweetallen)

**a.** Tel in de tabel cijfers hoeveel cijfers elk vak heeft.

| vak_id | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| aantal cijfers | | | | |

**b.** Hoe heb je het geteld? Beschrijf of teken je aanpak.

........................................................................................................

**c.** Klopt het totaal met het aantal rijen van de tabel cijfers?

## Opdracht 2: van vraag naar zoekopdracht (samen, daarna alleen)

**a.** (wij doen, schrijven) Hoeveel leerlingen wonen er in elke woonplaats? Sorteer op woonplaats.

```sql
SELECT ...................................
FROM ......................................
GROUP BY ..................................
ORDER BY ..................................;
```

**b.** (jij doet, schrijven) De voornamen van de leerlingen uit 4H, van Z naar A. Schrijf de hele zoekopdracht op je wisbordje en hier:

........................................................................................................

## Opdracht 3: zoekopdrachten schrijven (iedereen, op papier)

Schrijf de hele zoekopdracht (schrijven) en voorspel wat hij geeft (traceren). Controleer het straks in opdracht 4.

| | Vraag | Jouw zoekopdracht | Voorspelling |
| --- | --- | --- | --- |
| a | cijfer_id en cijfer van alle cijfers voor Engels (vak_id 2), het laagste cijfer bovenaan | | Hoeveel rijen? Welk cijfer_id staat bovenaan? |
| b | Hoeveel cijfers heeft leerling 7? | | Welk getal? |
| c | Hoeveel leerlingen zitten er in elke klas? | | Hoeveel rijen? |
| d | Hoeveel cijfers staan er per leerling_id in de tabel cijfers? | | Hoeveel rijen? Staat Fenna (leerling_id 8) erbij? |

## Opdracht 4: uitvoeren en controleren (iedereen, computer)

Start `vraag.py` (of de browsertool met `schooldb.sql`).

**a.** (traceren) Voer 3a tot en met 3d uit. Klopte je voorspelling? Zo niet: wat had je anders moeten lezen?

**b.** Voer deze twee zoekopdrachten uit en schrijf op wat je ziet.

| Wat je typt | Wat je ziet |
| --- | --- |
| `SELECT vak_id, COUNT(*) FROM cijfers;` | |
| `SELECT vak_id, COUNT(*) AS aantal FROM cijfers GROUP BY vak_id WHERE aantal > 5;` | |

(uitleggen) Leg bij elk uit wat er mis is.

## Opdracht 5: zelf zoekopdrachten maken (havo)

**a.** (schrijven) Hoeveel onvoldoendes (onder 5.5) heeft elk vak? Geef per vak_id het aantal.

**b.** (schrijven) Hoeveel cijfers zijn 8 of hoger?

*Huiswerk of extra:*

**c.** (schrijven) Hoeveel onvoldoendes heeft elke leerling? Geef per leerling_id het aantal. Welke leerling_id's staan er niet bij, en waarom?

**d.** (schrijven) Geef de cijfer_id en het cijfer van alle cijfers van leerling 3, het hoogste cijfer bovenaan.

## Opdracht 6: meer met groepen (vwo)

**a.** (traceren) Sorteer op twee kolommen: eerst op vak_id van hoog naar laag, en binnen een vak het hoogste cijfer eerst. Schrijf `ORDER BY vak_id DESC, cijfer DESC` achter `SELECT cijfer_id, cijfer FROM cijfers`. Voorspel eerst welke drie cijfer_id's bovenaan staan.

**b.** (schrijven) Naast `COUNT(*)` bestaan `AVG` (gemiddelde), `MAX` en `MIN`. Schrijf een zoekopdracht die per vak_id het gemiddelde cijfer geeft, met de naam `gemiddelde`, en voer hem uit.

*Huiswerk of extra:*

**c.** (traceren, uitleggen) Voer `SELECT voornaam, COUNT(*) FROM leerlingen GROUP BY klas;` uit. Welke voornaam staat er bij elke klas? Waarom heeft dat geen betekenis?

**d.** (uitleggen) `WHERE` en `GROUP BY` doen allebei iets met rijen. Leg het verschil uit aan de hand van `WHERE cijfer < 5.5 GROUP BY vak_id`: welke gebeurt eerst?

## Opdracht 7: groeperen in Python (huiswerk, computer)

Zet `schooldata.py` en `schooldb.sql` in dezelfde map. In D1.16 telde je met een dictionary.

```python
from schooldata import lees_tabel

cijfers = lees_tabel("cijfers")
```

**a.** (schrijven) Schrijf een programma dat met een lus en een dictionary telt hoeveel cijfers elk vak_id heeft, en print de dictionary. Vergelijk met 1a en met het resultaat van `GROUP BY vak_id`.

**b.** (vwo, schrijven en uitleggen) Pas het programma aan zodat het alleen de onvoldoendes telt (onder 5.5). Welk deel van je programma is de `WHERE`, en welk deel de `GROUP BY`?
