---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B3.4 Een automaat programmeren in Python"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B3 Automaten.
layout: cover
---

# Een automaat programmeren in Python

Kan een computer een tekening lezen?

<!--
Les B3.4. Vorige les: automaten die invoer goedkeuren of afkeuren (B3.3). Volgende les: B3.5 (alleen vwo), havo gaat verder met B4.1.
Klaarleggen: wisbordjes en stiften, werkblad B3.4 (één per leerling, pas uitdelen bij slide 13), exit-tickets, computers met Python (Thonny of een andere editor) voor het zelfstandig werken.
-->

---
clicks: 1
---

<script setup>
import { eindigtOpAb } from './components/automaten'
</script>

# Je leest aab. In welke toestand eindig je?

<div style="width: 680px; margin-top: -14px"><AutomaatTekening :toestanden="eindigtOpAb.toestanden" :overgangen="eindigtOpAb.overgangen" begin="q0" :breed="848" :hoog="250" /></div>

<Keuze :opties="['q0', 'q2', 'q1', 'Nergens: hij zit vast']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Dit is de ophaalvraag (geen genummerd controlemoment) over B3.3: een woord door een getekende automaat laten lopen. De automaat is nieuw, de handeling niet.
Iedereen schrijft een letter op het wisbordje en houdt die op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed: B (q2). a gaat van q0 naar q1, de tweede a laat hem in q1, b gaat naar q2. q2 is een eindtoestand, dus aab is geaccepteerd.
Wie A of C kiest, leest de pijlen verkeerd: ik zeg "begin bij q0, volg bij elk symbool één pijl". Wie D kiest: elke toestand heeft hier voor a en b een pijl (de tekening is compleet), nergens zit hij vast.
Ik zeg erbij: deze automaat accepteert woorden die eindigen op ab. Dit is een traceervraag: wie hier fout naloopt, is nog niet klaar om te schrijven.
Tweede vraag, mondeling, uit D1.16: d = {"a": 1, "b": 2}. Wat geeft d["b"]? Twee, de waarde bij de sleutel. Ik wacht minstens drie seconden en kies een leerling met een naamstokje; een tweede leerling herhaalt het antwoord.
Nieuw vandaag: de toestanden heten q0, q1, q2 en niet meer naar wat ze onthouden (even, oneven). "Deze namen typen we straks in Python. Een toestand die a heet, verwar je dan met het symbool a." Vraag: "Welke naam zou je q1 geven naar wat hij onthoudt, zoals vorige les?" (a gezien.)
-->

---

# Geen tekening. Alleen deze regels.

<div class="cols-2">
<div>

```text
begin: q0      eind: q2

q0 + a → q1
q0 + b → q0
q1 + a → q1
q1 + b → q2
q2 + a → q1
q2 + b → q0
```

</div>
<div>

Is het woord **abaab** geaccepteerd? Werk het uit op papier, met je buur.

`q0 + a → q1` betekent: sta je in q0 en lees je een a, ga dan naar q1.

</div>
</div>

<!--
ONTDEKKEN (0:04 tot 0:08). Ik haal de tekening weg en zeg: "Stel dat je de tekening niet hebt, alleen deze zes regels." Tweetallen, geen hulp.
Loop rond en kijk hoe ze het doen: de meesten schrijven de toestand na elk symbool op. Dat is hun spoortabel, nog zonder naam.
Wie klaar is, schrijft op wat hij of zij steeds weer deed. Ik zeg nog niets over een dictionary.
-->

---
clicks: 6
---

<script setup>
import { eindigtOpAb } from './components/automaten'
</script>

# Klopt jouw antwoord met de tekening?

<AutomaatSpoor :automaat="eindigtOpAb" woord="abaab" />

