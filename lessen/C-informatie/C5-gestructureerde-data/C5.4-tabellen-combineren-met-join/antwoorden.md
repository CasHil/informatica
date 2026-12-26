# Antwoorden C5.4: SQL: tabellen combineren met JOIN

Alle uitkomsten zijn uitgevoerd op `schooldb.sql` (SQLite 3, via Python `sqlite3`). Zonder `ORDER BY` ligt de volgorde van de rijen niet vast: een andere volgorde is niet fout.

## Opdracht 1

**a.** (T1)

| cijfer_id | leerling_id | vak_id | cijfer | voornaam | naam van het vak |
| --- | --- | --- | --- | --- | --- |
| 7 | 3 | 1 | 4,5 | Daan | Wiskunde |
| 12 | 5 | 1 | 5,0 | Milan | Wiskunde |
| 17 | 7 | 2 | 4,0 | Ravi | Engels |
| 24 | 7 | 3 | 5,0 | Ravi | Informatica |

**b.** (T1) Ravi heeft twee onvoldoendes (Engels 4,0 en Informatica 5,0). Er is één resultaatrij per cijfer, en dus twee voor Ravi.

**c.** (T1) Bijvoorbeeld: "Ik zag leerling_id 3 in cijfers en zocht het getal 3 in de kolom leerling_id van leerlingen; daar staat Daan." Goed is elk antwoord waarin de leerling het nummer in de andere tabel opzoekt. Zeggen "ik zocht de naam" zonder het nummer te noemen: vraag door naar hoe hij wist dat het Daan was.

## Opdracht 2

**Voorspel.** (T1) Vier rijen: Daan 4,5; Milan 5,0; Ravi 4,0; Ravi 5,0. Ravi staat twee keer, want hij heeft twee onvoldoendes. Veelgemaakte fout: alleen de namen zonder het cijfer, of Ravi één keer.

**Pas aan.** (T1) Voeg `AND cijfers.datum > '2026-10-31'` toe aan de `WHERE`. Dan blijft één rij over: Ravi 5,0. De datum staat als tekst, dus tussen aanhalingstekens. Veelgemaakte fout: `OR` in plaats van `AND` (dan komen de onvoldoendes van voor 31 oktober ook mee).

**a.** (T1)

```sql
SELECT vakken.naam, cijfers.cijfer
FROM cijfers
JOIN leerlingen ON cijfers.leerling_id = leerlingen.leerling_id
JOIN vakken ON cijfers.vak_id = vakken.vak_id
WHERE leerlingen.voornaam = 'Noor';
```

| naam | cijfer |
| --- | --- |
| Wiskunde | 8,5 |
| Engels | 9,0 |
| Informatica | 7,5 |
| Informatica | 8,5 |

4 rijen. Veelgemaakt: `WHERE voornaam = 'Noor'` zonder tabelnaam werkt ook, want `voornaam` bestaat maar in één tabel. Goed, maar leg uit dat de tabelnaam er altijd bij mag.

**b.** (T1)

```sql
SELECT leerlingen.voornaam, cijfers.cijfer
FROM cijfers
JOIN leerlingen ON cijfers.leerling_id = leerlingen.leerling_id
JOIN vakken ON cijfers.vak_id = vakken.vak_id
WHERE vakken.naam = 'Informatica'
ORDER BY cijfers.cijfer DESC;
```

| voornaam | cijfer |
| --- | --- |
| Yara | 9,5 |
| Noor | 8,5 |
| Sam | 8,0 |
| Noor | 7,5 |
| Daan | 7,0 |
| Milan | 6,5 |
| Ravi | 6,0 |
| Ravi | 5,0 |

8 rijen. Noor en Ravi staan twee keer: ze hebben twee cijfers voor Informatica. De tekst `'Informatica'` staat tussen enkele aanhalingstekens, het cijfer niet.

**c.** (T2)

```sql
SELECT vakken.docent, vakken.naam, cijfers.cijfer
FROM cijfers
JOIN leerlingen ON cijfers.leerling_id = leerlingen.leerling_id
JOIN vakken ON cijfers.vak_id = vakken.vak_id
WHERE leerlingen.voornaam = 'Ravi';
```

| docent | naam | cijfer |
| --- | --- | --- |
| Bakker | Engels | 4,0 |
| Visser | Informatica | 6,0 |
| Visser | Informatica | 5,0 |

