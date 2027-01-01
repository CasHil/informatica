---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B4.3 Een grammatica opschrijven: syntaxdiagram en BNF"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B4 Grammatica's.
layout: cover
---

# Een grammatica opschrijven

Op hoeveel manieren kun je één regel laten zien?

<!--
Les B4.3. Vorige les: B4.2 Woorden maken met een grammatica: afleiden en ontleedbomen. Volgende les: B4.4 Reguliere expressies: tekst zoeken met een patroon.
Klaarleggen: wisbordjes en stiften, werkblad B4.3 (één per leerling, pas uitdelen bij slide 15), exit-tickets, een computer met Python voor opdracht 7 (en eventueel slide 13).
-->

---
clicks: 1
---

# Wat zie je onderaan een ontleedboom, van links naar rechts?

<Keuze :opties="['De regels', 'Het woord', 'Het startsymbool', 'De nonterminals']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B4.2. Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed: B. De bladeren zijn terminals; van links naar rechts gelezen vormen ze het woord. Wie C kiest, noemt de wortel (bovenaan). Wie D kiest, ziet de knopen in het midden. Wie A kiest, verwart de boom met de afleiding.
Vervolgvraag, mondeling: "In B4.1 en B4.2 schreven we regels met een pijl. Hoe kun je dezelfde regels op een andere manier laten zien?" Ik laat twee leerlingen raden; het antwoord dat ik zoek is tekenen. Dat doen we nu.
Tweede ophaalvraag, mondeling, uit domein D: "Wat is een SyntaxError, en wat is het verschil met een NameError?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: een SyntaxError is een fout in de vorm van de regel, een NameError komt pas bij het uitvoeren. Ik heb dit straks nodig bij slide 13, waar 007 een SyntaxError geeft.
Heeft bij de vorige les op het exit-ticket vraag 1 minder dan 80% het goed gedaan, dan geef ik de briefjes terug met het goede antwoord erbij en laat ik de klas de afleiding van 2*3 nog eens op het wisbordje opschrijven, voordat ik de ophaalvraag stel.
-->

---

# Loop van links naar rechts door het diagram

<Syntaxdiagram
  :banen="[{ items: [{ t: 'cijfer', k: 'nt', vorm: 'plus', via: '+', viaK: 't' }] }]"
  :schaal="1.7"
  :breed="640"
/>

Schrijf twee woorden op die je zo kunt maken.

<!--
ONTDEKKEN (0:03 tot 0:06). Het diagram is de Somtaal van B4.1, maar nu getekend. Ik leg nog niets uit.
Opdracht in tweetallen (3 minuten): je komt links binnen, volgt de pijlen en schrijft op wat je onderweg tegenkomt. Maak drie woorden: het kortste, een met twee plussen, en een woord dat je niet kunt maken maar dat er wel op lijkt (bijvoorbeeld 3+).
Ik zeg niets over rechthoeken en ovalen. Vraag: "Wat doet die lus eronder?"
Voorspelling voor de volgende slide: welk woord krijg je als je de lus twee keer neemt?
Wie weet waarom ze dat woord kozen? Een leerling verklaart wat de lus doet.
-->

---
clicks: 5
---

# Elke ronde door de lus maakt het woord langer

<Syntaxdiagram
  :banen="[{ items: [{ t: 'cijfer', k: 'nt', vorm: 'plus', via: '+', viaK: 't' }] }]"
  :wandeling="[
    { id: '0-0', uit: '3' },
    { id: '0-0v', uit: '+' },
    { id: '0-0', uit: '4' },
    { id: '0-0v', uit: '+' },
    { id: '0-0', uit: '5' },
  ]"
  :schaal="1.7"
  :breed="640"
/>

<!--
ONTDEKKEN (0:06 tot 0:09). Eerst voorspellen: "Welk woord krijg je als je de lus twee keer neemt?" (drie cijfers met twee plussen.) Dan klik ik; per klik één stap.
Ik zeg erbij dat de blauwe plek is waar je nu bent. De cijfers kies ik zelf: "cijfer" staat voor een van tien mogelijkheden.
De klas let op de blauwe plek en een leerling verklaart waarom het woord langer wordt.
Vraag aan de klas: "Hoe vaak mag ik door de lus?" Zo vaak als ik wil. "Waar kennen jullie dat van?" Een regel die zichzelf noemt, uit B4.1.
Wie klaar is: "Teken het diagram zo dat tussen twee cijfers ook een min mag staan." Twee wegen in de lus, zoals op slide 9.
-->

---
layout: statement
build: words
---

# Een lus kun je schrijven als regel die <Marker>zichzelf</Marker> noemt

