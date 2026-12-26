---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H1.6 Sleutels en regels: fouten in een database tegenhouden"
info: Informatica havo/vwo, keuzethema H Databases, subdomein H1 Informatiemodellering.
layout: cover
---

# Sleutels en regels: fouten in een database tegenhouden

Wat als iemand onzin in je database typt?

<!--
Les H1.6. Vorige les: H1.5 (een database bouwen met SQL). Volgende les: H2.1 (databases zonder tabellen, documenten en grafen). Dit is de laatste les van subdomein H1.
Ik leg klaar: computers met Python (bijvoorbeeld Thonny) en per leerling de map met bouw.py (de versie van deze les, die verwijzingen aanzet), rijen.sql en bieb_zonder_regels.sql. Verder het werkblad H1.6, wisbordjes en exit-tickets.
Ik test bouw.py op één computer: `python3 bouw.py`. Ik gebruik niet de bouw.py van H1.5, want die controleert geen verwijzingen.
Heeft een leerling de H1.5-database niet meer, dan typt die `@bieb_zonder_regels.sql`.
-->

---
clicks: 1
---

# In uitleningen staat lid_id 4. Wat is dat?

<Keuze :opties="['De primaire sleutel van uitleningen', 'Een verwijzing naar het lid met lid_id 4', 'Het aantal leden', 'De klas van het lid']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C5.1 en H1.5: een verwijzing. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. lid_id in uitleningen wijst naar de rij met lid_id 4 in leden (Yara).
Wie A kiest, verwart de sleutel van de tabel zelf (uitleen_id) met de kolom die naar een andere tabel wijst. Wie C kiest, leest het getal als een aantal. Wie D kiest, ziet geen verband met een andere tabel.
Tweede vraag mondeling, een traceervraag uit C5.4: "Een uitlening heeft lid_id 9, maar lid 9 bestaat niet. Hoeveel rijen geeft een JOIN met leden voor die uitlening?" (nul: JOIN houdt alleen rijen met een partner). Ik heb dat straks nodig in de ontdekking. Wie "één" zegt, denkt dat de rij blijft staan. Dan laat ik de JOIN van C5.4 nog eens zien.
Daarna zeg ik: "Vorige les accepteerde de database ook een uitlening van een lid dat niet bestaat. Vandaag kijken we of dat wel goed is."
-->

---
clicks: 5
---

# Goed of fout? Voorspel bij opdracht 1a

<script setup lang="ts">
import { ontdek } from './components/sql.json'
</script>

<SqlSpoor :stappen="ontdek" een uitkomsten />

<!--
ONTDEKKEN (0:03 tot 0:08). Werkblad opdracht 1. De klas heeft de H1.5-database (zonder regels). Er zijn vijf opdrachten. Bij elke opdracht schrijft iedereen op het werkblad "gaat goed" of "fout", voordat ik klik.
Ik zeg: "Ik probeer vijf rijen toe te voegen. Wat zegt de database? Schrijf eerst op, dan klik ik." Alle vijf krijgen één minuut. Daarna klik ik per opdracht (30 seconden elk) en vraag ik de klas om handopsteking.
De klas let op welke rijen lukken en welke niet. Een leerling legt uit waarom alleen lid 3 werd geweigerd.
Klik 1: lid 3 bestaat al: fout, UNIQUE constraint failed: leden.lid_id. De meeste leerlingen voorspellen dit goed (de primaire sleutel).
Klik 2: een lid zonder naam: gaat goed. Klik 3: een uitlening van lid 9, dat niet bestaat: gaat goed. Klik 4: een lid in klas 5X, die niet bestaat: gaat goed. Klik 5: een nieuw boek: gaat goed (dit is terecht).
Ik noem nog niets over NOT NULL of REFERENCES. Vragen die helpen: "Was dit wat we wilden?" "Wie ziet het probleem pas als hij gaat tellen?"
-->

---

# Welke rij had niet mogen lukken?

| gelukt | welke regel had dat tegengehouden? |
| --- | --- |
| lid zonder naam | ? |
| uitlening van lid 9 | ? |
| lid in klas 5X | ? |
| nieuw boek | geen: dit is goed |

