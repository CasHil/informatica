---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "M2.5 Eindopdracht besturing 2: programmeren en testen"
info: Informatica havo/vwo, keuzethema M Physical computing, subdomein M2 Besturen.
layout: cover
---

# Eindopdracht besturing 2

Je programma draait. Maar doet het ook wat moet?

<!--
Les M2.5, de tweede van drie practicumlessen. Vorige les: eisen, model en opstelling (M2.4). Volgende les: afronden en laten zien (M2.6).
Klaarleggen: werkblad M2.5 (één per leerling) en het werkblad van M2.4 (ze hebben het bij zich), wisbordjes en stiften, briefjes voor het exit-ticket, mijn lijst voor de regelvragen.
Eén computer met Python 3.11 of nieuwer per tweetal. In de map van elk tweetal: sim_microbit.py en scenarios.py uit M2.4 en het sjabloon van hun proces uit deze les.
-->

---
clicks: 1
---

# De sensor geeft 430. Hoeveel graden?

```python
graden = pin0.read_analog() / 20
```

<Keuze :opties="['21,5', '8600', '430', '20']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit M2.4: ijken. De sensor geeft een getal, de ijkfactor maakt er graden van.
Iedereen schrijft een letter op het wisbordje. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is A: 430 gedeeld door 20 is 21,5.
Wie B kiest, vermenigvuldigt in plaats van deelt. Wie C kiest, vergeet de omrekening. Wie D neemt de ijkfactor zelf.
Tweede vraag mondeling, uit D1.6: "Drie losse if's onder elkaar en meer dan één voorwaarde is waar: hoeveel blokken draaien er? En bij if, elif, else?" Meer dan één; bij een keten hoogstens één. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Brug: "In jullie programma staat zo'n regel bovenaan de lus. Vandaag komt de rest."
-->

---
clicks: 8
---

# Wat doet de verwarming bij 20,2 graden?

<Geheugen />

<!--
ONTDEKKEN (0:03 tot 0:09). Bedien deze slide in het venster dat de klas ziet. De klas voorspelt eerst, dan klik ik.
De klas kent het diagram van de kamer uit M2.4: aan onder 19,5 graden, uit boven 20,5. Zeven metingen na elkaar. Links een besturing die alleen naar de meting kijkt (aan onder 20), rechts een besturing die het diagram volgt.
Klik 1 en 2: meting 19,4 en 19,8. Links: aan, aan. Rechts: aan, aan. Geen verschil.
Voor klik 3 vraag ik: "Meting 3 is 20,2. Staat de verwarming aan of uit? Schrijf 'aan' of 'uit' op je wisbordje." Links is het uit (20,2 is niet onder 20). Rechts blijft hij aan: hij is pas uit boven 20,5. Dan klik ik (klik 3) en laat ik zien dat de twee kolommen nu verschillen: dat is al een eerste verrassing.
Klik 4 tot en met 7: 20,6 (uit), 20,2 (uit, rechts nog steeds uit), 19,8 (links aan, rechts nog uit) en 19,4 (aan). Voor klik 6 vraag ik opnieuw: "19,8: aan of uit?" Eerder was het aan, nu uit.
Klik 8: de rijen met een verschil zijn blauw. "Dezelfde meting, twee antwoorden. Wat weet de besturing rechts wat die links niet weet?" Antwoord: wat er in de vorige metingen gebeurde.
Ik zeg waarop de klas let: de blauwe rijen. Een leerling verklaart in eigen woorden waarom dezelfde meting twee antwoorden geeft.
Verbinding: het geheugen rechts is de toestand uit het diagram van M2.4.
Ik vraag door: "Wat heeft jullie diagram dat dit mogelijk maakt?" Toestanden.
-->

---
layout: statement
---

# Een toestand is het <Marker>geheugen</Marker> van de besturing

