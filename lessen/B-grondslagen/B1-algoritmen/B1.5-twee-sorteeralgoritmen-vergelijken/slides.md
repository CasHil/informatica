---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B1.5 Twee sorteeralgoritmen vergelijken"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B1 Algoritmen.
layout: cover
---

# Twee sorteeralgoritmen vergelijken

Wie sorteert sneller?

<!--
Les B1.5. Vorige les: sorteren en selection sort (B1.4). Volgende les: merge sort (B1.6).
Klaarleggen: per tweetal een geschudde stapel kaartjes 1 tot en met 8, wisbordjes en stiften, werkblad B1.5 (één per leerling), exit-tickets.
Het bestand sorteertellen.py staat klaar in de digitale leeromgeving (huiswerk).
-->

---
clicks: 1
---

# Rij 5 3 8 1 6. Hoe ziet hij eruit na ronde 1?

Selection sort (sorteren door selectie).

<Keuze :opties="['1 5 3 8 6', '1 3 8 5 6', '3 5 1 6 8', '1 3 5 6 8']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit B1.4. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B: het kleinste getal is 1, dat wisselt met de 5 vooraan.
Wie A kiest, schuift alles op in plaats van te wisselen: "Dat is een andere manier. Daar komen we zo op."
Wie C kiest, ruilt buren. Wie D kiest, doet alles in één keer.
Mondeling, uit D1.2, een traceervraag: a = 3, b = 5, hulp = a, a = b, b = hulp. "Welke waarden hebben a en b nu?" 5 en 3. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie "5 en 5" zegt, vergeet het hulpvakje.
Vervolgvraag: "Hoeveel vergelijkingen had je nodig om zeker te weten dat 1 de kleinste is?" Vier. Ik schrijf op het bord: ronde 1, 4 vergelijkingen.
-->

---

# Houd je rij na elke kaart gesorteerd

- Pak de bovenste kaart van je stapel
- Leg hem meteen op zijn plek
- Je buur zegt hardop wat je doet
- Daarna draaien jullie de rollen om

<!--
ONTDEKKEN (0:04 tot 0:10). Per tweetal een geschudde, dichte stapel van 8 kaartjes.
Drie minuten. Ik loop rond en luister. Nog geen naam noemen.
Vragen die helpen: "Waar begin je te kijken als er een kaart bij komt?" "Moet je de kaarten links nog bekijken als je de plek al weet?"
Klassikaal: "Wat deed je met een nieuwe kaart?" Ik schrijf de woorden van een leerling op het bord.
Dan: "Is dit hetzelfde als in de vorige les?" Nee: daar zocht je het kleinste in de rest. Hier pak je de volgende kaart en zoek je de plek in het deel dat al klaar is.
-->

---
layout: statement
build: words
---

# Pak de volgende kaart en schuif hem naar <Marker>zijn plek</Marker>

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin. Nu krijgt het een naam: insertion sort, in het Nederlands sorteren door invoegen. Beide namen op het bord, net als bij selection sort in B1.4.
Zo sorteren veel mensen de kaarten in hun hand bij een kaartspel.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Insertion sort met de hand uitvoeren
- Vergelijkingen en wissels tellen
- Het beste algoritme kiezen en uitleggen

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na het kaartspel: de leerlingen hebben insertion sort al zelf bedacht. Per doel een werkwoord en hoe je het laat zien: ik kom er bij de controle en het exit-ticket op terug.
Waarom dit ertoe doet: "welk sorteeralgoritme is het snelst?" heeft geen vast antwoord. Het hangt af van wat je sorteert. Wie telt in plaats van gokt, kan dat zelf uitzoeken.
-->

---
clicks: 12
---

# Schuif de kaart tot de buur kleiner is

<InvoegSpoor />

