---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H2.4 Eindopdracht: model, database en verantwoording"
info: Informatica havo/vwo, keuzethema H Databases, subdomein H2 Databaseparadigma's.
layout: cover
transition: slide-left
---

# Eindopdracht databases

Model, database en verantwoording

<!--
Les H2.4, de eindopdracht die het thema Databases afsluit. Vorige les: H2.3 (practicum, repaircafé). Dit is de laatste les van thema H.
Klaarleggen: werkblad H2.4 (één per leerling, ze bewaren het tot het inleveren), de bijlage met de vier situatiekaarten, computers (één per leerling) met bouw.py van H2.3 (daar staat cafe.db; voor deze les mag het bestand eigen naam krijgen: zie lesplan), wisbordjes, briefjes voor het exit-ticket, een pen om af te tekenen.
Beslis vooraf: de inleverdatum, en of een AI-hulp mag (zie de antwoorden van D1.25, de twee keuzes). Zeg beide bij slide 7.
Dit is een individuele opdracht. De les is het begin: model afgetekend en de eerste tabellen; de rest is thuis.
-->

---
clicks: 1
---

# Vaste kolommen, regels, veel tellen. Welke vorm?

<Keuze :opties="['Tabellen (relationeel)', 'Documenten', 'Een graaf', 'Maakt niet uit']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit H2.1 en H2.2: welk paradigma past bij welke toepassing. Het repaircafé van vorige les: elke reparatie dezelfde gegevens, tellen per vrijwilliger, regels die de database bewaakt.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna klikken.
Goed is A. Wie B kiest, denkt aan gegevens die per ding verschillen: dat hadden we hier niet. Wie C kiest, denkt aan "wie kent wie via wie": niet de hoofdvraag van het café. Wie D kiest: het maakt wel uit, en vandaag leer je zeggen waarom.
Tweede vraag mondeling, uit H1.3: "Wat is een tussentabel, en wanneer heb je er een nodig?" (een tabel met twee verwijzingen, bij een veel-op-veel verband; ze bewaart ook de gegevens van de combinatie). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Ik heb dit straks nodig bij mijlpaal 1.
Brug: "Vorige les bouwde je het café. Vandaag moet je ook kunnen uitleggen waarom een tabel hier goed is. Kijk naar twee uitleggen."
-->

---

# Welke uitleg overtuigt?

**A.** "Ik kies een relationele database, want dat is het makkelijkst. Een documentdatabase is slechter."

**B.** "Het café legt van elke reparatie dezelfde zes gegevens vast en telt per vrijwilliger. Dat past op vaste kolommen. Wil het later foto's per reparatie, dan past dat slecht. Daarom tabellen, en foto's naast de tabellen."

<!--
ONTDEKKEN (0:03 tot 0:05). CONTROLE 1: A of B, zonder norm. Werkblad opdracht 1.
Lees beide voor. Iedereen schrijft A of B op het wisbordje en steekt op. Verwacht: bijna iedereen B. Vraag twee leerlingen: "Wat doet B wat A niet doet?" Laat ze eerst in eigen woorden zeggen; schrijf hun woorden op het bord. Noem nog geen naam voor wat B doet.
Dan zeg ik: "Zoek in B de zinnen. Welke zin zegt wat het café nodig heeft? Welke zegt wat goed gaat? Welke zegt wat het kost?" Daarvoor klikken we op de volgende slide.
-->

---
clicks: 4
---

# Wat doet uitleg B wat A niet doet?

<script setup lang="ts">
const delen = [
  { soort: 'Eis', tekst: 'Het café legt van elke reparatie dezelfde zes gegevens vast en telt per vrijwilliger en per ruimte.' },
  { soort: 'Voordeel', tekst: 'Dat past op vaste kolommen en JOINs, en de database bewaakt zelf dat een reparatie bij een bestaande vrijwilliger hoort.' },
  { soort: 'Prijs', tekst: "Het kost flexibiliteit: wil het café later foto's of vrije opmerkingen per reparatie, dan passen die slecht in vaste kolommen." },
  { soort: 'Keuze', tekst: 'Daarom kies ik tabellen, en bewaar ik opmerkingen later als losse documenten naast de tabellen.' },
]
</script>

<Afweging :delen="delen" />

<!--
ONTDEKKEN (0:05 tot 0:08). Voorspellen vóór elke klik: "Welke zin zegt wat het café nodig heeft?" Een leerling wijst aan, dan klik.
Klik 1: de eis. Staat in de situatie, niet in het paradigma. Klik 2: het voordeel, gekoppeld aan die eis. Klik 3: de prijs: wat dit paradigma niet goed kan, voor deze situatie. Klik 4: de keuze, met een uitweg.
Vraag: "Wat ontbreekt in A?" Alles: A noemt geen eis, geen reden en geen prijs. "Slechter" zegt niet waarvoor.
De klas let op welke zin oplicht en in welke kleur. Een leerling verklaart waarom die zin bij dat deel hoort.
Zeg nog niets over de naam. Eerst één vraag: "Kan B ook zeggen: kies documenten?" Ja, met een andere eis. Dan is de afweging anders, niet de vorm.
-->

