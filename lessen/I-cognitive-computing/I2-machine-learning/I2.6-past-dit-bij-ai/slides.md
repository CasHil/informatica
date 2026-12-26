---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "I2.6 Wanneer gebruik je AI, en wanneer niet?"
info: Informatica havo/vwo, domein I Cognitive computing, subdomein I2 Kenmerken.
layout: cover
---

# Wanneer gebruik je AI?

Soms is AI juist een slecht idee

<!--
Les I2.6. Vorige les: hoe een chatbot tekst schrijft (I2.5). Volgende les: practicum een eigen model trainen (I3.1).
Klaarleggen: wisbordjes en stiften, werkblad I2.6 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Een chatbot noemt een bron die niet bestaat. Waarom?

<Keuze :opties="['Het zocht in een database', 'Het wilde liegen', 'Het voorspelt wat past, niet wat waar is', 'De computer is kapot']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit I2.5. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: C. Wie A kiest, denkt nog aan opzoeken. Wie B kiest, geeft het model een bedoeling. Wie D kiest, ziet niet dat dit werkt zoals het gemaakt is.
Tweede vraag mondeling, uit I1.2: "Welk van de vier processen (waarnemen, leren, redeneren, handelen) is het proces waarin een vooroordeel uit voorbeelden terechtkomt?" (leren). Ik wacht minstens drie seconden, kies met een naamstokje en laat een tweede leerling het herhalen.
Brugzin: "Zo'n model is goed in sommige taken en slecht in andere. Vandaag leer je dat van tevoren te zien."
-->

---
layout: statement
---

# Regels, een model of een mens?

A regels, B een model, C een mens

<!--
ONTDEKKEN (0:03 tot 0:04). Ik leg de drie antwoorden uit: A iemand schrijft regels op, B een model leert uit voorbeelden (de trainingsdata uit I2.4), C een mens beslist, eventueel met hulp.
Op de volgende slide staan zes problemen. Bij elk probleem schrijft de klas een letter op en houdt die tegelijk omhoog. Ik zeg nog niet wat goed is.
-->

---
clicks: 6
---

# Zes problemen: welke letter kies je?

<Keuzerij :breed="330" :rijen="[
  { vraag: 'De btw op een kassabon uitrekenen', uit: 'regels', bij: 'de formule is bekend' },
  { vraag: 'Op een foto een kat herkennen', uit: 'model', bij: 'niemand kan de regel opschrijven' },
  { vraag: 'Spam uit je mail halen', uit: 'model', bij: 'een foutje is niet erg' },
  { vraag: 'Het geld van een betaling overmaken', uit: 'regels', bij: 'een fout mag niet' },
  { vraag: 'Zinnen vertalen', uit: 'model', bij: 'veel voorbeelden, geen vaste regels' },
  { vraag: 'Kiezen wie een studieplek krijgt', uit: 'mens', bij: 'grote gevolgen voor mensen' },
]" />

<!--
ONTDEKKEN (0:04 tot 0:10). Per rij schrijft eerst iedereen een letter op het wisbordje (A regels, B model, C mens) en houdt die tegelijk omhoog. Dan klik ik.
Bij onenigheid vraag ik twee leerlingen met een andere letter om hun reden. Bij rij 3 en 6 hoeft de klas het niet eens te worden.
Na de zesde klik vraag ik: "Bij welke wist je het meteen, en waar twijfelde je?" En: "Wat moet je weten om te kiezen?"
Ik schrijf drie vragen op het bord die de klas noemt: kun je de regel opschrijven? zijn er veel goede voorbeelden? wat kost een verkeerde uitkomst?
-->

---
layout: statement
build: words
---

# Stel drie vragen voordat je <Marker>AI</Marker> kiest

Kun je de regel opschrijven? Zijn er goede voorbeelden? Wat kost een verkeerde uitkomst?

<!--
ONTDEKKEN afgerond (0:10). De drie vragen van het bord krijgen nu hun plek: 1 Kun je de regel opschrijven? 2 Zijn er veel goede voorbeelden? 3 Wat kost een verkeerde uitkomst?
Kun je de regel opschrijven, dan schrijf je hem, want hij is exact, snel en uit te leggen. Zijn er alleen voorbeelden, dan gebruik je een model. Zijn de gevolgen groot, dan beslist een mens mee.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Beoordelen of regels, model of mens past
- Uitleggen waarom een kolom weghalen niet helpt
- Uitleggen waarom een mens moet nakijken

</Stagger>

<!--
DOELEN (0:10 tot 0:12). Waarom dit ertoe doet: je gaat zelf een model trainen en er een toepassing mee bouwen. Wie eerst kan beoordelen of AI past, kiest beter en kan het verantwoorden.
Per doel staat het werkwoord en hoe je het laat zien (een reden, twee zinnen). Doel 1 controleer ik bij controle 1 en 5, doel 2 bij controle 2 en 3 en in het exit-ticket, doel 3 bij controle 4 en in het exit-ticket.
-->

---
clicks: 4
---

# Wie krijgt extra begeleiding op school?

