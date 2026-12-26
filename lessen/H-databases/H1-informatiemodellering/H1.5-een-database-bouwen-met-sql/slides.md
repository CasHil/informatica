---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H1.5 Een database bouwen met SQL"
info: Informatica havo/vwo, keuzethema H Databases, subdomein H1 Informatiemodellering.
layout: cover
---

# Een database bouwen met SQL

Je model staat op papier. Wat zeg je tegen de computer?

<!--
Les H1.5. Vorige les: H1.4 (dubbele gegevens voorkomen). Volgende les: H1.6 (regels bewaken: sleutels en beperkingen).
Ik leg klaar: computers met Python (bijvoorbeeld Thonny) en per leerling de bestanden bouw.py, leden_rest.sql, boeken_rest.sql en uitleningen_rijen.sql in één map. Werkblad H1.5, wisbordjes, exit-tickets.
Ik test bouw.py van tevoren op één computer: `python3 bouw.py` moet "Typ SQL" tonen. Staat er al een bieb.db in de map, dan kunnen leerlingen `nieuw` typen.
-->

---
clicks: 1
---

# Wat doet de regel na ON?

```sql
SELECT leerlingen.voornaam, cijfers.cijfer
FROM cijfers
JOIN leerlingen
  ON cijfers.leerling_id = leerlingen.leerling_id;
```

<Keuze :opties="['Kiest de kolommen die je ziet', 'Zegt welke rij bij welke rij hoort', 'Sorteert het resultaat', 'Telt de rijen']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C5.4: JOIN en ON. Vandaag bouwen we de tabellen waar die JOIN straks op werkt.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. ON zegt welke rij bij welke rij hoort, via de verwijzing en de primaire sleutel.
Wie A kiest, verwart ON met SELECT. Wie C kiest, verwart het met ORDER BY. Wie D kiest, verwart het met COUNT(*).
Tweede vraag mondeling, uit C5.1: "Wat is een primaire sleutel?" (een kolom die voor elke rij anders is). Ik heb dat straks nodig bij PRIMARY KEY. Weet iemand het niet, dan kent die leerling het begrip nog niet. Ik laat dan de tabel van slide 3 zien en vraag welke kolom nooit twee keer hetzelfde heeft.
Daarna zeg ik: "In C5 stonden de tabellen er al. Vandaag bouwen jullie ze zelf, met de tabellen die jullie in H1.4 hebben bedacht."
-->

---

# Een lege computer. Wat zeg je?

| lid_id | naam | klas |
| --- | --- | --- |
| 1 | Sam | 4H |
| 2 | Noor | 4V |
| 3 | Daan | 4H |

Wat moet de computer doen om deze tabel te maken? Schrijf op een blaadje, één stap per regel.

<!--
ONTDEKKEN (0:03 tot 0:07). In tweetallen, twee minuten schrijven op een blaadje. Het werkblad deel ik pas na slide 5 uit, want daar staat de SQL al op. De computer weet niets: geen tabel, geen kolommen.
Ik zeg: "Jullie schrijven stappen op, in gewone woorden. Eén regel per stap. Wat moet de computer eerst weten?"
Ik loop rond en noem nog niets over CREATE of INSERT. Vragen die helpen: "Weet de computer al dat er een tabel leden is?" "Weet hij dat naam tekst is en lid_id een getal?"
Ik laat twee tweetallen voorlezen. Bijna altijd staat er: eerst de tabel met zijn kolommen, dan de rijen. Noemt iemand "kolomtypes", dan noteer ik dat.
-->

---
clicks: 3
---

# Wat staat er na elke regel in de database?

<script setup lang="ts">
import { ontdek } from './components/sql.json'
</script>

<SqlSpoor :stappen="ontdek" />

<!--
ONTDEKKEN (0:07 tot 0:10). De klas voorspelt eerst: "Straks klik ik op de eerste regel. Wat staat er dan rechts? Een tabel met rijen? Een lege tabel? Niets?" Voor elke mogelijkheid steken de leerlingen een hand op.
De klas let op wat er rechts verandert bij elke regel (is er een tabel, staan er rijen in?). Een leerling legt uit waarom de tabel na klik 1 er wel is, maar leeg.
Klik 1: CREATE TABLE. De tabel bestaat, de kolommen en hun types staan er (klein onder de naam), maar er staat geen rij in. Ik vraag: "Wat weet de computer nu?" De vorm van de tabel.
Klik 2: de eerste rij erbij. Klik 3: de tweede.
Ik vraag: "Hoe verhoudt dit zich tot jullie stappen?" Waarschijnlijk: eerst de tabel, dan de rijen. Dat klopt.
De tweede ontdekking zeg ik hardop: "De computer wil van elke kolom weten welke soort waarde erin komt. TEXT voor tekst, INTEGER voor hele getallen."
-->

