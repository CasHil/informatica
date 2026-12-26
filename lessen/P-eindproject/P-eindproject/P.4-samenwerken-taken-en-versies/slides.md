---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "P.4 Eindproject 4: taken, planning en versiebeheer"
info: Informatica havo/vwo, eindproject P.
layout: cover
---

# Taken, planning en versiebeheer

Drie mensen, één programma. Gaat dat goed?

<!--
Les P.4. Vorige les: een ontwerp maken (P.3). Volgende les: bouwronde 1, de kern (P.5).
Klaarleggen: werkblad P.4 (één per leerling, plus één groepsblad per groep), wisbordjes en stiften, briefjes voor het exit-ticket.
Computers: elke leerling heeft er een. Op elke computer staat vooraf het gekozen gereedschap voor versiebeheer (zie lesplan, Materiaal). Daar zijn ook een naam en e-mailadres voor de commits ingesteld, en `punten_1.py` en `punten_2.py` klaar in de gedeelde map.
De groepen (3 of 4 leerlingen) zijn al ingedeeld en zitten bij elkaar. De docent heeft de eisenlijst van elke groep uit P.2 en de functiekaarten uit P.3 bij de hand.
Opbouw van de les: tien minuten klassikaal, dan alleen oefenen, met twee korte klassikale momenten vlak voor het onderdeel waar ze over gaan, en tot slot het groepswerk.
-->

---
clicks: 1
---

# Waarom bewaarde je een kopie voor je iets veranderde?

<Keuze :opties="['Het ziet er netjes uit', 'De docent wil het zo', 'Als het misgaat, kun je terug', 'Het programma wordt er sneller van']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit D1.24 en D2.4.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C: een kopie is een vangnet. Wie A, B of D kiest, ziet de kopie als een regel in plaats van een hulpmiddel.
Vervolgvraag, mondeling: "Hoe heette de kopie? En wat gebeurt er als je vijf kopieën hebt?" Ik laat het even hangen: dat is de ontdekking van straks.
Tweede vraag, mondeling, uit D1.23: "Je programma werkte vorige les en nu niet meer. Waar zoek je de fout?" In wat nieuw is sinds de vorige keer dat het werkte. Ik wacht minstens drie seconden, kies de leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen.
-->

---
clicks: 1
---

# Drie mensen slaan op in één bestand. Wat blijft er over?

Sam, Lotte en Daan beginnen met dezelfde versie. Elk past één andere functie aan.

<Keuze :opties="['Alle drie de wijzigingen', 'Alleen die van Daan, de laatste', 'Alleen die van Sam, de eerste', 'Niets: het bestand is leeg']" :goed="1" />

<!--
ONTDEKKEN (0:02 tot 0:03). CONTROLE 1, zonder norm: dit is een voorspelling, geen toets.
Ik vertel de situatie in twee zinnen: ze werken tegelijk, elk op de eigen computer, en slaan na elkaar op in dezelfde gedeelde map. Daan als laatste.
Iedereen schrijft een letter en houdt het bordje omhoog. Ik tel de handen per letter op het bord. Dan pas klik ik.
Goed is B. Wie A kiest, verwacht dat de computer de wijzigingen zelf samenvoegt: dat doet een bestand niet. Op slide 4 kijken we ernaar.
-->

---
clicks: 3
---

# Bij elke keer opslaan verdwijnt het werk van een ander

<Overschrijven />

<!--
ONTDEKKEN (0:03 tot 0:05). Eén klik per opslagmoment.
Stand 0: alle drie dezelfde start. Ik zeg: "Wie slaat eerst op? Sam. Voorspel: wat staat er nu in het bestand?"
Klik 1: Sam. Klik 2: Lotte begon bij de oude versie en slaat het hele bestand op. Sams functie is weg. Klik 3: Daan. Alleen zijn functie is nieuw.
De klas let op welke functies er na elke klik nog in het bestand staan. Na klik 2 legt een willekeurige leerling uit waarom Sams functie weg is, en een tweede leerling zegt het na in eigen woorden.
Ik vraag: "Wie merkt dit?" Niemand: er komt geen melding. Dat is het gemene.
Vraag aan de klas: "Wat zou je afspreken zodat dit niet gebeurt?" Drie voorstellen op het bord, in een halve minuut: ieder zijn eigen bestand, om de beurt, een nieuwe naam bij elke versie. Ik praat het niet uit, want het gaat om de volgende slide.
-->

---

# En kopieën met een nieuwe naam helpen ook niet

`aanwezigheid.py`  `aanwezigheid_nieuw.py`  `aanwezigheid_def.py`  `aanwezigheid_def2_lotte.py`  `aanwezigheid_echt_def.py`

<v-click>

Welke werkt? Wie veranderde wat? Hoe ga je terug?

</v-click>

