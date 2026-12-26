---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D2.5 Code herschrijven zonder dat het gedrag verandert"
info: Informatica havo/vwo, domein D Programmeren, subdomein D2 Inspecteren en aanpassen.
layout: cover
---

# Code herschrijven zonder dat het gedrag verandert

Hoeveel regels verander je voor één wens?

<!--
VOORAF. Les D2.5. Vorige les: de code van iemand anders aanpassen (D2.4). Volgende les: elkaars code beoordelen (D2.6).
Klaarleggen: wisbordjes en stiften, werkblad D2.5 (één per leerling), briefjes voor het exit-ticket.
Het bestand zwembad2.py staat klaar op de plek waar de leerlingen bestanden ophalen. Bij binnenkomst: computer aan, zwembad2.py openen, scherm omlaag.
-->

---
clicks: 1
---

# Wat controleerde je na elke stap van het opknappen?

Denk aan de les over leesbare code.

<Keuze :opties="['Dezelfde uitvoer bij dezelfde invoer', 'Het programma is korter', 'Er staat commentaar bij', 'Het programma is sneller']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.20. Iedereen schrijft, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is A. Wie B kiest, denkt dat opknappen inkorten is: de namen werden juist langer. Wie C kiest, noemt één van de vijf vragen. Wie D kiest, denkt aan de computer; opknappen is voor de lezer.
Vervolgvraag: "Hoe controleerde je dat in D1.20?" Met het oog: 12 erin, 135.0 eruit. "En sinds D2.3?" Met asserts.
Brug: "Vorige les heb je het programma van Sam uitgebreid. Daan ook. Dit is zijn versie."
Tweede vraag mondeling, uit D1.19, als traceervraag: op het bord een functie is_groot met return x > 10. "Wat geeft is_groot(12), en wat is_groot(10)?" Goed: True en False. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 12 of 10 zegt, ziet het return als de invoer.
-->

---

# De kindergrens gaat naar 13. Welke regels verander je?

Kinderen tot 13 jaar betalen voortaan 4 euro.

Zoek op je werkblad. Schrijf de regelnummers op je wisbordje.

<Timer :minuten="1" />

<!--
ONTDEKKEN (0:03 tot 0:05). Het programma van Daan staat op het werkblad: 67 regels, alle tests slagen. Werkblad, Ontdekken a.
Eén minuut, alleen. Dan bordjes omhoog. Ik turf hoeveel regels iedereen noemt (twee, drie, vier) en zeg niet wat goed is.
De test op regel 55 (prijs van 12 jaar) mag mee veranderen: de wens verandert de eis (D2.4). Die tel ik niet mee bij de regels van het programma.
-->

---
clicks: 3
---

<script setup>
const deel = (a, b, c, d) => `3|def prijs(leeftijd, heeft_pas):
5|    if leeftijd < ${a}:
~|    ...
23|def tk(groep):
26|        if p["leeftijd"] < ${b}:
~|    ...
30|def bon(groep):
32|    if len(groep) > ${c}:
~|    ...
35|        if persoon["leeftijd"] < ${d}:`
const standenK = [
  { code: deel('12', '12', '12', '12'), tests: [{ t: 'prijs(12, False) == 4' }, { t: 'de andere tests van Daan' }], zeg: 'Vier keer 12. De test op regel 55 wordt prijs(12, False) == 4: de wens verandert de eis.' },
  { code: deel('«13»', '12', '12', '«13»'), tests: [{ t: 'prijs(12, False) == 4', s: 'goed' }, { t: 'de andere tests van Daan', s: 'goed' }], zeg: 'Noor verandert regel 5 en 35. Alle tests slagen. Klaar?' },
  { code: deel('«13»', '12', '12', '«13»'), tests: [{ t: 'prijs(12, False) == 4', s: 'goed' }, { t: 'de andere tests van Daan', s: 'goed' }, { t: 'tk(twaalf) == 1', s: 'fout', kreeg: '0' }], zeg: 'Ben van 12: op de bon staat kind, en eronder Aantal kinderen: 0. Regel 26 is vergeten.' },
  { code: deel('«13»', '«13»', '«13»', '«13»'), tests: [{ t: 'prijs(12, False) == 4', s: 'goed' }, { t: 'de andere tests van Daan', s: 'goed' }, { t: 'tk(twaalf) == 1', s: 'goed' }], zeg: 'Daan verandert alle vier. Weer groen. Maar een groep van 13 krijgt nu geen melding meer.' },
]
</script>

