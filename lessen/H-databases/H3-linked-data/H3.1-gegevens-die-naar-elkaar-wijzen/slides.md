---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H3.1 Linked data: gegevens die naar elkaar wijzen"
info: Informatica vwo, keuzethema H Databases, subdomein H3 Linked data.
layout: cover
transition: slide-left
---

# Gegevens die naar elkaar wijzen

Linked data

<!--
Les H3.1 (alleen vwo). Vorige les in het thema: H2.4 (Eindopdracht). Volgende les: H3.2 Bronnen combineren met SPARQL.
Klaarleggen: wisbordjes en stiften, werkblad H3.1 (één per leerling, blanco ruimte voor opdracht 0), exit-tickets.
-->

---
clicks: 1
---

# Twee leerlingen heten Sam. Waarom werkt de tabel toch?

<Keuze :opties="['Alleen de naam telt', 'De leerling_id is voor elke rij anders', 'De klas staat erbij', 'SQL kiest zelf']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C5.1: de primaire sleutel. Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna klikken.
Wie A kiest, kent de sleutel niet: terug naar C5.1, de kolom leerling_id. Wie C of D kiest, raadt.
Vervolgvraag mondeling: "En als twee verschillende scholen allebei een leerling 12 hebben?" Laat het even hangen: daar komen we vandaag op terug.
Tweede vraag mondeling, uit B2.4: "Wat is in een graaf een knoop en wat is een kant?" Ik wacht minstens drie seconden, kies met een naamstokje en laat een tweede leerling het in eigen woorden herhalen.
-->

---

# Na deze unit vraag je meer bronnen tegelijk

- H3.1: feiten als triples, met adres
- H3.2: bronnen combineren met SPARQL

<!--
OVERZICHT (0:03 tot 0:04). De voorstructurering van de unit: wat levert hij op en hoe hangen de lessen samen. Ik klik niet; dit duurt één minuut.
Zeg: "Aan het eind van deze unit stel je met één vraag een vraag aan gegevens uit meer bronnen. Vandaag is de eerste stap: eerst moeten die gegevens op een manier staan waarop een computer ze aan elkaar kan knopen."
Loop de twee punten langs: vandaag triples en adressen (H3.1), daarna een vraag stellen met SPARQL (H3.2). Ik verklap de ontdekking niet.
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

Puntjes en pijlen. Zie je iets nieuws?

<!--
ONTDEKKEN (0:04 tot 0:10). Drie minuten tekenen, in tweetallen, op het blanco vak van het werkblad (opdracht 0).
Ik geef alleen de opdracht: "Teken elk feit als puntjes en een pijl. Zijn er feiten die elkaar raken?" Ik zeg niets over triples.
Loop rond. Kijk of ze Sam en Utrecht als één punt tekenen (de meesten doen dat) en wie twijfelt of het dezelfde Sam is.
Vragen die helpen: "Wat weet je nu wat in één lijst niet stond?" "Hoe zeker ben je daarvan?"
-->

---
clicks: 1
---

# Is de Sam van de school de trainer?

<TriplesTekening soort="fout" />

<!--
ONTDEKKEN (0:10 tot 0:13). Dit is wat de meeste tweetallen tekenden: één Sam, één Utrecht, één Rijnoord. Bij Utrecht klopt dat waarschijnlijk, bij Sam is dat een gok.
Klik 1: de twee pijlen bij Sam lichten op. Vraag: "Mogen we uit deze tekening afleiden dat de trainer in Utrecht woont?"
Laat een leerling zeggen: dezelfde naam is geen bewijs. Koppel terug naar de ophaalvraag: de leerling_id maakte de twee Sams in de tabel verschillend.
De klas let op de twee pijlen bij Sam. Een leerling verklaart waarom dezelfde naam geen bewijs is.
Dit is de ontdekking: (1) elk feit is een pijl tussen twee dingen, (2) een naam is niet genoeg om twee bronnen aan elkaar te knopen.
Verder zeg ik nog niets over adressen.
-->

---
layout: statement
build: words
---

# Dezelfde naam is niet <Marker>hetzelfde ding</Marker>

<!--
ONTDEKKEN (0:13). De ontdekking in één zin. Nu krijgt het een naam: linked data. Gegevens uit verschillende bronnen die naar elkaar wijzen, met een eigen adres voor elk ding.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Tekenen: vier triples, tel de knopen
- Uitleggen: één zin over hetzelfde adres
- Schrijven: een feit als Turtle-regel

</Stagger>

<!--
DOELEN (0:14 tot 0:15). De doelen komen bewust na de ontdekking.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij de controlemomenten en het exit-ticket op terug.
Waarom dit ertoe doet: het web is vol gegevens in losse bronnen, van scholen, gemeenten en winkels. Met een eigen adres per ding kan een computer ze aan elkaar knopen, zonder dat iemand ze eerst in één tabel stopt.
-->

---
clicks: 4
---

# Elk feit is een pijl tussen twee dingen

