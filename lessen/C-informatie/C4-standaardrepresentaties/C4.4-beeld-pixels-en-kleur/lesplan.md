# Lesplan C4.4: Beeld, pixels en kleur

| | |
| --- | --- |
| **Code** | C4.4 |
| **Domein** | C Informatie, subdomein C4 Standaardrepresentaties |
| **Eindtermen** | C4 (standaardrepresentaties van getallen en media gebruiken en aan elkaar relateren) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C4.3 Negatieve getallen en kommagetallen |
| **Volgende les** | C4.5 Geluid: meten wat je hoort |
| **Voorkennis** | bit, byte en `2 ** n` codes in n bits (C4.1), een kleurcode `#RRGGBB` als drie bytes (C4.2) |

Aansluiting op de buren: C4.3 eindigt met getallen in bits; deze les zet er een plaatje naast. Leerlingen kennen een byte als acht bits en als getal van 0 tot en met 255. Uit C4.2 gebruik ik alleen dat `#RRGGBB` drie bytes zijn; ik zeg hier wat die drie bytes betekenen. C4.5 (geluid) gebruikt hetzelfde idee van meten en tellen; daar komt ook "meer metingen is nauwkeuriger". C4.6 (compressie) staat in `curriculum.md` na deze les. Ik zeg hier alleen dat de grootte die we uitrekenen die van het plaatje zonder compressie is, en ik leg niet uit hoe een jpg kleiner wordt.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een zwart-witplaatje als rij bits met een breedte **lezen** (toepassen). Je laat het zien door de hoogte uit het aantal bits en de breedte uit te rekenen en te zeggen waarom je de breedte nodig hebt;
2. het aantal tinten bij n bits per pixel **bepalen** (2 tot de macht n) en de drie bytes van een kleurenpixel noemen (toepassen). Je laat het zien door de tinten bij 3 en 4 bits uit te rekenen en rood, groen en blauw te noemen;
3. de grootte van een plaatje zonder compressie **uitrekenen** uit breedte, hoogte en bytes per pixel (toepassen). Je laat het zien door de bytes van 100 bij 50 pixels met drie bytes per pixel uit te rekenen.

Waarom dit ertoe doet: elk plaatje, elke foto en elk scherm is een rij getallen. Wie dat weet, snapt waarom een foto zoveel ruimte kost, waarom een scherm kleuren kan mengen en wat een resolutie betekent.

De doelen komen op slide 6, na het ontdekken. Dat is een bewuste keuze: de leerlingen vinden zelf dat bits alleen niet genoeg zijn en dat je de breedte moet weten. Daarna krijgt het een naam (pixel) en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over 3 bits, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Geeft de opdracht, laat voorspellen, klikt breedte 8, 7 en 9 | Tekent 64 bits op ruitjespapier, voorspelt |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Controle 1 | 7 | Wisbordvraag: hoe hoog is een plaatje van 48 bits en breedte 8 | Schrijft een letter |
| 0:13 | Uitleg stap 2 en controle 2 | 8, 9 | Laat de bol met 1, 2, 3, 4 en 8 bits zien | Voorspelt het aantal tinten |
| 0:17 | Uitleg stap 3 en controle 3 | 10, 11, 12 | Mengt licht, toont drie bytes per pixel | Voorspelt, noemt de bytes van een kleur |
| 0:23 | Uitleg stap 4 en voordoen | 13, 14 | Laat resolutie zien en rekent een scherm uit | Voorspelt, zegt de drie vragen mee |
| 0:29 | Controle 4 | 15 | Wisbordvraag: bytes van 100 bij 50 | Schrijft een letter |
| 0:30 | Begeleide inoefening en controle 5 | 16 | 2a op het bord, 2b in tweetallen, 2c op wisbordje | Werkblad opdracht 2 |
| 0:34 | Verbreding: vector en bitmap | 17 | Zoomt in op dezelfde tekening als vector en als bitmap, laat voorspellen | Voorspelt wat er scherp blijft, verklaart het verschil |
| 0:36 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:44 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

