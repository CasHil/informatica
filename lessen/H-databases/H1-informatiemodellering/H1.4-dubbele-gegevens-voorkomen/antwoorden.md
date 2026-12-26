# Antwoorden H1.4: Normaliseren: dubbele gegevens voorkomen

## Opdracht 1

**a.** Rij 1, 2, 5, 8, 9 en 10: zes plekken. Vergeet je er één, dan heeft 4H in de lijst twee mentoren.

**b.** Een lid en een uitleendatum, of je laat die cellen leeg. Dan staat er een uitlening in de lijst die nooit gebeurd is. Het boek is geen uitlening: het hoort in een eigen tabel.

**c.** Het boek *De Stille Stad* en de schrijver Tim Ouwens: dat boek staat alleen in rij 4. Noor en haar klas staan nog in rij 3.

**d.** Vier groepen (op slide 5 in kleur):

| letter | kolommen | gaat over |
| --- | --- | --- |
| A | nr, datum | de uitlening |
| B | lid | het lid |
| C | klas, mentor | de klas |
| D | boek, schrijver | het boek |

Wie `lid` en `klas` dezelfde letter geeft, heeft het ook goed gezien: de klas hoort bij het lid. In de tabellen staat de klas daarom bij het lid, en de mentor in een eigen tabel `klassen`. Wie `mentor` bij `lid` zet, vergeet dat de mentor bij de klas hoort.

De tabellen:

- `uitleningen(nr, lid, boek, datum)`
- `leden(lid, klas)`
- `klassen(klas, mentor)`
- `boeken(boek, schrijver)`

Elk lid, elke klas en elk boek staat één keer. Met nummers (slide 5, klik 3) zijn dit de tabellen die H1.5 bouwt: `uitleningen(uitleen_id, lid_id, boek_id, datum)`, `leden(lid_id, naam, klas)`, `klassen(klas, mentor)` en `boeken(boek_id, titel, schrijver)`.

## Opdracht 2

**a.** `trainer`. "De trainer van de inschrijving" klinkt gek. "De sporter van de inschrijving" en "de sport van de inschrijving" klinken goed.

**b.** Bij de sport: het is de trainer van de sport.

**c.** `inschrijvingen(nr, sporter, sport)` met `nr` onderstreept, en `sporten(sport, trainer)` met `sport` onderstreept.

**d.** Sam en judo uit `inschrijvingen`, en bij judo in `sporten`: Smid.

**e.** `kaartjes(kaart, bezoeker, concert)`, `bezoekers(bezoeker, adres)` en `concerten(concert, datum)`. De kolommen `bezoeker` en `concert` in `kaartjes` verwijzen naar de andere tabellen. Wie alleen `kaartjes(kaart)` schrijft, kan niet meer teruglezen van wie een kaartje is.

## Opdracht 3

**a.** Bij `dier` en `datum`: het dier van het bezoek, de datum van het bezoek. De soort, de eigenaar en de woonplaats van het bezoek klinken gek.

**b.** Bij het dier: de soort van het dier.

**c.** Bij de eigenaar. Sam heeft twee dieren, Bobbel en Pip, met dezelfde woonplaats. Bij het dier zou Zeist dus nog twee keer staan.

**d.**

- `bezoeken(bezoek, dier, datum)`, sleutel `bezoek`
- `dieren(dier, soort, eigenaar)`, sleutel `dier`
- `eigenaren(eigenaar, woonplaats)`, sleutel `eigenaar`

| bezoeken | | |
| --- | --- | --- |
| bezoek | dier | datum |
| 1 | Bobbel | 2026-09-03 |
| 2 | Mimi | 2026-09-04 |
| 3 | Bobbel | 2026-09-24 |
| 4 | Pip | 2026-10-01 |
| 5 | Max | 2026-10-02 |
| 6 | Mimi | 2026-10-15 |
| 7 | Luna | 2026-10-20 |
| 8 | Bobbel | 2026-11-05 |

| dieren | | |
| --- | --- | --- |
| dier | soort | eigenaar |
| Bobbel | hond | Sam |
| Mimi | kat | Noor |
| Pip | konijn | Sam |
| Max | hond | Daan |
| Luna | kat | Daan |

