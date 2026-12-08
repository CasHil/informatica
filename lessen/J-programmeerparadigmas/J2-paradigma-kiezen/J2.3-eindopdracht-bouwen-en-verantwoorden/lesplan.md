# Lesplan J2.3: Eindopdracht, bouwen en de keuze verantwoorden

| | |
| --- | --- |
| **Code** | J2.3 |
| **Domein** | J Programmeerparadigma's, subdomein J2 Keuze van een paradigma |
| **Eindtermen** | J2 (voor een probleem een afweging maken tussen paradigma's), J1 (van minstens één extra paradigma de kenmerken beschrijven en er programma's in ontwikkelen en evalueren), D1 (programmacomponenten ontwikkelen in een imperatieve taal), A1 (ontwerpen en ontwikkelen: plannen, bouwen, testen en terugkijken) |
| **Niveau** | havo en vwo, met eigen eisen voor havo en vwo |
| **Duur** | 50 minuten in de les (startles), daarna ongeveer 3 uur (havo) of 4 uur (vwo) thuis; sluit het thema Programmeerparadigma's af |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | J2.2 Practicum: een programma in een nieuw paradigma |
| **Volgende les** | geen: dit is de laatste les van het thema Programmeerparadigma's |
| **Voorkennis** | de drie paradigma's en wat er verandert en waar de regel woont (J1.7); de drie vragen, de drie criteria begrijpelijk, wijzigbaar en testbaar, de keuzekaart en zwakke argumenten (J2.1); omzetten met het vangnet, mijlpalen, de vergelijking in vier zinnen en de wijzigingstest (J2.2); functioneel, objectgeoriënteerd en recursie (J1.2 tot en met J1.6); testen met gewone gevallen en randgevallen (D2.3, D1.9); lijst van dictionaries (D1.17) |

**Aanname over de buurlessen.** Nagekeken tegen de echte J1.1 tot en met J1.7, J2.1 en J2.2. De termen kloppen: paradigma, imperatief, functioneel, objectgeoriënteerd, toestand, zuivere functie, `map`, `filter` en `reduce` (altijd met een beginwaarde, zoals in J1.3), klasse, methode en `self` (J1.5), overheersen (J1.7), de drie vragen, de drie criteria en de keuzekaart (J2.1), mijlpalen, vangnet, vergelijking en wijzigingstest (J2.2). Overerving en polymorfie (J1.6) en recursie (J1.4) mogen in een leerlingwerk voorkomen, maar zijn nergens een eis. `lambda` en luie evaluatie (J1.9, alleen vwo) worden niet verwacht. Wat J2.2 beloofde, staat hier: wie mijlpaal 3 van J2.2 niet haalde, komt voor mijlpaal 1 van deze opdracht eerst bij mij zitten (slide 13 en het aftekenen hieronder). Het thema loopt hier af; er is geen volgende les in dit thema.

**Dit is een eindopdracht, en de tijdsverdeling wijkt af van het lesmodel.** De les zelf is een startles van 50 minuten: de opdracht, de beoordeling, een plan dat ik afteken en het begin van de code. Het meeste werk gebeurt thuis. Hoe zwaar het cijfer meetelt voor het schoolexamen, staat in het PTA van de school; dat heb ik niet kunnen nakijken. Het beoordelingsmodel met de niveaus en het cijfer staat in de [antwoorden](antwoorden.md).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. met de drie vragen een probleem uit het menu analyseren en een paradigma **kiezen** met een reden die uit het probleem volgt (analyseren). Je laat het zien door ja of nee bij elke vraag en het paradigma met één reden op het planblad te schrijven;
2. **uitleggen** waar de eindopdracht aan beoordeeld wordt, en welke onderdelen het zwaarst tellen (begrijpen). Je laat het zien door te zeggen wat er minstens in je werk moet zitten en welk niveau een verantwoording zonder nadeel haalt;
3. een plan met mijlpalen en uren **opstellen** dat in de beschikbare tijd past (creëren). Je laat het zien door een planblad waarvan de uren optellen tot drie (havo) of vier (vwo) uur.

Waarom dit ertoe doet: wie een programma bouwt en alleen zegt "het werkt", houdt anderen een mooier beeld voor dan klopt, en laat zichzelf nooit zien waarom hij deze aanpak koos. Kiezen en dat kunnen verdedigen is het deel van het vak waar je het verschil maakt, ook buiten school.

