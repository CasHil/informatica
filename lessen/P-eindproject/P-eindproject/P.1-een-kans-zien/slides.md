---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "P.1 Eindproject 1: een probleem en een gebruiker kiezen"
info: Informatica havo/vwo, eindproject kern, les 1.
layout: cover
---

# Een kans zien

Voor wie maak je wat?

<!--
Les P.1, eerste les van het eindproject (12 lessen). Vorige les: de laatste les van het kernprogramma (F4.2 Veilig werken met afspraken en gewoontes). Volgende les: P.2 Eindproject 2: eisen opstellen.
Klaarleggen: de groepsindeling (groepen van 3 of 4) bij de deur, wisbordjes en stiften, het werkblad (één per leerling, de bladen 1 tot en met 3 één per groep), de drie gebruikerskaarten (zie lesplan), exit-tickets.
De korte versie van het project en de beoordeling staat op het werkblad; vandaag zeg ik die kort bij slide 8.
-->

---
clicks: 1
---

# Noor zegt: "De app is stom." Wat weet je nog niet?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Wat ze deed, verwachtte en zag gebeuren', 'Haar leeftijd', 'Een cijfer van 1 tot 10', 'Een betere app']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit F1.1: een klacht heeft drie delen.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Wie D kiest, springt meteen naar een oplossing. Dat is precies wat we vandaag afleren: "wat bedoel je?" komt eerst.
Tweede vraag, mondeling, uit C2.1: "Een bakkerij houdt bestellingen bij. Noem één ding waar gegevens bij horen, en één gegeven op de kaart van dat ding." Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: bijvoorbeeld de bestelling met het tijdstip, of de klant met zijn telefoonnummer. Noemt iemand een gegeven als ding, dan weet de klas het verschil nog niet goed: ik herhaal "ding is wie of wat, gegeven is één feit erover".
Brug: "Een klacht in drie delen is eigenlijk een klein verhaal. Vandaag halen we verhalen op bij iemand die zelf iets nodig heeft."
-->

---

# Twaalf lessen naar een echt product

- P.1 tot P.3: onderzoeken en ontwerpen
- P.4 tot P.9: plannen, bouwen, bijsturen
- P.10 tot P.12: testen, presenteren, terugkijken
- Elke les levert één mijlpaal op

<!--
OVERZICHT (binnen 0:00 tot 0:03, ongeveer een halve minuut). Dit is de voorstructurering: wat het project oplevert en hoe de lessen samenhangen.
Ik zeg: "Vandaag zitten we in het eerste stuk: een gebruiker vinden en zijn probleem begrijpen. Daarna ontwerpen we, dan bouwen we in groepen met een demo in P.7, en aan het eind testen we met de gebruiker en kijken we terug."
Elke les levert een mijlpaal op; de korte versie staat op het werkblad. De beoordeling zeg ik bij de doelen (slide 8).
-->

---
layout: statement
build: lines
clicks: 1
---

# Noor vraagt: maak een app voor mijn team

Teken in één minuut wat jij zou maken.

<!--
ONTDEKKEN (0:03 tot 0:05). Eén minuut, alleen, op papier of op het wisbordje. Geen praten.
Loop rond en kijk wat leerlingen tekenen: een rooster, een chat, een scorebord, een foto-app.
Bordjes omhoog: "Hoeveel verschillende apps zie ik?" Niemand heeft Noor nog iets gevraagd.
Ik zeg nog niets over wensen of verhalen.
-->

---

# Noor zit hier. Stel haar één vraag

Per groep één vraag op een bordje. Ik kies vier.

<!--
ONTDEKKEN (0:05 tot 0:09). Ik speel Noor. Ik antwoord volgens het Noor-script uit het lesplan.
Groepen schrijven één vraag. Ik lees er vier voor en antwoord precies volgens het script: op een wens-vraag een korte oplossing, op een verhaal-vraag een verhaal met feiten.
Ik zet de vier vragen op het bord in twee kolommen, zonder de kolommen een naam te geven: "wat Noor wil" en "wat er gebeurde".
Vraag aan de klas: "Welke vraag gaf je het meeste om mee te werken?" Ik laat ze het zelf zeggen.
-->

