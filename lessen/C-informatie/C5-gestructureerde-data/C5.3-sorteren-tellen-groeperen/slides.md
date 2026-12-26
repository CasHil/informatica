---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C5.3 SQL: sorteren, tellen en groeperen"
info: Informatica havo/vwo, domein C Informatie, subdomein C5 Gestructureerde data.
layout: cover
---

# SQL: sorteren, tellen en groeperen

Hoeveel cijfers heeft elk vak?

<!--
Les C5.3. Vorige les: C5.2 (SELECT en WHERE). Volgende les: C5.4 (JOIN).
Klaarleggen: wisbordjes en stiften, werkblad C5.3 (één per leerling, met de drie tabellen erop), exit-tickets.
Computers: de leerlingen starten ze pas bij het zelfstandig werken (slide 16). Zet `vraag.py` en `schooldb.sql` vooraf in één map die de leerlingen kunnen openen, en test dat op een schoolcomputer.
-->

---
clicks: 1
---

# Welke cijfer_id's geeft deze zoekopdracht?

```sql
SELECT cijfer_id FROM cijfers
WHERE leerling_id = 7 AND cijfer < 5.5;
```

<Keuze :opties="['17 en 24', '17, 18 en 24', 'Alleen 17', 'Alleen 24']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C5.2: WHERE met een vergelijking en AND. Tabel cijfers staat op het werkblad.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Daarna klik ik pas.
Goed: A. Leerling 7 heeft cijfer 17 (4.0), 18 (6.0) en 24 (5.0). Onder 5.5 zijn 17 en 24.
Wie B kiest, leest alleen de eerste voorwaarde. Wie C of D kiest, ziet één rij over het hoofd: de leerling kijkt de tabel niet helemaal door.
Mondelinge traceervraag uit D1.16 (een eerdere unit): "`d = {"Sam": 2}`. Wat is `"Noor" in d`, en wat doe je om Noor toe te voegen met de waarde 1?" Eerst False, dan `d["Noor"] = 1`. Dat heb ik straks nodig bij opdracht 7 (tellen met een dictionary). Wacht minstens drie seconden en kies de leerling met een naamstokje. Zegt iemand True, dan loop ik de dictionary sleutel voor sleutel na en noem ik de waarden hardop.
Zeg erna: "Je kreeg rijen terug. Vandaag laten we de database sorteren en tellen."
-->

---
layout: statement
---

# Hoeveel cijfers heeft elk vak?

Tel in tweetallen, op je werkblad. Bedenk een slimme manier.

<!--
ONTDEKKEN (0:03 tot 0:06). Werkblad opdracht 1: de tabel cijfers staat op het werkblad (24 rijen, kolom vak_id). Vier vakken: 1, 2, 3 en 4.
In tweetallen 2,5 minuten: tel per vak_id hoeveel cijfers er zijn. Noteer het antwoord en hoe je het deed. Ik zeg nog niets over groeperen.
Loop rond en kijk hoe ze tellen: streepjes per vak? Stapeltjes? Alles onder elkaar zetten? Zoek twee leerlingen met een verschillende aanpak voor slide 4.
Goed: vak 1: 10, vak 2: 6, vak 3: 8, vak 4: 0 (Biologie heeft nog geen cijfers). Samen 24.
-->

---
clicks: 3
---

# Hoe telt de computer dit?

<script setup lang="ts">
import { cijfers } from './schooldata'
const gesorteerd = [0, 3, 6, 9, 11, 14, 18, 19, 20, 21, 1, 4, 7, 12, 15, 16, 2, 5, 8, 10, 13, 17, 22, 23]
const stappen = [
  {},
  { volgorde: gesorteerd, zeg: 'Gesorteerd op vak_id: dezelfde nummers staan bij elkaar.' },
  { volgorde: gesorteerd, groep: 'vak_id', zeg: 'Elke stapel heeft een kleur. Je ziet hoe groot elke stapel is.' },
  { volgorde: gesorteerd, groep: 'vak_id', uit: { kolommen: ['vak_id', 'aantal'], rijen: [[1, 10], [2, 6], [3, 8]] }, zeg: 'Eén regel per stapel, met het aantal.' },
]
</script>

