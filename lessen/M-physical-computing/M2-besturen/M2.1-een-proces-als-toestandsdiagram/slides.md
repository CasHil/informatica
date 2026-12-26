---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "M2.1 Een apparaat beschrijven met een toestandsdiagram"
info: Informatica havo/vwo, keuzethema M Physical computing, subdomein M2 Besturen.
layout: cover
---

# Een apparaat beschrijven met een toestandsdiagram

Waarom doet een knop soms niets?

<!--
Les M2.1. Vorige les: meetfouten, ruis en ijken (M1.4). Volgende les: meten, beslissen, bijsturen (M2.2).
Klaarleggen: wisbordjes en stiften, werkblad M2.1 (één per leerling), exit-tickets.
Hardware is niet nodig: de code draait ook op de computer met de nagebootste micro:bit (zie lesplan, Materiaal).
-->

---
clicks: 1
---

# Het hek is dicht. Munt, duw, munt. En nu?

Een munt opent een dicht hek. Een duw sluit een open hek.

<Keuze :opties="['Open', 'Dicht', 'Eerst open, dan dicht', 'Dat weet je niet']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B3.1: toestand en overgang. Dit is een traceervraag: de klas rekent het hek stap voor stap door.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Dicht, munt: open. Open, duw: dicht. Dicht, munt: open. Antwoord A.
Wie D kiest, vergeet dat het hek zijn toestand onthoudt. Ik vraag dan: "Wat moet het hek onthouden?" Alleen open of dicht.
Tweede vraag mondeling, uit M1.1: "Wat doet sleep(2000) in een programma?" Ik wacht minstens drie seconden, kies de leerling met een naamstokje en laat een tweede leerling het antwoord herhalen. Antwoord: twee seconden wachten. Wie "twee milliseconden" zegt, kent de eenheid nog niet: ik heb straks twee, vijf en vier seconden in de code nodig.
Brugzin: "Een draaihek is een machine met een toestand. Vandaag bouwen we er zelf een voor een straat."
-->

---

# Dit komt er in M2: van proces tot systeem

- Eerst toestanden, dan meten en bijsturen
- Daarna snel genoeg reageren
- Dan een model, opstelling en besturing
- Tot slot de eindopdracht

<!--
OVERZICHT (0:03 tot 0:04). Eerste les van de unit, dus eerst de lijn van het geheel.
Ik zeg: "Aan het eind van M2 bouw je een systeem dat een proces bestuurt, zoals een verwarming of een voetgangerslicht. Vandaag begin je met het model: een toestandsdiagram."
Daarna: de regelkring (meten, beslissen, bijsturen), hoe snel een besturing moet reageren, dan in het practicum zelf een model en een opstelling maken en de besturing programmeren en testen. De eindopdracht sluit de unit af. Het vwo heeft daarna nog twee lessen: soepel regelen en meer taken tegelijk doen.
Ik kondig niets aan dat niet in de lessen van deze unit staat.
-->

---
clicks: 7
---

# Het autolicht is groen. Wat doet de knop?

<Oversteek />

<!--
ONTDEKKEN (0:04 tot 0:11). Een voetgangerslicht met één knop. Eén klik is één gebeurtenis. Voor elke klik vraag ik: "Wat gebeurt er? Schrijf op."
Dit is voorspellen, waarnemen, verklaren. De klas let op twee dingen: wat de lichten doen en of de knop iets verandert. Aan het eind verklaart een leerling in eigen woorden waarom de knop op 11 s niets doet en op 15 s wel.
Klik 1 (3 s, knop): oranje. Klik 2 (2 s voorbij): auto rood, voetganger groen. Dat gaat zonder gedoe.
Klik 3 (7 s, knop tijdens oversteken): de klas voorspelt vooraf op het wisbordje. Er gebeurt niets. Ik vraag: "Waarom niet?"
Klik 4 (10 s, 5 s voorbij): auto weer groen. Klik 5 (11 s, knop): de klas voorspelt vooraf. Het licht is groen, de knop is ingedrukt, maar er gebeurt niets.
Klik 6 (14 s, 4 s voorbij): er verandert niets te zien. Ik zeg dat hardop: "Kijk goed naar de lichten. Ze zijn hetzelfde als op 11 s."
Klik 7 (15 s, knop): nu wordt het oranje. Ik vraag: "Het licht stond bij 11 s en bij 15 s hetzelfde. Waarom doet de knop nu iets anders?" Twee leerlingen antwoorden. Verwacht: "het systeem weet dat het net was", "er is iets wat je niet ziet".
Ik zeg nog niets over toestanden. Het woord komt uit de klas of op de volgende slide.
-->

