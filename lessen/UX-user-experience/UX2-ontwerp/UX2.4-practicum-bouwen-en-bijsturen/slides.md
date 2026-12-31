---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "UX2.4 Practicum: je app bouwen en bijsturen"
info: Informatica havo/vwo, keuzethema UX User experience, subdomein UX2 Ontwerp.
layout: cover
---

# Je app bouwen en bijsturen

Hoeveel tikken heeft een ander nodig?

<!--
Les UX2.4, het practicum. Vorige les: UX2.3 Van schets naar klikbaar prototype. Volgende les: UX2.5 Eindopdracht.
Klaarleggen: werkblad UX2.4 (één per leerling: testnotitie, bijsturen, logboek), de bestanden uit UX2.3 van elk tweetal, klikbaar.html en padcheck.py, wisbordjes, briefjes voor het exit-ticket, mijn lijst met mijlpalen.
Groepen van vier: twee tweetallen die elkaar testen. Ik wijs de groepen vooraf aan, zodat de test niet door vrienden van hetzelfde ontwerp wordt gedaan.
Dit is een practicumles: de uitleg duurt 15 minuten, daarna werken ze 28 minuten aan versie 1, de test en versie 2.
-->

---
clicks: 1
---

# Een knop wijst naar niets. Hoe heet dat?

Dit hadden we vorige les. Schrijf de letter op je wisbordje.

<Keuze :opties="['Een onbereikbaar scherm', 'Een scherm voor mislukt', 'Een doodlopende knop', 'Een persona']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit UX2.3. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C. Wie A kiest, haalt de twee fouten door elkaar: onbereikbaar is een scherm zonder knop die ernaar wijst. Wie B kiest, denkt aan het scherm mislukt uit UX2.3; wie D kiest, kijkt naar iets uit UX2.1.
Terwijl ze schrijven, loop ik langs en teken ik mijlpaal 2 af bij wie die nog niet had (schermenlijst klopt).
Ophaalvraag uit een eerdere les, mondeling (UX1.2): "Een melding laat je je schuldig voelen. Is dat een effect op denken, doen of voelen?" Voelen (affectief). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie dit niet weet, kent de drie soorten effect nog niet goed; dan herhaal ik ze kort bij slide 6, klik 4.
Brug: "Een prototype dat klopt, is nog niet een prototype dat werkt voor een ander. Dat testen we vandaag."
-->

---
clicks: 3
---

# Hoeveel tikken heeft een nieuwe tester nodig?

Ik heb er 3 nodig. En iemand die de app niet kent? Schrijf een getal op.

<Tikpad fase="sporen" />

<!--
ONTDEKKEN (0:03 tot 0:06). Prototype van Noor uit UX2.3: start, tijd, gegevens, klaar. Ik als maker tik in 3: Afspraak maken, Woensdag 16:00, Bevestig. Eerst voorspellen op het wisbordje: hoeveel tikken heeft een tester nodig die het nooit zag? Ik tel de verdeling op het bord. Pas daarna klik ik.
Klik 1: tikken 1 en 2. De tweede (blauw) is een tik op de titel: er gebeurt niets. Klik 2: tikken 3 en 4. De vierde is Andere tijd kiezen op het scherm gegevens. Klik 3: tikken 5 en 6 en de samenvatting: 6 tikken, 3 nodig.
Vragen die helpen zonder te verklappen: "Waarom 6 en niet 3?", "Waar zitten de blauwe cirkels?", "Wat zei de tester volgens jou op dat moment?"
Waarop de klas let: de blauwe cirkels. Een leerling verklaart waarom het er zes zijn en geen drie.
Ik zeg nog niet dat dit een test is; dat komt op de volgende slide.
-->

---
layout: statement
build: words
---

# Elke extra tik wijst naar een <Marker>probleem</Marker>

<!--
ONTDEKKEN, de naam (0:06 tot 0:07). De klas heeft het zelf gevonden: de maker weet de weg, een nieuwe tester niet. Het verschil in tikken is het meetteken van UX2.2: je telt, en de blauwe plekken zijn de problemen. Dit is het idee van het practicum.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Bij een test opschrijven wat je ziet
- Een probleem kiezen en een getal verwachten
- Uitleggen waarom je één ding verandert

</Stagger>

