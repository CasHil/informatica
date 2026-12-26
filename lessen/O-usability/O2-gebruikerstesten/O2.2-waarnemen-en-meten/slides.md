---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "O2.2 Een gebruikerstest afnemen: waarnemen en meten"
info: Informatica havo/vwo, keuzethema O Usability, subdomein O2 Gebruikersonderzoek.
layout: cover
---

# Een gebruikerstest afnemen

Hoe lang deed Iris er eigenlijk over?

<!--
Les O2.2. Vorige les: O2.1 Een gebruikerstest opzetten. Volgende les: O2.3 Van testresultaten naar verbeterpunten.
Klaarleggen: wisbordjes en stiften, werkblad O2.2 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Criterium: 4 van de 5 binnen 2 minuten. Gehaald?

Uit de vorige les. Tijden van vijf testers: 1:30, 1:50, 3:30, 1:40, 1:55.

<Keuze :opties="['Ja, 4 van de 5 binnen 2 minuten', 'Nee, een tester was te traag', 'Nee, het gemiddelde is boven 2 minuten', 'Dat weet je niet']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit O2.1: het succescriterium staat vooraf in de testvraag. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: A. De vraag zei: gelukt bij 4 van de 5 testers, elk binnen 2 minuten. Vier tijden zijn onder 2:00 (1:30, 1:50, 1:40, 1:55); alleen 3:30 niet.
Wie B kiest, leest het criterium niet als 4 van de 5. Wie C kiest, rekent met het gemiddelde (2:05). Dat was het criterium niet, en één trage tester tilt het op. Wie D kiest, vergeet dat het criterium vooraf is vastgesteld.
Tweede vraag mondeling, uit F1.3 (een eerdere unit): "Welke drie vragen gebruik je om de ernst van een probleem te bepalen?" (hoe vaak, hoe erg, te omzeilen). Ik gebruik het naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen.
Vervolgvraag, nog zonder antwoord: "Hoe weet je dat die 1:50 echt 1:50 was? Wanneer begon de klok?" Die vraag laat ik hangen.
-->

---
clicks: 13
---

# Slaagde Iris binnen 2 minuten?

<SessieSpoor :gebeurtenissen="[
  { t: 0, tekst: 'Iris krijgt de taakkaart en leest', soort: 'kaart' },
  { t: 10, tekst: 'Iris legt de kaart neer, zegt: oké', soort: 'start' },
  { t: 22, tekst: 'zoekt het boek en opent de pagina', soort: 'actie' },
  { t: 37, tekst: 'tikt op Leen af', soort: 'fout' },
  { t: 44, tekst: 'tikt op Terug', soort: 'terug' },
  { t: 52, tekst: 'tikt op Mijn boeken', soort: 'fout' },
  { t: 63, tekst: 'tikt op Terug', soort: 'terug' },
  { t: 75, tekst: 'zegt: Dit snap ik niet', soort: 'zegt' },
  { t: 84, tekst: 'tikt op Houd vast', soort: 'actie' },
  { t: 97, tekst: 'kiest de datum volgende week', soort: 'actie' },
  { t: 118, tekst: 'tikt op Bevestig', soort: 'actie' },
  { t: 125, tekst: 'scherm toont: Gelukt', soort: 'stop' },
]" />

