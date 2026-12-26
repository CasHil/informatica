---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "G2.1 De Turingmachine: wat is rekenen?"
info: Informatica havo/vwo, keuzethema G Algoritmiek, berekenbaarheid en logica, subdomein G2 Berekenbaarheid.
layout: cover
---

# De Turingmachine: wat is rekenen?

Hoe weinig heeft een computer nodig?

<!--
Les G2.1. Vorige les: heuristieken, snel een oplossing die goed genoeg is (G1.5; vwo daarna G1.6). Volgende les: een Turingmachine programmeren (G2.2).
Klaarleggen: werkblad G2.1 (één per leerling, met de regelkaart en de strook van opdracht 1), wisbordjes en stiften, briefjes voor het exit-ticket.
Slide 4 en 5 horen bij elkaar: slide 4 is de opdracht, slide 5 laat de uitkomst zien.
-->

---
clicks: 1
---

# Begin in q0. Lees a, b, a. Waar eindig je?

Bij een rij (toestand) en een kolom (letter) staat de nieuwe toestand.

| | a | b |
| --- | --- | --- |
| q0 | q1 | q0 |
| q1 | q0 | q1 |

<Keuze :opties="['q1', 'q0', 'q2', 'Vast: er is geen regel']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B3.1 tot en met B3.4: een overgangstabel lezen.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Daarna klik ik.
Goed: B. q0 leest a naar q1, q1 leest b naar q1, q1 leest a naar q0. Wie A kiest, stopt na twee symbolen. Wie C kiest, verzint een toestand die er niet is. Wie D kiest, ziet een pijl over het hoofd.
Daarna vraag ik mondeling: "Wat kan zo'n automaat niet?" Ik verwacht: opschrijven, terug lopen, tellen tot een grens (B3.5 voor vwo). Dat is de brug: vandaag een machine die wel mag schrijven en twee kanten op mag.
Tweede vraag mondeling, uit E1.3 (een eerdere unit): "In de oefenmachine: wat doet de opdracht TEL 8?" Goed: de inhoud van cel 8 erbij tellen. Ik heb dat straks nodig bij de niveaus. Ik kies een leerling met het naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen.
-->

---

# Na deze vijf lessen weet je wat haalbaar is

- Les 1 en 2: wat rekenen is
- Les 3: wat geen computer kan
- Les 4: een moeilijk probleem meten
- Les 5: een advies over haalbaarheid

<!--
OVERZICHT (binnen de eerste drie minuten, een halve minuut). Ik klik niet. Ik leg uit wat de unit oplevert en hoe de lessen samenhangen.
Ik zeg: "Aan het eind van deze unit kun je zeggen of een probleem haalbaar, te traag of onmogelijk is. Eerst zien we wat rekenen is, dan wat een computer nooit kan, dan wat te traag is."
-->

---

<script setup>
const regels = ['q0 1 1 → q0', 'q0 + 1 → q1', 'q1 1 1 → q1', 'q1 _ _ ← q2', 'q2 1 _ → stop']
</script>

# Jij bent een machine zonder verstand

Opdracht 1, met je buur. Strook: 111+11. Begin links, in q0. Doe precies wat de kaart zegt.

<Turingmachine tabel :regels="regels" />

<!--
ONTDEKKEN (0:03 tot 0:07). Tweetallen: één is de machine, de ander controleert. Wissel na de eerste helft.
Op het werkblad staan dezelfde regelkaart en de strook (opdracht 1). De machine zet een vinger op het eerste vakje. Elke stap: in welke toestand ben ik? Wat staat onder mijn vinger? Zoek die rij op de kaart en doe wat er staat: schrijf, schuif één vakje, nieuwe toestand.
Ik doe de eerste stap voor als procedure, zonder te zeggen waar het om gaat: "q0, ik zie een 1. Rij 1: schrijf 1, ga naar rechts, blijf in q0." Meer niet. `_` is een leeg vakje, `→` is naar rechts, `←` naar links. De machine stopt als hij in `stop` komt.
Ik verklap niet dat het optellen is. Ik loop rond en kijk of ze de toestand bijhouden. Een tweetal dat klaar is, doet het nog een keer met 11+1.
-->

---
clicks: 8
---

# Klopt jouw strook?

<Turingmachine band="111+11" :regels="['q0 1 1 → q0', 'q0 + 1 → q1', 'q1 1 1 → q1', 'q1 _ _ ← q2', 'q2 1 _ → stop']" />

