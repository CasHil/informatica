---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "UX2.3 Van schets naar klikbaar prototype"
info: Informatica havo/vwo, keuzethema UX User experience, subdomein UX2 Ontwerp.
layout: cover
---

# Van schets naar klikbaar prototype

Een app die je kunt aantikken

<!--
Les UX2.3. Vorige les: UX2.2 De reis van een gebruiker in kaart brengen. Volgende les: UX2.4 Practicum: je app bouwen en bijsturen.
Klaarleggen: werkblad UX2.3 (één per leerling), de bestanden klikbaar.html en padcheck.py op de computers of op een gedeelde schijf (zie Materiaal), wisbordjes, briefjes voor het exit-ticket. Zonder computers: papieren route in het lesplan.
Test vooraf of klikbaar.html opent in de browser van school en of Kladblok of TextEdit het bestand kan bewerken.
-->

---
clicks: 1
---

# Wat hoort bij een ontwerpidee?

Dit hadden we vorige les. Schrijf de letter op je wisbordje.

<Keuze :opties="['Een mooie afbeelding', 'Een lange uitleg', 'Een effect en een meetteken', 'Een nieuwe kleur']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit UX2.2. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C. Wie A of D kiest, denkt dat een ontwerpidee over uiterlijk gaat. Wie B kiest, haalt het door elkaar met uitleg aan de gebruiker.
Terwijl de klas schrijft, loop ik langs en teken ik mijlpaal 1 af: de reis met dalpunt, oorzaak en ontwerpidee. Wie nog niet af is, laat het aan het eind zien.
Mondeling, uit D1.18: "Waar blijven gegevens bewaard als een programma stopt?" (in een bestand op de schijf; variabelen verdwijnen). Ik wacht minstens drie seconden en kies met een naamstokje. Het prototype is zo'n bestand: het blijft staan.
Brug: "Een ontwerpidee op papier is een wens. Vandaag maken we het aantikbaar."
-->

---
clicks: 3
---

# Tik waar ik moet tikken

Taak: maak een afspraak voor woensdag. Zeg mij waar ik tik.

<Prototype fase="pad" />

<!--
ONTDEKKEN (0:03 tot 0:07). Dit is het prototype van het ontwerpidee uit UX2.2 (afspraak zonder account). Ik doe niets zonder dat de klas het zegt. Per klik tik ik op wat de klas noemt.
Klik 0: scherm 1. "Waar tik ik?" Klik 1: scherm 2 na Afspraak maken. Klik 2: scherm 3 na Woensdag 16:00. Klik 3: ik tik op Bevestig, en er gebeurt niets.
Ik pauzeer en vraag: "Wat is hier gebeurd?" en "Wat zou de tester nu denken?" Ik laat ze eerst zelf zeggen dat de knop stuk is. Ik zeg niets over code of namen.
Als er laptops zijn: wie wil, opent nu klikbaar.html om te zien dat het echte bestand wel werkt.
-->

---
clicks: 3
---

# Wat is hier stuk?

Voorspel eerst: welk deel van de code klopt niet?

<Prototype fase="code" />

<!--
ONTDEKKEN (0:07 tot 0:10). Eerst voorspellen: "Wat denk je dat er stuk is?" Twee minuten in tweetallen, dan klik ik.
Klik 1: de twee namen lichten op. Klik 2: de zin "De namen zijn niet gelijk". Klik 3: de knop is gerepareerd: href wijst nu naar klaar.
Vragen die helpen: "Waar moet de knop heen?", "Welke naam heeft dat scherm?", "Wat gebeurt er als de knop een andere naam noemt?"
De klas let op de twee namen die oplichten; een leerling verklaart waarom de knop niets doet.
Ik leg nog geen term uit. De leerlingen zeggen het in eigen woorden: de naam op de knop moet gelijk zijn aan de naam van het scherm.
-->

---
layout: statement
build: words
---

# Elke knop wijst naar de <Marker>naam</Marker> van een scherm

