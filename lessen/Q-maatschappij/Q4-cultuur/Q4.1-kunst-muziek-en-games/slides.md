---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "Q4.1 Kunst, muziek en games in een digitale wereld"
info: Informatica havo/vwo, keuzethema Q Maatschappij, subdomein Q4 Cultuur.
layout: cover
---

# Kunst, muziek en games in een digitale wereld

Wie bepaalt wat we mooi vinden?

<!--
Les Q4.1. Vorige les: Q3.2 (onderzoeken of een privacymaatregel werkt). Volgende les: Q4.2 (eindopdracht, een standpunt onderbouwen). Kern: F2.2 (aandacht en algoritmen).
Klaarleggen: wisbordjes en stiften, werkblad Q4.1 (één per leerling, met de zes stellingen), exit-tickets, mijn lijst om mijlpaal 1 af te tekenen. Geen computer nodig.
Deze les opent het eindopdracht-traject van thema Q: in het laatste deel kiezen de leerlingen hun stelling (mijlpaal 1). Q4.2 sluit het thema af.
-->

---
clicks: 1
---

# Waar stuurt een gratis app vaak op?

Uit de les over aandacht en sociale media. Schrijf de letter op je wisbordje.

<Keuze :opties="['Het aantal vrienden', 'De kijktijd', 'Het aantal foto’s', 'De snelheid van de app']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit F2.2. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B. Wie A of C kiest, noemt iets wat een app laat zien, niet iets waar hij op stuurt. Wie D kiest, noemt kwaliteit, geen doel.
Daarna een mondelinge vraag uit een eerdere unit (Q1.1), met naamstokje en minstens drie seconden wachttijd: "In Q1.1 ging het om de routeapp in De Lindewijk: wie verloor daar, zonder de app te gebruiken?" Goed: de bewoners van de woonstraat. Een leerling herhaalt het antwoord in eigen woorden. Ik heb dit woord straks nodig bij "voor wie?".
De brug zeg ik bij de overzichtsslide.
-->

---

# Wat doet techniek met kunst, muziek en games?

- Eerst: wie bepaalt wat je te horen krijgt
- Dan: drie vragen bij elk effect op cultuur
- Je kiest een stelling voor je eindopdracht
- Volgende les: je schrijft je standpunt

<!--
OVERZICHT (0:02 tot 0:03). Dit duurt één minuut. Dit is de eerste les van Q4. Ik laat zien wat er komt en hoe het samenhangt: vandaag de ontdekking, de drie vragen en het begin van de eindopdracht (mijlpaal 1), en in Q4.2 schrijven de leerlingen hun standpunt.
Brug: "Een feed stuurt op kijktijd. Vandaag gaat het over muziek, kunst en games: wat doet zo'n lijst met wat mensen maken en kiezen?" Ik neem één antwoord aan en werk het niet uit.
Ik noem alleen de volgorde. Ik zeg nog niets over de lus of over populair wordt populairder: dat ontdekt de klas bij de volgende slides.
-->

---
layout: statement
---

# Acht nummers, even goed. Veertig luisteraars.

Hoeveel luisteraars denk je dat het populairste nummer krijgt?

<!--
ONTDEKKEN (0:03 tot 0:05). De nummers bestaan niet. Veertig luisteraars kiezen na elkaar één nummer; alle acht zijn even goed. Eerst voorspellen, op het wisbordje, twee keer:
Iedereen vult werkblad opdracht 1a en 1b in. Voorspelling 1: ze zien niet wat anderen kiezen. Hoeveel luisteraars (van de veertig) krijgt het populairste nummer? Een getal van 1 tot 40. Gemiddeld per nummer is het 5.
Voorspelling 2: ze zien wel hoeveel luisteraars elk nummer al heeft. Hoeveel krijgt het populairste nummer dan?
Ik tel de getallen op het bord (twee kolommen). Ik klik nog niet en zeg nog niets over de uitkomst.
-->

---

# Wie wint als je de tellers ziet?

<Hitlijst />

