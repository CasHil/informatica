---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C5.4 SQL: tabellen combineren met JOIN"
info: Informatica havo/vwo, domein C Informatie, subdomein C5 Gestructureerde data.
layout: cover
---

# SQL: tabellen combineren met JOIN

Wie haalde welke onvoldoende?

<!--
Les C5.4. Vorige les: C5.3 SQL: sorteren, tellen en groeperen. Volgende les: C5.5 Practicum SQL: van vraag naar query.
Klaarleggen: wisbordjes en stiften, werkblad C5.4 (één per leerling, opdracht 1 staat bovenaan), exit-tickets.
De database is schooldb.sql (dezelfde als in C5.1 tot en met C5.3). Voor het zelfstandig werken is papier de norm; een computer is voor thuis.
-->

---
clicks: 1
---

# Hoeveel rijen geeft deze query?

```sql
SELECT * FROM cijfers
WHERE cijfer < 5.5;
```

<Keuze :opties="['3', '5', '24', '4']" :goed="3" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C5.2: SELECT met WHERE. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Daarna klik ik pas.
Goed: D (4). Wie B (5) kiest, leest < als "kleiner dan of gelijk aan": 5,5 staat er ook in, maar die telt niet mee.
Wie C (24) kiest, vergeet dat WHERE rijen weghaalt: alle 24 cijfers staan in de tabel.
Wie A (3) heeft een rij overgeslagen: laat de tabel op het werkblad zien en tel samen (4,5 en 5,0 en 4,0 en 5,0).
Tweede vraag mondeling, uit D1.16: "In een dictionary cijfers = {"Daan": 4.5, "Sam": 6.5}, wat geeft cijfers["Daan"]?" (4.5: je zoekt op een sleutel). Wie "Daan" of een foutmelding zegt, zoekt nog niet op sleutel.
Dan: "Deze vier rijen gebruiken we nu."
-->

---

# Wie haalde deze onvoldoendes, en bij welk vak?

| cijfer_id | leerling_id | vak_id | cijfer |
| --- | --- | --- | --- |
| 7 | 3 | 1 | 4,5 |
| 12 | 5 | 1 | 5,0 |
| 17 | 7 | 2 | 4,0 |
| 24 | 7 | 3 | 5,0 |

Zoek het in tweetallen uit: werkblad, opdracht 1.

<!--
ONTDEKKEN (0:03 tot 0:08). Tweetallen, 5 minuten, op papier. Op het werkblad staan ook de tabellen leerlingen en vakken.
Opdracht: schrijf bij elk van de vier cijfers de voornaam en de naam van het vak. Ik zeg niets over JOIN.
Klaar? Schrijf bij c je zoekstappen zo op dat een computer ze kan volgen.
Loop rond en kijk hoe leerlingen zoeken: ze zetten hun vinger op leerling_id en zoeken dat getal in de andere tabel. Dat is precies wat ik straks wil laten zien.
Vragen die helpen: "Waar zoek je Daan?" "Hoe weet je dat het Daan is?" "Waarom staat Ravi twee keer in je antwoord?"
Verwacht: Daan Wiskunde, Milan Wiskunde, Ravi Engels, Ravi Informatica.
-->

---
clicks: 4
---

# Hoe zocht je de naam en het vak?

<JoinSpoor />

<!--
ONTDEKKEN (0:08 tot 0:11). Eerst een leerling laten zeggen hoe hij zocht, dan klikken. Eén klik per rij van cijfers.
Voor elke klik: "Wie is de partner van deze rij in leerlingen? En in vakken?" De klas voorspelt en wijst, ik klik, de blauwe rijen laten het zien.
Zeg waarop de klas let: de blauwe rijen delen dezelfde sleutelwaarde. Na elke klik verklaart een leerling waarom juist die rij blauw is.
Klik 1: leerling_id 3 is Daan, vak_id 1 is Wiskunde. Klik 2: Milan, Wiskunde. Klik 3: Ravi, Engels. Klik 4: Ravi, Informatica.
Benoem dat Ravi twee keer in het resultaat staat, omdat hij twee onvoldoendes heeft. Dat is geen fout: er is één resultaatrij per cijfer.
-->

---
layout: statement
build: words
---

# Rijen met <Marker>dezelfde sleutel</Marker> horen bij elkaar