| eigenaren | |
| --- | --- |
| eigenaar | woonplaats |
| Sam | Zeist |
| Noor | Utrecht |
| Daan | Bunnik |

Veelgemaakte fouten: `eigenaar` in `bezoeken` (dan staat Sam weer in vier rijen) en `woonplaats` in `dieren` (dan staat Zeist twee keer, bij Bobbel en Pip).

**e.** In de lijst: 4 rijen (bezoek 1, 3, 4 en 8). In de tabellen: 1 rij (Sam in `eigenaren`).

**f.** Dier Max en datum 2026-10-02 uit `bezoeken`, soort hond en eigenaar Daan uit `dieren`, woonplaats Bunnik uit `eigenaren`.

## Opdracht 4

**a.** De kolom `activiteiten` krijgt één activiteit per rij. De tabel heeft nu 6 rijen:

| deelnemer | hut | leider van de hut | activiteit |
| --- | --- | --- | --- |
| Sam | 3 | Bos | kanoën |
| Sam | 3 | Bos | klimmen |
| Noor | 1 | Vos | klimmen |
| Daan | 3 | Bos | kanoën |
| Daan | 3 | Bos | boogschieten |
| Yara | 1 | Vos | boogschieten |

**b.** De hut en de leider van Sam en van Daan staan twee keer. Hut 3 met leider Bos staat in 4 rijen, hut 1 met Vos in 2. Dat komt door de eerste stap: je moet nog splitsen.

**c.**

- `deelnemers(deelnemer, hut)`, sleutel `deelnemer`
- `hutten(hut, leider)`, sleutel `hut`
- `deelnames(deelname_id, deelnemer, activiteit)`, sleutel `deelname_id`

Wie `deelnemer` en `activiteit` samen als sleutel kiest, heeft het ook goed: dat is een sleutel van twee kolommen. Controle: Daan zit in hut 3, de leider is Bos, en hij doet kanoën en boogschieten.

**d.** `deelnames`: elke rij is één combinatie van een deelnemer en een activiteit.

## Opdracht 5

**a.** Goed. `leerling_id` is een verwijzing, geen dubbel gegeven. Wie die leerling is, staat één keer, in `leerlingen`.

**b.** Fout. De woonplaats hoort bij de klant: een klant met drie bestellingen heeft zijn woonplaats drie keer. Maak `bestellingen(bestel_id, klant, product)` en `klanten(klant, woonplaats)`.

**c.** Fout. Er staan twee waarden in één cel. Maak één rij per vak: `docent_vakken(nr, docent, vak)` met de rijen (1, Visser, informatica) en (2, Visser, wiskunde).

**d.** Goed. Elke kolom hoort bij de reis: de bestemming van de reis, de datum van de reis. Dat Rome vaker voorkomt, is geen probleem zolang er geen gegevens over Rome bij staan. Met een kolom `land` wordt het wel een probleem (slide 13).

**e.** Fout. `trainingsdag` hoort bij het team (de trainingsdag van het team), maar staat bij elk lid: alle leden van Dames 1 hebben dinsdag. Maak `leden(lid_id, naam, team_id)` en `teams(team_id, naam, trainingsdag)`, zoals in H1.3. In het echt kies je een nummer als sleutel (H1.2). Hier komt elke naam één keer voor, dus `leden(lid_id, naam, team)` met `teams(team, trainingsdag)` is ook goed.

## Opdracht 6 (vwo)

**a.** `nr → sporter`, `nr → sport`, `nr → trainer` (het nummer bepaalt de hele rij) en `sport → trainer`. Een sporter bepaalt niets: Sam doet twee sporten. In deze vijf rijen geldt ook `trainer → sport`, maar alleen omdat elke trainer toevallig één sport geeft. Of dat altijd zo is, vraag je aan de club; noemt een leerling dit, geef dan een compliment.

**b.** `sport → trainer`: een kolom die niet de sleutel is, bepaalt een andere kolom.

**c.** `sporter → geboortejaar`. De tabellen worden `inschrijvingen(nr, sporter, sport)`, `sporten(sport, trainer)` en `sporters(sporter, geboortejaar)`.

