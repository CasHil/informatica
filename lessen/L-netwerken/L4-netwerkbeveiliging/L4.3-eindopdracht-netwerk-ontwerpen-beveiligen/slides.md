---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "L4.3 Eindopdracht: een netwerk ontwerpen en beveiligen"
info: Informatica havo/vwo, keuzethema L Netwerken, subdomein L4 Netwerksecurity. Eindopdracht.
layout: cover
---

# Een netwerk ontwerpen en beveiligen

Eindopdracht: jij bent de adviseur.

<!--
Les L4.3, de eindopdracht die het thema Netwerken afsluit. Vorige les: L4.2 (een netwerk beveiligen). Dit is een practicumles: de tijdsverdeling wijkt af van de gewone lesopbouw (zie lesplan).
Klaarleggen: werkblad L4.3 met de drie scenario's, wisbordjes en stiften, mijn lijst voor aftekenen en regelvragen, exit-tickets.
-->

---
clicks: 1
---

# Een firewall tegen meelezen op wifi. Wat klopt niet?

<Keuze :opties="['De firewall dekt niet wat onderweg gebeurt', 'Een firewall bestaat niet', 'Meelezen is geen dreiging', 'Het klopt allemaal']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1. Ophalen uit L4.2: dreiging, maatregel, wat dekt het, wat niet.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: A. De tussenman zit onderweg, de firewall staat bij de server (L4.2, opdracht 1d).
Wie D kiest, vergeet "wat dekt het, wat niet". Ik zeg de vier vragen op: dreiging, maatregel, wat dekt het, wat niet. Die zijn straks de kolommen van het advies.
Wie B of C kiest, kent de begrippen niet meer. Dan laat ik de klas L4.1 en L4.2 in twee zinnen samenvatten.
Ophaalvraag uit een eerdere unit, mondeling (L2.2): "Een bezoeker typt een naam. Wat levert DNS op?" Het IP-adres bij die naam. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het antwoord in eigen woorden herhalen. Wie "de website" zegt, verwart de naam met het adres. Dit komt terug in stap 6.
-->

---
layout: statement
---

# Praktijk Beweegwijs

Een fysiotherapiepraktijk met vijf medewerkers, één server en wifi in de wachtkamer. Schrijf met je buur op wat er mis kan gaan.

<!--
ONTDEKKEN (0:03 tot 0:05). Beweegwijs is een voorbeeld: een fysiotherapiepraktijk met vijf medewerkers. Eén server in de achterkamer. Patiënten zitten in de wachtkamer met hun telefoon.
Tweetallen, twee minuten, op papier of het wisbordje: "Ik laat zo het netwerk zien. Schrijf eerst op wat jullie verwachten dat er mis kan gaan, per onderdeel dat je ziet." Dit is voorspellen: een klik later zien ze het netwerk.
Ik leg uit dat wij zo een advies schrijven.
-->

---
clicks: 5
---

# Vijf zwakke plekken in één netwerk

<BeweegwijsNet />

<!--
ONTDEKKEN (0:05 tot 0:08). Ik zeg waarop de klas let: op welke plekken een aanvaller kan zitten. Na elke klik verklaart een leerling waarom die plek een dreiging is en welke eigenschap het raakt.
Eerst laat ik de klas het netwerk lezen (klik 0): wat staat er, wat doet de server, wie zit op de wifi. Bij elke klik komt een merkteken met de zin rechts. Ik vraag bij elke klik eerst: "Welke eigenschap raakt dit? Passief of actief?" voordat ik de eigenschap laat zien.
1: één wifi voor iedereen: een patiënt op dezelfde wifi als de medewerkers kan meekijken (vertrouwelijkheid).
2: alles op één server: de zwakke schakel van L3.1 (beschikbaarheid).
3: beheer op afstand (poort 22) voor elk adres open: een vreemde kan proberen binnen te komen (vertrouwelijkheid en integriteit).
4: een website zonder slotje: meelezen en vervalsen (L4.1, TLS uit L4.2).
5: geen kopie van de dossiers: bij storing of een gewijzigd bestand is er geen terug (beschikbaarheid en integriteit, E2.3).
Er zijn er meer: de leerlingen mogen er een zesde noemen. Geen enkele plek vraagt om een aanval uit te voeren: het gaat om herkennen.
-->

---
layout: statement
build: words
---

# Een advies is een <Marker>keten</Marker>: dreiging, maatregel, grens

