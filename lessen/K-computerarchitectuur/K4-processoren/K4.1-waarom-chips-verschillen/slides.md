---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "K4.1 Waarom chips van telefoon tot supercomputer verschillen"
info: Informatica havo/vwo, keuzethema K Computerarchitectuur, subdomein K4 Variatie in computerarchitectuur.
layout: cover
---

# Waarom verschillen chips?

Is de snelste chip ook de beste?

<!--
Les K4.1. Vorige les: havo K3.2 (programmeren in machinetaal), vwo K3.3 (lussen en geheugen). Volgende les: havo K4.2 (eindopdracht), vwo K4.3 (snellere processors).
Klaarleggen: wisbordjes en stiften, werkblad K4.1 (één per leerling, met de feitenkaart op de achterkant), exit-tickets.
Woorden uit eerdere lessen: instructie, instructieset, machinetaal (K3); fysieke laag, processor, geheugen (E1); transistor en poort (K2).
-->

---
clicks: 1
---

# Er is geen MAAL. Hoe maak je 3 keer x?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Dat kan niet', 'LAAD x, twee keer TEL x', 'Drie keer BEWAAR', 'SPRING naar MAAL']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit K3.1. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Wat niet op de kaart staat, bouw je uit wat er wel op staat: een keer laden en twee keer erbij tellen.
Wie A kiest, denkt dat de instructieset bepaalt wat een machine kan, terwijl hij alleen bepaalt wat in één instructie kan. Wie C kiest, verwart BEWAAR met rekenen. Wie D kiest, verzint een instructie.
Heeft minder dan 80% het goed, dan laat ik slide 15 van K3.1 nog eens zien (klik voor klik).
Tweede vraag, mondeling, uit E1.5: "Waarom draait een programma voor een telefoon niet zomaar op een pc?" (machinecode hoort bij één soort processor). Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen.
Als brug zeg ik: "Een chipontwerper kan MAAL wel toevoegen. Wat kost dat? En waarom bestaan er dan zoveel verschillende chips?"
-->

---

# Zo hangen de lessen over chips samen

- Vandaag: waarom chips verschillen
- Volgende les havo: zelf iets bouwen en uitleggen
- Vwo eerst: sneller dan één instructie
- Steeds dezelfde vraag: wat kost het?

<!--
OVERZICHT (0:02 tot 0:03). Binnen de drie minuten van de voorkennis. Ik laat in een minuut zien wat dit thema oplevert: vandaag K4.1, daarna voor havo de eindopdracht K4.2. Vwo doet eerst K4.3 en dan K4.2. Ik zeg niet wat de chipkiezer laat zien: dat ontdekken ze zo.
De rode draad: elke keuze voor een chip kost iets anders. Daar beginnen we vandaag mee.
-->

---

# Jij ontwerpt de chip

Een kern is een processor op de chip. Jij kiest kernen en kloksnelheid. Vermogen is energie per seconde, en elk apparaat heeft een maximum. Schrijf eerst je keuze op: opdracht 1.

<!--
ONTDEKKEN (0:03 tot 0:04). Ik lees de regels hardop voor. "Een kern is een processor op de chip. Een chip met vier kernen kan vier dingen tegelijk doen. De kloksnelheid is hoeveel slagen per seconde een kern doet: 2 GHz is twee miljard slagen per seconde. Een instructie kost één of meer slagen. Jij kiest hoeveel kernen en hoe snel. Maar elke chip wordt warm, en een horloge kan veel minder warmte kwijt dan een server. Het apparaat zegt hoeveel vermogen de chip mag gebruiken."
Op het werkblad (opdracht 1) staat een tabel voor drie rondes. Iedereen schrijft zijn eigen keuze eerst op.
-->

---

# Welke chip is het snelst binnen het vermogen?

<ChipKiezer />

<!--
ONTDEKKEN (0:04 tot 0:11). Bedien deze slide in het venster dat de klas ziet. Drie rondes, elk twee minuten. Per ronde schrijft iedereen eerst zijn keuze op het werkblad (kernen en GHz) en voorspelt de uitkomst. Daarna kies ik de waarden van een leerling en laat de uitslag zien, en klik ik op "Toon de beste drie".
Ronde 1: telefoon (5 W), taak goed te verdelen. Beste: 16 kernen op 1 GHz (tijd 15,6). Twee kernen op 2 GHz haalt 27,5. Verrassing: veel langzame kernen winnen.
Ronde 2: telefoon, taak bijna alles na elkaar. Beste: 2 kernen op 2 GHz (47,5). 16 kernen op 1 GHz haalt 90,6. Nu verliest de chip van ronde 1.
Ronde 3: laptop (30 W), taak bijna alles na elkaar. Beste: 1 kern op 4 GHz (25). Wie hier vier kernen koos, heeft kernen die niets te doen hebben.
Waarop de klas let: welke kernen werk hebben en welke wachten, en hoe de tijd verandert als de taak verandert. Na de uitslag legt een leerling in eigen woorden uit waarom de winnaar wint.
Ik zeg niets over de formule; die staat op het werkblad (opdracht 3). Vragen die helpen: "Waarom wint hier de langzame chip?" "Wat doen de andere kernen bij dit werk?" "Welke chip zou je kiezen als je niet weet welk werk komt?"
-->

