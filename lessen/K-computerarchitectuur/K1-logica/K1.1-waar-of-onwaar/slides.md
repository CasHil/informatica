---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "K1.1 Waar of onwaar: rekenen met AND, OR en NOT"
info: Informatica havo/vwo, keuzethema K Computerarchitectuur, subdomein K1 Booleaanse algebra.
layout: cover
transition: slide-left
---

# Waar of onwaar

Rekenen met AND, OR en NOT

<!--
Les K1.1, eerste les van keuzethema K. Vorige les in het kernprogramma: E1.3 (ophalen en uitvoeren). Volgende les: K1.2 (tabellen en vereenvoudigen).
Klaarleggen: wisbordjes en stiften, werkblad K1.1 (één per leerling), exit-tickets.
Het thema gaat over wat er onder de processor zit: schakelingen die met 1 en 0 rekenen. Vandaag het rekenen zelf.
-->

---
clicks: 1
---

# Wat geeft deze voorwaarde?

`leeftijd = 15` en `heeft_kaartje = False`. Wat geeft `leeftijd >= 12 and heeft_kaartje`? Schrijf de letter op.

<Keuze :opties="['True', 'False', 'Een foutmelding', '15']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.6 (and en or). Iedereen schrijft, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed: B (False). leeftijd >= 12 is True, heeft_kaartje is False, en and wil allebei True.
Wie A kiest, leest "and" als "of". Wie C of D kiest, ziet de voorwaarde niet als één True of False: terug naar D1.6.
Mondeling, uit C4.1: "Hoeveel bits heeft een lamp die aan of uit kan zijn?" Goed: één. Ik wacht minstens drie seconden en kies een leerling met een naamstokje; een tweede leerling zegt het na in eigen woorden.
Zeg erbij: "Python rekent hier met twee waarden, True en False. Vandaag kijken we hoe zo'n rekensom werkt, en waarom een computer dit in zijn schakelingen heeft zitten."
-->

---
layout: default
---

# Twee lessen: rekenen met 1 en 0

- K1.1: rekenen met AND, OR en NOT
- K1.2: formules korter schrijven
- Daarna: schakelingen die dit doen (K2)

<!--
OVERZICHT (0:02 tot 0:03). De voorstructurering van de unit: wat levert hij op en hoe hangen de lessen samen. Ik klik niet; dit duurt één minuut.
Zeg: "Dit thema gaat over wat onder de processor zit. Vandaag leer je rekenen met AND, OR en NOT. Volgende les schrijf je formules korter. Daarna bekijken we in K2 hoe schakelingen dit doen."
Loop de drie punten langs: elke les bouwt op de vorige.
-->

---
layout: statement
build: lines
---

# In elke doos zit een geheime regel

Je ziet alleen de schakelaars en de lamp.

<!--
ONTDEKKEN (0:03 tot 0:04). Spelregels. Op de volgende slide staan drie dozen. Elke doos heeft één of twee schakelaars (A en B, uit of aan) en een lamp.
Opdracht (werkblad opdracht 1): zoek per doos uit wanneer de lamp brandt, en schrijf alle standen op in de tabel. Zeg: "Alle standen. Hoeveel zijn dat bij twee schakelaars?" Laat ze 4 zeggen.
Ik zeg niets over AND, OR of NOT. Die namen komen pas na de ontdekking.
De klas voorspelt bij elke stand of de lamp brandt en let op de stand waarbij hij brandt. Een leerling verklaart de regel.
-->

---

# Wanneer brandt de lamp?

<div style="display: flex; gap: 40px; justify-content: center; margin-top: 8px">
  <Doos soort="AND" naam="Doos 1" />
  <Doos soort="OR" naam="Doos 2" />
  <Doos soort="NOT" naam="Doos 3" />
</div>

