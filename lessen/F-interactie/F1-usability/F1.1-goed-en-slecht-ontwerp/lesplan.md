# Lesplan F1.1: Goed en slecht ontwerp herkennen

| | |
| --- | --- |
| **Code** | F1.1 |
| **Domein** | F Interactie, subdomein F1 Usability |
| **Eindtermen** | F1 (gebruikersinterfaces evalueren met heuristieken en vuistregels van goed ontwerp toepassen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E2.3 Wachtwoorden, hashes en andere technische maatregelen (de laatste les van domein E in de volgorde van curriculum.md) |
| **Volgende les** | F1.2 Tien vuistregels voor een interface |
| **Voorkennis** | `int(input())` en de fout bij tekst die geen getal is (D1.3); een melding van een fout in drie delen: wat ik deed, wat ik verwachtte, wat er gebeurde (D1.24, herhaald in D2.6) |

Aanname: uit domein E is niets nodig; de les staat daar alleen na omdat curriculum.md de domeinen zo ordent. Een school die F eerder geeft, kan de les zonder aanpassing draaien. Leerlingen hebben nog geen les over usability gehad. De derde stap (de melding in drie delen) leunt op D1.24; zonder die les duurt stap 3 een minuut langer.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een ontwerp dat niet werkt een klacht **beschrijven** in drie delen: wat ik deed, wat ik verwachtte, wat er gebeurde (toepassen). Je laat het zien door een klacht op te schrijven met alle drie de delen;
2. **uitleggen** waarom een fout die veel gebruikers maken meestal een fout van het ontwerp is en niet van de gebruiker (begrijpen). Je laat het zien door in twee zinnen op te schrijven waarom het aan het ontwerp ligt;
3. een klacht over een interface **sorteren** onder een van drie vragen: "Wat kan ik hier doen?", "Wat gebeurt er nu?" en "Wat als ik iets fout doe?" (toepassen). Je laat het zien door elke klacht onder de juiste vraag te zetten.

Waarom dit ertoe doet: iedereen gebruikt elke dag tientallen ontwerpen, en bijna iedereen denkt dat een verwarrend scherm aan hemzelf ligt. Wie ziet dat het aan het ontwerp ligt, kan het beter maken. Dat is wat eindterm F1 vraagt: interfaces evalueren. F1.2 geeft er vaste regels voor, F1.3 laat de leerlingen een interface beoordelen en verbeteren.

De doelen komen op slide 8, na de drie voorbeelden. Dat is een bewuste keuze: de leerlingen hebben dan zelf gemerkt dat er iets misgaat en hebben er eigen woorden voor, voordat ik zeg wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium. Doel 1 wordt gecontroleerd bij moment 4 en in vraag 1 van het exit-ticket, doel 2 bij moment 1 en in vraag 2, doel 3 bij moment 2 en 3 en in vraag 3.

Vaste woorden in deze les: **ontwerp** (hoe iets eruitziet en werkt voor wie het gebruikt), **gebruiker**, **uitnodiging** (wat de vorm van iets je uitnodigt te doen; in het vak heet dat affordance, dat noem ik één keer), **klacht** (één beschreven probleem, in drie delen) en **de drie vragen**. De tien vuistregels, het woord "heuristiek" en ernst van een probleem komen niet in deze les.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Ophaalvraag over `int(input())`, wisbordjes, een vraag uit E2.1, het overzicht van de unit | Schrijft een letter, steekt op |
| 0:03 | Ontdekken: formulier | 4 | Een leerling vult het formulier in | Kijkt mee, schrijft in eigen woorden wat misging (werkblad 1) |
| 0:07 | Ontdekken: pictogrammen | 5 | Laat voorspellen, tikt, telt de tikken | Schrijft per pictogram een woord, daarna wat misging |
| 0:10 | Ontdekken: deur | 6 | Laat kiezen: trekken of duwen | Steekt T of D op, schrijft wat misging |
| 0:13 | Ontdekken: samen | 7 | Vraagt wat de drie gemeen hebben | Zegt het in een zin |
| 0:14 | Leerdoelen | 8 | Benoemt de drie doelen en het waarom | Luistert |
| 0:15 | Uitleg stap 1 | 9 | Ontwerpfout of gebruikersfout, het woord uitnodiging | Luistert, zegt wat ze trokken |
| 0:18 | Controle van begrip 1 | 10 | Wisbordvraag over de deur | Schrijft, steekt op |
| 0:19 | Uitleg stap 2 | 11 | De drie vragen | Zegt bij elke vraag een voorbeeld uit de les |
| 0:21 | Voordoen | 12 | Sorteert twee klachten hardop | Kijkt, zegt de kolom mee bij de tweede |
| 0:24 | Begeleide inoefening, controle 2 | 13 | Vier klachten, per klacht een wisbordje | Schrijft 1, 2 of 3, steekt op |
| 0:28 | Controle van begrip 3 | 14 | Een nieuwe situatie sorteren | Schrijft, steekt op |
| 0:29 | Uitleg stap 3 | 15 | De klacht in drie delen | Zegt de drie delen op |
| 0:30 | Controle van begrip 4 | 16 | Welke klacht is bruikbaar? | Schrijft, steekt op |
| 0:31 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Samen: 3 + 11 (ontdekken) + 1 (doelen) + 3 + 1 + 2 + 3 + 4 + 1 + 1 + 1 + 14 + 4 + 1 = 50 minuten.

Loopt de les uit: kort het pictogrammenvoorbeeld in (sla de taak "maak een kopie" over, bespaart 1 minuut), vraag bij de deur geen toelichting en kort het zelfstandig werken in tot 10 minuten; opdracht 3 en 4 worden dan huiswerk. Sla slide 15 en 16 niet over: ze toetsen doel 1. Sla het exit-ticket nooit over.

Het langste stuk uitleg achter elkaar is stap 1 op slide 9: 3 minuten, met een vraag aan de klas erin.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.3: wat doet `int(input())` als de gebruiker "dertien" typt? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (het programma stopt met een foutmelding, een ValueError).
- Wie A kiest, denkt dat Python woorden voor getallen kent.
- Wie C kiest, beschrijft wat een goed programma zou doen, niet wat dit programma doet.
- Wie D kiest, verwart `int` met een standaardwaarde.
- Vervolgvraag, mondeling, nog zonder antwoord: "Wie heeft hier de fout gemaakt: de gebruiker of de maker van het programma?" Ik laat drie leerlingen kiezen en schrijf het aantal op. Op slide 9 kom ik erop terug.
- Tweede vraag, mondeling, uit E2.1 (een eerdere unit): "Welke drie eigenschappen kan een bedreiging aantasten?" Goed: vertrouwelijkheid, integriteit en beschikbaarheid. Weet een leerling het niet, dan geef ik de eerste letter en vraag ik het een tweede leerling.
- Daarna slide 3, ongeveer 30 seconden binnen deze drie minuten: het overzicht van de unit. Drie lessen: vandaag kijken we wat misgaat, in F1.2 krijgt het een naam, in F1.3 beoordeel en verbeter je zelf een interface.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6, 7 | Een ontwerp kan je laten struikelen (zelf ontdekt, in eigen woorden) | Geen termen, geen regels |
| 1 | 9 | Maken veel mensen dezelfde fout, dan is het ontwerp fout; het woord uitnodiging | Geen definitie van affordance of signifier (keuzethema Usability) |
| 2 | 11 | Drie vragen om problemen onder te sorteren | De tien vuistregels (F1.2) |
| 3 | 15 | Een klacht zegt wat ik deed, verwachtte en kreeg | Hoe ernstig een klacht is (F1.3) |

**Ontdekken (slide 4 tot en met 7, 11 minuten).**

1. Formulier (4 minuten). Een leerling vult het formulier in. Hij weet niet dat de datum als `dd/mm/jjjj` moet. Na Verzenden gebeurt drie seconden niets, daarna staat er "Fout 17" en zijn alle velden leeg. Iemand drukt op Wissen en alles is weg zonder vraag. Ik zeg niets. Op het werkblad, opdracht 1, schrijft iedereen één of twee zinnen: wat ging er mis, en wat dacht je op dat moment?
2. Pictogrammen (3 minuten). Eerst voorspellen op het wisbordje wat pictogram 2, 3 en 4 doen, daarna tik ik. De prullenbak archiveert, het kruisje in een vierkant sluit zonder op te slaan, het losse kruisje verwijdert voorgoed. Dan de taak "maak een kopie": vier tikken, de teller loopt mee. Op het werkblad schrijft iedereen in eigen woorden wat er misging.
3. Deur (3 minuten). Eerst kiezen: T of D op het wisbordje. De meesten kiezen T. Ik tik op trekken: de deur zit dicht. Dan duwen. Dan "Betere deur". Ik vraag: "Wie had de fout gemaakt: de bezoeker of de deur?" Op het werkblad schrijft iedereen op wat er misging.
4. Samen (1 minuut). Elk tweetal zegt in één zin wat de drie voorbeelden gemeen hebben. Ik schrijf de woorden van drie tweetallen op het bord en corrigeer niets. Die woorden gebruik ik op slide 9 en 11.

Bij de pictogrammen en de deur let de klas op wat het ontwerp haar liet verwachten, en verklaart een leerling waarom de meesten fout zaten: bij de pictogrammen dat ze het niet konden weten, bij de deur dat het handvat uitnodigt om te trekken.

**Verbinding:** op slide 9 haal ik de vraag van slide 2 terug en zeg ik dat het programma dat "dertien" niet snapte en de deur dezelfde soort fout zijn (van het ene voorbeeld naar het andere). Op slide 15 verbind ik de klacht met de melding van een fout uit D1.24.

Vragen die helpen zonder te verklappen: "Wat dacht je dat er zou gebeuren?", "Waar zag je dat aan?", "Wat zou je anders willen zien?".

## Voordoen (hardop denken)

**Slide 12, 3 minuten.** Het sorteren van twee klachten, een klik per denkstap. Mijn trucje is steeds dezelfde vraag: komt het probleem voor of na mijn actie?

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Het handvat zegt: trekken. Het moet duwen. Wat kon de bezoeker hier niet zien? Wat hij met de deur kon doen. Dus: wat kan ik hier doen?" |
| 2 | "Ik controleer: gaat het om wat er al staat, of om wat er daarna gebeurt? Het gaat om wat ik zie voor ik iets doe. Eerste kolom." |
| 3 | "Na Verzenden gebeurt drie seconden niets. Ik heb iets gedaan. Het probleem begint na mijn actie. Dus: wat gebeurt er nu?" |
| 4 | "Mijn trucje: voor mijn actie, kolom 1. Na mijn actie en ik zie niets, kolom 2. Na mijn actie en ik kan niet terug, kolom 3. Dit is kolom 2." |

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Iedereen trekt aan een duwdeur. Wat zegt dat? | C (het ontwerp geeft het verkeerde signaal) | 2 | Terug naar slide 6, "Betere deur" laten zien |
| 2 | 13 | Vier klachten sorteren, per klacht 1, 2 of 3 | Klacht 3: kolom 3. Klacht 4: kolom 1. Klacht 5: kolom 2 (of 1 met uitleg). Klacht 6: kolom 3 | 3 | Twee klachten uit het formulier samen sorteren |
| 3 | 14 | Een app toont na betalen geen bevestiging. Welke vraag? | B (Wat gebeurt er nu?) | 3 | Nog een voorbeeld: een liftknop die na indrukken niet oplicht |
| 4 | 16 | Welke klacht kan een ontwerper gebruiken? | D (drie delen) | 1 | Klacht C samen ombouwen tot drie delen |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (ze letten niet op): de leerling legt de schuld bij de gebruiker. Vraag: "Hoe vaak moet het gebeuren voor het geen toeval meer is?"
- Moment 1, antwoord B (toeval): de leerling ziet niet dat het patroon het bewijs is.
- Moment 1, antwoord D (ze moeten het leren): de leerling vindt dat de gebruiker zich aanpast. Vraag: "Wie van jullie heeft geleerd hoe een deur werkt voor je ertegenaan duwde?"
- Moment 2, klacht 3 met antwoord 2: de leerling ziet dat er iets gebeurt, maar de vraag is of je terug kunt.
- Moment 2, klacht 4 met antwoord 3: de leerling denkt aan de prullenbak (klacht 5), niet aan het feit dat je niet kunt zien welk pictogram wat doet.
- Moment 2, klacht 5: een grensgeval, 30 seconden bespreken. Kolom 1 is goed als de leerling het uitlegt: het pictogram zegt niet wat het doet.
- Moment 3, antwoord A: de leerling noemt "ik weet niet of het gelukt is" een fout van de gebruiker. Er ging niets mis; er werd alleen niets getoond.
- Moment 3, antwoord C: de leerling kijkt naar wat er voor de actie stond.
- Moment 4, antwoord A, B of C: de klacht is een smaak of een mening. Vraag: "Wat zou de ontwerper dan veranderen?"

## Zelfstandig werken

**Slide 17, 14 minuten.** Begin pas als moment 2, 3 en 4 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 2 klassikaal en kort de tijd in. Geen computer nodig.

De instructie telt mee in de 14 minuten en staat ook op de slide:

- Wat: opdracht 2, daarna havo opdracht 3 en vwo opdracht 4.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: 14 minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 5.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | demo | De drie voorbeelden in eigen woorden | al gedaan in de ontdekfase | al gedaan | 0 |
| 2 | vastzetting | Zes klachten sorteren onder de drie vragen | in de les | in de les | 4 (havo), 3 (vwo) |
| 3 | verdieping | Drie beschreven ontwerpen: klacht in drie delen, vraag, verbetering | in de les | huiswerk | 8 |
| 4 | verdieping | Een goed ontwerp verklaren en waarom slechte ontwerpen bestaan | extra | in de les | 9 |
| 5 | synthese | Een slecht ontwerp uit je eigen omgeving | huiswerk | huiswerk | 10 |

Havo: 4 + 8 + 2 minuten overgang = 14. Vwo: 3 + 9 + 2 = 14. Huiswerk havo: opdracht 5, ongeveer 10 minuten. Huiswerk vwo: opdracht 3 en 5, ongeveer 18 minuten.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij moment 2, 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Wat is je volgende stap?", bij opdracht 3 en 4 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat gaat er mis bij zo'n deur? Zeg het in drie delen. (doel 1)
2. Ligt het aan de gebruiker of aan het ontwerp? Leg uit. (doel 2)
3. Een app toont na Opslaan niets. Welke van de drie vragen is dat? (doel 3, antwoord: "Wat gebeurt er nu?")

Na de les noteer ik per antwoord het percentage. Vraag 1: alle drie de delen goed … %, fout … %. Vraag 2: "het ontwerp" … %, "de gebruiker" … %. Vraag 3: "Wat gebeurt er nu?" … %, fout … %. Schrijft meer dan een kwart "de gebruiker" bij vraag 2, dan begin ik F1.2 met de deur nog een keer.

Slide 19 is de vooruitblik: drie vragen is een ruwe sortering. Een onderzoeker heeft echte problemen bekeken en er tien regels uit gehaald. In F1.2 leren de leerlingen ze kennen.

## Differentiatie havo/vwo

- **Havo:** sorteren onder de drie vragen en drie beschreven ontwerpen verbeteren in één zin (opdracht 2 en 3).
- **Vwo:** sorteert sneller en onderzoekt in opdracht 4 waarom een goed ontwerp je bijna niet opvalt en waarom slechte ontwerpen toch blijven bestaan (de maker kent zijn eigen ontwerp te goed, het is niet met echte gebruikers geprobeerd, kosten). Dat is de aanloop naar beoordelen in F1.3.
- **Sneller klaar (beide):** opdracht 5.
- **Meer steun nodig:** opdracht 2 met de kolommen uit slide 13 erbij, en de opmerking dat een grensgeval twee goede antwoorden mag hebben.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Wat een vorm je laat doen | uitnodiging | Wat de vorm van iets je uitnodigt te doen | Een staaf als handvat nodigt uit om te trekken | Het bordje "duwen" (dat is uitleg, geen vorm) |
| Een beschreven probleem | klacht | Eén probleem in drie delen: wat ik deed, wat ik verwachtte, wat er gebeurde | "Ik tikte op Verzenden, verwachtte een bericht, kreeg Fout 17" | "Ik vind dit scherm lelijk" |
| De sortering | de drie vragen | Wat kan ik hier doen? Wat gebeurt er nu? Wat als ik iets fout doe? | Na Verzenden gebeurt niets: vraag 2 | De tien vuistregels (F1.2) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| "Dat ligt aan mij, ik ben er niet handig in" | Leerling zegt "ik snap het niet" in plaats van wat er gebeurde | Eerst de deur laten kiezen (slide 6): dan trekt bijna iedereen | Slide 9: als bijna iedereen trekt, ligt het aan de deur | Norman, The Design of Everyday Things (zie Materiaal) |
| Slecht ontwerp is lelijk ontwerp | Klachten als "het is lelijk" | Klachten laten schrijven in drie delen (slide 15) | Moment 4: een mooi scherm kan verwarrend zijn en een lelijk scherm duidelijk | Hypothese |
| Een goede gebruiker leest de handleiding | Antwoord D bij moment 1 | Bij de deur vragen wie een handleiding las (slide 6) | Vraag wie de handleiding van een deur las | Hypothese |
| Elke klacht hoort bij precies één vraag | Leerling raakt gefrustreerd bij klacht 5 | Vooraf zeggen dat het een ruwe sortering is (slide 11) | Zeg dat een grensgeval twee antwoorden mag hebben als de redenering klopt | Hypothese |
| Een ontwerp is af als het werkt | Leerling zegt "het werkt toch?" | De deur laten openen en vragen of dat genoeg is (slide 6) | De deur ging ook open, maar niet zoals de gebruiker verwachtte | Hypothese |

De eerste vier worden getoetst bij moment 1, 2 of 4. De laatste komt alleen in gesprek naar voren.

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- F1.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (voor de controlemomenten, doel 1 tot en met 3), briefjes voor het exit-ticket.
- De drie voorbeelden (formulier, pictogrammen, deur) dienen doel 2: de klas ziet zelf dat veel mensen dezelfde fout maken.
- Slide 4, 5 en 6 zijn interactief en hangen niet aan het kliknummer. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave. De drie voorbeelden zijn zelfgemaakt; er staan geen echte merken of schermafbeeldingen van echte producten in.
- Op de slides staan geen foutmeldingen van Python; de ValueError in de ophaalvraag heeft in alle Python 3-versies dezelfde naam. Het bericht ("invalid literal for int() with base 10") komt niet op een slide.
- Bron voor de begrippen deur en uitnodiging: Don Norman, The Design of Everyday Things (herziene en uitgebreide uitgave, 2013; oorspronkelijk 1988 onder de titel The Psychology of Everyday Things). Het woord "Norman door" voor een deur met een misleidend handvat komt uit dit vakgebied (bron: Don Norman, The Design of Everyday Things: Revised and Expanded Edition (Basic Books, 2013; oorspr. 1988), jnd.org, https://jnd.org/books/the-design-of-everyday-things-revised-and-expanded-edition/, geraadpleegd 2026-12-08).
- De drie vragen "Wat kan ik hier doen? Wat gebeurt er nu? Wat als ik iets fout doe?" zijn een eenvoudige indeling voor deze les, afgeleid van de basisgedachte bij Norman (zien wat kan, feedback krijgen, fouten kunnen herstellen). Het is geen vaste indeling uit de vakliteratuur.