<!--
DOELEN (0:07 tot 0:08). Ik klik per doel.
Waarom dit ertoe doet: een prototype dat alleen jij kunt gebruiken, zegt niets. Met één tester, één taak en één wijziging per keer leer je wat het ontwerp doet, en je kunt het later verantwoorden in UX2.5. Dat is eindterm P2 (ontwerpbeslissingen verantwoorden) met P1 (het effect dat je verwacht).
Elk doel heeft een werkwoord en een criterium (Je laat het zien door …). Doel 1 controleer ik op slide 7 en 12, doel 3 op slide 9, doel 2 en 3 ook in het exit-ticket.
-->

---
clicks: 4
---

# Zo noteer je een test

<Tikpad fase="notitie" />

<!--
UITLEG STAP 1 en VOORDOEN (0:08 tot 0:11). Eén nieuw idee: je test met één taak zonder aanwijzing, je zwijgt, en je noteert vijf dingen. Eerst voorspellen: "Wat zou jij opschrijven?"
Hardop denken:
Klik 0: "Taak: maak een afspraak voor woensdag. Niet: tik op Afspraak maken. Dan zeg ik het antwoord al."
Klik 1: "Ik tel de tikken en weet hoeveel er nodig waren. Zes, drie nodig. Het verschil is mijn meetteken."
Klik 2: "Waar zocht hij? Ik schrijf op wat ik zie: hij tikte op Andere tijd kiezen. Geen oordeel als 'dom'."
Klik 3: "Wat zei hij? Ik laat hem hardop denken. Als hij vraagt wat hij moet doen, antwoord ik niet; ik schrijf op wat hij vroeg."
Klik 4: "Achteraf vraag ik: hoe voelde dit, van 1 tot 5? Vergelijk met het cijfer uit de reis. Dat zegt of het dalpunt is opgelost."
Statistiek doe ik niet: één tester is geen bewijs. Dat zeg ik hardop: dit is een eerste signaal.
Waarop de klas let: wat ik wel en niet opschrijf. Een leerling verklaart waarom ik de tester niet zeg waar hij moet tikken.
Verbinding: klik 1 en 4 zijn het meetteken en het dalpunt uit de reis van UX2.2.
-->

---
clicks: 1
---

# De tester vraagt: waar moet ik tikken? Wat doe je?

<Keuze :opties="['Zeggen dat het bovenaan staat', 'Zwijgen en opschrijven waar hij zoekt', 'De knop aanwijzen', 'De taak nog eens uitleggen']" :goed="1" />

<!--
CONTROLE 1 (0:11 tot 0:12). Doel 1. Wisbordjes, tegelijk omhoog.
Goed is B. Wie A of C kiest, helpt: dan merk je nooit dat de knop niet te vinden is. Wie D kiest, geeft de taak opnieuw; als de taak niet duidelijk is, is dat een probleem van de taak, niet van de tester. Dat noteer je ook.
Tweede vraag, ook op het wisbordje: "Een tik op Afspraak maken, die nodig was: is dat een extra tik, ja of nee?" Goed: nee, want hij was nodig. Zegt iemand ja, dan vraag ik: "Kon de tester de taak doen zonder die tik?"
Valt het tegen, dan herhaal ik slide 6 klik 3: de vraag van de tester is een waarneming.
-->

---
clicks: 3
---

# Verander één ding en verwacht een getal

<Tikpad fase="versies" />

<!--
UITLEG STAP 2 en VOORDOEN (0:12 tot 0:14). Eén nieuw idee: per versie één wijziging, met een verwachting in een getal. Eerst voorspellen: "Wat verandert er als ik hier een link van maak?"
Hardop denken:
Klik 1: "Het grootste probleem zit bij Andere tijd kiezen. Mijn ene wijziging: een klein tekstlinkje in plaats van een knop. Ik bewaar eerst versie 1 en verander alleen de kopie."
Klik 2: "Mijn verwachting: 3 tikken. Ik schrijf het op voor de test. Anders kan ik achteraf altijd zeggen dat ik het wist."
Klik 3: "De uitslag: 4 tikken. De verwachting klopte niet: de tik op de titel is gebleven. Dat is geen mislukking: ik heb een nieuw probleem gevonden, en het eerste is weg. In UX2.5 schrijf ik hier iets over."
Twee dingen tegelijk veranderen doe ik niet: dan weet je niet welke wijziging hielp.
Waarop de klas let: het aantal tikken in versie 2. Een leerling verklaart waarom het er vier zijn en niet drie.
-->

---
clicks: 1
---

# Je verandert twee dingen en versie 2 heeft 4 tikken

Versie 1 had er 6. Wat weet je?

<Keuze :opties="['Beide wijzigingen hielpen', 'De test was fout', 'Versie 1 was beter', 'Je weet niet welke wijziging hielp']" :goed="3" />

