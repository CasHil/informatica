---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "N1.1 Beveiliging: denken als een aanvaller"
info: Informatica havo/vwo, keuzethema N Security, subdomein N1 Risicoanalyse.
layout: cover
---

# Denken als een aanvaller

Waar zou een dief beginnen?

<!--
Les N1.1, eerste les van keuzethema N. Vorige les in de kern: E2.3 (en F4.2 voor de mens). Volgende les: N1.2 (vertrouwelijk, kloppend, beschikbaar).
Ik leg klaar: wisbordjes en stiften, werkblad N1.1 (één per leerling), exit-tickets.
Ik zeg bij de start: alle systemen in dit thema bestaan niet echt, en we werken defensief. We leren wat er mis kan gaan om het te voorkomen.
-->

---
clicks: 1
---

# Een vreemde leest je berichten mee. Wat raakt dat?

<Keuze :opties="['Vertrouwelijkheid', 'Integriteit', 'Beschikbaarheid']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:02). CONTROLE 1, uit E2.1. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: A. Er verandert niets en alles blijft bereikbaar; iemand ziet wat hij niet mag zien.
Wie B kiest: denkt dat "meelezen" ook "aanpassen" is. Ik vraag: "Is er iets veranderd?"
Wie C kiest: denkt aan "het ging mis". Ik vraag: "Kon Noor erbij?"
Heeft minder dan 80% het goed, dan teken ik de drie eigenschappen als drie woorden op het bord en vraag ik per woord een voorbeeld uit E2.1.
Daarna een mondelinge ophaalvraag uit D1.13: "Wat geeft len(["slot", "camera"])?" (twee). Ik wacht drie seconden, kies een leerling met een naamstokje en laat een tweede leerling in eigen woorden zeggen wat len doet. Wie het niet weet, is nog niet klaar voor de teller van slide 9: ik laat dan len([7, 5, 8]) zien (drie).
-->

---
clicks: 4
---

# Zes lessen naar een eigen risicoanalyse

<Stagger :at="1">

- Les 1: kijken zoals een aanvaller
- Les 2: wegen wat het zwaarst telt
- Les 3 en 4: zwakke plekken zoeken
- Les 5: analyseren. Les 6 (vwo): testen

</Stagger>

<!--
OVERZICHT (0:02 tot 0:03). Eén minuut voorstructurering: wat het thema oplevert en hoe de lessen samenhangen. Ik wijs per punt aan wat erbij hoort: vandaag de blik, dan wat het zwaarst weegt, dan zwakke plekken in software (les 3) en in mensen (les 4), dan een risicoanalyse maken (les 5) en in een testomgeving uitproberen (les 6). Niet meer uitleggen dan dit.
Overgang: "Vandaag draaien we het om. Wij zijn de aanvaller, op papier."
-->

---
layout: statement
build: lines
clicks: 1
---

# Jij bent eigenaar van een slimme fietsenstalling

Je opent het slot met een qr-code in de app. Waar kan het misgaan? Schrijf de plekken op.

<!--
ONTDEKKEN (0:03 tot 0:07). Werkblad opdracht 0. Ik beschrijf de stalling in drie zinnen: je opent het slot met een qr-code in de app, een camera kijkt mee, de beheerder ziet op een pagina wie er staat.
Opdracht, in tweetallen, 3 minuten: "Schrijf zoveel plekken op als je kunt waar iets mis kan gaan. Zo precies mogelijk: niet 'de app' maar wat er aan de app mis kan gaan."
Ik zeg niets over aanvallers of namen. Ik loop rond en kijk welke plekken ze noemen: apparaat, gebruiker, verbinding, beheerder?
Ik geef geen gereedschap en geen stappen, alleen plekken waar het mis kan gaan.
-->

---
clicks: 9
---

# Waar kan het misgaan? Hoeveel plekken had jij?

