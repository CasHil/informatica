---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "G2.3 Het stopprobleem: wat geen computer kan"
info: Informatica havo/vwo, keuzethema G Algoritmiek, berekenbaarheid en logica, subdomein G2 Berekenbaarheid.
layout: cover
---

# Het stopprobleem

Kan een computer alles, als hij maar snel genoeg is?

<!--
Les G2.3. Vorige les: een Turingmachine programmeren (G2.2). Volgende les: practicum, een moeilijk probleem aanpakken (G2.4).
Klaarleggen: werkblad G2.3 (één per leerling), wisbordjes en stiften, briefjes voor het exit-ticket.
Deze les is vooral een redenering. Ik ga rustig: elke slide is één stap, en na vier stappen vraag ik iedereen iets.
-->

---
clicks: 1
---

# Wat doet deze machine op de band 101?

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | 0 | 0 | → | q0 |
| q0 | 1 | 1 | → | q0 |
| q0 | _ | _ | → | q0 |

<Keuze :opties="['Hij stopt na drie stappen', 'Hij stopt nooit', 'Hij loopt vast', 'Hij schrijft een 1']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit G2.2, opdracht 4: een machine met een foute laatste regel. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Daarna klik ik.
Goed: B. Na de 1 van 101 komt een leeg vakje. De derde regel zegt: laat leeg, ga naar rechts, blijf in q0. Dat herhaalt zich eindeloos. De machine stopt nooit.
Wie A kiest, denkt dat het einde van het getal het einde van de machine is. Wie C kiest, ziet niet dat er wel een regel is (de derde). Wie D kiest, verwart dit met plus één.
Vervolgvraag: "Is dit vastlopen?" Nee: bij vastlopen is er geen regel. Hier is er steeds een regel. Dat is het verschil, en dat hebben we vandaag nodig.
Tweede vraag mondeling, uit D1.7 (een eerdere unit): "Wat doet `while True: pass`?" Goed: de lus herhaalt eindeloos en doet niets. Dat heb ik straks nodig bij dwars. Ik kies een leerling met het naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen.
-->

---

# Stopt dit programma altijd?

```python
n = 6
stappen = 0
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    stappen = stappen + 1
```

Schrijf elk getal van `n` op. Begin met 6, kies dan zelf.

<!--
ONTDEKKEN (0:03 tot 0:07). Tweetallen, op een kladblaadje; het werkblad deel ik pas uit bij slide 16. Eerst samen n = 6 met de hand: 6, 3, 10, 5, 16, 8, 4, 2, 1. Acht stappen. Ik leg niet uit waarom het zo werkt; het programma is een recept: even, delen door twee; oneven, keer drie plus één.
Dan kiest elk tweetal een eigen n van 1 tot 20 en telt de stappen. Wie heeft de meeste stappen? Het verschil: sommigen krijgen er 3, anderen 20. De meeste stappen onder 20 zijn 20 (n = 18 en n = 19).
Ik zeg niet dat het het 3n+1-probleem heet en ook niet dat niemand het snapt. Ik loop rond en kijk of ze het goed uitrekenen (veel fouten bij oneven: 3n+1, niet 3(n+1)).
Vragen die helpen: "Stopt het altijd voor jouw getal?" (ja) "En voor het getal van je buur?" (ja) "Voor alle getallen?"
-->

---
clicks: 2
---

# Hoeveel stappen kost 27?

<Hagelsteen :starts="[6, 7, 27]" />

<!--
ONTDEKKEN (0:07 tot 0:10). Eerst n = 6 zien (klik 0: acht stappen, klopt met jullie papier). Klik 1: n = 7, zestien stappen. Voor klik 2 vraag ik: "Voorspel n = 27: meer of minder dan 30 stappen?" Handen op. Dan klik 2: 111 stappen, en het getal gaat omhoog tot 9232 voor het zakt naar 1.
Ik zeg waarop de klas let: het aantal stappen en hoe hoog n komt. Een leerling zegt wat hij ziet: je kunt het aantal stappen niet van tevoren raden.
Ik zeg: "Een klein getal, honderdelf stappen, en je ziet geen patroon." Pas daarna zeg ik dat zo'n kleine verandering in n een heel ander aantal stappen geeft.
Ik leg niet uit waarom. Dat is niet nodig.
-->

---
clicks: 1
---

# Stopt dit programma voor elk getal?

<Keuze :opties="['Ja, dat is bewezen', 'Nee, dat is bewezen', 'Dat hangt van de computer af', 'Niemand weet het']" :goed="3" />

