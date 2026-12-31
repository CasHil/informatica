---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "N1.5 Een risicoanalyse maken"
info: Informatica havo/vwo, keuzethema N Security, subdomein N1 Risicoanalyse.
layout: cover
---

# Een risicoanalyse maken

Geld voor twee oplossingen. Welk probleem eerst?

<!--
Les N1.5. Vorige les: N1.4 (kwetsbare mensen, phishing en andere trucs). Volgende les: N2.1 (versleutelen met één sleutel).
Ik leg klaar: wisbordjes en stiften, werkblad N1.5 (één per leerling), exit-tickets, rekenmachines (opdracht 5, vwo).
-->

---
clicks: 1
---

# 20 mensen, elk 5% kans. Kans op minstens één misser?

Schat.

<Keuze :opties="['5%', '20%', '64%', '100%']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1. Ophalen uit N1.4: 1 min 0,95 tot de macht 20 is 0,64.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Wie A kiest, denkt dat de kans niet groeit met de groep. Wie B kiest, schat zonder te rekenen. Wie D kiest, telt 5% twintig keer op (100%): de kans groeit, maar je mag kansen niet zomaar optellen.
Ophaalvraag uit E2.3, mondeling: "Noem een maatregel tegen het kwijtraken van gegevens." (een back-up). Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Overgang: "Dat was de kans. Vandaag zetten we hem naast iets anders, en kiezen we wat we eerst aanpakken."
-->

---

# Je mag er twee oplossen. Schrijf twee letters.

<RisicoMatrix :vast="0" />

<!--
ONTDEKKEN (0:03 tot 0:06). Zwemclub De Dolfijn heeft geld voor twee maatregelen. Zes zorgen, A tot en met F. Ik lees ze hardop voor.
In tweetallen kiezen ze twee letters en schrijven die op het wisbordje. Op mijn teken tegelijk omhoog. Ik tel de stemmen op het bord (A tot en met F, streepjes).
Verwacht: de stemmen zijn verdeeld. Ik vraag aan een tweetal dat C koos en een tweetal dat D koos: "Waarom die?" Ze geven redenen als "dit gebeurt vaak" of "dit zou erg zijn". Ik zeg nog niet dat het twee vragen zijn.
Ik laat het bord met de stemmen staan voor slide 5.
-->

---

# Hoe vaak, en hoe erg? Geef elke zorg twee cijfers

Opdracht 1a: alleen Kans, Gevolg en Reden.<br>Kans: 1 zelden, 2 soms, 3 vaak. Gevolg: 1 klein, 2 middel, 3 groot.

<Timer :minuten="4" />

<!--
ONTDEKKEN (0:06 tot 0:10). Werkblad opdracht 1. In tweetallen geven ze elke zorg een cijfer voor kans en een voor gevolg, met een korte reden. Ze mogen het oneens zijn met hun buur, dan schrijven ze beide cijfers op en praten erover.
Ik loop rond en luister naar redenen. Goede vragen: "Waarom 3 en geen 2?", "Wie krijgt de schade, en hoeveel mensen?"
Ik leg nog niet uit wat de cijfers betekenen of dat je ze vermenigvuldigt. Ze doen hun eigen ding.
-->

---
clicks: 4
---

# Waar komt elke zorg terecht?

<RisicoMatrix />

