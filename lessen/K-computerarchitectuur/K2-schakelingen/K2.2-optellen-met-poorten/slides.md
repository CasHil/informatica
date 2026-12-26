---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "K2.2 Optellen met logische poorten"
info: Informatica havo/vwo, keuzethema K Computerarchitectuur, subdomein K2 Digitale schakelingen.
layout: cover
---

# Optellen met poorten

Hoe telt een chip twee bits op?

<!--
Les K2.2. Vorige les: van formule naar poort (K2.1). Volgende les: onthouden met poorten, de flipflop (K2.3).
Klaarleggen: wisbordjes en stiften, werkblad K2.2 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Wat is binair 011 + 001?

Binair rekenen, zoals bij binaire getallen. Schrijf de letter op je wisbordje.

<Keuze :opties="['100', '012', '010', '111']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C4.1: binair optellen met overdracht. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
3 + 1 = 4 = 100. Wie B kiest, gebruikt het cijfer 2: dat bestaat niet in binair.
Wie C kiest, vergeet de overdracht. Vervolgvraag: "Wat doe je als je 1 + 1 opschrijft?" Je schrijft 0 en je onthoudt 1.
Tweede vraag mondeling, uit K1.1 (andere unit): "Wat geeft A OR B als A = 1 en B = 1?" (één). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Ik heb dit straks nodig bij XOR.
-->

---
clicks: 4
---

# Tel twee losse bits op

Schrijf de uitkomst met twee cijfers. Eerst zelf, dan klikken.

<Voorspel :rijen="[
  { code: '0 + 0', uit: '00' },
  { code: '0 + 1', uit: '01' },
  { code: '1 + 0', uit: '01' },
  { code: '1 + 1', uit: '10', bij: 'twee, binair' },
]" />

<!--
ONTDEKKEN (0:03 tot 0:06). In tweetallen schrijven ze alle vier de sommen op papier voordat ik klik (dit staat niet op het werkblad).
Per klik één uitkomst. Bij 1 + 1: "In binair is dat 10: een 1 voor de overdracht en een 0 voor de som."
Ik zeg nog niets over poorten.
-->

---
clicks: 2
---

# Kijk naar elke kolom apart

| A | B | links | rechts |
| --- | --- | --- | --- |
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

<div v-click="1" class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">Welke poort maakt de linker kolom? En de rechter?</div>

<div v-click="2" class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">Links is AND. Rechts lijkt OR, maar bij 1 en 1 niet.</div>

<!--
ONTDEKKEN (0:06 tot 0:09). De waarheidstabellen uit K1.1 en K1.2 komen terug.
Bij klik 1 laat ik ze 1 minuut in tweetallen praten. Links: alleen 1 als allebei 1: AND. Rechts: lijkt op OR, vergelijk rij voor rij.
Bij klik 2 vraag ik: "Waar verschilt rechts van OR?" Bij 1 en 1: OR geeft 1, rechts geeft 0.
Op het wisbordje schrijven ze de rij waarin de rechter kolom van OR afwijkt (1 en 1). Dat is een controle tussendoor, niet voor de doelen.
-->

---
layout: statement
build: words
---

# Rechts is <Marker>XOR</Marker>: één van beide, niet allebei

<!--
ONTDEKKEN (0:09 tot 0:11). De ontdekking krijgt een naam. XOR is de "exclusieve of": 1 als de twee bits verschillen.
Links is AND (de overdracht), rechts is XOR (de som). K2.1 behandelde AND, OR en NOT; XOR is vandaag nieuw en dit is de enige nieuwe poort.
Ik vraag: "Hoe zou je XOR met AND, OR en NOT maken?" Wie opdracht 4c van K1.1 of 4d van K2.1 heeft gemaakt, kent de formule (A OR B) AND NOT (A AND B): laat ik die leerling hem zeggen, zonder verder uit te werken.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Geven: som en overdracht van twee bits
- Uitleggen: waarom er een derde ingang is
- Doorrekenen: som en overdracht van drie bits

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de ontdekking: ze vonden zelf dat optellen uit twee poorten bestaat.
Per doel staan het werkwoord en het criterium op de slide: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: elke rekenopdracht van elke processor begint met deze poortjes. Wie ze snapt, ziet dat rekenen geen magie is.
-->

