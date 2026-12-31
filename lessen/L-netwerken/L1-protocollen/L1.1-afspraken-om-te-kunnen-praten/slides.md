---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "L1.1 Protocollen: afspraken tussen computers"
info: Informatica havo/vwo, keuzethema L Netwerken, subdomein L1 Netwerkcommunicatie.
layout: cover
---

# Protocollen: afspraken tussen computers

Snapt je buur een briefje zonder uitleg?

<!--
Les L1.1, de eerste les van keuzethema L Netwerken. Eerste les van het thema; de kern eindigt met E2.3. Volgende les: L1.2 Netwerklagen: van kabel tot app.
Klaarleggen: wisbordjes en stiften, werkblad L1.1 (één per leerling, de kopieerpagina "Ontdekken" bovenaan), exit-tickets.
Leerlingen hebben vandaag alleen pen en werkblad nodig. De computer is voor het huiswerk.
-->

---
clicks: 1
---

# Waarom begrijpt de server dit bericht?

Je browser stuurt `GET /over.html HTTP/1.1`.

<Keuze :opties="['De server raadt wat je bedoelt', 'Het zijn computers van hetzelfde merk', 'Allebei volgen ze dezelfde afspraak over zo\'n bericht', 'De router vertaalt het bericht']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit E1.8: HTTP als afspraak tussen browser en server, en uit E1.6/E1.7: wat een router doet.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C. Wie A kiest, denkt dat een computer wel kan raden: vandaag blijkt dat dat niet kan. Wie B kiest, denkt dat het merk ertoe doet: dat ontkrachten we straks met de standaard. Wie D kiest, geeft de router een taak die hij niet heeft (hij geeft pakketjes door, E1.7).
Tweede ophaalvraag, mondeling, uit E1.8: "Wat staat er in de eerste regel van een HTTP-antwoord?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: de statuscode, zoals 200 OK. Zegt de leerling "dat weet ik niet", dan zeg ik dat de afspraken van vandaag daar ook over gaan.
Na de klik zeg ik: "Een afspraak. Maar wat spreek je dan precies af? Dat gaan jullie zelf uitzoeken, met een briefje."
-->

---

# Dit thema gaat over afspraken in een netwerk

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
Schrijf op je werkblad, bij Ronde 1.

<!--
ONTDEKKEN, ronde 1 (0:04 tot 0:07). Op het werkblad staat bovenaan "Ontdekken": een vak voor het briefje en een leeg formulier (naam, datum, tijd, aantal personen).
Opdracht: schrijf de reservering zo kort mogelijk op in het vak "Briefje": alleen cijfers en de naam, geen woorden zoals april of uur. Eén regel. 1 minuut.
Daarna schuift iedereen het werkblad naar de buur. De buur vult het formulier in alleen op basis van het briefje, zonder te vragen wat er bedoeld is. 1 minuut.
Ik zeg nog niets over formaat of protocol. Ik loop rond en kijk wat leerlingen schrijven: volgorde van de gegevens, streepjes, punten, dubbele punten.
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
ONTDEKKEN (0:07 tot 0:09). Eén voorbeeldbriefje van wat er misgaat; ik gebruik liever een echt briefje uit de klas.
Ik vraag de klas eerst: "Hoeveel buren hebben het formulier goed gevuld?" Handen omhoog. Ik schrijf twee of drie echte briefjes uit de klas op het bord, met wat de buur las.
Bij elke klik een vraag die niemand kan beantwoorden zonder afspraak. In Nederland staat de dag voor de maand, in de Verenigde Staten de maand voor de dag: 4/3 is daar 3 april en hier 4 maart.
Ik vraag: "Hoe slim je buur ook is, kan die dit weten?" Nee: de informatie staat niet in het briefje. Het zat in jouw hoofd.
-->

---
clicks: 1
---

# Ronde 2: spreek eerst met de klas één vorm af

- Welke gegevens, en wat komt eerst?
- Welk teken ertussen?
- Dag of maand eerst?

<div v-click>