---
layout: statement
---

# Een afweging heeft vier delen

Eis, voordeel, prijs en keuze. Zonder prijs is het reclame.

<!--
ONTDEKKEN, de naam (0:08 tot 0:09). De afweging: een eis uit de situatie, het voordeel van een paradigma, de prijs ervan, en de keuze die daaruit volgt.
Dit is wat de eindterm vraagt: een paradigma beschrijven én afwegen. Beschrijven is wat H2.1 deed; afwegen is vandaag.
Waarom de prijs: elk paradigma maakt een soort vraag makkelijk en een andere moeilijk. Wie alleen voordelen noemt, heeft niet gewogen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitwerken: situatie tot model en tabellen
- Aanwijzen: de vier delen van een afweging
- Bepalen: het niveau van een tekst

</Stagger>

<!--
DOELEN (0:09 tot 0:10). Bewust na de ontdekking.
Waarom dit ertoe doet: dit is de afsluiting van het thema. Je laat zien dat je een database kunt maken én kunt zeggen waarom deze vorm past. Dat is wat een opdrachtgever van je vraagt.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 controleren we bij controle 4 en mijlpaal 1. Doel 2 bij controle 2. Doel 3 bij controle 3. Alle drie in het exit-ticket.
-->

---

# Jouw opdracht: model, database, verantwoording

- Kies een situatie van de kaarten
- Teken het model en bouw de database
- Beantwoord drie vragen met SELECT
- Schrijf je verantwoording met afweging

<!--
DE OPDRACHT (0:10 tot 0:12). Werkblad: de opdracht en de vier situatiekaarten (Padelclub, Dierenopvang, Schoolradio, Boekenruilkast). Een eigen situatie mag, als ik hem vóór het einde van de les goedkeur: minstens drie entiteiten, één veel-op-veel verband met een tussentabel, drie vragen.
Je werkt alleen. Hulp vragen om iets te begrijpen mag altijd; code van een ander neem je niet over; je moet elke regel kunnen uitleggen (regel 3 van het werkblad). Hier zeg ik ook of een AI-hulp mag en waarvoor (zie lesplan).
Inleveren: de afgesproken dag. Wat je inlevert: model, tabellen.sql met rijen, de uitvoer van je vragen en foute rijen, en je verantwoording.
-->

---

# Vier stappen, één afgetekend in de les

<script setup lang="ts">
const stappen = [
  { titel: 'Het model', tijd: 'in de les, 12 min', tekent: 'docent' },
  { titel: 'De database draait', tijd: 'start in de les', tekent: 'jezelf, met bewijs' },
  { titel: 'Vragen en foute rijen', tijd: 'thuis', tekent: 'jezelf, met bewijs' },
  { titel: 'De verantwoording', tijd: 'thuis', tekent: 'jezelf, met bewijs' },
]
</script>

<Mijlpalen :nu="0" :stappen="stappen" />

<!--
DE PLANNING (0:12 tot 0:13). Vier mijlpalen. Alleen mijlpaal 1 teken ik in de les af: zonder model geen database. De andere drie zijn thuis; je plakt het bewijs (de uitvoer van bouw.py) in je werkblad. Ik controleer het bij het inleveren.
Plan van huis: mijlpaal 2 en 3 samen ongeveer 35 minuten (havo) of 50 (vwo), mijlpaal 4 ongeveer 25 (havo) of 35 minuten (vwo). Verdeel dat over de dagen tot de inleverdatum; zet de dagen op de planning van het werkblad.
Bij elke mijlpaal komt dit plaatje terug (nu 1, 2, 3, 4).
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
DE BEOORDELING (0:13 tot 0:15). Zes onderdelen met een weging, samen 100. Per onderdeel vier niveaus: 0 nog niet, 1 begin, 2 op niveau, 3 sterk. Alles op niveau 2 is een 7,0. De niveaus staan in het werkblad; lees ze nu niet voor.
Eén ding noem ik wel: de afweging telt even zwaar als de database. Wie de afweging overslaat, laat een vijfde van de punten liggen.
Laat de klas twee onderdelen kiezen en zeggen wat ze denken dat niveau 3 is. Dat doen we bij controle 3.
-->

---
clicks: 4
---

# Zo schrijf ik een afweging, hardop

