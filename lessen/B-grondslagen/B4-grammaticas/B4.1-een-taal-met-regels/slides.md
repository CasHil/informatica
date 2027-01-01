---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B4.1 Wat is een grammatica?"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B4 Grammatica's.
layout: cover
---

# Wat is een grammatica?

Waarom mag 3+4 wel en 34 niet?

<!--
Les B4.1. Vorige les: B3 (eindige automaten). Volgende les: B4.2 Woorden maken met een grammatica: afleiden en ontleedbomen.
Klaarleggen: wisbordjes en stiften, werkblad B4.1 (één per leerling, pas uitdelen bij slide 15), exit-tickets, een computer met Python (Thonny of de editor van school) voor slide 17.
-->

---
clicks: 1
---

# Welke code geeft een SyntaxError, ook als x bestaat?

<Keuze :opties="['x = 5', '5 = x', 'x = &quot;5&quot;', 'x = x + 1']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.1 en D2.2: een SyntaxError is een fout in de vorm, niet in de betekenis.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Wie D kiest, denkt aan een NameError: dat komt pas bij het uitvoeren. Wie A of C kiest, ziet niet dat links van = een getal staat.
Ik laat één leerling zeggen hoe Python dit weet. Ik vang op: "Python heeft regels voor hoe een regel eruit mag zien." Daar gaat deze les over.
Python 3.11 en nieuwer zegt bij B: cannot assign to literal here. Maybe you meant '==' instead of '='?
Tweede ophaalvraag, mondeling, uit B3.3: "Wanneer accepteert een automaat een woord?" Wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: als hij na het laatste symbool in een eindtoestand staat. Ik heb dit straks nodig bij slide 6, waar ik zeg dat een automaat beslist en een grammatica maakt.
-->

---

# Deze unit gaat over regels voor talen

- Nu: met regels woorden maken
- Daarna: zo'n woord als boom tekenen
- Dan: de regels als plaatje en zoekpatroon
- Vwo: grammatica en automaat vergelijken

<!--
OVERZICHT (0:03, een halve minuut). Dit is de eerste les van de unit. Ik zeg in één adem wat de vijf lessen opleveren: B4.1 woorden maken met regels, B4.2 de boom bij een woord, B4.3 en B4.4 dezelfde regels als diagram, als BNF en als patroon, B4.5 (alleen vwo) hoe grammatica en automaat samenhangen.
Het hoofdidee van vandaag is het eerste punt. Ik ga er niet op in: de rest komt in de volgende lessen.
-->

---
clicks: 1
---

# Welke woorden horen bij de Somtaal?

Een woord is hier een rijtje tekens.

<div class="cols-2">
<div>

**Hoort erbij**

<div class="woorden">

`7`

`3+4`

`1+2+3`

`5+5+5+5`

</div>

</div>
<div v-click>

**Hoort er niet bij**

<div class="woorden">

`34`

`+3`

`3+`

`3++4`

</div>

</div>
</div>

<style>
.woorden p { margin: 0.25em 0; }
.woorden code { font-size: 36px; }
</style>

<!--
ONTDEKKEN (0:03 tot 0:08). Eerst alleen links. Vraag: "Is 2+9 een woord? En 8+1+4?" Wisbordje: ja of nee. Pas dan klikken: rechts verschijnen de woorden die er niet bij horen.
Opdracht in tweetallen (2 minuten): schrijf de regel van de Somtaal in eigen woorden. Test hem met je buur: bedenk een woord dat erbij hoort en een dat er net niet bij hoort.
Ik zeg nog niets over regels, symbolen of grammatica. Loop rond en noteer twee formuleringen: een in woorden ("cijfer, plus, cijfer, ...") en een die al herhaalt ("een cijfer of een cijfer met een plus en dan hetzelfde weer").
Daarna test ik: ik roep 8+2, 1+, 9+9+9 en 12. Iedereen schrijft ja of nee, op mijn teken omhoog.
-->

