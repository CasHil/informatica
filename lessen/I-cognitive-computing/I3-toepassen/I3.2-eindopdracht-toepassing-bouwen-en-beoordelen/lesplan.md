# Lesplan I3.2: Eindopdracht, een toepassing bouwen en beoordelen

| | |
| --- | --- |
| **Code** | I3.2 |
| **Domein** | I Cognitive computing, subdomein I3 Toepassen |
| **Eindtermen** | I3 (een eenvoudige toepassing realiseren), I2 (beoordelen of een probleem zich voor cognitive computing leent, en de kenmerken en grenzen uitleggen), A1 (ontwerpen en ontwikkelen: plannen, bouwen, testen en terugkijken), F2 (maatschappelijke gevolgen van informatiesystemen beoordelen) |
| **Niveau** | havo en vwo, met eigen eisen voor havo en vwo |
| **Duur** | 50 minuten in de les (startles), daarna ongeveer 3 uur (havo) of 4 uur (vwo) thuis; sluit het thema Cognitive computing af |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | I3.1 Practicum: een eigen model trainen |
| **Volgende les** | geen: dit is de laatste les van het thema Cognitive computing |
| **Voorkennis** | het eigen model uit I3.1 (`leer.py`, `voorbeelden.txt`, `test.txt`, logboek) en trainingsdata, testdata en overfitten (I2.4) en trainen en testen op andermans tekeningen (I3.1); de drie vragen en vooroordelen in data (I2.6); een taalmodel voorspelt wat past (I2.5); dictionaries, bestanden en functies (D1.10, D1.16, D1.18) |

**Aansluiting op de buurlessen.** Ik gebruik de woorden van I2.2 tot en met I2.4 en I3.1: *model*, *knoppen* (gewichten en bias), *trainen*, *trainingsdata*, *testdata* en *overfitten*, en de drie vragen uit I2.6 (de derde luidt daar: "Wat kost een verkeerde uitkomst?"). Slide 2 haalt de score op trainingsdata en testdata van I3.1 terug, en de eerste mijlpaal van deze opdracht gebruikt het logboek van I3.1. In het verslag is "eigen data" de trainingsdata en "andermans data" de testdata. Ik neem over de rest van het jaar niets aan: het thema loopt hier af en de volgende les is een les in een ander thema of in het project.

**Dit is een eindopdracht, en de tijdsverdeling wijkt af van het lesmodel.** De les zelf is een startles van 50 minuten: de opdracht, de beoordeling, een plan dat ik afteken, en het begin van de data. Het werk gaat daarna thuis door. Hoe zwaar de opdracht meetelt voor het schoolexamen, staat in het PTA van de school; zie het beoordelingsmodel in de [antwoorden](antwoorden.md).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. met de drie vragen uit I2.6 een probleem **kiezen** dat bij een eigen model past (toepassen). Je laat het zien door de drie vragen te beantwoorden en het plan in vier regels op te schrijven (controle 1 en mijlpaal 1);
2. **benoemen** waar een verslag over een model aan moet voldoen: een eerlijke test, verklaarde fouten, genoemde data en een benoemde grens (onthouden). Je laat het zien door bij "het model is eerlijk" het juiste bewijs te kiezen (controle 2) en twee onderdelen buiten de score te noemen (exit-ticket);
3. een plan met mijlpalen en inleverdata **plannen** dat in de beschikbare uren past (toepassen). Je laat het zien door het planblad met de planning in te vullen en op het exit-ticket de uren te schatten.

Waarom dit ertoe doet: wie een model bouwt en dan alleen "het werkt" zegt, houdt anderen een mooier beeld voor dan klopt. Beoordelen is het deel van het vak waar je het verschil maakt, ook buiten school.

