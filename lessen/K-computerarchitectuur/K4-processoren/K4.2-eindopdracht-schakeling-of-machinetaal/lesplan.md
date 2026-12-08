# Lesplan K4.2: Eindopdracht: een schakeling of een machinetaalprogramma

| | |
| --- | --- |
| **Code** | K4.2 |
| **Domein** | K Computerarchitectuur (keuzethema), subdomein K4 Variatie in computerarchitectuur |
| **Eindtermen** | K2 (eenvoudige schakelingen op bitniveau construeren), K3 (een eenvoudig programma in machinetaal schrijven aan de hand van een instructieset), K4 (variatie in computerarchitectuur verklaren uit technologische ontwikkelingen en toepassingsdomeinen), K1 (rekenen met formules, bij de schakeling), A1 (ontwerpen en ontwikkelen: plannen, bouwen, testen en terugkijken) |
| **Niveau** | havo en vwo, met eigen eisen voor havo en vwo |
| **Duur** | 50 minuten in de les (startles), daarna ongeveer 2 uur (havo) of 3 uur (vwo) thuis; sluit het thema Computerarchitectuur af |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | K4.1 Van telefoon tot supercomputer: waarom chips verschillen |
| **Volgende les** | geen: dit is de laatste les van het thema Computerarchitectuur |
| **Voorkennis** | de oefenmachine, de instructiekaart, een programma schrijven met geheugenplan, tijdelijke cel en spoortabel (K3.1, K3.2: [lesplan K3.2](../../K3-machinetaal/K3.2-programmeren-in-machinetaal/lesplan.md)); de drie vragen grens, werk en instructies, en de afweging tussen instructies, cellen en chip (K4.1: [lesplan](../K4.1-waarom-chips-verschillen/lesplan.md)); waarheidstabellen, formules en de poorten AND, OR, NOT en XOR (K1.1, K1.2, K2.1, K2.2), de volledige opteller (K2.2) en de rekeneenheid (K2.4); gewone gevallen, randgevallen en een test vooraf opschrijven (D2.3); een functie met `if` schrijven en een `for`-lus gebruiken (D1.5, D1.8, D1.10) |

**Aansluiting op de buren.** K1 en K2 zijn gelezen. De leerling kent AND, OR, NOT en XOR (K1.1, K2.1, K2.2), schrijft formules met hoofdletters (`(A AND B) OR C`), kan een schakeling doorrekenen en kent de halve en de volledige opteller met `Oin` en `Ouit` (K2.2) en de rekeneenheid (K2.4). Poorten staan in K2 als blokjes met de naam erin of met hun vorm; beide mogen op het schema. In de Python-controle gebruikt K2 de operatoren `&`, `|` en `^`; het sjabloon hier schrijft de poorten uit als functies (`AND`, `OR`, `NOT`, `XOR`), zodat het schema regel voor regel terug te vinden is. **Nieuw in deze les:** de **diepte** van een schakeling (het grootste aantal poorten dat een signaal achter elkaar passeert); K2 telt alleen poorten. Ik leg het woord één keer uit bij slide 10 en het staat op het werkblad. Voor twee getallen van twee bits heten de ingangen hier P1 P0 en Q1 Q0 (niet A en B, om niet te botsen met de opdrachtcodes A1, A2, A3). K3.1, K3.2 en K4.1 zijn gelezen en worden gebruikt zoals ze gebouwd zijn: de instructie `MAAL` heeft hier opcode 10, net als in K3.1. K3.3 en K4.3 (alleen vwo) zijn niet nodig. Welke simulator de school gebruikt, weet ik niet: het schema mag op papier. Het thema loopt hier af; er is geen volgende les.

