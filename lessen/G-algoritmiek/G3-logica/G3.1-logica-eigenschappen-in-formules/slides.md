---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "G3.1 Logica: precies opschrijven wat een programma doet"
info: Informatica havo/vwo, keuzethema G Algoritmiek, berekenbaarheid en logica, subdomein G3 Logica.
layout: cover
---

# Precies opschrijven wat een programma doet

Kan een computer raden wat je bedoelt?

<!--
Les G3.1. Voorkennis: and, or, not (D1.6), tegenvoorbeeld en testen (B1.8, D2.3). Volgende les: geen in dit thema.
Klaarleggen: wisbordjes en stiften, werkblad G3.1, exit-tickets, papier voor de situaties.
-->

---
clicks: 1
---

# Wat geeft deze voorwaarde?

`leeftijd = 16` en `heeft_kaart = True`. Wat is `leeftijd >= 18 and heeft_kaart`?

<Keuze :opties="['True', 'False', 'Een foutmelding', '16']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.5 en D1.6.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Daarna klik ik.
Goed: B. De eerste vergelijking is False, dus de hele and is False.
Wie A kiest, kijkt alleen naar heeft_kaart: and vraagt dat beide waar zijn. Wie C of D kiest, heeft de vergelijking niet als True of False gelezen.
Ik zeg: "and, or en not geven True of False. Daar gaat vandaag over: hoe schrijf je precies op wat een programma moet doen?"
Tweede vraag, mondeling, uit B1.8: "Een functie slaagt voor drie tests. Is hij dan goed?" Nee: drie tests zeggen niet dat hij altijd klopt, en één tegenvoorbeeld bewijst wel dat hij fout is. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het antwoord in eigen woorden herhalen. Wie ja zegt, denkt dat tests bewijzen: dat heb ik straks nodig bij slide 16.
-->

---

# Zo gaat de les van vandaag

- Eerst: gaat deze deur open?
- Dan: tekens voor niet, en, of
- Daarna: wat betekent "als, dan"?
- Tot slot: de fout in een programma

<!--
OVERZICHT (0:02 tot 0:03). Direct na de opener leg ik uit wat de les oplevert en hoe de stappen op elkaar volgen.
Ik zeg: "Eerst een regel voor een deur. Dan de tekens en als-dan. Daarna zoeken we de fout in een programma." Ik verklap nog niet dat de zin twee kanten op kan.
-->

---

# Gaat de deur open? Beslis per situatie

De regel: "De deur gaat open als de pas geldig is en het lesuur is of het alarm afgaat."

| | pas geldig | lesuur | alarm |
| --- | --- | --- | --- |
| 1 | ja | ja | nee |
| 2 | ja | nee | nee |
| 3 | nee | nee | ja |
| 4 | ja | nee | ja |

Schrijf per situatie open of dicht.

<!--
ONTDEKKEN (0:03 tot 0:06). In tweetallen, op papier: per situatie "open" of "dicht". Eén minuut denken, daarna schrijft elk tweetal vier antwoorden op.
Ik zeg niets over haakjes. Ik loop rond en noteer welke tweetallen bij situatie 3 verschillen. Dat is de situatie waar het om draait.
Dan vraag ik per situatie: "Wie zegt open?" en de klas steekt de hand op. Bij 1, 2 en 4 zijn bijna alle antwoorden gelijk, bij 3 niet.
Bij situatie 3 vraag ik: "Wie heeft dicht? Wie heeft open? Wat dacht je?" Twee leerlingen zeggen hun redenering, en ik zeg niet wie gelijk heeft.
-->

---
clicks: 3
---

# Twee manieren om dezelfde zin te lezen

p: pas geldig. q: lesuur. r: alarm.

<FormuleTabel :vars="['p', 'q', 'r']" :kolommen="[
  { kop: 'A: (p én q) of r', expr: '(p ∧ q) ∨ r' },
  { kop: 'B: p én (q of r)', expr: 'p ∧ (q ∨ r)' },
]" :verschil="[0, 1]" />

