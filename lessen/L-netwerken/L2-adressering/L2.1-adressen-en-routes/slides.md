---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "L2.1 IP-adressen en routes"
info: Informatica havo/vwo, keuzethema L Netwerken, subdomein L2 Internet.
layout: cover
---

# Adressen en routes

Waar zet je de streep in een adres?

<!--
Les L2.1. Vorige les: L1.4 Drukte op het netwerk Volgende les: L2.2 DNS: van een naam naar een IP-adres.
Klaarleggen: wisbordjes en stiften, werkblad L2.1 (één per leerling), exit-tickets.
Voorkennis: het adres Aan staat in de kop internet en een router leest alleen die kop (L1.2); het IPv4-adres als vier getallen van 0 tot en met 255 en de routertabel met "begin van het adres, geef door aan" (E1.7, daar drie getallen als begin, bijvoorbeeld 203.0.113); bits en machten van twee (C4.1). Het practicum L1.5 (alleen vwo) is niet nodig.
-->

---
clicks: 1
---

# Router R1 ziet Aan 203.0.113.9. Waarheen?

Tabel van R1: begin 192.0.2 gaat naar Sam, begin 203.0.113 gaat naar R2. Schrijf de letter op.

<Keuze :opties="['Naar Sam', 'Terug naar de afzender', 'Naar R2', 'Het pakketje valt weg']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit E1.7. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog, daarna klik ik.
Goed: C. Aan staat in de kop internet (L1.2) en R1 leest alleen dat begin: 203.0.113 staat in de tabel, dus R1 geeft door aan R2. R1 weet niet wat daarna komt.
Wie A kiest, leest de verkeerde regel (192.0.2 is Sams eigen netwerk). Wie B kiest, denkt dat een router het pakketje terugstuurt als hij de bestemming niet kent. Wie D kiest, ziet niet dat 203.0.113 in de tabel staat: dan is er een bestemming.
L1.4 beloofde: bij veel antwoorden op vraag 2 van dat exit-ticket (opnieuw sturen helpt wel) begin ik hier met één minuut: "Opnieuw sturen telt mee als extra aanbod, dus een volle rij blijft vol." Dat doe ik vóór de ophaalvraag, als de briefjes het laten zien.
Tweede vraag, mondeling, uit C4.1: "Hoeveel verschillende getallen kun je maken met 8 bits?" (256, dat is 2 tot de macht 8). Ik wacht minstens drie seconden en kies een leerling met een naamstokje; een tweede leerling zegt het antwoord in eigen woorden. Wie 8 of 255 zegt, telt de bits of het grootste getal. Dan herhaal ik kort dat elke bit het aantal verdubbelt. Dat heb ik straks nodig bij de streep.
Ik koppel door: "Het begin was steeds drie getallen. Is dat altijd genoeg?"
-->

---

# Eerst het adres, dan de naam

- Vandaag: hoe groot is een netwerk?
- Vandaag: buur, of via de router?
- Vandaag: welke regel in de tabel wint?
- Volgende les: van naam naar adres

<!--
OVERZICHT (0:02 tot 0:03). Dit is de eerste les van de unit Adressering. Ik laat in twintig seconden zien hoe de unit samenhangt: een pakketje volgt de weg van een naam naar een adres en van een adres naar een route. Vandaag het tweede deel, de drie stappen op het scherm; in L2.2 het eerste (namen en DNS).
Er is geen vraag bij. Leerlingen lezen mee, ik klik niet.
-->

---
layout: statement
build: lines
clicks: 1
---

# 600 apparaten, maar drie getallen als begin geven er 256

Wat doe je als een school meer apparaten heeft?

<!--
ONTDEKKEN (0:03 tot 0:06). Ik zet het probleem neer: de school heeft 600 apparaten (laptops, telefoons, printers, beamers). Elk apparaat heeft een eigen adres nodig. Een begin van drie getallen, zoals 203.0.113, laat er 256 toe: het laatste getal loopt van 0 tot en met 255.
Tweetallen, 2 minuten, wisbordje: "Welk begin geef je de school? Bedenk twee manieren."
Verwachte voorstellen: drie beginnen met drie getallen (bijvoorbeeld 203.0.113, 203.0.114 en 203.0.115: samen 768 adressen), of een begin van twee getallen (65 536 adressen). Beide kan. Twee beginnen met drie getallen is niet genoeg: 2 × 256 = 512. Ik vraag: "Wat is het nadeel?" Drie regels in elke tabel; 65 536 voor 600 is verspilling.
Dan de prikkel: "Kan het begin ook korter of langer dan een heel getal zijn?" Ik laat dat even hangen en zeg nog niets over bits of /22.
-->

---
clicks: 5
---

# Waar zet je de streep voor 600 apparaten?

