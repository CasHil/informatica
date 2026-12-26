---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "J2.2 Practicum: een programma omzetten naar een ander paradigma"
info: Informatica havo/vwo, keuzethema J Programmeerparadigma's, subdomein J2 Keuze van een paradigma.
layout: cover
---

# Een programma omzetten naar een ander paradigma

Kun je code ombouwen zonder iets stuk te maken?

<!--
Les J2.2, een practicumles. Vorige les: J2.1 Welk paradigma past bij welk probleem? Volgende les: J2.3 Eindopdracht.
Klaarleggen: computers (of eigen laptops) met Python, het bestand startcode.py op het netwerk of een stick, werkblad J2.2 (één per leerling, uitdelen bij slide 6), wisbordjes en stiften, exit-tickets, de lijst met paraaf-kolommen per leerling.
Dit is een practicumles: de tijdsverdeling wijkt af van de gewone lesopbouw; er is minder uitleg en meer werken.
-->

---
clicks: 1
---

# Je zet een programma om. Wat mag niet veranderen?

<Keuze :opties="['De code', 'Het gedrag', 'De programmeertaal', 'Het aantal regels']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D2.5 en J1.7. Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Pas daarna klik ik.
Goed: B. Herschrijven is: de code verandert, het gedrag niet (D2.5). In J1.7 zette ik een lus om in filter en len: dezelfde uitkomst.
Wie A kiest, draait het om: de code verandert juist. Wie C kiest: alle drie de programma's van J1.7 waren Python. Wie D kiest, ziet regels als maat; die mogen meer of minder worden.
Tweede vraag, mondeling, uit D1.8: gemiddelde([4.0, 6.0]). Wat staat er in totaal na de lus, en wat geeft de functie terug? Goed: 10.0 en 5.0. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 10.0 teruggeeft, vergeet de deling door len: ik loop de regels na met de waarden. Dit is de traceervraag voor het programma van vandaag.
Brugzin: "Vandaag zet je zelf een programma om. Eerst kijken we hoe je weet dat het klopt."
-->

---
clicks: 2
class: cols-2-slide
---

# Dezelfde klas, maar de uitvoer verschilt

<div class="cols-2">
<div>

**Origineel**

```text
['Sam', 'Daan', 'Yara']
Yara 5.5 voldoende
```

</div>
<div>

**Omgezet**

```text
['Sam', 'Daan']
Yara 5.5 onvoldoende
```

</div>
</div>

Het origineel heeft de regel `gemiddelde >= 5.5`. Wat ging er bij het omzetten mis?

<div v-click>

Wat is er veranderd?

</div>

<div v-click>

Yara heeft precies 5,5.

</div>

<!--
ONTDEKKEN (0:03 tot 0:07). Twee keer de uitvoer van hetzelfde programma, voor en na het omzetten. De klas zegt het verschil.
Vóór klik 1 werken tweetallen één minuut aan de vraag: "Wat ging er bij het omzetten mis?" Ze schrijven de nieuwe regel op. Ik verwacht: >= werd >.
Klik 1: "Wat is er veranderd?" Antwoord: Yara is nu onvoldoende en staat niet meer in de lijst. Klik 2: Yara heeft een gemiddelde van precies 5,5. Alleen de grens liet het verschil zien.
Ik vraag: "Wie had dit gemerkt?" Alleen wie Yara had meegenomen in zijn vangnet. De andere drie leerlingen laten niets zien.
Ik zeg waarop de klas let: welke regel van de uitvoer verschilt. Een leerling verklaart, gekozen met een naamstokje, welke regel van de code dat kan veroorzaken.
Ik zeg nog niets over het woord "vangnet"; dat staat op de volgende slide.
-->

---
layout: statement
build: words
---

# Eerst het <Marker>vangnet</Marker>, dan omzetten

Het vangnet is de uitvoer van het oude programma.

<!--
ONTDEKKEN (0:07). De ontdekking in één zin: de uitvoer van het oude programma, met de grensgevallen erin, is je vangnet. Jouw omzetting klopt pas als de uitvoer gelijk blijft.
Dit is D2.5, nu voor een ander paradigma.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De uitvoer gelijk houden bij het omzetten
- Het paradigma in je code aanwijzen
- Oud en nieuw vergelijken, ook nadelen

</Stagger>

