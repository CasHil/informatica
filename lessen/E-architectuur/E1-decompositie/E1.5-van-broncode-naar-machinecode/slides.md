---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "E1.5 Van Python-code naar machinecode"
info: Informatica havo/vwo, domein E Architectuur, subdomein E1 Decompositie.
layout: cover
---

# Van Python-code naar machinecode

Hoe begrijpt de processor Python?

<!--
Les E1.5. Vorige les: E1.4 Wat doet het besturingssysteem? Volgende les: E1.6 Hoe komt een bericht aan?
Klaarleggen: wisbordjes, werkblad E1.5, exit-tickets, per groepje van drie strookjes papier en een geheugenblaadje (zie lesplan, Materiaal). Het vertaalblad staat bovenaan het werkblad.
Voor de demo op slide 13: een computer met Python 3.11 of nieuwer, een bestand met regels `print("een")`, `print("twee")`, `print("drie"` en het stukje `dis.dis`.
-->

---
clicks: 1
---

# Wat kan een processor rechtstreeks uitvoeren?

<Keuze :opties="['Python-regels zoals print(b)', 'Opdrachten in machinecode', 'Elke programmeertaal', 'Alleen het besturingssysteem']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit E1.3: de processor voert instructies van de kleine machine uit, zoals laden en optellen.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Wie A kiest, denkt dat de processor Python leest. Dat is de vraag van vandaag: je gaat zelf ontdekken waarom dat niet kan.
Wie D kiest, verwart processor en besturingssysteem (E1.4): het besturingssysteem is ook een programma en heeft ook instructies nodig.
Tweede vraag mondeling, een traceervraag uit D1.2: "n = 4, daarna n = n + 1, daarna print(n). Wat komt er op het scherm?" (5). Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
Was minder dan 80% goed bij vraag 1 van het exit-ticket van E1.4, dan besteed ik eerst één minuut aan de beurten van Spel en Muziek.
Na de klik zeg ik: "Maar jij schrijft print(b). Hoe komt dat bij de processor?"
-->

---

# Ronde 1: vertalen en uitvoeren, regel voor regel

- Groepje van drie: programmeur, vertaler, processor
- De programmeur geeft één regel Python
- De vertaler maakt er kaartjes van
- De processor voert alleen kaartjes uit

<!--
ONTDEKKEN, ronde 1 (0:04 tot 0:07). Zie lesplan voor het materiaal.
Programma van drie regels: a = 3 + 4, b = a + 1 en print(b, met het haakje vergeten in regel 3.
De processor heeft een geheugenblaadje met cel 0 en 1 en een vakje A, en kent alleen vijf soorten kaartjes. De vertaler heeft het vertaalblad (patronen met de kaartjes erbij).
De programmeur geeft één regel tegelijk. De vertaler zegt de kaartjes voor, de processor voert uit en schrijft in de cellen. Daarna pas de volgende regel.
Verwachte uitkomst: regel 1 en 2 gaan goed, bij regel 3 zegt de vertaler "dit kan ik niet lezen". De processor heeft al werk gedaan, maar er is niets op het scherm gekomen.
Ik zeg niets over interpreter of compiler. Ik vraag: "Hoeveel regels heeft de vertaler vertaald?"
-->

---

# Ronde 2: eerst alles vertalen

- De vertaler vertaalt het hele programma vooraf
- De kaartjes liggen in een rij
- Pas daarna begint de processor
- Verbeter de fout en draai het twee keer

<!--
ONTDEKKEN, ronde 2 (0:07 tot 0:11). Dezelfde groepjes, hetzelfde programma (met het vergeten haakje).
De vertaler vertaalt eerst alle drie de regels op een strook papier. Bij regel 3 loopt hij vast. De programmeur herstelt het haakje, de vertaler maakt regel 3 af.
Dan geeft de vertaler de strook aan de processor, die hem twee keer uitvoert (tweede keer: geheugenblaadje eerst wissen).
Tussendoor vraag ik: "Waar zag je de fout als eerste? Wie had het werk al gedaan?" En: "Wat deed de vertaler tijdens de tweede keer?" (niets: hij was klaar).
Ik laat groepjes turven hoeveel regels de vertaler in ronde 1 vertaalde (3, plus nog eens als je ronde 1 na verbetering weer zou doen) en hoeveel in ronde 2 (3).
-->

---
layout: statement
---

# Wat was het verschil tussen ronde 1 en 2?

Bedenk één verschil en zeg het straks hardop.

<!--
ONTDEKKEN, nabespreking (0:11 tot 0:13). Ik vraag drie of vier antwoorden uit de klas en schrijf ze op het bord.
Verwacht: "in ronde 2 zag je de fout eerder", "de vertaler hoefde maar één keer te werken", "in ronde 1 was er al wat uitgevoerd".
Ik vraag door: "Stel dat het programma 1000 keer moet draaien. Wat is dan handiger?"
Daarna zegt een leerling in één zin: de processor begrijpt alleen kaartjes, iemand moet vertalen, en dat kan op twee momenten.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen waarom een programma vertaald moet worden
- Een interpreter en een compiler vergelijken
- Noemen wat Python tussendoor maakt

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen na het spel: de leerlingen hebben beide manieren zelf gedaan.
Waarom dit ertoe doet: elk programma dat je ooit schrijft of installeert, is eerst vertaald. Het verklaart waarom een app voor een iPhone niet op een Windows-laptop draait en waarom Python-programma's langzamer kunnen zijn dan spellen.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria voor het exit-ticket.
Doel 1 controleer ik met controle 1, doel 2 met controle 2 en 4 en het exit-ticket, doel 3 met controle 3.
-->

---
clicks: 3
---

# Broncode wordt machinecode

<Vertaling :rijen="[
  { bron: 'a = 3 + 4', doel: ['LAAD #3', 'TEL #4', 'BEWAAR 0'] },
  { bron: 'b = a + 1', doel: ['LAAD 0', 'TEL #1', 'BEWAAR 1'] },
  { bron: 'print(b)', doel: ['TOON 1'] },
]" bronTitel="Broncode (Python)" doelTitel="Machinecode (kleine machine)" />

