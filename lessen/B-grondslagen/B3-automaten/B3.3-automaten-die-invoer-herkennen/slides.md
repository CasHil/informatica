---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B3.3 Automaten die invoer goedkeuren of afkeuren"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B3 Automaten.
layout: cover
---

# Automaten die invoer goedkeuren of afkeuren

Mijn automaat zegt ja of nee. Waarom?

<!--
Les B3.3. Vorige les: B3.2 Een automaat tekenen en lezen. Volgende les: B3.4 Een automaat programmeren in Python.
Klaarleggen: wisbordjes en stiften, werkblad B3.3 (één per leerling, pas uitdelen bij slide 12), exit-tickets.
Let op: slide 3 bedien je in het venster dat de klas ziet. De geheime regel: het aantal a's moet even zijn (b doet niets).
-->

---
clicks: 1
---

# Drie toestanden en de symbolen a en b: hoeveel overgangen?

<Keuze :opties="['5', '8', '9', '6']" :goed="3" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B3.2: elke toestand heeft per symbool precies één overgang.
3 keer 2 is 6. Wie 5 kiest, telt de pijlen in een tekening in plaats van de overgangen. Wie 9 kiest, vermenigvuldigt toestanden met toestanden.
Vraag erbij: "Wat gebeurt er als een overgang ontbreekt?" De automaat zit vast.
Tweede vraag, mondeling, uit D1.4: "Wat is 7 % 2?" Eén, de rest. Ik wacht minstens drie seconden en kies een leerling met een naamstokje; een tweede leerling herhaalt het antwoord.
-->

---
layout: default
---

# Ik heb een geheime automaat

Noem een woord met alleen a en b. Hij zegt ja of nee. Wat is zijn regel?

<Automaat
  bedien
  uitslag
  :uitslag-tekst="['Ja', 'Nee']"
  :plaatje-stap="99"
  :toestanden="[
    { id: 'even', x: 200, y: 120, begin: true, eind: true },
    { id: 'oneven', x: 560, y: 120 },
  ]"
  :overgangen="[
    { van: 'even', naar: 'oneven', label: 'a' },
    { van: 'oneven', naar: 'even', label: 'a' },
    { van: 'even', naar: 'even', label: 'b', lus: 'boven' },
    { van: 'oneven', naar: 'oneven', label: 'b', lus: 'boven' },
  ]"
  :hoogte="200" />

<!--
ONTDEKKEN (0:03 tot 0:09). Bedien in het venster dat de klas ziet. Het plaatje is nog verborgen; alleen de strook en het antwoord zijn zichtbaar.
De klas noemt woorden, ik tik ze met de knoppen a en b in. Ik leg niets uit.
Handige reeks: ab (nee), aa (ja), b (ja), a (nee), aba (ja), baab (ja), bbb (ja).
Na vier of vijf woorden: "Wie weet de regel?" Eerst laat ik ze voorspellen met slide 4. Regel: het aantal a's is even.
Het plaatje komt pas op slide 5. De knoppen werken niet met klikken, dus ik gebruik ze zelf.
De klas voorspelt bij elk woord ja of nee. Ik zeg dat ze letten op wat de ja-woorden gemeen hebben, en een leerling verklaart de regel.
-->

---
clicks: 1
---

# Zegt hij ja op baabab?

<Keuze :opties="['Ja', 'Nee']" :goed="1" />

<!--
ONTDEKKEN (0:09 tot 0:11). Voorspelling zonder plaatje. b-a-a-b-a-b heeft drie a's: oneven, dus nee.
Wie ja kiest, telt de lengte (zes tekens, even) in plaats van de a's. Vraag: "Waarom is de lengte niet de regel?" (ab is even lang en toch nee).
Daarna naar slide 5: nu laat ik zien hoe de machine het doet.
-->

---
clicks: 1
---

# Welke toestand hoort bij ja?

<Automaat
  :toestanden="[
    { id: 'even', x: 200, y: 120, begin: true, eind: $clicks >= 1 },
    { id: 'oneven', x: 560, y: 120 },
  ]"
  :overgangen="[
    { van: 'even', naar: 'oneven', label: 'a' },
    { van: 'oneven', naar: 'even', label: 'a' },
    { van: 'even', naar: 'even', label: 'b', lus: 'boven' },
    { van: 'oneven', naar: 'oneven', label: 'b', lus: 'boven' },
  ]"
  :hoogte="250" />

<div v-click>

Eindig je in de dubbele cirkel, dan is het ja.

</div>

