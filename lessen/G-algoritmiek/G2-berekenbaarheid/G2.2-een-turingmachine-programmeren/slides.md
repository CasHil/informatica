---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "G2.2 Een Turingmachine programmeren"
info: Informatica havo/vwo, keuzethema G Algoritmiek, berekenbaarheid en logica, subdomein G2 Berekenbaarheid.
layout: cover
---

# Een Turingmachine programmeren

Kun jij rekenen zonder te kijken?

<!--
Les G2.2. Vorige les: G2.1 De Turingmachine: wat is rekenen?. Volgende les: G2.3 Het stopprobleem.
Klaarleggen: werkblad G2.2 (één per leerling, met de bandstroken van opdracht 1), wisbordjes en stiften, briefjes voor het exit-ticket.
Voor de klas: de slides 9, 11 en 13 zijn de simulator; bedien hem in het venster dat de klas ziet.
-->

---
clicks: 1
---

# Wat is 1011 plus 1 in binair?

<Keuze :opties="['1010', '1111', '1100', '10110']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C4.1 (tellen met alleen 0 en 1).
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C: 1011 is elf, plus één is twaalf, en dat is 1100.
Wie B kiest, zet er gewoon een 1 bij: dat is "plus één" als tekst. Wie A kiest, trekt één af. Wie D kiest, voegt een 0 toe: dat is keer twee.
Vervolgvraag: "Welke cijfers veranderden en waarom?" De meest rechtse 1 werd 0 en gaf een 1 door naar links: de overdracht. Die heb ik zo meteen nodig.
Tweede vraag mondeling, uit B3 (een eerdere unit): "Wat onthoudt een eindige automaat tussen twee symbolen?" Goed: alleen zijn toestand. Ik kies een leerling met het naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen. Dat heb ik straks nodig bij de naam toestand.
-->

---
clicks: 1
---

# Maak van 1011 het getal 1100

- Opdracht 1: jij bent de kop
- Je buur is de band; jij kijkt niet
- Jij zegt "lees", de band antwoordt
- Daarna: schrijf dit, ga die kant op

<v-click>

Ronde 2: wissel. Maak van 111 het getal 1000.

</v-click>

<!--
ONTDEKKEN (0:03 tot 0:09). De band legt een strook papier neer met de cijfers 1011 en lege vakjes links en rechts (opdracht 1 op het werkblad). De kop zit achter een boek of draait zich om en ziet de strook niet.
Het spel: de kop zegt "lees". De band wijst met een vinger het eerste vakje en zegt wat erin staat, en niets anders. De kop zegt "schrijf 1, ga naar rechts" of iets dergelijks. De band doet dat. Zo gaat het door tot de kop "stop" zegt.
De kop mag niet vragen "wat staat er rechts?". Dat is de regel waar alles om draait.
Ronde 1: 1011 wordt 1100 (4 minuten). Wissel dan van rol: ronde 2, 111 wordt 1000 (2 minuten). Ik klik pas als ze wisselen.
Ik loop rond en luister: de kop zegt vaak "ga naar rechts" tot de band "leeg" zegt. Dan zegt de kop "nu terug". Dat is precies het moment waar het om gaat. Dat zinnetje schrijf ik niet voor ze op.
Bij 111 ontdekken ze dat het getal langer wordt: de kop schrijft een 1 in een leeg vakje links.
-->

---
clicks: 1
---

# Wat moest jij als kop onthouden?

Schrijf het op in één zin.

<v-click>

In welke <Marker>fase</Marker> je zat: naar rechts lopen, of optellen.

</v-click>

<!--
ONTDEKKEN (0:09 tot 0:11). Eerst schrijft iedereen in één zin op een wisbordje wat ze moesten onthouden. Bordjes omhoog, ik lees er drie voor.
Verwacht: "dat ik eerst naar rechts moest", "dat ik nog iets moest doorgeven", "waar ik was". Ik sorteer: alles wat een fase is, schrijf ik op het bord. "Waar ik was" (een plek) is niet nodig: de band weet waar de kop staat.
Dan klik ik. Aan het eind zeg ik: "Je had geen lijst met getallen in je hoofd. Je had maar één ding nodig: in welke fase zit ik."
Lukt dit niet, dan vraag ik: "Stel dat je midden in het getal zit en de band zegt 1. Wat doe je? Hangt dat af van iets anders dan de fase?" Ja: van de fase.
-->

