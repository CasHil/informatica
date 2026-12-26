---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "E1.3 Hoe een processor je programma uitvoert"
info: Informatica havo/vwo, domein E Architectuur, subdomein E1 Decompositie.
layout: cover
---

# Ophalen en uitvoeren

Hoe weet een processor wat hij moet doen?

<!--
Les E1.3. Vorige les: E1.2 Processor en geheugen. Volgende les: E1.4 Wat doet het besturingssysteem?.
Klaarleggen: wisbordjes en stiften, werkblad E1.3 (één per leerling, met de twee geheugenbladen achteraan), kladpapier, exit-tickets.
Woorden uit eerdere lessen: fysieke laag (E1.1); adres, inhoud, werkgeheugen, LEES, SCHRIJF (E1.2). Vandaag zitten we nog steeds in de fysieke laag.
-->

---
clicks: 1
---

# A is 9. Wat doet SCHRIJF A naar 4?

<Keuze :opties="['Leest adres 4 naar A', 'Zet 9 op adres 4', 'Telt 9 en 4 op', 'Wist het vakje A']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit E1.2. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. SCHRIJF zet de inhoud van A in het geheugen, op adres 4.
Wie A kiest, draait lezen en schrijven om. Lezen gaat van het geheugen naar de processor, schrijven andersom.
Wie C kiest, ziet "A" en "4" als getallen om te rekenen. 4 is een adres, geen getal om mee te rekenen.
Wie D kiest, denkt dat schrijven het vakje van de processor leegmaakt. A houdt zijn getal; alleen adres 4 verandert.
Tweede vraag mondeling, uit D1.7: "Wanneer stopt een while-lus?" (als de voorwaarde onwaar wordt). Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Dat heb ik straks nodig bij STOP.
Was minder dan 80% goed bij vraag 2 van het exit-ticket van E1.2, dan doe ik eerst één extra reeks op het bord: LEES 1 naar A (adres 1 bevat 3), A = A + A, SCHRIJF A naar 4 (6).
Mondeling: "Vorige les gaf ik jullie de opdrachten: LEES, SCHRIJF, A = A + B. Een echte processor krijgt zijn opdrachten niet van mij. Vandaag zoeken we uit van wie dan wel."
-->

---
layout: statement
---

# Wie vertelt de processor wat hij moet doen?

Speel met je buur voor processor en geheugen.

<!--
ONTDEKKEN (0:03 tot 0:04). Ik zeg de regels hardop en laat de slide staan.
"Tweetallen. De een is de processor, de ander is het geheugen. Het geheugen houdt een blad vast met twaalf cellen: een geheugenblad achteraan het werkblad. De processor mag dat blad niet zien.
De processor mag aan het geheugen maar twee dingen vragen: wat staat er in cel 5? En: zet dit getal in cel 5. Het geheugen antwoordt alleen op die vragen.
Het programma staat vanaf cel 0 in het geheugen. De processor heeft alleen kladpapier en zes opdrachten die hij kan uitvoeren. Op de volgende slide zie je die zes. De processor voert het programma uit tot hij STOP tegenkomt."
Ik zeg de woorden teller, ophalen en decoderen nog niet. De leerlingen moeten zelf merken wat ze moeten bijhouden.
-->

---
clicks: 0
---

# Dit zijn de zes opdrachten van de machine

<MiniMachine modus="kaart" />

<!--
ONTDEKKEN (0:04 tot 0:06). Dit is de opdrachtenkaart. Ik lees ze langzaam voor. De leerlingen mogen de kaart ook op het werkblad bekijken.
"n is een celnummer. LAAD n: de inhoud van cel n gaat in A. TEL n: tel die inhoud bij A op. AFTREK n: trek hem af. BEWAAR n: zet A in cel n. SPRING n: dat zien we later, nu even niet. STOP: de machine houdt op."
Eén ding eerst: deze machine heeft één rekenvakje, A, dat begint op 0. Vorige les hadden we A en B. Dat rekenvakje krijgt straks een officiële naam.
En: een cel is wat we vorige les een vakje noemden; het celnummer is het adres.
Ik zeg tegen de leerlingen: "Het programma in jullie blad gebruikt alleen LAAD, TEL, AFTREK, BEWAAR en STOP."
Controle: ik vraag één leerling "Wat doet BEWAAR 11?" (A in cel 11 zetten).
-->

