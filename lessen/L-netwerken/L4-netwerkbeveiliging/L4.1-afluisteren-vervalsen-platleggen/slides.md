---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "L4.1 Aanvallen op een netwerk: afluisteren, vervalsen, platleggen"
info: Informatica havo/vwo, keuzethema L Netwerken, subdomein L4 Netwerksecurity.
layout: cover
---

# Aanvallen op een netwerk

Wie zit er onderweg?

<!--
Les L4.1. Vorige les in het thema: L3.1 (client-server, peer-to-peer, cloud). Volgende les: L4.2 (een netwerk beveiligen).
Dit is een conceptuele les over wat aanvallers kunnen, zodat je ze kunt tegenhouden. Er komt geen gereedschap, geen stappenplan en geen opdracht om iets uit te proberen op een echt systeem.
Klaarleggen: wisbordjes en stiften, werkblad L4.1 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Eén server met alles valt uit. Welke eigenschap?

<Keuze :opties="['Vertrouwelijkheid', 'Integriteit', 'Beschikbaarheid']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:02). CONTROLE 1. Ophalen uit L3.1 (zwakke schakel) en E2.1 (drie eigenschappen).
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Wie A kiest, denkt dat het een geheim lekt als niemand er nog bij kan. Wie B kiest, ziet niets dat veranderd is: er is niets onjuist, het is alleen weg.
Vervolgvraag: "Zou je ook iets anders kunnen doen dan de server platleggen?" Ik maak de overgang: "Vandaag kijken we naar wie er onderweg zit."
Ophaalvraag uit een eerdere unit, mondeling (L1.3): "Een zender krijgt geen bevestiging. Wat doet hij na de time-out?" Hij stuurt het stuk opnieuw. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het antwoord in eigen woorden herhalen. Wie "niets" of "wachten" zegt, kent de time-out nog niet: ik zeg het antwoord en laat de klas het herhalen. Ik heb dit straks nodig bij tegenhouden.
-->

---
clicks: 3
---

# Dit leer je in de hele unit

<Stagger :at="1">

- Vandaag: wat een aanvaller kan
- Dan: wat ertegen helpt, en wat niet
- Aan het eind: jij adviseert een organisatie

</Stagger>

<!--
OVERZICHT (0:02 tot 0:03). Voorstructurering: wat L4 oplevert en hoe de drie lessen samenhangen. Bij elke klik komt één punt.
"Vandaag kijken we wat een aanvaller kan. Dan wat ertegen helpt, en wat niet. Aan het eind adviseer je zelf een organisatie." Daarna meteen door naar het briefje van Sam.
-->

---
layout: statement
---

# Sam stuurt een briefje naar de bank

Op het briefje: maak 10 euro over aan Noor. Eén tussenstation is niet te vertrouwen. Wat kan dat allemaal doen? Schrijf het op.

<!--
ONTDEKKEN (0:03 tot 0:06). Het briefje gaat langs drie tussenstations: de wifi en twee routers, dan de bank (E1.6, E1.7). Ik teken de route op het bord.
Tweetallen, twee minuten: "Eén tussenstation is kwaadwillend en wil dwarsliggen. Wat kan dat station allemaal met het briefje doen? Schrijf zoveel mogelijkheden op als je kunt bedenken."
Ik zoek in de antwoorden vier dingen: lezen, veranderen, tegenhouden, een eigen briefje sturen. Ik zeg nog niets. Het gaat om het bedenken, niet om iets uit te voeren.
-->

---
clicks: 4
---

# Wat kan een slecht tussenstation doen?

<BriefReis />