---
clicks: 1
---

# Welke invoer geeft bij XOR een 1?

<Keuze :opties="['A = 0 en B = 0', 'A = 1 en B = 1', 'A = 1 en B = 0', 'Altijd']" :goed="2" />

<!--
CONTROLE 1 (0:12 tot 0:13). Doel 1. Wisbordjes, tegelijk omhoog.
XOR is 1 als de bits verschillen. Wie B kiest, verwart XOR met OR of AND.
Wie A kiest, kijkt naar "gelijk" in plaats van "verschillend". Heeft minder dan 80% het goed, dan lopen we de tabel van slide 4 nog eens na, rij voor rij.
-->

---
clicks: 3
---

# De halve opteller: twee poorten naast elkaar

<Poortschakeling
  :ingangen="['A', 'B']"
  :reeks="[[0, 0], [0, 1], [1, 0], [1, 1]]"
  :poorten="[
    { id: 'x', type: 'XOR', in: ['A', 'B'], x: 300, y: 30 },
    { id: 'e', type: 'AND', in: ['A', 'B'], x: 300, y: 140 },
  ]"
  :uitgangen="[{ naam: 'som', van: 'x' }, { naam: 'overdracht', van: 'e' }]"
  :tekst="[
    '0 + 0 = 00',
    '0 + 1 = 01',
    '1 + 0 = 01',
    '1 + 1 = 10: som 0, overdracht 1',
  ]"
  :hoog="220"
  :iy="[60, 160]"
/>

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: som is XOR, overdracht is AND, samen heet het een halve opteller.
Bij elke klik laat ik de klas eerst voorspellen ("wat worden som en overdracht?"), dan klik ik. Ik zeg waarop de klas let: de draad die aan gaat. Een leerling legt uit waarom de overdracht bij 1 + 1 aan gaat.
Bij klik 3: "Dezelfde tabel als net, maar nu als schakeling." Ik zeg dat "half" betekent: er is geen ingang voor een overdracht van rechts. Dat komt zo.
CONTROLE 2 (wisbordje): "Heeft een halve opteller een ingang Oin voor de overdracht van rechts, ja of nee?" (Nee: een halve opteller heeft alleen A en B.)
-->

---
clicks: 1
---

# A = 1 en B = 1. Wat komt eruit?

<Keuze :opties="['som 1, overdracht 0', 'som 0, overdracht 1', 'som 1, overdracht 1', 'som 0, overdracht 0']" :goed="1" />

<!--
CONTROLE 3 (0:16 tot 0:17). Doel 1. Wisbordjes, tegelijk omhoog.
1 + 1 = 10, dus som 0 en overdracht 1. Wie A kiest, verwisselt som en overdracht.
Wie C kiest, rekent 1 + 1 = 11: dat is 3.
-->

---
clicks: 2
---

# In de middelste kolom tel je drie bits op

<div class="optel">
<pre v-click="2" class="optel-over">overdracht   1  1  .</pre>
<pre>             0  1  1
           + 0  0  1
           ---------
             1  0  0</pre>
</div>

<div v-click="1" class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">Middelste kolom: 1 + 0 + de overdracht van rechts. Dat zijn drie bits.</div>

<!--
UITLEG stap 2 (0:17 tot 0:19). Eén nieuw idee: er komt een derde ingang, de overdracht van de kolom ernaast.
Bij klik 1 laat ik de middelste kolom zien: 1 + 0 + 1. Bij klik 2 verschijnen de overdrachten boven de kolommen.
"Kan de halve opteller dit?" Nee: hij heeft maar twee ingangen. We bouwen er een met drie: de volledige opteller.
-->

<style>
.optel pre { font-size: 30px !important; line-height: 1.5 !important; background: none !important; margin: 0; padding: 0 !important; }
.optel .optel-over { color: var(--c-moss); }
</style>

