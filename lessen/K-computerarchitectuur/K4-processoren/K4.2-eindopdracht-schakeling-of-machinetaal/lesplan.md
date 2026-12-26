# Lesplan K4.2: Eindopdracht: een schakeling of machinetaalprogramma maken

Twee leerlingen maakten dezelfde schakeling. De een schrijft dat het goed werkt, de ander noemt getallen, een keuze en een reden. Wie krijgt het hoogste cijfer? Na die vergelijking weet de klas wat er in een goede verantwoording hoort. Dan kiezen de leerlingen hun eindopdracht, een schakeling of een programma in machinetaal, en schrijven ze vooraf op hoe ze die gaan testen.

| | |
| --- | --- |
| **Code** | K4.2 |
| **Domein** | K Computerarchitectuur (keuzethema), subdomein K4 Variatie in computerarchitectuur |
| **Eindtermen** | K2 (eenvoudige schakelingen op bitniveau construeren), K3 (een eenvoudig programma in machinetaal schrijven aan de hand van een instructieset), K4 (variatie in computerarchitectuur verklaren uit technologische ontwikkelingen en toepassingsdomeinen), K1 (rekenen met formules, bij de schakeling), A1 (ontwerpen en ontwikkelen: plannen, bouwen, testen en terugkijken) |
| **Niveau** | havo en vwo, met eigen eisen voor havo en vwo |
| **Duur** | 50 minuten in de les (startles), daarna ongeveer 2 uur (havo) of 3 uur (vwo) thuis; sluit het thema Computerarchitectuur af |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | K4.1 Waarom chips van telefoon tot supercomputer verschillen |
| **Volgende les** | geen: dit is de laatste les van het thema Computerarchitectuur |
| **Voorkennis** | de oefenmachine, de instructiekaart, een programma schrijven met geheugenplan, tijdelijke cel en spoortabel (K3.1, K3.2: [lesplan K3.2](../../K3-machinetaal/K3.2-programmeren-in-machinetaal/lesplan.md)); de drie vragen grens, werk en instructies, en de afweging tussen instructies, cellen en chip (K4.1: [lesplan](../K4.1-waarom-chips-verschillen/lesplan.md)); waarheidstabellen, formules en de poorten AND, OR, NOT en XOR (K1.1, K1.2, K2.1, K2.2), de volledige opteller (K2.2) en de rekeneenheid (K2.4); gewone gevallen, randgevallen en een test vooraf opschrijven (D2.3); een functie met `if` schrijven en een `for`-lus gebruiken (D1.5, D1.8, D1.10) |

**Een eindopdracht.** Deze les is de start: de opdracht, het beoordelingsmodel, een voorbeeld van een test, en een plan dat je aftekent (mijlpaal 1). Het meeste werk gebeurt thuis. Het beoordelingsmodel met de niveaus staat hieronder, onder Uitleg in kleine stappen; hoe zwaar het cijfer meetelt, staat in het PTA van de school.

**Nieuw woord:** de **diepte** van een schakeling, het grootste aantal poorten dat een signaal achter elkaar passeert. Leg het één keer uit op slide 10. De ingangen van twee getallen van twee bits heten P1 P0 en Q1 Q0, zodat ze niet botsen met de codes A1 tot en met A3.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **noemen** waarop de eindopdracht beoordeeld wordt en welk onderdeel het zwaarst telt (onthouden). Je laat het zien door dat onderdeel en de punten te noemen.
2. een opdracht **kiezen** en een plan maken met twee versies, mijlpalen en uren (toepassen). Je laat het zien met een ingevuld planblad.
3. vooraf **opschrijven** wat je test: bij een schakeling de hele waarheidstabel, bij een programma testwaarden met zelf uitgerekende uitkomsten en een randgeval (toepassen). Je laat het zien met de eerste test van je eigen opdracht.