<!--
NAAM GEVEN (0:11 tot 0:13). Eerst het plaatje zonder dubbele cirkel: twee toestanden, even en oneven (het geheugen uit B3.1: "even of oneven", niet "hoeveel").
Vraag: "Welke toestand hoort bij ja?" De klas zegt even.
Klik: die toestand krijgt een tweede ring. Dat is een eindtoestand. Een woord dat in een eindtoestand eindigt, krijgt ja.
Verbinding: even en oneven is het geheugen uit B3.1 (niet hoeveel, alleen of het even is), getekend zoals in B3.2. Een leerling zegt waarom even bij ja hoort.
Ik zeg het woord eindtoestand en laat de klas het herhalen. Ik zeg erbij: "De dubbele cirkel noem ik ook de ring." Dat woord gebruik ik de rest van de les. De namen accepteren en afwijzen komen op slide 7.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Bepalen of een woord ja of nee krijgt
- De regel in één zin beschrijven
- Bij een regel de eindtoestanden kiezen

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen na het spel: de leerlingen hebben de geheime regel zelf gevonden.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria voor controle 1, 2 en 3.
Waarom dit ertoe doet: een wachtwoordcontrole, een e-mailcheck en een zoekopdracht zeggen allemaal ja of nee over je invoer. Zo'n controle is vaak een automaat.
-->

---
clicks: 4
---

# Volg het woord baab

<Automaat
  :toestanden="[
    { id: 'even', x: 200, y: 120, begin: true, eind: true },
    { id: 'oneven', x: 560, y: 120 },
  ]"
  :overgangen="[
    { van: 'even', naar: 'oneven', label: 'a' },
    { van: 'oneven', naar: 'even', label: 'a' },
    { van: 'even', naar: 'even', label: 'b', lus: 'boven' },
    { van: 'oneven', naar: 'oneven', label: 'b', lus: 'boven' },
  ]"
  invoer="baab"
  uitslag
  :hoogte="250" />

<!--
VOORDOEN, hardop denken (0:14 tot 0:17). Eén klik per symbool, dezelfde drie zinnen als in de vorige les:
"Waar staat mijn vinger?" "Wat is het volgende symbool?" "Welke pijl heeft dat label?"
Daar komt aan het eind één zin bij: "Het woord is op. In welke toestand sta ik? Is dat een eindtoestand?"
Klik 1: "Vinger op even. B. De lus met b: ik blijf op even." Klik 2: "A: naar oneven." Klik 3: "A: terug naar even." Klik 4: "B: lus, even."
"Het woord is op. Ik sta in even, en dat is een eindtoestand. De automaat accepteert het woord." Ik zeg het woord accepteert en zeg erbij dat een woord geaccepteerd of afgewezen kan worden.
-->

---
clicks: 5
---

# Volg het woord baaba

<Automaat
  :toestanden="[
    { id: 'even', x: 200, y: 120, begin: true, eind: true },
    { id: 'oneven', x: 560, y: 120 },
  ]"
  :overgangen="[
    { van: 'even', naar: 'oneven', label: 'a' },
    { van: 'oneven', naar: 'even', label: 'a' },
    { van: 'even', naar: 'even', label: 'b', lus: 'boven' },
    { van: 'oneven', naar: 'oneven', label: 'b', lus: 'boven' },
  ]"
  invoer="baaba"
  uitslag
  :hoogte="250" />

<!--
Vóór klik 1: "Ja of nee, zonder de pijlen te volgen? Hoe weet je dat?" Nee: tel de a's, het zijn er drie.
VOORDOEN, hardop denken (0:17 tot 0:19). Nu een woord dat niet past. Eén klik per symbool; de klas zegt de toestand voordat ik klik (vanaf klik 2).
De klas voorspelt de toestand, ik zeg dat ze letten op het moment dat het woord eindigt, en een leerling verklaart waarom het woord toch wordt afgewezen.
b: even. a: oneven. a: even. b: even. a: oneven. "Het woord is op. Ik sta in oneven. Dat is geen eindtoestand. De automaat wijst het woord af."
Ik benadruk: tussendoor was ik een paar keer in even; dat telt niet, alleen waar je eindigt.
-->

---
clicks: 1
---

# Wat doet hij met abbaab?

<Automaat
  :toestanden="[
    { id: 'even', x: 200, y: 105, begin: true, eind: true },
    { id: 'oneven', x: 560, y: 105 },
  ]"
  :overgangen="[
    { van: 'even', naar: 'oneven', label: 'a' },
    { van: 'oneven', naar: 'even', label: 'a' },
    { van: 'even', naar: 'even', label: 'b', lus: 'boven' },
    { van: 'oneven', naar: 'oneven', label: 'b', lus: 'boven' },
  ]"
  :hoogte="185" />

