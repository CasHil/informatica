---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B3.2 Een automaat tekenen en lezen"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B3 Automaten.
layout: cover
---

# Een automaat tekenen en lezen

Leg een draaihek uit zonder één zin. Lukt dat?

<!--
Les B3.2. Vorige les: B3.1 Toestanden: wat een machine onthoudt. Volgende les: B3.3 Automaten die invoer goedkeuren of afkeuren.
Klaarleggen: wisbordjes en stiften (of kladpapier voor het tekenen), werkblad B3.2 (één per leerling, pas uitdelen bij slide 14), exit-tickets.
-->

---
clicks: 1
---

# Welke toestand na duw, munt, munt, duw?

Het hek begint dicht.

| Toestand | munt | duw |
| --- | --- | --- |
| dicht | open | dicht |
| open | open | dicht |

<Keuze :opties="['dicht', 'open']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B3.1: de overgangstabel van het draaihek.
Weg: dicht, dicht, open, open, dicht. Antwoord: dicht.
Wie open kiest, stopt na de munten of vergeet de laatste duw. Vraag: "In welke toestand begin je?" (dicht) en "Wat is de invoer?"
Tweede vraag, mondeling, uit B1.9: "Je tekende een graaf. Hoe heten de punten en hoe heten de lijnen ertussen?" Knopen en kanten. Ik wacht minstens drie seconden en kies een leerling met een naamstokje; een tweede leerling herhaalt het antwoord.
-->

---

# Teken hoe het hek werkt

Gebruik geen tabel en geen zinnen. Iemand die het hek niet kent, moet het snappen. In tweetallen, vier minuten.

| Toestand | munt | duw |
| --- | --- | --- |
| dicht | open | dicht |
| open | open | dicht |

<!--
ONTDEKKEN (0:03 tot 0:07). Tweetallen, op een wisbordje of kladpapier, vier minuten.
Ik zeg niet "teken cirkels en pijlen"; ik laat ze zelf kiezen. Ik loop rond en kies twee of drie tekeningen om straks te laten zien: één met cirkels en pijlen, één met een blokjes- of lijstjesvorm, één met een afwijkende keuze.
Vragen die helpen: "Hoe weet iemand die dit niet kent waar je begint?" "Wat teken je als het hek na een duw dicht blijft?"
-->

---
clicks: 3
---

# Wat hebben jullie tekeningen gemeen?

<Automaat
  :toestanden="[
    { id: 'dicht', x: 170, y: 120, stap: 1 },
    { id: 'open', x: 690, y: 120, stap: 1 },
  ]"
  :overgangen="[
    { van: 'dicht', naar: 'open', label: 'munt', stap: 2 },
    { van: 'open', naar: 'dicht', label: 'duw', stap: 2 },
    { van: 'dicht', naar: 'dicht', label: 'duw', lus: 'boven', stap: 2 },
    { van: 'open', naar: 'open', label: 'munt', lus: 'boven', stap: 2 },
  ]"
  :label-stap="3"
  :hoogte="250" />

<!--
ONTDEKKEN (0:07 tot 0:09). Eerst de tekeningen van de klas laten zien en vragen: "Wat hebben ze gemeen?" Daarna pas klikken.
Klik 1: een cirkel per toestand. Klik 2: een pijl per vakje van de tabel, "van waar naar waar". Klik 3: het woord bij de pijl is de invoer.
Ik zeg de namen: de cirkel is de toestand, de pijl is de overgang, het woord is het label. Ik lees één pijl voor: "Van dicht naar open, bij munt."
Verbinding: dit lijkt op de graaf uit B1.9 (knopen en kanten); hier staat bij elke pijl ook een label.
Voor de klik voorspelt de klas wat ze gemeen hebben, ik zeg waar ze op let (cirkel, pijl, woord), en een leerling verklaart waarom elk onderdeel nodig is.
Het woord lus komt pas op slide 7, waar de eerste lus wordt getekend.
-->

---
clicks: 1
---

# Waar begint het hek?

<Automaat
  :toestanden="[
    { id: 'dicht', x: 170, y: 120, begin: true, beginStap: 1 },
    { id: 'open', x: 690, y: 120 },
  ]"
  :overgangen="[
    { van: 'dicht', naar: 'open', label: 'munt' },
    { van: 'open', naar: 'dicht', label: 'duw' },
    { van: 'dicht', naar: 'dicht', label: 'duw', lus: 'boven' },
    { van: 'open', naar: 'open', label: 'munt', lus: 'boven' },
  ]"
  :hoogte="250" />

