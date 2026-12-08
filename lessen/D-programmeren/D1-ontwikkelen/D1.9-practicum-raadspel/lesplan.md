# Lesplan D1.9: Practicum, lussen en keuzes in één spel

| | |
| --- | --- |
| **Code** | D1.9 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: herhaling en keuze combineren), A1 (ontwerpen en ontwikkelen: eisen opstellen, een ontwerp maken, in stappen bouwen en testen) |
| **Niveau** | havo en vwo, met een eigen eindpunt: havo tot en met fase 3, vwo tot en met fase 4 (fase 5 is extra) |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.8 Herhalen met for en range |
| **Volgende les** | D1.10 Functies: een stuk code een naam geven |
| **Voorkennis** | `input()` met `int()` (D1.3); `if`, `elif`, `else` en vergelijkingen (D1.5); `and` (D1.6); `while` met een voorwaarde, een lus met invoer, een oneindige lus stoppen (D1.7); kiezen tussen `for` en `while`, een vakje dat vóór de lus een startwaarde krijgt en in de lus groeit (D1.8); een probleem opdelen in stappen (S.2) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **opstellen** (creëren): vóór het typen de eisen van een fase en een plan in gewone woorden opschrijven, en bij een nieuwe uitbreiding een eis formuleren die te testen is. Je laat het zien door per fase het plan op het werkblad in te vullen en in het exit-ticket één eis met een test te schrijven;
2. **bouwen** (toepassen): een `while`-lus en `if`, `elif`, `else` combineren in één werkend programma: een raadspel dat doorgaat tot het getal geraden is en de pogingen telt (vwo: met een grens aan het aantal pogingen). Je laat het zien door een programma dat de tests van de fase doorstaat en dat ik aftrek;
3. **testen** (toepassen): per fase met tests laten zien dat het programma aan de eisen voldoet. Je laat het zien door de testtabel van elke fase in te vullen en bij het aftekenen uit te leggen wat een regel van je eigen programma doet.

Waarom dit ertoe doet: tot nu toe waren de opdrachten los en klein. Een echt programma is groter dan je in één keer kunt overzien. Programmeurs schrijven daarom eerst op wat het moet kunnen, bouwen een klein stuk, testen het en bouwen dan verder. Wie dat nu leert met dertien regels, kan het straks met driehonderd.

De doelen komen op slide 5, nadat de klas het spel heeft gespeeld en zelf heeft opgeschreven wat het programma moet kunnen. De slide toont per doel het werkwoord en het criterium. Het woord "eis" valt pas daarna.

**Dit is een practicum, en de tijdsverdeling wijkt af van het lesmodel.** Bij een aantal punten van de didactiekronde geldt dat ook: de instructie voor het zelfstandig werken staat op slide 11, de opdrachten zijn de fasen, en de feedback komt vooral bij het aftekenen. Er komt geen nieuwe programmeerstof bij: alles wat nodig is, zat in D1.3 tot en met D1.8. Nieuw is de werkwijze (eisen, plan, bouwen, testen) en het samenvoegen. Dat leer je door het te doen. Daarom is de uitleg kort (7 minuten voordoen), is er geen aparte begeleide inoefening op papier, en bouwen de leerlingen 23 minuten zelf. De controle van begrip verdwijnt niet: hij zit in twee wisbordvragen vóór het bouwen, één wisbordvraag halverwege, en in het aftekenen per fase.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over de regel van de lus, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4 | Speelt het eindspel met de klas, laat opschrijven wat het moet kunnen | Raadt, schrijft in tweetallen drie zinnen met "Het programma …" |
| 0:08 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:09 | Voordoen | 6, 7, 8 | Speelt de computer in het schema, schrijft de eisen van fase 1, bouwt fase 1 live en test elke tak | Wijst aan naar welk blokje de computer gaat, kijkt en zegt mee |
| 0:16 | Controle van begrip | 9, 10 | Twee wisbordvragen | Schrijft, steekt op |
| 0:20 | Practicum, deel 1 | 11 | Loopt rond, tekent fasen af | Bouwt fase 1 en 2: plan, code, test |
| 0:32 | Controle van begrip | 12 | Wisbordvraag over de teller | Handen van het toetsenbord, schrijft, steekt op |
| 0:34 | Practicum, deel 2 | 13 | Loopt rond, tekent fasen af | Bouwt verder: havo fase 3, vwo fase 4 of 5 |
| 0:45 | Afsluiting | 14, 15 | Exit-ticket, huiswerk, vooruitblik | Bewaart het programma, vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 6 tot en met 8: 7 minuten (0:09 tot 0:16), met een voorspelling van de klas bij klik 5 van slide 6 en een test na elk stukje code op slide 8.

