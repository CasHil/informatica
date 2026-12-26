---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "O1.5 Mentale modellen: wat verwacht de gebruiker?"
info: Informatica vwo, keuzethema O Usability, subdomein O1 Gebruikersinterfaces.
layout: cover
---

# Mentale modellen

Wat denk jij dat er gebeurt?

<!--
Les O1.5 (alleen vwo). Dit is een les met alleen een scherm en wisbordjes: geen computer nodig.
Klaarleggen: wisbordjes en stiften, werkblad O1.5 (één per leerling), exit-tickets. Voor de verdieping staat thermostaat.py klaar (huiswerk).
-->

---
clicks: 1
---

# Wat is een model?

<Keuze :opties="['Een kopie van een product', 'Een vereenvoudigd plaatje waarmee je iets voorspelt', 'Een ontwerp dat af is', 'Een mening over een product']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit O1.1: een model is een vereenvoudigd plaatje van hoe iets werkt, waarmee je iets kunt voorspellen.
Iedereen schrijft op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
B is goed. Wie A kiest, denkt aan een maquette. Wie D kiest, gebruikt het woord "model" in de dagelijkse betekenis: een mening.
Brug: "In O1.1 tot en met O1.3 gingen de modellen over het oog, het geheugen en de hand. Vandaag gaat het model over iets anders: over hoe een apparaat werkt, in jouw hoofd."
-->

---
clicks: 1
---

# Een app toont na Opslaan niets. Welke regel?

<Keuze :opties="['Regel 1: laat zien wat er gebeurt', 'Regel 3: laat de gebruiker de baas zijn', 'Regel 6: laat herkennen, niet onthouden', 'Regel 9: help bij fouten']" :goed="0" />

<!--
VOORKENNIS (0:02 tot 0:04). Ophalen uit F1.2. Iedereen schrijft een letter op en houdt die tegelijk omhoog.
A is goed (regel 1). B past bij terug kunnen. C past bij pictogrammen die je moet onthouden. D komt nadat iets fout ging.
Tweede vraag, mondeling, uit F1.1: "Regel 1 zegt: laat zien wat er gebeurt. Welke van de drie vragen van een gebruiker beantwoordt dat?" ("Wat gebeurt er nu?"). Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Brug: "Regel 1 hebben we in F1.3 gebruikt om te beoordelen. Vandaag zie je waarom regel 1 werkt: het scherm vertelt de gebruiker hoe iets werkt."
-->

---
clicks: 1
---

# De kamer is 12 graden. Welke instelling is het snelst?

Je wilt 20 graden, zo snel mogelijk. Een gewone thermostaat met een draaiknop. Steek je hand op bij jouw letter.

<Keuze :opties="['20 graden', '25 graden', '30 graden', 'Maakt voor de snelheid niet uit']" :goed="3" />

<!--
ONTDEKKEN (0:04 tot 0:06). Dit is een voorspelling, geen controle. Ik tel de handen per letter en schrijf de aantallen op het bord.
Ik zeg niet welke letter goed is: ik klik op deze slide niet. Het antwoord komt op slide 6.
Ik verwacht dat de meesten B of C kiezen. Ik zeg: "Houd je letter vast."
-->

---

# Vertel je buur: waarom dacht je dat?

<Timer :minuten="1" />

<!--
ONTDEKKEN (0:06 tot 0:08). Eén minuut in tweetallen. Daarna haal ik drie redenen op en schrijf ze letterlijk op het bord.
Ik luister naar woorden als "meer warmte", "harder stoken", "krachtiger", "als een kraan". Dat zijn de dingen die ik straks nodig heb.
Ik zeg nog niet of het klopt. Ik zeg: "Dat was een voorspelling. Nu kijken we wat een gewone thermostaat doet."
-->

---
clicks: 4
---

# Wat doet een gewone thermostaat echt?

<Thermostaat />

