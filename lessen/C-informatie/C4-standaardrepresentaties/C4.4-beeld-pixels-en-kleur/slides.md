---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C4.4 Hoe een computer beeld opslaat: pixels en kleur"
info: Informatica havo/vwo, domein C Informatie, subdomein C4 Standaardrepresentaties.
layout: cover
---

# Een plaatje is een rij getallen

Pixels en kleur

<!--
Les C4.4. Vorige les: negatieve getallen en kommagetallen (C4.3). Volgende les: geluid, meten wat je hoort (C4.5).
Klaarleggen: wisbordjes en stiften, werkblad C4.4 (één per leerling) en ruitjespapier of het raster op het werkblad, exit-tickets.
-->

---
clicks: 1
---

# Hoeveel verschillende codes passen in 3 bits?

Schrijf de letter op je wisbordje.

<Keuze :opties="['6', '8', '9', '3']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C4.1: n bits geven 2 tot de macht n codes. Iedereen schrijft, op mijn teken tegelijk omhoog. Daarna klikken: 2 ** 3 is 8.
Wie 6 kiest, rekent 3 keer 2. Wie 9 kiest, rekent 3 keer 3. Wie 3 kiest, telt de bits in plaats van de codes.
Tweede vraag mondeling, uit C3.1: "Je zet gegevens in een andere vorm. Wat kan er dan verloren gaan?" (gegevens die in de nieuwe vorm niet meer staan). Ik kom hier straks op terug bij de breedte.
Vervolgvraag mondeling: "Getallen kunnen we in bits zetten. Wat denk je dat we nog meer in nummers kunnen zetten?" Ze noemen een plaatje of een foto. Dit getal 8 hebben ze straks nodig bij de kleuren.
-->

---

# Welk plaatje zit in deze bits?

- Elk vakje is zwart (1) of wit (0)
- Teken de bits op ruitjespapier
- Probeer eerst breedte 8

<Timer :minuten="4" />

<!--
ONTDEKKEN (0:03 tot 0:07). Werkblad opdracht 1, in tweetallen. Op het werkblad staat één rij van 64 bits: 0011110001000010101001011000000110100101100110010100001000111100. Ze tekenen vakje voor vakje, rij na rij, met breedte 8. Een 1 wordt zwart.
Daarna dezelfde bits met breedte 7 (opdracht 1c). Ik zeg nog niets over pixels.
Ik loop rond en luister naar: "het wordt een gezichtje", "bij 7 klopt het niet meer", "hoe weet je hoe breed het is?". Dat laatste zinnetje is wat ik zoek.
Vragen die helpen: "Hoeveel bits heb je per rij nodig?", "Wat gebeurt er als iemand je de bits geeft zonder de breedte?"
Na vier minuten, ook als niet iedereen klaar is, naar de volgende slide.
-->

---
clicks: 4
---

# Dezelfde bits, andere breedte

<Pixelraster />

<!--
ONTDEKKEN (0:07 tot 0:10). Ik bedien de slide met klikken en vraag voor elke klik om een voorspelling.
Klik 0: alleen de rij van 64 bits. "Zie je hier een plaatje?" Nee.
Klik 1: de bits in rijen van 8. Klik 2: een 1 is donker, een 0 is licht: een gezichtje. Voorspel eerst: "Wat gebeurt er met breedte 7?"
Klik 3: breedte 7: het plaatje is scheef en klopt niet. Klik 4: breedte 9: ook scheef, anders scheef.
Waarop de klas let: waar de rijen scheef gaan lopen. Na klik 4 verklaart een leerling waarom dezelfde bits een ander plaatje geven.
Conclusie die de klas zelf zegt: de bits alleen zijn niet genoeg, je moet ook de breedte weten. In een bestand met een plaatje staat dus ook de breedte.
-->

---
layout: statement
build: words
---

# Elk vakje heet een <Marker>pixel</Marker>