<p class="les-bijschrift">Een # betekent het getal zelf. Zonder # is het een celnummer.</p>

<!--
UITLEG stap 1 (0:14 tot 0:17). Eén nieuw idee: wat de processor uitvoert heet machinecode; wat jij schrijft heet broncode.
Ik wijs terug naar de kaartjes uit het spel: LAAD, TEL en BEWAAR zijn de instructies van de kleine machine uit E1.3. Twee kleine aanpassingen, die ik hardop zeg: een # voor een getal betekent het getal zelf (LAAD #3: zet 3 in A), zonder # is het een celnummer zoals in E1.3 (LAAD 0: de inhoud van cel 0 naar A). En TOON laat een cel op het scherm zien.
Elke klik is één regel. Voor elke klik vraag ik: "Hoeveel kaartjes denk je dat hier nodig zijn?" Eén regel Python wordt meestal meer dan één instructie.
Het is dezelfde berekening, eerst als broncode en dan als machinecode.
Na klik 3 zeg ik: elke soort processor heeft zijn eigen machinecode. Een telefoon (meestal ARM), een oudere laptop (vaak x86-64) en een nieuwere Mac (ARM) hebben niet dezelfde instructies. Dezelfde broncode geeft dus verschillende machinecode.
Ik laat compilers en interpreters nog weg. Die komen in de volgende stap.
-->

---
clicks: 1
---

# Draait machinecode ook op een andere soort processor?

<Keuze :opties="['Ja, machinecode is overal gelijk', 'Ja, als het geheugen groot genoeg is', 'Alleen met hetzelfde besturingssysteem', 'Nee, de broncode moet opnieuw vertaald']" :goed="3" />

<!--
CONTROLE 1 (0:17 tot 0:18), doel 1. De bordjes gaan tegelijk omhoog.
Ik vraag erbij: een compiler maakte machinecode voor een telefoonprocessor, draait die op een laptop met een andere soort processor? (Let op: sommige laptops, zoals nieuwere Macs, hebben ook een ARM-processor; het gaat om een andere soort.)
Goed is D. Machinecode hoort bij één soort processor; je vertaalt dezelfde broncode opnieuw voor een andere soort.
Wie A kiest, denkt dat machinecode universeel is. Dan ga ik terug naar slide 7: dezelfde regel, andere instructies per processor.
Wie B kiest, verwart geheugen met instructies (E1.2): hoeveel geheugen zegt niets over welke instructies de processor kent.
Wie C kiest, heeft deels gelijk (een ander besturingssysteem heeft ook een ander uitvoerbaar formaat), maar de processor is de eerste voorwaarde.
Heeft minder dan 80% het goed, dan speel ik slide 7 nog een keer af. Bij elke klik vraag ik nu: "Welke processor?"
Meteen daarna, duim omhoog of omlaag: "Is print(b) machinecode?" (nee)
-->

