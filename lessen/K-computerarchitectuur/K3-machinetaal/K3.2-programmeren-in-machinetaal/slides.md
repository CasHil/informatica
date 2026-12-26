---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "K3.2 Programmeren in machinetaal"
info: Informatica havo/vwo, keuzethema K Computerarchitectuur, subdomein K3 Machinetaal.
layout: cover
---

# Programmeren in machinetaal

Kun jij twee getallen omwisselen?

<!--
Les K3.2. Vorige les: K3.1 (de instructieset). Volgende les: K4.1 (havo, waarom chips verschillen) of K3.3 (vwo, lussen en geheugen).
Klaarleggen: wisbordjes en stiften, werkblad K3.2 (één per leerling, met de instructiekaart op de achterkant), exit-tickets.
Voor opdracht 6 (huiswerk): het bestand machine.py op de plek zetten waar leerlingen het kunnen ophalen.
Woorden uit K3.1: instructie, instructieset, opcode, operand, machinetaal, `#`.
-->

---
clicks: 1
---

# Wat betekent 412?

Schrijf de letter op je wisbordje.

<Keuze :opties="['BEWAAR 12', 'LAAD 12', 'BEWAAR #12', 'TEL 12']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit K3.1. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: A. Opcode 4 is BEWAAR, operand 12 is een celnummer.
Wie B kiest, kent de opcodes niet uit het hoofd. De kaart mag erbij. Wie C kiest, voegt een hekje toe dat er niet staat (BEWAAR kent geen hekje). Wie D kiest, leest 4 als TEL.
Heeft minder dan 80% het goed, dan pak ik de kaart erbij en doe ik twee omzettingen op het bord (303, 905).
Mondeling, uit E1.3: "De teller staat op 3 en de instructie in cel 3 is TEL 10. Waar staat de teller daarna?" Op 4. Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
Als brug zeg ik: "Vorige les las je instructies. Vandaag schrijf je er een programma mee. Eerst een raadsel."
-->

---

# Cel 10 bevat 7, cel 11 bevat 2

<InstructieMachine :programma="[]" :data="{ 10: 7, 11: 2 }" modus="kaal" />

Schrijf met je buur een programma dat ze omwisselt. Schrijf het op een blaadje en voer het met de hand uit.

<!--
ONTDEKKEN (0:03 tot 0:07). Dit is werkblad opdracht 1, maar op een kladblaadje: het werkblad deel ik pas op slide 6 uit. Elk tweetal krijgt wel de instructiekaart. Ongeveer vier minuten. Het programma begint in cel 0 en eindigt met STOP. Na afloop moet in cel 10 een 2 staan en in cel 11 een 7.
Ik zeg niets over een derde cel. Ik loop rond en kijk welke programma's ik zie. De meeste tweetallen schrijven LAAD 11, BEWAAR 10, LAAD 10, BEWAAR 11, STOP. Ik vraag aan wie klaar is: "Heb je het uitgevoerd, met de hand, regel voor regel?"
-->

---

# Wat staat straks in cel 10 en 11?

<Speeltuin programma="LAAD 11&#10;BEWAAR 10&#10;LAAD 10&#10;BEWAAR 11&#10;STOP" data="10=7, 11=2" />

<!--
ONTDEKKEN (0:07 tot 0:11). Bedien deze slide in het venster dat de klas ziet. Ik typ het programma van een tweetal (meestal het hierboven) en klik op Laad. Eerst voorspelt de klas: wat staat er in cel 10 en 11 na afloop? De klas let op cel 10 en 11 en op de instructie die de 7 kwijtmaakt. Dan druk ik op Draai.
Uitkomst: 2 en 2. De 7 is weg. Ik vraag: "Waar ging de 7 heen? Welke instructie maakte hem kwijt?" (BEWAAR 10 in stap 2: A bevatte de 2, de 7 stond alleen in cel 10 en werd overschreven).
Een leerling zegt de fout in eigen woorden. Daarna pas ga ik naar de volgende slide. Wie het al goed had (met een derde cel), laat ik zeggen waarom hij die erbij nam.
-->

