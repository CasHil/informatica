---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "K4.2 Eindopdracht: een schakeling of machinetaalprogramma maken"
info: Informatica havo/vwo, keuzethema K Computerarchitectuur, subdomein K4 Variatie in computerarchitectuur.
layout: cover
---

# Eindopdracht computerarchitectuur

Het werkt. Maar hoe bewijs je dat?

<!--
Les K4.2. Vorige les: havo K4.1 (waarom chips verschillen), vwo K4.3 (snellere processors). Dit is de laatste les van het thema Computerarchitectuur.
Klaarleggen: wisbordjes en stiften, per tweetal een kladblaadje, werkblad K4.2 (één per leerling, met planblad en beoordeling, uitdelen op slide 5), machine.py (voor de machinetaalopdrachten, op de plek waar leerlingen het kunnen ophalen), exit-tickets.
De les is een startles van 50 minuten. Het meeste werk gebeurt thuis: ongeveer 2 uur (havo) of ruim 3 uur (vwo). Hoe zwaar het cijfer meetelt voor het schoolexamen staat in het PTA van de school.
-->

---
clicks: 1
---

# 910 op het scherm, 8 verwacht. Wat doe je eerst?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Het programma opnieuw schrijven', 'Met de hand uitvoeren, kijken waar A afwijkt', 'De machine verdenken', 'Een STOP toevoegen']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit K3.2. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Je voert uit wat er staat en kijkt waar A voor het eerst iets anders is dan je verwachtte.
Wie A kiest, begint opnieuw zonder te weten wat er misging; de fout kan terugkomen. Wie C kiest, geeft de machine de schuld; die deed precies wat er stond. Wie D kiest, raadt.
Heeft minder dan 80% het goed, dan laat ik slide 13 van K3.2 nog eens zien (het hekje dat ontbrak).
Tweede vraag, mondeling, uit K2.1: "Wanneer is de uitgang van een AND-poort 1?" (alleen als beide ingangen 1 zijn). Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen.
Als brug zeg ik: "Vandaag begint je eindopdracht. Het gaat er niet alleen om dat je ontwerp werkt, maar ook dat je kunt laten zien dat het werkt."
-->

---
clicks: 0
---

# Welke verantwoording kun je controleren?

<div class="twee">
<div>

**Verantwoording 1**

"Mijn schakeling werkt. Ik heb hem getest. Het was moeilijk, maar leuk."

</div>
<div>

**Verantwoording 2**

"Versie 1 heeft 5 poorten, versie 2 heeft 4, even diep. Voor een chip kies ik versie 2: minder poorten kost minder energie."

</div>
</div>

Schrijf met je buur op: wat kun je controleren? Welke krijgt het hoogste cijfer?

<style>
.twee { display: grid; grid-template-columns: 1fr 1fr; gap: 36px; margin-top: 12px; font-size: 26px; line-height: 1.35; }
</style>

<!--
ONTDEKKEN (0:03 tot 0:08). Dit is werkblad opdracht 1, maar op een kladblaadje: het werkblad deel ik pas op slide 5 uit. In tweetallen, vier minuten. Dezelfde schakeling, twee verantwoordingen (1 en 2). De klas schrijft per verantwoording op: wat kan een lezer hierin controleren, en wat niet? En: welke zou je een hoger cijfer geven, en waarom?
Ik zeg niets over een beoordelingsmodel. Ik loop rond en luister naar wat leerlingen noemen: "2 heeft getallen", "2 zegt waarom", "1 zegt alleen dat het werkt".
Vragen die helpen: "Wat moet ik doen om 1 te geloven?" "Wat weet je na 2 dat je na 1 niet weet?"
-->

---
layout: statement
build: words
---

# Een goede verantwoording heeft <Marker>getallen</Marker>, een keuze en een reden

<!--
ONTDEKKEN (0:08 tot 0:10). Een leerling zegt wat hij ontdekte; dan komt de zin. Drie dingen die 2 had en 1 niet: getallen (5 en 4 poorten), een keuze (versie 2) en een reden (minder energie). Dit zijn de dingen waarop je beoordeeld wordt, dus nu krijg je het model.
Het sluit aan bij K4.1: drie vragen (grens, werk, instructies). Vandaag pas je ze toe op je eigen ontwerp. Ik zeg erbij: dezelfde drie vragen van K4.1 komen terug in je verantwoording.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Zeggen waarop je beoordeeld wordt
- Een opdracht kiezen en een plan maken
- Vooraf opschrijven wat je gaat testen

