---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D2.6 Elkaars code beoordelen"
info: Informatica havo/vwo, domein D Programmeren, subdomein D2 Inspecteren en aanpassen.
layout: cover
---

# Elkaars code beoordelen

"Ziet er goed uit!" Heb je daar iets aan?

<!--
VOORAF. Les D2.6, de laatste les van domein D. Vorige les: herschrijven (D2.5). Volgende les: C1.1.
Klaarleggen: wisbordjes en stiften, werkblad D2.6 (één per leerling), briefjes voor het exit-ticket, de lijst wie wie beoordeelt bij de deur (1 beoordeelt 3, 2 beoordeelt 4, ...), en de werkbladen van D1.25 met de eindbalans (ingeleverd in D1.25: per tweetal teruggeven).
Print de beoordelingstabel van opdracht 2 ook los, één per tweetal. Dat losse formulier blijft bij de makers liggen; de werkbladen houden de leerlingen zelf.
De versie van D1.25, of de herschreven versie als die er is (D2.5 opdracht 6). Het gedrag is gelijk, dus de eindbalans klopt nog.
Bij binnenkomst: computer aan, eigen practicumprogramma openen, werkblad van D1.25 met de eindbalans ernaast, scherm omlaag.
-->

---
clicks: 1
---

# Welke melding helpt de makers het best?

Denk aan de testronde in het practicum.

<Keuze :opties="['Je programma doet het niet', 'Ik typte p en Noor. Ik verwachtte 2. Ik kreeg 0.', 'Regel 8 is fout', 'Het werkt bijna goed']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.24. Iedereen schrijft, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is B: wat ik deed, wat ik verwachtte, wat er gebeurde.
Wie A kiest, herkent het gevoel, maar de makers weten niet waar ze moeten kijken. Wie C kiest, denkt dat een tester in de code zoekt; en "fout" zegt niet wat er gebeurde. Wie D kiest, wil aardig zijn. Aardig en bruikbaar gaan samen.
Tweede vraag mondeling, uit D1.8, als traceervraag: op het bord s = 0 en w = 0, while s < 25 met s = s + 10 en w = w + 1. "Wat is w na de lus?" Goed: 3. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 2 zegt, stopt de lus bij 25; wie 30 zegt, geeft s in plaats van w.
Vervolgvraag: "Wat waren de drie delen?" Brug: "Vandaag kijk je niet alleen naar wat het programma doet, maar ook naar de code."
-->

---
clicks: 3
---

<script setup>
const code = `# Spaarplan van Sem

def weken(doel, per_week):
    w = 0
    s = 0
    while s < doel:
        s = s + per_week
        w = w + 1
    return w

def kan(doel, per_week):
    if weken(doel, per_week) <= 10:
        return True
    return False

assert weken(50, 10) == 5
print(weken(45, 10), kan(45, 10))`
const opm = [
  { kop: 'A', regels: [], delen: [{ t: 'Ziet er goed uit!' }] },
  { kop: 'B', regels: [], delen: [{ t: 'Je bent echt slordig met namen.' }] },
  { kop: 'C', regels: [5], delen: [{ t: 'Regel 5:', d: 'waar' }, { t: 'ik moest de hele lus lezen om te snappen dat s het gespaarde geld is.', d: 'merk' }, { t: 'Misschien gespaard?', d: 'voorstel' }] },
]
const stappen = [
  { toon: 1, zeg: 'Jij bent Sem. Wat ga je veranderen? Een regelnummer, of een streep.' },
  { toon: 2, zeg: 'En nu? Een regelnummer, of een streep.' },
  { toon: 3, zeg: 'En bij deze?' },
]
</script>

# Wat verander jij als Sem?

<Opmerkingen :code="code" :opmerkingen="opm" :stappen="stappen" />

