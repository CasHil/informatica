---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "L1.2 Lagen: van kabel tot app"
info: Informatica havo/vwo, keuzethema L Netwerken, subdomein L1 Netwerkcommunicatie.
layout: cover
transition: slide-left
---

# Lagen: van kabel tot app

Wie leest welke kop?

<!--
Les L1.2. Vorige les: L1.1 Afspraken om te kunnen praten: protocollen. Volgende les: L1.3 Betrouwbaar over een onbetrouwbaar net.
Klaarleggen: wisbordjes en stiften, werkblad L1.2 (één per leerling, "Ontdekken" bovenaan), exit-tickets.
-->

---
clicks: 1
---

# Welke laag zet Aan en Van op het pakketje?

Uit E1.6. Schrijf de letter op je wisbordje.

<Keuze :opties="['Verbinding', 'Internet', 'Transport', 'Toepassing']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit E1.6 en E1.7: de vier netwerklagen en het adres Aan en Van.
Iedereen schrijft, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is B (internet). Wie A kiest, denkt aan de kabel: verbinding brengt het naar de volgende buur, het adres zit hoger. Wie C kiest, verwart Aan en Van met het stuknummer: transport telt de stukken. Wie D kiest, ziet het adres als onderdeel van het bericht.
Bij minder dan 80% goed: neem één minuut om de vier lagen van E1.6 te herhalen: toepassing maakt het bericht, transport knipt en telt, internet zet Aan en Van erop, verbinding brengt het naar de volgende buur.
L1.1 beloofde een korte opfrisser voor leerlingen die bij het exit-ticket van L1.1 alleen "een afspraak" schreven: zeg in één zin "een protocol is formaat plus volgorde" voor je begint.
Tweede ophaalvraag, mondeling, uit D1.17: bij `p = {"naam": "Sam", "adres": {"straat": "Kerkweg"}}`: "Wat geeft `p["adres"]["straat"]`?" Wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: `Kerkweg`. Wie `{"straat": "Kerkweg"}` zegt, stopt na de eerste sleutel. Ik gebruik dit straks: een pakketje is ook een doos in een doos.
Zeg na de klik: "Elke laag doet één klus. Vandaag kijken we wat elke laag op het pakketje zet, en wie dat leest."
-->

---
layout: default
---

# Wie leest welke regel?

```text
1  Van laptop-Sam naar router-thuis
2  Van 192.0.2.10 aan 198.51.100.7
3  Poort 50312 naar poort 80, stuk 1 van 3
4  GET /over.html
```

Sam stuurt dit pakketje. Het gaat via **router-thuis** naar een server.

<!--
ONTDEKKEN (0:04 tot 0:07). Het pakketje staat ook op het werkblad bij "Ontdekken". Ik zeg nog niets over lagen of koppen. De lagen heten pas na de ontdekking.
Opdracht in tweetallen, 3 minuten, op het werkblad: (1) Welke regels heeft router-thuis nodig om het pakketje door te sturen? Zet een kruis. (2) Welke regel is anders als het pakketje daarna bij de volgende router is? (3) Welke regels zijn alleen voor de computers aan het eind, niet voor de routers?
Ik loop rond en luister: tellen ze regel 4 mee voor de router? Zien ze dat regel 1 over een buur gaat, niet over de eindbestemming?
Wat er bewust nog niet bij komt: het woord kop, de namen van de lagen, wat poort betekent. Wie vraagt wat poort is, krijgt "dat komt zo".
-->

---
clicks: 1
---

# Welke regels heeft router-thuis nodig?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Alle vier', 'Alleen regel 4', 'Regel 2 en 4', 'Regel 1 en 2']" :goed="3" />

<!--
ONTDEKKEN (0:07 tot 0:09). Dit is een voorspelling, geen controle van begrip: de klas heeft het net zelf bedacht, ik laat zien hoeveel klassen het goed hadden.
Wisbordjes tegelijk omhoog, dan klikken. Goed is D (regel 1 en 2): de router moet weten naar wie het pakketje gaat (regel 2) en via welke buur het komt en gaat (regel 1).
Wie A kiest, denkt dat de router alles opent. Wie B kiest, denkt dat de router de pagina bekijkt. Wie C kiest, mist dat de router ook de buur nodig heeft.
Vraag: "Waarom hoeft de router regel 4 niet te lezen?" Omdat hij alleen moet weten waarheen. De inhoud gaat hem niet aan.
-->

