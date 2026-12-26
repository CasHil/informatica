---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.24 Eigen programma 3: uitbreiden en opknappen"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Eigen programma&nbsp;3: uitbreiden en opknappen

Je kern werkt. Wat kan jouw programma nog meer?

<!--
VOORAF. Les D1.24, de derde van vier practicumlessen. Vorige les: de kern bouwen en testen (D1.23). Volgende les: afronden, presenteren en terugkijken (D1.25).
Klaarleggen: werkblad D1.24 (één per leerling), wisbordjes en stiften, briefjes voor het exit-ticket, mijn lijst voor de regelvragen, de koppeling van de tweetallen voor de testronde.
Eén computer met Python per tweetal. De leerlingen hebben hun werkbladen van D1.22 en D1.23 bij zich.
-->

---
clicks: 1
---

# Je knapt je programma op. Wat blijft gelijk?

<Keuze :opties="['De namen', 'Het aantal regels', 'Het commentaar', 'De uitvoer']" :goed="3" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.20.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is D: opknappen verandert hoe de code eruitziet, niet wat het programma doet. Vraag 5 van de vijf vragen.
Wie A of C kiest, noemt wat je bij het opknappen juist verandert. Wie B kiest, denkt dat opknappen betekent: korter maken. Het programma mag langer worden.
Vervolgvraag: "Hoe weet je dat de uitvoer gelijk is gebleven?" Na elke verandering uitvoeren.
Ophaalvraag uit een eerdere unit (S.2), mondeling: "In S.2 was je robot voor je buur en voerde je zijn stappenplan letterlijk uit. Wat zag jij wat de maker zelf niet zag?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Brug: "Bij een uitbreiding wil je dat er iets bij komt, en dat de rest hetzelfde blijft. Kijk of dat lukt."
-->

---
clicks: 3
---

# De uitbreiding werkt. Welke tests doe je nog?

<Testbord />

<!--
ONTDEKKEN (0:03 tot 0:06). CONTROLE 1, zonder norm. De klas voorspelt met nummers op het wisbordje en let bij klik 1 op welke test van kleur verandert; een leerling verklaart waarom noor goed gaat en Noor fout. Mijn kern: vier tests, alle vier goed in les 2. Mijn eerste uitbreiding: hoofdletters maken niet uit. Ik heb één regel veranderd in tel_spullen. Test 5 is nieuw en goed.
"Ik wil door. Welke tests voer ik nu nog uit? Schrijf de nummers op, of schrijf: geen." Alleen, één minuut. Bordjes omhoog. Dan pas klikken.
Klik 1: alle vijf opnieuw. Test 2 is fout: Noor geeft nu 0. "Die was goed. Ik heb hem stukgemaakt."
Voor klik 2: "Waarom gaat noor goed en Noor fout?" Een leerling legt uit. Klik 2: links altijd kleine letters, rechts wat de gebruiker typte.
Klik 3: beide kanten in kleine letters. En weer alle vijf.
Wie "geen" of alleen 5 schreef, denkt dat wat getest is, goed blijft. Daar draait de les om.
Wie 2, 3 en 5 schreef, redeneerde goed over wat de verandering raakt. Bij een groter programma kun je dat niet altijd overzien.
-->

---
layout: statement
---

# Iets nieuws kan iets ouds breken

Daarom na elke uitbreiding alle tests opnieuw.

<!--
ONTDEKKEN, de les (0:06 tot 0:07). Een leerling zegt eerst in eigen woorden wat er gebeurde.
Test 2 was niet slecht getest. Hij was goed, tot ik iets veranderde. Een test is alleen iets waard voor het programma zoals het nu is.
Daarom bewaar je je tests op je werkblad: je hebt ze elke keer weer nodig.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een uitbreiding toevoegen in vier stappen
- Je code opknappen, met dezelfde uitvoer
- Een fout melden in drie delen

</Stagger>

<!--
DOELEN (0:07 tot 0:07.30). Per doel zeg ik hoe je het laat zien: de vier stappen op volgorde, één verandering met een controle, en een melding in drie delen. Bij het exit-ticket kom ik erop terug.
Waarom dit ertoe doet: bijna al het werk aan echte programma's is iets veranderen aan wat al werkt. En je eigen programma test je altijd zoals je het bedoeld hebt. Een ander typt wat jij nooit zou typen.
-->

---

# Vandaag: mijlpaal 4

<Route :nu="3" />

<!--
DE ROUTE (0:07.30 tot 0:08). Les 3. Mijlpaal 4: één uitbreiding werkt, en alle tests zijn opnieuw gedaan. Een buurtweetal tekent af. Wie nog geen regelvraag kreeg, krijgt die vandaag of volgende les.
Wie mijlpaal 3 nog niet heeft: maak eerst de kern af en laat een buurtweetal aftekenen.
Halverwege de les test een ander tweetal jullie programma.
-->

