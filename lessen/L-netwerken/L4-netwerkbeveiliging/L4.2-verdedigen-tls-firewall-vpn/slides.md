---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "L4.2 Een netwerk beveiligen: TLS, firewall en VPN"
info: Informatica havo/vwo, keuzethema L Netwerken, subdomein L4 Netwerksecurity.
layout: cover
---

# Een netwerk beveiligen

Wat houdt aanvallers tegen?

<!--
Les L4.2. Vorige les: L4.1 (afluisteren, vervalsen, platleggen). Volgende les: L4.3 (eindopdracht).
Klaarleggen: wisbordjes en stiften, werkblad L4.2 (één per leerling), exit-tickets.
Deze les is defensief: we bekijken hoe maatregelen werken en wat ze niet doen.
-->

---
clicks: 1
---

# Het bedrag verandert onderweg. Welke eigenschap?

<Keuze :opties="['Vertrouwelijkheid', 'Integriteit', 'Beschikbaarheid']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1. Ophalen uit L4.1: een tussenstation kan lezen, veranderen en tegenhouden.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Wie A kiest, denkt aan lezen. Wie C kiest, denkt aan tegenhouden: het bericht komt wel aan, maar anders.
Hadden veel briefjes van L4.1 vraag 1 fout, dan laat ik één minuut de animatie van slide 5 van L4.1 zien voordat ik verder ga.
Vervolgvraag: "Welke aanval raakt de beschikbaarheid? En welke maatregel zou je daar bedenken?" Ik maak de overgang: "Vandaag drie maatregelen."
Ophaalvraag uit een eerdere unit, mondeling (L2.1): "Hoeveel adressen heeft een netwerk met /24?" 256. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het antwoord in eigen woorden herhalen. Wie 24 zegt, leest /24 als een aantal: ik zeg in één zin dat n het aantal vaste bits is. Opdracht 2e heeft dit nodig.
-->

---
layout: statement
---

# Jij bent de portier

Je leest alleen de koppen: Van, Aan en de poort.

<!--
ONTDEKKEN (0:03 tot 0:04). Ik vraag eerst: "Wat was een poort ook alweer?" (L1.2: het nummer in de kop transport dat zegt welk programma het stuk krijgt; één antwoord uit de klas is genoeg). Van en Aan staan in de kop internet, de poort in de kop transport. De portier leest alleen die twee koppen en kijkt nooit in het bericht (de kop toepassing).
Ik schrijf op het bord: 443 beveiligd web, 80 gewoon web, 22 beheer op afstand, 25 e-mail versturen, 3389 bureaublad op afstand. De 22, 443 en 3389 zijn nieuw. Het zijn de poorten van de programma's op de server; de poort van de browser (50312 in L1.2) telt hier niet.
-->

---
clicks: 6
---

# Wie laat je binnen? Schrijf het op.

| # | Van | poort | Jouw besluit |
| --- | --- | --- | --- |
| 1 | 203.0.113.7 | 443 web | <span v-click>toelaten</span> |
| 2 | 203.0.113.7 | 22 beheer | <span v-click>blokkeren</span> |
| 3 | 10.0.0.5 (beheerder) | 22 beheer | <span v-click>toelaten</span> |
| 4 | 198.51.100.4 | 80 web | <span v-click>blokkeren</span> |
| 5 | 198.51.100.4 | 443 web | <span v-click>toelaten</span> |
| 6 | 192.0.2.50 | 3389 | <span v-click>blokkeren</span> |

Wens van de school: iedereen mag de beveiligde site (443) zien. Alleen 10.0.0.5 mag beheren (22). De rest niet.

<!--
ONTDEKKEN (0:04 tot 0:09). Tweetallen, drie minuten, op het wisbordje of papier: schrijf per pakketje toelaten of blokkeren, en schrijf daarna de regels die jullie gebruikten.
Ik lees de wens van de school voor. De adressen zijn voorbeeldadressen (reservebereiken uit RFC 5737 en een intern adres).
Daarna klik ik de zes besluiten één voor één en laat ik de klas eerst hun eigen besluit tonen.
Vragen die ik stel: "Welke regel gebruikte je bij 4?" "Wat doe je met een pakketje waar je geen regel voor hebt?" "Staat 'blokkeren' of 'toelaten' onderaan?"
Ik zoek: regels over Van en poort, als lijst, en de regel die zegt "al het andere blokkeren".
-->

---
layout: statement
build: words
---

# Een firewall beslist met <Marker>regels</Marker>