<!--
ONTDEKKEN (0:03 tot 0:07). Het spaarprogramma van Sem werkt: het print 5 True. Drie klasgenoten schreven er een opmerking bij. Werkblad, Ontdekken a.
"Jij bent Sem. Na elke opmerking schrijf je op je wisbordje wat je gaat veranderen: een regelnummer, of een streep als je het niet weet." Na elke klik bordjes omhoog, ik turf.
Wie klaar is: "Er gaat ook iets echt mis in Sems programma. Vind het en schrijf opmerking D." Verklap het nog niet: het komt op slide 9.
Verwacht: bij A strepen. Bij B strepen en "alle namen", en een paar leerlingen vinden B gemeen. Bij C bijna iedereen 5.
-->

---
clicks: 4
---

<script setup>
const code = `# Spaarplan van Sem

def weken(doel, per_week):
    w = 0
    s = 0
    while s < doel:
        s = s + per_week
        w = w + 1
    return w

def kan(doel, per_week):
    if weken(doel, per_week) <= 10:
        return True
    return False

assert weken(50, 10) == 5
print(weken(45, 10), kan(45, 10))`
const opm = [
  { kop: 'A', regels: [], delen: [{ t: 'Ziet er goed uit!' }] },
  { kop: 'B', regels: [], delen: [{ t: 'Je bent echt slordig met namen.' }] },
  { kop: 'C', regels: [5], delen: [{ t: 'Regel 5:', d: 'waar' }, { t: 'ik moest de hele lus lezen om te snappen dat s het gespaarde geld is.', d: 'merk' }, { t: 'Misschien gespaard?', d: 'voorstel' }] },
]
const stappen = [
  { toon: 3, licht: 0, besluit: { 0: 'Sem weet niet wat goed is.' }, zeg: 'A is aardig. Maar wat moet Sem houden?' },
  { toon: 3, licht: 1, besluit: { 0: 'Sem weet niet wat goed is.', 1: 'Welke namen? En het gaat over Sem.' }, zeg: 'B gaat over Sem, niet over de code. Sem gaat zich verdedigen.' },
  { toon: 3, licht: 2, besluit: { 0: 'Sem weet niet wat goed is.', 1: 'Welke namen? En het gaat over Sem.', 2: 'Sem verandert regel 5 tot en met 7.' }, zeg: 'Met C kan Sem meteen aan de slag.' },
  { toon: 3, licht: 2, ontleed: [2], besluit: { 0: 'Sem weet niet wat goed is.', 1: 'Welke namen? En het gaat over Sem.', 2: 'Sem verandert regel 5 tot en met 7.' }, zeg: 'Wat heeft C dat A en B niet hebben? Drie delen.' },
]
</script>

# Welke opmerking helpt Sem verder?

<Opmerkingen :code="code" :opmerkingen="opm" :stappen="stappen" />

<!--
ONTDEKKEN (0:07 tot 0:09). Per opmerking: "Wat kan Sem ermee?" Eerst de klas, dan klikken.
Klik 2: B en C zeggen allebei iets over namen. B gaat over Sem ("je bent slordig"), C over de code ("s zegt niet wat erin zit"). Bij C hoeft Sem zich niet te verdedigen.
Vóór klik 4: "Wat heeft C dat A en B niet hebben?" De klas noemt het: een regel, waarom het lastig was, een idee. Klik 4: de drie delen krijgen een naam.
Een leerling zegt in eigen woorden wanneer een opmerking helpt.
-->

---
layout: statement
---

# Een opmerking helpt als de maker er <Marker>iets mee</Marker> kan

<!--
ONTDEKKEN (0:09 tot 0:10). De ontdekking in één zin. Waar, wat ik merkte, een voorstel. En over de code, niet over de maker.
Programmeurs doen dit elke dag. Het heet een code review.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Bepalen bij welk criterium een opmerking hoort
- Een tip schrijven met drie delen
- Per tip kiezen wat je ermee doet

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na de drie opmerkingen: de leerlingen weten nu als maker welke opmerking helpt.
Waarom dit ertoe doet: een programma wordt beter van iemand die het met andere ogen leest. In D1.24 testte een ander tweetal wat je programma doet; vandaag kijkt iemand naar de code. Dit is ook de laatste les van domein D: alles uit D2 komt hier samen.
-->

---
clicks: 3
---

# Je beoordeelt op drie criteria

