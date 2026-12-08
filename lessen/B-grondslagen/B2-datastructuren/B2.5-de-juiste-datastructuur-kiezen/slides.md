---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B2.5 De juiste datastructuur kiezen"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B2 Datastructuren.
layout: cover
transition: slide-left
---

# Welke structuur kies je?

Datastructuren vergelijken

<!--
Les B2.5. Vorige les: B2.4 Grafen. Volgende les: B2.6 de hashtabel (alleen vwo); havo gaat verder met B3.1.
Klaarleggen: wisbordjes en stiften, werkblad B2.5 (één per leerling), exit-tickets.
Bedien de interactieve slides in het venster dat de klas ziet.
-->

---
clicks: 1
---

# Wat kosten zoeken en namen[500] bij 10 000 namen?

Tel de stappen, in het ergste geval.

<Keuze :opties="['1 en 10&nbsp;000', '10&nbsp;000 en 1', '10&nbsp;000 en 500', '5000 en 1']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B1.2 en D1.13.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed: B. Zoeken op naam loopt de hele lijst af (hoogstens 10 000). Een index opvragen is één stap: de computer weet waar vakje 500 ligt.
Wie A kiest, draait de twee om. Wie C kiest, denkt dat je naar plek 500 moet lopen. Wie D kiest, rekent met het gemiddelde in plaats van het ergste geval.
Vervolgvraag mondeling: "En als het een keten was?" Dan kost index 500 echt 501 stappen: je bekijkt alle knopen van de kop tot en met die met index 500 (B2.1).
Ophaalvraag uit een eerdere unit, mondeling: "Een gesorteerde lijst van 1000 getallen: hoeveel vergelijkingen heeft binair zoeken (B1.3) hoogstens nodig?" (tien). Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het antwoord herhalen.
-->

---
clicks: 4
---

# Wat kost het bij 10 000 elementen?

<Kostentabel />

<!--
VOORKENNIS 2 (0:03 tot 0:07). De tabel van B2.1, nu bij 10 000 in plaats van 1000, met de dictionary erbij. Eerst voorspellen: iedereen schrijft per rij de drie getallen op het wisbordje, daarna klik ik.
Telregels van B2.1: een vakje of knoop bekijken is een stap, een element verplaatsen is een stap, een knoop maken of een wijzer aanpassen is een stap.
Verbinding: dit is de tabel van B2.1, nu bij 10 000 en met de dictionary erbij.
Rij 1: zoeken op naam. Lijst en keten lopen in het ergste geval alles langs: 10 000. Een dictionary vindt een sleutel in één stap. Dat is het gewone geval; hoe dat kan, komt in B2.6 aan bod (alleen vwo). Havo neemt het aan, zoals in D1.16.
Rij 2: opvragen op index. Lijst 1: de vakjes liggen naast elkaar. Keten: van de kop langs de knopen; voor de laatste knoop 10 000. Dictionary: kan niet, er is geen index, alleen sleutels.
Rij 3: toevoegen als de plek niet uitmaakt. Lijst: append, 1. Keten: voorin, een nieuwe knoop en de kop aanpassen, 2. Dictionary 1. Deze bewerking beslist bijna nooit de keuze.
Rij 4: voorin invoegen. Lijst: 10 000 opschuiven en 1 neerzetten, 10 001. Keten: 2. Dictionary: kan niet, geen voorkant.
"Kan niet" is geen groot getal: de structuur heeft de bewerking niet en valt dan af. We tellen stappen, geen seconden, en doen alsof er steeds 10 000 elementen zijn.
-->

---
clicks: 1
---

# Duel 1: welke structuur wint?

<Duel :scenario="0" />

<!--
ONTDEKKEN (0:07 tot 0:09). Eerst voorspellen. Laat de klas een hand opsteken bij de structuur met de minste stappen. Tel de handen en noteer ze op het bord.
Daarna klikken: dictionary, 1010 stappen. De lijst 10 000 010 en de keten 10 000 020: bijna tienduizend keer zoveel.
Ik zeg waarop de klas moet letten: welke bewerking de meeste stappen kost.
Vraag: "Welke bewerking beslist? Het toevoegen of het zoeken?" Zoeken: 1000 × 10 000 is tien miljoen, toevoegen is 10. Een leerling verklaart waarom de dictionary wint.
-->

---
clicks: 1
---

# Duel 2: nu een andere klus

<Duel :scenario="1" />

<!--
ONTDEKKEN (0:09 tot 0:11). Dezelfde werkwijze: handen, tellen, dan klikken.
De lijst wint met 5010 stappen. De dictionary kan het niet: je vraagt nummer 7 van de afspeellijst op, en een dictionary heeft geen index. De keten is bijna 10 000 keer zo traag.
Dit is dezelfde dictionary die net won. Ik laat dat even bezinken: de beste structuur van duel 1 valt hier af.
Ik zeg waarop de klas moet letten: welke bewerking de dictionary hier niet heeft. Een leerling verklaart waarom de lijst wint.
-->