---
clicks: 0
---

# Speel de processor

<Timer :minuten="7" />

Ronde 1: wat komt er in cel 11? Schrijf het op. Klaar? Wissel van rol voor ronde 2.

<!--
ONTDEKKEN (0:06 tot 0:13). Werkblad opdracht 1. Zeven minuten: ronde 1 duurt ongeveer 3 minuten, daarna wisselen ze van rol voor ronde 2 (het tweede geheugenblad, andere getallen).
Ronde 1 geheugenblad 1: cel 0 tot 4: LAAD 8, TEL 9, AFTREK 10, BEWAAR 11, STOP; cel 8 = 7, cel 9 = 5, cel 10 = 3. Uitkomst in cel 11: 9.
Ronde 2 geheugenblad 2: dezelfde opdrachten, cel 8 = 9, cel 9 = 4, cel 10 = 6. Uitkomst in cel 11: 7.
Ik loop rond en zeg niets over hoe het moet. Ik let op: wat schrijven ze op klad? Meestal twee dingen: een getal (A) en een celnummer (waar ben ik). Sommigen vragen steeds "wat staat er in cel 0?" en daarna cel 1, 2, ... Dat is precies wat ik straks wil laten benoemen.
Vragen die helpen: "Hoe weet je welke opdracht de volgende is?" "Wat moet je opschrijven om niet kwijt te raken waar je bent?"
Na zeven minuten stop ik, ook als niet iedereen klaar is.
-->

---
clicks: 0
---

# Je hield twee dingen bij

<MiniMachine namen />

<!--
UITLEG stap 1 (0:13 tot 0:15). Voordat ik naar deze slide ga, vraag ik de klas: "Wat stond er op je klad?" Verwachte antwoorden: een getal waarmee je rekende, en een nummer van waar je was in het programma.
Dan geef ik de namen. Eén nieuw idee: de processor heeft twee dingen die hij zelf bijhoudt.
"Het getal waarmee je rekent heet de accumulator, A. Het is een register, zoals A en B vorige les."
"Het nummer van de cel waar je volgende opdracht staat heet de programmateller, ik zeg kortweg teller. Die springt niet uit zichzelf: de processor zet hem één verder."
Ik zeg ook dat de teller een gewoon getal is dat naar een cel wijst, net als een adres. Nog niet: hoe de teller in de processor is gebouwd.
-->

---
clicks: 4
---

# Elke opdracht gaat in drie stappen

<Stagger :at="1">

- Ophalen: lees de opdracht, teller plus 1
- Decoderen: wat moet er gebeuren, waar?
- Uitvoeren: doe het
- Dan begint hij opnieuw

</Stagger>

<!--
UITLEG stap 2 (0:15 tot 0:17). Eén nieuw idee: dit zijn de drie stappen die jullie zelf deden, nu met namen. Per klik één regel; ik laat de leerlingen zeggen wat zij op dat moment deden.
Klik 1: "Ophalen: jullie vroegen aan het geheugen: wat staat in cel 0? Dat antwoord is de opdracht. En jullie zetten de teller één verder, zodat je wist waar de volgende stond."
Klik 2: "Decoderen: wat staat er? LAAD 8. Dat betekent: A wordt de inhoud van cel 8. Eerst begrijpen, dan doen."
Klik 3: "Uitvoeren: de inhoud van cel 8 naar A."
Klik 4: "En dan weer van voren af aan, tot STOP. Dat is alles wat een processor doet: dit, heel veel keer per seconde."
Nog niet: hoe snel (klokfrequentie), meerdere kernen, en hoe het decoderen in de chip werkt.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De drie stappen in volgorde noemen
- Een programma van de machine uitvoeren
- Voorspellen wat een sprong doet

</Stagger>

<!--
DOELEN (0:17 tot 0:18). De doelen komen na het spel: de leerlingen hebben de drie stappen net zelf gedaan.
Waarom dit ertoe doet: elk programma dat je schrijft, ook je Python-programma's van D1, wordt uiteindelijk zo uitgevoerd: een voor een, door een processor die ophaalt en uitvoert. Wie dit snapt, begrijpt waarom een computer niets "van zichzelf" doet.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria voor het exit-ticket.
Doel 1 komt terug bij controle 1 en 2, doel 2 bij de voorbeelden en controle 4, doel 3 bij controle 3 en 4. Alle drie staan in het exit-ticket.
-->