<!--
ONTDEKKEN, de naam (0:09 tot 0:11). De leerlingen hebben net zelf ontdekt dat de lus het woord langer maakt. Nu leggen ze het verband met B4.1: de regel SOM → CIJFER + SOM, nu getekend.
Dit tekenen heet een syntaxdiagram. De regels in tekstvorm schrijven we straks op in BNF. Beide zeggen hetzelfde als de regels met een pijl.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een woord maken en de route aanwijzen
- Een diagram omzetten naar BNF en terug
- Beslissen of een getal in Python mag

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Waarom dit ertoe doet: de officiële beschrijving van Python, SQL en bijna elke programmeertaal staat zo opgeschreven. Wie dit kan lezen, kan het handboek van een taal zelf lezen.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 controleer ik met controle 1, doel 2 met controle 2, doel 3 met controle 3. Alles komt terug op het exit-ticket.
-->

---

# Een ovaal blijft staan, een rechthoek vul je in

<Syntaxdiagram
  :banen="[{ items: [{ t: 'naam', k: 'nt' }, { t: '=', k: 't' }, { t: 'getal', k: 'nt' }] }]"
  :schaal="1.5"
  :breed="760"
/>

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: twee soorten vormen. Ovaal: een terminal, het blijft staan. Rechthoek: een nonterminal, die heeft ergens anders een eigen diagram.
Dit is een stukje van een toekenning, zoals x=5. "Welke ovaal zie je?" Het gelijkteken. "Wat is dan een rechthoek?" Naam en getal: daar kan van alles staan.
Je leest het diagram van links naar rechts; pijlen laten de richting zien. Dit zijn dezelfde begrippen als terminal en nonterminal in B4.1 en B4.2, alleen getekend. Let op: in diagrammen en in BNF schrijven we de namen van nonterminals met kleine letters.
-->

---
clicks: 1
---

# Welk woord kun je met dit diagram maken?

<Syntaxdiagram
  :banen="[{ items: [{ t: 'cijfer', k: 'nt', vorm: 'plus', via: ',', viaK: 't' }] }]"
  :schaal="1.2"
  :breed="440"
/>

<Keuze :opties="['3,4,5', '3,,4', ',3', '34']" :goed="0" />

<!--
CONTROLE 1 (0:14 tot 0:16), doel 1. Wisbordjes, tegelijk omhoog. Het diagram is bijna hetzelfde als het vorige, maar nu met een komma.
Goed: A. Wie B kiest, ziet niet dat na elke komma weer een cijfer moet komen. Wie C kiest, begint met de lus. Wie D kiest, ziet het diagram als "cijfer, dan cijfer", terwijl er een komma tussen moet.
Minder dan 80% goed: nog een keer de weg lopen met de klas, met mijn vinger op het scherm.
CONTROLE 1b, doel 1, mondeling op een wisbordje: "Is een tekening met ja-nee-vragen een syntaxdiagram, ja of nee?" Goed: nee. In een syntaxdiagram kies je zelf de weg, en het diagram beschrijft alle woorden. Wie ja zegt, ziet het diagram als stroomschema.
-->

---

# Een rij betekent volgorde, twee wegen betekent "of"

<Syntaxdiagram
  :banen="[{ items: [{ t: 'letter' }, { t: 'cijfer' }, { t: 'cijfer' }] }]"
  :schaal="1.1"
  :breed="640"
/>

`<plek> ::= <letter> <cijfer> <cijfer>` (`::=` lees je als: bestaat uit)

<div v-click>

<Syntaxdiagram
  :banen="[{ items: [{ t: '+', k: 't' }] }, { items: [{ t: '-', k: 't' }] }]"
  :schaal="0.9"
  :breed="400"
/>

`<teken> ::= "+" | "-"`

</div>

<style>
.slidev-layout code { font-size: 24px; }
</style>

<!--
VOORDOEN, hardop denken (0:16 tot 0:20). Nieuw idee: BNF. Eerst boven, dan klik voor onder. Ik zeg:
Boven: "Dit diagram heeft maar één weg. Eerst een letter, dan een cijfer, dan nog een cijfer. In tekst schrijf ik dat op in dezelfde volgorde: <letter> <cijfer> <cijfer>. De nonterminals zet ik tussen punthaken, het teken ::= betekent 'bestaat uit'."
Onder (klik): "Hier zijn twee wegen. Een woord kiest er één: plus of min. Dat schrijf ik op met een streepje: 'plus' of 'min'. Een terminal zet ik tussen aanhalingstekens. Twee wegen schrijf ik dus met een streepje: |."
Dit is dezelfde regel als in B4.1: PLEK → LETTER CIJFER CIJFER, en TEKEN → + | -. Alleen de schrijfwijze is anders: <...> in plaats van hoofdletters, ::= in plaats van een pijl, aanhalingstekens om terminals.
-->

