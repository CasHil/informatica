---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B3.1 Toestanden en overgangen"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B3 Automaten.
layout: cover
transition: fade
---

# Wat onthoudt een machine?

Toestanden en overgangen

<!--
Les B3.1. Vorige les in dit domein: B2 (datastructuren). Volgende les: B3.2 Eindige automaten tekenen en lezen.
Klaarleggen: wisbordjes en stiften, werkblad B3.1 (één per leerling), exit-tickets.
Voorlees-rijtjes voor de ontdekking staan in de notities van slide 3 en 4.
-->

---
clicks: 1
---

# Wat is x aan het eind?

```python
x = 2
x = x + 3
x = x * 2
```

<Keuze :opties="['5', '10', '7', '12']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophaalvraag uit D1.2: variabelen en `x = x + 1`.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Wie 5 kiest, laat de laatste regel weg. Wie 7 kiest, telt 2 erbij in plaats van keer 2.
Ik zeg erbij: "Na elke regel is x iets anders. Het programma onthoudt iets, en elke regel verandert dat." Ik zeg het woord toestand nog niet.
-->

---
clicks: 1
---

# Ik lees een rij voor. Open of dicht?

Het hek begint dicht. Schrijf op wat je wilt.

| Het hek is | Dan komt er | Daarna is het |
| --- | --- | --- |
| dicht | munt | open |
| dicht | duw | dicht |
| open | munt | open |
| open | duw | dicht |

<Keuze :opties="['open', 'dicht']" :goed="0" />

<!--
ONTDEKKEN (0:03 tot 0:07). Ronde 1. Het draaihek in de metro: munt erin opent het, een duw sluit het weer.
Eerst de vier regels laten lezen. Dan lees ik de rij langzaam voor, één woord per twee seconden, niet herhalen, niet op het bord:
munt, duw, duw, munt, munt, duw, munt, munt, munt (negen invoeren). Antwoord: open.
Leerlingen mogen opschrijven wat ze willen. Ik loop rond en kijk wat ze opschrijven: de hele rij? een tel? een pijltje?
Iedereen steekt tegelijk op, dan klik ik. Ik zeg nog niets over wat ze moesten onthouden.
-->

---
clicks: 1
---

# Nu mag je één woord op je bordje hebben

Je veegt het weg en schrijft een nieuw woord als het verandert.

| Het hek is | Dan komt er | Daarna is het |
| --- | --- | --- |
| dicht | munt | open |
| dicht | duw | dicht |
| open | munt | open |
| open | duw | dicht |

<Keuze :opties="['open', 'dicht']" :goed="1" />

<!--
ONTDEKKEN (0:07 tot 0:10). Ronde 2, langer en met één woord geheugen.
Het hek begint weer dicht. Ik lees voor: munt, munt, duw, munt, duw, duw, munt, duw, munt, munt, munt, duw (twaalf invoeren). Antwoord: dicht.
De meeste leerlingen merken dat het kan: één woord is genoeg. Daarna vraag ik: "Wie had in ronde 1 meer opgeschreven dan nodig was? Wat had je echt nodig?"
Ik zeg het nog niet voor ze: de klas zegt "alleen of het open of dicht is".
-->

---
clicks: 12
---

# Dat ene woord heet de toestand

<Automaat
  :toestanden="[{ id: 'dicht', x: 170, y: 120, begin: true }, { id: 'open', x: 690, y: 120 }]"
  :overgangen="[
    { van: 'dicht', naar: 'open', label: 'munt' },
    { van: 'open', naar: 'dicht', label: 'duw' },
    { van: 'dicht', naar: 'dicht', label: 'duw', lus: 'boven' },
    { van: 'open', naar: 'open', label: 'munt', lus: 'boven' },
  ]"
  :invoer="['munt', 'munt', 'duw', 'munt', 'duw', 'duw', 'munt', 'duw', 'munt', 'munt', 'munt', 'duw']"
  :hoogte="250" />

<!--
ONTDEKKEN (0:10 tot 0:12). Het woord krijgt een naam: de toestand. Het hek onthoudt alleen zijn toestand.
Eén klik per invoer van ronde 2. De gele cirkel is de toestand van nu; de strook onderaan is de invoer (bekend uit D1.3: wat er binnenkomt).
Ik doe de eerste vier klikken langzaam, de rest de klas laten zeggen: "open, open, dicht ..."
Zeg bij de laatste klik: "Dicht. Dat had jullie bordje ook." Het plaatje leren tekenen is de volgende les; nu is het alleen een lampje voor de toestand.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Toestanden en invoer van een apparaat noemen
- De toestand na een rij invoer bepalen
- Uitleggen wat een toestand onthoudt

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen bewust na het spel: de leerlingen hebben het idee dan al zelf gevonden.
Waarom dit ertoe doet: wasmachines, pinautomaten, verkeerslichten en spelletjes gedragen zich allemaal zo. Een machine die zijn toestand kent, hoeft niets anders te onthouden.
-->

---
clicks: 1
---

# Toestand plus invoer geeft de volgende toestand

