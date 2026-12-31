---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "E2.2 Versleuteling: berichten geheimhouden"
info: Informatica havo/vwo, domein E Architectuur, subdomein E2 Security.
layout: cover
---

# Versleuteling

Kun jij een geheim briefje kraken?

<!--
Les E2.2. Vorige les: E2.1 (bedreigingen). Volgende les: E2.3 (wachtwoorden, hashes en andere maatregelen).
Klaarleggen: wisbordjes en stiften, werkblad E2.2 (één per leerling, met alfabetstroken), exit-tickets. Rekenmachine voor vwo.
-->

---
clicks: 1
---

# Een vreemde leest mee op open wifi. Welke eigenschap?

<Keuze :opties="['Beschikbaarheid', 'Integriteit', 'Vertrouwelijkheid']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1. Ophalen uit E2.1: afluisteren raakt de vertrouwelijkheid, in de logische laag.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Wie A kiest, denkt dat meelezen het bericht blokkeert. Wie B kiest, vergeet dat er niets veranderd is.
Mondelinge vervolgvraag: "In welke laag zit het meekijken?" (logische laag, de pakketjes onderweg). "Wat kun je eraan doen, zonder de wifi te veranderen?" Ik laat twee antwoorden komen en zeg: "Dat doen we vandaag."
Ophaalvraag uit een eerdere unit (D1.4): "Wat geeft 29 % 26 in Python?" (3, de rest bij delen). Ik wacht minstens drie seconden, kies de leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Ik heb dit straks nodig als het alfabet na de Z weer bij de A begint.
-->

---
layout: statement
---

# Een geheimschrift in één regel

Schuif elke letter 3 plekken op: A wordt D. Doe opdracht 0a.

<!--
ONTDEKKEN (0:03 tot 0:06). Werkblad opdracht 0a. Iedereen kiest een woord van hoogstens zes letters (geen echte namen of wachtwoorden), schrijft het versleuteld op een briefje en ruilt met de buur. Die ontsleutelt het.
De alfabetstrook staat op het werkblad. Zo zien ze dat het werkt: de buurman leest het weer, omdat hij de regel kent.
Ik zeg nog niets over sleutels. Twee dingen zijn goed om te horen: "ik moest 3 terug schuiven" en "het lukte omdat ik wist dat het 3 was".
-->

---
layout: statement
---

# De juf onderschept dit briefje

DL LALU WPGGH IPQ ZHT

Wat staat er? Kraak het met je buur.

<!--
ONTDEKKEN (0:06 tot 0:10). Werkblad opdracht 0b. Dezelfde methode, maar niemand weet hoeveel plekken. De leerlingen zijn de juf.
Tweetallen, 4 minuten, op papier met de alfabetstrook. Ze proberen: 3 terug? Nee. Wie systematisch probeert, vindt de goede.
Hulp voor wie vastloopt: "Welke letter komt het vaakst voor? Welke letter is in het Nederlands het vaakst?" (L, E). Dan weten ze de verschuiving: E naar L is 7.
Antwoord: WE ETEN PIZZA BIJ SAM, sleutel 7. Dat zeg ik nog niet.
-->

---

# Een van de 25 sleutels geeft leesbare tekst

<CijferSchijf />

<!--
ONTDEKKEN (0:10 tot 0:12). Ik bedien de slide in het venster dat de klas ziet. De blauwe letters komen in het bericht voor.
Ik klik op "Sleutel plus 1" en de klas zegt elke keer: leesbaar of niet? Bij 7 verschijnt "WE ETEN PIZZA BIJ SAM".
Dan "Probeer alle 25": alle uitkomsten onder elkaar. Ik vraag: "Hoe lang duurt dit voor een computer?" (een fractie van een seconde).
Ik vraag: "Wat moest de juf weten om het te lezen?" Niet de methode, wel het getal.
-->

---
layout: statement
build: words
---

# Het geheim is de <Marker>sleutel</Marker>, niet de methode

Hier was de sleutel 7. Je ontsleutelt met dezelfde. Dat heet symmetrische versleuteling.

<!--
UITLEG stap 1 (0:12 tot 0:13). Eén nieuw idee: de sleutel. Versleutelen is met de sleutel van gewoon naar onleesbaar, ontsleutelen is met dezelfde sleutel terug. Beide kanten gebruiken dezelfde sleutel: dat heet symmetrische versleuteling.
Iedereen mag weten hoe de methode werkt. Alleen de sleutel moet geheim blijven.
Nog niet: waarom 25 sleutels te weinig zijn (komt bij slide 9).
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een Caesar-code gebruiken en zijn zwakte uitleggen
- Uitleggen hoe een open slot helpt
- Zeggen wat een meeluisteraar bij HTTPS ziet

