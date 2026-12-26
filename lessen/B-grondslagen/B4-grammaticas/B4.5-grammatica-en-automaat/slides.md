---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B4.5 Grammatica en automaat vergelijken"
info: Informatica vwo, domein B Grondslagen, subdomein B4 Grammatica's.
layout: cover
---

# Grammatica en automaat

Een rijtje regels en een tekening. Wat hebben ze samen?

<!--
Les B4.5, alleen vwo. Vorige les: reguliere expressies (B4.4). Hier komen B3 (automaten), B4 (grammatica's) en vooral B3.5 (wat een automaat niet kan) samen.
Klaarleggen: wisbordjes en stiften, werkblad B4.5 (één per leerling, pas uitdelen bij slide 12), exit-tickets, kladpapier voor de ontdekking.
-->

---
clicks: 1
---

# Welk woord kun je afleiden?

```text
S → aS
S → b
```

<Keuze :opties="['aab', 'aba', 'baa', 'abb']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophaalvraag uit B4.2: afleiden met regels. Dit is geen genummerd controlemoment. Iedereen schrijft een letter op het wisbordje en steekt het bordje op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed: A (aab). S ⇒ aS ⇒ aaS ⇒ aab. Elke keer dat je de eerste regel gebruikt, komt er een a bij, en met de tweede regel stop je met een b.
Wie B, C of D kiest, zet de b niet aan het eind: de enige regel die S laat verdwijnen is S → b, dus b komt altijd laatste.
Ik zeg erbij: hoofdletters zijn nonterminals, kleine letters zijn terminals (B4.1). Nieuw vandaag: een nonterminal is één letter (S in plaats van een woord als SOM) en de symbolen staan zonder spaties aan elkaar. Dat blijft zo de hele les.
Vervolgvraag: "Welke taal is dit?" Nul of meer a's en dan één b. "En als patroon?" a*b (B4.4).
Tweede ophaalvraag, mondeling, uit B3.5 (een eerdere unit): "Welke taal kan een eindige automaat niet herkennen, en waarom niet?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: evenveel a's als b's, want een eindige automaat heeft een eindig geheugen en kan niet onbegrensd tellen. Een tweede leerling zegt het in eigen woorden na. Ik heb dit straks nodig bij slide 8.
-->

---
clicks: 5
---

<script setup>
import { aPlusBPlus, regelsAPlusBPlus } from './components/automaten'
</script>

# Zoek bij elke regel de pijl

<GrammaticaAutomaat :regels="regelsAPlusBPlus" :automaat="aPlusBPlus" />

Schrijf achter elke regel zijn pijl. `ε` betekent: niets.

<!--
ONTDEKKEN (0:03 tot 0:10). Links een grammatica, rechts een automaat. Beide beschrijven dezelfde taal, maar ik zeg dat nog niet.
Eerst zelf, 3 minuten, op kladpapier: "Neem de vijf regels over en schrijf achter elke regel bij welke pijl hij hoort. Eén regel hoort bij iets anders dan een pijl." Tweetallen, geen hulp. Eén teken is nieuw: ε is het lege woord. B → ε betekent: B mag verdwijnen, hier mag het woord stoppen.
Loop rond. Veel leerlingen vinden de eerste vier regels snel. De regel B → ε is het lastigst: vraag "Wat is er bijzonder aan B in de tekening?" (de dubbele cirkel).
Dan klik ik, één regel per klik: de regel licht op, de pijl ook. Klik 1: S → aA is de pijl van S naar A met a. Klik 2: A → aA, de lus. Klik 3: A → bB. Klik 4: B → bB, de lus. Klik 5: B → ε: B is een eindtoestand.
Vraag daarna: "Welke taal is dit?" Eén of meer a's, dan één of meer b's: a+b+, de automaat uit B4.4 (daar heetten de toestanden q0, q1 en q2). Uit het exit-ticket van B4.4: wie daar + en * door elkaar haalde, vraag ik hier: "Waarom is dit a+b+ en niet a*b*?" (S en A zijn geen eindtoestanden: er moet minstens één a en één b komen.)
-->

---
layout: statement
build: words
---

# Elke regel is een <Marker>stuk</Marker> van de automaat

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin, door de leerlingen zelf gevonden. Nu de namen.
Een nonterminal is een toestand. Het startsymbool S is de begintoestand. Een regel A → aB is een pijl van A naar B met a. Een regel A → ε maakt A tot eindtoestand.
Dit is dezelfde taal op drie manieren beschreven: een patroon (B4.4), een automaat (B3), een grammatica (B4). Vanaf hier is het gereedschap: wat je met de ene beschrijving kunt, kun je ook met de andere.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Automaat en grammatica in elkaar omzetten
- Uitleggen wat een grammatica extra kan
- Met een reden de passende beschrijving kiezen

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de ontdekking: ze hebben zelf gezien dat regel en pijl bij elkaar horen.
Waarom dit ertoe doet: in B3.5 zagen we dat een eindige automaat iets niet kan. Hier kijken we welk gereedschap dat dan wel kan, en wanneer je dat nodig hebt: haakjes in een som, tags in een webpagina, blokken in Python.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 controleer ik met controle 1 en 4, doel 2 met controle 2, doel 3 met controle 3. Alles komt terug op het exit-ticket.
-->

---
clicks: 3
---

<script setup>
import { pijlRegel, eindRegel, startRegel } from './components/automaten'
</script>

# Elke regel hoort bij één stuk van de tekening

<div style="display: grid; grid-template-columns: repeat(3, 270px); gap: 19px; margin-top: 14px">
<div v-click="1">
<p style="font-size: 30px; font-family: var(--f-mono); margin: 0 0 4px"><code>A → aB</code></p>
<AutomaatTekening :toestanden="pijlRegel.toestanden" :overgangen="pijlRegel.overgangen" begin="X" :breed="270" :hoog="130" />
<p style="font-size: 22px; margin: 0">een pijl met a</p>
</div>
<div v-click="2">
<p style="font-size: 30px; font-family: var(--f-mono); margin: 0 0 4px"><code>A → ε</code></p>
<AutomaatTekening :toestanden="eindRegel.toestanden" :overgangen="eindRegel.overgangen" begin="X" :breed="270" :hoog="130" />
<p style="font-size: 22px; margin: 0">een eindtoestand</p>
</div>
<div v-click="3">
<p style="font-size: 30px; font-family: var(--f-mono); margin: 0 0 4px"><code>S</code></p>
<AutomaatTekening :toestanden="startRegel.toestanden" :overgangen="startRegel.overgangen" begin="S" :breed="270" :hoog="130" />
<p style="font-size: 22px; margin: 0">de begintoestand</p>
</div>
</div>

<!--
UITLEG stap 1 (0:12 tot 0:16). Eén nieuw idee: de vertaalregels tussen grammatica en automaat. Elke klik één regel; eerst vraag ik "wat verwacht je?".
De klas voorspelt per klik wat de regel wordt en let op wat links en rechts van de pijl staat. Een leerling verklaart waarom A → ε een eindtoestand maakt.
Verbinding: de regels en de tekening zijn twee weergaven van dezelfde automaat.
Hardop denken: "Klik 1: A → aB. Links van de pijl staat waar ik vandaan kom, rechts wat ik lees en waar ik heen ga. Een a lezen en dan B: een pijl van A naar B met a. Klik 2: A → ε. Er komt niets meer: het woord mag hier stoppen. Dus A is een eindtoestand. Klik 3: S is het startsymbool. Daar begint de afleiding, dus daar begint de automaat."
Ik zeg erbij: alles wat de automaat leest, staat in de regels. Een regel die nog iets achter de nonterminal zet (zoals A → aBb) heeft geen pijl; dat komt in stap 2.
Nog niet erbij: regels met twee hulpsymbolen, en de omzetting van een regel naar meerdere pijlen.
Vraagt iemand naar S → b? Dat is een pijl met b naar een nieuwe eindtoestand waar niets meer uit vertrekt. Op het werkblad komt die vorm niet voor.
-->

---
clicks: 1
---

# Wat wordt A → bC in de automaat?

<Keuze :opties="['Eindtoestand C', 'Pijl van A naar C met b', 'Pijl van C naar A met b', 'Pijl van b naar A met C']" :goed="1" />

<!--
CONTROLE 1 (0:16 tot 0:17), doel 1. Wisbordjes, tegelijk omhoog, dan klikken.
Goed: B. Links van de pijl staat waar je vandaan komt (A), rechts wat je leest (b) en waar je heen gaat (C).
Wie A kiest, verwart deze regel met een ε-regel: die maakt een eindtoestand, deze regel leest een b. Wie C kiest, draait de richting om. Wie D kiest, ziet b als toestand: kleine letters zijn symbolen, hoofdletters toestanden.
Minder dan 80% goed: dan ga ik terug naar slide 3, klik 3 (A → bB) en zeg ik de regel hardop in woorden.
CONTROLE 1b, doel 1, mondeling op een wisbordje: "In S → aA, A → bA, A → ε: is S een eindtoestand, ja of nee?" Goed: nee, alleen A heeft een ε-regel. Wie ja zegt, denkt dat de begintoestand altijd een eindtoestand is.
-->

---
clicks: 4
---

# Wat maakt de regel S → aSb?

<Nesten :n="3" />

<p v-click="4" class="les-bijschrift" style="font-size: 22px; color: var(--c-ink)">S staat in het midden: elke a komt samen met een b. Dat heet nesten.</p>

<!--
VOORDOEN, hardop denken (0:17 tot 0:23). Eén nieuw idee: een regel waarbij de nonterminal in het midden staat. We leiden aaabbb af. Eerst vraag ik: "Wat denk je dat er bij een regel met S in het midden gebeurt?" Dan klik ik.
Klik 0: "We beginnen met het startsymbool S."
Klik 1: "S → aSb. S wordt a, dan S, dan b. Let op: S staat nu in het midden, met links een a en rechts een b."
Klik 2: "Nog een keer op de S in het midden. Links nu aa, rechts bb. S blijft in het midden."
Klik 3: "En nog een keer. Drie a's links, drie b's rechts. Elke keer komen er een a en een b bij, tegelijk, aan weerszijden."
Klik 4: "Nu S → ε: S verdwijnt. Wat overblijft, is aaabbb."
De klas let op waar S blijft staan en wat er links en rechts bij komt. Een leerling verklaart waarom elke a samen met een b komt.
Daarna zeg ik het verband met B3.5 hardop: "De automaat kon dit niet: tellen zonder grens past niet in een eindig aantal toestanden. De grammatica hoeft niet te tellen. Het zit in de regel: elke a komt samen met een b. En je mag de regel zo vaak toepassen als je wilt: er is geen grens."
Ik haal B4.1 op: "In opdracht 6 schreven jullie zelf S → a b | a S b. Dit is die regel; met S → ε hoort ook het lege woord erbij."
Nog niet erbij: de ontleedboom (B4.2), en een bewijs dat geen enkele automaat dit kan (dat hebben we in B3.5 gezien).
-->

---
clicks: 1
---

# Welke regel past niet in een automaat?

<Keuze :opties="['A → aB', 'A → ε', 'S → aSb', 'S → bS']" :goed="2" />

<!--
CONTROLE 2 (0:23 tot 0:25), doel 2. Wisbordjes.
Goed: C (S → aSb). Bij een pijl komt na het gelezen symbool precies één toestand. Hier staat S in het midden, met nog een b erachter: de automaat moet onthouden dat er nog een b moet komen, en dat zijn er onbegrensd veel. Dat kan een eindige automaat niet (B3.5). Ik zeg het precies: de regel kan geen pijl worden; dat er voor deze taal ook geen andere automaat is, weten we uit B3.5.
Wie A of D kiest, ziet niet dat die regels pijlen worden (A → aB: pijl met a; S → bS: lus). Wie B kiest, vergeet dat een regel met ε wel in de automaat past: niet als pijl, maar als eindtoestand.
Minder dan 80% goed: doe slide 8, klik 1 nog eens: "waar staat de S? In het midden, met een b erachter."
CONTROLE 2b, doel 2, mondeling op een wisbordje: "Is A → bA een regel met nesten, ja of nee?" Goed: nee, de nonterminal staat achteraan. Wie ja zegt, noemt elke regel met een nonterminal nesten.
-->

---
clicks: 3
---

# Kies de beschrijving die past

<div class="cols-2">
<div v-click="1">

**Automaat of patroon**

- een postcode
- een even aantal a's
- een datum zoals 12-03-2025

</div>
<div v-click="2">

**Grammatica met nesten**

- haakjes die kloppen
- evenveel a's als b's, eerst a's
- een som zoals 2*(3+4)

</div>
</div>

<p v-click="3" class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">Een compiler, het programma dat code voor de computer vertaalt, gebruikt allebei.</p>

<!--
UITLEG stap 3 (0:25 tot 0:29). Eén nieuw idee: welke beschrijving past bij welke taal. Vragen per regel: "Heeft dit een grens aan het onthouden?"
Klik 1: links. Een postcode heeft een vaste vorm: vier cijfers, twee letters. (Uit B3.5: wie daar "te groot" schreef in plaats van "geen grens", krijgt hier de beurt: "Een postcode is zes tekens lang. Is dat een probleem voor een automaat?" Nee: lang is niet onbegrensd.) Even aantal a's: twee toestanden. Een datum: dag, maand, jaar, een vaste vorm. Dat past in een patroon (B4.4) of een automaat (B3).
Klik 2: rechts. Haakjes: je moet onthouden hoe diep je zit, en dat kan elk getal zijn. Evenveel a's als b's: B3.5. Een som met haakjes: haakjes in haakjes, zo diep als je wilt. Dat vraagt een regel zoals S → aSb, of S → (S).
Klik 3: een compiler (het programma dat jouw code omzet) knipt de tekst eerst in woorden, en dat kan met patronen (is dit een getal, een naam?). Daarna haalt hij met een grammatica de opbouw eruit (haakjes, blokken). De taalreferentie van Python is ook zo ingedeeld: eerst de woorden, zoals de regel voor een getal uit B4.3, dan de grammatica.
De vakwoorden zeg ik één keer: wiskundigen noemen de talen links "regulier" en de talen rechts "contextvrij". Niet toetsen, wel herkennen als ze het ergens lezen.
Twijfelgeval: "haakjes die kloppen, hoogstens drie diep". Patroon of grammatica? Een patroon, want er is een grens.
-->

---
clicks: 1
---

# Welke taal heeft een grammatica nodig?

<Keuze :opties="['Een postcode', 'Haakjes die kloppen', 'Even aantal a\'s', 'ab*']" :goed="1" />

<!--
CONTROLE 3 (0:29 tot 0:31), doel 3. Wisbordjes.
Goed: B (haakjes die kloppen). Hoe diep je in haakjes zit, kan elk getal zijn: dat past niet in een eindig aantal toestanden. De andere drie hebben een vaste vorm of onthouden maar een begrensd stukje.
Wie A kiest, ziet de postcode als lang en dus "ingewikkeld"; de vorm is vast: vier cijfers, twee letters. Wie C kiest, vergeet dat even of oneven met twee toestanden kan (B3.3). Wie D kiest, ziet een patroon als "te simpel" voor een regel, maar patronen beschrijven juist de eenvoudige talen.
Minder dan 80% goed: stel per taal de vraag "heeft het getal een grens?" (B3.5, slide 12).
-->

---
clicks: 5
---

<script setup>
import { evenA, regelsEvenA } from './components/automaten'
</script>

# Samen: schrijf de regels bij deze automaat

<GrammaticaAutomaat :regels="regelsEvenA" :automaat="evenA" :onthul="true" />

<!--
BEGELEIDE INOEFENING (0:31 tot 0:36). Deel nu het werkblad uit, opdracht 1. Dezelfde automaat als in B3.3, B3.4 en B3.5 (even aantal a's), nu met de toestanden S en T. De tekening is zichtbaar; de regels komen pas bij de klik.
Eerst doen de leerlingen 1a en 1b alleen, in een minuut: voorspellen welke woorden (ab en aab) bij de grammatica van de ontdekking horen en een regel toevoegen zodat ook a een woord is (A → ε).
Ik doe 1c: de pijl van S naar T met a. "Links van de pijl komt waar ik vandaan kom, rechts wat ik lees en waar ik heen ga: S → aT." Klik 1.
Wij doen 1d, CONTROLE 4 (schrijf-en-laat-zien): de regels voor de pijlen uit T. Help wie twijfelt met een vraag: "Wat weet je nu al?" Iedereen schrijft ze op het wisbordje en laat ze zien. Goed: T → aS en T → bT. Dan klik ik 2 en 3 (de pijlen verschijnen mee).
Jij doet 1e en 1f: de rest, S → bS en een regel voor de eindtoestand. Zij schrijven dat op het werkblad (opdracht 1e en 1f); ik controleer met klik 4 (S → bS) en klik 5 (S → ε, S wordt een eindtoestand). Vraag: "Waarom is S de eindtoestand?" Het lege woord heeft nul a's en dat is even.
Fouten: de richting omgedraaid (T → Sa), de ε-regel vergeten, of de lus (S → bS) niet als regel herkend. Minder dan 80% goed: ga terug naar slide 6, klik 1, en doe de twee regels samen pijl voor pijl; daarna schrijft de klas de regels voor S zelf.
-->

---

# Nu jij: werk verder op het werkblad

- Basis: opdracht 2, 3 en 5
- Verdieping: opdracht 2, 4 en 5
- De eerste twee minuten werk je alleen
- Vast? Hint, dan je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Maak opdracht 6.<br>
Thuis basis: 2c, 2d, 4, 5e t/m 5g.<br>
Verdieping: 2c, 2d, 4d, 5a t/m 5d en 6.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Ik start alleen als controle 3 en 4 goed gingen. Anders doe ik eerst opdracht 1e tot en met 1g klassikaal en kort ik de tijd in tot 7 minuten.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 3 of 4 fout had, werkt eerst met mij aan opdracht 1e tot en met 1g. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Alles kan op papier; er is geen computer nodig.
Huiswerk basis: opdracht 2c, 2d, 4 en 5e tot en met 5g. Huiswerk verdieping: opdracht 2c, 2d, 4d, 5a tot en met 5d en 6. Geef de antwoorden van het huiswerk mee.
-->

---

# Laat zien wat je meeneemt

1. Schrijf de regels: pijl a van S naar A, lus b op A, A is eindtoestand.
2. Haakjes die kloppen: automaat of grammatica? Leg uit.
3. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Vraag 1: doel 1 (omzetten). Vraag 2: doel 2 en 3 (uitleggen en kiezen).
Antwoord 1 (doel 1): S → aA, A → bA, A → ε. Fout: de ε-regel vergeten (A is dan geen eindtoestand), of de richting omgedraaid.
Antwoord 2 (doel 2 en 3): grammatica. Hoe diep je in haakjes zit, kan elk getal zijn; een eindige automaat heeft een eindig geheugen. Een regel zoals S → (S)S doet het wel. Goed als de leerling "onbegrensd" of "geen grens" noemt.
Na de les noteer ik per antwoord het percentage. Wie "te lang" noemt in plaats van "geen grens", krijgt het briefje terug met de vraag erbij: "Hoe lang is een postcode, en heeft die een automaat?"
-->

---
layout: end
---

# Drie beschrijvingen, één taal

Patroon, automaat en grammatica

<!--
AFSLUITING (0:49). Een reguliere taal heeft drie beschrijvingen die elkaar vertalen: een patroon, een automaat en een grammatica in pijlvorm. Een grammatica met nesten kan ook talen maken die geen enkele automaat aankan. Dat is het eind van domein B3 en B4.
-->