<!--
ONTDEKKEN (0:06 tot 0:10). Ik bedien de slide met klikken en de klas voorspelt eerst. Bij elke klik vraag ik: "Wie noemde dit?"
Klik 1: lezen. "Merken Sam of de bank het?" Nee. Klik 2: veranderen. Klik 3: vervalsen, een eigen briefje met Van: Sam. Klik 4: tegenhouden. Ik zeg erbij dat de zender het alleen merkt doordat de bevestiging uitblijft (L1.3). Hij stuurt na de time-out opnieuw en wordt weer tegengehouden. Tegenhouden lijkt dus op verlies.
Voordat ik afspeel, zeg ik waarop de klas let: wat merken Sam en de bank? Na klik 4 verklaart een leerling waarom tegenhouden op verlies lijkt.
Onderaan verschijnt de eigenschap die geraakt wordt. Voordat ik klik, vraag ik eerst "welke eigenschap?" (E2.1).
Let op: dit is een verhaal over wat een tussenstation kan, geen aanwijzing hoe. Als iemand vraagt hoe dat dan precies gaat: "Dat leren we niet. Wel hoe je het tegenhoudt, volgende les."
-->

---
layout: statement
build: words
---

# Wie onderweg zit, kan <Marker>lezen</Marker>, <Marker>veranderen</Marker> en <Marker>tegenhouden</Marker>

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin, door de klas zelf gevonden. Een pakketje is niet van jou terwijl het onderweg is.
Een leerling noemt de bijbehorende eigenschap bij elk van de drie (E2.1).
L1.2 zei: een router leest alleen de koppen verbinding en internet. Ik zeg: "Dat is een afspraak (L1.1), geen slot. Een slecht station houdt zich er niet aan en kan ook de rest lezen."
Wisbordvraag (controle 1a): "Kan ook de laatste router, vlak voor de bank, een slecht station zijn, ja of nee?" Goed is ja: elk station onderweg kan lezen en veranderen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Aanvallen indelen op eigenschap, passief en actief
- Uitleggen waarom Van niets bewijst
- Uitleggen waarom blokkeren niet altijd helpt

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Na het spel, omdat de klas de drie dingen zelf noemde.
Elk doel heeft een werkwoord en zegt hoe je het laat zien: indelen (controle 2 en opdracht 1), uitleggen in twee zinnen (exit-ticket vraag 2) en uitleggen waarom blokkeren niet altijd helpt (controle 4 en exit-ticket vraag 3).
Waarom dit ertoe doet: een maatregel kiezen kun je pas als je weet wat de aanvaller doet en waar hij zit. Dat is de volgende les.
-->

---
clicks: 2
class: cols-2-slide
---

# Afluisteren laat geen spoor na

<div class="cols-2">
<div>

**Passief**

Kijkt alleen mee. Niemand merkt het.

</div>
<div v-click>

**Actief**

Verandert of stuurt iets. Dat kan opvallen.

</div>
</div>

<v-click>

Afluisteren is passief. Veranderen, vervalsen en tegenhouden zijn actief.

</v-click>

<!--
UITLEG stap 1 (0:12 tot 0:15). Eén nieuw idee: passief of actief. Een passieve aanvaller laat de pakketjes ongemoeid, dus Sam en de bank zien niets: de pakketjes zijn gewoon aangekomen.
Daarom is afluisteren zo gemeen: je ontdekt het niet achteraf. Actief laat soms sporen: een bedrag dat niet klopt, een pakketje dat niet aankomt.
Dit is dieper dan E2.1: daar noemden we afluisteren als bedreiging; hier is het het passieve geval.
Wat hier nog niet aan bod komt: waar de aanvaller zit (wifi, router, kabel) en hoe je het tegenhoudt.
-->

---
clicks: 1
---

# Welke aanval is actief?

<Keuze :opties="['Meelezen op open wifi', 'Een bedrag onderweg veranderen', 'Een kopie van een pakketje bewaren', 'Kijken welke sites iemand opent']" :goed="1" />