<script setup lang="ts">
const delen = [
  { soort: 'Eis', tekst: 'Het café wil weten welke bezoekers elkaar kennen via dezelfde vrijwilliger, over meerdere stappen.' },
  { soort: 'Voordeel', tekst: 'In een graaf is zo’n vraag een wandeling langs lijnen: bezoeker, vrijwilliger, bezoeker.' },
  { soort: 'Prijs', tekst: 'Tellen per vrijwilliger of per ruimte is lastiger, en regels zoals "een reparatie hoort bij een bestaande vrijwilliger" bewaakt een graafdatabase meestal minder streng.' },
  { soort: 'Keuze', tekst: 'Daarom kies ik tabellen voor het café, en een graaf alleen als "wie kent wie" de hoofdvraag wordt.' },
]
</script>

<Afweging :delen="delen" bouw />

<!--
VOORDOEN (0:15 tot 0:19). Hardop denken. Nu voor een ander paradigma: een graaf, voor het repaircafé van vorige les.
Klik 1: "Ik begin niet bij het paradigma. Ik begin bij wat het café wil, en ik gebruik de drie vragen van H2.2. Stel dat het wil weten welke bezoekers elkaar kennen via dezelfde vrijwilliger. Dat is mijn eis. Hij staat in de situatie."
Klik 2: "Nu het voordeel van een graaf, voor deze eis: bezoeker, vrijwilliger, bezoeker is gewoon twee lijnen volgen. In tabellen was het twee JOINs en een vergelijking."
Klik 3: "Nu de prijs. Dit is het deel dat ik moet durven schrijven. Wat wordt moeilijker? Tellen per vrijwilliger en per ruimte, de vragen die het café echt had. En de regels van vorige les: dat zijn de regels van de tabellen. Ik schrijf 'meestal', want het hangt van het systeem af." Bij H2.2 hoorde dit bij vraag 2 (wat gebeurt het vaakst) en vraag 3 (hoe erg is een tegenspraak).
Verbinding: ik zet elk deel naast een van de drie vragen van H2.2: de eis uit vraag 1 en 2, de prijs uit vraag 2 en 3.
Klik 4: "De keuze volgt uit eis, voordeel en prijs. Ik laat zien wanneer ik van mening zou veranderen: als 'wie kent wie' de hoofdvraag wordt."
-->

---
clicks: 1
---

# Welke zin is de prijs?

Een padelclub overweegt documenten in plaats van tabellen.

<Keuze :opties="['Een reservering heeft altijd een speler en een baan.', 'Een document per speler is makkelijk te lezen.', 'Een baan wijzigen betekent alle documenten aanpassen.', 'Daarom kies ik tabellen.']" :goed="2" />

<!--
CONTROLE 2 (0:19 tot 0:20). Doel 2. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is C: een gegeven dat in veel documenten staat, moet je op veel plekken wijzigen. Dat is de prijs.
A is de eis. B is het voordeel. D is de keuze.
Minder dan 80% goed: slide 4 terug en laat de klas de vier kleuren benoemen; vraag bij elke zin: "Wat het kost, of wat het oplevert?"
-->

---
clicks: 1
---

# Welk niveau heeft deze afweging?

"Ik kies tabellen, want die zijn makkelijk."

<Keuze :opties="['Niveau 0', 'Niveau 1', 'Niveau 2', 'Niveau 3']" :goed="1" />

<!--
CONTROLE 3 (0:20 tot 0:21). Doel 3. Onderdeel "Afweging tussen paradigma's": 0 geen afweging; 1 noemt een voordeel zonder de situatie; 2 eis uit de situatie, voordeel én prijs; 3 ook een keuze met wat er verandert als de situatie groeit. De tekst staat in het werkblad (rubric).
Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is B: één voordeel ("makkelijk"), geen eis uit de situatie, geen prijs. Wie A kiest: er is wel iets. Wie C kiest: zoek de eis en de prijs. Wie D kiest, rekent de keuze mee.
Laat een leerling zeggen wat er nodig is voor niveau 2. Antwoord: de eis, en de prijs.
Minder dan 80% goed: lees de niveaus van onderdeel 5 op het werkblad hardop.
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
CONTROLE 4 (0:21 tot 0:22). Doel 1. De vragentest uit H2.3, nu kort. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is C: er is geen adoptant in het model; het pad stopt bij adopties, er is geen verwijzing naar adoptanten.
A, B en D gebruiken alleen dieren en adopties. Wie A, B of D kiest: dat doet de vragentest niet; volg het pad.
Minder dan 80% goed: teken de twee tabellen en het pad van vraag C op het bord. Zeg: "De werkwijze van H2.3 geldt ook nu: eerst vragen, dan model."
Daarna: "Pak de situatiekaarten. Computers nog dicht."
-->

---

# Stap 1: kies een situatie, teken het model