<!--
ONTDEKKEN (0:10 tot 0:13). Bij elke klik laat ik de klas eerst voorspellen: "Waar komt A?" De klas zegt het.
Klik 1: de bolletjes gaan naar hun kolom: alleen kans. A, E en F staan rechts. Ik vraag: "Is dat dezelfde volgorde als jullie stemmen?"
Klik 2: ook het gevolg. A staat rechtsboven, C linksboven, D en F onderaan. Ik vraag: "Waar zitten de zorgen die jullie kozen?"
Klik 3: de vakjes krijgen een getal: kans maal gevolg. Donker is hoog (6 of meer), blauw midden (3 of 4), licht laag (1 of 2). Ik vraag: "Wat doet het getal met rechtsboven?" Het wordt groot.
Klik 4: de lijst op volgorde: A (9), B (6), E (6), C (3), F (3), D (2). Ik vraag: "Wie koos A en B? Wie koos D?" De stemmen op het bord van slide 3 wijken hiervan af; de matrix geeft een goede reden voor de volgorde.
Dit zijn mijn cijfers. Jullie cijfers mogen anders zijn, als er een reden bij staat.
De klas let op wat er met de volgorde van hun stemmen gebeurt. Na klik 4 verklaart een leerling waarom C lager staat dan A.
Verbinding: de lijst van klik 4 en de stemmen van slide 3 zijn twee weergaven van dezelfde zes zorgen.
-->

---
layout: statement
build: words
---

# Risico is <Marker>kans maal gevolg</Marker>

<!--
ONTDEKKEN (0:13 tot 0:14). De ontdekking in één zin en de naam. Een risico is wat je kans maal gevolg noemt: hoe vaak het kan gebeuren en hoe erg het dan is. Eén vraag alleen is niet genoeg.
Een leerling zegt de zin in eigen woorden. Ik vraag: "Waarom is een kleine kans met een enorm gevolg toch een zorg?" (C: back-up).
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Kans, gevolg en risico uitrekenen
- Zorgen op volgorde zetten, met reden
- Kiezen wat je met een risico doet

</Stagger>

<!--
DOELEN (0:14 tot 0:15). Deze komen na de ontdekking: de klas heeft zelf gemerkt dat de volgorde van hun stemmen niet overal klopt.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, en ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: een club of bedrijf heeft nooit geld voor alles. Een risicoanalyse laat zien wat je eerst aanpakt, en waarom, zodat het geen gokken is. Dit is wat een adviseur doet voor een organisatie.
Doel 1 controleer ik op slide 10, doel 2 op slide 12 en 15, doel 3 op slide 14 en in het exit-ticket.
-->

---
clicks: 2
---

# Kans en gevolg krijgen elk 1, 2 of 3

<Schaal />

<!--
UITLEG stap 1 (0:15 tot 0:17). Eén nieuw idee: een afgesproken schaal, met ankers, zodat twee mensen hetzelfde bedoelen met een 2. Klik 1: kans. Klik 2: gevolg.
De ankers (minder dan eens per jaar, een paar dagen werk) zijn voor een kleine club; een bank zou andere ankers kiezen. Dat zeg ik hardop: "De schaal kies je per organisatie. Belangrijk is dat je er vooraf over eens bent."
Ik vraag: "Waar ligt kans 3 voor een grote school?" (vaker, misschien dagelijks).
Gevolg: dit is de schade van N1.2 (het belang hing af van de schade bij uitval, met hoog, midden of laag); hier krijgt het een cijfer en ankers. Kans is hier iets anders dan in N1.4: daar een percentage voor één bericht, hier hoe vaak het in de club per jaar gebeurt.
-->

---
clicks: 4
---

# Reken het risico uit

<div class="vs-ruim"><Voorspel :breed="360" :rijen="[
  { code: 'kans 3, gevolg 3', uit: '9', bij: 'hoog' },
  { code: 'kans 2, gevolg 3', uit: '6', bij: 'hoog' },
  { code: 'kans 1, gevolg 3', uit: '3', bij: 'midden' },
  { code: 'kans 3, gevolg 1', uit: '3', bij: 'midden' },
]" /></div>

<style>
.vs-ruim :deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 120px 1fr; }
.vs-ruim :deep(.vs-code) { font-size: 26px; }
</style>

<div class="les-bijschrift">6 of meer: hoog. 3 of 4: midden. 1 of 2: laag.</div>

