# Antwoorden H3.2: Bronnen combineren met SPARQL

Volgorde van de rijen in een uitkomst mag verschillen; kijk naar de inhoud. Alle uitkomsten zijn gedraaid met `sparql.py` (Python 3.11 tot en met 3.13) op `school.ttl`, `club.ttl` en `gemeente.ttl`.

## Opdracht 0

**a.** (T2) leerling7 en leerling9 (ze spelen bij rijnoord, dat in Utrecht ligt). Domtoren ligt ook in Utrecht, maar heeft geen spelers. leerling31 speelt bij zwaluwen in Houten, leerling5 bij ijsselstreek in Zwolle.
**b.** (T1) Daan en Yara.
**c.** (I) Drie keer zoeken: clubs in Utrecht, spelers van die clubs, namen van die spelers. Elke keer gebruik je het antwoord van de vorige stap. Dat is het gat dat gevuld wordt, de variabele.

## Opdracht 1

**a.** (T1) `?club ex:ligtIn ex:houten .` (uitkomst: zwaluwen)
**b.** (T1) `?club ex:ligtIn ex:houten .` en `?leerling ex:speeltBij ?club .` (uitkomst: leerling31)
**c.** (T2) `?club ex:ligtIn ex:zwolle .`, `?leerling ex:speeltBij ?club .` en `?leerling ex:naam ?naam .` (uitkomst: "Mees")

(T1) Bij b staat `?club` in twee patronen, bij c staan `?club` en `?leerling` in twee patronen. Een veelgemaakte fout: twee verschillende variabelen gebruiken (`?club` en `?c`), waardoor de patronen niet koppelen. Dan geeft de query alle combinaties.

## Opdracht 2

**a.** (T1) leerling9 (één rij).
**b.** (T1) rijnoord (één rij). leerling12 woont in Utrecht maar speelt nergens, dus die rij valt weg; leerling7 woont in Utrecht en speelt bij rijnoord.
**c.** (T2) "Daan" en "Yara" (twee rijen).

## Opdracht 3

**a.** (T1) `SELECT ?naam WHERE { ?l ex:zitInKlas ex:klas4b . ?l ex:naam ?naam . }` Uitkomst: "Sam", "Daan", "Yara".
**b.** (T2) `SELECT ?naam WHERE { ?l ex:woontIn ex:utrecht . ?l ex:speeltBij ?club . ?l ex:naam ?naam . }` Uitkomst: "Daan". Sam woont in Utrecht maar speelt nergens.
**c.** (T2) `SELECT ?clubnaam WHERE { ?l ex:zitInKlas ex:klas4b . ?l ex:speeltBij ?club . ?club ex:naam ?clubnaam . }` Uitkomst: "Hockeyclub Rijnoord", twee keer (voor leerling7 en leerling9). Ja, de naam mag twee keer staan: er zijn twee manieren om de variabelen in te vullen.

## Opdracht 4

**a.** (I)
```sparql
SELECT ?naam WHERE {
  ?l ex:woontIn ?plaats .
  ?l ex:speeltBij ?club .
  ?club ex:ligtIn ?plaats .
  ?l ex:naam ?naam .
}
```
Uitkomst: "Noor" (Houten, Zwaluwen), "Daan" (Utrecht, Rijnoord), "Mees" (Zwolle, IJsselstreek). Yara woont in Zeist en speelt in Utrecht, dus niet. De variabele `?plaats` staat in twee patronen, en dwingt af dat de woonplaats gelijk is aan de plaats van de club.

**b.** (T2)
```sparql
SELECT ?clubnaam ?leden WHERE {
  ?club ex:naam ?clubnaam .
  ?club ex:aantalLeden ?leden .
  FILTER (?leden > 100)
} ORDER BY DESC(?leden)
```
Uitkomst: Hockeyclub Rijnoord 240, Atletiekclub IJsselstreek 150. (Let op: `ex:naam` komt ook bij leerlingen en plaatsen voor; `?club ex:aantalLeden ?leden` beperkt tot clubs.)