De doelen komen op slide 6, na de vergelijking van twee verslagen: de klas heeft dan zelf gezien wat een goed verslag heeft. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de score in een verslag, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Twee verslagen over hetzelfde model, de klas kiest en zegt waarom | Leest, kiest in tweetallen, zegt het waarom |
| 0:10 | Leerdoelen | 6 | Noemt de doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 7, 8 | De opdracht en de twee routes | Kiest een route |
| 0:16 | Controle van begrip | 9 | Wisbordvraag: welk plan past (controle 1) | Schrijft, steekt op |
| 0:18 | Voordoen | 10 | Maakt hardop een plan voor een voorbeeld | Zegt voor, schrijft mee |
| 0:22 | Uitleg stap 3 | 11 | De beoordeling in vier groepen, met gewicht | Leest mee |
| 0:25 | Controle van begrip | 12 | Wisbordvraag over bewijs van eerlijkheid (controle 2) | Schrijft, steekt op |
| 0:27 | Begeleide inoefening | 13 | Loopt rond bij het plan, tekent mijlpaal 1 af | Maakt het planblad |
| 0:33 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Begint met de data |
| 0:44 | Afsluiting (exit-ticket) | 15 | Deelt niets meer uit | Schrijft het plan in drie zinnen |
| 0:48 | Afsluiting | 16 | Verzamelt de plannen, noemt de inleverdata | Bewaart de bestanden |

Optelling: 3 + 7 + 2 + 4 + 2 + 4 + 3 + 2 + 6 + 11 + 4 + 2 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen van het plan en de beoordeling (slide 10 en 11): 7 minuten, waarin de klas meeschrijft en na afloop controle 2 beantwoordt.

Loopt de les uit: slide 11 (de beoordeling) gaat naar het werkblad en wordt de eerste opdracht van thuis; ik laat dan alleen de vier groepen zien. Daarna kort ik het zelfstandig werken in. Het exit-ticket en het aftekenen van mijlpaal 1 sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Je model scoort 95% op je trainingsdata (je eigen tekeningen) en 70% op de testdata (die van een ander tweetal). Welke score zet je in je verslag? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (beide, met wat het verschil zegt).
- Wie A kiest (alleen 95%), kiest de mooiste score. Dat is niet eerlijk: 95% zegt alleen dat het model de trainingsdata kent (I2.4, I3.1).
- Wie C kiest (alleen 70%), laat de score op de trainingsdata weg. Die is wel interessant: het verschil tussen de twee is het bewijs van overfitten (I2.4).
- Wie D kiest (het gemiddelde), maakt een getal dat niets betekent: 82,5% is geen score van iets.
- Mondelinge ophaalvraag uit I2.6 (een eerdere unit): "Welke drie vragen stel je om te beslissen of een model past?" Antwoord: kun je de regel opschrijven, zijn er veel goede voorbeelden, wat kost een verkeerde uitkomst. Ik wacht minstens drie seconden en kies de beurt met een naamstokje. Wie er maar één of twee noemt, krijgt de ontbrekende vraag van een klasgenoot; ik gebruik ze straks bij slide 10.
- Brugzin: "Vandaag begint jullie eindopdracht. Het gaat vooral om dit: laten zien wat je model kan en wat niet." Noem ook kort één antwoord van het reflectieformulier van I3.1 (vraag 2): wie schreef "het model is slecht", ziet nu dat het verschil tussen train- en testscore juist het bewijs is, en dat het in het verslag hoort.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een goed verslag laat zien wat niet werkt: eerlijke test, verklaarde fouten, genoemde data, een grens (zelf ontdekt) | Nog geen beoordelingsmodel met gewichten |
| 1 | 7, 8 | De opdracht: een toepassing met een eigen model, in twee routes (tekeningen of berichten), met "weet ik niet zeker" | Geen nieuwe modelsoorten; het model is dat van I3.1 |
| 2 | 10 | Een plan in vier regels: probleem, de drie vragen, data en test, grens | Geen planning per uur; die staat op het werkblad |
| 3 | 11 | De beoordeling: vier groepen met een gewicht; wat telt zwaar | Geen details per niveau; die staan in het werkblad |

**Ontdekken (slide 3, 4, 5, 7 minuten).**

