# Antwoorden H1.4: Dubbele gegevens voorkomen

Alle antwoorden zijn nagerekend met een klein Python-programma met `sqlite3`: elke uitkomst is teruggebouwd uit de gesplitste tabellen en vergeleken met de lijst.

## Opdracht 1

**a.** (T1) Rij 1, 2, 5, 8, 9 en 10: zes plekken. Vergeet je er één, dan zegt de lijst twee verschillende mentoren voor één klas.

**b.** (T2) Nee. Je moet een lid en een uitleendatum verzinnen, of die cellen leeg laten. In beide gevallen staat er in de lijst een uitlening die nooit gebeurd is. Het boek is geen uitlening: het hoort in een eigen tabel.

**c.** (T2) Het boek *De Stille Stad* en de schrijver Tim Ouwens. Dat boek staat alleen in rij 4. Noor en haar klas blijven in rij 3 staan, die gegevens zijn niet kwijt.

**d.** (I) Vier groepen (in de slide met kleuren):

| groep | kolommen | gaat over |
| --- | --- | --- |
| A | nr, datum | de uitlening zelf |
| B | lid | het lid |
| C | klas, mentor | de klas |
| D | boek, schrijver | het boek |

Een leerling die `lid` en `klas` bij elkaar zet, heeft het ook goed gezien: de klas hoort bij het lid. In de eindtabellen staat de klas daarom bij het lid, als verwijzing naar de tabel `klassen`. Een leerling die `mentor` bij `lid` zet, vergeet dat de mentor bij de klas hoort (zie het gesprek bij controle 3).

De uitkomst is:

| uitleningen | | | |
| --- | --- | --- | --- |
| nr | lid | boek | datum |

| leden | |
| --- | --- |
| lid | klas |

| klassen | |
| --- | --- |
| klas | mentor |

| boeken | |
| --- | --- |
| boek | schrijver |

Elk lid, elke klas en elk boek staat één keer. Met nummers (slide 5, klik 3) en dit zijn de tabellen die H1.5 bouwt:

- `uitleningen(uitleen_id, lid_id, boek_id, datum)`
- `leden(lid_id, naam, klas)`
- `klassen(klas, mentor)`
- `boeken(boek_id, titel, schrijver)`

Zonder nummers: in totaal 40 + 10 + 4 + 10 = 64 cellen, tegenover 70 in de grote lijst. Het gaat niet om het aantal cellen: het gaat erom dat elk feit op één plek staat.

## Opdracht 2

**a.** (R) Over één inschrijving.

**b.** (T1) `trainer`. De trainer van de inschrijving klinkt gek: het is de trainer van de sport. Hij hoort bij de sport. (`sporter` en `sport` klinken goed: de sporter van de inschrijving, de sport van de inschrijving.)

**c.** (T1) `inschrijvingen(nr, sporter, sport)` met `nr` onderstreept, en `sporten(sport, trainer)` met `sport` onderstreept.

**d.** (T1) Inschrijving 5: Sam, judo, en bij judo in `sporten`: Smid.

**e.** (T2) `kaartjes(kaart, bezoeker, concert)`, `bezoekers(bezoeker, adres)` en `concerten(concert, datum)`. De kolommen `bezoeker` en `concert` in `kaartjes` wijzen naar de andere tabellen. Een leerling die alleen `kaartjes(kaart)` schrijft, kan niet meer teruglezen van wie een kaart is.

## Opdracht 3

**a.** (T1) `dier` en `datum`: het dier van het bezoek, de datum van het bezoek. De soort, de eigenaar en de woonplaats van het bezoek klinken gek.

**b.** (T2) `soort` hoort bij het dier (de soort van het dier). `woonplaats` hoort bij de eigenaar: de woonplaats van de eigenaar klinkt goed. De woonplaats van het dier klinkt ook, maar dan kom je via de eigenaar. Sam heeft twee dieren, Bobbel en Pip, en beide hebben dezelfde woonplaats: dat staat dubbel zolang je de woonplaats bij het dier laat staan. Daarom hoort hij bij de eigenaar.

**c.** (T1)

- `bezoeken(bezoek, dier, datum)`, sleutel `bezoek`
- `dieren(dier, soort, eigenaar)`, sleutel `dier`
- `eigenaren(eigenaar, woonplaats)`, sleutel `eigenaar`