</Stagger>

<!--
DOELEN (0:13 tot 0:14). Na het raadspel: de klas heeft zelf gevonden dat de sleutel het geheim is.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: elke keer dat je inlogt of iets koopt, gebeurt dit. Zonder versleuteling is open wifi een briefje dat iedereen kan lezen.
Vwo: er komt ook een rekenvoorbeeld bij van hoe twee onbekenden een sleutel afspreken, met kleine getallen.
-->

---
clicks: 1
---

# Sleutel 4. Wat wordt BAL?

<Keuze :opties="['FEP', 'XWH', 'CBM', 'EDO']" :goed="0" />

<!--
CONTROLE 2 (0:14 tot 0:15). Doel 1. De bordjes gaan tegelijk omhoog.
B wordt F, A wordt E, L wordt P. Goed: A (FEP).
B (XWH) schuift 4 terug in plaats van vooruit: de leerling ontsleutelt in plaats van versleutelt.
C (CBM) is sleutel 1; D (EDO) is sleutel 3 (de sleutel van net).
Heeft minder dan 80% het goed, dan doe ik nog één woord op het bord, letter voor letter met de alfabetstrook, voordat ik verderga.
Controlevraag, duim omhoog of omlaag (moment 2b): "Is 'schuif elke letter op' de sleutel?" (nee)
-->

---
clicks: 3
---

# Hoeveel sleutels zijn genoeg?

<div class="vs-ruim"><Voorspel :breed="300" :rijen="[
  { code: '25 sleutels', uit: 'direct', bij: 'Caesar' },
  { code: '2^56 sleutels', uit: '20 uur', bij: 'DES, oud' },
  { code: '2^128 sleutels', uit: '10^19 jaar', bij: 'AES, nu' },
]" /></div>

<style>
.vs-ruim :deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 220px 1fr; }
</style>

<div class="les-bijschrift">Gok eerst de tijd. De computer probeert 1 biljoen sleutels per seconde. 2^56 is 2 tot de macht 56.</div>

<!--
UITLEG stap 2 (0:15 tot 0:18). Eén nieuw idee: hoe meer mogelijke sleutels, hoe langer proberen duurt. De klas voorspelt eerst: "Hoe lang duurt het om alle sleutels te proberen?" Iedereen schrijft de gok op een briefje. Daarna klik ik.
Ik reken voor bij 2^56: 7,2 · 10^16 sleutels gedeeld door 10^12 per seconde is ongeveer 72 000 seconden, dat is 20 uur.
2^128 is ongeveer 3,4 · 10^38 sleutels: 3,4 · 10^26 seconden, ongeveer 10^19 jaar. Het heelal is ongeveer 1,4 · 10^10 jaar oud: de duur is ongeveer 800 miljoen keer zo lang.
Een computer van nu: DES was in 1998 met speciale hardware in minder dan drie dagen te kraken, daarom gebruiken we nu AES. Eén bit erbij verdubbelt het aantal sleutels.
CONTROLE 2c op het wisbordje: "Alle sleutels van 56 bit proberen duurt 20 uur. Hoe lang duurt dat bij 57 bit?" Goed: 40 uur, want één bit erbij verdubbelt het aantal sleutels. Wie 21 uur schrijft, telt de extra bit erbij op in plaats van het aantal te verdubbelen. Wie 20 uur schrijft, denkt dat één bit niets uitmaakt.
Nog niet: hoe AES werkt.
De klas let op hoe de tijd groeit van rij tot rij. Een leerling verklaart waarom 2^128 zo veel langer duurt dan 2^56 (elke bit erbij verdubbelt het aantal sleutels).
Is er weinig tijd, dan laat ik deze slide vervallen. Het werkblad bevat de rekenopdracht (opdracht 6), die dan voor iedereen huiswerk is.
-->

---
layout: statement
---

# Hoe spreek je een sleutel af zonder elkaar te zien?

Een meeluisteraar hoort alles wat je stuurt.

<!--
UITLEG stap 3 (0:18 tot 0:19). Eén nieuw idee: het sleutelprobleem. Eerst één minuut in tweetallen: "Noor en Sam willen een sleutel afspreken. Ze kunnen alleen berichten sturen die iemand kan meelezen. Wat doen ze?"
Verwachte antwoorden: de sleutel in een bericht (dan leest de meeluisteraar hem ook), nog een sleutel (dan heb je dat probleem weer).
Ik zeg: tot nu toe konden Noor en Sam afspreken in de pauze. Jij en een winkel die je nog nooit hebt bezocht kunnen dat niet.
-->

