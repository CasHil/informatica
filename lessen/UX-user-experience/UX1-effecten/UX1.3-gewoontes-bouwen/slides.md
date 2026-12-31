---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "UX1.3 Hoe apps gewoontes bouwen"
info: Informatica havo/vwo, keuzethema User experience, subdomein UX1 Effecten.
layout: cover
---

# Hoe apps gewoontes bouwen

Waarom blijf je terugkomen?

<!--
Les UX1.3. Vorige les: UX1.2 (denken, doen, voelen). Volgende les: UX1.4 (misleidend ontwerp herkennen, door een andere bouwer).
Klaarleggen: wisbordjes en stiften, werkblad UX1.3 (één per leerling, uitdelen bij slide 5), exit-tickets.
-->

---
clicks: 1
---

# "Ik open de app meteen." Welke soort effect is dat?

<Keuze :opties="['Cognitief', 'Affectief', 'Geen effect', 'Gedragsmatig']" :goed="3" />

<!--
VOORKENNIS (0:00 tot 0:04), CONTROLE 1. Ophalen uit UX1.2: de drie soorten effect.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: D. De camera ziet het (camera-toets). Wie A kiest, verwart denken met doen; wie B kiest, verwart een gevoel met het gedrag dat erop volgt.
Tweede vraag, mondeling, uit F2.2: "Een feed werkt als een lus. Wat zijn de drie stappen?" (tonen, meten, meer van wat scoort). Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
Brug: "Vandaag gaat het om gedrag dat steeds terugkomt. Hoe vaak open jij een app zonder erbij na te denken?"
Was bij vraag 2 van het exit-ticket van UX1.2 minder dan 80% goed (gevoel stuurt gedrag): dan doe ik eerst slide 10 van UX1.2 nog één keer, 2 minuten, en kort ik het ontdekken in tot 6 minuten.
-->

---

# Met welke app stop je moeilijker?

**A: Dagster.** Na elke derde tik krijg je een ster.

**B: Verras.** Soms een ster, je weet niet wanneer.

Allebei: in 12 tikken 4 sterren. Schrijf A of B op je wisbordje.

<!--
ONTDEKKEN (0:04 tot 0:06). Voorspellen. Beide apps geven in de eerste 12 tikken evenveel sterren.
Iedereen schrijft A of B op en houdt het bordje tegelijk omhoog. Ik tel de verdeling op het bord en zeg niets over het waarom.
Ik vraag niet "wat is goed", maar bij twee leerlingen kort: "Waarom die?"
-->

---
clicks: 20
---

# Wat doe je als de sterren stoppen?

<Tikken />

<!--
ONTDEKKEN (0:06 tot 0:12). Elke klik is één tik in beide apps. Ik klik rustig door tot en met tik 12 (ongeveer een minuut) en laat de klas zien welke bolletjes blauw worden.
Voordat ik doorklik, voorspelt de klas de twee getallen. De klas let op de teller onder elke rij en een leerling verklaart het verschil.
Stop na klik 12: "Vanaf nu geven ze geen ster meer. Maar dat weet jij niet. Wat doe je? Hoeveel tikken zonder ster wacht je in A, hoeveel in B?" De klas schrijft twee getallen op het wisbordje en laat ze staan tot slide 5.
Bij klik 13 tot 20 staat onder elke rij hoeveel tikken achter elkaar zonder ster zijn gevallen, en wanneer dat langer is dan de langste stilte tot dan. In A weet je het na tik 15: elke derde tik was een ster, nu blijft hij weg. In B pas na tik 17: stiltes van vijf tikken waren al normaal.
Vraag: "Waarom duurt het in B langer om te weten dat het voorbij is?" De klas zegt het zelf: de stilte hoort erbij.
Ik zeg eerlijk dat dit een model is, geen meting. Mensen verschillen. Maar het laat zien wat onzekerheid doet met de vraag "is het voorbij?"
-->

---
layout: statement
---

# Niet te voorspellen? Dat is een <Marker>variabele beloning</Marker>

