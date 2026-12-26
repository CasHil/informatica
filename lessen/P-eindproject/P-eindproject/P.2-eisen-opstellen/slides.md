---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "P.2 Eindproject 2: eisen opstellen"
info: Informatica havo/vwo, eindproject kern, les 2.
layout: cover
---

# Eisen opstellen

Wat moet het product kunnen?

<!--
Les P.2, tweede les van het eindproject. Vorige les: P.1 Een probleem en een gebruiker kiezen. Volgende les: P.3 Eindproject 3: een ontwerp maken.
Klaarleggen: wisbordjes en stiften, het werkblad van P.1 (kansblad, blad 1 tot en met 3) en dat van P.2, losse briefjes (acht per leerling), exit-tickets.
Deze les hoort bij mijlpaal 2 (de eisenlijst, 10 procent van het cijfer, samen).
Aftekenen: de groepen leggen het kansblad open op tafel; ik teken mijlpaal 1 (deel b) af tijdens slide 12 (zie het lesplan).
-->

---

# Schrijf één zin: wat gebeurde er de laatste keer?

Uit jullie interview. Schrijf het op je wisbordje.

<!--
VOORKENNIS (0:00 tot 0:03). Iedereen schrijft één zin uit het interviewverhaal: wat deed de gebruiker de laatste keer dat het misging. Op mijn teken gaan de bordjes tegelijk omhoog.
Ik kijk of er een feit in staat (een getal, een tijd). Een zin als "het is druk" is een mening: vraag "wanneer was dat?".
Groepen die het interview niet hebben kunnen doen: zij schrijven de zin van Noor (9 van de 14 ouders om zes uur). Ze doen vandaag het reserveblad (werkblad, onderaan).
Tweede vraag, mondeling, uit D1.9: "Wat is het verschil tussen een gewoon geval en een randgeval bij een test?" Ik wacht minstens drie seconden, kies de leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Goed: een gewoon geval is een invoer die je verwacht, een randgeval zit op of net naast de grens. Wie dat niet weet, heeft de slides over het criterium extra nodig.
Brugzin: "Uit zo'n verhaal komen wensen. Vandaag leren we welke wensen echt nodig zijn."
-->

---

# Noor krijgt niet alles. Welke wens schrap je?

Noor weet te laat wie er komt.

Vuist: zonder deze wens blijft haar probleem. Platte hand: ook zonder deze wens is het opgelost.

<!--
ONTDEKKEN (0:03 tot 0:04). Ik herhaal Noors probleemstelling uit P.1. De klas krijgt negen wensen van Noor te zien, één voor één, in willekeurige volgorde.
Spelregel voor de volgende slide: bij elke wens die ik schrap, houdt iedereen op mijn teken tegelijk een vuist (zonder deze wens blijft het probleem) of een platte hand (ook zonder deze wens is het opgelost) omhoog. Eerst voorspellen, dan klikken.
-->

---
clicks: 10
---

# Wat als we één wens schrappen?

<Schrapproef />

<!--
ONTDEKKEN (0:04 tot 0:10). Eén klik per wens; vóór elke klik houdt de klas een vuist of een hand omhoog en tel ik hardop hoeveel vuisten ik zie.
Klik 1, het rooster: platte hand. Het staat al in de club-app.
Klik 2, bewaren in een bestand: hier verschillen ze. Veel leerlingen steken een hand omhoog. Ik zeg niets en klik. De reacties komen de hele middag binnen, dus zonder bewaren is alles weg zodra het programma dicht gaat. Een vuist dus. Ik vraag: "In het uitleenprogramma van D1.22 was bewaren een uitbreiding. Waarom hier niet?" De context bepaalt het.
Klik 3 en 6: dat lost een ander probleem op of kan niet: doelpunten en berichten sturen.
Klik 4, 7 en 8: de drie wensen die het probleem zelf oplossen.
Klik 5: tonen wie nog niet reageerde. Opgelost, maar lastiger. Klik 9: kleuren en logo, leuk, lost niets op.
Klik 10: de vier namen. Een leerling zegt in eigen woorden wat het verschil is, voordat ik verderga.
De klas let op de vraag: is Noors probleem nog opgelost zonder deze wens? Bij klik 10 legt een willekeurige leerling dat uit en zegt een tweede leerling het na in eigen woorden.
-->

---
layout: statement
build: words
---

# Zonder een <Marker>moet-eis</Marker> is het probleem niet opgelost

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin, net door de klas gezegd. Nu krijgen de vier uitkomsten hun naam. In het vak heet dit MoSCoW; ik zeg dat één keer en gebruik die term verder niet.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Wensen sorteren: wat moet echt?
- Een eis zo schrijven dat je test
- Controleren of je lijst het probleem oplost

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Na de ontdekking: de klas heeft het sorteren net zelf gedaan.
Per doel een werkwoord en hoe je het laat zien: wensen sorteren en zeggen waarom, een criterium met twee bedragen op de grens schrijven, en zeggen welke eis welk deel van de probleemstelling oplost.
Waarom: je hebt vier bouwronden. Wie alles wil, is niet klaar. Wie weet wat moet, bouwt dat eerst.
Eén zin over het project: dit is mijlpaal 2, de eisenlijst. Hij telt voor 10 procent van het cijfer, voor de hele groep.
-->