Bits en een breedte

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking krijgt een naam: een pixel is één vakje van het plaatje, het hele rooster heet een bitmap. Een plaatje is een rij getallen plus de breedte.
Voor zwart-wit is één bit per pixel genoeg. Dat is het kleinste plaatje dat bestaat. Straks: wat als je meer dan twee kleuren wilt?
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Berekenen: de hoogte uit bits en breedte
- Bepalen: tinten bij n bits per pixel
- Uitrekenen: de bytes van een plaatje

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Ze volgen na het ontdekken: de leerlingen hebben pixel en breedte dan zelf gevonden.
Waarom dit ertoe doet: elk plaatje, elke foto en elk scherm is uiteindelijk een rij getallen. Wie dat weet, snapt waarom een foto van je telefoon zoveel ruimte kost, en waarom je scherm kleuren kan mengen.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Doel 1 controleren we op slide 7 en in het exit-ticket, doel 2 op slide 9 en 12, doel 3 op slide 15, 16 en in het exit-ticket.
-->

---
clicks: 1
---

# Hoe hoog is dit plaatje?

Zwart-wit, 48 bits, breed 8 pixels. Schrijf de letter op je wisbordje.

<Keuze :opties="['6', '8', '5', '40']" :goed="0" />

<!--
CONTROLE 1 (0:12 tot 0:13). Doel 1. Wisbordjes, tegelijk omhoog. Daarna klikken: 48 gedeeld door 8 is 6 rijen.
Wie 8 kiest, denkt dat het plaatje altijd even hoog als breed is (vierkant). Wie 5 kiest, rekent 48 min 8 min 8 of kapt af. Wie 40 kiest, trekt de breedte af in plaats van te delen.
Minder dan 80% goed: terug naar slide 4, klik 1: tel op het bord hoeveel rijen van 8 er in 64 bits passen, daarna in 48 bits.
-->

---
clicks: 5
---

# Wat gebeurt er met meer bits per pixel?

<Kleurdiepte />

<!--
UITLEG stap 2 (0:13 tot 0:16). Eén nieuw idee: het aantal bits per pixel bepaalt het aantal tinten (de kleurdiepte). Dit is dezelfde bol, steeds met meer bits per pixel. Voor elke klik voorspelt de klas: "Hoeveel tinten past er in 2 bits? Wat verandert er aan de bol?"
Klik 1: 1 bit, 2 tinten: licht en donker, zoals het gezichtje. Klik 2: 2 bits, 4 tinten: je ziet ringen. Klik 3: 3 bits, 8 tinten. Klik 4: 4 bits, 16 tinten: bijna glad. Klik 5: 8 bits, 256 tinten: je ziet geen stappen meer.
Hardop denken bij klik 2: "Twee bits geven twee tot de macht twee is vier codes. Dus vier tinten. De bol heeft meer tinten nodig dan er zijn, dus de computer rondt af: ringen."
Waarop de klas let: de ringen in de bol. Na klik 5 verklaart een leerling waarom meer bits de trap fijner maken.
Niet in deze les: kleuren in plaats van tinten. Dat is de volgende stap. Ook niet: kleurenpaletten (vwo, opdracht 6).
-->

---
clicks: 1
---

# Hoeveel tinten geven 4 bits per pixel?

Schrijf de letter op je wisbordje.

<Keuze :opties="['4', '8', '16', '64']" :goed="2" />

<!--
CONTROLE 2 (0:16 tot 0:17). Doel 2, het eerste deel. Wisbordjes, tegelijk omhoog. Daarna klikken: 2 ** 4 is 16.
Wie 4 kiest, telt de bits in plaats van de tinten. Wie 8 kiest, rekent 4 keer 2. Wie 64 kiest, rekent 4 tot de macht 3 of 4 keer 16.
Minder dan 80% goed: terug naar slide 8, klik 4. De klas telt de tinten bij 1, 2, 3 en 4 bits en zegt: elke bit erbij verdubbelt het aantal tinten.
-->

---
clicks: 4
---

# Wat geeft rood plus groen licht?

<Menglicht />

