---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "F4.2 Veilig werken met afspraken en gewoontes"
info: Informatica havo/vwo, domein F Interactie, subdomein F4 Security.
layout: cover
---

# Veilig werken met afspraken en gewoontes

Acht leden, één wachtwoord. Wat gaat er mis?

<!--
Les F4.2. Vorige les: F4.1 (social engineering). Daarna volgt het eindproject (P.1); deze les bouwt daar niet op voort.
Klaarleggen: wisbordjes en stiften, werkblad F4.2 (één per leerling), exit-tickets. Deel het werkblad pas uit bij slide 16.
Vooraf: kijk bij de exit-tickets van F4.1 (vraag 2) of de klas "stop, controleer, meld" nog kent.
-->

---

# Noem een hefboom en een technische maatregel

Schrijf beide op je wisbordje. Een hefboom uit vorige les, een maatregel uit de lessen over beveiliging.

<!--
VOORKENNIS (0:00 tot 0:04). Iedereen schrijft twee woorden op en houdt het bordje op mijn teken tegelijk omhoog.
Goed uit F4.1: haast, autoriteit, angst, beloning, vertrouwdheid. Goed uit E2 (E2.2 en E2.3): versleuteling, hash met zout, de tweede stap (tweestapsverificatie), updates, firewall, back-up. Toegangsbeheer en logbestanden komen niet uit E2: reken ze goed als bonus, ze komen in de les.
Ik vraag twee leerlingen: "En hoe hangen die twee samen?" Antwoord: een aanvaller omzeilt de techniek via de mens. Dat is het punt van vandaag, aan de andere kant: wat doet een club eraan?
Wie niets kan noemen uit E2: dat is een signaal voor slide 7, daar komen tweede stap en updates kort terug.
Naamstokje, minstens drie seconden wachten, een tweede leerling herhaalt het antwoord in eigen woorden.
-->

---

# Fotoclub: één account, acht leden

De voorzitter maakt drie regels voor het wachtwoord:

- 16 tekens met een symbool
- Elke maand een nieuw wachtwoord
- Nooit opschrijven

Hoeveel van de acht volgen dit na een half jaar? Schrijf een getal van 0 tot 8.

<!--
ONTDEKKEN (0:04 tot 0:07). Ik lees de situatie voor: een schoolclub deelt één account bij een fotoservice, en de voorzitter bedacht drie regels.
Iedereen schrijft een getal op het wisbordje, tegelijk omhoog. Ik schrijf de getallen op het bord.
Ik vraag: "Wat doet iemand die het niet volhoudt?" Ik neem twee antwoorden op en geef nog niets weg.
-->

---
clicks: 5
---

# Welke weg kiest een lid met haast?

<MinsteWeerstand />

<!--
ONTDEKKEN (0:07 tot 0:11). Eén klik per weg. Voor klik 3 laat ik voorspellen: "Welke weg nemen de meeste leden na een week?"
Klik 1: de weg volgens de regel: zes stappen, en elke maand opnieuw. Klik 2: de omweg met het geeltje: drie stappen.
De klas let op het aantal stappen per weg. Ze stemt op het wisbordje: regel of geeltje, voordat ik klik. Klik 3: de omweg wint, de regel bestaat nog wel, maar niemand volgt hem. Een leerling legt uit waarom de omweg wint.
Klik 4: een wachtwoordmanager (een programma dat wachtwoorden bewaart en invult; jij onthoudt er één): twee stappen. Klik 5: nu is veilig ook het makkelijkst. Dat is de ontdekking: leden zijn niet lui of slecht, mensen nemen de weg met de minste moeite.
-->

---
layout: statement
build: words
---

# De veilige weg moet de <Marker>makkelijkste</Marker> zijn

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking in één zin. Een regel die tegen onze natuur ingaat (gemak, haast, vergeten), verliest.
Een goede afspraak maakt het veilige pad het gemakkelijke pad, en laat de techniek het zware werk doen.
CONTROLE 1 (doel 2): ik vraag op wisbordjes: "Is het gebruiken van een wachtwoordmanager een omweg, ja of nee?" Goed: nee, het is een veilige én makkelijke weg; een geeltje is wel een omweg. Onder de 80%: zet de wachtwoordmanager op slide 4 naast het geeltje.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De techniek bij een afspraak noemen
- Uitleggen waarom een zware regel mislukt
- Een goede afspraak schrijven en testen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Waarom: techniek alleen beschermt niet, en afspraken zonder techniek ook niet. Wie beide kent, kan een club of bedrijf echt beveiligen.
De doelen staan na de ontdekking, zodat de klas de kernzin zelf vond.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
We behandelen zes afspraken, in drie stappen van twee. Bij elk paar: wat doet de techniek, wat doet de afspraak.
-->

