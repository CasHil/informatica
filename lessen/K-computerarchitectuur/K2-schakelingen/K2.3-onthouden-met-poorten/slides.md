---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "K2.3 De flipflop: hoe een chip één bit onthoudt"
info: Informatica havo/vwo, keuzethema K Computerarchitectuur, subdomein K2 Digitale schakelingen.
layout: cover
---

# Onthouden met poorten

De flipflop

<!--
Les K2.3. Vorige les: optellen met poorten (K2.2). Volgende les: van optelsom tot rekeneenheid (K2.4).
Klaarleggen: wisbordjes en stiften, werkblad K2.3 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# 1 + 1 + 1 in de volledige opteller: wat komt eruit?

Ophalen van de vorige les. Schrijf de letter op je wisbordje.

<Keuze :opties="['som 0, Ouit 1', 'som 1, Ouit 0', 'som 1, Ouit 1', 'som 0, Ouit 0']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit K2.2. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
1 + 1 + 1 = 11: som 1 en Ouit 1. Wie A kiest, rekent 1 + 1 + 1 als 10 en is de derde bit vergeten.
Wie B kiest, verwisselt som en overdracht. Heeft minder dan 80% het goed, dan doe ik de rij 1 + 1 + 1 op het bord, draad voor draad, voordat ik verderga.
Ik zeg erbij: elke opteller die we bouwden gaf bij dezelfde invoer dezelfde uitvoer.
Tweede vraag mondeling, uit K1.1 (andere unit): "Wat geeft A OR B als A = 0 en B = 0? En met een NOT erachter?" (nul, dan één). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Ik heb dit straks nodig bij de NOR.
-->

---
layout: statement
---

# Geeft dezelfde invoer altijd dezelfde uitvoer?

Ja of nee, voor elke schakeling

<!--
ONTDEKKEN (0:03 tot 0:04). De opteller deed dat altijd. Iedereen schrijft ja of nee op het wisbordje, op mijn teken omhoog.
Ik verwacht dat vrijwel iedereen ja schrijft. Ik schrijf het aantal op het bord; we komen er na de volgende slide op terug.
-->

---
clicks: 5
---

# Wat is Q na elke klik?

Q is de bit die de schakeling bewaart. S en R zijn twee schakelaars.

<Poortschakeling
  :ingangen="['S', 'R']"
  :reeks="[[0, 1], [0, 0], [1, 0], [0, 0], [0, 1], [0, 0]]"
  :poorten="[
    { id: 'n1', type: 'NOR', in: ['R', 'n2'], x: 300, y: 30, lane: 148 },
    { id: 'n2', type: 'NOR', in: ['S', 'n1'], x: 300, y: 170, lane: 112 },
  ]"
  :uitgangen="[{ naam: 'Q', van: 'n1' }, { naam: 'niet Q', van: 'n2' }]"
  :tekst="[
    'R = 1: wissen. Q is 0.',
    'S en R zijn allebei 0. Q is nog steeds 0.',
    'S = 1. Q is 1.',
    'S en R weer allebei 0, net als twee klikken terug. Q is 1.',
    'R = 1. Q is 0.',
    'S en R voor de derde keer allebei 0. Q is 0.',
  ]"
  :hoog="260"
  :iy="[190, 50]"
/>

<!--
ONTDEKKEN (0:04 tot 0:10). NOR is een OR met het rondje van de NOT-poort erachter (K2.1: rondje is omdraaien): 1 alleen als beide ingangen 0 zijn. Ik zeg dat één keer, de klas hoeft het nu niet uit te rekenen. S zet Q aan, R zet Q uit.
Eerst voorspellen, dan klikken. Voor klik 1, 3 en 5 schrijft iedereen op het wisbordje wat Q wordt en houdt het omhoog. Ik zeg waarop de klas let: wat er daarvoor gebeurde. Een leerling legt uit waarom dezelfde invoer een andere Q geeft.
Klik 1: S en R zijn 0, Q blijft 0. Klik 3: dezelfde invoer als bij klik 1. Verwacht: veel leerlingen schrijven 0. Het wordt 1. Ik laat het even staan.
Klik 5: nog een keer dezelfde invoer, nu is Q weer 0.
Ik vraag: "Drie keer S = 0 en R = 0. Drie keer een andere Q. Wat zegt dat over onze vraag van net?"
Ik zeg nog niets over lussen of poorten. Vragen die helpen: "Wat is er anders aan de drie momenten?" (wat er daarvoor gebeurde).
-->

---
layout: statement
build: words
---

