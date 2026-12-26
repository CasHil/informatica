---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "N2.2 Versleutelen met twee sleutels"
info: Informatica havo/vwo, keuzethema N Security, subdomein N2 Maatregelen.
layout: cover
---

# Versleutelen met twee sleutels

Iedereen wil geheime berichten sturen. Hoeveel sleutels kost dat?

<!--
Les N2.2. Vorige les: N2.1 (één sleutel). Volgende les: N2.3 (bewijzen wie je bent).
Ik leg klaar: per leerling een wisbordje, een stift, het werkblad N2.2 en een briefje voor het exit-ticket.
Het werkblad deel ik pas uit op slide 9. Eerder verklapt het de ontdekking.
-->

---
clicks: 1
---

# Open slot en sleutel van Sam: welke zin klopt?

<Keuze :opties="['Het open slot geeft hij alleen aan vrienden', 'Het open slot geeft hij aan iedereen, de sleutel houdt hij', 'De sleutel stuurt hij mee met het bericht', 'Slot en sleutel houdt hij allebei geheim']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1. Ophalen uit E2.2: het hangslot. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Het slot is voor iedereen, de sleutel voor Sam.
Wie A kiest, denkt dat het slot geheim moet blijven: ik laat zien dat een open slot alleen kan afsluiten (E2.2, slide 12). Wie C kiest, zet de sleutel en het slot op één hoop. Wie D kiest, ziet niet dat een geheim slot niets oplost, want Noor moet het kunnen gebruiken.
Heeft minder dan 80% het goed, dan teken ik het hangslot kort op het bord voordat ik verderga.
Tweede ophaalvraag, mondeling, uit B1.3 (een eerdere unit): "Hoeveel vergelijkingen heeft binair zoeken hoogstens bij 1000 getallen?" (10). Ik kies de leerling met een naamstokje en wacht minstens drie seconden. Dat heb ik straks nodig bij de valdeur.
Overgang: "Vorige les eindigde met de vraag: hoe krijgt de ander de sleutel? Het hangslot uit E2.2 was het antwoord. Een slot en een sleutel per persoon. Waarom is dat zo handig? Dat gaan we uitrekenen."
-->

---
layout: statement
build: lines
clicks: 1
---

# Zes vrienden sturen elkaar geheime berichten

Elk tweetal krijgt een eigen gedeelde sleutel. Hoeveel sleutels? Schrijf je gok op.

<!--
ONTDEKKEN (0:03 tot 0:05). De klas voorspelt vóór ik klik. Een gedeelde sleutel is de ene sleutel van N2.1: wie hem heeft, kan versleutelen en ontsleutelen.
Zes namen op het bord: Sam, Noor, Daan, Yara, Lotte, Bram. Elk tweetal heeft een eigen sleutel nodig, anders kan een derde meelezen.
Iedereen schrijft een gok op het wisbordje. Ik laat een paar gokken zien (meestal 6, 12 of 36). Dan in tweetallen: teken zes punten en alle lijnen tussen de punten. Elke lijn is één sleutel. Tel de lijnen.
Ik zeg nog niets over een formule.
-->

---
clicks: 6
---

# Hoeveel sleutels hebben deze mensen nodig?

<SleutelNet />

<!--
ONTDEKKEN (0:05 tot 0:09). Ik bedien de slide samen met de klas: eerst voorspellen, dan klik ik.
Klik 0: drie mensen, drie sleutels. Klik 1: vier mensen. Ik vraag: "Wat denk je, zes of zeven?" Dan klik ik: zes.
Klik 2: vijf mensen, tien. Klik 3: zes mensen: "Dit is jullie tekening. Wie had 15?" Klik 4: tien mensen, 45 sleutels.
Voordat ik klik 5 laat zien, vraag ik: "Stel dat iedereen één eigen slot met sleutel heeft, en het open slot ligt in een openbaar boek. Hoeveel is dat voor tien mensen?" Klik 5: tien paren, geen lijnen.
Klik 6: duizend mensen: 499 500 gedeelde sleutels tegen duizend sleutelparen.
De klas let op het aantal lijnen tegenover het aantal mensen; een leerling verklaart waarom de lijnen veel sneller groeien.
Daarbij zeg ik hardop: "Elke gedeelde sleutel moest eerst veilig worden afgesproken. 499 500 keer."
-->

---
layout: statement
build: words
---

