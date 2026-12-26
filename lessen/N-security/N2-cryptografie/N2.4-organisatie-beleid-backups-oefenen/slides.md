---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "N2.4 Beveiliging organiseren: beleid, back-ups en oefenen"
info: Informatica havo/vwo, keuzethema N Security, subdomein N2 Maatregelen.
layout: cover
---

# Beveiliging organiseren

Je laptop wordt gestolen. Ben je dan ook alles kwijt?

<!--
Les N2.4. Vorige les: N2.3 (bewijzen wie je bent). Volgende les: N2.5 (eindopdracht).
Ik leg klaar: per leerling een wisbordje, een stift, het werkblad N2.4 en een briefje voor het exit-ticket.
Het werkblad deel ik pas uit op slide 14. Eerder verklapt het de ontdekking.
-->

---
clicks: 1
---

# Een back-up: wat doet hij?

<Keuze :opties="['Hij voorkomt de bedreiging', 'Hij herstelt na de schade', 'Hij houdt aanvallers buiten', 'Hij versleutelt het bericht']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1. Ophalen uit E2.3: de back-up als enige maatregel die herstelt, niet voorkomt. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Updates voorkomen, een firewall houdt buiten, een back-up herstelt.
Wie A kiest, denkt dat een back-up een fout wegneemt. Wie C kiest, verwart hem met een firewall. Wie D kiest, verwart hem met versleuteling (N2.2).
Heeft minder dan 80% het goed, dan zet ik de drie woorden voorkomen, buiten houden en herstellen op het bord, elk met een voorbeeld uit E2.3.
Tweede vraag mondeling, uit N1.5: "Een risico is kans maal gevolg. Welke twee dingen vermenigvuldig je?" (kans en gevolg). Ik heb dat straks nodig bij minste rechten. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Overgang: "Een back-up herstelt. Maar herstelt hij ook echt? Dat gaan we zelf uitzoeken."
-->

---
layout: statement
build: lines
clicks: 1
---

# Studio Lente heeft alle foto's op één laptop

Vier opzetten, vijf rampen. Welke opzet overleeft welke ramp?

<!--
ONTDEKKEN (0:03 tot 0:05). Studio Lente is een fotostudio van één fotograaf en bestaat niet echt. Alle foto's staan op één laptop. Er zijn vier manieren om dat te beschermen (komt op de volgende slide).
Het activum zijn de foto's, elke ramp is een bedreiging (N1.1). Ik zeg: "Ik laat zo vier opzetten zien en vijf rampen. Bij elke ramp schrijf je op je wisbordje de nummers van de opzetten die de foto's behouden." Dat is voorspellen. Geen aanval wordt uitgevoerd: het zijn rampen op papier.
-->

---
clicks: 5
---

# Welke opzet overleeft welke ramp?

<BackupRamp />

<!--
ONTDEKKEN (0:05 tot 0:10). Klik 0: de vier opzetten. Ik laat de klas ze lezen: wat is opzet 2 precies (een vrijdagse kopie, in de tas, aangesloten)? Opzet 3: een cloudmap die alles bijwerkt (synchroniseren). Opzet 4: schijf thuis en een schijf bij familie.
Bij elke klik hoort een ramp: eerst schrijft iedereen de nummers op het bordje (10 seconden), de bordjes gaan op mijn teken omhoog, dan klik ik.
Let op "erbij" bij opzet 2 en 4: de kopie van vorige week blijft bewaard.
Klik 1, tas gestolen: 3 en 4 blijven (2 ligt in dezelfde tas). Klik 2, opslag defect: 2, 3 en 4. Klik 3, map gewist en een week niets gemerkt: 2 en 4 (versies van vorige vrijdag); 3 niet, want de cloudmap heeft het wissen meegenomen. Klik 4, ransomware: alleen 4 (de schijf van opzet 2 is aangesloten en dus ook versleuteld; opzet 3 synchroniseert de versleutelde bestanden). Klik 5, brand: 3 en 4.
De klas let op twee dingen: ligt de kopie op een andere plek, en verandert de kopie mee? Na elke ramp verklaart een leerling, gekozen met een naamstokje, waarom een opzet het wel of niet overleeft.
Eindstand: 0, 2, 3 en 5 van 5. Ik vraag: "Wat heeft opzet 4 wat de andere niet hebben?" Ik laat het patroon komen: meer kopieën, een andere plek, een kopie die niet meeverandert. Ik noem nog geen namen.
-->

