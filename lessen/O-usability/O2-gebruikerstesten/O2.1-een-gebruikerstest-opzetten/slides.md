---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "O2.1 Een gebruikerstest opzetten"
info: Informatica havo/vwo, keuzethema O Usability, subdomein O2 Gebruikersonderzoek.
layout: cover
---

# Een gebruikerstest opzetten

Kun je een test verpesten met één zin?

<!--
Les O2.1. Vorige les: O1.4 Toegankelijk ontwerpen voor iedereen. Volgende les: O2.2 Een gebruikerstest afnemen: waarnemen en meten.
Klaarleggen: wisbordjes en stiften, werkblad O2.1 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Welke notitie is een waarneming?

Een waarneming is wat je ziet en hoort, zonder oordeel.

<Keuze :opties="['Ria vindt de knop onduidelijk', 'Ria wacht tien seconden en tikt op Terug', 'De knop is te klein', 'Ria is niet handig']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit P.10 (of uit de test van het eindproject). Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Het is te zien en te tellen. A is wat de notulist denkt dat Ria denkt, C is een mening over het product, D is een oordeel over de tester.
Vervolgvraag, nog zonder antwoord: "Maar wat zei je tegen de tester voordat de test begon, en waarom?" Ik laat het hangen. Vandaag gaat het over alles wat vóór de eerste tik gebeurt.
Tweede vraag mondeling, uit F3.2 (een eerdere unit): "Een tester van 15 doet mee. Wie moet er dan ook toestemming geven?" Goed: een ouder of verzorger (onder de 16). Ik gebruik het naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen.
Brug uit O1.4: regels en getallen zeggen wat een ontwerp zou moeten kunnen; of echte mensen het kunnen, zie je pas als je het ze laat doen. Ging vraag 2 van het exit-ticket van O1.4 slecht, dan zet ik nu één contrastvraag op het bord (#888888 op wit, 3,54 : 1: haalt gewone tekst 4,5 : 1? Nee). Dat kost 1 minuut van het zelfstandig werken.
-->

---

# Na deze lessen kun je een app testen

- Vandaag zet je een test op
- Daarna kijk en meet je
- Dan maak je verbeterpunten
- Vwo vergelijkt ook twee versies

<!--
OVERZICHT (binnen de eerste drie minuten, een halve minuut). Ik klik niet. Dit is de voorstructurering van de unit: wat levert hij op en hoe hangen de lessen samen?
Ik zeg: "Aan het eind van deze unit kun je een interface evalueren met een test. Eerst plan je de test, dan kijk je en meet je, dan maak je er verbeterpunten van. Vwo vergelijkt daarna twee versies."
-->

---
clicks: 2
---

# Hoeveel van zes testers lukt het? Schrijf op.

<TaakTest />

<!--
ONTDEKKEN (0:03 tot 0:09). Dit is de app van een bibliotheek, Leesplein.
Klik 0: ik laat de app zien en vertel: een boek houd je vast om het te komen ophalen, dat doe je met de knop Houd vast.
Klik 1: taak A. Vóór de klik lees ik de taak voor: "Tik op de knop Houd vast." Dan: "Hoeveel van de zes slagen?" Wisbordje, omhoog. Uitkomst: 6 van 6.
Klik 2: taak B, dezelfde app. Ik lees voor: "Je wilt het boek De reis van Noor volgende week ophalen. Regel dat." De klas schrijft opnieuw vóór de klik. Uitkomst: 2 van 6. De leerlingen zeggen waarom: Noor en Mees tikten op Leen af, Daan zocht bij Mijn boeken.
Vragen die helpen: "Welke taak vertelt je iets over de app?" "Wat stond er in taak A dat de tester hielp?" (de naam van de knop).
De klas voorspelt, en let op wat taak A bevat dat taak B niet heeft. Na taak B verklaart een leerling het verschil.
Ik zeg nog niet "scenario" of "onderzoeksvraag". Eerst zelf laten merken: wat je vraagt, bepaalt wat je vindt.
-->

---
layout: statement
build: words
---

# Een goede taak is een <Marker>doel</Marker>, geen aanwijzing

<!--
ONTDEKKEN (0:09 tot 0:10). De ontdekking in één zin. Een leerling zegt het eerst in eigen woorden, dan pas de slide.
Aanwijzing: "Tik op Houd vast." Doel: "Je wilt het boek volgende week ophalen. Regel dat."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een taak schrijven die niets verklapt
- Een testvraag maken met een duidelijke uitslag
- Kiezen wie je test en wat je zegt

</Stagger>

<!--
DOELEN (0:10 tot 0:11). Waarom dit ertoe doet: een test is zo goed als zijn voorbereiding. Een slechte taak, een vage vraag of de verkeerde testers geven een uitslag die er betrouwbaar uitziet en het niet is.
Elk doel komt terug: doel 1 bij controle 1 en 5, doel 2 bij controle 2, doel 3 bij controle 3 en 4. Alle drie in het exit-ticket.
-->

---
clicks: 3
---

# Een taak (een scenario) heeft een doel en een situatie

<Onthul :kop="['Onderdeel', 'Voorbeeld']" :breed="[300, 520]" :rijen="[
  ['Een doel: wat wil je bereiken?', 'het boek ophalen'],
  ['Een situatie: waarom nu?', 'volgende week'],
  ['Geen woorden van het scherm', 'niet: Houd vast of Leen af'],
]" />