<!--
ONTDEKKEN (0:06 tot 0:09). W betekent waar (ja), O onwaar (nee). Ik bedien de klikken zelf.
Klik 1: lezing A. "Eerst pas én lesuur, daarna of alarm." Dit is hoe leerlingen die voor situatie 3 open kozen, de zin lazen.
Klik 2: lezing B. "Pas moet altijd geldig zijn, daarna lesuur of alarm." Zo lazen de leerlingen die dicht kozen.
Klik 3: de blauwe rijen. Alleen daar verschillen de lezingen: pas ongeldig en alarm aan. Ik vraag: "Welke lezing wil je bij brand?" en "Zou jij dat aan een programmeur overlaten?"
Vóór klik 3 laat ik de klas voorspellen: "In hoeveel van de acht rijen verschillen ze?" (twee). Ik zeg waarop de klas let: de blauwe rijen. Daarna verklaart een leerling waarom de lezingen precies daar verschillen.
-->

---
layout: statement
build: words
---

# Gewone taal is dubbelzinnig. <Marker>Een formule</Marker> niet.

<!--
ONTDEKKEN (0:09 tot 0:10). De ontdekking in één zin. Een leerling zegt hem in eigen woorden na.
Nu krijgt het een naam: logica. Een formule gebruikt vaste tekens en haakjes, zodat er maar één lezing bestaat.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een zin als formule opschrijven
- Zeggen wanneer p → q onwaar is
- De invoer vinden die een eis breekt

</Stagger>

<!--
DOELEN (0:10 tot 0:11). Waarom dit ertoe doet: wie opschrijft wat een programma moet doen, moet het zo opschrijven dat twee mensen hetzelfde lezen. Eisen aan pinautomaten, liften en vliegtuigen staan in formules, en met een formule kun je zoeken naar de invoer die de eis breekt.
Je laat de doelen zien door een formule op te schrijven, de onware rij aan te wijzen en een invoer op te schrijven. Ik kom er bij de controlemomenten en het exit-ticket op terug.
Dit doen we vandaag niet: bewijzen dat een programma altijd klopt, en formules met "voor alle" en "er bestaat".
-->

---

# Drie tekens: niet, en, of

| formule | je leest | in Python |
| --- | --- | --- |
| ¬p | niet p | `not p` |
| p ∧ q | p en q | `p and q` |
| p ∨ q | p of q | `p or q` |

Haakjes laten zien wat bij elkaar hoort.

<!--
UITLEG stap 1 (0:11 tot 0:13). Eén nieuw idee: de notatie. De betekenis ken je uit D1.6; alleen het schrift is nieuw.
Ik lees de tekens hardop voor. Een geheugensteun voor ∧ en ∨: ∧ lijkt op de A van "and" zonder streepje.
Ik zeg: "¬ geldt voor wat er direct achter staat. ¬p ∧ q is dus (¬p) ∧ q. Wil je de hele som ontkennen, zet je haakjes: ¬(p ∧ q)."
Voorrang: ¬ eerst, dan ∧, dan ∨. Bij twijfel haakjes. Dat is ook Python: and gaat voor or.
Dit laat ik weg: → (komt in stap 2) en regels om formules om te zetten.
Nieuw geval om af te sluiten: "Wat is ¬p ∧ q als p onwaar is en q waar?" Waar: ¬p is waar.
-->

---
clicks: 4
---

# Van zin naar formule in vier stappen

"De deur gaat open als het alarm afgaat, of als de pas geldig is en het lesuur is."

<div v-click>1. Stellingen: p pas geldig, q lesuur, r alarm</div>
<div v-click>2. Eerste deel: het alarm gaat af, dus <code>r</code></div>
<div v-click>3. Tweede deel: pas én lesuur, dus <code>(p ∧ q)</code></div>
<div v-click>4. Samen: <code>r ∨ (p ∧ q)</code>, in Python <code>r or (p and q)</code></div>