De tijden tellen op tot 50 minuten: 3 + 8 + 1 + 1 + 4 + 6 + 6 + 1 + 4 + 2 + 8 + 6 = 50 (voorkennis 3, ontdekken 8, doelen 1, controle 1 in 1, stap 2 in 4, stap 3 in 6, stap 4 met voordoen in 6, controle 4 in 1, begeleid in 4, verbreding vector en bitmap in 2, zelfstandig in 8, afsluiting in 6 inclusief vooruitblik). Het is een volle les met vier ideeën (bitmap en breedte, kleurdiepte, RGB, resolutie en grootte); het tempo is hoog tussen slide 8 en slide 15.

Het langste stuk uitleg achter elkaar is stap 4 met het voordoen op slide 13 en 14: 6 minuten, met voorspellingen van de klas erin.

Loopt de les uit: sla slide 17 (vector en bitmap) over en geef opdracht 8 als huiswerk, sla slide 13 (resolutie) over en laat dat verschil terugkomen in opdracht 5d; kort het zelfstandig werken in tot opdracht 3a, 4a en 5a. De controles 1 tot en met 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C4.1: hoeveel verschillende codes passen in 3 bits? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (8), want 2 ** 3.
- Wie A (6) kiest, rekent 3 keer 2.
- Wie C (9) kiest, rekent 3 keer 3.
- Wie D (3) kiest, telt de bits in plaats van de codes.
- Tweede vraag, mondeling, uit C3.1: "Je zet gegevens in een andere vorm. Wat kan er dan verloren gaan?" Gegevens die in de nieuwe vorm niet meer staan. Ik gebruik dat straks bij de bits: wat zou verloren gaan als je alleen de bits bewaart? Zegt een leerling "niets", dan weet die nog niet dat een vorm gegevens kan weglaten; dat komt terug bij slide 4.
- Vervolgvraag, mondeling: "Getallen kunnen we in bits zetten. Wat zouden we nog meer in nummers kunnen zetten?" Ik hoop op een plaatje of een foto. Ik schrijf het getal 8 op het bord voor stap 2.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een zwart-witplaatje is een rij bits en je moet de breedte weten; elk vakje is een pixel (zelf ontdekt) | Nog geen kleur, geen bestandsgrootte |
| 1 | 8, 9 | Meer bits per pixel geven meer tinten: 2 tot de macht n | Nog geen kleuren, geen paletten |
| 2 | 10, 11, 12 | Een scherm mengt licht uit rood, groen en blauw; elk een byte, dus 24 bits per pixel | Geen verf, geen CMYK, geen kleurmodellen als HSL |
| 3 | 13, 14 | De resolutie is breedte keer hoogte; grootte is pixels keer bytes per pixel | Geen compressie, geen bestandsformaten, geen kopregels in een bestand |
| 4 | 17 | Een plaatje kan ook een beschrijving van vormen zijn (vector): scherp op elke grootte en klein voor tekeningen, onhandig voor foto's | Geen SVG schrijven, geen bestandsformaten, geen Bézierkrommen |

**Verbinding:** op slide 11 zeg ik dat de drie bytes van een pixel dezelfde kleurcode `#RRGGBB` zijn als in C4.2 (twee weergaven van hetzelfde), en op slide 13 zet ik het gezichtje van slide 4 naast de resolutie. Op slide 17 zet ik dezelfde tekening als beschrijving naast dezelfde tekening als pixels (twee weergaven van hetzelfde, met een andere afweging).

Slide 13 (resolutie) en slide 14 (het rekenvoorbeeld) horen bij stap 3: slide 13 laat zien wat meer pixels doen, slide 14 rekent het uit. Er komt geen nieuw begrip bij op slide 14.

