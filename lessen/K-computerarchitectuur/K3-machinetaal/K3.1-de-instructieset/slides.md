---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "K3.1 De instructieset: wat een processor kan"
info: Informatica havo/vwo, keuzethema K Computerarchitectuur, subdomein K3 Machinetaal.
layout: cover
---

# De instructieset

De instructieset: alle instructies die een processor kent

<!--
Les K3.1. Vorige les: K2.4 (van optelsom tot rekeneenheid). Volgende les: K3.2 (programmeren in machinetaal).
Klaarleggen: wisbordjes en stiften, werkblad K3.1 (één per leerling, met de instructiekaart op de achterkant), exit-tickets.
Woorden uit eerdere lessen: accumulator A, teller, cel, ophalen, decoderen, uitvoeren (E1.3); LAAD #w en TOON (E1.5).
-->

---
clicks: 1
---

# A is 4, cel 9 is 5. Wat doet TEL 9?

Schrijf de letter op je wisbordje.

<Keuze :opties="['A wordt 9', 'Cel 9 wordt 9', 'A wordt 5', 'De teller wordt 9']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit E1.3. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: A. TEL 9 telt de inhoud van cel 9 (5) bij A (4) op: A wordt 9.
Wie B kiest, zet het antwoord in cel 9: dat doet BEWAAR, niet TEL. Wie C kiest, doet LAAD 9. Wie D kiest, verwart TEL met SPRING.
Heeft minder dan 80% het goed, dan doe ik één voorbeeld op het bord met A is 2 en cel 6 bevat 3.
Mondeling, uit K2.4: "Hoe trek je met een opteller toch af?" Alle bits van het tweede getal omdraaien en de overdracht-in op 1 zetten. Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
Als brug zeg ik: "Deze machine kan dus zes dingen. Vandaag vragen we: wat kan een processor eigenlijk, en hoe ziet hij zo'n programma?"
-->

---
clicks: 4
---

# Dit leer je in de komende lessen

<Stagger :at="1">

- Vandaag: wat een processor leest
- Dan: zelf programma's schrijven
- Vwo: herhalen met sprongen
- Aan het eind: een eigen programma

</Stagger>

<!--
OVERZICHT (0:02 tot 0:03). Voorstructurering: wat K3 oplevert en hoe de lessen samenhangen. Ik zeg de woorden opcode en instructieset nog niet.
"Vandaag zie je wat een processor leest. Daarna schrijf je er zelf programma's mee. Vwo gaat verder met herhalen. Aan het eind kun je een programma in machinetaal schrijven."
Ik klik één keer per punt. Daarna ga ik meteen door naar het programma uit E1.3.
-->

---

# Dit programma ken je van de machine met A en teller

<InstructieMachine :programma="['LAAD 8', 'TEL 9', 'AFTREK 10', 'BEWAAR 11', 'TOON 11', 'STOP']" :data="{ 8: 7, 9: 5, 10: 3 }" modus="kaal" />

<!--
ONTDEKKEN (0:03 tot 0:04). Het programma uit het spel van E1.3: 7 plus 5 min 3, het antwoord in cel 11 en op het scherm (TOON uit E1.5).
"Wij lezen dit makkelijk: woorden en celnummers. Dit is hoe wij het opschrijven." Ik zeg ook: "De machine heeft nu twintig cellen, 0 tot en met 19, vorige keer waren het er twaalf." Ik zeg nog niets over getallen.
-->

---

# Zo ziet de processor het

<InstructieMachine :programma="['LAAD 8', 'TEL 9', 'AFTREK 10', 'BEWAAR 11', 'TOON 11', 'STOP']" :data="{ 8: 7, 9: 5, 10: 3 }" modus="kaal" toon="code" />

Opdracht 1: wat betekent elk getal?

