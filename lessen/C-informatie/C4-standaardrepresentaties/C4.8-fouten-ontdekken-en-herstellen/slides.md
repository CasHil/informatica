---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C4.8 Fouten ontdekken en herstellen"
info: Informatica havo/vwo, domein C Informatie, subdomein C4 Standaardrepresentaties.
layout: cover
transition: slide-left
---

# Fouten ontdekken en herstellen

Pariteit en controlegetallen

<!--
Les C4.8. Vorige les: compressie (C4.7). Volgende les: tabellen en hun verbanden (C5.1).
Klaarleggen: wisbordjes en stiften, werkblad C4.8 (één per leerling), exit-tickets, per tweetal kladpapier en eventueel een stuk of dertig muntjes of kaarten met een zwart-witte kant.
De les heeft drie ideeën na elkaar: een fout ontdekken met één extra bit, een fout vinden en herstellen met twee richtingen, en het controlegetal van een streepjescode.
-->

---
clicks: 1
---

# Eén bit van een A klapt om. Wat wordt het?

A is 01000001. Het tweede bit van rechts draait om.

<Keuze :opties="['een A', 'een B', 'een C', 'een D']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C4.1 en C4.4: A is 65, een byte is acht bits.
Iedereen rekent, schrijft een letter op het wisbordje en houdt op mijn teken tegelijk het bordje omhoog. Daarna klik ik.
Goed: C. 01000011 is 64 plus 2 plus 1 is 67, en 67 is C. Wie B kiest, telt gewoon 1 bij 65 op (66 is 01000010: dat zijn twee bits die veranderen). Wie D kiest, telt 3 op. Wie A kiest, ziet geen verandering. Draait het laatste bit om, dan wordt het 64, een @.
Tweede vraag mondeling, uit D1.4: "Wat geeft 7 % 2, en wat zegt dat over het getal?" (1: het getal is oneven). Dat heb ik straks nodig bij even en oneven.
Vorige les eindigde met de vraag "wat als er een bit omklapt?". Dit is het antwoord op die vraag, stap voor stap.
Zeg: één bit onderweg en je krijgt een andere letter, en niemand ziet het. Hoe merk je dat dan? Dat is de les.
-->

---
layout: statement
---

# Draai één kaart om. Ik zeg welke het is.

Ik draai me om. Jij draait een kaart om.

<!--
ONTDEKKEN (0:03 tot 0:04). Zeg niets over hoe. Ik draai me echt om (of kijk naar de klas). Een leerling mag straks een kaart omdraaien op de volgende slide, ik zie het scherm niet.
Als het kan: leg een rooster van 6 bij 6 kaartjes of muntjes op het bord. Dit lukt ook zonder, met de slide.
-->

---

# Welke kaart draai je om?

<KaartTruc modus="vrij" />

<!--
ONTDEKKEN (0:04 tot 0:07). Bedien deze slide in het venster dat de klas ziet. Zwart is 1, wit is 0. De rij en kolom met P heb ik erbij gelegd.
Rond 1: de klas kiest een leerling, die klikt op één kaart. Ik zet "Toon de controle" aan: de gele kaart verschijnt. Doe het twee keer met een nieuw rooster.
Ik zeg nog niets over hoe het werkt. Vragen die helpen: "Zie je iets bijzonders aan de getallen rechts en onder?" Laat ze ook de controle aanzetten voor een rooster waar niets is omgedraaid: alle getallen zijn even.
Wissel dan naar een tweetal dat de truc wil doen met muntjes of kaartjes.
-->

---
clicks: 1
---

# Hier is één kaart omgedraaid. Welke?

<KaartTruc modus="vast" :fout="[1, 2]" :at="1" />

