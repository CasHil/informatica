---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H2.3 Practicum: een database voor een echte situatie"
info: Informatica havo/vwo, keuzethema H Databases, subdomein H2 Databaseparadigma's.
layout: cover
transition: slide-left
---

# Een database voor een echte situatie

Practicum: model, regels en vragen

<!--
Les H2.3, practicum. Vorige les: H2.2 (welk paradigma past bij welke toepassing). Volgende les: H2.4 (de eindopdracht, individueel).
Klaarleggen: computers met Python (bijvoorbeeld Thonny), één per tweetal; per tweetal de map met bouw.py, rijen.sql en tabellen_sjabloon.sql (havo). Werkblad H2.3 (één per leerling), wisbordjes, kladpapier of A3 voor het model, briefjes voor het exit-ticket, een pen om af te tekenen.
Test `python3 bouw.py` op één computer. De tweetallen staan vooraf op een lijst bij de deur: typer en meelezer, per mijlpaal wisselen.
Dit is een practicumles: de instructie duurt 18 minuten, de rest werken de tweetallen. Alle namen en gegevens zijn verzonnen.
-->

---
clicks: 1
---

# Veel leden, veel boeken. Waar komt die koppeling?

<Keuze :opties="['Een extra kolom in leden', 'Een tussentabel met twee verwijzingen', 'Een extra kolom in boeken', 'Dat kan niet in een database']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit H1.3: het veel-op-veel verband. Een lid leent veel boeken, een boek wordt door veel leden geleend.
Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op. Daarna klikken.
Goed is B: de tussentabel uitleningen heeft een verwijzing naar leden en een naar boeken, plus de gegevens van de combinatie (datum).
Wie A of C kiest, zet meer waarden in één cel of herhaalt rijen (H1.3, H1.4). Wie D kiest, kent de tussentabel nog niet: terug naar H1.3 slide 11 tot 13.
Tweede vraag mondeling, uit C5.3: "Wat doet GROUP BY in een vraag met COUNT?" (telt per groep: één regel per waarde van de kolom). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Ik heb dit straks nodig bij mijlpaal 3.
Brug: "Vandaag bouw je zo'n database helemaal zelf, voor een situatie die je nog niet kent. Eerst kijken we naar de kantine."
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
ONTDEKKEN (0:03 tot 0:08). CONTROLE 1: drie voorspellingen, ja of nee. Werkblad opdracht 1.
Casus: de schoolkantine. Daan heeft een model gemaakt: leerlingen, bestellingen, broodjes. De kantine wil drie vragen beantwoorden. "Kan dit model ze aan?"
Voor elke vraag: iedereen schrijft J of N op het wisbordje en steekt op. Dan pas klikken.
Klik 1: vraag 1 staat er. Voorspel. Klik 2: het pad loopt van leerlingen naar bestellingen via de lijn: ja.
Klik 3: vraag 2. Voorspel. Klik 4: het pad stopt: bestellingen heeft geen kolom die naar broodjes wijst. De gele ? staat op de plek van de lijn.
Klik 5: vraag 3. Voorspel. Klik 6: het pad komt tot bestellingen en stopt. Eén ontbrekende verwijzing breekt twee vragen.
Vraag aan de klas: "Wat ontbreekt en in welke tabel?" Laat twee leerlingen antwoorden, dan klik 7: broodje_id in bestellingen.
De klas let op de plek waar het pad stopt (de gele ?). Een leerling verklaart waarom één ontbrekende verwijzing twee vragen breekt.
Zeg nog niets over een naam voor wat we deden. Alleen: "Wie had dit gezien voor er iets gebouwd was?"
-->

---
layout: statement
---

# Loop elke vraag door je model

Dat is de vragentest. Een pad dat stopt, is een gat in het model.