De doelen komen pas op slide 5: de klas ziet eerst zelf wat een goede verantwoording heeft.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: er komt 910 op het scherm | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Toont twee verantwoordingen | Werkblad opdracht 1 in tweetallen |
| 0:10 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: de opdrachten | 6 en 7 | Toont de zes opdrachten, wisbordvraag | Schrijft een letter op |
| 0:15 | Uitleg: de beoordeling | 8 en 9 | Toont de zeven onderdelen, wisbordvraag | Schrijft een letter op |
| 0:20 | Voordoen | 10 tot 12 | Test meerderheid van drie rij voor rij, toont een plan | Voorspelt de uitgang |
| 0:27 | Begeleide inoefening | 13 en 14 | Laat een opdracht en een eerste test kiezen, noemt de mijlpalen | Schrijft op het wisbordje |
| 0:33 | Zelfstandig werken | 15 | Loopt rond, tekent mijlpaal 1 af | Planblad, test vooraf, versie 1 |
| 0:45 | Afsluiting | 16 en 17 | Exit-ticket, terugblik op het thema | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 5 minuten, en de klas voorspelt bij elke klik.

> **Loopt de les uit?** Noem op slide 10 alleen de rijen 011, 101 en 111 hardop en klik de rest door. Wie om 0:33 nog niet aan het plan begonnen is, maakt het thuis; teken mijlpaal 1 dan de volgende les af. Sla controle 2 en 3 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Op het scherm komt 910, terwijl je 8 verwachtte. Wat doe je eerst? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (met de hand uitvoeren en kijken waar A afwijkt).
- A: begint opnieuw zonder te weten wat er misging.
- C: geeft de machine de schuld.
- D: raadt.

Heeft minder dan 80% het goed, laat dan slide 13 van K3.2 nog eens zien. Vraag daarna mondeling: "Wanneer geeft een AND-poort een 1?" Alleen als beide ingangen 1 zijn (K2.1). Dat heb je nodig op slide 10.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Een goede verantwoording heeft getallen, een keuze en een reden | Het beoordelingsmodel |
| 1 | 6 en 7 | Je kiest een kant en bouwt twee versies om te vergelijken | De details per opdracht (werkblad) |
| 2 | 8 en 9 | Zeven onderdelen, 100 punten, niveau 0 tot en met 3 | De niveaubeschrijvingen (je gebruikt ze bij het nakijken) |
| 3 | 10 tot 12 | Vooraf opschrijven wat je test, en een plan eromheen | Hoe je bouwt (thuis) |

**Slides 3 en 4, 7 minuten.** Zeg niets over een beoordelingsmodel.

1. Tweetallen maken werkblad opdracht 1, vier minuten. Loop rond en luister naar zinnen als "2 heeft getallen" en "1 zegt alleen dat het werkt".
2. Slide 4: een leerling zegt wat het tweetal vond. Vat samen: "Een goede verantwoording heeft getallen, een keuze en een reden. Daarop word je beoordeeld."
3. Koppel het aan K4.1: de drie vragen (grens, werk, instructies) pas je vandaag toe op je eigen ontwerp.

**Verbinding:** op slide 10 laat je zien dat een test vooraf bij een schakeling en bij een programma hetzelfde idee is.

### Het beoordelingsmodel

De eindopdracht levert één cijfer per leerling op, op basis van individueel werk. Er zijn zeven onderdelen. Elk onderdeel krijgt een niveau van 0 tot en met 3. Niveau 2 is wat je van elke leerling verwacht.

| # | Onderdeel | Eindterm | Weging | Waar ik het zie |
| --- | --- | --- | --- | --- |
| 1 | Plan en test vooraf | K2, K3, A1 | 15 | planblad (mijlpaal 1) |
| 2 | Het ontwerp werkt | K2 of K3, K1 | 25 | het ontwerp, mijlpaal 2, de uitkomsten van de tests |
| 3 | Tests | K2 of K3, A1 | 15 | de tabel of de testwaarden, de Python-controle |
| 4 | Uitleg van de werking | K2 of K3 | 10 | de uitleg van één test (draden of spoortabel) |
| 5 | Twee versies vergeleken | K4 | 15 | de vergelijkingstabel, verantwoording regel 2, 3 en 4 |
| 6 | Apparaat en grens | K4 | 10 | verantwoording regel 5 (en 7 bij vwo) |
| 7 | Uitleg in het gesprek | K2 of K3, K4 | 10 | het gesprek (mijlpaal 4) |
| | **Totaal** | | **100** | |