Optelling: 3 + 5 + 1 + 7 + 4 + 12 + 2 + 11 + 5 = 50 minuten.

Loopt de les uit: sla slide 7 over (de eisen van fase 1 staan op het werkblad, ik lees ze daar voor) en speel op slide 3 één spel in plaats van twee. Kost de start dan nog te veel tijd, dan gaat dat af van practicum deel 2: fase 3 wordt voor havo huiswerk en vwo begint thuis aan fase 4. Sla slide 10 (controle 3), slide 12 (controle 4) en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.7 en D1.8. De speler raadt tot het goed is. Welke regel hoort daarbij?

- A `for i in range(10):`
- B `while gok != geheim:`
- C `if gok != geheim:`
- D `while gok == geheim:`

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B. Je weet niet hoe vaak de speler moet raden, dus `while`. En de voorwaarde zegt wanneer je doorgaat: zolang de gok niet gelijk is aan het geheim.
- Wie A kiest, kiest een vast aantal rondes. Terug naar de regel van D1.8: weet je vooraf hoe vaak?
- Wie C kiest, herhaalt niet: `if` voert het blok één keer uit.
- Wie D kiest, schrijft op wanneer de lus stopt.
- Vervolgvraag, mondeling: "Hoe lees je `!=` hardop?" Is niet gelijk aan.
- Traceervraag, mondeling: "Het geheim is 5 en `gok` is 0. Is `gok != geheim` waar of niet waar? Gaat de lus dan draaien?" Waar, dus ja. Dit heb ik straks nodig bij planvraag c van fase 2. Wie hier fout zit, kan de lus van vandaag nog niet nalopen: ik loop `while gok != geheim:` dan eerst samen na met een paar waarden voor `gok`.
- Ophaalvraag uit een eerdere unit (S.2), mondeling: "In S.2 vond je de fout in het stappenplan van Sam door het zelf regel voor regel uit te voeren. Hoe heet dat bij een programma?" Testen, of nalopen met een spoortabel. Ik geef de beurt willekeurig. Vandaag test je elke fase voordat je verdergaat.

Met deze regel hebben de leerlingen het moeilijkste stuk van fase 2 al in handen. Dat is de bedoeling: het practicum gaat over het samenvoegen, niet over het bedenken van deze regel.

Als het exit-ticket van D1.8 (vraag 4) slecht ging, of als stap 5 van D1.8 (de regel voor `for` of `while`) daar door tijdnood is vervallen, neem ik hier een minuut extra en haal ik die van het voordoen af door slide 7 korter te doen. Ik zeg dan de regel erbij: weet je vooraf hoe vaak, dan `for`; moet het doorgaan tot er iets gebeurt, dan `while`.

## Uitleg in kleine stappen

Er komt geen nieuwe programmeerstof bij. De nieuwe ideeën gaan over de werkwijze.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Je kunt opschrijven wat een programma moet kunnen voordat er code is (zelf ontdekt). Dat heet een eis | Geen onderscheid tussen soorten eisen (P.2) |
| 1 | 6 | Een plan in een plaatje: wat doet de computer één keer, en wat steeds opnieuw | Geen officiële symbolen van een stroomschema |
| 2 | 7, 8 | Klein beginnen: fase 1 heeft geen lus. Elke eis wordt een stukje code, en elk stukje test je meteen | Hoe `import` en `random` werken (D1.21): die twee regels zijn een cadeau |
| 3 | 11 tot en met 13 | Per fase: plan, bouwen, testen, aftekenen. Een test heeft een invoer en een verwachte uitkomst | Geen functies, geen `break`, geen invoercontrole |

**Verbinding:** op slide 8 koppel ik elk stuk code aan een eis van slide 7 en aan een blokje van het schema van slide 6 (van weergave naar weergave): de eis, het blokje en de regel zijn drie weergaven van hetzelfde.

Bewust niet in deze les:

- **`def`.** Functies komen in D1.10. Het spel blijft één stuk code van boven naar beneden. Dat het bij fase 5 onoverzichtelijk wordt, is de opstap naar de volgende les.
- **De halveertactiek.** Ik leer niet hoe je slim raadt. Wie het merkt (de denkvraag bij fase 4), krijgt een compliment en de mededeling dat het terugkomt. In B1.3 draaien we het spel om en raadt de computer.
- **Foute invoer.** Wie letters typt, krijgt een ValueError. Dat mag vandaag.

**Ontdekken (slide 3 en 4, 5 minuten).**

1. Slide 3. Ik start het eindspel (fase 3) op het grote scherm, met de code uit beeld. De klas raadt, ik typ. Eén spel, hooguit twee. Ik zeg niets over tactiek.
2. Slide 4. "Dit spel ga je bouwen. Wat moet het programma allemaal kunnen? Schrijf met je buur drie dingen op. Begin elke zin met: Het programma …" Eén wisbordje per tweetal, anderhalve minuut.
3. Bordjes omhoog. Ik schrijf op het bord wat ik zie: kiest een getal, vraagt een gok, zegt hoger of lager, gaat door tot het goed is, telt de pogingen.
4. Ik vraag door: "Wat doet het programma maar één keer? Wat doet het steeds opnieuw?"
5. Nu pas de naam: wat op het bord staat, zijn eisen. Een eis zegt wat het programma moet kunnen, niet hoe de code eruitziet. Ik zet een streep in de lijst: boven de streep is fase 1, eronder fase 2 en 3.

Vragen die helpen: "Hoe weet de speler of hij warm zit?", "Wanneer is het spel afgelopen?"

## Voordoen (hardop denken)

Het voordoen gaat over de volgorde: eerst het plan, dan de eisen van één kleine fase, dan pas code, en na elk stukje testen.

**Slide 6, 2 minuten. Het plan in een plaatje.** Ik speel de computer in het schema. Het geheime getal is 37, de speler gokt 50, 25 en 37.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Wat doe ik als eerste? Ik kies een getal: 37. Dat doe ik één keer." |
| 2 | "Ik vraag een gok. De speler zegt 50." |
| 3 | "Ik vergelijk. 50 is groter dan 37." |
| 4 | "De gok is te hoog, dus het geheim is lager. Ik zeg Lager." |
| 5 | Eerst vragen: "Naar welk blokje ga ik nu?" Dan klikken. "Niet helemaal naar boven: dan zou ik een nieuw getal kiezen. Ik ga terug naar Vraag een gok. Deze pijl is de lus." De klas let op waar de pijl terugkomt. Een leerling verklaart waarom hij niet naar het begin gaat. |
| 6, 7 | "25 is kleiner dan 37. Ik zeg Hoger." |
| 8 | "Weer terug langs de pijl. Dezelfde blokjes, een nieuwe gok: 37." |
| 9, 10 | "Gelijk. Ik zeg Goed geraden, en nu ga ik niet terug. Drie gokken, één geheim getal." |

**Slide 7, 1 minuut. De eisen van fase 1.** "Ik ga dit niet in één keer bouwen. Ik begin met het kleinste stuk dat al iets doet: geen lus, geen teller, één gok. Wat moet dat stuk kunnen?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "De computer kiest een geheim getal. Van 1 tot en met 100. Daar krijg je een regel voor." |
| 2 | "De speler doet één gok. Dat is input. En ik wil ermee vergelijken, dus het moet een getal worden: int." |
| 3 | "Het programma zegt Lager, Hoger of Goed. Drie mogelijkheden: if, elif, else. Ik spreek af: Lager betekent dat het geheim lager is dan de gok." |

"En hoe weet ik straks of het klopt? Ik weet het geheime getal niet. Dus tijdens het bouwen laat ik het printen. Dat noem ik de spiekregel."

**Slide 8, 4 minuten. Fase 1 bouwen.** Ik typ live in de editor. De slide is het spiekbriefje: na elk stukje klik ik, zodat de klas ziet waar ik ben. Na elk stukje voer ik het programma uit.

