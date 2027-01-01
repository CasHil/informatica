---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "L2.2 DNS: van een naam naar een IP-adres"
info: Informatica havo/vwo, keuzethema L Netwerken, subdomein L2 Internet.
layout: cover
---

# DNS: van een naam naar een IP-adres

Wie weet het adres bij een naam?

<!--
Les L2.2. Vorige les: L2.1 IP-adressen en routes. Volgende les: L3.1 Client-server, peer-to-peer en de cloud.
Klaarleggen: wisbordjes en stiften, werkblad L2.2 (één per leerling), exit-tickets.
Voorkennis: DNS als telefoonboek dat een naam in een adres omzet, met een foutmelding als de naam er niet in staat (E1.7); het adres waarop routers de langste passende regel kiezen (L2.1); de rij die vol raakt (L1.4). De hiërarchie (wortelserver, .nl, domein) heeft alleen de vwo-klas van E1.7 één keer gezien. Resolver, geheugen en TTL zijn voor alle leerlingen nieuw.
L2.1 beloofde: als veel leerlingen bij het exit-ticket van L2.1 vraag 3 (langste regel) fout hadden, eerst één minuut daarover, vóór de ophaalvraag.
-->

---
clicks: 1
---

# Een naam staat niet in het DNS-boek. Wat gebeurt er?

Dit ken je uit de kernles over DNS.

<Keuze :opties="['De router kiest een ander adres', 'Het pakketje wordt toch verstuurd', 'De computer maakt zelf een adres', 'Je krijgt geen adres: server niet gevonden']" :goed="3" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit E1.7. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog, daarna klik ik.
Goed: D. Zonder adres kan er geen pakketje met een Aan worden gemaakt, dus de browser meldt dat de server niet gevonden is.
Wie A kiest, denkt dat een router namen kan oplossen: dat deed R1 in het rollenspel van E1.7 niet. Wie B kiest, vergeet dat Aan een adres moet zijn. Wie C kiest, denkt dat een computer zelf adressen bedenkt: wie het netwerk beheert, geeft de adressen uit (L2.1).
Tweede vraag, mondeling, uit L1.4: "Wat gebeurt er met een pakketje als de rij van een router vol is?" (het valt weg). Ik wacht minstens drie seconden en kies een leerling met een naamstokje; een tweede leerling zegt het in eigen woorden. Wie "het wacht langer" zegt, denkt aan een rij die nooit vol raakt. Dan herhaal ik dat er een vast aantal plekken is. Dat heb ik straks nodig bij de loketten.
Ik koppel door: "Er zijn ruim vierhonderd miljoen domeinnamen. Wie heeft het boek met al die namen?" (411,6 miljoen aan het eind van Q3 2026; het aantal wisselt per kwartaal; zie Materiaal.) Bron: Verisign, The Domain Name Industry Brief (DNIB), Q3 2026 (dnib.com).
Heeft minder dan 80% het goed, dan ga ik één minuut terug naar het telefoonboek van E1.7.
-->

---
layout: statement
build: lines
clicks: 1
---

# Niemand heeft het hele telefoonboek

Vier loketten weten elk een stukje.

<!--
ONTDEKKEN (0:03 tot 0:05). Ik zeg: "Het boek met alle namen staat niet op één computer. Er zijn vier loketten, elk weet een klein stukje. Jullie moeten het adres van www.fietsclub.example vinden. Je begint bij loket P."
Ik vraag eerst: "Waarom zou één computer dat boek niet kunnen hebben?" Ik laat twee antwoorden komen (te groot, te druk, valt uit, wie bepaalt wat erin staat). Ik koppel dat aan L1.4: één rij die vol raakt is precies wat je dan krijgt.
Ik zeg nog niets over servers of hiërarchie.
-->

---
clicks: 3
---

# Welk loket geeft het adres?

<Loketten />

