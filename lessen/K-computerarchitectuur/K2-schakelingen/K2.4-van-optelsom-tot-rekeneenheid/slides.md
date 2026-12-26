---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "K2.4 De rekeneenheid: hoe een processor rekent"
info: Informatica havo/vwo, keuzethema K Computerarchitectuur, subdomein K2 Digitale schakelingen.
layout: cover
---

# Van optelsom tot rekeneenheid

Hoe rekent een processor?

<!--
Les K2.4. Vorige les: onthouden met poorten, de flipflop (K2.3). Volgende les in het thema: K3.1 de instructieset.
Klaarleggen: wisbordjes en stiften, werkblad K2.4 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Wat is -3 in vier bits?

Ophalen van negatieve getallen in binair. Schrijf de letter op je wisbordje.

<Keuze :opties="['1100', '1101', '1011', '0011']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C4.3: negatieve getallen met twee-complement. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
0011 omdraaien geeft 1100, en 1 erbij geeft 1101. Wie A kiest, vergeet de 1 erbij. Wie C kiest, trekt 1 af in plaats van er 1 bij te tellen (1100 min 1 is 1011).
Wie D kiest, schrijft alleen het getal 3. Heeft minder dan 80% het goed, dan doe ik -5 in acht bits op het bord, stap voor stap, voordat ik verderga.
Tweede vraag mondeling, uit K1.1 (andere unit): "Wat geeft 1 AND 0, en wat geeft 1 OR 0?" (nul, één). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Ik heb dit straks nodig bij AND en OR op slide 13.
-->

---
layout: statement
---

# Je hebt alleen een opteller. Hoe trek je af?

Je mag ook bits omdraaien en 1 bijtellen. Reken 0101 min 0011.

<!--
ONTDEKKEN (0:03 tot 0:06). In tweetallen, 3 minuten, schrijven ze hun aanpak op papier. Ik loop rond en zeg niets over de oplossing.
De processor uit E1.3 had TEL en AFTREK. Ik vraag vooraf: "Hoeveel schakelingen zijn dat: één of twee?" Ik schrijf de gokken op.
Vragen die helpen: "Wat is 5 min 3 als je 5 plus iets maakt?" en "Wat weet je over -3?"
-->

---
clicks: 4
---

# Aftrekken is optellen met een omgedraaide B

<Voorspel :rijen="[
  { code: 'B = 0011 omdraaien', uit: '1100' },
  { code: 'er 1 bij tellen', uit: '1101', bij: 'dit is -3' },
  { code: '0101 + 1101', uit: '10010' },
  { code: 'vijfde bit weg', uit: '0010', bij: '5 - 3 = 2' },
]" :breed="360" />

<!--
ONTDEKKEN (0:06 tot 0:09). Eerst laat ik iedereen zeggen wat ze vonden. Daarna klik ik de stappen. Eén rij per klik; de klas zegt eerst wat eruit komt.
"5 - 3 is 5 + (-3), en -3 hadden we in C4.3." De opteller hoeft niets nieuws te leren: alleen B omdraaien en 1 erbij.
Terug naar de gok: één schakeling in plaats van twee.
-->

---
layout: statement
build: words
---

# Een rekeneenheid <Marker>trekt</Marker> ook af

<!--
ONTDEKKEN (0:09 tot 0:10). De ontdekking krijgt een naam: de rekeneenheid, in het Engels ALU (arithmetic logic unit). Eén schakeling doet TEL en AFTREK uit E1.3.
Ik vraag: "Wat moet er dan veranderen als we aftrekken in plaats van optellen?" Ik wacht tot iemand zegt: B omdraaien en de 1.
CONTROLE 1 (wisbordje): "Is een schakeling die alleen kan optellen een rekeneenheid, ja of nee?" (Nee: een rekeneenheid doet meerdere bewerkingen.)
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Optellen: vier bits met vier optellers
- Uitrekenen: aftrekken, B omdraaien, Oin 1
- Bepalen: uitkomst en nul-vlag bij een code

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na de ontdekking: je vond zelf dat één schakeling kan optellen en aftrekken.
Per doel staan het werkwoord en het criterium op de slide: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: elke opdracht TEL, AFTREK en vergelijken, en bijna elke sprong die je in E1.3 zag, heeft zo'n rekeneenheid nodig. Wie dit snapt, ziet dat een processor niets "weet", maar schakelt.
-->