<!--
ONTDEKKEN, de naam (0:08 tot 0:09). De vragentest: voor je iets bouwt, pak je de vragen die de database moet beantwoorden en volg je elk pad door het model. Stopt een pad, dan mist er een verwijzing of een kolom.
Waarom: een gat vind je op papier in een minuut. Als de tabellen er staan, en er rijen in zitten, kost herstellen veel meer.
Bewust nog niet: SQL. Eerst het model.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Testen: een model met vragen
- Bouwen: een database met regels
- Omzetten: een pad naar SELECT

</Stagger>

<!--
DOELEN (0:09 tot 0:10). Bewust na de ontdekking.
Waarom dit ertoe doet: een database die je zonder test bouwt, ontdek je pas als iemand een vraag stelt die hij niet aankan. Vandaag doe je het in de goede volgorde: eerst vragen, dan model, dan bouwen, dan bewijzen.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 controleren we bij controle 3 en bij mijlpaal 1. Doel 2 bij controle 4 en mijlpaal 2 en 3. Doel 3 bij controle 2 en in het exit-ticket.
-->

---

# Repaircafé De Schroef

Elke eerste zaterdag repareren vrijwilligers kapotte spullen van bezoekers, aan drie tafels. Het café wil de gegevens bewaren.

- Hoeveel spullen bracht elke bezoeker?
- Hoeveel repareerde elke vrijwilliger?
- Hoeveel zijn er per ruimte gerepareerd?

Past hier een tabel? Zeg het met de drie vragen van vorige les.

<!--
CASUS (0:10 tot 0:11). De vorm kiezen (30 seconden, met de klas in koor): "Lijken alle reparaties op elkaar? Ja: dezelfde zes gegevens. Wat gebeurt het vaakst? Tellen per bezoeker, vrijwilliger en ruimte. Hoe erg is een tegenspraak? Erg: dan klopt een telling niet meer. Dus een tabel met regels, zoals in H2.2." De afweging met een ander paradigma schrijft de klas pas in H2.4.
 Het verhaal staat in het werkblad, met alle details: bezoekers, vrijwilligers, tafels (Fietsen in de Hal, Elektronica in Zaal 1, Kleding in Zaal 2), reparaties met voorwerp, datum en uitkomst (gerepareerd, niet gelukt, onderdeel besteld).
Lees het verhaal NIET voor: de leerlingen lezen het zelf tijdens mijlpaal 1. Noem alleen de drie vragen van de organisator. "Gerepareerd" bij vraag 2 betekent: uitkomst gerepareerd.
Zeg: "Dit zijn jullie vragen. Elk tweetal bouwt de database die ze kan beantwoorden, en bewijst het."
-->

---

# Drie mijlpalen, en bij elke teken ik af

<script setup lang="ts">
const stappen = [
  { titel: 'Het model op papier', tijd: '8 minuten', tekent: 'docent' },
  { titel: 'De database draait', tijd: '11 minuten', tekent: 'buurtweetal' },
  { titel: 'Regels en vragen getest', tijd: '7 minuten', tekent: 'docent' },
]
</script>

<Mijlpalen :nu="0" :stappen="stappen" />

