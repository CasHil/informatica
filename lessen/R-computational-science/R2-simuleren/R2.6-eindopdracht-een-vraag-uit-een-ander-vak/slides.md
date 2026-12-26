---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "R2.6 Eindopdracht: een vraag beantwoorden met je model"
info: Informatica havo/vwo, keuzethema R Computational science, subdomein R2 Simuleren.
layout: cover
---

# Eindopdracht: een vraag beantwoorden met je model

Wat weet jouw model dat jij nog niet weet?

<!--
Les R2.6, de tweede en laatste les van de eindopdracht van thema R en de laatste les van het thema. Vorige les: R2.5 Practicum: je eigen model bouwen. Daarna volgt het verslag (huiswerk) en het gesprek.
Ik leg klaar: het werkblad van R2.5 én van R2.6 (leerlingen bewaren ze), wisbordjes en stiften, briefjes voor het exit-ticket, de lijst met tweetallen, een pen om af te tekenen. Computers staan vanaf het begin aan.
Invullen vóór de les: de inleverdatum van het verslag en de dagen van de gesprekken (slide 11).
-->

---
clicks: 1
---

# Je model draait. Wat leg je naast de uitvoer?

<Keuze :opties="['De uitvoer van je partner', 'Je vraag voor vandaag', 'Je controlefeit', 'Een tweede run']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:01). Ophalen uit R2.5. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C: het controlefeit, iets wat je zonder het model weet, zoals de metingen van R2.3 maar dan vooraf. De uitvoer van je partner (A) kan dezelfde fout hebben. Je vraag (B) komt pas na het controleren. Een tweede run (D) geeft bij een model zonder toeval hetzelfde, en bij toeval nog geen controle.
Heeft minder dan 80% het goed, dan noem ik nog één keer het controlefeit van het konijnenmodel: het aantal stopt bij de plaats. Brug: "Dat laat je zo aan je buurtweetal zien."
Tweede vraag mondeling, uit R1.4: "Wat doet random.seed in een model met toeval?" (de toevalsgetallen worden herhaalbaar: dezelfde seed, dezelfde run). Ik heb dat straks nodig bij de herhaling in het proefplan. Ik wacht minstens drie seconden, kies met een naamstokje en laat een tweede leerling het antwoord in eigen woorden herhalen.
-->

---

# Laat je buurtweetal zien dat je model draait

- Draait het zonder foutmelding?
- Gelijk aan je handrekening?
- Uitvoer naast het controlefeit gelegd?
- Het buurtweetal keurt mijlpaal 2 goed

<Timer :minuten="4" />

<!--
VOORKENNIS (0:01 tot 0:05). Mijlpaal 2, opdracht 1 op het werkblad. Tweetallen zoeken een buurtweetal en laten elkaar in vier minuten zien: het programma draait, de eerste twee stappen kloppen met de handrekening, de uitvoer ligt naast het controlefeit, het logboek is bijgewerkt. Het buurtweetal tekent straks af, als ik op slide 9 het werkblad van R2.6 uitdeel. Eerder doe ik dat niet: het blad verklapt wat een goede vraag is. Ik doe steekproeven: "Leg regel 4 uit."
Wie niet af is, repareert nu eerst het model, volgens het logboek, en schrijft de oorzaak van een verschil op. Wie zonder werkend model komt, werkt de eerste 10 minuten van deel 1 eraan; vraag en proefplan komen daarna.
Dit haalt tegelijk de vaardigheden van vorige les op: handrekening, controlefeit, instelling.
-->

---
clicks: 1
---

# Een groter eiland: wanneer is het vol?

Konijnenmodel: groei 0,5, begin 20. Past er 500, 1000 of 2000 op het eiland? Wat gebeurt er met de tijd tot 90% vol?

<Keuze :opties="['Dubbel zo lang', 'Een paar jaar langer', 'Even lang', 'Korter']" :goed="1" />

<!--
ONTDEKKEN (0:05 tot 0:08). Voordat we het model draaien, voorspelt de klas. Iedereen schrijft een letter op het wisbordje. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik. De klas let erop hoeveel jaar erbij komt per verdubbeling van de plaats.
Goed is B: het model geeft 12, 13 en 15 jaar. Elke verdubbeling van de plaats kost een tot twee jaar. Een eiland van 2000 is dus 4 keer zo groot als een van 500, en het kost maar 3 jaar meer.
De meeste leerlingen denken A: dubbel zo groot is dubbel zo lang. Dat is de verrassing. Ik vraag: "Waarom niet? Wat doet het model in het begin?" In het begin groeit het aantal bijna zonder remming (20 konijnen op 2000 plaatsen zijn nog niets); de rem werkt pas laat. Dus de plaats telt pas aan het eind.
Een leerling verklaart waarom de tijd weinig meegroeit. Ik zeg: "Dit had ik niet geweten zonder het model. Dat is waar een model goed voor is. En zo'n vraag moet je goed stellen. Hoe? Dat is vandaag."
-->

