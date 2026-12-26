---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B1.6 Merge sort: een snelle manier om te sorteren"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B1 Algoritmen.
layout: cover
---

# Merge sort

Verdeel en heers

<!--
Les B1.6. Vorige les: twee sorteeralgoritmen vergelijken (B1.5). Volgende les: stappen tellen (B1.7).
Klaarleggen: per tweetal de kaartjes 1 tot en met 8 uit B1.5, wisbordjes en stiften, werkblad B1.6 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Selection sort op 8 getallen: hoeveel vergelijkingen?

Het maakt niet uit welke getallen het zijn.

<Keuze :opties="['7', '8', '28', '64']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit B1.5. Iedereen schrijft een letter op en houdt het bordje tegelijk omhoog. Daarna klik ik.
Goed is C: 7 + 6 + 5 + 4 + 3 + 2 + 1 = 28.
Wie A kiest, denkt aan insertion sort op een gesorteerde rij. Wie B kiest, telt één vergelijking per getal. Wie D kiest, vergelijkt alles met alles.
Mondeling, uit D1.7, een traceervraag: i = 0, j = 5, dan while i < j met i = i + 1 en j = j - 1 erin. "Welke waarden hebben i en j als de lus stopt?" i is 3 en j is 2. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie i 2 en j 3 zegt, stopt een ronde te vroeg.
Vervolgvraag: "En insertion sort op een omgekeerde rij?" Ook 28. "Vandaag: kan het met veel minder?"
-->

---

# Maak van twee gesorteerde stapels één stapel

De kaarten liggen open, de kleinste bovenop. Je mag alleen de bovenste kaart pakken.

<div class="cols-2 stapels">
<div>

**Noor**

`2  5  6  8`

</div>
<div>

**Daan**

`1  3  4  7`

</div>
</div>

<style>
.stapels code { font-size: 34px !important; }
.stapels { margin-top: 26px; }
</style>

<!--
ONTDEKKEN 1 (0:04 tot 0:09). Tweetallen, de kaartjes uit B1.5. Twee minuten.
Ik loop rond: "Welke kaart komt als eerste op de nieuwe stapel? Hoe weet je dat zo zeker?" "Moest je naar de kaarten onderin kijken?"
Klassikaal: "Hoeveel kaarten moest je steeds bekijken?" Twee, de bovenste. "Waarom is dat genoeg?" De bovenste is de kleinste van zijn stapel.
"Wat als één stapel op is?" De rest gaat erachter, zonder nog te vergelijken.
-->

---
layout: statement
build: words
---

# Vergelijk alleen de twee <Marker>bovenste</Marker> kaarten

<!--
ONTDEKKEN 1 (0:09 tot 0:10). De ontdekking in één zin. Dit heet samenvoegen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Twee rijen samenvoegen en vergelijkingen tellen
- Een rij sorteren met merge sort
- Voorspellen wat één ronde van de lus doet

</Stagger>

<!--
DOELEN (0:10 tot 0:11). Per doel een werkwoord en hoe je het laat zien: ik kom er bij de controle en het exit-ticket op terug. Waarom dit ertoe doet: selection sort en insertion sort doen in het ergste geval 28 vergelijkingen voor 8 getallen. Vandaag leren we er een die hoogstens 17 vergelijkingen nodig heeft. Hoe langer de rij, hoe groter het verschil.
Vwo leest daarnaast de recursieve functie, in het werkblad.
-->

---
clicks: 8
---

# Zet de kleinste in de uitkomst

<Samenvoegen />

