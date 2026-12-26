---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H1.3 Van ER-diagram naar tabellen"
info: Informatica havo/vwo, keuzethema H Databases, subdomein H1 Informatiemodellering.
layout: cover
---

# Van ER-diagram naar tabellen

Een database kent alleen tabellen

<!--
Les H1.3. Vorige les: H1.2 (ER-diagram, je database tekenen). Volgende les: H1.4 (normaliseren, dubbele gegevens voorkomen).
Ik leg klaar: wisbordjes en stiften, werkblad H1.3 (één per leerling), potloden en liniaal en briefjes voor het exit-ticket. De les is op papier, dus er zijn geen computers nodig.
-->

---
clicks: 1
---

# Waarom is de naam geen goede sleutel voor Lid?

<Keuze :opties="['Een naam is te lang', 'Twee leden kunnen dezelfde naam hebben', 'Een naam kun je niet onderstrepen', 'Een naam verandert nooit']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit H1.2: de sleutel. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Drie Sams in de tabel van vorige les. Wie A of C kiest, kijkt naar het uiterlijk in plaats van naar de eigenschap uniek. Wie D kiest, draait het om: een goede sleutel verandert nooit, maar een naam wel (door trouwen of verhuizen).
Tweede vraag, mondeling, uit C5.4: "Je wilt cijfers en leerlingen combineren met JOIN. Welke kolom staat in allebei?" leerling_id. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Wie een andere kolom noemt, ziet nog niet dat de verwijzing de schakel is.
Daarna zeg ik: "Vorige les tekenden we het model. Een database kent geen kaders en lijnen, alleen tabellen. Vandaag zetten we het diagram om. Dat is het bouwplan."
-->

---

# Smash in de database: waar bewaar je wat?

Maak opdracht 1 op je werkblad en stop dan. Schrijf op wat je waar bewaart.

<!--
ONTDEKKEN (0:04 tot 0:08). Werkblad opdracht 1, alleen of in tweetallen, vier minuten. Op het werkblad staan drie tabellen: leden (lid_id, naam), teams (team_id, naam) en toernooien (toernooi_id, naam).
a. "Sam speelt in Jeugd 16. Wat schrijf je op, en waar, zodat je het later terugvindt?" (verwacht: een kolom team_id bij lid, zoals leerling_id in C5.1)
b. "Yara doet mee aan drie toernooien. Wat schrijf je op, en waar?"
c. "De club wil ook bijhouden of een inschrijving betaald is. Waar schrijf je dat op?"
Ik zeg niets over een tussentabel. Ik loop rond en kijk wie bij b en c vastloopt. Vragen die helpen: "Wat gebeurt er als Yara een vierde toernooi doet?" "Voor welke toernooien heeft Sam betaald?"
-->

---
clicks: 4
---

# Past Yara met drie toernooien in één rij?

<script setup lang="ts">
import { lid, lidA, lidB, toernooi, inschrijving } from './data'
const tabellen = [lid, lidA, lidB, toernooi, { id: 'lidKort', naam: 'leden', kolommen: ['lid_id', 'naam'], sleutel: ['lid_id'], rijen: [[1, 'Yara'], [2, 'Fenna'], [4, 'Sam'], [7, 'Daan']] }, { id: 'toernooiKort', naam: 'toernooien', kolommen: ['toernooi_id', 'naam'], sleutel: ['toernooi_id'], rijen: [[1, 'Voorjaarscup'], [2, 'Beachtoernooi'], [3, 'Herfstcup']] }, inschrijving]
const stappen = [
  { toon: { lidKort: {}, toernooiKort: {} }, zeg: 'Voorspel: waar komt het toernooi van een lid te staan?' },
  { toon: { lidA: { cellen: [[0, 'toernooi_id'], [3, 'toernooi_id']] } }, zeg: 'Een kolom toernooi_id: Yara heeft er drie in één cel.' },
  { toon: { lidB: { licht: ['toernooi_1', 'toernooi_2', 'toernooi_3'] } }, zeg: 'Een kolom per toernooi: bijna alles blijft leeg. En een vierde toernooi?' },
  { toon: { lidB: { cellen: [[0, 'toernooi_3']] } }, zeg: 'Waar zet je dat Yara voor de Herfstcup nog niet betaald heeft?' },
  { toon: { lidKort: {}, inschrijving: { rijen: [0, 1, 2, 4, 7, 9] }, toernooiKort: {} }, zeg: 'Elke inschrijving krijgt een eigen rij. Daar past betaald bij.' },
]
</script>