<!--
ONTDEKKEN (0:05 tot 0:11). Bedien deze slide in het venster dat de klas ziet. Het is een model: een luisteraar kiest een nummer, en bij "met zicht" is de kans op een nummer groter naarmate het al meer luisteraars heeft.
Eerst de knop "Zonder te zien wat anderen kiezen": wereld 1 (het populairste nummer krijgt 7). "Nog een wereld": wereld 2 geeft 7, wereld 3 geeft 8. Geen nummer is duidelijk de baas. Ik vergelijk met de voorspellingen. Iedereen vult de tabel van opdracht 1c in.
Dan "Met zicht op de tellers": wereld 1 (het populairste nummer krijgt 14, nummer 7), wereld 2 (15, nummer 3), wereld 3 (14, nummer 2). De winnaar verschilt van wereld tot wereld, met veel meer luisteraars, en andere nummers krijgen niets.
Vragen die helpen: "Welk nummer won? Was dat het beste? Waarom dit nummer en niet het andere?" en "Wat gebeurt er met nummer 6 in wereld 2?" (nul luisteraars).
Mijn controle met python3: gemiddeld over 40.000 werelden krijgt de winnaar zonder zicht 8,4 luisteraars en met zicht 14,4. Het verschil tussen de winnaar en het gemiddelde (5) is dus ook zonder zicht al groot: toeval.
De klas let op welk nummer wint, hoeveel luisteraars dat nummer krijgt en of dat per wereld hetzelfde nummer is. Een leerling verklaart waarom een andere wereld een andere winnaar geeft, terwijl alle nummers even goed zijn.
Ik zeg tot de volgende slide niets over "populair wordt populairder".
-->

---
layout: statement
---

# Populair wordt populairder

Een nummer dat gezien wordt, wordt gekozen.

<!--
Iedereen schrijft nu opdracht 1d.
ONTDEKKEN, de naam (0:11 tot 0:12). De klas heeft het zelf gezien: bij gelijke nummers kiest een winnaar zich los zodra mensen elkaars keuzes zien, en welk nummer dat is, verschilt van wereld tot wereld. Dat is de ontdekking.
Een zin voor mezelf: dit is het idee van het MusicLab-experiment van Salganik, Dodds en Watts (Science, 2006): ruim 14.000 deelnemers, 48 onbekende nummers, meerdere gescheiden werelden; in de werelden waar je zag wat anderen downloadden, was de ongelijkheid groter en was het minder voorspelbaar welk nummer won. Bron: Salganik, Dodds en Watts (2006), Experimental Study of Inequality and Unpredictability in an Artificial Cultural Market, Science 311(5762), pp. 854–856. In de echte wereld speelt kwaliteit ook mee; dit is een model, geen meting.
Ik zeg: "Dat is een model: het bewijst niet dat het zo gaat, het laat zien wat er kan gebeuren. Dat weet je sinds Q3.2: een voorbeeld of model laat zien wat kan gebeuren, het meet niet hoe het echt gaat."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Indelen: voorbeeld bij maken, verspreiden of kiezen
- Uitleggen: populair wordt populairder, in eigen woorden
- Onderbouwen: erbij, weg, voor wie, met reden

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Eén klik per doel. Ze komen na de ontdekking, anders verklap ik de lus.
Per doel een werkwoord en een criterium: doel 1 indelen (je zet een voorbeeld bij maken, verspreiden of kiezen), doel 2 uitleggen (je vertelt de lus in eigen woorden), doel 3 onderbouwen (je beantwoordt erbij, weg en voor wie en zet een reden bij je bewering).
Doel 1: controle 1 en exit-ticket vraag 1. Doel 2: controle 2 en exit-ticket vraag 2. Doel 3: controle 3 en 4 en exit-ticket vraag 3.
Waarom dit ertoe doet: wat we mooi vinden, spelen en luisteren, wordt mede bepaald door lijsten en aanbevelingen. Wie dat kan uitleggen, kan er een standpunt over innemen. En dat doen jullie in Q4.2: de eindopdracht van dit thema.
-->

---
clicks: 3
---

# Techniek verandert cultuur op drie plekken

<div class="pl">
<div v-click="1" class="pl-rij"><b>Maken</b><span>wie en hoe iets gemaakt wordt</span><i>een nummer in een uur, een beeld uit een tekstregel, een eigen level</i></div>
<div v-click="2" class="pl-rij"><b>Verspreiden</b><span>hoe het bij mensen komt</span><i>streaming, een app store, een portfolio online</i></div>
<div v-click="3" class="pl-rij"><b>Kiezen</b><span>wat jij te zien en horen krijgt</span><i>hitlijsten, aanbevelingen, “nieuw voor jou”</i></div>
</div>