Variabel is wisselend. Een vaste beloning weet je vooraf.

<!--
NAAM GEVEN (0:12 tot 0:13). De leerlingen hebben net gezien dat je in B niet weet wanneer het stopt.
Ik deel het werkblad uit. Iedereen neemt zijn keuze en getallen over bij opdracht 1 en vult 1c in.
Variabel betekent: het verschilt, het wisselt. Een vaste beloning is voorspelbaar (A). Een variabele beloning is dat niet (B). Een leerling zegt het in eigen woorden.
Een gokkast werkt zo: soms win je. Ik noem dat als herkenning, niet als oordeel.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De vier delen van een haak aanwijzen
- Uitleggen waarom een variabele beloning vasthoudt
- Een haak met verwacht effect ontwerpen

</Stagger>

<!--
DOELEN (0:13 tot 0:14). Pas na het ontdekken. Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: veel apps zijn gebouwd om gewoontes te maken. Wie het patroon ziet, snapt waarom hij terugkomt, en kan het ook voor een goed doel gebruiken: water drinken, oefenen, bewegen.
Vandaag bespreek ik niet of het mag of eerlijk is om gewoontes te bouwen waar de gebruiker niet om vroeg.
-->

---
clicks: 5
---

# Een haak heeft vier delen

Een haak bouwt een gewoonte: iets wat je herhaalt zonder na te denken.

<Haak
  :delen="[
    'Een melding: tijd voor een glas water.',
    'Je tikt op Gedronken.',
    'Een druppel vult het glas. Soms een verrassend waterfeitje.',
    'Je bewaart je reeks en zet je dagdoel hoger.',
  ]"
  terug="De reeks maakt de volgende melding belangrijker."
/>

<!--
UITLEG stap 1 (0:14 tot 0:18). Eén nieuw idee: de haak als lus van vier delen. Een haak is een ontwerp dat een gewoonte bouwt; een gewoonte is gedrag dat je herhaalt zonder erbij na te denken (de zin staat onder de kop). Drinkie is een app die helpt genoeg water te drinken.
Ik klik per deel en stel bij elk deel een vraag. Prikkel: "Wat zet je aan?" Actie: "Wat doe je, kleiner kan niet?" Beloning: "Wat krijg je ervoor?" Investering: "Wat stop je erin, zodat je hem niet zomaar weggooit?"
Bij de laatste klik komt de lijn terug. De investering maakt de volgende prikkel sterker: een reeks van 12 dagen laat je niet los. Verwijs naar de lus uit F2.2: tonen, meten, meer van wat scoort. Dit is dezelfde gedachte, nu vanuit de gebruiker.
Het idee komt uit het boek Hooked van Nir Eyal met Ryan Hoover (2014). De namen in het Nederlands zijn van mij.
Of een haak goed of slecht is, bespreek ik nu nog niet.
-->

---
clicks: 1
---

# Taalapp: na elke les danst een uil. Welk deel?

<Keuze :opties="['Prikkel', 'Actie', 'Beloning', 'Investering']" :goed="2" />

<!--
CONTROLE 2 (0:18 tot 0:19). Doel 1. Wisbordjes, tegelijk omhoog.
Goed: C. Het is wat je krijgt nadat je getikt hebt.
Wie A kiest, kijkt naar wat er eerst kwam (de melding). Wie B kiest, bedoelt de les: die deed je al. Wie D kiest, denkt dat je de uil erin stopt, maar je krijgt hem juist.
Heeft minder dan 80% het goed, dan klik ik slide 7 nog eens door en stel ik bij elk deel de vraag.
Daarna een ja/nee-vraag op het wisbordje: één losse melding van een app, is dat een haak? Goed is nee: een haak heeft alle vier de delen in een lus. Zegt iemand ja, dan vraag ik: "Wat stop je erin dat blijft?"
-->

---
clicks: 4
---

# Waarom blijf je tikken bij Verras?

<Stagger :at="1">

- Je weet niet wanneer de ster komt
- Dus kan het de volgende tik zijn
- Stoppen voelt alsof je een ster misloopt
- Het werkt niet bij iedereen even sterk

