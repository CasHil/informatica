---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "E2.3 Wachtwoorden, hashes en andere technische maatregelen"
info: Informatica havo/vwo, domein E Architectuur, subdomein E2 Security.
layout: cover
---

# Een gelekte database

Wachtwoorden, hashes en meer

<!--
Les E2.3. Vorige les: E2.2 (versleuteling). Dit is de laatste les van E2.
Klaarleggen: wisbordjes en stiften, werkblad E2.3 (één per leerling, met opdracht 0), exit-tickets, rekenmachine. Leerlingen pakken hun huiswerk van E2.1 (opdracht 5, eigen ideeën tegen zes bedreigingen) erbij.
-->

---
clicks: 1
---

# Wat gebruikt Noor om Sam iets te sturen?

Het moet iets zijn dat alleen Sam leest.

<Keuze :opties="['Haar eigen private sleutel', 'De private sleutel van Sam', 'De publieke sleutel van Sam', 'Geen sleutel']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1. Ophalen uit E2.2: het open slot. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: C. Het open slot van Sam is de publieke sleutel; alleen Sam heeft de private sleutel.
Wie B kiest, wisselt publiek en privé om: de private sleutel verlaat Sam nooit. Wie A kiest, vergeet dat Sam het kistje open moet krijgen.
Mondeling: "In welke laag zit de meeluisteraar?" (logische laag). Heeft minder dan 80% het goed, dan haal ik slide 12 van E2.2 terug: het slot, het kistje, de sleutel.
Ophaalvraag uit een eerdere unit (D1.4): "Wat geeft 5 ** 3 in Python?" (125). Ik wacht minstens drie seconden, kies de leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Ik heb dit straks nodig bij de raadtijden.
Overgang: "Onderweg is het veilig. Maar wat gebeurt er met je wachtwoord als het bij de site is aangekomen?"
-->

---
layout: statement
build: lines
---

# Een webshop is gehackt

De database staat online. Kijk wat erin staat.

<!--
ONTDEKKEN (0:03 tot 0:04). Alles hier is verzonnen: de webshop, de gebruikers, de wachtwoorden.
Ik zeg: "Iemand heeft de database van een webshop gekopieerd en online gezet. Dit is een stukje ervan." Daarna ga ik naar de volgende slide.
-->

---
clicks: 2
---

# Wat weet je nu over de wachtwoorden?

<Lek />

<!--
ONTDEKKEN (0:04 tot 0:07). Ik bedien de slide met klikken. Eerst laat ik de tabel zonder klik staan en vraag ik in tweetallen, 1 minuut: "Wat valt je op? Wat kun je lezen?"
Verwacht: je kunt geen wachtwoord lezen; de codes zijn even lang; twee gebruikers hebben dezelfde code.
Klik 1: Sam en Daan lichten op. Ik vraag: "Wat zegt dat over hun wachtwoord?" (hetzelfde). Dan vraag ik: "En wat kun je niet zien?" (wat het wachtwoord is).
Klik 2: de vraag. "Als er niet staat wat het wachtwoord is, hoe weet de site dan dat jij het goede intypt?" Ik laat twee gokken komen en ga dan naar de volgende slide.
Ik zeg het woord hash nog niet.
-->

---
clicks: 5
---

# Wat komt er uit de machine?

<div class="vs-ruim"><Voorspel :breed="330" :rijen="[
  { code: 'pizza', uit: '9ed1515819de', bij: '' },
  { code: 'pizza', uit: '9ed1515819de', bij: 'dezelfde invoer' },
  { code: 'Pizza', uit: 'f12958816a49', bij: 'één hoofdletter' },
  { code: 'pizza1', uit: '9aadd0e12af6', bij: 'één teken erbij' },
  { code: 'Een lang bericht', uit: '7bc7da55232a', bij: 'even lang' },
]" /></div>

<style>
.vs-ruim :deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 240px 1fr; }
</style>