<!--
ONTDEKKEN (0:04 tot 0:11). Werkblad opdracht 1, in tweetallen, ongeveer zes minuten. Dezelfde cellen als op de vorige slide, nu zoals de processor ze ziet.
Een geheugen kent geen woorden: alleen getallen. Ik zeg dat in één zin en daarna niets meer over hoe het zit.
Opdracht 1a: welk deel van een getal zegt welke instructie, en welk deel de cel? 1b: welk getal hoort bij TEL 14 en LAAD 5? 1c: het programma 108, 209, 411, 0 met cel 8 = 7 en cel 9 = 5. Wat staat er in cel 11? (12). 1d: wat zou 605 kunnen betekenen?
Ik loop rond en zeg niets over opcode en operand. Vragen die helpen: "Wat hebben 108 en 209 gemeen?" "Wat is anders aan 310 en 411?" "Waarom is STOP gewoon 0?"
Na zes minuten stop ik; wie 1c al heeft, doet 1d.
-->

---
clicks: 1
---

# Zo staat het er in woorden onder

<InstructieMachine :programma="['LAAD 8', 'TEL 9', 'AFTREK 10', 'BEWAAR 11', 'TOON 11', 'STOP']" :data="{ 8: 7, 9: 5, 10: 3 }" modus="kaal" toon="code" :onthul="1" />

<!--
ONTDEKKEN (0:11). Ik bespreek opdracht 1. Eerst vraag ik een leerling te zeggen welk deel van het getal wat betekent (eerste cijfer: welke instructie; laatste twee cijfers: de cel). Dan klik ik: de woorden komen onder de getallen.
Ik wijs ook op 1c: wie die goed had, heeft zonder woorden een programma uitgevoerd. Dat is wat een processor doet.
-->

---
layout: statement
build: words
---

# Een instructie is een <Marker>getal</Marker>

<!--
ONTDEKKEN (0:11). De ontdekking in één zin. Die krijgt nu een naam: dit heet machinetaal. In het vak heet een opdracht van de processor een instructie. De lijst van alle instructies die een processor kent, heet de instructieset.
CONTROLE 1 (wisbordje): "Is een heel programma van zes regels één instructie, ja of nee?" (Nee: één regel zoals TEL 14 is een instructie; samen vormen ze een programma.)
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Omzetten: instructie naar getal en terug
- Bouwen: 5 × x zonder vermenigvuldigen
- Uitvoeren: A en geheugen opschrijven

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de ontdekking: de leerlingen hebben het idee dan zelf gevonden.
Waarom dit ertoe doet: elk Python-programma wordt uiteindelijk zo'n rij getallen (E1.5). Wie ziet dat een instructie een getal is, snapt wat een processor echt leest en waarom elke processor zijn eigen instructieset heeft.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria. Doel 1 controleer ik bij CONTROLE 3, 4 en 8, doel 2 bij CONTROLE 7 en doel 3 bij CONTROLE 6. Alle drie komen terug in het exit-ticket.
-->

---
clicks: 2
---

# Eén getal in twee stukken

<div class="stuk">
<div class="stuk-getal"><span :class="{ 'is-aan': $clicks >= 1 }">2</span><span :class="{ 'is-aan': $clicks >= 2 }">09</span></div>
<div class="stuk-uitleg">
<p :style="{ opacity: $clicks >= 1 ? 1 : 0 }"><b>opcode</b>: welke instructie? 2 is TEL</p>
<p :style="{ opacity: $clicks >= 2 ? 1 : 0 }"><b>operand</b>: waarmee? cel 9</p>
</div>
</div>

<style>
.stuk { margin-top: 18px; }
.stuk-getal { font-family: var(--f-mono); font-size: 150px; font-weight: 700; line-height: 1; display: flex; gap: 14px; }
.stuk-getal span { padding: 0 14px; border-radius: var(--r-sm); background: var(--c-sage); transition: background-color 0.3s ease; }
.stuk-getal span.is-aan { background: var(--c-sunflower); }
.stuk-uitleg p { transition: opacity 0.3s ease; margin: 8px 0; }
</style>