</Stagger>

<!--
DOELEN (0:10 tot 0:11). Nu deel ik het werkblad uit. Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria. Waarom dit ertoe doet: wie vooraf weet waarop hij wordt beoordeeld en wat hij gaat testen, bouwt anders en beter. En wie een plan heeft, haalt de deadline.
Doel 1 controleer ik bij CONTROLE 2, doel 2 bij CONTROLE 4 (opdracht kiezen, plan), doel 3 bij CONTROLE 1 en 3. Alle drie komen terug in het exit-ticket.
-->

---
layout: default
class: cols-2-slide
---

# Twee soorten opdrachten

<div class="cols-2">
<div>

**Schakeling**

- A1 Meerderheid van drie
- A2 Twee getallen vergelijken
- A3 Twee getallen optellen

</div>
<div>

**Machinetaal**

- B1 Kassa met drie producten
- B2 Vijf cellen omkeren
- B3 Minuten naar seconden

</div>
</div>

Kies er straks één. Havo: nummer 1 of 2. Vwo: 2 of 3.

<!--
UITLEG stap 1 (0:11 tot 0:14). Eén nieuw idee: je kiest één van de twee kanten, en je bouwt twee versies van hetzelfde ontwerp om ze te vergelijken.
Schakeling: je bouwt hem met de poorten van K2 (AND, OR, NOT, XOR), schrijft de waarheidstabel (K1) en controleert met een Python-functie die alle rijen nagaat. Machinetaal: je schrijft een programma voor de oefenmachine van K3, test met machine.py en houdt een spoortabel bij.
Havo kiest uit de eerste twee van elke kolom; vwo kiest uit de laatste twee van elke kolom en doet een extra uitbreiding (zie het werkblad). Een eigen idee mag, met mijn goedkeuring vóór mijlpaal 1.
De volledige opdrachten staan op het werkblad (het opdrachtmenu).
-->

---
clicks: 1
---

# 4 ingangen: hoeveel rijen heeft de tabel?

<Keuze :opties="['8', '12', '16', '4']" :goed="2" />

<!--
CONTROLE 1 (0:13 tot 0:14). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: C. Elke ingang kan 0 of 1 zijn: 2 × 2 × 2 × 2 = 16. Dus 16 tests: alle rijen, geen keuze.
Wie A kiest, rekent met 3 ingangen. Wie B kiest, telt 4 × 3. Wie D telt de ingangen in plaats van de combinaties.
Heeft minder dan 80% het goed, dan tellen we de rijen bij 1, 2 en 3 ingangen: 2, 4, 8. Elke ingang erbij verdubbelt het aantal.
Voor machinetaal: er is geen vaste tabel; je kiest zelf testwaarden, met minstens een randgeval (bijvoorbeeld 0).
-->

---
clicks: 4
---

# Zeven onderdelen, honderd punten

<div class="weging">
<div class="wg-rij"><span>Plan</span><div class="wg-baan"><div class="wg-vul" style="width: 60%"></div></div><b>15</b></div>
<div class="wg-rij"><span>Het ontwerp werkt</span><div class="wg-baan"><div class="wg-vul" style="width: 100%"></div></div><b>25</b></div>
<div class="wg-rij"><span>Tests</span><div class="wg-baan"><div class="wg-vul" style="width: 60%"></div></div><b>15</b></div>
<div v-click class="wg-rij"><span>Uitleg van de werking</span><div class="wg-baan"><div class="wg-vul" style="width: 40%"></div></div><b>10</b></div>
<div v-click class="wg-rij"><span>Twee versies vergeleken</span><div class="wg-baan"><div class="wg-vul" style="width: 60%"></div></div><b>15</b></div>
<div v-click class="wg-rij"><span>Apparaat en grens</span><div class="wg-baan"><div class="wg-vul" style="width: 40%"></div></div><b>10</b></div>
<div v-click class="wg-rij"><span>Gesprek</span><div class="wg-baan"><div class="wg-vul" style="width: 40%"></div></div><b>10</b></div>
</div>