---
clicks: 1
---

# Wat is de goede volgorde?

<Keuze :opties="['Uitvoeren, ophalen, decoderen', 'Ophalen, uitvoeren, decoderen', 'Decoderen, ophalen, uitvoeren', 'Ophalen, decoderen, uitvoeren']" :goed="3" />

<!--
CONTROLE 1 (0:18 tot 0:20). De bordjes gaan tegelijk omhoog. Doel 1.
Goed: D. Eerst moet de opdracht er zijn (ophalen), dan begrijp je hem (decoderen), dan doe je hem.
Wie A of C kiest, zet uitvoeren of decoderen voor het ophalen. Ik vraag: "Wat is er om uit te voeren als je hem nog niet hebt opgehaald?"
Wie B kiest, voert uit voordat hij de opdracht begrijpt. Ik vraag: "Wat doe je bij LAAD 8 als je niet weet wat LAAD betekent?"
Heeft minder dan 80% het goed, dan doe ik de drie stappen nog één keer met de klas. Bij elke stap zegt een leerling wat hij deed in het spel.
Meteen daarna, duim omhoog of omlaag: "Is het getal 7 in cel 8 een opdracht?" (nee)
-->

---
clicks: 15
---

# Eén programma, stap voor stap

<MiniMachine />

<!--
VOORDOEN (0:20 tot 0:25). Elke klik is één stap, dus drie klikken per opdracht. Voor klik 1, 4, 7, 10 en 13 vraag ik: "Welke opdracht haal ik nu op, en waar staat de teller daarna?" Twee leerlingen gokken.
Beginstand: "Het programma staat in cel 0 tot en met 4. De getallen 7, 5 en 3 staan in cel 8 tot en met 10. De teller staat op 0."
Klik 1: "Ophalen: ik lees cel 0. Daar staat LAAD 8. Ik zet de teller op 1, want dan weet ik waar de volgende opdracht staat."
Klik 2: "Decoderen: LAAD 8 betekent: de inhoud van cel 8 naar A."
Klik 3: "Uitvoeren: cel 8 bevat 7, dus A wordt 7."
Klik 4: "Ophalen: ik kijk waar de teller staat. Op 1. Cel 1 bevat TEL 9. Teller wordt 2."
Klik 5: "Decoderen: TEL 9: tel de inhoud van cel 9 bij A op."
Klik 6: "Uitvoeren: 7 plus 5 is 12. A is 12."
Klik 7 tot 9 (AFTREK 10): "Teller 2, cel 2: AFTREK 10. Teller wordt 3. Trek de inhoud van cel 10 af: 12 min 3 is 9."
Klik 10 tot 12 (BEWAAR 11): "Teller 3, cel 3: BEWAAR 11. Teller wordt 4. Nu schrijf ik: cel 11 krijgt de 9. Alleen hier verandert het geheugen."
Klik 13 tot 15 (STOP): "Teller 4, cel 4: STOP. Teller wordt 5. De machine houdt op."
Ik zeg zelf twee keer hardop: "Ophalen: de teller zegt waar. Decoderen: wat moet ik doen? Uitvoeren: doen." Opdrachten en getallen staan allebei in het geheugen. De processor weet het verschil omdat de teller naar de opdrachten wijst.
De klas let op de teller en op A. Na klik 15 verklaart een leerling (naamstokje) waarom de teller al bij het ophalen één verder gaat; een tweede leerling zegt het in eigen woorden na. Ik loop elke opdracht regel voor regel na en noem de waarden hardop; haakt iemand af, dan doe ik die opdracht nog eens in drie stappen met de klas.
Vanaf klik 4 schrijft iedereen eerst op wat de teller en A na deze opdracht zijn. Daarna klik ik de drie stappen achter elkaar door.
-->

---
clicks: 1
---

# AFTREK 10 staat in cel 2. Wat wordt de teller?

<Keuze :opties="['3', '2', '10', '12']" :goed="0" />