<!--
CONTROLE 2 (0:15 tot 0:16). Doel 1. Wisbordjes, tegelijk omhoog.
Goed: B. De rest is meelezen en dus passief.
Wie C kiest, denkt dat een kopie maken iets doet; het pakketje zelf blijft ongemoeid.
Wie D kiest, vindt "kijken welke sites" actief omdat het gericht lijkt. Gericht is niet hetzelfde als iets veranderen.
Heeft minder dan 80% het goed, ga dan terug naar slide 5, klik 1 en 2: wat merken Sam en de bank?
Wisbordvraag (controle 2b): "Iemand gooit een pakketje onderweg weg. Is dat passief, ja of nee?" Goed is nee: passief is alleen meelezen, het pakketje blijft ongemoeid.
-->

---
clicks: 1
---

# Welk pakketje komt echt van Sam?

<div class="pakjes">

**Pakketje 1** &nbsp; Van: Sam &nbsp; Aan: bank

**Pakketje 2** &nbsp; Van: Sam &nbsp; Aan: bank

</div>

<v-click>

Dat zie je niet. Een van de twee komt van een aanvaller. Van vult de afzender zelf in.

</v-click>

<style>
.pakjes p { font-size: 28px; margin: 12px 0; }
</style>

<!--
UITLEG stap 2 (0:16 tot 0:18). Eén nieuw idee: de afzender is een bewering. De klas voorspelt eerst: "Welke is echt?" Niemand kan dat zien. Dat is het punt.
Ik vergelijk het met een brief: ik kan op de envelop een andere naam zetten. Niemand onderweg controleert het.
Het Van staat in de kop internet (L1.2) en de afzender zet het zelf. Gevolgen in het echt: een mail die lijkt van de directeur, een nep-site die lijkt op de echte (ook een DNS-antwoord uit L2.2 is een bewering), een nep-wifi met de naam van het café. Het raakt de integriteit: het bericht is niet van wie het zegt.
Boeken noemen "echtheid van de afzender" soms een vierde eigenschap (authenticiteit). Ik houd het hier bij drie en zeg: "klopt het, ook wat betreft afzender?".
-->

---
clicks: 3
---

# Tussen twee mensen kan een derde zitten

<Tussenman />

<!--
UITLEG stap 2 (0:18 tot 0:20), de tussenman. Bij elke klik hoort één stap; de klas voorspelt eerst wat er komt.
Vóór de eerste klik zeg ik waarop de klas let: wie praat met wie? Na klik 3 verklaart een leerling waarom Sam en de bank niets merken.
Klik 1: Sam stuurt naar de "bank" maar praat met de tussenman. Klik 2: hij praat ook met de echte bank. Beiden denken dat alles gewoon is. Klik 3: hij kan alles lezen, veranderen of weggooien.
Naam: man-in-the-middle, in het Nederlands "tussenman". Het is de combinatie van wat de klas zelf bedacht: lezen, veranderen, vervalsen.
Wat hier niet aan bod komt: hoe de tussenman erin komt (niet nodig) en hoe je hem herkent. Dat is de volgende les (certificaat).
-->

---
clicks: 1
---

# Zonder beveiliging: wat kan de tussenman?

<Keuze :opties="['Alleen meelezen', 'Alleen tegenhouden', 'Niets, hij heeft geen sleutel', 'Lezen, veranderen en tegenhouden']" :goed="3" />

<!--
CONTROLE 3 (0:20 tot 0:21). Doel 2. Wisbordjes, tegelijk omhoog.
Goed: D. Zonder afspraken (nog geen versleuteling, geen controle van de afzender) kan hij alles.
Wie A of B kiest, ziet maar één van de drie. Dan ga ik terug naar slide 5.
Wisbordvraag (controle 3b): "Een server is traag door drukte. Is dat een tussenman, ja of nee?" Goed is nee: een tussenman zit tussen twee partijen en speelt beide kanten.
Wie C kiest, denkt direct aan versleuteling uit E2.2. Ik zeg: "Goed idee, dat is volgende les. Maar waar komt die sleutel vandaan? Als hij tussen jullie zit, geeft hij Noor zijn eigen sleutel." Ik laat dat even hangen.
-->

---
clicks: 3
---

# Een server kan maar zoveel verzoeken aan

<Overbelasting />

