# Antwoorden O3.1: Schetsen en prototypes

Leenbox is verzonnen. Bij ontwerpopdrachten bestaat geen enkel goed antwoord; hieronder staan voorbeelden en wat een antwoord moet hebben.

## Opdracht 1: teken, ruil, tik

**a, b en c.** (T2) De schets van versie 1 hoort: de lijst met leningen, een knop met het woord Verleng, een vorm voor wat er bij de tik gebeurt. Wat leerlingen typisch zien:

| Ronde 2 (alleen schets) | Ronde 3 (met tweede scherm) |
| --- | --- |
| Buur: "Ik tik op Verleng, en dan ... wat?" De schets zegt het niet. | Buur: "Ik tik op Bevestig, ik verwacht dat er iets staat over de datum." Het scherm klopt of niet. |
| Buur tikt naast de knop op de regel; "is dat ook een knop?" | Buur tikt op Annuleer en er is geen scherm; hij weet niet waar hij terechtkomt. |
| Buur weet niet welke van de twee Verleng-knoppen bij welke kabel hoort. | Buur: "Wat als het niet lukt?" Er is geen scherm voor Mislukt. |

Verwacht: in ronde 3 vinden de meeste leerlingen meer problemen dan in ronde 2, niet omdat het ontwerp slechter werd, maar omdat de buur nu iets kon doen. Dat is het idee van de les: een schets laat zien hoe het eruitziet, een prototype laat zien wat er gebeurt. Een leerling die in ronde 3 minder vindt, had in ronde 2 al een tweede scherm getekend; dat is ook goed.

## Opdracht 2: Reserveren

(T1) | Scherm | Inhoud | Tik op | Naar |
| --- | --- | --- | --- |
| 1 Kies oplader | drie rijen met laders, een knop Reserveer | Reserveer | 2 |
| 2 Bevestig | de gekozen lader, de datum van morgen, knoppen Bevestig en Annuleer | Bevestig (Annuleer gaat naar 1) | 3 |
| 3 Gelukt | "Gereserveerd voor morgen" | Naar mijn reserveringen (of Klaar) | einde |
| 4 Mislukt | "Deze oplader is net gereserveerd. Kies een andere." en een knop Terug naar kiezen | Terug naar kiezen | 1 |

Minstens **4** schermen: kies, bevestig, gelukt, mislukt. Een vijfde scherm "Bezig" mag, en dan is 5 ook goed als de leerling het zegt. Wie 3 schrijft, vergat Mislukt (de toestand). Wie 2 schrijft, telt alleen begin en eind.
Het scherm waar de tester tikt, heeft een dikke of gele rand en bij elk scherm staat naar welk scherm de tik leidt.

## Opdracht 3: Zeg een reservering af

**a en b.** (T2) Een voorbeeld van een prototype met vijf schermen:

| Scherm | Titel | Wat staat erop? | Tik op | Gaat naar |
| --- | --- | --- | --- | --- |
| 1 | Mijn reserveringen | rij "Oplader, donderdag", knop Zeg af | Zeg af | 2 |
| 2 | Afzeggen? | "Oplader van donderdag afzeggen?", knoppen Ja, zeg af en Nee, bewaar | Ja, zeg af (Nee, bewaar gaat naar 1) | 3 |
| 3 | Afgezegd | "Afgezegd.", knoppen Ongedaan maken en Naar mijn reserveringen | Ongedaan maken (de andere knop gaat naar 1) | 4 |
| 4 | Hersteld | "Je reservering staat weer in je lijst.", knop Oké | Oké | 1 |
| 5 | Mislukt (geen verbinding) | "Afzeggen lukt niet. Probeer het opnieuw.", knop Probeer opnieuw | Probeer opnieuw | 2 |

Een goed prototype heeft de bevestiging (scherm 2), een manier terug (scherm 3 en 4) en minstens één toestand zoals gelukt of mislukt. Het kan met vier schermen (zonder scherm 5). Dat de bevestiging er is, is het antwoord op probleem E uit O2.3.

**c.** (T1) Mogelijke waarnemingen van de buur: hij tikt op de regel in plaats van op Zeg af (verwacht dat de hele regel een knop is); hij zoekt een knop voor annuleren op scherm 3; hij vraagt wat "Hersteld" betekent. Een goede notitie zegt wat hij deed of zei en wat hij verwachtte. Een oordeel ("slecht scherm") hoort er niet in.

