---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C5.2 SQL: gegevens opzoeken met SELECT en WHERE"
info: Informatica havo/vwo, domein C Informatie, subdomein C5 Gestructureerde data.
layout: cover
---

# SQL: gegevens opzoeken met SELECT en WHERE

Hoe stel je een tabel een vraag?

<!--
Les C5.2. Vorige les: C5.1 (tabellen en hun verbanden). Volgende les: C5.3 (sorteren, tellen en groeperen).
Klaarleggen: wisbordjes en stiften, werkblad C5.2 (één per leerling, met de drie tabellen erop), exit-tickets.
Computers: de leerlingen starten ze pas bij het zelfstandig werken (slide 17). Zet `vraag.py` en `schooldb.sql` vooraf in één map die de leerlingen kunnen openen, en test dat op een schoolcomputer.
-->

---
clicks: 1
---

# Waar zoek je op wie leerling_id 3 is?

In de tabel cijfers staat een cijfer met leerling_id 3.

<Keuze :opties="['In cijfers, kolom cijfer_id', 'In vakken, kolom vak_id', 'In leerlingen, kolom klas', 'In leerlingen, kolom leerling_id']" :goed="3" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C5.1: een verwijzing zoek je op in de primaire sleutel van de andere tabel.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Daarna klik ik pas.
Goed: D. leerling_id in cijfers verwijst naar de primaire sleutel leerling_id in leerlingen.
Wie A kiest, zoekt in dezelfde tabel waar de verwijzing staat. Wie B kiest, zoekt in de verkeerde tabel (vak_id is een andere verwijzing). Wie C kiest, zoekt in de verkeerde kolom.
Mondelinge traceervraag uit D1.6 (een eerdere unit): "In Python is klas gelijk aan "4V" en woonplaats gelijk aan "Zeist". Loopt `if klas == "4V" and woonplaats == "Utrecht":` de code in?" Nee: de eerste voorwaarde klopt, de tweede niet, en `and` eist allebei. Dat heb ik straks nodig bij AND. Wacht minstens drie seconden en kies de leerling met een naamstokje. Zegt iemand ja, dan loop ik de twee voorwaarden één voor één na.
Zeg erna: "Vorige les lazen we in tabellen. Vandaag stellen we er zelf vragen aan, in een taal die een computer snapt."
-->

---
clicks: 3
---

# Welke vraag hoort bij deze markering?

<script setup lang="ts">
import { leerlingen } from './schooldata'
const stappen = [
  {},
  { rij: [0, 4, 7], kol: ['voornaam', 'klas'], zeg: 'Schrijf de vraag op, in gewone woorden.' },
  { kol: ['voornaam', 'klas'], zeg: 'Eén deel van de vraag: welke kolommen?' },
  { rij: [0, 4, 7], zeg: 'Het andere deel: welke rijen?' },
]
</script>

<TabelSpoor :tabel="leerlingen" :stappen="stappen" />

<!--
ONTDEKKEN (0:03 tot 0:09). Werkblad opdracht 1. Eerst voorspellen, dan kijken.
Klik 0: de tabel leerlingen. Zeg: "Straks licht er iets op. Dat is het antwoord op een vraag. Jullie bedenken de vraag."
Klik 1: de blauwe cellen. In tweetallen 2 minuten: schrijf de vraag in gewone woorden. Laat twee of drie vragen horen. Goed: "Voornaam en klas van de leerlingen uit Zeist."
Klik 2: de kolommen alleen. Klik 3: de rijen alleen. Vraag: "Waaruit bestaat de vraag? Hoeveel delen heeft ze?" Twee: welke kolommen, welke rijen.
De klas let op welke cellen blauw zijn. Een leerling verklaart waarom de vraag uit twee delen bestaat.
Noem nog geen SELECT of WHERE. Vraag die helpt: "Wat staat er in de vraag over kolommen, en wat over rijen?"
-->

---
layout: statement
build: lines
---

# Elke vraag kiest kolommen en rijen

