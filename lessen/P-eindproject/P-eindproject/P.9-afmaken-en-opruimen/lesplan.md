# Lesplan P.9: Bouwronde 4, afmaken en opruimen

| | |
| --- | --- |
| **Code** | P.9 |
| **Domein** | P Eindproject kern (samen A1, A3, D1, D2) |
| **Eindtermen** | A1 (ontwerpen en ontwikkelen: een product afmaken, de omvang bevriezen en het zo opleveren dat een ander het kan gebruiken), A3 (samenwerken: afspraken nakomen en elkaars werk testen), D1 (programmacode zo structureren dat anderen hem kunnen begrijpen en beoordelen), D2 (code herschrijven met de tests als vangnet zonder dat het gedrag verandert) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten; les 9 van een eindproject van twaalf lessen |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | P.8 Bouwronde 3: verwerken wat de demo opleverde |
| **Volgende les** | P.10 Testen met echte gebruikers |
| **Voorkennis** | de vijf vragen voor leesbare code en opknappen zonder dat de uitvoer verandert (D1.20); herschrijven in kleine stappen met de tests als vangnet, en een rode test: de laatste stap terugdraaien (D2.5); een bekend gebrek opschrijven (D1.25); de taken, het plan, de laten-liggen-lijst en het bouwlogboek met schatting en werkelijke tijd (P.8); de opdrachtkaart en een demo waarin de gebruiker bedient (P.7) |

Hoe dit meetelt voor het eindcijfer staat in het [beoordelingskader bij P.1, onder "Beoordeling eindproject"](../P.1-een-kans-zien/antwoorden.md). Er is geen tweede rubric: de bevroren lijst, de opgeruimde code en de README zijn bewijs voor de onderdelen over het product en de samenwerking.

**Wat P.1 tot en met P.8 de groep hebben gegeven** (gelezen in de lesplannen en in de antwoorden van P.1):

- P.2 en P.3: de eisenlijst (met "nu niet" en een reden) en de functiekaarten. Na P.8 zijn ze bijgewerkt (huiswerk E van P.8).
- P.4 en P.5: versiebeheer met vastleggen en delen, en het staand overleg van twee minuten met drie vragen.
- P.6: de testtabel; alle tests opnieuw doen kent de groep dus.
- P.7: de opdrachtkaart (wat de gebruiker wil doen, de hoofdtaak) en een demo waarin de gebruiker bedient.
- P.8: de taken, het bouwlogboek met schatting en werkelijke tijd (deel C van het werkblad van P.8) en de laten-liggen-lijst (deel D). Ook de tweede regelvraag begint in P.8: wie hem daar niet kreeg, krijgt hem vandaag.

Wat van deze les afhangt: P.10 verwacht dat in P.9 testers zijn geregeld en dat de groep haar bekende gebreken kan noemen. Beide staan in deze les. De steekproef op mijlpaal 8 (eisenlijst en functiekaarten bijgewerkt) doe ik zoals P.8 belooft in de eerste minuten, bij het staand overleg.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de omvang van het product **bevriezen**: **benoemen** wat nog mag (fouten herstellen, opruimen, de README) en wat niet (nieuwe functies), en wat niet af is als bekend gebrek opschrijven met een zin voor de gebruiker (begrijpen). Je laat het zien door beide te noemen op het exit-ticket en door de bevroren lijst in te vullen;
2. de code **opruimen** met de tests als vangnet: in kleine stappen (namen, constanten, dubbele code naar een functie, oude bestanden weg), na elke stap alle tests, en bij een rode test de laatste stap terugdraaien (toepassen). Je laat het zien door per stap op te schrijven wat je veranderde en of alle tests groen waren;
3. een README **schrijven** die vier vragen beantwoordt (wat en voor wie, hoe start je het, hoe doe je de hoofdtaak, wat kan het niet) en laten testen door iemand die het product niet kent (creëren). Je laat het zien door een README waarmee een andere groep het product start en de hoofdtaak doet.

