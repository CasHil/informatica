---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "P.10 Eindproject 10: testen met echte gebruikers"
info: Informatica havo/vwo, eindproject kern (P).
layout: cover
---

# Eindproject 10: testen met echte gebruikers

Wat doet een ander met jouw product?

<!--
Les P.10. Vorige les: P.9 Afmaken en opruimen. Volgende les: P.11 Eindproject 11: presenteren en opleveren.
Klaarleggen: wisbordjes en stiften, werkblad P.10 (één per leerling, drie per groep op papier voor de notulist), exit-tickets, de groepslijst met per groep wie de testers zijn. De testers zijn er of komen straks; zie het lesplan voor plan B.
De beoordeling van het eindproject staat in P.1 (Beoordeling eindproject). Deze les levert het testrapport.
-->

---
clicks: 1
---

# Welk probleem krijgt ernst 4, de zwaarste?

<Keuze :opties="['Het lettertype wisselt per scherm', 'Elke leerling wacht acht seconden', 'Eén tik wist je account, zonder terug', 'Terug heet ergens Vorige']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit F1.3: de ernstschaal 1 tot 4 (cosmetisch, klein, groot, ramp).
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: C. Wie B kiest, telt het aantal mensen mee in plaats van hoe erg het is (vaak is niet hetzelfde als erg).
Tweede vraag, mondeling, uit D1.25: "Je vindt vijf minuten voor het inleveren een fout en je kunt hem niet meer herstellen. Wat doe je?" (opschrijven als bekend gebrek). Ik kies de leerling met een naamstokje en wacht minstens drie seconden.
Brug: "Vandaag zoeken jullie problemen niet zelf, maar bij een ander. Dan weten we pas wat er echt gebeurt."
-->

---

# Daan zegt: dit snapt iedereen

Daan maakte Kluslijst, een programma voor klussen thuis. Ria, een moeder, probeert het.

Hoeveel problemen komt ze tegen? Schrijf een getal op.

<!--
ONTDEKKEN (0:03 tot 0:05). Daan en Yara hebben Kluslijst gemaakt, een Python-programma voor een gezin: klussen per dag op een lijst, afvinken, bekijken.
Daan heeft het zelf tien keer gebruikt: "dit snapt iedereen".
Eerst voorspellen: iedereen schrijft een getal op het wisbordje, omhoog. Ik schrijf de getallen op het bord (meestal 0 tot 2).
Dan de opdracht: werkblad opdracht 1, noteer elk moment waarop Ria vastloopt, aarzelt of iets zegt wat Daan niet verwachtte.
Ik zeg nog niets over hardop denken of testen.
-->

---
clicks: 10
---

# Ria doet twee taken. Daan zwijgt.

<Testrun />

<!--
ONTDEKKEN (0:05 tot 0:10). Eén klik per stap. Ik lees Ria's zinnen voor, de klas noteert op het werkblad (opdracht 1).
Klik 1 tot en met 9: Ria's taak, de aarzeling, de foutmelding, Daan die niets zegt. Ik laat bij elke klik even stilte en kijk of iedereen schrijft.
Klik 8 en 9: "Vond je het duidelijk?" "Ja hoor, ging prima." Ik laat dit even hangen. Ik vraag: "Klopt dat?"
De klas let op wat Ria zegt tegenover wat ze doet. Na klik 10 legt een leerling uit waarom die twee niet kloppen.
Klik 10: de vijf momenten staan onder elkaar. Wie had er vijf? Handen. Het getal van het begin: Daan verwachtte nul.
Vragen die helpen: "Wat zei Ria, en wat deed ze?" "Wat zou Daan hebben gehoord als hij haar had gevraagd of het duidelijk was?"
-->

---
layout: statement
build: words
---

# <Marker>Kijken</Marker>, niet vragen

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin, die een leerling zegt: wat een gebruiker na afloop zegt, klopt niet met wat je ziet. Dat is een gebruikerstest.
Nu krijgt het een naam en komen de drie regels.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een test doen en daarbij zwijgen
- Van wat je zag een probleem maken
- Kiezen welke problemen je eerst oplost

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen pas na de ontdekking.
Doel 1: taken geven, hardop laten denken, zwijgen en noteren wat je ziet. Doel 2: drie delen, vuistregel en ernst. Doel 3: ordenen op ernst, kiezen binnen de tijd, de rest opschrijven als bekend gebrek.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: jullie product is bijna af. Wie nu pas ontdekt wat een echte gebruiker doet, kan nog iets verbeteren. Na P.11 is het te laat.
-->

---
clicks: 3
---

