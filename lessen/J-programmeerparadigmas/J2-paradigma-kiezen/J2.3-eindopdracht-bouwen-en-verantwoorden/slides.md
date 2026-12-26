---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "J2.3 Eindopdracht: een programma bouwen en je paradigma verantwoorden"
info: Informatica havo/vwo, keuzethema J Programmeerparadigma's, subdomein J2 Keuze van een paradigma.
layout: cover
---

# Eindopdracht: bouwen en je keuze verantwoorden

Je programma werkt. Kun je het ook verdedigen?

<!--
Les J2.3, startles van de eindopdracht en laatste les van het thema. Vorige les: J2.2 Practicum. Er is geen volgende les in dit thema.
Klaarleggen: werkblad J2.3 (één per leerling, uitdelen bij slide 6: opdracht, menu met gegevens, planblad, sjabloon verantwoording, checklist), wisbordjes en stiften, exit-tickets, de klassenlijst met paraafkolommen, de inleverdata (vooraf vastgesteld; zie het lesplan).
Dit is een startles voor een eindopdracht: de tijdsverdeling wijkt af van de gewone lesopbouw; het meeste werk gebeurt thuis.
-->

---
clicks: 1
---

# "Ik koos functioneel, want het is sneller." Wat ontbreekt?

<Keuze :opties="['Het probleem', 'Een klasse', 'Een lus', 'Een lijst']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit J2.1. Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Pas daarna klik ik.
Goed: A. Een keuze zonder het probleem is een gok: de zin zegt niet waar het probleem om vraagt (J2.1: "Je kiest op grond van het probleem").
Wie B, C of D kiest, zoekt een stuk code. De vraag gaat over de redenering: ook al staat er een klasse of een lus in, het probleem blijft ontbreken.
Vervolgvraag: "Wat is er nog meer zwak aan deze zin?" "Sneller": zonder meting, en zonder reden. Dat is het zwakke argument uit J2.1.
Tweede vraag, mondeling, uit D2.3: de functie gemiddelde uit J2.2 krijgt een lege lijst. Wat gebeurt er? Goed: ZeroDivisionError, want len is 0. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Dit is het randgeval dat straks in de tests hoort.
Was bij het exit-ticket van J2.2 vraag 3 minder dan 80% goed? Dan laat ik hierna een vergelijking met een criterium, een reden en een nadeel op het bord zien.
Brugzin: "Vandaag begint jouw eindopdracht. Het gaat vooral om dit: een keuze kunnen verdedigen."
-->

---
clicks: 5
---

# Wiens verantwoording is beter, en waarom?

<TweeVerantwoordingen />

<!--
ONTDEKKEN (0:03 tot 0:11). Eerst kiezen, dan kijken. Klik 0: twee verantwoordingen van hetzelfde programma (metingen van een weerstation).
Stap 1 (0:03 tot 0:06). De klas leest. Tweetallen: "Welke is beter en waarom?" Eén minuut, en ze schrijven het waarom in vier woorden op. Dan handen: Sam of Noor?
Stap 2 (0:06 tot 0:10). Ik vraag: "Wat heeft Noor wat Sam niet heeft?" Leerlingen noemen dingen. Pas daarna de klikken: per klik één rij, de klas voorspelt vooraf ✓ of ✗.
Rij 1: probleem. Rij 2: twee criteria met reden (Sam noemt "nieuwer en sneller": zwak argument uit J2.1). Rij 3: nadeel. Rij 4: alternatief. Rij 5: bewijs ("ik heb het getest" is een bewering; "zes tests, alle geslaagd" is een bewijs).
Stap 3 (0:10 tot 0:11). Een leerling vat samen: wat moet jouw verantwoording hebben? Ik schrijf de vijf woorden op het bord. Pas daarna slide 4.
Beide programma's werken even goed. Het verschil zit alleen in de verantwoording. Dat is de les van deze eindopdracht.
Ik zeg waarop de klas let: welke van de vijf dingen staat in de tekst. Een leerling verklaart waarom Noors rij een vinkje krijgt.
-->

---
layout: statement
build: words
---

# Een goede verantwoording heeft <Marker>vijf</Marker> dingen

