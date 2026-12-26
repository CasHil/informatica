---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "UX2.1 Persona's en scenario's: voor wie ontwerp je?"
info: Informatica havo/vwo, keuzethema User experience, subdomein UX2 Ontwerp.
layout: cover
---

# Persona's en scenario's

Voor wie ontwerp je?

<!--
Les UX2.1. Vorige les: een bestaande app ontleden (UX1.5). Dit is de eerste les van UX2: zelf ontwerpen.
Klaarleggen: wisbordjes en stiften, werkblad UX2.1 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Hoe schrijf je een bruikbare klacht over een app?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Wat deed ik, wat verwachtte ik, wat gebeurde er', 'Wie, waar, hoe laat', 'Hoe erg, hoe vaak, te omzeilen', 'Probleem, oorzaak, kosten']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit F1.3: de klacht in drie delen. Goed: A.
Wie C kiest, haalt de ernst door elkaar met de klacht: de ernst bepaal je daarna. Wie B of D kiest, kent de drie delen niet meer: ik schrijf ze op het bord en laat een voorbeeld zien.
Mondeling, uit UX1.5: "Welke drie delen heeft een ontleding van een ontwerpkeuze?" (keuze, effect, voor wie). Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie dit niet weet, kent de ontleding nog niet goed: ik heb "voor wie" straks nodig bij de ontdekking.
-->

---
clicks: 4
---

# Dit leer je in de komende lessen

<Stagger :at="1">

- Vandaag: voor wie je ontwerpt
- Dan: de reis van die gebruiker
- Daarna: een proefversie waarop je tikt
- Aan het eind: bouwen, testen en uitleggen

</Stagger>

<!--
OVERZICHT (0:02 tot 0:03). Voorstructurering: wat UX2 oplevert en hoe de lessen samenhangen.
"In UX2 ontwerp je zelf een toepassing. Vandaag: voor wie. Dan de reis van die gebruiker, dan een proefversie die je kunt aantikken: een prototype. Aan het eind bouw je bij, test je en verantwoord je je keuzes."
Ik klik per punt. Brug naar de ontdekking: "Elke klacht komt van iemand. Van wie? Dat is vandaag de vraag. Eerst kiezen."
-->

---

# Welk startscherm kies jij voor Leenhoek?

Leenhoek is een bibliotheek-app. Schrijf één letter op.

<PersonaKeuze :alleen="true" />

<!--
ONTDEKKEN (0:03 tot 0:05). Leenhoek is een bibliotheek-app. Vier mogelijke startschermen A tot en met D.
"Welk scherm is het beste? Schrijf de letter op je wisbordje." Alle bordjes gaan tegelijk omhoog en ik turf op het bord. Ik zeg niet wat goed is en vraag één leerling waarom.
Verwacht: veel D (mooi) en A (gewoon). Dat is prima.
-->

---
clicks: 7
---

# Welk scherm past bij wie?

<PersonaKeuze />

<!--
ONTDEKKEN (0:05 tot 0:10). Per persoon twee klikken: eerst verschijnt de persoon en schrijft de klas een letter op het wisbordje, dan klik ik voor het antwoord.
Klik 1 en 2: Bep, 74 (verlengen, tablet, bril in andere kamer): B, drie grote knoppen.
Klik 3 en 4: Sam, 16 (boekverslag, in de bus): A, zoekbalk met direct resultaat.
Klik 5 en 6: Yusuf, 35 (drie kinderboeken, vergeet de datum): C, mijn boeken met datum.
Klik 7 laat zien dat D bij niemand past. Ik vraag: "Wie koos D? Voor wie koos je?" Meestal voor zichzelf.
Waar de klas op let: wat de persoon wil en wat hem lastig valt. Na klik 7 verklaart een leerling waarom D bij niemand past.
Ik leg de klas de ontdekking niet in de mond: een leerling zegt dat het beste scherm afhangt van voor wie.
-->

---
layout: statement
build: words
---

