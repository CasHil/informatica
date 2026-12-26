# Antwoorden C5.5: Practicum SQL: van vraag naar query

Alle uitkomsten zijn uitgevoerd op `filmhuis.sql` (SQLite 3, via Python `sqlite3`). Zonder `ORDER BY` ligt de volgorde van de rijen niet vast. Bij een vraag zijn meer goede queries mogelijk (bijvoorbeeld `JOIN ... USING` of een andere volgorde van de JOIN's); kijk naar het resultaat en de controle, niet naar de letters van de query.

## Opdracht 1: van vraag naar query

**1.1** (T1) Vier vragen: zien: titel en duur; staat in: `films`; rijen: duur boven 120 minuten; tellen of ordenen: geen.

```sql
SELECT titel, duur_min
FROM films
WHERE duur_min > 120;
```

4 rijen: Nachtbloei 141, Het Grote Raadsel 126, Vuurlijn 132, Zilveren Maan 155. Twee uur is 120 minuten; "langer dan" is dus `>` en geen `>=`. Er is geen film van precies 120 minuten, maar vraag het de klas.

**2.1** (T1) Het woord na "elke" is zaal, dus `GROUP BY zalen.naam`.

```sql
SELECT zalen.naam, COUNT(*) AS aantal
FROM voorstellingen
JOIN zalen ON voorstellingen.zaal_id = zalen.zaal_id
GROUP BY zalen.naam;
```

| naam | aantal |
| --- | --- |
| Zaal Blauw | 30 |
| Zaal Groen | 6 |
| Zaal Rood | 20 |

Controle: 30 + 6 + 20 = 56 voorstellingen, en `SELECT COUNT(*) FROM voorstellingen` geeft 56.

**2.2** (T1) Tabellen: `films` (de titel), `voorstellingen` (datum, tijd) en `zalen` (de naam). 9 rijen verwacht en gekregen (controle 3: antwoord B).

```sql
SELECT voorstellingen.datum, voorstellingen.tijd, zalen.naam
FROM voorstellingen
JOIN films ON voorstellingen.film_id = films.film_id
JOIN zalen ON voorstellingen.zaal_id = zalen.zaal_id
WHERE films.titel = 'Pixelpret'
ORDER BY voorstellingen.datum, voorstellingen.tijd;
```

| datum | tijd | naam |
| --- | --- | --- |
| 2026-11-19 | 21:45 | Zaal Rood |
| 2026-11-20 | 21:45 | Zaal Rood |
| 2026-11-21 | 19:30 | Zaal Rood |
| 2026-11-22 | 14:00 | Zaal Rood |
| 2026-11-25 | 19:30 | Zaal Rood |
| 2026-11-25 | 21:45 | Zaal Rood |
| 2026-11-27 | 14:00 | Zaal Rood |
| 2026-11-27 | 19:30 | Zaal Rood |
| 2026-11-28 | 21:45 | Zaal Rood |

Veelgemaakt: wie `kaartjes` meeneemt, krijgt 447 rijen (een per kaartje). Wie de WHERE vergeet, krijgt 56.

## Opdracht 2

**1.2** (T1)

```sql
SELECT titel, duur_min
FROM films
WHERE genre = 'animatie'
ORDER BY duur_min;
```

Robot Rik 83, Pixelpret 87, Kapitein Knoop 92 (3 rijen). Controle: `SELECT COUNT(*) FROM films WHERE genre = 'animatie'` geeft 3. Doel: terugvinden. Voorbeeld: de bedrijfsleider zoekt een korte film voor de kindermiddag.

**1.3** (T1)

```sql
SELECT COUNT(*) FROM klanten WHERE woonplaats = 'Zeist';
```

10. Controle: de lijst zelf bekijken (`SELECT * FROM klanten WHERE woonplaats = 'Zeist'`) en 10 rijen tellen, of per woonplaats tellen: 18 + 12 + 10 + 8 + 6 + 6 = 60. Doel: samenvatten.

**2.3** (T1)

```sql
SELECT COUNT(*) AS aantal
FROM kaartjes
JOIN voorstellingen ON kaartjes.voorstelling_id = voorstellingen.voorstelling_id
JOIN zalen ON voorstellingen.zaal_id = zalen.zaal_id
WHERE zalen.naam = 'Zaal Groen';
```

116. Mag ook zonder `zalen`, met `WHERE voorstellingen.zaal_id = 3`, maar dan moet de leerling weten dat Groen nummer 3 is. Controle: per zaal tellen geeft Blauw 785, Groen 116, Rood 913; samen 1814 = alle kaartjes. Doel: samenvatten, bijvoorbeeld om te zien of de kleine zaal goed gebruikt wordt (116 kaartjes bij 6 voorstellingen van 24 stoelen: 144 stoelen, dus 81% bezet).

**3.1** (T2)

```sql
SELECT films.genre, COUNT(*) AS aantal
FROM kaartjes
JOIN voorstellingen ON kaartjes.voorstelling_id = voorstellingen.voorstelling_id
JOIN films ON voorstellingen.film_id = films.film_id
GROUP BY films.genre
ORDER BY aantal DESC;
```

| genre | aantal |
| --- | --- |
| animatie | 730 |
| sciencefiction | 286 |
| komedie | 208 |
| thriller | 185 |
| actie | 180 |
| drama | 158 |
| documentaire | 67 |

Controle: de som is 1814. Animatie is 447 + 145 + 138 = 730 (Pixelpret, Kapitein Knoop, Robot Rik). Actie is alleen Vuurlijn (180): de film Zeeslag is actie maar heeft geen voorstellingen en dus geen kaartjes.

**3.2** (I) Twee queries.

```sql
SELECT woonplaats, COUNT(*) AS klanten
FROM klanten
GROUP BY woonplaats
ORDER BY klanten DESC;

SELECT klanten.woonplaats, COUNT(*) AS kaartjes
FROM kaartjes
JOIN klanten ON kaartjes.klant_id = klanten.klant_id
GROUP BY klanten.woonplaats
ORDER BY kaartjes DESC;
```

| woonplaats | klanten | kaartjes |
| --- | --- | --- |
| Utrecht | 18 | 424 |
| Houten | 12 | 255 |
| Zeist | 10 | 646 |
| Bunnik | 8 | 205 |
| De Bilt | 6 | 152 |
| Driebergen | 6 | 132 |

Nee, het klopt niet. De meeste klanten wonen in Utrecht (18), maar de meeste kaartjes gaan naar Zeist (646): ongeveer 65 kaartjes per klant, tegen ongeveer 24 in Utrecht. Wat je telt (klanten of kaartjes) bepaalt het antwoord. Controle: de klanten tellen op tot 60, de kaartjes tot 1814. Goed doel: bijvoorbeeld "de bedrijfsleider wil weten waar hij reclame moet maken"; dat is samenvatten. Let op: 3 klanten (Isa, Luuk, Zoë) hebben nooit een kaartje gekocht; ze tellen wel mee bij klanten, en niet bij de JOIN.

## Niveau 4 (vwo)

**4.1** (I)

```sql
SELECT films.titel
FROM films
LEFT JOIN voorstellingen ON voorstellingen.film_id = films.film_id
WHERE voorstellingen.voorstelling_id IS NULL;
```

Zeeslag. Een gewone `JOIN` houdt alleen rijen met een partner; Zeeslag heeft geen voorstelling, dus geen partner, dus valt de film weg. Controle: `SELECT COUNT(*) FROM films` is 13, de JOIN geeft er 12.

**4.2** (T2)

```sql
SELECT klanten.voornaam, klanten.klant_id
FROM klanten
LEFT JOIN kaartjes ON kaartjes.klant_id = klanten.klant_id
WHERE kaartjes.kaartje_id IS NULL;
```

Isa (58), Luuk (59) en Zoë (60). Elke voornaam komt drie keer voor in `klanten` (er zijn 20 voornamen voor 60 klanten), dus de `klant_id` hoort erbij om klanten uit elkaar te houden. Controle: `SELECT COUNT(DISTINCT klant_id) FROM kaartjes` is 57 en 57 + 3 = 60.

**4.3** (T2)

```sql
SELECT films.titel,
       ROUND(COUNT(*) * 1.0 / COUNT(DISTINCT voorstellingen.voorstelling_id), 1) AS per_voorstelling
FROM kaartjes
JOIN voorstellingen ON kaartjes.voorstelling_id = voorstellingen.voorstelling_id
JOIN films ON voorstellingen.film_id = films.film_id
GROUP BY films.titel
ORDER BY per_voorstelling DESC;
```

Pixelpret 49,7; Zilveren Maan 47,7; Vuurlijn 36,0; Kapitein Knoop 29,0; Lente in Delft 28,0; Robot Rik 27,6; Zomerstorm 27,3; De Laatste Trein 24,3; De Zwemles 22,7; Stofjes 22,3; Het Grote Raadsel 22,0; Nachtbloei 16,3. Controle: Pixelpret is 447 / 9. Veelgemaakt: `* 1.0` vergeten; dan deelt SQLite met hele getallen en krijg je 49.

**5.1** (T2) Drie goede antwoorden, afhankelijk van de opvatting (uitvoer op de database):

- meeste kaartjes: Pixelpret (447)
- meeste opbrengst: Zilveren Maan (4004 euro)
- hoogste gemiddelde sterren: Stofjes (4,45, op 67 beoordelingen)

```sql
SELECT films.titel, SUM(voorstellingen.prijs) AS opbrengst
FROM kaartjes
JOIN voorstellingen ON kaartjes.voorstelling_id = voorstellingen.voorstelling_id
JOIN films ON voorstellingen.film_id = films.film_id
GROUP BY films.titel
ORDER BY opbrengst DESC;
```

Controle: de opbrengst per film telt op tot 17662 euro, en `SELECT SUM(prijs)` over alle kaartjes (via de voorstelling) geeft hetzelfde. Een goed doel noemt wie het antwoord wil: een film vaker draaien (kaartjes), de prijs verhogen (opbrengst), een tevredenheidsrapport (sterren).

## Opdracht 3

**a.** (T1) Zie de antwoorden hierboven.

**b.** (I) Twee query's, en daarna per film delen.

```sql
SELECT films.titel, COUNT(*) AS kaartjes
FROM kaartjes
JOIN voorstellingen ON kaartjes.voorstelling_id = voorstellingen.voorstelling_id
JOIN films ON voorstellingen.film_id = films.film_id
GROUP BY films.titel;

SELECT films.titel, SUM(zalen.stoelen) AS stoelen
FROM voorstellingen
JOIN zalen ON voorstellingen.zaal_id = zalen.zaal_id
JOIN films ON voorstellingen.film_id = films.film_id
GROUP BY films.titel;
```

Bij Stofjes is het grootste deel verkocht: 67 van de 72 stoelen (93%). Daarna komen Pixelpret (447 van 540, 83%) en Zilveren Maan (286 van 360, 79%). Wie `zalen` in de eerste query erbij zet en de stoelen optelt, telt de stoelen één keer per kaartje: bij Stofjes 1608 in plaats van 72.

## Hulp (SUM en AVG)

Het voorbeeld op het werkblad, `SELECT SUM(prijs) FROM voorstellingen;`, geeft 541: de som van de 56 prijzen, zonder kaartjes. Dat is een syntaxisvoorbeeld; de opbrengst staat bij 5.1.

## Exit-ticket

1. (T2) "Welke film is het beste?" precies maken: elke opvatting is goed als de leerling zegt wat hij telt of middelt en uit welke tabel. Bijvoorbeeld: "Welke film heeft het hoogste gemiddelde aantal sterren in `kaartjes`?" (doel 1). Niet goed genoeg: "de film met de beste cijfers" zonder zeggen welk gegeven. Veelgemaakte fout: de vraag herhalen met andere woorden ("de film die het best is").
2. (T1) Woonplaatsen bij Zilveren Maan: `films`, `voorstellingen`, `kaartjes` en `klanten`: vier tabellen (doel 2). Uitkomst: Zeist 109, Utrecht 65, Houten 42, Bunnik 32, Driebergen 22, De Bilt 16. Veelgemaakte fout: `kaartjes` en `films` zonder `voorstellingen`, of `klanten` vergeten.
3. (I) 2000 kaartjes terwijl er 1814 zijn: te veel rijen. Meestal ontbreekt een ON-regel of klopt hij niet, of een JOIN koppelt een rij aan meer partners dan bedoeld. Controle: tel `kaartjes` in de tabel met `SELECT COUNT(*) FROM kaartjes` en vergelijk (doel 3). Veelgemaakte fout: "dan zijn er 2000 kaartjes" (het getal wordt geloofd) of "ik begin opnieuw" zonder te tellen wat er niet klopt.

## Veelgemaakte fouten

- `GROUP BY` op een kolom die per rij anders is (bijvoorbeeld `kaartje_id`): overal 1.
- De route vergeten: `kaartjes` direct aan `films` koppelen. Er is geen verwijzing, dus een foute ON-regel of een foutmelding.
- JOIN zonder ON: 1814 keer 56, ruim 100.000 rijen, en de computer wordt traag.
- Een controle die niets controleert: "het ziet er goed uit".
- Klanten tellen terwijl kaartjes bedoeld zijn (3.2).
