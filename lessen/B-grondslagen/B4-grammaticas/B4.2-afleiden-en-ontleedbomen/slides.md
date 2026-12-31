---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B4.2 Woorden maken met een grammatica: afleiden en ontleedbomen"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B4 Grammatica's.
layout: cover
---

# Afleiden en ontleedbomen

In 2+3*4 staan geen haakjes. Wat gaat eerst?

<!--
Les B4.2. Vorige les: B4.1 Wat is een grammatica? Volgende les: B4.3 Een grammatica opschrijven: syntaxdiagram en BNF.
Klaarleggen: wisbordjes en stiften, werkblad B4.2 (één per leerling, pas uitdelen bij slide 15), exit-tickets, kladpapier voor het tekenen van bomen (slide 4), een computer met Python voor slide 13.
-->

---
clicks: 1
---

# Welk symbool is een terminal in SOM → TERM + SOM?

<Keuze :opties="['SOM', 'TERM', '+', 'Alle drie']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B4.1: terminal en nonterminal. Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed: C. Wie A of B kiest, ziet hoofdletters als "belangrijk" en niet als "nog te vervangen". Wie D kiest, telt alles rechts van de pijl.
Daarna mondeling: "Wat doe je met zo'n regel als je een woord maakt?" Je vervangt het meest linkse SOM door TERM + SOM. Dat heb ik zo nodig.
Tweede ophaalvraag, mondeling, uit B2.3 (een eerdere unit): "Wat is een blad van een boom?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: een knoop zonder kinderen. Een tweede leerling zegt het in eigen woorden na. Ik heb dit straks nodig bij slide 5, waar de bladeren het woord vormen.
Is bij de vorige les op het exit-ticket vraag 1 minder dan 80% goed gegaan, dan bouw ik eerst samen één woord van de Somtaal op het bord (bijvoorbeeld 4+5) en stel ik daarna de ophaalvraag.
-->

---
clicks: 1
---

# Wat is de uitkomst van dit rijtje?

<div class="groot">

`2 + 3 * 4`

</div>

Schrijf het getal op je wisbordje.

<style>
.groot code { font-size: 84px; background: none; }
</style>

<div v-click class="les-bijschrift" style="font-size: 26px; color: var(--c-ink)">

14, want maal gaat voor plus. Maar hoe weet jij dat?

</div>

<!--
ONTDEKKEN (0:03 tot 0:05). Eerst wisbordjes: de meeste leerlingen schrijven 14. Een enkeling 20. Vraag aan iemand met 20: "Hoe kom je daaraan?" (2 + 3 = 5, keer 4).
Klik: 14, want 3 * 4 gaat voor. Dan de vraag: de tekens zelf vertellen niet wat bij wat hoort. Waar zit die kennis dan?
-->

---

# Hoe laat je zien welke getallen bij elkaar horen?

Teken een plaatje waarin je ziet dat 3 en 4 eerst samenkomen.

<!--
ONTDEKKEN (0:05 tot 0:09). Tweetallen, drie minuten, scrappapier. Eén eis: geen haakjes. Ik loop rond.
Wat ik zie: haakjes (daar zeg ik: "Zonder haakjes"), pijlen, nummers, een rekenboompje, een boom met 2 + (3 * 4) onderaan. Ik laat twee verschillende tekeningen zien, liefst een boom.
Vragen: "Wat zie ik in jouw plaatje dat niet in de tekst stond?" "Waar staat wat als eerste gaat?"
Ik zeg niets over ontleedbomen. Daarna naar slide 5.
-->

---

# Een ontleedboom laat de structuur zien

<Ontleedboom
  start="SOM"
  :nt="['SOM', 'TERM', 'CIJFER']"
  alles
  :regels="false"
  :afleiding="false"
  :stappen="[
    { regel: 'SOM → TERM + SOM' },
    { regel: 'TERM → CIJFER' },
    { regel: 'CIJFER → 2' },
    { regel: 'SOM → TERM' },
    { regel: 'TERM → CIJFER * TERM' },
    { regel: 'CIJFER → 3' },
    { regel: 'TERM → CIJFER' },
    { regel: 'CIJFER → 4' },
  ]"
/>

