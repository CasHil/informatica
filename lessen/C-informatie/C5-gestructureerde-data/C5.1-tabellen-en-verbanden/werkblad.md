# Werkblad C5.1: Databases: tabellen en hun verbanden

Naam: ............................................  Klas: ..............

**Dit leer je.** Je bewaart gegevens in tabellen en zoekt er zelf in op.

## Opdracht 1: één grote lijst

Dit is dezelfde school, maar nu staat alles in één lijst. Elke regel is één cijfer, met de naam en woonplaats van de leerling en het vak met de docent.

| nr | voornaam | woonplaats | vak | docent | cijfer |
| --- | --- | --- | --- | --- | --- |
| 1 | Sam | Zeist | Wiskunde | Smit | 6.5 |
| 2 | Sam | Zeist | Engels | Bakker | 7.0 |
| 3 | Sam | Zeist | Informatica | Visser | 8.0 |
| 4 | Noor | Utrecht | Wiskunde | Smit | 8.5 |
| 5 | Noor | Utrecht | Engels | Bakker | 9.0 |
| 6 | Noor | Utrecht | Informatica | Visser | 7.5 |
| 7 | Daan | Utrecht | Wiskunde | Smit | 4.5 |
| 8 | Daan | Utrecht | Engels | Bakker | 6.0 |
| 9 | Daan | Utrecht | Informatica | Visser | 7.0 |
| 10 | Yara | Bunnik | Wiskunde | Smit | 7.5 |
| 11 | Yara | Bunnik | Informatica | Visser | 9.5 |
| 12 | Milan | Zeist | Wiskunde | Smit | 5.0 |
| 13 | Milan | Zeist | Engels | Bakker | 5.5 |
| 14 | Milan | Zeist | Informatica | Visser | 6.5 |
| 15 | Lotte | Utrecht | Wiskunde | Smit | 9.0 |
| 16 | Lotte | Utrecht | Engels | Bakker | 8.0 |
| 17 | Ravi | Bunnik | Engels | Bakker | 4.0 |
| 18 | Ravi | Bunnik | Informatica | Visser | 6.0 |
| 19 | Sam | Zeist | Wiskunde | Smit | 7.5 |
| 20 | Daan | Utrecht | Wiskunde | Smit | 6.0 |
| 21 | Milan | Zeist | Wiskunde | Smit | 5.5 |
| 22 | Lotte | Utrecht | Wiskunde | Smit | 8.0 |
| 23 | Noor | Utrecht | Informatica | Visser | 8.5 |
| 24 | Ravi | Bunnik | Informatica | Visser | 5.0 |

**a.** Sam verhuist naar Bunnik. Bij welke regels moet je de woonplaats aanpassen? Schrijf de nummers op.

..................................................................

**b.** Docent Smit stopt. De nieuwe docent wiskunde heet De Vries. Bij hoeveel regels pas je de docent aan? ..............

**c.** Je vergeet bij het aanpassen één regel van Sam. Waarom is dat een probleem?

..................................................................

<div style="page-break-before: always"></div>

## De drie tabellen

Bij de opdrachten hierna gebruik je deze drie tabellen.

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

## Opdracht 2: een cijfer opzoeken

In de tabel cijfers staat geen naam en geen vak, alleen nummers. Zoek de naam en het vak erbij in de drie tabellen.

> **Zo zoek je een verwijzing op.** Pak het nummer. Zoek het op in de kolom met de primaire sleutel van de andere tabel. Hier is dat de eerste kolom. Lees die rij.

| cijfer_id | leerling_id | wie? | vak_id | welk vak? | cijfer |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | Sam | 1 | Wiskunde | 6.5 |
| 11 | | | | | |
| 24 | | | | | |

## Opdracht 3: zelf opzoeken

**a.** Vul de tabel in.

| cijfer_id | wie? | welk vak? | cijfer |
| --- | --- | --- | --- |
| 3 | | | |
| 9 | | | |
| 20 | | | |

**b.** Noor heeft leerling_id 2. Welke cijfer_id's horen bij Noor? ..............

**c.** Fenna heeft geen enkel cijfer. Hoe zie je dat in de tabel cijfers?

..................................................................

## Opdracht 4: een bibliotheek ontwerpen

Een bibliotheek wil bewaren: van elk boek de titel en de schrijver, van elk lid de naam en de woonplaats, en wie welk boek op welke datum heeft geleend.