<!--
ONTDEKKEN (0:10 tot 0:11). Voorspelling, geen controle van begrip. De klas gebruikt de wisbordjes.
Goed: D. Dit programma heet het 3n+1-probleem (of het Collatz-vermoeden). Computers hebben het nagekeken voor een enorme hoeveelheid getallen (ruim 10 tot de macht 20), en elk getal kwam bij 1 uit. Maar bewezen is het niet, en niemand heeft een getal gevonden dat niet stopt. Bron: D. Barina, Improved verification limit for the convergence of the Collatz conjecture, J. Supercomputing 81, 810 (2025).
Wie A kiest, kent de uitkomst van de computertests en denkt dat dat een bewijs is. Wie B kiest, verzint een tegenvoorbeeld dat er niet is. Wie C kiest, denkt dat de computer het antwoord bepaalt.
Ik zeg: "Stel dat je een getal had waarop het programma na een uur nog bezig is. Wat weet je dan?" Ik laat de vraag hangen. Het antwoord komt bij controle 2.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen waarom een uur wachten niet werkt
- Het bewijs met `dwars` navertellen
- Te traag en onmogelijk uit elkaar houden

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de ontdekking: jullie hebben de vraag zelf al gevoeld.
Waarom dit ertoe doet: vandaag leer je iets wat geen enkele computer ooit kan, hoe snel of slim hij ook is. Dat is een van de mooiste uitkomsten van de informatica, en je kunt het zelf nareden. Het verklaart ook waarom er geen perfecte bugzoeker bestaat.
Elk doel heeft een werkwoord en zegt hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Doel 1 wordt gecontroleerd bij controle 1 en 2 en in het exit-ticket (vraag 1). Doel 2 bij controle 3 en 4 en in vraag 2. Doel 3 bij controle 5 en 6 en in vraag 3.
-->

---

# Stel dat er een programma `stopt` bestaat

```python
stopt(programma, invoer)
# True:  programma(invoer) stopt ooit
# False: programma(invoer) gaat eeuwig door
```

Het geeft altijd `True` of `False`. Nooit "weet ik niet".

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: de vraag precies maken. We zoeken een programma stopt dat voor elk programma en elke invoer na korte tijd zegt: True of False. Niet "misschien", niet "ik ben nog bezig".
Ik zeg: "Zo'n programma zou een droom zijn: een bugzoeker die elke eeuwige lus vindt."
Wat ik niet laat zien: een echte stopt voor een bepaald soort programma's (zonder lus). Dat komt aan het eind.
CONTROLE 1 (wisbordje, doel 1): "Is de vraag 'hoeveel stappen kost 3n+1 bij n = 6?' het stopprobleem, ja of nee?" Goed: nee, bij één getal reken je dat gewoon uit; het stopprobleem gaat over alle programma's en invoeren.
-->

---
clicks: 1
---

# Waarom is "wacht een uur" geen stopt?

<Keuze :opties="['Het kost te veel stroom', 'Het werkt alleen voor Python', 'Na een uur nee zeggen kan fout zijn: hij stopt misschien later', 'Het zegt altijd ja']" :goed="2" />

<!--
CONTROLE 2 (0:14 tot 0:15), doel 1. Eerst schrijft de klas, dan gaan de bordjes omhoog en daarna klik ik. Het voorstel: draai het programma een uur, en zeg "nee" als het dan nog bezig is.
Goed: C. Een programma dat na 61 minuten stopt, krijgt "nee", en dat is fout. Een uur wachten is geen bewijs; en ook geen jaar.
Wie A kiest, vindt het een kwestie van tijd en geld. Wie B kiest, haalt de taal erbij. Wie D kiest, heeft de regel verkeerd om (het zegt "nee" als het nog bezig is).
Heeft minder dan 80% het goed, dan ga ik terug naar slide 4: n = 27 duurde 111 stappen. Had je na 50 stappen "nee" gezegd, dan had je het mis gehad.
-->

---

# Een programma is ook tekst

```python
tekens = 0
with open("tel.py", encoding="utf-8") as bestand:
    for regel in bestand:
        tekens = tekens + len(regel)
print(tekens, "tekens")
```

Dit programma leest zijn eigen bestand.

