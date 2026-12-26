---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H2.4 Eindopdracht: je eigen database ontwerpen en bouwen"
info: Informatica havo/vwo, keuzethema H Databases, subdomein H2 Databaseparadigma's.
layout: cover
---

# Eindopdracht: je eigen database

Bouwen is stap één. Kun je ook uitleggen waarom zo?

<!--
Les H2.4, de eindopdracht van H1 en H2. Vorige les: H2.3 (practicum, repaircafé). Volgende les: H3.1 (linked data).
Ik leg klaar: werkblad H2.4 (één per leerling, ze bewaren het tot het inleveren), de bijlage met de vier situatiekaarten, computers (één per leerling) met bouw.py van H2.3 (het bestand heet daar cafe.db; dat maakt niet uit), wisbordjes, briefjes voor het exit-ticket en naamstokjes.
Ik beslis vooraf over de inleverdatum en over of een AI-hulp mag. De twee keuzes staan in de antwoorden van D1.25 (Practicum afronden), bij "Een keuze die ik vooraf maak". Voorstel voor deze opdracht: alleen als uitleg, met een regel in het logboek. Ik zeg datum en keuze bij slide 7.
Dit is een individuele opdracht. De les is het begin: de buur loopt het model na en de eerste tabellen staan. De rest doen de leerlingen thuis.
-->

---
clicks: 1
---

# Vaste kolommen, regels, veel tellen. Welke vorm?

<Keuze :opties="['Tabellen (relationeel)', 'Documenten', 'Een graaf', 'Maakt niet uit']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit H2.1 en H2.2: welke soort database past bij welke toepassing. Het repaircafé van vorige les: elke reparatie dezelfde gegevens, tellen per vrijwilliger, regels die de database afdwingt.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is A. Wie B kiest, denkt aan gegevens die per ding verschillen: dat hadden we hier niet. Wie C kiest, denkt aan "wie kent wie via wie": niet de hoofdvraag van het café. Wie D kiest, vergeet dat het wel uitmaakt. Vandaag leer je zeggen waarom.
Tweede vraag mondeling, uit H1.3: "Wat is een tussentabel, en wanneer heb je er een nodig?" (een tabel met twee verwijzingen, bij een veel-op-veel verband; ze bewaart ook de gegevens van de combinatie). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Ik heb dit straks nodig bij mijlpaal 1.
Ik zeg: "Vorige les bouwde je het café. Vandaag moet je ook kunnen uitleggen waarom een tabel hier goed is. We lezen eerst twee voorbeelden van uitleg."
-->

---

# Welke uitleg overtuigt?

**A.** "Ik kies een relationele database, want dat is het makkelijkst. Een documentdatabase is slechter."

**B.** "Het café legt van elke reparatie dezelfde zes gegevens vast en telt per vrijwilliger. Dat past op vaste kolommen. Wil het later foto's per reparatie, dan past dat slecht. Daarom tabellen, en foto's naast de tabellen."

Schrijf A of B op.

<!--
ONTDEKKEN (0:03 tot 0:05). CONTROLE 1: A of B, zonder norm. Alleen wisbordjes: het werkblad deel ik pas uit bij slide 7.
Ik lees beide voor. Iedereen schrijft A of B op het wisbordje en steekt dat omhoog. Ik verwacht dat bijna iedereen B kiest. Ik vraag twee leerlingen: "Wat doet B wat A niet doet?" Ze zeggen het eerst in eigen woorden en ik schrijf hun woorden op het bord. Ik noem nog geen naam voor wat B doet.
Dan zeg ik: "Zoek in B de zinnen. Welke zin zegt wat het café nodig heeft? Welke zegt wat goed gaat? Welke zegt wat het kost?" Dat zien we op de volgende slide.
-->

---
clicks: 4
---

# Wat doet uitleg B wat A niet doet?

<script setup lang="ts">
const delen = [
  { soort: 'Eis', tekst: 'Het café legt van elke reparatie dezelfde zes gegevens vast en telt per vrijwilliger.' },
  { soort: 'Voordeel', tekst: 'Dat past op vaste kolommen.' },
  { soort: 'Prijs', tekst: "Wil het later foto's per reparatie, dan past dat slecht." },
  { soort: 'Keuze', tekst: "Daarom tabellen, en foto's naast de tabellen." },
]
</script>

<Afweging :delen="delen" />

