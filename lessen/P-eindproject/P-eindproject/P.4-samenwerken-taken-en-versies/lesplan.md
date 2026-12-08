# Lesplan P.4: Samenwerken, taken, planning en versiebeheer

| | |
| --- | --- |
| **Code** | P.4 |
| **Domein** | P Eindproject kern |
| **Eindtermen** | A3 (samenwerken: rollen, taken en afspraken in een groep van drie of vier), A5 (informatica-instrumentarium: versiebeheer en een takenbord als hulpmiddel) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten; les 4 van het eindproject van 12 lessen |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | P.3 Ontwerpen voor je bouwt |
| **Volgende les** | P.5 Bouwronde 1: de kern |
| **Voorkennis** | een kopie bewaren vóór je iets verandert, met de les in de naam (D1.22, D1.24, D2.4); het zoekgebied: een fout zit in wat nieuw is sinds het laatst werkte (D1.23); de functiekaart (D1.19); een melding van een fout in drie delen (D1.24); uit P.1 tot en met P.3: de eisenlijst van de groep met moet, zou moeten en kan en acceptatiecriteria, en de functiekaarten per onderdeel |

**Aanname over P.1 tot en met P.3** (gelezen in de lesplannen en in de antwoorden van P.1). P.2 levert een eisenlijst met moet, zou moeten, kan en nu niet, en bij elke moet-eis een acceptatiecriterium als Als-dan met echte getallen. P.3 levert schetsen van de schermen, gegevens met een voorbeeld en functiekaarten met een voorbeeldaanroep. De eisen in deze lessen hebben een code (M1, M2, M3 voor moet-eisen) die ik voor het voorbeeld verzin; een groep mag eigen codes of nummers gebruiken. De indeling in scherm, logica en gegevens is mijn eigen keuze om het werk te verdelen; ze volgt P.3 (schetsen, functiekaarten, gegevens) en is niet hetzelfde als de drie lagen van E1 (toepassing, besturingssysteem, hardware).

**Het voorbeeldproduct** in deze les en in P.5 en P.6 is een aanwezigheidslijst voor Noor, trainer van een jeugdteam. Het is een tweede product voor dezelfde trainer en niet het programma van P.2 en P.3 (dat meldt of er genoeg spelers komen); zo kopiëren de groepen niet het voorbeeld van die lessen. Zeg dat in de les, anders vragen leerlingen waarom de functies hier anders heten dan in P.3. M1: het percentage aanwezig per speler tonen (moet). M2: de aanwezigheid van een training invoeren (moet). M3: een speler toevoegen (moet). S1: de gegevens bewaren in een bestand (zou moeten). C1: spelers onder de 50 procent markeren (kan). De leerlingen in het voorbeeld heten Sam, Yara, Daan en Lotte.