---
layout: statement
build: words
---

# Dezelfde lichten, een ander antwoord: het systeem onthoudt een <Marker>toestand</Marker>

<!--
ONTDEKKEN, de naam (0:11 tot 0:13). Dit kennen ze van B3.1: een toestand is wat een machine onthoudt. Het verschil met het draaihek: je ziet de toestand hier niet altijd aan de buitenkant.
Op 11 s en 14 s zijn de lichten gelijk, maar de toestand is anders: op 11 s is het systeem aan het herstellen, op 14 s is het klaar voor een nieuwe knop.
Ik zeg: "Tot 11 seconden vroeg ik jullie wat het licht deed. Je kunt het alleen voorspellen als je de toestand kent."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Toestanden, gebeurtenissen en acties aanwijzen
- Voorspellen in welke toestand je eindigt
- Een toestandsdiagram omzetten in code

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen na de ontdekking, zodat de klas het probleem zelf heeft gevoeld.
Waarom dit ertoe doet: een systeem dat een proces bestuurt, moet weten waar het in het proces zit. Met een diagram bedenk je dat voordat je code schrijft, en je kunt het met een klant of klasgenoot controleren.
Elk doel heeft een werkwoord en zegt hoe je het laat zien: aanwijzen (de tabel van opdracht 1 en 2), voorspellen (controle 3) en omzetten (controle 4 en 5). Bij het exit-ticket kom ik erop terug.
-->

---
clicks: 5
---

# Toestanden, acties en gebeurtenissen

<Diagram />

<!--
UITLEG stap 1 (0:14 tot 0:18). Eén nieuw idee: wat waar in het diagram staat. Eén klik per laag, ik vraag steeds eerst wat de klas verwacht.
Klik 1: de vier toestanden uit de ontdekking. Ik vraag: "Welke vier heb je gezien?" (groen, oranje, oversteken, herstel.)
Klik 2: wat het systeem in elke toestand doet, de actie. De lichten horen bij de toestand, niet bij de pijl. "Herstel" heeft dezelfde actie als "groen": dat was het raadsel.
Klik 3: de pijlen met de gebeurtenis erbij. Een gebeurtenis is iets wat gebeurt: een sensor of knop die iets meldt, of tijd die voorbij is.
Klik 4: het beginpijltje. Waar begint het systeem?
Klik 5: wat er niet staat. Een toestand zonder pijl voor de knop: de knop doet niets. Dat is anders dan in B3.4, waar een ontbrekende pijl "afgewezen" was. Ik zeg dat hardop.
Wat er nog niet bij komt: acties op de pijl, meerdere sensoren tegelijk.
-->

---
clicks: 1
---

# Wat staat in een cirkel en wat op een pijl?

<Keuze :opties="['Pijl: actie. Cirkel: gebeurtenis', 'Pijl: gebeurtenis. Cirkel: toestand met acties', 'Pijl: toestand. Cirkel: gebeurtenis', 'Pijl: tijd. Cirkel: knop']" :goed="1" />

