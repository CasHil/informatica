---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C4.5 Hoe een computer geluid opslaat"
info: Informatica havo/vwo, domein C Informatie, subdomein C4 Standaardrepresentaties.
layout: cover
---

# Hoe een computer geluid opslaat

Hoe maak je van een liedje een rij getallen?

<!--
Les C4.5. Vorige les: beeld, pixels en kleur (C4.4). Volgende les: compressie (C4.6); die komt in deze les niet voor.
Klaarleggen: wisbordjes en stiften, werkblad C4.5 (één per leerling), ruitjespapier, liniaal of potlood, exit-tickets.
Computers met Python (bijvoorbeeld Thonny) alleen voor opdracht 6, dat is huiswerk.
-->

---
clicks: 1
---

# Hoeveel bytes is dit plaatje?

20 × 10 pixels, met 3 bytes per pixel.

<Keuze :opties="['60', '200', '600', '30']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C4.4: bytes = pixels keer bytes per pixel. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Daarna klik ik: 20 keer 10 is 200 pixels, keer 3 is 600 bytes.
Wie 60 kiest, deelt door 10 of vergeet een stap. Wie 200 kiest, vergeet de bytes per pixel. Wie 30 kiest, telt 20 plus 10.
Tweede vraag mondeling, uit D1.8: "Welke getallen geeft range(0, 10, 4)?" (0, 4 en 8). Dat is straks lijst A: elke vier stappen een meting.
Vervolgvraag mondeling: "Vorige les zetten we een plaatje in getallen. Wat kun je nog meer meten? Wat zou je meten bij geluid?" Ze noemen het volume of de toonhoogte. Ik laat het open: dat gaan we uitzoeken.
-->

---

# Teken een golf na uit getallen

- Pak opdracht 1 op je werkblad
- Teken de lijsten A, B en C
- Welke tekening lijkt het meest op een golf?

<Timer :minuten="6" />

<!--
ONTDEKKEN (0:03 tot 0:09). Werkblad opdracht 1, in tweetallen. Op het werkblad staan drie lijsten metingen van dezelfde golf. Ze tekenen op ruitjespapier met tijd 0 tot 16 horizontaal en hoogte min 4 tot 4 verticaal. A: 5 metingen (elke 4 stappen), B: 9 metingen (elke 2), C: 17 metingen (elke stap). Verdeel het werk: één tekent A en B, de ander C, en ze vergelijken.
Ik loop rond en luister naar: "A is gewoon heen en weer", "C ziet eruit als een golf", "meer metingen is mooier", "wat is er tussen de punten?". Dat laatste is wat ik zoek.
Ik zeg nog niets over samples of hertz. Vragen die helpen: "Wat weet je niet over de golf tussen twee metingen?", "Hoeveel metingen heb je minstens nodig voor de golf?"
Na zes minuten, ook als niet iedereen klaar is, naar de volgende slide.
-->

---
clicks: 3
---

# Wat doen meer metingen met de lijn?

<Bemonster />

<!--
ONTDEKKEN (0:09 tot 0:12). Ik bedien de slide met klikken. Voor elke klik voorspelt de klas hoe de lijn eruit komt te zien.
Klik 0: de echte golf (de lichte lijn blijft staan). Klik 1: lijst A, elke 4 stappen, 5 metingen: een zigzag, de vorm van de golf is weg. Je telt nog wel twee golven. Klik 2: lijst B, elke 2 stappen, 9 metingen: je ziet een golf, maar met hoeken. Klik 3: lijst C, elke stap, 17 metingen: bijna de echte golf.
Waarop de klas let: waar de lijn de golf mist. Na klik 3 verklaart een leerling waarom A de golf niet teruggeeft.
Conclusie die de klas zelf zegt: hoe vaker je meet, hoe beter de lijn de golf volgt. En: tussen twee metingen weet je niets. Om de vorm van de golf goed te zien heb je al snel vier of meer metingen per golf nodig. Het minimum waarbij de toonhoogte nog klopt, komt op slide 13.
Let op: de hoogtes zijn afgerond op hele getallen. Dat is een tweede keuze, en die komt straks (bitdiepte).
-->