<!--
ONTDEKKEN (0:09). De naam voor wat ze net zagen. Een variabele die onthoudt in welke toestand het systeem zit. Zonder die variabele kan een programma niet reageren op wat er daarvoor gebeurde.
In het diagram: de bolletjes zijn waarden van die variabele, de pijlen zijn de if's die hem veranderen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Je toestandsdiagram omzetten naar een programma
- Je besturing testen met een verwachting vooraf
- Een fout inperken, één verandering per keer

</Stagger>

<!--
DOELEN (0:09 tot 0:10). De doelen komen na de ontdekking.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria voor de controlemomenten en het exit-ticket. Doel 1 laat je zien met tabel 1b en een draaiend programma, doel 2 met zes tests met verwachting vooraf, doel 3 met wat je veranderde en wat het getal deed.
Waarom dit ertoe doet: een besturing die vaak schakelt of te laat reageert is slecht, ook als hij "werkt". Met een toets zie je in een getal wat er niet klopt. En wie bij een fout maar iets gaat veranderen, weet daarna niet welk stuk de fout was.
-->

---

# Les 2: programmeren en testen

<Practicumroute :nu="2" />

<!--
DE ROUTE (0:10 tot 0:11). Vandaag mijlpaal 3 en 4. Mijlpaal 3: de besturing draait en haalt de eisen van de oefenronde. Een buurtweetal tekent af. Mijlpaal 4: de proefronde is getest, de tabel is ingevuld, en ik stel elk tweetal één vraag over een regel. De ander krijgt zijn vraag in de volgende les. Als mijlpaal 4 vandaag niet af komt, doen we hem aan het begin van M2.6.
Mijlpaal 2 uit M2.4 die nog openstaat: ik kom langs terwijl jullie het geraamte invullen.
-->

---
clicks: 13
---

# Van diagram naar programma

<script setup>
const code = `toestand = "dicht"
while True:
    deur = pin0.read_digital()
    if deur == 0:
        toestand = "dicht"
    elif toestand == "dicht":
        toestand = "open"
        start = running_time()
    elif running_time() - start >= 3000:
        toestand = "alarm"
    pin1.write_digital(int(toestand == "alarm"))
    sleep(500)`
const stappen = [
  { regel: 1, vars: { toestand: '"dicht"' }, zeg: 'Het geheugen begint in de beginstand van het diagram.' },
  { regel: 3, vars: { deur: 1 }, zeg: 'Een ronde: de sensor zegt dat de deur open is.' },
  { regel: 6, zeg: 'De deur is open en de toestand is dicht: de pijl van dicht naar open.' },
  { regel: 7, vars: { toestand: '"open"' }, zeg: 'De toestand verandert.' },
  { regel: 8, vars: { start: 500 }, zeg: 'Ik onthoud wanneer de deur openging, met de klok.' },
  { regel: 11, uit: 'pin1 = 0', zeg: 'Actie van de toestand open: het alarm blijft uit.' },
  { regel: 3, vars: { deur: 1 }, zeg: 'Na enkele rondes, op 3500 ms. De deur is nog open.' },
  { regel: 9, zeg: '3500 min 500 is 3000. Dat is genoeg: de pijl van open naar alarm.' },
  { regel: 10, vars: { toestand: '"alarm"' }, zeg: 'De toestand wordt alarm.' },
  { regel: 11, uit: 'pin1 = 1', zeg: 'Actie van de toestand alarm: de zoemer aan.' },
  { regel: 3, vars: { deur: 0 }, zeg: 'Later: de deur gaat dicht.' },
  { regel: 5, vars: { toestand: '"dicht"' }, zeg: 'De deur is dicht: terug naar dicht, vanuit elke toestand.' },
  { regel: 11, uit: 'pin1 = 0', zeg: 'Actie van de toestand dicht: het alarm uit.' },
]
</script>

<CodeSpoor :code="code" :stappen="stappen" />

