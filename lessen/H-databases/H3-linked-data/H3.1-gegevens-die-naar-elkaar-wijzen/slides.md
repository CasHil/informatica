---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H3.1 Linked data: gegevens op het web die naar elkaar wijzen"
info: Informatica havo/vwo, keuzethema H Databases, subdomein H3 Linked data.
layout: cover
---

# Gegevens die naar elkaar wijzen

Hoe weet een computer wie je bedoelt?

<!--
Les H3.1. Vorige les in het thema: H2.4 (Eindopdracht). Volgende les: H3.2 SPARQL: gegevens uit meer bronnen combineren.
Ik leg klaar: wisbordjes en stiften, werkblad H3.1 (één per leerling, met blanco ruimte voor opdracht 0) en exit-tickets.
-->

---
clicks: 1
---

# Twee leerlingen heten Sam. Waarom werkt de tabel toch?

<Keuze :opties="['Alleen de naam telt', 'De leerling_id is voor elke rij anders', 'De klas staat erbij', 'SQL kiest zelf']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C5.1: de primaire sleutel. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Wie A kiest, kent de sleutel niet. Dan ga ik terug naar C5.1, de kolom leerling_id. Wie C of D kiest, raadt.
Vervolgvraag, mondeling: "En als twee verschillende scholen allebei een leerling 12 hebben?" Ik laat het even hangen: daar komen we vandaag op terug.
Tweede vraag mondeling, uit B1.9: "Wat is in een graaf een knoop en wat is een kant?" Ik wacht minstens drie seconden, kies met een naamstokje en laat een tweede leerling het in eigen woorden herhalen.
-->

---

# Na twee lessen stel je één vraag aan meer bronnen

- Vandaag: gegevens klaarzetten voor de computer
- Volgende les: er een vraag over stellen

<!--
OVERZICHT (0:03 tot 0:04). Ik laat zien wat de unit oplevert en hoe de lessen samenhangen. Ik klik niet, want dit duurt één minuut.
Ik zeg: "Aan het eind van deze unit stel je met één vraag een vraag aan gegevens uit meer bronnen. Vandaag is de eerste stap: eerst moeten die gegevens zo staan dat een computer ze aan elkaar kan knopen."
Ik loop de twee punten langs: vandaag de gegevens, de volgende les de vraag. Die vraag stel je in de taal SPARQL. Ik verklap de ontdekking niet.
-->

---

# Teken wat de school en de club weten

<div class="cols-2">
<div>

**De school**

- Sam woont in Utrecht.
- Noor woont in Houten.

</div>
<div>

**De sportclub**

- Sam is trainer van Rijnoord.
- Rijnoord ligt in Utrecht.

</div>
</div>

Opdracht 0: teken puntjes en pijlen. Weet je nu iets nieuws?

<!--
ONTDEKKEN (0:04 tot 0:10). De klas tekent drie minuten, in tweetallen, op het blanco vak van het werkblad (opdracht 0).
Ik geef alleen de opdracht: "Teken elk feit als puntjes en een pijl. Zijn er feiten die elkaar raken?" Ik zeg niets over triples.
Ik loop rond en kijk of ze Sam en Utrecht als één punt tekenen (de meesten doen dat) en wie twijfelt of het dezelfde Sam is.
Vragen die helpen: "Wat weet je nu wat in één lijst niet stond?" "Hoe zeker ben je daarvan?"
-->

---
clicks: 1
---

# Is de Sam van de school de trainer?

<TriplesTekening soort="fout" />

Schrijf op: ja, nee of weet je niet.

<!--
ONTDEKKEN (0:10 tot 0:13). Dit is wat de meeste tweetallen tekenden: één Sam, één Utrecht, één Rijnoord. Bij Utrecht klopt dat waarschijnlijk, bij Sam is het een gok.
Klik 1: de twee pijlen bij Sam lichten op. Ik vraag: "Mogen we uit deze tekening afleiden dat de trainer in Utrecht woont?"
Goed: weet je niet. Dezelfde naam is geen bewijs. Ik koppel terug naar de ophaalvraag: de leerling_id maakte de twee Sams in de tabel verschillend.
De klas let op de twee pijlen bij Sam. Een leerling legt uit waarom dezelfde naam geen bewijs is.
Dit is de ontdekking: (1) elk feit is een pijl tussen twee dingen en (2) een naam is niet genoeg om twee bronnen aan elkaar te knopen.
Ik zeg nog niets over adressen.
-->