**Dit is een eindopdracht, en de tijdsverdeling wijkt af van het lesmodel.** De les zelf is een startles van 50 minuten: de opdracht, het beoordelingsmodel, een voorbeeld van een test en een plan dat ik aftekenen (mijlpaal 1), en het begin van het ontwerp. Het meeste werk gebeurt thuis. Hoe zwaar het cijfer meetelt voor het schoolexamen, staat in het PTA van de school; dat heb ik niet kunnen nakijken. Het beoordelingsmodel met de niveaus en het cijfer staat in de [antwoorden](antwoorden.md).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **noemen** waarop de eindopdracht wordt beoordeeld, en welke onderdelen het zwaarst tellen (onthouden). Je laat het zien door te zeggen welk onderdeel het zwaarst telt en hoeveel punten dat geeft;
2. een opdracht **kiezen** (een schakeling of een machinetaalprogramma) en een plan maken met twee versies, mijlpalen en uren dat in de beschikbare tijd past (toepassen). Je laat het zien door een planblad in te vullen met de vier regels: opdracht, test vooraf, twee versies en uren;
3. vooraf **opschrijven** wat hij test: bij een schakeling de volledige waarheidstabel, bij een programma testwaarden met zelf uitgerekende uitkomsten en een randgeval (toepassen). Je laat het zien door bij je eigen opdracht de eerste test met verwachte uitkomst op te schrijven.

Waarom dit ertoe doet: een ontwerp is pas af als iemand kan zien dat het klopt en waarom het zo is gemaakt. Wie vooraf opschrijft wat hij test, weet wanneer hij klaar is. En de afweging tussen twee versies (poorten, instructies, cellen) is hetzelfde type vraag als waarom chips verschillen (K4.1).

De doelen komen op slide 5, na de vergelijking van twee verantwoordingen: de klas heeft dan zelf gezien wat een goede verantwoording heeft. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over 910, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4 | Twee verantwoordingen van dezelfde schakeling | Opdracht 1 in tweetallen: wat kan een lezer controleren? |
| 0:10 | Leerdoelen | 5 | Benoemt de doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 + controle 1 | 6, 7 | De zes opdrachten; wisbordvraag over de tabel | Schrijft, steekt op |
| 0:15 | Uitleg stap 2 + controle 2 | 8, 9 | Het beoordelingsmodel in zeven onderdelen; wisbordvraag | Schrijft, steekt op |
| 0:20 | Voordoen + controle 3 | 10, 11, 12 | Test elke rij van meerderheid van drie; het plan; wisbordvraag over testwaarden | Voorspelt, schrijft, steekt op |
| 0:27 | Begeleide inoefening + controle 4 | 13, 14 | Schrijf en toon: opdracht en eerste test; de mijlpalen | Kiest, schrijft, toont; vult data in |
| 0:33 | Zelfstandig werken | 15 | Loopt rond, tekent mijlpaal 1 af | Planblad, test vooraf, begin ontwerp |
| 0:45 | Afsluiting | 16, 17 | Exit-ticket, terugblik op het thema | Vult briefje in |

De tijden tellen op tot 50 minuten: 3 + 7 + 1 + 4 + 5 + 7 + 6 + 12 + 5 = 50.

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 5 minuten, met een gok van de klas bij elke klik.

**Loopt de les uit:** de uitleg van het voorbeeld op slide 10 gaat sneller (alleen de rijen 011, 101 en 111 noemen; de rest klikken zonder hardop denken). Wie 0:33 niet haalt, krijgt het plan als huiswerk en tekent mijlpaal 1 de eerstvolgende ontmoeting af; ik blijf dan niet langer dan vijf minuten per leerling. Controle 2 en 3 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit K3.2: op het scherm komt 910, je verwachtte 8. Wat doe je eerst? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (met de hand uitvoeren, kijken waar A afwijkt).
- Wie A kiest, begint opnieuw zonder te weten wat er misging; de fout kan terugkomen.
- Wie C kiest, geeft de machine de schuld; de machine deed precies wat er stond.
- Wie D kiest, raadt.
- Bij minder dan 80% goed: slide 13 van K3.2 nog eens (het hekje dat ontbrak).
- Tweede vraag, mondeling, uit een eerdere unit (K2.1): "Wanneer is de uitgang van een AND-poort 1?" Goed antwoord: alleen als beide ingangen 1 zijn. Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen. Wie dit mist, rekent straks bij slide 10 niet goed mee; ik laat dan bij klik 4 de AND-poort van B en C nog eens aanwijzen.
- Brugzin: "Vandaag begint je eindopdracht. Het gaat niet alleen om werken. Het gaat om kunnen laten zien dat het werkt."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een goede verantwoording heeft getallen, een keuze en een reden (zelf ontdekt) | Geen beoordelingsmodel nog |
| 1 | 6, 7 | Je kiest één van twee kanten en bouwt twee versies van hetzelfde ontwerp om ze te vergelijken | De volledige opdrachten (staan op het werkblad) |
| 2 | 8, 9 | Het beoordelingsmodel: zeven onderdelen, honderd punten, niveau 0 tot en met 3 | De niveaubeschrijvingen (staan op het werkblad en in de antwoorden) |
| 3 | 10, 11, 12 | Vooraf opschrijven wat je test, met uitkomsten die je zelf hebt uitgerekend, en het plan eromheen | Hoe je bouwt (dat is de thuisopdracht) |