<!--
VOORDOEN, hardop denken (0:13 tot 0:16). Eén klik per denkstap.
Klik 1: "Eerst zoek ik de losse beweringen die waar of onwaar kunnen zijn. Dat zijn er drie. Ik geef ze een letter."
Klik 2: "Wat staat er vooraan? Het alarm gaat af. Dat is alleen r."
Klik 3: "Dan het stuk met 'en'. Pas geldig én lesuur. Ik zet er haakjes omheen, zodat het één blok is."
Klik 4: "Welk woord staat tussen de twee delen? 'Of'. Dus ∨. En kijk: in Python schrijf ik bijna hetzelfde, met or en and."
Ik zeg erbij: "Is dit lezing A of lezing B van net?" Antwoord: lezing A, want het alarm staat los van de pas.
-->

---
clicks: 1
---

# Deur open en geen lesuur: welke formule?

d: deur open. l: lesuur.

<Keuze :opties="['d ∨ ¬l', 'd ∧ l', 'd ∧ ¬l', '¬d ∧ l']" :goed="2" />

<!--
CONTROLE 1 (0:16 tot 0:18). De klas houdt de wisbordjes tegelijk omhoog. Doel 1.
Goed: C. Open én geen lesuur.
Wie A kiest, leest "en" als "of". Dan ga ik terug naar slide 8, de tabel. Wie B kiest, vergeet "geen" (de ontkenning). Wie D draait d en l om.
Heeft minder dan 80% het goed, dan vertalen we nog één zin samen, eerst zonder ontkenning ("de deur is open en het is lesuur") en dan met.
-->

---
clicks: 4
---

# Wanneer breek ik mijn belofte?

"Als het regent, neem ik een paraplu mee." Schrijf per rij: gehouden of gebroken.

<div class="g31-belofte">

<Voorspel :breed="420" :rijen="[
  { code: 'regen, wel paraplu', uit: 'gehouden', bij: 'precies wat ik beloofde' },
  { code: 'regen, geen paraplu', uit: 'gebroken', bij: 'de enige gebroken belofte' },
  { code: 'droog, wel paraplu', uit: 'gehouden', bij: 'daar beloofde ik niets' },
  { code: 'droog, geen paraplu', uit: 'gehouden', bij: 'daar beloofde ik niets' },
]" />

</div>

<style>
.g31-belofte :deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 170px 1fr; }
.g31-belofte :deep(.vs-uit b) { font-size: 24px; }
.g31-belofte :deep(.vs-bij) { font-size: 21px; }
.g31-belofte .vs { gap: 12px; }
</style>

<!--
UITLEG stap 2 (0:18 tot 0:21). Eén nieuw idee: als-dan. Per rij schrijft iedereen eerst "gehouden" of "gebroken" op het wisbordje, daarna klik ik.
Rij 1 doe ik voor. Rij 2: iedereen is het eens. Rij 3 en 4 zorgen voor discussie: "Ik beloofde alleen wat er bij regen gebeurt. Als het droog is, heb ik niets beloofd, dus kan ik niets breken."
Ik zeg: "Een belofte breek je op één manier: het regent, en er is geen paraplu."
Aan leerlingen die rij 3 of 4 gebroken noemen, vraag ik: "Wat beloofde ik precies voor droog weer?" Niets.
Ik zeg waarop de klas let: de rij met regen en geen paraplu. Daarna verklaart een leerling waarom alleen die rij de belofte breekt.
-->

---
clicks: 3
---

# De belofte breekt alleen bij regen zonder paraplu

p: het regent. q: ik heb een paraplu.

<FormuleTabel :vars="['p', 'q']" :kolommen="[
  { kop: 'p → q', expr: 'p → q' },
  { kop: '¬p ∨ q', expr: '¬p ∨ q' },
]" :onwaar="0" />