| Klik | Regels | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 tot en met 3 | "Eis 1. Deze twee regels krijg je cadeau. randint kiest een heel getal van 1 tot en met 100, en beide grenzen doen mee. Ik zet de spiekregel eronder en voer uit. Nog een keer. Steeds een ander getal: eis 1 werkt." |
| 2 | 4 | "Eis 2. Ik vraag een gok. input geeft tekst, dat weet ik uit D1.3, dus ik zet er int omheen. Uitvoeren: hij vraagt iets en stopt. Goed." |
| 3 | 5 en 6 | "Eis 3. Ik begin met één geval. Als de gok groter is dan het geheim, zit het geheim lager. Uitvoeren. Het spiekgetal is … dus ik typ iets wat hoger is. Er staat Lager. Klopt." |
| 4 | 7 en 8 | "Tweede geval: de gok is te laag. elif. Uitvoeren met een gok onder het spiekgetal: Hoger." |
| 5 | 9 en 10 | "Wat blijft er over als de gok niet te hoog en niet te laag is? Dan is hij goed. Daar hoef ik geen vraag voor te stellen: else. Uitvoeren met het spiekgetal zelf: Goed geraden." |

"Drie tests, voor elke tak één. Nu weet ik zeker dat fase 1 werkt, en ik bewaar hem. Als fase 2 straks stukgaat, weet ik dat de fout in het nieuwe stuk zit."

Ik typ de code regel voor regel en zeg bij elke uitvoering de waarden hardop ("het spiekgetal is 18, ik typ 50, 50 is groter dan 18, dus Lager"). Haken leerlingen af (ze zeggen na een test niet meer mee welke tak draait, of typen al door), dan stop ik, zet ik slide 8 terug op het stuk waar het misging en laat ik een leerling vertellen welke tak nu draait.

De regel met `while` doe ik niet voor. Die stond op slide 2, en het plan voor fase 2 controleer ik op slide 10.

## Begeleide inoefening en controle van begrip

Vier controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag op slide 2. Daarbovenop komt het aftekenen: elke leerling beantwoordt per fase één vraag aan mij. Bij moment 2 tot en met 4 ga ik pas verder als ongeveer 80% het goed heeft. Bij elke wisbordvraag antwoordt iedereen tegelijk. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, voordat het bouwen begint.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 4 | Drie dingen die het programma moet kunnen (per tweetal) | Zinnen die zeggen wat, niet hoe | 1 | Niets: de zinnen zijn het begin van de eisen |
| 2 | 9 | Geheim 37, gok 50. Wat zegt het programma? | B (Lager) | 2 | Slide 8 terug, de drie tests hardop herhalen |
| 3 | 10 | Fase 2: welke regels komen in de lus? | C (4 tot en met 10) | 2 | Terug naar slide 6, klik 5. Niet starten met bouwen voor dit goed gaat |
| 4 | 12 | Fase 3: waar zet je `pogingen = 0`? | A (boven de lus) | 2 | Spoortabel op het bord met de kolommen `gok` en `pogingen`, twee rondes |
| Aftekenen | 11, 13 | Per fase: de tests laten zien en één vraag beantwoorden | Zie de antwoorden | 2, 3 | De fase wordt niet afgetekend. De leerling zoekt het uit en komt terug |

**Ik doe, wij doen, jij doet in dit practicum.** Fase 1 doe ik voor (slide 8), en de leerlingen bouwen hem daarna zelf na: dat is het "wij"-deel, met mijn voorbeeld vers in het hoofd en slide 8 als vangnet. Het plan van fase 2 maken we samen op slide 10, de code schrijft de leerling alleen. Vanaf fase 3 doet de leerling ook het plan zelf, en vanaf fase 4 schrijft hij de eisen zelf.

**Het aftekenen.** De leerling steekt zijn hand op als een fase klaar is. Ik kom langs en doe drie dingen:

1. Ik kijk of het plan op het werkblad is ingevuld. Leeg plan: niet aftekenen, eerst invullen.
2. De leerling voert de tests van het werkblad uit terwijl ik kijk.
3. Ik stel één vraag over zijn eigen code.

| Fase | Aftekenvraag | Goed antwoord |
| --- | --- | --- |
| 1 | Wat gebeurt er als je `int()` weghaalt? | TypeError: tekst kun je niet met een getal vergelijken |
| 2 | Waarom staat de regel met `randint` niet in de lus? | Dan kiest de computer elke ronde een nieuw getal |
| 3 | Wat zegt je programma als `pogingen = 0` bovenaan in de lus staat? | Altijd 1 poging |
| 4 | Wat gebeurt er als de speler bij de zevende poging goed raadt? | Hij wint; de leerling laat de test zien |
| 5 | Welke regels moesten mee de buitenste lus in? | Het kiezen van het geheim en de twee startwaarden |