<table>
<thead><tr><th>criterium</th><th>waar kijk je?</th><th>ken je uit</th></tr></thead>
<tbody>
<tr v-click="1"><td><b>werkt</b></td><td>je gebruikt het, ook met een rand</td><td>practicum, testen</td></tr>
<tr v-click="2"><td><b>leesbaar</b></td><td>je leest de code</td><td>leesbare code, herschrijven</td></tr>
<tr v-click="3"><td><b>getest</b></td><td>je leest de tests</td><td>testen</td></tr>
</tbody>
</table>

<!--
UITLEG stap 1 (0:11 tot 0:14). Eén nieuw idee: drie vaste criteria. Bij elk criterium vraag ik eerst "Waar ken je dit van?", dan klik ik.
Werkt: doet het wat de eisen zeggen? Gebruik het, met de eisen en de eindbalans van D1.25 ernaast. Ook een rand en iets ongeldigs (D2.3). Dat deden de testers in D1.24.
Leesbaar: de vijf vragen van D1.20. En: staat er iets dubbel (D2.5)?
Getest: staan er tests, welke soorten, en zijn het asserts die je opnieuw kunt uitvoeren?
Geen cijfer: de beoordeling is voor de makers.
-->

---
clicks: 1
---

# "Geen test kijkt naar 0 euro per week." Welk criterium?

<Keuze :opties="['werkt', 'leesbaar', 'getest', 'geen van drieën']" :goed="2" />

<!--
CONTROLE 1 (0:14 tot 0:16), doel 1. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is C: de opmerking gaat over de tests.
Wie A kiest, denkt aan wat het programma doet bij 0 euro. Dat is ook een goede opmerking, maar een andere: "ik probeerde 0 euro en het bleef hangen" hoort bij werkt.
Wie B of D kiest, weet nog niet waar getest over gaat.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, bij elk criterium "waar kijk je?"
-->

---
clicks: 4
---

<script setup>
const code = `# Spaarplan van Sem

def weken(doel, per_week):
    w = 0
    s = 0
    while s < doel:
        s = s + per_week
        w = w + 1
    return w

def kan(doel, per_week):
    if weken(doel, per_week) <= 10:
        return True
    return False

assert weken(50, 10) == 5
print(weken(45, 10), kan(45, 10))`
const opm = [
  { kop: 'werkt, top', regels: [6, 7, 8], delen: [{ t: 'Regel 6 tot 8:', d: 'waar' }, { t: 'de lus stopt precies als het doel gehaald is.', d: 'merk' }] },
  { kop: 'werkt, tip', regels: [6, 7], delen: [{ t: 'Regel 6:', d: 'waar' }, { t: 'weken(50, 0): ik verwachtte een melding, het bleef hangen.', d: 'merk' }, { t: 'Eerst kijken of per_week groter is dan 0?', d: 'voorstel' }] },
  { kop: 'leesbaar, tip', regels: [12], delen: [{ t: 'Regel 12:', d: 'waar' }, { t: 'waarom 10? Ik moest raden dat het om weken gaat.', d: 'merk' }, { t: 'Een constante MAX_WEKEN?', d: 'voorstel' }] },
  { kop: 'getest, tip', regels: [16], delen: [{ t: 'Regel 16:', d: 'waar' }, { t: 'alleen een gewoon geval. Klopt kan bij precies 10 weken?', d: 'merk' }, { t: 'Test 100 en 101 euro?', d: 'voorstel' }] },
]
const stappen = [
  { toon: 1, licht: 0, ontleed: [0], zeg: 'Werkt: ik gebruik het. Een top maak ik ook precies.' },
  { toon: 2, licht: 1, ontleed: [1], zeg: 'Iets ongeldigs: 0 euro per week. Wat ik deed, verwachtte, wat er gebeurde.' },
  { toon: 3, licht: 2, ontleed: [2], zeg: 'Leesbaar: de vijf vragen. Een getal met een betekenis.' },
  { toon: 4, licht: 3, ontleed: [3], zeg: 'Getest: welke soorten? Alleen een gewoon geval.' },
]
</script>

# Ik beoordeel Sem, hardop