Schrijf de regels bij opdracht 1b, in gewone woorden.

<!--
ONTDEKKEN (0:08 tot 0:11). Werkblad opdracht 1b, in tweetallen, twee minuten. De klas schrijft de regel in gewone woorden op.
Verwachte regels: "een lid heeft altijd een naam"; "een uitlening hoort bij een lid dat bestaat"; "een lid zit in een klas die bestaat". Dat zijn drie regels, maar twee soorten: een kolom mag niet leeg zijn, en een verwijzing moet naar een bestaande rij wijzen.
Ik laat twee tweetallen hun regels voorlezen. Ik vraag: "Wie moet die regel controleren: de app, of de database?" Een leerling: de database, want elke app en elk scriptje kan zich vergissen.
-->

---
layout: statement
build: words
---

# Regels horen in de <Marker>database</Marker>

<!--
ONTDEKKEN (0:11). De primaire sleutel doet dit al: dat was de enige rij die werd geweigerd. Vandaag leren jullie de andere twee regels. Zo'n regel van de database heet een beperking.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Tabellen maken met NOT NULL en REFERENCES
- Voorspellen of de database een rij weigert
- De bieb in de goede volgorde bouwen

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de ontdekking.
Waarom dit ertoe doet: een database bestaat langer dan elk programma dat er iets in zet. Staan de regels in de database, dan komen er geen foute rijen in, ook niet als een app een controle vergeet.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij de controlemomenten en het exit-ticket op terug.
Doel 1 controleren we bij controle 1 en 2, doel 2 bij controle 3 en 4, doel 3 in opdracht 5 en het exit-ticket.
-->

---
clicks: 3
---

# NOT NULL: deze kolom mag niet leeg zijn

<script setup lang="ts">
import { nietleeg } from './components/sql.json'
</script>

<SqlSpoor :stappen="nietleeg" />

<!--
UITLEG stap 1 (0:12 tot 0:15). Eén nieuw idee: NOT NULL achter het type. Bij klik 2 voorspelt de klas eerst: "Gaat dit goed? Er is geen naam." De klas let op het woord in de melding. Een leerling legt uit waarom de database weigert.
Klik 1: CREATE TABLE met `naam TEXT NOT NULL`. De tabel is gemaakt. Klik 2: INSERT met NULL (leeg) als naam: de database weigert: NOT NULL constraint failed: leden.naam. Klik 3: met een naam gaat het goed.
Ik zeg: "NULL is het woord voor leeg: er staat niets, geen tekst en geen getal. Dat is iets anders dan een lege tekst."
Laat je de kolom in de INSERT weg, dan is die ook leeg en weigert de database de rij.
Standaardwaarden (DEFAULT) komen er niet bij. Een eigenaardigheid van SQLite hoort bij de vwo-opdracht: een TEXT PRIMARY KEY accepteert toch NULL (opdracht 6a en 6b). Daarom staat in klassen NOT NULL achter klas.
-->

---
clicks: 1
---

# Hoe schrijf je de kolom titel?

Een boek heeft altijd een titel.

<Keuze :opties="['titel TEXT NOT NULL', 'NOT NULL titel TEXT', 'titel NOT NULL TEXT', 'titel TEXT, NOT NULL']" :goed="0" />

<!--
CONTROLE 1 (0:15 tot 0:16). Doel 1. De klas houdt de wisbordjes tegelijk omhoog. Daarna klik ik.
Goed: A. Naam, type, dan de regel.
Wie B kiest, zet de regel voorop. Wie C kiest, zet NOT NULL tussen naam en type. Wie D kiest, scheidt NOT NULL met een komma, alsof het een nieuwe kolom is.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 7, klik 1: "naam, type, regel." De klas zegt het mee.
Controle 1b, mondeling: "In een rij is de naam niet ingevuld. Staat daar NULL, ja of nee? En bij de naam Sam?" Goed: ja, en nee. NULL betekent leeg: er staat niets. Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
-->

---
clicks: 3
---

# REFERENCES: een verwijzing moet kloppen

`bouw.py` zet deze controle voor je aan.

<script setup lang="ts">
import { verwijzing } from './components/sql.json'
</script>