---
layout: statement
build: words
---

# Eerst de <Marker>structuur</Marker>, dan de gegevens

<!--
ONTDEKKEN (0:10). Dit hadden de leerlingen zelf al opgeschreven. Eén opdracht zet de structuur (kolommen met type), een andere opdracht zet gegevens (rijen).
Ik zeg: "Vandaag leren jullie beide opdrachten."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een tabel maken met CREATE TABLE
- Rijen toevoegen en foutmeldingen lezen
- Controleren dat alle tien rijen terugkomen

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na de ontdekking.
Waarom dit ertoe doet: een model op papier is nog geen database. Met SQL maak je er een die vragen kan beantwoorden. Het is ook de controle op wat je in H1.4 hebt bedacht: komt dezelfde informatie uit je tabellen terug?
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij de controlemomenten en het exit-ticket op terug.
Doel 1 controleren we bij controle 1, doel 2 bij controle 2 en 3, doel 3 bij controle 4 en in het exit-ticket.
-->

---
clicks: 3
---

# CREATE TABLE maakt de structuur

```sql {1|2|3-4|all}
CREATE TABLE leden (
  lid_id INTEGER PRIMARY KEY,
  naam TEXT,
  klas TEXT
);
```

| type | voor |
| --- | --- |
| INTEGER | hele getallen |
| TEXT | tekst, ook een datum |
| REAL | kommagetallen |

<!--
UITLEG stap 1 (0:11 tot 0:14). Eén nieuw idee: CREATE TABLE met kolommen en types. Ik loop met de klikken door de regels.
Klik 0, regel 1: "De tabel heet leden." Klik 1, regel 2: "Eerst de naam van de kolom, dan het type. lid_id is een heel getal. PRIMARY KEY: de kolom die voor elke rij anders is, die kennen jullie uit C5.1." Klik 2, regel 3 en 4: "Hetzelfde patroon: naam, dan type. Tussen de kolommen een komma, na de laatste niet." Klik 3: alles.
Types: een datum bewaren we als TEXT, in de vorm 2026-09-07 (zoals in C5.1: dan sorteert het goed). REAL is voor kommagetallen: een prijs 9.5.
Wat PRIMARY KEY precies afdwingt en REFERENCES voor een verwijzing komen niet aan bod. Dat is H1.6. Een kolom die naar een andere tabel wijst, schrijf je nu als gewone INTEGER.
Hoofdletters maken voor SQL niet uit, maar wij schrijven de woorden van SQL met hoofdletters en onze eigen namen met kleine letters.
-->

---
clicks: 1
---

# Welke opdracht maakt de tabel klassen?

<Keuze :opties="['CREATE TABLE klassen (klas TEXT PRIMARY KEY mentor TEXT);', 'CREATE klassen (klas TEXT PRIMARY KEY, mentor TEXT);', 'CREATE TABLE klassen (klas TEXT PRIMARY KEY, mentor TEXT);', 'CREATE TABLE klassen (klas PRIMARY KEY TEXT, mentor TEXT);']" :goed="2" />

<!--
CONTROLE 1 (0:14 tot 0:15). Doel 1. Kolommen: klas (tekst, sleutel) en mentor (tekst). De klas houdt de wisbordjes tegelijk omhoog. Daarna klik ik.
Goed: C.
Wie A kiest, vergeet de komma tussen de kolommen. Wie B kiest, vergeet het woord TABLE. Wie D kiest, zet het type vóór de naam van de kolom. Het moet eerst de naam zijn en dan het type (PRIMARY KEY volgt het type).
Heeft minder dan 80% het goed, dan ga ik terug naar slide 7, regel 2 en 3: "Naam, type. Naam, type." De klas zegt het hardop mee.
Controle 1b, mondeling: "Is PRIMARY KEY een type, ja of nee? En TEXT?" Goed: nee, en ja. Het type zegt welke soort waarde in de kolom komt. Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
-->

---
clicks: 2
---

# INSERT INTO zet gegevens in de tabel

```sql {1|2|all}
INSERT INTO leden (lid_id, naam, klas)
VALUES (1, 'Sam', '4H');
```