---
layout: statement
build: words
---

# Kopieën, andere plek, en één die <Marker>niet meeverandert</Marker>

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin. Een leerling zegt hem in eigen woorden. Nu krijgt het een naam: de 3-2-1-regel (volgende stappen).
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Beoordelen welke rampen een back-up overleeft
- Dataverlies en schade van een storing uitrekenen
- Een maatregel kiezen en het nut uitleggen

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Na de ontdekking: de klas heeft het patroon net zelf gezien.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: techniek alleen is niet genoeg. Wat een organisatie vooraf afspreekt, bewaart en oefent, bepaalt hoe erg het wordt als het misgaat. In de eindopdracht (N2.5) adviseer je ook over dit soort maatregelen.
-->

---
clicks: 4
---

# De 3-2-1-regel, plus één die niet meeverandert

<div v-click class="les-stap">

**3 kopieën.** Het origineel en twee back-ups.

</div>

<div v-click class="les-stap">

**2 soorten opslag.** Bijvoorbeeld schijf en cloud: een fout in één soort treft niet alles.

</div>

<div v-click class="les-stap">

**1 op een andere plek.** Brand en diefstal raken één plek.

</div>

<div v-click class="les-stap">

**1 die niet meeverandert.** Offline, of met oude versies die een aanvaller niet kan wissen. Synchroniseren (een map overal gelijk houden) is geen back-up.

</div>

<style>
.les-stap { margin: 0 0 8px; font-size: 24px; }
.les-stap p { margin: 2px 0; }
</style>

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén klik per regel. Ik koppel elke regel aan een ramp van de vorige slide: 3 kopieën (opzet 1 had er één), 2 soorten (een fout in de opslag), 1 elders (tas en brand), 1 die niet meeverandert (wissen na een week en ransomware).
Ik zeg: "De 3-2-1-regel is een bekende vuistregel. De vierde regel is wat opzet 3 niet had: een cloudmap die alles bijwerkt, werkt ook je vergissingen en de ransomware bij. Synchroniseren is geen back-up."
Eerlijk gezegd hebben sommige diensten een prullenbak of bewaren ze versies een tijdje. Dat kan helpen. Per dienst moet je nakijken wat ze bewaart en hoelang.
-->

---
clicks: 1
---

# De cloudmap synchroniseert alles. Is dat een back-up?

<Keuze :opties="['Ja, het is een kopie elders', 'Ja, want de cloud is altijd veilig', 'Nee, want de cloud kopieert niets', 'Nee, een gewiste of versleutelde map wordt ook bijgewerkt']" :goed="3" />

<!--
CONTROLE 2 (0:14 tot 0:15). Doel 1. De bordjes gaan tegelijk omhoog.
Goed: D. De wijziging gaat mee; er is geen oude versie.
Wie A kiest, ziet alleen de plek. Wie B kiest, verwart de plek van de opslag met het kunnen terugdraaien. Wie C kiest, begrijpt niet wat synchroniseren is.
Heeft minder dan 80% het goed, dan laat ik slide 4, klik 3 en klik 4 naast elkaar zien: wat gebeurde er met opzet 3?
-->

---
clicks: 4
---

# Hoeveel werk raak je kwijt?

<Tijdlijn />

<!--
UITLEG stap 2 (0:15 tot 0:19). Eén klik per stap. Eerst laat ik de klas voorspellen.
Klik 0: "Elke nacht om 02:00 een back-up."
Klik 1: "Om 16:00 valt het systeem uit." De klas let op het begin en het eind van de tijdlijn; een leerling verklaart de uitkomst. Ik laat voorspellen: "Hoeveel uur werk van die dag ben je kwijt?"
Klik 2: "Van 02:00 tot 16:00: 14 uur. Dat is het dataverlies: het werk sinds de laatste back-up. Het is hoogstens zo groot als de tijd tussen twee back-ups."
Klik 3: "Het terugzetten kost 4 uur. Dat is de hersteltijd: zo lang ligt het stil."
Klik 4: "Een back-up elk uur: hoogstens 1 uur kwijt. Maar het kost meer opslag en rekentijd. Je kiest dus het schema met de organisatie: wat mag je kwijt, hoe lang mag het stil?" Vakwoorden (alleen noemen): RPO voor het dataverlies, RTO voor de hersteltijd.
Dan de herstelproef, hardop: "Een back-up die je nooit hebt teruggezet, is niet meer dan hopen dat het werkt. Pas als je het hebt geprobeerd, weet je of het werkt en hoe lang het duurt. Dat noemen we een herstelproef."
-->