<!--
VOORDOEN, hardop denken (0:11 tot 0:15). Elke stap twee zinnen: "Welke twee getallen wijzen i en j aan?" en "De kleinste zet ik erachter, en die wijzer schuift een plek op."
Ik begin met: "Allebei gesorteerd. i en j wijzen naar het eerste getal. De uitkomst is leeg."
Klik 1: "4 of 3? 3 gaat erachter, en j schuift op." Klik 2: "4 of 7? 4 gaat erachter, en i schuift op."
Vanaf klik 3 zegt de klas het getal voordat ik klik: 7, 9, 12, 15, 18. Waarop de klas let: de twee wijzers. Na klik 8 verklaart een leerling waarom de 20 er zonder vergelijken achter gaat.
Klik 7: rechts is op, j staat voorbij het eind. Klik 8: "De 20 gaat er zonder vergelijken achter. Zeven vergelijkingen voor acht getallen."
Daarna: "Kan het meer dan zeven zijn?" Nee: elke vergelijking zet één getal in de uitkomst, het laatste gaat er altijd zo achter.
-->

---
clicks: 1
---

# Links 2 5 9, rechts 3 4 10. Hoeveel vergelijkingen?

Je voegt ze samen tot één gesorteerde rij.

<Keuze :opties="['3', '6', '9', '5']" :goed="3" />

<!--
CONTROLE 1 en 1b (0:15 tot 0:17), doel 1. Wisbordjes, tegelijk omhoog.
Goed is D: 2 of 3, 5 of 3, 5 of 4, 5 of 10, 9 of 10. Dan is links op en gaat 10 erachter.
Wie B kiest, telt de laatste kaart mee. Wie C kiest, vergelijkt alles met alles (3 × 3). Wie A kiest, stopt te vroeg.
CONTROLE 1b (wisbordje): "Je plakt 2 5 9 en 3 4 10 achter elkaar tot 2 5 9 3 4 10. Is dat samenvoegen? Ja of nee." Goed: nee, samenvoegen vergelijkt steeds de voorste twee getallen zodat de uitkomst gesorteerd is.
Heeft minder dan 80% het goed, dan doen we het samen met de kaarten van een tweetal vooraan en zeggen we i en j hardop.
-->

---

# Mijn acht kaarten liggen door elkaar. Wat nu?

Samenvoegen werkt alleen met gesorteerde stapels. Waar haal je die vandaan? Probeer het samen met je kaarten.

<!--
ONTDEKKEN 2 (0:17 tot 0:20). Tweetallen, kaarten door elkaar op tafel, twee minuten.
Eerste idee is vaak: "eerst de helften sorteren met selection sort." Dan: "Dat kan, maar dan doe je nog steeds selection sort. Kan het zonder ander algoritme?"
Als het stil blijft: "Welke stapel is altijd gesorteerd, wat je ook doet?" Een stapel van één kaart.
-->

---
layout: statement
build: words
---

# Een rijtje van <Marker>één</Marker> is altijd gesorteerd

<!--
ONTDEKKEN 2 (0:20 tot 0:21). "Dus: knip tot je losse kaarten hebt, en voeg dan steeds twee rijtjes samen."
-->

---
clicks: 10
---

# Splits tot losse kaarten, voeg dan samen

<MergeBoom />

<!--
UITLEG stap 2 (0:21 tot 0:26). De klas voorspelt eerst, daarna klik ik. Waarop de klas let: de rijtjes in het midden en onderaan. Na klik 3 verklaart een leerling waarom het splitsen niet naar de getallen kijkt. "Bovenaan door elkaar, in het midden losse kaarten, onderaan gesorteerd."
Klik 1: "Ik splits in twee helften. Ik kijk niet naar de getallen, ik knip in het midden."
Klik 3: "Losse kaarten. Een rijtje van één is gesorteerd. Nu begint het echte werk."
Klik 4: "6 en 2 samenvoegen: 2 6." De klas zegt de andere paren: 4 8, 1 7, 3 5.
Klik 5 tot en met 7 en klik 9: de klas zegt het samengevoegde rijtje voordat ik klik.
Klik 8: hardop samenvoegen zoals op slide 6: 2 of 4, 6 of 4, 6 of 8, de 8 erachter.
Klik 10: samen 17 vergelijkingen. Selection sort: 28.
Nu de naam: merge sort, in het Nederlands sorteren door samenvoegen (beide op het bord). De aanpak heet verdeel en heers: knip een groot probleem in stukjes die zo klein zijn dat ze vanzelf opgelost zijn, en zet ze slim weer in elkaar.
-->