<!--
ONTDEKKEN, de naam (0:10 tot 0:11). De klas heeft het zelf gevonden: de knop en het scherm hebben dezelfde naam, en dat is de verbinding. Op papier teken je er een pijl voor. In het prototype is het een naam.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een schets omzetten in een schermenlijst
- Een scherm en een knop toevoegen
- Doodlopende knoppen en onbereikbare schermen vinden

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Ik klik per doel.
Waarom dit ertoe doet: een prototype laat je ontwerpidee zien aan een tester voordat je iets echt bouwt. Eindterm P2 vraagt de gebruikersinteractie vorm te geven en voor een eenvoudige toepassing te implementeren: dit is jouw eerste implementatie, zonder iets te installeren.
Per doel een werkwoord en hoe je het laat zien: een ingevulde schermenlijst, een scherm dat na een tik verschijnt, de fouten aangewezen. Dat zijn de criteria.
Doel 1 controleer ik op de schermenlijst op het werkblad en in het exit-ticket, doel 2 op slide 10 en in de begeleide inoefening, doel 3 op slide 12.
-->

---
clicks: 2
---

# Een scherm is een blok met een naam

<Prototype fase="scherm" />

<!--
UITLEG STAP 1 en VOORDOEN (0:12 tot 0:15). Eén nieuw idee: een scherm is een blok in het bestand met een naam. Eerst voorspellen: "Welk stukje code is de naam van dit scherm?" Dan klik ik.
Hardop denken:
Klik 1: "Het blok begint met section en eindigt met /section. Achter id staat de naam: tijd. Daar wijst straks een knop naar."
Klik 2: "De rest zijn teksten, tussen een > en een <. Die mag ik aanpassen: Kies een tijd wordt wat ik wil. Alles buiten die teksten laat ik staan."
De klas let op de naam achter id; na klik 2 verklaart een leerling waarom de rest van het blok mag veranderen.
Ik leer geen kleuren, lettertypen of HTML. Ik zeg alleen: dit bestand is een taal voor schermen, en we passen alleen tekst en namen aan.
-->

---
clicks: 1
---

# Welk deel is de naam van het scherm?

<Keuze :opties="['class=&quot;scherm&quot;', 'id=&quot;tijd&quot;', 'href=&quot;#gegevens&quot;', 'De titel Kies een tijd']" :goed="1" />

<!--
CONTROLE 1 (0:15 tot 0:16). Doel 2 (de naam van een scherm). Wisbordjes, tegelijk omhoog.
Goed is B: id is de naam. Wie A kiest, ziet het woord scherm en denkt dat dat de naam is: class zegt alleen dat het een scherm is, de naam is wat achter id staat. Wie C kiest, haalt de naam van het volgende scherm door elkaar met de eigen naam. Wie D kiest, ziet de titel als naam; een titel mag elke tekst zijn.
Valt het tegen, dan herhaal ik slide 7 klik 1 met een tweede scherm erbij (gegevens).
-->

---
clicks: 3
---

# Een knop wijst naar een naam

<Prototype fase="knop" />

<!--
UITLEG STAP 2 en VOORDOEN (0:16 tot 0:20). Eén nieuw idee: de knop heeft href met een hekje en de naam van het scherm waar hij heen gaat. Eerst voorspellen: "Wat verandert er als ik achter het hekje klaar zet in plaats van gegevens?"
Hardop denken:
Klik 1: "De knop Woensdag 16:00 moet naar het scherm waar je je gegevens ziet. Dat scherm heet gegevens. Dus achter het hekje zet ik gegevens, precies zo, zonder spatie."
Klik 2: "Het scherm hierachter heeft id gegevens. De twee namen zijn gelijk, dus de knop werkt."
Klik 3: "Dit is de pijl tussen twee schermen. Op papier teken je hem, in het bestand is het een naam. Elke pijl wordt één href. Heb ik drie pijlen, dan heb ik drie hrefs."
De klas let op de twee namen; na klik 2 verklaart een leerling waarom de knop werkt.
Ik leg de terugknop van de browser niet uit (die werkt vanzelf).
-->

---
clicks: 1
---

# Een knop heeft href="#betalen". Welk scherm moet bestaan?

<Keuze :opties="['Een scherm met class=&quot;betalen&quot;', 'Een scherm met de tekst betalen', 'Een scherm met href=&quot;#betalen&quot;', 'Een scherm met id=&quot;betalen&quot;']" :goed="3" />