## Opdracht 4: een keuze met een reden

(I) Vier voorbeelden; elke goede combinatie heeft keuze, model en verwachting:

- Keuze: de knop Zeg af is breed en staat dicht bij de rij. Model: Fitts (O1.3), een kleinere verhouding afstand : breedte. Verwachting: de tester raakt hem sneller en tikt minder naast.
- Keuze: op scherm 2 staan maar twee knoppen, Ja en Nee. Model: Hick (O1.3). Verwachting: de tester kiest snel; met meer knoppen zou de keuzetijd oplopen.
- Keuze: scherm 3 laat Ongedaan maken zien, zodat de tester het niet hoeft te onthouden. Model: herkennen in plaats van herinneren (O1.2, regel 6). Verwachting: de tester ziet dat er een weg terug is zonder te zoeken.
- Keuze: de knop Ja, zeg af en de knop Nee, bewaar hebben een verschillende kleur en staan niet naast elkaar zonder ruimte. Model: opvallen (O1.1): de actieknop is de enige met een eigen kleur. Verwachting: de tester ziet welke knop de actie is. Ook goed: groeperen (O1.1), Ja en Nee staan met ruimte ertussen.

Niet goed: een model noemen zonder verwachting ("Fitts") of een keuze zonder model ("het is mooier").

## Opdracht 5: kies het prototype

(T2)

| Vraag | Prototype | Waarom |
| --- | --- | --- |
| Snapt een tester wat de knop met de klok betekent? | schets | het is een vraag over betekenis: één plaatje met het pictogram volstaat |
| Hoeveel seconden duurt het om een lening te verlengen? | klikbaar op een scherm | alleen als de computer zelf reageert, klopt de tijd; op papier meet je ook jouw eigen traagheid |
| Werkt het verlengen als er duizend leningen zijn? | echt gebouwd | het gaat om echte gegevens en snelheid; dat kun je niet nabootsen |
| Weet iemand wat hij na Verleng moet tikken? | papieren prototype | het gaat om de volgorde van schermen |

## Opdracht 6: toestanden van een zoekveld

(T2) Voorbeeld: (1) leeg, met een tip "Zoek een oplader"; (2) typen, met suggesties onder het veld; (3) zoeken, met een teken dat de app bezig is; (4) resultaten, een lijst; (5) niets gevonden, met een zin als "Niets gevonden voor opl. Probeer een andere naam." Ook goed: geen verbinding, te lange invoer. Een toestand telt als hij een eigen beeld heeft.

## Exit-ticket

Bij elke vraag staan het doel en de veelgemaakte foute antwoorden.

1. (R) Doel 1. Je kunt ermee tikken: het laat zien wat er na een tik gebeurt, een schets niet. Fout: "het ziet er mooier uit" (een nettere schets), "het heeft echte gegevens" (dat is de hoogste trede) of "het is een app" (papier is ook een prototype).
2. (T1) Doel 2. Een papieren prototype: het is een vraag over plek en betekenis; klikbaar of gebouwd is niet nodig. Fout: "klikbaar" of "echt gebouwd" (te hoog op de trap). Een schets van het ene scherm is ook goed als de leerling zegt dat de tester alleen hoeft te tikken waar de knop staat, maar niet wat er daarna komt.
3. (T2) Doel 3. Het scherm voor de toestand mislukt: de betaling lukt niet, of het product is op. Fout: "nog een scherm klaar" (meer van hetzelfde) of "het beginscherm" (staat er al).
4. Vrije vraag, geen label; noteer het percentage per antwoord op vraag 1 tot en met 3 (zie het lesplan).

## Controlevragen in de les (kort)

| Moment | Vraag | Antwoord |
| --- | --- | --- |
| Voorkennis | De drie delen van een verbeterpunt | C (probleem met bewijs, verandering, controle) |
| 1 | Wat kan een prototype wat een schets niet kan | B (laten zien wat er na een tik gebeurt) |
| 2 | Tijd van een taak meten | D (klikbaar op een scherm) |
| 3 | Reserveer, Bevestig, Gelukt: wat mist | A (de toestand Mislukt) |
| 4 | Tik op iets zonder scherm | C (niets laten gebeuren, opschrijven) |
| 5 | Hoeveel schermen minstens | 4 |
