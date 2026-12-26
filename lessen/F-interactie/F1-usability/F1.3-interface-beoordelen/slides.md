---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "F1.3 Een interface beoordelen en verbeteren"
info: Informatica havo/vwo, domein F Interactie, subdomein F1 Usability.
layout: cover
---

# Een interface beoordelen en verbeteren

Vind jij alle problemen in deze app?

<!--
Les F1.3. Vorige les: F1.2 Tien vuistregels voor een goede interface. Volgende les: F2.1 Hoe techniek ons contact veranderde; die gaat over iets anders en leunt hier niet op.
Klaarleggen: wisbordjes en stiften, werkblad F1.3 (één per leerling, met de plaat van Pauzehap erop en de vuistregelkaart van F1.2 achterop), briefjes voor het exit-ticket, de rubric (staat op het werkblad). Print opdracht 5 en 6 op een apart blad en deel dat pas uit na slide 5. Geen computers voor de leerlingen; ik bedien Pauzehap op het scherm dat de klas ziet.
-->

---
clicks: 1
---

# Alles wissen, zonder terug. Welke vuistregel?

De vuistregelkaart mag erbij.

<Keuze :opties="['Laat zien wat er gebeurt', 'Houd het eenvoudig', 'Laat de gebruiker de baas zijn', 'Wees snel voor experts']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit F1.2. Iedereen schrijft een letter op en houdt het bordje op mijn teken tegelijk omhoog. Pas daarna klik ik.
Goed is C (regel 3): wie per ongeluk iets doet, moet eruit kunnen. Wie A kiest, denkt aan "wat gebeurt er": maar hier gaat het om terug kunnen. Wie B kiest, kijkt naar het scherm, niet naar de actie. Wie D kiest, verwart terug kunnen met snel zijn.
Vervolgvraag: "Welke regel past bij 'Fout 17'?" (regel 9).
Tweede vraag mondeling, uit D2.6: "Welke drie dingen staan in een opmerking waar de maker iets mee kan?" (waar, wat ik merkte, een voorstel). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Een tweede leerling herhaalt het antwoord in eigen woorden. Brug: "Vorige les zochten we de regel bij een probleem dat al gegeven was. Vandaag zoeken jullie zelf de problemen in een hele app."
-->

---

# Bestel een tosti en haal hem om 10:25 op

<Pauzehap modus="live" />

<!--
ONTDEKKEN (0:03 tot 0:06). Pauzehap is een bestel-app van een schoolkantine. Een leerling komt naar voren en doet de taak op het scherm dat de klas ziet. De klas kijkt mee en zegt nog niets. Ik leg uit: de app is nog niet af.
Wat er gebeurt: Voeg toe laat niets zien (Mand blijft 0 tot je de mand opent). Op het scherm Afhalen werkt alleen 10:25 met een dubbele punt; typt de leerling 10.25 dan staat er "Fout E-12" en is het veld leeg. Op Betalen staat alleen een knop; een tweede tik betaalt nog een keer ("Afgeschreven" loopt op).
Ik laat de leerling gerust op Mand legen tikken en zeg er niets over.
Doet de leerling alles goed (typt 10:25 meteen), dan vraag ik hem het nog een keer te proberen, "zoals iemand die haast heeft".
-->

---

# Zoek alleen: hoeveel problemen vind je?

Gebruik de vier schermen op je werkblad. Schrijf elk probleem kort op bij opdracht 1.

<Timer :minuten="3" />

<!--
ONTDEKKEN (0:06 tot 0:09). Stil, alleen. Niet overleggen. Op de plaat staan de vier schermen met onder elk scherm wat er gebeurt als je tikt. Werkblad, opdracht 1: noteer elk probleem in een korte regel, nog niet meer.
Ik loop rond en kijk wie weinig vindt. Aan het eind: iedereen telt zijn problemen. Vingerstem: wie vond er 1 tot 2, 3 tot 4, 5 of meer? Ik schrijf de getallen op het bord.
-->

---
clicks: 8
---

# Dit waren de acht problemen

<Pauzehap modus="onthul" />

