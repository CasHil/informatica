# Lesplan D1.22: Practicum eigen programma, idee, eisen en ontwerp

| | |
| --- | --- |
| **Code** | D1.22 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: een eigen programma met functies, een lijst of dictionary, herhaling en keuze), A1 (ontwerpen en ontwikkelen: eisen opstellen, een ontwerp maken, plannen), A3 (samenwerken: in een tweetal taken verdelen en afspraken maken) |
| **Niveau** | havo en vwo, met eigen basiseisen voor het programma |
| **Duur** | 50 minuten; les 1 van een practicum van vier lessen (D1.22 tot en met D1.25) |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.21 Bibliotheken gebruiken |
| **Volgende les** | D1.23 Practicum eigen programma: de kern bouwen en testen |
| **Voorkennis** | eisen opschrijven voordat er code is, bouwen in fasen, een test heeft een invoer en een verwachte uitkomst (D1.9); functies, parameters en `return` (D1.10 tot en met D1.12); lijsten en lussen over een lijst (D1.13, D1.14); dictionaries en een lijst van dictionaries (D1.16, D1.17); tekstbestanden (D1.18); opdelen in deeltaken, de functiekaart, eerst het hoofdprogramma met voorlopige versies (D1.19); de vijf vragen voor leesbare code (D1.20); `random` en `math` met de kaart (D1.21) |

**Het practicum in het kort.** De leerlingen bouwen in vier lessen een eigen programma en leveren het in voor een cijfer. Ze kiezen uit een menu van zes ideeën of komen met een eigen idee dat ik goedkeur. Het practicum groeit uit D1.9: ook nu eisen, een plan, bouwen in stappen, testen en aftekenen. Nieuw is dat de leerlingen de eisen en het ontwerp zelf maken, en dat het werk over vier lessen loopt.

| Les | Inhoud | Mijlpaal | Wie tekent af |
| --- | --- | --- | --- |
| D1.22 | Idee, eisen en ontwerp | 1: het ontwerp is goedgekeurd | ik |
| D1.23 | De kern bouwen en testen | 2: het geraamte draait | een buurtweetal |
| | | 3: de kern werkt en is getest | ik, met een regelvraag aan elke leerling |
| D1.24 | Uitbreiden en opknappen | 4: één uitbreiding werkt, alle tests zijn opnieuw gedaan | ik, met een regelvraag aan elke leerling |
| D1.25 | Afronden, presenteren en terugkijken | 5: ingeleverd en gedemonstreerd | ik |

**Tweetallen, en waarom.** De leerlingen werken in tweetallen aan één programma. Drie redenen. Samenwerken (A3) is een eindterm van deze lessen en moet dus echt gebeuren en te zien zijn. Wie hardop moet zeggen wat hij gaat typen, denkt beter na en loopt minder vaak vast. En vijftien tweetallen kan ik in vier lessen aftekenen en bevragen, dertig losse leerlingen niet. Alleen werken mag na overleg met mij, en moet bij een oneven aantal; drietallen sta ik niet toe, want de derde kijkt dan toe. Wie alleen werkt, krijgt dezelfde basiseisen. Ik deel de tweetallen vooraf in, op ongeveer gelijk tempo, en hang de lijst bij de deur: in de les is daar geen tijd voor.

De afspraak in het tweetal is die van D1.9, nu met namen: de **typer** typt, de **meelezer** leest het ontwerp voor, bedenkt de test en let op fouten. Per functie wisselen ze. Elke leerling typt minstens één functie van de kern en werkt mee aan minstens één uitbreiding.