<!--
ONTDEKKEN (0:09 tot 0:10). Zonder klik zie je het plaatje van de vorige slide. Vraag: "Is het hek aan het begin dicht of open? Wat zegt de tekening?" De tekening zegt het niet.
Klik: de pijl van nergens. Dat is de begintoestand. Zonder die pijl weet een lezer niet waar hij zijn vinger moet neerzetten.
Wie dit al in de eigen tekening had, mag dat laten zien. Een leerling verklaart waarom de beginpijl nodig is.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een tabel omzetten in een tekening
- Met je vinger zeggen waar je uitkomt
- Door tellen zien welke pijl mist

</Stagger>

<!--
DOELEN (0:10 tot 0:11). Waarom dit ertoe doet: een tekening zie je in één blik, een tabel moet je lezen. Ontwerpers van apparaten, spellen en apps tekenen eerst, en een ontbrekende pijl is een fout die je ziet.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria. Elk doel komt terug: controle 2 (doel 1), controle 3 (doel 2), controle 4 (doel 3) en het exit-ticket.
-->

---
clicks: 4
---

# De kluis: elke rij wordt pijlen

<div class="cols-2">
<div>

<table>
<thead><tr><th>Toestand</th><th>A</th><th>B</th></tr></thead>
<tbody>
<tr><td :style="{ background: $clicks === 2 ? 'var(--c-sunflower)' : 'transparent' }">leeg</td><td :style="{ background: $clicks === 2 ? 'var(--c-sunflower)' : 'transparent' }">half</td><td :style="{ background: $clicks === 2 ? 'var(--c-sunflower)' : 'transparent' }">leeg</td></tr>
<tr><td :style="{ background: $clicks === 3 ? 'var(--c-sunflower)' : 'transparent' }">half</td><td :style="{ background: $clicks === 3 ? 'var(--c-sunflower)' : 'transparent' }">half</td><td :style="{ background: $clicks === 3 ? 'var(--c-sunflower)' : 'transparent' }">open</td></tr>
<tr><td :style="{ background: $clicks === 4 ? 'var(--c-sunflower)' : 'transparent' }">open</td><td :style="{ background: $clicks === 4 ? 'var(--c-sunflower)' : 'transparent' }">open</td><td :style="{ background: $clicks === 4 ? 'var(--c-sunflower)' : 'transparent' }">open</td></tr>
</tbody>
</table>

</div>
<div>

<Automaat
  :breedte="500"
  :hoogte="250"
  :toestanden="[
    { id: 'leeg', x: 100, y: 150, begin: true, stap: 1 },
    { id: 'half', x: 260, y: 150, stap: 1 },
    { id: 'open', x: 420, y: 150, stap: 1 },
  ]"
  :overgangen="[
    { van: 'leeg', naar: 'half', label: 'A', stap: 2 },
    { van: 'leeg', naar: 'leeg', label: 'B', lus: 'boven', stap: 2 },
    { van: 'half', naar: 'half', label: 'A', lus: 'boven', stap: 3 },
    { van: 'half', naar: 'open', label: 'B', stap: 3 },
    { van: 'open', naar: 'open', label: 'A, B', lus: 'boven', stap: 4 },
  ]" />

</div>
</div>

<!--
UITLEG stap 1 (0:11 tot 0:17). Ik doe het tekenen voor met de kluis uit B3.1 (code A gevolgd door B). Eén klik per denkstap:
Klik 1: "Drie rijen in de tabel, dus drie cirkels. Ik zet de begintoestand erbij: de kluis begint in leeg."
Klik 2: "Rij leeg. Bij A gaat hij naar half: een pijl van leeg naar half met A. Bij B blijft hij leeg: een pijl van leeg naar leeg. Zo'n pijl heet een lus."
Klik 3: "Rij half. Bij A blijft hij half: een lus. Bij B gaat hij naar open: een pijl van half naar open."
Klik 4: "Rij open. Bij A blijft hij open, bij B ook. A en B hebben dezelfde bestemming: ik teken één lus en zet er A, B bij, gescheiden door een komma."
Verbinding: bij elke klik zeg ik welke rij van de tabel bij welke pijlen hoort (van tabel naar tekening).
Nieuw idee op deze slide: elk vakje van de tabel is één overgang; een pijl kan voor meer dan één overgang staan. Wat nog niet komt: eindtoestanden (B3.3).
-->