**Ontdekken (slide 3 en 4, 7 minuten).** De klas ziet twee verantwoordingen van dezelfde schakeling. Verantwoording 1: "Mijn schakeling werkt. Ik heb hem getest. Het was moeilijk, maar leuk." Verantwoording 2: "Versie 1 heeft 5 poorten, versie 2 heeft 4, even diep. Voor een chip kies ik versie 2: minder poorten kost minder energie."

1. Werkblad opdracht 1, in tweetallen, 4 minuten. Per verantwoording: wat kan een lezer hierin controleren, en wat niet? Welke geef je een hoger cijfer, en waarom?
2. Ik zeg niets over een beoordelingsmodel. Ik loop rond en luister: "2 heeft getallen", "2 zegt waarom", "1 zegt alleen dat het werkt".
3. Slide 4 (2 minuten): een leerling zegt wat hij ontdekte. Dan de zin: "Een goede verantwoording heeft getallen, een keuze en een reden." Dat zijn de dingen waarop je beoordeeld wordt.
4. Brug naar K4.1: de drie vragen (grens, werk, instructies) pas je vandaag toe op je eigen ontwerp.

**Verbinding:** op slide 4 zeg ik hoe de drie vragen van K4.1 terugkomen in de verantwoording (de vorige les en deze), en op slide 10 dat de test vooraf bij een schakeling en bij een machinetaalprogramma hetzelfde idee is (twee weergaven van hetzelfde).

## Voordoen (hardop denken)

**Slide 10, 5 minuten.** De schakeling meerderheid van drie, versie 1: drie AND-poorten en twee OR-poorten. Eén klik per rij van de waarheidstabel (000 tot en met 111). Voor de eerste klik leg ik uit wat ik heb gedaan: eerst de tabel opgeschreven, daarna de schakeling bedacht. De klas voorspelt bij elke klik de uitgang, let op welke AND-poort 1 geeft, en na klik 4 verklaart een leerling waarom de uitgang 1 is.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Mijn specificatie: de uitgang is 1 als minstens twee van de drie ingangen 1 zijn. Voordat ik de schakeling bouwde, schreef ik de tabel op: uitgang 1 bij 011, 101, 110 en 111. De schakeling controleer ik tegen die tabel, rij voor rij." |
| 1 | "000: geen ingang is 1. Alle AND-poorten geven 0, de uitgang is 0. Klopt." |
| 2, 3 | "001 en 010: één ingang is 1. Geen enkele AND heeft twee enen. Uitgang 0. Klopt." |
| 4 | "011: B en C zijn 1. De AND van B en C geeft 1, de OR-poorten geven 1: uitgang 1. Klopt met mijn tabel." |
| 5 | "100: één ingang is 1, uitgang 0." |
| 6, 7 | "101 en 110: weer twee enen, de AND van die twee geeft 1, de uitgang is 1." |
| 8 | "111: alle AND-poorten geven 1, uitgang 1." |

Daarna: "Acht rijen, acht keer klopt het. Met drie ingangen kan ik alle rijen testen, dus ik weet dat het klopt. Versie 2 heeft vier poorten: (A AND B) OR (C AND (A OR B)). Dezelfde tabel, andere schakeling. In mijn vergelijking: 5 tegen 4 poorten. En de diepte, dat is een nieuw woord: het grootste aantal poorten dat een signaal achter elkaar passeert. Bij versie 1 is dat AND, OR, OR: drie. Bij versie 2 OR, AND, OR: ook drie." Bij een machinetaalprogramma werkt het zo: testwaarden en uitkomsten vooraf. Dat doe ik voor door het programma regel voor regel na te lopen en de waarde van A na elke instructie hardop te noemen. Haakt een leerling af, dan doe ik dezelfde regel nog eens met één testwaarde en laat ik een leerling A noemen.

