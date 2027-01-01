---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "I2.7 Reinforcement learning: leren door belonen"
info: Informatica vwo, thema I Cognitive computing, subdomein I2 Kenmerken.
layout: cover
---

# Leren door belonen

Kun jij winnen als niemand helpt?

<!--
Les I2.7 (alleen vwo). Vorige les in het thema: I3.2 Eindopdracht (I2.7 en I3.3 zijn verdieping voor vwo). Volgende les: I3.3 Gradiënten: hoe een AI-model zichzelf verbetert.
Klaarleggen: wisbordjes en stiften, werkblad I2.7 (één per leerling), exit-tickets. Ik bedien de ontdekslide (4) in het venster dat de klas ziet.
-->

---
clicks: 1
---

# Wat stond er bij elk voorbeeld?

Denk aan de lijn door acht punten.

<Keuze :opties="['Hoeveel beloning het kreeg', 'Het goede cijfer', 'Alleen de uren', 'Niets']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit I2.2. Iedereen schrijft een letter op het wisbordje. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Elk voorbeeld had uren én het goede cijfer. Daarom kon je de fout uitrekenen.
Wie A kiest, kent het woord beloning nog niet: dat is het begin van vandaag. Wie C kiest, vergeet dat het cijfer erbij stond. Wie D kiest, vergeet dat het model leerde uit de acht voorbeelden.
Ik vraag mondeling: "Wat zou er gebeuren als er geen goed cijfer bij stond?" Het antwoord blijft kort: dan is er geen fout om uit te rekenen.
Tweede vraag mondeling, uit D1.5: "Wat zet dit op het scherm: x = 4, if x < 3: print("a"), else: print("b")?" (b). Ik wacht minstens drie seconden, kies met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Ik heb dit straks nodig bij de code.
-->

---
layout: statement
---

# Drie automaten, twaalf trekkingen

Haal samen zoveel mogelijk munten. Werkblad: alleen opdracht 1.

<!--
ONTDEKKEN (0:04 tot 0:05). Spelregels. Drie automaten A, B en C. Elke trekking geeft een munt of niets. Ik zeg niet welke automaat goed is, en ik zeg niet dat ze verschillen.
Voor het spelen schrijft iedereen op het werkblad (opdracht 1a) in één zin het plan. Dat plan vergelijken we straks.
Per trekking: iedereen schrijft een letter op het wisbordje, ik tel de meerderheid en druk op die automaat. Ik schrijf op het bord hoeveel munten er zijn.
-->

---

# Welke automaat geeft de meeste munten?

<Automaten />

<!--
ONTDEKKEN (0:05 tot 0:12). Bedien deze slide in het venster dat de klas ziet.
Ronde 1 (3 minuten): twaalf trekkingen. Iedereen noteert elke trekking op het werkblad (opdracht 1b). Ik zeg niets over strategie.
Daarna (2 minuten) vraag ik: "Wat deed je, en waarom? Wanneer stopte je met proberen?" Twee leerlingen vergelijken hun plan van 1a met wat ze deden. Dan "Toon de echte kansen": 30, 50 en 70 procent. Wie vaak A trok, had pech of koos te snel.
Ter vergelijking, met deze automaten (set 1): alleen A trekken geeft 3 munten, alleen B 6 en alleen C 8. Eerst elke automaat twee keer proberen en dan de beste kiezen geeft 4: A won toevallig vroeg en C verloor vroeg.
Ronde 2 (2 minuten): "Nieuwe automaten" (set 2: nu is A de beste, 70 procent, B 30 en C 50). Het plan van de klas is nu beter. Hier geeft alleen A 8, alleen B 3, alleen C 5, en eerst elke automaat twee keer proberen en dan de beste kiezen geeft 8.
Ik vraag voor de volgende slide: "Wie zei jullie welke automaat goed was?" Niemand. De beloning kwam pas na de keuze.
-->

---
layout: statement
build: words
---

# Je leerde van <Marker>beloning</Marker>, niet van het goede antwoord

