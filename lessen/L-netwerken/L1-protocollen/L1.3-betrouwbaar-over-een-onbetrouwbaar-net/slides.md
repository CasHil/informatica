---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "L1.3 Wat als een pakketje zoekraakt?"
info: Informatica havo/vwo, keuzethema L Netwerken, subdomein L1 Netwerkcommunicatie.
layout: cover
---

# Wat als een pakketje zoekraakt?

Het net verliest dingen. Toch komt je foto heel aan.

<!--
Les L1.3. Vorige les: L1.2 Netwerklagen: van kabel tot app. Volgende les: L1.4 Drukte op het netwerk
Klaarleggen: wisbordjes en stiften, werkblad L1.3 (één per leerling, "Ontdekken" bovenaan), strookjes papier (ongeveer 30 per groepje), per groepje van drie één kanaalkaart (zie lesplan, Materiaal), exit-tickets.
-->

---
clicks: 1
---

# Een router stuurt een pakketje door. Welke kop is nieuw?

Denk terug aan de reis van het pakketje.

<Keuze :opties="['Verbinding', 'Internet', 'Transport', 'Toepassing']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit L1.2: de reis van het pakketje. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is A (verbinding). Wie B kiest, denkt dat het adres onderweg verandert: de kop internet blijft gelijk tot de server. Wie C of D kiest, ziet niet welke kop over de volgende buur gaat.
L1.2 beloofde: wie op het exit-ticket "internet" schreef, krijgt nu één minuut herhaling. Dan laat ik L1.2 slide 10 zien (klik 1 en 2) en zeg ik: "De router vervangt alleen de kop verbinding."
Tweede ophaalvraag, mondeling, uit E1.6: "Een pakketje heeft een stuknummer. Waarvoor is dat nuttig?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: de ontvanger ziet aan het nummer welk stuk ontbreekt en kan dat stuk opnieuw vragen. Zegt de leerling "voor de volgorde", dan klopt dat deels; ik vul het ontbrekende stuk aan. Ik gebruik dit straks: ook een ontvanger moet kunnen merken dat er iets mis is.
Na de klik zeg ik: "Die reis ging goed. Vandaag gaat het mis: wat als een pakketje onderweg zoekraakt? Dat gaan jullie zelf uitzoeken."
-->

---
layout: statement
---

# Zorg dat het hele woord aankomt

Drie spelers: zender, kanaal en ontvanger. Het kanaal raakt soms iets kwijt.

<!--
ONTDEKKEN (0:04 tot 0:15). Groepjes van drie: zender (Z), kanaal (K) en ontvanger (O).
Z en O zitten met hun rug naar elkaar, K zit ernaast en geeft de strookjes door. Z en O praten niet. Blijft er een tweetal over, dan is O ook K. Blijft er één leerling over, dan leest die in een groepje de kanaalkaart voor.
Ik deel per groepje een kanaalkaart uit (voor K) en geef Z het woord van ronde 1 (op een briefje). Dat woord heeft zes letters. De groepjes hebben verschillende woorden.
Op het werkblad staat bovenaan "Ontdekken" met een tabel voor de ontvanger en ruimte voor ronde 2.
-->

---
layout: default
---

# Ronde 1: alleen de zender stuurt

- Zender: op elk strookje nummer en letter
- Kanaal: lees het volgende getal op je kaart
- Bij 1 of 2 hou je het strookje
- Ontvanger: schrijf op wat aankomt

<!--
ONTDEKKEN, ronde 1 (0:04 tot 0:07). Z schrijft zes strookjes (bijvoorbeeld "3 N") en geeft ze één voor één aan K. K leest per strookje het volgende getal van de kanaalkaart, in volgorde. Bij 1 of 2 legt K het strookje opzij (kwijt), anders geeft hij het aan O. O schrijft het op in de tabel op het werkblad bij het nummer van het strookje.
Alleen Z stuurt. O mag niets terugsturen en niets zeggen.
Na ronde 1 zegt O wat hij heeft: letters en gaten. Z mag pas nu zien wat O heeft.
Ik zeg niet wat ze moeten verwachten. Ik loop rond en kijk wie al een gat in het woord heeft.
-->