**Individueel beoordelen in een tweetal.** Zeventig procent van het cijfer hoort bij het product en is voor beide leerlingen gelijk. Dertig procent is individueel: de uitleg van de eigen code (twee regelvragen bij mijlpaal 3 en 4, waarvan één over een functie die de ander heeft getypt), het eigen logboek met de samenwerking, en de demo met de terugblik. Wie de code niet kan uitleggen, krijgt eerst een gesprek en nog geen cijfer. Het volledige beoordelingsmodel, de regels over eigen werk en AI-hulp en de handleiding voor het gesprek staan in de [antwoorden van D1.25](../D1.25-practicum-afronden/antwoorden.md). De leerlingen krijgen de korte versie vandaag op het werkblad. Of de leerlingen een AI-hulp mogen gebruiken, beslis ik vóór deze les (de twee keuzes staan in die antwoorden) en zeg ik bij slide 6.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. van een idee voor een programma eisen **opstellen** die te testen zijn, en ze verdelen in een kern en uitbreidingen (creëren). Je laat het zien door een kern-eis te schrijven met een test erbij (een invoer en een verwachte uitkomst);
2. voor de kern een ontwerp **maken**: de gegevens (lijst, dictionary of een lijst van dictionaries), de deeltaken en bij elke functie een functiekaart (creëren). Je laat het zien door een functie uit je ontwerp te noemen met naam, erin en eruit;
3. met een partner een planning **maken** met per les een mijlpaal, en afspreken wie wat doet (toepassen). Je laat het zien door op te schrijven wat er na les 2 af is en wie de eerste functie typt.

Waarom dit ertoe doet: de leerlingen hebben vier lessen. Wie begint met alles wat hij wil, heeft na vier lessen een half programma dat niets doet. Wie begint met een kleine kern, heeft na les 2 een programma dat werkt en kan daarna kiezen wat erbij komt. Zo werken programmeurs ook: eerst iets kleins dat werkt.

De doelen komen op slide 5, nadat de klas zelf uit zeven wensen de eerste drie heeft gekozen. De woorden "kern" en "uitbreiding" vallen pas daarna. De slide toont per doel het werkwoord en het criterium.

**Dit is een practicumles, en de tijdsverdeling wijkt af van het lesmodel.** Er komt geen nieuwe Python bij. Nieuw is één idee over de werkwijze (kern en uitbreidingen); de rest is toepassen van D1.9 en D1.19 op een eigen idee. De instructie duurt daarom 18 minuten, er is geen aparte begeleide inoefening op papier, en de tweetallen werken 26 minuten aan hun eigen ontwerp. De route (slide 6) krijgt twee volle minuten: het is het enige moment waarop ik de opdracht, de beoordeling en de regels over eigen werk toelicht. De controle van begrip zit in drie wisbordvragen, waarvan één halverwege het werken, en in het aftekenen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over wat je eerst doet, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4 | Laat zeven wensen zien, onthult de verdeling, geeft de namen | Kiest per tweetal drie wensen die het eerst gebouwd worden |
| 0:07 | Leerdoelen en de route | 5, 6 | Benoemt de doelen, laat de vier lessen zien, licht beoordeling en eigen werk toe | Luistert, leest de opdracht op het werkblad mee |
| 0:10 | Voordoen | 7 | Maakt hardop het ontwerp van de uitleenlijst | Zegt wat erin en eruit gaat |
| 0:15 | Controle van begrip | 8, 9 | Twee wisbordvragen | Schrijft, steekt op |
| 0:18 | Practicum, deel 1 | 10 | Loopt langs elk tweetal, keurt idee en kern | Kiest een idee, schrijft kern-eisen en uitbreidingen |
| 0:30 | Controle van begrip | 11 | Wisbordvraag over de gegevens | Pen neer, schrijft, steekt op |
| 0:32 | Practicum, deel 2 | 12 | Loopt rond, tekent mijlpaal 1 af | Gegevens, boom, functiekaarten, planning |
| 0:46 | Afsluiting | 13, 14 | Exit-ticket, huiswerk, vooruitblik | Vult briefje in, alleen |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 5 minuten, met een voorspelling van de klas bij klik 4.

Optelling: 3 + 4 + 3 + 5 + 3 + 12 + 2 + 14 + 4 = 50 minuten.

Loopt de les uit: op slide 7 doe ik klik 3 en 4 (deeltaken en functiekaarten) in één adem en verwijs ik naar D1.19; dat scheelt twee minuten. Scheelt dat te weinig, dan gaat het af van practicum deel 2: de planning (stap 6 van het werkblad) wordt dan huiswerk. De goedkeuring van idee en kern in deel 1, controle 4 en het exit-ticket sla ik nooit over: een tweetal dat met een te grote kern naar huis gaat, verliest les 2.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.9 en D1.19. Je hebt een idee voor een programma. Wat doe je eerst?