---
layout: statement
build: words
---

# Dezelfde naam is niet <Marker>hetzelfde ding</Marker>

<!--
ONTDEKKEN (0:13). Dit is de ontdekking in één zin. Nu krijgt het een naam: linked data. Gegevens uit verschillende bronnen die naar elkaar wijzen, met een eigen adres voor elk ding.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Vier triples tekenen en de knopen tellen
- Uitleggen waarom een ding een adres krijgt
- Een feit als Turtle-regel schrijven

</Stagger>

<!--
DOELEN (0:14 tot 0:15). De doelen komen na de ontdekking.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij de controlemomenten en het exit-ticket op terug.
Waarom dit ertoe doet: het web is vol gegevens in losse bronnen, van scholen, gemeenten en winkels. Met een eigen adres per ding kan een computer ze aan elkaar knopen, zonder dat iemand ze eerst in één tabel stopt.
-->

---
clicks: 4
---

# Elk feit is een pijl tussen twee dingen

<TriplesTekening soort="opbouw" />

<!--
UITLEG stap 1 en VOORDOEN (0:15 tot 0:20). Eén nieuw idee: de triple. Bij elke klik hoort één feit. Ik zeg bij elke klik dezelfde drie zinnen: "Wie of wat is het onderwerp?" "Wat is het predicaat, dus wat is het verband?" "Wat is het object?"
Klik 1: "Sam woont in Utrecht. Onderwerp: Sam. Predicaat: woont in. Object: Utrecht. Twee knopen en één pijl. Dit is een graaf, zoals in B1.9: knopen en kanten, maar nu staat er een tekst op elke pijl."
Klik 2: "Noor woont in Houten. Dezelfde vorm, andere knopen."
Klik 3: "Sam is trainer van Rijnoord. Sam is weer onderwerp. Sam heeft nu twee pijlen weg."
Klik 4: "Rijnoord is hier object van klik 3 en onderwerp van dit feit. Een knoop kan beide zijn. Zo hangen de bronnen aan elkaar: bij Utrecht komen twee pijlen aan, uit twee bronnen."
URI's (volgende stap), de schrijfwijze en wat linked data in de praktijk is, komen later.
Een triple is een feit met drie delen: onderwerp, predicaat, object.
-->

---
clicks: 1
---

# Welk deel is het predicaat? leerling12 woontIn utrecht

<Keuze :opties="['leerling12', 'utrecht', 'woontIn', 'de hele zin']" :goed="2" />

<!--
CONTROLE 1 (0:20 tot 0:21). De klas houdt de wisbordjes tegelijk omhoog. Doel 1.
Wie A of B kiest, noemt onderwerp of object. Dan ga ik terug naar slide 8, klik 1, en stellen we samen de drie vragen.
Wie D kiest, ziet de triple nog als één stuk. Ik laat die leerling de drie delen aanwijzen in de tekening.
Heeft minder dan 80% het goed, dan laat ik slide 8, klik 1 en 2, nog eens zien en zegt de klas de zinnen.
Controle 1b, mondeling: "Is leerling12 woontIn een triple, ja of nee?" Goed: nee, want er is geen object. Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
-->

---
clicks: 2
---

# Geef elk ding een eigen adres

<TriplesTekening soort="uri" />

<!--
UITLEG stap 2 (0:21 tot 0:25). Eén nieuw idee: een ding krijgt een URI, een uniek adres.
Vóór de klik vraag ik: "Hier staan de namen weer. Wat gaat er mis?" (Sam is twee mensen.) De klas voorspelt en let op de twee Sams. Na klik 1 legt een leerling uit waarom twee adressen twee knopen geven.
Klik 1: "Nu krijgt elk ding een eigen adres. De school noemt zijn leerling leerling12. De club noemt zijn trainer trainer3. Twee adressen, dus twee knopen: de twee Sams vallen uit elkaar. 'Sam' zelf is alleen een tekst. Teksten en getallen heten waarden, ze staan tussen aanhalingstekens en hebben geen eigen adres."
Ik zeg: ex: is de afkorting voor het begin van elk adres. Het hele adres is http://example.org/leerling12. Dit is een voorbeeldadres. Echte URI's lijken er sterk op: een webadres dat een ding aanwijst, ook als er geen pagina achter staat. URI en URL zijn in de praktijk bijna uitwisselbaar; ik zeg 'adres'.
Klik 2: "Utrecht heeft maar één adres, ex:utrecht. Allebei de bronnen gebruiken dat. Daardoor klikken de twee tekeningen op die plek aan elkaar vast. Niemand hoeft ze te plakken."
Ik zeg erbij: ook een predicaat heeft een adres, net zoals een kolomnaam steeds terugkomt.
Hoe je het opschrijft, komt in de volgende stap.
-->