<!--
UITLEG stap 3 (0:17 tot 0:20). Eén nieuw idee: een scherm maakt elke kleur van drie lampjes: rood, groen en blauw (RGB). Eerst voorspellen: "Wat is rood licht plus groen licht? Denk niet aan verf."
Veel leerlingen zeggen bruin, want zo werkt verf. Licht werkt andersom: hoe meer licht, hoe lichter.
Klik 1: rood licht. Klik 2: groen erbij: waar ze overlappen is het geel. Klik 3: ook blauw: cyaan (groen en blauw), magenta (rood en blauw), in het midden wit. Klik 4: de namen. Geen licht is zwart.
Hardop denken: "Eén lampje per kleur. Hoe sterker het lampje, hoe meer van die kleur. Alle drie vol aan geeft wit, alle drie uit geeft zwart."
Waarop de klas let: waar de lichtvlakken over elkaar vallen. Na klik 4 verklaart een leerling waarom rood en groen samen geel geven.
Niet in deze les: waarom je oog juist drie soorten heeft, en mengen met verf.
-->

---
clicks: 5
---

# Eén pixel is drie bytes

<Pixelbytes />

<!--
UITLEG stap 3 (0:20 tot 0:22). Eén nieuw idee: elk lampje krijgt een byte, van 0 (uit) tot 255 (vol). Dat is dezelfde kleurcode #RRGGBB als in C4.2.
Voorspel per klik: "Welke drie getallen horen bij deze kleur?" Klik 1: rood (255, 0, 0). Klik 2: geel: rood en groen vol, blauw uit (255, 255, 0). Klik 3: zonnebloem (242, 183, 5), een mengsel. Klik 4: grijs (128, 128, 128): alle drie gelijk is altijd grijs. Klik 5: 256 keer 256 keer 256 is 16 777 216 kleuren.
Waarop de klas let: welk van de drie getallen bij welk lampje hoort. Een leerling verklaart waarom (128, 128, 128) grijs is.
Verbinding: dit zijn dezelfde drie bytes als de kleurcode #RRGGBB uit C4.2.
Drie bytes zijn 24 bits per pixel. Dat getal gebruiken we straks om de grootte uit te rekenen.
-->

---
clicks: 1
---

# Welke kleur is (200, 200, 200)?

Rood, groen en blauw. Schrijf de letter op je wisbordje.

<Keuze :opties="['Wit', 'Geel', 'Lichtblauw', 'Lichtgrijs']" :goed="3" />

<!--
CONTROLE 3 (0:22 tot 0:23). Doel 2, het tweede deel. Wisbordjes, tegelijk omhoog. Daarna klikken: alle drie gelijk is grijs, en 200 van de 255 is vrij licht.
Wie wit kiest, denkt dat 200 al het maximum is: wit is (255, 255, 255). Wie geel kiest, denkt dat rood en groen samen altijd geel geven: dan moet blauw 0 zijn. Wie lichtblauw kiest, kijkt niet naar de drie getallen of denkt aan de som.
Minder dan 80% goed: terug naar slide 11, klik 4 (128, 128, 128), de klas zegt zelf wat er klopt als alle getallen gelijk zijn.
-->

---
clicks: 4
---

# Meer pixels geven een scherper plaatje

<Resolutie />

<!--
UITLEG stap 4 (0:23 tot 0:25). Eén nieuw idee: de resolutie is het aantal pixels in de breedte en de hoogte. Eerst voorspellen: "Hoeveel pixels heeft 8 bij 8? Wat denk je dat 16 bij 16 doet?"
Klik 0: 4 bij 4, je ziet niets. Klik 1: 8 bij 8, dit is precies het gezichtje van de ontdekking. Klik 2: 16 bij 16. Klik 3: 32 bij 32. Klik 4: 64 bij 64, nu zie je het gezicht goed.
Elke keer verdubbelen breedte en hoogte, dus het aantal pixels wordt vier keer zo groot. Zeg dit hardop, het komt terug in het rekenvoorbeeld.
Waarop de klas let: hoe het gezichtje scherper wordt en hoeveel kleuren het houdt. Een leerling verklaart waarom 16 bij 16 vier keer zoveel pixels heeft als 8 bij 8.
Let op: meer pixels is niet meer kleuren. Het gezichtje blijft twee kleuren. De resolutie en de kleurdiepte zijn twee aparte keuzes.
CONTROLE 4 op het wisbordje: "Krijg je door een hogere resolutie ook meer kleuren, ja of nee?" (Nee: resolutie is het aantal pixels; het aantal kleuren hangt af van de kleurdiepte.) Wie ja schrijft, vraag ik: "Hoeveel kleuren heeft het gezichtje van 64 bij 64?"
-->

