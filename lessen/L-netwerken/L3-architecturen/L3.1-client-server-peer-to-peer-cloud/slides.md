---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "L3.1 Client-server, peer-to-peer en de cloud"
info: Informatica havo/vwo, keuzethema L Netwerken, subdomein L3 Distributie.
layout: cover
---

# Client-server,<br>peer-to-peer en de cloud

Wie doet wat?

<!--
Les L3.1. Vorige les in het thema: L2.2 (DNS). Volgende les: L4.1 (aanvallen op een netwerk, afluisteren, vervalsen, platleggen).
Klaarleggen: wisbordjes en stiften, werkblad L3.1 (één per leerling), exit-tickets. Scherm met het venster dat de klas ziet: slide 5 en 10 zijn interactief.
-->

---
clicks: 1
---

# Sam opent een site. Wat is zijn telefoon?

<Keuze :opties="['De server', 'De router', 'De client', 'De DNS-server']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:02). CONTROLE 1. Ophalen uit E1.8: client en server.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Wie A kiest, denkt dat alles wat een antwoord geeft een server is, en draait de rollen om: de telefoon vraagt.
Wie B of D kiest, haalt de tussenstations (E1.6, E1.7) door de rollen heen. Router en DNS helpen onderweg, ze zijn geen kant van het gesprek.
Mondelinge vervolgvraag 1: "En welke computer heeft de site zelf?" De server.
Mondelinge vervolgvraag 2, uit L2.2: "Je telefoon vroeg de resolver naar het adres. De resolver vroeg daarna de wortelserver. Wat is de resolver voor de wortelserver?" Een client: voor de telefoon is hij server, voor de wortelserver client. Een rol hoort bij één gesprek, niet bij een apparaat.
Ik maak de overgang: "Vandaag gaat het over wie wat bewaart en wie wat doet, en of het altijd een server moet zijn."
Ik wacht na elke mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.
Heeft minder dan 80% het goed, dan besteed ik één minuut aan verzoek en antwoord (E1.8) met de telefoon als voorbeeld. Gaven de briefjes van L2.2 veel fouten bij de TTL, dan besteed ik één minuut aan het geheugen van de resolver (hij onthoudt een antwoord een tijd lang, ook als het adres intussen veranderd is).
-->

---

# Wie bewaart wat, en wie doet wat?

- Vandaag: wie bewaart de gegevens?
- Vandaag: wat als een computer uitvalt?
- Vwo daarna: het eens worden zonder baas
- Dan: hoe valt iemand dit aan?

<!--
OVERZICHT (0:02 tot 0:03). Dit is de eerste les van de unit Architecturen. Ik laat in twintig seconden zien hoe de unit samenhangt: hoe werk en gegevens over computers verdeeld zijn, en wat er uitvalt als één computer uitvalt. Vandaag de vormen; vwo-leerlingen volgen daarna L3.2; in L4.1 kijken we wat een aanvaller met zo'n indeling kan.
Er is geen vraag bij. Leerlingen lezen mee, ik klik niet.
-->

---
layout: statement
---

# Zes computers, vier foto's

Elke computer wil alle vier de foto's. Waar bewaar je ze? Teken het met je buur.

<!--
ONTDEKKEN (0:03 tot 0:06). Ik teken op het bord zes blokjes en schrijf A, B, C, D erbij.
Tweetallen, drie minuten (inclusief uitleg van de opdracht), op papier of wisbordje: "Waar bewaar je de vier foto's? Wie vraagt aan wie? Teken het."
Ik loop rond en zeg nog niets over client, server of peer. Ik zoek twee tekeningen: één met alle foto's bij één computer (de ster) en één waarbij iedereen een stuk heeft. Ik laat van beide één kort zien.
-->

---

# Wie mist foto's als één computer uitvalt?

<FotoNet />

<!--
ONTDEKKEN (0:06 tot 0:10). Bedien deze slide in het venster dat de klas ziet. De klas voorspelt eerst, dan klik ik. Ik zeg waarop de klas let: hoeveel computers foto's missen, en het getal onder het plaatje (de verzoeken bij de drukste computer). Na ronde 2 verklaart een leerling waarom er niets mis is als één computer uitvalt.
Ronde 1, "Alles op één computer": ik vraag eerst "Als ik de server uitzet, hoeveel computers missen dan foto's? Schrijf het getal." Dan klik ik op de server: 5 van 5. Ik laat het getal onder het plaatje zien: de server krijgt 20 verzoeken, de rest geen enkele. Ik zeg erbij: "Dit is de volle rij van L1.4, nu bij een server in plaats van een router."
Ronde 2, "Elk een stuk": "Ik zet één computer uit. Kan iedereen nog alles krijgen?" De klas schrijft ja of nee. Ik klik op computer 1: nee, niemand mist iets (0 van 5). Ik probeer er nog één: ook goed. Het drukste getal is dan 4 of 5 in plaats van 20 (3 als niemand uit staat).
Dan de uitdaging: "Welke twee computers mag ik uitzetten zodat er een foto verdwijnt?" Antwoord: 1 en 4 (foto A), 1 en 6 (foto D), 2 en 5 (B), 3 en 6 (C). Ik laat zien dat twee genoeg is, omdat elke foto maar twee keer bestaat.
Vragen die ik stel: "Wie krijgt het druk?" "Wat gebeurt er met de computers die geen foto missen?" "Waarom is er nu niets mis?"
-->