<!--
ONTDEKKEN (0:05 tot 0:10). Op het scherm staan de vier loketten. Vóór de eerste klik, 2 minuten in tweetallen op het wisbordje: "In welke volgorde bezoek je de loketten? Welk loket geeft het adres?"
Verwacht: P, R, T. Wie P, R, T zegt, mag uitleggen waarom: "Het eindigt op .example, dus naar R. Dan fietsclub, dus naar T."
Ik zeg waarop de klas let: welk loket een verwijzing geeft en welk een adres. Klik 1 tot 3 laten de stappen zien. Ik vraag steeds: "Welke regel gebruik je?"
Dan zonder klikken, op het wisbordje: "En mail.fietsclub.example? In welke volgorde?" (dezelfde route: P, R, T, nu met de regel mail).
Ik vraag: "Welk loket kende het adres? Welk loket kende alles?" Antwoord: alleen T gaf een adres, geen enkel loket kende alles.
Een leerling verklaart hoe hij de naam las: van rechts naar links. Ik noem het nog niet DNS-hiërarchie.
Wisbordvraag (controle 1a), terwijl de loketten nog op het scherm staan: "Bij welk loket hoort bakkerij.example?" Goed is U, dat staat bij loket R. Wie T zegt, kijkt naar de naam die net aan bod kwam.
-->

---
layout: statement
build: words
---

# Lees de naam van <Marker>rechts naar links</Marker>

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin, met de tweede helft erbij: elk loket wijst het volgende aan. Nu geef ik de namen en koppel ik ze aan E1.7: loket P is de wortelserver (kent alleen de uiteinden, zoals .nl en .com). Loket R is de server van het topniveaudomein, hier .example, in het echt .nl. Loket T is de server van het domein zelf. Samen heet dit DNS: het is de hiërarchie, een boom van servers.
In het echt zijn er 13 adressen voor wortelservers (letters a tot en met m), met samen meer dan duizend machines verspreid over de wereld (bron: root-servers.org).
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De servers in de juiste volgorde noemen
- Uitleggen waarom de tweede keer sneller gaat
- Het adres na een verhuizing voorspellen

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Waarom dit ertoe doet: elke app die je opent, begint met een naam opzoeken. Wie dit snapt, begrijpt waarom een site soms nog "op het oude adres" staat na een verhuizing en waarom DNS niet bij elk bezoek een rondreis maakt.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 controleren we met controle 1 en 4, doel 2 met controle 2, doel 3 met controle 3. Alle drie komen terug in het exit-ticket.
-->

---
clicks: 8
---

# Een resolver zoekt de naam voor je op

<DnsKetting />

<!--
UITLEG stap 1 en VOORDOEN (0:12 tot 0:18). Eén nieuw idee: jouw telefoon vraagt het niet zelf rond, een resolver doet het zoekwerk. Dat is de DNS-server die je school, thuisrouter of provider instelt.
Drie zinnen bij elk bericht, steeds dezelfde: "Wie vraag ik? Wat weet die? Verwijst hij door of geeft hij een adres?" De klas voorspelt eerst: vóór klik 2 vraag ik "welke server vraagt de resolver als eerste?" (de wortelserver, de enige die hij altijd kent).
Klik 1: "Jij weet alleen de naam. Jij vraagt de resolver." Klik 2: "De resolver begint bij de wortelserver, net als jullie bij loket P." Klik 3: "De wortelserver kent geen adres, wel wie .example kent: een verwijzing." Klik 4 en 5: "Dezelfde vraag aan de .example-server, weer een verwijzing, nu naar fietsclub.example." Klik 6 en 7: "De server van het domein kent het adres. Dit is het eerste bericht dat een adres bevat, in het blauw." Klik 8: "De resolver geeft het adres aan jou." Dat adres is het Aan dat de routers uit L2.1 gebruiken.
De klas let op de blauwe berichten, want alleen daarin staat een adres. Na klik 3 verklaart een leerling waarom de wortelserver geen adres geeft. Vanaf klik 4 laat ik de klas de drie zinnen meezeggen. Acht berichten: vier heen, vier terug.
Bij klik 8 zeg ik erbij dat de volgorde uit de naam komt, van rechts naar links: .example, dan fietsclub, dan www.
Het geheugen van de resolver komt hier nog niet aan bod.
-->

---
clicks: 1
---

# In welke volgorde zoekt de resolver?

Naam: www.bakkerij.example. De resolver weet nog niets.

<Keuze :opties="['domeinserver, .example-server, wortelserver', '.example-server, wortelserver, domeinserver', 'wortelserver, .example-server, domeinserver', 'wortelserver, domeinserver, .example-server']" :goed="2" />