---
clicks: 1
---

# Wie heeft dit probleem?

<Keuze :opties="['Noor en Sam, elke dag samen', 'Twee vrienden op dezelfde school', 'Jij en een webshop', 'Niemand, het is opgelost']" :goed="2" />

<!--
CONTROLE 3 (0:19 tot 0:21). Doel 2. Iedereen houdt het bordje tegelijk omhoog.
Goed: C. Bij A en B kun je de sleutel in persoon afspreken. Bij C is dat onmogelijk: je hebt de webshop nog nooit gezien. Dit is het geval bij elke website.
Wie D kiest, bedoelt: het is opgelost, en dat klopt, maar met een idee dat we nog moeten bekijken. Dat is de volgende slide.
-->

---
clicks: 4
---

# Hoe stuurt Noor Sam iets geheims?

<Hangslot />

<!--
VOORDOEN (0:21 tot 0:26). Bij elke klik hoort één stap en ik denk hardop. De klas voorspelt eerst: "Hoe kan Noor Sam iets sturen dat alleen Sam open kan maken, zonder dat ze iets geheims afspreken?" De klas krijgt dertig seconden om na te denken.
Klik 0: "Sam heeft een slot en een sleutel. De sleutel blijft bij hem, altijd."
Klik 1: "Sam stuurt het open slot naar Noor. De meeluisteraar ziet het slot ook. Wat kan hij ermee? Niets: een open slot sluit alleen af."
Klik 2: "Noor stopt haar bericht in een kistje en klikt het slot dicht. Nu kan zelfs Noor het niet meer open krijgen."
Klik 3: "Het kistje reist. De meeluisteraar ziet het kistje, maar hij heeft Sams sleutel niet."
Klik 4: "Sam gebruikt zijn sleutel. Alleen Sam kan het open maken."
De klas let bij elke klik op wat de meeluisteraar ziet. Een leerling verklaart waarom het open slot de meeluisteraar niets oplevert.
Vraagt iemand na klik 4: "En als hij het slot onderweg omruilt voor zijn eigen slot?" Goed gezien. Daarom controleert de browser eerst van wie het slot is.
Nog niet: hoe zo'n slot in een computer werkt (twee getallen die bij elkaar horen). Slide 19 laat vwo iets anders zien: een andere manier om zonder geheim kanaal een sleutel af te spreken.
-->

---
layout: statement
---

# Open slot: publieke sleutel. Sams sleutel: private sleutel

Twee sleutels: asymmetrisch. Het slot mag iedereen hebben, de sleutel blijft van jou.

<!--
UITLEG stap 4 (0:26 tot 0:27). Eén nieuw idee: de twee namen. De publieke sleutel is het open slot: iedereen mag hem hebben, ook de meeluisteraar. De private sleutel is de sleutel van het slot: blijft bij de eigenaar, wordt nooit gestuurd.
Het hangslot is een beeld. In het echt zijn het twee getallen die bij elkaar horen: wat de een afsluit, opent alleen de ander.
Ik vraag: "Welke van de twee zou je nooit aan een vreemde geven?" (private).
Het vakwoord: twee verschillende sleutels heet asymmetrische versleuteling (public key). Dezelfde sleutel aan beide kanten (slide 6) is symmetrisch. Onloochenbaarheid (E2.1): draai het om. Met je private sleutel onderteken je een bericht, en iedereen controleert met je publieke sleutel dat het van jou komt. Dat is een digitale handtekening: je kunt niet ontkennen dat jij het was. Alleen noemen; het uitwerken is vwo-verdieping.
-->

---
clicks: 1
---

# Wat mag de meeluisteraar zien zonder dat het onveilig wordt?

<Keuze :opties="['De sleutel van Sam', 'Het open slot', 'Het bericht vóór het kistje', 'Niets']" :goed="1" />

<!--
CONTROLE 4 (0:27 tot 0:29). Doel 2. Iedereen houdt het bordje tegelijk omhoog.
Goed: B. Het open slot, de publieke sleutel, is bedoeld om te delen.
Wie A kiest, wisselt de twee sleutels om: de private sleutel verlaat Sam nooit.
Wie C kiest, bedoelt dat versleutelen pas nuttig is als het bericht echt in het kistje zit. Dat klopt, maar het bericht vóór het kistje is niet veilig om te laten zien.
Wie D kiest, denkt dat een systeem alleen werkt als alles geheim is. Het idee is juist dat het slot openbaar mag zijn.
Heeft minder dan 80% het goed, dan speel ik slide 12 nog een keer af vanaf klik 0. Nu zegt de klas bij elke klik wat de meeluisteraar ziet.
Controlevraag, duim omhoog of omlaag (moment 4b): "Is het slot dat Noor krijgt de private sleutel van Sam?" (nee)
-->