<TabelSpoor :tabel="cijfers" :toon="['cijfer_id', 'vak_id', 'cijfer']" :blokken="3" :stappen="stappen" />

<!--
ONTDEKKEN (0:06 tot 0:09). Eerst voorspellen, dan kijken. Vraag: "Wat zou jij met deze 24 rijen doen om te tellen?" Laat de twee aanpakken horen (stapeltjes of sorteren).
Klik 1: de rijen schuiven: gesorteerd op vak_id. Klik 2: elke stapel een kleur. Tel het aantal rijen per kleur: 10, 6 en 8. Klik 3: het antwoord, één regel per stapel.
Vraag: "Wat is het verschil tussen klik 2 en klik 3?" Klik 2: alle rijen nog zichtbaar. Klik 3: nog maar één regel per vak.
Vraag: "Waar is vak 4?" Er zijn geen cijfers voor vak 4, dus er is geen stapel. Dit komt straks terug.
De klas let op welke rijen bij elkaar komen te staan. Een leerling verklaart het verschil tussen klik 2 en klik 3.
Je ziet maar drie kolommen van de tabel (leerling_id en datum vallen weg om ruimte te maken).
-->

---
layout: statement
build: lines
---

# Eerst bij elkaar zetten, dan per stapel tellen

<!--
ONTDEKKEN (0:09). De ontdekking in één zin, gezegd door een leerling: sorteren zet gelijke waarden bij elkaar, en tellen per stapel geeft één regel per stapel.
Zeg: "Dat kan de database voor ons doen. Drie nieuwe stukken van de zoekopdracht: sorteren, tellen, groeperen."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Sorteren met ORDER BY en de volgorde voorspellen
- De rijen tellen met COUNT(*)
- Per groep tellen met GROUP BY

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na de ontdekking.
Waarom dit ertoe doet: bijna elke vraag in een bedrijf is een hoeveel-vraag: hoeveel bestellingen, hoeveel bezoekers, welke het meest. Dat is sorteren, tellen en groeperen.
Per doel een werkwoord en hoe je het laat zien: sorteren door de zoekopdracht te schrijven en de bovenste rij te noemen, tellen door het getal en het aantal resultaatrijen te noemen, groeperen door te zeggen hoeveel resultaatrijen er komen.
Doel 1 wordt gecontroleerd bij controle 1 en 4. Doel 2 bij controle 2 en in het exit-ticket. Doel 3 bij controle 3 en in het exit-ticket.
-->

---
clicks: 3
---

# ORDER BY zet de rijen in volgorde

<script setup lang="ts">
import { leerlingen } from './schooldata'
const kort = ['SELECT *', 'FROM leerlingen']
const stappen = [
  { sql: kort },
  { sql: [...kort, 'ORDER BY voornaam'], regel: [2], volgorde: [2, 7, 5, 4, 1, 6, 0, 3], zeg: 'Oplopend is de standaard: van A tot Z.' },
  { sql: [...kort, 'ORDER BY voornaam DESC'], regel: [2], volgorde: [3, 0, 6, 1, 4, 5, 7, 2], zeg: 'DESC betekent aflopend: van Z tot A.' },
  { sql: [...kort, 'ORDER BY klas'], regel: [2], volgorde: [0, 2, 4, 6, 1, 3, 5, 7], zeg: 'Bij gelijke waarden kiest de database zelf de volgorde.' },
]
</script>

<TabelSpoor :tabel="leerlingen" :stappen="stappen" />