<!--
ONTDEKKEN (0:11). De ontdekking in één zin, net door de klas gedaan: leerling_id in cijfers is dezelfde sleutel als leerling_id in leerlingen.
Dat is de verwijzing uit C5.1: de waarde in cijfers wijst naar de primaire sleutel in leerlingen. Nu krijgt het zoeken van net een naam: JOIN.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Tabellen koppelen met JOIN
- Uitleggen wat de regel na ON doet
- Voorspellen hoeveel rijen een JOIN geeft

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Ze staan na het zoeken met de hand: de klas heeft het idee zelf gevonden.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: gegevens staan in een database verspreid over tabellen. Bijna elke vraag aan een database (een webwinkel, een school, een app) heeft er twee of meer nodig.
Doel 3 laat zich het best zien met één verrassing straks: een leerling die in het resultaat ontbreekt.
-->

---

# Zo zet je het zoeken om in een query

```sql {all|2|3-4|1|5}{lines:true}
SELECT leerlingen.voornaam, cijfers.cijfer
FROM cijfers
JOIN leerlingen
  ON cijfers.leerling_id = leerlingen.leerling_id
WHERE cijfers.cijfer < 5.5;
```

<!--
UITLEG stap 1 en VOORDOEN (0:12 tot 0:17). Eén nieuw idee: JOIN ... ON. Eén klik per denkstap.
Bij aankomst (alles): "Dit is de vraag van net: de voornaam erbij, bij de cijfers onder een 5,5."
Klik 1 (regel 2): "Ik begin bij de tabel waar ik mee start: cijfers. Daar staan de cijfers."
Klik 2 (regel 3 en 4): "Ik haal er leerlingen bij met JOIN. Maar welke rij hoort bij welke? Dat zeg ik na ON: de leerling_id in cijfers moet gelijk zijn aan de leerling_id in leerlingen. Dat is wat jullie net met je vinger deden." Ik zeg erbij dat de volgorde aan de twee kanten van = niet uitmaakt.
Ik loop de query regel voor regel na en zeg de waarden hardop: leerling_id 3 in cijfers, leerling_id 3 in leerlingen: dat is Daan. Wie afhaakt, ziet eerst de blauwe rijen van slide 4 terug.
Verbinding: de blauwe rijen van slide 4 en de ON-regel zijn twee weergaven van hetzelfde zoeken.
Klik 3 (regel 1): "Nu mag ik kolommen uit allebei de tabellen kiezen. Ik schrijf er de tabelnaam voor, want leerling_id bestaat in twee tabellen."
Klik 4 (regel 5): "WHERE doet wat het al deed: alleen de onvoldoendes."
Nog niet: de tweede JOIN (volgende stap) en wat er gebeurt met rijen zonder partner.
-->

---
clicks: 1
---

# Wat komt er na ON?

```sql
SELECT leerlingen.voornaam, cijfers.cijfer
FROM cijfers
JOIN leerlingen
  ON ...
```

<Keuze :opties="['cijfers.cijfer = leerlingen.klas', 'cijfers.leerling_id = leerlingen.leerling_id', 'leerlingen.voornaam = cijfers.cijfer_id', 'cijfers.cijfer_id = leerlingen.leerling_id']" :goed="1" />

<!--
CONTROLE 1 (0:17 tot 0:19). Doel 2. Wisbordjes, tegelijk omhoog, dan klikken.
Goed: B. De verwijzing in cijfers is gelijk aan de primaire sleutel in leerlingen.
Wie A of C kiest, laat de sleutels los en vergelijkt kolommen die niets met elkaar te maken hebben. Terug naar de blauwe rijen van slide 4: "Waarmee zocht je Daan?"
Wie D kiest, pakt twee sleutels van verschillende dingen: cijfer_id is het nummer van het cijfer, niet van de leerling. Vraag: "Welk nummer zegt wie het cijfer haalde?"
Minder dan 80% goed: slide 4 nog eens, nu met de vraag "welke twee kolommen hebben dezelfde waarde in de blauwe rijen?"
CONTROLE 1b en 1c op het wisbordje: "Is WHERE cijfers.cijfer < 5.5 de regel die zegt welke rijen bij elkaar horen, ja of nee?" Goed: nee, dat is WHERE en dat kiest rijen; de koppelregel staat na ON. Wie ja zegt, verwart WHERE met ON. Dan: "Verandert een JOIN de tabel cijfers, ja of nee?" Goed: nee, het resultaat is een antwoord en geen nieuwe tabel.
-->

---

# Een derde tabel: nog een JOIN erbij

```sql {all|4|2|1}{lines:true}
SELECT leerlingen.voornaam, vakken.naam, cijfers.cijfer
FROM cijfers
JOIN leerlingen ON cijfers.leerling_id = leerlingen.leerling_id
JOIN vakken ON cijfers.vak_id = vakken.vak_id
WHERE cijfers.cijfer < 5.5;
```

