# Lesplan Q1.5: Een toekomstscenario onderbouwen

| | |
| --- | --- |
| **Code** | Q1.5 |
| **Domein** | Q Maatschappelijke en individuele invloed van informatica, subdomein Q1 Maatschappelijke invloed |
| **Eindtermen** | Q1 (positieve en negatieve effecten van informatica verklaren en voorspellen), A4 (ethisch handelen: wie wint en wie verliest) |
| **Niveau** | alleen vwo; havo slaat deze les over. In het zelfstandig werken is er een basisroute en een verdiepingsroute |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | Q1.4 Voorspellen: wat doet deze techniek over tien jaar? |
| **Volgende les** | Q2.1 Van wie is het? Auteursrecht en licenties (hv-les; havo en vwo volgen die samen) |
| **Voorkennis** | een keten van gevolgen, de labels zeker, waarschijnlijk en mogelijk, de aanname achter een gevolg en een signaal met getal, plek en moment ([Q1.4](../Q1.4-voorspellen-over-tien-jaar/lesplan.md)); winnaars en verliezers van een techniek ([Q1.1](../Q1.1-winnaars-en-verliezers/lesplan.md)); procenten vermenigvuldigen (wiskunde, onderbouw) |

**Voor de les.** Deze les is alleen voor vwo; havo slaat hem over. Hij gebruikt uit Q1.4 de keten, de labels, de aanname en het signaal, en uit Q1.1 winnaar, verliezer en schakel. Nieuw zijn drie dingen: dezelfde gegevens passen bij meer dan één toekomst, een scenario komt uit twee onzekerheden, en de kans op een verhaal is het product van de schakels. De leerlingen moeten procenten kunnen vermenigvuldigen; kansrekening is niet nodig. De app, de scholen en alle getallen zijn voorbeelden. De les is op papier; alleen opdracht 5 (huiswerk) vraagt een computer.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** hoe een aanname een lijn bepaalt: bij dezelfde gegevens een lineaire, een exponentiële en een afvlakkende lijn met hun aanname beschrijven (begrijpen). Je ziet het bij slide 4, opdracht 1 en exit-ticket vraag 1;
2. bij een techniek twee onzekerheden **kiezen** die onzeker zijn en veel invloed hebben, en daaruit vier werelden maken met een naam, een winnaar en een verliezer (evalueren). Je ziet het in controle 1, opdracht 2 en exit-ticket vraag 2;
3. een scenario **onderbouwen**: de kans op het hele verhaal uitrekenen, de zwakste schakel noemen en een signaal kiezen dat twee scenario's scheidt (evalueren). Je ziet het in controle 2 tot en met 4, opdracht 3 en exit-ticket vraag 3.

De doelen komen op slide 6, nadat de klas zelf heeft gezien dat één lijn een aanname verbergt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag uit Q1.4, mondelinge vraag | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot en met 5 | Zes jaar gegevens, laat een lijn tekenen, toont drie lijnen | Tekent, stemt, verdedigt |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Voordoen en controle 1 | 7 en 8 | Denkt hardop: twee onzekerheden, vier werelden | Zegt de volgende wereld, schrijft een letter op |
| 0:20 | Uitleg en controle 2 | 9 en 10 | De kans op een keten daalt | Voorspelt, rekent, schrijft een letter op |
| 0:25 | Uitleg en controle 3 | 11 en 12 | Het scheidende signaal | Schrijft een letter op |
| 0:29 | Begeleide inoefening | 13 | Vier schakels samen | Rekent, schrijft op |
| 0:32 | Controle 4 | 14 | Wisbordvraag | Rekent alleen, schrijft een letter op |
| 0:34 | Zelfstandig werken | 15 | Loopt rond | Opdracht 2 en 3 |
| 0:45 | Afsluiting | 16 en 17 | Exit-ticket | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 6 minuten, en de klas zegt steeds de volgende wereld.

> **Loopt de les uit?** Laat op slide 4 alleen de lineaire lijn en de verzadiging zien en bespreek de exponentiële mondeling. Maak het zelfstandig werken 8 minuten, alleen opdracht 2. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Welk label past bij een gevolg dat direct uit de techniek volgt?" Bordjes tegelijk omhoog.

- Goed: B, zeker.
- A (waarschijnlijk): verwart zeker met een lopende trend.
- C (mogelijk): ziet geen verschil met keuzes van mensen.
- D (onmogelijk): is geen label uit Q1.4.

