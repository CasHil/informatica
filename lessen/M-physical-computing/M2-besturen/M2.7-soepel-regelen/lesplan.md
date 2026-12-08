# Lesplan M2.7: Soepel regelen

| | |
| --- | --- |
| **Code** | M2.7 |
| **Domein** | M Physical computing, subdomein M2 Ontwikkeling |
| **Eindtermen** | M2 (fysieke systemen en processen modelleren met het oog op realtime besturing en daarmee een systeem bouwen dat ze bewaakt en bestuurt) |
| **Niveau** | alleen vwo, met een basisroute en een verdiepingsroute bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M2.6 Eindopdracht: een systeem dat een proces bestuurt |
| **Volgende les** | M2.8 Meer dingen tegelijk doen |
| **Voorkennis** | de regelkring en de aan/uit-regelaar `regel(temperatuur)` die slingert (M2.2), `if` en `else` (D1.5), een functie lezen die een waarde teruggeeft (D1.11), een dictionary veranderen (D1.16, alleen opdracht 4) |

**Overdracht uit M2.1 tot en met M2.3** (gelezen in de lesplannen, stand 7 december 2026).

- M2.2 (havo en vwo) geeft de regelkring: sensor, regelaar met doel, actuator, proces en de terugkoppeling. Leerlingen schreven `regel(temperatuur)` als functie die 1 of 0 teruggeeft (`if temperatuur < DOEL`), met `DOEL` bovenaan. Ze zagen op de nagebootste kamer dat aan/uit slingert: hoogste 21,9 graden en 7 keer aan of uit in een uur, omdat de verwarming traag reageert (het woord "traag" en "slingeren" kennen ze; "traagheid" noem ik hier). M2.2 zegt zelf dat het "later beter" kan; deze les is dat vervolg. De kamer in `materiaal/regelaar.py` heeft dezelfde regels als `kamer_wereld.py` van M2.2.
- Nieuw in M2.7: `regel` geeft nu een vermogen van 0 tot 100 terug in plaats van 1 of 0. Dat zeg ik op slide 8 hardop. Op een micro:bit wordt het `pin1.write_analog(round(vermogen * 1023 / 100))`: M2.2 schreef al `write_analog` in `kamer_wereld.py` zo om.
- Wat M2.2 niet had: begrenzen, KP en evenwicht. De kamer is hier schoon, zonder ruis (M2.2 liet ruis alleen in opdracht 3b voor vwo zien).
- M2.1 (toestandsdiagram) gebruik ik niet. M2.3 (deadline, `sleep`, `running_time()`) ook niet; dat komt in M2.8 terug. M2.4 tot en met M2.6 (practicum en eindopdracht) heb ik niet nodig: deze les staat los van het practicum, maar leerlingen met een eigen opstelling kunnen de regelaar er direct op toepassen.
- Simulator: M2.7 gebruikt `sim_microbit.py` van M1.1 alleen voor `microbit_kamer.py` (opdracht 5). `regelaar.py` rekent de kamer zelf uit in minuten, zonder `sleep` of pinnen: een omweg via `pin0.read_analog()` rondt de meting af op hele ruwe waarden (0,3 graad), en dan kloppen de getallen van het deck niet meer. De namen (`DOEL`, `BUITEN`, `regel`) zijn die van M2.2.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. het vermogen van een proportionele regelaar **uitrekenen** uit de meting, het doel en KP, met begrenzing tussen 0 en 100 procent (toepassen). Je laat het zien door bij een gegeven meting en KP het vermogen op te schrijven (controle 1 en 2, exit-ticket vraag 1, werkblad opdracht 1);
2. **uitleggen** waarom een proportionele regeling blijvend onder het doel blijft (de blijvende afwijking), aan de hand van het evenwicht tussen wat de regelaar vraagt en wat de kamer nodig heeft (begrijpen). Je laat het zien door dat in twee zinnen op te schrijven (controle 3, exit-ticket vraag 2, werkblad opdracht 3c);
3. **voorspellen** wat een grotere of kleinere KP doet met de blijvende afwijking en het doorschieten, en daar een afweging bij maken (analyseren). Je laat het zien door te zeggen of de afwijking kleiner of groter wordt en of de kamer meer doorschiet (controle 4, exit-ticket vraag 3, werkblad opdracht 2).

