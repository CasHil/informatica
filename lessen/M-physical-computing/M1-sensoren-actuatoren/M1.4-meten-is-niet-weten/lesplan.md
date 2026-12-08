# Lesplan M1.4: Meten is niet weten: ruis en ijken

| | |
| --- | --- |
| **Code** | M1.4 |
| **Domein** | M Physical computing, subdomein M1 Sensoren en actuatoren |
| **Eindtermen** | M1 (een sensor functioneel beschrijven: wat hij meet, hoe betrouwbaar het getal is en hoe je het omrekent), M2 (meetwaarden bruikbaar maken voor een besturing) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M1.3 Actuatoren: van een getal naar de wereld |
| **Volgende les** | M2.1 Een proces als toestandsdiagram |
| **Voorkennis** | een totaal dat in een lus groeit en delen door `len` (D1.8, D1.14); `/` geeft een kommagetal (D1.4); een functie met parameter en `return` (D1.10, D1.11); de spoortabel (D1.7); een sensor geeft een getal, hier de ruwe waarde van `pin0.read_analog()` (0 tot en met 1023), en `round(x)` met één argument (M1.2); `sleep(ms)` (M1.1) |

**Overdracht uit M1.1 tot en met M1.3 (nagelopen in hun lesplannen).**

- M1.1: `materiaal/sim_microbit.py` hoort bij M1.1. De kopie hier is gelijk aan die van M1.1 (stand 7 december 2026). `start.py` (de `try`-regels met `from microbit import *`) gebruiken `meten.py` en `ijken.py` ook, met één verschil: ze zetten de nagebootste sensor erbij. De leerling kent `sleep`, `while True` en het draaien van een programma op de micro:bit of in de simulatie.
- M1.2: `pin0.read_analog()` geeft een getal van 0 tot en met 1023, en `round(waarde * 100 / 1023)` rekent het om naar procent met een gegeven verhouding. Dat is de laatste stap van M1.2: hier komt erbij dat je de verhouding zelf bepaalt (ijken). M1.2 zegt dat ruis en een lamp die rond de grens flikkert in M1.4 komen: de flikkerlamp staat in werkblad opdracht 3e. `max`, `min` en `round(x, 1)` met twee argumenten kent de leerling niet (zie Materiaal).
- M1.3: `write_digital` en `write_analog` komen in deze les niet voor. De vooruitblik van M1.3 ("een sensor schommelt") is slide 3 en 4. M1.3 belooft: bij veel fouten op vraag 3 van het exit-ticket (omrekenen) begint M1.4 met één omrekenvoorbeeld. Doe dat dan vóór slide 2, 2 minuten op het bord: lichtwaarde 204 van 255 wordt 80 procent; kijk daarna of de ophaalvraag van slide 2 nog in 2 minuten past.
- Door M1.4 aan M2: M2.2 opent met een ijkopgave (ruw 220, 0 graden is 140, 40 graden is 268) en gebruikt dezelfde sensor (140 plus 3,2 keer de temperatuur) en `graden = (ruw - 140) * 40 / 128`; M2.2 opdracht 3b (vwo) gebruikt middelen tegen ruis; M2.4 gebruikt ijken met twee metingen en het gemiddelde. M2.1 hangt niet van deze les af: slide 19 sluit aan op het voetgangerslicht van M2.1 (dezelfde knop, een ander antwoord), niets meer.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de spreiding (grootste min kleinste) van een rij metingen van een stilliggende sensor **berekenen** als maat voor de ruis (toepassen). Je laat het zien door de spreiding van een rij metingen op te schrijven;
2. **uitleggen** dat het gemiddelde van meer metingen de ruis verkleint, en wat dat kost (begrijpen). Je laat het zien door bij een aantal metingen te zeggen wat je wint en hoeveel tijd het kost;
3. een ruwe waarde **omrekenen** naar graden met twee ijkpunten, met de hand en in een Python-functie (toepassen). Je laat het zien door een gegeven ruwe waarde om te rekenen en de stappen op te schrijven.

