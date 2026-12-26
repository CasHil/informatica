---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "E1.6 Hoe een bericht over internet reist"
info: Informatica havo/vwo, domein E Architectuur, subdomein E1 Decompositie.
layout: cover
---

# Hoe een bericht over internet reist

Hoe komt jouw foto bij de ander?

<!--
Les E1.6. Vorige les: E1.5 Van Python-code naar machinecode. Volgende les: E1.7 Adressen, namen en routes op internet.
Klaarleggen: wisbordjes en stiften, werkblad E1.6 (één per leerling), exit-tickets.
Voor het spel: per groepje van zeven een netwerkkaart op A3 (zie lesplan, Materiaal), een zin in vier strookjes van drie woorden, losse strookjes om op te schrijven. Werkblad pas uitdelen bij slide 16.
-->

---
clicks: 1
---

# In welke laag zit je chat-app?

Je stuurt een foto.

<Keuze :opties="['Fysieke laag', 'Logische laag', 'Toepassingslaag', 'In geen enkele laag']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit E1.1: de drie lagen. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C: de chat-app is een programma dat jij zelf gebruikt.
Wie B kiest, verwart de app met het besturingssysteem (E1.4): het besturingssysteem beheert, de app is een programma waar jij zelf mee werkt.
Wie A kiest, denkt dat alles wat je ziet hardware is.
Tweede vraag mondeling: "Je krijgt van een brief van vier bladzijden alleen de bladzijden 1, 2 en 4. Hoe merk je dat er één mist?" Goed: aan de nummers, bladzijde 3 ontbreekt. Dat idee komt vandaag terug. Zegt een leerling "dat zie je zo", dan vraag ik waaraan. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Na de klik zeg ik: "Die app zit in de toepassingslaag. Maar de foto moet naar een telefoon aan de andere kant van de stad. Hoe komt die daar? Dat gaan jullie zelf uitzoeken."
-->

---

# Ronde 1: stuur de zin door het netwerk

- Sam knipt de zin in vier strookjes
- Op een strookje staan alleen woorden
- Geef een strookje alleen aan een buur
- Yara probeert de zin te lezen

<!--
ONTDEKKEN, ronde 1 (0:04 tot 0:07). Groepjes van zeven: zender (Sam), ontvanger (Yara) en vijf tussenstations, elk op een plek van de netwerkkaart.
Regels: je mag alleen een strookje geven aan iemand met wie je op de kaart een lijn deelt. Tussenstations praten niet en mogen niets bijschrijven. Op de strookjes staan alleen de woorden.
De zender knipt de zin "Yara, kom vanavond om zeven uur eten bij mij, ik kook pasta" in vier strookjes van drie woorden en stuurt ze weg.
Verwachte uitkomst: tussenstations weten niet waarheen. Strookjes blijven liggen of raken zoek. Als er wat aankomt, ligt het door elkaar en weet Yara niet in welke volgorde.
Ik grijp niet in. Na twee of drie minuten stop ik het spel en vraag ik: "Wat ging er mis?" Twee groepjes antwoorden.
-->

---

# Ronde 2: schrijf op de buitenkant

- Je mag nu op de buitenkant schrijven
- Geef een strookje nooit meteen terug
- Storm: ik haal één strookje weg
- Mist Yara iets? Yara vraagt het opnieuw

<!--
ONTDEKKEN, ronde 2 (0:07 tot 0:12). Nieuwe strookjes, dezelfde zin. Ik geef niets cadeau: de groepjes bedenken zelf wat er op de buitenkant moet.
De zender mag schrijven wat hij wil op de buitenkant. Tussenstations lezen de buitenkant en kiezen een buur op de kaart die niet de vorige is.
Storm: ik loop langs en pak bij elk groepje één strookje weg (dat ik op een tussenstation vind). Dat is het verlies.
Verwacht: de meeste groepjes schrijven "Aan: Yara" en een nummer. Sommige vergeten "Van". Yara mist een stuk en moet een strookje terugsturen met "stuur stuk 3 opnieuw". De zender stuurt het dan nog eens.
Is een groepje te vroeg klaar, dan laat ik de ontvanger de strookjes door elkaar schudden en nog eens ordenen, zonder nummers. Zo voelen ze hoe nodig het nummer is.
Ik loop rond en noteer wat leerlingen op de buitenkant zetten. Dat gebruik ik bij de nabespreking.
-->