---
layout: statement
build: words
---

# A houdt maar <Marker>één</Marker> getal vast

<!--
ONTDEKKEN (0:11). De ontdekking in één zin: de machine heeft één rekenvakje. Wat je nog nodig hebt, moet je eerst veiligstellen in een cel. Die cel heet in dit vak een tijdelijke cel.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Eerst plannen, dan een programma schrijven
- Een getal bewaren in een tijdelijke cel
- De fout in een programma vinden

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Nu deel ik het werkblad uit. Opdracht 1 hoeven ze niet over te schrijven. Waarom dit ertoe doet: een programma in machinetaal kent geen variabelen met namen. Je moet zelf bijhouden wat waar staat. Wie dat plan niet maakt, overschrijft zijn eigen gegevens, zoals net.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria. Doel 1 controleer ik bij CONTROLE 5 en 7, doel 2 bij CONTROLE 1, 2 en 3, doel 3 bij CONTROLE 6. Alle drie komen terug in het exit-ticket.
-->

---
clicks: 7
---

# Bewaar wat je nog nodig hebt

<InstructieMachine :programma="['LAAD 10', 'BEWAAR 12', 'LAAD 11', 'BEWAAR 10', 'LAAD 12', 'BEWAAR 11', 'STOP']" :data="{ 10: 7, 11: 2 }" />

<!--
UITLEG stap 1 (0:12 tot 0:17). Eén nieuw idee: de tijdelijke cel. Voor de eerste klik vraag ik: "Wat moet je eerst veiligstellen?" (de 7). Ik loop het programma regel voor regel na en noem de waarden van A en de cellen hardop.
Klik 1: "Laad cel 10: A is 7." Klik 2: "Bewaar de 7 in cel 12. Cel 12 is mijn tijdelijke cel. Nu staat de 7 op twee plekken, dus ik mag cel 10 straks overschrijven."
Klik 3: "Laad cel 11: A is 2." Klik 4: "Bewaar in cel 10: cel 10 is nu 2. De oude 7 is niet verloren, die staat in cel 12."
Klik 5: "Laad cel 12: A is weer 7." Klik 6: "Bewaar in cel 11: cel 11 is 7." Klik 7: "STOP."
De regel in één zin: voordat je een cel overschrijft, controleer je of de oude inhoud nog ergens anders staat of niet meer nodig is. Nog niet: een wisselprogramma zonder derde cel (vwo-opdracht 7).
CONTROLE 1 (wisbordje): "Is cel 11, een van de twee cellen die je wisselt, een tijdelijke cel, ja of nee?" (Nee: een tijdelijke cel bewaart alleen een getal tussendoor.)
CONTROLE 2 (wisbordje): "Overschrijft LAAD 10 de inhoud van cel 10, ja of nee?" (Nee: LAAD leest alleen; alleen BEWAAR overschrijft een cel.)
-->

---
clicks: 1
---

# Waarom mislukte het eerste programma?

<Keuze :opties="['BEWAAR werkt niet', 'A is te klein', 'De 7 werd overschreven voordat hij bewaard was', 'LAAD pakt de verkeerde cel']" :goed="2" />

<!--
CONTROLE 3 (0:16 tot 0:17). Doel 2. Wisbordjes, tegelijk omhoog.
Goed: C. BEWAAR 10 zette de 2 in cel 10 terwijl de 7 nergens anders stond.
Wie A kiest, geeft de machine de schuld: BEWAAR deed precies wat er stond. Wie B kiest, denkt dat A zijn getal niet vasthoudt; A houdt zijn getal wel vast, maar heeft maar één plek. Wie D kiest, ziet de fout bij het laden; LAAD pakte de goede cel.
Heeft minder dan 80% het goed, dan laat ik klik 1 tot en met 4 van de vorige slide nog eens zien en zegt de klas bij elke klik waar de 7 staat.
-->

---
clicks: 3
---