<!--
UITLEG stap 3 (0:21 tot 0:25). Eén nieuw idee: platleggen met nepverzoeken. De klas voorspelt eerst.
Ik zeg waarop de klas let: welke stippen vallen weg? Na klik 3 verklaart een leerling waarom blokkeren in klik 2 wel helpt en in klik 3 niet.
Klik 1: één afzender stuurt er 30 nep bij: er past er maar 10, en de echte klanten verdwijnen tussen de nepverzoeken. "Hoeveel van de zes echte klanten komt er nog door?" Ongeveer twee.
Vóór klik 2 vraag ik: "Wat doe je als beheerder?" Het ene adres blokkeren: klik 2, weer goed. Dit heet denial of service (DoS, "weigering van dienst").
Vóór klik 3 vraag ik: "Wat als de nepverzoeken van 30 verschillende afzenders komen?" Klik 3. Dat heet gedistribueerd (DDoS): vaak komen de verzoeken van besmette apparaten van gewone mensen. Blokkeren per adres helpt niet meer: je blokkeert ook echte klanten en het zijn er te veel.
Ik koppel dit aan L1.4: dit is de volle rij van de router, nu bij een server: wat niet past, valt weg, echte klanten en nepverzoeken door elkaar. Opnieuw sturen (L1.3) helpt niet, het is extra aanbod. Ik koppel het ook aan L3.1: de zwakke schakel is ook het doelwit.
Ik geef geen details over hoe je zo'n aanval start of welke programma's er bestaan: dat is geen leerstof en in Nederland strafbaar (zie Materiaal).
-->

---
clicks: 1
---

# Nepverkeer komt van 1000 adressen. Waarom helpt blokkeren niet?

<Keuze :opties="['Je blokkeert ook echte klanten', 'Het is niet toegestaan', 'Het werkt altijd', 'Het verkeer is versleuteld']" :goed="0" />

<!--
CONTROLE 4 (0:25 tot 0:26). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: A. Nepverzoeken en echte verzoeken lijken op elkaar; per adres blokkeren raakt ook gewone klanten en kost veel werk.
Wie B kiest, antwoordt over de wet, niet over de techniek. Wie C kiest, denkt aan één afzender (klik 2). Wie D haalt versleuteling erbij zonder dat het ertoe doet.
Mondelinge vervolgvraag: "Waarom is een drukke actiedag moeilijk te onderscheiden van een aanval?" (de pakketjes zien er hetzelfde uit).
Wisbordvraag (controle 4b): "Een server valt uit door een stroomstoring. Is dat platleggen, ja of nee?" Goed is nee: platleggen is nepverkeer, geen storing.
-->

---
clicks: 4
---

# Café-wifi en bankieren: ik doe het voor

<div v-click class="les-stap">

**1. Waar zit de aanvaller?** Op de wifi van het café, tussen telefoon en router.

</div>

<div v-click class="les-stap">

**2. Wat doet hij?** Hij leest alles wat niet versleuteld is.

</div>

<div v-click class="les-stap">

**3. Welke eigenschap?** Vertrouwelijkheid.

</div>

<div v-click class="les-stap">

**4. Passief of actief?** Passief: je merkt niets.

</div>

<style>
.les-stap { margin: 0 0 12px; font-size: 26px; }
.les-stap p { margin: 2px 0; }
</style>

<!--
VOORDOEN (0:26 tot 0:30). Ik denk hardop. Bij elke klik zeg ik letterlijk:
Klik 1: "Eerst vraag ik: waar zit hij? Mijn pakketje gaat van mijn telefoon naar de wifi van het café. Wie op die wifi kan meekijken, zit dus aan het begin van de route."
Klik 2: "Wat doet hij? Hij leest alleen. Hij verandert niets en houdt niets tegen. Een bank versleutelt de verbinding; hoe dat helpt, zie je in L4.2."
Klik 3: "Welke eigenschap? Een vreemde ziet wat hij niet mag zien: vertrouwelijkheid. Er is niets veranderd en alles komt nog aan."
Klik 4: "Passief of actief? Hij raakt het pakketje niet aan, dus passief. Daarom merk ik het nooit."
Dan: "Mijn vier vragen: plek, wat doet hij, eigenschap, passief of actief. Die gebruiken jullie nu zelf." Bij klik 3 en 4 laat ik de klas het antwoord eerst zeggen.
-->