<!--
CONTROLE 2 (0:25 tot 0:27). Doel 1 en 2.
Goed: A (3). Bij het ophalen lees je cel 2 en zet je de teller één verder, op 3.
Wie B kiest, laat de teller staan op de cel van de opdracht. De teller gaat al bij het ophalen vooruit; dan ga ik terug naar klik 7 van slide 10.
Wie C kiest, neemt het adres uit de opdracht (10) als teller. Het getal bij de opdracht zegt waar de gegevens staan, niet waar de volgende opdracht staat.
Wie D kiest, neemt de waarde van A. A is een getal om mee te rekenen, de teller een celnummer.
Heeft minder dan 80% het goed, dan speel ik klik 7 en 8 van slide 10 nog eens af. Bij de teller zegt de klas dan: "wijst naar de volgende opdracht".
Meteen daarna, duim omhoog of omlaag: "Na LAAD 8 is A gelijk aan 7. Is cel 8 dan ook A?" (nee)
-->

---
clicks: 0
---

# Samen: een programma met een sprong

Werkblad opdracht 2. De teller begint op 0.

<MiniMachine modus="kaal" programma="sprong" />

<!--
BEGELEIDE INOEFENING, ik doe (0:27 tot 0:30). Werkblad opdracht 2. Dit programma bevat SPRING 4. Eén nieuw idee: SPRING zet de teller op een ander celnummer, en daarmee sla je opdrachten over.
Ik doe de eerste drie voor, met een tabel op het bord (opdracht, teller na ophalen, A):
"Teller 0: cel 0 is LAAD 7. Teller wordt 1. Cel 7 bevat 6. A is 6."
"Teller 1: TEL 7. Teller wordt 2. 6 plus 6 is 12. A is 12."
"Teller 2: SPRING 4. Teller wordt 3. En nu uitvoeren: SPRING zet de teller op 4. Dus de teller is 4, niet 3."
Dan volgt CONTROLE 3 op de volgende slide. Wij doen en jij doet komen daarna (0:31 tot 0:34): ik klik na controle 3 terug naar deze slide, zodat het programma weer in beeld is. Wij doen BEWAAR 9 (de klas zegt wat er in cel 9 komt: 12; loopt iemand vast, dan help ik met een vraag: "Wat weet je nu al?"), jij doet STOP alleen. Cel 3 (LAAD 8) komt nooit aan bod: de sprong sloeg hem over.
Antwoord: A = 12, cel 9 = 12, teller 6 na STOP. Cel 8 (50) wordt nooit gelezen.
-->

---
clicks: 1
---

# Na SPRING 4: welke cel haalt de machine op?

<Keuze :opties="['Cel 3', 'Cel 5', 'Cel 4', 'Cel 2']" :goed="2" />

<!--
CONTROLE 3 (0:30 tot 0:31). Doel 3. De bordjes gaan tegelijk omhoog.
Goed: C (cel 4). SPRING 4 zet de teller op 4. De volgende opdracht wordt opgehaald uit cel 4.
Wie A kiest, vergeet de sprong en loopt gewoon verder. Dan ga ik terug naar de drie stappen: wat zet SPRING in de teller?
Wie B kiest, telt één te veel: teller 4, plus 1 na het ophalen. De +1 komt pas na het ophalen. Eerst lees je cel 4, dan wordt de teller 5.
Wie D kiest, springt naar de cel waar SPRING zelf staat of kiest zomaar een cel.
Heeft minder dan 80% het goed, dan teken ik op het bord hoe de teller van 2 naar 3 naar 4 gaat.
-->

---
clicks: 1
---

# Wat staat er na afloop in cel 9?

<Keuze :opties="['12', '50', '6', '0']" :goed="0" />

<!--
CONTROLE 4 (0:34 tot 0:35). Doel 2 en 3. Wisbordjes, tegelijk omhoog, nadat iedereen de tabel af heeft.
Goed: A (12). A is 12 na TEL 7; de sprong slaat LAAD 8 over; BEWAAR 9 zet 12 in cel 9.
Wie B kiest, is niet gesprongen: LAAD 8 zou 50 in A zetten. Dan ga ik terug naar slide 12: de teller wordt 4, niet 3.
Wie C kiest, neemt A na de eerste opdracht (6) en vergeet TEL 7.
Wie D kiest, neemt de beginwaarde van cel 9 (0): de BEWAAR is niet uitgevoerd.
Heeft minder dan 80% het goed, dan maken we de tabel samen af, regel voor regel, voordat het zelfstandig werken begint.
-->

---
clicks: 5
---

# Zo is bijna elke computer gebouwd

<VonNeumann />