<!--
ONTDEKKEN (0:08 tot 0:10). Eerst zegt een tweetal zijn uitkomst (q2, geaccepteerd) en de toestanden die het onderweg had: q0, q1, q2, q1, q1, q2.
Verbinding: de tekening en de regels zijn twee weergaven van hetzelfde. Ik zeg dat ze hun rijtje vergelijken met de lichtende cirkel (waarnemen); een leerling verklaart waarom de tekening hetzelfde antwoord geeft.
Dan klik ik: elke klik leest één symbool. Zij controleren hun rijtje met de cirkel die oplicht.
Bij de laatste klik laat ik zien: dezelfde uitkomst als zij uit de regels haalden, zonder dat ze de tekening nodig hadden.
-->

---
clicks: 3
---

# Wat deed je bij elk symbool?

<Stagger :at="1">

- Kijk waar je bent en wat je leest
- Zoek de bijbehorende regel
- Ga naar de nieuwe toestand

</Stagger>

<!--
ONTDEKKEN (0:10 tot 0:11). Eerst vraag ik de klas: "wat deed je steeds opnieuw?" Twee of drie leerlingen zeggen het in eigen woorden. Daarna klik ik de drie zinnen erbij.
Dit is de ontdekking: de tekening kun je missen. Je hebt een lijst regels nodig en één ding dat steeds hetzelfde doet. Dat is een tabel en een lus. De tabel past in een dictionary, de lus kennen jullie.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een automaat als Python-tabel opschrijven
- Bepalen: geeft de functie True of False?
- Voorspellen wat er zonder pijl gebeurt

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na het spel: ze hebben zelf ontdekt dat een tabel en een lus genoeg zijn.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria voor controle 1 tot en met 5 en het exit-ticket.
Waarom dit ertoe doet: een automaat op papier controleert niets. Pas als hij een programma is, kan hij een wachtwoord, een postcode of een commando in een spel controleren. En één functie werkt voor elke automaat, je verandert alleen de tabel.
-->

---
clicks: 5
---

<script setup>
import { eindigtOpAbKlein, tabelEindigtOpAb } from './components/automaten'
</script>

# Elke toestand wordt een laatje

<TabelCode :automaat="eindigtOpAbKlein" :tabel="tabelEindigtOpAb" :rest="true" :eind="['q2']" />

<p v-click="5">tabel["q1"]["b"] geeft "q2": eerst het laatje q1, dan de pijl met b.</p>

<!--
UITLEG stap 1 (0:12 tot 0:16). Eén nieuw idee: de overgangstabel als dictionary in een dictionary. Je kent het uit D1.16 en D1.17.
Hardop denken bij elke klik; de klas voorspelt de regel voordat ik klik, ik zeg dat ze letten op de pijlen die uit één cirkel vertrekken, en een leerling verklaart waarom q0 twee paren heeft.
Verbinding: bij elke klik zeg ik welke pijl bij welk paar in het laatje hoort (van tekening naar code). Klik 1: "q0 heeft twee pijlen, a naar q1 en b terug naar q0. Dat zijn twee paren in het laatje q0."
Klik 2: "Uit q1: met a blijf ik in q1, met b naar q2. Wie zegt de regel voor?"
Klik 3: "Uit q2: met a naar q1, met b naar q0. Drie laatjes met elk twee paren: de zes regels van slide 3."
Klik 4: "Nog niet in de tabel: waar ik begin, en welke toestanden een ring hebben. eind is een lijst, want er kunnen meer eindtoestanden zijn."
Klik 5: "Ik lees van links naar rechts: eerst het laatje q1, daarin de sleutel b. Daar zit q2."
Daarna CONTROLE 1 op de volgende slide.
-->

---
clicks: 1
---

# Wat geeft tabel["q1"]["b"]?

```python
tabel = {
    "q0": {"a": "q1", "b": "q0"},
    "q1": {"a": "q1", "b": "q2"},
    "q2": {"a": "q1", "b": "q0"},
}
```

<Keuze :opties="['q0', 'q1', 'q2', '&quot;b&quot;']" :goed="2" />

