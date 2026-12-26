---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "J2.1 Welk paradigma past bij welk probleem?"
info: Informatica havo/vwo, keuzethema J Programmeerparadigma's, subdomein J2 Keuze van een paradigma.
layout: cover
---

# Welk paradigma past bij welk probleem?

Is één manier van programmeren altijd de beste?

<!--
Les J2.1. Vorige les: J1.7 Eén programma in drie paradigma's. Volgende les: J2.2 Practicum, een programma in een nieuw paradigma.
Klaarleggen: wisbordjes en stiften, werkblad J2.1 (één per leerling), exit-tickets, de exit-tickets van J1.7 (vraag 1 en 2 gesorteerd).
-->

---
clicks: 1
---

# Drie programma's kwamen op 18 uit. Wat verschilde?

<Keuze :opties="['De uitkomst', 'Wat verandert en waar de regel staat', 'De programmeertaal', 'Hoe snel ze waren']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit J1.7. Iedereen schrijft een letter, op mijn teken tegelijk omhoog.
Goed: B. Sam, Noor en Daan gaven allemaal 18; ze verschilden in wat er verandert (een variabele, niets, een object) en waar de kortingsregel staat (in de lus, in een functie, in het product).
Wie A kiest, kijkt naar de uitkomst: die was gelijk. Wie C kiest, denkt dat een paradigma een taal is: alle drie waren Python. Wie D kiest: dat hebben we niet gemeten, en bij zo'n kleine mand is er geen verschil te zien.
Had meer dan een kwart van de klas bij J1.7 vraag 1 of 2 van het exit-ticket fout? Dan doe ik eerst één herkenningsronde met het fragment op het bord: een functie met map en sum (functioneel). Wat is het kenmerk? Pas daarna ga ik verder.
Tweede vraag, mondeling, uit D1.17: leden = [{"naam": "Sam"}, {"naam": "Noor"}]. Wat geeft leden[1]["naam"]? Goed: Noor. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie Sam zegt, telt vanaf 1 of leest de lijst als dictionary: dan laat ik de index zien.
Brugzin: "Vorige les zag je drie manieren. Vandaag kies je er één, en je zegt waarom."
-->

---
layout: default
---

# Drie lessen, één vaardigheid: kiezen

- Vandaag: een paradigma kiezen en verantwoorden
- Volgende les: een programma omzetten
- Daarna: zelf bouwen en verantwoorden
- Elke les gebruikt de keuzekaart

<!--
OVERZICHT (0:02 tot 0:03, binnen de tijd van de opener). De voorstructurering van de unit: wat levert hij op en hoe hangen de lessen samen. Ik klik niet; dit duurt één minuut.
Ik zeg: "Vandaag leer je kiezen en je keuze uitleggen. Daarmee ga je in J2.2 een programma omzetten, en in J2.3 bouw je zelf iets en verantwoord je het."
Ik loop de vier punten langs. De keuzekaart van vandaag komt in beide lessen terug.
-->

---
clicks: 6
---

# Welk paradigma past bij elk probleem?

<Sorteer />

<!--
ONTDEKKEN (0:03 tot 0:12). Eerst kiezen, dan kijken. Klik 0: de zes problemen liggen op de stapel.
Stap 1 (0:03 tot 0:06). Ik deel nu het werkblad uit. In tweetallen, werkblad opdracht 1: per probleem één letter (I, F of O) en vijf woorden waarom. De tweetallen overleggen niet met andere tweetallen. Laat het blad onder opdracht 1 omvouwen.
Stap 2 (0:06 tot 0:11). Per klik legt de kaart zich in zijn kolom. Vóór elke klik vraag ik: "Wie zei imperatief? Functioneel? Objectgeoriënteerd?" Handen. Dan klik ik en lees ik de reden.
Bij kaart 4 en 5 verschillen de meningen: dat is goed. Ik vraag: "Wat zou jij nodig hebben om hierover te beslissen?"
De klas voorspelt de kolom en let op de kolom waar de kaart in valt en op de reden eronder. Bij een twijfelgeval verklaart een leerling, gekozen met een naamstokje, waarom de kaart daar ligt.
Stap 3 (0:11 tot 0:12). Een leerling zegt: waar keken jullie naar bij het kiezen? Ik verwacht: of er dingen zijn die veranderen, of gegevens door bewerkingen gaan, of er stappen na elkaar komen. Ik schrijf drie woorden op het bord. Ik zeg nog niets over criteria.
-->