<!--
ONTDEKKEN (0:07 tot 0:10). Tweetallen, twee minuten, op de slide. De opdracht: "Welke kaart is omgedraaid? Hoe weet je dat?" Voor de klik: schrijf je antwoord en je reden.
Waarop de klas let: het aantal zwarte kaarten per rij en per kolom. Na klik 1 verklaart een leerling waarom de fout op het kruispunt zit.
Wat ik verwacht: leerlingen tellen de zwarte kaarten per rij en per kolom. Sommigen zien het meteen: elke rij en kolom had een even aantal, en nu zijn precies één rij en één kolom oneven. Loop rond en luister naar "even" en "oneven".
Klik 1: de totalen en het kruispunt. De omgedraaide kaart zit in rij 2, kolom 3.
Vraag: "Wat is de truc?" Een leerling zegt het in eigen woorden. Pas daarna slide 6.
-->

---
layout: statement
build: words
---

# Een extra bit maakt het aantal enen <Marker>even</Marker>

Dit heet pariteit

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking krijgt een naam. Pariteit is "even of oneven". Een pariteitsbit is een extra bit dat het aantal enen even maakt. De P-kaarten in het rooster zijn pariteitskaarten. Een kaart rechts van een rij hoort bij die rij, een kaart onder een kolom bij die kolom.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Berekenen: het pariteitsbit van een rij
- Herstellen: een omgevallen bit in een rooster
- Uitrekenen: het controlegetal van een nummer

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Ze volgen bewust na het ontdekken, anders verklap ik de truc.
Waarom dit ertoe doet: elk bestand dat je downloadt en elke streepjescode in de winkel gebruikt dit idee. Zonder dit gaat er onderweg stilletjes iets mis.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Doel 1 controleren we op slide 9 en 10. Doel 2 op slide 12 en 13. Doel 3 op slide 16, 17 en 18, en in het exit-ticket.
-->

---
clicks: 5
---

# Eén extra bit helpt fouten te ontdekken

<Pariteit />

<!--
UITLEG stap 1 (0:12 tot 0:16). Eén idee: een pariteitsbit bij één rij bits, en wat het wel en niet kan. De zeven bits zijn 1101011.
Voor elke klik zeg ik wat er gaat gebeuren en laat de klas voorspellen.
Klik 1: "Hoeveel enen?" Vijf. Oneven. Klik 2: de pariteitsbit erbij: 1, zodat het aantal enen even is, zes. Even pariteit. Zo spreken we dit af. Klik 3: onderweg kantelt één bit (gele rand). Klik 4: de ontvanger telt: zeven, oneven. Alarm. Maar welk bit? Dat weet hij niet. Hij kan het alleen opnieuw laten sturen.
Klik 5: twee bits kantelen en het aantal is weer even. Geen alarm. Eén pariteitsbit ontdekt één fout, geen twee.
Waarop de klas let: het aantal enen bij elke klik. Na klik 5 verklaart een leerling waarom twee fouten niet opvallen.
Niet erbij: oneven pariteit en pariteit in de praktijk (zoals ECC-geheugen).
-->

---
clicks: 1
---

# Welke bitrij heeft een even aantal enen?

Het laatste bit is de pariteitsbit.

<Keuze :opties="['10110010', '01101011', '10011011', '11100011']" :goed="0" />

<!--
CONTROLE 1 (0:16 tot 0:17). Doel 1, controleren. Iedereen telt de enen en schrijft een letter, tegelijk omhoog. Daarna klikken: A heeft vier enen. B heeft vijf, C vijf, D vijf.
Wie B, C of D kiest, telt de pariteitsbit niet mee of maakt een telfout. Laat ze de enen aanstrepen.
Minder dan 80% goed: nog één rij op het bord, 0110100, en de klas zegt welk bit erbij moet.
-->

---
clicks: 1
---

# Twee bits klappen om. Merkt de ontvanger het?

<Keuze :opties="['Ja, altijd', 'Nee, het aantal blijft even', 'Ja, maar hij weet niet waar', 'Alleen bij twee enen']" :goed="1" />

