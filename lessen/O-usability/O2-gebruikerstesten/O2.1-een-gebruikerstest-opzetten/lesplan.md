# Lesplan O2.1: Een gebruikerstest opzetten

| | |
| --- | --- |
| **Code** | O2.1 |
| **Domein** | O Usability, subdomein O2 Gebruikersonderzoek |
| **Eindtermen** | O2 (interfaces evalueren via gebruikersonderzoek: een test voorbereiden met een vraag, taken en testers), F3 (privacy: toestemming van de tester) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | O1.4 Ontwerpen voor iedereen |
| **Volgende les** | O2.2 Waarnemen en meten |
| **Voorkennis** | een test met drie regels (geef een taak, laat hardop denken, zwijg), een waarneming tegenover een oordeel, tester, taak, bekend gebrek en "vijf testers vinden veel" (P.10); drie delen per probleem en de ernstschaal 1 tot 4 (F1.1, F1.3); persoonsgegevens en toestemming (F3.2); vwo: de formule van Nielsen en Landauer (P.10, opdracht 5); alleen voor opdracht 3b (huiswerk): `while` (D1.7) |

**Overdracht (gelezen in O1.4, O2.2 en P.10).**

- **Uit O1.4 (vorige les):** de regels en getallen zeggen wat een ontwerp zou moeten kunnen; of echte mensen het kunnen, zie je pas in een test. O1.4 sloot daarmee af (slide 18) en belooft: bleek exit-ticket vraag 2 slecht (#888888 op wit, 3,54 : 1, is geen 4,5 : 1), begin dan met één contrastvraag. Die vraag staat hier in de ophaalfase (zie "Voorkennis activeren"). Inhoudelijk gebruik ik O1.4 één keer: bij het kiezen van testers (slide 11) is de doelgroep van 60 jaar en ouder een groep waarvoor zien en bewegen vaker een beperking zijn.
- **Uit P.10 (eindproject, eerder gegeven):** één test van vijf minuten met opdrachtkaart, notulist en twee testers; de drie regels van een test (geef een taak, laat hardop denken, zwijg); een waarneming tegenover een oordeel; plan B voor testers (een klasgenoot, zeggen in het rapport); toestemming, geen namen en onder de 16 toestemming van thuis; de ernstschaal 1 tot 4. Alleen vwo rekende in P.10 (opdracht 5) met de formule van Nielsen en Landauer, met 31% en n van 1 tot en met 5, en zei dat "we hebben alles gevonden" niet te verdedigen is. Havo kent het getal vijf testers uit P.10 niet; slide 11 geeft het in één zin.
- **Wat hier niet herhaald wordt:** de drie regels, het verschil waarneming en oordeel (alleen als ophaalvraag), het rekenen met de formule bij het gemiddelde probleem, en de uitleg van toestemming en privacy (de zinnen 3 en 4 van het draaiboek vragen de leerlingen zelf op te halen). **Nieuw hier:** het scenario (een doel in een situatie; P.10 vroeg alleen "geen naam van een knop"), de testvraag met succescriterium, de doelgroep kiezen en eisen stellen aan testers, het draaiboek als vooraf geschreven tekst die elke tester hetzelfde hoort, de proefronde, en voor vwo de formule bij een zeldzaam probleem.
- **Naar O2.2:** O2.2 gebruikt de testvraag voor Leesplein ("zonder hulp binnen 2 minuten, gelukt bij 4 van de 5 testers"), het scenario van taak B, het draaiboek en de proefronde, en beantwoordt de vraag waarmee deze les eindigt (wat noteer je). De leerlingen voeren in deze les en in O2.2 geen eigen volledige test uit: het testplan van Fietsklik blijft een plan, de proefronde is huiswerk op papier. O3.2 doet er later iets mee; deze les belooft daar niets over.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een taak als doel in een situatie, zonder woorden van het scherm (een scenario), **schrijven** (toepassen). Je laat het zien door een scenario voor een deelfietsapp te schrijven zonder schermwoorden;
2. bij een app een testvraag **opstellen** die je met een test kunt beantwoorden, met wie, welke taak, wanneer het gelukt is en hoeveel testers (een succescriterium) (toepassen). Je laat het zien door van "Is de app handig?" een testvraag te maken met wie, taak, tijd en aantal testers;
3. **kiezen** wie je test (de doelgroep, vijf mensen die de app niet kennen) en een zin uit het draaiboek geven, met toestemming en een proefronde (toepassen). Je laat het zien door de juiste testers te kiezen, één reden te geven waarom klasgenoten niet altijd goed testen en één zin uit het draaiboek te noemen. Vwo: uitrekenen hoeveel problemen vijf testers vinden (opdracht 3a).

Waarom dit ertoe doet: een test is zo goed als zijn voorbereiding. Een taak die de oplossing verklapt, een vraag die niet te beantwoorden is of testers die niet bij de doelgroep passen, geven een uitslag die betrouwbaar lijkt en het niet is. Dat is eindterm O2: een interface evalueren met gebruikersonderzoek, en ook weten wat je test kan en niet kan zeggen.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen merken eerst zelf dat dezelfde app bij twee taken twee uitslagen geeft, en geven er eigen woorden aan, voordat ik zeg wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

Vaste woorden in deze les: **testvraag** (wat je met de test wilt weten; in de wetenschap onderzoeksvraag), **succescriterium** (wanneer is het gelukt: tijd en aantal testers, vooraf bepaald), **doelgroep** (voor wie de app is), **scenario** (een taak als doel in een situatie), **draaiboek** (de zinnen die je elke tester hetzelfde zegt), **toestemming** (de tester weet wat je doet en mag stoppen) en **proefronde** (een test van de test met één persoon, die je niet meetelt). Wat je tijdens de test meet en hoe, komt in O2.2.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren en overzicht | 2, 3 | Ophaalvraag over een waarneming, wisbordjes, en een halve minuut overzicht van de unit | Schrijft een letter, steekt op |
| 0:03 | Ontdekken: dezelfde app | 4 | Twee taken, zes verzonnen testers | Voorspelt het aantal, kijkt, zegt waarom |
| 0:09 | Ontdekken: de naam | 5 | Een leerling zegt het idee, daarna de zin | Zegt het in eigen woorden |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 7 | Een taak is een doel in een situatie | Zegt wat taak B had dat taak A miste |
| 0:13 | Controle van begrip 1 | 8 | Wisbordvraag: welk scenario | Schrijft, steekt op |
| 0:14 | Uitleg stap 2 | 9 | Van "is het goed" naar een vraag met uitslag | Zegt het ontbrekende deel per klik |
| 0:17 | Controle van begrip 2 | 10 | Wisbordvraag: welke testvraag | Schrijft, steekt op |
| 0:18 | Uitleg stap 3 | 11 | Wie test je | Voorspelt wat klasgenoten opleveren |
| 0:21 | Controle van begrip 3 | 12 | Wisbordvraag: wie test je | Schrijft, steekt op |
| 0:22 | Uitleg stap 3, vervolg | 13 | Het draaiboek en de toestemming | Zegt per zin waarom |
| 0:24 | Voordoen | 14 | Het testplan van Leesplein, hardop | Zegt het volgende vak mee |
| 0:28 | Controle van begrip 4 | 15 | Wisbordvraag: de proefronde | Schrijft, steekt op |
| 0:30 | Controle van begrip 5 | 16 | Scenario voor deelfietsen | Schrijft op het wisbordje (werkblad 1) |
| 0:33 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Totale tijd: 3 + 6 + 1 + 1 + 2 + 1 + 3 + 1 + 3 + 1 + 2 + 4 + 2 + 3 + 12 + 4 + 1 = 50 minuten. De overzichtsslide (slide 3) valt binnen de drie minuten van de opener.

Het langste stuk uitleg achter elkaar is slide 13 en 14 (het draaiboek en het voordoen): 6 minuten, tussen controle 3 en controle 4, waarin de klas per zin en vanaf klik 2 het volgende vak meezegt.

Loopt de les uit: sla de klassikale controle van slide 10 over en laat de leerlingen de vier delen van de testvraag zelf in het werkblad onderstrepen (scheelt 1 minuut), doe slide 16 als één taak klassikaal (scheelt 2 minuten) en kort het zelfstandig werken in tot 9 minuten: het testplan hoeft dan alleen vak 1 tot en met 3 te hebben, de rest is huiswerk. Sla controle 1, 3 en 4 en het exit-ticket niet over: ze toetsen doel 1 tot en met 3.

## Voorkennis activeren

**Slide 2 en 3, 3 minuten.** Eén ophaalvraag uit P.10: welke notitie is een waarneming? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (Ria wacht tien seconden en tikt op Terug): te zien en te tellen.
- Wie A kiest, schrijft op wat hij denkt dat Ria denkt.
- Wie C kiest, geeft een mening over het product.
- Wie D kiest, oordeelt over de tester.
- Vervolgvraag, mondeling, nog zonder antwoord: "Wat zei je tegen de tester voordat de test begon, en waarom?" Ik laat de vraag hangen. Vandaag gaat het over alles wat vóór de eerste tik gebeurt.
- Tweede vraag, mondeling, uit F3.2 (een eerdere unit): "Een tester van 15 doet mee. Wie moet er dan ook toestemming geven?" Goed: een ouder of verzorger, want onder de 16 geldt dat. Ik geef de beurt met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen. Zegt de leerling "niemand, hij mag zelf", dan kent hij de leeftijd van 16 niet meer; ik haal die uit F3.2 terug voor slide 13.
- Brug uit O1.4: "Vorige les stelden regels en getallen vast wat een ontwerp zou moeten kunnen. Of echte mensen het kunnen, zie je pas als je het ze laat doen. Vandaag plan je dat."
- Alleen als O1.4 exit-ticket vraag 2 slecht ging: één extra contrastvraag op het bord, "#888888 op wit is 3,54 : 1: haalt gewone tekst 4,5 : 1?" (nee; grote tekst wel). Dat kost 1 minuut, die gaat van het zelfstandig werken af (12 wordt 11).

**Slide 3, een halve minuut.** Overzicht van de unit (voorstructurering). Ik klik niet en zeg: "Aan het eind van deze unit kun je een interface evalueren met een test. Eerst plan je de test, dan kijk je en meet je, dan maak je er verbeterpunten van. Vwo vergelijkt daarna twee versies." Ik loop de vier punten langs (O2.1, O2.2, O2.3, O2.4).

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5 | Wat je vraagt, bepaalt wat je vindt: een taak die de oplossing noemt, test of de tester kan lezen (zelf ontdekt) | Nog geen woorden als scenario of testvraag |
| 1 | 7 | Een taak is een doel in een situatie, zonder woorden van het scherm | Meerdere taken, hun volgorde, de tijd per taak (O2.2) |
| 2 | 9 | Een testvraag heeft wie, welke taak, wanneer gelukt en hoeveel testers | Wat je meet en hoe (tijd, fouten, vragenlijst: O2.2) |
| 3 | 11 | De testers komen uit de doelgroep en kennen de app niet | Een steekproef trekken, statistiek (vwo: opdracht 3) |
| 4 | 13 | Een draaiboek: de zinnen die je elke tester hetzelfde zegt, met toestemming; de inhoud (hardop denken, stoppen mag, privacy) ken je uit P.10 | Filmen, bewaartermijnen |
| 5 | 14 | (bij het voordoen) de proefronde: een test van de test met één persoon, die je niet meetelt | Meerdere proefrondes, pilotstudies |

**Verbinding:** op slide 14 hoort vak 3 bij taak B van slide 4: de ontdekking van het begin wordt een plan (vorige stap en deze). Op slide 11 koppel ik de doelgroep van 60 jaar en ouder aan O1.4 (zien en bewegen zijn dan vaker een beperking).

**Ontdekken (slide 4 en 5, 7 minuten).**

1. Slide 4, klik 0: de app Leesplein van een bibliotheek. Een boek houd je vast om het op te halen, met de knop Houd vast.
2. Klik 1: taak A, "Tik op de knop Houd vast." Voor de klik schrijft iedereen op: hoeveel van de zes verzonnen testers slagen? Uitkomst: 6 van 6.
3. Klik 2: taak B, "Je wilt het boek De reis van Noor volgende week ophalen. Regel dat." Opnieuw schrijven. Uitkomst: 2 van 6. De klas zegt waarom: Noor en Mees tikten op Leen af, Daan zocht bij Mijn boeken, Yara gaf het op.
4. Slide 5: een leerling zegt de regel in eigen woorden, daarna de zin "Een goede taak is een doel, geen aanwijzing."

Bij slide 4 voorspelt de klas eerst het aantal. Ik zeg waarop ze let: wat in taak A staat dat in taak B ontbreekt. Na taak B verklaart een leerling het verschil. Bij slide 11 voorspelt de klas wat klasgenoten opleveren, let ze op de donkere stippen (wie slaagt waar), en verklaart een leerling waarom klasgenoten vaker slagen dan de leden.

Ik zeg tot slide 5 niets over scenario's of testvragen. Vragen die helpen: "Welke taak vertelt je iets over de app?" "Wat stond in taak A dat de tester hielp?" (de naam van de knop).

## Voordoen (hardop denken)

**Slide 14, 4 minuten.** Het testplan van Leesplein, vak voor vak. Eén klik per vak. Ik zeg steeds twee dingen: wat ik invul en waarom ik het nu invul.

| Klik | Wat ik zeg |
| --- | --- |
| Voor klik 1 | "Ik begin niet bij de taak, maar bij de vraag: wat wil ik weten? De rest volgt daaruit." |
| 1 | "Ik wil weten of leden van 60 jaar of ouder zonder hulp binnen 2 minuten een boek laten vasthouden. Gelukt bij 4 van de 5. Dat is mijn succescriterium: ik weet nu al wanneer ik ja zeg." |
| 2 | "Wie testen? De doelgroep: vijf leden van 60 jaar of ouder die de app niet kennen. Geen klasgenoten, want die lopen niet vast waar zij vastlopen." |
| 3 | "De taak volgt uit de vraag. Je wilt het boek volgende week ophalen. Regel dat. Er staat geen Houd vast in, anders verklap ik de knop." |
| 4 | "Het draaiboek: de vier zinnen van net. Elke tester hoort precies hetzelfde, in dezelfde volgorde. En de toestemming zit erin: stoppen mag altijd." |
| 5 | "En voordat ik iemand uitnodig, een proefronde. Eén klasgenoot doet de test. Klopt de taak? Kan hij de zinnen volgen? Zijn tijd tel ik niet mee. Dat scheelt een mislukte test met vijf echte leden." |

Ik zeg erbij dat de volgorde van de vraag naar de rest loopt, niet andersom: wie met de taak begint, weet niet wat een goede taak is.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welke taak is een goed scenario? | C (pas kwijt, zorg voor een nieuwe) | 1 | Slide 7, derde rij, met taak A van slide 4 erbij |
| 2 | 10 | Welke testvraag kun je met een test beantwoorden? | A (met tijd en 4 van de 5) | 2 | Slide 9, klik 3, de vier delen aanwijzen |
| 3 | 12 | De app is voor 60-plussers. Wie test je? | B (vijf leden van 60 plus die de app niet kennen) | 3 | Slide 11, klik 1 en 2 naast elkaar |
| 4 | 15 | Waarvoor is een proefronde? | D (om te zien of taak en draaiboek werken) | 3 | Wat zou je in een proefronde kunnen vinden? Drie voorbeelden op het bord |
| 5 | 16 | Schrijf een scenario voor een deelfietsapp | doel, situatie, geen schermwoorden | 1 | Twee taken samen verbeteren op het bord |

**Ik doe, wij doen, jij doet.** Ik doe: het testplan van Leesplein (slide 14). Wij doen: controle 4, samen bedenken wat een proefronde kan opleveren. Jij doet: slide 16 (werkblad opdracht 1), alleen, 2 minuten. Pas daarna het zelfstandig werken.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A: een aanwijzing, een stap voor stap. Antwoord B: noemt de pagina bij naam. Antwoord D: een vraag aan het product in plaats van een taak voor een mens.
- Moment 2, antwoord B: smaak is niet met een taak te toetsen. Antwoord C: vraagt een mening van een ander in plaats van wat een gebruiker doet. Antwoord D: "alles" en "goed" zijn niet te beantwoorden.
- Moment 3, antwoord A: geen doelgroep. Antwoord C: een tester die je kent of helpt, geeft andere uitkomsten. Antwoord D: meer is niet altijd beter, en je hebt geen tijd voor twintig tests.
- Moment 4, antwoord A: dat is het doel van de echte test. Antwoord B: de klasgenoot is niet de doelgroep, zijn tijd telt niet mee. Antwoord C: de tester hoeft niets te oefenen.
- Moment 5: veel leerlingen schrijven "Huur een fiets via de app." Dat noemt een actie van het scherm. Beter: wat wil je, en waarom nu.

## Zelfstandig werken

**Slide 17, 12 minuten.** Begin pas als moment 3 tot en met 5 goed gingen. Gaat moment 5 slecht, doe dan twee taken eerst klassikaal en haal 2 minuten van het zelfstandig werken.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 2, met de zinnen erbij; vwo opdracht 2 zonder zinnen en opdracht 3a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik loop rond en kijk mee bij opdracht 2. Opdracht 3b en 4 zijn huiswerk.
- Klaar: schrijf een tweede taak voor hetzelfde plan, of begin aan opdracht 4.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Een scenario voor een deelfietsapp (is moment 5) | in de les | in de les | 0 (al gedaan) |
| 2 | synthese | Het testplan van Fietsklik op één blad: vraag, testers, taak, draaiboek, proefronde | in de les, met zinnen erbij | in de les, zonder zinnen | havo 11, vwo 8 |
| 3a | verdieping | Vijf testers en een zeldzaam probleem: de formule met drie waarden van p | extra | in de les | 3 |
| 3b | synthese | Python: hoeveel testers voor 80% bij een zeldzaam probleem | extra | huiswerk | 10 |
| 4 | verdieping | Een proefronde met iemand thuis | huiswerk | huiswerk | 10 |

Opstarten en het werkblad lezen: 1 minuut. Havo: 2 (11) + 1 = 12. Vwo: 2 (8) + 3a (3) + 1 = 12. Opdracht 3b heeft een computer met Python nodig en is huiswerk.

Huiswerk: havo ongeveer 10 minuten (opdracht 4); vwo ongeveer 20 minuten (opdracht 3b en 4). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij moment 3 tot en met 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2 met de zinnen erbij en gaat daarna zelfstandig verder. Ik geef opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat er geen schermwoord in je taak staat?" en "Wat is je volgende stap?". Wat ik controleer in opdracht 2: staat de taak zonder schermwoorden, staat de tijd in de vraag, kloppen testers en doelgroep?

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Maak er een scenario van: "Tik op Mijn boeken en kies Pas aanvragen." (doel 1; antwoord: bijvoorbeeld "Je bent je pas kwijt. Zorg dat er een nieuwe komt.": een doel in een situatie, geen schermwoorden)
2. Maak van "Is de app handig?" een testvraag met uitslag. (doel 2; antwoord: wie, welke taak, hoe lang, hoeveel testers)
3. Noem één reden waarom klasgenoten niet altijd goed testen en één zin uit het draaiboek. (doel 3; antwoord: ze zijn jong en kennen apps; "ik test de app, niet jou", "denk hardop", "je mag altijd stoppen" of "je naam komt niet in het verslag")

Na de les sorteer ik de briefjes en noteer ik per vraag het percentage. Vraag 1: goed … %, aanwijzing of schermwoord … %. Vraag 2: goed … %, zonder tijd of aantal … %. Vraag 3: goed … %, alleen een zin zonder reden … %. Heeft minder dan 80% vraag 1 goed (een aanwijzing in plaats van een doel), dan begin ik O2.2 met één taak verbeteren; dat staat in de opener van O2.2.

Slide 19 is de vooruitblik: het plan is af. Tijdens de test: wat noteer je, en wanneer is iets een getal in plaats van een gevoel? Dat is O2.2.

## Differentiatie havo/vwo

- **Havo:** het testplan invullen met de zinnen erbij (opdracht 2), een proefronde thuis. Het aantal testers is vijf, met de reden dat vijf er veel vinden.
- **Vwo:** het testplan zonder zinnen, en de formule uit P.10 voor een zeldzaam probleem (opdracht 3a): 1 - (1 - p)^n met p = 0,5, 0,31 en 0,10 bij vijf testers, en wat dat betekent voor "vijf is genoeg". P.10 liet alleen p = 0,31 zien; dit is de nieuwe stap. Opdracht 3b zoekt in Python hoeveel testers een zeldzaam probleem nodig heeft.
- **Sneller klaar (beide):** een tweede taak voor hetzelfde plan (havo en vwo).
- **Meer steun nodig:** opdracht 2 heeft zinnen met open plekken; bij opdracht 1 mag slide 7 erbij.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een taak als doel in een situatie | scenario | Een taak die zegt wat je wilt en waarom nu, zonder woorden van het scherm | "Je bent je pas kwijt. Zorg dat er een nieuwe komt." | "Tik op Mijn boeken en kies Pas aanvragen." |
| Wat je met de test wilt weten | testvraag | Een vraag met wie, welke taak, wanneer het gelukt is en hoeveel testers | "Kunnen leden binnen 3 minuten zonder hulp een pas aanvragen? Gelukt bij 4 van de 5." | "Is de app handig?" |
| Wanneer het gelukt is | succescriterium | Het deel van de testvraag waar je vooraf ja of nee op kunt zetten | "Binnen 2 minuten, bij 4 van de 5 testers" | "Goed genoeg" |
| Een test van de test | proefronde | Eén persoon doet het plan vooraf, en zijn uitkomst telt niet mee | Eén klasgenoot die de taak en de zinnen probeert | De eerste van de vijf echte testers |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een taak is een opdracht om een knop te vinden | Moment 1, antwoord A of B; "Tik op Houd vast" in moment 5 of exit-ticket vraag 1 | Slide 4 laten voorspellen voordat het woord scenario valt | Slide 4: taak A gaf 6 van 6 en vertelt niets | Hypothese |
| Als iedereen slaagt, is de app goed | De klas zegt "6 van 6, dus klaar" op slide 4 | Eerst voorspellen, dan pas taak B laten zien | De taak was te makkelijk; vraag wat een falende tester had gedaan | Hypothese |
| Een testvraag mag vaag zijn, dat zie je dan wel | Moment 2, antwoord D; exit-ticket vraag 2 zonder tijd of aantal | Slide 9 met de vraag "Hoe zie je dat het ja is?" | Slide 9, klik 3: de vier delen aanwijzen | Hypothese |
| Klasgenoten testen is prima | Moment 3, antwoord A; exit-ticket vraag 3 zonder reden | Slide 11 laten voorspellen | Slide 11; Plan B uit P.10 mag, maar zeg het in het verslag | Hypothese |
| Meer testers is altijd beter | Moment 3, antwoord D | De vraag stellen "wat vindt de tweede tester nog?" | De tweede tester vindt minder nieuws dan de eerste; wat je tijdens een test leert, mag in de volgende ronde verbeterd worden | Hypothese |
| De proefronde telt mee | Moment 4, antwoord B | Slide 14, klik 5: "zijn tijd tel ik niet mee" | De proefronde test de test: taak, tijd en zinnen | Hypothese |
| Toestemming is een formulier dat je tekent | Exit-ticket vraag 3: de leerling noemt geen zin uit het draaiboek | De toestemming als zin in het draaiboek laten zien (slide 13) | Het draaiboek: de tester weet wat je doet en mag stoppen | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- O2.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften voor de controlemomenten (alle drie de doelen), briefjes voor het exit-ticket (doel 1 tot en met 3).
- Computers met Python voor opdracht 3b (huiswerk): de uitbreiding van doel 3 voor vwo.
- Slide 4 (doel 1), 9 (doel 2), 11 (doel 3) en 14 (doel 1 tot en met 3) zijn klikgestuurd en hangen alleen aan het kliknummer: vooruit, terug en springen werkt.
- De zes testers op slide 4 zijn verzonnen; zeg dat tegen de klas. Ze dienen doel 1: de klas ziet zelf dat een taak met een aanwijzing niets zegt.

**Bronnen en feiten (wat ik niet kon controleren staat bij "nakijken").**

- Vijf testers vinden ongeveer 85% van de problemen: het model van Nielsen en Landauer (1993), waarin één tester gemiddeld 31% van de problemen vindt, en het artikel van Nielsen uit 2000 ("Why You Only Need to Test with 5 Users"). De formule is `1 - (1 - p)^n`, met p = 0,31 als gemiddelde. Zelf nagerekend (python3): n = 5 geeft 84,4% bij p = 0,31, 96,9% bij p = 0,5 en 41,0% bij p = 0,1; voor 80% zijn n = 3, 5, 16 en 32 testers nodig bij p = 0,5, 0,31, 0,1 en 0,05. (bron: Nielsen en Landauer (1993), A mathematical model of the finding of usability problems, INTERCHI '93, 206–213, https://doi.org/10.1145/169059.169166, en Nielsen (2000), Why You Only Need to Test with 5 Users, nngroup.com, geraadpleegd 2026-12-08). De waarde is een gemiddelde over de projecten van de onderzoekers; in een eigen test kan hij lager zijn, en de formule neemt aan dat testers onafhankelijk zijn.
- Toestemming en persoonsgegevens: AVG (F3.2). De leeftijdsgrens van 16 jaar voor toestemming bij online diensten volgt uit art. 8 lid 1 AVG (Nederland heeft de grens niet verlaagd); art. 5 lid 1 Uitvoeringswet AVG trekt die grens van 16 jaar door naar alle overige verwerkingen op basis van toestemming, ook offline. Onder de 16 jaar is de toestemming van de wettelijk vertegenwoordiger vereist in plaats van die van de leerling (bron: Uitvoeringswet AVG (BWBR0040940), art. 5, https://wetten.overheid.nl/BWBR0040940, en Verordening (EU) 2016/679, art. 8, geraadpleegd 2026-12-08). Let op: het beleid van de school voor testen met leerlingen controleer je zelf. In deze les zeg ik alleen: een tester mag altijd stoppen, je schrijft geen volledige naam in het verslag, en testers onder 16 vraag je ook toestemming aan een ouder of verzorger.
- De vorm van het testplan (vraag, testers, taken, draaiboek, proefronde) is een eenvoudige versie van wat gebruiksonderzoeksliteratuur een testplan of protocol noemt. Er is geen vaste norm voor; ik noem de bron niet.
