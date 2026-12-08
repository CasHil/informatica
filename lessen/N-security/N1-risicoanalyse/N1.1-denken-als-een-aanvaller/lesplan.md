# Lesplan N1.1: Denken als een aanvaller

| | |
| --- | --- |
| **Code** | N1.1 |
| **Domein** | N Security (keuzethema), subdomein N1 Risicoanalyse |
| **Eindtermen** | N1 (risico's, bedreigingen en kwetsbaarheden analyseren, technisch en menselijk: hier de kernwoorden en de aanvallersblik) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | geen in N; uit de kern E2.3 Wachtwoorden, hashes en andere technische maatregelen (en F4.2 voor de mens) |
| **Volgende les** | N1.2 Vertrouwelijk, kloppend, beschikbaar |
| **Voorkennis** | de drie eigenschappen vertrouwelijkheid, integriteit en beschikbaarheid, de bedreiging afluisteren en de drie lagen (E2.1); social engineering als vorm van misbruik van de mens (F4.1, alleen als voorbeeld); een lijst van dictionaries met een lijst als waarde, `len()`, een `for`-lus over een lijst met een teller (D1.8, D1.14, D1.16, D1.17); de lus over een dictionary is bewust niet nodig, want die is voor havo geen leerstof (D1.16) |

**Aansluiting op de kern.** E2.1 gaf de eigenschappen en de lagen, E2.2 en E2.3 gaven maatregelen, F4 gaf de mens en L4.1 en L4.2 gaven aanvallen en verdediging op het netwerk. Wat nog ontbrak is de blik van waaruit je dat allemaal bekijkt: een systeem als geheel, met een aanvaller die iets wil. Deze les voert de kernwoorden van thema N in en gebruikt ze in elke volgende les: aanvalsoppervlak, activum, aanvaller (met motief), kwetsbaarheid en bedreiging. In E2.1 heette een kwetsbaarheid nog "de zwakke plek" en was een bedreiging alles wat mis kan gaan; hier krijgt de zwakke plek zijn vaste naam en wordt een bedreiging preciezer: wat een aanvaller met een kwetsbaarheid kan doen (slide 14 en 15 leggen die koppeling hardop). Ze worden niet opnieuw uitgelegd in N1.2 en N1.3; de woorden van E2.1 (de drie eigenschappen, de drie lagen) komen alleen terug als ophaalvraag.

**Defensief en verzonnen.** Alle systemen in deze les zijn verzonnen (een fietsenstalling, een schoolportaal, een deurbel, een kantine-app). Er komt geen gereedschap en geen stappenplan voor. Leerlingen noemen plekken, doelen en zwakke plekken in woorden; ze proberen niets uit op een echt systeem en bedenken niet hoe je een echt wachtwoord raadt. Zegt een leerling "dan ga ik het op school proberen", dan zeg ik: "Dat is niet de opdracht, en zonder toestemming is het strafbaar. Wel kun je de school melden dat je een zwakke plek denkt te zien." De wettelijke grond staat onder Materiaal.

**Wat bewust weg is.** Hoe groot een risico is (kans en schade) en hoe je risico's rangschikt: de titel N1.5 in `curriculum.md` is "Een risicoanalyse maken". Menselijke zwakke plekken in detail (N1.4). Maatregelen kiezen (N2). Hoe een aanvaller te werk gaat: dat staat nergens in deze lessen.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. het aanvalsoppervlak van een systeem **tellen**: de plekken waar iets binnenkomt, weggaat of een mens iets doet, als ingangen in een kleine Python-structuur (een lijst van dictionaries) (toepassen). Je laat het zien door de uitvoer van de teller te voorspellen en de ingangen van de kantine te tellen;
2. in een geval het activum, de aanvaller met zijn motief, de kwetsbaarheid en de bedreiging **aanwijzen** en uit elkaar houden (begrijpen). Je laat het zien door elk woord aan het goede deel van een geval te hangen;
3. de aanvallersblik (buit, zwakste plek, wat kan hij daar doen) op een nieuw systeem **toepassen** (toepassen). Je laat het zien door bij de deurbel een activum en een kwetsbaarheid te noemen, en door te zeggen dat je een zwakke plek in een echt systeem meldt en niet uitprobeert.

Waarom dit ertoe doet: je kunt alleen beschermen wat je ziet. Een verdediger die niet ziet wat een aanvaller ziet, ontdekt zwakke plekken pas nadat iemand anders ze gebruikt heeft.

De doelen komen op slide 7, na de ontdekking. Dat is bewust: de klas heeft dan zelf negen plekken en vier soorten doelen gevonden, en het woord aanvalsoppervlak zou dat verklappen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Min | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- | --- |
| 0:00 | 3 | Voorkennis activeren | 2, 3 | Ophaalvraag uit E2.1 (controle 1), een mondelinge traceervraag uit D1.13, het overzicht van het thema | Schrijft een letter, steekt op, antwoordt |
| 0:03 | 9 | Ontdekken | 4, 5, 6 | Beschrijft de stalling, laat plekken noemen, toont de kaart en vier personen met een doel | Noteert in tweetallen plekken, telt wat de kaart ook heeft, zegt welke plek bij welke persoon hoort |
| 0:12 | 1 | Leerdoelen | 7 | Noemt de drie doelen en het waarom | Luistert |
| 0:13 | 4 | Uitleg stap 1 | 8, 9, 10 | De naam aanvalsoppervlak, de code, wisbordvraag (controle 2) | Voorspelt de uitvoer, schrijft, steekt op |
| 0:17 | 4 | Uitleg stap 2 | 11, 12, 13 | Activum, aanvaller en motief, wisbordvraag (controle 3) | Schrijft, steekt op |
| 0:21 | 4 | Uitleg stap 3 | 14, 15, 16 | Kwetsbaarheid, bedreiging, wisbordvraag (controle 4) | Schrijft, steekt op |
| 0:25 | 6 | Voordoen | 17 | Denkt hardop bij het schoolportaal | Kijkt, zegt de volgende vraag voor |
| 0:31 | 5 | Begeleide inoefening | 18 | Ik doe, wij doen, jij doet met de deurbel (controle 5) | Werkblad opdracht 1, wisbordje |
| 0:36 | 10 | Zelfstandig werken | 19 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | 4 | Afsluiting | 20, 21 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 3 + 9 + 1 + 4 + 4 + 4 + 6 + 5 + 10 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 17: 6 minuten, waarin de klas vanaf klik 3 de volgende vraag voorzegt.

**Loopt de les uit:** sla slide 6 over (de vier personen; de woorden aanvaller en motief krijgen op slide 12 dan een voorbeeld uit de klas), laat slide 9 (de code) vervallen en doe controle 2 mondeling, en kort het zelfstandig werken in tot opdracht 2. Het exit-ticket gaat nooit weg.

## Voorkennis activeren

**Slide 2 en 3, 3 minuten (controle 1).** Een vreemde leest op open wifi de berichten van Noor. Welke eigenschap raakt dat? Iedereen schrijft een letter en steekt op mijn teken tegelijk op. Dat kost ongeveer anderhalve minuut.

- Goed antwoord: A, vertrouwelijkheid (E2.1).
- Wie B kiest (integriteit), denkt dat meelezen ook veranderen is. Vraag: "Is er iets veranderd aan het bericht?"
- Wie C kiest (beschikbaarheid), denkt aan "het ging mis". Vraag: "Kon Noor haar bericht nog sturen?"
- Ophaalvraag uit een eerdere unit, mondeling (D1.13): "Wat geeft `len(["slot", "camera"])`?" Twee. Ik wacht drie seconden en kies een leerling met een naamstokje; een tweede leerling zegt in eigen woorden wat `len` doet. Wie het niet weet, is nog niet klaar voor de teller van slide 9: ik laat dan `len([7, 5, 8])` zien en loop die slide straks extra rustig na.
- Overzicht van het thema (slide 3, ongeveer een minuut): zes lessen die naar een eigen risicoanalyse toe werken. Ik wijs aan hoe ze samenhangen: vandaag de blik, dan wegen, dan zwakke plekken in software en mensen, dan analyseren en testen.
- Overgang: "Vandaag zijn wij de aanvaller. Alleen op papier, en alleen om te verdedigen."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6 | Er zijn veel plekken waar het mis kan gaan, en wat je wilt bepaalt waar je kijkt (zelf ontdekt) | Nog geen namen |
| 1 | 8, 9, 10 | Alle plekken samen heten het aanvalsoppervlak; je kunt ze tellen en kleiner maken | Hoe gevaarlijk een plek is |
| 2 | 11, 12, 13 | Een aanvaller wil een activum, om een reden (motief) | Soorten aanvallers, hackers in het nieuws |
| 3 | 14, 15, 16 | Een kwetsbaarheid zit in het systeem, een bedreiging is wat een aanvaller ermee kan doen | Kans en schade (N1.5) |

**Ontdekken (slide 4 tot en met 6, 9 minuten).**

1. Slide 4, 4 minuten: ik beschrijf de stalling in drie zinnen: je opent het slot met een qr-code in de app, een camera kijkt mee, de beheerder ziet op een pagina wie er staat. In tweetallen schrijven de leerlingen zoveel plekken op als ze kunnen (werkblad opdracht 0), zo precies mogelijk: niet "de app", maar wat er aan de app mis kan gaan.
2. Slide 5, 3 minuten: de kaart. Eén klik per plek (negen). Bij elke klik tellen de leerlingen hardop mee wie die plek ook had. Wat ze missen is leerzaam: meestal de mens (plek 1 en 9) en de database (plek 7).
3. Slide 6, 2 minuten: vier personen met elk een doel. Per persoon vraag ik: "Welke plek van de kaart kiest hij?" Dief: het slot of de qr-code. Buurtbewoner: de app of de betaling. Scholier: de code van de app. Ex-medewerker: de beheerpagina. Een leerling zegt de ontdekking in eigen woorden: "wat je wilt, bepaalt waar je kijkt".

Ik zeg tot slide 6 niets over aanvallers of namen. Vragen die helpen: "Wie heeft hier last van?", "Wat staat er te winnen?", "Wie komt daar eigenlijk bij?"

**Stap 1 (slide 8 tot en met 10, 4 minuten).** Slide 8 geeft de naam. Slide 9 is een kleine lijst van dictionaries die het oppervlak telt (7 ingangen: een grovere telling dan de negen plekken van de kaart); de leerlingen voorspellen de uitvoer voor ik klik. Ze letten op de lus en op `len(...)`, en na de klik verklaart een leerling waarom het zeven is. Slide 10 is controle 2.

**Stap 2 (slide 11 tot en met 13, 4 minuten).** Eerst activum (slide 11), dan aanvaller en motief (slide 12). Het woord motief is hier gewoon "waarom". Controle 3 op slide 13.

**Stap 3 (slide 14 tot en met 16, 4 minuten).** Eerst kwetsbaarheid (slide 14), dan bedreiging (slide 15). Het paar is als een deur zonder slot (zwakke plek) en een inbreker die erdoor gaat (wat hij doet). Het systeem is ook de mensen eromheen: een gedeeld wachtwoord (plek 1 van de kaart) of een beheerder die zich laat misleiden (plek 9) zijn kwetsbaarheden, en N1.4 werkt dat uit. Controle 4 op slide 16.

**Verbinding:** op slide 14 en 15 zeg ik hardop dat de zwakke plek uit E2.1 nu kwetsbaarheid heet en dat een bedreiging nu preciezer is: wat een aanvaller met een kwetsbaarheid kan doen (van de vorige les naar deze).

## Voordoen (hardop denken)

**Slide 17, 6 minuten.** Het schoolportaal (verzonnen). Eén klik per denkstap, steeds dezelfde drie vragen: wat is de buit, waar is de zwakste plek, wat kan hij daar doen.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst de buit. Wat is hier de moeite waard? De cijfers. Ze moeten kloppen en niet iedereen mag ze lezen. Ze staan in de cijferlijst." |
| 2 | "Wie wil dat hebben, en waarom? Een leerling die een hoger cijfer wil. Dat is mijn aanvaller, en zijn motief is een betere uitslag." |
| 3 | "Waar is de zwakste plek? Niet het portaal zelf. Docenten gebruiken overal hetzelfde wachtwoord. Als dat uitlekt, is dat een kwetsbaarheid, ook al is het portaal prima." |
| 4 | "Wat kan hij daar doen? Inloggen als docent en een cijfer veranderen. Dat is de bedreiging. Welke eigenschap raakt dat? Integriteit." |
| 5 | "Tot slot het oppervlak. Hoeveel deuren heeft dit systeem? Zijn ze allemaal nodig? Wat zou ik dichtdoen?" (een leerling noemt een idee) |

Vanaf klik 3 laat ik de klas de vraag voor de volgende klik zeggen. Ik zeg er hardop bij: dit is denkwerk, ik ga niet uitleggen hoe je een echt wachtwoord raadt of een echt portaal aanvalt.

**Slide 9 (de code), 1 minuut.** De klas voorspelt eerst de uitvoer. Daarna loop ik de code regel voor regel na en zeg ik de waarden hardop: "totaal is 0. De app heeft drie ingangen, totaal wordt 3. Het slot heeft er één, totaal 4. De beheerpagina heeft er drie, totaal 7." Haken leerlingen af bij de lus, dan tel ik 3 + 1 + 3 op het bord en loop ik de code nog een keer na.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Welke eigenschap raakt meelezen op open wifi? | A, vertrouwelijkheid | voorkennis | De drie woorden op het bord, elk met een voorbeeld uit E2.1 |
| 2 | 10 | "instellingen" verdwijnt uit de beheerpagina. Wat print het? | B (6) | 1 | De drie lijsten samen optellen op het bord |
| 3 | 13 | Een dief wil de fiets. Wat is het activum? | C, de fiets | 2 | Vier labels aan vier woorden hangen (aanvaller, motief, activum, maatregel) |
| 4 | 16 | Het slot controleert alleen het begin van de code. Wat is dat? | D, een kwetsbaarheid | 2 | Nog een geval: "het wachtwoord van de beheerpagina is welkom1" |
| 5 | 18 | Deurbel: één activum en één kwetsbaarheid op het bordje | zie hieronder | 3 | Opdracht 1b samen doen |

**Begeleide inoefening (slide 18, 5 minuten), werkblad opdracht 1.** De slimme deurbel: een camera, een app, wifi en een knop.

- Ik doe: rij 1 van de tabel op het bord. Buit: de camerabeelden. Aanvaller: een nieuwsgierige buurman, motief nieuwsgierigheid. Zwakke plek: een standaardwachtwoord dat niemand wijzigt. Bedreiging: de buurman kijkt mee.
- Wij doen: rij 2, de klas zegt het voor.
- Jij doet: op het wisbordje één activum en één kwetsbaarheid van de deurbel (controle 5). Goed zijn onder meer: activum = camerabeelden, wie er thuis is, het bellen zelf; kwetsbaarheid = een standaardwachtwoord, een app die beelden onversleuteld verstuurt, een wifi zonder wachtwoord.

Wat de foute antwoorden betekenen:

- Moment 2, antwoord C (7): de leerling ziet niet dat er een element uit de lijst gaat. Antwoord A (5): de leerling haalt een heel onderdeel weg. Antwoord D (8): de leerling telt er één bij.
- Moment 3, antwoord A (het slot): de leerling verwart het activum met de maatregel. Antwoord B (de dief): verwart het met de aanvaller. Antwoord D: verwart het met het motief.
- Moment 4, antwoord C (een bedreiging): de leerling noemt wat ermee kan gebeuren in plaats van de zwakke plek. Antwoord A of B: terug naar slide 11 tot en met 15.
- Moment 5, een bedreiging opschrijven als kwetsbaarheid ("iemand kijkt mee"): vraag "Is dat een zwakke plek of wat een aanvaller doet?" Een activum opschrijven als "de app" is te grof: vraag "Wat in de app?"

## Zelfstandig werken

**Slide 19, 10 minuten.** Begin pas als controle 4 en 5 goed gingen. Anders eerst opdracht 1b klassikaal en het zelfstandig werken inkorten.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 2 en 5. Vond je 1 lastig, begin dan met 1b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 4 doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Min | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1b | vastzetting | Een ingevuld voorbeeld labelen | 3 | wie 1 lastig vond | wie 1 lastig vond |
| 2 | verdieping | Kantine-app: activa, aanvaller, kwetsbaarheid, bedreiging | 6 | in de les | in de les (5 minuten) |
| 3 | vastzetting | Oppervlak tellen en verkleinen op papier | 4 | in de les | overslaan |
| 4 | synthese | Python: de teller uitvoeren en uitbreiden | 10 tot 15 | huiswerk (4a tot en met 4c) | huiswerk (4a tot en met 4d) |
| 5 | verdieping | Kleiner oppervlak: wanneer niet? | 5 | extra | in de les |
| 6 | synthese | Een eigen systeem op papier doorlichten | 10 | extra | extra |

Het zelfstandig werken is 10 minuten en telt niet de opstarttijd van een computer: opdracht 4 en 6 zijn daarom huiswerk of extra. Huiswerk: havo ongeveer 10 minuten (opdracht 4a tot en met 4c), vwo ongeveer 15 minuten (4a tot en met 4d). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 4 of 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 1b en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Wat is je volgende stap?", bij opdracht 3 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 20, 4 minuten.** Vier vragen op een briefje (de laatste is de korte "wat snap je niet"), naam erop, inleveren bij de deur. De kantine-code staat op het briefje (onderaan het werkblad, om af te knippen).

1. Hoeveel ingangen telt de kantine? (doel 1, antwoord: 6)
2. Het slot controleert alleen of de code met ST begint. Noem de kwetsbaarheid en de bedreiging. (doel 2)
3. Je ziet een zwakke plek in de app van school. Mag je die zomaar uitproberen? Wat doe je wel? (doel 3, antwoord: nee, niet zonder toestemming; melden bij de school of het NCSC)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: 6 … %, anders … %. Vraag 2: kwetsbaarheid en bedreiging goed … %, omgedraaid … %, anders … %. Vraag 3: nee en melden … %, anders … %. Is minder dan 80% goed bij vraag 2, dan geef ik aan het begin van N1.2 één extra voorbeeld van kwetsbaarheid en bedreiging op het bord, vóór de ophaalvraag (dat staat niet in het lesplan van N1.2 en kost 1 minuut). Doel 3 is gecontroleerd bij moment 5 (toepassen op de deurbel) en bij vraag 3 (alleen met toestemming).

Slide 21 is de vooruitblik en de grens: oefenen alleen op je eigen systeem of met toestemming. Volgende les (N1.2): wat gaat er precies stuk, en wat weegt het zwaarst?

## Differentiatie havo/vwo

- **Havo:** de woorden toepassen op een nieuw geval (opdracht 2), het oppervlak tellen en verkleinen op papier (opdracht 3), de Python-teller thuis uitvoeren en uitbreiden (opdracht 4a tot en met 4c).
- **Vwo:** opdracht 2 sneller (geen vervolg op papier), opdracht 5 (een kleiner oppervlak is niet altijd beter: gemak, geld, gebruikers) en thuis opdracht 4d (een functie schrijven die het onderdeel met de meeste ingangen teruggeeft).
- **Sneller klaar (beide):** opdracht 6, een eigen systeem op papier doorlichten.
- **Meer steun nodig:** opdracht 1b, een ingevuld voorbeeld waar je alleen labelt.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Alle plekken waar iets kan gebeuren | aanvalsoppervlak | Alle plekken waar een aanvaller iets kan proberen | De negen plekken van de kaart | Alleen de plekken waar het al misgaat |
| Wat de moeite waard is | activum | Alles waar iemand last van heeft als het verdwijnt of kapotgaat | De fiets, de camerabeelden | Het slot (de maatregel), de dief (de aanvaller) |
| Een zwakke plek | kwetsbaarheid | Een zwakke plek in het systeem zelf, ook als niemand haar gebruikt | Een slot dat elke code goedkeurt | "Iemand kijkt mee" |
| Wat een aanvaller kan doen | bedreiging | Wat een aanvaller met een kwetsbaarheid kan doen | Iemand loopt met een fiets weg | Een slot dat elke code goedkeurt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een aanvaller is een genie met een capuchon | "dat kan alleen een hacker" | Vier gewone personen met elk een doel laten koppelen aan plekken (slide 6) | Slide 6: een buurtbewoner die gratis wil stallen is ook een aanvaller | Hypothese |
| Kwetsbaarheid en bedreiging zijn hetzelfde | Antwoord C bij moment 4 | Beide woorden op een eigen slide, eerst de zwakke plek en dan pas wat een aanvaller ermee doet (slide 14 en 15) | De deur zonder slot is er ook als er geen inbreker is | Hypothese |
| Beveiligen is alleen techniek | Noemt alleen apparaten en code (moment 5) | Bij de kaart de mensen laten meetellen (slide 5) | Slide 5: plek 1 en 9 zijn mensen | Hypothese |
| Ik ben te klein of te onbelangrijk om aangevallen te worden | "wie wil nou mijn gegevens" | Het doel van de aanvaller laten bepalen waar hij kijkt (slide 6) | Slide 6: een buurtbewoner die gratis wil stallen zoekt het makkelijkste systeem, niet het belangrijkste | Hypothese |
| Een plek op het oppervlak is een fout | "dan maken we de app maar niet" | Op slide 8 zeggen dat een plek een deur is, geen fout | Slide 8: een plek is een deur. Of er een slot op zit, is de vraag | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- N1.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften voor de controle van begrip (alle doelen), briefjes voor het exit-ticket (doel 1 tot en met 3).
- Een computer met Python voor het huiswerk (opdracht 4 en 6).
- Slide 5 en 17 zijn click-driven: één klik per plek of denkstap, ook terug klikken kan. De kaart dient doel 1 en het voordoen doel 3.
- Wettelijke achtergrond voor de docent (leerlingen oefenen dit nooit): binnendringen in een computer of netwerk zonder toestemming heet computervredebreuk (artikel 138ab Wetboek van Strafrecht). Achtergrond over digitale veiligheid en het melden van een zwakke plek staat op ncsc.nl (Nationaal Cyber Security Centrum) (bron: Wetboek van Strafrecht, art. 138ab (wetten.overheid.nl); Nationaal Cyber Security Centrum (ncsc.nl), https://wetten.overheid.nl/BWBR0001854, geraadpleegd 2026-12-08).

Buurlessen (nagelopen op 7 december 2026): N1.2 gebruikt activum, aanvaller, kwetsbaarheid en bedreiging als bekend en gaat over het wegen en afwegen van de drie eigenschappen. N1.3 gebruikt de kantine-app uit deze les en laat kwetsbaarheden in software zien. N1.4 rekent een mens ook tot het systeem (plek 1 en 9 van de stalling en de kantine-app), dus de definitie van kwetsbaarheid hier moet de mensen om het systeem heen insluiten (zie stap 3). N1.5 gebruikt kwetsbaarheid en bedreiging voor de risicozin. Er staat in N1.2 niets over een extra oefening voor wie kwetsbaarheid en bedreiging verwisselt; die geef ik zelf aan het begin van N1.2 (zie Afsluiting).