<TriplesTekening soort="opbouw" />

<!--
UITLEG stap 1 en VOORDOEN (0:15 tot 0:20). Eén nieuw idee: de triple. Eén klik per feit. Ik zeg bij elke klik dezelfde drie zinnen: "Wie of wat is het onderwerp?" "Wat is het predicaat, dus wat is het verband?" "Wat is het object?"
Klik 1: "Sam woont in Utrecht. Onderwerp: Sam. Predicaat: woont in. Object: Utrecht. Twee knopen en één pijl. Dit is een graaf, zoals in B2.4: knopen en kanten, maar nu staat er een tekst op elke pijl."
Klik 2: "Noor woont in Houten. Zelfde vorm, andere knopen."
Klik 3: "Sam is trainer van Rijnoord. Sam is weer onderwerp. Sam heeft nu twee pijlen weg."
Klik 4: "Rijnoord is hier object van klik 3 en onderwerp van dit feit. Een knoop kan beide zijn. Zo hangen de bronnen aan elkaar: bij Utrecht komen twee pijlen aan, uit twee bronnen."
Bewust nog niet: URI's (volgende stap), de schrijfwijze, en wat linked data in de praktijk is.
Een triple is een feit met drie delen: onderwerp, predicaat, object.
-->

---
clicks: 1
---

# Zoek het predicaat in: leerling12 woontIn utrecht

<Keuze :opties="['leerling12', 'utrecht', 'woontIn', 'de hele zin']" :goed="2" />

<!--
CONTROLE 1 (0:20 tot 0:21). Wisbordjes, tegelijk omhoog. Doel 1.
Wie A of B kiest, noemt onderwerp of object: terug naar slide 8, klik 1, de drie kleuren.
Wie D kiest, ziet de triple nog als één stuk: laat hem de drie delen aanwijzen in de tekening.
Minder dan 80% goed: slide 8 klik 1 en 2 nog eens, nu met de klas die de zinnen zegt.
-->

---
clicks: 2
---

# Geef elk ding een eigen adres

<TriplesTekening soort="uri" />

<!--
UITLEG stap 2 (0:21 tot 0:25). Eén nieuw idee: een ding krijgt een URI, een uniek adres.
Voor de klik: "Hier staan de namen weer. Wat gaat er mis?" (Sam is twee mensen.) De klas voorspelt en let op de twee Sams; na klik 1 verklaart een leerling waarom twee adressen twee knopen geven.
Klik 1: "Nu krijgt elk ding een eigen adres. De school noemt zijn leerling leerling12. De club noemt zijn trainer trainer3. Twee adressen, dus twee knopen: de twee Sams vallen uit elkaar. 'Sam' zelf is alleen een tekst. Teksten en getallen heten waarden, ze staan tussen aanhalingstekens en hebben geen eigen adres."
Zeg: ex: is de afkorting voor het begin van elk adres. Het hele adres is http://example.org/leerling12. Dit adres is verzonnen. Echte URI's lijken er sterk op: een webadres dat een ding aanwijst, ook als er geen pagina achter staat. URI en URL zijn in de praktijk bijna uitwisselbaar; ik zeg 'adres'.
Klik 2: "Utrecht heeft maar één adres, ex:utrecht. Allebei de bronnen gebruiken dat. Daardoor klikken de twee tekeningen op die plek aan elkaar vast. Niemand hoeft ze te plakken."
Bewust nog niet: hoe je het opschrijft (volgende stap).
-->

---
clicks: 1
---

# Welk deel is een waarde, geen ding?

<Keuze :opties="['&quot;Sam&quot;', 'ex:utrecht', 'ex:rijnoord', 'ex:woontIn']" :goed="0" />

<!--
CONTROLE 2 (0:25 tot 0:26). Wisbordjes. Doel 2.
Waarde: een tekst of getal, tussen aanhalingstekens, zonder eigen adres. Dat is "Sam".
Wie D kiest, ziet het predicaat als iets anders dan een ding. Zeg: ook het predicaat heeft een adres. Het is te hergebruiken, zoals een kolomnaam in een tabel.
Wie B of C kiest, ziet geen verschil tussen tekst en adres: terug naar slide 10, klik 1, de rechthoeken tegenover de afgeronde knopen.
-->

---
clicks: 1
---

# Twee bronnen bedoelen dezelfde plaats. Wat doen ze?

<Keuze :opties="['Dezelfde naam gebruiken', 'Hetzelfde adres gebruiken', 'Beide met hoofdletter schrijven', 'De computer laten gokken']" :goed="1" />