De doelen komen op slide 5, na de vergelijking van twee verantwoordingen: de klas heeft dan zelf gezien wat een goede verantwoording heeft. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over een zwakke keuze, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4 | Twee verantwoordingen van hetzelfde programma, de klas kiest en zegt waarom | Leest, kiest in tweetallen, zegt het waarom |
| 0:11 | Leerdoelen | 5 | Noemt de doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 6, 7 | De opdracht en het menu | Leest het menu op het werkblad |
| 0:15 | Controle 1 | 8 | Wisbordvraag: wat moet er minstens in je werk zitten | Schrijft, steekt op |
| 0:17 | Uitleg stap 2 | 9 | De beoordeling in zeven onderdelen | Leest mee |
| 0:20 | Controle 2 | 10 | Wisbordvraag: zonder nadeel welk niveau | Schrijft, steekt op |
| 0:22 | Voordoen | 11 | Maakt hardop een plan voor een sportclub | Zegt mee, schrijft het voorbeeld over |
| 0:28 | Controle 3 | 12 | Wisbordvraag: welk plan past in drie uur | Schrijft, steekt op |
| 0:30 | Begeleide inoefening | 13 | Ik doe, wij doen, jij doet: het planblad; tekent mijlpaal 1 af | Kiest een probleem, controle 4: de drie vragen |
| 0:37 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Begint met de gegevens en de eerste test |
| 0:46 | Afsluiting | 15 | Exit-ticket, inleverdata | Schrijft het plan in drie zinnen |

Optelling: 3 + 8 + 1 + 3 + 2 + 3 + 2 + 6 + 2 + 7 + 9 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 6 minuten, waarin de klas het planblad meeschrijft.

Loopt de les uit: slide 9 (de beoordeling) gaat naar het werkblad en wordt de eerste opdracht van thuis; ik laat dan alleen de zeven namen zien. Daarna kort ik het zelfstandig werken in. Controle 4, het aftekenen van mijlpaal 1 en het exit-ticket sla ik nooit over: een leerling die zonder plan naar huis gaat, haalt de inleverdatum niet.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit J2.1: "Ik koos functioneel, want het is sneller." Wat ontbreekt? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (het probleem). Een keuze zonder het probleem is een gok.
- Wie B, C of D kiest, zoekt een stuk code. De vraag gaat over de redenering.
- Vervolgvraag, mondeling: "Wat is er nog meer zwak aan deze zin?" "Sneller" zonder meting en zonder reden: een zwak argument uit J2.1.
- Tweede vraag, mondeling, uit D2.3 (een eerdere unit): de functie `gemiddelde` uit J2.2 krijgt een lege lijst. Wat gebeurt er? Goed: `ZeroDivisionError`, want `len` is 0 en je deelt door 0. Ik wacht minstens drie seconden en kies een leerling met een naamstokje; een tweede leerling zegt het in eigen woorden na. Wie "0" zegt, vergeet de deling aan het eind: ik loop de functie na met de waarden. Dit is het randgeval dat straks in de tests hoort.
- Was bij het exit-ticket van J2.2 vraag 3 minder dan 80% goed, dan laat ik hierna een vergelijking met reden uit de antwoorden van J2.2 zien en vraag ik wat de reden is. Slide 3 gaat er direct op door.
- Brugzin: "Vandaag begint jullie eindopdracht. Het gaat vooral om dit: een keuze kunnen verdedigen."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een goede verantwoording heeft vijf dingen: probleem, twee criteria, nadeel, alternatief, bewijs (zelf ontdekt) | Nog geen beoordelingsmodel |
| 1 | 6, 7 | De opdracht heeft drie onderdelen en één regel: minstens één van de twee versies is niet imperatief | Geen keuze namens de leerling: er is geen "juist" paradigma |
| 2 | 9 | De beoordeling heeft zeven onderdelen, de afweging en de werking tellen het zwaarst | Geen weging per niveau uitgelegd: dat staat op het werkblad |
| 3 | 11 | Een plan heeft vijf regels: probleem, drie vragen, keuze met reden, nadeel en alternatief, uren | Geen planningstool |

**Ontdekken (slide 3 en 4, 8 minuten).**

1. Slide 3, klik 0. Twee verantwoordingen van hetzelfde programma (metingen van een weerstation). Tweetallen, 1 minuut: "Welke is beter en waarom?" Schrijf het waarom in vier woorden. Dan handen: Sam of Noor?
2. Ik vraag: "Wat heeft Noor wat Sam niet heeft?" De leerlingen noemen dingen. Pas daarna de vijf klikken, één rij per klik; de klas voorspelt vooraf een vinkje of een kruisje.
3. Een leerling zegt in eigen woorden wat een goede verantwoording heeft. Ik schrijf vijf woorden op het bord. Pas daarna slide 4: "Een goede verantwoording heeft vijf dingen."