Waarom dit ertoe doet: wat je inlevert is wat de gebruiker kan gebruiken, niet wat in je hoofd zit. Na deze les verandert het product niet meer, dus P.10 test wat er echt is. Een map die zichzelf uitlegt, en een product dat eerlijk zegt wat het niet kan, is het verschil tussen een schoolopdracht en iets wat iemand wil gebruiken.

De doelen komen op slide 6, na de ontdekking op slide 3 tot en met 5. Dat is een bewuste keuze: de leerlingen merken eerst zelf dat niemand kan raden welk bestand het programma is, daarna krijgt het opruimen een naam. De slide toont per doel het werkwoord en het criterium.

**Dit is een projectles, en de tijdsverdeling wijkt af van het lesmodel.** Er komt geen nieuwe Python bij. Er zijn drie kleine ideeën, elk op een eigen moment: bevriezen, opruimen als een reeks stappen met de tests als vangnet (D1.20 en D2.5, nu toegepast op het eigen product) en de README met vier vragen. De instructie duurt 15 minuten: een opening van 6 minuten (ophaalvraag, ontdekken, doelen) en drie stukken van 2, 4 en 3 minuten, elk met een controle. De rest, 30 minuten, is werk: bevriezen (7), opruimen (12) en de README met de test erop (11).

Vaste woorden staan in de tabel `Begrippen` onder "Misconcepties".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over herschrijven (D2.5), wisbordjes | Schrijft een letter, steekt op |
| 0:02 | Ontdekken | 3, 4, 5 | De map van een groep: welk bestand start het? | Voorspelt, kijkt, zegt wat de maker weet en de gebruiker niet |
| 0:05 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:06 | Uitleg stap 1 | 7 | Bevriezen: wat mag nog | Zegt mee de regels |
| 0:07 | Controle van begrip 1 | 8 | Wisbordvraag | Schrijft, steekt op |
| 0:08 | Voordoen (stap 2) | 9 | Ruimt een stuk code op in vier stappen, met een rode test | Voorspelt groen of rood, zegt de volgende stap |
| 0:11 | Controle van begrip 2 | 10 | Wisbordvraag | Schrijft, steekt op |
| 0:12 | Uitleg stap 3 en voordoen | 11, 12 | De vier vragen van een README, een voorbeeld | Noemt de vier vragen |
| 0:14 | Controle van begrip 3 | 13 | Wisbordvraag | Schrijft, steekt op |
| 0:15 | Zelfstandig werken: bevriezen | 14 | Staand overleg, tekent af (mijlpaal P.9a) | Vergelijkt schatting en werkelijk, maakt de bevroren lijst |
| 0:22 | Zelfstandig werken: opruimen | 15 | Loopt rond, stelt regelvragen | Ruimt op in stappen, tests groen |
| 0:34 | Zelfstandig werken: README | 16 | Wisselt de groepen om 0:42, tekent af (mijlpaal P.9b) | Schrijft de README, laat hem testen door een andere groep |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik op P.10 | Bewaart, vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 3 minuten, met een voorspelling halverwege. De opening van 6 minuten (slide 2 tot en met 6) wisselt steeds af met iets wat de klas doet.

Optelling: 2 + 3 + 1 + 1 + 1 + 3 + 1 + 2 + 1 + 7 + 12 + 11 + 4 + 1 = 50 minuten (ophaalvraag, ontdekken, doelen, uitleg en voordoen met controles, werken 7 + 12 + 11, exit-ticket 4 en vooruitblik 1). Bevriezen telt de eerste twee minuten als staand overleg.

Loopt de les uit: controle 3 (slide 13) vervalt als eerste; ik zeg de vier vragen zelf nog een keer. Scheelt dat te weinig, dan kort ik het opruimen in: alleen de namen, de constanten en de oude bestanden; dubbele code naar een functie wordt huiswerk. De README-test (0:42) kort ik niet in en sla ik niet over: het is het enige moment waarop iemand anders het product start zonder de maker. Het exit-ticket sla ik nooit over, en vraag 4 (testers voor P.10) niet.

## Voorkennis activeren