---
layout: statement
build: words
---

# Eén meting heet een <Marker>sample</Marker>

Geluid is een rij samples

<!--
ONTDEKKEN (0:12 tot 0:13, slide 5 en 6 samen). De ontdekking krijgt een naam: een sample is één meting van de hoogte van de geluidsgolf op één moment. Een geluidsbestand is een lange rij samples, elk een getal. Net als een plaatje een rij pixels is.
-->

---
layout: statement
build: words
---

# Samples per seconde heet <Marker>samplefrequentie</Marker>

44 100 Hz is 44 100 samples per seconde

<!--
De samplefrequentie is het aantal samples per seconde, uitgedrukt in hertz (Hz). 1 Hz is één per seconde. Een cd gebruikt 44 100 Hz: 44 100 metingen in elke seconde. Waarom precies dat getal, komt zo.
Hertz kennen ze van natuurkunde: trillingen per seconde. Hier telt het hoe vaak we meten.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Samplefrequentie en bitdiepte uitleggen
- De grootte van geluid uitrekenen
- Bepalen of je vaak genoeg meet

</Stagger>

<!--
DOELEN (0:13 tot 0:14). Ze volgen na het ontdekken: de leerlingen hebben de samples dan zelf gevonden.
Waarom dit ertoe doet: elk liedje, elk spraakbericht en elke film heeft geluid als rij getallen. Wie dat weet, snapt waarom opnames van een telefoon dof klinken, waarom een cd zoveel ruimte kost en waarom je niet altijd nauwkeuriger kunt meten.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Doel 1 controleren we op slide 8 en 10 en in het exit-ticket, doel 2 op slide 12, 15 en in het exit-ticket, doel 3 op slide 14 en in het exit-ticket.
-->

---
clicks: 1
---

# Hoeveel samples zijn er in 3 seconden?

Een opname heeft 100 samples per seconde.

<Keuze :opties="['103', '300', '33', '3 000']" :goed="1" />

<!--
CONTROLE 1 (0:14 tot 0:15). Doel 1. Wisbordjes, tegelijk omhoog. Daarna klikken: 100 per seconde, 3 seconden, dus 300 samples.
Wie 103 kiest, telt 100 en 3 op. Wie 33 kiest, deelt 100 door 3. Wie 3 000 kiest, rekent een nul te veel.
Minder dan 80% goed: terug naar slide 6 en samen rekenen: 1 seconde is 100, 2 seconden is 200, 3 seconden is 300. Het aantal samples is samplefrequentie keer het aantal seconden.
-->

---
clicks: 4
---

# Bitdiepte: het aantal bits per meting

<Bitdiepte />

<!--
UITLEG stap 2 (0:15 tot 0:18). Eén nieuw idee: elke meting is een getal, en dat getal past in een aantal bits: de bitdiepte. Met n bits zijn er 2 tot de macht n niveaus om een hoogte op af te ronden. Dit is dezelfde regel als bij de kleurdiepte vorige les. Voor elke klik voorspelt de klas hoe de trap eruit ziet.
Klik 1: 1 bit, 2 niveaus: alleen hoog of laag. Klik 2: 2 bits, 4 niveaus: een grove trap. Klik 3: 3 bits, 8 niveaus. Klik 4: 4 bits, 16 niveaus: de trap volgt de golf bijna. Een cd gebruikt 16 bits: 65 536 niveaus.
Hardop denken bij klik 2: "Twee bits geven vier codes. De hoogte van elke meting moet op een van vier plekken. Een meting ertussen wordt afgerond naar de dichtstbijzijnde. Dat afronden hoor je als ruis."
Waarop de klas let: hoe grof de trap is. Na klik 4 verklaart een leerling waarom meer bits een fijnere trap geven.
Niet in deze les: hoe hard het geluid is (de amplitude), signaal-ruisverhouding en dithering.
-->