# Het beste ontwerp hangt af van <Marker>voor wie</Marker>

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin. Verbind met UX1: bij ontleden vroegen we "voor wie wint het". Nu draaien we het om: voor wie maak ik het?
Een valkuil: ontwerpers ontwerpen vaak voor zichzelf. Ik vraag niet wie dat deed.
-->

---
clicks: 3
---

# Een persona is een bedachte persoon met een doel

<Stagger :at="1">

- Een naam en een leeftijd
- Een doel in de app
- Een frustratie: wat die persoon ergert

</Stagger>

<!--
UITLEG stap 1 (0:11 tot 0:13). Eén nieuw idee: de persona. Ik klik per deel.
Een persona is bedacht, maar gebouwd op wat je weet over echte gebruikers. Een naam helpt je aan één mens te denken in plaats van aan "gebruikers". Kies een naam die niet van iemand is die je kent.
De frustratie is het belangrijkste deel: daar zit wat je kunt verbeteren.
Nog niet: het scenario (stap 2), en waar de persona vandaan komt (stap 4).
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een persona met doel en frustratie schrijven
- Een scenario over één taak schrijven
- Een besluit onderbouwen met "want"

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen na de ontdekking: de klas heeft zelf gezien dat het beste ontwerp afhangt van voor wie.
Per doel een werkwoord en hoe je het laat zien: een persona en een scenario op papier, en een besluit met een "want" dat naar de persona verwijst. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: wie niet weet voor wie hij ontwerpt, ontwerpt voor zichzelf. En de persona en het scenario die je vandaag maakt, kun je in de eindopdracht van dit thema gebruiken.
-->

---
clicks: 3
---

# Zaalklaar: wie is Lars?

Met de app Zaalklaar zeg je of je komt trainen.

<PersonaKaart deel="persona" />

<!--
VOORDOEN, hardop denken (0:14 tot 0:17). Zaalklaar is een app voor een sportclub waarmee je laat weten of je komt trainen.
Klik 1: "Ik begin met een naam en leeftijd. Lars, 15. Dit helpt me om aan één mens te denken, niet aan 'jongeren'. De naam is niet van iemand die ik ken."
Klik 2: "Dan het doel. Niet 'sporten', want daar kan ik niets mee. Het doel in de app: voor 18:00 laten weten of hij komt trainen. Dat kan ik meten: lukt het of niet."
Klik 3: "En de frustratie: elke keer inloggen en zijn team zoeken tussen veertien teams. Hier zie ik wat ik kan verbeteren."
De klas zegt de drie vragen mee: Wie is het? Wat wil hij? Wat gaat er mis?
-->

---
clicks: 1
---

# Welke persona kun je gebruiken om te ontwerpen?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Jongeren van 15 tot 25 die graag lezen', 'Lieke, 16: voor vrijdag een boek voor haar boekverslag, en haar bus gaat zo', 'Een gebruiker die gemak wil', 'Ik zelf']" :goed="1" />

<!--
CONTROLE 1 (0:17 tot 0:19). De tweetallen mogen 10 seconden overleggen. Daarna schrijft iedereen en gaan de bordjes tegelijk omhoog. Goed: B.
Wie A kiest, kiest een groep in plaats van een persoon: je weet niet wat die groep wil. Wie C kiest, schrijft een wens zonder persoon, doel of frustratie. Wie D kiest, ontwerpt voor zichzelf: dat is de valkuil van slide 6.
Heeft minder dan 80% het goed, dan zet ik nog één voorbeeld op het bord: "Mila, 17: zoekt een rooster en heeft haast" tegenover "tieners".
-->

---
clicks: 3
---

# Een scenario is een kort verhaal over één taak

<Stagger :at="1">

- Drie tot vijf zinnen
- Eén taak, één moment
- Iets gaat mis of kost moeite

</Stagger>

<!--
UITLEG stap 2 (0:19 tot 0:21). Eén nieuw idee: het scenario. Ik klik per regel.
Een scenario is een kort verhaal over wat de persona wil doen, op één moment. Het begint met een aanleiding en eindigt met een afloop. Een lijst met functies ("Lars kan inloggen, zoeken en melden") is geen scenario.
Nog niet: de gevoelens van de persona per stap en een tekening: dat komt later in dit thema.
-->