# Twee pogingen, en alle tests slagen

<Vangnet :standen="standenK" :maat="16" />

<!--
ONTDEKKEN (0:05 tot 0:09). Eerst voorspellen, dan klikken. De klas let op de lijst met tests en op de bon: blijven alle tests groen, en klopt de bon?
Klik 1: Noor veranderde regel 5 en 35. Alles groen. "Klaar?"
Klik 2: Ben van 12 komt zwemmen (twaalf is een groep met alleen Ben). Op de bon: Ben kind 4, en Aantal kinderen: 0. "Welke regel vergat Noor?" Regel 26, in tk. "Waarom zag geen test het?" De enige test van tk gebruikt de familie, en daar zit niemand van 12 in.
Klik 3: Daan veranderde alle vier de twaalven. Groen. "Klopt het nu?" De 12 op regel 32 gaat over groepen, niet over kinderen. Een groep van 13 krijgt geen melding meer.
Voor ik doorga: een leerling zegt in eigen woorden wat er bij allebei misging.
Wie het aantal regels goed had (drie: 5, 26 en 35): "Hoe wist je dat regel 32 er niet bij hoort?"
-->

---
layout: statement
---

# Staat iets op drie plekken, dan vergeet je er <Marker>één</Marker>

<!--
ONTDEKKEN (0:09 tot 0:10). De ontdekking in één zin. De vraag "is dit een kind?" staat drie keer in het programma. Bij elke wens moet je ze alle drie vinden, en geen enkele test waarschuwt je.
"Als die vraag op één plek stond, wat was de wens dan geweest?" Eén regel. Hoe je daar komt zonder iets stuk te maken, is deze les.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Herschrijven en een wens uit elkaar houden
- Dubbele code in één functie zetten
- In kleine stappen herschrijven, met tests

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na de puzzel: de leerlingen hebben gezien wat dubbele code kost.
Waarom dit ertoe doet: een programma wordt na elke wens rommeliger. Wie eerst herschrijft, maakt de volgende wens klein. En de tests waarschuwen je als je iets stukmaakt wat getest is.
-->

---
layout: default
class: cols-2-slide
clicks: 1
---

# Herschrijven verandert de code, niet het gedrag

<div class="cols-2">
<div>

**Een wens** (vorige les)

Het programma doet iets anders.

Er komt een test bij, of een test verandert.

</div>
<div v-click>

**Herschrijven**

Het programma doet precies hetzelfde.

De tests blijven gelijk, en ze slagen allemaal.

</div>
</div>

<!--
UITLEG stap 1 (0:11 tot 0:14). Eén nieuw idee: herschrijven, en de tests als controle.
Links: "Vorige les bouwde ik een wens. Het programma ging iets anders doen. Er kwam een test bij, en soms veranderde er een."
Klik, rechts: "Vandaag verander ik de code, maar het programma doet precies hetzelfde. Dat heet herschrijven. Programmeurs zeggen refactoren. De tests verander ik niet. Ze moeten na elke stap allemaal slagen: zo controleer ik alles wat getest is. Wat geen test raakt, zoals de bon, vergelijk ik zelf."
"In D1.20 heette dit opknappen, en je vergeleek de uitvoer met je oog. Nu doet de computer dat, met alle tests tegelijk."
Vraag aan de klas: "Wat gebeurt er met de tests als je een wens bouwt? En als je herschrijft?"
-->

---
clicks: 1
---

# Welke verandering is herschrijven?

<Keuze :opties="['De kindergrens gaat naar 13', 'Een melding bij een grote groep erbij', '<code>tk</code> heet voortaan <code>tel_kinderen</code>', 'Senioren betalen voortaan 4 euro']" :goed="2" />

