---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "E1.4 Wat doet het besturingssysteem?"
info: Informatica havo/vwo, domein E Architectuur, subdomein E1 Decompositie.
layout: cover
---

# Wat doet het besturingssysteem?

Wie beheert de computer?

<!--
Les E1.4. Vorige les: E1.3 Hoe een processor je programma uitvoert. Volgende les: E1.5 Van Python-code naar machinecode.
Klaarleggen: wisbordjes en stiften, werkblad E1.4 (één per leerling), exit-tickets.
Voor het rollenspel: een bord met een raster van 12 vakjes (3 rijen van 4, genummerd 1 tot en met 12), vier spelkaartjes ronde 1, vier spelkaartjes ronde 2 en een beheerderskaart (zie lesplan, Materiaal).
-->

---
clicks: 1
---

# Hoeveel opdrachten voert één processor tegelijk uit?

<Keuze :opties="['Eén', 'Zoveel als er programma\'s open staan', 'Honderd', 'Dat hangt af van het geheugen']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit E1.3: ophalen, decoderen, uitvoeren, steeds één instructie.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Wie B kiest, denkt dat de processor per programma werkt: dat is precies wat we straks onderzoeken.
Tweede vraag mondeling, uit D1.7: "Wat doe je als je programma in een oneindige lus blijft hangen?" (je stopt het met de stopknop). Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
Was minder dan 80% goed bij vraag 2 van het exit-ticket van E1.3, dan leg ik de drie stappen in één minuut opnieuw uit en laat ik de klas uitvoeren: cel 0 LAAD 5, cel 1 BEWAAR 6, cel 2 STOP, cel 5 bevat 4 (cel 6 wordt 4).
Na de klik zeg ik: "Ik heb nu een muziekspeler, een chat en een spel open. Hoe kan dat dan allemaal tegelijk?" Ik laat de vraag even open. Het spel begint op de volgende slide.
-->

---

# Eén processor, vier programma's. Wie mag?

- Elk programma heeft een kaartje met drie stappen
- Roep je stap naar de processor
- De processor schrijft één stap tegelijk
- Programma's mogen zelf niet bij het bord

<!--
ONTDEKKEN, ronde 1 (0:04 tot 0:07). Rollenspel, zie lesplan.
Zes leerlingen naar voren: processor (met stift), Muziek, Chat, Spel, Tekst en een waarnemer die alles hardop turft. De rest van de klas kijkt en schrijft op wat misgaat.
Ik geef de vier programma's hun kaartje ronde 1 (met vakjes die elkaar overlappen) en laat ze tegelijk roepen. Ik grijp niet in. Het bord loopt vol met overschreven letters.
Ik vraag na afloop: "Wat staat er nu in vakje 3? Van wie is dat?" Ik leg nog niets uit.
-->

---

# Ronde 2: nu is er een beheerder

- De beheerder geeft om de beurt één stap vrij
- Elk programma krijgt eigen vakjes
- Schrijft iemand in andermans vakje? Stop

<!--
ONTDEKKEN, ronde 2 (0:07 tot 0:11). Ik maak het bord schoon. Een zevende leerling krijgt de beheerderskaart.
Programmakaartjes ronde 2 zeggen "mijn eerste, tweede, derde vakje": de beheerder wijst de echte vakjes aan (Muziek 1 tot 3, Chat 4 tot 6, Spel 7 tot 9, Tekst 10 tot 12).
De beheerder geeft de beurten in vaste volgorde Muziek, Chat, Spel, Tekst. Het kaartje van Spel heeft in stap 2 stiekem "vakje 5". Als de beheerder zijn regel volgt, stopt hij Spel.
Ik zeg niets voor. Ik loop langs de leerlingen die kijken en vraag: "Wat doet de beheerder dat de processor niet doet?"
-->

---
layout: statement
---

# Wat deed de beheerder?

Noem iets wat de processor in ronde 1 niet deed.

<!--
ONTDEKKEN, nabespreking (0:11 tot 0:12). Ik laat drie of vier leerlingen antwoorden en schrijf het op het bord.
Verwacht: "hij bepaalde wie aan de beurt was", "hij gaf iedereen eigen vakjes", "hij stopte Spel".
Ik vraag door als er maar één ding genoemd wordt: "En wat gebeurde er met Spel?"
Ik ga pas naar de volgende slide als er minstens twee dingen op het bord staan.
-->

---
layout: statement
build: words
---

# Zo'n beheerder heet het <Marker>besturingssysteem</Marker>