<Adresbalk adres="10.4.8.77" :stappen="[24, 16, 23, 22, 21]" />

<!--
ONTDEKKEN (0:06 tot 0:11). De 32 bits van het adres 10.4.8.77. Linkerdeel (donker) is het begin dat routers lezen, het rechterdeel (licht) kiest het apparaat. Een getal is 8 bits (E1.7 en C4.1).
Klik 1: streep na 24 bits, dat is het begin van drie getallen: 2 tot de macht 8 is 256 adressen. "Dit is wat we kenden."
Klik 2: streep na 16 bits, twee getallen: 65 536 adressen. "Te veel voor 600?"
Vóór klik 3 vraag ik: "Ik schuif de streep één bit naar links, van 24 naar 23. Hoeveel adressen zijn er dan?" Wisbordje. Goed: 512. Klik 3 toont het. Vóór klik 4 vraag ik: "En nog één bit naar links?" 1 024. Past 600? Ja. Klik 5: 2 048, ook genoeg maar meer verspild.
Ik zeg waarop de klas let: het aantal bits links van de streep en het aantal adressen. Een leerling verklaart wat er met het aantal gebeurt als de streep één bit naar links gaat (het verdubbelt). Dat is de ontdekking. Ik noem het nog niet /22 of netwerkdeel: dat is de volgende slide.
Het 600e apparaat past dus in een begin van 22 bits: 1 024 adressen, 424 over.
-->

---
layout: statement
build: words
---

# Schrijf het begin als <Marker>/22</Marker>: de eerste 22 bits

Het begin heet het netwerkdeel, de rest het apparaatdeel.

<!--
ONTDEKKEN (0:11). De ontdekking krijgt een naam. Het begin heet het netwerkdeel, de rest het apparaatdeel, en het aantal bits van het begin heet de prefixlengte, geschreven als /22 ("slash 22"). Het hele adres met streep: 10.4.8.77/22.
Dit heet CIDR-notatie. Ik noem het woord één keer, de leerlingen hoeven het niet te kennen.
Je ziet het ook in je instellingen: het subnetmasker 255.255.255.0 is dezelfde streep als /24 (24 bits aan). Een andere schrijfwijze, hetzelfde idee. Dat komt terug als extra vraag in opdracht 2d.
Wat E1.7 het begin noemde (drie getallen), is dus /24.
Wisbordvraag (controle 1a): "Is /22 het aantal adressen in het netwerk, ja of nee?" Goed is nee: 22 is het aantal bits van het begin. Wie ja zegt, ziet de prefixlengte als een aantal adressen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Berekenen: aantal adressen bij /28
- Beslissen: direct of via de router
- Kiezen: de langste passende regel

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Waarom dit ertoe doet: zo verdeelt elk bedrijf, elke school en elke provider zijn adressen, en zo beslist elke router in een fractie van een seconde waar een pakketje heen gaat. Het is ook waarom adressen schaars zijn.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 controleren we met controle 1 en 4, doel 2 met controle 2, doel 3 met controle 3 en 5. Alle drie komen terug in het exit-ticket.
-->

---
clicks: 5
---

# Aantal adressen = 2^(32 − n)

Elk bit verdubbelt het aantal. 2^8 is 2 tot de macht 8.

<Voorspel :breed="140" :rijen="[
  { code: '/24', uit: '256', bij: '2^8' },
  { code: '/16', uit: '65 536', bij: '2^16' },
  { code: '/20', uit: '4 096', bij: '2^12' },
  { code: '/30', uit: '4', bij: '2^2' },
  { code: '/18', uit: '16 384', bij: '2^14' },
]" />

<!--
UITLEG stap 1 (0:12 tot 0:15). Eén nieuw idee: het aantal adressen volgt uit de lengte van het apparaatdeel. Apparaatdeel is 32 min n bits, en elke bit verdubbelt.
Vóór elke klik schrijft iedereen de uitkomst op het wisbordje, daarna klik ik. Ik zeg waarop de klas let: 32 min n. Na de rijen verklaart een leerling hoe hij bij /20 aan 4 096 kwam. Bij /20: "32 min 20 is 12, 2 tot de macht 12 is 4 096." Bij /30: 32 min 30 is 2, dus 4.
Een rekenmachine mag. Machten van twee tot en met 2^12 kennen ze uit C4.1.
Hier nog niet: de twee adressen die in de praktijk niet voor apparaten zijn (het eerste en het laatste). Dat is vwo-opdracht 5d. Ook nog niet: n die geen veelvoud van 8 is, op bits uitwerken (alleen vwo).
-->

---
clicks: 1
---

# Hoeveel adressen heeft een netwerk met /28?

<Keuze :opties="['4', '16', '28', '256']" :goed="1" />

