# Lesplan K4.1: Van telefoon tot supercomputer: waarom chips verschillen

| | |
| --- | --- |
| **Code** | K4.1 |
| **Domein** | K Computerarchitectuur (keuzethema), subdomein K4 Variatie in computerarchitectuur |
| **Eindtermen** | K4 (variatie in computerarchitectuur verklaren uit technologische ontwikkelingen en toepassingsdomeinen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | K3.2 Programmeren in machinetaal |
| **Volgende les** | K4.2 Eindopdracht: een schakeling of een machinetaalprogramma |
| **Voorkennis** | de instructieset en de gedachte dat je wat niet op de kaart staat uit wat er wel op staat bouwt (3 × x met `TEL`; K3.1, [lesplan](../../K3-machinetaal/K3.1-de-instructieset/lesplan.md)); vwo-opdracht 5 van K3.1 (een instructie `MAAL` erbij); de fysieke laag, processor en geheugen (E1.1 tot en met E1.3); transistors en poorten als bouwstenen van een chip (K2); machinecode hoort bij één soort processor (E1.5) |

**Aansluiting op de buren.** K1 en K2 zijn bekeken: K2.1 tot en met K2.4 leveren poorten, de volledige opteller (K2.2) en de rekeneenheid (K2.4); die woorden gebruik ik alleen als "bouwstenen van een chip", zonder een schakeling te tekenen. K3.1 en K3.2 zijn gelezen: de instructiekaart (`LAAD`, `TEL`, `AFTREK`, `BEWAAR`, `SPRING`, `TOON`, `STOP`; adressen als `TEL 12`) en de vraag "er is geen `MAAL`, hoe maak je 3 × x?" (slide 15 van K3.1) komen daar vandaan, net als vwo-opdracht 5 van K3.1 (`MAAL` erbij). Havo-leerlingen hebben die opdracht niet gemaakt; slide 15 legt hem voor iedereen uit. K3.2 sluit af met de vraag "wat kost een instructie `MAAL`?"; deze les beantwoordt hem. K4.3 (alleen vwo, pijplijnen en kernen) leunt niet op deze les en ik verwijs er alleen naar als vervolg. K4.2 (de eindopdracht) vraagt in de verantwoording de drie vragen van slide 8.

**Het model.** De chipkiezer is een bewust eenvoudig model, geen meting: tijd = 100 / klok × ((1 − p) + p / kernen), vermogen = 0,25 × kernen × klok³ (in watt). Het eerste deel is de wet van Amdahl: een deel p van het werk kun je verdelen over kernen, de rest blijft na elkaar. Het tweede deel zegt dat de klok veel meer dan lineair kost (spanning moet mee omhoog, daardoor ongeveer klok tot de derde macht). Dat is een vereenvoudiging van het echte natuurkundige verband; het gaat om de richting, niet om de getallen. Ik zeg dit bij de ontdekking.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. voor een apparaat en een taak een chip **kiezen** (veel of weinig kernen, hoge of lage klok, eenvoudige of rijke instructieset) en die keuze verklaren uit de grens (energie, warmte, prijs) en de taak (te verdelen of niet) (toepassen). Je laat het zien door bij een apparaat de drie vragen te beantwoorden en daaruit een chip te kiezen;
2. **uitleggen** waarom chips sinds ongeveer 2005 meer kernen kregen en niet een hogere kloksnelheid: meer transistors (wet van Moore), maar warmte stopt de klok (begrijpen). Je laat het zien door in twee zinnen op te schrijven hoe Moore, warmte en kernen samenhangen;
3. twee instructiesets **vergelijken** met een voorbeeld: een extra instructie (`MAAL`) maakt programma's korter en de chip ingewikkelder (analyseren). Je laat het zien door één voordeel en één nadeel van `MAAL` te noemen.

Waarom dit ertoe doet: bij elk apparaat dat je koopt of ontwerpt zit een keuze voor een chip, en die keuze is een afweging, geen wedstrijd. Wie de afweging kent, snapt waarom een telefoon dagen op een batterij werkt en een supercomputer een eigen stroomaansluiting nodig heeft.

De doelen komen op slide 7, na de chipkiezer: de leerlingen hebben dan zelf gezien dat er geen chip is die overal wint. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Ophaalvraag over 3 × x, wisbordjes; overzicht van het thema | Schrijft een letter, houdt het bordje omhoog |
| 0:03 | Ontdekken | 4, 5, 6 | Regels van het chipspel, bedient de chipkiezer in drie rondes | Kiest per ronde eigen kernen en GHz (opdracht 1), voorspelt, vergelijkt |
| 0:12 | Leerdoelen | 7 | Benoemt de doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 (voordoen) + controle 1 | 8, 9, 10 | Drie vragen, deurbel hardop denkend; wisbordvraag | Kijkt, antwoordt |
| 0:17 | Uitleg stap 2 + controle 2 | 11, 12, 13, 14 | Moore, warmte, meer kernen; wisbordvraag | Voorspelt, schrijft, steekt op |
| 0:25 | Uitleg stap 3 + controle 3 | 15, 16 | Instructiesets met `MAAL`; wisbordvraag | Rekent mee, schrijft, steekt op |
| 0:30 | Begeleide inoefening + controle 4 | 17 | Supercomputer samen, rest alleen | Opdracht 2, wisbordje |
| 0:34 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

De tijden tellen op tot 50 minuten: 3 + 9 + 1 + 4 + 8 + 5 + 4 + 11 + 5 = 50.

Het langste stuk uitleg achter elkaar zijn slide 11 tot en met 13: 6 minuten, met een gok van de klas bij Moore en een getal van de klas bij de warmte.

**Loopt de les uit:** de derde ronde van de chipkiezer valt eerst weg (scheelt 2 minuten); daarna schrap ik slide 12 (warmte) en zeg alleen: "dubbele klok kost acht keer zoveel". Het zelfstandig werken wordt dan korter: havo alleen opdracht 2, vwo alleen opdracht 3 en 4. Controle 1 tot en met 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2 en 3, 3 minuten (twee minuten ophalen, één minuut overzicht).** Eén ophaalvraag uit K3.1: er is geen `MAAL`, hoe maak je 3 × x? Iedereen schrijft een letter op het wisbordje en houdt het bordje op mijn teken tegelijk omhoog.

- Goed antwoord: B (`LAAD x` en twee keer `TEL x`).
- Wie A kiest, denkt dat de instructieset de grens is van wat kan; het is de grens van wat in één instructie kan.
- Wie C kiest, verwart `BEWAAR` met rekenen.
- Wie D kiest, verzint een instructie.
- Bij minder dan 80% goed: slide 15 van K3.1 nog eens, klik voor klik.
- Tweede vraag, mondeling, uit een eerdere unit (E1.5): "Waarom draait een programma voor een telefoon niet zomaar op een pc?" Goed antwoord: machinecode hoort bij één soort processor. Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen. Wie dit mist, kent het verband tussen een instructieset en een soort chip nog niet; dat komt op slide 15 terug.
- Brugzin: "Een chipontwerper kan `MAAL` wel toevoegen. Wat kost dat? En waarom bestaan er dan zoveel soorten chips?"
- Slide 3 is het overzicht: eerst waarom chips verschillen (K4.1), dan zelf bouwen en verantwoorden (K4.2), en alleen voor vwo K4.3 over sneller dan één instructie tegelijk. De rode draad is de vraag "wat kost het?". Ik zeg nog niet wat de chipkiezer laat zien.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6 | De beste chip hangt af van het apparaat en de taak (zelf ontdekt) | De formule achter de chipkiezer |
| 1 | 8, 9 | Drie vragen: wat is de grens, is het werk te verdelen, welke instructies zijn echt nodig | Meting van echte chips |
| 2 | 11, 12, 13 | Moore levert transistors, warmte stopt de klok, dus meer kernen | Hoe transistors kleiner worden; of Moore nu afloopt |
| 3 | 15 | Een rijkere instructieset (CISC) geeft kortere programma's en een ingewikkelder chip; een eenvoudige (RISC) het omgekeerde | Pijplijnen (K4.3), microcode |

**Ontdekken (slide 4 tot en met 6, 9 minuten).** Dit is de kern van de les. De leerlingen vinden zelf dat er geen chip is die overal wint.

1. Slide 4 (1 minuut). Ik zeg de regels: een kern is een processor op de chip, de kloksnelheid is hoeveel slagen per seconde een kern doet, het apparaat bepaalt hoeveel vermogen mag. En: het is een eenvoudig model, geen meting.
2. Slide 5 (7 minuten, werkblad opdracht 1). Drie rondes van 2 minuten, plus 1 minuut om de uitslag te bespreken. Per ronde schrijft iedereen eerst zijn keuze (kernen en GHz) op het werkblad en voorspelt hoe lang het duurt. Daarna voer ik de keuze van een leerling in en klik op "Toon de beste drie". De klas let op welke kernen werk hebben en welke wachten, en op hoe de tijd verandert als de taak verandert; na de uitslag verklaart een leerling waarom de winnaar wint.
   - Ronde 1: telefoon (5 W), taak goed te verdelen. Beste: 16 kernen op 1 GHz (tijd 15,6). Twee kernen op 2 GHz: 27,5. Veel langzame kernen winnen.
   - Ronde 2: telefoon, taak bijna alles na elkaar. Beste: 2 kernen op 2 GHz (47,5). 16 kernen op 1 GHz: 90,6. De winnaar van ronde 1 verliest.
   - Ronde 3: laptop (30 W), taak bijna alles na elkaar. Beste: 1 kern op 4 GHz (25). Wie hier vier kernen koos, heeft kernen die niets te doen hebben.
3. Slide 6: "De beste chip hangt af van de taak en het apparaat." Vragen die helpen tijdens de rondes: "Waarom wint hier de langzame chip?" "Wat doen de andere kernen?" "Welke chip kies je als je niet weet welk werk komt?" (een middenweg; opdracht 3 rekent dat na).

**Verbinding:** op slide 15 zet ik het programma met `MAAL` naast dat zonder, van de machinetaal van K3.1 naar wat het de chip kost, en zeg ik dat de vermenigvuldiger bestaat uit optellers zoals in K2.2 en K2.4.

## Voordoen (hardop denken)

**Slide 9, 4 minuten.** Een slimme deurbel, drie klikken, de drie vragen. Wat ik zeg:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik begin bij de grens. Een deurbel hangt aan een batterij die maanden mee moet. Dus energie is het zwaarst. Kloksnelheid kost veel energie, dat zagen we." |
| 2 | "Dan het werk: een foto maken en versturen. Dat is meestal één ding tegelijk. Extra kernen helpen niet, ze kosten alleen energie." |
| 3 | "Dan kies ik één of twee kernen, een lage klok en een instructieset die klein blijft. Dat is de afweging, niet een formule." |

Daarna vraag ik: "Wat kies ik anders bij een videodeurbel die live beeld verwerkt?" (meer kernen of een speciale chip voor beeld; de taak is nu te verdelen).

**Slide 11 tot en met 13, 6 minuten.** Moore (8 klikken, "elke twee jaar twee keer zoveel"), de warmte (4 klikken, "dubbele klok kost acht keer zoveel"), en de conclusie. Voor Moore laat ik vooraf gokken: "Als het getal elke twee jaar verdubbelt, wat is het dan in 2022?" Op slide 12 vraag ik vóór de eerste klik: "Een kern op 2 GHz in plaats van 1 GHz: hoeveel keer meer energie?" De klas schrijft een getal; het goede is 8. Bij Moore let de klas op hoe dicht het lichte blokje bij de echte chip blijft; na de laatste klik vergelijkt een leerling zijn gok met dat blokje. Bij de warmte let de klas op de lengte van de balken, en een leerling verklaart waarom dubbele klok geen dubbele energie is.

**Slide 15, 4 minuten.** 5 × x met en zonder `MAAL` (zonder `TOON` en `STOP`): zes tegen drie instructies. Ik zeg erbij: "MAAL kost de chip een vermenigvuldiger (een stapel optellers, zoals in K2.2 en K2.4) en duurt langer dan TEL. Zeg dat MAAL drie klokslagen kost: links zes slagen, rechts 1 + 3 + 1 = 5. Kost MAAL vijf slagen, dan wint links. Het hangt af van het getal."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Thermometer die jaren op een knoopcel werkt: wat telt het zwaarst? | C (energiegebruik) | 1 | Slide 9, klik 1: de grens eerst |
| 2 | 14 | Programma doet alles na elkaar, je verdubbelt de kernen: wat gebeurt er? | D (bijna niets) | 1 en 2 (kernen helpen alleen bij te verdelen werk) | Ronde 3 van de chipkiezer: 1 kern op 4 GHz tegen 8 kernen op 2 GHz (25 tegen 45,6) |
| 3 | 16 | Chip B heeft `MAAL`, chip A niet: welke zin klopt? | A (korter, ingewikkelder chip) | 3 | De klokslagen op het bord: 6 tegen 5 en 6 tegen 7 |
| 4 | 17 | Supercomputer voor weermodellen: welke chips passen? | B (veel kernen en grafische chips) | 1 | De drie vragen van slide 8 hardop met de supercomputer |

Wat de foute antwoorden betekenen:

- Moment 1, A (kloksnelheid): de leerling denkt dat sneller altijd beter is. B (kernen): kernen kosten energie en helpen bij één klein werkje niet. D (geheugen): geheugen kost ook energie, maar een thermometer heeft er weinig nodig.
- Moment 2, A (twee keer zo snel): de leerling denkt dat kernen altijd werk verdelen. B (half zo snel): de leerling verwart kernen met een tragere chip. C (crasht): de leerling denkt aan een fout; het programma draait gewoon.
- Moment 3, B (altijd sneller): de leerling vergeet dat `MAAL` langer duurt. C (minder transistors): de leerling draait het om. D (niet meer optellen): de leerling denkt dat een extra instructie een andere wegneemt.
- Moment 4, A (één snelle kern): de leerling kiest voor een taak die niet te verdelen is. C (horlogechip): de leerling kiest de grens van een horloge. D (alleen geheugen): rekenen vraagt ook kernen.

**Begeleide inoefening (slide 17, 4 minuten), werkblad opdracht 2.** De tabel met apparaten: grens, werk, keuze. Ik doe de deurbel voor (slide 9), wij doen de supercomputer samen (stroom en koeling zijn de grens, het werk is extreem goed te verdelen, dus heel veel kernen en vaak grafische chips), jij doet telefoon, server en thermostaat. Daarna controle 4.

## Zelfstandig werken

**Slide 18, 11 minuten.** Begin pas als controle 3 en 4 goed gingen. Anders eerst opdracht 2 klassikaal afmaken en de tijd inkorten. Alles op papier; een rekenmachine mag.

De instructie staat ook op de slide en zegt zes dingen:

- Wat: havo opdracht 2, 3a en 3b; vwo opdracht 3a, 3b, 4 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | De tabel met apparaten, de rest zelf | in de les | huiswerk | 4 |
| 3 | vastzetting | Rekenen met het model: drie chips, twee taken, rij A staat er al in. a en b in de les, c is huiswerk | a, b in de les | a, b in de les | 6 havo, 4 vwo |
| 4 | verdieping | De grens van Amdahl: waarom 64 kernen niet 64 keer zo snel zijn | extra | in de les | 4 |
| 5 | verdieping | `MAAL` en klokslagen: vanaf welk aantal slagen loont het niet meer | extra | in de les | 3 |
| 6 | synthese | Moore narekenen en een eigen chipkeuze verantwoorden | huiswerk | huiswerk | 10 |

Havo: opdracht 2 (4) en 3a en 3b (6), één minuut ruimte. Vwo: opdracht 3a en 3b (4), 4 (4) en 5 (3), nul minuten ruimte: wie opdracht 5 niet haalt, doet hem thuis. De minuten tellen het opstarten mee; er is geen computer nodig. Wie bij controle 3 of 4 fout had, werkt de eerste minuten met mij aan opdracht 2, de makkelijkste, en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Welke van de drie vragen gebruik je nu?" en bij 4 en 5 "Hoe controleer je dat?".

**Huiswerk:** opdracht 3c (3 minuten) en opdracht 6 (ongeveer 10 minuten) voor beide routes, plus wat niet af is: havo hoogstens 5 minuten, vwo opdracht 2 (4 minuten). Samen ongeveer 15 tot 20 minuten.

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom meer kernen in plaats van meer GHz? (doel 2; Moore gaf meer transistors, maar een hogere klok kost veel meer energie en dus warmte)
2. Een taak voor veel kernen en een taak voor één kern. (doel 1; veel kernen: weerberekening, beeld bewerken; één kern: een lange reeks stappen die op elkaar bouwen)
3. Chip met `MAAL` of zonder: voor- en nadeel. (doel 3; korter programma tegen een ingewikkelder chip of een langzamere instructie)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, fout … %. Is minder dan 80% goed bij vraag 1 of 2, dan begin ik K4.2 met een wisbordvraag over de drie vragen (grens, werk, instructies) bij één nieuw apparaat. Is minder dan 80% goed bij vraag 3, dan zet ik de klokslagen van `MAAL` (6 tegen 5) nog eens op het bord.

Slide 20 is de vooruitblik: de eindopdracht. De leerling kiest een schakeling of een machinetaalprogramma, en de verantwoording gebruikt de drie vragen van vandaag.

## Differentiatie havo/vwo

- **Havo:** kiezen en verklaren: drie vragen, het verband Moore, warmte en kernen, en met een voorbeeld laten zien dat een extra instructie het programma korter maakt. De chipkiezer en rij A van opdracht 3 doen het rekenwerk voor een groot deel.
- **Vwo:** dezelfde kern en daarbovenop rekenen met het model (opdracht 3), de grens van Amdahl (opdracht 4: oneindig veel kernen helpen niet verder dan 1 / (1 − p)) en de klokslagen van `MAAL` (opdracht 5). Een leerling die dit kan, kan in K4.2 de verantwoording (onderdeel 5 en 6 van de beoordeling) met getallen onderbouwen.
- **Sneller klaar (beide):** opdracht 6.
- **Meer steun nodig:** opdracht 3 met ook rij B voorgerekend; of alleen de drie vragen van slide 8 bij de vier apparaten beantwoorden.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Kern | kern | Een processor op de chip; vier kernen doen vier dingen tegelijk | Een telefoonchip met zes kernen | De hele chip |
| Kloksnelheid | kloksnelheid (in formules en tabellen kort: klok) | Hoeveel slagen per seconde een kern doet | 2 GHz is twee miljard slagen per seconde | Het aantal kernen |
| Instructieset | instructieset | De lijst instructies die een chip kent | `LAAD`, `TEL` en `MAAL` op een chip met `MAAL` | Het programma zelf |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Meer kernen is altijd sneller | Antwoord A bij controle 2 | In ronde 2 en 3 de uitkomst eerst laten voorspellen | Ronde 3 van de chipkiezer: de andere kernen wachten | Hypothese |
| Een hogere klok is altijd beter | Antwoord A bij controle 1 | Op slide 12 eerst laten raden hoeveel energie een dubbele klok kost | Slide 12: dubbele klok kost acht keer zoveel energie | Hypothese |
| De chip van een telefoon is een slechte versie van een pc-chip | "Een telefoon is gewoon langzamer" | Ronde 1 en 2 met de telefoon van 5 watt: de grens bepaalt de keuze | Een telefoonchip is gemaakt voor andere grenzen: weinig energie en weinig warmte | Hypothese |
| Meer instructies is altijd beter (of altijd slechter) | Antwoord B bij controle 3 | Op slide 15 de klokslagen van `MAAL` meetellen | Slide 15: korter programma, ingewikkelder chip; beide kanten kosten iets | Hypothese |
| De wet van Moore is een natuurwet | "Moore zegt dat het zo moet" | Op slide 11 zeggen dat het een waarneming van de industrie is | Het is een waarneming die de industrie ruim vijftig jaar waarmaakte; ze kan stoppen | Hypothese |

Controle 1 tot en met 3 en het exit-ticket (vraag 1 en 3) toetsen deze misconcepties; de telefoonchip komt terug in opdracht 2.

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- K4.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, met de feitenkaart op de achterkant, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachines.
- Componenten in `components/`: `ChipKiezer.vue` (dient doel 1: de klas ontdekt dat de beste chip van taak en apparaat afhangt; bedien je zelf in het venster dat de klas ziet, hij hangt niet aan het kliknummer; de knoppen zijn de bediening) en `Moore.vue` (dient doel 2; klikgestuurd, 8 klikken).
- Feitenkaart op de achterkant van het werkblad: dient doel 1 (de grens van het apparaat opzoeken bij opdracht 2).
- **Feiten en bronnen (nakijken).** Alles wat een getal of jaartal is, is afgerond en niet voor deze uitgave opnieuw nagekeken. Nakijken voor gebruik:
  - Transistors per chip (slide 11): Wikipedia "Transistor count" en de gegevens van de fabrikanten. In de les staan: 1971 eerste microprocessor 2300; 1978 pc-chip 29 duizend; 1985 275 duizend; 1993 3,1 miljoen; 2000 42 miljoen; 2006 291 miljoen; 2020 16 miljard; 2022 80 miljard. Controleer en pas `Moore.vue` aan als een getal niet klopt.
  - De wet van Moore: Gordon Moore, 1965 (elk jaar) en 1975 (elke twee jaar). Nakijken: Moore, "Cramming more components onto integrated circuits", Electronics, 1965.
  - De kloksnelheid: rond 2005 zaten pc-chips op ongeveer 3,5 GHz; daarna steeg de klok veel langzamer (basisklok nog rond 3 à 4 GHz, turbo in 2024 tot 6,2 GHz) (bron: H. Sutter, "The Free Lunch Is Over", Dr. Dobb's Journal 30(3), maart 2005, https://www.cs.utexas.edu/~lin/cs380p/Free_Lunch.pdf; Intel, specificaties Core i9-14900KS, https://www.intel.com/content/www/us/en/products/sku/237504/specifications.html, geraadpleegd 2026-12-08). De eerste pc-chips met twee kernen rond 2005: nakijken in een overzicht van processorgeschiedenis (bijvoorbeeld de pagina over "multi-core processor" op Wikipedia).
  - Feitenkaart op het werkblad (kernen, klok, vermogen per soort apparaat) en de supercomputer: nakijken bij fabrikantsites en <https://www.top500.org> (laatste lijst van november 2026 of eerder).
  - De namen ARM, x86 en RISC-V staan zo in de les; welke instructieset op welk soort apparaat zit, is een algemene regel met uitzonderingen (nakijken).
- De chipkiezer is een model, geen meting; zie bovenaan.
