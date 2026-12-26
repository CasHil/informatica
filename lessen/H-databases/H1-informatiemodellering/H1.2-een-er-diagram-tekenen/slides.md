---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H1.2 ER-diagram: je database tekenen"
info: Informatica havo/vwo, keuzethema H Databases, subdomein H1 Informatiemodellering.
layout: cover
---

# ER-diagram: je database tekenen

Eén tekening die iedereen hetzelfde leest

<!--
Les H1.2. Vorige les: H1.1 (een database ontwerpen, entiteiten en verbanden). Volgende les: H1.3 (van ER-diagram naar tabellen).
Ik leg klaar: wisbordjes en stiften, werkblad H1.2 (één per leerling), potloden en liniaal en briefjes voor het exit-ticket. De les is op papier, dus er zijn geen computers nodig.
-->

---
clicks: 1
---

# Welk verband is dit?

Een boek heeft één schrijver. Een schrijver schrijft meerdere boeken.

<Keuze :opties="['Veel-op-veel', 'Één schrijver, veel boeken', 'Één boek, veel schrijvers', 'Één-op-één']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit H1.1: de twee vragen aan allebei de kanten. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Bij één boek: één schrijver. Bij één schrijver: veel boeken.
Wie A kiest, kijkt alleen naar de kant van de schrijver. Wie C kiest, draait de kanten om. Ik vraag dan: "Bij één boek, hoeveel schrijvers?"
Hebben meer dan 20% het fout, dan doe ik nog één verband samen hardop, bijvoorbeeld klas en leerling, voordat ik verderga (zo zei H1.1 dat ik zou doen).
Daarna zeg ik: "Vorige les kon je een verband zeggen. Vandaag leer je het tekenen, zo dat iedereen jouw tekening hetzelfde leest."
Tweede vraag, mondeling, uit C5.1: "Een tabel leerlingen heeft kolommen. Wat is één rij?" Eén leerling, met al zijn gegevens. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Wie een rij een kolom noemt, haalt tabel en kaartje nog door elkaar.
-->

---

# Smash groeit: twee nieuwe leden heten Sam

Maak opdracht 1 en stop dan. Hoe vind je elk lid precies één keer terug?

<!--
ONTDEKKEN (0:04 tot 0:08). Werkblad opdracht 1, alleen of in tweetallen, vier minuten. De tabel met zes leden staat op het werkblad: lid, naam, geboortejaar, woonplaats.
Opdracht: "Welk gegeven (of welke gegevens samen) wijst bij elk lid precies één rij aan? Probeer er een paar."
Ik zeg niets over "sleutel". Ik loop rond. Vragen die helpen: "Welke twee rijen zijn nog gelijk?" "Zou dit ook werken als de club twee jaar later groeit?"
Verzint een leerling al een nummer, dan vraag ik: "Goed. Waarom mag dat?"
-->

---
clicks: 4
---

# Welke combinatie maakt elke rij uniek?

<script setup lang="ts">
const kolommen = ['lid_id', 'naam', 'geboortejaar', 'woonplaats']
const rijen = [
  [1, 'Sam', 2009, 'Zeist'],
  [2, 'Noor', 2009, 'Zeist'],
  [3, 'Sam', 2010, 'Utrecht'],
  [4, 'Sam', 2009, 'Zeist'],
  [5, 'Yara', 2005, 'Zeist'],
  [6, 'Daan', 1998, 'Utrecht'],
]
const stappen = [
  { kolommen: [], zeg: 'Welke Sam is wie? Voorspel: bij welke kolommen lukt het?' },
  { kolommen: ['naam'] },
  { kolommen: ['naam', 'geboortejaar'] },
  { kolommen: ['naam', 'geboortejaar', 'woonplaats'] },
  { kolommen: ['lid_id'], zeg: 'Uniek: elke rij is anders. Het nummer is zelf bedacht.' },
]
</script>

<SleutelTest :kolommen="kolommen" :rijen="rijen" :stappen="stappen" :later="['lid_id']" />