<Keuze :opties="['Afgewezen: hij eindigt in oneven', 'Geaccepteerd: hij komt langs even', 'Geaccepteerd: hij begint in even', 'Hij zit vast']" :goed="0" />

<!--
CONTROLE 1 en 1b (0:19 tot 0:21). Doel 1. Weg: a (oneven), b, b (oneven), a (even), a (oneven), b (oneven). Drie a's, dus afgewezen.
Wie B kiest, kijkt of hij tussendoor in even is: dat telt niet, alleen het eind. Wie C kiest, verwart begin en eind.
Wie D kiest, ziet over het hoofd dat er in elke toestand een pijl is voor a en voor b.
CONTROLE 1b (wisbordje): "Je komt tijdens het woord langs een eindtoestand, maar eindigt in een andere toestand. Accepteert hij het woord? Ja of nee." Goed: nee, alleen waar je eindigt telt, niet waar je langskomt.
Minder dan 80% goed: nog een woord, nu in tweetallen, met de vinger.
-->

---
clicks: 1
---

# De ring verhuist. Krijgt baab nog ja?

<Automaat
  :toestanden="[
    { id: 'even', x: 200, y: 120, begin: true, eind: $clicks < 1 },
    { id: 'oneven', x: 560, y: 120, eind: $clicks >= 1 },
  ]"
  :overgangen="[
    { van: 'even', naar: 'oneven', label: 'a' },
    { van: 'oneven', naar: 'even', label: 'a' },
    { van: 'even', naar: 'even', label: 'b', lus: 'boven' },
    { van: 'oneven', naar: 'oneven', label: 'b', lus: 'boven' },
  ]"
  invoer="baab"
  :lees="-4"
  uitslag
  :hoogte="250" />

<!--
UITLEG stap 2 (0:21 tot 0:24). Eén nieuw idee: de eindtoestanden bepalen welke woorden je accepteert. Alle woorden die een automaat accepteert, vormen samen wat hij herkent.
Eerst voorspelt de klas of baab nu wordt geaccepteerd; ik zeg dat ze letten op de ring die verhuist. Een leerling verklaart het verschil. Verbinding: dezelfde tekening, andere ring, andere woorden.
Klik 0: baab is geaccepteerd (even is eindtoestand). Klik 1: de ring verhuist naar oneven; hetzelfde woord, nu afgewezen.
Vraag: "Welke woorden accepteert hij nu?" Alle woorden met een oneven aantal a's.
Het lege woord: geen enkel symbool, dus je blijft in de begintoestand. In de eerste versie wordt het geaccepteerd (even is eindtoestand), in de tweede niet. Dat is een geval dat leerlingen vaak vergeten.
-->

---
clicks: 1
---

# Ring om oneven: welke woorden accepteert hij?

<Keuze :opties="['Een even aantal a\'s', 'Woorden die op a eindigen', 'Een oneven aantal a\'s', 'Alle woorden']" :goed="2" />

<!--
CONTROLE 2 en 2b (0:24 tot 0:26). Doel 2. Ik verwijs naar het plaatje van slide 10, klik 1: de ring staat om oneven.
Wie A kiest, kijkt naar de oude eindtoestand. Wie B kiest, denkt dat de laatste letter telt; vraag: "Waarom accepteert hij ab wel?" (ab heeft één a, een oneven aantal, maar eindigt op b).
Wie D kiest, ziet niet dat de ring maar om één toestand zit.
CONTROLE 2b (wisbordje): "Ring om oneven. Accepteert hij het lege woord? Ja of nee." Goed: nee, bij het lege woord blijf je in de begintoestand, en die heeft hier geen ring.
Minder dan 80% goed: terug naar slide 10 en vijf woorden samen doen.
-->

---
clicks: 2
---

# Waar komt de ring?

Eerst: woorden die op b eindigen.<br>
Daarna: woorden die niet op b eindigen.

<Automaat
  :toestanden="[
    { id: 'niet b', x: 200, y: 120, begin: true, eind: $clicks === 2 },
    { id: 'b', x: 560, y: 120, eind: $clicks === 1 },
  ]"
  :overgangen="[
    { van: 'niet b', naar: 'niet b', label: 'a', lus: 'boven' },
    { van: 'niet b', naar: 'b', label: 'b' },
    { van: 'b', naar: 'niet b', label: 'a' },
    { van: 'b', naar: 'b', label: 'b', lus: 'boven' },
  ]"
  invoer="aab"
  :lees="-3"
  uitslag
  :hoogte="250" />

