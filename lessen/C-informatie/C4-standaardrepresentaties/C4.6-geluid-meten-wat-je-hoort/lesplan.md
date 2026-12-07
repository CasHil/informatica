# Lesplan C4.6: Geluid, meten wat je hoort

| | |
| --- | --- |
| **Code** | C4.6 |
| **Domein** | C Informatie, subdomein C4 Standaardrepresentaties |
| **Eindtermen** | C4 (standaardrepresentaties van getallen en media gebruiken en aan elkaar relateren) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C4.5 Beeld: pixels en kleur |
| **Volgende les** | C4.7 Compressie: kleiner zonder verlies, en met |
| **Voorkennis** | bit, byte en `2 ** n` niveaus in n bits (C4.1), de grootte van een plaatje als pixels keer bytes per pixel en kleurdiepte (C4.5), `round` en `range` met stap (D1) |

Aansluiting op de buren: C4.5 heeft de grootteformule van een plaatje (breedte keer hoogte keer bytes per pixel) en "bits per pixel geeft 2 tot de macht n kleuren" laten zien, en "meer pixels, scherper plaatje". Die ideeën gebruik ik hier opnieuw: samplefrequentie is voor geluid wat resolutie is voor een plaatje, bitdiepte is wat kleurdiepte is. De ophaalvraag is dezelfde som als opdracht 2c van C4.5. Het exit-ticket van C4.5 (vraag 4) bepaalt hoe ik begin, zie "Voorkennis activeren". Hoe een mp3 kleiner wordt, leg ik niet uit: de slotvraag ("hoe past dan een liedje op je telefoon?") wordt in C4.7 (slide 16 daar) beantwoord, en C4.7 gebruikt de cd-getallen van deze les (44 100 Hz, 16 bits, twee kanalen). De grootte die we uitrekenen is die van geluid zonder compressie.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. uitleggen wat een sample, de samplefrequentie en de bitdiepte zijn en wat ze met het geluid doen;
2. de grootte van een ongecomprimeerd geluidsbestand uitrekenen uit samplefrequentie, bytes per sample, kanalen en seconden;
3. uitleggen wat er gebeurt als je te weinig samples neemt, en de regel gebruiken dat je meer dan twee keer de hoogste frequentie moet meten.

Waarom dit ertoe doet: elk liedje, spraakbericht en filmgeluid is een rij getallen. Wie dat weet, snapt waarom een telefoon dof klinkt, waarom een cd zoveel ruimte kost en waarom nauwkeuriger meten altijd iets kost.

De doelen komen op slide 7, na het ontdekken. Dat is een bewuste keuze: de leerlingen vinden zelf dat je vaak genoeg moet meten, daarna krijgt het een naam (sample, samplefrequentie) en zeg ik wat ze ermee gaan kunnen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de grootte van een plaatje, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5, 6 | Geeft de opdracht, laat voorspellen, klikt lijst A, B en C | Tekent drie lijsten metingen, voorspelt |
| 0:13 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Controle 1 | 8 | Wisbordvraag over samples in 3 seconden | Schrijft een letter |
| 0:15 | Uitleg stap 2 en controle 2 | 9, 10 | Laat de trap met 1, 2, 3 en 4 bits zien | Voorspelt, schrijft een letter |
| 0:19 | Uitleg stap 3, voordoen en controle 3 | 11, 12 | Rekent een minuut cd-geluid uit | Voorspelt, zegt de vragen mee, schrijft een letter |
| 0:24 | Uitleg stap 4 en controle 4 | 13, 14 | Laat zien wat te weinig samples doen | Voorspelt het aantal golven, schrijft een letter |
| 0:28 | Begeleide inoefening en controle 5 | 15 | 2a op het bord, 2b in tweetallen, 2c op wisbordje | Werkblad opdracht 2 |
| 0:32 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:44 | Afsluiting | 17, 18 | Exit-ticket, open vraag aan het eind | Vult briefje in |

De tijden tellen op tot 50 minuten: 3 + 10 + 1 + 1 + 4 + 5 + 4 + 4 + 12 + 4 + 2 = 50 (voorkennis 3, ontdekken 10, doelen 1, controle 1 in 1, stap 2 met controle in 4, stap 3 met controle in 5, stap 4 met controle in 4, begeleid in 4, zelfstandig in 12, exit-ticket in 4, afsluiting in 2). Het is een volle les met vier ideeën (sample en frequentie, bitdiepte, grootte, te weinig samples); het tempo is hoog tussen slide 9 en slide 14.