<!--
ONTDEKKEN (0:08 tot 0:12). De kolom lid_id is nog verborgen. Ik zeg waarop de klas let: welke rijen nog gelijk zijn. De klas voorspelt eerst: "Werkt naam? Werkt naam met geboortejaar? Alle drie?" Daarna klik ik.
Klik 1: naam. Drie Sams. Klik 2: naam en geboortejaar. Rij 1 en 4 zijn nog gelijk. Klik 3: ook woonplaats. Nog steeds gelijk: twee echte leden die alles delen.
Klik 4: het nummer verschijnt. "Wat is er anders aan dit gegeven?" Een leerling zegt: het is zelf bedacht, en elk lid krijgt een ander nummer.
Vraag door: "Wie bedenkt het nummer? Wat gebeurt er als Sam 2 verhuist?" (het nummer verandert niet). Een leerling legt uit waarom het nummer wel werkt.
-->

---
layout: statement
build: words
---

# Een <Marker>sleutel</Marker> is een gegeven dat elke rij uniek maakt

<!--
ONTDEKKEN (0:12 tot 0:13). De ontdekking krijgt een naam: de sleutel. In C5.1 heette dit de primaire sleutel: het is hetzelfde idee.
"Soms is er al zo'n gegeven. Anders verzin je een nummer, zoals lid_id. Hetzelfde nummer komt nooit twee keer voor en verandert nooit."
Hoe de sleutel in een tabel terugkomt, komt pas in H1.3.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een sleutel kiezen of bedenken
- Kaders, sleutels en lijnen tekenen
- Een lijn in twee zinnen opschrijven

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen na de ontdekking.
Waarom dit ertoe doet: een tekening is de afspraak tussen de bouwer en de opdrachtgever. Als iedereen hem anders leest, bouw je het verkeerde.
Per doel staan het werkwoord en hoe je het laat zien op de slide. Controle van de doelen: doel 1 bij controle 1, doel 3 bij controle 2 en 3, doel 2 bij wij doen, controle 4 en het exit-ticket.
-->

---
clicks: 1
---

# Welke sleutel past bij een treinrit?

Een rit heeft een vertrektijd, een bestemming en een spoor.

<Keuze :opties="['De vertrektijd', 'De bestemming', 'Het spoor', 'Geen van deze: bedenk een ritnummer']" :goed="3" />

<!--
CONTROLE 1 (0:14 tot 0:16), doel 1. De klas houdt de wisbordjes tegelijk omhoog.
Goed: D. Twee treinen kunnen om dezelfde tijd vertrekken, naar dezelfde bestemming gaan, of op hetzelfde spoor staan (op verschillende tijden).
Wie A, B of C kiest, test maar één gegeven. Ik vraag: "Kunnen twee ritten dit gegeven delen?" Kiest iemand de combinatie van tijd en spoor, dan kan dat, maar het is omslachtig en het klopt niet meer als een spoor wijzigt.
Heeft minder dan 80% het goed, dan ga ik terug naar de tabel met Sam en doe ik het voor met ritten (drie ritten, twee naar Utrecht).
-->

---
clicks: 3
---

# Zo teken je een entiteit

<ErDiagram :entiteiten="[
  { id: 'lid', naam: 'Lid', attributen: ['lid_id', 'naam', 'geboortejaar'], sleutel: 'lid_id', attrVanaf: 1, sleutelVanaf: 2, x: 320, y: 20 },
]" :hoogte="170" :zeg="[
  'Een kader met de naam van de entiteit.',
  'Daaronder de attributen, onder elkaar.',
  'De sleutel krijgt een streep eronder.',
  'Eén kader, één sleutel, één naam in enkelvoud.',
]" />