<!--
VOORDOEN, hardop denken (0:11 tot 0:17). Het diagram van de koelkastdeur uit M2.4 (dicht, open, alarm). Eén klik per denkstap. Ik zeg: "Elke bol uit het diagram is een waarde van de variabele toestand. Elke pijl is een if of elif met de voorwaarde van de pijl. De actie van de toestand staat onderaan, voor de sleep." Ik test met 3000 ms in plaats van 60000, zodat ik geen minuut hoef te wachten; in een echt programma zet je zo'n getal in een constante bovenaan.
Klik 1: "Het geheugen begint in dicht."
Klik 2: "Eerste ronde: de sensor zegt open."
Klik 3 en 4: "Eerst: is de deur dicht? Nee. Dan: toestand dicht én deur open. Dat is de pijl van dicht naar open. De toestand wordt open."
Klik 5: "Ik onthoud het moment van openen met running_time, uit M2.3."
Klik 6: "Actie van open: het alarm blijft uit."
Klik 7 tot 9: "Een paar rondes later, op 3500 ms. De deur is nog open. 3500 min 500 is 3000: genoeg. Naar alarm."
Klik 10: "Actie van alarm: de zoemer aan."
Klik 11 tot 13: "De deur gaat dicht (klik 11). De eerste voorwaarde: de deur is dicht, dus de toestand wordt dicht, vanuit elke toestand (klik 12). Dan de actie: het alarm uit (klik 13)."
Ik wijs steeds terug naar de pijl in het diagram. Voor elke klik laat ik ze de volgende stap voorspellen. Dat is de verbinding van deze les: elke bol en pijl uit het diagram van M2.4 is hier een waarde van toestand en een if of elif.
Ik loop de code regel voor regel na en noem de waarden hardop. Haakt iemand af, dan ga ik terug naar de pijl in het diagram en vraag ik welke pijl bij deze regel hoort.
Let op: regel 3 en regel 11 gelden in elke ronde; de rondes ertussen sla ik over. Dat zeg ik erbij.
-->

---
clicks: 1
---

# Wat is de toestand na deze ronde?

Het alarm gaat na 3000 ms. De toestand is open, start is 500 en de tijd is 3000. De deur is open.

<Keuze :opties="['dicht', 'alarm', 'open', 'fout']" :goed="2" />

<!--
CONTROLE 1 (0:17 tot 0:19). De klas houdt de wisbordjes tegelijk omhoog. Goed is C: 3000 min 500 is 2500, minder dan 3000. De eerste voorwaarde (deur dicht) geldt niet, de tweede (toestand dicht) ook niet, de derde (3000 ms voorbij) nog niet. De toestand blijft open.
Wie B kiest, vergelijkt 3000 met 3000 zonder start af te trekken. Wie A kiest, leest "if deur == 0" verkeerd. Wie D kiest, verwart deze besturing met die van de kamer.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 7, klik 7 en 8, en doe ik deze ronde op het bord.
CONTROLE 2 (mondeling op wisbordjes, doel 1): "De thermometer meet 19,8 graden. Is 19,8 de toestand van de besturing, ja of nee?" Goed: nee. 19,8 is de meting van de sensor; de toestand is wat de besturing onthoudt, zoals aan of uit.
-->

---
clicks: 4
---

# Test het gewone, de rand en de storing

<Voorspel :rijen="[
  { code: 'deur 1 s open', uit: 'stil', bij: 'gewoon geval: geen alarm' },
  { code: 'deur 5 s open', uit: 'alarm', bij: 'gewoon geval: alarm na 3 s' },
  { code: 'precies 3 s open', uit: 'alarm', bij: 'randgeval: alarm op 3,5 s' },
  { code: 'kabel los: sensor 0', uit: 'stil', bij: 'ongeldig: lijkt op een dichte deur' },
]" :breed="360" />

