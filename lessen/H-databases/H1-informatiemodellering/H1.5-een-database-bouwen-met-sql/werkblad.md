# Werkblad H1.5: Een database bouwen met SQL

Naam: ............................................  Klas: ..............

Je bouwt de database van de schoolbieb uit H1.4: vier tabellen. Alle namen en gegevens zijn verzonnen. Je gebruikt `bouw.py` (start het in bijvoorbeeld Thonny). De map moet ook `leden_rest.sql`, `boeken_rest.sql` en `uitleningen_rijen.sql` bevatten.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

In `bouw.py` typ je achter `sql>` een opdracht en sluit je af met een puntkomma. Handig:

| je typt | wat het doet |
| --- | --- |
| `tabellen` | laat zien welke tabellen er zijn, met kolommen en het aantal rijen |
| `@leden_rest.sql` | voert alle opdrachten uit dat bestand uit |
| `nieuw` | gooit de hele database weg en begint opnieuw |

## Opdracht 1: een lege computer (uitleggen)

De computer weet niets. Schrijf in gewone woorden op wat hij moet doen om deze tabel te krijgen. Eén regel per stap.

| lid_id | naam | klas |
| --- | --- | --- |
| 1 | Sam | 4H |
| 2 | Noor | 4V |
| 3 | Daan | 4H |

.........................................................................................................

.........................................................................................................

.........................................................................................................

## Opdracht 2: de tabel klassen (wij doen)

De tabel `klassen` heeft de kolommen `klas` (tekst, de sleutel) en `mentor` (tekst).

**a.** (schrijven) Vul aan:

```sql
CREATE TABLE klassen (klas ........ PRIMARY KEY, mentor ........);
```

**b.** (schrijven) Schrijf de opdrachten die de rijen (4H, Jansen) en (4V, De Wit) toevoegen.

.........................................................................................................

.........................................................................................................

**c.** (traceren) Typ `tabellen`. Wat staat er achter `klassen`? .........................

## Opdracht 3: de tabel leden (jij doet)

De tabel `leden` heeft de kolommen `lid_id` (heel getal, de sleutel), `naam` (tekst) en `klas` (tekst).

| lid_id | naam | klas |
| --- | --- | --- |
| 1 | Sam | 4H |
| 2 | Noor | 4V |
| 3 | Daan | 4H |
| 4 | Yara | 4V |
| 5 | Ravi | 4H |

**a.** (schrijven) Schrijf de opdracht die de tabel maakt.

.........................................................................................................

**b.** (schrijven) Schrijf de opdrachten voor de rijen 1 en 2. De rijen 3 tot en met 5 voeg je toe met `@leden_rest.sql`.

.........................................................................................................

.........................................................................................................

**c.** (traceren) Typ `SELECT * FROM leden WHERE klas = '4H';`. Welke namen komen eruit? .........................

## Opdracht 4: de tabel boeken

De tabel `boeken` heeft de kolommen `boek_id` (heel getal, de sleutel), `titel` en `schrijver` (tekst). Je hebt het op het scherm gezien.

**a.** (schrijven) Maak de tabel. Voeg zelf deze twee rijen toe: (1, De Gouden Kaart, Mila Vos) en (2, Nachtvlucht, Joris Kok). Voeg de rest toe met `@boeken_rest.sql`.

.........................................................................................................

.........................................................................................................

**b.** (traceren) Welke titel komt uit `SELECT titel FROM boeken WHERE schrijver = 'Joris Kok';`? .........................

## Opdracht 5: uitleningen en de controle

**a.** (schrijven) De tabel `uitleningen` heeft de kolommen `uitleen_id`, `lid_id` en `boek_id` (alle drie hele getallen, `uitleen_id` is de sleutel) en `datum` (tekst). Schrijf de opdracht die de tabel maakt en voer hem uit. Typ daarna `@uitleningen_rijen.sql`.

.........................................................................................................

**b.** (traceren) Typ `tabellen`. Hoeveel rijen hebben de vier tabellen? klassen: ........ leden: ........ boeken: ........ uitleningen: ........

**c.** (traceren) Typ deze query (of kopieer hem). Hij zet de vier tabellen weer aan elkaar:

```sql
SELECT uitleningen.uitleen_id, leden.naam, leden.klas, klassen.mentor,
       boeken.titel, boeken.schrijver, uitleningen.datum
FROM uitleningen
JOIN leden ON uitleningen.lid_id = leden.lid_id
JOIN klassen ON leden.klas = klassen.klas
JOIN boeken ON uitleningen.boek_id = boeken.boek_id
ORDER BY uitleningen.uitleen_id;
```

Hoeveel rijen komen eruit? ........ Wat staat er bij uitlening 4: naam ........ titel ........ schrijver ........

**d.** (uitleggen) Vergelijk met de lijst in opdracht 1 van het werkblad van H1.4. Is er iets verloren gegaan? .........................

**e.** (uitleggen) Voeg met `INSERT INTO uitleningen VALUES (11, 9, 1, '2026-11-09');` een uitlening van lid 9 toe. Dat lid bestaat niet. Wat meldt de computer? ......................... Hoeveel rijen telt `uitleningen` nu? ........ Hoeveel rijen geeft de query van c nu? ........ Hoe verklaar je het verschil?

.........................................................................................................

## Opdracht 6: gegevens wijzigen (vwo)

Mevrouw Bakker wordt de nieuwe mentor van 4H. In H1.4 moest je dat in zes rijen van de uitleenlijst veranderen.

**a.** (traceren) Dit is de opdracht: `UPDATE klassen SET mentor = 'Bakker' WHERE klas = '4H';`. Typ hem en daarna de query van opdracht 5c. Bij hoeveel uitleningen staat nu Bakker? ........ Hoeveel rijen heb je zelf veranderd? ........

**b.** (uitleggen) Wat gebeurt er als je het deel `WHERE klas = '4H'` vergeet? Leg uit, en controleer met `SELECT * FROM klassen;`. (Typ daarna `nieuw` en bouw de database opnieuw op als je dat wilt, of ga door.)

.........................................................................................................

**c.** (uitleggen) SQLite is soepel met types. Typ `INSERT INTO leden VALUES (7, 5, '4H');`. De naam is een getal. Gaat dit goed? Wat zegt dat over wat een type afdwingt?

.........................................................................................................

## Opdracht 7: de concertkaartjes (klaar? doe deze)

Bouw de tabellen uit H1.4 (slide 16) voor een ticketsite: `kaartjes(kaart, bezoeker, concert)`, `bezoekers(bezoeker, adres)` en `concerten(concert, datum)`. Kies zelf de types. Voeg toe: concerten Zomerfestival (2026-07-04) en Najaarsconcert (2026-10-17); bezoekers Sam (Laan 12) en Noor (Kerkstraat 4); kaartjes 1 (Sam, Zomerfestival), 2 (Noor, Zomerfestival) en 3 (Sam, Najaarsconcert).

**a.** (schrijven) Schrijf de drie CREATE TABLE-opdrachten.

.........................................................................................................

.........................................................................................................

**b.** (schrijven) Vwo: schrijf een query die per kaartje het nummer, de bezoeker, het adres, het concert en de datum toont.

.........................................................................................................