- Tekst staat tussen enkele aanhalingstekens
- Getallen staan er zonder
- Voor elke kolom één waarde, in dezelfde volgorde

<!--
UITLEG stap 2 (0:15 tot 0:18). Eén nieuw idee: INSERT INTO met een lijst kolommen en een lijst waarden. Eén opdracht is één rij.
Klik 0, regel 1: "In welke tabel, en welke kolommen vul ik?" Klik 1, regel 2: "De waarden, in dezelfde volgorde: lid_id is 1, naam is 'Sam', klas is '4H'." Klik 2: alles.
Ik zeg: "Tel het aantal kolommen op regel 1 en het aantal waarden op regel 2. Die moeten gelijk zijn."
Tekst met enkele aanhalingstekens: in C5.2 zagen jullie dat al bij WHERE klas = '4H'. Het getal 1 staat zonder.
Komt hier niet bij: meer rijen in één INSERT, UPDATE en DELETE (vwo-opdracht 6 laat UPDATE zien).
-->

---
clicks: 1
---

# Welke INSERT klopt voor boeken?

De tabel is boeken(boek_id, titel, schrijver).

<Keuze :opties="['INSERT INTO boeken (boek_id, titel, schrijver) VALUES (1, De Gouden Kaart, Mila Vos);', 'INSERT INTO boeken (boek_id, titel, schrijver) VALUES (1, \'De Gouden Kaart\', \'Mila Vos\');', 'INSERT INTO boeken (boek_id, titel, schrijver) VALUES (1, \'De Gouden Kaart\');', 'INSERT boeken (boek_id, titel, schrijver) VALUES (1, \'De Gouden Kaart\', \'Mila Vos\');']" :goed="1" />

<!--
CONTROLE 2 (0:18 tot 0:19). Doel 2. De klas gebruikt de wisbordjes. Daarna klik ik.
Goed: B.
Wie A kiest, vergeet de aanhalingstekens om tekst. Wie C kiest, geeft twee waarden voor drie kolommen. Wie D kiest, vergeet het woord INTO.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 9 en doen we de twee tellingen: "Drie kolommen, dus drie waarden."
Controle 2b, mondeling: "Welke is een SQL-opdracht en welke een zoekopdracht: INSERT INTO leden of SELECT * FROM leden?" Goed: INSERT is een SQL-opdracht, SELECT een zoekopdracht. Een SQL-opdracht zet iets in de database, een zoekopdracht vraagt er iets uit.
-->

---
clicks: 4
---

# De computer zegt wat er mis is

<script setup lang="ts">
import { fouten } from './components/sql.json'
</script>

<SqlSpoor :stappen="fouten" />

<!--
UITLEG stap 3 (0:19 tot 0:21). Eén nieuw idee: een foutmelding vertelt wat ontbreekt of niet klopt. Bij elke klik voorspelt de klas eerst: "Gaat dit goed? Wat meldt de computer?" De klas let op welk woord in de melding de oorzaak noemt (table, values). Een leerling legt uit waarom de melding bij klik 3 over waarden gaat.
Klik 1: INSERT in leden, maar leden bestaat niet. Melding: no such table: leden. "Die tabel is er niet, of ik heb een andere naam getypt." Klik 2: CREATE TABLE leden: nu bestaat hij.
Klik 3: INSERT met twee waarden voor drie kolommen. Melding: 2 values for 3 columns. "Tel de kolommen en de waarden." Klik 4: nu klopt het en de rij staat erin.
Een INSERT zonder lijst kolommen geeft bij dezelfde fout een andere tekst (table leden has 3 columns but 2 values were supplied). De oorzaak is gelijk.
Ik zeg erbij dat je de melding altijd van voren naar achteren leest: welke tabel, welke kolom?
-->

---
clicks: 1
---

# Wat betekent no such table: boeken?

<Keuze :opties="['Een kolom heet anders', 'Je gaf te weinig waarden', 'Een waarde mist aanhalingstekens', 'De tabel boeken bestaat nog niet, of heet anders']" :goed="3" />

<!--
CONTROLE 3 (0:21 tot 0:22). Doel 2 (de INSERT lezen en herstellen). De klas gebruikt de wisbordjes. Daarna klik ik.
Goed: D. Ontbreekt de tabel, dan maak je eerst de tabel met CREATE TABLE, of je verbetert de naam.
Wie A kiest, leest "table" niet: een kolom zou "no such column" melden. Wie B kiest, haalt de melding "2 values for 3 columns" erbij. Wie C kiest, vergeet dat tekst zonder aanhalingstekens als kolomnaam wordt gelezen ("no such column").
Heeft minder dan 80% het goed, dan ga ik terug naar slide 11, klik 1 en 3, en laat ik de klas het verschil zeggen: "table" of "columns" in de melding.
-->