Bewust niet in deze les: JPEG, PNG en GIF, alpha (doorzichtigheid), gamma, het verschil tussen een bitmap en een vectorplaatje, en kleurenblindheid. Bij de grootte spreek ik af: 1 kB is 1000 bytes, 1 MB is 1000 kB. Dat de computer soms met 1024 rekent, noem ik niet; het gaat om de orde van grootte.

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3 (4 minuten). Tweetallen, werkblad opdracht 1. Op het werkblad staat één rij van 64 bits. De opdracht: teken het plaatje op de rooster met breedte 8, een 1 is zwart. Daarna met breedte 7 (opdracht 1c). Ik loop rond en luister naar: "het wordt een gezichtje", "bij 7 klopt het niet", "hoe weet je hoe breed het moet zijn?".
2. Slide 4 (3 minuten). Vóór elke klik voorspelt de klas. Klik 0: alleen de bits. Klik 1: rijen van 8. Klik 2: het gezichtje. Voorspel: "Wat gebeurt er met breedte 7?" Klik 3: scheef, klopt niet. Klik 4: breedte 9, ook scheef.
3. Slide 5 (1 minuut). De naam: pixel. Een plaatje is bits plus de breedte.

Ik zeg tot slide 5 niets over pixels of bitmaps. Vragen die helpen: "Hoeveel bits heb je per rij nodig?", "Wat moet je iemand vertellen die jouw bits krijgt?"

## Voordoen (hardop denken)

**Slide 14, 4 minuten.** De grootte van een scherm van 1920 bij 1080 pixels met drie bytes per pixel. Eén klik per denkstap. Ik zeg elke keer dezelfde drie vragen: "Hoeveel pixels? Hoeveel bytes per pixel? Pixels keer bytes." Voor ik klik voorspelt de klas hoeveel megabyte het ongeveer is.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst het aantal pixels. Een plaatje is een rooster, dus breedte keer hoogte. 1920 keer 1080 is 2 073 600 pixels. Ruim twee miljoen vakjes." |
| 2 | "Elke pixel is drie bytes: rood, groen en blauw. Dus 2 073 600 keer 3. Dat is 6 220 800 bytes." |
| 3 | "Is dat veel? Een megabyte is een miljoen bytes. Dus ongeveer 6,2 megabyte. Eén plaatje op je scherm. Ik reken zonder compressie." |

Daarna vraag ik: "Wat gebeurt er met de grootte als ik de hoogte en de breedte allebei halveer?" Ze zeggen vier keer zo klein, want pixels is breedte keer hoogte. Dat zagen ze ook op slide 13: van 32 bij 32 naar 64 bij 64 is vier keer zoveel pixels.

**Slide 8, 4 minuten, geen voordoen maar voorspellen.** Elke klik voegt een bit toe aan de bol: de klas zegt voor de klik hoeveel tinten het worden. Bij klik 2: "Twee bits geven twee tot de macht twee is vier codes. Dus vier tinten. De bol heeft meer tinten nodig dan er zijn, dus de computer rondt af. Zo krijg je ringen."

**Slide 10, 3 minuten.** Voorspel: "Wat is rood licht plus groen licht?" Veel leerlingen zeggen bruin (verf). Klik 2 laat geel zien. Hardop denken: "Een lampje per kleur. Hoe sterker het lampje, hoe meer van die kleur. Alle drie vol is wit. Alle drie uit is zwart."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje; een goed antwoord laat ik door een tweede leerling in eigen woorden herhalen. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Hoe hoog is een plaatje van 48 bits en breedte 8? | A (6) | 1 | Terug naar slide 4, klik 1: tel rijen van 8 in 64 bits en dan in 48 bits |
| 2 | 9 | Hoeveel tinten geven 4 bits per pixel? | C (16) | 2 | Terug naar slide 8, klik 4: de klas telt 2, 4, 8, 16 en zegt "elke bit verdubbelt" |
| 3 | 12 | Welke kleur is (200, 200, 200)? | D (lichtgrijs) | 2 | Terug naar slide 11, klik 4 (128, 128, 128): alle drie gelijk is grijs |
| 4 | 15 | Hoeveel bytes is een plaatje van 100 bij 50 met 3 bytes per pixel? | B (15 000) | 3 | Terug naar slide 14: de klas rekent 20 bij 10 samen uit |
| 5 | 16 | Hoeveel bytes is 20 bij 10 met 3 bytes per pixel? (wisbordje, schrijven) | 600 | 3 | Nog 30 bij 10 (900) en zelfstandig werken beperken tot opdracht 3a, 4a en 5a |

