# Lesplan P.8: Bouwronde 3, verwerken wat de demo opleverde

| | |
| --- | --- |
| **Code** | P.8 |
| **Domein** | P Eindproject kern (samen A1, A3, D1, D2) |
| **Eindtermen** | A1 (ontwerpen en ontwikkelen: het ontwerp bijsturen op grond van feedback en kiezen wat in de beschikbare tijd past), A3 (samenwerken: taken verdelen, plannen en afspraken nakomen), D1 (het product verder ontwikkelen in een imperatieve taal), D2 (code aanpassen na evaluatie, met de tests als vangnet) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten; les 8 van een eindproject van twaalf lessen |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | P.7 Tussentijdse demo en feedback |
| **Volgende les** | P.9 Bouwronde 4: afmaken en opruimen |
| **Voorkennis** | de feedbacklijst met last, werk en een keuze van drie tot vijf opmerkingen (P.7); alle tests opnieuw na een verandering en een uitbreiding in vier stappen (D1.24); opknappen zonder dat de uitvoer verandert (D1.20); de eisenlijst en de functiekaarten van de groep (P.2, P.3); het takenbord, vastleggen en delen, de stand-up (P.4, P.5); de testtabel (P.6) |

**Mijlpaal 8: feedback verwerkt.** Volgens de tabel in [Beoordeling eindproject (P.1)](../P.1-een-kans-zien/antwoorden.md#de-mijlpalen-per-les): de gekozen punten uit de feedbacklijst zijn gebouwd, de gekozen zou-moeten-eisen zijn gemaakt, en ontwerp en eisenlijst zijn bijgewerkt. De groep tekent af, de docent doet een steekproef. Er is geen tweede rubric. Deze les is bewijs voor onderdeel 2 (eisen, niveau 3: de lijst is bijgewerkt na de demo, met een reden), onderdeel 3 (ontwerp, niveau 3: bijgewerkt toen het product veranderde), onderdeel 4 (werking), onderdeel 6 (feedback verwerken) en onderdeel 8 (samenwerken). De mijlpaal is in de les in twee delen af te tekenen (8a het plan, 8b een taak klaar); het bijwerken van ontwerp en eisenlijst is het slot van de les en het huiswerk (deel E). De steekproef daarvoor doe ik in de eerste minuten van P.9.

**Wat P.1 tot en met P.7 de groep hebben gegeven** (gelezen in de lesplannen en in de antwoorden van P.1):

- P.2: de eisenlijst met moet, zou moeten, kan en nu niet; bij "nu niet" staat een reden. Een opmerking uit de demo die blijft liggen, wordt vandaag "nu niet" met een reden, en een opmerking die een nieuwe eis is, komt erbij.
- P.3: het ontwerp met functiekaarten. Verandert een functie door een taak, dan verandert de kaart mee.
- P.4 en P.5: het takenbord (een kaart heeft één eigenaar, een klaar-als en een ronde; de rondes zijn P.5, P.6, P.8 en P.9), versiebeheer met vastleggen en delen, en de stand-up van twee minuten met drie vragen (vorige les, nu, blokkade).
- P.6: de testtabel; alle tests opnieuw doen kent de groep dus.
- P.7: de feedbacklijst met last, werk en een besluit (nu, later, laten), drie tot vijf gekozen opmerkingen en minstens één bewust gelaten opmerking; en de eerste beoordeling door groepsgenoten (deel E van P.7).

Voor de les lees ik de beoordelingen van de groepsgenoten uit P.7. Zeggen twee leden van een groep dat een derde weinig deed, en bevestigen logboek en gedeelde versie dat, dan help ik die groep bij het plan met het herverdelen van het werk (zo staat het in P.1).

Wat vervolgens van deze les afhangt: P.9 vraagt de groep schatting en werkelijk te vergelijken (het bouwlogboek van deel C) en de lijst van wat afvalt als bekende gebreken in de README te zetten (deel D). Beide staan in deze les.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een opmerking uit de demo **omzetten** in een taak die klein genoeg is (toepassen): een werkwoord, een schatting van hoogstens 12 minuten (keer 1,5 past dat in de 20 bouwminuten van één lid), één eigenaar en een klaar-als dat je kunt zien. Je laat het zien door in deel A een taak op te schrijven met die vier onderdelen (controle 1, mijlpaal 8a, exit-ticket vraag 1);
2. **uitrekenen** hoeveel taken in de tijd van de groep passen (toepassen): capaciteit tegen schatting, met de schattingen keer 1,5, en kiezen wat afvalt, met een reden die over de gebruiker gaat. Je laat het zien door capaciteit, opgetelde taken en reserve uit te rekenen en op te schrijven wat afvalt (controle 2, deel B, exit-ticket vraag 2);
3. een taak **afsluiten** in vier stappen (toepassen): klaar-als controleren, alle tests opnieuw, vastleggen en delen, afvinken. Je laat het zien door de vier stappen in volgorde te noemen en ze bij de eigen taak te doen (controle 3, deel C, exit-ticket vraag 3).

Waarom dit ertoe doet: een plan dat niet past, valt halverwege uit elkaar, en niemand weet dan nog wat af is. Een plan dat past, met een lijst van wat je bewust laat liggen, geeft rust en een eerlijk verhaal aan de gebruiker. In P.9 staan geen nieuwe functies meer op het programma: wat je nu niet kiest, komt er niet meer in.

De doelen komen op slide 6, na de ontdekking op slide 3 tot en met 5. Dat is een bewuste keuze: de leerlingen zien eerst zelf dat zeven taken niet in één les passen, daarna krijgt het plannen een naam. De slide toont per doel het werkwoord en het criterium.

**Dit is een projectles, en de tijdsverdeling wijkt af van het lesmodel.** Er komt geen nieuwe Python bij. Er zijn drie kleine ideeën: de taak met een klaar-als, capaciteit tegen schatting, en de vier stappen van afsluiten. De instructie duurt ongeveer 15 minuten: een opening van 7 minuten, dan drie korte stukken van 2, 2 en 1 minuut, elk gevolgd door een controle van 1 minuut. Daarna plannen de groepen 6 minuten, staat het team 2 minuten staand overleg, en bouwt elk lid 20 minuten. De laatste 2 minuten gaan naar het bord en het exit-ticket krijgt 5.

Vaste woorden: een **taak** is een stuk werk met een werkwoord, een eigenaar en een **klaar-als**; het is dezelfde taak als de kaart op het takenbord van P.4, nu met een schatting. De **schatting** is het aantal minuten dat je denkt nodig te hebben, en hoogstens 12: keer 1,5 is dat 18, en dat past in de 20 bouwminuten van één lid. Wat groter is, knip je in twee. Een opmerking met werk "klein" (P.7, ongeveer 10 minuten) is één taak; "middel" of "groot" knip je. De **capaciteit** is het aantal bouwminuten dat de groep heeft: personen keer 20. De **reserve** is wat overblijft als de taken (keer 1,5) zijn opgeteld. Wat **afvalt** komt in de lijst "laten liggen": de **bekende gebreken** (term uit D1.25 en P.10), met een reden.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over last en werk (P.7), wisbordjes | Schrijft een letter, steekt op |
| 0:02 | Ontdekken | 3, 4, 5 | Zeven taken op een tijdlijn met een streep op 60 minuten | Voorspelt hoeveel passen, kijkt, zegt wat het betekent |
| 0:06 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:07 | Uitleg stap 1 en voordoen | 7, 8 | Een opmerking wordt een taak, hardop | Zegt mee: werkwoord, klaar-als, eigenaar |
| 0:09 | Controle van begrip 1 | 9 | Wisbordvraag: welke taak is goed? | Schrijft, steekt op |
| 0:10 | Uitleg stap 2 en voordoen | 10 | Capaciteit uitrekenen, schatting keer 1,5, wat afvalt | Rekent mee |
| 0:12 | Controle van begrip 2 | 11 | Wisbordvraag: wat past in 80 minuten? | Schrijft, steekt op |
| 0:13 | Uitleg stap 3 | 12 | De vier stappen van afsluiten | Zegt de volgorde |
| 0:14 | Controle van begrip 3 | 13 | Wisbordvraag: je taak werkt, wat nu? | Schrijft, steekt op |
| 0:15 | Zelfstandig werken: plan | 14 | Loopt rond, tekent het plan af | Maakt taken, schat, telt op, kiest wat afvalt |
| 0:21 | Stand-up | 15 | Bewaakt de tijd | Zegt: wat is af, wat bouw ik nu, waar loop ik vast |
| 0:23 | Zelfstandig werken: bouwen | 16 | Loopt rond, tekent af | Bouwt de taken, sluit af in vier stappen |
| 0:43 | Bord bijwerken | 17 | Loopt rond | Vinkt af, schrijft laten-liggen met reden, legt vast |
| 0:45 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is slide 10: 2 minuten, met daarna een wisbordvraag.

Optelling: 2 + 4 + 1 + 2 + 1 + 2 + 1 + 1 + 1 + 6 + 2 + 20 + 2 + 4 + 1 = 50 minuten (ophaalvraag, ontdekken, doelen, drie korte stukken uitleg van 2, 2 en 1 minuut met telkens 1 minuut controle, plan, overleg, bouwen, bord, exit-ticket, vooruitblik).

Loopt de les uit: controle 3 (slide 13) vervalt als eerste; ik zeg de vier stappen zelf nog een keer. Scheelt dat te weinig, dan wordt het plan korter: elke groep maakt taken voor één persoon af en rekent de rest thuis uit; het afvinken van het bord (slide 17) wordt huiswerk. Het bouwen kort ik niet in: het is het enige moment dat de groep dit in de les kan doen. Het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** Eén ophaalvraag uit P.7: Dewi kan haar hoofdtaak niet doen, de oplossing kost 5 minuten. Wat doe je? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (doen). Veel last, weinig werk, en het blokkeert de hoofdtaak.
- Wie B (plannen) kiest, kijkt alleen naar werk en ziet niet dat vijf minuten weinig is.
- Wie C of D kiest, ziet de last niet. Vraag: "Kan Dewi haar taak doen?"
- Vervolgvraag, mondeling: "Wat is de regel voor wat de hoofdtaak blokkeert?" Het gaat altijd eerst, ook als het werk groot is.
- Tweede vraag, mondeling, uit D2.3 (een eerdere unit): "Wanneer schrijf je het verwachte antwoord van een test op: voor of na het uitvoeren? Waarom?" Ervoor: anders neem je het uit de code over. Dat heb ik straks nodig bij het klaar-als. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
- Brug: "Je hebt een gekozen lijst uit P.7. Vandaag maak je er een plan van dat past."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Er past niet alles in de tijd, dus je moet kiezen (zelf ontdekt) | Nog geen schatting keer 1,5, nog geen taakvorm |
| 1 | 7, 8 | Een taak heeft een werkwoord, een eigenaar en een klaar-als dat je ziet | Geen sprints, geen planningsprogramma: het takenbord uit P.4 is genoeg |
| 2 | 10 | Capaciteit (personen keer 20) tegen schatting keer 1,5, en wat afvalt | Geen punten, geen formules voor onzekerheid; de 1,5 is een vuistregel |
| 3 | 12 | Een taak is pas af na vier stappen | Geen nieuwe regels voor versiebeheer: vastleggen en delen zoals in P.4 |

**Ontdekken (slide 3 tot en met 5, 4 minuten).**

1. Slide 3 (1 minuut). Ik vertel: de groep van Eva, Tim en Mo heeft zeven taken van de feedbacklijst gemaakt, in volgorde van belang, met een schatting in minuten. Elk lid heeft vandaag 20 minuten om te bouwen, ze zijn met zijn drieën. Iedereen schrijft op het wisbordje: hoeveel taken passen? Bordjes omhoog; ik turf 1 tot 3, 4 of 5, 6 of 7.
2. Slide 4 (2 minuten). De klas let op waar de balk de streep passeert. Elke klik legt de volgende taak achter de vorige, op een tijdlijn met een streep op 60 minuten. Bij klik 5 gaat de balk over de streep (de zoekfunctie, 40 minuten). Ik vraag wat ze zouden doen. Vier taken (34 minuten) passen volgens de schatting.
3. Slide 5 (1 minuut). Een leerling verklaart in eigen woorden wat de balk liet zien. Dan: "Een plan zegt ook wat niet gebeurt."

**Verbinding:** op slide 8 koppel ik het klaar-als aan het verwachte antwoord van een test (D2.3 en P.6, een eerdere unit en de vorige les), en op slide 12 "alle tests opnieuw" aan D1.24.

Ik zeg tot slide 5 niets over de factor 1,5. Vragen die helpen: "Wat doe je met wat niet past?" en "Wie bepaalt wat afvalt?"

## Voordoen (hardop denken)

**Slide 8, 1 minuut. Van opmerking naar taak.** Opmerking uit P.7: "Bij het resultaat zei Dewi: 15 wat? Voorstel: zet pakken erachter." Eén regel per klik:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Wat ga ik doen? Ik begin met een werkwoord: toon pakken achter het aantal. Niet: het resultaat verbeteren." |
| 2 | "Wanneer is het af? Als op het scherm melk 15 pakken staat. Dat kan Tim ook zien. En de oude tests geven nog hetzelfde: dat hoort altijd bij klaar." |
| 3 | "Wie doet het? Mo. Hoe lang? Ik schat 8 minuten: één regel in de functie die het resultaat toont, plus testen." |

Slotzin: "Een oplossing zoeken zonder te weten wanneer ze klaar is, loopt altijd uit."

Deze les toont geen code op een slide. Bij het bouwen loop ik bij een leerling die vastzit de code van de taak regel voor regel na en zeg ik de waarden hardop. Haakt hij af (kan een regel niet uitleggen), dan ga ik terug naar het klaar-als van de taak: wat moet er op het scherm staan?

**Slide 10, 2 minuten. Capaciteit en wat afvalt.** De tijdlijn van slide 4, nu met een klik per stap:

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Drie personen, 20 minuten bouwen: 3 keer 20 is 60. Dat is mijn capaciteit. Zeven taken, 138 minuten: dat past niet." |
| 1 | "Wij schatten te laag: we vergeten testen, vastleggen, vastlopen. Een vuistregel: reken elke schatting keer 1,5. Geen wet, maar bijna altijd beter dan de schatting zelf. In P.9 kijken jullie of het klopt." |
| 2 | "Nu tel ik op: 15, 30, 39, 51. Dat past, met 9 minuten reserve. De vijfde komt op 111, dat past niet. De zoekfunctie, de kleur en de mail vallen af. Dat schrijf ik op, met een reden, en ik zeg het aan Dewi." |

Slotzin: "Reserve is niet verloren. Zonder reserve loopt één tegenvaller de hele les door."

**Slide 12, 1 minuut. Een taak afsluiten.** "Het klaar-als staat op de kaart: ik kijk of het klopt. Dan alle tests, niet alleen de nieuwe: iets nieuws kan iets ouds breken (D1.24). Dan vastleggen, met een bericht dat zegt welke taak. Dan pas afvinken. Wie afvinkt zonder tests, schuift het probleem naar de volgende les."

## Begeleide inoefening en controle van begrip

Drie controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag op slide 2. Ik ga pas verder als ongeveer 80% het goed heeft. Bij elk moment antwoordt iedereen tegelijk op een wisbordje. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig (naamstokjes). "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, vóór het zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Welke taak is goed opgeschreven? | B (toon pakken achter het resultaat, klaar als de uitvoer melk 15 pakken toont) | 1 | Slide 8 terug; bij elke optie de vraag: "Wanneer is dit klaar?" |
| 2 | 11 | Drie bouwers van 20 minuten, vier taken geschat op 8, 12, 12 en 12. Wat past in 60? | C (de eerste drie: 12, 18 en 18 is 48; de vierde komt op 66) | 2 | Slide 10, klik 1 en 2; nog één rekenvoorbeeld op het bord |
| 3 | 13 | Je taak werkt. Wat doe je nu? | D (alle tests opnieuw doen) | 3 | Slide 12 terug; de vier stappen hardop, een leerling zegt waarom de volgorde zo is |
| Aftekenen | 14, 16 | Mijlpaal 8a (het plan) en 8b (een taak klaar) | Zie hieronder | 1, 2, 3 | Niet aftekenen; de groep komt later in de les terug of in P.9 |

**Ik doe, wij doen, jij doet.** De taak en de capaciteit doe ik voor met het voorbeeld van Dewi (slide 8 en 10). Het afsluiten doen we samen (slide 12 en controle 3). Daarna plant en bouwt elke groep voor het eigen product, met het werkblad als hulp.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (het menu verbeteren): te vaag, geen klaar-als. Antwoord C (zorgen dat Dewi tevreden is): een wens, geen taak; hoe zie je dat? Antwoord D (alles opnieuw bouwen): veel te groot, niet in 20 minuten.
- Moment 2, antwoord D (alle vier): de leerling rekent met de schatting zonder keer 1,5. 8 plus 12 plus 12 plus 12 is 44, dat past in 60; met keer 1,5 is het 66. Antwoord B (de eerste twee): rekent goed maar neemt te weinig; er blijft 30 minuten over en de derde taak (18) past er nog bij. Antwoord A (alleen de eerste): ook te weinig, er blijft 48 minuten over.
- Moment 3, antwoord A (vastleggen): de leerling legt iets vast dat nog iets kan breken. Antwoord B (de volgende taak beginnen): de vorige is niet af. Antwoord C (aan Dewi laten zien): de gebruiker komt in P.10, niet middenin het bouwen.

**Mijlpaal 8a: het plan.** Ik teken af tijdens het plan (slide 14). Ik kijk of:

1. elke taak een werkwoord, een eigenaar en een klaar-als heeft dat je kunt zien, en niet meer dan 12 minuten geschat is (anders knippen);
2. de schattingen keer 1,5 zijn gerekend en opgeteld, en de som niet boven de capaciteit uitkomt;
3. wat afvalt op de lijst staat, met een reden die over de gebruiker gaat.

**Mijlpaal 8b: een taak klaar.** Het lid steekt de hand op. Ik doe drie dingen:

1. Ik kijk naar het klaar-als van de taak op het bord en laat het zien op het scherm.
2. Het lid voert één oude test uit die ik aanwijs.
3. Ik stel een regelvraag over de code van de taak, naar keuze, en noteer het niveau (0 tot en met 3). Dit is de tweede regelvraag van het project (de eerste was bij mijlpaal 6, P.6 of P.7; de tweede telt voor mijlpaal 9). Elk lid krijgt hem in P.8 of P.9; wie hem niet krijgt, krijgt hem in P.9.

## Zelfstandig werken

**Slide 14, 15 en 16, samen 28 minuten**: plan (6 minuten), stand-up (2) en bouwen (20). Begin pas als controle 2 en 3 goed gingen. Valt dat tegen, dan eerst een rekenvoorbeeld van de klas zelf op het bord.

De instructie telt mee in de minuten en staat ook op de slides 14 en 16. Ik zeg de zes punten:

- Wat: het plan (deel A en B, 6 minuten), daarna het bouwen (deel C, 20 minuten) en deel D. Deel E is huiswerk.
- Hoe: het plan maakt de groep samen, elk lid bouwt zijn eigen taken. De eerste twee minuten van het plan en van het bouwen werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: zes minuten plan, twintig minuten bouwen, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik teken het plan af (mijlpaal 8a) en een klare taak (mijlpaal 8b). Wat niet af komt, is huiswerk.
- Klaar: de laten-liggen-lijst uitwerken tot een zin per gebrek voor Dewi (de extra opdracht), zonder nieuwe functies.

| Stap op het werkblad | Soort | Inhoud | Richttijd | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| A | synthese | Van de gekozen opmerkingen taken maken | 2 minuten | in de les | in de les |
| B | vastzetting | Schatten, keer 1,5, optellen, afvallen | 4 minuten | drie of vier taken | alle taken, met afhankelijkheden |
| C | synthese | Bouwen en afsluiten, bouwlogboek bijhouden | 20 minuten | in de les | in de les, plus een test per taak vooraf |
| D | verdieping | Laten liggen opschrijven en in de eisenlijst bij "nu niet" zetten, met reden | 2 minuten | in de les | in de les |
| E | vastzetting | Taken afmaken die niet af zijn; eisenlijst en functiekaarten bijwerken | huiswerk | 15 + 5 minuten | 25 + 5 minuten, met werkelijke tijd per taak |

Wie bij controle 2 of 3 fout had, werkt de eerste minuten met mij aan deel A, de makkelijkste, met de taak van Dewi als voorbeeld, en gaat daarna met de groep verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij deel A vraag ik "Hoe controleer je dat een ander dit klaar-als kan zien?", bij deel B "Hoe weet je dat deze schatting past?".

Haalbaarheid: de computers staan aan en het programma staat open voordat de les begint; opstarten kost geen bouwminuten. Een taak van 15 minuten geschat is 22 minuten gerekend: dat past niet in de 20 minuten van één lid, en daarom is 12 minuten het maximum. (P.1 noemt "hoogstens 20 minuten" voor mijlpaal 8a; 12 is strenger en voldoet dus ook aan P.1.) Zo'n taak knippen de leden in twee, of ze verdelen hem. Een groep die na het plan nog 10 minuten reserve heeft, begint niet aan iets nieuws, maar legt de tests nog eens vast.

Tijdbewaking:

- 0:21: "Plan klaar? Hand omhoog voor mijlpaal 8a."
- 0:23: "Eén taak, één lid, begin. Computers open."
- 0:33: "Halverwege. Past wat nog moet in de resterende tijd?"
- 0:40: "Nog drie minuten. Maak af waar je mee bezig bent; begin niets nieuws."
- 0:43: "Bord bijwerken."

Wat ik veel zie, en wat ik dan vraag:

- Een taak van meer dan 12 minuten geschat: "Knip hem in twee. Wat is de eerste helft, en wanneer is die af?"
- Geen reserve: "Tel op. Waar is jouw reserve?"
- Twee taken tegelijk: "Welke eerst? Zet de andere terug."
- Afvinken zonder tests: "Wat zegt je logboek bij 'alle tests'?"
- Een uitbreiding die niet in het plan staat: "Staat deze op je lijst? Zo niet, wat valt er dan af?"

**Huiswerk:** de taken afmaken die niet af zijn (havo ongeveer 15 minuten, vwo ongeveer 25 minuten, met de werkelijke tijd per taak voor de vergelijking in P.9) en, voor iedereen ongeveer 5 minuten, de eisenlijst en de functiekaarten bijwerken: een opmerking die een nieuwe eis is, komt erbij; een gebouwde eis krijgt een vinkje; een functiekaart die door een taak veranderde, wordt aangepast. Het logboek van P.8 (drie vragen uit P.1) is ongeveer 3 minuten extra. Dit is het slot van mijlpaal 8; ik doe de steekproef in de eerste minuten van P.9.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Eerst bewaren en delen (vastleggen en delen zoals in P.4 en P.5), en de laten-liggen-lijst bij je groep. Dan vier vragen op een briefje, alleen, naam erop, inleveren bij de deur:

1. Waaraan zie je dat een taak goed is? Noem drie dingen. (doel 1)
2. Jullie hebben 3 leden van 20 bouwminuten. Taken geschat op 12, 10, 12 en 12 minuten. Passen ze alle vier? Reken het voor. (doel 2)
3. In welke vier stappen sluit je een taak af? (doel 3)
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: werkwoord, klein, klaar-als en eigenaar genoemd … %, minder dan drie van de vier … %. Vraag 2: met factor 1,5 goed … %, zonder de factor (alle vier passen) … %. Vraag 3: vier stappen in de goede volgorde … %, vastleggen voor de tests … %. Is minder dan 80% goed bij vraag 2, dan loop ik in P.9 bij het vergelijken van schatting en werkelijk (mijlpaal P.9a) eerst langs die groepen en vraag ik: "Waarom reken je keer 1,5?" Een goed antwoord op vraag 2: 18, 15, 18 en 18, opgeteld 18, 33, 51 en 69. Dat is meer dan 60, dus alle vier passen niet; de eerste drie (51) passen met 9 reserve, de vierde valt af (of wordt een zaak voor het huiswerk).

Slide 19 is de vooruitblik op P.9: vanaf het begin van die les komen er geen nieuwe functies meer bij.

## Differentiatie havo/vwo

- **Havo:** (soort: synthese en vastzetting) drie of vier taken met klaar-als, schatting, keer 1,5 en reserve. Het bouwlogboek bij elke taak: begonnen, af, alle tests opnieuw (ja of nee).
- **Vwo:** (soort: synthese en verdieping) alle taken uit de feedbacklijst en de open zou-moeten-eisen, met afhankelijkheden (welke taak moet eerst af?). Bij elke taak één test vooraf, zoals bij D1.24 de uitbreiding in vier stappen. In het huiswerk de werkelijke tijd per taak, voor de vergelijking in P.9.
- **Sneller klaar (beide):** de laten-liggen-lijst uitwerken tot een zin per gebrek voor Dewi (wat het product niet kan, en wat ze dan kan doen). Dat is het begin van de README in P.9.
- **Meer steun nodig:** de werkbladregel met beginzinnen: "Ik ga ...", "Klaar als ...", "Ik schat ... minuten". De docent begint met de taak die de hoofdtaak het meest blokkeert.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Taak | taak | Een stuk werk met een werkwoord, één eigenaar, een schatting en een klaar-als | Toon pakken achter het aantal | Het menu verbeteren |
| Klaar-als | klaar-als | Wat een ander op het scherm of in een test kan zien als de taak af is | De uitvoer toont melk 15 pakken | De uitvoer is beter |
| Capaciteit | capaciteit | Het aantal bouwminuten van de groep: personen keer 20 | Drie leden: 60 bouwminuten | De som van de schattingen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een opmerking is een taak | Controle 1, antwoord A of C; de lijst heeft zinnen als "Dewi vroeg 15 wat" (deel A) | Slide 7: eerst zeggen dat een opmerking nog geen taak is | Slide 8: een taak begint met een werkwoord en heeft een klaar-als | Hypothese |
| Mijn schatting klopt | Controle 2, antwoord D; exit-ticket vraag 2 zonder factor 1,5 | Slide 3 en 4 eerst laten voorspellen, zonder de factor | Slide 10; in P.9 vergelijken ze schatting en werkelijk | Hypothese |
| Alles moet erin | Zeven taken voor 60 minuten (slide 3); een plan zonder lijst van wat afvalt (deel B) | Slide 4 en 5: eerst zelf zien dat het niet past | Slide 5: een plan zegt ook wat niet gebeurt | Hypothese |
| Wat afvalt is mislukt | Een groep laat deel D leeg of verzwijgt wat ze niet doen | De zin op slide 5: laten is een keuze | De laten-liggen-lijst met reden; in P.9 komt hij in de README | Hypothese |
| Klaar is klaar als het werkt | Controle 3, antwoord A; afvinken zonder alle tests (bouwlogboek) | Slide 12 zegt vooraf waarom de volgorde zo is | Controle 3 en slide 12; D1.24: iets nieuws kan iets ouds breken | Hypothese |
| Reserve is verspilling | Een plan dat de 60 minuten helemaal vult (deel B) | Slide 10, klik 2: "reserve is niet verloren" | "Wat doe je als één taak tegenvalt?" | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- P.8` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling: opmerking naar taak (A), plan en capaciteit (B), bouwlogboek (C), laten liggen (D) en huiswerk (E).
- [Antwoorden](antwoorden.md): het rekenvoorbeeld van slide 4 en 10, de gemaakte taken van Dewi, criteria voor mijlpaal P.8a en P.8b, voorbeeldantwoorden op het exit-ticket.
- Een computer per leerling of per groep met het eigen product en de eigen code, open voor de les begint. De feedbacklijst en het takenbord van de groep.
- Wisbordjes en stiften, briefjes voor het exit-ticket, mijn lijst voor de regelvragen.
- Slide 4 en 10 gebruiken het eigen onderdeel `Planbalk` (dient doel 2); slide 10 begint op stand 7 van slide 4. Slide 14, 15 en 16 hebben een `Timer`. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. De voorraadhulp en de groep zijn verzonnen.
- De vuistregel schatting keer 1,5 is een praktische regel, geen onderzochte wet: zeg dat tegen de klas. In P.9 vergelijken de groepen schatting en werkelijk.
- Deze les toont geen foutmelding van Python op een slide.
