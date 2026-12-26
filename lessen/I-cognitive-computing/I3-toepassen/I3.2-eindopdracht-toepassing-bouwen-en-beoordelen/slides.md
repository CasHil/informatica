---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "I3.2 Eindopdracht: een AI-toepassing bouwen en beoordelen"
info: Informatica havo/vwo, domein I Cognitive computing, subdomein I3 Toepassen.
layout: cover
---

# Een AI-toepassing bouwen en beoordelen

Hoe goed is een model dat je zelf maakte?

<!--
Les I3.2. Vorige les: practicum eigen model trainen (I3.1). Dit is voor havo de laatste les van het thema; vwo heeft nog I3.3.
Klaarleggen: wisbordjes en stiften, werkblad I3.2 (één per tweetal), de map materiaal (model.py, tekst.py, voorbeeldprogramma's), briefjes voor het exit-ticket. Leerlingen nemen hun laptop mee met de bestanden van I3.1 (leer.py, voorbeelden.txt, test.txt, logboek).
-->

---
clicks: 1
---

# Twee scores. Welke zet je in je verslag?

Het model scoort 95% op je trainingsdata en 70% op de testdata van een ander tweetal.

<Keuze :opties="['Alleen 95%', 'Beide, en wat het verschil zegt', 'Alleen 70%', 'Het gemiddelde']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit I3.1. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Wie A kiest, kiest de mooiste score: 95% zegt alleen dat het model de trainingsdata kent. Wie C kiest, laat de score op de trainingsdata weg, maar het verschil tussen de twee is het bewijs van overfitten (I2.4). Wie D kiest, maakt een getal zonder betekenis.
Mondelinge ophaalvraag uit I2.6: "Welke drie vragen stel je om te beslissen of een model past?" (kun je de regel opschrijven, zijn er veel goede voorbeelden, wat kost een verkeerde uitkomst). Ik wacht minstens drie seconden en kies de beurt met een naamstokje.
Brugzin: "Vandaag begint jullie eindopdracht. Het gaat erom te laten zien wat je model kan en wat niet."
-->

---
layout: statement
---

# Welk verslag is beter?

Twee tweetallen trainden hetzelfde model

<!--
ONTDEKKEN (0:03 tot 0:04). Op de volgende slide staan twee verslagen. De klas kiest in tweetallen: welk verslag is beter, en waarom? Twee minuten, daarna pas klik ik.
Ik zeg niets over beoordelingsonderdelen.
-->

---
clicks: 4
---

# Kies verslag A of B, en zeg waarom

<Verslagen />

<!--
ONTDEKKEN (0:04 tot 0:09). Eerst twee minuten in tweetallen. Dan vraag ik: "Welk is beter, en waarom?" Daarna klik ik, steeds één rij.
Bij elke klik vraag ik eerst: "Wat mist er bij A?" Klik 1: eerlijke test (98% op eigen, 71% op andermans tekeningen). Klik 2: fouten verklaard (de L in het midden). Klik 3: data genoemd. Klik 4: grens benoemd (weet ik niet, een mens kijkt).
Vóór de eerste klik zegt elk tweetal hardop A of B. De klas let op bij welke rij van A iets ontbreekt dat B wel heeft. Na elke klik legt een leerling uit waarom dat onderdeel het verslag betrouwbaarder maakt. De L in het midden is dezelfde soort fout als bij stap 7 van I3.1.
Ik zeg: "A klinkt mooier. B is beter, want je kunt B controleren en B zegt wat niet werkt."
-->

---
layout: statement
build: words
---

# Een goed verslag laat zien <Marker>wat niet werkt</Marker>

<!--
ONTDEKKEN afgerond (0:09 tot 0:10). De ontdekking krijgt een zin. Deze vier dingen horen in een goed verslag. Straks laat ik zien waarop je in totaal beoordeeld wordt en hoe zwaar elk onderdeel telt.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een probleem kiezen met de drie vragen
- Benoemen wat in een goed verslag staat
- Een planning maken die past

</Stagger>

<!--
DOELEN (0:10 tot 0:12). Waarom dit ertoe doet: wie alleen "het werkt" zegt, geeft anderen een mooier beeld dan de werkelijkheid. Beoordelen is het deel van het vak waar je het verschil maakt.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Doel 1 controleer ik bij controle 1 en 2 en mijlpaal 1, doel 2 bij controle 3 en het exit-ticket, doel 3 bij het planblad en het exit-ticket.
-->

---
clicks: 4
---

# Jij bouwt een toepassing met een eigen model

<Stagger :at="1">

- Kies een probleem dat past
- Maak eigen data, train het model
- Test op andermans data
- Beoordeel het in een verslag

</Stagger>

<!--
UITLEG stap 1 (0:12 tot 0:14). De opdracht in vier stappen. Het model is dat van I3.1: één neuron, met de knoppen (gewichten en bias) die je traint. Het nieuwe is dat het programma ook zegt wanneer het niet zeker is: "weet ik niet", dan kijkt een mens.
Nu deel ik het werkblad uit, één per tweetal. Niet eerder: het verslagsjabloon verklapt de ontdekking. Alles staat op het werkblad. Het eindproduct: een programma, de data en een verslag.
-->

---

# Twee routes, of een eigen idee

- Route A: tekeningen van 5 bij 5 herkennen
- Route B: berichten sorteren op onderwerp
- Eigen idee? Laat het eerst aan mij zien

<!--
UITLEG stap 1 (0:14 tot 0:16). Route A: je eigen leer.py en voorbeelden.txt uit I3.1; je kiest zelf twee letters of tekens en bouwt de toepassing eromheen (voorbeeld: herken_tekening.py).
Route B: berichten omzetten in getallen met tekst.py en model.py (voorbeeld: herken_bericht.py). Je kiest zelf twee onderwerpen.
Eigen idee mag, als de data uit getallen of tekst bestaan, het model hetzelfde blijft en de drie vragen kloppen. Ik keur het vooraf goed.
Wie al een werkend model heeft van I3.1: route A, meteen verder.
-->

---
clicks: 1
---

# Voor welk plan past een eigen model?

<Keuze :opties="['De btw op een bon uitrekenen', 'Beslissen wie een boete krijgt', 'Berichten sorteren op onderwerp', 'Tafels van vermenigvuldiging uitrekenen']" :goed="2" />

<!--
CONTROLE 1 (0:16 tot 0:18). Iedereen houdt het wisbordje tegelijk omhoog. Goed: C.
Wie A of D kiest, vergeet dat je de regel kunt opschrijven (btw, tafels). Wie B kiest, vergeet de grote gevolgen en de kans op oneerlijkheid: een mens beslist (I2.6).
Heeft minder dan 80% het goed, dan ga ik terug naar de drie vragen uit I2.6 (kun je de regel opschrijven, zijn er voorbeelden, wat kost een verkeerde uitkomst).
-->

---
clicks: 4
---

# Een plan in vier regels

Voorbeeld: berichten sorteren op sport en school.

<Stagger :at="1">

- Probleem en de drie vragen
- Data: eigen en van een ander tweetal
- Test: score op trainingsdata en testdata
- Grens: wanneer kijkt een mens?

</Stagger>

<!--
VOORDOEN, hardop denken (0:18 tot 0:22). Voorbeeld: berichten in de klassenchat sorteren op sport en school.
Klik 1: "Kan ik de regel opschrijven? Nee, een woord als 'training' hoort bij sport, maar 'de les' kan ook over gym gaan. Veel voorbeelden? Ja, twintig. Wat kost een verkeerde uitkomst? Weinig. Dus een model past."
Klik 2: "Ik schrijf zelf twintig berichten en haal er twintig van een ander tweetal bij voor de test. Mijn berichten zijn allemaal van mij: een zwak punt, dat moet in het verslag."
Klik 3: "Ik test op mijn eigen berichten (trainingsdata) en op die van het andere tweetal (testdata). Ik verwacht dat de tweede score lager is. Bij elke fout kijk ik welke woorden het model de verkeerde kant op duwden."
Klik 4: "Als het model niet zeker is, zegt het weet ik niet en kijkt een mens. En ik noem wie het model benadeelt: berichten met veel typefouten of in een andere taal."
Ik zeg erbij: "Tussen 0,3 en 0,7 zegt het programma: weet ik niet zeker."
CONTROLE 2 (wisbordje): "Het model geeft zekerheid 0,55. Geeft de toepassing een vast antwoord, of zegt hij 'weet ik niet zeker'?" (Antwoord: weet ik niet zeker, zodat een mens kijkt; wie een vast antwoord kiest, ziet twijfel als een mislukking.)
-->

---

# Waarvoor krijg je punten?

| Onderdeel | Punten |
| --- | --- |
| Probleem en data | 25 |
| Werking en test | 35 |
| Fouten en grenzen | 25 |
| Proces en uitleg | 15 |

<!--
UITLEG stap 3 (0:22 tot 0:25). De eisen staan op het werkblad; de beoordeling werkt met acht onderdelen op vier niveaus, 0 tot en met 3. Niveau 2 is wat ik van iedereen verwacht. Deze vier groepen zijn de samenvatting: 100 punten.
Ik zeg: "De helft van de punten gaat niet over of het werkt. Het gaat over wat je weet over wat het niet kan." Hoe zwaar de opdracht meetelt voor het schoolexamen, staat in het PTA.
Proces en uitleg zijn individueel: ik stel ieder een paar vragen over de eigen code.
-->

---
clicks: 1
---

# "Het model is eerlijk." Welk bewijs hoort erbij?

<Keuze :opties="['De score per groep apart', 'Niets, een computer is neutraal', 'De totaalscore', 'Het aantal rondes']" :goed="0" />

<!--
CONTROLE 3 (0:25 tot 0:27). Iedereen houdt het wisbordje tegelijk omhoog. Goed: A.
Wie B kiest, vergeet dat een model de data van mensen overneemt (I2.6). Wie C kiest, vergeet dat een totaalscore een groep kan verbergen die slecht scoort. Wie D kiest, kiest iets wat niets zegt over eerlijkheid.
Heeft minder dan 80% het goed, dan zet ik op het bord: totaal 90% goed. Berichten zonder typefouten 98%, met typefouten 50%. Ik vraag: wie merkt dat het totaal iets verbergt?
-->

---

# Maak je plan op het werkblad

1. Kies je route en een probleem
2. Beantwoord de drie vragen
3. Schrijf de vier regels van je plan
4. Vul de planning in

<Timer :minuten="6" />

<!--
BEGELEIDE INOEFENING (0:27 tot 0:33). Eerst doen we één voorbeeld voor route A (twee letters herkennen) samen op wisbordjes: waar komen de testdata vandaan, en wanneer zegt het programma "weet ik niet zeker"? Ik help met een vraag ("Van wie krijg je tekeningen die het model nog niet zag?"), niet met het antwoord. Daarna vult elk tweetal het planblad op het werkblad in. Ik loop rond en teken mijlpaal 1 af: (1) de drie vragen, met als antwoord model of mens met hulp, geen regels; (2) een plan om andermans data voor de test te krijgen; (3) een grens; (4) een planning die in de uren past.
Een tweetal dat nog niet kan kiezen, wijs ik op de twee voorbeelden op het bord (route A en B). Is een plan nog niet goed, dan zeg ik wat ontbreekt en kom ik terug.
-->

---

# Begin met je data

- Maak je data
- Eerst twee minuten zonder hulp
- Vast? Eerst je buur, dan ik
- Klaar? Train je model

Thuis afmaken: havo 3 uur, vwo 4.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:44). Begin pas als controle 3 goed ging. Ik zeg de zes punten: wat (data maken, de bestanden uit de map materiaal openen), hoe (in het tweetal, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een ander tweetal, dan ik), het werk (ik teken mijlpaal 1 af; wat niet af komt, is thuiswerk) en klaar (train je model). Ik loop eerst langs de tweetallen die twijfelden en teken mijlpaal 1 af.
Wat niet af komt, is thuiswerk: havo ongeveer drie uur, vwo ongeveer vier uur (zie lesplan). Ik maak bij het planblad meteen een afspraak over de inlevermomenten.
-->

---

# Schrijf dit op een briefje, met naam

1. Je plan in drie zinnen: probleem, data en test, grens
2. Twee dingen in je verslag, buiten de score
3. Hoeveel uur werk je thuis, en wanneer?

<!--
EXIT-TICKET (0:44 tot 0:48). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 een plan dat de drie vragen heeft doorlopen, met data van een ander tweetal en een grens. 2 Bijvoorbeeld de verklaarde fouten, de herkomst van de data, wie het model benadeelt, de grens waar een mens kijkt. 3 Een eerlijke schatting met een dag.
Na de les noteer ik per vraag het percentage goed en fout. Ik lees vraag 1: wie "het model beslist" schrijft bij een probleem met grote gevolgen, spreek ik aan voor het eerste inlevermoment.
-->

---
layout: end
---

# Bouwen, testen, beoordelen

Zo beoordeel je elk AI-systeem

<!--
AFSLUITING (0:48 tot 0:50). Ik verzamel de planbladen. Ik noem de inlevermomenten en de inleverdatum (de school bepaalt ze). Havo is klaar met de theorie. Vwo krijgt nog één les.
-->
