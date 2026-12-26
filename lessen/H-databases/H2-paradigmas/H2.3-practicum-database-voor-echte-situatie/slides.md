---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H2.3 Practicum: een database voor een echte situatie"
info: Informatica havo/vwo, keuzethema H Databases, subdomein H2 Databaseparadigma's.
layout: cover
---

# Een database voor een echte situatie

Kan jouw database elke vraag beantwoorden?

<!--
Les H2.3, practicum. Vorige les: H2.2 (welke soort database past bij welke toepassing?). Volgende les: H2.4 (de eindopdracht, individueel).
Ik leg klaar: computers met Python (bijvoorbeeld Thonny), één per tweetal, en per tweetal de map met bouw.py, rijen.sql en tabellen_sjabloon.sql (havo). Verder het werkblad H2.3 (één per leerling), wisbordjes, kladpapier of A3 voor het model, briefjes voor het exit-ticket en een pen om af te tekenen.
Ik test `python3 bouw.py` op één computer. De tweetallen staan vooraf op een lijst bij de deur: typer en meelezer, die per mijlpaal wisselen.
Dit is een practicumles: de instructie duurt 18 minuten en de rest van de tijd werken de tweetallen.
-->

---
clicks: 1
---

# Veel leden, veel boeken. Waar komt die koppeling?

<Keuze :opties="['Een extra kolom in leden', 'Een tussentabel met twee verwijzingen', 'Een extra kolom in boeken', 'Dat kan niet in een database']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit H1.3: het veel-op-veel verband. Een lid leent veel boeken, een boek wordt door veel leden geleend.
Iedereen schrijft een letter op het wisbordje. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B: de tussentabel uitleningen heeft een verwijzing naar leden en een naar boeken, plus de gegevens van de combinatie (datum).
Wie A of C kiest, zet meer waarden in één cel of herhaalt rijen (H1.3, H1.4). Wie D kiest, kent de tussentabel nog niet. Dan ga ik terug naar H1.3, slide 11 tot 13.
Tweede vraag mondeling, uit C5.3: "Wat doet GROUP BY in een vraag met COUNT?" (telt per groep: één regel per waarde van de kolom). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Ik heb dit straks nodig bij mijlpaal 3.
Ik zeg: "Vandaag bouw je zo'n database helemaal zelf, voor een situatie die je nog niet kent. Eerst kijken we naar de kantine."
-->

---
clicks: 7
---

# Kan dit model de vragen aan?

<script setup lang="ts">
import { kantine, kantineVerbanden, kantineVragen, kantineHerstel } from './data'
</script>

<VraagPad :tabellen="kantine" :verbanden="kantineVerbanden" :vragen="kantineVragen" :herstel="kantineHerstel" />

<!--
ONTDEKKEN (0:03 tot 0:07). CONTROLE 1: drie voorspellingen, ja of nee. Werkblad opdracht 1.
Casus: de schoolkantine. Daan heeft een model gemaakt: leerlingen, bestellingen, broodjes. De kantine wil drie vragen beantwoorden. Ik vraag: "Kan dit model ze aan?"
Bij elke vraag schrijft iedereen J of N op het wisbordje en steekt dat omhoog. Pas daarna klik ik.
Klik 1: vraag 1 staat er. De klas voorspelt. Klik 2: het pad loopt van leerlingen naar bestellingen via de lijn: ja.
Klik 3: vraag 2. De klas voorspelt. Klik 4: het pad stopt: bestellingen heeft geen kolom die naar broodjes wijst. Het vraagteken staat op de plek van de lijn.
Klik 5: vraag 3. De klas voorspelt. Klik 6: het pad komt tot bestellingen en stopt. Eén ontbrekende verwijzing breekt twee vragen.
Ik vraag de klas: "Wat ontbreekt en in welke tabel?" Twee leerlingen antwoorden, daarna klik ik voor klik 7: broodje_id in bestellingen.
De klas let op de plek waar het pad stopt (het vraagteken). Een leerling legt uit waarom één ontbrekende verwijzing twee vragen breekt.
Ik zeg nog niets over een naam voor wat we deden. Ik vraag alleen: "Wie had dit gezien voordat er iets gebouwd was?"
-->