<TabellenSpoor :tabellen="tabellen" :stappen="stappen" />

<!--
ONTDEKKEN (0:08 tot 0:12). De klas voorspelt eerst: "Past dit?" Ik zeg waarop de klas let: wat er in één cel moet en hoeveel cellen leeg blijven. Daarna klik ik.
Klik 1: één kolom toernooi_id bij lid. Yara moet drie waarden in één cel. In een cel hoort maar één waarde te staan.
Klik 2: een kolom per toernooi. Sam en Fenna hebben bijna alleen lege cellen. Een vierde toernooi betekent een nieuwe kolom voor iedereen.
Klik 3: het gegeven betaald. Hoort het bij Yara? Bij de Herfstcup? Het hoort bij allebei samen: het is een gegeven van de inschrijving.
Klik 4: een derde tabel met een rij per inschrijving. Ik vraag: "Wat is hier anders?" Een leerling zegt: elke inschrijving heeft een eigen rij, met een nummer voor het lid en een nummer voor het toernooi.
Een leerling legt uit waarom de derde tabel wel past. Daarna laat ik de leerlingen bij opdracht 1 hun eigen antwoord nakijken.
-->

---
layout: statement
build: words
---

# Een veel-op-veel verband wordt een <Marker>tussentabel</Marker>

<!--
ONTDEKKEN (0:12 tot 0:13). De ontdekking krijgt een naam: tussentabel. Een tabel waarin elke rij één combinatie van twee dingen is. "In H1.1 noemde ik dit de inschrijving. Toen zei ik dat we daar later op terugkomen. Dit is dat moment."
De regels voor het hele traject komen later. We gaan stap voor stap: eerst één kader, dan één-op-veel, dan veel-op-veel.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Van een kader een tabel maken
- De verwijzing aan de N-kant zetten
- Een tussentabel maken bij veel-op-veel

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen na de ontdekking.
Waarom dit ertoe doet: een database kent alleen tabellen. Bouw je ze verkeerd op, dan krijg je cellen met meerdere waarden, lege kolommen of gegevens die niet kloppen. Dit is het bouwplan voor H1.5.
Per doel staan het werkwoord en hoe je het laat zien op de slide. Controle van de doelen: doel 1 bij controle 1, doel 2 bij controle 2, doel 3 bij controle 3 en 4, alle drie in het exit-ticket.
-->

---
clicks: 2
---

# Een kader wordt een tabel

<script setup lang="ts">
import { toernooi } from './data'
const stappen = [
  { toon: {}, zeg: '' },
  { toon: { toernooi: { rijen: [] } }, zeg: 'Attributen worden kolommen. De sleutel wordt de primaire sleutel.' },
  { toon: { toernooi: {} }, zeg: 'Elk toernooi wordt een rij.' },
]
</script>

<div style="display: flex; gap: 40px; align-items: flex-start">
<ErDiagram :entiteiten="[{ id: 'toernooi', naam: 'Toernooi', attributen: ['toernooi_id', 'naam', 'datum', 'plaats'], sleutel: 'toernooi_id', x: 20, y: 10 }]" :breedte="240" :hoogte="190" />
<TabellenSpoor :tabellen="[toernooi]" :stappen="stappen" />
</div>

<!--
UITLEG stap 1 (0:14 tot 0:17). Eén nieuw idee: kader naar tabel. Het kader staat er al (H1.2). Verbinding: het kader en de tabel zijn dezelfde entiteit in twee weergaven. Klik 1: "Elk attribuut wordt een kolom. De sleutel die ik onderstreepte, wordt de primaire sleutel van C5.1."
Klik 2: "Elk exemplaar, elk toernooi, wordt een rij. Het kader is het soort, de rijen zijn de exemplaren."
Naam van de tabel: kleine letter en meervoud (toernooien), zoals in C5.1 (leerlingen, cijfers) en in H1.4 tot en met H1.6. Het kader blijft enkelvoud (Toernooi): het kader is het soort, de tabel bevat de rijen.
Verwijzingen komen later: een kader met alleen attributen heeft nog geen lijn.
-->

