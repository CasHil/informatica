---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "M2.4 Practicum: het proces modelleren en de opstelling bouwen"
info: Informatica havo/vwo, keuzethema M Physical computing, subdomein M2 Besturen.
layout: cover
---

# Een proces bestuurd

Practicum in drie lessen. Les 1: model en opstelling

<!--
Les M2.4, de eerste van drie practicumlessen (M2.4, M2.5, M2.6). Vorige les: op tijd reageren (M2.3). Volgende les: de besturing programmeren en testen (M2.5).
Klaarleggen: werkblad M2.4 (één per leerling, ze bewaren het drie lessen), wisbordjes en stiften, briefjes voor het exit-ticket, de lijst met tweetallen (vooraf gemaakt, bij de deur).
Per tweetal één computer met Python 3.11 of nieuwer en een editor (bijvoorbeeld Thonny), met sim_microbit.py, scenarios.py en opstelling_test.py in één map.
Wie een echte micro:bit heeft, mag hem gebruiken; elke stap werkt ook zonder.
-->

---
clicks: 1
---

# Welk onderdeel van de regelkring is je programma?

<Keuze :opties="['De sensor', 'De regelaar', 'De actuator', 'Het proces']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit M2.2, de regelkring: meten, beslissen, bijsturen.
Iedereen schrijft een letter op het wisbordje. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B: het programma meet (via de sensor), beslist en stuurt bij (via de actuator). Dat is de regelaar.
Wie A of C kiest, denkt aan wat het programma aanraakt in plaats van wat het is. Wie D kiest: het proces is wat bestuurd wordt (de kamer, de plant, de deur).
Tweede vraag mondeling, uit M1.4: "De sensor geeft ruw 220. Waarom is dat nog geen temperatuur?" (er is een ijking met twee metingen nodig). Ik wacht minstens drie seconden, kies de leerling met een naamstokje en laat een tweede leerling het antwoord herhalen. Wie "de sensor is stuk" zegt, ziet nog niet dat een sensor een getal geeft en geen graden.
Brug: "Vandaag kies je een proces en maak je het model. Eerst: wanneer is een besturing goed?"
-->

---
clicks: 2
---

# Welke thermostaat is beter?

<Eisen />

<!--
ONTDEKKEN (0:03 tot 0:09). Bedien deze slide in het venster dat de klas ziet. De klas voorspelt eerst, dan klik ik.
Klik 0: twee thermostaten in dezelfde kamer, 300 seconden. De wens: "de kamer moet lekker warm zijn." Ik vraag: "Welke is beter? Kies A of B op je wisbordje en schrijf één woord waarom." De bordjes gaan omhoog. Verwacht: een deel zegt A (rustiger), een deel B (blijft dichter bij 20). Ze kunnen het niet echt beslissen.
Klik 1: de eis "na 60 s hoogstens 2 s buiten 19 tot 21 graden". Beide halen hem. Ik vraag: "De wens zag geen verschil. Waarom niet?" Omdat "lekker warm" niet te meten is.
Klik 2: de eis "de verwarming schakelt hoogstens 40 keer in 300 s". A: 21 keer, goed. B: 115 keer, fout. Ik vraag: "Waarom is dit een eis die ertoe doet?" Een relais of een verwarmingselement slijt als het steeds schakelt.
Dit is voorspellen, waarnemen, verklaren. De klas let op twee getallen: hoe lang de kamer buiten de grens zit en hoe vaak de verwarming schakelt. Een leerling verklaart waarom de wens het verschil niet zag.
Voordat ik doorga, zegt een leerling in eigen woorden wat een eis meetbaar maakt. Ik zeg zelf nog niets over "getal, grens en moment".
De gegevens komen uit de nagebootste kamer van dit practicum (Kamer met ruis, scenarios.py met sim_microbit.py).
-->

---
layout: statement
---

# Een eis heeft een getal, een grens en een <Marker>moment</Marker>