**Slide 11, 2 minuten.** Mijn plan als planblad voor mijlpaal 1: opdracht, test vooraf, twee versies, uren. "Ik begin met de test, niet met het bouwen. Dan weet ik wanneer ik klaar ben. En ik plan twee versies, want dat is de vergelijking, en dat is 15 punten." Voor machinetaal laat ik dezelfde regel zien met B1: bij 1, 1, 1 komt 9; bij 0, 0, 0 komt 0; bij 2, 3, 4 komt 25; twee versies: een programma van 12 instructies en een van 10 met een tijdelijke cel.

## Begeleide inoefening en controle van begrip

Vier controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag op slide 2. Bij moment 1 tot en met 3 ga ik pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort; pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Een schakeling met 4 ingangen: hoeveel rijen heeft de tabel? | C (16) | 3 | Bij 1, 2, 3 ingangen de rijen tellen (2, 4, 8): elke ingang verdubbelt |
| 2 | 9 | Welk onderdeel telt het zwaarst? | B (het ontwerp werkt, 25 punten) | 1 | Slide 8 nog eens, met de punten hardop |
| 3 | 12 | Welke testwaarden voor 5 × x? | D (0, 1, 5, 20) | 3 | Nog een voorbeeld, nu 3 × x + 2 (testwaarden 0, 1, 5) |
| 4 | 13 | Schrijf en toon: je opdracht en je eerste test met verwachte uitkomst | Een keuze plus een test met uitkomst die vooraf is uitgerekend | 2 en 3 | Ik loop langs de bordjes en vraag: "Hoe weet je dat de uitkomst klopt, voordat je het uitvoert?" |
| Aftekenen | 15 | Mijlpaal 1: plan afgetekend | Zie hieronder | 2 | Plan is niet af: ik vraag welke van de vier regels ontbreekt |

Wat de foute antwoorden betekenen:

- Moment 1, A (8): de leerling rekent met 3 ingangen. B (12): hij telt 4 × 3. D (4): hij telt de ingangen in plaats van de combinaties.
- Moment 2, A (het plan): de leerling overschat het plan (15 punten). C (de verantwoording): de verantwoording is verdeeld over vergelijking (15) en apparaat (10). D (het gesprek): 10 punten, niet het zwaarst.
- Moment 3, A (5, 5, 5): steeds hetzelfde testen; een fout in de vermenigvuldiging zie je niet. B (1, 2, 3): alleen kleine getallen, geen randgeval. C (100, 200): alleen grote getallen.
- Moment 4: een testwaarde zonder verwachte uitkomst, of een uitkomst die uit het programma komt, is niet goed; dat is het ontwerp bewijzen met zichzelf.

**Ik doe, wij doen, jij doet.** Ik doe voor: de rijen van meerderheid van drie en het planblad (slide 10 en 11). Wij doen: iedereen kiest een opdracht en schrijft de eerste test op het wisbordje (slide 13). Jij doet: het planblad en de volledige test vooraf (slide 15).

**Mijlpaal 1 aftekenen (tijdens het zelfstandig werken).** Een plan krijgt mijn paraaf als het de vier regels heeft: opdracht, test vooraf (de tabel, of minstens vier testwaarden met een randgeval en zelf uitgerekende uitkomsten), twee versies, uren. Ik teken af bij het tweetal of de leerling zelf; wie alleen werkt, werkt alleen. Een plan zonder test vooraf krijgt geen paraaf: ik vraag eerst de eerste twee rijen of testwaarden. Afstemming van data voor mijlpaal 2, 3 en 4: zie slide 14; de school bepaalt de data en ze staan niet vooraf ingevuld.

## Zelfstandig werken

**Slide 15, 12 minuten.** Begin pas als moment 3 en 4 goed gingen. Anders eerst controle 3 klassikaal overdoen en de tijd inkorten.