---
layout: statement
build: words
---

# De beste chip hangt af van <Marker>taak</Marker> en apparaat

<!--
ONTDEKKEN (0:11). De ontdekking in één zin. Er is geen chip die overal wint. Dat is de reden dat er zoveel soorten chips zijn, en dat is vandaag het onderwerp.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een chip kiezen voor een apparaat
- Uitleggen waarom chips meer kernen kregen
- Een voordeel en nadeel van MAAL noemen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Waarom dit ertoe doet: bij elk apparaat dat je koopt of ontwerpt zit een keuze voor een chip. Wie de afwegingen kent, snapt waarom een telefoon dagen op een batterij werkt en een supercomputer miljoenen watts verbruikt.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 controleer ik bij CONTROLE 1, 2 en 4, doel 3 bij CONTROLE 3, doel 2 in het exit-ticket (vraag 1). Alle drie komen terug in het exit-ticket.
-->

---
clicks: 3
---

# Drie vragen bij elke chip

<Stagger :at="1">

- Wat is de grens: energie, warmte, prijs?
- Is het werk te verdelen?
- Welke instructies zijn echt nodig?

</Stagger>

<!--
UITLEG stap 1 (0:13 tot 0:14). Eén nieuw idee: een vaste volgorde om een chip te kiezen. Per klik één vraag, en ik koppel elke vraag aan wat ze net ontdekten.
Klik 1: "De grens eerst. Bij de telefoon was dat 5 watt. Daar begint alles mee."
Klik 2: "Dan het werk: ronde 1 en 2 gaven een andere winnaar. Het werk bepaalt of kernen helpen."
Klik 3: "Dan de instructies: dat komt zo, bij MAAL."
Nog niet: de precieze wet van Amdahl met formules (opdracht 4 gebruikt de formule, zonder bewijs).
-->

---
clicks: 3
---

# Voorbeeld: een slimme deurbel

<div class="deur">
<p v-click><b>Grens:</b> een batterij die maanden meegaat, klein, goedkoop</p>
<p v-click><b>Werk:</b> af en toe een foto, één ding tegelijk</p>
<p v-click><b>Keuze:</b> één of twee kernen, lage klok, weinig instructies</p>
</div>

<style>
.deur p { margin: 14px 0; }
</style>

<!--
VOORDOEN, hardop denken (0:14 tot 0:17). Drie klikken, de drie vragen.
Vóór klik 1 zeg ik: "Ik begin bij de grens. Een deurbel hangt aan een batterij en moet maanden meegaan. Dus energie is het zwaarst. Kloksnelheid kost veel energie, dat zagen we."
Klik 2: "Het werk: een foto maken en versturen. Dat is meestal één ding tegelijk. Dus extra kernen helpen niet, ze kosten alleen energie."
Klik 3: "Dan kies ik één kern of twee, een lage kloksnelheid, en een instructieset die klein blijft. Dit is de afweging, niet een formule."
Ik vraag de klas: "Wat zou ik anders kiezen bij een videodeurbel die live beeld verwerkt?" (meer kernen of een speciale chip voor beeld).
-->

---
clicks: 1
---

# Thermometer op een klein batterijtje. Wat telt het zwaarst?

<Keuze :opties="['Kloksnelheid', 'Aantal kernen', 'Energiegebruik', 'Geheugengrootte']" :goed="2" />

<!--
CONTROLE 1 (0:16 tot 0:17). Doel 1. Wisbordjes, tegelijk omhoog.
Goed: C. De grens is energie; alles anders is daarna een gevolg.
Wie A kiest, denkt dat sneller altijd beter is; sneller kost bij een batterij vooral energie. Wie B kiest, haalt kernen erbij: bij één klein werkje helpen ze niet. Wie D kiest, ziet geheugen als eis; het kost ook energie, maar een thermometer heeft er weinig nodig.
Heeft minder dan 80% het goed, dan laat ik slide 9, klik 1 nog eens zien: de grens eerst.
-->