---
layout: statement
---

# Loop elke vraag door je model

Dat is de vragentest. Een pad dat stopt, is een gat in het model.

<!--
ONTDEKKEN, de naam (0:07 tot 0:08). De vragentest: voor je iets bouwt, pak je de vragen die de database moet beantwoorden en volg je elk pad door het model. Stopt een pad, dan mist er een verwijzing of een kolom.
Waarom: een gat vind je op papier in een minuut. Staan de tabellen er al en zitten er rijen in, dan kost herstellen veel meer.
SQL komt nog niet aan bod. Eerst het model.
Controle 1b, mondeling: "Je kijkt of de rijen kloppen in een gevulde database. Is dat een vragentest, ja of nee?" Goed: nee, want de vragentest doe je voordat je bouwt.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een model testen met vragen
- Een database met regels bouwen
- Een pad omzetten in een SELECT

</Stagger>

<!--
DOELEN (0:08 tot 0:09). De doelen komen na de ontdekking.
Waarom dit ertoe doet: bouw je een database zonder test, dan merk je pas dat hij iets niet aankan als iemand een vraag stelt. Vandaag doe je het in de goede volgorde: eerst vragen, dan model, dan bouwen, dan bewijzen.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 controleren we bij controle 3 en bij mijlpaal 1. Doel 2 bij controle 4 en mijlpaal 2 en 3. Doel 3 bij controle 2 en in het exit-ticket.
-->

---

# Repaircafé De Schroef

Elke eerste zaterdag repareren vrijwilligers kapotte spullen, aan drie tafels. Het café wil weten:

- Hoeveel spullen bracht elke bezoeker?
- Hoeveel repareerde elke vrijwilliger?
- Hoeveel zijn er per ruimte gerepareerd?

Past hier een database met tabellen?

<!--
CASUS (0:09 tot 0:10). We kiezen de vorm (30 seconden). Ik stel de drie vragen van vorige les en de klas antwoordt in koor: "Lijken alle reparaties op elkaar? Ja: dezelfde zes gegevens. Wat gebeurt het vaakst? Tellen per bezoeker, vrijwilliger en ruimte. Hoe erg is een tegenspraak? Erg: dan klopt een telling niet meer. Dus een tabel met regels, zoals in H2.2." De afweging met een ander paradigma schrijft de klas pas in H2.4.
Het verhaal staat in het werkblad, met alle details: bezoekers, vrijwilligers, tafels (Fietsen in de Hal, Elektronica in Zaal 1, Kleding in Zaal 2), reparaties met voorwerp, datum en uitkomst (gerepareerd, niet gelukt, onderdeel besteld).
Ik lees het verhaal niet voor, want de leerlingen lezen het zelf tijdens mijlpaal 1. Ik noem alleen de drie vragen van de organisator. "Gerepareerd" bij vraag 2 betekent: uitkomst gerepareerd.
Ik zeg: "Dit zijn jullie vragen. Elk tweetal bouwt de database die ze kan beantwoorden, en bewijst het."
-->

---

# Drie mijlpalen, en elke wordt afgetekend

<script setup lang="ts">
const stappen = [
  { titel: 'Het model op papier', tijd: '8 minuten', tekent: 'docent' },
  { titel: 'De database draait', tijd: '11 minuten', tekent: 'buurtweetal' },
  { titel: 'Regels en vragen getest', tijd: '7 minuten', tekent: 'buurtweetal' },
]
</script>

<MijlpalenRij :nu="0" :stappen="stappen" />

