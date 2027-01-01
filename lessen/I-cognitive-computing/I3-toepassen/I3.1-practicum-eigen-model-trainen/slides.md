---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "I3.1 Practicum: je eigen AI-model trainen"
info: Informatica havo/vwo, domein I Cognitive computing, subdomein I3 Toepassen.
layout: cover
---

# Train je eigen model

Herkent het ook de tekeningen van je buren?

<!--
Les I3.1. Vorige les: Wanneer gebruik je AI? (I2.6). Volgende les: eindopdracht (I3.2).
Klaarleggen: laptops met Python, de map materiaal (leer.py en voorbeelden.txt), wisbordjes, papier met een leeg raster van 5 bij 5, werkblad I3.1 (één per tweetal), het reflectieformulier (één per leerling), mijn lijst voor de mijlpalen.
-->

---
clicks: 1
---

# Je test op je trainingsdata. Wat meet je?

<Keuze :opties="['Hoe goed het nieuwe voorbeelden aankan', 'Hoe goed het de trainingsdata kent', 'Hoe snel het is', 'Niets']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit I2.4. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Die score zegt niets over testdata en kan overfitten verbergen (I2.4). Wie A kiest, denkt dat testen altijd nieuw materiaal is. Wie C kiest, verwart nauwkeurigheid met snelheid. Wie D kiest, ziet niet wat de score meet.
Traceervraag, mondeling, uit D1.8 en D1.13: ik zet op het bord gewichten = [2, 3, 1], pixels = [1, 0, 1], som = 0 en een lus for i in range(3): som = som + gewichten[i] * pixels[i]. "Welke waarde heeft som na de lus?" Iedereen schrijft het getal op het wisbordje, ik wacht minstens drie seconden en kies de beurt met een naamstokje. Goed: 3. Wie 6 zegt, laat pixels[i] weg en telt alle gewichten op. Dan loop ik de lus nog één keer langs en noem ik de waarden hardop.
Brugzin: "Vandaag train je een model op je eigen tekeningen (trainingsdata) en test je het op die van de buren (testdata). Voorspel wat er gebeurt."
Kort terug naar I2.6: "Op de briefjes stond soms dat een model zelf discrimineert. Vandaag zie je aan je eigen tekeningen waar een model zijn getallen vandaan haalt."
-->

---
clicks: 3
---

# Drie lessen: trainen, bouwen, begrijpen

<Stagger :at="1">

- Vandaag: jij traint een eigen model
- Volgende les: jij bouwt een toepassing
- Daarna (vwo): waarom trainen werkt

</Stagger>

<!--
OVERZICHT van de unit (0:02 tot 0:03). Eerst train je zelf een model, dan bouw je er een toepassing van en beoordeel je die, en vwo kijkt ook onder de motorkap.
Elke les bouwt voort op de vorige. Ik zeg dat vandaag de eerste stap is en dat wat je nu traint, in I3.2 terugkomt.
-->

---

# Welke vakjes tellen voor een T?

Kleur op je blaadje de vakjes die bij een T horen. Doe hetzelfde voor L.

```text
T       L
#####   #....
..#..   #....
..#..   #....
..#..   #....
..#..   #####
```

<!--
ONTDEKKEN (0:03 tot 0:05). De klas tekent op een blaadje met een leeg raster van 5 bij 5 welke vakjes naar hun idee voor T pleiten (en welke voor L). Twee minuten, alleen.
Ik vertel niet wat goed is. Ik loop rond: veel leerlingen kleuren de bovenste rij en het midden. Een paar leerlingen laten hun blaadje zien.
Ik vraag: "Welk vakje wijst het sterkst op een T of een L? Welk vakje zegt niets?"
-->

---
clicks: 4
---

# Het model leert welke vakjes tellen

<Gewichtenkaart />

