---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "G2.4 Practicum: een moeilijk probleem aanpakken met een programma"
info: Informatica havo/vwo, keuzethema G Algoritmiek, berekenbaarheid en logica, subdomein G2 Berekenbaarheid.
layout: cover
---

# Een moeilijk probleem aanpakken

Hoe weet je hoe lang iets duurt zonder te wachten?

<!--
Les G2.4. Vorige les: het stopprobleem (G2.3). Volgende les: de eindopdracht (G2.5), waarin de meetkaart van vandaag het bewijs is.
Klaarleggen: werkblad G2.4 (één per leerling, met de meetkaart), wisbordjes en stiften, het bestand rondreis.py en rugzak.py op elke computer (of in de leeromgeving), exit-tickets.
Ik zet de computers voor het begin van de les aan: opstarten kost anders drie minuten van het practicum.
Ik doe vandaag niet meer dan de leerlingen aankunnen: het is een practicum. De instructie duurt 23 minuten, de opzet 2 en het werk 20.
-->

---
clicks: 1
---

# Route 26, beste 20. Hoeveel procent langer?

<Keuze :opties="['6%', '23%', '30%', '77%']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit G1.5: de kwaliteit van een heuristiek.
Iedereen schrijft een letter op het wisbordje. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C: het verschil is 6, en 6 gedeeld door de beste (20) is 30%.
Wie A kiest, geeft het verschil als percentage. Wie B kiest, deelt door de lange route (6 : 26). Wie D kiest, rekent 20 : 26.
Brugzin: "Vorige les was het onmogelijk: geen programma, nooit. Vandaag het andere geval: er is wel een programma, maar het is te traag." Dan: "Vandaag meet je zelf hoe goed zo'n regel is. En eerst: hoe lang duurt het als je alles probeert?"
Tweede vraag mondeling, uit D1.8 (een eerdere unit): "Welke getallen krijgt i in `for i in range(5, 9)`?" Goed: 5, 6, 7 en 8. Dat heb ik straks nodig bij het aanpassen van de lus in stap 1. Ik kies een leerling met het naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen.
-->

---
clicks: 4
---

# Hoe lang duurt het met 11 steden?

<MeetVoorspel spoor="rondreis" />

<!--
ONTDEKKEN (0:03 tot 0:09). De klas voorspelt eerst, daarna kijken we. Ik heb het programma met 8, 9 en 10 steden laten draaien (rondreis.py, alle routes proberen).
Klik 0: de tijden. Ik zeg: "Mijn laptop deed 10 steden in 1,7 seconden. Schrijf op je bordje hoe lang 11 steden duurt." Ze doen dat alleen, in tien seconden. Bordjes omhoog, ik noteer twee of drie schattingen op het bord.
Ik zeg waarop de klas let: hoeveel keer zoveel routes elke rij heeft en hoeveel keer zoveel tijd. Een leerling verklaart waarom 11 steden ongeveer tien keer zoveel kost als 10.
Klik 1: de kolom met het aantal keer zoveel routes. Ik vraag: "Wat valt je op?" (8 keer, 9 keer: steeds een stad meer dan hierboven). Ik vraag: "Wat wordt de volgende?" (10 keer).
Klik 2: de voorspelling: ongeveer 17 seconden. Vergelijk met de schattingen op het bord.
Klik 3: gemeten 21 seconden. Dat is iets langer: het nakijken van een route kost bij meer steden ook meer werk. Maar de orde van grootte klopt, en daar gaat het om.
Klik 4: nu hoef ik niet meer te draaien. 12 steden 3 minuten, 13 steden 37 minuten, 15 steden bijna vijf dagen. Zo ver kom je op een laptop met rondreis.py niet.
Ik stel de hele les de vraag: "Waarom hoef je het grote geval niet te draaien?"
-->

---
layout: statement
build: words
---

# Meet klein. <Marker>Reken door</Marker> naar groot.

<!--
ONTDEKKEN (0:09). De ontdekking in één zin, die de tabel net liet zien: bij elke stad erbij weet je hoeveel keer zoveel werk het wordt: 8, 9, 10 keer. Zo voorspel je een tijd die je nooit hoeft af te wachten.
Een leerling zegt de regel in eigen woorden. Daarna de doelen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De grens van een minuut doorrekenen
- De kwaliteit op drie kaarten uitrekenen
- Je uitkomsten op een meetkaart samenvatten

</Stagger>