Beide programma's werken even goed. Het verschil zit alleen in de verantwoording: dat is de les van deze eindopdracht.

De klas voorspelt per rij een vinkje of een kruisje en let op welke van de vijf dingen er in elke tekst staat. Een leerling, gekozen met een naamstokje, verklaart waarom Noors rij een vinkje krijgt.

**Verbinding:** op slide 3 komen de zwakke argumenten van J2.1 terug in Sams verantwoording, en op slide 11 wijs ik dat de regels van het planblad de keuzekaart van J2.1 zijn, met de uren erbij. Vragen die helpen: "Wat zegt Sam over zijn programma dat je niet kunt controleren?", "Waarom is 'sneller' geen reden?".

## Voordoen (hardop denken)

**Slide 11, 6 minuten.** Ik maak het plan voor een sportclub (niet in het menu): leden en aanwezigheid. Eén klik per regel; dit is het planblad op het werkblad, in vijf van de zes regels.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst het probleem in één zin: een sportclub houdt leden en hun aanwezigheid bij." |
| 2 | "Dan de drie vragen. Blijven er dingen bestaan die veranderen? Ja: elk lid heeft een aanwezigheid die groeit. Gaan gegevens door een reeks bewerkingen? Nee, niet vooral. Vaste volgorde van stappen? Nee. Eén keer ja." |
| 3 | "Dus objectgeoriënteerd, en ik zeg erbij waarom: elk lid heeft een toestand." |
| 4 | "Wat kost het? Meer regels vooraf. Wat is het alternatief? Een lijst van dictionaries; voor tien leden kan dat ook, maar de regels over aanwezigheid staan dan verspreid. Ik schrijf beide op, want zonder nadeel heb ik hoogstens niveau 1." |
| 5 | "Dan de uren. Ik heb drie uur. Eerste uur de kern met tests. Tweede uur de tweede versie. Derde uur de verantwoording en de controle. Ik zet erbij wanneer ik de kern aan jou laat zien: dat is mijlpaal 2." |

Wat ik niet doe: het sportclub-probleem uitwerken. De leerlingen hebben een eigen probleem.

## Begeleide inoefening en controle van begrip

Vier controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag op slide 2. Ik ga pas verder als ongeveer 80% het goed heeft. Iedereen antwoordt tegelijk op een wisbordje; bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Onder de 80% volgt de actie uit de laatste kolom en een extra voorbeeld voordat het zelfstandig werken begint.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Wat moet er minstens in je werk zitten? | C (twee versies van één onderdeel) | 2 | De drie onderdelen op slide 6 nog eens voorlezen en aanwijzen op het werkblad |
| 2 | 10 | Je verantwoording noemt geen nadeel: welk niveau? | B (hoogstens niveau 1) | 2 | Onderdeel 2 op het werkblad lezen, het niveau-2-voorbeeld voorlezen |
| 3 | 12 | Je hebt drie uur thuis: welk plan past? | D (uur 1 kern, uur 2 vergelijking, uur 3 tekst) | 3 | De uren van het planblad samen invullen |
| 4 | 13 | De letter van je probleem, de drie vragen en je paradigma op het wisbordje | Elke leerling heeft een antwoord dat uit de drie vragen volgt | 1 | Het planblad voor één probleem klassikaal doen, daarna opnieuw |

**Begeleide inoefening (slide 13, 7 minuten), werkblad planblad.** Ik doe regel 1 (het probleem kiezen). Wij doen regel 2 (de drie vragen) klassikaal bij het probleem van één leerling. Jij doet de rest alleen. Controle 4: iedereen schrijft het probleem, drie keer ja of nee en het paradigma op het wisbordje. Ik loop langs, lees het planblad, en teken mijlpaal 1 af.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (alleen imperatief): dat past niet bij eindterm J1. Antwoord B (alleen een verslag): de opdracht vraagt ook een programma. Antwoord D: een klasse én een lus is geen eis.
- Moment 2, antwoord A (niveau 3): de leerling ziet niet dat het nadeel een eis is. Antwoord C: te streng, een deel is er wel. Antwoord D: haalt onderdelen door elkaar.
- Moment 3, antwoord A: geen marge voor fouten. Antwoord B: test te laat (D2.5). Antwoord C: mist de inleverdatum.
- Moment 4, een paradigma zonder reden: "Welke van de drie vragen was ja?"

## Zelfstandig werken

