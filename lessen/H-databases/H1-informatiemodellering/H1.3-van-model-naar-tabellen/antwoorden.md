# Antwoorden H1.3: Van model naar tabellen

Tabelnamen staan in het meervoud, zoals in C5 en H1.4 tot en met H1.6 (leden, boeken); een kader (entiteit) staat in het enkelvoud.

Regel in drie delen: een kader wordt een tabel, bij één-op-veel komt de verwijzing in de tabel aan de N-kant, en een veel-op-veel verband wordt een tussentabel met twee verwijzingen (en de gegevens van de combinatie).

## Opdracht 1

**a.** (T1) Een kolom `team_id` in de tabel leden: Yara 1, Fenna 1, Sam 2, Daan 3. Of omgekeerd: bij teams een kolom met de leden. Dat past niet: Dames 1 heeft meerdere leden, dus meerdere waarden in één cel. Leerlingen die dit vinden, vinden de regel van de N-kant al.

**b.** (T2) Meestal de eerste poging: een kolom `toernooi_id` in leden. Yara krijgt "1, 2, 3" in één cel (past niet) of drie kolommen `toernooi_1`, `toernooi_2`, `toernooi_3` (bijna alles leeg, en een vierde toernooi betekent een nieuwe kolom). De goede oplossing: een derde tabel met een rij per inschrijving, met `lid_id` en `toernooi_id`.

**c.** (T2) Bij de inschrijving: een kolom `betaald`. Bij Yara kan het niet, want zij heeft voor twee toernooien betaald en voor één niet. Bij het toernooi kan het ook niet: het hangt van het lid af.

| inschrijving_id | lid_id | toernooi_id | betaald |
| --- | --- | --- | --- |
| 1 | 1 | 1 | ja |
| 2 | 1 | 2 | ja |
| 3 | 1 | 3 | nee |

## Opdracht 2

**a.** (T1) De N staat bij Boek, dus de verwijzing staat in boeken.

| tabel | kolommen |
| --- | --- |
| afdelingen | **afdeling_id**, naam |
| boeken | **boek_id**, titel, afdeling_id (verwijzing) |

**b.** (T1) Een tussentabel, bijvoorbeeld uitleningen.

| tabel | kolommen |
| --- | --- |
| uitleningen | **uitleen_id**, boek_id (verwijzing), lid_id (verwijzing), geleend_op |

Veelgemaakte fouten: de verwijzing `boek_id` in afdelingen zetten (aan de 1-kant), of de uitlening weglaten en `lid_id` in boeken zetten. Het gegeven "geleend op" hoort in de uitlening, niet in boeken of leden.

## Opdracht 3

**a.** (T2)

| tabel | kolommen |
| --- | --- |
| leden | **lid_id**, naam |
| instructeurs | **instructeur_id**, naam |
| lessen | **les_id**, dag, tijd, instructeur_id (verwijzing) |
| aanmeldingen | **aanmelding_id**, lid_id (verwijzing), les_id (verwijzing), aangemeld_op |

De verwijzing `instructeur_id` staat in lessen (de N-kant van Instructeur 1, Les N). Leden en lessen krijgen een tussentabel. De namen van de tabel en kolommen mogen afwijken, zolang de plek van de verwijzingen klopt.

**b.** (T2) Voorbeeld (de nummers van de aanmeldingen zijn vrij, de datum is een september-datum):

| aanmelding_id | lid_id | les_id | aangemeld_op |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 2 september |
| 2 | 1 | 2 | 2 september |
| 3 | 2 | 1 | 4 september |

Noor (lid 1) staat twee keer, de maandagles (les 1) staat twee keer.

## Opdracht 4

**a.** (T1) Eén-op-veel. Een schrijver heeft veel boeken. Een boek heeft één schrijver. De N staat bij Boek (de tabel met de verwijzing).

**b.** (T2) Veel-op-veel. Leerling N, Vak N. Een leerling volgt veel vakken. Een vak heeft veel leerlingen. De tabel `volgt` is de tussentabel.

**c.** (I) Het diagram zegt dat een team veel leden heeft. In de tabel teams zou je in één cel van `lid_id` meerdere waarden moeten zetten (bijvoorbeeld "1 en 2 en 3"). Een cel hoort één waarde te hebben. De verwijzing hoort in lid (`team_id`), aan de N-kant.

## Opdracht 5

**a.** (I) Ja, dat is erg: de club denkt dan dat Yara twee keer meedoet en telt de inschrijvingen dubbel. Je kunt `lid_id` en `toernooi_id` samen als sleutel nemen: die combinatie mag maar één keer voorkomen. Dat kan zonder `inschrijving_id`. Beide werkwijzen zijn goed; de samengestelde sleutel voorkomt dubbele inschrijvingen vanzelf. (Het afdwingen met regels komt later aan bod in het thema; hier hoeft de leerling alleen de gedachte te hebben.) Een leerling die zegt "dan moet je het controleren" heeft ook een goed idee.

**b.** (I) Ja. Een leerling volgt veel vakken en een vak heeft veel leerlingen. Ook zonder verdere gegevens is de tussentabel nodig; hij heeft dan alleen de twee verwijzingen (en een sleutel, of de twee samen als sleutel).

**c.** (T2) (Huiswerk.)

| tabel | kolommen |
| --- | --- |
| trainer | **trainer_id**, naam, diploma |
| team | **team_id**, naam, trainingsdag, zaal, trainer_id (verwijzing) |
| lid | **lid_id**, naam, geboortejaar, woonplaats, team_id (verwijzing) |
| toernooi | **toernooi_id**, naam, datum, plaats |
| inschrijving | **inschrijving_id**, lid_id (verwijzing), toernooi_id (verwijzing), betaald |

## Opdracht 6

(I) Eigen antwoord. Controleer vier dingen: elke entiteit is een tabel met een primaire sleutel, elke één-op-veel lijn heeft de verwijzing in de tabel aan de N-kant, elke veel-op-veel lijn heeft een tussentabel met twee verwijzingen, en de voorbeeldrijen kloppen met de verwijzingen.

## Controlemomenten in de les

| Moment | Slide | Goed |
| --- | --- | --- |
| Ophaalvraag | 2 | B (twee leden kunnen dezelfde naam hebben) |
| 1 | 8 | C (toernooi_id, naam, datum, plaats) |
| 2 | 10 | B (in Team, dus de tabel teams: een kolom trainer_id) |
| 3 | 13 | D (een derde tabel met leerling_id en vak_id) |
| 4 | 15 | A (leden, boeken met afdeling_id, afdelingen, uitleningen met lid_id en boek_id) |

## Exit-ticket

1. (T1) klanten(**klant_id**, naam) en bestellingen(**bestelling_id**, datum, klant_id). De verwijzing staat in bestellingen, de tabel aan de N-kant. Andere kolomnamen zijn goed. Veelgemaakte antwoorden: de verwijzing `bestelling_id` in klanten (aan de kant van de 1), en een tabel zonder sleutel.
2. (T2) leerlingen(**leerling_id**, naam), vakken(**vak_id**, naam) en een tussentabel (bijvoorbeeld volgt) met leerling_id en vak_id. Veelgemaakte antwoorden: een kolom `vak_id` in leerlingen, of kolommen `vak_1` en `vak_2`.
3. Open vraag, geen label. Noteer na de les per antwoord het percentage (zie het lesplan); is minder dan 80% goed bij vraag 1, dan doe je aan het begin van H1.4 (ophaalvraag, 3 minuten) één extra voorbeeld van de N-kant op het bord.