<!--
ONTDEKKEN (0:03 tot 0:09). Het criterium uit O2.1: gelukt binnen 2 minuten. Dit is Leesplein, de app uit O2.1, en Iris doet taak B van toen (het boek volgende week ophalen). Elke klik is een gebeurtenis; de klok rechts loopt mee.
Opdracht aan de klas, zonder overleg, op het wisbordje: "Schrijf op: wanneer start jij de klok, wanneer stop je hem, en hoeveel fouten telt Iris?" Ik klik pas door als ze beginnen.
Klik 1 tot en met 12: de gebeurtenissen. De klas schrijft mee. Bij klik 2 (Iris legt de kaart neer) en bij klik 12 even stilstaan.
Vóór klik 13: "Slaagde Iris binnen 2 minuten? Ja of nee, en hoeveel fouten." Bordjes omhoog: de antwoorden van de klas zullen verschillen.
Klik 13: twee waarnemers met elk hun eigen regel. A start bij het uitreiken van de kaart (125 seconden, nee, 4 fouten omdat Terug ook telt). B start bij het neerleggen (115 seconden, ja, 2 fouten).
Ik vraag: "Wie heeft gelijk?" Allebei, volgens hun eigen regel. Het probleem is dat er geen regel was.
De klas let op de klok en de Terug-tikken. Na klik 13 verklaart een leerling waarom A en B een andere uitslag vinden.
Ik zeg nog niet "meetregel" of "meting". Eerst laten merken dat dezelfde test twee uitslagen kan geven.
-->

---
layout: statement
build: words
---

# Een meting is een getal dat <Marker>iedere waarnemer</Marker> vindt

<!--
ONTDEKKEN (0:09 tot 0:10). De ontdekking in één zin. Een leerling zegt het eerst in eigen woorden, dan pas de slide.
Ik zet erbij: dat kan alleen als je vooraf regels afspreekt voor begin, einde en fout. Dat heet een meetregel.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Drie meetregels opstellen voor een taak
- Kiezen welke meting bij je vraag past
- Een SUS-score uitrekenen uit tien antwoorden

</Stagger>

<!--
DOELEN (0:10 tot 0:11). Waarom dit ertoe doet: een uitslag waar twee waarnemers verschillend op uitkomen, kun je niet gebruiken om te beslissen wat je verbetert.
Elk doel komt terug: doel 1 bij controle 1, 4 en 5, doel 2 bij controle 2, doel 3 bij controle 3. Alle drie in het exit-ticket.
-->

---
clicks: 4
---

# Spreek vooraf af wanneer de klok start en stopt

<Onthul :kop="['Regel', 'Afspraak', 'Iris']" :breed="[130, 560, 200]" :rijen="[
  ['Start', 'De tester legt de kaart neer', '0:10'],
  ['Stop', 'Het scherm toont dat het gelukt is', '2:05'],
  ['Fout', 'Een tik op een knop die niet naar het doel leidt. Terug telt niet.', '2 keer'],
]" />

<p v-click="4">

**Dan is Iris' tijd 115 seconden. Gelukt, met 2 fouten.**

</p>

<!--
UITLEG stap 1 (0:11 tot 0:14). Eén nieuw idee: de meetregel. Bij elke klik hoort één rij; vóór elke klik vraag ik: "Wat zou jij afspreken?"
Start: bij het neerleggen van de kaart, want daarna begint de tester echt. Stop: als het scherm het zegt, dan hoeft de waarnemer niet te oordelen. Fout: een foute keuze telt, Terug niet, want Terug is een herstel.
Ik zeg erbij: elke regel kan anders, als je hem maar vooraf kiest en voor elke tester gelijk toepast. Dat maakt de test herhaalbaar.
Klik 4: met deze regels vindt iedere waarnemer 115 seconden en 2 fouten.
Nog niet in deze stap: filmen en terugkijken, twee waarnemers die uitkomsten vergelijken.
-->

---
clicks: 1
---

# Welke regel voor "hulp nodig" tellen twee waarnemers gelijk?

<Keuze :opties="['De tester heeft het moeilijk', 'De tester stelt de waarnemer een vraag', 'De tester twijfelt lang', 'De tester snapt het niet']" :goed="1" />

<!--
CONTROLE 1 (0:14 tot 0:15). Doel 1. Wisbordjes, tegelijk omhoog, en dan pas klik ik.
Goed: B. Dit is een nieuwe regel, niet die voor "fout". Twee waarnemers horen allebei dezelfde vraag.
Wie A, C of D kiest: de regel hangt af van wat de waarnemer vindt of denkt, niet van wat hij ziet. Ik vraag: "Zou een tweede waarnemer dit ook tellen?"
Heeft minder dan 80% het goed, dan vraag ik bij elk antwoord: "Wat zie of hoor je?" en lopen we slide 6, derde rij, na.
-->

