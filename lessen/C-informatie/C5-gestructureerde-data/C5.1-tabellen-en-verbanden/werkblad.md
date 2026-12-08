# Werkblad C5.1: Tabellen en hun verbanden

Naam: ............................................  Klas: ..............

Alle namen en cijfers zijn verzonnen. Bij de opdrachten gebruik je deze drie tabellen.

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

## Opdracht 1: één grote lijst

Dit is dezelfde school, maar nu staat alles in één lijst. Op elke regel staat wie het cijfer haalde, waar die leerling woont, welk vak het is en wie dat vak geeft.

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

**a.** Sam verhuist naar Bunnik. Bij hoeveel regels moet je de woonplaats aanpassen? Schrijf de nummers op.

**b.** Docent Smit stopt. De nieuwe docent wiskunde heet De Vries. Bij hoeveel regels pas je de docent aan?

**c.** Je past alles aan, maar je vergeet één regel van Sam. Wat staat er dan in de lijst, en waarom is dat een probleem?

## Opdracht 2: een cijfer opzoeken (samen)

Gebruik de drie tabellen bovenaan. In de tabel cijfers staat geen naam en geen vak, alleen nummers. Zoek de naam en het vak erbij. Stappen: pak het nummer, zoek het op in de andere tabel, lees de rij.

| cijfer_id | leerling_id | wie? | vak_id | welk vak? | cijfer |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | Sam | 1 | Wiskunde | 6.5 |
| 11 | | | | | |
| 24 | | | | | |

## Opdracht 3: opzoeken (iedereen)

**a.** Zoek van deze cijfers op wie ze haalde, voor welk vak en welk cijfer het was.

| cijfer_id | wie? | welk vak? | cijfer |
| --- | --- | --- | --- |
| 3 | | | |
| 9 | | | |
| 20 | | | |

**b.** Noor heeft leerling_id 2. Welke cijfer_id's in de tabel cijfers horen bij Noor? Je moet de hele tabel cijfers doorlopen.

**c.** Fenna heeft geen enkel cijfer. Hoe zie je dat in de tabel cijfers?

## Opdracht 4: een bibliotheek ontwerpen (havo)

Een bibliotheek wil bewaren: van elk boek de titel en de schrijver, van elk lid de naam en de woonplaats, en wie welk boek op welke datum heeft geleend.

**a.** Welke tabellen maak je? Geef elke tabel een naam en schrijf de kolommen op.

**b.** Kies bij elke tabel een primaire sleutel. Schrijf die als eerste kolom.

**c.** Welke kolommen zijn een verwijzing? Naar welke tabel en welke kolom wijzen ze?

*Huiswerk of extra:*

**d.** Schrijf twee rijen op voor elke tabel met verzonnen gegevens, zodat een uitlening echt naar een lid en een boek wijst.

## Opdracht 5: dezelfde bibliotheek, dieper (vwo)

Doe 4a tot en met 4c (de bibliotheek hierboven, zonder 4d) en beantwoord ook:

**e.** Een lid verhuist. Dat lid heeft zes boeken geleend. Hoeveel rijen pas je aan in jouw ontwerp? En in een ontwerp met één grote lijst waar alles steeds opnieuw in staat?

**f.** Je verwijdert een lid uit de tabel leden, maar er staat nog een uitlening met dat lid_id. Wat is er dan mis met de verwijzing?

*Huiswerk of extra:*

**g.** In de tabel leden mag de primaire sleutel nooit dubbel voorkomen. In de tabel uitleningen komt lid_id wel vaker voor. Leg uit waarom dat allebei klopt.

## Opdracht 6: met Python (huiswerk of extra, computer nodig)

Zet `schooldata.py` en `schooldb.sql` in dezelfde map als je programma. Met `lees_tabel("cijfers")` krijg je de tabel als lijst van dictionaries, zoals in D1.17.

```python
from schooldata import lees_tabel

cijfers = lees_tabel("cijfers")
leerlingen = lees_tabel("leerlingen")
vakken = lees_tabel("vakken")
print(len(cijfers))
print(cijfers[0])
```

**a.** (traceren) Voorspel wat dit programma print. Voer het daarna uit. Klopte je voorspelling?

**b.** (schrijven) Schrijf een `for`-lus die alleen de cijfers van leerling 3 print (`if`).

**c.** (vwo, schrijven) Schrijf een lus die voor de eerste vijf cijfers print: `Sam haalde een 6.5 voor Wiskunde`. Zoek de naam en het vak op met twee kleine lussen of een functie.