# Eerst een plan, dan de instructies

<div class="plan">
<table>
<thead><tr><th>cel</th><th>wat staat erin</th></tr></thead>
<tbody>
<tr><td>10</td><td>aantal kaartjes x (invoer)</td></tr>
<tr><td>11</td><td>de prijs (uitkomst)</td></tr>
</tbody>
</table>
<p v-click>Een kaartje kost 3. Reserveren kost 2. Prijs = 3x + 2</p>
<p v-click>Laad x, tel x twee keer erbij, tel 2 erbij, bewaar, toon</p>
<p v-click><code>LAAD 10, TEL 10, TEL 10, TEL #2,</code><br><code>BEWAAR 11, TOON 11, STOP</code></p>
</div>

<style>
.plan p { margin: 8px 0; }
.plan table { margin-top: 8px; margin-bottom: 8px; }
</style>

<!--
VOORDOEN, hardop denken (0:17 tot 0:21). Drie stappen, één klik per stap. Een leerling leest de opgave voor.
Vóór klik 1: "Ik begin niet met instructies. Ik begin met de vraag: wat staat waar? De invoer, x, zet ik in cel 10. De uitkomst krijgt cel 11. Het programma zelf staat vanaf cel 0, daar blijf ik vanaf."
Klik 1: "De prijs is drie keer x plus 2. Dat is mijn formule."
Klik 2: "Nu in woorden, in de volgorde van de machine. Laden: x. Er is geen MAAL, dus drie keer x is x drie keer: laden en twee keer erbij tellen. Dan 2 erbij. Hier is het getal zelf, dus met een hekje. Dan bewaren, tonen."
Klik 3: "Pas nu schrijf ik de instructies. LAAD 10. TEL 10, TEL 10. TEL hekje 2. BEWAAR 11. TOON 11. STOP."
Nog niet: namen voor cellen en lussen. Het plan staat op papier, niet in het programma.
CONTROLE 4 (wisbordje): "Is een lijst instructies al een geheugenplan, ja of nee?" (Nee: een geheugenplan legt eerst vast welk getal in welke cel staat.)
-->

---
clicks: 7
---

# Test het programma met x is 5

<InstructieMachine :programma="['LAAD 10', 'TEL 10', 'TEL 10', 'TEL #2', 'BEWAAR 11', 'TOON 11', 'STOP']" :data="{ 10: 5 }" />

<!--
VOORDOEN (0:21 tot 0:23). Ik test mijn programma met één getal waarvan ik het antwoord ken: 3 keer 5 plus 2 is 17.
Klik 1: "A is 5." Klik 2: "10." Klik 3: "15." Klik 4: "Hekje 2, dus 17." Klik 5: "Bewaar in cel 11." Klik 6: "Toon: 17 op het scherm. Klopt met mijn eigen berekening." Klik 7: "Stop."
Ik zeg: "Dit is testen: ik reken het zelf vooraf uit en vergelijk."
-->

---
clicks: 1
---

# Cel 10 bevat 6. Wat komt er op het scherm?

`LAAD 10`, `TEL 10`, `TEL 10`, `TEL #2`, `BEWAAR 11`, `TOON 11`, `STOP`

<Keuze :opties="['18', '20', '14', '8']" :goed="1" />