<!--
BEGELEIDE INOEFENING (0:26 tot 0:32). Deel nu het werkblad uit, opdracht 1. De machine onthoudt alleen: was het laatste symbool een b? Eerst zonder ring.
Ik doe (voor de klik): "Ik wil woorden die op b eindigen. Dan moet de ring om de toestand waarin de machine zegt: het laatste was een b. Dat is b." Klik 1: ring om b. Test: aab geaccepteerd, aba afgewezen (reken het in je hoofd uit), en het lege woord: afgewezen, want je staat in niet b.
Wij doen (klik 2): "Wil ik woorden die niet op b eindigen?" De klas zegt de ring: om niet b. Test: aab is nu afgewezen. Vraag: "En het lege woord?" Geaccepteerd: het eindigt niet op b.
Jij doet: werkblad 1e (woorden die op a eindigen). Het lege woord is dan een valkuil.
-->

---
clicks: 1
---

# Precies één a. Welke toestand krijgt de ring?

<Automaat
  :toestanden="[
    { id: 'nul', x: 200, y: 105, begin: true },
    { id: 'een', x: 480, y: 105 },
    { id: 'meer', x: 760, y: 105 },
  ]"
  :overgangen="[
    { van: 'nul', naar: 'nul', label: 'b', lus: 'boven' },
    { van: 'nul', naar: 'een', label: 'a' },
    { van: 'een', naar: 'een', label: 'b', lus: 'boven' },
    { van: 'een', naar: 'meer', label: 'a' },
    { van: 'meer', naar: 'meer', label: 'a, b', lus: 'boven' },
  ]"
  :hoogte="185" />

<Keuze :opties="['nul', 'een', 'meer', 'nul en meer']" :goed="1" />

<!--
CONTROLE 3 en 3b (0:32 tot 0:34). Doel 3, zonder mijn hulp. De toestanden tellen de a's: nul, één, meer dan één. Woorden met precies één a eindigen in de toestand een.
Wie A kiest, wil "geen a". Wie C kiest, wil "minstens twee a's". Wie D kiest, accepteert dan ook woorden als aa (twee a's, toestand meer), en die hebben niet precies één a.
CONTROLE 3b (wisbordje): "Is een toestand een eindtoestand omdat je er tijdens het woord langs komt? Ja of nee." Goed: nee, een eindtoestand heeft een ring, en alleen het eind van het woord telt.
Ik ga alleen verder met zelfstandig werken als dit goed gaat. Anders doe ik eerst samen de eerste twee rijen van opdracht 4a, met de vinger op de tekening.
-->

---

# Nu jij: werk zelfstandig verder op het werkblad

- Havo: opdracht 2, 3 en 4
- Vwo: opdracht 3 en 5
- De eerste twee minuten werk je alleen
- Vast? Hint, dan je buur, dan ik

Lastig? Maak opdracht 1 af. Klaar? Opdracht 6.

Thuis vwo: 2 en 4.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:45). Ik begin pas als controle 2 en 3 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 2 of 3 onder de balk zat, werkt eerst met mij aan opdracht 1. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Geen computer nodig.
Opdracht 2 en 4 zijn voor vwo huiswerk.
-->

---

# Laat zien wat je meeneemt

<Automaat
  :toestanden="[
    { id: 'start', x: 150, y: 90, begin: true },
    { id: 'b', x: 430, y: 90 },
    { id: 'bb', x: 710, y: 90, eind: true },
  ]"
  :overgangen="[
    { van: 'start', naar: 'start', label: 'a', lus: 'boven' },
    { van: 'start', naar: 'b', label: 'b' },
    { van: 'b', naar: 'start', label: 'a' },
    { van: 'b', naar: 'bb', label: 'b' },
    { van: 'bb', naar: 'bb', label: 'a, b', lus: 'boven' },
  ]"
  :hoogte="170" />

1. Accepteert hij abbaab?
2. Welke woorden accepteert hij?
3. Een andere automaat heeft de toestanden uit, zacht en fel. Hij zegt ja als de lamp brandt. Welke toestanden krijgen een ring?

<!--
EXIT-TICKET (0:45 tot 0:50). Op een briefje met je naam; inleveren bij de deur.
Antwoorden: 1 ja: start, start, b, bb, bb, bb, bb (a b b a a b): geaccepteerd (doel 1). 2 woorden waarin twee b's direct na elkaar staan (doel 2).
3 zacht en fel (doel 3; uit niet). Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 3, dan begin ik de volgende les met een nieuw voorbeeld op het bord: een regel, en de klas zet de ringen.
-->

---
layout: end
---

# Hoe bouw je dit als programma?

Volgende les: een automaat programmeren in Python

<!--
AFSLUITING (0:49). Vooruitblik op B3.4. Een automaat die ja of nee zegt over een woord kan een programma worden. Dat is de volgende les.
-->
