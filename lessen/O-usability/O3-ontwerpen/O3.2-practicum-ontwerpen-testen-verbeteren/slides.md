---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "O3.2 Practicum: een interface ontwerpen, testen en verbeteren"
info: Informatica havo/vwo, keuzethema O Usability, subdomein O3 Ontwerp.
layout: cover
---

# Ontwerpen, testen, verbeteren

Snapt iemand anders jouw ontwerp?

<!--
Les O3.2, een practicumles. Vorige les: O3.1 Schetsen en prototypes maken. Volgende les: O3.3 Eindopdracht.
Klaarleggen: werkblad O3.2 (één per leerling, het dossier), papier en stiften, kaartjes voor de schermen, wisbordjes, briefjes voor het exit-ticket. Een computer met `prototype.py` en `klikbaar.html` (uit deze map) voor wie een klikbaar prototype wil; papier is de standaard.
Groepen van vier: twee tweetallen die elkaar testen. Bij een oneven aantal tweetallen speel ik zelf tester of maak ik één groep van zes (zie lesplan).
De apps in dit practicum zijn Studieplek, Broodkar, Roosterbord en Fietsklik.
-->

---
clicks: 1
---

# De tester tikt op iets zonder scherm. Wat doe je?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Zeggen dat die knop nog niet werkt', 'Niets laten gebeuren, opschrijven wat hij verwachtte', 'Hem helpen', 'Snel een scherm tekenen']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit O3.1: computer spelen.
Iedereen schrijft op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B. Wie A kiest, legt uit en bederft de test. Wie C kiest, merkt nooit dat de knop niet te vinden is. Wie D verandert het prototype tijdens de test.
Vervolgvraag: "Wat is het verschil tussen een tik zonder scherm en een tester die vastloopt?" (zonder scherm: het prototype is onaf; vastlopen: het ontwerp is onduidelijk). Beide zijn waarnemingen.
Tweede vraag mondeling, uit O2.1 (een eerdere unit): "Waarom laat je een tester hardop denken?" (zodat je hoort wat hij verwacht en waar hij twijfelt). Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Brug: "Vandaag doen jullie het hele rondje: ontwerpen, testen en verbeteren, in vijftig minuten."
-->

---
clicks: 4
---

# Welke ontwerpkeuze gaat het eerst mis?

<Proef />

<!--
ONTDEKKEN (0:03 tot 0:06). Studieplek is een app waarmee je een plek voor een uur in de mediatheek boekt. Het scherm heeft drie ontwerpkeuzes: A een kleine knop in de hoek, B een menu met negen gelijke links, C een lichtgrijze datum.
Vóór de eerste klik schrijft de klas A, B of C op het wisbordje, met één modelwoord als reden (Fitts, Hick, contrast, kleur, geheugen). Ik tel de verdeling op het bord.
Klik 1, 2, 3: de uitslag van een test met vier testers, per keuze met de ernst. Na elke klik vraag ik: "Wie had dit verwacht?" Handen omhoog.
Klik 4: "Wie een verwachting had, kon zien of die klopte. Maar niemand had hem opgeschreven. Dan kan iedereen achteraf zeggen dat hij het wist." Dat is het idee van vandaag: de verwachting staat vóór de test op papier.
De klas let op wie een verwachting had en of daar een getal bij hoorde. Na klik 4 verklaart een leerling waarom niemand kon zien wie gelijk had.
Deze uitslag bewijst niet dat Fitts klopt; hij laat zien hoe je een verwachting toetst.
Nieuw geval om af te sluiten: "Een klasgenoot zegt: mijn menu is beter geworden. Wat vraag je hem?" Beter bij welke taak, bij hoeveel testers, welk getal.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Vooraf opschrijven wat je verwacht
- Je ontwerp testen zonder te helpen
- Je ontwerp verbeteren na de test

</Stagger>

<!--
DOELEN (0:06 tot 0:07). Eén klik per doel. Per doel staan het werkwoord en het criterium (hoe je het laat zien) op de slide.
Waarom dit ertoe doet: een ontwerper die niet test, ontwerpt voor zichzelf; een ontwerper die niets verwacht, leert niets van de test. Dit practicum is het hele rondje van eindterm O3 (ontwerpen) met O2 (gebruikersonderzoek) erin, en het levert het materiaal voor de eindopdracht van volgende les.
Doel 1 wordt gecontroleerd op slide 6 en in het exit-ticket, doel 2 op slide 11 en in het exit-ticket, doel 3 op slide 13 en in het exit-ticket.
-->

---
clicks: 3
---

# Een ontwerpkeuze krijgt een model en een verwachting

<Keuzeregel keuze="De knop Boek is groot en staat onderaan." model="Fitts: groot en dichtbij raak je sneller." verwachting="2 van 2 testers tikken Boek de eerste keer goed." slecht="Gebruikers vinden het scherm fijn." />