---
clicks: 4
---

# Vraag steeds: wat als dit ontbreekt?

<Stagger :at="1">

- Moet: het probleem blijft staan
- Zou moeten: opgelost, maar lastiger
- Kan: de gebruiker merkt het amper
- Nu niet: ander probleem, of onmogelijk

</Stagger>

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: de naam hangt aan het antwoord op één vraag. Niet aan wat leuk, groot of moeilijk is.
"Moet" is niet "belangrijk" en niet "wat de gebruiker wil". Het is: zonder dit blijft het probleem uit de probleemstelling staan.
Ik houd de moet-lijst klein: vier tot zes eisen. Meer past niet in vier bouwronden. "Nu niet" is geen weggooien: je schrijft de reden erbij en bewaart het voor later.
Daarna meteen CONTROLE 1.
-->

---
clicks: 1
---

# Boeken raken kwijt. Wens: opschrijven wie wat leent

Moet, zou moeten, kan of nu niet?

<Keuze :opties="['Moet', 'Zou moeten', 'Kan', 'Nu niet']" :goed="0" />

<!--
CONTROLE 1 (0:14 tot 0:16). Klassenbibliotheek, probleem: boeken raken kwijt. Wisbordjes, tegelijk omhoog. Goed: A (moet).
Zonder opschrijven wie welk boek heeft, blijft het probleem staan: de vraag "wie heeft het?" is het probleem zelf.
Wie B kiest: "Kan de gebruiker het probleem zonder dit oplossen?" Nee, dus moet.
Wie C kiest, denkt aan een extra: een overzicht per leerling. Dat is een uitbreiding op het opschrijven, niet het opschrijven.
Wie D kiest, ziet geen probleem met boeken. Terug naar de probleemstelling.
Heeft minder dan 80% het goed, dan zet ik nog een wens op het bord: "Een stickertje per boek." Moet of kan? (kan)
-->

---
clicks: 3
---

# Een goede eis heeft een getal en een uitkomst

**Eis:** Het programma meldt of er genoeg spelers zijn.

<v-click>

**Als** 8 spelers komen, **dan** staat er: Genoeg: de training gaat door.

</v-click>

<v-click>

**Als** 7 spelers komen, **dan** staat er: Te weinig: nog 1 speler nodig.

</v-click>

<v-click>

**Zo'n Als-dan heet een criterium. Test op de grens en eronder.**

</v-click>

<!--
UITLEG stap 2 en VOORDOEN (0:16 tot 0:20). Eén nieuw idee: een acceptatiecriterium, een Als-dan met echte getallen. Daarmee kan de gebruiker zelf zien dat de eis klaar is.
Voordat ik klik: "Sam en Daan testen deze eis. Sam typt 10 spelers, Daan typt 3. Zijn ze het eens dat het klopt? Wat is 'genoeg'?" Ze zijn het niet eens: dat is een eis zonder getal.
Klik 1: "Hoeveel is genoeg? Noor zei: minimaal 8, dat zegt de club. Ik schrijf het zo: als 8 spelers komen, dan staat er ... Nu kunnen Sam en Daan allebei testen en zijn ze het eens."
Klik 2: "Maar 8 klopt alleen als 7 niet ook 'genoeg' zegt. Ik test net eronder: bij 7 staat er te weinig, en hoeveel er nog bij moet. Dit is mijn randgeval."
Klik 3: "Fouten zitten op de grens: 7 of 8, 'groter dan 8' of 'minstens 8'. Dus test ik daar."
-->

---
clicks: 1
---

# Welk criterium is goed?

Eis: het programma toont het gemiddelde cijfer.

<Keuze :opties="['Het gemiddelde klopt altijd.', 'Het toont het gemiddelde snel.', 'Bij de cijfers 6, 8 en 7 staat er 7,0.', 'Het gemiddelde ziet er duidelijk uit.']" :goed="2" />

<!--
CONTROLE 2 (0:20 tot 0:22). Wisbordjes, tegelijk omhoog. Goed: C. (6 + 8 + 7) : 3 = 7,0.
A, B en D hebben geen invoer en geen verwachte uitkomst: twee testers zijn het nooit eens.
Wie A kiest: "Hoe test je 'altijd'?" Wie B of D kiest: "Hoe snel? Wat is duidelijk? Geef een getal."
Heeft minder dan 80% het goed, dan schrijven we B samen om tot er een invoer en een uitkomst in staat.
-->

---
clicks: 1
---

# 310 fietsen of meer is vol. Welke twee test je?

Je test op de grens en net eronder.

<Keuze :opties="['0 en 600', '309 en 310', '300 en 320', '310 en 330']" :goed="1" />

<!--
CONTROLE 3 (0:22 tot 0:24). Eis: bij 310 fietsen of meer meldt het programma "Vol". Wisbordjes, tegelijk omhoog. Goed: B.
309 geeft nog niet vol, 310 wel. Fouten in code zitten meestal op de grens: > tegenover >=.
Wie A kiest: ver van de grens, de test vangt de fout niet. Wie C of D kiest: dichtbij, maar niet op de grens zelf.
Heeft minder dan 80% het goed, dan geef ik nog één voorbeeld: "Vanaf 20 euro korting." Welke twee bedragen test je?
-->