---
clicks: 7
---

# Twee vragen, twee soorten antwoord

<Verhaal />

<!--
ONTDEKKEN (0:09 tot 0:12). Vóór elke klik voorspelt de klas: "Wat zegt Noor hier, denk je?"
Klik 1 en 2: de wens-vraag. Het antwoord is een oplossing, en die bestaat al: het rooster en de chat heeft ze.
Klik 3 tot en met 6: de verhaalvraag. Ik laat leerlingen de getallen aanwijzen: 9 van 14, 3 kinderen, 5 ouders.
Klik 7: het probleem staat niet in haar wens maar in haar verhaal. Een leerling zegt het in eigen woorden voor ik verder klik.
De klas let op de getallen in Noors verhaal. Een willekeurige leerling legt uit waarom het tweede antwoord meer oplevert dan het eerste, en een tweede leerling zegt dat in eigen woorden na.
-->

---
layout: statement
build: words
---

# Vraag niet wat iemand wil. Vraag wat er <Marker>gebeurde</Marker>

<!--
ONTDEKKEN (0:12 tot 0:13). De ontdekking in één zin, net door de klas gezegd. Een wens is een oplossing die iemand al bedacht heeft; een verhaal laat het probleem zien.
Nu krijgen de dingen een naam: gebruiker (voor wie je maakt), context (de wereld waarin hij leeft), probleem.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Interviewen: vraag naar verhalen, vind een feit
- Beschrijven: noem mensen, woorden en gegevens
- Schrijven: probleemstelling in één zin, drie toetsen

</Stagger>

<!--
DOELEN (0:13 tot 0:14). Na de ontdekking: de klas heeft het eerste doel al gevoeld.
Per doel een werkwoord en hoe je het laat zien: een verhaalvraag schrijven en een feit aanwijzen, de context op de kaart zetten, en een probleemstelling schrijven en toetsen. Daar kom ik bij de controles en het exit-ticket op terug.
Waarom: de beste code lost het verkeerde probleem niet op. Wie eerst het juiste probleem vindt, bouwt later niets voor niets.
Eén zin over het project: twaalf lessen, groepen van drie of vier, een echt product voor een echte gebruiker. Het cijfer: 70 procent samen, 30 procent voor jezelf. Alles staat op het werkblad.
Ik zeg ook de regel over AI-hulp: hulp om iets te begrijpen mag, code of een interview laten schrijven niet, en wat je overneemt staat in je logboek.
-->

---
clicks: 2
---

# Een probleem is wat misgaat

<div class="cols-2">
<div>

**Probleem**

Ouders reageren te laat.

</div>
<div v-click>

**Oplossing**

Een chat met een herinnering.

</div>
</div>

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Begin bij het probleem. Een oplossing bedenk je later.

</div>

<!--
UITLEG stap 1 (0:14 tot 0:16). Eén nieuw idee: een probleem zit in het leven van de gebruiker, een oplossing in jouw hoofd.
Klik 1: de oplossing. "Dit is wat Noor of wij bedenken. Het kan het goede zijn, maar we weten het nog niet."
Klik 2: de zin eronder. Daarna meteen CONTROLE 1.
-->

---
clicks: 1
---

# Welke zin is een probleem, geen oplossing?

<Keuze :opties="['Er moet een chat komen.', 'Kinderen staan voor niets op het veld.', 'Noor wil een herinnering sturen.', 'We maken een rooster-app.']" :goed="1" />

<!--
CONTROLE 1 (0:16 tot 0:17). Wisbordjes, tegelijk omhoog. Goed: B.
A, C en D zijn oplossingen (iets wat je maakt of doet). B is wat er misgaat in het leven van Noor.
Wie A, C of D kiest: "Kun je zien of het gelukt is? Bij B wel: er staan geen kinderen meer voor niets op het veld."
Heeft minder dan 80% het goed, dan laat ik nog twee zinnen op het bord sorteren voordat ik verderga.
-->