<!--
DE ROUTE (0:11 tot 0:12). Drie mijlpalen. Je werkt met een partner: de typer typt, de meelezer leest het model voor en bedenkt de test. Wissel bij elke mijlpaal.
Mijlpaal 1: het model op papier, aangetekend door mij. Zonder mijlpaal 1 begint niemand te typen. Ik kijk naar: entiteiten met sleutel, verbanden met 1 en N, en de vragentest op alle drie de vragen.
Mijlpaal 2: tabellen.sql draait zonder fout en rijen.sql staat erin. Een buurtweetal kijkt mee en tekent af: "typ tabellen", en lees de verwijzingen voor.
Mijlpaal 3: drie foute rijen geweigerd, met de melding erbij, en vraag 1 beantwoord. Ik teken af. Vraag 2 en 3 zijn thuis (havo) of het eerste thuis (vwo).
Havo krijgt een sjabloon met gaten voor tabellen.sql; vwo schrijft het zelf. Dit is geen cijfer: het is oefenen voor de eindopdracht van de volgende les.
Dit plaatje komt bij elke mijlpaal terug (nu 1, 2, 3).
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
VOORDOEN (0:12 tot 0:16). Hardop denken. De vraag: "Welke leerling bestelde welk broodje?" Het pad: leerlingen, bestellingen, broodjes. Het model is nu hersteld.
Klik 1: "Ik begin niet links. Ik zoek de tabel waar de verwijzingen staan: bestellingen heeft leerling_id en broodje_id. Dat is de tabel in het midden. FROM bestellingen."
Klik 2: "Eerste stap van het pad: naar leerlingen. De verwijzing is leerling_id in bestellingen. Links van ON staat de kolom die wijst, rechts de sleutel waar hij naartoe wijst. Beide met de tabelnaam ervoor, dan weet SQLite welke ik bedoel."
Klik 3: "Tweede stap: naar broodjes, met broodje_id. Dezelfde vorm. Twee stappen, twee JOINs."
Klik 4: "Nu pas het SELECT, bovenaan. Ik weet nu welke tabellen er zijn en kan kiezen wat ik wil zien: de naam van de leerling en het broodje. Dat is makkelijker dan begin met SELECT en dan gokken."
Klik 5: de uitkomst. "Vijf bestellingen, vijf regels. Klopt: Noor bestelde twee keer hummus."
Ik lees de SELECT regel voor regel hardop en zeg bij elke JOIN welke tabel en welke kolommen ik pak. Haakt een leerling af, dan teken ik het pad op het bord met pijlen en laat ik hem de volgende regel zeggen.
Verbinding: het pad van de kantine (de tekening) naast de SELECT: een regel per stap van het pad.
Zeg het patroon: "Een pad met n tabellen heeft n min 1 JOINs."
Bewust niet erbij: LEFT JOIN, subvragen. Tellen (COUNT, GROUP BY) komt in het practicum bij vraag 1 uit C5.3.
-->

---
clicks: 1
---

# Pad met vier tabellen: hoeveel JOINs?

`bezoekers`, `reparaties`, `vrijwilligers`, `tafels`

<Keuze :opties="['1', '2', '3', '4']" :goed="2" />

<!--
CONTROLE 2 (0:16 tot 0:17). Doel 3. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is C: drie. Een JOIN per stap van het pad, en vier tabellen hebben drie stappen ertussen.
Wie D kiest, telt de tabellen. Wie B kiest, telt alleen de tabellen na de eerste twee. Wie A kiest, denkt dat alles in één JOIN kan.
Minder dan 80% goed: slide 8 terug op klik 3 en tel hardop mee: "FROM, dan een JOIN per stap".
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
CONTROLE 3 (0:17 tot 0:18). Doel 1, de vragentest nu zonder plaatje. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is D. Het model heeft nergens een prijs. Dat is een ontbrekende kolom, geen ontbrekende verwijzing: een pad dat niet kan stoppen, want er is niets om naartoe te lopen.
Wie A kiest: datum staat in bestellingen. Wie B kiest: tellen per klant kan met klant_id. Wie C kiest: klas staat in klanten en broodje in bestellingen.
Minder dan 80% goed: neem vraag C samen door: welke kolommen heeft de vraag nodig? Staan ze er?
Daarna: "Hierna begint het practicum. Pennen en papier, geen computers."
-->

---

# Mijlpaal 1: teken het model op papier

<Mijlpalen :nu="1" :stappen="[{ titel: 'Het model op papier', tijd: '8 minuten', tekent: 'docent' }, { titel: 'De database draait', tijd: '11 minuten', tekent: 'buurtweetal' }, { titel: 'Regels en vragen getest', tijd: '7 minuten', tekent: 'docent' }]" />

- Teken het model, loop de vragen door
- Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan partner, dan ik

<Timer :minuten="8" />

