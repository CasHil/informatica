---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "K4.3 Snellere processors: pijplijn en meer kernen"
info: Informatica vwo, keuzethema K Computerarchitectuur, subdomein K4 Variatie in computerarchitectuur.
layout: cover
---

# Sneller dan één instructie tegelijk

Waarom wachten als je al kunt beginnen?

<!--
Les K4.3 (alleen vwo). Vorige les: K4.1 (waarom chips verschillen). Volgende les: K4.2 (eindopdracht).
Klaarleggen: wisbordjes en stiften, werkblad K4.3 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# 4 instructies van elk 3 stappen. Hoeveel stappen?

Elke instructie begint pas als de vorige klaar is.

<Keuze :opties="['4', '12', '7', '16']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit E1.3: ophalen, decoderen, uitvoeren. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Wie A kiest, telt instructies. Wie C kiest, rekent 4 + 3 en denkt misschien al aan overlappen (met overlap zijn het er 6). Die gedachte bewaar ik voor later. Wie D kiest, rekent 4 keer 4.
Mondeling uit K3.3: "4 keer 2 voerde 19 instructies uit. Hoeveel stappen?" Antwoord: 57. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het herhalen. Dan vraag ik: "Kan dat sneller?"
-->

---
layout: statement
---

# Vier ladingen was: hoe snel zijn ze klaar?

Wassen, drogen, opvouwen.

<!--
ONTDEKKEN (0:03 tot 0:04). Elke lading doorloopt drie stappen van een uur. Wat is de snelste manier om vier ladingen klaar te krijgen?
-->

---

# Plan het zelf op je werkblad

Eén wasmachine, één droger, één persoon die opvouwt. Elk doet één lading tegelijk. Doe opdracht 1.

<Band scenario="was" />

<!--
ONTDEKKEN (0:04 tot 0:08). Vouw het blad dubbel: alleen opdracht 1 is nu nodig. Tweetallen vullen op het werkblad (opdracht 1a) een tabel met uren in en schrijven op hoe lang het duurt.
Regels: een lading mag pas drogen als hij gewassen is, en pas opvouwen als hij droog is.
Ik loop rond en kijk wie achter elkaar plant (12 uur) en wie overlapt (6 uur). Ik zeg niet welke goed is.
Ik vraag aan wie 12 heeft: "Wat doet de wasmachine in uur 2?" (niets)
-->

---
clicks: 6
---

# Zes uur in plaats van twaalf

<Band scenario="was" />

<!--
ONTDEKKEN (0:08 tot 0:10). Eén klik per uur. Bij uur 3 blijf ik even stilstaan: drie ladingen tegelijk.
"Wat doet de wasmachine in uur 5? Niets, er is geen nieuwe lading meer." Een leerling zegt in eigen woorden wat hier gebeurde.
Pas daarna toon ik de doelen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Klokslagen van een pijplijn uitrekenen
- Uitleggen waarom een sprong tijd kost
- Bepalen welke taken tegelijk kunnen

</Stagger>

<!--
DOELEN (0:10 tot 0:11). Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria. De klas heeft het overlappen zelf gevonden; nu krijgt het een naam.
Waarom dit ertoe doet: bijna elke chip gebruikt deze trucs. Ze verklaren waarom chips verschillen, en waarom een programma met veel sprongen en afhankelijkheden er minder van profiteert.
-->

---
clicks: 7
---

# De instructies overlappen: een pijplijn

<Band scenario="band" />

<p v-click="7">n instructies kosten n + 2 klokslagen.</p>

<!--
UITLEG stap 1 (0:11 tot 0:14). Eén nieuw idee. Nu met instructies in plaats van ladingen: ophalen, decoderen, uitvoeren, elk een klokslag.
Ik zeg erbij dat dit dezelfde band is als de wasserette, met instructies in plaats van ladingen.
Bij klik 3: "Kijk naar klokslag 3. Drie instructies tegelijk, elk in een andere stap. Welke?"
"Eén instructie is niet sneller: instructie 1 doet er nog steeds drie klokslagen over. Maar per klokslag komt er één klaar, zodra de band vol is."
Bij klik 7 verschijnt de formule. De eerste doet er 3 over, daarna komt er elke klokslag één bij: n + 2.
-->