<!--
ONTDEKKEN (0:08 tot 0:11). Ik bedien deze slide in het venster dat de klas ziet. Dit is een gewone aan-uit-kamerthermostaat; het model is vereenvoudigd: de ketel zet steeds 4 graden per uur erbij, warmteverlies laat ik weg.
Klik 0: lege grafiek. "Kamer 12 graden, je wilt 20."
Klik 1: de stippellijn laat zien wat jullie bij 30 verwachtten: sneller. Wie B of C koos, ziet hier zijn eigen verwachting.
Klik 2: de echte lijn bij instelling 20: 4 graden per uur, na 2 uur 20 graden.
Klik 3: de echte lijn bij instelling 30. Dezelfde lijn tot 20 graden. "Wie dacht dat dit sneller ging?" De goede letter van slide 4 is D.
De klas let op waar de lijnen bij 20 en 30 samenvallen; een leerling (naamstokje) verklaart waarom de ketel bij 30 niet sneller gaat.
Klik 4: de cirkel: na 2 uur zijn ze gelijk. Daarna blijft de ketel bij 30 doorgaan en wordt de kamer te heet.
Ik zeg hardop: "Dit is een gewone aan-uit-thermostaat. Een modulerende ketel kan ook harder of zachter stoken, daar kan het anders gaan." Bron: Kempton (1986) voor de twee modellen; Milieu Centraal, Klokthermostaat en radiatorkranen, voor de modulerende ketel.
-->

---
layout: statement
build: words
---

# Je hoofd gebruikt een <Marker>mentaal model</Marker>

Dat is het plaatje in je hoofd van hoe iets werkt.

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking krijgt een naam. "Een mentaal model is het plaatje in je hoofd van hoe iets werkt. Je gebruikt het om te voorspellen wat het doet."
Ik vraag: "Wat was jouw mentale model van de thermostaat?" Ik haal het woord "kraan" van het bord erbij en zeg één zin extra: een mentaal model is een cognitief model, het zit in het hoofd van de gebruiker (O1.1).
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen wat een mentaal model is
- Aanwijzen waar je idee niet klopt
- Een beter scherm voorstellen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na de ontdekking, want de ontdekking was doel 1 in het klein.
Waarom dit ertoe doet: gebruikers maken fouten die op het eerste gezicht dom lijken, maar logisch zijn voor hun model. Wie dat ziet, ontwerpt een scherm dat het model bijstuurt in plaats van de gebruiker de schuld te geven.
Nog niet in deze stap: de geschiedenis van het begrip, onderzoek met echte testers, en het verschil tussen een metafoor en een model.
-->

---
clicks: 2
---

# Twee modellen, dezelfde waarnemingen

<TweeModellen />

<!--
UITLEG stap 1 (0:13 tot 0:17). Eén nieuw idee: twee modellen kunnen alles verklaren wat je al zag, en toch iets anders voorspellen.
Klik 0 (de eerste rij is al zichtbaar): "Je zet hoger en de ketel gaat aan. Past dat bij het kraanmodel? Ja. Bij het aan-uit-model? Ook ja."
Klik 1: "De kamer wordt warmer. Beide modellen kloppen weer."
De klas voorspelt en let op welke rij de twee modellen uit elkaar haalt; een leerling verklaart het na controle 1. Dan stop ik: "Welke waarneming laat zien welk model fout is? Schrijf op." Op de volgende slide passen ze dat toe op een nieuw geval (CONTROLE 1).
Klik 2: de derde rij: pas bij het meten van de snelheid verschillen de modellen. Dat doet bijna niemand. Zo kan een fout model jaren blijven bestaan.
Ik zeg hardop: "Het foute model werd elke keer bevestigd. Daarom voelde het goed."
-->

---
clicks: 1
---

# Harder drukken op de afstandsbediening helpt, denkt Bo

Welke proef laat zien of dat klopt?

<Keuze :opties="['Druk hard en kijk of de tv reageert', 'Druk hard en zacht en meet hoe snel de tv reageert', 'Druk hard en kijk of het geluid aangaat', 'Vraag wat je buur denkt']" :goed="1" />

