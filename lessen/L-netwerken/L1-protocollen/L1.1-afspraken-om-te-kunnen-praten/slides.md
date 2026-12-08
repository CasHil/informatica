---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "L1.1 Afspraken om te kunnen praten: protocollen"
info: Informatica havo/vwo, keuzethema L Netwerken, subdomein L1 Netwerkcommunicatie.
layout: cover
transition: slide-left
---

# Afspraken om te kunnen praten

Protocollen

<!--
Les L1.1, de eerste les van keuzethema L Netwerken. Eerste les van het thema; de kern eindigt met E2.3. Volgende les: L1.2 Lagen: van kabel tot app.
Klaarleggen: wisbordjes en stiften, werkblad L1.1 (één per leerling, de kopieerpagina "Ontdekken" bovenaan), exit-tickets.
Leerlingen hebben vandaag alleen pen en werkblad nodig. De computer is voor het huiswerk.
-->

---
clicks: 1
---

# Waarom begrijpt de server dit bericht?

Je browser stuurt `GET /over.html HTTP/1.1`. Schrijf de letter op je wisbordje.

<Keuze :opties="['De server raadt wat je bedoelt', 'Het zijn computers van hetzelfde merk', 'Allebei volgen ze dezelfde afspraak over zo\'n bericht', 'De router vertaalt het bericht']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit E1.8: HTTP als afspraak tussen browser en server, en uit E1.6/E1.7: wat een router doet.
Iedereen schrijft, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is C. Wie A kiest, denkt dat een computer wel kan raden: vandaag blijkt dat dat niet kan. Wie B kiest, denkt dat het merk ertoe doet: dat ontkrachten we straks met de standaard. Wie D kiest, geeft de router een taak die hij niet heeft (hij geeft pakketjes door, E1.7).
Tweede ophaalvraag, mondeling, uit C4.4: "Een telefoon stuurt de letter A als het getal 65. Waarom leest een andere computer dat weer als A?" Wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: allebei gebruiken ze dezelfde tabel (ASCII of Unicode). Zegt de leerling "dat raadt hij", dan zeg ik dat dit vandaag nog terugkomt.
Zeg na de klik: "Een afspraak. Maar wat spreek je dan precies af? Dat gaan jullie zelf uitzoeken, met een briefje."
-->

---

# Deze unit gaat over afspraken in een netwerk

- Nu: wat een protocol is
- Daarna: lagen van kabel tot app
- Dan: verlies en drukte opvangen
- Tot slot: je eigen protocol bouwen

<!--
OVERZICHT (0:04, een halve minuut). Dit is de eerste les van de unit. Ik zeg in één adem wat de vijf lessen opleveren: L1.1 wat een protocol is, L1.2 hoe afspraken in lagen op elkaar passen, L1.3 en L1.4 wat er gebeurt bij verlies en bij drukte, L1.5 een eigen protocol bouwen en testen.
Het eerste punt is vandaag. Ik ga er niet op in: de rest komt in de volgende lessen.
-->

---
layout: statement
---

# Schrijf deze reservering zo kort mogelijk op

Noor, 3 april, 19:30 uur, 4 personen. Alleen cijfers en de naam.

<!--
ONTDEKKEN, ronde 1 (0:04 tot 0:07). Op het werkblad staat bovenaan "Ontdekken": een vak voor het briefje en een leeg formulier (naam, datum, tijd, aantal personen).
Opdracht: schrijf de reservering zo kort mogelijk op in het vak "Briefje": alleen cijfers en de naam, geen woorden zoals april of uur. Eén regel. 1 minuut.
Daarna schuift iedereen het werkblad naar de buurman. De buurman vult het formulier in alleen op basis van het briefje, zonder te vragen wat er bedoeld is. 1 minuut.
Ik zeg nog niets over formaat of protocol. Loop rond en kijk wat leerlingen schrijven: volgorde van de gegevens, streepjes, punten, dubbele punten.
-->

---
clicks: 3
---

# Wat betekent dit briefje?

`3-4  4  Noor  19.30`

<Stagger :at="1">

- 3-4: 3 april of 4 maart?
- 4: personen of een andere datum?
- 19.30: tijd of bedrag?

</Stagger>

