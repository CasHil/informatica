# Lesplan K3.1: De instructieset: wat een processor kan

| | |
| --- | --- |
| **Code** | K3.1 |
| **Domein** | K Computerarchitectuur (keuzethema), subdomein K3 Machinetaal |
| **Eindtermen** | K3 (een eenvoudig programma in machinetaal schrijven aan de hand van een instructieset) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | K2.4 Van optelsom tot rekeneenheid |
| **Volgende les** | K3.2 Programmeren in machinetaal |
| **Voorkennis** | de kleine machine uit E1.3 (accumulator A, teller, cellen, ophalen, decoderen, uitvoeren, LAAD, TEL, AFTREK, BEWAAR, SPRING, STOP; [lesplan](../../../E-architectuur/E1-decompositie/E1.3-ophalen-en-uitvoeren/lesplan.md)); `LAAD #w` en `TOON` uit E1.5 ([lesplan](../../../E-architectuur/E1-decompositie/E1.5-van-broncode-naar-machinecode/lesplan.md)); getallen met meer dan één cijfer lezen (C4.1) |

**Aanname over de buren.** K1 en K2 zijn door andere bouwers gemaakt; ik gebruik alleen hun titels. K2.4 (van optelsom tot rekeneenheid) is de plek waar een leerling zag dat een processor rekent met poorten; deze les begint bij wat de processor leest, niet bij hoe hij rekent. Ik neem aan dat K3.3 (alleen vwo) sprongen met voorwaarde en lussen behandelt; wat K3.3 precies introduceert, weet ik niet, dus ik beloof er niets over. K3.2 bouw ik zelf en ik geef die les twee dingen: het wisselraadsel van de slotslide en het gebruik van de instructiekaart van deze les. K4.1 bouw ik ook; vwo-opdracht 5 (een instructie MAAL erbij) wordt daar opgehaald.

**De oefenmachine.** E1.3 heeft de machine met zes opdrachten en twaalf cellen; E1.5 voegt `#` en `TOON` toe. Deze les gebruikt dezelfde machine, met twee verschillen die ik hardop zeg: de machine heeft **twintig cellen** (0 tot en met 19), en elke instructie is nu een **getal**: de opcode is het aantal honderdtallen, de operand de rest (celnummer of getal). Daarmee krijgt de zin uit E1.3 "opdrachten en getallen staan in hetzelfde geheugen" een echte betekenis. In deze les heet een opdracht van de processor een **instructie** en de lijst van alle instructies de **instructieset**. De machine is verzonnen; hij lijkt op het Little Man Computer-model uit het onderwijs, maar is niet hetzelfde.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een instructie van de oefenmachine met de instructiekaart **omzetten** van woorden naar een getal en van een getal naar woorden (toepassen). Je laat het zien door `TEL 14` en `LAAD #12` om te zetten naar 214 en 612, en 706 terug naar woorden;
2. een instructie die ontbreekt **bouwen** uit instructies die er wel zijn (toepassen). Je laat het zien door 5 × x te schrijven met `TEL`, want er is geen `MAAL`;
3. een programma dat alleen uit getallen bestaat **uitvoeren** (toepassen). Je laat het zien door per instructie op te schrijven wat A, de teller en het geheugen doen.

Waarom dit ertoe doet: elk programma, ook je Python-programma, wordt uiteindelijk zo'n rij getallen (E1.5). De instructieset is de grens van wat een processor kan; wie haar leest, ziet waarom elke soort processor zijn eigen machinetaal heeft en wat een programmeur zelf moet bouwen.