---
clicks: 1
---

# Je zet de bitdiepte van 8 naar 16 bits

Wat verandert er dan?

<Keuze :opties="['Elke meting is fijner afgerond', 'Er zijn twee keer zoveel metingen per seconde', 'Het geluid wordt luider', 'Het geluid duurt langer']" :goed="0" />

<!--
CONTROLE 2 (0:18 tot 0:19). Doel 1, het tweede deel. Wisbordjes, tegelijk omhoog. Daarna klikken: meer bits per sample geeft meer niveaus, 65 536 in plaats van 256, dus een nauwkeuriger afronding.
Wie B kiest, haalt de bitdiepte door elkaar met de samplefrequentie: die gaat over hoe vaak je meet, de bitdiepte over hoe nauwkeurig elke meting is. Wie C kiest, denkt dat meer bits harder geluid is: het volume is de hoogte van de golf, de bitdiepte is de fijnheid van de trap. Wie D kiest, denkt aan de lengte: dat is het aantal seconden.
Minder dan 80% goed: terug naar slide 9, klik 2 en klik 4, en de klas zegt "meer bits, fijnere trap".
-->

---
clicks: 4
---

# Hoeveel bytes is een minuut cd-geluid?

<Geluidgrootte :frequentie="44100" :bytes="2" :kanalen="2" :seconden="60" />

<!--
VOORDOEN (0:19 tot 0:23). Een minuut geluid van een cd: 44 100 samples per seconde, 16 bits (2 bytes) per sample, stereo (2 kanalen: links en rechts), 60 seconden. Eerst voorspellen: "Ongeveer hoeveel megabyte? 1, 10 of 100?" Dan klikken en hardop denken.
Klik 1: "Eerst hoeveel samples in één seconde: 44 100."
Klik 2: "Elke sample is 16 bits. Dat is 2 bytes. Dus 44 100 keer 2 is 88 200 bytes per seconde, voor één kanaal."
Klik 3: "Stereo heeft twee kanalen, links en rechts. Dus keer 2: 176 400 bytes per seconde."
Klik 4: "Een minuut is 60 seconden. 176 400 keer 60 is 10 584 000 bytes. Ongeveer 10,6 megabyte."
Waarop de klas let: welke factor erbij komt per klik. Een leerling verklaart waarom het tweede kanaal de grootte verdubbelt.
Drie vragen die de klas meezegt: "Hoeveel samples per seconde? Hoeveel bytes per sample? Hoeveel kanalen, hoeveel seconden?" Alles keer elkaar. Ik reken zonder compressie. 1 MB is 1 000 000 bytes, net als vorige les.
-->

---
clicks: 1
---

# Hoeveel bytes is 10 seconden telefoongeluid?

8 000 samples per seconde, 1 byte per sample, 1 kanaal.

<Keuze :opties="['800 000', '8 080', '640 000', '80 000']" :goed="3" />

<!--
CONTROLE 3 (0:23 tot 0:24). Doel 2. Wisbordjes, tegelijk omhoog. Daarna klikken: 8 000 keer 1 keer 1 is 8 000 bytes per seconde, keer 10 is 80 000 bytes.
Wie 800 000 kiest, rekent een nul te veel. Wie 8 080 kiest, telt de seconden bij de bytes op. Wie 640 000 kiest, rekent met bits (8 000 keer 8 keer 10) in plaats van bytes.
Minder dan 80% goed: terug naar slide 11 en samen de vier factoren opschrijven voor dit voorbeeld.
-->

---
clicks: 4
---

# Wat gebeurt er bij te weinig samples?

<Alias />

<div v-click="4">

Meet meer dan twee keer zo vaak als de toon trilt. Anders hoor je een toon die er niet was.

</div>