<!--
ONTDEKKEN (0:09 tot 0:12). Per klik één probleem, met de regel erbij. Voor de eerste klik voorspelt de klas: "Hoeveel zijn het er volgens jullie?" De klas let op welke problemen ze zelf misten. Dan klikken; na elk probleem: "Wie van jullie had deze?" Handen omhoog, ik tel mee op het bord.
Bij de laatste klik zeg ik: "Acht. Wie vond ze allemaal?" Niemand. "Wie van jullie samen?" Dan: "Eén beoordelaar mist veel. Een groep vindt meer." Dat is het eerste idee van vandaag. Een leerling legt uit waarom niemand alle acht vond.
De acht, met de regel: 1 Voeg toe geeft geen teken (regel 1). 2 Namen als M-3 (regel 2). 3 De reclamebalk (regel 8). 4 Hulp is een pdf (regel 10). 5 Mand legen zonder vraag (regel 3). 6 Fout E-12 en het veld leeg (regel 9). 7 Geen overzicht bij Betalen (regel 6). 8 Betaal schrijft meteen af, ook twee keer (regel 5).
Geen van deze acht hoort bij regel 4 of 7: de Terug-knop staat overal links boven en "Zelfde als gisteren" is de snelle weg voor experts. Ik zeg erbij dat een beoordeling ook zegt wat goed gaat.
-->

---
layout: statement
---

# Welke twee los je eerst op?

Kies met je buur twee nummers

<!--
ONTDEKKEN afsluiten (0:12 tot 0:13). Tweetallen kiezen in 30 seconden twee van de acht. Dan een stemronde: ik noem de acht nummers, handen omhoog bij elk. Er komt geen eenduidig antwoord uit; dat is de bedoeling.
Ik vraag twee leerlingen met een verschillende keuze waarom. Zij zeggen "dit gebeurt vaker", "dit kost geld", "dit is lastig maar kan je omzeilen". Ik schrijf die woorden op het bord: ze komen straks terug op slide 10.
Brug: "We hebben een gezamenlijke maat nodig. Dat is vandaag het tweede idee."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Problemen in drie delen opschrijven, met regel
- Bepalen hoe erg een probleem is
- Een verbetering schetsen die het oplost

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen na het zoeken: jullie hebben zelf gezien dat een beoordelaar niet alles vindt en dat je niet weet welk probleem eerst moet.
Per doel een werkwoord en hoe je het laat zien: elk probleem in drie delen met een regelnummer opschrijven, bij elk probleem een cijfer met een reden opschrijven, en een schets met labels en de drie delen maken. Dat zijn de criteria voor het exit-ticket en de rubric.
Waarom dit ertoe doet: een ontwerper heeft weinig tijd en geld. Een goede beoordeling zegt welk probleem er is, hoe erg het is en hoe het beter kan. Dat is het begin van een beter ontwerp. Je maakt aan het eind van de les een eigen beoordeling die ik nakijk met een rubric; die staat op het werkblad.
-->

---

# Beoordeel eerst alleen, vergelijk dan samen

Zo vind je meer. Dit heet een <Marker>heuristische evaluatie</Marker>: beoordelen met vuistregels.

<!--
UITLEG stap 1 (0:14 tot 0:15). Eén nieuw idee: de werkwijze. Elke beoordelaar loopt de interface alleen door met de tien vuistregels, schrijft elk probleem op in drie delen (wat deed ik, wat verwachtte ik, wat gebeurde er) en noemt de regel. Pas daarna leg je de lijsten samen.
Verbinding: de klacht in drie delen uit F1.1 en de tien regels uit F1.2 komen hier samen in één beoordeling.
Ik zeg: "Een heuristiek is wat jullie vorige les vuistregel noemden. Een evaluatie is een beoordeling. Dus: een beoordeling met vuistregels. Jullie deden net precies dat, zonder de naam."
Waarom alleen eerst: anders zeggen anderen wat jij vindt en vind je minder. Nielsen en Landauer rekenden uit dat een enkele beoordelaar maar een deel van de problemen vindt en dat enkele beoordelaars samen het meeste vinden. De getallen staan niet op de slides; zie Materiaal. Bron: Jakob Nielsen & Thomas K. Landauer (1993), A mathematical model of the finding of usability problems, Proceedings of INTERACT '93 and CHI '93.
Nog niet: formele rapporten, het aantal beoordelaars uitrekenen.
-->