---
clicks: 4
---

# Ik doe voor: de tabel boeken

<script setup lang="ts">
import { voordoen } from './components/sql.json'
</script>

<SqlSpoor :stappen="voordoen" />

<!--
VOORDOEN (0:22 tot 0:26). Ik denk hardop, met één stap per klik. Ik loop de code regel voor regel na en noem de waarden hardop. Haken leerlingen af, dan ga ik terug naar de tabel op papier uit H1.4: boeken(boek_id, titel, schrijver).
Klik 1: "Eerst de structuur. De tabel heet boeken. Kolom 1: boek_id, een heel getal, en de sleutel. Kolom 2: titel, tekst. Kolom 3: schrijver, tekst. Komma's tussen de kolommen, geen komma na de laatste. Puntkomma aan het eind."
Klik 2: "Nu een rij. Drie kolommen, dus drie waarden. 1 zonder aanhalingstekens. De titel is tekst, dus met enkele aanhalingstekens. De schrijver ook."
Klik 3: "Nog een rij. Ik tel weer: drie kolommen, drie waarden."
Klik 4: "Nu controleer ik: SELECT * FROM boeken. Twee rijen, zoals ik wilde." (De uitkomst staat onder de code.)
Ik zeg: "Ik controleer na elke tabel. Dan weet ik zeker dat de structuur klopt voordat ik doorga."
-->

---
clicks: 2
---

# Komt de uitleenlijst terug?

<script setup lang="ts">
import { check } from './components/sql.json'
</script>

<SqlSpoor :stappen="check" een />

<!--
UITLEG stap 4 (0:26 tot 0:28). Eén nieuw idee: de controle uit H1.4, nu met SQL. Je koppelt vier tabellen met JOIN en kijkt of de oorspronkelijke lijst terugkomt.
Verbinding: dezelfde controle als in H1.4, nu met SQL, en dezelfde JOIN als in C5.4.
Klik 0: leeg (de database met vier tabellen staat er, niet getoond). "In H1.4 vroegen jullie: kan ik bestelling 3 nog helemaal teruglezen? Nu doen we dat voor alle 10 uitleningen tegelijk."
Klik 1: de zoekopdracht. De leerlingen schrijven hem niet zelf: het is een keten van JOINs zoals in C5.4, met één JOIN erbij. Ik lees hem voor: "van uitleningen, via lid_id naar leden, via klas naar klassen, via boek_id naar boeken."
Klik 2: de uitkomst. "Tien rijen. Vergelijk met de lijst van H1.4: elke rij klopt." Ik wijs op Tim Ouwens bij nr 4 en op de mentor: Jansen, De Wit.
Zelf zo'n zoekopdracht met vier tabellen bedenken hoort er niet bij (hij staat op het werkblad).
-->

---
clicks: 1
---

# De uitkomst heeft 9 rijen in plaats van 10

Wat is waarschijnlijk mis?

<Keuze :opties="['Er staat een rij te veel in leden', 'Een uitlening wijst naar een lid of boek dat niet bestaat', 'De zoekopdracht is te lang', 'SQLite laat altijd één rij weg']" :goed="1" />

<!--
CONTROLE 4 (0:28 tot 0:29). Doel 3. De klas gebruikt de wisbordjes. Daarna klik ik.
Goed: B. Een JOIN houdt alleen rijen over die een partner hebben (C5.4). Een uitlening met lid_id 9 verdwijnt, als er geen lid 9 is. Dat zie je dus pas als je telt.
Wie A kiest: een rij te veel in leden zou het aantal niet verkleinen. Wie C kiest, denkt dat de lengte iets doet. Wie D gelooft in toeval.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 14 en lezen we de JOIN-regel: "alleen rijen met een partner."
Daarna zeg ik: "Vandaag controleren we dit met de zoekopdracht. In H1.6 zorgen we dat de database zo'n rij niet eens accepteert."
-->

---

# Wij doen klassen, jij doet leden

1. Start `bouw.py`, typ `nieuw`
2. Wij: `CREATE TABLE klassen` en twee rijen
3. Jij: `CREATE TABLE leden`, twee rijen
4. Typ `@leden_rest.sql` en dan `tabellen`

