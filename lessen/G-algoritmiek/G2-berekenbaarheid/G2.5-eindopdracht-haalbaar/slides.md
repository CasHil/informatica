---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "G2.5 Eindopdracht: is dit probleem haalbaar voor een computer?"
info: Informatica havo/vwo, keuzethema G Algoritmiek, berekenbaarheid en logica, subdomein G2 Berekenbaarheid.
layout: cover
---

# Is dit probleem haalbaar?

Drie mensen willen je advies. Wie moet je teleurstellen?

<!--
Les G2.5, de eindopdracht van G1 en G2. Vorige les: het practicum (G2.4). Volgende les: logica (G3.1), die losstaat van G1 en G2.
Klaarleggen: het werkblad G2.5 (één per leerling), de meetkaart van G2.4 bij elke leerling (reserve-meetkaarten voor wie hem mist, in de antwoorden), wisbordjes en stiften, rekenmachines, mijn lijst voor de regelvragen, exit-tickets.
Dit is een eindopdracht: er is een cijfer. Ik zeg dat bij de opzet (slide 10). De uitleg duurt 17 minuten, het schrijven 25.
-->

---
clicks: 1
---

# Kan één programma van elk programma zeggen of het stopt?

<Keuze :opties="['Ja, met genoeg geheugen', 'Nee, dat is bewezen onmogelijk', 'Ja, maar het duurt jaren', 'Dat weet nog niemand']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit G2.3, het stopprobleem.
Iedereen schrijft een letter op het wisbordje. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B: het is bewezen, voor elke computer, hoe snel of groot ook.
Wie A kiest, denkt dat het een kwestie van geheugen is. Wie C kiest, verwart onmogelijk met te traag: dat verschil is het onderwerp van vandaag. Wie D kiest, weet niet dat het bewezen is (Turing, 1936).
Is de klas het bewijs kwijt, dan zeg ik deze zin uit G2.3: "Stel dat `stopt` bestaat. Dan bouw je `dwars`, dat `stopt` op zichzelf laat kijken en het tegenovergestelde doet. Dat geeft een tegenspraak."
Brug: "Je hebt drie dingen geleerd waar 'kan dat?' over gaat. Vandaag zet je ze op een rij."
Tweede vraag mondeling, uit G1.4 (een eerdere unit): "Een rugzak met 20 voorwerpen: hoeveel rugzakken zijn er om te proberen?" Goed: 2 tot de 20, ongeveer een miljoen. Dat heb ik straks nodig bij casus 2. Ik kies een leerling met het naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen.
-->

---
clicks: 5
---

# Kan een computer dat? Kies A, B of C

<Drievakken />

<!--
ONTDEKKEN (0:03 tot 0:09). Vijf situaties, één voor één. Bij elke situatie kiest iedereen A, B of C op het wisbordje, bordjes omhoog, dan klik ik: de situatie valt in het goede vak.
Ik reken niet voor: wie twijfelt, moet zeggen waarom. Is de klas verdeeld, dan laat ik een leerling met een A en een leerling met een B hun reden zeggen.
Klik 1: hoogste getal van 1 miljoen: A. Een miljoen stappen is een duizendste seconde.
Klik 2: beste rondreis langs 25 steden: B. 24! : 2 rondreizen is ongeveer 3 × 10²³, bij 10⁹ per seconde ongeveer 10 miljoen jaar.
Klik 3: stopt elk programma: C. Geen kwestie van tijd.
Klik 4: twee gelijke scores in 100 000, alle paren: A, verrassend. Ongeveer 5 × 10⁹ paren: vijf seconden. Alle paren vergelijken klinkt veel, maar het groeit maar kwadratisch.
Klik 5: de beste rugzak met 60 voorwerpen: B. 2⁶⁰ rugzakken: ongeveer 37 jaar.
Bij klik 5 vraag ik: "Wat is het verschil tussen B en C?" De klas moet zeggen: bij B kan het in principe wel, bij C kan het nooit.
Ik zeg waarop de klas let: hoeveel stappen het is en hoe snel de computer is. De leerling die het verschil tussen B en C zegt, verklaart het.
Dit is de ontdekking: dezelfde vraag, drie verschillende antwoorden. Eén woord ("moeilijk") dekt twee heel verschillende dingen.
-->