**Begeleide inoefening (slide 16, 4 minuten), werkblad opdracht 2.**

- 2a (640 bij 480 zwart-wit, ik doe): 307 200 pixels, 1 bit elk, dus 307 200 bits; gedeeld door 8 is 38 400 bytes. Ik zeg: "Zwart-wit is één bit per pixel, en een byte is acht bits. Dus eerst bits, dan delen door acht."
- 2b (10 bij 10, 3 bytes, wij doen): in tweetallen. 100 pixels keer 3 is 300 bytes.
- 2c (20 bij 10, 3 bytes, jij doet): alleen. 200 keer 3 is 600 bytes. Daarna op het wisbordje; klik op de slide voor het antwoord.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (8): de leerling denkt dat een plaatje altijd vierkant is. Antwoord C (5): afkappen of verkeerd delen. Antwoord D (40): de breedte afgetrokken in plaats van gedeeld.
- Moment 2, antwoord A (4): de leerling telt de bits in plaats van de tinten. Antwoord B (8): 4 keer 2. Antwoord D (64): 4 tot de macht 3 of 4 keer 16.
- Moment 3, antwoord A (wit): de leerling denkt dat 200 al het maximum is; wit is (255, 255, 255). Antwoord B (geel): de leerling denkt dat rood en groen samen altijd geel zijn. Antwoord C (lichtblauw): de leerling kijkt niet naar de drie getallen.
- Moment 4, antwoord A (1 500): een nul te weinig. Antwoord C (150 000): een nul te veel. Antwoord D (5 150): breedte en hoogte opgeteld en de bytes per pixel vergeten.
- Moment 5, antwoord 60 of 200: de bytes per pixel vergeten of door 10 gedeeld. Antwoord 30: 20 plus 10.

## Zelfstandig werken

**Slide 18, 8 minuten.** Begin pas als moment 5 goed ging. Anders eerst 2c klassikaal en iedereen doet alleen opdracht 3a, 4a en 5a.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: havo opdracht 3a, 3b, 4a en 5a; vwo opdracht 3b, 4a, 4b, 5a en 5b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: havo opdracht 7, vwo opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 3a | vastzetting | Plusteken tekenen en als 25 bits schrijven (2,5 minuten) | in de les | overslaan |
| 3b | vastzetting | Bits lezen met breedte 6 (2 minuten voor havo, 1,5 voor vwo) | in de les | in de les |
| 3c | verdieping | Welke breedtes passen bij 24 bits (vwo) | geen | huiswerk |
| 4a | vastzetting | Tinten bij 1, 2, 4, 8 en 24 bits (1,5 minuten, vwo 1) | in de les | in de les |
| 4b | verdieping | Bits voor 100 kleuren (vwo, 1,5 minuten) | geen | in de les |
| 4c | vastzetting | Kleuren bij drie getallen lezen (1,5 minuten) | huiswerk | huiswerk |
| 4d | verdieping | Waarom 24 bits (vwo) | geen | huiswerk |
| 5a | vastzetting | 800 bij 600 met 3 bytes (2,5 minuten, vwo 2) | in de les | in de les |
| 5b | vastzetting | 1920 bij 1080 in grijstinten (vwo 1,5 minuten) | huiswerk | in de les |
| 5c | vastzetting | 12 megapixel foto | huiswerk | huiswerk |
| 5d | verdieping | Resolutie verdubbelen: wat gebeurt er met de grootte? | huiswerk | huiswerk |
| 5e | verdieping | 4K-video, bytes per seconde (vwo, 2,5 minuten begin, afmaken thuis) | geen | huiswerk |
| 6 | synthese | Kleiner maken: kleurdiepte, resolutie en palet (vwo) | geen | huiswerk |
| 7 | synthese | Python: bits tekenen, grootte, kleuren (computer starten kost zelf al twee minuten) | huiswerk | huiswerk |

