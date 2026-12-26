---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "I2.4 Een AI-model trainen en testen"
info: Informatica havo/vwo, thema I Cognitive computing, subdomein I2 Kenmerken.
layout: cover
---

# Trainen en testen

Waarom een model misgaat

<!--
Les I2.4. Vorige les: I2.3 Hoe een neuraal netwerk werkt. Volgende les: I2.5 Taalmodellen, het volgende woord voorspellen.
Klaarleggen: wisbordjes en stiften, werkblad I2.4 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Waarom proberen we niet alle knopstanden?

Het netwerk van vorige les had 9 knoppen.

<Keuze :opties="['Er zijn er veel te veel', 'Het netwerk past dan niet', 'De fout wordt groter', 'Een knop heeft één waarde']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit I2.3: 9 knoppen met elk 7 waarden zijn 7 tot de macht 9, ruim 40 miljoen standen.
Iedereen schrijft een letter op het wisbordje. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: A. Wie B of C kiest, zoekt het probleem in het netwerk of de fout, niet in het aantal. Wie D kiest, denkt dat een knop maar één waarde heeft.
Ik vraag mondeling: "Een echt netwerk heeft miljoenen knoppen. Hoeveel standen?" Meer dan er atomen in het heelal zijn: alles proberen is onmogelijk. Dat is het probleem van het eerste deel van vandaag. Het tweede deel: hoe weet je dat een getraind model ook echt goed is?
Mondelinge vraag uit een eerdere unit (D1.8): "Welke getallen geeft `range(3)`?" Goed: 0, 1 en 2. Naamstokje, minstens drie seconden wachten, een tweede leerling herhaalt het antwoord in eigen woorden. Ik zeg erbij: "Zo'n range zie je straks terug in de trainingslus."
-->

---
layout: statement
---

# Noor en Daan voorspellen cijfers

Ze leren van acht leerlingen. Wie doet het beter?

<!--
ONTDEKKEN (0:04 tot 0:05). Dezelfde acht leerlingen als in I2.2: uren geoefend en cijfer. Noor kiest de beste lijn (die van I2.2). Daan doet iets anders: hij onthoudt elk cijfer en voorspelt voor een nieuwe leerling het cijfer van de leerling die er het meest op lijkt (de dichtstbijzijnde in uren).
Ik zeg nog niets over trainen en testen.
-->

---
clicks: 5
---

# Wie voorspelt het best?

<ModelVergelijk />

<!--
ONTDEKKEN (0:05 tot 0:11). Eén klik per stap, de klas voorspelt steeds eerst.
Klik 1: Noors lijn. Gemiddelde fout per leerling 0,3. "Dat kennen jullie van I2.2."
Klik 2: Daans onthouder, de trapjes. Hij zit er op alle acht precies op: fout 0,0. Ik vraag de klas: "Wie wint, Noor of Daan?" De klas kiest. De meesten zeggen Daan.
Ik stop voor klik 3 en vraag op het wisbordje: "Wie voorspelt de vier NIEUWE leerlingen straks het best: N of D?" Iedereen schrijft een letter op en houdt het bordje omhoog. Ik turf op het bord.
De klas let op de lengte van de streepjes per model. Een leerling legt straks uit waarom Daan verliest.
Klik 3: vier nieuwe leerlingen (open cirkels), nooit eerder gezien.
Klik 4: wat zeggen de modellen? De doorgetrokken streepjes zijn de fout van Noor, de gestippelde die van Daan.
Klik 5: Noor 0,6, Daan 1,6. Daan wint op de leerlingen die hij kende, verliest op nieuwe leerlingen. Ik laat het even bezinken en vraag: "Waarom?" Twee leerlingen antwoorden: Daan heeft alles onthouden, ook het toeval in elk cijfer.
-->

---
layout: statement
build: words
---

# Goed op wat je kent is <Marker>niet genoeg</Marker>