---
clicks: 4
---

# Vier optellers naast elkaar: de overdracht loopt mee

<Optelketen a="0110" b="0111" />

<!--
UITLEG stap 1 (0:11 tot 0:14). Eén nieuw idee: de overdracht van elke kolom gaat naar de kolom links ernaast. Dat zijn vier volledige optellers uit K2.2 achter elkaar.
Voor elke klik voorspelt de klas de som en de overdracht van die kolom. Ik zeg waarop de klas let: de overdracht die naar links loopt. Een leerling legt uit waarom kolom 3 een overdracht krijgt. Klik 1 (eerste kolom): 0 + 1 + 0 = 1, overdracht 0. Klik 2: 1 + 1 + 0 = 10. Klik 3: 1 + 1 + 1 = 11. Klik 4: 0 + 0 + 1 = 1.
Uitkomst 1101 is 13 (6 + 7). Als de overdracht links uit 1 is, past de uitkomst niet in vier bits: overloop. Dat doen we in het werkblad.
Ik laat zien dat de eerste kolom overdracht-in 0 heeft.
-->

---
clicks: 1
---

# 0110 + 0111 in vier bits. Wat komt eruit?

<Keuze :opties="['1101', '1001', '0001', '1111']" :goed="0" />

<!--
CONTROLE 2 (0:14 tot 0:15). Doel 1. Wisbordjes, tegelijk omhoog.
6 + 7 = 13 = 1101. Wie B kiest (1001), is de overdracht van kolom 2 naar kolom 3 kwijtgeraakt. Wie C kiest, rekent 0110 + 0111 zonder overdrachten door te geven.
Wie D kiest, telt alle enen. Heeft minder dan 80% het goed, dan doe ik het kolom voor kolom op het bord, met de overdrachten boven de kolommen.
-->

---
clicks: 1
---

# Aftrekken: draai B om en zet Oin op 1

<Optelketen a="0101" b="0011" aftrekken />

<!--
UITLEG stap 2 (0:15 tot 0:17). Eén nieuw idee: dezelfde schakeling, twee dingen erbij. Bij klik 1 gaat B door een rij XOR-poortjes met een aftrek-lijn die 1 is. Een XOR met 1 draait een bit om: 0 wordt 1, 1 wordt 0. En de overdracht-in van de eerste kolom wordt 1: dat is "er 1 bij tellen".
Ik vraag: "Wat doet de XOR met 0?" Hij laat het bit zoals het is. Aftrek-lijn 0: de schakeling telt op, aftrek-lijn 1: de schakeling trekt af.
Er komt geen nieuwe schakeling bij: alleen vier XOR-poorten uit K2.2.
-->

---
clicks: 1
---

# Je trekt 0010 af. Wat gaat in B en Oin?

<Keuze :opties="['0010 en Oin 0', '1101 en Oin 0', '1101 en Oin 1', '1110 en Oin 1']" :goed="2" />

<!--
CONTROLE 3 (0:17 tot 0:18). Doel 2. Wisbordjes, tegelijk omhoog.
0010 omdraaien geeft 1101, en Oin is 1. Wie B kiest, vergeet de 1 erbij. Wie D kiest, telt de 1 bij het getal op in plaats van bij de eerste kolom.
Wie A kiest, denkt aan optellen. Heeft minder dan 80% het goed, dan laat ik slide 9 nog eens zien en noem ik de aftrek-lijn een schakelaar.
-->

---
clicks: 5
---

# Zo rekent de schakeling 6 min 3 uit

<Optelketen a="0110" b="0011" aftrekken />