---
layout: statement
build: words
---

# Het <Marker>probleem</Marker> bepaalt wat je kiest

<!--
ONTDEKKEN (0:12). De ontdekking in één zin, net door de klas gevonden: je keek naar het probleem, niet naar je favoriete paradigma.
Dit is het kernidee van de les. Alles wat nu volgt maakt het precies.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een paradigma kiezen bij een probleem
- Je keuze uitleggen, ook het nadeel
- Een zwak argument herkennen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na het sorteren: de klas heeft de kern zelf gevonden.
Elk doel heeft zijn werkwoord en criterium: kiezen (toepassen), onderbouwen (evalueren) en aanwijzen (analyseren). Ik lees ze voor en zeg erbij waaraan ik ze straks zie.
Waarom dit ertoe doet: in een bedrijf of bij het schoolexamen telt niet welk paradigma je kiest, maar of je kunt uitleggen waarom. Wie dat kan, kiest ook beter.
Ik koppel: doel 1 hoort bij controle 1, doel 2 bij controle 2 en de keuzekaart, doel 3 bij controle 3. Alle drie in het exit-ticket.
-->

---
clicks: 3
---

# Drie vragen bij een probleem

<Stagger :at="1">

- Blijvende dingen die veranderen? Objectgeoriënteerd
- Gegevens door een reeks bewerkingen? Functioneel
- Vaste volgorde van stappen? Imperatief

</Stagger>

<!--
UITLEG stap 1 (0:13 tot 0:15). Eén nieuw idee: drie vragen, in deze volgorde, in plaats van meteen een label te kiezen.
Klik 1: ja betekent objectgeoriënteerd (monsters, bestellingen). Klik 2: ja betekent functioneel (meetwaarden filteren en middelen). Klik 3: ja betekent imperatief (script, raadspel).
Ik wijs terug naar de kolommen op de vorige slide. Meer dan één ja? Dan mag je paradigma's ook mengen: Python staat dat toe, en echte programma's doen het vaak (een klasse met binnenin een lus, J1.7).
Ik geef nog geen "juiste" keuze. De vragen helpen, ze beslissen niet. Dat komt bij stap 2.
-->

---
clicks: 1
---

# Vijftig vissen groeien, eten en sterven. Welk paradigma?

Er komen steeds nieuwe soorten vissen bij.

<Keuze :opties="['Imperatief', 'Functioneel', 'Objectgeoriënteerd', 'Geen van de drie']" :goed="2" />

<!--
CONTROLE 1 (0:15 tot 0:17). Doel 1. Wisbordjes gaan tegelijk omhoog.
Goed: C. Elke vis houdt zijn eigen toestand bij (grootte, honger) en er komen soorten bij. Vraag 1 van de drie vragen is ja.
Wie A kiest: een lus met losse lijsten kan, maar bij elke soort wordt de lus groter. Ik vraag: "Wat doe je met de nieuwe soort?"
Wie B kiest, ziet de bewerkingen (groeien, eten) maar ziet niet dat elke vis iets onthoudt: een functie zonder bijwerkingen kan niet onthouden.
Heeft minder dan 80% het goed, dan ga ik terug naar de drie vragen op de vorige slide en lees ik het probleem opnieuw: "Wat blijft bestaan en verandert?"
-->

---
clicks: 4
---

# Zo maak je een keuzekaart

<div v-click>

**Probleem.** Een bibliotheek: leden lenen boeken en brengen ze terug.

</div>

<div v-click>

**Ik kies** objectgeoriënteerd, omdat elk boek een status heeft die verandert.

</div>

<div v-click>

**Het helpt bij** wijzigen (een dvd is één klasse erbij) en begrijpen (de regels staan bij het boek).

</div>

<div v-click>

**Het kost** meer regels vooraf. **Ook mogelijk:** een lijst met dictionaries.

</div>