---
layout: statement
build: words
---

# Een fase heet een <Marker>toestand</Marker>

<!--
ONTDEKKEN (0:11). De naam. Eerder (G2.1) was een toestand alleen een naam in de kop. Nu weten ze waarvoor: hij onthoudt in welke fase van het plan je zit.
Ik zeg erbij: de band onthoudt de rest. Zo hoeft de kop zelf bijna niets te onthouden.
Ik verbind dit met B3: ook een eindige automaat onthoudt alleen zijn toestand. Het verschil komt later in de les: de kop kan schrijven en terug.
CONTROLE 1 (wisbordje, doel 1): "Is 'de kop staat op vakje 3' een toestand van de machine, ja of nee?" Goed: nee, vakje 3 is de plek op de band; een toestand is de fase van je plan.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een plan omzetten in een regeltabel
- De machine stap voor stap volgen
- Testen met gewoon geval en randgeval

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na het spel: jullie hebben het idee van de fasen zelf gevonden.
Waarom dit ertoe doet: elk programma in elke taal doet uiteindelijk zoiets. Wie een Turingmachine kan programmeren, begrijpt wat rekenen met alleen lezen, schrijven en stappen betekent. En vandaag leren jullie ook hoe je zo'n machine test: dat heb je nodig voor G2.3 en G2.4.
Elk doel heeft een werkwoord en zegt hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Doel 1 wordt gecontroleerd bij moment 1, 2 en 6 en in het exit-ticket (vraag 1). Doel 2 bij moment 3, 4 en 6. Doel 3 bij moment 5 en in het exit-ticket (vraag 2).
-->

---
clicks: 6
---

# Elke fase wordt een toestand met regels

<script setup>
const regels = ['q0 0 0 → q0', 'q0 1 1 → q0', 'q0 _ _ ← q1', 'q1 1 0 ← q1', 'q1 0 1 ← stop', 'q1 _ 1 ← stop']
const uitleg = [
  'Fase 1, naar rechts lopen: een 0 laat je staan en je loopt door.',
  'Een 1 laat je ook staan. Je blijft in q0.',
  'Leeg vakje: het getal is op. Draai om en begin met optellen: nieuwe toestand q1.',
  'Fase 2, optellen: 1 plus 1 is 0, onthoud 1. Schrijf 0, ga links, blijf in q1.',
  '0 plus 1 is 1, er is niets meer door te geven. Schrijf 1 en stop.',
  'Alles was 1: er komt een cijfer bij. Schrijf 1 in het lege vakje en stop.',
]
</script>

<Turingmachine opbouw band="1011" :regels="regels" :uitleg="uitleg" />

<!--
UITLEG stap 1 (0:12 tot 0:15). Eén nieuw idee: per toestand en per symbool dat je kunt tegenkomen, één regel. Eén klik per regel.
Eerst twintig seconden notatie, uit G2.1: een regel zegt "in deze toestand, bij dit symbool: schrijf dit, ga die kant op, ga naar die toestand". `_` is een leeg vakje. `stop` is de eindtoestand.
Ik denk hardop per klik. Eerst vraag ik steeds: "Welke fase is dit? Welk symbool kan hier staan?" Dan klik ik.
Klik 1: "Fase 1: naar rechts lopen. Ik ben in q0. Bij een 0 laat ik alles staan en loop ik door."
Klik 2: "Een 1 laat ik ook staan. Ik blijf in q0, want ik loop nog."
Klik 3: "Een leeg vakje: het getal is op. Ik ga één vakje naar links en wissel naar q1."
Klik 4: "Fase 2: optellen. 1 plus 1 is 0, en er gaat één naar links. Ik schrijf 0 en blijf in q1: zo onthoud ik die ene."
Klik 5: "Een 0 plus de overdracht is 1. Er gaat niets meer door. Ik schrijf 1 en stop."
Klik 6: "Waren alle cijfers 1, dan leest q1 een leeg vakje. Ik schrijf daar een 1 en stop."
Ik wijs erop dat toestand q0 drie symbolen kan tegenkomen (0, 1, leeg), dus drie regels. Toestand q1 ook. Zes regels in totaal: dat is "de tabel is compleet".
Wat ik nog niet laat zien: meerdere symbolen buiten 0, 1 en leeg, en een machine met meer dan twee toestanden.
CONTROLE 2 (wisbordje, doel 1): "Een tabel voor 0, 1 en leeg heeft in q0 alleen regels voor 0 en 1. Is die tabel compleet, ja of nee?" Goed: nee, de regel voor een leeg vakje ontbreekt.
-->