<!--
DOELEN (0:09 tot 0:10). De doelen komen na de ontdekking: de leerlingen hebben meten en doorrekenen dan al gezien.
Waarom dit ertoe doet: wie een probleem krijgt, moet kunnen zeggen of een computer het gaat redden, zonder een week te wachten. Daar gaat de eindopdracht (G2.5) over.
Elk doel heeft een werkwoord en zegt hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Doel 1 controleer ik bij controle 1 en 2, doel 2 bij controle 3 en 4, doel 3 bij het aftekenen van mijlpaal 3 en in het exit-ticket.
-->

---
clicks: 2
---

# Dezelfde aanpak bij de rugzak

<MeetVoorspel spoor="rugzak" />

<!--
VOORDOEN, hardop denken (0:10 tot 0:14). Eén klik per denkstap. Ik zeg steeds: "Wat heb ik gemeten? Met hoeveel keer zoveel groeit het? Wat volgt daaruit?"
Klik 0: "Ik heb rugzak.py laten draaien met 14, 16 en 18 voorwerpen. Dat is alle 2 tot de n rugzakken proberen. 18 voorwerpen duurt 0,61 seconden."
Klik 1: "Wat is de factor? 0,14 gedeeld door 0,036 is 3,9. 0,61 gedeeld door 0,14 is 4,4. Twee voorwerpen erbij: elke keer verdubbelen, dus 2 maal 2, vier keer zoveel. Mijn meting zegt iets meer dan vier. Ik neem mijn laatste factor, 4,4: dan ga ik niet te optimistisch rekenen."
Klik 2: "20 voorwerpen: 0,61 maal 4,4 is 2,7 seconden. 22: nog een keer 4,4: 12 seconden. 24: 52 seconden. 26: bijna vier minuten."
Ik zeg waarop de klas let: de factor per rij en wat daarna met de tijd gebeurt. Een leerling verklaart waarom ik de laatste factor neem.
Ik zeg erbij: "De voorspelling valt meestal iets te laag uit, want de factor loopt een beetje op. Voor de grens maakt dat weinig uit."
De controle (20 voorwerpen duurt echt 2,9 seconden) laat ik op de slide met de grens zien, na controle 1.
-->

---
clicks: 1
---

# 14 voorwerpen: 0,04 s. 16 voorwerpen: 0,16 s. En 20?

<Keuze :opties="['0,3 s', '2,6 s', '0,64 s', '10 s']" :goed="1" />

<!--
CONTROLE 1 (0:14 tot 0:15). Doel 1. De klas houdt de wisbordjes tegelijk omhoog.
Factor: 0,16 gedeeld door 0,04 is 4 per twee voorwerpen. Van 16 naar 20 zijn twee stappen: 0,16 maal 4 maal 4 is 2,6 seconden.
Wie A kiest, deelt in plaats van te vermenigvuldigen. Wie C kiest, rekent één stap (16 naar 18). Wie D kiest, rekent drie stappen of vier keer per voorwerp.
Heeft minder dan 80% het goed, dan doe ik slide 6 nog een keer en zet ik de stappen op het bord: 16 naar 18 is één keer 4, 18 naar 20 nog een keer.
-->

---
clicks: 0
---

# Grens van een minuut: 24 voorwerpen

<MeetVoorspel spoor="rugzak" :vast="3" />

<!--
UITLEG stap 2 (0:15 tot 0:17). Eén nieuw idee: de grens. "Haalbaar" is geen gevoel, het is een getal: de grootste n waarvoor alles proberen binnen de tijd klaar is die je kunt wachten. Vandaag nemen we een minuut.
Ik wijs de blauwe lijn aan: 24 voorwerpen, 52 seconden. Eén voorwerp erbij is twee keer zoveel: 104 seconden, dus 25 is te veel.
Controle van de voorspelling: 20 voorwerpen duurde echt 2,9 seconden (2,7 voorspeld). Dichtbij genoeg om de grens te bepalen. Op jullie computer is de grens misschien 23 of 25: dat is goed, de computer is anders.
Wat hier niet bij komt: de grens van een dag (dat is de vwo-uitbreiding op het werkblad), en slimmere methoden dan alles proberen.
-->

---
clicks: 1
---

# Rondreis: tot hoeveel steden binnen een minuut?

11 steden duren 17 s, 12 steden duren 3 min.

<Keuze :opties="['10 steden', '12 steden', '15 steden', '11 steden']" :goed="3" />

