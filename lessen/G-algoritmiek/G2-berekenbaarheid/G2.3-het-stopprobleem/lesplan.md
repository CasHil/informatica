# Lesplan G2.3: Het stopprobleem: wat geen computer kan

| | |
| --- | --- |
| **Code** | G2.3 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G2 Berekenbaarheid |
| **Eindtermen** | G2 (berekeningen op verschillende abstractieniveaus karakteriseren; klassieke onberekenbare problemen herkennen: het stopprobleem als eerste onberekenbaar probleem) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G2.2 Een Turingmachine programmeren |
| **Volgende les** | G2.4 Practicum: een moeilijk probleem aanpakken |
| **Voorkennis** | een machine die nooit stopt, in tegenstelling tot een machine die vastloopt (G2.1, G2.2 opdracht 3c); een `while`-lus (D1.7), een functie met een parameter (D1.10, D1.11) en `True` en `False`; te traag door groei, het handelsreizigersprobleem (G1.1 tot en met G1.5); een bestand regel voor regel lezen met `with open(...)` en `for` (D1.18) voor vier regels code op slide 9 |

**Aanname over de buren.** Van G2.1 en G2.2 heb ik de lesplannen en de decks gelezen: de Turingmachine, de notatie, stoppen en vastlopen, en opdracht 3c van G2.2 (een machine met een foute laatste regel die eindeloos naar rechts loopt) bestaan; die gebruik ik als ophaalvraag. Van G2.4 en G2.5 neem ik alleen de titels aan: G2.4 een practicum over een moeilijk probleem, G2.5 een eindopdracht over haalbaarheid. Ik beloof in deze les niets voor die lessen, behalve dat de vraag "wat doe je met een probleem dat te traag of onmogelijk is?" er waarschijnlijk op aansluit. Van G1.3 (het handelsreizigersprobleem, alles proberen) neem ik aan dat het "te traag" daar een naam kreeg en dat de leerlingen weten dat 40 steden onhaalbaar veel routes geven; ik gebruik dat alleen als contrast. Van D1.18 neem ik aan dat een bestand regel voor regel lezen bekend is (`with open(...)` en een `for`-lus; `read()` is daar niet geleerd en staat dus niet op de slide); het staat maar op één slide. Van B1.7 neem ik het tellen van stappen aan.

**De kern van de les.** Het stopprobleem: er bestaat geen programma `stopt(programma, invoer)` dat voor elk programma en elke invoer na eindige tijd zegt of `programma(invoer)` ooit stopt. Het bewijs is de klassieke tegenspraak van Turing (1936) met het hulpprogramma `dwars`. Ontdekt wordt het in twee delen: eerst met het 3n+1-programma (Collatz) dat je niet kunt uitrekenen of het altijd stopt, en dan met het gedachte-experiment `dwars(dwars)`.

**Nieuwe woorden in deze les.** **Stopprobleem**, **onberekenbaar** (er bestaat geen programma dat het voor alle invoer goed oplost) en **tegenspraak** (twee dingen die niet allebei kunnen). **Eeuwig doorgaan** gebruik ik voor een programma dat nooit stopt, om het te scheiden van **vastlopen** (G2.1). **Dwars** is een hulpnaam in deze les, geen vaktaal.

Wat deze les niet doet: andere onberekenbare problemen (alleen genoemd), het bewijs dat elk programma als tekst op een Turingmachine past, de stelling van Rice, het begrip "beslisbaar" als vaktaal naast "berekenbaar", en een oplossing voor het 3n+1-probleem (dat is een open vraag).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** (begrijpen) wat het stopprobleem is en waarom "het programma een uur laten draaien" er geen antwoord op geeft. Je laat het zien door in twee zinnen te zeggen waarom "nee" zeggen na een uur fout kan zijn;
2. de redenering die laat zien dat een programma `stopt` niet kan bestaan **navertellen** (begrijpen): wat `dwars` doet en waar de tegenspraak zit. Je laat het zien door op te schrijven wat `dwars(dwars)` doet als `stopt` True zegt en waar dan de tegenspraak zit;
3. een vraag **indelen** (begrijpen) als makkelijk, te traag of onmogelijk, en zo onberekenbaar scheiden van te traag (G1). Je laat het zien door bij drie voorbeelden M, T of O te kiezen en het verschil met te traag te noemen.