<!--
ONTDEKKEN (0:07 tot 0:09). Eén voorbeeldbriefje van wat er misgaat; gebruik liever een echt briefje uit de klas.
Vraag de klas eerst: "Hoeveel buren hebben het formulier goed gevuld?" Handen omhoog. Schrijf op het bord twee of drie echte briefjes uit de klas, met wat de buurman las.
Bij elke klik een vraag die niemand kan beantwoorden zonder afspraak. In Nederland staat de dag voor de maand, in de Verenigde Staten de maand voor de dag: 4/3 is daar 3 april en hier 4 maart .
Vraag: "Hoe slim de buurman ook is, kan hij dit weten?" Nee: de informatie staat niet in het briefje. Het zat in jouw hoofd.
-->

---
clicks: 1
---

# Ronde 2: spreek eerst met de klas één vorm af

- Welke gegevens, in welke volgorde?
- Welk teken ertussen?
- Dag of maand eerst?

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Nieuw briefje: Yara, 5 juni, 12:15 uur, 2 personen. Schrijf het volgens de afspraak.

</div>

<!--
ONTDEKKEN, ronde 2 (0:09 tot 0:13). Eerst 2 minuten: de klas stelt samen één vorm vast. Ik schrijf op het bord wat er afgesproken wordt, met een voorbeeld, bijvoorbeeld: naam;dag-maand;tijd;personen en dus Noor;3-4;19:30;4.
Laat de klas elke keuze zelf maken (puntkomma of komma, dag of maand eerst). Ik zeg niet welke vorm de beste is: elke vorm werkt, mits iedereen dezelfde kiest.
Klik: nieuw briefje voor Yara, volgens de afspraak. Op het werkblad bij Ronde 2: 1 minuut schrijven, buurman leest en vult het formulier in, 1 minuut.
Controle: "Hand omhoog als je buurman het nu goed las." Dat is bijna iedereen. Zeg: "Wat is er veranderd? De buurman is niet slimmer geworden."
Loopt het uit: de afspraak van de klas mag ik zelf voorstellen.
-->

---
layout: statement
build: words
---

# Een afspraak over de vorm heet <Marker>formaat</Marker>

<!--
ONTDEKKEN, de naam (0:13). Dit is wat ze net zelf deden: welke gegevens, in welke volgorde, met welke tekens ertussen. Dat is het formaat van een bericht.
Schrijf "formaat" op het bord naast hun afspraak.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen: formaat en volgorde noemen
- Controleren: de geschonden regel aanwijzen
- Uitleggen: waarom standaarden apparaten laten samenwerken

</Stagger>

<!--
DOELEN (0:14 tot 0:15). De doelen komen bewust na het spel: de leerlingen hebben net zelf gemerkt dat zonder afspraak niets werkt.
Waarom dit ertoe doet: elke app die iets over internet doet, praat via zo'n afspraak. Wie de afspraak kan lezen, kan zien waarom iets misgaat, en weet wat een slim apparaat nodig heeft om met een ander apparaat te praten.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 wordt gecontroleerd bij controle 1 en in het exit-ticket (vraag 1), doel 2 bij controle 2 en 3 en in het exit-ticket (vraag 2), doel 3 bij controle 4 en in het exit-ticket (vraag 3).
-->

---
clicks: 6
---

# Wie praat wanneer? Dat spreek je ook af

<Gesprek :berichten="[
  { van: 'klant', tekst: 'HOI Sam' },
  { van: 'server', tekst: 'OK' },
  { van: 'klant', tekst: 'BESTEL 2 jam' },
  { van: 'server', tekst: 'OK 6' },
  { van: 'klant', tekst: 'DAG' },
  { van: 'server', tekst: 'DAG' },
]" />

<!--
UITLEG stap 2 (0:15 tot 0:18). Eén nieuw idee: ook de volgorde van de berichten is afgesproken. Een pannenkoekenhuis dat je via je telefoon bestelt, "BESTEL".
Voor elke klik vraag ik de klas: "Wie is aan de beurt? Wat zegt hij?" De gele naam boven de lijn laat zien wie aan de beurt is. De klas voorspelt, dan klik ik. De klas let op de gele naam en op wat afwijkt van haar voorspelling. Na klik 2 verklaart een leerling waarom de klant niet meteen BESTEL kan sturen.
Klik 1 tot en met 4: de klant begint met HOI en zijn naam, de server zegt OK, de klant bestelt twee jam, de server noemt de prijs. Klik 5 en 6: DAG en DAG.
Vraag na klik 2: "Wat zou er gebeuren als de klant meteen BESTEL stuurt, zonder HOI?" Laat een paar leerlingen antwoorden; dit is de opmaat naar controle 1.
Wat er bewust nog niet bij komt: wat als een bericht niet aankomt of dubbel aankomt (L1.3), en hoe het bericht zelf door het net gaat (L1.2).
-->

