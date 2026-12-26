---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "I2.3 Hoe een neuraal netwerk werkt"
info: Informatica havo/vwo, thema I Cognitive computing, subdomein I2 Kenmerken.
layout: cover
---

# Hoe een neuraal netwerk werkt

Kan één neuron elke puzzel oplossen?

<!--
Les I2.3. Vorige les: I2.2 Leren van voorbeelden, een lijn door punten. Volgende les: I2.4 Een AI-model trainen en testen.
Klaarleggen: wisbordjes en stiften, werkblad I2.3 (één per leerling, pas uitdelen bij slide 3), exit-tickets.
-->

---
clicks: 1
---

# Wat voorspelt dit model voor x = 1?

Het model heeft a = 2 en b = −3.

<Keuze :opties="['5', '−1', '1', '−5']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit I2.2: een model met twee knoppen, voorspeld = a · x + b.
Iedereen schrijft een letter op het wisbordje. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. 2 maal 1 is 2, min 3 is min 1. Wie A kiest, telt de min bij b niet mee (2 + 3). Wie C kiest, rekent 2 · 1 − 3 verkeerd of vergeet de min.
Ik vraag mondeling: "Hoe heette het getal dat zegt hoe slecht een lijn past?" Antwoord: de fout. "En wat deden we met de knoppen a en b?" Antwoord: zoeken naar de laagste fout. Vandaag draaien we aan meer knoppen, en de uitvoer is geen cijfer maar aan of uit.
Mondelinge vraag uit een eerdere unit (D1.6): "Wat geeft `True and False`, en wat geeft `True or False`?" Goed: False en True. Naamstokje, minstens drie seconden wachten, een tweede leerling herhaalt het antwoord in eigen woorden. Ik zeg erbij: "Zo meteen zoeken we een knopstand die precies zo werkt."
-->

---

# Opdracht 1: zoek knopstanden voor EN en OF

De uitvoer is 1 als `w1 · x1 + w2 · x2 + b` groter is dan 0. EN: allebei 1. OF: minstens één 1.

<NeuronKnoppen doel="EN" />

<!--
ONTDEKKEN (0:04 tot 0:08). Ik deel nu het werkblad uit en laat het onder opdracht 1 omvouwen: verderop staat het antwoord op de XOR-puzzel. Bedien deze slide in het venster dat de klas ziet. Een machine met drie knoppen: w1, w2 en b. De som is w1 · x1 + w2 · x2 + b. Is de som groter dan 0, dan geeft de machine 1, anders 0.
Opdracht aan de klas (werkblad opdracht 1a): "Welke stand van de knoppen geeft alleen 1 als x1 en x2 allebei 1 zijn?" In tweetallen, twee minuten, op het wisbordje: w1, w2, b. Ik voer in wat ze roepen en kijk naar de vinkjes. Kloppen alle vier de rijen, dan zegt de machine "Gelukt".
Er zijn meer goede antwoorden: voor EN werken 10 standen met knoppen van −3 tot en met 3, bijvoorbeeld 1, 1, −1 en ook 2, 2, −3. Ik laat leerlingen verschillende standen noemen.
Dan doel OF (knop "OF"): "Nu 1 als minstens één van de twee 1 is." Voorbeeld 1, 1, 0 (14 goede standen).
Ik zeg nog niets over gewichten, bias of neuronen. Het vinkje "Toon het vierkant" blijft uit tot slide 9. Vragen die ik kan stellen: "Wat doet b?" "Wat gebeurt er met de som als je w1 groter maakt?"
-->

---

# Opdracht 1c: lukt het ook voor XOR?

XOR: 1 als precies één van de twee 1 is.

<NeuronKnoppen doel="XOR" />

<!--
ONTDEKKEN (0:08 tot 0:11). Dezelfde machine, doel XOR (knop "XOR"). Eerst in tweetallen twee minuten zoeken (werkblad opdracht 1c): schrijf drie standen op die je geprobeerd hebt en hoeveel rijen klopten.
Ik laat leerlingen hun beste poging noemen, voer die in en laat zien: 3 van 4, nooit 4 van 4. Niemand vindt een stand die werkt.
Ik zeg: "Misschien heb ik hem alleen niet gevonden. Python heeft alle 343 standen geprobeerd: voor EN werken er 10, voor OF 14, voor XOR 0." Dat getal laat ik even staan. De reden volgt op slide 9.
-->