---
clicks: 8
---

# Elke twee jaar dubbel: hoeveel in 2022?

<Moore />

<!--
UITLEG stap 2a (0:17 tot 0:20). Eén nieuw idee: de technologie levert steeds meer transistors. Vóór de eerste klik: "In 1971 had de eerste microprocessor 2300 transistors. Als het aantal elke twee jaar verdubbelt, hoeveel is het in 2022?" Ik laat twee leerlingen gokken.
Klik 1 tot 8: een chip per klik. Het lichte blokje is wat je krijgt als je elke twee jaar verdubbelt: dat zit er steeds dichtbij. Verdubbelen geeft ongeveer 110 miljard (109 miljard uitgerekend); de echte chip heeft er 80 miljard. Eén streep is tien keer zoveel. Waarop de klas let: hoe dicht het lichte blokje bij de echte chip blijft. Na klik 8 vergelijkt een leerling zijn gok met dat blokje en legt het verschil uit.
"Gordon Moore zag dit in 1965 en zei het in 1975 voor het eerst zo: elke twee jaar. We noemen dat de wet van Moore. Het is geen natuurwet; het is een afspraak die de industrie ruim vijftig jaar heeft waargemaakt." De getallen zijn afgerond (zie Materiaal).
Nog niet: hoe transistors kleiner worden, en of de wet nu afloopt (dat is een mooi onderwerp voor het exit-gesprek, niet voor nu).
-->

---
clicks: 4
---

# Wat kost een dubbele klok?

Hoeveel keer zoveel vermogen vraagt 2 GHz? Schrijf een getal.

<div class="warmte">
<div class="w-rij" :class="{ 'is-aan': $clicks >= 1 }"><span>1 GHz</span><div class="w-baan"><div class="w-vul" style="width: 1.6%"></div></div><b>1</b></div>
<div class="w-rij" :class="{ 'is-aan': $clicks >= 2 }"><span>2 GHz</span><div class="w-baan"><div class="w-vul" style="width: 12.5%"></div></div><b>8</b></div>
<div class="w-rij" :class="{ 'is-aan': $clicks >= 3 }"><span>3 GHz</span><div class="w-baan"><div class="w-vul" style="width: 42%"></div></div><b>27</b></div>
<div class="w-rij" :class="{ 'is-aan': $clicks >= 4 }"><span>4 GHz</span><div class="w-baan"><div class="w-vul" style="width: 100%"></div></div><b>64</b></div>
<p class="w-zin" :class="{ 'is-aan': $clicks >= 4 }">Alle energie wordt warmte. Een chip raakt maar een beperkte hoeveelheid warmte kwijt.</p>
</div>

<style>
.warmte { margin-top: 18px; width: 840px; }
.w-rij { display: grid; grid-template-columns: 90px 1fr 60px; gap: 14px; align-items: center; height: 54px; opacity: 0; transition: opacity 0.4s ease; font-size: 26px; }
.w-rij.is-aan, .w-zin.is-aan { opacity: 1; }
.w-zin { opacity: 0; transition: opacity 0.4s ease; font-size: 24px; margin-top: 14px; }
.w-baan { height: 34px; background: var(--c-sage); border-radius: var(--r-sm); overflow: hidden; }
.w-vul { height: 100%; background: var(--c-forest); border-radius: var(--r-sm); }
</style>

<!--
UITLEG stap 2b (0:20 tot 0:22). Eén nieuw idee: waarom stopte de klok? Vóór de eerste klik vraag ik: "Een kern op 2 GHz in plaats van 1 GHz. Hoeveel keer zoveel vermogen, dus energie per seconde? Schrijf een getal." Dan klik ik. De klas let op de lengte van de balken. Een leerling legt uit waarom een dubbele klok meer dan het dubbele vermogen vraagt. De taak is wel in de helft van de tijd klaar, dus per taak kost het vier keer zoveel energie.
Dit is het model uit de ontdekking: vermogen = 0,25 × kernen × klok tot de derde macht. Dubbele klok geeft acht keer zoveel (2 × 2 × 2), want een snellere chip heeft ook meer spanning nodig. Dat is een vereenvoudiging; de echte formule heeft meer termen, maar de richting klopt.
Alle energie wordt warmte, en een chip kan maar een beperkte hoeveelheid warmte kwijt. Rond 2005 zaten pc-chips op ongeveer 3,5 GHz; daarna steeg de klok veel langzamer (basisklok nog rond 3 à 4 GHz, turbo in 2024 tot 6,2 GHz). Je krijgt nog steeds meer transistors, maar je mag ze niet allemaal harder laten werken. Bron: H. Sutter, "The Free Lunch Is Over", Dr. Dobb's Journal 30(3), maart 2005; Intel, specificaties Core i9-14900KS.
-->