<!--
UITLEG stap 2 (0:16 tot 0:19). Eén nieuw idee: de tekenafspraken voor één kader. Ik teken op het bord en de klas tekent mee op het werkblad (opdracht 2, bovenaan).
Klik 1: "Entiteit Lid, een kader. De naam staat in enkelvoud: Lid, niet Leden. Het kader is het soort."
Klik 2: "De attributen uit het verhaal: naam, geboortejaar. Ze staan onder elkaar."
Klik 3: "De sleutel onderstreep ik. Ik verzin lid_id, want Sam komt drie keer voor."
Klik 4: ik spreek de afspraak uit. De lijn tussen kaders komt pas op de volgende slide.
Nieuw geval: "Welke naam, welke attributen en welke sleutel krijgt het kader Boek?" De klas antwoordt op het wisbordje; "Boeken" en "Het Achterhuis" zijn fout (soort, enkelvoud).
-->

---
clicks: 4
---

# Een lijn heeft een naam en twee getallen

<ErDiagram :entiteiten="[
  { id: 'lid', naam: 'Lid', attributen: ['lid_id', 'naam', 'geboortejaar'], sleutel: 'lid_id', x: 0, y: 20 },
  { id: 'team', naam: 'Team', attributen: ['team_id', 'naam', 'trainingsdag'], sleutel: 'team_id', x: 640, y: 20 },
]" :verbanden="[{ van: 'lid', naar: 'team', naam: 'speelt in', vanGraad: 'N', naarGraad: '1', naamVanaf: 1, naarGraadVanaf: 2, vanGraadVanaf: 3 }]" :hoogte="170" :zeg="[
  'Twee kaders. Ze horen bij elkaar.',
  'Een lijn met een werkwoord: speelt in.',
  'Bij één lid: één team. Het getal staat bij Team.',
  'Bij één team: veel leden. Het getal staat bij Lid.',
  'Lees: een lid speelt in één team. Een team heeft veel leden.',
]" />

<!--
VOORDOEN (0:19 tot 0:24). Bij elke klik hoort één denkstap. Ik teken op het bord en de klas tekent mee (werkblad opdracht 2).
Klik 0: "Ik heb twee kaders, Lid en Team, elk met een sleutel. Ze horen bij elkaar. Hoe zeg ik dat op papier?"
Klik 1: "Ik trek een lijn en schrijf er een werkwoord op, zodat je de lijn kunt lezen: speelt in."
Klik 2: "Vraag 1: bij één lid, hoeveel teams? Eén. Dat getal zet ik bij het kader waar ik naartoe kijk: bij Team."
Klik 3: "Vraag 2: bij één team, hoeveel leden? Veel. Dat is N. Ik zet N bij Lid."
Klik 4: "Nu lees ik de lijn in twee zinnen, van links naar rechts: een lid speelt in één team. Een team heeft veel leden." Verbinding: de lijn en de twee zinnen zeggen hetzelfde.
Valkuil: het getal staat bij het kader waar je naartoe kijkt, niet bij het kader waar je vandaan komt.
-->

---
clicks: 1
---

# Wat zegt dit diagram?

<ErDiagram :entiteiten="[
  { id: 'klant', naam: 'Klant', x: 0, y: 10 },
  { id: 'bestelling', naam: 'Bestelling', x: 640, y: 10 },
]" :verbanden="[{ van: 'klant', naar: 'bestelling', naam: 'plaatst', vanGraad: '1', naarGraad: 'N' }]" :hoogte="60" />

<Keuze :opties="['Één klant, veel bestellingen', 'Één bestelling, veel klanten', 'Veel-op-veel', 'Één-op-één']" :goed="0" />

<!--
CONTROLE 2 (0:24 tot 0:26), doel 3. De klas gebruikt de wisbordjes. Ik zeg hardop: "Het getal staat bij het kader waar ik naartoe kijk."
Goed: A. N staat bij Bestelling: bij één klant veel bestellingen. 1 staat bij Klant: bij één bestelling één klant. Een leerling zegt het in twee zinnen.
Wie B kiest, leest het getal bij het kader waar hij vandaan komt. Wie C ziet alleen de N. Wie D ziet alleen de 1.
Heeft minder dan 80% het goed, dan laat ik slide 9 nog eens zien, klik 2 en 3. De klas zegt bij elke klik: "bij één ..., hoeveel ...?".
-->

---
clicks: 5
---