**Slide 2, 2 minuten.** Eén ophaalvraag uit D2.5: je herschrijft code, wat moet gelijk blijven? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (het gedrag).
- Wie A, C of D kiest (de namen, het aantal regels, de volgorde van de functies), noemt iets wat je bij herschrijven juist verandert. Vraag: "Wat verandert er dan niet?"
- Vervolgvraag, mondeling: "Hoe weet je dat het gedrag gelijk is gebleven?" Alle tests opnieuw, na elke stap.
- Tweede vraag, mondeling, uit D1.20: "Noem één van de vijf vragen voor leesbare code." Bijvoorbeeld: staat elk getal met een betekenis bovenaan als constante? Die vragen heb ik straks nodig bij het opruimen.
- Dit is geen traceervraag: de les gaat over opruimen en bewijzen met tests, niet over een nieuwe constructie. Wie A, C of D kiest, kent het doel van herschrijven nog niet.
- Brug: "Vandaag ruim je je eigen product zo op."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een map moet zichzelf uitleggen (zelf ontdekt) | Nog geen README-regels |
| 1 | 7 | Bevriezen: geen nieuwe functies meer, wel fouten, opruimen en README | Geen nieuwe regels voor versiebeheer |
| 2 | 9 | Opruimen is herschrijven in kleine stappen, met de tests als vangnet, nu op het eigen product | Geen nieuwe soorten opruimen: het zijn de vijf vragen van D1.20 en de stappen van D2.5 |
| 3 | 11, 12 | Een README beantwoordt vier vragen, voor iemand die het product niet kent | Geen uitleg van de code in de README voor de gebruiker (vwo schrijft een apart stuk voor ontwikkelaars), geen opmaak |

**Ontdekken (slide 3 tot en met 5, 3 minuten).**

1. Slide 3. Ik zeg: het is het einde van bouwronde 4, jullie leveren de map aan Dewi. Iedereen schrijft een letter op het wisbordje, A tot en met H: welk bestand start de voorraadhulp? Bordjes omhoog; ik turf.
2. Slide 4. Klik 1: het is C (`voorraad_nieuw2_def.py`), de tests zijn E. Kon Dewi dat raden? Klik 2: dezelfde map opgeruimd, met een README met de startregel.
3. Slide 5. Een leerling zegt in eigen woorden wat er gebeurde. Dan: "Een map moet zichzelf uitleggen."

**Verbinding:** op slide 5 zeg ik dat dit de les van P.7 over de bediener is, nu voor de hele map (de vorige les naar deze), en op slide 9 koppel ik de opruimstappen aan de kleine stappen met de tests als vangnet uit D2.5.

**Demo's.** Op slide 4 voorspelt de klas welk bestand het programma start. Ze let erop wat de maker weet en Dewi niet, en een leerling verklaart waarom niemand het kon raden. Op slide 9 voorspelt de klas voor klik 2 groen of rood. Ze let op de regel die verandert en op de tests, en een leerling zegt waarom de laatste stap terug moet.

Ik zeg tot slide 5 niets over regels. Vragen die helpen: "Wat weet de maker dat Dewi niet weet?" en "Wat is er veranderd, behalve de namen?"

## Voordoen (hardop denken)

**Slide 7, 1 minuut. Bevriezen.** "Bevriezen betekent: het plan is vol. Een nieuw idee schrijf je op, als idee voor later. Een fout die de hoofdtaak blokkeert herstel je wel: dat is geen nieuwe functie, dat is afmaken. Wat in P.8 niet af is en niet kritiek, wordt een bekend gebrek: dat schrijf je in de README, met één zin voor de gebruiker: wat kan ze dan doen?"