Haalbaarheid in de les: havo doet 3a, 3b, 4a en 5a: 2,5 + 2 + 1,5 + 2,5 = 8,5 minuten (5a mag een halve minuut over de timer). Vwo doet 3b, 4a, 4b, 5a en 5b: 1,5 + 1 + 1,5 + 2 + 1,5 = 7,5 minuten.

Huiswerk: havo ongeveer 20 tot 25 minuten (4c, 5b, 5c, 5d, opdracht 7a en 7b), vwo ongeveer 40 minuten (3c, 4c, 4d, 5c, 5d, 5e, opdracht 6 en 7; opdracht 7c en 7d mogen vervallen als het te veel is).

Wie bij moment 4 of 5 onder de balk zat, werkt na de extra opgave eerst met mij aan opdracht 4a, de makkelijkste, en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 en 4 vraag ik "Wat is je volgende stap?", bij 5 "Hoe controleer je dat?". Wat ik veel zie: bits en bytes door elkaar (vergeten te delen door 8), de bytes per pixel vergeten, en breedte en hoogte optellen.

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Vijf vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat moet je naast de bits weten om een plaatje te tekenen? (doel 1; antwoord: de breedte)
2. Hoeveel tinten geven 3 bits per pixel? (doel 2; antwoord: 8)
3. Welke drie kleuren licht maken een pixel, en hoeveel bytes zijn dat? (doel 2; antwoord: rood, groen en blauw, elk een byte, samen drie bytes)
4. Hoeveel bytes is 50 bij 20 pixels met 3 bytes per pixel? (doel 3; antwoord: 3 000)
5. Wat snap je nog niet helemaal?

Na de les noteer ik per vraag het percentage: goed … %, fout … %. Bij vraag 4 let ik op 300 (een nul te weinig), 1 000 (de bytes per pixel vergeten) en 70 (opgeteld). Is minder dan 80% goed bij vraag 4, dan reken ik aan het begin van C4.5 die som op het bord uit, terwijl de leerlingen de ophaalvraag maken (zo staat het in C4.5 onder "Voorkennis activeren").

**Slide 20, 2 minuten.** Vooruitblik: een plaatje is een rooster van metingen. Geluid is één rij metingen. "Als je geluid wilt opslaan, wat meet je dan, en hoe vaak per seconde?" Dat is de volgende les, C4.5. Ik laat een paar antwoorden horen zonder commentaar.

## Differentiatie havo/vwo