# Een test heeft drie regels

<Stagger :at="1">

1. Geef een taak, geen aanwijzing
2. Laat de tester hardop denken
3. Zwijg en schrijf op wat je ziet

</Stagger>

Wat je zo opschrijft, heet een waarneming.

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: de opzet van de test. Bij elke regel een voorbeeld uit Kluslijst.
1. "Zet de klus was ophangen op donderdag" is een taak. "Druk op t" is een aanwijzing. Een taak zegt wat de tester wil bereiken, niet hoe.
2. "Zeg wat je ziet, wat je denkt en wat je verwacht." Voorbeeld van Ria: "Maandag is één, denk ik." Zonder dit weet je niet waarom iemand iets doet.
3. Je mag niets uitleggen, ook niet als het pijn doet. Valt de tester stil, dan vraag je alleen: "Wat denk je nu?"
Wat er niet bij komt: statistiek, filmen, een uitgebreid testplan. Per tester twee taken van elk twee minuten.
-->

---
clicks: 1
---

# Ria hangt vast bij de dag. Wat doe jij?

<Keuze :opties="['Zeggen: typ een getal van 1 tot 7', 'Vragen wat ze denkt, en wachten', 'Uitleggen dat maandag 1 is', 'Zeggen dat het programma dit fout doet']" :goed="1" />

<!--
CONTROLE 1 (0:14 tot 0:16). Wisbordjes, tegelijk omhoog.
Goed: B. Je helpt niet en je legt niets uit. Je vraagt alleen wat ze denkt en je schrijft op wat ze doet.
Wie A of C kiest, helpt: dan weet je niet meer of de tester het zelf had gevonden. Vraag: "Wat leer je dan nog?"
Wie D kiest, geeft een oordeel in plaats van een vraag: de tester weet dan nog niet wat hij zelf zou doen.
Heeft minder dan 80% het goed, geef dan nog een situatie ("Ria klikt drie keer op de verkeerde knop"). Ik doe het voor: "Ik zeg: wat verwachtte je dat er gebeurde?"
-->

---
clicks: 6
---

# Van waarneming naar probleem

<Notitie />

<!--
VOORDOEN (0:16 tot 0:19). Eén klik per denkstap. Ik denk hardop en de klas zegt de volgende vraag mee.
Vóór de eerste klik zeg ik: "Dit is wat de notulist opschreef. Het is een waarneming: wat ik zag en hoorde. Er staat geen oordeel in."
Klik 1: "Wat deed ze? Ze wachtte tien seconden en typte 4. Dat is zichtbaar."
Klik 2: "Wat verwachtte ze? Dat zeg ik niet uit mijn hoofd. Ze zei het niet letterlijk. Ik leid het af uit haar vraag of de week op zondag begint: ze verwacht niet te hoeven raden."
Klik 3: "Wat gebeurde er? Het programma vroeg een getal en zei niet welke dag 1 is. Dat zijn de drie delen van F1.1."
Klik 4: "Welke vuistregel? Een getal in plaats van een dag: de taal van de gebruiker wordt niet gesproken. Regel 2."
Klik 5: "Ernst. Hoe vaak? Elke keer dat iemand een klus toevoegt. Hoe erg? Je twijfelt en kunt een verkeerde dag kiezen. Te omzeilen? Je kunt het niet goed controleren, want de lijst toont ook een getal. Ik geef een 2."
Klik 6: "Verbetering: vraag naar ma, di, wo en toon de naam. Het lost het probleem zelf op."
Ik zeg erbij: de notulist schrijft op wat hij ziet. Het probleem in drie delen maken we daarna, met de vuistregelkaart erbij.
-->

---
clicks: 1
---

# Welke notitie is een waarneming?

<Keuze :opties="['Ria vindt de dag-vraag onduidelijk', 'Het menu is te druk', 'Ria is niet handig met computers', 'Ria wacht tien seconden en typt 4']" :goed="3" />

<!--
CONTROLE 2 (0:19 tot 0:20). Wisbordjes, tegelijk omhoog.
Goed: D. Een waarneming is te zien of te horen. A is een oordeel (jij bedenkt wat zij vindt), B is een mening over het product, C is een oordeel over de tester.
Wie A kiest, schrijft op wat hij denkt dat de tester denkt. Ik zeg: "Wat zag je? Wat zei ze?"
Wie C kiest, schrijft over de tester, en dat doen we nooit. Snapt iemand het niet, dan is dat een uitkomst van de test.
Heeft minder dan 80% het goed, dan zet ik nog drie notities op het bord: waarneming of oordeel?
-->

---
clicks: 1
---

