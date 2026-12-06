---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "E1.6 Hoe komt een bericht aan? Pakketjes en lagen"
info: Informatica havo/vwo, domein E Architectuur, subdomein E1 Decompositie.
layout: cover
transition: fade
---

# Hoe komt een bericht aan?

Pakketjes en lagen

<!--
Les E1.6. Vorige les: E1.5 Van broncode naar machinecode. Volgende les: E1.7 Het internet: adressen, namen en routes.
Klaarleggen: wisbordjes en stiften, werkblad E1.6 (één per leerling), exit-tickets.
Voor het spel: per groepje van zeven een netwerkkaart op A3 (zie lesplan, Materiaal), een zin in vier strookjes van drie woorden, losse strookjes om op te schrijven, en voor mij een stapeltje stormkaartjes.
-->

---
clicks: 1
---

# In welke laag zit je chat-app?

Je stuurt een foto. Schrijf de letter op je wisbordje.

<Keuze :opties="['Fysieke laag', 'Logische laag', 'Toepassingslaag', 'In geen enkele laag']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit E1.1: de drie lagen. Iedereen schrijft, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is C: de chat-app is een programma dat jij zelf gebruikt.
Wie B kiest, verwart de app met het besturingssysteem (E1.4): het besturingssysteem beheert, de app doe jij mee.
Wie A kiest, denkt dat alles wat je ziet hardware is.
Zeg na de klik: "Die app zit in de toepassingslaag. Maar de foto moet naar een telefoon aan de andere kant van de stad. Hoe komt die daar? Dat gaan jullie zelf uitzoeken."
-->

---

# Ronde 1: stuur de zin door het netwerk

- Zender knipt de zin in vier strookjes
- Op een strookje staan alleen woorden
- Geef een strookje door aan een buur op de kaart
- Ontvanger probeert de zin te lezen

<!--
ONTDEKKEN, ronde 1 (0:04 tot 0:07). Groepjes van zeven: zender (Sam), ontvanger (Yara) en vijf tussenstations, elk op een plek van de netwerkkaart.
Regels: je mag alleen een strookje geven aan iemand met wie je op de kaart een lijn deelt. Tussenstations praten niet en mogen niets bijschrijven. Op de strookjes staan alleen de woorden.
Zender knipt de zin "Yara, kom vanavond om zeven uur eten bij mij, ik kook pasta" in vier strookjes van drie woorden en stuurt ze weg.
Verwachte uitkomst: tussenstations weten niet waarheen. Strookjes blijven hangen of dwalen. Als er wat aankomt, ligt het door elkaar en weet Yara niet in welke volgorde.
Ik grijp niet in. Na twee of drie minuten stoppen: "Wat ging er mis?" Laat twee groepjes antwoorden.
-->

---

# Ronde 2: schrijf op de buitenkant

- Je mag nu op de buitenkant schrijven
- Tussenstations kiezen zelf een buur, niet terug
- Storm: ik haal één pakketje weg
- Yara mist iets? Yara vraagt het opnieuw

<!--
ONTDEKKEN, ronde 2 (0:07 tot 0:12). Nieuwe strookjes, zelfde zin. Ik geef niets cadeau: de groepjes bedenken zelf wat er op de buitenkant moet.
Zender mag schrijven wat hij wil op de buitenkant. Tussenstations lezen de buitenkant en kiezen een buur op de kaart die niet de vorige is.
Storm: ik loop langs en pak bij elk groepje één strookje weg (dat ik op een tussenstation vind). Dat is het verlies.
Verwacht: de meeste groepjes schrijven "Aan: Yara" en een nummer. Sommige vergeten "Van". Yara mist een stuk en moet een strookje terugsturen met "stuur stuk 3 opnieuw". De zender stuurt het dan nog eens.
Als een groepje te vroeg klaar is: laat de strookjes van de ontvanger door elkaar schudden en nog eens ordenen zonder nummers. Dat voelt hoe nodig het nummer is.
Rondlopen en noteren wat leerlingen op de buitenkant zetten: dat gebruik ik bij de nabespreking.
-->

---
layout: statement
---

# Wat moest er op de buitenkant staan?