Waarom dit ertoe doet: in M2 beslist een regelaar op wat een sensor zegt. Een sensor die schommelt of structureel 3 graden te hoog meet, laat een systeem de verkeerde kant op sturen. Wie dit kan, weet ook hoeveel hij een getal van een sensor mag geloven.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen bedenken zelf dat je meerdere metingen moet middelen, daarna krijgt het een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Min | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- | --- |
| 0:00 | 4 | Voorkennis activeren | 2 | Traceervraag over het gemiddelde van een lijst, wisbordjes, twee mondelinge vragen | Schrijft een letter, steekt op |
| 0:04 | 8 | Ontdekken | 3, 4, 5 | Voorspelvraag, laat tien metingen binnenkomen, geeft de naam ruis | Voorspelt, schat de echte waarde, zegt hoe |
| 0:12 | 1 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | 3 | Uitleg stap 1 (spreiding) | 7, 8 | Toont grootste en kleinste, controle 1 | Leest af, schrijft, steekt op |
| 0:16 | 8 | Uitleg stap 2 (middelen) | 9, 10, 11 | Voorspelvraag, drie rijen, voordoen met de spoortabel, controle 2 | Voorspelt, zegt de gedachte mee, schrijft |
| 0:24 | 8 | Uitleg stap 3 (ijken) | 12, 13, 14 | Bouwt de ijklijn op, voordoen, controle 3 | Schat 30 graden, zegt de stappen mee, schrijft |
| 0:32 | 1 | Controle 4 | 15 | Ruis of afwijking, wisbordjes | Schrijft, steekt op |
| 0:33 | 5 | Begeleide inoefening | 16 | Ik doe 188, wij doen 220, jij doet 252 | Werkblad opdracht 1 |
| 0:38 | 8 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad opdracht 2 en 3 |
| 0:46 | 4 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Totale tijd: 4 + 8 + 1 + 3 + 8 + 8 + 1 + 5 + 8 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is stap 3 (ijken, slide 12 en 13): 7 minuten, waarin de klas op slide 12 voorspelt en op slide 13 de stappen meezegt.

Loopt de les uit: sla controle 4 (slide 15) over en kort het zelfstandig werken in tot opdracht 2a tot en met c; opdracht 3 wordt dan huiswerk. De twee soorten fout komen in opdracht 3 terug. Controle 1, 2, 3, 5 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit D1.14, als traceervraag: een lus telt de getallen van `[4, 6, 8, 6]` op en print het totaal gedeeld door `len(metingen)`. Wat print dit? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (6.0): totaal 24, gedeeld door 4. Delen met `/` geeft een kommagetal.
- B (24): de leerling is bij het totaal gestopt en vergeet te delen.
- C (4): de leerling pakt het aantal metingen als uitkomst.
- D (8): de leerling pakt het grootste getal.
- Wat een fout antwoord zegt: wie dit niet kan nalopen, kan de spoortabel van slide 10 niet volgen. Dan doe ik bij slide 10 de eerste twee rondes extra langzaam.
- Ophaalvraag uit D1.8, mondeling: "Hoe vaak draait `for ronde in range(4)`?" (vier keer, met `ronde` 0 tot en met 3). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Dat heb ik bij slide 10 nodig.
- Vervolgvraag, mondeling: "Waar heb je een gemiddelde van metingen eerder gezien?" Cijfergemiddelde, snelheid. Bij verkeerde antwoorden eerst op het bord: 4 plus 6 plus 8 plus 6 is 24, en dan delen door vier.
- Brugzin naar M1.2: "Een sensor geeft een getal. Vandaag: mag je dat getal geloven?"

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een stilliggende sensor geeft toch wisselende getallen: ruis (zelf ontdekt, de naam komt daarna) | Geen oorzaken van ruis, geen elektronica |
| 1 | 7 | De spreiding (grootste min kleinste) meet hoeveel ruis er is | Geen standaardafwijking |
| 2 | 9, 10 | Het gemiddelde van meer metingen heeft minder ruis, en kost tijd | Geen mediaan, geen bewegend gemiddelde |
| 3 | 12, 13 | Ijken: twee ijkpunten leggen een rechte lijn van ruw naar graden | Geen sensoren die niet recht lopen (vwo, opdracht 6) |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3, voorspellen (2 minuten): "De sensor ligt stil, je meet tien keer, wat staat er?" Wisbordjes. Goed is C. Wie A kiest, denkt dat een sensor een exact getal geeft: dat is de misconceptie van deze les.
2. Slide 4 (5 minuten): na klik 3 staan er zes metingen. Iedereen schrijft zijn beste schatting van de echte waarde op het wisbordje, tegelijk omhoog. Ik vraag twee leerlingen hoe ze eraan kwamen. Klik 4 tot en met 6 laat de rest en de streep zien (gemiddelde 204).
3. Slide 5 (1 minuut): de naam ruis. Ik zeg dat het geen fout in het programma is.