<!--
ONTDEKKEN (0:09). De ontdekking in één zin, gezegd door een leerling. Daarna krijgt elk deel een naam in een taal die de computer snapt: SQL.
Zeg: "Een computer begrijpt 'voornaam en klas van de leerlingen uit Zeist' niet. Hij wil een vaste vorm."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Aanwijzen wat SELECT, FROM en WHERE kiezen
- Een vraag vertalen in een zoekopdracht
- Voorspellen welke rijen een zoekopdracht geeft

</Stagger>

<!--
DOELEN (0:09 tot 0:10). De doelen komen na de ontdekking.
Waarom dit ertoe doet: bijna elke app vraagt zo aan een database om gegevens. Wie de vraag goed vertaalt, krijgt precies de gegevens die hij wil, niet te veel en niet te weinig.
Per doel een werkwoord en hoe je het laat zien: aanwijzen door tabel, kolommen en rijen te benoemen, vertalen door de hele zoekopdracht te schrijven, voorspellen door de rijen op te schrijven en daarna uit te voeren.
Doel 1 wordt gecontroleerd bij controle 1, 2 en 6. Doel 3 bij controle 3, 4 en bij opdracht 3 van het werkblad. Doel 2 bij controle 5 en in het exit-ticket.
-->

---
clicks: 3
---

# SELECT kiest de kolommen, FROM de tabel

<script setup lang="ts">
import { leerlingen } from './schooldata'
const sql = ['SELECT voornaam, klas', 'FROM leerlingen']
const stappen = [
  {},
  { regel: [1], zeg: 'FROM: uit welke tabel. Alle rijen doen mee.' },
  { regel: [0], kol: ['voornaam', 'klas'], zeg: 'SELECT: welke kolommen je wilt zien.' },
  { regel: [0], sql: ['SELECT *', 'FROM leerlingen'], kol: ['leerling_id', 'voornaam', 'klas', 'woonplaats'], zeg: 'De ster betekent: alle kolommen.' },
]
</script>

<TabelSpoor :tabel="leerlingen" :sql="sql" :stappen="stappen" />

<!--
UITLEG stap 1 (0:10 tot 0:13). Eén nieuw idee: de eerste twee regels van een zoekopdracht (query): welke tabel, welke kolommen.
Zeg: "Zo'n vraag aan een database heet een zoekopdracht, of in het Engels query. De taal heet SQL. Wij gebruiken SQLite."
Klik 1: "FROM leerlingen: de gegevens komen uit de tabel leerlingen." Klik 2: "SELECT voornaam, klas: alleen die twee kolommen. De rest blijft weg." Klik 3: "SELECT met een ster: alle kolommen."
Merk op: de zoekopdracht begint met SELECT, maar je denkt eerst aan FROM. Daar komen we terug bij het voordoen.
Niet erbij: WHERE, meer dan één tabel, namen geven aan kolommen.
-->

---
clicks: 1
---

# Welke zoekopdracht geeft alleen de woonplaatsen?

<Keuze :opties="['SELECT * FROM leerlingen', 'SELECT woonplaats FROM vakken', 'SELECT woonplaats FROM leerlingen', 'FROM leerlingen SELECT woonplaats']" :goed="2" />

<!--
CONTROLE 1 (0:13 tot 0:14). Doel 1. Wisbordjes, tegelijk omhoog, dan klikken.
Goed: C. De woonplaats staat in leerlingen, en SELECT noemt alleen de kolom woonplaats.
Wie A kiest, denkt dat de ster één kolom is: het zijn alle kolommen. Wie B kiest, kiest de verkeerde tabel (woonplaats staat niet in vakken). Wie D kiest, zet FROM voor SELECT: de volgorde ligt vast.
Heeft minder dan 80% het goed, laat dan slide 6 nog eens zien, klik 1 en 2, en vraag bij A en B: "Welke kolommen komen er dan?"
CONTROLE 1b op het wisbordje: "Is de hele tabel leerlingen het resultaat van SELECT voornaam FROM leerlingen, ja of nee?" Goed: nee, het resultaat heeft alleen de kolom voornaam. Wie ja zegt, ziet het resultaat als de hele tabel.
-->

---
clicks: 3
---

# WHERE kiest de rijen

