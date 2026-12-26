---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "P.11 Eindproject 11: presenteren en opleveren"
info: Informatica havo/vwo, eindproject kern (P).
layout: cover
---

# Eindproject 11: presenteren en opleveren

Je hebt twee minuten. Wat vertel je wel?

<!--
Les P.11. Vorige les: P.10 Eindproject 10: testen met echte gebruikers. Volgende les: P.12 Terugkijken.
Klaarleggen: wisbordjes en stiften, werkblad P.11 (één per leerling, met twee feedbackkaarten en de kaart voor de gebruiker), exit-tickets, de plattegrond van de markt (tafels per groep, een tafel is een computer met het product), de plek waar de groepen opleveren, de lijst met per groep wie bij welke ronde blijft.
De beoordeling van het eindproject staat in P.1 (Beoordeling eindproject). Vandaag telt mee: Oplevering en presentatie.
-->

---
clicks: 1
---

# Wat is een bekend gebrek in je oplevering?

<Keuze :opties="['Een fout die je verzwijgt', 'Een fout die je kent en opschrijft', 'Een fout die de tester vond', 'Een fout die al is opgelost']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.25 en P.10: bekend gebrek.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Wie C kiest, noemt waar het gebrek vandaan komt. Een tester kan ook een probleem vinden dat je oplost; dan is het geen gebrek meer.
Wie A kiest, verwart het met een verzwegen fout: die telt tegen je, een opgeschreven gebrek telt voor je (zie P.1).
Tweede vraag, mondeling, uit D1.25: "Je gaf een demo met een voorbereide proef. Waarom schrijf je de invoer vooraf op?" (zodat er op het moment zelf niets misgaat). Ik kies de leerling met een naamstokje en wacht minstens drie seconden.
Brug: "Vandaag vertel je wat je gemaakt hebt, aan een gebruiker die niets weet van jouw code. Wat moet die weten?"
Stonden er in de exit-tickets van P.10 veel oordelen? Dan zet ik er nu één om in een waarneming op het bord ("de tester snapt het niet" wordt "de tester typt het hele woord toevoegen"). Dat is het bewijs voor deel 3.
-->

---

# Twee pitches over Kluslijst

Een pitch is een kort verhaal over wat je maakte.

Jij bent Ria. Schrijf na elke pitch op wat je nog niet weet.

<!--
ONTDEKKEN (0:03 tot 0:04). Ria is de gebruiker uit P.10: een moeder die een kluslijst voor het gezin zoekt.
Opdracht (werkblad opdracht 1): na elke pitch schrijft iedereen één ding op dat Ria nog niet weet.
Ik zeg nog niets over een vaste opbouw.
-->

---
clicks: 7
---

# Wat weet Ria na elke pitch?

<Pitch />

<!--
ONTDEKKEN (0:04 tot 0:08). Eén klik per zin. Klik 1 tot 3: pitch 1, over de techniek. Dan pauzeer ik en schrijft de klas op wat Ria nog niet weet.
Klik 4 tot 7: pitch 2, over Ria. Bij elke klik gaat in de tabel een vraag op "ja".
Ik vraag na klik 3: "Wat weet Ria nu?" (dat het in Python is; ze kan er niets mee). Na klik 7: "Welke pitch zou je als Ria willen horen? Waarom?"
De klas let erop welke vragen op "ja" gaan, en een leerling legt uit waarom pitch 1 er geen beantwoordt. Ik laat de klas zelf zeggen dat de tabel onder de pitch vier vragen toont die elke gebruiker heeft, en dat pitch 1 er geen beantwoordt.
Vragen die helpen: "Wat wil Ria als eerste weten?" "Waar zag je dat het werkt?"
-->

---
layout: statement
build: words
---

# Begin bij de <Marker>gebruiker</Marker>

<!--
ONTDEKKEN (0:08 tot 0:09). De ontdekking in één zin, die een leerling zegt: een goede pitch beantwoordt de vragen van de gebruiker, niet de vragen van de maker. Nu krijgt het de vorm van vier delen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een pitch geven in vier delen
- Alles overdragen, zodat een ander verder kan
- Een pitch beoordelen met top en tip

</Stagger>

<!--
DOELEN (0:09 tot 0:10). De doelen komen pas na de ontdekking.
Doel 1: vier delen en een voorbereide proef. Doel 2: startinstructie, wat het kan en niet kan, code met README en tests. Doel 3: vier criteria, een top en een tip.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij de markt en het exit-ticket op terug.
Waarom dit ertoe doet: een product is pas af als een ander het kan gebruiken zonder jou erbij, en een gebruiker beslist in twee minuten of hij het wil.
-->