---
clicks: 1
---

# Rij 5 1 7 3 8 2 6 4. Welke rijtjes van vier?

Je sorteert met merge sort en hebt twee keer samengevoegd.

<Keuze :opties="['1 3 5 7 en 2 4 6 8', '1 5 3 7 en 2 8 4 6', '1 2 3 4 en 5 6 7 8', '5 1 7 3 en 8 2 6 4']" :goed="0" />

<!--
CONTROLE 2 en 2b (0:26 tot 0:28), doel 2. Wisbordjes, tegelijk omhoog.
Goed is A. Splitsen op plek: 5 1 7 3 en 8 2 6 4. Paren: 1 5, 3 7, 2 8, 4 6. Rijtjes van vier: 1 3 5 7 en 2 4 6 8.
Wie C kiest, verdeelt op waarde: klein links, groot rechts. Splitsen kijkt niet naar de getallen. Op deze fout let ik het meest.
Wie B kiest, stopt na de paren. Wie D kiest, splitst alleen.
CONTROLE 2b (wisbordje): "Selection sort zoekt steeds het kleinste getal uit de hele rest. Is dat verdeel en heers? Ja of nee." Goed: nee, verdeel en heers knipt het probleem in kleine stukjes en zet de oplossingen weer samen.
Heeft minder dan 80% het goed, dan doe ik slide 10, klik 4 tot en met 9, opnieuw en zegt de klas het antwoord voordat ik klik.
-->

---
clicks: 1
---

# Samen: merge sort op het werkblad

Opdracht 1. Vul de tabel in en tel de vergelijkingen.

<p class="rij-groot">14  3  9  21  7  18  2  11</p>

<div v-click>

Schrijf de twee rijtjes van vier op je wisbordje.

</div>

<style>
.slidev-layout p.rij-groot { font-size: 40px; font-weight: 700; word-spacing: 0.4em; margin: 18px 0; }
</style>

<!--
BEGELEIDE INOEFENING en CONTROLE 3 (0:28 tot 0:34), doel 1 en 2. Het splitsen en het eerste paar doe ik voor op het bord: "14 of 3? 3. Eén vergelijking: 3 14."
De andere paren en het eerste rijtje van vier in tweetallen. Het tweede rijtje van vier en het samenvoegen tot acht alleen.
Na de rijtjes van vier klik ik: wisbordjes omhoog. Goed: 3 9 14 21 en 2 7 11 18. Totaal na de laatste ronde: 17 vergelijkingen.
Klaar? "Kan merge sort 1 tot en met 8 ook met minder dan 17 vergelijkingen sorteren? Zoek zo'n volgorde." Verklap het minimum niet: dat is opdracht 5d.
Wie 3 14 9 21 schrijft, plakt de paren achter elkaar in plaats van samen te voegen.
Heeft minder dan 80% het goed, dan doen we laag 2 samen op het bord.
-->

---
clicks: 6
---

# Samenvoegen in Python: een lus met twee wijzers

```python {all|2-4|5|6-8|9-11|12|all}{lines:true}
def samenvoegen(links, rechts):
    uitkomst = []
    i = 0
    j = 0
    while i < len(links) and j < len(rechts):
        if links[i] <= rechts[j]:
            uitkomst.append(links[i])
            i = i + 1
        else:
            uitkomst.append(rechts[j])
            j = j + 1
    # na de lus: wat over is, gaat erachter
```

<style>
.slidev-layout pre.shiki { font-size: 18px !important; }
</style>