- A De moeilijkste functie typen
- B Opschrijven wat het moet kunnen
- C Het hoofdprogramma typen
- D Een bibliotheek importeren

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B. In D1.9 schreven de leerlingen eisen op voordat er code was.
- Wie C kiest, noemt de eerste stap van het bouwen uit D1.19. Dat klopt, maar het is les 2. Vraag: "Hoe weet je welke functies je in het hoofdprogramma aanroept?" Uit het ontwerp.
- Wie A kiest, begint midden in het programma. Dat is de leerling die ik straks het eerst bezoek.
- Wie D kiest, denkt aan D1.21. Een bibliotheek kies je pas als je weet wat je nodig hebt.
- Vervolgvraag, mondeling: "Hoe heette zo'n zin in D1.9, en wanneer was hij goed?" Een eis; hij is goed als je hem kunt testen.

- Ophaalvraag uit een eerdere unit (S.2), mondeling: "In S.2 splitste je een probleem in stukken voordat je een stappenplan schreef. Waarom eerst in stukken?" Elk stuk is klein genoeg om te schrijven en te controleren. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie het niet weet, heeft het idee van deeltaken nog niet vastgehouden; dat heb ik straks nodig bij slide 7.

Mijn brugzin: "Bij het raadspel gaf ik je de eisen. Deze keer schrijf je ze zelf, voor je eigen programma."

## Uitleg in kleine stappen

Er komt geen nieuwe Python bij. Er is één nieuw idee over de werkwijze; de andere stappen passen bekende ideeën toe op een nieuw voorbeeld.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Je bouwt niet alles tegelijk: eerst een klein deel dat al iets nuttigs doet (zelf ontdekt). Dat heet de kern; de rest zijn uitbreidingen | Geen prioriteiten in soorten (moet, zou moeten, kan): dat is P.2 |
| 1 | 6 | Vier lessen, vijf mijlpalen: bij elke mijlpaal laat je iets zien | Geen versiebeheer (P.4): je bewaart per les een kopie |
| 2 | 7 | Een ontwerp is vier dingen op één blad: eisen, gegevens, deeltaken, functiekaarten. Alleen "gegevens" is als ontwerpstap nieuw | Geen stroomschema's of andere ontwerpnotaties (P.3) |

Bewust niet in deze les:

- **Code.** Niemand typt vandaag. Wie zegt dat hij sneller is zonder ontwerp, krijgt het antwoord: mijlpaal 1 is het ontwerp, en zonder mijlpaal 1 begint les 2 niet.
- **Schermen met knoppen en plaatjes.** Alle programma's werken met tekst: `input` en `print`. Bibliotheken die je moet installeren, gebruiken we niet (D1.21).
- **Nieuwe Python.** Wie iets wil gebruiken wat we niet hebben gehad, mag dat alleen als hij het regel voor regel kan uitleggen. Dat staat bij de regels over eigen werk.

**Ontdekken (slide 3 en 4, 4 minuten).**

1. Slide 3. "Ik leen vaak spullen uit en weet dan niet meer aan wie. Ik wil daar een programma voor: mijn uitleenlijst. Dit zijn mijn zeven wensen. Ik heb één les om te bouwen. Welke drie wensen bouw ik als eerste, zodat ik na die les al iets heb waar ik wat aan heb?" Eén wisbordje per tweetal, één minuut, drie letters.
2. Bordjes omhoog. Ik tel hardop welke letters ik veel zie. Ik vraag één tweetal: "Waarom deze drie?"
3. Klik 1: mijn drie (A, B en D). "Zonder toevoegen en tonen heb ik niets. Met tellen erbij doet het programma iets wat een papiertje niet kan. Had je iets anders als derde? Dat mag, zolang het klein is en al iets doet." Klik 2: wat later kan. "Bewaren voelt belangrijk. Toch kan ik zonder bestand al alles testen." Klik 3: wens F. "Een bericht sturen kan ik niet met wat we geleerd hebben. Die wens streep ik weg. Dat is geen falen: dat is kiezen."
4. Een leerling zegt in eigen woorden wat we net hebben gedaan. Dan klik 4 en slide 4: de namen. Het kleine deel dat je het eerst bouwt en dat al iets nuttigs doet, heet de kern. Wat er daarna bij kan, zijn uitbreidingen.