Waarom dit ertoe doet: een aan/uit-regeling schakelt de actuator steeds heen en weer en schiet door het doel. Bijna elke thermostaat, cruisecontrol en drone regelt zachter. Wie dit idee snapt, snapt waarom een regelaar altijd een afweging is tussen nauwkeurig en rustig.

De doelen staan op slide 6, na het spel: de klas ontdekt eerst zelf de regel (hoe verder van het doel, hoe harder), daarna benoem ik de doelen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over traagheid | Schrijft een letter, steekt tegelijk op |
| 0:04 | Ontdekken | 3, 4, 5 | Klas is de regelaar, bedient de demo | Kiest elke 3 minuten een vermogen, zegt zijn regel |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 0 | 7 | Aan/uit-grafiek als vergelijking | Kijkt, voorspelt eerst |
| 0:14 | Uitleg stap 1, voordoen | 8 | Denkt hardop bij de formule | Kijkt, zegt de stappen mee |
| 0:19 | Controle van begrip 1 en 2 | 9, 10 | Twee wisbordvragen | Schrijft, steekt op |
| 0:22 | Uitleg stap 2 | 11, 12, 13 | Voorspelvraag, grafiek, evenwichtsbalken | Voorspelt, volgt de balken |
| 0:28 | Controle van begrip 3 | 14 | Wisbordvraag over evenwicht | Schrijft, steekt op |
| 0:29 | Controle van begrip 4 en uitleg stap 3 | 15, 16 | Voorspelvraag, dan KP-demo | Voorspelt, kijkt |
| 0:34 | Begeleide inoefening | 17 | Opdracht 1a tot en met 1e | Rekent vermogens uit |
| 0:38 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 4 + 8 + 1 + 1 + 5 + 3 + 6 + 1 + 5 + 4 + 8 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is slide 7 en 8 samen (de aan/uit-grafiek en het voordoen): 6 minuten, waarin de klas de stappen meezegt.

Loopt de les uit: sla slide 7 (aan/uit-grafiek) over en kort het zelfstandig werken in tot 6 minuten; opdracht 2c (basis) en 3c (verdieping) worden dan huiswerk, en het huiswerk wordt ongeveer 3 minuten meer. Sla het exit-ticket nooit over. Zonder computers vervalt opdracht 2 als zelfstandig werk (de getallen lezen ze af uit slide 16).

## Voorkennis activeren

**Slide 2, 4 minuten, controlemoment 0.** Retrieval uit M2.2: de verwarming gaat uit bij 20 graden, wat doet de temperatuur daarna? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (stijgt nog even door). De verwarming is nog warm: dat is traagheid.
- Wie A kiest (blijft precies 20), ziet de verwarming als een knop zonder nawerking.
- Wie C kiest (daalt meteen), denkt dat uit meteen koud is.
- Wie D kiest (schommelt zonder reden), kent de oorzaak niet; verwijs naar traagheid.
- Vervolgvraag, mondeling: "En als de kamer dan te warm is geworden?" Dan schakelt de regeling weer aan en uit.
- Tweede vraag, mondeling, uit D1.11 (een eerdere unit): ik schrijf `def plus_tien(x): return x + 10` op het bord. "Wat print `print(plus_tien(5) * 2)`?" 30: de aanroep wordt vervangen door de waarde 15. Wie 25 zegt, laat de aanroep niet vervangen door zijn waarde; dat heb ik nodig bij `regel(meting)`. Ik kies de leerling met een naamstokje en wacht minstens drie seconden.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Hoe verder van het doel, hoe harder (zelf ontdekt) | Nog geen naam, geen formule |
| 1 | 8 | Vermogen is afwijking maal KP, begrensd 0 tot 100 | Nog geen KP kiezen, geen blijvende afwijking |
| 2 | 11, 12, 13 | De temperatuur blijft onder het doel (evenwicht) | Geen formule voor de afwijking (alleen verdieping) |
| 3 | 15, 16 | KP is een afweging: kleiner of groter | Geen integraal en afgeleide (alleen opdracht 4 voor wie wil) |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3: "Jij bent de regelaar." De klas kiest samen.
2. Slide 4: de kamer start op 15 graden, de klas kiest tien keer een vermogen (0, 25, 50, 75 of 100 procent) voor drie minuten. Ronde 1 vrij. Meestal gaat het mis: eerst te lang vol, dan te laat remmen, want de verwarming is traag. Ronde 2 na "Opnieuw", met de vraag "Welke regel ga je nu volgen?".
3. Slide 5: eerst laat ik twee of drie leerlingen hun regel zeggen, daarna klik ik: "Hoe verder onder 20, hoe harder de verwarming".