<!--
CONTROLE 1 (0:18 tot 0:19). Wisbordjes, tegelijk omhoog, dan klikken. Goed: C. De resolver begint bij de wortelserver, dan de server van het topniveaudomein, dan de server van het domein.
Wie A kiest, begint bij de naam (links) in plaats van het eind (rechts): dan ga ik terug naar slide 5, "van rechts naar links". Wie B kiest, kent de wortel maar slaat de volgorde over. Wie D kiest, leest de naam in de goede richting maar begint met het domein.
Heeft minder dan 80% het goed, dan zet ik de naam op het bord en teken ik per stuk een pijl van rechts naar links.
Twee wisbordvragen erachteraan. Controle 1b: "Is jouw telefoon de resolver, ja of nee?" Goed is nee: de resolver zoekt voor je. Controle 1c: "De wortelserver zegt: vraag de .example-server. Is dat een verwijzing of een adres?" Goed is verwijzing.
-->

---
clicks: 2
---

# Noor vraagt dezelfde naam een minuut later

<DnsKetting scenario="antwoord" />

<!--
UITLEG stap 2 (0:19 tot 0:21). Eén nieuw idee: het geheugen (de cache). Noor vraagt een minuut later dezelfde naam. Vóór klik 1 vraag ik: "Hoeveel servers moet de resolver nu vragen?"
Klik 1: Noor vraagt. Klik 2: de resolver heeft het adres onthouden en antwoordt meteen. Twee berichten in plaats van acht.
Ik zeg nadrukkelijk dat de resolver niet alleen het adres onthoudt, maar alles wat hij leert, ook wie hij moet vragen. Dat staat op de volgende slide als vraag.
-->

---
clicks: 1
---

# Noor vraagt mail.fietsclub.example. Hoeveel berichten?

De resolver zocht net www.fietsclub.example op en onthield alles. Tel vraag en antwoord apart.

<Keuze :opties="['2', '4', '6', '8']" :goed="1" />

<!--
CONTROLE 2 (0:21 tot 0:22). Wisbordjes, dan klikken. Goed: B (4). Noor vraagt de resolver (1), de resolver vraagt direct de server van fietsclub.example (2), die antwoordt (3), de resolver antwoordt Noor (4). Wortel en .example slaat hij over: hij onthield wie fietsclub.example kent.
Wie A kiest (2), denkt dat de naam hetzelfde is; het is een andere naam, dus het adres staat niet in het geheugen. Wie C kiest (6), vraagt ook nog de .example-server. Wie D kiest (8), onthoudt niets.
Heeft minder dan 80% het goed, dan laat de volgende slide het zien en vraag ik daarna opnieuw.
-->

---
clicks: 4
---

# Wortel en .example sla je over

<DnsKetting scenario="verwijzing" />

<!--
UITLEG stap 2 (0:22 tot 0:24). De aanwijzing bij controle 2. Eerst voorspel ik met de klas, dan klik ik. Klik 1: Noor vraagt. Klik 2: de resolver vraagt meteen de server van fietsclub.example, want hij onthield wie dat is. Klik 3: de domeinserver geeft het adres van mail. Klik 4: Noor krijgt het adres.
Daardoor krijgen de wortelservers van de wereld niet bij elk bezoek een vraag. Dat scheelt enorm verkeer: denk aan L1.4, één rij die vol raakt.
Ik zeg hardop: "Hoe vaker de resolver iets al weet, hoe minder hij rondvraagt." Daar komt iets bij: onthouden kan ook verkeerd gaan. Dat is de volgende stap.
-->

---
clicks: 5
---

# Hoe lang onthoudt de resolver een adres?

TTL is de tijd dat de resolver een adres onthoudt.

<TtlLijn />

<!--
UITLEG stap 3 (0:24 tot 0:28). Eén nieuw idee: elk antwoord heeft een TTL (time to live), de tijd in seconden dat de resolver het mag onthouden. Hier 3600 seconden, dus een uur. Daarna vergeet hij het en vraagt opnieuw.
Vóór elke klik voorspelt de klas: "Welk adres krijgt Noor?" De klas let op het tijdstip van de wijziging en dat van het einde van de TTL. Na klik 3 verklaart een leerling waarom Noor nog het oude adres krijgt. Klik 1: de resolver onthoudt .50 tot 11:00. Klik 2: om 10:20 verhuist de fietsclub naar .60. Klik 3: Noor vraagt om 10:30: de resolver heeft nog .50 onthouden en geeft dat. Klik 4: om 11:00 is de TTL op. Klik 5: Daan vraagt om 11:05: nu krijgt hij .60.
Boodschap: een verhuizing werkt niet meteen overal. Wie snel wil verhuizen, zet de TTL vooraf laag. Daar gaan opdracht 3d en 3e over.
Ik noem kort, zonder het uit te werken, dat de domeinserver de resolver niet laat weten dat er iets is veranderd.
-->