<!--
UITLEG en VOORDOEN (0:07 tot 0:10). Eén nieuw idee: een ontwerpkeuze heeft drie delen: wat je koos, welk model uit O1.1 tot en met O1.4 erbij past, en een verwachting die een test kan weerleggen.
Klik 0: "Mijn keuze, bij Studieplek: de knop Boek wordt groot en komt onderaan."
Klik 1: "Het model: Fitts uit O1.3. Groot en dichtbij raak je sneller."
Klik 2: "Mijn verwachting: twee van twee testers tikken Boek de eerste keer goed. Dat kan een test laten zien of niet. Als een tester ernaast tikt, klopt mijn verwachting niet en weet ik wat ik moet veranderen."
Klik 3: "Een verwachting als 'Gebruikers vinden het fijn' kan een test nooit weerleggen. Zo'n zin helpt niemand."
Verbinding: ik zeg hardop dat het model uit O1.3 de reden van de keuze is en dat de verwachting hoort bij de test die ze daarna doen: van model naar ontwerp naar test.
Wij doen: "De datum staat in donkergrijs, niet in lichtgrijs. Welk model, welke verwachting?" Kleur en contrast; "2 van 2 testers lezen de datum zonder te vragen".
Wat er niet bij komt: nieuwe modellen. De klas gebruikt de modellen uit O3.1; ze staan ook achter op het werkblad.
-->

---
clicks: 1
---

# Welke verwachting kan een test weerleggen?

App Broodkar: een broodje bestellen.

<Keuze :opties="['Gebruikers bestellen graag', 'Bestellen gaat handig', '2 van 2 testers bestellen binnen 30 seconden', 'De bestelknop is mooi']" :goed="2" />

<!--
CONTROLE 1 (0:09 tot 0:10; binnen de tijd van het voordoen, dat dus 2 minuten duurt). Doel 1. Wisbordjes, tegelijk omhoog.
Goed is C: een aantal, een taak, een grens. Wie A, B of D kiest, schrijft een mening of een gevoel op: dat kan een test niet weerleggen. Ik vraag: "Welk getal kun je tellen?"
Valt het tegen, dan bouwen we de drie zinnen op het bord om tot een telbare verwachting en gaat de klas daarna pas het practicum in.
CONTROLE 1b (mondeling, wisbordjes ja of nee): "Je kiest een lichtgrijze datum omdat je dat mooi vindt. Is dat een ontwerpkeuze in deze les?" Goed: nee, er is geen model en geen verwachting.
Vervolgvraag: "Schrijf een verwachting bij: de knop Bestel is twee keer zo breed." Voorbeeld: "Beide testers raken Bestel in één keer."
-->

---

# Vier mijlpalen in vijftig minuten

<Planning />

<!--
PLANNING (0:10 tot 0:11, een halve minuut per slide voor 8 en 9). Ik loop de tijdlijn af. Mijlpaal 1: ontwerp v1 klaar, ik kijk mee en teken af terwijl jullie testen. Mijlpaal 2: twee tests gedaan, de testers tekenen het notulistblad. Mijlpaal 3: de verbeterlijst, ik teken af met één vraag aan beide leerlingen. Mijlpaal 4: versie 2 in het dossier; wat nog niet af is, maak je thuis af en ik teken het begin van O3.3 af.
Wie sneller is, gaat door met het volgende blok; wie achterloopt, laat ik niet hangen: hij zegt het me bij mijlpaal 1.
Het dossier is het werkblad. Wat telt voor je cijfer, staat op de volgende slide en in het lesplan van O3.3.
CONTROLE 1c (mondeling, wisbordjes ja of nee): "Is het cijfer dat je aan het eind krijgt een mijlpaal?" Goed: nee, een mijlpaal is een moment tijdens het werk waarop je laat zien wat er ligt. Nieuw geval om af te sluiten: "Jullie testers hebben het notulistblad getekend, maar de matrix is nog leeg. Welke mijlpalen zijn gehaald?" Mijlpaal 1 en 2.
-->

---

# Kies jouw opdracht

- Studieplek: een plek boeken, met één hand
- Broodkar: een broodje bestellen, in haast
- Roosterbord: uitval zien, buiten in de zon
- Fietsklik: een stalling vinden, met handschoenen

<!--
OPDRACHT (0:11, een halve minuut). Vier opdrachten met elk één taak en één beperking. De beperking is de reden voor ontwerpkeuzes met een model: één hand en duim is Fitts, haast is Hick en werkgeheugen, zon is contrast, handschoenen zijn grote doelen.
Een eigen idee mag, als het één taak heeft voor een echte gebruiker in school en ik het eerst goedkeur; ik geef het antwoord vóór ze beginnen met tekenen.
Tweetallen kiezen samen; een tweetal mag dezelfde opdracht als een ander tweetal in de groep kiezen. Drietallen sta ik niet toe: de derde kijkt dan toe.
Werkblad: de volledige opdrachten staan op het werkblad, onder "Kies een opdracht".
-->