<!--
ONTDEKKEN, de naam (0:09 tot 0:11). Dit is de boom die de Rekentaal bij 2+3*4 maakt. Ik wijs: 3 * 4 hangt onder één TERM, die eerst klaar is. De som komt daarna.
"Dit heet een ontleedboom. Kijk onderaan, van links naar rechts: 2 + 3 * 4. Dat is het woord. Je rekent van onder naar boven. 3 * 4 hangt onder de SOM na de plus, dus die moet eerst klaar zijn."
Ik vergelijk de boom met de tekeningen van de leerlingen en vraag waar het verband zit.
Hoe de boom ontstaat, zien ze zo meteen bij de afleiding.
Verbinding: de boom is een tweede weergave van het woord dat ze net zelf tekenden.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een woord stap voor stap afleiden
- Met een boom tonen wat eerst gaat
- Uitleggen waarom een woord geen boom heeft

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Ze hebben de boom net gezien; nu zeg ik wat ze zelf gaan kunnen.
Waarom dit ertoe doet: elke compiler en elke rekenmachine maakt zo'n boom van wat jij typt. Past je tekst niet, dan krijg je een SyntaxError. Zo weet een computer ook dat 3 * 4 eerst moet.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 controleer ik met controle 1, doel 2 met controle 2 en opdracht 1, doel 3 met controle 3. Alles komt terug op het exit-ticket.
-->

---

# De regels van de Rekentaal

```text
SOM    → TERM | TERM + SOM
TERM   → CIJFER | CIJFER * TERM
CIJFER → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
```

Startsymbool: SOM.

<!--
UITLEG stap 1 (0:12 tot 0:14). Geen nieuw begrip, wel nieuwe regels. De klas leest ze en ik vraag: "Wat is hier anders dan in de Somtaal?" Er is een TERM erbij. Ik laat de vraag even hangen.
"Een SOM is een of meer TERMen met plussen ertussen. Een TERM is een of meer cijfers met sterretjes ertussen." Het sterretje * is het maalteken in Python.
Ik zeg nog niet waarom: dat zien ze straks in de boom. De Rekentaal maakt dezelfde woorden als de platte regel uit B4.1 opdracht 4; die vergelijking is een extra vraag (werkblad opdracht 6).
-->

---
clicks: 8
---

# Een afleiding schrijft elke stap op

<Ontleedboom
  start="SOM"
  :nt="['SOM', 'TERM', 'CIJFER']"
  :boom="false"
  :stappen="[
    { regel: 'SOM → TERM + SOM' },
    { regel: 'TERM → CIJFER' },
    { regel: 'CIJFER → 2' },
    { regel: 'SOM → TERM' },
    { regel: 'TERM → CIJFER * TERM' },
    { regel: 'CIJFER → 3' },
    { regel: 'TERM → CIJFER' },
    { regel: 'CIJFER → 4' },
  ]"
/>

<!--
VOORDOEN, hardop denken (0:14 tot 0:18). Eén klik per stap. Nieuw: de schrijfwijze ⇒ ("leidt tot") en de afspraak dat ik steeds het meest linkse hoofdletterwoord vervang. Ik zeg per klik:
Klik 1: "Ik wil 2+3*4. Ik begin bij SOM. Er is een plus in het woord, dus SOM → TERM + SOM. Ik schrijf een dubbele pijl en de nieuwe string."
Klik 2: "Het meest linkse hoofdletterwoord is TERM. Voor de 2 is geen sterretje nodig, dus TERM → CIJFER."
Klik 3: "CIJFER → 2. Links is nu een terminal, dus ik schuif door naar rechts."
Klik 4: "Nu SOM. Na de plus komt geen tweede plus, dus SOM → TERM."
Klik 5: "Ik wil 3 * 4: TERM → CIJFER * TERM. Het sterretje staat nu vast."
Klik 6: "CIJFER → 3."
Klik 7: "TERM → CIJFER, want na 3 * komt maar één cijfer."
Klik 8: "CIJFER → 4. Alleen terminals: 2 + 3 * 4 is een woord. Acht stappen."
Ik benoem: elke stap is één regel, op één plek. De rij strings is de afleiding.
-->

---
clicks: 1
---

# Pas CIJFER → 5 toe op CIJFER * TERM + SOM

<Keuze :opties="['5 * TERM + SOM', 'CIJFER * 5 + SOM', 'CIJFER * TERM + 5', '5 * 5 + 5']" :goed="0" />

<!--
CONTROLE 1 (0:18 tot 0:20), doel 1. Wisbordjes, tegelijk omhoog.
Goed: A. Het meest linkse CIJFER wordt vervangen. Wie B kiest, vervangt een symbool dat er niet staat (er is geen CIJFER op die plek: daar staat TERM). Wie C kiest, vervangt iets aan het eind: dat kan niet met deze regel. Wie D kiest, doet drie stappen in één.
Als meer dan een kwart een fout antwoord geeft: terug naar slide 8, klik 4 en 5 opnieuw, met de vraag "welk hoofdletterwoord staat het meest links?"
CONTROLE 1b, doel 1, mondeling op een wisbordje: "Is de boom van 2+3*4 een afleiding, ja of nee?" Goed: nee. Een afleiding is een rij stappen, een boom is een plaatje. Wie ja zegt, denkt dat afleiding en ontleedboom hetzelfde zijn.
-->

