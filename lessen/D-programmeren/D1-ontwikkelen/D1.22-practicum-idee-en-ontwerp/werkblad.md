# Werkblad D1.22: Eigen programma 1: idee, eisen en ontwerp

Naam: ............................................  Klas: ..............  Partner: ............................................

**Dit leer je.** Je bedenkt zelf een programma en maakt er een plan voor.

**Bewaar dit werkblad.** Je gebruikt het vier lessen en levert het in les 4 in, samen met je programma.

## De opdracht

Je bouwt in vier lessen met z'n tweeën een eigen programma in Python. Het programma werkt met tekst: `input` en `print`. Alleen werken kan als je dat met je docent afspreekt; de eisen blijven dan hetzelfde.

| Les | Wat je doet | Mijlpaal: een punt waar iemand controleert |
| --- | --- | --- |
| 1 (vandaag) | Idee, eisen en ontwerp | 1: het ontwerp is goedgekeurd |
| 2 | De kern bouwen en testen | 2: het geraamte draait (je hoofdprogramma met voorlopige versies). 3: de kern werkt |
| 3 | Uitbreiden en opknappen | 4: één uitbreiding werkt en alle tests zijn opnieuw gedaan |
| 4 | Afronden, presenteren en terugkijken | 5: ingeleverd en gedemonstreerd |

> **Zo werk je samen.** De **typer** typt. De **meelezer** leest het ontwerp voor, bedenkt de test en let op fouten. Na elke functie wissel je. Ieder typt minstens één functie van de kern. Aan het eind van elke les hebben jullie allebei het programma.

## Basiseisen

Welk idee je ook kiest, je programma voldoet aan deze eisen.

| | Havo | Vwo |
| --- | --- | --- |
| Functies | minstens drie eigen functies | minstens vier eigen functies |
| | minstens twee functies hebben een parameter, minstens twee geven iets terug met `return` | hetzelfde |
| Gegevens | een lijst of een dictionary | een lijst van dictionaries |
| Herhaling en keuze | een lus en een `if` | hetzelfde |
| Extra | een tekstbestand of een bibliotheek (`random`, `math`) | een tekstbestand lezen of schrijven |
| Uitbreidingen | minstens één gebouwd | minstens twee gebouwd |
| Leesbaar | je code voldoet aan de vijf vragen voor leesbare code (D1.20) | hetzelfde |

## Zo word je beoordeeld

| Onderdeel | Telt voor | Samen of alleen |
| --- | --- | --- |
| Eisen en ontwerp (dit werkblad) | 15% | samen |
| De kern werkt en het programma voldoet aan de basiseisen | 25% | samen |
| Uitbreidingen | 10% | samen |
| Testen | 10% | samen |
| Leesbare code | 10% | samen |
| Samenwerken: planning, logboek, feedback aan een ander tweetal | 10% | alleen |
| Je eigen code uitleggen | 15% | alleen |
| Demo en terugblik | 5% | alleen |

## Eigen werk

1. Hulp vragen om iets te **begrijpen** mag altijd: aan je docent, een klasgenoot, de documentatie. Of je daarvoor ook een AI-hulp mag gebruiken, hoor je van je docent.
2. Code van iemand anders of van een AI-hulp neem je **niet** over. Vind je ergens een kort stukje dat je wilt gebruiken (hoogstens vijf regels), dan zet je in je logboek waar het vandaan komt.
3. Je moet **elke regel** van je programma kunnen uitleggen, ook de regels die je partner typte. Tijdens het bouwen stelt je docent jou een vraag over een regel van je partner. Wat je niet kunt uitleggen, telt niet mee.

## Het menu

Kies één idee of bedenk zelf iets. De uitleenlijst uit de les mag je niet kiezen.

| | Idee | Een kern zou kunnen zijn | Ideeën voor uitbreidingen |
| --- | --- | --- | --- |
| 1 | **Woordjes overhoren.** Het programma overhoort woorden uit een andere taal. | alle woorden vragen, goed of fout zeggen, de score en een oordeel geven | willekeurige volgorde, foute woorden nog een keer, hoofdletters maken niet uit, woorden uit een bestand |
| 2 | **Cijferoverzicht.** Je houdt je cijfers per vak bij. | een cijfer toevoegen, alle cijfers tonen, het gemiddelde geven | onvoldoendes tellen, gemiddelde van één vak, bewaren in een bestand, "wat moet ik halen?" |
| 3 | **Kantinekassa.** De kassa rekent een bestelling af. | producten en aantallen vragen tot de klant klaar is, het totaal en een bon tonen | korting, een onbekend product weigeren, de bon in een bestand, de omzet van de dag |
| 4 | **Stembus.** De klas kiest uit een paar mogelijkheden. | de mogelijkheden tonen, stemmen tot er gestopt wordt, de winnaar geven | een ongeldige stem weigeren, de hele uitslag tonen, gelijkspel melden, de uitslag bewaren |
| 5 | **Dobbelspel.** Gooi zo vaak je durft: bij een 1 ben je de punten van je beurt kwijt. | één speler: gooien tot je stopt of 1 gooit, punten optellen tot het doel is gehaald | de computer speelt mee, een record in een bestand, alle worpen tonen |
| 6 | **Tekstavontuur.** De speler kiest zijn weg door een verhaal. | drie plekken, op elke plek een keuze, een rugzak met voorwerpen, winnen of verliezen | levens of punten, toeval, meer plekken, de afloop bewaren |
| 7 | **Eigen idee.** | drie eisen, in één les te bouwen | |