---
clicks: 4
---

# Een pitch beantwoordt vier vragen

<Stagger :at="1">

1. Voor wie, en welk probleem?
2. Laat zien wat het kan
3. Bewijs uit de test
4. Wat kan het nog niet?

</Stagger>

Deel 2 doe je met een proef: een voorbereide taak, live.

<!--
UITLEG stap 1 (0:10 tot 0:11). Eén nieuw idee: de vier delen, in deze volgorde, twee minuten samen.
Deel 2 doe je met een voorbereide proef: de taak uit je test, met invoer die je vooraf hebt opgeschreven, zodat niets mis kan gaan op het moment zelf.
Deel 3: wat testers deden en wat je daardoor veranderde (P.10). Deel 4: de bekende gebreken, eerlijk en kort.
Wat er niet bij komt: dia's, een lange uitleg van de code, humor. Bij vragen mag je de code wel laten zien.
-->

---
clicks: 1
---

# Drie testers deden taak 1 zonder hulp. Welk deel?

<Keuze :opties="['Voor wie en welk probleem', 'Laat zien wat het kan', 'Wat het nog niet kan', 'Bewijs uit de test']" :goed="3" />

<!--
CONTROLE 1 (0:11 tot 0:12). Wisbordjes, tegelijk omhoog.
Goed: D. Een zin met "testers deden" en een uitkomst is bewijs. Wie B kiest, verwart bewijs met laten zien: laten zien doe je zelf, bewijs komt van anderen.
Wie A kiest, kijkt naar het begin van de pitch; dat is het probleem van de gebruiker, nog niet wat de test leerde.
Heeft minder dan 80% het goed, dan zet ik nog drie zinnen op het bord: welk deel?
-->

---
clicks: 6
---

# Helpt dit Ria beslissen?

<ZegWeg />

<!--
VOORDOEN (0:12 tot 0:15). Eén klik per feit. Vóór elke klik voorspelt de klas: zeggen of weglaten? De klas let erop of het feit Ria helpt beslissen, en een leerling legt mijn keuze uit. Ik denk hardop en vraag steeds hetzelfde: helpt dit Ria beslissen of ze het wil gebruiken?
Klik 1: "84 regels Python. Ria vraagt niet hoe lang het is. Laat ik weg. Als iemand ernaar vraagt, zeg ik het."
Klik 2: "Drie testers kozen de dag zonder hulp. Dit is het bewijs dat de verbetering werkt. Zeggen."
Klik 3: "Een lijst met dictionaries. Voor mij handig, voor Ria niets. Weglaten."
Klik 4: "Ria vergat steeds wie de was ophing. Het probleem in haar woorden. Dat zeg ik als eerste."
Klik 5: "Je moet de letter typen, niet het woord toevoegen. Dat wil ik niet zeggen. Maar typt ze het woord, dan krijgt ze Onbekende keuze en weet ze niet waarom. Eerlijk is beter, en het kost me tien seconden."
Klik 6: "Vijf functies en een testbestand. Dat zet ik in de README en vertel ik als iemand erom vraagt."
Daarna: "Wat blijft er over? Het probleem, een proef, het bewijs en een gebrek. Dat zijn de vier delen. Mijn proef staat op papier: t, was ophangen, do, l. Zo gaat er niets mis."
-->

---
clicks: 1
---

# Welk feit zeg je aan Ria?

<Keuze :opties="['Het programma is 84 regels lang', 'Drie testers kozen de dag zonder hulp', 'Het heeft een while-lus', 'Het gebruikt een lijst met dictionaries']" :goed="1" />

<!--
CONTROLE 2 (0:15 tot 0:16). Wisbordjes, tegelijk omhoog.
Goed: B. De andere drie gaan over hoe het gebouwd is. Ria besluit op wat het voor haar doet.
Wie A, C of D kiest, vertelt wat de maker mooi vindt. Ik vraag: "Wat zou Ria daarmee doen?"
Heeft minder dan 80% het goed, dan geef ik nog twee feiten en zeg ik hardop: "Helpt dit haar beslissen?"
-->

---
clicks: 6
---

# Ria krijgt meer dan het programma

<div class="ov">
<div>

**Voor de gebruiker**

<div v-click="1">Hoe je het start</div>
<div v-click="2">De hoofdtaak, met een voorbeeld</div>
<div v-click="3">Wat het niet kan</div>

