---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "L1.4 Drukte op het netwerk"
info: Informatica havo/vwo, keuzethema L Netwerken, subdomein L1 Netwerkcommunicatie.
layout: cover
---

# Drukte op het netwerk

Wat doet een router als er te veel binnenkomt?

<!--
Les L1.4. Vorige les: L1.3 Wat als een pakketje zoekraakt?. Volgende les: L2.1 IP-adressen en routes.
Klaarleggen: wisbordjes en stiften, werkblad L1.4 (één per leerling), exit-tickets.
Uit L1.3 gebruik ik bevestiging, time-out en opnieuw sturen; uit L1.1 dat een protocol een afspraak is over formaat en volgorde. Het woord "venster" komt niet voor: ik zeg "hoeveel pakketjes de afzender per ronde stuurt".
-->

---
clicks: 1
---

# De time-out is om. Wat doet de zender?

De zender wacht op de bevestiging van stuk 4.

<Keuze :opties="['Alle stukken opnieuw sturen', 'Stuk 4 opnieuw sturen', 'Stoppen met sturen', 'Blijven wachten']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit L1.3 (bevestiging, time-out, opnieuw sturen). Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog, daarna klik ik.
Goed: B. De zender weet alleen dat stuk 4 niet bevestigd is. Of het stuk kwijt is of de bevestiging, weet hij niet. Hij stuurt dus stuk 4 opnieuw.
Wie A kiest, denkt dat verlies het hele bericht ongeldig maakt.
Wie C kiest, vindt een gat niet erg: een foto met een gat is kapot, het stuk is wel nodig.
Wie D kiest, ziet de time-out niet als het moment om iets te doen.
Tweede ophaalvraag, mondeling, uit het dagelijks leven: "Er staan drie pakketjes in een wachtrij: A, B en C, in die volgorde. Welk pakketje gaat er als eerste uit?" Wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: A, de wachtrij werkt eerste erin, eerste eruit. Wie C zegt, draait de volgorde om. Ik gebruik dit straks bij de rij in de router.
Ik koppel door: "Zo'n herstel kost een stuk extra. Aan het eind van de vorige les vroegen we: wat als er heel veel kwijtraken, omdat het druk is? Dat gaan jullie zelf uitzoeken."
Heeft minder dan 80% het goed, dan ga ik één minuut terug naar L1.3 slide 8, het herstel van één kwijt stuk.
-->

---
layout: statement
build: lines
clicks: 1
---

# Drie afzenders, één router die er twee doorgeeft

Elk stuurt per tik één pakketje. De rij heeft zes plekken. Hoe vol is de rij na zes tikken?

<!--
ONTDEKKEN (0:03 tot 0:05). Ik teken router en rij op het bord: links drie pijlen erin, rechts twee eruit. Een tik is een heel klein tijdstapje (in dit model denken we aan ongeveer 10 milliseconden).
Regel van het model, hardop: "Eerst komen de pakketjes binnen. Wat niet in de rij past, valt weg. Daarna stuurt de router er twee door."
Opdracht in tweetallen, 2 minuten, op het wisbordje: "Hoeveel pakketjes staan er na 6 tikken in de rij? Gaat er iets verloren? Wanneer?"
Ik verklap niets. Ik loop rond en noteer twee voorspellingen die verschillen: die vergelijk ik straks met de uitkomst.
-->

---
clicks: 8
---

# Wat gebeurt er met de rij?

<Wachtrij :aankomsten="[3, 3, 3, 3, 3, 3, 3, 3]" :snelheid="2" :buffer="6" />

<!--
ONTDEKKEN (0:05 tot 0:08). Eén klik is één tik. Ik zeg niets voordat de klas het zelf ziet. Bij elke klik vraag ik eerst: "Wat is de rij na deze tik?"
Klik 1 tot 3: de rij groeit, er gaat nog niets verloren. Vóór klik 4 vraag ik: "Past het nog?" (rij 3 plus 3 is 6: precies vol). Vóór klik 5: "Nu komen er 3 bij en er is plek voor 2." Het blauwe blokje is het pakketje dat wegvalt.
Na klik 8: "Wat merk je als je zelf op dit netwerk zit?" (trager, soms kwijt). De klas let op wanneer de rij vol is en wat er dan gebeurt. Een leerling verklaart in eigen woorden wat er gebeurde. Ik vergelijk het met de voorspellingen van de tweetallen.
Vraagt iemand "wat als er maar twee afzenders zijn?", dan zeg ik dat de rij leeg blijft en er niets gebeurt. Dat komt terug in opdracht 2.
Nog geen namen: ik zeg niet "buffer" of "congestie".
-->