<!--
ONTDEKKEN (0:09 tot 0:10). De ontdekking in één zin: regels over de koppen internet en transport (Van, Aan, poort), door de klas gevonden. Nu de naam: firewall (brandmuur). Kan een apparaat zijn, of software op je eigen computer (E2.3).
Een leerling noemt de onderste regel: "al het andere blokkeren".
Wisbordvraag (controle 1a): "Ziet een firewall of er een virus in het bericht zit, ja of nee?" Goed is nee: hij leest alleen de koppen. Wie ja zegt, ziet een firewall als virusscanner.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Met firewallregels beslissen over een pakketje
- Uitleggen wat het slotje belooft
- Een maatregel kiezen en zijn grens noemen

</Stagger>

<!--
DOELEN (0:10 tot 0:11). Na het spel, omdat de klas de portier zelf was.
Elk doel heeft een werkwoord en zegt hoe je het laat zien: beslissen (controle 2, opdracht 2a, exit-ticket vraag 1), uitleggen (controle 3, exit-ticket vraag 2), kiezen en een VPN uitleggen (controle 4 en 5, exit-ticket vraag 3).
Waarom dit ertoe doet: elke aanval uit L4.1 heeft maatregelen, en elke maatregel heeft een grens. In L4.3 adviseer je zelf.
-->

---
clicks: 8
---

# Van boven naar beneden: de eerste regel die past, wint

<FirewallSpoor />

<!--
UITLEG stap 1 (0:11 tot 0:15). Eén nieuw idee: de volgorde. De klas voorspelt bij elk pakketje eerst "toelaten of blokkeren, welke regel?" en dan klik ik. Ik zeg waarop de klas let: de eerste regel van boven die past. Een leerling verklaart waarom pakketje 4 bij regel 3 uitkomt.
Pakketje 3: regel 1 past niet (poort 22), regel 2 past: toelaten. Pakketje 4: poort 80 past bij geen van de eerste twee, regel 3 (alles blokkeren) wint. Zonder regel 3 weet de firewall niet wat hij moet doen: daarom staat onderaan "al het andere blokkeren".
Ik zeg dat dit de veiligste keuze is: alleen toelaten wat je nodig hebt.
Wat hier nog niet aan bod komt: de inhoud van het pakketje. Een firewall leest hier alleen de koppen internet en transport.
-->

---
clicks: 1
---

# Beheerder 10.0.0.5, poort 22. Wat doet deze firewall?

1. blokkeren, Van elk, poort 22
2. toelaten, Van 10.0.0.5, poort 22
3. toelaten, Van elk, poort 443
4. blokkeren, Van elk, elke poort

<Keuze :opties="['Blokkeren', 'Toelaten', 'Dat hangt van de server af', 'Regel 2 wint: die is preciezer']" :goed="0" />

<!--
CONTROLE 2 (0:15 tot 0:17). Doel 1. Wisbordjes, tegelijk omhoog.
Goed: A. Regel 1 past: elk adres, poort 22. Daar stopt het. De beheerder komt er niet meer in.
Wie B kiest, kijkt naar de beste regel in plaats van de eerste. Wie D denkt dat "preciezer" voorgaat; dat is het misverstand van deze les: alleen de volgorde telt.
Wie C denkt dat het van de server afhangt, vergeet dat niet de server beslist maar de firewall.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 7, pakketje 3, en laat ik een leerling de volgorde van de regels omdraaien.
-->

---
clicks: 4
---

# Wat zegt het slotje (TLS) in je browser?

<SlotBeeld />

<!--
UITLEG stap 2 (0:17 tot 0:21). De echte bank is bank-van-sam.example. Het andere adres is nep. Eén nieuw idee: het slotje (TLS) is drie beloften, met een grens. De klas voorspelt eerst: "Wat betekent het slotje?" Ik zeg waarop de klas let: welke belofte hoort bij welke aanval uit L4.1. Na klik 4 verklaart een leerling wat het slotje van een nepsite wel en niet zegt.
Klik 1: versleuteld. Dat kennen jullie uit E2.2 (HTTPS). Tegen lezen (L4.1).
Klik 2: onveranderd. TLS stuurt bij elk stukje een controlegetal mee. Het lijkt op de hash uit E2.3, maar je kunt het alleen maken met een geheime sleutel die jouw browser en de server samen hebben. De tussenman heeft die niet, dus een verandering valt op. Tegen veranderen.
Klik 3: de naam klopt. Denk aan L2.2: een naam wordt via DNS een adres. Het certificaat hoort bij de naam, niet bij het adres. Wordt je naar een ander adres gestuurd, dan moet dat adres toch een certificaat op de naam laten zien. De server laat een certificaat zien: een bewijs dat een sleutel bij deze naam hoort, ondertekend door een instantie die jouw browser vertrouwt. Een tussenman kan zichzelf bank noemen, maar krijgt geen certificaat op de naam van de bank. Tegen vervalsen.
Klik 4: wat het slotje niet zegt. Een nep-site heeft ook een certificaat, op zijn eigen naam. Het slotje bewijst niet dat de site te vertrouwen is. Kijk dus naar de naam.
TLS is de opvolger van SSL; HTTPS is HTTP met TLS erbij.
Wat hier niet aan bod komt: hoe een certificaat is ondertekend, en de uitwisseling van sleutels (E2.2 deed dat al; vwo: opdracht 6).
-->