---
layout: statement
---

# Wat moest er op de buitenkant staan?

Noem één ding en zeg het hardop.

<!--
ONTDEKKEN, nabespreking (0:12 tot 0:13). Ik vraag het aan de klas en schrijf op het bord wat de groepjes noemen.
Verwacht: Aan, Van, het nummer ("stuk 2 van 4"). Ik vraag door: "Waarom Van? Wat deed Yara met een gemist stuk?" (terugsturen, opnieuw vragen). "Waarom 'van 4'?" (zodat Yara weet wanneer ze klaar is).
Ik vraag ook: "Kwamen de strookjes in dezelfde volgorde aan als ze weggingen?" en "Wat deed een tussenstation?" (alleen lezen waar het heen moet en doorgeven).
Ik noem de namen nog niet: dat komt op de volgende slide.
-->

---
layout: statement
---

# Zo'n stukje met buitenkant heet een <Marker>pakketje</Marker>

<!--
DE NAAM (0:13 tot 0:14). Nu krijgt het idee zijn naam.
Een bericht wordt in stukjes geknipt. Elk stukje krijgt een buitenkant en heet een pakketje. Zo gaan berichten, foto's en video's over het internet: alles als pakketjes.
Het tussenstation uit het spel heet in het echt een router. Meer zeg ik er nu niet over: hoe een router weet welke buur hij moet kiezen, is de volgende les (E1.7).
Ik schrijf "pakketje" en "router" op het bord.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen wat Aan, Van en nummer doen
- Beschrijven wat de ontvanger bij verlies doet
- De vier lagen en hun klus noemen

</Stagger>

<!--
DOELEN (0:14 tot 0:15). De doelen komen na het spel: de klas heeft de buitenkant en het opnieuw vragen zelf gevonden.
Waarom dit ertoe doet: elk bericht, elke foto en elke video die je ontvangt is eerst in stukjes door het netwerk gegaan. Wie dat snapt, snapt ook waarom beeld soms hapert en waarom een foto toch heel aankomt.
Per doel staat het werkwoord op de slide, de rest zeg ik: je laat het zien door op te schrijven wat Aan, Van en nummer doen, wat de ontvanger bij "pakketje 2 van 5 mist" doet, en de vier lagen met een klus.
Doel 1 controleer ik met controle 1, doel 2 met controle 2 en het exit-ticket, doel 3 met controle 3, controle 4 en het exit-ticket.
-->

---
clicks: 4
---

# Wat staat er op de buitenkant?

<Pakketje />

<!--
UITLEG stap 1 (0:15 tot 0:18). Eén nieuw idee: de buitenkant van een pakketje, regel voor regel. De klas voorspelt eerst.
Voor de eerste klik: "Pak jullie ronde 2 erbij. Welke drie dingen stonden op bijna elke buitenkant?" Twee leerlingen antwoorden.
Klik 1: de inhoud, drie woorden. Klik 2: Aan. "Zonder Aan weet geen tussenstation waarheen." Klik 3: Van. "Zo kan Yara antwoorden en iets opnieuw vragen." Klik 4: Stuk 2 van 4. "Zo kan Yara de volgorde herstellen en weten wanneer ze klaar is."
De klas let op elke regel die erbij komt en op wat die regel oplost. Een leerling verklaart waarom het stuknummer erop moet.
Ik laat nog weg hoe het adres er echt uitziet (E1.7).
-->

---
clicks: 1
---

# Alleen Aan en Van. Wat kan Yara niet?

Een pakketje heeft geen stuknummer.

<Keuze :opties="['De stukjes op volgorde zetten', 'Zien van wie het komt', 'Het pakketje openen', 'Zien dat het aankomt']" :goed="0" />