<script setup lang="ts">
import { leerlingen } from './schooldata'
const kort = ['SELECT voornaam, klas', 'FROM leerlingen']
const lang = ['SELECT voornaam, klas', 'FROM leerlingen', "WHERE woonplaats = 'Zeist'"]
const stappen = [
  { sql: kort, kol: ['voornaam', 'klas'] },
  { sql: lang, regel: [2], kol: ['voornaam', 'klas'], zeg: "WHERE: een voorwaarde. De computer controleert elke rij." },
  { sql: lang, regel: [2], rij: [0, 4, 7], zeg: "Alleen de rijen waarvoor de voorwaarde klopt, blijven over." },
  { sql: lang, regel: [0, 1, 2], rij: [0, 4, 7], kol: ['voornaam', 'klas'], uit: { kolommen: ['voornaam', 'klas'], rijen: [['Sam', '4H'], ['Milan', '4H'], ['Fenna', '4V']] }, zeg: 'Het resultaat: 3 rijen, 2 kolommen.' },
]
</script>

<TabelSpoor :tabel="leerlingen" :stappen="stappen" />

<!--
UITLEG stap 2 (0:14 tot 0:17). Eén nieuw idee: WHERE kiest de rijen met een voorwaarde.
Klik 0: SELECT voornaam, klas zonder WHERE. Zeg: "Dit geeft alle acht de rijen."
Klik 1: "WHERE woonplaats = 'Zeist'. Voor elke rij vraagt de computer: klopt dit?" Klik 2: "Sam ja, Noor nee, Daan nee ... Milan ja, Fenna ja." Klik 3: het resultaat.
Let op: WHERE kijkt naar woonplaats, maar SELECT laat woonplaats niet eens zien. Je mag in WHERE een kolom gebruiken die je niet selecteert.
Tekst staat tussen enkele aanhalingstekens ('Zeist'), een enkel gelijkteken is "is gelijk aan". In Python is dat ==: niet door elkaar halen.
Hoofdletters tellen mee: 'zeist' levert geen rij op. De zoekopdracht eindigt met een puntkomma als je er meer dan één tegelijk typt; bij vraag.py mag hij ook weg.
Niet erbij: vergelijken met getallen en AND: dat komt op de volgende slides.
-->

---
clicks: 1
---

# Hoeveel rijen geeft deze zoekopdracht?

```sql
SELECT * FROM leerlingen
WHERE klas = '4V';
```

<Keuze :opties="['4', '8', '3', '0']" :goed="0" />

<!--
CONTROLE 2 (0:17 tot 0:18). Doel 1. Tabel leerlingen op het werkblad. Wisbordjes, tegelijk omhoog.
Goed: A (4): Noor, Yara, Lotte en Fenna zitten in 4V.
Wie B kiest, vergeet dat WHERE rijen weghaalt. Wie C kiest, telt de rijen van Zeist of 4H (leest de voorwaarde niet). Wie D kiest, denkt dat '4V' niet bestaat of dat de aanhalingstekens een fout zijn.
Heeft minder dan 80% het goed, laat dan slide 8 klik 2 zien en loop de rijen van leerlingen één voor één langs: klopt de voorwaarde?
CONTROLE 2b op het wisbordje: "Is voornaam in SELECT voornaam FROM leerlingen WHERE klas = '4V' een voorwaarde, ja of nee?" Goed: nee, de voorwaarde staat na WHERE. Wie ja zegt, noemt elk stuk van de zoekopdracht een voorwaarde.
-->

---
clicks: 3
---

# Je kunt ook getallen vergelijken

<script setup lang="ts">
import { cijfers } from './schooldata'
const stappen = [
  { sql: ['SELECT *', 'FROM cijfers', 'WHERE cijfer < 5.5'], regel: [2], zeg: 'Hoeveel rijen worden blauw? Tel eerst zelf.' },
  { sql: ['SELECT *', 'FROM cijfers', 'WHERE cijfer < 5.5'], regel: [2], rij: [6, 11, 16, 23], zeg: 'Een getal staat zonder aanhalingstekens. Hier: 4 rijen.' },
  { sql: ['SELECT *', 'FROM cijfers', 'WHERE cijfer >= 8'], regel: [2], rij: [2, 3, 4, 10, 14, 15, 21, 22], zeg: '8 of hoger: 8 rijen. Ook <= en > bestaan.' },
  { sql: ['SELECT *', 'FROM cijfers', 'WHERE vak_id <> 1'], regel: [2], rij: [1, 2, 4, 5, 7, 8, 10, 12, 13, 15, 16, 17, 22, 23], zeg: '<> betekent: is niet gelijk aan. 14 rijen.' },
]
</script>