<!--
ONTDEKKEN (0:04 tot 0:12). Bedien deze slide in het venster dat de klas ziet; de dozen zijn interactief en hangen niet aan het kliknummer.
Doos 1: de klas zegt welke stand ik moet proberen. Eerst laat ik ze gokken. Dan alle vier de standen, de leerlingen vullen opdracht 1 in. Vraag: "Wat valt je op? Wanneer brandt de lamp?" Een leerling zegt het in eigen woorden.
Doos 2 op dezelfde manier. Vraag bij stand 1 1: "Brandt de lamp? Raar? Waarom raar?" Veel leerlingen verwachten uit. Laat het even staan: dat is de les.
Doos 3: één schakelaar, twee standen. Vraag: "Wat doet deze doos?" (hij draait om).
Vragen die helpen: "Wat is de enige stand waarbij het lampje brandt?" en "Welke doos is het meest soepel?" Ik noem geen namen.
Volgende slide mag pas als in elk tweetal de drie tabellen kloppen en iemand elke regel in eigen woorden zegt.
Loopt het uit: doe doos 3 samen, de leerlingen vullen de tabel in bij de volgende slide.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen: wanneer AND, OR, NOT 1 geven
- Uitrekenen: schrijf elke tussenstap op
- Opstellen: een tabel, een kolom per stap

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Bewust na het spel: je hebt de drie regels net zelf gevonden.
Per doel een werkwoord en hoe je het laat zien: uitleggen (begrijpen), uitrekenen (toepassen), opstellen (toepassen).
Waarom dit ertoe doet: elke chip in een computer is opgebouwd uit schakelingen die precies zo rekenen. Met 1 en 0 en deze drie regels kun je alles uitrekenen wat een computer uitrekent. Vandaag het rekenen zelf, de schakelingen komen in K2.1.
Bewust niet vandaag: formules vereenvoudigen en drie variabelen (K1.2), schakelingen tekenen (K2.1).
-->

---
clicks: 1
---

# Een waarheidstabel laat alle gevallen zien

<div style="display: flex; gap: 80px; align-items: center">
<FormuleTabel :vars="['A', 'B']" :kolommen="[{ kop: 'A AND B', expr: 'A AND B' }]" />
<div style="font-size: 26px; max-width: 420px">

1 betekent aan, of waar. 0 betekent uit, of onwaar.

Doos 1 is een **AND**: 1 als A en B allebei 1 zijn.

</div>
</div>

<!--
UITLEG stap 1 (0:13 tot 0:15). Eén nieuw idee: de tabel met alle standen heet een waarheidstabel, en je schrijft 1 en 0 in plaats van aan en uit. Dat zijn dezelfde 1 en 0 als de bits van C4.1.
Eerst de vier rijen laten staan: "Dit zijn alle standen van A en B. Let op de volgorde: 00, 01, 10, 11. Dat telt op, zoals in C4.1."
Klik: de kolom van doos 1. "Dit is jullie tabel van net. Doos 1 heet AND: de uitkomst is alleen 1 als A én B 1 zijn."
Koppel aan Python: "and" in D1.6, hetzelfde. True is 1, False is 0.
-->

---
clicks: 1
---

# OR: minstens één keer 1

<div style="display: flex; gap: 80px; align-items: center">
<FormuleTabel :vars="['A', 'B']" :kolommen="[{ kop: 'A OR B', expr: 'A OR B' }]" />
<div style="font-size: 26px; max-width: 420px">

Doos 2 is een **OR**: 1 als A of B 1 is. Ook als ze allebei 1 zijn.

</div>
</div>

<!--
UITLEG stap 2 (0:15 tot 0:16). Eén nieuw idee: OR.
Klik: de kolom van doos 2. Wijs op de laatste rij: "Allebei 1, en de uitkomst is toch 1." In gewone taal betekent "of" vaak "het één of het ander, niet allebei". Hier niet: OR is 1 zodra minstens één van de twee 1 is.
Python: "or" werkt zo. Zeg: "Een gewoon 'of' in een zin kan dus iets anders betekenen dan OR. Hier is het steeds het wiskundige 'of'."
-->

---
clicks: 1
---

# NOT draait de waarde om

<div style="display: flex; gap: 80px; align-items: center">
<FormuleTabel :vars="['A']" :kolommen="[{ kop: 'NOT A', expr: 'NOT A' }]" />
<div style="font-size: 26px; max-width: 420px">

Doos 3 is een **NOT**: 1 wordt 0 en 0 wordt 1. Hij heeft maar één invoer.

</div>
</div>

<!--
UITLEG stap 3 (0:16 tot 0:17). Eén nieuw idee: NOT.
Klik: de kolom van doos 3. "NOT heeft één invoer, dus twee rijen. AND en OR hebben twee invoeren, dus vier rijen."
Dit is het hele gereedschap voor vandaag: AND, OR, NOT. Straks combineren we ze.
-->

---
clicks: 1
---

# Wat geeft A OR B bij A = 1 en B = 1?

<Keuze :opties="['1', '0', 'Dat kan niet', 'Dat hangt van de lamp af']" :goed="0" />

<!--
CONTROLE 1 (0:17 tot 0:20). Doel 1. Wisbordjes, tegelijk omhoog, daarna klikken.
Goed: A (1). OR is 1 zodra minstens één van de twee 1 is.
Wie B kiest, leest OR als "het één of het ander, niet allebei" (de gewone-taal-betekenis). Terug naar de laatste rij van de OR-tabel.
Wie C of D kiest, heeft het nog niet als tabel: laat de OR-tabel nog eens zien.
Daarna mondeling, willekeurige leerlingen: "Wanneer is A AND B gelijk aan 1?" en "Wat doet NOT?" Minder dan 80% goed: eerst de drie tabellen samen nalopen.
-->