---
clicks: 1
---

# Toestand q1, de kop leest een 0. Wat gebeurt er?

<script setup>
const regels = ['q0 0 0 → q0', 'q0 1 1 → q0', 'q0 _ _ ← q1', 'q1 1 0 ← q1', 'q1 0 1 ← stop', 'q1 _ 1 ← stop']
</script>

<Turingmachine tabel :regels="regels" />

<Keuze :opties="['Schrijf 0, ga links, blijf in q1', 'Schrijf 1, ga links, stop', 'Schrijf 0, ga rechts, naar q0', 'Geen regel: vastgelopen']" :goed="1" />

<!--
CONTROLE 3 (0:15 tot 0:16). De klas houdt de wisbordjes tegelijk omhoog. Doel 2: een regel opzoeken en uitvoeren.
Goed is B: rij q1, 0 in de tabel.
Wie A kiest, leest de rij van q1 met een 1. Wie C kiest, haalt q1 en q0 door elkaar. Wie D kiest, ziet de rij niet. Dan laat ik een leerling de rij aanwijzen.
Heeft minder dan 80% het goed, dan stel ik dezelfde vraag voor "q0 leest 1" en wijst een leerling de rij aan.
-->

---
clicks: 8
---

# Voer de machine uit op 1011

<script setup>
const regels = ['q0 0 0 → q0', 'q0 1 1 → q0', 'q0 _ _ ← q1', 'q1 1 0 ← q1', 'q1 0 1 ← stop', 'q1 _ 1 ← stop']
</script>

<Turingmachine band="1011" :regels="regels" />

<!--
VOORDOEN (0:16 tot 0:19). Eén klik per stap. Voordat ik klik, zeg ik: "Toestand ..., de kop leest ..., welke regel?" en laat ik een leerling de rij aanwijzen.
Stap 1 tot 4: "q0 leest 1, dan 0, dan 1, dan 1. Ik laat alles staan en loop naar rechts."
Stap 5: "Leeg vakje. Het getal is op, ik draai om en ga naar q1."
Stap 6: "q1 leest 1: schrijf 0, ga links. Ik onthoud de overdracht door in q1 te blijven."
Stap 7: "Nog een 1: weer 0, weer links."
Stap 8: "Nu leest q1 een 0. Schrijf 1, stop. Op de band staat 1100."
Dat zijn acht stappen. Ik zet dat getal op het bord: het komt terug in opdracht 6.
-->

---
clicks: 1
---

# En 111 plus 1? Wat staat er na afloop?

<Keuze :opties="['1000', '0000', 'Vastgelopen', '1110']" :goed="0" />

<!--
CONTROLE 4 (0:19 tot 0:20). Doel 2: voorspellen met de tabel. Eerst schrijft de klas, daarna gaan de bordjes omhoog.
Goed is A: de overdracht loopt door tot buiten het getal en de laatste regel schrijft een 1 in het lege vakje.
Wie B kiest, vergeet de laatste regel (q1, leeg). Wie C kiest, denkt dat er geen regel is: de zesde regel is er juist voor dit geval. Wie D kiest, rekent 7 + 1 niet uit.
De klas zegt waar de 1 komt (links van het getal) voordat ik de volgende slide laat zien.
-->

---
clicks: 8
---

# Voor 111 loopt de kop voorbij het getal

<script setup>
const regels = ['q0 0 0 → q0', 'q0 1 1 → q0', 'q0 _ _ ← q1', 'q1 1 0 ← q1', 'q1 0 1 ← stop', 'q1 _ 1 ← stop']
</script>

<Turingmachine band="111" :regels="regels" />