<!--
ONTDEKKEN (0:11 tot 0:13). De ontdekking in één zin. Ik vraag: "Hoe kun je zien dat een model zo werkt?" Ik laat de leerlingen zelf zeggen: je moet testen op voorbeelden die het niet kende.
Dat wordt de naam van het eerste deel: trainings- en testdata. Brug naar I2.1: "De zes nieuwe berichten die jullie regel moest beoordelen, dat waren al testberichten. Ze zaten niet bij de tien voorbeelden."

-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen waarom je op nieuwe voorbeelden test
- Overfitten herkennen aan de twee fouten
- Beschrijven wat een trainingsronde doet

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen pas na de ontdekking: de klas heeft net zelf gezien dat Daan misgaat.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: elk systeem dat leert kan zo misgaan, van een foto-herkenner tot een taalmodel. Wie dit snapt, kan beoordelen of je een uitkomst kunt vertrouwen. En: de trainingslus is hoe de knoppen van echte netwerken worden gezet.
-->

---

# Splits je voorbeelden: trainen en testen

<div style="display: flex; gap: 8px; margin: 28px 0 18px">
  <div v-for="i in 8" :key="'t' + i" style="width: 60px; height: 60px; background: var(--c-forest); border-radius: 6px"></div>
  <div v-for="i in 2" :key="'x' + i" style="width: 60px; height: 60px; background: var(--c-sunflower); border-radius: 6px"></div>
</div>

Donkerblauw is om te trainen: hiervan leert het model.

Geel is om te testen: die ziet het model niet tijdens het leren.

<!--
UITLEG stap 1 (0:14 tot 0:16). Eén nieuw idee: je bewaart een deel van de voorbeelden voor het testen. Ik zeg het zo: "Net was elke leerling uit de nieuwe groep een testleerling. Ze zaten niet bij de acht." In de praktijk splits je bijvoorbeeld 80 procent trainen en 20 procent testen, vooraf, op toeval.
De regel: het model mag de testdata nooit zien tijdens het trainen. Anders is de test een toets met open boek.
-->

---
clicks: 1
---

# Je hebt 100 voorbeelden. Wat doe je?

<Keuze :opties="['Trainen en testen op alle 100', 'Trainen op 80, testen op de rest', 'Trainen op 20, testen op dezelfde 20', 'Alleen testen, niet trainen']" :goed="1" />

<!--
CONTROLE 1 (0:16 tot 0:17). Iedereen houdt het wisbordje tegelijk omhoog.
Goed: B. Het model leert van 80 en wordt beoordeeld op 20 die het niet kent.
Wie A of C kiest, test op voorbeelden die het model al kende: dat is Daan, hij scoort perfect. Wie D kiest, heeft niets om te testen: een model dat niet getraind is, heeft geen betekenis.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 4 (klik 5): de testleerlingen waren nieuw.
-->

---

# Uit het hoofd leren heet overfitten

| | bekende leerlingen | nieuwe leerlingen |
| --- | --- | --- |
| Noor (lijn) | 0,3 | 0,6 |
| Daan (onthouder) | 0,0 | 1,6 |

Gemiddelde fout per leerling.

<!--
UITLEG stap 2 (0:17 tot 0:19). Eén nieuw idee: overfitten. "Daan heeft zijn model te precies op de oefenstof afgestemd: hij heeft ook het toeval in elk cijfer onthouden. Dat toeval is er bij nieuwe leerlingen niet meer."
Herkenning: veel kleinere fout op de trainingsdata dan op de testdata. Hier: 0,0 tegen 1,6.
Noors lijn is ook iets slechter op nieuwe leerlingen (0,3 naar 0,6): dat is normaal. Het verschil moet klein zijn.
Het woord "overfitten" noem ik. "Te simpel" (slecht op beide) zeg ik alleen in gewone woorden: dat krijgt geen term.
-->

---
clicks: 1
---

# Welk model heeft uit het hoofd geleerd?

| | training | test |
| --- | --- | --- |
| P | 0,0 | 1,8 |
| Q | 0,4 | 0,7 |
| R | 1,2 | 1,3 |