</div>
<div>

**Voor de volgende maker**

<div v-click="4">De README, bijgewerkt</div>
<div v-click="5">De code met tests en testrapport</div>
<div v-click="6">Wat je zelf deed en wie hielp</div>

</div>
</div>

Samen heet dit het opleverdossier.

<style>
.ov { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; font-size: 26px; line-height: 1.4; margin-top: 10px; }
</style>

<!--
UITLEG stap 2 (0:16 tot 0:18). Eén nieuw idee: opleveren is overdragen aan twee lezers. Links staat Ria: ze kent jou niet en jij bent er niet bij. Rechts staat de volgende maker, en ook de docent die nakijkt.
Klik 1 tot 3: de startregel uit de README van P.9 ("python3 kluslijst.py"), de hoofdtaak met een voorbeeld, en de bekende gebreken uit P.10.
Klik 4 tot 6: de README van P.9 met een kop erbij voor de volgende maker (de opbouw, hoe je de tests draait), de code met de tests en het testrapport, en de verklaring over eigen werk en hulp (zoals in D1.25).
Alles staat in de repository van de groep (P.4 maakte hem, P.5 zette het delen op); de README is die uit P.9, bijgewerkt na P.10. Het product dat je presenteert is het product dat je oplevert.
Wat er niet bij komt: documentatietools, licenties.
-->

---
clicks: 1
---

# Wat heeft Ria nodig om het zonder jou te gebruiken?

<Keuze :opties="['De code en de tests', 'Een uitleg van de while-lus', 'Hoe ze het start, wat het kan en niet kan', 'Je telefoonnummer']" :goed="2" />

<!--
CONTROLE 3 (0:18 tot 0:19). Wisbordjes, tegelijk omhoog.
Goed: C. De code is voor de volgende maker (rechterkant), niet voor Ria. Een telefoonnummer is een vangnet, geen overdracht.
Wie A kiest, zet de maker en de gebruiker door elkaar. Dan ga ik terug naar slide 11.
Heeft minder dan 80% het goed, dan lopen we samen de README van Kluslijst door (werkblad opdracht 3; de README van Kluslijst staat in het lesplan).
-->

---
clicks: 4
---

# Waar letten de bezoekers op?

<Stagger :at="1">

1. Gebruiker en probleem zijn duidelijk
2. De proef werkt en laat de taak zien
3. Er is bewijs, en de gebreken zijn genoemd
4. Beide vertellers spreken en beantwoorden vragen

</Stagger>

Per punt geef je 0 tot 3.

<!--
UITLEG stap 3 (0:19 tot 0:21). Eén nieuw idee: de vier criteria op de feedbackkaart. Per criterium geeft de bezoeker 0 tot 3 (zie werkblad), plus een top en een tip.
1: na twee minuten kan een bezoeker in één zin zeggen voor wie het is. 2: de proef is voorbereid en het product doet wat de taak vraagt. 3: er is bewijs van een tester en de bekende gebreken zijn genoemd. 4: elk groepslid spreekt en kan op een vraag over zijn deel antwoorden (A3).
De criteria horen bij het onderdeel Oplevering en presentatie uit het raamwerk van P.1; dit is geen tweede rubric.
Wat er niet bij komt: stemgebruik, kleding, dia's.
-->

---
clicks: 1
---

# "Leuk gedaan." Is dat een top?

<Keuze :opties="['Nee, een top zegt wat precies goed was', 'Ja, het is vriendelijk', 'Ja, als het enthousiast klinkt', 'Alleen met een tip erbij']" :goed="0" />

<!--
CONTROLE 4 (0:21 tot 0:22). Wisbordjes, tegelijk omhoog.
Goed: A. Een top noemt wat je zag en bij welk criterium: "Ik zag dat de proef de taak van Ria precies liet zien (criterium 2)."
Een tip zegt wat je anders had gedaan, in dezelfde taal: "Zeg de bekende gebreken eerder." Geen oordeel over de mensen.
Wie B, C of D kiest, schrijft een compliment of een algemene tip. Voor de markt lees ik één voorbeeld voor van een goede top en tip.
Heeft minder dan 80% het goed, dan zet ik nog twee voorbeelden op het bord: top of niet?
-->

---

# Bereid je pitch en je dossier voor

- Opdracht 2a: vier delen, twee zinnen elk
- Opdracht 2b en c: proef en rollen
- Opdracht 3: controleer het opleverdossier
- Vast? Eerst je groep, dan ik

Klaar? Opdracht 6. Thuis: opleveren. Vwo ook 5.