<!--
ONTDEKKEN (0:07 tot 0:10). Eerst vraag ik: "Wat staat er op jullie strook? Wat heeft de machine gedaan?" Iedereen schrijft het op het wisbordje: 11111. Pas daarna klik ik door en laat de klas controleren of hun strook hetzelfde doet: acht stappen.
Ik zeg waarop de klas let: wordt de band stap voor stap hetzelfde als op hun eigen strook? Een leerling verklaart waarom de laatste stap een 1 wist.
Dan de vraag: "Wat heeft de machine uitgerekend?" Verwacht: 3 + 2 = 5. Ik vraag door: "Wist de machine dat het om optellen ging?" Nee. Er staan geen getallen en geen plus-som in de regels, alleen symbolen.
Ik wijs erop dat de laatste stap een 1 wist: de plus werd een 1 en daardoor was er één te veel. Ik vraag: "Waarom die laatste stap?" (3 + 2 is 5, niet 6).
-->

---
clicks: 1
---

# Wat komt eruit bij 11+1?

Voorspel eerst, zonder de machine uit te voeren.

<Keuze :opties="['11+1', '1', '111', '1111']" :goed="2" />

<!--
ONTDEKKEN (0:10 tot 0:11). Voorspelling, geen controle van begrip. De klas gebruikt de wisbordjes. De klas weet nu hoe de machine werkt; hoe zeker zijn ze?
Goed: C. 2 + 1 = 3. Wie D kiest, laat de plus een 1 worden en vergeet de laatste 1 te wissen: ik laat dat later zien op slide 12. Wie A kiest, denkt dat de machine niets doet. Wie B ziet het getal 1, "het eerste getal".
Ik voer het niet uit: dat doen we straks stap voor stap (slide 12).
-->

---
layout: statement
---

# Hij begrijpt niets. Toch rekent hij.

<!--
ONTDEKKEN (0:11). De kern in twee zinnen. De machine heeft geen getallen, geen optellen, geen idee. Alleen: kijk, schrijf, schuif, nieuwe toestand. En toch kwam er een som uit.
Ik laat het even stil en vraag niets. De naam komt op slide 9.
Als een leerling vraagt "maar wie heeft die regels bedacht?": "Een mens. Dat is het programmeren; dat doen we in de volgende les."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De machine stap voor stap volgen
- Een regel in gewone woorden lezen
- Dezelfde som op drie manieren opschrijven

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Deel nu de rest van het werkblad uit. De doelen komen na het spel: jullie hebben de machine zelf al gebruikt.
Waarom dit ertoe doet: dit is de kleinste computer die er bestaat. Alles wat je programma's doen, kan zo'n machine ook, alleen veel trager. Wie dit begrijpt, weet wat "rekenen" in de kern is, en kan straks vragen wat een computer niet kan.
Elk doel heeft een werkwoord en zegt hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Doel 1 wordt gecontroleerd bij controle 4 en 7 en in het exit-ticket (vraag 1). Doel 2 bij controle 1, 2, 3 en 5 en in vraag 2. Doel 3 bij controle 6 en in vraag 3.
-->

---
clicks: 4
---

# Een Turingmachine heeft vier onderdelen

<Onderdelen />

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: de vier onderdelen, met namen. Elk onderdeel kennen ze al uit het spel.
Eerst vraag ik per klik: "Wat noemden jullie dit in het spel?" (de strook, je vinger, de naam die je onthield, de kaart).
Klik 1: band. "Een rij vakjes, aan twee kanten zonder einde." Klik 2: kop. "Staat op één vakje, leest, schrijft, stapt één vakje." Klik 3: toestand. "Een naam. Dat is alles wat de machine zelf onthoudt." Klik 4: regels. "Bij elke toestand en elk symbool één regel."
Verbind met B3: "Een automaat had alleen toestanden. Nu komt er een band bij die je mag beschrijven, en een kop die twee kanten op kan."
Wat ik nog niet laat zien: waarom je meerdere toestanden nodig hebt (dat is de volgende les), en een machine met meer dan twee symbolen.
CONTROLE 1 (wisbordje, doel 2): "Een automaat zonder band die alleen leest: is dat een Turingmachine, ja of nee?" Goed: nee, een Turingmachine heeft een band waarop de kop schrijft en twee kanten op schuift.
CONTROLE 2 (wisbordje, doel 2): "De kop staat op vakje 3. Is 'vakje 3' de toestand van de machine, ja of nee?" Goed: nee, vakje 3 is de plek van de kop; de toestand is de naam die de machine onthoudt, zoals q1.
-->