---
layout: statement
build: words
---

# Een volle rij kost <Marker>tijd</Marker> en <Marker>pakketjes</Marker>

<!--
ONTDEKKEN (0:08 tot 0:10). De ontdekking in één zin, net door een leerling gezegd. Nu de namen:
de rij heet wachtrij, het wachten heet vertraging, het weggevallen pakketje heet verlies, en het aantal dat de router per tik kan doorgeven heet capaciteit.
Echte routers hebben veel grotere rijen en veel hogere snelheden, maar dezelfde regel: te veel aanbod, dan wachten en verlies.
Wie ping kent: ping meet de tijd heen en terug. Die hangt onder andere af van de afstand. Is het druk, dan komt er wachten in rijen bij. Dat extra wachten is vertraging.
Twee wisbordvragen. Controle 1a: "Pakketje 5 staat in de rij en moet nog wachten. Is dat vertraging of verlies?" Goed is vertraging. Controle 1b: "De router stuurt 2 per tik door en de rij heeft 6 plekken. Is de capaciteit 6, ja of nee?" Goed is nee: de capaciteit is 2 per tik. Wie 6 zegt, haalt capaciteit en plekken in de rij door elkaar.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Tik voor tik een rij uitrekenen
- Uitleggen wat opnieuw sturen met drukte doet
- Voorspellen wat zenders daarna sturen

</Stagger>

<!--
DOELEN (0:10 tot 0:11). Waarom dit ertoe doet: als een video hapert of een spel vertraagt, komt dat vaak doordat er ergens onderweg een rij vol zit. Wie dat snapt, ziet ook waarom meer afzenders niet zomaar "gewoon meer snelheid" betekent.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 controleren we met controle 1, 2 en 5, doel 2 met controle 3, doel 3 met controle 4. Alle drie komen terug in het exit-ticket.
-->

---
clicks: 4
---

# Hoe lang wacht pakketje 5 in de rij?

Er staan vier pakketjes in de rij. Pakketje 5 sluit achteraan. De router stuurt er twee per tik door.

<Keuze :opties="['0 tikken', '1 tik', '2 tikken', '4 tikken']" :goed="2" />

<div class="mt-5">

<Wachtrij :aankomsten="[1, 0, 0]" :snelheid="2" :buffer="6" :begin="4" :tabel="false" :at="2" />

</div>

<!--
UITLEG stap 1 (0:11 tot 0:14). Eén nieuw idee: wachttijd is het aantal pakketjes vóór je, gedeeld door wat de router per tik doorgeeft.
CONTROLE 1, vóór de klik: wisbordjes. Goed: C (2 tikken). Pakketjes 1 en 2 gaan in tik 1, pakketjes 3 en 4 in tik 2, pakketje 5 in tik 3: het wacht dus 2 tikken voor het aan de beurt is.
Wie B kiest, telt een tik te weinig: pakketje 5 vertrekt pas in tik 3, dus er gaan twee hele tikken aan vooraf. Wie D kiest, telt pakketjes in plaats van tikken. Wie A kiest, denkt dat een pakketje achter vier andere niet hoeft te wachten.
Dan klik ik: klik 1 toont het antwoord, klik 2 tot 4 laten de rij leeglopen. Hardop: "Vier voor mij, twee per tik, dus twee tikken wachten."
Heeft minder dan 80% het goed, dan doe ik nog een voorbeeld op het bord (6 in de rij, 3 per tik: 2 tikken).
Verlies komt hier nog niet aan bod. Dat is de volgende stap.
-->

---
clicks: 6
---

# Per tik drie vragen: erbij, past het, eruit

<Wachtrij :aankomsten="[4, 4, 4, 1, 1, 1]" :snelheid="2" :buffer="6" />