---
clicks: 3
---

# Van vage vraag tot vraag met een antwoord

<Vragenzeef />

<!--
ONTDEKKEN (0:08 tot 0:11). Eén klik per versie. Vóór elke klik schrijven de tweetallen op het wisbordje wat er aan de vraag ontbreekt; ik kies er één. De klas let op één ding: kun je het getal in de vraag meten? Na klik 3 verklaart een leerling waarom de eerste versie geen vraag voor een model was.
Bij klik 0: "Wat gebeurt er met de konijnen als het eiland kleiner wordt?" Wat meet je? Waarmee vergelijk je? Dit is geen vraag voor een model.
Bij klik 1: "Hoe snel groeit het aantal?" Beter, maar het woord snel kun je niet meten.
Bij klik 2: de vraag met een getal om te meten (het jaar waarin 90% van de plaats vol is) en de waarden die je verandert (500, 1000, 2000). Dit kan het model beantwoorden.
Bij klik 3: het antwoord: 12, 13 en 15 jaar, met de voorwaarden (groei 0,5, begin 20).
Ik zeg: "Een goede vraag zegt wat je verandert, wat je meet en waarmee je vergelijkt."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een vraag stellen die je model beantwoordt
- Eén instelling veranderen en een tabel maken
- Een conclusie in drie delen schrijven

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de ontdekking: de leerlingen hebben net zelf gezien hoe een vage vraag scherp wordt.
Waarom dit ertoe doet: een model dat draait is nog geen onderzoek. Pas met een eerlijke proef en een conclusie die in het model blijft, weet je iets wat je eerst niet wist. Dat deden we met de epidemie in R2.4.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Doel 1 controleer ik bij mijlpaal 3, doel 2 bij CONTROLE 1 en mijlpaal 4, doel 3 bij CONTROLE 2 en in het verslag.
-->

---
clicks: 1
---

# Welke proef is eerlijk bij de vraag over de plaats?

<Keuze :opties="['Plaats én groei veranderen', 'Eén keer draaien, plaats 500', 'Alleen de plaats veranderen: 500, 1000, 2000', 'Elke keer een ander begin']" :goed="2" />

<!--
CONTROLE 1 (0:12 tot 0:14). Alle wisbordjes gaan tegelijk omhoog. Goed is C: alleen de plaats verandert, de rest blijft gelijk.
Wie A kiest, verandert twee dingen en weet niet waardoor het komt (zie R2.4). Wie B kiest, heeft niets om mee te vergelijken. Wie D kiest, verandert het begin: dat is ook een instelling, en dan zijn er weer twee.
Mondeling erachteraan: "Een tweetal draait eerst het programma en bedenkt dan wat het meet. Is dat een proefplan? Ja of nee?" Goed: nee, het plan staat er vóór de run. Wie ja zegt, ziet een plan als iets wat je achteraf opschrijft.
Heeft minder dan 80% het goed, dan zet ik het konijnenvoorbeeld op het bord, met een kolom per instelling, en kruis ik aan wat verandert.
-->

---
clicks: 5
---

<script setup>
const regels = [
  { kop: 'Vraag', tekst: 'Na hoeveel jaar is het saldo 3000 bij een inleg van 50, 100 of 150?' },
  { kop: 'Ik verander', tekst: 'alleen de inleg: 50, 100, 150 euro per jaar' },
  { kop: 'Gelijk', tekst: 'begin 1000 euro, rente 0,02 per jaar' },
  { kop: 'Ik meet', tekst: 'het eerste jaar waarin het saldo 3000 of meer is' },
  { kop: 'Herhaling', tekst: 'één run: dit model heeft geen toeval' },
]
</script>

# Een proef begint op papier

<Proefplan :regels="regels" />

