---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "R2.3 Klopt het model? Vergelijken met metingen"
info: Informatica havo/vwo, keuzethema R Computational science, subdomein R2 Simuleren.
layout: cover
---

# Klopt het model?

Twee modellen, dezelfde thee: welk geloof je?

<!--
Les R2.3. Vorige les: R2.2 Eenvoudige regels, ingewikkeld gedrag. Volgende les: R2.4 Experimenteren met een simulatie.
Het werkblad deel ik pas uit op slide 16.
Ik leg klaar: wisbordjes en stiften, werkblad R2.3 (één per leerling), briefjes voor het exit-ticket.
-->

---
clicks: 1
---

# Thee van 90 graden: wat is temp na één minuut?

```python
temp = 90
temp = temp - 0.03 * (temp - 20)
```
Het getal 0,03 heet de factor.

<Keuze :opties="['90', '87,9', '2,1', '70']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit R1.3 (een toestand verandert per tijdstap) en D1.4 (rekenen met expressies).
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B: 90 min 0,03 keer 70 is 87,9. De kamer is 20 graden, het verschil is 70.
Wie A kiest, ziet niet dat de regel de waarde verandert. Wie C kiest, geeft alleen de daling. Wie D kiest, geeft het verschil met de kamer.
Mondeling, uit D1.14, een traceervraag: getallen = [4, 7, 1], totaal = 0, dan for i in range(len(getallen)) met totaal = totaal + getallen[i] erin. "Wat is totaal aan het eind?" Twaalf. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 3 zegt, geeft len(getallen); wie 1 zegt, pakt alleen het laatste element.
Staat in het exit-ticket van R2.2 dat veel leerlingen rij, kolom of index verwarden, dan laat ik hier eerst op het bord zien dat een index bij 0 begint.
Brug: "Dit is een model van afkoelende thee. Maar klopt het ook? Daar gaat deze les over."
-->

---
clicks: 2
---

# Welk model past beter: donker (A) of geel (B)?

<Afkoeling :stappen="[
  { punten: 'alle' },
  { punten: 'alle', modellen: [{ k: 0.02, kleur: 'bos' }] },
  { punten: 'alle', modellen: [{ k: 0.02, kleur: 'bos' }, { k: 0.035, kleur: 'zon' }] },
]" />

<!--
ONTDEKKEN (0:03 tot 0:07). De punten zijn metingen van een kop thee, elke vijf minuten.
Bij klik 1: model A (donker). Bij klik 2: model B (geel). Voordat ik de tweede keer klik, vraag ik: "Wat verwacht je van een tweede model met een andere factor?"
Na klik 2 schrijft iedereen A of B op het wisbordje. Op mijn teken gaan alle bordjes tegelijk omhoog. Ik tel de bordjes hardop. Waarschijnlijk is de klas verdeeld.
De klas let op of de lijn boven of onder de punten loopt en hoe dicht hij bij het begin zit. Een leerling per kamp verklaart zijn keuze.
Ik zeg nog niet wat goed is. Ik vraag één leerling per kamp: "Waarom?" Verwachte argumenten: "A zit boven, B zit eronder", "B zit aan het begin dichterbij".
-->

---
clicks: 3
---

# Hoe ver zit elk model ernaast?

<Afkoeling :stappen="[
  { punten: 'alle', modellen: [{ k: 0.02, kleur: 'bos' }, { k: 0.035, kleur: 'zon' }] },
  { punten: 'alle', modellen: [{ k: 0.02, kleur: 'bos' }, { k: 0.035, kleur: 'zon' }], gaten: 0.02, getallen: true },
  { punten: 'alle', modellen: [{ k: 0.02, kleur: 'bos' }, { k: 0.035, kleur: 'zon' }], gaten: 0.035, getallen: true },
  { punten: 'alle', modellen: [{ k: 0.02, kleur: 'bos' }, { k: 0.035, kleur: 'zon' }], afw: true },
]" />