---
clicks: 1
---

# Welke klacht is bruikbaar voor de ontwerper?

<Keuze :opties="['Mand legen is slecht ontworpen', 'Ik tikte op Mand legen, verwachtte een vraag, de mand was meteen leeg. Regel 3', 'Ik vind de kleuren niet mooi', 'Regel 3 is overtreden']" :goed="1" />

<!--
CONTROLE 1 (0:15 tot 0:16). Doel 1. De klas houdt de wisbordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B: wat ik deed, wat ik verwachtte, wat er gebeurde, en de regel. A is een oordeel zonder reden. C is smaak. D noemt de regel maar niet wat er gebeurde: de ontwerper weet dan niet wat er mis is.
Heeft minder dan 80% het goed, dan maken we samen van A een klacht in drie delen met een regel, voordat de les doorgaat.
-->

---
clicks: 3
---

# Ernst hangt af van drie vragen

<Stagger :at="1">

- Hoe vaak komt het voor?
- Hoe erg is het gevolg?
- Kun je het omzeilen?

</Stagger>

<!--
UITLEG stap 2 (0:16 tot 0:17). Eén nieuw idee: de ernst van een probleem bepaal je met drie vragen. Per klik één vraag. Koppel aan de woorden op het bord van slide 6: "dit gebeurt vaker" is vraag 1, "dit kost geld" is vraag 2, "dit kan je omzeilen" is vraag 3.
Ik zeg: "Alle drie tellen. Iets wat altijd gebeurt maar niemand stoort, is niet ernstig. Iets wat bijna nooit gebeurt maar alles kapotmaakt, kan het wel zijn."
Nog niet: formules of een rekenregel; jullie wegen de drie vragen en kiezen een cijfer.
-->

---
clicks: 4
---

# Geef elk probleem een cijfer van 1 tot 4

<Stagger :at="1">

- 1 Cosmetisch: zie je, hindert niet
- 2 Klein: hindert, taak lukt wel
- 3 Groot: taak mislukt of kost veel
- 4 Ramp: geld of gegevens kwijt, niet te herstellen

</Stagger>

<!--
UITLEG stap 3 (0:17 tot 0:18). Eén nieuw idee: de schaal. Per klik één cijfer. Ik geef bij elk cijfer één voorbeeld uit Pauzehap: 1: de reclamebalk. 2: Voeg toe laat niets zien (je kunt het later nog zien in de mand). 3: Mand legen zonder vraag. Een mand vul je zo weer. 4: dubbel betalen.
Ik zeg: "Bij twijfel tussen twee cijfers kies je het hoogste en schrijf je waarom. Het gaat niet om het juiste getal, het gaat om de redenering."
De schaal is een vereenvoudiging van de schaal van 0 tot 4 van Nielsen (0 = geen probleem). Zie Materiaal.
Ik sluit af met een wisbordvraag: "Een kleine spelfout die iedereen ziet maar niemand stoort: 1 of 4?" (goed: 1; vaak is niet hetzelfde als erg).
-->

---
clicks: 9
---

# Ik bepaal de ernst hardop

<Ernst modus="voordoen" :ids="[0, 1]" />

<!--
VOORDOEN, hardop denken (0:18 tot 0:21). Twee problemen. Negen klikken: klik 1 tot 4 bij het eerste probleem, klik 5 wisselt naar het tweede, klik 6 tot 9 bij het tweede.
Voor klik 1: "Een app verwijdert je account bij één tik, zonder vraag en zonder terug. Ik vraag me drie dingen af, een voor een."
Klik 1: "Hoe vaak? Zelden, alleen als je verkeerd tikt. Dat klinkt niet erg, maar ik tel nog niet."
Klik 2: "Hoe erg? Al je gegevens zijn weg. Dat is het ergste wat een gebruiker kan overkomen."
Klik 3: "Te omzeilen? Nee, er is niets om te herstellen."
Klik 4: "Alle drie samen: zelden, maar het gevolg is groot en niet te herstellen. Ik geef een 4. Het mag zeldzaam zijn, het is een ramp."
Klik 5: "Nu een ander probleem: op elk scherm staat de datum in een iets ander lettertype."
Klik 6: "Hoe vaak? Altijd, bij iedereen. Dat lijkt ernstig." Klik 7: "Hoe erg? Niemand raakt in de war." Klik 8: "Te omzeilen? Dat hoeft niet, je kunt alles gewoon doen." Klik 9: "Ik geef een 1. Het komt vaak voor, maar het stoort niemand. Vaak is niet hetzelfde als erg."
Vraag na afloop: "Wat leerden we van de twee samen?" (Vaak is niet hetzelfde als erg, en zeldzaam is niet hetzelfde als onbelangrijk.)
-->