<!--
CONTROLE 5 (0:22 tot 0:23). Doel 1. Wisbordjes, tegelijk omhoog. Het programma van de vorige slide.
Goed: B. 3 × 6 + 2 = 20. Het programma van de vorige slide staat erbij.
Wie A kiest, vergeet de +2 (TEL #2). Wie C kiest, telt maar één keer x erbij (2x + 2). Wie D kiest, neemt 6 + 2.
Heeft minder dan 80% het goed, dan voert de klas het programma stap voor stap uit op het bord met x is 6.
-->

---
clicks: 1
---

# Wat komt er op het scherm?

Dit programma moest 5 + 3 uitrekenen.

`LAAD 5`, `TEL 3`, `BEWAAR 10`, `TOON 10`, `STOP`

<Keuze :opties="['8', '5', '3', '910']" :goed="3" />

<!--
CONTROLE 6 (0:23 tot 0:25). Doel 3. Het programma is LAAD 5, TEL 3, BEWAAR 10, TOON 10, STOP en staat in cel 0 tot 4. Eerst laat ik de klas voorspellen op de wisbordjes, tegelijk omhoog; daarna klik ik. Dan volgt de volgende slide, waarop de machine laat zien wat er gebeurt.
Goed: D (910). Er staat geen hekje. LAAD 5 haalt de inhoud van cel 5 (dat is 0, de eerste lege cel), TEL 3 telt de inhoud van cel 3 erbij en dat is 910, de instructie TOON 10.
Wie A kiest, leest het programma zoals de schrijver het bedoelde, niet zoals de machine het uitvoert. Wie B of C kiest, ziet alleen de eerste of de tweede instructie.
Heeft minder dan 80% het goed, dan leg ik het nu niet uit. De volgende slide laat het zien en ik vraag dan: "Wie ziet het?"
-->

---
clicks: 5
---

# Het hekje ontbrak

<InstructieMachine :programma="['LAAD 5', 'TEL 3', 'BEWAAR 10', 'TOON 10', 'STOP']" />

<!--
UITLEG stap 3 (0:25 tot 0:27). Eén nieuw idee: een fout vind je door uit te voeren wat er staat, niet wat je bedoelde. Eerst laat ik een leerling de fout zeggen, daarna klik ik.
Klik 1: "LAAD 5: cel 5 is leeg, dat is 0. A is 0." Klik 2: "TEL 3: cel 3 bevat 910, want daar staat TOON 10. A wordt 910." Klik 3: "Bewaar in cel 10." Klik 4: "Toon: 910." Klik 5: "Stop."
De klas let op de waarde van A bij elke klik; een leerling legt uit waarom A na TEL 3 910 is.
Ik zeg: "Een getal dat er raar uitziet, 910, is een aanwijzing: kijk of het een instructie is. Het celnummer is niet het getal: LAAD 5 is niet LAAD #5. Dat is hetzelfde verschil als bij 206 en 706 vorige les." Dat is de verbinding met K3.1.
Mijn aanpak bij een fout: ik voer het programma met de hand uit, schrijf per instructie A op en kijk waar A voor het eerst iets anders is dan ik verwachtte.
Wisbordvraag: "In een programma staat TEL 5, terwijl je het getal 5 wilt optellen. Wat moet er staan?" (TEL #5.)
-->

---
clicks: 1
---

# Plan en schrijf: 4 per kaartje, 3 per popcorn

Cel 10: aantal kaartjes. Cel 11: aantal porties popcorn. Het totaal komt in cel 12 en op het scherm.

Maak opdracht 2. Hoe vaak voert de machine TEL uit?

<p v-click>Zes keer.</p>

<!--
BEGELEIDE INOEFENING en CONTROLE 7 (0:27 tot 0:33). Werkblad opdracht 2. Ik doe het plan voor (twee minuten): formule 4k + 3p; woorden: laad k, tel k drie keer erbij (4k), tel p drie keer erbij (3p), bewaar, toon, stop.
Wij doen de instructies voor 4k: ik vraag "Welke instructie zet k eerst in A, en hoe vaak tel je k erbij?" (LAAD 10, TEL 10, TEL 10, TEL 10). Jij doet de rest alleen op papier (drie minuten), daarna schrijft iedereen op het wisbordje hoe vaak de machine TEL uitvoert.
Goed: 6 (drie keer TEL 10 en drie keer TEL 11; LAAD 10 is de eerste k). Wie 5 schrijft, is een TEL vergeten. Wie 7 schrijft, telt LAAD mee of telt TEL 10 vier keer. Die leerlingen laat ik 4k nog eens uitschrijven. Dan klik ik voor het antwoord en ga ik naar de volgende slide.
-->

---

# Wat komt er straks op het scherm?

<Speeltuin programma="LAAD 10&#10;TEL 10&#10;TEL 10&#10;TEL 10&#10;TEL 11&#10;TEL 11&#10;TEL 11&#10;BEWAAR 12&#10;TOON 12&#10;STOP" data="10=2, 11=3" />

<!--
BEGELEIDE INOEFENING, controle (0:32 tot 0:33). Bedien deze slide in het venster dat de klas ziet. Vooraf vraag ik: "Twee kaartjes en drie popcorns: wat zou het scherm zeggen?" (4 × 2 + 3 × 3 = 17). Dan draai ik het programma: 17.
Wijzig daarna een getal, bijvoorbeeld 10=0, 11=5, klik op Laad en dan op Draai: 15. Een leerling mag een ander tweetal-programma typen; klik ook dan eerst op Laad.
Het programma van een tweetal met een fout uitvoeren leert meer dan altijd het goede voorbeeld. Ik vraag eerst: "Wat verwacht je?"
-->

---

# Werk nu zelf verder

- Havo: 3a, 3b, 4 en 5. Klaar? 7.
- Vwo: 3, 4 en 7. Klaar? 5.
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik

Thuis havo: 6. Thuis vwo: 5 en 6.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:45). Begin pas als controle 6 en 7 goed gingen. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
Richttijd: havo opdracht 3a en 3b (4 minuten), 4 (5 minuten), 5 (3 minuten). Vwo: opdracht 3 (4 minuten), 4 (3 minuten), 7 (5 minuten). Alles op papier, geen computer in de les.
De instructie telt mee in de twaalf minuten. De eerste twee minuten werkt iedereen zonder hulp. Ik kijk tijdens het rondlopen mee. Wie klaar is: havo opdracht 7, vwo begint alvast aan opdracht 5. Wie bij een controle onder de 80% zat, werkt eerst met mij aan opdracht 4. Ik geef het plan: "Plan: a naar cel 13. b naar cel 10. c naar cel 11. a (uit cel 13) naar cel 12." Feedbackvragen op aanpakniveau: "Wat is je volgende stap?" en "Hoe controleer je dat?"
Opdracht 6 is huiswerk: machine.py draaien (15 minuten met opstarten). Havo: wat niet af is, komt erbij.
-->

---

# Wat neem je mee uit deze les?

1. Wissel cel 10 en 11 om. Welke cel gebruik je extra?
2. Schrijf een programma voor 3 × x + 5 (x in cel 10, uitkomst in cel 11)
3. LAAD 5, TEL 4, BEWAAR 10, TOON 10, STOP. Het moest 5 + 4 worden. Wat is er mis?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. een tijdelijke cel (bijvoorbeeld 12): LAAD 10, BEWAAR 12, LAAD 11, BEWAAR 10, LAAD 12, BEWAAR 11 (doel 2). 2. LAAD 10, TEL 10, TEL 10, TEL #5, BEWAAR 11, STOP (doel 1). 3. De hekjes ontbreken: LAAD #5 en TEL #4. Nu laadt hij cel 5 (leeg, 0) en telt cel 4 erbij (STOP, 0): het scherm toont 0 in plaats van 9 (doel 3).
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 1 goed, dan zet ik aan het begin van de volgende les het wisselprogramma op het bord en zegt de klas bij elke instructie waar de 7 staat. Wie bij 1 geen derde cel gebruikt, krijgt het briefje terug met de vraag "waar staat je 7 na regel 2?".
-->

---
layout: end
---

# Waarom zijn er zoveel soorten chips?

Volgende les havo: van telefoon tot supercomputer. Vwo: herhalen met sprongen.

<!--
AFSLUITING (0:49). Vooruitblik op K4.1. Vwo doet eerst K3.3. "Programmeren in machinetaal is veel werk: 3 keer x kostte drie regels. Een chipontwerper kan een instructie MAAL toevoegen. Wat kost dat? Daar gaat de volgende les over."
-->
