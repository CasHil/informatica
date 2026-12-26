---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "M2.6 Eindopdracht besturing 3: toets en demo"
info: Informatica havo/vwo, keuzethema M Physical computing, subdomein M2 Besturen.
layout: cover
---

# Eindopdracht besturing 3

Vorige keer werkte het. Werkt het vandaag ook?

<!--
Les M2.6, de laatste van drie practicumlessen en de afsluiting van keuzethema M. Vorige les: de besturing programmeren en testen (M2.5). Er is geen volgende les in dit thema.
Klaarleggen: werkblad M2.6 (één per leerling) en de werkbladen van M2.4 en M2.5 (ze hebben ze bij zich), wisbordjes en stiften, briefjes voor het exit-ticket, mijn lijst voor de regelvragen (mijlpaal 4 en 5), de niveaus van de beoordeling uit het lesplan.
Per tweetal één computer met Python 3.11 of nieuwer, met sim_microbit.py, scenarios.py en draai_scenarios.py (map materiaal van deze les) naast hun programma.
Beslis vooraf wat er met de demoronde gebeurt: tweetal tegenover tweetal (dit lesplan) of voor de klas, en wanneer het dossier wordt ingeleverd.
-->

---
clicks: 1
---

# Welk geval is een storing voor een thermostaat?

<Keuze :opties="['De buitentemperatuur daalt', 'De gebruiker zet het doel hoger', 'De sensor geeft opeens 0', 'De ronde is 1000 ms']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit M2.5: gewoon geval, randgeval, ongeldig geval; hier een storing.
Iedereen schrijft een letter op het wisbordje. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C: een waarde die niet kan bestaan (0 graden, de kabel zit los).
Wie A kiest, noemt een verstoring van buiten: dat is gewoon een andere dag, geen storing. Wie B kiest, noemt een andere invoer die toegestaan is. Wie D kiest, noemt een instelling.
Ik vraag door: "Wat doet jullie besturing in dat geval?" Jullie weten het: de toestand fout.
Tweede vraag mondeling, uit D1.23: "Een programma werkte net nog en nu niet meer. Waar zoek je de fout?" In wat nieuw is sinds het voor het laatst werkte. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Brug: "Vandaag draait jullie besturing een andere dag en een storing. Eerst: wat gebeurt er met een besturing die op de oefendag goed was?"
-->

---
clicks: 3
---

# Dezelfde besturing, twee dagen. Haalt hij beide?

<TweeDagen />

<!--
ONTDEKKEN (0:03 tot 0:09). Bedien deze slide in het venster dat de klas ziet. De klas voorspelt eerst, dan klik ik.
Klik 0: een slagboom-besturing met sleep(2000). Dag 1 is de oefenronde met drie auto's. Dag 2 een andere dag met vijf auto's. De deadline is 3,5 s. De klas voorspelt op het wisbordje: "Haalt hij dag 1? Dag 2?" Twee keer ja of nee. Bordjes omhoog; ik turf.
Klik 1: dag 1: 3,0 s, 2,0 s en 2,5 s: alles binnen de deadline.
Klik 2: dag 2: de laatste auto wacht 3,9 s. Dezelfde besturing, een andere dag, en de eis valt. Ik vraag: "Waarom ging het op dag 1 goed?" De auto's kwamen toevallig niet vlak na een blik.
Klik 3: met sleep(1500) halen beide dagen de deadline. Ik vraag: "Welke som uit M2.3 vertelt dat dit niet toevallig is?" 3500 min 2000.
Ik zeg waarop de klas let: de wachttijd van de laatste auto. Een leerling verklaart waarom dag 1 wel goed ging. Een leerling zegt in eigen woorden wat er anders is aan een besturing die op elke dag werkt. Ik zeg nog niet "robuust".
Verbinding: de som uit M2.3 is dezelfde som die ik op slide 10 gebruik om RONDE te verbeteren.
De getallen komen uit dezelfde stappen als de Python-simulatie (scenario 0 en 1 van de slagboom).
-->

---
layout: statement
---

# Een besturing die elke dag werkt is <Marker>robuust</Marker>