<!--
VOORDOEN (0:17 tot 0:24). Bij elke klik hoort één zin. Ik denk hardop; de zinnen staan op het werkblad als keuzekaart.
Klik 1: "Eerst het probleem in één zin. Wat moet het programma doen? Leden lenen boeken en brengen ze terug. Welke dingen blijven bestaan? Boeken en leden. Verandert er iets aan? Ja: een boek is uitgeleend of in de kast. Dat is vraag 1 uit de drie vragen: ja."
Klik 2: "Dus ik kies objectgeoriënteerd. Ik zeg erbij waarom: omdat elk boek een status heeft die verandert. Een keuze zonder 'omdat' is een gok."
Klik 3: "Wat levert het op? Ik kies twee criteria. Wijzigbaar: komt er een dvd bij, dan maak ik één klasse erbij en laat de rest staan. Begrijpelijk: de uitleenregels staan bij het boek."
Klik 4: "En wat kost het? Meer regels vooraf: een klasse Boek, een klasse Lid. Voor drie boeken is een lijst met dictionaries (D1.17) genoeg en veel korter. Ik zeg dat, want een keuze waar niets tegenover staat, is geen afweging. En ik noem het alternatief: imperatief met een lijst van dictionaries kan ook, maar de uitleenregels staan dan verspreid in de lussen."
Vwo: de vraag van J1.7 opdracht 4c is dit voorbeeld: veertig soorten producten, elk met een eigen regel. Dezelfde afweging.
-->

---
clicks: 3
---

# Drie criteria om mee te wegen

<Stagger :at="1">

- Begrijpelijk: leest een ander het snel?
- Wijzigbaar: hoeveel moet je aanpassen?
- Testbaar: kun je een deel apart testen?

</Stagger>

<!--
UITLEG stap 2 (0:24 tot 0:26). Eén nieuw idee: een keuze krijg je pas verantwoord met een criterium.
Bij elke klik geef ik een voorbeeld uit J1.7: begrijpelijk (Sams lus leest van boven naar beneden, Noors functies lezen als een zin), wijzigbaar (de fles bij Daan: één klasse), testbaar (Noors met_korting kun je los uitproberen, zonder mand).
Het zijn drie van meer criteria; snelheid en geheugen komen in G1 en K aan bod. Ik vertel dat er meer zijn.
-->

---
clicks: 1
---

# Een nieuwe eis kost één klasse extra. Welk criterium?

<Keuze :opties="['Wijzigbaar', 'Begrijpelijk', 'Testbaar', 'Snel']" :goed="0" />

<!--
CONTROLE 2 (0:26 tot 0:28). Doel 2. Wisbordjes.
Goed: A. De eis past op één plek: dat is wijzigbaarheid.
Wie B kiest, bedoelt dat één klasse duidelijk is. Dat kan, maar de zin zegt iets over de grootte van de ingreep.
Wie C kiest, denkt aan los testen: dat is een ander voordeel van een aparte klasse of functie. Ik vraag: "Wat zou je zeggen als de zin ging over één functie los uitproberen?"
Wie D kiest: de zin zegt niets over tijd of geheugen.
Heeft minder dan 80% het goed, dan zet ik nog drie zinnen op het bord en zegt de klas per zin het criterium: "Ik lees het in één keer." "Ik probeer het zonder de rest." "Er komt een soort bij."
-->

---
clicks: 3
---

# Drie zwakke argumenten: wat ontbreekt?

<Stagger :at="1">

- Het is nieuwer
- Ik ken alleen dit
- Functioneel is altijd sneller

</Stagger>

<!--
UITLEG stap 3 (0:28 tot 0:29). Eén nieuw idee: je herkent een zwak argument. Eén zin per klik.
"Het is nieuwer": nieuw zegt niets over het probleem. Objectgeoriënteerd is ouder dan veel mensen denken.
"Ik ken alleen dit": eerlijk, maar het is een reden om meer te leren, niet om te kiezen.
"Altijd sneller": snelheid hangt vooral af van het algoritme (G1), niet van het paradigma. Bij een kleine mand merk je niets.
Een zwak argument kan wel een onderdeel zijn van een sterk antwoord, als je er het probleem bij noemt.
-->

---
clicks: 1
---

# Welk argument is zwak?

<Keuze :opties="['Ik test elke functie los', 'Een nieuwe eis past op één plek', 'Anderen lezen de stappen in volgorde', 'Dit paradigma is nieuwer']" :goed="3" />

