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

**Aansluiting op de buurlessen.** Gebruik de woorden van I2.2 tot en met I2.4 en I3.1: *model*, *knoppen* (gewichten en bias), *trainen*, *trainingsdata*, *testdata* en *overfitten*. De drie vragen komen uit I2.6. Slide 2 haalt de scores op trainingsdata en testdata uit I3.1 terug; in het verslag heet de testdata ook "andermans data".

Dit is een eindopdracht. De les is een startles: de opdracht, de beoordeling, een plan dat je aftekent en het begin van de data. De rest gebeurt thuis. Hoe zwaar de opdracht meetelt, staat in het PTA van de school; het beoordelingsmodel werkt met vier groepen (slide 11) en niveaus 0 tot en met 3 per onderdeel.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. met de drie vragen uit I2.6 een probleem **kiezen** dat bij een eigen model past (toepassen). Je laat het zien met de drie vragen en een plan in vier regels (controle 1 en mijlpaal 1).
2. **benoemen** wat er in een verslag over een model moet staan: een eerlijke test, verklaarde fouten, de herkomst van de data en een grens (onthouden). Je laat het zien met het juiste bewijs bij "het model is eerlijk" (controle 3) en twee onderdelen buiten de score (exit-ticket).
3. een **planning** maken met mijlpalen die in de beschikbare uren past (toepassen). Je laat het zien met de planning op het planblad en een schatting van de uren op het exit-ticket.

De doelen komen op slide 6, nadat de klas twee verslagen heeft vergeleken.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de score in een verslag | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Twee verslagen over hetzelfde model | Kiest in tweetallen het beste verslag, met een reden |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: de opdracht | 7 en 8 | De opdracht en de twee routes | Kiest een route |
| 0:16 | Controle van begrip | 9 | Wisbordvraag: welk plan past? | Schrijft een letter op |
| 0:18 | Voordoen | 10 | Maakt hardop een plan in vier regels | Denkt mee |
| 0:22 | Uitleg: de beoordeling | 11 | De vier groepen en hun gewicht | Leest mee |
| 0:25 | Controle van begrip | 12 | Wisbordvraag over bewijs van eerlijkheid | Schrijft een letter op |
| 0:27 | Begeleide inoefening | 13 | Loopt rond, tekent mijlpaal 1 af | Maakt het planblad |
| 0:33 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Begint met de data |
| 0:44 | Afsluiting | 15 en 16 | Exit-ticket, afsluiting van het thema | Schrijft het plan in drie zinnen |

Het langste stuk uitleg achter elkaar is slide 10 en 11: 7 minuten, met daarna de wisbordvraag van slide 12.

> **Loopt de les uit?** Laat op slide 11 alleen de vier groepen zien; de details lezen de leerlingen thuis op het werkblad. Kort daarna het zelfstandig werken in. Sla het exit-ticket en het aftekenen van mijlpaal 1 nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Je model scoort 95% op de trainingsdata en 70% op de testdata. Welke score zet je in je verslag? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (beide, en wat het verschil zegt).
- A: de leerling kiest de mooiste score. 95% zegt alleen dat het model de trainingsdata kent.
- C: de leerling laat de trainingsscore weg, terwijl het verschil het bewijs van overfitten is.
- D: 82,5% is geen score van iets.

Vraag daarna mondeling: "Welke drie vragen stel je om te beslissen of een model past?" (I2.6). Goed: kun je de regel opschrijven, zijn er veel goede voorbeelden, wat kost een verkeerde uitkomst. Wie er één mist, krijgt hem van een klasgenoot; je gebruikt ze weer op slide 10.

Brugzin: "Vandaag begint je eindopdracht. Het gaat vooral om dit: laten zien wat je model kan en wat niet." Noem kort een antwoord als "het model is slecht" uit het reflectieformulier van I3.1: het verschil tussen de twee scores hoort juist in het verslag.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een goed verslag laat zien wat niet werkt (zelf ontdekt) | Nog geen beoordelingsmodel |
| 1 | 7 en 8 | De opdracht: een toepassing met een eigen model, in twee routes, met "weet ik niet zeker" | Geen nieuw soort model: het is dat van I3.1 |
| 2 | 10 | Een plan in vier regels | Geen planning per uur; die staat op het werkblad |
| 3 | 11 | De beoordeling in vier groepen, met gewicht | Geen uitgewerkte niveaus per onderdeel |