- **Havo:** een zwart-witplaatje lezen en tekenen met breedte, het aantal tinten uitrekenen met 2 tot de macht n, een kleur lezen uit drie getallen en de grootte van een plaatje uitrekenen (opdracht 3a, 3b, 4a, 4c en 5a).
- **Vwo:** daarnaast uitrekenen hoeveel bits je minstens nodig hebt voor een aantal kleuren (opdracht 4b), uitleggen waarom 24 bits uit 3 keer 8 komt (opdracht 4d), snelheden uitrekenen (opdracht 5e) en kleiner maken met kleurdiepte, resolutie en palet (opdracht 6).
- **Sneller klaar (beide):** opdracht 7 (Python) als de computer er al staat, of de extra's van de eigen route.
- **Meer steun nodig:** bij opdracht 2 en 5 staat de formule "breedte keer hoogte keer bytes per pixel" als hulpkader. Wie vastloopt, schrijft eerst de drie getallen onder elkaar en vermenigvuldigt dan twee keer.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Pixel | pixel | Eén vakje van een plaatje, met een eigen kleur | Eén van de 64 vakjes van het gezichtje | De hele rij bits |
| Kleurdiepte | kleurdiepte | Het aantal bits per pixel; dat bepaalt het aantal tinten | 4 bits per pixel geeft 16 tinten | Het aantal pixels |
| Resolutie | resolutie | Het aantal pixels in de breedte en de hoogte | 1920 bij 1080 | Het aantal kleuren |
| Vector | vectorrepresentatie | Een plaatje opgeslagen als beschrijving van vormen met coördinaten en kleuren | Een cirkel met midden (50, 50), straal 34 en kleur geel | Een raster van pixels (dat is een bitmap) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De bits alleen zijn genoeg voor een plaatje | Tekent bij opdracht 1c met breedte 7 en vindt dat het klopt | Eerst zelf laten tekenen met breedte 8 en 7, voordat het woord pixel valt (slide 3 en 4) | Slide 4, klik 3 en 4: dezelfde bits geven een ander plaatje | Hypothese |
| Een plaatje is altijd vierkant | Antwoord B (8) bij moment 1 | Bij het voorbeeld ook een breedte noemen die niet gelijk is aan de hoogte | Slide 4: 64 bits kunnen ook 4 bij 16 zijn; voorbeeld 48 bits met breedte 8 is 6 hoog | Hypothese |
| Rood plus groen licht is bruin | Zegt bruin bij slide 10 | De klas eerst laten voorspellen voor de klik | Slide 10: licht en verf werken andersom, meer licht is lichter | Hypothese |
| Meer pixels is meer kleuren | Verwart resolutie en kleurdiepte | Resolutie en kleurdiepte hardop twee aparte keuzes noemen | Slide 13: het gezichtje blijft twee kleuren hoeveel pixels het ook heeft | Hypothese |
| Een vergroot plaatje wordt altijd blokkerig | Zegt dat inzoomen op een logo korrelig wordt | Bij slide 17 eerst voorspellen wat links en rechts doet | Slide 17: een bitmap heeft alleen de pixels die er zijn, een vector rekent opnieuw | Hypothese |
| Bits en bytes zijn hetzelfde | 307 200 als antwoord bij 2a | Bij elke som zeggen of je in bits of in bytes rekent | Slide 16, 2a: zwart-wit is bits, eerst delen door acht | Hypothese |
| Een foto is altijd even groot | "Mijn foto is maar 3 MB" bij 36 MB | Bij elke grootte zeggen dat het zonder compressie is (slide 14) | Dit is zonder compressie; ik zeg dat een andere les uitlegt hoe dat kleiner kan | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C4.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md). Het werkblad heeft een rooster van 8 bij 8 en een van 7 bij 10 voor opdracht 1; ruitjespapier kan ook.
- Wisbordjes en stiften, briefjes voor het exit-ticket. Doel: bij elk controlemoment antwoordt iedereen (doel 1, 2 en 3).
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 7, mag thuis.
- Slide 4, 8, 10, 11, 13, 14 en 17 hangen aan het kliknummer en geven hetzelfde beeld bij vooruit, terug en direct naar de slide springen. De onderdelen staan in `components/`: `Pixelraster` (dient doel 1), `Kleurdiepte`, `Menglicht` en `Pixelbytes` (dienen doel 2), `Resolutie` en `Beeldgrootte` (dienen doel 3).
- Slide 17 gebruikt `VectorBitmap` (inzoomschuif; klik 0 tot en met 4 is ×1 tot en met ×16). Doel: vector en bitmap naast elkaar zetten en de afweging uitleggen. De pagina met dezelfde component staat op de website onder Zelf proberen. Bedien de schuifbalk in het venster dat de klas ziet.
- Er staat geen foutmelding in deze les; er is dus niets wat op oudere versies van Python anders is. Opdracht 7 gebruikt `%`, `range`, `len` en `def` uit D1.
- De kleuren in `Menglicht` (rood, groen en blauw licht op zwart) en `Pixelbytes` zijn de gegevens zelf. In `Kleurdiepte` en `Resolutie` zijn alleen de kleuren van de brand gebruikt.
- Feiten die kunnen veranderen: geen. Het rekenen is vast. De afspraak 1 MB is 1 000 000 bytes (SI) is een keuze van deze les; sommige programma's rekenen met 1024 (MiB).