<!--
ONTDEKKEN (0:09). De naam voor wat ze net zelf zagen. Ik geef een voorbeeld op het bord: "na 60 s" is het moment, "hoogstens 2 s" is het getal met de grens, "buiten 19 tot 21 graden" zegt wat je meet.
Zo'n eis kun je testen, en dan is de test een getal: gehaald of niet gehaald. Een wens kun je niet testen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Opstellen: meetbare eisen met getal, grens, moment
- Modelleren: diagram en regelkring van je proces
- Ijken: uitrekenen hoeveel sensorwaarde bij één graad hoort

</Stagger>

<!--
DOELEN (0:09 tot 0:10). De doelen komen na de ontdekking, zodat de doelen de ontdekking niet verklappen.
Waarom dit ertoe doet: een besturing bouw je pas als je weet wat goed is (de eisen) en hoe het proces zich gedraagt (het model). Wie meteen gaat programmeren, weet na een uur niet of het werkt. Over drie lessen laat je zien dat jouw systeem de eisen haalt.
Elk doel heeft een werkwoord en zegt hoe je het laat zien: opstellen (stap 1 en exit-ticket 1), modelleren (controle 2 en 3 en mijlpaal 1) en ijken (controle 4 en mijlpaal 2). Bij het exit-ticket kom ik erop terug.
-->

---

# Drie lessen, zes mijlpalen

<Practicumroute :nu="1" />

<!--
DE ROUTE (0:10 tot 0:11). Vandaag mijlpaal 1 en 2. Ik zeg vier dingen, in deze volgorde, en wijs ze aan op het werkblad:
(1) Jullie kiezen een proces: een kamer met een verwarming, een plantenbak met een pomp, of een slagboom. Een eigen idee mag als ik het goedkeur en de simulatie het aankan.
(2) Tweetallen: de typer typt, de meelezer leest het model voor en bedenkt de test. Per stap wisselen.
(3) Het cijfer: het systeem telt voor jullie samen. Het uitleggen van je eigen besturing, het logboek en de demo tellen voor jou alleen. De volledige rubric staat in M2.6; de korte versie staat op het werkblad.
(4) Eigen werk: elke regel moet je kunnen uitleggen. Of een AI-hulp als uitleg mag, beslis ik vooraf en zeg ik hier.
Vragen over de beoordeling beantwoord ik tijdens het werken aan tafel.
-->

---
clicks: 1
---

# Welke eis is meetbaar?

<Keuze :opties="['De kamer is lekker warm', 'De pomp werkt goed', 'Na 60 s hoogstens 2 s buiten 19 tot 21 graden', 'De slagboom is snel']" :goed="2" />

<!--
UITLEG stap 1 (0:11 tot 0:13). Eén idee: een eis heeft een getal, een grens en een moment. CONTROLE 1: De klas houdt de wisbordjes tegelijk omhoog.
Goed is C: een getal (2 s), een grens (hoogstens) en een moment (na 60 s).
Wie A, B of D kiest, noemt een wens. Ik vraag dan: "Welke test ga je doen, en wat is dan het getal?" Daar hebben ze geen antwoord op.
Ik vraag door: "Hoe maak je van D een eis?" Bijvoorbeeld: "een auto wacht hoogstens 3500 ms". Dat is de deadline van M2.3.
Eén eis in elk werkblad is een reactie-eis met een deadline: aan het eind van stap 2 reken je uit hoe groot de ronde mag zijn (M2.3).
Heeft minder dan 80% het goed, dan geef ik nog twee voorbeelden op het bord, een wens en een eis, en vraag ik steeds: wat is het getal?
-->

---
clicks: 4
---

# Het model: toestanden en een regelkring

<Modelblad />