---
clicks: 4
---

# HTTPS in één beeld

<HttpsBeeld />

<!--
UITLEG stap 5 (0:29 tot 0:32). Eén nieuw idee: HTTPS is HTTP met dit slot erbij. De pakketjes reizen door de logische laag; de meeluisteraar zit daar. Het versleutelen en ontsleutelen gebeurt bij de browser en de server, in de toepassingslaag.
Ik stel de vraag over HTTP voordat ik deze slide open: "Wat ziet de meeluisteraar bij gewoon HTTP?" (alles, ook het wachtwoord). Klik 0 toont het antwoord.
Klik 1: de server geeft zijn open slot. Klik 2: de browser maakt een sessiesleutel, stopt hem in een kistje en stuurt het. Klik 3: de server opent het; beide hebben dezelfde sleutel. Klik 4: alles gaat nu met die ene sleutel versleuteld; de meeluisteraar ziet onleesbare tekens.
Waarom dan niet het slot voor alles? Een sessiesleutel is veel sneller en dezelfde sleutel voor beide kanten werkt dan prima.
Vereenvoudiging: bij het sturen van de sleutel in een kistje laat ik weg hoe de browser weet dat het slot echt van de winkel is (een certificaat). Moderne HTTPS (TLS 1.3) spreekt de sleutel af zoals op slide 19, met wiskunde in plaats van een kistje. Dat noem ik alleen bij vwo.
Het slotje in de adresbalk betekent: HTTPS. Het gaat alleen over de verbinding. Ook een nepwinkel kan een slotje hebben.
De klas let per klik op wat er op de lijn staat. Een leerling verklaart waarom na klik 4 niets leesbaar is.
-->

---
clicks: 1
---

# Open wifi, HTTPS. Wat ziet de meeluisteraar?

<Keuze :opties="['Je wachtwoord', 'De pagina die je opent', 'De inhoud van de pagina', 'Met welke server je praat, niet wat je stuurt']" :goed="3" />

<!--
CONTROLE 5 (0:32 tot 0:33). Doel 3. Iedereen houdt het bordje tegelijk omhoog.
Goed: D. Naar welke server de pakketjes gaan, is niet te verbergen. Wat je stuurt wel: niet het wachtwoord en niet de pagina.
Wie A kiest, denkt dat het wachtwoord nog zichtbaar is. Wie C kiest, denkt dat de inhoud nog zichtbaar is.
Wie B kiest: de pagina die je opent, is versleuteld. Met welke site je praat, ziet hij vaak wel.
Daarna vraag ik: "Welke eigenschap beschermt versleuteling?" (vertrouwelijkheid). "In welke laag zit het gevaar dat het tegenhoudt?" (logische laag, afluisteren).
Heeft minder dan 80% het goed, dan ga ik op slide 15 terug naar klik 4 en zet ik klik 0 naast klik 4.
Controlevraag, duim omhoog of omlaag (moment 5b): "Betekent het slotje dat de site te vertrouwen is?" (nee)
-->

---
clicks: 3
---

# Samen: versleutelen en ontsleutelen

Werkblad opdracht 1. Sleutel 5, 3 en 4.

<div v-click>

**Ik doe.** Ontsleutel `RTWLJS` met sleutel 5.

</div>
<div v-click>

**Wij doen.** Versleutel `GEHEIM` met sleutel 3.

</div>
<div v-click>