---

# Een neuron telt op en kiest aan of uit

`som = w1 · x1 + w2 · x2 + b`

`uitvoer = 1 als de som groter is dan 0, anders 0`

- w1 en w2: de gewichten, hoe zwaar een invoer meetelt
- b: de bias, een getal dat er altijd bij komt

<!--
ONTDEKKEN (0:11 tot 0:12). De machine van net heet een neuron. De drie knoppen heten gewichten (w1 en w2) en bias (b).
Verwijzing naar I2.2: "a was de helling, b het cijfer bij nul uur. Hier staan er twee gewichten, en de bias is dezelfde b: het startpunt. Alleen kiest dit neuron geen getal maar aan of uit."
Het gewicht zegt hoe zwaar een invoer meetelt, de bias hoe makkelijk het neuron aangaat.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De uitvoer van een neuron uitrekenen
- Uitleggen waarom XOR twee lagen vraagt
- Een netwerk laag voor laag doorrekenen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen pas na de puzzel: de klas heeft zelf gemerkt dat één neuron XOR niet aankan.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: neurale netwerken, van een spamfilter tot een taalmodel, bouwen voort op dit idee: invoer keer gewicht, optellen, bias erbij. In echte netwerken is de uitvoer meestal niet alleen 0 of 1, zitten er soms ook andere bouwstenen in en zijn er veel meer knoppen.
-->

---
clicks: 1
---

# Zo rekent één neuron

<NetwerkSpoor soort="enkel" :invoer="[1, 0]" />

<!--
VOORDOEN, hardop denken (0:13 tot 0:16). Eén klik. Neuron met w1 = 1, w2 = 1 en b = −1 (het EN-neuron van net), invoer 1 en 0.
Voor de klik vraag ik: "Wat geeft dit neuron, denk je?" Ik laat ze eerst antwoorden. De klas let op de som en op de uitvoer. Een leerling legt na de klik uit waarom de uitvoer 0 is.
Klik 1: "Eerst vermenigvuldig ik elke invoer met zijn gewicht: 1 maal 1 is 1, 1 maal 0 is 0. Dan tel ik op en voeg de bias toe: 1 plus 0 plus min 1 is 0. Is nul groter dan nul? Nee. Dus de uitvoer is 0."
Ik benadruk: de som is 0 en de uitvoer is 0, maar dat zijn twee verschillende dingen. De uitvoer is alleen 1 als de som echt groter is dan 0.
Drie zinnen die ik elke keer zeg: "Maal de gewichten." "Tel op en doe de bias erbij." "Is het groter dan nul?"
-->

---
clicks: 1
---

# Wat is de uitvoer van dit neuron?

w1 = 2, w2 = 3 en b = −1. Invoer: x1 = 1 en x2 = 1.

<Keuze :opties="['4', '−1', '0', '1']" :goed="3" />

<!--
CONTROLE 1 (0:16 tot 0:17). Iedereen houdt het wisbordje tegelijk omhoog.
Goed: D. De som is 2 + 3 − 1 = 4, en 4 is groter dan 0, dus de uitvoer is 1.
Wie A kiest, geeft de som en niet de uitvoer. Dan ga ik terug naar de slide met één neuron, "aan of uit". Wie B kiest, geeft alleen b als uitvoer. Wie C kiest, denkt dat de uitvoer 0 is omdat er een min in de som staat.
Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld op het bord: w1 = 1, w2 = −2, b = 0 en invoer 1, 1: som −1, uitvoer 0.
-->

---

# Eén neuron trekt één rechte lijn

<NeuronKnoppen doel="XOR" vierkant :start="[1, 1, 0]" />

<!--
UITLEG stap 2 (0:17 tot 0:19). Eén nieuw idee: waarom lukt XOR niet. Bedien in het venster dat de klas ziet.
De vier invoeren zijn de hoeken van een vierkant (x1 horizontaal, x2 verticaal). Geel is "moet 1 zijn", licht is "moet 0 zijn". De lijn is de plek waar de som precies 0 is: aan de ene kant 1, aan de andere kant 0.
Eerst doel EN: "Eén gele hoek. Kan één lijn die afknippen?" Ja, zet w1 = 1, w2 = 1, b = −1: de lijn gaat schuin door het vierkant en het gekleurde gebied bevat alleen (1, 1). Dan OF: één lichte hoek afknippen.
Dan XOR: "De gele hoeken zijn schuin tegenover elkaar. Kan één rechte lijn ze scheiden van de lichte?" Ik probeer het: nee. De klas let erop dat er altijd minstens één hoek aan de verkeerde kant ligt. Een leerling legt uit waarom dat bij elke lijn zo is. Dat is de reden dat geen enkele van de 343 standen werkte.
Verwijzing naar I2.2: dit is dezelfde lijn y = ax + b, nu als scheidslijn.
-->