---
layout: statement
---

# Haalbaar, te traag, of <Marker>onmogelijk</Marker>

<!--
ONTDEKKEN (0:09). Nu krijgen de vakken hun naam. A is haalbaar: het lukt binnen de tijd die je wilt wachten. B is te traag: het lukt wel, maar niet binnen de tijd die je wilt wachten; daar zoek je een goede, snelle regel (een heuristiek). C is onmogelijk, ofwel onberekenbaar: er is geen programma voor, hoe snel de computer ook is.
Verbind met het practicum: de grens van een minuut was daar onze keuze voor de tijd die we wilden wachten.
Een leerling zegt het verschil tussen B en C in eigen woorden.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een probleem indelen en zeggen waarom
- Uitrekenen of een probleem haalbaar is
- Een eerlijk advies schrijven

</Stagger>

<!--
DOELEN (0:09 tot 0:10). De doelen komen na de ontdekking: de leerlingen hebben de drie soorten dan zelf gezien.
Waarom dit ertoe doet: wie een probleem krijgt, moet kunnen zeggen of een computer het kan, of het te lang duurt, en wat te doen. Dat is wat een ontwikkelaar of onderzoeker doet voordat hij begint.
Elk doel heeft een werkwoord en zegt hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Doel 1 controleer ik bij controle 1, doel 2 bij controle 2, doel 3 bij controle 3 en in het exit-ticket.
-->

---
clicks: 4
---

# Een advies in vier zinnen

<Advies />

<!--
VOORDOEN, hardop denken (0:10 tot 0:14). Eén klik per zin. Ik zeg steeds de vraag die bij de zin hoort, en dan de zin.
Klik 1: "Haalbaar, te traag of onmogelijk? Vakken met dezelfde leerlingen mogen niet op hetzelfde tijdstip: dat is het kleurprobleem uit G1.4. Alles proberen duurt jaren, dus te traag. Dat zeg ik meteen."
Klik 2: "Wat kost het? Ik reken. Vijf tijdstippen, veertig vakken: 5 tot de veertigste, ongeveer 9 maal 10 tot de 27. Een computer doet 10 tot de 9 per seconde, dus ongeveer 3 maal 10 tot de 11 jaar. Een cijfer, geen gevoel."
Klik 3: "Wat adviseer ik? Een gulzige regel: elk vak het eerste tijdstip dat nog vrij is. Dat is snel."
Klik 4: "Wat weet ik niet? Ik heb niet gemeten hoe goed die regel is. Dat schrijf ik op, want Daan beslist erop. Een advies zonder dat is geen eerlijk advies."
Ik zeg erbij: "In jullie advies komt hetzelfde: soort, cijfers, advies, en wat je niet zeker weet. Voor onmogelijke problemen is zin 3 anders: dan adviseer je wat wél kan."
Wat hier niet bij komt: een bewijs dat de gulzige regel werkt voor kleuren; dat heb ik hier niet gedaan en dat zeg ik daarom in zin 4.
-->

---
clicks: 1
---

# Sam moet 50 pakketten wegen: past het in de bakfiets?

<Keuze :opties="['Haalbaar: 50 keer optellen', 'Te traag: 2⁵⁰ mogelijkheden', 'Onmogelijk', 'Dat weet je pas na meten']" :goed="0" />