<style>
.pl { display: flex; flex-direction: column; gap: 14px; margin-top: 8px; }
.pl-rij { display: grid; grid-template-columns: 190px 1fr; gap: 4px 22px; background: var(--c-track); border-radius: var(--r-sm); padding: 14px 20px; align-items: baseline; }
.pl-rij b { font-size: 30px; color: var(--c-forest); grid-row: span 2; }
.pl-rij span { font-size: 22px; color: var(--c-moss); font-weight: 700; }
.pl-rij i { font-size: 24px; font-style: normal; line-height: 1.2; }
</style>

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: techniek verandert cultuur op drie plekken. Eerst vraag ik: "Noem een manier waarop techniek muziek verandert." Ik sorteer drie antwoorden bij de drie plekken, daarna klik ik.
Klik 1: maken. Muziek: iedereen kan met een laptop een nummer maken. Kunst: beeldgeneratoren maken een beeld uit een tekstregel. Games: gratis programma's om een spel te bouwen, spelers die levels of aanpassingen (mods) maken.
Klik 2: verspreiden. Muziek: streaming. Kunst: een portfolio of een social feed. Games: een app store of een platform met eigen winkels. Het verschil met kiezen: verspreiden gaat over of het werk bij mensen kán komen, kiezen over wat zij te zien krijgen.
Klik 3: kiezen. Dat is waar de hitlijst van daarnet zit. Elke plek heeft winnaars en verliezers; dat komt bij stap 3.
Wat er niet bij komt: de volledige geschiedenis (cd, radio, platenlabels), auteursrecht (Q2.1). Ik zeg: "Dat is een andere les."
-->

---
clicks: 1
---

# Een app zingt je valse stem zuiver. Welke plek?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Maken', 'Verspreiden', 'Kiezen', 'Geen van de drie']" :goed="0" />

<!--
CONTROLE 1 (0:16 tot 0:18), doel 1. Alle bordjes gaan tegelijk omhoog.
Goed is A: de app verandert hoe het nummer gemaakt wordt. Wie B kiest, denkt aan "het nummer gaat online": dat is verspreiden, maar de vraag gaat over het maken. Wie C kiest, denkt aan aanbevelingen: die komen later. Wie D kiest, ziet de drie plekken niet.
Heeft minder dan 80% het goed, dan laat ik slide 8 nog eens zien en geef ik een extra voorbeeld: "De app toont je elke dag nieuwe nummers" (kiezen).
-->

---
clicks: 4
---

# Waarom wordt populair populairder?

<Lus />

<!--
UITLEG stap 2 en VOORDOEN (0:18 tot 0:23). Eén nieuw idee: populair wordt populairder is een lus (F2.2: lus, doel). Eén klik per denkstap. Vaste zinnen: "Wat gebeurt er eerst?" "Wat betekent dat voor de volgende?" "Waar komt het terug?"
Klik 0: "Een nummer krijgt luisteraars. Eén is genoeg om te beginnen."
Klik 1: "Wat betekent dat voor de lijst? Het stijgt in de lijst, want de tellers tellen luisteraars."
Klik 2: "En wat betekent dat voor de volgende luisteraar? Meer mensen zien het. Hier komt het zicht erbij."
Klik 3: "Waar komt het terug? Meer mensen zien het, dus meer mensen kiezen het. Het krijgt nog meer luisteraars. Dat is de lus: de uitkomst is weer de eerste stap. Het gaat steeds sneller."
Klik 4: "En nu de andere kant: een nummer met weinig luisteraars zakt, dus niemand ziet het, dus het krijgt nog minder luisteraars. Dat is wat nummer 6 in wereld 2 overkwam. Het nummer was even goed."
Ik zeg: de lus is niet "slecht" of "goed". Hij is een eigenschap van lijsten waarin iedereen de tellers ziet. Vanaf klik 3 zegt de klas de drie zinnen zelf.
-->

---
clicks: 1
---

# Met zicht op de tellers: wat klopt?

Acht even goede nummers. Schrijf de letter op je wisbordje.