De doelen komen op slide 8, na de ontdekking: de leerlingen hebben dan zelf gevonden dat een instructie een getal is. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren en overzicht | 2, 3 | Ophaalvraag over TEL, wisbordjes, een mondelinge vraag over K2.4, daarna het overzicht van de unit | Schrijft een letter, steekt op, luistert |
| 0:03 | Ontdekken | 4, 5, 6, 7 | Laat het bekende programma zien, daarna alleen de getallen; bespreekt opdracht 1, onthult de woorden, geeft de naam | Opdracht 1 in tweetallen: wat betekent elk getal? Zegt in eigen woorden welk deel wat betekent |
| 0:11 | Leerdoelen | 8 | Benoemt de doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 + controle 1 | 9, 10 | Opcode en operand, wisbordvraag | Schrijft, steekt op |
| 0:15 | Uitleg stap 2 + controle 2 | 11, 12 | De hele instructiekaart, wisbordvraag | Schrijft, steekt op |
| 0:19 | Voordoen + controle 3 | 13, 14 | Voert een programma van getallen uit, denkt hardop | Voorspelt, rekent zelf een tweede programma |
| 0:26 | Uitleg stap 3 + controle 4 | 15, 16 | Wat niet op de kaart staat, bouw je: 3 × x | Voorspelt, wisbordvraag |
| 0:30 | Begeleide inoefening + controle 5 | 17 | Doet de eerste omzetting voor, laat de rest op het wisbordje doen | Zet om, toont |
| 0:34 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 13: hoogstens 7 minuten, met controle 3 erbij. De klas zegt vanaf klik 3 zelf de opcode en de operand.

De tijden tellen op tot 50 minuten: 3 + 8 + 1 + 3 + 4 + 7 + 4 + 4 + 11 + 5 = 50.

**Loopt de les uit:** laat de mondelinge vraag over K2.4 weg, laat opdracht 1d weg (wat is 605?) en kort de bespreking van slide 6 in tot één antwoord. Daarna wordt het zelfstandig werken korter: havo alleen opdracht 3, vwo opdracht 3 en 5; de rest is huiswerk. Controle 1 tot en met 5 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2 en 3, 3 minuten.** Eén ophaalvraag uit E1.3: A is 4 en cel 9 bevat 5, wat doet `TEL 9`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (A wordt 9).
- Wie B kiest, zet het antwoord in cel 9. Dat doet `BEWAAR`; `TEL` verandert alleen A.
- Wie C kiest, doet `LAAD 9`: A wordt de inhoud van cel 9 in plaats van A plus die inhoud.
- Wie D kiest, verwart `TEL` met `SPRING`.
- Bij minder dan 80% goed: één voorbeeld op het bord (A is 2, cel 6 bevat 3).
- Mondelinge ophaalvraag uit K2.4 (een eerdere unit): "Hoe trek je met een opteller toch af?" Je draait alle bits van het tweede getal om en zet de overdracht-in op 1. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie dit niet weet, kent de rekeneenheid nog niet goed; ik zeg het antwoord kort en ga door, want de rekeneenheid is vandaag niet het onderwerp.
- Brugzin: "Deze machine kan zes dingen. Vandaag vragen we: wat kan een processor eigenlijk, en hoe ziet hij zijn programma?"

**Slide 3, 30 seconden: het overzicht van de unit.** Voorstructurering voordat de ontdekking begint: wat K3 oplevert en hoe de lessen samenhangen. Vier punten, zonder woorden als opcode of instructieset. Ik zeg: "Vandaag zie je wat een processor leest. Daarna schrijf je er zelf programma's mee. Vwo gaat verder met herhalen. Aan het eind kun je een programma in machinetaal schrijven."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6, 7 | Een instructie is een getal (zelf ontdekt) | Nog geen namen opcode en operand |
| 1 | 9 | Een getal heeft twee delen: opcode (welke instructie) en operand (waarmee) | Hoe de chip het splitst |
| 2 | 11 | De instructiekaart: tien instructies met hun getal; het hekje maakt van de operand het getal zelf | Voorwaardelijke sprongen |
| 3 | 15 | Wat niet op de kaart staat, bouw je uit wat er wel op staat | Lussen en voorwaarden (een getal dat je pas tijdens het programma weet kun je nog niet gebruiken) |

**Verbinding:** op slide 6 komen de woorden van E1.3 onder dezelfde getallen te staan: twee weergaven van hetzelfde programma (woorden en getallen). Op slide 13 zeg ik dat het getal 609 hetzelfde is als `LAAD #9` uit E1.5.

**Ontdekken (slide 4 tot en met 7, 8 minuten).** Dit is de kern van de les. De leerlingen vinden zelf hoe een instructie als getal eruitziet.