1. Slide 3, 1 minuut: "Twee tweetallen trainden hetzelfde model. Ze schreven allebei een verslag. Welk is beter? Zeg het straks met een reden."
2. Slide 4, 5 minuten: de klas ziet beide verslagen, eerst zonder namen bij de rijen. In tweetallen kiezen en een reden bedenken (2 minuten). Dan klik ik: bij elke klik komt de naam van een onderdeel bij een rij. Ik vraag steeds eerst: "Wat mist er bij A?" Klik 1: eerlijke test. Klik 2: fouten verklaard. Klik 3: data genoemd. Klik 4: grens benoemd. Waarop de klas let: bij welke rij van A iets ontbreekt dat B wel heeft. Na elke klik verklaart een leerling (naamstokje) waarom dat onderdeel het verslag betrouwbaarder maakt.
3. Slide 5, 1 minuut: de naam. "Een goed verslag laat zien wat niet werkt."

**Verbinding:** op slide 4 (klik 2) wijs ik naar de L in het midden: dat is dezelfde soort fout die de leerlingen bij stap 7 van I3.1 verklaarden, nu als onderdeel van een verslag (van de vorige les naar deze). Op slide 10 koppel ik het plan aan de drie vragen van I2.6 (van de stof naar de toepassing).

Ik zeg tot slide 5 niets over beoordelingsonderdelen. Vragen die helpen: "Wat weet je na verslag A over het model?", "Zou je verslag B durven geloven?"

## Voordoen (hardop denken)

**Slide 10, 4 minuten. Een plan in vier regels.** Ik maak het plan voor een voorbeeld: "berichten in de klassenchat sorteren op sport en school". Eén regel per klik, en ik zeg steeds hardop wat ik denk.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Probleem: berichten sorteren op onderwerp. Eerst de drie vragen. Kan ik de regel opschrijven? Nee: een woord als 'training' hoort bij sport, maar 'de les' kan ook over gym gaan. Veel voorbeelden? Ja, ik kan er twintig maken. Wat kost een verkeerde uitkomst? Weinig: een bericht komt in de verkeerde map. Dus een model past." |
| 2 | "Data: ik schrijf zelf twintig berichten en haal er twintig van een ander tweetal bij voor de test. Ik noteer wie ze schreef. Mijn berichten zijn allemaal van mij: dat is een zwak punt, dat moet in het verslag." |
| 3 | "Test: de score op mijn eigen berichten én op die van het andere tweetal. Ik verwacht dat de tweede lager is. Ik kijk bij elke fout welke woorden het model verleidden." |
| 4 | "Grens: als het model niet zeker is, zegt het 'weet ik niet' en moet een mens kijken. En ik noem wie het model zou benadelen: berichten in een andere taal, of met veel typefouten." |

Slotzin: "Vier regels, en ik weet al wat ik ga bouwen, testen en opschrijven."

Hier is geen code om na te lopen: ik doe een plan voor. Wat ik bij code zou doen (regel voor regel, waarden hardop) is daarom niet van toepassing; het hardop denken zit in de vier zinnen hierboven. Haken leerlingen af, dan stel ik de drie vragen van I2.6 nog eens aan een tweede voorbeeld.

## Begeleide inoefening en controle van begrip

Twee controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag, en daarna het maken van het plan. Ik ga pas verder als ongeveer 80% het goed heeft. Iedereen schrijft op een wisbordje, ik wacht minstens drie seconden na de vraag en geef de beurt willekeurig met naamstokjes; "zijn er vragen?" is geen controlemoment. Heeft minder dan 80% het goed, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna maken de tweetallen hun plan.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Welk plan past volgens de drie vragen? | C (berichten sorteren op onderwerp) | 1 | Terug naar I2.6 slide 4: kun je de regel opschrijven? |
| 2 | 12 | "Het model is eerlijk." Welk bewijs hoort erbij? | A (de score per groep apart) | 2 | Terug naar slide 4, klik 3 en 4: wie benadeelt het model? |
| Aftekenen | 13, 14 | Mijlpaal 1: het plan in vier regels is goedgekeurd | zie hieronder | 1, 3 | Niet aftekenen; het tweetal verbetert het plan |

De goede letters zijn B (voorkennis), C, A: opeenvolgende vragen hebben nooit dezelfde letter.

Wat de foute antwoorden betekenen:

- Controle 1, antwoord A (btw uitrekenen): een bekende formule schrijf je als regel. Antwoord B (een boete laten beslissen): grote gevolgen en de kans op oneerlijkheid: een mens beslist (I2.6). Antwoord D (tafels uitrekenen): ook een exacte regel.
- Controle 2, antwoord B (een computer is neutraal): de leerling vergeet dat een model de data van mensen overneemt (I2.6). Antwoord C (de totaalscore): een totaalscore kan een groep verbergen die slecht scoort. Antwoord D (het aantal rondes): zegt niets over eerlijkheid.

**Ik doe, wij doen, jij doet.** Ik doe: het plan van slide 10. Wij doen: de klas kiest de route (A of B) met een handopsteking en noemt één probleem per route dat past; ik schrijf drie voorbeelden op het bord. Jij doet: elk tweetal maakt het planblad op het werkblad (slide 13, 6 minuten): probleem en de drie vragen, data en test, de grens, en de planning.

**Aftekenen van mijlpaal 1.** Ik loop rond tijdens slide 13 en 14. Per tweetal kijk ik naar vier dingen: (1) de drie vragen zijn beantwoord en het antwoord is "model" of "mens met hulp van een model", niet "regels"; (2) er is een plan voor eerlijke data (tekeningen of berichten van ten minste één ander tweetal voor de test); (3) de grens (wat doet het programma als het niet zeker is); (4) de planning past in de uren (zie "Zelfstandig werken"). Is het plan niet goed, dan zeg ik wat ontbreekt en kom ik terug.

**De mijlpalen van de hele opdracht.**

| Mijlpaal | Wat ik zie | Wanneer |
| --- | --- | --- |
| 1 Plan goedgekeurd | het planblad met de vier regels en de planning | in de les, 0:27 tot 0:44 |
| 2 Het model werkt | eigen data in het juiste formaat, model getraind, de toepassing geeft een antwoord en een zekerheid | inlevermoment 1 (door de school te bepalen, zie hieronder) |
| 3 Getest | score op eigen en andermans data, minstens één fout verklaard | inlevermoment 2 |
| 4 Ingeleverd en besproken | verslag en code ingeleverd, gesprek van ongeveer 5 minuten | inleverdatum plus gesprek |

**Inlevermomenten.** Ik bepaal in overleg met de school twee inlevermomenten in de weken na deze les, en een inleverdatum met een gesprek van 5 minuten per leerling. Nakijken: hoe de school dit inplant, bijvoorbeeld in een inloopuur. Ik beloof in dit lesplan geen les in een ander thema; de inlevermomenten kunnen digitaal (bestanden delen) en kosten dan geen les. Het gesprek over de eigen code doe ik in een apart moment met elke leerling, zie de antwoorden.

## Zelfstandig werken

**Slide 14, 11 minuten.** Begin pas als controle 2 goed ging en het plan is goedgekeurd of bijna. Het zelfstandig werken is het begin van de opdracht: de data maken. Wat in de les niet af komt, is thuiswerk.

De instructie telt mee in de elf minuten en staat in vier korte punten op de slide. Ik zeg de zes punten:

1. Wat: opdracht 1 en 2 hieronder, havo en vwo hetzelfde.
2. Hoe: in het tweetal, en de eerste twee minuten werkt iedereen zonder hulp.
3. Hoe lang: elf minuten, met de timer op de slide.
4. Hulp: eerst de hulpkaart op het werkblad, dan een ander tweetal, dan ik.
5. Het werk: ik teken mijlpaal 1 af en kijk tijdens het rondlopen mee. Wat niet af komt, is thuiswerk.
6. Klaar: begin aan het model en de toepassing.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten in de les |
| --- | --- | --- | --- | --- | --- |
| 1 | synthese | Planblad afmaken, route kiezen, mijlpaal 1 afvragen | in de les | in de les | 2 |
| 2 | synthese | De bestanden uit de map `materiaal` openen, data beginnen | in de les | in de les | 9 |

Thuis (inclusief dingen die in de les begonnen zijn):

