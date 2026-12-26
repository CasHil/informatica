---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H1.1 Een database ontwerpen: entiteiten en verbanden"
info: Informatica havo/vwo, keuzethema H Databases, subdomein H1 Informatiemodellering.
layout: cover
---

# Een database ontwerpen

Eerst het plan, dan de tabellen

<!--
Les H1.1, de eerste les van thema H Databases. Er is geen vaste vorige les, want dit is een keuzethema en de kern eindigt bij C5.4. De volgende les is H1.2 (ER-diagram, je database tekenen).
Ik leg klaar: wisbordjes en stiften, werkblad H1.1 (één per leerling, dubbelzijdig), potloden en briefjes voor het exit-ticket. De les is op papier, dus er zijn geen computers nodig.
-->

---
clicks: 1
---

# In `cijfers` staat `leerling_id = 3`. Wat is dat?

<Keuze :opties="['De primaire sleutel van cijfers', 'Een verwijzing naar de tabel leerlingen', 'Het cijfer van de leerling', 'Een getal zonder betekenis']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit C5.1. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Wie A kiest, verwart de sleutel van de tabel zelf (cijfer_id) met de kolom die naar een andere tabel wijst. Wie C kiest, leest de kolomnaam niet. Wie D ziet geen verband met een andere tabel.
Daarna zeg ik: "In C5 stonden de tabellen er al. Iemand heeft ze eerst moeten bedenken. Vandaag doen we dat werk, en we beginnen bij een verhaal." Verbinding: de verwijzing leerling_id uit C5 begint hier als een verband in een verhaal.
Tweede vraag, mondeling, uit C2.1: "Een school bewaart gegevens van leerlingen. Noem één gegeven, en zeg bij welk ding het hoort." Een gegeven zoals het geboortejaar hoort bij het ding leerling. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het antwoord in eigen woorden herhalen. Wie het gegeven zelf als ding noemt, haalt ding en gegeven nog door elkaar.
-->

---

# Zes lessen: van verhaal tot database

- Les 1, 2: model bedenken en tekenen
- Les 3: model in tabellen zetten
- Les 4: dubbele gegevens voorkomen
- Les 5, 6: SQL bouwen, regels bewaken

<!--
OVERZICHT (0:03 tot 0:04). Eerste les van de unit, dus eerst de lijn van het geheel.
Ik zeg: "Aan het eind van deze zes lessen kun je een situatie omzetten in een model en een echte database bouwen. Het model komt eerst, want de tabellen volgen eruit." Vandaag is dat de eerste stap: entiteiten, attributen en verbanden.
-->

---

# Volleybalclub Smash: wat houdt de club bij?

Lees het verhaal op je werkblad. Schrijf op je wisbordje welke soorten dingen je ziet.

<!--
ONTDEKKEN (0:04 tot 0:07). Twee minuten lezen, dan schrijven op het wisbordje. Dit is de vaardigheid uit C2.1.
Ik laat een of twee leerlingen hun lijst voorlezen. Ik verwacht: lid, team, trainer, toernooi.
Noemt iemand "inschrijving", dan zeg ik: "Goed gezien, die komt straks terug." Noemt iemand "dinsdag" of "zaal", dan vraag ik: "Bewaart de club gegevens van de dag?" (nee, het is een gegeven van het team).
Ik zeg nog niets over namen als entiteit of attribuut.
-->

---

# Trek de lijnen op je werkblad

Opdracht 1a en 1b. Elk lid naar zijn team, elk team naar zijn trainer. Tel de lijnen bij elke naam.

<!--
ONTDEKKEN (0:07 tot 0:10). Werkblad opdracht 1, met potlood. Acht lijnen van lid naar team, drie van team naar trainer.
Is er tijd, dan doen we 1c (lid naar toernooi). Anders ziet de klas die lijnen op de volgende slides.
Ik loop rond en zeg niets over "één-op-veel". Vragen die helpen: "Hoeveel lijnen gaan er uit Sam?" "En uit Dames 1?" "Kan een lid in twee teams?"
-->

