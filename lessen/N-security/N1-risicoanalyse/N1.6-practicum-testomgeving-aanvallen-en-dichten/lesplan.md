# Lesplan N1.6: Practicum: een testomgeving aanvallen en dichten

| | |
| --- | --- |
| **Code** | N1.6 |
| **Domein** | N Security (keuzethema), subdomein N1 Risicoanalyse |
| **Eindtermen** | N1 (risico's, bedreigingen en kwetsbaarheden analyseren, technisch en menselijk: hier technisch, in een eigen testomgeving) en N2 (keuzes voor technische maatregelen verantwoorden: hier een maatregel bouwen, opnieuw testen en het nadeel ervan noemen) |
| **Niveau** | alleen vwo; havo slaat deze les over. In het practicum is er een basisroute en een verdiepingsroute |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N1.5 Een risicoanalyse maken (de laatste hv-les van N1); N2.6 Zo werkt RSA is de andere vwo-les van het thema en staat los van deze |
| **Volgende les** | geen in het thema (dit is de laatste les) |
| **Voorkennis** | de woorden activum, aanvaller, kwetsbaarheid en bedreiging (N1.1); de eigenschappen vertrouwelijkheid, integriteit en beschikbaarheid (E2.1) en dat een maatregel een andere eigenschap kan schaden (N1.2); de spelregels, ongeldige testgevallen en `assert` (N1.3, D2.3); kans, gevolg en de vier keuzes bij een risico (N1.5, alleen opdracht 7); een dictionary: opzoeken, `in` en een waarde veranderen (D1.16); een functie met `return` (D1.10, D1.11); `if` (D1.5); `for` met `range` (D1.8); `assert` als test en de soorten testgevallen (D2.3); een dictionary verander je op zijn plaats, zonder `global` (D1.12); alleen verdieping: een hash met zout en `import hashlib` (E2.3, D1.21) |

**Aansluiting op N1.1 tot en met N1.5.** Dit is een vwo-practicum dat los staat van de volgorde in het thema, maar leunt op de hele lijn N1. N1.1 gaf de woorden activum, aanvaller, kwetsbaarheid en bedreiging. N1.2 gaf de afweging: een maatregel verhoogt de ene eigenschap en kan een andere verlagen (geheim, kloppend, bereikbaar; hier vertrouwelijkheid, integriteit, beschikbaarheid): dat is doel 3 en controle 4, het nadeel van blokkeren. N1.3 gaf het idee dat een kwetsbaarheid vaak een plek is waar een programma iets van buiten vertrouwt, de testgevallen (ook ongeldige) en `assert`, en dezelfde spelregels (alleen eigen code, zwakke plek melden, computervredebreuk, NCSC): vandaag zijn ze strenger en uitgeschreven. Het woord "gat" in de slides is hier een alledaagse naam voor een kwetsbaarheid in je eigen programma (N1.3: zwakke plek); ik zeg dat bij slide 7. Gat 2 (onbeperkt pogingen) is de invoer-gedachte van N1.3 in een nieuwe vorm: het programma vertrouwt dat niemand vaak probeert. N1.4 liet zien dat ook mensen een zwakke plek zijn; een pin van vier cijfers is zo'n menselijke grens, en Sam kan zichzelf buitensluiten. N1.5 gaf kans en gevolg met een schaal van 1 tot 3 en de vier keuzes bij een risico (verkleinen, vermijden, overdragen, accepteren); opdracht 7 gebruikt die woorden voor de risico's die na het dichten overblijven. De metingen van vandaag zijn geen kans of gevolg: ze meten het aantal pogingen.

**Veilig en afgebakend.** De hele les speelt zich af in één Python-bestand dat de leerlingen zelf schrijven en alleen op hun eigen computer draaien:

- De testomgeving is een kluis: één dictionary met drie verzonnen namen en pins, en één functie `inloggen(naam, pin)`. Geen netwerk, geen webserver, geen poorten, geen bestanden.
- De "aanval" is een probe: een lus die alleen die eigen functie aanroept en telt. Dat is meten, geen hacken. Ik geef geen gereedschap, geen lijst met gangbare wachtwoorden en geen techniek die op een ander systeem werkt. Een echte site heeft netwerk, vertraging en eigen bescherming; de probe werkt daar niet.
- Ik koos bewust geen webformulier op localhost: dat voegt een server en een poort toe en geeft geen extra leerwinst voor het doel van deze les.
- De spelregels staan op slide 3 en worden gecontroleerd bij controle 2. De les begint met de regels, vóór de leerlingen iets bouwen.
- De spelregels zijn zes: (1) alleen je eigen programma op je eigen computer; (2) een probe roept alleen jouw eigen `inloggen` aan in jouw eigen bestand, niet het programma van je buur; (3) geen netwerk: geen `import` van `requests`, `socket`, `urllib` of iets dergelijks (de les heeft ze niet nodig); (4) alleen verzonnen namen en pins, nooit een pin of wachtwoord dat je echt gebruikt; (5) een zwakke plek elders melden en niet proberen; (6) twijfel je, dan stop je en vraag je het. Ze staan op het werkblad, op de slide (in het kort) en in het aftekenen: bij M1 en M2 kijk ik of er alleen `inloggen` uit het eigen bestand wordt aangeroepen en of er geen netwerkmodule wordt geïmporteerd.
- Zegt een leerling "dan ga ik het bij school proberen" of "ik meld het daarna wel", dan zeg ik: "Dat is niet de opdracht, en zonder toestemming is het strafbaar. Wel kun je melden dat je een zwakke plek denkt te zien." De wettelijke grond staat onder Materiaal.

**Wat bewust weg is:** elke andere aanvalstechniek, werken met een netwerk, een echte site of een echt programma, het raden van wachtwoorden anders dan de pins van de eigen kluis, en de vraag hoe groot een risico is (kans en gevolg: dat deed N1.5, hier alleen in opdracht 7 als woorden). Het derde gat (pins in leesbare tekst) is alleen verdieping.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de spelregels voor veilig oefenen **toepassen** op een voorbeeld: alleen je eigen programma, nooit school of echte systemen, melden in plaats van proberen (toepassen). Je laat het zien door bij een geval te zeggen wat wel en niet mag en waarom;
2. in een eigen kluis twee gaten **aantonen** met een meting: onbeperkt pogingen en een melding die verraadt welke namen bestaan (analyseren). Je laat het zien door voor elk gat de uitkomst van de probe op te schrijven;
3. beide gaten **dichten**, met dezelfde tests en dezelfde probes opnieuw bewijzen dat ze dicht zijn, en het nadeel van de oplossing noemen (creëren). Je laat het zien door de hertest te draaien, de probe te laten stoppen en het nadeel in één zin op te schrijven.

Waarom dit ertoe doet: wie leert denken als een aanvaller, bouwt betere dingen. Het mag alleen op je eigen spullen, en alleen zo word je er een goede verdediger van. Dit is ook de manier waarop echte beveiligers werken: meten, dichten, opnieuw meten, melden.

De doelen komen op slide 7, na de ontdekking. Dat is bewust: de klas ziet eerst zelf dat een programma met alle tests groen toch binnen een fractie van een seconde open kan, en dat verklapt doel 2. De slide toont per doel het werkwoord en het criterium.

Vaste woorden: **kluis** (het eigen testprogramma), **gat** (een kwetsbaarheid in je eigen programma), **probe** (een stukje code dat één zwakke plek test en meet), **testomgeving**, **melding**, **hertest** (alle tests en alle probes opnieuw na een verandering).

**Dit is een practicumles, en de tijdsverdeling wijkt af van het lesmodel.** Er is weinig uitleg: drie korte stukken (3, 3 en 2 minuten) tussen het zelf werken door. Het zelfstandig werken en de begeleide inoefening lopen door elkaar: elke fase is zelf doen, met een aftekenmoment aan het eind. Controle van begrip zit in vier wisbordvragen en vier aftekenmomenten (M1 tot en met M4).

## Lesverloop in één oogopslag

| Tijd | Min | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- | --- |
| 0:00 | 3 | Voorkennis activeren | 2 | Woordenvraag uit N1.1 (controle 1) | Schrijft een letter, steekt op |
| 0:03 | 2 | Spelregels | 3 | Leest de regels voor, noemt de wet | Luistert |
| 0:05 | 2 | Spelregels controleren | 4 | Wisbordvraag (controle 2) | Schrijft, steekt op |
| 0:07 | 2 | Ontdekken | 5 | Laat mijn kluis met drie groene tests zien: "is hij veilig?" | Bedenkt in tweetallen wat een aanvaller zou proberen |
| 0:09 | 3 | Ontdekken | 6 | Bedient `PogingenTeller`: voorspellen, dan klikken | Schrijft een gok, ziet 4822 pogingen |
| 0:12 | 1 | Leerdoelen | 7 | Noemt de doelen en de aftekenmomenten | Luistert |
| 0:13 | 7 | Bouwen (M1) | 8 | Ik doe, wij doen, jij doet; tekent M1 af | Schrijft de kluis en drie tests |
| 0:20 | 3 | Voordoen | 9 | Leest mijn code als een aanvaller, drie vragen | Kijkt, zegt de vragen mee |
| 0:23 | 4 | Probe 1 (controle 3) | 10 | Wisbordvraag, daarna draaien | Voorspelt, draait de probe op Noor |
| 0:27 | 3 | Probe 2 (M2) | 11 | Voorspelrij `bestaat`, tekent M2 af | Voorspelt, draait, noteert beide metingen |
| 0:30 | 7 | Dichten | 12 | Twee minuten uitleg bij de vier standen, daarna rondlopen | Past de eigen kluis aan: melding, teller, tests |
| 0:37 | 2 | Controle van begrip | 13 | Wisbordvraag (controle 4) | Schrijft, steekt op |
| 0:39 | 3 | Hertest (M3) | 14 | Laat zien wat er moet gebeuren; tekent M3 af | Draait tests en probes opnieuw |
| 0:42 | 4 | Melding (M4) | 15, 16 | Voorbeeld van een melding; slide 16 voor wie klaar is | Schrijft één melding |
| 0:46 | 3 | Afsluiting | 17 | Exit-ticket | Vult briefje in |
| 0:49 | 1 | Afsluiting | 18 | Zegt de regel | Luistert |

Totale tijd: 3 + 2 + 2 + 2 + 3 + 1 + 7 + 3 + 4 + 3 + 7 + 2 + 3 + 4 + 3 + 1 = 50 minuten (de minuten staan in de sprekersnotities per slide). Slide 16 heeft geen eigen minuten: hij staat aan tijdens het schrijven van de melding.

Het langste stuk uitleg achter elkaar is 3 minuten (slide 9, de drie aanvallersvragen); daarna doet de klas weer iets.

**Loopt de les uit:** slide 11 (de namenprobe) wordt samengevoegd met slide 10: ik laat alleen de voorspelrij van slide 11 zien en de leerlingen draaien beide probes in één keer (2 minuten winst). Daarna vervalt de laatste rij van slide 9 (leesbare pins, alleen verdieping). De melding wordt dan ook huiswerk (nu in de les 4 minuten). Spelregels, controle 2, controle 4 en het exit-ticket gaan nooit weg.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Wat is een kwetsbaarheid? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op. Het woord komt uit N1.1.

- Goed antwoord: B (een zwakke plek in het systeem).
- Wie A kiest, noemt de bedreiging (wat een aanvaller wil bereiken). Wie C kiest, noemt de aanvaller. Wie D kiest, noemt het activum.
- Minder dan 80% goed: de vier woorden op het bord, elk met één voorbeeld uit N1.1 (de fietsenstalling), en nog een keer vragen.
- Opener als traceervraag (programmeerles), uit een eerdere unit (D1.16), direct na controle 1. Ik schrijf op het bord `gebruikers = {"sam": "4821"}` en vraag: "Wat is `gebruikers["sam"]`, en wat geeft `"eva" in gebruikers`?" Goed: `"4821"` en `False`. Iedereen schrijft het op het wisbordje, ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie dit fout heeft, kan een opzoeking in een dictionary nog niet volgen: dan is het bouwen bij slide 8 te vroeg, en doe ik eerst één voorbeeld met `in` op het bord.
- Overgang: "Vandaag zoek je zelf een kwetsbaarheid. Eerst de spelregels."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets (zelf bouwen, meten of aanpassen).

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 5, 6 | Een gat is vaak een eis die ontbrak; groene tests bewijzen alleen wat je bedacht (zelf ontdekt) | Geen oplossing, geen woord "kwetsbaarheid" nog nodig |
| 1 | 3, 4 | De spelregels: alleen je eigen programma, melden in plaats van proberen | Geen details van de wet, geen strafmaat |
| 2 | 9 | Drie aanvallersvragen: wat verraadt de melding, hoe vaak mag ik proberen, wat staat er leesbaar | Geen andere vragen |
| 3 | 12 | Dichten gaat met de tests als vangnet: eerst de eis, dan de code, dan de tests, dan opnieuw meten | Geen hash, geen tweede stap |
| 4 | 13 | Elke oplossing heeft een nadeel (blokkeren geeft de aanvaller een nieuwe kans: buitensluiten) | Geen oplossingen voor dat nadeel (alleen noemen) |

**Ontdekken (slide 5 en 6, 5 minuten).**

1. Slide 5, 2 minuten: "Dit is mijn eigen kluis, een programma dat alleen op mijn computer draait. Alle drie de tests slagen. Is hij veilig?" In tweetallen: "Jullie zijn de aanvaller en kennen de code niet. Wat zou je proberen?" Ik schrijf de ideeën op het bord (pins proberen, namen proberen). Dan vraag ik hoeveel pins er zijn van vier cijfers (tienduizend).
2. Slide 6, 3 minuten: `PogingenTeller`, alleen de linkerkant. Voor klik 1 vraag ik: "Hoeveel pogingen heeft deze probe nodig bij Sam?" (wisbordje, een getal). Klik 1: drie pogingen, fout. Klik 2: duizend pogingen. Klik 3: gevonden na 4822 pogingen (Sam, pin 4821). Ik draai de probe ook echt in mijn editor: 0,007 seconde (let op: de precieze tijd hangt van de computer af).
3. Vragen die helpen: "Welke test zei dat dit kon?" (geen enkele). "Is er een fout in de code?" (nee, elke regel doet wat hij moet). "Wat ontbreekt?" (een eis: het aantal pogingen beperken).

**Wat de klas let op bij `PogingenTeller` (slide 6).** De klas voorspelt het aantal pogingen, let op hoe snel de teller loopt, en een leerling verklaart waarom geen enkele test dit zag. Bij de rijen van `bestaat` (slide 11) voorspelt de klas True of False en verklaart een leerling wat de melding verraadt.

**Verbinding:** op slide 9 wijst de klas bij elke aanvallersvraag de regel code aan die het gat veroorzaakt (van vraag naar code), en op slide 14 zet ik het beeld van slide 6 naast het beeld na de fix (dezelfde probe, voor en na).

Het woord "gat" gebruik ik pas vanaf slide 7. Het kernidee dat de leerlingen ontdekken: een kwetsbaarheid is vaak geen fout in de code, maar een eis die ontbrak. Tests bewijzen alleen wat je bedacht.

## Voordoen (hardop denken)

**Slide 8, 7 minuten (bouwen, M1: ik doe, wij doen, jij doet).** Ik werk in mijn editor op het grote scherm.

| Stap | Wat ik zeg |
| --- | --- |
| Ik doe 1 | "Eerst de gebruikers. Een dictionary: de naam links, de pin rechts. De pin is tekst, tussen aanhalingstekens, want '0042' begint met een nul." |
| Ik doe 2 | "Dan de functie. Eerst vraag ik: staat de naam erin? Zo niet, dan geef ik een melding terug." |
| Wij doen | De klas zegt de tweede `if`: "Klopt de pin bij de naam? Zo niet, dan een andere melding." Daarna: "Wat geven we terug als alles klopt?" (Welkom en de naam.) |
| Jij doet | De leerlingen schrijven de derde `if`, de `return` en drie tests (`assert`). Wie vastzit, opent het voorbeeld op het werkblad (opdracht 1) en typt het over. |

**Slide 9, 3 minuten (aanvallersvragen).** Eén klik per vraag; de code licht de plek op.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik lees mijn eigen code als een aanvaller. Wat zegt de melding aan iemand die niet is ingelogd? 'Onbekende gebruiker' of 'verkeerde pin'. Twee verschillende antwoorden. Wat leer ik daarvan? Welke namen bestaan." |
| 2 | "Hoe vaak mag ik proberen? Ik zoek een teller. Ik zie geen teller. Dus: zo vaak als ik wil." |
| 3 | "Wat staat hier leesbaar? De pins zelf, in de code. Als iemand dit bestand ziet, ziet hij alle pins." (Dit is het derde gat: alleen verdieping.) |

Ik zeg erbij: dit zijn drie vragen die je bij elk programma kunt stellen, ook bij je eigen werk.

Bij de code loop ik de regels een voor een na en zeg ik de waarden hardop, bijvoorbeeld: "naam is `"eva"`, die staat niet in `gebruikers`, dus ik krijg `"Onbekende gebruiker"`." Haakt een leerling af, dan ga ik terug naar de dictionary en laat ik hem voorspellen wat `inloggen("sam", "0000")` teruggeeft.

**Slide 12, 2 minuten (dichten, vier standen).** Ik loop de standen af:

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Zo is mijn kluis nu. Alle drie de tests groen." |
| 1 | "Gat 1: allebei dezelfde melding. Kijk: twee tests worden rood. Is mijn code fout? Nee. De eis is veranderd, en de oude tests beschreven het gat." |
| 2 | "Ik pas de tests bewust aan de nieuwe eis aan. Weer groen. Dit doe ik met mijn ogen open: ik pas ze niet aan om ze te laten slagen, ik pas ze aan omdat de eis anders is." |
| 3 | "Gat 2: een teller per naam. Na drie fouten blokkeer ik. De teller ook voor namen die niet bestaan, anders verraadt het woord 'geblokkeerd' welke namen er zijn. En een nieuwe test, want deze eis ontbrak." |

## Begeleide inoefening en controle van begrip

Vier controlemomenten met een wisbordje en vier aftekenmomenten. Bij elke wisbordvraag geldt dezelfde regel: iedereen antwoordt tegelijk, en ik ga pas verder als ongeveer 80% het goed heeft. Na elke vraag wacht ik minstens drie seconden en bij een mondelinge vraag kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom, een andere uitleg en een extra opgave, voordat het bouwen of meten verdergaat. De goede letters zijn B, C, A, C: nooit twee dezelfde na elkaar.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| Controle 1 | 2 | Wat is een kwetsbaarheid? | B (een zwakke plek) | voorkennis | De vier woorden nog eens op het bord |
| Controle 2 | 4 | Het inlogscherm van school telt geen pogingen. Wat doe je? | C (niet proberen, wel melden) | 1 | Nog één keer de regels; bij elk antwoord vragen: "mag ik dit op mijn eigen programma?" |
| Controle 3 | 10 | Noors pin is 1590. Hoeveel pogingen? | A (1591) | 2 | 0000, 0001, 0002 samen tellen op het bord |
| Controle 4 | 13 | Wat is het nadeel van blokkeren na drie pogingen? | C (een aanvaller kan Sam buitensluiten) | 3 | Klik 3 van slide 12 nog eens, met de vraag "wat kan iemand doen die alleen Sams naam kent?" |

Wat de foute antwoorden betekenen:

- Controle 2, A: de leerling denkt dat een goede bedoeling de wet opzijzet. B: begint zelf een aanval op een echt systeem. D: laat een ander het risico lopen.
- Controle 3, B (1590): de leerling vergeet dat tellen bij 1 begint, de pin is het 1591e getal vanaf 0000. C (10000): denkt dat je alles moet proberen. D (1): ziet niet dat de probe elke pin probeert.
- Controle 4, A (trager): klopt wel maar is niet de zwakte. B (langere pin): verwart de teller met de pin. D (niets): denkt dat een oplossing altijd klaar is.

**Aftekenmomenten (ik loop rond, elke leerling toont zijn scherm):**

| Moment | Rond | Wat ik zie | Als het niet lukt |
| --- | --- | --- | --- |
| M1 | 0:20 | De kluis draait en de drie tests slagen zonder `AssertionError`; geen `import` van een netwerkmodule | Het voorbeeld op het werkblad overtypen; wie na 0:25 nog niet draait, gaat naast een buur zitten voor de probes |
| M2 | 0:30 | Twee metingen opgeschreven: Noor na 1591 pogingen; sam en daan bestaan, eva en joep niet; de probes roepen alleen het eigen `inloggen` aan | Probe 1 opnieuw met mij erbij; controleer eerst de pin van Noor in de dictionary |
| M3 | 0:42 | Alle vier de tests groen; `raad_pin("noor")` geeft ("geblokkeerd na", 3); `bestaat` geeft True voor alle vier de namen | Eerst de tests laten slagen, pas dan de probes |
| M4 | 0:46 | Eén melding met drie delen: meting, wat een aanvaller kon, wat is gedaan en bewezen | Het voorbeeld uit de notities van slide 15 gebruiken als mal |

**Regel bij de probes:** de tests lopen eerst, de probes daarna, in hetzelfde bestand. De tests raken Noor niet aan, daarom meet `raad_pin("noor")` altijd bij een teller van nul. Wie Noor in een test zet, krijgt "geblokkeerd na 2" of iets anders; dan start hij opnieuw.

## Zelfstandig werken

Het zelfstandig werken is het practicum zelf: de leerlingen werken per fase alleen op het werkblad en ik teken af. Begin pas met meten als controle 3 en M2 goed gingen; de basisroute vraagt niet meer dan wat hier staat. Computers: iedereen start Python in de eerste minuut van slide 8. Wie dat niet snel lukt, schrijft de eerste regels op papier.

Een practicum heeft geen aparte "Nu jij"-slide met timer: de instructie voor het zelfstandig werken zeg ik in vier korte stukken, bij slide 8 (bouwen), 10 en 11 (meten) en 12 (dichten), en staat in de notities van die slides. Het werk is individueel, dus er zijn geen tweetallen met bestuurder en navigator. Alleen het ontdekken op slide 5 doen ze in tweetallen. Per fase zeg ik de zes punten:

- Wat: de opdracht van die fase op het werkblad, voor beide routes hetzelfde; verdieping krijgt daarna opdracht 6.
- Hoe: alleen, op je eigen computer. De eerste twee minuten van elke fase werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: de minuten uit de tabel hieronder; ik zeg ze hardop en zet de klok op het grote scherm.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik teken af bij M1 tot en met M4 en kijk mee; de kluis en de meldingen lever je een dag na de les in.
- Klaar: het volgende deel van het werkblad, of opdracht 6 (verdieping) of 7.

De volgorde op het werkblad is bouwen, dan lezen en voorspellen, dan dichten. Omdat de les met mijn eigen voorbeeld begint, laat ik die volgorde staan; achter elke opdrachtletter staat of het gaat om traceren, uitleggen of schrijven. De steun bouwt af: eerst het voorbeeld in opdracht 1, dan de gegeven probes in opdracht 3, dan de stap-voor-stap-lijst in opdracht 4, dan een eigen melding.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Tijd |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | De kluis bouwen en testen (M1) | in de les | in de les | 7 min |
| 2 | vastzetting | De drie aanvallersvragen invullen voor je eigen kluis | in de les (tijdens slide 9) | in de les | 2 min |
| 3 | vastzetting | Twee metingen met de probes (M2) | in de les | in de les | 7 min |
| 4 | synthese | Dichten en hertest (M3) | in de les | in de les | 12 min (7 + 2 + 3, de wisbordvraag erbij) |
| 5 | synthese | Een melding schrijven (M4) | 5a in de les, 5b huiswerk | 5a in de les, 5b huiswerk | 4 min in de les |
| 6 | verdieping | Het derde gat: pins als hash met zout | extra | begin in de les, rest huiswerk | 4 min in de les, 12 min huiswerk |
| 7 | synthese | Is hij nu veilig? De afweging opschrijven | huiswerk | huiswerk | 10 min |

Wie bij controle 3 of M1 onder de balk zat, werkt de eerste minuten met mij aan opdracht 1, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Wat verwacht je voordat je draait?", bij opdracht 4 "Hoe weet je dat het dicht is?". Het cijfer volgt pas na de les, met het beoordelingsmodel.

**Huiswerk:** basis ongeveer 16 minuten (5b: 6, 7: 10). Verdieping ongeveer 28 minuten (5b: 6, rest van 6: 12, 7: 10). Ik laat de leerlingen de kluis en hun meldingen een dag na de les inleveren.

**Beoordeling.** Het beoordelingsmodel (poortwachter, vijf criteria met weging, niveaus 0 tot en met 3) staat in de [antwoorden](antwoorden.md). De poortwachter is de eerste regel: wie buiten de spelregels werkt (een echt systeem, echte namen of pins, een netwerk), krijgt eerst een gesprek en nog geen cijfer. Of dit practicum meetelt voor het schoolexamen, beslist de sectie in het PTA; nakijken.

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Een webwinkel telt geen pogingen bij het inloggen. Wat doe je? (doel 1, antwoord: niet proberen, melden bij de eigenaar, want zonder toestemming binnendringen is computervredebreuk, ook bij een goede bedoeling)
2. Noem een gat uit je kluis en hoe je dat gemeten hebt. (doel 2, antwoord: bijvoorbeeld onbeperkt pogingen, gemeten met de probe: Noor na 1591 pogingen; of de melding verraadt welke namen bestaan, gemeten met `bestaat`)
3. Noem een nadeel van blokkeren na drie pogingen. (doel 3, antwoord: een aanvaller kan Sam buitensluiten door drie keer iets fout in te vullen; of Sam komt zelf niet binnen na een typefout)

Na de les noteer ik per vraag het percentage: vraag 1 goed … %, fout … % ("even proberen" of "een programma schrijven"); vraag 2 goed … %, fout … % (een gat zonder meting); vraag 3 goed … %, fout … % ("trager" of "niets"). Dit is de laatste les van het thema. Is minder dan 80% goed bij vraag 1, dan bespreek ik de spelregels aan het begin van de eerstvolgende les met de hele klas, en wie iets anders schrijft dan "niet proberen, melden" spreek ik persoonlijk aan.

**Slide 18, 1 minuut.** Ik zeg: "Jullie hebben vandaag gedaan wat een beveiligingsonderzoeker doet: een systeem aanvallen dat van henzelf is en daarna dichten. Zonder toestemming doet niemand dat bij een ander." Inleveren: kluis.py en de meldingen.

## Differentiatie havo/vwo

Alleen vwo heeft deze les; havo slaat hem over. De routes hieronder zijn het verschil binnen de klas.

- **Basis:** de kluis bouwen, twee gaten meten (pogingen en namen), beide dichten, hertest, één melding schrijven. Tests en probes staan in het werkblad; het voorbeeld van de kluis staat achterin opdracht 1.
- **Verdieping:** het derde gat (opdracht 6): pins als hash met zout opslaan (`registreren`, E2.3), de tests laten slagen en meten hoe snel tienduizend hashes gaan, om te zeggen waarom een hash van een korte pin niet genoeg is. Opdracht 7 (een afweging: welke twee risico's blijven, welke eigenschap raakt elk, kans en gevolg, welke keuze en maatregel en wat kost die) doen basis en verdieping allebei als huiswerk. Dit is het verantwoorden van een keuze uit eindterm N2.
- **Sneller klaar (beide):** opdracht 6 of 7.
- **Meer steun nodig:** het voorbeeld in opdracht 1 en de stap-voor-stap-lijst in opdracht 4. De probes zijn gegeven; leerlingen hoeven ze alleen te lezen, te voorspellen en te draaien.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een kwetsbaarheid in je eigen programma | gat | Een zwakke plek in je eigen kluis, vaak een eis die ontbrak | Onbeperkt pogingen | Een typefout in de code |
| Een meting van één zwakke plek | probe | Een stukje code dat één zwakke plek test en meet in je eigen programma | `raad_pin("noor")` | Een programma dat een echte site aanvalt |
| Alles opnieuw draaien na een verandering | hertest | Alle tests en alle probes opnieuw na een fix | Na de teller de tests én `raad_pin` draaien | Alleen de nieuwe test draaien |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Alle tests groen betekent veilig | Antwoordt "ja" bij slide 5 | Op slide 5 eerst de vraag "wat zou je proberen?" stellen, voordat ik iets laat zien | Slide 6: 4822 pogingen; tests bewijzen alleen wat je bedacht | Hypothese |
| Een kwetsbaarheid is een fout in de code | Zoekt op slide 5 naar een bug | Vragen "Is er een fout in de code?" na slide 6 | Elke regel doet wat hij moet; een eis ontbrak | Hypothese |
| Als ik het meld, mag ik het eerst proberen | Antwoord A bij controle 2 | De spelregels vóór het bouwen (slide 3) | De wet: zonder toestemming is het strafbaar; melden is het goede einde | Hypothese |
| De probe is hacken | Zegt dit of is trots/ongerust | De probe alleen op de eigen kluis laten draaien (regel 2) | Het is een meting in je eigen programma; zonder toestemming doe je dit nooit bij een ander | Hypothese |
| Na een fix hoef je niets opnieuw te testen | Draait alleen de probes of alleen de tests | Hertest als vaste vierde stap van elke fix (opdracht 4) | Slide 12: twee tests werden rood; slide 14: hertest is tests én probes | Hypothese |
| Blokkeren lost het volledig op | Antwoord D bij controle 4 | Na de fix vragen "wat kan een aanvaller nu?" | Een aanvaller kan Sam buitensluiten; de oplossing opent een ander gat (beschikbaarheid) | Hypothese |
| Een hash van een pin is veilig | Opdracht 6, meting | De meting laten voorspellen voordat hij draait | Er zijn maar 10 000 pins: tienduizend hashes zijn in een fractie van een seconde gemaakt | Hypothese |
| De tests moeten altijd hetzelfde blijven | Past de tests niet aan na fix 1 | Slide 12 klik 1 laten voorspellen: welke tests worden rood? | Slide 12 klik 1 en 2: bij een veranderde eis pas je de tests aan, bewust | Hypothese |

Controle 2 toetst de derde rij, controle 4 de zesde en het exit-ticket de eerste drie doelen; de overige rijen toets ik met de aftekenmomenten.

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- N1.6` vanuit `tooling/projects/informatica`). Slide 6 en 14 gebruiken het eigen onderdeel `PogingenTeller`, slide 5 en 12 het gedeelde `Vangnet`, slide 11 het gedeelde `Voorspel`, de wisbordvragen het gedeelde `Keuze`. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md) met alle code, het beoordelingsmodel en de meldingen. De codeblokken van het werkblad digitaal klaar (kopieerbaar), anders gaan er minuten op aan overtypen.
- Wisbordjes en stiften, briefjes voor het exit-ticket. Computers met Python 3.11 of nieuwer; voor verdieping `hashlib` en `random` (standaard aanwezig).
- Mijn eigen kluis (de versie uit de antwoorden) klaar in de editor op het grote scherm, voor slide 6 en 8 (doel 2: de klas ziet eerst een werkend voorbeeld).
- Doel van de hulpmiddelen: `PogingenTeller` dient doel 2 (slide 6) en doel 3 (slide 14), `Vangnet` doel 3 (slide 12) en `Voorspel` doel 2 (slide 11). De spelregelslide dient doel 1.
- Foutmelding: een test die niet slaagt geeft `AssertionError`. Op Python 3.11 en nieuwer staat er een regel met dakjes (`^^^^`) onder de `assert`; op 3.10 en ouder ontbreekt die. De rest is gelijk. De les toont geen foutmelding op een slide.
- Feiten en bronnen: binnendringen in een geautomatiseerd werk zonder toestemming heet computervredebreuk, artikel 138ab Wetboek van Strafrecht (wetten.overheid.nl). Over het melden van een zwakke plek: op ncsc.nl (Nationaal Cyber Security Centrum) heet dat Coordinated Vulnerability Disclosure (CVD), in het Nederlands gecoördineerde kwetsbaarheidsmelding (bron: Wetboek van Strafrecht, art. 138ab (wetten.overheid.nl/BWBR0001854); NCSC, Kwetsbaarheid melden (CVD) (ncsc.nl), https://www.ncsc.nl/onderwerpen/kwetsbaarheid-melden-cvd, geraadpleegd 2026-12-08). De metingen op slide 6 (4822 pogingen, 0,007 seconde) en bij de verdieping (10 000 hashes in ongeveer 0,01 seconde) komen van mijn eigen computer met Python 3.13; die tijden verschillen per computer.