<!--
UITLEG stap 1 (0:11 tot 0:14). Eén nieuw idee: ORDER BY sorteert het resultaat op een kolom.
Voorspel bij elke klik eerst: "Wie staat bovenaan?" Klik 1: ORDER BY voornaam: Daan bovenaan, Yara onderaan. Klik 2: DESC: omgekeerd. ASC (oplopend) is de standaard en hoeft er niet bij.
Klik 3: ORDER BY klas. Vier leerlingen hebben 4H. Zeg: "De database belooft niet wie van die vier bovenaan staat." Wie een vaste volgorde wil, geeft een tweede kolom (vwo, opdracht 6).
ORDER BY staat altijd aan het eind van de zoekopdracht, na WHERE. Getallen sorteer je op waarde (4.5 komt voor 10), tekst in alfabetische volgorde.
De klas let op wie bovenaan staat. Een leerling verklaart waarom Daan bovenaan staat en wat DESC verandert.
Niet erbij: sorteren op twee kolommen (alleen vwo), LIMIT.
-->

---
clicks: 1
---

# Welk cijfer staat bovenaan?

```sql
SELECT cijfer FROM cijfers
WHERE vak_id = 2
ORDER BY cijfer;
```

<Keuze :opties="['9.0', '7.0', '8.0', '4.0']" :goed="3" />

<!--
CONTROLE 1 (0:14 tot 0:16). Doel 1. Tabel cijfers op het werkblad: de cijfers van vak 2 zijn 7.0, 9.0, 6.0, 5.5, 8.0 en 4.0. Wisbordjes, tegelijk omhoog.
Goed: D (4.0). Zonder DESC is de volgorde oplopend, dus het laagste cijfer staat bovenaan.
Wie A kiest, denkt dat de standaard aflopend is (hoogste eerst). Wie B kiest, ziet geen sortering: de leerling neemt het eerste cijfer uit de tabel (7.0). Wie C kiest, pakt een cijfer uit het midden van de rij.
Heeft minder dan 80% het goed, laat dan slide 7 klik 1 en 2 nog eens zien en laat de leerlingen de zes cijfers zelf op volgorde schrijven.
CONTROLE 1b op het wisbordje: "Haalt ORDER BY rijen uit het resultaat, ja of nee?" Goed: nee, ORDER BY zet alleen in een volgorde en WHERE kiest de rijen. Wie ja zegt, verwart sorteren met filteren.
-->

---
clicks: 3
---

# COUNT(*) telt de rijen

<script setup lang="ts">
import { cijfers } from './schooldata'
const alle = Array.from({ length: 24 }, (_, i) => i)
const onv = [6, 11, 16, 23]
const stappen = [
  { sql: ['SELECT COUNT(*)', 'FROM cijfers'] },
  { sql: ['SELECT COUNT(*)', 'FROM cijfers'], regel: [0], rij: alle, uit: { kolommen: ['COUNT(*)'], rijen: [[24]] }, zeg: 'COUNT(*) telt de rijen. Het resultaat is één rij met één getal.' },
  { sql: ['SELECT COUNT(*)', 'FROM cijfers', 'WHERE cijfer < 5.5'], regel: [0, 2], rij: onv, uit: { kolommen: ['COUNT(*)'], rijen: [[4]] }, zeg: 'Eerst kiest WHERE de rijen. COUNT(*) telt er daarna 4.' },
  { sql: ['SELECT COUNT(*) AS onvoldoendes', 'FROM cijfers', 'WHERE cijfer < 5.5'], regel: [0], rij: onv, uit: { kolommen: ['onvoldoendes'], rijen: [[4]] }, zeg: 'AS geeft de kolom een eigen naam.' },
]
</script>

<TabelSpoor :tabel="cijfers" :toon="['cijfer_id', 'vak_id', 'cijfer']" :blokken="3" :stappen="stappen" />