<!--
UITLEG stap 2 (0:15 tot 0:17). Eén nieuw idee: een programma mag een programma als invoer krijgen, ook zichzelf. Een programma is tekst en tekst is invoer. Voorbeeld: een tekstverwerker kan zijn eigen bestand openen. Hier leest `tel.py` zichzelf, regel voor regel (D1.18), en telt de tekens.
Ik vraag: "Waar staat het programma dan?" In het bestand tel.py. De invoer is gewoon de tekst van dat bestand.
Dit hebben we nodig voor het bewijs: straks geven we een programma zichzelf als invoer. Ik zeg nu nog niet waarom. Bij G2.1 en G2.2 stond de machine als regels op papier; die regels zijn ook tekst.
Voor vwo, mondeling: Turing bedacht in 1936, op papier, een machine die een andere machine als tekst op de band leest en nadoet. Dat is de gedachte van een computer die programma's uitvoert.
Toepassing op het wisbordje: "Kan een spellingscontrole zijn eigen broncode als tekst nakijken, ja of nee?" Goed: ja, want broncode is ook tekst.
-->

---
clicks: 2
---

# Dwars: doe precies het tegenovergestelde

```python
def dwars(programma):
    if stopt(programma, programma):
        while True:
            pass
    # anders stopt dwars meteen
```

<p v-click>Zegt <code>stopt</code> True? Dan gaat <code>dwars</code> eeuwig door.</p>
<p v-click>Zegt <code>stopt</code> False? Dan stopt <code>dwars</code> meteen.</p>

<!--
UITLEG stap 3 (0:17 tot 0:19). Eén nieuw idee: dwars. Stel dat stopt bestond. Dan kunnen we dit schrijven. Het programma vraagt aan stopt: stopt `programma` als je het zichzelf geeft? Zegt stopt "ja, stopt", dan blijft dwars eeuwig doorgaan (`while True: pass` doet niets, eindeloos). Zegt stopt "nee", dan stopt dwars meteen.
Ik zeg erbij: "Dwars doet altijd het tegenovergestelde van wat stopt voorspelt over het programma zelf."
Dit is geen werkend programma: het bestaat alleen als stopt bestaat. We doen een gedachte-experiment.
Met klik 1 komt het eerste bijschrift, met klik 2 het tweede.
-->

---
clicks: 1
---

# stopt(p, p) zegt True. Wat doet dwars(p)?

<Keuze :opties="['Hij gaat eeuwig door', 'Hij stopt meteen', 'Hij loopt vast', 'Dat weet je niet']" :goed="0" />

<!--
CONTROLE 3 (0:19 tot 0:20), doel 2. De klas gebruikt de wisbordjes, daarna klik ik.
Goed: A. stopt zegt True: p stopt. Dan voert dwars de lus uit (`while True`) en gaat eeuwig door.
Wie B kiest, leest het programma verkeerd: bij True komt de lus. Wie C kiest, haalt vastlopen en eeuwig doorgaan door elkaar (G2.2, opdracht 4). Wie D kiest, ziet niet dat dit uit het programma volgt.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 10 en lees ik de twee bijschriften nog eens, met een voorbeeld p erbij.
-->

---
clicks: 7
---

# Wat doet dwars(dwars)?

<Tegenspreker />

<!--
VOORDOEN (0:20 tot 0:24). Eén klik per denkstap. Ik vraag steeds eerst: "Wat volgt hieruit?" en laat een leerling antwoorden. Dan klik ik. Dit is de kern van de les.
Klik 0: "We geven dwars zichzelf als invoer. Dwars is zelf een programma, dus dat mag. We vragen aan stopt: stopt dwars(dwars)? Er zijn twee mogelijke antwoorden. We proberen ze allebei."
Klik 1: "Stel dat stopt 'ja' zegt: dwars(dwars) stopt."
Klik 2: "Maar kijk wat dwars doet als stopt 'ja' zegt: de lus. Dwars(dwars) gaat eeuwig door."
Klik 3: "Dat spreekt zichzelf tegen. Stopt zei dat hij stopt, en hij gaat eeuwig door. Dus 'ja' kan niet het antwoord zijn."
Klik 4: "Dan misschien 'nee': dwars(dwars) gaat eeuwig door."
Klik 5: "Maar kijk wat dwars doet als stopt 'nee' zegt: hij slaat de lus over en stopt meteen."
Klik 6: "Weer een tegenspraak. Stopt zei dat hij eeuwig doorgaat, en hij stopt."
Klik 7: "Geen van beide antwoorden klopt. Dus stopt kan niet bestaan. Er is geen programma dat dit voor elk programma en elke invoer goed zegt. Geen enkele computer, hoe snel ook."
Ik zeg waarop de klas let: wat dwars doet bij ja en wat bij nee. Een leerling verklaart waarom beide antwoorden tot een tegenspraak leiden.
Ik zeg ook: "De fout zit niet in dwars. Dwars volgt direct uit stopt. De enige aanname was dat stopt bestaat. Die aanname is dus fout."
-->