Vwo: bij idee 5 en 6 heb je niet vanzelf een lijst van dictionaries. Bedenk er een, bijvoorbeeld de spelers met hun punten, of de plekken in je verhaal.

Een eigen idee wordt goedgekeurd als je drie keer ja zegt. Werkt het met alleen tekst? Is de kern in één les te bouwen? Heb je een lijst of een dictionary nodig?

> **Wie schrijft wat?** Stap 1 tot en met 6 vul je samen in, op één werkblad met twee namen. De ander maakt er een foto van. Dat doe je alle vier de lessen zo. Logboek, meldingen, tops en tips en het terugkijken schrijft ieder op zijn eigen werkblad.

## Stap 1: ons idee

Wij maken: ............................................................................

Voor wie is het, en wat heeft die eraan? ............................................................................

## Stap 2: de eisen

Een eis begint met "Het programma" en je kunt hem testen. De **kern** is klein en doet al iets nuttigs. Een **uitbreiding** maakt het beter, maar het programma werkt ook zonder.

**De kern** (drie eisen, hoogstens vier)

> **Zo werkt het.** Voorbeeld voor de uitleenlijst. Eis: het programma toont alle spullen met een nummer. Test: ik voeg "boek, Noor" toe en kies "toon"; ik zie "1 boek, Noor".

| nr | Het programma … | Test: wat typ ik, en wat moet ik dan zien? |
| --- | --- | --- |
| K1 | | |
| K2 | | |
| K3 | | |
| K4 | | |

**Uitbreidingen** (schrijf er minstens twee op, in de volgorde waarin je ze wilt bouwen)

| nr | Het programma … |
| --- | --- |
| U1 | |
| U2 | |
| U3 | |

Idee en kern goedgekeurd: ............

## Stap 3: de gegevens

Wat moet het programma onthouden? Kies de structuur en schrijf **één voorbeeld** helemaal uit, met echte waarden.

- Eén ding met een paar eigenschappen die een naam hebben: een dictionary.
- Veel dingen van dezelfde soort: een lijst.
- Veel dingen met elk een paar eigenschappen: een lijst van dictionaries.

Onze structuur: ............................................................................

Ons voorbeeld:

```text



```

## Stap 4: de deeltaken

Teken de boom: bovenaan je programma, daaronder de deeltaken. Elke deeltaak begint met een werkwoord en doet één ding. Zet een sterretje bij de deeltaak die in het hoofdprogramma blijft (de regels onderaan, buiten een `def`).

```text





```

## Stap 5: de functiekaarten

Zet een functie alleen iets op het scherm en geeft hij niets terug? Schrijf dan bij "eruit": niets, laat zien.

| naam van de functie | erin (parameters) | eruit (return) | bij welke eis? | wie typt hem? |
| --- | --- | --- | --- | --- |
| voorbeeld: `tel_spullen` | de lijst, een naam | een getal | K3 | Noor |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

## Stap 6: het planningsblad

Vul vandaag de kolom "ons plan" in. De andere twee kolommen vul je aan het eind van elke les in.

| Les | Mijlpaal | Ons plan: wat is af aan het eind van de les? | Echt af? | Zo niet: wat doen we, en wanneer? |
| --- | --- | --- | --- | --- |
| 1 | 1: ontwerp goedgekeurd | | | |
| 2 | 2: geraamte draait | | | |
| 2 | 3: kern werkt | | | |
| 3 | 4: uitbreiding werkt | | | |
| 4 | 5: ingeleverd, demo | | | |

**Afspraken**

- Zo krijgen we aan het eind van elke les allebei het programma: ............................................................................
- Is één van ons ziek, dan: ............................................................................
- Wat we thuis doen, en wie: ............................................................................

Mijlpaal 1, ontwerp goedgekeurd: ............

## Stap 7 (extra): maak je ontwerp stuk

Bedenk iets wat een gebruiker kan typen waardoor je programma fout gaat. Welke functie moet dat opvangen?

Wat typt de gebruiker: ............................................ Functie: ............................................

## Logboek les 1 (ieder voor zich)

Wat heb ik vandaag gedaan? ............................................................................

Wat deed mijn partner? ............................................................................

Hulp of bronnen die ik heb gebruikt: ............................................................................

## Huiswerk

Maak het ontwerp af (stap 3 tot en met 6) en schrijf bij elke kern-eis een test in de tabel van stap 2. Typen mag nog niet.

Vwo: schrijf bij één kern-eis ook een randgeval op, bijvoorbeeld een lege lijst of een naam die niet voorkomt. Zo'n test op de rand van wat kan heet een randgeval.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Stap 1, hint 1.** Waar houd jij zelf een lijstje van bij? Of kijk in het menu.
- **Stap 1, hint 2.** Lees in het menu de kolom met de kern. Kies een idee waarvan je alle drie de dingen snapt.
- **Stap 2, hint 1.** Wat moet de gebruiker minstens kunnen om er iets aan te hebben?
- **Stap 2, hint 2.** Begin met "Het programma toont". Schrijf daarnaast wat je typt en wat je dan op het scherm ziet.
- **Stap 3, hint 1.** Kijk in je eisen. Van welk ding bewaar je er meer dan één?
- **Stap 3, hint 2.** Schrijf eerst op wat je van één zo'n ding weet. Zet dat daarna tussen accolades.
- **Stap 4, hint 1.** Kijk naar elke eis. Welk werkwoord zit erin?
- **Stap 5, hint 1.** Wat moet de functie weten om zijn werk te doen? Dat gaat erin.
- **Stap 5, hint 2.** Heeft het hoofdprogramma daarna iets nodig, zoals een getal? Dan komt dat eruit.