<TabelSpoor :tabel="cijfers" :toon="['cijfer_id', 'vak_id', 'cijfer']" :blokken="3" :stappen="stappen" />

<!--
UITLEG stap 3 (0:18 tot 0:20). Eén nieuw idee: de voorwaarde mag ook een getal vergelijken, met = < > <= >= en <>.
Klik 0: "cijfer < 5.5: de onvoldoendes. Hoeveel?" Voorspel eerst in tweetallen. Klik 1: de blauwe rijen. Klik 2: "8 of hoger." Klik 3: "<> is: niet gelijk aan." (SQLite begrijpt ook !=.)
Regel om op te schrijven: tekst tussen enkele aanhalingstekens, getallen zonder. Vraag: "Waarom 'Zeist' met aanhalingstekens en 5.5 zonder?" Tekst is geen getal.
De tabel cijfers heeft vijf kolommen; hier zie je er drie (leerling_id en datum vallen weg om ruimte te maken). De cijfers hebben een punt als decimaalteken, geen komma.
De klas let op de blauwe rijen. Een leerling verklaart waarom een getal geen aanhalingstekens krijgt.
CONTROLE 3 op het wisbordje: "Hoeveel rijen geeft WHERE cijfer > 9?" (1 rij: cijfer 11 met 9.5; wie 3 schrijft, telt de twee negens mee.)
Niet erbij: AND, OR, NOT, LIKE, BETWEEN.
-->

---
clicks: 2
---

# AND: beide moeten kloppen

<script setup lang="ts">
import { leerlingen } from './schooldata'
const een = ['SELECT voornaam', 'FROM leerlingen', "WHERE woonplaats = 'Zeist'"]
const twee = ['SELECT voornaam', 'FROM leerlingen', "WHERE woonplaats = 'Zeist'", "  AND klas = '4H'"]
const stappen = [
  { sql: een, regel: [2], rij: [0, 4, 7], kol: ['voornaam'], zeg: 'Eerst alleen Zeist: Sam, Milan en Fenna.' },
  { sql: twee, regel: [3], rij: [0, 4, 7], kol: ['voornaam'], zeg: 'AND voegt een tweede voorwaarde toe. Een rij moet aan allebei voldoen.' },
  { sql: twee, regel: [2, 3], rij: [0, 4], kol: ['voornaam'], uit: { kolommen: ['voornaam'], rijen: [['Sam'], ['Milan']] }, zeg: 'Fenna zit in 4V: zij valt af.' },
]
</script>

<TabelSpoor :tabel="leerlingen" :stappen="stappen" />

<!--
UITLEG stap 4 (0:20 tot 0:23). Eén nieuw idee: AND voegt een voorwaarde toe; de rij moet aan beide voldoen.
Klik 0: de blauwe rijen van Zeist. Voorspel: "Welke van de drie valt af als erbij komt: klas is 4H?" Klik 1: de tweede voorwaarde. Klik 2: Fenna valt af.
De klas let op welke rij uit de blauwe groep verdwijnt. Een leerling verklaart waarom Fenna afvalt.
Zeg: "Een AND erbij geeft nooit meer rijen."
Niet erbij: OR en haakjes (alleen vwo, werkblad opdracht 5).
-->

---
clicks: 1
---

# Welke voornamen geeft deze zoekopdracht?

```sql
SELECT voornaam FROM leerlingen
WHERE klas = '4V' AND woonplaats = 'Bunnik';
```

<Keuze :opties="['Yara en Ravi', 'Alleen Yara', 'Noor, Yara, Lotte en Fenna', 'Niemand']" :goed="1" />