---
clicks: 5
---

# Jullie bepalen de ernst

<Ernst modus="oefen" :ids="[2, 4, 3]" />

<!--
BEGELEIDE INOEFENING en CONTROLE 2, 3, 4 (0:21 tot 0:25). Doel 2. Per probleem: het probleem staat er (klik 0, 2, 4). Iedereen schrijft 1, 2, 3 of 4 op het wisbordje en houdt het tegelijk omhoog. Twijfelt de klas, dan vraag ik: "Hoe vaak, hoe erg en kun je het omzeilen?" Dan klik ik: de drie antwoorden en het cijfer verschijnen.
Controle 2, probleem Terug/Vorige: 1. Wie 2 kiest, ziet dat het "even stoort"; maar je vindt de knop toch, dus niets is erger. Wie 3 of 4 kiest, telt het aantal mensen dat het ziet als ernst.
Controle 3, afspraak op een gesloten dag: 3. Wie 2 kiest, ziet de omweg maar niet dat de afspraak mislukt. Wie 4 kiest, overschat: er is geen schade, je plant opnieuw.
Controle 4, rooster dat acht seconden laadt: 2. Wie 3 kiest, telt de frequentie te zwaar; er mislukt niets. Wie 1 kiest, vindt acht seconden niet storend; elke dag acht seconden bij elke leerling hindert wel.
Goed binnen één cijfer verschil is bijna altijd verdedigbaar: vraag bij elk twijfelgeval naar de drie vragen. Heeft minder dan 80% controle 3 goed, dan leg ik de schaal opnieuw uit met een voorbeeld uit Pauzehap (Mand legen), voordat ze alleen werken.
-->

---
clicks: 3
---

# Een goede verbetering lost het probleem zelf op

<Pauzehap modus="beter" />

<!--
UITLEG stap 4 en voordoen (0:25 tot 0:28). Eén nieuw idee: een verbetering heeft drie delen, en ze lost het probleem zelf op, niet een ander probleem.
Voor de eerste klik: "Dit is het ergste probleem van Pauzehap: Betaal schrijft meteen af, ook twee keer. Wat zou jij veranderen? Zeg het aan je buurman." De klas let op: lost de verandering het probleem zelf op? Een leerling legt uit waarom een grotere knop het probleem niet oplost. Dan:
Klik 1: "Mijn eerste gedachte: ik laat zien wat je betaalt. Overzicht, totaal en het bedrag op de knop. Dat lost ook probleem 7 op."
Klik 2: "Mijn tweede gedachte: na de eerste tik moet de knop uit. Dat is het eigenlijke probleem: dubbel betalen. Nu staat er Betaald en de knop doet niets meer."
Klik 3: "Mijn schets heeft drie delen: het probleem, wat ik verander, en wat de gebruiker ziet. Dat schrijf ik bij elke schets."
Ik zeg: "Een grotere knop of een andere kleur zou het probleem niet oplossen. Een verbetering moet het probleem zelf wegnemen."
-->

---
clicks: 1
---

# Mand legen wist alles zonder vraag. Welke verbetering?

<Keuze :opties="['Maak de knop Mand legen groter', 'Zet de knop Mand legen bovenaan', 'Schrijf een handleiding over de mand', 'Vraag eerst om bevestiging, of geef een knop Ongedaan maken']" :goed="3" />