---
clicks: 1
---

# Nep-wifi met de naam van het café. Welke eigenschap raakt het?

<Keuze :opties="['Alleen beschikbaarheid', 'Alleen vertrouwelijkheid', 'Vertrouwelijkheid en integriteit', 'Niets, wifi is veilig']" :goed="2" />

<!--
BEGELEIDE INOEFENING (0:30 tot 0:36), CONTROLE 5. Werkblad opdracht 1: ik doe 1a hardop met mijn vier vragen. Wij doen 1b in tweetallen. Jij doet 1c en 1d alleen.
Deze vraag is 1d. Wisbordjes, tegelijk omhoog. Goed: C. Alles loopt via de aanvaller (tussenman): hij kan lezen en veranderen.
Wie B kiest, ziet alleen het meelezen. Ik vraag dan: "Kan hij ook iets aanpassen?" Wie A kiest, kijkt naar platleggen, niet naar tussenmannen. Wie D vertrouwt de naam: dat is het punt van slide 10.
Heeft minder dan 80% het goed, dan doen we 1d samen met de vier vragen. Het zelfstandig werken wordt dan korter.
-->

---

# Werk nu zelf verder op het werkblad

- Iedereen: doe 2 en 3a-c
- Eerst twee minuten alleen, zonder hulp
- Vast? Eerst een hint, dan je buur
- Klaar? 3d, of 5 met computer

Thuis havo: 3d. Thuis vwo: 3d-f en 4.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 4 en 5 goed gingen. Anders doe ik eerst 1d samen met de klas.
Ik zeg de zes punten: wat (opdracht 2 en 3a tot en met 3c), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer van tien minuten), hulp (eerst een hint achteraan op het blad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (3d, of 5 met een computer).
Ik loop rond en begin bij de leerlingen die bij de wisbordjes twijfelden. Wie onder de 80% zat, werkt eerst met mij aan 1d. Ik vraag bij opdracht 2 "Wat is je volgende stap?" en bij 3a tot en met 3c "Hoe controleer je dat?".
Huiswerk: havo opdracht 3d (3 minuten); vwo opdracht 3d tot en met 3f en 4 (ongeveer 13 minuten). Opdracht 5 is extra en heeft een computer nodig.
-->

---

# Wat neem je mee uit deze les?

1. Noem drie dingen die een tussenstation kan doen. Welke eigenschap raakt elk?
2. Waarom bewijst "Van: Sam" niets?
3. Waarom lijkt een drukke dag op een aanval?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
1. Doel 1: lezen (vertrouwelijkheid, passief), veranderen (integriteit, actief), tegenhouden (beschikbaarheid, actief). Vervalsen mag als vierde.
2. Doel 2: de afzender vult het zelf in, niemand onderweg controleert het.
3. Doel 3: echte klanten en nepverzoeken zien er hetzelfde uit; bij veel afzenders is blokkeren per adres geen oplossing.
Na de les noteer ik per antwoord het percentage. Is bij vraag 1 minder dan 80% goed, dan begin ik L4.2 met een minuut van de animatie op slide 5. Is dat bij vraag 2 of 3, dan neem ik aan het begin van L4.2 een minuut om dat antwoord nog eens te zeggen.
-->

---
layout: end
---

# Wat helpt tegen welke aanval?

Volgende les: een netwerk beveiligen

<!--
AFSLUITING (0:49). Vooruitblik op L4.2: "Tegen lezen, veranderen, vervalsen en platleggen: welke maatregel past bij welke?" L4.2 begint met een portier die alleen de buitenkant van een pakketje ziet.
-->