<!--
UITLEG stap 1 (0:12 tot 0:15). Eén nieuw idee: een instructie heeft twee delen.
Klik 1: "Het eerste cijfer is de opcode. Dat zegt welke instructie het is. 2 is TEL."
Klik 2: "De rest is de operand: waarmee de instructie werkt. Hier cel 9. Dus 209 is TEL 9."
Ik zeg erbij: STOP is het getal 0. Een lege cel is dus 0, en 0 is STOP: komt de teller per ongeluk bij een lege cel, dan stopt de machine.
CONTROLE 2 (wisbordje): "Is de 09 in 209 de opcode, ja of nee?" (Nee: de 2 is de opcode, 09 is de operand.)
Nog niet: hoe de processor het getal in de chip splitst, en instructies met meer dan één getal.
-->

---
clicks: 1
---

# Wat is TEL 14 als getal?

<Keuze :opties="['142', '314', '214', '2014']" :goed="2" />

<!--
CONTROLE 3 (0:14 tot 0:15). Doel 1. Wisbordjes, tegelijk omhoog.
Goed: C (214). Opcode 2 (TEL), dan de operand in twee cijfers: 14.
Wie A kiest, zet de operand voor de opcode. Wie B kiest, gebruikt de opcode van AFTREK (3): de leerling kent de kaart nog niet. Wie D kiest, plakt er een nul tussen: de leerling denkt dat de operand drie cijfers heeft.
Heeft minder dan 80% het goed, dan laat ik klik 2 van de vorige slide nog een keer zien, met 209 en 214 naast elkaar.
-->

---
clicks: 3
---

# Tien instructies, tien getallen

<InstructieKaart />

<!--
UITLEG stap 2 (0:15 tot 0:18). Eén nieuw idee: de hele lijst. Dit is de instructieset van onze machine.
Klik 1: "Dit zijn de zes van E1.3, nu met hun getal. nn is het celnummer. 3 is AFTREK, 5 is SPRING."
Klik 2: "De drie met een hekje kennen jullie uit E1.5: de operand is het getal zelf. LAAD 8 is 108: haal cel 8. LAAD #8 is 608: zet het getal 8 in A. Eén cijfer verschil, heel andere instructie."
Klik 3: "En TOON, die laat de inhoud van een cel zien."
Ik zeg: "Meer kan deze machine niet. Alles wat een programma doet, moet uit deze tien stukken gebouwd worden."
De kaart staat ook op de achterkant van het werkblad. Nog niet: voorwaardelijke sprongen en instructies met twee operands.
-->

---
clicks: 1
---

# Wat betekent 706?

<Keuze :opties="['TEL 6', 'TEL #6', 'LAAD #6', 'TEL 706']" :goed="1" />

<!--
CONTROLE 4 (0:18 tot 0:19). Doel 1. Wisbordjes, tegelijk omhoog. Kaart erbij.
Goed: B. Opcode 7 is TEL met een hekje: tel het getal 6 bij A op.
Wie A kiest, vergeet het hekje: TEL 6 is 206. Dit is de fout "celnummer of getal" uit E1.5.
Wie C kiest, haalt de opcodes 6 en 7 door elkaar: 606 is LAAD #6. Wie D kiest, ziet geen splitsing in opcode en operand.
Heeft minder dan 80% het goed, dan zet ik 206 en 706 naast elkaar op het bord en vraag ik: "Wat is het verschil in wat A wordt?"
-->

---
clicks: 6
---

# Voer dit programma uit, getal voor getal

<InstructieMachine :programma="[609, 804, 701, 410, 910, 0]" toon="beide" />