<!--
VOORDOEN, hardop denken (0:13 tot 0:18). Ik modelleer een ander systeem dan de drie van het werkblad: een koelkastdeur die alarm geeft als hij te lang openstaat. Eén klik per denkstap.
Klik 0: "De sensor ziet of de deur open is: één bit. De eis: staat de deur 60 s open, dan klinkt binnen 1 s het alarm. Dat is meetbaar: getal 1 s, grens binnen, moment na 60 s open."
Klik 1: "Eerst de toestanden. Waar kan mijn systeem zijn? De deur is dicht. De deur is open. En het alarm klinkt. Drie toestanden."
Klik 2: "Nu de overgangen. Van dicht naar open: de deur gaat open. Dat kan de sensor zien. Van open naar dicht: de deur gaat dicht. Van open naar alarm: de deur staat 60 s open. Dat kan ik meten met de klok. En van alarm naar dicht: de deur gaat dicht. Elke pijl heeft een voorwaarde die ik kan meten. Ontbreekt er een toestand? Wat als de sensor stuk is? Bij een kamer of een plantenbak zet ik daar een toestand fout voor."
Klik 3: "De regelkring. De sensor meldt aan mijn programma, dat is de regelaar. Het programma stuurt de zoemer aan, de actuator. De zoemer grijpt in op de deur, het proces. De deur levert weer sensorwaarden: de kring is rond."
Klik 4: "Een verstoring komt van buiten en maakt dat het proces anders gaat dan ik wil: iemand laat de deur open. En ik zet de deadline bij de pijl waar hij bij hoort: 1 s. De 60 s is de wachttijd, de 1 s is de deadline."
Slotzin: "Dit blad is mijn bouwtekening. Ik programmeer pas in de volgende les."
Er is vandaag geen code om na te lopen. Ik noem bij elke klik de waarden hardop, zoals "60 seconden open, dus naar alarm". Haakt een leerling af, dan wijs ik de pijl aan en vraag ik wat de sensor op dat moment ziet.
-->

---
clicks: 1
---

# Op een pijl staat wat de sensor kan zien

Welke tekst hoort op de pijl van open naar alarm?

<Keuze :opties="['de deur staat 60 s open', 'het alarm', 'de zoemer gaat aan', 'de deur']" :goed="0" />

<!--
CONTROLE 2 (0:18 tot 0:20). De klas houdt de wisbordjes tegelijk omhoog. Goed is A: een voorwaarde die je met de sensor en de klok kunt controleren.
Wie B of C kiest, schrijft op wat er gebeurt in de toestand alarm (de actie, de zoemer). Dat hoort bij de toestand, niet bij de overgang.
Wie D kiest, noemt een ding en geen voorwaarde.
Heeft minder dan 80% het goed, dan doen we samen een tweede pijl, bijvoorbeeld alarm naar dicht, en vraag ik: "Wat ziet de sensor?"
Wij doen: we bepalen samen de pijl van alarm terug naar dicht op het bord; bij aarzeling vraag ik: "Wat ziet de sensor op het moment dat de deur weer dichtgaat?"
CONTROLE 3 (mondeling op wisbordjes, doel 2): "Een slagboom opent in 2000 ms en de deadline is 3500 ms. Mag de ronde 2000 ms zijn, ja of nee?" Goed: nee. 2000 + 2000 = 4000 ms, te laat; de ronde is hoogstens deadline min actuator (1500 ms).
-->

---
layout: statement
---

# Ijken: deel het sensorverschil door het gradenverschil

<!--
UITLEG stap 2 (0:20 tot 0:21). Eén idee, ophalen uit M1.4. Een sensor geeft een getal, geen graden. Met twee metingen weet je hoeveel getal bij één graad hoort.
Ik doe een voorbeeld op het bord, hardop: "Bij 20 graden geeft mijn sensor 200 en bij 30 graden 400. Het verschil is 200 sensor en 10 graden. 200 gedeeld door 10 is 20 per graad. Met één meting ken ik de lijn niet, met twee wel. En ik meet liever een paar keer en neem het gemiddelde, want er zit ruis op."
Daarna zeg ik: "Bij het werkblad meten jullie dat zelf, met opstelling_test.py." In M1.4 hoorde er ook een nulpunt bij (140). De nagebootste sensor van dit practicum begint bij 0, dus delen is genoeg; het werkblad laat dat nagaan.
-->

---
clicks: 1
---

# Bij 15 graden geeft de sensor 300, bij 25 graden 700

Hoeveel sensorwaarde hoort bij één graad?