<!--
VOORDOEN (0:14 tot 0:19). Router met 2 per tik en 6 plekken, binnen per tik: 4, 4, 4, 1, 1, 1. Bij elke klik hoort één tik. Ik zeg elke tik dezelfde drie zinnen: "Wat komt erbij? Past het in de rij? Wat gaat eruit?"
Klik 1: "Er komen 4 binnen en de rij is leeg. Past alles. De router stuurt 2. Er blijven 2. Het laatste pakketje heeft er 3 voor zich, de router stuurt er 2 per tik: 3 gedeeld door 2, naar beneden afgerond, is 1 tik wachten."
Klik 2: "Weer 4. De rij had 2, er is plek voor 4, past precies. Router stuurt 2, er blijven 4. Wachttijd 2."
Klik 3: "Weer 4, maar de rij heeft al 4 van 6. Plek voor 2. Twee pakketjes vallen weg. Dat is in het blauw. De router stuurt 2, er blijven 4."
Klik 4: "Nu maar 1 binnen. Past. Er gaan er 2 uit, er komt er 1 bij: de rij wordt korter, 3."
Klik 5 en 6: "De rij loopt leeg: 2, dan 1. De wachttijd gaat omlaag. Het verlies blijft staan: 2 pakketjes zijn weg, die komen niet terug."
Vanaf klik 3 zeggen de leerlingen de drie vragen mee. Ik benadruk dat de volgorde vastligt: eerst binnen, dan wegvallen, dan versturen.
-->

---
clicks: 1
---

# Hoeveel pakketjes vallen er weg?

De rij heeft 4 van de 6 plekken bezet. Er komen 5 pakketjes binnen. De router stuurt er 2 per tik door.

<Keuze :opties="['0', '1', '2', '3']" :goed="3" />

<!--
CONTROLE 2 (0:19 tot 0:21). Wisbordjes, tegelijk omhoog, dan klikken. Goed: D (3). Er is plek voor 2 (6 min 4), dus 5 min 2 is 3 pakketjes weg. Het versturen komt pas daarna: dat telt niet mee voor de ruimte.
Controle 2b, mondeling op het wisbordje: "Een pakketje valt weg omdat de rij vol is. Staat het nog in de wachtrij, ja of nee?" Goed is nee: het is verlies. Wie ja zegt, ziet weggevallen als nog wachten.
Wie A kiest, telt het versturen al mee: "er gaan er 2 uit, dus past het". Dan ga ik terug naar de drie vragen: eerst binnen, dan wegvallen.
Wie B kiest, telt het versturen ook al mee. Wie C kiest, noemt het aantal vrije plekken (2) in plaats van het aantal dat wegvalt. Ik laat ze eerst de plekken tellen en dan pas aftrekken.
Heeft minder dan 80% het goed, dan doe ik een voorbeeld op het bord met rij 5 van 6 en 4 binnen (plek voor 1, dus 3 weg).
-->

---
clicks: 8
---

# Opnieuw sturen: helpt dat?

<Wachtrij :aankomsten="[3, 3, 3, 3, 3, 3, 3, 3]" :snelheid="2" :buffer="6" :opnieuw="true" />

<!--
UITLEG stap 3 (0:21 tot 0:25). Eén nieuw idee: opnieuw sturen telt mee als extra aanbod. Eerst voorspellen, dan klikken. De klas let op het aanbod en op het verlies. Na klik 8 verklaart een leerling waarom de rij vol blijft. Vóór klik 1 vraag ik: "Elke afzender stuurt elke tik een nieuw pakketje én wat in de vorige tik wegviel. Wat gebeurt er met het verlies?"
Klik 1 tot 4: hetzelfde als eerder, er valt niets weg. Klik 5: één pakketje valt weg. Klik 6: nu komt dat pakketje opnieuw, dus 4 binnen, en er is plek voor 2.
Klik 7 en 8: het aanbod groeit (5, dan 6) en het verlies groeit mee (3, dan 4). De router stuurt steeds 2: het netwerk is vol en blijft vol.
Hardop: "Opnieuw sturen repareert het ene pakketje, maar maakt de rij voor de rest nóg drukker. Het probleem is niet dat er iets kwijt is. Het probleem is dat er te veel wordt gestuurd."
Ik gebruik het woord time-out uit L1.3 hier niet breed. In het model duurt de time-out precies één tik: wat in tik n wegvalt, komt in tik n + 1 opnieuw. Ik zeg erbij dat echte time-outs langer zijn en zich aanpassen.
-->