<!--
VOORDOEN, hardop denken (0:19 tot 0:26). Eén klik per instructie. De klas kijkt eerst naar de getallen, ik zeg hardop wat ik doe. Voor elke klik vraag ik: "Welke instructie is dit, en wat gebeurt er?"
Beginstand: "Het geheugen bevat 609, 804, 701, 410, 910 en 0. De teller staat op 0. A is 0."
Klik 1: "Teller 0: daar staat 609. Opcode 6: LAAD #. Operand 9. A wordt 9. Teller wordt 1."
Klik 2: "Teller 1: 804. Opcode 8: AFTREK #. Operand 4. 9 min 4 is 5. A is 5."
Klik 3: "Teller 2: 701. Opcode 7: TEL #. Operand 1. A is 6."
Klik 4: "Teller 3: 410. Opcode 4: BEWAAR. Operand 10: cel 10. Alleen hier verandert het geheugen: cel 10 wordt 6."
Klik 5: "Teller 4: 910. Opcode 9: TOON. Cel 10 staat op het scherm: 6."
Klik 6: "Teller 5: 0. Dat is STOP. Klaar."
Elke keer dezelfde drie vragen: "Wat is de opcode? Wat is de operand? Wat verandert er?" De klas let op wat er in A en in het geheugen verandert; vanaf klik 3 zegt een leerling de opcode en de operand zelf. Ik loop de getallen regel voor regel na en noem de waarden hardop. Haakt een leerling af, dan ga ik terug naar de kaart van slide 11.
Ik zeg: dit is x = 9 minus 4 plus 1 uit E1.5, maar dan als getallen. Zo ziet de processor het echt.
CONTROLE 5 (wisbordje): "Is de uitkomst 6 in cel 10 de operand van 410, ja of nee?" (Nee: 10, het celnummer, is de operand.)
-->

---
clicks: 1
---

# 608, 707, 411, 0. Wat staat daarna in cel 11?

De getallen staan in cel 0 tot en met 3.

<Keuze :opties="['8', '7', '11', '15']" :goed="3" />

<!--
CONTROLE 6 (0:25 tot 0:26). Doel 3. Wisbordjes. Kaart erbij. Iedereen rekent eerst zelf, twee minuten kladpapier mag.
Goed: D. 608: LAAD #8, A is 8. 707: TEL #7, A is 15. 411: BEWAAR 11, cel 11 wordt 15. 0: STOP.
Wie A kiest, houdt na de eerste instructie op. Wie B kiest, neemt de laatste operand. Wie C kiest, neemt het celnummer van BEWAAR 11 in plaats van wat erin komt.
Heeft minder dan 80% het goed, dan doe ik de drie stappen per instructie nog eens voor met 608: opcode, operand, wat verandert.
-->

---
clicks: 6
---

# Er is geen maal-instructie. Hoe maak je 3 keer x?

<InstructieMachine :programma="['LAAD 10', 'TEL 10', 'TEL 10', 'BEWAAR 11', 'TOON 11', 'STOP']" :data="{ 10: 4 }" />

<!--
UITLEG stap 3 (0:26 tot 0:30). Eén nieuw idee: wat niet op de kaart staat, bouw je uit wat er wel op staat.
Vóór de eerste klik zeg ik: "Cel 10 bevat x, nu 4. Er is geen instructie voor vermenigvuldigen. Hoe maak je 3 keer x?" Twee leerlingen zeggen het hardop en de klas voorspelt het. De klas let op het aantal keer TEL; na klik 3 legt een leerling uit waarom het er twee zijn en geen drie.
Klik 1: "Laad x in A: 4." Klik 2: "Tel x erbij: 8." Klik 3: "Nog een keer: 12. Drie keer x is een keer laden en twee keer optellen." Klik 4: "Bewaar in cel 11." Klik 5: "Toon." Klik 6: "Stop."
Ik zeg erbij: "Zo gaat het vaker. De instructieset is klein; wat een programmeur wil, bouwt hij daaruit. En wat niet kan met deze tien, kan niet." Een voorbeeld dat nog niet lukt: vermenigvuldigen met een getal dat je pas tijdens het programma weet. Daarvoor ontbreekt er iets op deze kaart.
Nog niet vandaag: lussen en voorwaarden.
-->

---
clicks: 1
---

# 5 keer x, zonder vermenigvuldigen. Hoeveel keer TEL?

<Keuze :opties="['4', '5', '3', '6']" :goed="0" />