<!--
ONTDEKKEN (0:07 tot 0:10). De klas voorspelt eerst, daarna klik ik. Dit is de machine die Sams wachtwoord in de database veranderde. We laten de eerste 12 van 64 tekens zien.
Per rij: "Wat komt eruit?" De klas schrijft een gok op en ik klik. Klik 1: pizza geeft 9ed1515819de. Klik 2: nog een keer pizza: precies hetzelfde (dat zagen we bij Sam en Daan). Klik 3: Pizza met hoofdletter: totaal anders, hoewel bijna hetzelfde. Klik 4: één teken erbij: weer totaal anders. Klik 5: een lange zin: toch even lange uitkomst.
Vragen: "Kun je uit 9ed1515819de zien dat het pizza was?" (nee) "Kun je zien dat het dicht bij pizza ligt?" (nee). Ik zeg nog niets over de naam.
Ik zeg waarop de klas let: wat gelijk blijft en wat totaal verandert. Een leerling verklaart waarom een kleine verandering een heel andere hash geeft.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen: waarom een hash, in twee zinnen
- Voorspellen: hoe lang raden duurt, uitgerekend
- Noemen: bij een bedreiging maatregel en laag

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na de ontdekking: de klas heeft zelf gezien dat er geen wachtwoord in de database staat.
Waarom dit ertoe doet: bijna elke site slaat wachtwoorden op, en bijna elke site lekt weleens. Hoe goed het is bewaard, bepaalt of jouw wachtwoord er na het lek nog veilig is.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Ik zeg ook: alle maatregelen van vandaag horen bij een bedreiging uit E2.1 en bij een laag. Het eindterm-woord is "relateren aan architectuurelementen": dat doen we met de lagen.
-->

---
layout: statement
build: words
---

# Een hash is een <Marker>vingerafdruk</Marker> van een tekst

Dezelfde tekst geeft dezelfde hash. Terugrekenen kan niet.

<!--
UITLEG stap 1 (0:11 tot 0:12). Eén nieuw idee: de naam hash en wat hij kan. De machine van de vorige slide is een hashfunctie. De uitkomst is de hash.
Drie eigenschappen, elk te zien in de vorige slide: dezelfde invoer geeft dezelfde hash; een kleine verandering geeft een heel andere hash; je kunt niet terugrekenen van hash naar tekst. Dat laatste is bewust zo gebouwd.
De hash die we gebruiken heet SHA-256, 64 tekens lang. De naam hoeven ze niet te onthouden.
Bewust nog niet: hoe de machine vanbinnen werkt.
-->

---
clicks: 4
---

# Zo controleert een site je wachtwoord

<Inloggen />

<!--
UITLEG stap 1 en VOORDOEN (0:12 tot 0:15). De klas voorspelt eerst: "Wat bewaart de site, als hij het wachtwoord niet bewaart?" (de hash). Daarna denk ik bij elke klik hardop:
Klik 0: "In de database staat alleen de hash van Sams wachtwoord. Het wachtwoord zelf staat er niet."
Klik 1: "Sam typt zijn wachtwoord in. Het gaat via HTTPS naar de server (E2.2)."
Klik 2: "De server doet met wat Sam typte dezelfde machine: hij maakt er een hash van."
Klik 3: "Ik leg de twee hashes naast elkaar. Gelijk? Dan heeft Sam hetzelfde getypt als toen hij zijn wachtwoord koos. De server hoeft het wachtwoord nergens te lezen."
Klik 4: "Typt iemand Pizza met een hoofdletter? Andere hash, geweigerd."
Ik zeg: de site bewaart dus de vingerafdruk, niet het wachtwoord. Als de database lekt, ligt er geen wachtwoord op straat.
De klas let erop welke twee hashes naast elkaar liggen. Een leerling verklaart waarom Sam binnenkomt zonder dat de site zijn wachtwoord kent.
-->

---
clicks: 4
---

# Dezelfde machine in Python

<script setup>
const code = `import hashlib
t = "pizza".encode()
uit = hashlib.sha256(t).hexdigest()
print(uit[:12])`
const stappen = [
  { regel: 1, zeg: 'Haal de bibliotheek hashlib erbij, net als random.' },
  { regel: 2, vars: { t: "b'pizza'" }, zeg: 'Dit is het wachtwoord dat Sam typt, als bytes. Het is verzonnen.' },
  { regel: 3, vars: { uit: '"9ed1515819de..."' }, zeg: 'De machine maakt de hash: 64 tekens. Hier staan er 12.' },
  { regel: 4, uit: '9ed1515819de', zeg: 'Toon alleen de eerste 12 tekens.' },
]
</script>

<CodeSpoor :code="code" :stappen="stappen" />