<SqlSpoor :stappen="verwijzing" />

<!--
UITLEG stap 2 (0:16 tot 0:20). Eén nieuw idee: REFERENCES tabel(kolom) achter een kolom. De klassen 4H en 4V staan er al. Bij klik 2 voorspelt de klas eerst: "Gaat het goed? Er is geen klas 5X."
Verbinding: de weigering van het lid in klas 5X gaat over dezelfde rij die in de ontdekking nog lukte (opdracht 1, slide 3). De klas let op het woord in de melding.
Klik 1: leden met `klas TEXT REFERENCES klassen(klas)`. Ik lees voor: "de klas in leden moet een klas zijn die in klassen staat." Klik 2: lid in klas 5X: weigering: FOREIGN KEY constraint failed. Klik 3: lid in 4H: goed.
De officiële naam is vreemde sleutel (foreign key): een kolom die naar de primaire sleutel van een andere tabel wijst. In C5.1 heette dat een verwijzing.
PRAGMA foreign_keys = ON: SQLite controleert verwijzingen uit zichzelf niet. Zonder dit commando accepteert de database elke verwijzing. bouw.py doet het voor jullie. Gebruik je een ander programma (bijvoorbeeld DB Browser), dan kan het daar uit staan en moet je het nakijken.
ON DELETE CASCADE komt er niet bij (wat er met rijen gebeurt als je de rij weggooit waar ze naar wijzen).
-->

---
clicks: 1
---

# Welke kolommen van uitleningen krijgen REFERENCES?

uitleningen(uitleen_id, lid_id, boek_id, datum)

<Keuze :opties="['uitleen_id en datum', 'lid_id en datum', 'uitleen_id en lid_id', 'lid_id en boek_id']" :goed="3" />

<!--
CONTROLE 2 (0:20 tot 0:21). Doel 1. De klas gebruikt de wisbordjes. Daarna klik ik.
Goed: D. lid_id wijst naar leden, boek_id wijst naar boeken. uitleen_id is de eigen sleutel en datum is gewoon een gegeven.
Wie A of B kiest, laat een van de verwijzingen weg of kiest de datum (geen verwijzing). Wie C kiest, ziet de eigen sleutel als verwijzing. Ik vraag: "Naar welke tabel zou uitleen_id wijzen?"
Heeft minder dan 80% het goed, dan ga ik terug naar het schema van H1.4 (kolommen met `_id` zijn verwijzingen, behalve de eigen sleutel).
-->

---
clicks: 4
---

# Eerst de klas, dan het lid

<script setup lang="ts">
import { volgorde } from './components/sql.json'
</script>

<SqlSpoor :stappen="volgorde" />

<!--
UITLEG stap 3 (0:21 tot 0:24). Eén nieuw idee: de volgorde. Waar een verwijzing naar wijst, moet er eerst zijn. Bij elke klik voorspelt de klas eerst: "Gaat dit goed?" De klas let op welke regel de database weigert. Een leerling legt uit waarom je de klas niet kunt weggooien zolang Sam erin zit.
Klik 1: een lid in 4H toevoegen terwijl er nog geen klas 4H is: weigering. Klik 2: de klas toevoegen. Klik 3: nu kan het lid erin.
Klik 4: de klas 4H weggooien terwijl Sam er nog in zit: weigering, FOREIGN KEY constraint failed. Ik zeg: "De regel werkt twee kanten op. Een verwijzing mag niet naar niets wijzen, en je mag niets weggooien waar nog naar gewezen wordt. Eerst het lid weg, dan de klas."
DELETE als nieuwe opdracht komt er niet bij (alleen de weigering telt vandaag).
Ik teken de pijlen op het bord, zoals in H1.3: uitleningen wijst naar leden en boeken, leden wijst naar klassen. Je bouwt eerst de tabellen waar de pijlen naartoe wijzen: klassen en boeken, dan leden, dan uitleningen.
-->

---
clicks: 1
---

# Welke rij weigert de database?

uitleningen(uitleen_id, lid_id, boek_id, datum). Er zijn leden 1 en 2 en boeken 1 en 2.