<!--
CONTROLE 7 (0:29 tot 0:30). Doel 2. Wisbordjes, tegelijk omhoog.
Goed: A (4). Eén keer LAAD zet x in A, en vier keer TEL maakt 5 keer x.
Wie B kiest, telt de keer van LAAD mee: LAAD is al een keer x. Wie C kiest, rekent vijf min twee, net als bij slide 15 (drie keer x kostte twee keer TEL). Wie D kiest, telt LAAD en BEWAAR mee.
Heeft minder dan 80% het goed, dan schrijf ik 3 keer x en 4 keer x uit: LAAD, daarna één TEL minder dan het aantal.
-->

---
clicks: 1
---

# Zet om en schrijf het getal op je wisbordje

<div style="font-size: 30px; line-height: 2; font-family: var(--f-mono)">
<div>LAAD #12 </div>
<div>905</div>
<div>AFTREK 3</div>
<div>412</div>
</div>
<div v-click style="font-size: 26px; font-family: var(--f-mono); margin-top: 12px; color: var(--c-moss)">612 &nbsp; TOON 5 &nbsp; 303 &nbsp; BEWAAR 12</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 8 (0:30 tot 0:34). Werkblad opdracht 2. Ik doe a (LAAD #12) hardop voor: "Hekje, dus opcode 6. Operand 12. Dus 612." Wij doen b (905): ik vraag "Wat is het eerste cijfer, en wat zeggen de laatste twee?" Jij doet c en d alleen op het wisbordje, daarna klik ik.
Goed: LAAD #12 is 612, 905 is TOON 5 (operand 05, schrijf 5), AFTREK 3 is 303, 412 is BEWAAR 12.
Wie 112 schrijft voor LAAD #12, vergeet het hekje. Wie 3 of 33 schrijft voor AFTREK 3, vergeet dat de operand altijd twee cijfers heeft (03). Wie 905 leest als TOON 905 ziet de splitsing niet.
Heeft minder dan 80% het goed, dan doe ik nog twee omzettingen op het bord. Pas daarna gaan ze zelfstandig aan het werk.
-->

---

# Werk nu zelf verder

- Havo: 2e, 2f, 3 en 4
- Vwo: 3, 4 en 5
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 6. Ik kijk mee.

</div>

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:45). Begin pas als controle 6, 7 en 8 goed gingen. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
De instructie telt mee in de elf minuten. De eerste twee minuten werkt iedereen zonder hulp. Ik kijk tijdens het rondlopen mee; wat huiswerk is, doe je thuis. Wie bij een controle onder de 80% zat, werkt eerst met mij aan opdracht 2e. Feedbackvragen op aanpakniveau: "Wat is je volgende stap?" en "Hoe controleer je dat?"
Richttijd: havo opdracht 2e en 2f (2 minuten), 3 (4 minuten) en 4 (5 minuten); vwo opdracht 3 (3 minuten), 4 (3 minuten) en 5 (5 minuten). Alles op papier, geen computer nodig.
Huiswerk: wat niet af is, ongeveer 10 minuten.
-->

---

# Wat neem je mee uit deze les?

1. Zet om: AFTREK #3 en 207
2. Maak 4 keer x zonder te vermenigvuldigen (x in cel 12, antwoord in cel 13)
3. Cel 0 tot 3: 609, 703, 410, 0. Wat staat in cel 10?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. 803 en TEL 7 (doel 1). 2. LAAD 12, TEL 12, TEL 12, TEL 12, BEWAAR 13, STOP (doel 2). 3. 609 is LAAD #9, 703 is TEL #3, 410 is BEWAAR 10: cel 10 wordt 12 (doel 3).
Na de les noteer ik per antwoord het percentage. Bij vraag 3: 12 goed; 9 of 3 stopt na één instructie; 10 neemt het celnummer. Heeft minder dan 80% vraag 1 of 3 goed, dan doe ik aan het begin van K3.2 bij de ophaalvraag (wat betekent 412?) de kaart erbij en nog twee omzettingen op het bord.
-->

---
layout: end
---

# Hoe schrijf je er een heel programma mee?

Volgende les: programmeren in machinetaal

<!--
AFSLUITING (0:49). Vooruitblik op K3.2: nu je de instructies kent, schrijf je er zelf programma's mee. Een raadsel om mee te geven: twee getallen in twee cellen, hoe wissel je ze om?
-->
