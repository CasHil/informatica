---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "E1.4 Het besturingssysteem"
info: Informatica havo/vwo, domein E Architectuur, subdomein E1 Decompositie.
layout: cover
transition: slide-left
---

# Wie beheert de computer?

Het besturingssysteem

<!--
Les E1.4. Vorige les: E1.3 Ophalen en uitvoeren. Volgende les: E1.5 Van broncode naar machinecode.
Klaarleggen: wisbordjes en stiften, werkblad E1.4 (één per leerling), exit-tickets.
Voor het rollenspel: een bord met een raster van 12 vakjes (3 rijen van 4, genummerd 1 tot en met 12), vier spelkaartjes ronde 1, vier spelkaartjes ronde 2 en een beheerderskaart (zie lesplan, Materiaal).
-->

---
clicks: 1
---

# Hoeveel instructies voert één processor tegelijk uit?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Eén', 'Zoveel als er programma\'s open staan', 'Honderd', 'Dat hangt af van het geheugen']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit E1.3: ophalen, decoderen, uitvoeren, steeds één instructie.
Iedereen schrijft, op mijn teken tegelijk omhoog. Daarna pas klikken.
Wie B kiest, denkt dat de processor per programma werkt: dat is precies wat we straks onderzoeken.
Tweede vraag mondeling, uit D1.7: "Wat doe je als je programma in een oneindige lus blijft hangen?" (je stopt het met de stopknop). Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
Was minder dan 80% goed bij vraag 2 van het exit-ticket van E1.3, dan leg ik de drie stappen in één minuut opnieuw uit en laat ik de klas uitvoeren: cel 0 LAAD 5, cel 1 BEWAAR 6, cel 2 STOP, cel 5 bevat 4 (cel 6 wordt 4).
Zeg na de klik: "Ik heb nu een muziekspeler, een chat en een spel open. Hoe kan dat dan allemaal tegelijk?" Laat dit even hangen, het spel begint op de volgende slide.
-->

---

# Eén processor, vier programma's. Wie mag?

- Elk programma heeft een kaartje met drie stappen
- Roep je stap naar de processor
- De processor schrijft één stap tegelijk
- Programma's mogen zelf niet bij het bord

<!--
ONTDEKKEN, ronde 1 (0:04 tot 0:07). Rollenspel, zie lesplan.
Zes leerlingen naar voren: processor (met stift), Muziek, Chat, Spel, Tekst en een waarnemer die alles hardop turft. Rest van de klas kijkt en schrijft op wat misgaat.
Geef de vier programma's hun kaartje ronde 1 (met vakjes die elkaar overlappen) en laat ze tegelijk roepen. Niet ingrijpen. Het bord loopt vol met overschreven letters.
Vraag na afloop: "Wat staat er nu in vakje 3? Van wie is dat?" Nog niets uitleggen.
-->

---

# Ronde 2: nu is er een beheerder

- De beheerder geeft om de beurt één stap vrij
- Elk programma krijgt eigen vakjes
- Schrijft iemand in andermans vakje? Stop

<!--
ONTDEKKEN, ronde 2 (0:07 tot 0:11). Bord schoonmaken. Een zevende leerling krijgt de beheerderskaart.
Programmakaartjes ronde 2 zeggen "mijn eerste, tweede, derde vakje": de beheerder wijst de echte vakjes aan (Muziek 1 tot 3, Chat 4 tot 6, Spel 7 tot 9, Tekst 10 tot 12).
De beheerder geeft de beurten in vaste volgorde Muziek, Chat, Spel, Tekst. Het kaartje van Spel heeft in stap 2 stiekem "vakje 5". Als de beheerder zijn regel volgt, stopt hij Spel.
Niet voorzeggen. Loop langs de leerlingen die kijken en vraag: "Wat doet de beheerder dat de processor niet doet?"
-->

---
layout: statement
---

# Wat deed de beheerder?

<!--
ONTDEKKEN, nabespreking (0:11 tot 0:12). Laat drie of vier leerlingen antwoorden en schrijf op het bord.
Verwacht: "hij bepaalde wie aan de beurt was", "hij gaf iedereen eigen vakjes", "hij stopte Spel".
Vraag door als er maar één ding genoemd wordt: "En wat gebeurde er met Spel?"
Nog niet naar de volgende slide voor er minstens twee dingen op het bord staan.
-->

---
layout: statement
build: words
---

# Zo'n beheerder heet het <Marker>besturingssysteem</Marker>

<!--
ONTDEKKEN, naam (0:12 tot 0:13). De ontdekking krijgt een naam. Koppel terug: "beurten verdelen" en "geheugen verdelen" stonden net op het bord.
Noem één voorbeeld: Windows, macOS, Linux, Android, iOS.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen: hoe programma's tegelijk lijken te draaien
- Noemen: de vier taken van het besturingssysteem
- Aanwijzen: de laag van het besturingssysteem

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen na het spel: de leerlingen hebben beurten en eigen vakjes zelf gevonden.
Waarom dit ertoe doet: elk programma dat je draait, vraagt het besturingssysteem om hulp. Wie dat snapt, snapt ook waarom een app kan vastlopen zonder dat de hele computer stopt.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria voor het exit-ticket.
Doel 1 controleer ik met controle 1, doel 2 met controle 2, 3 en 5, doel 3 met controle 4 en het exit-ticket.
-->

