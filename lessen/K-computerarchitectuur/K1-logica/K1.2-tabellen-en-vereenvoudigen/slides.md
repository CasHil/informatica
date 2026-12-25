---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "K1.2 Waarheidstabellen en formules vereenvoudigen"
info: Informatica havo/vwo, keuzethema K Computerarchitectuur, subdomein K1 Booleaanse algebra.
layout: cover
---

# Dezelfde uitkomst, kortere formule

Waarheidstabellen en vereenvoudigen

<!--
Les K1.2. Vorige les: K1.1 (AND, OR, NOT en tabellen met twee variabelen). Volgende les: K2.1 (van formule naar poort).
Klaarleggen: wisbordjes en stiften, werkblad K1.2 (één per leerling, met regelkaart), exit-tickets.
-->

---
clicks: 1
---

# Welke formule geeft 1 bij A = 0 en B = 1?

Schrijf de letter op je wisbordje.

<Keuze :opties="['A AND B', 'NOT A AND B', 'NOT B', 'A AND NOT B']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit K1.1: een formule uitrekenen voor gegeven waarden. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B (NOT A AND B): NOT 0 is 1, 1 AND 1 is 1. De andere drie geven 0.
Wie D kiest, heeft A en B verwisseld. Wie A kiest, vergeet het NOT. Wie C kiest, rekent NOT B (0) niet uit.
Mondeling: "Hoeveel rijen heeft een tabel met twee variabelen?" (vier, in de volgorde 00, 01, 10, 11).
Tweede vraag, mondeling, uit C4.1: "Je telt binair: 010, 011. Wat komt daarna?" Goed: 100. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 020 of 012 zegt, rekent met tientallen. Ik tel dan samen hardop van 000 tot 011.
-->

---
layout: statement
build: lines
---

# Welke formules doen precies hetzelfde?

Zes formules op het werkblad. Zoek de paren.

<!--
ONTDEKKEN (0:03 tot 0:04). Slide 4 toont de zes formules. Werkblad opdracht 1: in tweetallen maakt elk tweetal van alle zes formules de laatste kolom: de één drie, de ander drie. Ik zeg: "Vergelijk daarna met je buur: welke twee formules hebben dezelfde kolom?"
Ik zeg niets over De Morgan of "gelijk".
-->

---
clicks: 6
---

# Wie heeft dezelfde laatste kolom?

<Waarheidstabel :vars="['A', 'B']" :legenda="true" :kolommen="[
  { kop: 'a', expr: 'NOT (A AND B)', naam: 'NOT (A AND B)' },
  { kop: 'b', expr: 'NOT A AND NOT B', naam: 'NOT A AND NOT B' },
  { kop: 'c', expr: 'A AND (A OR B)', naam: 'A AND (A OR B)' },
  { kop: 'd', expr: 'NOT A OR NOT B', naam: 'NOT A OR NOT B' },
  { kop: 'e', expr: 'A', naam: 'A' },
  { kop: 'f', expr: 'NOT (A OR B)', naam: 'NOT (A OR B)' },
]" />

<!--
ONTDEKKEN (0:04 tot 0:11). Eerst werken de leerlingen aan opdracht 1 (ongeveer 5 minuten); de tabel blijft dicht tot ze klaar zijn. Daarna klik ik per kolom: de klas controleert haar eigen kolom.
Na kolom f vraag ik: "Welke twee kolommen zijn hetzelfde?" Paren: a en d (1 1 1 0), b en f (1 0 0 0), c en e (0 0 1 1).
De klas let op de laatste kolom van haar eigen formule en op welke twee kolommen gelijk zijn. Vragen die helpen: "Zien de formules er hetzelfde uit?" (nee), "Waarom doen ze toch hetzelfde? Voor elke stand dezelfde uitkomst." Een leerling zegt de regel in eigen woorden: twee formules zijn hetzelfde als de laatste kolom hetzelfde is.
Loopt het uit, dan laat ik de leerlingen alleen a, b, c en d invullen en doen we e en f klassikaal.
-->

---
layout: statement
build: words
---

# Dezelfde kolom? Dan zijn de formules <Marker>gelijk</Marker>