---
clicks: 1
---

# Welke kolommen krijgt de tabel toernooien?

<Keuze :opties="['naam, datum, plaats', 'toernooi_id, naam', 'toernooi_id, naam, datum, plaats', 'toernooi_id, naam, datum, plaats, lid_id']" :goed="2" />

<!--
CONTROLE 1 (0:17 tot 0:18), doel 1. De klas houdt de wisbordjes tegelijk omhoog.
Goed: C. Alle attributen uit het kader, inclusief de sleutel.
Wie A kiest, vergeet de sleutel. Wie B kiest, vergeet attributen. Wie D zet er al een verwijzing in: lid_id hoort niet bij toernooi, dat zien we bij veel-op-veel.
Heeft minder dan 80% het goed, dan laat ik slide 7 nog eens zien en tellen we de attributen in het kader en de kolommen in de tabel.
-->

---
clicks: 3
---

# Waar komt de verwijzing bij één-op-veel?

<script setup lang="ts">
import { lid, team, teamFout } from './data'
const lidKort = { ...lid, id: 'lidKort', kolommen: ['lid_id', 'naam', 'team_id'], rijen: lid.rijen.map(r => [r[0], r[1], r[4]]) }
const lidZonder = { ...lidKort, id: 'lidZonder', kolommen: ['lid_id', 'naam'], verwijst: [], rijen: lid.rijen.map(r => [r[0], r[1]]) }
const teamZonder = { id: 'teamZonder', naam: 'teams', kolommen: ['team_id', 'naam'], sleutel: ['team_id'], rijen: team.rijen.map(r => [r[0], r[1]]) }
const stappen = [
  { toon: {}, zeg: 'Voorspel: bij Lid of bij Team?' },
  { toon: { lidZonder: { rijen: [0, 1, 3] }, teamZonder: {} }, zeg: 'Eerst twee tabellen met alleen de attributen.' },
  { toon: { teamFout: { cellen: [[0, 'lid_id']] } }, zeg: 'Dames 1 heeft drie leden: drie waarden in één cel.' },
  { toon: { lidKort: { rijen: [0, 1, 3], licht: ['team_id'] }, teamZonder: {} }, zeg: 'Een lid heeft één team: één waarde past.' },
]
</script>

<ErDiagram :entiteiten="[
  { id: 'lid', naam: 'Lid', attributen: ['lid_id', 'naam'], sleutel: 'lid_id', x: 0, y: 5 },
  { id: 'team', naam: 'Team', attributen: ['team_id', 'naam'], sleutel: 'team_id', x: 640, y: 5 },
]" :verbanden="[{ van: 'lid', naar: 'team', naam: 'speelt in', vanGraad: 'N', naarGraad: '1' }]" :hoogte="108" />
<TabellenSpoor :tabellen="[lidKort, lidZonder, teamZonder, teamFout]" :stappen="stappen" />

<!--
VOORDOEN (0:18 tot 0:23). Bij elke klik hoort één denkstap. Ik zeg elke keer: "Past dit in één cel?"
Klik 0: "Lid N, Team 1. Een lid speelt in één team. Waar zet ik de verwijzing? Ik probeer het uit."
Klik 1: "Ik maak eerst van elk kader een tabel, zoals net."
Klik 2: "Eerste poging: de verwijzing bij Team. Dames 1 heeft drie leden. Dat past niet in één cel."
Klik 3: "Tweede poging: bij Lid. Elk lid heeft één team, dus één team_id. Dat past. Dit is de verwijzing, net als leerling_id in C5.1."
De regel zeg ik hardop en de klas schrijft hem op: de verwijzing komt in de tabel aan de kant van de N. Daar kan elke rij maar één waarde hebben.
-->

---
clicks: 1
---

# Een team heeft één trainer. Waar komt trainer_id?

