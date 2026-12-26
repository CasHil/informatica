---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "L1.5 Practicum: je eigen protocol ontwerpen"
info: Informatica vwo, keuzethema L Netwerken, subdomein L1 Netwerkcommunicatie.
layout: cover
---

# Practicum: je eigen protocol ontwerpen

Komt je bericht aan als de post tegenwerkt?

<!--
Les L1.5, alleen vwo. Vorige les: L1.4 Drukte op het netwerk Volgende les in het thema: L2.1 IP-adressen en routes.
Klaarleggen: per tweetal een dobbelsteen, zes strookjes (0 Yara, 1 kom, 2 vanavond, 3 om, 4 zeven, 5 uur) en twee lege strookjes voor de bevestigingen; potlood en gum; wisbordjes; werkblad L1.5; exit-tickets.
Op de computers: kanaal.py en protocol.py in dezelfde map (zie lesplan, Materiaal). Nog niet openen: dat gebeurt op slide 9.
-->

---
clicks: 1
---

# Geen bevestiging voor pakketje&nbsp;3. Wat doet de zender?

<Keuze :opties="['Eindeloos wachten', 'Alles opnieuw sturen', 'Alleen pakketje 3 opnieuw sturen', 'Stoppen']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Opener, traceervraag uit D1.16, mondeling: ik schrijf op het bord `d = {}`, `d[2] = "a"`, `d[2] = "b"`, `print(len(d))`. "Wat drukt dit af?" Wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: 1, want het tweede `d[2]` overschrijft het eerste. Wie 2 zegt, denkt dat een dictionary alles bewaart; ik laat het stap voor stap op het bord zien. Ik gebruik dit bij de ontvanger op slide 12.
CONTROLE 1: iedereen schrijft een letter en op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C, zoals in L1.3 (slide 8). Wie B kiest, stuurt te veel. Ik vraag dan: "Wat kost dat?" Dat getal komt straks terug.
Heeft minder dan 80% het goed, dan herhaal ik één minuut L1.3 slide 8.
Na de klik zeg ik: "Jullie weten wat je doet als iets kwijtraakt. Vandaag bedenken jullie zelf alle regels en testen we of ze het slechte weer overleven."
-->

---
layout: statement
---

# Verzin regels voor een slechte post

Werk met z'n tweeën. Schrijf hoogstens drie regels op een strookje.

<!--
ONTDEKKEN (0:03 tot 0:05). Ik leg het spel uit met de volgende slide en deel dobbelstenen en strookjes uit.
Tweetallen: zender en ontvanger. Eerst twee minuten regels bedenken: hoogstens drie regels op een strookje, voor zender én ontvanger.
Ik zeg niet welke regels nodig zijn.
-->

---

# De dobbelsteenpost

- Zender: hoogstens drie strookjes per ronde
- De ontvanger dobbelt: 1 of 2 is kwijt
- Stuurt de ontvanger iets terug? Dobbel ook
- Zender: zeg klaar als alles binnen is

<!--
ONTDEKKEN (0:05 tot 0:09). Spelen, vier minuten. De ontvanger dobbelt voor elk strookje dat hij krijgt; de zender dobbelt voor elke bevestiging die hij krijgt.
De ontvanger dobbelt achter een boek en zegt niet of het strookje kwijt is. Voor een bevestiging schrijft hij het nummer met potlood op een leeg strookje. Daarna gumt hij het uit en gebruikt hij het strookje opnieuw.
Ik tel alle strookjes en bevestigingen die op tafel komen, ook de kwijte. Is het bericht compleet bij "klaar", dan telt het getal. Anders is het mislukt.
Ik loop rond en luister welke regels ze kiezen. Ik grijp niet in. Vragen die ik stel: "Wat doet de ontvanger als hij hetzelfde strookje twee keer krijgt?" "Hoe weet de zender dat hij klaar is?"
-->

---
layout: statement
---

# Eén keer geluk bewijst niets

<!--
ONTDEKKEN (0:09 tot 0:12). Nabespreking, drie minuten. Ik vraag het getal van een paar tweetallen en schrijf op het bord: wie slaagde, wie had de minste strookjes, welke regels ze hadden.
Verwacht: nummers; de ontvanger meldt wat binnen is; de zender stuurt alleen opnieuw wat niet gemeld is.
Ik vraag: "Wie heeft geluk gehad? Zou jullie regels het de tweede keer ook halen?"
Dan zeg ik: "Een computer speelt dit spel twintig keer in een tel. Zo testen we jullie protocol."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een zender en een ontvanger programmeren
- Twee protocollen vergelijken met getallen
- In een mislukte test de fout vinden

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na het spel: de leerlingen hebben het idee dan al zelf gevonden.
Waarom dit ertoe doet: een protocol bedenken is makkelijk. Een protocol dat het slechte weer overleeft is het echte werk. Zo snap je waarom echte protocollen, zoals TCP uit L1.2, bevestigingen, time-outs en vensters hebben.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Controle na afloop: doel 1 hoort bij controle 4, doel 2 bij controle 5 en doel 3 bij het exit-ticket.
-->