<!--
UITLEG Von Neumann (0:35 tot 0:37). Eén nieuw idee: de machine van vandaag is een kleine versie van hoe bijna elke computer in elkaar zit. De naam is Von Neumann-architectuur; de leerlingen hoeven de persoon niet te kennen.
Klik 0: "Dit is de hele computer. Je kent de processor en het geheugen. Erbij komen invoer (toetsenbord, muis) en uitvoer (scherm). Een bus verbindt ze: één gemeenschappelijke weg."
Klik 1: "Kijk naar het geheugen: de opdrachten (donker) en de getallen (licht) staan in dezelfde rij cellen. Net als op jullie geheugenblad. Dat noemen we de Von Neumann-architectuur."
Klik 2: "De besturing van de processor haalt de opdracht op." Dit is de ophaalstap van straks, nu met de naam van het onderdeel. Klik 3: "De rekeneenheid rekent met een getal uit hetzelfde geheugen." Klik 4: invoer en uitvoer lopen ook via de bus en het geheugen.
Klik 5: de bus is er maar één: opdrachten en gegevens gaan om beurten. Dat heet de Von Neumann-bottleneck (knelpunt). Ik zeg alleen: "Dat is een reden dat processors een snel tussengeheugen hebben." Meer niet.
Controlevraag, mondeling (naamstokje): "Waar staat het programma, en waar staan de getallen?" Goed: allebei in het werkgeheugen. Nog niet: cache, meerdere bussen, Harvard-architectuur.
Nieuw geval: "Ik wil dat de machine 8 min 5 uitrekent in plaats van 7 plus 5. Wat verander ik, de machine of het geheugen?" Goed: alleen de inhoud van het geheugen. De machine blijft hetzelfde.
-->

---
clicks: 0
---

# Nu jij: werk alleen verder

- Havo: opdracht 3 en 4
- Vwo: opdracht 4 en 5
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik

Thuis: opdracht 6 en wat niet af is. Klaar? Opdracht 6 of 7.

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:45). Begin pas als controle 3 en 4 goed gingen (ongeveer 80%).
Ik zeg wat er op de slide staat en wijs de timer aan. Opdracht 6 is voor iedereen huiswerk; a en c kunnen al op papier.
Wie bij controle 3 of 4 onder de 80% zat, werkt eerst met mij aan opdracht 3. Ik vraag bij opdracht 3 "Wat is je volgende stap?" en bij opdracht 4 "Hoe controleer je dat?".
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Havo: opdracht 3 ongeveer 5 minuten, opdracht 4 ongeveer 4. Vwo: opdracht 4 ongeveer 3, opdracht 5 ongeveer 6.
Alles is op papier. Opdracht 6 is huiswerk en heeft een computer met Python nodig.
Wat niet af is, maak je thuis.
-->

---
clicks: 0
---

# Wat neem je mee uit deze les?

Schrijf op een briefje, met je naam erop.

1. Noem de drie stappen en zeg wat de teller doet
2. Voer uit: cel 0 LAAD 5, cel 1 TEL 5, cel 2 BEWAAR 6, cel 3 STOP, cel 5 bevat 4. Wat komt in cel 6?
3. Wat doet SPRING 7 met de teller?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 ophalen, decoderen, uitvoeren; de teller wijst naar de cel met de volgende opdracht en gaat bij het ophalen één verder (doel 1). 2 LAAD 5: A = 4; TEL 5: A = 8; BEWAAR 6: cel 6 wordt 8 (doel 2). 3 De teller wordt 7: de volgende opdracht wordt opgehaald uit cel 7 (doel 3).
Ik sorteer de briefjes na de les op vraag 2 en noteer per antwoord het percentage: wie 4 schrijft, vergeet TEL 5; wie 9 schrijft, telt 4 + 5 (het adres als getal). Is bij vraag 2 minder dan 80% goed, dan leg ik aan het begin van E1.4 de drie stappen in één minuut opnieuw uit.
-->

---
layout: end
---

# Wie bestuurt dit allemaal?

Volgende les: het besturingssysteem

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op E1.4. We hebben nu gezien wat de processor doet met één programma. Op een telefoon draaien tientallen programma's tegelijk, en ze delen de processor en het geheugen. Wie regelt dat? Dat is de logische laag: het besturingssysteem (E1.4).
-->
