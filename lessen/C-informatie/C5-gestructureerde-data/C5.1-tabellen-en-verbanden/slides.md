---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C5.1 Databases: tabellen en hun verbanden"
info: Informatica havo/vwo, domein C Informatie, subdomein C5 Gestructureerde data.
layout: cover
---

# Databases: tabellen en hun verbanden

Waar bewaar je alle cijfers?

<!--
Les C5.1. Vorige les in dit domein: C3.2 De beste vorm voor je gegevens kiezen. Volgende les: C5.2 (SELECT en WHERE).
Klaarleggen: wisbordjes en stiften, werkblad C5.1 (één per leerling, opdracht 1 op een eigen blad), exit-tickets.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
leerlingen = [
    {"leerling_id": 1, "voornaam": "Sam", "woonplaats": "Zeist"},
    {"leerling_id": 2, "voornaam": "Noor", "woonplaats": "Utrecht"},
    {"leerling_id": 3, "voornaam": "Daan", "woonplaats": "Utrecht"},
]
print(leerlingen[1]["woonplaats"])
```

<Keuze :opties="['Zeist', 'Utrecht', 'Noor', 'KeyError']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit D1.17: lijst van dictionaries, eerst de index, dan de sleutel.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Daarna klik ik pas.
Goed: B (Utrecht). Index 1 is de tweede dictionary, dus Noor. Wie A kiest, telt vanaf 1. Wie C kiest, pakt de waarde bij "voornaam" in plaats van bij "woonplaats". Wie D kiest, denkt dat "woonplaats" geen sleutel is.
Loop de code regel voor regel na en zeg de waarden hardop: "Index 1 is de tweede dictionary. Daarin zoek ik de sleutel woonplaats." Wie fout antwoordt, kan nog niet traceren en haakt straks af bij de tabel.
Mondelinge ophaalvraag uit C3.2 (een eerdere unit): "Je zet in een dictionary twee keer dezelfde sleutel. Wat gebeurt er?" Het tweede paar overschrijft het eerste, er blijft één paar over. Dat heb ik straks nodig bij de primaire sleutel. Wacht minstens drie seconden en kies de leerling met een naamstokje.
Zeg erna: "Zo'n lijst is vandaag ons onderwerp. Ze heet ook wel een tabel."
-->

---

# Na deze unit stel je vragen aan databases
Een database is een verzameling tabellen met gegevens.

- Vandaag: lezen wat in tabellen staat
- Les 2: vragen met SELECT en WHERE
- Les 3: sorteren, tellen en groeperen
- Daarna: combineren, oefenen en uitwisselen

<!--
OVERZICHT (0:03 tot 0:04). De voorstructurering van de unit: wat levert hij op en hoe hangen de lessen samen. Ik klik niet; dit duurt één minuut.
Zeg: "Aan het eind van deze unit kun je een vraag aan een database stellen en het antwoord lezen. Vandaag is de eerste stap: zonder te weten hoe de gegevens erin staan, kun je geen goede vraag stellen."
Loop de vier punten langs: eerst lezen (vandaag), dan vragen stellen (C5.2 en C5.3), dan tabellen combineren met JOIN, een eigen vraag vertalen in een practicum en bestanden uitwisselen (C5.4, C5.5 en C5.6).
-->

---
layout: statement
---

# Sam verhuist naar Bunnik

Hoeveel regels pas je aan in de lijst op je werkblad?

<!--
ONTDEKKEN (0:04 tot 0:08). Werkblad opdracht 1: de platte lijst van alle 24 cijfers, met naam, woonplaats, vak, docent en cijfer op elke regel.
Deel alleen het blad met opdracht 1 uit. In tweetallen, 3 minuten: turf de regels met Sam (opdracht 1a). Antwoord opschrijven, nog niets zeggen.
Ik zeg nog niets over tabellen of sleutels. Loop rond: wie telt er 3? (cijfer 19 uit november staat onderaan.)
-->

---
clicks: 2
---

# Veel regels aanpassen: vergeet je er één?

<script setup lang="ts">
import { plat } from './schooldata'
const rijenVan = (kol: number, w: string) => plat.rijen.map((r, i) => (r[kol] === w ? i : -1)).filter(i => i >= 0)
const sam = rijenVan(0, 'Sam')
const wiskunde = rijenVan(3, 'Wiskunde')
const stappen = [
  {},
  { rij: sam, kol: ['woonplaats'], zeg: 'Sam woont nu in Bunnik: 4 regels aanpassen.' },
  { rij: wiskunde, kol: ['docent'], zeg: 'Smit stopt, de nieuwe docent wiskunde heet De Vries: 10 regels aanpassen.' },
]
</script>

<TabelSpoor :tabel="plat" :toon="['voornaam', 'woonplaats', 'vak', 'docent', 'cijfer']" :blokken="2" :stappen="stappen" />

<!--
ONTDEKKEN (0:08 tot 0:11). Klik 1: de vier regels van Sam (de kolom woonplaats). Vraag: "Zat jouw antwoord erop?"
Klik 2: ook de docent van wiskunde wisselt: 10 regels. Samen 14 aanpassingen.
Vraag: "Wat gebeurt er als je er één vergeet?" Sam woont dan in Zeist én in Bunnik. De lijst klopt dan niet meer.
Vraag: "Wat staat hier steeds opnieuw?" Laat ze zelf zeggen: de woonplaats van Sam en de docent van wiskunde, bij elk cijfer.
De klas let op de regels die oplichten en op wat daar steeds hetzelfde is. Een leerling verklaart waarom een vergeten regel de lijst onjuist maakt.
-->

---

# Elk feit staat maar op één plek

<script setup lang="ts">
import { leerlingen, vakken, cijfers } from './schooldata'
const zie = [1, 4, 6, 11, 13, 17, 18, 24]
</script>

<Verband :leerlingen="leerlingen" :vakken="vakken" :cijfers="cijfers" :zie="zie" />

<!--
ONTDEKKEN (0:11 tot 0:12). Drie lijsten in plaats van één: leerlingen, vakken en cijfers. Sam staat nu één keer, Wiskunde ook.
Sam verhuizen: 1 plek. Smit vervangen: 1 plek. Samen 2 in plaats van 14.
Voorspel eerst in tweetallen, 1 minuut: "Hoe weet je nu welk cijfer bij wie hoort? Er staat geen naam meer in de cijferlijst." Laat ze het nummer zelf vinden.
De klas let op de plek waar Sam en Wiskunde nu staan en op de kolommen met nummers. Een leerling verklaart waarom twee aanpassingen genoeg zijn.
In de cijferlijst staat maar een stukje (8 van de 24 cijfers); de hele tabel krijgen ze straks op het werkblad.
-->

---
layout: statement
build: lines
---

# Een nummer wijst naar de juiste rij

<!--
ONTDEKKEN (0:12 tot 0:13). De ontdekking in één zin, door een leerling gezegd. Nu krijgen de delen een naam.
Nog geen woord "verwijzing" of "primaire sleutel": die komen op de slides hierna.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Rij, kolom en primaire sleutel aanwijzen
- Uitleggen waarom je aparte tabellen gebruikt
- Opzoeken wie en welk vak erbij hoort

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen na de ontdekking.
Per doel een werkwoord en hoe je het laat zien: aanwijzen op de tabel, uitleggen in een zin, opzoeken bij een cijfer. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: bijna elke app en website bewaart zijn gegevens zo, in tabellen die naar elkaar wijzen. Wie dat leest, kan er straks vragen aan stellen.
-->

---
clicks: 3
---

# Een tabel is een lijst van dictionaries

<script setup lang="ts">
import { leerlingen } from './schooldata'
const klein = {
  naam: 'leerlingen',
  kolommen: ['leerling_id', 'voornaam', 'klas'],
  rijen: leerlingen.rijen.slice(0, 3).map(r => r.slice(0, 3)),
}
const stappen = [
  {},
  { rij: [1], zeg: 'Een rij: één dictionary, één ding.' },
  { kol: ['voornaam'], zeg: 'Een kolom: één sleutel, bij elke dictionary.' },
  { rij: [1], kol: ['voornaam'], zeg: 'Eén cel: leerlingen[1]["voornaam"] is "Noor".' },
]
</script>

<TabelSpoor :tabel="klein" :code="true" :stappen="stappen" />

<!--
Deel nu de rest van het werkblad uit, met de drie tabellen.
UITLEG stap 1 (0:14 tot 0:17). Eén nieuw idee: de woorden rij en kolom, op iets wat ze al kennen uit D1.17.
Klik 1: "Welke dictionary is dit? Index 1. In de tabel: de rij van Noor." Klik 2: "Welke sleutel? voornaam. In de tabel: de kolom." Klik 3: de cel, het snijpunt: precies wat leerlingen[1]["voornaam"] in Python doet.
Een tabel is dus geen nieuw ding: het is een lijst van dictionaries, op papier netjes onder elkaar gezet. Je ziet maar een stukje van de tabel (3 rijen, 3 kolommen).
Niet erbij: SQL, andere tabellen. Dat komt straks.
-->

---
clicks: 1
---

# Hoeveel waarden staan er in leerlingen?

De tabel heeft 8 rijen en 4 kolommen.

<Keuze :opties="['8', '4', '12', '32']" :goed="3" />

<!--
CONTROLE 1 (0:17 tot 0:19). Doel 1. Wisbordjes, tegelijk omhoog, dan klikken.
Goed: D (8 rijen maal 4 kolommen = 32 cellen). Wie A of B kiest, noemt het aantal rijen of kolommen: vraag "Wat telde je?". Wie C kiest, telt op in plaats van te vermenigvuldigen: teken een rooster van 2 bij 3.
Heeft minder dan 80% het goed, geef dan nog één voorbeeld op het bord: 3 rijen en 2 kolommen.
-->

---
clicks: 3
---

# Een primaire sleutel maakt elke rij uniek

<script setup lang="ts">
import { leerlingen } from './schooldata'
const stappen = [
  {},
  { kol: ['leerling_id'], zeg: 'leerling_id: elke waarde komt één keer voor. Dit is de primaire sleutel.' },
  { kol: ['klas'], rij: [0, 2, 4, 6], zeg: 'klas: 4H staat vier keer. Daarmee kun je rijen niet van elkaar onderscheiden.' },
  { kol: ['voornaam'], zeg: 'voornaam: nu uniek, maar er kan een tweede Sam komen. Kies een nummer.' },
]
</script>

<TabelSpoor :tabel="leerlingen" :stappen="stappen" />

<!--
UITLEG stap 2 (0:19 tot 0:21). Eén nieuw idee: de primaire sleutel is de kolom waarvan elke waarde maar één keer voorkomt. Zo wijs je precies één rij aan.
Verbind met C3.2: "Een sleutel moet voor elk ding anders zijn", ook in een dictionary. Hier is het dezelfde eis, nu voor een kolom.
Klik 1: leerling_id. Klik 2: klas heeft dubbele waarden. Klik 3: voornaam is toevallig uniek; dat is geen garantie. Daarom krijgt elke tabel een nummer als sleutel.
Niet erbij: samengestelde sleutels, het woord "refererende sleutel" (dat komt in H1.6).
-->

---
clicks: 1
---

# Waarom is leerling_id in cijfers geen primaire sleutel?

<Keuze :opties="['Sam heeft meer dan één cijfer, dus het nummer staat vaker', 'Het is een getal', 'Er staat geen naam bij', 'De kolom is te lang']" :goed="0" />

<!--
CONTROLE 2 (0:21 tot 0:23). Doel 1 en voorbereiding op doel 3. Kijk in de tabel cijfers op het werkblad.
Goed: A. In cijfers komt leerling_id 1 vier keer voor (cijfer 1, 2, 3 en 19). De primaire sleutel van cijfers is cijfer_id.
Wie B kiest, denkt dat een getal geen sleutel kan zijn: wijs op leerling_id in leerlingen, ook een getal en daar wel de primaire sleutel. Wie C kiest, zoekt een naam: een sleutel is een nummer, geen naam.
Daarna: "Wat doet leerling_id dan in cijfers?" Laat ze het zelf zeggen: het wijst naar een rij in leerlingen. Dat is de volgende slide.
Heeft minder dan 80% het goed, laat dan slide 11 nog eens zien, klik 2 en 3.
-->

---
clicks: 3
---

# Een verwijzing wijst naar een rij in een andere tabel

<script setup lang="ts">
import { leerlingen, vakken, cijfers } from './schooldata'
const zie = [1, 4, 6, 11, 13, 17, 18, 24]
const stappen = [
  {},
  { cijfer: 1, zeg: 'Cijfer 1: leerling_id 1 en vak_id 1.' },
  { cijfer: 1, leerling: true, zeg: 'leerling_id 1 is Sam.' },
  { cijfer: 1, leerling: true, vak: true, zeg: 'vak_id 1 is Wiskunde: Sam haalde een 6.5 voor Wiskunde.' },
]
</script>

<Verband :leerlingen="leerlingen" :vakken="vakken" :cijfers="cijfers" :zie="zie" :stappen="stappen" />

<!--
VOORDOEN, hardop denken (0:23 tot 0:27). Eén klik per denkstap. Ik lees mijn gedachte voor.
Klik 1: "Ik pak één cijfer: nummer 1, een 6,5. Ik zie geen naam, wel twee nummers: leerling_id 1 en vak_id 1."
Klik 2: "Ik zoek leerling_id 1 op in de tabel leerlingen, in de kolom met de primaire sleutel. Dat nummer staat daar één keer. Het is Sam."
Klik 3: "Hetzelfde met vak_id 1 in vakken: Wiskunde. Het cijfer is van Sam, voor Wiskunde."
Zeg het woord: leerling_id in cijfers is een verwijzing. De waarde verwijst naar de primaire sleutel in een andere tabel. Officiële naam: refererende sleutel (alleen noemen, niet toetsen).
Drie stappen die ik elke keer zeg: nummer pakken, in de andere tabel de sleutel zoeken, de rij lezen.
CONTROLE 3 op het wisbordje: "Is cijfer_id in de tabel cijfers een verwijzing naar een andere tabel, ja of nee?" (Nee: cijfer_id is de primaire sleutel van cijfers; leerling_id en vak_id zijn de verwijzingen.) Wie ja schrijft, vraag ik: "Naar welke andere tabel zou cijfer_id wijzen?"
-->

---
clicks: 1
---

# Cijfer 17: wie en welk vak?

leerling_id is 7 en vak_id is 2. Zoek ze op in je werkblad.

<Keuze :opties="['Ravi en Informatica', 'Noor en Engels', 'Ravi en Engels', 'Ravi en Wiskunde']" :goed="2" />

<!--
CONTROLE 4 (0:27 tot 0:29). Doel 3. Iedereen zoekt op het werkblad, schrijft de letter, tegelijk omhoog.
Goed: C (Ravi en Engels). leerling_id 7 is Ravi; vak_id 2 is Engels.
Wie A kiest, zoekt vak_id 3 in plaats van 2 (verkeerde rij in vakken). Wie B kiest, zoekt het vak_id (2) op in leerlingen in plaats van het leerling_id (7): Noor. Wie D kiest, zoekt vak_id 1 op (verkeerde rij in vakken).
Heeft minder dan 80% het goed, laat dan slide 13 nog eens zien, nu met cijfer 17, en laat de klas de stappen voorzeggen.
-->

---
clicks: 5
---

# Samen: wie haalde cijfer 11 en cijfer 24?

<script setup lang="ts">
import { leerlingen, vakken, cijfers } from './schooldata'
const zie = [1, 4, 6, 11, 13, 17, 18, 24]
const stappen = [
  {},
  { cijfer: 11, zeg: 'Cijfer 11: wat doe je eerst?' },
  { cijfer: 11, leerling: true, zeg: 'leerling_id 4 is Yara.' },
  { cijfer: 11, leerling: true, vak: true, zeg: 'vak_id 3 is Informatica: Yara, Informatica, 9.5.' },
  { cijfer: 24, zeg: 'Nu jij: cijfer 24. Schrijf op wie en welk vak.' },
  { cijfer: 24, leerling: true, vak: true, zeg: 'Ravi, Informatica, 5.0.' },
]
</script>

<Verband :leerlingen="leerlingen" :vakken="vakken" :cijfers="cijfers" :zie="zie" :stappen="stappen" />

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:29 tot 0:34). Werkblad opdracht 2.
Wij doen: klik 1, de klas zegt de drie stappen (nummer pakken, sleutel zoeken, rij lezen). Klik 2 en 3 onthullen.
Jij doet: klik 4, iedereen zoekt cijfer 24 alleen. Op het wisbordje: wie en welk vak. Tegelijk omhoog. Dan klik 5.
Goed: Ravi, Informatica (5.0). Wie Ravi en Engels schrijft, zoekt bij vak_id 2 (leest cijfer 17 nog); wie een ander getal opschrijft, kijkt naar de verkeerde rij.
Heeft minder dan 80% het goed, doe dan eerst nog één cijfer samen (cijfer 6) voordat ik ze laat werken.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 3, 4a tot en met 4c
- Vwo: 3b, 3c, 4a tot en met 4c, 5a, 5b
- Eerst twee minuten zonder hulp
- Vast? Hint, dan buur, dan docent

Thuis havo: 4d. Thuis vwo: 5c. Klaar? Opdracht 6.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Begin pas als controle 4 en 5 goed gingen; ging dat niet goed, doe dan eerst cijfer 6 en 13 klassikaal.
De instructie zeg ik hardop, in deze volgorde: wat (opdrachten per route), hoe (alleen, op papier, de eerste twee minuten zonder hulp), hoe lang (de timer, twaalf minuten), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (ik kijk mee en loop rond; wat niet af is, is huiswerk) en klaar (opdracht 6).
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 4 of 5 onder de balk bleef, werkt eerst met mij aan opdracht 3a. Feedbackvraag onderweg: "Hoe controleer je dat de nummers kloppen?"
Havo: opdracht 3 (5 minuten) en opdracht 4a tot en met 4c (7 minuten, ontwerp op papier). Vwo: 3b, 3c, 4a tot en met 4c en 5a, 5b.
Opdracht 4d (havo) en 5c (vwo) zijn huiswerk. Opdracht 6 is extra en heeft een computer nodig.
-->

---

# Laat zien wat je meeneemt

1. Wat is de primaire sleutel van vakken?
2. Sam verhuist. Welke tabel pas je aan, en hoeveel rijen?
3. Een cijfer heeft leerling_id 4 en vak_id 3. Wie en welk vak?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1. vak_id (doel 1). 2. leerlingen, één rij; in de platte lijst waren het er 4 (doel 2). 3. Yara en Informatica (doel 3).
Na de les sorteer ik de briefjes op vraag 3 en noteer ik het percentage goed per vraag. Is minder dan 80% goed bij vraag 3, dan laat ik aan het begin van C5.2 de klas eerst nog een cijfer opzoeken met de drie stappen.
-->

---
layout: end
---

# Hoe vraag je dit aan de computer?

Volgende les: SQL, gegevens opzoeken met SELECT en WHERE

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik: nu je weet hoe de gegevens erin staan, leer je ze met een korte zin op te vragen. Dat is SQL: C5.2.
-->