---
clicks: 1
---

# Zo schrijf je de lus in BNF

<Syntaxdiagram
  :banen="[{ items: [{ t: 'cijfer', k: 'nt', vorm: 'plus', via: '+', viaK: 't' }] }]"
  :schaal="1.3"
  :breed="500"
/>

<div v-click>

`<som> ::= <cijfer> | <cijfer> "+" <som>`

</div>

<style>
.slidev-layout code { font-size: 26px; }
</style>

<!--
VOORDOEN (0:20 tot 0:22). Het diagram van de ontdekking, nu als BNF. Ik zeg: "Hier is een lus. In deze regel teken je geen lus: de regel verwijst naar zichzelf. Een som is een cijfer, of een cijfer, een plus en dan weer een som."
Klik: de BNF. Ik wijs: de <som> rechts is de lus, en die mag zo vaak als ik wil. "Als je tussen de twee schrijfwijzen kunt wisselen, snap je beide."
Ik vergelijk met de pijl: SOM → CIJFER | CIJFER + SOM. Drie schrijfwijzen voor één taal.
Verbinding: dit is dezelfde regel als in B4.1 en op slide 5 getekend (van weergave naar weergave).
-->

---
clicks: 1
---

# Welk woord maakt deze regel?

```text
<x> ::= "a" <x> | "b"
```

<Keuze :opties="['aba', 'ba', 'aab', 'bb']" :goed="2" />

<!--
CONTROLE 2 (0:22 tot 0:24), doel 2. Wisbordjes. Eerst lezen: x is a gevolgd door weer x, of alleen b.
Goed: C. x ⇒ a x ⇒ a a x ⇒ a a b. Wie A kiest, zet de b in het midden; de b kan alleen als laatste. Wie B kiest, begint met b, maar dan is x al klaar. Wie D kiest, denkt dat b herhaald mag worden.
Minder dan 80% goed: samen de afleiding van aab op het bord, regel voor regel.
CONTROLE 2b en 2c, doel 2, mondeling op een wisbordje: "Is `<teken> ::= "+" | "-"` BNF, ja of nee?" Goed: ja. Wie nee zegt, denkt dat BNF iets anders is dan de pijlregel van B4.1. Dan: "Is dezelfde regel een lus, ja of nee?" Goed: nee, de regel noemt zichzelf niet. Wie ja zegt, ziet elke keuze als herhaling.
-->

---

# Python schrijft zijn getallen ook zo op

```text
decinteger   ::= nonzerodigit digit* | "0"+
nonzerodigit ::= "1"..."9"
digit        ::= "0"..."9"
```

`*` is nul of meer keer, `+` is één of meer keer, `"1"..."9"` is 1 tot en met 9. Een decinteger is een geheel getal in gewone cijfers.

<!--
UITLEG stap 2 (0:24 tot 0:26). Eén nieuw idee: de ster en de plus in BNF. "Dit is een vereenvoudigde versie van wat in het handboek van Python staat (bij integer literals; de echte regel staat ook underscores toe, zoals 1_000, schrijft `:` in plaats van `::=` en zet de nullen in een aparte regel). Bron: Python Language Reference, 2.6.1. Integer literals (docs.python.org). Python schrijft de namen zonder punthaken, maar het is dezelfde BNF."
Eerst lezen: "Een decinteger is een nonzerodigit, gevolgd door nul of meer digits. Of een of meer nullen." Dat is het Python-getal uit B4.1. Wie kan nu zeggen waarom 007 een SyntaxError geeft? Het begint niet met een nonzerodigit en bestaat niet alleen uit nullen.
De ster is een lus met een omweg erboven: je mag hem overslaan. De plus is een lus zonder omweg. Dat zien ze op de volgende slide.
-->

---
clicks: 3
---

# Dezelfde regels als diagram: de weg voor 700

<Syntaxdiagram
  :banen="[
    { items: [{ t: 'nonzerodigit', k: 'nt' }, { t: 'digit', k: 'nt', vorm: 'ster' }] },
    { items: [{ t: '0', k: 't', vorm: 'plus' }] },
  ]"
  :wandeling="[
    { id: '0-0', uit: '7' },
    { id: '0-1', uit: '0' },
    { id: '0-1', uit: '0' },
  ]"
  :schaal="0.9"
  :breed="600"
/>

