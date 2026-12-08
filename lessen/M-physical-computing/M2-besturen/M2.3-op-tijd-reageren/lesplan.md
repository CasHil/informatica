# Lesplan M2.3: Op tijd reageren

| | |
| --- | --- |
| **Code** | M2.3 |
| **Domein** | M Physical computing, subdomein M2 Besturen |
| **Eindtermen** | M2 (fysieke systemen en processen modelleren met het oog op realtime besturing), M1 (sensoren en actuatoren functioneel beschrijven), D1 (programmacomponenten ontwikkelen in een imperatieve taal) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M2.2 Meten, beslissen, bijsturen: de regelkring |
| **Volgende les** | M2.4 Practicum: het proces modelleren en de opstelling bouwen |
| **Voorkennis** | de regelkring: meten, beslissen, bijsturen (M2.2); een lus met `while` en een `if` (D1.5, D1.7); een sensor als getal en een actuator aansturen met een pin (M1.2, M1.3); `is_pressed` en `was_pressed` (M1.1, alleen opdracht 5c en 6) |

**Overdracht van de lessen ervoor.** M1.1 gaf de nagebootste micro:bit (`sim_microbit.py`), de namen `sleep`, `running_time`, `button_a` en `pin0` tot en met `pin2`, en `is_pressed` en `was_pressed` (M1.1, opdracht 5: een programma dat een sensor af en toe bekijkt, mist een korte druk). `running_time()` zelf heeft M1.1 alleen genoemd, niet geoefend: in deze les is het nieuw. M1.2 en M1.3 gaven `read_digital` en `write_digital`. M2.1 liet `sleep` zien voor "na 2 seconden" en zei dat dat een vereenvoudiging is, omdat het programma tijdens `sleep` doof is; de vraag "hoe programmeer je het trappenhuislicht zonder `sleep`?" blijft daar open. Slide 10 en 11 beantwoorden hem: je kijkt op de klok in plaats van te wachten. M2.2 gaf de regelkring als lus van meten, beslissen en bijsturen, met `sleep(1000)` en de aan/uit-regeling, en eindigde met de vooruitblik "bij een slagboom of robot is een seconde te laat". Let op: in de nagebootste kamer van M2.2 was 1 seconde slapen 1 minuut in de kamer. In M2.3 is 1000 ms slapen echt 1000 ms; zeg dat in één zin bij de ophaalvraag als iemand het vraagt.

**Wat deze les doorgeeft.** M2.4 gebruikt de deadline, de ronde en de grootste sleep voor de reactie-eis van elk proces, en dezelfde nagebootste micro:bit met `scenarios.py`. M2.5 gebruikt `running_time()` voor de lus. M2.8 (alleen vwo) bouwt voort op `running_time()` met een `laatste`-variabele, op `is_pressed` (opdracht 6 hier, M1.1) en op het idee dat een lange `sleep` een korte knopdruk mist (spel ronde 1 en opdracht 5c). Wie opdracht 6 niet deed, heeft `is_pressed` alleen van M1.1.

**De nagebootste micro:bit.** `materiaal/sim_microbit.py` is de kopie van de versie van M1.1 (het standaardbestand van thema M). De werelden voor M2 (`Slagboom`, `Kamer`, `Plantenbak`) staan apart in `materiaal/scenarios.py`; zo hoeft `sim_microbit.py` niet te veranderen.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de slechtste reactietijd van een lus met een sleep **uitrekenen** (ronde plus de tijd van de actuator) en zeggen of die een gegeven deadline haalt (toepassen). Je laat het zien door de som op te schrijven bij opdracht 1b en 2 en bij exit-ticket vraag 1;
2. bij een deadline de grootste sleep **berekenen** die de deadline zeker haalt (toepassen). Je laat het zien door de aftrekking op te schrijven bij controle 2 en 4 en bij exit-ticket vraag 2;
3. in code iets op vaste tijden laten gebeuren met `running_time()`, zonder de lus stil te zetten: de regel **schrijven** (toepassen). Je laat het zien door in het exit-ticket vraag 3 de regel met `running_time()` op te schrijven (controle 3 en opdracht 4b bereiden dat voor).