---
clicks: 3
---

# Hoeveel lijnen gaan er uit elk kaartje?

<script setup lang="ts">
const leden = ['Yara', 'Fenna', 'Lotte', 'Sam', 'Noor', 'Ravi', 'Daan', 'Milan']
const lijnen: [number, number][] = [[0, 0], [1, 0], [2, 0], [3, 1], [4, 1], [5, 1], [6, 2], [7, 2]]
const stappen = [
  {},
  { lijnen: true },
  { licht: { kant: 'links' as const, index: 3 } },
  { licht: { kant: 'rechts' as const, index: 0 } },
]
</script>

<Verbindingen :links="{ titel: 'lid', items: leden }" :rechts="{ titel: 'team', items: ['Dames 1', 'Jeugd 16', 'Heren 1'] }" :lijnen="lijnen" :stappen="stappen" />

<!--
ONTDEKKEN (0:10 tot 0:12). De klas voorspelt eerst: "Wat gaat het scherm laten zien?" Daarna klik ik.
Ik zeg waarop de klas let: het aantal lijnen aan elke kant. Klik 1: alle lijnen. Ik vraag of dit klopt met het werkblad: het scherm toont dezelfde lijnen. Klik 2: Sam heeft 1 lijn. Klik 3: Dames 1 heeft 3 lijnen.
Ik vraag: "Wat valt je op aan de getallen links, en wat aan de getallen rechts?" Links is steeds één, rechts is soms drie. Een leerling legt uit waarom dat zo is.
-->

---
clicks: 5
---

# En bij leden en toernooien?

<script setup lang="ts">
const leden = ['Yara', 'Fenna', 'Lotte', 'Sam', 'Noor', 'Ravi', 'Daan', 'Milan']
const lijnen: [number, number][] = [[0, 0], [0, 1], [0, 2], [3, 0], [6, 0], [2, 0], [4, 1], [7, 1], [5, 2], [6, 2]]
const stappen = [
  {},
  { lijnen: true },
  { licht: { kant: 'links' as const, index: 0 } },
  { licht: { kant: 'rechts' as const, index: 0 } },
  { licht: { kant: 'links' as const, index: 1 } },
  { lijnen: true, zeg: 'Tel aan allebei de kanten: één of veel?' },
]
</script>

<Verbindingen :links="{ titel: 'lid', items: leden }" :rechts="{ titel: 'toernooi', items: ['Voorjaarscup', 'Beachtoernooi', 'Herfstcup'] }" :lijnen="lijnen" :stappen="stappen" />

<!--
ONTDEKKEN (0:12 tot 0:13). De klas voorspelt eerst: "Wat is er anders dan bij lid en team?"
Klik 1: alle lijnen. Klik 2: Yara, 3 lijnen. Klik 3: de Voorjaarscup, 4 lijnen. Klik 4: Fenna, 0 lijnen.
Ik zeg waarop de klas let: beide kanten. Klik 5: "Tel aan allebei de kanten: één of veel?" Een leerling legt in eigen woorden uit: bij lid en team was één kant één, hier zijn beide kanten veel.
Heb ik te weinig tijd, dan houd ik deze slide korter: Yara en de Voorjaarscup zijn genoeg.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Entiteiten en attributen aanwijzen in een verhaal
- Een verband bepalen met twee vragen
- Dat verband in twee zinnen opschrijven

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen na de ontdekking: de klas heeft zelf gevonden dat "horen bij elkaar" niet genoeg is.
Waarom dit ertoe doet: wie een database bouwt zonder plan, bouwt tabellen die later niet kloppen. Een verkeerd bepaald verband zit straks verkeerd in elke tabel.
Per doel staan het werkwoord en hoe je het laat zien op de slide. Controle van de doelen: doel 1 bij controle 1, doel 2 bij controle 2, 3 en 4, doel 3 in rij c van opdracht 2 en in het exit-ticket.
-->