**Slide 14, 9 minuten.** Begin pas als controle 3 en 4 goed gingen en mijlpaal 1 is afgetekend. Anders eerst het planblad klassikaal, en dit deel inkorten.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: voor havo en vwo hetzelfde: de gegevens, de eerste functie of klasse en één test (stap 1 tot en met 4).
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond (dat is ook de tijd van het opstarten).
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat niet af is, is huiswerk.
- Klaar: schrijf een tweede test.

| Stap | Soort | Inhoud | Richttijd | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Computer en Python opstarten | 3 minuten | in de les | in de les |
| 2 | vastzetting | De gegevens in het programma zetten | 2 minuten | in de les | in de les |
| 3 | synthese | De eerste functie of klasse schrijven | 3 minuten | in de les | in de les |
| 4 | vastzetting | Eén test erbij en uitvoeren | 1 minuut | in de les | in de les |

Alle vier de stappen horen bij de les (9 minuten). Alles hierna is thuis. Wat niet af is, is huiswerk. Wie bij controle 3 of 4 onder de 80% zat, werkt de eerste minuten met mij aan het planblad (regel 1 tot en met 3) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij stap 3 vraag ik "Hoe controleer je dat je eerste functie klopt?", bij het planblad "Welke van de drie vragen was ja?".

**Wat thuis gebeurt: de tijd per onderdeel.**

| Onderdeel | Havo | Vwo |
| --- | --- | --- |
| De kern bouwen en testen (mijlpaal 2) | 100 minuten | 120 minuten |
| Eén onderdeel in een tweede paradigma | 30 minuten | 45 minuten (plus de wijzigingstest) |
| De verantwoording schrijven (één pagina havo, anderhalf vwo) | 40 minuten | 50 minuten |
| Controle: tests opnieuw, checklist, inleveren | 10 minuten | 15 minuten |
| **Totaal** | **180 minuten (3 uur)** | **230 minuten (ongeveer 4 uur)** |

De 3 uur havo en 4 uur vwo zijn schattingen op basis van de ervaring met J2.2, waar de omzetting van 46 regels het hele practicum duurde; ik pas ze aan als de eerste inleveringen laten zien dat het langer duurt.

**Mijlpalen en aftekenen.** De mijlpalen staan op het werkblad en worden afgetekend met een paraaf.

| Mijlpaal | Wat ik zie | Wanneer |
| --- | --- | --- |
| 1 Plan | Het planblad is volledig: probleem, drie vragen, keuze met reden, nadeel, alternatief, welk onderdeel in een tweede paradigma, uren | In de les, 0:30 tot 0:37 |
| 2 Kern en tests | De kern draait en de tests staan. Digitaal ingeleverd; ik geef binnen drie werkdagen één opmerking | Voorstel: zeven dagen na de startles (de school bepaalt de datum) |
| 3 Inleveren | Programma, tests, het onderdeel in een tweede paradigma en de verantwoording, volgens de checklist | Voorstel: veertien dagen na de startles (de school bepaalt de datum) |
| 4 Gesprek | Vijf minuten met twee regelvragen, waarvan één over de tweede versie. De school plant dit; ik kijk wanneer er lestijd of een mentoruur voor is | Na inleveren (let op: wanneer en waar) |

De inleverdata en het moment van het gesprek zijn keuzes van de school; ik zet ze op het werkblad en zeg ze bij het exit-ticket. Ik beloof geen lesuur dat ik niet heb.

Wat ik veel zie, en wat ik dan vraag:

- Een probleem dat te groot is voor drie uur: "Welke twee eisen kun je weglaten zonder dat het programma zijn nut verliest?"
- Een keuze voor het paradigma dat de leerling het beste kent, zonder reden: "Welke van de drie vragen was ja?"
- Een verantwoording zonder nadeel: "Wat zou iemand die dit niet kiest, zeggen?"
- Een vergelijkingsstuk dat het kenmerk niet gebruikt (een klasse met alleen losse functies): "Wat is hier het gegeven en wat het gedrag?"

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Twee vragen op een briefje, naam erop, inleveren bij de deur:

1. Schrijf je plan in drie zinnen: je probleem en de drie vragen, je keuze met reden, en je uren. (doel 1 en 3)
2. Welke mijlpaal levert wanneer in? (doel 2)

Goed: (1) een probleem uit het menu of een goedgekeurd eigen idee, een antwoord op de drie vragen dat de keuze draagt, en een urenverdeling die optelt tot 3 (havo) of 4 (vwo); (2) mijlpaal 2 en 3 met de datum van de school.