<!--
UITLEG stap 1 (0:11). Eén nieuw idee, net ontdekt: gelijke formules (ook wel equivalent). Ze hoeven er niet hetzelfde uit te zien, de uitkomst is voor alle standen dezelfde.
Dat is ook de manier om het te bewijzen: een tabel. Nog niet: regels om om te schrijven; dat komt zo.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Maken: een tabel met drie variabelen
- Bepalen: gelijk of niet, met tabellen
- Vereenvoudigen: schrijf de kortere formule op

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Per doel een werkwoord en hoe je het laat zien: maken (toepassen), bepalen (analyseren), vereenvoudigen (toepassen).
Waarom dit ertoe doet: een kortere formule is een kleinere schakeling, met minder poorten en dus minder chip, stroom en rekentijd. Drie schakelaars is wat een optelschakeling nodig heeft (K2.2). En met een tabel kun je altijd controleren of een omgeschreven formule nog klopt.
Nog niet vandaag: schakelingen tekenen (K2.1) en alle regels van de Booleaanse algebra uit je hoofd leren: de regelkaart op het werkblad mag je gebruiken.
-->

---
clicks: 1
---

# Zijn NOT (A AND B) en NOT A AND NOT B gelijk?

<Keuze :opties="['Ja, ze lijken op elkaar', 'Nee, ze verschillen in rij 00 en 11', 'Nee, ze verschillen in rij 01 en 10', 'Nee, ze verschillen in elke rij']" :goed="2" />

<!--
CONTROLE 1 (0:12 tot 0:14). Doel 2. Wisbordjes. Ze hebben ze net uitgerekend: a is 1 1 1 0, b is 1 0 0 0.
Goed: C. Rij 00: 1 en 1. Rij 01: 1 en 0. Rij 10: 1 en 0. Rij 11: 0 en 0.
Wie A kiest, oordeelt op het uiterlijk. Wie B kiest, kijkt naar de rijen waar ze gelijk zijn in plaats van verschillend. Wie D kiest, kijkt niet verder dan de eerste rij met een verschil.
Ik zeg: "Eén rij met een ander antwoord is genoeg: dan zijn ze niet gelijk."
Heeft minder dan 80% het goed, dan leggen we samen de twee kolommen naast elkaar.
-->

---
clicks: 4
---

# Drie schakelaars, hoeveel rijen?

<Waarheidstabel :vars="['A', 'B', 'C']" :start="1" :kolommen="[
  { kop: 'A AND B', expr: 'A AND B' },
  { kop: 'NOT C', expr: 'NOT C' },
  { kop: '(A AND B) OR NOT C', expr: '(A AND B) OR NOT C' },
]" />

<!--
UITLEG stap 2 en VOORDOEN (0:14 tot 0:19). Eén nieuw idee: bij drie variabelen zijn er acht rijen.
Eerst laat ik ze voorspellen: "Bij twee schakelaars waren er vier rijen. Hoeveel bij drie?" Ik laat ze het zeggen en klik dan: de acht rijen verschijnen. De klas let op de volgorde van de rijen; een leerling legt uit waarom het er acht zijn.
Ik zeg hardop: "De rijen tellen binair op: 000, 001, 010, 011, 100, 101, 110, 111. Dat is tellen van 0 tot 7, zoals in C4.1. Elke extra variabele verdubbelt het aantal rijen: 2, 4, 8, dus 2 tot de macht n."
Klik 2 (A AND B): "Ik begin met het deel binnen de haakjes. Alleen de laatste twee rijen hebben A en B allebei 1."
Klik 3 (NOT C): "Elke rij waar C 0 is, wordt 1." Klik 4: "Nu de OR van die twee kolommen: 1 0 1 0 1 0 1 1."
-->

---
clicks: 1
---

# Hoeveel rijen heeft een tabel met vier variabelen?

<Keuze :opties="['16', '8', '12', '32']" :goed="0" />

<!--
CONTROLE 2 (0:19 tot 0:20). Doel 1. Wisbordjes.
Goed: A (16): elke variabele verdubbelt: 2, 4, 8, 16.
Wie B kiest, telt er twee bij de vorige op (8 is drie variabelen). Wie C kiest, telt er vier bij op. Wie D kiest, verdubbelt één keer te veel.
Heeft minder dan 80% het goed, dan laat ik nog eens de rijen van 000 tot 111 zien en vraag ik wat je bij een vierde variabele doet (alle acht rijen nog eens, met die variabele op 1).
-->