---
clicks: 2
---

# Bij elke afspraak hoort een techniek

<Koppel :stap="1" />

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: een afspraak en een techniek steunen elkaar. Eerst voorspellen: ik lees links de afspraak voor en vraag "Welke techniek uit E2.3 hoort hierbij?" Dat kan met wisbordjes of mondeling. De klas let op wat de techniek doet en wat de afspraak doet. Na de klik legt een leerling uit wat er misgaat zonder de afspraak (dit geldt ook voor slide 9 en 11). De wachtwoordmanager zag de klas al op slide 4: een programma dat wachtwoorden bewaart en invult, zelf beschermd met één sterk wachtwoord.
Klik 1: wachtwoordmanager en tweestapsverificatie. De techniek doet de stap; de afspraak zorgt dat iedereen hem aanzet. Zonder afspraak staat hij uit.
Klik 2: updatebeleid. Een update dicht een bekend gat; de afspraak zorgt dat hij gedaan wordt.
Koppel aan E2.3: de tweede stap en updates horen bij de toepassingslaag (voor een besturingssysteem: de logische laag), een back-up bij de fysieke laag.
Wat er niet bij komt: hoe je zo'n afspraak schrijft. Dat komt bij slide 13.
CONTROLE 2 (doel 1): ik vraag op wisbordjes: "Is de regel 'iedereen moet goed opletten' een technische maatregel, ja of nee?" Goed: nee, dat is een regel voor mensen; automatische updates zijn wel techniek. Onder de 80%: zet "automatische updates" naast "goed opletten".
-->

---
clicks: 1
---

# Iedereen zet tweestapsverificatie uit. Wat gebeurt er?

<Keuze :opties="['De wachtwoorden worden hashes', 'Eén gestolen wachtwoord is genoeg', 'De site wordt trager', 'De updates stoppen']" :goed="1" />

<!--
CONTROLE 3 (0:16 tot 0:17). Doel 1. De klas houdt de wisbordjes tegelijk omhoog.
Goed: B. Wie A kiest, haalt twee dingen door elkaar: een hash beschermt de opgeslagen wachtwoorden, niet het inloggen.
Wie C of D kiest, ziet de verbinding tussen afspraak en techniek niet. Terug naar slide 7, klik 1.
Heeft minder dan 80% het goed, dan geef ik nog één voorbeeld, nu met updates: "wat gebeurt er als niemand updatet?"
-->

---
clicks: 2
---

# Afspraken beperken wat één mens kan misdoen

<Koppel :stap="2" />

<!--
UITLEG stap 2 (0:17 tot 0:20). Eén nieuw idee: je beperkt de schade van één persoon of één fout. Ik laat eerst de techniek voorspellen. Deze twee technieken (goedkeuringsstap, rollen) komen niet uit E2. Ik zeg dat en leg ze kort uit als "wat het systeem doet"; leerlingen hoeven ze niet te onthouden, wel de afspraak.
Klik 1: vierogenprincipe. Het systeem laat een betaling alleen door als een tweede persoon goedkeurt. Koppel aan F4.1: een nepbericht van "de voorzitter" werkt dan niet in je eentje.
Klik 2: minste rechten. Accounts met rollen: een nieuw lid kan foto's plaatsen, niet het account verwijderen. Als een account gekaapt wordt, is de schade klein.
Vraag: "Acht leden, één account. Kan een nieuw lid dan minder rechten krijgen?" Nee: wie inlogt, mag alles. Voor rollen krijgt elk lid een eigen login. Dan pas zie je ook wie iets deed.
-->

---
clicks: 1
---

# Alleen Noor mag leden toevoegen. Welke afspraak?

<Keuze :opties="['Vierogenprincipe', 'Incidentplan', 'Minste rechten', 'Updatebeleid']" :goed="2" />

<!--
CONTROLE 4 (0:20 tot 0:21). Doel 1. De klas gebruikt de wisbordjes.
Goed: C. Wie A kiest, ziet "meer dan één persoon", maar hier heeft één persoon een recht en de rest niet. Bij vierogen moeten twee mensen tekenen.
Wie B of D kiest, kent de namen van de afspraken nog niet. Terug naar slide 9 en laat de klas de afspraak in eigen woorden zeggen.
Heeft minder dan 80% het goed, dan zeg ik: "Wie heeft welk recht?" Dat helpt bij het onderscheid met vierogen.
-->