---
clicks: 3
---

# Dit protocol stuurt één keer en zwijgt

<Ronden protocol="start" />

<!--
UITLEG stap 1 (0:13 tot 0:15). De klas voorspelt eerst: "Wat gebeurt er als het kanaal een paar woorden kwijtraakt?" Dan klik ik.
Klik 1: de zender stuurt alle zes en doet dan niets meer. Klik 2: woord 1 en 4 zijn kwijt. De ontvanger zegt niets, de zender weet van niets.
Klik 3: ook na honderd rondes blijven er gaten. Daarna gaan we door naar de vraag op de volgende slide.
-->

---
clicks: 1
---

# Wat ontbreekt er in dit protocol?

<Keuze :opties="['Nummers op de pakketjes', 'Bevestigen en opnieuw sturen', 'Sneller sturen', 'Een beter kanaal']" :goed="1" />

<!--
CONTROLE 2 (0:15 tot 0:16). Wisbordjes, tegelijk omhoog.
Goed is B: zonder bevestiging weet de zender niet wat er ontbreekt.
A: de nummers zitten er al op; het gaat om wat er met de nummers gebeurt. C: sneller sturen verandert niets aan het verlies. D: een protocol moet juist werken met een slecht kanaal.
Heeft minder dan 80% het goed, dan laat ik slide 7 klik 2 nog eens zien en vraag ik: "Wat weet de zender nu?"
-->

---
class: code-compact
clicks: 1
---

# Jij schrijft twee functies, het kanaal doet de rest

```python
def zender(staat, ronde, bevestigd):
    ...    # geef [(nummer, tekst), ...] terug

def ontvanger(staat, aangekomen):
    ...    # geef [nummer, ...] terug

test_alles(zender, ontvanger)
```

<div v-click>

Open protocol.py en draai het. Je ziet dan: wisselvallig: goed aangekomen 0 van 20.

</div>

<!--
UITLEG stap 2 (0:16 tot 0:18). Leerlingen openen protocol.py (kanaal.py staat in dezelfde map) en draaien het. Wat zij zien klopt met wat de animatie net liet zien: het startprotocol haalt alleen "rustig".
Ik leg uit: de zender krijgt elke ronde de bevestigingen van de vorige ronde en geeft een lijst (nummer, tekst) terug. De ontvanger krijgt de pakketjes die aankwamen en geeft een lijst nummers terug: wat hij bevestigt.
"staat" is een dictionary die je zelf bijhoudt; "klaar" zet je op True als je vindt dat alles binnen is. De test draait twintig keer met ander geluk.
Dan klik ik: dit is de verwachte uitkomst bij wisselvallig. Wie iets anders ziet, heeft de bestanden niet in dezelfde map.
-->

---
clicks: 9
---

# Bevestigen, en alleen opnieuw sturen wat ontbreekt

<Ronden protocol="bevestiging" />

<!--
VOORDOEN, hardop denken (0:18 tot 0:21). Bij elke klik hoort één denkstap. Vóór klik 1 vraag ik: "Wat ziet de zender als er in ronde 2 niets terugkomt?" De klas voorspelt per klik en let op wat open blijft staan. Na klik 8 verklaart een leerling waarom de ontvanger het dubbele pakketje toch bevestigt.
Klik 1: ronde 1, alles open, alles gaat heen. Klik 2: 0, 2, 3 en 5 komen aan; de bevestiging van 3 raakt kwijt. Klik 3: de zender heeft ok voor 0, 2 en 5; alleen 1, 3 en 4 gaan opnieuw.
Klik 4: 4 is weer kwijt; de ontvanger bevestigt 3 toch nog een keer, nu komt het aan. Klik 5: alleen 4 staat open. Klik 6: 4 is binnen, het bericht is compleet, maar de bevestiging raakt kwijt.
Klik 7: de zender weet niet of pakketje of bevestiging kwijt is en stuurt 4 nog eens. Klik 8: de ontvanger krijgt 4 voor de tweede keer en bevestigt opnieuw. Klik 9: niets open, nu zegt de zender klaar: negentien berichten voor zes woorden.
-->

---
clicks: 1
---