Ik zeg tot slide 5 niets over proportioneel of KP. Vragen die helpen: "Waarom nu 50 en net 100?", "Wat deed je toen je dichtbij 20 kwam?".

**Wat de klas voorspelt, waarop ze let en wie verklaart.** Slide 7: de klas voorspelt waar de lijn eindigt en let op het doorschieten; een leerling verklaart waarom aan/uit steeds door het doel schiet. Slide 11 tot en met 13: de klas voorspelt waar de temperatuur uitkomt (meestal "op 20"), let op de lijn na 60 minuten en daarna op de twee balken; een leerling verklaart waarom de kamer onder 20 blijft. Slide 16: de klas voorspelt wat KP 400 doet, let op de hoogste temperatuur en de afwijking, en een leerling verklaart het verschil met KP 40.

**Verbinding:** op slide 16 zet ik aan/uit uit M2.2 naast KP 400: aan/uit is een proportionele regelaar met een heel grote KP (van de vorige les naar deze). Op slide 8 koppel ik elke regel code aan een stap van de formule op het werkblad (van weergave naar weergave).

De kamer in het deck is een nagebootste kamer met de getallen van `materiaal/regelaar.py`; het deck en het programma geven dezelfde grafiek.

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** Eén klik per denkstap, met de code van de regelaar tot en met de begrenzing. Meting is 17 graden, KP is 40.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Het doel staat vast: 20 graden." |
| 2 | "KP is hoeveel procent vermogen ik geef per graad afwijking. Ik kies 40." |
| 3 | "De sensor meldt 17 graden." |
| 4 | "Hoe ver zit ik onder het doel? 20 min 17 is 3. Dat is de afwijking." |
| 5 | "3 graden maal 40 procent per graad is 120 procent." |
| 6 en 7 | "Meer dan 100 kan een verwarming niet. Is 120 groter dan 100? Ja. Dan maak ik er 100 van." |
| 8 | "Onder 0 kan ook niet. Is 100 kleiner dan 0? Nee, dus hier verandert niets." |
| 9 | "De regelaar vraagt vol vermogen." |

Ik zeg erbij dat "afwijking" hier geen Python-fout is maar het verschil met het doel. Vanaf klik 4 laat ik de klas de stappen "doel min meting, maal KP, begrenzen" meezeggen.

Ik loop de code regel voor regel na en noem de waarden hardop ("doel is 20, KP is 40, meting is 17, afwijking is 3"). Haken leerlingen af, dan ga ik terug naar de formule en laat ik een leerling met meting 19,5 de stappen zeggen voordat ik verder klik.

**Slide 13, 3 minuten.** Eén klik per kamertemperatuur, balken voor "regelaar vraagt" en "nodig om te blijven".

| Klik | Wat ik zeg |
| --- | --- |
| 1 (18 graden) | "Hij vraagt 80. Er is maar 24 nodig om de temperatuur te houden. Er komt veel meer bij dan er wegloopt: de kamer wordt warmer." |
| 2 (19 graden) | "Hij vraagt 40, er is 27 nodig. Nog steeds meer erbij." |
| 3 (19,3 graden) | "Hij vraagt 28, er is 27,9 nodig. Gelijk. Hier blijft de kamer. Dat is 0,7 graden onder het doel." |
| 4 (20 graden) | "Op het doel is de afwijking 0, dus vraagt de regelaar 0. Maar er is 30 nodig. Dus de kamer koelt af. Op 20 blijven kan niet." |