<!--
CONTROLE 5 (0:28 tot 0:29). Doel 3. De klas houdt de wisbordjes tegelijk omhoog. Pas daarna klik ik.
Goed is D: de verbetering neemt het probleem zelf weg (terug kunnen of eerst vragen). A en B maken de knop makkelijker te vinden of te raken en schaden meer; C legt het probleem bij de gebruiker.
Na de klik vraag ik: "Eerst vragen of Ongedaan maken: welke kies je, en wanneer is de andere beter?"
Heeft minder dan 80% het goed, dan geef ik nog één voorbeeld: "Een app verwijdert je account bij één tik. Welke verbetering?" Goed is: eerst vragen om je wachtwoord te typen.
-->

---

# Nu jij: beoordeel Pauzehap

- Havo: opdracht 2 (drie problemen), 3 en 4
- Vwo: opdracht 2 (vier problemen), 3 en 4
- Vast? Eerst je buur, dan ik
- Thuis havo: 2 afmaken. Thuis vwo: 5.

<Timer :minuten="15" />

<!--
ZELFSTANDIG WERKEN (0:29 tot 0:44). Begin pas als controle 1 en 5 en minstens twee van de controles 2 tot 4 goed gingen. Zo niet, doe dan eerst het eerste probleem van opdracht 2 samen met de klas en kort de tijd in tot 12 minuten.
Ik zeg wat er op de slide staat, zeg dat de eerste twee minuten iedereen alleen werkt, en wijs de timer aan. Ik zeg erbij dat ik het werkblad beoordeel met de rubric van opdracht 4. Wie klaar is: vwo begint aan opdracht 5, havo maakt opdracht 6.
De oplossingen van slide 14 en 15 tellen niet mee bij opdracht 3. Regels en cijfers die ik heb voorgedaan, mogen terugkomen: ik beoordeel de drie delen en de reden.
Geen computer nodig. Ik loop rond en kijk eerst bij de leerlingen die twijfelden. Wie onder de 80% bleef, werkt eerst met mij aan het eerste probleem van opdracht 2. Ik vraag "Welke van de drie vragen bepaalt jouw cijfer?". Havo: opdracht 2 (7 minuten), opdracht 3 (6 minuten), opdracht 4 (1 minuut), overgang (1). Vwo: opdracht 2 met alle drie de vragen bij de ernst (8 minuten), opdracht 3 (6), opdracht 4 (1).
Wat niet af is, is huiswerk: havo maakt opdracht 2 af tot vijf problemen (ongeveer 8 minuten), vwo doet opdracht 5 (ongeveer 8 minuten). Het werkblad wordt ingeleverd en beoordeeld met de rubric.
-->

---

# Laat zien wat je meeneemt

1. Pauzehap laat je twee keer betalen: schrijf het in drie delen met de regel.
2. Onder elk scherm van een app staat nog het jaartal van vorig jaar. Welke ernst, en waarom?
3. Hulp is een pdf van 64 pagina's: geef een verbetering.

<!--
EXIT-TICKET (0:44 tot 0:48). Op een briefje, naam erop, inleveren bij de deur.
Vraag 1 meet doel 1: "Ik tikte twee keer op Betaal, ik verwachtte één keer betalen, ik betaalde twee keer. Regel 5." Vraag 2 meet doel 2: 1, want het komt vaak voor maar hindert niet, en je kunt alles doen. Vraag 3 meet doel 3: een verbetering die het probleem zelf oplost: korte hulp op het scherm waar je bent, doorzoekbaar, bij de taak.
Na de les noteer ik per antwoord het percentage. Geeft een kwart of meer bij vraag 2 een hoog cijfer omdat "iedereen het ziet", dan hebben ze de drie vragen niet begrepen: ik bespreek die opnieuw als ik de werkbladen teruggeef.
-->

---
layout: end
---

# Kijk anders naar elk scherm

Klaar? Lever je werkblad in. Nog huiswerk? Neem het mee.

<!--
AFSLUITING (0:48 tot 0:50). Wie klaar is, levert het werkblad in. Wie nog huiswerk heeft, neemt het mee en levert het de volgende les in.
Ik zeg: "Jullie kunnen vanaf nu elk scherm beoordelen: zoek de problemen alleen, geef ze een cijfer en bedenk een verbetering die het probleem zelf wegneemt. Gebruik het bij je eigen project."
-->