**Slide 3, 1 minuut.** "Twee tweetallen trainden hetzelfde model en schreven allebei een verslag. Welk verslag is beter? Zeg straks waarom."

**Slide 4, 5 minuten.** De klas ziet beide verslagen, eerst zonder namen bij de rijen. Tweetallen kiezen een verslag en bedenken een reden (2 minuten). Vraag voor elke klik: "Wat mist er bij A?"

Bij elke klik verschijnt de naam van een onderdeel: eerlijke test, fouten verklaard, data genoemd, grens benoemd. Na elke klik legt een leerling (naamstokje) uit waarom dat onderdeel het verslag betrouwbaarder maakt. Wijs bij klik 2 op de L in het midden: dezelfde fout als bij stap 7 van I3.1.

**Slide 5, 1 minuut.** De naam: "Een goed verslag laat zien wat niet werkt." Zeg tot hier niets over beoordelingsonderdelen.

**Slides 7 tot 8, 4 minuten.** De opdracht en de twee routes: tekeningen (route A) of berichten (route B). Laat de klas met handopsteken een route kiezen en per route één passend probleem noemen; schrijf drie voorbeelden op het bord.

**Slide 11, 3 minuten.** De beoordeling in vier groepen: probleem en data (25 punten), werking en test (35), fouten en grenzen (25), proces en uitleg (15). Benadruk dat een programma zonder "weet ik niet zeker" niet verder komt dan niveau 1 bij werking.

## Voordoen (hardop denken)

**Slide 10, 4 minuten.** Maak hardop een plan voor "berichten in de klassenchat sorteren op sport en school". Eén regel per klik.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst de drie vragen. Kan ik de regel opschrijven? Nee: 'training' hoort bij sport, maar 'de les' kan ook over gym gaan. Veel voorbeelden? Ja, ik kan er twintig maken. Wat kost een fout? Weinig: een bericht komt in de verkeerde map. Dus een model past." |
| 2 | "Data: ik schrijf zelf twintig berichten en haal er twintig van een ander tweetal bij voor de test. Mijn berichten zijn allemaal van mij: dat zwakke punt moet in het verslag." |
| 3 | "Test: de score op mijn eigen berichten én op die van het andere tweetal. Ik verwacht dat de tweede lager is. Bij elke fout kijk ik welke woorden het model de verkeerde kant op duwden." |
| 4 | "Grens: twijfelt het model, dan zegt het 'weet ik niet' en kijkt een mens. En wie benadeelt het model? Berichten in een andere taal, of met veel typefouten." |

Slotzin: "Vier regels, en ik weet wat ik ga bouwen, testen en opschrijven." Stel daarna moment 2 op het wisbordje: "Het model geeft zekerheid 0,55. Geeft de toepassing een vast antwoord, of zegt hij 'weet ik niet zeker'?" (Weet ik niet zeker, zodat een mens kijkt.) Haakt de klas af, stel de drie vragen dan nog eens bij een tweede voorbeeld.

## Begeleide inoefening en controle van begrip

**Slide 9, 2 minuten, en slide 12, 2 minuten.** Iedereen schrijft op het wisbordje. Wacht drie seconden en kies de beurt met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Welk plan past volgens de drie vragen? | C (berichten sorteren op onderwerp) | 1 | Loop de drie vragen bij elk antwoord langs: kun je de regel opschrijven? |
| 2 | 10 | Het model geeft zekerheid 0,55. Vast antwoord of "weet ik niet zeker"? | Weet ik niet zeker | 1 | Slide 10, klik 4: bij twijfel kijkt een mens |
| 3 | 12 | "Het model is eerlijk." Welk bewijs hoort erbij? | A (de score per groep apart) | 2 | Terug naar slide 4, klik 3 en 4: wie benadeelt het model? |

- Controle 1, A en D (btw, tafels): daarvoor bestaat een vaste regel. B (een boete): grote gevolgen, dus een mens beslist (I2.6).
- Controle 2, vast antwoord: de leerling denkt dat twijfel toegeven betekent dat het model mislukt is.
- Controle 3, B: de leerling vergeet dat een model de data van mensen overneemt. C: een totaalscore kan een groep verbergen die slecht scoort. D: het aantal rondes zegt niets over eerlijkheid.