---
clicks: 4
---

# Wat je meet, hangt af van wat je wilt weten

<Onthul :kop="['Je wilt weten', 'Je meet', 'Als getal']" :breed="[260, 280, 340]" :rijen="[
  ['Lukt het?', 'Taak gelukt (gedrag)', 'x van 5 testers'],
  ['Hoe snel?', 'Tijd (gedrag)', 'seconden'],
  ['Hoe soepel?', 'Fouten (gedrag)', 'aantal'],
  ['Hoe prettig?', 'Tevredenheid (mening)', 'score 0 tot 100'],
]" />

<!--
UITLEG stap 2 (0:15 tot 0:18). Eén nieuw idee: de vier metingen. Bij elke klik hoort één rij; eerst laat ik de klas zeggen wat de volgende rij is.
De klas voorspelt de volgende rij en let op: doet hij het, of zegt hij het? Een leerling verklaart per rij waarom het gedrag of een mening is.
Eerste drie: wat de tester doet (gedrag). Vierde: wat de tester vindt (mening), met een vaste vraag omgezet in een getal.
In het vak heten ze effectiviteit, efficiëntie en tevredenheid, uit de norm ISO 9241-11 (uitgave 2018). Bron: ISO 9241-11:2018, herziening van ISO 9241-11:1998. Ik noem het één keer en gebruik verder de woorden op de slide.
Bij vijf testers rapporteer ik "4 van de 5" en niet "80 procent": bij vijf testers is één tester al 20 procent.
Nog niet in deze stap: gemiddelde en spreiding (vwo op het werkblad), vragenlijsten behalve SUS.
Gedrag tegenover mening: bij de eerste drie metingen kijk je naar wat de tester doet, bij tevredenheid naar wat hij zegt. Bij elke rij vraag ik: "Doet hij het, of zegt hij het?"
-->

---
clicks: 1
---

# Gelukt binnen 2 minuten? Welke twee metingen heb je nodig?

<Keuze :opties="['Fouten en tevredenheid', 'Tevredenheid en tijd', 'Taak gelukt en tijd', 'Tijd en fouten']" :goed="2" />

<!--
CONTROLE 2 (0:18 tot 0:19). Doel 2. Wisbordjes, tegelijk omhoog.
Goed: C. Gelukt (ja of nee) en de tijd (binnen 2 minuten).
Wie A of B kiest: de leerling kiest een mening of een telling die niet in de vraag staat. Wie D kiest: de leerling vergeet dat "gelukt" een eigen meting is, ook als de tijd er al is.
Vervolgvraag: "Welke meting past bij: Vinden mensen de nieuwe versie prettiger?" (tevredenheid).
Heeft minder dan 80% het goed, dan laat ik slide 8 staan en stel ik de vraag per rij.
-->

---
clicks: 4
---

# Tevredenheid als getal: de SUS-score

<SusRekenaar />

<!--
UITLEG stap 3 (0:19 tot 0:23). Eén nieuw idee: tien stellingen, antwoord 1 (helemaal oneens) tot 5 (helemaal eens), en een vaste rekenregel. Het is de System Usability Scale, bedacht door John Brooke (gepubliceerd in 1996). De stellingen op de slide zijn een eigen verkorte vertaling.
Eerst voorspellen: "Wat denk je dat deze tester van de app vindt?" Dan klik ik. De klas let op de cursieve stellingen: die draaien om. Na klik 2 verklaart een leerling waarom.
Klik 1: oneven stellingen (positief): punten = antwoord min 1. Klik 2: even stellingen (negatief, cursief): punten = 5 min antwoord. Waarom omdraaien? Een tester die overal 5 invult, krijgt dan geen hoge score.
Klik 3: tel de punten bij elkaar: 29. Klik 4: maal 2,5, zodat het bereik 0 tot 100 is: 72,5.
Ter vergelijking: een score rond 68 geldt in de literatuur als gemiddeld. Bron: Jeff Sauro (2013), measuringu.com/?p=170, geraadpleegd 2026-12-26. Eén tester zegt weinig, dus ik noem alle scores, het gemiddelde en het aantal testers.
Nog niet in deze stap: waarom 2,5; de spreiding.
-->