---
clicks: 3
---

# Reken van binnen naar buiten

A = 1 en B = 0. Voorrang: haakjes, NOT, AND, OR.

<Regels :regels="[
  { tekst: 'A AND NOT B', zeg: 'de formule' },
  { tekst: '1 AND NOT 0', zeg: 'vul A = 1 en B = 0 in' },
  { tekst: '1 AND 1', zeg: 'NOT 0 is 1, dat gaat eerst' },
  { tekst: '1', zeg: '1 AND 1 is 1' },
]" />

<!--
VOORDOEN (0:20 tot 0:22). Eén klik per denkstap. Ik zeg hardop:
Klik 0: "Dit is een formule met twee operatoren. Ik wil weten: wat komt eruit als A 1 is en B 0?"
Klik 1: "Eerst vul ik de waarden in. A wordt 1, B wordt 0."
Klik 2: "Welke operator reken ik eerst? NOT hoort bij alleen B, dus NOT staat voor AND. NOT 0 is 1. Nu staat er 1 AND 1."
Klik 3: "1 AND 1 is 1. De uitkomst is 1."
Regel van voorrang: NOT eerst, dan AND, dan OR. Bij twijfel: haakjes.
Bewust niet: formules vereenvoudigen (K1.2).
-->

---
clicks: 3
---

# Haakjes gaan voor

A = 0 en B = 1

<Regels :regels="[
  { tekst: 'NOT (A OR B)', zeg: 'de formule met haakjes' },
  { tekst: 'NOT (0 OR 1)', zeg: 'vul A = 0 en B = 1 in' },
  { tekst: 'NOT 1', zeg: 'eerst het haakje: 0 OR 1 is 1' },
  { tekst: '0', zeg: 'NOT 1 is 0' },
]" />

<!--
VOORDOEN (0:22 tot 0:24). Zelfde stappen, zelfde zinnen. Ik laat de klas meezeggen vanaf klik 2.
Klik 2: "Er staan haakjes, dus daar begin ik. Binnen het haakje staat 0 OR 1, dat is 1. Pas daarna het NOT om het haakje."
Zeg: "Zonder haakjes was het NOT A OR B geweest. Dan hoort NOT alleen bij A. Dat is een andere formule, met een andere uitkomst. Dat zie je in de volgende vraag."
-->

---
clicks: 1
---

# Wat is NOT A OR B bij A = 0 en B = 1?

<Keuze :opties="['1, want 0 AND 1 is 1', '0, want 0 OR 1 is 1 en NOT 1 is 0', '0, want NOT 0 is 0', '1, want NOT 0 is 1 en 1 OR 1 is 1']" :goed="3" />

<!--
CONTROLE 2 (0:24 tot 0:25). Doel 2. Wisbordjes. Er staan geen haakjes: NOT geldt alleen voor A.
Goed: D (1). NOT 0 is 1, daarna 1 OR 1 is 1.
Wie B kiest, zet de haakjes om A OR B (dat was de vorige slide): NOT gaat voor AND en OR en geldt dus alleen voor wat er direct achter staat.
Wie A kiest, leest OR als AND. Wie C kiest, denkt dat NOT 0 gelijk is aan 0: terug naar de NOT-tabel.
Minder dan 80% goed: nog één voorbeeld op het bord: A = 1, B = 0, formule NOT A AND B.
-->

---
clicks: 2
---

# Een kolom per tussenstap

<FormuleTabel :vars="['A', 'B']" :kolommen="[{ kop: 'NOT B', expr: 'NOT B' }, { kop: 'A AND NOT B', expr: 'A AND NOT B' }]" />

<!--
VOORDOEN (0:25 tot 0:29). Doel 3. Eerst de vier rijen, dan twee kolommen. Eén klik per kolom, maar eerst voorspellen: "Wat komt er in de kolom NOT B?"
Klik 1 (NOT B): "Ik begin met het deel dat het eerst moet. NOT B: B is 0 in rij 1 en 3, dus daar wordt het 1." Laat de klas de kolom voorzeggen.
Klik 2 (A AND NOT B): "Nu de AND: A en de kolom hiernaast. Alleen in rij 3 zijn ze allebei 1." Dit is de uitkomst die we net uitrekenden voor A = 1 en B = 0: rij 3.
Zeg: "Een tabel is dus de formule uitgerekend voor alle standen tegelijk. Elke tussenstap is een eigen kolom, zodat je geen rekenfouten maakt."
-->