<!--
CONTROLE 2 (0:14 tot 0:15). Doel 3. Wisbordjes, tegelijk omhoog.
Goed is D. Wie A kiest, neemt aan dat beide hielpen: een van de twee kan ook niets doen of schaden. Wie B kiest, legt de schuld buiten het ontwerp. Wie C kiest, draait het getal om: 4 is minder dan 6.
Dit doet de klas samen voordat de tweetallen zelf bijsturen. Ik help met een vraag: "Wat weet je nu al over welke wijziging hielp?"
Tweede vraag, op het wisbordje: "'Het wordt beter': is dat een verwachting, ja of nee?" Goed: nee, er staat geen getal in. Zegt iemand ja, dan vraag ik: "Wat kan de test hiervan tegenspreken?"
Valt het tegen, dan herhalen we slide 8 klik 1 en 2 samen: bij één wijziging ligt het verschil aan die ene wijziging.
-->

---

# Zo loopt vandaag

<PlanningUX2 :nu="3" />

<!--
PLANNING (0:15 tot 0:16). Drie mijlpalen vandaag, op de route: mijlpaal 3 (versie 1 loopt), mijlpaal 4 (test gedaan) en mijlpaal 5 (versie 2 klaar). Ik loop rond en teken af; ik haal niet iedereen. Wie niet is afgetekend, laat het zien aan het begin van UX2.5, en schrijft intussen door.
Rooster: bouwen 11 minuten, testen 9, bijsturen 8. Ik zeg de overgangen hardop en zet de klok erbij.
-->

---

# Bouw versie 1 af

- Opdracht 1: bewaar versie 1 als v1
- Tweetal, twee minuten zonder hulp
- Vast? Hint, buur, dan ik
- Klaar? Laat mij mijlpaal 3 aftekenen

Havo: minstens vijf schermen. Vwo: minstens zes.

<Timer :minuten="11" />

<!--
Ik zeg eerst welke AI-hulp mag.
PRACTICUM A: BOUWEN (0:16 tot 0:27). Werkblad opdracht 1. Tweetallen werken in hun bestand uit UX2.3. Opstarten en bestand terugvinden: reken op 2 minuten.
Ik zeg de zes punten: wat (versie 1 afmaken, per niveau), hoe (tweetal, de eerste twee minuten zonder hulp), hoe lang (de timer, 11 minuten), hulp (eerst de buur, dan ik), het werk (ik teken mijlpaal 3 af; wat niet af is, is huiswerk) en klaar (is het meetteken telbaar). Elke knop leidt ergens heen en elk scherm is bereikbaar: dat zijn de twee controlevragen uit UX2.3.
Zit een tweetal bij controle 1 of 2 onder de 80%? Dan werk ik eerst met dat tweetal aan de taakkaart en het bewaren als v1. Ik vraag tijdens het rondlopen: "Hoe controleer je dat elke knop ergens heen leidt?"
Havo: minstens vijf schermen, een scherm voor mislukt, de twee controlevragen goed (schermenlijst uit UX2.3), bewaard als v1 (een kopie die niet meer verandert). Vwo: minstens zes schermen, ook een scherm voor mislukt, padcheck.py gedraaid (wie opdracht 7 van UX2.3 niet deed, draait het nu).
Taakkaart: in de laatste twee minuten schrijft elk tweetal de taakkaart: één zin uit het scenario, zonder aanwijzing (onderaan werkblad opdracht 1). Controle 3 toetst die zin.
Ik loop eerst langs de tweetallen die in UX2.3 niet af waren. Mijlpaal 3 teken ik af zodra een tweetal klaar is: ze tikken de hele taak voor mij. Dat kost ongeveer een halve minuut per tweetal.
Achteraan op het werkblad staan hints: lees er één tegelijk. Wie klaar is, kijkt of het meetteken uit UX2.2 telbaar is in het prototype.
Valt het tegen, dan geldt: wie na 8 minuten nog geen vijf schermen heeft, test met wat er is (minstens de route van de taak) en maakt versie 1 thuis af.
-->

---
clicks: 1
---

# Bibliotheek-app: welke taak geef je?

<Keuze :opties="['Zoek de knop Verlengen en tik erop', 'Test of mijn app mooi is', 'Je boek moet morgen terug en is nog niet uit. Regel dat', 'Tik op Mijn boeken, dan op Verlengen']" :goed="2" />