<!--
CONTROLE 4 (0:23 tot 0:24). Doel 3: voorspellen wat een zoekopdracht oplevert. Wisbordjes, tegelijk omhoog.
Goed: B. Yara zit in 4V en woont in Bunnik. Ravi woont in Bunnik maar zit in 4H.
Wie A kiest, leest AND als "of": alle leerlingen uit Bunnik. Wie C kiest, leest alleen de eerste voorwaarde (alle 4V). Wie D kiest, denkt dat er geen rij aan beide voldoet.
Heeft minder dan 80% het goed, laat dan slide 11 nog eens zien en laat per leerling uit de tabel zeggen: zit hij in 4V? Woont hij in Bunnik? Zijn beide ja, dan telt hij mee.
-->

---
clicks: 4
---

# Van vraag naar zoekopdracht

Vraag: cijfer_id en cijfer van Informatica (vak_id 3), 8 of hoger.

<script setup lang="ts">
import { cijfers } from './schooldata'
const vak3 = [2, 5, 8, 10, 13, 17, 22, 23]
const hoog = [2, 10, 22]
const stappen = [
  {},
  { sql: ['SELECT ...', 'FROM cijfers'], regel: [1], zeg: 'Eerst de tabel: de cijfers staan in cijfers.' },
  { sql: ['SELECT ...', 'FROM cijfers', 'WHERE vak_id = 3'], regel: [2], rij: vak3, zeg: 'Dan de rijen: vak_id 3 is Informatica. 8 rijen.' },
  { sql: ['SELECT ...', 'FROM cijfers', 'WHERE vak_id = 3', '  AND cijfer >= 8'], regel: [3], rij: hoog, zeg: 'Nog een voorwaarde: 8 of hoger. 3 rijen.' },
  { sql: ['SELECT cijfer_id, cijfer', 'FROM cijfers', 'WHERE vak_id = 3', '  AND cijfer >= 8'], regel: [0], rij: hoog, kol: ['cijfer_id', 'cijfer'], uit: { kolommen: ['cijfer_id', 'cijfer'], rijen: [[3, '8.0'], [11, '9.5'], [23, '8.5']] }, zeg: 'Als laatste de kolommen: alleen cijfer_id en cijfer.' },
]
</script>

<TabelSpoor :tabel="cijfers" :toon="['cijfer_id', 'vak_id', 'cijfer']" :blokken="4" :stappen="stappen" />

<!--
VOORDOEN, hardop denken (0:24 tot 0:29). Eén klik per denkstap. Ik denk in een andere volgorde dan ik schrijf.
Klik 1: "Ik begin niet bij SELECT. Eerst: uit welke tabel? Het gaat om cijfers, dus FROM cijfers."
Klik 2: "Dan: welke rijen? Alleen Informatica. In de tabel vakken is dat vak_id 3, dus WHERE vak_id = 3. Ik tel acht rijen."
Klik 3: "Nog een eis: 8 of hoger. Dat is een tweede voorwaarde, dus AND cijfer >= 8. Nu drie rijen: 3, 11 en 23."
Klik 4: "Als laatste: welke kolommen wil ik zien? Alleen cijfer_id en cijfer. Dat schrijf ik bovenaan bij SELECT."
Zeg daarna de drie vragen die ik elke keer stel: welke tabel (FROM), welke rijen (WHERE), welke kolommen (SELECT). Ik schrijf SELECT eerst op, maar ik denk er het laatst aan.
Controleer: "Waarom staat vak_id 3 in de zoekopdracht en niet het woord Informatica?" In cijfers staat alleen het nummer; de naam staat in vakken. Samen opzoeken komt later (JOIN, C5.4).
-->

---
clicks: 3
---

# Samen: de onvoldoendes

Vraag: cijfer_id, vak_id en cijfer van alle cijfers onder 5.5.

