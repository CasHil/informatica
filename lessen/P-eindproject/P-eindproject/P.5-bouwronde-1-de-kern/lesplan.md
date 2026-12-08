# Lesplan P.5: Bouwronde 1, de kern

| | |
| --- | --- |
| **Code** | P.5 |
| **Domein** | P Eindproject kern |
| **Eindtermen** | A1 (ontwerpen en ontwikkelen: in stappen bouwen volgens het eigen ontwerp), A3 (samenwerken: werk verdelen, vastleggen en samenbrengen), D1 (programmacomponenten ontwikkelen: de kern uit functies bouwen), D2 (de eigen componenten testen en een fout inperken) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten; les 5 van het eindproject van 12 lessen |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | P.4 Samenwerken: taken, planning en versiebeheer |
| **Volgende les** | P.6 Bouwronde 2: verder bouwen en testen |
| **Voorkennis** | het takenbord uit P.4: een taak heeft één eigenaar, een klaar-als en een ronde; vastleggen met een goede boodschap en terugdraaien (P.4); een geraamte met voorlopige versies en proefgegevens (D1.19, D1.23); een functie los testen en het zoekgebied (D1.23); `import` van een bibliotheek en de punt (D1.21); `assert` (D2.3); de vijf stappen van het debuggen (D2.2); uit P.2 en P.3: eisen met acceptatiecriteria en functiekaarten per onderdeel |

**Aanname over P.1 tot en met P.3** (gelezen in de lesplannen en in de antwoorden van P.1). P.2 levert een eisenlijst met moet, zou moeten, kan en nu niet, en bij elke moet-eis een acceptatiecriterium als Als-dan met echte getallen. P.3 levert schetsen van de schermen, gegevens met een voorbeeld en functiekaarten met een voorbeeldaanroep. De eisen in deze lessen hebben een code (M1, M2, M3 voor moet-eisen) die ik voor het voorbeeld verzin; een groep mag eigen codes of nummers gebruiken. De indeling in scherm, logica en gegevens is mijn eigen keuze om het werk te verdelen; ze volgt P.3 (schetsen, functiekaarten, gegevens) en is niet hetzelfde als de drie lagen van E1 (toepassing, besturingssysteem, hardware).

**Het voorbeeldproduct** is de aanwezigheidslijst voor Noor, trainer van een jeugdteam, zoals in P.4. M1 (moet): het percentage aanwezig per speler tonen. De dunste lijn is M1 met twee proefspelers: Mila (8 van 10) en Joep (5 van 10). De leerlingen in het voorbeeld heten Sam, Yara, Daan en Lotte.