<Systeemkaart
  :knopen="[
    { id: 'gebruiker', naam: 'Gebruiker', x: 90, y: 50, mens: true },
    { id: 'app', naam: 'App', x: 290, y: 50 },
    { id: 'server', naam: 'Server', x: 490, y: 50 },
    { id: 'db', naam: 'Database', x: 720, y: 50 },
    { id: 'slot', naam: 'Slot', x: 290, y: 170 },
    { id: 'camera', naam: 'Camera', x: 490, y: 170 },
    { id: 'beheer', naam: 'Beheerder', x: 720, y: 170, mens: true },
  ]"
  :lijnen="[['gebruiker','app'],['app','server'],['server','db'],['gebruiker','slot'],['server','slot'],['server','camera'],['beheer','server']]"
  :punten="[
    { bij: 'gebruiker', tekst: 'Een zwak wachtwoord, of een login die je deelt.' },
    { bij: ['gebruiker','app'], tekst: 'Het inloggen: iemand raadt of ziet de gegevens.' },
    { bij: 'app', tekst: 'De code van de app: een fout die niemand zag.' },
    { bij: ['app','server'], tekst: 'De verbinding: iemand leest mee op open wifi.' },
    { bij: ['gebruiker','slot'], tekst: 'De qr-code: iemand kopieert hem of maakt een nep-code.' },
    { bij: 'slot', tekst: 'Het slot zelf: kapot, uitgezet of geforceerd.' },
    { bij: 'db', tekst: 'De database: alle gegevens op één plek.' },
    { bij: 'camera', tekst: 'De camera: wie mag de beelden zien?' },
    { bij: 'beheer', tekst: 'De beheerder: een beller die zich voor een collega uitgeeft.' },
  ]"
/>

<!--
ONTDEKKEN (0:07 tot 0:10). Bij elke klik komt één plek erbij. Ik vraag: "Wie had dit ook?" De klas steekt de hand op en ik tel hardop mee.
Wat ze missen is leerzaam: meestal de mens (1 en 9) en de database (7). Ik zeg niet dat ze iets vergeten zijn, maar: "Dit zijn er negen. Welke miste jij?"
Ik let op de soorten: 1 en 9 gaan over mensen, 3 over code, 4 over het netwerk, 6 over de hardware. Dat zijn de lagen uit E2.1 en de mens uit F4.
Na de laatste klik: "Elke plek is een plek waar iemand iets kan proberen." Nog geen naam: die komt op slide 8.
-->

---
clicks: 4
---

# Wie zou hier iets willen, en wat?

<Stagger :at="1">

- Een dief wil een fiets
- Een buurtbewoner wil gratis stallen
- Een scholier wil bewijzen dat het kan
- Een ex-medewerker wil wraak

</Stagger>

Welke plek op de kaart kiest ieder?

<!--
ONTDEKKEN (0:10 tot 0:12). Vier personen met elk een eigen doel; per klik één. Ik vraag eerst: "Welke plek van de kaart kiest deze persoon?"
Dief: het slot of de qr-code. Buurtbewoner: de qr-code of het inloggen. Scholier: de code van de app. Ex-medewerker: de gedeelde login of de database.
De ontdekking: hetzelfde systeem, maar elk doel kiest een andere plek. Ik zeg het niet voor, maar laat een leerling het zeggen: "Wat je wilt bepaalt waar je kijkt."
Het woord aanvaller en het woord motief gebruik ik pas bij slide 12.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De ingangen van een systeem tellen
- In een geval de aanvaller aanwijzen
- Bij een deurbel de zwakke plek noemen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Deze komen na de ontdekking: de leerlingen hebben net zelf plekken en doelen gevonden.
Waarom dit ertoe doet: je kunt alleen beschermen wat je ziet. Wie de zwakke plekken van zijn eigen systeem niet kent, ontdekt ze pas als een ander ze vindt.
Per doel zeg ik het werkwoord en het criterium: tellen (de ingangen van de kantine), aanwijzen (elk woord aan het goede deel van een geval hangen), toepassen (bij de deurbel een activum en een kwetsbaarheid noemen).
Doel 3 zegt ook: dit doen we alleen op papier of met toestemming. Dat komt terug op de laatste slides en in het exit-ticket.
Dit is het eerste uur van keuzethema N: alle woorden van vandaag gebruiken we in elke volgende les.
-->

---
layout: statement
build: words
---

# Alle plekken samen: het <Marker>aanvalsoppervlak</Marker>
Elke plek waar een aanvaller iets kan proberen, telt mee.

