# Toetsvragen H: Databases

## H1.1-1 (T1, havo en vwo)

"Een museum heeft veel zalen. In elke zaal hangen schilderijen. Van een schilderij willen we de titel en het jaar weten, en van een zaal de verdieping." Welke twee entiteiten zitten er in dit verhaal, naast het museum? Noem bij elke entiteit de attributen.

### Antwoord

- (1) Schilderij: titel en jaar.
- (1) Zaal: verdieping.

## H1.1-2 (T1, havo en vwo)

"Een kok maakt veel gerechten, en aan één gerecht werken soms twee koks. Elk gerecht staat op één menukaart. Op een menukaart staan veel gerechten." Bepaal voor allebei de verbanden of het één-op-veel of veel-op-veel is. Leg uit hoe je dat ziet.

### Antwoord

- (1) Kok en gerecht: veel-op-veel. Eén kok heeft veel gerechten en één gerecht kan meer koks hebben.
- (1) Menukaart en gerecht: één-op-veel.
- (1) Je vraagt aan beide kanten "hoeveel?". Bij menukaart en gerecht is het antwoord aan één kant één.

## H1.1-3 (R, havo en vwo)

Wat is een entiteit?

- A. Een soort ding waar je gegevens van bewaart.
- B. Eén gegeven over een ding.
- C. Een verband tussen twee dingen.

### Antwoord

- (1) A

## H1.1-4 (I, havo en vwo)

"In een restaurant geeft elke gast een cijfer aan elk gerecht dat hij eet." Een leerling maakt "cijfer" een attribuut van Gast. Beoordeel dat. Waar hoort het gegeven wel bij?

### Antwoord

- (1) Niet goed: een gast eet meer gerechten en kan elk gerecht een ander cijfer geven.
- (1) Het hoort bij de combinatie van een gast en een gerecht: de beoordeling.

## H1.2-1 (T1, havo en vwo)

Een camping kiest de achternaam als sleutel voor gasten. Leg met een voorbeeld uit waarom dat misgaat. Bedenk een betere sleutel.

### Antwoord

- (1) Twee gasten kunnen allebei De Vries heten. Je weet dan niet welke gast je bedoelt. Ook goed: een naam kan veranderen.
- (1) Een nummer dat elke gast krijgt, bijvoorbeeld een gastnummer.

## H1.2-2 (T2, havo en vwo)

In een ER-diagram staat een lijn "schrijft" tussen Auteur en Boek. Bij Auteur staat een 1 en bij Boek een N. Schrijf de twee zinnen op die bij deze lijn horen. Een boek kan ook door twee auteurs samen geschreven zijn. Wat moet er dan veranderen?

### Antwoord

- (1) Eén auteur schrijft veel boeken.
- (1) Eén boek is geschreven door één auteur.
- (1) Bij Auteur moet ook een N staan: het verband wordt veel-op-veel.

## H1.2-3 (I, havo en vwo)

Een leerling tekent een ER-diagram van een fietsverhuur met de entiteiten Klant en Fiets, en zet "datum verhuurd" bij Fiets. Leg uit waarom dat niet goed gaat en waar de datum wel bij hoort.

### Antwoord

- (1) Een fiets wordt vaak verhuurd, dus één datum bij de fiets is niet genoeg.
- (1) De datum hoort bij de combinatie van een klant en een fiets: de verhuur.

## H1.3-1 (T1, havo en vwo)

In een model heeft een BUS (busnummer, aantal stoelen) veel ritten. Elke RIT (ritnummer, tijd) wordt gereden met één bus. Schrijf de twee tabellen op met hun kolommen. Geef de primaire sleutels en de verwijzing aan.

### Antwoord

- (1) `bussen(busnummer, stoelen)` met `busnummer` als primaire sleutel, en `ritten(ritnummer, tijd, ...)` met `ritnummer` als primaire sleutel.
- (1) De verwijzing `busnummer` staat in `ritten`, aan de kant van de N.

## H1.3-2 (T1, havo en vwo)