<!--
ONTDEKKEN (0:05 tot 0:08). Vóór elke klik voorspelt de klas: "Welke zin zegt wat het café nodig heeft?" Een leerling wijst aan en daarna klik ik.
Klik 1: de eis. Staat in de situatie, niet in het paradigma. Klik 2: het voordeel, gekoppeld aan die eis. Klik 3: de prijs, dus wat dit paradigma voor deze situatie niet goed kan. Klik 4: de keuze, met een uitweg.
Ik vraag: "Wat ontbreekt in A?" Alles: A noemt geen eis, geen reden en geen prijs. "Slechter" zegt niet waarvoor.
De klas let op welke zin oplicht en welke naam erbij komt. Een leerling legt uit waarom die zin bij dat deel hoort.
Ik zeg nog niets over de naam. Eerst één vraag: "Kan B ook zeggen: kies documenten?" Ja, met een andere eis. Dan is de afweging anders, niet de vorm.
-->

---
layout: statement
---

# Een afweging heeft vier delen

Eis, voordeel, prijs en keuze. Zonder prijs is het geen afweging.

<!--
ONTDEKKEN, de naam (0:08 tot 0:09). De afweging: een eis uit de situatie, het voordeel van een paradigma, de prijs ervan, en de keuze die daaruit volgt.
Dit is wat de eindterm vraagt: een paradigma beschrijven én afwegen. Beschrijven deed H2.1; afwegen doen we vandaag.
Waarom de prijs: elk paradigma maakt een soort vraag makkelijk en een andere moeilijk. Wie alleen voordelen noemt, heeft niet gewogen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een situatie uitwerken tot model en tabellen
- De vier delen van een afweging aanwijzen
- Het niveau van een tekst bepalen

</Stagger>

<!--
DOELEN (0:09 tot 0:10). De doelen komen na de ontdekking.
Waarom dit ertoe doet: dit is de afsluiting van het thema. Je laat zien dat je een database kunt maken én kunt zeggen waarom deze vorm past. Dat vraagt een opdrachtgever van je.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 controleren we bij controle 4 en mijlpaal 1. Doel 2 bij controle 2. Doel 3 bij controle 3. Alle drie in het exit-ticket.
-->

---

# Jouw opdracht: model, database, verantwoording

- Kies een situatie uit de bijlage
- Teken het model en bouw de database
- Beantwoord drie vragen met SELECT
- Leg uit waarom: je verantwoording

<!--
DE OPDRACHT (0:10 tot 0:12). Nu deel ik het werkblad uit. Opdracht 1 en 2 doen ze thuis, vlak voor stap 6. Werkblad: de opdracht en de vier situatiekaarten (Padelclub, Dierenopvang, Schoolradio, Boekenruilkast). Een eigen situatie mag, als ik die vóór het einde van de les goedkeur: minstens drie entiteiten, één veel-op-veel verband met een tussentabel, drie vragen.
De leerlingen werken alleen. Hulp vragen om iets te begrijpen mag altijd. Code van een ander nemen ze niet over en ze moeten elke regel kunnen uitleggen (regel 3 van het werkblad). Hier zeg ik ook of een AI-hulp mag en waarvoor (zie het werkblad, regel 1).
Inleveren doen ze op de afgesproken dag. Ze leveren in: model, tabellen.sql met rijen, de uitvoer van je vragen en foute rijen, en je verantwoording.
-->

---

# Vier mijlpalen, de eerste doe je nu

<script setup lang="ts">
const stappen = [
  { titel: 'Het model', tijd: 'in de les, 12 min', tekent: 'je buur' },
  { titel: 'De database draait', tijd: 'start in de les', tekent: 'jezelf, met bewijs' },
  { titel: 'Vragen en foute rijen', tijd: 'thuis', tekent: 'jezelf, met bewijs' },
  { titel: 'De verantwoording', tijd: 'thuis', tekent: 'jezelf, met bewijs' },
]
</script>

<MijlpalenRij :nu="0" :stappen="stappen" />

<!--
DE PLANNING (0:12 tot 0:13). Er zijn vier mijlpalen. Mijlpaal 1 loopt de buur in de les na, want zonder model geen database. De andere drie doen de leerlingen thuis: ze plakken het bewijs (de uitvoer van bouw.py) in hun werkblad en ik controleer het bij het inleveren.
Thuis kost mijlpaal 2 en 3 samen ongeveer 35 minuten (havo) of 50 (vwo), en mijlpaal 4 ongeveer 25 (havo) of 35 minuten (vwo). De leerlingen verdelen dat over de dagen tot de inleverdatum en zetten die dagen op de planning van het werkblad.
Bij elke mijlpaal komt dit plaatje terug.
-->