---
clicks: 1
---

# Het net is vol en pakketjes vallen weg. Wat helpt?

<Keuze :opties="['Verloren pakketjes meteen opnieuw sturen', 'Sneller nieuwe pakketjes sturen', 'Minder pakketjes sturen', 'Alles twee keer sturen']" :goed="2" />

<!--
CONTROLE 3 (0:25 tot 0:26). Wisbordjes, dan klikken. Goed: C. De rij is vol omdat er meer binnenkomt dan eruit gaat; alleen minder aanbod lost dat op.
Wie A kiest, denkt dat opnieuw sturen het herstelt: dan ga ik terug naar de vorige slide, klik 6 tot 8.
Wie B of D kiest, ziet niet dat de rij het knelpunt is: dan zeg ik hardop: "meer erin, nog steeds twee eruit".
Heeft minder dan 80% het goed, dan klik ik slide 10 nog eens door met de vraag "hoeveel komt er elke tik in?".
-->

---
clicks: 1
---

# Past alles? Eén erbij. Verlies? De helft

<Stagger :at="0">

- Is alles aangekomen? Eén pakketje meer
- Is er iets weggevallen? Stuur de helft

</Stagger>

Voorspel: Sam begint met 2, Noor met 8. Samen past 12. Wie stuurt na tien rondes het meest?

<!--
UITLEG stap 4 (0:26 tot 0:28). Eén nieuw idee: afzenders passen zelf hun tempo aan, met één simpele regel. Echte netwerkverbindingen doen iets wat hierop lijkt; de regel hier is een vereenvoudigd model. Hoe merkt een afzender verlies? Aan een bevestiging die uitblijft (L1.3). Dit is ook een protocol in de zin van L1.1: een afspraak tussen afzenders, zonder dat ze met elkaar praten. Het idee zit in hoe TCP (L1.2, L1.3) afremt; echt TCP heeft meer fasen, maar die laat ik hier achterwege.
Voorspelling voor de volgende slide, in tweetallen: "Sam begint met 2, Noor met 8, samen mag er 12 per ronde door. Wie van de twee zit na tien rondes het hoogst?" Ze schrijven het op en we kijken zo.
De eerste regel staat er bij binnenkomst, klik 1 toont de tweede.
-->

---
clicks: 13
---

# Sam en Noor remmen af en groeien weer

<Zaagtand />

<!--
UITLEG stap 4 (0:28 tot 0:31). Bij elke klik hoort één ronde. Vóór elke klik vraag ik: "Past het binnen 12?" De klas let op het totaal en op het verschil tussen Sam en Noor. Een leerling verklaart waarom ze naar elkaar toe groeien.
Klik 1 en 2: ronde 1 is 2 plus 8 is 10, ronde 2 is 3 plus 9 is 12: past (12 is niet meer dan 12). Klik 3: 4 plus 10 is 14, meer dan 12, het blauwe kader "weg" verschijnt. Daarna sturen beiden de helft: 2 en 5.
Klik 4 tot 6: weer één erbij per ronde. Klik 7: ronde 7 is 5 plus 8 is 13, opnieuw weg, daarna 2 en 4.
Ik wijs op twee dingen. Eén: het totaal gaat omhoog en valt omlaag, een zaagtand. Twee: Sam en Noor komen steeds dichter bij elkaar (verschil eerst 6, dan 3, dan 2, dan 1). Dat komt omdat halveren een groot getal meer laat zakken dan een klein getal. Dit is genoeg voor havo; vwo werkt het uit in opdracht 5.
Terugvraag van de voorspelling: wie zit na ronde 10 het hoogst? Noor (6 tegen 4).
-->

---
clicks: 1
---

# Sam stuurt 6 en er valt iets weg. Hoeveel daarna?

<Keuze :opties="['3', '6', '7', '12']" :goed="0" />

<!--
CONTROLE 4 (0:31 tot 0:32). Wisbordjes, dan klikken. Goed: A (3). Er is iets weggevallen, dus de helft van 6.
Wie C kiest, past de regel voor "alles aangekomen" toe (één erbij). Dan ga ik terug naar de regel op slide 12: eerst kijken we of er iets is weggevallen.
Wie B kiest, blijft hetzelfde sturen: het net blijft vol. Wie D denkt aan het dubbele (opnieuw sturen) en haalt de ideeën van slide 10 door elkaar.
Heeft minder dan 80% het goed, dan geef ik een voorbeeld met Noor die 9 stuurt (4) en met 3 zonder verlies (4).
-->