**d.** (T1) 3 rijen (controle 4: antwoord B). De tabel `leerlingen` is nodig voor de voorwaarde op de voornaam, ook al staat er geen kolom van `leerlingen` in `SELECT`.

## Opdracht 3

**a.** (T1)

| voornaam | naam |
| --- | --- |
| Noor | Engels |
| Yara | Informatica |
| Lotte | Wiskunde |

3 rijen, in elke volgorde. Cijfers van 9 of hoger zijn 9,0 (Noor, Engels), 9,5 (Yara, Informatica) en 9,0 (Lotte, Wiskunde). Fout: ook 8,5 meenemen (dan is `>=` met `>` verward, of 9 met 8,5).

**b.** (T2) 32 rijen: 4 onvoldoendes keer 8 leerlingen. Elke onvoldoende staat dan achter elke voornaam, ook achter namen die niets met dat cijfer te maken hebben. Zonder `WHERE` zouden het er 24 keer 8 = 192 zijn. Let op: SQLite geeft hier geen foutmelding. Andere databases soms wel; dat is geen reden om de ON-regel weg te laten.

**c.** (T1) De regel `ON cijfers.leerling_id = leerlingen.leerling_id` ontbreekt na `JOIN leerlingen`.

**d.** (T2) De kolom `leerling_id` bestaat in twee tabellen (`cijfers` en `leerlingen`), dus de database weet niet welke je bedoelt.

**e.** (T1) Zet de tabelnaam ervoor, `cijfers.leerling_id` of `leerlingen.leerling_id`. Het maakt hier niet uit welke, want de waarden zijn gelijk.

## Opdracht 4 (havo)

**a.** (T1)

```sql
SELECT vakken.naam, COUNT(*) AS aantal
FROM cijfers
JOIN vakken ON cijfers.vak_id = vakken.vak_id
GROUP BY vakken.naam;
```

| naam | aantal |
| --- | --- |
| Engels | 6 |
| Informatica | 8 |
| Wiskunde | 10 |

**b.** (T1) Biologie komt niet voor: er is geen cijfer met `vak_id` 4, dus geen partner. De volgorde mag anders zijn.

**c.** (T2)

```sql
SELECT leerlingen.voornaam, vakken.naam, cijfers.cijfer
FROM cijfers
JOIN leerlingen ON cijfers.leerling_id = leerlingen.leerling_id
JOIN vakken ON cijfers.vak_id = vakken.vak_id
WHERE leerlingen.woonplaats = 'Utrecht' AND cijfers.cijfer >= 8;
```

| voornaam | naam | cijfer |
| --- | --- | --- |
| Noor | Wiskunde | 8,5 |
| Noor | Engels | 9,0 |
| Lotte | Wiskunde | 9,0 |
| Lotte | Engels | 8,0 |
| Lotte | Wiskunde | 8,0 |
| Noor | Informatica | 8,5 |

6 rijen. De plaats Utrecht heeft Noor, Daan en Lotte; Daan heeft geen cijfer van 8 of hoger.

**d.** (T2)

```sql
SELECT vakken.docent, COUNT(*) AS aantal
FROM cijfers
JOIN vakken ON cijfers.vak_id = vakken.vak_id
WHERE cijfers.cijfer < 5.5
GROUP BY vakken.docent
ORDER BY aantal DESC;
```

| docent | aantal |
| --- | --- |
| Smit | 2 |
| Visser | 1 |
| Bakker | 1 |

Smit (Wiskunde: Daan 4,5 en Milan 5,0). Visser en Bakker hebben elk één onvoldoende; hun onderlinge volgorde is niet vast. Je hebt `leerlingen` hier niet nodig: een JOIN die niets oplevert, kost alleen tijd.

## Opdracht 5 (vwo)

**a.** (T2)

```sql
SELECT vakken.naam, COUNT(cijfers.cijfer_id) AS aantal
FROM vakken
LEFT JOIN cijfers ON cijfers.vak_id = vakken.vak_id
GROUP BY vakken.naam;
```

| naam | aantal |
| --- | --- |
| Biologie | 0 |
| Engels | 6 |
| Informatica | 8 |
| Wiskunde | 10 |