---

# Zo wordt je werk beoordeeld

| Onderdeel | Weging |
| --- | --- |
| Model | 20 |
| Tabellen en geen dubbele gegevens | 15 |
| Database met regels | 20 |
| Vragen en foute rijen | 15 |
| Afweging tussen paradigma's | 20 |
| Verantwoording en eigen werk | 10 |

<!--
DE BEOORDELING (0:13 tot 0:14). Er zijn zes onderdelen met een weging, samen 100. Per onderdeel vier niveaus: 0 nog niet, 1 begin, 2 op niveau, 3 sterk. Alles op niveau 2 is een 7,0. De niveaus staan in het werkblad; ik lees ze nu niet voor.
Eén ding noem ik wel: de afweging telt even zwaar als de database. Wie de afweging overslaat, laat een vijfde van de punten liggen.
Ik laat de klas twee onderdelen kiezen en zeggen wat ze denken dat niveau 3 is. Dat doen we bij controle 3.
-->

---
clicks: 4
---

# Zo schrijf ik een afweging, hardop

<script setup lang="ts">
const delen = [
  { soort: 'Eis', tekst: 'Het café wil weten welke bezoekers elkaar kennen via dezelfde vrijwilliger, over meerdere stappen.' },
  { soort: 'Voordeel', tekst: 'In een graaf is zo’n vraag een wandeling langs lijnen: bezoeker, vrijwilliger, bezoeker.' },
  { soort: 'Prijs', tekst: 'Tellen per vrijwilliger of per ruimte is lastiger, en regels zoals "een reparatie hoort bij een bestaande vrijwilliger" dwingt een graafdatabase meestal minder streng af.' },
  { soort: 'Keuze', tekst: 'Daarom kies ik tabellen voor het café, en een graaf alleen als "wie kent wie" de hoofdvraag wordt.' },
]
</script>

<Afweging :delen="delen" bouw />

<!--
VOORDOEN (0:14 tot 0:18). Ik denk hardop, nu voor een ander paradigma: een graaf, voor het repaircafé van vorige les.
Klik 1: "Ik begin niet bij het paradigma. Ik begin bij wat het café wil, en ik gebruik de drie vragen van H2.2. Stel dat het wil weten welke bezoekers elkaar kennen via dezelfde vrijwilliger. Dat is mijn eis. Hij staat in de situatie."
Klik 2: "Nu het voordeel van een graaf, voor deze eis: bezoeker, vrijwilliger, bezoeker is gewoon twee lijnen volgen. In tabellen was het twee JOINs en een vergelijking."
Klik 3: "Nu de prijs. Dit is het deel dat ik moet durven schrijven. Wat wordt moeilijker? Tellen per vrijwilliger en per ruimte, de vragen die het café echt had. En de regels van vorige les: dat zijn de regels van de tabellen. Ik schrijf 'meestal', want het hangt van het systeem af." In H2.2 hoorde dit bij vraag 2 (wat gebeurt het vaakst) en vraag 3 (hoe erg is een tegenspraak).
Verbinding: ik zet elk deel naast een van de drie vragen van H2.2: de eis bij vraag 1 en 2, de prijs bij vraag 2 en 3.
Klik 4: "De keuze volgt uit eis, voordeel en prijs. Ik laat zien wanneer ik van mening zou veranderen: als 'wie kent wie' de hoofdvraag wordt."
Ik sluit af met: "Wie met de keuze begint, schrijft naar het antwoord toe."
-->

---
clicks: 1
---

# Welke zin is de prijs?

Een padelclub overweegt documenten in plaats van tabellen.

<Keuze :opties="['Een reservering heeft altijd een speler en een baan.', 'Een document per speler is makkelijk te lezen.', 'Een baan wijzigen betekent alle documenten aanpassen.', 'Daarom kies ik tabellen.']" :goed="2" />