<!--
VOORDOEN, hardop denken (0:14 tot 0:19). Model D (sparen) als voorbeeld, een model zonder toeval. Eén klik per regel.
1. "Eerst de vraag, precies: na hoeveel jaar is het saldo 3000? Bij drie inleggen, zodat ik kan vergelijken."
2. "Ik verander één ding: de inleg. 50, 100 en 150."
3. "Al het andere blijft gelijk: begin 1000, rente 0,02."
4. "Ik meet het eerste jaar met een saldo van 3000 of meer."
5. "Hoe vaak? Eén keer: dit model heeft geen toeval, dus elke run geeft hetzelfde. Bij een model met toeval, zoals verval of de epidemie, herhaal ik juist vaak."
De uitkomst: 23, 15 en 11 jaar. Ik vraag: "Is dubbel zoveel inleg dan de helft van de tijd?" Nee: 15 tegen 23. Waarom? De rente over het begin telt ook mee.
Ik zeg: "Dit blad is mijn plan. Pas als het klopt, draai ik het programma."
Zo moet jullie plan er straks uitzien: dezelfde vijf regels, op jullie werkblad.
-->

---
clicks: 4
---

# Zo scoort je conclusie

<Stagger :at="1">

- Niveau 0: er staat geen conclusie
- Niveau 1: geen getallen, of de echte wereld
- Niveau 2: in dit model, met getallen
- Niveau 3: ook met voorwaarden

</Stagger>

<!--
RUBRIC (0:19 tot 0:22). Ik deel nu het werkblad uit. Het buurtweetal tekent opdracht 1 af. Eén onderdeel van de beoordeling uitgelicht: de conclusie, 15 punten van de 100. De andere zes onderdelen staan op het werkblad, met de wegingen die jullie vorige les zagen.
Per niveau een voorbeeld op het bord, bij het konijnenmodel:
Niveau 1: "Op een groot eiland duurt het langer." (geen getallen, en het eiland is geen echt eiland)
Niveau 2: "In dit model duurt het bij plaats 500, 1000 en 2000 12, 13 en 15 jaar."
Niveau 3: hetzelfde, plus: "(groei 0,5, begin 20 konijnen, één run, jaar waarin het aantal 90% van de plaats haalt)." Vwo voegt toe welke aanname (R1.1) van het model de uitkomst kan vertekenen.
Dit is hetzelfde als de drie delen van R2.4: in dit model, getallen, voorwaarden.
Bij twee voorbeeldzinnen vraag ik: "Welk niveau is dit?" De klas houdt het goede aantal vingers omhoog. Wie twijfelt, krijgt een vraag: "Wat weet je nu al over de drie delen?"
-->

---
clicks: 1
---

# Welke conclusie scoort het hoogst?

<Keuze :opties="['In dit model: 12, 13 en 15 jaar (groei 0,5, begin 20)', 'Grote eilanden zijn beter voor echte konijnen', 'Het model bewijst dat konijnen 13 jaar nodig hebben', 'Plaats maakt niets uit voor de uitkomst']" :goed="0" />

<!--
CONTROLE 2 (0:22 tot 0:24). Alle wisbordjes gaan tegelijk omhoog. Goed is A: in dit model, getallen en voorwaarden: niveau 3.
B springt van het model naar de echte wereld en noemt geen getallen. C zegt dat het model iets bewijst over echte konijnen. D klopt niet: de plaats maakt wel iets uit (12, 13, 15), alleen weinig.
Heeft minder dan 80% het goed, dan leg ik de drie delen van een conclusie langs elke optie: staat "in dit model" erin? staan er getallen? staan er voorwaarden?
-->

---

# Zo gaat het verder

<Eindroute :nu="3" />

<!--
PLANNING (0:24 tot 0:25). Mijlpaal 1 en 2 zijn af. Vandaag in deze les: mijlpaal 3 (vraag en proefplan) en mijlpaal 4 (proeven en conclusie). Mijlpaal 5: verslag inleveren en gesprek.
Verslag: inleveren uiterlijk [invullen vóór de les]. Gesprek: [invullen vóór de les], ongeveer 5 minuten per leerling, tijdens werktijd.
Mijlpaal 3 keurt de buur goed in deel 1, ik doe steekproeven. Zonder goedgekeurd plan begin je niet aan de proeven: wie dat toch doet, begint straks opnieuw.
-->

---
clicks: 1
---

# Je laat een AI-chatbot je code schrijven. Wat doe je?

<Keuze :opties="['Niets, het is toch jouw programma', 'Het weglaten uit het verslag', 'Het naar je partner sturen', 'Opschrijven wat het deed, en de code kunnen uitleggen']" :goed="3" />