<!--
CONTROLE 2 (0:17 tot 0:18). Doel 1. De klas houdt de wisbordjes tegelijk omhoog.
11 steden is ongeveer 17 seconden, 12 steden 3 minuten. De grens is de grootste n die nog binnen een minuut kan: 11.
Wie A kiest, neemt een veilig getal en houdt geen rekening met 11 steden (17 seconden). Wie B kiest, kijkt naar de kolom en neemt de eerste tijd die langer is dan een minuut. Wie C kiest, heeft de tijd niet bekeken.
Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld op het bord met de rugzak (25 voorwerpen is 104 s, dus de grens is 24).
-->

---

# Zo meet je hoe goed gulzig is

| kaart | beste | gulzig | procent langer |
| --- | --- | --- | --- |
| A | 40 | 40 | 0% |
| B | 50 | 60 | 20% |
| C | 30 | 33 | 10% |

Rondreis, procent langer: (gulzig min beste) : beste × 100.
Rugzak, procent van het beste: gulzig : beste × 100.

<!--
UITLEG stap 3 (0:18 tot 0:20). Eén nieuw idee: de kwaliteit meet je op meer dan één kaart. De formule kennen ze uit G1.5; ik haal hem alleen op.
Ik doe kaart B samen op het wisbordje en help met een vraag ("Wat is het verschil, en waardoor deel je?"): 10 meer dan de beste, 10 gedeeld door 50 is 20%. Ik zeg: "Procent langer: het verschil gedeeld door de beste, nooit door de lange."
Spoor B (rugzak): daar is groter beter. Gulzig 55, beste 58: 55 : 58 × 100 is 95% van het beste. Ik zeg: "Rondreis wil laag, rugzak wil hoog: bij de rondreis kijk je naar procent langer, bij de rugzak naar procent van het beste."
Dit zijn mijn eigen voorbeeldgetallen, niet die van het bestand. De leerlingen rekenen straks hun eigen kaarten uit.
-->

---
clicks: 1
---

# Beste 60, gulzig 72. Hoeveel procent langer?

<Keuze :opties="['20%', '12%', '83%', '120%']" :goed="0" />

<!--
CONTROLE 3 (0:20 tot 0:21). Doel 2. De klas houdt de wisbordjes tegelijk omhoog.
Verschil 12, gedeeld door 60 is 0,2: 20%.
Wie B kiest, geeft het verschil of deelt door 100. Wie C kiest, rekent 60 : 72 (het procent van de lange route). Wie D kiest, rekent 72 : 60 en vergeet het stuk eraf te halen.
Heeft minder dan 80% het goed, dan rekenen we kaart B van slide 10 nog een keer samen uit en stel ik de vraag opnieuw.
-->

---
clicks: 1
---

# Op één kaart is gulzig precies de beste. Is dat genoeg?

<Keuze :opties="['Dan is de regel altijd de beste', 'Dan is de regel nooit slecht', 'Nee: meet nog een paar kaarten', 'Dan is de regel slecht']" :goed="2" />

<!--
CONTROLE 4 (0:21 tot 0:23). Doel 2. De klas houdt de wisbordjes tegelijk omhoog.
Goed is C. Eén kaart bewijst niets: de gulzige regel kan toevallig goed zitten. In de bestanden zie je het: bij de rondreis is de ene kaart 3% langer, een andere 23%.
Wie A of B kiest, concludeert uit één meting. Wie D kiest, doet hetzelfde de andere kant op.
Ik zeg de les erachter: een meting is pas een bewijs als je hem op meer dan één geval doet, en nog steeds geen garantie voor alle gevallen. Daarom blijft "goed genoeg" een oordeel en geen wet. Dit komt terug in de eindopdracht.
Heeft minder dan 80% het goed, dan leg ik kaart A en B van slide 10 naast elkaar: dezelfde regel, 0% en 20%.
-->

---

# Aan het werk: vier stappen

1. Meet en voorspel
2. Zoek je grens van een minuut
3. Meet de gulzige regel op drie kaarten
4. Vul je meetkaart in

Eerste twee minuten: geen hulp. Vast? Eerst je buur, dan ik.

Vwo: meetkaart af? Doe 2d.<br>Thuis havo: 2c. Thuis vwo: 2d tot en met 2f, 3e en 3f.