<Keuzerij :breed="330" :rijen="[
  { vraag: 'Kun je de regel opschrijven?', uit: 'nee, geen duidelijke regel' },
  { vraag: 'Zijn er goede voorbeelden?', uit: 'ja, maar zijn ze eerlijk?' },
  { vraag: 'Wat kost een verkeerde uitkomst?', uit: 'veel: iemand mist hulp' },
  { vraag: 'Conclusie', uit: 'model helpt, mens beslist' },
]" />

<!--
VOORDOEN, hardop denken (0:12 tot 0:16). Eerst vraagt de klas zich af wat het antwoord is, dan klik ik.
Klik 1: "Kun je de regel opschrijven? Ik zou niet weten welke. Een cijfer onder de 5,5? Dan mis je een leerling die thuis iets heeft meegemaakt."
Klik 2: "Zijn er goede voorbeelden? We hebben oude lijsten van wie begeleiding kreeg. Maar waren dat de goede keuzes, of de keuzes die toen werden gemaakt? Dat is niet hetzelfde."
Klik 3: "Wat kost een verkeerde uitkomst? Wie wordt overgeslagen, krijgt geen hulp. Dat is groot." Klik 4: "Een model kan een lijst helpen maken, een mens beslist. Ik zeg dus ook wie het laatste woord heeft."
-->

---
clicks: 1
---

# Een app controleert of een getal priem is. Wat past?

<Keuze :opties="['Regels: er is een exacte methode', 'Leren van voorbeelden', 'Beide even goed', 'Geen van beide']" :goed="0" />

<!--
CONTROLE 1 (0:16 tot 0:18). Iedereen houdt het wisbordje tegelijk omhoog, daarna klik ik. Goed: A.
Wie B kiest, denkt dat AI altijd beter is. Wie C kiest, vergeet dat een regel ook sneller, goedkoper en uit te leggen is. Wie D kiest, snapt het probleem niet.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 4, rij 1 en 4: kun je de regel opschrijven?
-->

---
clicks: 3
---

# Wie mocht vroeger meedoen?

Elk blokje is een leerling: wijk en cijfer. Geel mocht meedoen.

<Besluiten />

<!--
UITLEG stap 2 (0:18 tot 0:23). 24 besluiten van vroeger over wie meedoet aan een talentprogramma. Elk blokje is een leerling met een wijk en een gemiddeld cijfer, en geel betekent toegelaten.
Eerst laat ik voorspellen, dan klik ik. Ik zeg waarop de klas let: de gele blokjes (toegelaten) per wijk en per cijfer. Een leerling legt daarna uit waarom een 9 in wijk B minder kans heeft dan een 5 in wijk A. Voor klik 1: "Als een model hiervan leert, waar kijkt het dan naar?" Klik 1: per wijk, A 9 van 12, B 3 van 12. Klik 2: per cijfer, 7 van 12 tegen 5 van 12. Klik 3: beide samen. Een leerling met een 9 in wijk B (2 van 6) wordt minder vaak toegelaten dan een 5 in wijk A (4 van 6).
Ik zeg: "Het model is niet slecht. Het telt wat in de trainingsdata staat. Die trainingsdata zijn de besluiten van mensen." Dat is het nieuwe idee: een model neemt het verleden over. Verwijzing naar I2.4: Daan uit I2.4 nam het toeval in zijn voorbeelden over; hier neemt het model de oneerlijkheid in zijn voorbeelden over.
CONTROLE 2 (wisbordje): "Een rekenfout in de code maakt prijzen te hoog. Is dat een vooroordeel in de data, ja of nee?" (Antwoord: nee, dat is een programmeerfout; een vooroordeel komt uit een scheef patroon in eerdere besluiten.)
Er is ook een kolom "club" (sportclub). Die komt in de volgende vraag terug.
-->

---
clicks: 1
---

# Je haalt de kolom "wijk" weg. Is het probleem weg?

<Keuze :opties="['Ja, dan ziet het model de wijk niet', 'Nee, een andere kolom verraadt de wijk', 'Nee, het model werkt dan niet meer', 'Alleen bij hoge cijfers']" :goed="1" />

<!--
CONTROLE 3 (0:23 tot 0:25). Iedereen antwoordt op het wisbordje. Goed: B. In de tabel hebben 20 van de 24 leerlingen een club die past bij hun wijk (A: bijna allemaal ja, B: bijna allemaal nee). Wie in een club zit, is vaker toegelaten: 9 van 12 tegen 3 van 12, precies als bij de wijk.
Zo'n kolom heet een proxy: een kolom die een andere kolom verraadt. Het model vindt die kolom zelf.
Wie A kiest, denkt dat een kolom weghalen de oorzaak wegneemt. Wie C kiest, denkt dat de data dan onbruikbaar zijn. Heeft minder dan 80% het goed, dan kijken we samen naar de tabel van "club" op het werkblad (opdracht 2c).
-->

---

# Hoe groter het risico, hoe strenger de regels

- Onaanvaardbaar: verboden, zoals een sociale score
- Hoog risico: school, werk, lening
- Beperkt risico: melden dat het AI is
- Minimaal risico: spamfilter, spelletjes

