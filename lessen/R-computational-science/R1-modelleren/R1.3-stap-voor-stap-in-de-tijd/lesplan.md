# Lesplan R1.3: Stap voor stap in de tijd

| | |
| --- | --- |
| **Code** | R1.3 |
| **Domein** | R Computational science (keuzethema), subdomein R1 Modelleren |
| **Eindtermen** | R1 (aspecten van een andere wetenschap modelleren in computationele termen: de tijd in stappen, twee toestanden), R2 (een simulatie bouwen en gebruiken: de tijdstap als keuze), D1 (een lus met twee variabelen schrijven) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R1.2 Van verschijnsel naar regels |
| **Volgende les** | R1.4 Toeval in een model |
| **Voorkennis** | de modelregel `temp = temp - factor * (temp - kamer)` en de woorden toestand en modelregel (R1.2); model, aanname, simulatie en instelling (R1.1); `for` met `range` (D1.8); `while` (D1.7); kommagetallen, `round()` en het afrondverschil (C4.3); een verdubbelproef en het tellen van stappen (B1.7) |

**Wat deze les doet en niet doet.** In R1.2 was de tijdstap steeds 5 minuten; hier is hij zelf het onderwerp, met een vallende bal als voorbeeld. Nieuw is het woord **tijdstap**; **toestand** (R1.2) komt nu in tweevoud voor (plaats en snelheid). De regels van de bal geef ik als gegeven (de snelheid wordt elke seconde 9,8 meter per seconde groter; de afstand per stap is snelheid keer tijdstap), er wordt niets afgeleid uit natuurkunde. De echte afstand na 1 seconde (4,9 meter, ½·g·t² met g = 9,8) noem ik als bekend feit en gebruik ik als maatstaf; zonder luchtweerstand, dat is een aanname (R1.1). Niet in deze les: de nauwkeurigheid van een model toetsen aan metingen in het algemeen, een betere rekenmethode dan "oude waarden" (alleen vwo, opdracht 4, als gemiddelde van twee volgordes), en toeval.

**Overdracht.** R1.4 (toeval) gebruikt van deze les alleen het idee van een lus die elke ronde de toestand bijwerkt; het deck eindigt met de vraag "wat als het toeval meespeelt", de titel van R1.4. R2.5 (practicum) gebruikt de volgorde "waarden van het begin van de stap" en de proef "geeft een kleinere tijdstap hetzelfde antwoord?". R2.7 (rekenfouten die oplopen) bouwt voort op de waarschuwing van slide 9: de tijd niet met `t = t + 0.1` optellen maar het aantal stappen tellen (`dt = 1 / stappen`). Het woord *parameter* gebruik ik niet (zie R1.1); de tijdstap is een instelling.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **voorspellen** wat het gebeurt als de tijdstap tien keer kleiner wordt (toepassen): tien keer zoveel stappen en ongeveer tien keer kleinere fout. Je laat het zien door bij een kleinere tijdstap het aantal stappen en de fout op te schrijven (controle 1 en exit-ticket vraag 1);
2. een simulatie met twee toestanden (plaats en snelheid) twee tot vier ronden **narekenen** (toepassen), met de waarden van het begin van de stap. Je laat het zien door plaats en snelheid na elke ronde op te schrijven (controle 2, 3 en 5 en exit-ticket vraag 2);
3. in een Python-lus de tijdstap **aanpassen** via het aantal stappen (toepassen). Je laat het zien door de regel te noemen die je verandert en wat je erin zet (controle 4 en exit-ticket vraag 3).

Waarom dit ertoe doet: weermodellen, ziektemodellen en spelfysica rekenen allemaal in tijdstappen. Een te grote stap geeft een verkeerd antwoord, een te kleine kost te veel rekentijd. Wie dat afweegt, kan een simulatie kiezen die goed genoeg is.