<!--
UITLEG stap 2 vervolg (0:21 tot 0:23). Het teken → heet een implicatie; je leest het "als p, dan q".
Klik 1: de kolom p → q. Dezelfde rijen als net: alleen W, O is onwaar. Ik zeg: "Onwaar betekent: de belofte is gebroken."
Klik 2: de kolom ¬p ∨ q: precies dezelfde waarden. "Niet p, of q" zegt hetzelfde als "als p, dan q". In Python schrijf je dus: not p or q.
Klik 3: de blauwe rij, de enige onwaarde. "Als p onwaar is, is p → q waar. Dat voelt vreemd, maar het is de belofte: niets beloofd, niets gebroken."
Dit laat ik weg: de ommekeer q → p en de ontkenning van een implicatie (komt in het werkblad voor wie verder wil).
Nieuw geval om af te sluiten: "Een lift is overbelast, en ik beloof: als de lift overbelast is, rijdt hij niet. Nu is hij leeg en rijdt hij. Is mijn belofte gebroken?" Nee: p is onwaar.
-->

---
clicks: 1
---

# p onwaar en q onwaar. Wat is p → q?

p: het regent (nee). q: ik heb een paraplu (nee).

<Keuze :opties="['Waar', 'Onwaar', 'Dat kun je niet zeggen', 'Waar, als q waar was']" :goed="0" />

<!--
CONTROLE 2 (0:23 tot 0:24). De klas houdt de wisbordjes tegelijk omhoog. Doel 2.
Goed: A. Het regent niet, dus de belofte is niet gebroken: rij "droog, geen paraplu".
Wie B kiest, leest → als "p is onwaar, dus de zin is onwaar": dan ga ik terug naar slide 11, rij 4. Wie C kiest, twijfelt: ik zeg dan "Elke rij heeft een uitkomst".
Wie D kiest, zoekt een uitzondering die er niet is.
Heeft minder dan 80% het goed, dan loop ik hardop de rijen van de belofte na en vraag ik: "Gebroken of niet?"
-->

---

# Een eis aan een programma is een formule

Eis: als de pas geblokkeerd is, mag er niet worden opgenomen.

g: de pas is geblokkeerd. m: `mag_opnemen` geeft `True`.

Eis in formule: <code>g → ¬m</code>

```python
def mag_opnemen(saldo, bedrag, geblokkeerd):
    return bedrag <= saldo or not geblokkeerd
```

Zie je een fout?

<!--
UITLEG stap 3 (0:24 tot 0:26). Eén nieuw idee: een eis is een formule over wat er in en uit het programma gebeurt. Ik loop de functie regel voor regel na en noem de waarden hardop: "Saldo 50, bedrag 20, geblokkeerd: 20 is kleiner dan 50, dus bedrag <= saldo is True, en dan is de hele or al True." Haakt een leerling af, dan ga ik terug naar de tabel van de volgende slide.
Ik zeg: "g gaat over de invoer, m over de uitvoer. De eis zegt hoe die twee bij elkaar horen: als g, dan niet m."
De klas leest eerst de functie. Ik vraag: "Zie je een probleem?" Ik verklap niets: na de tabel kijken ze opnieuw.
Ik wijs erop dat m de uitvoer van de functie is, niet het woord "mag". "m waar" betekent dat de functie True teruggeeft.
CONTROLE 3 (mondeling, wisbordje of hand): "Is 'een geblokkeerde pas mag nooit geld opnemen' een eis, ja of nee? En 'mag_opnemen(50, 20, True) geeft False'?" Goed: ja, en nee: dat is één testgeval. Wie dat omdraait, vraag ik: "Geldt dit voor elke pas en elk bedrag?" Een eis geldt voor elk gebruik.
-->

---
clicks: 3
---

# Eén rij breekt de eis: g waar, m waar

<FormuleTabel :vars="['g', 'm']" :kolommen="[
  { kop: '¬m', expr: '¬m' },
  { kop: 'g → ¬m', expr: 'g → ¬m' },
]" :onwaar="1" />

<!--
UITLEG stap 3 vervolg (0:26 tot 0:28). Ik vul de tabel samen met de klas in.
Klik 1: ¬m. Klik 2: g → ¬m, in alle rijen behalve één. Klik 3: die rij wordt blauw.
Ik zeg: "De blauwe rij is een zoekopdracht: vind een invoer waarbij de pas geblokkeerd is, en de functie toch True geeft."
Ik vraag: "Welke invoer?" Bijvoorbeeld saldo 50, bedrag 20, geblokkeerd. Voor de volgende slide laat ik de klas voorspellen: wat geeft de functie? Ik zeg waarop de klas let: de drie tests, en welke de fout vindt. Daarna verklaart een leerling waarom alleen de eerste test de fout vindt.
-->