<!--
CONTROLE 1 en 1b (0:16 tot 0:17), doel 1. De tabel van slide 7 staat op de slide. Wisbordjes, tegelijk omhoog, dan klikken.
Goed: C (q2). Laatje q1, daarin de sleutel "b": de pijl met b uit q1 gaat naar q2.
Wie A of B kiest, leest de verkeerde sleutel of toestand: terug naar slide 7, klik 3.
Wie D kiest, geeft de sleutel als antwoord: het antwoord is de waarde bij die sleutel.
CONTROLE 1b (wisbordje): "Is de hele tabel één laatje? Ja of nee." Goed: nee, een laatje hoort bij één toestand; de tabel heeft een laatje per toestand.
Minder dan 80% goed: nog één voorbeeld, tabel["q2"]["a"] (q1), voordat ik verderga.
-->

---
clicks: 11
---

<script setup>
import { eindigtOpAbKlein, tabelEindigtOpAb } from './components/automaten'
</script>

# De lus doet wat jij net deed

<ProgrammaSpoor :automaat="eindigtOpAbKlein" :tabel="tabelEindigtOpAb" :eind="['q2']" woord="aab" />

<p class="les-bijschrift">tabel, begin en eind staan al klaar in het geheugen.</p>

<!--
VOORDOEN, hardop denken (0:17 tot 0:23). Eén klik per stap; de vakjes rechts laten zien wat er in het geheugen zit. tabel, begin en eind staan al klaar (slide 7).
Klik 0: "Aanroep: de functie krijgt het woord aab." Klik 1 (regel 2): "Ik begin in de begintoestand. Het vakje toestand wordt q0."
Per symbool drie klikken, steeds dezelfde zinnen. Regel 3: "De lus pakt het volgende symbool." Regel 4: "Is er een pijl voor dit symbool in deze toestand?" Regel 6: "Zoek in de tabel de nieuwe toestand en bewaar die in hetzelfde vakje."
Klik 2 tot 4 (eerste a): "q0 en a. Staat a in het laatje q0? Ja. De tabel zegt q1."
Vóór klik 5: "Stel, de laatste regel springt vier spaties verder in en staat in de lus. Wat geeft de functie dan voor aab?" False: hij stopt al na de eerste a.
Klik 5 tot 7 (tweede a): "q1 en a: de tabel zegt weer q1." Klik 8 tot 10 (b): "q1 en b: de tabel zegt q2."
Klik 11 (regel 7): "Het woord is op. Zit ik in een eindtoestand? q2 staat in eind: True." Ik benoem dat de lus niet zelf beslist: hij houdt alleen de toestand bij, de laatste regel beslist.
Ik loop de code regel voor regel na en noem de waarden hardop. Haakt een leerling af, dan ga ik terug naar de tekening, noem ik bij de lichtende cirkel de waarde van toestand en begin ik de ronde met de a opnieuw.
Vanaf klik 5 laat ik de klas de drie zinnen meezeggen (voorspellen). Ik zeg dat ze letten op de waarde van toestand en de cirkel die oplicht (waarnemen), en een leerling verklaart waarom toestand na elk symbool verandert. Verbinding: de cirkel die oplicht is de waarde van toestand (van code terug naar tekening). Daarna CONTROLE 2.
-->

---
clicks: 1
---

# Wat geeft accepteert("abb")?

```python
tabel = {
    "q0": {"a": "q1", "b": "q0"},
    "q1": {"a": "q1", "b": "q2"},
    "q2": {"a": "q1", "b": "q0"},
}
begin = "q0"
eind = ["q2"]
```

<Keuze :opties="['True', 'False', 'KeyError', '&quot;q0&quot;']" :goed="1" />