<Keuze :opties="['Het beste nummer wint altijd', 'Het eerste nummer wint altijd', 'Welk nummer wint, kun je niet voorspellen', 'Alle nummers krijgen evenveel']" :goed="2" />

<!--
CONTROLE 2 (0:23 tot 0:25), doel 2. Alle bordjes gaan tegelijk omhoog.
Goed is C. Wie A kiest, denkt dat kwaliteit het altijd wint; hier zijn de nummers even goed, en in echte lijsten speelt kwaliteit mee, maar niet alleen. Wie B kiest, denkt dat de volgorde beslist; de eerste luisteraar heeft er invloed op, maar niet het eerste nummer. Wie D kiest, ziet de lus niet.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 5, "met zicht", wereld 1 tot 3: wie won, en kwam dat door het nummer?
Daarna vraag ik: "Wat betekent dit voor een maker die een nieuw nummer uitbrengt?" (hij heeft vroege luisteraars nodig). Dat is een effect voor een groep: bij stap 3 vragen we: voor wie?
-->

---
clicks: 3
---

# Drie vragen bij een effect op cultuur

<div class="af">
<div v-click="1" class="af-rij"><b>Wat komt erbij?</b><span>bijna alle muziek altijd binnen handbereik</span></div>
<div v-click="2" class="af-rij"><b>Wat verdwijnt?</b><span>de plaat of cd die je koopt en bezit</span></div>
<div v-click="3" class="af-rij af-nu"><b>Voor wie?</b><span>luisteraars krijgen keus, nieuwe makers moeten opvallen</span></div>
</div>

<style>
.af { display: flex; flex-direction: column; gap: 14px; margin-top: 8px; }
.af-rij { display: grid; grid-template-columns: 300px 1fr; gap: 22px; background: var(--c-track); border-radius: var(--r-sm); padding: 16px 22px; align-items: baseline; }
.af-rij b { font-size: 28px; color: var(--c-forest); }
.af-rij span { font-size: 24px; line-height: 1.2; }
.af-nu { background: var(--c-sunflower); color: var(--c-ink); }
</style>

<!--
UITLEG stap 3 en VOORDOEN (0:25 tot 0:29). Eén nieuw idee: bij een effect op cultuur vraag je drie dingen; het derde, "voor wie", laat zien dat het effect verschilt per groep. Voorbeeld: streaming. Vaste zinnen: "Wat komt erbij?" "Wat verdwijnt?" "Voor wie is dat zo?"
Klik 1: "Wat komt erbij? Bijna alle muziek, altijd, in één app."
Klik 2: "Wat verdwijnt? Iets wat je koopt en bezit: de plaat of de cd. Dat is een verandering, geen oordeel: sommigen missen het, anderen niet."
Klik 3: "Voor wie? Luisteraars krijgen veel meer keus. Makers van nieuwe muziek moeten opvallen in een lijst, en daar werkt populair-wordt-populairder tegen hen. Zie je dat het derde antwoord verschilt per groep? Daarom is het geen 'goed' of 'slecht', het is een afweging."
Achtergrond voor mijzelf: wat artiesten per beluisterd nummer verdienen verschilt per dienst en per afspraak. Ik noem geen bedragen. Bron: Spotify, Loud & Clear. Wat er niet bij komt: een oordeel of een totaalbalans; die schrijft de leerling zelf in Q4.2.
-->

---
clicks: 1
---

# Welke bewering heeft een reden die je kunt nakijken?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Streaming is slecht voor muziek', 'Streaming is slecht, want iedereen weet dat', 'Muziek was vroeger beter', 'Nieuwe makers vallen minder op, want luisteraars kiezen vaker nummers die al veel beluisterd zijn']" :goed="3" />

<!--
CONTROLE 3 (0:29 tot 0:31), doel 3. Alle bordjes gaan tegelijk omhoog.
Goed is D: een bewering met een reden ("want") die je kunt nakijken (en die in de lus zat). Wie A kiest, geeft een mening zonder reden. Wie B kiest, ziet "want" staan, maar "iedereen weet dat" kun je niet nakijken. Wie C kiest, zegt dat vroeger alles beter was, en dat is een mening over smaak.
Heeft minder dan 80% het goed, dan vraag ik bij elke zin: "Waarom?" Een bewering krijgt pas kracht als er een reden bij staat die een ander kan nakijken. Dat is wat de eindopdracht vraagt.
-->