---
layout: statement
build: words
---

# Formaat plus volgorde heet een <Marker>protocol</Marker>

<!--
UITLEG stap 2 (0:18). De naam: een protocol is een afspraak over twee dingen: hoe een bericht eruitziet (formaat) en wie wanneer wat zegt (volgorde).
Schrijf op het bord: protocol = formaat + volgorde. Daarmee is E1.8 verklaard: HTTP is een protocol. In het alledaagse leven: een brief heeft een formaat (adres, aanhef) en een volgorde (eerst aanhef, dan tekst).
-->

---
clicks: 1
---

# Een klant stuurt als eerste bericht BESTEL 2 jam

Welk deel van de afspraak is geschonden?

<Keuze :opties="['Het formaat', 'De volgorde', 'Allebei', 'Geen van beide']" :goed="1" />

<!--
CONTROLE 1 (0:18 tot 0:20). Wisbordjes, tegelijk omhoog. Doel 1.
Goed is B. Het bericht zelf is volledig in orde (BESTEL, een cijfer, een soort): het formaat klopt. Maar het komt voor HOI: de volgorde klopt niet.
Wie A kiest, kijkt alleen naar de vorm van het bericht en niet naar het moment. Wie C kiest, haalt de twee door elkaar. Wie D kiest, ziet de fout niet. Terug naar slide 9 (klik 3): hoe laat het bericht eigenlijk binnen?
Minder dan 80% goed: nog één voorbeeld op het bord: "HOI" met het cijfer 5 erachter in plaats van een naam. Dat is een formaatfout of een volgordefout? Dan verder.
-->

---
class: cols-2-slide
---

# De afspraak voor BESTEL

<div class="cols-2">
<div>

**Formaat**

- Eén regel per bericht
- HOI naam, BESTEL aantal soort, DAG
- Opdracht in hoofdletters
- Aantal: een cijfer van 1 tot 9

</div>
<div>

**Volgorde**

- De klant begint
- Eerst HOI, één keer
- Dan BESTEL, zo vaak je wilt
- DAG sluit af, daarna niets

</div>
</div>

<div class="les-bijschrift">De server antwoordt OK, OK prijs (3 euro per stuk), FOUT reden of DAG.</div>

<!--
UITLEG stap 3 (0:20 tot 0:22). Eén nieuw idee: je kunt een protocol lezen als een lijst regels, en een bericht of gesprek ertegen controleren. Dit blijft op het scherm bij het voordoen en bij de volgende controles.
Loop het kort door: links wat er in een bericht staat, rechts in welke volgorde. De server antwoordt altijd op het bericht dat de klant net stuurde.
Vraag: "In welke volgorde controleer je een bericht?" Wij gaan van boven naar beneden door de regels.
Wat er bewust niet bij komt: een programma dat dit doet (dat is werkblad opdracht 5).
-->

---
clicks: 4
---

# Ik controleer BESTEL drie spek

<Controleren
  :woorden="['BESTEL', 'drie', 'spek']"
  :stappen="[
    { vraag: 'Bekende opdracht in hoofdletters?', vakjes: [0], ok: true },
    { vraag: 'Drie delen: opdracht, aantal, soort?', vakjes: [0, 1, 2], ok: true },
    { vraag: 'Aantal is een cijfer van 1 tot 9?', vakjes: [1], ok: false },
  ]"
  uit="FOUT aantal"
/>