<!--
UITLEG stap 1 (0:11 tot 0:13). Eén nieuw idee: het scenario. Bij elke rij vraag ik eerst: "Wat staat in taak B dat niet in taak A staat?"
De derde rij is de kern: gebruik niet de woorden van het scherm, anders zeg je waar de knop zit en test je alleen of de tester kan lezen.
Het scenario in één zin: "Je wilt [doel], want [situatie]. Regel dat."
Nog niet in deze stap: meerdere taken, de volgorde van taken en de tijd die ze duren (komt in O2.2).
-->

---
clicks: 1
---

# Welke taak is een goed scenario?

<Keuze :opties="['Open het menu en kies Mijn boeken.', 'Zoek de pagina Mijn boeken.', 'Je bent je pas kwijt. Zorg dat er een nieuwe komt.', 'Test of de knop Pas aanvragen werkt.']" :goed="2" />

<!--
CONTROLE 1 (0:13 tot 0:14). Doel 1. Wisbordjes, tegelijk omhoog, en dan pas klik ik.
Goed: C. Een doel in een situatie, zonder woorden van het scherm.
Wie A kiest: dat is een aanwijzing, een stappenplan. Wie B kiest: dit noemt de pagina bij naam. Wie D kiest: dit is een vraag aan het product, geen taak voor een mens.
Heeft minder dan 80% het goed, dan lopen we slide 7, derde rij, samen na met taak A van slide 4.
-->

---
clicks: 3
---

# Van "Is het goed?" naar een vraag met uitslag

<VraagTrap />

<!--
UITLEG stap 2 (0:14 tot 0:17). Eén nieuw idee: de testvraag met criterium. Klik 0: "Is de app goed?" Vraag: "Hoe zie je dat het ja is? Wat is goed?" Er komt geen goed antwoord, en dat is het punt.
Klik 1: wie en welke taak. Klik 2: wanneer is het gelukt: binnen 2 minuten. Klik 3: hoeveel: 4 van de 5 testers.
Ik zeg: "Een vraag die je met een test kunt beantwoorden, heeft vooraf een grens waarbij het 'ja' of 'nee' wordt." Dat heet een succescriterium.
Nog niet in deze stap: wat je meet en hoe (tijd, fouten, vragenlijst): dat is O2.2.
-->

---
clicks: 1
---

# Welke testvraag kun je met een test beantwoorden?

<Keuze :opties="['Kunnen leden binnen 3 minuten zonder hulp een pas aanvragen? Gelukt bij 4 van de 5 testers.', 'Is de app mooi?', 'Wat vindt de bibliotheek ervan?', 'Werkt alles goed in de app?']" :goed="0" />

<!--
CONTROLE 2 (0:17 tot 0:18). Doel 2. Wisbordjes, tegelijk omhoog.
Goed: A. Wie, welke taak, wanneer gelukt, hoeveel.
Wie B kiest: smaak is niet te toetsen met een taak. Wie C kiest: dit vraagt een mening van een ander, niet wat een gebruiker doet. Wie D kiest: "alles" en "goed" zijn niet te beantwoorden.
Vervolgvraag: "Wat zou je veranderen aan A als de doelgroep scholieren was?" (de leeftijd, misschien de tijd).
Heeft minder dan 80% het goed, dan laat ik slide 9 klik 3 staan en wijs ik de vier delen aan.
-->

---
clicks: 2
---

# Wie test je?

<Testers />