<!--
ONTDEKKEN (0:09). De naam voor wat ze net zagen. Robuust: de eisen blijven gehaald als de omstandigheden anders zijn (een andere dag, een storing). Een toets op één dag laat dat niet zien: daarom draait de toets vandaag drie scenario's.
CONTROLE 0, mondeling. Ik vraag: "De slagboom met RONDE 2000 haalt dag 1 en mist dag 2. Is die robuust?" Goed: nee, want hij mist een andere dag. Zegt iemand ja, dan wijs ik op de 3,9 seconde van dag 2.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Je besturing testen op drie scenario's
- Eén fout verbeteren en eerlijk opschrijven
- Je besturing laten zien met een voorspelling

</Stagger>

<!--
DOELEN (0:09 tot 0:10). De doelen komen na de ontdekking.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria voor de controlemomenten en het exit-ticket.
Waarom dit ertoe doet: een besturing die op één dag werkt, zegt weinig. Een bedrijf mag een systeem pas opleveren als het ook op de moeilijke dag werkt en het gebrek eerlijk in de balans staat. En wie uitlegt wat zijn systeem doet met een voorspelling, laat zien dat hij het begrijpt.
-->

---

# Les 3: afronden en laten zien

<Practicumroute :nu="3" />

<!--
DE ROUTE (0:10 tot 0:11). Vandaag mijlpaal 5 en 6. Mijlpaal 4 uit M2.5 staat nog open bij elk tweetal dat niet klaar is: ik loop langs terwijl jullie de toets draaien en stel jullie een regelvraag.
Mijlpaal 5: de toets is gedaan en verbeterd, de eindbalans is ingevuld. Ik teken af uit het dossier. Mijlpaal 6: ingeleverd en gedemonstreerd: de demoronde in de les, het dossier bij mij.
-->

---

# Dit telt voor jullie samen: 70 procent

| Onderdeel | Weging |
| --- | --- |
| Eisen en model | 15 |
| Opstelling en ijking | 10 |
| Werking van de besturing | 20 |
| Realtime: de ronde | 10 |
| Testen en de storing | 15 |

<!--
DE BEOORDELING (0:11 tot 0:12). Het product telt voor beiden gelijk. Dit staat sinds M2.4 op het werkblad; de niveaus (0 tot 3) staan op het werkblad van vandaag. Niveau 2 is wat ik van iedereen verwacht.
Vandaag wordt vooral het onderdeel "Testen en de storing" zichtbaar: de eindbalans. Een eerlijke balans met een bekend gebrek telt meer dan een balans waarin alles goed is zonder bewijs.
-->

---

# Dit telt alleen voor jou: 30 procent

| Onderdeel | Weging |
| --- | --- |
| Samenwerken en proces | 10 |
| Je eigen besturing uitleggen | 15 |
| Demo en terugblik | 5 |

<!--
DE BEOORDELING (0:12 tot 0:13). Samenwerken: het logboek en de planning van elke les. Uitleggen: de regelvraag van M2.5 en die van vandaag, en reflectievraag 2. Demo en terugblik: de proef in de demoronde en het formulier.
Eigen werk: de drie regels van M2.4 gelden nog. Wie niet kan uitleggen wat hij inlevert, krijgt eerst een gesprek en nog geen cijfer. Mijn keuze over AI-hulp heb ik in M2.4 genoemd; ik herhaal haar hier.
-->

---
clicks: 1
---

# De toets zegt fout op dag 2. Wat doe je eerst?

<Keuze :opties="['Alles opnieuw schrijven', 'De eis en het zoekgebied bepalen', 'Het scenario veranderen', 'De eis lager zetten']" :goed="1" />

<!--
CONTROLE 1 (0:13 tot 0:14). De klas houdt de wisbordjes tegelijk omhoog. Goed is B: eerst weten welke eis valt en waar de oorzaak kan zitten (D2.2).
Wie A kiest, gooit weg wat voor een deel werkt. Wie C kiest, past de toets aan in plaats van het systeem. Wie D kiest, past de eis aan zodat het systeem past; dat mag alleen met een reden, en niet om de toets te halen.
Heeft minder dan 80% het goed, dan doen we samen een voorbeeld met de slagboom van slide 3: welke eis valt, welke regel of getal bepaalt dat?
-->

---
clicks: 2
---

# Pas aan wat de som zegt