De instructie staat ook op de slide en zegt zes dingen:

- Wat: het planblad invullen, de test vooraf schrijven en beginnen met versie 1.
- Hoe: alleen of in een tweetal. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik teken mijlpaal 1 af en kijk mee. Wat niet af is, maak je thuis.
- Klaar: ga verder met versie 1.

| Stap | Soort | Inhoud | Richttijd |
| --- | --- | --- | --- |
| 1 | synthese | Planblad invullen (opdracht, twee versies, uren) | 4 minuten |
| 2 | synthese | Test vooraf: de waarheidstabel of vier testwaarden met uitkomsten | 4 minuten |
| 3 | synthese | Beginnen met versie 1: formule en eerste schets, of geheugenplan en de woorden | 4 minuten |

Elke stap is een eigen ontwerp, dus synthese; de route (havo of vwo) zit in de keuze van de opdracht. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: "Hoe weet je dat de uitkomst klopt?" en "Past dit in je uren?". Wie bij controle 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan de makkelijkste opdracht (A1 of B1) en de eerste test, en gaat daarna zelfstandig verder.

Haalbaarheid: de tabel van A1 heeft 8 rijen en B1 vier testwaarden; dat past in 4 minuten. Opdracht A2, A3 en B3 hebben 16 rijen of veel uitkomsten; wie die kiest, schrijft in de les de eerste 8 rijen of 3 testwaarden en maakt de rest thuis. Computers zijn in de les niet nodig; thuis heeft elke leerling Python nodig voor de controle van de schakeling of `machine.py` voor het programma.

**Thuis:** ongeveer 2 uur (havo) of 3 uur (vwo), verdeeld over de dagen tot de inleverdatum.

| Onderdeel | Havo | Vwo |
| --- | --- | --- |
| Versie 1 bouwen | 50 minuten | 70 minuten |
| Tests uitvoeren, afwijkingen onderzoeken | 20 minuten | 30 minuten |
| Tweede versie en vergelijking | 20 minuten | 35 minuten |
| Eigen uitbreiding (vwo) | | 25 minuten |
| Verantwoording schrijven | 25 minuten | 30 minuten |
| Controle voor het inleveren | 5 minuten | 5 minuten |
| Samen | 120 minuten | 195 minuten |

Als de tijd te krap is: eerst versie 1 en de tests, dan de vergelijking; een eerlijke melding over wat niet af is, telt meer dan een verzonnen resultaat.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Welke opdracht kies je, en waarom die? (doel 2)
2. Je eerste test: invoer en verwachte uitkomst. (doel 3)
3. Wanneer is mijlpaal 2, en hoeveel uur thuis heb je ingepland? (doel 2)
4. Wat snap je nog niet helemaal?

Doel 1 (waarop je beoordeeld wordt) is gecontroleerd bij moment 2 en komt terug in de verantwoording. Goed bij vraag 2: een invoer met een uitkomst die niet uit het ontwerp komt, bijvoorbeeld "ingangen 1, 1, 0, uitgang 1" of "2, 3, 4, scherm 25". Ik lees de briefjes na de les: wie geen mijlpaal 2 weet, krijgt een herinnering; wie vraag 2 niet kan beantwoorden, praat ik in de eerste minuut van de volgende ontmoeting bij.

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, fout … %. Is minder dan 80% goed bij vraag 2, dan begin ik de volgende ontmoeting met controle 3 (testwaarden voor 5 × x) en laat ik iedereen zijn eerste test opnieuw schrijven. Is minder dan 80% goed bij vraag 3, dan zet ik de data van mijlpaal 2 tot en met 4 nog eens op het bord.

**Slide 17, 1 minuut.** Terugblik op het thema in één adem: waar of onwaar met poorten (K1), schakelingen die rekenen en onthouden (K2), instructies die de processor volgt (K3), en waarom er zoveel soorten chips zijn (K4). Wat je nu bouwt, gebruikt alle vier.

## Differentiatie havo/vwo