Nieuw briefje: Yara, 5 juni, 12:15 uur, 2 personen. Schrijf het volgens de afspraak.

</div>

<!--
ONTDEKKEN, ronde 2 (0:09 tot 0:13). Eerst 2 minuten: de klas spreekt samen één vorm af. Ik schrijf op het bord wat er afgesproken wordt, met een voorbeeld, bijvoorbeeld: naam;dag-maand;tijd;personen en dus Noor;3-4;19:30;4.
De klas maakt elke keuze zelf (puntkomma of komma, dag of maand eerst). Ik zeg niet welke vorm de beste is: elke vorm werkt, zolang iedereen dezelfde kiest.
Dan klik ik: nieuw briefje voor Yara, volgens de afspraak. Op het werkblad bij Ronde 2: 1 minuut schrijven, de buur leest en vult het formulier in, 1 minuut.
Controle: "Hand omhoog als je buur het nu goed las." Dat is bijna iedereen. Ik zeg: "Wat is er veranderd? De buur is niet slimmer geworden."
Loopt het uit, dan stel ik zelf een afspraak voor.
-->

---
layout: statement
build: words
---

# Een afspraak over de vorm heet <Marker>formaat</Marker>

<!--
ONTDEKKEN, de naam (0:13). Dit is wat ze net zelf deden: welke gegevens, in welke volgorde, met welke tekens ertussen. Dat is het formaat van een bericht.
Ik schrijf "formaat" op het bord, naast hun afspraak.
Wisbordvraag (controle 1a): "Is 'eerst de naam, dan de datum' een afspraak over het formaat, ja of nee?" Goed is ja. Wie nee zegt, denkt dat formaat over de gegevens zelf gaat: ik wijs terug naar ronde 2, waar de klas de vorm koos.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Formaat en volgorde uitleggen met een voorbeeld
- De regel aanwijzen die niet klopt
- Uitleggen waarom verschillende apparaten kunnen praten

</Stagger>

<!--
DOELEN (0:14 tot 0:15). De doelen komen na het spel: de leerlingen hebben net zelf gemerkt dat zonder afspraak niets werkt.
Waarom dit ertoe doet: elke app die iets over internet doet, praat via zo'n afspraak. Wie de afspraak kan lezen, kan zien waarom iets misgaat, en weet wat een slim apparaat nodig heeft om met een ander apparaat te praten.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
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
UITLEG stap 2 (0:15 tot 0:18). Eén nieuw idee: ook de volgorde van de berichten is afgesproken. Denk aan een pannenkoekenhuis waar je via je telefoon bestelt met het bericht BESTEL.
Vóór elke klik vraag ik de klas: "Wie is aan de beurt? Wat zegt hij?" De blauwe naam boven de lijn laat zien wie aan de beurt is. De klas voorspelt, dan klik ik. De klas let op de blauwe naam en op wat afwijkt van de voorspelling. Na klik 2 verklaart een leerling waarom de klant niet meteen BESTEL kan sturen.
Klik 1 tot en met 4: de klant begint met HOI en zijn naam, de server zegt OK, de klant bestelt twee jam, de server noemt de prijs. Klik 5 en 6: DAG en DAG.
Vraag na klik 2: "Wat zou er gebeuren als de klant meteen BESTEL stuurt, zonder HOI?" Laat een paar leerlingen antwoorden; dit is de opmaat naar controle 1. Verwacht: FOUT volgorde.
Wat hier nog niet aan bod komt: wat er gebeurt als een bericht niet of dubbel aankomt (L1.3) en hoe het bericht zelf door het net gaat (L1.2).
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

Welk deel van de afspraak klopt niet?

<Keuze :opties="['Het formaat', 'De volgorde', 'Allebei', 'Geen van beide']" :goed="1" />