---
clicks: 1
---

# Waarom lukt XOR niet met één neuron?

<Keuze :opties="['Te weinig knopstanden', 'Een computer kan geen XOR', 'Eén lijn kan de enen niet apart zetten', 'De bias is te klein']" :goed="2" />

<!--
CONTROLE 2 (0:19 tot 0:20). Iedereen houdt het wisbordje tegelijk omhoog.
Goed: C. De enen liggen schuin tegenover elkaar. Er is geen rechte lijn met alle enen aan de ene kant en alle nullen aan de andere.
Wie A kiest, denkt dat meer knopstanden zou helpen: Python probeerde er 343 en met meer standen verandert dat niets, want het ligt aan de vorm. Wie B kiest, verwart "één neuron" met "een computer". Wie D kiest, ziet de bias als de oorzaak: de bias verschuift de lijn, maar maakt hem niet krom.
Heeft minder dan 80% het goed, dan ga ik terug naar het vierkant, schuif ik de lijn en laat ik zien dat er altijd een hoek aan de verkeerde kant ligt.
-->

---
clicks: 3
---

# De uitvoer wordt weer invoer

<NetwerkSpoor soort="xor" :invoer="[1, 0]" />

<!--
UITLEG stap 3 en VOORDOEN (0:20 tot 0:24). Eén nieuw idee: de uitvoer van een neuron is de invoer van het volgende. Eén klik per neuron.
Voor de klik zeg ik: "h1 is een OF-neuron (gewichten 1 en 1, bias 0), h2 een EN-neuron (gewichten 1 en 1, bias −1). Het laatste neuron krijgt h1 en h2 als invoer." Dan zeg ik het idee hardop: "Eén lijn lukt niet, maar twee lijnen wel, en het laatste neuron combineert ze."
Klik 1: "h1: 1 maal 1 plus 1 maal 0 plus 0 is 1. Groter dan nul: uitvoer 1."
Klik 2: "h2: 1 plus 0 min 1 is 0. Niet groter dan nul: uitvoer 0."
Klik 3: "Het laatste neuron krijgt nu h1 = 1 en h2 = 0. Gewichten 1 en min 1, bias 0: 1 maal 1 plus min 1 maal 0 is 1. Groter dan nul: uitvoer 1." Dat is XOR voor 1 en 0.
Ik zeg: "h1 en h2 zitten in een verborgen laag: je ziet ze niet in de invoer of in de uitvoer, ze zitten ertussen." Pas nu noem ik de woorden laag en verborgen laag.
-->

---
clicks: 1
---

# Wat is de invoer van het laatste neuron?

In het netwerk van de vorige slide.

<Keuze :opties="['x1 en x2', 'h1 en h2', 'Alleen h1', 'De bias']" :goed="1" />

<!--
CONTROLE 3 (0:24 tot 0:25). Iedereen houdt het wisbordje tegelijk omhoog.
Goed: B. Het laatste neuron rekent met de uitvoer van de twee neuronen ervoor, h1 en h2, niet met x1 en x2.
Wie A kiest, ziet de lagen niet: het laatste neuron krijgt x1 en x2 niet rechtstreeks. Wie C kiest, vergeet h2. Wie D kiest, verwart bias met invoer.
Heeft minder dan 80% het goed, dan laat ik slide 11 nog eens zien, klik 3, en wijs ik de pijlen aan.
-->

---
clicks: 3
---

# Samen: opdracht 3. Wat doet dit netwerk?

<NetwerkSpoor soort="gelijk" :invoer="[0, 0]" />