<!--
UITLEG stap 2 (0:19 tot 0:22). Eén nieuw idee: nog een JOIN met hetzelfde patroon. Geen nieuwe regel.
Bij aankomst: "Dit is de volledige vraag: voornaam, vak en cijfer. Het is weer de query van de zoektocht van net."
Klik 1 (regel 4): "Ik wil ook de naam van het vak. Dat staat in vakken. Zelfde patroon: JOIN, dan ON. Dit keer is de verwijzing vak_id, want cijfers kent het vak alleen met een nummer."
Klik 2 (regel 2): "cijfers blijft het startpunt: de tabel in het midden, waar beide nummers staan."
Klik 3 (regel 1): "En in SELECT kies ik uit alle drie."
Resultaat op het bord zetten: Daan Wiskunde 4,5; Milan Wiskunde 5,0; Ravi Engels 4,0; Ravi Informatica 5,0. Dezelfde rijen als op slide 4.
-->

---
clicks: 1
---

# Welke ON-regel geeft de vaknaam bij elk cijfer?

```sql
FROM cijfers
JOIN vakken
  ON ...
```

<Keuze :opties="['leerlingen.klas = vakken.docent', 'cijfers.cijfer = vakken.vak_id', 'cijfers.vak_id = vakken.vak_id', 'vakken.naam = leerlingen.voornaam']" :goed="2" />

<!--
CONTROLE 2 (0:22 tot 0:23). Doel 1 en 2. Wisbordjes, dan klikken.
Goed: C. Zelfde patroon als bij leerlingen: de verwijzing (vak_id in cijfers) gelijk aan de primaire sleutel (vak_id in vakken).
Wie B kiest, vergelijkt een cijfer met een nummer. Beide kolommen zijn getallen, maar ze betekenen iets anders: dat vindt de database niet erg, de uitkomst is gewoon fout.
Wie A of D kiest, snapt het idee van de sleutel niet. Terug naar slide 4, klik 3: "Welk getal in cijfers verwijst naar vakken?"
CONTROLE 2b op het wisbordje: "Is Sam (leerling_id 1) de partner van het cijfer met leerling_id 3, ja of nee?" Goed: nee, de partner heeft dezelfde sleutelwaarde, en dat is Daan. Wie ja zegt, ziet elke rij als partner.
-->

---
clicks: 1
---

# Hoeveel rijen telt dit resultaat? Er zijn 8 leerlingen.

```sql
SELECT leerlingen.voornaam, COUNT(*) AS aantal
FROM leerlingen
JOIN cijfers
  ON cijfers.leerling_id = leerlingen.leerling_id
GROUP BY leerlingen.voornaam;
```

<Keuze :opties="['7', '8', '24', '4']" :goed="0" />

<!--
CONTROLE 3 (0:23 tot 0:26). Doel 3. Eerst voorspellen: veel leerlingen zeggen 8. Zet de wisbordjes omhoog, tel de letters, dan pas klikken.
Goed: A (7). Fenna heeft nog geen cijfers. Er is geen cijfers-rij met leerling_id 8, dus er is geen paar, en dus geen resultaatrij.
Wie B kiest, ziet de leerlingentabel en negeert de JOIN. Wie C kiest, telt alle cijfers. Wie D kiest, telt de vakken.
Vraag na de klik: "Waar is Fenna gebleven?" en laat een leerling het zeggen in eigen woorden.
Vraag daarna: "Er komt een tweede Sam bij, met één cijfer. Hoeveel rijen met Sam zie je dan?" Eén, met 5: de database telt beide Sams bij elkaar. Een voornaam is geen primaire sleutel (C5.1). Hier gaat het goed, omdat elke voornaam één keer voorkomt.
Dit is een verrassing, geen fout: een JOIN houdt alleen rijen met een partner. Slide 12 zegt het.
-->

---
layout: statement
build: words
---

# Na een JOIN blijven alleen rijen <Marker>met een partner</Marker> over

<!--
UITLEG stap 3 (0:26). Het nieuwe idee in één zin: een rij zonder partner valt weg. Dit heet een inner join; JOIN is hetzelfde als INNER JOIN.
Havo: dit is de stof. Havo hoeft de volgende slide alleen te volgen. Wat een inner join kost: een leerling zonder cijfers (of een vak zonder cijfers) ontbreekt in het antwoord.
Vwo: de volgende slide is voor jullie.
-->

---

# Vwo: met LEFT JOIN blijft Fenna staan

