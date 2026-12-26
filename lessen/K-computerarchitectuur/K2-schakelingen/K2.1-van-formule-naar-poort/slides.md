---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "K2.1 Logische poorten: een formule als schakeling"
info: Informatica havo/vwo, keuzethema K Computerarchitectuur, subdomein K2 Digitale schakelingen.
layout: cover
---

# Van formule naar poort

Hoe een chip AND, OR en NOT uitvoert

<!--
Les K2.1. Vorige les: K1.2 (tabellen en vereenvoudigen). Volgende les: K2.2 (optellen met poorten).
Klaarleggen: wisbordjes en stiften, werkblad K2.1 (één per leerling), exit-tickets, papier om schakelingen te tekenen.
-->

---
clicks: 1
---

# Welke formule is gelijk aan NOT (A AND B)?

Schrijf de letter op je wisbordje.

<Keuze :opties="['NOT A AND NOT B', 'A OR B', 'NOT A AND B', 'NOT A OR NOT B']" :goed="3" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit K1.2: De Morgan. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: D. NOT gaat naar binnen en AND wordt OR.
Wie A kiest, laat de AND staan (de fout uit het zoekspel van K1.2). Wie B kiest, haalt het NOT weg. Wie C kiest, ontkent maar één variabele.
Ik zeg erbij: "Een kortere formule is een kleinere schakeling. Vandaag zien we waarom: elke operator is een onderdeel van een chip."
Tweede vraag mondeling, uit C4.1 (andere unit): "Hoeveel verschillende getallen kun je met drie bits maken?" (acht). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Ik heb dit straks nodig bij de acht standen van drie schakelaars.
-->

---

# Zo bouwen we een onderdeel dat rekent

- Vandaag: poorten en schakelingen tekenen
- Dan: optellen met poorten
- Dan: onthouden met poorten
- Aan het eind: een onderdeel dat optelt en aftrekt

<!--
OVERZICHT (0:02 tot 0:03). Dit is de eerste les van de unit. Ik zeg in één adem wat de vier lessen opleveren: K2.1 poorten en schakelingen tekenen, K2.2 optellen, K2.3 onthouden, K2.4 alles samen in een rekeneenheid.
Wat de lessen verbindt: elke les gebruikt de poorten van vandaag.
-->

---

# Wanneer brandt de lamp?

Voorspel eerst: schrijf op werkblad opdracht 1a bij welke standen de lamp brandt.

<Kring soort="serie" />

<!--
ONTDEKKEN (0:03 tot 0:07). Bedien deze slide in het venster dat de klas ziet; een klik op een schakelaar zet hem om. De kring is interactief.
Eerst kijken we alleen en klik ik nog niet: "Stroom gaat rond: batterij, schakelaar A, schakelaar B, lamp, terug. Wanneer brandt de lamp?" De leerlingen vullen de tabel van opdracht 1a eerst in op papier (voorspellen), dan test ik elke stand en kijk ik wie goed zat.
Ik zeg waarop de klas let: bij welke standen brandt de lamp? Ik vraag: "Welke operator uit K1.1 is dit?" Een leerling legt uit: AND, want beide schakelaars moeten dicht zijn.
Het logboek rechts vult zich met de standen die ik probeer.
-->

---

# En als de schakelaars naast elkaar staan?

Voorspel weer eerst: opdracht 1c.

<Kring soort="parallel" />

<!--
ONTDEKKEN (0:07 tot 0:10). Dezelfde werkwijze. De stroom kan nu twee wegen nemen. Voorspellen op papier, dan testen. De klas let op de standen waarbij de lamp brandt; een leerling legt uit waarom het OR is.
Ik vraag: "Welke operator is dit?" OR. Bij de laatste stand 1 1 brandt de lamp, want één weg is genoeg.
Ik vraag door: "En NOT? Kun je dat met een gewone schakelaar maken?" Een schakelaar die dicht is als de ingang 0 is: dat is lastig te maken met een gewone schakelaar van metaal. Een transistor kan dat wel (zie volgende slides). Ik laat het daarbij.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Benoemen: de poorten bij hun tekening
- Bepalen: de waarde van elke draad
- Tekenen: een formule als schakeling

</Stagger>

<!--
DOELEN (0:10 tot 0:11). Na het schakelaarsspel: je hebt zelf gezien dat AND en OR schakelingen zijn.
Per doel staan het werkwoord en het criterium op de slide: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: een processor is een enorme schakeling van zulke onderdelen. Wie een formule kan omzetten naar een tekening en terug, kan zien wat een chip doet.
Nog niet vandaag: optellen met poorten (K2.2) en onthouden (K2.3).
-->

---
layout: statement
build: words
---