<!--
CONTROLE 2 en 2b (0:23 tot 0:25), doel 1 en 2. De tabel, begin en eind van slide 7 staan op de slide. Wisbordjes. Op papier mag een spoortabel: toestand na elk symbool.
Goed: B (False). q0, na a q1, na b q2, na b q0. q0 is geen eindtoestand. De functie geeft False terug, geen tekst.
Wie A kiest, stopt bij q2: het woord is pas op na het laatste symbool. Wie C kiest, verwacht een fout: voor elk symbool is hier een pijl, dus niet.
Wie D kiest, geeft de toestand terug in plaats van True of False: de laatste regel stelt een vraag.
CONTROLE 2b (wisbordje): "Is de lijst ['q0', 'q1', 'q2'] een overgangstabel? Ja of nee." Goed: nee, een tabel is een dictionary met per toestand een laatje met pijlen.
Minder dan 80% goed: spoortabel van abb samen op het bord, drie rijen.
-->

---
clicks: 4
---

<script setup>
import { preciesAbKlein, tabelPreciesAb } from './components/automaten'
</script>

# Wat gebeurt er zonder pijl voor b?

<ProgrammaSpoor :automaat="preciesAbKlein" :tabel="tabelPreciesAb" :eind="['q2']" woord="ba" />

<!--
UITLEG stap 3 (0:25 tot 0:28). Eén nieuw idee: wat als de tabel voor dit symbool niets heeft? Deze automaat accepteert alleen het woord ab; de meeste pijlen ontbreken.
Eerst voorspellen: "Wat gebeurt er met b in q0? Zie je een pijl?" Ik zeg dat ze letten op het laatje q0. Een leerling verklaart wat er zonder deze regel zou gebeuren. Dan klikken.
Klik 1: begin q0. Klik 2: de lus pakt b. Klik 3: "Staat b in tabel q0? Het laatje q0 heeft alleen a. Nee." Klik 4: return False, de functie stopt meteen. Zonder deze regel zou tabel["q0"]["b"] een KeyError geven, zoals in D1.16.
Een ontbrekende pijl betekent vanaf nu: afgewezen. In B3.2 heette dat: de automaat zit vast. In B3.3 tekenden we daarvoor een toestand fout waar je nooit meer uit komt. Een pijl weglaten is hetzelfde, met minder tekenwerk.
-->

---
clicks: 1
---

# Wat geeft accepteert("abb") hier?

```python
tabel = {"q0": {"a": "q1"}, "q1": {"b": "q2"}, "q2": {}}
begin = "q0"
eind = ["q2"]
```

<Keuze :opties="['KeyError', 'True', '&quot;q2&quot;', 'False']" :goed="3" />

<!--
CONTROLE 3 en 3b (0:28 tot 0:29), doel 3. Wisbordjes. Dezelfde functie als net, andere tabel.
Goed: D (False). a en b gaan goed en je zit in q2, maar het laatje q2 is leeg: voor de tweede b is geen pijl. Dan return False.
Wie B kiest, stopt bij q2 en ziet niet dat er nog een b komt. Wie A kiest, vergeet de regel met not in: die vangt dit juist op.
Wie C kiest, geeft een toestand terug.
CONTROLE 3b (wisbordje): "Denk terug aan de automaat 'eindigt op ab': daar heeft q1 een pijl met a naar q1 zelf. Is dat een ontbrekende pijl? Ja of nee." Goed: nee, een lus is een pijl; ontbrekend is als het symbool niet in het laatje staat.
Minder dan 80% goed: slide 11 nog eens, klik 3 en 4, en daarna abb samen op het bord: q0, q1, q2, en dan geen pijl voor b.
-->

---
clicks: 3
---

<script setup>
import { evenAKlein, tabelEvenA } from './components/automaten'
</script>

# Samen: de tabel voor een even aantal a's

<TabelCode :automaat="evenAKlein" :tabel="tabelEvenA" :rest="true" :eind="['q0']" />