---
clicks: 1
---

# Welk deel is een waarde, geen ding?

<Keuze :opties="['&quot;Sam&quot;', 'ex:utrecht', 'ex:rijnoord', 'ex:woontIn']" :goed="0" />

<!--
CONTROLE 2 (0:25 tot 0:26). De klas gebruikt de wisbordjes. Doel 2.
Waarde: een tekst of getal, tussen aanhalingstekens, zonder eigen adres. Dat is "Sam".
Wie D kiest, ziet het predicaat als iets anders dan een ding. Ik zeg: ook het predicaat heeft een adres. Je kunt het hergebruiken, zoals een kolomnaam in een tabel.
Wie B of C kiest, ziet geen verschil tussen tekst en adres. Dan ga ik terug naar slide 10, klik 1, de rechthoeken tegenover de afgeronde knopen.
-->

---
clicks: 1
---

# Twee bronnen bedoelen dezelfde plaats. Wat doen ze?

<Keuze :opties="['Dezelfde naam gebruiken', 'Hetzelfde adres gebruiken', 'Beide met hoofdletter schrijven', 'De computer laten gokken']" :goed="1" />

<!--
CONTROLE 3 (0:26 tot 0:27). De klas gebruikt de wisbordjes. Doel 2.
Goed: B. Het adres maakt de koppeling, niet de naam.
Wie A kiest, zit nog bij de eerste tekening van de les. Dan ga ik terug naar slide 5 (de twee Sams).
Wie D kiest: bij linked data spreek je juist af, zodat de computer niet hoeft te gokken. Ik zeg erbij dat bronnen die toch verschillende adressen gebruiken, een extra feit nodig hebben dat zegt "dit is hetzelfde ding" (werkblad opdracht 5b, vwo).
Heeft minder dan 80% het goed, dan laat ik slide 10, klik 2, nog eens zien: de twee pijlen naar ex:utrecht.
Controle 3b, mondeling: "Is de tekst Utrecht een adres, ja of nee? En ex:utrecht?" Goed: nee, en ja. Tekst tussen aanhalingstekens is een waarde.
-->

---
class: code-compact
---

# Turtle: de triples als tekst

```turtle {all|1|3|3-5}{lines:true}
@prefix ex: <http://example.org/> .

ex:leerling12 ex:naam "Sam" .
ex:leerling12 ex:woontIn ex:utrecht .
ex:rijnoord ex:ligtIn ex:utrecht .
```

<!--
UITLEG stap 3 (0:27 tot 0:30). Eén nieuw idee: de schrijfwijze Turtle. Elke triple staat op één regel: onderwerp, predicaat, object en een punt.
Klik 1 (regel 1): "Deze regel zegt: ex: is een afkorting voor het begin van het adres. Dat scheelt schrijfwerk."
Ik loop de regels één voor één na en noem hardop welk deel onderwerp, predicaat en object is. Haken leerlingen af, dan teken ik de regel eerst als pijl op het bord.
Klik 2 (regel 3): "Ik lees van links naar rechts: onderwerp leerling12, predicaat naam, object de waarde Sam. En een punt aan het eind."
Klik 3 (regel 3 tot 5): "Dingen beginnen met ex:. Waarden staan tussen aanhalingstekens. Elke regel is één pijl uit de tekening."
De puntkomma als verkorting (vwo, werkblad opdracht 5), andere gegevenstypen dan tekst en andere schrijfwijzen zoals RDF/XML komen er niet bij.
-->

---
clicks: 1
---

# Wat zegt deze regel?