<!--
VOORDOEN (0:20 tot 0:22). Dezelfde machine, andere invoer. De klas wijst de regel aan, ik klik.
Stap 4: "Leeg vakje rechts, ik draai om." Stap 5 tot 7: "Elke 1 wordt een 0 en de overdracht blijft staan."
Stap 8: "Nu leest q1 een leeg vakje links van het getal. Regel zes: schrijf 1. Het getal is langer geworden: 1000."
Ik zeg waarop de klas let: welke regel wordt nu voor het eerst gebruikt, en waar komt de 1? Een leerling verklaart waarom het getal langer wordt.
Ik zeg hardop: "Dit was de rand. 1011 ging goed, 111 gebruikt een regel die 1011 nooit gebruikte. Daarom test je ook de rand."
Ook 8 stappen, net als 1011. Dat is toeval: 1111 kost er tien.
-->

---
clicks: 1
---

# Bij welke invoer loopt deze machine vast?

<script setup>
const regels = ['q0 0 0 → q0', 'q0 1 1 → q0', 'q0 _ _ ← q1', 'q1 1 0 ← q1', 'q1 0 1 ← stop']
</script>

<Turingmachine tabel :regels="regels" />

<Keuze :opties="['1011', '100', '10', '11']" :goed="3" />

<!--
CONTROLE 5 (0:22 tot 0:24). Doel 3. De regel voor (q1, leeg) ontbreekt in deze tabel. Welke invoer laat de machine vastlopen?
Goed is D (11): alleen als álle cijfers 1 zijn komt q1 bij een leeg vakje. Bij 1011, 100 en 10 stopt de overdracht eerder.
Wie een andere keuze maakt, test een gewoon geval. Ik zeg: "Drie goede tests zeggen niets over de rand. Eén test op de rand wel."
Ik noem ook welke soorten tests dit zijn: gewoon geval (1011), randgeval (111, een lege band). Dezelfde woorden als bij D2.3.
Daarna zeg ik: "Een machine zonder regel voor wat hij tegenkomt, loopt vast. Dat is een fout in het ontwerp, geen stoppen."
Heeft minder dan 80% het goed, dan voer ik deze tabel met de hand uit op 11 tot hij vastloopt.
-->

---
layout: default
---

# Opdracht 2: even of oneven aantal enen?

<script setup>
const start = ['even 0 0 → even', 'even 1 1 → oneven']
</script>

<Turingmachine modus="zelf" bewerkbaar band="1101" begin="even" :regels="start" :venster="11" :invoer-regels="4" />

<!--
BEGELEIDE INOEFENING (0:24 tot 0:30). Deel nu de rest van het werkblad uit. Werkblad opdracht 2. De eerste twee regels staan er al, de klas doet de rest: ik typ wat ze zeggen.
Taak: de machine telt de enen op de band. Is het aantal even, schrijf E achter de rij; is het oneven, schrijf N (van niet even). Beginnen in toestand even, kop op het eerste symbool.
Toestanden hebben namen die zeggen wat ze onthouden: even en oneven. Ik zeg: "Net als bij de automaten in B3: de toestand onthoudt het enige wat nodig is."
De eerste twee regels staan er al. Ik druk op Stap: op 1101 leest even een 1 (naar oneven), dan leest oneven de volgende 1 en daar is geen regel voor: de machine loopt vast na één stap. Dan vraag ik: "Waar loopt hij vast? Welke regel mist?"
De klas dicteert, in deze volgorde:
  oneven 0 0 → oneven
  oneven 1 1 → even
  even _ E ← stop
  oneven _ N ← stop
Daarna Speel af op 1101 (drie enen: N). Ik gebruik hier niet 1001: dat is de vraag van controle 6. Ik begin opnieuw met de knop Opnieuw.
Jij doet (2 minuten): iedereen vult op het werkblad opdracht 2a aan en schrijft voor 1001 op het wisbordje wat de machine schrijft; dat is controle 6 op de volgende slide. Ik laat de eerste twee regels zien (2 minuten), de klas dicteert de rest (2 minuten).
Ik controleer: elke toestand heeft nu drie regels (0, 1, leeg). Zes regels: de tabel is compleet.
-->

---
clicks: 1
---

# Band 1001. Wat schrijft de machine?