<script setup lang="ts">
import { cijfers } from './schooldata'
const onv = [6, 11, 16, 23]
const stappen = [
  {},
  { sql: ['SELECT ...', 'FROM cijfers'], regel: [1], zeg: 'Welke tabel?' },
  { sql: ['SELECT ...', 'FROM cijfers', 'WHERE cijfer < 5.5'], regel: [2], rij: onv, zeg: 'Welke rijen?' },
  { sql: ['SELECT cijfer_id, vak_id, cijfer', 'FROM cijfers', 'WHERE cijfer < 5.5'], regel: [0], rij: onv, kol: ['cijfer_id', 'vak_id', 'cijfer'], uit: { kolommen: ['cijfer_id', 'vak_id', 'cijfer'], rijen: [[7, 1, '4.5'], [12, 1, '5.0'], [17, 2, '4.0'], [24, 3, '5.0']] }, zeg: 'Welke kolommen? Het resultaat: 4 rijen.' },
]
</script>

<TabelSpoor :tabel="cijfers" :toon="['cijfer_id', 'vak_id', 'cijfer']" :blokken="4" :stappen="stappen" />

<!--
BEGELEIDE INOEFENING, wij doen (0:29 tot 0:32). Werkblad opdracht 2. Eerst een minuut alleen: de voorspelvraag (Noor, Yara, Lotte en Fenna, 4 rijen) en de aanpasvraag (voornaam en woonplaats van 4H). Dan 2a: de klas zegt, ik klik.
Klik 1: de klas antwoordt: "Welke tabel?" Klik 2: "Welke rijen? Welke voorwaarde?" Laat een leerling het vergelijkteken zeggen (<, niet <=: 5.5 is een voldoende). Klik 3: "Welke kolommen?" Het resultaat staat er.
De klas zegt de drie vragen mee: tabel, rijen, kolommen. Een leerling schrijft de zoekopdracht uit het hoofd op het bord, voor klik 3.
Vwo klaar met de aanpasvraag? Voorspel alvast 5a op papier.
Vraag bij het resultaat: "Welk vak komt twee keer voor?" Vak 1 (Wiskunde): twee onvoldoendes.
-->

---
clicks: 1
---

# Schrijf de zoekopdracht op je wisbordje

Voornaam en klas van de leerlingen uit Utrecht die in 4V zitten.

<script setup lang="ts">
import { leerlingen } from './schooldata'
const stappen = [
  {},
  { sql: ['SELECT voornaam, klas', 'FROM leerlingen', "WHERE woonplaats = 'Utrecht'", "  AND klas = '4V'"], regel: [0, 1, 2, 3], rij: [1, 5], kol: ['voornaam', 'klas'], uit: { kolommen: ['voornaam', 'klas'], rijen: [['Noor', '4V'], ['Lotte', '4V']] } },
]
</script>

<TabelSpoor :tabel="leerlingen" :stappen="stappen" />

<!--
CONTROLE 5 (0:32 tot 0:35). Doel 2: een vraag vertalen. Werkblad opdracht 2b. Iedereen schrijft de hele zoekopdracht op het wisbordje, 90 seconden, zonder te kijken. Op mijn teken gaan alle bordjes tegelijk omhoog. Dan klik ik.
Goed: SELECT voornaam, klas FROM leerlingen WHERE woonplaats = 'Utrecht' AND klas = '4V'. Resultaat: Noor en Lotte. Het mag in één regel, volgorde van de voorwaarden mag wisselen.
Fouten: SELECT * (te veel kolommen), WHERE ... OR (verkeerd woord), woonplaats = Utrecht zonder aanhalingstekens, == in plaats van =, de voorwaarden in twee WHERE's, FROM weg of in de verkeerde volgorde.
Heeft minder dan 80% het goed, doe dan nog één vraag samen met de drie vragen (tabel, rijen, kolommen): "Voornaam van de leerlingen uit 4H die in Zeist wonen." Pas daarna begint het zelfstandig werken.
-->

---
clicks: 4
---

# Dezelfde vraag als formulier

<QueryByExample />