<!--
CONTROLE 1 (0:18 tot 0:19), doel 1. De klas houdt de wisbordjes tegelijk omhoog.
Goed: B. Gebeurtenissen staan op de pijlen, toestanden en hun acties in de cirkels.
Wie A kiest, draait het om: de actie gebeurt zolang het systeem in de toestand is, de gebeurtenis zet het systeem in beweging.
Wie D kiest, denkt dat de knop in de cirkel hoort. Ook een druk op de knop is een gebeurtenis, dus die staat op een pijl.
Heeft minder dan 80% het goed, dan laat ik slide 7 bij klik 3 nog eens zien en wijs ik per onderdeel aan.
CONTROLE 2 (mondeling op wisbordjes, doel 1): "Het autolicht staat op groen. Weet je dan zeker in welke toestand het systeem zit, ja of nee?" Goed: nee. Het kan groen of herstel zijn: het licht is de actie, niet de toestand.
-->

---
clicks: 1
---

# Groen: knop, knop, 2 s, 5 s. Waar eindig je?

<Keuze :opties="['Oranje', 'Oversteken', 'Herstel', 'Groen']" :goed="2" />

<!--
CONTROLE 3 (0:19 tot 0:21), doel 2. De klas houdt de wisbordjes tegelijk omhoog. Ik loop de reeks samen met de klas na op slide 7, met mijn vinger.
Goed: C. Groen, knop: oranje. Knop in oranje: er is geen pijl, dus niets. Na 2 s: oversteken. Na 5 s: herstel.
Wie A kiest, telt de tweede knop als een nieuwe stap vooruit: er staat geen pijl bij oranje voor de knop, dus blijft het oranje.
Wie B kiest, vergeet de 5 s. Wie D kiest, springt al terug naar groen (dat kost nog 4 s).
Heeft minder dan 80% het goed, dan geef ik nog één reeks op het bord: knop, 2 s, knop, 5 s, 4 s, knop (antwoord: oranje).
-->

---
clicks: 3
---

# Elke toestand wordt een tak in de code

```python {all|1-2|3-6|7-10}{lines:true}
toestand = "groen"
while True:
    if toestand == "groen":
        display.show("G")
        if button_a.was_pressed():
            toestand = "oranje"
    elif toestand == "oranje":
        display.show("O")
        sleep(2000)
        toestand = "oversteken"
```

<!--
UITLEG stap 2 en VOORDOEN (0:21 tot 0:25). Eén nieuw idee: de toestand is een variabele, elke toestand een tak met `elif`. Dit is de code van de eerste twee cirkels van slide 7. Eén klik per denkstap.
Klik 1 (regel 1 en 2): "Het systeem onthoudt een toestand. Dat wordt een variabele: toestand, en die begint op groen. De lus blijft eeuwig draaien: een systeem dat een proces bestuurt, stopt niet."
Klik 2 (regel 3 tot en met 6): "Ben ik in groen? Dan laat ik G zien, dat is de actie van de cirkel. En dan kijk ik naar de pijl: is de knop ingedrukt? Dan verander ik de toestand in oranje. De pijl wordt een if."
Klik 3 (regel 7 tot en met 10): "Oranje: actie O. De pijl is geen knop maar tijd: 2 seconden wachten, dan naar oversteken. Een pijl met tijd wordt een sleep."
Ik zeg erbij: sleep is hier een vereenvoudiging. Tijdens sleep luistert het programma niet naar de knop. Dat is in dit proces precies goed, want de knop doet in oranje niets.
`was_pressed()` geeft True als de knop is ingedrukt sinds de vorige keer dat je het vroeg. Daar komt de volgende slide op terug.
-->

---
clicks: 3
---

# De rest van de lus: nog twee toestanden

```python {all|11-14|15-19|20}{lines:true,startLine:11}
    elif toestand == "oversteken":
        display.show("V")
        sleep(5000)
        toestand = "herstel"
    elif toestand == "herstel":
        display.show("G")
        sleep(4000)
        button_a.was_pressed()
        toestand = "groen"
    sleep(20)
```