---
clicks: 2
---

# Als het misgaat, helpen afspraken en logbestanden

<Koppel :stap="3" />

<!--
UITLEG stap 3 (0:21 tot 0:24). Eén nieuw idee: je regelt vooraf wat er gebeurt als het mis is. Het logbestand is nieuw (niet uit E2); back-up en versleuteling kennen ze uit E2.2 en E2.3.
Klik 1: meldcultuur. Het logbestand laat zien wat er gebeurde; een melding vertelt waarom en wanneer. Een logbestand laat alleen zien wie iets deed als elk lid een eigen login heeft. Koppel aan F4.1: wie zich schaamt, meldt niet (de derde stap van "stop, controleer, meld"). De afspraak is "zonder straf".
Klik 2: incidentplan. Eén A4: wie belt wie, welk wachtwoord wijzig je eerst, waar staat de back-up. De techniek (back-up) herstelt; de afspraak zorgt dat iemand weet wat te doen.
-->

---
clicks: 1
---

# Een lid meldt: ik klikte op een nepmail

<Keuze :opties="['Niets doen, het valt vast mee', 'De naam noemen in de groepsapp', 'Het lid de toegang ontzeggen', 'Bedanken en het incidentplan volgen']" :goed="3" />

<!--
CONTROLE 5 (0:24 tot 0:25). Doel 1 en 2. De klas gebruikt de wisbordjes. Ik vraag: "Wat is de beste reactie van de club?"
Goed: D. Wie A kiest, maakt het lek groter. Wie B of C kiest, straft de melding: de volgende meldt niet.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 11, klik 1. Ik vraag: "Wat wil je dat iemand de volgende keer doet?"
-->

---
clicks: 4
---

# Wat maakt een afspraak goed?

<Stagger :at="1">

- Concreet: wie, wat en wanneer
- Makkelijker dan de omweg
- Een techniek steunt hem
- Melden mag, zonder straf

</Stagger>

<!--
UITLEG stap 4 (0:25 tot 0:27). Eén nieuw idee: vier vragen om een afspraak te toetsen. Ik geef ze nu en pas ze op de volgende slide toe.
Concreet: "iedereen moet veilig zijn" is geen afspraak. Makkelijker dan de omweg: de les van slide 4. Techniek: uit stap 1 tot 3. Zonder straf: uit F4.1.
-->

---
clicks: 4
---

# Van wens naar afspraak

Wens: "Gebruik sterke wachtwoorden."

<v-clicks>

- Concreet: het wachtwoord staat in de manager
- Makkelijk: de club betaalt de manager
- Techniek: tweestapsverificatie staat aan
- Zonder straf: meld het bij de penningmeester

</v-clicks>

<!--
VOORDOEN, hardop denken (0:27 tot 0:29). Ik pas de vier vragen toe op één wens. Letterlijk:
Voor klik 1: "Gebruik sterke wachtwoorden. Is dat concreet? Nee. Wie doet wat, wanneer? Dat weet ik niet."
Klik 1: "Concreet: het wachtwoord van de club staat in de wachtwoordmanager, en elk lid heeft daar toegang toe."
Klik 2: "Is het makkelijker dan de omweg? Een geeltje is makkelijk. Dus de club betaalt de manager, en nieuwe leden regelen het op hun eerste avond. Dan is dit de makkelijkste weg."
Klik 3: "Welke techniek steunt het? Tweestapsverificatie. Maar op wiens telefoon komt de code? Deelt de club één account, dan bewaart de manager van de club ook die code. Nog beter: elk lid een eigen login."
Klik 4: "En wat als iemand het kwijtraakt of op een nepmail klikt? Dan meldt hij het bij de penningmeester, en er volgt geen straf."
Samen: "Nu heb ik één afspraak: Het clubwachtwoord staat alleen in de wachtwoordmanager van de club. Nieuwe leden regelen die op hun eerste avond. Tweestapsverificatie staat aan. Wie het kwijtraakt of op een nepmail klikt, meldt dat bij de penningmeester, zonder straf."
-->

---
clicks: 1
---

# Welke afspraak is de beste voor het clubaccount?

<Keuze :opties="['Het clubwachtwoord staat in de manager, nieuwe leden regelen dat op hun eerste avond', 'Iedereen kiest een sterk wachtwoord', 'Elke week een nieuw wachtwoord', 'Het wachtwoord hangt op het prikbord']" :goed="0" />