---

# Twee regels maken alle woorden

<Regelmachine
  start="SOM"
  :regels="[
    { l: 'SOM', alt: ['CIJFER', 'CIJFER + SOM'] },
    { l: 'CIJFER', alt: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'] },
  ]"
/>

<!--
ONTDEKKEN (0:08 tot 0:11). Bedien deze slide in het venster dat de klas ziet.
"Wat jullie net deden met woorden, doet deze machine met regels." De klas zegt welke knop. Eerst 3+4. Dan 1+2+3.
Vraag: "Kan de machine 34 maken? Probeer maar." Nee: na een cijfer kan alleen een plus volgen. De machine kan dus geen enkel woord van de rechterkolom maken. Dat is wat een regelboek doet.
Stop als er een woord staat: de machine meldt het zelf. Wie weet waarom hij eerder niet klaar was? Er stond nog een hoofdletterwoord.
De klas zegt eerst welke knop en welk woord eruit komt. Ze letten op wat er met het blauwe hoofdletterwoord gebeurt. Een leerling verklaart waarom de machine 34 niet kan maken.
-->

---
layout: statement
build: words
---

# Een grammatica is een stel <Marker>regels</Marker> die woorden maakt

Alle woorden samen vormen de taal.

<!--
ONTDEKKEN, de naam (0:11). Net hebben ze het zelf gedaan: twee regels, honderden woorden. Nu krijgt het een naam: grammatica. Alle woorden die de regels kunnen maken samen heten de taal.
In B3 noemden we dat "de woorden die de automaat accepteert": ook dat is een taal. Een automaat beslist of een woord erbij hoort, een grammatica maakt de woorden.
Een taal is hier dus geen Nederlands of Python. Het is een verzameling rijtjes tekens die de regels kunnen maken.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een woord maken en elke stap opschrijven
- Het verschil tussen terminal en nonterminal uitleggen
- Een regel aanpassen, zodat de taal verandert

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Ze hebben de regelmachine net gezien; nu zeg ik wat ze er zelf mee gaan kunnen.
Waarom dit ertoe doet: Python, een rekenmachine, een zoekopdracht en je chatprogramma beslissen allemaal aan de hand van regels als deze wat mag. Wie de regels kan lezen, snapt waarom een SyntaxError komt.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 controleer ik met controle 2 en 4, doel 2 met controle 1, doel 3 met controle 5. Alles komt terug op het exit-ticket.
-->

---

# Een regel zegt: vervang links door rechts

<div class="rg">

**SOM** → **CIJFER** `+` **SOM**

</div>

Een naam die links van een pijl staat, zoals SOM, heet een **nonterminal**. Die moet je nog vervangen.

<style>
.rg p { font-size: 52px; margin: 0.5em 0 0.6em; }
.rg code { font-size: 46px; }
</style>

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: de vorm van een regel en de eerste soort symbool.
Ik wijs: "Links van de pijl staat één nonterminal. Rechts staat waar het voor mag worden gezet." De pijl lees je als "wordt".
"Een nonterminal is een plaatsvervanger: er moet nog iets voor in de plaats komen." Ik noem er twee uit de machine: SOM en CIJFER.
Het streepje | in de machine betekent "of": SOM → CIJFER of SOM → CIJFER + SOM. Dat zijn twee regels in één regel.
Daarna een nieuw geval: "Wijs in CIJFER → 7 de nonterminal aan." Goed: CIJFER. De klas zegt het hardop.
Nog niet: eindsymbolen, startsymbool.
-->

---

# Wat niet vervangen wordt, blijft staan

<div class="rg">

**SOM** → **CIJFER** `+` **SOM**

</div>

Het plusteken en de cijfers heten **terminals**. Die blijven staan.

<style>
.rg p { font-size: 52px; margin: 0.5em 0 0.6em; }
.rg code { font-size: 46px; }
</style>