---
layout: statement
build: words
---

# Eén computer met alles is een <Marker>zwakke schakel</Marker>

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin: valt die ene computer uit, dan valt alles uit, en hij krijgt ook al het werk. Nu krijgt het een naam: zwakke schakel (in boeken en op internet vaak "single point of failure").
Een leerling zegt in eigen woorden wat het voordeel van de andere indeling was en wat het nadeel zou kunnen zijn ("je moet eerst zoeken wie foto B heeft").
Wisbordvraag (controle 1a): "Een van de vijf computers die foto's vraagt, valt uit. Is die de zwakke schakel, ja of nee?" Goed is nee: de zwakke schakel is de computer waar alles van afhangt, de server. Wie ja zegt, noemt elke uitval een zwakke schakel.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Zeggen of iets client-server of peer-to-peer is
- Uitval voorspellen en de zwakke schakel aanwijzen
- De cloud uitleggen, met voordeel en nadeel

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na het spel: de klas heeft het verschil dan zelf gezien.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: bijna alles wat je op internet doet, is op een van deze manieren ingericht. Wie dat ziet, ziet ook waar het kan misgaan. Daar begint L4.1 mee.
-->

---
clicks: 2
class: cols-2-slide
---

# Bij client-server vraagt de een en antwoordt de ander

<div class="cols-2">
<div>

**Client**

Vraagt en toont. Jouw telefoon, jouw browser.

</div>
<div v-click>

**Server**

Bewaart de gegevens en doet het werk. Staat altijd aan.

</div>
</div>

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Voorbeelden: een site, e-mail, het schoolrooster.

</div>

