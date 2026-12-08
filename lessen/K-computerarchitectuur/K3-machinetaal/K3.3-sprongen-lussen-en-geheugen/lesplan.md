# Lesplan K3.3: Sprongen, lussen en het geheugen in machinetaal

| | |
| --- | --- |
| **Code** | K3.3 |
| **Domein** | K Computerarchitectuur, subdomein K3 Machinetaal |
| **Eindtermen** | K3 (een eenvoudig programma in machinetaal schrijven aan de hand van een instructieset) |
| **Niveau** | alleen vwo (havo slaat deze les over) |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | K3.2 Programmeren in machinetaal (havo en vwo) |
| **Volgende les** | K4.3 Sneller dan één instructie tegelijk (vwo) |
| **Voorkennis** | de oefenmachine van K3.1 en K3.2: twintig cellen, elke instructie een getal (opcode en operand), de instructiekaart, een geheugenplan en een tijdelijke cel ([K3.1](../K3.1-de-instructieset/lesplan.md), [K3.2](../K3.2-programmeren-in-machinetaal/lesplan.md)); ophalen, decoderen, uitvoeren, A en de teller (E1.3, [lesplan](../../../E-architectuur/E1-decompositie/E1.3-ophalen-en-uitvoeren/lesplan.md)); `while` en een tellende lus (D1.7, [lesplan](../../../D-programmeren/D1-ontwikkelen/D1.7-while/lesplan.md)) |