<Mijlpalen :nu="1" :stappen="[{ titel: 'Het model', tijd: 'in de les, 12 min', tekent: 'docent' }, { titel: 'De database draait', tijd: 'start in de les', tekent: 'jezelf, met bewijs' }, { titel: 'Vragen en foute rijen', tijd: 'thuis', tekent: 'jezelf, met bewijs' }, { titel: 'De verantwoording', tijd: 'thuis', tekent: 'jezelf, met bewijs' }]" />

- Kies een kaart, teken het model
- Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan buur, dan ik

<Timer :minuten="12" />

<!--
WERKTIJD, deel 1 (0:22 tot 0:34). Werkblad stap 1 en 2, alleen. Geen computer. Kiezen duurt drie minuten (wie twijfelt: de kaart die het dichtst bij het repaircafé ligt, Padelclub), het model negen.
Ik zeg de zes punten: wat (kiezen, model en vragentest), hoe (alleen; de eerste twee minuten zonder hulp), hoe lang (de timer, twaalf minuten), hulp (hulpkaart, buur, ik), het werk (ik teken mijlpaal 1 af; de rest is bewijs in je werkblad en inleveren op de afgesproken dag) en klaar (een vierde vraag van jezelf).
Wie bij controle 3 of 4 fout had, werkt eerst met mij aan het model van de Padelclub. Ik vraag "Wat is je volgende stap?" en bij de tabellen "Hoe controleer je dat?".
Ik loop langs en teken mijlpaal 1 af als: drie entiteiten met sleutel, 1 en N op de goede plek, de tussentabel herkend en met eigen gegevens (datum), de drie vragen elk een pad dat doorloopt. Wat ik zie en vraag staat in het lesplan.
Wie afgetekend is, begint met stap 3 (het model omzetten in tabellen op papier, met de regels). Een eigen situatie keur ik nu goed of af.
-->

---

# Stap 2: begin met de database

<Mijlpalen :nu="2" :stappen="[{ titel: 'Het model', tijd: 'in de les, 12 min', tekent: 'docent' }, { titel: 'De database draait', tijd: 'start in de les', tekent: 'jezelf, met bewijs' }, { titel: 'Vragen en foute rijen', tijd: 'thuis', tekent: 'jezelf, met bewijs' }, { titel: 'De verantwoording', tijd: 'thuis', tekent: 'jezelf, met bewijs' }]" />

- Schrijf tabellen.sql met regels
- Typ nieuw, dan @tabellen.sql
- Typ tabellen en lees de pijlen

<Timer :minuten="12" />

<!--
WERKTIJD, deel 2 (0:34 tot 0:46). Werkblad stap 3 en 4. Computers aan. Doel van deze twaalf minuten: de eerste twee tabellen draaien. De rest (rijen, derde tabel, vragen) is huiswerk.
Ik loop `tabellen.sql` regel voor regel na en laat de leerling elke regel voorlezen; haakt iemand af, dan doe ik de eerste tabel samen met hem.
Vaste route zoals in H2.3: tabellen.sql opslaan naast bouw.py, in bouw.py `nieuw` en `@tabellen.sql`, daarna `tabellen`. Lees de pijlen: elke verwijzing moet een pijl hebben.
Wie geen mijlpaal 1 heeft, maakt die eerst af; ik werk dan met die leerling, de rest bouwt door.
Wie alles draait, begint aan de rijen: minstens drie per basistabel en acht in de tussentabel.
-->

---

# Exit-ticket: drie vragen, alleen

1. Welke tabel is jouw tussentabel, en waarom?
2. Schrijf de eis van je afweging.
3. Welk onderdeel is nu je zwakste?

<!--
AFSLUITING (0:46 tot 0:50). Op een briefje, alleen, naam erop, inleveren bij de deur.
1 (doel 1): de leerling noemt de tabel met twee verwijzingen en zegt dat een veel-op-veel verband erachter zit (bijvoorbeeld reserveringen tussen spelers en banen). Fout: een tabel met alleen eigen gegevens.
2 (doel 2): één zin die uit de situatie komt ("De club telt reserveringen per baan"), en geen paradigmakenmerk ("tabellen zijn handig"). 
3 (doel 3): een onderdeel uit de beoordeling van het werkblad, met één actie voor thuis.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 1 goed, dan voer ik voor het inleveren een gesprek van twee minuten met die leerlingen.
Zeg tot slot: de inleverdatum en wat er in moet (zie werkblad stap 7), en dat de planning in het werkblad bij elke mijlpaal een datum krijgt.
-->

---
layout: end
---

# De eindopdracht is begonnen

Maak mijlpaal 2 tot en met 4 thuis af

<!--
VOORUITBLIK (0:49 tot 0:50). Dit sluit thema H af: model, database en afweging. Er is geen volgende les in dit thema (H3 is vwo-stof). De inleverdatum en de wijze van inleveren staan op het werkblad (door mij ingevuld).
-->