<!--
ONTDEKKEN (0:05 tot 0:06, samen met slide 6). Een map na drie weken. De klas leest de namen.
Ik vraag: "Welke is de laatste versie die werkt?" Niemand weet het. Klik: de drie vragen die bij zo'n map horen.
Koppel aan de voorstellen van het bord: ieder zijn eigen bestand lost het overschrijven op, maar niet de rommel. Om de beurt werken lost het overschrijven op, maar kost tijd.
"Wat zou een systeem moeten kunnen?" Twee leerlingen antwoorden. Ik noteer: alle versies bewaren, bij elke versie zeggen wat er veranderde, terug kunnen. Meteen door naar slide 6.
-->

---
layout: statement
build: words
---

# Versiebeheer bewaart <Marker>elke versie</Marker> met een bijschrift

<!--
ONTDEKKEN (0:06). De ontdekking krijgt één naam: versiebeheer. Git is het bekendste programma hiervoor.
De woorden commit, boodschap en geschiedenis komen op slide 8, bij het plaatje. Hier alleen: een programma dat elke versie bewaart, met een bijschrift.
Het delen met je groep (ophalen en doorsturen) komt in P.5. Vandaag werkt iedereen op zijn eigen computer.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een werkende versie van je code bewaren
- Een fout uit je code terugdraaien
- Werk verdelen: elke taak één eigenaar

</Stagger>

<!--
DOELEN (0:06 tot 0:07).
Per doel een werkwoord en hoe je het laat zien: drie commits met een goede boodschap, een commit terugdraaien en zeggen dat hij in de geschiedenis blijft, en een taakkaart schrijven.
Waarom dit ertoe doet: je werkt straks met zijn drieën of vieren aan één product, in negen lessen. Zonder afspraken wis je zonder het te merken het werk van een ander uit. Met versies kun je altijd terug, en met een bord weet iedereen wat er van hem wordt verwacht.
Ik zeg erbij hoe de les loopt: eerst vastleggen en zelf oefenen, dan terugdraaien en weer oefenen, dan het bord met de groep.
-->

---
clicks: 3
---

# Een versie vastleggen: commit

<Geschiedenis :vanaf="0" />

<!--
UITLEG stap 1 en VOORDOEN (0:07 tot 0:09, twee minuten). Eén nieuw idee: een commit. Een versie vastleggen heet een commit, het bijschrift de boodschap, de lijst rechts de geschiedenis.
Stand 0: "Mijn programma werkt: het totaal van drie punten is 10. Dit wil ik bewaren. Ik denk eerst: wat werkt er nu? Dat wordt mijn boodschap."
Klik 1: "Ik leg het vast. Boodschap: Totaal van een lijst punten werkt. Niet 'update', want over een week weet ik dan niets meer."
Klik 2: "Nu bouw ik gemiddelde erbij. De gele regels zijn nieuw. Het werkt, maar het staat alleen op mijn computer, nog niet in de geschiedenis."
Klik 3: "Weer vastleggen: Gemiddelde toegevoegd. Nu kan ik altijd terug naar een van beide. Mijn regel: leg vast als iets werkt, niet als iets half af is."
Ik laat het echte gereedschap op slide 10 zien, terwijl de klas begint.
-->

---
clicks: 1
---

# Welke boodschap helpt je over een week?

<Keuze :opties="['update', 'fix', 'def2', 'Percentage per speler toont 80 bij 8 van 10']" :goed="3" />

<!--
CONTROLE 2 (0:09 tot 0:10). Wisbordjes, tegelijk omhoog.
Goed is D: de boodschap zegt wat er nu werkt of wat er veranderd is, zodat iemand anders (of jij zelf) hem kan lezen zonder de code te openen.
Wie A of B kiest, schrijft wat er gebeurde, niet wat het opleverde. Wie C kiest, gebruikt het oude kopienamen-systeem opnieuw.
Vervolgvraag: "Wie leest deze boodschap later?" Je groepsgenoten, en jijzelf over een week.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 8, klik 1 en 3, en laat ik twee leerlingen een betere boodschap bedenken. Pas daarna ga ik naar slide 10.
-->

---

# Doe deel A, stap 1 tot en met 4

| | Met knoppen | In de terminal |
| --- | --- | --- |
| Starten | Repository maken | `git init` |
| Vastleggen | Boodschap, Commit | `git add .`, `git commit -m "..."` |
| Geschiedenis | Tabblad | `git log --oneline` |
| Terugdraaien | Terugdraaien | `git revert --no-edit <id>` |

<Timer :minuten="8" />