---

# Wat telt voor je cijfer?

- Prototype en test maak je samen
- Volgende les leg je alleen uit waarom
- Gebruik je hulp? Schrijf dat op

<!--
BEOORDELING (0:11, een halve minuut). Ik zeg vier dingen. (1) Het prototype en de test zijn voor jullie samen, in O3.3 komt daar een onderbouwing bij die je alleen schrijft: dat is wat het cijfer individueel maakt. (2) Het volledige beoordelingsmodel (acht onderdelen, niveaus en weging) staat in het lesplan van O3.3 en op het werkblad van O3.3. (3) Eigen werk: schetsen, ontwerpkeuzes, notities en verbeterpunten zijn van jullie. Mag je een hulpmiddel gebruiken (bijvoorbeeld AI om een tekst te lezen), dan schrijf je op welk en waarvoor, in het logboek op het werkblad. (4) Als de docent een keuze in jouw ontwerp aanwijst, leg je hem uit.
Mijn keuze over AI-hulp bepaal ik vóór deze les (twee keuzes, zie het lesplan van O3.3) en zeg ik hier.
-->

---

# Maak versie 1 van je prototype

- Vul samen blad 1 in
- Eerst twee minuten zonder hulp
- Vast? Lees een hint, vraag een tweetal
- Klaar? Probeer je taak zelf uit

<Timer :minuten="11" />

<!--
PRACTICUM: ONTWERP V1 (0:12 tot 0:23). Mijlpaal 1. Ik loop rond en luister; ik help niet met tekenen, ik vraag wel: "Wat verwacht je dat je tester doet?" en "Welk model hoort hierbij?".
Ik zeg de zes punten: wat (blad 1: één taak in één zin zonder aanwijzing, minstens vier schermen ook Mislukt, drie keuzes met model en verwachting), hoe (in het tweetal, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst het andere tweetal, dan ik), het werk (ik teken af; wat niet af is, is huiswerk) en klaar (test je eigen taak alvast en schrijf op wat je verandert). Achteraan op het werkblad staan hints per blad.
Papier is de standaard. Wie een klikbaar prototype wil, pakt `klikbaar.html` of `prototype.py` van de map en verandert alleen de teksten; dat kost meer tijd en hoeft niet.
Havo: 4 schermen, 3 keuzes. Vwo: 5 schermen of meer (met Bezig), 4 keuzes, en de ernst van elke verwachting als hij niet klopt (ramp of niet).
Controle in de les: ik teken mijlpaal 1 af terwijl de eerste testronde loopt, en kijk per tweetal naar drie dingen: taak, schermen, verwachtingen.
Wie vóór de tijd klaar is, test zijn eigen taak alvast op zichzelf, en schrijft op wat hij verandert.
-->

---
clicks: 1
---

# Welke taak geef je de tester?

App Fietsklik: een stalling vinden.

<Keuze :opties="['Tik op Vrij om een plek te zien', 'Zoek een vrije plek voor je fiets', 'Test of de knop duidelijk is', 'Zoek de knop onderaan']" :goed="1" />

<!--
CONTROLE 2 (0:23 tot 0:24). Doel 2. Wisbordjes, tegelijk omhoog.
Goed is B: wat de tester wil bereiken, niet hoe. Wie A of D kiest, geeft een aanwijzing waar de knop staat: dan test je alleen of hij tikt waar jij zegt. Wie C kiest, geeft de testvraag aan de tester in plaats van een taak.
Valt het tegen, dan herschrijven we samen de taak van twee tweetallen.
Daarna wijs ik de groepen aan. Ik zeg: "Jullie tweetal heeft een halve minuut voor het opzetten: wie is computer, wie notulist, en de afspraak vooraf boven op blad 2 (wanneer is de taak gelukt, wat is een tik zonder scherm). De testers gaan met hun rug naar het prototype zitten."
-->

---

# Testen: jij speelt de computer

- De computer legt schermen neer en zwijgt
- De notulist schrijft op wat er gebeurt
- De testers denken hardop, één tegelijk
- Daarna wisselen de tweetallen

<Timer :minuten="5" />