---
clicks: 1
---

# stopt zegt "nee" voor dwars(dwars). Wat doet dwars echt?

<Keuze :opties="['Hij gaat eeuwig door', 'Hij stopt meteen', 'Hij loopt vast', 'Dat hangt van de computer af']" :goed="1" />

<!--
CONTROLE 4 (0:24 tot 0:25), doel 2. De klas gebruikt de wisbordjes, daarna klik ik.
Goed: B. stopt zegt "nee", dus (volgens het programma) slaat dwars de lus over en stopt meteen. Dan had stopt "ja" moeten zeggen: de tegenspraak van de rechterkolom.
Wie A kiest, gelooft het antwoord van stopt (nee = eeuwig) en niet het programma dwars. Wie C kiest, haalt vastlopen erbij. Wie D kiest, denkt dat het van de machine afhangt: het hangt alleen af van het programma.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 12, doe ik klik 4 tot en met 6 nog een keer en zegt een leerling de stappen.
-->

---
clicks: 3
---

# Onberekenbaar is meer dan te traag

<table>
<thead><tr><th>Soort</th><th>Voorbeeld</th><th>Kan een programma het?</th></tr></thead>
<tbody>
<tr v-click="1"><td>Makkelijk</td><td>Een lijst sorteren</td><td>Ja, snel</td></tr>
<tr v-click="2"><td>Te traag</td><td>Kortste route langs 40 steden</td><td>Ja, maar het duurt veel te lang</td></tr>
<tr v-click="3"><td>Onberekenbaar</td><td>Stopt dit programma?</td><td>Nee, geen enkel programma kan dit voor alle programma's</td></tr>
</tbody>
</table>

<!--
UITLEG stap 4 (0:25 tot 0:27). Eén nieuw idee: onberekenbaar. Een probleem is onberekenbaar als er geen enkel programma bestaat dat het voor alle invoer goed oplost, hoe lang je ook wacht.
Het verschil met G1: het handelsreizigersprobleem is wel berekenbaar. Er is een programma (alles proberen), het is alleen te traag. Het stopprobleem is erger: er is geen programma. Dat blijft zo, ook als computers duizend keer sneller worden.
Wat het niet zegt: dat niets over programma's te voorspellen is. Voor een programma zonder lus weet je dat het stopt, voor een programma met alleen `while True` ook. Het gaat om een programma dat voor alle programma's werkt. Zo zijn er veel gevallen waarin je het wel kunt zeggen.
Wat ik niet laat zien: andere onberekenbare problemen (ik zeg alleen dat er meer zijn, bijvoorbeeld of twee programma's hetzelfde doen).
-->

---
clicks: 1
---

# Wat betekent "onberekenbaar"?

<Keuze :opties="['Nog niemand is slim genoeg', 'Het duurt te lang', 'Het werkt alleen op oude computers', 'Er komt nooit een programma dat het altijd kan']" :goed="3" />

<!--
CONTROLE 5 (0:27 tot 0:28), doel 3. De klas gebruikt de wisbordjes, daarna klik ik.
Goed: D. Het bewijs sluit uit dat zo'n programma ooit bestaat.
Wie A kiest, denkt dat het een kwestie van wachten op een slimme programmeur is. Wie B kiest, haalt onberekenbaar en te traag door elkaar (G1). Wie C kiest, denkt dat het aan de machine ligt.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 14: de laatste rij zegt "geen enkel programma kan dit voor alle programma's". Ik vraag: "Wat is het verschil met de tweede rij?"
-->

---
clicks: 3
---

# Makkelijk, te traag of onmogelijk?

Schrijf per vraag M, T of O op.

<table>
<thead><tr><th>Vraag</th><th>Antwoord</th></tr></thead>
<tbody>
<tr><td>Staat er <code>while True</code> in dit programma?</td><td><span v-click="1">Makkelijk: zoek in de tekst</span></td></tr>
<tr><td>Wat is de beste rugzak uit 100 voorwerpen?</td><td><span v-click="2">Te traag: veel te veel rugzakken</span></td></tr>
<tr><td>Is dit programma ooit klaar, welk programma je ook geeft?</td><td><span v-click="3">Onmogelijk voor alle programma's</span></td></tr>
</tbody>
</table>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:28 tot 0:32), doel 3. Nu deel ik het werkblad uit: dit is opdracht 2. Per rij schrijft iedereen op het wisbordje M (makkelijk), T (te traag) of O (onmogelijk) en houdt het op mijn teken omhoog. Dan klik ik.
Ik doe rij 1 (hardop): "Staat er `while True`? Dat is zoeken in tekst. Ik hoef het programma niet uit te voeren. Makkelijk." Dit is het verschil tussen kijken naar wat er staat en uitrekenen wat het doet.
Wij doen rij 2 op het wisbordje; ik help met een vraag ("Bestaat er een programma dat het kan uitrekenen, of niet?"): te traag (G1.4: bij 100 voorwerpen zijn er 2^100, ongeveer 10^30, rugzakken). Wie O kiest, haalt onberekenbaar en te traag door elkaar: er bestaat wel een programma.
Jij doet rij 3: de klas antwoordt: onmogelijk. Wie T kiest, denkt dat het een kwestie van tijd is: een uur wachten is geen antwoord (controle 2).
Ik ga door als ongeveer 80% rij 2 en 3 goed heeft. Anders ga ik terug naar slide 14.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: 3, 4, 5ab. Vwo: 3, 4, 6abc
- Eerste twee minuten: geen hulp
- Vast? Eerst je buur, dan ik
- Klaar? Schrijf de functie van 7c op papier