<!--
CONTROLE 1 (0:17 tot 0:18). Wisbordjes, tegelijk omhoog. Controleert doel 1.
B is goed. A en C: ook zonder harder drukken gebeurt dit, dus je leert niets over hard of zacht. D: een mening van iemand anders meet niets.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 9, klik 0 en 1, en vraag ik per rij: "Welk model voorspelt dit niet?"
-->

---
clicks: 4
---

# Waar komt de fout vandaan?

<DrieModellen
  ontwerp="Een aan-uit-schakelaar: de ketel loopt op volle kracht tot de kamer de instelling haalt."
  scherm="Een draaiknop met getallen. Hoger is meer. Geen teken van aan of uit."
  mentaal="Een kraan: hoger zetten geeft meer warmte, dus sneller warm."
  fout="De knop lijkt een kraan, maar werkt als een schakelaar."
  scherm2="Knop met een lampje: ketel aan of uit. Kamer 12 graden, doel 20."
  mentaal2="Een schakelaar: de ketel is aan tot de kamer de instelling haalt."
/>

<!--
UITLEG stap 2 (0:18 tot 0:22). Eén nieuw idee: drie modellen, en de fout zit tussen twee ervan. Eén klik per doos.
Klik 0: "Links het ontwerpmodel: hoe het echt werkt. Dat weet de ontwerper."
Klik 1: "In het midden de interface: wat de gebruiker ziet en kan doen. Dat is alles wat de gebruiker van het ontwerpmodel te zien krijgt."
Klik 2: "Rechts het mentale model: wat de gebruiker denkt. De gebruiker bouwt het uit wat hij ziet, en uit wat hij van andere dingen kent: een kraan, een gaspedaal."
Klik 3: "De fout zit hier: links en rechts verschillen. Dat is niet dom van de gebruiker. De knop lijkt een kraan."
Vóór klik 4 vraag ik: "Wat zou jij op de knop zetten?" Dan klik ik en toont de slide de nieuwe knop. De klas let op wat er op het scherm verandert, en een leerling verklaart waarom dat het model bijstuurt.
Nog niet in deze stap: wie de schuld heeft, de woorden "systeembeeld" en "gebruikersmodel" van Norman (die staan in Materiaal).
-->

---
clicks: 1
---

# Vier balkjes, maar geen pagina laadt. Waarom?

<Keuze :opties="['Het balkje meet het signaal naar de router, niet internet', 'De telefoon is kapot', 'De gebruiker kijkt niet goed', 'Vier balkjes betekent altijd internet']" :goed="0" />

<!--
CONTROLE 2 (0:22 tot 0:23). Wisbordjes, tegelijk omhoog. Controleert doel 2 (waar botst het model met de werkelijkheid?).
A is goed. D is het foute mentale model zelf: "balkjes = internet". B en C zoeken de oorzaak buiten het model.
Vraag door: "Wat is hier het ontwerpmodel, wat het mentale model, wat laat de interface zien?" Ontwerpmodel: signaal naar de router. Mentaal model: verbinding met internet. Interface: vier balkjes.
Heeft minder dan 80% het goed, dan laat ik slide 11 klik 3 nog eens zien en teken ik het wifi-voorbeeld opnieuw in drie dozen op het bord.
-->

---
layout: statement
build: words
---

# Laat de interface zien hoe het echt werkt

<!--
UITLEG stap 3 (0:23 tot 0:25). Eén nieuw idee: de interface is het enige wat de ontwerper aan de gebruiker kan laten zien, dus daarmee stuur je het model.
"De ontwerper staat niet naast de gebruiker. Alleen de interface praat." Ik vraag: "Wat deed de nieuwe knop op slide 11 klik 4?" Een lampje met aan of uit, en de temperaturen. De toestand wordt zichtbaar. Verbinding: dat is regel 1 van F1.2.
Welke twee dingen kun je altijd tonen? De toestand (wat is het nu) en het antwoord op een handeling (wat deed mijn tik). Ik pas het toe op een tweede geval: "Een webwinkel heeft een knop Bestellen zonder melding erna. Wat moet het scherm laten zien?" (bijvoorbeeld "Bestelling ontvangen" met een bestelnummer).
Nog niet in deze stap: een heel ontwerp maken (O3.1); we verbeteren één ding op een scherm.
-->