Loopt de les uit: sla slide 13 en 14 over (te weinig samples) en geef opdracht 6a en 6b als huiswerk (de regel "meer dan twee keer de frequentie" leg je dan in één zin uit op het bord); kort het zelfstandig werken in tot opdracht 3a, 4a en 5a. Controle 1, 2, 3 en 5 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C4.5: hoeveel bytes is een plaatje van 20 bij 10 pixels met 3 bytes per pixel? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (600), want 20 keer 10 keer 3.
- Wie A (60) kiest, deelt door 10 of vergeet een stap.
- Wie B (200) kiest, vergeet de bytes per pixel.
- Wie D (30) kiest, telt 20 en 10 op.
- Vooraf: waren er bij het exit-ticket van C4.5 veel fouten bij vraag 4 (50 × 20 pixels, 3 bytes: 3 000)? Dan reken ik die som terwijl de leerlingen schrijven op het bord uit (1 minuut, binnen deze 3 minuten): pixels eerst, dan keer 3.
- Vervolgvraag, mondeling: "Vorige les zetten we een plaatje in getallen. Wat zou je meten als je geluid in getallen wilt zetten?" Ik laat het open.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5, 6 | Geluid is een rij metingen (samples) en hoe vaker per seconde je meet (samplefrequentie, Hz), hoe beter de golf terugkomt (zelf ontdekt) | Nog geen bitdiepte, nog geen bestandsgrootte |
| 1 | 9, 10 | Bitdiepte: n bits geven 2 tot de macht n niveaus om elke meting op af te ronden | Geen volume of amplitude, geen ruis- of dithertheorie |
| 2 | 11, 12 | Grootte is samples per seconde keer bytes per sample keer kanalen keer seconden | Geen compressie, geen bestandsformaten als wav of mp3 |
| 3 | 13, 14 | Te weinig samples geven een geluid dat er niet was; meet meer dan twee keer de hoogste frequentie | De naam aliasing, filters voor het meten, het bewijs van de regel |

Bewust niet in deze les: wat geluid fysiek is (luchtdruk, microfoon), amplitude en volume, de Fourier-ontleding, het woord Nyquist, mp3 en andere compressie, en bestandskoppen. In de les zeg ik "een golf" en "een toon van 8 hertz"; de leerlingen kennen hertz waarschijnlijk al van natuurkunde als trillingen per seconde; anders zeg ik dat op slide 6 (aanname: dat is niet zeker, het hangt af van het curriculum van de school).

**Ontdekken (slide 3 tot en met 6, 10 minuten).**

1. Slide 3 (6 minuten). Tweetallen, werkblad opdracht 1. Drie lijsten van dezelfde golf: A heeft 5 metingen, B heeft 9, C heeft 17. Ze tekenen de punten en verbinden ze. Ze verdelen het werk: één tekent A en B, de ander C. Ik loop rond en luister naar: "A is een zigzag", "C is mooi", "wat zit er tussen twee punten?".
2. Slide 4 (3 minuten). Vóór elke klik voorspelt de klas hoe de lijn wordt. Klik 0: de echte golf. Klik 1: A, de golf is weg. Klik 2: B, een golf met hoeken. Klik 3: C, bijna de echte golf.
3. Slide 5 en 6 (1 minuut samen). De namen: sample (één meting) en samplefrequentie (samples per seconde, in hertz).

Ik zeg tot slide 5 niets over samples of hertz. Vragen die helpen: "Wat weet je niet over de golf tussen twee metingen?", "Hoeveel metingen heb je minstens per golf nodig?"

## Voordoen (hardop denken)