<!--
UITLEG stap 1 (0:12 tot 0:16). Eén nieuw idee: twee vaste rollen. Eerst alleen client: "Wie is dat in ons spel?" De zes computers in de ster die vragen.
Klik 1: de server. Klik 2: voorbeelden. Ik vraag: "Welke rol heeft de server in het spel gehad?" (hij had alle foto's en kreeg alle 20 verzoeken).
Een server is geen soort apparaat maar een rol van een programma: het programma wacht op een poort (L1.2: poort 80 voor het web, 25 voor mail). Elke computer die antwoordt, speelt server.
Wat hier nog niet aan bod komt: meer dan één server en de cloud.
-->

---
clicks: 1
---

# De server van school valt uit. Wat gebeurt er?

<Keuze :opties="['Alleen Noor kan er niet bij', 'Alleen de docenten kunnen er niet bij', 'Alles blijft werken met kopieën', 'Niemand kan er nog bij']" :goed="3" />

<!--
CONTROLE 2 (0:15 tot 0:16). Doel 2. Wisbordjes, tegelijk omhoog.
Goed: D. De clients hebben de gegevens niet: de server is de zwakke schakel.
Wie A of B kiest, ziet de uitval als iets wat bij één persoon of groep hoort. Dan ga ik terug naar slide 5, ronde 1 en vraag ik: wie missen er foto's als de server uitvalt?
Wie C kiest, denkt aan kopieën. Die bestaan, maar alleen als iemand ze maakt; dat komt bij de cloud terug.
Wisbordvraag (controle 2b): "Is een server een soort apparaat, zoals een grote kast, ja of nee?" Goed is nee: een server is een rol. Elke computer die antwoordt, is server.
Heeft minder dan 80% het goed, dan doe ik slide 5, ronde 1, nog een keer en laat ik een leerling de uitval voorspellen.
-->

---

# Peer-to-peer: ieder is client én server

<FotoNet modus="gelijk" />

<!--
UITLEG stap 2 (0:16 tot 0:19). Eén nieuw idee: iedereen heeft beide rollen. "Computer 1 vraagt foto B aan computer 2, en computer 4 vraagt foto D aan computer 1."
Ik bedien de demo: ik klik op een computer en laat zien dat iedereen die niets mist, geen kleur krijgt. Dit is het plaatje uit de tweede ronde van het spel.
Wat hier nog niet aan bod komt: hoe je vindt wie foto B heeft en hoe je weet dat de kopie klopt. Ik zeg het wel als vraag: "Wat zou een nadeel zijn?" Ik laat twee antwoorden komen. "Zoeken": computer 1 moet het adres van computer 2 kennen (L2.1, L2.2). "Welke kopie klopt?": dat is L3.2 (alleen vwo). "Iemand die een kopie verandert": dat komt terug in L4.1 (vwo, opdracht 4).
Ik zeg ook: twee peers praten alleen als ze hetzelfde protocol spreken (L1.1). Valt een peer uit, dan komt er geen bevestiging en volgt de time-out van L1.3.
-->

---
clicks: 1
---

# Welk systeem is peer-to-peer?

<Keuze :opties="['Bestanden delen met elkaars computer', 'Een webwinkel', 'De schoolmail', 'Een online bank']" :goed="0" />

<!--
CONTROLE 3 (0:19 tot 0:20). Doel 1. Wisbordjes, tegelijk omhoog.
Goed: A (een programma zoals BitTorrent: elke computer geeft stukken van het bestand aan anderen).
Wie B, C of D kiest, ziet alleen "mensen met computers". Ik vraag: "Waar staan de gegevens van een bank? Wie bewaart ze?" (bij de bank: server).
Heeft minder dan 80% het goed, dan zet ik de rollen op slide 8 en 10 nog één keer naast elkaar.
-->

---
clicks: 3
---

# Online schaken: waar staat wat?

<div v-click class="les-stap">

**1. Waar staan de gegevens?**

Op de server: de stand van elk bord en wie aan zet is.

</div>

<div v-click class="les-stap">

**2. Wie doet wat?**

De app toont het bord en stuurt je zet. De server controleert hem.

</div>

<div v-click class="les-stap">

**3. Wat valt uit?**

Server uit: niemand speelt meer. Jouw telefoon uit: alleen jij.

</div>

<style>
.les-stap { margin: 0 0 14px; }
.les-stap p { margin: 2px 0; }
</style>

<!--
VOORDOEN (0:20 tot 0:25). Ik denk hardop. Bij elke klik zeg ik letterlijk:
Klik 1: "Eerst vraag ik: wie bewaart de gegevens? Als ik schaak, wil ik dat de stand er nog staat als ik mijn telefoon sluit. Dus de stand staat niet op mijn telefoon. Hij staat bij de aanbieder: een server."
Klik 2: "Dan: wie vraagt, wie antwoordt? Mijn app vraagt en toont, dat is de client. De server controleert of mijn zet mag en bewaart de nieuwe stand. Een app die alle regels zelf controleert kan vals spelen, dus de controle staat bij de server."
Klik 3: "Nu uitval. Valt mijn telefoon uit: alleen ik kan niet verder. Valt de server uit: niemand kan nog spelen, ook al werkt alle wifi. Hij is dus de zwakke schakel."
Conclusie hardop: "Client-server, met de server als zwakke schakel." Mijn drie vragen blijven staan: gegevens, wie doet wat, wat valt uit. Die gebruikt de klas straks bij het werkblad.
Bij klik 2 laat ik de klas eerst voorspellen wat er komt: "Wie controleert de zet?"
-->

---
clicks: 3
---

# Hoeveel servers heb je nodig op een drukke dag?

<CloudSchaal />

<!--
UITLEG stap 3 (0:25 tot 0:28). Eén nieuw idee: servers huren in plaats van kopen. Ik klik pas na een voorspelling. Ik zeg waarop de klas let: de blauwe balk (te druk) en het aantal servers. Een leerling verklaart wat de huurder kan wat de koper niet kan.
Klik 1: "De kaartverkoop opent: 2400 bezoekers. Wat gebeurt er met beide?" Allebei te druk, zie de blauwe balk.
Vóór klik 2 vraag ik: "Wat kan de huurder wat de koper niet kan?" Twee leerlingen antwoorden. Klik 2: de cloud zet er vier servers bij, de eigen server blijft er één: kopen en neerzetten duurt weken. Ik vraag: "Zou opnieuw sturen helpen?" Nee: dat is L1.4, een volle rij los je niet op met meer verzoeken. Extra servers zijn extra capaciteit.
Klik 3: de drukte is voorbij; de cloud geeft de servers terug en je betaalt alleen voor de uren dat ze draaiden. De eigen servers had je gekocht en staan er nog.
Onderaan staat wat je betaalt: het getal.
-->

---

# Cloud: de servers van een ander

- Servers van een bedrijf, in datacenters
- Jij huurt wat je nodig hebt
- Snel meer of minder servers
- Je gegevens staan bij een ander

<!--
UITLEG stap 3 (0:28 tot 0:29), de naam. Eén zin: cloud is client-server waarbij de servers van een ander zijn en je ze per uur huurt.
Ik vraag: "Is de cloud dan een nieuw soort netwerk?" Nee: nog steeds clients die vragen aan servers; alleen van wie de servers zijn is anders.
Nadeel in één zin: wie de servers heeft, kan jouw gegevens zien en kan uitvallen. Havo: dit is genoeg. Vwo: de drie niveaus (applicatie, platform, server huren) staan op het werkblad, opdracht 5.
Wat hier niet aan bod komt: namen van aanbieders, prijzen, AVG-regels in detail.
-->

---
clicks: 1
---

# De school zet het rooster in de cloud. Wat klopt?

<Keuze :opties="['De school beheert alle servers zelf', 'De gegevens staan op servers van de aanbieder', 'Er is geen server meer', 'Het wordt peer-to-peer']" :goed="1" />

<!--
CONTROLE 4 (0:29 tot 0:30). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: B. De cloud is client-server met andermans servers.
Wie A kiest, verwart cloud met eigen server. Wie C kiest, denkt dat "cloud" betekent: ergens in de lucht, zonder server. Er is altijd een computer die het doet.
Wie D kiest, koppelt "veel computers" aan peer-to-peer. Ik vraag: "Wie heeft de gegevens, de school of de aanbieder?"
Mondelinge vervolgvraag: "Eén voordeel en één nadeel voor de school?" (Voordeel: geen eigen servers beheren, meer capaciteit bij drukte. Nadeel: afhankelijk van de aanbieder, gegevens staan bij een ander.)
-->

---
clicks: 1
---

# Twee telefoons sturen rechtstreeks een foto. Welke vorm?

<Keuze :opties="['Client-server', 'Cloud', 'Peer-to-peer', 'Geen van de drie']" :goed="2" />

<!--
BEGELEIDE INOEFENING (0:30 tot 0:36), CONTROLE 5. Werkblad opdracht 1: ik doe rij a, wij doen b en c, jij doet d, e en f.
Ik doe: opdracht 1a (schoolmail) hardop met mijn drie vragen: waar staan de gegevens, wie doet wat, wat valt uit. Wij doen: 1b en 1c in tweetallen, dan een paar antwoorden. Jij doet: 1d, 1e en 1f alleen.
Deze vraag is 1d. Wisbordjes, tegelijk omhoog, dan klikken. Goed: C.
Wie A kiest, denkt dat elk apparaat dat iets vraagt "client" is en dus client-server. Ik vraag: "Is er een server die alles bewaart?" Nee.
Wie B kiest, verwart cloud met "internet". Er is hier geen server.
Wie D kiest: de foto gaat van de ene naar de andere telefoon. Beide zijn client én server.
Heeft minder dan 80% het goed, dan doen we opdracht 1e en 1f samen. De zelfstandige tijd wordt dan korter (huiswerk: opdracht 3 en 4).
-->

---

# Werk nu zelf verder op het werkblad

- Iedereen: doe 2 en 3a
- Eerst twee minuten alleen, zonder hulp
- Vast? Eerst een hint, dan je buur
- Klaar? 4, of 6 met computer

Thuis havo: 4a-c. Thuis vwo: 3b en 4a-d.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 4 en 5 goed gingen. Anders doe ik eerst opdracht 1e samen met de klas.
Ik zeg de zes punten: wat (opdracht 2 en 3a, beide routes), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achteraan op het blad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 4, of 6 met computer).
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 1e. Daarna loop ik rond en vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
Huiswerk: havo opdracht 4a tot en met 4c (ongeveer 8 minuten); vwo opdracht 3b en 4a tot en met 4d (ongeveer 17 minuten). Opdracht 5 en 6 zijn extra; 6 heeft een computer nodig.
-->

