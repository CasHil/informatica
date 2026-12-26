---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "E1.9 Een app ontleden: alle lagen samen"
info: Informatica havo/vwo, domein E Architectuur, subdomein E1 Decompositie.
layout: cover
---

# Een app ontleden

Wat gebeurt er als je op je rooster tikt?

<!--
Les E1.9, de laatste les van E1. Vorige les: hoe een website op je scherm komt (E1.8). Volgende les: wat kan er misgaan (E2.1).
Klaarleggen: de tien kaartjes (één set per tweetal, vooraf geknipt en door elkaar), werkblad E1.9, wisbordjes, briefjes voor het exit-ticket.
-->

---
clicks: 1
---

# Waar hoort het besturingssysteem?

Schrijf de letter op je wisbordje.

<Keuze :opties="['In de fysieke laag', 'In de logische laag', 'In de toepassingslaag', 'In geen van de lagen']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophaalvraag uit E1.1 en E1.4. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Het besturingssysteem beheert de onderdelen en laat apps draaien: de logische laag.
Wie A kiest, denkt dat alles wat je niet ziet "fysiek" is: fysiek is wat je kunt aanraken. Wie C kiest, haalt apps en besturingssysteem door elkaar: een app doet iets voor jou, het besturingssysteem doet iets voor de apps.
Vervolgvraag mondeling: "En de browser?" (toepassingslaag).
Tweede vraag mondeling, uit D1.11: "Een functie roept een andere functie aan. Waar komt het antwoord van de tweede functie terecht?" (bij de functie die haar aanriep, via return). Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Was bij vraag 2 van het exit-ticket van E1.8 minder dan 80% goed, dan vraag ik mondeling: "Bij een 4xx ligt het aan de vrager en bij een 5xx aan de server. Welke is 404?" (de vrager).
-->

---

# Zet de reis van één tik in volgorde

Je tikt op Morgen in de rooster-app. Leg met je buur de tien kaartjes op volgorde. Schrijf de letters op.

<!--
ONTDEKKEN (0:03 tot 0:08). Per tweetal één set kaartjes, door elkaar, met letters A tot en met J. Ze schrijven de volgorde van letters op een briefje.
Ik zeg geen woord over lagen. Wie klaar is, vergelijkt met een ander tweetal.
Ik loop rond en luister: waar twijfelen ze? Meestal bij wat er met de pakketjes gebeurt en bij de server. Vragen die helpen: "Wat moet er eerst gebeuren?" "Wie weet wat een rooster is?"
Goede volgorde: F, C, H, A, J, D, B, I, E, G. Ik verklap niets: de volgende slide laat het zien.
-->

---
clicks: 10
---

# Zo reist één tik

<AppReis />

<!--
ONTDEKKEN (0:08 tot 0:12). Bij elke klik hoort één stap. De klas controleert de eigen volgorde: hoeveel kaartjes lagen goed?
Na klik 4 vraag ik al: "Wat valt op aan de kleuren? Welke rij is nu al twee keer aan de beurt geweest?" (de rij van het besturingssysteem) Na klik 10: "Wat hebben alle stappen gemeen?"
Verwacht: de tik gaat eerst omhoog (scherm, besturingssysteem, app). Dan gaat het verzoek omlaag (app, besturingssysteem, wifi-chip), dan over het netwerk, dan op de server weer omhoog en omlaag, en het antwoord gaat dezelfde weg terug. Niets slaat een rij over.
Opmerking: in een echte app is het verzoek versleuteld (https). Dat is E2.2; nu gaat het om de onderdelen.
-->

---
layout: statement
build: words
---

# Eén tik gaat <Marker>omhoog</Marker> en omlaag door de lagen

<!--
ONTDEKKEN (0:12). De ontdekking in één zin, uit de klas gehaald. De drie rijen kennen ze: de toepassingslaag, de logische laag en de fysieke laag (E1.1). Nu gebruiken we ze voor een hele app.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Onderdelen van een app per laag indelen
- De reis van een tik uitleggen
- Bepalen in welke laag een storing zit

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Waarom: elke app die je gebruikt is een stapel van onderdelen op twee computers. Wie ze kan ontleden, ziet waar iets stuk is en wat er verandert bij een update.
Per doel staat het werkwoord op de slide, de rest zeg ik: je laat het zien door een onderdeel per laag te noemen, de lagen op te noemen waar een bericht doorheen gaat, en bij een storing de laag te noemen.
Doel 1 controleren we met controle 1 en 4, doel 2 met controle 2, doel 3 met controle 3. Alle drie komen terug in het exit-ticket.
-->

---
clicks: 2
---

# Elke laag bestaat uit onderdelen