<!--
UITLEG stap 2 (0:16 tot 0:18). Eén nieuw idee: COUNT(*) vervangt de rijen door één getal: het aantal.
Voorspel eerst bij klik 1: "Hoeveel rijen geeft deze zoekopdracht?" Veel leerlingen zeggen 24. Antwoord: één rij, met het getal 24.
Klik 2: WHERE eerst, dan tellen: 4 onvoldoendes. Klik 3: AS onvoldoendes geeft de kolom een naam. Anders heet de kolom COUNT(*). AS is nieuw maar hoort bij COUNT: een naam geven aan wat je telt.
De klas let op het aantal rijen van het resultaat. Een leerling verklaart waarom dat er maar één is.
Het ster-teken in COUNT(*) betekent hier: tel rijen, ongeacht welke kolom.
Niet erbij: AVG, MAX en MIN (alleen vwo, opdracht 6), COUNT(kolom), DISTINCT.
-->

---
clicks: 1
---

# Wat geeft deze zoekopdracht terug?

```sql
SELECT COUNT(*) FROM cijfers
WHERE vak_id = 1;
```

<Keuze :opties="['Tien rijen met cijfers', 'Eén rij met het getal 10', 'Eén rij met het getal 24', 'Eén rij met het getal 1']" :goed="1" />

<!--
CONTROLE 2 (0:18 tot 0:19). Doel 2. Vak 1 heeft 10 cijfers (uit opdracht 1). Wisbordjes, tegelijk omhoog.
Goed: B. WHERE kiest de rijen van vak 1, COUNT(*) telt ze: één rij met het getal 10.
Wie A kiest, ziet COUNT(*) niet als aantal: de leerling verwacht de rijen zelf. Wie C kiest, vergeet WHERE (telt alles). Wie D kiest, verwart het aantal rijen van het resultaat (1) met het getal in die rij.
Heeft minder dan 80% het goed, laat dan slide 9 klik 1 en 2 nog eens zien en vraag: "Hoeveel rijen telt het resultaat zelf?"
-->

---
clicks: 3
---

# GROUP BY maakt één groep per waarde

<script setup lang="ts">
import { cijfers } from './schooldata'
const gesorteerd = [0, 3, 6, 9, 11, 14, 18, 19, 20, 21, 1, 4, 7, 12, 15, 16, 2, 5, 8, 10, 13, 17, 22, 23]
const sql = ['SELECT vak_id, COUNT(*) AS aantal', 'FROM cijfers', 'GROUP BY vak_id']
const stappen = [
  { sql },
  { sql, regel: [2], groep: 'vak_id', zeg: 'GROUP BY: rijen met dezelfde vak_id horen bij één groep.' },
  { sql, regel: [2], groep: 'vak_id', volgorde: gesorteerd, zeg: 'De groepen naast elkaar: zo zie je ze beter.' },
  { sql, regel: [0], groep: 'vak_id', volgorde: gesorteerd, uit: { kolommen: ['vak_id', 'aantal'], rijen: [[1, 10], [2, 6], [3, 8]] }, zeg: 'Eén resultaatrij per groep. Vak 4 heeft geen cijfers: geen groep.' },
]
</script>

<TabelSpoor :tabel="cijfers" :toon="['cijfer_id', 'vak_id', 'cijfer']" :blokken="3" :stappen="stappen" />

<!--
UITLEG stap 3 (0:19 tot 0:22). Eén nieuw idee: GROUP BY maakt van rijen met dezelfde waarde één groep, en COUNT(*) telt per groep. Dit is de ontdekking van slide 4 met de echte zoekopdracht.
Klik 1: de kleuren staan in de tabel verspreid: de computer verplaatst niets, hij onthoudt de groep. Klik 2: naast elkaar, zoals bij het sorteren. Klik 3: het resultaat: een regel per groep.
Vraag: "Hoeveel rijen telt het resultaat? Hoeveel rijen telt de tabel?" 3 tegen 24. Een groep wordt één resultaatrij. De klas let op de kleuren; een leerling verklaart waarom 24 rijen er 3 worden.
Vraag: "Waar is vak 4?" Er zijn geen cijfers voor, dus geen groep. In C5.4 komt dit terug.
Alles wat in SELECT staat, is óf de kolom waarop je groepeert (vak_id), óf een telling (COUNT(*)). Een andere kolom erbij heeft geen betekenis: een groep heeft meer dan één waarde daarvan.
Niet erbij: HAVING (filteren op de telling), groeperen op twee kolommen (alleen als vwo-vraag).
-->