# Een <Marker>sleutelpaar</Marker> per persoon: het aantal groeit mee

<!--
ONTDEKKEN (0:09 tot 0:10). De ontdekking in één zin, net gezien. Gedeelde sleutels groeien veel sneller dan het aantal mensen. Een sleutelpaar per persoon groeit gewoon mee.
Dat is de reden dat het sleutelpaar van E2.2 bestaat. Een leerling zegt het in eigen woorden.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitrekenen hoeveel sleutels mensen nodig hebben
- Uitleggen waarom een slot openbaar mag zijn
- Een keuze verantwoorden met reden en grens

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na het raadspel: de klas heeft de eerste ontdekking zelf gedaan.
Per doel staat het werkwoord en het criterium op de slide.
Waarom dit ertoe doet: wie een systeem beveiligt, moet kiezen en die keuze kunnen verdedigen. Dit is de eerste keuze van het thema Maatregelen (N2): welke sleutels gebruik je, en waarom.
-->

---
clicks: 4
---

# Elk tweetal telt één keer

Bij 6 mensen praat iedereen met 5 anderen. Zo tel je elk tweetal dubbel.

<Voorspel :rijen="[
  { code: '4 mensen', uit: '6', bij: '4 × 3 : 2' },
  { code: '6 mensen', uit: '15', bij: '6 × 5 : 2' },
  { code: '30 mensen', uit: '435', bij: '30 × 29 : 2' },
  { code: '1000 mensen', uit: '499 500', bij: '1000 × 999 : 2' },
]" :breed="220" />

<!--
UITLEG stap 1 (0:11 tot 0:14). Eén nieuw idee: het aantal gedeelde sleutels is n × (n − 1) : 2. Eerst laat ik de klas voorspellen, dan klik ik. Bij elke rij zeg ik de som hardop.
"Zes mensen. Iedereen heeft vijf gesprekspartners: zes keer vijf is dertig. Maar het tweetal Sam en Noor zit er twee keer in, één keer als Sam naar Noor en één keer als Noor naar Sam. Dus delen door twee: vijftien."
Bij 30 mensen: 30 × 29 = 870, gedeeld door twee is 435. Bij 1000: 999 000 : 2 = 499 500.
Het sleutelpaar heeft dit probleem niet: n mensen, n paren.
Wat er niet bij komt: de formule met letters is voor vwo (opdracht 2d en 2e). Havo rekent met getallen.
-->

---
clicks: 1
---

# 100 mensen, een sleutel per tweetal. Hoeveel sleutels?

<Keuze :opties="['100', '200', '4950', '10 000']" :goed="2" />

<!--
CONTROLE 2 (0:14 tot 0:15). Doel 1. De bordjes gaan tegelijk omhoog.
Goed: C. 100 × 99 = 9900, gedeeld door twee is 4950.
Wie A kiest, telt de mensen, niet de tweetallen. Wie B kiest, denkt aan een sleutelpaar per persoon (twee sleutels). Wie D kiest, rekent 100 × 100 en vergeet dat je niet met jezelf praat en dat elk tweetal twee keer telt.
CONTROLE 2b en 2c, doel 1, mondeling op het wisbordje: "Is een open slot met een eigen sleutel een gedeelde sleutel? Ja of nee." Goed: nee, een gedeelde sleutel hebben twee mensen allebei. En: "Zijn twee gedeelde sleutels samen een sleutelpaar? Ja of nee." Goed: nee, een sleutelpaar hoort bij één persoon.
Heeft minder dan 80% het goed, dan tel ik de lijnen in de rij van 6 mensen nog een keer op het bord.
-->

---

# Wedstrijd: wie is als eerste klaar?

- Pak opdracht 3: 40 namen met kluisnummers.
- A zoekt het nummer bij een naam.
- B zoekt de naam bij een nummer.
- Klaar? Steek je hand op.

<Timer :minuten="3" />