# De schakeling <Marker>onthoudt</Marker>: een flipflop

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking krijgt een naam: flipflop. De uitvoer hangt niet alleen af van de invoer, maar ook van wat er eerst gebeurde.
Een flipflop bewaart precies één bit. Precies gezegd is dit een SR-latch (S van set, R van reset); "flipflop" is de gewone naam. We gebruiken flipflop.
Terug naar de vraag van slide 3 en het aantal ja's op het bord: wie zegt nu nog ja? Voor een opteller klopt ja nog steeds, voor deze schakeling niet.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Bepalen: Q na elke stap
- Uitleggen: waarom een flipflop onthoudt
- Opslaan: een getal in acht flipflops

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de ontdekking: je vond zelf dat de schakeling onthoudt.
Per doel staan het werkwoord en het criterium op de slide: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: elk geheugen begint met een bit dat blijft. Registers in de processor, zoals de accumulator A uit E1.3, zijn acht van zulke flipflops naast elkaar.
-->

---
layout: default
---

# De uitvoer loopt terug naar de ingang

NOR is een OR met een NOT erachter: 1 alleen als beide ingangen 0 zijn.

<Poortschakeling
  :ingangen="['S', 'R']"
  :reeks="[[0, 1], [0, 0]]"
  :vanaf="-1"
  eigen
  :poorten="[
    { id: 'n1', type: 'NOR', in: ['R', 'n2'], x: 300, y: 30, lane: 148 },
    { id: 'n2', type: 'NOR', in: ['S', 'n1'], x: 300, y: 170, lane: 112 },
  ]"
  :uitgangen="[{ naam: 'Q', van: 'n1' }, { naam: 'niet Q', van: 'n2' }]"
  :hoog="260"
  :iy="[190, 50]"
/>

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: de lus. Bedien deze slide in het venster dat de klas ziet: klik op S en R om ze om te zetten.
De uitvoer van de bovenste poort gaat de onderste in, en andersom. De draden kruisen: elke poort leest de uitvoer van de ander.
Ik zet S aan en weer uit: Q blijft 1. Ik zet R aan en weer uit: Q blijft 0. "Waar zit het geheugen?" In de lus: de twee poorten houden elkaar vast.
Ik zeg dat een opteller geen lus heeft: daar loopt elke draad van links naar rechts.
CONTROLE 1 (wisbordje): "Heeft een opteller uit K2.2 een lus, ja of nee?" (Nee: daar loopt elke draad van links naar rechts.)
-->

---
clicks: 1
---

# Q is 1, S en R worden 0: wat wordt Q?

<Keuze :opties="['0', '1', 'Dat weet je niet', 'Eerst 1, dan 0']" :goed="1" />

<!--
CONTROLE 2 (0:14 tot 0:15). Doel 1. Wisbordjes, tegelijk omhoog.
Q blijft 1: vasthouden. Wie C kiest, denkt dat de schakeling bij 0 en 0 geen vaste uitvoer heeft. Dan ga ik terug naar slide 4, klik 3.
Wie A kiest, denkt dat 0 en 0 "uit" betekent. Wie D kiest, ziet een overgang die er niet is.
-->

---
clicks: 1
---

# Drie commando's: instellen, wissen, vasthouden

| S | R | Q wordt | naam |
| --- | --- | --- | --- |
| 1 | 0 | 1 | instellen |
| 0 | 1 | 0 | wissen |
| 0 | 0 | blijft zoals het was | vasthouden |

<div v-click="1" class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">S = 1 en R = 1 tegelijk mag niet. Dan wordt niet Q ook 0.</div>

<!--
UITLEG stap 2 (0:15 tot 0:17). Eén nieuw idee: de drie commando's. De waarheidstabel van een flipflop heeft een kolom die verwijst naar "wat het was". Dat is nieuw in deze tabel: tot nu toe kwam elke tabel zonder die kolom uit.
Bij klik 1 verschijnt de verboden stand. Bij S = 1 en R = 1 zijn Q en niet Q allebei 0, en de flipflop is dan geen geheugen meer. Daarom doen we dat niet. Wat er gebeurt als je beide tegelijk loslaat, onderzoekt vwo in opdracht 5.
CONTROLE 3 (wisbordje): "Is S = 1 en R = 1 een geldig commando voor een flipflop, ja of nee?" (Nee: dan worden Q en niet Q allebei 0.)
-->

---
clicks: 4
---

# Q begint op 0. Wat is Q na elke stap?

Schrijf alle vier op je wisbordje. Dan klikken.