<ErDiagram :entiteiten="[
  { id: 'team', naam: 'Team', x: 0, y: 5 },
  { id: 'trainer', naam: 'Trainer', x: 640, y: 5 },
]" :verbanden="[{ van: 'team', naar: 'trainer', naam: 'heeft als trainer', vanGraad: 'N', naarGraad: '1' }]" :hoogte="60" />

<Keuze :opties="['In Trainer: een kolom team_id', 'In Team: een kolom trainer_id', 'In beide tabellen', 'In een nieuwe tabel']" :goed="1" />

<!--
CONTROLE 2 (0:23 tot 0:24), doel 2. De klas gebruikt de wisbordjes. Ik zeg hardop: "Waar staat de N?"
Goed: B. De N staat bij Team: een trainer heeft veel teams, dus de verwijzing staat bij het team, want elk team heeft één trainer.
Wie A kiest, zet de verwijzing aan de kant van de 1. Wie C kiest, bewaart het twee keer (dat geeft later problemen, zie H1.4). Wie D kiest, gebruikt de oplossing van veel-op-veel waar het één-op-veel is.
Heeft minder dan 80% het goed, dan laat ik slide 9 nog eens zien met trainer en team: "Past een trainer_id in één cel van Trainer?"
Controle 5, mondeling: "Is toernooi_id in toernooien een primaire sleutel, ja of nee? En trainer_id in teams?" Goed: ja, en nee, dat is een verwijzing.
-->

---
clicks: 3
---

# Veel-op-veel krijgt een eigen kader

<ErDiagram :entiteiten="[
  { id: 'lid', naam: 'Lid', attributen: ['lid_id', 'naam'], sleutel: 'lid_id', x: 0, y: 15 },
  { id: 'inschrijving', naam: 'Inschrijving', attributen: ['inschrijving_id', 'betaald'], sleutel: 'inschrijving_id', vanaf: 1, licht: 2, x: 330, y: 15 },
  { id: 'toernooi', naam: 'Toernooi', attributen: ['toernooi_id', 'naam'], sleutel: 'toernooi_id', x: 660, y: 15 },
]" :verbanden="[
  { van: 'lid', naar: 'toernooi', naam: 'doet mee aan', vanGraad: 'N', naarGraad: 'N', tot: 0 },
  { van: 'lid', naar: 'inschrijving', naam: 'heeft', vanGraad: '1', naarGraad: 'N', vanaf: 2, naamVanaf: 2, graadVanaf: 3 },
  { van: 'inschrijving', naar: 'toernooi', naam: 'is voor', vanGraad: 'N', naarGraad: '1', vanaf: 2, naamVanaf: 2, graadVanaf: 3 },
]" :kader-breedte="180" :hoogte="170" :zeg="[
  'Lid en Toernooi: veel-op-veel. Eén kolom is dan niet genoeg.',
  'Het gegeven betaald krijgt een eigen kader: Inschrijving.',
  'Twee lijnen: een lid heeft inschrijvingen, een inschrijving is voor een toernooi.',
  'Beide lijnen zijn nu één-op-veel. Daarvoor kennen we de regel.',
]" />

<!--
UITLEG stap 3 (0:24 tot 0:27). Eén nieuw idee: de tussentabel, eerst in het diagram.
Klik 0: "Lid N, Toernooi N. Een veel-op-veel lijn kan ik niet in tabellen zetten, want aan geen van beide kanten past één waarde per cel."
Klik 1: "Ik zet er een kader in voor wat er echt gebeurt: de inschrijving. Een lid doet niet mee, hij schrijft zich in. De inschrijving heeft zelf gegevens: betaald."
Klik 2: "Twee lijnen. Een lid heeft veel inschrijvingen (Yara heeft er drie). Een toernooi heeft veel inschrijvingen."
Klik 3: "Beide lijnen zijn nu één-op-veel, met de N bij Inschrijving. De regel van slide 9: de verwijzing komt in de tabel aan de N-kant, dus in Inschrijving."
Hoort Fenna erbij? Ze heeft geen inschrijving: geen rij. Dat klopt.
-->

---
clicks: 2
---

# De tussentabel bewaart twee verwijzingen

