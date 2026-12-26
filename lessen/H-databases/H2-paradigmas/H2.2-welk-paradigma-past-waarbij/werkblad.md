# Werkblad H2.2: Welke soort database past bij welke toepassing?

Naam: ............................................  Klas: ..............

Opdracht 6 doe je op de computer, de rest op papier.

> **Drie vragen om een vorm te kiezen.**
>
> 1. Hebben alle dingen dezelfde vakjes? Ja: tabel. Nee: document.
> 2. Wat gebeurt het vaakst? Eén ding helemaal lezen: document. Veel dingen tellen of vergelijken: tabel. Lijnen volgen: graaf.
> 3. Hoe erg is een tegenspraak (hetzelfde gegeven staat op twee plekken, en ze zeggen iets anders)? Heel erg: tabel, met regels die de database afdwingt.

## Opdracht 1: kies samen een vorm voor de profielen

Een fotoapp heeft vier onderdelen: profielen, foto's met tags, wie wie volgt, en abonnementen met betalingen. De profielen doe je samen met je docent.

**Profielen.** Elk profiel heeft een naam, een bio en soms een lijst met talen, een website of een verjaardag. Je leest steeds één profiel.

| vraag | antwoord |
| --- | --- |
| 1. Hebben alle profielen dezelfde vakjes? | |
| 2. Wat gebeurt het vaakst? | |
| 3. Hoe erg is een tegenspraak? | |
| **Vorm** | |

## Opdracht 2: kies zelf voor de rest van de fotoapp

Kies voor de andere drie onderdelen een vorm. Schrijf er twee redenen bij.

| onderdeel | vorm | reden 1 | reden 2 |
| --- | --- | --- | --- |
| Foto's met tags (sommige foto's hebben een plaats, een lijst tags, een link) | | | |
| Wie wie volgt, en wie je misschien kent via via | | | |
| Abonnementen en betalingen | | | |

## Opdracht 3: op hoeveel plekken pas je het aan?

Een school bewaart elke leerling als document. In elk document staat ook de naam van de mentor:

```python
{"naam": "Sam", "klas": "4H", "mentor": "Jansen"}
```

In klas 4H zitten 30 leerlingen. Mevrouw Bakker wordt de nieuwe mentor van 4H.

**a.** Op hoeveel plekken pas je de mentor aan als je alle leerlingen als documenten bewaart?

.........................................................................................................

**b.** De school bewaart de mentor in plaats daarvan één keer in een tabel `klassen`, en de leerlingen wijzen naar hun klas. Op hoeveel plekken pas je de mentor nu aan?

.........................................................................................................

**c.** Een medewerker past 28 van de 30 documenten aan en vergeet er twee. Wat zie je daarna in de gegevens?

.........................................................................................................

**d.** (vwo) Je kunt de kopie van de mentor in de documenten ook vermijden. Schrijf op hoe de documenten er dan uitzien.

.........................................................................................................

**e.** (vwo) Hoeveel opzoekingen kost het dan om een leerling met zijn mentor te tonen? (Een opzoeking is: één document of één rij opzoeken.)

.........................................................................................................

## Opdracht 4: kies een vorm (havo)

Kies bij elke situatie **tabel**, **document** of **graaf**. Schrijf er één reden bij.

**a.** Een school wil per lokaal en per uur zien welke les er is, en tellen hoeveel uur elke docent geeft. Een lokaal mag nooit dubbel geboekt zijn.

.........................................................................................................

**b.** Een reisplanner zoekt de reis van Zwolle naar Maastricht met zo weinig mogelijk overstappen.

.........................................................................................................

**c.** Een kookapp bewaart recepten. Een bakrecept heeft een oventemperatuur en een rijstijd, een salade niet. Elke pagina toont één recept.

.........................................................................................................

**d.** Een digitaal rapport bewaart alle cijfers van de school. Een cijfer moet tussen 1 en 10 liggen.

.........................................................................................................

## Opdracht 5: geef een advies (vwo)

Een bioscoop-app heeft drie onderdelen: **films** (een speelfilm heeft acteurs en een leeftijdsgrens, een documentaire een onderwerp en een regisseur), **kaartverkoop** (stoelen en betalingen) en **tips van vrienden** ("deze film zag je vriend, en de vriend van je vriend").

**a.** Kies voor elk onderdeel een vorm. Schrijf een reden op met de drie vragen.

| onderdeel | vorm | reden |
| --- | --- | --- |
| films | | |
| kaartverkoop | | |
| tips van vrienden | | |

**b.** Je team wil één vorm voor alles, omdat dat eenvoudiger is. Schrijf een advies van hoogstens vijf zinnen. Noem welke vorm je dan kiest, wat dat kost bij de andere onderdelen, en wat het nadeel is van meer vormen naast elkaar.

.........................................................................................................

## Opdracht 6: vergelijk de vormen in Python

Je docent deelt `afweging.py` uit. Start het. Het programma bewaart vijf boeken als documenten en als tabellen, en laat zien wat een wijziging en een pagina kosten.

**a.** Schrijf de twee regels onder "Wijzigen" op.

.........................................................................................................

**b.** In de les waren het 2 plekken in de documenten, nu 3. In welke boeken staat Eva Lind in het programma?

.........................................................................................................

**c.** Zet bovenin `OUD` op `"Joris Kok"` en `NIEUW` op `"Joris Smit"`. Start opnieuw. Wat geven de twee regels onder "Wijzigen" nu?

.........................................................................................................

**d.** Onder "Lezen" komen vier rijen uit de tabellen, voor één boek met twee auteurs en twee reviews. Leg uit waarom het er vier zijn.

.........................................................................................................

**e.** (vwo) Pas de documenten aan zodat er geen kopie van een naam meer is. Geef elke auteur een nummer in een dictionary `auteurs = {1: "Eva Lind", ...}` en zet in elk boek een lijst met nummers. Op hoeveel plekken pas je de naam nu aan als Eva trouwt?

.........................................................................................................

**f.** (vwo) Hoeveel opzoekingen kost de pagina van *Code en koffie* nu?

.........................................................................................................

## Opdracht 7: kies vormen voor je eigen app (extra)

Neem een app die jij gebruikt en verdeel hem in drie onderdelen. Kies per onderdeel een vorm met de drie vragen en schrijf een reden op. Vraag een klasgenoot of die het met je eens is.