---
clicks: 1
---

# Stelling 2 (negatief): een tester antwoordt 5. Hoeveel punten?

<Keuze :opties="['5', '4', '1', '0']" :goed="3" />

<!--
CONTROLE 3 (0:23 tot 0:24). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: D. Even stelling: 5 min antwoord = 0. "Onnodig ingewikkeld" helemaal eens is het slechtste antwoord.
Wie A kiest: neemt het antwoord over. Wie B kiest: antwoord min 1 (oneven regel op een even stelling). Wie C kiest, rekent 5 min 4.
Heeft minder dan 80% het goed, dan laat ik slide 10 klik 2 opnieuw zien en doe ik de even stellingen nog eens.
-->

---
clicks: 9
---

# Het telblad invullen terwijl je kijkt

<SessieSpoor modus="telblad" naam="Daan" :grens="90" :gebeurtenissen="[
  { t: 0, tekst: 'Daan krijgt de taakkaart en leest', soort: 'kaart' },
  { t: 8, tekst: 'Daan legt de kaart neer', soort: 'start' },
  { t: 13, tekst: 'tikt op Menu', soort: 'actie' },
  { t: 21, tekst: 'tikt op Instellingen', soort: 'fout' },
  { t: 27, tekst: 'tikt op Terug', soort: 'terug' },
  { t: 35, tekst: 'tikt op Mijn pas', soort: 'actie' },
  { t: 48, tekst: 'tikt op Nieuwe pas aanvragen', soort: 'actie' },
  { t: 61, tekst: 'tikt op Bevestigen', soort: 'actie' },
  { t: 63, tekst: 'scherm toont: Pas aangevraagd', soort: 'stop' },
]" />

<!--
VOORDOEN, hardop denken (0:24 tot 0:28). Taak: een nieuwe pas aanvragen. Criterium: gelukt binnen 90 seconden. Bij elke klik hoort één gebeurtenis; ik vul het telblad rechts met mijn gedachten.
Klik 1: "Daan krijgt de kaart. De klok loopt nog niet voor mij, ik wacht op de regel: start bij neerleggen."
Klik 2: "Daan legt de kaart neer. Nu start ik: 0:08. Dat schrijf ik op."
Klik 3: "Tik op Menu. Is dat een fout? Het leidt naar het doel, dus nee."
Klik 4: "Tik op Instellingen. Dat leidt niet naar het doel. Fout één. Ik zet een streepje."
Klik 5: "Terug. Dat is herstel, geen fout, volgens onze regel. Ik schrijf wel als opmerking op: hij ging terug."
Klik 6 en 7: "Mijn pas, Nieuwe pas aanvragen: naar het doel."
Klik 8: "Bevestigen. Het scherm is er nog niet, dus ik stop de klok nog niet."
Klik 9: "Het scherm toont: Pas aangevraagd. Nu stop ik: 1:03. Tijd: 63 min 8 is 55 seconden. Binnen 90: gelukt. Fouten: 1."
Ik zeg bij elke klik de regel hardop mee met de klas: start, stop, fout.
-->

---
clicks: 1
---

# Noor: 3 keer Terug, 2 foute knoppen. Hoeveel fouten?

<Keuze :opties="['5', '3', '2', '0']" :goed="2" />

<!--
CONTROLE 4, wij doen (0:28 tot 0:30). Doel 1. Wisbordjes, tegelijk omhoog.
Goed: C. Volgens de regel van slide 6: alleen een foute keuze telt, Terug niet.
Wie A kiest: telt Terug ook, zoals waarnemer A in de ontdekking. Wie B kiest: telt alleen de Terug-tikken. Wie D kiest: telt geen fouten omdat de tester het zelf herstelde.
Vraag door: "Maar Terug zegt toch iets? Waar zet je dat?" (in een opmerking op het telblad; het is een waarneming, geen fout).
-->