<script setup lang="ts">
import { inschrijving } from './data'
const lidKort = { id: 'lidKort', naam: 'leden', kolommen: ['lid_id', 'naam'], sleutel: ['lid_id'], rijen: [[1, 'Yara'], [2, 'Fenna'], [4, 'Sam'], [7, 'Daan']] }
const toernooiKort = { id: 'toernooiKort', naam: 'toernooien', kolommen: ['toernooi_id', 'naam'], sleutel: ['toernooi_id'], rijen: [[1, 'Voorjaarscup'], [2, 'Beachtoernooi'], [3, 'Herfstcup']] }
const stappen = [
  { toon: { lidKort: {}, toernooiKort: {}, inschrijving: { rijen: [] } }, zeg: 'Twee verwijzingen en het gegeven betaald.' },
  { toon: { lidKort: {}, toernooiKort: {}, inschrijving: { rijen: [0, 1, 2, 4, 7, 9] } }, zeg: 'Elke inschrijving is één rij.' },
  { toon: { lidKort: {}, toernooiKort: {}, inschrijving: { rijen: [0, 1, 2, 4, 7, 9], cellen: [[0, 'lid_id'], [4, 'lid_id'], [7, 'lid_id']] } }, zeg: 'Yara (lid 1) staat drie keer: drie toernooien.' },
]
</script>

<TabellenSpoor :tabellen="[lidKort, toernooiKort, inschrijving]" :stappen="stappen" />

<!--
UITLEG stap 3, tabellen (0:27 tot 0:29). Klik 0: de tussentabel is leeg maar heeft de kolommen: een eigen sleutel, twee verwijzingen (donker) en het gegeven betaald.
Klik 1: een rij per inschrijving. Klik 2: Yara staat drie keer, in elke rij met een ander toernooi. Dat is wat in opdracht 1 niet lukte.
Ik laat de klas de tabel lezen: "Inschrijving 5: lid 1, toernooi 2, betaald ja. Wie is dat?" (Yara, Beachtoernooi.)
In de tabel staan maar zes van de tien inschrijvingen, zodat het op de dia past.
-->

---
clicks: 1
---

# Welke tabellen horen bij dit verband?

Een leerling volgt meerdere vakken. Een vak heeft meerdere leerlingen.

<Keuze :opties="['Een kolom vak_id in leerlingen', 'Een kolom leerling_id in vakken', 'Twee kolommen vak_1 en vak_2 in leerlingen', 'Een derde tabel met leerling_id en vak_id']" :goed="3" />

<!--
CONTROLE 3 (0:29 tot 0:30), doel 3. De klas gebruikt de wisbordjes. Ik zeg hardop: "Veel-op-veel. Welke oplossing hebben we net gevonden?"
Goed: D. Een tussentabel (bijvoorbeeld inschrijving of volgt) met twee verwijzingen.
Wie A of B kiest, zet een kolom bij één kant. Dat past niet, want een leerling volgt meerdere vakken én een vak heeft meerdere leerlingen. Wie C kiest, gebruikt de eerste poging van slide 4 (kolom per toernooi): bijna alles blijft leeg.
Heeft minder dan 80% het goed, dan laat ik slide 4, klik 2 en 3, nog eens zien met leerling en vak.
-->

---
clicks: 2
---

# Samen: de bieb van De Leeshoek

<ErDiagram :entiteiten="[
  { id: 'afdeling', naam: 'Afdeling', attributen: ['afdeling_id', 'naam'], sleutel: 'afdeling_id', x: 0, y: 5 },
  { id: 'boek', naam: 'Boek', attributen: ['boek_id', 'titel'], sleutel: 'boek_id', x: 355, y: 5 },
  { id: 'lid', naam: 'Lid', attributen: ['lid_id', 'naam'], sleutel: 'lid_id', x: 710, y: 5 },
]" :verbanden="[
  { van: 'afdeling', naar: 'boek', naam: 'bevat', vanGraad: '1', naarGraad: 'N' },
  { van: 'boek', naar: 'lid', naam: 'geleend door', vanGraad: 'N', naarGraad: 'N' },
]" :kader-breedte="130" :hoogte="130" :zeg="[
  'Twee lijnen. Eén-op-veel of veel-op-veel?',
  'Afdeling en Boek: de verwijzing komt bij de N. Dus in Boek: afdeling_id.',
  'Boek en Lid: veel-op-veel. Een tussentabel met boek_id en lid_id.',
]" />