<!--
ONTDEKKEN, naam (0:12 tot 0:13). De ontdekking krijgt een naam. Ik koppel terug: "beurten verdelen" en "geheugen verdelen" stonden net op het bord.
Ik noem één voorbeeld: Windows, macOS, Linux, Android, iOS.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen hoe programma's tegelijk lijken te draaien
- De vier taken van het besturingssysteem noemen
- De laag van het besturingssysteem aanwijzen

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen na het spel: de leerlingen hebben beurten en eigen vakjes zelf gevonden.
Waarom dit ertoe doet: elk programma dat je draait, vraagt het besturingssysteem om hulp. Wie dat snapt, snapt ook waarom een app kan vastlopen zonder dat de hele computer stopt.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria voor het exit-ticket.
Doel 1 controleer ik met controle 1, doel 2 met controle 2, 3 en 5, doel 3 met controle 4 en het exit-ticket.
-->

---
clicks: 9
---

# Zo lijkt alles tegelijk te gebeuren

<Beurten />

<!--
UITLEG stap 1 (0:14 tot 0:17). Eén nieuw idee: beurten. De klas voorspelt eerst, daarna klik ik.
Voor de eerste klik: "Muziek heeft 3 beurten nodig, Chat 2, Spel 4. Wie is na Muziek aan de beurt?" Ik laat de klas voorspellen.
Eén klik is één beurt. Ik zeg bij klik 3: "Nu hebben ze alle drie een keer gehad. Nu begint de ronde opnieuw."
Bij klik 5 (Chat is klaar): "Chat hoeft niet meer, de rest gaat door." Bij klik 9: alle drie klaar.
Na de laatste klik verklaart een leerling (naamstokje) waarom het lijkt alsof alles tegelijk gebeurt; de klas let op wie elke beurt de processor heeft.
Ik zeg erbij: in het echt duurt een beurt enkele milliseconden, dus de processor wisselt honderden keren per seconde. Daardoor zie jij geen haperingen.
Ik zeg: "Een kern doet één ding tegelijk. Deze computer heeft één kern. Je telefoon heeft er meer, maar er zijn altijd nog meer programma's." Meer niet; dieper bij vwo-opdracht 5.
-->

---
clicks: 1
---

# Spel en muziek lopen tegelijk. Wat gebeurt er echt?

Deze computer heeft één processor, met één kern.

<Keuze :opties="['Beide rekenen op precies hetzelfde moment', 'De processor wisselt razendsnel van beurt', 'Het geheugen rekent mee', 'Eén programma wacht tot het andere helemaal klaar is']" :goed="1" />

<!--
CONTROLE 1 (0:17 tot 0:18), doel 1. De bordjes gaan tegelijk omhoog.
Wie A kiest, denkt dat één processor twee dingen tegelijk kan: dan ga ik terug naar de slide met de beurten en speel ik klik 1 tot 3 nog een keer af.
Wie C kiest, verwart geheugen met processor (E1.2): het geheugen bewaart, de processor rekent.
Wie D kiest, denkt dat programma's na elkaar worden afgemaakt en mist dat ze om de beurt een kort stukje krijgen.
Heeft minder dan 80% het goed, dan speel ik slide 8 nog een keer af, klik 1 tot 3. Bij elke klik zegt de klas wie de processor heeft en wie wacht.
Meteen daarna, duim omhoog of omlaag: "Muziek heeft één beurt gehad. Is Muziek nu helemaal uitgevoerd?" (nee)
-->

---
clicks: 4
---

# Elk programma krijgt eigen geheugen

<Vakken />

<!--
UITLEG stap 2 (0:18 tot 0:20). Eén nieuw idee: eigen geheugen. Dit is wat de klas in ronde 2 zag.
Klik 1 en 2: "Het besturingssysteem verdeelt de vakjes: drie per programma, net als de beheerder in ronde 2." Voor klik 3 laat ik de klas voorspellen: "Wat doet het besturingssysteem als Spel in een vakje van Chat schrijft?" Dan pas klikken.
De klas let op wat er met de vakjes van Chat gebeurt; na klik 4 verklaart een leerling waarom Chat niets merkt.
Klik 4: het besturingssysteem stopt Spel, de vakjes 7 tot 9 zijn weer vrij. Chat merkt niets. Daarom neemt één programma dat crasht niet de hele computer mee.
Ik laat virtueel geheugen en de hoeveelheid geheugen per programma nog weg.
-->

---
clicks: 1
---

# Spel schrijft in vakjes van Chat. Wat doet het besturingssysteem?

<Keuze :opties="['Het laat het gebeuren', 'Het geeft Chat nieuwe vakjes', 'Het weigert en stopt Spel', 'Het start de computer opnieuw']" :goed="2" />