<!--
CONTROLE 1 (0:18 tot 0:19), doel 1. De bordjes gaan tegelijk omhoog.
Goed is A: zonder nummer weet Yara de volgorde niet, en ook niet of er een stuk mist.
Wie B kiest, leest "Van" niet: Van staat er juist wel op. Ik laat de klas de buitenkant nog eens opnoemen.
Wie C kiest, denkt aan geheimhouding in plaats van aan wat er op de buitenkant moet staan. Dan ga ik terug naar slide 8.
Wie D kiest, verwart aankomen met compleet zijn: aankomen kan altijd, maar Yara weet niet of alles er is.
Heeft minder dan 80% het goed, dan speel ik slide 8 nog een keer af en doe ik klik 4 apart: "Wat gaat er mis zonder dit regeltje?"
Meteen daarna, duim omhoog of omlaag: "Is het hele bericht in één keer een pakketje?" (nee)
-->

---
clicks: 9
---

# Vier pakketjes, vier wegen

<Verzending />

<!--
UITLEG stap 2 (0:19 tot 0:22). Eén nieuw idee: elk pakketje zoekt zijn eigen weg, dus de volgorde en de aankomst kloppen niet vanzelf.
Voor klik 1: "Elk pakketje mag zijn eigen weg kiezen. Welk pakketje komt als eerste aan?" Handen omhoog voor 1, 2, 3 of 4. (Het is pakketje 4: de kortste weg.)
De R's zijn de tussenstations, de routers. Elke klik is één stap over een verbinding. De klas telt hardop mee.
Klik 3: "Pakketje 4 is er al. Pakketje 3 is verdwenen, een storm of een kapotte verbinding." Klik 5: "Yara heeft 4, 2 en 1. Stuk 3 mist." Klik 6: Yara vraagt het opnieuw. Klik 7 tot 9: stuk 3 neemt een andere weg en komt aan.
De klas let op de weg die elk pakketje neemt en op welk pakketje als eerste aankomt. Na klik 9 verklaart een leerling waarom de volgorde van aankomst niet klopt.
Ik zeg erbij: in het echt gebeurt dit duizenden keren per seconde. Verlies komt gewoon vaak voor.
Ik laat nog weg hoe de routers de weg kiezen (E1.7).
-->

---
clicks: 1
---

# Aangekomen: 4, 2, 1. Wat doet Yara?

Stuk 3 mist.

<Keuze :opties="['Ze raadt wat stuk 3 was', 'Ze leest de zin zonder stuk 3', 'Ze begint opnieuw bij stuk 1', 'Ze vraagt stuk 3 opnieuw']" :goed="3" />

<!--
CONTROLE 2 (0:22 tot 0:23), doel 2. De bordjes gaan tegelijk omhoog.
Goed is D: alleen het ontbrekende stuk opnieuw, niet alles.
Wie A kiest, vertrouwt op gokken: "Zou je raden bij 'ik kook ...'?" Een gok kan fout zijn.
Wie B kiest, leest door ondanks het gat: de zin klopt dan niet meer.
Wie C kiest, stuurt te veel opnieuw: dat kost tijd. Alleen wat mist.
Heeft minder dan 80% het goed, dan speel ik slide 10, klik 5 tot 9, nog een keer af en vraag ik daarna: "Wat stuurde Sam de tweede keer?"
Meteen daarna, duim omhoog of omlaag: "Is Sam, die het bericht verstuurt, een router?" (nee)
-->

---
clicks: 5
---

# Zo zet Yara de zin weer in elkaar

<Ontvangst />

<!--
VOORDOEN, hardop denken (0:23 tot 0:26). Vóór klik 1 schrijft iedereen op wat Yara achtereenvolgens doet. Daarna klik ik door en kijken ze na. Bij elke klik hoort één denkstap. Ik denk hardop en de klas zegt na elke klik wat de volgende stap is.
Voor klik 1: "Dit heb ik: 4, 2 en 1. Waar begin ik?"
Klik 1: "Ik leg ze eerst op nummer. De volgorde van aankomst zegt niets, het nummer zegt alles."
Klik 2: "Nu kijk ik welk vakje leeg is. Vakje 3. Dus stuk 3 mist. Ik ga nog niet lezen, want de zin zou niet kloppen."
Klik 3: "Ik stuur Sam een bericht: stuur stuk 3 opnieuw. Alleen dat ene stuk, niet alles."
Klik 4: "Stuk 3 is er. Alle vier de vakjes zijn vol."
Klik 5: "Pas nu lees ik van 1 tot en met 4: Yara, kom vanavond om zeven uur eten bij mij, ik kook pasta."
Ik zeg erbij: dit klusje "ordenen, gat zien, opnieuw vragen" is werk voor één laag. Welke, zien we nu.
-->