---
clicks: 8
---

# De boom groeit mee met de afleiding

<Ontleedboom
  start="SOM"
  :nt="['SOM', 'TERM', 'CIJFER']"
  :stappen="[
    { regel: 'SOM → TERM + SOM' },
    { regel: 'TERM → CIJFER' },
    { regel: 'CIJFER → 2' },
    { regel: 'SOM → TERM' },
    { regel: 'TERM → CIJFER * TERM' },
    { regel: 'CIJFER → 3' },
    { regel: 'TERM → CIJFER' },
    { regel: 'CIJFER → 4' },
  ]"
/>

<!--
Vóór klik 1: "Stel, je vervangt steeds het meest rechtse hoofdletterwoord. Krijg je dan een andere boom?" Na klik 8: nee, de stappen staan in een andere volgorde, de boom is dezelfde.
UITLEG stap 2 (0:20 tot 0:25). Eén nieuw idee: elke regeltoepassing hangt kinderen onder één knoop. Klik per stap; de blauwe knoop is de plek die net is vervangen.
Per klik zeg ik kort: "Welke knoop gaat open? Wat hangt eronder?" Klik 1: SOM krijgt drie kinderen: TERM, plus, SOM. Klik 3: de 2 is een blad: daar valt niets meer te vervangen. Klik 5: TERM krijgt drie kinderen, het sterretje is een blad.
Na klik 8: "Lees de bladeren van links naar rechts: 2 + 3 * 4. Dat is het woord."
Voor elke klik voorspelt de klas welke knoop opengaat. Ze letten op wat er onder de blauwe knoop komt te hangen, en een leerling verklaart waarom de boom na klik 8 het woord geeft.
Verbinding: dezelfde acht stappen als op slide 8, nu als boom (van afleiding naar boom).
Dan de vraag: "Welk stuk moet klaar zijn voordat je de plus kunt uitrekenen?" 3 * 4. "En wat rekent dus eerst?" Dat stuk. De structuur zit in de boom, niet in de tekens.
Termen uit B2.3: wortel (bovenaan, startsymbool), knoop, kind, kant (tak), blad (een terminal). Nieuw ten opzichte van B2.3: een knoop heeft hier drie kinderen, en hun volgorde is de volgorde van het woord.
-->

---
clicks: 1
---

# Wat wordt eerst uitgerekend in de boom van 4+2*5?

<Keuze :opties="['4 + 2', '4 * 5', 'De hele som', '2 * 5']" :goed="3" />

<!--
CONTROLE 2 (0:25 tot 0:27), doel 2. Wisbordjes. Ik laat ze de boom even schetsen als ze het niet zien.
Goed: D. 2 * 5 hangt onder één TERM, die moet klaar zijn voordat je kunt optellen. Wie A kiest, rekent van links naar rechts: terug naar slide 3. Wie B kiest, koppelt 4 en 5: dat zijn geen buren in de boom, want de 2 staat ertussen. Wie C kiest, noemt de wortel, niet wat eerst klaar moet zijn.
Minder dan 80% goed: teken de boom van 4 + 2 * 5 op het bord en wijs hardop aan wat eerst wordt uitgerekend.
CONTROLE 2b, doel 2, mondeling op een wisbordje: "De bladeren van een boom zijn van links naar rechts 3, plus, 5. Is het woord 5+3, ja of nee?" Goed: nee. De volgorde van de bladeren is de volgorde van het woord.
-->

---

# Ontleden: van woord naar boom

Loop je vast? Probeer een andere regel. Lukt het met geen enkele regel, dan is het geen woord.

<div class="groot">

`2 + * 3`

</div>

<style>
.groot code { font-size: 84px; background: none; }
</style>

<!--
UITLEG stap 3 (0:27 tot 0:29). Eén nieuw idee: de omgekeerde richting. Tot nu toe: van regels naar woord. Nu: van woord naar boom. Dat heet ontleden (parsen).
Voor `2 + * 3`: "Begin bij SOM. Er is een plus, dus TERM + SOM. TERM wordt CIJFER wordt 2. Dan blijft SOM over voor `* 3`. Maar elke SOM begint met een CIJFER, niet met een sterretje. Er is geen boom."
"Als Python dit leest, zegt het: SyntaxError. Python kan geen boom maken."
Vraag: "Hoe merkt de computer dat er geen boom is?" Hij probeert de regels uit; lukt dat niet, dan is het fout.
Nieuw geval voor de klas: "Heeft 5* een boom?" Goed: nee, na het sterretje moet een TERM komen en die begint met een cijfer.
-->

---

# Python bouwt zelf zo'n boom

```python
import ast
print(ast.dump(ast.parse("2+3*4", mode="eval"), indent=2))
```