<!--
DOELEN (0:08 tot 0:09). Per doel een werkwoord en hoe je het laat zien: omzetten (toepassen), aanwijzen (analyseren), vergelijken (evalueren). Doel 1 hoort bij controle 1 en 2 en bij de mijlpalen 2 en 3. Doel 2 bij de regelvraag bij mijlpaal 2 en bij het exit-ticket (vraag 2). Doel 3 bij het exit-ticket (vraag 3) en mijlpaal 4 (thuis).
Waarom dit ertoe doet: in de eindopdracht (J2.3) kies je zelf een paradigma voor een eigen probleem en leg je uit waarom. Vandaag oefen je het omzetten en vergelijken, op een programma dat ik je geef.
-->

---

# Vier mijlpalen, de laatste thuis

<Mijlpalen :nu="1" />

<!--
ROUTE (0:09 tot 0:11). Nu deel ik het werkblad uit, niet eerder: daarop staat al waarom Yara telt. Ik leg het in één minuut uit en wijs de vier kaarten aan. Iedereen werkt individueel; naast elkaar zitten en hardop meedenken mag.
Je kiest één route: functioneel (functies zonder bijwerkingen, map en filter) of objectgeoriënteerd (klasse Leerling met methoden). Havo kiest één route. Vwo kiest een route en zet ook rapport om (zie het werkblad).
Aftekenen: mijlpaal 1 tekent je buur af. Mijlpaal 3 tekent de buur af: die vergelijkt de uitvoer regel voor regel met het vangnet. Bij mijlpaal 2 stel ik één vraag: "Wijs aan waar het paradigma zit." Mijlpaal 4 is huiswerk en komt de volgende keer in je eindopdracht terug.
Wie mijlpaal 3 niet haalt, mag J2.3 starten, maar heeft dan een gesprek met mij nodig voor het plan (zie J2.3).
Het vangnet staat op het werkblad: zes regels uitvoer.
Zet nu je computer aan en open startcode.py. Daarna gaan de handen van het toetsenbord.
-->

---
clicks: 1
---

# Welke leerling laat een fout bij de grens zien?

Sam 6,2 · Noor 5,0 · Daan 8,3 · Yara 5,5. Voldoende vanaf 5,5.

<Keuze :opties="['Sam', 'Noor', 'Daan', 'Yara']" :goed="3" />

<!--
CONTROLE 1 (0:11 tot 0:13). Doel 1. Wisbordjes gaan tegelijk omhoog. De grens voor een voldoende is 5,5.
Goed: D, Yara. Haar gemiddelde ligt precies op de grens.
Wie B kiest, kiest de leerling die net onder de grens zit (5,0). Dat kan een fout vangen, maar niet de fout >= tegenover >. Ik vraag: "Wat doet Noor als je >= in > verandert?" Niets: ze blijft onvoldoende.
Wie A of C kiest: ver van de grens; zo'n leerling vangt geen enkele fout bij de grens.
Heeft minder dan 80% het goed, dan doe ik slide 3 nog één keer en vraag ik: "Welke leerling liet het verschil zien?"
-->

---
clicks: 3
---

# Zo zet ik één stuk om, met het vangnet

<script setup>
const standen = [
  { code: 'def is_voldoende(leerling):\n    g = gemiddelde(leerling["cijfers"])\n    return g >= 5.5',
    tests: [{ t: 'Sam, Daan, Yara voldoende', s: 'goed' }, { t: 'Yara 5.5 voldoende', s: 'goed' }, { t: 'Noor 5.0 onvoldoende', s: 'goed' }] },
  { code: '«class Leerling:»\n«    def __init__(self, naam, cijfers):»\n«        self.naam = naam»\n«        self.cijfers = cijfers»\n\ndef is_voldoende(leerling):\n    g = gemiddelde(leerling["cijfers"])\n    return g >= 5.5',
    tests: [{ t: 'Sam, Daan, Yara voldoende', s: 'goed' }, { t: 'Yara 5.5 voldoende', s: 'goed' }, { t: 'Noor 5.0 onvoldoende', s: 'goed' }] },
  { code: 'class Leerling:\n    def __init__(self, naam, cijfers):\n        self.naam = naam\n        self.cijfers = cijfers\n\n    «def is_voldoende(self):»\n«        g = gemiddelde(cijfers)»\n«        return g >= 5.5»\n\ndef is_voldoende(leerling):\n    l = Leerling(leerling["naam"], leerling["cijfers"])\n    return l.is_voldoende()',
    tests: [{ t: 'Sam, Daan, Yara voldoende', s: 'fout', kreeg: 'NameError' }, { t: 'Yara 5.5 voldoende', s: 'fout', kreeg: 'NameError' }, { t: 'Noor 5.0 onvoldoende', s: 'fout', kreeg: 'NameError' }] },
  { code: 'class Leerling:\n    def __init__(self, naam, cijfers):\n        self.naam = naam\n        self.cijfers = cijfers\n\n    def is_voldoende(self):\n        g = gemiddelde(«self.»cijfers)\n        return g >= 5.5\n\ndef is_voldoende(leerling):\n    l = Leerling(leerling["naam"], leerling["cijfers"])\n    return l.is_voldoende()',
    tests: [{ t: 'Sam, Daan, Yara voldoende', s: 'goed' }, { t: 'Yara 5.5 voldoende', s: 'goed' }, { t: 'Noor 5.0 onvoldoende', s: 'goed' }] },
]
</script>