<!--
CONTROLE 3 (0:26 tot 0:27). Wisbordjes. Doel 2.
Goed: B. Het adres maakt de koppeling, niet de naam.
Wie A kiest, zit nog bij de eerste tekening van de les: terug naar slide 5 (de twee Sams).
Wie D kiest: linked data is juist afspreken zodat de computer niet hoeft te gokken. Zeg erbij dat bronnen die toch verschillende adressen gebruiken, een extra feit nodig hebben dat zegt "dit is hetzelfde ding" (werkblad opdracht 5, vwo).
Minder dan 80% goed: slide 10 klik 2 nog eens, de twee pijlen naar ex:utrecht.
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
UITLEG stap 3 (0:27 tot 0:30). Eén nieuw idee: de schrijfwijze Turtle. Eén triple per regel: onderwerp, predicaat, object, een punt.
Klik 1 (regel 1): "Deze regel zegt: ex: is een afkorting voor het begin van het adres. Dat scheelt schrijfwerk."
Ik loop de regels regel voor regel na en noem hardop welk deel onderwerp, predicaat en object is. Haken leerlingen af, dan teken ik de regel eerst als pijl op het bord.
Klik 2 (regel 3): "Ik lees van links naar rechts: onderwerp leerling12, predicaat naam, object de waarde Sam. En een punt als sluiting."
Klik 3 (regel 3 tot 5): "Dingen beginnen met ex:. Waarden staan tussen aanhalingstekens. Elke regel is één pijl uit de tekening."
Bewust niet: de puntkomma als verkorting (staat als verdieping op het werkblad, opdracht 5), ander gegevenstypen dan tekst, of andere schrijfwijzen zoals RDF/XML.
-->

---
clicks: 1
---

# Wat zegt deze regel?

`ex:leerling31 ex:woontIn ex:houten .`

<Keuze :opties="['houten woont in leerling31', 'leerling31 heet houten', 'leerling31 is een soort houten', 'leerling31 woont in houten']" :goed="3" />

<!--
CONTROLE 4 (0:30 tot 0:31). Wisbordjes. Doel 3.
Goed: D. Wie A kiest, draait onderwerp en object om: de volgorde is onderwerp, predicaat, object, dus de pijl wijst van links naar rechts.
Wie B of C kiest, leest het predicaat niet mee: laat hem de tekening van deze regel maken.
Minder dan 80% goed: nog één regel voor op het bord: ex:rijnoord ex:ligtIn ex:utrecht .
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
BEGELEIDE INOEFENING (0:31 tot 0:34). Ik doe de eerste regel op het bord (twee knopen, een pijl met naam, de waarde als rechthoek). Hardop: "Onderwerp leerling7, predicaat naam, object een waarde: rechthoek."
Wij doen: regel 2 en 3 in tweetallen, 1 minuut. Jij doet: regel 4 alleen. Loop rond: kijk of klas4b één keer getekend is met twee pijlen die erop uitkomen.
Dan slide 16 voor controle 5.
-->

---
clicks: 1
---

# Hoeveel knopen heeft jouw tekening?

<Keuze :opties="['3', '4', '5', '6']" :goed="2" />

<!--
CONTROLE 5 (0:34 tot 0:35). Wisbordjes. Doel 1 en 3.
Goed: C (leerling7, "Daan", klas4b, leerling9, "Yara"). Waarden zijn ook knopen, in een rechthoek.
Wie 6 antwoordt, tekent klas4b twee keer: hetzelfde adres is één knoop, dat was het punt van de les.
Wie 3 antwoordt, laat de waarden weg: ze zijn ook een eindpunt van een pijl.
Wie 4 antwoordt, mist een knoop of een waarde.
Minder dan 80% goed: opdracht 1 klassikaal afmaken voor het zelfstandig werken begint. Dan nog maar 7 minuten zelfstandig werken: alleen opdracht 3 en 4 (zie lesplan).
-->

---

# Nu jij: werk alleen verder op het werkblad

- Basis: opdracht 2, 3, 4
- Verdieping: opdracht 3, 4, 5
- Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 6a. Ik kijk mee.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Alleen starten als controle 4 en 5 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; wat niet af is en opdracht 6 doe je thuis) en klaar (opdracht 6a op papier).
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Opdracht 6 is huiswerk (computer nodig).
-->

---

# Laat zien wat je meeneemt

1. Schrijf in Turtle: leerling5 zit in klas4a.
2. Twee bronnen noemen allebei een stad Zwolle. Hoe weet de computer dat het dezelfde is?
3. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoord 1 (doel 1 en 3): ex:leerling5 ex:zitInKlas ex:klas4a . (prefix mag erbij). Antwoord 2 (doel 2): ze gebruiken allebei hetzelfde adres, bijvoorbeeld ex:zwolle.
Na de les noteer ik per vraag het percentage goed en fout. Is minder dan 80% goed bij vraag 1 of 2, dan begin ik H3.2 met een wisbordvraag over Turtle lezen.
-->

---
layout: end
---

# Hoe vraag je het aan de computer?

Volgende les: SPARQL

<!--
AFSLUITING (0:49). Vooruitblik op H3.2: de gegevens staan er nu, uit drie bronnen. Hoe stel je er een vraag aan, zoals SELECT en WHERE in C5.2? Dat is SPARQL.
-->