<!--
UITLEG stap 2 (0:14 tot 0:15). Eén nieuw idee: de tweede soort symbool.
"Terminal" komt van "eindpunt": hier eindigt de afleiding. Een woord van de taal bestaat alleen uit terminals.
Vraag: "Welke terminals staan in de machine?" De cijfers 0 tot en met 9 en het plusteken.
Daarna een nieuw geval: "Welke terminals staan in CIJFER → 7?" Goed: alleen de 7.
Handig voor de leerling: een nonterminal staat links van een pijl; al het andere is een terminal.
-->

---
clicks: 1
---

# Welke symbolen in SOM → CIJFER + SOM zijn nonterminals?

<Keuze :opties="['SOM en CIJFER', 'Alleen +', 'Alleen SOM', 'SOM, CIJFER en +']" :goed="0" />

<!--
CONTROLE 1 (0:15 tot 0:16), doel 2. Wisbordjes, tegelijk omhoog.
Goed: A. Wie C kiest, vergeet CIJFER (rechts van de pijl kan ook een nonterminal staan). Wie B kiest, draait terminal en nonterminal om. Wie D kiest, telt alles wat rechts staat.
Minder dan 80% goed: terug naar de twee slides ervoor, met de vraag "kun je dit nog vervangen?" bij elk symbool.
CONTROLE 1b, doel 2, mondeling op een wisbordje: "Is het plusteken in SOM → CIJFER + SOM een terminal, ja of nee?" Goed: ja. Wie nee zegt, denkt dat alles rechts van de pijl nog vervangen moet worden. Vraag: "Moet er nog iets voor in de plaats komen?"
-->

---
clicks: 4
---

# Begin bij SOM en stop als er alleen terminals staan

<Bouwen
  start="SOM"
  :nt="['SOM', 'CIJFER']"
  :stappen="[
    { regel: 'SOM → CIJFER + SOM' },
    { regel: 'CIJFER → 3' },
    { regel: 'SOM → CIJFER' },
    { regel: 'CIJFER → 4' },
  ]"
/>

<!--
VOORDOEN, hardop denken (0:16 tot 0:21). Eén klik per regel. Nieuw idee: het startsymbool en het stoppen. Ik zeg per klik:
Klik 0: "Ik wil het woord 3+4 maken. Ik begin bij SOM. Dat heet het startsymbool: daar begint elk woord. Is dit al een woord? Nee, er staat een nonterminal."
Klik 1: "Ik wil een plus, dus ik kies SOM → CIJFER + SOM. Ik haal SOM weg en zet de rechterkant erin." Ik wijs het blauwe SOM aan.
Klik 2: "Het meest linkse hoofdletterwoord is CIJFER. Ik wil 3. Ik kies CIJFER → 3."
Klik 3: "Nu SOM. Ik wil geen plus meer, dus SOM → CIJFER."
Klik 4: "Nog één CIJFER: ik kies 4. Kijk: alleen terminals. Ik ben klaar, 3+4 is een woord."
Ik zeg erbij: ik vervang steeds het meest linkse hoofdletterwoord, zodat jullie mijn stappen kunnen volgen. De volgorde mag ook anders (dat komt in B4.2).
-->

---
clicks: 1
---

# Je hebt 7 + SOM. Je wilt 7+2. Welke regel nu?

<Keuze :opties="['SOM → CIJFER + SOM', 'CIJFER → 2', 'CIJFER → 7', 'SOM → CIJFER']" :goed="3" />

<!--
CONTROLE 2 (0:21 tot 0:23), doel 1. Wisbordjes. De klas doet het nu zelf, ik doe niets voor.
Goed: D. Dan staat er 7 + CIJFER en volgt CIJFER → 2.
Wie A kiest, wil nog een plus erbij: laat zien dat het woord dan 7+2+... wordt. Wie B kiest, probeert 2 neer te zetten terwijl er nog geen CIJFER staat: er is geen CIJFER om te vervangen. Wie C kiest, heeft de 7 al.
Minder dan 80% goed: nog één keer samen bouwen op het bord: 5+1.
Wie klaar is: "Hoeveel stappen kost een woord met 10 cijfers? En met n?" (20 en 2n)
-->