<!--
OEFENEN, deel A, stap 1 tot en met 4 (0:10 tot 0:18, alleen op de eigen computer). Werkblad deel A.
Ik laat in de eerste minuut één keer zien hoe het gekozen gereedschap eruitziet: waar je de boodschap typt en waar de geschiedenis staat. De woorden zijn hetzelfde, maar de knoppen verschillen per programma. Bij het eerste vastleggen gebeurt "toevoegen" met knoppen vanzelf. In de terminal typ je eerst git add .
Tijd: opstarten telt mee. Wie het gereedschap kent, helpt zijn buur. Wie na stap 4 klaar is, leest stap 5. Vwo die klaar is, doet nu de extra opdracht bij deel A (een oude versie bekijken).
Om 0:15 help ik eerst wie nog geen eerste commit heeft. Afteken-punt 1 komt pas na stap 6.
De drie commits van stap 2 tot en met 4 zijn de voorbereiding op slide 11: het programma geeft dan 13.
Let op: de exacte knopnamen verschillen per versie en taal. Ik controleer ze vooraf op de computers van de klas.
-->

---
clicks: 3
---

# Het ging mis. Welke versie was het?

<Geschiedenis :vanaf="3" />

<!--
UITLEG stap 2 en VOORDOEN (0:18 tot 0:20, twee minuten). Alle leerlingen hebben nu zelf een bonuspunt-commit en zien 13. Eén nieuw idee: terugkijken en terugdraaien.
Stand 3: "Twee versies, alles werkt. Ik wil een bonuspunt per cijfer en pas één regel aan."
Klik 1: "Ik leg vast zonder eerst uit te voeren. Nu voer ik uit: 13. Dat moet 10 zijn. Het was al goed, dus de fout zit in wat nieuw is. Dat is het zoekgebied uit D1.23."
Klik 2: "Ik klik de laatste versie aan en zie wat veranderde. Eén regel: een plus één erbij."
Klik 3: "Ik draai deze versie terug. Er komt een nieuwe versie bij die de vorige ongedaan maakt. De oude versies staan er nog. Uitvoer: weer 10. Terugdraaien wist niets. De geschiedenis wordt alleen langer."
-->

---
clicks: 1
---

# Commit drie maakt alles kapot. Wat doe je?

<Keuze :opties="['Alles weggooien en opnieuw beginnen', 'Commit drie terugdraaien', 'De oude bestanden uit je hoofd overtypen', 'Wachten tot iemand anders het oplost']" :goed="1" />

<!--
CONTROLE 3 (0:20 tot 0:21). Wisbordjes, tegelijk omhoog.
Goed is B. Wie A kiest, wil de geschiedenis weggooien terwijl alle eerdere versies goed waren. Wie C kiest, heeft het systeem niet nodig gehad. Wie D kiest, geeft de verantwoordelijkheid weg.
Vervolgvraag: "Blijft commit drie in de lijst staan?" Ja, alles blijft staan. Dat is het idee.
Vraag: "Er is ook al een vierde commit. Is die straks weg?" Nee: terugdraaien haalt alleen weg wat in commit drie veranderde.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 11, klik 3, en doet één leerling stap 5 voor op het scherm. Pas daarna ga ik verder.
-->

---

# Stap 5 en 6: draai de fout terug

1. Zoek de commit met het bonuspunt
2. Welke regel veranderde?
3. Draai die commit terug en voer uit
4. Een groepsgenoot tekent af

<Timer :minuten="5" />

<!--
OEFENEN, deel A, stap 5 en 6 (0:21 tot 0:26, alleen). Werkblad deel A.
Afteken-punt 1: een groepsgenoot kijkt naar de geschiedenis: vier regels, waarvan één die de vorige terugdraait, en `punten.py` geeft weer 10.
Vwo-leerlingen die klaar zijn, doen de extra opdracht (een oude versie bekijken). Havo-leerlingen die klaar zijn, doen vraag c en d van het werkblad.
Een zwakke boodschap (`update`) bespreek ik bij het aftekenen. Opnieuw beginnen hoeft niet: de leerling schrijft de volgende boodschap goed.
Om 0:24 help ik eerst wie stap 5 nog niet heeft. Wat niet af is, is huiswerk (ongeveer acht minuten).
-->

---
clicks: 4
---

# Van lijst met eisen naar een takenbord

<Takenbord />

<!--
UITLEG stap 3 en VOORDOEN (0:26 tot 0:28, twee minuten). Eén nieuw idee: een taak heeft één eigenaar en zegt wanneer hij klaar is. De eisen zijn die van een voorbeeldproduct, een aanwezigheidslijst voor een trainer. Jullie doen hetzelfde met jullie eigen eisen uit P.2.
Stand 0: "Dit zijn de eisen. Een lijst is nog geen plan: wie doet wat, en wanneer?"
Klik 1: "Eerst de moet-eisen, dan de zou-moeten-eisen. Kan-eisen alleen als er tijd over is. Ronde 1 is M1: dat is wat de gebruiker het meest wil."
Klik 2: "M1 is te groot voor één persoon. Ik knip hem in taken, één per functiekaart uit P.3, plus één voor de test."
Klik 3: "Elke taak heeft één eigenaar. Niet 'iedereen', want dan doet niemand het. En een 'klaar als' dat ik kan controleren zonder dat de eigenaar erbij is: 8 van 10 geeft 80."
Klik 4: "Het bord klopt. Yara is klaar, Lotte bezig, Sam en Daan moeten nog beginnen. Hiermee is het probleem van het begin nog niet opgelost: het bord laat zien wie waaraan werkt, maar het voorkomt overschrijven niet. Daarvoor heb je versiebeheer nodig."
-->