---

# Wat neem je mee uit deze les?

1. Noem één voordeel en één nadeel van de cloud.
2. Elke foto staat op twee computers. Eén valt uit. Kan iedereen nog alles krijgen?
3. Vrienden bewaren kopieën van elkaars bestanden op hun laptops. Welke vorm?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
1. Doel 3: voordeel bijvoorbeeld "extra servers bij drukte" of "geen eigen servers beheren"; nadeel "gegevens staan bij een ander" of "afhankelijk van de aanbieder".
2. Doel 2: kan iedereen nog bij alle foto's? Ja, de andere kopie is er nog; pas als de twee computers met dezelfde foto beide uitvallen, is de foto weg.
3. Doel 1: peer-to-peer; iedereen bewaart en iedereen geeft. Vraag erbij: waarom?
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan begin ik de volgende les met één minuut van de demo met de zes computers: ik laat één computer uitvallen en de klas voorspelt wat er gebeurt.
-->

---
layout: end
---

# Wat kan een aanvaller hiermee?

Volgende les: aanvallen op een netwerk, afluisteren, vervalsen, platleggen

<!--
AFSLUITING (0:49). Vooruitblik op L4.1. Eén server met alles is een mooi doelwit. "Als jij een ander wilt dwarszitten, welke computer kies je?" Ik laat het even hangen.
-->