<!--
OPZET (0:23 tot 0:25). Nu pas deel ik het werkblad uit. Ik zeg ook dat dit practicum meetelt voor het cijfer van thema G, samen met de eindopdracht (G2.5). Ik begin pas als controle 1 tot en met 4 goed gingen. Zo niet, dan herhaal ik stap 1 klassikaal op slide 3 of 6 en kort ik het practicum met twee minuten in.
Tweetallen. Elk tweetal kiest een spoor: A is de rondreis (rondreis.py), B is de rugzak (rugzak.py). Ik zeg: "Spoor A als je graag met afstanden werkt, B als je graag met punten rekent. Het maakt niet uit."
Het werkblad heeft per stap een tabel. Eén meetkaart per leerling: jullie meten samen, ieder vult zijn eigen kaart in.
Ik zeg de zes punten van de instructie: wat (de vier stappen en je spoor), hoe (in een tweetal, de eerste twee minuten zonder hulp van mij), hoe lang (de timer, 20 minuten), hulp (eerst de buur, dan ik), het werk (ik teken mijlpaal 2 af en geef opmerkingen, geen cijfer; de meetkaart neem je mee naar G2.5) en klaar (opdracht 4b).
Stap 1 kost zes minuten, stap 2 vier, stap 3 zes, stap 4 vier. Wie op 0:35 nog bij stap 1 zit, slaat stap 2 en 3 niet over maar doet alleen de eerste regel.
-->

---

# Drie mijlpalen, drie handtekeningen

<MijlpalenG2 :nu="1" />

<Timer :minuten="20" />

<!--
PRACTICUM (0:25 tot 0:45). Ik zet de klok op 20 minuten en klik op start.
Mijlpaal 1: de voorspelling klopt (stap 1). Een tweetal in de buurt tekent af en controleert: heeft het tweetal de tijd van de volgende n voorspeld, daarna gemeten, en is het verschil kleiner dan een factor twee?
Mijlpaal 2: de kwaliteit is gemeten (stap 3). Ik teken af. Ik stel één regelvraag per tweetal en wijs aan wie antwoordt: "Wat betekent het percentage bij deze kaart of set?" of "Waarom meet je op drie kaarten?"
Mijlpaal 3: de meetkaart is af (stap 4). Het buurtweetal tekent af. De meetkaart neem je mee naar de volgende les: het is je bewijs in de eindopdracht.
Tijdbewaking: 0:30 "Je hebt je eerste tabel. Heb je voorspeld voordat je gemeten hebt?" 0:36 "Wie is bij stap 3?" 0:41 "Nog vier minuten. Vul je meetkaart in, ook als niet alles af is: schrijf op wat je niet weet."
Ik loop eerst langs de leerlingen die bij controle 1 of 2 twijfelden. Wie bij een controle fout had, werkt de eerste minuten met mij aan stap 1. Bij het rondlopen vraag ik "Hoe controleer je dat?" of "Hoe kom je aan deze factor?". Haalbaar in 20 minuten: stap 1 tot en met 4. Havo mag stap 2c thuis afmaken; de vwo-delen (de grens van een dag, 2d tot en met 2f, en het aantal stappen, 3e en 3f) zijn huiswerk. Een vwo-leerling met een volle meetkaart maakt 2d al in de les.
-->

---

# Exit-ticket

1. 13 steden duren 40 minuten. Hoe lang duren 14 steden?
2. Beste 40, gulzig 46. Hoeveel procent langer?
3. Schrijf je grens van een minuut op

<!--
AFSLUITING (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur. Vraag 1 gaat over doel 1 (antwoord: 13 × 40 = 520 minuten, bijna 9 uur). Vraag 2 over doel 2 (antwoord: 15%). Vraag 3 over doel 3: de grens van de eigen meetkaart, met de n en de tijd erbij.
Na de les noteer ik per vraag het percentage goed en fout. Ik sorteer de briefjes op vraag 1: wie 41, 53 of 80 minuten schrijft, telt op of verdubbelt in plaats van keer 13 te doen; die leerlingen krijgen aan het begin van G2.5 één extra voorspelling.
De meetkaart en het werkblad gaan mee naar huis. Ik neem ze in aan het eind van G2.5, samen met het advies.
-->

---
layout: statement
---

# Haalbaar, te traag of onmogelijk?

<!--
VOORUITBLIK (0:49 tot 0:50). Vandaag heb je gemeten wat een moeilijk probleem kost. In G2.5 adviseer je iemand: voor drie problemen zeg je of een computer het kan, of het te traag is, of het nooit kan. Dan gebruik je je meetkaart.
Ik stel een vraag zonder antwoord: "Wat is erger: een probleem dat honderd jaar duurt, of een probleem dat nooit klaar komt?"
-->