<!--
VOORDOEN, hardop denken (0:12 tot 0:18). Eerst afspreken wat ik tel: "Een vergelijking is twee getallen bekijken en zeggen welke groter is. Een wissel is twee kaarten ruilen van plek."
Elke ronde dezelfde twee zinnen: "Ik pak de volgende kaart." en "Is de buur links groter?" Ja: wissel. Nee: ligt goed, ronde klaar.
Klik 5: "Ik hoef de 3 niet meer te bekijken: links van de 5 is alles nog kleiner."
Mijn zinnen per klik:
1: "Eén kaart alleen is altijd gesorteerd. Het gesorteerde deel is de 5."
2 en 3: "Ronde 1: ik pak de 3. Is 5 groter dan 3? Ja: wissel. Eén vergelijking, één wissel."
4: "Ronde 2: de 8. Is 5 groter? Nee, de 8 ligt goed."
6 tot en met 9: "Ronde 3: de 1. 8 groter? Wissel. 5 groter? Wissel. 3 groter? Wissel. Drie vergelijkingen, drie wissels."
10 tot en met 12: "Ronde 4: de 6. 8 groter? Wissel. 5 groter? Nee. Samen zeven vergelijkingen en vijf wissels."
Vanaf klik 6 zegt de klas "wissel" of "ligt goed" voordat ik klik. Waarop de klas let: de buur links van de kaart die schuift. Na klik 12 verklaart een leerling waarom de 3 bij klik 5 niet meer bekeken hoeft te worden.
Klik 12: zeven vergelijkingen, vijf wissels. Selection sort deed op deze rij 10 vergelijkingen en 3 wissels (op het bord). "Is dat altijd zo? Dat zoeken we uit."
Schrijf erbij: "selection sort: 4 + 3 + 2 + 1 = 10 vergelijkingen, 3 wissels".
-->

---
clicks: 1
---

# Rij 6 3 8 2 5 4. Hoe ziet hij eruit na ronde 3?

Insertion sort.

<Keuze :opties="['3 6 8 2 5 4', '2 3 8 6 5 4', '2 3 6 8 5 4', '2 3 4 5 6 8']" :goed="2" />

<!--
CONTROLE 1, 1b en 1c (0:18 tot 0:20), doel 1. Wisbordjes, tegelijk omhoog. Daarna klik ik.
Goed is C. Ronde 1: 3 6 8 2 5 4. Ronde 2: de 8 ligt goed. Ronde 3: de 2 schuift helemaal naar voren.
Wie A kiest, telt de rondes verkeerd: ronde 1 pakt de tweede kaart.
Wie B kiest, doet selection sort: "Pak je het kleinste, of de volgende?"
Wie D kiest, sorteert alles in één keer.
CONTROLE 1b (wisbordje): "Is 4 groter dan 7? Het antwoord is nee. Telt dat toch als één vergelijking? Ja of nee." Goed: ja, elke keer dat je twee getallen bekijkt, telt als vergelijking.
CONTROLE 1c (wisbordje): "Een kaart ligt al goed en blijft liggen. Telt dat als een wissel? Ja of nee." Goed: nee, een wissel is alleen als twee kaarten echt van plek ruilen.
Heeft minder dan 80% het goed, dan doen we ronde 1 tot en met 3 samen met kaartjes vooraan in de klas.
-->

---
clicks: 7
---

# De rij is al gesorteerd. Wie is eerder klaar?

<Wedstrijd :rij="[1, 2, 3, 4, 5, 6, 7, 8]" />

<!--
UITLEG stap 2 (0:20 tot 0:24). De klas voorspelt eerst met handen omhoog: wie is eerder klaar, of doen ze evenveel? Eén klik is één ronde voor allebei.
Waarop de klas let: de twee tellers. Na klik 7 verklaart een leerling in eigen woorden waarom selection sort 28 doet.
Klik 1: "Selection sort weet niet dat de 1 al vooraan staat. Hij moet alle zeven anderen bekijken. Insertion sort pakt de 2, vraagt één keer: is 1 groter? Nee. Klaar."
Klik 2 tot en met 7: de klas voorspelt de tellers. Eindstand 28 en 0 tegen 7 en 0.
Slotzin: "Selection sort merkt niet dat de rij al klaar is. Hij doet altijd hetzelfde zoekwerk." Dat is het antwoord op opdracht 2c van B1.4.
Nul wissels: een kaart die al goed ligt, wisselen we niet met zichzelf, net als in B1.4.
-->