<!--
DE ROUTE (0:10 tot 0:11). Er zijn drie mijlpalen. De leerlingen werken met een partner: de typer typt, de meelezer leest het model voor en bedenkt de test. Ze wisselen bij elke mijlpaal.
Mijlpaal 1: het model op papier, afgetekend door mij. Zonder mijlpaal 1 begint niemand te typen. Waar ik op let, staat in de notities bij mijlpaal 1.
Mijlpaal 2: tabellen.sql draait zonder fout en rijen.sql staat erin. Een buurtweetal kijkt mee en tekent af. Het buurtweetal zegt: "typ tabellen" en leest de verwijzingen voor.
Mijlpaal 3: drie foute rijen geweigerd, met de melding erbij, en vraag 1 beantwoord. Het buurtweetal tekent af. Vraag 2 en 3 zijn huiswerk (havo). Vwo doet ze na vraag 1, als er tijd is.
Havo krijgt een sjabloon met gaten voor tabellen.sql; vwo schrijft het zelf. Dit is geen cijfer: het is oefenen voor de eindopdracht van de volgende les.
Dit plaatje komt bij elke mijlpaal terug.
-->

---
clicks: 5
---

# Elke stap van het pad is een JOIN

<script setup lang="ts">
import { kantineUit } from './data'
const regels = [
  { sql: 'FROM bestellingen', actief: [1], zeg: 'Begin bij de tabel in het midden: die heeft de verwijzingen.', plek: 1 },
  { sql: 'JOIN leerlingen\n  ON bestellingen.leerling_id\n   = leerlingen.leerling_id', actief: [0, 1], zeg: 'Stap 1 van het pad: volg de verwijzing naar leerlingen.', plek: 2 },
  { sql: 'JOIN broodjes\n  ON bestellingen.broodje_id\n   = broodjes.broodje_id', actief: [1, 2], zeg: 'Stap 2 van het pad: volg de verwijzing naar broodjes.', plek: 3 },
  { sql: 'SELECT leerlingen.naam,\n       broodjes.broodje', actief: [0, 1, 2], zeg: 'Nu pas: welke kolommen wil je zien?', plek: 0 },
]
</script>

<PadSql :tabellen="['leerlingen', 'bestellingen', 'broodjes']" :regels="regels" :uit="kantineUit" />

<!--
VOORDOEN (0:11 tot 0:15). Ik denk hardop. De vraag: "Welke leerling bestelde welk broodje?" Het pad: leerlingen, bestellingen, broodjes. Het model is nu hersteld.
Klik 1: "Ik begin niet links. Ik zoek de tabel waar de verwijzingen staan: bestellingen heeft leerling_id en broodje_id. Dat is de tabel in het midden. FROM bestellingen."
Klik 2: "Eerste stap van het pad: naar leerlingen. De verwijzing is leerling_id in bestellingen. Links van ON staat de kolom die wijst, rechts de sleutel waar hij naartoe wijst. Beide met de tabelnaam ervoor, dan weet SQLite welke ik bedoel."
Klik 3: "Tweede stap: naar broodjes, met broodje_id. Dezelfde vorm. Twee stappen, twee JOINs."
Klik 4: "Nu pas het SELECT, bovenaan. Ik weet nu welke tabellen er zijn en kan kiezen wat ik wil zien: de naam van de leerling en het broodje. Dat is makkelijker dan met SELECT beginnen en dan gokken."
Klik 5: de uitkomst. "Vijf bestellingen, vijf regels. Klopt: Noor bestelde twee keer hummus."
Ik lees de SELECT regel voor regel hardop voor en zeg bij elke JOIN welke tabel en welke kolommen ik pak. Haakt een leerling af, dan teken ik het pad op het bord met pijlen en laat ik die leerling de volgende regel zeggen.
Verbinding: het pad van de kantine (de tekening) naast de SELECT: een regel per stap van het pad.
Ik zeg het patroon: "Een pad met n tabellen heeft n min 1 JOINs." Daarna past de klas zelf de SELECT aan, zodat de datum van de bestelling ook verschijnt (werkblad opdracht 2c). De FROM en de JOINs blijven gelijk.
LEFT JOIN en subvragen komen er niet bij. Tellen (COUNT, GROUP BY) komt in het practicum bij vraag 1, uit C5.3.
-->