---
clicks: 1
---

# Back-up om 01:00, storing om 12:00. Hoeveel uur kwijt?

<Keuze :opties="['1 uur', '11 uur', '12 uur', '24 uur']" :goed="1" />

<!--
CONTROLE 3 (0:19 tot 0:21). Doel 2. De bordjes gaan tegelijk omhoog.
Goed: B. 12 min 1 is 11 uur.
Wie A kiest, neemt het uur van de back-up. Wie C kiest, rekent vanaf 00:00. Wie D kiest, neemt de hele dag.
CONTROLE 3b en 3c, doel 2, mondeling op het wisbordje: "Het systeem ligt 4 uur stil. Is dat het dataverlies? Ja of nee." Goed: nee, dat is de hersteltijd. En: "Je bent 11 uur werk kwijt. Is dat de hersteltijd? Ja of nee." Goed: nee, dat is het dataverlies. Dataverlies is het werk sinds de laatste back-up; hersteltijd is hoe lang het stil ligt.
Heeft minder dan 80% het goed, dan zet ik nog één voorbeeld op het bord: back-up om 22:00, storing om 03:00 (dat is 5 uur, over middernacht).
-->

---
clicks: 4
---

# Wie mag wat?

<Rechten />

<!--
UITLEG stap 3 (0:21 tot 0:25). Eén klik per stap. Eerst laat ik de klas voorspellen bij klik 0: "Iedereen mag alles. Het account van de stagiair wordt gehackt. Hoeveel mappen ziet de aanvaller?" De klas let op het aantal mappen en na klik 3 verklaart een leerling het verschil.
Klik 1: "Zes van zes: een gehackt account is net zo machtig als de persoon, en iedereen kan alles."
Klik 2: "Minste rechten: elke persoon krijgt alleen wat hij nodig heeft. De stagiair alleen de planning, de assistent drie mappen."
Klik 3: "Dezelfde hack. Nu ziet de aanvaller één van zes. Het gevolg is kleiner geworden, de kans niet. Van de vier keuzes uit N1.5 is dit verkleinen: risico is kans maal gevolg, dus het risico daalt."
Klik 4: "Zo'n regel schrijf je op: beleid. Een goede regel zegt wie, wat en wanneer: wie geeft rechten, welke rechten krijgt een nieuw account, en wanneer kijk je erna. Beleid is een afspraak tussen mensen."
Ik zeg erbij: techniek (een wachtwoordkluis, een tweede stap) kan niet bepalen wie wat zou mogen. Dat doet de organisatie.
-->

---
clicks: 1
---

# Account van een stagiair gehackt. Welke maatregel helpt?

<Keuze :opties="['Een langer wachtwoord voor de eigenaar', 'Elke maand een nieuwe stagiair', 'De stagiair krijgt alleen de rechten die hij nodig heeft', 'Alle mappen delen']" :goed="2" />

<!--
CONTROLE 4 (0:25 tot 0:27). Doel 3. De bordjes gaan tegelijk omhoog.
Goed: C. Minste rechten maakt het gevolg kleiner. Na het antwoord: "Welke van de vier keuzes uit N1.5 is dit?" (verkleinen).
Wie A kiest, beschermt een ander account. Wie B kiest, verandert niets aan de rechten. Wie D kiest, maakt het erger.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 11 en laat ik klik 1 en klik 3 naast elkaar zien.
-->

---
clicks: 4
---

# Ik kies een back-upschema voor Webwinkel Bloem

Open 08:00 tot 22:00, 30 euro per bestelling, nu één back-up per nacht.

<div v-click class="les-stap">