<Opmerkingen :code="code" :opmerkingen="opm" :stappen="stappen" :maat="14" kolommen="minmax(0, 0.8fr) minmax(0, 1.2fr)" />

<!--
VOORDOEN, hardop denken (0:16 tot 0:21). Uitleg stap 2. Eén nieuw idee: een bruikbare opmerking heeft drie delen, en een top is ook precies.
Drie vragen bij elke opmerking: "Waar kijk ik?" "Wat merkte ik?" "Wat zou helpen?"
Klik 0: "De eisen van Sem: hoeveel weken sparen, en lukt het binnen tien weken? Ik voer het uit: 5 True. Klopt."
Klik 1: de top. Niet "goed gedaan", maar wat Sem moet houden.
Vóór klik 2: "Wat gebeurt er bij 0 euro per week?" De klas spoort (D2.1): s blijft 0, de lus stopt nooit. Ik loop regel 6 tot 8 regel voor regel na en zeg de waarden hardop. De klas let op het regelnummer dat oplicht en op de drie delen; na klik 4 zegt een leerling welk deel in welke opmerking zit. Klik 2: opgeschreven als een melding uit D1.24, met een voorstel erbij.
Klik 3: vraag 2 van de vijf vragen. Waarom 10?
Vóór klik 4: "Welk randgeval zou jij testen?" Klik 4: 100 euro is precies 10 weken (True), 101 euro is 11 weken (False).
Na klik 4: "Wat schreef ik niet? Mooi, slordig, ik zou een for-lus gebruiken. Elke opmerking heeft een regel, wat ik merkte en een voorstel. Niets gaat over Sem zelf."
-->

---
clicks: 1
---

# Welke opmerking kan Sem het best gebruiken?

<Keuze :opties="['Regel 12: waarom 10? Ik moest raden. Een constante MAX_WEKEN?', 'Mooie code!', 'Regel 12 is raar.', 'Jij gebruikt altijd rare getallen.']" :goed="0" />

<!--
CONTROLE 2 (0:21 tot 0:23), doel 2. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is A: waar, wat ik merkte, voorstel.
Wie B kiest: aardig, maar Sem weet niet wat hij moet houden. Wie C kiest: wel een regel, maar geen "wat ik merkte" en geen voorstel. Wie D kiest: gaat over Sem, en "altijd" klopt nooit.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 4, laatste klik: de drie delen aanwijzen in C, en dan in A van deze slide.
CONTROLE 2b, wisbordje: "Is Goed gedaan! een top, ja of nee?" (nee: een top zegt precies wat de maker moet houden, met een regel).
-->

---
clicks: 3
---

<script setup>
const code = `# Spaarplan van Sem

def weken(doel, per_week):
    w = 0
    s = 0
    while s < doel:
        s = s + per_week
        w = w + 1
    return w

def kan(doel, per_week):
    if weken(doel, per_week) <= 10:
        return True
    return False

assert weken(50, 10) == 5
print(weken(45, 10), kan(45, 10))`
const opm = [
  { kop: 'tip 1', regels: [12], delen: [{ t: 'Regel 12: waarom 10? Ik moest raden dat het om weken gaat. Een constante MAX_WEKEN?' }] },
  { kop: 'tip 2', regels: [6], delen: [{ t: 'Gebruik een for-lus in plaats van while.' }] },
  { kop: 'tip 3', regels: [3], delen: [{ t: 'Regel 3: de naam is verwarrend.' }] },
]
const stappen = [
  { toon: 3, licht: 0, besluit: { 0: 'Overnemen.' }, zeg: 'Eerst alles lezen en bedankt zeggen. Dan per tip kiezen.' },
  { toon: 3, licht: 1, besluit: { 0: 'Overnemen.', 1: 'Niet: de lus stopt bij een doel, daarvoor is while.' }, zeg: 'Niet overnemen mag, met een reden die de beoordelaar kan lezen.' },
  { toon: 3, licht: 2, besluit: { 0: 'Overnemen.', 1: 'Niet: de lus stopt bij een doel, daarvoor is while.', 2: 'Navragen: welke naam?' }, zeg: 'Snap je hem niet? Navragen. Wat je overneemt: tests, één stap, tests.' },
]
</script>