<!--
BEGELEIDE INOEFENING (0:25 tot 0:30). Werkblad opdracht 3: een nieuw netwerk met andere gewichten. Invoer 0 en 0.
Ik doe: drie kliks voor invoer 0 en 0. Klik 1: h1: 1 · 0 + 1 · 0 + (−1) = −1, niet groter dan 0: uitvoer 0. Klik 2: h2: (−1) · 0 + (−1) · 0 + 1 = 1, groter dan 0: uitvoer 1. Klik 3: uit: 1 · 0 + 1 · 1 + 0 = 1: uitvoer 1. Ik zet de rij in de tabel op het bord: 0, 0 geeft 1.
Wij doen: invoer 0 en 1 samen op wisbordjes; ik help met een vraag ("Welke invoer krijgt het laatste neuron?"), niet met het antwoord. Ik schrijf op: 0, 1 geeft 0.
Jij doet: de invoeren (1, 0) en (1, 1) alleen, op het werkblad (twee minuten). Controle: 1, 0 geeft 0 en 1, 1 geeft 1.
Dan vraag ik: "Wat doet dit netwerk?" (controle 4, volgende slide).
-->

---
clicks: 1
---

# Wanneer geeft het netwerk 1?

Bij (0,0), (0,1), (1,0), (1,1) komt er 1, 0, 0, 1 uit.

<Keuze :opties="['Als x1 en x2 gelijk zijn', 'Als alleen x1 aan is', 'Als minstens één aan is', 'Als beide uit zijn']" :goed="0" />

<!--
CONTROLE 4 (0:30 tot 0:31). Iedereen houdt het wisbordje tegelijk omhoog.
De rijen van het werkblad: (0,0) geeft 1, (0,1) geeft 0, (1,0) geeft 0, (1,1) geeft 1. Goed: A, het netwerk is "gelijk": 1 als x1 en x2 dezelfde waarde hebben.
Wie D kiest, ziet alleen de eerste rij. Wie C kiest, verwart het met OF. Wie B kiest, heeft de tabel niet afgemaakt.
Heeft minder dan 80% het goed, dan vul ik de tabel samen met de klas in op het bord: de vier uitvoeren onder elkaar.
Nu mag de klas door naar de code. Zelfstandig werken begint pas na controle 5.
-->

---
class: code-compact
---

# Hetzelfde netwerk in Python

```python {all|1-5|7-10|12}
def neuron(x1, x2, w1, w2, b):
    som = w1 * x1 + w2 * x2 + b
    if som > 0:
        return 1
    return 0

def netwerk(x1, x2):
    h1 = neuron(x1, x2, 1, 1, 0)
    h2 = neuron(x1, x2, 1, 1, -1)
    return neuron(h1, h2, 1, -1, 0)

print(netwerk(1, 0))
```

<!--
UITLEG stap 4 (0:31 tot 0:34). Geen nieuw idee, dezelfde stappen in code. Dit is het XOR-netwerk van slide 11.
Klik 1: de functie neuron. "Welke zin van net is dit? Maal de gewichten, tel op en doe de bias erbij. Is het groter dan nul? Dan 1, anders 0." Dit is de som en de keuze aan of uit.
Klik 2: het netwerk. h1 is het OF-neuron (gewichten 1, 1, bias 0), h2 het EN-neuron (gewichten 1, 1, bias −1). Het laatste neuron krijgt h1 en h2 als invoer: gewichten 1 en −1, bias 0.
Klik 3: de aanroep. netwerk(1, 0) print 1. Ik vraag: "Wat print netwerk(1, 1)?" Antwoord 0. Python geeft dus XOR: 0, 1, 1, 0 voor de vier invoeren.
Ik loop de code regel voor regel na en zeg de waarden hardop: bij netwerk(1, 0) is h1 gelijk aan neuron(1, 0, 1, 1, 0), dus de som is 1 maal 1 plus 1 maal 0 plus 0, dat is 1, groter dan 0, uitvoer 1. Haakt iemand af, dan ga ik terug naar de neuronen van slide 11.
Python heeft geen aparte code voor een "laag" nodig: een laag is gewoon een reeks aanroepen van neuron(), en de uitvoer daarvan gaat als invoer naar de volgende aanroepen.
-->

---
clicks: 1
---

# Wat is h2 in deze code?

`h2 = neuron(x1, x2, 1, 1, -1)`

<Keuze :opties="['Een neuron dat OF rekent', 'De uitvoer van het netwerk', 'Een neuron dat EN rekent', 'Een neuron met drie invoeren']" :goed="2" />

