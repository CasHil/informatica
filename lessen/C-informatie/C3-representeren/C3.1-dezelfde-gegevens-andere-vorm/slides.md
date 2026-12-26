---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C3.1 Dezelfde gegevens op verschillende manieren opschrijven"
info: Informatica havo/vwo, domein C Informatie, subdomein C3 Representeren.
layout: cover
---

# Dezelfde gegevens op verschillende manieren opschrijven

Dezelfde gegevens, andere vorm. Maakt dat uit?

<!--
Les C3.1. Vorige les: C2.1 Gegevens herkennen in een situatie. Volgende les: C3.2 De beste vorm voor je gegevens kiezen.
Klaarleggen: wisbordjes en stiften, werkblad C3.1 (één per leerling, opdracht 1 staat bovenaan), exit-tickets.
Een computer is bij de les niet nodig. Voor wie wil proberen: Python met een leeg Python-bestand.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
fiets = {"nummer": 14, "band": "lek"}
print(fiets["band"])
```

<Keuze :opties="['14', 'band', 'lek', 'KeyError']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit D1.16 en C2.1: de kaart van een ding, als dictionary.
Dit is de kaart van fiets 14 uit C2.1. Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Wie B kiest, print de sleutel in plaats van de waarde. Wie A kiest, pakt de verkeerde waarde. Wie D kiest, denkt dat "band" geen sleutel is: wijs de aanhalingstekens aan.
Dan: "Elke kaart van vorige les is zo'n dictionary. Vandaag: zijn er andere manieren om dezelfde gegevens op te schrijven?"
Tweede vraag mondeling, uit C1.1 (een eerdere unit): "In C1.1 stond de zin: de app slaat elke rit op. Welk van de vier doelen is dat?" Bewaren. Naamstokje, minstens drie seconden wachten, een tweede leerling herhaalt het in eigen woorden. Zeg erbij: vandaag gaat het om hoe je dat bewaart, in welke vorm.
-->

---

# Zo is unit C3 opgebouwd

- Les 1: wat een vorm bewaart
- Les 2: welke vorm past, en waarom
- Steeds: dezelfde gegevens, andere vorm

<!--
OVERZICHT (binnen de vier minuten van het begin, een halve minuut). Unit C3 heeft twee lessen.
Les 1 (vandaag): wat een vorm wel en niet bewaart. Les 2 (C3.2): welke vorm je kiest, en waarom.
Zeg: "Vandaag zie je wat een vorm kost. Volgende les kies je er een."
-->

---
clicks: 3
---

# Vier vormen, vier leerlingen. Doe opdracht 1a.

<VormenKaart />

<!--
ONTDEKKEN (0:04 tot 0:11). De vier vormen staan ook op het werkblad (opdracht 1). Het zijn bekende vormen uit D1.13 tot en met D1.18.
Stap A (4 minuten, tweetallen): bij elke vraag en elke vorm schrijf je ja of nee: staat het antwoord erin? Vragen: 1. Welke klas heeft Daan? 2. Welk cijfer heeft Noor? 3. Wie zit in 4A?
Stap B (3 minuten): klikken. Klik 1: de klassen. Sommige vormen hebben ze niet, die krijgen een label. Klik 2: alles van Noor. Klik 3: de cijfers.
Ik vraag eerst wat de tweetallen hebben: dat is hun voorspelling.
De klas let op: bij welke vormen krijgt de klas een label, en klopt dat met wat zij opschreven? Een leerling verklaart: in die vorm is er geen plek voor de klas.
Verwachte uitkomst: vraag 2 kan in alle vier, vraag 1 en 3 alleen in vorm 3 en 4.
Klaar? "Je haalt Noor weg uit namen, maar vergeet cijfers. Wat gaat er mis bij vorm 1? Kan dat ook bij vorm 3?"
Zeg niets over "representatie" of welke vorm beter is. Vragen die helpen: "Wat gebeurt er met de klas in vorm 1?"
-->

---
layout: statement
build: words
---

# Niet elke vorm <Marker>bewaart alles</Marker>

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking in één zin: dezelfde gegevens, maar sommige vormen laten iets weg.
Een leerling zegt in eigen woorden welke twee vormen de klas missen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Gegevens in twee vormen opschrijven
- Zeggen wat een vorm niet bewaart
- Voorspellen wat er na de lus staat

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Na de ontdekking: de klas heeft net zelf gezien dat vormen verschillen.
Waarom dit ertoe doet: elke keer dat je gegevens opslaat, kies je een vorm. Je kiest daarmee ook wat je kwijtraakt en wat je makkelijk kunt vragen. Vorige les zochten we de gegevens, nu schrijven we ze op. De volgende les vergelijken we de vormen.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria.
Elk doel komt terug in een controle en in het exit-ticket.
-->

---
clicks: 4
---

# Een representatie is een vorm waarin gegevens zijn vastgelegd

<Stagger :at="1">

- Twee lijsten
- Een dictionary
- Een lijst van dictionaries
- Een tekstbestand

</Stagger>

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: het woord representatie.
Hardop: "Wat jullie net deden: dezelfde vier leerlingen in vier vormen. Elke vorm is een representatie van dezelfde situatie. Een lijst is een representatie, een dictionary, een lijst van dictionaries, en ook een tekstbestand."
Zeg: "De gegevens veranderen niet. De vorm wel. En met de vorm veranderen twee dingen: wat erin past, en wat je er makkelijk uit haalt."
CONTROLE 1 op het wisbordje: "Is {"Sam": 7.5} een kaart van Sam, ja of nee?" (Nee: een kaart zet elk gegeven van één ding bij een eigen sleutel.) Wie ja schrijft, vraag ik: "Welke sleutels staan er in {"Sam": 7.5}?"
Niet in deze les: welke vorm sneller of mooier is. Dat doen we volgende les. Vandaag gaat het om wat een vorm bewaart.
-->

---
clicks: 1
---

# Je bewaart liedjes als {"Zomer": 3.2, "Regen": 2.8}

Een liedje heeft titel, artiest en duur. Wat kun je hieruit niet meer halen?

<Keuze :opties="['De titel', 'De artiest', 'De duur', 'Niets']" :goed="1" />

<!--
CONTROLE 2 (0:16 tot 0:19). Wisbordjes, tegelijk omhoog. Doel 2 (en een eerste blik op doel 1).
Goed: B. De dictionary heeft titel als sleutel en duur als waarde. Voor de artiest is nergens plaats.
Wie A of C kiest, leest de dictionary verkeerd: vraag "Wat is de sleutel, wat de waarde?" Wie D kiest, denkt dat het verlies pas ontstaat bij het omzetten: het zit al in de vorm.
Vervolg: "Hoe zou je de artiest wel bewaren?" Een lijst van dictionaries.
Minder dan 80% goed: nog één voorbeeld met de vier leerlingen uit de eerste slide: vorm 2 heeft geen klas.
-->

---
class: cols-2-slide
clicks: 2
---

# Van een kaart naar "naam: cijfer" kan, terug niet

<div class="cols-2">
<div>

`{"naam": "Sam", "klas": "4B", "cijfer": 7.5}`

wordt `"Sam": 7.5`

</div>
<div v-click>

`"Sam": 7.5`

wordt `{"naam": "Sam", "klas": ?, "cijfer": 7.5}`

</div>
</div>

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

De klas staat er niet meer. Je kunt hem niet raden.

</div>

<!--
UITLEG stap 2 (0:19 tot 0:23). Eén nieuw idee: van een rijke vorm naar een arme vorm kan altijd; terug kan niet.
Voor klik 1: "Iedereen schrijft op: kan ik de hele kaart van Sam terugmaken? Ja of nee, en waarom?"
Links: alles wat je weglaat is weg. "Van de kaart van Sam bewaar ik alleen de naam en het cijfer."
Klik 1, rechts: "En nu terug. Ik heb alleen Sam: 7.5. Wat was zijn klas? Ik weet het niet."
Klik 2: zeg het hardop: "Wat je weglaat, kun je niet terugkrijgen. Elke keer dat je kiest voor een armere vorm, kies je dat je die gegevens niet meer nodig hebt."
Koppel aan C1 en C2: welke gegevens heb je nodig voor het doel? Dan kies je een vorm waarin ze passen.
-->

---
clicks: 1
---

# Je bewaart alleen {"Sam": 7.5, "Noor": 6.0}

Kun je hieruit weer halen wie in welke klas zit?

<Keuze :opties="['Ja, met een lus', 'Ja, met len()', 'Alleen voor Sam', 'Nee, die staan er niet in']" :goed="3" />

<!--
CONTROLE 3 (0:23 tot 0:25). Wisbordjes, tegelijk omhoog. Doel 2.
Goed: D. De klassen zijn bij het omzetten weggelaten. Geen lus kan ze terughalen.
Wie A kiest, ziet een lus als toverkunst: een lus verwerkt wat er is, hij maakt geen nieuwe gegevens. Wie B kiest: len() telt alleen. Wie C kiest, denkt dat Sam nog ergens een kaart heeft: nergens staat nog een kaart.
Minder dan 80% goed: slide 9 terug en de vraag hardop: "Waar staat de klas van Sam?"
-->

---
clicks: 8
---

# Een lus zet kaarten om in een dictionary

<script setup>
const code = `cijfers = {}
for kaart in leerlingen:
    naam = kaart["naam"]
    cijfers[naam] = kaart["cijfer"]