<!--
BEGELEIDE INOEFENING, wij doen (0:30 tot 0:33). Werkblad opdracht 2. Het diagram is dat van opdracht 3 van H1.2 (De Leeshoek). De klas tekent mee op het werkblad.
Klik 0: de klas zegt bij elke lijn het verband (met de twee vragen). Klik 1: "Waar staat de N? Bij Boek. Dus Boek krijgt een kolom afdeling_id." De klas schrijft de tabel boeken (boek_id, titel, afdeling_id).
Klik 2: "Veel-op-veel: een tussentabel. Hoe noemen we hem?" (uitleningen). Kolommen: uitleen_id, boek_id, lid_id. Een datum hoort ook bij de uitlening: de klas voegt hem toe. Dat was de open vraag van vorige les.
Ik controleer op het werkblad of de verwijzing in Boek staat en of de tussentabel twee verwijzingen heeft.
-->

---
clicks: 1
---

# Welke tabellen heeft De Leeshoek?

Een afdeling bevat meerdere boeken. Een boek wordt door meerdere leden geleend, en een lid leent meerdere boeken.

<Keuze :opties="['leden, boeken (afdeling_id), afdelingen, uitleningen (lid_id, boek_id)', 'leden, boeken, afdelingen (boek_id), uitleningen (lid_id, boek_id)', 'leden, boeken (afdeling_id, lid_id), afdelingen', 'leden, boeken, afdelingen']" :goed="0" />

<!--
CONTROLE 4 (0:33 tot 0:35), doel 3 en 2. De klas gebruikt de wisbordjes en maakt daarna werkblad opdracht 2 af.
Goed: A. Afdeling_id in Boek (N-kant), uitleningen als tussentabel.
Wie B kiest, zet de verwijzing aan de 1-kant. Wie C kiest, vergeet de tussentabel (die leerling kiest de eerste poging van slide 4). Wie D heeft alleen de kaders omgezet.
Heeft minder dan 80% het goed, dan begin ik nog niet aan het zelfstandig werken. Dan maken we opdracht 2 samen af met de regel "verwijzing bij de N, veel-op-veel een derde tabel".
-->

---

# Nu jij: werk alleen verder

- Havo: 3, 4. Vwo: 3, 5a-c
- Eerst twee minuten zonder hulp
- Vast? Eerst je buur, dan ik
- Klaar? Opdracht 7

Thuis havo: 6. Thuis vwo: 4, 5d en 6.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 3 en 4 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer, tien minuten), hulp (eerst de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7).
Opdracht 3 (sportschool naar tabellen) telt 7 minuten, opdracht 4 of 5 daarna 3 minuten. Geen computer nodig. Huiswerk: havo opdracht 6, vwo opdracht 4, 5d en 6.
Wie bij controle 3 of 4 onder de 80% zat, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Bij opdracht 3 controleer ik drie dingen: elke tabel een primaire sleutel, de verwijzing aan de N-kant, en een tussentabel bij het veel-op-veel verband met de attributen van de combinatie erin.
-->

---

# Wat neem je mee uit deze les?

1. Klant en bestelling: schrijf de twee tabellen op
2. Leerling en vak: welke tabellen?
3. Wat snap je nog niet helemaal?

Je krijgt de vragen op een briefje.

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Vraag 1 toetst doel 1 en 2: klant (klant_id, naam) en bestelling (bestelling_id, datum, klant_id); verwijzing in bestelling, de N-kant. Vraag 2 toetst doel 3: leerling, vak en een tussentabel met leerling_id en vak_id.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 1 goed, dan doe ik aan het begin van de volgende les (H1.4) één extra voorbeeld van de N-kant op het bord.
-->

---
layout: end
---

# Staat elk feit nu op één plek?

Volgende les: dubbele gegevens voorkomen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik. De tabellen staan. Maar bewaar je een feit, zoals het adres van een klant, op meer dan één plek, dan kunnen die plekken elkaar tegenspreken. Hoe voorkom je dat? Dat is H1.4.
-->