De doelen komen op slide 6, na de ontdekking: de leerlingen hebben dan zelf gezien dat de tijdstap het antwoord verandert. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de modelregel van de thee | Schrijft een letter, steekt het wisbordje op |
| 0:03 | Ontdekken | 3, 4 | Regels voor de bal, de stap van 1 en 0,5 seconde, de demo | Rekent in tweetallen, voorspelt, kijkt |
| 0:12 | Begrip: tijdstap | 5 | Geeft het woord | Luistert |
| 0:13 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1: wat kost een kleinere stap | 7, 8 | Rij voor rij voorspellen, controle 1 | Voorspelt, schrijft, steekt op |
| 0:18 | Uitleg stap 2: twee toestanden, voordoen | 9, 10 | Voert de lus uit met hardop denken, controle 2 | Zegt mee, schrijft |
| 0:24 | Uitleg stap 3: de volgorde | 11, 12 | Zegt de regel, controle 3 | Schrijft, steekt op |
| 0:27 | Controle 4 | 13 | De tijdstap aanpassen in code | Schrijft, steekt op |
| 0:29 | Begeleide inoefening | 14 | Ik doe, wij doen, jij doet met de maan, controle 5 | Werkblad opdracht 1b |
| 0:34 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Totale tijd: 3 + 9 + 1 + 1 + 4 + 6 + 3 + 2 + 5 + 11 + 4 + 1 = 50 minuten (voorkennis, ontdekken, tijdstap, doelen, stap 1, stap 2, stap 3, controle 4, begeleid, zelfstandig, exit-ticket, vooruitblik).

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 5 minuten, waarin de klas vanaf klik 6 meezegt.

Loopt de les uit: laat in de demo (slide 4) alleen 1, 2 en 10 stappen zien, sla slide 7 over (zeg de tien-keer-regel mondeling) en kort het zelfstandig werken in tot 7 minuten met alleen opdracht 2a en 2b. Controle 4 en het exit-ticket vervallen nooit.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit R1.2: `temp = 80`, `kamer = 20`, `factor = 0.1`. Wat is `temp` na één stap van `temp = temp - factor * (temp - kamer)`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (74): 80 min 0,1 keer 60.
- A (72): de leerling neemt 10% van 80; de factor hoort bij het verschil met de kamer.
- C (76): de leerling rekent 0,1 keer 40.
- D (60): de leerling geeft het verschil met de kamer.
- Brug: "Dit was één stap van 5 minuten. Waarom 5 minuten? Mocht dat ook anders?"
- Tweede ophaalvraag, mondeling, uit B1.7: "Een lineair algoritme doet bij 100 getallen 100 stappen. Hoeveel bij 200 getallen?" Tweehonderd: twee keer zoveel. Ik kies de leerling met een naamstokje en laat een tweede leerling het antwoord herhalen. Ik heb dat straks nodig bij slide 7, waar de stappen tien keer zoveel worden.

Is minder dan 80% goed, dan reken ik de som in drie stappen op het bord (verschil, daling, nieuw getal) voor ik verder ga.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Hoe kleiner de **tijdstap**, hoe dichter het antwoord bij de echte waarde (zelf ontdekt) | Nog geen kosten, geen code |
| 1 | 7 | Tien keer kleinere tijdstap: tien keer zoveel stappen, ongeveer tien keer kleinere fout | Geen afleiding van die fout (vwo, opdracht 4) |
| 2 | 9 | Een model kan twee toestanden hebben (plaats, snelheid), die in één lus samen veranderen | Geen derde toestand, geen functies |
| 3 | 11 | In één stap reken je met de waarden van het begin van de stap | Geen betere rekenmethodes |

**Verbinding:** op slide 7 zeg ik hardop dat dit de verdubbelproef van B1.7 is, nu met een tien keer kleinere tijdstap. Dat verbindt deze les met B1.7.

**Ontdekken (slide 3 en 4, 9 minuten).**

1. Slide 3: ik lees de regels voor (snelheid begint op 0, per stap valt de bal snelheid keer stap meter, daarna neemt de snelheid met 9,8 keer stap toe). In tweetallen reken ik het aantal meter na 1 seconde met stappen van 1 seconde en van 0,5 seconde (werkblad opdracht 1a). Verwacht: 0 meter en 2,45 meter. De klas zegt: "0 meter? dat kan niet."
2. Slide 4: de demo. Eerst klik ik 1 en 2 stappen en laat ik de klas zeggen wat zij hadden. Daarna vraag ik voor 10 stappen een voorspelling op het wisbordje (4,41). Dan 100 stappen (4,85).
3. Ik vraag: "Wat valt je op?" Hoe kleiner de stap, hoe dichter bij 4,9. En: "Komen we er ooit precies op?" Nee, niet met deze regel; we kiezen een stap die goed genoeg is.