---
clicks: 6
---

# Elke regel heeft vijf delen

<RegelLezen />

<!--
UITLEG stap 2 (0:16 tot 0:18). Eén nieuw idee: de notatie van een regel, `q1 1 1 → q1`. De klas voorspelt eerst bij elke klik: "Wat komt er nu?"
Klik 1: "Eerst de toestand waarin ik zit." Klik 2: "Wat leest de kop?" Klik 3: "Wat schrijft hij? Soms hetzelfde als hij las." Klik 4: "Rechts of links." Klik 5: "En de nieuwe toestand." Klik 6: ik lees de hele regel als zin voor.
Ik zeg erbij: `_` is een leeg vakje en kan ook gelezen en geschreven worden. `stop` is de eindtoestand: daar is de machine klaar. Dit is dezelfde notatie als in de volgende les.
-->

---
clicks: 1
---

<script setup>
const regels = ['q0 1 1 → q0', 'q0 + 1 → q1', 'q1 1 1 → q1', 'q1 _ _ ← q2', 'q2 1 _ → stop']
</script>

# In q1 leest de kop een 1. Wat nu?

<Turingmachine tabel :regels="regels" />

<Keuze :opties="['Schrijf 1, ga naar links, ga naar q2', 'Schrijf een leeg vakje, ga naar stop', 'Hij loopt vast', 'Schrijf 1, ga naar rechts, blijf in q1']" :goed="3" />

<!--
CONTROLE 3 (0:18 tot 0:19), doel 2. De klas houdt de wisbordjes tegelijk omhoog, daarna klik ik.
Goed: D. Rij 3 van de kaart: q1 1 1 → q1.
Wie A kiest, leest de regel voor q1 en een leeg vakje. Wie B kiest, leest de regel voor q2. Wie C kiest, ziet de regel niet. Ik vraag: "Welke rij heeft q1 in de eerste kolom en 1 in de tweede?"
Heeft minder dan 80% het goed, dan ga ik terug naar slide 10 en lees ik één regel hardop voor, kolom voor kolom.
-->

---
clicks: 6
---

# Hoeveel stappen kost 11+1? 111+11 kostte er acht

<Turingmachine spoor band="11+1" :regels="['q0 1 1 → q0', 'q0 + 1 → q1', 'q1 1 1 → q1', 'q1 _ _ ← q2', 'q2 1 _ → stop']" />

<!--
VOORDOEN (0:19 tot 0:23). Eén klik per stap. Ik doe de spoortabel, zoals bij een programma in D1: één rij per stap. De regels staan bovenaan het werkblad. Drie vragen per stap: in welke toestand ben ik? Wat leest de kop? Welke rij hoort daarbij?
Klik 0: "Eerst voorspellen: hoeveel stappen kost 11+1? Schrijf een getal op je bordje." Dan: "Ik doe 11+1. Ik schrijf elke stap in een spoortabel: toestand, wat de kop las, wat hij schreef, welke kant op, nieuwe toestand en hoe de band eruit ziet."
Klik 1: "q0, ik zie een 1. Rij 1: schrijf een 1, ga rechts, blijf in q0. De band blijft 11+1."
Klik 2: "Weer q0 en weer een 1. Dezelfde regel."
Klik 3: "q0 en nu een plus. Rij 2: schrijf een 1 op de plaats van de plus, ga rechts, naar q1. De band is nu 1111: de plus is weg."
Klik 4: "q1 en een 1: lopen. Rij 3."
Klik 5: "q1 en een leeg vakje: het getal is op. Ik schrijf niets, ga één vakje naar links en ga naar q2."
Klik 6: "q2 en een 1: schrijf een leeg vakje, dus ik wis die 1. Ik ga naar stop. Op de band staat 111. Zes stappen, 2 + 1 = 3."
Ik zeg: "Ik hoefde nergens te weten dat het optellen was."
-->

---
clicks: 1
---

# Strook 1+1. Wat staat er na twee stappen?

<Keuze :opties="['Band 1+1, toestand q0', 'Band 111, toestand q1', 'Band 111, toestand q0', 'Band 11, toestand q2']" :goed="1" />