`vakken` staat links van `LEFT JOIN`, omdat je alle vakken wilt houden. Zet je `cijfers` links, dan houd je alle cijfers en verandert er niets.

**b.** (T1) Biologie krijgt 1 in plaats van 0.

**c.** (I) `LEFT JOIN` maakt voor Biologie toch een resultaatrij, met lege waarden in de kolommen van `cijfers`. `COUNT(*)` telt rijen, en die ene rij is er. `COUNT(cijfers.cijfer_id)` telt alleen rijen waar die kolom een waarde heeft, en dat is hier nooit.

**d.** (I)

```sql
SELECT leerlingen.voornaam
FROM leerlingen
LEFT JOIN cijfers
  ON cijfers.leerling_id = leerlingen.leerling_id AND cijfers.vak_id = 1
WHERE cijfers.cijfer_id IS NULL;
```

| voornaam |
| --- |
| Ravi |
| Fenna |

2 rijen. Zet je `cijfers.vak_id = 1` in `WHERE` in plaats van in `ON`, dan krijg je geen enkele rij: `WHERE` filtert de rijen nadat de JOIN klaar is, en een rij zonder partner heeft geen `vak_id`. Verder dan dit gaat de les niet; daarom staat de tip in de opdracht.

**e.** (I) `GROUP BY leerlingen.leerling_id, leerlingen.voornaam`. Dan krijgt elke Sam een eigen rij.

## Opdracht 6

**a.** (T1) Controle van de aantallen: 2a 4 rijen, 2b 8, 2c 3, 3a 3, 3b 32, 4a 3, 4c 6, 4d 3, 5a 4, 5d 2.

**b.** (T1) Een afwijkend aantal betekent meestal: een ON-regel met twee verkeerde kolommen, een vergeten ON-regel (te veel rijen) of een vergeten JOIN (een kolom die niet bestaat).

**c.** (I) Ja. Met de sleutel heeft elk cijfer precies één partner: 24 rijen. Is de ON-regel voor meer dan één rij waar, dan krijgt een cijfer meer partners. Bijvoorbeeld `JOIN vakken ON vakken.vak_id <= cijfers.vak_id` geeft 46 rijen (10 keer 1, 6 keer 2 en 8 keer 3), en `ON cijfers.cijfer > 0` geeft 96 rijen (24 keer 4). Goed is elke ON-regel met een kloppende voorspelling.

## Exit-ticket

1. (T1) `cijfers.vak_id = vakken.vak_id` (doel 1). Wie `vakken.vak_id = cijfers.vak_id` schrijft, heeft het ook goed: de volgorde van de twee kanten maakt niet uit. Veelgemaakte fouten: `cijfers.cijfer = vakken.vak_id` (een cijfer met een nummer vergeleken) en `cijfers.vak_id = vakken.naam` (een sleutel met een naam).
2. (R) De regel zegt welke rijen bij elkaar horen: de sleutel in de ene tabel is gelijk aan de sleutel in de andere (doel 2). Niet goed genoeg: "het koppelt de tabellen" zonder te zeggen waaraan je koppelt. Vraag: "Welke kolommen?"
3. (T2) Nee, Fenna zit er niet in. Ze heeft geen cijfers, dus er is geen rij in `cijfers` met haar `leerling_id`: geen partner, geen resultaatrij (doel 3). Vwo: met `LEFT JOIN` blijft ze wel staan, met lege waarden. Veelgemaakte fout: "ja, alle leerlingen staan erin" (de leerling kijkt naar `leerlingen` en negeert de JOIN). Wie "ja" zegt: laat de query van slide 11 zien en tel de rijen.

## Veelgemaakte fouten

- De ON-regel vergelijkt de verkeerde kolommen, bijvoorbeeld `cijfers.cijfer = vakken.vak_id`. De query werkt, het antwoord is onzin.
- ON vergeten: te veel rijen (4 keer 8 is 32).
- Een kolomnaam die in twee tabellen bestaat zonder tabelnaam: `ambiguous column name`.
- De tabel vergeten waar de voorwaarde in staat: `no such column: leerlingen.voornaam`.
- Denken dat een JOIN gegevens "verplaatst". Een JOIN verandert niets aan de tabellen; het resultaat is een nieuwe tabel die alleen bestaat zolang je hem bekijkt.
