---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "R2.4 Experimenteren met een simulatie"
info: Informatica havo/vwo, keuzethema R Computational science, subdomein R2 Simuleren.
layout: cover
---

# Proeven doen met een simulatie

Hoe doe je een eerlijke proef met toeval?

<!--
Les R2.4. Vorige les: R2.3 Klopt het model? Volgende les: R2.5 Practicum: je eigen model bouwen.
Ik leg klaar: wisbordjes en stiften, werkblad R2.4 (één per leerling), briefjes voor het exit-ticket, het bestand epidemie.py voor de leerlingen (in de leeromgeving van de school).
Het model is het epidemiemodel van R2.1 (V, B en H, vier contacten per dag, kans 0,15, herstel 0,2), met één instelling erbij: het aantal gevaccineerden. Wie R2.1 niet gedaan heeft, krijgt het model als gegeven: voor de proeven hoeven ze de code niet te lezen.
-->

---
clicks: 1
---

# Een run geeft 3 zieken. Wat zegt dat?

<Keuze :opties="['De ziekte is ongevaarlijk', 'Het model is stuk', 'Misschien kwam de epidemie niet op gang', 'Dat kan niet gebeuren']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit R1.4 en R2.1: één run met toeval zegt weinig.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C: bij R2.1 kwamen sommige runs niet op gang, bijvoorbeeld als de eerste zieke herstelde voordat hij iemand besmette.
Wie A kiest, trekt een conclusie uit één run. Wie B kiest, ziet toeval als een fout. Wie D kiest, denkt dat het model altijd hetzelfde geeft.
Mondeling, uit D1.13, een traceervraag: resultaten = [10, 20, 60], dan print(sum(resultaten) / len(resultaten)). "Wat komt er op het scherm?" 30.0. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 90 zegt, vergeet te delen; wie 20 zegt, pakt het middelste getal.
Vorige les (R2.3) had het model geen toeval: elke run gaf hetzelfde en je kon de uitkomst met metingen vergelijken. Nu is er wel toeval.
Brug: "Dus je draait vaker. Maar hoe vaak? En wat doe je met al die runs? Dat gaat deze les over."
-->

---
clicks: 1
---

# Sam en Noor doen dezelfde proef van 5 runs

Een proef is een aantal runs; de uitkomst is hun gemiddelde.

<div style="display: flex; gap: 60px; align-items: flex-end; margin: 14px 0 10px">
<div><div class="les-bijschrift" style="margin: 0">Sam: 40 van de 100 gevaccineerd</div><div style="font-size: 110px; font-weight: 900; line-height: 1">27,6</div><div class="les-bijschrift" style="margin: 0">gemiddeld ziek geweest</div></div>
<div><div class="les-bijschrift" style="margin: 0">Noor: precies dezelfde instellingen</div><div style="font-size: 110px; font-weight: 900; line-height: 1">1,2</div><div class="les-bijschrift" style="margin: 0">gemiddeld ziek geweest</div></div>
</div>

Wie heeft een fout gemaakt?

<Keuze :opties="['Sam', 'Noor', 'Allebei', 'Niemand']" :goed="3" />

<!--
ONTDEKKEN (0:03 tot 0:06). Dezelfde instellingen: 100 mensen, 40 gevaccineerd, vier contacten per dag, kans 0,15, herstel 0,2. Elk draait 5 runs en neemt het gemiddelde. Sam kreeg 27,6, Noor 1,2.
Voordat ik klik, vraag ik: "Wie heeft een fout gemaakt?" Iedereen schrijft een letter en houdt het bordje tegelijk omhoog.
Goed is D: allebei hebben het programma goed gedraaid. Wie A of B kiest, zoekt de fout bij een persoon; wie C kiest, denkt dat de simulatie stuk is.
Ik vraag: "Wat zegt Sam? Wat zegt Noor? Wie heeft gelijk?" Twee leerlingen reageren: Sam zegt dat vaccineren weinig helpt, Noor dat het bijna alles stopt. Nog niets uitleggen.
Ik ben eerlijk: Sam en Noor zijn twee van de zes proeven op slide 4 (seed 1 en seed 6). Ik kan het live draaien: dan komen er andere getallen, hetzelfde patroon.
-->