<!--
UITLEG stap 4 (0:24 tot 0:27). Eén nieuw idee: meet je te weinig, dan klopt het geluid niet meer. Hier is een toon van 8 hertz (8 golven per seconde). Voor elke klik voorspelt de klas hoeveel golven je in de lijn ziet.
Klik 1: 32 samples per seconde: 4 per golf, de toon klopt. Klik 2: 20 samples per seconde: de golven zijn onregelmatig maar je ziet er nog 8. Klik 3: 12 samples per seconde: er lijken maar 4 golven. Klik 4: 10 samples per seconde: er lijken 2 golven. Een trager geluid dat er niet was.
Waarop de klas let: hoeveel golven ze zien. Na klik 4 verklaart een leerling waarom er een trager geluid lijkt te zijn.
Klik 2 laat zien dat meer dan twee samples per golf de toonhoogte nog goed houdt (2,5 per golf), ook al is de vorm ruw. Regel om te onthouden: meet meer dan twee keer per golf, dus meer dan twee keer de hoogste frequentie. Mensen horen tot ongeveer 20 000 Hz. Twee keer 20 000 is 40 000. Daarom is 44 100 Hz voor een cd genoeg: iets meer dan 40 000. Een telefoon meet 8 000 keer per seconde, dus alleen tonen tot 4 000 Hz komen goed mee. Daarom klinkt een telefoon dof.
Niet in deze les: de naam aliasing, het bewijs van de regel, filters voor het meten.
-->

---
clicks: 1
---

# Welke samplefrequentie is te weinig?

Je neemt een toon van 1 000 Hz op.

<Keuze :opties="['44 100 Hz', '8 000 Hz', '1 500 Hz', '100 000 Hz']" :goed="2" />

<!--
CONTROLE 4 (0:27 tot 0:28). Doel 3. Wisbordjes, tegelijk omhoog. Daarna klikken: je moet meer dan twee keer 1 000, dus meer dan 2 000 keer per seconde meten. 1 500 is minder dan 2 000: te weinig. De andere drie zijn genoeg.
Wie 44 100, 8 000 of 100 000 kiest, vergelijkt niet met 2 × 1 000 en pakt een getal dat bekend lijkt (cd, telefoon) of heel groot. Wie de regel niet kent, raadt.
Minder dan 80% goed: terug naar slide 13, klik 3 en klik 4, en de klas telt hoeveel samples er per golf zijn (12 gedeeld door 8 is 1,5).
-->

---
clicks: 1
---

# Samen: opdracht 2 op je werkblad

- a. 8 000 Hz, 1 byte, mono, 60 seconden
- b. 44 100 Hz, 2 bytes, mono, 10 seconden
- c. 22 050 Hz, 1 byte, stereo, 5 seconden

<div v-click>

**22 050 × 1 × 2 × 5 = 220 500 bytes**

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:28 tot 0:32). Werkblad opdracht 2.
2a (ik doe): "8 000 samples per seconde, 1 byte, 1 kanaal, 60 seconden. Alles keer elkaar: 8 000 keer 1 keer 1 keer 60 is 480 000 bytes." 2b (wij doen, in tweetallen): 44 100 keer 2 keer 1 keer 10 is 882 000 bytes. 2c (jij doet): alleen, wisbordje omhoog, dan klikken: 22 050 keer 1 keer 2 keer 5 is 220 500 bytes.
Wie 110 250 schrijft, vergeet het tweede kanaal. Wie 44 100 schrijft, vergeet de seconden. Wie 441 000 schrijft, rekent met 2 bytes in plaats van 1.
Minder dan 80% goed: nog één voorbeeld op het bord (11 025 Hz, 1 byte, stereo, 2 seconden: 44 100 bytes) en het zelfstandig werken beperken tot opdracht 2d, 3a en 4a (vwo 3b, 3c en 4b).
-->

---
clicks: 4
---

# Notenschrift of opname?

<NotenGolf />