<!--
ONTDEKKEN (0:12 tot 0:13). De ontdekking in één zin, door een leerling net in eigen woorden gezegd. Nu krijgt het een naam: beloning.
Ik vraag een leerling: "Wat was je beloning?" (de munt). "Wat was je keuze?" (de automaat). Het woord keuze is gewoon Nederlands, de vaktaal is "actie"; die noem ik later pas.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen wat leren door belonen anders maakt
- Een schatting bijstellen na een beloning
- Uitleggen waarom een systeem soms anders kiest

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen pas na het spel: de klas heeft het idee dan zelf gevonden.
Waarom dit ertoe doet: een robot die leert lopen, een computer die een spel leert winnen en een aanbeveling die zich aanpast aan wat je aanklikt: ze leren allemaal op deze manier.
Per doel staat het werkwoord en hoe je het laat zien (twee zinnen, een getal, een reden en een regel code). Controle: doel 1 bij controle 1, doel 2 bij controle 2 en 3, doel 3 bij controle 4 en 5. Alle drie komen terug in het exit-ticket.
-->

---
class: cols-2-slide
---

# Twee manieren om te leren

<div class="cols-2">
<div>

**Van voorbeelden**

- Elk voorbeeld heeft het goede antwoord
- De fout is meteen uit te rekenen
- Zo trainde je de lijn door acht punten

</div>
<div v-click>

**Door belonen**

- Alleen een beloning, na de keuze
- Niemand zegt wat beter was
- Het systeem moet zelf proberen

</div>
</div>

<!--
UITLEG stap 1 (0:14 tot 0:16). Eén nieuw idee: leren zonder goed antwoord. Links is bekend (I2.2 en I2.4). Eerst laat ik de klas links hardop uitspreken, dan klik ik.
Ik zeg: "Bij de automaten kreeg je nooit te horen: 'trek B, dat is de beste'. Je kreeg een munt of niets, en moest zelf bedenken wat dat betekende."
Ik laat Engelse vaktaal zoals omgeving en actie weg; de les werkt met "het systeem", "keuze" en "beloning".
-->

---
clicks: 1
---

# Welk systeem leert door belonen?

<Keuze :opties="['Een lijn door acht punten met cijfers', 'Een spamfilter met duizend gemarkeerde mails', 'Een robot die punten krijgt per stap vooruit', 'Een netwerk dat XOR leert uit een tabel']" :goed="2" />

<!--
CONTROLE 1 (0:16 tot 0:17). Iedereen houdt het wisbordje tegelijk omhoog. Doel 1.
Goed: C. De robot hoort niet hoe hij moet lopen; hij krijgt alleen punten achteraf.
Wie A kiest, denkt aan I2.2: daar stond het goede cijfer bij elk voorbeeld. Wie B kiest, vergeet dat elke mail het label spam of niet spam heeft, dus ook het goede antwoord. Wie D kiest, vergeet dat de tabel van XOR (I2.3) het goede antwoord per rij geeft.
Heeft minder dan 80% het goed, dan vraag ik bij elke optie: "Wie vertelt hier wat het goede antwoord was?" Bij A, B en D is dat steeds de tabel, bij C niemand.
-->

---
clicks: 8
---

# Elke trekking schuift een schatting een stukje op

Schatting: hoe groot lijkt de kans op een munt?

<SchattingSpoor />

<!--
VOORDOEN, hardop denken (0:17 tot 0:22). Eén klik per trekking. Voor de eerste klik vraag ik: "Wat verwacht je dat de balk van A doet, als A een munt geeft?" Daarna klik ik.
Ik zeg waarop de klas let: de grootte van de stap bij een grote en een kleine verrassing. Een leerling legt aan het eind uit waarom een grote verrassing een grote stap geeft.
Bij elke trekking zeg ik dezelfde vier zinnen: "Welke automaat is getrokken, en wat gaf hij?" "Wat dacht ik van hem?" "Hoeveel verschilt dat van wat ik kreeg? Dat is de verrassing." "De schatting schuift een vijfde van de verrassing op."
Klik 0: "Ik weet nog niets, dus elke schatting is 0,5."
Klik 1: "A gaf een munt. Ik dacht 0,5, kreeg 1. Verrassing plus 0,5. Een vijfde daarvan is 0,1. A wordt 0,6."
Klik 2: "B gaf niets. Ik dacht 0,5, kreeg 0. Verrassing min 0,5, een vijfde is min 0,1. B wordt 0,4."
Klik 3: "C gaf niets: ook 0,4."
Klik 4: "C weer niets. Ik dacht 0,4, kreeg 0. Verrassing min 0,4, een vijfde is min 0,08. C wordt 0,32."
Klik 5: "C gaf een munt. Ik dacht 0,32, kreeg 1. Verrassing plus 0,68, een vijfde is 0,14 (afgerond). C wordt 0,46."
Klik 6: "B gaf een munt: 0,4 wordt 0,52."
Klik 7: "C weer een munt: 0,46 wordt 0,57."
Klik 8: "Nog een munt: C is 0,66, boven A en B. C begon slecht en haalde A in. Dat zie je niet als je na twee keer steeds A was blijven trekken."
Ik benadruk: een grote verrassing geeft een grote stap, een kleine verrassing een kleine stap. Dat kennen ze uit I2.4: kleine stapjes, steeds bijstellen. We rekenen met twee decimalen.
Ik gebruik hier geen formule met symbolen. Die staat op het werkblad in woorden: nieuw = oud plus 0,2 maal (beloning min oud).
-->