---
clicks: 1
---

# Duel 3: en nu?

<Duel :scenario="2" />

<!--
ONTDEKKEN (0:11 tot 0:14). Dezelfde werkwijze. De klus: het overzicht "laatst geopend", het nieuwste bestand komt steeds voorin. Nu wint de keten, met 20 000 stappen, tegen ruim 100 miljoen voor de lijst.
Ik zeg waarop de klas moet letten: waar de lijst veel stappen voor nodig heeft. Een leerling verklaart waarom de keten hier wint.
Er is nu een derde winnaar in drie duels. Ik vraag: "Welke structuur is de beste?" De klas zegt zelf dat die niet bestaat; het hangt af van wat je het vaakst doet.
Zegt een leerling: "Zet het nieuwste dan achteraan met append en lees van achteren naar voren"? Geef die leerling gelijk: zo doet een programmeur het, en dan is de dure bewerking weg. Het duel telt de bewerking voorin invoegen zoals B2.1 die telde. Slim kiezen wat je bewaart en waar je het bewaart, is precies het onderwerp van vandaag.
-->

---
layout: statement
build: words
---

# Wat je het vaakst doet, <Marker>beslist</Marker> de keuze

<!--
ONTDEKKEN (0:14 tot 0:15). De ontdekking in één zin. Nu krijgt de werkwijze een naam: kiezen op de bewerking die je het vaakst doet.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Het totaal aantal stappen uitrekenen
- Eerst de vorm bekijken, dan kiezen
- Je keuze onderbouwen met tellen of elegantie

</Stagger>

<!--
DOELEN (0:15 tot 0:16). Bewust na de duels: de klas heeft zelf gezien dat er geen beste structuur is.
Per doel noem ik het werkwoord en hoe je het laat zien (het criterium): ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: elke app, elk spel en elke database kiest een structuur. Een verkeerde keuze maakt het programma traag of de code ingewikkeld. Dit is ook de vraag bij het kiezen van een representatie (C3).
Wat er niet bij komt: geheugengebruik, en hoe een dictionary van binnen werkt (dat is B2.6, alleen vwo).
-->

---
clicks: 1
---

# Kijk eerst naar de vorm van de gegevens

<Vormen />

<!--
UITLEG stap 1 (0:16 tot 0:19). Eén nieuw idee: de vorm van de gegevens geeft een eerste keuze.
Vóór de klik: de klas schrijft bij elk plaatje de structuur op (zes woorden op het wisbordje). Alle zes kennen ze al: lijst en dictionary uit D1, stapel en wachtrij uit B2.2, boom uit B2.3, graaf uit B1.9 en B2.4. Dan klik 1: de namen.
Bij de boom: in B2.3 was de boom een zoekboom, met hoogstens twee kinderen per knoop. Ik zeg hier uitdrukkelijk: elke hiërarchie is een boom, ook met meer kinderen per knoop. Een map bevat mappen, die weer mappen bevatten.
Ik zeg erbij: bij dezelfde vorm kunnen twee structuren passen (een rij dingen in volgorde kan een lijst of een keten zijn). Dan kijk je naar wat je het vaakst doet: dat is stap 2.
Een keuze noemen we elegant als hij bij de vorm past: de code is kort en er is weinig kans op fouten. Dat komt terug op slide 13.
-->

---
clicks: 1
---

# Welke structuur past bij een boek met hoofdstukken en paragrafen?

<Keuze :opties="['Lijst', 'Dictionary', 'Boom', 'Wachtrij']" :goed="2" />

<!--
CONTROLE 1 (0:19 tot 0:20). Wisbordjes, tegelijk omhoog. Doel 2.
Goed: C. Een boek bevat hoofdstukken, een hoofdstuk bevat paragrafen, een paragraaf subparagrafen: een hiërarchie, dus een boom. Het boek is de wortel.
Wie A kiest, ziet alleen de volgorde van de bladzijden en mist dat een hoofdstuk paragrafen bevat. Wie B kiest, denkt aan de titels, terwijl de vorm van de gegevens de hiërarchie is. Wie D kiest, verwart de vorm met de volgorde waarin je leest.
Minder dan 80% goed: terug naar slide 9 en bij elk plaatje de zin hardop zeggen.
-->

---
clicks: 4
---

# Tel de stappen van jouw mix

<Duel :scenario="3" :rekenen="true" />