Gemiddelde fout per voorbeeld.

<Keuze :opties="['P', 'Q', 'R', 'Geen van de drie']" :goed="0" />

<!--
CONTROLE 2 (0:19 tot 0:21). Iedereen houdt het wisbordje tegelijk omhoog. Gemiddelde fout per voorbeeld.
Goed: A. P is perfect op de training en veel slechter op de test. Dat is het patroon van overfitten.
Wie B kiest, ziet dat Q de laagste testfout heeft (dat is het beste model, maar niet "uit het hoofd"). Wie C kiest, ziet geen verschil tussen training en test, maar het model is gewoon slecht op beide: te simpel, niet overfit.
Heeft minder dan 80% het goed, dan kijken we samen alleen naar het verschil per rij: P 1,8, Q 0,3, R 0,1.
-->

---
clicks: 6
---

# Meer voorbeelden dichten de kloof

De kloof is het verschil tussen de twee fouten. Ruis is toeval in de cijfers.

<LeerCurve />

<!--
UITLEG stap 3 (0:21 tot 0:25). Eén nieuw idee: te weinig voorbeelden kan ook overfitten. Eerst laat ik voorspellen: "De lijn leert van steeds meer voorbeelden. Wat doet de fout op bekende voorbeelden? En op nieuwe?" De klas mag gokken. De klas let op de afstand tussen de twee lijnen; een leerling legt uit waarom die kleiner wordt.
Bij elke klik hoort een groter aantal. Klik 1: 2 voorbeelden. "Twee punten: één lijn gaat er precies doorheen: fout 0,03 op de bekende, maar 1,41 op nieuwe." Klik 2 en 3: 4 en 8 voorbeelden: de kloof krimpt. Klik 4 tot 6: 16, 32 en 64: de twee lijnen komen samen bij 0,33.
Dat laatste getal is de ruis in de cijfers: elk cijfer heeft toevallige afwijking van ongeveer plus of min 1. Niemand kan beter voorspellen dan die ruis: dat is de bodem.
De getallen zijn gemiddelden over 30 keer trainen met andere voorbeelden (vwo rekent ze na in werkblad opdracht 7).
-->

---
clicks: 1
---

# Twee voorbeelden: fout 0,0 bij training, 1,4 bij test

Wat doe je?

<Keuze :opties="['Niets, 0,0 is perfect', 'Ook de testdata trainen', 'Meer voorbeelden verzamelen', 'De testfout negeren']" :goed="2" />

<!--
CONTROLE 3 (0:25 tot 0:26). Iedereen houdt het wisbordje tegelijk omhoog.
Goed: C. Een grote kloof tussen training en test is het signaal. Meer (en gevarieerde) voorbeelden dichten hem.
Wie A kiest, kijkt alleen naar de trainingsfout. Wie B kiest, maakt de test waardeloos door de testdata erbij te trainen, want dan is die niet meer nieuw. Wie D kiest, negeert juist de eerlijke maat.
Heeft minder dan 80% het goed, dan laat ik slide 11 nog eens zien, klik 1 en klik 6.
-->

---

# Welk model kies je?

| | training | test |
| --- | --- | --- |
| A | 2,5 | 2,6 |
| B | 0,0 | 2,1 |
| C | 0,4 | 1,5 |
| D | 0,6 | 0,7 |

Gemiddelde fout per voorbeeld. Schrijf een letter op.

<!--
BEGELEIDE INOEFENING (0:26 tot 0:31). Werkblad opdracht 2: vier modellen, de gemiddelde fout per voorbeeld.
Ik doe: model B. "Op de training perfect, op de test 2,1. Verschil 2,1. Dat is overfitten." Ik schrijf bij B op het bord: overfit.
Wij doen: model A samen op wisbordjes; ik help met een vraag ("Hoe groot is het verschil, en hoe groot zijn beide fouten?"), niet met het antwoord. Samen komen we uit op: slecht op training én test, verschil klein, dus te simpel. Ik schrijf op: te simpel.
Jij doet: model C en D in tweetallen (twee minuten) op het werkblad. C: training 0,4, test 1,5: verschil 1,1: een beetje overfit. D: 0,6 tegen 0,7: klein verschil, lage fout: goed.
Dan CONTROLE 4: iedereen schrijft de letter van het model dat ze kiezen. Goed: D. Wie B kiest, kijkt alleen naar de trainingsfout. Wie A kiest, kijkt naar het kleine verschil maar niet naar hoe groot de fout is. Wie C kiest, ziet de kloof niet.
Heeft minder dan 80% het goed, dan rekenen we de verschillen samen uit en kiezen we daarna op laagste testfout.
-->