---
clicks: 9
---

# Zo lijkt alles tegelijk te gebeuren

<Beurten />

<!--
UITLEG stap 1 (0:14 tot 0:17). Eén nieuw idee: beurten. Eerst voorspellen, dan klikken.
Voor de eerste klik: "Muziek heeft 3 beurten nodig, Chat 2, Spel 4. Wie is na Muziek aan de beurt?" Laat de klas voorspellen.
Eén klik is één beurt. Zeg bij klik 3: "Nu hebben ze alle drie een keer gehad. Nu begint de ronde opnieuw."
Bij klik 5 (Chat is klaar): "Chat hoeft niet meer, de rest gaat door." Bij klik 9: alle drie klaar.
Na de laatste klik verklaart een leerling (naamstokje) waarom het lijkt alsof alles tegelijk gebeurt; de klas let op wie elke beurt de processor heeft.
Zeg erbij: in het echt duurt een beurt enkele milliseconden, dus de processor wisselt honderden keren per seconde. Daardoor zie jij geen haperingen.
Moderne processors hebben meerdere kernen, elke kern doet één ding tegelijk. Er zijn altijd meer programma's dan kernen. Meer niet; dieper bij vwo-opdracht 5.
-->

---
clicks: 1
---

# Spel en muziek lopen tegelijk. Wat gebeurt er echt?

<Keuze :opties="['Beide rekenen op precies hetzelfde moment', 'De processor wisselt razendsnel van beurt', 'Het geheugen rekent mee', 'Eén programma staat echt stil']" :goed="1" />

<!--
CONTROLE 1 (0:17 tot 0:18), doel 1. Wisbordjes, tegelijk omhoog.
Wie A kiest, denkt dat één processor twee dingen tegelijk kan: terug naar de slide met de beurten, klik 1 tot 3 nog een keer.
Wie C kiest, verwart geheugen met processor (E1.2): het geheugen bewaart, de processor rekent.
Wie D kiest, ziet dat er steeds maar één werkt, maar vergeet dat het wisselen heel snel gaat.
Minder dan 80% goed: slide 8 nog een keer, klik 1 tot 3; de klas zegt bij elke klik wie de processor heeft en wie wacht.
-->

---
clicks: 4
---

# Elk programma krijgt eigen geheugen

<Vakken />

<!--
UITLEG stap 2 (0:18 tot 0:20). Eén nieuw idee: eigen geheugen. Dit is wat de klas in ronde 2 zag.
Klik 1 en 2: "Het besturingssysteem verdeelt de vakjes: drie per programma, net als de beheerder in ronde 2." Klik 3: voorspel eerst: "Wat doet het besturingssysteem als Spel in een vakje van Chat schrijft?" Dan pas klikken.
De klas let op wat er met de vakjes van Chat gebeurt; na klik 4 verklaart een leerling waarom Chat niets merkt.
Klik 4: het besturingssysteem stopt Spel, de vakjes 7 tot 9 zijn weer vrij. Chat merkt niets. Dit is waarom één programma dat crasht niet de hele computer meeneemt.
Nog niet erbij: virtueel geheugen, hoeveel geheugen een programma krijgt.
-->

---
clicks: 1
---

# Spel schrijft in vakjes van Chat. Wat doet het besturingssysteem?

<Keuze :opties="['Het laat het gebeuren', 'Het geeft Chat nieuwe vakjes', 'Het weigert en stopt Spel', 'Het start de computer opnieuw']" :goed="2" />

<!--
CONTROLE 2 (0:20 tot 0:21), doel 2 (geheugen). Wisbordjes.
Wie A kiest, ziet het besturingssysteem als toeschouwer: terug naar ronde 2, wat deed de beheerder met het kaartje van Spel?
Wie B kiest, wil het slachtoffer helpen in plaats van de dader tegen te houden.
Wie D kiest, denkt dat één fout altijd de hele computer stillegt. Dat gebeurt alleen als het besturingssysteem zelf crasht.
Minder dan 80% goed: ronde 2 in drie zinnen navertellen met de klas.
-->

---
clicks: 5
---

# Een app vraagt het besturingssysteem om hulp

<Keten />

<!--
VOORDOEN, hardop denken (0:21 tot 0:26). Eén klik per denkstap. Lees de gedachte voor en vul aan met de zinnen uit het lesplan.
Voor klik 1: "De foto-app wil een foto bewaren. Mag hij zelf bij de schijf?" Klas voorspelt met duim omhoog of omlaag.
Benoem bij elke klik de laag: toepassingslaag (de app), logische laag (het besturingssysteem), fysieke laag (de opslag).
De klas let op welke laag aan de beurt is. Na klik 5 verklaart een leerling (naamstokje) waarom de app niet zelf bij de schijf mag; een tweede leerling zegt het in eigen woorden na.
Verbinding: dit is het pad van Opslaan in Word uit E1.1, nu met de taak van het besturingssysteem erbij.
Het besturingssysteem is de tussenpersoon. Dat geldt ook voor een printer of een scherm: de app praat nooit rechtstreeks met de hardware.
Nog niet erbij: wat een stuurprogramma (driver) precies is; noem het woord alleen bij de printer als een leerling het kent.
-->