> **Zo werkt het.** Elke soort ding krijgt een eigen tabel, zoals leerlingen, vakken en cijfers hierboven. Een uitlening is ook een soort ding. Begin bijvoorbeeld met boeken: boek_id, titel, schrijver.

**a.** Welke tabellen maak je? Geef elke tabel een naam en schrijf de kolommen op.

..................................................................

..................................................................

..................................................................

**b.** Kies bij elke tabel een primaire sleutel. Zet die als eerste kolom.

**c.** Welke kolommen zijn een verwijzing? Schrijf op naar welke tabel en welke kolom ze wijzen.

..................................................................

..................................................................

**d.** (havo) Schrijf voor elke tabel twee rijen op. Zorg dat elke uitlening wijst naar een lid en een boek die echt in jouw tabellen staan.

..................................................................

..................................................................

..................................................................

## Opdracht 5: wat gaat er mis? (vwo)

Gebruik je ontwerp van opdracht 4.

**a.** Een lid heeft zes boeken geleend en verhuist. Hoeveel rijen pas je aan in jouw ontwerp? En in één grote lijst, zoals bij opdracht 1?

jouw ontwerp: ..............  grote lijst: ..............

**b.** Je verwijdert een lid uit de tabel leden. Er staat nog een uitlening met het lid_id van dat lid. Wat is er mis met die verwijzing?

..................................................................

**c.** In de tabel leden komt elk lid_id maar één keer voor. In de tabel uitleningen komt hetzelfde lid_id vaker voor. Leg uit waarom dat allebei klopt.

..................................................................

**d.** (extra) De bibliotheek koopt drie exemplaren van hetzelfde boek. Wat past er niet meer in jouw ontwerp? Hoe los je het op?

..................................................................

## Opdracht 6: opzoeken met Python (extra)

Je docent geeft je `schooldata.py` en `schooldb.sql`. Zet ze in dezelfde map als je programma. Met `lees_tabel("cijfers")` krijg je de tabel als lijst van dictionaries.

```python
from schooldata import lees_tabel

cijfers = lees_tabel("cijfers")
leerlingen = lees_tabel("leerlingen")
vakken = lees_tabel("vakken")
print(len(cijfers))
print(cijfers[0])
```

**a.** Schrijf eerst op wat dit programma print. Voer het daarna uit.

..................................................................

**b.** Schrijf een `for`-lus met een `if` die alleen de cijfers van leerling 3 print.

**c.** (vwo) Schrijf een lus die voor de eerste vijf cijfers een zin print, zoals `Sam haalde een 6.5 voor Wiskunde`.

**d.** (extra) Stel dat de kolom `cijfer_id` niet bestaat. Welke andere kolommen samen wijzen dan precies één rij aan? Bestaat er een geval waarin ook dat misgaat? Dit kan zonder computer.

..................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk eerst alleen in de kolom voornaam. Lees tot en met de laatste regel.
- **Opdracht 1, hint 2.** Bij b: in welke kolom zie je of een regel bij wiskunde hoort?
- **Opdracht 2, hint 1.** Zoek eerst de rij van het cijfer in de tabel cijfers. Welke twee nummers staan daar?
- **Opdracht 2, hint 2.** Bij cijfer 11 is leerling_id 4. Zoek 4 op in de tabel leerlingen.
- **Opdracht 3, hint 1.** Doe dezelfde stappen als bij opdracht 2: nummer pakken, sleutel zoeken, rij lezen.
- **Opdracht 3, hint 2.** Bij b: loop de kolom leerling_id van cijfers af en zoek elke 2.
- **Opdracht 4, hint 1.** Over welke drie soorten dingen wil de bibliotheek iets bewaren?
- **Opdracht 4, hint 2.** Kijk bij c naar de uitlening. Met welke nummers wijs je het lid en het boek aan?
- **Opdracht 5, hint 1.** In welke tabel staat de woonplaats van een lid? Hoe vaak staat het lid daarin?
- **Opdracht 5, hint 2.** Bij b: probeer bij die uitlening het lid op te zoeken. Wat vind je?
- **Opdracht 6, hint 1.** Elke regel van de lijst is een dictionary. Gebruik de sleutel `"leerling_id"`.
- **Opdracht 6, hint 2.** Bij d: zoek twee rijen met dezelfde leerling en hetzelfde vak. Waarin verschillen ze?