Waarom dit ertoe doet: er zijn dingen die geen computer ooit zal kunnen, hoe snel of slim hij ook is. Dat is geen kwestie van wachten op betere techniek. Het verklaart ook waarom er geen perfecte bugzoeker bestaat.

De doelen komen op slide 6, na de ontdekking: de leerlingen hebben de vraag dan zelf al gevoeld. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag: een machine die nooit stopt (G2.2), wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3 | Geeft het 3n+1-programma, laat n = 6 met de hand doen | Rekent n = 6 en een eigen n, telt de stappen |
| 0:07 | Ontdekken | 4 | Bedient `Hagelsteen`: n = 6, 7, 27 | Voorspelt 27, vergelijkt met eigen uitkomst |
| 0:10 | Ontdekken | 5 | Vraagt of het altijd stopt | Schrijft een letter, steekt op |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 7 | Maakt de vraag precies: `stopt` | Zegt wat `stopt` moet geven |
| 0:14 | Controle 1 | 8 | Wisbordvraag: waarom een uur wachten niet werkt | Schrijft een letter, steekt op |
| 0:15 | Uitleg stap 2 | 9 | Een programma is tekst en mag zichzelf lezen | Zegt waar het programma staat |
| 0:17 | Uitleg stap 3 | 10 | Laat `dwars` zien | Voorspelt per klik |
| 0:19 | Controle 2 | 11 | Wisbordvraag: wat doet `dwars(p)`? | Schrijft een letter, steekt op |
| 0:20 | Voordoen | 12 | Voert het bewijs uit, één klik per denkstap | Zegt per klik wat volgt |
| 0:24 | Controle 3 | 13 | Wisbordvraag: wat doet het echt? | Schrijft een letter, steekt op |
| 0:25 | Uitleg stap 4 | 14 | Onberekenbaar naast makkelijk en te traag | Zegt het verschil met G1 |
| 0:27 | Controle 4 | 15 | Wisbordvraag: wat betekent onberekenbaar? | Schrijft een letter, steekt op |
| 0:28 | Begeleide inoefening, controle 5 | 16 | Drie vragen: makkelijk, te traag of onmogelijk | Schrijft M, T of O, steekt op |
| 0:32 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:44 | Afsluiting | 18 | Exit-ticket | Vult briefje in |
| 0:49 | Vooruitblik | 19 | Stelt de vraag voor G2.4 | Luistert |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 4 minuten, waarin de klas per klik zegt wat volgt.

Tijdsom: voorkennis 3 + opdracht 3n+1 4 + Hagelsteen 3 + vraag 1 + doelen 1 + stopt 2 + controle 1 1 + tekst als invoer 2 + dwars 2 + controle 2 1 + bewijs 4 + controle 3 1 + onberekenbaar 2 + controle 4 1 + begeleide inoefening met controle 5 4 + zelfstandig 12 + exit-ticket 5 + vooruitblik 1 = 50 minuten.

Loopt de les uit: slide 9 (een programma is tekst) kort ik in tot één zin en één minuut, en slide 14 laat ik zonder het tabelletje: ik zeg alleen de laatste rij. Het zelfstandig werken kort ik in tot 8 minuten (havo opdracht 2 en 3, vwo opdracht 2 en 3). Controle 1, 2, 3 en 4 en het exit-ticket sla ik nooit over: daar zitten de drie doelen.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit G2.2, opdracht 3c: een machine met drie regels (`q0 0 0 → q0`, `q0 1 1 → q0`, `q0 _ _ → q0`) op de band 101. Iedereen schrijft een letter, op mijn teken tegelijk omhoog.