---
layout: default
---

# Ronde 2: de ontvanger mag terugsturen

- Nieuw woord, het kanaal leest gewoon door
- Spreek 30 seconden af wat jullie doen
- Terugsturen gaat ook via het kanaal
- Klaar zodra de ontvanger het woord heeft

<!--
ONTDEKKEN, ronde 2 (0:07 tot 0:12). Nieuw woord voor Z. O mag nu strookjes terugsturen, ook via K, en K gebruikt voor elk strookje, heen of terug, het volgende getal op de kaart. 1 of 2 is weer kwijt.
Eerst 30 seconden afspraken maken tussen Z en O, zonder K te laten horen wat ze afspreken. Daarna spelen. Stop na 4 minuten, ook als niet iedereen klaar is.
Ik zeg niet wat ze terug moeten sturen. Ik noteer wat ik zie: sturen sommigen "ontvangen" per letter? Sturen ze een lijstje met wat er is? Wat doet Z als hij niets hoort? Wie wacht hoe lang?
Vragen die helpen: "Hoe weet Z dat er iets kwijt is?", "Wat doet hij dan?"
-->

---
layout: statement
build: words
---

# Een bericht dat zegt "ontvangen" heet een <Marker>bevestiging</Marker>

<!--
ONTDEKKEN, nabespreking en de naam (0:12 tot 0:15). Ik vraag eerst: "Wie had het hele woord in ronde 1? In ronde 2?" Handen omhoog. Dan vraag ik: "Wat stuurde de ontvanger terug?" Ik schrijf op het bord wat de groepjes noemen (een letter terug, een lijstje, "ontvangen").
Ik vraag: "Wat deed de zender als er niets terugkwam?" Hij wachtte en stuurde daarna opnieuw. Ik zeg: "Dat wachten heet time-out. Dat laatste heet opnieuw sturen." Ik schrijf de drie woorden op het bord: bevestiging, time-out, opnieuw sturen.
Ik vraag ook: "Hoe wist de zender of het stuk kwijt was of de bevestiging?" Hij wist het niet. Dat komt zo terug.
Wisbordvraag (controle 1a): "De ontvanger heeft stuk 2 gekregen. Is het stuk zelf een bevestiging, ja of nee?" Goed is nee: de bevestiging is het bericht dat terugkomt. Wie ja zegt, ziet het stuk en de terugmelding als hetzelfde.
Sturen leerlingen terug "stuur stuk 3 opnieuw" (zoals in E1.6)? Dat is prima, ik laat het toe. Dan vraag ik: "Hoe weet de ontvanger dat het laatste stuk mist? En als die vraag zelf zoekraakt?" De zender die bevestigingen wil zien, lost dat op.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen hoe een kwijt stuk toch aankomt
- Tellen hoeveel stukken de zender verstuurt
- Kiezen tussen zekerheid en snelheid, met reden

</Stagger>

<!--
DOELEN (0:15 tot 0:16). De doelen komen na het spel: de leerlingen hebben net zelf een bevestiging bedacht.
Waarom dit ertoe doet: elke foto, elke pagina en elk bericht komt over een net dat dingen kwijtraakt. Wie weet hoe dat wordt hersteld, snapt ook waarom het soms even stilvalt.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 wordt gecontroleerd bij controle 1 en 2 en in het exit-ticket (vraag 1), doel 2 bij controle 3 en in het exit-ticket (vraag 2), doel 3 bij controle 4 en in het exit-ticket (vraag 3).
-->

---
clicks: 5
---

# Zo herstel je een kwijt stuk

<Herstel scenario="een" />