---
clicks: 5
---

# Wie ziet de fout in regel 3 eerder?

<Vertaal variant="fout" />

<!--
UITLEG stap 2, deel 1 (0:18 tot 0:20). Eén nieuw idee: wanneer wordt er vertaald? De klas voorspelt eerst.
Voor de eerste klik: "Een vergeten haakje in regel 3. Boven (ronde 1) wordt er per regel vertaald en meteen uitgevoerd. Onder (ronde 2) eerst alles vertaald. Wie meldt de fout eerst, en hoeveel regels zijn dan al uitgevoerd?" De klas voorspelt door een hand op te steken.
Klik 1 tot 5, let op de telling onderaan. Dit zijn de twee rondes van het spel.
De klas let op de telling onderaan en op welke regels er al zijn uitgevoerd als de fout komt. Na klik 5 verklaart een leerling (naamstokje) waarom onder (ronde 2) niets is uitgevoerd.
Ik zeg erbij: bovenaan ronde 1, onderaan ronde 2. De namen interpreter en compiler krijgen ze pas op slide 11.
-->

---
clicks: 12
---

# Het programma draait twee keer. Wie vertaalt meer?

<Vertaal variant="tweemaal" />

<!--
UITLEG stap 2, deel 2 (0:20 tot 0:21). Vóór klik 1: "Wie de getallen al weet, bedenkt een geval waarin vooraf vertalen niets oplevert." De klas voorspelt eerst: "Hoeveel regels vertaalt ronde 1 in totaal? En ronde 2?" (6 en 3)
Ik klik door tot 12. Ronde 2 is eerder klaar, omdat er bij de tweede keer niet opnieuw vertaald wordt.
De klas let op de twee tellingen; na klik 12 verklaart een leerling waarom de tweede keer onder (ronde 2) sneller klaar is.
Ik zeg eerlijk dat vertalen bij de compiler één keer veel tijd kost. Bij een programma dat één keer draait, verlies je dat. Bij een programma dat duizend keer draait, win je het terug.
-->

---
layout: statement
build: words
---

# Tijdens het draaien vertaalt een <Marker>interpreter</Marker>, vooraf een <Marker>compiler</Marker>

<!--
UITLEG stap 2, namen (0:21 tot 0:22). Nu krijgen de twee manieren hun naam.
Interpreter: vertaalt en voert uit tijdens het draaien, regel voor regel. Compiler: vertaalt eerst alles, het resultaat (machinecode) wordt daarna uitgevoerd. Voorbeelden: C, C++ en Rust worden meestal gecompileerd naar machinecode.
Ik schrijf op het bord: "wanneer vertaald?", "wanneer zie je fouten?", "wat heb je nodig om het te draaien?" Interpreter: tijdens, pas als de regel aan de beurt is, de interpreter zelf. Compiler: vooraf, vóór er iets draait, alleen de machinecode.
-->

---
clicks: 1
---

# Regel 3 heeft een fout. Wie ziet die vooraf?

<Keuze :opties="['De compiler', 'De interpreter', 'Allebei', 'Geen van beide']" :goed="0" />

<!--
CONTROLE 2 (0:22 tot 0:23), doel 2. De bordjes gaan tegelijk omhoog.
Goed is A. De compiler vertaalt alles vooraf en ziet de fout dus voordat er iets draait.
Wie B kiest, draait het om: dan ga ik terug naar slide 9: de interpreter had regel 1 en 2 al uitgevoerd.
Wie C kiest, kijkt niet naar het moment van vertalen: ik laat de twee banen op slide 9 nog eens zien.
Wie D kiest, denkt dat fouten pas bij het draaien zichtbaar worden: dat gold alleen voor de interpreter.
Ik wacht met het goede antwoord tot iedereen het bordje omhoog houdt. Dan zeg ik: "Maar zo meteen zie je dat Python hier iets slims doet."
Meteen daarna, duim omhoog of omlaag: "Vertaalt een interpreter een bestand dat al machinecode is?" (nee)
-->

---
clicks: 2
---

# Python vertaalt eerst naar bytecode

Bytecode is een tussenstap, nog geen machinecode. De interpreter van Python voert de bytecode uit.