1. Slide 4 (1 minuut). Het programma van het spel uit E1.3 (7 + 5 − 3, nu met `TOON`): "Zo schrijven wij het op." Ik zeg ook: "De machine heeft nu twintig cellen, 0 tot en met 19; vorige keer waren het er twaalf."
2. Slide 5 (6 minuten, werkblad opdracht 1). Dezelfde cellen, maar nu zoals de processor ze ziet: 108, 209, 310, 411, 911, 0. Ik zeg alleen: "Een geheugen kent geen woorden, alleen getallen." De leerlingen werken in tweetallen: zegt welk deel van een getal wat betekent (1a), zet `TEL 14` en `LAAD 5` om (1b), voert het programma 108, 209, 411, 0 uit (1c, antwoord 12 in cel 11), en gokt wat 605 zou kunnen zijn (1d, wie 1c al heeft). Ik zeg niets over opcode en operand. Vragen die helpen: "Wat hebben 108 en 209 gemeen?" "Wat is anders aan 310 en 411?" "Waarom is `STOP` gewoon 0?"
3. Slide 6 (2 minuten). Een leerling zegt welk deel van het getal wat betekent. Dan klik ik: de woorden komen onder de getallen. Wie 1c goed had, heeft zonder woorden een programma uitgevoerd.
4. Slide 7: "Een instructie is een getal." Nu krijgt het een naam: machinetaal. Een opdracht van de processor heet in het vak een **instructie**; de lijst van alle instructies heet de **instructieset**.

## Voordoen (hardop denken)

Ik loop de code regel voor regel na en noem de waarden hardop: opcode, operand, A en de teller. Haakt een leerling af (die kan de opcode niet noemen), dan ga ik terug naar de instructiekaart op slide 11 en doe die ene instructie nog eens op het bord.

**Slide 13, 7 minuten.** Het programma 609, 804, 701, 410, 910, 0 (dat is `x = 9 − 4 + 1`, met `TOON`). Eén klik per instructie. Bij elke klik zeg ik dezelfde drie vragen: "Wat is de opcode? Wat is de operand? Wat verandert er?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Het geheugen bevat 609, 804, 701, 410, 910 en 0. De teller staat op 0 en A is 0." |
| 1 | "Teller 0: daar staat 609. Opcode 6: `LAAD #`. Operand 9. A wordt 9. De teller wordt 1." |
| 2 | "Teller 1: 804. Opcode 8: `AFTREK #`. Operand 4. 9 min 4 is 5. A is 5." |
| 3 | "Teller 2: 701. Opcode 7: `TEL #`. Operand 1. A is 6." |
| 4 | "Teller 3: 410. Opcode 4: `BEWAAR`. Operand 10, dat is een cel. Alleen hier verandert het geheugen: cel 10 wordt 6." |
| 5 | "Teller 4: 910. Opcode 9: `TOON`. Cel 10 komt op het scherm: 6." |
| 6 | "Teller 5: 0. Dat is `STOP`. De machine houdt op." |

De klas let op wat er in A en in het geheugen verandert. Vanaf klik 3 laat ik de klas de opcode en de operand zelf zeggen. Ik benoem expliciet dat het getal 609 hetzelfde is als `LAAD #9`: dit is wat de processor echt leest.

**Slide 15, 4 minuten.** "Er is geen `MAAL`. Hoe maak je 3 × x?" Voor de eerste klik laat ik de klas voorspellen (twee leerlingen zeggen het hardop). De klas let op het aantal keer `TEL`; na de klikken verklaart een leerling waarom het er twee zijn en geen drie. Dan: laden, twee keer `TEL 10`, bewaren, tonen, stoppen. Hardop: "De kaart heeft geen vermenigvuldigen. Dan bouw ik het uit wat er wel is: een keer x laden en twee keer erbij tellen is drie keer x. Een programmeur doet dit steeds: de instructieset is klein, de rest bouw je zelf." Wat nog niet lukt (vermenigvuldigen met een getal dat je pas tijdens het programma weet) zeg ik wel, maar leg ik niet uit.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Wat is `TEL 14` als getal? | C (214) | 1 | Slide 9, klik 2: 209 en 214 naast elkaar |
| 2 | 12 | Wat betekent 706? | B (`TEL #6`) | 1 | 206 en 706 naast elkaar: wat wordt A? |
| 3 | 14 | Cel 0 tot 3: 608, 707, 411, 0. Wat staat in cel 11? | D (15) | 3 | Per instructie opcode, operand en verandering samen uitschrijven |
| 4 | 16 | 5 × x zonder `MAAL`: hoeveel keer `TEL`? | A (4) | 2 | 3 × x en 4 × x uitschrijven |
| 5 | 17 | Zet om op het wisbordje: `LAAD #12`, 905, `AFTREK 3`, 412 | 612, `TOON 5`, 303, `BEWAAR 12` | 1 | Nog twee omzettingen op het bord |