<!--
UITLEG stap 1, code (0:15 tot 0:16). Bij elke klik hoort één regel. Dit is geen nieuwe stof, alleen dezelfde machine in een programma.
`.encode()` en `.hexdigest()` zijn recepten: Python wil tekst eerst als bytes en laat de uitkomst als hexadecimale tekst zien (C4.2). Ik leg ze niet uit, zoals `import random` in D1.9. Ik zeg alleen: "Zo krijg je de hash van de vorige slides."
Ik loop de code regel voor regel na en noem de waarden hardop (t is b'pizza', uit begint met 9ed1515819de). Haakt iemand af, dan ga ik terug naar slide 8.
Op het werkblad (opdracht 5, thuis of op een computer) typen ze dit zelf over.
-->

---
clicks: 1
---

# Sam krijgt zijn wachtwoord per mail

Wat zegt dat over de site?

<Keuze :opties="['De site bewaart het wachtwoord zelf', 'De site rekent de hash terug', 'Dat doen alle sites met een hash', 'Het zout verraadt het wachtwoord']" :goed="0" />

<!--
CONTROLE 2 (0:16 tot 0:17). Doel 1. De bordjes gaan tegelijk omhoog.
Goed: A. Uit een hash kun je niet terugrekenen. Kan de site het wachtwoord mailen, dan heeft hij het bewaard. Dat is dus onveilig bewaard.
Wie B kiest, gelooft dat een hash terug te rekenen is: dan ga ik terug naar slide 7, "terugrekenen kan niet".
Wie C kiest, denkt dat een hash een soort versleuteling is die je kunt ontsleutelen. Versleutelen (E2.2) kan terug, een hash niet.
Wie D kiest, haalt zout erbij, dat komt pas op de volgende slide.
Heeft minder dan 80% het goed, dan speel ik slide 8, klik 3, nog eens af en vraag ik: "Waar zou de server het wachtwoord vandaan halen om het te mailen?"
-->

---
clicks: 3
---

# Hetzelfde wachtwoord geeft dezelfde hash. Wat nu?

<Zout />

<!--
UITLEG stap 2 (0:17 tot 0:20). Eén nieuw idee: zout. We gaan terug naar de gelekte tabel: Sam en Daan hadden dezelfde hash. Eerst vraag ik: "Wat is het probleem hiermee?" (wie het ene wachtwoord vindt, kent het andere; en wie een korte lijst bekende wachtwoorden afgaat, vindt in één keer alle gebruikers met dat wachtwoord).
Klik 1: "Elke gebruiker krijgt bij het kiezen van een wachtwoord een willekeurig stukje tekst, het zout."
Klik 2: "De site maakt de hash van zout plus wachtwoord. Sam en Daan hebben nog steeds hetzelfde wachtwoord, maar een andere hash."
Klik 3: "Het zout staat gewoon in de database. Het hoeft niet geheim te zijn: het zorgt ervoor dat elke hash er anders uitziet. Bij het inloggen plakt de site het zout van die gebruiker voor wat je typt, en doet dan hetzelfde als op slide 8."
Bewust nog niet: peper, trage hashes (dat noem ik alleen bij vwo).
-->

---
clicks: 1
---

# Noor en Yara kiezen allebei welkom. De site gebruikt zout.

<Keuze :opties="['Twee dezelfde hashes', 'Twee verschillende hashes', 'Geen hashes', 'Twee dezelfde zouten']" :goed="1" />

<!--
CONTROLE 3 (0:20 tot 0:21). Doel 1. Iedereen houdt het bordje tegelijk omhoog.
Goed: B. Elke gebruiker heeft een eigen zout, dus de hash van zout plus welkom verschilt.
Wie A kiest, bedoelt de situatie zonder zout (slide 4). Wie D kiest, ziet niet dat het zout juist per gebruiker verschilt.
Wie C kiest, denkt dat zout de hash vervangt.
Heeft minder dan 80% het goed, dan speel ik de Zout-slide opnieuw af, van klik 0 tot klik 2, en vraag ik steeds: "Wat verandert er in de hash?"
-->

---
clicks: 4
---

# Voorspel: hoe lang duurt het raden?

<div class="vs-ruim2"><Voorspel :breed="430" :rijen="[
  { code: '8 kleine letters', uit: '21 seconden', bij: '' },
  { code: '8 tekens, alle soorten', uit: '7 dagen', bij: '' },
  { code: '12 kleine letters', uit: '110 dagen', bij: '' },
  { code: '16 kleine letters', uit: '138 000 jaar', bij: '' },
]" /></div>

