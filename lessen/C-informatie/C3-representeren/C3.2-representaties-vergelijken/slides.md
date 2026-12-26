---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C3.2 De beste vorm voor je gegevens kiezen"
info: Informatica havo/vwo, domein C Informatie, subdomein C3 Representeren (B2 datastructuren).
layout: cover
---

# De beste vorm voor je gegevens kiezen

Welke vorm kies je?

<!--
Les C3.2. Vorige les: C3.1 Dezelfde gegevens op verschillende manieren opschrijven. Volgende les: C4.1 Binaire getallen: tellen met alleen 0 en 1.
Klaarleggen: wisbordjes en stiften, werkblad C3.2 (één per leerling), exit-tickets.
Een computer is niet nodig. Op de slides staan twee programma's die ik stap voor stap laat zien.
-->

---
clicks: 1
---

# Wat bewaart deze dictionary niet?

Leerlingen hebben een naam, klas en cijfer. De dictionary gaat van naam naar cijfer.

<Keuze :opties="['De naam', 'Het cijfer', 'De klas', 'Het aantal leerlingen']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit C3.1: wat een vorm bewaart.
Iedereen schrijft, op mijn teken tegelijk omhoog. Daarna klikken.
Goed: C. De klas staat er niet in. Wie D kiest, ziet het aantal als gegeven; dat volgt uit de rest en hoeft niet bewaard te worden.
Dan: "Vorige les keken we naar wat er in een vorm past. Vandaag naar wat gebeurt als je ermee gaat werken."
Tweede vraag, een traceervraag uit D1.14 (een eerdere unit), met de code op het bord: totaal = 0, dan for g in [3, 4, 5]: totaal = totaal + g, dan print(totaal). Wisbordjes, goed is 12. Ik loop de code regel voor regel na en noem de waarden hardop. Naamstokje, minstens drie seconden wachten, een tweede leerling herhaalt het in eigen woorden. Zeg erbij: een lus doet elke ronde werk; vandaag tellen we hoeveel.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
cijfers = {}
cijfers["Sam"] = 7.5
cijfers["Noor"] = 6.0
cijfers["Sam"] = 4.0
print(len(cijfers))
```

<Keuze :opties="['1', '2', '3', 'Een foutmelding']" :goed="1" />

<!--
ONTDEKKEN (0:04 tot 0:06). Eerst voorspellen, wisbordjes, tegelijk omhoog. Daarna klikken: het antwoord is 2.
Veel leerlingen schrijven 3. Zeg niet waarom. Zeg: "Op de volgende slide kijken we hoe de dictionary er na elke regel uitziet."
Wie D kiest, verwacht een foutmelding bij een tweede "Sam": Python vindt het gewoon goed.
-->

---
clicks: 5
---

# Waar is de eerste Sam gebleven?

<script setup>
const code = `cijfers = {}
cijfers["Sam"] = 7.5
cijfers["Noor"] = 6.0
cijfers["Sam"] = 4.0
print(len(cijfers))`
const stappen = [
  { regel: 1, vars: { cijfers: '{}' }, zeg: 'Een lege dictionary.' },
  { regel: 2, vars: { cijfers: '{"Sam": 7.5}' }, zeg: 'Een laatje met sleutel Sam.' },
  { regel: 3, vars: { cijfers: '{"Sam": 7.5, "Noor": 6.0}' }, zeg: 'Een tweede laatje.' },
  { regel: 4, vars: { cijfers: '{"Sam": 4.0, "Noor": 6.0}' }, zeg: 'Het laatje Sam bestaat al. De nieuwe waarde overschrijft de oude.' },
  { regel: 5, uit: '2', zeg: 'Twee laatjes, niet drie.' },
]
</script>

<CodeSpoor :code="code" :stappen="stappen" />

<!--
ONTDEKKEN (0:06 tot 0:08). Eén klik per regel. Bij klik 4 laat ik de klas het hardop zeggen: "Het laatje Sam bestaat al."
De 7.5 is weg. Een sleutel kan maar één keer voorkomen. Dat kende de klas uit D1.16 als "een naam, een laatje", maar niet de gevolgen.
Vraag: "Wat zou je kunnen doen zodat beide Sams blijven?" Laat twee of drie ideeën horen, niet beoordelen. Het antwoord komt bij stap 1.
De klas let op wat er met de eerste Sam gebeurt. Een leerling verklaart: het laatje Sam bestond al.
Voor ik naar slide 5 ga: "Je zoekt de laatste van 4 leerlingen. Hoeveel kaarten bekijkt een lus, en hoeveel een dictionary?"
-->

---
clicks: 3
---

# Hoeveel kaarten bekijkt de computer?

<StappenTellen />

<!--
ONTDEKKEN (0:08 tot 0:12). Eerst voorspellen. Voor ik klik, zeg ik de situatie: "Je zoekt de laatste leerling. Een lus loopt langs alle kaarten, een dictionary zoekt op sleutel. Hoeveel kaarten bekijkt elk?"
Klik 0 toont het groepje van 4 al: 4 en 1. Ik leg daarmee de balken uit.
Dan voorspellen de tweetallen twee getallen voor de school (1000). Klik 1. Daarna de stad (100 000) en het land (1 000 000), klik 2 en 3.
Vraag: "Wat valt je op?" De lus groeit mee met het aantal kaarten. De dictionary blijft op 1.
De klas let op welke balk meegroeit. Een leerling verklaart: de lus groeit mee, de dictionary niet.
Zeg niets over hoe de dictionary dat doet: dat valt buiten de les. Alleen: wat je merkt.
-->

---
layout: statement
build: words
---

# Elke vorm heeft <Marker>sterke en zwakke</Marker> kanten

<!--
ONTDEKKEN (0:12 tot 0:13). De ontdekking in één zin: een vorm bepaalt niet alleen wat erin past, maar ook wat er gebeurt als je dubbele gegevens hebt en hoe snel je iets vindt.
Een leerling zegt in eigen woorden wat hij net zag.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een sleutel kiezen die nooit dubbel is
- Voorspellen hoeveel kaarten een lus bekijkt
- Een vorm kiezen en uitleggen waarom

</Stagger>

<!--
DOELEN (0:13 tot 0:14). Na de ontdekking: de klas heeft net gezien dat vormen verschillen.
Waarom dit ertoe doet: wie gegevens opslaat, kiest een vorm. Een verkeerde keuze merk je pas als er veel gegevens zijn of als er dubbele namen zijn. Een goede keuze kun je uitleggen met drie vragen.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria.
Elk doel komt terug in een controle en in het exit-ticket.
-->

---
clicks: 1
---

# Een sleutel moet voor elk ding anders zijn

```python
leerlingen = {"101": "Sam", "102": "Noor", "103": "Sam"}
print(len(leerlingen))
```

<p>Wat print dit? Schrijf een getal op.</p>

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Drie. Het leerlingnummer is de sleutel, de naam is de waarde.

</div>

<!--
UITLEG stap 1 (0:14 tot 0:18). Eén nieuw idee: de sleutel moet uniek zijn.
Ik begin met de vraag van de laatste ontdekking: "Hoe houd je twee Sams?" Antwoord: met iets wat voor elke leerling anders is: een nummer.
Voor de klik: "Wat print dit?" Klik: de tekst eronder verschijnt: 3.
Hardop: "Twee Sams, maar twee verschillende nummers. Er verdwijnt niemand. De vraag die ik me stel bij elke sleutel: is hij voor elk ding anders?"
Niet in deze les: waarom een dictionary zo snel opzoekt. Alleen dát.
-->

---
clicks: 1
---

# Twee leerlingen heten Sam. Wat wordt de sleutel?

<Keuze :opties="['Het leerlingnummer', 'De voornaam', 'De klas', 'Het cijfer']" :goed="0" />

<!--
CONTROLE 1 (0:18 tot 0:20). Wisbordjes, tegelijk omhoog. Doel 1.
Goed: A. Het nummer is voor elke leerling anders.
Wie B kiest, krijgt het probleem van slide 3 terug. Wie C kiest: twee leerlingen in 4B overschrijven elkaar. Wie D kiest: gelijke cijfers komen vaak voor.
Minder dan 80% goed: de vraag "is hij voor elk ding anders?" nog twee keer, met de vier leerlingen van C3.1.
-->

---
clicks: 4
---

# Voorspel per regel: hoeveel kaarten of laatjes?

<Voorspel :breed="330" :rijen="[
  { code: 'lus, 10 kaarten', uit: '10', bij: 'tot de laatste kaart' },
  { code: 'lus, 2000 kaarten', uit: '2000', bij: 'elke kaart één keer' },
  { code: 'dictionary, 10', uit: '1', bij: 'één laatje' },
  { code: 'dictionary, 2000', uit: '1', bij: 'nog steeds één laatje' },
]" />

<!--
UITLEG stap 2 en voordoen (0:20 tot 0:25). Eén nieuw idee: het aantal bekeken kaarten.
Eerst CONTROLE 2 op het wisbordje: "Is een hele lijst van 10 leerlingen één kaart, ja of nee?" (Nee: elke leerling is een eigen kaart; de lijst bevat 10 kaarten.) Wie ja schrijft, vraag ik: "Hoeveel leerlingen staan er in die lijst?"
Per rij eerst voorspellen, dan klikken.
Hardop bij rij 1: "Een lus langs 10 kaarten. De leerling die ik zoek, staat als laatste. Ik bekijk elke kaart: 10."
Bij rij 2: "Tweehonderd keer zoveel kaarten, tweehonderd keer zoveel werk. De lus groeit met de lijst mee."
Bij rij 3 en 4: "Ik pak het laatje met de sleutel. Eén. En bij 2000? Ook één."
Dit is wat de computer bekijkt, niet hoe lang het duurt. Een kaart bekijken is voor de computer snel; bij een miljoen kaarten merk je het (de lus doet daar ongeveer 50 milliseconden over, de dictionary een fractie van een milliseconde).
Niet in deze les: waarom de dictionary maar één laatje opent.
-->

---
clicks: 1
---

# Je zoekt de laatste van 2000 kaarten in een lijst

Hoeveel kaarten bekijkt de lus?

<Keuze :opties="['1', '1000', '2000', '4000']" :goed="2" />

<!--
CONTROLE 3 (0:25 tot 0:27). Wisbordjes, tegelijk omhoog. Doel 2.
Goed: C. De lus loopt langs alle kaarten tot en met de laatste.
Wie A kiest, denkt aan de dictionary. Wie B kiest, neemt het gemiddelde (de helft). We zoeken de laatste kaart, dus geen gemiddelde. Wie D kiest, telt dubbel.
Vervolgvraag: "En als de naam er niet in staat?" Ook 2000: pas na de laatste kaart weet de lus dat.
Minder dan 80% goed: slide 5, de klik op "een school", en de vraag: "Hoeveel kaarten bekijkt de lus daar?"
-->

---
clicks: 3
---

# Drie vragen kiezen de vorm

<table>
<thead><tr><th>De vraag</th><th>Lijst van dictionaries</th><th>Eén dictionary voor allemaal</th></tr></thead>
<tbody>
<tr v-click><td>Meerdere gegevens per ding?</td><td>zoveel je wilt</td><td>één waarde per sleutel</td></tr>
<tr v-click><td>Zoeken op een sleutel?</td><td>lus langs alle kaarten</td><td>direct</td></tr>
<tr v-click><td>Twee dingen met dezelfde sleutel?</td><td>geen probleem</td><td>de laatste wint</td></tr>
</tbody>
</table>

<!--
UITLEG stap 3 en voordoen (0:27 tot 0:30). Eén klik per vraag. Eén nieuw idee: drie vragen stellen voordat je een vorm kiest.
Zeg: "Een kaart is ook een dictionary. Hier bedoel ik één dictionary voor alle leerlingen samen, zoals van naam naar cijfer."
Hardop met een voorbeeld, een webshop die de prijs bij een productcode opzoekt, duizenden keren per seconde: "Vraag 1: heb ik meer gegevens per ding nodig? Alleen de prijs. Een dictionary kan dat. Vraag 2: zoek ik op een sleutel? Ja, steeds, en snel. Dictionary. Vraag 3: is de productcode voor elk ding anders? Ja. Dan gaat het goed. Mijn keuze: dictionary."
Dan het tegenvoorbeeld: "Een cijferlijst met naam, klas en cijfer, waarvan ik alle kaarten doorloop. Vraag 1: drie gegevens per ding. Een lijst van dictionaries."
Niet in de tabel: een gewone lijst (die komt in opdracht 2a), tekstbestanden en twee lijsten (die komen in deze les niet terug).
-->

---
clicks: 1
---

# Een webshop zoekt de prijs bij een productcode

Dat gebeurt duizenden keren per seconde. Welke vorm?

<Keuze :opties="['Een tekstbestand', 'Een dictionary met de productcode als sleutel', 'Een lijst van dictionaries', 'Twee lijsten']" :goed="1" />

<!--
CONTROLE 4 (0:30 tot 0:32). Wisbordjes, tegelijk omhoog. Doel 3.
Goed: B. Eén gegeven (de prijs), opzoeken op een sleutel, vaak.
Wie C kiest, heeft een vorm die kan, maar die bij veel producten traag wordt: elke zoekvraag loopt langs alle kaarten. Vraag: "Hoeveel kaarten bekijkt de lus bij een miljoen producten?"
Wie A kiest, heeft de gegevens veilig, maar elke vraag moet het bestand opnieuw lezen en in stukken knippen. Wie D kiest: twee lijsten die op elkaar moeten blijven passen, zoals in D1.16.
Minder dan 80% goed: de drie vragen van slide 12 nog een keer, op deze situatie.
-->

---
clicks: 1
---

# Samen: opdracht 2, drie situaties

a. Een afspeellijst. De volgorde telt.  
b. Een telefoonboek. Zoek het nummer bij een naam.  
c. Een cijferlijst met naam, klas en cijfer.

<p>Kies bij c zelf een vorm en schrijf hem op.</p>

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

a lijst, b dictionary, c lijst van dictionaries

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:32 tot 0:37). Werkblad opdracht 2: bij elke situatie de vorm en een reden uit de drie vragen.
Ik doe a voor: "Vraag 1: één gegeven per ding, een titel. Een volgorde: een lijst. Dubbele nummers? Mogen. Een dictionary kan dat niet, want twee dezelfde titels overschrijven elkaar."
Zeg: "De volgorde telt, en dat mag je ook als reden opschrijven."
Wij doen b: de klas zegt de drie vragen mee. Dictionary, want opzoeken op naam.
Jij doet c alleen. Wisbordje: één vorm, tegelijk omhoog. Klik. Goed: lijst van dictionaries (drie gegevens per ding, en alle kaarten doorlopen).
Wie dictionary schrijft, ziet de drie gegevens niet: er is maar één waarde per sleutel. Minder dan 80% goed: opdracht 2c samen, dan pas zelfstandig.
-->

---

# Nu jij: werk alleen verder

- Havo: 3a tot en met 3c, 4a tot en met 4c
- Vwo: 3c, 5a tot en met 5c
- Eerst 2 minuten alleen
- Klaar? Opdracht 6

Thuis havo: 1, 3d, 4d en 4e. Thuis vwo: 3d, 4 en 5d.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als controle 5 goed ging.
Ik zeg de instructie hardop: wat, hoe, hoe lang (de timer), hulp, en wat je doet als je klaar bent. De eerste twee minuten werkt iedereen zonder hulp.
Tijdsindeling: havo doet 3a tot en met c (4 minuten) en 4a tot en met c (5 minuten). Vwo doet 3c (2 minuten) en 5a tot en met c (7 minuten). Alles op papier. Wat niet af is, is ook huiswerk.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie een controlevraag fout had, doet eerst de havo-route.
-->

---

# Schrijf je antwoorden op een briefje

1. Waarom kies je het leerlingnummer en niet de voornaam als sleutel?
2. Je zoekt de laatste van 5000 kaarten. Hoeveel kaarten bekijkt de lus?
3. Kies een vorm voor een agenda met titel, datum en plaats, en geef één reden.

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Doelen 1, 2 en 3.
Antwoorden: 1 het nummer is voor elke leerling anders, een voornaam kan dubbel zijn en overschrijft dan. 2 5000. 3 een lijst van dictionaries: drie gegevens per afspraak, meerdere afspraken op dezelfde dag. Een dictionary met datum als sleutel mag ook als de leerling uitlegt dat er maar één afspraak per dag is.
Doel per vraag: vraag 1 is doel 1, vraag 2 is doel 2, vraag 3 is doel 3.
Na de les noteer ik per antwoord het percentage. Zit een vraag onder de 80%, dan begin ik de volgende les met één extra opgave bij dat doel.
-->

---
layout: end
---

# Hoe slaat de computer dit op?

Volgende les: getallen met alleen 0 en 1

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik: vandaag ging het over de vorm in Python. Onder die vormen slaat de computer alles op als bits. Daar gaat C4 over.
-->