---
clicks: 4
---

# Het besturingssysteem heeft vier taken

<Stagger :at="1">

- Processor: beurten verdelen
- Geheugen: eigen vakjes geven
- Bestanden: opslaan en terugvinden
- Apparaten: printer, scherm en toetsenbord

</Stagger>

<!--
UITLEG samenvatting (0:26 tot 0:27). Geen nieuw idee, het zijn de dingen die de klas net zag, op een rij gezet.
Beurten en geheugen kwamen uit het spel, bestanden en apparaten uit het voorbeeld met de foto.
Vraag bij elke klik: "Waar zagen we dat?"
-->

---
clicks: 1
---

# Je sluit een beamer aan en er komt beeld. Welke taak?

<Keuze :opties="['Processor verdelen', 'Geheugen beheren', 'Bestanden beheren', 'Apparaten aansturen']" :goed="3" />

<!--
CONTROLE 3 (0:27 tot 0:28), doel 2 (de vier taken). Wisbordjes.
Wie B kiest, denkt aan "geheugen" omdat het beeld in beeldgeheugen staat: het gaat hier om de aansluiting zelf.
Wie C kiest, denkt aan een bestand omdat er iets "getoond" wordt: er wordt geen bestand opgeslagen of gezocht.
Wie A kiest, kent de vier taken nog niet uit het hoofd: laat de vier taken nog een keer zien.
-->

---
clicks: 1
---

# In welke laag werkt het besturingssysteem?

<Keuze :opties="['Fysieke laag', 'Logische laag', 'Toepassingslaag', 'In geen enkele laag']" :goed="1" />

<!--
CONTROLE 4 (0:28 tot 0:29), doel 3. Wisbordjes.
Wie A kiest, denkt dat het besturingssysteem hardware is omdat de computer zonder niet werkt. Terug naar slide Keten: de opslag is de fysieke laag.
Wie C kiest, verwart het met de apps die je zelf gebruikt. Vraag: "Welke app open jij zelf? Het besturingssysteem start je niet zelf."
Wie D kiest, heeft de drie lagen uit E1.1 nog niet paraat: kort herhalen.
-->

---

# Samen: welke taak is dit?

- Muziek en browser lijken tegelijk te werken → <v-click>Processor</v-click>
- Een spel schrijft in andermans geheugen → <v-click>Geheugen</v-click>
- Je zet een werkstuk in een map → <v-click>Bestanden</v-click>
- Je steekt een usb-stick in → <v-click>Apparaten</v-click>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:29 tot 0:35). Werkblad opdracht 1.
Ik doe: regel 1, denk hardop: "Twee programma's, één processor: dat gaat over beurten. Dus processor."
Wij doen: regel 2 en 3, klas zegt voor, ik schrijf op het bord.
Jij doet: regel 4 op het wisbordje. Daarna klikken: het antwoord (Apparaten).
Daarna de leerlingen alleen opdracht 1e en 1f laten doen. Klaar als ongeveer 80% regel 4 goed heeft.
Valt het tegen: regel 4 met de klas nog eens hardop doen en één extra situatie bedenken.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 1e, 1f, 2 en 3
- Vwo: 2, 3 en 5
- Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Begin aan opdracht 4. Ik kijk mee.

</div>

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Alleen starten als controle 5 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; opdracht 4 en 6 doe je thuis) en klaar (begin aan opdracht 4).
Wie bij controle 4 of 5 onder de balk zat, werkt eerst met mij aan opdracht 1e en 1f. Ik vraag bij opdracht 2 "Wat is je volgende stap?" en bij opdracht 3 "Hoe controleer je dat?".
Ik loop rond en kijk eerst bij de leerlingen die bij de wisbordjes twijfelden.
Opdracht 4 (Taakbeheer) en opdracht 6 (Python) hebben een computer nodig en zijn huiswerk.
-->

---

# Laat zien wat je meeneemt

1. Je typt terwijl muziek speelt, op één processor. Hoe kan dat?
2. Noem drie taken van het besturingssysteem.
3. In welke laag werkt het besturingssysteem, en wat zit erboven en eronder?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1. De processor wisselt razendsnel van beurt tussen de programma's (doel 1). 2. Drie van: beurten verdelen, geheugen verdelen, bestanden beheren, apparaten aansturen (doel 2). 3. Logische laag; erboven de toepassingslaag, eronder de fysieke laag (doel 3).
Ik sorteer de briefjes na de les op vraag 1 en noteer per antwoord het percentage. Is minder dan 80% goed bij vraag 1, dan begin ik E1.5 met één minuut extra over de beurten.
-->

---
layout: end
---

# Hoe wordt print(a) machinecode?

Volgende les: van broncode naar machinecode

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op E1.5. De processor begrijpt alleen machinecode. Jouw Python-programma is geen machinecode. Wie vertaalt?
-->