- Goed: B (hij stopt nooit). Na de 1 komt een leeg vakje; de derde regel zegt "laat leeg, ga naar rechts, blijf in q0", en dat herhaalt zich eindeloos.
- Wie A kiest, denkt dat het einde van het getal het einde van de machine is. Wie C kiest, ziet de derde regel niet. Wie D kiest, verwart dit met plus één.
- Vervolgvraag, mondeling: "Is dit vastlopen?" Nee: vastlopen is dat er geen regel is. Hier is er steeds een regel. Dat is het verschil tussen vastlopen en eeuwig doorgaan.
- Tweede vraag, mondeling, uit D1.7 (een eerdere unit): "Wat doet `while True: pass`?" Goed: de lus herhaalt eindeloos en doet niets. Dat heb ik straks nodig bij `dwars` op slide 10. Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Soms kun je niet van tevoren zien of een programma stopt; wachten helpt niet (zelf ontdekt met 3n+1) | Geen bewijs, geen naam |
| 1 | 7, 8 | De vraag precies: `stopt(programma, invoer)` geeft altijd True of False | Hoe `stopt` er van binnen uitziet |
| 2 | 9 | Een programma is tekst en mag dus zichzelf als invoer krijgen | Turings universele machine (alleen vwo, mondeling) |
| 3 | 10, 12 | `dwars` doet het tegenovergestelde van wat `stopt` voorspelt; `dwars(dwars)` geeft een tegenspraak | Andere bewijsvormen, het begrip diagonaal |
| 4 | 14 | Onberekenbaar is iets anders dan te traag: er bestaat geen programma | Andere onberekenbare problemen, de stelling van Rice |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3, 4 minuten, tweetallen, op papier. Eerst samen n = 6 met de hand: 6, 3, 10, 5, 16, 8, 4, 2, 1, acht stappen. Dan kiest elk tweetal een eigen n van 1 tot 20 en telt de stappen. Wie heeft de meeste? (De meeste stappen onder 20: 20, bij n = 18 en n = 19.) Ik zeg niet hoe het programma heet en ook niet dat niemand het snapt. Ik loop rond en kijk of ze 3n + 1 goed uitrekenen (niet 3(n + 1)).
2. Slide 4, 3 minuten. Klik 0: n = 6 (acht stappen, klopt met het papier). Klik 1: n = 7 (16 stappen). Voor klik 2 voorspellen ze n = 27: meer of minder dan 30 stappen? Klik 2: 111 stappen, met een piek bij 9232.
3. Slide 5, 1 minuut: "Stopt dit voor elk getal?" Goed is D: niemand weet het. Een voorspelling, geen controle van begrip.

Bij de demo op slide 4 let de klas op het aantal stappen en hoe hoog n komt; een leerling zegt wat hij ziet: je kunt het aantal stappen niet van tevoren raden. Bij het bewijs op slide 12 let de klas op wat `dwars` doet bij ja en bij nee; een leerling verklaart waarom beide antwoorden tot een tegenspraak leiden.

**Verbinding:** op slide 14 zet ik het stopprobleem naast het handelsreizigersprobleem uit G1.3 in één tabel (de vorige unit, van te traag naar onmogelijk), en op slide 9 koppel ik een programma als tekstbestand aan de regels van de Turingmachine uit G2.1 en G2.2 (twee weergaven van hetzelfde: een programma is tekst).

Vragen die helpen: "Stopt het altijd voor jouw getal?", "Kon je van tevoren zien hoeveel stappen n = 27 zou kosten?" (nee), "Stel dat je programma na een uur nog bezig is: wat weet je dan?" (dat wordt controle 1).

## Voordoen (hardop denken)