<!--
ONTDEKKEN (0:11). De ontdekking in één zin, net door de klas gevonden: probleem, twee criteria, nadeel, alternatief, bewijs.
Deze vijf zijn de basis van het beoordelingsmodel dat zo komt.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een paradigma kiezen met een reden
- Uitleggen hoe je werk wordt beoordeeld
- Een plan maken dat in je uren past

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de ontdekking: de klas heeft zelf de vijf dingen gevonden. Per doel een werkwoord en hoe je het laat zien: kiezen (analyseren), uitleggen (begrijpen), opstellen (creëren).
Waarom dit ertoe doet: je werkt nu thuis aan een groot stuk werk, zonder dat ik naast je zit. Wie een plan en een beoordeling heeft, weet elke avond wat de volgende stap is.
Ik koppel: doel 1 hoort bij controle 4 (drie vragen) en het exit-ticket, doel 2 bij controle 1 en 2, doel 3 bij controle 3 en het planblad.
-->

---

# Je bouwt een programma en verantwoordt je keuze

1. De kern, in het paradigma dat past
2. Een tweede versie in een ander paradigma
3. Een verantwoording
4. Tests

<!--
UITLEG stap 1 (0:12 tot 0:15). Ik deel nu het werkblad uit, niet eerder: daarop staan de vijf dingen die de klas zelf moest vinden. Eén nieuw idee: je levert vier dingen in, en er is één regel.
Onderdeel 1: de kern van het programma, in het paradigma dat bij je probleem past. Onderdeel 2: één onderdeel (havo: één functie of methode; vwo: de kern) ook in een tweede paradigma, om te vergelijken. Onderdeel 3: een verantwoording van één pagina (havo) of anderhalf (vwo) met de vijf dingen. Onderdeel 4: de tests.
De regel: minstens één van de twee versies is functioneel of objectgeoriënteerd. Een programma dat alleen imperatief is, past niet bij eindterm J1.
Het kan zijn dat je concludeert dat imperatief eigenlijk het best past. Dat mag, mits je het goed verdedigt en je tweede versie functioneel of objectgeoriënteerd is.
Ik wijs op het werkblad: het menu met vijf problemen, elk met gegevens en eisen.
-->

---

# Kies één van vijf problemen

| | Probleem |
| --- | --- |
| A | Bibliotheek met uitleen en boete |
| B | Weerdata: filteren en middelen |
| C | Rooster: conflicten vinden |
| D | Spelwereld met helden en monsters |
| E | Bestandsnamen opruimen |

<!--
UITLEG stap 1 (vervolg). Eigen idee mag, na mijn goedkeuring; het moet op de drie vragen te beantwoorden zijn en gegevens en eisen hebben.
Op het werkblad staat bij elk probleem de gegevens en een kern van drie of vier eisen. Wie A, B, C, D of E kiest, kiest niet het paradigma dat ik in gedachten heb: de keuze volgt uit jouw antwoord op de drie vragen.
Bij een paradigma hoort niet één "juist" probleem. Bij C en E zijn twee paradigma's verdedigbaar.
-->

---
clicks: 1
---

# Wat moet er minstens in je werk zitten?

<Keuze :opties="['Alleen een imperatief programma', 'Alleen een verslag zonder code', 'Twee versies van één onderdeel', 'Een klasse én een lus']" :goed="2" />

<!--
CONTROLE 1 (0:15 tot 0:17). Doel 2. Wisbordjes gaan tegelijk omhoog.
Goed: C. Een kern, een tweede versie van één onderdeel, een verantwoording en tests; minstens één van de twee versies is niet imperatief.
Wie A kiest, bouwt geen extra paradigma: dat past niet bij eindterm J1. Wie B kiest, vergeet dat je ook moet bouwen. Wie D kiest, ziet een klasse en een lus als eis; dat kan in een oplossing zitten, maar het is geen eis.
Heeft minder dan 80% het goed, dan lees ik de vier onderdelen op slide 6 nog eens voor en wijs ik ze aan op het werkblad.
-->

---

# Waarop wordt je werk beoordeeld?

| Onderdeel | Punten |
| --- | --- |
| De afweging in je verantwoording | 20 |
| Het programma werkt | 20 |
| Probleem en keuze | 15 |
| Het paradigma echt gebruikt | 15 |
| Tests | 10 |
| Vergelijking met de tweede versie | 10 |
| Uitleg van je werk in een gesprek | 10 |