<!--
UITLEG stap 1, de som (0:17 tot 0:19). Eerst laat ik de klas voorspellen: "Wat komt er uit?" Dan klik ik.
Rij 1: 3 maal 3 is 9. Rij 2: 2 maal 3 is 6. Rij 3 en 4: allebei 3, maar het zijn verschillende risico's: een kleine kans met een groot gevolg (C, de back-up) en een grote kans met een klein gevolg (F, het wifi-wachtwoord). Hetzelfde getal, andere aanpak (zie slide 13).
De klassen (laag, midden, hoog) zijn een afspraak: 1 en 2 laag, 3 en 4 midden, 6 en 9 hoog (5, 7 en 8 komen niet voor met 1, 2 en 3).
Niet in deze les: kans als percentage. Dat komt bij vwo (opdracht 5).
De klas let op rij 3 en 4: hetzelfde getal. Een leerling verklaart waarom het toch verschillende risico's zijn.
-->

---
clicks: 1
---

# Kans 1, gevolg 2: hoeveel is het risico?

<Keuze :opties="['1', '2', '3', '12']" :goed="1" />

<!--
CONTROLE 2 (0:19 tot 0:20). Doel 1. De bordjes gaan tegelijk omhoog.
Goed: B. 1 maal 2 is 2, laag.
Wie A kiest (1), kijkt alleen naar de kans. Wie C kiest (3), telt op in plaats van vermenigvuldigen. Wie D kiest (12), zet de twee cijfers achter elkaar.
CONTROLE 2b, doel 1, mondeling op het wisbordje: "Is het risico kans plus gevolg? Ja of nee." Goed: nee, kans maal gevolg. Wie ja zegt, telt op: ik laat kans 1 en gevolg 2 zien, dat is 2 en geen 3.
Heeft minder dan 80% het goed, dan laat ik de matrix van slide 5 zien bij klik 3 en wijs ik het getal in het vakje aan.
-->

---
clicks: 5
---

# Zorg E: welke score, en waarom?

<Denkstappen geval="Zorg E: een nepbericht 'van de bond' vraagt de zes trainers om hun inloggegevens van de trainersapp." :stappen="[
  { vraag: 'Het risico in een zin', antwoord: 'Als iemand een trainer misleidt, dan kan hij roosters en telefoonnummers zien en wijzigen.' },
  { vraag: 'Kans: welk cijfer?', antwoord: '3. Zulke berichten komen meerdere keren per jaar. Elke keer is er kans dat iemand klikt, zoals in de vorige les.' },
  { vraag: 'Gevolg: welk cijfer?', antwoord: '2. Rooster en nummers zijn weg of veranderd, de ledenlijst en het geld niet. Dagen werk.' },
  { vraag: 'Risico en klasse', antwoord: '3 maal 2 is 6: hoog.' },
  { vraag: 'En als mijn buur 2 zegt?', antwoord: 'Eén stap verschil: ik vraag naar zijn reden. Twee stappen: dan gaan we uit van iets anders.' },
]" />

<!--
VOORDOEN, hardop denken (0:20 tot 0:25). Eén klik per denkstap, en de klas zegt zelf de vraag bij de volgende klik. Eerst laat ik de klas voorspellen bij klik 0: "Welke cijfers geeft de klas hieraan?" Iedereen schrijft het op een briefje.
Klik 1: "Eerst zeg ik het risico in één zin: als [wie] via [zwakke plek], dan [gevolg]. Dan weet ik waar ik over praat, en dat is de bedreiging en de kwetsbaarheid uit N1.1 in één zin."
Klik 2: "Kans. Wat helpt? Hoe vaak komt zoiets voor, hoeveel mensen kunnen het raken? Zulke berichten komen meerdere keren per jaar. Bij zes mensen met 5% is de kans op een misser per bericht ongeveer 26% (N1.4), en na vier berichten ruim 70%. Dus 3."
Klik 3: "Gevolg. Wat is het ergste dat kan gebeuren? Rooster weg of veranderd, nummers van trainers gelezen. Ledenlijst en geld niet. Dagen werk, geen ramp. Dus 2."
Klik 4: "3 maal 2 is 6. Dat is hoog, net als B en A."
Klik 5: "Als mijn buur kans 2 zegt: dat mag. Hij geeft een reden, ik de mijne. Verschillen we één stap, dan praten we. Verschillen we twee, dan gaan we uit van iets anders, bijvoorbeeld hoeveel berichten er binnenkomen. Dat gesprek is het eigenlijke werk."
Een score is een onderbouwde schatting, geen meting. Ik zeg dat hardop.
-->