**d.** `(leerling, vak) → cijfer`, maar `vak → docent`. De docent hangt maar van een deel van de sleutel af: van het vak, niet van de leerling. Bij elk cijfer voor informatica staat dus opnieuw dezelfde docent. Maak `cijfers(leerling, vak, cijfer)` en `vakken(vak, docent)`.

**e.** Opdracht 2: derde normaalvorm (de trainer hangt af van de sport, en de sport is niet de sleutel). Opdracht 4a: eerste normaalvorm. Opdracht 6d: tweede normaalvorm. Die fout kan alleen bij een sleutel van twee of meer kolommen; met één nummer als sleutel komt hij niet voor.

## Opdracht 7

**a.** Nee. Het zijn twee verschillende feiten: de prijs van nu (`producten`) en de prijs die de klant toen betaalde (`bestelregels`). Stijgt de prijs, dan mag een oude bestelling niet veranderen. Zonder `prijs` in `bestelregels` klopt de omzet van vorig jaar niet meer.

**b.** Je moet `aantal_geleend` bij elke nieuwe uitlening bijwerken. Vergeet je dat één keer, dan zegt het getal bij het lid iets anders dan het aantal rijen in `uitleningen`. Het aantal staat dan dubbel. (Grote systemen bewaren zo'n getal soms toch, om het snel te hebben. Dan kiest iemand daar bewust voor en zorgt hij dat het bijgewerkt wordt.)

**c.** `SELECT lid_id, COUNT(*) FROM uitleningen GROUP BY lid_id;` Met de tien uitleningen uit opdracht 1 (Sam = 1, Noor = 2, Daan = 3, Yara = 4, Ravi = 5) geeft dat (1, 3), (2, 2), (3, 2), (4, 2) en (5, 1).

## Opdracht 8 (extra)

**a.** (I) Nee. Bezoek 4 is van Sam op 2026-10-01. Sam heeft twee dieren, Bobbel en Pip, dus je weet niet welke kwam. In de lijst stond het wel: Pip. Bij het knippen is de koppeling tussen bezoek en dier verloren gegaan.

**b.** (I) Lees na het knippen elke rij van de oude lijst terug uit de nieuwe tabellen. Elke verwijzing moet precies één rij aanwijzen: `bezoeken` moet dus naar `dier` verwijzen, niet naar `eigenaar`.

## Exit-ticket

1. Doel 1. Twee van: wijzigen (je vergeet een plek en de gegevens spreken elkaar tegen), toevoegen (je moet iets verzinnen om een rij te maken) en verwijderen (je raakt een gegeven kwijt dat je wilde houden). Fout: alleen het woord "dubbel" zonder fout, of "het kost ruimte".
2. Doel 2 en 3. `kamer`: de kamer hoort bij de tandarts. Maak `tandartsen(tandarts, kamer)` en `afspraken(afspraak, patiënt, tandarts)`, met `tandarts` als verwijzing. Wie ook `patiënten` maakt, heeft gelijk zodra er gegevens over de patiënt bij komen. Veelgemaakte fouten: `patiënt` weghalen, `kamer` in `afspraken` laten staan, of `tandarts` uit `afspraken` halen (dan is de verwijzing weg).
3. Eigen antwoord. Wie bij vraag 2 `kamer` in `afspraken` laat of `patiënt` weghaalt, krijgt volgende les een extra splitsopgave.

## Controlevragen op de slides

| Moment | Slide | Goed | Uitleg |
| --- | --- | --- | --- |
| Ophaalvraag | 2 | C (1) | Alleen de rij van Sam in `leerlingen`: de cijfers verwijzen met een nummer naar die rij |
| 1 | 9 | B | Wolk en Bos staan alleen in rij 3; Zee en Aarts staan nog in rij 1, 2 en 4 |
| 2 | 11 | D | Noor krijgt twee rijen: één voor tennis, één voor judo |
| 3 | 13 | A (land) | Het land van de bestemming, niet van de reis |
| 4 | 16 | C | Het adres bij de bezoeker, de datum bij het concert, het kaartje verwijst naar allebei |