<!--
UITLEG stap 1 (0:13 tot 0:15). Eén nieuw idee: de naam voor wat ze net zelf vonden. Aanvalsoppervlak is: alle plekken waar een aanvaller iets kan proberen. Een plek is een plek waar iets binnenkomt, weggaat of een mens iets doet.
Ik zeg erbij: "Een plek is geen fout. Het is een deur. Of er ook een slot op zit, is een andere vraag." (Dat is straks kwetsbaarheid.)
Het oppervlak kun je tellen en kleiner maken: wat er niet is, kan niet kapot. Dat doen we nu in Python.
-->

---
class: code-compact
clicks: 1
---

# Wat print dit? Schrijf één getal op.

<style>.slidev-layout pre.shiki, .slidev-layout .slidev-code { font-size: 17px !important; padding: 10px 16px !important; }</style>

```python
stalling = [
    {"naam": "app",
     "ingangen": ["inloggen", "qr-code tonen", "betalen"]},
    {"naam": "slot",
     "ingangen": ["qr-code lezen"]},
    {"naam": "beheerpagina",
     "ingangen": ["inloggen", "lijst bekijken", "instellingen"]},
]
def aantal_ingangen(systeem):
    totaal = 0
    for onderdeel in systeem:
        totaal = totaal + len(onderdeel["ingangen"])
    return totaal
print(aantal_ingangen(stalling))
```

<div v-click class="les-bijschrift" style="font-size: 26px; color: var(--c-ink)">

Uitvoer: <b>7</b> ingangen

</div>

<!--
UITLEG stap 1, vervolg (0:15 tot 0:16). Eerst laat ik de klas voorspellen: "Wat print dit?" Ik laat ze tellen: 3 + 1 + 3. Dan klik ik: 7.
De klas let op de lus en op `len(...)`. Ik loop de code daarna regel voor regel na en zeg de waarden hardop: totaal is 0; de app heeft drie ingangen, totaal 3; het slot één, totaal 4; de beheerpagina drie, totaal 7. Een leerling verklaart waarom het 7 is. Haakt iemand af bij de lus, dan tel ik 3 + 1 + 3 op het bord en loop ik de code nog een keer na.
Ik wijs naar de lus: dit is de lus van D1.14 over een lijst van dictionaries (D1.17), met een totaal dat oploopt (D1.8). `onderdeel` is één kaart, `onderdeel["ingangen"]` de lijst op die kaart en `len(...)` het aantal.
Een "ingang" is een plek waar iets binnenkomt: invoer, een knop, een verbinding. Dit is de telbare vorm van het oppervlak: grover dan de negen plekken van de kaart (de mens en de database staan hier niet bij) en ze zegt niets over hoe gevaarlijk een plek is.
-->

---
clicks: 1
---

# Wat print de teller zonder "instellingen"?

Instellen kan de beheerder voortaan alleen in de stalling.

<Keuze :opties="['5', '6', '7', '8']" :goed="1" />

<!--
CONTROLE 2 (0:16 tot 0:17), doel 1. De bordjes gaan tegelijk omhoog, dan klik ik.
Goed: B (6). De lijst van de beheerpagina wordt twee lang, 3 + 1 + 2 = 6.
Wie C kiest, ziet niet dat er een element weggaat. Wie A kiest, haalt een heel onderdeel weg in plaats van één ingang. Wie D telt er eentje bij.
Heeft minder dan 80% het goed, dan tellen we samen de drie lijsten op het bord op.
Ik vraag daarna: "Wat is het nadeel?" De beheerder moet naar de stalling toe. Kleiner oppervlak kost gemak.
CONTROLE 2b, doel 1, mondeling op het wisbordje: "De beheerpagina heeft een goed slot. Hoort ze nog bij het aanvalsoppervlak? Ja of nee." Goed: ja. Een plek is een deur, ook met een slot erop. Wie nee zegt, denkt dat het oppervlak alleen de fouten zijn: ik loop de negen plekken van slide 5 nog eens langs.
-->

---
layout: statement
build: words
---

# Een <Marker>activum</Marker> is iets wat je wilt beschermen

Bij de stalling: de fietsen, de gegevens, de dienst.