- **Havo:** kiest uit A1, A2, B1, B2. Twee versies van hetzelfde ontwerp (poorten, of instructies en cellen). De verantwoording is één pagina: de zes regels van het werkblad.
- **Vwo:** kiest uit A2, A3, B2, B3 (A1 en B1 mogen als eigen uitbreiding voor wie ze overslaat). Naast de twee versies: diepte van de schakeling bepalen (poort-schakelingen) of een eigen nieuwe instructie toevoegen aan `machine.py` en de kortere versie vergelijken met klokslagen (machinetaal). De verantwoording is anderhalve pagina, met ook regel 7 (waar zou je anders kiezen).
- **Sneller klaar (beide):** eigen opdracht (met mijn goedkeuring vóór mijlpaal 1), of een derde versie met het kortste of kleinste ontwerp dat je kunt bedenken.
- **Meer steun nodig:** het planblad heeft per regel een beginzin; kies A1 of B1; maak eerst de tabel (A) of de eerste twee testwaarden (B) af voor je gaat bouwen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Test vooraf | test vooraf | Invoer met een uitkomst die je zelf uitrekent voordat je bouwt | Ingangen 1, 0, 1 geven 1 | Een uitkomst die je van het programma overneemt |
| Diepte | diepte | Het grootste aantal poorten dat een signaal achter elkaar passeert | AND, OR, OR: diepte drie | Het aantal poorten |
| Verantwoording | verantwoording | Tekst met getallen, een keuze en een reden | "Versie 2 heeft 4 poorten, dus ik kies die voor een chip" | "Het was moeilijk, maar leuk" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een test die slaagt, bewijst dat het klopt | "Ik heb één keer getest en het werkt" | Controle 1: bij een schakeling zijn het alle rijen | Slide 12: vier testwaarden met een randgeval; bij een schakeling alle rijen | Hypothese |
| De verwachte uitkomst komt uit het programma | Test zonder eigen berekening vooraf | Voordoen op slide 10: de tabel bestaat vóór de schakeling | Slide 13: vooraf uitrekenen, dan pas uitvoeren | Hypothese |
| Een verantwoording is een beschrijving van wat je deed | Tekst zonder getallen, keuze of reden | De ontdekking op slide 3 en 4 | Slide 3 en 4: getallen, een keuze, een reden | Hypothese |
| Een korter programma is altijd beter | De tweede versie wordt "beter" genoemd zonder reden | De brug naar K4.1: korter kost iets | K4.1: korter kost iets (cellen, een ingewikkelder chip); noem wat | Hypothese |
| Minder poorten is altijd beter | De diepte (hoeveel poorten achter elkaar) wordt vergeten | Op slide 10 beide versies tellen: poorten en diepte | Beide versies tellen: poorten en diepte; wat telt zwaarder hangt van het apparaat af | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- K4.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, met het opdrachtmenu, het planblad, de mijlpalen, de verantwoording, de beoordeling en de regels over eigen werk, en de [antwoorden](antwoorden.md) met het beoordelingsmodel, uitgewerkte voorbeelden van alle zes opdrachten en een sterke en een zwakke verantwoording.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- `machine.py` in deze map (dient doel 3 bij de machinetaalopdrachten: testen met zelf uitgerekende uitkomsten): de oefenmachine uit K3.2 in gewoon Python, met 32 cellen in plaats van 20, en met een plek om eigen instructies toe te voegen (`EXTRA`). Elke leerling met een machinetaalopdracht heeft het nodig. Python 3.11 of nieuwer; de foutmeldingen van `machine.py` (bijvoorbeeld "cel 4 bevat 7: dat is geen instructie") zijn van het bestand zelf en hangen niet af van de Python-versie.
- Het gesprek (mijlpaal 4) kost 5 minuten per leerling: bij een klas van 30 is dat ruim twee uur docenttijd. Plan het in de lessen na het inleveren.
- Component `Meerderheid.vue` in `components/` (dient doel 3: de test vooraf, rij voor rij; klikgestuurd, 8 klikken; de schakeling meerderheid van drie met een draad per kleur).
- Python voor de controle van een schakeling: een sjabloon staat op het werkblad (alleen `if`, `for` en een woordenboek; D1).
- Hoe zwaar het cijfer meetelt en de data van de mijlpalen: PTA en schoolplanning (niet nakijkbaar vanuit deze bestanden).