---
clicks: 1
---

# Welke reden past bij kans 3?

<Keuze :opties="['Het zou heel erg zijn', 'Het is nog nooit gebeurd', 'Het kost veel om te voorkomen', 'Het gebeurt vaker dan eens per jaar']" :goed="3" />

<!--
CONTROLE 3 (0:25 tot 0:26). Doel 2 (scores verdedigen). De bordjes gaan tegelijk omhoog.
Goed: D, de reden hoort bij de vraag "hoe vaak". Wie A kiest, geeft een reden voor gevolg 3 (verwart de twee vragen). Wie B kiest, geeft juist een reden voor kans 1. Wie C kiest, noemt een kostenreden: de kosten komen later, bij de keuze van de maatregel.
CONTROLE 3b en 3c, doel 2, mondeling op het wisbordje: "Een nepbericht kost veel geld als het lukt, maar komt één keer in tien jaar voor. Is dat kans 3? Ja of nee." Goed: nee, kans 1: het gaat over hoe vaak. En: "De maatregel kost 500 euro. Is dat het gevolg? Ja of nee." Goed: nee, gevolg is hoe erg het is als het gebeurt.
Heeft minder dan 80% het goed, dan zet ik de twee vragen op het bord: "Hoe vaak?" voor kans en "Hoe erg?" voor gevolg, met één voorbeeld bij elk.
-->

---
clicks: 4
---

# Wat doe je met een risico?

<Vier />

<!--
UITLEG stap 2 (0:26 tot 0:29). Eén nieuw idee: er zijn vier keuzes, en verkleinen is er maar één van. Bij elke klik laat ik de klas eerst voorspellen: "Welk risico hoort hierbij?"
Klik 1: verkleinen, bijvoorbeeld een back-up voor risico C. Verkleinen kost altijd iets (N1.2: een maatregel kan een andere eigenschap schaden). Klik 2: vermijden, bijvoorbeeld geen ledenlijst op losse laptops (risico B). Klik 3: overdragen, bijvoorbeeld een verzekering. Klik 4: accepteren, bijvoorbeeld het wedstrijdschema (risico D): de schade is klein, de maatregel zou meer kosten.
Ik zeg: "Accepteren is geen vergeten, maar een keuze met een reden. Je schrijft hem op."
Nog niet in deze les: welke maatregelen precies (dat is N2).
-->

---
clicks: 1
---

# De clubsite laadt soms een uur niet (risico 2). Wat doe je?

<Keuze :opties="['Verkleinen met een dure beveiliging', 'Accepteren en in de gaten houden', 'Overdragen met een verzekering', 'Vermijden: de site opheffen']" :goed="1" />

<!--
CONTROLE 4 (0:29 tot 0:30). Doel 3. De bordjes gaan tegelijk omhoog.
Goed: B. Het risico is laag (2 = kans 2 maal gevolg 1): een dure maatregel kost meer dan de schade. Accepteren met een reden (en bijhouden of de kans stijgt).
Wie A kiest, past een zware maatregel toe op een laag risico. Wie C kiest, een verzekering voor kleine schade: duurder dan de schade. Wie D kiest, stopt met iets nuttigs voor een klein risico.
Heeft minder dan 80% het goed, dan laat ik slide 13 klik 4 en de matrix van slide 5 naast elkaar zien.
-->

---
clicks: 1
---

# Een oud account van een vertrokken trainer werkt nog

Het geeft toegang tot de ledenlijst met namen van kinderen. Geef kans en gevolg.