---
clicks: 3
---

# Hoeveel runs zijn genoeg?

<Herhaal />

<!--
ONTDEKKEN (0:06 tot 0:10). Elke stip is een proef met 40 gevaccineerden: het gemiddelde aantal mensen dat ziek is geweest. Elke rij is zes keer dezelfde proef, met een andere seed.
Vóór elke klik voorspelt de klas hoe ver de zes stippen uit elkaar liggen (wisbordje, één getal).
Bij klik 1: elke proef is 5 runs: de gemiddelden liggen tussen 1,2 en 28,0. Sam en Noor zitten er helemaal links en rechts. Bij klik 2: 100 runs per proef: tussen 15,0 en 21,7. Bij klik 3: 500 runs: tussen 20,0 en 20,6.
De klas let op hoe breed de rij stippen is; een leerling verklaart waarom die smaller wordt.
Ik zeg: "Met meer runs wordt het gemiddelde rustiger. Bij dit kleine model kost 500 runs bijna niets; bij een groter model wel. Wat je kiest, hangt af van hoe precies je het wilt weten." Een leerling zegt de ontdekking in eigen woorden: vijf runs is te weinig.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Samenvatten wat je meldt na honderd runs
- Een eerlijke proef met één verschil opzetten
- Een conclusie met drie delen schrijven

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na de ontdekking: de leerlingen hebben net gezien dat vijf runs te weinig zijn.
Waarom dit ertoe doet: wie met toeval werkt en een simulatie te weinig keer draait, kan alles beweren. Onderzoekers draaien vaak, veranderen één ding tegelijk en zeggen alleen wat hun model laat zien.
Elk doel heeft een werkwoord en zegt hoe je het laat zien: dat zijn de criteria.
Doel 1 controleer ik bij CONTROLE 1 en 2 en in het exit-ticket, doel 2 bij CONTROLE 3 en in het exit-ticket, doel 3 bij CONTROLE 4 en 5 en in het exit-ticket.
-->

---
clicks: 1
---

# Het gemiddelde vertelt maar de helft

<Proefreeks />

<!--
UITLEG stap 1 (0:11 tot 0:13). Eén nieuw idee: kijk naar de hele verdeling, niet alleen naar het gemiddelde. Honderd runs zonder vaccinatie, geteld per tiental mensen die ziek zijn geweest.
Voordat ik klik, vraag ik: "Waar komt het gemiddelde te liggen?" De klas schrijft het op het wisbordje. Dan klik ik: 76,3, op een plek waar geen enkele run zit (de kolom 70 tot 79 is leeg).
Ik zeg: "Er zijn twee groepen. In 19 van de 100 runs kwam de epidemie niet op gang: minder dan 10 zieken. In 81 runs werd bijna iedereen ziek. Het gemiddelde ligt in een leeg stuk en zegt niets over de 19 runs."
De klas let op de lege kolommen tussen de twee groepen; een leerling verklaart waarom het gemiddelde in een leeg stuk ligt.
Deze reeks is een_run(0), honderd keer, met random.seed(3). In R2.1 heette dat "niet op gang": minder dan 10 mensen ziek geweest.
-->

---

# Eén functie doet de hele proef

```python
gemiddelde, kleinste, grootste, op_gang = proef(0, 100)
```

`69.65  1  100  74`

Dat zijn: het gemiddelde, de kleinste, de grootste en hoe vaak het op gang kwam.