| Toestand | munt | duw |
| --- | --- | --- |
| dicht | open | dicht |
| open | open | dicht |

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Eén vakje is één <Marker>overgang</Marker>: dicht en munt geeft open.

</div>

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: de overgang. Ik lees het vakje voor: "Rij dicht, kolom munt: open."
Dezelfde vier regels als op slide 3, nu in een tabel. Wijs de kolommen aan: de invoer. Wijs de rijen aan: de toestand.
Klik 1: de zin met het woord overgang. Laat daarna een leerling een tweede vakje voorlezen (rij open, kolom duw).
Wat nog niet komt: een plaatje met pijlen (volgende les).
-->

---
clicks: 1
---

# Welke is een invoer, geen toestand?

<Keuze :opties="['dicht', 'open', 'duw', 'geen van drie']" :goed="2" />

<!--
CONTROLE 1 (0:16 tot 0:17). Doel 1: toestand en invoer uit elkaar houden.
Wie A of B kiest, noemt iets wat het hek onthoudt: dat is een toestand. Terug naar slide 7: kolommen zijn invoer, rijen zijn toestand.
Wie D kiest, heeft de woorden niet gekoppeld aan de tabel: wijs de kolomkop aan.
Minder dan 80% goed: nog een voorbeeld, de lift (toestanden: verdieping 0, 1, 2; invoer: knop omhoog, knop omlaag).
-->

---

# Een lamp met één knop

Kort drukken: de volgende stand. Lang drukken: uit.

| Toestand | kort | lang |
| --- | --- | --- |
| uit | zacht | uit |
| zacht | fel | uit |
| fel | uit | uit |

<!--
UITLEG stap 2 (0:17 tot 0:18). Een tweede machine, met drie toestanden en twee soorten invoer. De lamp begint uit.
Vraag: "Wat doet kort drukken bij uit? En bij zacht?" Dezelfde invoer, een andere uitkomst, want de toestand verschilt. Zeg dat nu alvast, ik kom erop terug op de volgende slide.
-->

---
clicks: 5
---

# Volg de lamp: kort, kort, lang, kort, kort

<Automaat
  :toestanden="[
    { id: 'uit', x: 150, y: 170, begin: true },
    { id: 'zacht', x: 430, y: 170 },
    { id: 'fel', x: 710, y: 170 },
  ]"
  :overgangen="[
    { van: 'uit', naar: 'zacht', label: 'kort' },
    { van: 'zacht', naar: 'fel', label: 'kort' },
    { van: 'zacht', naar: 'uit', label: 'lang' },
    { van: 'fel', naar: 'uit', label: 'kort, lang', buig: 150 },
    { van: 'uit', naar: 'uit', label: 'lang', lus: 'onder' },
  ]"
  invoer="kort kort lang kort kort"
  :hoogte="290" />

<!--
VOORDOEN, hardop denken (0:18 tot 0:22). Eén klik per invoer. Drie zinnen, steeds hetzelfde:
"In welke toestand ben ik?" "Wat komt er binnen?" "Wat zegt de tabel?"
Klik 1: "Ik ben uit. Er komt kort. Tabel: rij uit, kolom kort: zacht."
Klik 2: "Ik ben zacht. Er komt weer kort. Rij zacht, kolom kort: fel. Dezelfde invoer als net, maar nu fel, want ik was ergens anders."
Klik 3: "Ik ben fel. Er komt lang. Rij fel, kolom lang: uit. Ik ben alles kwijt, en dat is prima: de lamp weet niet meer hoe ver hij was."
Klik 4 en 5: de klas zegt de toestand voor ik klik.
Het plaatje is dezelfde tabel in een andere vorm. Tekenen en lezen is de volgende les; hier alleen kijken welke cirkel brandt.
-->

---
clicks: 1
---

# Lamp uit. Kort, kort, kort, lang, kort. Welke stand?

| Toestand | kort | lang |
| --- | --- | --- |
| uit | zacht | uit |
| zacht | fel | uit |
| fel | uit | uit |

<Keuze :opties="['uit', 'zacht', 'fel', 'kapot']" :goed="1" />

<!--
CONTROLE 2 (0:22 tot 0:24). Doel 2. De tabel staat op de slide.
Weg: uit, zacht, fel, uit, uit, zacht. Antwoord: zacht.
Wie uit kiest, stopt bij de lange druk of vergeet de laatste invoer. Wie fel kiest, telt de drukken (vijf) in plaats van de toestand te volgen.
Wie kapot kiest: de tabel heeft voor elke toestand en invoer een uitkomst, er is nooit iets onbekend.
Minder dan 80% goed: nog één rij samen, met de vinger op de tabel.
-->

---
clicks: 2
---

# De kluis: ik, wij, jij

| Toestand | A | B |
| --- | --- | --- |
| leeg | half | leeg |
| half | half | open |
| open | open | open |

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

**Ik:** A A B geeft half, half, open.

</div>

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

**Wij:** B A A geeft leeg, half, half.

</div>