<!--
UITLEG stap 2 (0:19 tot 0:22). Eén idee: elke eis krijgt een gewoon geval, een randgeval en een ongeldig geval (de storing), met de uitkomst die je verwacht vóór je uitvoert. Het zijn dezelfde namen als bij D2.3 (testen): gewoon geval, randgeval, ongeldig.
Per rij voorspelt de klas eerst: "Wat verwachten jullie?" Dan klik ik. Ik zeg waarop de klas let: de soort van de test en de verwachting vóór de uitkomst. Een leerling verklaart waarom een rij bij die soort hoort.
Rij 3: precies op de grens. De deur gaat open op 500 ms, de eerste ronde na 3000 ms is 3500: dan geldt >=. Een randgeval vindt een fout in > tegenover >=.
Rij 4: een storing, de kabel zit los. De deursensor geeft dan 0, net als bij een dichte deur, dus het alarm blijft stil. Bij de kamer geeft de sensor dan ook 0, en dat is een onmogelijke temperatuur. Wat het programma dan doet is een ontwerpkeuze, en die staat in het model (toestand fout).
Elke eis uit M2.4 krijgt zo'n rij in de testtabel van het werkblad. De verwachting schrijven jullie op vóór het uitvoeren.
-->

---
clicks: 1
---

# Welke test is een randgeval?

De pomp mag hoogstens 12 s aan.

<Keuze :opties="['4 s aan', 'precies 12 s aan', 'de kabel van de sensor zit los', '30 s aan']" :goed="1" />

<!--
CONTROLE 3 (0:22 tot 0:23). De klas houdt de wisbordjes tegelijk omhoog. Goed is B: precies op de grens.
Wie A of D kiest, noemt een geval dat niet op de grens zit. Wie C kiest, noemt een ongeldig geval: een storing.
Vervolgvraag: "Wat is het randgeval voor jullie proces?" Kamer: ronde 5000 of 6000 (K1 valt dan); plantenbak: ronde 6000 (pompbeurt van 12 s); slagboom: ronde 1500 of 2000 (deadline).
Heeft minder dan 80% het goed, dan vraag ik bij elke optie: "Waar zit dit tegenover de grens?"
-->

---
clicks: 2
---

# Verander één ding tegelijk

<Vangnet kop="Toets" :standen="[
  { code: '1|ONDER = 20\n2|BOVEN = 20\n3|RONDE = 1000', tests: [{ t: 'K1 tijd buiten de marge', s: 'goed' }, { t: 'K2 omschakelingen, hoogstens 40', s: 'fout', kreeg: '115' }], zeg: 'K2 is fout: 115 keer schakelen, hoogstens 40.' },
  { code: '1|ONDER = 20\n2|BOVEN = «20.5»\n3|RONDE = 1000', tests: [{ t: 'K1 tijd buiten de marge', s: 'goed' }, { t: 'K2 omschakelingen, hoogstens 40', s: 'fout', kreeg: '57' }], zeg: 'Eén ding veranderd: 115 wordt 57. Beter, nog niet goed.' },
  { code: '1|ONDER = «19.5»\n2|BOVEN = 20.5\n3|RONDE = 1000', tests: [{ t: 'K1 tijd buiten de marge', s: 'goed' }, { t: 'K2 omschakelingen, hoogstens 40', s: 'goed' }], zeg: 'Nog één ding: 57 wordt 21. Nu zie je dat allebei hielpen.' },
]" />

<!--
UITLEG stap 3 (0:23 tot 0:26). Eén idee: bij een fout in de toets verander je één ding en draai je opnieuw. Dan zie je in het getal wat het veranderde.
Stand 0: de toets zegt FOUT bij K2: 115 keer schakelen (het rapport staat onder de samenvatting). Waar zit het zoekgebied? In de twee getallen die bepalen wanneer de verwarming wisselt: ONDER en BOVEN. Dat is inperken (D2.2).
Voor klik 1 zeg ik: "Ik verander alleen BOVEN naar 20,5. Wat verwachten jullie? Beter of slechter?" Klik: 57. Beter. Ik zeg waarop de klas let: het getal bij K2. Een leerling verklaart waarom één verandering tegelijk laat zien wat die deed.
Voor klik 2 zeg ik: "Nu ook ONDER." Klik: 21. Goed.
Na controle 4 zeg ik: "BOVEN bespaarde 58 keer schakelen en ONDER de rest. Dat weet ik alleen omdat ik ze los veranderde."
De getallen komen uit scenarios.py, scenario 0 van de kamer.
-->