---
clicks: 1
---

# Half geeft bij A weer half. Wat teken je?

<Keuze :opties="['Een pijl van half naar open met A', 'Een pijl van leeg naar half met A', 'Een lus bij half met A', 'Niets, want er verandert niets']" :goed="2" />

<!--
CONTROLE 2, 2b en 2c (0:17 tot 0:18). Doel 1. Wisbordjes, tegelijk omhoog.
Antwoord C: een lus is een overgang van een toestand naar zichzelf.
Wie D kiest, denkt dat "geen verandering" geen pijl nodig heeft. Terug naar slide 7, klik 2: ook B in leeg is een lus.
Wie A of B kiest, verwisselt van en naar of pakt de verkeerde rij: wijs de rij en de kolom in de tabel aan.
CONTROLE 2b (wisbordje): "Een pijl van de ene cirkel naar een andere cirkel. Is dat een lus? Ja of nee." Goed: nee, een lus begint en eindigt bij dezelfde cirkel.
CONTROLE 2c (wisbordje): "Is een cirkel een overgang? Ja of nee." Goed: nee. Een overgang is één vakje van de tabel; je tekent hem als pijl. Op één pijl kunnen twee overgangen staan.
Minder dan 80% goed: nog één vakje samen tekenen (open, bij A).
-->

---
clicks: 4
---

# Volg de pijlen met je vinger

<Automaat
  :toestanden="[
    { id: 'leeg', x: 150, y: 150, begin: true },
    { id: 'half', x: 430, y: 150 },
    { id: 'open', x: 710, y: 150 },
  ]"
  :overgangen="[
    { van: 'leeg', naar: 'half', label: 'A' },
    { van: 'leeg', naar: 'leeg', label: 'B', lus: 'boven' },
    { van: 'half', naar: 'half', label: 'A', lus: 'boven' },
    { van: 'half', naar: 'open', label: 'B' },
    { van: 'open', naar: 'open', label: 'A, B', lus: 'boven' },
  ]"
  invoer="BAAB"
  :hoogte="250" />

<!--
VOORDOEN, hardop denken (0:18 tot 0:22). Nu lezen, de andere kant op. Invoer B A A B, de kluis begint in leeg. Eén klik per symbool. Drie zinnen, steeds hetzelfde:
"Waar staat mijn vinger?" "Wat is het volgende symbool?" "Welke pijl uit deze cirkel heeft dat label?"
Klik 1: "Mijn vinger staat op leeg, de begintoestand. Volgende symbool: B. Uit leeg gaat een pijl met B; die gaat terug naar leeg."
Klik 2: "Vinger op leeg. Volgende: A. De pijl met A gaat naar half."
Klik 3: "Vinger op half. A. De lus met A: ik blijf op half."
Klik 4: "Vinger op half. B. De pijl met B gaat naar open. De invoer is op: ik ben in open."
Ik zeg erbij: je kijkt alleen naar de pijlen die uit je cirkel vertrekken. Vanaf klik 3 zegt de klas de toestand voordat ik klik (voorspellen); ik zeg dat ze alleen naar de pijlen uit hun eigen cirkel kijken (waarnemen). Een leerling verklaart waarom een lus geen stap terug is.
Verbinding: ik lees de tekening terug naar de invoer, de andere kant op dan op slide 7.
-->

---
clicks: 1
---

# Waar eindig je na kort, lang, kort, kort?

<Automaat
  :toestanden="[
    { id: 'uit', x: 150, y: 105, begin: true },
    { id: 'zacht', x: 430, y: 105 },
    { id: 'fel', x: 710, y: 105 },
  ]"
  :overgangen="[
    { van: 'uit', naar: 'zacht', label: 'kort' },
    { van: 'zacht', naar: 'fel', label: 'kort' },
    { van: 'zacht', naar: 'uit', label: 'lang', buig: 22 },
    { van: 'fel', naar: 'uit', label: 'kort, lang', buig: 150 },
    { van: 'uit', naar: 'uit', label: 'lang', lus: 'onder' },
  ]"
  :hoogte="215" />

<Keuze :opties="['uit', 'fel', 'zacht', 'geen pijl']" :goed="1" />