**Demo's.** Op slide 3 voorspelt de klas wat er staat bij tien metingen. Op slide 4 let ze op hoe de stippen verschillen, en verklaart een leerling waarom de metingen verschillen terwijl de sensor stil ligt. Op slide 9 voorspelt de klas of de stippen verder uit elkaar, even ver of dichter bij elkaar komen, let ze op de spreiding per rij (10, 4,5, 2,4) en de tijd per rij, en verklaart een leerling wat het middelen kost.

**Verbinding:** op slide 10 koppel ik de totalen in de spoortabel aan de metingen van slide 4 (204, 207, 202, 205): dezelfde getallen in twee weergaven, de stippen en de code. Op slide 13 koppel ik de drie stappen van de code aan de lijn van slide 12.

Ik zeg tot slide 5 niets over middelen. Vragen die helpen: "Waarom is één meting niet genoeg?", "Welke van de zes zou je geloven?", "Hoe zeker ben je?"

## Voordoen (hardop denken)

**Slide 10, 4 minuten.** Het gemiddelde van vier metingen met de spoortabel (D1.7). Ik loop de code regel voor regel na en noem de waarden hardop (`totaal` 0, 204, 411, 613, 818). Haakt een leerling af, dan ga ik een klik terug en laat ik een leerling de regel in eigen woorden zeggen voordat ik doorga. Eén klik per denkstap, ik zeg de regel onder de code (het CodeSpoor toont die ook) en zeg bij elke ronde dezelfde zin: "De sensor geeft een ander getal, dus ik meet opnieuw."

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst een leeg vakje voor het totaal. Er is nog niets gemeten." |
| 2, 3 | "Ronde 0. De sensor geeft 204. Dat tel ik bij het totaal op: 0 plus 204." |
| 4, 5 | "Ronde 1. Nu geeft de sensor 207, een ander getal. 204 plus 207 is 411." |
| 6, 7 | "Ronde 2: 202. 411 plus 202 is 613." |
| 8, 9 | "Ronde 3, de laatste: 205. 613 plus 205 is 818." |
| 10 | "Klaar met meten. 818 gedeeld door 4 is 204,5. Dat 4 staat op twee plaatsen: in de lus en bij het delen." |
| 11 | "Eén getal, en minder ruis dan elk van de vier metingen." |

**Slide 13, 3 minuten.** Ruw 236 omrekenen met twee ijkpunten (140 is 0 graden, 268 is 40 graden). Vier klikken.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "De sensor geeft 236." |
| 2 | "Hoeveel hoger is dat dan bij ijswater? Dat was 140. 236 min 140 is 96." |
| 3 | "Van ijs tot warm water ging de sensor 128 omhoog, 268 min 140. Dat zijn 40 graden. Mijn 96 is dus 96 van die 128, keer 40 graden: 96 keer 40 gedeeld door 128 is 30." |
| 4 | "Hetzelfde antwoord als op de lijn van de vorige slide. Eerst het begin eraf, dan de verhouding." |