**Jij doet.** Ontsleutel `OSQ REEV HI OERXMRI` met sleutel 4. Schrijf de eerste twee woorden op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:33 tot 0:37). Ik doe: "Ontsleutelen is terug schuiven. R min 5 is M, T min 5 is O ... " Antwoord MORGEN. Hardop: "Ik schuif terug, want de sleutel is met vooruit schuiven gemaakt."
Wij doen: GEHEIM wordt JHKHLP. De klas zegt de letters en ik schrijf ze op. Loopt iemand vast, dan help ik met een vraag: "Wat weet je nu al?"
Jij doet (CONTROLE 6): de leerlingen schrijven de eerste twee woorden op het wisbordje en houden het tegelijk omhoog. Antwoord: KOM NAAR (DE KANTINE).
Wie het eerste woord fout heeft, schuift de verkeerde kant op of telt een letter mis. Heeft minder dan 80% het goed, dan doe ik nog één woord op het bord voordat het zelfstandig werken begint.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 2 en 3abc. Vwo: 4ab
- Twee minuten alleen. Vast? Buur, dan ik
- Klaar? Opdracht 2d of 6
- Thuis havo: 3de, 5. Vwo: 3, 4cd, 5

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:45). Begin pas als controle 6 goed ging.
Ik zeg wat er op de slide staat: de eerste twee minuten werkt iedereen alleen, een rekenmachine mag. Ik wijs de timer aan.
Moment 5 fout: samen opdracht 3a. Moment 6 fout: samen de rest van opdracht 1c. Daarna vraag ik bij opdracht 2 en 4 "Wat is je volgende stap?" en bij 3 "Hoe controleer je dat?".
Eerste minuut: opstarten, opdracht opzoeken. Havo: opdracht 2a tot en met 2c (4 minuten) en opdracht 3a tot en met 3c (3 minuten). Havo schrijft eerst op: 2 en 3abc. Na twee minuten uitleg aan vwo zet ik slide 18 terug.
Vwo: de eerste twee minuten sta ik bij slide 19 voor de uitleg, daarna 4a en 4b (4 minuten); 3a tot en met 3c is voor vwo huiswerk.
Huiswerk: opdracht 5 (computer, ongeveer 15 minuten) en 3d en 3e (ongeveer 5 minuten); vwo ook 3a tot en met 3c (3 minuten) en 4c en 4d (ongeveer 10 minuten). Opdracht 6 (rekenen met sleutelruimte, 10 minuten) is extra; alleen als slide 9 is vervallen is opdracht 6 voor iedereen huiswerk.
-->

---
clicks: 5
---

# Vwo: twee getallen afspreken terwijl iemand meeluistert

<DhSpoor />

<!--
VWO (hulpslide bij het zelfstandig werken, 0:37 tot 0:40). Alleen voor de vwo-groep, bij 4a. Havo werkt dan zelf aan opdracht 2.
Dit is het stuk waarmee echte browsers een sleutel afspreken (Diffie-Hellman), met getallen zo klein dat je het met een rekenmachine kunt narekenen. mod is de rest bij delen (D1.4).
Klik 0: p en g zijn openbaar. Klik 1: elk kiest een geheim getal. Klik 2: ze rekenen elk een getal uit. Klik 3: die getallen gaan open over de lijn. Klik 4: elk rekent met het getal van de ander en zijn eigen geheim: dezelfde uitkomst 14. Klik 5: de meeluisteraar kent de geheimen niet.
Verifieer: 5^3 = 125 en 125 mod 23 = 10. 5^7 = 78 125 en 78 125 mod 23 = 17. 17^3 = 4913 en 4913 mod 23 = 14. 10^7 = 10 000 000 en 10 000 000 mod 23 = 14.
Waarom ze op hetzelfde uitkomen, zeg ik niet. Dat zoeken ze zelf uit in 4b.
Waarom veilig: bij echte getallen heeft p ruim 600 cijfers; de meeluisteraar kan het geheim niet vinden zonder alle mogelijkheden te proberen. Bij p = 23 kan dat wel: opdracht 4c.
-->

---

# Wat neem je mee uit deze les?

1. Waarom is een Caesar-code met 25 sleutels niet veilig?
2. Welke sleutel stuurt Sam wel en welke nooit?
3. Wat ziet een meeluisteraar op open wifi bij HTTPS? In welke laag zit hij, en welke eigenschap is beschermd?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 een computer probeert alle 25 in een fractie van een seconde (doel 1). 2 het open slot, de publieke sleutel, wel; de private sleutel nooit (doel 2). 3 onleesbare tekens, en met welke server je praat, niet wat je stuurt. Hij zit in de logische laag, waar de pakketjes reizen; beschermd is de vertrouwelijkheid (doel 3).
Na de les noteer ik per antwoord het percentage. Is bij vraag 3 minder dan 80% goed, dan begin ik E2.3 met één minuut HTTPS en de laag.
-->

---
layout: end
---

# Hoe bewaar je een wachtwoord?

Volgende les: wachtwoorden, hashes en meer

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op E2.3. Een site moet je wachtwoord kunnen controleren. Moet hij het dan ook bewaren? Wat gebeurt er als iemand die opslag steelt?
-->