Na de les noteer ik per antwoord het percentage. Vraag 1: plan dat volgt uit de drie vragen en in de uren past … %, keuze zonder reden … %, uren die niet optellen … %. Vraag 2: beide mijlpalen goed … %, fout … %. Dit is de laatste les van het thema, dus er is geen volgende les om het in te herhalen. Is minder dan 80% goed bij vraag 1, dan bespreek ik de plannen die niet kloppen met die leerlingen apart, voor mijlpaal 2. Is minder dan 80% goed bij vraag 2, dan schrijf ik de data van de mijlpalen op het bord en zeg ik ze nog eens, voordat de klas weggaat.

## Differentiatie havo/vwo

- **Havo:** (planblad en kern, vastzetting en synthese) de kern heeft minstens drie functies of twee klassen met drie methoden; zes tests, waarvan één randgeval; het tweede paradigma voor één functie of methode; een verantwoording van één pagina.
- **Vwo:** (planblad, kern en wijzigingstest, synthese en verdieping) de kern heeft minstens vier functies of twee klassen met vier methoden; acht tests, waarvan twee randgevallen; het tweede paradigma voor de kern; de wijzigingstest (een nieuwe eis in beide versies, regels tellen); een verantwoording van anderhalve pagina, met uitleg waarom een andere keuze in een andere situatie beter zou zijn.
- **Sneller klaar (beide):** de tweede versie uitbreiden met een tweede paradigma voor een tweede onderdeel, en de afweging in één alinea aanscherpen.
- **Meer steun nodig:** kiezen uit probleem A of B (die bij J2.2 aansluiten), de voorbeeldregels van het planblad gebruiken, en de keuzekaart van J2.1 als sjabloon voor de verantwoording.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Verantwoording | verantwoording | De tekst die uitlegt waarom je dit paradigma koos, met de vijf dingen | Noors tekst op slide 3 | Een bouwverslag |
| Tweede versie | tweede versie | Eén onderdeel (havo) of de kern (vwo) in een tweede paradigma, om te vergelijken | Een `map` met `filter` naast een lus | Dezelfde code met andere namen |
| Planblad | planblad | De zes regels waarmee je je plan maakt: probleem, drie vragen, keuze, nadeel en alternatief, uren | Het sportclubplan op slide 11 | Een lijstje met alleen uren |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De verantwoording is een verslag van wat je deed | Een tekst over de volgorde van het bouwen | Eerst slide 3: de klas ziet dat Noor zegt waarom, niet wat ze deed | Slide 3: Noors tekst vertelt niet wat ze deed, maar waarom | Hypothese |
| Een goede keuze heeft geen nadeel | Verantwoording zonder nadeel; controle 2, antwoord A of D | Voordoen klik 4: het nadeel hardop noemen | Controle 2: zonder nadeel hoogstens niveau 1 | Hypothese |
| Het tweede paradigma is een kopie | De tweede versie gebruikt het kenmerk niet | Slide 6: de regel dat minstens één versie niet imperatief is | Ik vraag: "Waar zit het kenmerk in deze versie?" | Hypothese |
| Meer paradigma's is beter | Een kern vol klassen, map en filter zonder reden | Slide 5 en 9: de afweging telt het zwaarst | De verantwoording noemt waarom de keuze past bij het probleem, niet hoeveel er zijn | Hypothese |
| Een eigen probleem is altijd beter | Een groot idee dat de uren overschrijdt | Controle 3 en het planblad met uren | Mijlpaal 1: haalbaar in 3 of 4 uur, anders kleiner | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- J2.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling: de opdracht, het menu met gegevens en eisen, het planblad, het sjabloon voor de verantwoording, de checklist voor inleveren, de beoordeling in het kort, de regels over eigen werk en het logboek. De leerlingen bewaren het werkblad en leveren het met het werk in.
- [Antwoorden](antwoorden.md): het beoordelingsmodel met niveaus en weging, een uitgewerkt voorbeeld per menuprobleem (code uitgevoerd), een sterk en een zwak voorbeeld van een verantwoording, en de handleiding voor het gesprek.
- Wisbordjes en stiften, briefjes voor het exit-ticket, de klassenlijst met paraafkolommen.
- Computers met Python voor elke leerling; thuis ook Python (eventueel Thonny).
- Slide 3 gebruikt het eigen onderdeel `TweeVerantwoordingen` (in `components/`) en dient doel 1: de klas ziet wat een goede verantwoording heeft. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Deze les toont geen foutmeldingen. De regels over eigen werk en AI-hulp volgen die van D1.25 (de school gaat vóór); of een AI-hulp mag, beslis ik vooraf, en ik zeg het bij slide 9.