---
clicks: 1
---

# 6 instructies met een pijplijn. Hoeveel klokslagen?

<Keuze :opties="['18', '6', '9', '8']" :goed="3" />

<!--
CONTROLE 1 (0:14 tot 0:15). Goed: D. 6 + 2 = 8.
Wie A (18) kiest, rekent 3 keer 6 en ziet de overlap niet. Wie B (6) kiest, vergeet het vullen. Wie C (9) kiest, rekent 3 + 6: het vullen is 2, niet 3.
Heeft minder dan 80% het goed, dan doe ik slide 7 opnieuw en tellen we: eerste instructie 3, daarna 1 erbij per instructie.
CONTROLE 1b, mondeling op het wisbordje: "Is één klokslag hetzelfde als een hele instructie, ja of nee?" Nee: één klokslag is één stap, een instructie heeft er drie. Ja betekent dat de leerling n telt in plaats van n + 2.
-->

---
clicks: 9
---

# Wat doet een sprong met de pijplijn?

<Band scenario="sprong" />

<!--
UITLEG stap 2 en VOORDOEN (0:15 tot 0:21). Bij klik 3 en 4 laat ik de klas eerst voorspellen: "Welke cel haalt hij nu op, en weet hij al dat hij springt?" Waarop de klas let: de teller en de blauwe vakjes. Na klik 5 legt een leerling uit waarom cel 2 en 3 weg moeten. Haakt iemand af, dan doe ik klik 3 en 4 opnieuw. Ik loop de cellen regel voor regel na en noem de teller hardop.
Klik 1: cel 0 wordt opgehaald, de teller wordt 1. Klik 2: cel 0 wordt gedecodeerd en hij haalt cel 1 op.
Klik 3: SPRING 4 wordt gedecodeerd, maar de teller staat nog op 2: de machine haalt cel 2 op. De machine gokt dat het geen sprong is.
Klik 4: SPRING 4 wordt uitgevoerd, de teller wordt 4. Cel 2 en 3 zitten al in de band, ze zijn fout en gaan weg (blauwe vakjes).
Klik 5: nu pas wordt cel 4 opgehaald. Dat kost twee klokslagen.
Klik 6 tot en met 8: de pijplijn loopt weer vol met TEL, BEWAAR en STOP.
Klik 9: vijf instructies, 9 klokslagen. Op het bord: klokslagen = instructies + 2 + 2 per genomen sprong.
Dat geldt in ons model. Sprongen die niet genomen worden, zoals SPRING0 bij A niet nul, kosten niets.
-->

---
clicks: 1
---

# Hoeveel klokslagen kost één genomen sprong extra?

<Keuze :opties="['2', '0', '1', '3']" :goed="0" />

<!--
CONTROLE 2 (0:21 tot 0:22). Goed: A (2): de twee instructies achter de sprong gaan weg.
Wie B (0) kiest, denkt dat de machine de sprong meteen weet. Wie C (1) kiest, telt één instructie. Wie D (3) kiest, telt de stappen van de sprong zelf mee.
Heeft minder dan 80% het goed, dan laat ik slide 9 klik 4 en 5 zien en tellen we de weggegooide instructies (cel 2 en cel 3).
-->

---
clicks: 3
---

# Kernen: wat kan tegelijk?

<Kernen />

<!--
UITLEG stap 3 (0:22 tot 0:25). Eén nieuw idee. Ik zeg eerst: "Een kern is één complete processor. Een chip kan er meer hebben."
Vijf taken. C heeft A en B nodig, E heeft C en D nodig.
Klik 1: één kern, 5 vakken. Vóór klik 2 vraag ik: "Wie ziet wat tegelijk kan?" (A en B; ook D).
Klik 2: twee kernen, 3 vakken. Waarom staat C pas in vak 2? Het wacht op A en B. Een leerling legt dat uit; de klas let op welke vakken gevuld zijn.
Klik 3: de keten A, C, E. Hoeveel kernen je ook hebt, minder dan 3 vakken kan niet.
-->