<style>
.weging { margin-top: 8px; width: 860px; }
.wg-rij { display: grid; grid-template-columns: 290px 1fr 50px; gap: 14px; align-items: center; height: 46px; font-size: 24px; }
.wg-baan { height: 28px; background: var(--c-sage); border-radius: var(--r-sm); overflow: hidden; }
.wg-vul { height: 100%; background: var(--c-forest); border-radius: var(--r-sm); }
</style>

<!--
UITLEG stap 2 (0:15 tot 0:20). Eén nieuw idee: hoe je wordt beoordeeld. Het model staat op het werkblad; vandaag alleen de zeven onderdelen en hun gewicht.
De eerste drie staan er meteen: bouwen en testen is 55 van de 100 punten. Het plan telt mee: wie zijn plan niet maakt, loopt al 15 punten mis.
Klik 1 tot 4: de vier onderdelen waarmee je laat zien wat je gebouwd hebt: uitleg van de werking (10), twee versies vergeleken (15), apparaat en grens (10), gesprek (10). Dit zijn de drie dingen uit slide 4: getallen, een keuze, een reden.
Elk onderdeel krijgt een niveau van 0 tot en met 3. Niveau 2 is wat ik van iedereen verwacht. Cijfer = 1 + 9 × (punten : 100). Alles op niveau 2 is een 7,0.
Eigen werk: hulp vragen om te begrijpen mag altijd; code of tekst van een ander of van een AI-hulp neem je niet over. In het gesprek leg je uit wat je hebt gebouwd: wie dat kan, heeft het zelf gemaakt. Zie het werkblad.
-->

---
clicks: 1
---

# Welk onderdeel telt het zwaarst?

<Keuze :opties="['Het plan', 'Het ontwerp werkt', 'De verantwoording', 'Het gesprek']" :goed="1" />

<!--
CONTROLE 2 (0:19 tot 0:20). Doel 1. Wisbordjes, tegelijk omhoog.
Goed: B (25 punten). Een werkend ontwerp is het zwaarste onderdeel.
Wie A kiest, overschat het plan (15). Wie C kiest, denkt dat schrijven het zwaarst telt; de verantwoording is verdeeld over vergelijking (15) en apparaat (10). Wie D telt het gesprek (10) te zwaar.
Ik vraag door: "En wat is samen zwaarder: bouwen en testen, of verantwoorden?" (bouwen en testen: 55; vier andere onderdelen: 45).
Heeft minder dan 80% het goed, dan laat ik slide 8 nog eens zien en noem ik de punten hardop.
-->

---
clicks: 8
---

# Test elke rij: de meerderheid van drie

<Meerderheid />

Voorspel bij elke rij de uitgang.

<!--
VOORDOEN, hardop denken (0:20 tot 0:25). Eén klik per rij van de waarheidstabel. Vóór klik 1 zeg ik wat ik ga doen en laat ik de klas de uitkomst raden. Waarop de klas let: welke AND-poort 1 geeft. Na klik 4 legt een leerling uit waarom de uitgang 1 is.
Vóór klik 1 zeg ik: "Dit is mijn ontwerp, versie 1: drie AND-poorten en twee OR-poorten, vijf poorten. De uitgang moet 1 zijn als minstens twee van de drie ingangen 1 zijn. Dat is mijn specificatie. Voordat ik de schakeling bouwde, schreef ik de tabel op: uitgang 1 bij 011, 101, 110 en 111, anders 0. De schakeling controleer ik tegen die tabel, rij voor rij."
Klik 1 (000): "Geen ingang is 1. Alle AND-poorten geven 0, uitgang 0. Klopt." Klik 2 (001): "Eén ingang 1. Geen enkele AND heeft twee enen, uitgang 0. Klopt." Klik 3 (010): idem, 0. Klik 4 (011): "B en C zijn 1. De AND van B en C geeft 1, de OR-poorten geven 1: uitgang 1. Klopt met mijn tabel." Klik 5 (100): 0. Klik 6 (101): 1 via AND van a en c. Klik 7 (110): 1 via AND van a en b. Klik 8 (111): "Alle drie 1: alle AND-poorten geven 1, uitgang 1."
Ik zeg: "Acht rijen, acht keer klopt het. Met drie ingangen kan ik álle rijen testen, dus ik weet dat het klopt." Daarna: "Versie 2 heeft vier poorten: (A AND B) OR (C AND (A OR B)). Dezelfde tabel, andere schakeling. Dat zet ik in mijn vergelijking: 5 tegen 4 poorten. Diepte is een nieuw woord: het grootste aantal poorten dat een signaal achter elkaar passeert. Versie 1: AND, OR, OR, dus drie. Versie 2: OR, AND, OR, ook drie."
Dezelfde aanpak bij machinetaal: eerst de uitkomsten vooraf, dan uitvoeren. Ik loop dan het programma regel voor regel na en noem de waarde van A na elke instructie hardop.
-->