<!--
CONTROLE 2 (0:20 tot 0:21). Doel 2. Wisbordjes, tegelijk omhoog.
Goed is D. Wie A kiest, ziet dat het woord betalen erin staat maar kijkt niet naar welk deel de naam is. Wie B kiest, denkt dat de tekst op het scherm de naam is; titels mogen anders heten. Wie C kiest, zet de knop op het scherm; een scherm heeft een id en een knop een href.
Valt het tegen, dan herhalen we slide 9 klik 1 en 2 samen.
-->

---
clicks: 3
---

# Controleer je prototype met twee vragen

<Padcontrole />

<!--
UITLEG STAP 3 en VOORDOEN (0:21 tot 0:24). Eén nieuw idee: je controleert een prototype met de schermenlijst, met twee vragen. Eerst voorspellen: "Wat is er mis met deze lijst?"
Klik 0: de lijst. Hardop: "Elke knop is een rij: van welk scherm, welke knop, waar naartoe."
Klik 1: "Vraag 1: bestaat het scherm waar de knop heen leidt? Bevestig leidt naar bevestigd, maar zo heet geen scherm. Dat is een doodlopende knop. De tester tikt en er gebeurt niets."
Klik 2: "Vraag 2: wijst er een knop naar elk scherm, behalve start? Klaar en mislukt hebben geen binnenkomende pijl. Dat zijn onbereikbare schermen. Een scherm waar niemand naartoe kan, kan een tester nooit zien."
Klik 3: "Repareren: Bevestig leidt naar klaar. Donderdag leidt naar mislukt: die tijd is net weg. Nu zijn beide vragen goed."
De klas let op de namen in de kolom Leidt naar; na klik 1 en 2 verklaart een leerling welke knop of welk scherm de fout is.
Ik doe niet meer dan deze twee vragen. De vwo-leerlingen draaien thuis het script padcheck.py dat dit voor ze doet.
-->

---
clicks: 1
---

# Scherm "betaald" bestaat, maar geen knop wijst ernaar

Wat is dit?

<Keuze :opties="['Een onbereikbaar scherm', 'Een doodlopende knop', 'Een scherm zonder naam', 'Een toestand mislukt']" :goed="0" />

<!--
CONTROLE 3 (0:24 tot 0:25). Doel 3. Wisbordjes, tegelijk omhoog.
Goed is A. Wie B kiest, haalt de twee fouten door elkaar: een doodlopende knop is een knop die nergens heen leidt; hier is het een scherm waar niemand heen kan. Wie C kiest, ziet niet dat het scherm wel een naam heeft (betaald). Wie D kiest, ziet een scherm met een slechte uitkomst (mislukt) als fout in het pad; dat scherm is gewoon inhoud, het pad ernaartoe kan prima kloppen.
Twee korte vragen erachteraan, ook op het wisbordje, ja of nee: "Een knop leidt naar tijd, en dat scherm bestaat. Doodlopende knop?" Goed: nee. "De schets met kaders en pijlen: is dat een schermenlijst?" Goed: nee, de lijst heeft per knop een rij. Bij ja vraag ik: "Bestaat dat scherm?" en "Hoeveel rijen heeft de schets?"
Valt het tegen, dan zet ik slide 11 klik 1 en klik 2 naast elkaar en zeg ik het verschil hardop.
-->

---

# Open het bestand en pas het aan

Werkblad opdracht 2. Stap 4 doe ik voor, stap 5 doen we samen, stap 6 doe je zelf.