<!--
ONTDEKKEN (0:08 tot 0:09). De ontdekking: elke plek heeft een dreiging, een maatregel en een grens. De klas zegt de keten bij plek 3: "vreemde adressen op poort 22 → firewall → wie de laptop van de beheerder overneemt, kan er nog in".
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een netwerk ontwerpen en je keuze uitleggen
- Per dreiging een maatregel met grens adviseren
- Uitleggen wat er daarna nog misgaat

</Stagger>

<!--
DOELEN (0:09 tot 0:10). Na het spel: de klas ziet de keten.
Elk doel heeft een werkwoord en zegt hoe je het laat zien: ontwerpen (schema en keuze, M1), adviseren (dreigingen met maatregel en grens, M2) en uitleggen (restrisico en één rij, M4).
Waarom dit ertoe doet: dit is wat een beveiligingsadviseur doet. Eén advies van een A4, met reden bij elke keuze. En je legt het zelf uit.
-->

---

# Zo loopt de eindopdracht

<Verloop />

<!--
ROUTE (0:10 tot 0:11). Eén zin per fase. "Vandaag deel 1 en deel 2. Ik teken af terwijl ik rondloop, vanaf 0:22 je schema met de eerste dreiging en vanaf 0:32 je maatregelen. Dan stel ik een vraag. Wat je vandaag niet af krijgt, maak je thuis af, ongeveer 25 minuten voor havo, 35 voor vwo. Daarna is er een gesprek van twee minuten per leerling."
Schrijf de inleverdatum en de plek op het bord. De klas vult de datum in bij M3.
Het afspraken-deel: "Het advies lever je in op de afgesproken plek. Wie wat gemaakt heeft, staat erbij. Wat je van anderen of van een AI-hulp gebruikt, schrijf je op. Je moet elke keuze zelf kunnen uitleggen."
-->

---

# Hierop word je beoordeeld

| Onderdeel | Weging |
| --- | --- |
| Ontwerp en keuze | 20 |
| Dreigingsanalyse | 20 |
| Maatregelen en grenzen | 25 |
| Restrisico en afweging | 10 |
| Netwerkkennis: route en lagen | 10 |
| Verzorging en werkwijze | 5 |
| Uitleg in het gesprek | 10 |

<!--
RUBRIC (0:11 tot 0:13). Totaal 100. Elk onderdeel heeft vier niveaus (0 tot 3); op het werkblad staat wat niveau 2 betekent. Ik loop niet alles langs: "Kijk naar de drie zwaarste: maatregelen, ontwerp en dreigingsanalyse."
Het cijfer is 1 + 9 × (punten : 100). De volledige tabel met de niveaus staat in het lesplan, onder Beoordeling.
-->

---
clicks: 5
---

# Beweegwijs, plek 3: ik doe het voor

<div v-click class="les-stap">

**1. Dreiging en plek.** Een vreemd adres probeert in te loggen op de beheerpoort van de server.

</div>

<div v-click class="les-stap">

**2. Eigenschap.** Vertrouwelijkheid en integriteit. Actief.

</div>

<div v-click class="les-stap">

**3. Maatregel.** Firewall: poort 22 alleen voor het adres van de beheerder.

</div>

<div v-click class="les-stap">

**4. Wat het dekt en niet dekt.** Vreemde adressen komen er niet in. Wie de laptop van de beheerder overneemt wel.

</div>

<div v-click class="les-stap">

**5. Restrisico**, wat er dan nog mis kan gaan. Wie zo binnenkomt, kan dossiers lezen of veranderen. Een tweede stap en updates maken die kans kleiner.

</div>

<style>
.les-stap { margin: 0 0 8px; font-size: 24px; }
.les-stap p { margin: 2px 0; }
</style>