<!--
UITLEG stap 2 (0:17 tot 0:20). Eén nieuw idee: zeven onderdelen, samen 100 punten, elk met niveau 0 tot en met 3. Niveau 2 is wat ik van iedereen verwacht.
Ik lees de zeven onderdelen op het werkblad in vier groepen. De afweging en de werking tellen het zwaarst (20 elk): er is geen goede verantwoording voor een programma dat niet werkt, en er is geen goed programma zonder dat je kunt zeggen waarom.
Het cijfer is 1 + 9 × punten : 100. Alles op niveau 2 is een 7,0. Op het werkblad wijs ik de tabellen aan: wat je voor niveau 2 laat zien, en daaronder niveau 1 en 3.
Hoe zwaar het cijfer meetelt voor het schoolexamen, staat in het PTA van de school.
Het gesprek (5 minuten, met twee regelvragen) hoort bij onderdeel 7: ik vraag je uit te leggen wat je hebt gebouwd. Thuiswerk blijft van jou: hulp om iets te begrijpen mag, code van een ander overnemen niet.
-->

---
clicks: 1
---

# Geen nadeel genoemd. Welk niveau, van 0 tot 3?

<Keuze :opties="['Niveau 3 blijft', 'Hoogstens niveau 1', 'Niveau 0', 'Niets, want je programma werkt']" :goed="1" />

<!--
CONTROLE 2 (0:20 tot 0:22). Doel 2. Wisbordjes.
Goed: B. Voor niveau 2 van de afweging heb je twee criteria met reden, een echt nadeel en een alternatief nodig. Zonder nadeel blijft het bij niveau 1.
Wie A kiest, ziet niet dat het nadeel een eis is. Wie C kiest, is te streng: een deel is er wel. Wie D kiest, haalt onderdelen door elkaar: dat het programma werkt, telt bij onderdeel 3, niet bij de afweging.
Heeft minder dan 80% het goed, dan lees ik onderdeel 2 op het werkblad nog eens voor, samen met het niveau-2-voorbeeld.
-->

---
clicks: 5
---

# Zo maak ik een plan

<div v-click>

**Probleem.** Een sportclub: leden en aanwezigheid.

</div>

<div v-click>

**Drie vragen.** Veranderende dingen: ja. Bewerkingen: nee. Stappen: nee.

</div>

<div v-click>

**Ik kies** objectgeoriënteerd: elk lid heeft een toestand.

</div>

<div v-click>

**Nadeel:** meer regels. **Alternatief:** imperatief, met een lijst van dictionaries.

</div>

<div v-click>

**Uren (havo):** 1¾ kern en tests, ½ tweede versie, ¾ tekst en controle.

</div>

<!--
VOORDOEN (0:22 tot 0:28). Bij elke klik hoort één regel. Ik denk hardop; dit is het planblad op het werkblad (zes regels), met een sportclub als voorbeeld, niet in het menu.
Klik 1: "Eerst het probleem in één zin: een sportclub houdt leden en hun aanwezigheid bij."
Klik 2: "Dan de drie vragen. Blijven er dingen bestaan die veranderen? Ja: elk lid heeft een aanwezigheid die groeit. Gaan gegevens door een reeks bewerkingen? Nee, niet vooral. Vaste volgorde van stappen? Nee. Eén keer ja."
Klik 3: "Dus objectgeoriënteerd, en ik zeg erbij waarom: elk lid heeft een toestand."
Klik 4: "Wat kost het? Meer regels vooraf. En wat is het alternatief? Imperatief, met een lijst van dictionaries; voor tien leden kan dat ook, maar de regels over aanwezigheid staan dan verspreid. Ik schrijf beide op, want zonder nadeel heb ik hoogstens niveau 1."
Klik 5: "Dan de uren. Ik heb drie uur. De kern met tests kost het meest: een uur en drie kwartier. De tweede versie is één functie: een half uur. Drie kwartier voor de tekst en de controle." Vwo rekent met 2 uur, drie kwartier en vijf kwartier.
Ik geef geen volledige oplossing van het sportclub-probleem.
-->

---
clicks: 1
---

# Je hebt drie uur thuis. Welk plan past?

<Keuze :opties="['Alles in het laatste uur', 'Eerst alle code, dan pas testen', 'De verantwoording na de inleverdatum', 'Eerst kern met tests, dan tweede versie, dan tekst']" :goed="3" />