<!--
UITLEG stap 2 en VOORDOEN (0:20 tot 0:24). Eén nieuw idee: stappen per bewerking vermenigvuldigen met het aantal keer, optellen, vergelijken.
De klus: een nieuwsfeed met de nieuwste bovenaan. 1000 keer voorin invoegen, 200 keer een bericht opvragen op index. Ik zeg steeds dezelfde drie zinnen: "Welke bewerking, en hoe vaak?" "Wat kost één keer?" "Keer het aantal, dan optellen."
Klik 1: "Voorin invoegen, 1000 keer. Bij de lijst schuift alles op en zet ik de nieuwe neer: 10 001 stappen per keer, keer 1000 is 10 001 000. Bij de keten een nieuwe knoop en de kop: 2 stappen, keer 1000 is 2000. Een dictionary heeft geen voorkant: kan niet."
Klik 2: "Opvragen op index, 200 keer. De lijst springt er direct heen: 200 stappen. De keten loopt langs de knopen, hoogstens 10 000: 200 keer 10 000 is 2 000 000."
Klik 3: "Optellen. Lijst: 10 001 000 plus 200 is 10 001 200. Keten: 2000 plus 2 000 000 is 2 002 000."
Klik 4: "Wie heeft het minste? De keten, maar het verschil is kleiner: vijf keer zo weinig. Elke structuur wint één bewerking en verliest de andere. De dictionary valt af, want hij kan geen van de twee bewerkingen."
Ik zeg erbij: met 2000 keer opvragen in plaats van 200 kost de keten 20 002 000 en wint de lijst. Daarom tel je en gok je niet.
-->

---
clicks: 1
---

# 300 keer voorin invoegen, 30 keer opvragen op index

Bij 10 000 elementen. Welke structuur wint, met hoeveel stappen?

<Keuze :opties="['Lijst, 3&nbsp;000&nbsp;330', 'Keten, 3&nbsp;000&nbsp;330', 'Lijst, 300&nbsp;600', 'Keten, 300&nbsp;600']" :goed="3" />

<!--
CONTROLE 2 (0:24 tot 0:25). Doel 1. Wie wil, rekent op papier. Wisbordjes tegelijk omhoog.
Goed: D. Keten: 300 × 2 + 30 × 10 000 = 600 + 300 000 = 300 600. Lijst: 300 × 10 001 + 30 × 1 = 3 000 300 + 30 = 3 000 330.
Wie A kiest, heeft de totalen goed maar kiest het hoogste in plaats van het laagste. Wie B kiest, noemt de goede structuur met het totaal van de lijst. Wie C kiest, rekent goed en noemt de verkeerde structuur.
Minder dan 80% goed: reken beide kolommen samen op het bord uit, klik terug naar de vorige slide.
-->

---

# Bij een kleine n wint de elegante keuze

<div style="display: grid; grid-template-columns: 1fr 1.3fr; gap: 20px; margin-top: 6px">
<div>

```python
namen = ["Sam", "Noor"]
cijfers = [7, 9]
i = 0
while namen[i] != "Noor":
    i = i + 1
print(cijfers[i])
```

</div>
<div>

```python
cijfers = {"Sam": 7, "Noor": 9}
print(cijfers["Noor"])
```

</div>
</div>

Allebei printen ze 9. De code rechts is korter, en naam en cijfer blijven bij elkaar.

<!--
UITLEG stap 3 (0:25 tot 0:28). Eén nieuw idee: efficiëntie is niet het enige. Een keuze is elegant als hij past bij de vorm, korte code geeft en weinig fouten toelaat.
Bij twee namen scheelt het één stap: dat merkt niemand. Dan beslist de elegantie. Links kan het ook nog misgaan: verandert iemand de volgorde in één van de twee lijsten, dan hoort Noor niet meer bij de 9 (het probleem waarmee D1.16 begon).
Bij 10 000 namen telt efficiëntie wel: dan is zoeken in de dictionary 10 000 keer zo snel. Dus: kleine n, kies de elegantste. Grote n, tel.
De regel in één zin: eerst de vorm, dan tellen wat je het vaakst doet, en kies bij een kleine n voor de eenvoudigste.
-->

---
clicks: 1
---

# Een kaartspel van 52 kaarten in vaste volgorde

Welke keuze past?

<Keuze :opties="['Dictionary, want zoeken kost 1 stap', 'Lijst: 52 is klein en de volgorde zit erin', 'Keten, want voorin invoegen is snel', 'Boom, want kaarten hebben een hiërarchie']" :goed="1" />

<!--
CONTROLE 3 (0:28 tot 0:29). Doel 3. Wisbordjes tegelijk omhoog.
Goed: B. Een kaartspel is een rij met een volgorde, en met 52 kaarten merk je het verschil in stappen niet.
Wie A kiest, kiest altijd de snelste, ook bij een kleine n, en de volgorde gaat verloren. Wie C kiest, rekent met een bewerking die hier niet gebeurt. Wie D kiest, ziet geen hiërarchie: kaarten liggen op een rij.
Minder dan 80% goed: terug naar slide 13: hoeveel stappen scheelt het bij 2 namen?
-->