<!--
CONTROLE 3 (0:27 tot 0:28). Doel 1. Wisbordjes, tegelijk omhoog.
Goed is C: een taak uit een scenario, zonder aanwijzing. Wie A kiest, noemt de knop al. Wie B kiest, vraagt een mening en geen gedrag. Wie D kiest, geeft de weg door het prototype.
Valt het tegen, dan schrijven we de taak uit het scenario van elk tweetal klassikaal opnieuw. Tweetallen die twijfelen, schrijven de taak op hun werkblad en laten mij die lezen.
-->

---

# Test het prototype van het andere tweetal

- Opdracht 2: vier minuten per test, dan wisselen
- De tester kent het prototype niet
- Eén telt tikken, de ander noteert
- Niemand helpt de tester, ook de maker niet

<Timer :minuten="9" />

<!--
PRACTICUM B: TESTEN (0:28 tot 0:37). Werkblad opdracht 2 (testnotitie). Groepen van vier. Ronde 1 (4 minuten): iemand van tweetal 2 test het prototype van tweetal 1; tweetal 1 zwijgt. Eén van tweetal 1 telt de tikken en noteert waar hij zoekt, de ander noteert wat de tester zegt. Na de taak vraagt de notulist: "Hoe voelde dit, van 1 tot 5?" Dan 1 minuut wisselen. Ronde 2 (4 minuten): andersom, met een andere tester uit tweetal 1.
De taak staat op de kaart van de tester (uit het scenario, zonder aanwijzing). Ik zeg: "Doe alsof je dit nog nooit zag."
Ik loop rond en zwijg ook zelf. Ik hoor het als iemand de tester helpt. Mijlpaal 4 (test gedaan: de notitie is ingevuld) teken ik af bij de tweetallen die klaar zijn.
Vwo: een tweede tester doet het thuis of in de pauze (niet in de les; zie het lesplan).
-->

---

# Stuur bij: één wijziging

- Opdracht 3: kies het probleem met de meeste extra tikken
- Opdracht 4: maak één wijziging in een kopie
- Schrijf je verwachting als getal op
- Opdracht 5: vul je logboek in

Vast? Zie de hints. Thuis: wat niet af is. Vwo ook opdracht 6.

<Timer :minuten="8" />

<!--
PRACTICUM C: BIJSTUREN (0:37 tot 0:45). Werkblad opdracht 3 en 4. Ze kijken naar hun eigen notitie: waar zaten de blauwe cirkels? Ze kiezen één probleem (havo: het probleem met de meeste extra tikken; vwo: ook vergelijken met het cijfer van het gevoel, en uitleggen waarom dit probleem eerst), maken een kopie met de naam v2, doen één wijziging, en schrijven de verwachting op: een getal.
Foute aanpak: twee dingen tegelijk veranderen; een verwachting zonder getal; "het wordt beter". Ik vraag: "Welk getal verwacht je bij de volgende test?"
Mijlpaal 4 en 5 teken ik af. Wat niet af is, is huiswerk van 10 minuten (versie 2 afmaken en eventueel een korte hertest met een nieuwe tester).
-->

---

# Exit-ticket

1. Waarom zwijg je als de tester vastloopt?
2. Een test: 7 tikken, 3 nodig. Wat is het meetteken?
3. Probleem A kost 1 extra tik, B kost er 3. Wat eerst?
4. Wat verander je in versie 2, en wat verwacht je?

Achterkant: wat snap je nog niet?

<!--
AFSLUITING (0:45 tot 0:49). Briefje met naam, inleveren bij de deur. Vraag 1 toetst doel 1 (dan zie je waar hij zoekt; helpen verbergt het probleem). Vraag 2 toetst doel 1 (4 extra tikken; het verschil tussen het aantal tikken en het aantal nodige tikken). Vraag 3 toetst doel 2 (kies het probleem met de meeste extra tikken: B). Vraag 4 toetst doel 2 en 3 (één wijziging en een verwachting in een getal, voor de test).
Na de les noteer ik per antwoord het percentage (goed … %, fout … %). Noemen meer dan een kwart geen getal, dan begin ik UX2.5 met slide 8 van deze les.
-->

---

# Volgende les: de eindopdracht

<PlanningUX2 :nu="4" />

<!--
VOORUITBLIK (0:49 tot 0:50). Volgende les is UX2.5: de eindopdracht, met een verantwoording die je zelf schrijft. Je levert dan je dossier in (reis, schermenlijst, versie 1 en 2, testnotitie) en je schrijft per ontwerpkeuze: wat, voor wie, welk effect en welk bewijs. Dat is mijlpaal 6, en daar hoort een cijfer bij.
Neem je bestanden en je werkblad mee. Wie mijlpaal 3, 4 of 5 nog niet had, laat het aan het begin zien.
-->