---
clicks: 5
---

# Twee halve optellers en een OR

<Poortschakeling
  :ingangen="['A', 'B', 'Oin']"
  :reeks="[[1, 1, 0], [1, 1, 1], [1, 0, 1], [0, 0, 1]]"
  :vanaf="2"
  :poorten="[
    { id: 'x1', type: 'XOR', in: ['A', 'B'], x: 150, y: 60 },
    { id: 'a1', type: 'AND', in: ['A', 'B'], x: 150, y: 150 },
    { id: 's', type: 'XOR', in: ['x1', 'Oin'], x: 400, y: 60, toon: 1 },
    { id: 'a2', type: 'AND', in: ['x1', 'Oin'], x: 400, y: 200, toon: 1 },
    { id: 'o', type: 'OR', in: ['a1', 'a2'], x: 600, y: 150, toon: 2 },
  ]"
  :kaders="[
    { x: 140, y: 36, b: 150, h: 188, naam: 'halve opteller 1' },
    { x: 385, y: 36, b: 160, h: 242, naam: 'halve opteller 2', toon: 1 },
  ]"
  :uitgangen="[{ naam: 'som', van: 's', toon: 1 }, { naam: 'Ouit', van: 'o', toon: 2 }]"
  :tekst="[
    'Halve opteller 1 telt A en B op: 1 + 1 geeft som 0 en overdracht 1.',
    'Halve opteller 2 telt die som op bij Oin, de overdracht van rechts. Oin is 0, dus de som blijft 0.',
    'De OR maakt Ouit, de overdracht naar links. 1 + 1 + 0 = 10.',
    'Oin is 1: 1 + 1 + 1 = 11. Som 1, overdracht uit 1.',
    '1 + 0 + 1 = 10. Nu komt de overdracht uit de tweede halve opteller.',
    '0 + 0 + 1 = 01. Geen overdracht uit.',
  ]"
  :hoog="300"
  :iy="[50, 110, 250]"
/>

<!--
VOORDOEN (0:19 tot 0:26). Eén klik per denkstap. Ik zeg mijn gedachte hardop, de tekst onder het beeld is mijn steun. "Oin" is de overdracht die van rechts binnenkomt, "Ouit" gaat naar links.
Klik 0: "Ik zet er eerst twee halve optellers achter elkaar. De eerste telt A en B. 1 plus 1: som 0, overdracht 1. Die overdracht bewaar ik."
Klik 1: "De tweede halve opteller telt die som bij de overdracht die van rechts binnenkomt. Die is nu 0, dus er verandert niets."
Klik 2: "Nu kan er op twee plekken een overdracht ontstaan: in de eerste of in de tweede halve opteller. Ik wil één overdracht uit. Dus een OR: als een van de twee 1 is, is de overdracht uit 1. Hier komt 10 uit: klopt met 1 plus 1."
Klik 3: "Nu zet ik Oin op 1: 1 plus 1 plus 1 is 3, dus 11. Kijk: de eerste halve opteller geeft som 0, de tweede maakt er 1 van. De overdracht uit komt van de eerste."
Klik 4: "1 plus 0 plus 1: 10. Nu komt de overdracht uit de tweede halve opteller. Daarom heb ik een OR nodig."
Klik 5: "0 plus 0 plus 1 is 1. Nergens een overdracht."
Voor elke klik laat ik de klas voorspellen wat som en Ouit worden. De klas let op welke halve opteller de overdracht maakt; een leerling legt uit waarom er een OR nodig is.
-->

---
clicks: 1
---

# Waarom heeft de volledige opteller drie ingangen?

<Keuze :opties="['Hij neemt de overdracht van de kolom ernaast mee', 'Hij telt drie getallen op', 'XOR heeft drie ingangen nodig', 'De derde ingang is een reserve']" :goed="0" />