---
clicks: 3
---

# Drie vragen halen het verhaal naar boven

<Stagger :at="1">

- Vertel over de laatste keer dat …
- Wat deed je toen?
- En wat gebeurde er daarna?

</Stagger>

<!--
UITLEG stap 2 (0:17 tot 0:18). Eén nieuw idee: vraag naar de laatste keer, niet naar altijd. "Altijd" is een mening; "vorige week" is een verhaal met feiten.
Regel die ik erbij zeg: noem zelf geen oplossing en vraag niet "zou een app helpen?". Dat antwoord is altijd ja.
Kleine bijzaak die niet in de les komt: opnemen en toestemming vragen staat op het werkblad.
-->

---
clicks: 6
---

# Zo luister je naar een verhaal

<Gesprek naam="Daan" :regels="[
  { wie: 'ik', tekst: 'Wat is lastig aan de kantine?' },
  { wie: 'zij', tekst: 'Het is altijd druk.', denk: 'Een mening, geen verhaal. Ik vraag naar de laatste keer.' },
  { wie: 'ik', tekst: 'Vertel over afgelopen zaterdag.' },
  { wie: 'zij', tekst: 'Om twaalf uur kwamen drie teams tegelijk. De cola was op.', denk: 'Een feit: drie teams, geen voorraad.' },
  { wie: 'ik', tekst: 'Wat deed je toen?' },
  { wie: 'zij', tekst: 'Ik liep naar de supermarkt. Bij de kassa stond ik 12 minuten.', denk: 'Nog een feit. Ik noem nog geen oplossing.' },
]" />

<!--
VOORDOEN, hardop denken (0:18 tot 0:22). Ik speel de interviewer, Daan beheert de kantine van een hockeyclub. Eén klik per regel; de gedachte rechts zeg ik hardop.
Klik 1: "Ik begin met een open vraag over wat lastig is."
Klik 2: "Het is altijd druk. Dat is een mening. Daar kan ik niets mee meten. Ik vraag naar de laatste keer."
Klik 3: "Ik vraag: vertel over afgelopen zaterdag. Niet: wat is er in het algemeen gebeurd."
Klik 4: "Nu heb ik feiten: twaalf uur, drie teams, de cola was op."
Klik 5: "Ik vraag wat hij toen deed, want dan zie ik wat het kost."
Klik 6: "Twaalf minuten in de rij. Ik zeg niet: dan heb je een voorraadapp nodig. Dat noem ik later."
Slot: "Het probleem staat nog niet in één zin, maar ik heb wat ik nodig heb: te weinig voorraad op drukke momenten."
-->

---
clicks: 1
---

# Welke vraag levert een verhaal op?

<Keuze :opties="['Wat vind je van de huidige kassa?', 'Zou een app je helpen?', 'Vertel over de laatste keer dat de kassa uitviel.', 'Wat wil je dat de app kan?']" :goed="2" />

<!--
CONTROLE 2 (0:22 tot 0:24). Wisbordjes, tegelijk omhoog. Goed: C.
A vraagt om een mening, B om een ja (altijd ja), D om een wens. Alleen C vraagt om een gebeurtenis.
Heeft minder dan 80% het goed, dan schrijven we A, B en D samen om naar "de laatste keer dat ...".
-->

---
clicks: 1
---

# Interview in je groep: drie minuten

<div class="cols-2">
<div>

**Rollen**

- Interviewer
- Gebruiker (kaart)
- Schrijver

</div>
<div>

**Opdracht**

Haal het verhaal op. Schrijf het feit op dat het probleem laat zien.

</div>
</div>

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Pen neer. Schrijf het ene feit op je wisbordje.

</div>

<Timer :minuten="3" />