<!--
UITLEG stap 1, vervolg en CONTROLE 1 (0:13 tot 0:14). proef(gevaccineerd, herhalingen) draait een_run zo vaak en geeft vier getallen terug: het gemiddelde aantal ziek geweest, de kleinste en de grootste uitkomst, en in hoeveel runs de epidemie op gang kwam (10 of meer ziek geweest).
De getallen hier komen van mijn reeks (seed 1, zie het lesplan; het gemiddelde is exact 69,65); op de computers van de leerlingen staan andere getallen, in dezelfde buurt, tenzij ze seed=1 meegeven.
Ik vraag: "Wat zegt kleinste = 1?" In een run was alleen de eerste zieke ziek. "En 74?" In 74 van de 100 runs kwam de epidemie op gang.
Wisbordvraag (controle 1, doel 1): "Je draait een_run(0) één keer en krijgt 92 zieken. Is dat een proef, ja of nee?" Goed is nee: dat is één run, een proef is een reeks runs met dezelfde instellingen.
Ik lees de regel van links naar rechts met de waarden hardop: links vier namen voor vier getallen, rechts de functie met twee getallen. Haakt een leerling af, dan ga ik terug naar slide 6 en wijs ik het gemiddelde aan.
We kijken niet in de code van proef en een_run: de leerlingen kennen een_run uit R2.1; proef staat op het werkblad.
-->

---
clicks: 1
---

# Je hebt 100 runs. Wat schrijf je op?

<Keuze :opties="['Alleen het gemiddelde', 'Gemiddelde, kleinste, grootste en hoe vaak op gang', 'Alleen de grootste uitkomst', 'De uitkomst van run 1']" :goed="1" />

<!--
CONTROLE 2 (0:14 tot 0:15). Alle wisbordjes gaan tegelijk omhoog. Goed is B.
Wie A kiest, verbergt de twee groepen: dan ga ik terug naar slide 6. Wie C kiest, laat zien wat maximaal kan gebeuren, niet wat meestal gebeurt. Wie D kiest, doet wat Sam deed.
Heeft minder dan 80% het goed, dan laat ik slide 6 nog eens zien met de vraag "welk getal laat zien dat er twee groepen zijn?"
-->

---
clicks: 1
---

# Twee dingen tegelijk veranderd

| proef | gevaccineerd | contacten | gemiddeld ziek geweest |
| --- | --- | --- | --- |
| P | 0 | 4 | 69,7 |
| Q | 40 | 2 | 4,5 |

<div v-click>

Komt dat door het vaccin of door minder contacten?

</div>

<!--
UITLEG stap 2 (0:15 tot 0:17). Eén nieuw idee: verander één ding per keer. Proef P en Q verschillen op twee plekken. Het gemiddelde zakt van 69,7 naar 4,5, maar je weet niet waardoor. (Beide met 100 runs en seed 1: proef(0, 100) en proef(40, 100, contacten=2); in 100 runs zit nog toeval.)
Bij klik 1 komt de vraag. Twee leerlingen zeggen het: "Dat weet je niet." Ik zeg: "Een eerlijke proef verandert één instelling en houdt de rest gelijk. Alleen dan kun je het verschil aan die instelling toeschrijven."
Het woord "variabele" laat ik weg: "instelling" kennen ze uit R1.1.
-->

---
clicks: 1
---

# Welke twee proeven laten het effect van vaccineren zien?

| proef | gevaccineerd | contacten | kans |
| --- | --- | --- | --- |
| P | 0 | 4 | 0,15 |
| Q | 40 | 4 | 0,15 |
| R | 40 | 2 | 0,15 |
| S | 0 | 4 | 0,30 |

<Keuze :opties="['P en Q', 'P en R', 'Q en S', 'R en S']" :goed="0" />

<!--
CONTROLE 3 (0:17 tot 0:19). Alle wisbordjes gaan tegelijk omhoog. Goed is A: bij P en Q verschilt alleen het aantal gevaccineerden.
Wie B kiest, vergelijkt twee proeven die ook in contacten verschillen. Wie C of D kiest, vergelijkt proeven die in twee of drie instellingen verschillen.
Bij elk verkeerd antwoord vraag ik: "Welke instellingen verschillen?" De klas telt ze.
Heeft minder dan 80% het goed, dan zet ik de tabel op het bord, met een kleur per instelling die verschilt.
-->

---
clicks: 5
---

# Een proef begint op papier

<Proefplan />