<!--
BEGELEIDE INOEFENING (0:24 tot 0:28). Werkblad opdracht 1. Een kluis met de code A en dan B. Begin: leeg.
Alleen de tabel is zichtbaar bij het binnenkomen. Ik doe: A A B op het bord, met de vinger op de tabel, drie zinnen zoals bij de lamp.
Wij doen: B A A. De klas zegt per invoer de toestand, ik schrijf. Klikken onthult mijn antwoord.
Vraag erbij: "Wat gebeurt er met B als je in leeg staat?" De toestand blijft leeg: de kluis wacht op een A.
Daarna naar slide 13: jij doet.
-->

---
clicks: 1
---

# Kluis leeg. Invoer: B, A, A, B, A. Welke toestand?

| Toestand | A | B |
| --- | --- | --- |
| leeg | half | leeg |
| half | half | open |
| open | open | open |

<Keuze :opties="['leeg', 'half', 'kapot', 'open']" :goed="3" />

<!--
CONTROLE 3 (0:28 tot 0:30). Doel 2, nu zonder hulp van mij. Werkblad opdracht 1c is dezelfde rij: eerst zelf uitrekenen, dan bordje.
Weg: leeg, leeg, half, half, open, open. Antwoord: open.
Wie half kiest, stopt na de derde invoer of laat de B in half niets doen. Wie leeg kiest, zet bij elke B terug naar leeg. Wie kapot kiest: elke toestand heeft voor elke invoer een uitkomst.
Minder dan 80% goed: werkblad opdracht 1b nog een keer klassikaal, nu met hun woorden, en dan pas verder.
Alleen verder naar de volgende slide als dit goed gaat.
-->

---

# Zelfde toestand, zelfde toekomst

<Automaat
  bedien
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
  :hoogte="250" />

<!--
UITLEG stap 3 (0:30 tot 0:34). Eén nieuw idee: de toestand is het hele geheugen. Bedien dit in het venster dat de klas ziet (de knoppen werken niet met klikken).
Opdracht aan de klas: "Maak twee heel verschillende rijen die allebei in half eindigen." Voorbeelden: B B A A en A (allebei half), of B A en A A A (allebei half).
Voer ze achter elkaar in (Opnieuw ertussen). Vraag: "Wat gebeurt er als daarna een B komt?" Beide keren: open.
Zeg: "De kluis weet niet meer hoe je in half kwam. Dat hoeft ook niet: alles wat telt voor wat er nu komt, zit in de toestand."
Wat nog niet komt: een vraag waar je wel meer moet onthouden dan een kleine toestand kan (vwo, B3.5).
-->

---
clicks: 1
---

# Twee rijen eindigen in half. Wat doet een B?

<Keuze :opties="['Beide openen de kluis', 'Alleen de langste rij opent hem', 'Alleen de kortste rij opent hem', 'Hangt af van de hele rij']" :goed="0" />

<!--
CONTROLE 4 (0:34 tot 0:36). Doel 3: uitleggen wat een toestand onthoudt.
Rij 1 is B B A A, rij 2 is A. Beide in half, dus beide krijgen open na een B.
Wie B, C of D kiest, denkt dat de geschiedenis nog meetelt: terug naar de demo en dezelfde twee rijen nog eens invoeren, nu met B erachter.
Vraag door aan een leerling met A: "Waarom maakt het niet uit hoe de kluis in half kwam?"
Minder dan 80% goed: kort herhalen en het exit-ticket vraag 3 extra bekijken.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2, 3 en 5
- Vwo: opdracht 3 en 4
- Vond je opdracht 1 lastig? Begin met 1b

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Alleen starten als controle 3 en 4 goed gingen. Zo niet, eerst opdracht 1b klassikaal.
Ik loop rond en begin bij de leerlingen die bij de wisbordjes twijfelden.
Geen computer nodig. Opdracht 2 en 5 zijn voor vwo huiswerk. Klaar? Opdracht 6.
-->

---

# Laat zien wat je meeneemt

1. Een garagedeur heeft één knop. Elke druk wisselt tussen open en dicht. Noem de toestanden en de invoer.
2. Rolluik: op is een stand omhoog, neer een stand omlaag, aan de rand blijft het staan. Start midden: op, op, neer, neer, neer. Waar staat het?
3. Moet het rolluik onthouden hoe vaak je op op drukte? Leg uit.

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 toestanden open en dicht, invoer: drukken op de knop (doel 1). 2 onder: midden, boven, boven, midden, onder, onder (doel 2).
3 Nee, alleen de stand (boven, midden of onder) telt: de toestand is het hele geheugen (doel 3).
Ik sorteer de briefjes na de les op vraag 3 en begin B3.2 met een voorbeeld van een goed antwoord.
-->

---
layout: end
---

# Hoe teken je zo'n machine?

Volgende les: automaten tekenen en lezen

<!--
AFSLUITING (0:49). Vooruitblik op B3.2. Het plaatje met de gele cirkel op slide 5 en 10 kunnen jullie dan zelf tekenen en lezen.
-->