# Ria typt tekst bij Nummer en het programma stopt. Ernst?

<Keuze :opties="['1 Cosmetisch', '2 Klein', '3 Groot', '4 Ramp']" :goed="2" />

<!--
CONTROLE 3 (0:20 tot 0:21). Wisbordjes, tegelijk omhoog. De drie vragen van F1.3 erbij.
Hoe vaak? Elke tester die tekst typt, dus vaak. Hoe erg? Het programma stopt en de lijst is weg. Te omzeilen? Nee, alleen opnieuw beginnen.
Goed: C (3, groot). Schade, maar niet blijvend.
Wie D kiest, vindt de foutmelding eng (Ria dacht dat ze iets kapot had gemaakt); een ramp is het niet. Een 4 is voor schade die je niet kunt herstellen.
Wie A of B kiest, telt alleen hoe vaak. Dan ga ik terug naar de slide Notitie: "Vaak is niet hetzelfde als erg."
-->

---

# Maak van twee notities een probleem

Opdracht 2. Notitie A samen, notitie B alleen.

<Timer :minuten="3" />

<!--
BEGELEIDE INOEFENING (0:21 tot 0:24). Wij doen: notitie A samen op het bord (de drie delen, regel 5 of 9, ernst). Jij doet: notitie B alleen.
Notitie A: Ria typt 7 bij "Nummer" terwijl er maar twee klussen zijn en het programma stopt met een IndexError. Notitie B: Ria vinkt klus 1 af, het scherm blijft leeg, ze zegt "Is het gelukt? Ik zie niets." Bij B is de ernst een bonus als de tijd om is.
Ik loop rond en kijk of er een oordeel in de notitie staat in plaats van een waarneming.
Ik ga pas verder als controle 2 en 3 goed gingen. Wie onder de balk zit, doet notitie A met mij.
-->

---

# Wie doet wat?

- Gespreksleider: leest de taak, zwijgt
- Notulist: schrijft op wat hij ziet
- Maker: zet het product klaar, zwijgt

Maak met je groep opdracht 3a, b en c.

<!--
OVERGANG (0:24 tot 0:26). Werkblad opdracht 3a tot en met c. Eerst taak 2 kiezen: taak 1 is de hoofdtaak van de opdrachtkaart uit P.7, taak 2 een andere moet-eis uit P.2, in één zin zonder de naam van een knop. Een groep van vier heeft een tweede notulist die de tijd bewaakt.
De tester krijgt een taak op papier (werkblad). De gespreksleider zegt: "Denk hardop. Ik help niet. Er is geen goed of fout, ik wil zien wat jij doet."
De groep vraagt de tester om toestemming, schrijft geen naam op (tester 1, tester 2) en filmt niet zonder toestemming. Een tester onder de 16 doet alleen mee als er toestemming van thuis is.
Het product staat klaar, de tester zit achter het scherm. Wie niet rolvast is, wisselt bij tester 2.
-->

---

# Twee tests, vijf minuten per tester

- Wat: opdracht 3d en 3e
- Hoe: in je groep, vaste rollen
- Hulp: eerst je groep, dan ik
- Klaar: waarnemingen nalopen

<Timer :minuten="12" />

<!--
PRACTICUM, DE TEST (0:26 tot 0:38). Ik zeg de zes punten: wat (opdracht 3, en daarna opdracht 4), hoe (in de groep met de rollen, de eerste twee minuten help ik niet), hoe lang (de timer), hulp (groepslid, dan ik), het werk (de bladen blijven bij de groep, de rest is huiswerk) en klaar (opdracht 5 voor vwo, of de derde test inplannen). Werkblad opdracht 3. Ik start de timer. Tester 1: vijf minuten. Wisselen: één minuut. Tester 2: vijf minuten. Daarna één minuut de waarnemingen nalopen.
Per tester twee taken: taak 1 uit de opdrachtkaart van P.7, taak 2 uit de eisenlijst (P.2). Na de taken twee vragen: "Wat was het lastigste?" "Wat zou je missen?"
Ik loop langs de groepen: zwijgt de gespreksleider? Staan er waarnemingen of oordelen op het blad? Is de tester een echte gebruiker?
Een groep zonder tester: plan B uit het lesplan (een klasgenoot uit een andere groep die de doelgroep zo goed mogelijk benadert; dat zeg je in het rapport).
Een derde test is huiswerk.
-->

---
clicks: 2
---

# Welke problemen los je op?

<Sorteer />