---

# Zo ziet mijn plan eruit

| | Mijn plan |
| --- | --- |
| Opdracht | A1, meerderheid van drie |
| Test vooraf | 8 rijen, uitgang 1 bij 011, 101, 110, 111 |
| Twee versies | 5 poorten, 4 poorten |
| Uren thuis | 2: bouwen 1, tests en vergelijking 0,5, tekst 0,5 |

<!--
VOORDOEN (0:25 tot 0:26). Het planblad voor mijlpaal 1, ingevuld voor mijn voorbeeld. Vier regels: opdracht, wat ik vooraf opschrijf om te testen, welke twee versies ik vergelijk, en hoeveel uur ik thuis nodig heb.
"Ik begin met de test, niet met het bouwen. Dan weet ik wanneer ik klaar ben. En ik plan twee versies, want dat is de vergelijking, en dat is 15 punten."
Voor machinetaal ziet dezelfde regel er zo uit: opdracht B1 (kassa), test vooraf: bij 1, 1, 1 komt 9, bij 0, 0, 0 komt 0, bij 2, 3, 4 komt 25; twee versies: een programma met 12 instructies en een met 10 instructies en een tijdelijke cel; uren: 2.
Voordat je mijlpaal 1 haalt, moeten die vier regels erin staan.
-->

---
clicks: 1
---

# Welke testwaarden kies je voor 5 keer x?

<Keuze :opties="['5, 5, 5', '1, 2, 3', '100, 200', '0, 1, 5, 20']" :goed="3" />

<!--
CONTROLE 3 (0:26 tot 0:27). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: D. Een randgeval (0), een kleine waarde (1), een gewone (5) en een groter getal (20), met uitkomsten die je vooraf zelf uitrekent: 0, 5, 25, 100.
Wie A kiest, test steeds hetzelfde: een fout in de vermenigvuldiging zie je niet. Wie B kiest, test alleen kleine getallen en heeft het randgeval 0 niet. Wie C kiest, test alleen grote getallen en heeft geen randgevallen.
Ik herinner aan D2.3: gewoon geval, randgeval, ongeldig. Hier is 0 het randgeval; een getal groter dan 9999 past niet in A, dat is een ongeldig geval dat je niet hoeft te testen.
Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld, nu voor 3 × x + 2 (testwaarden 0, 1, 5).
-->

---
clicks: 1
---

# Schrijf op je wisbordje: opdracht en eerste test

Welke opdracht kies je?

Welke ingangen of welke waarde test je eerst, en wat verwacht je?

<p v-click>Voorbeeld A1: ingangen 1, 0, 1, uitgang 1. Voorbeeld B1: 2, 3, 4, scherm 25.</p>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:27 tot 0:30). Wij doen: iedereen schrijft opdracht en eerste test met verwachte uitkomst op het wisbordje en houdt het omhoog. Ik help met een vraag, niet met het antwoord ("Wat weet je nu al?"). Ik loop langs de bordjes en vraag bij elke twijfel: "Hoe weet je dat de uitkomst klopt, voordat je het uitvoert?"
Goed: een keuze plus een testwaarde (of ingangscombinatie) waarbij de verwachte uitkomst vooraf is uitgerekend. Fout: een testwaarde zonder verwachte uitkomst, of een uitkomst die uit het programma komt.
Dan klik ik en komt het voorbeeld.
Wie nog geen keuze heeft, kiest de eerste van zijn kolom: A1 of B1. Overstappen kan tot mijlpaal 2.
-->

---

# Vier mijlpalen, twee of ruim drie uur

| Mijlpaal | Wat | Wanneer |
| --- | --- | --- |
| 1 | Plan afgetekend | in de les |
| 2 | Ontwerp werkt, tests staan | datum op het werkblad |
| 3 | Alles ingeleverd | datum op het werkblad |
| 4 | Gesprek van 5 minuten | datum op het werkblad |

Schrijf de drie data op je werkblad.