<!--
VERBREDING (0:32 tot 0:34). Vorige les was een plaatje een raster van pixels of een beschrijving van vormen. Voor geluid bestaan beide ook. Voorspel eerst: "Welke van de twee kost de meeste bytes: een notenbalk met vier noten, of een opname van die vier noten?" Dan klikken.
Klik 0: notenschrift. Per noot staat hoe hoog en hoe lang, niet hoe het klinkt. Klik op Luister: dit is hoe een computer de beschrijving afspeelt. Klik 1: de golf die de noten maken; de hoogste noot trilt twee keer zo snel als de laagste. Klik 2: een opname meet die golf, elke stip is een sample; een echte opname meet 44 100 keer per seconde.
Klik 3: wat elk bewaart en kwijtraakt. Een leerling verklaart: kun je uit het notenschrift horen wie speelt? Kun je uit de opname zo de noten lezen? Klik 4: het notenschrift is 8 gegevens, de opname 220 500 bytes.
CONTROLE 6 op het wisbordje: "Kun je een blaffende hond opslaan als notenschrift, ja of nee?" (Nee: notenschrift bewaart losse noten, een opname meet elke golf.) Wie ja schrijft, vraag ik: "Welke noot op de balk is een blaf?"
Niet in deze les: noten leren lezen, MIDI, compressie (volgende les).
Loopt de les uit: sla deze slide over en geef opdracht 7 als huiswerk.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 2d, 3a, 4a, 4b, 5a
- Vwo: 3b, 3c, 4d, 5b tot en met 5d
- Eerst twee minuten zonder hulp
- Vast? Hint, dan buur, dan docent

Thuis havo: 3d, 4e, 5b, 5e, 5f, 6. Thuis vwo: 2e, 4b, 4c, 4e, 5e, 5f, 6.

Klaar? Opdracht 7.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:44). Begin pas als controle 5 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (huiswerk staat op de dia) en klaar (begin aan het huiswerk, of maak opdracht 7).
Controle 4 fout: werk eerst met mij aan 5a (vwo 5b). Controle 5 fout: 4a (vwo 4b).
Ik loop rond en kijk eerst bij de leerlingen die bij de wisbordjes twijfelden. Ik vraag "Wat is je volgende stap?" of "Hoe controleer je dat?". Wat ik veel zie: een factor vergeten (vooral het tweede kanaal), bytes en bits door elkaar, en 44 100 verkeerd opschrijven.
Opdracht 6 (Python) is huiswerk. Computer opstarten kost te veel van deze tien minuten.
-->

---

# Laat zien wat je meeneemt

1. Wat is de samplefrequentie?
2. Wat doet een hogere bitdiepte?
3. Wat gebeurt er bij te weinig samples?
4. Hoeveel bytes is 3 seconden mono, 8 000 Hz, 1 byte?
5. Wat snap je nog niet?

<!--
EXIT-TICKET (0:44 tot 0:48). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: het aantal samples (metingen) per seconde, in hertz; elke meting wordt fijner afgerond (meer niveaus, 2 tot de macht n); het geluid klopt niet meer, je hoort tonen die er niet waren (of: dof, of te langzaam); 8 000 keer 3 is 24 000 bytes.
Vraag 1 en 2 zijn doel 1, vraag 3 is doel 3, vraag 4 is doel 2. Na de les noteer ik per vraag het percentage goed en fout. Is minder dan 80% goed bij vraag 4, dan reken ik aan het begin van de volgende les een som met vier factoren op het bord uit, terwijl de leerlingen de ophaalvraag maken.
-->

---
layout: end
---

# Hoe past dan een liedje op je telefoon?

Een minuut cd-geluid is 10,6 MB

<!--
AFSLUITING (0:48 tot 0:50). Vooruitblik. Een minuut cd-geluid is ruim 10 MB; een liedje van vier minuten is dus ruim 40 MB. Maar een liedje op je telefoon is vaak 4 of 5 MB. Vraag: "Hoe kan dat?" Ik laat een paar gokken horen zonder commentaar. De volgende les gaat over compressie (C4.6); ik leg het hier niet uit.
-->