<!--
CONTROLE 2 (0:17 tot 0:18). Doel 1, de grens. Wisbordjes, tegelijk omhoog. Daarna klikken: B.
Wie A kiest, denkt dat de som alles ziet. Terug naar slide 8, klik 5. Wie C kiest, verwart dit met één fout (daar weet hij het niet waar). Wie D kiest, ziet het omklappen van twee verschillende bits als het probleem: twee omgekeerde bits maken het aantal enen weer even of het nu 1 naar 0 is of 0 naar 1.
Dit is een eerlijke grens: pariteit ziet één fout, geen twee. Een verbetering volgt nu: tel in twee richtingen.
Minder dan 80% goed: slide 8 klik 4 en 5 nog een keer, nu laat een leerling kiezen welke bits kantelen.
-->

---
clicks: 4
---

# Zo vind je de omgedraaide kaart

<KaartTruc modus="spoor" :fout="[2, 3]" />

<!--
UITLEG stap 2 en VOORDOEN, hardop denken (0:18 tot 0:21). Eén idee: een pariteitsbit in twee richtingen wijst de plek van de fout aan. De fout zit in rij 3, kolom 4 (het kruispunt van de gele rij en kolom).
Klik 1: "Eén kaart is omgedraaid. Ik zie niet welke." Klik 2: "Ik tel de zwarte kaarten per rij. Een rij moest even zijn. Rij 3 is oneven, de fout zit dus ergens in rij 3." Klik 3: "Nu de kolommen. Kolom 4 is oneven. De fout zit dus in kolom 4." Klik 4: "Rij 3 én kolom 4: de fout zit op het kruispunt. Ik draai die kaart terug. De fout is hersteld."
Waarop de klas let: welke rij en welke kolom oneven zijn. Een leerling verklaart waarom het kruispunt de foute kaart is.
Zeg erbij: bij één bit weet je alleen dat het fout is. Met twee richtingen weet je ook waar, en dan hoef je het niet opnieuw te laten sturen. Dat heet fouten herstellen.
Niet erbij: de Hamming-code (vwo-opdracht 5 gaat over de kosten).
-->

---
clicks: 1
---

# Rij 2 en kolom 4 zijn oneven. Welke kaart is fout?

Eén kaart is omgedraaid.

<Keuze :opties="['dat weet je niet', 'rij 4, kolom 2', 'rij 2, kolom 2', 'rij 2, kolom 4']" :goed="3" />

<!--
CONTROLE 3 (0:21 tot 0:22). Doel 2, herstellen. Wisbordjes, tegelijk omhoog. Daarna klikken: D, het kruispunt van rij 2 en kolom 4.
Wie B kiest, verwisselt rij en kolom. Wie C kiest, neemt twee keer dezelfde plek. Wie A kiest, vergeet dat de twee samen de plek aanwijzen.
Minder dan 80% goed: slide 11 nog een keer, de klas wijst het kruispunt aan.
-->

---
clicks: 1
---

# Twee kaarten draaien om. Wat zie je?

Ze liggen in verschillende rijen en kolommen.

<Keuze :opties="['Niets', 'Eén kruispunt', 'Twee oneven rijen en twee oneven kolommen', 'Alleen één oneven rij']" :goed="2" />

<!--
CONTROLE 4 (0:22 tot 0:23). Doel 2, de grens van herstellen. Denk eerst even, dan wisbordjes, tegelijk omhoog. Daarna klikken: C.
Twee rijen en twee kolommen zijn oneven. Er zijn dan vier kruispunten: je ziet dat het fout is, maar niet welke twee. Ontdekken kan, herstellen niet.
Wie A kiest, denkt dat even blijft even: dat geldt alleen voor het totaal. Wie B kiest, ziet één fout. Wie D kiest, vergeet de kolommen.
Minder dan 80% goed: twee kaarten omdraaien op slide 4 en de totalen tonen.
-->

---
layout: statement
---

# Eén cijfer fout getypt. Hoe merkt de kassa dat?