<Keuze :opties="['4', '80', '40', '700']" :goed="2" />

<!--
CONTROLE 4 (0:21 tot 0:22). De klas houdt de wisbordjes tegelijk omhoog. Goed is C: (700 min 300) gedeeld door (25 min 15) is 400 gedeeld door 10 is 40.
Wie A (4) kiest, deelt 400 door 100: het verschil in sensorwaarde, maar niet door het gradenverschil. Wie B (80) kiest, deelt door 5 in plaats van 10. Wie D (700) kiest, neemt één meting als factor.
Vervolgvraag: "Welke sensorwaarde hoort bij 20 graden?" 300 + 5 maal 40 is 500.
Heeft minder dan 80% het goed, dan zet ik op het bord twee kolommen, graden en sensor, met het verschil per kolom.
Slagboom-tweetallen ijken geen getal: zij meten hoe lang de boom nodig heeft om te openen. Dat is hun actuatortijd uit M2.3. Ik zeg dit hardop.
-->

---

# Kies, modelleer en bouw nu zelf

- Stap 1, 2 en 3 in je tweetal
- De eerste twee minuten zonder hulp
- Vast? Eerst een ander tweetal, dan ik
- Klaar? Werk je logboek en testverwachting bij

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Ik loop langs en teken af.

</div>

<Timer :minuten="24" />

<!--
PRACTICUM (0:22 tot 0:46). Begin pas als controle 2 tot en met 4 goed gingen. Gingen ze niet goed, dan doe ik eerst een voorbeeld klassikaal.
Ik zeg de zes punten: wat (stap 1, 2 en 3 voor het eigen proces), hoe (in het tweetal, typer en meelezer, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een ander tweetal, dan ik), het werk (ik loop langs en teken mijlpaal 1 en 2 af; wat niet af is, is huiswerk) en klaar (logboek en testverwachting).
Wie bij controle 2, 3 of 4 fout had, werkt eerst met mij aan stap 1 met het ingevulde blad van de koelkastdeur. Tijdens het rondlopen vraag ik "Hoe controleer je dat?" en "Wat is je volgende stap?".
Ik loop langs elk tweetal. Mijlpaal 1 teken ik af tijdens stap 3 (criteria in het lesplan); mijlpaal 2 aan het eind of in M2.5.
Tijdcontrole: om 0:28 heeft elk tweetal een proces en eisen; om 0:36 werkt elk tweetal aan het model of aan stap 3; om 0:44 zeg ik: "Leg je pen neer. Schrijf in je logboek wat af is en wat je thuis doet."
-->

---

# Wat neem je mee uit deze les?

1. Schrijf één eis van jullie proces op, met getal, grens en moment
2. Noem de toestanden van jullie model
3. Welk getal gaf het ijken, en wat zegt dat getal?
4. Wat is nog onduidelijk?

<!--
EXIT-TICKET (0:46 tot 0:50). De klas schrijft de antwoorden alleen op een briefje met naam erop, ook als ze in een tweetal werkt, en levert het in bij de deur.
Antwoorden. 1: een eis met getal, grens en moment (doel 1). 2: kamer en plantenbak ten minste drie toestanden, waaronder fout; slagboom ten minste twee (dicht en open) (doel 2). 3: kamer ongeveer 20 per graad, plantenbak ongeveer 10 per procent, slagboom: de boom opent in 2000 ms (doel 3).
Na de les noteer ik per antwoord het percentage. Dan leg ik de briefjes per tweetal naast elkaar. Schrijven twee partners iets anders op, dan begin ik in M2.5 bij dat tweetal. Is minder dan 80% goed bij vraag 3, dan laat ik aan het begin van M2.5 bij de ijkgetallen eerst één tweetal de berekening op het bord voordoen.
-->

---
layout: end
---

# Volgende les: de besturing programmeren

Het model wordt een programma

<!--
AFSLUITING (0:49). Vooruitblik op M2.5. Volgende les maken jullie van het toestandsdiagram een programma, draaien het op de nagebootste wereld en testen het tegen de eisen. Neem het werkblad en jullie model mee.
-->