| Onderdeel | 0 Nog niet | 1 Begin | 2 Op niveau | 3 Sterk |
| --- | --- | --- | --- | --- |
| **1 Plan en test vooraf** (15) | Geen planblad, of geen opdracht gekozen | Opdracht en uren staan er, maar de test vooraf ontbreekt, of de verwachte uitkomsten komen uit het ontwerp | Planblad met de vier regels: opdracht, test vooraf (de volledige tabel, of minstens vier testwaarden met een randgeval) met zelf uitgerekende uitkomsten, twee versies, uren die kloppen | Als 2, en het plan is bijgesteld met een reden in het logboek, of noemt vooraf een risico en wat je daaraan doet |
| **2 Het ontwerp werkt** (25) | Het ontwerp draait niet, of geen enkele test klopt | Het werkt voor een deel: de tabel klopt in minder dan alle rijen, of het programma klopt voor gewone gevallen maar niet voor het randgeval | Versie 1 klopt bij alle tests en voldoet aan de basiseisen van het niveau; versie 2 is geprobeerd en werkt | Als 2, en beide versies kloppen bij alle tests en zijn zuinig (geen overbodige poorten of instructies), of een extra eis is gehaald |
| **3 Tests** (15) | Geen tests | Tests, maar niet alle rijen (A), of alleen gewone gevallen (B), of de uitkomsten zijn uit het ontwerp afgelezen | Schakeling: alle rijen, met de Python-controle. Programma: minstens vier testwaarden met een randgeval. De verwachting is vooraf uitgerekend; alle tests zijn uitgevoerd en de uitkomsten staan erbij; afwijkingen zijn verklaard | Als 2, en dezelfde tests lopen over beide versies, en bij een fout staat waar je zocht (zoekgebied) |
| **4 Uitleg van de werking** (10) | Geen uitleg | Beschrijft wat het doet, maar niet hoe ("het telt op") | Schakeling: één ingangscombinatie gevolgd met de waarde op elke draad. Programma: een spoortabel van één test die klopt met `machine.py` | Als 2, en ook voor een tweede, lastiger geval (A: een rij waar twee AND-poorten tegelijk 1 geven; B: het randgeval) |
| **5 Twee versies vergeleken** (15) | Geen tweede versie | Een tweede versie, maar de vergelijking heeft geen getallen | Tabel met getallen (A: poorten en diepte; B: instructies en cellen) en een conclusie die klopt met de getallen. Vwo: ook de derde versie (bij B3 is versie 2 de uitbreiding) | Als 2, en de conclusie noemt een situatie waarin de andere versie beter is (afweging) |
| **6 Apparaat en grens** (10) | Geen koppeling aan een apparaat | Noemt een apparaat of een grens, maar legt geen verband met het ontwerp | Kiest een apparaat van de feitenkaart (K4.1), noemt de grens (energie, warmte, prijs) en past de keuze van versie daarbij, met een reden. Vwo: ook regel 7 | Als 2, en noemt een tweede apparaat waar de keuze andersom uitvalt, met reden |
| **7 Uitleg in gesprek** (10) | Kan aangewezen poorten of instructies niet uitleggen | Zegt wat er staat, maar niet waarvoor het dient | Legt in eigen woorden uit wat een poort of instructie doet en waarom hij er staat, ook in het vergelijkingsstuk | Als 2, en voorspelt wat er gebeurt als een poort of instructie verandert of de invoer op de rand zit |

Punten per onderdeel = weging × niveau : 3. Het cijfer = 1 + 9 × (totaal aantal punten : 100), afgerond op één decimaal.

| Alles op niveau | Punten | Cijfer |
| --- | --- | --- |
| 1 | 33,3 | 4,0 |
| 2 | 66,7 | 7,0 |
| 3 | 100 | 10,0 |

De grens voor een 5,5 ligt bij 50 punten.

**Voorbeeld.** Een leerling krijgt voor onderdeel 1 tot en met 7 de niveaus 2, 3, 2, 2, 1, 2 en 2. Dat is 10 + 25 + 10 + 6,7 + 5 + 6,7 + 6,7 = 70,0 punten, dus een cijfer van 1 + 9 × 0,70 = 7,3. De vergelijking op niveau 1 trekt het cijfer omlaag, hoewel het ontwerp sterk is. Dat is bedoeld.

**Onderdeel 7 en het gesprek.** Het niveau van onderdeel 7 is het gemiddelde van de twee vragen, waarvan er één over de tweede versie gaat. Komt dat op een half uit, dan geldt het niveau van de vraag over de tweede versie.

## Voordoen (hardop denken)