**c.** (R) `DISTINCT`: `SELECT DISTINCT ?clubnaam WHERE { ... }` geeft "Hockeyclub Rijnoord" één keer.

## Opdracht 5

**a.** (T1) Uitkomst: rijnoord en domtoren. Dat is dezelfde uitkomst als 0a (clubs in Utrecht).
**b.** (T2)
```sql
SELECT n.voorwerp FROM triples AS c
JOIN triples AS l ON l.voorwerp = c.onderwerp AND l.predicaat = 'speeltBij'
JOIN triples AS n ON n.onderwerp = l.onderwerp AND n.predicaat = 'naam'
WHERE c.predicaat = 'ligtIn' AND c.voorwerp = 'utrecht';
```
Uitkomst: Daan en Yara.
**c.** (I) De regel na `ON`: `l.voorwerp = c.onderwerp` is de gedeelde variabele `?club`, en `n.onderwerp = l.onderwerp` is `?l`. Elk SPARQL-patroon is één kopie van de tabel `triples`. Het verschil: SPARQL schrijft het koppelen niet uit, de gedeelde variabele doet het.

## Opdracht 6

**a.** (T1) `vraag.rq` levert `leerling7 rijnoord` en `leerling9 rijnoord` op, met onderaan `(2 rijen uit 43 triples)`.
**b.** (T1) Zie de antwoorden bij 1b (leerling31), 1c ("Mees") en 3b ("Daan").
**c.** (I) Er komt een rij bij: `leerling12 domtoren` (nu 3 rijen uit 44 triples). Aan de query is niets veranderd: het nieuwe feit gebruikt dezelfde adressen en past dus op de patronen.
**d.** (T1) `Fout in de vraag: onbekende prefix ex: (staat er een PREFIX-regel?)`. Dit is de melding van `sparql.py`; echte SPARQL-machines melden dit anders.

## Opdracht 7

**a.** (T2) Een lijst nummers van items (Q-nummers) die een kat zijn (P31 betekent "is een", Q146 is "huiskat"). Het patroon zegt: ?kat is een huiskat. De uitkomst verandert met Wikidata; kijk het zelf na voor je de opdracht uitdeelt.
**b.** (I) Handig: een nummer is voor alle talen hetzelfde en verandert niet als een naam verandert. Lastig: een mens kan het nummer niet lezen en moet de naam erbij opzoeken.

## Controlemomenten en exit-ticket

- Voorkennis (slide 2): (T1) C, leerling9 speelt bij rijnoord.
- Controle 1 (slide 9): (T1) B, 2 rijen.
- Controle 2 (slide 11): (T1) A, 1 rij.
- Controle 3 (slide 12): (T1) D, ?club.
- Controle 4 (slide 14): (I) C, passende feiten tellen vanzelf mee.
- Controle 5 (slide 15): (T1) patronen 1 `?club ex:ligtIn ex:houten .`; 2 dezelfde plus `?leerling ex:speeltBij ?club .`; 3 `?club ex:ligtIn ex:zwolle .`, `?leerling ex:speeltBij ?club .`, `?leerling ex:naam ?naam .`

## Exit-ticket

1. (T1) Doel 2. `?leerling ex:woontIn ex:zeist .` (uitkomst leerling9). Veelgemaakte fouten: de punt vergeten, de variabele zonder vraagteken schrijven (`leerling`), of `ex:zeist` als variabele schrijven.
2. (T1) Doel 1. ijsselstreek (één rij). Veelgemaakte fouten: leerling5 als antwoord (de `SELECT` vraagt om `?c`, de club) en twee rijen noemen.
3. (I) Doel 3. ?c, want dezelfde variabele op twee plekken betekent dezelfde waarde; en het werkt omdat beide bronnen hetzelfde adres (`ex:ijsselstreek`) gebruiken. Veelgemaakte fouten: `?l` noemen (staat maar op één plek) en "omdat de computer de naam herkent" (het adres telt, niet de naam).
4. Eigen antwoord, geen label.