Daarna schrijf ik op het bord: `def graden(ruw): return (ruw - 140) * 40 / 128`. Dezelfde regels in één functie (D1.11).

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Zes metingen 203, 207, 201, 205, 204, 206: wat is de spreiding? | B (6) | 1 | Nog een rij op het bord (198, 202, 200, 205) |
| 2 | 11 | Gemiddelde van 16 met `sleep(10)`: wat verandert er? | D (minder ruis, 16 keer zo langzaam) | 2 | Terug naar slide 9, lees spreiding en tijd samen voor |
| 3 | 14 | Ruw 172, ijkpunten 140 en 268: hoeveel graden? | A (10) | 3 | Nog een voorbeeld op het bord: ruw 204 |
| 4 | 15 | In ijswater rustig 150 in plaats van 140: wat helpt? | B (ijken) | 2 en 3 | Terug naar slide 4: wat laat het gemiddelde wel en niet zien? |
| 5 | 16 | Ruw 252 omrekenen (jij doet) | 35 graden | 3 | Opdracht 1d samen doen |

Wat de foute antwoorden betekenen:

- Moment 1, A (4): de leerling trekt de eerste meting van het grootste af. C (204): hij geeft het gemiddelde. D (207): hij geeft het grootste getal.
- Moment 2, A: de leerling ziet de tijd niet (elke ronde heeft een `sleep`). B: de leerling ziet de winst niet. C: hij denkt dat middelen de ruis helemaal wegneemt; de spreiding van 16 was nog 2,4.
- Moment 3, B (32): hij trekt het begin eraf maar vergeet de verhouding. C (54): hij deelt alleen door 3,2 en laat het begin staan. D (40): hij pakt het tweede ijkpunt.
- Moment 4, A: de leerling past middelen toe op een afwijking; een gemiddelde van tien keer 150 is nog 150. D: hij verwart ruis met afwijking.
- Moment 5: antwoord 79 (252 keer 40 gedeeld door 128, afgerond): hij vergeet het begin eraf te halen. Antwoord 112: hij trekt het begin af maar rekent niet om. Antwoord 4480: hij vergeet te delen.

**Begeleide inoefening (slide 16, 5 minuten), werkblad opdracht 1.** Ik doe 188 voor op het bord, hardop: "188 min 140 is 48. 48 keer 40 is 1920. Gedeeld door 128 is 15." Dan doen we 220 samen (de klas zegt de stappen voor, ik schrijf), daarna doet iedereen 252 alleen en steekt op (controle 5). Opdracht 1d (156, antwoord 5) is voor wie dat nog niet kan.

## Zelfstandig werken

**Slide 17, 8 minuten.** Alleen starten als moment 4 en 5 goed gingen. Anders eerst opdracht 1d klassikaal en de tijd inkorten.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: opdracht 2a tot en met c en daarna 3, voor iedereen. Klaar? Opdracht 2d en 2e (e is vwo), daarna opdracht 4.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 4 en 5 (havo) of 4, 6 en 7 (vwo) en wat niet af is, doe je thuis.
- Klaar: opdracht 2d en 2e, daarna opdracht 4.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 2a tot en met c | vastzetting | Noors sensor ijken met twee lijsten metingen | 5 | in de les | in de les |
| 3a tot en met d | verdieping | Ruis of afwijking? Vier situaties | 3 | in de les | in de les |
| 2d, 2e | verdieping | Waarom het gemiddelde als ijkpunt; de ijkregel in woorden (e: vwo) | 3 | 2d als je klaar bent | 2d en 2e als je klaar bent, anders huiswerk |
| 3e | verdieping | De nachtlamp van M1.2 met een ruisende sensor | 3 | extra | extra |
| 4 | vastzetting | `meten.py` draaien en de spreiding voor 1, 4, 16 en 64 metingen vergelijken | 15, met computer | huiswerk (klaar? in de les) | huiswerk |
| 5 | synthese | `ijken.py` aanpassen aan Noors sensor | 15, met computer | huiswerk | extra |
| 6 | verdieping | Drie ijkpunten: een sensor die niet recht loopt | 10 | extra | huiswerk |
| 7 | synthese | De tijd tegenover de ruis: hoeveel metingen kun je middelen? | 6 | | huiswerk |

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij moment 4 of 5 onder de balk zat, werkt eerst met mij aan opdracht 1d, de makkelijkste, en gaat daarna zelfstandig verder. Computers gaan pas aan bij wie klaar is met opdracht 2a tot en met c en 3: opstarten kost al snel twee minuten van de acht. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?", bij opdracht 3 "Hoe weet je welk middel past?".