<!--
PRACTICUM, deel 1 (0:18 tot 0:26). Werkblad opdracht 3. Geen computers. Het tweetal leest het verhaal, tekent het ER-diagram (H1.2) en doet de vragentest met een potlood: bij elke vraag het pad opschrijven en zien of het doorloopt.
Ik loop langs elk tweetal en teken mijlpaal 1 af als: (1) vier entiteiten met een sleutel, (2) alle lijnen hebben een 1 en een N, (3) het model heeft een tussentabel-situatie goed: bezoekers en vrijwilligers horen via reparaties bij elkaar, (4) de drie paden lopen door. Zie het lesplan voor wat ik zie en wat ik vraag.
Bij het aftekenen geef ik het namenblad (laatste bladzijde van het werkblad, knip af): de namen voor tabellen en kolommen, zodat rijen.sql past. Wie ik niet heb gezien, krijgt het om 0:26 toch; die tweetallen loop ik tijdens mijlpaal 2 langs.
Ik zeg de zes punten: wat (het model en de vragentest, daarna mijlpaal 2 en 3), hoe (in het tweetal dat ik heb samengesteld, typer en meelezer; de eerste twee minuten zonder hulp), hoe lang (de timer: acht, elf en zeven minuten), hulp (hulpkaart, partner, ik), het werk (ik teken de mijlpalen af; geen cijfer; huiswerk doe je thuis) en klaar (een vierde vraag voor het café bedenken en zijn pad volgen).
Wie bij controle 3 of 4 fout had, werkt eerst met mij aan het model van het bord. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Timer starten op 8 minuten. Wie klaar is en afgetekend, begint met opdracht 4a op papier (de volgorde van de rijen) en wacht op de computer tot 0:28.
-->

---
clicks: 1
---

# In welke volgorde vul je de rijen?

<Keuze :opties="['tafels, vrijwilligers, bezoekers, reparaties', 'reparaties, bezoekers, vrijwilligers, tafels', 'bezoekers, reparaties, vrijwilligers, tafels', 'vrijwilligers, tafels, reparaties, bezoekers']" :goed="0" />

<!--
CONTROLE 4 (0:26 tot 0:28). Doel 2. Pennen neer. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is A: eerst wat niemand aanwijst of wat alleen wijst naar iets dat er al is. tafels eerst, dan vrijwilligers (wijzen naar tafels) en bezoekers, reparaties als laatste (wijst naar beide).
Wie B kiest, draait het om: dat is de volgorde van weggooien. Wie C kiest, vult reparaties voor de vrijwilligers. Wie D kiest, vult vrijwilligers voor hun tafel.
Minder dan 80% goed: teken de pijlen op het bord en laat de klas "eerst waar naar gewezen wordt" zeggen (H1.6 stap 3).
Computers aan; typers verwisselen van plek.
-->

---

# Mijlpaal 2: laat de database draaien

<Mijlpalen :nu="2" :stappen="[{ titel: 'Het model op papier', tijd: '8 minuten', tekent: 'docent' }, { titel: 'De database draait', tijd: '11 minuten', tekent: 'buurtweetal' }, { titel: 'Regels en vragen getest', tijd: '7 minuten', tekent: 'docent' }]" />

- Schrijf tabellen.sql met regels
- Typ nieuw, dan @tabellen.sql
- Typ @rijen.sql, dan tabellen

<Timer :minuten="11" />