Waarom dit ertoe doet: een slagboom, een airbag, een liftdeur en een robotarm moeten binnen een bepaalde tijd reageren. Een besturing die te laat is, is net zo fout als een besturing die niets doet. Zo'n systeem heet een realtime systeem, de term uit de eindterm.

De doelen komen op slide 6, na het spel en de tijdlijn. Dat is bewust: de leerlingen ontdekken eerst zelf dat een lange sleep je blind maakt. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over `sleep(500)`, wisbordjes, en een mondelinge vraag over een pin | Schrijft een letter, steekt het bordje op |
| 0:04 | Ontdekken (spel) | 3 | Is de wereld: houdt een kaart omhoog tijdens hun slaap | Slaapt met gesloten ogen, kijkt, steekt een hand op |
| 0:07 | Ontdekken (tijdlijn) | 4 | Laat voorspellen, klikt door drie rondes | Voorspelt ja of nee, vergelijkt |
| 0:12 | Naam en leerdoelen | 5, 6 | Geeft de naam reactietijd, benoemt de doelen | Luistert |
| 0:13 | Uitleg stap 1 | 7 | De deadline, wisbordvraag | Schrijft, steekt op (controle 1) |
| 0:16 | Voordoen (stap 2) | 8 | Denkt hardop bij de balk met het budget | Rekent mee, zegt de som |
| 0:21 | Controle van begrip | 9 | Wisbordvraag | Schrijft, steekt op (controle 2) |
| 0:23 | Uitleg stap 3 | 10 | Een lange sleep maakt blind, ook als je hem voor iets anders nodig hebt | Voorspelt, kijkt |
| 0:26 | Uitleg stap 4 | 11 | Loopt de code met `running_time()` langs, wisbordvraag | Steekt op (controle 3) |
| 0:28 | Begeleide inoefening | 12 | De liftdeur, wij doen, daarna de robotarm | Opdracht 1a samen, 1b alleen (controle 4) |
| 0:34 | Zelfstandig werken | 13 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 14, 15 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 4 + 3 + 5 + 1 + 3 + 5 + 2 + 3 + 2 + 6 + 12 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 5 minuten. Daarna doet de klas controle 2.

Loopt de les uit: sla de derde ronde van het spel over (3 minuten wordt 2), neem op slide 10 alleen klik 1 en 2 en laat de oplossing (klik 3) naar slide 11 doorschuiven, en maak opdracht 3 van het werkblad huiswerk. Sla het exit-ticket en controle 2 nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit M2.2 en D1.7: een regelkring in code, met `sleep(500)`. Hoe vaak per seconde meet het programma? De klas rekent de lus dus na (traceren). Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (2 keer).
- Wie A kiest (500 keer), leest de 500 als een aantal en niet als een tijd.
- Wie C kiest (0,5 keer), deelt 500 door 1000 en draait het om.
- Vervolgvraag, mondeling: "Wat doet het programma in die halve seconde?" Niets. Dat is de kern van vandaag.
- Tweede vraag, mondeling, uit M1.3: "Wat doet `pin1.write_digital(1)`?" De pin gaat aan: de lamp of de boom krijgt stroom. Ik wacht minstens drie seconden, kies de leerling met een naamstokje en laat een tweede leerling het antwoord in eigen woorden herhalen. Wie "leest de pin" zegt, haalt lezen en schrijven door elkaar: dat heb ik nodig bij de code van deze les.

Brugzin: "Dit programma kijkt twee keer per seconde. Of dat genoeg is, hangt af van de wereld. We spelen de wereld na."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een lus die slaapt, ziet niets; de tijd tussen gebeurtenis en effect heet reactietijd (zelf ontdekt) | Nog geen sommen, geen code |
| 1 | 7 | De deadline: de uiterste reactietijd die de opdracht toestaat | Geen realtimetheorie; het woord realtime valt één keer |
| 2 | 8, 9 | De slechtste reactietijd is ronde plus actuator, dus de sleep mag hoogstens deadline min actuator zijn (de ronde is hier gelijk aan de sleep) | Geen kansen of gemiddelden: alleen het slechtste geval |
| 3 | 10 | Een lange sleep maakt je blind, ook als je hem voor een melding nodig hebt | Nog geen oplossing: die komt in stap 4 |
| 4 | 11 | Met `running_time()` kijk je op de klok en doe je iets op vaste tijden zonder te slapen | Geen meer taken tegelijk (dat is M2.8), geen onderbrekingen |

