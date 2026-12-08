# Lesplan G2.2: Een Turingmachine programmeren

| | |
| --- | --- |
| **Code** | G2.2 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G2 Berekenbaarheid |
| **Eindtermen** | G2 (berekeningen op verschillende abstractieniveaus karakteriseren; klassieke onberekenbare problemen herkennen: de tweede stap, zelf regels voor de Turingmachine ontwerpen en testen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G2.1 Wat is rekenen? De Turingmachine |
| **Volgende les** | G2.3 Het stopprobleem: wat geen computer kan |
| **Voorkennis** | de Turingmachine, de notatie `q0 1 1 → q0`, `_`, `stop`, stoppen en vastlopen, de spoortabel van een machine (G2.1); een binair getal omzetten naar decimaal en terug (C4.1); toestand en overgang van een automaat (B3.1 tot en met B3.4); gewoon geval en randgeval bij testen (D1.23, D2.3); een dictionary en `while` voor het huiswerk (D1.16, D1.7) |

**Aanname over de buren.** G2.1 heb ik gelezen: de machine, de vier onderdelen, de regelnotatie (`toestand leest schrijft richting nieuwe-toestand`, `→` en `←`, `_`, `stop`), stoppen en vastlopen, de spoortabel en het bestand `turing.py` bestaan daar. In G2.1 was de toestand alleen "een naam in de kop"; hier wordt hij "de fase waarin je zit". G2.3 (het stopprobleem) heb ik niet gelezen; ik laat de les eindigen met de vraag "kun je van tevoren zien of een machine stopt?" en geef opdracht 3c een machine die nooit stopt, zodat G2.3 daar mee kan beginnen. Ik beloof G2.3 verder niets. Van C4.1 neem ik aan dat de leerlingen 1011 als elf kunnen lezen en twaalf als 1100 kunnen schrijven; "plus één met overdracht" is daar niet geleerd. De ophaalvraag kan dus via decimaal; de overdracht ontdekken ze zelf in het spel en krijgt in het vervolg van de ophaalvraag een naam, met 199 + 1 als decimale vergelijking. Van D1.23 en D2.3 neem ik de woorden gewoon geval en randgeval.

**De machine in deze les.** Dezelfde simulator als in G2.1 (`Turingmachine.vue`, een kopie in `components/`), nu ook met een modus waarin de docent regels typt en de machine meteen laat draaien. Symbolen: `0`, `1`, `_` (leeg) en in de begeleide inoefening de letters `E` en `N`. De hoofdmachine is "plus één" op een binair getal: `1011` wordt `1100`. Elke invoer kost n + k + 2 stappen, met n het aantal cijfers en k het aantal enen aan het eind (vwo-opdracht 5).

**Nieuwe woorden in deze les.** **Fase** (een stuk van je plan, bijvoorbeeld "naar rechts lopen") en dat een fase in de machine een **toestand** wordt; **compleet** (een tabel met een regel voor elk symbool dat in elke toestand kan voorkomen); **gewoon geval** en **randgeval** zijn bekend (D2.3), hier toegepast op een machine. **Spoortabel** is bekend (G2.1).

Wat deze les niet doet: machines met meer dan één band, de vraag of een machine altijd stopt (G2.3), het tellen van stappen als groeifunctie (alleen vwo-opdracht 5 raakt eraan) en een bewijs dat elk programma als Turingmachine kan.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een plan in fasen **omzetten** in een regeltabel (toepassen): per fase een toestand en per symbool dat daar kan voorkomen een regel. Je laat het zien door de regeltabel van de even-oneven-machine aan te vullen en in het exit-ticket de fasen en regels van een nieuwe machine te schrijven;
2. een gegeven machine **uitvoeren** met een spoortabel (toepassen): de regel opzoeken bij een toestand en een symbool. Je laat het zien door de spoortabel van 1101 in te vullen en de controlevragen goed te beantwoorden;
3. een machine **testen** (analyseren) met een gewoon geval en een randgeval, en een ontbrekende regel herkennen. Je laat het zien door een gewoon geval en een randgeval te kiezen en te zeggen welke invoer een ontbrekende regel vindt.

Waarom dit ertoe doet: elk programma, in elke taal, komt uiteindelijk neer op lezen, schrijven en stappen met een korte lijst regels. Wie een Turingmachine programmeert, ziet dat naakt. En het testen komt in G2.3 en G2.4 terug.

De doelen komen op slide 6, na het spel: de leerlingen hebben het idee van de fasen dan zelf al gevonden. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag: 1011 plus 1 in binair, wisbordjes | Rekent, schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3 | Geeft de bandstrook (opdracht 0), legt de spelregels uit | Is kop of band: maakt van 1011 het getal 1100, wisselt, doet 111 |
| 0:09 | Ontdekken | 4 | Vraagt wat de kop moest onthouden | Schrijft één zin op het wisbordje |
| 0:11 | Ontdekken | 5 | Geeft de naam: toestand | Luistert |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg, stap 1 | 7 | Bouwt de tabel regel voor regel op | Zegt per klik welke fase en welk symbool |
| 0:15 | Controle 1 | 8 | Wisbordvraag: een regel opzoeken | Schrijft een letter, steekt op |
| 0:16 | Voordoen | 9 | Voert 1011 uit, laat de klas de regel aanwijzen | Wijst de regel aan |
| 0:19 | Controle 2 | 10 | Wisbordvraag: 111 plus 1 | Schrijft een letter, steekt op |
| 0:20 | Voordoen | 11 | Voert 111 uit: de kop loopt voorbij het getal | Wijst de regel aan |
| 0:22 | Controle 3 | 12 | Wisbordvraag: welke invoer vindt de ontbrekende regel | Schrijft een letter, steekt op |
| 0:24 | Begeleide inoefening | 13 | Typt regels in de simulator: even of oneven aantal enen | Dicteert regels, voorspelt |
| 0:30 | Controle 4 | 14 | Wisbordvraag: band 1001 | Schrijft op wat de machine schrijft, steekt op |
| 0:31 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:44 | Afsluiting | 16 | Exit-ticket | Vult briefje in |
| 0:49 | Vooruitblik | 17 | Stelt de vraag voor G2.3 | Luistert |

Het langste stuk uitleg achter elkaar is de tabel opbouwen op slide 7: 3 minuten, waarin de klas per klik zegt welke fase en welk symbool.

Tijdsom: voorkennis 3 + spel 6 + onthouden 2 + naam en doelen 1 + uitleg 3 + controle 1 1 + voordoen 3 + controle 2 1 + voordoen 2 + controle 3 2 + begeleide inoefening 6 + controle 4 1 + zelfstandig 13 + exit-ticket 5 + vooruitblik 1 = 50 minuten.

Loopt de les uit: slide 11 (het tweede voordoen, 111) wordt een voorspelling zonder uitvoeren: ik klik alleen naar stap 8 en zeg de randvraag, dat scheelt één minuut. Het zelfstandig werken kort ik in tot 10 minuten (havo opdracht 2 en 3a tot en met 3b, vwo opdracht 3a tot en met 3b en 5a). Controle 1, 2, 3 en 4 en het exit-ticket sla ik nooit over: daar zitten de drie doelen in.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit C4.1: wat is 1011 plus 1 in binair? Wie het niet direct ziet, zet 1011 om naar elf. Iedereen rekent en schrijft een letter, op mijn teken tegelijk omhoog.

- Goed: C (1100). 1011 is elf, plus één is twaalf.
- Wie B (1111) kiest, zet er "een 1 bij" als tekst. Wie A (1010) kiest, trekt af. Wie D (10110) voegt een 0 toe: dat is keer twee.
- Vervolgvraag, mondeling: "Welke cijfers veranderden en waarom?" Het rechtse cijfer 1 werd 0 en gaf een 1 door naar links: de overdracht, net als 199 + 1 in decimaal. Die komt zo terug in het spel en in de regels.
- Tweede vraag, mondeling, uit B3 (een eerdere unit): "Wat onthoudt een eindige automaat tussen twee symbolen?" Goed: alleen zijn toestand. Dat heb ik straks nodig bij de naam toestand op slide 5. Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een plan voor de machine bestaat uit fasen; de machine onthoudt alleen in welke fase hij zit (zelf ontdekt, daarna de naam toestand) | Nog geen regels |
| 1 | 7 | Elke fase wordt een toestand; per toestand en per symbool dat daar kan voorkomen één regel; "compleet" | Meer dan twee toestanden, symbolen buiten 0, 1 en leeg |
| 2 | 9 en 11 | Een machine uitvoeren: de regel opzoeken, ook als de kop de rand van het getal passeert | Het bewijs dat de machine altijd klopt |
| 3 | 12 | Een ontbrekende regel vinden met een randgeval | Machines die niet stoppen (alleen opdracht 3c, G2.3 volgt) |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3, 6 minuten, tweetallen. De ene leerling is de band (de bandstrook uit opdracht 0 op het werkblad), de andere is de kop en kijkt niet naar de strook (hij draait zich om of zit achter een boek). De kop zegt "lees". De band wijst het vakje aan en zegt alleen wat erin staat: `1`, `0` of `leeg`. De kop zegt "schrijf ... en ga naar links/rechts" of "stop". Opdracht: maak van 1011 het getal 1100 (4 minuten); wissel; maak van 111 het getal 1000 (2 minuten). De kop mag niet vragen "wat staat er rechts?". Ik schrijf de uitleg niet voor.
2. Slide 4, 2 minuten. "Wat moest jij als kop onthouden?" Eén zin op het wisbordje. Verwacht: "dat ik eerst naar rechts moest", "dat ik iets doorgaf". Ik lees er drie voor. "Waar ik was" is een plek en dat weet de band al.
3. Slide 5, de naam. "Een fase heet een toestand." Verbind met G2.1: daar was het een naam in de kop; nu weten jullie waarvoor.

**Verbinding:** op slide 7 zet ik elke fase uit het plan om in een toestand met regels (van plan naar tabel, van woorden naar notatie), en op slide 5 verbind ik de toestand met G2.1 en met de eindige automaat uit B3.

Bij de demo op slide 11 (111 uitvoeren, na de voorspelling van controle 2) let de klas op welke regel nu voor het eerst wordt gebruikt en waar de 1 komt. Een leerling verklaart waarom het getal langer wordt.

Vragen die helpen: "Wat deed je als de band 'leeg' zei?", "Wat onthield je terwijl je terugliep?", "Hoeveel dingen moest je onthouden?" (één: de fase).

## Voordoen (hardop denken)

**Slide 7, 3 minuten (de tabel opbouwen).** Per klik komt één regel bij. Ik vraag eerst: "Welke fase is dit? Welk symbool kan hier staan?" en klik dan.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Fase 1: naar rechts lopen. Ik ben in q0. Als de kop een 0 ziet, laat ik hem staan en loop door. Regel: q0 0 0 → q0." |
| 2 | "Een 1 laat ik ook staan. Ik blijf in q0, want ik loop nog." |
| 3 | "Een leeg vakje: het getal is op. Nu draai ik om en begin met optellen. Ik ga één vakje naar links en wissel naar q1." |
| 4 | "Fase 2: optellen. Een 1 plus 1 is 0, met één over voor de volgende. Ik schrijf 0, ga naar links en blijf in q1: dat blijven is het onthouden van die ene." |
| 5 | "Een 0 plus de overdracht is 1. Er is niets meer door te geven. Ik schrijf 1 en stop." |
| 6 | "Alles was 1, dus de overdracht loopt het getal uit en leest een leeg vakje. Er komt een cijfer bij: ik schrijf 1 in het lege vakje en stop. Nu heeft elke toestand een regel voor 0, 1 en leeg: de tabel is compleet." |

**Slide 9, 3 minuten (1011 uitvoeren).** Ik loop de machine stap voor stap na en noem bij elke stap de toestand en het symbool hardop. Haakt een leerling af, dan ga ik terug naar de vorige stap en laat ik de rij aanwijzen. Voor elke klik zeg ik: "Toestand ..., de kop leest ..., welke regel?" en een leerling wijst de rij aan. Dan klik ik.

| Klik | Wat ik zeg |
| --- | --- |
| 1 tot 4 | "q0 leest 1, dan 0, dan 1, dan weer 1: de cijfers van links naar rechts. Ik laat alles staan en loop door." |
| 5 | "Leeg vakje. Het getal is op. Ik draai om en ga naar q1." |
| 6 | "q1 leest een 1: schrijf 0, ga naar links. Ik blijf in q1: de overdracht." |
| 7 | "Weer een 1: weer 0, weer links." |
| 8 | "Nu leest q1 een 0. Schrijf 1, stop. Op de band staat 1100, acht stappen. Zet dat getal op het bord." |

**Slide 11, 2 minuten (111 uitvoeren, de rand).** Zelfde machine, andere invoer; de klas wijst de regel aan.

| Klik | Wat ik zeg |
| --- | --- |
| 1 tot 3 | "Drie keer q0 en een 1: doorlopen." |
| 4 | "Leeg vakje rechts: ik draai om." |
| 5 tot 7 | "Elke 1 wordt 0 en de overdracht blijft staan." |
| 8 | "Nu leest q1 een leeg vakje links van het getal. Regel zes: schrijf 1. Het getal is langer geworden: 1000. Dit was de rand. 1011 gebruikte regel zes nooit. Daarom test je ook de rand." |

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort; pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | q1, de kop leest een 0: wat gebeurt er? | B (schrijf 1, ga links, stop) | 2 | Zelfde vraag voor "q0 leest 1"; een leerling wijst de rij aan |
| 2 | 10 | 111 plus 1: wat staat er na afloop? | A (1000) | 2 | Slide 9 en 11 terug; het getal op het bord met de spoortabel |
| 3 | 12 | Welke invoer vindt de ontbrekende regel? | D (111) | 3 | Deze tabel met de hand uitvoeren op 111 tot hij vastloopt |
| 4 | 14 | Band 1001 in de even-oneven-machine: wat schrijft hij? | A (E) | 1 en 2 | Nog een keer met 111 (drie enen: N) |

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling leest de rij van q1 met een 1. C: haalt q1 en q0 door elkaar. D: ziet de rij niet; laat hem de rij aanwijzen.
- Moment 2, B: de leerling vergeet regel zes (q1 leest een leeg vakje). C: denkt dat er geen regel is; de zesde regel is er juist voor dit geval. D: rekent 7 plus 1 niet uit.
- Moment 3, A, B of C: de leerling test een gewoon geval. Drie goede tests zeggen niets over de rand. Eén test op de rand wel.
- Moment 4, B: telt het laatste symbool mee in plaats van het aantal enen. C of D: ziet de regel voor het lege vakje niet.

**Begeleide inoefening (slide 13, 6 minuten), werkblad opdracht 1.** Taak: de machine telt de enen op de band en schrijft E (even aantal) of N (oneven aantal, N van "niet even") achter de rij. Begin in toestand `even`.

- Ik doe (2 minuten): ik typ de eerste twee regels in de simulator (`even 0 0 → even`, `even 1 1 → oneven`) en zeg hardop: "Net als bij een automaat in B3: de toestand onthoudt het enige wat nodig is, even of oneven. Een 0 verandert niets, een 1 wisselt." Ik druk op Stap op 1101: na één stap loopt de machine vast. "Welke regel mist?"
- Wij doen (2 minuten): de klas dicteert de rest, ik typ: `oneven 0 0 → oneven`, `oneven 1 1 → even`, `even _ E ← stop`, `oneven _ N ← stop`. Ik laat Speel af alleen op 1101 draaien (drie enen: N). 1001 laat ik hier niet draaien: dat is de vraag van controle 4.
- Jij doet (2 minuten): iedereen vult regels in op het werkblad (opdracht 1b) en schrijft voor 1001 op het wisbordje wat de machine schrijft: dat is controle 4.

## Zelfstandig werken

**Slide 15, 13 minuten.** Alleen starten als controle 4 goed ging. Gingen controle 3 en 4 slecht, dan doe ik opdracht 2 nog een keer klassikaal en de leerlingen doen alleen opdracht 3a en 3b.

De instructie telt mee in de dertien minuten en staat ook op de slide (vier punten):

- Wat: havo opdracht 2, 3 en 4; vwo opdracht 3, 5 en 6.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: dertien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee en geef opmerkingen, geen cijfer. Wat niet af is, is huiswerk.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Spoortabel plus één op 1101 (7 stappen) | in de les | huiswerk | 5 |
| 3 | verdieping | Testen: gewoon geval en randgeval; 3c een machine die nooit stopt | 3a tot en met 3c in de les, 3d huiswerk | 3a tot en met 3c in de les, 3d huiswerk | 5 |
| 4 | synthese | Machine ontwerpen: keer twee (nul achter een getal), omkeren | 4a plan in de les, tabel van 4a, 4b en 4c huiswerk | niet (vwo doet 5 en 6) | 2 (plan van 4a) |
| 5 | verdieping | Hoeveel stappen: n + k + 2 | niet | 5a en 5b in de les, 5c huiswerk | 4 |
| 6 | synthese | Min één ontwerpen | niet | 6a in de les, 6b en 6c huiswerk | 3 (6a) |
| 7 | synthese | Eigen machine verzinnen | extra | extra | 10 |
| 8 | vastzetting | Python: plus één in `turing.py` (8c: verdieping) | huiswerk | huiswerk | 15 |

Wat in dertien minuten past, opstarten meegeteld (werkblad pakken en de regeltabel erbij: 1 minuut): havo opdracht 2 (5 minuten), opdracht 3a tot en met 3c (5 minuten) en het plan van opdracht 4a (2 minuten) is 12 minuten plus 1 minuut opstarten. Vwo: opdracht 3a tot en met 3c (5 minuten), opdracht 5a en 5b (4 minuten), opdracht 6a (3 minuten) is 12 minuten plus 1 minuut opstarten. Alles op papier.

Huiswerk havo: opdracht 3d (2 minuten), de tabel van 4a (3 minuten), 4b en 4c (5 minuten) en opdracht 8a tot en met 8c (12 minuten, computer opstarten meegeteld): ongeveer 22 minuten; 7 en 8d zijn extra. Huiswerk vwo: opdracht 2 (5 minuten), 3d (2 minuten), 5c (3 minuten), 6b en 6c (6 minuten), opdracht 8a tot en met 8c (12 minuten): ongeveer 28 minuten; wie tijd tekort komt, laat 6c en 8c vallen (ongeveer 20 minuten). Het bestand `turing.py` uit G2.1 staat in de map van G2.1; het draait in elke Python 3-omgeving, bijvoorbeeld Thonny.

Wie bij controle 3 of 4 fout had, werkt de eerste minuten met mij aan opdracht 2 (de makkelijkste) en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die bij controle 3 en 4 twijfelden. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Hoe controleer je dat?", bij 4 en 6 "In welke fase zit je nu?".

## Afsluiting (exit-ticket)

**Slide 16, 5 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Een machine moet de laatste 1 weghalen van een rij enen (1111 wordt 111). Noem twee fasen en schrijf de regels van de eerste fase op. (doel 1: naar rechts lopen tot het lege vakje, dan een stap terug en de laatste 1 wissen; regels `q0 1 1 → q0` en `q0 _ _ ← q1`)
2. Een tabel heeft alleen regels voor 1 en voor leeg. Welke invoer laat hem vastlopen, en wat is er mis met de tabel? (doel 3: een invoer met een 0, bijvoorbeeld 101; er is geen regel voor het symbool 0: de tabel is niet compleet)
3. Wat snap je nog niet helemaal? Mag leeg.

(Doel 2 is gecontroleerd bij controle 1, 2 en 4.) Na de les noteer ik per antwoord het percentage. Vraag 1: goed (fasen en regels) … %, fout (geen fasen, of regels zonder toestand) … %. Vraag 2: goed (een invoer met een 0, tabel niet compleet) … %, fout (een invoer zonder 0, zoals 111) … %. Is minder dan 80% goed bij vraag 1, dan begin ik de volgende les met de fasen van de plus-één-machine, die de klas benoemt. Na de les sorteer ik op vraag 1: wie geen fasen noemt, praat ik de volgende les even bij en laat ik hem de fasen van de plus-één-machine benoemen.

**Slide 17, 1 minuut.** Vooruitblik: opdracht 3c liet een machine zien die nooit stopt. "Kun je altijd van tevoren zien of een machine stopt?" Dat is de vraag van G2.3.

## Differentiatie havo/vwo

- **Havo:** een gegeven machine uitvoeren (opdracht 2), testen (opdracht 3) en één kleine machine zelf ontwerpen met een plan in fasen (opdracht 4). De stapformule is niet verplicht.
- **Vwo:** daarnaast het aantal stappen als formule n + k + 2 (opdracht 5, verband met lineaire groei uit G1.1 en B1.7) en een machine ontwerpen waar een overdracht de andere kant op loopt (opdracht 6, min één, met een randgeval waarin hij vastloopt).
- **Sneller klaar (beide):** opdracht 7, een eigen machine verzinnen en door je buur laten testen.
- **Meer steun nodig:** opdracht 2 eerst, met een vinger op de band en de toestand in een hokje ernaast; bij opdracht 4 eerst de fasen in woorden opschrijven.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Fase | fase | Een stuk van je plan, zoals naar rechts lopen | Fase 1: naar rechts lopen tot het lege vakje | De plek van de kop |
| Toestand | toestand | De fase waarin de machine zit, als naam | q1: optellen met overdracht | Een vakje op de band |
| Compleet | compleet | Een tabel met een regel voor elk symbool dat in elke toestand kan voorkomen | De zes regels van plus één | Een tabel zonder regel voor het lege vakje |
| Randgeval | randgeval | Een invoer bij een rand, zoals alles enen of een lege band | 111 | 1011 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De toestand is de plek van de kop | Zegt "q1 is vakje 3" | Op slide 4 vragen wat de kop moest onthouden: een fase, geen plek | De kop heeft een plek, de machine een toestand (de fase); de band weet waar je was | Hypothese |
| De machine "weet" wat hij optelt | Zegt "hij telt eerst en rekent dan" | Bij het voordoen elke stap als regel noemen, nooit als "optellen" | In de regels staat geen getal, alleen lezen, schrijven, stap en toestand | Hypothese |
| Eén regel per toestand is genoeg | Tabel met alleen `q0 1 1 → q0` (opdracht 1a) | Op slide 7 per klik vragen welk symbool hier kan staan | Slide 7: per toestand een regel voor elk symbool dat kan voorkomen; vraag "wat als er een 0 staat?" | Hypothese |
| De rand is net zo als de rest | Test alleen 1011 (controle 3) | Op slide 11 de rand uitvoeren en benoemen | Slide 11: 111 gebruikt een regel die 1011 nooit gebruikt | Hypothese |
| Vastlopen en stoppen zijn hetzelfde | Zegt "hij is klaar" bij een ontbrekende regel (controle 3) | Bij elke uitvoering zeggen: "stop is een regel, vast is geen regel" | G2.1: stop is een regel die zegt dat je klaar bent; vast is geen regel | Hypothese |
| Een machine die nooit stopt heeft een foute tabel op papier | Ziet de fout niet bij 3c | Opdracht 3c laten voorspellen vóór het uitvoeren | Laat opdracht 3c uitvoeren: de kop loopt eeuwig naar rechts, de band blijft leeg | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- G2.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) (met de bandstrook van opdracht 0, print het blad), [antwoorden](antwoorden.md). Voor opdracht 8: `turing.py` uit [G2.1](../G2.1-wat-is-rekenen-turingmachine/turing.py).
- Het spel op slide 3 (opdracht 0) dient doel 1: de leerling ontdekt de fasen van een plan. De simulator `Turingmachine.vue` dient doel 2 en 3.
- Component `Turingmachine.vue` in `components/`: de simulator met een stap per klik, een regelopbouw, een alleen-tabel-weergave en een zelf bedienbare modus met typbare regels. Slide 7, 9, 11 hangen alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. Slide 13 is de zelf bedienbare modus (de docent bedient hem; dit beeld hangt niet aan het kliknummer).
- Wisbordjes en stiften, bandstroken (het werkblad) of papier met vakjes, briefjes voor het exit-ticket.
- Feiten: dit is geen veranderend feit; de Turingmachine komt uit het artikel van Alan Turing (1936, in 1937 verbeterd). Nakijken: jaartal en bronvermelding zijn niet opnieuw geraadpleegd.