| Stap | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| Data maken | synthese | eigen voorbeelden: minstens 8 per klasse, bij route A 8 tekeningen per letter, bij route B 12 berichten per label | 45 minuten | 60 minuten (minstens 12 per klasse) |
| Model en toepassing | synthese | het model trainen, de toepassing schrijven met "weet ik niet zeker" | 45 minuten | 45 minuten |
| Testen | verdieping | data van een ander tweetal ophalen, score en fouten, één fout verklaren | 30 minuten | 45 minuten (verwarringstabel, één verbetering met meting) |
| Beoordelingsverslag | synthese | het sjabloon op het werkblad invullen | 60 minuten | 75 minuten (vooroordeel en grens uitgebreid) |
| Totaal thuis | | | ongeveer 3 uur | ongeveer 4 uur |

Haalbaarheid: de les levert het plan en een begin van de data. Tweetallen die het werkblad van I3.1 hebben, hebben al een werkend model; zij kunnen meteen aan de toepassing. De uren thuis zijn geschat voor een tweetal dat het werk verdeelt; wie alleen werkt, doet er langer over. Het model zelf traint in minder dan een seconde, dus de rekentijd telt niet mee.

Wie bij controle 1 of 2 onder de balk zat, werkt de eerste minuten met mij aan opdracht 1 (het planblad), de makkelijkste opdracht, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij het plan vraag ik "Hoe controleer je dat je test eerlijk is?", bij de data "Wat is je volgende stap?".

Wat ik veel zie, en wat ik dan vraag:

- Een plan zonder test op andermans data: "Van wie krijg je tekeningen of berichten om op te testen?"
- "Het model is eerlijk" zonder bewijs: "Voor welke groep scoort het slechter? Hoe weet je dat?"
- Te veel willen: een eigen verhaal, een eigen model, drie routes: "Welke route heb je nodig voor één goed verslag?"
- Een probleem dat met regels kan: "Kun je de regel opschrijven? Waarom dan een model?"
- Alleen de score in het verslag: "Welke fouten maakt het model, en waarom?"

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Op een briefje, naam erop, inleveren bij de deur:

1. Schrijf je plan in drie zinnen: probleem, data en test, grens. (doel 1)
2. Noem twee dingen die in je verslag moeten staan, buiten de score. (doel 2)
3. Hoeveel uur verwacht je thuis nodig te hebben, en wanneer ga je het doen? (doel 3)

Na de les noteer ik per vraag het percentage: vraag 1 goed (alle drie de onderdelen) … %, "het model beslist" bij grote gevolgen … %, anders … %; vraag 2 goed (twee onderdelen buiten de score) … %, alleen de score … %; vraag 3 een uur en een dag … %, geen planning … %. Is minder dan 80% goed bij vraag 1, dan loop ik de plannen van die tweetallen na voor het eerste inlevermoment. Er is geen volgende les in dit thema, dus de actie gebeurt bij de inlevermomenten.

Na de les lees ik de briefjes op vraag 1: wie "het model beslist" schrijft bij een probleem met grote gevolgen, spreek ik aan voor het eerste inlevermoment.

Slide 16 sluit het thema af: je hebt een model gebouwd, getest en beoordeeld. Dat is de volgorde waarin elk AI-systeem beoordeeld moet worden.

## Differentiatie havo/vwo

- **Havo (soort: synthese):** één route, eigen data van minstens 8 per klasse, een test op andermans data, minstens één fout verklaard, en in het verslag de data, de grens en één vooroordeel dat het model kan hebben. Bij route A is het model het eigen `leer.py` uit I3.1; bij route B is `model.py` af en schrijft de leerling de toepassing eromheen.
- **Vwo (soort: synthese en verdieping):** hetzelfde, en minstens 12 voorbeelden per klasse, een verwarringstabel bij de test, één verbetering met een meting (meer data, andere woorden of een andere drempel), en in het verslag een analyse van wie het model benadeelt en een voorstel voor toezicht door een mens.
- **Sneller klaar (beide):** de drempel voor "weet ik niet zeker" verschuiven en meten wat er met de score en het aantal "weet ik niet" gebeurt.
- **Meer steun nodig:** een route kiezen waarvoor mijn voorbeeldprogramma bijna af is (route A: `herken_tekening.py`; route B: `herken_bericht.py`) en alleen eigen data maken. Het verslag blijft verplicht, maar het sjabloon geeft de zinnen om af te maken.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| De voorbeelden waarmee je traint | trainingsdata | De eigen voorbeelden waar het model van leert | Je eigen 8 tekeningen per letter | De tekeningen van een ander tweetal |
| De voorbeelden waarmee je test | testdata | Voorbeelden van een ander tweetal die het model niet zag | De berichten van het andere tweetal | Je eigen berichten |
| Het model twijfelt | weet ik niet zeker | Het programma zegt dat het niet zeker is en een mens kijkt | Zekerheid 0,55: "weet ik niet zeker" | Altijd een antwoord geven |