---
clicks: 3
---

# Samen: een beeld uit een tekstregel

Een beeldgenerator maakt in seconden een beeld. Drie vragen, drie klikken.

<div class="bg">
<div v-click="1" class="bg-rij"><b>Ik doe voor</b><span>Wat komt erbij?</span></div>
<div v-click="2" class="bg-rij"><b>Met je buur</b><span>Wat verdwijnt?</span></div>
<div v-click="3" class="bg-rij bg-nu"><b>Jij alleen</b><span>Voor wie? Schrijf op je wisbordje.</span></div>
</div>

<style>
.bg { display: flex; flex-direction: column; gap: 10px; margin-top: 10px; }
.bg-rij { display: grid; grid-template-columns: 190px 1fr; gap: 18px; background: var(--c-track); border-radius: var(--r-sm); padding: 12px 20px; font-size: 24px; align-items: baseline; }
.bg-rij b { font-size: 26px; color: var(--c-forest); }
.bg-nu { background: var(--c-sunflower); color: var(--c-ink); }
</style>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:31 tot 0:36), doel 3. Werkblad opdracht 2. Ik doe, wij doen, jij doet.
Klik 1, ik doe: "Wat komt erbij? Iedereen kan in seconden een beeld maken, ook wie niet kan tekenen." Klik 2, wij doen: "Wat verdwijnt?" Een tweetal zegt het: opdrachten voor wie beelden tekent (dat is een verwachting en geen feit; dat zeg ik erbij); het idee dat een beeld handwerk is; de tijd die het maken kost. Klik 3, jij doet: "Voor wie?" Alle bordjes gaan tegelijk omhoog.
Goede antwoorden: wie niet kan tekenen (wint), kleine makers van een spel (winnen), illustratoren (kunnen werk verliezen), mensen die een stijl hebben (wiens werk gebruikt kan zijn). "Iedereen" is geen goed antwoord, want dat is geen groep. Dan vraag ik: "Voor wie niet?"
Achtergrond voor mezelf: er zijn rechtszaken en discussies over beeldgeneratoren en auteursrecht (Q2.1 gaat over auteursrecht en licenties). Ik zeg dat de rechter hier nog over beslist. Bron: Andersen v. Stability AI Ltd. (N.D. Cal., 12 augustus 2024); Getty Images v. Stability AI [2025] EWHC 2863 (Ch) (4 november 2025).
Heeft minder dan 80% het goed, dan doe ik opdracht 2c klassikaal en kort ik het zelfstandig werken in. Bij "iedereen" vraag ik: "Wie wint? Wie verliest?"
-->

---

# Zo loopt de eindopdracht

<PlanningQ4 :nu="1" />

<!--
UITLEG eindopdracht (0:36 tot 0:37). Deze slide staat stil. Q4.2 is de eindopdracht van thema Q: een onderbouwd standpunt, een brief van ongeveer een kantje. Vandaag mijlpaal 1: een stelling, de invalshoeken en de kernvraag. Thuis mijlpaal 2: per invalshoek een feit met bron en jaar. In Q4.2 schrijft ieder zijn standpunt (mijlpaal 3 en 4). Ik teken mijlpaal 1 af terwijl jullie werken; mijlpaal 2 kijkt een buur na in Q4.2. Het beoordelingsmodel (rubric) krijgen jullie bij Q4.2.
Havo: drie invalshoeken. Vwo: vier.
-->

---

# Kies je stelling

| | Stelling | Past bij |
| --- | --- | --- |
| a | Aanbevelingen maken onze smaak armer | cultuur, privacy |
| b | Apps horen standaard niets te delen | privacy, recht |
| c | AI-beelden schaden kunstenaars meer dan ze helpen | cultuur, recht |
| d | Loot boxes (betaalde verrassingskisten in games) moeten voor jongeren onder 18 verboden zijn | recht, cultuur |
| e | Scholen mogen gezichtsherkenning gebruiken | privacy, recht |
| f | Streamingdiensten moeten kleine artiesten meer betalen | cultuur, maatschappij |