Bewust niet in deze les: een tweede sensor, meerdere gebeurtenissen die elkaar overlappen, en `display.show` dat zelf blokkeert (dat staat als extra bij Materiaal). Een leerling die vraagt "kan ik twee dingen tegelijk?" krijgt: "Dat komt later. Eerst één ding op tijd."

**Ontdekken, het spel (slide 3, 3 minuten).** Ik ben de wereld, de klas is de besturing. De klas sluit de ogen en "slaapt" drie tellen (`sleep(3000)`). Ik houd tijdens de slaap een groene kaart één tel omhoog en laat hem zakken. Na de slaap kijkt iedereen en steekt een hand op als hij de kaart ziet.

1. Ronde 1: slaap drie tellen. Bijna niemand ziet de kaart: hij was al weg.
2. Ronde 2: slaap één tel. Ik houd de kaart op een willekeurig moment één tel omhoog. Nu zien ze hem, maar pas als ze kijken.
3. Ronde 3 (als er tijd is): de kaart blijft staan tot iemand hem ziet. Iedereen ziet hem, maar veel later bij de lange slaap.

Ik zeg tot slide 5 niets over reactietijd. Vragen die helpen: "Waarom zag niemand de kaart in ronde 1?" "Wat is het verschil met ronde 2?"

**Ontdekken, de tijdlijn (slide 4, 5 minuten).** De klas voorspelt eerst op het wisbordje: haalt elke auto de deadline van 3,5 s bij een sleep van 3000 ms? Daarna klik ik door 3000, 1000 en 250 ms. De auto blijft staan, dus hij wordt niet gemist, maar wel te laat gezien. Bij 250 ms gaat de wachttijd niet naar nul: de boom heeft 2 s nodig. Dat is de eerste aanwijzing voor de som van stap 2. De getallen van de slide (3,7 s en 4,5 s; 2,7 s en 2,5 s; 2,2 s en 2,0 s) komen uit dezelfde stappen als de Python-simulatie en zijn daarmee vergeleken (opnieuw gedraaid met de simulatie van M1.1). De klas let op de gele streepjes en op de lengte van elke wachttijd. Na de laatste klik verklaart een leerling in eigen woorden wat de ronde met de wachttijd doet.

**Verbinding:** op slide 4 koppel ik de tijdlijn aan het spel van slide 3 (van ervaring naar tijdlijn), en op slide 11 koppel ik de klok aan het trappenhuislicht van M2.1, de vraag die daar open bleef.

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** Eén klik per denkstap. Ik zeg letterlijk:

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "De auto mag hoogstens 3500 ms wachten. Dat is mijn hele tijd." |
| 1 | "Eerst wat ik niet kan veranderen. De boom heeft 2000 ms nodig om te openen. Die 2000 gaat er altijd vanaf." |
| 2 | "Wat overblijft is voor mijn sleep: 3500 min 2000 is 1500 ms. Waarom de hele sleep? De auto kan net na mijn blik aankomen. Dan wacht hij een hele sleep op de volgende blik. Dat is het slechtste geval." |
| 3 | "Ik test sleep(1000). Slechtste geval: 1000 wachten op de blik en 2000 openen is 3000. Dat is minder dan 3500. Het past." |
| 4 | "Ik test sleep(2000). Slechtste geval: 2000 plus 2000 is 4000. Dat is meer dan 3500. Het past niet. Zou het in één run toevallig goed gaan, dan bewijst dat niets: ik reken met het slechtste geval." |

Daarna zeg ik de formule hardop: de slechtste reactietijd is ronde plus actuator, en die moet kleiner zijn dan of gelijk zijn aan de deadline. Ik leg de ronde uit: de sleep plus de tijd die je programma rekent, meestal klein. Het woord realtime noem ik één keer.