**Aansluiting op de buren.** K3.1 levert de machine en de notatie: twintig cellen, elke instructie een getal (opcode keer honderd plus operand), opcodes 0 tot en met 9 (STOP, LAAD, TEL, AFTREK, BEWAAR, SPRING, LAAD #, TEL #, AFTREK #, TOON), een lege cel is 0 en dus STOP. K3.2 levert het geheugenplan, de tijdelijke cel en `machine.py` met het mechanisme `EXTRA` voor eigen instructies. Deze les gebruikt dezelfde machine, dezelfde notatie en dezelfde simulator, en voegt **één instructie** toe: `SPRING0 n` met opcode 10 (het getal van `SPRING0 8` is 1008). Dat is de enige nieuwe instructie; alle andere getallen zijn die van K3.1. K3.1 vermeldt dat een andere chip in vwo-opdracht 5 een `MAAL` met opcode 10 heeft: elke chip kiest zijn eigen getallen, dus dat botst niet, maar zeg het hardop (slide 7). Havo slaat deze les over. K4.3 gebruikt het lusprogramma van deze les (19 en 27 instructies).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **voorspellen** welke instructie de machine na `SPRING0` (getal 10nn) uitvoert, bij A gelijk aan nul en bij A ongelijk aan nul (toepassen). Je laat het zien door bij een gegeven cel en een gegeven A de volgende cel te noemen;
2. een lus in machinetaal **aanvullen**, met de vier delen test, aftellen, werk en terug (toepassen). Je laat het zien door de lege cellen van de somlus in te vullen, de lus uit te voeren en te zeggen welke instructie herhaalt en welke stopt;
3. **uitleggen** welke cellen een programma mag gebruiken voor gegevens, en wat er misgaat als `BEWAAR` een cel van het programma zelf overschrijft (begrijpen). Je laat het zien door een veilige cel te kiezen en de fout in twee zinnen uit te leggen.

Waarom dit ertoe doet: elke `while` en elke `for` uit Python bestaat in de processor niet. Daar is alleen een sprong die soms springt en soms niet (en dat zijn ook maar getallen). Wie dat snapt, ziet dat een lus geen magie is en dat een programma en zijn gegevens in hetzelfde geheugen wonen.

De doelen komen op slide 6, na de ontdekking: de leerlingen hebben dan zelf bedacht dat de machine een "soms springen" nodig heeft. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag: wat betekent 504, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken: de vraag | 3 | Vraagt hoe je 1000 keer optelt in 20 cellen | Denkt na, noemt "terugspringen" |
| 0:05 | Ontdekken: het programma met een gat | 4 | Legt uit wat cel 1 (700) is, laat de lus uitvoeren | Voert in tweetallen vier rondes uit (werkblad opdracht 1) |
| 0:09 | Ontdekken: het loopt door | 5 | Klikt ronde voor ronde, vraagt wat cel 1 moet doen | Zegt het in eigen woorden |
| 0:11 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 7 | Geeft SPRING0 zijn naam, regel en getal (1008) op de kaart | Leest mee |
| 0:14 | Controle 1 | 8 | Wisbordvraag: A is 0, cel bevat 1009 | Schrijft, steekt op |
| 0:15 | Voordoen | 9 | Voert het hele programma uit, zegt bij elke klik getal, opcode en operand | Voorspelt de teller bij elke sprong |
| 0:21 | Uitleg stap 2 | 10 | Laat de vier delen zien, naast Python | Zegt welke regel bij welk deel hoort |
| 0:23 | Controle 2 | 11 | Wisbordvraag rondes tellen (215) | Schrijft, steekt op |
| 0:24 | Uitleg stap 3 | 12, 13 | Geheugenindeling, dan de fout met BEWAAR 7 | Voorspelt wat er misgaat |
| 0:27 | Controle 3 | 14 | Wisbordvraag vrije cel | Schrijft, steekt op |
| 0:28 | Begeleide inoefening | 15, 16 | Ik doe, wij doen, jij doet: som van 3 + 2 + 1 | Vult instructies en getallen in (werkblad opdracht 2) |
| 0:34 | Controle 4 | 16 | Wisbordvraag uitkomst | Schrijft, steekt op |
| 0:35 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 18 | Exit-ticket | Vult briefje in |
| 0:49 | Vooruitblik | 19 | Eén vraag naar K4.3 | Luistert |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 6 minuten, waarin de klas bij elke sprong de teller voorspelt.

De tijden tellen op tot 50 minuten: 3 + 2 + 4 + 2 + 1 + 2 + 1 + 6 + 2 + 1 + 3 + 1 + 6 + 1 + 10 + 4 + 1 = 50.

**Loopt de les uit:** laat eerst het exacte uitvoeren van ronde 2 en 3 in het voordoen vallen (klik 9 tot en met 16 gaan snel, de klas voorspelt alleen de sprongen), en laat de bug-slide (13) over aan opdracht 4b. In de inoefening schrijft de klas dan alleen de woorden, niet de getallen. Daarna kort ik het zelfstandig werken in tot opdracht 3 of 5. Controle 2, controle 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit E1.3 en K3.1: in cel 2 staat 504, welke cel haalt de machine daarna op? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (cel 4). 504 is opcode 5 (`SPRING`) met operand 04.
- Wie A (cel 3) kiest, vergeet de sprong en loopt gewoon verder.
- Wie B (cel 2) kiest, denkt dat de machine op dezelfde plek blijft.
- Wie D (cel 5) leest de opcode 5 als celnummer: de leerling splitst het getal verkeerd (K3.1).
- Bij minder dan 80% goed: kaart erbij, de splitsing 5 | 04 op het bord, en teken de teller (2, daarna 4): `SPRING` overschrijft de teller gewoon.
- Mondelinge traceervraag uit D1.7 (een eerdere unit): "`n = 2`, dan `while n > 0:` met `n = n - 1` in de lus. Hoe vaak wordt `n = n - 1` uitgevoerd?" Twee keer. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 1 of 3 zegt, loopt een `while`-lus nog niet goed na (de laatste test telt dan mee of juist niet); ik loop het kort met het bord na.
- Mondeling, om naar de ontdekking te gaan: "In Python herhaal je iets met `while`. Welke instructie herhaalt iets in de machine?" Verwacht: "SPRING naar een eerdere cel". Die vraag haalt D1.7 op zonder dat ik het meetel als controle.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | De machine moet kunnen stoppen op grond van een getal (zelf ontdekt) | Nog geen naam, nog geen instructie |
| 1 | 7 | `SPRING0 n` (getal 10nn) springt alleen als A nul is en laat A met rust | Andere voorwaarden zoals "kleiner dan" (alleen opdracht 5d) |
| 2 | 10 | Een lus heeft vier delen: test, aftellen, werk en terug | Geneste lussen, `for` |
| 3 | 12, 13 | Programma en gegevens delen één geheugen (allemaal getallen): kies zelf de cellen | Registers, stapels, adresseren via een getal |

**Verbinding:** op slide 10 staat de lus in machinetaal naast de Python-regels van `while` (van weergave naar weergave). Ik koppel elk van de vier delen aan een regel uit D1.7.

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3 (2 minuten). "De machine heeft 20 cellen. Reken 4 keer 2 uit: LAAD en TEL, dat past. Nu 1000 keer 2. Hoe?" Een leerling noemt SPRING terug naar een eerdere cel. Dat is goed: ze kennen het uit E1.3 en van de kaart van K3.1. Ik vraag niet verder over stoppen, dat doet slide 4.
2. Slide 4 (4 minuten). Het programma staat in het geheugen, in woorden en als getal. Cel 1 bevat 700. Ik leg uit: "700 is `TEL #0`: A plus 0. Die instructie doet niets. Ik heb hem als plaatsvervanger gezet, de machine loopt gewoon door." (Een lege cel kan het niet zijn: die is 0 en dus `STOP`, zie K3.1.) Cel 12 is de uitkomst (begint op 0), cel 13 het aantal keer (2), cel 14 het getal 1, cel 15 het getal dat steeds erbij komt (4). Tweetallen voeren vier rondes uit op het werkblad (opdracht 1a) en schrijven na elke ronde op wat er in `aantal` en `uitkomst` staat. Ik zeg niets over wat in cel 1 moet.
3. Slide 5 (2 minuten, drie klikken zijn al genoeg). Ik klik ronde voor ronde. Klas ziet: uitkomst 4, 8, 12, 16 en aantal 1, 0, -1, -2. Ik vraag: "Na welke ronde had de machine moeten stoppen? Wat zag je op dat moment?" Verwacht: na ronde 2, `aantal` is 0. Dan: "Wat moet cel 1 doen?" Een leerling zegt: "kijken of het 0 is en dan naar STOP." Ik herhaal dat in een zin: "Cel 1 moet alleen springen als het getal nul is."

Vragen die helpen: "Wat doet de machine in cel 1?" "Wanneer wil je eruit?" "Waar kun je dat aan zien?"

## Voordoen (hardop denken)

Ik loop de code regel voor regel na en noem de waarden hardop: getal, opcode, operand, A en de teller. Haakt een leerling af (die weet niet meer waar de teller staat), dan ga ik terug naar de kaart op slide 7 en zet ik de teller op het bord bij de laatste sprong.

**Slide 9, 6 minuten.** Het volledige programma met cel 1 gevuld: 113, 1008, 314, 413, 112, 215, 412, 500, 0 (4 keer 2). Eén klik per instructie, 19 klikken. Bij elke klik zeg ik het getal, de opcode en de operand. Voor elke 500 en 1008 vraagt de klas eerst: "Waar staat de teller straks?" Ik denk de eerste ronde volledig hardop, ronde twee sneller en ronde drie (de uitgang) weer langzaam.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Cel 0: 113. Opcode 1, `LAAD`, operand 13. In cel 13 staat 2. A wordt 2. Dat is het aantal keer dat ik nog moet." |
| 2 | "Cel 1: 1008. Opcode 10, dat is `SPRING0`, operand 8. Is A nul? A is 2, nee. Dus de teller gaat gewoon naar cel 2. Dit is de test: kan ik eruit?" |
| 3 | "314: opcode 3, `AFTREK 14`. In cel 14 staat 1. 2 min 1 is 1. Een keer minder te gaan." |
| 4 | "413: `BEWAAR 13`. Ik zet die 1 terug in cel 13. Anders is het aftellen weg zodra A iets anders krijgt." |
| 5 | "112: `LAAD 12`, de uitkomst tot nu toe. Die is 0." |
| 6 | "215: `TEL 15`, plus 4. A is 4." |
| 7 | "412: `BEWAAR 12`, de nieuwe uitkomst terug in cel 12." |
| 8 | "500: `SPRING 0`, altijd springen. Teller wordt 0. Ronde één is klaar." |
| 9 tot 16 | "Zelfde cellen, nieuwe getallen. Waar springt 1008 deze keer heen? A is 1, niet nul, dus niet." (Ik laat de klas de teller voorspellen bij klik 10 en 16.) Aan het eind van ronde twee: aantal 0, uitkomst 8. |
| 17 | "113: `LAAD 13`. A is nu 0." |
| 18 | "1008: `SPRING0 8`. A is 0. Nu wel! De teller wordt 8." |
| 19 | "Cel 8: 0. Dat is `STOP`. Cel 12 bevat 8. 4 keer 2 klopt. Negentien instructies uitgevoerd, uit een programma van negen." |

De klas let op A en de teller; bij klik 18 verklaart een leerling waarom SPRING0 nu wel springt. Ik zeg twee keer expliciet: "SPRING0 kijkt alleen naar A. Het verandert A niet." Dat is nodig voor de som in de begeleide inoefening.

**Slide 10 (de vier delen, 2 minuten).** Per klik één deel. "Test: 113 en 1008. Is het klaar? Aftellen: 314 en 413. Werk: de eigenlijke som. Terug: 500." Daarna naar rechts: "De Python-regels. Welke regel is de test? Welke is het werk? En terug? Dat doet Python zelf, onzichtbaar, aan het eind van het blok van `while`."

**Slide 12 en 13 (geheugen, 3 minuten).** "Dit is hetzelfde geheugen, nu in drie kleuren. Cel 0 tot en met 8 is het programma, cel 12 tot en met 15 zijn de gegevens, de rest is vrij en bevat 0. Wie bepaalt dat? Ik. Voor de machine is het allemaal getallen." Dan slide 13: "Dit is hetzelfde programma, maar ik heb in cel 6 407 (`BEWAAR 7`) getypt in plaats van 412. Wat gebeurt er?" De klas voorspelt (hand omhoog: loopt door, stopt, vastloper) en let op cel 7 en op wat de machine daar ophaalt. Dan klikken: "407 schrijft de uitkomst in cel 7. Cel 7 was 500, `SPRING 0`. Nu staat daar het getal 4. De machine haalt 4 op als instructie en snapt er niets van: 4 is geen instructie."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | A is 0, in cel 3 staat 1009. Welke cel volgt? | D (cel 9) | 1 | Kaart: 1009 is opcode 10, operand 09. Slide 9 klik 2 en 18 naast elkaar laten zien; mondeling nog eens met A is 5 (cel 4) |
| 2 | 11 | `aantal` begint op 5. Hoe vaak wordt 215 uitgevoerd? | A (5) | 2 | Slide 9 opnieuw: bij `aantal` 2 twee keer, dus bij 5 vijf keer |
| 3 | 14 | Welke cel is veilig voor een nieuwe variabele? | C (cel 10) | 3 | Slide 12 terug: "wat staat er in cel 7, en wat in cel 10?" |
| 4 | 16 | Wat staat er na afloop in cel 12 (de som van 3 + 2 + 1)? | B (6) | 1 en 2 | Opdracht 2 samen nalopen, ronde voor ronde |

Wat de foute antwoorden betekenen:

- Moment 1, A (cel 4): de leerling leest 1009 als `LAAD 9` (opcode 1) of denkt dat de machine bij nul niet springt; vraag "en als A 5 was?". B (cel 3): de leerling denkt dat de machine stil blijft staan. C (cel 10): de leerling neemt de opcode als celnummer.
- Moment 2, B (6): de leerling telt de laatste test (waarbij A nul is) als werk mee. C (1): de leerling ziet maar één ronde. D (4): één ronde te weinig; de leerling denkt dat de lus bij `aantal` 1 al stopt.
- Moment 3, A (cel 13): in gebruik door `aantal`. B (cel 7): dat is een instructie (500), BEWAAR zou het programma kapotmaken. D (cel 15): bevat het getal 4, dat je nog nodig hebt.
- Moment 4, A (3): de leerling leest alleen de eerste ronde. C (9): de leerling kent de som van drie keer 3. D (0): beginwaarde van de som.

**Begeleide inoefening (slide 15 en 16, 6 minuten), werkblad opdracht 2.** Het programma telt n + (n-1) + ... + 1 op, hier met n = 3. Cel 12 is de som (0), cel 13 is n (3), cel 14 is een (1). Zes cellen zijn leeg (2 tot en met 7); STOP (0) staat in cel 8. De klas schrijft bij elke cel de instructie en het getal; de instructiekaart ligt erbij.

- Ik doe (2 minuten): cel 0 en 1. "Waar begint elke lus? Met de test. `LAAD 13` is 113, `SPRING0 8` is 1008. De test doet niets met A, dus A is nog steeds n."
- Wij doen (2 minuten): cel 2 en 3, het werk. "A is nog n. `TEL 12` is 212: de som erbij, A is n plus de som. `BEWAAR 12` is 412: terugzetten." Klas zegt de instructies voor.
- Jij doet (2 minuten): cel 4 tot en met 7, het aftellen en het terugspringen. Ze kennen die delen al van slide 10. Wie de getallen niet haalt, schrijft eerst de woorden. Na twee minuten: klik op slide 15 laat de goede cellen zien, daarna controle 4 (slide 16).

## Zelfstandig werken

**Slide 17, 10 minuten.** Alleen starten als controle 3 en 4 goed gingen. Anders eerst opdracht 2 klassikaal afmaken en het zelfstandig werken inkorten tot opdracht 3 en 4a. Op papier; geen computer in de les. De instructiekaart van K3.1 ligt op de achterkant van het werkblad.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: basis opdracht 3 en 4; verdieping opdracht 4 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat niet af is, is huiswerk.
- Klaar: opdracht 6a op papier.

| Opdracht | Soort | Inhoud | Basis (vwo) | Verdieping (vwo) | Minuten |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | Het productprogramma met 7 keer 3, per ronde opschrijven; tellen hoeveel instructies | in de les | overslaan | 5 |
| 4 | verdieping | Twee fouten opsporen (4a: het programma stopt nooit, 4b: het programma wordt overschreven) | in de les | in de les | 4 basis, 3 verdieping |
| 5 | verdieping | Delen door herhaald aftrekken (12 gedeeld door 4) en zeggen waarom 13 gedeeld door 4 faalt | huiswerk | in de les | 6 |
| 6 | synthese | Python-simulator `machine.py`: uitvoeren, aanpassen, `DEEL` maken | huiswerk | huiswerk | 15 |

Basis: opdracht 3 (5) en 4 (4), één minuut ruimte. Verdieping: opdracht 4 (3) en 5 (6), één minuut ruimte. Wat niet af is, is huiswerk.

**Huiswerk:** opdracht 6, ongeveer 15 minuten inclusief opstarten van de computer en Thonny, voor beide routes. Basis: daarnaast opdracht 5 (hoogstens 10 minuten, op papier). Verdieping: wat van opdracht 5 niet af is (hoogstens 5 minuten). Het bestand `machine.py` ligt in deze map; de docent deelt het uit via de leeromgeving. Leerlingen hoeven de code niet te lezen: ze roepen `draai(...)` aan, met een tekst van drie aanhalingstekens en een woordenboek zoals `{12: 0, 13: 2}` (D1), en passen de beginwaarden aan.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 3 met alleen de kolommen `aantal` en `uitkomst`, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Wat is je volgende stap?", bij 4 en 5 "Hoe controleer je dat?" (voer het met de hand uit en schrijf per ronde aantal en uitkomst op).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. A is 0 en in cel 4 staat 1009. Welke cel haalt de machine daarna op? (doel 1; cel 9. Bij A is 3: cel 5)
2. Een lus heeft een SPRING die terug springt en een SPRING0 die vooruit springt. Wat doet elk van de twee? (doel 2; terug herhaalt, SPRING0 stopt als A nul is)
3. In een programma dat cel 0 tot en met 8 vult staat BEWAAR 3. Wat kan er misgaan? (doel 3; cel 3 is een instructie, die wordt overschreven door een getal en het programma raakt kapot of doet iets anders)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed (cel 9) … %, cel 4 of cel 10 … %, anders … %. Vraag 2: goed … %, "SPRING0 herhaalt" … % (de leerling ziet de test als werk), anders … %. Vraag 3: goed … %, fout … %. Is minder dan 80% goed bij vraag 2, dan begin ik K4.3 met één minuut op slide 10 van deze les (de vier delen van de lus), voordat ik de ophaalvraag van K4.3 stel.

**Vooruitblik, slide 19, 1 minuut.** Een lus van negen instructies voerde 19 instructies uit. Elke instructie kost drie stappen (ophalen, decoderen, uitvoeren). Hoeveel stappen zijn dat? Dat is de eerste vraag in K4.3 (en het antwoord is 57).

## Differentiatie havo/vwo

- **Havo:** slaat deze les over. De eindterm K3 (een eenvoudig programma in machinetaal schrijven) wordt voor havo gedekt door K3.1 en K3.2 en de eindopdracht K4.2; deze les gaat een stap verder met sprongen en lussen.
- **Vwo, basis:** de lus uitvoeren en aanvullen (opdracht 2 en 3) en twee fouten opsporen (opdracht 4). Doel is dat elke leerling het lusprogramma met de hand kan volgen en de vier delen herkent.
- **Vwo, verdieping:** een nieuw lusprogramma maken door herhaald aftrekken (opdracht 5) en vaststellen dat SPRING0 alleen "gelijk aan nul" kan testen, en dat 13 gedeeld door 4 daarom nooit stopt. Daarmee is het de aanloop naar voorwaardelijke sprongen met meer voorwaarden (kleiner dan nul), die echte processors wel hebben; in 5d bedenken ze zelf zo'n instructie en geven ze hem een vrij opcode (11).
- **Sneller klaar (beide):** opdracht 6a op papier: wat voorspel je voor 6 keer 7 en hoeveel stappen duurt het? (42 in 51)
- **Meer steun nodig:** opdracht 2 nog eens met de eerste vier cellen al ingevuld; of opdracht 3 met alleen de kolommen `aantal` en `uitkomst`.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Voorwaardelijke sprong | `SPRING0` | De teller wordt n, maar alleen als A nul is | 1008 als A nul is | 500, dat altijd springt |
| Lus | lus | Een stuk programma dat zich herhaalt, met de delen test, aftellen, werk en terug | De somlus van slide 15 | Negen instructies die één keer lopen |
| Vrije cel | vrije cel | Een cel die niet bij het programma of de gegevens hoort en 0 bevat | Cel 10 | Cel 7 van het productprogramma |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| SPRING0 springt als A niet nul is (omgekeerd) | Antwoord A bij controle 1 | Bij slide 9 de klas bij elke sprong de teller laten voorspellen | Slide 9 klik 2 en 18: "nul betekent klaar, dus springen" | Hypothese |
| 1008 is `LAAD 8` (opcode 1 in plaats van 10) | Antwoord A bij controle 1; leerling schrijft 108 voor `SPRING0 8` | Slide 7 klik 2: zeggen dat opcode 10 is, niet 1 | Slide 7 klik 2: de opcode is alles voor de laatste twee cijfers; `LAAD 8` is 108 | Hypothese |
| SPRING0 verandert A | De leerling laadt A opnieuw in de som (opdracht 2) | Bij slide 9 twee keer zeggen dat SPRING0 alleen kijkt | Zeg: "SPRING0 kijkt alleen." Laat A voor en na zien | Hypothese |
| De lus stopt zelf | Leerling vergeet SPRING0 of de BEWAAR van het aantal | Slide 5 laat eerst zien dat het niet stopt | Opdracht 4a: het programma stopt nooit, zoals op slide 5 | Hypothese |
| Elk deel heeft eigen cellen | De leerling bewaart het aantal in een programmacel | Slide 12 toont programma en gegevens in één geheugen | Slide 12: de machine kent geen verschil, jij bepaalt het | Hypothese |
| BEWAAR schrijft naar het "geheugen" en dat is veilig | Antwoord B bij controle 3 | De klas voorspelt vóór slide 13 wat er misgaat | Slide 13: cel 7 was een instructie (500) | Hypothese |
| Een lus heeft altijd een teller | Leerling denkt dat `for` bestaat in de processor | Slide 10 zet de vier delen naast de Python-regels | Slide 10: Python zet dezelfde vier delen voor je neer | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- K3.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, met de instructiekaart van K3.1 op de achterkant, en de [antwoorden](antwoorden.md).
- `machine.py` in deze map: de machine van K3.2 met `SPRING0` (opcode 10) in `EXTRA`, plus het productprogramma `PRODUCT` en de beginwaarden `GEGEVENS`. `from machine import draai, PRODUCT`; `draai(PRODUCT, {12: 0, 13: 2, 14: 1, 15: 4}, spoor=True)` toont een spoortabel. Deel dit bestand uit voor opdracht 6 (dient doel 2). Python 3.11 of nieuwer (elke Python 3 werkt voor dit bestand). De machine meldt zijn eigen fouten, bijvoorbeeld `machine.MachineFout: na 2000 stappen nog niet gestopt: zit er een lus in?`; die tekst hangt niet af van de Python-versie, alleen de opmaak van de traceback erboven verschilt per versie.
- Componenten in `components/`: `motor.ts` (kopie van K3.1, met opcode 10 erbij) en `Machine.vue` (gebaseerd op K3.1; getallen met de woorden eronder): `programma="gat"` met `modus="ronde"` voor slide 5, `programma="product"` voor slide 9 (dient doel 1 en 2), `programma="product"` met `modus="kaal"` en `zones` voor slide 12, `programma="bug"` voor slide 13 (dient doel 3), `programma="som"` met `modus="kaal"`, `verberg` en `groepen` voor slide 15; `Kaart.vue` (de kaart van K3.1 met SPRING0 erbij) voor slide 7; `LusDelen.vue` voor slide 10 (dient doel 2). Alle toestanden hangen aan het kliknummer, dus terugklikken en direct springen werken. Dit is de derde kopie van `motor.ts` (K3.1, K3.2, K3.3): verhuis hem met `Machine.vue` naar `addon/components/`.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- De machine is verzonnen en volgt K3.1. `SPRING0` is een eigen instructie; echte processors hebben vergelijkbare voorwaardelijke sprongen (bijvoorbeeld "spring als het resultaat nul is"), maar ik noem geen merk of instructieset. Er is dus niets nakijken.
