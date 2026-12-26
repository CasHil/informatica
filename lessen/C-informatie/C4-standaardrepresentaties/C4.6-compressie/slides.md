---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C4.6 Compressie: bestanden kleiner maken"
info: Informatica havo/vwo, domein C Informatie, subdomein C4 Standaardrepresentaties.
layout: cover
---

# Compressie: bestanden kleiner maken

Hoe past een liedje van 40 MB in 4 MB?

<!--
Les C4.6. Vorige les: geluid (C4.5). Volgende les: tabellen en verbanden (C5.1).
Klaarleggen: wisbordjes en stiften, werkblad C4.6 (één per leerling), exit-tickets, ruitjespapier voor de dicteeropdracht.
De les heeft drie ideeën na elkaar: stukken tellen, korte codes voor wat vaak komt, en afronden (verlies). Houd de tijd in de gaten.
-->

---
clicks: 1
---

# Hoeveel bits heeft een plaatje van 24 bij 12?

Zwart-wit, één bit per pixel.

<Keuze :opties="['36', '288', '144', '24']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C4.1 en C4.4: een zwart-wit pixel is één bit, het plaatje is breedte maal hoogte pixels.
Wie 36 kiest, telt 24 en 12 op. Wie 144 kiest, deelt door twee of rekent 12 maal 12. Wie 24 kiest, telt alleen één rij.
Tweede vraag mondeling, uit B2.3: "Hoe heet een knoop van een boom zonder kinderen?" (een blad). Dat heb ik straks nodig bij de codeboom.
Vervolgvraag mondeling: "Hoeveel bits als elke pixel 8 bits kreeg, zoals bij grijs?" 2304. Dat getal heb ik aan het eind van de les nodig.
Zeg: dit getal, 288, onthoudt iedereen. Zo meteen proberen we eronder te komen.
-->

---

# Dicteer dit plaatje aan je buur

<RunBeeld />

Je partner zit met de rug naar het bord en tekent het na. Zeg zo min mogelijk getallen.

<!--
ONTDEKKEN (0:03 tot 0:06). Het plaatje is gesorteerd op rij: rij 1 staat bovenaan. Ik zeg nog niets over run-length.
Tweetallen, drie minuten. Zeg: "Je partner zit met de rug naar het bord en tekent het na. Zeg zo min mogelijk getallen." De tekenaar gebruikt ruitjespapier en zet eerst een rand om 24 bij 12 hokjes. Wissel na anderhalve minuut niet: één ronde is genoeg.
Wat ik verwacht: "rij 1 leeg" en "rij 2: 11 wit, 2 zwart, 11 wit". Sommigen noemen elke pixel (te duur). Loop rond en turf hoeveel getallen ze zeggen.
Vragen die helpen: "Wat zeg je bij een lege rij?" "Hoe weet je partner dat het eerste getal wit is?"
Spreek af: elke rij begint met wit. Begint de rij met zwart, dan is het eerste getal 0.
-->

---
clicks: 4
---

# Hoeveel getallen heb je echt nodig?

<RunBeeld />

<!--
ONTDEKKEN (0:06 tot 0:09). Eerst voorspellen: "Hoeveel getallen heeft het hele plaatje nodig, denk je?" Laat ze een getal opschrijven.
Klik 1: de eerste drie rijen. De witte en zwarte vakjes wisselen. "11, 2, 11": elke rij is een paar stukken.
Klik 2: acht rijen. Klik 3: alle rijen. De onderste rij begint met zwart: dat is het getal 0 vooraan.
Waarop de klas let: dat elke rij een paar stukken is. Na klik 4 verklaart een leerling waarom het aantal getallen kleiner is dan het aantal pixels.
Klik 4: 39 getallen. Een getal tot en met 24 past in 5 bits (2 tot de macht 5 is 32, dat weten we uit C4.1). Dus 39 maal 5 is 195 bits tegen 288.
Vraag: "Wie had minder dan 39 getallen gezegd?" Dat kan: rij 7 en 8 zijn gelijk, en ook rij 9, 10 en 11. Wie dat zei ("dezelfde als de vorige"), gebruikte een ander trucje. Het idee van deze les is stukken tellen per rij.
-->

---
layout: statement
build: words
---

# Tel <Marker>stukken</Marker> in plaats van pixels

Dit heet run-length: je schrijft op hoe lang elk stuk is