# Een chip bouwt dit met <Marker>poorten</Marker>

<!--
UITLEG stap 1 (0:11 tot 0:12). Eén nieuw idee: de naam poort. Een poort is een klein onderdeel op een chip met één of twee ingangen en één uitgang. Hij doet AND, OR of NOT.
Kern, in één zin: "In plaats van een schakelaar die je met je hand omzet, wordt de stand bepaald door de stroom uit een andere poort. Een transistor is zo'n schakelaar die door stroom wordt bediend. Een poort is een paar transistoren bij elkaar."
Hoe een transistor binnenin werkt, valt buiten deze les.
CONTROLE 1 (wisbordje): "Is een schakelaar die je met je hand omzet een poort, ja of nee?" (Nee: een poort wordt bediend door stroom uit een andere poort.)
-->

---
clicks: 3
---

# Elke operator heeft een symbool

<div style="display: flex; gap: 50px; justify-content: center; margin-top: 10px">
  <div v-click><Poort soort="AND" :naam="true" /><div class="les-bijschrift" style="font-size: 22px">1 als beide 1</div></div>
  <div v-click><Poort soort="OR" :naam="true" /><div class="les-bijschrift" style="font-size: 22px">1 als minstens één 1</div></div>
  <div v-click><Poort soort="NOT" :naam="true" /><div class="les-bijschrift" style="font-size: 22px">draait om</div></div>
</div>

<!--
UITLEG stap 2 (0:12 tot 0:14). Eén nieuw idee: de tekening. Eén klik per poort. Links de ingangen, rechts de uitgang.
AND heeft een rechte rug, OR een gebogen rug met punt. NOT is een driehoek met een rondje: het rondje betekent "omdraaien".
Eerst laat ik de klas voorspellen: "Wat denk je dat het rondje betekent?" (omdraaien). Het rondje komt straks terug.
Ik zeg: "De naam in het blokje hoort er niet altijd bij; in een echte schakeling zie je alleen de vorm. Bij ons staat de naam erbij."
-->

---
clicks: 1
---

# Hoe heet deze poort?

<div style="margin: 0 0 6px"><Poort soort="OR" /></div>

<Keuze :opties="['AND', 'NOT', 'OR', 'Geen van de drie']" :goed="2" />

<!--
CONTROLE 2 (0:14 tot 0:15). Doel 1. Wisbordjes. De poort heeft een gebogen rug en geen rondje.
Goed: C (OR). Wie A kiest, verwart de gebogen rug met de rechte; kijk naar de ingangen: AND heeft een rechte achterkant. Wie B kiest, ziet een rondje dat er niet is. Wie D kiest, heeft de vormen nog niet gekoppeld.
Daarna vraag ik mondeling: "Teken in de lucht de poort van NOT." Heeft minder dan 80% het goed, dan laat ik slide 8 nog eens zien, maar dan laat ik de klas eerst raden.
-->

---
clicks: 3
---

# Reken de schakeling door

<Schakeling modus="reken" :invoer="{ A: 0, B: 1, C: 1 }" :poorten="[
  { id: 'g1', soort: 'OR', in: ['A', 'B'] },
  { id: 'g2', soort: 'NOT', in: ['C'] },
  { id: 'g3', soort: 'AND', in: ['g1', 'g2'] },
]" uit="g3" :stappen="[['A', 'B', 'C'], ['g1'], ['g2'], ['g3']]" :zeg="[
  'De schakelaars staan op A = 0, B = 1 en C = 1.',
  'OR: B is 1, dus de uitgang is 1.',
  'NOT: C is 1, dus de uitgang is 0.',
  'AND: 1 en 0 geven 0. De lamp blijft uit.',
]" />

<!--
VOORDOEN (0:15 tot 0:19). Doel 2. Eén klik per denkstap. Ik zeg hardop:
Klik 0: "Dit is een schakeling met drie poorten. Ik begin links, bij de schakelaars: A is 0, B is 1, C is 1. Een gele draad is 1, een blauwe is 0."
Klik 1: "Welke poort kan ik nu uitrekenen? De OR: zijn beide ingangen bekend? Ja, A en B. B is 1, dus OR is 1."
Klik 2: "De NOT heeft maar C nodig. C is 1, NOT draait om: 0."
Klik 3: "De AND moet wachten tot de OR en de NOT klaar zijn. Nu zijn ze allebei bekend: 1 en 0. AND geeft 0. De lamp blijft uit."
Regel: een poort kun je pas uitrekenen als al zijn ingangen bekend zijn. Dus van links naar rechts.
Vóór klik 1 laat ik de klas voorspellen: "Welke draad wordt geel?" Ik laat ze antwoorden voordat ik klik. De klas let op welke draad geel wordt; een leerling legt uit waarom de AND moet wachten.
CONTROLE 3 (wisbordje): "Schrijf je bij het doorrekenen van een schakeling de formule korter, ja of nee?" (Nee: je bepaalt van links naar rechts of elke draad 1 of 0 is.)
-->