<!--
ONTDEKKEN (0:05 tot 0:09). Een echt model, getraind op zes tekeningen (drie T, drie L). Elk vakje heeft een getal, het gewicht. Donker trekt naar T, blauw naar L.
Voor elke klik vraag ik: "Wat verwacht je nu?" Klik 1: na één ronde zijn de getallen klein, de bovenste rij en het midden worden donker. Klik 2: sterker. Klik 3: na tien rondes bijna klaar. Klik 4: na 200 rondes zijn alle zes goed, gemiddelde fout 0,00.
Ik vraag: "Komt dit overeen met jouw blaadje? Waar zat je ernaast?" Het model heeft het niet geleerd van een regel, maar van voorbeelden.
Ik wijs erop dat de linkerkolom en de onderste rij blauw zijn: die pleiten voor L. De vakjes rechts in het midden zijn bijna nul: die doen er niet toe.
De klas let op de kleur van de bovenste rij en van de linkerkolom, en op de gemiddelde fout naast het raster. Na klik 4 legt een leerling (naamstokje) waarom de vakjes rechts in het midden bijna nul zijn.
-->

---
layout: statement
build: words
---

# Trainen is de <Marker>knoppen</Marker> bijstellen

Elk vakje heeft een getal: het gewicht.

<!--
TERUGBLIK EN NAAM (0:09 tot 0:10). Je kent dit uit I2.3: de knoppen zijn alle gewichten en de bias samen. Een gewicht is hier het getal bij een vakje: hoe sterk dit vakje voor T pleit. De getallen heeft niemand getypt: ze komen uit de trainingsdata. Dit is een neuraal netwerk met één neuron (I2.3), zonder verborgen laag.
Nieuw vergeleken met I2.2 en I2.4: daar zocht je de knoppen door te proberen en een proef te houden als de fout kleiner werd. Hier laat de fout zelf zien welke kant elke knop op moet. Dat zien we op slide 9.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een model trainen met je eigen tekeningen
- Uitleggen wat twee scores samen zeggen
- Een fout verklaren met rij en kolom

</Stagger>

<!--
DOELEN (0:10 tot 0:11). Waarom dit ertoe doet: wie een model zelf traint, ziet dat het geen magie is maar getallen uit voorbeelden. Dat heb je nodig voor de eindopdracht.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Doel 1 controleer ik bij mijlpaal 1 en 2, doel 2 bij controle 2 en het reflectieformulier (vraag 2), doel 3 bij mijlpaal 3 en het reflectieformulier (vraag 3).
-->

---
clicks: 4
---

# Vier mijlpalen, elk met een paraaf

<Stagger :at="1">

- 1 Data klaar: zes tekeningen per letter
- 2 Het model leert: `voorspel` werkt
- 3 Getest op andermans tekeningen
- 4 Het reflectieformulier is ingevuld

</Stagger>

<!--
ROUTE (0:11 tot 0:12). Per mijlpaal zeg ik wat ik wil zien (zie lesplan, Aftekenen). Mijlpaal 1 en 2 tekent een ander tweetal af, mijlpaal 3 teken ik zelf af. Niemand wacht op een paraaf.
Mijlpaal 1 rond 0:25, mijlpaal 2 rond 0:29, mijlpaal 3 rond 0:42, mijlpaal 4 om 0:48.
Elk tweetal heeft één laptop met leer.py en voorbeelden.txt open. Wie alleen werkt, doet alles zelf.
-->

---
class: code-compact
---

# Eén stap van het leren

`doel` is het goede antwoord (T is 1, L is 0). `p` is wat het model zegt.

```python {all|1|2|3-4|5}
p = voorspel(gewichten, bias, pixels)
fout = p - doel
for i in range(AANTAL):
    gewichten[i] = gewichten[i] - LEERSNELHEID * fout * pixels[i]
bias = bias - LEERSNELHEID * fout
```