---
clicks: 1
---

# Hoeveel rijen geeft deze zoekopdracht?

```sql
SELECT klas, COUNT(*) AS aantal
FROM leerlingen
GROUP BY klas;
```

<Keuze :opties="['8', '4', '2', '1']" :goed="2" />

<!--
CONTROLE 3 (0:22 tot 0:24). Doel 3. Tabel leerlingen op het werkblad: vier leerlingen in 4H, vier in 4V. Wisbordjes, tegelijk omhoog.
Goed: C (2): één rij per klas: 4H met 4 en 4V met 4.
Wie A kiest, denkt dat GROUP BY alle rijen laat staan (8). Wie B kiest, neemt het aantal per groep voor het aantal rijen. Wie D kiest, ziet de telling als totaal.
Heeft minder dan 80% het goed, laat dan slide 11 klik 3 nog eens zien en laat per klas de leerlingen noemen die in de groep zitten.
CONTROLE 3b op het wisbordje: "Komt bij GROUP BY vak_id ook vak 4 voor, dat geen cijfers heeft, ja of nee?" Goed: nee, zonder rijen is er geen groep. Wie ja zegt, denkt dat elke waarde een groep krijgt.
-->

---
clicks: 5
---

# Hardop: hoeveel cijfers heeft elk vak?

<script setup lang="ts">
import { cijfers } from './schooldata'
const gesorteerd = [0, 3, 6, 9, 11, 14, 18, 19, 20, 21, 1, 4, 7, 12, 15, 16, 2, 5, 8, 10, 13, 17, 22, 23]
const s3 = ['SELECT vak_id, COUNT(*) AS aantal', 'FROM cijfers', 'GROUP BY vak_id']
const s4 = [...s3, 'ORDER BY aantal DESC']
const s5 = ['SELECT vak_id, COUNT(*) AS aantal', 'FROM cijfers', "WHERE datum > '2026-10-31'", 'GROUP BY vak_id', 'ORDER BY aantal DESC']
const nov = [18, 19, 20, 21, 22, 23]
const stappen = [
  {},
  { sql: ['SELECT ...', 'FROM cijfers'], regel: [1], zeg: 'Eerst de tabel.' },
  { sql: ['SELECT ...', 'FROM cijfers', 'GROUP BY vak_id'], regel: [2], groep: 'vak_id', volgorde: gesorteerd, zeg: 'Dan de groepen: één per vak_id.' },
  { sql: s3, regel: [0], groep: 'vak_id', volgorde: gesorteerd, uit: { kolommen: ['vak_id', 'aantal'], rijen: [[1, 10], [2, 6], [3, 8]] }, zeg: 'Dan wat ik wil zien: het vak en het aantal.' },
  { sql: s4, regel: [3], groep: 'vak_id', volgorde: gesorteerd, uit: { kolommen: ['vak_id', 'aantal'], rijen: [[1, 10], [3, 8], [2, 6]] }, zeg: 'Als laatste de volgorde: het vak met de meeste cijfers bovenaan.' },
  { sql: s5, regel: [2], rij: nov, volgorde: undefined, uit: { kolommen: ['vak_id', 'aantal'], rijen: [[1, 4], [3, 2]] }, zeg: 'Variant: alleen na 31 oktober. WHERE kiest eerst de rijen.' },
]
</script>

<TabelSpoor :tabel="cijfers" :toon="['vak_id', 'datum']" :blokken="4" :stappen="stappen" />