---
clicks: 2
---

# Jij doet: schrijf drie meetregels

Taak: zoek een bepaald boek in de kast van de mediatheek.

<v-click>

Schrijf op je wisbordje: wanneer start de klok, wanneer stop je, wat telt als fout.

</v-click>

<v-click>

Start: de tester legt het briefje met de titel neer. Stop: hij heeft het goede boek in zijn hand. Fout: hij pakt een verkeerd boek uit de kast.

</v-click>

<!--
CONTROLE 5, jij doet (0:30 tot 0:33). Werkblad opdracht 1, nog zonder het blad. Klik 1: de klas schrijft zelfstandig, 2 minuten, en op mijn teken gaan de bordjes omhoog. Loopt iemand vast, dan help ik met een vraag ("Wat precies ziet een tweede waarnemer op het moment dat de klok start?"). Klik 2: het voorbeeld.
Ik let op drie dingen: staat het begin op een gebeurtenis (iets wat je ziet), niet op "als de tester begint"? Staat het einde op wat het scherm toont, niet op wat de tester zegt? Is de fout iets wat je ziet, geen gevoel?
Ik ga pas door naar het zelfstandig werken als ongeveer 80% regels heeft die twee waarnemers allebei kunnen toepassen. Anders verbeteren we twee regels samen op het bord.
-->

---

# Vul nu zelf de telbladen in

- Havo: opdracht 2 en 3. Thuis 4.
- Vwo: opdracht 2, 3, 4. Thuis 5.
- Eerst twee minuten alleen, dan samen.
- Vast? Hint. Klaar? Havo 4, vwo 5.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:45). Begin pas als controle 5 goed ging. Anders verbeter ik eerst twee regels klassikaal.
Ik zeg de zes punten: wat (havo opdracht 2 en 3, vwo ook 4), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer, twaalf minuten), hulp (eerst je buur, dan ik), het werk (ik kijk de telbladen mee na; havo maakt opdracht 4 thuis, vwo opdracht 5) en klaar (havo begint aan 4, vwo aan 5; daarna opdracht 6).
Achteraan op het werkblad staan hints per opdracht. Wie vastzit, leest er één tegelijk.
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 2. Ik vraag "Hoe controleer je dat je start en stop uit de regel haalt?".
Havo: opdracht 2 (5 min), 3 (6 min). Vwo: 2 (4 min), 3 (4 min), 4 (3 min). Opstarten en lezen: 1 minuut.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Opdracht 5 (Python) is huiswerk voor vwo; zonder computer schrijf je de functie op papier.
-->

---

# Wat neem je mee uit deze les?

1. Waarom moet je vooraf afspreken wanneer de klok start?
2. Is de nieuwe versie sneller? Wat meet je, en is dat gedrag of een mening?
3. Stelling 1 (positief): antwoord 1. Stelling 2 (negatief): antwoord 1. Hoeveel punten samen?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 (doel 1) anders vinden twee waarnemers een ander getal; een meting is een getal dat iedere waarnemer vindt. 2 (doel 2) de tijd, met een meetregel voor start en stop; dat is gedrag (de tester doet het). 3 (doel 3) 0 + 4 = 4 punten: stelling 1 is antwoord min 1 = 0, stelling 2 is 5 min antwoord = 4. Wie ook zegt dat je het totaal van alle tien maal 2,5 doet, heeft het hele recept.
Na de les noteer ik per vraag het percentage goed en fout. Heeft minder dan 80% vraag 1 goed ("dan is het eerlijker" zonder het twee-waarnemers-idee), dan begin ik O2.3 met de twee waarnemers van slide 3 van O2.2.
-->

---
layout: end
---

# Wat zeggen al die getallen?

Volgende les: van testresultaten naar verbeterpunten

<!--
AFSLUITING (0:49 tot 0:50). Na een echte test heb je vijf telbladen en vijf scores. Welke problemen zitten erachter, en welke verbeter je eerst? Dat is O2.3.
-->