# Sem krijgt tips terug. Hij beslist zelf

<Opmerkingen :code="code" :opmerkingen="opm" :stappen="stappen" />

<!--
UITLEG stap 3 (0:23 tot 0:25). Eén nieuw idee: bij elke tip een besluit. Overnemen, niet overnemen met een reden, of navragen.
Klik 0 (vooraf): "Eerst lees ik alles, en ik zeg alleen: bedankt. Ik ga niet uitleggen waarom ik het zo deed."
Klik 1: tip 1 neemt Sem over: hij moest het zelf ook raden.
Klik 2: tip 2 niet. De reden: ik stop als het doel gehaald is, niet na een vast aantal rondes. Dat zie je aan while meteen (D1.7, D1.8). Die reden schrijft hij op.
Klik 3: tip 3 navragen: welke naam, weken of doel?
Slotzin: "Wat ik overneem, verwerk ik zoals vorige les: tests, één stap, tests. Een constante is herschrijven. Een melding bij 0 euro is een wens: daar komt eerst een test bij."
-->

---
clicks: 1
---

# Je vindt een tip onnodig. Wat doe je?

<Keuze :opties="['Uitleggen aan de beoordelaar waarom het zo moet', 'Niets, je laat hem liggen', 'Niet overnemen en een reden opschrijven', 'Toch overnemen, de beoordelaar heeft gelijk']" :goed="2" />

<!--
CONTROLE 3 (0:25 tot 0:27), doel 3. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is C: de maker beslist, en de reden laat zien dat je de tip gelezen hebt.
Wie A kiest, verdedigt zich. Wat de beoordelaar merkte, is waar, ook als jij het anders bedoelde.
Wie B kiest: dan weet de beoordelaar niet of je hem gelezen hebt. Wie D kiest: feedback is een advies, geen opdracht.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, klik 2.
CONTROLE 3b, wisbordje: "Is de tip negeren een besluit, ja of nee?" (nee: je kiest overnemen, niet overnemen met een reden, of navragen).
-->

---
clicks: 1
---

# Samen: een tip bij getest voor <code>kan</code>

Schrijf hem op je wisbordje, met de drie delen: waar, wat je merkte, voorstel.

<div v-click>

Regel 16: er is alleen een test voor `weken`. Ik weet niet of `kan` bij precies 10 weken `True` geeft. Voeg `assert kan(100, 10) == True` en `assert kan(101, 10) == False` toe?

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:27 tot 0:31), doel 2. Werkblad opdracht 1.
1a, een top bij leesbaar: ik schrijf hem op het bord, de klas zegt voor (ik doe). "Regel 3: de naam weken zegt wat eruit komt. Ik hoefde de functie niet te lezen."
1b, een tip bij leesbaar over kan: in tweetallen (wij doen). Twee tweetallen lezen voor.
1c, een tip bij getest over kan: alleen (jij doet). CONTROLE 4: op het wisbordje, tegelijk omhoog. Dan pas klikken: een voorbeeld.
Wie geen regel heeft, of alleen "meer testen" schrijft: welk deel ontbreekt? Wie kan(100, 10) == False verwacht: samen sporen, 100 euro is precies 10 weken en <= 10 geeft True.
Heeft minder dan 80% het goed, dan schrijf ik drie bordjes over op het bord en wijst de klas per bordje de drie delen aan.
-->

---

# Beoordeel het programma van een ander tweetal

- Per criterium een tip, en een top
- Vwo: ook een tip over de opbouw
- Samen; eerste twee minuten zonder hulp
- Vast? Lees een hint, dan je buur

Formulier blijft liggen. Klaar? Opdracht 6.