---

# Een entiteit is een soort ding

<ErDiagram :entiteiten="[
  { id: 'lid', naam: 'Lid', x: 0, y: 40 },
  { id: 'team', naam: 'Team', x: 213, y: 40 },
  { id: 'trainer', naam: 'Trainer', x: 426, y: 40 },
  { id: 'toernooi', naam: 'Toernooi', x: 640, y: 40 },
]" :hoogte="110" :zeg="['Sam is een lid. Het soort heet Lid.']" />

<!--
UITLEG stap 1a (0:14 tot 0:15). Eén nieuw idee: entiteit. Het kader staat voor het soort. Sam is één exemplaar (een kaartje).
"In C2 noemden we dit een ding. Nu zeggen we: een entiteit is een soort ding waar de club gegevens van bewaart."
Ik toets het zo: "Heeft het zelf gegevens?" Een trainingsdag heeft er geen, dus dat is geen entiteit.
Attributen en sleutels komen pas in H1.2.
-->

---
clicks: 2
---

# Een attribuut is één gegeven over een entiteit

<ErDiagram :entiteiten="[
  { id: 'lid', naam: 'Lid', attributen: ['naam', 'geboortejaar', 'woonplaats'], attrVanaf: 1, x: 0, y: 10 },
  { id: 'team', naam: 'Team', attributen: ['naam', 'trainingsdag', 'zaal'], attrVanaf: 2, x: 213, y: 10 },
  { id: 'trainer', naam: 'Trainer', attributen: ['naam', 'diploma'], attrVanaf: 2, x: 426, y: 10 },
  { id: 'toernooi', naam: 'Toernooi', attributen: ['naam', 'datum', 'plaats'], attrVanaf: 2, x: 640, y: 10 },
]" :hoogte="170" :zeg="['', 'Zoals het geboortejaar van een lid.', 'Zoals het geboortejaar van een lid.']" />

<!--
UITLEG stap 1b (0:15 tot 0:17). Eén nieuw idee: attribuut. Klik 1: bij Lid. Ik vraag de klas: "Welk gegeven van een lid staat in het verhaal?" Klik 2: de rest.
Nieuw geval: "Noem een attribuut van trainer dat niet in het verhaal staat." Dan: "Is Joris een entiteit of een attribuut?" Geen van beide: Joris is één trainer.
"Sam is geen attribuut van Lid. Sam is één lid, met als naam Sam."
Welk attribuut een sleutel is, komt pas in H1.2.
-->

---
clicks: 1
---

# Welke is een entiteit van de club?

<Keuze :opties="['Geboortejaar', 'Trainingsdag', 'Toernooi', 'Woonplaats']" :goed="2" />

<!--
CONTROLE 1 (0:17 tot 0:18), doel 1. De klas houdt de wisbordjes tegelijk omhoog.
Goed: C. De andere drie zijn gegevens van een lid of team.
Wie A, B of D kiest, noemt een gegeven. Ik vraag: "Heeft het zelf gegevens?" Een toernooi heeft naam, datum en plaats.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide en vraag ik per kader welke gegevens erin staan.
Controle 5, mondeling: "Is geboortejaar een attribuut van lid, ja of nee? En Sam?" Goed: ja, en nee, want Sam is één lid. Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
-->

---
clicks: 3
---

# Stel dezelfde vraag aan allebei de kanten

<ErDiagram :entiteiten="[
  { id: 'lid', naam: 'Lid', attributen: ['naam', 'geboortejaar'], x: 0, y: 20 },
  { id: 'team', naam: 'Team', attributen: ['naam', 'trainingsdag'], x: 640, y: 20 },
]" :verbanden="[{ van: 'lid', naar: 'team', naam: 'speelt in', vanGraad: 'N', naarGraad: '1', naamVanaf: 0, naarGraadVanaf: 1, vanGraadVanaf: 2 }]" :hoogte="130" :zeg="[
  'Een lid speelt in een team. Maar hoeveel?',
  'Bij één lid: hoeveel teams? Eén.',
  'Bij één team: hoeveel leden? Veel (N).',
  'Een lid speelt in één team. Een team heeft veel leden. Dat is één-op-veel.',
]" />

