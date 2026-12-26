---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B2.4 De juiste datastructuur kiezen"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B2 Datastructuren.
layout: cover
---

# De juiste datastructuur kiezen

Welke structuur kies je?

<!--
Les B2.4. Vorige les: B2.3 Bomen: gegevens met vertakkingen. Volgende les: B3.1 Toestanden: wat een machine onthoudt.
Klaarleggen: wisbordjes en stiften, werkblad B2.4 (één per leerling), exit-tickets.
Bedien de interactieve slides in het venster dat de klas ziet.
-->

---
clicks: 1
---

# Een naam zoeken of namen[500] opvragen: hoeveel stappen?

Een rij van 10 000 namen. Tel het ergste geval.

<Keuze :opties="['1 en 10&nbsp;000', '10&nbsp;000 en 1', '10&nbsp;000 en 500', '5000 en 1']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B1.2 en B2.1: de rij (Python-lijst).
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed: B. Zoeken op naam loopt de hele rij af (hoogstens 10 000). Een index opvragen is één stap: de computer weet waar vakje 500 ligt.
Wie A kiest, draait de twee om. Wie C kiest, denkt dat je naar plek 500 moet lopen. Wie D kiest, rekent met het gemiddelde in plaats van het ergste geval.
Vervolgvraag mondeling: "En als het een keten was?" Dan kost index 500 echt 501 stappen: je bekijkt alle knopen van de kop tot en met die met index 500 (B2.1). De namen staan hier in een rij: vakjes naast elkaar.
Ophaalvraag uit een eerdere unit, mondeling: "Een gesorteerde rij van 1000 getallen: hoeveel vergelijkingen heeft binair zoeken (B1.3) hoogstens nodig?" (tien). Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het antwoord herhalen.
-->

---
clicks: 4
---

# Wat kost het bij 10 000 elementen?

<Kostentabel />

<!--
VOORKENNIS 2 (0:03 tot 0:07). De tabel van B2.1, nu bij 10 000 in plaats van 1000, met de zoekboom (B2.3) erbij. Eerst voorspellen: iedereen schrijft per rij de drie getallen op het wisbordje, daarna klik ik.
Telregels van B2.1: een vakje of knoop bekijken is een stap, een element verplaatsen is een stap, een knoop maken of een wijzer aanpassen is een stap.
Verbinding: dit is de tabel van B2.1, nu bij 10 000 en met de zoekboom erbij.
Rij 1: zoeken op waarde. Rij en keten lopen in het ergste geval alles langs: 10 000. Een zoekboom in balans heeft bij 10 000 knopen 14 niveaus: hoogstens 14 stappen (B2.3).
Rij 2: opvragen op index. Rij 1: de vakjes liggen naast elkaar. Keten: van de kop langs de knopen; voor de laatste knoop 10 000. Boom: kan niet, een boom heeft geen index.
Rij 3: toevoegen als de plek niet uitmaakt. Rij: append, 1. Keten: voorin, een nieuwe knoop en de kop aanpassen, 2. Boom: 14 knopen bekijken en 1 maken, 15. Deze bewerking beslist bijna nooit de keuze.
Rij 4: voorin invoegen. Rij: 10 000 opschuiven en 1 neerzetten, 10 001. Keten: 2. Boom: kan niet, een boom heeft geen voorkant.
"Kan niet" is geen groot getal: de structuur heeft de bewerking niet en valt dan af. We tellen stappen, geen seconden, en doen alsof er steeds 10 000 elementen zijn.
Vraagt iemand naar binair zoeken? "Dat kan alleen in een gesorteerde rij, en die op volgorde houden kost bij elke nieuwe naam veel opschuiven. In een keten kan het nooit: je kunt niet naar het midden springen."
Tupel en record staan niet in de tabel. Ze bewaren een vast, klein aantal gegevens: één gegeven opvragen is 1 stap, toevoegen kan niet. Slide 9 laat zien wanneer je ze kiest.
-->

---
clicks: 1
---

# Duel 1: welke structuur wint?

Steek je hand op: rij, keten of boom.

<Duel :scenario="0" />