<!--
ZELFSTANDIG WERKEN, deel 1 (0:37 tot 0:38). De zes stellingen staan ook op het werkblad (opdracht 3). Ik leg uit dat elke stelling meerdere invalshoeken heeft: maatschappij (wie wint en verliest en de keten met "dus", wat gebeurt er over tien jaar, Q1), recht (wat mag, is er toestemming, wie betaalt schade, Q2), privacy (welk gegeven, welke maatregel, wat is het gat, Q3) en cultuur (wat komt erbij, wat verdwijnt, voor wie, Q4). De kolom "past bij" is een tip, geen voorschrift.
De stelling is een keuze: je neemt een standpunt in (voor of tegen), en je mag van mening veranderen als je ontdekt dat het bewijs anders wijst. Havo: drie invalshoeken, vwo: vier.
Loot boxes (stelling d): in Nederland en België is hier discussie en soms wetgeving over. Ik laat een leerling dit uitzoeken: de stand van zaken per land op rijksoverheid.nl, met bronnen en jaartallen. Bron: Afdeling bestuursrechtspraak Raad van State, 9 maart 2022, ECLI:NL:RVS:2022:690; Belgische Kansspelcommissie (april 2018).
-->

---

# Kies zelf je stelling op het werkblad

- Maak opdracht 3: havo drie invalshoeken, vwo vier.
- Werk eerst twee minuten zonder hulp.
- Vast? Lees een hint, vraag je buur.
- Klaar? Maak opdracht 5. Thuis: opdracht 4.

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN, deel 2 (0:38 tot 0:46). Begin pas als controle 3 en 4 goed gingen. Gingen ze niet goed, dan doe ik eerst opdracht 2c klassikaal en kort ik het zelfstandig werken in.
Instructie, de zes punten (ik zeg het erbij): wat: opdracht 3, havo drie invalshoeken en vwo vier. Hoe: alleen, de eerste twee minuten zonder hulp. Hoe lang: 8 minuten, met de timer. Hulp: eerst een hint onderaan het blad, dan je buur, dan ik. Het werk: ik teken mijlpaal 1 af terwijl jullie werken. Klaar: maak opdracht 5.
Opdracht 3 op het werkblad. 8 minuten: stelling kiezen (1), standpunt voor of tegen (1), invalshoeken (2), kernvraag (2), eerste bewering met reden (2). Mijlpaal 1 teken ik af als alles erop staat. Ik loop langs wie klaar is en laat de bewering en de reden hardop voorlezen.
Opdracht 4 is het huiswerk (mijlpaal 2): per invalshoek één feit met bron en jaar, ongeveer 20 minuten voor havo (drie invalshoeken) en ongeveer 25 voor vwo (vier). Bronnen: rijksoverheid.nl, autoriteitpersoonsgegevens.nl, een krant met datum. Wat niet af is, is huiswerk.
-->

---

# Wat neem je mee uit deze les?

1. Noem een voorbeeld van maken, verspreiden en kiezen.
2. Waarom wordt populair populairder?
3. Gratis games op je telefoon: wat erbij, wat weg, voor wie?
4. Wat is je stelling?

<!--
EXIT-TICKET (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur. Vraag 1 (doel 1): elk voorbeeld bij de juiste plek (nummer in een uur = maken; streaming = verspreiden; aanbeveling = kiezen). Vraag 2 (doel 2): een lus: een nummer dat gezien wordt, wordt gekozen, en wordt dan nog zichtbaarder. Vraag 3 (doel 3): erbij (spelen zonder te betalen), weg (een spel dat je koopt, uitleent of doorverkoopt), voor wie (spelers zonder geld winnen; makers van betaalde spellen verliezen). Vraag 4: de stelling uit de lijst (a tot en met f) en voor of tegen.
Ik sorteer de briefjes na de les op vraag 2 en 3 en kijk naar vraag 4: bij leerlingen die geen stelling hebben, praat ik in de pauze.
-->

---
layout: end
---

# Wat zeg jij erover?

Volgende les: eindopdracht

<!--
AFSLUITING. Vooruitblik op Q4.2: de eindopdracht, een standpunt onderbouwen. Ik breng mijn lijst met afgetekende mijlpalen mee; wie mijlpaal 1 nog niet heeft, tekent in de eerste minuten van Q4.2 af. Het beoordelingsmodel krijgen ze dan.
-->