Thuis havo: één tip verwerken. Thuis vwo: twee tips en opdracht 5.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN deel 1 (0:31 tot 0:41). Werkblad opdracht 2. Begin pas als controle 4 goed ging. Anders eerst één goede tip bij getest op het bord, de klas wijst de drie delen aan.
Ik zeg de zes punten: wat (opdracht 2, per criterium één tip en minstens één top; vwo ook de opbouw), hoe (samen, de eerste twee minuten zonder hulp), hoe lang (de timer van tien minuten, daarna vier minuten voor opdracht 3), hulp (een hint op het werkblad, dan de buur, dan ik), het werk (het formulier blijft liggen en gaat naar de makers, zonder cijfer) en klaar (opdracht 6). Schuif twee computers door, zie de lijst.
Wie bij controle 4 een fout antwoord had, schrijft eerst met mij één tip bij getest uit.
Tweetal 1 beoordeelt 3, 2 beoordeelt 4, enzovoort (de lijst bij de deur). De eindbalans van D1.25 ligt naast elke computer.
Werkt: gebruik één eis van de eindbalans, een rand en iets ongeldigs. Leesbaar: de vijf vragen, en is er iets dubbel? Getest: de tests in de code en op de eindbalans. Laatste twee minuten: opschrijven en nalezen.
Vaste vragen: "Op welke regel?" "Wat merkte je?" "Wat zou de makers helpen?" "Gaat deze zin over de code of over de makers?"
Na tien minuten: formulier naast de computer laten liggen, terug naar je eigen programma.
-->

---

# Lees je feedback. Kies bij elke tip

- Eerst alles lezen, niets uitleggen
- Overnemen, niet overnemen of navragen
- Bij niet overnemen: schrijf de reden op

<Timer :minuten="4" />

<!--
ZELFSTANDIG WERKEN deel 2 (0:41 tot 0:45). Werkblad opdracht 3. Elk tweetal leest het formulier dat bij zijn eigen programma ligt.
Ieder zet het programma in zijn eigen map of mailt het naar zichzelf, vóór hij weggaat.
Niet naar de beoordelaars lopen om het uit te leggen. Navragen na de les.
Ik luister mee bij tweetallen die in discussie gaan: "Wat schrijf je bij niet overnemen als reden?"
Huiswerk, opdracht 4: de tips verwerken die je overneemt. Havo één tip (ongeveer 15 minuten), vwo twee tips waarvan één herschrijven, plus opdracht 5 (ongeveer 25 minuten). Zoals in D2.5: tests, één stap, tests.
-->

---

# Laat zien wat je meeneemt

```python {all}{lines:true}
def gem(l):
    t = 0
    for x in l:
        t = t + x
    return t / len(l)
```

1. Maak bruikbaar: "Je namen zijn slecht."
2. "Bij een lege lijst stopt het met een ZeroDivisionError." Welk criterium?
3. Je neemt die opmerking over. Wat doe je, in volgorde?
4. Wat vond je het lastigst van deze lessenreeks? Wat helpt?

<style>
.slidev-layout pre.shiki { font-size: 17px !important; }
.slidev-layout ol:not(.keuze) { margin-top: 8px; }
.slidev-layout ol:not(.keuze) > li { font-size: 21px; margin: 0.25em 0; }
</style>

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
1. Bijvoorbeeld: "Regel 1: bij l moest ik de lus lezen om te weten dat het een lijst cijfers is. Misschien cijfers?" (doel 2)
2. Werkt (doel 1). Wie getest zegt omdat er een test ontbreekt: ook dat is een opmerking waard, maar deze gaat over wat er gebeurde.
3. Afspreken wat er bij een lege lijst uit moet komen, daar een test voor schrijven, één verandering, alle tests opnieuw (doel 3).
4. Terugblik op D2: lezen, debuggen, testen, aanpassen, herschrijven, beoordelen. Geen goed of fout; ik lees het om te weten wat ik bij het eindproject eerst herhaal.
Ik sorteer de briefjes op vraag 1. Zonder regel of voorstel: briefje terug met "Wat kan de maker morgen met jouw zin doen?"
-->

---
layout: end
---

# Dit waren de lessen programmeren

Volgende les: wat is informatie eigenlijk?

<!--
AFSLUITING (0:49 tot 0:50). Je kunt een programma schrijven, lezen, testen, aanpassen, herschrijven en beoordelen. Bij het eindproject heb je het allemaal weer nodig.
Volgende les begint domein C (C1.1): gegevens en informatie.
-->