<!--
CONTROLE 4 (0:23 tot 0:24), doel 1. De klas gebruikt de wisbordjes, daarna klik ik.
Goed: B. Stap 1: q0 leest 1, blijft q0. Stap 2: q0 leest +, schrijft 1, gaat naar q1. De band is 111.
Wie A kiest, ziet het schrijven over het hoofd (de plus is nu een 1). Wie C kiest, vergeet de toestand te veranderen. Wie D kiest, springt te ver (q2 komt pas na het lege vakje).
Heeft minder dan 80% het goed, dan ga ik terug naar slide 12 en doen we deze strook op het bord, stap voor stap, met de spoortabel.
-->

---
clicks: 3
---

# Voorspel: wat doet de machine met 111?

<Turingmachine band="111" :regels="['q0 1 1 → q0', 'q0 + 1 → q1', 'q1 1 1 → q1', 'q1 _ _ ← q2', 'q2 1 _ → stop']" />

<!--
UITLEG stap 3 (0:24 tot 0:26). Eén nieuw idee: de machine kan op twee manieren eindigen: stoppen (stop, klaar, het antwoord staat op de band) of vastlopen (geen regel voor deze toestand en dit symbool).
De klas voorspelt eerst: "Dit is 111, zonder plus. Wat doet de machine?" Ik zeg waarop de klas let: wat leest de kop als de enen op zijn, en welke rij hoort daarbij? Dan klik ik en een leerling verklaart waarom de machine vastzit. Drie keer q0 en een 1, dan een leeg vakje: er is geen regel voor q0 en een leeg vakje. De machine zit vast. Er is geen antwoord.
Ik zeg: "Een programma met een fout in de invoer doet hetzelfde: het weet niet wat het moet doen. Maar een machine kan ook nooit stoppen." Dat laatste laat ik hangen, zonder uitleg.
-->

---
clicks: 1
---

# Strook 1111. Wat doet de machine?

<Keuze :opties="['Hij loopt vast na 4 stappen', 'Hij stopt na 4 stappen, uitkomst 1111', 'Hij loopt vast na 5 stappen', 'Hij rekent 1 + 111 en stopt']" :goed="0" />

<!--
CONTROLE 5 (0:26 tot 0:27), doel 2. De klas gebruikt de wisbordjes, daarna klik ik.
Goed: A. Vier keer q0 en een 1, dan een leeg vakje in q0: geen regel. Vast na vier stappen.
Wie B kiest, denkt dat stoppen en vastlopen hetzelfde zijn. Wie C telt de mislukte poging als stap. Wie D denkt dat de machine zelf een plus verzint.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 14; het verschil tussen stop en vast staat in het bijschrift.
-->

---
clicks: 4
---

# Dezelfde som, drie niveaus

<Niveaus />

<!--
UITLEG stap 4 (0:27 tot 0:30). Eén nieuw idee: dezelfde berekening kun je op verschillende niveaus beschrijven. Ik klik per niveau en vraag eerst: "Wat moet de uitvoerder hier al kunnen?"
Klik 1: Python. "print(3 + 2). Eén opdracht. De uitvoerder kent getallen en optellen." Klik 2: machinetaal uit E1.3 (cel 7 bevat 3, cel 8 bevat 2): "LAAD 7, TEL 8, BEWAAR 9, STOP: vier opdrachten, de processor kent het geheugen en optellen." Klik 3: Turingmachine: "acht stappen en kent alleen lezen, schrijven en één vakje opschuiven." Klik 4: "Alle drie geven 5. Hoe lager het niveau, hoe meer stappen, en hoe minder de uitvoerder hoeft te begrijpen."
Voor de vwo-leerlingen één zin extra, de stelling van Church en Turing: iedere berekening die je met een algoritme kunt beschrijven, kan ook zo'n machine uitvoeren. Dat is een these die niemand heeft bewezen, maar waar in ruim negentig jaar geen tegenvoorbeeld voor is gevonden. Over twee lessen (G2.3): wat zo'n machine niet kan. Bron: B.J. Copeland, The Church-Turing Thesis, Stanford Encyclopedia of Philosophy.
Verbind met E1.5: een Python-programma wordt uiteindelijk machinecode, en machinecode bestaat uit kleine stappen.
-->

---
clicks: 1
---

# Welke uitspraak over de niveaus klopt?