---
clicks: 3
---

# Wat leest wie? Wat is anders?

<Voorspel :breed="370" :rijen="[
  { code: 'router leest', uit: '1 en 2', bij: 'verbinding en internet' },
  { code: 'na router anders', uit: 'regel 1', bij: 'de volgende buur' },
  { code: 'regel 3 en 4 lezen', uit: 'server', bij: 'alleen het eind' },
]" />

<!--
ONTDEKKEN, nabespreking (0:09 tot 0:12). Eén rij per klik. Voor elke klik schrijft iedereen het antwoord op het wisbordje of op het werkblad.
Rij 1: een router leest alleen regel 1 en 2. Rij 2: na de router is alleen regel 1 anders, want het pakketje gaat nu naar een nieuwe buur; het adres van de uiteindelijke ontvanger blijft hetzelfde. Rij 3: regel 3 en 4 lezen alleen de computers aan het eind.
Vraag: "Waarom is regel 1 telkens anders en regel 2 niet?" Een router kent alleen de buren, niet de hele route (E1.7).
Als de klas regel 3 nog niet kan duiden: laat het zo. Poort komt in stap 3.
-->

---
layout: statement
build: words
---

# Elke laag heeft zijn eigen <Marker>kop</Marker>

<!--
DE NAAM (0:12). Elke regel van het pakketje is de kop van één laag: regel 1 van verbinding, regel 2 van internet, regel 3 van transport, regel 4 is het bericht zelf (toepassing). In E1.6 heette dit de buitenkant van het pakketje en in E1.8 kopregels bij HTTP: dat is dezelfde gedachte, nu voor elke laag.
Een laag leest alleen zijn eigen kop. Dat verklaart waarom een router de pagina niet hoeft te openen.
Schrijf op het bord: verbinding, internet, transport, toepassing, van buiten naar binnen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Noemen: de vier lagen in volgorde
- Aanwijzen: welke kop een router vervangt
- Uitleggen: waarom lagen te wisselen zijn

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen bewust na het spel: de leerlingen hebben net zelf bedacht wie wat leest.
Waarom dit ertoe doet: wie dit snapt, ziet waarom één kapotte kabel de browser niet hoeft te veranderen, en waarom een router nooit je pagina leest.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 wordt gecontroleerd bij controle 1 en in het exit-ticket (vraag 1), doel 1 ook bij controle 3, doel 2 bij controle 2 en in het exit-ticket (vraag 2), doel 3 bij controle 4 en in het exit-ticket (vraag 3).
-->

---
clicks: 4
---

# Elke laag heeft een eigen protocol en kop

<LagenTabel />

<!--
UITLEG stap 1 (0:14 tot 0:17). Eén nieuw idee: elke laag heeft zijn eigen protocol (zoals in L1.1: formaat en volgorde) en zijn eigen kop. Eén klik per laag, van buiten naar binnen, de volgorde waarin het pakketje is ingepakt en straks uitgepakt wordt.
Klik 1, verbinding: "Wifi of kabel. De kop zegt van welke buur naar welke buur. In het echt heet zo'n buuradres een MAC-adres, dat hoef je niet te kennen."
Klik 2, internet: "IP. De kop heeft Van en Aan, het adres van E1.7."
Klik 3, transport: "TCP. De kop heeft poorten en het stuknummer. Wat die poorten zijn, zie je in stap 3. Wat TCP verder doet, komt in L1.3."
Klik 4, toepassing: "HTTP. Daar zit het bericht zelf, bijvoorbeeld GET /over.html uit E1.8."
Wat er bewust nog niet bij komt: de zeven lagen van het OSI-model (alleen opdracht 6, vwo), en hoe TCP of IP precies werken.
-->

---
clicks: 1
---

# De kop zegt Van en Aan, bijvoorbeeld 192.0.2.10. Welke laag?

<Keuze :opties="['Verbinding', 'Toepassing', 'Internet', 'Transport']" :goed="2" />

<!--
CONTROLE 1 (0:17 tot 0:18). Wisbordjes, tegelijk omhoog. Doel 1.
Goed is C (internet). Wie A kiest, verwart het adres van de buur (verbinding) met het adres van de eindbestemming. Wie B kiest, ziet het adres als onderdeel van het bericht. Wie D kiest, haalt Aan en Van door elkaar met de poort.
Minder dan 80% goed: terug naar slide 8, klik 2 en 3. Wijs de rij aan en lees de kolom "De kop bevat" voor.
-->