Bij slide 3 en 4 voorspelt de klas eerst, daarna laat ik het zien. Ik zeg waarop de klas let: hoe dicht het antwoord bij de gele lijn van 4,9 komt. Een leerling verklaart waarom de bal bij één stap 0 meter valt.

Vragen die helpen: "Waarom valt de bal in de eerste stap niets?" (de snelheid is nog 0), "Wat verandert er als je de stap halveert?"

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** De lus met 2 stappen in 12 klikken. Ik zeg wat ik denk; de klas zegt mee vanaf klik 6.

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "De zwaartekracht, 9,8. Een instelling." |
| 2 | 2 | "Twee stappen in 1 seconde. Ook een instelling." |
| 3 | 3 | "De tijdstap is 1 gedeeld door 2: een halve seconde. Ik reken hem uit, zodat hij altijd bij het aantal stappen past." |
| 4 | 4 | "Toestand 1: de plaats. De bal is nog nergens gevallen." |
| 5 | 5 | "Toestand 2: de snelheid. Die is 0." |
| 6 | 6 | "Ronde 1 van 2." |
| 7 | 7 | "Eerst de plaats, met de snelheid van het begin van de stap: 0 keer 0,5 is 0." |
| 8 | 8 | "Dan pas de nieuwe snelheid: 0 plus 9,8 keer 0,5 is 4,9." |
| 9 | 6 | "Ronde 2 van 2." |
| 10 | 7 | "De plaats, met de snelheid van het begin van deze ronde: 4,9 keer 0,5 is 2,45." |
| 11 | 8 | "Dan de nieuwe snelheid: 4,9 plus 4,9 is 9,8." |
| 12 | 9 | "Gevallen na 1 seconde: 2,45 meter. Dat zagen we ook in de demo." |

Ik loop de code regel voor regel na en zeg de waarden van plaats en snelheid hardop. Wie afhaakt, ziet eerst de tabel van slide 3 terug: ik laat zien welke regel bij welke kolom hoort, en ga dan een klik terug.

Bij klik 7 vraag ik: "Welke snelheid gebruik ik, de oude of de nieuwe?" De oude. De tijdstap rekenen we als `1 / stappen` uit en tellen we niet steeds 0,1 bij een tijd op: bij tellen met kommagetallen sluipt een afrondverschil binnen (C4.3), en de lus stopt dan soms een ronde te laat.

**Slide 11, 2 minuten.** De regel in één zin: nieuwe waarden hangen af van de toestand aan het begin van de stap. Daarom eerst de plaats, dan de snelheid. De volgende slide laat zien wat er gebeurt als je de regels omdraait.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | De tijdstap wordt 100 keer kleiner: hoeveel stappen erbij? | A (100 keer zoveel) | 1 | Slide 7, rij 2 en 3 naast elkaar leggen: 10 en 100 stappen |
| 2 | 10 | Na ronde 2: plaats en snelheid? | B (2,45 en 9,8) | 2 | Slide 9, klik 6 tot en met 11, met twee vakjes hardop |
| 3 | 12 | Wat print het programma met de twee regels omgedraaid, `stappen = 1`? | C (9.8) | 2 | Samen doorrekenen met de twee vakjes plaats en snelheid |
| 4 | 13 | Welke regel verander je voor stappen van 0,001 s? | D (regel 2: `stappen = 1000`) | 3 | Slide 9, klik 2 en 3: waar komt de tijdstap vandaan? |
| 5 | 14 | Maan, 4 stappen: plaats na stap 3? | 0,3 | 2 | Stap 3 klassikaal met een tabel (stap, plaats, snelheid) |

Wat de foute antwoorden betekenen:

- Moment 1, B (10 keer): de leerling rekent met de fout in plaats van het aantal stappen. C (2 keer): de leerling denkt dat stappen met de wortel groeien. D (100 erbij): de leerling telt op in plaats van te vermenigvuldigen.
- Moment 2, A (0 en 4,9): de waarden van na ronde 1. C (4,9 en 9,8): de plaats met de nieuwe snelheid gerekend, dus de volgorde is verkeerd. D (2,45 en 4,9): de snelheid van ronde 1.
- Moment 3, A (0): de leerling rekent met het gewone programma. B (4.9): de leerling rekent het gemiddelde, dat klopt hier maar de computer middelt niet. D (19.6): de snelheid is twee keer geteld.
- Moment 4, A (`dt = 0.001`): de leerling past alleen de tijdstap aan; de lus blijft 10 keer draaien. B: de zwaartekracht verandert. C: `range` wil een geheel getal (Python 3.11 en nieuwer: `TypeError: 'float' object cannot be interpreted as an integer`).
- Moment 5, 0,4 of 0,6: de nieuwe snelheid is voor de plaats gebruikt. 1,2: de leerling geeft de snelheid in plaats van de plaats.