---
clicks: 10
---

# Trainen is stapje voor stapje bijstellen

<TrainSpoor />

<!--
UITLEG stap 4 (0:31 tot 0:35). Eén nieuw idee: een trainingsronde. Aansluitend op I2.3 vraag ik: "Alle knopstanden proberen kan niet. Wat dan?" Ik laat ze eerst zelf bedenken: een beetje draaien en kijken of het beter wordt. De klas let op het getal van de fout; een leerling legt uit waarom ronde 1 wordt weggegooid.
Bij elke ronde zeg ik dezelfde vier zinnen: "Ik draai een beetje aan a en b." "Wat is de fout van deze proef?" "Is die kleiner dan mijn beste?" "Ja: houden. Nee: weggooien."
Begin: "a is 0 en b is 0. De fout is 299."
Klik 1 (ronde 1): de proeflijn (gestippeld) is slechter: fout 314,99 tegen 299,0. Weggooien, de oude stand blijft.
Klik 2 (ronde 2): 287,57 is kleiner dan 299,0. Houden: dit is de nieuwe stand.
Klik 3 en 4: weer weggooien, dan houden.
Klik 5: een ronde die niets oplevert: weggooien. Klik 6: ronde 12, fout 187,36.
Klik 7 tot 10: ronde 20, 50, 100, 200: de lijn schuift steeds dichter naar de punten, de fout zakt naar 2,16.
"In 200 rondes bijna dezelfde lijn als in I2.2, waar we 1281 lijnen probeerden. Dit werkt ook als er miljoenen knoppen zijn: elke ronde draai je een beetje aan alle knoppen." Echte netwerken gebruiken een slimmere stap dan toeval, maar het idee is hetzelfde.
-->

---
clicks: 1
---

# De proef geeft een grotere fout. Wat nu?

<Keuze :opties="['De proef wordt de nieuwe stand', 'De oude stand blijft, de proef gaat weg', 'De computer stopt met trainen', 'Alle knoppen worden omgedraaid']" :goed="1" />

<!--
CONTROLE 5 (0:35 tot 0:36). Iedereen houdt het wisbordje tegelijk omhoog.
Goed: B. Alleen een kleinere fout wordt gehouden. Bij een grotere fout (of een gelijke) blijft alles zoals het was.
Wie A kiest, houdt elke proef: dan wordt de fout niet kleiner. Wie C kiest, stopt vroeg: de lus loopt altijd alle rondes. Wie D kiest, verzint een regel die er niet is.
Heeft minder dan 80% het goed, dan laat ik slide 14 nog eens zien en vergelijk ik klik 1 en 2.
-->

---
class: code-compact
---

# De trainingslus in Python

```python {all|2-4|5-7|8-11}
import random
a = 0
b = 0
beste = fout(a, b)
for ronde in range(200):
    nieuw_a = a + random.uniform(-0.1, 0.1)
    nieuw_b = b + random.uniform(-0.3, 0.3)
    if fout(nieuw_a, nieuw_b) < beste:
        a = nieuw_a
        b = nieuw_b
        beste = fout(a, b)
```