---
clicks: 3
---

# Kies een structuur en noem wat je het vaakst doet

<div style="display: grid; grid-template-columns: 150px 1fr 1fr; gap: 14px 22px; align-items: baseline; font-size: 24px; margin-top: 12px">
<strong>Ik doe</strong>
<span>Webwinkel: 20&nbsp;000 keer per dag zoeken op productnummer</span>
<span v-click="1"><strong>Dictionary</strong>: zoeken kost 1 stap</span>
<strong>Wij doen</strong>
<span>Telefoon: het nieuwste venster ligt bovenop en de terugknop sluit het bovenste</span>
<span v-click="2"><strong>Stapel</strong>: erop en eraf aan één kant</span>
<strong>Jij doet</strong>
<span>Toernooi met 8 teams in vaste volgorde, één keer doorlopen</span>
<span v-click="3"><strong>Lijst</strong>: 8 is klein, volgorde telt</span>
</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:29 tot 0:35). Werkblad opdracht 1. Elk geval: de vorm, dan de bewerking die het vaakst voorkomt, dan de structuur.
Ik doe, hardop: "Webwinkel. Wat is de vorm? Een productnummer met een product erbij: een naam met een waarde. Wat doe ik het vaakst? Zoeken op nummer, 20 000 keer. Dictionary: 1 stap per keer. Dat is 20 000 stappen in totaal; met een lijst zouden het er 200 miljoen zijn." Dan klik 1.
Wij doen: de klas zegt voor, ik schrijf. Eerst de vorm (laatste erop, eerste eraf), dan de bewerking (erop en eraf aan dezelfde kant). Dan klik 2. Vraag: hoe bouwde je die in B2.2? Op een lijst met append en pop(), allebei 1 stap.
Jij doet: CONTROLE 4. Op het wisbordje: structuur en één woord waarom. Daarna klik 3.
Wie Dictionary kiest bij het toernooi, kiest de snelste ondanks de kleine n: terug naar slide 13. Wie Wachtrij kiest, kiest op de volgorde van wedstrijden: dat is een goede gedachte, maar je loopt maar één keer door de lijst en je haalt niets weg; een lijst is dan genoeg.
Minder dan 80% goed: nog één geval samen doen voor het zelfstandig werken.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Opdracht 2a, 2b, 3; vwo ook 5a
- De eerste twee minuten werk je alleen
- Vast? Hulpkaart, dan buur, dan ik
- Klaar? Opdracht 6

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Ik kijk mee. De rest is huiswerk.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 2, 3 en 4 goed gingen.
Ik zeg de zes punten: wat (de opdrachten per route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 2, 3 of 4 onder de balk zat, werkt eerst met mij aan opdracht 2a.
Alles op papier, een rekenmachine mag. Havo: 2a en 2b 4 minuten, opdracht 3 (zes situaties) 6 minuten. Vwo: 2a en 2b 3 minuten, opdracht 3 4 minuten, 5a 3 minuten.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
Huiswerk: 2c en opdracht 4 voor iedereen (4c op de computer); vwo ook 5b en 5c.
-->

---

# Laat zien wat je meeneemt

1. 5000 keer voorin invoegen, 5 keer opvragen op index: lijst of keten?
2. De haltes en lijnen van een busnet: welke structuur?
3. Tien namen, één keer doorlopen: waarom hoef je niet te tellen?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Bij 10 000 elementen, tabel van slide 3.
Vraag 1 (doel 1), met de rekensom erbij: lijst 5000 × 10 001 + 5 × 1 = 50 005 005. Keten 5000 × 2 + 5 × 10 000 = 60 000. De keten wint.
Vraag 2 (doel 2): een graaf (haltes zijn knopen, verbindingen zijn kanten, B2.4).
Vraag 3 (doel 3): met 10 namen merk je het verschil in stappen niet; dan kies je de structuur die het best past bij de vorm: een lijst (elegantie).
Ik sorteer de briefjes na de les op vraag 1 en noteer per antwoord het percentage. Wie dat fout heeft, doet opdracht 2 nog een keer als huiswerk. Is minder dan 80% goed, dan begin ik de volgende les met één wisbordvraag waarin de klas een mix uitrekent.
-->

---
layout: end
---

# Hoe zoekt een dictionary zo snel?

Vwo: de hashtabel

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik. Een dictionary zoekt een sleutel in één stap: hoe kan dat? Voor vwo is dat de volgende les, B2.6. Havo neemt de 1 aan en gaat verder met B3.1.
-->