---
clicks: 3
---

# Hoeveel bytes is een volledig scherm?

<Beeldgrootte :breedte="1920" :hoogte="1080" :bytes="3" />

<!--
VOORDOEN (0:25 tot 0:29). Een scherm van 1920 bij 1080 pixels, drie bytes per pixel. Eerst voorspellen: "Ongeveer hoeveel megabyte? Eén, tien of honderd?" Dan klikken en hardop denken.
Klik 1: "Eerst het aantal pixels. Een plaatje is een rooster, dus breedte keer hoogte. 1920 keer 1080 is 2 073 600 pixels."
Klik 2: "Elke pixel is drie bytes: rood, groen en blauw. Dus keer 3. Dat is 6 220 800 bytes."
Klik 3: "Is dat veel? Een megabyte is een miljoen bytes. Dus ongeveer 6,2 megabyte. Eén plaatje op je scherm, zonder compressie." Ik spreek af: 1 kB is 1000 bytes en 1 MB is 1000 kB.
Drie vragen die de klas meezegt: "Hoeveel pixels? Hoeveel bytes per pixel? Pixels keer bytes." Dit is de grootte van het plaatje zonder compressie. Compressie is een ander onderwerp.
-->

---
clicks: 1
---

# Hoeveel bytes is een plaatje van 100 bij 50?

Drie bytes per pixel. Schrijf de letter op je wisbordje.

<Keuze :opties="['1 500', '15 000', '150 000', '5 150']" :goed="1" />

<!--
CONTROLE 5 (0:29 tot 0:30). Doel 3. Wisbordjes, tegelijk omhoog. Daarna klikken: 100 keer 50 is 5000 pixels, keer 3 is 15 000 bytes.
Wie 1 500 kiest, heeft een nul te weinig (bijvoorbeeld 100 keer 15 in plaats van 100 keer 150). Wie 150 000 kiest, heeft een nul te veel. Wie 5 150 kiest, telt breedte en hoogte op in plaats van te vermenigvuldigen, en vergeet de bytes.
Minder dan 80% goed: terug naar slide 14. De klas zegt de drie vragen mee en rekent samen 20 bij 10 uit.
-->

---
clicks: 1
---

# Samen: opdracht 2 op je werkblad

- a. 640 × 480, zwart-wit
- b. 10 × 10, 3 bytes per pixel
- c. 20 × 10, 3 bytes per pixel

<div v-click>

**20 × 10 × 3 = 600 bytes**

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:30 tot 0:34). Werkblad opdracht 2.
2a (ik doe): "Zwart-wit is één bit per pixel. 640 keer 480 is 307 200 pixels, dus 307 200 bits. Een byte is acht bits, dus gedeeld door 8: 38 400 bytes." 2b (wij doen, in tweetallen): 10 keer 10 is 100 pixels, keer 3 is 300 bytes. 2c (jij doet): alleen, wisbordje omhoog, dan klikken: 20 keer 10 is 200 pixels, keer 3 is 600 bytes.
Wie 60 schrijft, vergeet de bytes per pixel of deelt door 10. Wie 200 schrijft, vergeet de bytes per pixel. Wie 30 schrijft, telt 20 plus 10.
Minder dan 80% goed: nog één voorbeeld op het bord (30 bij 10, drie bytes: 900) en het zelfstandig werken beperken tot opdracht 3a, 4a en 5a.
-->

---
clicks: 4
---

# Een plaatje kan ook een beschrijving zijn