**Slide 10, 5 minuten.** Meerderheid van drie, versie 1: drie AND-poorten en twee OR-poorten. Eén klik per rij van de tabel. De klas voorspelt bij elke klik de uitgang; na klik 4 legt een leerling uit waarom die 1 is.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "De uitgang moet 1 zijn als minstens twee ingangen 1 zijn. Vóór het bouwen schreef ik de tabel op: 1 bij 011, 101, 110 en 111. Nu controleer ik de schakeling rij voor rij." |
| 1 | "000: alle AND-poorten geven 0. Uitgang 0. Klopt." |
| 2 en 3 | "001 en 010: maar één 1. Geen AND heeft twee enen. Uitgang 0. Klopt." |
| 4 | "011: de AND van B en C geeft 1, dus de OR-poorten ook. Uitgang 1. Klopt met mijn tabel." |
| 5 | "100: één 1, uitgang 0." |
| 6 en 7 | "101 en 110: twee enen, uitgang 1." |
| 8 | "111: uitgang 1." |

Zeg daarna: "Acht rijen, en elke rij klopt. Versie 2 is (A AND B) OR (C AND (A OR B)): vier poorten, dezelfde tabel. De diepte is het grootste aantal poorten achter elkaar: bij allebei drie."

**Slide 11, 2 minuten.** Jouw planblad voor mijlpaal 1. "Ik begin met de test, niet met het bouwen. Dan weet ik wanneer ik klaar ben." Laat voor machinetaal B1 zien: 1, 1, 1 geeft 9; 0, 0, 0 geeft 0; 2, 3, 4 geeft 25. Twee versies: 12 instructies, en 10 met een tijdelijke cel.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Een schakeling met 4 ingangen: hoeveel rijen? | C (16) | 3 | Tel bij 1, 2 en 3 ingangen: 2, 4, 8 |
| 2 | 9 | Welk onderdeel telt het zwaarst? | B (het ontwerp werkt, 25 punten) | 1 | Slide 8 nog eens, met de punten hardop |
| 3 | 12 | Welke testwaarden kies je voor 5 × x? | D (0, 1, 5, 20) | 3 | Nog een voorbeeld: 3 × x + 2 |
| 4 | 13 | Je opdracht en je eerste test met verwachte uitkomst | Een test met een vooraf uitgerekende uitkomst | 2 en 3 | Vraag: "Hoe weet je dat de uitkomst klopt, voordat je het uitvoert?" |

Wat een fout antwoord betekent:

- Moment 1, A (8): rekent met drie ingangen. B (12): 4 × 3. D (4): telt de ingangen.
- Moment 2, A: overschat het plan (15). C: de verantwoording is verdeeld over twee onderdelen. D: het gesprek is 10 punten.
- Moment 3, A (5, 5, 5): steeds hetzelfde. B (1, 2, 3): geen randgeval. C (100, 200): alleen grote getallen.
- Moment 4: een uitkomst die uit het programma komt, bewijst het ontwerp met zichzelf.

**Slides 13 en 14, 6 minuten.**

1. Iedereen kiest een opdracht en schrijft de eerste test met verwachte uitkomst op het wisbordje (moment 4).
2. Help met een vraag, niet met het antwoord: "Wat weet je nu al?" Bijvoorbeeld bij een testwaarde zonder uitkomst: "Hoe weet je dat de uitkomst klopt, voordat je het uitvoert?"
3. Slide 14: de mijlpalen. Laat de klas de data invullen die de school heeft vastgesteld.

**Mijlpaal 1 aftekenen.** Een plan krijgt je paraaf als de vier regels er staan: opdracht, test vooraf, twee versies en uren. Zonder test vooraf geen paraaf: vraag eerst de eerste twee rijen of testwaarden.

## Zelfstandig werken

**Slide 15, 12 minuten.** Begin pas als moment 3 en 4 goed gingen. Anders doe je controle 3 eerst samen over.

De slide zegt wat de leerling doet: het planblad invullen, de test vooraf schrijven en beginnen aan versie 1. Dat mag alleen of in een tweetal. De eerste twee minuten werkt iedereen zonder hulp.

| Stap | Inhoud | Richttijd |
| --- | --- | --- |
| 1 | Planblad: opdracht, twee versies, uren | 4 minuten |
| 2 | Test vooraf: de tabel, of vier testwaarden met uitkomsten | 4 minuten |
| 3 | Begin aan versie 1: formule en schets, of geheugenplan | 4 minuten |