<!--
CONTROLE 2 (0:18 tot 0:20). Doel 2. Eerst wij doen: de klas schrijft samen op het wisbordje de eis van een afweging voor tabellen in het repaircafé. Mijn hulp is een vraag: "Staat dit in de situatie of in het paradigma?" Goed: een zin uit de situatie, zoals "Het café telt per vrijwilliger". Daarna houdt de klas de wisbordjes tegelijk omhoog bij de vraag op de slide. Daarna klik ik.
Goed is C: een gegeven dat in veel documenten staat, moet je op veel plekken wijzigen. Dat is de prijs.
A is de eis. B is het voordeel. D is de keuze.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 4 en laat ik de klas de vier delen benoemen. Bij elke zin vraag ik: "Kost het iets of levert het iets op?"
Controle 2b, mondeling: "Is 'Tabellen zijn handig' een eis, ja of nee?" Goed: nee, want een eis is een zin uit de situatie. Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
-->

---
clicks: 1
---

# Welk niveau heeft deze afweging?

"Ik kies tabellen, want die zijn makkelijk."

<Keuze :opties="['Niveau 0', 'Niveau 1', 'Niveau 2', 'Niveau 3']" :goed="1" />

<!--
CONTROLE 3 (0:20 tot 0:21). Doel 3. Onderdeel "Afweging tussen paradigma's": 0 geen afweging; 1 noemt een voordeel zonder de situatie; 2 eis uit de situatie, voordeel én prijs, en een keuze; 3 ook wanneer je anders zou kiezen (als de situatie groeit of verandert). De tekst staat in het werkblad (rubric).
De klas houdt de wisbordjes tegelijk omhoog. Daarna klik ik.
Goed is B: één voordeel ("makkelijk"), geen eis uit de situatie, geen prijs. Wie A kiest, ziet over het hoofd dat er wel iets staat. Wie C kiest, zoekt de eis en de prijs niet. Wie D kiest, rekent de keuze mee.
Een leerling zegt wat er nodig is voor niveau 2. Het antwoord: de eis en de prijs.
Heeft minder dan 80% het goed, dan lees ik de niveaus van onderdeel 5 op het werkblad hardop voor.
Controle 3b, mondeling: "Is 'Ik kies tabellen, want die zijn makkelijk' een afweging, ja of nee?" Goed: nee, want er is geen eis en geen prijs.
-->

---
clicks: 1
---

# Welke vraag kan dit model niet aan?

```sql
dieren(dier_id, naam, soort)
adopties(adoptie_id, dier_id, datum)
```

<Keuze :opties="['Hoeveel dieren zijn geadopteerd?', 'Wanneer werd Fien geadopteerd?', 'Welke adoptant nam een konijn?', 'Hoeveel adopties waren er in november?']" :goed="2" />

<!--
CONTROLE 4 (0:21 tot 0:22). Doel 1. De vragentest uit H2.3, nu kort. De klas houdt de wisbordjes tegelijk omhoog. Daarna klik ik.
Goed is C: er is geen adoptant in het model. Het pad stopt bij adopties, want er is geen verwijzing naar adoptanten.
A, B en D gebruiken alleen dieren en adopties. Wie A, B of D kiest, volgt het pad niet.
Heeft minder dan 80% het goed, dan teken ik de twee tabellen en het pad van vraag C op het bord. Ik zeg: "De werkwijze van H2.3 geldt ook nu: eerst vragen, dan model."
Daarna zeg ik: "Pak de situatiekaarten. De computers blijven nog dicht."
-->

---

# Stap 1 en 2: kies en teken

<MijlpalenRij :nu="1" :stappen="[{ titel: 'Het model', tijd: 'in de les, 12 min', tekent: 'je buur' }, { titel: 'De database draait', tijd: 'start in de les', tekent: 'jezelf, met bewijs' }, { titel: 'Vragen en foute rijen', tijd: 'thuis', tekent: 'jezelf, met bewijs' }, { titel: 'De verantwoording', tijd: 'thuis', tekent: 'jezelf, met bewijs' }]" />

- Kies een situatie, teken het model
- Eerste twee minuten zonder hulp
- Vast? Eerst je buur. Klaar? Buur kijkt na

<Timer :minuten="12" />