---

# SOM staat ook rechts. Wat krijg je dan?

<div class="rg">

**SOM** → **CIJFER**

**SOM** → **CIJFER** `+` **SOM**

</div>

<div v-click class="zin">

`7` &nbsp; `7+7` &nbsp; `7+7+7` &nbsp; `7+7+7+7` &nbsp; …

</div>

<style>
.zin code { font-size: 36px; }
.rg p { font-size: 52px; margin: 0.3em 0; }
.rg code { font-size: 46px; }
</style>

<!--
UITLEG stap 3 (0:23 tot 0:25). Eén nieuw idee: een regel waar dezelfde nonterminal rechts weer in staat.
"Kijk naar rechts: daar staat SOM weer. Elke keer dat ik die regel kies, komt er een plus en een cijfer bij. Ik mag dat zo vaak doen als ik wil. Met de bovenste regel stop ik."
Klik: dit zijn woorden die uit één cijfer worden gebouwd. De regel is een herhaling in één regel, net als een while-lus in Python.
Een regel maakt zo een taal die nooit af is, terwijl de grammatica zelf maar twee regels heeft.
-->

---
clicks: 1
---

# Hoeveel woorden heeft de Somtaal?

<Keuze :opties="['10', '100', 'Oneindig veel', '1000']" :goed="2" />

<!--
CONTROLE 3 (0:25 tot 0:26), uitleg stap 3 (een regel die zichzelf noemt). Wisbordjes.
Goed: C. Wie A kiest, telt alleen de woorden met één cijfer. Wie B of D kiest, stopt bij twee of drie cijfers: vraag "wat houdt me tegen om er nog een plus aan te hangen?"
Minder dan 80% goed: nog één keer klikken op slide 5 en een lang woord maken, bijvoorbeeld met tien cijfers.
CONTROLE 3b, doel 2, mondeling op een wisbordje: "Is een lijst met alle woorden van de Somtaal een grammatica, ja of nee?" Goed: nee. Een grammatica is een stel regels dat woorden maakt, en zo'n lijst wordt nooit af. Wie ja zegt, ziet een grammatica als een lijst van woorden.
-->

---
clicks: 1
---

# De Stallingtaal: maak een woord, en een bijna-woord

```text
PLEK   → LETTER CIJFER CIJFER
LETTER → A | B | C
CIJFER → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
```

Een bijna-woord lijkt op een woord, maar hoort er niet bij.

<div v-click>

Startsymbool: PLEK. Zoals A07 of C99.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:26 tot 0:30), doel 1. Deel nu het werkblad uit, opdracht 1.
Ik doe, wij doen, jij doet: ik bouw A07 hardop op het bord (1a). Dan bouwen de tweetallen C99 (1b). Dan schrijft iedereen alleen een woord van de Stallingtaal en een bijna-woord dat er niet in zit op het wisbordje (1c en 1d).
Controle: ik loop langs de bordjes. Goede woorden hebben een letter A, B of C en daarna twee cijfers. Veelgemaakte fouten: A7 (te kort), D12 (D is geen LETTER), 12A (volgorde omgedraaid).
Klik: het startsymbool en twee voorbeelden, na de controle.
Minder dan 80% goed: opdracht 1 samen doen, ronde voor ronde met de regels op het bord.
Zeg erbij: "A, B en C zijn hier terminals. Ze staan nergens links van een pijl, dus ze blijven staan."
-->

---
clicks: 1
---

# De stalling krijgt rij D en rij E. Welke regel verandert?