Dit is opdracht 2 en 3 op je werkblad.

<!--
BEGELEIDE INOEFENING (0:29 tot 0:37). Werkblad opdracht 2 (klassen, samen, met een foute opdracht die ze herstellen) en 3 (leden, alleen). Computers aan.
Regel 1 (2 minuten): bouw.py openen en starten. Wie al een bieb.db heeft, typt `nieuw`. Ik loop rond bij wie niet start.
Regel 2 (wij doen, 3 minuten): ik typ op het scherm en zeg hardop mee, de klas typt: CREATE TABLE klassen (klas TEXT PRIMARY KEY, mentor TEXT); Dan typ ik de foute opdracht INSERT INTO klassen VALUES ('4H', Jansen); nadat de klas op een wisbordje heeft voorspeld wat de computer meldt (no such column: Jansen). De klas herstelt hem en typt dan INSERT INTO klassen (klas, mentor) VALUES ('4H', 'Jansen'); en ('4V', 'De Wit'). Daarna `tabellen`: de klas ziet "klassen(klas TEXT (sleutel), mentor TEXT) 2 rijen".
Regel 3 (jij doet, 3 minuten): zelf CREATE TABLE leden en de rijen van Sam en Noor (lid_id 1 en 2). Gegevens staan op het werkblad. Krijgt iemand fouten, dan leest die de melding (slide 11).
Regel 4: `@leden_rest.sql` voegt de andere drie leden toe. `tabellen` toont: leden met 5 rijen. Ter controle steekt de hand op wie 5 rijen heeft.
Is minder dan 80% van de leerlingen na 3 minuten bij regel 4? Dan laat ik regel 3 met de klas afmaken en kort ik het zelfstandig werken in.
-->

---

# Nu jij: bouw de rest van de bieb

- Havo: 4 en 5a tot en met 5d
- Vwo: 4, 5a tot en met 5d en 6a
- Eerste twee minuten zonder hulp
- Vast? Lees de melding, dan je buur

Klaar? Opdracht 7.

Thuis havo: 5e tot en met 5g en 7a. Thuis vwo: 5e tot en met 5g, 6b, 6c en 7.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als bij de begeleide inoefening de meeste leerlingen 5 leden hebben. Lukt dat niet, dan gaan we eerst samen verder.
Ik zeg wat op de slide staat: de route, de eerste twee minuten zonder hulp, de timer, hulp (eerst de melding lezen, dan de buur, dan ik) en klaar (opdracht 7).
Wie bij controle 1 tot 4 een fout antwoord had, werkt eerst met mij aan opdracht 4.
Tijd: havo opdracht 4 (boeken: CREATE, twee rijen, het bestand) in 4 minuten, opdracht 5 (uitleningen en de controle met JOIN) in 5 minuten. Vwo opdracht 4 in 3, 5 in 3, 6a (UPDATE) in 3.
Ik loop eerst langs de leerlingen die bij controle 1 tot 4 een fout antwoord hadden en vraag "Hoe controleer je dat de tabel klopt?" of "Wat is je volgende stap?".
Huiswerk: havo opdracht 5e tot en met 5g en 7a, vwo opdracht 5e tot en met 5g, 6b, 6c en 7.
-->

---

# Wat neem je mee uit deze les?

1. Schrijf de opdracht die `concerten(concert, datum)` maakt
2. Schrijf de opdracht die de rij Zomerfestival, 2026-07-04 toevoegt
3. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Vraag 1 (doel 1): CREATE TABLE concerten (concert TEXT PRIMARY KEY, datum TEXT); Het is ook goed zonder PRIMARY KEY, als de komma en het type kloppen.
Vraag 2 (doel 2): INSERT INTO concerten (concert, datum) VALUES ('Zomerfestival', '2026-07-04'); De datum met aanhalingstekens.
Doel 3 (controleren) is in de les gecontroleerd bij controle 4 en in opdracht 5 van het werkblad.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 1 of 2 goed, dan schrijf ik aan het begin van de volgende les vóór de ophaalvraag één CREATE TABLE op het bord en zegt de klas "naam, type" mee.
-->

---
layout: end
---

# Wat als de database een foute rij weigert?

Volgende les: sleutels en regels

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op H1.6. Vandaag accepteerde de database elke rij die de opdracht goed schreef, ook een uitlening van lid 9, dat niet bestaat. Volgende les leren jullie de database regels mee te geven, zodat hij zo'n rij weigert.
-->
