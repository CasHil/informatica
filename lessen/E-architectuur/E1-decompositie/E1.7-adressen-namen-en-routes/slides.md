---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "E1.7 Adressen, namen en routes op internet"
info: Informatica havo/vwo, domein E Architectuur, subdomein E1 Decompositie.
layout: cover
---

# Adressen, namen en routes op internet

Hoe vindt een pakketje zijn weg?

<!--
Les E1.7. Vorige les: pakketjes en lagen (E1.6). Volgende les: hoe een website op je scherm komt (E1.8).
Klaarleggen: de rolkaarten (zeven rollen, afgedrukt), briefjes voor de pakketjes, wisbordjes, werkblad E1.7, exit-tickets.
Vóór de bel geef ik zeven leerlingen een rol en zet ik de opstelling in het lokaal klaar (zie lesplan, Uitleg in kleine stappen).
De kaart van Sam vouw ik om, zodat hij alleen ronde 1 leest. De kaart van DNS houd ik zelf tot na ronde 1.
-->

---
clicks: 1
---

# Wat stond er op de buitenkant van elk pakketje?

Denk aan het pakketjesspel van vorige les.

<Keuze :opties="['Alleen de boodschap', 'De hele route die het neemt', 'Voor wie, van wie en welk stuk', 'Hoe snel het moet aankomen']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophaalvraag uit E1.6. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: C (Aan, Van en het stuknummer, zoals in E1.6). Wie B kiest, denkt dat de afzender de hele route bepaalt: dat is precies wat we straks onderzoeken.
Wie A kiest, vergeet de buitenkant van het pakketje. Wie D kiest, verwart de buitenkant met een snelheid. Tweede vraag mondeling, uit C4.1: "Een byte heeft acht bits. Wat is het grootste getal dat erin past?" (255). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie 256 of 8 zegt: ik laat de rij 2, 4, 8 tot 256 zien.
Was bij vraag 2 van het exit-ticket van E1.6 minder dan 80% goed, dan stel ik eerst mondeling de vraag "Een stuk mist. Wat vraagt de ontvanger opnieuw?" (alleen dat stuk).
Ik koppel door: "Straks gaat het om de ontvanger: wat schrijf je daar eigenlijk op?"
-->

---
layout: statement
build: lines
clicks: 1
---

# Sam wil example.com bereiken

Zeven spelen mee. Kijk je? Schrijf op wie de hele route kent.

<!--
ONTDEKKEN (0:04 tot 0:12). Rollenspel met de zeven rolkaarten: Sam, DNS, R1, R2, R3, R4 en de server.
De rest van de klas kijkt en heeft een opdracht: "Wie wist de hele route? Schrijf het op."
Ronde 1 (3 minuten): Sam krijgt het briefje "Stuur Hoi naar example.com", schrijft Aan: example.com en geeft het aan R1. R1 heeft alleen een tabel met adressen en kan niets met een naam. Ik laat het even vastlopen en vraag de klas: "Wat mist er?"
Ik zeg zelf niet dat het een telefoonboek is. Ik wacht tot iemand het zegt en geef dan het boek aan de DNS-leerling.
Het adres 203.0.113.80 is een voorbeeldadres: het echte example.com heeft een ander adres. Dat zeg ik één keer hardop.
Ronde 2 (3 minuten): Sam vraagt het adres, schrijft Aan: 203.0.113.80 en het pakketje gaat van hand tot hand. Elke router leest alleen zijn tabel.
Ronde 3 (1 minuut): R2 gaat zitten. Wat doet R1?
Nabespreking (1 minuut): de kijkers zeggen wat ze zagen. Ik klik pas op de volgende slide als iemand zelf "niemand kende de hele route" heeft gezegd.
-->

---
layout: statement
build: words
---

# Een naam is geen adres. Niemand kent <Marker>de hele route</Marker>

<!--
ONTDEKKEN (0:12). De ontdekking in twee zinnen, uit de monden van de klas. Nu krijgen de twee dingen een naam:
het telefoonboek heet DNS, en wat de routers deden heet routeren. Eerst de adressen zelf.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen wat IPv4 is en waarom IPv6
- Met DNS een naam omzetten in een adres
- Een pakketje volgen langs de routers

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Waarom: bijna alles wat je op je telefoon doet begint met een adres opzoeken en een route die je zelf nooit ziet.
Per doel staat het werkwoord op de slide, de rest zeg ik: je laat het zien door bij 198.51.100.256 te zeggen of het kan, het adres van school.example.nl op te zoeken en bij een pakketje de volgende router aan te wijzen.
Doel 1 controleren we met controle 1 en 2, doel 2 met controle 3, doel 3 met controle 4 en 5.
-->