<script setup>
const regels = ['even 0 0 → even', 'even 1 1 → oneven', 'even _ E ← stop', 'oneven 0 0 → oneven', 'oneven 1 1 → even', 'oneven _ N ← stop']
</script>

<Turingmachine tabel :regels="regels" />

<Keuze :opties="['E achter de rij', 'N achter de rij', 'Hij schrijft niets', 'Hij loopt vast']" :goed="0" />

<!--
CONTROLE 6 (0:30 tot 0:31). Doel 1 en 2. Tabel uit de vorige slide, nu compleet. De klas houdt de wisbordjes tegelijk omhoog.
1001 heeft twee enen, dus even: E. Goed is A.
Wie B kiest, telt de nullen mee of kijkt alleen naar het laatste cijfer (dat is een 1). Ik laat zien dat de toestand de enen telt, niet het laatste cijfer.
Wie C of D kiest, ziet de regel voor het lege vakje niet.
Ik ga pas door als ongeveer 80% het goed heeft. Anders doe ik het nog een keer met 111 (drie enen: N).
-->

---

# Werk nu zelf verder op het werkblad

- Havo: opdracht 3, 4a–e en 5a
- Vwo: opdracht 4a–e, 6a–c en 7a
- Eerst twee minuten alleen, zonder hulp
- Vast? Eerst je buur, dan ik

Klaar? Verzin een machine; je buur test hem.
Thuis havo: 4f en 5b–d. Thuis vwo: 3, 4f, 6d–e en 7b–c.

<Timer :minuten="13" />

<!--
ZELFSTANDIG WERKEN (0:31 tot 0:44). Begin pas als controle 6 goed ging.
Opdracht 2 (de even-oneven-machine) hebben ze net samen gedaan. Wie nog twijfelt, begint bij opdracht 3.
Tijdsindeling, 13 minuten met opstarten (1 minuut): havo opdracht 3 vijf minuten, 4a tot en met 4e vijf minuten, 5a twee minuten. Vwo: 4a tot en met 4e vijf minuten, 6a tot en met 6c vier minuten, 7a drie minuten. Alles op papier.
Ik zeg de zes punten: wat (de route), hoe (alleen, op papier, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de buur, dan ik), het werk (ik kijk mee, geen cijfer; wat niet af is, is huiswerk) en klaar (zelf een machine verzinnen).
Tijdens het rondlopen vraag ik "Hoe controleer je dat?" of "In welke fase zit je nu?".
Wat niet af is, is huiswerk (zie lesplan).
Gingen controle 5 en 6 slecht, dan doe ik opdracht 3 klassikaal. Wie bij controle 5 of 6 fout had, werkt eerst met mij aan opdracht 3.
Ik loop eerst langs wie bij controle 5 en 6 twijfelde.
-->

---

# Wat neem je mee uit deze les?

Schrijf je antwoorden met je naam op een briefje.

1. Een machine haalt de laatste 1 weg (1111 wordt 111). Noem twee fasen. Schrijf de regels van de eerste.
2. Een tabel heeft alleen regels voor 1 en leeg. Welke invoer loopt vast?
3. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:44 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoord 1: fase 1, naar rechts lopen tot het lege vakje (regels q0 1 1 → q0 en q0 _ _ ← q1); fase 2, een stap terug en de laatste 1 wissen (q1 1 _ → stop). (doel 1)
Antwoord 2: een invoer waar een 0 in staat, bijvoorbeeld 101: de machine leest een 0 in q0 en heeft daar geen regel voor. Dat is een ontbrekende regel: een symbool dat de tabel niet kent. Een test met zo'n symbool vindt dat. (doel 3)
Doel 2 is bij controle 3, 4 en 6 gecontroleerd.
Na de les noteer ik per vraag het percentage goed en fout. Ik sorteer de briefjes op vraag 1: wie hier geen fasen noemt, praat ik de volgende les even bij en laat ik hem de fasen van de plus-één-machine benoemen.
-->

---
layout: end
---

# Stopt elke machine?

Volgende les: het stopprobleem

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op G2.3. Opdracht 4 van het werkblad liet een machine zien die nooit stopt (hij loopt eeuwig naar rechts). "Kun je altijd van tevoren zien of een machine stopt?" Dat is de vraag van volgende week.
-->