**1. Wat mag ik kwijt?** 12 bestellingen per uur. 14 uur is 168 bestellingen, 5040 euro.

</div>

<div v-click class="les-stap">

**2. Hoe lang mag het stil?** Hoogstens 2 uur. Dat kost 720 euro aan bestellingen.

</div>

<div v-click class="les-stap">

**3. Wat kost het?** Elk uur een back-up: 50 euro per maand extra.

</div>

<div v-click class="les-stap">

**4. Keuze en grens.** Elk uur, plus een kopie offline. Grens: nog nooit teruggezet, dus ik weet niet of het werkt.

</div>

<style>
.les-stap { margin: 0 0 8px; font-size: 24px; }
.les-stap p { margin: 2px 0; }
</style>

<!--
VOORDOEN (0:27 tot 0:30). Eén klik per denkstap, steeds dezelfde vier vragen. Webwinkel Bloem (bestaat niet echt) is overdag open van 08:00 tot 22:00, gemiddeld 12 bestellingen per uur, ongeveer 30 euro per bestelling. Nu maakt de winkel één back-up per nacht.
Klik 1: "Eerst: wat mag ik kwijt? In het slechtste geval valt het uit vlak voor sluiting. Dan ben ik 14 uur open geweest sinds de back-up: 14 keer 12 is 168 bestellingen. Keer 30 euro: 5040 euro."
Klik 2: "Hoe lang mag het stil? Elk uur stil is 12 bestellingen, 360 euro. Twee uur is 720 euro. Dat is mijn grens voor de hersteltijd."
Klik 3: "Wat kost het? Elk uur een back-up kost 50 euro per maand extra, dat is 600 euro per jaar."
Klik 4: "Keuze: elk uur een back-up van de bestellingen. Dan is het slechtste geval 1 uur, 12 bestellingen, 360 euro. Dat scheelt 4680 euro per storing. Ook een kopie op een andere plek, en offline (3-2-1). En de grens: ik heb nog nooit teruggezet. Zonder herstelproef weet ik niet of het 2 uur kost."
Ik zeg erbij: "Wat mag ik kwijt, hoe lang mag het stil, wat kost het, wat is de grens. Die vier vragen gebruiken jullie zo zelf."
-->

---
clicks: 2
---

# Zaterdag 08:00: alle bestanden zijn onleesbaar

Wat doe je? Zet met je buur de letters in de goede volgorde.

<div v-click class="les-stap">

**A** Computers loskoppelen van het netwerk. **B** Losgeld betalen. **C** De eigenaar en de beheerder bellen. **D** Op een schone computer herstellen uit de offline back-up. **E** Wachtwoorden wijzigen. **F** Klanten informeren.

</div>

<div v-click class="les-stap">

**Het draaiboek:** A, C, D, E, F. Nooit B.

</div>

<style>
.les-stap { margin: 0 0 8px; font-size: 24px; }
</style>

<!--
BEGELEIDE INOEFENING, ik doe en wij doen (0:30 tot 0:33). Ik doe de eerste handeling voor: "Wat verspreidt zich? De versleuteling gaat over het netwerk. Dus eerst loskoppelen, A. Dat stopt de schade."
Wij doen: de klas zet de rest in volgorde, in tweetallen, 1 minuut op het wisbordje: B hoort er niet in. Klik 1 toont de handelingen, klik 2 het draaiboek. Daarna vraag ik "Waarom C na A?" (eerst stoppen, dan beslissen met mensen die er verstand van hebben), "Waarom wijzig je wachtwoorden vanaf een schone computer?" (anders ziet de aanvaller het nieuwe wachtwoord; vanaf een schone computer mag E ook voor D), "Waarom nooit B?" (geen garantie dat je de bestanden terugkrijgt; je betaalt de aanvaller; de aanvaller komt terug). Bij een datalek met persoonsgegevens (zoals een klantlijst) is melden bij de Autoriteit Persoonsgegevens (autoriteitpersoonsgegevens.nl) verplicht zonder onredelijke vertraging en zo mogelijk binnen 72 uur na kennisname, tenzij een risico voor betrokkenen onwaarschijnlijk is (AVG art. 33). Bron: Autoriteit Persoonsgegevens, Datalekken (autoriteitpersoonsgegevens.nl); Verordening (EU) 2016/679 (AVG), art. 33.
Dit is geen aanval en geen echte situatie: een oefening op papier.
-->