De klas let op wat een wens al doet zonder de andere, en een leerling verklaart in eigen woorden waarom de kern klein is (stap 4).

**Verbinding:** op slide 7 koppel ik de deeltaken aan de functiekaart en de boom van D1.19, en de lijst van dictionaries aan de kaarten van D1.17.

Vragen die helpen: "Wat kun je met alleen wens C?" (niets: er valt niets te bewaren), "Welke wens kun je testen zonder de andere?"

## Voordoen (hardop denken)

**Slide 6, 2 minuten. De route en de afspraken.** Ik zeg vier dingen, in deze volgorde, en wijs ze aan op het werkblad: (1) vier lessen, vijf mijlpalen, vandaag het ontwerp; (2) je werkt in een tweetal, typer en meelezer, per functie wisselen; (3) het cijfer: het programma telt voor jullie samen, het uitleggen, het logboek en de demo voor jou alleen; (4) de drie regels over eigen werk, met mijn keuze over AI-hulp. Vragen over de beoordeling beantwoord ik tijdens het practicum aan tafel, niet klassikaal.

**Slide 7, 5 minuten. Van kern naar ontwerp.** Het ontwerpblad van de uitleenlijst vult zich in vier klikken. Dit blad is hetzelfde als het werkblad van de leerlingen.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Mijn drie wensen zijn nog vaag. Ik maak er eisen van. Een eis begint met 'Het programma' en ik moet hem kunnen testen. 'Tellen wat iemand heeft' wordt: het programma zegt hoeveel spullen één persoon van mij heeft. Kan ik dat testen? Ja: Noor heeft er twee, dan moet er 2 staan." |
| 2 | "Nu de gegevens. Wat moet het programma onthouden? Spullen. Wat weet ik van één spul? Wat het is en wie het heeft. Twee eigenschappen met een naam: dat is een dictionary. En ik heb er veel van: een lijst. Een lijst van dictionaries dus, zoals de kaarten van D1.17. Ik schrijf één voorbeeld helemaal uit, met echte waarden." |
| 3 | "Dan de deeltaken, zoals in D1.19. Elke eis is hier één deeltaak: vraag een spul, toon de lijst, tel per persoon. En het menu dat steeds terugkomt? Dat is een lus met een paar keuzes. Die laat ik in het hoofdprogramma." |
| 4 | Eerst vragen: "`tel_spullen`: wat gaat erin?" De klas antwoordt. Dan klikken. "De lijst en een naam. Eruit komt een getal. En `toon_lijst`? Daar komt niets uit: die laat alleen iets zien. Dat schrijf ik ook op, dan vergis ik me straks niet tussen `print` en `return`." |

Voor klik 4 voorspelt de klas wat erin en eruit gaat en let ze op het verschil tussen `print` en `return`; een leerling verklaart daarna waarom `toon_lijst` niets teruggeeft. Er wordt vandaag niet getypt. Wel noem ik de waarden uit het voorbeeld hardop ("Noor heeft er twee, dus er moet 2 staan"), zodat de klas het ontwerp zoals een programma naloopt. Haakt een tweetal af, dan geef ik bij de ontwerpvraag eerst de voorbeeldwaarde en vraag ik naar de functie.

Slotzin: "Dit blad is mijn bouwtekening. Volgende les typ ik alleen nog wat hier staat."

## Begeleide inoefening en controle van begrip

Vier controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag op slide 2. Bij moment 2 tot en met 4 ga ik pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaan de tweetallen aan het werk.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | Welke drie wensen bouw je het eerst? (per tweetal) | Drie kleine wensen die samen al iets doen, zoals A, B en D | 1 | Niets: de keuzes zijn het begin van het idee |
| 2 | 8 | Welke eis kun je testen? | C (toont alle spullen met een nummer) | 1 | Bij elke optie samen: "Welke invoer geef ik, en wat moet ik dan zien?" |
| 3 | 9 | Dobbelspel: welke wens hoort in de kern? | A (gooien tot je stopt of 1 gooit) | 1 | Terug naar slide 3: "Wat kun je met alleen deze wens?" |
| 4 | 11 | Cijferoverzicht: elk cijfer heeft een vak en een getal. Welke structuur? | B (één dictionary per cijfer, in een lijst) | 2 | De kaarten van D1.17 op het bord: één kaart, een stapel kaarten |
| Aftekenen | 10, 12 | Mijlpaal 1: het ontwerp | Zie hieronder | 1, 2, 3 | Niet aftekenen; het tweetal past aan en komt terug |