<!--
ONTDEKKEN (0:07 tot 0:09). Eerst voorspellen. Laat de klas een hand opsteken bij de structuur met de minste stappen. Tel de handen en noteer ze op het bord.
Daarna klikken: de boom (een zoekboom in balans), 14 150 stappen: 1000 × 14 plus 10 × 15. De rij 10 000 010 en de keten 10 000 020: ruim zevenhonderd keer zoveel.
Ik zeg waarop de klas moet letten: welke bewerking de meeste stappen kost.
Vraag: "Welke bewerking beslist? Het toevoegen of het zoeken?" Zoeken: 1000 × 10 000 is tien miljoen bij de rij, toevoegen is 10. Een leerling verklaart waarom de boom wint: bij elke stap valt de helft van de knopen af (binair zoeken, B1.3).
-->

---
clicks: 1
---

# Duel 2: nu een andere klus

Steek je hand op: rij, keten of boom.

<Duel :scenario="1" />

<!--
ONTDEKKEN (0:09 tot 0:11). Dezelfde werkwijze: handen, tellen, dan klikken.
De rij wint met 5010 stappen. De boom kan het niet: je vraagt nummer 7 van de afspeellijst op, en een boom heeft geen index. De keten is bijna 10 000 keer zo traag.
Dit is dezelfde boom die net won. Ik laat dat even bezinken: de beste structuur van duel 1 valt hier af.
Ik zeg waarop de klas moet letten: welke bewerking de boom hier niet heeft. Een leerling verklaart waarom de rij wint.
-->

---
clicks: 1
---

# Duel 3: en nu?

Steek je hand op: rij, keten of boom.

<Duel :scenario="2" />

<!--
ONTDEKKEN (0:11 tot 0:14). Dezelfde werkwijze. De klus: het overzicht "laatst geopend", het nieuwste bestand komt steeds voorin. Nu wint de keten, met 20 000 stappen, tegen ruim 100 miljoen voor de rij. De boom kan het niet: hij heeft geen voorkant.
Ik zeg waarop de klas moet letten: waar de rij veel stappen voor nodig heeft. Een leerling verklaart waarom de keten hier wint.
Er is nu een derde winnaar in drie duels. Ik vraag: "Welke structuur is de beste?" De klas zegt zelf dat die niet bestaat; het hangt af van wat je doet, en hoe vaak.
Zegt een leerling: "Zet het nieuwste dan achteraan in de rij en lees van achteren naar voren"? Geef die leerling gelijk: zo doet een programmeur het, en dan is de dure bewerking weg. Het duel telt de bewerking voorin invoegen zoals B2.1 die telde. Slim kiezen wat je bewaart en waar je het bewaart, is precies het onderwerp van vandaag.
-->

---
layout: statement
build: words
---

# Hoe vaak én hoe duur: het <Marker>totaal</Marker> beslist

<!--
ONTDEKKEN (0:14 tot 0:15). De ontdekking in één zin. Nu krijgt de werkwijze een naam: per bewerking het aantal keer maal de stappen, en het laagste totaal kiezen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitrekenen hoeveel stappen een klus kost
- Een structuur kiezen die bij de gegevens past
- Uitleggen waarom je die keuze maakt

</Stagger>

<!--
DOELEN (0:15 tot 0:16). Na de duels, want de klas heeft zelf gezien dat er geen beste structuur is.
Per doel noem ik het werkwoord en hoe je het laat zien (het criterium): ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: elke app, elk spel en elke database kiest een structuur. Een verkeerde keuze maakt het programma traag of de code ingewikkeld. Dit is ook de vraag bij het kiezen van een representatie (C3). Het schoolexamen vraagt het zo: datastructuren vergelijken op elegantie en efficiëntie.
Wat er niet bij komt: geheugengebruik en formele O-notatie.
-->

---
clicks: 1
---

# Kijk eerst naar de vorm van de gegevens

<Vormen />