---
layout: statement
build: words
---

# Dus kwamen er <Marker>meer kernen</Marker> in plaats van meer GHz

<!--
UITLEG stap 2c (0:22 tot 0:23). Eén nieuw idee in één zin. Moore gaf transistors, de warmte stopte de klok, dus gebruikten de ontwerpers de extra transistors voor extra kernen. In april 2005 kwamen de eerste pc's met een chip met twee kernen in de winkel. Nu zitten er in een telefoon zes tot tien, in een server tientallen.
Maar zoals ronde 2 liet zien: een kern helpt alleen als er werk is om te verdelen. Daarom bestaat ook de volgende vraag.
-->

---
clicks: 1
---

# Alles na elkaar, dubbel zoveel kernen: wat gebeurt er?

<Keuze :opties="['Twee keer zo snel', 'Half zo snel', 'Het programma crasht', 'Bijna niets']" :goed="3" />

<!--
CONTROLE 2 (0:23 tot 0:25). Doel 1 en 2. Wisbordjes, tegelijk omhoog.
Goed: D. Een programma dat alles na elkaar doet, gebruikt één kern. De andere kernen wachten.
Wie A kiest, denkt dat kernen altijd werk verdelen; ronde 3 liet het tegendeel zien. Wie B kiest, denkt dat meer kernen een tragere chip geven. Wie C kiest, denkt aan een fout; het programma draait gewoon.
Daarna controle 2b, mondeling op het wisbordje: "Zijn acht kernen hetzelfde als één kern met een acht keer zo hoge klok, ja of nee?" Nee: acht kernen zijn acht processors naast elkaar, een hogere klok maakt één kern sneller. Ja betekent dat kern en klok door elkaar lopen.
Heeft minder dan 80% het goed, dan doe ik ronde 3 van de ontdekking opnieuw in de chipkiezer: laptop, bijna alles na elkaar, 1 kern op 4 GHz tegen 8 kernen op 2 GHz (25 tegen 45,6).
-->

---
clicks: 3
---

# Vier keer TEL of één keer MAAL?

<div class="vgl">
<div>

**Chip zonder MAAL**

`LAAD 12`
`TEL 12`
`TEL 12`
`TEL 12`
`TEL 12`
`BEWAAR 13`

</div>
<div v-click>

**Chip met MAAL** (A maal cel 14; daar staat de 5)

`LAAD 12`
`MAAL 14`
`BEWAAR 13`

</div>
<div v-click class="vgl-tekst">

Korter programma, maar een ingewikkelder chip en een langzamere MAAL

</div>
</div>

<style>
.vgl { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 6px; }
.vgl code { display: block; font-size: 24px; }
.vgl-tekst { grid-column: 1 / 3; font-size: 26px; color: var(--c-moss); }
</style>

<!--
UITLEG stap 3 (0:25 tot 0:30). Eén nieuw idee: twee soorten instructiesets. Hier 5 keer x (met de 5 al in cel 14, uit K3.1 opdracht 5), zonder STOP en TOON.
Klik 1 zet de chip met MAAL ernaast: drie instructies in plaats van zes. "Dit is wat vorige les al in vwo-opdracht 5 stond: een extra instructie bespaart regels."
Klik 2: "Maar het kost: de chip heeft een vermenigvuldiger nodig (een stapel optellers, zoals je ze in K2.2 en K2.4 bouwde), en MAAL duurt langer dan TEL. Stel dat MAAL 3 klokslagen kost en TEL één: dan is het programma links 6 slagen en rechts 1 + 3 + 1 = 5. Kost MAAL 5 slagen, dan wint het linkerprogramma. Het hangt af van het getal."
Namen: een instructieset met veel, ingewikkelde instructies heet CISC; een met weinig, simpele instructies heet RISC. Voorbeelden: veel pc's en servers draaien x86, bijna alle telefoons ARM; RISC-V is een open instructieset. Een programma voor de ene instructieset draait niet op de andere (machinecode, E1.5).
Nog niet: pijplijnen (K4.3) en hoe microcode werkt.
-->

---
clicks: 1
---

# Chip B heeft MAAL, chip A niet. Welke zin klopt?

<Keuze :opties="['Programma\'s zijn korter, de chip is ingewikkelder', 'Programma\'s zijn altijd sneller', 'Chip B heeft minder transistors', 'Je kunt er niet meer mee optellen']" :goed="0" />