<!--
VOORDOEN (0:13 tot 0:16). Eén rij uit het advies, hardop. Per klik zeg ik letterlijk:
Klik 1: "Eerst de dreiging en de plek. De beheerpoort van de server is open voor elk adres. Dus iemand van buiten kan het proberen. Dat staat in de rij met de plek: de server."
Klik 2: "Welke eigenschap? Komt hij erin, dan ziet hij de dossiers en kan hij ze veranderen. Vertrouwelijkheid en integriteit. Hij moet iets doen, dus actief."
Klik 3: "Maatregel: de firewall uit L4.2. Eén regel: poort 22 alleen toelaten voor het adres van de beheerder. De rest geblokkeerd."
Klik 4: "Wat dekt het, wat niet? Het houdt vreemde adressen buiten. Ook met een gelekt wachtwoord komen die er niet in. Maar wie de laptop van de beheerder overneemt, komt er wel door: de firewall leest alleen de koppen internet en transport en ziet het goede adres. Dat staat in de kolom grens."
Klik 5: "En wat kan er dan nog misgaan voor de praktijk? Wie via die laptop binnenkomt, kan dossiers lezen of veranderen. Een tweede stap (E2.3) en updates maken die kans kleiner. Dat kost een extra handeling per keer: dat noem ik apart, als afweging." De grens zegt welke aanval erdoor komt; het restrisico zegt wat er dan misgaat en wat de organisatie ermee doet.
Ik schrijf bij elke klik de rij in de tabel van het werkblad; de leerlingen zien mijn voorbeeld erbij.
Bij elke klik zeg ik uit welke les het onderdeel komt: plek en eigenschap uit L4.1, maatregel en grens uit L4.2. Alleen het restrisico is nieuw.
-->

---
clicks: 1
---

# Welke zin is een goed restrisico?

<Keuze :opties="['De firewall lost alles op', 'Via een overgenomen laptop kan iemand nog dossiers lezen', 'De firewall is te duur', 'Poort 22 bestaat niet']" :goed="1" />

<!--
CONTROLE 2 (0:16 tot 0:17). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: B. Een restrisico is wat er na de maatregel nog mis kan gaan voor de organisatie, en het hoort bij de maatregel.
Wie A kiest, vergeet de grens. Wie C kiest, noemt een nadeel, geen restrisico. Wie D kiest, weet niet meer wat poort 22 was. Dan ga ik terug naar L4.2, slide 4.
Heeft minder dan 80% het goed, dan doe ik slide 9, klik 4 en 5, nog eens samen en zegt een leerling het verschil tussen grens en restrisico.
Wisbordvraag (controle 2b): "Is 'de maatregel kost veel' een grens, ja of nee?" Goed is nee: een grens is wat de maatregel niet tegenhoudt. Wie ja zegt, haalt grens en kosten door elkaar.
-->

---
clicks: 1
---

# Welk antwoord scoort het hoogst bij maatregelen?

<Keuze :opties="['Een firewall', 'Een firewall, want hij houdt vreemden uit', 'Firewall op poort 22 voor vreemden. Grens: overgenomen laptop van de beheerder', 'Alles beveiligen']" :goed="2" />

<!--
CONTROLE 3 (0:17 tot 0:18). Doel 2. Wisbordjes, tegelijk omhoog.
Goed: C. Dat is niveau 2: de maatregel, wat hij dekt en de grens. Voor niveau 3 kies je ook drie soorten maatregelen en weeg je er één af tegen een alternatief.
A en B zijn niveau 1: er staat geen grens bij. Wie D kiest, geeft geen keuze.
Bij een fout antwoord pakt de klas de tabel "Hierop word je beoordeeld" erbij, rij 3.
-->

---

# Deel 1: ontwerp en dreigingen

- Doe stap 1, stap 2 en rij 1 van stap 3
- Vast? Een hint, dan een ander tweetal
- Klaar? Ga verder met stap 3

Eerst twee minuten zonder hulp. Thuis: stap 5, 6 en de rest.

<Timer :minuten="10" />

<!--
PRACTICUM DEEL 1 (0:18 tot 0:28). Mijlpaal 1 om 0:28.
Ik zeg de zes punten, ook voor deel 2 en het afronden: wat (scenario, schema, keuze en de eerste dreiging; daarna de andere dreigingen, maatregelen en restrisico), hoe (in het tweetal, de eerste twee minuten zonder hulp), hoe lang (de timers op de slides), hulp (eerst een hint achteraan op het werkblad, dan een ander tweetal, dan ik), het werk (ik teken af bij M1 en M2; wat niet af is, is thuiswerk) en klaar (in deel 1 stap 3, in deel 2 stap 6). Wie bij controle 3 of 4 onder de 80% zat, doet de eerste rij samen met mij.
CONTROLE 4 (0:18 tot 0:20), schrijf-en-toon. Eerst alleen: "Schrijf op het wisbordje de eerste dreiging van jouw scenario in drie delen: plek, wat doet de aanvaller, welke eigenschap." Op mijn teken omhoog. Ik scan de bordjes: goed als de eigenschap past bij wat de aanvaller doet (lezen is vertrouwelijkheid, veranderen en vervalsen is integriteit, tegenhouden of platleggen is beschikbaarheid). Heeft minder dan 80% het goed, dan geef ik twee voorbeelden op het bord (plek 2 en 4 van Beweegwijs) en volgt nog een bordje.
Dan gaan de wisbordjes weg en werken ze in tweetallen. Ik zeg: "Tekening eerst, dan de keuze, dan de dreigingen."
Mijlpaal 1: teken af terwijl je rondloopt, vanaf 0:22. Het schema, de keuze met één reden en één dreiging kloppen helemaal.
Stel één vraag per tweetal en wissel wie antwoordt: "Waarom kies je deze indeling?" of "Welke eigenschap raakt dit, en passief of actief?"
Kom je niet aan een tweetal toe, kijk M1 dan na op het ingeleverde werk. Dat kost het tweetal geen punten.
-->