`ex:leerling31 ex:woontIn ex:houten .`

<Keuze :opties="['houten woont in leerling31', 'leerling31 heet houten', 'leerling31 is een soort houten', 'leerling31 woont in houten']" :goed="3" />

<!--
CONTROLE 4 (0:30 tot 0:31). De klas gebruikt de wisbordjes. Doel 3.
Goed: D. Wie A kiest, draait onderwerp en object om. De volgorde is onderwerp, predicaat, object, dus de pijl wijst van links naar rechts.
Wie B of C kiest, leest het predicaat niet mee. Ik laat die leerling de tekening van deze regel maken.
Heeft minder dan 80% het goed, dan doe ik nog één regel voor op het bord: ex:rijnoord ex:ligtIn ex:utrecht .
-->

---

# Teken deze vier triples

```turtle
ex:leerling7 ex:naam "Daan" .
ex:leerling7 ex:zitInKlas ex:klas4b .
ex:leerling9 ex:naam "Yara" .
ex:leerling9 ex:zitInKlas ex:klas4b .
```

Werkblad opdracht 1. Ik doe de eerste, jullie de rest.

<!--
BEGELEIDE INOEFENING (0:31 tot 0:34). Ik doe de eerste regel op het bord voor (twee knopen, een pijl met naam, de waarde als rechthoek). Hardop: "Onderwerp leerling7, predicaat naam, object een waarde: rechthoek."
Wij doen: regel 2 en 3 in tweetallen, 1 minuut. Jij doet: regel 4 alleen. Ik loop rond en kijk of klas4b één keer getekend is, met twee pijlen die erop uitkomen.
Daarna gaan we naar slide 16 voor controle 5.
-->

---
clicks: 1
---

# Hoeveel knopen heeft jouw tekening?

<Keuze :opties="['3', '4', '5', '6']" :goed="2" />

<!--
CONTROLE 5 (0:34 tot 0:35). De klas gebruikt de wisbordjes. Doel 1 en 3.
Goed: C (leerling7, "Daan", klas4b, leerling9, "Yara"). Waarden zijn ook knopen, in een rechthoek.
Wie 6 antwoordt, tekent klas4b twee keer: hetzelfde adres is één knoop, dat was het punt van de les.
Wie 3 antwoordt, laat de waarden weg: ze zijn ook een eindpunt van een pijl.
Wie 4 antwoordt, mist een knoop of een waarde.
Heeft minder dan 80% het goed, dan maken we opdracht 1 samen af voordat het zelfstandig werken begint. Dan blijft er maar 7 minuten zelfstandig werken over: alleen opdracht 3 en 4 (zie lesplan).
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2, 3, 4
- Vwo: opdracht 3, 4, 5
- Eerste twee minuten zonder hulp
- Vast? Eerst je buur, dan ik

Klaar? Opdracht 6a. Thuis havo: 6a en 6b. Vwo: 6.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 4 en 5 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (buur, ik), het werk (ik kijk mee; wat niet af is en opdracht 6 doe je thuis) en klaar (opdracht 6a op papier).
Wie bij controle 4 of 5 een fout antwoord had, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Opdracht 6 is huiswerk (computer nodig): havo 6a en 6b, vwo alles.
-->

---

# Wat neem je mee uit deze les?

1. Schrijf in Turtle: leerling5 zit in klas4a.
2. Twee bronnen noemen allebei een stad Zwolle. Hoe weet de computer dat het dezelfde is?
3. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoord 1 (doel 1 en 3): ex:leerling5 ex:zitInKlas ex:klas4a . (de prefix mag erbij). Antwoord 2 (doel 2): ze gebruiken allebei hetzelfde adres, bijvoorbeeld ex:zwolle.
Na de les noteer ik per vraag het percentage goed en fout. Heeft minder dan 80% vraag 1 of 2 goed, dan begin ik H3.2 met een wisbordvraag over Turtle lezen.
-->

---
layout: end
---

# Hoe vraag je het aan de computer?

Volgende les: SPARQL

<!--
AFSLUITING (0:49). Vooruitblik op H3.2: de gegevens staan er nu, uit drie bronnen. Hoe stel je er een vraag aan, zoals SELECT en WHERE in C5.2? Dat is SPARQL.
-->