---
clicks: 1
---

# Pad met vier tabellen: hoeveel JOINs?

`klassen`, `leden`, `uitleningen`, `boeken`

<Keuze :opties="['1', '2', '3', '4']" :goed="2" />

<!--
CONTROLE 2 (0:15 tot 0:17, met wij doen). Doel 3. De klas houdt de wisbordjes tegelijk omhoog. Daarna klik ik.
Goed is C: drie. Een JOIN per stap van het pad, en vier tabellen hebben drie stappen ertussen.
Wie D kiest, telt de tabellen. Wie B kiest, telt alleen de tabellen na de eerste twee. Wie A kiest, denkt dat alles in één JOIN kan.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 8, klik 3, en tellen we hardop mee: "FROM, dan een JOIN per stap".
Wij doen: de klas schrijft samen op het wisbordje de eerste regel van dit pad. Ik vraag: "Welke tabel heeft de meeste verwijzingen?" Goed: FROM uitleningen. Die wijst naar leden en naar boeken; leden wijst door naar klassen.
-->

---
clicks: 1
---

# Welke vraag kan dit model niet aan?

```sql
klanten(klant_id, naam, klas)
bestellingen(bestelling_id, klant_id, broodje, datum)
```

<Keuze :opties="['Wie bestelde op 2 november?', 'Hoeveel broodjes bestelde Daan?', 'In welke klas zit wie kaas bestelde?', 'Wat kost het broodje van Noor?']" :goed="3" />

<!--
CONTROLE 3 (0:17 tot 0:18). Doel 1, de vragentest nu zonder plaatje. De klas houdt de wisbordjes tegelijk omhoog. Daarna klik ik.
Goed is D. Het model heeft nergens een prijs. Dat is een ontbrekende kolom, geen ontbrekende verwijzing: een pad dat niet kan stoppen, want er is niets om naartoe te lopen.
Wie A kiest: datum staat in bestellingen. Wie B kiest: tellen per klant kan met klant_id. Wie C kiest: klas staat in klanten en broodje in bestellingen.
Heeft minder dan 80% het goed, dan nemen we vraag C samen door: welke kolommen heeft de vraag nodig? Staan ze er?
Controle 3b, mondeling: "bestellingen heeft maar één verwijzing, naar klanten. Is dat een tussentabel, ja of nee?" Goed: nee, een tussentabel heeft twee verwijzingen.
Daarna zeg ik: "Hierna begint het practicum. Pennen en papier, geen computers."
-->

---

# Mijlpaal 1: teken het model op papier

<MijlpalenRij :nu="1" :stappen="[{ titel: 'Het model op papier', tijd: '8 minuten', tekent: 'docent' }, { titel: 'De database draait', tijd: '11 minuten', tekent: 'buurtweetal' }, { titel: 'Regels en vragen getest', tijd: '7 minuten', tekent: 'buurtweetal' }]" />

- Opdracht 3: teken en test
- Eerste twee minuten: geen hulp
- Vast? Eerst je partner, dan ik

<Timer :minuten="8" />