<Timer :minuten="9" />

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:25 tot 0:34). Computers aan. Plan voor de eerste 2 minuten: bestand openen (dubbelklik), daarna rechtermuisknop, Openen met, Kladblok of TextEdit. Reken op opstartproblemen.
Ik doe (2 minuten): ik verander de tekst "Afspraak maken" in "Plan een afspraak", sla op, ververs de browser. Hardop: "Alleen tussen > en <. Opslaan, F5."
Wij doen (3 minuten): een scherm toevoegen. Kopieer het blok van id="klaar", plak het eronder, noem het id="mislukt", zet in de titel "Die tijd is net weg", en laat de knop Donderdag 10:00 naar #mislukt wijzen. Per stap de vraag: "Welke twee namen moeten gelijk zijn?" Ik help met een vraag: "Wat weet je nu al over de naam van het scherm?"
Jij doet (2 minuten): laat de knop Terug in het scherm mislukt naar tijd gaan. Eerst voorspelt iedereen wat er verschijnt als je op Donderdag 10:00 tikt. Dan CONTROLE 4. Iedereen schrijft op wat hij ziet na het tikken op Donderdag 10:00 (de titel van het scherm) en houdt het bordje omhoog. Goed: "Die tijd is net weg".
Foute antwoorden: de oude titel of een leeg scherm betekent dat de naam niet gelijk is (spatie, hoofdletter, # vergeten). De leerlingen gebruiken padcheck nog niet; ze kijken eerst zelf naar de twee namen.
Ik ga pas door als ongeveer 80% het werkend heeft. Anders lossen we samen één fout op het scherm op.
Zonder computers doen de leerlingen dit op papier met kaartjes; zie het lesplan.
-->

---

# Maak jullie eigen schermenlijst en prototype

- Opdracht 3, 4 en 5
- Tweetal; eerste twee minuten zonder hulp
- Vast? Eerst je buur, dan ik
- Klaar? Laat het meetteken zien

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Vwo: vier schermen. Ik teken mijlpaal 2 af.

</div>

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:45). Begin pas als controle 3 en 4 goed gingen. Gingen ze niet goed, dan los ik eerst het kapotte pad van slide 11 samen met de klas op en kort ik de tijd in tot 8 minuten.
Ik zeg de zes punten: wat (opdracht 3, 4 en 5), hoe (in een tweetal, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de buur, dan ik), het werk (ik teken mijlpaal 2 af, de rest is huiswerk) en klaar (het meetteken laten zien). Wie bij controle 3 of 4 fout had, werkt eerst met mij aan opdracht 3. Daarna vraag ik: "Wat is je volgende stap?" of "Hoe controleer je dat?".
Tweetallen, met het ontwerpidee uit UX2.2. Havo: opdracht 3 (schets en schermenlijst, 4 minuten), 4 (drie schermen bouwen, 5 minuten) en 5 (controle, 2 minuten). Vwo: ook minstens vier schermen met een scherm voor mislukt (4 minuten bouwen, 1 minuut overgang).
Mijlpaal 2 teken ik af op papier: elke knop leidt naar een scherm dat bestaat, elk scherm behalve start heeft een knop die ernaar wijst, en het bestand heeft minstens drie schermen (vwo vier).
Huiswerk: opdracht 1 en 6 (vwo ook 7), en het bestand verder bouwen tot minstens vier (havo) of vijf schermen (vwo); ongeveer 17 (havo) of 27 minuten (vwo). Het bestand en de lijst gaan mee naar UX2.4 (op een stick of in een gedeelde map).
-->

---

# Exit-ticket

1. Een pijl van tijd naar gegevens, knop Woensdag 16:00. Schrijf de rij en de href.
2. Een knop wijst naar bevestigd, het scherm heet klaar. Wat gebeurt er?
3. Wat is een onbereikbaar scherm?
4. Wat snap je nog niet?

<!--
AFSLUITING (0:45 tot 0:49). Briefje met naam, inleveren bij de deur. Vraag 1 toetst doel 1 (de rij tijd, Woensdag 16:00, gegevens en href="#gegevens"). Vraag 2 toetst doel 2 (de knop is doodlopend: de tester tikt en er gebeurt niets; de namen moeten gelijk zijn). Vraag 3 toetst doel 3 (een scherm waar geen enkele knop heen wijst).
Na de les sorteer ik de briefjes op vraag 2. Noemen meer dan een kwart iets anders dan "niets, de namen zijn niet gelijk", dan zet ik in UX2.4 bij de ophaalvraag slide 4 van deze les er nog eens bij.
-->

---

# Dit is de route naar de eindopdracht

<PlanningUX2 :nu="2" />

<!--
VOORUITBLIK (0:49 tot 0:50). Mijlpaal 2 (schermenlijst klopt) is vandaag. Volgende les is het practicum UX2.4: je bouwt versie 1 af (mijlpaal 3), een ander tweetal test je prototype (mijlpaal 4) en je maakt versie 2 (mijlpaal 5). Dan de eindopdracht UX2.5 met mijlpaal 6 en het cijfer.
Neem je bestand en je schermenlijst mee, op een stick of in de gedeelde map, en maak een kopie met de naam v1.
-->