**Slide 9, 3 minuten. Opruimen in stappen.** Ik loop de code regel voor regel na en noem de waarden hardop: welke test, wat de functie teruggeeft, wat de test verwacht. Haakt een leerling af, dan draai ik de laatste stap terug en laat ik de rode test lezen. Vier stappen met de tests als vangnet, een klik per stap. Twee vragen bij elke klik: "Wat is de kleinste stap?" en "Zijn de tests nog groen?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "De waarschuwing staat op twee plekken, met een 5 erin zonder naam. Alle drie de tests slagen. Dat is mijn vangnet. Zonder tests ruim ik niet op." |
| 1 | "Stap 1: de 5 wordt MINIMUM, bovenaan. Alle tests: groen." |
| 2 | "Stap 2: de vraag 'is het bijna op?' wordt een functie. Wie denkt dat het goed gaat? ... Rood. Alle drie. Ik typte `>` in plaats van `<`. Ik repareer niet in iets wat rood is: laatste stap terugdraaien." |
| 3 | "Dezelfde stap opnieuw, nu met `<`. Groen. De vraag staat nu op één plek." |
| 4 | "Stap 3: `n`, `a` en `l` krijgen een naam: `naam`, `aantal`, `lijst`. De tests noemen alleen `verkoop` en `bestel`, dus ze blijven staan. Alle tests nog groen." |

Slotzin: "Kleine stappen zijn niet traag. Grote stappen zijn traag: dan zoek je een fout in alles."

**Slide 11 en 12, 2 minuten. De README.** "Vier vragen, in deze volgorde. Wat is het, voor wie: één of twee zinnen. Hoe start je het: de exacte regel die je typt. Hoe doe je de hoofdtaak: de opdrachtkaart van P.7, met de stappen. Wat kan het niet: de bekende gebreken, met wat Dewi dan doet." Bij slide 12 loop ik de kopjes langs: "Starten: ik kopieer de regel uit mijn terminal. Staat hier een fout in, dan start niemand het. De hoofdtaak in haar woorden: een levering invoeren, niet: functie levering gebruiken. En eerlijk zeggen wat het niet kan: zo is het een eerlijk product, geen kapot product."

## Begeleide inoefening en controle van begrip

Drie controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag op slide 2. Ik ga pas verder als ongeveer 80% het goed heeft. Bij elke vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgt de actie uit de laatste kolom en een extra voorbeeld van hetzelfde soort, en pas daarna gaat de klas werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Een groepslid heeft een leuk idee voor een knop. Wat doe je? | D (opschrijven als idee voor later) | 1 | Slide 7 terug, de eerste twee regels; het verschil tussen een nieuwe functie en een blokkerende fout |
| 2 | 10 | Na een opruimstap faalt een test. Wat doe je? | A (de laatste stap terugdraaien) | 2 | Slide 9, klik 2 en 3: voor de stap was alles groen, dus de fout zit in de stap |
| 3 | 13 | Welke zin hoort in de README voor Dewi? | C (typ in de map: python voorraadhulp.py) | 3 | Slide 11 terug; een leerling zegt bij elke optie welke vraag het beantwoordt |
| Aftekenen | 14, 16 | Mijlpaal P.9a (de bevroren lijst) en P.9b (het product af) | Zie hieronder | 1, 2, 3 | Niet aftekenen; de groep komt later in de les of in P.10 terug |

**Ik doe, wij doen, jij doet.** Het opruimen doe ik voor aan de voorraadhulp (slide 9), het bevriezen en de README doen we samen (slide 7, 11, 12 en de controles). Daarna doet elke groep het zelf, met het werkblad.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (snel bouwen, het is maar even): de leerling onderschat het werk; elke functie kost testen en uitleg. Antwoord B (in de README zetten alsof het er al is): een README die iets belooft wat er niet is, is erger dan geen README. Antwoord C (aan Dewi beloven): een belofte die je niet kunt waarmaken.
- Moment 2, antwoord B of D (de test aanpassen of weghalen): de leerling ziet de test als probleem; bij opruimen is hij het bewijs. Antwoord C (doorgaan): fouten stapelen op en het zoekgebied wordt alles (D1.23).
- Moment 3, antwoord A (de functie gebruikt een lus): uitleg van code, voor een README voor ontwikkelaars. Antwoord B (Daan en Yara vonden dit moeilijk): het gaat over de makers, niet over wat Dewi doet. Antwoord D (alles staat in de code): Dewi leest geen code.

**Mijlpaal P.9a: de bevroren lijst.** Ik teken af bij het staand overleg en de lijst (slide 14). Ik kijk of:

1. alle taken uit P.8 op de lijst staan met af of open, en de werkelijke tijd uit het bouwlogboek bij de schatting staat;
2. wat open staat en niet kritiek is, een bekend gebrek is met een reden en een zin voor de gebruiker;
3. nieuwe ideeën op de lijst voor later staan, niet in het plan.

Bij dezelfde ronde doe ik de steekproef op mijlpaal 8 (P.8, huiswerk E): ik open bij een paar groepen de eisenlijst en de functiekaarten. Staat een gebouwde eis afgevinkt en een gelaten opmerking bij "nu niet" met een reden? Zo niet, dan hoort dat bij het bijwerken van de bevroren lijst, en krijgt de groep het in deze les als eerste klus.

**Mijlpaal P.9b: het product af.** Ik teken af tijdens het schrijven van de README (slide 16). Ik kijk of:

1. alle tests staan op groen, ik laat er één draaien die ik aanwijs;
2. de map is opgeruimd: één programma, één bestand met tests, een README, oude bestanden weg of in een map `oud`;
3. de README door een andere groep is getest: de groep heeft op een lijstje wat niet lukte en wat de groep ermee deed;
4. elk lid een regelvraag heeft gehad (in P.8 of nu), met niveau 0 tot en met 3. Wie nog geen regelvraag kreeg, krijgt hem nu.

## Zelfstandig werken

**Slide 14, 15 en 16, samen 30 minuten**: bevriezen (7 minuten, met staand overleg), opruimen (12) en de README met de test (11). Begin pas als controle 1 en 2 goed gingen. Valt dat tegen, dan nog een voorbeeld van de klas zelf op het bord.

De instructie telt mee in de 30 minuten. Ik geef hem één keer, bij slide 14, en hij geldt voor alle drie de stukken:

- Wat: deel A, B en C van het werkblad, per route zoals in de tabel.
- Hoe: in de eigen groep. De eerste twee minuten van elk stuk werkt iedereen zonder hulp, behalve het staand overleg.
- Hoe lang: 7, 12 en 11 minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan een groepslid, dan ik.
- Het werk: ik teken af bij P.9a en P.9b en loop mee. Deel D en E zijn huiswerk.
- Klaar: de README van een andere groep lezen (extra).

Slides 14, 15 en 16 tonen elk de vier stappen van dat stuk (hoogstens zeven woorden per punt). De zes punten kunnen niet allemaal op één slide zonder de stappen van de taak te verdringen, dus de rest zeg ik.

| Stap op het werkblad | Soort | Inhoud | Richttijd | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| A | vastzetting | Schatting en werkelijk vergelijken, bevroren lijst met bekende gebreken | 5 minuten, na het staand overleg van 2 | in de les | in de les, plus een zin over wat de afwijking betekent |
| B | vastzetting (vwo ook verdieping) | Alle tests groen, opruimen met de vijf vragen, oude bestanden weg | 12 minuten | namen, constanten, commentaar, bestanden | ook dubbele code naar een functie (D2.5), met tests vooraf |
| C | synthese | De README schrijven en testen door een andere groep | 11 minuten (8 schrijven, 3 testen) | de vier vragen | de vier vragen en een stuk voor ontwikkelaars |
| D | vastzetting | Wat de test opleverde verwerken | thuis | 5 minuten | 10 minuten |
| E | vastzetting | Opruimen en README afmaken | thuis | 15 minuten | 20 minuten |

Een groep die bij controle 1 of 2 onder de 80% zat, begint met mij aan de eerste stap van deel B (alle tests groen) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak en geen cijfer: bij deel B "Wat was je laatste stap, en wat zeiden de tests?" en bij deel C "Hoe weet je dat een ander dit kan starten?". Het werkblad heeft geen opdrachtletters die code traceren of uitleggen: het opruimen in deel B is schrijven aan de eigen code, na het voorbeeld op slide 9 (voordoen) en de vijf vragen als aanvulling. Daarom staan er geen labels traceren, uitleggen of schrijven.

Haalbaarheid: de computers staan aan en het programma staat open voordat de les begint; opstarten kost geen minuten. Opruimen in 12 minuten is genoeg voor de namen, de constanten, het commentaar boven de functies en de oude bestanden. Dubbele code naar een functie kost een groep van vwo ongeveer 15 minuten per plek, met tests: dat is deels huiswerk. Een groep waarvan de tests niet groen zijn, herstelt eerst de test of de fout; die tijd gaat af van het opruimen, niet van de README.