---

# Deel 2: maatregelen en wat er overblijft

- Maak stap 3 af: havo vier, vwo vijf
- Bij elke dreiging een maatregel en grens
- Kies minstens twee soorten maatregelen
- Schrijf het belangrijkste restrisico op

<Timer :minuten="12" />

<!--
PRACTICUM DEEL 2 (0:28 tot 0:40). Mijlpaal 2 om 0:40.
Tabel: dreiging, maatregel, welke laag, wat dekt het, wat niet. Soorten: TLS of VPN (L4.2), firewall (L4.2), hash met zout, tweede stap, updates of back-up (E2.3), versleuteling (E2.2).
Mijlpaal 2: teken af terwijl je rondloopt, vanaf 0:32. Er staan minstens drie dreigingen met een maatregel en een grens (de vierde mag thuis), en het restrisico is begonnen.
Stel één vraag per tweetal en wissel wie antwoordt: "Wat blijft er over bij deze maatregel?" of "Waarom deze maatregel en niet een andere?"
Kom je niet aan een tweetal toe, kijk M2 dan na op het ingeleverde werk. Dat kost het tweetal geen punten.
Wie klaar is: het hoofdstuk Netwerkkennis (route van een bezoeker: naam en resolver uit L2.2, koppen en routers uit L1.2 en L2.1, poort en protocol).
Ik bewaak de tijd: bij 0:34 zeg ik "Je hebt minstens twee maatregelen" en bij 0:38 "Schrijf nu je restrisico".
-->

---

# Klopt je advies?

- Elke dreiging heeft een eigenschap
- Elke maatregel heeft een grens
- Je restrisico noemt wat blijft
- Je kunt elke keuze uitleggen

<Timer :minuten="5" />

<!--
AFRONDEN (0:40 tot 0:45). Het tweetal loopt de controlelijst op het werkblad na, schrijft op wat nog moet voor thuis, en bereidt de uitleg voor: één rij uit het advies waar je zelf aan hebt meegewerkt, met de vier vragen.
Wat veel misgaat, en wat ik dan vraag: een maatregel zonder grens ("welke aanval komt er nog doorheen?"); een dreiging zonder plek; "firewall" als antwoord op alles ("welke poort, welk adres?"); een restrisico dat een nadeel is ("is dit wat blijft, of wat het kost?").
-->

---

# Wat neem je mee uit deze les?

1. Welke indeling koos je, en waarom?
2. Noem je zwaarste dreiging, met maatregel en grens.
3. Wat blijft er over na die maatregel?
4. Hoeveel minuten werk heb je thuis nog, en wat?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Het briefje is ook mijn bewijs van wat vandaag is gedaan.
1. Doel 1: client-server, peer-to-peer of cloud met een reden uit functies en gegevens.
2. Doel 2: dreiging, maatregel, grens in één zin.
3. Doel 3: een restrisico dat bij de maatregel hoort.
4. Planning: wat blijft voor thuis (in minuten). Ik gebruik het om de planning te bewaken.
Na de les noteer ik per antwoord het percentage. Is bij een vraag minder dan 80% goed, dan stel ik bij M3 en in het gesprek (M4) juist die regelvraag.
-->

---
layout: end
---

# Lever in en bereid je uitleg voor

Twee minuten, één rij, vier vragen

<!--
AFSLUITING (0:49 tot 0:50). Inleveren: afgesproken plek en uiterlijke datum (zie lesplan). Het gesprek volgt op een moment dat ik zelf kies; ik laat het weten. Vooruitblik: dit sluit het thema Netwerken af.
-->