**Begeleide inoefening (slide 14, 5 minuten), werkblad opdracht 1b.** Een bal op de maan: `g = 1.6`, `stappen = 4`, dus tijdstap 0,25 seconde. De snelheid wordt elke stap 0,4 groter.

- Ik doe: stap 1. "Plaats: oude snelheid 0 keer 0,25 is 0. Dan de snelheid: 0 plus 0,4."
- Wij doen: stap 2 in tweetallen, dan klassikaal: plaats 0 plus 0,4 keer 0,25 is 0,1. Snelheid 0,8.
- Jij doet: stap 3 alleen (controle 5): plaats 0,1 plus 0,8 keer 0,25 is 0,3.

## Zelfstandig werken

**Slide 15, 11 minuten.** Begin pas als controle 5 voor ongeveer 80% goed ging. Anders doe ik eerst stap 4 van opdracht 1b klassikaal en kort ik de tijd in. Alles in de les gaat op papier met een rekenmachine; de computer hoeft niet op te starten.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: havo opdracht 2a, 2b en 3; vwo opdracht 2a, 2b, 4a en 4c. Opdracht 1 maak je eerst af.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 5 en wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 1a | demo | Aarde, tijdstap 1 en 0,5 seconde (in de ontdekking) | in de les | in de les | in de ontdekking |
| 1b | vastzetting | Maan, 4 stappen (begeleid) | in de les | in de les | in de begeleide inoefening |
| 2a | vastzetting | Hoe lang duurt 20 meter vallen, tijdstap 1 s (while-lus op papier) | in de les | in de les | 2 |
| 2b | vastzetting | Hetzelfde met tijdstap 0,5 s | in de les | in de les | 4 |
| 3 | vastzetting | Aantal stappen en fout voorspellen bij 20, 40 en 1000 stappen | in de les | huiswerk | 4 |
| 4a, 4c | verdieping | Eén stap erbij uitrekenen, en het gemiddelde van twee volgordes | extra | in de les | 4 |
| 4b | verdieping | Waarom de fout 4,9 gedeeld door het aantal stappen is (de som) | extra | huiswerk | |
| 5 | vastzetting | Python: de lus typen en draaien voor 1, 2, 10, 100, 1000 stappen | huiswerk, 15 min | huiswerk, 15 min | |
| 6 | synthese | De val van 20 meter op de maan | extra | extra | |

Budget in de les: havo 2a, 2b en 3 is 10 minuten, een minuut speling. Vwo 2a, 2b, 4a en 4c is 10 minuten (4a 2 minuten, 4c 2 minuten, een minuut speling). Huiswerk: havo ongeveer 15 minuten (opdracht 5), vwo ongeveer 35 minuten (opdracht 3, 4b en 5).

Wie bij controle 5 onder de balk bleef, werkt de eerste minuten met mij aan opdracht 1b (stap 4) en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Ik geef opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?" en bij 3 "Wat is je volgende stap?". Wat ik veel zie bij 2a: stoppen bij 20 en vergeten dat de eerste stap 0 meter valt, zodat de teller een te laag aantal stappen geeft. Ik vraag: "Staat de bal al beneden na stap 1?"

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Op een briefje, naam erop, inleveren bij de deur:

1. De tijdstap wordt 10 keer kleiner: wat gebeurt er met het aantal stappen en met de fout? (doel 1; tien keer zoveel stappen, ongeveer tien keer kleinere fout)
2. `g = 1.6`, 2 stappen in 1 seconde: wat is de plaats na stap 2? (doel 2; 0,4)
3. Welke regel verander je voor stappen van 0,01 s? (doel 3; regel 2: `stappen = 100`)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: 0,4 … %, 0,8 … % (de snelheid), 1,2 … % (de volgorde omgedraaid), anders … %. Vraag 3: regel 2 … %, regel 3 … %, anders … %. Is minder dan 80% goed bij vraag 2, dan reken ik aan het begin van R1.4 eerst één stap van de maan op het bord voor, met plaats en snelheid. Slide 17 is de vooruitblik: de bal valt elke keer hetzelfde, maar een vis, een deeltje of een mens doet dat niet. Dat is de vraag van R1.4.