Tijdbewaking:

- 0:15: "Staand overleg: wat is af, wat is open, waar kan ik hulp bij gebruiken?"
- 0:17: "Bevriezen: schatting tegen werkelijk, de lijst. Hand omhoog voor mijlpaal P.9a."
- 0:22: "Opruimen. Eerst alle tests groen. Eén stap, alle tests."
- 0:30: "Nog vier minuten opruimen. Wat niet lukt, is huiswerk."
- 0:34: "README. Vier vragen, in deze volgorde."
- 0:42: "De groepen wisselen. Een ander leest alleen de README. Makers zwijgen."
- 0:45: "Bewaar en deel."

Wat ik veel zie, en wat ik dan vraag:

- "Nog één kleine functie": "Staat die op je lijst? Dan valt er iets af. Zo niet: idee voor later."
- Opruimen zonder tests: "Welke test laat zien dat het gedrag gelijk blijft?"
- Een grote opruimbeurt in één keer: "Wat was je laatste stap, en wat zeiden de tests?"
- Een README die de code uitlegt: "Wie leest dit? Dewi?" Zet het in het stuk voor ontwikkelaars.
- Een README die klopt op de laptop van de maker: "Werkt het ook bij de groep die jullie test, uit de gedeelde versie?"

**Huiswerk:** het opruimen en de README afmaken, de bevroren lijst bijwerken en de README-meldingen van de testende groep verwerken. Havo ongeveer 20 minuten. Vwo ongeveer 30 minuten: ook dubbele code in functies en een stuk voor ontwikkelaars in de README.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Eerst bewaren en delen (vastleggen en delen zoals in P.4). Dan vier vragen op een briefje, alleen, naam erop, inleveren bij de deur:

1. Wat mag na het bevriezen nog wel, en wat niet? (doel 1)
2. Je ruimt op en een test faalt. Wat doe je, en waarom? (doel 2)
3. Noem de vier vragen waar een README antwoord op geeft. (doel 3)
4. Wie test jullie in P.10, en wanneer? Namen en een moment. (geen leerdoel: regelt de testers voor P.10)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: terugdraaien … %, de test aanpassen of weghalen … %, anders … %. Vraag 3: alle vier de vragen … %, minder … %. Is minder dan 80% goed bij vraag 2, dan begin ik P.10 met één kort voorbeeld op het bord: een opruimstap die een test rood maakt, en de klas zegt wat de eerste stap is. Is minder dan 80% goed bij vraag 3, dan lees ik aan het begin van P.10 één README voor en vraagt een leerling welke van de vier vragen ontbreekt.

Na de les sorteer ik de briefjes op vraag 4. Een groep zonder testers spreek ik voor P.10 aan: testers regelen kost een of twee dagen, en plan B is een klasgenoot uit een andere groep die de doelgroep het best benadert (zie het lesplan van P.10). Vraag 2 laat zien wie "terugdraaien" kent; wie de test aanpast, krijgt in P.10 een extra vraag bij het bekende-gebrek-lijstje.

Slide 18 is de vooruitblik: volgende les testen echte gebruikers het product; zorg dat ze er zijn.

Doel 3 (creëren) toets ik niet alleen met vraag 3: de README-test van een andere groep (mijlpaal P.9b) laat zien of de README ook werkt. Vraag 3 laat zien of de leerling de vier vragen kent.

## Differentiatie havo/vwo