<!--
UITLEG stap 2 (0:15 tot 0:18). Doel 2. Eén nieuw idee volgt: heen makkelijk, terug veel werk. De klas ontdekt het eerst zelf. Nu deel ik het werkblad uit, met de lijst (opdracht 3, 40 namen met een kluisnummer, gesorteerd op naam).
Ronde 1: A zoekt het kluisnummer van Mees (318), B zoekt de naam bij nummer 258 (Yara). Ronde 2, na het wisselen: B zoekt het nummer van Pien (304), A zoekt de naam bij nummer 393 (Wout). Ik zeg: "Steek je hand op als je klaar bent." Ik schrijf de tijden niet op, maar kijk wie als eerste klaar is.
Ik verwacht dat de naam opzoeken snel gaat (halveren, B1.3) en het nummer terugzoeken langzaam (alles doorlopen, B1.2). Ik tel hardop mee hoeveel regels ze doorliepen.
Ik vraag: "Waarom is de ene kant makkelijk en de andere moeilijk? Hoe zou je de andere kant ook snel kunnen krijgen?" (Een tweede lijst, op nummer gesorteerd.) Dat antwoord laat ik nog even staan.
De klas let op wie bij elke kant als eerste klaar is; een leerling verklaart het verschil na de wedstrijd.
-->

---
clicks: 5
---

# Heen is makkelijk, terug is veel werk

<Valdeur />

<!--
UITLEG stap 2 (0:18 tot 0:21). Eén klik per stap. Eerst laat ik de klas voorspellen: "Hoeveel stappen hoogstens bij 40 namen? En bij een miljoen?"
Klik 1: "Naam naar nummer: de lijst staat op naam, dus ik halveer. Bij 40 namen hoogstens 6 stappen." (B1.3: 6 = ⌊log₂ 40⌋ + 1.)
Klik 2: "Nummer naar naam: de lijst staat niet op nummer. Ik moet alles doorlopen, hoogstens 40."
Klik 3: "Bij een miljoen namen: 20 stappen tegenover een miljoen. Dat verschil groeit steeds sneller."
Klik 4: "Maar wie ook een tweede lijst heeft, op nummer gesorteerd, zoekt de andere kant ook in 20 stappen. Dat is de valdeur: een geheim waarmee je terug kunt. In dit beeld heeft alleen de eigenaar die lijst."
Klik 5: "Eerlijk gezegd: een echt slot gebruikt geen boek maar een som. Welke som, laat N2.6 zien (alleen vwo). Zegt een leerling dat iedereen die tweede lijst zelf kan maken, dan zeg ik: bij 40 namen wel, bij een boek zo groot als een echt slot niet (opdracht 6e, extra). Het idee blijft hetzelfde: heen makkelijk, terug heel moeilijk, behalve met het geheim."
De klas let op het aantal stappen aan beide kanten; een leerling verklaart waarom de ene kant makkelijker is.
Bij 8 miljard namen (mensen op aarde): 33 stappen halveren tegenover 8 miljard doorlopen. Alleen als er tijd is.
-->

---
clicks: 1
---

# Waarom kan een slot openbaar zijn?

<Keuze :opties="['Heen is makkelijk, terug heel moeilijk, behalve met een geheim', 'Het slot is zo ingewikkeld dat niemand het snapt', 'De meeluisteraar ziet het slot nooit', 'Een openbaar slot is niet veilig']" :goed="0" />

<!--
CONTROLE 3 (0:21 tot 0:23). Doel 2. De bordjes gaan tegelijk omhoog.
Goed: A. Het slot is zoals de lijst: heen makkelijk, terug zonder het geheim heel veel werk.
Wie B kiest, denkt dat ingewikkeld veilig is: bij Caesar (E2.2) bleek dat 25 sleutels niet genoeg waren. Veilig is het pas als een aanvaller geen slimmere weg heeft dan heel veel stappen zetten. Wie C kiest, vergeet dat de meeluisteraar het slot wel ziet; dat is juist de afspraak. Wie D kiest, ziet niet dat de afspraak niet geheim hoeft te zijn.
CONTROLE 3b, doel 2, mondeling op het wisbordje: "Een bewerking is heen én terug even lastig. Is dat een valdeur? Ja of nee." Goed: nee, bij een valdeur is heen makkelijk en terug heel moeilijk, behalve met het geheim.
Heeft minder dan 80% het goed, dan laat ik slide 10 nog eens zien, klik 3 en klik 4 naast elkaar.
-->

---
clicks: 3
---

# Een sleutelpaar is traag. Wat nu?

<Hybride />