---
clicks: 7
---

# De reis van het pakketje

<Reis />

<!--
VOORDOEN, hardop denken (0:18 tot 0:24). Eén klik per denkstap. Voor elke klik vraag ik: "Wat gaat er nu veranderen?" De klas voorspelt, ik klik. De klas let op de gele rijen (wat de router leest) en op welke kop nieuw is. Na klik 2 verklaart een leerling waarom het adres niet verandert. Opdracht van de reis: laptop van Sam, router thuis, router van de aanbieder, server.
Klik 1: "Het pakketje is bij router-thuis. De router leest alleen verbinding en internet, de gele rijen. Hij ziet Aan 198.51.100.7 en kiest een buur. Hij pakt een nieuwe kop verbinding: van router-thuis naar router-aanbieder. De rest blijft zoals Sam het maakte."
Klik 2: "Weer een router, weer een nieuwe kop verbinding. Het adres is niet veranderd. Router-aanbieder weet nog steeds niet wat er in het bericht staat."
Klik 3: "Aan de overkant is het pakketje nog heel. Nu pakt de server uit, van buiten naar binnen."
Klik 4: "Verbinding leest zijn kop. Die zegt: dit komt van router-aanbieder, voor mij."
Klik 5: "Verbinding haalt zijn kop weg. Nu leest internet: Aan is mijn adres. Goed."
Klik 6: "Internet haalt zijn kop weg. Nu transport: poort 80. Dat is het webprogramma. Dat is nieuw, zo meteen."
Klik 7: "Transport haalt zijn kop weg. Alleen het bericht blijft over, voor het webprogramma."
Zeg erbij: wat bij Sam is ingepakt, wordt aan de overkant van buiten naar binnen uitgepakt; elke laag praat met dezelfde laag aan de andere kant.
-->

---
clicks: 1
---

# Wat is bij de server nog hetzelfde als bij Sam?

<Keuze :opties="['Alles', 'Internet, transport en het bericht', 'Alleen het bericht', 'Niets']" :goed="1" />

<!--
CONTROLE 2 (0:24 tot 0:26). Wij doen, doel 2. Wisbordjes, tegelijk omhoog.
Goed is B. De kop verbinding is onderweg steeds vervangen. Internet, transport en het bericht zijn onderweg niet aangeraakt.
Wie A kiest, ziet niet dat de kop verbinding is vervangen: terug naar Reis, klik 2. Wie C kiest, denkt dat alleen het bericht blijft: de adressen en poorten zijn gelijk. Wie D kiest, denkt dat een router alles opnieuw maakt.
Vraag door: "Waarom mag de kop internet onderweg niet veranderen?" Omdat anders niemand meer weet naar wie het pakketje moet.
Minder dan 80% goed: Reis, klik 1 en 2 nog eens, nu met de vinger op de rij verbinding.
-->

---
clicks: 3
---

# Poort: welk programma krijgt het stuk?

<Poorten />

<!--
UITLEG stap 3 (0:26 tot 0:29). Eén nieuw idee: één computer heeft één adres, maar veel programma's. De poort in de kop transport zegt welk programma het stuk krijgt.
Voor klik 1 vraag ik: "Dit pakketje komt aan met poort 80. Welk programma krijgt het?" De klas voorspelt, dan klik ik. De klas let op welk programma oplicht. Na klik 3 verklaart een leerling waarom de browser ook een poort nodig heeft.
Klik 1: poort 80 is het webprogramma. Klik 2: poort 25 is het mailprogramma. Klik 3: het antwoord gaat terug naar poort 50312, de browser van Sam: de browser heeft zelf ook een poort, anders weet de server niet waar het antwoord heen moet.
Pas op: poort in de zin van een USB-poort of een stopcontact is hier niet bedoeld; hier is het een nummer in de kop.
Poort 80 (web), 25 (mail) en 53 (DNS) zijn vaste afspraken; poort 50312 kiest het besturingssysteem van Sam voor deze verbinding.
Wat er bewust niet bij komt: wat een firewall met poorten doet (L4.2).
-->

---
clicks: 1
---

# Welke kop kiest het programma?

Het stuk is bij de juiste computer. Welke kop zegt welk programma het krijgt?