---
clicks: 1
---

# Welke kolom hoort bij NOT A OR B?

Rijen: 00, 01, 10, 11. Kies de laatste kolom.

<Keuze :opties="['1 1 0 0', '0 1 0 1', '1 1 0 1', '0 0 1 0']" :goed="2" />

<!--
CONTROLE 3 (0:29 tot 0:31). Doel 3. Wisbordjes. Een leerling zou NOT A eerst als eigen kolom kunnen uitrekenen: 1 1 0 0, dan OR met B (0 1 0 1) geeft 1 1 0 1.
Goed: C. Wie A kiest, geeft alleen de tussenkolom NOT A. Wie B kiest, geeft kolom B zelf. Wie D kiest, ontkent het hele ding: de uitkomst van NOT (NOT A OR B).
Minder dan 80% goed: samen de kolom NOT A en daarna de OR doen, rij voor rij.
-->

---
clicks: 1
---

# Samen: werkblad opdracht 2

Maak de tabel van `A OR NOT B`. Daarna alleen: `NOT (A OR B)`.

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Zet de laatste kolom van de tweede formule op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING (0:31 tot 0:35). Ik doe, wij doen, jij doet.
Ik doe (1 min): kolom NOT B van A OR NOT B op het bord, de klas zegt voor. Zeg hardop: "Tussenstap eerst, dan de OR."
Wij doen (1 min): de laatste kolom, rij voor rij: 1 0 1 1.
Jij doet (2 min): NOT (A OR B) alleen. Op de klik hierna: laatste kolom op het wisbordje, tegelijk omhoog (controle 4 op de volgende slide). Bij de klik staat de instructie.
Loop rond: kijk of ze een kolom per tussenstap gebruiken en de rijen in de goede volgorde zetten.
-->

---
clicks: 1
---

# De laatste kolom van NOT (A OR B)

Rijen: 00, 01, 10, 11.

<Keuze :opties="['0 1 1 1', '1 1 1 0', '0 0 0 1', '1 0 0 0']" :goed="3" />

<!--
CONTROLE 4 (0:35 tot 0:36). Doelen 2 en 3. Wisbordjes.
Goed: D (1 0 0 0). A OR B is 0 1 1 1, daarna draait NOT alles om.
Wie A kiest, vergeet het NOT: dat is gewoon A OR B. Wie B kiest, heeft het NOT in de haakjes gezet bij A en B afzonderlijk, of rekent NOT (A AND B): dat is 1 1 1 0. Terug naar slide Haakjes gaan voor.
Wie C kiest, heeft AND gerekend (0 0 0 1) in plaats van OR. Kijk bij die leerlingen naar de OR-tabel.
Pas als ongeveer 80% goed zit, start het zelfstandig werken. Minder: opdracht 2b nog eens klassikaal, en kort het zelfstandige werk in.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 3, 4a en 5
- Vwo: 3c, 3d, 4b en 5
- Eerste twee minuten: geen hulp
- Vast? Hulpkaart, buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 6 of 7. Ik kijk mee.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 4 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6 of 7). Wie bij controle 4 onder de balk zat, werkt eerst met mij aan opdracht 2b. Onderweg vraag ik: "Welke operator reken je eerst, en waarom?"
Havo: opdracht 3 (3 minuten), 4a (3 minuten), 5 (3 minuten). Vwo: 3c en 3d (1 minuut), 4b (4 minuten), 5 (3 minuten); 7 (3 minuten) als er tijd over is.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Opdracht 6 is huiswerk (computer nodig).
Wat niet af is, wordt huiswerk: havo ongeveer 15 minuten, vwo ongeveer 12 minuten.
-->

---

# Laat zien wat je meeneemt

1. Wanneer is A AND B gelijk aan 1? En A OR B?
2. Reken uit: A = 1, B = 1, formule NOT (A AND B)
3. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: vraag 1 (doel 1): AND is 1 als allebei 1 zijn, OR is 1 als minstens één 1 is. Vraag 2 (doel 2): NOT (1 AND 1) = NOT 1 = 0.
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan doe ik bij de ophaalvraag van K1.2 eerst één extra uitrekenopgave.
-->

---
layout: end
---

# Zijn twee formules hetzelfde?

Volgende les: waarheidstabellen en vereenvoudigen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op K1.2. Bekijk NOT (A AND B) en NOT A OR NOT B. Lijken ze op elkaar, doen ze hetzelfde? Dat zoeken we volgende les uit met drie schakelaars en tabellen.
-->