<!--
UITLEG stap 1 (0:16 tot 0:20). Eén nieuw idee: bevestiging, time-out en opnieuw sturen samen herstellen het verlies. De zender stuurt het woord KANAAL in zes stukken. Bij elke klik hoort één stap. Vóór elke klik vraag ik: "Wat gebeurt er nu?" De klas voorspelt. De klas let op wat de zender wel en niet ziet. Na klik 4 verklaart een leerling waarom alleen stuk 2 opnieuw gaat. Ik zeg erbij: wat jullie in ronde 2 terugstuurden, heet nu bevestiging.
Klik 1: de zender stuurt alle zes en wacht op een bevestiging per stuk.
Klik 2: stuk 2 raakt kwijt. De ontvanger heeft vijf stukken en een gat.
Klik 3: de ontvanger bevestigt de vijf stukken die hij heeft. Het gat blijft een gat.
Klik 4: bij stuk 2 komt niets. De zender wacht een tijdje: dat is de time-out. Daarna stuurt hij alleen stuk 2 opnieuw.
Klik 5: stuk 2 komt aan, de ontvanger bevestigt, het woord is compleet. Zeven stukken verstuurd, zes nodig.
Wat hier nog niet aan bod komt: wat er gebeurt als een bevestiging zoekraakt (volgende stap), hoe lang de time-out duurt en hoeveel stukken tegelijk onderweg mogen zijn (L1.5).
-->

---
clicks: 1
---

# De zender hoort niets over stuk 4. Wat weet hij?

<Keuze :opties="['Stuk 4 is zeker kwijt', 'Stuk 4 of de bevestiging is kwijt, of nog onderweg', 'De ontvanger heeft stuk 4 weggegooid', 'Het hele net is kapot']" :goed="1" />

<!--
CONTROLE 1 (0:20 tot 0:21). Wisbordjes, tegelijk omhoog. Doel 1.
Goed is B. Stilte is hetzelfde, of het stuk kwijt is of de bevestiging: de zender kan het niet zien. Het kan ook gewoon nog onderweg zijn. Daarom wacht de zender (time-out) en stuurt hij daarna opnieuw.
Wie A kiest, denkt dat stilte altijd verlies van het stuk betekent. Wie C kiest, bedenkt een oorzaak die er niet in het verhaal staat. Wie D kiest, ziet één kwijt stuk als een kapot net.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 8, klik 3 en 4 en vraag ik: wat ziet de zender precies?
Twee wisbordvragen erachteraan. Controle 1b: "Stuurt de zender stuk 2 opnieuw voordat de time-out voorbij is, ja of nee?" Goed is nee: hij wacht eerst. Controle 1c: "Stuk 2 is kwijt. Stuurt de zender het hele woord opnieuw, ja of nee?" Goed is nee: alleen stuk 2.
-->

---
clicks: 7
---

# En als een bevestiging zoekraakt?

<Herstel scenario="twee" />

<!--
VOORDOEN, hardop denken (0:21 tot 0:26). Dezelfde zes stukken, nu raakt ook een bevestiging kwijt. Bij elke klik hoort één denkstap. Vóór elke klik vraag ik: "Wat denk je dat er nu gebeurt?" De klas let op wat de zender wel en niet ziet. Na klik 5 verklaart een leerling waarom de zender beide stukken opnieuw stuurt.
Klik 1: "De zender stuurt alle zes en wacht."
Klik 2: "Stuk 2 raakt zoek. Dat gaat net als zonet."
Klik 3: "De ontvanger bevestigt vijf stukken. Maar kijk: de bevestiging van stuk 5 raakt zoek. Dat stuk is wel aangekomen."
Klik 4: "De zender mist twee bevestigingen, bij stuk 2 en bij stuk 5. Wat ziet hij? Alleen stilte. Hij weet niet of het stuk kwijt is of de bevestiging."
Klik 5: "Na de time-out stuurt hij beide opnieuw. Dat zijn nu twee stukken extra: acht in totaal. Hij kan niet anders: hij weet niet welke van de twee zoek was."
Klik 6: "Stuk 2 is nieuw voor de ontvanger. Stuk 5 had hij al. Hij kent het stuknummer, dus hij gooit het weg. Maar hij bevestigt wel weer: anders blijft de zender stuk 5 eindeloos opnieuw sturen."
Klik 7: "Nu komen de twee bevestigingen aan. Alles is bevestigd. Acht stukken verstuurd, zes nodig."
Ik zeg erbij dat het stuknummer van E1.6 ook de reden is dat een dubbel stuk niet dubbel in het woord komt.
-->