<!--
VOORDOEN, vervolg (0:25 tot 0:28). Wij doen: de klas zegt wat elke regel doet voordat ik het zeg.
Klik 1 (regel 11 tot en met 14): oversteken, hetzelfde patroon als oranje: actie V, 5 seconden wachten, dan herstel.
Klik 2 (regel 15 tot en met 19): herstel. Actie G, 4 seconden wachten. Regel 18 is nieuw: "Als iemand tijdens die 4 seconden op de knop drukt, onthoudt de micro:bit dat. Zonder deze regel zou de knop van seconde 11 in groen meteen oranje maken. Regel 18 wist die oude druk." Ik zeg: de knop doet in herstel niets, dus de code moet die druk ook wissen.
Klik 3 (regel 20): kort wachten per ronde, zodat de lus niet op volle snelheid draait.
Ik laat zien dat de code dezelfde vorm heeft in elke tak: actie, dan pijl (knop of sleep), dan de nieuwe toestand.
-->

---
clicks: 1
---

# Je voegt knipperen toe. Wat verander je?

Nieuwe toestand: knipperen, tussen oversteken en herstel.

<Keuze :opties="['Een elif-tak, en na oversteken ga je naar knipperen', 'Alleen een nieuwe elif-tak', 'Een tweede while-lus', 'Niets, dit is alleen tekenwerk']" :goed="0" />

<!--
CONTROLE 4 (0:28 tot 0:29), doel 3. De klas houdt de wisbordjes tegelijk omhoog.
Goed: A. Een nieuwe cirkel is een nieuwe tak, en de pijl van oversteken moet naar de nieuwe toestand wijzen (regel 14) en de nieuwe tak wijst zelf naar herstel.
Wie B kiest, vergeet dat de oude pijl moet veranderen: dan komt knipperen nooit aan de beurt. Ik laat dat zien op regel 14.
Wie C kiest, denkt dat elke toestand zijn eigen lus nodig heeft. Ik ga dan terug naar slide 10: één lus, één variabele.
Wie D kiest, ziet code als iets wat na het tekenen komt. Maar bij elke cirkel of pijl hoort een regel.
Heeft minder dan 80% het goed, dan schrijf ik samen met de klas de nieuwe tak op het bord.
-->

---
clicks: 1
---

# Je haalt regel 18 weg. Wat gaat er mis?

Tijdens herstel drukt iemand op de knop. `was_pressed()` is `True` als er sinds de vorige vraag is gedrukt.

```python {18}{lines:true,startLine:15}
    elif toestand == "herstel":
        display.show("G")
        sleep(4000)
        button_a.was_pressed()
        toestand = "groen"
```


<Keuze :opties="['Niets, de knop werkt hetzelfde', 'Na herstel wordt het meteen weer oranje', 'Het programma loopt vast', 'De knop werkt nooit meer']" :goed="1" />

<!--
CONTROLE 5 (0:29 tot 0:30), doel 3. De klas houdt de wisbordjes tegelijk omhoog.
Goed: B. Een druk tijdens herstel blijft onthouden en wordt gezien zodra het programma in groen weer naar de knop kijkt.
Wie A kiest, ziet niet dat was_pressed een geheugen heeft. Ik zeg wat er gebeurt zonder regel 18: het wordt al op 14,1 s oranje, in plaats van op 15 s.
Wie C of D kiest, denkt dat een fout in de code altijd een ramp is. Hier gebeurt precies wat de code zegt, alleen niet wat je bedoelde.
Heeft minder dan 80% het goed, dan doe ik nog één keer klik 2 van de vorige slide, nu met het moment van de druk (11 s) erbij.
-->

---
clicks: 3
---

# Samen: het trappenhuislicht

De lamp is uit. Na een druk op de knop brandt hij 25 seconden. Daarna knippert hij 5 seconden en gaat hij uit. Drukt iemand tijdens het knipperen op de knop, dan brandt hij weer 25 seconden.