<!--
ONTDEKKEN (0:09 tot 0:10). De ontdekking krijgt een naam: run-length encoding. Een "run" is een stuk gelijke pixels achter elkaar, "length" is de lengte ervan. Je bewaart de lengtes in plaats van de pixels.
Dit is compressie: hetzelfde plaatje in minder bits. En je kunt het plaatje er precies mee terugkrijgen. Zeg dat nu alvast; de naam "zonder verlies" komt op slide 15.
Het is dezelfde gedachte als "5 keer zon" in plaats van "zon zon zon zon zon".
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Rijen pixels en stukken omzetten
- Een bericht lezen met een codeboom
- Uitleggen wanneer verlies mag

</Stagger>

<!--
DOELEN (0:10 tot 0:11). Ze volgen na het ontdekken.
Waarom dit ertoe doet: elke foto, elk liedje en elke film die je verstuurt of streamt is gecomprimeerd. Wie weet hoe, snapt waarom een plaatje korrelig wordt en waarom een zip van een werkstuk nooit een letter mag verliezen.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Doel 1 controleren we met wisbordjes op slide 7, 8 en 9. Doel 2 op slide 13 en 14. Doel 3 op slide 15, 17 en in het exit-ticket.
-->

---
clicks: 1
---

# Rij: 3 5 16. Hoeveel zwarte pixels?

De rij begint met wit en is 24 pixels lang.

<Keuze :opties="['3', '8', '5', '16']" :goed="2" />

<!--
UITLEG stap 1 en CONTROLE 1 (0:11 tot 0:13). Doel 1, terugrekenen. Eén idee: het eerste getal is wit, het tweede zwart, het derde wit, en zo verder.
Wisbordjes, tegelijk omhoog. Daarna klikken: 3 wit, 5 zwart, 16 wit. Samen 24.
Wie 3 kiest, leest het eerste getal als zwart: de afspraak "begin met wit" vergeten. Wie 8 kiest, telt alles bij elkaar wat geen 16 is. Wie 16 kiest, kijkt naar het grootste getal.
Minder dan 80% goed: nog één rij op het bord, "0 4 20", en de klas zegt welke kleur het eerste stuk heeft.
-->

---
clicks: 1
---

# Welk plaatje krijgt na run-length meer bits?

<PlaatVergelijk />

<!--
UITLEG stap 1 en CONTROLE 2 (0:13 tot 0:15). Doel 1, wanneer helpt het? Eerst voorspellen: iedereen schrijft A, B of C op het wisbordje en houdt tegelijk het bordje omhoog.
Klik 1: A (vlak) 140 bits, B (dambord) 1470 bits, C (huis) 195 bits. Het dambord heeft op elke pixel een nieuw stuk: 294 getallen van 5 bits, dat is meer dan 288.
Wie A kiest, ziet dat het vlak weinig zwart heeft maar niet dat de stukken groot zijn. Wie C kiest, ziet de details van het huis.
Waarop de klas let: hoe lang de stukken zijn. Een leerling verklaart waarom het dambord groter wordt.
Zeg: run-length helpt bij lange stukken, bij steeds wisselende pixels maakt het het plaatje juist groter. Dit is geen foutje: er bestaat geen truc die alles kleiner maakt (vwo, opdracht 7).
Minder dan 80% goed: schrijf één rij van het dambord als stukken op het bord (0 1 1 1 1 ...), dan zien ze dat elke pixel een stuk is.
-->

---
clicks: 3
---

# Samen: schrijf deze rijen als stukken

<div style="font-size: 26px; line-height: 2.2; white-space: nowrap">

`a  ........####............`  <span v-click="1">Ik doe: **8 4 12**</span>

`b  ####....####....####....`  <span v-click="2">Wij doen: **0 4 4 4 4 4 4**</span>

`c  ......##########......##`  <span v-click="3">Jij doet: **6 10 6 2**</span>

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 3 (0:15 tot 0:19). Doel 1, schrijven. Werkblad opdracht 1.
Klik 1, 2 en 3 laten de antwoorden zien, in die volgorde. Rij a: ik doe voor en denk hardop (voor klik 1): "Ik begin bij wit. Eerst acht stippen, dan vier hekjes, dan twaalf stippen. Samen 24: klopt."
Rij b: wij doen. De rij begint met zwart, dus het eerste getal is 0. Klik 2 laat het antwoord zien. Check: 0 plus 6 keer 4 is 24.
Rij c: jij doet, alleen. Op het wisbordje schrijven ze de getallen. Tegelijk omhoog, dan klik 3: 6 10 6 2 (samen 24).
Wie "6 10 6" schrijft, is het laatste stuk vergeten. Wie "6 10 8" schrijft, telt de laatste twee zwarte pixels bij de witte. Controleer altijd of het optelt tot 24.
Minder dan 80% goed: nog één rij op het bord, "..####..####..####......", dan opdracht 1 samen.
-->