**De beoordeling van het eindproject** staat in [Beoordeling eindproject](../P.1-een-kans-zien/antwoorden.md#beoordeling-eindproject); deze les bouwt er geen tweede raamwerk naast. De mijlpaal die bij deze les hoort is **mijlpaal 4: plan en afspraken** (taken per leerling, planning per les, versiebeheer opgezet, afspraken over elkaars werk bekijken; docent tekent af). Zo dekt deze les dat: het takenbord (afteken-punt 2) geeft de taken per leerling; de planning per les begint in deel D (5 minuten in de les, de rest huiswerk, dus de mijlpaal is af als dat is ingeleverd: de groepen leggen het bord en de planning aan het begin van P.5 op tafel en ik teken dan af); versiebeheer opgezet is afteken-punt 1 (elke leerling) plus de lege repository van de groep die ik vooraf aanmaak (het delen zelf zet P.5 op); en de afspraak over elkaars werk bekijken is werkafspraak 4 op het werkblad. De basiseis "minstens twee eigen functies per groepslid" en "een eigen onderdeel dat hij typte" (mijlpaal 5, individueel beoordelen) rusten op dit bord: de controlevragen bij deel C en D vragen ernaar. Het takenbord en de commitgeschiedenis laten later per leerling zien wat hij deed; dat voedt het individuele deel van de beoordeling. **Nakijken:** of jouw school de repository van de groep al klaar heeft.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een versie van het werk **vastleggen** (toepassen): een commit met een boodschap die zegt wat er nu werkt. Je laat het zien door in de oefenmap drie commits met een goede boodschap te maken en in het exit-ticket een boodschap te schrijven;
2. in de geschiedenis **aanwijzen** wat er in een versie veranderde, en een versie **terugdraaien** zonder de geschiedenis te wissen (toepassen). Je laat het zien door de commit met de fout terug te draaien en te zeggen of die commit in de geschiedenis blijft staan;
3. de eisen van de groep **verdelen** over een takenbord (toepassen): elke taak heeft één eigenaar, een "klaar als" dat een ander kan controleren, en een ronde. Je laat het zien door een taakkaart voor een eis van je eigen project te schrijven.

Waarom dit ertoe doet: de groep bouwt negen lessen aan één product met drie of vier mensen. Zonder afspraken wist iemand zonder het te merken het werk van een ander, en zonder bord weet niemand wat er van hem verwacht wordt. Met versiebeheer kan je altijd terug, en je ziet wie wat veranderde. Dit is ook A3 en A5 in de praktijk: samenwerken en een hulpmiddel kiezen dat bij het werk past.

De doelen komen op slide 7, na de ontdekking. De leerlingen vinden eerst zelf dat opslaan in één bestand werk van anderen wist en dat bestandsnamen met `def2` geen oplossing zijn. Daarna krijgt het een naam. De slide toont per doel het werkwoord en het criterium.

**Dit is een kennismakingsles met een hulpmiddel en met werkafspraken, en de tijdsverdeling wijkt af van het lesmodel.** De klassikale uitleg is verdeeld in drie stukken vlak voor de handeling waar ze over gaan: 10 minuten aan het begin (ophalen, ontdekken, doelen, vastleggen), 3 minuten voor terugdraaien (0:18) en 3 minuten voor het takenbord (0:26), samen 16 minuten, nooit meer dan 10 minuten achter elkaar. De rest is oefenen: 13 minuten alleen op de computer en 17 minuten met de groep. Eerst stond de uitleg in één blok van 30 minuten; dat is bewust opgeknipt, omdat leerlingen een commando pas onthouden als ze het direct daarna zelf doen. Eén ding is bewust niet in deze les: het delen van versies tussen computers (ophalen en doorsturen). Elke leerling werkt vandaag op de eigen computer in een oefenmap. Het delen in de groep zet ik in P.5 op; dat lesplan heeft daar een slot voor.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de kopie uit D1.24, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:02 | Ontdekken | 3, 4, 5, 6 | Vraagt te voorspellen wat er na drie keer opslaan overblijft, speelt het af, laat een map vol kopieën zien, geeft het een naam | Voorspelt, noemt wat een systeem moet kunnen |
| 0:06 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:07 | Uitleg stap 1 en voordoen | 8 | Legt twee versies vast en zegt hardop wat de boodschap moet zijn | Kijkt, zegt de boodschap mee |
| 0:09 | Controle van begrip 2 | 9 | Wisbordvraag over de boodschap | Schrijft, steekt op |
| 0:10 | Zelfstandig werken, deel A1 | 10 | Laat het gereedschap zien, loopt rond | Start de oefenmap, legt drie versies vast (stap 1 tot en met 4) |
| 0:18 | Uitleg stap 2 en voordoen | 11 | Zoekt de versie die het kapot maakte, draait hem terug | Voorspelt, wijst de regel aan |
| 0:20 | Controle van begrip 3 | 12 | Wisbordvraag over terugdraaien | Schrijft, steekt op |
| 0:21 | Zelfstandig werken, deel A2 | 13 | Loopt rond, tekent afteken-punt 1 mee | Draait de fout terug, vult de geschiedenis in (stap 5 en 6) |
| 0:26 | Uitleg stap 3 en voordoen | 14 | Maakt van een eisenlijst een bord | Zegt per klik mee wat er nog ontbreekt |
| 0:28 | Controle van begrip 4 | 15 | Wisbordvraag over een goede taakkaart | Schrijft, steekt op |
| 0:29 | Groepswerk, deel B, C en D | 16 | Loopt rond, tekent afteken-punt 2 | Rollen en afspraken, takenbord, planning |
| 0:46 | Afsluiting (exit-ticket) | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het begin van de les tot en met slide 9: ongeveer 10 minuten, met een voorspelling, een animatie met vragen aan de klas en twee wisbordvragen ertussen.

Optelling: 2 + 4 + 1 + 2 + 1 + 8 + 2 + 1 + 5 + 2 + 1 + 17 + 4 = 50 minuten (voorkennis, ontdekken, doelen, uitleg 1, controle 2, A1, uitleg 2, controle 3, A2, uitleg 3, controle 4, groepswerk, exit-ticket met de vooruitblik). Het groepswerk is B 5 + C 7 + D 5 = 17 minuten.

Loopt de les uit: slide 5 (de map met kopieën) doe ik in één zin tijdens slide 4; deel D van het groepswerk wordt huiswerk (dat scheelt 5 minuten) en A7 en E vervallen. Controle 3 en 4 en het exit-ticket sla ik nooit over, want zonder bord begint P.5 niet.

## Voorkennis activeren

**Slide 2, 2 minuten.** Eén ophaalvraag uit D1.24: waarom bewaarde je een kopie voordat je een uitbreiding bouwde? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (als het misgaat, kun je terug).
- Wie A of B kiest, ziet de kopie als een regel in plaats van een hulpmiddel. Dat komt terug als de kopieën zich ophopen.
- Wie D kiest, denkt dat een kopie iets met snelheid te maken heeft. Een kopie kost niets en maakt niets sneller.
- Ophaalvraag uit een eerdere unit, mondeling, uit D1.23: "Je programma werkte vorige les en nu niet meer. Waar zoek je de fout?" In wat nieuw is sinds het laatst werkte (het zoekgebied). Ik wacht minstens drie seconden en kies de leerling met een naamstokje; een tweede leerling zegt het in eigen woorden na. Wie "overal" zegt, heeft slide 11 extra nodig, waar het zoekgebied terugkomt.
- Vervolgvraag, mondeling: "Hoe heette jouw kopie? En wat gebeurt er als je vijf kopieën hebt?" Ik laat het hangen. Dat is de ontdekking van straks.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds een controle van begrip.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5, 6 | Opslaan in één bestand wist werk van anderen, en kopieën met `def2` helpen niet (zelf ontdekt). Het systeem dat alle versies bewaart met een bijschrift heet versiebeheer; de woorden commit, boodschap en geschiedenis komen pas op slide 8 | Geen woord over git-commando's voordat de klas de behoefte heeft genoemd |
| 1 | 8 | Een versie vastleggen heet een commit. De boodschap zegt wat er nu werkt (de woorden boodschap en geschiedenis horen bij het plaatje) | Geen uitleg over wat er technisch in de map gebeurt. Geen delen tussen computers |
| 2 | 11 | Terugkijken in de geschiedenis en een versie terugdraaien: er komt een versie bij, er verdwijnt er geen | Geen vertakkingen, geen samenvoegen, geen conflicten, geen `reset`. Terugdraaien is het enige commando om terug te gaan |
| 3 | 14 | Een taak heeft één eigenaar, een "klaar als" en een ronde | Geen scrum, sprints of schattingen in punten |

**Ontdekken (slide 3 tot en met 6, 4 minuten).**

1. Slide 3 (1 minuut): ik vertel het verhaal in twee zinnen. Sam, Lotte en Daan werken tegelijk aan `aanwezigheid.py` en slaan na elkaar op in dezelfde gedeelde map. Iedereen schrijft een letter: wat blijft er over? Goed is B. Ik tel de handen per letter op het bord.
2. Slide 4 (2 minuten): de animatie, één klik per opslagmoment. Voor elke klik vraag ik: "Wat staat er nu in het bestand?" Bij klik 2 zeggen de leerlingen dat Sams functie weg is. Ik vraag: "Wie merkt dit?" Niemand: er is geen melding. Dan vraag ik de klas wat je zou afspreken; ik noteer in een halve minuut drie voorstellen op het bord (ieder zijn eigen bestand, om de beurt, een nieuwe naam bij elke versie) en ga door.
3. Slide 5 (een halve minuut): de map met kopieën. "Welke werkt?" Niemand weet het. Ik koppel aan de voorstellen: ieder zijn eigen bestand lost het overschrijven op, maar niet de rommel. "Wat zou een systeem moeten kunnen?" Twee leerlingen antwoorden. Ik schrijf op: alle versies bewaren, bij elke versie zeggen wat er veranderde, terug kunnen.
4. Slide 6 (een halve minuut): de naam, versiebeheer.

**Verbinding:** op slide 11 zeg ik dat het zoekgebied uit D1.23 hier de versie is waarin de fout zit (van een eerdere les naar deze les), en op slide 14 dat elke moet-eis uit P.2 en elke functiekaart uit P.3 een taak op het bord wordt (van vorige lessen naar deze les).

Bij de animatie op slide 4 voorspelt de klas bij elke klik wat er in het bestand staat. De klas let op welke functies er na elke keer opslaan nog in staan. Na klik 2 verklaart een willekeurige leerling waarom Sams functie weg is, en een tweede leerling zegt dat in eigen woorden na.

Ik zeg tot slide 6 niets over git. Vragen die helpen: "Wie zou dit merken?", "Wat zou jij willen weten als je een map als deze erft?"

## Voordoen (hardop denken)

Dit is geen programmeerles. De code (`punten.py`) is alleen de drager van de versies. Ik loop hem niet regel voor regel na; alleen bij slide 11 noem ik de uitvoer (13 in plaats van 10) en wijs ik de ene regel aan die veranderde. Haken leerlingen af, dan ga ik terug naar de twee uitvoeren op het scherm.

**Slide 8, 2 minuten. Een versie vastleggen.** Op de slide staat de stap in beeld. Het echte gereedschap laat ik in de eerste minuut van deel A zien (slide 10).

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Mijn programma werkt: het totaal van drie punten is 10. Dit wil ik bewaren. Ik denk eerst: wat werkt er nu? Dat wordt mijn boodschap." |
| 1 | "Ik leg het vast. De boodschap is: Totaal van een lijst punten werkt. Niet 'update', want over een week weet ik dan niets meer. De lijst rechts heet de geschiedenis, en er staat nu één versie in." |
| 2 | "Nu bouw ik gemiddelde erbij. De gele regels zijn nieuw. Ik voer uit en het werkt. Maar het staat alleen op mijn computer. Als ik nu iets stukmaak, kan ik niet terug naar wat werkte." |
| 3 | "Weer vastleggen: Gemiddelde toegevoegd. Nu kan ik altijd terug naar een van de twee. Mijn regel: leg vast als iets werkt, niet als iets half af is." |

**Slide 11, 2 minuten. Terugkijken en terugdraaien.** Alle leerlingen hebben dan net zelf de bonuspunt-commit gemaakt en zien 13; het voorbeeld op de slide is hun eigen situatie.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Twee versies, alles werkt. Ik wil een bonuspunt per cijfer en pas één regel aan." |
| 1 | "Ik leg het vast, zonder eerst uit te voeren. Nu voer ik uit: 13. Dat moet 10 zijn. Het was al goed, dus de fout zit in wat nieuw is. Dat is het zoekgebied uit D1.23." |
| 2 | "Ik klik de laatste versie aan en zie wat veranderde. Eén regel: een plus één erbij. Zo kom ik er snel achter." |
| 3 | "Ik draai deze versie terug. Er komt een nieuwe versie bij die de vorige ongedaan maakt. De oude versies staan er nog. Uitvoer: weer 10. Terugdraaien wist niets, de geschiedenis wordt alleen langer." |

**Slide 14, 2 minuten. Een takenbord.** Ik denk hardop met de eisen van de aanwezigheidslijst. Jullie doen hetzelfde met de eigen eisen uit P.2.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Dit zijn de eisen. Een lijst is nog geen plan: wie doet wat, en wanneer?" |
| 1 | "Eerst de moet-eisen, dan de zou-moeten-eisen, kan-eisen alleen als er tijd over is. Ronde 1 is M1, want dat is wat Noor het meest wil." |
| 2 | "M1 is te groot voor één persoon. Ik knip hem in taken, één per functiekaart uit P.3, plus één voor de test. Vier taken, vier mensen." |
| 3 | "Elke taak heeft één eigenaar. Niet 'iedereen', want dan doet niemand het. En een 'klaar als' dat ik kan controleren zonder dat de eigenaar erbij is: 8 van 10 geeft 80." |
| 4 | "Het bord klopt. Yara is klaar, Lotte bezig, Sam en Daan moeten nog beginnen. Wie wil weten hoe het staat, kijkt hier. Dit is ook het antwoord op de ontdekking: wie één taak heeft in één bestand, schrijft zelden over iemand anders heen." |

## Begeleide inoefening en controle van begrip

Vier controlemomenten, naast de ophaalvraag. Bij moment 2, 3 en 4 ga ik pas verder als ongeveer 80% het goed heeft. Moment 1 is een voorspelling en heeft geen norm. Iedereen antwoordt tegelijk op een wisbordje. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgt de actie uit de laatste kolom en een extra opgave van hetzelfde soort voordat de leerlingen verder gaan.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | Wat blijft er over na drie keer opslaan? | B (alleen die van Daan) | Voorspelling, geen doel | Niets: de animatie op slide 4 laat het zien |
| 2 | 9 | Welke boodschap helpt je over een week? | D (Percentage per speler toont 80 bij 8 van 10) | 1 | Slide 8, klik 1 en 3 terug; twee leerlingen bedenken een betere boodschap bij "fix" |
| 3 | 12 | Commit drie maakt alles kapot. Wat doe je? | B (commit drie terugdraaien) | 2 | Slide 11, klik 3 terug; één leerling doet stap 5 voor op het scherm |
| 4 | 15 | Welke taakkaart is goed? | C (percentage(speler), eigenaar Lotte, klaar als 8 van 10 geeft 80) | 3 | Slide 14, klik 3 terug |

**Ik doe, wij doen, jij doet.** Ik doe voor (slide 8, 11 en 14), elke keer vlak voor de leerlingen het zelf doen. De klas doet mee bij elke controle. "Jij doet" volgt direct: deel A1 en A2 alleen op de eigen computer met de stappen van het werkblad, deel B, C en D in de groep met de eigen eisen. Er is geen aparte begeleide inoefening op papier: de oefenmap in deel A is dat.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (alle drie): de leerling verwacht dat de computer wijzigingen samenvoegt. Een gewoon bestand doet dat niet; het laatste opslaan wint. Antwoord C (alleen Sam): de leerling denkt dat de eerste wint.
- Moment 2, antwoord A of B (`update`, `fix`): de leerling schrijft wat hij deed, niet wat het oplevert. Antwoord C (`def2`): het kopienamen-systeem keert terug.
- Moment 3, antwoord A (alles weggooien): de leerling vergeet dat de eerdere versies goed waren. Antwoord C (overtypen): hij gebruikt het systeem niet. Antwoord D (wachten): de verantwoordelijkheid ligt bij de maker van de wijziging.
- Moment 4, antwoord A (iedereen): niemand voelt zich eigenaar. Antwoord B (het werkt): het is niet controleerbaar zonder de eigenaar: voor welke invoer, en wat is dan "werken"? Antwoord D (mooi): een smaakoordeel is geen klaar-als.

**Afteken-punt 1: je geschiedenis (individueel, tegen 0:26).** Een groepsgenoot kijkt naar het scherm en tekent af. Er zijn vier regels in de geschiedenis (drie commits met een bruikbare boodschap en één terugdraaiing), en `punten.py` geeft 10 en 3.3333333333333335. Een boodschap als `update` bespreek ik; opnieuw beginnen hoeft niet, de leerling schrijft de volgende boodschap goed. Ik controleer steekproefsgewijs, en loop eerst langs leerlingen die bij moment 2 twijfelden.

**Afteken-punt 2: het takenbord (groep, 0:41).** Ik kijk naar het bord van elke groep. Voor elke moet-eis staat een kaart met één eigenaar met naam, een klaar-als dat te controleren is, en een ronde, en elke leerling heeft een eigen onderdeel van het product (bijvoorbeeld scherm, logica, gegevens of test), want mijlpaal 5 en de basiseis "minstens twee eigen functies per groepslid" in [Beoordeling eindproject](../P.1-een-kans-zien/antwoorden.md#beoordeling-eindproject) rusten daarop. Ik stel één leerling één vraag: "Waar zie ik dat Lotte klaar is?" Het goede antwoord laat de kaart in de kolom Klaar zien, met het klaar-als erbij. Staat de eigenaar op "iedereen", dan teken ik niet af; de groep past het aan voor P.5.

## Zelfstandig werken

**Slides 10, 13 en 16, samen 30 minuten oefenen** (A1 8, A2 5, groepswerk 17), met de twee korte uitlegmomenten van slide 11 en 14 ertussen. Elk deel start pas na een controle: A1 na moment 2, A2 na moment 3, het groepswerk na moment 4. Valt een controle tegen, dan herhaal ik het stuk uit de kolom "Als het tegenvalt" voordat de leerlingen verder gaan.

De instructie voor het zelfstandig werken geldt voor de drie blokken (slide 10, 13 en 16) en staat voluit op slide 16. Ze telt mee in de minuten van elk blok:

- Wat: deel A1 en A2 voor iedereen, daarna deel B, C en D in de groep (A7 en E alleen voor vwo, zie de tabel).
- Hoe: deel A alleen, deel B, C en D in de groep. De eerste twee minuten van elk blok werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik teken af (afteken-punt 1 en 2) en lees het bord en de planning aan het begin van P.5. Wat niet af is, is huiswerk.
- Klaar: het bord voor ronde 3 en 4 beginnen.

| Deel | Soort | Opdracht | Richttijd | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| A1 | vastzetting | De oefenmap: starten, drie commits (stap 1 tot en met 4) | 8 minuten, opstarten en gereedschap meegeteld | in de les | in de les |
| A2 | vastzetting | Terugdraaien en de geschiedenis invullen (stap 5 en 6), afteken-punt 1 | 5 minuten | in de les | in de les |
| A7 | verdieping | Een oude versie van één bestand bekijken | 3 minuten | overslaan | in A2 als je eerder klaar bent, anders huiswerk |
| B | synthese | Rolkaart en vier werkafspraken | 5 minuten | in de les | in de les |
| C | synthese | Takenbord voor ronde 1 en 2 uit de eigen eisenlijst (afteken-punt 2) | 7 minuten | in de les | in de les |
| D | synthese | Planning van P.5 tot en met P.11 beginnen; het bord voor ronde 3 en 4 | 5 minuten in de les, de rest huiswerk | in de les en huiswerk | in de les en huiswerk |
| E | verdieping | Afhankelijkheden tekenen: welke taak moet eerst klaar zijn? | 5 minuten | overslaan | huiswerk |

Wie bij moment 2, 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan stap 1 van de oefenmap, de makkelijkste opdracht, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij deel A vraag ik "Hoe controleer je dat het programma weer 10 geeft?", bij deel C "Hoe weet iemand anders dat deze taak klaar is?".

Haalbaarheid: dit is krap, vooral A1. Deel A1 is voor een leerling die het gereedschap al kent 5 minuten, voor een leerling die het voor het eerst opent 10. Zet daarom `punten_1.py` en `punten_2.py` klaar in de gedeelde map (typen is niet het doel), plan één leerling per groep die het gereedschap kent als hulp voor de rest, en laat bij de langzaamste leerlingen stap 6 en vraag e over aan het huiswerk. Een takenbord voor ronde 1 en 2 kost een groep van vier ongeveer 6 minuten als de eisen uit P.2 en de kaarten uit P.3 klaarliggen. De werkafspraken lokken discussie uit; ik kap die niet af maar bewaak de 5 minuten.

Tijdbewaking:

- 0:10: iedereen opent het gereedschap. Wie het niet start, vraagt eerst een groepsgenoot.
- 0:15: wie nog geen eerste commit heeft, help ik eerst.
- 0:24: stap 5 af? Zo niet, dan is de rest huiswerk. Afteken-punt 1 komt langs.
- 0:34: deel C begint, 0:41: bord naar voren, afteken-punt 2.

**Huiswerk:** het bord voor ronde 3 en 4 en de planning afmaken (ongeveer 10 minuten); wat in deel A niet af was, en vraag e (ongeveer 5 minuten); een logboekregel voor deze les, drie zinnen: wat deed ik, wat deden de anderen, welke hulp of bron heb ik gebruikt (het logboek uit P.1, 2 minuten). Havo ongeveer 12 tot 17 minuten, vwo ongeveer 20 tot 25 met A7 en deel E erbij.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje, alleen, naam erop, inleveren bij de deur:

1. Schrijf een boodschap voor je commit van `percentage()` (doel 1). Goed: een boodschap die zegt wat er nu werkt, zoals "Percentage per speler geeft 80 bij 8 van 10". Fout: `update`, `fix`, `klaar`.
2. Commit 7 maakt het hele programma kapot. Wat doe je, en blijft commit 7 in de geschiedenis? (doel 2). Goed: terugdraaien; ja, hij blijft staan en er komt een commit bij.
3. Schrijf een taakkaart voor eis M1 van jullie project (doel 3). Goed: één taak, één eigenaar met naam, een klaar-als dat een ander kan controleren, een ronde.
4. Wat snap je nog niet?

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, fout … %. Is bij vraag 1 minder dan 80% goed, dan begin ik P.5 met één boodschap op het bord die ik samen met de klas verbeter, voordat de groepen het delen opzetten. Na de les sorteer ik de briefjes op vraag 3. Groepen met kaarten zonder klaar-als of met "iedereen" als eigenaar bezoek ik in P.5 het eerst, tijdens de stand-up en het delen (P.5 laat daar ruimte voor: de docent loopt rond). Bij vraag 2 geef ik een leerling die "weggooien" zegt als huiswerk een extra opdracht: stap 5 van de oefenmap opnieuw doen.

Slide 18 is de vooruitblik: in P.5 bouwt de groep de dunste lijn door het product en zet ze het delen van de versies op.

## Differentiatie havo/vwo

- **Havo:** deel A, B, C en het begin van D met de stappen op het werkblad; het gereedschap is een knoppenprogramma. De rest van D is huiswerk. De commits zijn de basis; de terminalopdrachten staan erbij maar zijn niet nodig.
- **Vwo:** deel A7 (een oude versie van één bestand bekijken met `git show` of de knoppen) en deel E (afhankelijkheden: welke taak moet eerst klaar zijn? Welke planning breekt als die taak een les uitloopt?). Eén extra vraag bij afteken-punt 1: "Waarom kan je ook een commit terugdraaien die er twee lessen geleden is?" Goed antwoord: elke versie is een foto; terugdraaien maakt een nieuwe commit met het omgekeerde van die ene wijziging.
- **Sneller klaar (beide):** het bord voor ronde 3 en 4 beginnen, en het bord vergelijken met het bord van een andere groep.
- **Meer steun nodig:** elke stap van deel A heeft de knop en de opdracht erbij op het werkblad; een groepsgenoot die het gereedschap kent, doet mee.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Commit | commit | Een versie van het werk die je vastlegt, met een boodschap | "Percentage per speler geeft 80 bij 8 van 10" | Opslaan in hetzelfde bestand |
| Geschiedenis | geschiedenis | De lijst van alle vastgelegde versies, de nieuwste bovenaan | De vier regels na het terugdraaien | Een map met kopieën als `def2` |
| Takenbord | takenbord | Een bord met per taak één eigenaar, een klaar-als en een ronde | De kaart "percentage(speler), Lotte, 8 van 10 geeft 80" | Een lijst met eisen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Versiebeheer is een slimmere kopie van de map | "Dan kopieer ik gewoon de map" | Slide 5: de klas ziet zelf dat een map met kopieën niets zegt | Slide 4 en 5: wie veranderde wat, en welke werkt? | Hypothese |
| De computer voegt wijzigingen van anderen zelf samen | Antwoord A bij moment 1 | Eerst voorspellen op slide 3, dan de animatie van slide 4 | Slide 4: opslaan in één bestand vervangt het bestand, het voegt niets samen | Hypothese |
| Terugdraaien wist de commit | "Dan is commit 3 weg" (moment 3, exit-ticket vraag 2) | Slide 11: de geschiedenis wordt bij klik 3 langer in beeld | Slide 11, klik 3: er komt een commit bij, de lijst wordt langer | Hypothese |
| Een goede boodschap beschrijft wat je deed | `fix`, `update` (moment 2, exit-ticket vraag 1) | Slide 8, klik 1: eerst denken "wat werkt er nu?" | Slide 8, klik 1: de boodschap zegt wat er nu werkt | Hypothese |
| Vastleggen is een vorm van opslaan; wat je niet vastlegt, is toch bewaard | Werkt uren zonder commit en verliest een wijziging | De regel op slide 8: leg vast als iets werkt | Slide 8, klik 2: wat niet in de geschiedenis staat, kan je niet terughalen | Hypothese |
| "Iedereen" is een eigenaar | Kaart met eigenaar "iedereen" (moment 4, exit-ticket vraag 3) | Slide 14, klik 3: één eigenaar per taak | Moment 4: als iedereen het doet, doet niemand het | Hypothese |
| Een rol maakt je de baas of je werk lichter | "Ik ben planner, dus ik bouw niet" | De rolkaart in deel B: iedereen bouwt | De rolkaart zegt: alle rollen bouwen mee. Een rol bewaakt iets, hij vervangt niets | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- P.4` vanuit `tooling/projects/informatica`). Slide 4 gebruikt het eigen onderdeel `Overschrijven`, slide 8 en 11 het eigen onderdeel `Geschiedenis` (met `vanaf` voor de stand waar de slide begint), slide 14 het eigen onderdeel `Takenbord`, slide 10, 13 en 16 `Timer`, de controles `Keuze`. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- [Werkblad](werkblad.md), één per leerling, en het groepsblad (deel B en C) één per groep. De [antwoorden](antwoorden.md) bevatten de uitvoer van de oefenmap, een ingevuld bord en de afteklijst.
- **Gereedschap voor versiebeheer (kies vóór de les, één voor de klas).** Git zelf is het gereedschap; de programma's eromheen zijn keuzes. GitHub Desktop is een knoppenprogramma voor git; Visual Studio Code heeft git ingebouwd (paneel Source Control, ook met knoppen); de terminal doet alles met opdrachten. Het deck en het werkblad hangen van geen van drieën af: ze noemen de handelingen (vastleggen, terugkijken, terugdraaien) en geven per gereedschap de knop of opdracht. Thonny heeft geen git; wie Thonny gebruikt, gebruikt voor git een van de drie anders.
- **Nakijken:** de namen van de knoppen en menu's veranderen per versie en per taalinstelling van het programma (GitHub Desktop: tabblad Changes, veld Summary, knop Commit to main, tabblad History, rechtermuisknop op een commit: Revert Changes in Commit; VS Code: Source Control, veld Message, knop Commit; terugdraaien heeft VS Code zelf niet als knop, gebruik dan de terminal met `git revert`). Controleer vooraf op één computer van de klas en zet de goede woorden in het werkblad. **Nakijken:** of git op de schoolcomputers is geïnstalleerd, en of GitHub Desktop daar geen account vraagt (het kan zonder).
- **Naam en e-mailadres in de commits.** Elke commit bevat de naam van de maker, en dat is geen geheim. Laat leerlingen een voornaam en het schooladres gebruiken (of een verzonnen adres), geen privé-adres. **Nakijken:** schoolbeleid over accounts van leerlingen bij externe diensten; deze les gebruikt er geen.
- Per groep één blad A3 voor het bord (of een digitaal bord als de school dat heeft: **nakijken:** welke tool de school toestaat). Kleine briefjes, vier kleuren.
- Python op elke computer, voor de oefenmap. Zet `punten_1.py` (stap 1) en `punten_2.py` (stap 3) klaar in de gedeelde map; de code staat in het werkblad.
- **In de terminal:** `git revert` opent zonder `--no-edit` een teksteditor (vaak vim) waar leerlingen in vastlopen; het werkblad geeft daarom `git revert --no-edit <id>`. `git show` kan een paginaprogramma openen: afsluiten met `q`. De uitvoer in de antwoorden is gemaakt met git 2.43; oudere versies tonen dezelfde regels.
- Wisbordjes en stiften (dienen de controle van elk doel), briefjes voor het exit-ticket.
- Deze les toont geen foutmelding op een slide. De uitvoer in de antwoorden is gemaakt met Python 3.13 en git 2.x.