# Pakketje 4 komt dubbel. Wat doet de ontvanger?

<Keuze :opties="['Niets: hij heeft het al', 'Het woord nog eens in het bericht zetten', 'Alles weggooien en opnieuw beginnen', 'Opnieuw bevestigen']" :goed="3" />

<!--
CONTROLE 3 (0:21 tot 0:22). Wisbordjes, tegelijk omhoog.
Goed is D: de eerste bevestiging was misschien kwijt. A: dan wacht de zender eindeloos. B: het nummer is de plek in het bericht; hetzelfde nummer overschrijft zichzelf. C: onnodig.
Heeft minder dan 80% het goed, dan laat ik klik 6 tot 8 van slide 10 nog eens zien en vraag ik wat er met de bevestiging was.
-->

---
class: code-compact
---

# Ik doe de ontvanger

```python {all|3-5|6}{lines:true}
def ontvanger(staat, aangekomen):
    bevestigingen = []
    for nummer, tekst in aangekomen:
        staat["binnen"][nummer] = tekst
        bevestigingen.append(nummer)
    return bevestigingen
```

<!--
BEGELEIDE INOEFENING, ik doe (0:22 tot 0:24). Leerlingen typen mee in protocol.py.
Ik loop de code regel voor regel na en noem de waarden hardop. Haakt een leerling af, dan ga ik terug naar de klik van slide 10 die bij de regel hoort en laat hem de waarden van `binnen` en `bevestigingen` zeggen. Ik zeg erbij: dit is dezelfde animatie als slide 10, nu als code.
Ik zeg hardop: "De ontvanger krijgt een lijst pakketjes. Voor elk pakketje bewaar ik het woord onder zijn nummer. Een tweede keer overschrijft hetzelfde nummer, dat kan geen kwaad. En ik zet het nummer in de lijst bevestigingen. Die geef ik terug op regel 6."
Let op: ook een pakketje dat al binnen was, wordt bevestigd. Dat is precies wat controle 3 vroeg.
-->

---
class: code-compact
---

# Wij doen de zender

```python {all|2-3|4-6|7-8|9-12}{lines:true}
def zender(staat, ronde, bevestigd):
    if ronde == 1:
        staat["open"] = list(range(len(staat["stukken"])))
    for nummer in bevestigd:
        if nummer in staat["open"]:
            staat["open"].remove(nummer)
    if not staat["open"]:
        staat["klaar"] = True
    uit = []
    for nummer in staat["open"]:
        uit.append((nummer, staat["stukken"][nummer]))
    return uit
```

<!--
BEGELEIDE INOEFENING, wij doen (0:24 tot 0:27). Per klik vraag ik de klas welke zin van de animatie dit is. Ik loop de code regel voor regel na en noem de waarden van `open` en `bevestigd` hardop; haakt een leerling af, dan ga ik terug naar de klik van slide 10.
Regel 2 en 3: in ronde 1 staat alles open. Regel 4 tot en met 6: haal weg wat bevestigd is. Regel 5 is nodig: een bevestiging kan twee keer komen en remove geeft anders een ValueError.
Regel 7 en 8: staat er niets meer open, dan ben ik klaar. Regel 9 tot en met 12: stuur wat nog open staat.
Nieuw voor de klas: `remove` haalt één waarde uit een lijst weg; dat zeg ik in één zin.
Ik los opstartproblemen (Thonny, bestanden niet in dezelfde map) nu op.
-->

---
clicks: 1
---

# Jij doet: draai test_alles

Wat staat er bij wisselvallig? Schrijf het op je wisbordje.

<div v-click>

**wisselvallig: goed aangekomen 20 van 20**

</div>

<!--
CONTROLE 4 (0:27 tot 0:29). Iedereen draait test_alles en schrijft het getal bij wisselvallig op het wisbordje. Op mijn teken tegelijk omhoog.
Verwacht: 20 van 20 (ongeveer 6,5 rondes en 44 berichten). Dit is doel 1 en milestone M1.
Wie 0 van 20 heeft, laat ik eerst naar de returns van beide functies kijken. Wie een TypeError ziet ('NoneType' is not iterable): een functie geeft niets terug.
Wie 20 van 20 heeft, kijkt alvast naar de regel van druk: 51 berichten. Dat getal is de aanleiding voor de volgende vraag.
-->

---
clicks: 1
---

# Twee protocollen op kanaal druk. Welk kies je?

```
P   goed 20 van 20   rondes 6,6   verstuurd 51,0
Q   goed 20 van 20   rondes 6,6   verstuurd 33,6
```