<!--
WERKTIJD, deel 1 (0:22 tot 0:34). Werkblad stap 1 en 2, alleen. Geen computer. Kiezen duurt drie minuten (wie twijfelt, neemt de kaart die het dichtst bij het repaircafé ligt: Padelclub) en het model negen.
Ik zeg de zes punten: wat (kiezen, model en vragentest), hoe (alleen; de eerste twee minuten zonder hulp), hoe lang (de timer, twaalf minuten), hulp (buur, ik), het werk (je buur loopt mijlpaal 1 na; de rest is bewijs in je werkblad en inleveren op de afgesproken dag) en klaar (een vierde vraag van jezelf).
Wie bij controle 3 of 4 een fout antwoord had, werkt eerst met mij aan het model van de Padelclub. Ik vraag "Wat is je volgende stap?" en bij de tabellen "Hoe controleer je dat?".
Je buur loopt de punten van mijlpaal 1 met je na en zet een paraaf. De punten staan op het werkblad. Ik kijk naar de eigen situaties en naar wie bij controle 3 of 4 een fout had. Wat ik zie en vraag staat in het lesplan.
Wie een paraaf heeft, begint met stap 3 (het model omzetten in tabellen op papier, met de regels). Een eigen situatie keur ik nu goed of af.
-->

---

# Stap 3 en 4: begin met de database

<MijlpalenRij :nu="2" :stappen="[{ titel: 'Het model', tijd: 'in de les, 12 min', tekent: 'je buur' }, { titel: 'De database draait', tijd: 'start in de les', tekent: 'jezelf, met bewijs' }, { titel: 'Vragen en foute rijen', tijd: 'thuis', tekent: 'jezelf, met bewijs' }, { titel: 'De verantwoording', tijd: 'thuis', tekent: 'jezelf, met bewijs' }]" />

- Schrijf tabellen.sql met regels
- Typ in bouw.py: nieuw, @tabellen.sql
- Typ tabellen en lees de pijlen

<Timer :minuten="12" />

<!--
WERKTIJD, deel 2 (0:34 tot 0:46). Werkblad stap 3 en 4. Computers aan. Het doel van deze twaalf minuten: de eerste twee tabellen draaien. De rest (rijen, derde tabel, vragen) is huiswerk.
Ik loop `tabellen.sql` regel voor regel na en laat de leerling elke regel voorlezen. Haakt iemand af, dan doe ik de eerste tabel samen met die leerling.
De route is dezelfde als in H2.3: tabellen.sql opslaan naast bouw.py, in bouw.py `nieuw` en `@tabellen.sql` typen, en daarna `tabellen`. De leerlingen lezen de pijlen: elke verwijzing moet een pijl hebben.
Wie mijlpaal 1 niet heeft, maakt die eerst af. Ik werk dan met die leerling en de rest bouwt door.
Wie alles draaiend heeft, begint aan de rijen: 3 rijen in elk van de twee andere tabellen, 8 in de tussentabel.
-->

---

# Exit-ticket: drie vragen, alleen

1. Welke tabel is jouw tussentabel, en waarom?
2. Schrijf de eis van je afweging.
3. Welk onderdeel is je zwakste, en wat doe je?

Zet ook een foto van je model in de leeromgeving.

<!--
AFSLUITING (0:46 tot 0:49). Op een briefje, alleen, naam erop, inleveren bij de deur. De foto van het model staat dan al in de leeromgeving. Ik bekijk de foto's en laat ieder vóór het bouwen thuis weten of hij verder kan.
1 (doel 1): de leerling noemt de tabel met twee verwijzingen en zegt dat een veel-op-veel verband erachter zit (bijvoorbeeld reserveringen tussen spelers en banen). Fout: een tabel met alleen eigen gegevens.
2 (doel 2): één zin die uit de situatie komt ("De club telt reserveringen per baan") en geen paradigmakenmerk ("tabellen zijn handig").
3 (doel 3): een onderdeel uit de beoordeling van het werkblad, met één actie voor thuis.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 1 goed, dan voer ik voor het inleveren een gesprek van twee minuten met die leerlingen.
Tot slot zeg ik de inleverdatum en wat er in moet zitten (zie werkblad stap 7), en dat de planning in het werkblad bij elke mijlpaal een datum krijgt.
-->

---
layout: end
---

# De eindopdracht is begonnen

Maak mijlpaal 2 tot en met 4 thuis af

Afweging: havo één paradigma, vwo twee.

<!--
VOORUITBLIK (0:49 tot 0:50). Dit sluit H1 en H2 af: model, database en afweging. Hierna volgt linked data (H3.1), een apart onderwerp. De inleverdatum en de wijze van inleveren staan op het werkblad (door mij ingevuld).
-->