<!--
UITLEG stap 3 (0:18 tot 0:21). Eén nieuw idee: de testers moeten bij de doelgroep passen.
Klik 0: de leden van de bibliotheek. Vraag: "Voor wie is de app?" (60 jaar en ouder). Wie zijn de donkere stippen?
Klik 1: vijf klasgenoten. Vraag: "Wat leer je van hen?" Ze zijn jong, ze kennen apps, ze weten wat een knop is. Ze slagen vaker dan de echte leden. Plan B uit P.10 mag, maar dan noem je dat in het verslag.
Klik 2: vijf leden uit de doelgroep die de app niet kennen. Waarom vijf? Eén zin: vijf testers vinden ongeveer vier van de vijf problemen (Nielsen en Landauer), en elke tester daarna vindt weinig nieuws. Vwo rekende dit in P.10 al uit; voor havo is dit nieuw. Eén zin over O1.4: bij 60-plussers zijn zien en bewegen vaker een beperking, ook daarom test je met hen.
De klas voorspelt wat klasgenoten opleveren en let op de donkere stippen (wie slaagt waar). Een leerling verklaart waarom klasgenoten vaker slagen dan de leden.
Nog niet in deze stap: een steekproef trekken, statistiek over groepen (vwo, opdracht 3: een zeldzaam probleem).
-->

---
clicks: 1
---

# Een app voor brugklassers: wie test je?

<Keuze :opties="['Vijf zesdeklassers die goed zijn met apps', 'Vijf brugklassers die de app niet kennen', 'Je broertje, die jij altijd helpt', 'Twintig brugklassers, voor de zekerheid']" :goed="1" />

<!--
CONTROLE 3 (0:21 tot 0:22). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: B. De doelgroep, en mensen voor wie de app nieuw is.
Wie A kiest: de testers komen niet uit de doelgroep. Wie C kiest: een tester die je kent, geeft je andere uitkomsten, en je helpt hem toch terwijl je zou moeten zwijgen. Wie D kiest: meer is niet altijd beter, en voor twintig tests heb je geen tijd.
Heeft minder dan 80% het goed, dan leg ik klik 1 en klik 2 van slide 11 naast elkaar.
-->

---
clicks: 4
---

# Zeg tegen elke tester hetzelfde

<Stagger :at="1">

- Ik test de app, niet jou
- Denk hardop
- Wil je meedoen? Je mag altijd stoppen
- Je naam komt niet in het verslag

</Stagger>

<!--
UITLEG stap 3, vervolg (0:22 tot 0:24). Het draaiboek: de vier zinnen die je elke tester vooraf voorleest, in dezelfde woorden. Dat maakt de test eerlijk en de uitslag vergelijkbaar.
Dit kennen ze grotendeels uit P.10: ik laat de leerlingen de inhoud zelf ophalen en leg niets opnieuw uit. Bij elke zin vraag ik: "Waar kennen we dit van?" Zin 1 en 2: de regels van P.10 (hardop denken, de tester is niet de proefpersoon die faalt). Zin 3 en 4: toestemming en privacy (P.10, F3.2): de tester zegt ja en mag altijd stoppen, alleen een voornaam of nummer.
Nieuw is alleen: je schrijft het vooraf op en leest het elke tester in dezelfde woorden voor. Dat maakt de uitslag vergelijkbaar. Een tester onder de 16 heeft ook toestemming van thuis nodig (P.10); bij een test op school gelden ook de regels van school. Ik pas het toe op een nieuw geval: "Een tester twijfelt en kijkt jou aan tijdens de test. Welke zin uit het draaiboek helpt vooraf?" ("Ik test de app, niet jou.")
Nog niet in deze stap: filmen en opnemen, bewaartermijnen.
-->

---
clicks: 5
---

# Het testplan past op één blad

<TestplanKaart />

<!--
VOORDOEN, hardop denken (0:24 tot 0:28). Bij elke klik hoort één vak. Ik vul het plan voor Leesplein in en zeg waarom.
Vóór klik 1: "Ik begin niet bij de taak, maar bij de vraag: wat wil ik weten?"
Klik 1: "Ik wil weten of leden van 60 plus zonder hulp binnen 2 minuten een boek laten vasthouden. Gelukt bij 4 van de 5. Dat kan ik straks met ja of nee beantwoorden."
Klik 2: "Wie testen? De doelgroep: vijf leden van 60 jaar of ouder die de app niet kennen."
Klik 3: "De taak volgt uit de vraag: je wilt het boek volgende week ophalen, regel dat. Geen woorden van het scherm."
Klik 4: "Het draaiboek: de vier zinnen van net, voor elke tester hetzelfde."
Klik 5: "En voordat ik iemand uitnodig, een proefronde: eerst één klasgenoot. Klopt de taak? Begrijpt hij de zinnen? Dat scheelt een mislukte test."
Ik zeg: de volgorde gaat van de vraag naar de rest, niet andersom.
-->

---
clicks: 1
---

# Je proefpersoon snapt de taak niet. Wat nu?