<!--
CONTROLE 1 (0:14 tot 0:15). Doel 1. De klas houdt de wisbordjes tegelijk omhoog.
Goed is A: je hoeft niet te kiezen, alleen op te tellen en te vergelijken met de maximale lading. 50 optellingen.
Wie B kiest, ziet "pakketten" en "bakfiets" en denkt aan het rugzakprobleem: daar kies je de beste combinatie, hier controleer je één. Nakijken is makkelijk, de beste vinden is moeilijk (G1.4).
Wie C kiest, ziet het niet als rekenprobleem. Wie D kiest, weet niet dat je het uit de aard van het probleem kunt zeggen.
Heeft minder dan 80% het goed, dan doe ik slide 3, klik 1 en klik 4 nog een keer en vraag ik: wat moet je doen, en hoeveel stappen is dat?
-->

---
clicks: 1
---

# 5 × 10⁹ stappen, 10⁹ per seconde: hoe lang?

<Keuze :opties="['0,005 s', '5000 s', '5 s', '50 jaar']" :goed="2" />

<!--
CONTROLE 2 (0:15 tot 0:16). Doel 2. De klas houdt de wisbordjes tegelijk omhoog.
5 × 10⁹ gedeeld door 10⁹ is 5 seconden. Haalbaar. Zo ziet een rekensom eruit die je in je advies zet.
Wie A kiest, deelt andersom. Wie B kiest, rekent met 10⁶ stappen per seconde. Wie D kiest, vergelijkt met het rugzakprobleem en hoeft niet te rekenen.
Heeft minder dan 80% het goed, dan reken ik op het bord 5 000 000 000 gedeeld door 1 000 000 000 en zeg ik wat dat betekent voor "haalbaar": binnen de tijd die je wilt wachten.
-->

---
clicks: 1
---

# Welke slotzin hoort bij een eerlijk advies?

<Keuze :opties="['Dit lukt altijd, hoe groot het ook wordt.', 'Ik heb op drie kleine scholen getest. Bij een grote school weet ik het niet.', 'Dit is bewezen het beste.', 'Met een snellere computer lost dit zich op.']" :goed="1" />

<!--
CONTROLE 3 (0:16 tot 0:17). Doel 3. De klas houdt de wisbordjes tegelijk omhoog.
Goed is B: het zegt wat gemeten is en wat niet. Zo heeft Sam wat hij nodig heeft om te beslissen.
Wie A of C kiest, doet alsof een paar tests een bewijs zijn. Dan ga ik terug naar controle 4 van G2.4. Wie D kiest, vergeet dat een snellere computer bij zo'n probleem maar een paar stappen extra oplevert (G2.4, stap 2f).
Heeft minder dan 80% het goed, dan doe ik slide 6 klik 4 nog een keer en vraag ik: "Wat moet Daan nog weten voordat hij beslist?"
-->

---

# Drie vragen aan jou

1. Yara: kan de computer dit snel?
2. Sam: hoe lang duurt het?
3. Noor: kan het wel?

Havo: alles zonder (vwo). Vwo: ook (vwo).

Eerste twee minuten: geen hulp. Vast? Eerst je buur.

Klaar? Loop de inleverlijst na. Vwo: daarna 2g en 2h.<br>Thuis: wat niet af is.

<!--
OPZET (0:17 tot 0:19). Ik begin pas als controle 1, 2 en 3 goed gingen.
Ik zeg de zes punten: wat (de drie casussen, per route), hoe (alleen, je eigen advies, de eerste twee minuten zonder hulp), hoe lang (de timer, 25 minuten), hulp (eerst de buur, dan ik), het werk (je levert het in en het telt mee voor het cijfer) en klaar (de inleverlijst nalopen).
Elke leerling schrijft zijn eigen advies; de meetkaart van het practicum is je gereedschap.
Yara wil in 200 000 scores twee gelijke vinden (haalbaar). Sam wil elke ochtend de beste route langs 20 adressen (spoor A) of de beste lading van 50 pakketten (spoor B): dat reken je met je meetkaart. Noor wil een app die van elk programma zegt of het ooit stopt.
Spoor A is de rondreis, spoor B het rugzakprobleem: hetzelfde spoor als in het practicum.
Het cijfer: dit advies telt samen met het practicum voor het cijfer van thema G. Het beoordelingsmodel is er voor jullie ook (een korte versie staat op het werkblad).
-->