<!--
CONTROLE 1 (0:15 tot 0:16). Wisbordjes, tegelijk omhoog, dan klikken. Goed: B. 32 min 28 is 4 bits voor apparaten, 2 tot de macht 4 is 16.
Wie A kiest, geeft het aantal bits (4) in plaats van het aantal adressen. Wie C kiest, geeft n zelf. Wie D kiest, past /24 toe.
Heeft minder dan 80% het goed, dan ga ik terug naar de rijen van de vorige slide en vraag ik hardop: "Hoeveel bits blijven er over voor het apparaat?"
-->

---
clicks: 3
---

# Direct bezorgen of naar de router?

<Buren />

<!--
UITLEG stap 2 (0:16 tot 0:19). Eén nieuw idee: je vergelijkt het netwerkdeel van je eigen adres met dat van de bestemming. Gelijk betekent dezelfde straat: direct bezorgen. Anders ga je via de router van je netwerk, die heet de standaardgateway; die zet er een nieuwe kop verbinding op (L1.2).
Jouw adres is 192.168.5.20/24: de eerste drie getallen zijn het netwerkdeel (gekleurd). Adressen die met 192.168 beginnen zijn voor gebruik binnen een thuis-, school- of bedrijfsnetwerk; op het internet worden ze niet doorgegeven. Dat werkt via NAT, maar daar ga ik nu niet op in.
Vóór elke klik vraag ik: "Hetzelfde netwerkdeel?" De klas let op de gele getallen, dat zijn de verschillen. Na klik 3 verklaart een leerling waarom 192.168.6.20 geen buur is. Klik 1: printer 192.168.5.77, alle drie gelijk, direct. Klik 2: server 203.0.113.80, het eerste getal al anders, naar de router (gele getallen zijn de verschillen). Klik 3: laptop van Daan 192.168.6.20, begint ook met 192.168, maar het derde getal verschilt: ander netwerk!
Dat laatste is de valkuil: "bijna gelijk" is niet gelijk. Het hele netwerkdeel moet overeenkomen.
-->

---
clicks: 1
---

# Sam heeft 192.168.5.20/24. Wie is een buur?

<Keuze :opties="['192.168.6.20', '10.168.5.20', '192.168.5.200', '192.169.5.20']" :goed="2" />

<!--
CONTROLE 2 (0:19 tot 0:21). Wisbordjes, dan klikken. Goed: C. /24 betekent: eerste drie getallen gelijk. Alleen 192.168.5.200 heeft ze alle drie gelijk.
Wie A kiest, ziet dat het begin gelijk lijkt, maar het derde getal verschilt. Wie B of D kiest, vergelijkt maar een deel van het netwerkdeel (het laatste getal 20 klopt, maar dat is het apparaatdeel).
Heeft minder dan 80% het goed, dan klik ik slide 10 nog eens door en vergelijken we per getal hardop.
-->

---
clicks: 9
---

# De langste passende regel wint

<Routekiezer />

<!--
UITLEG stap 3 en VOORDOEN (0:21 tot 0:27). Eén nieuw idee: in een routertabel hebben regels een lengte en meerdere kunnen passen. De router kiest de regel met de langste lengte, dus het meest nauwkeurige begin.
Drie zinnen, bij elke bestemming dezelfde: "Welke regels passen? Welke is het langst? Dat is de route."
Klik 1 tot 3 (10.4.8.77): "Dit adres begint met 10: de /8 past. Het begint met 10.4: de /16 past. Het begint met 10.4.8: de /24 past. De /0 past altijd. Vier passen; de langste is /24, dus R4." Waarom de langste? "Die weet het meest over waar het pakketje heen moet: 10.4.8 is een kleiner gebied dan 10."
Klik 4 tot 6 (10.4.200.9): "/0, /8 en /16 passen. De /24 niet: het derde getal is 200, niet 8. Langste is /16, dus R3."
Klik 7 tot 9 (198.51.100.7): "Alleen /0 past. Die regel past op alles: dat is de standaardroute, het vangnet. Dus R5, richting de rest van het internet."
Ik benoem de standaardroute 0.0.0.0/0: lengte 0, dus altijd de laatste keuze, maar er is altijd een regel, anders zou een pakketje zonder passende regel wegvallen. Dat was in E1.7 nog niet aan de orde.
Hier nog niet: hoe routers aan deze tabel komen.
-->

---
clicks: 1
---

# Pakketje voor 10.4.7.2. Waarheen?

Dezelfde tabel: /0 naar R5, /8 naar R2, /16 naar R3, /24 (begin 10.4.8) naar R4.

<Keuze :opties="['R3', 'R2', 'R4', 'R5']" :goed="0" />