<!--
PRACTICUM, deel 2 (0:28 tot 0:39). Werkblad opdracht 4. Computers starten kost twee minuten: wie dat vooraf al heeft gedaan, begint meteen. Havo opent tabellen_sjabloon.sql en vult de gaten; vwo schrijft tabellen.sql zelf, met het model naast zich.
Vaste route: bestand opslaan in dezelfde map als bouw.py; in bouw.py `nieuw` en dan `@tabellen.sql`; Als het "Gedaan." zegt: `@rijen.sql`; `tabellen` laat zien dat de vier tabellen er zijn, met 3, 5, 6 en 14 rijen. Bij een foutmelding: lees het eerst voor aan je partner (H1.5).
Mijlpaal 2: het buurtweetal typt `nieuw`, `@tabellen.sql`, `@rijen.sql` en `tabellen` zelf en leest de verwijzingen voor (de pijlen na NOT NULL). Dat tekent af.
Als rijen.sql een fout geeft zoals "no such column": de namen komen niet overeen met het namenblad. Dat is een les in zich: pas tabellen.sql aan, niet rijen.sql.
Wie na 11 minuten niet draait: samen met mij verder tijdens deel 3; mijlpaal 3 wordt dan huiswerk.
-->

---

# Mijlpaal 3: bewijs dat het werkt

<Mijlpalen :nu="3" :stappen="[{ titel: 'Het model op papier', tijd: '8 minuten', tekent: 'docent' }, { titel: 'De database draait', tijd: '11 minuten', tekent: 'buurtweetal' }, { titel: 'Regels en vragen getest', tijd: '7 minuten', tekent: 'docent' }]" />

- Probeer drie foute rijen
- Lees elke melding hardop
- Beantwoord vraag 1 met een SELECT

<Timer :minuten="7" />

<!--
PRACTICUM, deel 3 (0:39 tot 0:46). Werkblad opdracht 5. Drie foute rijen (staan op het werkblad, zonder uitkomst): een reparatie van een vrijwilliger die niet bestaat, een vrijwilliger zonder tafel, een tweede tafel met naam Kleding. Voorspel eerst welke melding komt, dan typen: FOREIGN KEY, NOT NULL, UNIQUE.
Dan vraag 1: SELECT met één JOIN, COUNT en GROUP BY. Tweede vraag en derde zijn huiswerk (havo) of na vraag 1 (vwo, als er tijd is).
Ik teken af bij elke tweetal: de drie meldingen op het scherm, en een leerling legt uit welke regel elke melding bewaakte. Vraag aan de ene leerling: "Welk pad loopt vraag 1?" aan de andere: "Waarom staat er GROUP BY?"
-->

---

# Exit-ticket: drie vragen, alleen

1. Wat ontbreekt in het model?
2. In welke volgorde vul je de tabellen?
3. Schrijf de JOIN-regels voor het pad.

<!--
AFSLUITING (0:46 tot 0:50). Op een briefje, alleen, naam erop, inleveren bij de deur. De vragen staan op de laatste bladzijde van het werkblad.
1 (doel 1): model klanten, bestellingen en producten waarin bestellingen geen verwijzing naar producten heeft; de vraag "Welke klanten kochten een fietsbel?" Goed: de verwijzing product_id in bestellingen ontbreekt.
2 (doel 2): vul klanten, bestellingen en producten. Goed: klanten en producten eerst, in elke volgorde, bestellingen als laatste.
3 (doel 3): voor het pad reparaties, vrijwilligers en tafels: schrijf de twee JOIN-regels. Goed: JOIN vrijwilligers ON reparaties.vrijwilliger_id = vrijwilligers.vrijwilliger_id en JOIN tafels ON vrijwilligers.tafel = tafels.tafel.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 1 of 3 goed, dan loop ik in H2.4 eerst langs die leerlingen.
Zeg tot slot wat huiswerk is (zie lesplan) en dat de volgende les de eindopdracht is: dezelfde stappen, nu individueel, voor een situatie naar keuze.
-->

---
layout: end
---

# Volgende les: de eindopdracht

Zelfde stappen, nu alleen, met een eigen situatie

<!--
VOORUITBLIK (0:49 tot 0:50). In H2.4 kiest iedereen een eigen situatie en maakt model, database en vragen, plus een verantwoording met een afweging tegenover een ander databaseparadigma. De beoordeling met niveaus staat op het werkblad van H2.4.
Vandaag niets in te leveren, behalve het exit-ticket. Mijlpalen die niet af zijn, zijn huiswerk (zie werkblad).
-->