<!--
BEGELEIDE INOEFENING (0:30 tot 0:33). De planning. Havo ongeveer 2 uur thuis, vwo ruim 3 uur. Kies vooraf drie data, bijvoorbeeld één, twee en drie weken na deze les. Ik vul met de klas de data in voor mijlpaal 2, 3 en 4, in de agenda van de klas (de school bepaalt de data, dus ze staan er nog niet).
"Plan terug vanaf de inleverdatum. Mijlpaal 2 is het halve werk: wie dan nog niets heeft, haalt mijlpaal 3 niet." Havo-advies: ontwerp 50 minuten, tests 20, vergelijking 20, verantwoording 25, controle 5 (samen 120). Vwo: ontwerp 70, tests 30, vergelijking 35, uitbreiding 25, verantwoording 30, controle 5 (samen 195, ruim drie uur).
Mijlpaal 4: een gesprek van 5 minuten: ik wijs twee dingen in je werk aan en vraag je uit te leggen wat het doet en wat er gebeurt als het verandert.
-->

---

# Nu jij: maak je plan af

- Planblad, test vooraf, begin van versie 1
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik
- Plan af? Je buur loopt de vier regels na
- Klaar? Doe opdracht 2

Thuis: bouwen, testen, vergelijken, uitleggen. Havo 2 uur, vwo ruim 3.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:45). Begin pas als controle 3 en 4 goed gingen. Ik zeg de zes punten: wat (planblad, test vooraf, begin), hoe (alleen of in een tweetal, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (buur, dan ik), het werk (ik teken mijlpaal 1 af; wat niet af is, maak je thuis) en klaar (opdracht 2 op het werkblad). Ik zeg: begin bij de test, niet bij de bouw. Wie bij controle 3 of 4 onder de 80% zat, werkt eerst met mij aan A1 of B1 en de eerste test. Ik loop de klas rond en teken mijlpaal 1 af bij elk plan met de vier regels: opdracht, test vooraf met verwachte uitkomsten, twee versies, uren. De buur loopt die regels eerst na. Bij A2 en A3 zijn 8 goede rijen genoeg voor de paraaf, bij kant B 3 testwaarden; de rest staat er vóór mijlpaal 2. Wie om 0:45 geen paraaf heeft, levert het planblad in en krijgt het de volgende les terug.
Richttijd: planblad 4 minuten; test vooraf (waarheidstabel of testwaarden met uitkomsten) 4 minuten; eerste ontwerp beginnen 4 minuten. Wie klaar is, bouwt verder of doet opdracht 2 (extra).
Vragen die ik stel: "Hoe weet je dat de uitkomst klopt?" "Wat is je tweede versie, en wat verandert daarin?" "Past dit in je uren?"
Thuis: zie het werkblad. Geen computer nodig in de les; thuis is Python nodig voor de controle (schakeling) of machine.py (machinetaal).
-->

---

# Wat neem je mee uit deze les?

1. Welke opdracht kies je, en waarom die?
2. Je eerste test: invoer en verwachte uitkomst
3. Wanneer is mijlpaal 2? Hoeveel uur plan je thuis?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur. Elke vraag hoort bij een doel: 1 en 3 bij doel 2 (kiezen en plannen), 2 bij doel 3 (vooraf opschrijven wat je test). Doel 1 (waarop je beoordeeld wordt) is gecontroleerd bij controle 2 en komt terug in de verantwoording.
Goed bij 2: een invoer met een uitkomst die niet uit het ontwerp komt, bijvoorbeeld "ingangen 1, 1, 0, uitgang 1" of "2, 3, 4, scherm 25".
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 2 goed, dan begin ik de volgende ontmoeting met controle 3 (testwaarden voor 5 × x). Ik lees de briefjes na de les. Wie geen mijlpaal 2 weet, krijgt een mail of een herinnering; wie vraag 2 niet kan beantwoorden, praat ik bij in de eerste minuut van de volgende ontmoeting.
-->

---
layout: end
---

# Van poort tot supercomputer

Het slot van het thema Computerarchitectuur

<!--
AFSLUITING (0:49). Terugblik in één adem: waar of onwaar met poorten (K1), schakelingen die rekenen en onthouden (K2), instructies die de processor volgt (K3), en waarom er zoveel soorten chips zijn (K4). Wat je nu bouwt, gebruikt alle vier.
Dit is de laatste les van het thema. De eindopdracht levert een cijfer op volgens het model op het werkblad.
-->
