# Werkblad C5.5: Practicum SQL: van vraag naar query

Naam: ............................................  Klas: ..............

**Dit leer je.** Je maakt van een vage vraag een zoekopdracht en controleert het antwoord.

Je werkt voor het filmhuis. De bedrijfsleider stelt vragen in gewone woorden. Jij maakt er een precieze vraag en een query van, en je laat zien dat het antwoord klopt.

Je docent geeft je `filmhuis.sql` en `vraag.py`. Zet ze in één map. Open `vraag.py` en start het programma. Typ je zoekopdracht achter `sql>` en eindig met een puntkomma. Druk op Enter. Of plak `filmhuis.sql` in het programma in de browser. Cijfers schrijf je in SQL met een punt (7.5).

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

> **De vier vragen.** Stel jezelf bij elke vraag deze vier vragen, in elke volgorde:
>
> 1. Wat wil ik zien? (`SELECT`)
> 2. Waar staat het? (`FROM`, `JOIN ... ON`)
> 3. Welke rijen? (`WHERE`)
> 4. Tellen of ordenen? (`GROUP BY`, `ORDER BY`)
>
> Daarna altijd: klopt het?

> **Optellen en gemiddelde.** `SUM(kolom)` telt de waarden van een kolom op, per groep als je `GROUP BY` gebruikt. `AVG(kolom)` geeft het gemiddelde; `ROUND(AVG(kolom), 2)` rondt af op twee cijfers achter de komma. Voorbeeld: `SELECT SUM(prijs) FROM voorstellingen;` geeft de som van alle prijzen.
>
> `COUNT(*)` telt hoeveel rijen er zijn. `SUM(prijs)` telt de prijzen bij elkaar op. Hoeveel kaartjes: `COUNT`. Hoeveel euro: `SUM`.

## Opdracht 1: van vraag naar query

Bij een vraag als 2.1 is het cijfer voor de punt het niveau.

**1.1** Welke films zijn langer dan twee uur? (`duur_min` is in minuten.) Beantwoord de vier vragen en maak de query af. Toon de titel en de duur.

Wat wil ik zien? ........ Waar staat het? ........ Welke rijen? ........ Tellen of ordenen? ........

```sql
SELECT ............................
FROM ............................
WHERE ............................;
```

**2.1** Hoeveel voorstellingen heeft elke zaal? Schrijf de query, met de naam van de zaal en het aantal.

Welk woord staat na "per" of "elke"? ........ Dat komt bij `GROUP BY`.

.......................................................................................................

**2.2** Welke datum, tijd en zaal hebben de voorstellingen van Pixelpret? Schrijf de query, op volgorde van datum en tijd. Sorteren op twee kolommen doe je met een komma: `ORDER BY kolom1, kolom2`.

Welke tabellen heb je nodig? ........................ Hoeveel rijen verwacht je? ........

.......................................................................................................

Voer de query uit. Hoeveel rijen krijg je echt? ........

## Opdracht 2: kies drie vragen

Kies **drie** vragen: één uit niveau 1, één uit niveau 2 en één uit niveau 3. Vwo kiest daarnaast **één** vraag uit niveau 4. Vul per vraag een inleverblad in: de precieze vraag, de query, de controle en het doel. De beoordeling staat achterop.

Wat "de meeste" of "het beste" betekent, mag je zelf kiezen. Schrijf wel op wat je telt of middelt.

### Niveau 1: één tabel

**1.2** Welke films zijn animatiefilms? Toon de titel en de duur, kortste film bovenaan.

**1.3** Hoeveel klanten wonen in Zeist?

### Niveau 2: een tabel tellen, of twee of drie tabellen koppelen

**2.3** Hoeveel kaartjes zijn er verkocht voor voorstellingen in Zaal Groen?

### Niveau 3: drie of meer tabellen

**3.1** Welk genre trekt de meeste kaartjes? Toon per genre het aantal kaartjes, de meeste bovenaan.

**3.2** De bedrijfsleider denkt: "In Utrecht wonen de meeste klanten, dus daar komen de meeste kaartjes vandaan." Zoek uit hoeveel klanten en hoeveel kaartjes elke woonplaats heeft. Maak twee query's: één voor de klanten en één voor de kaartjes. Klopt wat de bedrijfsleider denkt?

### Niveau 4 (vwo): rijen die ontbreken

**4.1** Welke film heeft nog geen voorstelling? Een gewone `JOIN` toont die film niet. Schrijf een query die hem wel vindt, en leg uit waarom een `JOIN` hem verliest.

Tip: gebruik `LEFT JOIN`. Een rij zonder partner heeft in de kolommen van de andere tabel `NULL`; zoek die rijen met `WHERE kolom IS NULL`.

**4.2** Welke klanten hebben nog nooit een kaartje gekocht? Tip: zelfde idee als 4.1.

**4.3** Hoeveel kaartjes verkoopt elke film gemiddeld per voorstelling? Rond af op één cijfer achter de komma.

Tip: het aantal kaartjes gedeeld door het aantal verschillende voorstellingen. `COUNT(DISTINCT kolom)` telt elke waarde één keer.

### Extra voor iedereen

**5.1** "Welke film is het populairst?" Kies wat je meet (kaartjes, opbrengst of sterren) en schrijf er de query voor. Schrijf erbij wie dat antwoord wil weten.

## Opdracht 3: thuis afmaken

**a.** Maak thuis af wat in de les niet af is. Controleer alles nog een keer op de computer. Heb je geen computer? Controleer dan op school. Lever in wanneer je docent dat zegt.

**b.** (extra) Bij welke film is het grootste deel van de stoelen verkocht? Deel per film de verkochte kaartjes door alle stoelen van zijn voorstellingen. Pas op: tel de stoelen van elke voorstelling maar één keer.

........................................................................................................

## Inleverblad (één per vraag)

Vraagnummer: ........

**Precieze vraag.** Welke gegevens, uit welke tabellen, welke rijen?

.......................................................................................................

**Query.**

.......................................................................................................

.......................................................................................................

**Controle.** Hoe weet je dat het antwoord klopt? Gebruik een tweede manier.

.......................................................................................................

**Doel.** Wie gebruikt het antwoord, en waarvoor? Is het terugvinden (één of een paar rijen opzoeken) of samenvatten (één getal over veel rijen, zoals een aantal)?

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

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Stel bij elke vraag de vier vragen. In welke tabel staat wat je wilt zien?
- **Opdracht 1, hint 2.** Bij 2.1 begin je met `FROM voorstellingen` en haal je `zalen` erbij met `JOIN`.
- **Opdracht 1, hint 3.** Bij 2.2 staat de titel in `films`. Welke tabel heeft de naam van de zaal?
- **Opdracht 2, hint 1.** Kijk in de tabel hierboven in welke tabel elk gegeven staat.
- **Opdracht 2, hint 2.** Van `kaartjes` naar een film of zaal loop je altijd via `voorstellingen`.
- **Opdracht 2, hint 3.** Vast bij de controle? Tel alle groepen op. Komt het totaal overeen met de hele tabel?
- **Opdracht 3, hint 1.** Bij b: tel in een `JOIN` met `kaartjes` hoe vaak dezelfde voorstelling terugkomt.
- **Opdracht 3, hint 2.** Bij b: maak twee query's, één voor de kaartjes en één voor de stoelen.