<!--
BEGELEIDE INOEFENING (0:24 tot 0:30). Ik doe: de voorbeeldregels van de vorige slide. Wij doen: samen de eerste vraag bedenken ("Vertel over de laatste keer dat de kantine ...", 1 minuut). Jij doet: groepen van 3 of 4, ik deel de gebruikerskaarten uit (zie lesplan). Bij vier leerlingen is de vierde de waarnemer en telt die de verhaalvragen. Stelt een groep een wensvraag, dan zeg ik de vraag niet voor maar vraag ik: "Naar welk concreet moment kun je vragen?"
Na drie minuten klik ik: CONTROLE 3 op het wisbordje. Iedereen schrijft het ene feit uit het verhaal dat het probleem laat zien (bijvoorbeeld "12 minuten in de rij"). Een feit heeft een getal, een tijd of een naam. Een mening ("het is druk") is geen feit.
Heeft minder dan 80% het goed, dan leest één groep het verhaal voor en zoekt de klas samen het feit.
Daarna bespreken we twee minuten na: "Welke vraag gaf het beste verhaal?"
-->

---
clicks: 3
---

# Elke context heeft eigen woorden en regels

<Stagger :at="1">

- Wie doet mee, en wie niet?
- Welke woorden gebruiken ze?
- Welke gegevens horen erbij?

</Stagger>

<!--
UITLEG stap 3a (0:30 tot 0:32). Eén nieuw idee: de context. Een product past alleen als het in de wereld van de gebruiker past. Dat is werken in een context (A6).
Voorbeeld Noor: betrokkenen: Noor, 14 ouders, de club. Woorden: afmelden, afgelast, "minimaal 8 spelers". Gegevens: naam, komt of komt niet, tijdstip van reageren (zoals de kaarten van C2.1).
"Een woord dat jij niet kende, is een aanwijzing dat je iets niet weet. Vraag het. Gebruik daarna haar woord, niet het jouwe."
Vwo: ook de vraag welk vak of welk onderzoek in deze context een rol speelt (werkblad, stap 3a, de vwo-regel van de contextkaart).
Ik vraag aan de klas: "Noem één woord uit Noors wereld dat een buitenstaander misschien niet kent" (bijvoorbeeld 'afgelast' of 'minimaal 8').
-->

---
clicks: 2
---

# Eén zin zegt voor wie, wanneer en wat misgaat

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

**Wie** heeft in **welke situatie** last van **wat**, waardoor **gevolg**.

</div>

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); margin-top: 26px">

Noor, trainer van een jeugdteam, weet bij regen te laat wie er komt, waardoor kinderen voor niets naar het veld gaan.

</div>

<div v-click style="margin-top: 22px; font-size: 22px; color: var(--c-forest); font-weight: 700">

Er staat geen app in. Het is een probleem, geen oplossing.

</div>

<!--
UITLEG stap 3b (0:32 tot 0:34). Eén nieuw idee: de probleemstelling is één zin met vier delen.
Klik 1: het voorbeeld. Ik wijs de vier delen aan: wie (Noor), situatie (bij regen), wat (te laat weten wie komt), gevolg (kinderen voor niets op het veld).
Klik 2: "Er staat geen app in. Dat is de proef: staat er een oplossing in, dan is het geen probleemstelling."
De drie toetsen komen op de volgende slide.
-->

---
clicks: 3
---

# Een kans voldoet aan drie toetsen

<Stagger :at="1">

- Bereikbaar: je kunt hem drie keer spreken
- Software: past in Python op een laptop
- Klein: de kern past in vier bouwronden

</Stagger>