<Keuze :opties="['Een hoger niveau rekent iets anders uit', 'Op het laagste niveau zijn er meer en kleinere stappen', 'Op het laagste niveau kan de uitvoerder meer', 'Op het hoogste niveau zijn er meer stappen']" :goed="1" />

<!--
CONTROLE 6 (0:30 tot 0:31), doel 3. De klas gebruikt de wisbordjes, daarna klik ik.
Goed: B. De uitkomst is hetzelfde, de stappen zijn kleiner en er zijn er meer.
Wie A kiest, denkt dat een ander niveau een andere som is. Wie C kiest, verwart "kan meer" met "mag meer stappen zetten". Wie D draait het om.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 16 en vraag ik per rij: "Hoeveel stappen? Wat moet de uitvoerder kennen?"
-->

---
clicks: 6
---

# Strook 1+11: samen opdracht 2 invullen

<Turingmachine spoor band="1+11" :regels="['q0 1 1 → q0', 'q0 + 1 → q1', 'q1 1 1 → q1', 'q1 _ _ ← q2', 'q2 1 _ → stop']" />

<!--
BEGELEIDE INOEFENING en CONTROLE 7 (0:31 tot 0:35), doel 1. Werkblad opdracht 2. Ik doe stap 1 en 2 (klik 1 en 2, hardop denken), wij doen stap 3 en 4 op het wisbordje met hulp als vraag ("In welke toestand zit je nu? Wat leest de kop?") voordat ik klik, jij doet stap 5 en 6 (op het werkblad, daarna klik ik).
Vóór klik 5 en 6 schrijft iedereen op het wisbordje wat er na stap 6 op de band staat en in welke toestand de machine is: 111 en stop. Dan klik ik.
Goed: 111 en stop, na 6 stappen. Wie 11 of 1111 schrijft, vergeet de laatste 1 te wissen of de plus te vervangen. Wie "q2" schrijft, is één stap te vroeg. Heeft minder dan 80% het goed, dan maken we opdracht 2 samen af voor het zelfstandig werken.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: opdracht 3, 4a, 5a en 5b
- Vwo: opdracht 4a, 5a, 5b en 6a–c
- Eerst twee minuten alleen, zonder hulp
- Vast? Eerst je buur, dan ik

Klaar? Maak 4b en 7e op papier.
Thuis havo: 4b, 5c en 7. Thuis vwo: 3, 4b, 5c, 6d en 7.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 4 en 7 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, op papier, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de buur, dan ik), het werk (ik kijk mee, geen cijfer; huiswerk doe je thuis) en klaar (4b en 7e op papier).
Wie bij controle 4 of 7 fout had, werkt eerst met mij aan opdracht 3. Daarna loop ik rond en vraag ik "Hoe houd je de toestand bij?" of "Hoe controleer je dat?". Opdracht 7 (Python met turing.py) is huiswerk: daar is een computer voor nodig.
-->

---

# Wat heb je in deze les geleerd?

Schrijf je antwoorden met je naam op een briefje.

1. Strook 1+1: wat staat er na afloop op de band, na hoeveel stappen?
2. Lees de regel q1 1 1 → q1 in woorden. Wat gebeurt er als er geen regel past?
3. Noem één verschil tussen print(3 + 2) en dezelfde som op de machine.

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur. Op de achterkant schrijven ze wat ze nog niet snappen.
Antwoorden: 1 band 11, na 5 stappen (doel 1). 2 "In q1, bij een 1: schrijf 1, ga naar rechts, blijf in q1; geen regel: de machine loopt vast" (doel 2). 3 bijvoorbeeld: print(3 + 2) is één opdracht en de uitvoerder kent optellen; de machine heeft er acht kleine stappen voor en hoeft niets van getallen te kennen (doel 3).
Na de les noteer ik per vraag het percentage goed en fout. Ik sorteer de briefjes op vraag 3: wie "de machine is trager" schrijft, heeft het over snelheid; wie het over "wat de uitvoerder moet kennen" heeft, heeft het niveau begrepen.
-->

---
layout: end
---

# Wat kan een machine met regels niet?

Volgende les: een machine programmeren

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik. Vandaag een machine die een som uitrekende zonder te weten wat een som is. Volgende les schrijven jullie zelf de regels voor een nieuwe machine. De vraag die erachter zit: is er iets wat zo'n machine, en dus elke computer, nooit kan? Ik beloof geen antwoord; we gaan het stap voor stap uitzoeken.
-->