---
clicks: 5
---

# Lars en de training

<PersonaKaart deel="scenario" />

<!--
VOORDOEN, hardop denken (0:21 tot 0:24). Ik klik per zin en zeg wat elke zin doet.
Klik 1: "Eerst de aanleiding: waarom nu? Lars fietst naar huis en bedenkt dat hij morgen een toets heeft."
Klik 2: "Dan wat hij wil: zijn trainer laten weten dat hij niet komt. Dit is het doel van de persona, nu in een situatie."
Klik 3: "Nu doet hij iets: hij opent Zaalklaar en moet inloggen. Ik schrijf wat hij doet, geen schermnamen."
Klik 4: "Hier komt de moeite: zijn team zoeken tussen veertien. Dit is de frustratie in actie."
Klik 5: "En de afloop: het lukt pas thuis, te laat. Ik hoef de oplossing niet te schrijven: dat doe ik straks bij het ontwerpen."
Vijf zinnen, één taak. Ik zeg erbij: het scenario hoort bij één persona.
-->

---
clicks: 1
---

# Welke tekst is een scenario?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Lieke kan zoeken, verlengen en reserveren', 'De app moet snel en mooi zijn', 'Lieke staat bij de bushalte, zoekt een boek voor vrijdag en geeft het op omdat de pagina niet laadt', 'Lieke, 16, houdt van lezen']" :goed="2" />

<!--
CONTROLE 2 (0:24 tot 0:26). Wisbordjes, tegelijk omhoog. Goed: C.
Wie A kiest, schrijft een lijst met functies. Wie B kiest, schrijft een eis. Wie D kiest, schrijft een persona-regel, geen verhaal.
Heeft minder dan 80% het goed, dan doe ik slide 12 nog eens en zet ik de vraag "wat gebeurt er, in welke volgorde?" op het bord.
-->

---
clicks: 3
---

# Een ontwerpbesluit: wat heeft Lars nodig?

<Stagger :at="1">

- Direct melden, want Lars heeft haast
- Alleen zijn team, want hij speelt daar
- De reden komt van Lars, niet van jou

</Stagger>

<!--
UITLEG stap 3 (0:26 tot 0:28). Eén nieuw idee: de persona gebruiken om te beslissen.
Klik 1 en 2: twee besluiten voor Zaalklaar, elk met een omdat uit de persona. Ik vraag steeds: "Wat zou Lars doen?"
Klik 3: dit is het verschil tussen "ik vind" en "hij heeft nodig". Een besluit dat je kunt uitleggen met de persona, is een ontwerpbesluit. Een besluit dat alleen "ik vind het mooi" als reden heeft, is smaak.
Nog niet: het uitwerken in schermen (volgende lessen in dit thema).
-->

---
clicks: 1
---

# Welk ontwerpbesluit komt uit een persona?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Grote letters, want Bep legt haar bril vaak weg', 'Blauw, want ik vind blauw mooi', 'Een chat, want andere apps hebben dat ook', 'Alles in één scherm, want gebruikers willen alles']" :goed="0" />

<!--
CONTROLE 3 (0:28 tot 0:30). Wisbordjes, tegelijk omhoog. Goed: A (Bep uit slide 5).
Wie B kiest, geeft smaak als reden. Wie C kiest, kijkt naar andere apps en niet naar de persona. Wie D kiest, gebruikt "gebruikers" in het algemeen.
Heeft minder dan 80% het goed, dan zet ik twee besluiten op het bord en zegt de klas bij elk: "persona of smaak?"
-->

---

# Een persona komt van echte mensen

Vraag eerst één of twee echte gebruikers wanneer ze zo'n app gebruiken en wat hen ergert. Bedenk daarna pas de naam.