<Vertaling :rijen="[
  { bron: 'b = a + 1', doel: ['LOAD_FAST a', 'LOAD_CONST 1', 'BINARY_OP +', 'STORE_FAST b'] },
  { bron: 'return b', doel: ['LOAD_FAST b', 'RETURN_VALUE'] },
]" bronTitel="Python, in de functie stap(a)" doelTitel="Bytecode (ingekort)" />

<!--
UITLEG stap 3 (0:23 tot 0:26). Eén nieuw idee: Python vertaalt de hele tekst eerst naar bytecode.
Ik doe een demo voor de klas. Vooraf heb ik het programma van opdracht 5a in Thonny uitgevoerd, zodat stap bestaat. In de Shell: `import dis` en dan `dis.dis(stap)`. De uitvoer heeft meer kolommen en een regel RESUME; op de slide staat de ingekorte versie.
Let op: de precieze uitvoer van `dis` verschilt per Python-versie (bij 3.13 staan twee LOAD_FAST-instructies soms samengevoegd). Voor deze regel `b = a + 1` is het in 3.11, 3.12 en 3.13 gelijk; vanaf 3.14 heten LOAD_FAST en LOAD_CONST hier LOAD_FAST_BORROW en LOAD_SMALL_INT.
Klik 1: "LOAD_FAST zet de waarde van a op een werkplek, LOAD_CONST een getal, BINARY_OP + telt ze op." Dat lijkt op LAAD 0, LAAD #1 en TEL van de kleine machine.
Klik 2: "Bytecode is machinecode voor een denkbeeldige machine. Je processor kent hem niet. Een programma dat de interpreter heet (geschreven in C en zelf gecompileerd) voert de bytecode uit."
Dan de demo met een bestand met drie regels `print("een")`, `print("twee")`, `print("drie"` (haakje vergeten). Ik draai het: er verschijnt niets uit regel 1 en 2, alleen "SyntaxError: '(' was never closed". Dat is precies wat een compiler doet: alles vooraf vertalen. Ik verander regel 3 in `pritn("drie")` en draai opnieuw: dit keer verschijnt "een" en "twee", dan pas de NameError. Een onbekende naam ziet Python pas als hij die regel uitvoert.
Bij de demo voorspelt de klas eerst welke regels verschijnen. Ze let op of "een" en "twee" op het scherm komen. Daarna verklaart een leerling (naamstokje) het verschil tussen SyntaxError en NameError.
Ik ga hier niet in op wat de bytecode precies per instructie doet, de stapel en `.pyc`-bestanden.
Vraagt iemand of Python nu een interpreter of een compiler heeft? Zeg: "Allebei. Eerst vertaalt Python alles naar bytecode, zoals een compiler. Daarna voert de interpreter die bytecode uit."
-->

---
clicks: 1
---

# Wat doet Python met je tekst voordat regel 1 draait?

<Keuze :opties="['Alles vertalen en daarna stoppen', 'Eerst alles vertalen, dan de vertaling uitvoeren', 'Regel voor regel lezen en meteen uitvoeren', 'Niets: de processor leest je tekst zelf']" :goed="1" />

<!--
CONTROLE 3 (0:26 tot 0:27), doel 3. De bordjes gaan tegelijk omhoog.
Goed is B. Python compileert naar bytecode en de interpreter voert de bytecode uit. Allebei dus.
Wie A kiest, vergeet dat er daarna een interpreter nodig is om de bytecode uit te voeren (er komt geen machinecode voor je processor uit).
Wie C kiest, gaat voorbij aan wat we net zagen: dan hadden regel 1 en 2 gedraaid.
Wie D kiest, denkt dat Python direct op de processor draait. Dan ga ik terug naar de kleine machine: de processor kent geen print(b).
Heeft minder dan 80% het goed, dan doe ik de demo van slide 13 nog een keer en vraag ik steeds: "Wat is er al vertaald, wat is er al uitgevoerd?"
-->

---
clicks: 3
---

# Hoe vertaal je een spel voor twee miljoen telefoons?

<Stagger :at="1">

- Draait vaak: vertaal één keer vooraf
- Spelers hebben geen vertaler: lever machinecode
- Meer soorten processor: vertaal per soort

</Stagger>