---
clicks: 1
---

# Schatting 0,60, geen munt. Wat wordt de nieuwe schatting?

<Keuze :opties="['0,48', '0,60', '0,00', '0,40']" :goed="0" />

<!--
CONTROLE 2 (0:22 tot 0:24). Iedereen houdt het wisbordje tegelijk omhoog. Doel 2. De klas rekent eerst 30 seconden.
Goed: A. Verrassing is 0 min 0,60, dus min 0,60. Een vijfde daarvan is min 0,12. 0,60 min 0,12 is 0,48.
Wie B kiest, laat de schatting staan: de beloning telt niet mee. Wie C kiest, zet de schatting op de beloning. Dan telt de oude schatting niet mee en is het geen stapje. Wie D kiest, trekt 0,2 af zonder met de verrassing te vermenigvuldigen.
Heeft minder dan 80% het goed, dan laat ik klik 4 van de vorige slide nog eens zien met de vier zinnen. Bij de verrassing: "0 min 0,6".
-->

---
clicks: 1
---

# Nu jij: drie trekkingen na elkaar

Reken trekking 2 uit op je wisbordje.

| trekking | beloning | schatting was | verrassing | verandering | wordt |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0,50 | 0,50 | 0,10 | 0,60 |
| 2 | 1 | <span v-click="1">0,60</span> | <span v-click="1">0,40</span> | <span v-click="1">0,08</span> | <span v-click="1">0,68</span> |
| 3 | 0 | 0,68 | | | |

<!--
BEGELEIDE INOEFENING (0:24 tot 0:29). Werkblad opdracht 2, automaat D, begin 0,50. Drie trekkingen: munt, munt, niets.
Ik doe: trekking 1 staat al in de tabel. Ik zeg hardop: "Ik dacht 0,5, kreeg 1: verrassing 0,5. Een vijfde is 0,1. Wordt 0,6."
Wij doen: trekking 2 samen op wisbordjes; ik help met een vraag ("Wat was de schatting, en hoe groot is dus de verrassing?"), niet met het antwoord. Daarna klik ik: 0,68.
Jij doet: trekking 3 alleen (1 minuut) op het werkblad. Dan door naar de volgende slide, CONTROLE 3.
Let op: bij trekking 3 is de verrassing negatief (0 min 0,68). Ik loop rond en kijk of ze het minteken meenemen.
-->

---
clicks: 1
---

# Trekking 3 geeft niets. Wat wordt de schatting?

<Keuze :opties="['0,00', '0,48', '0,68', '0,54']" :goed="3" />

<!--
CONTROLE 3 (0:27 tot 0:29). Iedereen houdt het wisbordje tegelijk omhoog. Doel 2.
Goed: D. Schatting was 0,68. Verrassing min 0,68. Een vijfde is min 0,136 (afgerond min 0,14). 0,68 min 0,14 is 0,54.
Wie A kiest, zet de schatting op de beloning (0). Wie B kiest, rekent met 0,60 uit de vorige slide in plaats van 0,68. Wie C kiest, laat de schatting staan.
Heeft minder dan 80% het goed, dan doe ik trekking 3 samen op het bord, met de vier zinnen nog eens. Zelfstandig werken begint pas daarna.
-->