Muzikanten kunnen in veel orkesten spelen, en in een orkest spelen veel muzikanten. Een muzikant bespeelt in elk orkest één instrument. Dat instrument wil je bewaren. Welke tabellen heb je nodig, met welke kolommen?

### Antwoord

- (1) `muzikanten` en `orkesten`, elk met een eigen primaire sleutel.
- (1) Een tussentabel, bijvoorbeeld `plekken`, met verwijzingen naar allebei.
- (1) De kolom `instrument` staat in de tussentabel, want die hoort bij de combinatie.

**Veelgemaakte fout.** `instrument` bij de muzikant zetten. Een muzikant kan in elk orkest een ander instrument bespelen.

## H1.3-3 (R, havo en vwo)

Wanneer heb je een tussentabel nodig?

- A. Bij een één-op-veel-verband.
- B. Bij een veel-op-veel-verband.
- C. Bij elke entiteit met meer dan twee attributen.

### Antwoord

- (1) B

## H1.3-4 (T2, havo en vwo)

In een bedrijf heeft elke medewerker hoogstens één chef. Een chef is zelf ook een medewerker, en kan veel medewerkers onder zich hebben. Van elke medewerker bewaart het bedrijf een nummer en een naam. De directeur heeft geen chef. Schrijf één tabel op waarin je ook ziet wie de chef is van wie. Waarnaar verwijst de verwijzing? Waarom is een tweede tabel `chefs` met nummers en namen geen goed idee? Wat staat er bij de directeur?

### Antwoord

- (1) `medewerkers(nummer, naam, chefnummer)`, met `nummer` als primaire sleutel.
- (1) `chefnummer` verwijst naar `nummer` in dezelfde tabel.
- (1) Een chef is ook een medewerker, dus de naam zou dan op twee plekken staan.
- (1) Bij de directeur is `chefnummer` leeg.

## H1.4-1 (T1, havo en vwo)

**verkoop**

| product | leverancier | plaats leverancier | aantal |
| --- | --- | --- | --- |
| appels | Boom | Tiel | 40 |
| peren | Boom | Tiel | 25 |
| kaas | Jansen | Gouda | 10 |

Welk feit staat op meer dan één plek? Wat gaat er mis als leverancier Boom verhuist en je één rij vergeet? Wat raak je kwijt als je de rij met kaas verwijdert?

### Antwoord

- (1) Dat Boom in Tiel zit. Na een vergeten rij staan er twee plaatsen, en weet je niet welke klopt.
- (1) Je weet ook niet meer dat Jansen bestaat en in Gouda zit.

## H1.4-2 (T1, havo en vwo)

**uitjes**

| klas | mentor | uitje | prijs uitje |
| --- | --- | --- | --- |
| 4A | Bakker | kanoën | 15 |
| 4B | Smit | kanoën | 15 |
| 4A | Bakker | museum | 8 |

Normaliseer deze lijst. Schrijf de tabellen met hun kolommen.

### Antwoord

- (1) `klassen(klas, mentor)`: de mentor hoort bij de klas.
- (1) `uitjes(uitje, prijs)`: de prijs hoort bij het uitje. Een eigen nummer als sleutel is ook goed.
- (1) Een tussentabel met `klas` en `uitje`: welke klas gaat naar welk uitje.

## H1.4-3 (I, havo en vwo)

Een klasgenoot zegt: "Normaliseren is zonde van de tijd. Alles in één lijst is overzichtelijker." Geef een argument waarom die klasgenoot voor een deel gelijk heeft, en leg uit waarom je bij een groeiende lijst toch normaliseert.

### Antwoord

- (1) Een korte lijst die niet verandert, lees je inderdaad makkelijk in één keer.
- (1) Bij een groeiende lijst staan dezelfde feiten steeds vaker dubbel.
- (1) Dan kun je bij een wijziging een plek vergeten, en spreken de gegevens elkaar tegen.

## H1.5-1 (T1, havo en vwo)