<Keuze :opties="['Kans 1, gevolg 1', 'Kans 1, gevolg 2', 'Kans 2, gevolg 3', 'Kans 3, gevolg 1']" :goed="2" />

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:30 tot 0:34). Werkblad opdracht 2.
Ik doe (1 min): zorg F, het wifi-wachtwoord op het briefje. "Het risico: als een vreemde het wifi-wachtwoord kent, dan kan hij gratis internetten. Kans: iedereen kent het, dus 3. Gevolg: de wifi is gescheiden van het ledensysteem en er staat niets op, dus 1. Risico 3 maal 1 is 3: midden."
Wij doen (1 min): zorg D, het wedstrijdschema (de klas zegt kans, gevolg en risico: 2, 1, 2).
Jij doet (2 min, CONTROLE 5): deze slide. Goed: C, kans 2 gevolg 3 (risico 6, hoog). Het account blijft meestal ongebruikt, maar iemand die het kent kan de ledenlijst met kinderen openen.
Wie A of B kiest, onderschat het gevolg: kinderen. Wie D kiest, ziet een grote kans maar niet het gevolg.
Ik accepteer scores die één stap afwijken, als er een reden bij staat (kans 3 mag, met reden: het account staat al jaren aan).
Ik ga alleen verder als controle 5 goed ging. Zo niet, dan geef ik een nieuw geval: de sleutel van het clubhuis ligt onder de mat en binnen staat de kassa (kans 2, gevolg 2: 4, midden).
-->

---

# Nu jij: werk verder op het werkblad

- Havo: maak 3a, 3b, 4a (A-C), 4b.
- Vwo: maak 3a, 3b, 5a en 5b.
- De eerste twee minuten werk je alleen.
- Vast? Lees een hint, vraag je buur.

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Lastig? Begin met 3a. Klaar? Maak 3c.<br>Thuis havo: 1b, 1c, 3c, 4a (D-F), 4c en 6. Thuis vwo: 1b, 1c, 3c, 4a, 4b, 5c, 5d en 6.

</div>

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:45). Begin pas als controle 5 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint onder aan het werkblad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 3c; opdracht 6 vraagt een computer).
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 2b. Daarna loop ik rond en vraag ik "Hoe controleer je dat?".
Opdracht 6 (Python) is huiswerk voor iedereen. Havo: 1 min opstarten, 5 min opdracht 3, 5 min opdracht 4a (zorg A tot en met C) en 4b. Vwo: 1 min opstarten, 4 min opdracht 3a en 3b, 6 min opdracht 5.
-->

---

# Vul het exit-ticket in

1. Kans 2, gevolg 3: welk risico, welke klasse?
2. Zet X, Y en Z in de volgorde van aanpakken
3. Waarom accepteer je soms een risico?
4. Wat snap je nog niet helemaal?

X: kans 1, gevolg 3. Y: kans 3, gevolg 2. Z: kans 2, gevolg 1.

<!--
EXIT-TICKET (0:45 tot 0:49). De klas schrijft de antwoorden op een briefje met naam en levert het in bij de deur.
Antwoorden: 1. 6, hoog. (doel 1) 2. Y (6), dan X (3), dan Z (2): eerst Y aanpakken (doel 2). 3. Als het risico laag is, of de maatregel meer kost dan de schade; je kiest het bewust, met een reden, en schrijft het op (doel 3).
Ik sorteer de briefjes na de les op vraag 2 en 3. Bij veel fouten bij vraag 2 begin ik N2.1 met één voorbeeld van een matrix.
-->

---
layout: end
---

# Hoe maak je een risico kleiner?

Volgende les: versleutelen met één sleutel

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op N2.1. Een van de risico's op de lijst van een club is dat iemand meeleest. Versleuteling is een maatregel daarvoor. De volgende les kijkt hoe goed je met één sleutel kunt versleutelen, en wanneer dat misgaat.
-->