<!--
CONTROLE 3 (0:28 tot 0:30). Doel 3. Wisbordjes.
Goed: D. Elke fase krijgt tijd, en de kern de meeste. Je test als je bouwt.
Wie A kiest, plant geen marge: bij een fout is er geen tijd. Wie B kiest, test te laat (D2.5). Wie C kiest, vergeet de inleverdatum.
Heeft minder dan 80% het goed, dan doe ik nog één keer de plankolom van het voorbeeld en vullen we de uren van het planblad samen met de klas in.
Daarna naar het werkblad: het planblad.
-->

---

# Nu jij: kies je probleem en paradigma

Vul het planblad in:

1. Ja of nee bij elke vraag
2. Je paradigma en één reden
3. Daarna: nadeel, alternatief, tweede versie en uren

<!--
BEGELEIDE INOEFENING (0:30 tot 0:37). Werkblad: planblad, regels 1 tot en met 6; controle 4 gaat over regels 1 tot en met 3. Ik doe de eerste (het probleem uit het menu kiezen), we doen de tweede (de drie vragen, klassikaal bij het gekozen probleem van één leerling), jij doet de rest alleen. Bij het wij doen help ik met een vraag, niet met het antwoord: "Wat weet je nu al?"
CONTROLE 4: iedereen schrijft op het wisbordje de letter van het probleem, drie keer ja of nee, en het paradigma. Op mijn teken omhoog. Doel 1. 80% is genoeg; wie een ander paradigma kiest dan ik zou kiezen, zit niet per se fout. Dan vraag ik naar de reden.
Noteert een leerling bij A "functioneel" zonder reden, dan vraag ik: "Welke van de drie vragen was ja?"
Mijlpaal 1: ik loop langs, lees het planblad (probleem, drie vragen, keuze met reden, nadeel, alternatief, uren) en zet een paraaf. Wie J2.2 mijlpaal 3 niet haalde, komt voordat ik de paraaf zet eerst bij mij zitten: ik kijk wat hij heeft omgezet.
-->

---

# Nu jij: begin met de gegevens

- Gegevens, eerste functie, één test
- Eerst twee minuten zonder hulp
- Vast? Hint, dan buur, dan docent
- Klaar? Schrijf een tweede test

Thuis: de rest. Havo 3 uur, vwo 4.

<Timer :minuten="9" />

<!--
ZELFSTANDIG (0:37 tot 0:46). Begin pas als controle 3 en 4 goed gingen. Gaan die niet goed, dan doe ik eerst het planblad klassikaal en kort ik dit deel in.
Ik zeg de zes punten: wat (gegevens, eerste functie of klasse, één test), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achter op het werkblad, dan de buur, dan ik), het werk (ik kijk mee; wat niet af is, is huiswerk) en klaar (een tweede test).
Wie bij controle 3 of 4 onder de 80% zat, werkt eerst met mij aan het planblad. Ik vraag onderweg: "Hoe controleer je dat je eerste functie klopt?"
Reken drie minuten voor opstarten van computer en Python. Daarna: gegevens (de lijst), de eerste functie of klasse, één test. Wat niet af is, is huiswerk.
Ik loop eerst langs wie bij een controle twijfelde.
-->

---

# Exit-ticket

1. Schrijf je plan in drie zinnen
2. Welke twee onderdelen tellen het zwaarst?

<!--
AFSLUITING (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam en leveren het in bij de deur. 4 minuten.
Vraag 1 (doel 1 en 3): probleem, drie vragen, keuze, uren in drie zinnen. Vraag 2: de afweging en het programma werkt (doel 2). Ik noem daarna de data van mijlpaal 2 en 3.
Mijlpaal 2: de kern draait en de tests staan, digitaal ingeleverd op de afgesproken datum; ik geef binnen drie werkdagen één opmerking. Mijlpaal 3: alles ingeleverd. Mijlpaal 4: ik plan het gesprek (5 minuten) en zeg wanneer.
Laatste woord: je mag hulp vragen om iets te begrijpen; je code en je verantwoording zijn van jou. Mocht je vastlopen: mail me met je test en wat je al hebt geprobeerd, voor de tweede inleverdatum.
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 1, dan bespreek ik de plannen apart met die leerlingen, voor mijlpaal 2.
Dit is de laatste les van thema J. Geen vooruitblik op een volgende les in dit thema.
-->