<!--
VOORDOEN (0:18 tot 0:22). Bij elke klik hoort één denkstap, steeds met dezelfde twee vragen.
Klik 0: "Ik heb twee entiteiten: lid en team. Ze horen bij elkaar, want een lid speelt in een team. Maar hoeveel? Daar ga ik twee keer naar kijken."
Klik 1: "Vraag 1, vanaf het lid: bij één lid, hoeveel teams? Ik lees het verhaal terug: elk lid speelt in precies één team. Dus: één."
Klik 2: "Vraag 2, vanaf het team: bij één team, hoeveel leden? Jeugd 16 heeft Sam, Noor en Ravi. Dat zijn er meer dan één. Dus: veel."
Klik 3: "Eén aan de ene kant, veel aan de andere kant. Dat heet één-op-veel. Ik zeg het als twee zinnen: een lid speelt in één team, en een team heeft veel leden."
N staat voor veel. Het getal staat bij het kader waar je naartoe kijkt.
-->

---
clicks: 1
---

# Welk verband hebben team en trainer?

Een team heeft één trainer. Een trainer mag meerdere teams hebben.

<Keuze :opties="['Veel-op-veel', 'Één trainer, veel teams', 'Één team, veel trainers', 'Één-op-één']" :goed="1" />

<!--
CONTROLE 2 (0:22 tot 0:24), doel 2. De klas gebruikt de wisbordjes. Ik zeg de twee vragen hardop mee: "Bij één team, hoeveel trainers? Bij één trainer, hoeveel teams?"
Goed: B. Joris traint twee teams (Dames 1 en Heren 1).
Wie C kiest, draait de kanten om. Ik laat opdracht 1b op het werkblad zien: Joris heeft twee lijnen (Dames 1 en Heren 1). Wie A kiest, ziet dat Joris twee teams heeft, maar vergeet dat een team maar één trainer heeft.
Heeft minder dan 80% het goed, dan laat ik slide 12 nog eens zien, nu met trainer en team.
-->

---
clicks: 2
---

# Beide kanten veel: veel-op-veel

<ErDiagram :entiteiten="[
  { id: 'lid', naam: 'Lid', attributen: ['naam', 'geboortejaar'], x: 0, y: 20 },
  { id: 'toernooi', naam: 'Toernooi', attributen: ['naam', 'datum'], x: 640, y: 20 },
]" :verbanden="[{ van: 'lid', naar: 'toernooi', naam: 'doet mee aan', vanGraad: 'N', naarGraad: 'N', naamVanaf: 0, naarGraadVanaf: 1, vanGraadVanaf: 2 }]" :hoogte="130" :zeg="[
  'Een lid doet mee aan toernooien. Hoeveel?',
  'Bij één lid: hoeveel toernooien? Yara doet er drie. Veel.',
  'Bij één toernooi: hoeveel leden? Vier. Veel. Dat is veel-op-veel.',
]" />

<!--
UITLEG stap 3 (0:24 tot 0:26). Eén nieuw idee: veel-op-veel. Zo nodig ga ik terug naar slide 7.
"Bij één lid, hoeveel toernooien? Yara doet er drie, dus veel. Bij één toernooi, hoeveel leden? De Voorjaarscup heeft er vier, dus veel. Beide kanten veel: veel-op-veel."
Fenna doet nergens aan mee. Nul valt onder "veel" (nul, één of meer): het gaat erom dat het er meer dan één kunnen zijn. Fenna kan zich nog inschrijven.
Nog niet: hoe je dit in tabellen zet (H1.3).
-->