<!--
CONTROLE 4 (0:26 tot 0:27). Doel 2. Wisbordjes, tegelijk omhoog.
De derde ingang is de overdracht die in de kolom van rechts is ontstaan. Wie B kiest, denkt dat er drie getallen worden opgeteld: het zijn twee getallen en één overdracht.
Wie C kiest, haalt de poort en het blok door elkaar. Heeft minder dan 80% het goed, dan ga ik terug naar slide 10, de middelste kolom.
-->

---
clicks: 3
---

# Vul de tabel van de volledige opteller in

Opdracht 1 op je werkblad. Uitkomst: overdracht, dan som.

<Voorspel :rijen="[
  { code: '0 + 0 + 1', uit: '01', bij: 'overdracht 0, som 1' },
  { code: '0 + 1 + 1', uit: '10', bij: 'overdracht 1, som 0' },
  { code: '1 + 1 + 1', uit: '11', bij: 'overdracht 1, som 1' },
]" :breed="220" />

<!--
BEGELEIDE INOEFENING (0:27 tot 0:33). Werkblad opdracht 1, de acht rijen. Ik doe rij 2 van de tabel (0 + 0 + 1) op het bord met x, e, f, som en Ouit. Wij doen rij 4 (0 + 1 + 1) samen. Jij doet rij 6 en 8 alleen.
Ik zeg hardop bij rij 2: "A XOR B is 0, A AND B is 0. Dan: 0 XOR Oin is 1, 0 AND Oin is 0. Ouit is 0 OR 0 is 0."
Na ongeveer 4 minuten klik ik de uitkomsten van rij 2, 4 en 8 (Oin = 1). Rij 6 (1 + 0 + 1) klik ik niet: die is de vraag van de volgende slide. Ik controleer vooral de rijen met Oin = 1: daar gaat het vaak fout.
Een handige controle: tel de enen in A, B en Oin. Dat aantal is gelijk aan 2 keer de overdracht plus de som.
-->

---
clicks: 1
---

# A = 1, B = 0, Oin = 1. Wat komt eruit?

<Keuze :opties="['som 1, overdracht 0', 'som 1, overdracht 1', 'som 0, overdracht 0', 'som 0, overdracht 1']" :goed="3" />

<!--
CONTROLE 5 (0:33 tot 0:34). Doel 3. Wisbordjes, tegelijk omhoog. Ik ga pas verder naar het zelfstandig werken als ongeveer 80% het goed heeft.
1 + 0 + 1 = 10: som 0, overdracht 1. Wie B kiest, telt 1 + 1 niet als 10. Wie A kiest, negeert de derde ingang.
Heeft minder dan 80% het goed, dan doen we nog twee rijen van opdracht 1 samen en kort ik het zelfstandig werken in.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: 1, 2a, 2b en 3
- Vwo: 1, 2b, 4a en 5
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 6. Ik kijk mee.

</div>

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Begin pas als controle 5 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 5 onder de 80% zat, werkt eerst met mij aan opdracht 1. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Ik loop rond en kijk eerst bij de leerlingen die bij de wisbordjes twijfelden.
Huiswerk: 2c voor iedereen, 4b (Python) en 4c ook voor vwo. Opdracht 6 is vrijwillig.
-->

---

# Wat neem je mee uit deze les?

1. Welke twee poorten maken een halve opteller?
2. Waarom heeft een volledige opteller drie ingangen?
3. Reken door: A = 1, B = 1, Oin = 1. Som en Ouit?

<!--
EXIT-TICKET (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1) XOR en AND. 2) Voor de overdracht van de kolom ernaast. 3) som 1, Ouit 1 (1 + 1 + 1 = 11).
Vraag 1 hoort bij doel 1, vraag 2 bij doel 2, vraag 3 bij doel 3. Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 3 goed, dan begin ik K2.3 met de rij 1 + 1 + 1 op het bord.
-->

---
layout: end
---

# En voor acht bits?

Volgende les: een schakeling die onthoudt

<!--
AFSLUITING (0:49). Eén opteller telt één kolom. Voor acht bits zet je er acht achter elkaar: dat doen we in K2.4. Eerst K2.3: hoe kan een schakeling iets onthouden?
-->