**Slide 11, 4 minuten.** De grootte van een minuut cd-geluid: 44 100 samples per seconde, 16 bits per sample, stereo, 60 seconden. Eén klik per factor. Ik zeg elke keer dezelfde drie vragen: "Hoeveel samples per seconde? Hoeveel bytes per sample? Hoeveel kanalen en seconden?" Voor ik klik voorspelt de klas hoeveel megabyte het ongeveer is: 1, 10 of 100.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst het aantal samples in één seconde: 44 100." |
| 2 | "Elke sample is 16 bits. Dat is 2 bytes. Dus 44 100 keer 2 is 88 200 bytes per seconde. Voor één kanaal." |
| 3 | "Stereo heeft twee kanalen, links en rechts. Dus nog keer 2: 176 400 bytes per seconde." |
| 4 | "Een minuut is 60 seconden. 176 400 keer 60 is 10 584 000 bytes. Ongeveer 10,6 megabyte." |

Daarna vraag ik: "Wat gebeurt er met de grootte als ik naar mono ga?" Ze zeggen: de helft, want er is één kanaal in plaats van twee. En: "Een liedje van vier minuten?" Ruim 42 MB. Die vraag blijf ik aan het eind van de les open laten.

**Slide 9, 3 minuten, geen voordoen maar voorspellen.** Elke klik voegt een bit toe: de klas zegt voor de klik hoeveel niveaus het worden. Bij klik 2: "Twee bits geven vier codes. De hoogte van elke meting moet op een van vier plekken. Een meting ertussen wordt afgerond naar de dichtstbijzijnde. Daardoor wordt de golf een trap."

**Slide 13, 3 minuten.** Voorspel: "Hoeveel golven zie je in de lijn?" Bij klik 3 (12 samples per seconde) zien ze 4 in plaats van 8. Hardop denken: "Bij 12 samples per seconde en een toon van 8 trillingen zijn er maar anderhalf sample per golf. De lijn springt van de ene golf naar de volgende en verzint een traag geluid. Dat geluid was er niet. Meet je meer dan twee keer per golf, dan kan dat niet gebeuren." Bij klik 2 (20 samples per seconde, 2,5 per golf) zeg ik erbij dat de toonhoogte nog klopt maar de vorm ruw is: meer dan twee per golf is het minimum voor de toon, voor een mooie vorm heb je meer nodig (dat zagen ze bij slide 4).

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Hoeveel samples zijn er in 3 seconden bij 100 samples per seconde? | B (300) | 1 | Terug naar slide 6: samen 100, 200, 300; samples is frequentie keer seconden |
| 2 | 10 | Wat verandert er als de bitdiepte van 8 naar 16 bits gaat? | A (elke meting is fijner afgerond) | 1 | Terug naar slide 9, klik 2 en klik 4: de klas zegt "meer bits, fijnere trap" |
| 3 | 12 | Hoeveel bytes is 10 seconden telefoongeluid (8 000 Hz, 1 byte, mono)? | D (80 000) | 2 | Terug naar slide 11: de klas schrijft de vier factoren op voor dit voorbeeld |
| 4 | 14 | Welke samplefrequentie is te weinig voor een toon van 1 000 Hz? | C (1 500 Hz) | 3 | Terug naar slide 13, klik 3 en 4: de klas telt samples per golf (12 gedeeld door 8) |
| 5 | 15 | 22 050 Hz, 1 byte, stereo, 5 seconden: hoeveel bytes? (wisbordje, schrijven) | 220 500 | 2 | Nog één voorbeeld op het bord (11 025 Hz, 1 byte, stereo, 2 seconden is 44 100); zelfstandig werken beperken tot opdracht 3a, 4a en 5a |

**Begeleide inoefening (slide 15, 4 minuten), werkblad opdracht 2.**

- 2a (8 000 Hz, 1 byte, mono, 60 seconden, ik doe): "Vier factoren: 8 000 keer 1 keer 1 keer 60 is 480 000 bytes."
- 2b (44 100 Hz, 2 bytes, mono, 10 seconden, wij doen): in tweetallen. 44 100 keer 2 keer 1 keer 10 is 882 000 bytes.
- 2c (22 050 Hz, 1 byte, stereo, 5 seconden, jij doet): alleen. 22 050 keer 1 keer 2 keer 5 is 220 500 bytes. Daarna op het wisbordje; klik op de slide voor het antwoord.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (103): de leerling telt op in plaats van te vermenigvuldigen. Antwoord C (33): 100 gedeeld door 3. Antwoord D (3 000): een nul te veel.
- Moment 2, antwoord B (twee keer zoveel metingen): de leerling haalt de bitdiepte door elkaar met de samplefrequentie. Antwoord C (luider): de leerling denkt dat meer bits meer volume geeft. Antwoord D (het duurt langer): de leerling denkt aan de seconden.
- Moment 3, antwoord A (800 000): een nul te veel. Antwoord B (8 080): seconden bij de bytes opgeteld. Antwoord C (640 000): met bits gerekend in plaats van bytes.
- Moment 4, antwoord A (44 100) of D (100 000): de leerling kiest een bekend of heel groot getal en vergelijkt niet met 2 000, of raadt. Antwoord B (8 000): hij pakt het getal van de telefoon zonder met 2 keer 1 000 te vergelijken.
- Moment 5, antwoord 110 250: het tweede kanaal vergeten. Antwoord 44 100: de seconden vergeten. Antwoord 441 000: 2 bytes in plaats van 1 gebruikt.