---
clicks: 1
---

# Stuk 5 komt twee keer aan. Wat doet de ontvanger?

<Keuze :opties="['Voegt het nog een keer toe', 'Gooit het weg en zwijgt', 'Gooit het weg en bevestigt opnieuw', 'Vraagt een nieuw stuk 6']" :goed="2" />

<!--
CONTROLE 2 (0:26 tot 0:27). Wij doen, doel 1. Wisbordjes, tegelijk omhoog.
Goed is C. Het stuknummer laat zien dat hij het stuk al heeft, dus weggooien. Bevestigen moet wel: de eerste bevestiging is zoekgeraakt, en zonder nieuwe bevestiging stuurt de zender het stuk eindeloos opnieuw.
Wie A kiest, zet het stuk dubbel in het woord (KANAAAL). Wie B kiest, begrijpt niet dat de zender de bevestiging nodig heeft. Wie D kiest, haalt de volgorde van stukken door elkaar.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 10, klik 6 en 7.
-->

---
clicks: 1
---

# Hoeveel stukken verstuurt de zender?

Acht stukken. Stuk 3 raakt zoek, en de bevestiging van stuk 6 ook.

<Keuze :opties="['10', '9', '8', '12']" :goed="0" />

<!--
CONTROLE 3 (0:27 tot 0:29). Jij doet, doel 2. Wisbordjes, tegelijk omhoog. De klas telt eerst zelf, daarna klik ik.
Goed is A: 8 de eerste keer, plus stuk 3 opnieuw, plus stuk 6 opnieuw is 10. De zender stuurt stuk 6 opnieuw, ook al was dat stuk aangekomen: hij weet het niet.
Wie B kiest, telt maar één opnieuw (meestal stuk 3). Wie C kiest, telt alleen de eerste keer. Wie D kiest, telt per kwijt stuk twee extra.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 10, klik 5. Ik wijs elk stuk aan en tel hardop.
-->

---
clicks: 1
class: cols-2-slide
---

# Betrouwbaar kost tijd

Twee protocollen voor de laag transport: TCP en UDP.

<div class="cols-2">
<div>

**TCP**

- Bevestigt elk stuk
- Stuurt opnieuw bij verlies
- Alles komt aan, in volgorde
- Soms even wachten

</div>
<div v-click>

**UDP**

- Stuurt en vergeet
- Geen bevestiging
- Snel, maar met gaten
- De app lost het zelf op

</div>
</div>

<!--
UITLEG stap 3 (0:29 tot 0:31). Eén nieuw idee: de laag transport heeft twee protocollen, en je kiest wat bij de toepassing past. TCP is wat we net zagen: bevestigen, wachten, opnieuw sturen. UDP stuurt en vergeet.
Eerst links, dan na de klik rechts. Ik zeg: TCP is wat we net zagen (de brug naar slide 8); UDP lijkt op telefoneren. Vóór de klik vraag ik: "Zou je altijd TCP willen?" Een paar leerlingen antwoorden, dan klik ik.
Ik vergelijk het met telefoneren tegenover een aangetekende brief: bij de brief weet je zeker dat het aankomt, bij een gesprek is een kwijt woord minder erg dan wachten.
Wat hier niet aan bod komt: hoe UDP of TCP verder is opgebouwd en wat de app doet met de gaten.
-->

---
clicks: 4
---

# TCP of UDP? Schrijf het op

