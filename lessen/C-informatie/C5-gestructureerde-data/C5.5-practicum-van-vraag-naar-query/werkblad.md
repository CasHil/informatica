# Werkblad C5.5: Practicum van vraag naar query

Naam: ............................................  Klas: ..............

Je werkt voor het filmhuis. De bedrijfsleider stelt vragen in gewone woorden. Jij maakt er een precieze vraag en een query van, en je laat zien dat het antwoord klopt.

De database is `filmhuis.sql`. Zet `filmhuis.sql` en `vraag.py` in één map en start `python3 vraag.py`, of plak `filmhuis.sql` in het gereedschap dat we eerder gebruikten. Typ een query, sluit af met een puntkomma en kijk naar het resultaat. Cijfers schrijf je in SQL met een punt (7.5).

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## De tabellen

| tabel | kolommen | verwijst naar |
| --- | --- | --- |
| `films` (13 rijen) | film_id, titel, genre, duur_min, jaar | |
| `zalen` (3 rijen) | zaal_id, naam, stoelen | |
| `klanten` (60 rijen) | klant_id, voornaam, woonplaats | |
| `voorstellingen` (56 rijen) | voorstelling_id, film_id, zaal_id, datum, tijd, prijs | `films`, `zalen` |
| `kaartjes` (1814 rijen) | kaartje_id, voorstelling_id, klant_id, sterren | `voorstellingen`, `klanten` |

Een voorstelling is een film in een zaal op een datum en tijd. Een kaartje is van een klant voor een voorstelling. De bezoeker geeft bij het weggaan sterren (1 tot 5).

Van een kaartje naar een film loop je via de voorstelling: `kaartjes`, `voorstellingen`, `films`.

## Hulp: twee nieuwe woorden

Twee opdrachten hebben optellen of gemiddelde nodig. Dat staat niet in elke les, dus hier in één regel:

- `SUM(kolom)` telt de waarden van een kolom op, per groep als je `GROUP BY` gebruikt.
- `AVG(kolom)` geeft het gemiddelde. `ROUND(AVG(kolom), 2)` rondt af op twee cijfers achter de komma.

Voorbeeld: `SELECT SUM(prijs) FROM voorstellingen;` geeft de som van alle prijzen.

## De vier vragen

Bij elke vraag stel je jezelf deze vier vragen, in elke volgorde:

1. Wat wil ik zien? (`SELECT`)
2. Waar staat het? (`FROM`, `JOIN ... ON`)
3. Welke rijen? (`WHERE`)
4. Tellen of ordenen? (`GROUP BY`, `ORDER BY`)

Daarna altijd: klopt het?

## Opdracht 1: samen (begeleid)

**1.1** (ik doe, schrijven) Welke films zijn langer dan twee uur? Toon de titel en de duur.

Vier vragen: wat wil ik zien? ........ Waar staat het? ........ Welke rijen? ........ Tellen of ordenen? ........

```sql
SELECT ............................
FROM ............................
WHERE ............................;
```

**2.1** (wij doen, schrijven) Hoeveel voorstellingen heeft elke zaal? Toon de naam van de zaal en het aantal.

Welk woord staat na "per" of "elke"? ........ Dat komt bij `GROUP BY`.

**2.2** (jij doet, schrijven) Welke datum, tijd en zaal hebben de voorstellingen van Pixelpret? Zet ze op volgorde van datum en tijd.

Welke tabellen heb je nodig? ........................ Hoeveel rijen verwacht je? ........

Hoeveel rijen krijg je echt? ........

## Opdracht 2: kies drie vragen

Kies **drie** vragen: één uit niveau 1, één uit niveau 2 en één uit niveau 3. Vwo kiest daarnaast **één** vraag uit niveau 4. Elke vraag lever je in op het inleverblad hieronder, met vier onderdelen: de precieze vraag, de query, de controle en het doel. Hoe je beoordeeld wordt, staat achterop.

Je mag zelf bedenken wat "de meeste" of "het beste" betekent, als je maar opschrijft wat je telt of middelt.

### Niveau 1: één tabel