<!--
UITLEG stap 3c (0:34 tot 0:35). Eén nieuw idee: een probleem is pas een kans voor dit project als het aan drie toetsen voldoet.
"Bereikbaar: kun je hem de komende weken drie keer spreken? Software: past dit in een Python-programma op een laptop? Klein: is de kern in vier bouwronden klaar?" Noor: ja, ja, ja. Een bekende influencer: nee op de eerste.
Dit zijn de toetsen van blad 1, stap 2. In het zelfstandig werken keur ik de keuze van elke groep hiermee goed.
CONTROLE 4 (doel 3): ik vraag op wisbordjes: "Een groep kiest een groepslid als gebruiker. Mag dat, ja of nee?" Goed: nee, de gebruiker is een echt iemand buiten de groep die je drie keer kunt spreken. Onder de 80%: lees afspraak 1 en 2 op het werkblad samen voor.
-->

---
clicks: 1
---

# Welke probleemstelling is bruikbaar?

<Keuze :opties="['Wij maken een app voor de bakkerij.', 'De bakkerij heeft een slecht systeem.', 'Een site met bestellen, chat en kaart.', 'Yara vergeet op drukke zaterdagen telefonische bestellingen, waardoor klanten soms niets krijgen.']" :goed="3" />

<!--
CONTROLE 5 (0:35 tot 0:36). Wisbordjes, tegelijk omhoog. Goed: D.
A en C bevatten alleen een oplossing, B is een mening zonder wie en zonder gevolg. D heeft wie, wat en gevolg.
Wie B kiest: "Waar kun je het aan zien? Wat gaat er precies mis?"
Minder dan 80% goed: samen zin A herschrijven met de vier delen.
-->

---

# Kies je gebruiker en schrijf je probleemstelling

- Blad 1 en 2, in de groep
- Eerste twee minuten: geen hulp
- Vast? Eerst je groep, dan ik
- Klaar? Breid je interviewplan uit

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Ik keur je gebruiker goed.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN, in de groep (0:36 tot 0:46). Begin pas als controle 2 en 5 goed gingen. Blad 1 en 2 van het werkblad.
Ik zeg de zes punten: wat (blad 1 en 2: een gebruiker kiezen, contextkaart, probleemstelling, interviewplan), hoe (in de groep, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de groep, dan ik), het werk (ik keur de gebruiker goed, wat niet af is, is huiswerk) en klaar (het interviewplan uitbreiden).
Tijden: stap 1 en 2 samen 4 minuten, stap 3 drie minuten, stap 4 drie minuten. Wat niet af is, is huiswerk.
Ik loop langs elke groep en keur de keuze van de gebruiker goed (mijlpaal 1, deel a). Drie vragen: kun je hem drie keer spreken? Is het een echt iemand buiten de groep? Past het probleem bij een programma?
-->

---

# Wat neem je mee uit deze les?

1. Wat is jullie probleemstelling in één zin? Hoe bereik je de gebruiker?
2. Schrijf een vraag die om een verhaal vraagt
3. Zijn wereld: één persoon, twee woorden, één gegeven

<!--
EXIT-TICKET (0:46 tot 0:49). Alleen, op een briefje, naam en groep erop, inleveren bij de deur.
Per vraag het doel: vraag 1 doel 3, vraag 2 doel 1, vraag 3 doel 2. Na de les noteer ik per vraag het percentage goed en fout (zie het lesplan).
Vraag 2 is goed als hij om een concrete gebeurtenis vraagt, bijvoorbeeld "Vertel over de laatste keer dat ..." of "Wat gebeurde er de laatste keer dat ...?". Vraag 1 is goed als de zin wie, situatie, wat en gevolg heeft en geen oplossing noemt. Vraag 3 is goed als de woorden echt uit de wereld van de gebruiker komen en niet uit informatica.
-->

---
layout: end
---

# Eerst praten, dan bouwen

Huiswerk: interview je gebruiker

<!--
AFSLUITING (0:49 tot 0:50). Huiswerk: het interview, minstens twee verhalen, met toestemming. Het interviewblad (werkblad blad 3) mee naar de volgende les.
Volgende les P.2: we maken van jullie verhalen eisen. Wie het interview niet heeft kunnen doen, meldt dat vóór de volgende les (zie het lesplan).
-->