<Vangnet :standen="standen" :nummers="false" :maat="16" kolommen="minmax(0, 1.5fr) minmax(0, 1fr)" kop="Het vangnet" />

<!--
VOORDOEN (0:13 tot 0:18). Bij elke stand hoort één klik. Ik loop de code regel voor regel na en noem de waarden hardop. Haakt een leerling af, dan ga ik terug naar de laatste groene stand. Het vangnet blijft gelijk; de code verandert. De klas let op de kleur van het vangnet; een leerling verklaart de rode stand. Ik doe de objectgeoriënteerde route voor; de functionele route hebben jullie in J1.7 gezien (lus naar filter).
Stand 0: "Dit is de oude functie. Ze krijgt een dictionary en kijkt naar leerling['cijfers']. Het vangnet is groen. Dat is mijn startpunt."
Klik 1: "Stap 1: de gegevens krijgen een klasse. Alleen __init__: een Leerling heeft een naam en cijfers. De oude functie staat er nog naast. Het vangnet blijft groen: het gedrag is niet veranderd. Dit is de kleinste stap die ik kan zetten."
Vóór klik 2 zeg ik: "Stap 2: de functie wordt een methode. Wat zet ik tussen de haakjes? self. En in plaats van leerling['cijfers']?" De klas antwoordt. Ik typ gemiddelde(cijfers), zonder self. "De oude functie roept nu de methode aan. Zo blijft de rest van het programma werken." Dan klik ik.
Klik 2: "Rood, alles. NameError: cijfers bestaat hier niet. Ik ben self vergeten. Mijn vangnet zegt het meteen. Het zoekgebied is één regel."
Klik 3: "self.cijfers. Groen. Nu heb ik één stuk omgezet. Het gedrag is gelijk. Zo ga ik verder: gemiddelde als methode, dan namen_voldoende in een klasse Klas. Roept niets de oude functie nog aan, dan haal ik haar weg."
Ik behandel niet: @property, __str__ en overerving.
-->

---
clicks: 1
---

# Wat ontbrak er in de methode?

<Keuze :opties="['self. voor cijfers', 'Een return', 'Het woord class', 'Een def']" :goed="0" />

<!--
CONTROLE 2 (0:18 tot 0:20). Doel 1 en 2. Wisbordjes. Daarna begint het werken.
Goed: A. In de methode is cijfers geen naam; het attribuut heet self.cijfers.
Wie B kiest: de return stond er. Wie C of D kiest: class en def stonden er ook.
Wie A niet kiest, kijkt niet goed naar welke naam in de methode bestaat. Ik vraag: "Waar komt cijfers vandaan in is_voldoende?" Uit het object: self.
Functionele route: dezelfde vraag, maar dan over filter(is_voldoende, ...): zonder haakjes, want je geeft de functie door.
-->

---

# Deel 1: kies je route en begin

- Stap 1 tot en met 3, alleen
- Eerst twee minuten zonder hulp
- Vast? Hint, dan buur, dan docent
- Klaar? Ga door met deel 2

Je buur tekent mijlpaal 1 af, ik mijlpaal 2.

<Timer :minuten="10" />