<!--
PRACTICUM, deel 1 (0:18 tot 0:26). Werkblad opdracht 3. Geen computers. Het tweetal leest het verhaal, tekent het ER-diagram (H1.2) en doet de vragentest met een potlood: bij elke vraag schrijven ze het pad op en kijken ze of het doorloopt.
Ik loop langs de tweetallen en teken mijlpaal 1 af. Ik kijk naar vier dingen: elke entiteit heeft een sleutel; elke lijn heeft een 1 en een N; de reparatie verbindt bezoeker en vrijwilliger en heeft voorwerp, datum en uitkomst; alle drie de paden lopen door.
Bij het aftekenen geef ik het namenblad (laatste bladzijde van het werkblad, af te knippen): de namen voor tabellen en kolommen, zodat rijen.sql past. Wie ik om 0:26 niet heb gezien, krijgt het namenblad en kijkt zijn eigen model daarmee na.
Ik zeg de zes punten: wat (het model en de vragentest, daarna mijlpaal 2 en 3), hoe (in het tweetal dat ik heb samengesteld, typer en meelezer; de eerste twee minuten zonder hulp), hoe lang (de timer: acht, elf en zeven minuten), hulp (partner, ik), het werk (de mijlpalen worden afgetekend, er is geen cijfer, en huiswerk doe je thuis) en klaar (een vierde vraag voor het café bedenken en zijn pad volgen).
Wie bij controle 2 of 3 een fout antwoord had, werkt eerst met mij aan het model van het bord. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Ik start de timer op 8 minuten. Wie klaar en afgetekend is, begint met opdracht 4a op papier (de volgorde van de rijen) en wacht tot 0:28 met de computer.
-->

---
clicks: 1
---

# In welke volgorde vul je de rijen?

<Keuze :opties="['tafels, vrijwilligers, bezoekers, reparaties', 'reparaties, bezoekers, vrijwilligers, tafels', 'bezoekers, reparaties, vrijwilligers, tafels', 'vrijwilligers, tafels, reparaties, bezoekers']" :goed="0" />

<!--
CONTROLE 4 (0:26 tot 0:28). Doel 2. De pennen gaan neer. De klas houdt de wisbordjes tegelijk omhoog. Daarna klik ik.
Goed is A: eerst wat niemand aanwijst, of wat alleen wijst naar iets dat er al is. tafels eerst, dan vrijwilligers (wijzen naar tafels) en bezoekers, reparaties als laatste (wijst naar beide).
Wie B kiest, draait het om: dat is de volgorde voor weggooien. Wie C kiest, vult reparaties voor de vrijwilligers. Wie D kiest, vult vrijwilligers voor hun tafel.
Heeft minder dan 80% het goed, dan teken ik de pijlen op het bord en laat ik de klas "eerst waar naar gewezen wordt" zeggen (H1.6 stap 3).
De computers gaan aan en de typers wisselen van plek.
-->

---

# Mijlpaal 2: laat de database draaien

<MijlpalenRij :nu="2" :stappen="[{ titel: 'Het model op papier', tijd: '8 minuten', tekent: 'docent' }, { titel: 'De database draait', tijd: '11 minuten', tekent: 'buurtweetal' }, { titel: 'Regels en vragen getest', tijd: '7 minuten', tekent: 'buurtweetal' }]" />

- Opdracht 4: schrijf tabellen.sql
- Typ in bouw.py: nieuw, @tabellen.sql
- Typ @rijen.sql, dan tabellen

<Timer :minuten="11" />

<!--
PRACTICUM, deel 2 (0:28 tot 0:39). Werkblad opdracht 4. Het opstarten van de computers kost twee minuten. Wie dat al heeft gedaan, begint meteen. Havo opent tabellen_sjabloon.sql en vult de gaten; vwo schrijft tabellen.sql zelf, met het model naast zich.
Vaste route: Je slaat het bestand op in dezelfde map als bouw.py; in bouw.py typ je `nieuw` en dan `@tabellen.sql`. Zegt het "Gedaan.", dan typ je `@rijen.sql`. `tabellen` laat zien dat de vier tabellen er zijn, met 3, 5, 6 en 14 rijen. Bij een foutmelding lees je die eerst voor aan je partner (H1.5).
Mijlpaal 2: het buurtweetal typt `nieuw`, `@tabellen.sql`, `@rijen.sql` en `tabellen` zelf en leest de verwijzingen voor (de pijlen na NOT NULL). Dat tekent af.
Geeft rijen.sql een fout zoals "no such column", dan komen de namen niet overeen met het namenblad. Dat is een les op zich: ze passen tabellen.sql aan, niet rijen.sql.
Wie na 11 minuten niet draait, gaat tijdens deel 3 samen met mij verder. Mijlpaal 3 wordt dan huiswerk.
-->