<Keuze :opties="['(1, 1, 1, \'2026-09-07\')', '(2, 2, 2, \'2026-09-08\')', '(3, 3, 1, \'2026-09-09\')', '(4, 1, 2, \'2026-09-10\')']" :goed="2" />

<!--
CONTROLE 3 (0:24 tot 0:25). Doel 2. De klas gebruikt de wisbordjes. Daarna klik ik.
Goed: C. Het tweede getal is lid_id: lid 3 bestaat niet.
Wie A, B of D kiest, kijkt niet naar de verwijzende kolommen. Ik vraag: "Welk getal is het lid_id en welk is het boek_id?"
Heeft minder dan 80% het goed, dan wijs ik de kolommen op de slide aan en zeg ik bij elk getal de naam van de kolom.
Controle 3b, mondeling: "Een app controleert dat de naam niet leeg is, maar naam heeft geen NOT NULL. Is dat een beperking van de database, ja of nee?" Goed: nee. Alleen een regel in CREATE TABLE is een beperking.
-->

---
clicks: 4
---

# Ik doe voor: afspraken met regels

<script setup lang="ts">
import { voordoen } from './components/sql.json'
</script>

<SqlSpoor :stappen="voordoen" />

<!--
VOORDOEN (0:25 tot 0:28). Ik denk hardop, met één stap per klik. Ik loop de code regel voor regel na en noem de waarden hardop. Haken leerlingen af, dan ga ik terug naar de pijlen op het bord. De tandarts Kok staat er al.
Klik 1: "Ik schrijf de tabel afspraken, kolom voor kolom. afspraak_id is het getal en de sleutel. De naam mag niet leeg: NOT NULL. De tandarts mag niet leeg, en moet in tandartsen staan: NOT NULL REFERENCES tandartsen(tandarts)."
Klik 2: "Sam bij tandarts Kok. Naam is er, Kok bestaat. Dat gaat goed."
Klik 3: "Een afspraak zonder naam. Ik voorspel: fout, want naam is NOT NULL. Ja: NOT NULL constraint failed: afspraken.naam."
Klik 4: "Noor bij tandarts Vos. Ik voorspel: fout, want Vos staat niet in tandartsen. Ja: FOREIGN KEY constraint failed."
Ik zeg: "Ik lees de melding: NOT NULL is een lege kolom, FOREIGN KEY is een verwijzing naar niets, UNIQUE is een dubbele sleutel. Dat zegt me welke regel me tegenhoudt."
-->

---
clicks: 1
---

# FOREIGN KEY constraint failed. Wat is mis?

Een constraint is een regel van de database.

<Keuze :opties="['De tabel bestaat niet', 'Een verwijzing wijst naar een rij die niet bestaat', 'Een kolom is leeg', 'Een sleutel komt dubbel voor']" :goed="1" />

<!--
CONTROLE 4 (0:28 tot 0:29). Doel 2. De klas gebruikt de wisbordjes. Daarna klik ik.
Goed: B. Of het gaat andersom: je gooit een rij weg waar nog naar gewezen wordt.
Wie A kiest, haalt "no such table" erbij. Wie C kiest, haalt "NOT NULL constraint failed" erbij. Wie D kiest, haalt "UNIQUE constraint failed" erbij.
Heeft minder dan 80% het goed, dan zet ik de drie meldingen naast elkaar op het bord: NOT NULL, FOREIGN KEY, UNIQUE, en bij elk de regel.
-->

---

# Wij doen klassen, jij doet leden

1. Start `bouw.py`, typ `nieuw`
2. Wij: `klassen` met NOT NULL
3. Jij: `leden` met REFERENCES
4. Voeg rijen toe, eerst de klassen

Dit is opdracht 2 en 3 op je werkblad.