<!--
VOORDOEN, hardop denken (0:19 tot 0:24). Eén klik per regel; ik spreek de volgende zinnen uit.
1. "Eerst de vraag, precies. Niet 'werkt vaccineren?' maar: hoeveel gevaccineerden voorkomen dat een epidemie op gang komt? Op gang is 10 of meer ziek geweest, dat kennen jullie uit R2.1."
2. "Wat verander ik? Alleen het aantal gevaccineerden: 0, 20, 40, 60, 80. Vijf waarden, dan zie ik de trend."
3. "Wat blijft gelijk? Al het andere: 100 mensen, 4 contacten per dag, kans 0,15, herstel 0,2. Verander ik daar ook iets aan, dan weet ik straks niet waardoor het komt."
4. "Wat meet ik? Twee dingen: het gemiddelde aantal ziek geweest en in hoeveel runs de epidemie op gang kwam. Alleen het gemiddelde verbergt de twee groepen."
5. "Hoe vaak? Honderd runs per instelling. Met vijf was het gemiddelde te onrustig."
Daarna: "Dit blad is mijn plan. Pas als het klopt, draai ik het programma."
-->

---
clicks: 5
---

# Wat verwacht je? Gevaccineerd en gemiddeld ziek geweest

<Voorspel :breed="70" :rijen="[
  { code: '0', uit: '69,7', bij: 'op gang in 74 van 100 runs' },
  { code: '20', uit: '45,2', bij: 'op gang in 65 van 100 runs' },
  { code: '40', uit: '19,3', bij: 'op gang in 44 van 100 runs' },
  { code: '60', uit: '5,6', bij: 'op gang in 21 van 100 runs' },
  { code: '80', uit: '2,2', bij: 'op gang in 2 van 100 runs' },
]" />

<!--
UITLEG stap 3, voorbereiding (0:24 tot 0:27). Dit is de uitkomst van het plan van de vorige slide, 100 runs per rij (seed 1). Elke klik onthult één rij; vóór elke klik zegt of schrijft de klas een getal.
Bij rij 3 (40) vraag ik: "Is het de helft van 0?" Nee: het daalt sneller dan lineair. Bij rij 4 (60) vraag ik: "Wat zegt 21 van 100?" In één op de vijf runs komt het nog op gang. Bij rij 5: bijna nooit.
De klas let op hoe snel het getal daalt; een leerling verklaart waarom het sneller daalt dan de helft.
De klas ziet zelf dat het tussen 60 en 80 omslaat. Ik zeg nog niet wat dat betekent.
-->

---
clicks: 3
---

# Een conclusie heeft drie delen

<Stagger :at="1">

- **In dit model**, niet in de wereld
- **Met getallen**: 69,7 tegen 5,6
- **Met voorwaarden**: 100 runs, kans 0,15

</Stagger>

<!--
UITLEG stap 3 (0:27 tot 0:29). Eén nieuw idee: wat je mag concluderen. Ik bouw de zin op met de klas, per klik een deel:
"In dit model daalt het gemiddeld aantal mensen dat ziek is geweest van 69,7 naar 5,6 als het aantal gevaccineerden van 0 naar 60 gaat (100 runs per instelling, 4 contacten per dag, kans 0,15, herstel 0,2)."
Wat niet mag: "vaccineren werkt altijd", "bewezen" of "in het echt". Het model heeft aannames: iedereen ontmoet iedereen even vaak, iedereen is even vatbaar. Of het model klopt met echte epidemieën, zie je pas als je het vergelijkt met metingen, zoals vorige les met de thee (R2.3).
-->

---
clicks: 1
---

# Welke conclusie mag je trekken?

<Keuze :opties="['Vaccineren van 60% voorkomt elke epidemie', 'De simulatie bewijst dat vaccineren in het echt werkt', 'In dit model kwam de epidemie bij 60 gevaccineerden in 21 van 100 runs op gang', 'Meer vaccineren is altijd beter']" :goed="2" />

<!--
CONTROLE 4 (0:29 tot 0:30). Alle wisbordjes gaan tegelijk omhoog. Goed is C: getallen, binnen het model.
Wie A kiest, vergeet de 21 van 100 runs: er was wel degelijk een epidemie. Wie B kiest, springt van model naar echt. Wie D kiest, trekt een regel uit vijf punten.
Heeft minder dan 80% het goed, dan laat ik slide 13 nog eens zien en leg ik elke optie langs de drie delen.
-->