---
clicks: 1
---

# De toets zegt fout en je past twee dingen tegelijk aan

Wat is het probleem?

<Keuze :opties="['Het gaat sneller', 'De toets rekent anders', 'De simulatie vertraagt', 'Je weet niet welke aanpassing hielp']" :goed="3" />

<!--
CONTROLE 4 (0:26 tot 0:27). De klas houdt de wisbordjes tegelijk omhoog. Goed is D.
Wie A kiest, ziet snelheid als winst. Wie B of C kiest, zoekt de fout buiten de eigen aanpassing.
Heeft minder dan 80% het goed, dan laat ik slide 11 nog een keer zien en vraag ik wat ze bij klik 2 hadden gemist als ze beide tegelijk veranderd hadden.
-->

---

# Programmeer en test nu zelf

- Maak in je tweetal stap 1, 2 en 3.
- Thuis maak je af. Vwo ook stap 4.
- Eerst twee minuten zelf. Daarna een hint.
- Klaar? Vul je logboek in.

<Timer :minuten="19" />

<!--
PRACTICUM (0:27 tot 0:46). Begin pas als controle 3 en 4 goed gingen. Zo niet, dan doe ik eerst één voorbeeld klassikaal.
Ik zeg de zes punten: wat (stap 1, 2 en 3 met het eigen sjabloon), hoe (in het tweetal, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achteraan het werkblad, dan het buurtweetal, dan ik), het werk (mijlpaal 3 door het buurtweetal, mijlpaal 4 door mij, de rest is huiswerk) en klaar (het logboek; vwo doet ook stap 4, de ronde onderzoeken).
Ik loop rond met vragen over de aanpak: "Van welke toestand vertrekt deze pijl, en wat moet de sensor dan zien?" en "Hoe controleer je dat?".
Mijlpaal 3 tekent een buurtweetal af; mijlpaal 4 teken ik af (ik teken af terwijl ik rondloop, vanaf 0:35, met één regelvraag per tweetal over een regel die de ander typte; de andere leerling krijgt zijn vraag in M2.6; zie lesplan).
Tijdcontrole: om 0:34 heeft elk tweetal het sjabloon ingevuld en draait scenario 0; om 0:40 begint elk tweetal aan de testtabel; om 0:44 zeg ik: "Leg je pen neer. Schrijf in je logboek wat af is en wat je thuis doet."
-->

---

# Wat neem je mee uit deze les?

1. Welke regel code hoort bij een pijl uit jullie diagram?
2. Schrijf één test op. Wat verwachtte je, wat kwam eruit?
3. Wat veranderde je, en wat deed dat met de toets?
4. Wat is nog onduidelijk?

<!--
EXIT-TICKET (0:46 tot 0:50). De klas schrijft de antwoorden alleen op een briefje met naam erop, ook als ze in een tweetal werkt, en levert het in bij de deur.
Antwoorden. 1: een if of elif met de voorwaarde van de pijl en een toestand die verandert (doel 1). 2: een test met een eigen verwachting vóór uitvoeren, soort erbij (doel 2). 3: één verandering en het effect op een getal van de toets (doel 3).
Na de les leg ik de briefjes per tweetal naast elkaar en noteer ik per vraag het percentage goed en fout. Schrijven twee partners een andere regel op of kunnen ze geen pijl aanwijzen, dan loop ik in het eerste blok van M2.6 eerst langs dat tweetal.
-->

---
layout: end
---

# Volgende les: de toets en de demo

Je maakt de eindopdracht af

<!--
AFSLUITING (0:49). Vooruitblik op M2.6. In de volgende les draait jullie besturing op een andere dag en met een storing (de toets). Daarna verbeteren jullie wat fout is en laten jullie het zien. Neem het werkblad, het programma en de testtabel mee.
-->