---
clicks: 4
---

# Elke laag heeft één klus

<Inpakken />

<!--
UITLEG stap 3 (0:26 tot 0:28). Eén nieuw idee: een netwerk is in vier lagen verdeeld, elk met één klus. De klas voorspelt eerst.
Voor klik 1: "Wie moet in je telefoon de zin in stukken knippen en tellen? De chat-app of iets anders?" Twee leerlingen gokken.
Klik 1: toepassing. De app maakt het bericht. Klik 2: transport. Knipt in stukken, telt, vraagt een gemist stuk opnieuw: dat was het werk van Yara bij de ontvangst. Klik 3: internet. Zet Aan en Van erop en kiest de weg (hoe, dat is E1.7). Klik 4: verbinding. Brengt het pakketje naar de volgende buur, over wifi of kabel.
De klas let op de klus per laag. Een leerling verklaart waarom de app de zin niet zelf knipt.
Aan de ontvangstkant gaat het omgekeerd: van verbinding terug naar toepassing. Elke laag pakt zijn eigen buitenkant uit.
Ik koppel dit aan E1.1: dit zijn de lagen van het netwerk, een andere indeling dan fysiek, logisch en toepassing. De app is de toepassingslaag van E1.1. Wifi en kabel zijn fysieke laag. Transport en internet zijn software in de logische laag.
Ik laat het woord protocol nog weg. Andere modellen met meer lagen komen op de volgende slide.
-->

---
clicks: 1
---

# Welke laag knipt een bericht in genummerde stukjes?

<Keuze :opties="['Toepassing', 'Transport', 'Internet', 'Verbinding']" :goed="1" />

<!--
CONTROLE 3 (0:28 tot 0:29), doel 3. De bordjes gaan tegelijk omhoog.
Goed is B: transport knipt, telt en vraagt opnieuw.
Wie A kiest, denkt dat de app dat doet. De app maakt het bericht, meer niet.
Wie C kiest, verwart nummers met adressen: internet zet Aan en Van erop, transport het stuknummer.
Wie D kiest, denkt aan de kabel of wifi: verbinding brengt het naar de volgende buur, meer niet.
Heeft minder dan 80% het goed, dan speel ik slide 13, klik 2, nog een keer af en vraag ik: "Wat staat er op de buitenkant van deze laag?"
Meteen daarna, duim omhoog of omlaag: "Is de fysieke laag van E1.1 een van de vier netwerklagen?" (nee)
-->

---
clicks: 2
---

# Vier, vijf en zeven lagen

<LagenModellen />

<!--
UITLEG stap 4 (0:29 tot 0:31). Eén nieuw idee: ons model met vier lagen is een vereenvoudiging. Het TCP/IP-model van het internet wordt in vier of in vijf lagen beschreven; wij nemen de versie met vijf. Het OSI-model heeft er zeven. Het zijn dezelfde taken, anders verdeeld.
Klik 0: "Dit zijn onze vier lagen." Klik 1: "TCP/IP heeft vijf lagen: de laag verbinding is in tweeën gesplitst. Datalink regelt de afspraken tussen twee buren, fysiek is de kabel of het radiosignaal zelf." Klik 2: "OSI heeft zeven lagen: de toepassing is in drieën gesplitst, en internet heet netwerk." Presentatie en sessie hoeven ze alleen te herkennen als namen.
Vraag aan de klas (naamstokje): "In welke laag van TCP/IP zit het wifi-signaal?" (fysiek). Nog niet: wat elke OSI-laag precies doet, protocollen per laag. Ik zeg erbij dat in dit blok vooral het idee telt: elke laag één klus.
-->