<!--
VOORDOEN, hardop denken (0:24 tot 0:29). De openingsvraag van de les, nu als zoekopdracht: hoeveel cijfers heeft elk vak, het vak met de meeste bovenaan? Eén klik per denkstap.
Voor klik 1: "Wie durft, schrijft nu de hele zoekopdracht op en kijkt bij klik 4 na."
Klik 1: "Eerst de tabel: de cijfers staan in cijfers. FROM cijfers."
Klik 2: "Ik wil per vak tellen, dus per vak één groep: GROUP BY vak_id. Zie je de kleuren van de stapels van daarnet?"
Klik 3: "Wat wil ik zien? Het vak en hoeveel cijfers: vak_id en COUNT(*). Ik geef de telling een naam: aantal." Drie resultaatrijen.
Klik 4: "Het vak met de meeste bovenaan: ORDER BY aantal DESC. Ik mag sorteren op de naam die ik net met AS gaf."
Voor klik 5: "Welk vak verdwijnt straks?"
Klik 5: "Stel dat ik alleen de cijfers na 31 oktober wil tellen. Die eis kiest rijen, dus: WHERE datum > '2026-10-31'. WHERE staat vóór GROUP BY: eerst de rijen kiezen, dan groeperen." Resultaat: vak 1 heeft 4, vak 3 heeft 2; vak 2 verdwijnt omdat het geen november-cijfers heeft.
Zeg de volgorde van de zoekopdracht: SELECT, FROM, WHERE, GROUP BY, ORDER BY. De computer werkt van boven naar beneden, behalve SELECT: dat komt als laatste (eerst FROM, dan WHERE, dan GROUP BY, dan SELECT, dan ORDER BY).
-->

---
clicks: 3
---

# Samen: leerlingen per woonplaats

<script setup lang="ts">
import { leerlingen } from './schooldata'
const volgorde = [3, 6, 1, 2, 5, 0, 4, 7]
const stappen = [
  {},
  { sql: ['SELECT ...', 'FROM leerlingen'], regel: [1], zeg: 'Welke tabel?' },
  { sql: ['SELECT ...', 'FROM leerlingen', 'GROUP BY woonplaats'], regel: [2], groep: 'woonplaats', volgorde, zeg: 'Per welke kolom maken we groepen?' },
  { sql: ['SELECT woonplaats, COUNT(*) AS aantal', 'FROM leerlingen', 'GROUP BY woonplaats', 'ORDER BY woonplaats'], regel: [0, 3], groep: 'woonplaats', volgorde, uit: { kolommen: ['woonplaats', 'aantal'], rijen: [['Bunnik', 2], ['Utrecht', 3], ['Zeist', 3]] }},
]
</script>

<TabelSpoor :tabel="leerlingen" :stappen="stappen" />

<!--
BEGELEIDE INOEFENING, wij doen (0:29 tot 0:32). Werkblad opdracht 2. Eerst een minuut alleen: de voorspelvraag (4.0, 5.0, 6.0) en de aanpasvraag (het hoogste cijfer bovenaan: ORDER BY cijfer DESC). Dan 2a: de klas zegt, ik klik.
Klik 1: "Welke tabel?" Klik 2: "Per welke kolom?" Klik 3: "Wat willen we zien?" De klas zegt de volgorde: SELECT, FROM, GROUP BY, ORDER BY.
Help wie twijfelt met een vraag: "Wat weet je nu al?" Vraag bij het resultaat: "Hoeveel groepen? Hoeveel leerlingen samen?" 3 groepen, 8 leerlingen: 2 + 3 + 3.
Ik laat een leerling het woord ORDER BY woonplaats uitleggen: alfabetisch, dus Bunnik, Utrecht, Zeist.
-->

---
clicks: 1
---

# Schrijf de zoekopdracht op je wisbordje

De voornamen uit 4H, van Z naar A.

<script setup lang="ts">
import { leerlingen } from './schooldata'
const stappen = [
  {},
  { sql: ['SELECT voornaam', 'FROM leerlingen', "WHERE klas = '4H'", 'ORDER BY voornaam DESC'], regel: [0, 1, 2, 3], rij: [0, 2, 4, 6], kol: ['voornaam'], volgorde: [0, 6, 4, 2, 1, 3, 5, 7], uit: { kolommen: ['voornaam'], rijen: [['Sam'], ['Ravi'], ['Milan'], ['Daan']] } },
]
</script>