Daarna: "Een proportionele regelaar heeft een afwijking nodig om iets te doen. Zonder afwijking doet hij niets, dus kan hij ook geen verloren warmte aanvullen."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op het wisbordje; ik ga pas verder bij ongeveer 80% goed. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Heeft de klas minder dan 80% goed, dan volgt de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Moment 0 is de ophaalvraag (slide 2).

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Meting 19,5, KP 40: vermogen | D (20) | 1 | Slide 8 nog eens, de klas doorloopt de stappen hardop met meting 19,5 |
| 2 | 10 | Meting 15, KP 40: vermogen | C (100) | 1 | Begrenzen op het bord met meting 16 |
| 3 | 14 | KP 10, op 19 graden is 27 nodig: wat doet de kamer | A (daalt) | 2 | Slide 13 terug: "wat vraagt hij, wat is nodig?" |
| 4 | 15 | KP wordt 200: wat gebeurt er | B (kleinere afwijking, meer doorschieten) | 3 | Slide 16: eerst KP 40 en daarna 400 laten zien |

Wat de foute antwoorden betekenen:

- Moment 1, A (0,5): de leerling vergat KP te gebruiken en gaf de afwijking terug.
- Moment 1, B (39,5): de leerling trok de afwijking van KP af in plaats van te vermenigvuldigen.
- Moment 1, C (780): de leerling rekende met de meting zelf (40 maal 19,5), niet met de afwijking.
- Moment 2, D (200): begrenzen vergeten. Zeg: "Een verwarming kan niet 200 procent leveren."
- Moment 2, B (40): de leerling nam KP over als vermogen.
- Moment 3, B (stijgt): de leerling denkt dat de verwarming aan is en het dus warmer wordt, en vergelijkt niet met wat nodig is. Terug naar de balken.
- Moment 3, C (blijft op 19): de leerling ziet 19 als rust. Rust is er alleen als vraag en nodig gelijk zijn (hier 17,7).
- Moment 4, A: de leerling denkt dat KP niets uitmaakt. Laat KP 40 en KP 400 naast elkaar zien.
- Moment 4, C: de leerling draait het om. Een grotere KP geeft bij dezelfde afwijking meer vermogen.
- Moment 4, D: de leerling verwart sterker met trager. Een sterkere regelaar bereikt het doel eerder.

Slide 11 (komt de temperatuur op 20 uit?) is een voorspelling vóór de uitleg en telt niet als controle. De meeste leerlingen kiezen A of C: dat is de verrassing van slide 12.

**Begeleide inoefening (slide 17, 4 minuten), werkblad opdracht 1.** KP is 40.

- Ik doe: rij a (meting 18, vermogen 80) staat al ingevuld; ik loop de stappen in één zin langs.
- Wij doen: rij b (19,2) samen op het bord: afwijking 0,8, maal 40 is 32.
- Jij doet: rij c (16, 100), d (20, 0) en e (21, 0) alleen. Na c en d schrijft iedereen het vermogen op het wisbordje en steekt op. Bij e vraag ik: "De kamer is te warm. Wat doet de verwarming?" Antwoord: uit, vermogen 0.

## Zelfstandig werken

**Slide 17, 8 minuten.** Alleen starten als rij c en e bij ongeveer 80% goed zijn. Anders eerst rij e klassikaal en het zelfstandig werken met 2 minuten inkorten.

De instructie telt mee in de 8 minuten en staat ook op de slide:

- Wat: basis opdracht 2, dan 3; verdieping opdracht 3, dan 2. Opdracht 1 deden we samen.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: 8 minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee; wat huiswerk heet in de tabel doe je thuis.
- Klaar: opdracht 4.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1f, 1g | vastzetting | Een kleinere KP vergelijken | in de les | in de les | 1 |
| 2a tot en met 2c | vastzetting | Python: KP veranderen, drie keer draaien, tabel invullen | in de les | huiswerk | 7 (2 om te starten, 3 voor de runs, 2 voor b en c) |
| 2d, 2e | verdieping | Aan/uit als grote KP, KP kiezen | huiswerk | huiswerk | 3 |
| 3a tot en met 3c | verdieping | Evenwicht met een tabel | huiswerk | in de les | 7 op papier |
| 3d tot en met 3g | synthese | De formule voor de afwijking | niet | huiswerk (in de les als de tijd het toelaat) | 10 |
| 4 | synthese | De afwijking wegwerken (geheugen in de regelaar) | extra | extra, huiswerk | 20 |
| 5 | verdieping | micro:bit (of `microbit_kamer.py` in de simulator) | extra | extra | 15 |