**Ik doe, wij doen, jij doet in dit practicum.** Het ontwerp van de uitleenlijst doe ik voor (slide 7). Op slide 8 en 9 passen we de twee lastigste stappen samen toe op andere programma's. Daarna maakt elk tweetal het ontwerp van het eigen programma, met mijn ingevulde blad als voorbeeld in de antwoorden en op het scherm.

Wat de foute antwoorden betekenen:

- Moment 2, antwoord A (gebruiksvriendelijk) of B (werkt goed): de leerling schrijft een wens en geen eis. Daar bedenk je geen invoer met een verwachte uitkomst bij.
- Moment 2, antwoord D (gebruikt een for-lus): dat zegt hoe de code eruitziet. Een eis zegt wat de gebruiker merkt (D1.9).
- Moment 3, antwoord B (highscore in een bestand): zonder spel is er geen score om te bewaren. Antwoord C (de computer speelt mee) en D (moeilijkheidsgraad): mooi, maar het spel werkt ook zonder. Dat is het kenmerk van een uitbreiding.
- Moment 4, antwoord A (twee losse lijsten): dat kan, maar zodra één lijst verschuift, klopt niets meer (D1.16). Antwoord C: in één lange tekst kun je niet rekenen. Antwoord D: dan kun je niet met een lus langs alle cijfers.

**Het aftekenen van mijlpaal 1** gaat in twee stappen.

1. **Idee en kern (practicum deel 1).** Ik loop langs elk tweetal, een halve minuut per tafel. Ik lees de kern-eisen en stel één vraag: "Kunnen jullie dit in één les bouwen?" Bij twijfel schuif ik een eis door naar de uitbreidingen. Ik zet een paraaf bij "idee en kern".
2. **Het ontwerp (practicum deel 2).** Ik kijk naar drie dingen: is elke kern-eis te testen, staat er één voorbeeld van de gegevens uitgeschreven, en heeft elke functie een kaart met erin en eruit. Wie klaar is, steekt zijn hand op. Wat ik in deze les niet haal, teken ik af in D1.23 tijdens practicum deel 1, terwijl het tweetal het geraamte typt. Het geraamte volgt uit het ontwerp en is snel aangepast als ik iets terugstuur.

## Zelfstandig werken

**Slide 10 en 12, samen 26 minuten**, met de wisbordvraag van slide 11 ertussen. Begin pas als moment 2 en 3 goed gingen. Gingen ze niet goed, dan neem ik eerst moment 2 nog eens door met een tweede voorbeeld.

De instructie telt mee in de 26 minuten en staat ook op slide 10 en 12:

- Wat: deel 1 stap 1 en 2 van het werkblad, deel 2 stap 3 tot en met 6. Havo en vwo hebben eigen basiseisen (zie Differentiatie).
- Hoe: in het tweetal, typer en meelezer, per stap wisselen. De eerste twee minuten van elk deel werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: deel 1 twaalf minuten, deel 2 veertien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan een ander tweetal, dan ik.
- Het werk: ik teken mijlpaal 1 af. Wat niet af is, is huiswerk.
- Klaar: bij elke uitbreiding alvast een eis en een test schrijven.

| Stap op het werkblad | Soort | Inhoud | Richttijd | Deel |
| --- | --- | --- | --- | --- |
| 1 | synthese | Een idee kiezen uit het menu, of een eigen idee | 4 minuten | 1 |
| 2 | synthese | Drie of vier kern-eisen, en minstens twee uitbreidingen | 6 minuten | 1 |
| | | Idee en kern laten goedkeuren | 2 minuten | 1 |
| 3 | synthese | De gegevens: welke structuur, met één voorbeeld | 3 minuten | 2 |
| 4 | synthese | De deeltaken in een boom | 3 minuten | 2 |
| 5 | synthese | Een functiekaart per functie | 5 minuten | 2 |
| 6 | synthese | De planning en de afspraken | 3 minuten | 2 |