<style>
.vs-ruim2 :deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 250px 1fr; }
</style>

<div class="les-bijschrift">Aanname: 10 miljard pogingen per seconde, tegen een hash zonder zout.</div>

<!--
UITLEG stap 3 (0:21 tot 0:24). Eén nieuw idee: je kunt uitrekenen hoe lang raden duurt. De klas voorspelt eerst: "Een computer probeert alle wachtwoorden van deze soort. Hoe lang duurt het?" Per rij schrijft iedereen een gok op een briefje, daarna klik ik.
Ik reken per rij voor op het bord: 26^8 = 208 827 064 576, gedeeld door 10^10 per seconde is 21 seconden. 94^8 is ongeveer 6,1 · 10^15: 609 569 seconden is ongeveer 7 dagen. 26^12 is ongeveer 9,5 · 10^16: 110 dagen. 26^16 is ongeveer 4,4 · 10^22: ongeveer 138 000 jaar.
De klas voorspelt elke rij en let erop met hoeveel keer zoveel de tijd groeit. Een leerling verklaart waarom.
Wat valt op: elke letter erbij maakt het 26 keer zoveel. Lengte wint van ingewikkeld. Net als in E2.2: de sleutelruimte is de bescherming.
Ik zeg eerlijk dat dit alleen klopt als je het wachtwoord willekeurig kiest. Een woord uit een woordenboek of een naam staat op een lijst en is veel sneller te raden. Hoe je een wachtwoord kiest en bewaart, is een gewoonte, geen techniek (F4).
Vwo: echte sites gebruiken een trage hashfunctie, zodat 10 miljard pogingen per seconde niet haalbaar zijn. Dat staat op het werkblad (opdracht 3d).
Loopt de les uit, dan klik ik sneller door de rijen en laat ik de rest over aan opdracht 3 op het werkblad.
-->

---
clicks: 1
---

# Welk wachtwoord kost de meeste tijd om te raden?

<Keuze :opties="['8 kleine letters', '10 kleine letters', '8 tekens, alle soorten', '12 kleine letters']" :goed="3" />

<!--
CONTROLE 4 (0:24 tot 0:26). Doel 2. De wachtwoorden zijn willekeurig gekozen en de snelheid is gelijk.
Goed: D. 26^12 = 9,5 · 10^16, tegen 94^8 = 6,1 · 10^15 voor 8 tekens van alle soorten, 26^10 = 1,4 · 10^14 en 26^8 = 2,1 · 10^11.
Wie C kiest, denkt dat meer soorten tekens altijd wint. Ik vraag: "Hoeveel mogelijkheden heeft 12 kleine letters? En 8 tekens uit 94?" Daarna rekenen we het uit met de rekenmachine.
Wie A of B kiest, kijkt niet naar de lengte: elke letter erbij maakt het 26 keer zoveel.
Heeft minder dan 80% het goed, dan doe ik nog een voorbeeld op het bord: 9 kleine letters tegen 6 tekens van alle soorten (26^9 = 5,4 · 10^12 tegen 94^6 = 6,9 · 10^11).
-->

---
clicks: 2
---

# Vier maatregelen en hun laag

<Maatregelen />

<!--
UITLEG stap 4 (0:26 tot 0:30). Eén nieuw idee: bij elke bedreiging uit E2.1 hoort een maatregel in een laag. Klik 0: vier kaartjes door elkaar. De klas voorspelt eerst: "Welke laag?" Eén minuut in tweetallen. Daarna zeg ik per kaartje in één zin wat het is:
Tweede stap: naast je wachtwoord een tweede bewijs dat je het bent, zoals een code op je telefoon. Gaat het wachtwoord toch verloren, dan is er nog de tweede stap.
Updates: de maker van een programma of besturingssysteem repareert een fout. Een fout is een zwakke plek (E2.1: misbruik van een fout).
Firewall: een filter dat pakketjes tegenhoudt volgens regels, bijvoorbeeld van adressen die er niet bij horen.
Back-up: een kopie op een ander apparaat of een andere plek, zodat je niet alles kwijt bent.
Klik 1: de kaartjes gaan op hun laag. Regel (zoals in E2.1): de laag is waar de zwakke plek zit. Updates: de fout zit in een app, dus toepassingslaag; zit hij in het besturingssysteem, dan is het de logische laag. Firewall filtert pakketjes: logische laag. Tweede stap: het inloggen is onderdeel van de app: toepassingslaag. Back-up is de uitzondering: hij dicht geen zwakke plek maar laat je herstellen; zijn laag is die van de kopie, hardware op een andere plek: fysieke laag. Die uitzondering zeg ik hardop.
De klas voorspelt de laag per kaartje. Een leerling verklaart waarom de laag is waar de zwakke plek zit.
Klik 2: tegen welke bedreiging helpt elk. Een firewall houdt nepverkeer deels tegen, maar tegen een echte overbelasting is meer nodig (meer servers).
Bewust nog niet: VPN, antivirus, inbraakdetectie. Een bedreiging kan door meer dan één maatregel worden opgevangen.
-->