<Keuze :opties="['Toch de vijf testers uitnodigen', 'De uitslag gewoon meetellen', 'Elke tester uitleggen waar de knop zit', 'De taak herschrijven en opnieuw proberen']" :goed="3" />

<!--
CONTROLE 4, wij doen (0:28 tot 0:30). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: D. De proefronde test de test: taak, tijd en zinnen. Je telt hem niet mee.
Wie A kiest: dan mislukt de echte test. Wie B kiest: de proefronde telt niet mee. Wie C kiest: dan geef je het antwoord weg.
Vraag door: "Wat zou je in een proefronde kunnen vinden?" (een taak die je zelf al verklapt, een tijd die niet haalbaar is, een zin die niemand snapt).
-->

---
clicks: 2
---

# Schrijf zelf een taak voor de tester

Een app voor deelfietsen. Je wilt morgenochtend om acht uur een fiets bij het station.

<v-click>

Schrijf een taak op je wisbordje: een doel in een situatie, zonder woorden van het scherm.

</v-click>

<v-click>

Voorbeeld: Je gaat morgen vroeg met de trein en wilt dat er om acht uur een fiets voor je klaarstaat. Regel dat.

</v-click>

<!--
CONTROLE 5, jij doet (0:30 tot 0:33). Dit is werkblad opdracht 1; het blad deel ik pas hierna uit. Klik 1: de klas schrijft zelfstandig, 2 minuten, en op mijn teken gaan de bordjes omhoog. Loopt iemand vast, dan help ik met een vraag ("Wat wil je bereiken, en waarom nu?"). Klik 2: het voorbeeld.
Ik loop langs en controleer drie dingen: staat er een doel? Staat er een situatie? Staan er geen woorden als Huur, Reserveer of Menu?
Veelvoorkomende fout: "Huur een fiets via de app." Dat noemt een actie van het scherm. Beter: wat wil je, en waarom nu.
Ik ga pas door naar het zelfstandig werken als ongeveer 80% een taak zonder schermwoorden heeft. Anders verbeteren we twee taken samen op het bord.
-->

---

# Maak nu zelf je eigen testplan

- Havo maakt opdracht 2, met hulpzinnen.
- Vwo maakt opdracht 2, 3a en 3b.
- Werk eerst twee minuten alleen.
- Vast? Lees een hint, vraag je buur.

Thuis havo: 4. Thuis vwo: 3c en 4. Ook wat niet af is. Klaar? Opdracht 5.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:45). Begin pas als controle 5 goed ging. Anders verbeter ik eerst twee taken klassikaal.
Ik deel het werkblad uit, noem de route en zet de timer aan. De eerste twee minuten werkt iedereen alleen. Vast? Eerst een hint onderaan het werkblad, dan de buur, dan ik. Klaar? Opdracht 5.
Havo: opdracht 2 (11 minuten). Vwo: opdracht 2 (8 minuten), 3a en 3b (3 minuten).
Wie bij controle 3 tot en met 5 fout had, werkt eerst met mij aan opdracht 2 met de zinnen erbij. Ik vraag "Hoe controleer je dat er geen schermwoord in je taak staat?".
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Huiswerk: opdracht 4 (proefronde met iemand thuis), voor vwo ook 3c (Python).
-->

---

# Wat neem je mee uit deze les?

1. Maak er een scenario van: "Open het menu en kies Lening verlengen."
2. Maak van "Is de app handig?" een testvraag met uitslag.
3. Waarom zijn klasgenoten niet altijd goede testers? Noem ook een zin uit het draaiboek.

Schrijf op een briefje met je naam.

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 (doel 1) Je boek moet morgen terug, maar je hebt het nog niet uit. Zorg dat je het langer mag houden. Een doel en een situatie, geen woorden van het scherm. 2 (doel 2) Kunnen leden binnen 3 minuten zonder hulp ... gelukt bij 4 van de 5 testers. Wie, taak, tijd en aantal. 3 (doel 3) Klasgenoten zijn jong en kennen apps, dus ze lopen niet vast waar de doelgroep vastloopt. Zin: ik test de app, niet jou; denk hardop; wil je meedoen? Je mag altijd stoppen; je naam komt niet in het verslag.
Na de les noteer ik per vraag het percentage goed en fout. Heeft minder dan 80% vraag 1 goed (een aanwijzing in plaats van een doel), dan begin ik O2.2 met één taak verbeteren.
-->

---
layout: end
---

# Hoe schrijf je op wat je ziet?

Volgende les: waarnemen en meten

<!--
AFSLUITING (0:49 tot 0:50). Het plan is af. Maar tijdens de test: wat noteer je, en wanneer is iets een getal in plaats van een gevoel? Dat is O2.2.
-->