---
clicks: 1
---

# Samen: wat leert deze proef over de kans?

| kans | 0,05 | 0,10 | 0,15 | 0,20 | 0,30 |
| --- | --- | --- | --- | --- | --- |
| gemiddeld ziek geweest | 6,8 | 47,1 | 69,7 | 83,3 | 95,8 |
| op gang (van 100 runs) | 20 | 62 | 74 | 85 | 96 |

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

In dit model groeit het gemiddeld aantal ziek geweest van 6,8 naar 95,8 als de kans van 0,05 naar 0,30 gaat (100 runs, niemand gevaccineerd, 4 contacten, herstel 0,2).

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:30 tot 0:36). Werkblad opdracht 1. Ik doe: is dit een eerlijke proef? (1a: alleen de kans verandert; de rest gelijk, 100 runs.) Wij doen: een conclusie met de drie delen op het bord. Jij doet: de conclusie voor de kleinste en de grootste kans, zelf op je wisbordje.
CONTROLE 5: iedereen schrijft één zin op het wisbordje en houdt het bordje tegelijk omhoog. Ik loop langs en controleer drie dingen: "in dit model", getallen, voorwaarden. Na klik 1 laat ik de zin zien die ik zelf zou schrijven.
Veelgemaakte fouten: "de ziekte is gevaarlijker" (het model telt alleen hoeveel mensen ziek zijn geweest, niet hoe erg), geen getallen, geen voorwaarden. Heeft minder dan 80% het goed, dan doen we opdracht 1c samen.
-->

---

# Doe nu zelf een proef met de contacten

- Iedereen: opdracht 2, vwo ook opdracht 3
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik
- Klaar? Opdracht 4 of 5

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 4 en 5 goed gingen. Anders doe ik eerst opdracht 1c samen en pas daarna de computer. Ze openen epidemie.py en typen de proef van opdracht 2 onderaan.
Ik zeg de zes punten: wat (opdracht 2, vwo ook opdracht 3), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 4 of 5).
Wie bij controle 4 of 5 een fout antwoord gaf, werkt eerst met mij aan opdracht 2a. Tijdens het rondlopen vraag ik "Hoe controleer je dat dit een eerlijke proef is?" of "Wat is je volgende stap?".
Tijd: ongeveer 3 minuten opstarten (bestand openen, draaien), 2 minuten proef draaien, 2 minuten tabel, 3 minuten conclusie. Wie geen computer heeft, werkt opdracht 1 en 2a tot en met 2c op papier met de uitkomsten uit het lesplan en begint thuis met de computer.
Ik loop eerst langs wie bij controle 3 of 5 twijfelde. Opdracht 4 en 5 zijn huiswerk, voor vwo ook opdracht 6.
-->

---

# Wat neem je mee uit deze les?

1. Een proef van vijf runs geeft 2,0. Is dat genoeg?
2. Je test de contacten. Wat houd je gelijk?
3. Schrijf een conclusie bij de getallen hieronder.

20 gevaccineerd: gemiddeld 45,2 ziek geweest. 60 gevaccineerd: gemiddeld 5,6. Elk 100 runs, 4 contacten per dag, kans 0,15, herstel 0,2.

<!--
EXIT-TICKET (0:46 tot 0:49). Ze schrijven het op een briefje met hun naam en leveren dat bij de deur in. Alleen schrijven.
Vraag 1 (doel 1): vijf runs is te weinig: draai honderd en kijk naar het gemiddelde, de kleinste en de grootste uitkomst en hoe vaak het op gang kwam. Vraag 2 (doel 2): alle andere instellingen: gevaccineerd, kans, herstel, aantal mensen en aantal runs. Vraag 3 (doel 3): "In dit model daalt ... van 45,2 naar 5,6 ... (100 runs ...)".
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 3 goed, dan laat ik aan het begin van R2.5 eerst een goede en een foute conclusie naast elkaar zien.
Vooruitblik (0:49 tot 0:50): "Volgende les bouw je een eigen model van een verschijnsel uit een ander vak. In de les daarna beantwoord je er een vraag mee, met proeven zoals vandaag."
-->