```text
Expression(
  body=BinOp(
    left=Constant(value=2),
    op=Add(),
    right=BinOp(
      left=Constant(value=3),
      op=Mult(),
      right=Constant(value=4))))
```

<!--
UITLEG echte taal (0:29 tot 0:31). Geen nieuw begrip. Ik voer de code live uit. De boom van Python is wat soberder (Constant en Add in plaats van SOM, TERM en CIJFER), maar voor dit woord is de vorm dezelfde: het stuk met maal hangt dieper dan het stuk met plus.
Ik lees voor: "BinOp: twee getallen en een teken. Rechts hangt weer een BinOp: 3 maal 4. Links staat de 2."
Typ ik 2+*3, dan krijg ik een SyntaxError: Python kan geen boom maken.
De klas voorspelt eerst of de boom op die van slide 10 lijkt en let op welk stuk dieper hangt. Een leerling verklaart waarom 3 maal 4 rechts hangt.
Ik leg niet uit wat ast is. Het gaat om de vorm. Voor wie het wil proberen: werkblad opdracht 7.
Wie klaar is: "Teken de boom van 1+2+3 en vergelijk hem met die van Python. Wat is anders?" De Rekentaal hangt 2+3 onder de rechter SOM, Python doet eerst 1+2. De uitkomst is hetzelfde.
-->

---
clicks: 1
---

# Voor welk woord maakt de Rekentaal geen boom?

<Keuze :opties="['2+*3', '5', '2*3+4', '7*7*7']" :goed="0" />

<!--
CONTROLE 3 (0:31 tot 0:33), doel 3. Wisbordjes.
Goed: A. Na de plus staat een sterretje, maar elke SOM begint met een cijfer. Wie B kiest, denkt dat een enkel cijfer geen woord is: SOM → TERM → CIJFER → 5. Wie C of D kiest, ziet de rij tekens niet als herhaling van TERMen.
Minder dan 80% goed: nog één woord samen ontleden, bijvoorbeeld `2**3`.
-->

---
clicks: 1
---

# Samen: leid 3*2+4 af en teken de boom

<div class="les-bijschrift" style="font-size: 26px; color: var(--c-ink)">

Werkblad opdracht 1. Wat wordt eerst uitgerekend? Schrijf het op je wisbordje.

</div>

<div v-click class="les-bijschrift" style="font-size: 30px; color: var(--c-forest)">

3 * 2 eerst, dus 6. Daarna + 4: de uitkomst is 10.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:33 tot 0:38), doel 1 en 2. Deel nu het werkblad uit, opdracht 1. Ik doe de eerste drie stappen op het bord (de eerste drie regels van de afleiding staan al op het werkblad), de tweetallen maken de afleiding af (wij doen), daarna tekent iedereen de boom alleen (jij doet).
Controle: wisbordje met wat eerst rekent. Daarna klik ik het antwoord. Wie 4 + 2 of 2 + 4 schrijft, haalt twee getallen bij elkaar die in de boom geen buren zijn. Wie 18 antwoordt (3 * (2 + 4)), rekent 2 + 4 eerst: terug naar de boom.
Minder dan 80% goed: nog één woord samen, bijvoorbeeld 6+2*3 (werkblad opdracht 2).
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2, 3 en 4
- Vwo: opdracht 2, 3 en 5
- De eerste twee minuten werk je alleen
- Vast? Hint, dan je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Maak opdracht 6 of 7.<br>
Thuis: wat niet af is. Vwo ook 5c.

</div>

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Ik begin pas als controle 4 goed ging. Anders doe ik eerst klassikaal het kortere woord 5*6 op het bord.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6 of 7).
Wie bij controle 4 fout had, doet eerst met mij 5*6 op het bord. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Opdracht 6 en 7 zijn extra (7 heeft een computer nodig).
-->

---

# Laat zien wat je meeneemt

1. Leid 2*3 af met de Rekentaal.
2. Teken de ontleedboom van 2+3.
3. Heeft 3+ een boom? Leg uit.

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Vraag 1: doel 1 (afleiden). Goed: SOM ⇒ TERM ⇒ CIJFER * TERM ⇒ 2 * TERM ⇒ 2 * CIJFER ⇒ 2 * 3. Vraag 2: doel 2 (tekenen). Goed: SOM met drie kinderen, TERM, plus en SOM, en de bladeren 2, plus, 3. Vraag 3: doel 3 (uitleggen). Goed: nee, na de plus moet een SOM komen en die begint met een cijfer.
-->

---
layout: end
---

# Dezelfde regels, een ander plaatje

Volgende les: een grammatica opschrijven

<!--
AFSLUITING (0:49). Vooruitblik op B4.3: regels kun je ook tekenen als een route en op een andere manier opschrijven. En we kijken naar de echte regels van Python.
-->
