# Werkblad C5.2: SQL: gegevens opzoeken met SELECT en WHERE

Naam: ............................................  Klas: ..............

**Dit leer je.** Je haalt met een paar regels precies de gegevens die je wilt uit een tabel.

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

Een zoekopdracht schrijf je in SQL, de taal van databases. Hij heeft deze vorm. Let op de aanhalingstekens: tekst staat tussen enkele aanhalingstekens, een getal niet.

```sql
SELECT kolommen
FROM tabel
WHERE voorwaarde;
```

Drie vragen bij elke vertaling: welke tabel (FROM)? welke rijen (WHERE)? welke kolommen (SELECT)?

## Opdracht 1: welke vraag hoort erbij?

Op het scherm lichten in de tabel leerlingen een aantal cellen op. Dat is het antwoord op een vraag. Welke vraag is dat?

**a.** Schrijf de vraag in gewone woorden op.

........................................................................................................

**b.** Schrijf op welke kolommen en welke rijen de vraag kiest.

Kolommen: .............................. Rijen: ..............................

**c.** Bedenk zelf een vraag over de tabel vakken. Schrijf ook op wat hij kiest.

Vraag: ................................................................................

Kolommen: .............................. Rijen: ..............................

## Opdracht 2: voorspel, pas aan en schrijf een zoekopdracht

**Voorspel.** Welke voornamen geeft deze zoekopdracht? Hoeveel rijen zijn dat?

```sql
SELECT voornaam
FROM leerlingen
WHERE klas = '4V';
```

Voornamen: ........................................ Rijen: ........

**Pas aan.** Pas de zoekopdracht aan, zodat hij de voornaam en de woonplaats geeft van de leerlingen uit 4H.

........................................................................................................

**a.** Vul de zoekopdracht in: cijfer_id, vak_id en cijfer van alle cijfers onder 5.5.

```sql
SELECT ...........................
FROM ..............................
WHERE .............................;
```

**b.** Geef voornaam en klas van de leerlingen uit Utrecht die in 4V zitten. Schrijf de hele zoekopdracht op je wisbordje en hier:

........................................................................................................

## Opdracht 3: zoekopdrachten aanpassen, schrijven en uitvoeren

Pas eerst twee zoekopdrachten aan (a en b) en schrijf er daarna zelf twee (c en d). Voorspel bij elke opdracht ook hoeveel rijen hij geeft.

| | Opdracht | Jouw zoekopdracht | Voorspeld aantal rijen |
| --- | --- | --- | --- |
| a | Pas `SELECT voornaam FROM leerlingen WHERE woonplaats = 'Zeist';` aan: alle kolommen van de leerlingen uit Bunnik | | |
| b | Pas `SELECT naam FROM vakken WHERE docent = 'Smit';` aan: de naam en de docent van alle vakken | | |
| c | Schrijf zelf: cijfer_id en cijfer van alle cijfers van leerling 7 | | |
| d | Schrijf zelf: de voornamen van de leerlingen uit 4H die in Zeist wonen | | |

Open `vraag.py` en start het programma. Typ je zoekopdracht achter `sql>` en eindig met een puntkomma. Druk op Enter.

**e.** Voer 3a tot en met 3d uit. Bij welke klopte je voorspelling niet? Welk deel van de zoekopdracht had je verkeerd begrepen?

........................................................................................................

**f.** Typ deze drie regels. Schrijf op wat er gebeurt.

| Wat je typt | Melding of resultaat |
| --- | --- |
| `SELEKT * FROM leerlingen;` | |
| `SELECT * FROM leerlingen WHERE woonplaats = Zeist;` | |
| `SELECT * FROM leerlingen WHERE woonplaats = 'zeist';` | |

**g.** Leg bij elke regel van f uit wat de oorzaak is.

Regel 1: ..........................................................................................

Regel 2: ..........................................................................................

Regel 3: ..........................................................................................

## Opdracht 4: zelf zoekopdrachten maken (havo)

**a.** Schrijf een zoekopdracht voor: cijfer_id en cijfer van alle cijfers voor Engels (vak_id 2) van 8 of hoger.

........................................................................................................

**b.** Schrijf een zoekopdracht voor: alle kolommen van de cijfers van na 31 oktober. De datum staat als tekst, jaar-maand-dag: `'2026-10-31'`.

........................................................................................................

**c.** Leg in één zin uit waarom `>` bij zo'n datum werkt. Tip: vergelijk `'2026-10-31'` en `'2026-11-06'` teken voor teken, van links naar rechts.

........................................................................................................

**d.** Schrijf een zoekopdracht voor: alle kolommen van de cijfers van leerling 3 die lager dan 6 zijn.

........................................................................................................

**e.** Schrijf een zoekopdracht voor: de voornamen van de leerlingen die niet in Zeist wonen. Gebruik `<>`.

........................................................................................................

## Opdracht 5: OR en haakjes (vwo)

Met `OR` is het genoeg dat één van de twee voorwaarden klopt.

**a.** Voorspel bij beide zoekopdrachten welke voornamen eruit komen. Voer ze daarna uit.

Eerste: .............................. Tweede: ..............................