<!--
UITLEG stap 1 (0:16 tot 0:19). Eén nieuw idee: de vorm van de gegevens geeft een eerste keuze.
Vóór de klik: de klas schrijft bij elk plaatje de structuur op (zes woorden op het wisbordje). Alle zes kennen ze al: rij en keten uit B2.1, tupel en record uit B2.2, boom en zoekboom uit B2.3. Dan klik 1: de namen.
Tupel en record bewaren één ding met een vast aantal gegevens. Een tupel vindt een gegeven op zijn plek (het derde gegeven), een record op zijn veldnaam (het cijfer). Een gegeven opvragen is bij beide 1 stap. Toevoegen kan niet: het aantal gegevens ligt vast. Daarom bewaar je met een tupel of record geen lange rij dingen.
Bij de boom: in B2.3 was de boom een zoekboom, met hoogstens twee kinderen per knoop. Ik zeg hier uitdrukkelijk: elke hiërarchie is een boom, ook met meer kinderen per knoop. Een map bevat mappen, die weer mappen bevatten. De zoekboom is de boom die je gebruikt om snel op waarde te zoeken.
Ik zeg erbij: bij dezelfde vorm kunnen twee structuren passen (veel dingen in volgorde kunnen een rij of een keten zijn). Dan tel je hoe vaak je elke bewerking doet: dat is stap 2.
Een keuze noemen we elegant als hij bij de vorm past: de code is kort en er is weinig kans op fouten. Dat komt terug op slide 13.
-->

---
clicks: 1
---

# Welke structuur past bij een boek met hoofdstukken en paragrafen?

<Keuze :opties="['Rij', 'Record', 'Boom', 'Tupel']" :goed="2" />

<!--
CONTROLE 1 en 1b (0:19 tot 0:20). Wisbordjes, tegelijk omhoog. Doel 2.
Goed: C. Een boek bevat hoofdstukken, een hoofdstuk bevat paragrafen, een paragraaf subparagrafen: een hiërarchie, dus een boom. Het boek is de wortel.
Wie A kiest, ziet alleen de volgorde van de bladzijden en mist dat een hoofdstuk paragrafen bevat. Wie B kiest, denkt aan de velden van één boek (titel, schrijver), terwijl de vorm van de gegevens de hiërarchie is. Wie D kiest, denkt aan een vast aantal gegevens: een boek heeft er elke keer andere.
CONTROLE 1b (wisbordje): "Is 'een boek met hoofdstukken en paragrafen' een bewerking? Ja of nee." Goed: nee, een bewerking is iets wat je met de gegevens doet; dit is de vorm van de gegevens.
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
Klik 1: "Voorin invoegen, 1000 keer. Bij de rij schuift alles op en zet ik de nieuwe neer: 10 001 stappen per keer, keer 1000 is 10 001 000. Bij de keten een nieuwe knoop en de kop: 2 stappen, keer 1000 is 2000. Een boom heeft geen voorkant: kan niet."
Klik 2: "Opvragen op index, 200 keer. De rij springt er direct heen: 200 stappen. De keten loopt langs de knopen, hoogstens 10 000: 200 keer 10 000 is 2 000 000."
Klik 3: "Optellen. Rij: 10 001 000 plus 200 is 10 001 200. Keten: 2000 plus 2 000 000 is 2 002 000."
Klik 4: "Wie heeft het minste? De keten, maar het verschil is kleiner: vijf keer zo weinig. Elke structuur wint één bewerking en verliest de andere. De boom valt af, want hij kan geen van de twee bewerkingen."
Ik zeg erbij: met 2000 keer opvragen in plaats van 200 kost de keten 20 002 000 en wint de rij. Daarom tel je en gok je niet.
-->

---
clicks: 1
---

# 300 keer voorin invoegen, 30 keer opvragen op index

Bij 10 000 elementen. Welke structuur wint, met hoeveel stappen?

<Keuze :opties="['Rij, 3&nbsp;000&nbsp;330', 'Keten, 3&nbsp;000&nbsp;330', 'Rij, 300&nbsp;600', 'Keten, 300&nbsp;600']" :goed="3" />

<!--
CONTROLE 2 en 2b (0:24 tot 0:25). Doel 1. Wie wil, rekent op papier. Wisbordjes tegelijk omhoog.
Goed: D. Keten: 300 × 2 + 30 × 10 000 = 600 + 300 000 = 300 600. Rij: 300 × 10 001 + 30 × 1 = 3 000 300 + 30 = 3 000 330.
Wie A kiest, heeft de totalen goed maar kiest het hoogste in plaats van het laagste. Wie B kiest, noemt de goede structuur met het totaal van de rij. Wie C kiest, rekent goed en noemt de verkeerde structuur.
CONTROLE 2b (wisbordje): "Is 'zoeken op naam' een mix? Ja of nee." Goed: nee, zoeken is één bewerking; een mix zegt hoe vaak je elke bewerking doet.
Minder dan 80% goed: reken beide kolommen samen op het bord uit, klik terug naar de vorige slide.
-->