<Keuze :opties="['PLEK → LETTER CIJFER CIJFER', 'LETTER → A | B | C | D | E', 'CIJFER → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | D | E', 'Alle regels']" :goed="1" />

<!--
CONTROLE 5 (0:30 tot 0:33), doel 3. Wisbordjes.
Goed: B. Alleen de regel voor LETTER verandert; de rest van de taal blijft.
Wie A kiest, wijzigt de vorm van het hele woord. Wie C kiest, zet de letters bij de cijfers: dan is A5E een woord, en D12 nog steeds niet. Wie D kiest, ziet de regels nog als één blok.
Vervolgvraag: "Wat als de stalling ook plekken met drie cijfers krijgt, zoals A007?" Dan verandert de vorm: PLEK → LETTER CIJFER CIJFER CIJFER (of een extra regel). Dat is werkblad opdracht 3.
Minder dan 80% goed: opdracht 3a samen doen vóór het zelfstandig werken.
-->

---
clicks: 4
---

# Is dit een getal in Python?

<Voorspel
  :breed="190"
  :rijen="[
    { code: '42', uit: 'ja', bij: 'Gewoon een getal' },
    { code: '007', uit: 'nee', bij: 'SyntaxError: na een 0 vooraan mogen alleen nullen komen' },
    { code: '0', uit: 'ja', bij: 'Eén nul is een getal' },
    { code: '4 2', uit: 'nee', bij: 'SyntaxError: een spatie mag niet in een getal' },
  ]"
/>

<!--
UITLEG echte taal (0:33 tot 0:36). Geen nieuw begrip: we passen het idee van de les toe op Python zelf.
Per rij: de klas zegt ja of nee (duim omhoog of omlaag), dan klik ik. Daarna typ ik 007 echt in Python om de foutmelding te laten zien. Python 3.11 en nieuwer geeft: SyntaxError: leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers.
"Python heeft ook een regelboek, en dat staat het getal 007 niet toe. Wij schrijven de echte regel in B4.3 op." Die belofte los ik in B4.3 in.
Vraag: "Wat denk je dat de regel voor een getal is?" Ik laat twee leerlingen gokken, zonder te beoordelen.
De klas zegt eerst ja of nee en let op wat bij 007 en 4 2 misgaat. Een leerling verklaart welk deel van de regel overtreden wordt. Ik wacht minstens drie seconden en kies met een naamstokje.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 3, 4 en 5
- Vwo: opdracht 3, 4 en 6
- De eerste twee minuten werk je alleen
- Vast? Hint, dan je buur, dan ik

Lastig? Begin met opdracht 2. Klaar? Opdracht 7.

Thuis havo: 4c, 5b en 5c. Vwo: 4c, 5 en 6c.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Ik begin pas als controle 4 en 5 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7).
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Opdracht 7 heeft een computer nodig en is extra of huiswerk.
-->

---

# Laat zien wat je meeneemt

1. Maak een woord met de Somtaal. Schrijf elke stap op.
2. Wat is het verschil tussen een terminal en een nonterminal?
3. Maak van de Somtaal een taal met ook het minteken.

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Vraag 1: doel 1 (maken). Goed: elke stap met een regel, tot er alleen terminals staan. Vraag 2: doel 2 (uitleggen). Goed: een nonterminal moet nog vervangen worden, een terminal blijft staan. Vraag 3: doel 3 (aanpassen). Goed: er komt een regel bij, SOM → CIJFER - SOM. Wie alleen CIJFER → - schrijft, heeft de plek van het minteken niet in de regel gezet.
-->

---
layout: end
---

# Wat komt er uit 2+3*4?

Volgende les: afleiden en ontleedbomen

<!--
AFSLUITING (0:49). Vooruitblik op B4.2: een woord maken is één ding, maar een woord kan ook meer dan één verhaal vertellen. Wat staat er in 2+3*4? Dat is de volgende les.
-->