---
clicks: 4
---

# Slepen naar een USB-stick: wat denkt Sam?

<DrieModellen
  ontwerp="Slepen binnen één schijf verplaatst. Naar een andere schijf, zoals een stick, kopieert."
  scherm="Het bestandsicoon gaat mee met de muis. Er verschijnt klein het woord Kopiëren."
  mentaal="Slepen is verplaatsen: het bestand gaat naar de stick en is hier weg."
  fout="Het bestand staat nog op de laptop. Sam denkt dat er iets misging."
  scherm2="Tijdens slepen: Kopiëren naar stick. Daarna: origineel staat nog op je laptop."
  mentaal2="Slepen naar een stick maakt een kopie. Het origineel blijft staan."
/>

<!--
VOORDOEN, hardop denken (0:25 tot 0:29). Eén klik per denkstap. Ik gebruik de drie dozen van de vorige stap.
Klik 0: "Eerst het ontwerpmodel: hoe werkt het echt? Slepen binnen één schijf verplaatst, naar een andere schijf kopieert. Dat geldt voor de gewone bestandsbeheerders van Windows en macOS." De tekst die verschijnt tijdens het slepen verschilt per systeem. Bron: Apple Support, Organize files in folders on Mac, en Dell Support, Move and copy files using drag and drop in Microsoft Windows, geraadpleegd 2026-12-26.
Klik 1: "Nu de interface: wat ziet Sam? Het icoon beweegt mee. Hoe klein is het woord Kopiëren? Heel klein."
Klik 2: "Het mentale model van Sam: slepen is verplaatsen. Waar komt dat vandaan? Van een map naar een andere map verplaatst slepen wel. Dus zijn model klopt bijna altijd."
Klik 3: "De botsing: Sam sleept het bestand naar de stick en het staat nog op de laptop. Sam denkt: het is mislukt, of: ik heb twee exemplaren, dus wat nu?"
Klik 4: "Mijn verbetering: de interface vertelt het ontwerpmodel. Tijdens slepen: Kopiëren naar stick. Daarna: origineel staat nog op je laptop. De gebruiker hoeft niets te onthouden."
Verbinding: de drie dozen van slide 11, nu met een nieuw voorbeeld. De klas voorspelt bij elke klik "wat denkt Sam?" en let op wat het scherm laat zien; een leerling (naamstokje) verklaart de botsing na klik 3.
Controle: "Wie ziet de drie delen: mijn model, hoe het echt werkt, wat het scherm laat zien?"
-->

---
clicks: 1
---

# Mo wist een app. Zijn abonnement loopt door.

Hij dacht dat het daarmee stopte. Wat helpt het meest?

<Keuze :opties="['Het prullenbakje groter maken', 'Bij het wissen melden dat het abonnement doorloopt', 'Een handleiding van twintig pagina\'s erbij', 'De app een andere kleur geven']" :goed="1" />

<!--
CONTROLE 3 (0:29 tot 0:30). Wisbordjes, tegelijk omhoog. Controleert doel 3.
B is goed: de interface laat zien hoe het echt werkt. A en D veranderen alleen hoe het eruit ziet. C legt de last bij Mo.
Heeft minder dan 80% het goed, dan laat ik slide 14 klik 4 nog eens zien en vraag ik: "Wat staat er nu anders op het scherm?"
-->

---
clicks: 1
---

# Daan drukt vijf keer op de liftknop. Wat denkt hij?

Schrijf op wat hij denkt, en wat de knop beter kan laten zien.

<v-click>

Daan denkt dat vaker drukken dringender is. Beter: de knop licht op en toont dat de lift komt.

</v-click>