<!--
VOORDOEN (0:18 tot 0:23). Eén klik per denkstap. Vóór elke klik voorspelt de klas som en overdracht en let ze op de overdracht naar links; een leerling legt uit waarom de overdracht links van kolom 4 vervalt.
Klik 0: "Ik wil 6 min 3. A is 0110, B is 0011."
Klik 1: "Eerst B omdraaien: 1100. En de overdracht in de eerste kolom zet ik op 1. Dat is het 'er 1 bij tellen' van net."
Klik 2: "Eerste kolom: 0 plus 0 plus 1 is 1. Som 1, geen overdracht."
Klik 3: "Tweede kolom: 1 plus 0 plus 0 is 1. Geen overdracht."
Klik 4: "Derde kolom: 1 plus 1 plus 0 is 10. Som 0, en een overdracht naar links."
Klik 5: "Vierde kolom: 0 plus 1 plus de overdracht 1 is 10. Som 0, overdracht 1. De uitkomst is 0011, dat is 3. De overdracht die links uitkomt, laat ik vallen, net als in C4.3: de vijfde bit valt weg."
Controle: 6 - 3 = 3. Klopt.
-->

---
clicks: 1
---

# Wat is 0101 min 0010 in vier bits?

<Keuze :opties="['0111', '10011', '0101', '0011']" :goed="3" />

<!--
CONTROLE 4 (0:23 tot 0:24). Doel 2. Wisbordjes, tegelijk omhoog. Rekenen mag op het bordje.
0010 omdraaien is 1101, met Oin 1: 0101 + 1101 + 1 = 10011, vijfde bit weg: 0011. Wie A kiest, heeft opgeteld (5 + 2 = 7). Wie B kiest (10011), vergeet de vijfde bit weg te laten.
Wie C kiest, laat A staan en trekt niets af. Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld op het bord (7 - 4).
-->

---
clicks: 5
---

# De opdrachtcode kiest welke uitkomst naar buiten gaat

De nul-vlag is 1 als de uitkomst 0000 is.

<Rekeneenheid :reeks="[
  { a: '0101', b: '0011', op: 0 },
  { a: '0101', b: '0011', op: 1 },
  { a: '0101', b: '0011', op: 2 },
  { a: '0101', b: '0011', op: 3 },
  { a: '0110', b: '0110', op: 1 },
  { a: '0110', b: '0110', op: 0 },
]" />

<!--
UITLEG stap 3 (0:24 tot 0:28). Eén nieuw idee: de rekeneenheid rekent alles tegelijk uit en de opdrachtcode kiest één uitkomst. De opdrachtcode zit in de opdracht die de processor ophaalde (E1.3: TEL en AFTREK).
Klik 0: "A is 5, B is 3. Code 00 is TEL: 1000." Klik 1: "Code 01 is AFTREK: 0010." Klik 2: AND op elke plek apart: 0001. Klik 3: OR op elke plek: 0111. Alle vier rijen zijn steeds uitgerekend; de code kiest er één. Voor elke klik voorspelt de klas welke uitkomst naar buiten gaat; een leerling legt uit waarom de code alleen kiest.
Klik 4: "6 min 6 geeft 0000. De nul-vlag gaat aan: de uitkomst was nul." Een processor vergelijkt zo twee getallen: trek ze af en kijk of de nul-vlag aan staat. Ik verwijs naar K3.3 (alleen vwo): daar springt de machine als A nul is; de nul-vlag is wat zo'n sprong mogelijk maakt. K3.1 en K3.2 gebruiken geen vlag. Klik 5: bij optellen is de uitkomst niet nul, dus de vlag gaat weer uit. AND en OR nemen elke plek apart (K1).
Ik zeg erbij dat een echte processor meer bewerkingen heeft en meer vlaggen (bijvoorbeeld voor overloop of negatief).
CONTROLE 5 (wisbordje): "Is de opdrachtcode 01 de uitkomst van de som, ja of nee?" (Nee: de code kiest alleen welke uitkomst naar buiten gaat.)
-->