<!--
VOORDOEN, hardop denken (0:12 tot 0:16). Eén voorbeeld: een T, doel 1, het model zegt p = 0,1. De leersnelheid is 0,1: hoe groot de stap is.
Twee verschillen met eerder. Het neuron geeft nu geen 0 of 1 (I2.3), maar een zacht getal tussen 0 en 1 dat zegt hoe zeker het is; die regel staat al in leer.py. En de fout hier is het getal minus het doel van één voorbeeld, met teken en zonder kwadraat (I2.2): het teken zegt of het model te laag of te hoog zat.
Klik 1: "Het model geeft een getal tussen 0 en 1: hoe zeker het is dat het een T is. Nu zegt het 0,1. Maar het is een T."
Klik 2: "De fout is 0,1 min 1, dus min 0,9. Een grote fout, en negatief: het model zat te laag."
Klik 3: "Elke knop (elk gewicht) schuif ik op: min 0,1 keer min 0,9 keer het vakje. Is het vakje wit, dan is het 0 en doe ik niets. Is het zwart, dan is het 1: min 0,1 keer min 0,9 is plus 0,09. Het gewicht gaat omhoog."
Klik 4: "De bias doet hetzelfde voor een vakje dat altijd 1 is." Ik loop de code regel voor regel na en noem de waarden hardop. Haakt de klas af, dan zet ik één vakje op het bord en rekenen we dat ene gewicht samen uit. Bij klik 3 verwijs ik terug naar de gewichtenkaart van slide 5: het vakje dat omhoog gaat, wordt blauwer. Slotzin: "Kijk, vergelijk, schuif een stukje op. Duizend keer."
-->

---
clicks: 1
---

# Het doel is T, het model zegt 0,1

Wat gebeurt er met het gewicht van een zwart vakje?

<Keuze :opties="['Het gaat omhoog', 'Het gaat omlaag', 'Het blijft gelijk', 'Het wordt nul']" :goed="0" />

<!--
CONTROLE 1 (0:16 tot 0:17). Iedereen houdt het wisbordje tegelijk omhoog. Goed: A. Min 0,1 keer min 0,9 keer 1 is plus 0,09.
Wie B kiest, kijkt naar de richting van de fout in plaats van de bijstelling: het model zat te laag, dus het gewicht moet omhoog. Wie C kiest, denkt dat een bijstelling alleen bij een kleine fout hoort. Wie D kiest, denkt dat een gewicht na een fout wordt gewist.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, klik 3 en 4.
Daarna één nieuw geval samen op wisbordjes: het doel is L (0), het model zegt 0,8, het vakje is zwart. Welke kant gaat het gewicht op? Ik help met een vraag ("Is de fout positief of negatief?"), niet met het antwoord (fout +0,8, bijstelling −0,08: omlaag).
-->

---

# Nu jij, deel 1: maak het model

1. Werkblad stap 1 tot en met 4
2. Eén typt, de ander denkt mee
3. Vast? Eerst je buur, dan ik
4. Klaar? Vraag een paraaf en ga door

<Timer :minuten="12" />

<!--
PRACTICUM DEEL 1 (0:17 tot 0:29). Ik zeg de zes punten: wat (werkblad stap 1 tot en met 4: open de bestanden, typ vier eigen tekeningen per letter erbij, schrijf voorspel, draai en laat je score zien), hoe (in het tweetal, bestuurder en navigator; de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst het andere tweetal, dan ik), het werk (een ander tweetal tekent mijlpaal 1 en 2 af; wat niet af komt, is huiswerk) en klaar (paraaf vragen en doorgaan met stap 5). Mijlpaal 1 rond 0:25, mijlpaal 2 rond 0:29.
Hulp bij voorspel: "Wat moet bij som komen voor vakje 0? En voor vakje 1? Hoeveel vakjes zijn er?" Dan: for i in range(AANTAL) en som = som + gewichten[i] * pixels[i].
Een score van 50% op de trainingsdata betekent bijna altijd: voorspel is nog niet geschreven.
Wie sneller klaar is: stap 5 alvast, bestand naar een ander tweetal sturen.
-->

---
clicks: 1
---

# Het model scoort 100% op training en 60% op test