<!--
UITLEG stap 2 (0:17 tot 0:19). Eén nieuw idee: activum. Alles waar iemand last van heeft als het verdwijnt, kapot gaat of in verkeerde handen komt. Mag fysiek zijn (fiets) of niet (gegevens van gebruikers, de werking van de app).
Hardop: "Wat zou jij als eigenaar het ergst vinden om kwijt te raken?" Twee leerlingen antwoorden. Ik zeg dat een systeem meer dan één activum heeft.
-->

---
layout: statement
build: words
---

# Een <Marker>aanvaller</Marker> wil een activum en heeft een reden

Zijn reden heet het motief: geld, nieuwsgierigheid, wraak of gemak.

<!--
UITLEG stap 2, vervolg (0:19 tot 0:20). Eén nieuw begrip: de aanvaller. Het motief is gewoon het woord "waarom"; ik noem het zo omdat het in het examen zo staat, maar het is geen apart begrip: alleen de aanvaller is nieuw (op de slide staat motief daarom niet gemarkeerd).
Terug naar slide 6: dief (geld, fiets), buurtbewoner (gemak), scholier (nieuwsgierigheid, trots), ex-medewerker (wraak). Ik wijs elke persoon aan.
Ik zeg: "Een aanvaller is geen genie met een capuchon. Het kan een gebruiker zijn die iets wil wat niet mag."
Nieuw geval, mondeling: "Een scholier laat de app voor de lol crashen. Wat is zijn motief?" Goed: plezier of nieuwsgierigheid.
-->

---
clicks: 1
---

# Een dief wil de fiets. Wat is het activum?

<Keuze :opties="['Het slot', 'De dief', 'De fiets', 'De wens om te stelen']" :goed="2" />

<!--
CONTROLE 3 (0:20 tot 0:21), doel 2. De bordjes gaan tegelijk omhoog, dan klik ik.
Goed: C. De dief is de aanvaller, de wens om te stelen is het motief.
Wie A kiest, verwart de buit met de beveiliging: het slot is de maatregel, niet wat de dief wil hebben (het slot is wel van de eigenaar, maar de dief gaat voor de fiets).
Wie B of D kiest, verwart de termen: laat ik de klas vier labels aan vier woorden hangen (aanvaller, motief, activum, maatregel).
Heeft minder dan 80% het goed, dan geef ik nog één voorbeeld, nu de ex-medewerker: aanvaller, motief, activum.
-->

---
layout: statement
build: words
---

# Een <Marker>kwetsbaarheid</Marker> is een zwakke plek

Een deur zonder slot. Een slot dat elke <span style="white-space: nowrap">qr-code</span> goedkeurt.

<!--
UITLEG stap 3 (0:21 tot 0:23). Eén nieuw idee: kwetsbaarheid. Een eigenschap van het systeem zelf. Ze bestaat ook als niemand haar ooit gebruikt.
Ik zeg: "De deur zonder slot is er al, ook als er geen inbreker in de straat is." Koppel terug naar E2.1: "Daar heette dit de zwakke plek. Nu heeft hij een vaste naam."
Aanvalsoppervlak was: de deuren. Kwetsbaarheid is: een deur waar iets mis mee is. Het systeem is ook de mens erbij: plek 1 en 9 van de kaart zijn ook kwetsbaarheden (N1.4 werkt dat uit).
-->

---
layout: statement
build: words
---

# Een <Marker>bedreiging</Marker> is wat een aanvaller ermee kan doen

Pas als er een aanvaller is, is er een bedreiging.

<!--
UITLEG stap 3, vervolg (0:23 tot 0:24). Eén nieuw idee: bedreiging. Aanvaller plus kwetsbaarheid plus een doel: wat kan er gebeuren? Dief + slot dat elke code goedkeurt = iemand loopt met jouw fiets weg. In E2.1 noemden we alles wat mis kan gaan een bedreiging; vanaf nu is het preciezer: wat een aanvaller met een kwetsbaarheid kan doen.
Ik zeg bij de woorden: "Kwetsbaarheid zit in het systeem. Bedreiging zit in wat er kan gebeuren." Eén kwetsbaarheid kan meer bedreigingen geven.
De naam risico noem ik hier niet; hoe groot een bedreiging is (kans en schade) komt in N1.5.
-->