- **Havo:** (soort: vastzetting) de vijf vragen van D1.20 op het hele product (namen, constanten, commentaar boven de functies, opbouw, oude bestanden weg), de README met de vier vragen, de bevroren lijst met minstens één bekend gebrek en de schatting tegen werkelijk voor drie taken.
- **Vwo:** (soort: vastzetting en verdieping) ook dubbele code naar een functie (D2.5) en bij elke opruimstap alle tests, met één test erbij voor de nieuwe functie; de README met de vier vragen en een stuk "voor ontwikkelaars" (welk bestand doet wat, hoe draai je de tests); bij schatting tegen werkelijk een zin over wat de afwijking zegt voor een volgend project.
- **Sneller klaar (beide):** (soort: verdieping) de README van een andere groep lezen en alleen met die README het product starten; opschrijven wat ontbrak. Niet aan het product werken.
- **Meer steun nodig:** het werkblad geeft per README-kop een beginzin. De docent begint met de tests: eerst alles groen, dan pas opruimen. Een groep die nog een blokkerende fout heeft, herstelt die eerst; het opruimen is dan huiswerk.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Bevriezen | bevriezen | Afspreken dat er geen nieuwe functies meer bijkomen; een idee gaat op de lijst voor later | Een knopidee opschrijven als idee voor later | Het idee er toch even bij bouwen |
| Bekend gebrek | bekend gebrek | Iets wat het product niet kan of fout doet, dat we weten en laten liggen (D1.25, P.10) | De zoekfunctie die er niet is, met de zin "Blader met kiezen 1" | Een fout die de hoofdtaak blokkeert |
| Opruimen | opruimen | De code veranderen zonder het gedrag te veranderen: de vijf vragen van D1.20 in de kleine stappen van D2.5 | `5` vervangen door `MINIMUM` | Er een knop bij bouwen |
| README | README | Een tekstbestand in de map dat een ander vertelt hoe hij het product gebruikt | De startregel `python voorraadhulp.py` | Uitleg van wat elke functie doet |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Opruimen is nog even iets bijbouwen | "Ik maak er ook meteen een knop bij" | Slide 7 en controle 1 | Slide 7 en controle 1: opruimen verandert het gedrag niet | Hypothese |
| Een rode test is een slechte test | Antwoord B of D bij controle 2 | Slide 9, klik 2: de rode test als bewijs | Bij opruimen mag het gedrag niet veranderen, dus de test heeft gelijk (D2.5) | Hypothese |
| Een README beschrijft de code | De README legt de functies uit | Slide 11: vier vragen, voor iemand die de code niet leest | De lezer is Dewi: wat is het, hoe start je het, hoe doe je de hoofdtaak, wat kan het niet | Hypothese |
| Wat niet af is, mag je verzwijgen | Een README zonder "kan het nog niet" | Slide 7: niet af wordt bekend gebrek | Slide 12: eerlijk zeggen wat het niet kan, en wat de gebruiker dan doet | Hypothese |
| Mijn map is duidelijk | De groep test hem niet | Slide 4 en 5: niemand kon het bestand raden | De README-test: iemand anders start hem alleen met de README | Hypothese |
| De schatting klopte bijna | Geen vergelijking met het logboek | Deel A: schatting en werkelijk naast elkaar | De factor 1,5 uit P.8 is een vuistregel, geen wet | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- P.9` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling: bevriezen (A), opruimen (B), de README (C), wat de test opleverde (D) en het huiswerk (E).
- [Antwoorden](antwoorden.md): het opruimvoorbeeld met de tests, de README van de voorraadhulp, criteria voor mijlpaal P.9a en P.9b, voorbeeldantwoorden op het exit-ticket.
- Een computer per groep met het product open, en de gedeelde versie. Voor de README-test: een tweede computer of de computer van de andere groep. De koppeling van de groepen voor de README-test, vooraf gemaakt. Het plan en het bouwlogboek uit P.8.
- Wisbordjes en stiften (dienen elk controlemoment), naamstokjes, briefjes voor het exit-ticket, mijn lijst voor de regelvragen.
- Slide 4 gebruikt het eigen onderdeel `Mapkeuze` (dient doel 3: een map die zichzelf uitlegt), slide 9 het gedeelde onderdeel `Vangnet` (in `addon/components/`; dient doel 2: de tests als vangnet). Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. De voorraadhulp en de groep zijn verzonnen.
- Deze les toont geen foutmelding van Python op een slide. De code op slide 9 is uitgevoerd: alle drie de tests slagen in elke stand behalve in stand 2, waar `>` in plaats van `<` alle drie laat falen.
