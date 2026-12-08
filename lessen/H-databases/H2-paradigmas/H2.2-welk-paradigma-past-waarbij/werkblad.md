# Werkblad H2.2: Welk paradigma past bij welke toepassing?

Naam: ............................................  Klas: ..............

Alle namen en gegevens zijn verzonnen. Opdracht 1 tot en met 5 doe je op papier. Opdracht 6 en 7 hebben een computer nodig.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Drie vragen om te kiezen:

1. Lijken alle dingen op elkaar (dezelfde vakjes)? Ja: tabel. Nee: document.
2. Wat gebeurt het vaakst? Eén ding helemaal lezen: document. Veel dingen tellen of vergelijken: tabel. Lijnen volgen: graaf.
3. Hoe erg is een tegenspraak? Heel erg: tabel, met regels die de database bewaakt.

## Opdracht 1: de fotoapp, samen

Een fotoapp heeft vier onderdelen: profielen, foto's met tags, wie wie volgt, en abonnementen met betalingen. Het eerste doen we samen.

**Profielen.** Elk profiel heeft een naam, een bio en soms een lijst met talen, een website of een verjaardag. Je leest steeds één profiel.

| vraag | antwoord |
| --- | --- |
| 1. Lijken alle profielen op elkaar? | |
| 2. Wat gebeurt het vaakst? | |
| 3. Hoe erg is een tegenspraak? | |
| **Vorm** | |

## Opdracht 2: de fotoapp, alleen

Doe hetzelfde voor de andere drie onderdelen. Schrijf bij elk onderdeel de vorm en twee redenen.

| onderdeel | vorm | reden 1 | reden 2 |
| --- | --- | --- | --- |
| Foto's met tags (sommige foto's hebben een plaats, een lijst tags, een link) | | | |
| Wie wie volgt, en wie je misschien kent via via | | | |
| Abonnementen en betalingen | | | |

## Opdracht 3: wijzigen tellen (havo en vwo, ongeveer 4 minuten)

Een school bewaart elke leerling als document. In elk document staat ook de naam van de mentor:

```python
{"naam": "Sam", "klas": "4H", "mentor": "Jansen"}
```

In klas 4H zitten 30 leerlingen. Mevrouw Bakker wordt de nieuwe mentor van 4H.

**a.** Op hoeveel plekken pas je de mentor aan als je alle leerlingen als documenten bewaart?

**b.** De school bewaart de mentor in plaats daarvan één keer in een tabel `klassen`, en de leerlingen wijzen naar hun klas. Op hoeveel plekken pas je de mentor nu aan?

**c.** Een medewerker past 28 van de 30 documenten aan en vergeet er twee. Wat zie je daarna in de gegevens?

**d.** (vwo, huiswerk, uitleggen) Je kunt de kopie in de documenten ook vermijden. Hoe? Schrijf op hoe de documenten er dan uitzien, en wat het kost als je een leerling met zijn mentor wilt tonen.

## Opdracht 4: kiezen (havo, ongeveer 5 minuten)

Kies **tabel**, **document** of **graaf** en schrijf één reden.

**a.** Een school wil per lokaal en per uur zien welke les er is, en tellen hoeveel uur elke docent geeft. Een lokaal mag nooit dubbel geboekt zijn.

**b.** Een reisplanner zoekt de reis van Zwolle naar Maastricht met zo weinig mogelijk overstappen.

**c.** Een kookapp bewaart recepten. Een bakrecept heeft een oventemperatuur en een rijstijd, een salade niet. Elke pagina toont één recept.

**d.** Een digitaal rapport bewaart alle cijfers van de school. Een cijfer moet tussen 1 en 10 liggen.

## Opdracht 5: afwegen (vwo, ongeveer 6 minuten)

Een bioscoop-app heeft drie onderdelen: **films** (een speelfilm heeft acteurs en een leeftijdsgrens, een documentaire een onderwerp en een regisseur), **kaartverkoop** (stoelen en betalingen) en **tips van vrienden** ("deze film zag je vriend, en de vriend van je vriend").

**a.** Kies voor elk onderdeel een vorm en schrijf een reden met de drie vragen.

**b.** Je team wil toch één vorm voor alles, omdat dat eenvoudiger is. Schrijf een advies van hoogstens vijf zinnen: welke vorm zou je kiezen, wat kost dat bij de andere onderdelen, en wat is het nadeel van twee vormen naast elkaar?

## Opdracht 6: de boeken in Python (huiswerk, ongeveer 15 minuten)

Zet `afweging.py` in een map en start het. Het programma bewaart vijf boeken als documenten en als tabellen en laat zien wat een wijziging en een pagina kosten. Je typt zelf geen SQL.

**a.** (traceren) Wat staat er na het starten op het scherm? Schrijf de eerste twee regels onder "Wijzigen" op.

**b.** (uitleggen) In de documenten zijn het nu 3 plekken en niet 2. Waarom? Zoek in het programma welk boek er bij is gekomen.

**c.** (traceren) Bovenin staan `OUD` en `NIEUW`. Zet `OUD` op `"Joris Kok"` en `NIEUW` op `"Joris Smit"`. Wat geven de twee regels nu?

**d.** (uitleggen) Onder "Lezen" komen vier rijen uit de tabellen, voor één boek met twee auteurs en twee reviews. Waarom vier en niet twee of drie?

**e.** (vwo, schrijven) Pas de documenten aan zodat er geen kopie van de naam is: geef elke auteur een nummer in een dictionary `auteurs = {1: "Eva Lind", ...}` en zet in elk boek een lijst met nummers. Hoeveel plekken pas je nu aan als Eva trouwt? Hoeveel opzoekingen kost nu de pagina van *Code en koffie*?

## Opdracht 7: voor wie klaar is

Bedenk een app die jij gebruikt. Verdeel hem in drie onderdelen, kies per onderdeel een vorm met de drie vragen en schrijf een reden. Laat een klasgenoot beslissen of hij het eens is.