<!--
ONTDEKKEN (0:07 tot 0:10). Bij klik 1: het streepje tussen model A en elke meting, met het verschil erbij (model min meting). Bij klik 2: hetzelfde voor model B.
Na klik 2 vraag ik de tweetallen, 30 seconden lang: "Je hebt nu twaalf getallen per model. Hoe maak je er één getal van, zodat je kunt kiezen?" Twee of drie tweetallen delen hun idee (optellen, gemiddelde). Het idee "optellen met plus en min" komt zeker: dat laat ik even liggen.
Ik noteer niet wat goed is. Bij klik 3 zie je de uitkomst van één manier: B wint, met 5,1 tegen 6,1. Met het oog was dat niet te zien. Dat is de ontdekking: je hebt een getal nodig.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De gemiddelde afwijking van een model berekenen
- De factor met de kleinste afwijking kiezen
- Uitleggen waarom je op nieuwe metingen toetst

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na de ontdekking: de leerlingen hebben net zelf gemerkt dat het oog niet genoeg is.
Waarom dit ertoe doet: een model is pas bruikbaar als je weet hoe ver je het mag geloven. Dat is het verschil tussen een mooi plaatje en een antwoord.
Elk doel heeft een werkwoord en zegt hoe je het laat zien: dat zijn de criteria.
Doel 1 controleer ik bij CONTROLE 1, 2, 3 en 6, doel 2 bij CONTROLE 4, opdracht 2 en in het exit-ticket, doel 3 bij CONTROLE 5 en in het exit-ticket.
-->

---

# De afwijking: model min meting

Model A, minuut 20.

## 66,7 − 60,0 = <Marker>+6,7</Marker>

Bij plus zit het model te hoog, bij min te laag.

<!--
UITLEG stap 1 en CONTROLE 1 (0:11 tot 0:12). Eén nieuw idee: de afwijking van één meetpunt. Ik wijs terug naar de getallen bij het streepje op de vorige slide.
Ik vraag: "Wat is de afwijking van B in minuut 20?" Antwoord: 54,3 min 60,0 is min 5,7. De klas legt het teken uit.
Wisbordvraag (controle 1, doel 1): "Bij een nieuw meetpunt geeft het model 45 graden en is de meting 48 graden. Wat is de afwijking?" Goed is −3. Wie +3 schrijft, draait model en meting om; wie 3 schrijft, mist de richting.
Het teken zegt de richting. Dat komt zo meteen nog van pas.
-->

---

# Eén getal: de gemiddelde afwijking

Zonder plus of min. Tel op. Deel door het aantal.

## abs(−3) geeft 3

`abs` haalt het teken weg.

<!--
UITLEG stap 2 (0:12 tot 0:14). Eén nieuw idee: de gemiddelde afwijking. Elke afwijking telt als afstand: abs haalt het teken weg.
Waarom geen teken? Ik zeg: "Straks laat ik zien wat er gebeurt als plus en min elkaar opheffen." Dat is meteen CONTROLE 2.
Python: abs(-3) is 3. Dit is nieuw voor de klas; één voorbeeld is genoeg.
-->

---
clicks: 1
---

# Afwijkingen: +3, −3, +3, −3. Past dit model goed?

<Keuze :opties="['Ja, de som is 0', 'Ja, het gemiddelde is 0', 'Nee, het zit steeds 3 ernaast', 'Nee, het model rekent te snel']" :goed="2" />

<!--
CONTROLE 2 (0:14 tot 0:15). Alle wisbordjes gaan tegelijk omhoog. Goed is C: elke afwijking is 3 graden, de gemiddelde afwijking is 3.
Wie A of B kiest, laat plus en min elkaar opheffen. Dan ga ik terug naar slide 7: abs haalt het teken weg.
Wie D kiest, maakt van een afwijking een snelheid. Ik vraag welk getal hij bedoelt.
Heeft minder dan 80% het goed, dan reken ik één voorbeeld op het bord uit met +2 en -2, en bereken ik de gemiddelde afwijking.
-->

---
clicks: 12
---

<script setup>
const code = `model = [72, 58, 48, 41]
meting = [72.0, 60.0, 51.0, 43.5]
totaal = 0
for i in range(4):
    verschil = model[i] - meting[i]
    totaal = totaal + abs(verschil)
print(totaal / 4)`
const stappen = [
  { regel: 1, zeg: 'Wat het model zegt op minuut 10, 20, 30 en 40, afgerond.' },
  { regel: 2, zeg: 'Wat we maten, op dezelfde minuten.' },
  { regel: 3, vars: { totaal: 0 }, zeg: 'Begin met totaal 0.' },
  { regel: 5, vars: { i: 0, verschil: 0.0 }, zeg: 'i is 0: 72 min 72. Geen verschil.' },
  { regel: 6, vars: { totaal: 0.0 }, zeg: 'abs van 0 erbij: totaal blijft 0.' },
  { regel: 5, vars: { i: 1, verschil: -2.0 }, zeg: 'i is 1: 58 min 60 is min 2.' },
  { regel: 6, vars: { totaal: 2.0 }, zeg: 'abs maakt er 2 van. Totaal is 2.' },
  { regel: 5, vars: { i: 2, verschil: -3.0 }, zeg: 'i is 2: 48 min 51 is min 3.' },
  { regel: 6, vars: { totaal: 5.0 }, zeg: 'abs maakt er 3 van. Totaal is 5.' },
  { regel: 5, vars: { i: 3, verschil: -2.5 }, zeg: 'i is 3: 41 min 43,5 is min 2,5.' },
  { regel: 6, vars: { totaal: 7.5 }, zeg: 'abs maakt er 2,5 van. Totaal is 7,5.' },
  { regel: 7, uit: '1.875', zeg: '7,5 gedeeld door 4 punten.' },
]
</script>