<!--
CONTROLE 1 (0:18 tot 0:20). Wisbordjes, tegelijk omhoog. Doel 1.
Goed is B. Het bericht zelf is volledig in orde (BESTEL, een cijfer, een soort): het formaat klopt. Maar het komt voor HOI: de volgorde klopt niet.
Wie A kiest, kijkt alleen naar de vorm van het bericht en niet naar het moment. Wie C kiest, haalt de twee door elkaar. Wie D kiest, ziet de fout niet. Ik ga terug naar slide 9 (klik 3) en vraag: wanneer komt het bericht eigenlijk binnen?
Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld op het bord: "HOI Sam Jansen". Is dat een formaatfout of een volgordefout? Goed: een formaatfout, want een naam is één woord. Daarna ga ik verder.
Wisbordvraag (controle 1b): "Is het protocol BESTEL een programma, ja of nee?" Goed is nee: een protocol is de afspraak, een programma volgt die afspraak.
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
- Aantal: 1 tot en met 9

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
Ik loop het kort door: links wat er in een bericht staat, rechts in welke volgorde. De server antwoordt altijd op het bericht dat de klant net stuurde.
Ik vraag: "In welke volgorde controleer je een bericht?" Wij gaan van boven naar beneden door de regels.
Wat hier niet aan bod komt: een programma dat dit doet (dat is werkblad opdracht 5).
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
    { vraag: 'Aantal is een cijfer van 1 tot en met 9?', vakjes: [1], ok: false },
  ]"
  uit="FOUT aantal"
/>

<!--
VOORDOEN, hardop denken (0:22 tot 0:25). Bij elke klik hoort één denkstap. Vóór klik 1 vraag ik: "Waar begin je met controleren?"
Klik 1: "Ik lees het bericht woord voor woord. Eerste woord: BESTEL. Hoofdletters, en het staat in de lijst: HOI, BESTEL, DAG. Dat klopt."
Klik 2: "BESTEL hoort bij twee dingen erna: een aantal en een soort. Ik tel: BESTEL, drie, spek. Drie delen. Dat klopt ook."
Klik 3: "Nu het aantal. Het protocol zegt: een cijfer van 1 tot en met 9. 'drie' is een woord, geen cijfer. Hier gaat het mis."
Klik 4: "Ik hoef niet verder te zoeken. Eén geschonden regel is genoeg: de server antwoordt FOUT aantal."
Ik zeg er nadrukkelijk bij dat ik van links naar rechts controleer en bij de eerste fout stop. Vandaag gaat het erom dat je de volgorde van controleren hardop kunt zeggen.
-->

---
clicks: 4
---

# Geldig of fout? Schrijf het op

De klant heeft al HOI gezegd.

<Voorspel :breed="300" :rijen="[
  { code: 'BESTEL 3 spek', uit: 'geldig', bij: 'OK 9' },
  { code: 'BESTEL 3', uit: 'fout', bij: 'geen soort' },
  { code: 'bestel 2 kaas', uit: 'fout', bij: 'hoofdletters' },
  { code: 'BESTEL 9 kaas', uit: 'geldig', bij: 'OK 27' },
]" />

<!--
CONTROLE 2 (0:25 tot 0:27). Wij doen, doel 2. Op de dia staat dat de klant al HOI heeft gezegd.
Vóór elke klik schrijft iedereen "geldig" of "fout" op het wisbordje en houdt het tegelijk omhoog. Daarna klik ik en noem ik de reden.
Rij 1: geldig. Rij 2: soort mist, twee delen in plaats van drie. Rij 3: hoofdletters. Rij 4: geldig, 9 is nog toegestaan, prijs 27.
Wie bij rij 4 "fout" schrijft, denkt dat 9 te veel is. Dan lees ik de regel "van 1 tot en met 9" nog eens voor. Wie bij rij 3 "geldig" schrijft, let niet op de hoofdletters. Dan ga ik terug naar de regel op slide 12.
Heeft minder dan 80% deze rijen goed, dan doe ik rij 3 nog eens hardop voor en ga daarna verder.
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
Wie B kiest, denkt dat DAG te vroeg komt: de klant mag weggaan wanneer hij wil, ook zonder bestelling. Wie A of C kiest, kijkt naar de server: die doet niets fout, hij antwoordt alleen.
Ik vraag door: "Wat antwoordt de server op bericht 5?" FOUT volgorde.
Heeft minder dan 80% het goed, dan ga ik terug naar de rechterkolom van slide 12. Ze doen het gesprek stap voor stap, met hun vinger op de regels.
-->