Wat de foute antwoorden betekenen:

- Moment 1, A (142): operand voor opcode. B (314): opcode van `AFTREK` gebruikt; de leerling kent de kaart nog niet. D (2014): een nul tussengevoegd; de leerling denkt dat de operand drie cijfers heeft.
- Moment 2, A (`TEL 6`): hekje vergeten; dat is 206. C (`LAAD #6`): de leerling haalt de opcodes 6 en 7 door elkaar. D (`TEL 706`): geen splitsing.
- Moment 3, A (8): de leerling stopt na de eerste instructie. B (7): de leerling neemt de laatste operand. C (11): de leerling neemt het celnummer van `BEWAAR 11` in plaats van de inhoud.
- Moment 4, B (5): `LAAD` zet x al in A, dus de eerste keer telt niet mee. C (3): de leerling trekt 2 af van 5 naar analogie met de vorige slide. D (6): de leerling telt `LAAD` en `BEWAAR` mee.
- Moment 5: 112 voor `LAAD #12` (hekje vergeten), 33 of 3 voor `AFTREK 3` (de operand heeft altijd twee cijfers: 303), `TOON 905` (geen splitsing).

**Begeleide inoefening (slide 17, 4 minuten), werkblad opdracht 2.** Ik doe a voor: "Hekje, dus opcode 6. Operand 12. Dat is 612." Wij doen b (905): de klas zegt opcode en operand. Jij doet c en d alleen op het wisbordje; daarna klik ik de antwoorden.

## Zelfstandig werken

**Slide 18, 11 minuten.** Alleen starten als controle 3, 4 en 5 goed gingen. Anders eerst opdracht 2e en 2f klassikaal en de tijd inkorten. Alles op papier; er is geen computer nodig.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: havo opdracht 2e, 2f, 3 en 4a; vwo opdracht 3, 4a en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Meer omzettingen (a tot en met f; a tot en met d zijn gedaan) | e en f | overslaan | 2 (havo) |
| 3 | vastzetting | Een programma van getallen uitvoeren, met de tabel | in de les | in de les | 5 havo, 3 vwo |
| 4a | synthese | 5 × x bouwen, in woorden en in getallen | in de les | in de les | 4 havo, 3 vwo |
| 4b | verdieping | 10 × x: hoeveel instructies? | huiswerk | huiswerk | 3 |
| 5 | verdieping | Een instructie `MAAL` erbij: wat verandert er? | extra | in de les | 5 |
| 6 | synthese | 10 × x met minder instructies (tussenresultaten bewaren) | extra | extra | 8 |

Havo: opdracht 2e en 2f (2 minuten), 3 (5) en 4a (4). Vwo: opdracht 3 (3), 4a (3) en 5 (5). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 3, 4 of 5 onder de balk zat, werkt de eerste minuten met mij aan de makkelijkste opdracht (2e) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Wat is je volgende stap?", bij 4a "Hoe controleer je dat?" (probeer het met x is 3).

**Huiswerk:** opdracht 4b voor beide routes (3 minuten), plus wat in de les niet af kwam: havo hoogstens 5 minuten, vwo hoogstens 5 minuten. Samen ongeveer 10 minuten. Opdracht 6 is vrijwillig (8 minuten, op papier).

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Zet om: `AFTREK #3` en 207. (doel 1; 803 en `TEL 7`)
2. Maak 4 × x zonder `MAAL`; x staat in cel 12, het antwoord komt in cel 13. (doel 2; `LAAD 12`, drie keer `TEL 12`, `BEWAAR 13`, `STOP`)
3. Cel 0 tot 3 bevat 609, 703, 410, 0. Wat staat er daarna in cel 10? (doel 3; 12)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: 12 … %, 9 of 3 … % (stopt na één instructie), 10 … % (neemt het celnummer), anders … %. Is minder dan 80% goed bij vraag 1 of 3, dan doe ik aan het begin van K3.2 bij de ophaalvraag (wat betekent 412?) de instructiekaart erbij en nog twee omzettingen op het bord.