---
clicks: 1
---

# Van de blauwe rij maak je een test

<Vangnet :maat="20" kolommen="1fr" :standen="[
  {
    code: 'def mag_opnemen(saldo, bedrag, geblokkeerd):\n    return bedrag <= saldo or not geblokkeerd',
    tests: [
      { t: 'mag_opnemen(50, 20, True) == False', s: 'fout', kreeg: 'True' },
      { t: 'mag_opnemen(50, 80, True) == False', s: 'goed' },
      { t: 'mag_opnemen(50, 20, False) == True', s: 'goed' },
    ],
  },
  {
    code: 'def mag_opnemen(saldo, bedrag, geblokkeerd):\n    return bedrag <= saldo «and» not geblokkeerd',
    tests: [
      { t: 'mag_opnemen(50, 20, True) == False', s: 'goed' },
      { t: 'mag_opnemen(50, 80, True) == False', s: 'goed' },
      { t: 'mag_opnemen(50, 20, False) == True', s: 'goed' },
    ],
  },
]" />

<!--
UITLEG stap 3 afronding (0:28 tot 0:30). Klik 0: de test uit de blauwe rij (g waar, m waar) vindt de fout; de andere twee tests vinden niets. Dat is B1.8: één tegenvoorbeeld is genoeg om te zeggen dat het fout is. Verbinding: de blauwe rij uit de tabel van slide 15 is hetzelfde als het tegenvoorbeeld uit B1.8.
Klik 1: or wordt and; nu slagen alle drie.
Ik zeg: "De formule vertelt waar ik moet zoeken. Zonder de tabel had ik misschien alleen de twee andere tests gedaan, en niets gemerkt."
Ik zeg erbij: "Met drie of vier ja-nee-vragen kun je alle gevallen doen. Dat kon bij sorteren niet."
Regel 2 is de regel die verandert.
Nieuw geval voor de volgende slide: een andere functie, `return not geblokkeerd`. Welke invoer breekt de eis b → ¬m (bedrag groter dan saldo, dan niet opnemen)?
-->

---
clicks: 1
---

# Bedrag groter dan saldo? Dan niet opnemen. Welke formule?

b: bedrag is groter dan saldo. m: de functie geeft `True`.

<Keuze :opties="['b ∧ ¬m', '¬b → m', 'm → b', 'b → ¬m']" :goed="3" />

<!--
CONTROLE 4 (0:30 tot 0:31). De klas houdt de wisbordjes tegelijk omhoog. Doel 1.
Goed: D. "Als b, dan niet m."
Wie A kiest, zegt "b en niet m": dat is een situatie die juist mag (bedrag te groot en niet opgenomen), niet de eis zelf. De eis verbiedt b en m samen. Wie B kiest, draait de belofte om: ¬b → m zegt dat opnemen mag als het bedrag past, dat is een andere eis. Wie C kiest, draait p en q om.
Heeft minder dan 80% het goed, dan vraag ik "Wanneer is de eis gebroken?" en laat ik de leerlingen b en m noemen.
-->

---
clicks: 1
---

# `return not geblokkeerd`. Welke invoer breekt de eis?

Volgorde: (saldo, bedrag, geblokkeerd). Eis: <code>b → ¬m</code>.

<Keuze :opties="['(50, 20, False)', '(50, 80, False)', '(50, 80, True)', '(50, 20, True)']" :goed="1" />