---
clicks: 3
---

# Alleen de beste kiezen: gaat dat goed?

<p v-click="3">Verkennen: soms iets anders proberen. Benutten: de beste kiezen.</p>

<VerkenCurve />

<!--
UITLEG stap 3 (0:29 tot 0:32). Eén nieuw idee: soms verkennen. Eerst laat ik voorspellen: "Een systeem trekt altijd de automaat met de hoogste schatting. Het begint met drie schattingen op 0. Wat gebeurt er?" De klas mag gokken, dan klik ik.
Ik zeg waarop de klas let: het eindgetal van elke lijn. Een leerling legt uit waarom soms verkennen meer munten geeft dan alleen de beste kiezen.
Alle lijnen komen uit hetzelfde Python-programma met random.seed(212): 100 trekkingen, automaten met 30, 50 en 70 procent.
Klik 1: nooit verkennen. Alle schattingen zijn 0, dus het systeem begint met A. Elke munt maakt A positief; zonder munt blijft A op 0 en gelijk aan B en C. In dit spel trekt het alle 100 keer A: 30 munten. In 1000 keer spelen gebeurt dat altijd: de gemiddelde opbrengst is 30. C probeert het systeem nooit.
Klik 2: soms verkennen. Bij elke trekking 20 procent kans op een willekeurige automaat. 57 munten in dit spel, gemiddeld 57 over 1000 keer spelen. Het systeem vindt C.
Klik 3: alleen verkennen (elke keer willekeurig). 52 in dit spel, gemiddeld 50. Het systeem leert wel, maar gebruikt niets van wat het leert.
Ik vraag: "Waarom is de blauwe lijn beter dan beide andere?" Verkennen kost trekkingen, benutten levert munten op, je hebt beide nodig. Nu pas noem ik de woorden: verkennen en benutten.
Ik ben eerlijk: dit is één begin (schattingen op 0). Met schattingen vanaf 0,5 probeert het systeem vanzelf alles één keer; het principe blijft: zonder verkennen zit je vast aan wat je eerst vond.
-->

---
clicks: 1
---

# Waarom kiest het systeem soms een slechtere automaat?

<Keuze :opties="['Dat is een fout in het programma', 'Misschien is hij beter dan de schatting zegt', 'Om munten te verliezen', 'De beste automaat gaat anders kapot']" :goed="1" />

<!--
CONTROLE 4 (0:32 tot 0:34). Iedereen houdt het wisbordje tegelijk omhoog. Doel 3.
Goed: B. De schatting komt uit weinig trekkingen en kan door pech te laag zijn. Alleen proberen laat zien of dat zo is.
Wie A kiest, ziet verkennen als een bug. Wie C kiest, denkt dat het doel is verliezen: het is een investering. Wie D kiest, verzint een regel die er niet is.
Heeft minder dan 80% het goed, dan zet ik klik 2 en 3 van de vorige slide naast elkaar: wat levert alleen-de-beste op (30), en wat soms-verkennen (57)?
-->

---
class: code-compact
---

# Verkennen of benutten, in Python

```python {all|5-8|9-11|12-13}
import random
kans = [0.3, 0.5, 0.7]
schatting = [0, 0, 0]
for ronde in range(100):
    if random.random() < 0.2:
        keuze = random.randint(0, 2)
    else:
        keuze = beste(schatting)
    beloning = 0
    if random.random() < kans[keuze]:
        beloning = 1
    oud = schatting[keuze]
    schatting[keuze] = oud + 0.2 * (beloning - oud)
```