<!--
UITLEG stap 3, voorspellen (0:23 tot 0:24). Eerst voorspellen, een halve minuut denken, twee of drie antwoorden horen. Waarschijnlijk komt "de computer kent de prijs niet" of "scan het opnieuw". Dat is een eerlijk antwoord, maar het kan ook zonder opzoeken.
Zeg: de laatste cijfers van een streepjescode zijn zelf een controle, net als de pariteitsbit.
-->

---
clicks: 5
---

# Het laatste cijfer controleert de rest

<Controlegetal />

<!--
UITLEG stap 3 en VOORDOEN, hardop denken (0:24 tot 0:27). Eén idee: het controlegetal van een EAN-13. Een EAN-13 is de streepjescode op producten; ook een ISBN-13 van een boek werkt zo. Dit nummer is verzonnen. Bron: GS1, How to calculate a check digit manually (GTIN-13); International ISBN Agency, What is an ISBN? (isbn-international.org).
Klik 0: "Dit zijn de eerste twaalf cijfers." Klik 1: "Ik zet er wisselend 1 en 3 onder: het eerste cijfer maal 1, het tweede maal 3, enzovoort." Klik 2: "Ik vermenigvuldig elk cijfer met zijn gewicht." Klik 3: "Ik tel alles op: 89." Klik 4: "Het volgende tiental is 90. Het verschil is 1: dat is het controlegetal." Klik 5: "Dat cijfer zet ik erachter. Dit is een nummer van dertien cijfers."
Waarop de klas let: het getal dat bij de som tot het volgende tiental hoort. Een leerling verklaart waarom de scanner met dertien cijfers een veelvoud van 10 verwacht.
De scanner doet dezelfde som met de dertien cijfers: de uitkomst moet een veelvoud van 10 zijn. Zo niet, dan is er iets misgegaan.
Niet erbij: andere controlegetallen zoals bij ISBN-10 (modulo 11).
-->

---
clicks: 1
---

# Wat is het controlegetal van 200123456789?

Gewichten 1 en 3, het eerste cijfer maal 1.

<Keuze :opties="['7', '0', '9', '3']" :goed="3" />

<!--
CONTROLE 5 (0:27 tot 0:29). Doel 3, uitrekenen. Iedereen rekent zelf, anderhalve minuut, wisbordje, tegelijk omhoog. Daarna klikken: D, 3.
De producten zijn 2, 0, 0, 3, 2, 9, 4, 15, 6, 21, 8, 27 en de som is 97. Van 97 naar 100 is 3.
Wie 7 kiest, rondt 97 af naar beneden (90) en neemt het verschil van 7. Wie 9 of 0 kiest, heeft een telfout in de producten gemaakt of een gewicht verkeerd gezet: laat ze de producten uitschrijven.
Minder dan 80% goed: samen de producten uitschrijven, dan de som.
-->

---
clicks: 1
---

# Twee cijfers verwisseld. Klopt het nummer nog?

Goed: 2005813746921. Getypt: 2005813746291.

<Keuze :opties="['Ja, alle cijfers staan er nog', 'Nee, het controlegetal klopt niet meer', 'Alleen een scanner ziet dat', 'Ja, de som blijft gelijk']" :goed="1" />

<!--
CONTROLE 6 (0:29 tot 0:30). Doel 3, uitleggen wat het vangt. Iedereen rekent of redeneert, wisbordjes, tegelijk omhoog. Daarna klikken: B.
De eerste twaalf cijfers geven nu controlegetal 7, maar er staat 1. De som is niet meer een veelvoud van 10: het nummer wordt afgekeurd. Het verschil zit in 9 maal 1 plus 2 maal 3 (15) tegen 2 maal 1 plus 9 maal 3 (29).
Wie A of D kiest, denkt dat alle cijfers hetzelfde zijn dus ook de som. De gewichten 1 en 3 maken juist dat de plek ertoe doet. Wie C kiest, verwart "de scanner" met de som: iedereen kan het uitrekenen.
Zeg: bijna alle typfouten worden ontdekt. Een uitzondering komt in het vwo-werkblad.
Minder dan 80% goed: terug naar slide 15, klik 2.
-->