---
clicks: 1
---

# Past dit weerbericht in minder dan 48 bits?

<Bericht modus="vast" />

Nu 2 bits per uur. Bedenk met je buur kortere codes.

<!--
ONTDEKKEN deel 2 en UITLEG stap 2 (0:19 tot 0:21). Eén idee: een code mag korter zijn voor wat vaak komt.
Klik 1 laat de vaste code zien: elk uur 2 bits, samen 48. Dat kennen ze uit C4.1: vier symbolen passen in 2 bits.
Opdracht, tweetallen, anderhalve minuut: "Bedenk codes van nullen en enen waarmee dit bericht in minder dan 48 bits past." Wie zon één bit geeft, wint. Ik laat een tweetal zijn code zeggen, bijvoorbeeld zon 0, wolk 1, regen 01.
Ik zeg nog niet wat er mis kan gaan. Vraag door: "Hoe lees je dit na?"
-->

---
clicks: 1
---

# Wat betekent 0 1 bij deze code?

Zon 0, wolk 1, regen 01, storm 10

<div v-click class="les-bijschrift" style="font-size: 30px; color: var(--c-ink)">

Zon en wolk, of regen? Je kunt het niet weten.

</div>

<!--
UITLEG stap 2 (0:21 tot 0:23). Eén idee: een code moet je zonder haakjes kunnen teruglezen.
Voor de klik: iedereen leest 0 1 hardop voor. Dan klikken: "Zon en wolk, of regen? Ik weet het niet."
Dit komt doordat de code van zon het begin is van de code van regen. Zegt een leerling dat zelf, benoem het: "Geen code mag het begin zijn van een andere code."
Vraag: "Hoe maak je dat onmogelijk?" Laat ze even denken. Antwoord op de volgende slide: een boom, en elk symbool hangt aan een blad.
-->

---
clicks: 10
---

# Lees de bits en volg de boom

<CodeBoom />

<!--
VOORDOEN, hardop denken (0:23 tot 0:26). Een boom met wortel, kant en blad kennen ze uit B2.3. Nieuw is alleen: links is 0 en rechts is 1. De symbolen hangen alleen aan bladeren. Daarom is geen code het begin van een andere.
Eén klik per bit. Ik zeg elke bit dezelfde zin: "Welk bit? Welke kant op? Ben ik bij een blad?" Bij een blad: "Opschrijven, en terug naar de wortel."
Klik 1: "Een 1: rechts. Nog geen blad, ik ga door." Klik 2: "Een 0: links. Nu ben ik bij wolk. Opschrijven, terug naar de wortel." (10 is wolk)
Klik 3: "Een 0. Meteen een blad: zon." Klik 4: "1, rechts." Klik 5: "1, weer rechts." Klik 6: "0, links: regen." Klik 7, 8, 9: "1, 1, 1: storm." Klik 10: "0: zon."
Dus 1001101110 is wolk, zon, regen, storm, zon. Tien bits voor vijf uren: voor deze vijf uren is dat net zoveel als de vaste code. De winst zit in een hele dag met veel zon.
Benoem de keuze: zon is het vaakst en hangt het dichtst bij de wortel: 1 bit. Storm komt het minst voor: 3 bits.
Waarop de klas let: wanneer ik bij een blad ben. Een leerling verklaart waarom ik daarna terug naar de wortel ga.
Niet erbij: hoe je de boom zelf bouwt. Dat doet het vwo in opdracht 5 (Huffman).
-->

---
clicks: 1
---

# Lees 110010 met de boom

Zon 0, wolk 10, regen 110, storm 111

<Keuze :opties="['regen, zon, wolk', 'wolk, zon, regen', 'storm, zon, wolk', 'regen, wolk, zon']" :goed="0" />

<!--
CONTROLE 4 (0:26 tot 0:27). Doel 2, lezen. Wisbordjes, tegelijk omhoog. Daarna klikken: 110 is regen, 0 is zon, 10 is wolk.
Wie "wolk, zon, regen" kiest, leest van achteren. Wie "storm, zon, wolk" kiest, stopt te vroeg bij 11 of verwart regen en storm. Wie "regen, wolk, zon" kiest, leest 0 10 als 01 0: hij ziet niet dat 0 al een blad is.
Minder dan 80% goed: slide 12 nog een keer, nu met 110010, en de klas zegt de zin mee.
-->