Vraag daarna, met een naamstokje: "Wat moet bovenaan je programma staan om `math.exp` te gebruiken?" `import math`; zonder die regel krijg je een NameError (D1.21). Dat is nodig bij opdracht 5. Brug: "In Q1.4 maakte je één keten met labels. Vandaag: wat als je niet weet welke keten gebeurt?"

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot en met 5 | Dezelfde gegevens passen bij meer dan één toekomst; de aanname bepaalt de lijn | Regressie, formules voor de lijnen |
| 1 | 7 en 8 | Een scenario komt uit twee onzekerheden die onzeker zijn en veel invloed hebben: 2 × 2 is vier werelden | Drie onzekerheden, kansen per wereld |
| 2 | 9 en 10 | De kans op een verhaal is het product van de schakels; hoe langer het verhaal, hoe kleiner de kans | Afhankelijke kansen, andere rekenregels |
| 3 | 11 en 12 | Een scheidend signaal komt in het ene scenario voor en in het andere niet | Kansen bijwerken als er signalen komen |

**Slides 3 tot en met 5, 9 minuten.** Zeg tot klik 4 op slide 4 niets over aannames.

1. Slide 3, 2 minuten: "Zoveel van de 1000 scholen in de regio gebruiken een leerhulp-app: 6, 12, 25, 48, 90, 160, van 2021 tot en met 2026. Schrijf op hoeveel het er in 2036 zijn, en teken je lijn vanaf 2026." Alleen, zonder overleg.
2. Slide 4, 6 minuten: vraag wie een rechte lijn heeft, een lijn die steeds steiler wordt en een lijn die afvlakt; noteer de aantallen. Klik de drie lijnen: lineair (860 in 2036), exponentieel (in 2029 al meer dan 1000, dus onmogelijk) en verzadiging (400). Laat stemmen en verdedigen: "Welke is de goede?" Pas dan klik 4: de aannames. Laat een leerling uitleggen waarom de exponentiële lijn onmogelijk is.
3. Slide 5, 1 minuut: "De aanname maakt de toekomst."

Helpende vragen: "Wat moet er waar zijn om jouw lijn te laten kloppen?", "Kan dat tot 2036?" en "Wat is de bovengrens?"

**Verbinding:** op slide 9 worden de labels uit Q1.4 een kans per schakel; op slide 11 wordt het signaal uit Q1.4 een signaal dat twee scenario's scheidt.

## Voordoen (hardop denken)

**Slide 7, 6 minuten.** De leerhulp-app uit de ontdekking. Stel bij elke klik dezelfde vraag: "Wat weet ik niet, en wat verandert er dan veel?" Vanaf klik 3 zegt de klas de volgende wereld.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Wat weet ik niet? Of de app betrouwbaar blijft of vaak fouten maakt; dat bepaalt wie hem vertrouwt. En wie betaalt: de school voor iedereen, of de ouders? Dat bepaalt wie hem krijgt. Dat het gebruik groeit, weet ik al min of meer, dus daar bouw ik geen scenario op." |
| 2 | "Fouten, en de school betaalt: overal dezelfde fouten. De maker wint; wie blind vertrouwt, verliest." |
| 3 | "Betrouwbaar, en de school betaalt: een gelijke tutor. Leerlingen zonder hulp thuis winnen; de bijlesbureaus verliezen." |
| 4 | "Fouten, en de ouders betalen: weinig gebruik. Leraren die zelf uitleggen winnen; wie er wel op rekende, verliest." |
| 5 | "Betrouwbaar, en de ouders betalen: een tutor voor wie het kan betalen. Gezinnen met geld winnen, gezinnen zonder geld verliezen. Dit scenario wil ik onderbouwen." |

Slotzin: "Een scenario is geen voorspelling, maar een verhaal dat kan kloppen. Ik wil vier verhalen, geen gok."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 0 | 5 | "Elk jaar komen er 70 scholen bij." Is dat een aanname of een gegeven? | Aanname | 1 | Vraag: "Staat dat in de tabel?" Nee, het moet in de wereld waar zijn |
| 1 | 8 | Welke onzekerheid is het best om scenario's op te bouwen? | C (of de app betrouwbaar blijft) | 2 | Vier kandidaten in een tabel op het bord: onzeker ja of nee, invloed groot of klein |
| 1b | 8 | "Het gebruik groeit." Is dat een goede onzekerheid? (ja of nee) | Nee | 2 | Vraag: "Weten we dat al min of meer?" Dan is het niet onzeker |
| 1c | 8 | "Tutor voor wie betaalt." Is dat een voorspelling? (ja of nee) | Nee | 2 | Zeg: een scenario is een verhaal dat kan kloppen |
| 2 | 10 | Vijf schakels van 90%: hoe groot is de kans op het hele verhaal? | A (ongeveer 59%) | 3 | Slide 9 opnieuw; laat elk getal zelf uitrekenen |
| 3 | 12 | Welk signaal scheidt "Gelijke tutor" van "Tutor voor wie betaalt"? | D (of de school de app in 2030 voor alle leerlingen betaalt) | 3 | Vraag: "Wat is het verschil tussen de twee scenario's?" |
| 3b | 12 | Het aantal downloads in 2030. Is dat een scheidend signaal? (ja of nee) | Nee | 3 | Vraag: "Komt dat in beide scenario's voor?" Ja, dus het scheidt niet |
| 4 | 14 | Drie schakels van 80%, 50% en 90%: hoe groot is de kans? | B (ongeveer 36%) | 3 | Doe opdracht 3a samen |