```sql
SELECT voornaam FROM leerlingen
WHERE klas = '4V' OR woonplaats = 'Bunnik' AND voornaam = 'Ravi';

SELECT voornaam FROM leerlingen
WHERE (klas = '4V' OR woonplaats = 'Bunnik') AND voornaam = 'Ravi';
```

**b.** Schrijf op wat de haakjes doen en welke regel daaruit volgt.

........................................................................................................

**c.** Pas de eerste zoekopdracht van a aan zodat hij de voornamen geeft van de leerlingen die in 4V zitten of in Bunnik wonen. Voorspel eerst het aantal rijen.

Rijen: ........ ................................................................................

**d.** Schrijf met haakjes een zoekopdracht voor: alle kolommen van de onvoldoendes (onder 5.5) voor Wiskunde (vak_id 1) of Informatica (vak_id 3). Hoeveel rijen geeft hij?

........................................................................................................

**e.** Laat bij d de haakjes weg. Schrijf op hoeveel rijen je krijgt en waarom.

........................................................................................................

## Opdracht 6: dezelfde vraag in Python

Je docent geeft je `schooldata.py` en `schooldb.sql`. Zet ze in dezelfde map als je programma. Met `lees_tabel` krijg je een tabel als lijst van dictionaries. In een lus pak je met `rij["naam"]` de waarde uit de kolom `naam`. Heb je thuis geen computer? Schrijf de lus dan op papier.

```python
from schooldata import lees_tabel

leerlingen = lees_tabel("leerlingen")
cijfers = lees_tabel("cijfers")
```

**a.** Schrijf een lus die de voornamen print van de leerlingen uit 4H die in Zeist wonen. Vergelijk met 3d.

**b.** Schrijf een lus die van alle cijfers onder 5.5 het cijfer_id en het cijfer print. Vergelijk met 2a.

**c.** (vwo) Schrijf de tweede zoekopdracht van 5a (met haakjes) als lus in Python, met `and`, `or` en haakjes.

**d.** (vwo) Vul de tabel in.

| SQL | Python |
| --- | --- |
| `=` | |
| `<>` | |
| `AND` | |
| `FROM leerlingen` | |
| `SELECT voornaam` | |

## Opdracht 7: een formulier invullen (extra)

Bij Query by Example vraag je iets door een formulier in te vullen. Elke kolom van de tabel `leerlingen` heeft een vinkje (laat zien) en een vak voor een voorwaarde. Dit formulier is ingevuld:

| | leerling_id | voornaam | klas | woonplaats |
| --- | --- | --- | --- | --- |
| Laat zien | nee | ja | ja | nee |
| Voorwaarde | | | 4V | Utrecht |

**a.** Schrijf de zoekopdracht in SQL die bij dit formulier hoort.

**b.** Welke rijen geeft hij?

**c.** Vul het lege formulier in voor: voornaam en klas van de leerlingen met een leerling_id kleiner dan 4.

| | leerling_id | voornaam | klas | woonplaats |
| --- | --- | --- | --- | --- |
| Laat zien | | | | |
| Voorwaarde | | | | |

**d.** Schrijf de SQL bij jouw formulier van c.

**e.** Noem één voordeel en één nadeel van een formulier, vergeleken met SQL typen.

........................................................................................................

**f.** Bestaat er een manier om met zo'n formulier te vragen: wie zit in 4V óf woont in Bunnik? Bedenk wat je aan het formulier zou veranderen.

........................................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk naar de blauwe rijen. Wat hebben die leerlingen hetzelfde?
- **Opdracht 1, hint 2.** Begin je vraag met "Geef de ... van de leerlingen die ...".
- **Opdracht 2, hint 1.** Stel drie vragen: welke tabel, welke rijen, welke kolommen?
- **Opdracht 2, hint 2.** Begin bij a met `FROM cijfers`. Moet 5.5 zelf meetellen?
- **Opdracht 3, hint 1.** Welk deel van de zoekopdracht kiest de rijen, en welk deel de kolommen?
- **Opdracht 3, hint 2.** Bij b wil je alle vakken. Heb je dan nog een voorwaarde nodig?
- **Opdracht 3, hint 3.** Bij g: vergelijk elke regel teken voor teken met een zoekopdracht die wel werkt.
- **Opdracht 4, hint 1.** Heb je één voorwaarde nodig of twee? Twee voorwaarden verbind je met `AND`.
- **Opdracht 4, hint 2.** Bij b vergelijk je `datum` met een tekst tussen aanhalingstekens. Welk teken past bij "na"?
- **Opdracht 5, hint 1.** Controleer bij a elke leerling apart: welke voorwaarden kloppen voor hem?
- **Opdracht 5, hint 2.** Bij d: zet de twee vakken samen tussen haakjes. Daarna komt `AND`.
- **Opdracht 6, hint 1.** Wat in SQL na `WHERE` staat, komt in Python in een `if`.
- **Opdracht 6, hint 2.** Begin met `for leerling in leerlingen:`. Op de volgende regel komt je `if`.
- **Opdracht 7, hint 1.** Vinkjes horen bij `SELECT`. Waar horen de voorwaarden bij?
- **Opdracht 7, hint 2.** Bij f: wat betekenen twee voorwaarden naast elkaar nu? Waar zou je "of" kwijt kunnen?