**Huiswerk.** Havo: opdracht 4 en 5, ongeveer 30 minuten (computer nodig), plus 2d als die niet af is. Vwo: opdracht 4, 6 en 7, ongeveer 30 minuten, plus 2d en 2e als die niet af zijn; opdracht 5 is extra.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Een stille sensor geeft 201, 205, 203, 207. Wat is de spreiding en waarom verschillen de getallen? (doel 1; antwoord: 6, want 207 min 201; ruis: elke meting wijkt een beetje af)
2. Je middelt 8 metingen met 10 ms ertussen. Hoe lang duurt dat en wat win je? (doel 2; antwoord: ongeveer 80 ms, minder ruis)
3. Ruw 204, 0 graden is 140 en 40 graden is 268. Hoeveel graden? (doel 3; antwoord: 20)

Na de les noteer ik per vraag het percentage: goed … %, fout … %. Is minder dan 80% goed bij vraag 3, dan kom ik in M2.2 uitgebreider op omrekenen terug: die les opent met een ijkopgave. Is het bij vraag 1 of 2 minder dan 80%, dan begin ik de volgende les met één opgave: de spreiding van `[201, 205, 203, 207]` en de tijd van 8 metingen met 10 ms ertussen. Slide 19 is de vooruitblik: een betrouwbaar getal hebben we nu, maar wat doe je ermee? Een voetgangerslicht reageert niet altijd hetzelfde op dezelfde knop. In M2.1 beschrijven we zo'n proces met toestanden.

## Differentiatie havo/vwo