# Samen tekenen: team en trainer

<ErDiagram :entiteiten="[
  { id: 'team', naam: 'Team', attributen: ['team_id', 'naam', 'trainingsdag'], sleutel: 'team_id', attrVanaf: 1, sleutelVanaf: 2, x: 0, y: 20 },
  { id: 'trainer', naam: 'Trainer', attributen: ['trainer_id', 'naam', 'diploma'], sleutel: 'trainer_id', attrVanaf: 1, sleutelVanaf: 2, x: 640, y: 20 },
]" :verbanden="[{ van: 'team', naar: 'trainer', naam: 'heeft als trainer', vanGraad: 'N', naarGraad: '1', naamVanaf: 3, graadVanaf: 4 }]" :hoogte="170" :zeg="[
  'Twee kaders. Welke attributen zet je erin?',
  'Dit zijn de attributen. Welke is de sleutel?',
  'De sleutels zijn onderstreept. Welk werkwoord op de lijn?',
  'Waar komt de N en waar de 1? Voorspel.',
  'Bij één team: één trainer. Bij één trainer: veel teams.',
  'Lees: een team heeft één trainer. Een trainer traint veel teams.',
]" />

<!--
BEGELEIDE INOEFENING, wij doen (0:26 tot 0:30). Werkblad opdracht 2. De klas tekent mee en zegt elke stap, en ik klik.
Klik 0: de klas noemt de attributen uit het verhaal van Smash (naam, trainingsdag; naam, diploma). Klik 1: ze verschijnen.
Bij klik 1 vraag ik: "Welk attribuut is de sleutel?" De klas verzint team_id en trainer_id. Zegt iemand "naam van het team", dan vraag ik: "Weet je zeker dat twee teams nooit dezelfde naam krijgen?" Klik 2: de sleutels worden onderstreept.
Bij klik 2 vraag ik om het werkwoord (heeft als trainer, wordt getraind door); het verschijnt bij klik 3. Klik 3 vraagt: waar komt de N? De klas voorspelt dat en let op het kader waar je naartoe kijkt. Daarna legt een leerling uit waarom de N daar staat. Klik 4 laat de twee getallen zien (N bij Team, 1 bij Trainer).
Klik 5: de klas leest de twee zinnen voor. Ik controleer of bij iedereen de N bij Team stond.
-->

---
clicks: 1
---

# Wat klopt er niet in dit diagram?

Elk lid speelt in één team.

<ErDiagram :entiteiten="[
  { id: 'lid', naam: 'Lid', x: 0, y: 10 },
  { id: 'team', naam: 'Team', x: 640, y: 10 },
]" :verbanden="[{ van: 'lid', naar: 'team', naam: 'speelt in', vanGraad: '1', naarGraad: 'N' }]" :hoogte="60" />

<Keuze :opties="['De lijn heeft geen naam', 'De naam op de lijn is fout', 'De 1 en de N staan omgewisseld', 'Lid en Team horen niet bij elkaar']" :goed="2" />

<!--
CONTROLE 3 (0:30 tot 0:32), doel 3. De klas gebruikt de wisbordjes. De tekening zegt nu: bij één lid veel teams (N bij Team) en bij één team één lid.
Goed: C. Het verhaal zegt het omgekeerde: elk lid speelt in één team.
Wie A of B kiest, kijkt naar de lijn en niet naar de getallen. Wie D kiest, heeft de tekening niet gelezen.
Heeft minder dan 80% het goed, dan lees ik de tekening hardop voor in twee zinnen: "Een lid speelt in veel teams. Dat staat niet in het verhaal."
Controle 5, mondeling: "Is een kader Leden goed, ja of nee? En een kader Lid?" Goed: nee, en ja. Het kader is het soort, in enkelvoud.
Wie klaar is: verzin een situatie waarin deze tekening wél klopt.
-->

---
clicks: 1
---

# Een film draait meerdere keren. Welk diagram klopt?

Een vertoning is van één film. Welk getal hoort bij welk kader?