---
clicks: 1
---

# Een draaiboek dat nooit is geoefend. Wat gaat er mis?

Noem één ding. Schrijf het op je wisbordje.

<div v-click class="les-stap">

Bijvoorbeeld: het telefoonnummer klopt niet. De back-up blijkt niet terug te zetten. Niemand weet wie beslist.

</div>

<style>
.les-stap { margin: 0 0 8px; font-size: 24px; }
</style>

<!--
BEGELEIDE INOEFENING, jij doet, CONTROLE 5 (0:33 tot 0:35). Schrijf-en-toon: iedereen schrijft één ding op, op mijn teken tegelijk omhoog. Doel 3.
Goed: elk antwoord dat iets noemt wat pas blijkt als je het doet: een nummer dat verouderd is, een back-up die niet terug te zetten is, onduidelijke rollen, een wachtwoord dat op de kapotte computer ligt, een herstel dat veel langer duurt dan gedacht.
Wie "niets, het is een goed plan" schrijft, hoort van mij dat het plan op papier staat en dat pas een oefening laat zien wat ontbreekt. Wie iets vaags schrijft ("het gaat fout"), vraag ik: "Wat precies?"
Daarom oefen je: een kleine oefening (alleen met papier, of een herstelproef) kost een uur en laat zien wat er ontbreekt, zodat het echte moment minder kost.
Heeft minder dan 80% het goed, dan geef ik nog één voorbeeld: een brandoefening op school. Wat leer je daarvan?
-->

---

# Nu jij, op het werkblad

- Havo doet 2a, 2b, 3a, 3b, 4a, 4b.
- Vwo doet 2a, 2b, 2d, 2e, 3.
- De eerste twee minuten werk je alleen.
- Vast? Hint, dan buur, dan ik.

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Thuis: 2c, 4c, 4d, 5.<br>Vwo ook: 4a, 4b, rest van 3. Klaar? 6.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 4 en 5 goed gingen. Ging het niet goed, dan doe ik eerst een voorbeeld samen en kort ik het zelfstandig werken in.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (de hints onderaan het werkblad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 2a. Tijdens het rondlopen vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
De eerste minuut gaat op aan opstarten. Havo: opdracht 2a en 2b (3 minuten), 3a en 3b (3 minuten), 4a en 4b (3 minuten). Vwo: 2a en 2b (3 minuten), 2d en 2e (2 minuten), 3a en 3b (2 minuten), het begin van 3c tot en met 3e (2 minuten); 4a en 4b thuis.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie klaar is, doet opdracht 6. Geen computer nodig in de les.
-->

---

# Wat neem je mee uit deze les?

Back-up 21:00. Storing 04:00. Herstel 3 uur, 100 euro per uur.

1. Waarom is synchroniseren geen back-up?
2. Wat is het dataverlies? Wat kost het stilliggen?
3. Noem een organisatorische maatregel. Wat voegt die toe?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:49). De klas schrijft de antwoorden op een briefje met naam en levert het in bij de deur.
1. Doel 1 (beoordelen): een wijziging of versleuteling wordt ook bijgewerkt; er is geen oude versie.
2. Doel 2 (uitrekenen): 7 uur dataverlies (van 21:00 tot 04:00, over middernacht) en 3 uur stil maal 100 euro is 300 euro.
3. Doel 3 (kiezen): bijvoorbeeld minste rechten (verkleint het gevolg van een gehackt account), een draaiboek (iedereen weet wat te doen) of een herstelproef. Wat zo'n maatregel toevoegt aan techniek: afspraken vastleggen en vooraf testen.
Na de les noteer ik per antwoord het percentage. Is bij een vraag minder dan 80% goed, dan begin ik N2.5 met één voorbeeld op het bord van wat daar misging.
-->

---
layout: end
---

# Nu ga jij adviseren

Volgende les: de eindopdracht

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op N2.5. Je kent nu technische en organisatorische maatregelen. In de eindopdracht kies je er een passend pakket voor een echte toepassing en leg je uit waarom.
-->
