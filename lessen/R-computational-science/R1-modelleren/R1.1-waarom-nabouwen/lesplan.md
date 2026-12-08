# Lesplan R1.1: Waarom zou je de werkelijkheid nabouwen?

| | |
| --- | --- |
| **Code** | R1.1 |
| **Domein** | R Computational science (keuzethema), subdomein R1 Modelleren |
| **Eindtermen** | R1 (aspecten van een andere wetenschap modelleren in computationele termen: hier een visbestand), D1 (een lus lezen en narekenen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | geen (eerste les van thema R; het thema bouwt op de kern, vooral D1) |
| **Volgende les** | R1.2 Van verschijnsel naar regels |
| **Voorkennis** | een variabele bijwerken uit zijn eigen oude waarde, `x = x + 1` (D1.2); `for` met `range` (D1.8); `while` met `and` (D1.6, D1.7); de spoortabel (D1.7); kommagetallen en `round()` (D1.3, C4.3); `print` met twee waarden (D1.1) |

**Termen voor heel thema R.** Deze les zet de woorden vast die R1.2 tot en met R1.5 en R2.x gebruiken: **model**, **aanname**, **simulatie** en **instelling**. De woorden *toestand* en *modelregel* komen niet in deze les voor; R1.2 introduceert ze, R1.3 voegt *tijdstap* toe. Het woord *parameter* gebruik ik bewust niet, omdat het in D1.11 al iets anders betekent (een naam in een functie). Een instelling is hier een getal dat je kiest en dat in het model niet vanzelf verandert (groei, vangst, het beginaantal); het aantal vissen na het begin is dat niet, want dat verandert elke ronde (in R1.2 heet dat de toestand). Toeval en kansen komen niet voor: dat is R1.4. Een grafiek met een bibliotheek ook niet; de grafieken in dit deck zijn alleen plaatjes.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. in eigen woorden **uitleggen** wat een model is en een aanname van een gegeven model **noemen** (begrijpen). Je laat het zien door op het exit-ticket in een zin te zeggen wat een model is en één aanname van het vijvermodel te noemen;
2. een simulatie (een kleine lus die een model laat draaien) **narekenen** (toepassen): de lus lezen en de eerste drie ronden met de hand uitrekenen. Je laat het zien door bij controle 4 het aantal vissen na jaar 3 op te schrijven;
3. **aanwijzen** welke instelling je verandert om een wat-als-vraag te beantwoorden (toepassen). Je laat het zien door de regel te noemen die je verandert (controle 2) en bij opdracht 3a op te schrijven of het aantal omhoog of omlaag gaat.

Waarom dit ertoe doet: wetenschappers en bedrijven rekenen eerst na wat ze niet zomaar echt kunnen proberen, zoals een vijver leegvissen, een dijk laten overstromen of een ziekte laten rondgaan. Deze les laat zien waarom en hoe, met een lus die de leerlingen al kunnen lezen.

De doelen komen op slide 9, na de ontdekking. Dat is een bewuste keuze: de leerlingen hebben dan al zelf met een model gerekend en ik hoef het woord model niet te verklappen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren en overzicht | 2, 3 | Ophaalvraag over een lus die een getal bijwerkt | Schrijft een letter, steekt het wisbordje op |
| 0:03 | Ontdekken | 4, 5 | Vijver-vraag, daarna jaar voor jaar uitrekenen | Stemt ja of nee, rekent drie jaren in tweetallen, kijkt mee |
| 0:11 | Begrippen: model, aanname | 6, 7, 8 | Vraagt wat de som wegliet, geeft de twee woorden | Noemt dingen die niet in de som zaten |
| 0:15 | Leerdoelen | 9 | Benoemt de drie doelen en het waarom | Luistert |
| 0:16 | Uitleg stap 2: de simulatie, voordoen | 10, 11, 12 | Voert de lus uit met hardop denken, geeft het woord simulatie | Zegt mee, schrijft bij controle 1 |
| 0:24 | Uitleg stap 3: de instelling | 13, 14, 15, 16 | Term, controle 2, de wat-als-demo, controle 3 | Voorspelt, schrijft, steekt op |
| 0:31 | Begeleide inoefening | 17 | Ik doe, wij doen, jij doet met een andere vijver | Werkblad opdracht 1, controle 4 |
| 0:36 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

Totale tijd: 3 + 8 + 4 + 1 + 8 + 7 + 5 + 9 + 4 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 10 met de simulatie op slide 11: ongeveer 7 minuten, waarin de klas vanaf de tweede ronde meezegt. Daarna schrijft ze bij controle 1.

Loopt de les uit: laat de demo op slide 15 na vangst 30 en 29 en 31 vervallen (alleen 30 en 20 laten zien), kort het zelfstandig werken in tot 5 minuten en maak opdracht 3 huiswerk. Sla slide 8 (aanname) niet over: dat woord heb ik in het exit-ticket nodig. Het exit-ticket vervalt nooit.

## Voorkennis activeren

**Slide 2 en 3, 3 minuten.** Eén ophaalvraag uit D1.2 en D1.8: een lus die een variabele steeds uit zijn eigen oude waarde bijwerkt (`saldo = saldo * 2`, drie keer). Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (800): 100, 200, 400, 800.
- A (300): de leerling telt 100 + 200 en stopt.
- B (600): de leerling rekent 100 keer 2 keer 3.
- D (1600): een ronde te veel.
- Brug: "Een getal dat steeds uit zichzelf een nieuw getal maakt: dat patroon gebruiken we de hele les en het hele thema."
- Tweede ophaalvraag, mondeling, uit D1.3: "Welk type heeft `0.2`?" Een `float`. Ik vraag het aan een leerling die ik met een naamstokje kies en laat een tweede leerling het antwoord herhalen. Wie hier twijfelt, snapt `groei = 0.2` straks niet; ik zeg dan kort dat 0.2 een kommagetal is, 20%.

**Overzicht (slide 3, een halve minuut, binnen de drie minuten van de opener).** Ik zeg wat het thema oplevert: in vijf lessen bouw je zelf modellen. Vandaag reken je een vijver uit; de woorden voor wat je doet (model, simulatie) komen pas na de ontdekking. Daarna haal je de regel van een model uit metingen (R1.2), laat je de tijd in stappen lopen (R1.3) en breng je toeval in een model (R1.4). R1.5 is een extra les voor vwo over de vraag hoe gevoelig een model is voor zijn instellingen. Elke les gebruikt de woorden van de vorige.

Is minder dan 80% goed, dan doe ik de drie ronden op het bord als spoortabel (D1.7) voor ik verder ga. Zonder dat patroon lukt de rest van de les niet.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5 | Je kunt de toekomst van een vijver uitrekenen met één som die je jaar na jaar herhaalt (zelf ontdekt) | Nog geen woorden model of simulatie, geen code |
| 1 | 6, 7, 8 | Zo'n som is een **model**: een nagebouwd stukje werkelijkheid met alleen wat je vraag nodig heeft. Wat je aanneemt is een **aanname** | Geen manier om te controleren of de aannames kloppen: dat is later in dit thema |
| 2 | 10, 11 | De computer kan het model laten **draaien** in een lus: dat is een **simulatie** | Geen grafieken maken, geen bibliotheken |
| 3 | 13 tot 16 | Getallen bovenaan het programma zijn **instellingen**: verander ze en draai opnieuw (wat-als) | Geen formele definitie van parameter, geen gevoeligheidsanalyse |

**Verbinding:** op slide 10 laat ik de som van de vijver op papier (slide 5) terugkomen als regel 6 van het programma, van weergave naar weergave. De klas wijst aan welke regel de som is.

**Ontdekken (slide 4 en 5, 8 minuten).**

1. Slide 4: ik lees de drie regels voor. Eerst ja of nee op het wisbordje: zijn er over 8 jaar nog vissen? Ik tel de handen en zeg niets over wie gelijk heeft.
2. In tweetallen, 3 minuten: jaar 1, 2 en 3 uitrekenen op papier. Wie sneller is, rekent door.
3. Slide 5: één klik per jaar. Eerst vraag ik "wat wordt het?", daarna klik ik. Bij jaar 8 komt er -15 uit: "Wat betekent dat?" De vijver is leeg.
4. Twee vragen: "Hadden we dit ook in het echt kunnen proberen?" (acht jaar wachten, vijver leeg) en "Wat was handig aan de som?" (je weet het antwoord voor je iets kapotmaakt).

Bij slide 5 voorspelt de klas elk jaar het aantal voor ik klik. Ik zeg waarop ze let: welke som elk jaar hetzelfde is. Na jaar 8 verklaart een leerling wat -15 betekent.

Vragen die helpen: "Waar begin je bij het volgende jaar?" "Welke som is steeds hetzelfde?"

**Begrippen (slide 6 tot en met 8, 4 minuten).** Eerst de vraag: "Wat uit de echte vijver zat niet in onze som?" Een minuut in tweetallen, dan drie of vier antwoorden ophalen (jonge vissen, roofvissen, voer, weer). Slide 6 toont daarna de vier aannames per klik. Slide 7 geeft het woord model, slide 8 het woord aanname.

**Wat-als-demo (slide 15, 3 minuten).** De klas voorspelt eerst op een wisbordje welke vangst de vijver precies gelijk houdt. Ik zeg waarop ze let: de lijn bij vangst 30, 29 en 31. Daarna klik ik, en een leerling verklaart waarom het precies 30 is (20% van 150).

## Voordoen (hardop denken)

**Slide 10, 6 minuten.** Het programma, regel voor regel, in 13 klikken. Ik zeg wat ik denk; de klas zegt mee vanaf de tweede ronde.

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "Ik maak een vakje vissen en zet er 150 in: het begin." |
| 2 | 2 | "De groei is 0,2. Dat is 20%." |
| 3 | 3 | "We vangen 40 per jaar." |
| 4 | 4 | "Ik tel de jaren. Ik begin bij 0." |
| 5 | 5 | "Zijn er nog vissen en is het nog geen jaar 20? Ja. Dan draait de lus." |
| 6 | 6 | "Dit is de som van net op papier: 150 plus 0,2 keer 150, min 40. Dat is 140. Let op: het nieuwe getal wordt uit het oude gemaakt, en het oude vakje wordt overschreven." |
| 7 | 7 | "Een jaar verder." |
| 8 | 8 | "Laat het jaar en het aantal zien, afgerond: 1 en 140." |
| 9 | 5 | "Nog vissen? Ja. Terug naar boven." |
| 10 | 6 | "Dezelfde regel. Nu begint hij bij 140: dat geeft 128." |
| 11 | 7 | "Jaar 2." |
| 12 | 8 | "Weer een regel in de uitvoer." |
| 13 | 5 | "Zo gaat het door tot de vijver leeg is. In een oogwenk, voor de computer. Bij jaar 8 is vissen niet groter dan 0 en de lus stopt." |

Na klik 12 vraag ik: "Welke regel is steeds hetzelfde, en welk getal steeds anders?" Regel 6, en vissen. Dat is de kern: één som, steeds opnieuw.

Bij klik 13 zeg ik ook: in het geheugen van Python staat 140.0, een kommagetal; `round` maakt er in de uitvoer 140 van. De -15 is de som die gewoon doorloopt: de computer weet niet dat een vis niet negatief kan zijn (dat is een aanname die we niet hebben ingebouwd).

**Slide 11, 1 minuut.** Het woord simulatie: een model laten draaien. Antwoord op de vraag van de les: waarom de werkelijkheid nabouwen? Te langzaam, te duur of onomkeerbaar in het echt, en je probeert veel varianten snel.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 12 | Welke regel is de stap van één jaar? | B (regel 6) | 2 | Slide 10, klik 5 tot en met 8, en laat de klas zeggen welke regel de som doet |
| 2 | 14 | We vangen 30 per jaar. Welke regel verander je? | A (regel 3) | 3 | Slide 10, klik 3 en klik 6: waar komt het getal 40 vandaan? |
| 3 | 16 | Bij vangst 20 komen er 2017 vissen. Wat is er mis? | B (het model neemt aan dat er altijd ruimte is) | 1 | Terug naar slide 6: welke van de vier aannames speelt hier mee? |
| 4 | 17 | Andere vijver (200, 0,1, 10): vissen na jaar 3 | 233 (233,1 mag ook) | 2 | Jaar 3 samen in drie stappen: groei, optellen, aftrekken |

Wat de foute antwoorden betekenen:

- Moment 1, A (regel 5): de leerling wijst de lus aan. De lus herhaalt de stap, de stap zelf staat in regel 6.
- Moment 1, C (regel 7): de leerling wijst de jaarteller aan. Die telt alleen mee.
- Moment 1, D (regel 8): de leerling wijst de uitvoer aan. Die laat het resultaat zien en rekent niets.
- Moment 2, C (regel 6): de leerling past het model aan in plaats van de instelling. Zeg: "Je stelt een andere vraag aan hetzelfde model: alleen de instelling verandert."
- Moment 2, B (regel 4): de leerling verwart de vangst met de jaarteller.
- Moment 3, A: de leerling geeft de computer de schuld. "Hij doet precies wat wij zeggen. Is de uitkomst gek, kijk dan naar de aannames."
- Moment 3, C of D: de leerling zoekt de fout in de instelling. De instelling is niet fout, het model heeft geen grens.
- Moment 4, 230 of 231: de leerling berekent de groei over 200 in plaats van over het nieuwe getal (221 plus 22,1 min 10 is 233,1). Moment 4, 243: de vangst is vergeten.

**Begeleide inoefening (slide 17, 5 minuten), werkblad opdracht 1.** Vijver B: 200 vissen, groei 0,1, vangst 10.

- Ik doe: jaar 1 op het bord, hardop: "200 plus 0,1 keer 200 is 20, dus 220, min 10 is 210."
- Wij doen: jaar 2 in tweetallen, dan klassikaal: 210 + 21 - 10 = 221.
- Jij doet: jaar 3 alleen, getal op het wisbordje, tegelijk omhoog (controle 4).

## Zelfstandig werken

**Slide 18, 9 minuten.** Begin pas als controle 4 voor ongeveer 80% goed ging. Anders doe ik eerst jaar 4 van opdracht 1 klassikaal en kort ik de tijd voor zelfstandig werken in. Alles in de les gaat op papier, zodat de computer niet hoeft op te starten.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 2a, 2b en 3a; vwo opdracht 2, 3a en 3b. Opdracht 1 maak je eerst af.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 4 doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Spoortabel vijver B, jaar 1 tot en met 3 (begeleid; jaar 4 en 5 extra) | in de les | in de les | 5 (in de begeleide inoefening) |
| 2a | vastzetting | De kassa: de rij na 1, 2 en 3 minuten | in de les | in de les | 2 |
| 2b | verdieping | Twee aannames van het kassamodel noemen | in de les | in de les | 3 |
| 2c | verdieping | Welke instelling houdt de rij gelijk, en wat is onrealistisch na 60 minuten | extra | in de les | 3 |
| 3a | vastzetting | Vangst 30 maar begin 100: voorspel en reken twee jaar | in de les | in de les | 3 |
| 3b | verdieping | Hoeveel vangst houdt 100 vissen gelijk, en waarom | extra | in de les | 3 |
| 4 | vastzetting | Het programma typen, draaien en drie proeven (computer) | huiswerk, 15 min | huiswerk, 15 min | |
| 5 | verdieping | De vijver een grens geven (aanname aanpassen) | extra | huiswerk, 15 min | |
| 6 | synthese | Zelf een situatie bedenken waar een model handig is | extra | extra | |

Budget in de les: havo 2a, 2b, 3a is 8 minuten (een minuut speling). Vwo 2a, 2b, 2c en 3a is 11 minuten en 3b erbij 14: dat is te veel voor 9 minuten, dus vwo doet 2a en 2b snel, 2c en 3a, en laat 3b zitten voor wie klaar is. Ik zeg dat vooraf: "Vwo: eerst 2 en 3a. 3b is extra." Huiswerk havo: ongeveer 15 minuten; vwo: ongeveer 30 minuten.

Wie bij controle 4 onder de balk bleef, werkt de eerste minuten met mij aan opdracht 1 (jaar 4) en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Ik geef opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?" en bij 3a "Wat is je volgende stap?". Wat ik vaak zie bij opdracht 2a: de leerling vergeet dat de kassa ook iemand verwerkt (7, 10, 13 in plaats van 5, 6, 7). Vraag: "Hoeveel komt er per minuut netto bij?"

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Op een briefje, naam erop, inleveren bij de deur:

1. Wat is een model? Noem één aanname van het vijvermodel. (doel 1; goed: een nagebouwd stukje werkelijkheid met alleen wat je vraag nodig heeft, plus een van de vier van slide 6, zoals "elk jaar precies 20% groei" of "genoeg eten en ruimte")
2. 100 vissen, groei 0,5, vangst 40. Hoeveel vissen na jaar 1? (doel 2; antwoord: 100 + 50 - 40 = 110)
3. Welke regel verander je om te rekenen met groei 10%? (doel 3; antwoord: regel 2, `groei = 0.1`)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: 110 … %, 150 … % (vangst vergeten), 60 … % (groei vergeten), anders … %. Vraag 3: goed … %, fout … %. Is minder dan 80% goed bij vraag 2, dan reken ik aan het begin van R1.2 eerst één vijverronde op het bord voor, voordat de klas aan R1.2 begint (R1.2 haalt de vijverlus van slide 10 ook zelf terug als de ophaalvraag tegenvalt). Slide 20 is de vooruitblik: waar komen de regels vandaan? Dat is de vraag van R1.2.

## Differentiatie havo/vwo

- **Havo:** het model lezen, narekenen en een aanname noemen. Een wat-als-vraag beantwoorden met de instelling. Geen redeneren over het aanpassen van het model.
- **Vwo:** ook uitleggen waarom een uitkomst onrealistisch is (opdracht 2c), een kantelpunt verklaren (3b: groei en vangst even groot) en thuis een aanname aanpassen in de code (opdracht 5, een grens van 300 vissen).
- **Sneller klaar (beide):** opdracht 6, een eigen situatie bedenken waar een model handig is.
- **Meer steun nodig:** opdracht 1 met jaar 1 al ingevuld, en bij opdracht 2 de rij per minuut in een tabel zetten.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Model | model | Een nagebouwd stukje werkelijkheid met alleen wat je vraag nodig heeft | De vijversom: 150 plus 20% groei min 40 vangst | De echte vijver zelf |
| Aanname | aanname | Iets wat het model als waar aanneemt, ook als het in het echt niet precies klopt | Elk jaar precies 20% groei | Het aantal vissen na jaar 3 (dat is een uitkomst) |
| Simulatie | simulatie | Een model laten draaien, hier met een lus | Het vijverprogramma | De vijver echt leegvissen |
| Instelling | instelling | Een getal dat je kiest en dat in het model niet vanzelf verandert | `vangst = 40` | `vissen` (dat verandert elke ronde) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een model is een maquette of een plaatje | Leerling zegt "een kleine versie" (exit-ticket, vraag 1) | Eerst met de som rekenen en pas daarna het woord geven (slide 4 tot en met 7) | Slide 7: een model kan een som zijn; wat telt is wat je weglaat | Hypothese |
| Als de computer het uitrekent, is het waar | Antwoord A bij controle 3, of een leerling die -15 of 2017 zonder vraag gelooft | Bij jaar 8 vragen "Wat betekent -15?" (slide 5) | Controle 3: de computer rekent de aannames door, niet de werkelijkheid | Hypothese |
| Een simulatie voorspelt de toekomst | Leerling zegt "dan weten we hoeveel vissen er zijn" | Bij slide 11 zeggen dat een simulatie zo goed is als haar aannames | "Het zegt wat er gebeurt als de aannames kloppen" | Hypothese |
| De instelling is het model | Antwoord C bij controle 2 | Slide 13: instellingen staan bovenaan, de stap staat in regel 6 | Slide 13 en 10: het model (regel 6) blijft staan, alleen de instelling verandert | Hypothese |
| De groei is over het beginaantal | Antwoord 230 bij controle 4 | Bij slide 10, klik 6 zeggen dat het nieuwe getal uit het oude komt | De groei hoort bij het getal van dat jaar | Hypothese |
| `round` verandert de vissen in het geheugen | Leerling denkt dat 140.0 ook 140 is (opdracht 4a) | Bij slide 10, klik 13 zeggen dat in het geheugen 140.0 staat | Alleen de uitvoer wordt afgerond; het geheugen houdt het kommagetal | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- R1.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. De wisbordjes dienen de controlemomenten 1 tot en met 4 (alle drie de doelen), het briefje dient het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 4 en 5, mag thuis. Alle uitvoer in deze les is nagelopen met Python 3.13. Er staan geen foutmeldingen in deze les.
- De getallen van de vijver en de kassa zijn verzonnen om te rekenen; ze zijn geen metingen van een echte vijver.
- Slide 5 (jaar voor jaar) volgt het kliknummer. Slide 15 (de wat-als-demo) is interactief en hangt niet aan het kliknummer: bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