<!--
UITLEG stap 3 (0:34 tot 0:38). Ik loop de code regel voor regel na met samenvoegen([2, 5], [3, 4]) en noem de waarden hardop: i is 0, j is 0, links[0] is 2, rechts[0] is 3, 2 is kleiner of gelijk, dus 2 gaat erachter en i wordt 1. Wie afhaakt, ziet eerst de animatie van slide 6 terug.
Bij elk stuk: "Welke zin van de animatie is dit?"
Regel 2 tot en met 4: de uitkomst is leeg, i en j wijzen naar het begin.
Regel 5: zolang er in allebei nog iets over is. "Waarom < en niet <=?" De laatste index is len - 1.
Regel 6 tot en met 8: links is kleiner of gelijk, die gaat erachter, i schuift door.
Regel 9 tot en met 11: anders rechts, j schuift door.
Regel 12: na de lus is één rij op. De rest gaat erachter met twee kleine lussen: die staan op het werkblad.
Vwo, één zin: het splitsen tot losse kaarten kun je met recursie in een paar regels schrijven, zoals de trap van D1.28. Dat is opdracht 4.
-->

---
clicks: 1
---

# links = [2, 5], rechts = [3, 4], i = 1, j = 0

Wat doet de volgende ronde van de lus?

<Keuze :opties="['append(5), i wordt 2', 'append(3), j wordt 1', 'append(3), i wordt 2', 'append(5), j wordt 1']" :goed="1" />

<!--
CONTROLE 4 (0:38 tot 0:40), doel 3. Wisbordjes, tegelijk omhoog.
Goed is B. links[1] is 5, rechts[0] is 3. 5 <= 3 is niet waar, dus het else-blok: append(3) en j = j + 1.
Wie A kiest, neemt links zonder te vergelijken. Wie C kiest, pakt het goede getal maar schuift de verkeerde wijzer door. Wie D kiest, doet beide fout.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 13 en doen we één ronde samen met de animatie van slide 6.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2a tot en met 2d
- Vwo: opdracht 2c, 2d, 4a en 4b
- Eerste twee minuten: geen hulp
- Vast? Hint, dan buur, dan ik

Klaar? Maak opdracht 5.

Thuis havo: 3. Thuis vwo: 3 en 4c–4e.

<Timer :minuten="7" />

<!--
ZELFSTANDIG WERKEN (0:40 tot 0:47). Ik begin pas als controle 3 en 4 goed gingen. Alles op papier.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; wat niet af is, doe je thuis) en klaar (opdracht 5).
Wie bij controle 3 of 4 een fout had, werkt eerst met mij aan de makkelijkste opdracht van de route.
Ik loop eerst langs wie bij controle 2 antwoord C koos.
Huiswerk havo: opdracht 3 (ongeveer 15 minuten). Vwo: opdracht 3 en 4c tot en met 4e (ongeveer 25 minuten).
-->

---

# Laat zien wat je meeneemt

1. Voeg 1 6 8 en 2 3 9 samen. Hoeveel vergelijkingen?
2. Sorteer 7 3 5 1 met merge sort. Schrijf alle rijtjes op.
3. Wat geeft `samenvoegen([1, 4], [2, 3])` terug? Hoe vaak draait de eerste lus?

<!--
EXIT-TICKET (0:47 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 2 3 6 8 9 met 5 vergelijkingen. 7 3 en 5 1, dan losse kaarten, dan 3 7 en 1 5, dan 1 3 5 7. [1, 2, 3, 4], de lus draait drie keer.
Na de les noteer ik per antwoord het percentage. Wie op waarde splitst, krijgt opdracht 1 nog eens mee. Is minder dan 80% goed bij vraag 2, dan laat ik aan het begin van B1.7 eerst de ruit van slide 10 zien.
-->

---
layout: end
---

# 17 tegen 28. En bij een miljoen?

Volgende les: stappen tellen

<!--
AFSLUITING (0:49). Vooruitblik op B1.7: hoe groeit het werk als de rij groeit?
-->