</Stagger>

<!--
UITLEG stap 2 (0:19 tot 0:21). Eén nieuw idee: waarom een variabele beloning vasthoudt. Ik klik per regel.
Klik 1: "Bij A weet je het: na drie tikken. Bij B niet." Klik 2: "Dus is elke tik misschien de goede." Klik 3: "En dan voelt stoppen alsof je net de ster misloopt." Bij klik 4 zeg ik dat dit een verwacht effect is.
Eerlijk zijn: het idee komt uit onderzoek van Ferster en B. F. Skinner (1957), vooral met dieren. Bij mensen is het effect per persoon anders en per situatie. Apps gebruiken het toch vaak. Ik zeg: "Dit kan werken. Of het bij jou werkt, weet je pas als je het meemaakt."
Dit is een gedragsmatig effect (blijven tikken) dat via een gevoel loopt (spanning, nieuwsgierigheid). Ik vraag de klas welke soorten effect dat zijn (UX1.2).
-->

---
clicks: 1
---

# Welke beloning is variabel?

<Keuze :opties="['Soms een verrassing, soms niet', 'Elke dag een ster', 'Een vast punt per les', 'Elke zondag een overzicht']" :goed="0" />

<!--
CONTROLE 3 (0:21 tot 0:22). Doel 2. Wisbordjes, tegelijk omhoog.
Goed: A. B, C en D zijn voorspelbaar: je weet wat en wanneer (ook een overzicht op zondag).
Kiest iemand B, C of D, dan vraag ik: "Weet je vooraf of je het krijgt?" Bij een variabele beloning is het antwoord: nee, soms.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 4, tik 12: A en B geven evenveel sterren, maar alleen in B weet je niet wanneer.
-->

---
clicks: 5
---

# De haak van foto-app Fotoplek

<Haak
  :delen="[
    'Een melding: Sam heeft je foto geliked.',
    'Je opent de app om te kijken.',
    'Soms veel likes, soms drie, soms een reactie.',
    'Je foto\'s, vrienden en volgers staan er.',
  ]"
  terug="Weggaan betekent dat je dit achterlaat."
/>

<!--
VOORDOEN, hardop denken (0:22 tot 0:26). Fotoplek is een app om foto's te delen. Ik klik per deel. Ik stel elke keer dezelfde vraag en geef dan het antwoord.
Klik 1: "Wat zet me aan? Een melding: iemand heeft iets met mijn foto gedaan. Dat is de prikkel."
Klik 2: "Wat doe ik? Ik open de app. Kleiner kan niet. Dat is de actie, en een gedragsmatig effect."
Klik 3: "Wat krijg ik? Soms veel likes, soms drie, soms een reactie. Ik weet vooraf niet wat. Variabel dus."
Klik 4: "Wat stop ik erin? Mijn foto's, mijn vrienden, mijn volgers. Dat kost me tijd en ik laat het niet zomaar achter. Investering."
Klik 5: "En de lijn terug: omdat ik er veel in heb gestopt, is de volgende melding belangrijker."
Daarna zeg ik hardop: "Wil Sam dit zelf? Dat weet ik niet. Misschien wil hij juist minder op zijn telefoon. Dat is een andere vraag dan: hoe werkt het. Vandaag doen we alleen het tweede." Ik beantwoord de eerste niet.
-->

---
clicks: 3
---

# Looptijd: bedenk een beloning of investering

<Haak
  :vooraf="2"
  :delen="[
    'Op je gewone looptijd komt een melding.',
    'Je trekt je schoenen aan en start.',
    'Je krijgt een kaart met je route en soms een verrassende badge.',
    'Je bewaart al je routes en records.',
  ]"
  terug="Je records zijn van jou: hier loop je weer."