---
clicks: 1
---

# Nu staat A = 1, B = 0, C = 0. Wat gebeurt er?

<Schakeling modus="reken" :invoer="{ A: 1, B: 0, C: 0 }" :poorten="[
  { id: 'g1', soort: 'OR', in: ['A', 'B'] },
  { id: 'g2', soort: 'NOT', in: ['C'] },
  { id: 'g3', soort: 'AND', in: ['g1', 'g2'] },
]" uit="g3" :stappen="[['A', 'B', 'C'], ['g1', 'g2', 'g3']]" />

<Keuze :opties="['OR 1, NOT 1: lamp aan', 'OR 1, NOT 0: lamp uit', 'OR 0, NOT 1: lamp uit', 'OR 0, NOT 0: lamp uit']" :goed="0" />

<!--
CONTROLE 4 (0:19 tot 0:21). Doel 2. Wisbordjes: de klas schrijft de letter op, daarna klik ik en kleuren de draden.
Goed: A. OR(1, 0) is 1. NOT 0 is 1. AND(1, 1) is 1: lamp aan.
Wie B kiest, draait de NOT niet om (NOT 0 is 1, niet 0). Wie C kiest, rekent OR(1, 0) als 0. Dan weet die leerling nog niet dat OR 1 geeft zodra minstens één ingang 1 is (K1.1). Wie D rekent alles fout: dan ga ik terug naar de vorige slide.
Heeft minder dan 80% het goed, dan rekent de klas de schakeling nog eens door met een andere schakelaarsstand, bijvoorbeeld A = 0, B = 0, C = 0.
-->

---
clicks: 3
---

# Van formule naar schakeling

`(A AND B) OR NOT C`

<Schakeling modus="bouw" :invoer="{ A: 0, B: 0, C: 0 }" :poorten="[
  { id: 'g1', soort: 'AND', in: ['A', 'B'] },
  { id: 'g2', soort: 'NOT', in: ['C'] },
  { id: 'g3', soort: 'OR', in: ['g1', 'g2'] },
]" uit="g3" :stappen="[['A', 'B', 'C'], ['g1'], ['g2'], ['g3']]" :zeg="[
  'Elke letter wordt een schakelaar.',
  'Eerst het haakje: A AND B wordt een AND-poort.',
  'NOT C wordt een NOT-poort.',
  'De laatste operator, OR, voegt de twee samen. Daarna komt de lamp.',
]" />

<!--
VOORDOEN (0:21 tot 0:25). Doel 3. Voordat ik klik, voorspelt de klas: "Hoeveel poorten komen er? Hoeveel operatoren staan er?" (drie, drie). Eén operator, één poort.
Klik 0: "Eerst de letters. Elke letter is een schakelaar: A, B, C."
Klik 1: "Welk deel moet eerst? Het haakje. A AND B is één AND-poort met de schakelaars A en B als ingang."
Klik 2: "NOT C: een NOT-poort met C als ingang."
Klik 3: "Wat blijft over? De OR tussen de haakjes en NOT C. De OR-poort krijgt de uitgangen van de twee andere poorten als ingang. Als laatste komt de lamp."
Regel: je bouwt van binnen naar buiten, zoals je een formule uitrekent. De laatste operator in de formule is de laatste poort voor de lamp. De klas let op het aantal poorten; een leerling legt uit waarom de OR als laatste komt.
CONTROLE 5 (wisbordje): "Is één losse poort zonder draden of schakelaars een schakeling, ja of nee?" (Nee: een schakeling verbindt schakelaars, poorten en lamp met draden.)
-->

---
clicks: 1
---

# Welke formule hoort bij deze schakeling?

<Schakeling modus="bouw" :invoer="{ A: 0, B: 0, C: 0 }" :poorten="[
  { id: 'g1', soort: 'NOT', in: ['B'] },
  { id: 'g2', soort: 'AND', in: ['A', 'g1'] },
  { id: 'g3', soort: 'OR', in: ['g2', 'C'] },
]" uit="g3" :stappen="[['A', 'B', 'C', 'g1', 'g2', 'g3']]" />

<Keuze :opties="['A AND NOT (B OR C)', '(A AND NOT B) OR C', 'A AND (NOT B OR C)', 'NOT (A AND B) OR C']" :goed="1" />