---
clicks: 1
---

# Het adres wijzigt om 10:20. Wat krijgt Noor om 10:50?

De resolver leerde het adres om 10:00. De TTL is 1 uur.

<Keuze :opties="['Het oude adres', 'Het nieuwe adres', 'Geen adres', 'Eerst oud, dan nieuw']" :goed="0" />

<!--
CONTROLE 3 (0:28 tot 0:30). Wisbordjes, dan klikken. Goed: A. De TTL loopt tot 11:00, dus om 10:50 geeft de resolver nog het oude adres, ook al is het adres om 10:20 gewijzigd.
Wie B kiest, denkt dat de resolver wijzigingen ziet: hij vraagt pas na de TTL opnieuw. Wie C kiest, denkt dat de resolver na een wijziging geen adres meer heeft. Wie D kiest, denkt in twee stappen; er is maar één antwoord per vraag.
Heeft minder dan 80% het goed, dan klik ik de tijdlijn van de vorige slide nog eens door, nu met de vraag bij elke klik: "wat zou de resolver nu zeggen?"
-->

---
clicks: 1
---

# Samen: zoek het adres op je werkblad

Opdracht 1. Op je blad staan de loketten van net, plus loket U.

Bij welk loket stopt het zoeken van www.bakkerij.test? Schrijf de letter op je wisbordje.

<v-click>

**Bij loket S.** Daar staat niets over bakkerij.

</v-click>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:30 tot 0:35). Ik doe 1a voor (1 minuut): "shop.bakkerij.example. Eindigt op .example, dus P zegt: naar R. R: bakkerij, dus naar U. U: shop, dat is 198.51.100.21."
Wij doen 1b in tweetallen (2 minuten): mail.fietsclub.example. Jij doet 1c alleen (2 minuten): www.bakkerij.test, met een verrassing: het loket S heeft alleen klas en geen bakkerij.
Dan komt het wisbordje, met de vraag op de slide: bij welk loket stopt het zoeken van www.bakkerij.test? Goed: S. De klik toont het antwoord: klik pas als alle bordjes omhoog zijn.
Wie V schrijft, volgt de regel van klas voor een andere naam. Wie U schrijft, kijkt niet naar .test. Wie P schrijft, denkt dat het eerste loket alles moet weten.
Heeft minder dan 80% het goed, dan doe ik opdracht 1c klassikaal.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: doe 2a-c, 3a-c en 4
- Vwo: doe 2c, 2d, 3a-c, 5
- Eerst twee minuten alleen, zonder hulp
- Vast? Eerst een hint, dan je buur

Lastig? Doe eerst 1d. Klaar? 3d en 3e. Thuis: 6 en de rest.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:47). Begin pas als controle 3 en 4 goed gingen. Anders doe ik opdracht 1c klassikaal, daarna 1d als steun, en kort ik de tijd in tot 9 minuten.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 3d en 3e, daarna 6).
De hints staan achteraan op het werkblad. Helpt een hint niet, dan vraagt de leerling de buur en daarna mij.
Wie bij controle 3 of 4 fout had, werkt eerst met mij aan opdracht 1d. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Huiswerk is opdracht 6 (Python) en wat niet af is. Wie thuis geen computer heeft, doet 6a op papier.
-->

---

# Wat neem je mee uit deze les?

1. Zet in de juiste volgorde voor www.bakkerij.example: domeinserver, wortelserver, .example-server.
2. Waarom gaat de tweede opzoeking van dezelfde naam sneller?
3. De TTL is 1 uur. Na 20 minuten verandert het adres. Welk adres krijg je na 40 minuten?

<!--
EXIT-TICKET (0:47 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1. wortelserver, .example-server, domeinserver (doel 1). 2. De resolver onthoudt het antwoord en vraagt geen servers meer (doel 2). 3. Het oude adres, want de TTL loopt nog 20 minuten (doel 3).
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 3, dan begin ik L3.1 met één minuut over het geheugen van de resolver en de TTL.
-->

---
layout: end
---

# Wie is de server en wie vraagt?

Volgende les: client-server, peer-to-peer en de cloud

<!--
AFSLUITING (0:49). Vooruitblik op L3.1. DNS is een mooi voorbeeld: jouw telefoon vraagt, een server antwoordt. Is dat altijd zo? En wie draait al die servers?
-->