---
clicks: 1
---

# Het slot controleert alleen het begin. Wat is dat?

Elke qr-code die met ST begint, opent het slot.

<Keuze :opties="['Een aanvaller', 'Een activum', 'Een bedreiging', 'Een kwetsbaarheid']" :goed="3" />

<!--
CONTROLE 4 (0:24 tot 0:25), doel 2. De bordjes gaan tegelijk omhoog, dan klik ik.
Goed: D. Het slot (een onderdeel van het systeem) heeft een zwakke plek: het controleert te weinig.
Wie C kiest, noemt wat ermee kan gebeuren: iemand maakt een code die met ST begint en zo binnenkomt. Dat is de bedreiging, de kwetsbaarheid is de zwakke controle.
Wie A of B kiest: terug naar de vier woorden van slide 11 tot en met 15.
CONTROLE 4b, doel 2, mondeling op het wisbordje: "De wifi van de stalling heeft geen wachtwoord. Is dat een bedreiging? Ja of nee." Goed: nee, dat is een kwetsbaarheid. Wie ja zegt, noemt een zwakke plek een bedreiging: ik vraag "Zit het in het systeem, of is het wat een aanvaller doet?"
Heeft minder dan 80% het goed, dan zet ik nog één geval op het bord: "Het wachtwoord van de beheerpagina is welkom1". Kwetsbaarheid? (Ja, zwak wachtwoord.) Bedreiging? (Iemand raadt het en kijkt mee.)
-->

---
clicks: 5
---

# Samen kijken: het schoolportaal met cijfers

<Systeemkaart
  :telt="false"
  :knopen="[
    { id: 'leerling', naam: 'Leerling', x: 90, y: 60, mens: true },
    { id: 'docent', naam: 'Docent', x: 90, y: 210, mens: true },
    { id: 'portaal', naam: 'Portaal', x: 340, y: 135 },
    { id: 'db', naam: 'Cijferlijst', x: 600, y: 135 },
  ]"
  :lijnen="[['leerling','portaal'],['docent','portaal'],['portaal','db']]"
  :punten="[
    { label: '1', bij: 'db', tekst: 'Activum: de cijfers. Ze moeten kloppen en privé blijven.' },
    { label: '2', bij: 'leerling', tekst: 'Aanvaller: een leerling. Motief: een hoger cijfer.' },
    { label: '3', bij: ['docent','portaal'], tekst: 'Kwetsbaarheid: docenten gebruiken overal hetzelfde wachtwoord.' },
    { label: '4', bij: 'portaal', tekst: 'Bedreiging: de leerling logt in als docent en verandert een cijfer.' },
    { label: '5', bij: ['portaal','db'], tekst: 'Oppervlak: waar kan iemand iets proberen? Denk aan inloggen door leerling en docent.' },
  ]"
/>

<!--
VOORDOEN (0:25 tot 0:31), hardop denken. Ik doe de aanvallersblik: drie vragen, steeds in dezelfde volgorde. Het portaal bestaat niet echt.
Klik 1: "Eerst de buit. Wat is hier waardevol? De cijfers. En waar zit het? In de cijferlijst."
Klik 2: "Wie wil dat hebben, en waarom? Een leerling die een hoger cijfer wil. Dat is mijn aanvaller en zijn motief."
Klik 3: "Waar is de zwakste plek? Niet het portaal zelf. Docenten gebruiken overal hetzelfde wachtwoord. Als dat uitlekt, is dat een kwetsbaarheid, ook al is het portaal prima."
Klik 4: "Wat kan hij daar doen? Inloggen als docent en een cijfer veranderen. Dat is de bedreiging. Welke eigenschap raakt het? Integriteit."
Klik 5: "Tot slot het oppervlak: hoeveel deuren heeft dit systeem? Zijn ze allemaal nodig? Wat zou ik dichtdoen?" Laat de klas een idee noemen.
Ik zeg erbij: ik ga niet uitleggen hoe je dat wachtwoord zou raden of een echt portaal zou aanvallen. Dat hoort niet bij de les en is strafbaar.
Vanaf klik 3 laat ik de klas de vraag voor de volgende klik zeggen.
-->

---
clicks: 1
---