<!--
PRACTICUM: TESTEN (0:24 tot 0:34). Mijlpaal 2. Ronde 1 (5 minuten): tweetal A is computer en notulist, tweetal B levert twee testers, een voor een, elk ongeveer twee minuten. De andere tester zit met de rug naar het prototype. Ronde 2 (5 minuten): wisselen.
Timer: ik start hem twee keer, een per ronde. De taak is één zin zonder aanwijzing. De notulist schrijft waarnemingen op het notulistblad (wat de tester deed en zei, wat hij verwachtte), geen oordelen. Een tik zonder scherm noteren ze als waarneming. Aan het eind van elke ronde tekenen de testers het notulistblad.
Tegen de eerste tester zegt de computer eerst de vaste tekst van O2.1: "Ik test het ontwerp, niet jou. Denk hardop. Je mag stoppen wanneer je wilt." Daarna zwijgt hij.
Ik loop rond, zwijg ook en grijp alleen in als iemand uitlegt of helpt.
Mijlpaal 1: ik kijk tijdens ronde 1 en 2 mee en teken af.
-->

---
clicks: 1
---

# Welk probleem pak je als eerste aan?

P: ernst 3, twee testers. Q: ernst 1, één tester.

<Keuze :opties="['Q, want dat is makkelijk', 'Ze zijn even belangrijk', 'Geen van beide: te weinig testers', 'P']" :goed="3" />

<!--
CONTROLE 3 (0:34 tot 0:35). Doel 3. Wisbordjes, tegelijk omhoog.
Goed is D: ernst keer testers is voor P 3 keer 2 is 6, en voor Q 1 keer 1 is 1. Wie A kiest, kiest wat makkelijk is (dat kan een tweede reden zijn, niet de eerste). Wie B kiest, rekent niet. Wie C kiest, gebruikt "te weinig testers" als reden om niets te doen: met twee testers beweer je niet dat het altijd gebeurt, je zegt wat je zag.
Valt het tegen, dan laat ik O2.3, slide 9 tot en met 12 nog een keer zien (score en ramp).
-->

---

# Van notities naar volgorde

- Zet de notities in een matrix
- Geef elk probleem een ernst
- Reken de score uit
- Een ramp gaat altijd mee

<Timer :minuten="4" />

<!--
PRACTICUM: ORDENEN (0:35 tot 0:39). Dit is O2.3 in het klein. Per tweetal: de matrix met twee kolommen (tester 1 en tester 2), de ernst, de score en de volgorde. Werkblad, "Verbeterblad". De matrix heeft maar twee testers: schrijf "2 van 2" en geen percentage.
Ik loop rond, begin bij de tweetallen die bij controle 3 twijfelden.
-->

---

# Schrijf verbeterpunten en teken versie 2

Havo: twee verbeterpunten. Vwo: drie. Teken daarna versie 2.

Niet af? Maak blad 1 tot en met 3 thuis.

<Timer :minuten="7" />

<!--
PRACTICUM: VERBETEREN (0:39 tot 0:46). Mijlpaal 3 en 4. Eerst de verbeterpunten in drie delen (probleem met bewijs, verandering, controle) in 5 minuten, daarna 2 minuten om één verandering in versie 2 te zetten (teken het scherm opnieuw of pas het klikbare prototype aan).
Mijlpaal 3: ik loop rond, teken af en stel één vraag per leerling: "Waarom staat dit probleem bovenaan?" of "Hoe weet je dat je verbetering werkt?". Een tweetal kost ongeveer een minuut. Ik haal dus niet alle tweetallen; wat ik niet haal, doe ik tijdens het schrijven in O3.3. Dat staat in het lesplan van O3.3.
Wat niet af is, is huiswerk: het dossier maken ze thuis af, ongeveer 15 tot 20 minuten (zie het lesplan), en ze nemen het mee naar O3.3.
-->

---

# Exit-ticket

X: ernst 3, bij 2 van 2 testers. Y: ernst 4, bij 1 van 2.

1. Negen links worden er drie. Welk model, welke verwachting?
2. Een tester zegt: raar. Wat schrijf je op?
3. Wat doe je met X en met Y?
4. Wat snap je nog niet?

<!--
AFSLUITING (0:46 tot 0:50). Briefje met naam, inleveren bij de deur. Maximaal vier minuten.
Vraag 1 toetst doel 1: Hick (minder keuzes, sneller kiezen), verwachting met een aantal ("beide testers vinden Boek zonder te zoeken"). Vraag 2 toetst doel 2: wat hij deed en zei, wat hij verwachtte; geen oordeel. Vraag 3 toetst doel 3: score X is 3 keer 2 is 6, Y is 4 keer 1 is 4; beide gaan mee, X staat bovenaan en Y gaat mee omdat het een ramp is.
Vooruitblik: "Volgende les maak je het dossier af en schrijf je zelf op waarom jouw ontwerpkeuzes werken. Neem je dossier mee. Terwijl jullie schrijven, teken ik de mijlpalen af die ik nog niet heb gezien."
Na de les noteer ik per vraag het percentage goed en fout. Schrijft meer dan een kwart bij vraag 1 een mening in plaats van een telbare verwachting, dan begin ik O3.3 met slide 5 en 6 van deze les (3 minuten; in O3.3 vervalt dan slide 8).
-->