<!--
UITLEG (0:36 tot 0:37). Geen nieuw idee, dezelfde stappen in code. De functie fout(a, b) is die van I2.2.
Ik loop de code regel voor regel na en zeg de waarden hardop: in ronde 1 is nieuw_a gelijk aan 0 plus −0,073, dus −0,073, en nieuw_b is 0 plus 0,208. De fout daarvan is 314,99, en dat is niet kleiner dan 299,0: de if klopt niet, a en b blijven 0. Haakt iemand af, dan ga ik terug naar de rondes van slide 14.
Klik 1: de beginstand en de beste fout tot nu toe. Ik zeg erbij: "Hier is de fout het totaal van de acht kwadraten, zoals in I2.2, niet het gemiddelde per leerling." Klik 2: random.uniform(-0.1, 0.1) geeft een toevallig kommagetal tussen min 0,1 en 0,1: een klein duwtje aan a. Hetzelfde voor b met een iets grotere stap. Klik 3: is de proef beter? Dan wordt de proef de nieuwe stand.
Zonder random.seed(1) geeft elke run andere getallen; de uitkomst na 200 rondes is wel steeds ongeveer a = 0,7 en b = 2,7.
-->

---
clicks: 1
---

# Wat doet random.uniform(-0.1, 0.1)?

<Keuze :opties="['Geeft altijd 0,1', 'Geeft de fout', 'Telt 0,1 op bij a', 'Geeft een toevallig getal tussen −0,1 en 0,1']" :goed="3" />

<!--
CONTROLE 6 (0:37 tot 0:38). Iedereen houdt het wisbordje tegelijk omhoog.
Goed: D. Elke ronde een ander klein duwtje, soms naar boven, soms naar beneden.
Wie A kiest, ziet geen toeval. Wie B kiest, verwart het met de functie fout. Wie C kiest, ziet niet dat uniform alleen een getal geeft: de regel `a + random.uniform(...)` doet het optellen.
Heeft minder dan 80% het goed, dan spreek ik de regel nog eens uit: "a plus een klein toevallig getal".
-->

---

# Nu jij: werk op het werkblad

- Havo: opdracht 1, dan 3
- Vwo: opdracht 4, dan 5
- Alleen, de eerste twee minuten zonder hulp
- Vast? Eerst je buur, dan ik

Klaar? Opdracht 6. Thuis havo: 4 en 6. Thuis vwo: 1 en 6.

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Begin pas als controle 4 en 5 goed gingen. Anders kijk ik eerst opdracht 2 klassikaal na.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij een controle een fout had, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
Huiswerk: havo opdracht 4 en 6, vwo opdracht 1 en 6, samen ongeveer 30 minuten. Voor opdracht 6 heb je een computer met Python nodig. Wie die thuis niet heeft, schrijft thuis alleen de voorspelling op en draait het programma op school.
-->

---

# Wat neem je mee uit deze les?

1. Waarom test je op nieuwe voorbeelden?
2. Training 0,0 en test 2,0. Wat is dat, en wat doe je eraan?
3. Een proef geeft een grotere fout. Wat gebeurt er?

Schrijf je antwoorden met je naam op een briefje.

<!--
EXIT-TICKET (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. Anders weet je alleen hoe goed het model is op wat het al kent (een toets met open boek): je meet niet of het ook werkt op nieuw materiaal (doel 1). 2. Overfitten: het model heeft de trainingsdata uit het hoofd geleerd. Je verzamelt meer (en gevarieerdere) voorbeelden of kiest een eenvoudiger model (doel 2). 3. De proef wordt weggegooid, de oude stand blijft (doel 3).
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan begin ik I2.5 met één rekenvoorbeeld van overfitten (training 0,0, test 2,0). Ik sorteer de briefjes op vraag 2. Wie alleen "meer data" of alleen "simpeler" noemt, heeft één goed antwoord; wie "langer trainen" zegt, begrijpt het probleem nog niet.
-->

---
layout: end
---

# Kan een model ook tekst schrijven?

Volgende les: hoe een chatbot tekst schrijft

<!--
AFSLUITING (0:49). Vooruitblik op I2.5: hoe voorspelt een taalmodel het volgende woord? Ook dat is een model met knoppen dat getraind wordt, op heel veel tekst.
-->