<Vangnet kop="Toets, dag 2" :standen="[
  { code: '1|RONDE = 2000\n2|# deadline 3500, boom 2000', tests: [{ t: 'S1 botsingen', s: 'goed' }, { t: 'S2 wachttijd, hoogstens 3500 ms', s: 'fout', kreeg: '3900' }, { t: 'S3 iedereen komt door', s: 'goed' }], zeg: 'S2 valt: 3900 ms. De oorzaak kan alleen in RONDE zitten.' },
  { code: '1|RONDE = «1500»\n2|# 3500 min 2000', tests: [{ t: 'S1 botsingen', s: 'goed' }, { t: 'S2 wachttijd, hoogstens 3500 ms', s: 'goed' }, { t: 'S3 iedereen komt door', s: 'goed' }], zeg: 'Eén verandering, volgens de som: 2400 ms. Alles goed.' },
  { code: '1|RONDE = 1500\n2|# 3500 min 2000', tests: [{ t: 'S1 botsingen', s: 'goed' }, { t: 'S2 wachttijd (1500: 2400 ms)', s: 'goed' }, { t: 'S3 iedereen komt door', s: 'goed' }], zeg: 'Ik zet het getal en de reden in de eindbalans: de ronde mag hoogstens 1500 zijn.' },
]" />

<!--
VOORDOEN, hardop denken (0:14 tot 0:17). Hetzelfde gebeurt bij elk proces; ik doe het voor met de slagboom van slide 3. Ik lees de code regel voor regel en noem de waarden hardop. Haakt iemand af, dan laat ik een leerling het getal uit de toets aanwijzen. Voor klik 1 voorspelt de klas of S2 beter wordt; ze let op het getal bij S2 en een leerling verklaart waarom één verandering genoeg was.
Stand 0: "De toets zegt dat S2 faalt: 3900 ms, hoogstens 3500. Welke eis valt? S2. Wat bepaalt de wachttijd? De ronde en de boom. De boom kan ik niet veranderen. Het zoekgebied is dus RONDE."
Voor klik 1 zeg ik: "Wat zegt de som van M2.3? Deadline min actuator: 3500 min 2000 is 1500. Ik verander één ding: RONDE wordt 1500." Klik: alles goed, S2 is 2400.
Klik 2: "Ik schrijf dit op in de eindbalans: wat viel, wat ik veranderde, wat de toets daarna zei. Dat is geen schande: het hoort bij de balans."
Ik zeg ook: hoe eerlijk de balans is, bepaalt het niveau van onderdeel 5. Een systeem waarvan een eis nog niet haalbaar is, mag dat melden met de reden.
-->

---
clicks: 1
---

# Wat hoort in een demo?

<Keuze :opties="['De code voorlezen', 'Alleen het model uitleggen', 'Een nieuwe functie bouwen', 'Een proef: voorspel, draai, vergelijk']" :goed="3" />

<!--
CONTROLE 2 (0:17 tot 0:18). De klas houdt de wisbordjes tegelijk omhoog. Goed is D: je zegt vooraf wat je verwacht, je draait de wereld, je vergelijkt met de toets.
Wie A kiest, leest voor wat er staat zonder te laten zien wat het doet. Wie B kiest, slaat de besturing zelf over. Wie C kiest, bouwt in de demo iets nieuws, en dat kan misgaan; de demo laat zien wat er is.
De proef: de klas kiest één verstoring (een andere dag of een storing) en voorspelt wat de toets daarna zegt. Dat zeggen ze hardop, daarna draaien ze de wereld en vergelijken ze. Klopt het niet, dan is dat ook een mooie demo: vertel waarom.
-->

---
clicks: 1
---

# De toets zegt K1 fout na je verbetering. Wat schrijf je op?

<Keuze :opties="['Het gebrek, met eis, scenario en getal', 'Niets, het is niet af', 'Alleen dat het bijna goed is', 'Dat de toets verkeerd is']" :goed="0" />

<!--
CONTROLE 3 (0:18 tot 0:19). De klas houdt de wisbordjes tegelijk omhoog. Goed is A: een eerlijke eindbalans noemt het gebrek precies: welke eis, welk scenario, welk getal, en wat je geprobeerd hebt.
Wie B kiest, laat het weg: dan is de balans niet eerlijk. Wie C kiest, is vaag: "bijna" zegt niets. Wie D kiest, zoekt de fout bij de toets: soms kan dat, maar dan moet je het bewijzen.
-->

---

# Toets, verbeter en bereid nu je demo voor