Thuis havo: 5c, 7a en 7b. Thuis vwo: 5, 6d, 7a en 7b.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:32 tot 0:44). Begin pas als controle 5 en 6 goed gingen.
Opdracht 2 (makkelijk, te traag of onmogelijk) hebben ze net samen gedaan. Wie nog twijfelt, begint bij opdracht 3.
Tijdsindeling, 12 minuten met opstarten: havo opdracht 3 vier minuten, opdracht 4 vier minuten, opdracht 5 drie minuten. Vwo: opdracht 3 drie minuten, opdracht 4 drie minuten, opdracht 6 vijf minuten. Alles op papier.
Ik zeg de zes punten: wat (de route), hoe (alleen, op papier, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de buur, dan ik), het werk (ik kijk mee, geen cijfer; wat niet af is, is huiswerk) en klaar (de functie van 7c op papier).
Tijdens het rondlopen vraag ik "Hoe controleer je dat?" of "Welke aanname maak je hier?".
Wat niet af is, is huiswerk (zie lesplan). Opdracht 7 (Python) is huiswerk en heeft een computer nodig.
Gingen controle 5 en 6 slecht, dan doe ik opdracht 4 nog een keer klassikaal. Wie bij controle 5 of 6 fout had, werkt eerst met mij aan opdracht 3.
-->

---

# Wat neem je mee uit deze les?

1. Waarom kun je het stopprobleem niet oplossen door een uur te wachten?
2. `stopt` zegt True over `dwars(dwars)`. Waar zit de tegenspraak?
3. Noem iets wat onmogelijk is en iets wat alleen te traag is.

<!--
EXIT-TICKET (0:44 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoord 1 (doel 1): na een uur "nee" zeggen kan fout zijn, want het programma kan later nog stoppen. Je weet pas dat hij eeuwig doorgaat als je het bewijst.
Antwoord 2 (doel 2): dwars gaat dan eeuwig door, terwijl stopt zei dat dwars(dwars) stopt: een tegenspraak. Zo komt er voor beide antwoorden een tegenspraak. De fout zit in de aanname dat stopt bestaat.
Antwoord 3 (doel 3): onmogelijk: het stopprobleem. Te traag: de kortste route langs veel steden, alles proberen (G1).
Na de les noteer ik per vraag het percentage goed en fout. Ik sorteer de briefjes op vraag 2: wie geen tegenspraak kan noemen, spreek ik de volgende les kort aan (ik neem slide 12 dan nog een keer door).
-->

---
layout: end
---

# Wat kun je nog wel doen?

Volgende les: een moeilijk probleem aanpakken

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik. Het stopprobleem is onmogelijk voor alle programma's. Maar in de praktijk zijn er moeilijke problemen die je wel op een slimme manier kunt aanpakken. Dat gaan we in G2.4 doen. Ik beloof niet meer dan dat: G2.4 is een practicum.
-->