<!--
UITLEG stap 3 (0:38 tot 0:40). Eén nieuw idee: kiezen. Je kunt niet alles oplossen.
De klas voorspelt de volgorde en let op ernst en aantal testers. Een leerling legt uit waarom D boven B staat.
Klik 0: vijf problemen uit de test van Ria en twee anderen, in de volgorde van vinden. Per probleem: hoeveel testers, ernst, minuten om het te herstellen.
Klik 1: sorteer eerst op ernst, daarna op het aantal testers. Probleem D (één tester, ernst 3) staat boven B (drie testers, ernst 2): één tester kan veel verliezen.
Klik 2: de groep heeft 25 minuten. Van boven af: 15 plus 5 plus 5. Wat niet past, gaat op de lijst met bekende gebreken, zoals in D1.25.
Wat er niet bij komt: een formule voor prioriteit, kosten en baten.
-->

---
clicks: 1
---

# Welk probleem los je eerst op?

X: drie testers, ernst 1. Y: één tester, ernst 3.

<Keuze :opties="['Y, want de ernst gaat voor', 'X, want alle testers zagen het', 'Allebei even snel', 'Geen van beide']" :goed="0" />

<!--
CONTROLE 4 (0:40 tot 0:41). Wisbordjes, tegelijk omhoog.
Goed: A. Ernst gaat voor, het aantal testers is de tweede sleutel. Y is bijvoorbeeld: de lijst is weg na afsluiten.
Wie B kiest, telt het aantal mensen mee als ernst: "vaak is niet hetzelfde als erg". Dan ga ik terug naar slide Sorteer, klik 1.
Heeft minder dan 80% het goed, dan ga ik terug naar slide Sorteer, klik 1.
Wie D kiest, vindt één tester te weinig. Zeg: "Met drie testers vind je ongeveer twee van de drie problemen; wat één tester ziet, mag je dus niet wegwuiven." Vwo rekent dit uit in werkblad opdracht 5.
-->

---

# Sorteer nu en kies met je groep

- Zet alle problemen op één lijst
- Geef elk een ernst en een tijd
- Kies wat in 25 minuten past
- De rest is een bekend gebrek

Opdracht 4. Thuis: oplossen en afmaken. Vwo ook 5.

<Timer :minuten="5" />

<!--
PRACTICUM, ORDENEN (0:41 tot 0:46). Begin pas als controle 4 goed ging. Hulp: eerst een groepslid, dan ik; het rapport blijft bij de groep. Ik vraag "Hoe controleer je dat de ernst klopt?".
De groep maakt één lijst van beide testers, werkblad opdracht 4. Elk probleem: drie delen, regel, ernst, aantal testers, minuten. Het oplossen zelf is huiswerk.
Stap voor stap: twee minuten waarin ieder één waarneming uitwerkt, de ergste eerst (de rest thuis), twee minuten sorteren en de tijd schatten, één minuut kiezen binnen 25 minuten werk; de rest wordt bekend gebrek.
Als vwo-leerlingen klaar zijn, gaan ze verder met opdracht 5.
-->

---

# Wat neem je mee uit deze les?

1. Wat doe je als de tester vastloopt?
2. Maak van "Ria typt donderdag bij Dag en het programma stopt" een probleem
3. Eén tester zag ernst 3, twee zagen ernst 2. Wat eerst, waarom?

<!--
EXIT-TICKET (0:46 tot 0:50). Na de les noteer ik per antwoord het percentage. Iedereen werkt alleen, op een briefje met naam, en levert het in bij de deur.
Vraag 1 (doel 1): niets uitleggen, vragen wat hij denkt, opschrijven wat hij doet. Vraag 2 (doel 2): drie delen, regel 2, 5 of 9, ernst 3 (programma stopt, lijst weg). Vraag 3 (doel 3): ernst 3, want de ernst gaat voor het aantal testers; wie "ernst 2, want twee testers" zegt, is er nog niet.
De bladen blijven bij de groep. Ik krijg het testrapport bij P.11, als bestand in de repository, met foto's van de notulistbladen.
Hebben minder dan 80% vraag 2 goed, dan begin ik P.11 met één voorbeeld van een waarneming die een probleem wordt.
-->

---
layout: end
---

# Hoe laat je dit aan anderen zien?

Volgende les: presenteren en opleveren

<!--
AFSLUITING (0:49). Vooruitblik op P.11. Huiswerk: de gekozen problemen oplossen (het product blijft bevroren, dus geen nieuwe functies), alle tests uit het testbestand opnieuw uitvoeren, en zo mogelijk een derde test. In P.11 laten jullie de gebruiker en de klas zien wat jullie gemaakt hebben en wat jullie door de tests hebben veranderd.
-->