Met dertig leerlingen en twee of drie fasen per leerling kan ik niet alles zelf aftekenen. Daarom: fase 1 mag een buur aftekenen die zelf fase 1 afgetekend heeft (door mij). Fase 2 en hoger teken ik zelf af. Wat ik in de les niet haal, teken ik af in D1.10 tijdens het zelfstandig werken (daar 0:34 tot 0:46); het begin van D1.10 heeft daar geen ruimte voor.

Wat de foute antwoorden betekenen:

- Moment 2, antwoord A (Hoger): de leerling leest de melding als oordeel over de gok ("je zit hoger"). Ik herhaal de afspraak: de melding zegt waar het geheim zit.
- Moment 2, antwoord D (niets): de leerling denkt dat er pas iets gebeurt als er een lus is.
- Moment 3, antwoord A (3 tot en met 10): elke ronde een nieuw geheim. Het spel is dan niet te winnen.
- Moment 3, antwoord B (alleen 4): er wordt wel opnieuw gevraagd, maar de speler krijgt geen aanwijzing.
- Moment 3, antwoord D (5 tot en met 10): de gok verandert nooit. Dat is de oneindige lus van D1.7.
- Moment 4, antwoord B (in de lus, bovenaan): de teller begint elke ronde opnieuw, het programma zegt altijd 1. Dit is dezelfde fout als `totaal = 0` in het blok (D1.8, werkblad 4d).
- Moment 4, antwoord C (in de lus, onderaan): hetzelfde idee, maar het loopt eerder mis. In de eerste ronde komt `pogingen = pogingen + 1` vóór de regel die het vakje maakt: een NameError.
- Moment 4, antwoord D (onder de lus): het vakje bestaat pas als het spel voorbij is. `pogingen = pogingen + 1` geeft dan een NameError.

## Zelfstandig werken

**Slide 11 en 13, samen 23 minuten**, met de wisbordvraag van slide 12 ertussen. Begin pas als moment 3 goed ging. Ging het niet goed, ga dan terug naar slide 6, klik 5, voordat iemand typt. Wie daarna nog onder de balk zit, bouwt fase 1 de eerste minuten met mij, met slide 8 erbij.

De instructie telt mee in de 23 minuten en staat ook op slide 11:

- Wat: fase 1, 2 en 3 van het werkblad. Vwo gaat daarna door met fase 4 en 5, havo met fase 4 als extra (slide 13).
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond. Wie in een tweetal wil werken, zie onder de tabel.
- Hoe lang: twaalf minuten voor slide 11, en elf minuten voor slide 13, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik teken elke fase af bij je tafel. Wat niet af is, is huiswerk.
- Klaar: laat de fase aftekenen en ga door met de volgende fase of met de extra opdrachten.

| Fase | Soort | Inhoud | Havo | Vwo | Richttijd |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Eén gok: Lager, Hoger of Goed | in de les | in de les | 6 minuten (overtypen van wat is voorgedaan, drie tests) |
| 2 | verdieping | Raden tot het goed is | in de les | in de les | 6 minuten |
| 3 | verdieping | De pogingen tellen | in de les, anders huiswerk | in de les | 4 minuten |
| 4 | synthese | Hoogstens zeven pogingen, eigen eisen en tests | extra | in de les beginnen, thuis afmaken | 12 minuten |
| 5 | synthese | Nog een keer spelen | extra | extra, of thuis | 8 minuten |
| Extra | synthese | Gok buiten de grenzen, enkelvoud, niveaus | extra | extra | |
| Terugblik | verdieping | Twee vragen over testen in fasen | huiswerk | huiswerk | |

Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij het plan vraag ik "Wat is je volgende stap?", bij een test "Hoe controleer je dat?".

Haalbaarheid: fase 1 tot en met 3 is samen 16 minuten voor een leerling die doorwerkt. Er zijn 23 minuten. Havo haalt fase 3 dus in de les, met ruimte voor een fout. Vwo is na ongeveer 14 minuten bij fase 4 en heeft daar nog 9 minuten voor. Fase 4 kost meer dan de vorige fasen, omdat de leerling de eisen en de tests zelf schrijft: reken op 12 minuten. Afmaken is huiswerk; fase 5 is extra.