# Zo rekent de computer de gemiddelde afwijking

<CodeSpoor :code="code" :stappen="stappen" />

<!--
VOORDOEN, hardop denken (0:15 tot 0:20). Eén klik per denkstap. Ik zeg:
Klik 1 en 2: "Wat het model zegt en wat we maten, op dezelfde minuten. Index 0 hoort bij index 0."
Klik 3: "Ik begin met totaal 0, net als bij het optellen van een lijst."
Klik 4 en 5: "Index 0: 72 min 72 is 0. abs van 0 is 0, het totaal blijft 0."
Klik 6 en 7: "Index 1: 58 min 60 is min 2. abs maakt er 2 van. Totaal 2."
Klik 8 en 9: "Index 2: 48 min 51 is min 3. abs: 3. Totaal 5."
Klik 10 en 11: "Index 3: 41 min 43,5 is min 2,5. abs: 2,5. Totaal 7,5."
Klik 12: "Delen door 4: 1,875. Gemiddeld zit dit model 1,9 graden ernaast."
Vanaf klik 6 zegt de klas het verschil voordat ik klik. Het model is hier afgerond op hele graden, zodat de sommen kloppen op papier. Het is model factor = 0,03.
Bij elke ronde zeg ik dezelfde zin: "Eerst het verschil van dit punt, dan abs, dan erbij."
Ik benoem expliciet: dit is dezelfde lus met een totaal die de leerlingen kennen uit D1.8, en `i` is de index in beide lijsten (D1.14): "model[i] en meting[i] horen bij elkaar". Zie ik bij de voorspelling vanaf klik 6 dat veel leerlingen de index verkeerd lezen, dan leg ik kort uit dat de eerste index 0 is.
-->

---
clicks: 1
---

# Afwijkingen: −2, +1, −1, +4, +2. Gemiddelde afwijking?

<Keuze :opties="['2', '0,8', '10', '4']" :goed="0" />

<!--
CONTROLE 3 (0:20 tot 0:22). Alle wisbordjes gaan tegelijk omhoog. Goed is A: (2 + 1 + 1 + 4 + 2) gedeeld door 5 is 2.
Wie B kiest, rekent met plus en min: 4 gedeeld door 5 is 0,8. Dan ga ik terug naar CONTROLE 2.
Wie C kiest, vergeet te delen door het aantal. Wie D kiest, pakt de grootste afwijking.
Heeft minder dan 80% het goed, dan reken ik de som stap voor stap op het bord uit, met abs per getal.
-->

---
clicks: 5
---

# Probeer factoren: welke past het best?

<Afkoeling :stappen="[
  { punten: 'alle' },
  { punten: 'alle', modellen: [{ k: 0.02, kleur: 'bos' }], afw: true },
  { punten: 'alle', modellen: [{ k: 0.025, kleur: 'bos' }], afw: true },
  { punten: 'alle', modellen: [{ k: 0.03, kleur: 'bos' }], afw: true },
  { punten: 'alle', modellen: [{ k: 0.035, kleur: 'bos' }], afw: true },
  { punten: 'alle', modellen: [{ k: 0.027, kleur: 'zon' }], afw: true },
]" />