Alle stappen zijn synthese: het tweetal maakt iets eigens. Het ingevulde blad van de uitleenlijst is de demo. Wie bij moment 2 of 3 fout had, werkt de eerste minuten met mij aan stap 2, met het blad van de uitleenlijst ernaast, en gaat daarna zelfstandig verder. Ik geef opmerkingen over de aanpak, geen cijfer: bij stap 1 en 2 vraag ik "Wat is jullie volgende stap?", bij stap 3 tot en met 6 "Hoe controleren jullie dat de kern in één les past?".

Haalbaarheid: deel 1 is 12 minuten voor 12 minuten werk. Deel 2 is 14 minuten voor 14 minuten werk. Dat is krap, en dat weet ik: wat niet af is, is huiswerk, en mijlpaal 1 kan tot in D1.23 worden afgetekend.

Tijdbewaking:

- 0:22: elk tweetal heeft een idee. Wie nog twijfelt, krijgt van mij het idee dat het dichtst bij hun gesprek ligt.
- 0:30: wisbordvraag van slide 11, ook voor wie nog aan de eisen werkt.
- 0:44: "Leg je pen neer. Schrijf in je logboek wat af is en wat je thuis doet."

Wat ik veel zie, en wat ik dan vraag:

- Een kern met zes eisen: "Welke twee kun je weglaten, en werkt het dan nog?"
- Een eigen idee met plaatjes of geluid: "Hoe ziet het eruit met alleen tekst?" Past het dan niet meer, dan kiest het tweetal uit het menu.
- Functiekaarten waar bij "eruit" overal "print" staat: "Wat kan het hoofdprogramma met die uitkomst doen?" (D1.11)
- Eén leerling schrijft, de ander kijkt: ik geef de ander de pen voor de volgende stap.

**Huiswerk:** het ontwerp afmaken (stap 3 tot en met 6) en bij elke kern-eis een test opschrijven. Havo ongeveer 15 minuten. Vwo ongeveer 20 minuten: vwo schrijft er bij één kern-eis ook een randgeval bij. Wie mijlpaal 1 al heeft, hoeft alleen de tests te doen (5 tot 10 minuten). Typen mag nog niet.

## Afsluiting (exit-ticket)

**Slide 13, 4 minuten.** Vier vragen op een briefje, alleen, naam erop, inleveren bij de deur. Ook wie in een tweetal werkt, schrijft zijn eigen briefje: zo zie ik of beide leerlingen het ontwerp kennen.

1. Schrijf één kern-eis van jullie programma op, met een test erbij. (doel 1, creëren; goed als de eis begint met "Het programma" en de test een invoer en een verwachte uitkomst heeft)
2. Noem één functie uit jullie ontwerp: naam, erin, eruit. (doel 2, creëren)
3. Wat is bij jullie af aan het eind van les 2, en wie typt de eerste functie? (doel 3, plannen)
4. Wat is nog onduidelijk aan de opdracht?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed (begint met "Het programma", test met invoer en uitkomst) … %, eis zonder test … %, anders … %. Vraag 2: eruit is een waarde of "niets" … %, "print" … %, anders … %. Vraag 3: goed … %, anders … %. Is minder dan 80% goed bij vraag 2, dan begin ik de volgende les met één functiekaart op het bord en het verschil tussen `print` en `return`, voordat de tweetallen verder werken. Is minder dan 80% goed bij vraag 1, dan loop ik aan het begin van de volgende les met een voorbeeld na wat een eis testbaar maakt.

Na de les leg ik de briefjes per tweetal naast elkaar. Schrijven twee partners een andere kern of andere functies op, dan begin ik in D1.23 bij dat tweetal. Wie bij vraag 2 "eruit: print" schrijft, bezoek ik in D1.23 tijdens practicum deel 1 met de vraag wat zijn voorlopige versie teruggeeft.

Slide 14 is de vooruitblik: volgende les draait het programma al na tien minuten, met voorlopige versies.

## Differentiatie havo/vwo