<!--
ONTDEKKEN, nabespreking (0:12 tot 0:13). Vraag aan de klas, schrijf op het bord wat de groepjes noemen.
Verwacht: Aan, Van, het nummer ("stuk 2 van 4"). Vraag door: "Waarom Van? Wat deed Yara met een gemist stuk?" (terugsturen, opnieuw vragen). "Waarom 'van 4'?" (zodat Yara weet wanneer ze klaar is).
Vraag ook: "Kwamen de strookjes in dezelfde volgorde aan als ze weggingen?" en "Wat deed een tussenstation?" (alleen lezen waar het heen moet en doorgeven).
Noem de namen nog niet, dat is de volgende slide.
-->

---
layout: statement
---

# Zo'n stukje met buitenkant heet een <Marker>pakketje</Marker>

<!--
DE NAAM (0:13 tot 0:14). Nu krijgt het idee zijn naam.
Een bericht wordt in stukjes geknipt. Elk stukje krijgt een buitenkant en heet een pakketje. Dit is hoe berichten, foto's en video's over het internet gaan: alles als pakketjes.
Het tussenstation uit het spel heet in het echt een router. Meer zeg ik er nu niet over: hoe een router weet welke buur hij moet kiezen, is de volgende les (E1.7).
Schrijf "pakketje" en "router" op het bord.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen waarom pakketjes een buitenkant hebben
- Zeggen wat de ontvanger doet bij verlies
- De vier netwerklagen noemen en een klus aanwijzen

</Stagger>

<!--
DOELEN (0:14 tot 0:15). De doelen komen na het spel: de klas heeft de buitenkant en het opnieuw vragen zelf gevonden.
Waarom dit ertoe doet: elk bericht, elke foto en elke video die je ontvangt is eerst in stukjes door het netwerk gegaan. Wie dat snapt, snapt ook waarom beeld soms hapert en waarom een foto toch heel aankomt.
Doel 1 controleer ik met controle 1, doel 2 met controle 2 en het exit-ticket, doel 3 met controle 3, controle 4 en het exit-ticket.
-->

---
clicks: 4
---

# Wat zet de buitenkant erop?

<Pakketje />

<!--
UITLEG stap 1 (0:15 tot 0:18). Eén nieuw idee: de buitenkant van een pakketje, regel voor regel. Eerst voorspellen.
Voor de eerste klik: "Pak jullie ronde 2 erbij. Welke drie dingen stonden op bijna elke buitenkant?" Twee leerlingen antwoorden.
Klik 1: de inhoud, drie woorden. Klik 2: Aan. "Zonder Aan weet geen tussenstation waarheen." Klik 3: Van. "Zo kan Yara antwoorden en iets opnieuw vragen." Klik 4: Stuk 2 van 4. "Zo kan Yara de volgorde herstellen en weten wanneer ze klaar is."
Nog niet erbij: hoe het adres er echt uitziet (E1.7).
-->

---
clicks: 1
---

# Alleen Aan en Van. Wat kan Yara niet?

Een pakketje heeft geen stuknummer.

<Keuze :opties="['Zien van wie het komt', 'Het pakketje openen', 'De stukjes op volgorde zetten', 'Zien dat het aankomt']" :goed="2" />

<!--
CONTROLE 1 (0:18 tot 0:19), doel 1. Wisbordjes, tegelijk omhoog.
Goed is C: zonder nummer weet Yara de volgorde niet, en ook niet of er een stuk mist.
Wie A kiest, leest "Van" niet: Van staat er juist wel op. Laat de klas de buitenkant nog eens opnoemen.
Wie B kiest, denkt aan geheimhouding in plaats van aan wat er op de buitenkant moet staan: terug naar slide 8.
Wie D kiest, verwart aankomen met compleet zijn: aankomen kan altijd, maar Yara weet niet of alles er is.
Minder dan 80% goed: slide 8 nog een keer, klik 4 apart: "wat gaat er mis zonder dit regeltje?"
-->

---
clicks: 9
---

# Vier pakketjes, vier wegen

<Verzending />