---
clicks: 1
---

# Vijf taken, vier kernen. Hoeveel tijdvakken?

<Keuze :opties="['1', '2', '3', '5']" :goed="2" />

<!--
CONTROLE 3 (0:25 tot 0:26). Goed: C (3). De keten A, C, E bepaalt het minimum.
Wie A (1) kiest, denkt dat alles tegelijk kan. Wie B (2) kiest, vergeet dat E op C en D wacht. Wie D (5) kiest, denkt dat meer kernen niets uitmaken.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 11 klik 3 en wijs ik de keten aan.
-->

---
clicks: 3
---

# Samen: de lus die 4 keer 2 uitrekent

Welke sprongen neemt de machine? Vul opdracht 2 in.

<div v-click="1">

19 instructies uitgevoerd.

</div>

<div v-click="2">

De sprong terug (SPRING 0) twee keer, de sprong naar STOP (SPRING0 8) één keer: 3 sprongen.

</div>

<div v-click="3">

19 + 2 + 3 × 2 = 27 klokslagen. Zonder pijplijn: 57 klokslagen.

</div>

<!--
BEGELEIDE INOEFENING (0:26 tot 0:32), werkblad opdracht 2.
Ik doe (2 min): bij klik 1 en 2 vraag ik de klas welke sprongen genomen worden. Bij klik 3 zet ik de som op het bord en zegt de klas de getallen.
Wij doen (2 min): 2a tot en met 2c samen opschrijven. Dan zetten we 2d aan: aantal 3, getal 7, 27 instructies. Ik help met een vraag, niet met het antwoord: "Wat weet je nu al?"
Jij doet (2 min): je maakt 2d en 2e af. Daarna controle 4.
-->

---
clicks: 1
---

# De lus voor 7 keer 3: hoeveel klokslagen?

27 instructies, 4 genomen sprongen.

<Keuze :opties="['27', '37', '35', '81']" :goed="1" />

<!--
CONTROLE 4 (0:32 tot 0:33). Goed: B. 27 + 2 + 4 × 2 = 37.
Wie A kiest, vergeet het vullen en de sprongen. Wie C kiest, vergeet het vullen (27 + 4 × 2). Wie D kiest, rekent zonder pijplijn (3 keer 27).
Heeft minder dan 80% het goed, dan lopen we opdracht 2d en 2e samen na en wijzen we de sprongen aan in het spoor van K3.3.
-->

---

# Werk nu zelf verder op het werkblad

- Basis: opdracht 3 en 4
- Verdieping: 3, 4d, 4e en 5
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik

Klaar? 6 en 7. Thuis basis: 5 en 6. Thuis verdieping: 6 en de rest.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:45). Begin pas als controle 3 en 4 goed gingen. Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6 en 7). Wie bij controle 3 of 4 een fout had, werkt eerst met mij aan opdracht 3.
Basis: opdracht 3 (6 min) en 4 (5 min). Verdieping: opdracht 3 (5 min), 4d en 4e (2 min) en het begin van 5 (5 min). De rest is huiswerk.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Op papier; opdracht 6 heeft een computer nodig.
-->

---

# Wat neem je mee uit deze les?

1. 8 instructies, geen sprongen: hoeveel klokslagen?
2. Waarom kost een sprong twee klokslagen?
3. A en B tegelijk, C wacht op beide: hoeveel vakken met twee kernen?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 tien klokslagen. 2 de twee instructies erachter zitten al in de band en zijn fout. 3 twee vakken.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 2 goed, dan begin ik de volgende les met de vraag van controle 2 en doe ik slide 9 nog eens klik voor klik.
-->

---
layout: end
---

# Dezelfde trucs, andere aantallen

Waarom hebben een telefoon en een supercomputer andere chips?

<!--
AFRONDING (0:49 tot 0:50). Slotvraag, geen controle: dezelfde trucs, maar een telefoon heeft zuinige kernen en een supercomputer duizenden. Dit is de variatie van K4. Volgende les: de eindopdracht K4.2.
-->