<!--
CONTROLE 3 en 3b (0:22 tot 0:24). Doel 2, met een nieuw plaatje. Weg: uit, zacht, uit (lang), zacht, fel. Antwoord: fel.
Wie zacht kiest, mist de laatste kort. Wie uit kiest, leest bij zacht het label "lang" verkeerd of blijft bij de lus hangen.
Wie "geen pijl" kiest, ziet over het hoofd dat elke toestand hier een pijl heeft voor kort en voor lang; wijs dat aan.
CONTROLE 3b (wisbordje): "De cirkel die het meest links staat. Is dat de begintoestand? Ja of nee." Goed: nee, de pijl van nergens wijst de begintoestand aan, niet de plek.
Minder dan 80% goed: nog één rij, nu met de vinger op het scherm.
-->

---
clicks: 2
---

# Wat doet de kluis bij A en dan B?

<Automaat
  :toestanden="[
    { id: 'leeg', x: 150, y: 150, begin: true },
    { id: 'half', x: 430, y: 150 },
    { id: 'open', x: 710, y: 150 },
  ]"
  :overgangen="[
    { van: 'leeg', naar: 'half', label: 'A' },
    { van: 'leeg', naar: 'leeg', label: 'B', lus: 'boven' },
    { van: 'half', naar: 'half', label: 'A', lus: 'boven' },
    { van: 'open', naar: 'open', label: 'A, B', lus: 'boven' },
  ]"
  invoer="AB"
  :hoogte="250" />

<!--
ONTDEKKEN deel 2 (0:24 tot 0:27). Dezelfde kluis, maar iemand vergat een pijl te tekenen (die van half bij B). Eerst voorspellen: "Wat doet de machine?" Ik noteer de antwoorden (open? blijft half? kapot?). Ik zeg dat ze moeten letten op de cirkel waar de machine blijft hangen.
Klik 1: A, de kluis gaat naar half. Klik 2: B, geen pijl. De machine zit vast. Een echt apparaat doet dan iets onvoorspelbaars.
Een leerling verklaart waarom de machine vastzit. Vraag: "Welke pijl moet erbij?" (half naar open met B.) "Hoe had je dit kunnen zien aan de tabel?" (er is een vakje leeg gebleven)
-->

---
clicks: 1
---

# Uit elke cirkel: per symbool één pijl

Een symbool is één soort invoer, zoals A. Drie toestanden en twee symbolen: zes overgangen.

<div v-click>

Twee pijlen voor hetzelfde symbool mag ook niet: dan weet de machine niet welke.

</div>

<!--
UITLEG stap 2 (0:27 tot 0:28). Eén nieuw idee: compleet. Tel per cirkel de symbolen op de pijlen die eruit gaan. Je moet alle symbolen tegenkomen, elk precies één keer.
Tellen: drie toestanden keer twee symbolen is zes overgangen. Een pijl met "A, B" telt voor twee. Ik tel de kluis op slide 7 samen met de klas: zes.
Klik: het tweede geval, dubbel. Het mag niet, want "wat doet de machine bij B?" moet één antwoord hebben. Dit geldt voor de automaten in deze lessen.
-->

---
clicks: 1
---

# Wat klopt er niet aan deze spelfiguur?

<Automaat
  :toestanden="[
    { id: 'gezond', x: 150, y: 105, begin: true },
    { id: 'gewond', x: 430, y: 105 },
    { id: 'dood', x: 710, y: 105 },
  ]"
  :overgangen="[
    { van: 'gezond', naar: 'gewond', label: 'raak' },
    { van: 'gewond', naar: 'gezond', label: 'genees' },
    { van: 'gezond', naar: 'gezond', label: 'genees', lus: 'boven' },
    { van: 'gewond', naar: 'dood', label: 'raak' },
    { van: 'dood', naar: 'dood', label: 'raak', lus: 'boven' },
  ]"
  :hoogte="185" />

<Keuze :opties="['Niets', 'Gezond: twee pijlen voor genees', 'Gewond: de pijl voor raak ontbreekt', 'Dood: de pijl voor genees ontbreekt']" :goed="3" />