<!--
VOORDOEN, hardop denken (0:27 tot 0:30). Bij elke klik hoort één denkstap. Ik zeg de drie vragen vooraf hardop.
Klik 1: "Eerste vraag: hoe vaak draait het? Twee miljoen telefoons, elke dag. Dan is het jammer om elke keer opnieuw te vertalen. Dus: één keer vertalen." 
Klik 2: "Tweede vraag: wie draait het? Spelers hebben geen Python en geen vertaler op hun telefoon. Ik lever dus het eindresultaat: machinecode."
Klik 3: "Derde vraag: welke processor? Een telefoon en een laptop hebben een andere soort. Ik vertaal dus meer dan één keer, één keer per soort."
Daarna een tegenvoorbeeld: "Mijn eigen scriptje voor het cijferoverzicht, dat ik dagelijks aanpas, draait alleen bij mij, één keer per dag. Dan wil ik niet elke keer eerst alles vertalen en inpakken: een interpreter past beter." Ik zeg erbij: de drie vragen zijn het stappenplan voor de oefening.
-->

---
clicks: 1
---

# Samen: vertaal naar kaartjes en voer uit

```python
x = 9 - 4
y = x + 1
print(y)
```

x staat in cel 0, y in cel 1. Wat laat `TOON 1` zien?

<p v-click>LAAD #9, AFTREK #4, BEWAAR 0, LAAD 0, TEL #1, BEWAAR 1, TOON 1. Op het scherm staat 6.</p>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:30 tot 0:35), doel 1 en 2. Werkblad opdracht 1a en 1b.
Ik loop de code regel voor regel na en noem de waarden hardop; haakt iemand af, dan doe ik die regel nog eens met de kaartjes op het bord.
Ik doe regel 1 hardop: "x = 9 - 4. Eerst LAAD #9, dan AFTREK #4, dan BEWAAR 0, want x is cel 0. Het getal 9 krijgt een hekje, de 0 is een celnummer."
Wij doen regel 2: de klas zegt de kaartjes en ik schrijf ze op. Loopt iemand vast, dan help ik met een vraag: "Wat weet je nu al?" Jij doet regel 3 en voert alles uit: wat staat er op het scherm? De klas schrijft het getal op het wisbordje, daarna klik ik (antwoord 6).
Wie 5 schrijft, toont cel 0 (x is 5, y is 6) of vergeet TEL #1. Wie 1 schrijft, let niet op het verschil tussen LAAD 0 en LAAD #0.
Daarna koppel ik terug naar doel 2: "Hoeveel keer had de interpreter vertaald als dit programma 10 keer draait? En de compiler?" (30 en 3). Ik ga verder als ongeveer 80% het goede getal heeft.
Valt het tegen, dan doe ik regel 2 nog eens hardop en daarna pas opdracht 1c.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 1c en 1d, 2 en 3
- Vwo: opdracht 2, 3 en 4
- De eerste twee minuten werk je alleen
- Vast? Hint, dan je buur, dan ik

Klaar? Opdracht 1e en 6. Thuis: opdracht 5.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Begin pas als controle 4 goed ging.
Ik zeg wat er op de slide staat en wijs de timer aan.
Wie bij controle 4 onder de 80% zat, werkt eerst met mij aan opdracht 1c. Ik vraag bij opdracht 1 en 2 "Wat is je volgende stap?" en bij opdracht 3 "Hoe controleer je dat?".
Ik loop rond en kijk eerst bij de leerlingen die bij de wisbordjes twijfelden.
Opdracht 5 heeft een computer nodig en is huiswerk. Opdracht 6 is extra, voor wie klaar is.
-->

---

# Wat neem je mee uit deze les?

1. Waarom kan de processor niet direct Python uitvoeren?
2. Noem een verschil tussen een interpreter en een compiler.
3. Wat maakt Python van je programma, voordat het draait?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. De processor kent alleen machinecode (zijn eigen instructies), en Python is geen machinecode (doel 1). 2. Bijvoorbeeld: de compiler vertaalt alles vooraf, de interpreter tijdens het draaien; of: bij de compiler zie je fouten vóór het draaien (doel 2). 3. Bytecode (doel 3).
Ik sorteer de briefjes na de les op vraag 1 en noteer per antwoord het percentage. Is bij vraag 1 minder dan 80% goed, dan begin ik E1.6 met één minuut terug naar de kleine machine.
-->

---
layout: end
---

# Hoe komt een bericht aan?

Volgende les: pakketjes en lagen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op E1.6. Je computer praat niet alleen met zijn eigen processor en opslag, maar ook met computers aan de andere kant van de wereld. Hoe komt een bericht daar? Dat doen we met een spel met papieren pakketjes.
-->