**Slide 12, 4 minuten.** Ik loop `dwars` regel voor regel na en noem hardop wat `stopt(programma, programma)` teruggeeft en welke tak daarbij hoort. Haakt een leerling af, dan ga ik terug naar de twee bijschriften op slide 10. Eén klik per denkstap. Voor elke klik vraag ik: "Wat volgt hieruit?" en laat een leerling antwoorden. Dit is de kern van de les.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Stel dat `stopt` bestaat. Dan kan ik `dwars` schrijven. Dwars is zelf een programma, dus ik mag het zichzelf als invoer geven. Ik vraag aan `stopt`: stopt dwars(dwars)? Er zijn maar twee antwoorden. Ik probeer ze allebei." |
| 1 | "Stel dat `stopt` ja zegt: dwars(dwars) stopt." |
| 2 | "Maar kijk wat dwars doet als `stopt` ja zegt: de lus. Dwars(dwars) gaat eeuwig door." |
| 3 | "Dat spreekt zichzelf tegen. `stopt` zei dat hij stopt, en hij gaat eeuwig door. Dus ja kan niet het antwoord zijn." |
| 4 | "Dan misschien nee: dwars(dwars) gaat eeuwig door." |
| 5 | "Maar kijk wat dwars doet als `stopt` nee zegt: hij slaat de lus over en stopt meteen." |
| 6 | "Weer een tegenspraak. `stopt` zei dat hij eeuwig doorgaat, en hij stopt." |
| 7 | "Geen van beide antwoorden klopt. De fout zit niet in dwars: dwars volgt direct uit `stopt`. Mijn enige aanname was dat `stopt` bestaat. Die aanname is dus fout. Er is geen programma dat dit voor elk programma en elke invoer goed zegt." |

Daarna zeg ik: "Dit is geen kwestie van een slimmere programmeur. Het bewijs sluit uit dat zo'n programma ooit bestaat."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort; pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Waarom is "wacht een uur" geen `stopt`? | C (na een uur nee zeggen kan fout zijn) | 1 | Slide 4 terug: n = 27 kostte 111 stappen; na 50 stappen nee zeggen was fout geweest |
| 2 | 11 | `stopt(p, p)` zegt True: wat doet `dwars(p)`? | A (hij gaat eeuwig door) | 2 | Slide 10 terug: de twee bijschriften nog eens, met een voorbeeld-p |
| 3 | 13 | `stopt` zegt nee voor `dwars(dwars)`: wat doet het echt? | B (hij stopt meteen) | 2 | Slide 12 terug: klik 4 tot en met 6, een leerling zegt de stappen |
| 4 | 15 | Wat betekent onberekenbaar? | D (geen enkel programma kan het, ook later niet) | 3 | Slide 14 terug: de laatste rij; vraag "wat is het verschil met de tweede rij?" |
| 5 | 16 | Drie vragen: makkelijk, te traag of onmogelijk? | M, T, O | 3 | Terug naar slide 14, dan de rij nog eens |

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling ziet het als een kwestie van tijd en geld. B: haalt de taal erbij. D: heeft de regel verkeerd om.
- Moment 2, B: leest het programma verkeerd (bij True komt de lus). C: haalt vastlopen en eeuwig doorgaan door elkaar. D: ziet niet dat het uit het programma volgt.
- Moment 3, A: gelooft het antwoord van `stopt` en niet het programma. C: vastlopen en eeuwig doorgaan door elkaar. D: denkt dat het van de machine afhangt; het hangt alleen af van het programma.
- Moment 4, A: denkt dat het wachten is op een slimmere programmeur. B: haalt onberekenbaar en te traag door elkaar (G1). C: denkt dat het aan de machine ligt.
- Moment 5, rij 2 met O: denkt dat te traag onmogelijk is; er bestaat wel een programma (alles proberen). Rij 3 met T: denkt dat het een kwestie van tijd is; een uur wachten is geen antwoord.

**Begeleide inoefening (slide 16, 4 minuten), werkblad opdracht 1.** Ik doe rij 1 hardop: "Staat er `while True`? Dat is zoeken in tekst. Ik hoef het programma niet uit te voeren. Makkelijk." Wij doen rij 2: de klas antwoordt op het wisbordje, ik klik. Jij doet rij 3: de klas antwoordt, dan klik ik.

## Zelfstandig werken

**Slide 17, 12 minuten.** Alleen starten als controle 4 en 5 goed gingen. Gingen ze slecht, dan doe ik opdracht 3 nog een keer klassikaal en doen de leerlingen alleen opdracht 2.

De instructie telt mee in de twaalf minuten en staat ook op de slide (vier punten):