Schrijf een opdracht die de tabel `films` maakt, met een filmnummer als primaire sleutel, een titel en een cijfer met een decimaal.

### Antwoord

- (1) `CREATE TABLE films (film_id INTEGER PRIMARY KEY, titel TEXT, ...);`
- (1) `cijfer REAL`

## H1.5-2 (T1, havo en vwo)

De tabel `films` heeft de kolommen `film_id`, `titel` en `cijfer`. Iemand typt:

```sql
INSERT INTO films VALUES (4, Storm, 7.5);
```

SQLite geeft een foutmelding. Wat gaat er mis? Schrijf de goede regel. Hoe controleer je daarna dat de rij er echt in staat?

### Antwoord

- (1) `Storm` staat niet tussen aanhalingstekens. SQLite denkt dan aan de naam van een kolom.
- (1) `INSERT INTO films VALUES (4, 'Storm', 7.5);`
- (1) Met `SELECT * FROM films;`, of met `WHERE film_id = 4`.

## H1.6-1 (T1, havo en vwo)

De controle van verwijzingen staat aan.

```sql
CREATE TABLE zalen (zaal TEXT PRIMARY KEY);
CREATE TABLE films (
  nummer INTEGER PRIMARY KEY,
  titel TEXT NOT NULL,
  zaal TEXT REFERENCES zalen(zaal)
);
INSERT INTO zalen VALUES ('Blauw');
INSERT INTO films VALUES (1, 'Storm', 'Blauw');
```

Welke van deze opdrachten worden geweigerd? Welke regel houdt elke opdracht tegen?

1. `INSERT INTO films VALUES (2, 'Storm', 'Blauw');`
2. `INSERT INTO films VALUES (3, 'Eb', 'Rood');`
3. `INSERT INTO films VALUES (1, 'Vloed', 'Blauw');`

### Antwoord

- (1) 1 is goed: twee films mogen dezelfde titel hebben.
- (1) 2 wordt geweigerd door de verwijzing: zaal Rood bestaat niet.
- (1) 3 wordt geweigerd door de primaire sleutel: nummer 1 is al gebruikt.

## H1.6-2 (I, havo en vwo)

Een ontwikkelaar zegt: "Onze app controleert al of een naam is ingevuld. `NOT NULL` in de database is dus overbodig." Beoordeel dat.

### Antwoord

- (1) Er kunnen ook gegevens binnenkomen buiten de app om, bijvoorbeeld via een ander programma of een importbestand.
- (1) Een regel in de database geldt altijd, hoe de rij er ook in komt.

## H1.6-3 (R, havo en vwo)

Wat betekent `NULL` in een cel van een tabel?

- A. Er staat het getal 0.
- B. Er staat een lege tekst.
- C. Er staat niets.

### Antwoord

- (1) C

## H2.1-1 (T1, havo en vwo)

```python
band = {
    "naam": "Noordwind",
    "leden": [
        {"naam": "Ali", "instrument": "bas"},
        {"naam": "Mies", "instrument": "drums"},
    ],
}
```

Wat levert `band["leden"][1]["instrument"]` op? En `len(band["leden"])`? Wat gebeurt er bij `band["genre"]`?

### Antwoord

- (1) `"drums"` en `2`.
- (1) Een foutmelding (`KeyError`), want het vakje `genre` ontbreekt.

## H2.1-2 (T2, havo en vwo)

Op een eiland zijn er veerboten van haven A naar B en C, van B naar C en van C naar A. Schrijf dit op als graaf, met een dictionary van lijsten. Welke vraag beantwoord je hier makkelijker mee dan met één lange tekst per haven?

### Antwoord

- (1) `{"A": ["B", "C"], "B": ["C"], "C": ["A"]}`: elke haven is een sleutel.
- (1) De richting klopt: bij B staat alleen C.
- (1) Een vraag over verbindingen, bijvoorbeeld: "Kun je van B naar A, en via welke havens?"

## H2.1-3 (R, havo en vwo)