Wie A2, A3 of B3 kiest, schrijft in de les de eerste 8 rijen of 3 testwaarden en maakt de rest thuis. Wie bij controle 3 of 4 onder de 80% zat, begint met jou aan A1 of B1. Vraag tijdens het rondlopen: "Hoe weet je dat de uitkomst klopt?" en "Past dit in je uren?"

**Thuis:** ongeveer 2 uur (havo) of 3 uur (vwo). Thuis heeft elke leerling Python nodig.

| Onderdeel | Havo | Vwo |
| --- | --- | --- |
| Versie 1 bouwen | 50 minuten | 70 minuten |
| Tests uitvoeren | 20 minuten | 30 minuten |
| Tweede versie en vergelijking | 20 minuten | 35 minuten |
| Uitbreiding (vwo) | | 25 minuten |
| Verantwoording | 25 minuten | 30 minuten |
| Controle voor het inleveren | 5 minuten | 5 minuten |

Zeg erbij: "Is de tijd te krap, maak dan eerst versie 1 en de tests. Een eerlijke melding over wat niet af is, telt meer dan een mooi resultaat dat niet klopt."

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Welke opdracht kies je, en waarom? (doel 2)
2. Wat is je eerste test: invoer en verwachte uitkomst? (doel 3)
3. Wanneer is mijlpaal 2, en hoeveel uur heb je thuis ingepland? (doel 2)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %. Vraag 2 goed … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, begin de volgende les dan met controle 3 en laat iedereen de eerste test opnieuw schrijven. Is vraag 3 zwak, zet de data van mijlpaal 2 tot en met 4 nog eens op het bord.

**Slide 17, 1 minuut.** Terugblik op het thema: waar of onwaar met poorten (K1), schakelingen die rekenen en onthouden (K2), instructies (K3), en waarom chips verschillen (K4). De eindopdracht gebruikt alle vier.

## Differentiatie havo/vwo

- **Havo:** kiest uit A1, A2, B1 en B2. Twee versies; de verantwoording heeft zes regels (één pagina).
- **Vwo:** kiest uit A2, A3, B2 en B3. Daarnaast een derde versie: zonder XOR (schakeling) of met een eigen instructie in `machine.py` en klokslagen (programma). De verantwoording heeft ook regel 7.
- **Sneller klaar:** een eigen opdracht (goedgekeurd vóór mijlpaal 1), of een derde versie die zo klein of kort mogelijk is.
- **Meer steun nodig:** kies A1 of B1, en maak eerst de tabel of de eerste twee testwaarden af voordat je bouwt.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Test vooraf | test vooraf | Invoer met een uitkomst die je zelf uitrekent vóór het bouwen | Ingangen 1, 0, 1 geven 1 | Een uitkomst overgenomen van het programma |
| Diepte | diepte | Het grootste aantal poorten dat een signaal achter elkaar passeert | AND, OR, OR: diepte drie | Het aantal poorten |
| Verantwoording | verantwoording | Tekst met getallen, een keuze en een reden | "Versie 2 heeft 4 poorten, dus die kies ik voor een chip" | "Het was moeilijk, maar leuk" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Eén geslaagde test bewijst dat het klopt | "Ik heb het één keer getest" | Controle 1: bij een schakeling alle rijen | Slide 12: vier testwaarden met een randgeval | [Bijlsma e.a. (2021)](https://doi.org/10.1109/ICSE-SEET52601.2021.00029), §II en §VI (stelling C) |
| Testgevallen en verwachte uitkomsten haal je uit de schakeling of de code zelf | Een test zonder eigen berekening | Slide 10: de tabel bestaat vóór de schakeling | Eerst uitrekenen, dan pas uitvoeren | [Bijlsma e.a. (2021)](https://doi.org/10.1109/ICSE-SEET52601.2021.00029), samenvatting en §VII |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling: opdrachten, planblad, mijlpalen, verantwoording, beoordeling en regels.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- `machine.py` in deze map: de oefenmachine van K3.2 met 32 cellen en een plek voor eigen instructies (`EXTRA`). Elke leerling met een machinetaalopdracht heeft het nodig. De meldingen komen uit het bestand zelf en hangen niet af van de Python-versie.
- Het gesprek (mijlpaal 4) kost 5 minuten per leerling, bij een klas van 30 ruim twee uur. Plan het in de lessen na het inleveren.
- Welke simulator de school heeft, maakt niet uit: het schema mag op papier.