<!--
UITLEG stap 4 (0:34 tot 0:37). Geen nieuw idee, dezelfde stappen in code. Eén klik per deel. Ik loop de code regel voor regel na en zeg de waarden hardop: random.random() geeft 0,13, dat is kleiner dan 0,2, dus verkennen. Per regel vraag ik: "Welke zin van slide 9 is dit?" Haakt iemand af, dan ga ik terug naar slide 9 met dezelfde getallen op het bord.
Klik 0 (alles): "Dit is de hele machine. kans is wat de automaten echt doen; het systeem mag dat niet weten."
Klik 1: de keuze. random.random() geeft een toevallig kommagetal tussen 0 en 1. Is het kleiner dan 0,2? Dan verkennen: een willekeurige automaat met random.randint(0, 2). Anders benutten: beste(schatting) geeft het nummer van de automaat met de hoogste schatting (die functie staat in het bestand van opdracht 6).
Klik 2: de beloning. De automaat geeft een munt met zijn eigen kans.
Klik 3: de schatting schuift op. Dit zijn de twee regels uit de animatie: nieuw = oud plus 0,2 maal (beloning min oud).
Ik benoem: 0,2 staat hier twee keer, met twee verschillende rollen: de kans op verkennen, en de stap van de schatting. Op het werkblad (opdracht 6e) mogen ze die los van elkaar veranderen.
Een beloning die later komt, laat ik hier weg. Die staat alleen in opdracht 5.
-->

---
clicks: 1
---

# Wat gebeurt er als random.random() &lt; 0.2 waar is?

<Keuze :opties="['Het systeem kiest de beste schatting', 'Het systeem stopt', 'Het systeem kiest een willekeurige automaat', 'De schatting wordt 0,2']" :goed="2" />

<!--
CONTROLE 5 (0:37 tot 0:38). Iedereen houdt het wisbordje tegelijk omhoog. Doel 3.
Goed: C. Gemiddeld bij 1 op de 5 trekkingen.
Wie A kiest, draait het om: de beste schatting is het else-deel. Wie B kiest, denkt dat if altijd stopt. Wie D verwart de 0,2 van de kans met de 0,2 van de stap.
Heeft minder dan 80% het goed, dan lees ik de vier regels hardop: "als het toeval kleiner is dan 0,2: willekeurig, anders: de beste". Zelfstandig werken begint pas daarna.
-->

---

# Nu jij: werk op het werkblad

- Trekking 3 fout? Opdracht 3 en 4. Goed? 5 en 4a.
- Alleen, de eerste twee minuten zonder hulp
- Vast? Eerst je buur, dan ik
- Klaar? Opdracht 6.

Thuis basis: 6a tot 6c. Thuis verdieping: 4 en 6.

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Begin pas als controle 3 en 5 goed gingen. Gingen ze niet goed, dan doe ik eerst opdracht 2 nog eens klassikaal.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie de vraag over trekking 3 (controle 3) fout had, doet basis; wie hem goed had, doet verdieping.
Basis: 3 (4 minuten) en 4 (4 minuten). Verdieping: 5 (6 minuten, een beloning die pas aan het eind komt) en 4a (2 minuten). Huiswerk: basis 6a tot en met 6c (ongeveer 20 minuten), verdieping 4b tot en met 4d en 6 (ongeveer 40 minuten). Opdracht 6 heeft een computer met Python nodig. Wie thuis geen computer heeft, schrijft bij 6a alleen de voorspelling op en draait het programma op school.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
-->

---

# Wat neem je mee uit deze les?

1. Wat is anders aan belonen dan aan voorbeelden?
2. Schatting 0,30, dan een munt. De nieuwe schatting?
3. Waarom kiest het systeem soms willekeurig?

Schrijf je antwoorden met je naam op een briefje.

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. Bij voorbeelden staat het goede antwoord erbij; bij belonen krijgt het systeem alleen achteraf een beloning en hoort het nooit wat het beste was (doel 1). 2. Verrassing 1 min 0,30 is 0,70. Een vijfde is 0,14. Nieuwe schatting 0,44 (doel 2). 3. Om te ontdekken of een andere keuze beter is dan de schatting zegt; in de code de if met random.random() < 0.2 (doel 3).
Na de les noteer ik per antwoord het percentage. Is bij vraag 2 minder dan 80% goed (wie 0,50 of 1,00 antwoordt, vergeet het stapje), dan begin ik I3.3 met één rekenvoorbeeld op het bord.
-->

---
layout: end
---

# Hoe weet een netwerk welke kant op?

Volgende les: de steilste helling volgen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op I3.3. Vandaag was de stap een schatting die een vijfde van de verrassing opschuift; in I2.4 was het een toevalsduwtje. Met miljoenen knoppen is toeval te traag. I3.3 laat zien hoe je meet welke kant elke knop op moet, met de lijn uit I2.2 als voorbeeld.
-->