---
clicks: 2
---

# Een IPv4-adres bestaat uit vier getallen

<Adres />

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: de vorm van het adres. We kijken eerst alleen.
Klik 1: "Vier getallen met punten ertussen." Klik 2: "Elk getal past in één byte, dat zijn 8 bits. Wie weet nog hoeveel waarden dat zijn?" (256, van 0 tot en met 255).
Deze adressen (192.0.2.x, 198.51.100.x en 203.0.113.x) zijn bij afspraak gereserveerd voor voorbeelden. Ze horen bij geen enkele echte computer, dus ik gebruik ze de hele les.
Ik koppel dit aan E1.6: dit is wat de laag internet als Aan en Van op het pakketje zet. IP is de naam van de afspraak over deze adressen; de 4 is de versie.
Ik laat het netwerkdeel, het apparaatdeel en privéadressen nog weg.
-->

---
clicks: 1
---

# Welk adres kan geen IPv4-adres zijn?

<Keuze :opties="['192.0.2.17', '198.51.100.256', '203.0.113.9', '203.0.113.250']" :goed="1" />

<!--
CONTROLE 1 (0:16 tot 0:17). De bordjes gaan tegelijk omhoog, daarna klik ik. Goed: B, want 256 past niet in één byte (het grootste getal is 255).
Wie A of C kiest, denkt dat een kort getal of een getal met één cijfer ongeldig is. Dan ga ik terug naar slide 6, klik 2.
Wie D kiest, vindt 250 te groot: 250 is kleiner dan 255.
Heeft minder dan 80% het goed, dan doe ik twee voorbeelden op het bord (3.14.15 mag niet: te weinig getallen; 10.0.0.300 mag niet: te groot).
Meteen daarna, duim omhoog of omlaag: "Is school.example.nl een IPv4-adres?" (nee)
-->

---
clicks: 1
---

# Vier getallen, elk 256 keuzes. Hoeveel adressen?

<Keuze :opties="['1 024', '65 536', 'ruim 4 miljard', '256 miljard']" :goed="2" />

<!--
UITLEG stap 2 (0:17 tot 0:19). De klas voorspelt eerst op de wisbordjes, daarna klik ik. Dit is een voorspelling, geen toets.
256 × 256 × 256 × 256 = 4 294 967 296. Wie A kiest, telt op (4 × 256); wie B kiest, vermenigvuldigt maar twee getallen.
Daarna vraag ik de klas: "Hoeveel mensen zijn er op aarde?" (ruim 8 miljard). En wie heeft een telefoon, laptop, horloge of tv?
-->

---

# Er zijn te weinig adressen. Daarom bestaat IPv6

## `2001:db8::1a2b:3c4d`

Ongeveer 3,4 × 10³⁸ adressen: een 34 met 37 nullen.

<!--
UITLEG stap 2 (0:19 tot 0:21). Eén nieuw idee: een langer adres lost het tekort op.
Dit is een IPv6-adres: acht groepen van vier hexadecimale tekens (zoals bij C4.2), nullen mag je weglaten met twee dubbele punten. Het voorbeeld hoort bij een voorbeeldreeks, net als de IPv4-voorbeelden.
128 bits tegen 32 bits: 2^96 keer zoveel adressen, dus voor het aantal apparaten is er nooit meer een tekort. Ik noem dat getal niet: het gaat om het idee.
Nog niet: IPv6 uitleggen of laten omrekenen. Havo: het idee. Vwo: opdracht 5 van het werkblad rekent het na.
Ik noem dit feit: in 2011 deelde de wereldwijde beheerder (IANA) de laatste IPv4-blokken uit. Bron: NRO (3 februari 2011), Free Pool of IPv4 Address Space Depleted (nro.net).
Vraagt iemand hoe een nieuwe telefoon dan nog een IPv4-adres krijgt? Zeg: "Thuis delen al je apparaten naar buiten toe één adres. Zo houden we het vol, maar het blijft krap."
-->

---
clicks: 1
---

# Waarom is IPv6 nodig?