<!--
CONTROLE 1 (0:14 tot 0:16), doel 1. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is C: een andere naam, op elke plek, en het programma doet hetzelfde. Geen test verandert (de tests van tk krijgen de nieuwe naam mee; wat ze controleren blijft gelijk).
Wie A of D kiest, ziet elke verandering als herschrijven. Vraag bij elke optie: "Doet het programma daarna iets anders?" Bij A, B en D ja, bij C nee.
Wie B kiest: het programma doet iets nieuws. Dat is een wens, ook al blijven de oude tests groen.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, en bij elke optie samen "doet het programma daarna iets anders?"
CONTROLE 1b, wisbordje: "Iemand maakt van < 12 in tk: <= 12. Alle tests slagen. Is dat herschrijven, ja of nee?" (nee: Ben van 12 telt nu mee. Groen zegt alleen iets over wat getest is.)
Heeft minder dan 80% het goed, dan ga ik terug naar slide 4, klik 1 en 2: bij klik 1 was alles groen, en toch was regel 26 vergeten. Wie ja zegt, denkt dat groene tests bewijzen dat het gedrag gelijk is.
-->

---
clicks: 6
---

<script setup>
const oud = (g) => `3|def prijs(leeftijd, heeft_pas):
4|    bedrag = 6
5|    if leeftijd < ${g}:
~|    ...
23|def tk(groep):
24|    n = 0
25|    for p in groep:
26|        if p["leeftijd"] < 12:
~|    ...
34|    for persoon in groep:
35|        if persoon["leeftijd"] < 12:`
const nieuw = (a, b, c, d) => `3|def is_kind(leeftijd):
4|    return leeftijd < ${d}
5|
6|def prijs(leeftijd, heeft_pas):
7|    bedrag = 6
8|    if ${a}:
~|    ...
26|def tk(groep):
27|    n = 0
28|    for p in groep:
29|        if ${b}:
~|    ...
37|    for persoon in groep:
38|        if ${c}:`
const A0 = 'leeftijd < 12'
const B0 = 'p["leeftijd"] < 12'
const C0 = 'persoon["leeftijd"] < 12'
const A1 = 'is_kind(leeftijd)'
const B1 = 'is_kind(p["leeftijd"])'
const C1 = 'is_kind(persoon["leeftijd"])'
const g = (t) => ({ t, s: 'goed' })
const daan = g('de 11 tests van Daan')
const rand = g('tk(twaalf) == 0')
const paar = [g('is_kind(11) == True'), g('is_kind(12) == False')]
const standenS = [
  { code: oud('12'), tests: [daan], zeg: 'Drie keer dezelfde vraag: is dit een kind? Eerst het vangnet: alle tests slagen.' },
  { code: oud('12'), tests: [daan, rand], zeg: 'Stap 1: een randtest erbij. Is tk getest bij 12? Nee. Ben van 12 is geen kind.' },
  { code: nieuw(A0, B0, C0, '12').replace('3|def is_kind(leeftijd):', '3|«def is_kind(leeftijd):»').replace('4|    return leeftijd < 12', '4|«    return leeftijd < 12»'), tests: [daan, rand, ...paar], zeg: 'Stap 2: de functie is_kind, met twee tests. Nog niemand roept hem aan.' },
  { code: nieuw(`«${A1}»`, B0, C0, '12'), tests: [daan, rand, ...paar], zeg: 'Stap 3: alleen prijs. Alle tests: groen.' },
  { code: nieuw(A1, `«${B1}»`, C0, '12'), tests: [daan, rand, ...paar], zeg: 'Stap 4: alleen tk. Alle tests: groen.' },
  { code: nieuw(A1, B1, `«${C1}»`, '12'), tests: [daan, rand, ...paar], zeg: 'Stap 5: de bon. Groen. De vraag staat nu op één plek.' },
  { code: nieuw(A1, B1, C1, '«13»'), tests: [g('de andere 10 tests van Daan'), g('prijs(12, False) == 4'), g('tk(twaalf) == 1'), g('is_kind(11) == True'), g('is_kind(12) == True')], zeg: 'Nu de wens: één regel. Dat is geen herschrijven: de tests over 12 veranderen mee.' },
]
</script>