## Differentiatie havo/vwo

- **Havo:** de tijdstap kiezen en het effect voorspellen (tien keer kleiner, tien keer zoveel stappen), twee toestanden narekenen, één regel in de code aanpassen. Geen afleiding van de fout.
- **Vwo:** ook uitleggen waarom de fout 4,9 gedeeld door het aantal stappen is (opdracht 4b, thuis: som van 0, 1, 2, ... n − 1, de driehoek uit B1.5 en B1.7) en in de les (4c) laten zien dat het gemiddelde van de twee volgordes bij deze regel precies de echte waarde geeft.
- **Sneller klaar (beide):** opdracht 6.
- **Meer steun nodig:** opdracht 1b met een tabel met drie kolommen (stap, plaats, snelheid) al getekend.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Tijdstap | tijdstap | De hoeveelheid tijd die één ronde van de lus verder gaat | 0,5 seconde bij twee stappen in 1 seconde | Het aantal stappen |
| Toestand | toestand | Een getal dat je bijhoudt en dat elke stap verandert | De plaats en de snelheid van de bal | De zwaartekracht `g` (die blijft gelijk) |
| Fout | fout | Het verschil tussen het antwoord van het model en de echte waarde | 4,9 min 4,41 is 0,49 | De snelheid van de bal |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De computer rekent precies | Leerling verbaast zich over 0 meter (slide 3) | Bij slide 3 laten voorspellen voordat ik de uitkomst laat zien | De uitkomst hangt af van de tijdstap; hij is een keuze | Hypothese |
| Een kleinere stap is altijd beter | Leerling kiest 1 miljoen stappen "voor de zekerheid" | Bij slide 7 de kosten noemen: tien keer kleiner is tien keer meer werk | Slide 7: goed genoeg is een keuze | Hypothese |
| Een kleinere stap haalt de fout helemaal weg | Leerling verwacht precies 4,9 (slide 4) | Bij slide 4 vragen "Is er een stap waarbij het precies klopt?" | De fout wordt kleiner, niet nul; geen enkele eindige stap geeft precies 4,9 | Hypothese |
| De volgorde in de lus maakt niet uit | Antwoord C bij controle 2, A of C bij 3 | Bij slide 9, klik 7 vragen "Welke snelheid gebruik ik, de oude of de nieuwe?" | Slide 12: omgedraaid geeft 9,8 in plaats van 0 | Hypothese |
| Alleen `dt` aanpassen | Antwoord A bij controle 4 | Bij slide 9, klik 2 en 3 laten zien dat de tijdstap uit het aantal stappen volgt | Het aantal stappen bepaalt hoe vaak de lus draait | Hypothese |
| Tijd optellen met `tijd + 0.1` is veilig | Leerling schrijft `while tijd < 1` (opdracht 2) | Bij slide 9 zeggen dat we de tijdstap uitrekenen als `1 / stappen` | Een kommagetal is een benadering (C4.3): tel stappen, vermenigvuldig met de tijdstap | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- R1.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, een rekenmachine per leerling. De wisbordjes dienen de controlemomenten 1 tot en met 5 (alle drie de doelen), de demo op slide 4 dient doel 1.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 5 en 6, mag thuis. Alle uitvoer is nagelopen met Python 3.13. Er staat één foutmelding in deze les (slide 13, antwoord C): in Python 3.11 en nieuwer luidt die `TypeError: 'float' object cannot be interpreted as an integer`; oudere Python 3-versies geven vrijwel dezelfde tekst.
- Feit: een bal zonder luchtweerstand valt in 1 seconde 4,9 meter (½ · 9,8 · 1²). Dat is standaardnatuurkunde (valversnelling ongeveer 9,81 m/s² op aarde en 1,62 m/s² op de maan); gebruikt is 9,8 en 1,6. De les gaat ervan uit dat leerlingen de valversnelling nog niet kennen van natuurkunde; ze krijgen 9,8 als gegeven.
- Slide 4 (de stapgrootte) is interactief en hangt niet aan het kliknummer: bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. Slide 9 volgt het kliknummer.