**Mijlpaal.** De mijlpaal van deze les is **mijlpaal 5: de kern draait** (het geraamte draait; minstens de eerste moet-eis werkt; elke leerling heeft een eigen onderdeel dat hij typte; groep, steekproef door docent), uit [Beoordeling eindproject](../P.1-een-kans-zien/antwoorden.md#beoordeling-eindproject). Het afteken-punt hieronder is die mijlpaal; deze les bouwt er geen tweede raamwerk naast.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de dunste lijn van het eigen product **aanwijzen** (toepassen): één moet-eis die door alle onderdelen loopt, met een voorlopige versie voor wat nog niet echt is. Je laat het zien door de eis, de onderdelen en wat nog voorlopig is op het groepsblad te zetten (opdracht 3, exit-ticket vraag 1);
2. **beoordelen** of de kern klaar is (evalueren): als het acceptatiecriterium van die eis slaagt, gecontroleerd door iemand die de code niet schreef. Je laat het zien door bij een criterium dat niet slaagt te zeggen dat de kern niet klaar is, en wat je dan doet (controle 3, exit-ticket vraag 2);
3. een stand-up van twee minuten **opstellen** met drie vragen: vorige les, nu, blokkade (toepassen). Je laat het zien door elke vraag in één zin te beantwoorden (controle 4, exit-ticket vraag 3). Het bord bijwerken doet de planner in de les.

Waarom dit ertoe doet: de groep heeft negen lessen. In P.7 laat iedere groep een demo zien. Een groep die alle onderdelen tegelijk bouwt, heeft dan niets dat werkt; een groep met een dunste lijn heeft iets te laten zien, en gebruikers kunnen reageren voordat het te laat is. Het is het bouwen van D1.19 ("eerst het geraamte"), nu met drie of vier mensen tegelijk.

De doelen komen op slide 6, na de ontdekking. De leerlingen vinden eerst zelf dat het niet gaat om hoeveel je bouwt in ronde 1, maar om wanneer er iets werkt. Daarna krijgt het een naam. De slide toont per doel het werkwoord en het criterium.

**Dit is een bouwles, en de tijdsverdeling wijkt af van het lesmodel.** De klassikale instructie is 15 minuten (slide 2 tot en met 11, met de uitleg van de stand-up erbij), daarna 31 minuten bouwen (twee delen van 14 minuten en een integratiemoment van 3 minuten) en 4 minuten exit-ticket. Het importeren van een eigen bestand staat niet in de instructie maar op het werkblad bij opdracht 5. Er is geen aparte begeleide inoefening: het geraamte dat de groep samen bouwt op één scherm, is dat. P.4 kondigde aan dat P.5 begint met het delen van versies; hier komt dat na de ontdekking en de instructie (0:18), omdat de les eerst moet laten zien waar de groep naartoe bouwt. De stand-up (0:15) komt er nog voor.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de taakkaart, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:02 | Ontdekken | 3, 4, 5 | Laat drie vakjes kiezen, speelt twee plannen af, geeft het een naam | Kiest in de groep, voorspelt ja of nee |
| 0:06 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:07 | Uitleg stap 1 en voordoen | 7 | Bouwt het geraamte en maakt één functie echt, met de kern-test | Voorspelt wat er verandert |
| 0:11 | Controle van begrip 2 en 3 | 8, 9 | Twee wisbordvragen: wat bouw je eerst, wanneer is de kern klaar | Schrijft, steekt op |
| 0:13 | Uitleg stap 3 en controle 4 | 10, 11 | Legt de stand-up uit, doet er één voor, wisbordvraag | Schrijft de drie vragen, schrijft een letter |
| 0:15 | Zelfstandig werken, deel 1 (opdracht 2 tot en met 5) | 12 | Loopt rond, helpt bij het delen | Stand-up, delen opzetten, geraamte samen bouwen |
| 0:29 | Integratie | 13 | Zegt wat er gebeurt als alles samenkomt | Legt vast, deelt, haalt op, voert uit |
| 0:32 | Zelfstandig werken, deel 2 (opdracht 6 en 7) | 14 | Loopt rond, tekent de kern af | Maakt de eigen functie echt, test, deelt |
| 0:46 | Afsluiting (exit-ticket) | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 4 minuten, met een klik per stand waarbij de klas voorspelt wat er verandert.

Optelling: 2 + 4 + 1 + 4 + 2 + 2 + 14 + 3 + 14 + 4 = 50 minuten (voorkennis, ontdekken, doelen, voordoen, controle 2 en 3, stand-up met controle 4, deel 1, integratie, deel 2, exit-ticket).

Loopt de les uit: de stand-up (slide 10) doe ik dan zonder slide, in één zin, en controle 4 (slide 11) vervalt: de eerste stand-up in deel 1 is de controle. Scheelt dat te weinig, dan doe ik slide 4 (de twee plannen) in drie klikken in plaats van vier. Controle 2 en 3 en het exit-ticket sla ik nooit over. Het bouwen zelf kort ik niet in; wat niet af is, komt in de eerste minuten van P.6. Valt er tijd weg in deel 2, dan vervalt opdracht 8 (vwo) en wordt de integratie 2 minuten.

## Voorkennis activeren

**Slide 2, 2 minuten.** Eén ophaalvraag uit P.4: wat hoort op elke taakkaart? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (één eigenaar, een klaar-als en een ronde).
- Wie B kiest, maakt een lijstje, geen bord. Het klaar-als is wat de kaart bruikbaar maakt.
- Wie C kiest, denkt aan schatten van uren; dat doen we niet.
- Wie D kiest, mengt het bord met het cijfer: een kaart krijgt geen cijfer.
- Tweede vraag, mondeling, uit D2.3 (een eerdere unit): "Wat gebeurt er als de test `assert percentage(speler) == 80` niet waar is?" Een `AssertionError`. Dat heb ik straks nodig bij de kern-test. Wie "niets" zegt, denkt dat `assert` alleen controleert: terug naar D2.3, de drie asserts van dat voorbeeld.
- De opener blijft de taakkaartvraag, omdat de les over werkwijze gaat. De mondelinge vraag hierboven is de traceervraag over code.
- Brug: "Jullie bord ligt klaar. Vandaag begint het bouwen. De vraag is: waar begin je?"

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds een controle.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Wat telt in ronde 1 is wanneer er iets werkt, niet hoeveel je bouwt. De dunste lijn: één eis door alle onderdelen (zelf ontdekt) | Geen term "walking skeleton" of "MVP" |
| 1 | 7 | De dunste lijn bouw je met een geraamte met voorlopige versies, daarna één functie echt, los getest | Geen nieuwe Python; alleen hoe je de stappen van D1.19 en D1.23 samen doet |
| 2 | 7, 9 | De kern is klaar als het acceptatiecriterium van de eis slaagt, gezien door iemand die de code niet schreef | Geen cijfer voor de kern; geen "bijna klaar" |
| 3 | 10 | Een stand-up: twee minuten, staand, drie vragen, een zin per vraag | Geen scrum, geen retrospective, geen schattingen |
| 4 | werkblad | Een eigen bestand importeer je net als `random` (een zin van de docent en het voorbeeld bij opdracht 5, geen slide) | Geen `from ... import`, geen mappen met bestanden erin, geen pakketten |

Bewust niet in deze les:

- **Samenvoegen van conflicten.** Werkt iemand toch in andermans bestand en loopt het delen vast met een melding over een conflict, dan roept de groep mij. Het idee: één taak, één eigenaar, één bestand maakt dit bijna onmogelijk (P.4). Gebeurt het toch, dan help ik de groep ter plekke; er is geen les over.
- **Vertakkingen.** Iedereen werkt op dezelfde lijn (`main`).
- **Alle moet-eisen.** Alleen de dunste lijn. P.6 doet de rest.

**Ontdekken (slide 3 tot en met 5, 4 minuten).**

1. Slide 3 (1 minuut): in dit spel heeft de groep negen vakjes (drie eisen en drie onderdelen) en drie rondes; in ronde 1 passen er drie. Het echte project heeft vier bouwrondes, het spel is kleiner. Per groep een halve minuut: kies er drie en schrijf ze op het groepsblad (opdracht 1). Praten mag. Ik vraag daarna twee groepen, liefst een met een rij en een met een kolom: "Waarom die drie?" Ik zeg nog niet wat beter is.
2. Slide 4 (2 minuten): de animatie. Voor klik 1 stel ik de voorspelling (controle 1): "Kan Noor na ronde 1 iets proberen bij plan A? En bij plan B? Ja of nee op je bordje." De klas let op wanneer er iets werkt dat Noor kan proberen. Bij klik 1 zien ze dat plan A alleen gegevens heeft, plan B één eis van scherm tot gegevens. Klik 2 en 3: dezelfde hoeveelheid werk; bij plan A werkt er pas in ronde 3 iets. Klik 4: het verschil is wanneer iets werkt, en dus wanneer Noor kan zeggen "dit bedoelde ik niet". Een leerling verklaart het verschil in eigen woorden.
3. Slide 5 (1 minuut): de dunste lijn.

**Verbinding:** op slide 7 koppel ik het geraamte met voorlopige versies aan "eerst het geraamte" van D1.19 (een eerdere unit), nu met een groep, en de kern-test aan het acceptatiecriterium uit P.2 (van de vorige lessen naar deze).

Ik zeg tot slide 5 niets over geraamte of voorlopige versies. Vragen die helpen: "Wanneer wil je horen dat je het verkeerd begrepen hebt, na ronde 1 of na ronde 3?"

## Voordoen (hardop denken)

**Slide 7, 4 minuten (0:07 tot 0:11).** Eén klik per stand. Ik doe M1 van de aanwezigheidslijst voor; elke groep doet straks hetzelfde met de eigen eis. In de editor staan vier bestanden: `gegevens.py`, `logica.py`, `scherm.py` en `hoofd.py`. De slide laat ze als één stuk zien, zodat het op het scherm past.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik maak niet alles echt. Elk onderdeel krijgt een voorlopige versie: de proefgegevens zijn de gegevens, `percentage` geeft altijd 0, het scherm print wat het krijgt. Ik voer uit: Mila 0, Joep 0. Het draait van begin tot eind. De twee tests zijn nog rood, dat klopt." |
| 1 | "Nu maak ik één functie echt: `percentage`. Het deel dat aanwezig was, keer honderd. Los getest: 80 en 50, beide groen. Als het nu misgaat, zit het in deze regel: het zoekgebied." |
| 2 | "Dan het scherm: naam, spatie, het procentteken. De hele lijn draait: Mila 80%, Joep 50%." |
| 3 | "Is dit de kern? Ik kijk naar het acceptatiecriterium van M1 uit P.2: Mila met 8 van 10 toont 80%. Dat klopt. Maar ik schreef het zelf. Daarom laat ik Daan het uitvoeren en lezen. Nu is de kern klaar." |

Slotzin: "Eerst een lijn die werkt, hoe dun ook. Dan pas breed."

Bij de klikken laat ik de klas voorspellen wat er verandert. Ze letten op welke test groen wordt en op wat het scherm laat zien. Bij klik 3 verklaart een leerling waarom de kern pas hier klaar is en niet bij klik 2.

**Code nalopen.** Bij elke klik loop ik de code regel voor regel na en zeg ik de waarden hardop: "`deel` is 8 gedeeld door 10, dat is 0,8. Keer honderd is 80." Haakt een leerling af (kan de regel niet aanwijzen of de waarde niet noemen), dan ga ik een klik terug en vraag ik een leerling de waarde van `deel` te noemen.

**Slide 10, 1 minuut. De stand-up.** Ik doe er één voor, in drie korte zinnen: "Vorige les: `percentage()` af en getest. Nu: `toon_percentages()`. Vast: ik wacht op de lijst van Yara." De planner van de groep houdt de tijd en werkt het bord bij. Een blokkade noteert de planner op het bord; er wordt in de stand-up niet over gepraat.

**Een bestand importeren (op het werkblad, bij opdracht 5, geen slide).** Een zin hardop bij de groepen die erom vragen: "Je kent `import random` en `random.randint`. Een bestand van jezelf werkt net zo: `import logica` en dan `logica.percentage(speler)`. Het bestand heet `logica.py`, in de import laat je `.py` weg. Het staat in dezelfde map." Het hele geraamte van het voorbeeld staat op het werkblad (opdracht 5) en in de antwoorden.

## Begeleide inoefening en controle van begrip

Vier controlemomenten, naast de ophaalvraag. Bij moment 2, 3 en 4 ga ik pas verder als ongeveer 80% het goed heeft. Moment 1 is een voorspelling en heeft geen norm. Bij elk moment antwoordt iedereen tegelijk op een wisbordje. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig (naamstokjes). "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, vóór het zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 4 | Kan Noor na ronde 1 iets proberen bij plan A? En bij B? | A: nee, B: ja | Voorspelling, geen doel | Niets: klik 1 laat het zien |
| 2 | 8 | Wat bouw je eerst in ronde 1? | B (één eis door alle onderdelen, met voorlopige versies) | 1 | Slide 4, klik 1 terug |
| 3 | 9 | Wanneer is de kern klaar? | C (als het criterium van M1 slaagt, gezien door een ander) | 2 | Slide 7, klik 3 terug |
| 4 | 11 | Welk antwoord hoort in een stand-up? | D (Af: percentage(). Nu: scherm. Vast: wacht op de lijst) | 3 | Slide 10 terug, en samen een stand-up opschrijven voor één leerling |

**Ik doe, wij doen, jij doet.** Ik doe voor (slide 7 en 10). De klas doet mee bij elke controle. In deel 1 van het practicum doet de groep het geraamte samen, op één scherm, met één typer en meelezers, zoals in D1.23: dat is het "wij doen". Deel 2 is "jij doet": elke leerling maakt de eigen functie.

Wat de foute antwoorden betekenen:

- Moment 1: wie bij plan A "ja" zegt, ziet gegevens als iets wat Noor kan proberen. Het is de eerste keer dat de leerling een onderdeel als "niet zichtbaar" ziet.
- Moment 2, antwoord A of C (alle schermen of alle logica): de leerling bouwt een onderdeel. Antwoord D (het bewaren): hij bouwt een zou-moeten-eis (S1) voordat de kern werkt.
- Moment 3, antwoord A (alle functies getypt): de leerling telt regels in plaats van resultaat. Antwoord B (mooi scherm): hij verwart af met mooi. Antwoord D (de docent zegt het): het criterium zegt het, niet ik.
- Moment 4, antwoord A of B: er staat geen informatie in die een ander kan gebruiken. Antwoord C: eerlijk, maar zonder wat er wel af is en wat je tegenhoudt.

**Afteken-punt: de kern werkt (groep, 0:46, of in de eerste minuten van P.6).** De groep steekt de hand op. Ik doe vier dingen:

1. Ik laat iemand die de functie niet bouwde de dunste lijn uitvoeren op de gedeelde versie (na ophalen), en het acceptatiecriterium van de eis nalopen. Slaagt het: door.
2. Ik kijk naar de geschiedenis: elke leerling heeft minstens één commit met een boodschap die zegt wat er nu werkt.
3. Ik kijk naar het bord: de taken van ronde 1 staan in Klaar, of in Bezig met een reden.
4. Ik stel één leerling één regelvraag: ik wijs een regel aan in een functie die een ander typte: "Wat doet deze regel, en wat zegt de functiekaart?" Ik noteer de naam en rouleer per les.

Wie het afteken-punt niet haalt, krijgt het in de eerste minuten van P.6, na de stand-up. Een kern die niet slaagt, is geen mislukking: de groep zoekt met de vijf stappen van D2.2 het zoekgebied.

## Zelfstandig werken

**Slide 12 en 14, samen 28 minuten**, met de integratie van slide 13 ertussen (3 minuten). Begin pas als moment 2 en 3 goed gingen. Valt dat tegen, dan eerst slide 7 (klik 0 en 1) nog een keer en de groep kiest samen de dunste lijn van het eigen product op het groepsblad.

De instructie telt mee in de minuten en staat ook op de slides 12 en 14. Ik zeg de zes punten:

- Wat: deel 1 opdracht 2 tot en met 5, deel 2 opdracht 6 en 7, vwo ook opdracht 8. Vindt een groep de dunste lijn lastig, dan begint ze met opdracht 3.
- Hoe: in de groep, met opdracht 2 en 6 eerst alleen. De eerste twee minuten van elk deel werkt iedereen zonder hulp (de stand-up is in deel 1 die twee minuten) en loop ik alleen rond.
- Hoe lang: veertien minuten per deel, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik loop langs het bord en teken de kern af bij het afteken-punt. Wat in de les niet af komt, is huiswerk.
- Klaar: de volgende taak van het bord beginnen, of een tweede test voor de eigen functie.

| Opdracht op het werkblad | Soort | Inhoud | Richttijd | Deel |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Stand-up in de groep | 2 minuten | 1 |
| 3 | verdieping | De dunste lijn kiezen en op het groepsblad zetten (de groep koos al bij opdracht 1) | 1 minuut | 1 |
| 4 | vastzetting | Het delen opzetten: ophalen, werken, vastleggen, delen (docent heeft vooraf klaargezet) | 3 minuten | 1 |
| 5 | synthese | Het geraamte samen bouwen met voorlopige versies, vastleggen, delen, ophalen | 8 minuten | 1 |
| | | Integratie: iedereen deelt, één persoon haalt op en voert uit | 3 minuten | integratie |
| 6 | synthese | De eigen functie echt maken, los testen, vastleggen en delen | 10 minuten | 2 |
| 7 | vastzetting | Het criterium van de eis nalopen door een ander, bord bijwerken, afteken-punt | 4 minuten | 2 |
| 8 | verdieping | Klopt de lijn met de onderdelen? (alleen vwo) | 3 minuten, in plaats van een deel van opdracht 6 als die al af is | 2 |

Wie bij moment 2 of 3 fout had, werkt de eerste minuten met mij aan opdracht 3, de makkelijkste, en gaat daarna met de groep verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 5 en 6 vraag ik "Hoe controleer je dat?", bij opdracht 3 "Wat is je volgende stap?".

Haalbaarheid: dit is krap, en het delen zet de toon. De tijden zijn inclusief het opstarten van de computer en het openen van het programma. Zonder voorbereiding (een lege repository per groep, een ingestelde gebruikersnaam en een geïnstalleerd gereedschap) gaat er 10 minuten aan het delen op in plaats van 3; zet dat dus vooraf klaar (Materiaal). Deel 1 is 2 + 1 + 3 + 8 = 14 minuten. Het geraamte van de aanwezigheidslijst is 25 regels in vier bestanden en een groep van vier bouwt dat in 8 minuten, vastleggen en ophalen meegeteld, als de functiekaarten klaarliggen. Deel 2 is 10 + 4 = 14 minuten: één functie echt maken en testen, daarna de kern laten nalopen. Een groep met een grotere dunste lijn rondt de kern af in de eerste minuten van P.6; dat is zo gepland.

Tijdbewaking:

- 0:15: stand-up (opdracht 2). De planner houdt de tijd, ik loop langs het bord.
- 0:21: wie het delen nog niet werkend heeft, help ik eerst.
- 0:26: wie nog geen draaiend geraamte heeft, help ik eerst. Meestal ontbreekt er een `import` (een `NameError` of `ModuleNotFoundError`).
- 0:29: integratie (slide 13).
- 0:42: opdracht 7, het criterium laten nalopen.
- 0:44: "Leg vast met een goede boodschap en deel. Planner, werk het bord bij."

Wat ik veel zie, en wat ik dan vraag:

- Een leerling die meteen zijn onderdeel echt maakt: "Draait het hele geraamte al?"
- Een groep die drie eisen tegelijk wil beginnen: "Welke is de dunste lijn? De rest staat op het bord voor P.6."
- Een boodschap als `update`: "Wat werkt er nu?"
- "Mijn deel werkt, de rest niet": "Heb je het hele geraamte opgehaald voor je het uitvoerde?"
- Delen wordt geweigerd ("rejected" of een melding in het knoppenprogramma): "Heb je eerst opgehaald?" Haal op, voer uit, en deel opnieuw.

Ik geef geen code. Ik wijs naar de functiekaart of naar het klaar-als.

Het werkblad zet de hulpkaart bovenaan. De labels traceren, uitleggen en schrijven zet ik niet achter de opdrachten: de opdrachten zijn projectwerk aan het eigen product, en de code in de les is één voorbeeld, geen reeks nieuwe constructies.

**Huiswerk:** de eigen taak afmaken (als hij niet af is), het bord bijwerken, de eigen stand-up voor P.6 opschrijven in drie zinnen en een logboekregel schrijven (drie vragen uit P.1). Havo ongeveer 10 tot 15 minuten, vwo ongeveer 15 minuten (opdracht 8 erbij als die in de les niet af kwam).

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Eerst vastleggen en delen. Dan vier vragen op een briefje, alleen, naam erop, inleveren bij de deur:

1. Wat is de dunste lijn van jullie product? (doel 1) Goed: één eis, door welke onderdelen, en wat nog voorlopig is. Fout: een onderdeel, of alle eisen.
2. Het criterium van M1 slaagt niet. Is de kern klaar, en wat doe je? (doel 2) Goed: nee; zoek het zoekgebied met de stappen van D2.2.
3. Schrijf je stand-up voor P.6 in drie zinnen. (doel 3) Goed: vorige les, nu, blokkade, elk één zin.
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, een onderdeel … %, alle eisen … %. Vraag 2: nee … %, ja … %. Vraag 3: drie zinnen met inhoud … %, "het gaat goed" … %. Is minder dan 80% goed bij vraag 1, dan begin ik P.6 bij die groepen met één vraag tijdens de stand-up: "Wat kan jullie gebruiker nu proberen?" Is minder dan 80% goed bij vraag 3, dan laat ik in de stand-up van P.6 eerst één goede en één zwakke stand-up horen. Wie "het gaat goed" schrijft, krijgt de vraag: "Wat deed je dan precies?"

Slide 16 is de vooruitblik: P.6 begint met een stand-up, en dan krijgt elke eis een test.

## Differentiatie havo/vwo

- **Havo:** de dunste lijn met de voorlopige versies uit het voorbeeld op het werkblad als model (opdracht 3 en 5, synthese met voorbeeld); een test voor de eigen functie (opdracht 6, synthese).
- **Vwo:** daarnaast opdracht 8 (verdieping): controleer dat de lijn de regel van de onderdelen volgt (verwant aan de onderdelen van E1): scherm roept logica aan, logica leest gegevens, nooit andersom. Welk bestand importeert welk? Teken het op het groepsblad.
- **Sneller klaar (beide):** de eerstvolgende taak van het bord beginnen met een voorlopige versie; of een tweede test voor de eigen functie (een randgeval uit D1.23).
- **Meer steun nodig:** het voorbeeld van de aanwezigheidslijst met alle vier bestanden staat op het werkblad (opdracht 5); een leerling die vastloopt, kopieert eerst het geraamte en past de namen aan.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Dunste lijn | dunste lijn | Eén eis die door alle onderdelen loopt, ook als alles nog voorlopig is | M1: scherm, logica en gegevens | Alle schermen bouwen |
| Kern | kern | De dunste lijn, als het acceptatiecriterium slaagt en een ander het zag | Mila toont 80%, gezien door Daan | Alle functies getypt |
| Voorlopige versie | voorlopige versie | Een onderdeel dat iets teruggeeft van de goede soort, maar nog niet echt rekent | `percentage` geeft altijd 0 | Een leeg bestand |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De kern is het eerste onderdeel dat klaar is | Moment 2, antwoord A of C; een groep kiest een hele rij (opdracht 1) | Eerst laten kiezen en voorspellen (slide 3 en 4), dan pas de naam | Slide 4: wanneer werkt er iets voor Noor? | Hypothese |
| Een kern is klaar als hij mooi is | Moment 3, antwoord B; "nog even de kleuren" | Het klaar-als staat op de taakkaart (P.4) | Het criterium zegt wanneer: het klaar-als van de eis | Hypothese |
| Zelf controleren is genoeg | Opdracht 7: de bouwer controleert zelf; "ik heb het zelf uitgevoerd" | Slide 7, klik 3: ik laat Daan het uitvoeren | Slide 9: wie het bouwde, ziet wat hij verwacht te zien | Hypothese |
| Een voorlopige versie is "nog niet gedaan" | Een groep laat een onderdeel leeg en het geraamte draait niet (opdracht 5, stap 2) | Slide 7, klik 0: eerst een lijn die draait | Slide 7, klik 0: een voorlopige versie geeft iets terug | Hypothese |
| Een stand-up is een vergadering | Moment 4, antwoord A tot en met C; een discussie van vijf minuten | De planner houdt de tijd | Slide 10: een zin per vraag, blokkades op het bord | Hypothese |
| Delen is hetzelfde als vastleggen | Opdracht 5, stap 3: de ander mist het bestand na ophalen | Slide 13 zegt wie wat doet | Slide 13: vastleggen is voor jezelf, delen is voor de groep, dan haalt de ander op | Hypothese |
| Een eigen bestand importeren is anders dan een bibliotheek | `NameError` of `ModuleNotFoundError` bij opdracht 5 | Eén zin hardop en het voorbeeld bij opdracht 5 | Slide 12: net als `random`; het bestand staat in dezelfde map | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- P.5` vanuit `tooling/projects/informatica`). Slide 3 en 4 gebruiken het eigen onderdeel `DunneLijn` (dient doel 1), slide 7 het gedeelde onderdeel `Vangnet` (dient doel 1 en 2), slide 2, 8, 9 en 11 `Keuze` (controle van doel 1, 2 en 3), slide 12 en 14 `Timer`. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- [Werkblad](werkblad.md), één per leerling, en het groepsblad (opdracht 1, 3, 5, 8) één per groep. De [antwoorden](antwoorden.md) bevatten het geraamte van de aanwezigheidslijst in vier bestanden, met uitvoer.
- Het takenbord van elke groep uit P.4, op tafel.
- **Delen van versies, vooraf klaarzetten** (dient doel 2: een ander voert de gedeelde versie uit). Kies één van de twee en doe dit voor de les:
  1. *Een lege repository per groep* bij een dienst die de school toestaat (de school-GitLab, een gedeelde map met git erin, GitHub of iets anders). De adressen staan op het groepsblad. Elke leerling krijgt in de les de repository op de eigen computer (kopiëren, in git "clone"), werkt daar, legt vast, haalt op ("pull" of "fetch") en deelt ("push"). **Nakijken:** schoolbeleid over accounts van leerlingen en over welke diensten leerlingen mogen gebruiken; deze lessen vragen alleen het minimum.
  2. *Terugvaloptie zonder dienst*: één computer per groep met de repository, de typer wisselt per 6 minuten, de anderen sturen hun bestanden via de gedeelde map van de school. Dit is een noodoplossing; de les werkt, maar het "delen" is dan hand-werk.
- **Instelling voor `git pull`.** In een terminal geeft git bij het ophalen soms een foutmelding over "divergent branches". Zet vooraf op elke computer `git config --global pull.rebase false`. **Nakijken:** of dat bij jouw git-versie nodig is; het knoppenprogramma vraagt het niet.
- **Het knoppenprogramma of de terminal** zoals in P.4. **Nakijken:** de knopnamen voor ophalen en delen veranderen per versie en taal (GitHub Desktop: Fetch origin of Pull origin, Push origin; VS Code: Sync Changes of de drie puntjes in Source Control, dan Pull en Push). Zet de goede woorden in het werkblad (stap 2 en 5).
- Wisbordjes en stiften, briefjes voor het exit-ticket, het groepsblad van P.4 met de planning.
- Python 3 op elke computer. De uitvoer in de antwoorden is gemaakt met Python 3.13; de `AssertionError` heeft in elke versie van Python 3 dezelfde laatste regel.