<!--
CONTROLE 6 (0:25 tot 0:27). Doel 3, de andere richting. Wisbordjes. Werk van links naar rechts: NOT B, daarna AND met A, daarna OR met C.
Goed: B. De NOT hoort alleen bij B, de AND heeft A en NOT B, de OR heeft de uitgang van de AND en C.
Wie A kiest, zet de NOT om een OR heen die er niet is. Wie C kiest, zet de OR te ver naar binnen: C gaat naar de laatste poort. Wie D zet de NOT om de hele AND.
Heeft minder dan 80% het goed, dan schrijven we samen per poort een stukje formule op.
-->

---
clicks: 1
---

# Samen: teken A AND (B OR NOT C)

Werkblad opdracht 2. Daarna testen we jullie tekening.

<div v-click>

<Schakeling modus="speel" :invoer="{ A: 0, B: 0, C: 0 }" :poorten="[
  { id: 'g1', soort: 'NOT', in: ['C'] },
  { id: 'g2', soort: 'OR', in: ['B', 'g1'] },
  { id: 'g3', soort: 'AND', in: ['A', 'g2'] },
]" uit="g3" />

</div>

<!--
BEGELEIDE INOEFENING (0:27 tot 0:31). Ik doe, wij doen, jij doet, op werkblad opdracht 2.
Ik doe (1 min): opdracht 2a, NOT (A AND B), op het bord: één AND-poort, één NOT-poort erachter. Ik zeg: "Eén operator, één poort. NOT staat voor het haakje, dus de NOT-poort komt achter de AND."
Wij doen (1 min): 2b, A OR NOT B. Ik vraag "Welke poort teken je het eerst?" en de klas zegt waar elke poort heen gaat.
Jij doet (2 min): 2c, A AND (B OR NOT C), alleen op papier. Na de klik laat ik de schakeling op het scherm zien; de schakelaars zijn aan te klikken (bedien in het venster dat de klas ziet). Ze controleren hun eigen tekening: A = 1, B = 0, C = 1 geeft lamp 0; A = 1, B = 0, C = 0 geeft lamp 1.
-->

---
clicks: 1
---

# Hoeveel poorten heeft (A OR B) AND (NOT A OR NOT B)?

Elke operator wordt één poort.

<Keuze :opties="['3', '4', '5', '6']" :goed="2" />

<!--
CONTROLE 7 (0:31 tot 0:33). Doel 3. Wisbordjes. De operatoren zijn OR, NOT, NOT, OR en AND. Dat zijn er vijf.
Goed: C (5). Wie A kiest, telt de haakjes of het aantal letters. Wie B kiest, telt de twee NOT's als één (je mag een NOT delen, maar dat doen we hier niet). Wie D telt de lamp als poort mee.
Ik zeg: "Deze formule doet hetzelfde als opdracht 4c uit K1.1: 1 als precies één van A en B 1 is. Vijf poorten voor zoiets kleins. Zou het met minder kunnen?" (in K2.2 komt dit terug).
Het zelfstandig werken begint pas als ongeveer 80% het goed heeft. Is het minder, dan doen we 2c nog een keer klassikaal, met de poorten genummerd.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: 3, 4a, 4b, 4c, 5a, 5b en 5c
- Vwo: 4, 5 en 6
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 7. Ik kijk mee.

</div>

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:45). Begin pas als controle 7 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7).
Wie bij controle 7 onder de 80% zat, werkt eerst met mij aan opdracht 3 (havo) of 4a (vwo). Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Havo: opdracht 3 (4 minuten, draden doorrekenen), 4a tot en met 4c (3 minuten), 5a tot en met 5c (4 minuten). Vwo: 4 (5 minuten), 5 (4 minuten), 6 (6 minuten; 6d mag huiswerk worden).
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Opdracht 7 is huiswerk (computer).
Huiswerk: havo ongeveer 20 minuten (4d tot en met 4f en 7), vwo ongeveer 15 minuten (7 en wat nog niet af is).
-->

---

# Wat neem je mee uit deze les?

1. Teken de poort voor NOT en de poort voor AND
2. Teken `NOT A OR B` als schakeling
3. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 (doel 1): driehoek met rondje, en een poort met rechte rug en twee ingangen. 2 (doel 3): een NOT-poort op A en daarna een OR-poort met de uitgang van de NOT en B. De schakeling heeft twee poorten.
Doel 2 is gecontroleerd bij controle 4 en in opdracht 3.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 2 goed, dan begin ik K2.2 met het doorrekenen van één schakeling.
-->

---
layout: end
---

# Kun je er ook mee optellen?

Volgende les: optellen met poorten

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op K2.2: met poorten kun je rekenen, ook optellen. Eén bit plus één bit: hoe zou je dat met AND, OR en NOT doen?
-->