<!--
BEGELEIDE INOEFENING (0:29 tot 0:33). Deel nu het werkblad uit: opdracht 1a en 1b. De automaat accepteert woorden met een even aantal a's. Het is de automaat uit B3.3: q0 heette daar even, q1 oneven.
Ik doe: de regel van q0, hardop. "q0: bij a ga ik naar q1, bij b blijf ik in q0." Ik schrijf het op het bord en klik dan 1.
Wij doen, CONTROLE 4 (schrijf-en-laat-zien): de regel van q1. Iedereen schrijft hem op het wisbordje en laat hem zien, dan klik ik 2. Goed: "q1": {"a": "q0", "b": "q1"}. Let op: de eindtoestand is nu q0, niet q2.
Fout: a en b omgedraaid, of een toestand zonder aanhalingstekens. Ik laat dan zien dat de sleutels teksten zijn. Minder dan 80% goed: nog een laatje samen, voor de pijlen van q0.
Jij doet: klik 3 geeft begin en eind. Daarna vult iedereen op het werkblad de spoortabel van abaa in (opdracht 1c), voor CONTROLE 5.
-->

---
clicks: 1
---

# Wat geeft accepteert("abaa")?

Deze automaat accepteert een even aantal a's.

```python
tabel = {"q0": {"a": "q1", "b": "q0"}, "q1": {"a": "q0", "b": "q1"}}
begin = "q0"
eind = ["q0"]
```

<Keuze :opties="['False', 'True', 'KeyError', '&quot;q1&quot;']" :goed="0" />

<!--
CONTROLE 5 (0:33 tot 0:34), doel 2. Schrijf-en-laat-zien: eerst de spoortabel op het werkblad, dan de letter op het wisbordje.
Goed: A (False). Toestanden: q0, q1, q1, q0, q1. Drie a's, dus oneven, en q1 is geen eindtoestand.
Wie B kiest, telt twee a's of leest q0 als laatste toestand. Wie C kiest, denkt aan een ontbrekende pijl: hier heeft elke toestand een pijl voor a en b.
Wie D kiest, geeft de toestand terug.
Minder dan 80% goed: opdracht 1c eerst klassikaal, dan pas zelfstandig werken.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: opdracht 2 en 3
- Vwo: opdracht 2, 3 en 5
- Opdracht 3 maak je met z'n tweeën
- Vast? Hint, dan je buur, dan ik

Klaar? Begin aan opdracht 4, daarna 6.

Thuis havo en vwo: opdracht 4.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Ik begin pas als controle 4 en 5 goed gingen. Anders doe ik eerst opdracht 1c klassikaal en kort ik de tijd in.
Ik zeg de zes punten: wat (de route), hoe (opdracht 2 en 5 alleen op papier, opdracht 3 in een tweetal met bestuurder en navigator; de eerste twee minuten zonder hulp van mij), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; opdracht 4 is huiswerk) en klaar (begin aan opdracht 4, daarna 6).
Wie bij controle 4 of 5 onder de balk zat, werkt eerst met mij aan opdracht 1c. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Opdracht 3 heeft een computer nodig: ik zet de computers aan voordat de klas eraan toe is.
-->

---

# Laat zien wat je meeneemt

1. Schrijf in Python het laatje van q1: met a naar q1, met b naar q2
2. Wat doet de functie bij een ontbrekende pijl?
3. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoord 1 (doel 1): "q1": {"a": "q1", "b": "q2"}. Fout: de sleutels en waarden omgedraaid, of de toestand als sleutel vergeten.
Antwoord 2 (doel 3): de lus stopt en geeft False terug, het woord is afgewezen.
Na de les noteer ik per antwoord het percentage. Wie het laatje niet goed heeft, krijgt het briefje bij binnenkomst terug met het goede laatje erbij en maakt opdracht 1 thuis nog een keer.
-->

---
layout: end
---

# Dezelfde functie, andere tabel

Vwo: wat een automaat niet kan. Havo: regels die woorden maken

<!--
AFSLUITING (0:49). Eén functie werkt voor elke automaat: je verandert alleen de tabel. Vwo: in B3.5 zien we wat een automaat niet kan, omdat hij maar een vast aantal toestanden heeft. Havo: B4.1 gaat over grammatica's.
-->