<Keuze :opties="['Q: even snel, veel zuiniger', 'P: stuurt meer, dus betrouwbaarder', 'Even goed: beide halen 20 van 20', 'Geen: ik test eerst nog eens']" :goed="0" />

<!--
CONTROLE 5 (0:29 tot 0:30). Wisbordjes, tegelijk omhoog.
Goed is A: eerst "goed aangekomen" (gelijk), dan rondes (gelijk), dan het aantal berichten. B: meer sturen is geen betere betrouwbaarheid, beide zijn 20 van 20. C: de berichten tellen ook. D: twintig runs met vaste dobbelzaden is genoeg, het verschil is groot.
Dit is doel 2. Heeft minder dan 80% het goed, dan laat ik eerst de eerste twee kolommen samen vergelijken en dan de derde.
Dan zeg ik: "Jullie protocol is P. Op de volgende slide ga je het Q maken."
-->

---

# Nu jij: drie mijlpalen

- Basis: opdracht 2 en 3
- Verdieping: opdracht 2a-c en 4a-c
- Eerst twee minuten zonder hulp
- Vast? Hint, buur, dan ik

Klaar? Opdracht 5. Thuis basis: 4. Thuis verdieping: 3, 5 en de rest van 2 en 4.

<Timer :minuten="14" />

<!--
ZELFSTANDIG WERKEN. 0:30 tot 0:31: controle 6a en 6b. 0:31 tot 0:45: werken. Begin pas als controle 4 en 5 goed gingen. Gingen ze niet goed, dan doe ik opdracht 1c en 1d klassikaal en kort ik de tijd in tot 10 minuten (opdracht 2d en 3 vervallen).
Mijlpaal 1 is 20 van 20 op wisselvallig, mijlpaal 2 is 20 van 20 op druk met minder dan 40 berichten, mijlpaal 3 is hetzelfde op ver weg, met time-out.
Eerst twee wisbordvragen. Ik zeg: "Het aantal pakketjes per ronde heet het venster." Controle 6a: "Venster 3: mag de zender in één ronde vier pakketjes sturen, ja of nee?" Goed is nee. Controle 6b: "Time-out 3: de zender wacht één ronde zonder bevestiging. Stuurt hij nu opnieuw, ja of nee?" Goed is nee: hij wacht drie rondes.
Ik zeg de zes punten: wat (de route en de mijlpalen), hoe (in het tweetal, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achter op het werkblad, dan de buur, dan ik), het werk (ik teken mijlpalen af; huiswerk doe je thuis) en klaar (opdracht 5). De mijlpalen staan op het werkblad.
Ik loop langs, begin bij leerlingen die bij controle 4 twijfelden, en teken af. Wie onder de 80% bleef, werkt eerst met mij aan opdracht 1c en 1d. Ik vraag "Wat is je volgende stap?" of "Hoe controleer je dat?" en ik geef geen cijfer: M1 (al klaar), M2 (druk 20 van 20 en minder dan 40 berichten), M3 (ver weg, verdieping).
Over het venster zeg ik dat dit het aantal pakketjes per ronde is waar L1.4 over ging ("hoeveel de afzender per ronde stuurt"). Hint bij vastlopen op druk: de zender kan minder per ronde sturen met staat.get("venster", 99). De lus uit opdracht 2c laat zien welk venster het zuinigst is.
Hint bij ver weg: hoe lang is een pakketje met zijn bevestiging onderweg? Dat is de time-out.
Wie klaar is: opdracht 5. De rest is huiswerk (basis 12 minuten, verdieping ongeveer 20 minuten).
-->

---

# Wat neem je mee uit deze les?

1. Test op wisselvallig: 0 van 20. Wat kan ontbreken?
2. Kies R of S en leg uit waarom
3. Wat snap je nog niet helemaal?

R: 14 van 20, 38 berichten. S: 20 van 20, 51 berichten.

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoord vraag 1: bevestigingen of opnieuw sturen (doel 3). Antwoord vraag 2: S. Kijk eerst hoe vaak het aankomt, daarna pas naar de kosten (doel 2). Doel 1 is gecontroleerd bij controle 4.
Na de les noteer ik per vraag het percentage goed. Antwoorden als "het kanaal is slecht" of "Python" laten zien dat de leerling de testregel niet kan lezen; die leerling begint met opdracht 3.
-->

---
layout: end
---

# Eerst betrouwbaar, dan zuinig

Practicum L1.5

<!--
AFSLUITING (0:49 tot 0:50). Eén zin: een protocol toets je aan slecht weer, met getallen, vaak. Geen vooruitblik op een specifieke les. De klas ruimt op: wisbordjes en dobbelstenen terug.
-->