Trainingsdata zijn je eigen tekeningen, testdata die van de buren. Wat zegt dat?

<Keuze :opties="['Het model is perfect', 'Het model rekent fout', 'Het model is overfit op jouw tekeningen', 'De buren tekenen slecht']" :goed="2" />

<!--
CONTROLE 2 (0:29 tot 0:32). Handen van het toetsenbord. Iedereen houdt het wisbordje tegelijk omhoog. Goed: C.
Wie A kiest, leest alleen de eerste score. Wie B kiest, zoekt de fout in de code. Wie D kiest, heeft soms gelijk, maar ik laat eerst kijken welke tekeningen fout gaan en waarom. Het goede antwoord is overfitten (I2.4): te precies op de trainingsdata afgestemd. Met zo weinig tekeningen kan het ook aan te weinig voorbeelden liggen: meer tekeningen dichten de kloof (stap 8).
Heeft minder dan 80% het goed, dan ga ik terug naar slide 2: wat meet je als je op dezelfde voorbeelden test?
Daarna deel 2: bestand van de buren opslaan als test.txt.
-->

---

# Nu jij, deel 2: test het model

1. Werkblad stap 5 tot en met 8
2. Wissel: de ander typt nu
3. Vast? Eerst je buur, dan ik
4. Klaar? Vraag een paraaf en ga door

Vwo ook stap 8. Niet af? Thuis stap 5 tot 7. Vwo thuis ook de verwarringstabel.

<Timer :minuten="12" />

<!--
PRACTICUM DEEL 2 (0:32 tot 0:44). Ik zeg de zes punten opnieuw, kort: wat (werkblad stap 5 tot en met 8: bestand sturen, hun bestand opslaan als test.txt, draaien, één fout verklaren met de gewichten), hoe (het tweetal wisselt van bestuurder en navigator; de eerste twee minuten zonder hulp), hoe lang (de timer), hulp, het werk en klaar zoals bij deel 1. Mijlpaal 3 rond 0:42. Reserve: test_voorbeeld.txt uit de map materiaal.
Ik vraag bij een fout: "Welk vakje heeft het model verleid? Past dat bij het gewichtenraster?" Stap 8: één verbetering proberen (meer tekeningen, leersnelheid, rondes) en het effect meten.
Havo: stap 8 is extra. Vwo: stap 8 in de les, de verwarringstabel is huiswerk.
-->

---

# Wat neem je mee uit deze les?

1. Wat staat er in `voorbeelden.txt`?
2. Wat zegt het verschil tussen je scores?
3. Welk vakje verklaart één fout?
4. Wat doe je de volgende keer anders?

<!--
EXIT-TICKET (0:44 tot 0:48). Ik deel het reflectieformulier uit, één per leerling. Leerlingen vullen het alleen in, zetten hun naam erop en leveren het in bij de deur. Dat is mijlpaal 4.
Antwoorden: 1 tekeningen met een letter erbij, van beide letters, omdat het model anders niets heeft om te vergelijken. 2 Het model is overfit op wat het zag (de trainingsdata); de testdata laten zien waar de voorbeelden iets misten. 3 Een vakje met een hoog gewicht dat bij de fout hoorde.
Ik sorteer de formulieren op vraag 2. Wie schrijft "het model is slecht" spreek ik aan in I3.2. Na de les noteer ik per vraag het percentage goed en fout. Is minder dan 80% goed bij vraag 2, dan begin ik I3.2 met de ophaalvraag over de score op trainingsdata en testdata en laat ik een leerling uitleggen waarom beide scores in een verslag horen.
-->

---
layout: end
---

# Volgende les: de eindopdracht

Jij bouwt een toepassing

<!--
AFSLUITING (0:48 tot 0:50). Ik verzamel de reflectieformulieren. Het werkblad met het logboek neem je mee naar de volgende les. De leerlingen bewaren de bestanden: voorbeelden.txt, test.txt, leer.py. Volgende les begint de eindopdracht (I3.2); daar komen deze bestanden terug.
-->