- Wat: havo opdracht 2, 3 en 4; vwo opdracht 2, 3 en 5.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee en geef opmerkingen, geen cijfer. Wat niet af is, is huiswerk.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Zes programma's: stopt het, stopt het niet, of weet niemand het? | in de les | in de les | 4 (vwo 3) |
| 3 | vastzetting | Het bewijs invullen | in de les | in de les | 4 (vwo 3) |
| 4 | verdieping | Een bugzoeker die alles vindt: waarom niet, wat wel? | 4a en 4b in de les, 4c huiswerk | huiswerk | 3 |
| 5 | verdieping | `dwars` omdraaien; een `stopt` die "weet ik niet" mag zeggen | niet | 5a en 5b in de les, 5c huiswerk | 5 |
| 6 | synthese | Python: 3n+1 tellen en een stopt met tijdslimiet | huiswerk | huiswerk | 15 |

Wat in twaalf minuten past, opstarten meegeteld (werkblad pakken: 1 minuut): havo opdracht 2 (4 minuten), opdracht 3 (4 minuten), opdracht 4a en 4b (3 minuten). Vwo: opdracht 2 (3 minuten), opdracht 3 (3 minuten), opdracht 5a en 5b (5 minuten). Alles op papier.

Huiswerk havo: opdracht 4c (2 minuten) en opdracht 6a en 6b (12 minuten, computer opstarten meegeteld): ongeveer 14 minuten; 6c is extra. Huiswerk vwo: opdracht 4 (3 minuten), 5c (3 minuten) en opdracht 6a en 6b (12 minuten): ongeveer 18 minuten; 6c is extra.

Wie bij controle 4 of 5 fout had, werkt de eerste minuten met mij aan opdracht 2 (de makkelijkste) en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die bij controle 3, 4 en 5 twijfelden. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?", bij 3 en 5 "Welke aanname maak je hier?".

## Afsluiting (exit-ticket)

**Slide 18, 5 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom kun je het stopprobleem niet oplossen door een uur te wachten? (doel 1: na een uur nee zeggen kan fout zijn; het programma kan later nog stoppen)
2. Wat doet `dwars(dwars)` als `stopt` True zegt, en wat is dan de fout? (doel 2: hij gaat eeuwig door, terwijl `stopt` zei dat hij stopt: een tegenspraak; de fout zit in de aanname dat `stopt` bestaat)
3. Noem iets wat onmogelijk is en iets wat alleen te traag is. (doel 3: onmogelijk is het stopprobleem; te traag is bijvoorbeeld de kortste route langs veel steden)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed (het programma kan later nog stoppen) … %, fout ("kost te veel tijd" of "computer te traag") … %. Vraag 2: goed (eeuwig door, tegenspraak, fout in de aanname) … %, fout (geen tegenspraak genoemd) … %. Vraag 3: goed (onmogelijk en te traag gescheiden) … %, fout (beide hetzelfde genoemd) … %. Is minder dan 80% goed bij vraag 2, dan begin ik de volgende les met slide 12 van deze les nog een keer, die de klas stap voor stap navertelt. Na de les sorteer ik op vraag 2: wie geen tegenspraak noemt, spreek ik de volgende les kort aan en neem ik slide 12 nog een keer met hem door.

**Slide 19, 1 minuut.** Vooruitblik: het stopprobleem is onmogelijk voor alle programma's. In de praktijk komen er ook problemen voor die te moeilijk zijn om gewoon uit te rekenen. Wat je daarmee doet, komt in G2.4 aan bod; ik beloof verder niets.

## Differentiatie havo/vwo