# Eén stap, alle tests. Dan pas de volgende

<Vangnet :standen="standenS" :maat="15" kolommen="minmax(0, 1.25fr) minmax(0, 1fr)" />

<!--
VOORDOEN, hardop denken (0:16 tot 0:23). Uitleg stap 2. Eén nieuw idee: dubbele code naar één functie, in kleine stappen.
Twee vragen bij elke klik: "Wat is de kleinste stap die ik nu kan zetten?" en "Zijn de tests nog groen?"
Klik 0: drie keer < 12. Alle tests slagen.
Klik 1: het vangnet nakijken. prijs is getest bij 12 (regel 55), tk alleen met de familie. Een randtest erbij: twaalf is een groep met alleen Ben van 12, verwacht 0. Die test verandert niets aan het programma. Code zonder tests herschrijf je niet.
Klik 2: is_kind bovenaan. Erin een leeftijd, eruit True of False. De vergelijking geeft zelf al True of False, dus die geef ik meteen terug. Een paar tests: 11 en 12.
Vóór klik 3, 4 en 5 vraag ik: "Groen of rood?" Daarna klik ik. De klas let op de lijst met tests en op welke regel verandert; na klik 3 verklaart een leerling waarom de tests nog groen zijn.
Klik 4: in tk zit de leeftijd in de dictionary, dus is_kind(p["leeftijd"]).
Klik 5: de bon. De vraag staat nu op één plek. Geen test roept bon aan, dus na deze stap vergelijk ik ook de bon met die van het begin.
Klik 6: de wens van slide 3. Eén regel. Het gedrag verandert, dus de tests over 12 veranderen mee (D2.4). De 12 van de grote groep heb ik niet aangeraakt.
Na klik 6: "Vijf stappen, en na elke stap alle tests. Dat voelt langzaam. Kijk wat er gebeurt als het misgaat."
-->

---
clicks: 1
---

# <code>is_kind</code> bestaat en <code>prijs</code> gebruikt hem. Wat nu?

<Keuze :opties="['Meteen ook tk en bon vervangen', 'Alle tests uitvoeren', 'De oude regel als reserve laten staan', 'De test met 12 weghalen']" :goed="1" />

<!--
CONTROLE 2 (0:23 tot 0:25), doel 3. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is B: na elke stap alle tests.
Wie A kiest, wil tempo maken. Gaat het mis, dan weet je niet in welke van de drie regels. Wie C kiest: dan staat de vraag er weer twee keer. Wie D kiest, ziet tests als iets wat in de weg zit: bij herschrijven verander je geen test.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, klik 3 en 4, met bij elke klik "groen of rood?"
CONTROLE 2b, wisbordje: "Je laat drie plekken tegelijk is_kind aanroepen en voert daarna de tests uit. Is dat één stap, ja of nee?" (nee: één plek per stap, daarna alle tests).
-->

---
clicks: 2
---

<script setup>
const tk = (regel) => `3|def is_kind(leeftijd):
4|    return leeftijd < 12
~|    ...
26|def tk(groep):
27|    n = 0
28|    for p in groep:
29|        if ${regel}:
30|            n = n + 1
31|    return n`
const g = (t) => ({ t, s: 'goed' })
const standenR = [
  { code: tk('«is_kind(p)»'), tests: [g('de tests van prijs en totaal'), { t: 'tk(familie) == 2', s: 'fout', kreeg: 'TypeError' }, { t: 'tk(twaalf) == 0', s: 'fout', kreeg: 'TypeError' }, g('is_kind(11) en is_kind(12)')], zeg: 'Stap 4, te snel getypt. Rood. Vóór deze stap was alles groen.' },
  { code: tk('p["leeftijd"] < 12'), tests: [g('de tests van prijs en totaal'), g('tk(familie) == 2'), g('tk(twaalf) == 0'), g('is_kind(11) en is_kind(12)')], zeg: 'Ik repareer niet in code die rood is. Ctrl+Z: terug naar groen.' },
  { code: tk('«is_kind(p["leeftijd"])»'), tests: [g('de tests van prijs en totaal'), g('tk(familie) == 2'), g('tk(twaalf) == 0'), g('is_kind(11) en is_kind(12)')], zeg: 'Dezelfde stap opnieuw. is_kind wil een leeftijd, geen hele persoon. Groen.' },
]
</script>