<!--
UITLEG stap 3 (0:23 tot 0:26). Eén nieuw idee: hybride. Eerst laat ik de klas voorspellen: "Een bestand van 1000 stukjes. Een sleutelpaar rekent honderd keer zoveel per stukje als een gedeelde sleutel. Wat kies je?"
Klik 1: "Alles met het sleutelpaar: 100 000 eenheden. Veilig, maar traag."
Klik 2: "Alles met een gedeelde sleutel: 1000. Snel, maar met een vreemde kun je die sleutel niet afspreken."
Klik 3: "Samen: één stap met het sleutelpaar om een sleutel af te spreken, daarna de gedeelde sleutel voor de rest. 1100. Dit is het kistje uit E2.2, nu met de reden. HTTPS deed het vroeger precies zo; tegenwoordig spreekt het de sleutel op een andere manier af."
Ik zeg eerlijk dat de verhouding 100 een voorbeeld is; in de praktijk is een sleutelpaar ordes van grootte trager (lesplan, Materiaal).
De klas let op de drie totalen (100 000, 1000 en 1100); een leerling verklaart waarom samen het zuinigst is.
Dat is de naam hybride: een gedeelde sleutel (symmetrisch) voor de gegevens, een sleutelpaar (asymmetrisch) voor het afspreken. Meer namen niet.
-->

---
clicks: 1
---

# Groot bestand naar een server die je niet kent

<Keuze :opties="['Alleen een sleutelpaar', 'Alleen een gedeelde sleutel', 'Niets, het is al veilig', 'Eerst een sleutelpaar, dan een gedeelde sleutel']" :goed="3" />

<!--
CONTROLE 4 (0:26 tot 0:28). Doel 3. De bordjes gaan tegelijk omhoog.
Goed: D, hybride. Je kent de server niet (afspreken kan niet) en het bestand is groot (traag).
Wie A kiest, let niet op de hoeveelheid. Wie B kiest, vergeet dat je met een vreemde niets kunt afspreken. Wie C kiest, vergeet de meeluisteraar van E2.1.
CONTROLE 4b, doel 3, mondeling op het wisbordje: "Je stuurt alles met alleen een sleutelpaar. Is dat hybride? Ja of nee." Goed: nee, hybride is eerst een sleutelpaar om een sleutel af te spreken en daarna een gedeelde sleutel.
Heeft minder dan 80% het goed, dan laat ik slide 12 zien, klik 1 en klik 2 naast elkaar, en zegt de klas het probleem van elke rij.
-->

---
clicks: 4
---

# Ik kies en leg uit: een buurtapp

Vijftig buren willen korte berichten versleutelen.

<div v-click class="les-stap">

**1. Hoeveel mensen?** 50 × 49 : 2 = 1225 gedeelde sleutels. Te veel.

</div>

<div v-click class="les-stap">

**2. Kennen ze elkaar?** Niet allemaal. Een sleutel afspreken is lastig.

</div>

<div v-click class="les-stap">

**3. Hoeveel gegevens?** Korte berichten. Een sleutelpaar is traag, maar dat maakt hier niet uit.

</div>

<div v-click class="les-stap">

**4. Keuze en grens.** Sleutelpaar: 50 paren. Is het open slot echt van die buur?

</div>

<style>
.les-stap { margin: 0 0 8px; font-size: 24px; }
.les-stap p { margin: 2px 0; }
</style>

<!--
VOORDOEN (0:28 tot 0:31). Eén klik per denkstap. Ik stel steeds dezelfde vier vragen en zeg ze hardop.
Klik 1: "Eerst: hoeveel mensen? Vijftig. Een gedeelde sleutel per tweetal is 50 keer 49, gedeeld door twee: 1225 sleutels. Dat spreekt niemand allemaal af."
Klik 2: "Kennen ze elkaar? Niet allemaal. Dan kun je geen sleutel in de pauze afspreken."
Klik 3: "Hoeveel gegevens? Korte berichten. Het sleutelpaar is traag, maar voor een kort bericht merk je dat niet."
Klik 4: "Keuze: een sleutelpaar per buur, dus 50 paren. En de grens, want elke keuze heeft er een: hoe weet ik dat het open slot echt van die buur is? Dat lossen we de volgende les op."
Ik zeg erbij: "Aantal mensen, kennen ze elkaar, hoeveel gegevens, en wat is de grens. Die vier vragen gebruiken jullie nu zelf."
-->

---
clicks: 1
---

# Wij kiezen: twee vriendinnen delen foto's

Ze zien elkaar elke dag en delen één map. Overleg met je buur: welke sleutel past?

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Een gedeelde sleutel: één sleutel, in de pauze afgesproken. Een sleutelpaar is hier niet nodig.

</div>