<!--
CONTROLE 2 (0:20 tot 0:21), doel 2 (geheugen). Iedereen houdt het bordje tegelijk omhoog.
Wie A kiest, ziet het besturingssysteem als toeschouwer: dan vraag ik wat de beheerder in ronde 2 met het kaartje van Spel deed.
Wie B kiest, wil het slachtoffer helpen in plaats van de dader tegen te houden.
Wie D kiest, denkt dat één fout altijd de hele computer stillegt. Dat gebeurt alleen als het besturingssysteem zelf crasht.
Heeft minder dan 80% het goed, dan vertel ik ronde 2 in drie zinnen na, samen met de klas.
-->

---
clicks: 5
---

# Een app vraagt het besturingssysteem om hulp

<Keten />

<!--
VOORDOEN, hardop denken (0:21 tot 0:26). Bij elke klik hoort één denkstap, die ik hardop zeg.
Voor klik 1: "De foto-app wil een foto bewaren. Mag hij zelf bij de schijf?" De klas voorspelt met duim omhoog of omlaag.
Klik 1: "De foto-app wil foto.jpg bewaren. Dat is de toepassingslaag. Maar de app mag niet zelf bij de opslag, dus hij vraagt het besturingssysteem."
Klik 2: "Het besturingssysteem zit in de logische laag. Het controleert eerst: mag dit programma schrijven, is er plek, in welke map moet het?"
Klik 3: "Pas als alles klopt, geeft het de opslag de opdracht: schrijf dit op blok 120. De opslag is de fysieke laag."
Klik 4: "De opslag meldt: klaar. Het besturingssysteem onthoudt waar de foto staat."
Klik 5: "Het besturingssysteem meldt aan de app: gelukt. Jij ziet Opgeslagen."
De klas let op welke laag aan de beurt is. Na klik 5 verklaart een leerling (naamstokje) waarom de app niet zelf bij de schijf mag; een tweede leerling zegt het in eigen woorden na.
Dit is het pad van Opslaan in Word uit E1.1, nu met de taak van het besturingssysteem erbij.
Het besturingssysteem is de tussenpersoon. Dat geldt ook voor een printer of een scherm: de app praat nooit rechtstreeks met de hardware.
Ik leg nog niet uit wat een stuurprogramma (driver) precies is. Ik noem het woord alleen bij de printer als een leerling het kent.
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
UITLEG samenvatting (0:26 tot 0:27). Geen nieuw idee: dit zijn de dingen die de klas net zag, op een rij.
Beurten en geheugen kwamen uit het spel, bestanden en apparaten uit het voorbeeld met de foto.
Ik vraag bij elke klik: "Waar zagen we dat?"
-->

---
clicks: 1
---

# Je sluit een beamer aan en er komt beeld. Welke taak?

<Keuze :opties="['Processor verdelen', 'Geheugen beheren', 'Bestanden beheren', 'Apparaten aansturen']" :goed="3" />

<!--
CONTROLE 3 (0:27 tot 0:28), doel 2 (de vier taken). Iedereen houdt het bordje tegelijk omhoog.
Wie B kiest, denkt aan "geheugen" omdat het beeld in beeldgeheugen staat: het gaat hier om de aansluiting zelf.
Wie C kiest, denkt aan een bestand omdat er iets "getoond" wordt: er wordt geen bestand opgeslagen of gezocht.
Wie A kiest, kent de vier taken nog niet uit het hoofd. Ik laat de vier taken nog een keer zien.
Meteen daarna, duim omhoog of omlaag: "Is een app starten zelf een van de vier taken?" (nee)
-->

---
clicks: 1
---

# In welke laag werkt het besturingssysteem?

<Keuze :opties="['Fysieke laag', 'Logische laag', 'Toepassingslaag', 'In geen enkele laag']" :goed="1" />

<!--
CONTROLE 4 (0:28 tot 0:29), doel 3. Iedereen houdt het bordje tegelijk omhoog.
Wie A kiest, denkt dat het besturingssysteem hardware is omdat de computer zonder niet werkt. Dan ga ik terug naar de slide met de keten: de opslag is de fysieke laag.
Wie C kiest, verwart het met de apps die je zelf gebruikt. Ik vraag: "Welke app open jij zelf? Het besturingssysteem start je niet zelf."
Wie D kiest, heeft de drie lagen uit E1.1 nog niet paraat. Dan herhaal ik ze kort.
Meteen daarna, duim omhoog of omlaag: "Is Word een besturingssysteem?" (nee)
-->

---
clicks: 5
---

# Een app vraagt het DBMS om gegevens

<DbmsReis />