---
clicks: 1
---

# Welke taakkaart is goed?

<Keuze :opties="['Menu bouwen. Eigenaar: iedereen', 'Alles testen. Eigenaar: Daan. Klaar als: het werkt', 'percentage(speler). Eigenaar: Lotte. Klaar als: 8 van 10 geeft 80', 'Mooi maken. Eigenaar: Yara. Klaar als: mooi']" :goed="2" />

<!--
CONTROLE 4 (0:28 tot 0:29). Wisbordjes, tegelijk omhoog.
Goed is C: één taak, één eigenaar, een klaar-als dat een ander kan controleren.
Wie A kiest, vindt "iedereen" een eigenaar: dan voelt niemand zich verantwoordelijk. Wie B kiest, ziet "het werkt" als controleerbaar: de vraag is voor wie, en bij welke invoer. Wie D kiest, laat "mooi" door de eigenaar beoordelen.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 14, klik 3.
Hierna volgt het groepswerk, in drie onderdelen achter elkaar.
-->

---

# Nu met je groep: afspraken, bord, planning

- Deel B, C en D, in de groep
- Eerste twee minuten: geen hulp
- Vast? Eerst je groep, dan ik
- Klaar? Doe de extra onderaan

Thuis: bord, deel A en logboek. Vwo ook: extra bij A en deel E.

<Timer :minuten="17" />

<!--
OEFENEN, de groep (0:29 tot 0:46). Werkblad deel B, C en D, in deze volgorde.
Deel B (0:29 tot 0:34, vijf minuten): rolkaart en vier werkafspraken. Ik kap de discussie niet af, maar bewaak de tijd.
Deel C (0:34 tot 0:41, zeven minuten): het bord voor ronde 1 en 2 uit de eigen eisenlijst (P.2) en de functiekaarten (P.3). Afteken-punt 2 om 0:41: ik kijk naar het bord en vraag één leerling: "Waar zie ik dat Lotte klaar is?"
Deel D (0:41 tot 0:46, vijf minuten): de groep begint met de planning van P.5 tot en met P.11. Het bord voor ronde 3 en 4 is huiswerk.
Ik zeg de zes punten: wat (deel B, C en D), hoe (in de groep, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de groep, dan ik), het werk (ik teken af en lees het bord aan het begin van P.5; wat niet af is, is huiswerk) en klaar (de extra opdracht onderaan het werkblad).
Ik loop eerst langs groepen die bij controle 4 twijfelden en vraag "Hoe weet iemand anders dat deze taak klaar is?". Loopt een leerling vast op het gereedschap, dan helpt eerst een groepsgenoot, daarna ik.
-->

---

# Wat neem je mee uit deze les?

1. Schrijf een boodschap voor je commit van `percentage()`
2. Commit 7 maakt alles kapot. Wat doe je, en blijft commit 7 in de geschiedenis?
3. Schrijf een taakkaart voor eis M1 van jouw project
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Iedereen werkt alleen, op een briefje met naam, en levert het in bij de deur.
1) Een boodschap die zegt wat er nu werkt, bijvoorbeeld "Percentage per speler geeft 80 bij 8 van 10". Fout: "update", "fix", "klaar".
2) Terugdraaien, de geschiedenis blijft staan, er komt een commit bij. Fout: weggooien, overtypen.
3) Eén taak, één eigenaar met naam, en een klaar-als dat een ander kan controleren.
4) Dat sorteer ik na de les.
Per vraag het doel: vraag 1 doel 1, vraag 2 doel 2, vraag 3 doel 3. Na de les noteer ik per vraag het percentage goed en fout (zie het lesplan).
Huiswerk: het bord voor ronde 3 en 4 en de planning afmaken (ongeveer tien minuten), wat niet af is van deel A, en een logboekregel (twee minuten). Vwo: ook de extra opdracht bij deel A en deel E.
-->

---
layout: end
---

# Volgende les bouw je de kern

Je maakt het eerste werkende stuk en deelt je versies

<!--
AFSLUITING (0:50). Vooruitblik op P.5. In P.5 bouwen we de kern en zetten we het delen van de versies binnen de groep op. Neem je werkblad en je takenbord mee.
-->