---
clicks: 1
---

# Welk verband hebben docent en klas?

Een docent geeft les aan meerdere klassen. Een klas heeft meerdere docenten.

<Keuze :opties="['Één docent, veel klassen', 'Één klas, veel docenten', 'Één-op-één', 'Veel-op-veel']" :goed="3" />

<!--
CONTROLE 3 (0:26 tot 0:28), doel 2. De klas gebruikt de wisbordjes.
Goed: D. Beide kanten veel.
Wie A of B kiest, kijkt maar één kant op. Ik vraag: "En vanaf de andere kant?" Wie C kiest, denkt dat het nooit meer dan één is.
Heeft minder dan 80% het goed, dan laat ik slide 7 erbij zien: Yara en de Voorjaarscup hebben allebei meer dan één lijn.
Wie klaar is: verzin één nieuwe regel waardoor lid en team ook veel-op-veel wordt.
-->

---
clicks: 1
---

# Welk verband hebben film en vertoning?

Een film draait meerdere keren. Een vertoning is van één film.

Eerst samen rij a en b van opdracht 2.

<Keuze :opties="['Één film, veel vertoningen', 'Één vertoning, veel films', 'Veel-op-veel', 'Geen verband: een vertoning is geen entiteit']" :goed="0" />

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:28 tot 0:33), doel 2 en 3. Werkblad opdracht 2.
Rij a (leerling en klas): ik doe het voor en de klas zegt de twee vragen mee. Rij b (leerling en mentor): de klas zegt het antwoord en ik schrijf het op.
Rij c (film en vertoning): iedereen schrijft eerst een antwoord op het wisbordje. Daarna klik ik, schrijft iedereen de twee zinnen op en leest een leerling ze voor.
Goed: A. Wie B of C kiest, let er niet op welke kant "veel" is: een vertoning is van één film, dus de film is de "één".
Wie D kiest, ziet een vertoning niet als ding: een gebeurtenis is ook een ding (C2.1).
Heeft minder dan 80% het goed, dan doen we rij c samen op het bord, met de twee vragen.
-->

---

# Nu jij: werk alleen verder

- Havo: opdracht 3, 4. Vwo: 3, 5
- Eerst twee minuten zonder hulp
- Vast? Eerst je buur, dan ik
- Klaar? Opdracht 7

Thuis havo: 6. Thuis vwo: 4 en 6.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:45). Begin pas als controle 3 en 4 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer, twaalf minuten), hulp (eerst de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7).
Opdracht 3 telt 8 minuten (1 lezen, 3 entiteiten en attributen, 4 verbanden), opdracht 4 of 5 daarna 4 minuten. Geen computer nodig.
Wie bij controle 3 of 4 onder de 80% zat, werkt eerst met mij aan rij c van opdracht 2. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Huiswerk: havo opdracht 6, vwo opdracht 4 en 6.
-->

---

# Wat neem je mee uit deze les?

1. Webwinkel: noem twee entiteiten en twee attributen
2. Klant en product: welk verband? Twee zinnen.
3. Wat snap je nog niet helemaal?

Je krijgt de vragen op een briefje.

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Vraag 1 toetst doel 1, vraag 2 doel 2 en 3. Antwoord: veel-op-veel. Eén klant koopt veel producten. Eén product wordt door veel klanten gekocht.
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan doe ik aan het begin van de volgende les (H1.2) één verband hardop met de klas.
-->

---
layout: end
---

# Waar bewaar je dat de inschrijving betaald is?

Volgende les: ER-diagram, je database tekenen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik. Het verhaal zei dat de club bijhoudt of een inschrijving betaald is. Dat hoort niet bij het lid en niet bij het toernooi, maar bij allebei samen.
Dat lossen we in H1.3 op. Eerst, in H1.2, tekenen we het model zo dat iedereen het hetzelfde leest.
-->