- **Havo:** de vraag stellen, het 3n+1-programma zien als voorbeeld van "niet te voorspellen", het bewijs volgen en invullen (opdracht 3) en de betekenis voor een bugzoeker (opdracht 4). De fijne kneepjes (waarom `dwars` het tegenovergestelde moet doen) zijn niet verplicht.
- **Vwo:** daarnaast opdracht 5: waarom `dwars` het tegenovergestelde moet doen (anders geen tegenspraak) en wat er met "weet ik niet" gebeurt, en mondeling de gedachte dat Turing zijn machine als tekst op een andere machine kon laten lezen (slide 9).
- **Sneller klaar (beide):** opdracht 6, Python: het aantal stappen van 3n+1 en een `stopt_misschien` met een tijdslimiet.
- **Meer steun nodig:** opdracht 2 eerst, en bij opdracht 3 de woordenlijst erbij; slide 12 zelf met de hand narekenen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Stopprobleem | stopprobleem | De vraag of een programma met een invoer ooit stopt | `stopt(dwars, dwars)` | Het aantal stappen van 3n+1 tellen |
| Onberekenbaar | onberekenbaar (op de slide ook "onmogelijk") | Er bestaat geen programma dat het voor alle invoer goed oplost | Het stopprobleem | De kortste route langs 40 steden |
| Eeuwig doorgaan | eeuwig doorgaan | Een programma dat nooit stopt, omdat er steeds een regel of stap is | `while True: pass` | Vastlopen (geen regel) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Onberekenbaar is hetzelfde als te traag | Antwoord B bij controle 4 | Op slide 14 het te-traag-voorbeeld en het stopprobleem naast elkaar zetten | Slide 14: bij te traag bestaat er wel een programma; bij onberekenbaar niet | Hypothese |
| "Het kan nu niet, later wel" | Antwoord A bij controle 4 | Op slide 6 zeggen dat het geen kwestie van wachten op een slimme programmeur is | Het bewijs sluit uit dat zo'n programma ooit bestaat | Hypothese |
| Als je lang genoeg wacht weet je het | Antwoord A of D bij controle 1 | Eerst laten voorspellen wat n = 27 kost (slide 4) | Slide 4: 27 kost 111 stappen; je weet nooit of de volgende stap de laatste is | Hypothese |
| Vastlopen en eeuwig doorgaan zijn hetzelfde | Antwoord C bij controle 2 of 3 | De ophaalvraag op slide 2 met het verschil afsluiten | Vastlopen is geen regel; eeuwig doorgaan is steeds een regel (ophaalvraag) | Hypothese |
| Het bewijs zegt dat je van geen enkel programma kunt zeggen of het stopt | Zegt "dan kan ik nooit iets weten" | Op slide 14 zeggen dat het om één programma voor alle programma's gaat | Slide 14 (bijschrift) en opdracht 2: voor veel kleine programma's kun je het wel | Hypothese |
| De fout zit in `dwars` | Zegt "dwars is een slecht programma" | Bij klik 7 van slide 12 zeggen dat de enige aanname is dat `stopt` bestaat | Dwars volgt direct uit `stopt`; de enige aanname was dat `stopt` bestaat | Hypothese |
| Het 3n+1-programma bewijst iets | Zegt "dus het stopprobleem is onoplosbaar omdat 3n+1 niet te voorspellen is" | Op slide 5 zeggen dat dit een open vraag is, geen bewijs | 3n+1 is de aanleiding, niet het bewijs; het bewijs is `dwars` | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- G2.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) en [antwoorden](antwoorden.md).
- Componenten in `components/` (`Hagelsteen.vue` dient doel 1, `Tegenspreker.vue` doel 2): `Hagelsteen.vue` (de getallenreeks van het 3n+1-programma per klik; slide 4 hangt alleen aan het kliknummer) en `Tegenspreker.vue` (het bewijs per klik; slide 12 hangt alleen aan het kliknummer). Vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Wisbordjes en stiften, briefjes voor het exit-ticket, papier om n = 6 uit te rekenen. Het papieren 3n+1 op slide 3 dient doel 1: de leerling voelt dat je niet van tevoren ziet of het stopt.

- Feiten: het stopprobleem en het bewijs komen van Alan Turing (1936, verschenen 1936 en 1937 in een artikel over berekenbare getallen). Het 3n+1-probleem heet ook het Collatz-vermoeden (1937). Het is niet bewezen of het programma voor elk startgetal stopt; computers hebben het voor een enorme hoeveelheid startgetallen gecontroleerd (ruim 10 tot de macht 20). Nakijken: jaartallen, de naam Collatz en de orde van grootte van de controle (bron: bijvoorbeeld het artikel van David Barina uit 2020 in The Journal of Supercomputing) zijn niet opnieuw geraadpleegd. De getallen 111 stappen en 9232 voor n = 27 en 118 stappen voor n = 97 zijn met Python nagerekend.
- Python: alle code in de les draait in Python 3.11 of nieuwer, het deck toont geen foutmeldingen.