**1.2** (schrijven) Welke films zijn animatiefilms? Toon de titel en de duur, kortste film bovenaan.

**1.3** (schrijven) Hoeveel klanten wonen in Zeist?

### Niveau 2: een tabel tellen, of twee of drie tabellen koppelen

**2.3** (schrijven) Hoeveel kaartjes zijn er verkocht voor voorstellingen in Zaal Groen?

### Niveau 3: drie of meer tabellen

**3.1** (schrijven) Welk genre trekt de meeste kaartjes? Toon per genre het aantal kaartjes, de meeste bovenaan.

**3.2** (schrijven en uitleggen) De bedrijfsleider denkt: "Utrecht is de woonplaats van de meeste klanten, dus daar komen de meeste kaartjes vandaan." Klopt dat? Zoek uit hoeveel klanten en hoeveel kaartjes elke woonplaats heeft. Zeg wat je ziet.

### Niveau 4 (vwo): rijen die ontbreken

**4.1** (schrijven en uitleggen) Welke film heeft nog geen voorstelling? Een gewone `JOIN` toont die film niet. Schrijf een query die hem wel vindt, en leg uit waarom een `JOIN` hem verliest. Tip: gebruik `LEFT JOIN`. Een rij zonder partner heeft in de kolommen van de andere tabel `NULL`; zoek die rijen met `WHERE kolom IS NULL`.

**4.2** (schrijven) Welke klanten hebben nog nooit een kaartje gekocht? Tip: zelfde idee als 4.1.

**4.3** (schrijven) Hoeveel kaartjes verkoopt elke film gemiddeld per voorstelling? Rond af op één cijfer achter de komma. Tip: het aantal kaartjes gedeeld door het aantal verschillende voorstellingen. `COUNT(DISTINCT kolom)` telt elke waarde één keer.

### Extra voor iedereen

**5.1** (schrijven) "Welke film is het populairst?" Kies een opvatting (kaartjes, opbrengst of sterren) en schrijf er de query voor. Schrijf erbij wie dat antwoord wil weten.

## Opdracht 3: thuis afmaken

Wat je in de les niet af hebt, maak je thuis af. Daarna controleer je alles nog een keer op de computer. Lever in op het moment dat de docent zegt.

## Inleverblad (één per vraag)

Vraagnummer: ........

**Precieze vraag.** Welke gegevens, uit welke tabellen, welke rijen?

.......................................................................................................

**Query.**

.......................................................................................................

.......................................................................................................

**Controle.** Hoe weet je dat het antwoord klopt? Gebruik een tweede manier.

.......................................................................................................

**Doel.** Wie gebruikt het antwoord, en waarvoor? Is het terugvinden of samenvatten?

.......................................................................................................

## Achterop: beoordeling

Per vraag krijg je per onderdeel 0, 1 of 2 punten. Drie vragen met vier onderdelen: maximaal 24 punten. Vwo maakt een vierde vraag uit niveau 4 voor extra punten (maximaal 8 erbij, geen onderdeel van de 24).

| Onderdeel | 0 punten | 1 punt | 2 punten |
| --- | --- | --- | --- |
| **Vraag** | Staat er niet, of is nog vaag ("het populairst") | Zegt wat er gezocht wordt, maar niet uit welke tabellen of welke rijen | Zegt welke gegevens, uit welke tabellen en welke rijen |
| **Query** | Werkt niet | Werkt, maar het antwoord klopt niet of niet helemaal | Werkt en het antwoord klopt |
| **Controle** | Geen controle | Een controle, maar die laat niet echt zien dat het klopt ("ik zag er niets geks aan") | Een tweede manier laat zien dat het klopt (andere query, som, tel zelf na) |
| **Doel** | Staat er niet | Noemt een gebruiker, maar niet waarvoor | Zegt wie het antwoord waarvoor gebruikt, en of het terugvinden of samenvatten is |

Voorbeelden van een goede controle: de aantallen per groep tellen bij elkaar op tot het totaal; een tweede query geeft hetzelfde antwoord op een andere manier; je telt één groep met de hand na met een kleine query.