# Deurbel: wat is de buit, waar zit de zwakke plek?

Een camera, een app, wifi en een knop. Schrijf op je wisbordje: één activum en één kwetsbaarheid.

<div v-click class="les-bijschrift" style="font-size: 26px; color: var(--c-ink)">

Hou je bordje omhoog. Ik loop langs.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:31 tot 0:36), doel 3. Werkblad opdracht 1.
Ik doe: de eerste rij van de tabel, die al op het werkblad staat (buit: de camerabeelden; aanvaller: een nieuwsgierige buurman, motief: nieuwsgierigheid; zwakke plek: een standaardwachtwoord dat niemand wijzigt).
Wij doen: rij 2, en de klas zegt wat ik moet invullen. Jij doet: alleen, op het wisbordje: één activum en één kwetsbaarheid van de deurbel (ca. 2 minuten).
Dan klik ik: de bordjes gaan omhoog, ik loop langs en kies twee goede en één fout voorbeeld uit.
Goed: activum = camerabeelden, wie er thuis is, het bellen zelf; kwetsbaarheid = een standaardwachtwoord, een app die beelden ongecodeerd verstuurt.
Veelgemaakte fout: een bedreiging als kwetsbaarheid opschrijven ("iemand kijkt mee"). Ik vraag: "Is dat een zwakke plek of wat een aanvaller doet?"
Heeft minder dan 80% het goed, dan doen we opdracht 1b (ingevuld voorbeeld) samen voordat het zelfstandig werken begint.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: maak opdracht 2 en 3.
- Vwo: maak opdracht 2 en 5.
- De eerste twee minuten werk je alleen.
- Vast? Lees een hint, vraag je buur.

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Lastig? Begin met 1b. Klaar? Maak opdracht 6.<br>Thuis havo: 4a tot en met 4d. Thuis vwo: heel 4.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 4 en 5 goed gingen; anders eerst opdracht 1b klassikaal.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint onder aan het werkblad, dan de buur, dan ik), het werk (ik kijk mee; opdracht 4 doe je thuis) en klaar (opdracht 6).
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 1b. Daarna loop ik rond, eerst langs de leerlingen die bij de wisbordjes twijfelden, en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Havo: opdracht 2 (kantine-app, 6 minuten) en 3 (oppervlak tellen en verkleinen, 4 minuten). Vwo: opdracht 2 (5 minuten) en 5 (afwegen, 5 minuten).
Opdracht 4 (Python) is huiswerk voor iedereen.
-->

---

# Vul het exit-ticket in

1. Hoeveel ingangen heeft de kantine?
2. Automaat neemt elke ronde munt. Kwetsbaarheid? Bedreiging?
3. Mag je een zwakke plek uitproberen?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:49). De klas schrijft de antwoorden op een briefje met naam en levert het in bij de deur. De kantine-code en de tekst van vraag 2 en 3 staan op het briefje.
Antwoord 1: 6 (3 + 1 + 2), doel 1. Antwoord 2: kwetsbaarheid = de automaat controleert alleen de vorm; bedreiging = iemand betaalt met een namaakmunt (doel 2). Antwoord 3: nee, niet zonder toestemming (strafbaar); wel melden bij de school of het NCSC (doel 3). Ik vraag 4 laat zien wat ik volgende les moet herhalen.
Na de les noteer ik per antwoord het percentage (goed … %, fout … %). Is minder dan 80% goed bij vraag 2, dan geef ik aan het begin van N1.2 één extra voorbeeld van kwetsbaarheid en bedreiging op het bord, voor de ophaalvraag.
-->

---
layout: end
---

# Denk als aanvaller. Handel als verdediger.

Oefenen alleen op je eigen systeem, of met toestemming.

Zie je een echte zwakke plek? Meld het bij de eigenaar of je docent.

<!--
AFSLUITING (0:49 tot 0:50). Ik zeg het expliciet: wat we vandaag deden is denkwerk op papier. Zonder toestemming binnendringen in andermans computer of netwerk is strafbaar (computervredebreuk).
Vooruitblik N1.2: we weten nu wat een aanvaller wil. Volgende les: wat gaat er precies stuk? Vertrouwelijk, kloppend of beschikbaar, en wat weegt het zwaarst?
-->