- **Havo:** het programma heeft minstens drie eigen functies, gebruikt een lijst of een dictionary, en gebruikt een bestand of een bibliotheek. De kern heeft drie eisen. Bij het ontwerp mag havo het ingevulde blad van de uitleenlijst als voorbeeld naast zich leggen.
- **Vwo:** het programma heeft minstens vier eigen functies, gebruikt een lijst van dictionaries en leest of schrijft een tekstbestand. Vwo plant twee uitbreidingen in plaats van één, en schrijft bij de kern ook een randgeval als test (een lege lijst, een naam die niet voorkomt).
- **Sneller klaar (beide):** bij elke uitbreiding alvast een eis en een test schrijven, en de functiekaart van de functie die daarbij hoort.
- **Meer steun nodig:** kiezen uit de eerste drie ideeën van het menu. Die lijken het meest op programma's uit eerdere lessen (de quiz van D1.19, het cijferrapport van D1.19, de prijskaart van D1.16).

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Kern | kern | Het kleine deel dat je het eerst bouwt en dat al iets nuttigs doet | Toevoegen, tonen en tellen in de uitleenlijst | Een bericht sturen (kan niet met wat we kennen) |
| Eis | eis | Een zin die begint met "Het programma" en die je kunt testen | "Het programma zegt hoeveel spullen één persoon heeft" | "Het moet leuk zijn" |
| Uitbreiding | uitbreiding | Iets wat erbij kan nadat de kern werkt | Bewaren in een bestand | Toevoegen van een spul in de uitleenlijst |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een goed programma begint met alles wat je wilt | Een kern met zes of meer eisen; niets bij de uitbreidingen | Slide 3: wat heb je na één les? | Een eis doorschuiven naar de uitbreidingen is geen verlies | Hypothese |
| De kern is het saaie deel | Het tweetal wil met de highscore of het menu beginnen | Moment 3: wat kun je met alleen deze wens? | Zonder spel is er niets om te bewaren | Hypothese |
| Een eis is een wens ("het moet leuk zijn") | Antwoord A of B bij moment 2 | De toets op slide 7, klik 1: welke invoer geef ik, en wat moet ik dan zien? | Dezelfde toets bij de eigen eis | Hypothese |
| Een eis is een stukje code | "Het programma gebruikt een lijst" | Zeggen dat een eis begint met "Het programma" | Een eis zegt wat de gebruiker merkt (D1.9) | Hypothese |
| Ontwerpen is tijdverlies, typen is werken | "Mogen we al beginnen?" | Op slide 6 zeggen dat mijlpaal 1 het ontwerp is | Zonder mijlpaal 1 begint les 2 niet. D1.19: wie het hoofdprogramma kan schrijven, heeft een ontwerp | Hypothese |
| De gegevens bedenk je tijdens het typen | Leeg vak bij stap 3; functiekaarten met "de gegevens" als parameter | Slide 7, klik 2: één voorbeeld met echte waarden uitschrijven | Eén voorbeeld helemaal uitschrijven, met echte waarden | Hypothese |
| In een tweetal doet de beste het werk | Eén leerling schrijft alles | Op slide 6 de rollen typer en meelezer noemen | Rollen wisselen per stap; de regelvraag gaat over wat de ander typte | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.22` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling: de opdracht, de basiseisen, de beoordeling in het kort, de regels over eigen werk, het menu met ideeën, het ontwerpblad in zes stappen, het planningsblad en het logboek. De leerlingen bewaren het werkblad alle vier de lessen; het wordt met het programma ingeleverd.
- [Antwoorden](antwoorden.md): het ingevulde ontwerp van de uitleenlijst, per idee uit het menu een voorbeeld van een kern en functiekaarten, de criteria voor mijlpaal 1 en voor een eigen idee.
- De lijst met tweetallen, vooraf gemaakt, bij de deur.
- Het blad en de beelden dienen een doel: slide 3 (de zeef met wensen) dient doel 1, het ontwerpblad op slide 7 dient doel 2 en de route op slide 6 dient doel 3.
- Wisbordjes en stiften (bij slide 3 één per tweetal), briefjes voor het exit-ticket, een pen om af te tekenen.
- Geen computers voor de leerlingen. De kaart van `random` en `math` uit D1.21 mag erbij.
- Slide 3 gebruikt het eigen onderdeel `Zeef`, slide 7 het eigen onderdeel `Ontwerpblad`, (beide in `components/`), slide 6 het gedeelde onderdeel `Route` (in `addon/components/`). Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. `Route` staat ook in de mappen van D1.23 tot en met D1.25.
- Deze les toont geen foutmeldingen.