Tijdbewaking:

- 0:26: wie fase 1 nog niet af heeft, help ik eerst. Zo nodig zet ik slide 8 terug voor die leerlingen.
- 0:32: wisbordvraag van slide 12, ook voor wie nog in fase 2 zit. Het antwoord is het plan van fase 3.
- 0:43: "Bewaar je programma. Schrijf op je werkblad tot welke fase je bent gekomen."

Wat ik veel zie, en wat ik dan vraag:

- NameError in fase 2 (`gok` bestaat nog niet): "Welke regel wordt uitgevoerd vlak voor de fout? Wat zit er dan in gok?" (planvraag c)
- Een oneindige lus in fase 2: "Stop hem. Welke regel moet gok veranderen? Staat die in het blok?"
- De teller in de verkeerde tak in fase 3: "Speel het na met een spoortabel: gok 50, gok 25, gok goed. Wat zit er dan in pogingen?"
- Leerlingen die de spiekregel vergeten en eindeloos raden om te testen: "Hoe weet je nu of Lager klopt?"

Ik geef geen code. Ik wijs naar het plan op het werkblad of stel een vraag.

Wie in tweetallen wil werken, mag dat aan één computer, met de afspraak: wie niet typt, leest het plan voor en bedenkt de test. Per fase wisselen. Bij het aftekenen kies ik wie de vraag beantwoordt.

## Afsluiting (exit-ticket)

**Slide 14, 5 minuten.** Eerst bewaren. Dan vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Een nieuwe fase: het programma zegt `Warm` bij een bijna goede gok. Schrijf één eis en één test op. (doel 1, opstellen; voorbeeld: "Zit de gok minder dan 5 naast het geheim, dan zegt het programma Warm." Test: geheim 37, gok 40, verwacht Warm)
2. Waarom staat de regel met `randint` niet in de lus? (doel 2, bouwen; antwoord: dan kiest de computer elke ronde een nieuw getal)
3. Welke fase is afgetekend? (doel 2 en 3, bouwen en testen)
4. Wat snap je nog niet helemaal?

Bij vraag 1 let ik op twee dingen: kun je de eis testen (er staat een getal in, niet "bijna"), en heeft de test een invoer én een verwachte uitkomst.

Huiswerk: het spel afmaken tot en met de eigen fase (havo 3, vwo 4), en de terugblik onderaan het werkblad. Dat is voor havo ongeveer 15 minuten (5 minuten als fase 3 in de les is afgetekend) en voor vwo ongeveer 25 minuten. Fase 5 en de extra's zijn vrijwillig. Inleveren: het programma en het werkblad. Het beoordelingsmodel staat in de antwoorden.

Na de les noteer ik per antwoord het percentage. Vraag 1: eis te testen met een test met invoer en verwachte uitkomst … %, eis zonder test … %, eis die niet te testen is ("bijna goed") … %. Vraag 2: nieuw getal elke ronde … %, anders … %. Vraag 3: fase 3 of hoger … %, fase 2 … %, fase 1 of niets … %. Wie fase 2 niet heeft gehaald, krijgt de oplossing van fase 2 mee met de opdracht er thuis een spoortabel bij te maken (geheim 37, gokken 50, 25 en 37). In D1.10 is aan het begin geen ruimte; ik loop daar tijdens het zelfstandig werken eerst bij deze leerlingen langs en teken dan ook de programma's af die ik in de les niet haalde. D1.10 bouwt niet verder op het spel, dus niemand loopt daar vast op een onaf raadspel. Is minder dan 80% goed bij vraag 1, dan neem ik de eis en de test van de beste leerling klassikaal door op het bord, als ik de programma's aftrek.

Slide 15 is de vooruitblik: het programma is één lang stuk code geworden. Volgende les geef je een stuk code een naam.

## Differentiatie havo/vwo