---
clicks: 3
---

# Samen: welke laag is dit?

- Je browser laat het bericht zien → <v-click>Toepassing</v-click>
- Stuk 2 wordt opnieuw gevraagd → <v-click>Transport</v-click>
- Het pakketje krijgt Aan en Van → <v-click>Internet</v-click>

<!--
BEGELEIDE INOEFENING (0:31 tot 0:34). Werkblad opdracht 1; nu deel ik het uit.
Ik doe situatie 1, hardop: "Een browser is een programma dat ik zelf gebruik. Dus toepassing."
Wij doen situatie 2 en 3: de klas zegt het antwoord en ik klik en schrijf. Loopt iemand vast, dan help ik met een vraag: "Wat weet je nu al?" Bij situatie 3: "Wat staat er op de buitenkant? Aan en Van. Dat zet de laag internet erop."
Jij doet situatie 4 op de volgende slide met een wisbordje (controle 4). Daarna situatie 5 en 6 alleen.
-->

---
clicks: 1
---

# Een pakketje gaat over wifi. Welke laag?

Je telefoon stuurt het naar de router thuis.

<Keuze :opties="['Toepassing', 'Transport', 'Internet', 'Verbinding']" :goed="3" />

<!--
CONTROLE 4 (0:34 tot 0:36), doel 3. De bordjes gaan tegelijk omhoog. Jij doet.
Goed is D: het gaat om de stap over één wifi- of kabelverbinding.
Wie A kiest, denkt aan wat er op het scherm komt, niet aan wat het pakketje doet.
Wie B kiest, denkt aan het knippen en tellen. Dat was de vorige stap.
Wie C kiest, denkt aan de route: internet kiest welke weg, verbinding brengt het één stap verder.
Ik begin pas met het zelfstandig werken als ongeveer 80% het goed heeft. Anders doe ik situatie 5 en 6 eerst klassikaal en kort ik het zelfstandig werken met twee minuten in.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 1 afmaken, 2 en 3
- Vwo: opdracht 3 en 4
- De eerste twee minuten werk je alleen
- Vast? Hint, dan je buur, dan ik

Klaar? Havo 4 of 7, vwo 7. Thuis havo: 5. Thuis vwo: 5 en 6.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 4 goed ging.
Ik zeg wat er op de slide staat en wijs de timer aan.
Wie een controlevraag miste, maakt ook opdracht 2. Wie bij de wisbordjes twijfelde, werkt eerst met mij aan situatie 5 en 6 van opdracht 1. Daarna loop ik rond en vraag ik bij opdracht 2 "Hoe controleer je dat?" en bij opdracht 3 "Wat is je volgende stap?".
Opdracht 5 is huiswerk (havo 8 minuten, vwo 8 plus opdracht 6, samen ongeveer 14).
-->

---

# Wat neem je mee uit deze les?

1. Waarom heeft een pakketje een buitenkant?
2. Pakketje 2 van 5 mist. Wat doet de ontvanger?
3. Noem de vier netwerklagen en hun klus.
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. Aan zodat tussenstations weten waarheen, Van zodat de ontvanger kan antwoorden, stuknummer zodat de volgorde en het ontbrekende stuk te zien zijn (doel 1). 2. Alleen stuk 2 opnieuw vragen en pas lezen als alles er is (doel 2). 3. Toepassing, transport, internet, verbinding, met bij elke laag de klus, zoals transport knipt en telt (doel 3).
Na de les noteer ik per antwoord het percentage. Is bij vraag 2 minder dan 80% goed, dan stel ik aan het begin van E1.7 één extra mondelinge vraag over het opnieuw vragen.
-->

---
layout: end
---

# Hoe vindt een pakketje zijn weg?

Volgende les: adressen, namen en routes

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op E1.7. Vandaag kozen tussenstations zelf een buur. In het echt hebben routers een tabel om dat slim te doen, en pakketjes hebben echte adressen. Daar gaat de volgende les over.
-->