<TabelSpoor :tabel="leerlingen" :blokken="2" :stappen="stappen" />

<!--
CONTROLE 4 (0:32 tot 0:35). Doel 1: sorteren, samen met WHERE. Werkblad opdracht 2b. Iedereen schrijft de hele zoekopdracht op het wisbordje, 90 seconden, zonder te kijken. Op mijn teken gaan alle bordjes tegelijk omhoog. Dan klik ik.
Goed: SELECT voornaam FROM leerlingen WHERE klas = '4H' ORDER BY voornaam DESC; Resultaat: Sam, Ravi, Milan, Daan.
Fouten: ORDER BY vóór WHERE (syntax error), geen DESC (Daan bovenaan), klas = 4H zonder aanhalingstekens, SELECT * (te veel kolommen), twee keer ORDER BY.
Heeft minder dan 80% het goed, doe dan nog één vraag samen: "De cijfers van vak 3, het hoogste bovenaan." Pas daarna begint het zelfstandig werken.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 3 en 4, dan 5a en 5b
- Vwo: 3c, 3d, 4b, 4c, dan 6a en 6b
- Eerste twee minuten zonder hulp
- Vast? Lees een hint, dan je buur

Klaar? Opdracht 7.

Thuis havo: 5c tot en met 5e en 7a. Thuis vwo: 6c tot en met 6e en 7.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Begin pas als controle 3 en 4 goed gingen; ging dat niet goed, doe dan eerst "De cijfers van vak 3, het hoogste bovenaan" klassikaal en werk korter.
De instructie zeg ik hardop: wat (havo 3, 4, 5a en 5b; vwo 3c, 3d, 4b, 4c, 6a en 6b), hoe (alleen; de eerste twee minuten zonder hulp), hoe lang (de timer, elf minuten), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; wat niet af is, is huiswerk) en klaar (opdracht 7).
Zeg: "Zet je computer nu aan en open vraag.py. Begin ondertussen met opdracht 3 op papier." Opdracht 4 is op de computer. Opstarten kost zo'n 3 minuten.
Tijdsindeling havo: opdracht 3 vijf minuten, opdracht 4 vier minuten, opdracht 5 twee minuten. Vwo: 3c, 3d, 4b en 4c vijf minuten, 6a en 6b zes minuten.
Valt de computer uit: opdracht 4 doe ik klassikaal op het scherm, de leerlingen schrijven de uitvoer op.
Ik loop eerst langs de leerlingen die bij controle 4 twijfelden. Controle 3 fout: werk eerst met mij aan 3c. Controle 4 fout: 3a. Feedbackvraag onderweg: "Hoe controleer je dat je telling klopt?" Wat niet af is, is huiswerk.
-->

---

# Laat zien wat je meeneemt

1. Wat geeft `SELECT COUNT(*) FROM cijfers WHERE vak_id = 3;`?
2. Schrijf de zoekopdracht: alle voornamen, van Z naar A.
3. Hoeveel rijen geeft deze zoekopdracht, en wat staat erin?

```sql
SELECT woonplaats, COUNT(*) AS aantal
FROM leerlingen GROUP BY woonplaats;
```

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Plus: "Wat snap je nog niet helemaal?"
Antwoorden: 1. Eén rij met het getal 8 (doel 2). 2. SELECT voornaam FROM leerlingen ORDER BY voornaam DESC; (doel 1). 3. Drie rijen: Bunnik 2, Utrecht 3, Zeist 3 (doel 3). De volgorde van de rijen mag anders zijn.
Na de les noteer ik per vraag het percentage goed. Is minder dan 80% goed bij vraag 3, dan laat ik aan het begin van C5.4 eerst één groepeer-vraag samen oplossen, voordat ik verder ga.
-->

---
layout: end
---

# Welke naam hoort bij dit nummer?

Volgende les: tabellen combineren met JOIN

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op C5.4: je telde cijfers per vak_id, maar je wilt de naam van het vak zien. Die staat in een andere tabel. De volgende les koppelt tabellen.
-->