<Voorspel :rijen="[
  { code: 'S = 1, R = 0', uit: 'Q = 1' },
  { code: 'S = 0, R = 0', uit: 'Q = 1' },
  { code: 'S = 0, R = 1', uit: 'Q = 0' },
  { code: 'S = 0, R = 0', uit: 'Q = 0' },
]" :breed="220" />

<!--
CONTROLE 4 (0:17 tot 0:19). Doel 1. Iedereen schrijft vier keer 0 of 1 (of "1 1 0 0") en houdt het tegelijk omhoog. Daarna klik ik de uitkomsten één voor één.
Goed: 1, 1, 0, 0. Wie 1, 0, 0, 0 heeft, laat Q bij 0 en 0 terugvallen naar 0: dat is de misvatting "0 en 0 is uit".
Wie 1, 1, 0, 1 heeft, kijkt niet naar wat er vóór de laatste stap gebeurde. Heeft minder dan 80% het goed, dan laat ik slide 9 nog eens zien en loop ik de reeks stap voor stap door, met het oude Q ernaast.
-->

---
clicks: 5
---

# Zo loopt de waarde rond: stap voor stap

<Poortschakeling
  :ingangen="['S', 'R']"
  :gebeurtenissen="[[0, 0], [1, 0], 0, 0, [0, 0], 0]"
  :begin="{ n1: 0, n2: 1 }"
  :poorten="[
    { id: 'n1', type: 'NOR', in: ['R', 'n2'], x: 300, y: 30, lane: 148 },
    { id: 'n2', type: 'NOR', in: ['S', 'n1'], x: 300, y: 170, lane: 112 },
  ]"
  :uitgangen="[{ naam: 'Q', van: 'n1' }, { naam: 'niet Q', van: 'n2' }]"
  :tekst="[
    'Q is 0 en niet Q is 1. S en R zijn 0: dit blijft zo.',
    'Ik zet S op 1. Een tik is een ronde waarin alle poorten opnieuw rekenen. Die is er nog niet.',
    'Tik 1: de onderste NOR krijgt S = 1, dus zijn uitvoer wordt 0.',
    'Tik 2: de bovenste NOR ziet R = 0 en niet Q = 0, dus Q wordt 1.',
    'Ik zet S weer op 0.',
    'Tik 3: de onderste NOR ziet S = 0 en Q = 1, dus de uitvoer blijft 0. Q blijft 1.',
  ]"
  :hoog="260"
  :iy="[190, 50]"
/>

<!--
VOORDOEN (0:19 tot 0:25). Eén klik per denkstap. Een tik is één ronde waarin alle poorten tegelijk naar hun ingangen kijken en hun uitvoer bijwerken. In een echte chip gaat dat binnen een miljardste seconde.
De klas let op welke poort verandert; een leerling legt uit waarom Q blijft 1 nadat S weer 0 is.
Klik 0: "Q is 0, niet Q is 1. Controle: bovenste NOR heeft R = 0 en niet Q = 1, dus 0. Onderste NOR heeft S = 0 en Q = 0, dus 1. Het klopt, er verandert niets."
Klik 1: "Ik zet S op 1. Er verandert nog niets: de poorten rekenen pas in de volgende tik."
Klik 2: "Tik 1. Onderste NOR: S is 1, dus uitvoer 0. De bovenste kijkt nog naar de oude waarde van niet Q, en die was 1, dus Q blijft 0."
Klik 3: "Tik 2. Bovenste NOR: R is 0 en niet Q is nu 0. Beide nul, dus Q wordt 1."
Klik 4: "Nu zet ik S weer op 0. Wat gebeurt er? Voorspel het."
Klik 5: "Tik 3. Onderste NOR: S is 0, maar Q is 1. Een NOR met een 1 erin geeft 0, dus niet Q blijft 0. En de bovenste ziet niet Q = 0, dus Q blijft 1. Elke poort houdt de ander vast. Dat is het onthouden."
-->

---
clicks: 1
---

# Waarom onthoudt een flipflop?

<Keuze :opties="['Er zit een geheugenchip in', 'Er zit een klok in', 'S blijft op 1 staan', 'Elke poort leest de uitvoer van de ander']" :goed="3" />

<!--
CONTROLE 5 (0:25 tot 0:26). Doel 2. Wisbordjes, tegelijk omhoog.
De uitvoer van elke poort is een ingang van de andere: de lus houdt de waarde vast. Wie A kiest, zoekt het geheugen buiten de schakeling: er zit niets anders in dan twee poorten.
Wie C kiest, denkt dat de invoer de waarde vasthoudt: S en R staan juist op 0. Heeft minder dan 80% het goed, dan laat ik slide 11 klik 5 nog eens zien en laat ik een leerling de lus aanwijzen.
-->