<!--
CONTROLE 3 (0:29 tot 0:30). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: A. Minder instructies per programma; meer schakelingen in de chip.
Wie B kiest, vergeet dat MAAL langer duurt: korter is niet altijd sneller. Wie C draait het om. Wie D denkt dat een extra instructie een andere wegneemt; niets verdwijnt.
Heeft minder dan 80% het goed, dan zet ik de klokslagen op het bord: 6 tegen 5 (MAAL kost 3) en 6 tegen 7 (MAAL kost 5).
-->

---
clicks: 1
---

# Een supercomputer rekent weermodellen. Welke chips passen?

<Keuze :opties="['Eén snelle kern', 'Heel veel kernen en grafische chips', 'Een chip van een horloge', 'Een chip met alleen veel geheugen']" :goed="1" />

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:30 tot 0:34). Eerst de vraag op het wisbordje. Vul daarna samen de rij van de supercomputer in. Werkblad opdracht 2 (de tabel met apparaten). Ik doe de eerste regel voor (deurbel, zie slide 9), wij doen de supercomputer samen, en ik help met een vraag, niet met het antwoord ("Wat weet je nu al?"): grens (stroom en koeling, miljoenen watts), werk (extreem goed te verdelen: veel cellen van de atmosfeer), keuze (heel veel kernen, vaak grafische chips). Jij doet de overige drie regels zelf.
Goed (slide, wisbordje): B. Wie A kiest, kiest voor een taak die niet te verdelen is. Wie C kiest, neemt de grens van een horloge. Wie D vergeet dat rekenen ook kernen vraagt.
Heeft minder dan 80% het goed, dan loop ik de drie vragen van slide 8 hardop door met de supercomputer, regel voor regel.
-->

---

# Werk nu zelf verder

- Havo: 2, 3a en 3b
- Vwo: 3a, 3b, 4 en 5
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik

Klaar? 6, dan 7. Thuis havo: 3c en 6. Thuis vwo: 2, 3c en 6.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:45). Begin pas als controle 3 en 4 goed gingen. Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6, daarna 7).
Wie bij controle 3 of 4 een fout had, werkt de eerste minuten met mij aan opdracht 2, de makkelijkste. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag bij opdracht 2 en 3 "Welke van de drie vragen gebruik je nu?" en bij 4 en 5 "Hoe controleer je dat?".
Richttijd, opstarten meegeteld: havo opdracht 2 (de rest van de tabel, 4 minuten) en 3a en 3b (rekenen met het model, rij A staat erbij, 6 minuten). Vwo: opdracht 3a en 3b (4 minuten), 4 (4 minuten) en 5 (3 minuten). Opdracht 3c en wat niet af is, wordt huiswerk. Alles op papier; rekenmachine mag.
Huiswerk: havo opdracht 3c en 6, vwo 2, 3c en 6, plus wat niet af is (samen 15 tot 20 minuten).
-->

---

# Wat neem je mee uit deze les?

1. Waarom meer kernen in plaats van meer GHz?
2. Noem een taak voor veel kernen en één voor één kern
3. Noem een voordeel en een nadeel van `MAAL`
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. Moore gaf steeds meer transistors, maar een hogere klok kost veel meer energie en dus warmte; dus gebruikten de ontwerpers de extra transistors voor extra kernen (doel 2). 2. Voor veel kernen: weerberekening, beeld bewerken, veel gebruikers tegelijk; voor één kern: een lange rij rekenstappen die op elkaar bouwen (doel 1). 3. Voordeel: kortere programma's. Nadeel: ingewikkelder chip, meer transistors, MAAL duurt langer (doel 3).
Vraag 1 gaat over doel 2, vraag 2 over doel 1 (de taak bepaalt of kernen helpen), vraag 3 over doel 3. Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 1 of 2 goed, dan begin ik de volgende les met een wisbordvraag over de drie vragen bij één nieuw apparaat; heeft minder dan 80% vraag 3 goed, dan zet ik de klokslagen van MAAL nog eens op het bord.
-->

---
layout: end
---

# Nu bouw je zelf iets

Havo: volgende les de eindopdracht. Vwo: eerst sneller dan één instructie.

<!--
AFSLUITING (0:49). Vooruitblik op K4.2: de eindopdracht van het thema (vwo doet eerst K4.3). Kies een schakeling of een machinetaalprogramma, bouw het, test het, en leg uit welke afweging je maakte (zoals vandaag: grens, werk, instructies).
-->