---
clicks: 7
---

# En als de rij precies omgekeerd staat?

<Wedstrijd :rij="[8, 7, 6, 5, 4, 3, 2, 1]" />

<!--
UITLEG stap 2 (0:24 tot 0:27). De klas voorspelt weer eerst. Dit gaat sneller dan de vorige slide.
Waarop de klas let: de twee tellers, vooral het aantal wissels van insertion sort.
Klik 1: insertion sort schuift de 7 helemaal naar voren.
Klik 4: "Bij selection sort staat na vier rondes alles al goed, maar hij blijft zoeken."
Eindstand: selection sort 28 en 4, insertion sort 28 en 28.
Slotzin: "Nu is insertion sort niet sneller. En hij wisselt veel vaker: elke kaart moet langs alle anderen."
Loopt de les uit, dan doe ik klik 1 tot en met 3, zeg ik "en zo gaat het door" en noem ik de eindstand.
-->

---
clicks: 1
---

# Selection sort op 6 gesorteerde getallen: hoeveel vergelijkingen?

<Keuze :opties="['15', '5', '0', '36']" :goed="0" />

<!--
CONTROLE 2 (0:27 tot 0:29), doel 2. Wisbordjes, tegelijk omhoog.
Goed is A: 5 + 4 + 3 + 2 + 1 = 15. Selection sort zoekt elke ronde de hele rest af, ook als de rij al klaar is.
Wie B kiest, geeft het antwoord van insertion sort. Wie C kiest, denkt dat het algoritme ziet dat de rij klaar is. Wie D kiest, rekent 6 × 6.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 8 en schrijf ik 5 + 4 + 3 + 2 + 1 op het bord uit.
-->

---
clicks: 1
---

# De invoer bepaalt hoeveel werk insertion sort heeft

| 8 getallen | selection sort | insertion sort |
| --- | --- | --- |
| gesorteerd | 28 vergelijkingen, 0 wissels | 7 vergelijkingen, 0 wissels |
| omgekeerd | 28 vergelijkingen, 4 wissels | 28 vergelijkingen, 28 wissels |
| 5 2 7 1 8 3 6 4 | <span v-click>28 vergelijkingen, 5 wissels</span> | <span v-click="1">18 vergelijkingen, 13 wissels</span> |

<p v-click="1" class="les-bijschrift">Voor insertion sort is gesorteerd het beste geval en omgekeerd het ergste geval.</p>

<!--
UITLEG stap 3 (0:29 tot 0:32). Voordat ik klik, vraag ik: "Wat doet selection sort op de derde rij?" De klas zegt: 28. Dan klik ik.
Ophalen uit B1.2: "Bij lineair zoeken had je een beste en een ergste geval. Wat was dat?" Dan: "Bij sorteren werkt het net zo. Het beste geval is de rij met het minste werk. Voor insertion sort is dat een gesorteerde rij."
"Het ergste geval is de rij met het meeste werk. Voor insertion sort is dat een omgekeerde rij."
"Bij selection sort zijn beste en ergste geval voor vergelijkingen gelijk: altijd 28."
-->

---
clicks: 1
---

# 1000 gesorteerde namen en één nieuwe. Welk algoritme is het snelst?

De nieuwe naam komt achteraan.

<Keuze :opties="['selection sort', 'insertion sort', 'even snel', 'hangt af van de naam']" :goed="1" />