<!--
CONTROLE 5 (0:34 tot 0:35). Iedereen houdt het wisbordje tegelijk omhoog.
Goed: C. Gewichten 1 en 1 met bias −1 is het EN-neuron van de puzzel: alleen als x1 en x2 beide 1 zijn is de som groter dan 0.
Wie A kiest, verwart h2 met h1 (bias 0 is OF). Wie B kiest, verwart h2 met het laatste neuron. Wie D kiest, telt de getallen tussen haakjes als invoeren: de functie heeft twee invoeren en drie knoppen.
Heeft minder dan 80% het goed, dan laat ik de definitie van neuron nog eens zien en noem ik per argument wat het is: x1, x2, w1, w2, b.
-->

---
clicks: 2
---

# Hoeveel knopstanden heeft ons netwerk?

Elke knop kan een waarde van −3 tot en met 3 hebben.

<Voorspel :rijen="[{ code: '7 ** 3', uit: '343', bij: '343 standen bij 3 knoppen' }, { code: '7 ** 9', uit: '40 mln', bij: '40.353.607 standen bij 9 knoppen' }]" :breed="170" />

<!--
UITLEG (0:35 tot 0:37). Ik laat de klas voorspellen: "Eén neuron heeft 3 knoppen, elk 7 waarden: 343 standen, dat deed Python in een seconde. Dit netwerk heeft 9 knoppen. Hoeveel standen?" De klas mag gokken: tienduizend? een miljoen? De klas let op het aantal knoppen in de exponent. Dan klik ik: 40 miljoen. Een leerling legt uit waarom het zo snel groeit.
Tel samen: h1 heeft w1, w2 en b (3), h2 ook (3), het laatste neuron ook (3): 9.
"In I2.2 probeerden we 1281 lijnen: dat ging. Hier 40 miljoen, en echte netwerken hebben miljoenen knoppen. Alles proberen kan niet meer. Er is een slimmere manier nodig om de knoppen te vinden." Dat is het begin van de volgende les: trainen.
CONTROLE 6 (wisbordje): "Hoort invoer x1 bij de knoppen van een neuron, ja of nee?" (Nee: x1 en x2 zijn invoeren; alleen de gewichten en de bias zijn knoppen.) Nieuw voorbeeld voor de klas: "Een neuron heeft drie invoeren. Hoeveel knoppen heeft het?" (4: drie gewichten en één bias.)
-->

---

# Werk nu zelf verder op het werkblad

- Havo: opdracht 2, 4a tot en met 4c
- Vwo: opdracht 2, dan 5
- Alleen, eerst twee minuten zonder hulp
- Vast? Eerst je buur, dan ik

Klaar? Opdracht 6. Thuis havo: wat niet af is. Thuis vwo: opdracht 4.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als controle 3 en 5 goed gingen. Anders doe ik eerst opdracht 2 voor één neuron klassikaal.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; wat niet af is doe je thuis) en klaar (opdracht 6).
Wie bij een controle een fout had, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
Opdracht 6 (Python) is extra en heeft een computer nodig.
-->

---

# Wat neem je mee uit deze les?

1. Neuron: w1 = 1, w2 = 2, b = −2. Invoer 1 en 0: uitvoer?
2. Waarom lukt XOR niet met één neuron?
3. Laatste neuron: invoer 1 en 1, gewichten 1 en −1, b = 0. Uitvoer?

<!--
EXIT-TICKET (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. Som 1 + 0 − 2 = −1, niet groter dan 0, uitvoer 0 (doel 1). 2. Eén neuron trekt één rechte lijn, en bij XOR liggen de enen schuin tegenover elkaar: er zijn twee lijnen nodig (doel 2). 3. 1 · 1 + (−1) · 1 + 0 = 0, niet groter dan 0, uitvoer 0 (doel 3).
Na de les noteer ik per antwoord het percentage. Ik sorteer de briefjes op vraag 1 en 3. Wie bij 3 de som 0 als uitvoer 1 geeft, snapte de grens "groter dan nul" nog niet: is minder dan 80% goed, dan laat ik aan het begin van I2.4 eerst één neuron uitrekenen.
-->

---
layout: end
---

# Wie draait er aan negen knoppen?

Volgende les: trainen, testen en waarom het misgaat

<!--
AFSLUITING (0:49). Vooruitblik op I2.4: een klein netwerk heeft negen knoppen, een echt netwerk miljoenen. Hoe stel je die in zonder alles te proberen, en hoe weet je dat het netwerk ook werkt op voorbeelden die het nog nooit zag?
-->