---
clicks: 1
---

# Sam ziet een slotje. Wat weet je zeker?

Het adres is inlog-bank-sam.example.

<Keuze :opties="['De site is van de bank', 'De verbinding is veilig en de naam klopt met het certificaat', 'Er staat geen malware op', 'Je gegevens zijn veilig bij de site']" :goed="1" />

<!--
CONTROLE 3 (0:21 tot 0:23). Doel 2. Wisbordjes, tegelijk omhoog.
Goed: B. Het slotje zegt iets over de verbinding en de naam, niet over de bedoeling van de site.
Wie A kiest, leest "slot" als "echt". Dan ga ik terug naar slide 9, klik 4. Wie C of D kiest, denkt dat een slotje de site zelf schoon maakt: de verbinding is veilig, wat de site met jouw gegevens doet is iets anders.
-->

---
clicks: 2
---

# Wie ziet met een VPN je sites?

<Tunnel />

<!--
UITLEG stap 3 (0:23 tot 0:27). Eén nieuw idee: de tunnel. De klas voorspelt eerst: "Wie ziet nu welke sites ik bezoek?" Ik zeg waarop de klas let: wie kan het verkeer nog lezen? Klik 1: met VPN. Na klik 2 verklaart een leerling waarom een VPN je niet anoniem maakt.
Een VPN (virtual private network) maakt een versleutelde verbinding van jouw apparaat naar een server van de VPN-aanbieder. Alles wat je daarna verstuurt, gaat door die tunnel. Café-wifi en provider zien alleen onleesbaar verkeer naar die ene server.
Klik 2: het vertrouwen is verschoven. De VPN-aanbieder ziet nu wat de wifi eerst zag. Een VPN maakt je dus niet anoniem; je kiest wie je vertrouwt.
Andere kant: bedrijven en scholen gebruiken een VPN om thuis op het interne netwerk te komen. Dezelfde tunnel, andere reden.
Wat een VPN niet doet: een site veiliger maken, malware tegenhouden, phishing herkennen.
-->

---
clicks: 1
---

# Je gebruikt een VPN op café-wifi. Wie ziet je sites?

<Keuze :opties="['De café-wifi', 'Niemand', 'De site alleen', 'De VPN-aanbieder']" :goed="3" />

<!--
CONTROLE 4 (0:27 tot 0:28). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: D. De VPN-aanbieder ziet met welke sites je verbinding maakt. De wifi ziet alleen de tunnel.
Wie A kiest, kent het effect niet. Wie B kiest, denkt dat een VPN anoniem maakt. Wie C kiest, mist dat de VPN-server ertussen zit.
Heeft minder dan 80% het goed, dan zet ik slide 11, klik 1 en 2, naast elkaar.
-->

---
clicks: 4
---

# Daan werkt op café-wifi: ik doe het voor

<div v-click class="les-stap">

**1. Dreiging?** Meelezen en vervalsen op de wifi. Vertrouwelijkheid en integriteit.

</div>

<div v-click class="les-stap">

**2. Maatregel?** Alleen sites met een slotje. Eventueel een VPN naar school.

</div>

<div v-click class="les-stap">

**3. Wat dekt het?** Inhoud versleuteld, tussenman herkend aan het certificaat.

</div>

<div v-click class="les-stap">

**4. Wat niet?** Een nepsite met slotje. Malware op de laptop zelf.

</div>

<style>
.les-stap { margin: 0 0 12px; font-size: 26px; }
.les-stap p { margin: 2px 0; }
</style>