---
clicks: 2
---

# Yara geeft 10% korting vanaf 20 euro

Schrijf in je groep het criterium. Welke twee bedragen test je?

<div v-click="1">
<Keuze :opties="['19,99 en 20,00', '10 en 30', '0 en 100', '20,00 en 20,01']" :goed="0" :at="2" />
</div>

<Timer :minuten="4" />

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:24 tot 0:30). Ik doe: Noors criterium op de vorige slides. Wij doen: samen de eis uitspreken ("het programma geeft 10% korting vanaf 20 euro"). Jij doet: elke groep schrijft Als-dan bij twee bedragen, vier minuten. Twijfelt een groep, dan geef ik geen bedragen voor maar vraag ik: "Waar verandert de uitkomst, en welk bedrag ligt daar één cent onder?"
Terwijl de groepen schrijven, loop ik langs en teken mijlpaal 1 (deel b) af: ik lees de probleemstelling en kijk of het interviewblad twee verhalen met feiten heeft. Wat ik niet haal, teken ik af tijdens het zelfstandig werken.
Na vier minuten: elke groep schrijft de twee bedragen op het wisbordje (de opties staan nog niet op het scherm), bordjes omhoog. Klik 1 toont de vier opties, klik 2 het goede antwoord. Goed: 19,99 en 20,00. Bij 19,99 betaal je 19,99 (geen korting); bij 20,00 betaal je 18,00.
Wie B of C kiest, test ver van de grens. Wie D kiest, test niet net eronder: dan mis je de fout dat de korting al bij 19,99 begint.
Wie klaar is, na klik 2: "Bij welke bestellingen betaal je minder dan iemand die voor 19,99 bestelt?" (van 20,00 tot en met 22,20: 22,20 keer 0,9 is 19,98). Heeft minder dan 80% het goed, dan geef ik nog een voorbeeld op het bord (vanaf 5 flesjes een mandje gratis: 4 en 5).
-->

---

# Maak jullie eisenlijst

- Blad 4, in de groep
- Eerste twee minuten: geen hulp
- Vast? Eerst je groep, dan ik
- Klaar? Doe de extra opdracht

Thuis: lijst afmaken en aan je gebruiker tonen. Vwo ook: ongeldige invoer.

<Timer :minuten="15" />

<!--
ZELFSTANDIG WERKEN, in de groep (0:30 tot 0:45). Begin pas als controle 2 tot en met 4 goed gingen. Werkblad blad 4. Tijden: stap 1 drie minuten, stap 2 drie minuten, stap 3 zeven minuten, stap 4 twee minuten.
Ik zeg de zes punten: wat (blad 4, stap 1 tot en met 4), hoe (in de groep, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de groep, dan ik), het werk (jullie leveren een foto in en houden het papier; wat niet af is, is huiswerk) en klaar (de extra opdracht onderaan het werkblad).
Wie bij controle 2, 3 of 4 fout had, werkt eerst met mij aan stap 1. Tijdens het rondlopen vraag ik "Hoe weet je dat het probleem nog is opgelost?" of "Hoe controleer je dat twee mensen hetzelfde zien?".
Elk groepslid schrijft de criteria bij een deel van de moet-eisen (parallel, dan wisselen). Wat niet af is, is huiswerk.
Ik loop langs en kijk: is de moet-lijst vier tot zes lang? Lost hij de probleemstelling op? Staat er bij elk criterium een getal?
Groepen zonder eigen interview doen het reserveblad (Noor).
-->

---

# Wat neem je mee uit deze les?

1. Noem één moet-eis en leg uit waarom
2. Schrijf het criterium, met een grenstest
3. Lost je moet-lijst het probleem op?

<!--
EXIT-TICKET (0:45 tot 0:49). Iedereen werkt alleen, op een briefje met naam en groep, en levert het in bij de deur. Per vraag het doel: vraag 1 doel 1, vraag 2 doel 2, vraag 3 doel 3. Na de les noteer ik per vraag het percentage goed en fout (zie het lesplan). Vraag 1 goed: een moet-eis met "zonder dit blijft het probleem staan". Vraag 2 goed: invoer, uitkomst en grenstest. Vraag 3 goed: koppeling aan de probleemstelling.
Ik leg de briefjes per groep naast elkaar: noemen twee groepsleden een andere moet-eis of zijn ze het oneens over wat het probleem oplost, dan loop ik daar eerst langs in P.3.
-->

---
layout: end
---

# Eerst wat moet, dan de rest

Huiswerk: lijst afmaken

<!--
AFSLUITING (0:49 tot 0:50). Huiswerk: de eisenlijst afmaken met criteria bij alle moet-eisen; als de gebruiker bereikbaar is, laat hem de moet-lijst zien en schrijf op wat hij zegt (vijf minuten).
Volgende les P.3: we ontwerpen wat jullie hebben besloten te maken. Neem de eisenlijst mee.
-->