<!--
CONTROLE 3 (0:27 tot 0:28). Wisbordjes, dan klikken. Goed: A (R3). /0, /8 en /16 passen. De /24 met begin 10.4.8 past niet: het derde getal is 7.
Wie C kiest (R4), ziet de 10.4. en vergeet het derde getal te vergelijken. Wie B kiest (R2), neemt de eerste regel die past in plaats van de langste. Wie D kiest (R5), neemt de standaardroute terwijl er een betere regel is.
Heeft minder dan 80% het goed, dan klik ik slide 12 nog eens door met 10.4.200.9 en zeg ik bij elke regel hardop "past of past niet".
Wisbordvraag (controle 3b): "Is 10.4.0.0/16 de standaardroute, ja of nee?" Goed is nee: de standaardroute is 0.0.0.0/0, de regel die op alles past.
-->

---
clicks: 1
---

# Een bedrijf heeft 3000 apparaten. Welke lengte?

Kies het kleinste netwerk waar alle apparaten in passen.

<Keuze :opties="['/19', '/21', '/20', '/22']" :goed="2" />

<!--
CONTROLE 4 (0:28 tot 0:30). Wisbordjes, dan klikken. Goed: C (/20). Zoek de kleinste macht van twee die 3000 aankan: 2^11 is 2 048 (te weinig), 2^12 is 4 096. Dus 12 bits voor apparaten: n is 32 min 12, is 20.
Wie A kiest (/19): 8 192 adressen, dat past wel maar is dubbel zoveel als nodig. Wie B kiest (/21): 2 048, te weinig. Wie D kiest (/22): 1 024, veel te weinig.
Heeft minder dan 80% het goed, dan zet ik een tabel op het bord van /24 tot /19 met bij elk het aantal adressen.
-->

---
clicks: 2
---

# Samen: kies de route op je werkblad

Opdracht 1. De router van Noors school heeft vier regels.

Welke regel wint voor 10.4.8.200, 10.4.9.1 en 10.7.7.7?

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Naar welke router gaat het pakketje voor 10.4.9.1? Schrijf de naam op je wisbordje.

</div>

<div v-click class="les-bijschrift" style="font-size: 28px; color: var(--c-forest); font-weight: 700">

R3: de /16 past, de /24 niet.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:30 tot 0:35). Tabel van de school staat op het werkblad (opdracht 1): /0 naar R1, /8 naar R2, /16 naar R3, /24 voor 10.4.8 naar R4.
Ik doe 10.4.8.200 voor (1 minuut): "Welke regels passen? /0, /8, /16 en /24. De langste is /24, dus R4." Wij doen 10.4.9.1 in tweetallen (2 minuten). Jij doet 10.7.7.7 alleen (2 minuten). Dat zijn 1a, 1b en 1c op het werkblad.
Dan wisbordje: naar welke router gaat 10.4.9.1? Goed: R3 (/0, /8 en /16 passen, /24 niet want 9 is niet 8). Klik 1 toont de vraag voor het wisbordje, klik 2 het antwoord.
Wie R4 schrijft, vergelijkt het derde getal niet. Wie R2 schrijft, kiest de eerste die past. Wie R1 schrijft, kiest de standaardroute.
Heeft minder dan 80% het goed, dan doe ik opdracht 1d klassikaal.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: 2, 3, 4
- Vwo: 2b, 3, 5
- Eerst twee minuten alleen, zonder hulp
- Vast? Eerst je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Lastig? Begin met 1d. Klaar? 2c en 2d.

</div>

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:47). Begin pas als controle 4 en 5 goed gingen. Anders doe ik opdracht 1d klassikaal en kort ik de tijd in tot 9 minuten.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 2c en 2d, daarna 6).
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 1d. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Opdracht 6 (Python met het pakket ipaddress) is huiswerk.
-->

---

# Wat neem je mee uit deze les?

1. Hoeveel adressen heeft een netwerk met /26?
2. Zit 172.16.40.9 in hetzelfde /16-netwerk als 172.16.200.1?
3. Een tabel heeft 10.0.0.0/8 naar R2 en 10.4.0.0/16 naar R3. Waarheen gaat 10.4.1.1?

<!--
EXIT-TICKET (0:47 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1. 2^(32-26) = 2^6 = 64 (doel 1). 2. Ja, de eerste twee getallen (172.16) zijn gelijk (doel 2). 3. R3: beide regels passen, de /16 is langer (doel 3).
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 3, dan begin ik L2.2 met één minuut over de langste passende regel.
-->

---
layout: end
---

# Hoe komt een naam aan een adres?

Volgende les: namen zoeken met DNS

<!--
AFSLUITING (0:49). Vooruitblik op L2.2. Niemand typt 203.0.113.80 in. Je typt een naam. Hoe weet je telefoon welk adres erbij hoort, als er niet één telefoonboek is?
-->