De volledige tabellen:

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

**d.** (T1) In de lijst: 4 rijen (bezoek 1, 3, 4 en 8, alle van Sam). In de tabellen: 1 rij (Sam in `eigenaren`).

**e.** (T1) Bezoek 5: dier Max (`bezoeken`), soort hond en eigenaar Daan (`dieren`), woonplaats Bunnik (`eigenaren`), datum 2026-10-02.

Veelgemaakte fouten: `eigenaar` bij `bezoeken` zetten (dan staat Sam in 4 rijen, en kom je weer bij dubbele gegevens); `woonplaats` in `dieren` zetten (Sam staat daar nog twee keer, bij Bobbel en Pip).

## Opdracht 4 (havo)

**a.** (T1) In `activiteiten`. De nieuwe tabel heeft 6 rijen:

| deelnemer | hut | leider van de hut | activiteit |
| --- | --- | --- | --- |
| Sam | 3 | Bos | kanoën |
| Sam | 3 | Bos | klimmen |
| Noor | 1 | Vos | klimmen |
| Daan | 3 | Bos | kanoën |
| Daan | 3 | Bos | boogschieten |
| Yara | 1 | Vos | boogschieten |

**b.** (T2) De hut en de leider van Sam staan twee keer, die van Daan ook. Hut 3 met leider Bos staat in 4 rijen, hut 1 met Vos in 2 rijen. Dat het nu dubbel staat, is het gevolg van de eerste stap: je moet de volgende stap nog doen.

**c.** (T2)

- `deelnemers(deelnemer, hut)`, sleutel `deelnemer`
- `hutten(hut, leider)`, sleutel `hut`
- `deelnames(deelname_id, deelnemer, activiteit)`, sleutel `deelname_id`

`deelnames` is een tussentabel (H1.3): elke rij is één combinatie van een deelnemer en een activiteit. Een leerling die `deelnemer` en `activiteit` samen als sleutel schrijft, heeft het goed gezien: dat is een sleutel van twee kolommen samen; in deze les kiezen we liever één nummer. Controle: Daan is in hut 3, de leider is Bos, en hij doet kanoën en boogschieten. Dat staat zo ook in het begin.

## Opdracht 5

**a.** (I) Goed. `leerling_id` komt vaak voor, maar dat is een verwijzing, geen dubbel gegeven: bij elke rij hoort één cijfer. Het gegeven *wie die leerling is* staat op één plek, in `leerlingen`.

**b.** (T2) Fout. De woonplaats hoort bij de klant, niet bij de bestelling: een klant met drie bestellingen heeft zijn woonplaats drie keer. Maak `bestellingen(bestel_id, klant, product)` en `klanten(klant, woonplaats)`.

**c.** (T1) Fout. Er staan twee waarden in één cel. Maak één rij per vak: `docent_vakken(nr, docent, vak)` met rijen (1, Visser, informatica) en (2, Visser, wiskunde).

**d.** (T2) Goed. Elke kolom hoort bij de reis: de bestemming van de reis, de datum van de reis. Dat een bestemming (Rome) twee keer voorkomt, is geen probleem zolang er geen gegevens over Rome bij staan. Staat er een kolom `land`, dan is het wel een probleem (zie slide 13).

**e.** (T2) Ja: `trainingsdag` hoort bij het team (de trainingsdag van het team), maar staat bij elk lid. Alle leden van Dames 1 hebben dinsdag. Maak `lid(lid_id, naam, team_id)` en `team(team_id, naam, trainingsdag)`: dat zijn de tabellen van H1.3. Staat in `lid` de naam van het team in plaats van `team_id`, dan klopt het nog niet helemaal: de naam is niet de sleutel (H1.2).

## Opdracht 6 (vwo)

**a.** (I) `nr → sporter`, `nr → sport`, `nr → trainer` (een nummer bepaalt de hele rij) en `sport → trainer`. De laatste pijl is de reden voor de tabel `sporten`: een kolom die niet de sleutel is, bepaalt een andere kolom. In deze vijf rijen geldt ook `trainer → sport`, maar dat zie je alleen omdat elke trainer toevallig één sport geeft. Of het altijd zo is, weet je uit de gegevens niet: dat vraag je aan de club. (Een goede opmerking van een leerling: complimenteer die.) Een sporter bepaalt niets: Sam doet twee sporten.