Waaruit bestaat een document in een documentdatabase? Wat kan een waarde zijn, behalve een tekst of een getal?

### Antwoord

- (1) Uit vakjes: sleutels met een waarde.
- (1) Een waarde kan ook weer een lijst of een dictionary zijn.

## H2.2-1 (T1, havo en vwo)

Een webwinkel bewaart elke bestelling als één document, met daarin het adres van de klant. Een klant heeft 25 bestellingen en verhuist. Op hoeveel plekken pas je het adres aan? Op hoeveel plekken is dat bij tabellen met een aparte tabel `klanten`?

### Antwoord

- (1) In de documenten: 25 plekken.
- (1) In de tabellen: 1 plek.

## H2.2-2 (T2, havo en vwo)

Een energiebedrijf bewaart alle meterstanden van alle huizen. Elke meterstand heeft een getal, een datum en een huis. Het bedrijf rekent veel gemiddelden uit en een foute meterstand is ernstig. Kies tabellen, documenten of een graaf. Geef twee redenen en noem een nadeel.

### Antwoord

- (1) Tabellen, met een reden: elke meterstand heeft precies dezelfde vakjes.
- (1) Een tweede reden, bijvoorbeeld: tellen en gemiddelden uitrekenen gaat makkelijk, of de database bewaakt regels.
- (1) Een nadeel, bijvoorbeeld: om alles van één huis te zien, moet je tabellen koppelen met een `JOIN`.

## H2.2-3 (I, havo en vwo)

Een ontwikkelaar zegt: "In documenten staan nu eenmaal kopieën. Dat is niet erg, want lezen gaat dan sneller." Wanneer klopt dat, en wanneer niet? Geef bij allebei een voorbeeld.

### Antwoord

- (1) Het klopt als een gegeven bijna nooit verandert, bijvoorbeeld de titel van een film bij een recensie. Ook goed: de kopie moet juist de oude waarde bewaren, zoals de betaalde prijs bij een bestelling.
- (1) Het klopt niet als een gegeven vaak verandert, bijvoorbeeld een telefoonnummer. Dan vergeet je makkelijk een kopie en spreken gegevens elkaar tegen.

## H2.2-4 (R, havo en vwo)

Noem van documenten en van een graaf elk een sterk punt.

### Antwoord

- (1) Documenten: alles van één ding staat bij elkaar, en elk document mag eigen vakjes hebben.
- (1) Graaf: verbindingen volgen gaat makkelijk, ook in meer stappen.

## H2.3-1 (T2, havo en vwo)

Een theater heeft deze tabellen: `stukken(stuk_id, titel)`, `avonden(avond_id, datum, stuk_id)` en `kaarten(kaart_id, stoel, avond_id)`. De vraag is: "Welke stoelen zijn verkocht voor het stuk Momo?" Schrijf de zoekopdracht.

### Antwoord

- (1) `SELECT kaarten.stoel FROM stukken JOIN avonden ON avonden.stuk_id = stukken.stuk_id`
- (1) `JOIN kaarten ON kaarten.avond_id = avonden.avond_id`
- (1) `WHERE stukken.titel = 'Momo';`

## H2.3-2 (T1, havo en vwo)

Een model van een sportdag heeft de tabellen `leerlingen(leerling_id, naam)`, `teams(team_id, teamnaam)` en `wedstrijden(wedstrijd_id, veld, tijd)`. De database moet zeggen in welk team een leerling zit. Elke leerling zit in één team. Leg uit waarom deze vraag niet lukt en verbeter het model.

### Antwoord

- (1) Er loopt geen pad van `leerlingen` naar `teams`: geen van de twee verwijst naar de ander.
- (1) Zet de verwijzing `team_id` in `leerlingen`. Daar is de kant van de N, want een team heeft veel leerlingen.

## H2.3-3 (T1, havo en vwo)

Een nieuwe database heeft de tabel `reserveringen`, die verwijst naar de tabellen `gasten` en `kamers`. In welke volgorde zet je de eerste rijen erin? Leg uit waarom.

### Antwoord