<!--
CONTROLE 5 (0:31 tot 0:32). De klas houdt de wisbordjes tegelijk omhoog. Doel 3.
Goed: B. b waar (80 is meer dan 50) en m waar (niet geblokkeerd), dus b → ¬m is onwaar.
Wie A kiest: b is onwaar, dus de eis is niet gebroken. Wie C kiest: m is onwaar. Wie D kiest: b en m zijn allebei onwaar.
Als hulp zet ik b en m op het bord en vullen we voor elke optie W of O in. Een tegenvoorbeeld heeft b = W en m = W.
Heeft minder dan 80% het goed, dan doen we nog één voorbeeld met een andere functie, met de leerlingen aan het bord.
-->

---
clicks: 3
---

# Vertaal en houd je wisbordje omhoog

d: deur dicht. o: overbelast. k: knop ingedrukt. r: lift rijdt.

<div>1. Een knop is ingedrukt en de lift is niet overbelast.</div>
<div v-click>→ <code>k ∧ ¬o</code></div>
<div>2. Is de lift overbelast, dan rijdt hij niet.</div>
<div v-click>→ <code>o → ¬r</code></div>
<div>3. De lift rijdt alleen als de deur dicht is.</div>
<div v-click>→ <code>r → d</code></div>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:32 tot 0:35). Werkblad opdracht 1.
Zin 1 doe ik voor (ik doe): "Twee beweringen met 'en'. Knop is k. Niet overbelast is ¬o."
Zin 2 doen we samen (wij doen): wat is p, wat is q? Wie twijfelt, help ik met een vraag: "Wat weet je nu al?" "Als overbelast, dan niet rijden": o → ¬r.
Zin 3 doet de klas alleen (jij doet): iedereen schrijft het op en houdt het omhoog, daarna klik ik. Goed: r → d.
Wie d → r schrijft, draait "alleen als" om. Ik vraag: "Moet de lift rijden als de deur dicht is?" Nee, dat zegt de zin niet, alleen "niet rijden als de deur open is".
Heeft minder dan 80% zin 3 goed, dan bespreken we "alleen als" samen: r kan alleen waar zijn als d waar is.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: 2 en 3abcd. Vwo: 3abcd en 4
- Eerste twee minuten: geen hulp
- Vast? Eerst je buur, dan ik
- Klaar? Havo: 4. Vwo: 5

Thuis havo: 3e tot en met 3g. Thuis vwo: 3e tot en met 3g en 5.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Begin pas als controle 2, 5 en 6 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer, elf minuten), hulp (eerst de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (havo opdracht 4, vwo begint aan opdracht 5).
Havo: opdracht 2 (5 minuten) en 3a tot en met 3d (6 minuten). Vwo: opdracht 3a tot en met 3d (6 minuten) en opdracht 4 (5 minuten).
Opdracht 3e tot en met 3g (Python) en opdracht 5 (vwo) zijn huiswerk. Wie bij de wisbordjes onder de balk zat, werkt eerst met mij aan opdracht 1. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Tijdens het zelfstandig werken stel ik de regelvraag van G2.5 aan wie nog geen niveau heeft. Ik geef die leerling eerst het eigen advies terug.
-->

---

# Wat neem je mee uit deze les?

1. Zet om: "Als het alarm afgaat, is de deur open." (a: alarm, d: deur open)
2. Wanneer is p → q onwaar?
3. `return bedrag < 100`. Eis: is het bedrag groter dan het saldo, dan geen `True`. Bij welk saldo en bedrag gaat het mis?

<!--
EXIT-TICKET (0:46 tot 0:49). Ik zeg eerst: "Draai je werkblad om." Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur. Doel 1 tot en met 3.
Goed: 1 a → d. 2 Alleen als p waar is en q onwaar. 3 Een bedrag dat groter is dan het saldo en kleiner dan 100, bijvoorbeeld saldo 50 en bedrag 80: de functie geeft toch True.
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan begin ik mijn volgende les met de belofte-tabel en een wisbordvraag.
-->

---
layout: end
---

# Alle gevallen testen kan hier wel

Met n ja-nee-vragen zijn het er 2 tot de macht n.

<!--
AFSLUITING (0:49). Vooruitblik zonder belofte: bij drie stellingen zijn het acht rijen, bij tien ruim duizend. Hoe groeit dat? Dat komt uit G1 terug: 2 tot de macht n.
-->