<!--
VOORDOEN, hardop denken (0:22 tot 0:25). Eén klik per denkstap. Voor klik 1 vraag ik: "Waar begin je met controleren?"
Klik 1: "Ik lees het bericht woord voor woord. Eerste woord: BESTEL. Hoofdletters, en het staat in de lijst: HOI, BESTEL, DAG. Dat klopt."
Klik 2: "BESTEL hoort bij twee dingen erna: een aantal en een soort. Ik tel: BESTEL, drie, spek. Drie delen. Dat klopt ook."
Klik 3: "Nu het aantal. Het protocol zegt: een cijfer van 1 tot en met 9. 'drie' is een woord, geen cijfer. Hier gaat het mis."
Klik 4: "Ik hoef niet verder te zoeken. Een regel uit de afspraak schenden is genoeg: de server antwoordt FOUT aantal."
Zeg expliciet: ik controleer van links naar rechts en stop bij de eerste fout; vandaag gaat het erom dat je de volgorde van controleren hardop kunt zeggen.
-->

---
clicks: 4
---

# Geldig of fout? Schrijf het op

<Voorspel :breed="300" :rijen="[
  { code: 'BESTEL 3 spek', uit: 'geldig', bij: 'OK 9' },
  { code: 'BESTEL 3', uit: 'fout', bij: 'soort mist' },
  { code: 'bestel 2 kaas', uit: 'fout', bij: 'hoofdletters' },
  { code: 'BESTEL 9 kaas', uit: 'geldig', bij: 'OK 27' },
]" />

<!--
CONTROLE 2 (0:25 tot 0:27). Wij doen, doel 2. Aanname: het gesprek is net begonnen en HOI is gelukt.
Voor elke klik: iedereen schrijft "geldig" of "fout" op het wisbordje en steekt tegelijk op. Daarna klik ik en benoem ik de reden.
Rij 1: geldig. Rij 2: soort mist, twee delen in plaats van drie. Rij 3: hoofdletters. Rij 4: geldig, 9 is nog toegestaan, prijs 27.
Wie bij rij 4 "fout" schrijft, denkt dat 9 te veel is: lees de regel "van 1 tot en met 9" nog eens. Wie bij rij 3 "geldig" schrijft, mist hoofdletters: terug naar de regel op slide 12.
Minder dan 80% goed op deze rijen: voordoen nog eens met rij 3 (hardop), dan verder.
-->

---
clicks: 1
---

# Welk bericht komt op het verkeerde moment?

```text
1  klant   HOI Sam
2  server  OK
3  klant   DAG
4  server  DAG
5  klant   BESTEL 2 jam
```

<Keuze :opties="['Bericht 2', 'Bericht 3', 'Bericht 4', 'Bericht 5']" :goed="3" />

<!--
CONTROLE 3 (0:27 tot 0:30). Jij doet, doel 2: nu het hele gesprek in plaats van één bericht. Wisbordjes, tegelijk omhoog.
Goed is D. Bericht 5 komt na DAG, en na DAG mag er niets meer. Elk bericht afzonderlijk heeft een goed formaat: de fout zit in de volgorde.
Wie B kiest, denkt dat DAG te vroeg is: de klant mag weggaan wanneer hij wil, ook zonder bestelling. Wie A of C kiest, kijkt naar de server: die doet niets fout, hij antwoordt alleen.
Vraag door: "Wat antwoordt de server op bericht 5?" FOUT volgorde.
Minder dan 80% goed: terug naar slide 12, rechterkolom, en doe het gesprek stap voor stap met hun vinger op de regels.
-->

---
clicks: 7
---

# Echte protocollen lijken op BESTEL

<Gesprek :beurt="false" :berichten="[
  { van: 'server', tekst: '220 mail.example.org klaar' },
  { van: 'klant', tekst: 'HELO pc.example.nl' },
  { van: 'server', tekst: '250 Hello pc.example.nl' },
  { van: 'klant', tekst: 'MAIL FROM:<sam@example.nl>' },
  { van: 'server', tekst: '250 OK' },
  { van: 'klant', tekst: 'RCPT TO:<yara@example.org>' },
  { van: 'server', tekst: '250 OK' },
]" />

<!--
UITLEG stap 4 (0:30 tot 0:32). Eén nieuw idee: echte protocollen zijn hetzelfde soort afspraak. Dit is het begin van een mailgesprek met het protocol SMTP (ingekort; de adressen zijn verzonnen).
Eén klik per bericht. Let op: hier begint de server (220). Dat is een andere volgorde dan bij BESTEL: elk protocol heeft zijn eigen volgorde.
Vraag de klas bij klik 4: "Welk formaat heeft het bericht van de klant?" Een opdracht in hoofdletters, een dubbele punt, dan het adres tussen punthaken. Het getal 250 betekent dat het goed ging; je ziet statuscodes zoals in E1.8.
Vraag bij klik 7: "Wat denk je dat de klant nu stuurt?" De tekst van de mail zelf (DATA) en daarna sluit hij af (QUIT).
Wat er bewust niet bij komt: de rest van SMTP, de onderdelen van een mailadres, en versleuteling (E2.2, L4).
-->