---

# Zo wordt het beoordeeld

- Je indeling klopt, met een reden
- Je cijfers komen uit je meetkaart
- Je zegt wat je niet weet
- Je kunt het uitleggen

<!--
OPZET (0:19 tot 0:20). Vier regels, ik lees ze voor en wijs naar het werkblad: daar staan de niveaus.
Vierde regel: ik stel elke leerling één regelvraag over het eigen advies ("Hoe kom je aan dit getal?", "Waarom is dit onmogelijk en niet te traag?"). Wat je niet kunt uitleggen, telt niet mee.
Hulp mag: de meetkaart, je aantekeningen, een rekenmachine en vragen aan je partner uit het practicum. Je schrijft je eigen advies. Of een AI-hulp mag, zeg ik hier (mijn keuze vooraf, de afspraken staan in het lesplan).
-->

---

# Schrijf je advies: 25 minuten

<MijlpalenG2 :nu="2" />

<Timer :minuten="25" />

<!--
EINDOPDRACHT (0:20 tot 0:45). Ik zet de klok op 25 minuten en klik op start.
Planning: 0:20 casus 1 (4 minuten), 0:24 casus 2 (10 minuten, met mijlpaal 4), 0:34 casus 3 (7 minuten), 0:41 nalopen met de inleverlijst, 0:44 inleveren.
Mijlpaal 4: het advies heeft cijfers. Ik teken af bij casus 2. Ik stel elke leerling één regelvraag, vanaf casus 2, en noteer het niveau. Wie ik niet haal, krijgt de vraag tijdens het zelfstandig werken van G3.1, met het eigen advies erbij. Mijlpaal 5: ingeleverd, om 0:44.
Tijdbewaking: 0:24 "Wie is aan casus 2 begonnen?" 0:30 "Staat er in casus 2 een getal met een eenheid?" 0:36 "Noor: wat kan er wél?" 0:41 "Inleverlijst. Staat bij elke casus een zin over wat je niet zeker weet?"
Ik loop eerst langs leerlingen zonder meetkaart (reserve-meetkaart uit de antwoorden) en langs de leerlingen die bij controle 2 twijfelden. Wie bij controle 1 of 2 fout had, werkt de eerste minuten met mij aan casus 1. Bij het rondlopen vraag ik "Hoe controleer je dat?" of "Hoe kom je aan dit getal?".
-->

---

# Exit-ticket

1. Een app zegt van elk programma of het stopt. Haalbaar, te traag of onmogelijk?
2. n = 30 duurt 3 uur. Elke n erbij verdubbelt de tijd. En n = 33?
3. Schrijf de slotzin van een eerlijk advies

<!--
AFSLUITING (0:45 tot 0:49). Leerlingen schrijven het na het advies op een briefje met hun naam erop en leveren het in bij de deur. Bij vraag 1 lees ik de volle vraag voor: "Een app moet van elk programma zeggen of het stopt. Haalbaar, te traag of onmogelijk?" Die vraag gaat over doel 1 (onmogelijk). De volle vraag voor 2: "Bij n = 30 duurt het 3 uur en elke stap erbij is twee keer zoveel. Hoe lang bij n = 33?". Vraag 2 over doel 2 (3 × 2 × 2 × 2 = 24 uur: drie stappen, factor 8). Vraag 3 over doel 3: een slotzin die zegt wat je niet zeker weet.
Na de les noteer ik per vraag het percentage goed en fout. Ik neem de adviezen in. Ik neem ook de meetkaarten en de werkbladen van G2.4 in: ze horen bij het cijfer.
-->

---
layout: statement
---

# Wat kan, wat kan niet, wat kost het?

<!--
AFSLUITING (0:49 tot 0:50). G1 en G2 zijn hiermee af: groei, moeilijke problemen, goed genoeg, wat rekenen is, wat nooit kan. Ik zeg: "Bij elk probleem kun je nu de drie vragen stellen." Hierna komt nog één losse les in dit thema: logica (G3.1).
-->