Basis in de les: 1 + 7 = 8 minuten. Verdieping in de les: 1 + 7 = 8 minuten.

Huiswerk: basis ongeveer 12 minuten (opdracht 2d, 2e en 3a tot en met 3c), verdieping ongeveer 20 minuten (opdracht 2 en 3d tot en met 3g). Opdracht 4 is extra en duurt 20 minuten.

Opdracht 2 en 4 hebben een computer nodig. Zonder computers lees ik de getallen van opdracht 2 af in de KP-demo van slide 16 en vullen de leerlingen de tabel in.

Feedback tijdens het werk gaat over de aanpak, niet over de persoon of een cijfer. Bij opdracht 2 vraag ik: "Hoe controleer je dat dit getal bij deze KP hoort?" Bij opdracht 3: "Wat is je volgende stap?" Een leerling die bij moment 1 of 2 onder de 80% zat, werkt de eerste minuten met mij aan de makkelijkste opdracht: opdracht 1, rij b en c.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. De meting is 18 en KP is 25. Wat vraagt de regelaar? (doel 1, antwoord: 50 procent)
2. Waarom blijft de kamer onder het doel? (doel 2)
3. Wat verandert er als KP groter wordt? (doel 3)

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %, fout … % (vooral 25 of 40 of 450). Vraag 2: goed … %, fout … % ("de verwarming is te zwak" zonder het evenwicht). Vraag 3: goed … %, fout … % (alleen "nauwkeuriger", zonder het doorschieten). Is minder dan 80% goed bij vraag 2, dan neem ik aan het begin van M2.8 één minuut voor de balken van slide 13 van M2.7, voordat ik de ophaalvraag van M2.8 stel. Bij vraag 1 onder de 80% geef ik die leerlingen aan het begin van M2.8 één rij uit opdracht 1 op een wisbordje.

Slide 19 is de vooruitblik: een echte machine regelt niet alleen, hij knippert, luistert naar een knop en praat met een scherm. Hoe doet één processor dat tegelijk? Dat staat in M2.8, die ik wel bouwde.

## Differentiatie havo/vwo

Deze les is alleen voor vwo; havo slaat hem over. Binnen vwo zijn er twee routes.

