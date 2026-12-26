# Lesplan P.6: Eindproject 6: verder bouwen en testen

De kern werkt, zegt de groep. Maar hoeveel van de vier criteria hebben een test? Twee, en bij een van de andere gaat het mis zodra je het probeert. De leerlingen maken bij elk criterium van hun eigen eisen een test, herstellen wat rood wordt en draaien daarna alles opnieuw. Fouten krijgen een kaart op het bord met een naam erop, zodat er niets blijft liggen. Ondertussen bouwen ze verder.

| | |
| --- | --- |
| **Code** | P.6 |
| **Domein** | P Eindproject kern |
| **Eindtermen** | A1 (ontwerpen en ontwikkelen: testen of het product aan de eisen voldoet), A3 (samenwerken: een gedeelde versie testen, bugs verdelen), D1 (programmacomponenten verder ontwikkelen), D2 (tests opschrijven, een fout herstellen en opnieuw testen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten; les 6 van het eindproject van 12 lessen |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | P.5 Eindproject 5: de kern bouwen |
| **Volgende les** | P.7 Eindproject 7: demo en feedback |
| **Voorkennis** | de dunste lijn, de kern en het afteken-punt, de stand-up, werken met ophalen, vastleggen en delen (P.5); het takenbord en een goede commitboodschap (P.4); gewoon geval, randgeval en ongeldig, en `assert` (D2.3); de vijf stappen van het debuggen: naspelen, inperken, vermoeden, herstellen, opnieuw testen (D2.2); een melding in drie delen en na een verandering alle tests opnieuw (D1.24); het zoekgebied (D1.23); uit P.2: eisen met acceptatiecriteria |

**Aanname over de buren.** De groepen hebben een eisenlijst met criteria (P.2), functiekaarten (P.3), een bord (P.4) en een kern die draait (P.5). Scherm, logica en gegevens zijn de onderdelen uit het ontwerp van P.3.

**Het voorbeeldproduct** is de aanwezigheidslijst voor Noor (P.4, P.5). De kern toont Mila 80% en Joep 50%. De ontdekking van vandaag is het randgeval dat P.5 liet liggen: Finn, een nieuwe speler zonder trainingen, waardoor `percentage` door nul deelt.

**Het project.** Mijlpaal 6 is: alle moet-eisen werken en zijn getest, met een eerste regelvraag aan elke leerling. Dat past niet helemaal in deze les. Het afteken-punt hieronder is het deel dat in de les kan; de rest maakt de groep thuis af, en je tekent de mijlpaal af in P.7 zodra een groep klaar is. Stel in deel 2 zoveel regelvragen als lukt.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij elk acceptatiecriterium van een eis een test **opschrijven** (toepassen) en zien welke eisen nog geen test hebben. Je laat het zien door per criterium invoer en verwacht uit het criterium te schrijven (controle 2, werkblad opdracht 1, exit-ticket vraag 1);
2. een rode test **herstellen** met de stappen van D2.2 en daarna alle tests opnieuw uitvoeren (toepassen). Je laat het zien door de vijf stappen in te vullen en te zeggen dat je daarna alle tests uitvoert (controle 3, werkblad opdracht 3, exit-ticket vraag 2);
3. een gevonden bug als kaart op het bord **noteren** (toepassen), met een melding in drie delen (wat ik deed, verwachtte, zag gebeuren) en een eigenaar. Je laat het zien door de drie zinnen en de eigenaar op te schrijven (controle 4, exit-ticket vraag 3).

De doelen komen op slide 6, nadat de klas zelf heeft gezien dat je van een eis zonder test niet weet of hij werkt. Zeg erbij: "In P.7 laten jullie een demo zien. Wat niet getest is, gaat daar stuk."

Dit is een bouwles: 3 minuten stand-up, 15 minuten klassikaal, 28 minuten bouwen en 4 minuten exit-ticket. De testtabel en de eerste reparatie in deel 1 zijn de begeleide inoefening.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een randgeval | Schrijft een letter op |
| 0:02 | Stand-up | 3 | Loopt langs de borden | Doet de stand-up |
| 0:05 | Ontdekken | 4 en 5 | Laat voorspellen welke criteria een test hebben | Voorspelt, ziet de rode test |
| 0:09 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:10 | Voordoen | 7 | Herstelt een rode test, voert alle tests uit | Voorspelt wat er verandert |
| 0:14 | Controle 2 en 3 | 8 en 9 | Twee wisbordvragen | Schrijft letters op |
| 0:16 | Uitleg en controle 4 | 10 en 11 | De bugkaart | Schrijft een letter op |
| 0:18 | Bouwen, deel 1 | 12 | Begint bij groepen zonder afgetekende kern | Opdracht 1 tot en met 3 |
| 0:30 | Samenvoegen | 13 | Zegt wie wat doet | Legt vast, deelt, voert alle tests uit |
| 0:32 | Bouwen, deel 2 | 14 | Tekent af, stelt regelvragen | Opdracht 4 en 5 |
| 0:46 | Afsluiting | 15 en 16 | Exit-ticket | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 4 minuten, en de klas voorspelt bij elke klik.

> **Loopt de les uit?** Sla controle 4 (slide 11) over; de bugkaart komt terug in het exit-ticket. Doe slide 4 in twee klikken (1 en 3). Kort het bouwen niet in, en laat opdracht 6 dan thuis doen. Sla controle 2 en 3 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** "Welke test is een randgeval voor `percentage`?" Bordjes tegelijk omhoog.

- Goed: C, 0 van 0 trainingen.
- A, B of D: gewone gevallen. De leerling denkt dat elke andere invoer een randgeval is.

Vraag daarna mondeling: "Wat doet `percentage` bij 0 van 0?" Delen door nul; dat komt zo terug. Vraag dan, met een naamstokje: "Je programma geeft een fout. Wat is de eerste stap van het debuggen?" Goed: naspelen, de fout eerst zelf laten zien.

**Slide 3, 3 minuten.** De stand-up uit P.5. Loop langs de borden.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 en 5 | Van een eis zonder test weet je niet of hij werkt; elk criterium krijgt een test | Nieuwe soorten tests |
| 1 | 7 | Een rode test herstel je met de vijf stappen; daarna voer je alle tests opnieuw uit | De debugger van de editor |
| 2 | 10 | Een bug krijgt een kaart met een melding in drie delen en een eigenaar | Prioriteiten |

Er komt geen nieuwe Python bij. Het scherm controleert de groep door te kijken, de logica met `assert`.

**Slides 4 en 5, 4 minuten.**

1. Slide 4: vier criteria van M1. Vraag voor klik 1: "Hoeveel van deze vier criteria hebben nu een test?" Bordjes omhoog (moment 1).
2. Klik 1: twee, Mila en Joep uit P.5. Klik 2: elk criterium een test, nog niet uitgevoerd. "Welke wordt rood?"
3. Klik 3: de test van Finn is rood, `ZeroDivisionError`. De fout zat al in de kern; niemand wist het.
4. Een leerling legt het uit in eigen woorden. Dan slide 5.

Helpende vraag: "Wanneer wil je dit weten: nu, of als Noor het merkt?"

**Verbinding:** elke test hoort bij een criterium uit P.2 (slide 4), en de bugkaart is de melding in drie delen uit D1.24 (uitbreiden en opknappen), nu op het bord van P.4 (slide 10).

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** Zeg bij elke klik de waarden hardop: "Bij Finn is `trainingen` 0. Dan deel ik 0 door 0. Dat kan niet."

| Klik | Wat je zegt |
| --- | --- |
| 0 | "De test van Finn is rood: `ZeroDivisionError`. Dat is het naspelen. Inperken: de melding noemt regel 2 van `percentage`. Daar deel ik door `trainingen`, en bij Finn is dat 0." |
| 1 | "Vermoeden: ik deel door nul. Herstellen: eerst kijken of er trainingen zijn; zo niet, `None` teruggeven. De rode test is groen. Ben ik klaar? Nee." |
| 2 | "Opnieuw testen: alle tests, en ik kijk naar het scherm. Daar stond nu `Finn None%`: een tweede bug, in een ander onderdeel. Ik pas het scherm aan en loop alles opnieuw door." |

Slotzin: "Naspelen, inperken, vermoeden, herstellen, opnieuw testen. En na elke reparatie alle tests." Laat een leerling bij klik 2 uitleggen waarom je alle tests uitvoert. Haakt iemand af, ga dan een klik terug en laat de waarde van `trainingen` noemen.

**Slide 10, 1 minuut.** "Een bug zonder kaart verdwijnt: niemand weet dat hij bestaat. Een bug zonder eigenaar blijft liggen." Voorbeeld: "Ik voegde Finn toe en toonde de percentages. Ik verwachtte 'nog geen training'. Het programma stopte met `ZeroDivisionError`. Eigenaar: Lotte, ronde 2."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga bij moment 2, 3 en 4 pas verder als ongeveer 80% het goed heeft; moment 1 is een voorspelling. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 4 | Hoeveel criteria hebben een test? Welke wordt rood? | 2; Finn | voorspelling | Klik 3 laat het zien |
| 2 | 8 | Welke test hoort bij "Finn toont nog geen training"? | C | 1 | Terug naar slide 4, klik 2 |
| 2b | 8 | "Het scherm is mooi." Is dat een acceptatiecriterium? (ja of nee) | Nee | 1 | Vraag: "Hoe zie je dat het waar is?" Een criterium is te controleren |
| 2c | 8 | `assert percentage(finn) == percentage(finn)`. Is dat een test? (ja of nee) | Nee | 1 | Vraag: "Waar komt het verwachte antwoord vandaan?" Uit het criterium |
| 3 | 9 | Je hebt iets hersteld. Wat doe je daarna? | B (alle tests) | 2 | Terug naar slide 7, klik 2 |
| 4 | 11 | Welke bugmelding is goed? | C | 3 | Vul samen de drie delen in |
| 4b | 11 | "Percentage is stuk." Is dat een bugkaart? (ja of nee) | Nee | 3 | Vraag: "Wat deed je, wat verwachtte je, wat zag je?" Dat staat er niet |

Wat een fout antwoord betekent:

- Moment 2, A: test het gewone geval. B (`== 0`): bedenkt zelf de uitkomst; het criterium zegt `None`. D: een wens, geen test.
- Moment 2b, ja: de leerling ziet een smaak als een criterium. Moment 2c, ja: hij laat de code haar eigen antwoord bepalen.
- Moment 3, A of D: vertrouwt op de reparatie. C: test alleen wat hij herstelde en mist de tweede bug.
- Moment 4, A of B: geen informatie om mee te beginnen. D: wijst een persoon aan in plaats van gedrag.
- Moment 4b, ja: de leerling ziet een oordeel als een melding.

**Wij doen, slide 12.** Vul samen de Finn-rij van het voorbeeld op het werkblad in: invoer en verwacht. Help met een vraag: "Wat zegt het criterium?" Daarna vult elke groep de eigen testtabel in (opdracht 1).

**Afteken-punt (groep, rond 0:46).**

1. Elk criterium van elke gebouwde moet-eis heeft een test in de gedeelde versie. Een eis zonder code is een taak, geen bug.
2. Voer `tests.py` uit op de gedeelde versie. Elke rode test heeft een bugkaart met een eigenaar.
3. Minstens twee moet-eisen werken en slagen voor al hun tests.
4. Stel een regelvraag over een functie die een ander typte, en vraag: "Welke stap van het debuggen doe je nu, en waarom?" Noteer naam en niveau (0 tot en met 3). De vraag over de stap van het debuggen telt niet mee voor het niveau.

Een groep met een rode test, een bugkaart en een eigenaar tekent af; een groep zonder tests niet. Teken bij een groep zonder afgetekende kern eerst de kern af.

## Zelfstandig werken

**Slides 12 tot 14, 28 minuten.** Begin pas als moment 2 en 3 goed gingen; laat anders slide 7 (klik 0 en 1) nog eens zien. De eerste twee minuten van elk deel werkt iedereen zonder hulp.

| Opdracht | Inhoud | Tijd | Deel |
| --- | --- | --- | --- |
| 1 | De testtabel (de Finn-rij doe je samen voor) | 5 minuten | 1 |
| 2 | Voorspellen en alle tests uitvoeren, rood wordt een bugkaart | 4 minuten | 1 |
| 3 | Eén rode test herstellen in vijf stappen | 3 minuten | 1 |
| | Samenvoegen: vastleggen, delen, ophalen, alles uitvoeren (slide 13) | 2 minuten | |
| 4 | De volgende moet-eis, test eerst | 10 minuten | 2 |
| 5 | Klaar voor het afteken-punt? | 4 minuten | 2 |
| 6 | Hoe rondt Python af? (vwo) | 5 minuten | thuis, of als opdracht 4 snel af is |

Een kleine eis (zoals een speler toevoegen) past in 10 minuten; een grotere wordt huiswerk. Daarom vraagt het afteken-punt twee werkende eisen, niet alle.

Wie bij moment 2 of 3 fout zat, begint met jou aan opdracht 1. Geef geen code; wijs naar het criterium of naar de regel in de melding.

Tijdbewaking:

- 0:18: eerst de groepen zonder afgetekende kern.
- 0:24: help wie nog geen uitslag van `tests.py` heeft. Meestal ontbreekt een `import`.
- 0:44: "Alles vastleggen, delen, bord bijwerken."

Wat je vaak ziet, en wat je dan vraagt:

| Wat je ziet | Wat je vraagt |
| --- | --- |
| Een test die de uitkomst van de code overneemt | "Waar komt het verwachte antwoord vandaan?" |
| Een reparatie zonder kaart | "Waar staat dit op het bord?" |
| Na een reparatie alleen de rode test | "Welke tests voer je nu uit?" |
| Alles tegelijk proberen | "Wat is het zoekgebied?" |

**Huiswerk** (ongeveer 15 tot 20 minuten): test en functie afmaken, bord en bugkaarten bijwerken, logboek, en de opdrachtkaart voor de demo (eerste bladzijde van werkblad P.7). Vwo ook opdracht 6. Zonder computer: test en functie op papier.

## Afsluiting (exit-ticket)

**Slides 15 en 16, 4 minuten.** Eerst vastleggen en delen. Dan vier vragen op een briefje, alleen, met naam:

1. Schrijf een test voor één criterium van jullie product, met invoer en verwacht. (doel 1)
2. Een rode test is hersteld. Wat doe je dan? (doel 2)
3. Schrijf een bugkaart voor een bug die je kent: wat ik deed, verwachtte, zag gebeuren, eigenaar. (doel 3)
4. Wat snap je nog niet?

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, vraag dan in P.7 eerst bij die groepen: "Welke tests voer je uit na een reparatie?" Heeft minder dan 80% vraag 1 goed, laat die groepen in P.7 één test uit hun tabel voorlezen.

Slide 16: "Volgende les laten jullie een demo zien aan een andere groep."

## Differentiatie havo/vwo

- **Havo:** per moet-eis een gewoon geval en een randgeval; de vijf stappen als tabel op het werkblad.
- **Vwo:** daarnaast een ongeldige invoer per eis (D2.3) en opdracht 6. `round(12.5)` geeft 12, want Python rondt een half af naar het even getal. Is dat een bug of een keuze? De gebruiker beslist; de groep legt het vast in een test.
- **Sneller klaar:** de extra opdracht: een fout vinden terwijl alle tests groen zijn.
- **Meer steun nodig:** het voorbeeld van de aanwezigheidslijst op het werkblad.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Acceptatiecriterium | criterium | De zin uit de eisenlijst die zegt wanneer een eis klaar is | Mila met 8 van 10 toont 80% | "Het scherm is mooi" |
| Test | test | Een `assert` met invoer en een verwacht antwoord uit het criterium | `percentage(finn) is None` | Eén keer kijken of het werkt |
| Bugkaart | bugkaart | Een kaart met wat ik deed, verwachtte en zag, en een eigenaar | De kaart van Finn | "Percentage is stuk" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Werkt het gewone geval, dan werkt de eis | Moment 2, A | Slide 4: voorspellen welke test rood wordt | De test van Finn | [Bijlsma e.a. (2021)](https://doi.org/10.1109/ICSE-SEET52601.2021.00029), par. V-B, 'Happy path testing' |
| Een test bedenk je vanuit de code in plaats van vanuit het criterium | Moment 2, B; `assert f(x) == f(x)` | "Waar komt het antwoord vandaan?" | Het antwoord komt uit het criterium | [Bijlsma e.a. (2021)](https://doi.org/10.1109/ICSE-SEET52601.2021.00029), par. VII-A |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (één per leerling).
- Het takenbord, de eisenlijst uit P.2 en het delen van versies zoals in P.5.
- Werkblad P.7, één per leerling: opdracht 1 is huiswerk.
- Python 3 op elke computer. De regel met `~~~^^^` onder een fout staat er pas vanaf Python 3.11; de laatste regel is in elke versie gelijk.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