<!--
BEGELEIDE INOEFENING, wij doen (0:31 tot 0:33). Ik heb de vier vragen net voorgedaan (slide 14). Nu zegt de klas ze mee, ik schrijf.
Eerst in tweetallen een halve minuut, dan klik ik. De klas noemt: twee mensen (één sleutel), ze kennen elkaar (afspreken kan), foto's zijn veel gegevens (snel is fijn). Dus een gedeelde sleutel. Grens: de sleutel moet veilig bewaard worden en niet op een briefje op de map liggen.
Elke keuze heeft een grens: ik zeg die hardop.
-->

---
clicks: 1
---

# Jij kiest: een school met 660 mensen

Iedereen mag iedereen een bericht sturen. Schrijf op je wisbordje: keuze, reden en getal.

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Sleutelparen: 660 in plaats van 217 470 gedeelde sleutels.

</div>

<!--
BEGELEIDE INOEFENING, jij doet, CONTROLE 5 (0:33 tot 0:36). Schrijf-en-toon: iedereen schrijft keuze en reden met een getal op het wisbordje, op mijn teken tegelijk omhoog. Doel 1 en 3.
Goed: sleutelpaar (hybride mag, bij grote bestanden), met 660 sleutelparen tegenover 660 × 659 : 2 = 217 470 gedeelde sleutels. Een reden met een getal, of "ze kennen elkaar niet allemaal".
Wie "gedeelde sleutel" schrijft, zonder het aantal te noemen, rekent het niet uit: dan reken ik samen met de klas 660 × 659 uit. Wie alleen "sleutelpaar" schrijft zonder reden, krijgt de vraag "waarom niet gedeeld?".
Heeft minder dan 80% het goed, dan doe ik samen met de klas nog een scenario, bijvoorbeeld een klas van 30 (435 gedeelde sleutels). Pas daarna gaat de klas zelfstandig werken.
-->

---

# Nu jij, op het werkblad

- Havo doet 2a, 2b, 3b, 3c, 4a.
- Vwo doet 2a, 2c-2e, 3b, 3c, 4a.
- De eerste twee minuten werk je alleen.
- Vast? Hint, dan buur, dan ik.

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Thuis: 3d, 3e, 4b, 5; havo ook 2c.<br>Klaar? Havo: 4b. Vwo: 6.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 4 en 5 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (de hints onderaan het werkblad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (havo 4b, vwo opdracht 6).
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 2a. Heeft de klas het als geheel niet begrepen, dan doe ik eerst nog een scenario samen en werkt de klas korter zelfstandig.
De eerste minuut gaat op aan opstarten (werkblad en rekenmachine pakken). Havo: 2a en 2b (3 minuten), 3b en 3c (3 minuten), 4a (3 minuten). Vwo: 2a en 2c (2 minuten), 2d en 2e (2 minuten), 3b en 3c (2 minuten), 4a (3 minuten), alleen situatie i en iii.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Wat is je volgende stap?" of "Hoe controleer je dat?". Geen computer nodig in de les.
-->

---

# Wat neem je mee uit deze les?

1. Twintig mensen: hoeveel sleutels, hoeveel paren?
2. Waarom mag een slot openbaar zijn?
3. Groot bestand, met je zus aan tafel: welke keuze?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:49). De klas schrijft de antwoorden op een briefje met naam en levert het in bij de deur.
1. Doel 1: 20 × 19 : 2 = 190 gedeelde sleutels, tegenover 20 sleutelparen.
2. Doel 2: heen is makkelijk, terug heel moeilijk, behalve met het geheim (de valdeur).
3. Doel 3: een gedeelde sleutel: het zijn twee mensen die aan tafel een sleutel kunnen afspreken, en die rekent snel bij een groot bestand. Grens: de sleutel moet geheim blijven.
Na de les noteer ik per antwoord het percentage: vraag 1 goed … %, vraag 2 goed … %, vraag 3 gedeelde sleutel … %, hybride … %, anders … %. Heeft minder dan 80% vraag 3 goed, dan begin ik de volgende les met één minuut de vier vragen op een nieuwe situatie.
-->

---
layout: end
---

# Is het slot echt van Sam?

Volgende les: bewijzen wie je bent

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op N2.3. Een sleutelpaar lost het aantal sleutels op, maar Noor krijgt een open slot "van Sam". Hoe weet ze dat het echt van Sam is? Iemand anders kan zijn eigen slot onder Sams naam sturen.
-->