<!--
UITLEG stap 2 (0:19 tot 0:22). Eén nieuw idee: elk pakketje zoekt zijn eigen weg, dus de volgorde en de aankomst kloppen niet vanzelf.
Voor klik 1: "Elk pakketje mag zijn eigen weg kiezen. Welk pakketje komt het eerst aan?" Handen omhoog voor 1, 2, 3 of 4. (Het is pakketje 4: de kortste weg.)
De R's zijn de tussenstations, de routers. Elke klik is één stap over een verbinding. Laat de klas hardop meetellen.
Klik 3: "Pakketje 4 is er al. Pakketje 3 is verdwenen, een storm of een kapotte verbinding." Klik 5: "Yara heeft 4, 2 en 1. Stuk 3 mist." Klik 6: Yara vraagt het opnieuw. Klik 7 tot 9: stuk 3 neemt een andere weg en komt aan.
Zeg: in het echt gebeurt dit duizenden keren per seconde. Verlies is gewoon, niet bijzonder.
Nog niet erbij: hoe de routers de weg kiezen (E1.7).
-->

---
clicks: 1
---

# Aangekomen: 4, 2, 1. Wat doet Yara?

Stuk 3 mist.

<Keuze :opties="['Ze raadt wat stuk 3 was', 'Ze leest de zin zonder stuk 3', 'Ze begint opnieuw bij stuk 1', 'Ze vraagt stuk 3 opnieuw']" :goed="3" />

<!--
CONTROLE 2 (0:22 tot 0:23), doel 2. Wisbordjes, tegelijk omhoog.
Goed is D: alleen het ontbrekende stuk opnieuw, niet alles.
Wie A kiest, vertrouwt op gokken: "Zou je raden bij 'ik kook ...'?" Een raad kan fout zijn.
Wie B kiest, leest door ondanks het gat: de zin klopt dan niet meer.
Wie C kiest, stuurt te veel opnieuw: dat kost tijd. Alleen wat mist.
Minder dan 80% goed: slide 10, klik 5 tot 9 nog een keer, daarna vragen: wat stuurde Sam de tweede keer?
-->

---
clicks: 5
---

# Zo zet Yara de zin weer in elkaar

<Ontvangst />

<!--
VOORDOEN, hardop denken (0:23 tot 0:26). Eén klik per denkstap. Ik denk hardop, de klas zegt na elke klik mee wat de volgende stap is.
Voor klik 1: "Dit liggen er: 4, 2 en 1. Waar begin ik?"
Klik 1: "Ik leg ze eerst op nummer. De volgorde van aankomst zegt niets, het nummer zegt alles."
Klik 2: "Nu kijk ik welk vakje leeg is. Vakje 3. Dus stuk 3 mist. Ik ga nog niet lezen, want de zin zou niet kloppen."
Klik 3: "Ik stuur Sam een bericht: stuur stuk 3 opnieuw. Alleen dat ene stuk, niet alles."
Klik 4: "Stuk 3 is er. Alle vier de vakjes zijn vol."
Klik 5: "Pas nu lees ik van 1 tot en met 4: Yara, kom vanavond om zeven uur eten bij mij, ik kook pasta."
Zeg erbij: dit klusje "ordenen, gat zien, opnieuw vragen" is werk voor één laag. Welke, zien we nu.
-->

---
clicks: 4
---

# Elke laag heeft één klus

<Inpakken />

<!--
UITLEG stap 3 (0:26 tot 0:28). Eén nieuw idee: een netwerk is in vier lagen verdeeld, elk met één klus. Eerst voorspellen.
Voor klik 1: "Wie moet in je telefoon de zin in stukken knippen en tellen? De chat-app of iets anders?" Laat twee leerlingen gokken.
Klik 1: toepassing. De app maakt het bericht. Klik 2: transport. Knipt in stukken, telt, vraagt een gemist stuk opnieuw: dat was het werk van Yara bij de ontvangst. Klik 3: internet. Zet Aan en Van erop en kiest de weg (hoe, dat is E1.7). Klik 4: verbinding. Brengt het pakketje naar de volgende buur, over wifi of kabel.
Aan de ontvangstkant gaat het omgekeerd: van verbinding terug naar toepassing. Elke laag pakt zijn eigen buitenkant uit.
Verbind met E1.1: dit zijn de lagen van het netwerk, een andere indeling dan fysiek, logisch en toepassing. De app is de toepassingslaag van E1.1. Wifi en kabel zijn fysieke laag. Transport en internet zijn software in de logische laag.
Nog niet erbij: het woord protocol, andere modellen met meer lagen.
-->