---
clicks: 1
---

# De wetten van De Morgan

`NOT (A AND B)` is gelijk aan `NOT A OR NOT B`

`NOT (A OR B)` is gelijk aan `NOT A AND NOT B`

<div v-click>

En: `NOT NOT A` is gelijk aan `A`

</div>

<!--
UITLEG stap 3 (0:20 tot 0:22). Eén nieuw idee: twee gelijke paren van de ontdekking krijgen een naam. Ik wijs naar a en d en naar b en f op de vorige tabel (zonder te klikken: op het bord).
Ik zeg hardop: "Het NOT gaat naar binnen, en AND wordt OR, OR wordt AND. De haakjes verdwijnen."
Bij de klik: dubbele ontkenning. "Twee keer NOT heft zich op. Denk aan doos 3 van vorige les: zet er nog een doos 3 achter en de lamp draait twee keer om, dus hij staat weer zoals hij was."
Ik zeg: "Deze regels hoef je niet te onthouden: je kunt ze altijd met een tabel controleren. Ze staan op de regelkaart."
CONTROLE 3 (wisbordje): "Wordt NOT (A OR B) met De Morgan gelijk aan NOT A OR NOT B, ja of nee?" (Nee: OR wordt AND.)
-->

---
clicks: 3
---

# Schrijf om, regel voor regel

<LogicaRegels :regels="[
  { tekst: 'NOT (A AND NOT B)', zeg: 'de formule' },
  { tekst: 'NOT A OR NOT NOT B', zeg: 'De Morgan: NOT naar binnen, AND wordt OR' },
  { tekst: 'NOT A OR B', zeg: 'NOT NOT B is B' },
  { tekst: 'tabel: 1 1 0 1', zeg: 'beide formules geven dezelfde kolom' },
]" />

<!--
VOORDOEN (0:22 tot 0:25). Eén klik per denkstap. Ik zeg hardop:
Klik 0: "Ik wil deze formule korter maken. Er staat een NOT voor een haakje: dat is De Morgan."
Klik 1: "NOT gaat naar binnen. A AND NOT B wordt NOT A OR NOT NOT B. Let op: de AND wordt een OR, en het NOT bij B komt erbij, niet in de plaats."
Klik 2: "NOT NOT B heft zich op, dus B. Klaar: NOT A OR B."
Klik 3: "Klopt het? Ik controleer met een tabel. A AND NOT B is 0 0 1 0, dus NOT daarvan is 1 1 0 1. NOT A OR B is ook 1 1 0 1. Gelijk."
Ik zeg: "Elke regel heeft een naam. Wie een stap niet kan benoemen, schrijft hem niet op."
CONTROLE 4 (wisbordje): "Mag je bij vereenvoudigen een NOT weglaten zonder regel, ja of nee?" (Nee: bij elke stap hoort een regel van de kaart.)
-->

---
clicks: 1
---

# Wat is NOT (NOT A OR B) na omschrijven?

<Keuze :opties="['NOT A AND NOT B', 'A OR NOT B', 'NOT A AND B', 'A AND NOT B']" :goed="3" />

<!--
CONTROLE 5 (0:25 tot 0:27). Doel 3. Wisbordjes.
Goed: D. De Morgan: NOT NOT A AND NOT B, dubbele ontkenning: A AND NOT B.
Wie A kiest, past De Morgan toe maar laat het NOT bij A staan (vergeet het dubbele NOT). Wie B kiest, verandert AND niet in OR (of andersom). Wie C kiest, draait de verkeerde variabele om.
Heeft minder dan 80% het goed, dan werk ik stap voor stap op het bord, met de regelnamen erbij.
-->

---
clicks: 3
---

# Een regel bewijs je met een tabel

<Waarheidstabel :vars="['A', 'B']" :kolommen="[
  { kop: 'A OR B', expr: 'A OR B' },
  { kop: 'A AND (A OR B)', expr: 'A AND (A OR B)' },
  { kop: 'A', expr: 'A' },
]" />