# Een test is rood? Draai je laatste stap terug

<Vangnet :standen="standenR" :maat="16" />

<!--
VOORDOEN, hardop denken (0:25 tot 0:28). Uitleg stap 3. Eén nieuw idee: bij een rode test draai je de laatste stap terug.
Klik 0: "Een andere keer. Stap 4, in tk. Ik typ snel is_kind(p). Alle tests: rood. tk geeft een TypeError."
Vóór klik 1: "Waar zit de fout?" De klas zegt het: in de regel die ik net veranderde. Het zoekgebied is één stap (D1.23).
Klik 1: "Ik ga niet repareren in iets wat rood is. Ctrl+Z. Alles groen. Nu weet ik weer dat het werkt."
Klik 2: "Dezelfde stap opnieuw, en beter kijken. p is een hele persoon, is_kind wil een leeftijd."
Op de slide zie je elke test apart. Python stopt bij de eerste die niet klopt; van de tests eronder weet je dan nog niets.
Slotzin: "Kleine stappen zijn niet traag. Grote stappen zijn traag: dan zoek je een fout in alles tegelijk."
Niet in deze les: versiebeheer. Terug kan met Ctrl+Z of met de kopie.
-->

---
clicks: 1
---

# Na je vierde stap is een test rood. Wat eerst?

<Keuze :opties="['Het hele programma sporen', 'De test aanpassen', 'De laatste stap terugdraaien', 'Doorgaan en straks kijken']" :goed="2" />

<!--
CONTROLE 3 (0:28 tot 0:30), doel 3. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is C: na stap 3 was alles groen, dus de fout zit in stap 4.
Wie A kiest, vergeet dat het vóór de laatste stap groen was. Wie B kiest: bij herschrijven heeft de test altijd gelijk, het gedrag mocht niet veranderen. Wie D kiest: dan stapelen de fouten op en is het zoekgebied straks alles.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, klik 1.
-->

---
clicks: 1
---

<script setup>
const standenO = [
  {
    code: `7|    if leeftijd >= 65:
8|        bedrag = 5
~|    ...
36|            soort = "kind"
37|        elif persoon["leeftijd"] >= 65:
38|            soort = "senior"`,
    tests: [{ t: 'alle tests', s: 'goed' }],
    zeg: 'De vraag "is dit een senior?" staat twee keer: regel 7 en regel 37.',
  },
  {
    code: `~|«def is_senior(leeftijd):»
~|«    return leeftijd >= 65»
~|    ...
7|    if «is_senior(leeftijd)»:
8|        bedrag = 5
~|    ...
36|            soort = "kind"
37|        elif «is_senior(persoon["leeftijd"])»:
38|            soort = "senior"`,
    tests: [{ t: 'alle tests', s: 'goed' }, { t: 'is_senior(64) == False', s: 'goed' }, { t: 'is_senior(65) == True', s: 'goed' }],
    zeg: 'Eén functie, twee plekken. Na elke stap alle tests.',
  },
]
</script>

# Samen: is dit een senior?

<Vangnet :standen="standenO" :maat="16" />

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:30 tot 0:36), doel 2 en 3. Werkblad opdracht 1, op papier.
1a: de functie is_senior schrijf ik op het bord, de klas zegt voor (ik doe).
1b: twee tests, een paar bij 65, in tweetallen (wij doen). "Welke regels gaan is_senior aanroepen?" 7 en 37.
1c: de nieuwe regel 7 en regel 37, alleen (jij doet).
CONTROLE 4 op het wisbordje: regel 37 zoals hij wordt. Goed: elif is_senior(persoon["leeftijd"]):
Wie is_senior(persoon) schrijft, maakt de fout van de vorige slide. Wie is_senior >= 65 schrijft, ziet de functie als een getal.
Daarna pas klikken. 1d (de stappen in volgorde, met na elke stap alle tests) maakt wie klaar is; de rest bij het zelfstandig werken.
Heeft minder dan 80% het goed, dan doen we klik 4 van slide 9 samen nog eens: welk deel van de regel wordt het argument?
-->

