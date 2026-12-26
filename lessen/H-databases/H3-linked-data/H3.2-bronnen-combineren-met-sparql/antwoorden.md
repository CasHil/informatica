# Antwoorden H3.2: SPARQL: gegevens uit meer bronnen combineren

Volgorde van de rijen in een uitkomst mag verschillen; kijk naar de inhoud. Alle uitkomsten zijn gedraaid met `sparql.py` (Python 3.11 tot en met 3.13) op `school.ttl`, `club.ttl` en `gemeente.ttl`.

## Opdracht 0

**a.** leerling7 en leerling9 (ze spelen bij rijnoord, dat in Utrecht ligt). Domtoren ligt ook in Utrecht, maar heeft geen spelers. leerling31 speelt bij zwaluwen in Houten, leerling5 bij ijsselstreek in Zwolle.

**b.** Daan en Yara.

**c.** Drie keer: clubs in Utrecht, spelers van die clubs, namen van die spelers. Elke keer gebruik je het antwoord van de vorige stap. Dat gat dat steeds gevuld wordt, is de variabele.

## Opdracht 1

**a.** `?club ex:ligtIn ex:houten .` (uitkomst: zwaluwen)

**b.** `?club ex:ligtIn ex:houten .` en `?leerling ex:speeltBij ?club .` (uitkomst: leerling31). Het patroon van a blijft staan; er komt er één bij.

**c.** `?club ex:ligtIn ex:zwolle .`, `?leerling ex:speeltBij ?club .` en `?leerling ex:naam ?naam .` (uitkomst: "Mees")

**d.** Bij b staat `?club` in twee patronen, bij c staan `?club` en `?leerling` in twee patronen. Een veelgemaakte fout: twee verschillende variabelen gebruiken (`?club` en `?c`), waardoor de patronen niet koppelen. Dan geeft de query alle combinaties.

## Opdracht 2 (havo)

**a.** leerling9 (één rij).

**b.** rijnoord (één rij). leerling12 woont in Utrecht maar speelt nergens, dus die rij valt weg; leerling7 woont in Utrecht en speelt bij rijnoord.

**c.** "Daan" en "Yara" (twee rijen).

## Opdracht 3

**a.** `SELECT ?naam WHERE { ?l ex:zitInKlas ex:klas4b . ?l ex:naam ?naam . }` Uitkomst: "Sam", "Daan", "Yara".

**b.** `SELECT ?naam WHERE { ?l ex:woontIn ex:utrecht . ?l ex:speeltBij ?club . ?l ex:naam ?naam . }` Uitkomst: "Daan". Sam woont in Utrecht maar speelt nergens.

**c.** `SELECT ?clubnaam WHERE { ?l ex:zitInKlas ex:klas4b . ?l ex:speeltBij ?club . ?club ex:naam ?clubnaam . }` Uitkomst: "Hockeyclub Rijnoord", twee keer (voor leerling7 en leerling9). Ja, de naam komt twee keer: er zijn twee manieren om de variabelen in te vullen.

## Opdracht 4 (vwo)

**a.** 
```sparql
SELECT ?naam WHERE {
  ?l ex:woontIn ?plaats .
  ?l ex:speeltBij ?club .
  ?club ex:ligtIn ?plaats .
  ?l ex:naam ?naam .
}
```
Uitkomst: "Noor" (Houten, Zwaluwen), "Daan" (Utrecht, Rijnoord), "Mees" (Zwolle, IJsselstreek). Yara woont in Zeist en speelt in Utrecht, dus niet. De variabele `?plaats` staat in twee patronen, en dwingt af dat de woonplaats gelijk is aan de plaats van de club.

**b.** 
```sparql
SELECT ?clubnaam ?leden WHERE {
  ?club ex:naam ?clubnaam .
  ?club ex:aantalLeden ?leden .
  FILTER (?leden > 100)
} ORDER BY DESC(?leden)
```
Uitkomst: Hockeyclub Rijnoord 240, Atletiekclub IJsselstreek 150. (Let op: `ex:naam` komt ook bij leerlingen en plaatsen voor; `?club ex:aantalLeden ?leden` beperkt tot clubs.)