<Timer :minuten="7" />

<!--
PRACTICUM, VOORBEREIDEN (0:22 tot 0:29). Begin pas als controle 2 en 3 goed gingen. Werkblad opdracht 2 en 3. Ik zeg de zes punten: wat (opdracht 2 en 3), hoe (in de groep, de eerste twee minuten schrijft iedereen zonder hulp), hoe lang (de timer, daarna twee rondes markt), hulp (eerst een groepslid, dan ik), het werk (oplevering naar de afgesproken plek, ik kijk naar de pitch) en klaar (de pitch oefenen met de klok, daarna opdracht 6). Ik vraag "Hoe weet je dat dit Ria helpt beslissen?".
Richttijd: drie minuten de vier delen schrijven, één minuut de proef kiezen en oefenen, één minuut verdelen, twee minuten het opleverdossier. Wie klaar is oefent de pitch met de klok.
Ik loop langs de groepen: begint de pitch bij Ria en niet bij de code? Is de proef opgeschreven? Staat er een bekend gebrek?
Is het opleverdossier van een groep leeg, dan is de oplevering de eerste prioriteit en mag de pitch korter.
De groepsindeling voor de markt hangt: in elke ronde blijven twee leerlingen (groep van drie: in ronde 1 blijven A en C, in ronde 2 B en C; C is de leerling die het minst sprak), de rest bezoekt.
-->

---

# Ronde 1: twee vertellen, de rest bezoekt

Bezoek twee tafels. Per pitch één kaart van opdracht 4.

<Timer :minuten="8" />

<!--
DEMOMARKT RONDE 1 (0:29 tot 0:37). Twee bezoeken van vier minuten: pitch twee minuten, een vraag één minuut, de bezoeker schrijft de feedbackkaart één minuut. De blijvers delen de vier delen onder elkaar (elk twee delen).
Bezoekers gaan in tweetallen naar een tafel van een groep die zij niet kennen; na vier minuten naar de volgende tafel. Geen tafel met meer dan twee bezoekers.
De echte gebruiker (als die er is) schuift aan bij de tafel van de eigen groep en krijgt een eigen kaart: "Wil je dit blijven gebruiken? Waarom?"
Ik kijk per groep ongeveer een minuut naar een pitch en schrijf op: gebruiker en probleem, proef, bewijs, spreken. Ik zeg zelf niets.
-->

---

# Ronde 2: wissel, nu andersom

Weer twee tafels en twee kaarten van opdracht 4.

<Timer :minuten="8" />

<!--
DEMOMARKT RONDE 2 (0:37 tot 0:46). Eerst één minuut wisselen: wie bleef, gaat bezoeken, en andersom. Groep van drie: nu blijven B en C, A bezoekt. C, de leerling die het minst sprak, gaat bij het laatste bezoek zelf naar één tafel.
Daarna weer twee bezoeken van vier minuten.
Ik let op: alle groepsleden hebben gesproken (A3). Wie niet sprak, krijgt van mij een vraag bij de tafel.
Om 0:45 zeg ik: "Laat de laatste feedbackkaart bij de groep achter."
-->

---

# Wat neem je mee uit deze les?

1. Schrijf de eerste zin van je pitch
2. Noem twee dingen die in je README horen
3. Schrijf een top en een tip

<!--
EXIT-TICKET (0:46 tot 0:50). Na de les noteer ik per antwoord het percentage. Iedereen werkt alleen, op een briefje met naam, en levert het in bij de deur.
Vraag 1 (doel 1): eerste zin: voor wie en welk probleem, in de woorden van de gebruiker (geen "wij hebben ... gemaakt"). Vraag 2 (doel 2): bijvoorbeeld hoe je het start en wat het niet kan. Vraag 3 (doel 3): een top en een tip over één criterium van een groep die je zag.
Vandaag zag ik de pitch. Het opleverdossier bekijk ik na de inleverdatum in de repository. Hebben minder dan 80% vraag 1 goed, dan begin ik P.12 met één voorbeeld van een eerste zin die bij de gebruiker begint.
-->

---
layout: end
---

# Wat deed dit met mensen?

Volgende les: terugkijken

<!--
AFSLUITING (0:49). Vooruitblik op P.12. Huiswerk: de oplevering aan de echte gebruiker overhandigen (of sturen) met de vraag "Wil je dit blijven gebruiken? Waarom?" en het antwoord meenemen naar P.12. Wie dat niet haalt, neemt de reacties van de testers uit P.10 mee.
-->