---

# Bij weinig gegevens wint de elegante keuze

<div style="display: grid; grid-template-columns: 1fr 1.3fr; gap: 20px; margin-top: 6px">
<div>

```python
leerling = ["Noor", 9]
print(leerling[1])
```

</div>
<div>

```python
leerling = {"naam": "Noor", "cijfer": 9}
print(leerling["cijfer"])
```

</div>
</div>

Allebei kosten ze één stap. Rechts zie je wat de 9 is. Dat is elegant: het past bij je gegevens.

<!--
UITLEG stap 3 (0:25 tot 0:28). Eén nieuw idee: efficiëntie is niet het enige. Een keuze is elegant als hij past bij de vorm, korte code geeft en weinig fouten toelaat.
Links een rij met twee gegevens, rechts een record met veldnamen. Beide kosten 1 stap: dat merkt niemand. Dan beslist de elegantie. Wat is `leerling[1]`? Je moet het onthouden. Rechts staat het er: `cijfer`. Verandert iemand de volgorde in de rij, dan wijst `[1]` ineens naar iets anders.
Een tupel is zoals de rij links, maar je kunt hem niet veranderen: `leerling[1] = 10` geeft een foutmelding. Dat is elegant voor een gegeven dat vast moet blijven, zoals een punt (3, 4) of een datum.
Bij 10 000 gegevens in een rij of keten telt efficiëntie wel: dan is een zoekboom 700 keer zo snel bij zoeken. Dus: weinig gegevens, kies de elegantste. Veel gegevens, tel.
Kort is niet hetzelfde als snel: binair zoeken heeft meer regels dan lineair zoeken en is bij veel gegevens toch sneller.
De regel in één zin: eerst de vorm, dan het totaal aantal stappen tellen, en kies bij een kleine n voor de eenvoudigste.
-->

---
clicks: 1
---

# Een kaartspel van 52 kaarten in vaste volgorde

Welke keuze past?

<Keuze :opties="['Boom, want zoeken is daar het snelst', 'Rij: 52 is klein en de volgorde zit erin', 'Keten, want voorin invoegen is snel', 'Record, want elke kaart heeft een kleur en een waarde']" :goed="1" />

<!--
CONTROLE 3 en 3b (0:28 tot 0:29). Doel 3. Wisbordjes tegelijk omhoog.
Goed: B. Een kaartspel is een rij met een volgorde, en met 52 kaarten merk je het verschil in stappen niet.
Wie A kiest, kiest altijd de snelste, ook bij een kleine n, en de volgorde gaat verloren. Wie C kiest, rekent met een bewerking die hier niet gebeurt. Wie D kiest, beschrijft één kaart (die is wel een record), maar het spel is veel van die kaarten op een rij.
CONTROLE 3b (wisbordje): "Is de structuur met de minste stappen altijd de elegantste? Ja of nee." Goed: nee, elegant is passen bij de vorm, met korte code en weinig fouten; bij een kleine n beslist dat.
Minder dan 80% goed: terug naar slide 13: hoeveel stappen scheelt het bij 2 namen?
-->

---
clicks: 3
---

# Kies een structuur en noem wat je het vaakst doet