**Slide 10 en 11, 5 minuten (stap 3 en 4).** Op slide 10 vraag ik eerst: "Ik wil elke 5 seconden melden dat het werkt. Ik zet sleep(5000) in de lus. Wat gebeurt er met de auto op 1,3 s?" De klas voorspelt, ik klik. De klas let op wat de lus tussen twee blikken doet; een leerling verklaart waarom de auto op 1,3 s te laat wordt gezien. Op slide 11 loop ik de code regel voor regel na en noem ik de waarden hardop, zoals "laatste is 0, nu is het 100, het verschil is 100, dat is kleiner dan 5000" (en zeg: "dit is het antwoord op de vraag over het trappenhuislicht uit M2.1"). Haakt een leerling af, dan tel ik op het bord de rondes van 100 ms tot 5000 met hem door. Ik zeg: "`laatste` onthoudt wanneer ik voor het laatst meldde. Elke ronde reken ik uit hoe lang geleden dat was. Is het 5000 of meer, dan meld ik en onthoud ik het nieuwe tijdstip."

## Begeleide inoefening en controle van begrip

Vier controlemomenten, naast de ophaalvraag op slide 2. Bij elk moment antwoordt iedereen tegelijk op een wisbordje en ga ik verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Auto komt op 4000 ms, boom open op 8000 ms. Wat is de reactietijd? | C (4000 ms) | 1 | Tijdlijn op het bord, de afstand tussen de twee streepjes |
| 2 | 9 | Boom 2000 ms, deadline 4500 ms. Grootste sleep? | A (2500 ms) | 2 | Terug naar slide 8, klik 2, en dit voorbeeld samen doen |
| 3 | 11 | Meet elke 100 ms, meldt elke 5 s. Hoe vaak meet het ertussen? | D (50) | 3 | Op het bord: 10 rondes per seconde, 5 seconden |
| 4 | 12 | Liftdeur: deadline 600 ms, motor 150 ms. Grootste sleep? | B (450 ms) | 1 en 2 | Nog een voorbeeld op het bord voor het zelfstandig werken |

De letters van de goede antwoorden zijn B (ophaalvraag), C, A, D en B: nooit twee dezelfde na elkaar.

**Ik doe, wij doen, jij doet.** Ik deed de slagboom (slide 8). Op slide 12 doen we de liftdeur samen: de klas zegt de stappen, ik schrijf ze op het bord: deadline, min actuator, is de grootste sleep. Daarna 1a afmaken: welke van 1000, 500, 400 en 100 ms voldoen? Dan 1b (de robotarm) alleen, twee minuten.

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling noemt de deadline; B: hij leest de eindtijd af zonder de begintijd af te trekken.
- Moment 2, B: de tijd van de boom is als sleep genomen; C: het antwoord van het vorige voorbeeld (3500 min 2000) overgenomen; D: de boom vergeten.
- Moment 3, C: niet gedeeld; A: seconden geteld in plaats van rondes.
- Moment 4, A: de motortijd als sleep; C: de motor vergeten; D: opgeteld in plaats van afgetrokken.
- Opdracht 1b, 300 of 100: dezelfde fouten. Bij 400: opgeteld.

## Zelfstandig werken

**Slide 13, 12 minuten.** Begin pas als moment 3 en 4 goed gingen. Zo niet, doe eerst opdracht 1b klassikaal en kort het zelfstandig werken in tot 8 minuten (alleen opdracht 2 en 3a).

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3a, 4a en 4b; vwo opdracht 2, 3a en 5a. Vond je opdracht 1b lastig, begin dan daar.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. De rest van het werkblad is huiswerk.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 2a tot en met 2d | vastzetting | Rekenen met het slechtste geval (papier) | 3 | in de les | in de les |
| 3a | vastzetting | Slagboom draaien met drie waarden voor `RONDE` (computer starten telt mee) | 6, waarvan 3 om te starten | in de les, drie waarden | in de les, drie waarden |
| 4a, 4b | vastzetting | `running_time()` invullen | 3 | in de les | huiswerk |
| 5a | verdieping | De formule met rekentijd | 3 | extra | in de les |
| 2e, 3b, 3c | verdieping | Waarom lager dan de som; waarom niet `sleep(10)`; 4000 bij de sproeier | 4 | huiswerk | huiswerk |
| 4c, 4d | verdieping | Slechtste reactietijd van deze lus; meldingen tellen (computer) | 5 | huiswerk | huiswerk |
| 5b, 5c, 5d | verdieping | Drift, korte knopdruk, snel is niet altijd goed | 8 | extra | huiswerk |
| 6 | synthese | `is_pressed` en `was_pressed` | 5 | extra, voor wie klaar is | extra, voor wie klaar is |

