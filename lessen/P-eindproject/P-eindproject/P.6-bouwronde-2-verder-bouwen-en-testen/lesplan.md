# Lesplan P.6: Bouwronde 2, verder bouwen en testen

| | |
| --- | --- |
| **Code** | P.6 |
| **Domein** | P Eindproject kern |
| **Eindtermen** | A1 (ontwerpen en ontwikkelen: testen of het product aan de eisen voldoet), A3 (samenwerken: een gedeelde versie testen, bugs verdelen), D1 (programmacomponenten verder ontwikkelen), D2 (tests opschrijven, een fout herstellen en opnieuw testen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten; les 6 van het eindproject van 12 lessen |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | P.5 Bouwronde 1: de kern |
| **Volgende les** | P.7 Tussentijdse demo en feedback |
| **Voorkennis** | de dunste lijn, de kern en het afteken-punt, de stand-up, werken met ophalen, vastleggen en delen (P.5); het takenbord en een goede commitboodschap (P.4); gewoon geval, randgeval en ongeldig, en `assert` (D2.3); de vijf stappen van het debuggen: naspelen, inperken, vermoeden, herstellen, opnieuw testen (D2.2); een melding in drie delen en na een verandering alle tests opnieuw (D1.24); het zoekgebied (D1.23); uit P.2: eisen met acceptatiecriteria |

**Aanname over P.1 tot en met P.3** (gelezen in de lesplannen en in de antwoorden van P.1). P.2 levert een eisenlijst met moet, zou moeten, kan en nu niet, en bij elke moet-eis een acceptatiecriterium als Als-dan met echte getallen. P.3 levert schetsen van de schermen, gegevens met een voorbeeld en functiekaarten met een voorbeeldaanroep. De eisen in deze lessen hebben een code (M1, M2, M3 voor moet-eisen) die ik voor het voorbeeld verzin; een groep mag eigen codes of nummers gebruiken. De indeling in scherm, logica en gegevens is mijn eigen keuze om het werk te verdelen; ze volgt P.3 (schetsen, functiekaarten, gegevens) en is niet hetzelfde als de drie lagen van E1 (toepassing, besturingssysteem, hardware).

**Mijlpaal.** De mijlpaal van deze les is **mijlpaal 6: moet-eisen werken en zijn getest** (alle moet-eisen werken, de testtabel is ingevuld, eerste regelvraag aan elke leerling; docent), uit [Beoordeling eindproject](../P.1-een-kans-zien/antwoorden.md#beoordeling-eindproject). Dat is meer dan in 26 minuten bouwen past voor groepen met vier of meer moet-eisen: het afteken-punt hieronder is het onderdeel dat in de les kan, en wat ontbreekt maakt de groep thuis af. De docent tekent mijlpaal 6 af zodra alles er ligt, op een moment dat zij kiest (**nakijken:** P.7 heeft geen vast slot daarvoor, maar een groep die in het zelfstandig werken van P.7 klaar is, laat de testtabel en de bugkaarten zien; P.8 en P.9 vangen alleen een regelvraag op die in P.6 niet lukte). De eerste regelvraag aan elke leerling lukt in de les niet voor de hele klas; de docent doet er zoveel als lukt tijdens deel 2.

**Het voorbeeldproduct** is de aanwezigheidslijst voor Noor, trainer van een jeugdteam (P.4, P.5). M1: percentage aanwezig per speler. M2: aanwezigheid van een training invoeren. M3: een speler toevoegen. De kern uit P.5 toont Mila 80% en Joep 50%. De ontdekking van vandaag komt uit het randgeval dat P.5 liet liggen: Finn, een nieuwe speler zonder trainingen. `percentage` deelt dan door nul. De leerlingen in het voorbeeld heten Sam, Yara, Daan en Lotte.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij elk acceptatiecriterium van een eis een test opschrijven en zien welke eisen nog geen test hebben;
2. een rode test herstellen met de stappen van D2.2 en daarna alle tests opnieuw uitvoeren;
3. een gevonden bug als kaart op het bord zetten, met een melding in drie delen (wat ik deed, verwachtte, zag gebeuren) en een eigenaar.

Waarom dit ertoe doet: in P.7 laat de groep een demo zien aan een andere groep. Wat niet getest is, gaat daar stuk, voor het oog van iedereen. Een bug op het bord is een bug die iemand oplost; een bug in je hoofd verdwijnt pas als de gebruiker hem vindt. Het is ook A1: testen of het product doet wat de eisen zeggen.

De doelen komen op slide 6, na de ontdekking: de leerlingen zien eerst zelf dat een eis zonder test een eis is waarvan je het niet weet.

**Dit is een bouwles.** De instructie is 15 minuten (slide 2 en 4 tot en met 11, zonder de stand-up), daarna 26 minuten bouwen met een integratiemoment, en 4 minuten exit-ticket. De stand-up (3 minuten) opent de les. Er is geen aparte begeleide inoefening: de testtabel en de eerste reparatie in deel 1 zijn dat.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over een randgeval, wisbordjes | Schrijft een letter, steekt op |
| 0:02 | Stand-up | 3 | Loopt langs de borden | Doet de stand-up met de groep |
| 0:05 | Ontdekken | 4, 5 | Laat voorspellen welke criteria een test hebben, speelt de tabel af | Voorspelt, ziet de rode test |
| 0:09 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:10 | Uitleg stap 1 en voordoen | 7 | Herstelt een rode test in vijf stappen, dan alle tests | Voorspelt wat er verandert |
| 0:14 | Controle van begrip | 8, 9 | Twee wisbordvragen | Schrijft, steekt op |
| 0:16 | Uitleg stap 2, controle van begrip | 10, 11 | Legt de bugkaart uit, wisbordvraag | Schrijft, steekt op |
| 0:18 | Practicum, deel 1 | 12 | Loopt rond, begint bij groepen zonder afgetekende kern | Testtabel, alles uitvoeren, bugkaarten |
| 0:30 | Integratie | 13 | Zegt wat er gebeurt als alles samenkomt | Legt vast, deelt, haalt op, voert alle tests uit |
| 0:32 | Practicum, deel 2 | 14 | Loopt rond, tekent het afteken-punt af | Bouwt de volgende eis met test, repareert |
| 0:46 | Afsluiting (exit-ticket) | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 2 + 3 + 4 + 1 + 4 + 1 + 1 + 2 + 12 + 2 + 14 + 4 = 50 minuten (voorkennis, stand-up, ontdekken, doelen, voordoen, controle 2, controle 3, bugkaart met controle 4, deel 1, integratie, deel 2, exit-ticket).

Loopt de les uit: controle 4 (slide 11) vervalt dan; de bugmelding komt terug in het exit-ticket (vraag 3). Scheelt dat te weinig, dan doe ik slide 4 in twee klikken (klik 1 en 3). Controle 2 en 3 en het exit-ticket sla ik nooit over. Het bouwen zelf kort ik niet in; wat niet af is, is huiswerk. Valt er tijd weg in deel 2, dan vervalt opdracht 6 (vwo).

## Voorkennis activeren

**Slide 2, 2 minuten.** Eén ophaalvraag uit D1.23 en D2.3: welke test is een randgeval voor `percentage`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (0 van 0 trainingen).
- Wie A, B of D kiest, ziet een randgeval als "een andere invoer". Het zijn alle drie gewone gevallen.
- Vervolgvraag, mondeling: "Wat doet `percentage` bij 0 van 0?" Delen door nul. Dat vinden we zo.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5 | Een eis zonder test is een eis waarvan je het niet weet; elk criterium krijgt een test (zelf ontdekt) | Geen nieuwe soorten tests (D2.3 geeft die al) |
| 1 | 7 | Een rode test los je op met de vijf stappen van D2.2, en daarna voer je alle tests opnieuw uit: één reparatie kan een ander onderdeel raken | Geen debugger van de editor |
| 2 | 10 | Een bug krijgt een kaart op het bord, met de melding in drie delen en een eigenaar | Geen prioriteiten of urgentie; dat komt als de groep te veel kaarten heeft |

Bewust niet in deze les: nieuwe Python; een testprogramma met een bibliotheek (`assert` blijft); testen van het scherm met een programma (het scherm controleert de groep door te kijken, de logica met `assert`).

**Ontdekken (slide 4 en 5, 4 minuten).**

1. Slide 4: de tabel met vier criteria van M1, de eis die de kern uit P.5 bouwt. Voor klik 1 vraag ik (controle 1, zonder norm): "Hoeveel van deze vier criteria hebben nu een test? Schrijf het aantal op je bordje." Bordjes omhoog.
2. Klik 1: twee (Mila en Joep, uit P.5). Klik 2: voor elk criterium een test, nog niet uitgevoerd. "Welke gaat rood?" Bordjes omhoog.
3. Klik 3: de test van Finn is rood, `ZeroDivisionError`. Het zat al in de kern; niemand wist het.
4. Een leerling zegt de les in eigen woorden. Dan slide 5.

Vraag die helpt: "Wanneer wil je dit weten: nu, of als Noor het merkt?"

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** Eén klik per stand. De test van Finn is rood.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "De test van Finn is rood: `ZeroDivisionError`. Dat is het naspelen: de fout laat zich zien. Inperken: de melding noemt regel 2 van `percentage`. Daar deel ik door `trainingen`. Bij Finn is dat 0." |
| 1 | "Vermoeden: ik deel door nul. Herstellen: eerst kijken of er trainingen zijn; zo niet, `None` teruggeven. Mijn rode test is groen. Ben ik klaar? Nee." |
| 2 | "Opnieuw testen: niet alleen de rode test, alle tests. En ik kijk naar het scherm. Zonder de nieuwe regels stond er `Finn None%`: dat is de volgende bug, in een ander onderdeel. Eén reparatie kan iets raken waar ik niet aan dacht. Ik pas het scherm aan en loop alles opnieuw door." |

Slotzin: "Naspelen, inperken, vermoeden, herstellen, opnieuw testen. En na elke reparatie alle tests."

**Slide 10, 1 minuut. Een bug als kaart.** "Een bug zonder kaart verdwijnt: niemand weet dat hij bestaat. Een bug zonder eigenaar blijft liggen. De kaart heeft drie zinnen: wat ik deed, wat ik verwachtte, wat er gebeurde. Dan een eigenaar en een ronde." Voorbeeld: "Ik voegde Finn toe en voerde percentages uit. Ik verwachtte `nog geen training`. Het programma stopte met `ZeroDivisionError`. Eigenaar: Lotte, ronde 2."

## Begeleide inoefening en controle van begrip

Vier controlemomenten, naast de ophaalvraag. Bij moment 2, 3 en 4 ga ik pas verder als ongeveer 80% het goed heeft. Moment 1 is een voorspelling en heeft geen norm.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 4 | Hoeveel criteria hebben een test? Welke test gaat rood? | 2; de test van Finn | Voorspelling, geen doel | Niets: klik 3 laat het zien |
| 2 | 8 | Welke test hoort bij "Finn toont nog geen training"? | C (`percentage(finn) is None`) | 1 | Slide 4, klik 2 terug |
| 3 | 9 | Je repareert iets. Wat doe je daarna? | B (alle tests opnieuw uitvoeren) | 2 | Slide 7, klik 2 terug |
| 4 | 11 | Welke bugmelding is goed? | C (ik deed, verwachtte, zag) | 3 | Slide 10 terug en samen de drie delen invullen |

**Ik doe, wij doen, jij doet.** Ik doe voor (slide 7 en 10). De klas doet mee bij de controles. In deel 1 maakt de groep samen de testtabel voor de eigen eisen (wij doen); in deel 2 schrijft elke leerling de test en de code voor de eigen eis (jij doet).

Wat de foute antwoorden betekenen:

- Moment 2, antwoord A (het gewone geval): de leerling test iets anders dan het criterium. Antwoord B (`== 0`): hij bedenkt zelf wat eruit moet komen; het criterium zegt `None`. Antwoord D (`toon(finn) werkt`): geen test, een wens.
- Moment 3, antwoord A of D: de leerling vertrouwt op de reparatie. Antwoord C: hij controleert alleen wat hij repareerde; dat mist de tweede bug (het scherm).
- Moment 4, antwoord A of B: geen informatie om mee te beginnen. Antwoord D: wijst naar een persoon in plaats van naar het gedrag.

**Afteken-punt: de testtabel en de bugs (groep, 0:46).** De groep steekt de hand op. Ik doe vier dingen:

1. Ik kijk naar de testtabel op het groepsblad: elk criterium van elke gebouwde moet-eis heeft een test, in de gedeelde versie (na ophalen). Een eis die nog niet gebouwd is, staat als taak op het bord; zijn test schrijft de groep in deel 2, vóór de code. Een rode test omdat de code nog niet bestaat is een taak, geen bug.
2. Ik voer `tests.py` uit op de gedeelde versie. Voor elke rode test staat een bugkaart met drie delen en een eigenaar.
3. Minstens twee moet-eisen werken en slagen voor al hun tests (de kern uit P.5 en een tweede).
4. Ik stel één leerling per groep een regelvraag (mijlpaal 6 vraagt er één per leerling; ik doe er zoveel als lukt, en noteer naam en niveau 0 tot en met 3 zoals in P.1): ik wijs een regel aan in een functie die een ander typte, en vraag ook "welke stap van D2.2 doe je nu, en waarom?"

Een groep waarvan de kern uit P.5 niet is afgetekend, doet dat eerst, in deel 1; ik ga daar als eerste langs.

## Zelfstandig werken

**Slide 12 en 14, samen 26 minuten (12 plus 14)**, met de integratie (slide 13, 2 minuten) ertussen. Alleen starten als moment 2 en 3 goed gingen; valt dat tegen, dan eerst slide 7 (klik 0 en 1) nog een keer.

| Opdracht op het werkblad | Inhoud | Richttijd | Deel |
| --- | --- | --- | --- |
| 1 | De testtabel: per criterium van de eisen die al gebouwd zijn een test opschrijven (de rest volgt in opdracht 4, test eerst) | 5 minuten | 1 |
| 2 | Alle tests uitvoeren op de gedeelde versie, rood naar een bugkaart | 4 minuten | 1 |
| 3 | Eén rode test herstellen met de vijf stappen (D2.2), alle tests opnieuw | 3 minuten | 1 |
| | Integratie: vastleggen, delen, ophalen, alles uitvoeren | 2 minuten | integratie |
| 4 | De volgende moet-eis door alle onderdelen, met de test eerst | 10 minuten | 2 |
| 5 | Rode tests en bugkaarten afwerken, bord bijwerken, afteken-punt | 4 minuten | 2 |
| 6 | Vwo: het afrondingsgeval (12,5 procent) | 5 minuten | huiswerk (in de les alleen als opdracht 4 sneller af is) |

Haalbaarheid: dit is krap. Een test opschrijven voor één criterium kost een leerling 1 à 2 minuten; een groep van vier met vijf criteria kost 5 minuten als ze verdeeld worden. Een eis door alle onderdelen is in 10 minuten alleen haalbaar als de eis klein is (zoals M3, een speler toevoegen); M2 (aanwezigheid invoeren) is voor veel groepen een deel van het huiswerk. Zo is het gepland: het afteken-punt vraagt twee eisen, niet drie.

Tijdbewaking:

- 0:18: groepen zonder afgetekende kern eerst.
- 0:24: wie nog geen uitslag van `tests.py` heeft: eerst helpen. Meestal ontbreekt een `import` of staat de test in het verkeerde bestand.
- 0:30: integratie (slide 13).
- 0:44: "Alles vastleggen, delen, bord bijwerken."

Wat ik veel zie, en wat ik dan vraag:

- Een test die altijd slaagt, omdat hij de uitkomst van de code overneemt: "Waar komt het verwachte antwoord vandaan? Uit het criterium?"
- Een bug repareren zonder kaart: "Waar staat dit op het bord?"
- Een reparatie en dan alleen de rode test: "Welke tests voer je nu uit?"
- Een groep die alles tegelijk beproeft: "Wat is het zoekgebied?"

Ik geef geen code. Ik wijs naar het criterium of naar de regel van de melding.

**Huiswerk:** de eigen test en functie afmaken (M2 of de volgende eis als die niet af is), het bord bijwerken, openstaande bugkaarten bekijken en de opdrachtkaart voor de demo van P.7 maken (de eerste bladzijde van werkblad P.7, ongeveer 5 minuten: P.7 rekent erop). Havo ongeveer 15 tot 20 minuten, vwo ongeveer 20 tot 25 minuten (opdracht 6 erbij).

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Eerst vastleggen en delen. Dan vier vragen op een briefje, alleen, naam erop, inleveren bij de deur:

1. Schrijf een test voor één criterium van jullie product, met invoer en verwacht. (doel 1)
2. Een rode test is hersteld. Wat doe je dan? (doel 2) Goed: alle tests opnieuw uitvoeren.
3. Schrijf een bugkaart voor een bug die je kent: wat ik deed, verwachtte, zag gebeuren, eigenaar. (doel 3)
4. Wat snap je nog niet?

Na de les sorteer ik de briefjes op vraag 2. Groepen die "alleen de rode test" schrijven, bezoek ik in P.7 het eerst, tijdens de voorbereiding op de demo.

Slide 16 is de vooruitblik: P.7, de demo voor een andere groep.

## Differentiatie havo/vwo

- **Havo:** de testtabel met een gewoon geval en een randgeval per moet-eis; de vijf stappen als checklist op het werkblad.
- **Vwo:** daarnaast de drie soorten tests uit D2.3 (gewoon, rand, ongeldig) per eis, en opdracht 6: een afrondingsgeval. `round(12.5)` geeft in Python 12, niet 13: Python rondt een half naar het dichtstbijzijnde even getal. Is dat een bug of een keuze? Het criterium van de gebruiker beslist; de groep schrijft er een test voor.
- **Sneller klaar (beide):** de test van de volgende eis opschrijven voordat er code is; of de bugkaarten van een andere groep lezen en één test voorstellen.
- **Meer steun nodig:** op het werkblad staat de testtabel van de aanwezigheidslijst als voorbeeld, en de vijf stappen als vragen.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Als het gewone geval werkt, werkt de eis | Alleen tests met een speler met trainingen | Slide 4: de test van Finn |
| De test haalt zijn antwoord uit de code | `assert f(x) == f(x)` of het antwoord uit de uitvoer overgenomen | Het verwachte antwoord komt uit het criterium, vooraf opgeschreven |
| Na een reparatie is alleen de rode test belangrijk | Voert één test uit | Slide 7, klik 2: het scherm brak mee |
| Een rode test is een mislukking | "We zijn niet klaar" | Een rode test met een bugkaart en eigenaar is goed; een eis zonder test niet |
| Een bug oplossen kan stilletjes | Repareert zonder kaart | Slide 10: zonder kaart weet de groep niet wat er verandert |
| Een bug is de schuld van de eigenaar van de functie | "Dat is Lottes fout" | De kaart beschrijft gedrag, geen persoon (slide 11, antwoord D) |
| Alleen het onderdeel met de fout moet veranderen | Past `percentage` aan en vergeet het scherm | Slide 7: opnieuw testen en kijken naar elk onderdeel |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- P.6` vanuit `tooling/projects/informatica`). Slide 4 gebruikt het eigen onderdeel `Eistest`, slide 7 het gedeelde onderdeel `Vangnet`, slide 3, 12 en 14 `Timer`. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- [Werkblad](werkblad.md), één per leerling, en het groepsblad (testtabel, bugkaarten, opdracht 1 en 2) één per groep. De [antwoorden](antwoorden.md) bevatten `tests.py` van de aanwezigheidslijst met uitvoer, de reparatie in vijf stappen en de afteklijst.
- Het takenbord, de eisenlijst uit P.2 en het delen van versies zoals in P.5.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Python 3 op elke computer. De uitvoer in de antwoorden is gemaakt met Python 3.13. `ZeroDivisionError: division by zero` heeft in elke versie van Python 3 dezelfde laatste regel; de regel met `~~~^^^` onder de code staat pas vanaf Python 3.11 in de melding.