<!--
UITLEG stap 3 (0:25 tot 0:28). De Europese AI-verordening (Verordening (EU) 2024/1689) deelt AI-systemen in vier klassen in. Hoe groter de gevolgen voor mensen, hoe meer eisen: bij hoog risico onder andere toezicht van een mens, goede data en uitleg achteraf.
Ik controleer de datums en voorbeelden (zie Materiaal in het lesplan). Dit is dezelfde vraag als vraag 3 van de drie vragen, nu in wetgeving.
Ik vraag: "Waar zou de extra begeleiding van slide 7 vallen?" Hoog risico (onderwijs).
-->

---
clicks: 1
---

# Een model heeft meestal gelijk. Wat blijft nodig?

Het helpt bij besluiten over toeslagen.

<Keuze :opties="['Niets, 95% is genoeg', 'Een model zonder fouten', 'Een model dat zelf beslist', 'Een mens die nakijkt en herstelt']" :goed="3" />

<!--
CONTROLE 4 (0:28 tot 0:30). Iedereen antwoordt op het wisbordje. Goed: D. Ik vraag erbij: "Wie zijn de overige 5%?"
Wie A kiest, vergeet wie er geraakt wordt. Wie B kiest, wil iets wat niet bestaat. Wie C kiest, laat niemand verantwoordelijk.
Ik wijs erop dat ook 95% op de testdata (I2.4) niets bewijst over eerlijkheid. Testdata uit dezelfde oude besluiten meet alleen of het model die besluiten goed nabootst, ook de oneerlijke.
Een voorbeeld voor de klas, kort en zonder namen: de Autoriteit Persoonsgegevens oordeelde in 2020 dat een risicomodel bij kinderopvangtoeslag nationaliteit onrechtmatig gebruikte. Ik controleer de formulering van tevoren. Het punt voor de les: de gevolgen waren groot, en de uitkomst was moeilijk na te kijken en te herstellen.
Een mens die meebeslist helpt alleen als die mens echt kan nakijken, herstellen en tijd heeft.
-->

---
clicks: 1
---

# Samen: past AI bij deze bibliotheek?

Een bibliotheek wil boeken op genre sorteren met de samenvatting.

<div v-click>

Regel: nee. Voorbeelden: veel. Gevolgen: klein. Dus een model, een mens kijkt mee.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:30 tot 0:36). Ik doe: casus van slide 7. Wij doen: casus 1a hierboven samen op wisbordjes; ik help met een vraag ("Kun je de regel precies opschrijven?"), niet met het antwoord.
Jij doet: casus 1b alleen (werkblad). Daarna op het wisbordje A, B of C: "regels, model of mens".
Dan klik ik voor het antwoord op 1a. Heeft minder dan 80% het goed op het wisbordje, dan doen we casus 1b samen.
-->

---

# Nu jij: werk op het werkblad

- Iedereen: 1c, 1d, 1e en 2. Vwo ook 2f.
- Alleen, de eerste twee minuten zonder hulp
- Vast? Eerst je buur, dan ik
- Klaar? Opdracht 6.

Thuis havo: 4 en 5. Thuis vwo: 3, 4 en 5.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 3 en 4 goed gingen.
Ik zeg de zes punten: wat (de route; havo maakt thuis 4 en 5, vwo 3, 4 en 5, samen ongeveer 20 minuten), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee) en klaar (opdracht 6).
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Opdracht 1 en 2 kunnen op papier. Opdracht 3 vraagt een computer: huiswerk voor vwo, extra voor havo. Wie thuis geen computer heeft, schrijft bij 3 alleen de voorspellingen op en draait het programma op school.
-->

---

# Wat neem je mee uit deze les?

1. Welke drie vragen stel je voordat je AI kiest?
2. Waarom blijft een model oneerlijk als je de kolom weghaalt?
3. Waarom moet een mens een uitkomst kunnen nakijken?
4. Wat snap je nog niet helemaal?

Schrijf je antwoorden met je naam op een briefje.

<!--
EXIT-TICKET (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 regel opschrijven, voorbeelden, wat een verkeerde uitkomst kost. 2 De besluiten van vroeger waren al oneerlijk en een andere kolom verraadt de groep. 3 Bij grote gevolgen moet je een fout kunnen zien en herstellen.
Na de les noteer ik per antwoord het percentage. Is bij vraag 2 minder dan 80% goed, dan begin ik I3.1 met een mondelinge vraag over de kolom die je weghaalt.
-->

---
layout: end
---

# Nu train je zelf een model

Volgende les: neem je laptop met Python mee

<!--
AFSLUITING (0:49). Vooruitblik op I3.1: een practicum waarin je een model van binnen ziet leren op je eigen voorbeelden. De leerlingen nemen hun laptop mee, met Python. Ik deel de map materiaal van I3.1 (leer.py, voorbeelden.txt, test_voorbeeld.txt) nu uit of zet die online, zodat de leerlingen de map voor de les op hun laptop hebben.
-->