<!--
VERBREDING (0:35 tot 0:37). Query by Example (QBE): de vraag stellen door een formulier in te vullen in plaats van SQL te typen. Eerst voorspellen: "Ik vul Zeist in onder woonplaats. Welke SQL hoort daarbij?" Dan klikken.
Klik 1: een voorwaarde per kolom wordt een WHERE. Klik 2: twee voorwaarden in twee kolommen worden AND. Klik 3: de vinkjes bepalen de kolommen van SELECT; verborgen kolommen blijven meedoen in de voorwaarde (dat is de misconceptie uit de tabel). Klik 4: een vergelijkingsteken vóór een getal, > 3.
Een leerling verklaart: welke rij blijft over, en hoe zie je dat in de SQL? Laat daarna twee leerlingen zelf een voorwaarde typen, bijvoorbeeld klas 4V en woonplaats Utrecht, en de SQL voorspellen.
CONTROLE 6 op het wisbordje: "Filtert het formulier ook op een kolom waarvan het vinkje uit staat, ja of nee?" (Ja: klik 3 laat zien dat woonplaats wel filtert zonder in SELECT te staan.)
Niet in deze les: OR-rijen in het formulier, meer dan één tabel, kolommen sorteren.
Loopt de les uit: sla deze slide over en geef opdracht 7 als huiswerk.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 3, dan 4a en 4b (3e tot 3g: computer)
- Vwo: 3c, 3d, dan 5a tot en met 5c
- Eerste twee minuten zonder hulp
- Vast? Lees een hint, dan je buur

Klaar? Opdracht 6.

Thuis havo: 4c tot en met 4e en 6a. Thuis vwo: 3f, 3g, 5d, 5e, 6a en 6b.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als controle 4 en 5 goed gingen; ging dat niet goed, doe dan eerst "Voornaam van de leerlingen uit 4H die in Zeist wonen" klassikaal en werk korter.
De instructie zeg ik hardop: wat (havo 3, 4a en 4b; vwo 3c, 3d en 5a tot en met 5c), hoe (alleen; de eerste twee minuten zonder hulp), hoe lang (de timer, negen minuten), hulp (een hint op het werkblad, dan je buur, dan ik) en klaar (opdracht 6).
Zeg: "Zet je computer nu aan en open vraag.py. Begin ondertussen op papier: havo met 3a, vwo met 3c." Opstarten kost zo'n 3 minuten.
Doe het één keer voor op het scherm (halve minuut): SELECT * FROM vakken;
Tijdsindeling havo: 3a tot en met 3d vier minuten, 3e tot en met 3g drie minuten, 4a en 4b twee minuten. Vwo: 3c en 3d twee minuten, 5a tot en met 5c zeven minuten. Wat niet af is, is huiswerk.
Valt de computer uit: 3e tot en met 3g doe ik klassikaal op het scherm, de leerlingen schrijven de uitvoer op.
Ik loop eerst langs de leerlingen die bij controle 5 twijfelden. Wie onder de balk bleef, werkt eerst met mij aan opdracht 3a. Feedbackvraag onderweg: "Hoe controleer je dat je zoekopdracht klopt?" Wat niet af is, is huiswerk.
-->

---

# Laat zien wat je meeneemt

1. Welk deel kiest de kolommen en welk deel de rijen?
2. Schrijf de zoekopdracht die de voornamen van alle leerlingen uit 4H geeft.
3. Hoeveel rijen geeft deze zoekopdracht?

```sql
SELECT * FROM cijfers
WHERE vak_id = 2 AND cijfer > 7;
```

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Plus: "Wat snap je nog niet helemaal?"
Antwoorden: 1. SELECT kiest de kolommen, WHERE de rijen (doel 1). 2. SELECT voornaam FROM leerlingen WHERE klas = '4H'; (doel 2). 3. 2 rijen: cijfer_id 5 (9.0) en 16 (8.0) (doel 3). Wie 3 antwoordt, telt 7.0 mee: 7 is niet groter dan 7.
Na de les noteer ik per vraag het percentage goed. Is minder dan 80% goed bij vraag 2, dan laat ik aan het begin van C5.3 eerst één vertaalvraag samen oplossen, voordat ik de ophaalvraag stel.
-->

---
layout: end
---

# Hoeveel? In welke volgorde? Per groep?

Volgende les: sorteren, tellen en groeperen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op C5.3: tot nu toe kreeg je rijen terug in de volgorde van de tabel en moest je ze zelf tellen. De volgende les laat de database sorteren, tellen en per groep tellen.
-->