<Keuze :opties="['Webpagina\'s laden dan sneller', 'Namen worden dan korter', 'Dan hoeft DNS niet meer', 'Er zijn te weinig adressen voor alle apparaten']" :goed="3" />

<!--
CONTROLE 2 (0:21 tot 0:22). Goed: D. Wie A kiest, denkt dat een groter getal sneller betekent: een adres zegt niets over snelheid.
Wie C kiest, haalt adres en naam door elkaar: mensen willen namen blijven typen, dus DNS blijft nodig.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide en laat ik de klas het sommetje verwoorden: 4 miljard adressen, ruim 8 miljard mensen met meerdere apparaten.
-->

---
clicks: 3
---

# DNS is het telefoonboek van het internet

<DnsBoek />

<!--
UITLEG stap 3 (0:22 tot 0:26). Eén nieuw idee: DNS zet een naam om in een adres. Dat deed de leerling met het boek in het rollenspel.
Klik 1: "Sam vraagt www.example.nl. Waar kijkt DNS?" In de tabel. Het adres komt terug.
Klik 2: nog een keer opzoeken. Klik 3: shop.example.nl staat er niet in. "Wat antwoordt DNS dan?" Er is geen adres, dus een foutmelding. De naam zelf is niet fout, maar het boek kent hem niet.
Nog niet: dat er duizenden DNS-servers zijn en dat antwoorden worden onthouden. Dat is het vwo-extra in opdracht 5.
-->

---
clicks: 1
---

# Welk adres heeft school.example.nl?

| naam | adres |
| --- | --- |
| example.com | 203.0.113.80 |
| www.example.nl | 198.51.100.25 |
| mail.example.nl | 198.51.100.26 |
| school.example.nl | 192.0.2.40 |

<Keuze :opties="['192.0.2.4', '198.51.100.25', '192.0.2.40', '203.0.113.80']" :goed="2" />

<!--
CONTROLE 3 (0:26 tot 0:27). De klas zoekt de naam op in de tabel: eerst de naam, dan het adres in dezelfde rij.
Goed: C (192.0.2.40). A: cijfer weggelaten, de leerling leest slordig. B: het adres van www.example.nl, de leerling pakt de verkeerde rij. D: het adres van example.com.
Heeft minder dan 80% het goed, dan laat ik de tabel opnieuw zien en zoeken we samen: eerst de naam, dan het adres in dezelfde rij.
Meteen daarna, duim omhoog of omlaag: "Bezorgt DNS het pakketje bij de server?" (nee)
-->

---
clicks: 7
---

# Elke router kijkt alleen naar het begin

<PakketReis />

<!--
VOORDOEN, uitleg stap 4 (0:27 tot 0:31). Ik denk hardop, bij elke klik één stap. Het is hetzelfde als wat de zeven leerlingen deden.
Klik 0 (voor de eerste klik): "Sam kent alleen de naam. Dat is niet genoeg."
Klik 1: "Dus vraagt hij het aan DNS." Klik 2: "DNS zoekt in het boek en antwoordt: 203.0.113.80."
Klik 3: "Nu schrijft Sam Aan en Van op het pakketje. Het begin van het adres, 203.0.113, is blauw: hierop letten de routers."
Vóór klik 4, 5 en 6 wijst iedereen aan wie het pakketje nu krijgt.
Klik 4: "R1 leest het begin van het adres. Staat het in de tabel? Ja, tweede regel: geef door aan R2."
Klik 5: "R2 doet precies hetzelfde: begin lezen, tabel zoeken, doorgeven. Hij weet niet wie Sam is en niet waar de server staat."
Klik 6: "R3 ziet 203.0.113: dat is zijn eigen netwerk, dus bezorgt hij het."
Klik 7: "Drie routers. Niemand kende de hele route. Samen komt het toch aan."
Let op: het gaat steeds om het begin van het adres, niet om de laatste getallen. In werkelijkheid verschilt de lengte van het begin; hier zijn het drie getallen.
-->

---
clicks: 1
---

# Een pakketje voor 203.0.113.9 komt bij R2. Waarheen?

| begint met | geef door aan |
| --- | --- |
| 192.0.2 | R1 |
| 203.0.113 | R3 |

<Keuze :opties="['R3', 'R1', 'De server: R2 kent de weg', 'Terug naar Sam']" :goed="0" />