- (1) Eerst `gasten` en `kamers`, daarna `reserveringen`.
- (1) Een reservering verwijst naar een gast en een kamer. Die moeten er al zijn, anders weigert de database de rij.

## H2.4-1 (I, havo en vwo)

Een leerling schrijft over een app voor een fietsenwinkel: "Ik kies tabellen, want tabellen zijn overzichtelijk." Welke delen van een afweging ontbreken? Schrijf een betere versie.

### Antwoord

- (1) Er ontbreekt een eis uit de situatie en een ander paradigma, of wat de keuze kost.
- (1) Een eis met een passende reden, bijvoorbeeld: "Een fiets mag niet twee keer verkocht worden. In tabellen bewaakt de database dat met een sleutel."
- (1) Een alternatief of een prijs, bijvoorbeeld: "Documenten zouden een bestelling in één keer laten zien, maar dan staan klantgegevens dubbel."

## H3.1-1 (T1, havo en vwo)

"De Martinitoren staat in Groningen. De toren is 97 meter hoog." Schrijf beide feiten als triple: onderwerp, predicaat, object. Welk object is een waarde en geen ding?

### Antwoord

- (1) Martinitoren, staat in, Groningen. Martinitoren, hoogte, 97.
- (1) 97 is een waarde.

## H3.1-2 (I, havo en vwo)

Twee sites hebben gegevens over "Parijs". De ene bedoelt de hoofdstad van Frankrijk, de andere een plaats in Texas. Leg uit wat er misgaat als je op naam koppelt en hoe een eigen adres dat oplost.

### Antwoord

- (1) De gegevens van twee plaatsen worden door elkaar gehaald, want de namen zijn gelijk.
- (1) Elke plaats krijgt een eigen adres. Bronnen die hetzelfde adres gebruiken, bedoelen zeker hetzelfde ding.

## H3.1-3 (R, havo en vwo)

Noem de drie delen van een triple in de goede volgorde.

### Antwoord

- (1) Onderwerp, predicaat, object.

## H3.2-1 (T1, havo en vwo)

Dit zijn alle triples:

```text
ex:anna  ex:speelt  ex:viool .
ex:bram  ex:speelt  ex:piano .
ex:cato  ex:speelt  ex:viool .
ex:anna  ex:woontIn ex:zwolle .
ex:cato  ex:woontIn ex:assen .
```

Hoeveel rijen geeft elke query?

1. `SELECT ?wie WHERE { ?wie ex:speelt ex:viool . }`
2. `SELECT ?wie WHERE { ?wie ex:speelt ex:viool . ?wie ex:woontIn ex:assen . }`

### Antwoord

- (1) 1: twee rijen, `ex:anna` en `ex:cato`.
- (1) 2: één rij, `ex:cato`.

## H3.2-2 (T2, havo en vwo)

In een bron staan triples zoals `ex:boek7 ex:schrijver ex:vos .` en in een andere bron triples zoals `ex:vos ex:geborenIn ex:urk .` Schrijf een query die alle boeken geeft van schrijvers die in Urk geboren zijn. Hoe weet de query welke gegevens bij elkaar horen?

### Antwoord

- (1) `SELECT ?boek WHERE { ?boek ex:schrijver ?wie .`
- (1) `?wie ex:geborenIn ex:urk . }`
- (1) `?wie` staat in beide patronen, en moet daar dezelfde waarde hebben. Zo worden de bronnen gekoppeld.

## H3.2-3 (I, havo en vwo)

Een SPARQL-query zoekt in drie bronnen tegelijk, maar noemt geen van de drie. Een klasgenoot zegt: "Dan weet de computer zelf waar het antwoord staat." Beoordeel dat. Wanneer mislukt het koppelen?

### Antwoord

- (1) De computer weet dat niet: alle triples zitten bij elkaar, en de query zoekt welke bij de patronen passen.
- (1) Het mislukt als bronnen voor hetzelfde ding een ander adres gebruiken. Dan past de variabele niet in beide patronen.