**Slide 13, 6 minuten.** Doe eerst één voorbeeld voor route A (twee letters herkennen) samen met de klas op wisbordjes: waar komen de testdata vandaan, en wanneer zegt het programma "weet ik niet zeker"? Help met een vraag ("Van wie krijg je tekeningen die het model nog niet zag?"), niet met het antwoord. Daarna maakt elk tweetal het planblad op het werkblad. Loop rond en teken mijlpaal 1 af als je vier dingen ziet:

1. De drie vragen zijn beantwoord, met als uitkomst "model" of "mens met hulp van een model".
2. Er is een plan om testdata van een ander tweetal te krijgen.
3. Er staat een grens: wat doet het programma als het twijfelt?
4. De planning past in de uren.

Klopt het plan niet, zeg dan wat ontbreekt en kom terug.

**De mijlpalen van de hele opdracht.**

| Mijlpaal | Wat je wilt zien | Wanneer |
| --- | --- | --- |
| 1 Plan goedgekeurd | Planblad met de drie vragen, vier regels en de planning | In de les |
| 2 Het model werkt | Eigen data, model getraind, de toepassing geeft een antwoord en een zekerheid | Inlevermoment 1 |
| 3 Getest | Score op eigen en andermans data, minstens één fout verklaard | Inlevermoment 2 |
| 4 Ingeleverd en besproken | Verslag, programma, data en logboek, plus een gesprek van 5 minuten | Inleverdatum |

Spreek met de school twee inlevermomenten en een inleverdatum af in de weken na deze les. De inlevermomenten kunnen digitaal en kosten dan geen les. Het gesprek over de eigen code (vijf minuten) voer je met elke leerling apart: wijs twee regels aan (één eigen regel en één van de partner of met hulp) en vraag wat die regel doet, waarom hij er staat en wat er gebeurt als je hem verandert.

## Zelfstandig werken

**Slide 14, 11 minuten.** Begin pas als controle 3 goed ging. Zeg de zes punten:

1. Wat: maak het planblad af en begin met je data.
2. Hoe: in het tweetal; de eerste twee minuten zonder hulp.
3. Hoe lang: elf minuten, met de timer.
4. Hulp: eerst een ander tweetal, dan jij.
5. Het werk: jij tekent mijlpaal 1 af. Wat niet af komt, is thuiswerk.
6. Klaar: train je model.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| Planblad | synthese | Plan afmaken, route kiezen, mijlpaal 1 laten aftekenen | in de les | in de les |
| Data maken | synthese | Eigen voorbeelden in het juiste formaat | minstens 8 per klasse, 45 minuten | minstens 12 per klasse, 60 minuten |
| Model en toepassing | synthese | Model trainen, toepassing met "weet ik niet zeker" schrijven | 45 minuten | 45 minuten |
| Testen | verdieping | Testen op andermans data, één fout verklaren | 30 minuten | 45 minuten, met verwarringstabel en één verbetering |
| Verslag | synthese | Het sjabloon op het werkblad invullen | 60 minuten | 75 minuten |

Samen is dat thuis ongeveer 3 uur voor havo en 4 uur voor vwo, voor een tweetal dat het werk verdeelt. Wie in I3.1 een werkend model maakte, kan meteen aan de toepassing.

Begin bij wie onder de 80% zat bij controle 1, 2 of 3: werk de eerste minuten samen aan het planblad. Geef bij het rondlopen opmerkingen over de aanpak, geen cijfer.

Wat je vaak ziet:

- Een plan zonder test op andermans data: "Van wie krijg je voorbeelden om op te testen?"
- "Het model is eerlijk" zonder bewijs: "Voor welke groep scoort het slechter? Hoe weet je dat?"
- Te veel willen: "Welke route heb je nodig voor één goed verslag?"
- Een probleem dat met een regel kan: "Kun je de regel opschrijven? Waarom dan een model?"
- Alleen de score in het verslag: "Welke fouten maakt het model, en waarom?"

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Op een briefje, met naam, inleveren bij de deur:

1. Schrijf je plan in drie zinnen: probleem, data en test, grens. (doel 1)
2. Noem twee dingen die in je verslag moeten staan, buiten de score. (doel 2)
3. Hoeveel uur heb je thuis nodig, en wanneer doe je het? (doel 3)

Lees de briefjes na de les op vraag 1. Heeft minder dan 80% die goed, loop dan de plannen van die tweetallen na vóór het eerste inlevermoment. Wie "het model beslist" schrijft bij een probleem met grote gevolgen, spreek je dan aan.

**Slide 16, 2 minuten.** Sluit het thema af: je hebt een model gebouwd, getest en beoordeeld. In die volgorde beoordeel je elk AI-systeem.

## Differentiatie havo/vwo

- **Havo:** één route, minstens 8 eigen voorbeelden per klasse, een test op andermans data, één verklaarde fout, en in het verslag de data, de grens en één mogelijk vooroordeel. Route A gebruikt `leer.py` uit I3.1; bij route B is `model.py` af en schrijft de leerling de toepassing.
- **Vwo:** daarbij minstens 12 voorbeelden per klasse, een verwarringstabel, één verbetering met een meting, en in het verslag de score per groep en een voorstel voor toezicht door een mens.
- **Extra (beide):** de drempel voor "weet ik niet zeker" verschuiven en meten wat er met de score en het aantal keer "weet ik niet" gebeurt.
- **Meer steun:** start vanuit `herken_tekening.py` (route A) of `herken_bericht.py` (route B) en maak alleen eigen data. Het verslag blijft verplicht.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| De voorbeelden waarmee je traint | trainingsdata | De eigen voorbeelden waarvan het model leert | Je eigen 8 tekeningen per letter | De tekeningen van een ander tweetal |
| De voorbeelden waarmee je test | testdata (andermans data) | Voorbeelden van een ander tweetal die het model niet zag | De berichten van het andere tweetal | Je eigen berichten |
| Het model twijfelt | weet ik niet zeker | Het programma zegt dat het niet zeker is, en een mens kijkt | Zekerheid 0,55: "weet ik niet zeker" | Altijd een antwoord geven |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een hoge score is een goed model | Slide 2, A; een verslag met alleen "98%" | Slide 2: welke score meld je? | Slide 4: de test op andermans data en de verklaarde fouten | Hypothese |
| Een computer is neutraal, dus mijn model ook | Controle 3, B; "het model is eerlijk" zonder bewijs | De drie vragen uit I2.6 | Controle 3: de score per groep apart | Hypothese |
| Een verslag laat zien dat het werkt | Een verslag zonder fouten of grenzen | Slide 3 en 4: de klas kiest zelf tussen twee verslagen | Slide 4: B is beter, want het laat zien wat niet werkt | Hypothese |
| Meer functies is beter | Een plan met drie routes tegelijk | Slide 8: kies één route | Eén route en één goed verslag | Hypothese |
| "Weet ik niet" betekent dat het model mislukt is | Controle 2, vast antwoord; haalt "weet ik niet zeker" weg | Slide 10, klik 4: de grens hoort in het plan | Een toepassing die weet wanneer een mens moet kijken, is beter | Hypothese |
| Hulp van een chatbot is altijd fout of altijd goed | Plakt code zonder die te begrijpen | Het logboek: hulp noemen | De regelvragen in het gesprek | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (routes, planblad, mijlpalen, eisen, verslagsjabloon, regels voor hulp van een chatbot, controlelijst en logboek), één per tweetal.
- Bestanden bij deze les: [`model.py`](materiaal/model.py) (een model voor elke lijst getallen met doel 0 of 1), `tekst.py` (berichten omzetten in getallen), `herken_tekening.py` en `herken_bericht.py` (voorbeeldtoepassingen met "weet ik niet zeker"), en `berichten_voorbeeld.txt` en `berichten_test.txt` (berichten over sport en school). Route A gebruikt ook `leer.py` en `voorbeelden.txt` uit I3.1.
- Een computer met Python 3.11 of nieuwer per tweetal. Er zijn geen extra bibliotheken nodig.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- De percentages op de dia's (95%, 70%, 98%, 71%) zijn voorbeelden.
- Stem de inlevermomenten, gesprekken en weging voor het schoolexamen (PTA) vooraf af met de sectie.