## Zelfstandig werken

**Slide 16, 12 minuten.** Alleen starten als moment 5 goed ging. Anders eerst 2c klassikaal en iedereen doet alleen opdracht 3a, 4a en 5a.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 3a | Samples in een minuut (1,5 minuut) | in de les | overslaan |
| 3b | Tijd tussen twee samples (vwo, 1,5 minuut) | geen | in de les |
| 4a | Niveaus bij 1, 2, 8 en 16 bits (1,5 minuut) | in de les | in de les |
| 4b | Bits voor 1000 niveaus (vwo, 2 minuten) | geen | in de les |
| 4c | Noor en Daan, 4 of 16 bits (havo) | huiswerk | geen |
| 5a | Spraakbericht van 2 minuten (havo, 2 minuten) | in de les | overslaan |
| 5b | Een liedje van 3 minuten op cd (3 minuten) | in de les | in de les |
| 5c | Studioopname van een uur (vwo) | geen | huiswerk |
| 5d | Hoeveel minuten passen in 1 GB (vwo, 3 minuten) | geen | in de les |
| 5e | Mono in plaats van stereo | huiswerk | huiswerk |
| 6a | Hoe vaak meten voor een toon van 500 Hz (havo, 2 minuten) | in de les | overslaan |
| 6b | Waarom 44 100 Hz | huiswerk | huiswerk |
| 6c | Toon van 900 Hz bij 1 000 samples (vwo) | geen | huiswerk |
| 6d | Telefoongeluid is dof | huiswerk | huiswerk |
| 7 | Python: functie, lijst C maken, vwo ook afronden (computer starten kost zelf al twee minuten) | huiswerk | huiswerk |

Haalbaarheid in de les: havo doet 3a, 4a, 5a, 5b en 6a: 1,5 + 1,5 + 2 + 3 + 2 = 10 minuten, met 2 minuten ruimte voor de rekenmachine of een vraag. Vwo doet 3b, 4a, 4b, 5b en 5d: 1,5 + 1,5 + 2 + 3 + 3 = 11 minuten; ik zeg bij 5d "begin eraan, afmaken is huiswerk".

Huiswerk: havo ongeveer 20 minuten (4c, 5e, 6b, 6d, opdracht 7a en 7b), vwo ongeveer 30 minuten (5c, 5e, 6b, 6c, 6d, 5d afmaken en opdracht 7).

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: een factor vergeten (vooral het tweede kanaal), bytes en bits door elkaar, en de samplefrequentie en de bitdiepte verwisselen.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vijf vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat is de samplefrequentie? (doel 1; antwoord: het aantal samples per seconde, in hertz)
2. Wat doet een hogere bitdiepte? (doel 1; antwoord: elke meting wordt fijner afgerond, meer niveaus)
3. Wat gebeurt er bij te weinig samples? (doel 3; antwoord: het geluid klopt niet meer, je krijgt een geluid dat er niet was)
4. Hoeveel bytes is 3 seconden mono, 8 000 Hz, 1 byte per sample? (doel 2; antwoord: 24 000)
5. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 4. Bij veel foute antwoorden op vraag 4 krijgen die leerlingen één extra rekenvoorbeeld als huiswerk (de volgende les, C4.7, begint met een andere ophaalvraag).