**b.** (I) `sporter → geboortejaar` (Sam 2010, overal hetzelfde). Je krijgt:

- `inschrijvingen(nr, sporter, sport)`
- `sporten(sport, trainer)`
- `sporters(sporter, geboortejaar)`

**c.** (I) `(leerling, vak) → cijfer` en `vak → docent`. De docent hangt maar af van een deel van de sleutel (het vak), niet van de leerling. Elk cijfer van Informatica heeft dus opnieuw de docent Visser. Maak `cijfers(leerling, vak, cijfer)` en `vakken(vak, docent)`.

**d.** (T2) Opdracht 2: derde normaalvorm (de trainer hangt af van de sport, en de sport is niet de sleutel). Opdracht 4a: eerste normaalvorm (één waarde per cel). 6c: een fout met een eigen naam, tweede normaalvorm: een kolom hangt van een deel van de sleutel af. Je ziet deze fout alleen als de sleutel uit twee kolommen bestaat; met één nummer als sleutel kan hij niet voorkomen.

## Opdracht 7 (huiswerk)

**a.** (I) Het lijkt dubbel, maar het zijn twee verschillende feiten: de prijs van nu (`producten`) en de prijs die de klant op dat moment betaalde (`bestelregels`). Als de prijs van een product stijgt, mag de oude bestelling niet veranderen. Verwijder je `prijs` uit `bestelregels`, dan klopt de omzet van vorig jaar niet meer. Een kopie die een ander feit bewaart, is geen redundantie.

**b.** (I) Je moet `aantal_geleend` bij elke nieuwe uitlening bijwerken. Vergeet je één keer, dan zegt de database twee dingen: het getal bij het lid en het aantal rijen in `uitleningen`. Dat is weer dubbel bewaren (een afgeleid gegeven). Met SQL tel je het: `SELECT lid_id, COUNT(*) FROM uitleningen GROUP BY lid_id`. (Grote systemen bewaren soms toch zo'n getal, om het snel te hebben. Dan kiest iemand bewust voor dubbele gegevens en zorgt voor het bijwerken.)

## Exit-ticket

1. (R) Doel 1. Twee van: wijzigen (je vergeet een plek en de gegevens spreken elkaar tegen), toevoegen (je moet iets verzinnen om een rij te kunnen maken) of verwijderen (je raakt een gegeven kwijt dat je wilde houden). Goed is ook alle drie. Veelgemaakte fouten: alleen het woord "dubbel" zonder fout, of "het kost ruimte" (dat is geen fout van wijzigen, toevoegen of verwijderen).
2. (T2) Doel 2 en 3. `kamer`. De kamer hoort bij de tandarts, niet bij de afspraak: `tandartsen(tandarts, kamer)` en `afspraken(afspraak, patiënt, tandarts)` met `tandarts` als verwijzing. (Een leerling die zegt dat ook `patiënt` een eigen tabel verdient, heeft het goed gezien als er gegevens over de patiënt bij komen.) Veelgemaakte fouten: `patiënt` weghalen (de afspraak weet dan niet meer van wie hij is), `kamer` bij `afspraken` laten staan, of `tandarts` weghalen uit `afspraken` (de verwijzing is dan weg).
3. Vrij antwoord. Sorteer op vraag 2: wie `kamer` bij `afspraken` laat of `patiënt` weghaalt, begint volgende les met een extra splitsopgave.

## Controlevragen op de slides

| Moment | Slide | Goed | Uitleg |
| --- | --- | --- | --- |
| Ophaalvraag | 2 | C (1) | Alleen de rij van Sam in `leerlingen`: de cijfers wijzen met een nummer naar die rij |
| 1 | 9 | B | Wolk en Bos staan alleen in rij 3; Zee en Aarts staan nog in rij 1, 2 en 4 |
| 2 | 11 | D | Noor krijgt twee rijen: één voor tennis, één voor judo |
| 3 | 13 | A (land) | Het land van de bestemming, niet van de reis |
| 4 | 16 | C | Het adres bij de bezoeker, de datum bij het concert, het kaartje wijst naar beide |