<VectorBitmap />

<!--
VERBREDING (0:34 tot 0:36). Tot nu toe was een plaatje een raster van pixels (bitmap). Er is nog een manier: een beschrijving van vormen met coördinaten en kleuren (vector). Voorspel eerst: "Ik zoom in. Wat blijft scherp, links of rechts?" Dan klikken.
Klik 1 tot en met 4: ×2, ×4, ×8, ×16. Links rekent de computer de cirkel en de lijn opnieuw uit, dus de rand blijft scherp. Rechts zie je steeds minder pixels, elk een groot blok: er komt niets bij wat er niet was. Een leerling verklaart dat verschil.
Bestandsgrootte: links ongeveer 250 bytes tekst, rechts 3 072 bytes voor 32 × 32 pixels (32 × 32 × 3). Vraag: "Wat gebeurt er rechts met de grootte als het plaatje 10 keer zo breed en 10 keer zo hoog wordt, en wat links?" Rechts 100 keer zo groot, links gelijk.
Klik 4 laat zien wanneer je wat kiest: logo en tekening vector, foto bitmap. Een foto heeft geen vormen om te beschrijven.
CONTROLE 7 op het wisbordje: "Is een vakantiefoto meestal een vector, ja of nee?" (Nee: een foto is een bitmap van pixels.) Wie ja schrijft, vraag ik: "Welke losse vormen zie je in een foto van een strand?"
Niet in deze les: SVG zelf schrijven, bestandsformaten (JPEG, PNG), Bézierkrommen.
Loopt de les uit: sla deze slide over en geef opdracht 7 als huiswerk.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 3a tot en met 3c, 4a, 5a
- Vwo: 3b tot en met 3e, 4a, 4b, 5a, 5b
- Eerste twee minuten: geen hulp
- Vast? Eerst je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Havo opdracht 7, vwo opdracht 6.

</div>

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:44). Begin pas als controle 6 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (wat niet af is, is huiswerk) en klaar (havo opdracht 7, vwo opdracht 6).
Wie bij controle 5 of 6 fout had, werkt eerst met mij aan opdracht 4a.
Ik loop rond en kijk eerst bij de leerlingen die bij de wisbordjes twijfelden. Ik vraag "Wat is je volgende stap?" of "Hoe controleer je dat?". Wat ik veel zie: bits en bytes door elkaar halen, de bytes per pixel vergeten, en breedte en hoogte optellen in plaats van vermenigvuldigen.
-->

---

# Laat zien wat je meeneemt

1. Wat moet je naast de bits weten voor een plaatje?
2. Hoeveel tinten geven 3 bits per pixel?
3. Welke drie lampjes maken een pixel, en hoeveel bytes zijn dat?
4. Hoeveel bytes is 50 × 20 pixels, met 3 bytes per pixel?
5. Wat snap je nog niet?

<!--
EXIT-TICKET (0:44 tot 0:48). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: de breedte (of de afmetingen, de breedte en de hoogte); 8 (2 tot de macht 3); rood, groen en blauw, elk een byte; 3 000 (50 keer 20 is 1000, keer 3).
Vraag 1 is doel 1, vraag 2 en 3 doel 2, vraag 4 doel 3. Na de les noteer ik per vraag het percentage goed en fout. Is minder dan 80% goed bij vraag 4, dan reken ik aan het begin van C4.5 die som op het bord uit, terwijl de leerlingen de ophaalvraag maken.
-->

---
layout: end
---

# Hoe meet je geluid in getallen?

Volgende les: geluid, meten wat je hoort

<!--
AFSLUITING (0:48 tot 0:50). Vooruitblik op C4.5. Een plaatje is een rooster van metingen. Geluid is er één rij van. Vraag: "Als je geluid wilt opslaan, wat meet je dan, en hoe vaak per seconde?" Ik laat ze één minuut nadenken en laat een paar antwoorden horen zonder commentaar.
Ik zeg nog niet dat plaatjes en geluid kleiner kunnen: dat is een ander onderwerp.
-->