- **Havo:** het doel is fase 3: een spel dat doorgaat tot het goed is en de pogingen telt. De eisen staan op het werkblad, het plan maakt de leerling aan de hand van gerichte vragen. Een eigen eis formuleren doet havo één keer, in het exit-ticket.
- **Vwo:** het doel is fase 4. Fase 5 is extra, voor wie doorwerkt. Vanaf fase 4 schrijft de leerling de eisen en de tests zelf, met een randgeval (winnen bij de zevende poging). De voorwaarde van de lus krijgt twee delen met `and`, en na de lus moet de leerling uitzoeken waarom de lus gestopt is. Fase 5 is een lus in een lus, waar D1.8 (opdracht 7) een voorproefje van gaf.
- **Sneller klaar (beide):** de extra's: een gok buiten de grenzen telt niet, enkelvoud bij één poging, niveaus.
- **Meer steun nodig:** fase 1 is voorgedaan en mag worden nagebouwd met slide 8 erbij. Het schema op het werkblad is het plan voor fase 2. Wie vastloopt, speelt zijn eigen programma na in een spoortabel met de kolommen `gok` en `pogingen`.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Eis | eis | Een zin die zegt wat het programma moet kunnen, zodat je het kunt testen | "Het programma zegt Lager als de gok groter is dan het geheim" | `while gok != geheim` |
| Plan | plan | In gewone woorden opschrijven wat je gaat bouwen, voordat je typt | "Herhaal zolang de gok niet gelijk is aan het geheim" | De code zelf |
| Fase | fase | Een klein stuk van het spel dat je bouwt, test en laat aftekenen | Fase 1: één gok | Het hele spel in één keer |
| Test | test | Een invoer met de uitkomst die je verwacht | Geheim 18, gok 50, verwacht `Lager` | "Ik heb het gespeeld en het werkte" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Alles wat bij het spel hoort, moet in de lus | Antwoord A bij moment 3; `randint` in het blok | Slide 6 laten voorspellen: waar gaat de pijl naartoe? | Slide 6: wat doe ik één keer, wat steeds opnieuw? | Hypothese |
| Een vakje hoeft pas te bestaan als je het vult | NameError bij `while gok != geheim:` | Planvraag 2c voor het typen laten beantwoorden | Planvraag 2c: de vraag wordt al vóór de eerste gok gesteld | Hypothese |
| De voorwaarde zegt wanneer de lus stopt | `while gok == geheim:`; antwoord D op slide 2 | De regel op slide 2 hardop laten lezen | Hardop lezen: "zolang … ga ik door" | Hypothese |
| "Lager" betekent dat mijn gok te laag is | Antwoord A bij moment 2; takken omgedraaid | De afspraak vooraf zeggen (slide 7) | De afspraak op het werkblad: de melding zegt waar het geheim zit | Hypothese |
| Als het één keer werkt, werkt het | Test alleen de goede gok, of speelt zonder spiekregel | De testtabel invullen voor het aftekenen | De testtabel: voor elke tak één test | Hypothese |
| De teller hoort bij de goede gok | `pogingen + 1` staat in de `else` | Planvraag 3b voor het typen | Spoortabel met drie gokken | Hypothese |
| `and` en `or` maken hier niets uit (fase 4) | Na een goede gok vraagt het spel door | Planvraag 4a voor het typen | Lees de voorwaarde hardop voor de situatie "geraden bij poging 3" | Hypothese |
| Eerst alles typen, dan testen gaat sneller | Slaat fasen over, tientallen regels zonder één keer uitvoeren | Per fase aftekenen vereisen | Niet aftekenen zonder de tests van elke fase; terugblik vraag b | Hypothese |
| Een eis is een stukje code | Schrijft "while gok != geheim" als eis | Het voorbeeld van slide 7 laten zien | Een eis begint met "Het programma …" en zegt wat de speler merkt | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.9` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling: de opdracht in fasen met eisen, planvragen, testtabellen en ruimte om af te tekenen.
- [Antwoorden](antwoorden.md): een werkende oplossing per fase met testspel, de aftekenvragen, veelgemaakte fouten en het beoordelingsmodel.
- Een computer met Python per leerling (bijvoorbeeld Thonny), of per tweetal. Controleer vooraf dat leerlingen een bestand kunnen bewaren.
- Het eindspel (oplossing van fase 3) klaar in de editor op het grote scherm, voor slide 3. Doel 1: de klas ontdekt aan het spel wat het programma moet kunnen.
- Wisbordjes en stiften, briefjes voor het exit-ticket, een pen om af te tekenen.
- De spiekregel (`print("Spiek:", geheim)`) dient doel 3: je kunt alleen testen als je het geheime getal ziet.
- Slide 6 hangt aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. Het schema is het onderdeel `components/Spelverloop.vue`.