---
layout: statement
build: words
---

# Een protocol dat iedereen mag lezen, is een <Marker>standaard</Marker>

<!--
UITLEG stap 4 (0:32). Eén zin uitleg: zo'n beschrijving is openbaar, bijvoorbeeld in een document van de IETF (Internet Engineering Task Force), een RFC (Request for Comments) genoemd. HTTP, SMTP en IP hebben allemaal zo'n document (HTTP: RFC 9110, SMTP: RFC 5321). Bron: R. Fielding, M. Nottingham & J. Reschke (2022), HTTP Semantics, RFC 9110; J. Klensin (2008), Simple Mail Transfer Protocol, RFC 5321 (rfc-editor.org).
Daarom kan jouw browser praten met elke webserver op aarde, ook die van een fabrikant die je niet kent: hij hoeft alleen de beschrijving te volgen.
-->

---
clicks: 1
---

# Waarom kan elke browser met elke webserver praten?

<Keuze :opties="['Ze volgen allebei dezelfde openbare afspraak', 'Ze zijn van hetzelfde merk', 'De router vertaalt alles', 'De browser raadt wat de server wil']" :goed="0" />

<!--
CONTROLE 4 (0:33 tot 0:34). Wisbordjes, tegelijk omhoog. Doel 3.
Goed is A. Wie B kiest, denkt dat het merk ertoe doet: laat zien dat Chrome, Firefox en Safari met dezelfde servers praten. Wie C kiest, geeft de router een taak die hij niet heeft. Wie D kiest, geeft de computer toverkracht: raden werkte niet in ronde 1.
Minder dan 80% goed: vraag: "Wat gebeurde er in ronde 2 toen iedereen dezelfde vorm had?" en leg de brug naar de standaard.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 1, 2, 3
- Vwo: 1c, 3, 4
- Alleen. Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 5 (computer). Ik kijk mee.

</div>

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Begin pas als controle 2 tot en met 4 goed gingen. Het BESTEL-protocol staat bovenaan het werkblad.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 5).
Opdracht 1: havo a en b (3 minuten), vwo alleen c (2 minuten). Havo daarna opdracht 2 (4 minuten) en 3 (4 minuten). Vwo slaat 2 over, doet 3 (3 minuten) en 4 (5 minuten).
Ik loop eerst langs leerlingen die bij controle 2 of 3 twijfelden. Wie onder de balk bleef, werkt eerst met mij aan opdracht 1a. Ik vraag "Wat is je volgende stap?" of "Hoe controleer je dat?", en geef geen cijfer.
Huiswerk: opdracht 4 voor havo (8 minuten), opdracht 5 voor allebei (15 minuten, computer; 5c alleen vwo) en opdracht 6 voor vwo (5 minuten, extra voor havo).
-->

---

# Laat zien wat je meeneemt

1. Wat spreekt een protocol af?
2. Is BESTEL 12 appel geldig? Waarom?
3. Waarom praat jouw telefoon met elke webserver?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 formaat (hoe een bericht eruitziet) en volgorde (wie wanneer wat zegt). 2 Fout: het aantal moet een cijfer van 1 tot en met 9 zijn. 3 Allebei volgen ze dezelfde openbare standaard.
Vraag 1 hoort bij doel 1, vraag 2 bij doel 2, vraag 3 bij doel 3. Na de les noteer ik per vraag het percentage goed. Heeft minder dan 80% vraag 1 goed, dan begin ik L1.2 met een korte opfrisser over formaat en volgorde.
-->

---
layout: end
---

# Eén protocol is niet genoeg

Volgende les: lagen

<!--
AFSLUITING (0:49). Vooruitblik op L1.2, Lagen: van kabel tot app. Een bericht over het web gebruikt meer dan één protocol: HTTP voor de pagina, maar iets anders voor het pakketje en nog iets anders voor de kabel of wifi. Welke afspraken zijn dat, en hoe passen ze op elkaar?
-->