<Voorspel :breed="400" :rijen="[
  { code: 'bestand downloaden', uit: 'TCP', bij: 'alles moet kloppen' },
  { code: 'videobellen', uit: 'UDP', bij: 'oud beeld is nutteloos' },
  { code: 'e-mail versturen', uit: 'TCP', bij: 'geen woord mag kwijt' },
  { code: 'online spel', uit: 'UDP', bij: 'alleen nu telt' },
]" />

<!--
CONTROLE 4 (0:31 tot 0:33). Doel 3. Vóór elke klik schrijft iedereen "TCP" of "UDP" op het wisbordje en houdt het tegelijk omhoog. Daarna klik ik en vraag ik: "Waarom?"
Rij 1: TCP, een bestand dat een byte mist is stuk. Rij 2: UDP, want wachten op een kwijt stukje beeld is erger dan het missen. Rij 3: TCP. Rij 4: UDP, de positie van een speler van een halve seconde geleden is niets meer waard.
Ik zeg erbij dat "vaak" het juiste woord is. Veel apps kiezen een van de twee, soms een mengvorm. De regel is: kies wat bij de toepassing past.
Wie bij rij 2 of 4 TCP schrijft, denkt dat betrouwbaar altijd beter is. Dan ga ik terug naar het verschil in wachten.
Heeft minder dan 80% het goed, dan doe ik nog één rij op het bord: "een foto versturen".
-->

---

# Nu jij: werk op het werkblad

- Havo: opdracht 1, 2 en 3
- Vwo: opdracht 1, 3 en 4
- Eerst twee minuten alleen
- Vast? Hint, buur, dan ik

Klaar? Doe 5a tot en met 5c. Thuis havo: 4 en 5a tot en met 5g. Thuis vwo: 5.

<Timer :minuten="13" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:46). Begin pas als controle 2 tot en met 4 goed gingen.
Eerst doen we opdracht 1a samen: "Welk stuk kwam twee keer aan?" Ik help met vragen: "Wat weet je al? Welke stukken stuurde de zender twee keer?"
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achter op het werkblad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 5a tot en met 5c, op papier).
Opdracht 1 voor iedereen (3 minuten). Havo daarna opdracht 2 (4 minuten) en 3 (3 minuten). Vwo slaat 2 over, doet 3 (3 minuten) en 4 (5 minuten).
Ik loop eerst langs de leerlingen die bij controle 1, 2 of 3 twijfelden. Wie onder de 80% bleef, werkt eerst met mij aan opdracht 1. Ik vraag "Wat is je volgende stap?" of "Hoe controleer je dat?" en ik geef geen cijfer.
Huiswerk: havo opdracht 4 en 5a tot en met 5g, vwo opdracht 5. Zonder computer doe je 5a tot en met 5c op papier en de rest op school. Opdracht 6 is extra, voor wie meer wil.
-->

---

# Wat neem je mee uit deze les?

1. Wat doet de zender zonder bevestiging?
2. Zes stukken: stuk 2 en de bevestiging van stuk 4 raken zoek. Hoeveel stukken verstuurt de zender?
3. Een app toont elke seconde de bus. TCP of UDP?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 Hij wacht (time-out) en stuurt het stuk opnieuw. 2 Zes plus stuk 2 en stuk 4 opnieuw is 8. 3 UDP: de volgende plek van de bus komt al, dus opnieuw sturen heeft geen zin. Vraag erbij: waarom?
Vraag 1 hoort bij doel 1, vraag 2 bij doel 2, vraag 3 bij doel 3. Na de les noteer ik per vraag het percentage goed. Wie 7 schrijft, telt het stuk bij de verloren bevestiging niet mee: de zender weet niet dat dat stuk wel aankwam. Heeft minder dan 80% vraag 2 goed, dan begin ik L1.4 met één extra telopgave.
-->

---
layout: end
---

# Elk kwijt stuk kost tijd

Volgende les: drukte

<!--
AFSLUITING (0:49). Vooruitblik op L1.4, Drukte op het netwerk. Als er veel kwijtraken omdat het net vol zit, helpt opnieuw sturen niet altijd. Wat kan een zender dan doen?
-->