---
clicks: 2
---

# Hoeveel bits kost het weerbericht nu?

14 keer zon (0), 6 keer wolk (10), 3 keer regen (110), 1 keer storm (111).

<Keuze :opties="['24', '38', '36', '48']" :goed="1" />

<Bericht modus="boom" :at="2" />

<!--
CONTROLE 5 (0:27 tot 0:29). Doel 2, rekenen. Iedereen rekent zelf, anderhalve minuut: 14 maal 1, 6 maal 2, 3 maal 3, 1 maal 3. Wisbordje, tegelijk omhoog.
Klik 1: 38 is goed (14 + 12 + 9 + 3). Klik 2: het bericht met de korte codes eronder.
Klaar? Bedenk een bericht van 24 uur dat met deze codes juist meer dan 48 bits kost.
Wie 24 kiest, geeft elk uur één bit. Wie 36 kiest, geeft storm één bit in plaats van drie. Wie 48 kiest, rekent nog met de vaste code.
Zeg: van 48 naar 38 bits is ongeveer een vijfde kleiner. Dat komt alleen doordat zon vaak voorkomt. Hoe scheefer het bericht, hoe groter de winst. Het bericht blijft precies hetzelfde: je kunt het terugkrijgen.
Minder dan 80% goed: samen de bits van wolk uitrekenen (6 keer 2 is 12) en de klas de rest zelf laten doen.
-->

---

# Wat doet afronden met de grootte?

<GrijsBeeld />

Afronden is compressie met verlies. Zonder verlies krijg je alles terug.

<!--
UITLEG stap 3 (0:29 tot 0:32). Eén idee: je mag informatie weggooien die je nauwelijks mist. Dat heet compressie met verlies (lossy). Run-length en de codeboom waren compressie zonder verlies (lossless): je krijgt precies het origineel terug.
Dit is een grijs plaatje van 24 bij 12 pixels, elke pixel 8 bits: 2304 bits. Na run-length is een stuk een waarde (8 bits) en een lengte (5 bits): 13 bits per stuk. Bedien deze slide in het venster dat de klas ziet.
Waarop de klas let: het aantal stukken en het percentage. Een leerling verklaart waarom afronden het plaatje kleiner maakt.
Eerst "niet": 288 stukken, 3744 bits: 163%. Run-length maakt het plaatje groter, want de pixels verschillen steeds een beetje (de korrel).
Vraag voor ik klik: "Wat gebeurt er als ik alle waarden afrond op stappen van 32?" Laat ze voorspellen. Klik 32: 49 stukken, 637 bits, 28%. De lucht is een paar vlakken geworden.
Vraag: "Zie je verschil?" Ja, het is bandvormig. Klik 64 (27%), 128 (10%): wanneer wordt het te veel? Zoek met de klas het punt waar het niet meer mooi is.
Zeg: JPEG doet dit ook: eerst afronden, dan korte codes en stukken tellen. Het afgeronde plaatje is niet terug te krijgen.
CONTROLE 6 op het wisbordje: "Krijg je het origineel precies terug uit een jpg of mp3, ja of nee?" (Nee: bij compressie met verlies is wat weg is echt weg.) Wie ja schrijft, vraag ik: "Hoe weet de computer welke grijswaarde 112 eerst was?"
-->

---
layout: stats
---

# Een mp3 is elf keer kleiner dan een cd

<div class="stats-row">
  <Stat :value="1411" label="duizend bits per seconde, cd" />
  <Stat :value="128" label="duizend bits per seconde, mp3" />
</div>

<!--
UITLEG stap 3 (0:32 tot 0:34). Dezelfde gedachte bij geluid, zonder nieuw begrip. Uit C4.5: 44 100 samples per seconde, 16 bits per sample, 2 kanalen: 44 100 maal 16 maal 2 is 1 411 200 bits per seconde, dus ongeveer 1411 kbit per seconde. Laat de klas het uitrekenen als ze het nog weten.
Een mp3 van 128 kbit per seconde is 1411,2 gedeeld door 128, ongeveer 11 keer kleiner. Een liedje van drie minuten: ongeveer 31,8 MB op een cd tegen 2,9 MB als mp3.
Wat weggaat: geluiden die je oor toch niet hoort, zoals een zacht geluid vlak na een hard geluid, en hele hoge tonen. Dat is afronden, maar dan op wat je hoort. Het exacte werk van de codec valt buiten de les. Bron: Fraunhofer IIS, The mp3 History (iis.fraunhofer.de).
Verlies bij geluid is hetzelfde als bij het plaatje: weg is weg. Speel je de mp3 af, dan krijg je niet je opname terug.
Terugkoppeling naar C4.5: daar eindigde de les met de vraag hoe een liedje van 40 MB als 4 of 5 MB op je telefoon past. Dit is het antwoord.
-->