---
clicks: 2
---

# Samen: vul de spoortabel in op je werkblad

Opdracht 1. Router: 3 per tik, rij van 5 plekken.

Binnen per tik: `5  5  5  2  2  2`

<div v-click>

Hoeveel pakketjes zijn er in totaal weggevallen? Schrijf het getal op je wisbordje.

</div>

<div v-click>

Antwoord: 4 (twee in tik 2 en twee in tik 3).

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:32 tot 0:37). Ik doe tik 1 op het bord (1 minuut): 5 binnen, rij leeg, past alles, 3 verstuurd, 2 blijven, wachttijd 1. Wij doen tik 2 en 3 in tweetallen (2 minuten). Jij doet tik 4 tot 6 alleen (2 minuten).
Dan klik ik voor de vraag, op het wisbordje: totaal weggevallen. Goed: 4 (twee in tik 2, twee in tik 3). Daarna klik ik voor het antwoord.
Wie 2 schrijft, telt alleen tik 2. Dan laat ik de rij na tik 2 nog eens tellen (rij 2 van 5, plek voor 3, dus 2 weg) en wijs ik op tik 3.
Wie 6 of 7 schrijft, telt de pakketjes die nog in de rij staan mee: die zijn niet weg.
Heeft minder dan 80% het goed, dan doe ik opdracht 1c klassikaal.
-->

---

# Nu jij: werk op het werkblad

- Havo: 2a tot en met 2d, 3, 4
- Vwo: 2a tot en met 2d, 4, 5a-c
- Eerst twee minuten alleen
- Vast? Hint, buur, dan ik

Lastig? Begin met 1c. Klaar? Havo: 7. Vwo: 2e tot en met 2g. Thuis havo: 6. Thuis vwo: 2e tot en met 2g, 5d en 6.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:47). Begin pas als controle 4 en 5 goed gingen. Gingen ze niet goed, dan doe ik opdracht 1c klassikaal en kort ik de tijd in tot 8 minuten.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achter op het werkblad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (havo opdracht 7, vwo 2e tot en met 2g).
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie onder de 80% bleef, werkt eerst met mij aan opdracht 1c. Ik vraag "Wat is je volgende stap?" of "Hoe controleer je dat?" en ik geef geen cijfer.
Havo: opdracht 2a tot en met 2d, 3 en 4. Vwo: opdracht 2a tot en met 2d, 4 en 5a tot en met 5c; opdracht 2e tot en met 2g en 5d zijn huiswerk. Opdracht 6 (Python) is huiswerk, daar is een computer voor nodig. Zonder computer doe je thuis 6a en 6e op papier. Opdracht 7 is extra, voor wie meer wil.
-->

---

# Wat neem je mee uit deze les?

1. In een lege rij van 6 plekken komen 6 pakketjes. De router stuurt 2 per tik. Hoe lang is de rij na tik 1? Hoe lang wacht het laatste pakketje?
2. Waarom lost opnieuw sturen van verloren pakketjes een volle rij niet op?
3. Noor stuurt 8 en alles past. Wat stuurt Noor de volgende ronde? En als er iets wegvalt?

<!--
EXIT-TICKET (0:47 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1. De rij is 4 (6 binnen, 2 verstuurd) en de wachttijd is 2 tikken (doel 1). 2. Het opnieuw sturen telt mee als extra aanbod: er komt meer binnen dan eruit gaat, dus de rij blijft vol (doel 2). 3. Bij succes 9, bij verlies 4 (doel 3).
Na de les noteer ik per vraag het percentage goed. Heeft minder dan 80% vraag 2 goed, dan begin ik L2.1 met één minuut over de volle rij en het opnieuw sturen.
-->

---
layout: end
---

# Hoe vindt een pakketje zijn weg?

Volgende les: adressen en routes

<!--
AFSLUITING (0:49). Vooruitblik op L2.1. Vandaag gingen pakketjes door één router. Echte pakketjes gaan langs tientallen. Hoe weet elke router waar een pakketje heen moet, en hoe groot is zo'n netwerk eigenlijk?
-->