<!--
CONTROLE 4 en 4b (0:28 tot 0:30). Doel 3. Tel per cirkel: gezond raak en genees, gewond raak en genees, dood alleen raak. Antwoord D.
Wie B kiest, telt de pijl genees van gewond naar gezond bij gezond mee: wijs alleen de pijlen aan die uit gezond vertrekken (raak en genees, elk één). Wie C kiest, ziet niet dat gewond zowel raak als genees heeft: tel per cirkel de pijlen die eruit gaan.
Wie A kiest, vindt dat de spelfiguur toch dood blijft. Ook dan moet er een pijl zijn, anders weet de machine niet wat hij moet doen.
CONTROLE 4b (wisbordje): "Drie toestanden en twee symbolen: is een tekening met vijf overgangen compleet? Ja of nee." Goed: nee, compleet is zes overgangen, per cirkel één per symbool. Een pijl met "A, B" telt voor twee, dus een tekening met vijf pijlen kan wel compleet zijn.
Minder dan 80% goed: tel samen de pijlen bij dood en daarna bij gewond.
Ik ga alleen verder met het begeleid tekenen als dit goed gaat.
-->

---
clicks: 1
---

# Samen: teken de lamp

| Toestand | kort | lang |
| --- | --- | --- |
| uit | zacht | uit |
| zacht | fel | uit |
| fel | uit | uit |

<div v-click>

<Automaat
  :toestanden="[
    { id: 'uit', x: 150, y: 90, begin: true },
    { id: 'zacht', x: 430, y: 90 },
    { id: 'fel', x: 710, y: 90 },
  ]"
  :overgangen="[
    { van: 'uit', naar: 'zacht', label: 'kort' },
    { van: 'zacht', naar: 'fel', label: 'kort' },
    { van: 'zacht', naar: 'uit', label: 'lang', buig: 22 },
    { van: 'fel', naar: 'uit', label: 'kort, lang', buig: 150 },
    { van: 'uit', naar: 'uit', label: 'lang', lus: 'onder' },
  ]"
  :hoogte="215" />

</div>

<!--
BEGELEIDE INOEFENING (0:30 tot 0:36). Deel nu het werkblad uit, opdracht 1. Er staat alleen een tabel. Klik pas om te controleren.
Ik doe: de drie cirkels en de begintoestand op het bord, plus de rij "uit" (kort naar zacht, lang een lus), met de zinnen van slide 7.
Wij doen: de rij "zacht". De klas zegt de pijlen: kort naar fel, lang naar uit.
Jij doet: de rij "fel" zelf, daarna maak je de hele tekening af. De klas werkt twee minuten alleen. Daarna controleren met de klik.
Let op: bij fel zijn kort en lang allebei "naar uit": één pijl met "kort, lang". Wie twee pijlen tekent, heeft het ook goed.
Op het werkblad staat een controle: tel de overgangen (drie toestanden, twee symbolen: zes).
Wie de lamp zonder hulp kan tekenen, doet dat meteen en begint aan opdracht 3.
-->

---

# Nu jij: werk zelfstandig verder op het werkblad

- Havo: opdracht 2 en 3
- Vwo: opdracht 3 en 4
- De eerste twee minuten werk je alleen
- Vast? Hint, dan je buur, dan ik

Lastig? Maak opdracht 1 af. Klaar? Opdracht 5 en 6.

Thuis vwo: 2 en 5.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Ik begin pas als controle 3 en 4 goed gingen. Gaat het niet goed, dan maak ik eerst de lamp klassikaal af.
Zeg bij huiswerk: wie havo doet, heeft geen huiswerk.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 5 en 6).
Wie bij controle 3 of 4 onder de balk zat, werkt eerst met mij aan opdracht 1. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Geen computer nodig.
Opdracht 2 is voor vwo huiswerk.
-->

---

# Laat zien wat je meeneemt

1. Een lamp heeft een knop. Een druk op de knop wisselt tussen uit en aan. Tik je tegen de lamp, dan gebeurt er niets. De lamp begint uit. Teken de automaat met de invoer knop en tik.
2. Hoeveel overgangen heeft een automaat met vier toestanden en drie symbolen?
3. Hoe weet je waar een automaat begint?

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje met je naam; inleveren bij de deur.
Antwoorden: 1 twee cirkels, uit (begin) en aan; pijlen met knop heen en terug; bij beide een lus met tik (doel 1).
2 Twaalf (4 keer 3). Ik let op wie "een pijl per toestand" antwoordt (doel 3). 3 De pijl van nergens naar de begintoestand (doel 2: lezen begint bij de begintoestand).
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 1, dan teken ik aan het begin van de volgende les de lamp nog eens met de klas.
-->

---
layout: end
---

# Wanneer zegt een automaat ja?

Volgende les: automaten die invoer goedkeuren of afkeuren

<!--
AFSLUITING (0:49). Vooruitblik op B3.3: een automaat kan ook een woord herkennen of afwijzen. Hoe? Dat ontdekken we.
-->