/>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:26 tot 0:30). Wij doen. Looptijd is een hardloop-app. Dit is een gewoonte die de gebruiker zelf wil.
Voordat ik klik, staan de prikkel en de actie er al. Iedereen schrijft op het wisbordje een beloning of een investering voor Looptijd en zet erbij welk deel het is. Als iemand vastzit, vraag ik: "Wat weet je nu al van Drinkie en Fotoplek: wat krijg je en wat blijft?" Daarna gaan de bordjes omhoog. Ik kies twee antwoorden en vraag: "Is dit een beloning of een investering?" (Beloning: je krijgt iets nadat je gerend hebt. Investering: je stopt er iets in dat blijft.)
Klik 1, 2 en 3 geven het voorbeeld. Een leerling verklaart waarom het deel een beloning of een investering is. Eigen ideeën zijn goed als het deel klopt.
Heeft minder dan 80% het deel goed, dan zet ik nog één voorbeeld op het bord (een leer-app), steeds met de vragen van slide 7.
-->

---
clicks: 1
---

# Een kookapp wil dat je blijft koken. Welke investering?

<Keuze :opties="['Een melding om vijf uur', 'Je eigen receptenboek met notities', 'Een confetti-animatie', 'Een grappig geluid']" :goed="1" />

<!--
CONTROLE 5 (0:30 tot 0:31). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: B. Een investering is iets wat je erin stopt en wat blijft: recepten, routes, vrienden. A is een prikkel, C en D zijn een beloning.
Bij elk fout antwoord vraag ik: "Blijft het hier als jij stopt?"
Ik laat ze pas zelfstandig werken als controle 2 tot en met 5 goed gingen.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: 2 en 3. Vwo: 3 en 4
- Twee minuten alleen. Vast? Hint, buur
- Klaar? Havo 4, vwo 6
- Thuis: opdracht 5

<Timer :minuten="14" />

<!--
ZELFSTANDIG WERKEN (0:31 tot 0:45). Begin pas als controle 2 tot en met 5 goed gingen.
Havo: opdracht 2 (5 minuten) en 3 (7 minuten). Vwo: opdracht 3 (7 minuten) en 4 (5 minuten). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint onderaan het blad, dan je buur, dan ik), het werk (ik kijk mee; opdracht 5 doe je thuis, ongeveer 10 minuten) en klaar (havo opdracht 4, vwo opdracht 6).
Wie bij controle 2 tot en met 5 fout had, werkt eerst met mij aan opdracht 2. Tijdens het rondlopen vraag ik bij opdracht 2 "Hoe weet je dat dit dat deel is?" en bij opdracht 3 en 4 "Hoe controleer je dat?".
-->

---

# Wat neem je mee uit deze les?

1. Noem de vier delen van een haak, met een voorbeeld
2. Waarom houdt een variabele beloning je vast?
3. Kies een eigen gewoonte: beloning, investering, wat verwacht je?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Vraag 1 toetst doel 1, vraag 2 doel 2, vraag 3 doel 3.
Goed bij 1: prikkel (een melding), actie (tikken), beloning (een ster) en investering (je reeks, die blijft). Goed bij 2: omdat je niet weet wanneer de volgende beloning komt, kan elke tik de goede zijn: onzekerheid. Vraag 3 voluit: "Kies een gewoonte die je zelf wilt. Noem de beloning, de investering en wat je verwacht dat je doet en voelt." Goed bij 3: een beloning, een investering die blijft, en wat je doet en wat je voelt. Na de les noteer ik per antwoord het percentage (goed … %, fout … %). Wie bij vraag 3 een investering noemt die blijft, heeft het idee. Is minder dan 80% goed bij vraag 3, dan klik ik aan het begin van de volgende les slide 7 van deze les nog eens door.
-->

---
layout: end
---

# Wie wil de gewoonte eigenlijk?

Tot de volgende keer

<!--
AFSLUITING (0:49 tot 0:50). Eén vraag om mee te nemen, niet te beantwoorden: bij Looptijd wil de gebruiker de gewoonte zelf. Bij Fotoplek weten we het niet. Ik laat de vraag open en beloof niet dat een volgende les hem beantwoordt.
Opdracht 5 (huiswerk) is een eigen app van de leerling.
-->