In het verslag en op het werkblad heet de testdata ook "andermans data"; dat is hetzelfde begrip.

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een hoge score is een goed model | Voorkennisvraag, antwoord A; verslag met alleen "98%" | Slide 2: welke score meld je? | Slide 4: de test op andermans data en de verklaarde fouten | Hypothese |
| Een computer is neutraal, dus mijn model ook | Controle 2, antwoord B; "het model is eerlijk" zonder bewijs | Ophaalvraag over de drie vragen uit I2.6 | Controle 2: de score per groep apart | Hypothese |
| Een verslag is er om te laten zien dat het werkt | Verslag zonder fouten of grenzen | Slide 3 en 4: de klas kiest zelf tussen twee verslagen | Slide 4: B is beter, want het laat zien wat niet werkt | Hypothese |
| Meer functies zijn beter | Een plan met drie routes tegelijk | Slide 8: twee routes, kies er één | Eén route en één goed verslag | Hypothese |
| Een model dat "weet ik niet" zegt is mislukt | Verwijdert "weet ik niet zeker" | Slide 10, klik 4: de grens hoort in het plan | Een toepassing die weet wanneer een mens moet kijken, is beter dan een die altijd antwoordt | Hypothese |
| De hulp van een chatbot is altijd fout of altijd goed | Plakt code zonder te begrijpen | Het logboek: hulp noemen | De regelvraag bij het gesprek; zie het beoordelingsmodel | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- I3.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) (dient doel 1 en 3): het planblad, de mijlpalen, de planning, het verslagsjabloon en de eigen controlelijst. [Antwoorden](antwoorden.md): het beoordelingsmodel met niveaus en weging, de lijst voor het gesprek, het voorbeeldverslag, de regels voor eigen werk en hulp van een chatbot.
- Map [`materiaal/`](materiaal/model.py) (dient doel 1: de routes waaruit de leerling kiest, en daarna de thuisopdracht): `model.py` (een algemeen model: elke lijst getallen met een doel van 0 of 1), `tekst.py` (berichten omzetten in getallen), `herken_tekening.py` en `herken_bericht.py` (voorbeeldtoepassingen met "weet ik niet zeker"), `berichten_voorbeeld.txt` en `berichten_test.txt` (verzonnen berichten; sport en school). Route A gebruikt het model, `leer.py` en `voorbeelden.txt` van I3.1.
- Computers met Python 3.11 of nieuwer. Er zijn geen extra bibliotheken nodig (alleen `math`, `random` en `sys`).
- Wisbordjes en stiften (controle 1 en 2, doel 1 en 2), briefjes voor het exit-ticket (alle doelen).
- Slide 4 gebruikt het eigen onderdeel `Verslagen`. Het beeld hangt alleen aan het kliknummer: vooruit, terug en springen geven hetzelfde beeld.
- Alle cijfers in de voorbeelden (95%, 70%, 98%, 71%) zijn verzonnen of gemeten met mijn eigen testbestanden (de berichten: oefen 24 van 24, nieuwe berichten 11 van 12 met 40 woorden, Python 3.13).
- Wat niet te controleren was: hoe de school de inlevermomenten en de gesprekken inplant, en hoe zwaar de eindopdracht meetelt (PTA). Nakijken bij de sectie. De gebruikte feiten over wet en regelgeving staan in I2.6 (Materiaal); ik herhaal ze hier niet.