---
clicks: 1
---

# Welke laag knipt een bericht in genummerde stukjes?

<Keuze :opties="['Toepassing', 'Transport', 'Internet', 'Verbinding']" :goed="1" />

<!--
CONTROLE 3 (0:28 tot 0:29), doel 3. Wisbordjes, tegelijk omhoog.
Goed is B: transport knipt, telt en vraagt opnieuw.
Wie A kiest, denkt dat de app dat doet. De app maakt het bericht, meer niet.
Wie C kiest, verwart nummers met adressen: internet zet Aan en Van erop, transport het stuknummer.
Wie D kiest, denkt aan de kabel of wifi: verbinding brengt het naar de volgende buur, meer niet.
Minder dan 80% goed: slide 13, klik 2 nog een keer, vraag: wat staat er op de buitenkant van deze laag?
-->

---
clicks: 3
---

# Samen: welke laag is dit?

- Je browser laat het bericht zien → <v-click>Toepassing</v-click>
- Stuk 2 wordt opnieuw gevraagd → <v-click>Transport</v-click>
- Het pakketje krijgt Aan en Van → <v-click>Internet</v-click>

<!--
BEGELEIDE INOEFENING (0:29 tot 0:32). Werkblad opdracht 1.
Ik doe regel 1, hardop: "Een browser is een programma dat ik zelf gebruik. Dus toepassing."
Wij doen regel 2 en 3: de klas zegt voor, ik klik en schrijf. Bij regel 3: "Wat staat er op de buitenkant? Aan en Van. Dat zet de laag internet erop."
Jij doet regel 4 op de volgende slide met een wisbordje (controle 4). Daarna werkblad opdracht 1e en 1f en rondlopen.
-->

---
clicks: 1
---

# Een pakketje gaat over wifi. Welke laag?

Je telefoon zendt het naar de router thuis.

<Keuze :opties="['Toepassing', 'Transport', 'Internet', 'Verbinding']" :goed="3" />

<!--
CONTROLE 4 (0:32 tot 0:34), doel 3. Wisbordjes, tegelijk omhoog. Jij doet.
Goed is D: het gaat om de stap over één wifi- of kabelverbinding.
Wie A kiest, denkt aan wat er op het scherm komt, niet aan wat het pakketje doet.
Wie B kiest, denkt aan het knippen en tellen. Dat was de vorige stap.
Wie C kiest, denkt aan de route: internet kiest welke weg, verbinding brengt het één stap verder.
Starten met zelfstandig werken als ongeveer 80% goed heeft. Anders: opdracht 1e en 1f eerst klassikaal en het zelfstandig werken met twee minuten inkorten.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 1e en 1f, 2 en 3
- Vwo: opdracht 2, 3 en 4
- Klaar? Opdracht 5 is huiswerk

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Alleen starten als controle 4 goed ging.
Ik loop rond en kijk eerst bij de leerlingen die bij de wisbordjes twijfelden.
Opdracht 5 is huiswerk (havo 8 minuten, vwo 8 plus opdracht 6, samen ongeveer 14).
-->

---

# Laat zien wat je meeneemt

1. Waarom heeft een pakketje een buitenkant?
2. Pakketje 2 van 5 mist. Wat doet de ontvanger?
3. Noem de vier netwerklagen en één klus.
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1. Aan zodat tussenstations weten waarheen, Van zodat de ontvanger kan antwoorden, stuknummer zodat de volgorde en het ontbrekende stuk te zien zijn (doel 1). 2. Alleen stuk 2 opnieuw vragen en pas lezen als alles er is (doel 2). 3. Toepassing, transport, internet, verbinding, met bijvoorbeeld transport knipt en telt (doel 3).
Ik sorteer de briefjes na de les op vraag 2: dat bepaalt of ik E1.7 begin met één extra minuut over het opnieuw vragen.
-->

---
layout: end
---

# Hoe vindt een pakketje zijn weg?

Volgende les: adressen, namen en routes

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op E1.7. Vandaag kozen tussenstations zelf een buur. In het echt hebben routers een tabel om dat slim te doen, en pakketjes hebben echte adressen. Daar gaat de volgende les over.
-->