<!--
UITLEG DBMS (0:29 tot 0:31). Eén nieuw idee: ook in de logische laag zit software tussen een app en zijn gegevens: het DBMS (database management system). Dit is dezelfde gedachte als bij het besturingssysteem: de app praat niet zelf met de opslag.
Klik 0: "Een webshop bewaart producten in een database." Klik 1: "De app vraagt het DBMS in SQL: geef naam en prijs van product 7." Klik 2: "Het DBMS controleert en zoekt uit waar het staat." Klik 3: "Het DBMS leest het bestand, via het besturingssysteem." Klik 4: "Antwoord terug: Trui, 49 euro." Klik 5: "Een tweede app gebruikt hetzelfde DBMS."
Controlevraag, mondeling (naamstokje): "In welke laag zit het DBMS?" (logische laag). "Waarom zoekt de app niet zelf in de bestanden?" (dan moet elke app weten hoe de bestanden zijn opgebouwd, en twee apps kunnen elkaar in de weg zitten).
Ik zeg erbij: de logische laag bevat het besturingssysteem, de vertalers (E1.5), het DBMS en het netwerk (E1.6). Nog niet: hoe een DBMS intern werkt, SQL leren (dat is domein C).
Nieuw geval, op de wisbordjes: "Een chat-app bewaart alle berichten in een database. In welke laag zit het DBMS dat ze opzoekt?" Goed: de logische laag.
-->

---

# Samen: welke taak is dit?

Werkblad opdracht 1: Processor, Geheugen, Bestanden of Apparaten?

- Muziek en browser lijken tegelijk te werken → <v-click>Processor</v-click>
- Een spel schrijft in andermans geheugen → <v-click>Geheugen</v-click>
- Je zet een werkstuk in een map → <v-click>Bestanden</v-click>
- Je steekt een usb-stick in → <v-click>Apparaten</v-click>

<!--
Nu deel ik het werkblad uit: de vier taken staan erop.
BEGELEIDE INOEFENING en CONTROLE 5 (0:31 tot 0:37). Werkblad opdracht 1.
Ik doe situatie 1 en denk hardop: "Twee programma's, één processor: dat gaat over beurten. Dus processor."
Wij doen situatie 2 en 3: de klas zegt het antwoord en ik schrijf het op het bord. Loopt iemand vast, dan help ik met een vraag: "Wat weet je nu al?"
Jij doet situatie 4 op het wisbordje. Daarna klik ik: het antwoord (Apparaten).
Daarna doen de leerlingen alleen situatie 5 en 6. Ik ga verder als ongeveer 80% situatie 4 goed heeft.
Valt het tegen, dan doe ik situatie 4 met de klas nog eens hardop en bedenken we één extra situatie.
Vwo die situatie 4 goed heeft, slaat 5 en 6 over en begint aan opdracht 2.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 1 afmaken, 2 en 3
- Vwo: opdracht 2 en 5
- De eerste twee minuten werk je alleen
- Vast? Hint, dan je buur, dan ik

Klaar? Havo: 5 of 7. Vwo: 7. Thuis: opdracht 4, vwo ook 5 afmaken en 6.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als controle 5 goed ging.
Ik zeg wat er op de slide staat en wijs de timer aan. Opdracht 4 (en voor vwo 6) is huiswerk: daar is een computer voor nodig. Vwo mag 5d en 5e ook thuis doen. Wie een controlevraag miste, maakt ook opdracht 3.
Wie bij controle 4 of 5 onder de 80% zat, werkt eerst met mij aan situatie 5 en 6 van opdracht 1. Ik vraag bij opdracht 2 "Wat is je volgende stap?" en bij opdracht 3 "Hoe controleer je dat?".
Ik loop rond en kijk eerst bij de leerlingen die bij de wisbordjes twijfelden.
Opdracht 4 (Taakbeheer) en opdracht 6 (Python) hebben een computer nodig en zijn huiswerk.
-->

---

# Wat neem je mee uit deze les?

Schrijf op een briefje, met je naam erop.

1. Je typt terwijl muziek speelt, op één processor. Hoe kan dat?
2. Noem drie taken van het besturingssysteem.
3. In welke laag werkt het besturingssysteem, en wat zit erboven en eronder?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. De processor wisselt razendsnel van beurt tussen de programma's (doel 1). 2. Drie van: beurten verdelen, geheugen verdelen, bestanden beheren, apparaten aansturen (doel 2). 3. Logische laag; erboven de toepassingslaag, eronder de fysieke laag (doel 3).
Ik sorteer de briefjes na de les op vraag 1 en noteer per antwoord het percentage. Is bij vraag 1 minder dan 80% goed, dan begin ik E1.5 met één minuut extra over de beurten.
-->

---
layout: end
---

# Hoe wordt print(a) machinecode?

Volgende les: van Python-code naar machinecode

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op E1.5. De processor begrijpt alleen machinecode. Jouw Python-programma is geen machinecode. Wie vertaalt?
-->