<!--
CONTROLE 3 (0:25 tot 0:27). De regels voor eigen werk. Alle wisbordjes gaan tegelijk omhoog. Goed is D.
Hulp is toegestaan (een voorbeeld, een partner, een uitleg), maar je schrijft op waarvoor, in je logboek, en je moet elke regel van je eigen code kunnen uitleggen in het gesprek. Lukt dat niet, dan eerst een gesprek en nog geen cijfer.
A en B zijn precies wat niet mag: hulp verzwijgen. Bij C is het doorsturen van werk overschrijven.
Dit staat ook op het werkblad, onder "Eigen werk".
-->

---

# Deel 1: vraag en proefplan

- Wat: opdracht 2, vraag en proefplan
- De eerste twee minuten werk je alleen
- Vast? Hint, buur, dan ik
- Klaar? Je buur tekent mijlpaal 3

<Timer :minuten="6" />

<!--
PRACTICUM, deel 1 (0:27 tot 0:33). Ik zeg de zes punten: wat (opdracht 2: de vraag, het proefplan en de check of je model de vraag kan beantwoorden), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achter op het blad, dan de buur, dan ik), het werk (de buur controleert mijlpaal 3) en klaar (mijlpaal 3 laten aftekenen). Ieder voor zich op papier, op hetzelfde model als de partner. Elke leerling stelt een eigen vraag; partners stellen dus niet dezelfde vraag.
De buur controleert aan de hand van opdracht 2d en tekent mijlpaal 3 af. Met dertig leerlingen en zes minuten kan ik niet iedereen aftekenen. Ik doe steekproeven: staat er een vraag met een getal om te meten, verandert één instelling, staat vast wat gelijk blijft, wordt het aantal herhalingen genoemd (bij toeval: minstens 20)?
Haalt een leerling dat niet, dan geef ik één opmerking en gaat die verder. De voorbeeldvragen per model staan in het lesplan; ik pak er een uit als een leerling vastzit.
-->

---

# Deel 2: proeven en conclusie

- Wat: opdracht 3 en 5
- Twee minuten alleen. Vast? Hint, buur
- Klaar? Je buur tekent mijlpaal 4
- Thuis: verslag, vwo ook opdracht 4

<Timer :minuten="13" />

<!--
PRACTICUM, deel 2 (0:33 tot 0:46). Ik zeg de zes punten: wat (opdracht 3 en 5: de proef, de tabel en de conclusie in drie delen), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hint, buur, dan ik), het werk (de buur tekent mijlpaal 4 af, ik doe steekproeven; het logboek werk je bij) en klaar (opdracht 4, een tweede proef, voor vwo verplicht, of opdracht 7). De computers staan aan. De rollen van typer en meelezer vervallen: elke leerling draait een eigen proef met het gezamenlijke model. Waar het kan, werken partners naast elkaar en vergelijken ze de uitkomsten.
Wat ik zie: een proef met twee veranderde instellingen, een conclusie zonder voorwaarden, een model met toeval dat één keer gedraaid is. Dan zeg ik: "Wat veranderde je? Wat blijft gelijk? Hoe vaak draaide je?"
Om 0:44 zeg ik: "Leg je pen neer. Schrijf in je logboek wat af is en wat je thuis doet." Mijlpaal 4 is ook huiswerk als je er niet uitkomt.
-->

---

# Wat neem je mee uit deze les?

1. Wat is jouw vraag en wat verander je?
2. Wat is de conclusie in drie delen?
3. Wanneer lever je in en wat gebeurt er dan?

<!--
EXIT-TICKET (0:46 tot 0:49). Ze schrijven het op een briefje met hun naam, ieder voor zich, en leveren dat bij de deur in.
Vraag 1 (doel 1 en 2): de vraag met één getal om te meten en één veranderde instelling. Vraag 2 (doel 3): in dit model, getallen, voorwaarden. Vraag 3: inleverdatum en gesprek.
Heeft iemand vraag 2 niet goed, dan ga ik eerst terug naar slide 9 en 10. Na de les sorteer ik de briefjes op vraag 2, noteer ik het percentage per antwoord en bespreek ik die leerlingen in het gesprek.
Afsluiting van het thema (0:49 tot 0:50): "Jullie hebben een model gebouwd, het getest en er iets mee onderzocht. Dat is wat een computationeel wetenschapper doet. Wat jullie niet hebben: een model dat waar is. Het model is een model; dat zeg je in je conclusie."
-->