<Ontleedkaart />

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: een onderdeel (component) heeft één taak in één laag. Ik denk hardop bij de ontleedkaart van de rooster-app.
Klik 1, telefoon: "Ik begin bij wat de gebruiker ziet: de rooster-app, toepassingslaag, die toont het rooster. Daaronder het besturingssysteem, logische laag: regelt de tik en het netwerk. Onderaan wat je kunt aanraken: het touchscreen en de wifi-chip."
Klik 2, server: "De server heeft ook drie lagen. Bovenin het server-programma en de database met de roosters, daaronder een besturingssysteem, onderaan een netwerkkaart en een schijf."
Vóór klik 2: "Iedereen schrijft eerst op wat er in de drie lagen van de server zit. Daarna klik ik en kijken ze na."
Ik zet de database in de toepassingslaag. Vwo zoekt straks uit of het ook anders kan. De schijf waar de gegevens echt staan is fysiek.
Ik laat niet alle onderdelen zien (processor, werkgeheugen), want die zitten in elk apparaat. Ik noem ze wel kort.
-->

---
clicks: 1
---

# Welk onderdeel hoort in de fysieke laag van de server?

<Keuze :opties="['De database', 'Het besturingssysteem', 'Het server-programma', 'De schijf']" :goed="3" />

<!--
CONTROLE 1 (0:16 tot 0:17). Doel 1. Goed: D, de schijf: je kunt hem aanraken.
Wie A kiest, ziet de database als iets "fysieks" omdat er gegevens in staan: de database is software, de schijf het ding. Wie B of C kiest, kijkt naar een programma: programma's zijn logisch of toepassing.
Heeft minder dan 80% het goed, dan speel ik slide 7, klik 2, nog eens af. De klas zegt dan bij elk onderdeel: "Kan ik het aanraken?"
Controlevraag, duim omhoog of omlaag (moment 1b): "Is de hele telefoon één onderdeel?" (nee)
-->

---
clicks: 4
---

# Wie praat met wie?

<Ontleedkaart :begin="2" />

<!--
UITLEG stap 2 (0:17 tot 0:21). Eén nieuw idee: interactie. Wie praat met wie? De klas voorspelt eerst: "Praat de rooster-app rechtstreeks met de wifi-chip?" De klas let op wie met wie praat. Na klik 2 verklaart een leerling waarom de app de wifi-chip niet zelf bedient.
Klik 1: "Op de telefoon praat elke laag alleen met zijn buren. De app vraagt het besturingssysteem, dat vraagt de wifi-chip. Niemand slaat een laag over." Klik 2: "Op de server werkt het net zo."
Klik 3: "Tussen de twee computers reizen de pakketjes als signalen over kabels en radio, via routers. Een router is zelf ook een computer met lagen; die laten we nu weg." Klik 4: "Toch praat elke laag in gedachten met zijn tegenhanger: de app met het server-programma in HTTP (de laag toepassing uit E1.6), het besturingssysteem met het besturingssysteem in IP-pakketjes (de laag internet). Dat zijn de afspraken van E1.7 en E1.8."
Nog niet: meer lagen of namen van protocollen.
-->

---
clicks: 1
---

# Wie geeft het verzoek door aan de wifi-chip?

<Keuze :opties="['De rooster-app zelf', 'Het besturingssysteem', 'De server', 'Het touchscreen']" :goed="1" />

<!--
CONTROLE 2 (0:21 tot 0:22). Doel 2. Goed: B. De app praat alleen met het besturingssysteem, dat de wifi-chip bedient.
Wie A kiest, slaat een laag over: een app kent geen chips. Wie C kiest, haalt de server en de telefoon door elkaar. Wie D kiest, ziet het scherm als doorgever: het scherm is invoer en uitvoer.
Heeft minder dan 80% het goed, dan speel ik slide 9, klik 1, nog eens af en teken ik pijlen op het bord, laag voor laag.
Controlevraag, duim omhoog of omlaag (moment 2b): "Is transport een van onze drie lagen?" (nee)
-->

---
clicks: 3
---

# Zoek de laag door te kijken wat nog werkt

Voorspel per regel: welke laag is het?

<Voorspel :breed="440" :rijen="[
  { code: 'Alleen de app crasht', uit: 'app', bij: 'toepassingslaag: rest werkt' },
  { code: 'Scherm gebarsten', uit: 'fysiek', bij: 'je kunt het aanraken' },
  { code: 'Update: geen wifi meer', uit: 'logisch', bij: 'eerst ging het goed' },
]" />

<!--
UITLEG stap 3 (0:22 tot 0:25). Eén nieuw idee: bij een storing vraag je wat nog wel werkt. De klas voorspelt eerst per rij: "Welke laag is het?" Daarna klik ik. De klas let op wat er nog wel werkt. Een leerling verklaart waarom dat de laag aanwijst.
Rij 1: de andere apps werken, dus het besturingssysteem en de telefoon zijn in orde: het zit in de app. Rij 2: je kunt het aanraken en het is kapot: fysiek. Rij 3: alles deed het, tot de update van het besturingssysteem: logisch.
Ik redeneer hardop: "Als alle apps stuk zijn, kijk ik onder de apps. Als één app stuk is, kijk ik in die app."
Nog niet: storingen op de server of in het netwerk. Dat komt in de controle en op het werkblad.
-->