<!--
VOORDOEN (0:28 tot 0:31). Ik denk hardop. Bij elke klik zeg ik letterlijk:
Klik 1: "Eerst vraag ik: wat is de dreiging? Daan zit op een wifi die van een vreemde is. Dus iemand kan meelezen en iets veranderen. Dat zijn vertrouwelijkheid en integriteit."
Klik 2: "Welke maatregel hoort daarbij? Het slotje: versleuteld, niet veranderd, de naam klopt. Als hij toch een bestand van school ophaalt, kan een VPN erbij."
Klik 3: "Wat dekt het? De tussenman ziet alleen onzin, en kan zichzelf niet de school noemen, want hij heeft geen certificaat op die naam."
Klik 4: "En wat niet? Een nepsite heeft ook een slotje. En als er al iets kwaadaardigs op zijn laptop staat, helpt een tunnel niet. Elke maatregel heeft een grens, en die noem ik erbij."
Mijn vier vragen: dreiging, maatregel, wat dekt het, wat niet. Die gebruiken jullie nu zelf. Bij klik 3 en 4 laat ik de klas eerst zelf antwoorden.
-->

---
clicks: 1
---

# Welke maatregel helpt niet tegen een tussenman op de wifi?

<Keuze :opties="['Het slotje (TLS) met certificaat', 'Een VPN naar school', 'Een firewall op de server', 'Alleen eigen netwerken gebruiken']" :goed="2" />

<!--
BEGELEIDE INOEFENING (0:31 tot 0:36), CONTROLE 5. Werkblad opdracht 1: ik doe 1a hardop met mijn vier vragen. Wij doen 1b en 1c in tweetallen ("Poort 22 staat in de kop transport. Wat leest de firewall, en wat niet?"). Jij doet 1d alleen; 1d is deze wisbordvraag.
Goed: C. De tussenman zit onderweg, niet bij de server. Een firewall op de server ziet alleen wat bij de server aankomt.
Wie A of B kiest, ziet de maatregel als niet-werkend omdat hij "ingewikkeld" is. Ik vraag: "Waar zit de tussenman, en waar de firewall?" Wie D kiest: dat helpt wel, het is alleen niet altijd mogelijk.
Heeft minder dan 80% het goed, dan doen we 1d samen. Het zelfstandig werken wordt dan korter.
-->

---

# Werk nu zelf verder op het werkblad

- Iedereen: doe 2a-d en 3
- Eerst twee minuten alleen, zonder hulp
- Vast? Eerst een hint, dan je buur
- Klaar? 2e-g, of 5 met computer

Thuis havo: 2e-g en 4. Thuis vwo: 2e-g, 4, 6.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 4 en 5 goed gingen. Anders doe ik eerst 1d samen met de klas.
Ik zeg de zes punten: wat (opdracht 2a tot en met 2d en 3), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer van tien minuten), hulp (eerst een hint achteraan op het blad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (2e tot en met 2g, of 5 met een computer).
Ik loop rond en begin bij de leerlingen die bij de wisbordjes twijfelden. Wie onder de 80% zat, werkt eerst met mij aan 1d. Ik vraag bij opdracht 2 "Hoe controleer je dat?" en bij opdracht 3 "Wat is je volgende stap?".
Huiswerk: havo opdracht 2e tot en met 2g en 4 (ongeveer 6 minuten); vwo opdracht 2e tot en met 2g, 4 en 6 (ongeveer 12 minuten). Opdracht 5 is extra en heeft een computer nodig.
-->

---

# Wat neem je mee uit deze les?

1. Alleen 10.0.0.5 mag bureaublad op afstand (poort 3389). Schrijf de regel. Welke komt als laatste?
2. Noem drie dingen die het slotje belooft.
3. Wat verandert er door een VPN, en wat niet?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
1. Doel 1: "toelaten, Van 10.0.0.5, poort 3389", met als laatste "blokkeren, elk, elk".
2. Doel 2: versleuteld, onveranderd, naam klopt. Bonus: en wat het niet zegt.
3. Doel 3: wie meekijkt verschuift van wifi naar VPN-aanbieder; een VPN maakt een site niet veiliger.
Na de les noteer ik per antwoord het percentage. Is bij een vraag minder dan 80% goed, dan neem ik aan het begin van L4.3 een minuut voor de vier vragen van slide 13 en dat antwoord.
-->

---
layout: end
---

# Ontwerp zelf een netwerk, en beveilig het

Volgende les: de eindopdracht

<!--
AFSLUITING (0:49). Vooruitblik op L4.3: de eindopdracht. De vier vragen van de voordoen (dreiging, maatregel, wat dekt het, wat niet) worden de kolommen van jullie advies. L4.3 begint met een retrieval op deze vier vragen.
-->