<Keuze :opties="['Toepassing', 'Internet', 'Verbinding', 'Transport']" :goed="3" />

<!--
CONTROLE 3 (0:29 tot 0:31). Jij doet, doel 1 (wat de kop transport bevat). Wisbordjes, tegelijk omhoog.
Goed is D (transport): de poort zit in de kop transport. Wie B kiest, denkt dat het adres ook het programma kiest: het adres kiest de computer, de poort het programma. Wie C kiest, denkt aan de poort van een kabel. Wie A kiest, denkt dat het bericht zelf het programma noemt.
Minder dan 80% goed: terug naar slide 12, klik 1 en 2: één adres, twee poorten.
-->

---
clicks: 2
---

# Wat verandert als Sam een kabel pakt?

<Wissel />

<!--
UITLEG stap 4 (0:31 tot 0:33). Eén nieuw idee: de lagen zijn los van elkaar te vervangen, omdat elke laag alleen zijn eigen kop gebruikt.
Voor klik 1 vraag ik: "Sam pakt een kabel in plaats van wifi. Wat moet er in de andere lagen veranderen?" De klas zegt het, dan klik ik. De klas let op welke rij geel wordt. Een leerling verklaart waarom de browser niets merkt.
Klik 1: alleen de laag verbinding. De browser merkt niets. Nuance voor wie het weet: je telefoon of laptop krijgt via de nieuwe verbinding soms een ander adres van de router; dat regelt de laag internet zelf, de app merkt het niet.
Klik 2: ook een andere browser: alleen toepassing verandert. Onder de browser merkt niets het.
Dit is waarom internet kon groeien: er kwamen nieuwe soorten verbinding bij (kabel, glas, mobiel) zonder dat apps moesten veranderen.
-->

---
clicks: 1
---

# Wat past een app aan voor een kabel?

<Keuze :opties="['Niets: de lagen eronder regelen het', 'De kop van toepassing', 'De poort', 'Alles']" :goed="0" />

<!--
CONTROLE 4 (0:33 tot 0:34). Wisbordjes, tegelijk omhoog. Doel 3.
Goed is A. Wie B kiest, denkt dat de app de verbinding kent. Wie C kiest, haalt poort en verbinding door elkaar. Wie D kiest, ziet de lagen niet als losse delen.
Minder dan 80% goed: terug naar slide 14: laat zien welke rij geel is.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 1, 2, 3
- Vwo: 1, 3, 4
- Alleen. Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 5 (computer). Ik kijk mee.

</div>

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Begin pas als controle 2 tot en met 4 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 5).
Opdracht 1 voor iedereen (3 minuten). Havo daarna opdracht 2 (4 minuten) en 3 (3 minuten). Vwo slaat 2 over, doet 3 (3 minuten) en 4 (5 minuten).
Ik loop eerst langs de leerlingen die bij controle 2 of 3 twijfelden. Wie onder de balk bleef, werkt eerst met mij aan opdracht 1. Ik vraag "Wat is je volgende stap?" of "Hoe controleer je dat?", en geef geen cijfer.
Huiswerk: opdracht 5 (computer) voor allebei, opdracht 6 voor vwo.
-->

---

# Laat zien wat je meeneemt

1. Noem de vier lagen, van buiten naar binnen
2. Router stuurt door: welke kop is nieuw?
3. Waarom hoeft een app niets van wifi te weten?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 Verbinding, internet, transport, toepassing; met protocollen wifi of kabel, IP, TCP en HTTP. 2 De kop verbinding; de kop internet en alles daarbinnen blijft gelijk. 3 Omdat de lagen eronder zijn eigen werk doen: de app gebruikt alleen zijn eigen kop.
Vraag 1 hoort bij doel 1, vraag 2 bij doel 2, vraag 3 bij doel 3. Na de les noteer ik per vraag het percentage goed. Heeft minder dan 80% vraag 2 goed, dan begin ik L1.3 met een korte herhaling van de reis (slide 10 van deze les).
-->

---
layout: end
---

# En als een pakketje zoekraakt?

Volgende les: betrouwbaar

<!--
AFSLUITING (0:49). Vooruitblik op L1.3, Betrouwbaar over een onbetrouwbaar net. De reis van het pakketje liep goed. Wat als een router het pakketje kwijtraakt of een kabel stuk is? Wie merkt dat, en wat doet hij dan? Dat is werk van de laag transport.
-->