---
clicks: 7
---

# SMTP verstuurt e-mail en lijkt op BESTEL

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
UITLEG stap 4 (0:30 tot 0:32). Eén nieuw idee: echte protocollen zijn hetzelfde soort afspraak. Dit is het begin van een mailgesprek met het protocol SMTP (ingekort; de adressen zijn voorbeelden).
Bij elke klik komt één bericht erbij. Let op: hier begint de server (220). Dat is een andere volgorde dan bij BESTEL: elk protocol heeft zijn eigen volgorde.
Bij klik 4 vraag ik de klas: "Welk formaat heeft het bericht van de klant?" Een opdracht in hoofdletters, een dubbele punt, dan het adres tussen punthaken. Het getal 250 betekent dat het goed ging; je ziet statuscodes zoals in E1.8.
Bij klik 7 vraag ik: "Wat denk je dat de klant nu stuurt?" De tekst van de mail zelf (DATA) en daarna sluit hij af (QUIT).
Wat hier niet aan bod komt: de rest van SMTP, de onderdelen van een mailadres, en versleuteling (E2.2, L4).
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
Goed is A. Wie B kiest, denkt dat het merk ertoe doet. Ik laat zien dat Chrome, Firefox en Safari met dezelfde servers praten. Wie C kiest, geeft de router een taak die hij niet heeft. Wie D kiest, denkt dat een computer kan toveren: raden werkte niet in ronde 1.
Heeft minder dan 80% het goed, dan vraag ik: "Wat gebeurde er in ronde 2 toen iedereen dezelfde vorm had?" Zo leg ik de brug naar de standaard.
Wisbordvraag (controle 4b): "Een bedrijf houdt zijn protocol geheim. Is dat een standaard, ja of nee?" Goed is nee: een standaard mag iedereen lezen en volgen.
-->

---

# Nu jij: werk op het werkblad

- Havo: opdracht 1, 2 en 3
- Vwo: 1c tot en met 1e, 3, 4
- Eerst twee minuten alleen
- Vast? Hint, buur, dan ik

Klaar? Doe 5a op papier. Thuis havo: 4 en 5a tot en met 5d. Thuis vwo: 5 en 6.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Begin pas als controle 2 tot en met 4 goed gingen. Het BESTEL-protocol staat bovenaan het werkblad.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achter op het werkblad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 5a op papier).
Opdracht 1: havo a tot en met e (3 minuten), vwo alleen c tot en met e (2 minuten). Havo daarna opdracht 2 (4 minuten) en 3 (4 minuten). Vwo slaat 2 over, doet 3 (3 minuten) en 4 (5 minuten).
Ik loop eerst langs leerlingen die bij controle 2 of 3 twijfelden. Wie onder de 80% bleef, werkt eerst met mij aan opdracht 1b. Ik vraag "Wat is je volgende stap?" of "Hoe controleer je dat?" en ik geef geen cijfer.
Huiswerk: opdracht 4 voor havo (8 minuten), opdracht 5 voor allebei (15 minuten, computer; 5e alleen vwo) en opdracht 6 voor vwo (5 minuten). Opdracht 7 is extra, voor wie meer wil. Zonder computer doe je 5a op papier en de rest op school.
-->

---

# Wat neem je mee uit deze les?

1. Wat spreekt een protocol af?
2. Is BESTEL 12 appel geldig? Waarom?
3. Waarom kan jouw telefoon met elke webserver praten?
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
AFSLUITING (0:49). Vooruitblik op L1.2, Lagen: van kabel tot app. Een bericht over het web gebruikt meer dan één protocol: HTTP voor de pagina, een ander protocol voor het pakketje en weer een ander voor de kabel of wifi. Welke afspraken zijn dat, en hoe passen ze op elkaar?
-->