```sql {all|2-4|1}{lines:true}
SELECT leerlingen.voornaam, COUNT(cijfers.cijfer_id) AS aantal
FROM leerlingen
LEFT JOIN cijfers
  ON cijfers.leerling_id = leerlingen.leerling_id
GROUP BY leerlingen.voornaam;
```

Fenna krijgt 0. Met `COUNT(*)` kreeg ze 1.

<!--
UITLEG stap 3, vwo (0:26 tot 0:29). Havo kijkt mee. LEFT JOIN is geen havostof. In een havoklas sla je deze slide over.
Bij aankomst (alles): "Dit is dezelfde telling als op slide 11, maar met LEFT JOIN."
Klik 1 (regel 2 tot 4): "LEFT JOIN: alle rijen van de tabel links (leerlingen), ook zonder partner. De rij zonder partner krijgt lege waarden voor de kolommen van cijfers."
Klik 2 (regel 1): "Daarom tel ik cijfers.cijfer_id: die is leeg bij Fenna, en COUNT van een kolom telt lege waarden niet. COUNT(*) telt de rij zelf, en dan krijgt Fenna 1."
Resultaat: 8 rijen, Fenna 0. Havo: zeg dat het bestaat en dat het er is voor als je ook de leerlingen zonder cijfers wilt zien.
-->

---
clicks: 1
---

# Hoeveel rijen verwacht je bij opdracht 2c?

Welke docent, welk vak en welk cijfer horen bij Ravi?

<Keuze :opties="['2', '3', '4', '8']" :goed="1" />

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:29 tot 0:35). Werkblad opdracht 2.
Eerst een minuut alleen: de voorspelvraag (Daan 4,5; Milan 5,0; Ravi 4,0; Ravi 5,0) en de aanpasvraag (AND cijfers.datum > '2026-10-31': Ravi 5,0).
2a ik doe: de cijfers van Noor met de vaknaam. Ik schrijf de query op het bord en zeg de zinnen van slide 7 en 9 hardop.
2b wij doen: Informatica-cijfers met voornaam, hoogste cijfer bovenaan. De klas zegt de regels voor; ik schrijf. Help wie twijfelt met een vraag: "Wat weet je nu al?"
2c jij doet: alleen, op papier, 2 minuten. Dan op het wisbordje: hoeveel rijen verwacht je? Dan klikken.
Goed: B (3). Ravi heeft drie cijfers: Engels 4,0 en twee keer Informatica. Eén resultaatrij per cijfer.
Wie 2 zegt, telt alleen de onvoldoendes of de vakken. Wie 8 zegt, telt de leerlingen of vergeet de ON-regel (zie opdracht 3b).
Minder dan 80% goed: 2c samen op het bord opbouwen voor ik de klas loslaat.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 3a tot en met 3c, 4a tot en met 4c
- Vwo: 3b tot en met 3e, 5a tot en met 5c
- Alleen, op papier, eerst zonder hulp
- Vast? Lees een hint, dan je buur

Klaar? Dan 4d (havo) of 5d (vwo).

Thuis havo: 3d, 3e en 6. Thuis vwo: 6.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Begin pas als controle 4 goed ging. Anders doe ik eerst 2c klassikaal op het bord.
Ik zeg de zes punten: wat (de route), hoe (alleen, op papier, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (4d of 5d).
Wie bij controle 3 of 4 onder de balk zat, werkt eerst met mij aan 2c of 3a. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat het aantal rijen klopt?".
Op papier. Een computer opstarten kost zo drie minuten: dat is huiswerk, met de database van C5.1 tot en met C5.3.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
-->

---

# Laat zien wat je meeneemt

1. Maak af: `FROM cijfers JOIN vakken ON ...`
2. Wat doet de regel na ON?
3. Staat Fenna, zonder cijfers, in het resultaat van een JOIN? Waarom?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
1 is doel 1: cijfers.vak_id = vakken.vak_id. 2 is doel 2: de regel zegt welke rijen bij elkaar horen: de sleutel in de ene tabel is gelijk aan de sleutel in de andere. 3 is doel 3: nee, ze heeft geen partner. Vwo: en met LEFT JOIN wel.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 3 goed, dan begin ik C5.5 met één voorbeeld waarbij een JOIN een leerling laat verdwijnen.
-->

---
layout: end
---

# Nu bedenk je de vraag zelf

Volgende les: een practicum

<!--
AFSLUITING (0:49). Vooruitblik op C5.5. Tot nu toe kreeg je de vraag. In het practicum krijg je een vraag in gewone woorden, op een grotere database, en bedenk je zelf welke tabellen en welke query erbij horen.
-->