Wat een fout antwoord betekent:

- Moment 0, gegeven: de leerling neemt de lijn voor de werkelijkheid. Moment 1b, ja: hij kiest een lopende trend. Moment 1c, ja: hij ziet een scenario als een uitspraak over wat gebeurt.
- Moment 1, A (of leerlingen een laptop hebben): bijna zeker, dus niet onzeker. B (de kleur van het logo) en D (of het regent): onzeker, maar zonder invloed.
- Moment 2, B (90%): denkt dat het verhaal even waarschijnlijk is als één schakel. C of D: schat zonder te vermenigvuldigen.
- Moment 3b, ja: de leerling kiest een getal dat in beide scenario's voorkomt.
- Moment 3, A (downloads): gebeurt in alle scenario's. B (leuk vinden): een mening, zonder getal of moment. C (wifi): is in beide scenario's hetzelfde.
- Moment 4, A (73%): neemt het gemiddelde. C (50%): neemt de zwakste schakel als kans op het geheel. D (220%): telt op.

**Slide 13, 3 minuten.** Samen: "Tutor voor wie betaalt" met vier schakels (90%, 80%, 70% en 90%). Iedereen schrijft de kans en de zwakste schakel op het wisbordje: ongeveer 45%, en de derde schakel (70%). Daarna doet iedereen controle 4 alleen.

## Zelfstandig werken

**Slide 15, 11 minuten.** Begin pas als moment 2 tot en met 4 goed gingen; doe anders eerst opdracht 3a klassikaal en maak het zelfstandig werken 8 minuten. Zeg: "Werk alleen. Maak opdracht 2a of, als je een uitdaging wilt, 2b. Daarna opdracht 3; wie 2b koos, maakt ook 3c. De eerste twee minuten zonder hulp. Vast? Eerst je buur, dan ik. Klaar? Opdracht 4."

| Opdracht | Inhoud | Basis | Uitdaging | Tijd |
| --- | --- | --- | --- | --- |
| 1 | Drie lijnen in 2031 uitrekenen en de aanname noemen | huiswerk | huiswerk | 5 minuten |
| 2 | Bezorgrobot: vier werelden (2a met gegeven onzekerheden, 2b zelf kiezen) | 2a in de les | 2b in de les | 6 minuten |
| 3a en b | De kans op het verhaal en de zwakste schakel | in de les | in de les | 5 minuten |
| 3c | Een scheidend signaal | huiswerk | in de les | 3 minuten |
| 4 | Een onderbouwing van zes zinnen | extra | huiswerk | 10 minuten |
| 5 | Python: de lijnen en de kans narekenen | extra | huiswerk | 15 minuten |

Wie bij moment 2 tot en met 4 twijfelde, begint met jou aan opdracht 3a. Vraag bij het rondlopen: "Hoe controleer je dat?" Opdracht 5 gaat van voorspellen (5a) via uitvoeren en uitleggen (5b) naar zelf aanpassen (5c).

Goed bij opdracht 1: in 2031 lineair 510 en exponentieel ongeveer 4267 (alles rond 4300 is goed); de exponentiële kan niet kloppen, want er zijn maar 1000 scholen. Goed bij opdracht 3: 0,7 · 0,6 · 0,8 · 0,9 is ongeveer 30%; zwakste schakel 2 (60%); zonder schakel 4 ongeveer 34%, nog steeds zwak. Goed bij opdracht 5: 5a is 45 (0,9 · 0,8 · 0,7 · 0,9 = 0,4536); 5b drukt `2031 510 4267 389`, `2036 860 113778 400` en `45` af, en 113778 is onmogelijk; 5c geeft `30`.

**Huiswerk:** basis ongeveer 10 minuten (opdracht 1 en 3c), uitdaging ongeveer 35 minuten (opdracht 1, 4 en 5).

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje, alleen, met naam:

1. Waarom geeft één lijn te weinig informatie? (doel 1; elke lijn is een aanname, en dezelfde gegevens passen bij meer lijnen)
2. Wat maakt een onzekerheid geschikt voor een scenario? (doel 2; onzeker én veel invloed)
3. Waarom is een lang verhaal minder waarschijnlijk? (doel 3; je vermenigvuldigt de kansen, dus elke schakel erbij maakt de kans kleiner)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … % (gemiddelde of som … %). Is vraag 3 bij minder dan 80% goed, geef vwo aan het begin van Q2.1 dan één voorbeeld van kansen vermenigvuldigen. Bij vraag 1 of 2: laat slide 4 of 8 nog één keer zien.

**Slide 17.** Vooruitblik op Q2.1: "Van wie is wat je maakt?"

## Differentiatie havo/vwo

- **Havo:** slaat deze les over; Q1.4 gaf havo al de keten, de labels en het signaal.
- **Vwo basis:** de drie lijnen herkennen, vier werelden invullen met gegeven onzekerheden, de kans op een keten uitrekenen en de zwakste schakel noemen.
- **Vwo uitdaging:** zelf twee onzekerheden kiezen en verantwoorden, een scheidend signaal kiezen, en thuis een onderbouwing schrijven en de berekeningen in Python doen.
- **Sneller klaar:** opdracht 4.
- **Meer steun nodig:** opdracht 3a met de eerste twee vermenigvuldigingen al op het bord.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Aanname | aanname | Wat er in de wereld waar moet zijn om een lijn of gevolg te laten kloppen | Elk jaar komen er 70 scholen bij (lineair) | De gegevens zelf |
| Onzekerheid | onzekerheid | Iets wat je niet weet en dat veel verandert | Of de app betrouwbaar blijft | Dat het gebruik groeit (dat weet je al min of meer) |
| Scenario | scenario | Een verhaal over de toekomst dat kan kloppen, gemaakt uit twee onzekerheden | Tutor voor wie betaalt | Een voorspelling |
| Scheidend signaal | scheidend signaal | Een getal of gebeurtenis met plek en moment, dat in het ene scenario voorkomt en in het andere niet | Of de school de app in 2030 voor alle leerlingen betaalt | Het aantal downloads |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De gegevens van vroeger bepalen de toekomst | Eén lijn zonder aanname | Laat eerst zelf een lijn tekenen (slide 3) | Slide 4: drie lijnen door dezelfde punten | Hypothese |
| Een scenario is een voorspelling | "Welk scenario klopt?" | Slide 7: "Een scenario is geen voorspelling" | Een scenario kan kloppen; je kijkt later welk het wordt | Hypothese |
| Elke onzekerheid is bruikbaar | Moment 1, B of D | Vraag bij slide 7 eerst: "Wat weet ik al min of meer?" | Onzeker én veel invloed, anders geen scenario | Hypothese |
| Een uitgebreid verhaal is aannemelijker | "Dit klinkt logisch" bij een lange keten | Laat op slide 9 eerst raden, dan klikken | De balk wordt bij elke schakel korter | Hypothese |
| Kansen van schakels tel je op of middel je | Moment 4, A of D | Reken bij slide 9 het product hardop uit | Vermenigvuldigen: elke schakel moet gebeuren | Hypothese |
| Het signaal telt alleen als het klopt | "Ik had gelijk of niet" | Zeg bij slide 11 waarvoor een signaal dient | Het signaal laat zien welk scenario het wordt | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md). Wisbordjes en stiften, blaadjes voor slide 3, briefjes voor het exit-ticket. Thuis een computer met Python 3.11 of nieuwer voor opdracht 5.
- Slide 4, 7 en 9 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- De drie lijnen: lineair 70 per jaar erbij (160 min 90), exponentieel 1,93 keer per jaar (de vijfdemachtswortel van 160 gedeeld door 6), verzadiging met grens 400 (`400 / (1 + e^(-0,79 × (jaar − 2026,5)))`, op de zes jaren gefit met afwijkingen van hoogstens 4 scholen). De code van opdracht 5 geeft de uitvoer die hierboven staat.
- Bronnen: de les gebruikt geen echte voorspellingen of cijfers. De kans op een keten volgt de productregel uit de kansrekening. Over de scenariomethode met twee onzekerheden: Planbureau voor de Leefomgeving, Scenario's maken voor milieu, natuur en ruimte: een handreiking (2013), https://www.pbl.nl/publicaties/scenarios-maken-voor-milieu-natuur-en-ruimte-een-handreiking; Peter Schwartz, The Art of the Long View (1991); geraadpleegd 2026-12-07.