| toestand | actie | gebeurtenis | volgende |
| --- | --- | --- | --- |
| uit | lamp uit | knop | aan |
| aan | lamp aan | <span v-click="1">25 s</span> | <span v-click="1">knipperen</span> |
| knipperen | lamp knippert | <span v-click="2">knop</span> | <span v-click="2">aan</span> |
| knipperen | lamp knippert | <span v-click="3">5 s</span> | <span v-click="3">uit</span> |

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:30 tot 0:35). Werkblad opdracht 1.
Ik doe de eerste rij voor: "Begin: de lamp is uit. Daar is een knop. Dan wordt het aan. Toestand uit, actie lamp uit, gebeurtenis knop, volgende aan."
Wij doen rij 2: de klas zegt wat in de lege vakjes moet en schrijft het op het werkblad. Bij aarzeling vraag ik: "Wat laat de lamp van toestand veranderen?" Klik 1 toont het antwoord (25 s, knipperen).
Jij doet: bij CONTROLE 6 schrijft iedereen het antwoord op het wisbordje en houdt het tegelijk omhoog: "Je zit in knipperen en de knop wordt ingedrukt. Naar welke toestand?" Klik 2: aan. Klik 3 toont de laatste rij (5 s, uit).
Wie "uit" schrijft, denkt dat de knop de lamp uitzet. Dan lees ik de beschrijving nog eens voor. Heeft minder dan 80% het goed, dan doe ik werkblad opdracht 1 nog eens samen met de klas.
Wat er nog niet bij komt: hoe je dit met sleep programmeert. Tijdens een sleep van 25 seconden luistert het programma niet naar de knop. Ik zeg alleen: "Dit diagram klopt, maar met sleep lukt de code niet. Waarom? Onthoud die vraag."
-->

---

# Werk nu zelf verder op het werkblad

- Havo maakt 2a, 2b en 3a
- Vwo maakt 2a tot en met 2d
- Werk eerst twee minuten zonder hulp
- Vast? Lees een hint onderaan

Thuis havo: 4. Vwo: 3, 4, 5. Klaar? Doe 4.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Begin pas als controle 4 tot en met 6 goed gingen.
Ik zeg de zes punten: wat (de route: havo 2a, 2b en 3a; vwo 2a tot en met 2d; vond je opdracht 1 lastig, begin daar), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint onderaan het blad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 4 met de computer).
Wie bij controle 4 tot en met 6 fout had, werkt eerst met mij aan opdracht 1. Tijdens het rondlopen vraag ik "Hoe controleer je dat?" en "Wat is je volgende stap?".
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
Opdracht 2 en 3 kunnen op papier (havo: 2a, 2b en 3a; vwo: 2a tot en met 2d, en opdracht 3 is huiswerk). Opdracht 4 en 5 (oversteek.py in de nagebootste micro:bit) zijn huiswerk, of in de les voor wie klaar is en een computer heeft. Leerlingen starten de computer pas op als ze klaar zijn met opdracht 2 en 3.
-->

---

# Wat neem je mee uit deze les?

1. Wat is het verschil tussen een toestand en een gebeurtenis?
2. Het systeem zit in "oversteken". Dan: knop, 5 s, knop. In welke toestand zit het?
3. Hoe wordt een toestand in code een tak?

<!--
EXIT-TICKET (0:46 tot 0:50). De klas schrijft de antwoorden op een briefje met naam erop en levert het in bij de deur.
Antwoorden: 1 Een toestand is wat het systeem onthoudt (met acties), een gebeurtenis is wat het in een andere toestand brengt (knop, sensor, tijd). Doel 1. 2 Herstel. Bij oversteken en bij herstel staat geen pijl voor de knop, dus beide drukken doen niets. Doel 2. 3 Een elif toestand == "naam" met de actie, en daarin een if of sleep per pijl, die de variabele toestand verandert. Doel 3.
Ik sorteer de briefjes na de les op vraag 3.
-->

---
layout: end
---

# Meten, beslissen, bijsturen

Volgende les: de regelkring

<!--
AFSLUITING (0:49). Vooruitblik op M2.2. Het voetgangerslicht beslist op een knop en op tijd. Maar een verwarming moet beslissen op een meting die steeds verandert. Daarvoor is een toestandsdiagram te grof: dat is de regelkring.
-->
