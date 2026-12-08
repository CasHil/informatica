# Lesplan D1.19: Een groot probleem opdelen

| | |
| --- | --- |
| **Code** | D1.19 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal, met abstractie en zo gestructureerd dat anderen ze kunnen begrijpen: een programma opbouwen uit functies), A1 (ontwerpen en ontwikkelen: een ontwerp maken, in stappen bouwen en testen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.18 Bestanden lezen en schrijven |
| **Volgende les** | D1.20 Leesbare code: namen, commentaar, opbouw |
| **Voorkennis** | functies definiëren en aanroepen (D1.10); parameters, argumenten, `return`, `print` tegenover `return` en `None` (D1.11); een functie krijgt zijn gegevens via parameters en geeft zijn uitkomst terug, die je bij de aanroep opvangt (D1.12); eisen, bouwen in fasen, een test heeft een invoer en een verwachte uitkomst (D1.9); `NameError` (D1.2). een lijst maken en `len()` (D1.13); met `for cijfer in cijfers:` door een lijst lopen, een totaal uitrekenen en tellen met een `if` in de lus (D1.14). Alleen in het voorbeeld op de slides en in de extra opdrachten: een lijst van dictionaries (D1.16, D1.17) en een tekst als rij tekens (D1.15) |

**Aansluiting op D1.13 tot en met D1.18.** Er komt in deze les geen nieuwe Python bij; alles wat de leerling typt, is in die lessen geoefend. De lus in `gemiddelde` en het tellen in `tel_onvoldoendes` (opdracht 2) zijn het recept van D1.14: één keer langs alle elementen, met een vakje dat vóór de lus klaarstaat. In D1.14 hebben de leerlingen het gemiddelde en de onvoldoendes al eens uitgerekend (vwo ook als functie `gemiddelde`, opdracht 5 van dat werkblad). Dat is de bedoeling: de code is bekend, zodat de aandacht naar de werkwijze gaat. Het voorbeeld op de slides en opdracht 6 gebruiken een lijst van dictionaries met `vraag["tekst"]`, zoals in D1.17; daar heet één dictionary in de lijst een kaart en loopt de lus met `for vraag in vragen:` over de lijst. Opdracht 4e en 4f (extra) gebruiken `len()` op een tekst en een lus over de tekens (D1.15). Het woord `in` voor "zit dit teken in deze tekst" stond in D1.15 alleen in een extra opdracht; daarom staat het in 4f als tip uitgeschreven. Bestanden (D1.18) komen niet voor.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een probleem in gewone woorden **opdelen** in drie of vier deeltaken, en een deeltaak die nog te groot is verder opdelen (analyseren). Je laat het zien door voor een nieuw probleem de deeltaken op te schrijven, elk met een werkwoord;
2. bij een deeltaak een functiekaart **maken**: de naam van de functie, wat erin gaat (parameters) en wat eruit komt (`return`) (toepassen). Je laat het zien door die drie dingen op te schrijven;
3. **uitleggen** waarom je van boven naar beneden bouwt: eerst het hoofdprogramma met aanroepen, dan voor elke functie een voorlopige versie, en daarna de functies één voor één afmaken en los testen (begrijpen). Je laat het zien door op te schrijven waarom een functie eerst een voorlopige versie krijgt.

Waarom dit ertoe doet: vanaf D1.22 bouwen de leerlingen vier lessen lang een eigen programma. Dat is te groot om in één keer te overzien. Wie kan opdelen, weet op elk moment wat de volgende kleine stap is, en heeft een programma dat vanaf de eerste minuut draait.

De doelen komen op slide 6, nadat de klas de quiz zelf heeft opgedeeld. Het woord "deeltaak" valt pas daarna.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over het opvangen van een uitkomst, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Geeft de opdracht "bouw een quiz", verzamelt klussen, laat de boom groeien | Schrijft in tweetallen klussen op, wijst de te grote klus aan |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en controle 1 | 7, 8 | Maakt van elke deeltaak een functiekaart, wisbordvraag | Zegt wat erin en eruit gaat, schrijft, steekt op |
| 0:16 | Uitleg stap 2 en voordoen | 9 | Schrijft het hoofdprogramma eerst, geeft voorlopige versies | Voorspelt wat er gebeurt bij uitvoeren |
| 0:21 | Controle 2 | 10 | Wisbordvraag | Schrijft, steekt op |
| 0:23 | Uitleg stap 3 en voordoen | 11 | Maakt één functie af en test hem los | Zegt wat er nog voorlopig is |
| 0:27 | Controle 3 | 12 | Wisbordvraag | Schrijft, steekt op |
| 0:28 | Begeleide inoefening en controle 4 | 13 | Eerste deeltaak op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, op de computer |
| 0:46 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 8 + 1 + 4 + 5 + 2 + 4 + 1 + 6 + 12 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is 5 minuten (slide 9, met een voorspelling erin). Daarna volgt controlemoment 2.

Loopt de les uit: op slide 11 sla ik klik 3 over (het los testen van `stel_vraag`) en klik ik door naar het eindbeeld. Scheelt dat te weinig, dan kort ik het zelfstandig werken in en wordt opdracht 2c huiswerk. Controle 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.11 en D1.12: welke regel bewaart wat de functie `korting` teruggeeft? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op. Dit is een traceervraag: wie hier fout zit, is nog niet klaar om functies te laten samenwerken.

- Goed antwoord: B (`nieuw = korting(20)`).
- Wie A kiest, roept de functie aan en gooit de uitkomst weg. Dat is de fout die ik vandaag in elk hoofdprogramma kan verwachten.
- Wie C kiest, draait de toekenning om. Eerst rechts uitrekenen, dan links bewaren (D1.2).
- Wie D kiest, vergeet de haakjes en het argument.

Ik haal dit op omdat een programma uit meerdere functies bestaat uit dit soort regels: de ene functie geeft iets terug, de volgende gaat ermee verder. Mijn brugzin: "Vandaag bouwen we een programma uit meerdere functies. Deze regel heb je dan steeds nodig."

Tweede vraag, mondeling, uit S.2 (een eerdere unit): "Wat deed je in S.2 voordat je het stappenplan voor de robot schreef?" Je splitste het probleem in stukken: eerst omhoog naar rij 4, dan draaien, dan naar kolom D. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Vandaag doen we hetzelfde met een programma.

Daarna de quiz (slide 3). Die haalt voorkennis van buiten school op (iedereen kent een quiz) en uit D1.9: toen schreven de leerlingen eisen op voordat er code was.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet. Er komt geen nieuwe Python bij: de nieuwe ideeën gaan over de werkwijze.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een groot probleem hak je in kleinere stukken, tot elk stuk te doen is (zelf ontdekt) | Nog geen functies, geen code |
| 1 | 7 | Bij elke deeltaak hoort een functie met een kaart: naam, erin, eruit | Geen code van de functie zelf |
| 2 | 9 | Eerst het hoofdprogramma; elke functie krijgt een voorlopige versie, zodat het programma meteen draait | Geen `pass`: een voorlopige versie geeft altijd iets terug |
| 3 | 11 | Eén functie tegelijk afmaken en los testen | Geen testprogramma's of `assert` (D2) |

**Verbinding:** op slide 5 verbind ik opdelen met S.2, waar de klas de route van de robot splitste, en met D1.9 (bouwen in fasen). Op slide 9 verbind ik de boom van slide 4 met het hoofdprogramma: elke deeltaak wordt één regel.

**Demo's (slide 4, 9 en 11).** De klas voorspelt eerst. Op slide 4 let ze op de verschillen met haar eigen bordje, op slide 9 op de melding die Python geeft als het programma nu draait, op slide 11 op wat er nog voorlopig is. Daarna verklaart een leerling het resultaat in eigen woorden: waarom de boom verder groeit, waarom er een `NameError` komt, waarom het programma na de voorlopige versies wel draait.

Bewust niet in deze les:

- **De stapel kaders.** `speel_quiz` roept `stel_vraag` aan. In D1.12 heeft alleen vwo gezien hoe dat met kaders gaat. Ik zeg vandaag één zin: "Een functie mag een andere functie gebruiken, net zoals hij `print` gebruikt." Ik speel het niet na met kaders.
- **Hoe je een opdeling beoordeelt.** Er is niet één goede opdeling. Ik geef één vuistregel (hieronder); vwo denkt er in opdracht 5 verder over na.
- **Namen kiezen en commentaar.** Dat is D1.20. Vandaag zeg ik alleen: een functie doet iets, dus de naam begint met een werkwoord.
- **Stroomschema's en andere ontwerpnotaties** (P.3).

De vuistregel die D1.10 heeft beloofd ("wanneer wordt iets een functie?") geef ik bij stap 1: een deeltaak wordt een functie als hij één ding doet en je hem los kunt testen. Heb je het woord "en" nodig om te zeggen wat hij doet, dan deel je hem verder op. Is een deeltaak maar een of twee regels en gebruik je hem één keer, dan mag hij in het hoofdprogramma blijven.

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3 (4 minuten). "Stel, je moet dit programma maken: een quiz die drie vragen stelt, de score telt en een oordeel geeft. Het is te groot om in één keer te typen. Welke klussen moet het programma doen? Schrijf er hoogstens vier op. Elke klus begint met een werkwoord." Eén wisbordje per tweetal, twee minuten. Daarna bordjes omhoog. Ik schrijf op het bord wat ik zie.
2. Ik vraag door: "Welke klus kun je bouwen zonder dat de rest af is?" en "Welke klus is zelf nog groot?"
3. Slide 4 (4 minuten). Mijn opdeling, als boom. Klik 1: drie klussen. Ik vergelijk met het bord en zeg dat verschillen goed zijn. Klik 2: één klus licht op. "Kun je deze in een paar regels bouwen?" De klas antwoordt. Klik 3: de klus is verder opgedeeld.
4. Nog op slide 4: een leerling zegt in eigen woorden wat we steeds hebben gedaan. Daarna pas slide 5 met de zin "Een groot probleem is een paar kleine problemen", en de namen: opdelen, deeltaak.

Ik zeg tot slide 5 niets over functies. Vragen die helpen: "Wat moet er eerst af zijn voor je dit kunt testen?", "Welk stukje komt steeds terug?"

## Voordoen (hardop denken)

Ik loop de regels van het hoofdprogramma één voor één na en noem de waarden hardop ("score is nu 0"). Haakt een leerling af (kan niet zeggen wat erin en eruit gaat), dan ga ik terug naar de boom van slide 7 en lees ik bij één deeltaak de kaart en de bijbehorende regel voor.

**Slide 7, 3 minuten. Van deeltaak naar functiekaart.** De boom staat er nog. Ik denk hardop bij twee klikken:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Elke deeltaak wordt een functie. Een functie doet iets, dus ik begin de naam met een werkwoord: speel, stel, geef. En 'toon de uitslag'? Dat is twee keer `print`. Zo klein, dat laat ik in het hoofdprogramma." |
| 2 | "Voor ik code schrijf, vraag ik bij elke functie twee dingen. Wat heeft hij nodig? Dat gaat erin, via de parameters. Wat levert hij op? Dat komt eruit, met `return`. Bij `stel_vraag`: er gaat één vraag in. Eruit komt `True` of `False`: goed of fout." |

Daarna de vuistregel en de zin over functies die functies gebruiken.

**Slide 9, 5 minuten. Eerst het hoofdprogramma.** Ik zeg vooraf: "Ik begin niet bij de moeilijkste functie. Ik begin bovenaan."

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik lees mijn boom van links naar rechts en schrijf voor elke deeltaak één regel. Stel alle vragen: daar komt de score uit, die vang ik op in een vakje. Bepaal het oordeel: daar gaan de score en het aantal vragen in, en er komt een tekst uit. Dan twee keer `print`. Ik doe alsof de functies al bestaan." |
| 1 | Eerst vragen: "Wat gebeurt er als ik dit nu uitvoer?" Dan klikken. "Een `NameError` op regel 2. Python kent `speel_quiz` niet. Logisch: ik heb hem nog niet gemaakt." |
| 2 | "Ik geef elke functie een voorlopige versie. De goede naam, de goede parameters, en één regel die iets teruggeeft van de goede soort. Uit `speel_quiz` komt een getal: ik geef 0 terug. Uit `geef_oordeel` komt een tekst: ik geef 'nog niet af' terug." Dan: "Kijk naar het scherm. Het programma draait. Het doet nog niets nuttigs, maar het geraamte staat. Vanaf nu werkt mijn programma altijd." |

**Slide 11, 4 minuten. Eén functie tegelijk.**

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik begin met `geef_oordeel`. Waarom die? Ik kan hem testen zonder de rest. Ik roep hem zelf aan met getallen waarvan ik de uitkomst al weet. Drie van de drie: dat moet 'Alles goed!' zijn. Twee van de drie: 'Voldoende'. Nul: 'Nog even oefenen'. Klopt alle drie." |
| 2 | "Nu het hele programma weer. De score is nog de voorlopige 0, maar het oordeel is nu echt. Het programma werkte, en het werkt nog steeds." |
| 3 | "Dan `stel_vraag`. Ik test hem met de eerste vraag en typ het goede antwoord. Er komt `True` uit. Ik probeer ook een fout antwoord: dan moet het `False` zijn." |
| 4 | Eerst vragen: "Wat is er nog voorlopig?" Dan klikken. "`speel_quiz` is de lus die `stel_vraag` gebruikt en de punten telt. Nu is alles echt. Twee goed, één fout: 'Voldoende'." |

Slotzin: "Gaat er iets mis, dan weet ik waar ik moet zoeken: in de functie die ik het laatst heb veranderd."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Na een vraag wacht ik minstens drie seconden en bij een mondelinge vraag kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, voordat het zelfstandig werken begint.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | `geef_oordeel` maakt van je score een zin. Wat gaat erin? | A (de score en het aantal vragen) | 2 | Terug naar slide 7, de kaart van `geef_oordeel` samen lezen |
| 2 | 10 | `geef_oordeel` moet een tekst teruggeven. Welke voorlopige versie klopt? | A (`return "nog niet af"`) | 3 | Versie B intypen en uitvoeren: de klas ziet `None` |
| 3 | 12 | Het geraamte draait. Wat doe je nu? | B (één functie afmaken en los testen) | 3 | Slide 11, klik 1 en 2 opnieuw |
| 4 | 13 | Werkblad opdracht 1: eerst de drie deeltaken op het bordje, daarna de regel die `gemiddelde` aanroept | drie deeltaken met elk één werkwoord; `gem = gemiddelde(cijfers)` | 1, 2, 3 | 1c samen op het bord; het zelfstandig werken begint met mijn hoofdprogramma |

**Begeleide inoefening (slide 13, 6 minuten), werkblad opdracht 1.** Het cijferrapport van Sam: het gemiddelde, het aantal onvoldoendes, en of Sam over is.

- 1a, de boom: de eerste deeltaak ("reken het gemiddelde uit") vul ik op het bord in, de klas zegt voor (ik doe, jullie helpen). De andere twee in tweetallen (wij doen). Bordjes omhoog met de drie deeltaken.
- 1b, de kaarten: `gemiddelde` samen, de andere twee in tweetallen. Ik stel de tweetallen samen, met twee rollen: de een schrijft en zegt wat hij doet, de ander denkt mee en let op fouten. Ze wisselen bij 1c.
- 1c, het hoofdprogramma: alleen (jij doet). Daarna op het wisbordje de regel die `gemiddelde` aanroept.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (de lijst met vragen): de leerling geeft de functie meer dan hij nodig heeft. Vraag: "Wat doet `geef_oordeel` met de vragen?" Niets.
- Moment 1, antwoord C: `geef_oordeel` en `stel_vraag` door elkaar. Antwoord D (niets): de leerling denkt dat de functie zelf bij het vakje `score` kan. Terug naar D1.12: gegevens gaan erin via de parameters.
- Moment 2, antwoord B: `print` en `return` door elkaar (D1.11). De functie geeft dan `None` terug en het hoofdprogramma print `None`.
- Moment 2, antwoord C: een kale `return` geeft ook `None` terug. Antwoord D: na `def` moet een ingesprongen blok komen, anders volgt een `IndentationError`.
- Moment 3, antwoord A: de leerling bouwt weer alles in één keer. Bij een fout weet je dan niet in welke functie hij zit. Antwoord C: zonder voorlopige versies komt de `NameError` terug.
- Moment 4, deeltaken: "maak het rapport" is geen deeltaak maar het hele probleem. "Reken het gemiddelde uit en print het" zijn twee dingen: laat de leerling het woord "en" aanwijzen.
- Moment 4, de regel: `gemiddelde(cijfers)` zonder toekenning gooit de uitkomst weg (zie de ophaalvraag). `gemiddelde()` vergeet wat erin gaat. `def gemiddelde(cijfers)` haalt definiëren en aanroepen door elkaar.

Doel 1 is hiermee na de uitleg gecontroleerd bij moment 4 en komt terug in het exit-ticket (vraag 1).

## Zelfstandig werken

**Slide 14, 12 minuten.** Alleen starten als moment 4 goed ging. Anders doe ik 1c samen op het bord, en beginnen de leerlingen met mijn hoofdprogramma aan opdracht 2a; opdracht 2c wordt dan huiswerk.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 2; vwo opdracht 2, dan opdracht 4.
- Hoe: alleen, op de computer. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Het rapport bouwen: geraamte, dan `gemiddelde`, dan `tel_onvoldoendes`, elk los getest | in de les | in de les |
| 3 | synthese | `is_over` toevoegen: kaart, voorlopige versie, vier tests, afmaken | huiswerk | huiswerk |
| 4 | verdieping | Zelf opdelen: een wachtwoordtest in twee lagen, met kaarten, hoofdprogramma en voorlopige versies | extra | in de les (4a tot en met 4d) |
| 5 | verdieping | Nadenken over een opdeling: wat maakt een deeltaak goed? | overslaan | huiswerk |
| 6 | synthese | De quiz uit de les helemaal bouwen | extra | extra |

Wie bij moment 4 fout had, werkt de eerste minuten met mij aan de makkelijkste opdracht (2a) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Wanneer heb je voor het laatst uitgevoerd?" en "Hoe controleer je dat?", bij opdracht 4 "Wat is je volgende stap?".

Wat de leerling in twaalf minuten doet. Havo: het geraamte overtypen en uitvoeren (negen regels, 4 minuten), `gemiddelde` afmaken en testen (4 minuten), `tel_onvoldoendes` afmaken en testen (4 minuten). Vwo: opdracht 2 in 8 minuten, daarna op papier opdracht 4a tot en met 4c (4 minuten); 4d maakt wie tijd over heeft.

Huiswerk havo: opdracht 3, ongeveer 20 minuten, op de computer. Huiswerk vwo: opdracht 3 en 5, ongeveer 30 minuten. Wat van de eigen route in de les niet af is, komt erbij. De leerlingen kijken het huiswerk zelf na met het antwoordblad.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Waar ik op let:

- Wie alles typt en pas aan het eind uitvoert. Mijn vraag: "Wanneer heb je voor het laatst uitgevoerd?"
- Wie de test van 2b overslaat en meteen het hele programma uitvoert. De test is de opdracht.
- Wie in `gemiddelde` een `print` zet in plaats van `return`. Het hoofdprogramma print dan `None`.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

Op de slide staat het probleem: een programma telt een boodschappenlijst op en zegt of je genoeg geld hebt.

1. Deel het op in drie deeltaken. (doel 1)
2. Kies één deeltaak: naam van de functie, erin, eruit? (doel 2)
3. Waarom geef je functies eerst een voorlopige versie? (doel 3)
4. Wat snap je nog niet?

Voorbeelden van goede antwoorden staan in het antwoordblad. Na de les noteer ik per antwoord het percentage. Vraag 1: drie deeltaken met werkwoord … %, anders … %. Vraag 2: erin en eruit goed … %, `print` bij "eruit" … %, anders … %. Vraag 3: `NameError` of één functie tegelijk … %, anders … %. Is minder dan 80% goed bij vraag 2, dan let ik bij de ophaalvraag van D1.20 extra op deze leerlingen: die les opent met een ophaalvraag over de functiekaart.

Slide 16 is de vooruitblik: je programma is nu netjes opgedeeld. Maar snapt iemand anders wat erin staat?

## Differentiatie havo/vwo

- **Havo:** een opdeling in één laag (hoofdprogramma en drie functies) die samen is gemaakt, daarna zelf bouwen en testen in de vaste volgorde (opdracht 2 en 3).
- **Vwo:** bouwt hetzelfde sneller en deelt daarna zelf een nieuw probleem op in twee lagen, waarbij een functie andere functies gebruikt (opdracht 4). In het huiswerk beoordeelt vwo opdelingen en tests (opdracht 5): waarom is een functie die vraagt, rekent en print een slechte deeltaak, en waarom is één test te weinig?
- **Sneller klaar (beide):** opdracht 6, de quiz uit de les bouwen met eigen vragen.
- **Meer steun nodig:** bij opdracht 2 eerst de kaart van opdracht 1b naast het toetsenbord leggen en bij elke functie hardop zeggen wat erin gaat en wat eruit komt. Wie vastloopt op de lus in `gemiddelde`, pakt het werkblad van D1.14 erbij (het totaal van een lijst) of krijgt de eerste twee regels van het blok.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Deeltaak | deeltaak | Een stuk van het probleem dat één ding doet en met een werkwoord begint | "Bepaal het oordeel" | "Maak een variabele score" |
| Functiekaart | functiekaart | De naam van een functie, wat erin gaat en wat eruit komt, vóór je code typt | `stel_vraag`: erin een vraag, eruit `True` of `False` | De code van de functie |
| Voorlopige versie | voorlopige versie | Een functie met de goede naam en parameters die een waarde van de goede soort teruggeeft | `return "nog niet af"` | Een functie die `print` gebruikt of niets teruggeeft |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Je begint bij regel 1 en typt door tot het af is | Leerling typt alle functies en voert pas aan het eind uit | Op slide 9 laten zien dat het geraamte na twee minuten draait | Slide 9: "Wanneer heb je voor het laatst uitgevoerd?" | Hypothese |
| Een deeltaak is een regel code | Deeltaken als "maak een variabele score" | Elke deeltaak laten beginnen met een werkwoord (slide 3) | Een deeltaak zegt wat er moet gebeuren, niet hoe. Vraag: "Welke klus hoort hierbij?" | Hypothese |
| Er is één goede opdeling | Leerling gumt de eigen boom uit als de mijne anders is | Vooraf zeggen dat er meer opdelingen kunnen kloppen (slide 4) | Slide 4, klik 1: verschillen zijn goed, zolang elke deeltaak één ding doet | Hypothese |
| Een voorlopige versie mag alles zijn, als er maar iets staat | Antwoord B of C bij moment 2; het hoofdprogramma print `None` | De kaart eerst laten lezen: wat eruit komt, bepaalt de voorlopige versie | De kaart: wat eruit komt, bepaalt wat de voorlopige versie teruggeeft | Hypothese |
| Een functie test je door het hele programma uit te voeren | Leerling slaat de losse test over | Op slide 11 eerst laten zien wat de verwachte uitkomst is | Slide 11, klik 1: aanroepen met getallen waarvan je de uitkomst al weet | Hypothese |
| De uitkomst van een functie is vanzelf beschikbaar | `gemiddelde(cijfers)` zonder toekenning | De ophaalvraag van slide 2 | De ophaalvraag van slide 2; D1.12 | Hypothese |
| Alles moet een functie worden | Een functie voor één `print` | De vuistregel op slide 7 noemen | De vuistregel: één of twee regels die je één keer gebruikt, mogen in het hoofdprogramma blijven | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.19` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften: bij het ontdekken één per tweetal, daarna één per leerling. Briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 2, 3 en 6. Opdracht 1, 4 en 5 zijn op papier. Wie de code van opdracht 2a liever digitaal uitdeelt, kopieert hem uit het werkblad.
- De `NameError` op slide 9 is in elke versie van Python 3 gelijk. De `IndentationError` uit controle 2 (antwoord D) luidt in Python 3.11 en nieuwer `expected an indented block after function definition on line 1`; in Python 3.9 en ouder is dat `expected an indented block`.
- Slide 4 en 7 gebruiken het eigen onderdeel `Opdeelboom`, slide 9 en 11 het eigen onderdeel `Bouwplaats` (beide in `components/`). Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. Doel van de onderdelen: `Opdeelboom` dient doel 1 (slide 4) en doel 2 (slide 7); `Bouwplaats` dient doel 3 (slide 9 en 11).
- Op slide 9 en 11 staat op regel 1 `vragen = [...]`. In het echte programma staat daar de lijst met drie vragen; de volledige code staat in de antwoorden bij opdracht 6.