---

# Nu jij: herschrijf, één stap tegelijk

- Havo: opdracht 2
- Vwo: opdracht 4
- Eerste twee minuten: alleen, zonder hulp
- Vast? Lees een hint, dan je buur

Klaar? Opdracht 6.

Thuis havo: 3a tot en met 3c, 5 en de rest van 2. Thuis vwo: 2, 3c, 3d en 5.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:45). Begin pas als controle 4 goed ging. Anders schrijf ik regel 7 en 37 samen met de klas op het bord.
Ik zeg de zes punten: wat (havo opdracht 2, vwo opdracht 4), hoe (alleen, de eerste twee minuten zonder hulp, na elke stap uitvoeren en het logboek invullen), hoe lang (de timer van negen minuten), hulp (een hint op het werkblad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk staat op de slide) en klaar (opdracht 6).
Schermen omhoog: zwembad2.py staat open, ook voor vwo: opdracht 4 werkt op het bestand van Daan. Eerst een kopie, dan alle tests.
Wie bij controle 4 een fout antwoord had, werkt eerst met mij aan opdracht 2, alleen is_kind.
Ik loop eerst langs wie bij controle 4 is_senior(persoon) schreef.
Vaste vragen: "Was het groen voor je begon?" "Wat was je laatste stap?" "Welke test is rood, en wat deed je vlak daarvoor?" "Moest je een test veranderen? Dan was het geen herschrijven."
Havo doet de hele tijd opdracht 2; wie stap 6 tot en met 8 (is_senior) niet af heeft, maakt die thuis.
Huiswerk: havo opdracht 3a tot en met 3c, opdracht 5 en de rest van 2. Vwo opdracht 2, 3c, 3d en 5. Klaar? Opdracht 6, in je eigen practicumprogramma.
-->

---

# Laat zien wat je meeneemt

```python {all}{lines:true}
def huur_fiets(dagen):
    if dagen >= 7:
        return dagen * 8 - 5
    return dagen * 8

def huur_step(dagen):
    if dagen >= 7:
        return dagen * 5 - 5
    return dagen * 5
```

(a) De weekkorting wordt 6 euro. (b) De dubbele regels gaan naar `huur(dagen, dagprijs)`.

1. Welke van de twee is herschrijven? Waarom?
2. Bouw alleen (b): schrijf `huur`. Wat staat er daarna nog in `huur_fiets`?
3. Je doet b in drie stappen. Wanneer test je?

<style>
.slidev-layout pre.shiki { font-size: 15px !important; }
.slidev-layout p { margin: 8px 0 0; font-size: 20px; max-width: none; }
.slidev-layout ol:not(.keuze) { margin-top: 4px; }
.slidev-layout ol:not(.keuze) > li { font-size: 20px; margin: 0.2em 0; }
</style>

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
1. b is herschrijven: het gedrag blijft gelijk, de tests ook. a verandert de uitkomst: een wens (doel 1).
2. def huur(dagen, dagprijs): if dagen >= 7: return dagen * dagprijs - 5, anders return dagen * dagprijs. In huur_fiets: return huur(dagen, 8) (doel 2).
3. Vóór de eerste stap en na elke stap: huur maken, tests; huur_fiets, tests; huur_step, tests (doel 3).
Ik sorteer de briefjes op vraag 3. Wie alleen "aan het eind" schrijft, spreek ik aan het begin van D2.6 kort aan.
-->

---
layout: end
---

# Wat is goede code eigenlijk?

Volgende les: elkaars code beoordelen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op D2.6. Je kunt nu code lezen, fouten zoeken, testen, aanpassen en herschrijven. Volgende les beoordeel je het practicumprogramma van een ander tweetal, en geef je feedback waar de maker iets mee kan.
Neem je eigen practicumprogramma mee: het staat klaar op de computer.
-->