print(cijfers)`
const stappen = [
  { regel: 1, vars: { leerlingen: '[kaart Sam, kaart Noor]', cijfers: '{}' }, zeg: 'De lijst met twee kaarten staat al klaar. Ik maak een lege dictionary.' },
  { regel: 2, vars: { kaart: 'kaart Sam' }, zeg: 'De lus pakt de eerste kaart.' },
  { regel: 3, vars: { naam: '"Sam"' }, zeg: 'De naam wordt de sleutel.' },
  { regel: 4, vars: { cijfers: '{"Sam": 7.5}' }, zeg: 'Sleutel is de naam, waarde is het cijfer. De klas blijft liggen.' },
  { regel: 2, vars: { kaart: 'kaart Noor' }, zeg: 'Tweede ronde: de volgende kaart.' },
  { regel: 3, vars: { naam: '"Noor"' }, zeg: 'Weer een naam.' },
  { regel: 4, vars: { cijfers: '{"Sam": 7.5, "Noor": 6.0}' }, zeg: 'Nog een laatje erbij.' },
  { regel: 5, uit: "{'Sam': 7.5, 'Noor': 6.0}", zeg: 'Print laat de dictionary zien. Python gebruikt enkele aanhalingstekens.' },
]
</script>

<style>
.cs { grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr) !important; }
</style>

<CodeSpoor :code="code" :stappen="stappen" />

<!--
VOORDOEN, hardop denken (0:25 tot 0:29). Eén klik per denkstap. Hier: twee kaarten, in de les met vier doet de klas het na.
Klik 1: "Eerst de bron: de lijst met de eerste twee kaarten van onze vier staat al klaar. Ik maak een lege dictionary, vóór de lus, net als een totaal van 0 in D1.14."
Klik 2 tot en met 4: "De lus pakt een kaart. Wat wil ik bewaren? De naam als sleutel, het cijfer als waarde. Dat is mijn keuze. De klas laat ik liggen: ik gebruik hem niet."
Klik 5 tot en met 7: "Weer een kaart, weer een laatje."
Klik 8: print.
Ik loop de code regel voor regel na en noem de waarden hardop. Haakt een leerling af, dan ga ik terug naar klik 1 en vraag welke kaart de lus nu pakt.
Vraag voor de laatste klik: "Wat staat er nu in cijfers?" Dat is de voorspelling; daarna pas klikken. Een leerling verklaart waarom de klas er niet in staat.
-->

---
clicks: 1
---

# Wat staat er na de lus in uitkomst?

`leerlingen` heeft nu alle vier de kaarten.

```python
uitkomst = []
for kaart in leerlingen:
    uitkomst.append(kaart["klas"])