- **Havo:** opdracht 2 en 3 in de les, rekenen met de stappen van slide 13 (eerst het begin eraf, dan de verhouding). Bij het middelen alleen "meer metingen, minder ruis, meer tijd".
- **Vwo:** bij opdracht 2 als klaar ook de formule in woorden opschrijven (2e). Het patroon uit opdracht 4: vier keer zoveel metingen geeft ongeveer de helft van de ruis (10, 4,5, 2,4, 1,3). Opdracht 6: een sensor die niet recht loopt, en waarom twee ijkpunten dan te weinig zijn. Opdracht 7: de afweging tussen ruis en tijd.
- **Sneller klaar (beide):** opdracht 4 of 5 in de les, op de micro:bit als er een staat.
- **Meer steun nodig:** opdracht 1d, en de stappen van slide 13 naast het werkblad.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Ruis | ruis | Het schommelen van metingen terwijl er niets verandert | 201, 205, 203, 207 bij een stil liggende sensor | Een sensor die steeds 2 graden te laag meet |
| Spreiding | spreiding | Grootste meting min kleinste meting | 207 min 201 is 6 | Het gemiddelde |
| Ijken | ijken | Met twee bekende punten een ruwe waarde omrekenen naar graden | 140 is 0 graden en 268 is 40 graden | Meer metingen middelen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een sensor geeft het ware getal | Antwoord A of D bij slide 3 | Slide 3: eerst voorspellen wat er staat bij tien metingen | Slide 4: dezelfde sensor, tien keer een ander getal | Hypothese |
| Middelen haalt de ruis helemaal weg | Antwoord C bij moment 2 | Slide 9 toont de spreiding per rij, ook die van 16 | Slide 9: de spreiding van 16 is 2,4, niet 0 | Hypothese |
| Middelen helpt tegen alles | Antwoord A bij moment 4 | Controle 4 zet ruis naast afwijking | Tien keer 150 gemiddeld is 150: een afwijking blijft | Hypothese |
| De ruwe waarde is al graden | Antwoord B bij moment 3 | Slide 12: eerst voorspellen bij ruw 236 | Slide 12: eerst het begin eraf, dan de verhouding | Hypothese |
| Ruis is een fout in het programma | Leerling zoekt de bug | Op slide 5 zeg ik dat het in de sensor zit | Slide 5: het zit in de sensor, het programma doet wat het moet | Hypothese |
| Meer metingen kost niets | Antwoord A bij moment 2 | Slide 9 toont de tijd per rij | Tel de `sleep(10)` na: 16 keer 10 ms is 160 ms | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- M1.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- `materiaal/`: `sim_microbit.py` (identieke kopie van het bestand van M1.1, de nagebootste micro:bit), `sensor_wereld.py` (een nagebootste temperatuursensor met ruis en een vast zaadje), `meten.py` (opdracht 4) en `ijken.py` (opdracht 5). Zet alle vier in één map; `python3 meten.py` werkt op elke computer met Python 3.11 of nieuwer, ook in Thonny. De nagebootste sensor geeft elke run dezelfde getallen, dus de uitkomsten in het antwoordenblad kloppen letterlijk. Op een echte micro:bit kopieer je alleen het programma zelf (de regels onder `try:` met `from microbit import *`); de uitkomsten wijken dan af, want echte ruis is willekeurig.
- Alles in de les werkt zonder hardware. Met hardware: een micro:bit met een analoge temperatuursensor op pin0 (bijvoorbeeld een TMP36). Dan laat je bij slide 4 en 9 echte metingen zien: `print(pin0.read_analog())` in een lus met `sleep(100)` en lees de getallen af in de seriële monitor. Wie geen sensor heeft, kan `display.read_light_level()` (0 tot 255) bij een stil liggende micro:bit gebruiken: ook die ruist.
- `round(x, 1)` (met twee argumenten) komt in `meten.py` en `ijken.py` voor en `max()` en `min()` in `meten.py`. M1.2 behandelt alleen `round(x)`; D1.4 en D1.14 hebben deze bewust niet behandeld. Ze staan in het programma met een commentaarregel erboven; de leerling hoeft ze alleen te lezen: `round(x, 1)` rondt af op één decimaal, `max` en `min` geven het grootste en het kleinste getal van een lijst.
- Er staan geen foutmeldingen op de slides, dus er is geen verschil met oudere Python-versies.
- `pin0.read_analog()` geeft op de micro:bit een getal van 0 tot 1023 (microbit-micropython.readthedocs.io, pagina "Pins") (bron: BBC micro:bit MicroPython docs, Input/Output Pins (read_analog), https://microbit-micropython.readthedocs.io/en/v2-docs/pin.html, geraadpleegd 2026-12-07).
- De getallen van een TMP36 (ongeveer 10 mV per graad, 500 mV bij 0 graden, dus bij 3,3 V ongeveer 155 plus 3,1 keer de temperatuur) (bron: Analog Devices, TMP35/TMP36/TMP37 Datasheet, https://www.analog.com/media/en/technical-documentation/data-sheets/TMP35_36_37.pdf, geraadpleegd 2026-12-07). De nagebootste sensor (140 plus 3,2 keer de temperatuur) is verzonnen maar ligt daar dichtbij; een echte sensor geeft andere ijkpunten, en dat is precies de les.
- Ijswater (veel ijs, ongeveer vijf minuten roeren) is 0 graden met ongeveer 0,5 graad nauwkeurigheid (bron: NIST Special Publication 1088, Maintenance, Validation, and Recalibration of Liquid-in-Glass Thermometers, https://doi.org/10.6028/NIST.SP.1088, geraadpleegd 2026-12-07); als tweede ijkpunt kraanwater van hooguit 45 graden, gemeten met een thermometer. Geen kokend water in de klas.
- De ingebouwde `temperature()` van de micro:bit meet de chip, niet de lucht, en geeft vaak enkele graden te hoog aan (bron: BBC micro:bit MicroPython docs (microbit.temperature) en microbit.org hardware-documentatie, https://microbit-micropython.readthedocs.io/en/v2-docs/microbit.html, geraadpleegd 2026-12-07). Een mooi echt voorbeeld van een afwijking, maar ik heb het niet gemeten.
- Het deck, `meten.py` en `ijken.py` dienen doel 2 en 3: de klas ziet de spreiding en de omrekening met dezelfde getallen. De componenten `RuisMeter` en `Middelen` dienen doel 1 en 2, `IjkLijn` doel 3.
- Slide 9 en 12 zijn click-driven (beeld hangt van het kliknummer af); slide 4 en 7 ook. Bedien ze in het venster dat de klas ziet.