---
clicks: 1
---

# Een fout in de app toont andermans cijfers

Welke maatregel past?

<Keuze :opties="['Een back-up', 'Een firewall', 'Een update', 'Een tweede stap bij het inloggen']" :goed="2" />

<!--
CONTROLE 5 (0:30 tot 0:32). Doel 3. Het antwoord is één letter.
Goed: C. De oorzaak is een fout in het programma: de maker moet hem repareren, dat komt als update. Toepassingslaag.
Wie A kiest, denkt dat een back-up de fout wegneemt: het is een kopie, geen reparatie. Wie B kiest, denkt dat de fout van buiten komt als pakketje: hier zit de fout in de app zelf.
Wie D kiest, bedoelt dat de inlog beter moet: iemand die ingelogd is, ziet door de fout toch andermans cijfers.
Daarna vraag ik: "In welke laag zit de zwakke plek?" (toepassingslaag).
Heeft minder dan 80% het goed, dan doe ik slide 15, klik 2, nog eens en lees ik steeds "tegen ..." hardop.
-->

---
clicks: 4
---

# Vier soorten maatregelen

<Tijdlijn />

<!--
UITLEG stap 5 (0:32 tot 0:34). Eén nieuw idee: maatregelen zijn van vier soorten, naar het moment waarop ze werken. Ik laat het zien met één incident: een virus op een schoolcomputer, via een onbekende usb-stick.
Klik 0: "Het virus komt binnen. De rode lijn is de schade." Klik 1: preventie, vooraf: updates installeren, geen onbekende usb-sticks gebruiken. Het doel is dat het niet gebeurt. Klik 2: detectie: de virusscanner slaat alarm. Detectie merkt het op, maar repareert niets. Klik 3: repressie: de computer van het netwerk halen. De schade loopt niet verder op. Klik 4: correctie: een back-up terugzetten. Nu is de schade weg.
Vraag per klik (naamstokje): "Welke soort is dit, en waarom nu?" Koppel terug: updates en de tweede stap van de vorige slide zijn preventie; de back-up is correctie (de uitzondering van daarnet: hij dicht geen zwakke plek maar laat je herstellen); een firewall is meestal preventie, maar een firewall die alarm slaat is detectie.
Bewust niet: inbraakdetectiesystemen, incidentenplannen, wie het wanneer doet.
-->

---
clicks: 4
---

# Welke maatregel? Eerst de risico's wegen

<Stagger :at="1">

- Risicoanalyse: hoe groot is de kans, hoe groot de schade?
- Pak eerst de grootste risico's aan
- Wachtwoorddiscipline: elk account een eigen wachtwoord
- Klik niet zomaar op links of usb-sticks

</Stagger>

<!--
UITLEG stap 6 (0:34 tot 0:35). Eén minuut. Twee vakwoorden. Klik 1: een risicoanalyse zet bij elke bedreiging twee getallen of woorden: hoe groot is de kans en hoe groot is de schade. Een hoge kans met kleine schade (een spamfilter dat soms faalt) is minder erg dan een kleine kans met grote schade (water in de serverruimte). Zo kies je welke maatregel het eerst nodig is.
Klik 2: pak eerst wat het grootste risico geeft. Klik 3: wachtwoorddiscipline: de afspraak dat iedereen zijn wachtwoorden goed beheert: een eigen en lang wachtwoord per account, dat je niet deelt en niet opschrijft waar iemand het ziet. Dat is preventie door gedrag. Klik 4: ook de mens is een zwakke plek: een phishingmail (E2.1) of een onbekende usb-stick werkt alleen als iemand erop klikt of hem insteekt.
Vraag: "Welke is erger: kans 10% op een kapotte printer, of kans 1% op het verlies van alle cijfers?" Laat het ze beredeneren; er is geen goed antwoord, het gaat om afwegen.
-->