<div style="display: grid; grid-template-columns: 150px 1fr 1fr; gap: 14px 22px; align-items: baseline; font-size: 24px; margin-top: 12px">
<strong>Ik doe</strong>
<span>Webwinkel: 20&nbsp;000 keer per dag zoeken op productnaam, in 10&nbsp;000 producten; er komen steeds producten bij</span>
<span v-click="1"><strong>Zoekboom in balans</strong>: zoeken kost 14 stappen</span>
<strong>Wij doen</strong>
<span>Eén leerling met naam, klas en cijfer</span>
<span v-click="2"><strong>Record</strong>: één ding, elk gegeven met een naam</span>
<strong>Jij doet</strong>
<span>Toernooi met 8 teams in vaste volgorde, één keer doorlopen</span>
<span v-click="3"><strong>Rij</strong>: 8 is klein, volgorde telt</span>
</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:29 tot 0:35). Werkblad opdracht 1a. Elk geval: de vorm, dan de bewerking die het vaakst voorkomt, dan de structuur.
Ik doe, hardop: "Webwinkel. Wat is de vorm? Veel producten, elk met een naam. Wat doe ik het vaakst? Zoeken op naam, 20 000 keer. Zoekboom in balans: 14 stappen per keer. Dat is 280 000 stappen in totaal; met een rij zouden het er 200 miljoen zijn." Dan klik 1.
Wie klaar is, rekent tijdens "wij doen" uit: vanaf hoeveel keer opvragen wint op slide 11 de rij? Bij 1000 keer zijn ze gelijk (10 002 000 stappen), vanaf 1001 wint de rij.
Wij doen: de klas zegt voor, ik schrijf. Eerst de vorm (één ding met een paar gegevens die elk een naam hebben), dan de bewerking (een gegeven opvragen, 1 stap). Dan klik 2. Vraag: wat is het verschil met een tupel? Een tupel heeft geen namen, alleen plekken.
Jij doet: CONTROLE 4. Op het wisbordje: structuur en één woord waarom. Daarna klik 3.
Wie Boom kiest bij het toernooi, kiest de snelste ondanks de kleine n: terug naar slide 13. Wie Keten kiest, kiest op iets wat hier niet gebeurt (voorin invoegen); je loopt maar één keer door de rij en je voegt niets toe, een rij is dan genoeg.
Minder dan 80% goed: nog één geval samen doen voor het zelfstandig werken.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2a, 2b en 3
- Vwo: ook 5a en 5b
- De eerste twee minuten werk je alleen
- Vast? Hint, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Maak opdracht 6. Thuis havo: 1b, 2c en 4. Thuis vwo: 1b, 2c, 4 en 5c tot en met 5f.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 2, 3 en 4 goed gingen.
Ik zeg de zes punten: wat (de opdrachten per route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 2, 3 of 4 onder de balk zat, werkt eerst met mij aan opdracht 2a.
Alles op papier, een rekenmachine mag. Havo: 2a en 2b 4 minuten, opdracht 3 (zes situaties) 6 minuten. Vwo: 2a en 2b 3 minuten, opdracht 3 4 minuten, 5a en 5b 3 minuten.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
Huiswerk: 2c en opdracht 4 voor iedereen (4f op de computer); vwo ook 5c tot en met 5f.
-->

---

# Laat zien wat je meeneemt

1. Bij 10 000 elementen: 5000 keer voorin invoegen, 5 keer opvragen op index. Rij of keten? Gebruik de kostentabel
2. Een adres: straat, huisnummer, plaats. Welke structuur?
3. Tien namen, één keer doorlopen: waarom hoef je niet te tellen?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Bij 10 000 elementen, tabel van slide 3.
Vraag 1 (doel 1), met de rekensom erbij: rij 5000 × 10 001 + 5 × 1 = 50 005 005. Keten 5000 × 2 + 5 × 10 000 = 60 000. De keten wint.
Vraag 2 (doel 2): een record (één ding, elk gegeven met een naam). Een tupel kan ook, maar de namen maken duidelijk wat wat is.
Vraag 3 (doel 3): met 10 namen merk je het verschil in stappen niet; dan kies je de structuur die het best past bij de vorm: een rij (elegantie).
Ik sorteer de briefjes na de les op vraag 1 en noteer per antwoord het percentage. Wie dat fout heeft, doet opdracht 2 nog een keer als huiswerk. Is minder dan 80% goed, dan begin ik de volgende les met één wisbordvraag waarin de klas een mix uitrekent.
-->

---
layout: end
---

# Wat moet een snoepautomaat onthouden?

Volgende les: toestanden, wat een machine onthoudt

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik. We hebben gegevens leren bewaren. De volgende unit gaat over iets anders: een machine die een toestand onthoudt en bij elke invoer overgaat naar een volgende toestand (B3.1). Een verkeerslicht en een snoepautomaat zijn de voorbeelden.
-->