Slide 20 is de vooruitblik: nu je de instructies kent, schrijf je er een programma mee. Het raadsel voor K3.2: twee getallen staan in twee cellen; hoe wissel je ze om?

## Differentiatie havo/vwo

- **Havo:** omzetten (opdracht 2), een programma van getallen uitvoeren (opdracht 3) en een eigen programma schrijven met alleen de kaart (opdracht 4a). Opdracht 5 is extra.
- **Vwo:** dezelfde kern, sneller, en in opdracht 5 nadenken over een instructie die er niet is: welk getal krijgt `MAAL`, hoeveel instructies bespaart het, en wat kost het de chip? Dat is het begin van de vraag waarom processors verschillen (K4.1).
- **Sneller klaar (beide):** opdracht 6, 10 × x met minder instructies.
- **Meer steun nodig:** de instructiekaart naast je laten liggen en bij opdracht 3 eerst alleen de woorden opschrijven, daarna A.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Instructie | instructie | Eén opdracht van de processor, in het geheugen een getal | `TEL 14`, in het geheugen 214 | Een heel programma |
| Opcode | opcode | Het eerste cijfer: welke instructie het is | De 2 in 209 | Het celnummer |
| Operand | operand | De laatste twee cijfers: een celnummer, of bij `#` het getal zelf | De 09 in 209 | De uitkomst van de instructie |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De processor leest woorden zoals `LAAD` | Leerling zegt "de processor snapt LAAD" | Eerst alleen de getallen laten zien (slide 5), de woorden komen pas op slide 6 | Slide 5: in het geheugen staan alleen getallen; de woorden zijn voor ons | Hypothese |
| Een getal in het geheugen is óf instructie óf gegeven | Leerling zoekt de instructies "ergens anders" | Bij het voordoen zeggen waar de teller wijst (slide 13) | Hetzelfde geheugen: de teller wijst waar instructies staan; 108 kan ook gewoon het getal 108 zijn | Hypothese |
| `LAAD 8` en `LAAD #8` zijn hetzelfde | Antwoord A bij controle 2 | Op slide 11, klik 2, 108 en 608 naast elkaar zetten | 108 en 608 naast elkaar: wat wordt A? | Hypothese |
| De operand schrijf je zoals je wilt (3 in plaats van 03) | 33 of 3 bij controle 5 | Op slide 9 staat de operand als 09 | De operand heeft altijd twee cijfers; 303 | Hypothese |
| Wat niet op de kaart staat, kan de machine niet | Leerling zegt "deze machine kan niet vermenigvuldigen" | Op slide 15 eerst laten voorspellen hoe je 3 × x maakt | Slide 15: met `TEL` bouw je 3 × x; alleen wat je echt niet kunt bouwen, kan niet | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- K3.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, met de instructiekaart op de achterkant, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (de controlemomenten), briefjes voor het exit-ticket.
- Componenten in `components/`: `Machine.vue` (de oefenmachine met 20 cellen, klikgestuurd; dient doel 3 en de ontdekking; `toon="code"` laat alleen getallen zien, `:onthul="1"` zet de woorden er bij een klik onder), `Kaart.vue` (de instructiekaart in drie klikken; dient doel 1) en `motor.ts` (de rekenregels). Dezelfde motor en dezelfde regels zitten in `machine.py` in K3.2, en de Vue-motor is er tegen uitgetest. Als een tweede les `Machine.vue` nodig heeft (K3.2 heeft een kopie), hoort hij in de gedeelde addon.
- De machine is verzonnen en geen bestaande processor. Echte instructiesets hebben veel meer instructies, andere codes en meestal bytes in plaats van decimale getallen. Er is hier niets nakijken.
- Slide 5 en 6 hangen aan het kliknummer; terugklikken en direct springen werken.