In de les: havo 3 + 6 + 3 = 12 minuten, vwo 3 + 6 + 3 = 12 minuten. Zonder computer: ik draai 3a op het scherm en zij schrijven de uitkomsten op; dan is er tijd over voor 2e en 3b.

Wie bij moment 3 of 4 fout had, werkt de eerste minuten met mij aan opdracht 1b (de makkelijkste opdracht) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?" (reken na met het slechtste geval) en bij 3a "Wat is je volgende stap?".

**Huiswerk:** havo ongeveer 15 minuten (2e, 3b, 3c, 4c, 4d, met computer voor 4d). Vwo ongeveer 25 minuten (2e, 3b, 3c, 4a tot en met 4d en 5b tot en met 5d).

## Afsluiting (exit-ticket)

**Slide 14, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Een lus met `sleep(800)` bestuurt een klep die 1200 ms nodig heeft. Wat is de slechtste reactietijd, en haalt dat een deadline van 2500 ms? (doel 1: 2000 ms, ja)
2. De deadline is 2500 ms en de klep heeft 1000 ms nodig. Grootste sleep? (doel 2: 1500 ms)
3. Schrijf de regel die iets elke 2000 ms laat gebeuren zonder `sleep(2000)`. (doel 3: `if running_time() - laatste >= 2000:`)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: 2000 ms en ja … %, 2000 ms zonder te zeggen of het past … %, 1200 of 800 … %, anders … %. Vraag 2: 1500 ms … %, 3500 ms … %, anders … %. Vraag 3: `>= 2000` met `running_time()` … %, `sleep(2000)` of `==` … %, anders … %. Is minder dan 80% goed bij vraag 1 of 2, dan loop ik in M2.4 bij stap 2c (de ronde uitrekenen) eerst langs de tweetallen met die fout. Is minder dan 80% goed bij vraag 3, dan laat ik aan het begin van de volgende les de regel van slide 11 nog eens zien en schrijft een leerling hem na voor elke 3000 ms.

Slide 15 is de vooruitblik: volgende les (M2.4, het eerste van drie practicumlessen) kiezen de leerlingen een eigen proces en maken ze het model en de opstelling. De deadline en de ronde van vandaag komen daar terug in de eisen.

## Differentiatie havo/vwo