- Maak in je tweetal stap 1 tot en met 4.
- Thuis: het formulier. Vwo ook stap 5.
- Eerst twee minuten zelf. Daarna een hint.
- Klaar? Vul je logboek in.

<Timer :minuten="17" />

<!--
PRACTICUM (0:19 tot 0:36). Begin pas als controle 1 tot en met 3 goed gingen.
Eerst doen we één rij van de eindbalans samen, voor de slagboom: S2, scenario 1, 3900 ms, ronde 2000 naar 1500, daarna 2400 ms. Ik vraag: "Welke kolom vul je nu in, en waarom met een getal?" Bij stap 1 voorspelt elk tweetal eerst welk scenario hun besturing niet haalt.
Ik zeg de zes punten: wat (stap 1 tot en met 4), hoe (in het tweetal, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achteraan het werkblad, dan het buurtweetal, dan ik), het werk (mijlpaal 5 teken ik af uit het dossier, wat niet af is, is huiswerk) en klaar (het logboek, daarna een tweede proef).
Ik vraag naar de aanpak: "Hoe weet je dat deze verandering de fout verhielp?" en "Hoe controleer je dat dit getal klopt?".
Ik loop langs. Eerst de tweetallen die mijlpaal 4 nog moeten afronden: regelvraag aan elke leerling. Daarna regelvraag 2, ongeveer een minuut per leerling. Met dertig leerlingen haal ik er ongeveer vijftien; de rest stel ik in een volgend lesuur.
Tijdcontrole: om 0:25 heeft elk tweetal de toets gedraaid; om 0:31 is de eindbalans bezig; om 0:34 zeg ik: "Bedenk je proef en zeg de voorspelling hardop aan je partner."
-->

---

# Demoronde: vier minuten per tweetal

- Zeg je voorspelling
- Draai de wereld
- Vergelijk met de toets
- De ander geeft een top en een tip

<Timer :minuten="4" />

<!--
DEMORONDE (0:36 tot 0:46). Twee tweetallen samen. Eerst tweetal A laat zijn proef zien (vier minuten), dan tweetal B (vier minuten), twee minuten om te wisselen en de tops en tips op te schrijven.
Ik loop rond en luister mee. Per demo let ik op: een voorspelling vooraf, een proef die klopt of een goede verklaring als hij niet klopt, en beide partners aan het woord. Voor onderdeel 8 geldt: een voorspelling met een getal vooraf, draaien en vergelijken, en beide partners aan het woord.
Een goede top: "Jullie proef liet meteen zien dat de boom bij dicht op elkaar volgende auto's niet te vroeg sluit." Een goede tip: "Bij de storing duurde het even voordat de verwarming uitging; ik had een kortere ronde verwacht." Niet bruikbaar: "leuk gedaan", "kan beter".
-->

---

# Wat neem je mee uit deze les?

1. Wat veranderde je als laatste, en waarom?
2. Waarom bewijst één goede dag niets?
3. Welke voorspelling deed je en klopte die?
4. Wat is nog onduidelijk?

<!--
EXIT-TICKET (0:46 tot 0:50). De klas schrijft de antwoorden alleen op een briefje met naam erop, ook als ze in een tweetal werkt, en levert het in bij de deur.
Antwoorden. 1: één verandering met de eis die viel en het getal erna (doel 2). 2: omdat de omstandigheden op een andere dag anders kunnen zijn: de eis kan dan toch vallen (doel 1). 3: een voorspelling met wat de toets zei (doel 3).
Na de les noteer ik per vraag het percentage goed en fout. Er is geen volgende les; ik gebruik het bij het beoordelen van het dossier.
Wat nog moet: het dossier (de werkbladen M2.4 tot en met M2.6 en het programma) en het reflectieformulier. Het formulier is ongeveer 15 minuten huiswerk. De deadline zeg ik hardop en schrijf ik op het bord.
-->

---
layout: end
---

# Je systeem is af

Lever je dossier in

<!--
AFSLUITING (0:49). Dit was de laatste les van keuzethema M. Wat jullie gemaakt hebben: een besturing die een proces bestuurt, een toets die laat zien of hij het doet, en een eerlijke balans. Dat is wat de eindterm M2 vraagt.
Inleveren: de werkbladen van M2.4, M2.5 en M2.6, het programma en het reflectieformulier, voor de deadline die ik noem.
-->