```

<Keuze :opties="['De vier namen', 'De klas van elke leerling', 'Elke klas één keer', 'De vier cijfers']" :goed="1" />

<!--
CONTROLE 4 (0:29 tot 0:31). Leerlingen zijn de vier uit de eerste slide: Sam 4B, Noor 4A, Daan 4B, Yara 4A. Wisbordjes, tegelijk omhoog. Doel 3.
Goed: B. De lijst heeft vier elementen: 4B, 4A, 4B, 4A. Een lijst houdt dubbele elementen.
Wie A kiest, leest kaart["naam"] in plaats van kaart["klas"]. Wie C kiest, denkt dat een lijst dubbele waarden weglaat. Wie D kiest: cijfer in plaats van klas.
Minder dan 80% goed: de lus hardop met de eerste twee kaarten, met een spoor op het bord.
-->

---
clicks: 1
---

# Samen: opdracht 2, drie boeken

`Zomerwind, Noor Smit, 2011`  
`Nachtvuur, Daan Bos, 2019`  
`Maanbrug, Noor Smit, 2015`

<p>Je bewaart alleen titel en jaar. Welke vraag kun je niet meer beantwoorden? Schrijf er één op.</p>

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Wie schreef Maanbrug? Welke boeken schreef Noor Smit?

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:31 tot 0:36). Werkblad opdracht 2.
Ik doe a voor: een lijst van dictionaries met titel, schrijver en jaar. Hardop: "Elk boek is een kaart. Drie sleutels: titel, schrijver, jaar."
Wij doen b: de dictionary met de titel als sleutel en het jaar als waarde, de klas zegt wat erin komt.
Jij doet c alleen: je bewaart alleen titel en jaar; welke vraag kun je niet meer beantwoorden? Wisbordje, tegelijk omhoog. Klik: "Wie schreef Maanbrug?" of "Welke boeken schreef Noor Smit?" Beide zijn goed.
Minder dan 80% goed: opdracht 2b samen nog een keer, dan pas zelfstandig.
Controle: de dictionary is {"Zomerwind": 2011, "Nachtvuur": 2019, "Maanbrug": 2015}.
-->

---

# Nu jij: werk alleen verder

- Havo: 3 en 4. Thuis: afmaken
- Vwo: 3, 5a, 5b, 5c
- Thuis vwo: 4 en 5d
- Eerst 2 minuten alleen. Klaar? Opdracht 6

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 5 goed ging.
Ik zeg de instructie hardop: wat, hoe, hoe lang (de timer), hulp, en wat je doet als je klaar bent. De eerste twee minuten werkt iedereen zonder hulp.
Tijdsindeling: opdracht 3 ongeveer 4 minuten, opdracht 4 ongeveer 6 minuten, opdracht 5a tot en met 5c ongeveer 6 minuten. Iedereen werkt op papier; typen kan thuis. Vwo maakt opdracht 4 en 5d thuis.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat niet af is: huiswerk.
-->

---

# Schrijf je antwoorden op een briefje

1. Wat bewaart een lijst met alleen namen en cijfers niet?
2. Schrijf Sam (4B, 7,5) als kaart en als dictionary van naam naar cijfer.
3. Waarom kun je de klassen niet terughalen uit een dictionary van naam naar cijfer?

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Doelen 1, 2 en 3.
Antwoorden: 1 de klas (of: alles wat niet in de vorm past). 2 {"naam": "Sam", "klas": "4B", "cijfer": 7.5} en {"Sam": 7.5}. 3 omdat de klas bij het omzetten is weggelaten.
Doel per vraag: vraag 1 is doel 2, vraag 2 is doel 1, vraag 3 is doel 2 en 3.
Na de les noteer ik per antwoord het percentage. Zit een vraag onder de 80%, dan begin ik de volgende les met een voorbeeld bij dat doel.
-->

---
layout: end
---

# Welke vorm is het best?

Volgende les: de beste vorm kiezen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op C3.2: vandaag zagen we wat een vorm bewaart. Volgende les gaat het om wat je eruit haalt en hoeveel moeite dat kost.
-->