**Slide 18, 2 minuten.** Een open vraag, de brug naar C4.7: een minuut cd-geluid is ruim 10 MB, een liedje op je telefoon is vaak 4 of 5 MB. Hoe kan dat? Ik laat een paar gokken horen zonder commentaar. De volgende les, C4.7 (compressie), neemt de vraag op; ik leg het hier niet uit.

## Differentiatie havo/vwo

- **Havo:** samples tellen, het aantal niveaus uitrekenen met 2 tot de macht n, de grootte van geluid uitrekenen met de vier factoren en de regel "meer dan twee keer de frequentie" toepassen (opdracht 3a, 4a, 5a, 5b en 6a).
- **Vwo:** daarnaast de tijd tussen twee samples (3b), uitrekenen hoeveel bits voor een aantal niveaus (4b), tijd in opslag uitrekenen (5d) en uitleggen welke valse toon je krijgt bij te weinig samples (6c, huiswerk). Wie de formule `afronden` in Python schrijft (7c) rekent zelf de trap uit die op slide 9 stond.
- **Sneller klaar (beide):** opdracht 7 als de computer er al staat.
- **Meer steun nodig:** bij opdracht 2 en 5 staat de formule als hulpkader op het werkblad. Wie vastloopt, schrijft de vier getallen onder elkaar en vermenigvuldigt ze twee aan twee.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Samplefrequentie en bitdiepte zijn hetzelfde | Antwoord B bij moment 2: "twee keer zoveel metingen" | Slide 4 (hoe vaak meten) en slide 9 (hoe fijn afronden) naast elkaar: tijdrichting tegenover hoogterichting |
| Meer bits is harder geluid | Antwoord C bij moment 2 | Slide 9: de golf blijft even hoog, alleen de trap wordt fijner |
| Digitaal geluid is gewoon de echte golf | Verbaasd bij slide 4 klik 1 | Slide 4: alles tussen twee metingen is geraden |
| Te weinig samples betekent alleen minder mooi | Antwoord bij exit-vraag 3: "iets minder scherp" | Slide 13, klik 3 en 4: er komt een geluid dat er niet was |
| De samplefrequentie kies je zonder naar de toon te kijken | Antwoord A, B of D bij moment 4 | Slide 13: samples per golf tellen, niet het aantal samples per seconde |
| De samplefrequentie is de hoogste toon | "44 100 Hz is de hoogste toon" | Slide 13: de hoogste toon is minder dan de helft van de samplefrequentie |
| Stereo is twee keer zo goed | "Stereo klinkt beter dus is het hoger" | Slide 11: een kanaal erbij is alleen een factor 2 in de grootte |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C4.6` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md). Opdracht 1 vraagt ruitjespapier en een liniaal of potlood.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 7, mag thuis. Opdracht 7 gebruikt `import math`, `math.sin`, `round`, `range` met een stap en `def`.
- Slide 4, 9, 11 en 13 hangen aan het kliknummer en geven hetzelfde beeld bij vooruit, terug en direct naar de slide springen. De onderdelen staan in `components/`: `Bemonster`, `Bitdiepte`, `Geluidgrootte` en `Alias`.
- Er staat geen foutmelding in deze les; er is dus niets wat op oudere versies van Python anders is.
- Feiten die kunnen veranderen, met bron en jaar:
  - Een cd gebruikt 44 100 Hz, 16 bits en twee kanalen (de standaard die Philips en Sony begin jaren tachtig vastlegden, "Red Book"); nakijken: het jaartal en de naam van de standaard, in de les noem ik alleen de getallen.
  - Mensen horen tot ongeveer 20 000 Hz; dat is een grens voor jonge, gezonde oren en wordt met de leeftijd lager. Nakijken: bron, bijvoorbeeld een natuurkundeboek of een nationale gezondheidsinstantie.
  - Een gewone telefoonverbinding meet 8 000 keer per seconde met 8 bits; de goed doorgegeven tonen liggen ruwweg tussen 300 en 3 400 Hz. Nakijken: de exacte getallen verschillen per standaard (smalband, breedband).
  - 1 MB is 1 000 000 bytes (SI), dezelfde afspraak als in C4.5; sommige programma's rekenen met 1024.
- De kleuren in de onderdelen zijn de kleuren van de brand; ze zijn alleen onderscheid tussen de golf (zacht) en de metingen (donker, met zonnebloem punten).