<!--
UITLEG stap 4 (0:27 tot 0:30). Eén nieuw idee: er zijn meer regels, en elke regel bewijs je met een tabel. Deze heet opname: A AND (A OR B) is gelijk aan A.
Eerst laat ik de klas voorspellen: "Wat denk je: komt er A uit?" Bij klik 1 en 2 verschijnen de kolommen, bij klik 3 kolom A. "Kolom 2 en 3 zijn gelijk: de regel klopt voor alle standen."
Ik zeg: "Dit staat op de regelkaart, met nog een paar. Jullie hoeven ze niet te leren; je moet ze kunnen gebruiken en controleren."
Wisbordvraag: "Zijn twee rijen controleren genoeg om te bewijzen dat een regel klopt, ja of nee?" (Nee: alle rijen moeten gelijk zijn.)
Is de tijd krap, dan sla ik deze slide over; opdracht 4 vraagt hetzelfde.
-->

---
clicks: 1
---

# Samen: schrijf NOT (A OR NOT B) korter

Werkblad opdracht 3. Noem bij elke stap de regel.

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Zet de korte formule op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING (0:30 tot 0:34). Ik doe, wij doen, jij doet.
Ik doe (1 min): eerste stap op het bord: "NOT voor een haakje, dus De Morgan: NOT A AND NOT NOT B."
Wij doen (1 min): ik vraag "Welke regel past op NOT NOT B?" en de klas zegt de volgende stap: NOT NOT B is B. Dus NOT A AND B.
Jij doet (2 min): iedereen controleert het antwoord alleen met de tabel van opdracht 3b. Dan klik ik en houden ze het wisbordje met de korte formule omhoog.
-->

---
clicks: 1
---

# Wat is NOT (A OR NOT B) korter geschreven?

<Keuze :opties="['A AND NOT B', 'NOT A AND B', 'NOT A OR B', 'A OR NOT B']" :goed="1" />

<!--
CONTROLE 6 (0:34 tot 0:36). Doel 3. Wisbordjes.
Goed: B (NOT A AND B). NOT (A OR NOT B) is NOT A AND NOT NOT B, dus NOT A AND B. Tabel: A OR NOT B is 1 0 1 1, daarvan NOT is 0 1 0 0; NOT A AND B is ook 0 1 0 0.
Wie A kiest, draait de variabelen om. Wie C kiest, verandert OR niet in AND. Wie D kiest, verwijdert het buitenste NOT zonder meer.
Het zelfstandig werken begint pas als ongeveer 80% het goed heeft. Is het minder, dan doen we opdracht 3 nog een keer klassikaal met een andere formule, NOT (NOT A AND B).
-->

---

# Werk nu zelf verder op het werkblad

- Havo: 2, 4 en 6a
- Vwo: 5, 6a en 6c
- De eerste twee minuten werk je alleen
- Vast? Regelkaart, dan je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 7. Ik kijk mee.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 6 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (regelkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7). Wie bij controle 6 onder de 80% zat, werkt eerst met mij aan opdracht 3. Onderweg vraag ik: "Hoe controleer je je tabel?"
Havo: opdracht 2 (4 minuten, acht rijen met drie kolommen), 4 (3 minuten), 6a (3 minuten). Vwo: 5 (5 minuten, acht rijen met vier kolommen), 6a (2 minuten), 6c (3 minuten).
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Opdracht 7 is huiswerk (computer).
Huiswerk: havo ongeveer 15 minuten (6b en 7), vwo ongeveer 12 minuten (7 en wat nog niet af is).
-->

---

# Wat neem je mee uit deze les?

1. Hoeveel rijen heeft een tabel met vijf variabelen?
2. Zijn A OR (A AND B) en A gelijk? Hoe weet je dat?
3. Schrijf NOT (NOT A AND B) korter.

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 (doel 1): 32. 2 (doel 2): ja, de tabel geeft voor elke rij dezelfde uitkomst (0 0 1 1). 3 (doel 3): A OR NOT B, via De Morgan en de dubbele ontkenning.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 1 of 3 goed, dan laat ik aan het begin van K2.1 eerst één opgave zien (acht rijen invullen, of een formule met De Morgan omschrijven).
-->

---
layout: end
---

# Een formule wordt een tekening met draden

Volgende les: formules bouwen met onderdelen en draden

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op K2.1. Elke operator is een onderdeel op een chip: een poort. Een kortere formule is een kleinere schakeling.
-->