<Keuze :opties="['Film N, Vertoning 1', 'Film 1, Vertoning N', 'Film N, Vertoning N', 'Film 1, Vertoning 1']" :goed="1" />

<!--
CONTROLE 4 (0:32 tot 0:34), doel 2. Jij doet: de klas kiest eerst alleen op het wisbordje en tekent daarna in werkblad opdracht 2c.
Goed: B. Bij één vertoning: één film, dus 1 bij Film. Bij één film: veel vertoningen, dus N bij Vertoning.
Wie A kiest, zet het getal bij het kader waar hij vandaan komt. Wie C of D ziet maar een van de twee kanten.
Heeft minder dan 80% het goed, dan begin ik nog niet aan opdracht 3. Eerst doen we slide 9, klik 2 en 3, samen met film en vertoning.
-->

---
layout: default
---

# Dezelfde lijn, andere tekening

<ErDiagram notatie="kraaienpoot" :entiteiten="[
  { id: 'lid', naam: 'Lid', x: 0, y: 10 },
  { id: 'team', naam: 'Team', x: 640, y: 10 },
]" :verbanden="[{ van: 'lid', naar: 'team', naam: 'speelt in', vanGraad: 'N', naarGraad: '1' }]" :hoogte="60" :zeg="['Een poot betekent veel. Een streepje betekent één.']" />

<!--
UITLEG (0:34 tot 0:35). De klas leert dit alleen herkennen, niet tekenen. In boeken en programma's zie je vaak deze kraaienpoot. De poot staat op dezelfde plek als de N, het streepje op dezelfde plek als de 1.
Ik vraag de klas: "Wat staat hier?" Ze lezen de twee zinnen: een lid speelt in één team, een team heeft veel leden.
Gebruikt het schoolboek een andere notatie, dan noem ik die hier. Het idee blijft: kaders, sleutel, lijn met naam en twee getallen.
Vwo maakt opdracht 5 met de kraaienpoot. Verbinding: de kraaienpoot is dezelfde lijn, getekend op een andere manier.
-->

---

# Nu jij: werk alleen verder

- Havo: opdracht 3, 4b en 4c. Vwo: 3, 5
- Eerst twee minuten zonder hulp
- Vast? Eerst je buur, dan ik
- Klaar? Opdracht 7

Thuis havo: 4a en 6. Thuis vwo: 4 en 6.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 3 en 4 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer, tien minuten), hulp (eerst de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7).
Opdracht 3 (Leeshoek tekenen) telt 7 minuten, opdracht 4 of 5 daarna 3 minuten. Geen computer nodig: potlood en liniaal. Huiswerk: havo opdracht 4a en 6, vwo opdracht 4 en 6.
Wie bij controle 3 of 4 onder de 80% zat, werkt eerst met mij aan opdracht 2c en 2d. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Bij opdracht 3 let ik op twee dingen: staat er een sleutel in elk kader, en staan de getallen bij het goede kader?
-->

---

# Wat neem je mee uit deze les?

1. Kinderopvang: teken kind en groep met sleutels
2. Schrijf je lijn op in twee zinnen
3. Wat snap je nog niet helemaal?

Je krijgt de gegevens op een briefje.

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Vraag 1 toetst doel 1 en 2: sleutels kind_id en groep_id (of een goed beredeneerde andere), kaders, lijn met naam, 1 bij Groep en N bij Kind. Vraag 2 toetst doel 3: een groep heeft veel kinderen, een kind zit in één groep.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% de getallen op de goede plek, dan doe ik aan het begin van de volgende les (H1.3) één diagram hardop met de klas.
-->

---
layout: end
---

# Hoe zet je een veel-op-veel lijn in een tabel?

Volgende les: van ER-diagram naar tabellen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik. Een database kent alleen tabellen. Lid en Team kun je met een verwijzing koppelen, zoals leerling_id in C5.1. Maar lid en toernooi is veel-op-veel, en daar hoort ook het gegeven "betaald" bij.
Dat lossen we in H1.3 op: eerst de tabellen die uit een diagram volgen, dan het veel-op-veel verband.
-->