---
layout: default
class: cols-2-slide
---

# Samen: welke maatregel hoort bij welke laag?

Pak je huiswerk van E2.1 (opdracht 5) erbij. Noem maatregel en laag.

<div class="cols-2">
<div>

**Ik doe**

Meekijken op open wifi.

</div>
<div>

**Wij doen, daarna jij**

Een virus versleutelt alle bestanden.

Water in de serverruimte.

</div>
</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:35 tot 0:38). Werkblad opdracht 1. Vooraf: "Pak je ideeën van het huiswerk. Wie had het al?" Wie het huiswerk niet heeft, werkt mee vanaf dit scherm.
Ik doe: "Meekijken op open wifi. Wat is de zwakke plek? De pakketjes onderweg: logische laag. Welke maatregel? Versleutelen, HTTPS (E2.2)." Ik schrijf maatregel en laag op het bord.
Wij doen: "Een virus versleutelt alle bestanden." De klas zegt het antwoord en ik schrijf het op. Antwoord: updates (de fout in het besturingssysteem dichten die het virus gebruikte: logische laag, zoals in E2.1) en een back-up (een kopie op een andere plek: fysieke laag). Eén bedreiging, twee maatregelen in twee lagen. Dat zeg ik expliciet.
Jij doet (CONTROLE 6): "Water in de serverruimte." De leerlingen schrijven twee woorden op het wisbordje, maatregel en laag, en houden het tegelijk omhoog. Antwoord: back-up op een andere plek, fysieke laag.
Wie "updates" schrijft: updates repareren fouten, ze halen geen water uit de serverruimte. Wie "firewall" schrijft: pakketjes zijn hier niet het probleem.
Heeft minder dan 80% het goed, dan doe ik nog een geval op het bord, bijvoorbeeld een gestolen laptop zonder schijfversleuteling (versleutelen, fysieke laag), voordat de klas zelfstandig gaat werken.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo en vwo: 3 en 4
- Alleen. Eerste twee minuten: geen hulp
- Vast? Hulpkaart, je buur, dan ik
- Klaar? Begin aan het huiswerk

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Begin pas als controle 6 goed ging.
Ik zeg de zes punten: wat (de route; een rekenmachine mag), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis, ook opdracht 5 met de computer) en klaar (begin aan het huiswerk 3e).
Eerste minuut: opstarten, opdracht opzoeken. Havo: opdracht 2 (2 minuten), 3a tot en met 3c (4 minuten), 4 (3 minuten). Vwo: opdracht 3a tot en met 3d (5 minuten), 4 (4 minuten). Rekenmachine mag.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 5 of 6 onder de 80% bleef, werkt eerst met mij aan opdracht 2. Daarna vraag ik bij opdracht 2 en 4 "Wat is je volgende stap?" en bij 3 "Hoe controleer je dat?". Geen computer nodig in de les.
Huiswerk: opdracht 5 (computer, ongeveer 15 minuten, beide routes). Vwo ook 5e (ongeveer 5 minuten).
-->

---

# Wat neem je mee uit deze les?

1. Waarom bewaart een site een hash en niet het wachtwoord? Hoe controleert hij je login?
2. Je wachtwoord krijgt één letter erbij. Hoeveel keer meer pogingen?
3. De harde schijf van de server brandt af. Maatregel en laag?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 een hash is niet terug te rekenen, dus bij een lek ligt er geen wachtwoord op straat; de site hasht wat je typt en vergelijkt met de hash in de database (doel 1). 2 26 keer zoveel (doel 2). 3 een back-up op een andere plek, fysieke laag (doel 3).
Na de les noteer ik per antwoord het percentage. Is bij vraag 3 minder dan 80% goed, dan begin ik de volgende les over beveiliging met één minuut lagen en maatregelen.
-->

---
layout: end
---

# Beveiliging is meer dan techniek

Wat nog ontbreekt: de mens

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik. Alle maatregelen van vandaag zijn techniek. Een slot werkt alleen als mensen het gebruiken: afspraken en gewoontes horen er ook bij. Dat komt later in het vak (domein F); in deze les doen we dat niet.
-->