---
clicks: 1
---

# AFTREK met A = B = 0100: wat komt eruit?

<Keuze :opties="['0000, nul-vlag 1', '0000, nul-vlag 0', '1000, nul-vlag 0', '0100, nul-vlag 0']" :goed="0" />

<!--
CONTROLE 6 (0:28 tot 0:29). Doel 3. Wisbordjes, tegelijk omhoog.
4 min 4 is 0: de uitkomst is 0000, dus de nul-vlag is 1. Wie B kiest, weet dat de uitkomst 0000 is, maar niet dat de vlag dan aan gaat.
Wie C kiest, telt op (4 + 4 = 8). Wie D kiest, geeft A terug. Heeft minder dan 80% het goed, dan laat ik slide 13, klik 4 nog eens zien.
-->

---
clicks: 4
---

# Vul de vier uitkomsten in

Opdracht 1a op je werkblad, met A = 0111 en B = 0010. Ik doe TEL.

<Voorspel :rijen="[
  { code: '00  TEL', uit: '1001', bij: '7 + 2 = 9' },
  { code: '01  AFTREK', uit: '0101', bij: '7 - 2 = 5' },
  { code: '10  AND', uit: '0010' },
  { code: '11  OR', uit: '0111' },
]" :breed="260" />

<!--
BEGELEIDE INOEFENING en CONTROLE 7 (0:29 tot 0:35). Werkblad opdracht 1a.
Ik doe TEL voor: "0111 plus 0010. Kolom voor kolom: 1 + 0 = 1, 1 + 1 = 10, 1 + 0 + 1 = 10, 0 + 0 + 1 = 1. Dat is 1001." Wij doen AFTREK samen: ik vraag "Wat wordt B na het omdraaien, en wat wordt Oin?" (1101 en 1). Jij doet AND en OR alleen: elke plek apart.
Na ongeveer 4 minuten schrijft iedereen alle vier uitkomsten op het wisbordje. Dan klik ik. Voor controle 7 moeten alle vier goed zijn.
Heeft minder dan 80% het goed, dan doen we opdracht 1b samen en kort ik het zelfstandig werken in.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: 1b, 2, 3 en 4
- Vwo: 3, 5 en 6
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 7. Ik kijk mee.

</div>

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Begin pas als controle 7 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (buur, dan ik), het werk (ik kijk mee; wat niet af is, wordt huiswerk) en klaar (opdracht 7).
Wie bij controle 7 onder de 80% zat, werkt eerst met mij aan opdracht 1b (havo) of 3a (vwo). Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Ik loop rond en kijk eerst bij de leerlingen die bij de wisbordjes twijfelden.
Alles kan op papier. Wat niet af is, wordt huiswerk.
-->

---

# Wat neem je mee uit deze les?

1. Wat is 0110 + 0011 in vier bits?
2. Wat gaat in B en Oin als je 0011 aftrekt?
3. Wat doet de opdrachtcode? En de nul-vlag?

<!--
EXIT-TICKET (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1) 1001 (6 + 3 = 9; doel 1). 2) B wordt 1100 en Oin wordt 1 (doel 2). 3) De opdrachtcode kiest welke van de uitkomsten naar buiten gaat; de nul-vlag is 1 als de uitkomst 0 is (doel 3).
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 3 goed, dan begin ik K3.1 met slide 13 van deze les. De nul-vlag komt alleen terug in K3.3 (vwo), bij de sprong als A nul is.
-->

---
layout: end
---

# Wat kan een processor allemaal?

Volgende les: de opdrachten die een processor begrijpt

<!--
AFSLUITING (0:49). We hebben een opteller, een geheugenbit en een rekeneenheid. Wat een processor allemaal kan, staat in een lijst opdrachten: de instructieset (K3.1). Ik stel de klas een vraag die ze nog niet beantwoorden: "Een rekeneenheid kiest met een code van twee bits. In welke vorm staat zo'n opdracht in het geheugen?" K3.1 begint met dat antwoord: een getal.
-->