---
clicks: 3
---

# Acht flipflops bewaren een byte

<Register :waarden="[0, 5, 200, 200]" :tekst="[
  'Alle flipflops staan op 0.',
  'Het getal 5: 4 + 1.',
  'Het getal 200: 128 + 64 + 8.',
  'Acht flipflops: 256 getallen, van 0 tot en met 255.',
]" />

<!--
UITLEG stap 3 (0:26 tot 0:29). Eén nieuw idee: van één bit naar een byte. Eén flipflop bewaart één bit. Acht naast elkaar: een byte, zoals in C4.1.
Bij elke klik vraag ik: "Welk getal staat er nu?" Ik laat ze optellen: 128 + 64 + 8 = 200. Dit is de omrekenmethode uit C4.1 met de gewichten.
De accumulator A uit E1.3 is zo'n rij flipflops. Het werkgeheugen (RAM) gebruikt een andere techniek om een bit te bewaren, maar het idee is hetzelfde. Hoe je een heel getal in één keer in de rij zet, komt vandaag niet aan bod.
-->

---
clicks: 1
---

# Hoeveel flipflops heb je minstens nodig voor het getal 300?

<Keuze :opties="['8', '9', '10', '300']" :goed="1" />

<!--
CONTROLE 6 (0:29 tot 0:30). Doel 3. Wisbordjes, tegelijk omhoog.
8 bits komen tot 255, dus 300 past er niet in. 9 bits geven 512 mogelijkheden (0 tot en met 511): genoeg. Wie A kiest, vergeet dat een byte niet verder komt dan 255.
Wie C kiest, rondt naar boven af in tientallen. Wie D kiest, denkt dat elk getal een eigen flipflop krijgt. Heeft minder dan 80% het goed, dan laat ik slide 13 klik 3 zien en rekenen we samen 2 tot de macht 9 uit.
-->

---
clicks: 1
---

# Zet het getal 37 in acht flipflops

Schrijf de acht bits op je wisbordje, van links naar rechts.

<Register :waarden="[0, 37]" :tekst="['Welke flipflops staan aan?', '37 = 32 + 4 + 1']" />

<!--
BEGELEIDE INOEFENING en CONTROLE 7 (0:30 tot 0:35). Werkblad opdracht 1.
Ik doe 1a voor: "Q begint op 0. S = 1, R = 0: Q wordt 1. Dan S = 0, R = 0: Q blijft 1." Wij doen 1b samen. Jij doet 1c alleen.
Daarna dit wisbordje: 37 in acht bits. Goed: 00100101. Wie 10100100 schrijft, heeft de gewichten omgedraaid (128 staat links, niet rechts).
Eerst laat ik ze voorspellen, dan klik ik. Heeft minder dan 80% het goed, dan doen we opdracht 3a samen en kort ik het zelfstandig werken in.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: 2, 3 en 4
- Vwo: 3, 5 en 6
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 7. Ik kijk mee.

</div>

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Begin pas als controle 7 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7).
Wie bij controle 7 onder de 80% zat, werkt eerst met mij aan opdracht 3a. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Ik loop rond en kijk eerst bij de leerlingen die bij de wisbordjes twijfelden.
Opdracht 6 en 7 hebben papier nodig, geen computer. Wat niet af is, wordt huiswerk.
-->

---

# Wat neem je mee uit deze les?

1. Q is 0. S = 1 en R = 0, daarna S = 0 en R = 0. Wat is Q?
2. Waarom onthoudt een flipflop? Eén zin.
3. Hoeveel flipflops heb je minstens voor het getal 70?

<!--
EXIT-TICKET (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1) Q is 1 (doel 1). 2) Elke poort leest de uitvoer van de ander, dus de twee houden elkaar vast (doel 2). 3) 7: 70 past in 7 bits (tot 127) (doel 3).
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 2 goed, of hoor ik vaak "er zit een geheugen in", dan herhaal ik slide 11 van deze les in de eerste vijf minuten van K2.4.
-->

---
layout: end
---

# Optellen en onthouden: wat kan een chip nog meer?

Volgende les: een schakeling die optelt, aftrekt en meer

<!--
AFSLUITING (0:49). We hebben twee bouwstenen: een opteller en een geheugenbit. In K2.4 zetten we vier volledige optellers achter elkaar en laten we ze ook aftrekken: een rekeneenheid.
-->