<!--
CONTROLE 4 (0:31 tot 0:32). Het adres eindigt op .9, niet op .80: het begin telt, niet de laatste getallen.
Goed: A. Wie B kiest, volgt de eerste regel van de tabel in plaats van de passende. Wie C kiest, denkt dat een router de hele route of de server kent.
Wie D kiest, denkt dat een pakketje terug moet naar de afzender.
Heeft minder dan 80% het goed, dan teken ik op het bord R2 met de twee pijlen en laten de leerlingen het begin van het adres onderstrepen.
Meteen daarna, duim omhoog of omlaag: "Is de server een router?" (nee)
-->

---
clicks: 4
---

# Wat als R2 uitvalt?

<PakketReis modus="storing" />

<!--
UITLEG stap 5 (0:32 tot 0:34). De klas voorspelt eerst: "Wat doet R1?" Iedereen zegt het tegen zijn buur. Daarna klik ik. De klas let op welke regel van de tabel R1 nu neemt. Na klik 4 verklaart een leerling waarom de route niet vastligt.
Klik 1: "De tabel van R1 heeft een tweede regel voor 203.0.113: via R4." Klik 2 tot 4: R4, R3 en de server.
"De route ligt niet vast. Elke router kiest steeds opnieuw de volgende stap. Daarom kan een pakketje een andere weg nemen als er iets stuk is."
Hoe routers elkaar op de hoogte houden van uitval, komt nog niet aan bod.
-->

---
clicks: 1
---

# Samen: volg het pakketje op je werkblad

Opdracht 1c. Het antwoord gaat terug van D naar 198.51.100.25. Hoeveel routers?

<Keuze :opties="['2', '3', '4', '5']" :goed="1" />

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:34 tot 0:38). Nu deel ik het werkblad uit.
Ik doe (1a): van A naar 192.0.2.40, op het bord, hardop. "Begin bij A. Het adres begint met 192.0.2. In de tabel van A staat: B. Bij B staat: bezorgen." Twee routers.
Wij doen (1b): in tweetallen van A naar 203.0.113.80 (A, C, D). Loopt iemand vast, dan help ik met een vraag: "Wat weet je nu al?"
Jij doet (1c): alleen, het antwoord gaat terug van D naar 198.51.100.25: D, C, A (drie routers, bij A staat: bezorgen bij Noor). Dan schrijven ze het op het wisbordje en klik ik: goed is B (3).
Wie 4 kiest, telt de laptop of de bezorging als router. Wie 2 kiest, vergeet een router tussen D en A.
Heeft minder dan 80% het goed, dan doen we 1c klassikaal op het bord. Pas daarna werken ze zelfstandig.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2, 3 en 4
- Vwo: opdracht 2a en 5
- De eerste twee minuten werk je alleen
- Vast? Hint, dan je buur, dan ik

Klaar? Opdracht 1d of 1e. Thuis: opdracht 6.

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Begin pas als controle 4 en 5 goed gingen. Zo niet, dan doe ik eerst 1c klassikaal.
Ik zeg wat er op de slide staat en wijs de timer aan.
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 1c. Daarna loop ik rond en vraag ik bij opdracht 2 en 3 "Hoe controleer je dat?" en bij 4 en 5 "Wat is je volgende stap?".
Opdracht 6 is huiswerk (computer nodig). Wie een controlevraag miste, maakt heel opdracht 2 en 3.
-->

---

# Wat neem je mee uit deze les?

1. Waarom heeft IPv4 een opvolger nodig?
2. Wat doet DNS? Geef een voorbeeld.
3. Kent een router de hele route? Leg uit.
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. Er zijn maar ruim 4 miljard IPv4-adressen en er zijn meer apparaten (doel 1). 2. Een naam omzetten in een adres, bijvoorbeeld school.example.nl wordt 192.0.2.40 (doel 2). 3. Nee, hij kent alleen de volgende stap voor het begin van het adres (doel 3).
Na de les noteer ik per antwoord het percentage. Is bij vraag 3 minder dan 80% goed, dan stel ik aan het begin van E1.8 één extra mondelinge vraag: "Welk deel van het adres leest een router?"
-->

---
layout: end
---

# Het pakketje is er. Wat vraagt de browser?

Volgende les: hoe een website op je scherm komt

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op E1.8: op de plek waar het pakketje aankomt, draait een server. Wat zegt een browser tegen die server, en wat antwoordt hij?
-->