<!--
CONTROLE 3 (0:29 tot 0:31). Doel 3. Wisbordjes.
Goed: D. Het zegt niets over het probleem.
Wie A, B of C kiest, ziet een criterium (testbaar, wijzigbaar, begrijpelijk) als zwak. Dat zijn sterke argumenten, als het probleem erbij past. Ik vraag: "Welk criterium is het?"
Heeft minder dan 80% het goed, dan doe ik slide 12 nog eens met één voorbeeld per zwak argument.
-->

---

# Samen: kies en leg uit

Werkblad opdracht 2. Een app rekent elk uur de temperaturen van 100 sensoren om naar Celsius en middelt ze per dag.

1. Welk paradigma, en waarom?
2. Welke twee criteria helpen?
3. Wat kost het?

<!--
BEGELEIDE INOEFENING (0:31 tot 0:36). Werkblad opdracht 2. Ik doe de eerste zin (probleem in één zin: gegevens door een reeks bewerkingen, geen toestand). We doen de tweede in tweetallen (twee criteria). Ik help met een vraag, niet met het antwoord: "Wat weet je nu al?" Jij doet de derde alleen.
CONTROLE 4: iedereen schrijft op het wisbordje het paradigma, twee criteria en één nadeel; op mijn teken omhoog. Ik tel hoeveel leerlingen een nadeel noemen. 80% is genoeg.
Goed: functioneel (de gegevens gaan door filter en map en een gemiddelde). Criteria: testbaar en begrijpelijk. Nadeel: bijvoorbeeld alleen geschikt als er geen toestand is, of voor wie map en filter niet kent.
Ook goed als iemand imperatief kiest met een goede reden, bijvoorbeeld begrijpelijk voor wie de lus kent.
-->

---

# Nu jij: kies je route

- Havo: 3a en 3b. Thuis: 3b
- Vwo: 3a en 4. Thuis: 3b, 4c
- Eerst twee minuten alleen en zonder hulp
- Vast? Hint, dan buur, dan docent

Klaar? Opdracht 5.

<Timer :minuten="10" />

<!--
ZELFSTANDIG (0:36 tot 0:46). Begin pas als controle 3 en 4 goed gingen. Gaan die niet goed, dan doe ik eerst opdracht 2 klassikaal en kort ik de tijd in.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achter op het werkblad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 5).
Wie bij controle 3 of 4 onder de 80% zat, werkt eerst met mij aan opdracht 3a. Tijdens het rondlopen vraag ik "Hoe controleer je dat je keuze bij het probleem past?"
Havo: opdracht 3a en 3b, twee problemen, elk een keuzekaart, 5 minuten per probleem. Vwo: opdracht 3a (5 minuten) en opdracht 4 (5 minuten, de afweging bij een probleem waar de drie vragen twee keer ja zeggen). Alles op papier: geen computer nodig.
Huiswerk: havo ongeveer 10 minuten (3b afmaken, of opdracht 5). Vwo ongeveer 15 minuten (3b en 4c, of opdracht 5).
Ik loop eerst langs wie bij een controle twijfelde.
-->

---

# Exit-ticket

1. Een app volgt zestig bankrekeningen. Welk paradigma? Eén reden.
2. Noem twee criteria en één nadeel van je keuze.
3. Iemand zegt: "Het is sneller." Wat antwoord je?

<!--
AFSLUITING (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam en leveren het in bij de deur. 4 minuten.
Vraag 1 (doel 1): objectgeoriënteerd, want elke rekening heeft een saldo dat verandert. Ook goed: imperatief met een duidelijke reden. Vraag 2 (doel 2): twee criteria van de drie, en een echt nadeel (meer regels vooraf, of weinig voordeel bij zestig rekeningen zonder nieuwe soorten). Vraag 3 (doel 3): "Dat is een zwak argument. Waar zit de snelheid? Dat hangt vooral van het algoritme af."
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan begin ik J2.2 met de keuzekaart van de bibliotheek en vraag ik de klas het nadeel aan te wijzen.
Vooruitblik: volgende les bouw je zelf een programma in een nieuw paradigma, met de uitvoer als vangnet.
-->