---
clicks: 3
---

# Samen: bereken het controlegetal

<div style="font-size: 30px; line-height: 2.2">

`200319758264`  <span v-click="1">Ik doe: **7**</span>

`200651730482`  <span v-click="2">Wij doen: **0**</span>

`200906417352`  <span v-click="3">Jij doet: **9**</span>

</div>

<!--
BEGELEIDE INOEFENING (0:30 tot 0:35). Doel 3. Werkblad opdracht 3a, 3b en 3c.
Dit zijn de nummers van werkblad opdracht 3a, in dezelfde volgorde. Controle 5 had een ander nummer (200123456789), zodat dit echt nieuw is.
Eerste nummer, ik doe voor en denk hardop: "Gewichten 1, 3, 1, 3 ... Producten: 2, 0, 0, 9, 1, 27, 7, 15, 8, 6, 6, 12." Laat de klas de som uitrekenen: 93, naar 100 is 7.
Tweede nummer, wij doen: producten 2, 0, 0, 18, 5, 3, 7, 9, 0, 12, 8, 6, som 70, dus 0. Let op: het controlegetal is 0 als de som al een tiental is. Vaak vergeten.
Derde nummer, jij doet, alleen, wisbordje, tegelijk omhoog: producten 2, 0, 0, 27, 0, 18, 4, 3, 7, 9, 5, 6, som 81, dus 9. Klik 3.
Wie bij het tweede nummer 10 zegt, vergeet dat 70 al een tiental is. Wie bij het derde nummer 1 zegt, geeft het verschil naar beneden (81 naar 80).
Minder dan 80% goed: nog één nummer op het bord, 200472015836, uitkomst 0.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2 en 3b, 3c
- Vwo: opdracht 3b, 3c, 2c en 4
- Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Twijfel je over pariteit? Begin met 1. Klaar? Opdracht 6. Ik kijk mee.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 3, 5 en 6 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6, als de computer er staat).
Wie bij controle 3, 5 of 6 fout had, werkt eerst met mij aan opdracht 1 (vwo: 2a). Ik vraag "Wat is je volgende stap?" of "Hoe controleer je dat?".
Ik loop rond en kijk eerst bij de leerlingen die bij de wisbordjes twijfelden.
Budget: havo opdracht 2a en 2b (4 min), 2c (2 min), 3b en 3c (4 min). Vwo: 3b en 3c (3 min), 2c (2 min), 4a en 4b (5 min). De rest is huiswerk. Opdracht 6 (Python) heeft een computer nodig en is extra.
-->

---

# Laat zien wat je meeneemt

1. Welk pariteitsbit hoort bij 1000101 (even)?
2. Rij 1 en kolom 3 zijn oneven. Welke kaart is fout?
3. Controlegetal van 200846195372
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 (doel 1): drie enen, dus pariteitsbit 1: 10001011. 2 (doel 2): de kaart in rij 1, kolom 3, draai die om. 3 (doel 3): producten 2, 0, 0, 24, 4, 18, 1, 27, 5, 9, 7, 6: som 103, naar 110 is 7.
Na de les noteer ik per vraag het percentage goed en fout. Is minder dan 80% goed bij vraag 3, dan reken ik aan het begin van de volgende les één nummer samen met de klas uit en geef ik extra oefening mee als huiswerk.
-->

---
layout: end
---

# Fouten opsporen kost bits

Met één extra bit ontdek je een fout, met een rooster herstel je hem

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik. Vandaag is het onderweg fout gaan of getypt. Het verband met compressie van vorige les: hoe meer je weghaalt, hoe gevoeliger een fout wordt. En omgekeerd: controlebits kosten ruimte. Elk bit dat je toevoegt om fouten te vangen, kost opslag.
Volgende blok: C5, gegevens in tabellen opzoeken (C5.1 Tabellen en hun verbanden).
-->