<!--
CONTROLE 3 en 3b (0:32 tot 0:34), doel 3. Wisbordjes, tegelijk omhoog.
Goed is B. Insertion sort: alle oude namen liggen meteen goed, één vergelijking per ronde. Alleen de nieuwe naam schuift een stuk. Samen hoogstens 1999. Selection sort: meer dan 500 000.
Wie A kiest, onthoudt dat selection sort weinig wissels doet, maar hier is het zoeken het werk.
Wie C kiest, denkt dat het werk alleen van de lengte afhangt: terug naar de tabel.
Wie D kiest, heeft half gelijk: hoe ver de naam schuift, hangt van de naam af. Maar in deze situatie is insertion sort voor elke naam sneller.
CONTROLE 3b (wisbordje): "Voor insertion sort staat een rij door elkaar. Is dat het ergste geval? Ja of nee." Goed: nee, de omgekeerde rij is het ergste geval (28 vergelijkingen tegen 18).
-->

---
clicks: 1
---

# Samen: insertion sort op het werkblad

Opdracht 1. Schrijf na elke ronde de rij op en tel mee.

<p class="rij-groot">4  7  2  9  5  1</p>

<style>
.slidev-layout p.rij-groot { font-size: 40px; font-weight: 700; word-spacing: 0.5em; margin: 18px 0; }
</style>

<div v-click>

Hoeveel vergelijkingen en wissels in totaal? Schrijf allebei op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:34 tot 0:39), doel 1 en 2. Ronde 1 doe ik voor op het bord: "Ik pak de 7. Is 4 groter? Nee: ligt goed. Eén vergelijking, nul wissels."
Ronde 2 en 3 in tweetallen, ronde 4 en 5 alleen. Daarna klikken: totaal op het wisbordje.
Goed: 12 vergelijkingen, 9 wissels.
Wie 11 heeft, is een vergelijking vergeten waarop het antwoord "nee" was. Ook "nee" is een vergelijking.
8 wissels: een wissel vergeten. 10 wissels: een "nee" als wissel geteld.
Klaar? "Zet deze zes getallen zo neer dat insertion sort precies 9 vergelijkingen doet." Bijvoorbeeld 1 2 5 9 7 4.
Heeft minder dan 80% het goed, dan doen we ronde 4 en 5 samen op het bord.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2, dan opdracht 3
- Vwo: opdracht 3a, 3b, dan 4a–4c
- Eerste twee minuten: geen hulp
- Vast? Hint, dan buur, dan ik

Kaartjes mogen op tafel. Klaar? Maak opdracht 6.

Thuis: 5 en wat niet af is.

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:39 tot 0:47). Ik begin pas als controle 3 en 4 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; wat niet af is, doe je thuis) en klaar (opdracht 6).
Wie bij controle 3 of 4 een fout had, werkt eerst met mij aan de makkelijkste opdracht van de route.
Ik loop eerst langs wie bij controle 1 of 4 twijfelde.
Huiswerk havo en vwo: opdracht 5 (ongeveer 15 minuten) en wat niet af is. Opdracht 6 is extra.
-->

---

# Laat zien wat je nu kunt

1. Voer insertion sort uit op 4 1 3 2. Schrijf de rij na elke ronde.
2. Hoeveel vergelijkingen en wissels deed je?
3. Een rij van 1000 is al gesorteerd. Welk algoritme is sneller? Waarom?

<!--
EXIT-TICKET (0:47 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 4 3 2, dan 1 3 4 2, dan 1 2 3 4. Zes vergelijkingen, vier wissels. Insertion sort: elke kaart ligt meteen goed (999 tegen 499 500).
Na de les noteer ik per antwoord het percentage. Wie "even snel" schrijft, heeft doel 3 nog niet. Is minder dan 80% goed bij vraag 3, dan stel ik aan het begin van B1.6 een extra mondelinge vraag: "En als de rij al gesorteerd is?"
-->

---
layout: end
---

# Kan het met veel minder?

Volgende les: de rij in stukken knippen

<!--
AFSLUITING (0:49). Vooruitblik op B1.6. Op een omgekeerde rij doen allebei 28 vergelijkingen. Kan het met veel minder? Neem je kaartjes de volgende les weer mee, of lever ze in bij mij.
-->