<!--
CONTROLE 4 (0:30 tot 0:33). De klas schrijft op het wisbordje en laat het zien. Dit is "jij doet". Eerst schrijft de klas, en pas daarna klik ik. Loopt iemand vast, dan help ik met een vraag ("Wat denkt Daan dat er gebeurt na elke extra druk?").
Goed: een mentaal model in één zin ("meer drukken is dringender of sneller", als een gaspedaal), en een verbetering die de interface verandert (de knop licht op na de eerste druk; of een bericht "de lift is onderweg").
Fout: "Daan moet beter weten" (geen verbetering), "een grotere knop" (verandert niets aan het model).
Ik lees twee zinnen voor zonder naam. Eén keer drukken is genoeg om de lift te roepen. Bron: KONE, Top 6 elevator myths debunked, https://www.kone.com/global/en/newsroom/stories/top-6-elevator-myths-debunked.html, geraadpleegd 2026-12-26.
Heeft minder dan 80% het goed, dan doe ik nog een voorbeeld op het bord (de knop van het voetgangerslicht) voordat de klas zelfstandig werkt.
-->

---

# Werk nu zelf verder op het werkblad

- Basis maakt nu opdracht 1a, 1b en 2.
- Verdieping maakt nu opdracht 1c, 2 en 3.
- Werk eerst twee minuten alleen.
- Vast? Lees een hint, vraag je buur.

Thuis basis: 5. Thuis verdieping: 4. Ook wat niet af is.

Klaar? Basis: opdracht 3. Verdieping: een tweede voorbeeld bij 2, dan 6.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:45). Begin pas als controle 2 en 3 goed gingen en ongeveer 80% van de zinnen bij controle 4 goed was.
Ik deel het werkblad uit, noem de route en zet de timer aan. De eerste twee minuten werkt iedereen alleen. Vast? Eerst een hint onderaan het werkblad, dan de buur, dan ik. Het werkblad gaat mee naar huis: wat niet af is, is huiswerk. Ik haal het de volgende les op.
Geen computer nodig. Ik loop eerst langs de leerlingen die bij een wisbordje twijfelden. Wie bij controle 2, 3 of 4 fout had, werkt eerst met mij aan opdracht 1a. Daarna vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Wat niet af is, is huiswerk: ongeveer 10 minuten voor de basisroute, 15 voor de verdieping (opdracht 4 met thermostaat.py, computer nodig).
-->

---

# Wat neem je mee uit deze les?

1. Wat is een mentaal model? Geef een voorbeeld.
2. Noor kiest "iedereen met de link" en stuurt de link alleen aan Ali. Later leest ook Sara het. Wat dacht Noor, en hoe werkt het echt?
3. Wat moet het scherm laten zien, zodat Noor dit niet meer denkt?

Schrijf op een briefje met je naam.

<!--
EXIT-TICKET (0:45 tot 0:50). Op een briefje, naam erop, inleveren bij de deur. Ze schrijven eerst 4 minuten. Het werkblad nemen ze mee naar huis.
Antwoord 1: het plaatje in je hoofd van hoe iets werkt, waarmee je voorspelt; voorbeeld de thermostaat als kraan. Doel 1.
Antwoord 2: Noor denkt dat alleen wie de link van haar krijgt het kan lezen. Het ontwerpmodel: iedereen met de link kan lezen, ook als iemand de link doorstuurt. Doel 2.
Antwoord 3: een zichtbare tekst of pictogram bij het delen: "iedereen met de link kan dit lezen, ook als de link wordt doorgestuurd". Niet: "een andere kleur". Doel 3.
Na de les noteer ik per antwoord het percentage goed en fout. Beschrijft een kwart of meer bij vraag 2 alleen het gedrag, dan zet ik de drie dozen nog eens op het bord bij het teruggeven van de briefjes.
-->

---
layout: end
---

# Welk model heb jij van je telefoon?

Wat denk je dat er gebeurt als je een app wegveegt?

<!--
AFSLUITING (0:49). Een vraag om mee te nemen, geen belofte over de volgende les. Veel mensen hebben hier een model dat niet klopt (batterij, geheugen). Ik laat de vraag staan en loop naar de deur.
-->