---

# Een uitbreiding bouw je in vier stappen

1. Bewaar een kopie van wat werkt
2. Schrijf de eis en de test op
3. Bouw: één uitbreiding tegelijk
4. Doe alle tests opnieuw

<!--
VOORDOEN, hardop denken (0:08 tot 0:11). Uitleg stap 1. Ik vertel hoe ik de uitbreiding van net had moeten bouwen en wijs per stap de regel aan.
1: "Mijn kern werkt en is afgetekend. Dat wil ik nooit meer kwijt. uitleenlijst_les2.py blijft zoals hij is, ik werk verder in uitleenlijst_les3.py. Gaat het mis, dan heb ik iets om in te leveren."
2: "De eis: het programma telt ook goed als ik de naam zonder hoofdletter typ. De test: p, noor, verwacht 2. Nog geen code."
3: "Komt er een functie bij, of verander ik een bestaande? Hier één regel in tel_spullen: dat is mijn zoekgebied. noor blijft noor, Noor wordt ook noor: gelijk. Bij een grote uitbreiding eerst een functiekaart en een voorlopige versie."
4: "Niet alleen de nieuwe test. Alle tests van mijn werkblad. Pas als alles goed is, kruis ik de uitbreiding aan en bewaar ik."
"Vier stappen, en dan opnieuw voor de volgende. Eén uitbreiding tegelijk."
-->

---
clicks: 1
---

# Je begint aan een uitbreiding. Wat doe je eerst?

<Keuze :opties="['Een kopie bewaren van wat werkt', 'De nieuwe code typen', 'Je partner laten testen', 'De namen verbeteren']" :goed="0" />

<!--
CONTROLE 2 (0:11 tot 0:13). Wisbordjes, tegelijk omhoog. De vorige slide is uit beeld.
Goed is A.
Wie B kiest, heeft niets om op terug te vallen als het misgaat. Wie C of D kiest: nuttig, maar niet het eerste. Opknappen en uitbreiden doe je niet door elkaar: bij een fout weet je dan niet waar hij vandaan komt.
Vervolgvraag: "En wat doe je als laatste?" Alle tests opnieuw.
Minder dan 80% goed: vorige slide terug, een leerling zegt bij elke stap waarom.
-->

---

# Bouw je eerste uitbreiding

- Werkblad stap 1 tot en met 4
- Eerste twee minuten: geen hulp
- Vast? Eerst een ander tweetal, dan ik
- Klaar? Volgende uitbreiding, vier stappen

<Timer :minuten="14" />

<!--
PRACTICUM, deel 1 (0:13 tot 0:27). Werkblad stap 1 tot en met 4.
Ik zeg de zes punten: wat (stap 1 tot en met 4), hoe (in het tweetal, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een ander tweetal, dan ik), het werk (een buurtweetal tekent mijlpaal 4 af) en klaar (de volgende uitbreiding in vier stappen). Stap 1 doet iedereen nu meteen: ik wacht tot elk tweetal een bestand met les3 in de naam open heeft.
Wie mijlpaal 3 nog niet heeft, laat eerst een buurtweetal aftekenen. Wie de kern nog niet af heeft, maakt eerst de kern af.
Ik begin met de regelvragen bij de tweetallen die in D1.23 nog geen functie af hadden.
Veel gezien: twee uitbreidingen tegelijk. "Welke test doe je als eerste? Zet de andere terug."
Een KeyError na een nieuwe sleutel in de dictionary: "Hebben je proefgegevens die sleutel ook?"
-->

---
clicks: 1
---

# Welke melding helpt de makers het meest?

<Keuze :opties="['Het werkt niet', 'Leuk programma, goed gedaan!', 'Ik typte noor, verwachtte 2, kreeg 0', 'Er zit een fout in tel_spullen']" :goed="2" />

<!--
UITLEG stap 2 en CONTROLE 3 (0:27 tot 0:29). Handen van het toetsenbord.
Eerst de uitleg, een minuut: "Straks test je het programma van een ander tweetal. Vind je iets wat niet klopt, dan schrijf je drie dingen op: wat je typte, wat je verwachtte, wat er gebeurde. Zo kunnen de makers het nadoen. Je kijkt niet in de code. En je schrijft ook op wat goed werkt."
Dan de vraag. Wisbordjes, tegelijk omhoog.
Goed is C: de drie delen staan erin.
Wie A kiest: de makers weten niet wat er getypt is. Wie B kiest: aardig, maar je kunt er niets mee. Wie D kiest: de tester raadt naar de oorzaak in plaats van te zeggen wat hij zag.
Minder dan 80% goed: bij elke optie de vraag "Kunnen de makers dit nadoen?"
-->

---

# Test het programma van een ander tweetal

1. Probeer elke eis van hun lijst
2. Typ wat zij niet bedoeld hebben
3. Schrijf minstens twee meldingen
4. Lees ze voor aan de makers