- **Basisroute:** het vermogen uitrekenen, de grafieken lezen en het evenwicht in een tabel (opdracht 1, 2, 3a tot en met 3c). Geen formules voor de afwijking.
- **Verdiepingsroute:** de formule e = 30 / (KP + 3) afleiden en toepassen (opdracht 3d tot en met 3g), en in opdracht 4 een regelaar met geheugen, waarmee de afwijking verdwijnt. Dat is het integrerende deel van een PI-regelaar; de term hoeven leerlingen niet te leren.
- **Sneller klaar (beide):** opdracht 4, daarna opdracht 5 (micro:bit).
- **Meer steun nodig:** opdracht 1 met de rijen a en b samen en de uitwerking van de stappen op het bord; daarna opdracht 2.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Het verschil met het doel | afwijking | Doel min meting | meting 17 bij doel 20 geeft afwijking 3 | Een fout in het programma |
| Hoe sterk de regelaar reageert | KP | Het aantal procent vermogen per graad afwijking | `KP = 40` | Het vermogen zelf |
| Het stuk dat blijft | blijvende afwijking | De afwijking waarbij vraag en nodig gelijk zijn en de kamer blijft staan | 19,3 graden bij KP 40 | De afwijking op het eerste moment |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een proportionele regeling haalt het doel precies | Antwoord A bij slide 11 | De voorspelling op slide 11 vóór het beeld laten doen | Slide 13: op 20 vraagt de regelaar 0 | Hypothese |
| Meer vermogen is altijd beter | Antwoord A of C bij moment 4 | Moment 4 eerst laten voorspellen | Slide 16: KP 400 schiet door, de verwarming schakelt als aan/uit | Hypothese |
| Afwijking is een fout in het programma | Zoekt een bug als de kamer onder 20 blijft | Op slide 8 zeggen dat afwijking het verschil met het doel is | Zeg de afwijking uit: doel min meting, het verschil met het doel | Hypothese |
| Het vermogen kan boven 100 of onder 0 | Antwoord D bij moment 2, rij e blijft negatief | Slide 8 klik 6 en 7 bij moment 2 herhalen | Begrenzen op het bord: een verwarming kan niet koelen | Hypothese |
| Aan/uit en proportioneel zijn totaal verschillend | Zegt dat aan/uit "geen regelaar" is | Slide 7 en 16 naast elkaar zetten | Slide 16: aan/uit is een proportionele regelaar met een gigantische KP | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- M2.7` vanuit `tooling/projects/informatica`). Slide 4 en 16 zijn interactief en hangen niet aan het kliknummer: bedien ze in het venster dat de klas ziet. Doel per hulpmiddel: de kamer van slide 4 (`HandRegelen`) dient de ontdekking voor doel 1, `CodeSpoor` (slide 8) doel 1, `KamerGrafiek` en `Evenwicht` (slide 12 en 13) doel 2, `KpDemo` (slide 16) doel 3.
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- `materiaal/regelaar.py`: de nagebootste kamer en de regelaar, draait op elke computer met Python 3.11 of nieuwer (Thonny is een voorbeeld). Dit is de route zonder hardware. Alle getallen in het deck en de antwoorden komen hieruit. Hij gebruikt `sim_microbit.py` niet (zie de overdracht bovenaan); `regel` heeft dezelfde naam en de constanten `DOEL` en `BUITEN` als M2.2. Er staan geen foutmeldingen in de les, dus er is geen verschil met oudere Python-versies.
- `materiaal/microbit_kamer.py`: dezelfde kamer op een micro:bit, voor opdracht 5 en als demonstratie. Alleen een micro:bit nodig, geen sensor of verwarming. Op de computer draait hij met `sim_microbit.py` van M1.1 (kopie in dezelfde map zetten; staat in `M1.1/materiaal/`): knop B wordt dan op 8 seconden ingedrukt, de plotterregels komen op het scherm en na 30 seconden nagebootste tijd staat het laatste beeld van de 25 ledjes als tekst eronder. Het bestand is gemaakt zonder een echte micro:bit. Deze aanroepen kloppen met de MicroPython-documentatie van het bordje: `display.set_pixel(x, y, helderheid)` met helderheid 0 tot en met 9, `button_a.was_pressed()`, `display.scroll(tekst)`, `round(getal, 1)` op de MicroPython van het bordje, en `print((a, b))` voor de plotter van Mu. Het bestand gebruikt bewust geen f-strings (oudere MicroPython-versies kennen ze niet) en laat `delay=` bij `scroll` weg: `sim_microbit.scroll` kent de parameter wel, maar negeert de waarde. (bron: BBC micro:bit MicroPython docs (display, button), Mu tutorials (plotter) en sim_microbit.py, https://microbit-micropython.readthedocs.io/en/v2-docs/display.html, geraadpleegd 2026-12-07)
- Een echte opstelling: kamertemperatuur meten met een sensor (bijvoorbeeld een TMP36 op pin 0, met 3,3 V als referentie) en een verwarmingselement of lampje via `pin1.write_analog(...)` (waarde 0 tot en met 1023). Sluit nooit een verwarming rechtstreeks op de pin aan: gebruik een transistor of een module met eigen voeding, en laat dit door de docent nakijken. Voor de lesvoorbereiding is dit niet nodig. (bron: Analog Devices TMP36 Datasheet, BBC micro:bit MicroPython docs (pin) en tech.microbit.org (Edge connector), https://www.analog.com/media/en/technical-documentation/data-sheets/TMP35_36_37.pdf, geraadpleegd 2026-12-07)
- De kamerparameters (buiten 10 graden, verlies 0,03 per graad verschil per minuut, verwarming 0,01 graden per procent, traagheid 0,1) zijn gekozen om de verschillen goed zichtbaar te maken; het is geen model van een echte kamer.
- Er is geen ruis in deze les. De meting is exact. Bij een ruisige sensor (M1.4) zou een grote KP de ruis versterken; dat is stof voor een vervolg en komt hier niet aan bod.