<!--
UITLEG stap 3 en CONTROLE 4 (0:22 tot 0:24). Eén nieuw idee: afstellen. Elke klik is één proef met een andere factor; onder de grafiek staat de gemiddelde afwijking.
Vóór klik 2 (factor = 0,025) laat ik de klas voorspellen: "Hoger of lager dan 6,1?" Bij klik 3 (0,030) stel ik dezelfde vraag, nu ten opzichte van 1,7. De afwijking daalt en stijgt weer: het beste zit ertussen.
De klas let op het getal onder de grafiek; een leerling verklaart waarom de afwijking eerst daalt en dan weer stijgt.
Bij klik 5 zie je factor = 0,027, met 0,6 graden afwijking: de lijn gaat bijna door alle punten. Ik zeg: "De factor is een instelling. Je kiest hem zo dat het model bij de metingen past. Dat heet afstellen."
Wisbordvraag (controle 4, doel 2): "Je doet een nieuwe meting met een thermometer. Is dat afstellen, ja of nee?" Goed is nee: dat is meten, afstellen is een instelling in het model kiezen.
-->

---
class: code-compact
---

# De computer probeert alle factoren

```python
beste_factor = 0.01
beste_afwijking = gemiddelde_afwijking(0.01)
for duizendste in range(11, 60):
    factor = duizendste / 1000
    afwijking = gemiddelde_afwijking(factor)
    if afwijking < beste_afwijking:
        beste_factor = factor
        beste_afwijking = afwijking
print(beste_factor, round(beste_afwijking, 2))
```

`0.027 0.57`

De lus probeert 0,011 tot en met 0,059.

<!--
UITLEG stap 3, vervolg (0:24 tot 0:26). Geen nieuw idee, wel een vertaling: de handeling van de vorige slide in een lus. gemiddelde_afwijking(factor) is de functie van het voordoen, nu met de factor als invoer (die staat bij opdracht 5 van het werkblad, dat ik op slide 16 uitdeel).
Ik vraag: "Welke regel onthoudt de beste tot nu toe?" De if. Ik wijs op het patroon: "kleinste zoeken" met een lus en een bijhouder, bekend uit D1.14.
Loopt de les uit, dan sla ik deze slide over en is opdracht 5 op het werkblad huiswerk.
-->

---
clicks: 2
---

# Stel af op de eerste metingen, toets op de rest

<Afkoeling :stappen="[
  { punten: 'afstellen' },
  { punten: 'afstellen', modellen: [{ k: 0.028, kleur: 'bos' }], afw: true, afwDeel: 'afstellen' },
  { punten: 'toets', modellen: [{ k: 0.028, kleur: 'bos' }], afw: true, afwDeel: 'toets' },
]" />

<!--
UITLEG stap 4 (0:26 tot 0:28). Eén nieuw idee: toetsen op nieuwe metingen. Bij klik 0: alleen de eerste zeven punten (tot 30 minuten) tellen mee; de rest bewaren we.
Bij klik 1: afgesteld op die zeven: factor = 0,028, gemiddelde afwijking 0,5. Ik zeg: "Natuurlijk past het: ik heb de factor zo gekozen dat het past."
Bij klik 2: nu tellen alleen de zes metingen die het model nooit heeft gezien. Afwijking 1,3. Iets slechter, nog steeds klein. Dat getal vertrouw je meer.
Ik zeg: "Wie alleen kijkt naar de metingen waarop hij afstelde, test eigenlijk zichzelf."
-->

---
clicks: 1
---

# Wanneer vertrouw je een afgesteld model?

<Keuze :opties="['Als de computer geen foutmelding geeft', 'Als de afwijking klein is op de metingen van het afstellen', 'Als de lijn mooi door alle punten gaat', 'Als de afwijking ook klein is op nieuwe metingen']" :goed="3" />

<!--
CONTROLE 5 (0:28 tot 0:29). Alle wisbordjes gaan tegelijk omhoog. Goed is D.
Wie B of C kiest, vertrouwt op wat het model al kende: dan ga ik terug naar de laatste klik van de vorige slide (0,5 en 1,3).
Wie A kiest, verwart "het draait" met "het klopt": een programma zonder fout kan toch iets verkeerds uitrekenen.
Heeft minder dan 80% het goed, dan speel ik de vorige slide nog eens af en vraag ik welk getal je meer vertrouwt.
-->

---
clicks: 2
---

# Dezelfde factor, nu in een glas

<Afkoeling :stappen="[
  { glas: true, punten: 'alle' },
  { glas: true, punten: 'alle', modellen: [{ k: 0.028, kleur: 'bos' }], afw: true },
  { glas: true, punten: 'alle', modellen: [{ k: 0.028, kleur: 'bos' }, { k: 0.039, kleur: 'zon' }], afw: true },
]" />