- **Havo:** rekenen met het slechtste geval en de sleep kiezen (opdracht 2 en 3, vastzetting). Het tijdsvak met `running_time()` in een ingevuld voorbeeld (opdracht 4a en 4b). Rekentijd per ronde (opdracht 2d) is de enige uitbreiding.
- **Vwo:** de formule met rekentijd (opdracht 5a, verdieping), de afweging tussen `laatste = running_time()` en `laatste = laatste + 2000` (5b), en het verschil tussen een toestand en een korte gebeurtenis (5c).
- **Sneller klaar (beide):** opdracht 6, een korte knopdruk.
- **Meer steun nodig:** opdracht 1b en 2a tot en met 2c, die een enkele aftrekking zijn.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Reactietijd | reactietijd | De tijd van de gebeurtenis tot het effect in de wereld | 3,7 s van de aankomst van de auto tot de open boom | De sleep alleen |
| Deadline | deadline | De uiterste reactietijd die de opdracht toestaat | 3500 ms voor de slagboom | De reactietijd die je programma haalt |
| Ronde | ronde | Eén keer door de lus: de sleep plus de rekentijd | `sleep(1000)` plus 20 ms rekenen | De tijd van de actuator |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een snelle processor lost het op | "Dan zet ik de sleep gewoon op nul" | Het spel van slide 3 laten spelen voordat er een getal valt | Slide 8: de boom heeft 2000 ms nodig, hoe snel de lus ook is | Hypothese |
| Als de run goed ging, voldoet het systeem | "Bij mij was het 2700, dat is toch goed?" | Bij slide 8 zeggen dat ik met het slechtste geval reken | Slide 8, klik 4: het slechtste geval, niet één run; opdracht 3b | Hypothese |
| De sleep is de reactietijd | Antwoord A bij moment 4 | De formule "ronde plus actuator" op het bord laten staan | Reactietijd = sleep plus actuator; de actuator doet niets terwijl het programma wacht | Hypothese |
| `sleep` is neutraal: het programma wacht gewoon | Zet `sleep(5000)` in een bewakingslus | Eerst laten voorspellen op slide 10 | Slide 10: de lus is dan 5 s blind | Hypothese |
| Met `==` kijk je of de klok precies op 5000 staat | `if running_time() == 5000` | Bij slide 11 `>=` hardop zeggen als "5000 of meer" | Een ronde kan er overheen springen; `>=` gebruiken | Hypothese |
| Een korte gebeurtenis ziet je lus altijd | Opdracht 5c | Het spel in ronde 1: de kaart was al weg | Spel ronde 1, opdracht 6 | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- M2.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) en [antwoorden](antwoorden.md).
- Wisbordjes en stiften voor de controlemomenten (alle doelen), een groene kaart voor het spel (dient doel 1), briefjes voor het exit-ticket.
- Computers met Python 3.11 of nieuwer en een editor (bijvoorbeeld Thonny) voor opdracht 3, 4d en 6 (dient doel 1 en 2 bij opdracht 3, doel 3 bij 4d en 6), met `materiaal/sim_microbit.py`, `materiaal/scenarios.py` en `materiaal/slagboom_les.py` in één map. Zonder computer kan opdracht 3 klassikaal.
- Echte micro:bit (niet nodig): `slagboom_les.py` draait ook op een micro:bit zonder de `try`-regel te veranderen. Sluit een LED met een voorschakelweerstand aan tussen pin1 en GND als boom en een drukknop tussen 3V en pin0 als auto (met `pin0.set_pull(pin0.PULL_DOWN)`; `read_digital()` doet dat standaard al) (bron: BBC micro:bit MicroPython docs, Input/Output Pins (set_pull) en tech.microbit.org (Edge connector), https://microbit-micropython.readthedocs.io/en/v2-docs/pin.html, geraadpleegd 2026-12-07).
- De uitvoer van de simulatie (regels als `pin1: digitaal 1`) staat in de antwoorden. Deze les toont geen foutmeldingen. Er is dus geen verschil tussen Python-versies in de voorbeelden.
- micro:bit-regels in deze les (bron: BBC micro:bit MicroPython docs (microbit, pin, button), https://microbit-micropython.readthedocs.io/en/v2-docs/microbit.html, geraadpleegd 2026-12-07): `sleep(ms)`, `running_time()` (ms sinds het opstarten), `pinN.read_digital()`, `pinN.write_digital(0 of 1)`, `button_a.is_pressed()`, `button_a.was_pressed()`.
- Extra voor wie wil, niet in de les: op een echte micro:bit wachten `display.show("ok")` en `display.scroll()` tot de tekst klaar is, tenzij je `wait=False` meegeeft. Zo'n regel blokkeert de lus dus ook (`display.show` duurt standaard 400 ms per teken en `display.scroll` 150 ms per kolom; één teken verschijnt direct, zonder wachttijd) (bron: BBC micro:bit MicroPython docs, Display (display.show en display.scroll), https://microbit-micropython.readthedocs.io/en/v2-docs/display.html, geraadpleegd 2026-12-07). De nagebootste micro:bit van M1.1 doet dat niet: `display.show` kost daar geen tijd, dus de simulatie laat dit effect niet zien.
- Slide 4, 8 en 10 zijn click-driven (`Tijdlijn`, `Budget`, `Blind` in `components/`). Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. De rekenkern van `Tijdlijn` staat in `components/slagboomSim.ts` en geeft dezelfde tijden als de `Slagboom` in `scenarios.py` (nagerekend: 3,7 en 4,5 s; 2,7 en 2,5 s; 2,2 en 2,0 s).