---
clicks: 1
---

# Welk bestand mag je niet met verlies comprimeren?

<Keuze :opties="['Een vakantiefoto', 'Muziek voor onderweg', 'Een filmpje op je telefoon', 'Je werkstuk als tekstbestand']" :goed="3" />

<!--
CONTROLE 7 (0:34 tot 0:35). Doel 3. Wisbordjes, tegelijk omhoog. Daarna klikken: een tekstbestand moet na het uitpakken precies hetzelfde zijn. Eén veranderde letter kan een woord, of in een programma een hele regel, kapotmaken.
Wie A, B of C kiest, denkt dat alles wat groot is verlies mag hebben. Vraag: "Merk je één pixel of één toon die iets anders is?" Nee. Dat is het verschil: bij plaatjes en geluid is er een oog en een oor als rechter.
Namen: zonder verlies (lossless) en met verlies (lossy). Zonder verlies: zip, png, flac. Met verlies: jpeg, mp3, filmpjes. (Dat laatste: bijna alle streaming.)
Minder dan 80% goed: nog drie voorbeelden: een zip met je programmeercode (zonder), een foto op Instagram (met), een bankafschrift als pdf (zonder).
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 2a tot en met 2c, 3a tot en met 3c, 4a
- Vwo: 3a tot en met 3c, 5a tot en met 5d
- Eerst twee minuten zonder hulp
- Vast? Hint, dan buur, dan docent

Thuis havo: 2d, 2e, 4b tot en met 4e. Thuis vwo: 3d, 3e, 4, 5e, 7.

Opdracht 1 lastig? Begin met 1d. Klaar? Opdracht 6.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 3, 5 en 7 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (huiswerk staat op de dia) en klaar (opdracht 6, als de computer er staat). Wie opdracht 1 lastig vond, begint met 1d.
Controle 3 fout: werk eerst met mij aan 1d. Controle 5 fout: 3b. Controle 7 fout: 4a. Ik vraag "Wat is je volgende stap?" of "Hoe controleer je dat?".
Ik loop rond en kijk eerst bij de leerlingen die bij de wisbordjes twijfelden.
Havo: opdracht 2a tot en met 2c (3 min), 3a tot en met 3c (4 min), 4a (3 min). Vwo: eerst één minuut aan het bord voor de vwo-leerlingen: de vier aantallen 5, 2, 1, 1 samenvoegen tot 2, 4, 9 en de codes aflezen (A 0, B 10, C 110, D 111). Daarna opdracht 3a tot en met 3c (3 min) en 5a tot en met 5d (6 min). De rest is huiswerk (havo 2d, 2e en 4b tot en met 4e, vwo 3d, 3e, 4, 5e en 7), opdracht 6 (Python) is extra. De computer opstarten kost te veel van deze tien minuten.
-->

---

# Laat zien wat je meeneemt

1. Schrijf 0 6 12 6 als rij van 24 pixels
2. Lees 1011100 (zon 0, wolk 10, regen 110, storm 111)
3. Wanneer mag compressie wel verlies hebben?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 (doel 1): 0 wit, 6 zwart, 12 wit, 6 zwart, dus ######............###### (6 + 12 + 6 is 24).
2 (doel 2): 10 wolk, 111 storm, 0 zon, 0 zon: wolk, storm, zon, zon.
3 (doel 3): bij foto, geluid en film, als je het verschil niet merkt; nooit bij tekst, programma's of getallen.
Na de les noteer ik per vraag het percentage goed en fout. Is minder dan 80% goed bij vraag 2, dan geef ik extra boomoefening mee als huiswerk en lees ik aan het begin van de volgende les één bericht met de boom samen met de klas voor.
-->

---
layout: end
---

# Hoe vind je iets in veel gegevens?

Volgende les: tabellen en hun verbanden

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op C5.1. We hebben beeld en geluid in bits gezet en kleiner gemaakt. Een heleboel gegevens bewaar je ook in tabellen. Hoe zoek je daar snel precies uit wat je nodig hebt? Dat is de volgende unit.
-->