<!--
BEGELEIDE INOEFENING (0:29 tot 0:37). Werkblad opdracht 2 (klassen, samen) en 3 (leden, alleen). Computers aan.
Regel 1 (2 minuten): de klas start bouw.py, in de versie van deze les. `nieuw` gooit de H1.5-database weg.
Regel 2 (wij doen, 3 minuten): ik typ en zeg hardop mee wat ik typ: CREATE TABLE klassen (klas TEXT NOT NULL PRIMARY KEY, mentor TEXT NOT NULL); En twee INSERTs: 4H Jansen en 4V De Wit. Daarna `tabellen`. Dan opdracht 2c en 2d: de klas voorspelt de melding op een wisbordje, ik typ hem, en de klas past de opdracht van 2c aan zodat hij wel lukt (2e).
Regel 3 (jij doet, 3 minuten): leden met lid_id (sleutel), naam (NOT NULL), klas (NOT NULL, REFERENCES klassen). Daarna typen ze de drie rijen van het werkblad over (Sam 4H, Noor 4V, Daan 4H). Alle drie lukken. Daarna proberen ze de twee foute rijen (opdracht 3c en 3d), zodat ze de weigering lezen.
@rijen.sql typen ze nog niet. Dat bestand is voor opdracht 5, wanneer alle tabellen er zijn.
Is minder dan 80% van de leerlingen na 3 minuten bij `leden`? Dan laat ik regel 3 met de klas afmaken en kort ik het zelfstandig werken in.
-->

---

# Nu jij: bouw de rest van de bieb

- Havo: 4, 5a en 5b
- Vwo: 4, 5a, 5b, 6a en 6b
- Eerste twee minuten zonder hulp
- Vast? Lees de melding, dan je buur

Klaar? Doe 5c en 5d, dan 7.

Thuis havo: 5c, 5d en 7. Thuis vwo: 5c, 5d, 6c tot en met 6f en 7.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als bij de begeleide inoefening de meeste leerlingen `leden` hebben. Lukt dat niet, dan gaan we eerst samen verder.
Ik zeg wat op de slide staat: de route, de eerste twee minuten zonder hulp, de timer, hulp (eerst de melding lezen, dan de buur, dan ik) en klaar (eerst 5c en 5d, dan 7, want 7 begint met `nieuw`).
Wie bij controle 1 tot 4 een fout antwoord had, werkt eerst met mij aan opdracht 4a.
Tijd: havo opdracht 4 (boeken en uitleningen, 2 CREATE TABLEs) in 5 minuten, opdracht 5 (@rijen.sql en testen) in 4. Vwo opdracht 4 in 4, 5 in 3, 6a en 6b (TEXT PRIMARY KEY) in 2; de rest van opdracht 6 is huiswerk.
Ik loop eerst langs de leerlingen die bij controle 1 tot 4 een fout antwoord hadden en vraag "Hoe controleer je dat de regel werkt?" of "Wat is je volgende stap?".
Huiswerk: havo opdracht 5c, 5d en 7, vwo opdracht 5c, 5d, 6c tot en met 6f en 7.
-->

---

# Wat neem je mee uit deze les?

1. Schrijf `CREATE TABLE` voor kaartjes, met regels
2. In welke volgorde vul je de drie tabellen?
3. Wat snap je nog niet helemaal?

`kaartjes(kaart, bezoeker, concert)`, `bezoekers(bezoeker, adres)`, `concerten(concert, datum)`

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Vraag 1 (doel 1): CREATE TABLE kaartjes (kaart INTEGER PRIMARY KEY, bezoeker TEXT NOT NULL REFERENCES bezoekers(bezoeker), concert TEXT NOT NULL REFERENCES concerten(concert)); Het is ook goed zonder NOT NULL, als de REFERENCES goed staan.
Vraag 2 (doel 3, en doel 2): eerst concerten en bezoekers (in elke volgorde), dan kaartjes. Een kaartje wijst naar beide.
Doel 2 is bij controle 3 en 4 gecontroleerd; doel 3 ook in opdracht 5 van het werkblad.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 2 goed, dan schrijf ik aan het begin van de volgende les vóór de ophaalvraag de drie tabellen met pijlen op het bord en vraag ik de klas in welke volgorde je ze vult.
-->

---
layout: end
---

# Is een tabel altijd het beste?

Volgende les: databases zonder tabellen

<!--
AFSLUITING (0:49 tot 0:50). Met H1.6 is het relationele model af: model, tabellen, normaliseren, bouwen, bewaken. In H2.1 komen documenten en grafen: een andere manier om gegevens te bewaren.
-->