<!--
PRACTICUM DEEL 1 (0:20 tot 0:30). 10 minuten. Werkblad stap 1 tot en met 3.
0:20 tot 0:22: iedereen draait startcode.py, vergelijkt met het vangnet en omcirkelt een route. De buur tekent mijlpaal 1 af. 0:22 tot 0:24: samen de eerste stap van stap 3, op wisbordjes. 0:24 tot 0:30: alleen, de eerste twee minuten zonder hulp.
Bij het samen doen: functioneel de nieuwe gemiddelde met sum en len, objectgeoriënteerd de __init__ van Leerling. Ik help met een vraag, niet met het antwoord: "Wat weet je nu al?"
Ik zeg de zes punten: wat (stap 1 tot en met 3), hoe (alleen, daarna twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achter op het werkblad, dan de buur, dan ik), het werk (je buur tekent mijlpaal 1 af, ik mijlpaal 2; huiswerk doe je thuis) en klaar (door met deel 2). Wie bij controle 1 of 2 onder de 80% zat, werkt eerst met mij aan stap 3. Ik vraag onderweg: "Hoe weet je dat deze stap het gedrag niet veranderde?"
Mijlpaal 1: de buur tekent af als de route er staat en de uitvoer van startcode.py klopt met het vangnet. Wie een afwijking heeft (ik zie vaak 5.5 of 5,5), kijkt eerst of hij de data goed heeft overgetypt.
Mijlpaal 2 begint in dit deel: het eerste stuk omzetten. Functioneel: namen_voldoende met filter en map. Objectgeoriënteerd: de klasse Leerling met is_voldoende.
Ik begin bij wie bij controle 1 of 2 twijfelde.
Wie vastloopt, draait de laatste stap terug. Zie controle 3.
-->

---
clicks: 1
---

# De uitvoer klopt niet meer. Wat doe je eerst?

<Keuze :opties="['Alles opnieuw typen', 'De test aanpassen', 'De laatste stap bekijken', 'De computer herstarten']" :goed="2" />

<!--
CONTROLE 3 (0:30 tot 0:32). Doel 1. Pen neer, handen van het toetsenbord. Wisbordjes.
Goed: C. De laatste stap is het zoekgebied (D2.2): wat veranderde sinds de uitvoer nog klopte?
Wie B kiest: het vangnet aanpassen zodat het klopt, is geen herschrijven maar het gedrag veranderen. Ik vraag: "Wat blijft er dan over van het vangnet?"
Wie A kiest, verspilt tijd. Wie D kiest, hoopt op toeval.
Heeft minder dan 80% het goed, dan laat ik één voorbeeld met een afwijkende uitvoer op het scherm zien en wijst de klas de laatste stap aan.
Hierna: terug naar het werk. Mijlpaal 2: ik teken af met de vraag "Wijs aan waar het paradigma zit."
-->

---

# Deel 2: omzetten tot de uitvoer klopt

1. Stap 4: maak `namen_voldoende` en `beste` af
2. Vwo: ook stap 5, `rapport`
3. Klaar? Stap 6: de vergelijking

Thuis havo: 6. Thuis vwo: 6 en 7.

<Timer :minuten="14" />

<!--
PRACTICUM DEEL 2 (0:32 tot 0:46). 14 minuten. Werkblad stap 4 en 5, daarna stap 6.
Mijlpaal 2: ik teken af van 0:26 tot 0:44, met de regelvraag "Wijs aan waar het paradigma zit." Een goed antwoord wijst een functie zonder bijwerking aan (functioneel) of een klasse met attribuut en methode (objectgeoriënteerd).
Mijlpaal 3: de uitvoer is gelijk. Havo: de eerste twee regels van het vangnet. Vwo: alle zes. Mijlpaal 3 tekent de buur af: die vergelijkt de uitvoer regel voor regel met het vangnet.
Om 0:44 zeg ik: "Leg je handen neer. Wat is er af? Schrijf het op je werkblad bij Logboek." Mijlpaal 4, de vergelijking, is huiswerk.
Wat ik veel zie: een omzetting waarvan de uitvoer klopt, maar het oude programma staat er nog bij. Dan vraag ik: "Welk deel gebruik je nu echt?"
-->

---

# Exit-ticket

1. Wat bleef gelijk, wat veranderde?
2. Noem een regel die het paradigma laat zien.
3. Kies één criterium. Is je nieuwe versie daarop beter, slechter of gelijk? Waarom?

<!--
AFSLUITING (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam en leveren het in bij de deur. 4 minuten.
Vraag 1 (doel 1): het gedrag bleef gelijk (de uitvoer), de code veranderde. Vraag 2 (doel 2): functioneel: een functie als map of filter zonder bijwerking; objectgeoriënteerd: een klasse met attribuut en methode. Vraag 3 (doel 3): een criterium (begrijpelijk, wijzigbaar of testbaar) met een reden.
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 3, dan laat ik aan het begin van J2.3 een vergelijking met reden zien.
Vooruitblik: in de volgende les start de eindopdracht: je kiest een eigen probleem en bouwt het met het paradigma dat past.
-->