<!--
UITLEG stap 4, vervolg (0:29 tot 0:31). Dezelfde thee, nu in een glas (nieuwe metingen). Voordat ik klik, vraag ik: "Past factor = 0,028 ook hier?" De klas schrijft ja of nee op het wisbordje, of steekt de hand op.
De klas let op de richting van de afwijkingen; een leerling verklaart waarom het glas anders is dan de mok.
Bij klik 1: nee, gemiddelde afwijking 6,9 graden. Het model zit steeds te hoog: het glas koelt sneller af.
Bij klik 2: met factor = 0,039 past het weer (0,3). De formule blijft gelden, maar de factor hoort bij de beker en de omstandigheden waar je hem voor bepaalde. Dat is dezelfde les als de vorige slide: nieuwe metingen kunnen een nieuwe situatie zijn.
-->

---
clicks: 1
---

# Samen: welk model past beter, 0,025 of 0,030?

Pak je werkblad, opdracht 1.

| minuut | meting | factor = 0,025 | factor = 0,030 |
| --- | --- | --- | --- |
| 10 | 72,0 | 74,3 | 71,6 |
| 20 | 60,0 | 62,2 | 58,1 |
| 30 | 51,0 | 52,8 | 48,1 |
| 40 | 43,5 | 45,4 | 40,7 |
| 50 | 38,5 | 39,7 | 35,3 |

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Gemiddelde afwijking: 0,025 geeft 1,9. 0,030 geeft 2,2.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:31 tot 0:37). Ik deel nu pas het werkblad uit: het kader legt uit wat de klas eerst zelf moest bedenken. Opdracht 1. Ik doe: afwijking van minuut 10 bij factor = 0,025 (74,3 min 72,0 is +2,3). Wij doen: de rest van factor = 0,025 en het gemiddelde, de klas zegt het mee. Jij doet: factor = 0,030, alleen.
Na het werken schrijft iedereen de gemiddelde afwijking van factor = 0,030 op één decimaal op het wisbordje. Daarna klik ik: 2,2 (11,2 gedeeld door 5). 0,025 geeft 1,9 (9,4 gedeeld door 5).
Wie −2,2 schrijft, rekent met plus en min. Wie 11,2 schrijft, vergat te delen. Heeft minder dan 80% het goed, dan doen we opdracht 1 nog een keer samen, met factor = 0,030 op het bord.
-->

---

# Werk nu zelf verder op het werkblad

- Nu: opdracht 2 en 3, vwo 4a
- Twee minuten alleen. Vast? Hint, buur
- Klaar? Opdracht 4 of 7a
- Thuis: 4 en 5, vwo ook 6

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als controle 5 en 6 goed gingen. Anders maak ik eerst opdracht 1 samen af en kort ik de tijd in.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achter op het blad, dan je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 4 of 7a).
Wie bij controle 5 of 6 een fout antwoord gaf, werkt eerst met mij aan opdracht 2a. Tijdens het rondlopen vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
Havo: opdracht 2 en 3 (samen ongeveer 8 minuten). Vwo: opdracht 2, 3 en 4a (ongeveer 9 minuten). Huiswerk: havo opdracht 4 en 5; vwo de rest van 4, en 5 en 6.
Ik loop eerst langs wie bij controle 3 of 6 twijfelde.
-->

---

# Wat neem je mee uit deze les?

1. Afwijkingen 1, −3, 2, 0. Wat is de gemiddelde afwijking?
2. Factor 0,025, 0,030 en 0,035 geven 1,7, 2,0 en 5,1. Welke factor probeer je nu?
3. Waarom toets je ook op nieuwe metingen?

<!--
EXIT-TICKET (0:46 tot 0:49). Ze schrijven het op een briefje met hun naam en leveren dat bij de deur in. Alleen schrijven.
Vraag 1 (doel 1): 6 gedeeld door 4 is 1,5. Vraag 2 (doel 2): factor = 0,025 geeft 1,7, 0,030 geeft 2,0, 0,035 geeft 5,1. Probeer een waarde tussen 0,025 en 0,030. Goed is ook: "kleiner dan 0,030 maar groter dan 0,020".
Vraag 3 (doel 3): omdat het model al klopt voor de metingen waarmee je afstelde; of omdat de situatie anders kan zijn.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 1 goed, dan begin ik R2.4 met één extra rekenvoorbeeld met plus, min en abs. Heeft minder dan 80% vraag 3 goed, dan laat ik aan het begin van R2.4 de laatste klik van slide 13 nog eens zien. Vooruitblik (0:49 tot 0:50): vandaag kwam er steeds dezelfde uitkomst uit. Volgende les zit er toeval in het model, dus een run geeft elke keer iets anders.
-->