<!--
CONTROLE 6 (0:29 tot 0:30). Doel 2 en 3. De klas houdt de wisbordjes tegelijk omhoog.
Goed: A. Het is concreet (wie, wat, wanneer), makkelijk, gesteund door techniek en dwingt niemand tot een omweg.
Wie B kiest, kiest een wens zonder wie, wat en wanneer. Wie C kiest, kiest een zware regel die de omweg uitlokt (slide 4). Wie D kiest, heeft het makkelijk gemaakt, maar niet veilig.
Heeft minder dan 80% het goed, dan loop ik de vier vragen van slide 13 bij elk antwoord door.
-->

---

# Samen: een afspraak over meldingen

Werkblad opdracht 1. Schrijf in tweetallen één afspraak. Op welke van de vier vragen is het antwoord nog nee?

<Timer :minuten="3" />

<!--
BEGELEIDE INOEFENING en CONTROLE 7 (0:30 tot 0:34). Ik doe het voor bij slide 14. Daarna doen we het samen: in tweetallen schrijven ze één afspraak over meldingen voor de Fotoclub (wat meld je, aan wie, hoe snel, wat gebeurt er daarna). Twijfelt een tweetal, dan geef ik geen tekst voor maar vraag ik: "Wie meldt wat aan wie, en wanneer?"
Na 3 minuten houdt elk tweetal de afspraak omhoog op het wisbordje (CONTROLE 7: schrijf-en-toon). Ik loop de rij langs en kijk: wie, wat, wanneer, zonder straf? Ik lees er twee hardop voor en vraag de klas: "Welke van de vier vragen ontbreekt?"
Goed: een afspraak als "Wie iets raars ziet (mail, bericht, telefoon), meldt het dezelfde dag bij de voorzitter; de voorzitter zegt dank en straft niet."
Veelgemaakte fouten: "meld alles" (niet concreet), geen tijd, geen persoon. Heeft minder dan 80% het goed, dan doe ik nog één afspraak klassikaal, met de vier vragen.
-->

---

# Nu jij: afspraken voor de club

- Havo: 2a en 2b, vijf afspraken
- Vwo: 2a tot en met 2d, drie afspraken
- Twee minuten alleen. Vast? Hint, dan buur
- Klaar? Opdracht 5

Thuis havo: 3 en 4a. Thuis vwo: 3 en 4.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:45). Begin pas als controle 6 en 7 goed gingen.
Havo kiest vijf van de zes afspraken uit de les, schrijft per afspraak wie, wat en wanneer en noteert de techniek. Ongeveer twee minuten per afspraak, plus een minuut opstarten.
Vwo schrijft er drie, zonder zinsbouw, en daarna 2c en 2d: voor twee afspraken de omweg die mensen zullen kiezen en hoe je de veilige weg makkelijker maakt.
Ik zeg de zes punten: wat (havo opdracht 2a en 2b met zinsbouw, vwo 2a tot en met 2d), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint op het werkblad, dan de buur, dan ik), het werk (ik kijk mee, niemand levert iets in; opdracht 3 en 4 zijn huiswerk) en klaar (opdracht 5).
Wie bij controle 6 of 7 onder de 80% bleef, werkt eerst met mij aan één afspraak van opdracht 2. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat met de vier vragen?".
-->

---

# Laat zien wat je meeneemt

1. Afspraak, techniek en wat misgaat zonder afspraak
2. Waarom mislukt "elke week nieuw wachtwoord"?
3. Schrijf een afspraak. Bij minstens drie van de vier vragen is het antwoord ja.

<!--
EXIT-TICKET (0:45 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 bijvoorbeeld updatebeleid, updates dichten kwetsbaarheden, zonder afspraak blijven de gaten open (doel 1). 2 Het is zwaar en mensen kiezen de omweg, bijvoorbeeld Wachtwoord1, Wachtwoord2 of een geeltje; beter is een wachtwoordmanager met één sterk wachtwoord (doel 2). 3 Een concrete afspraak met wie, wat, wanneer en een techniek (doel 3).
Na de les noteer ik per vraag het percentage goed en fout. Is minder dan 80% goed bij vraag 3, dan laat ik die leerlingen opdracht 4 thuis eerst maken.
-->

---
layout: end
---

# Techniek en afspraken zijn samen sterk

Dat was het domein Interactie

<!--
AFSLUITING (0:49). Techniek zonder afspraken wordt omzeild, afspraken zonder techniek worden vergeten. Een club die beide heeft, hangt niet af van één klik of één persoon.
Geen vooruitblik op een volgende les: hierna begint het eindproject (P.1), en dat bouwt hier niet op voort.
-->