<Timer :minuten="5" />

<!--
TESTRONDE (0:29 tot 0:37). Werkblad stap 5. De koppeling staat op het bord: 1 test 2, 2 test 3, de laatste test 1.
Vijf minuten testen: de testers zitten achter de computer van het andere tweetal, met de eisenlijst van de makers (werkblad D1.22, stap 2) ernaast. De makers zijn er niet bij: geen uitleg.
Getest wordt het laatste programma dat werkt. Is de uitbreiding halverwege, dan de kopie van les 2.
Om 0:34: "Eén van jullie blijft zitten en leest de meldingen voor. De ander gaat terug naar het eigen programma en schrijft op wat jullie testers vonden." Drie minuten. Terug op de eigen plek zetten de makers erbij wat ze met elke melding doen.
Ik luister mee. Testers die gaan uitleggen hoe het moet: "Schrijf op wat je typte en wat je zag. De rest is aan hen."
-->

---
clicks: 1
---

# Welke verandering is opknappen?

<Keuze :opties="['Een nieuwe keuze in het menu', 'Een functie een betere naam geven', 'Een fout herstellen', 'Een bestand toevoegen']" :goed="1" />

<!--
CONTROLE 4 (0:37 tot 0:39). Wisbordjes, tegelijk omhoog.
Ging slide 2 goed? Sla deze vraag over en geef de twee minuten aan deel 2.
Goed is B: de uitvoer blijft gelijk.
Wie A of D kiest, noemt een uitbreiding. Wie C kiest: een fout herstellen verandert de uitvoer, en dat hoort ook zo. Bij opknappen blijft alle uitvoer gelijk. Bij uitbreiden of herstellen verandert alleen wat je wilde veranderen.
Vervolgvraag: "Hoe controleer je dat?" Alle tests opnieuw.
Minder dan 80% goed: de vijf vragen van het werkblad hardop, en bij elke optie "Verandert de uitvoer?"
-->

---

# Verwerk de meldingen en knap op

- Werkblad stap 6 en 7
- Eerste twee minuten: geen hulp
- Vast? Eerst een ander tweetal, dan ik
- Klaar? Volgende uitbreiding, vier stappen

Thuis: stap 6, 7 en logboek. Vwo: ook U2.

<Timer :minuten="7" />

<!--
PRACTICUM, deel 2 (0:39 tot 0:46). Werkblad stap 6 en 7.
Ik zeg de zes punten opnieuw: wat (stap 6 en 7), hoe (de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een ander tweetal, dan ik), het werk (een buurtweetal tekent mijlpaal 4 af, de rest is huiswerk) en klaar (de volgende uitbreiding). Eerst de meldingen: herstellen, een uitbreiding van maken, of laten. Dan opknappen: de namen en het commentaar boven de functies. De rest is huiswerk.
Ik ga door met de regelvragen. Is mijlpaal 4 nog niet af, dan tekent een buurtweetal volgende les af.
Opknappen en uitbreiden door elkaar: "Wat verwacht je van de uitvoer na deze verandering: gelijk, of anders?"
Om 0:44: "Bewaar. Stuur het programma naar je partner. Schrijf je logboek."
-->

---

# Schrijf in je eentje op een briefje

1. Zet op volgorde: bouwen, kopie, alle tests, eis en test. Waarom alle tests?
2. Wat knap je op? Hoe controleer je?
3. Eén melding van jou, in drie delen
4. Wat moet nog voor het inleveren?

<!--
EXIT-TICKET (0:46 tot 0:50). Eerst bewaren en doorsturen. Dan op een briefje, alleen, naam erop, inleveren bij de deur.
1) Kopie, eis en test, bouwen, alle tests. Een uitbreiding kan iets breken wat al werkte.
2) Bijvoorbeeld: een naam, een commentaarregel, een constante. Controle: de tests geven nog dezelfde uitkomst.
3) Wat ik deed, wat ik verwachtte, wat er gebeurde.
Na de les noteer ik per antwoord het percentage. Is vraag 3 onder de 80% goed, dan laat ik aan het begin van de volgende les één melding met drie delen zien.
Huiswerk: de meldingen verwerken, opknappen met de vijf vragen, logboek. Havo ongeveer 20 minuten. Vwo ongeveer 35 minuten, met de tweede uitbreiding. Kijk met de tabel van les 1 of je programma aan alle basiseisen voldoet.
-->

---
layout: end
---

# Volgende les lever je in

En laat je in twee minuten zien wat je programma kan

<!--
AFSLUITING (0:50). Vooruitblik op D1.25. Je levert het programma en de werkbladen in. Je geeft een demo van twee minuten aan twee andere tweetallen en kijkt terug op de vier lessen.
Neem alle werkbladen mee, en zorg dat jullie allebei het laatste programma hebben.
-->