**c.** `DISTINCT`: `SELECT DISTINCT ?clubnaam WHERE { ... }` geeft "Hockeyclub Rijnoord" één keer.

## Opdracht 5 (vwo)

**a.** rijnoord en domtoren. Dat klopt met de tabel Clubs: die twee liggen in utrecht.

**b.** 
```sql
SELECT n.voorwerp FROM triples AS c
JOIN triples AS l ON l.voorwerp = c.onderwerp AND l.predicaat = 'speeltBij'
JOIN triples AS n ON n.onderwerp = l.onderwerp AND n.predicaat = 'naam'
WHERE c.predicaat = 'ligtIn' AND c.voorwerp = 'utrecht';
```
Uitkomst: Daan en Yara.

**c.** De regel na `ON`: `l.voorwerp = c.onderwerp` is de gedeelde variabele `?club`, en `n.onderwerp = l.onderwerp` is `?l`. Elk SPARQL-patroon is één kopie van de tabel `triples`. Het verschil: SPARQL schrijft het koppelen niet uit, de gedeelde variabele doet het.

## Opdracht 6

**a.** `vraag.rq` levert `leerling7 rijnoord` en `leerling9 rijnoord` op, met onderaan `(2 rijen uit 43 triples)`.

**b.** Zie de antwoorden bij 1b (leerling31), 1c ("Mees") en 3b ("Daan").

**c.** Er komt een rij bij: `leerling12 domtoren`, nu 3 rijen uit 44 triples.

**d.** Nee. Het nieuwe feit gebruikt dezelfde adressen, dus het past vanzelf op de patronen.

**e.** `Fout in de vraag: onbekende prefix ex: (staat er een PREFIX-regel?)`. Dat is de melding van `sparql.py`; echte SPARQL-machines melden het anders.

## Opdracht 7

**a.** ?kat is een huiskat: P31 betekent "is een" en Q146 is "huiskat". De tabel toont tien Q-nummers van katten. De uitkomst verandert met Wikidata; kijk het zelf na voordat je de opdracht uitdeelt.

**b.** Voordeel: een nummer is in alle talen hetzelfde en verandert niet als een naam verandert. Nadeel: een mens kan het nummer niet lezen en moet de naam erbij opzoeken.

**c.** (I) Nee. Een patroon vindt alleen feiten die er staan, en geen enkel feit zegt dat iemand nergens speelt. Met de hand vind je Sam (leerling12). Echte SPARQL heeft daarvoor een extra woord, `FILTER NOT EXISTS`. `sparql.py` kent dat niet.

## Controlemomenten en exit-ticket

- Voorkennis (slide 2): C, leerling9 speelt bij rijnoord.
- Controle 1 (slide 9): B, 2 rijen.
- Controle 2 (slide 11): A, 1 rij.
- Controle 3 (slide 12): D, ?club.
- Controle 4 (slide 14): C, passende feiten tellen vanzelf mee.
- Controle 5 (slide 15): patronen 1 `?club ex:ligtIn ex:houten .`; 2 dezelfde plus `?leerling ex:speeltBij ?club .`; 3 `?club ex:ligtIn ex:zwolle .`, `?leerling ex:speeltBij ?club .`, `?leerling ex:naam ?naam .`

## Exit-ticket

1. Doel 2. `?leerling ex:woontIn ex:zeist .` (uitkomst leerling9). Veelgemaakte fouten: de punt vergeten, de variabele zonder vraagteken schrijven (`leerling`), of `ex:zeist` als variabele schrijven.
2. Doel 1. ijsselstreek (één rij). Veelgemaakte fouten: leerling5 als antwoord (de `SELECT` vraagt om `?c`, de club) en twee rijen noemen.
3. Doel 3. ?l. Het eerste patroon komt uit de clubgegevens, het tweede uit de schoolgegevens. Het werkt omdat beide bronnen hetzelfde adres gebruiken: `ex:leerling5`. Veelgemaakte fouten: `?c` noemen (staat maar in één patroon) en "omdat de computer de naam herkent" (het adres telt, niet de naam).
4. Eigen antwoord.