<!--
UITLEG stap 2, vervolg (0:26 tot 0:28). Eén klik per stap. Boven: eerst een nonzerodigit (7), dan nul of meer digits (0, 0). Beneden: alleen nullen. "Welke weg neem je voor 007?" Geen: bovenaan moet je met een nonzerodigit beginnen, onderaan mogen alleen nullen staan. Er is geen weg.
Ik wijs: de omweg boven digit is de ster (overslaan mag). De lus onder 0 is de plus.
Voordat ik klik, voorspelt de klas of er een weg is voor 007. Ze letten op wat boven en onder gebeurt met de nul. Een leerling verklaart waarom er geen weg is.
Eventueel typ ik 007 en 700 in Python om te laten zien dat de regels en de computer hetzelfde zeggen.
-->

---
clicks: 1
---

# Welk getal is geen decinteger?

<Keuze :opties="['700', '0', '000', '007']" :goed="3" />

<!--
CONTROLE 3 (0:28 tot 0:30), doel 3. Wisbordjes.
Goed: D. 007 begint met een nul maar heeft daarna een cijfer dat niet nul is. Wie A kiest, denkt dat een getal niet op nullen mag eindigen. Wie B kiest, vergeet de plus (één nul mag). Wie C kiest, ziet niet dat 000 uit één of meer nullen bestaat; Python maakt er 0 van.
Minder dan 80% goed: op de vorige slide nog een keer de weg voor 000 en 007 lopen.
-->

---
clicks: 4
---

# Hoort het bij de minitaal: ja of nee?

```text
<toekenning> ::= <naam> "=" <getal>
<naam>       ::= <letter> <letter>*
<getal>      ::= "0" | <niet_nul> <cijfer>*
```

<Voorspel
  :breed="200"
  :rijen="[
    { code: 'ab=42', uit: 'ja', bij: 'naam, =, getal' },
    { code: 'a1=5', uit: 'nee', bij: 'een naam heeft hier alleen letters' },
    { code: 'x=007', uit: 'nee', bij: 'na een 0 volgt geen cijfer meer' },
    { code: 'x=0', uit: 'ja', bij: 'het getal 0' },
  ]"
/>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:30 tot 0:35), doel 1, 2 en 3. Deel nu het werkblad uit, opdracht 1.
Ik doe, wij doen, jij doet: ik doe `ab=42` hardop op het bord (naam: a, b; dan =; dan getal: niet_nul 4, cijfer 2). Daarna doen de tweetallen `x=007` (wij doen). Dan schrijft iedereen bij elk woord alleen ja of nee op het wisbordje (jij doet), en ik klik per woord. Daarna 1b, een minuut, samen: welke regel moet anders, zodat x=007 wel een woord is? De regel voor getal wordt: een of meer cijfers.
De letters en cijfers zelf: letter is a tot en met z, cijfer is 0 tot en met 9, niet_nul is 1 tot en met 9.
Wie bij a1=5 ja zegt, vergeet dat deze minitaal alleen letters in de naam heeft. In Python is a1 wel een naam: dat is werkblad opdracht 5. Python staat ook spaties toe (x = 5). Onze minitaal niet, om hem klein te houden.
Minder dan 80% goed: opdracht 1 samen doen, per woord met de vinger op de regels.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 3, 4 en 5
- Vwo: opdracht 3c, 4 en 6
- De eerste twee minuten werk je alleen
- Vast? Hint, dan je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Lastig? Begin met opdracht 2. Klaar? Maak opdracht 7.<br>
Thuis havo: 3b, 4b en 5b. Vwo: 4b en 6c.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Ik begin pas als controle 4 goed ging. Anders doe ik eerst opdracht 2 klassikaal.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7).
Wie bij controle 4 fout had, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Opdracht 7 heeft een computer nodig en is extra.
-->

---

# Laat zien wat je meeneemt

1. Schrijf op waar je langskomt als je 4,2,9 maakt, in de goede volgorde.
2. Schrijf het diagram als BNF.
3. Is 0042 een decinteger? Leg uit.

<Syntaxdiagram
  :banen="[{ items: [{ t: 'cijfer', k: 'nt', vorm: 'plus', via: ',', viaK: 't' }] }]"
  :schaal="1.0"
  :breed="400"
/>

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Vraag 1: doel 1 (maken). Goed: de weg door het diagram, met de lus twee keer genomen. Vraag 2: doel 2 (omzetten). Goed: `<lijst> ::= <cijfer> | <cijfer> "," <lijst>`, of met `*`. Vraag 3: doel 3 (beslissen). Goed: nee, het begint met een nul, maar daarna staat een cijfer dat geen nul is.
Het diagram op de slide is hetzelfde als bij controle 1.
-->

---
layout: end
---

# Hoe zoek je een patroon in tekst?

Volgende les: reguliere expressies

<!--
AFSLUITING (0:49). Vooruitblik op B4.4: de ster en de plus die we net in BNF zagen, worden in de volgende les een korte schrijfwijze om patronen in tekst te zoeken. Alleen als vooruitblik: ik leg het nu niet uit.
-->