---
clicks: 1
---

# De rooster-app laadt niet. Waar zoek je?

De chat-app werkt wel.

<Keuze :opties="['In de rooster-app of de rooster-server', 'In de wifi-chip', 'In het scherm', 'In het besturingssysteem']" :goed="0" />

<!--
CONTROLE 3 (0:25 tot 0:26). Doel 3. Goed: A. De chat-app laat zien dat telefoon, wifi en besturingssysteem werken; het probleem zit bij alleen de rooster-app of bij de server van het rooster. Ik vraag door: "Hoe zie je het verschil?" (een 404 of 500 in het antwoord, E1.8).
Wie B, C of D kiest, zoekt onder de apps, terwijl die nog werken: dan ga ik terug naar de regel "wat werkt nog wel?".
Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld op het bord: alle apps stuk, wifi-icoon weg.
-->

---

# Nu jij: ontleed een berichten-app

Noor stuurt Sam het bericht Hoi. Werkblad opdracht 1.

- 1a: de toepassingslaag, ik doe het voor
- 1b: logische en fysieke laag, samen
- 1c: de server, alleen

<!--
BEGELEIDE INOEFENING (0:26 tot 0:33). De ontleedkaart staat leeg op het werkblad: drie lagen, kolommen Telefoon en Server. Onderaan de lijst met onderdelen waaruit ze kiezen.
Ik doe (1a, 1 minuut): de toepassingslaag van de telefoon. "Wat ziet Noor? Het chatvenster. Die zet ik in de toepassingslaag."
Wij doen (1b, 2 minuten): in tweetallen de logische en de fysieke laag van de telefoon. Loopt iemand vast, dan help ik met een vraag: "Wat weet je nu al?"
Jij doet (1c, 3 minuten): alleen de server, drie lagen. Dan controle 4 op de volgende slide.
Een bericht van Noor naar Sam gaat via de server: de server bewaart het en stuurt het door naar Sams telefoon. Hoe de server dat precies doet laten we weg.
-->

---
clicks: 1
---

# Welk onderdeel zit op de server, niet op de telefoon?

<Keuze :opties="['Het toetsenbord', 'Het chatvenster', 'De database met berichten', 'De wifi-chip']" :goed="2" />

<!--
CONTROLE 4 (0:33 tot 0:34). Doel 1. Goed: C. Berichten van veel mensen worden bij het bedrijf op de server bewaard.
Wie A, B of D kiest, noemt een onderdeel van de telefoon. Let op wie het toetsenbord kiest: dat is invoer, dus een onderdeel van de telefoon.
Heeft minder dan 80% het goed, dan doen we opdracht 1c klassikaal en noem ik het server-programma en de database bij naam.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 2, 3, 4. Vwo: 2, 3, 5ab
- Twee minuten alleen. Vast? Buur, dan ik
- Klaar? Opdracht 3e of 6
- Thuis havo: 6. Vwo: 5cd, 6

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Begin pas als controle 3 en 4 goed gingen. Zo niet, dan doe ik eerst 1c klassikaal en kort ik de tijd in.
Ik zeg wat er op de slide staat en wijs de timer aan.
Alles kan op papier. Opdracht 6 (thuis) heeft niets nodig.
Moment 3 fout: samen opdracht 3a en 3b. Moment 4 fout: samen opdracht 1c. Daarna loop ik rond en vraag ik bij opdracht 2 en 3 "Hoe controleer je dat?" en bij 4 en 5 "Wat is je volgende stap?".
Ik let op de tijd: na 12 minuten stop ik, ook als opdracht 4 of 5 niet af is. Wat niet af is, is huiswerk.
-->

---

# Wat neem je mee uit deze les?

1. Noem een onderdeel per laag
2. Door welke lagen gaat een bericht?
3. Eén app doet het niet. Welke laag?
4. Welke eerdere les hielp het meest?

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. Bijvoorbeeld chatvenster (toepassing), besturingssysteem (logisch), wifi-chip (fysiek). (doel 1) 2. Omlaag op de telefoon (toepassing, logisch, fysiek), over het netwerk, omhoog en omlaag op de server, en het bericht gaat verder naar de telefoon van de ander. (doel 2) 3. De toepassingslaag, de app zelf (doel 3). 4. Vrije keuze, met reden: dit is een terugblik op E1 en laat zien welke les nog een extra ronde nodig heeft.
Na de les noteer ik per antwoord het percentage. Is bij vraag 2 of 3 minder dan 80% goed, dan besteed ik daar aan het begin van E2.1 kort aandacht aan, met één mondelinge vraag over de lagen.
-->

---
layout: end
---

# Van chip tot app

Volgende les: wat kan er misgaan?

<!--
AFSLUITING (0:49 tot 0:50). Terugblik op E1: processor en geheugen, besturingssysteem, vertalen, pakketjes, adressen, het web, en nu alles in lagen. Vooruitblik op E2: elke laag en elke verbinding is een plek waar iets mis kan gaan. E2.1 gaat over bedreigingen.
-->