---

# Mijlpaal 3: bewijs dat het werkt

<MijlpalenRij :nu="3" :stappen="[{ titel: 'Het model op papier', tijd: '8 minuten', tekent: 'docent' }, { titel: 'De database draait', tijd: '11 minuten', tekent: 'buurtweetal' }, { titel: 'Regels en vragen getest', tijd: '7 minuten', tekent: 'buurtweetal' }]" />

- Opdracht 5: typ drie foute rijen
- Lees elke melding hardop
- Beantwoord vraag 1 met een SELECT

<Timer :minuten="7" />

<!--
PRACTICUM, deel 3 (0:39 tot 0:46). Werkblad opdracht 5. Drie foute rijen (staan op het werkblad, zonder uitkomst): een reparatie van een vrijwilliger die niet bestaat, een vrijwilliger zonder tafel, een tweede tafel met naam Kleding. De klas voorspelt eerst welke melding komt en typt dan: FOREIGN KEY, NOT NULL, UNIQUE.
Dan vraag 1: SELECT met één JOIN, COUNT en GROUP BY. Vraag 2 en 3 zijn huiswerk (havo), of komen na vraag 1 (vwo, als er tijd is).
Het buurtweetal tekent af: de drie meldingen en de uitkomst van vraag 1 staan op het scherm. Ik vraag bij een paar tweetallen de ene leerling: "Welk pad loopt vraag 1?" en de andere: "Waarom staat er GROUP BY?"
-->

---

# Exit-ticket: drie vragen, alleen

1. Wat ontbreekt in het model?
2. In welke volgorde vul je de tabellen?
3. Schrijf de JOIN-regels voor het pad.

De hele vragen staan op je werkblad.

<!--
AFSLUITING (0:46 tot 0:49). Op een briefje, alleen, naam erop, inleveren bij de deur. De vragen staan ook op het werkblad, vóór het namenblad.
1 (doel 1): model klanten, bestellingen en producten waarin bestellingen geen verwijzing naar producten heeft; de vraag "Welke klanten kochten een fietsbel?" Goed: de verwijzing product_id in bestellingen ontbreekt.
2 (doel 2): vul klanten, bestellingen en producten. Goed: klanten en producten eerst, in elke volgorde, bestellingen als laatste.
3 (doel 3): voor het pad reparaties, vrijwilligers en tafels: schrijf de twee JOIN-regels. Goed: JOIN vrijwilligers ON reparaties.vrijwilliger_id = vrijwilligers.vrijwilliger_id en JOIN tafels ON vrijwilligers.tafel = tafels.tafel.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 1 of 3 goed, dan loop ik in H2.4 eerst langs die leerlingen.
Tot slot zeg ik wat huiswerk is: havo 5c en 5d, vwo 5c, 5d en 6, en dat de volgende les de eindopdracht is: dezelfde stappen, nu individueel, voor een situatie naar keuze.
-->

---
layout: end
---

# Volgende les: de eindopdracht

Dezelfde stappen, nu alleen, met een eigen situatie

Thuis havo: 5c en 5d. Vwo: 5c, 5d en 6.

<!--
VOORUITBLIK (0:49 tot 0:50). In H2.4 kiest iedereen een eigen situatie en maakt model, database en vragen, plus een verantwoording met een afweging tegenover een ander databaseparadigma. De beoordeling met niveaus staat op het werkblad van H2.4.
Vandaag niets in te leveren, behalve het exit-ticket. Mijlpalen die niet af zijn, maakt het tweetal thuis af.
-->