<!--
UITLEG stap 4 (0:30 tot 0:31). Eén nieuw idee: waar een persona vandaan komt. Eén minuut.
Zonder echte mensen is een persona een gok, en vaak een stereotype ("alle ouderen zien slecht"). Jij vraagt twee dingen: Wanneer gebruik je dit? Wat ergert je daaraan? Daarna maak je er een bedachte persoon van, zonder de naam van iemand die je kent.
Een persona is geen gemiddelde van alle gebruikers; het is één duidelijke persoon.
-->

---
clicks: 1
---

# Je sprak twee reizigers. Wat doe je?

De een zoekt zijn halte, de ander wil weten of de bus te laat is.

<Keuze :opties="['Een naam en foto kiezen die bij allebei past', 'Kiezen wat jij het handigst vindt', 'Een persona maken die het gemiddelde is', 'Eén persona maken met één van die doelen']" :goed="3" />

<!--
CONTROLE 4 (0:31 tot 0:33). Wisbordjes, tegelijk omhoog. Goed: D.
Wie A kiest, houdt twee doelen in één persoon. Wie B kiest, ontwerpt voor zichzelf. Wie C kiest, maakt een persoon die niemand is.
Heeft minder dan 80% het goed, dan doe ik slide 16 nog eens en leg ik het verschil met slide 5 uit (scherm D paste bij niemand).
-->

---

# Maak nu in tweetallen een persona en scenario

- In de les: opdracht 1 tot en met 4
- Tweetal, de eerste twee minuten zonder hulp
- Vast? Hint achteraan, je buur, dan ik
- Klaar? Begin aan opdracht 5

Thuis havo: 5. Thuis vwo: 5, 6 en 7. Bewaar je werkblad.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:45). Begin pas als controle 3 en 4 goed gingen. Gingen ze niet goed, dan doen we eerst opdracht 1 en 2 klassikaal en kort ik de tijd in.
Elke leerling krijgt een werkblad; in het tweetal schrijven ze allebei op wat ze samen bedenken. Opdracht 1 tot en met 4 in de les, 5 tot en met 7 thuis. Iedereen maakt het exit-ticket zelf.
Onder elk blad staan hints. Ik zeg: "Lees er één tegelijk."
Eerst wij doen, 2 minuten: Bep van slide 5. Iedereen schrijft op een wisbordje haar doel in de app en haar frustratie. Ik help met een vraag: "Wat weet je nu al van Bep?" Goed: een boek verlengen voor de datum; te kleine letters en knoppen zonder bril.
Ik zeg de zes punten: wat (opdracht 1 tot en met 4), hoe (in een tweetal, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; het werkblad bewaren voor UX2.2; opdracht 5 is huiswerk) en klaar (opdracht 5).
Wie bij controle 3 of 4 fout had, werkt de eerste minuten met mij aan opdracht 3. Daarna loop ik langs de tweetallen die twijfelden en vraag ik: "Wie is dit? Wat wil hij of zij? Wat gaat er mis?" en "Hoe controleer je dat je persona uit het gesprek komt?"
Ik zeg: bewaar het werkblad, want je persona en scenario kun je later gebruiken.
-->

---

# Wat neem je mee uit deze les?

1. Maak een persona voor een bushalte-app
2. Scenario: de eerste zin, en wat misgaat
3. Schrijf een ontwerpbesluit met "want"

Werk alleen. Zet je naam op je briefje.

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, individueel, inleveren bij de deur.
Goed bij 1 (doel 1): een naam en leeftijd, een doel en een frustratie. Vraag 2 voluit: "Schrijf de eerste zin (waarom nu) en wat er misgaat." Bij 2 (doel 2): een aanleiding en een hindernis bij één taak. Bij 3 (doel 3): een besluit met "want" dat naar de persona verwijst.
Ik sorteer de briefjes op vraag 3. Veel foute antwoorden betekent dat ik aan het begin van UX2.2 de besluiten van slide 14 en 15 nog eens op het bord zet: "persona of smaak?".
-->

---
layout: end
---

# Ontwerp voor één mens

Bewaar je persona en scenario

<!--
AFSLUITING (0:49 tot 0:50). Eén zin: wie voor iedereen ontwerpt, ontwerpt voor niemand. Je persona en scenario zijn het begin van je eigen ontwerp.
-->
