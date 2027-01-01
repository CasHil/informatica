---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "O3.1 Schetsen en prototypes maken"
info: Informatica havo/vwo, keuzethema O Usability, subdomein O3 Ontwerp.
layout: cover
---

# Schetsen en prototypes maken

Ontwerp het voordat je bouwt

<!--
Les O3.1. Vorige les: O2.3 Van testresultaten naar verbeterpunten. Volgende les: O3.2 Practicum: een interface ontwerpen, testen en verbeteren.
Klaarleggen: per leerling twee vellen papier (half A4 of A5) en een stift, werkblad O3.1, wisbordjes, briefjes voor het exit-ticket. Voor mijn demo: drie kaartjes (A6) met de schermen van slide 9, zelf getekend, plus een vierde met het scherm "Verlengen kan niet". Geen computers voor de leerlingen.
Leenbox is de app van O2.3.
-->

---
clicks: 1
---

# Wat zijn de drie delen van een verbeterpunt?

<Keuze :opties="['Titel, kleur, prijs', 'Wie, wanneer, waar', 'Probleem met bewijs, verandering, controle', 'Idee, code, test']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit O2.3.
Iedereen schrijft op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C. Wie A of B kiest, kent de drie delen niet meer. Die leerling pakt het werkblad van O2.3 erbij. Wie D kiest, haalt het door elkaar met de bouwcyclus (D1.9): dat is een andere driehoek.
Vervolgvraag: "Wat was het verbeterpunt voor de klok bij Verlengen in Leenbox?" (de klok kreeg het woord Verleng erbij; controle: 5 van 5 slagen binnen 20 seconden).
Tweede vraag mondeling, uit O1.3 (een eerdere unit): "Je maakt een knop twee keer zo breed. Raak je hem sneller of langzamer, en welke wet hoort daarbij?" (sneller, de wet van Fitts). Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Brug: "Een verbeterpunt zegt wat er moet veranderen. Vandaag: hoe laat je zien hoe het eruitziet, voordat je het bouwt?"
-->

---

# Drie lessen naar één eindopdracht

- Vandaag: schetsen en prototypes
- Volgende les: ontwerpen, testen, verbeteren
- Daarna: je keuzes onderbouwen met modellen
- Elke les levert bewijs voor de volgende

<!--
OVERZICHT (binnen 0:00 tot 0:03, een halve minuut). Ik zeg wat de unit oplevert en hoe de lessen samenhangen.
Vandaag leer je een ontwerp op papier uitproberen. In de volgende les ontwerpt, test en verbetert elk tweetal een eigen ontwerp. In de laatste les leg je uit waarom jouw keuzes werken, en daar gebruik je wat je in de les ervoor hebt gemaakt.
Dan de overgang: "Eerst vandaag: hoe laat je zien hoe het eruitziet, voordat je het bouwt?"
-->

---

# Teken hoe je een lening verlengt

Eén telefoonscherm, op papier. Een klasgenoot moet het kunnen doen. Opdracht 1a.

<Timer :minuten="3" />

<!--
ONTDEKKEN, ronde 1 (0:03 tot 0:07). Werkblad opdracht 1 heeft een leeg telefoonkader; papier mag ook. De klas tekent individueel, drie minuten, geen overleg. Opdracht: "Je app Leenbox heeft de klok vervangen door een knop waarmee je je lening verlengt. Teken dat ene scherm: de lijst met leningen en hoe je verlengt."
Ik loop rond en kijk of ze alleen het begin tekenen. Ik geef geen voorbeeld van een schets. Wie klaar is, tekent het nog een keer anders (versie 2).
Na twee minuten kondig ik kort aan dat ze gaan ruilen.
-->

---

# Ruil. Je buur tikt, jij zwijgt

Je buur zegt hardop wat hij verwacht. Jij schrijft het op bij 1b.

<Timer :minuten="2" />

<!--
ONTDEKKEN, ronde 2 (0:07 tot 0:09). Tweetallen. De buur pakt jouw schets en doet de taak: hij tikt met een vinger op het papier waar hij tikken zou en zegt hardop wat hij verwacht ("ik tik op Verleng ... dan gebeurt er ...").
De ontwerper zwijgt, ook als de buur iets verkeerds doet. De ontwerper schrijft op wat de buur zegt (werkblad opdracht 1b). Daarna wisselen ze.
Dit lijkt op de test uit O2.1 (hardop denken). Ik vraag: "Wat zeg je als de buur vraagt: en wat gebeurt er nu?" Niets.
-->

---

# Teken het scherm erna

Kies samen één van de twee schetsen. Teken het scherm erna. Opdracht 1c.

<Timer :minuten="3" />

<!--
ONTDEKKEN, ronde 3 (0:09 tot 0:12). Tweede vel papier. Het tweetal kiest samen één schets. De ontwerper van die schets tekent het scherm dat na de tik verschijnt. De ander tikt opnieuw, en de ontwerper legt het tweede vel op het eerste: de tester ziet nu een volgend scherm.
Weer zwijgen en opschrijven (werkblad opdracht 1c). Ik loop rond en zie hoe vaak een buur tikt op iets waarvoor geen scherm is.
De klas voorspelt: "Hoeveel problemen vond je buur de eerste keer? En nu?" Ze schrijven twee getallen op het werkblad. De klas let erop of de buur nu meer of minder problemen vindt; op de volgende slide verklaart een leerling het verschil.
-->

---
layout: statement
---

# Wat zag je nu dat je eerst miste?

Tel de problemen bij 1b en bij 1c. Schrijf twee getallen op.

<!--
ONTDEKKEN, de naam (0:12 tot 0:13). Vingerstem: wie vond in ronde 3 meer problemen dan in ronde 2? Wat voor problemen waren het? (De buur wist niet wat er na Verleng kwam. Er was geen scherm voor "al verlengd". Hij tikte naast de knop en er gebeurde niets.)
Ik schrijf drie woorden op het bord: "volgend scherm", "toestand", "niet wat de ontwerper dacht".
Ik zeg: "Een schets laat zien hoe het eruitziet. Pas als iemand kan tikken, zie je wat er gebeurt."
Sluit af met een nieuw geval: "Leenbox heeft ook een knop Terugbrengen. Welk scherm komt er na de tik?" (een scherm met een bevestiging, anders weet de buur niet of het gelukt is).
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Schermen tekenen met een tik en een pijl
- De goedkoopste schets of prototype kiezen
- Aanwijzen welke toestand ontbreekt

</Stagger>

<!--
DOELEN (0:13 tot 0:14). Eén klik per doel. Per doel staan het werkwoord en het criterium (hoe je het laat zien) op de slide.
Waarom dit ertoe doet: bouwen is duur en een fout in een ontwerp ontdek je met een prototype in een kwartier in plaats van in een week. Eindterm O3 vraagt elementen van een interface te ontwerpen.
Doel 1 wordt gecontroleerd op slide 10 en 16, doel 2 op slide 12, doel 3 op slide 14. Alle drie komen terug in het exit-ticket.
-->

---
clicks: 3
---

# Verlengen, scherm voor scherm

<Schermen modus="pad" />

<!--
UITLEG STAP 1 en VOORDOEN (0:14 tot 0:17). Eén nieuw idee: een prototype heeft schermen en pijlen. Elke tik leidt naar een volgend scherm.
Vóór de eerste klik vraag ik: "Wat moet er straks bij Verleng gebeuren? Teken het in de lucht."
Klik 0: "Dit is scherm 1, mijn schets. Wat de gebruiker moet tikken, zie ik: de blauwe rand om Verleng. Ik weet wat ik wil, mijn tester niet."
Klik 1: "Ik tik op Verleng. Er moet iets gebeuren: een tweede scherm, waar je de nieuwe datum ziet en bevestigt. Ik teken de pijl en het scherm. Zonder dit scherm weet mijn tester niet wat Verleng doet."
Klik 2: "Bevestig leidt naar scherm 3: Gelukt. Nu heb ik een pad voor één taak."
Klik 3: "Elke knop heeft een pijl. Ook Annuleer. Als ik een knop teken en niet weet waar hij heen gaat, ontbreekt er een scherm."
De klas let op de pijl bij elke knop: waar gaat een tik heen? Na klik 3 verklaart een leerling, door mij gekozen met een naamstokje, waarom het tweede scherm nodig is.
Wat er niet bij komt: toestanden (slide 13) en soorten (slide 11).
Sluit af met een nieuw geval: "Je tikt in een bibliotheek-app op Breng terug. Welk scherm hoort daarna, en waar tik je dan?" (een scherm Gelukt, met een knop naar de lijst).
-->

---
clicks: 1
---

# Wat kan een prototype wat een schets niet kan?

<Keuze :opties="['Er mooier uitzien', 'Laten zien wat er na een tik gebeurt', 'Echte gegevens tonen', 'Zonder papier werken']" :goed="1" />

<!--
CONTROLE 1 (0:17 tot 0:18). Doel 1. Wisbordjes, tegelijk omhoog. Daarna klik ik.
Goed is B. Wie A kiest, denkt dat een prototype een nettere schets is: hij kan lelijk en toch werken. Wie C kiest, wil al bouwen: echte gegevens komen pas op de hoogste trede. Wie D kiest, denkt dat een prototype een app is; papier is een prima prototype.
Valt het tegen, dan laat ik slide 9 klik 1 nog een keer zien en vraag ik: "Wat weet je tester nu, wat hij eerst niet wist?"
-->

---
clicks: 4
---

# Kies de goedkoopste trede die antwoord geeft

<Ladder />

<!--
UITLEG STAP 2 (0:18 tot 0:21). Eén nieuw idee: er zijn vier treden, een schets en drie soorten prototypes, en je kiest er één op de vraag. De kosten zijn richtgetallen van deze les, niet op schaal.
Bij elke klik hoort één trede. Vóór elke klik vraag ik: "Welke vraag past bij deze trede?" en laat raden.
Klik 1: "Een schets. Eén minuut. Je ziet of iemand begrijpt wat het is."
Klik 2: "Papier met schermen. Een kwartier. Je ziet of iemand weet wat hij moet tikken."
Klik 3: "Klikbaar op een scherm, in HTML of Python. Een uur. Nu kun je meten: hoe lang duurt de taak? Op papier schuif ik de schermen zelf, en ik ben trager dan een computer. Seconden meten op papier klopt niet; tikken tellen wel."
Klik 4: "Echt gebouwd. Dagen. Pas dan weet je hoe het met echte gegevens en een trage verbinding gaat. Maar een fout ontdekken kost hier meer."
De klas let op de vraag die bij elke trede hoort en op de kosten. Na klik 4 verklaart een leerling waarom je niet altijd de hoogste trede kiest.
Ik zeg hardop: "Ik kies de laagste trede die mijn vraag kan beantwoorden. Ik ga niet hoger dan nodig, want elke trede kost tijd en maakt het moeilijker om iets weg te gooien."
Sluit af met een nieuw geval: "Je wilt weten of testers de knop Zeg af liever onderaan of bovenaan zien. Welke trede?" (papier: het gaat om de plek).
-->

---
clicks: 1
---

# Je wilt de tijd van een taak meten. Welk prototype?

<Keuze :opties="['Een schets', 'Een papieren prototype', 'Echt gebouwd', 'Klikbaar op een scherm']" :goed="3" />

<!--
CONTROLE 2 (0:21 tot 0:22). Doel 2. Wisbordjes, tegelijk omhoog.
Goed is D: klikbaar, want de computer reageert zelf. Op papier schuif jij de schermen en meet je je eigen traagheid. Wie B kiest, zegt "papier is het goedkoopst": dat klopt voor vragen over plek en betekenis, niet voor tijd. Wie C kiest, bouwt te vroeg. Wie A kiest, heeft geen pad van schermen.
Valt het tegen, dan laat ik slide 11 nog een keer zien, trede 3 en de vraag die erbij staat.
Vervolgvraag, mondeling: "En als je wilt weten of testers de knop Verleng vinden?" Papier.
-->

---
clicks: 3
---

# Elke knop kent meer dan één uitkomst

<Schermen modus="toestanden" />

<!--
UITLEG STAP 3 (0:22 tot 0:25). Eén nieuw idee: een scherm heeft toestanden: normaal, bezig, gelukt, mislukt. Eerst voorspellen: "Verleng kan bij je lening lukken. Wat kan er nog meer gebeuren? Schrijf er twee op." Dan klik ik.
Klik 0: "Normaal: de lijst met leningen."
Klik 1: "Bezig: de app denkt na. Zonder dit scherm tikt de gebruiker twee keer. Dat zagen we bij Sam en Yara bij Reserveren in O2.3, probleem C."
Klik 2: "Gelukt: het scherm dat zegt wat er is veranderd."
Klik 3: "Mislukt: iemand anders heeft de oplader gereserveerd. Dit scherm vergeten de meeste ontwerpers. Je buur liep er in ronde 3 tegenaan toen hij verlengde en er was geen scherm."
Ik zeg: de mislukte toestand is de plek waar de tien vuistregels uit F1.2 gebruikt worden: regel 9, help bij fouten, in gewone taal.
De klas let op wat er op elk scherm verandert. Na klik 3 verklaart een leerling waarom Mislukt een eigen scherm nodig heeft.
Wat er niet bij komt: de tien vuistregels herhalen.
Sluit af met een nieuw geval: "Je betaalt een schoolreisje in een app. Welke toestand zie je terwijl de betaling loopt?" (bezig).
-->

---
clicks: 1
---

# Je tekent Inloggen, Wachten en Welkom. Wat ontbreekt?

<Keuze :opties="['De toestand Mislukt, het wachtwoord klopt niet', 'Nog een scherm Welkom', 'Het beginscherm', 'Een schermbeveiliging']" :goed="0" />

<!--
CONTROLE 3 (0:25 tot 0:26). Doel 3. Wisbordjes, tegelijk omhoog.
Goed is A. Wie B kiest, tekent meer van hetzelfde. Wie C kiest, mist niets: het beginscherm is er al. Wie D bedenkt iets dat niet bij de taak hoort.
Valt het tegen, dan laat ik slide 13 klik 3 nog een keer zien en vraag ik: "Wat gebeurt er als je wachtwoord niet klopt?"
-->

---
clicks: 3
---

# Jij speelt de computer

<Stagger :at="1">

- Tester tikt, jij legt het scherm neer
- Je zegt niets, ook niet "bijna"
- Schrijf op wat hij zegt en doet

</Stagger>

<!--
VOORDOEN (0:26 tot 0:29). Ik speel computer met een leerling als tester en de drie kaartjes van slide 9. Dit is papieren prototype testen. (In het vak: de ontwerper speelt de computer.) Drie klikken voor de drie regels.
Hardop denken, terwijl ik het doe:
- "De tester zegt: ik tik op Verleng. Ik zeg niets en leg scherm 2 neer."
- "Nu tikt hij naast de knop op de regel zelf. Daar is geen scherm voor. Ik zeg niets, er gebeurt niets. Ik schrijf op: verwachtte dat de hele regel een knop is."
- "Hij zegt: en wat doet Bevestig? Ik antwoord niet. Ik schrijf op: onduidelijk wat Bevestig doet. Dat is een waarneming voor mijn verbeterlijst."
- "Daarna tikt hij op Bevestig en ik leg scherm 3 neer. Nu pak ik het vierde kaartje: wat als de oplader net weg is? Dat is de test van slide 13."
De klas let op wat ik zeg (niets) en wat ik opschrijf. Een leerling verklaart waarom ik de tester niet help.
Wat er niet bij komt: uitleg geven als de tester vastloopt. Dat is de les van O2.1 (zwijgen, hardop denken).
-->

---
clicks: 1
---

# De tester tikt op iets zonder scherm. Wat doe je?

<Keuze :opties="['Zeggen dat die knop nog niet werkt', 'Hem helpen: tik op de grote knop', 'Niets laten gebeuren, opschrijven wat hij verwachtte', 'Snel een nieuw scherm tekenen']" :goed="2" />

<!--
CONTROLE 4 (0:29 tot 0:30). Doel 1 (het prototype gebruiken). Wisbordjes, tegelijk omhoog.
Goed is C: een tik zonder scherm is een waarneming. Wie A kiest, legt uit en verpest de test. Wie B helpt: dan merk je nooit dat de knop niet te vinden is. Wie D tekent halverwege een scherm: hij verandert het prototype tijdens de test, dus de tester ziet iets wat de volgende tester niet ziet.
Valt het tegen, dan herhalen we de drie regels van slide 15 en bespreken we ze één voor één met een voorbeeld.
CONTROLE 4b (mondeling, wisbordjes ja of nee): "Is een klikbaar prototype in HTML ook een papieren prototype?" Goed: nee. Bij een papieren prototype speel ik de computer. Wie ja zegt, ziet niet dat het om de rol van de computer gaat; ik laat de kaartjes van slide 15 nog eens zien.
Daarna begeleide inoefening. De klas gaat pas zelf aan de slag als minstens 80% C had.
-->

---

# Maak het prototype van Reserveren

Taak: een oplader voor morgen reserveren. Opdracht 2: eerst samen, dan alleen.

<Timer :minuten="5" />

<!--
BEGELEIDE INOEFENING (0:30 tot 0:36). Ik doe, wij doen, jij doet. Doel 1 en 3. Werkblad opdracht 2a heeft vier lege telefoonkaders.
Ik doe (1 minuut): scherm 1 op het bord: "Kies oplader" met drie rijen en een knop Reserveer. "Ik teken een dikke rand om Reserveer: hier tikt de tester. Dan komt een pijl."
Wij doen (2 minuten): scherm 2 "Bevestig" en scherm 3 "Gelukt" samen. De klas tekent mee; ik vraag per scherm: "Wat staat erop? Waar tik je?"
Jij doet (2 minuten): scherm 4, zelfstandig. Welke toestand ontbreekt nog? Loopt iemand vast, dan help ik met een vraag ("Wat kan er misgaan op het moment dat de tester op Bevestig tikt?").
Daarna controle 5, schrijven en laten zien zonder slide: "Hoeveel schermen heeft jouw prototype nu minstens?" Goed is 4: kies, bevestig, gelukt, mislukt. Wie 3 schrijft, vergat de toestand mislukt. Wie 2 schrijft, telt alleen begin en eind. Wie 5 of meer schrijft, krijgt de vraag "welke extra?"; goed als het een toestand is, zoals Bezig.
Heeft minder dan 80% het goed, dan tekenen we scherm 4 samen en pas daarna werkt de klas zelfstandig.
-->

---

# Aan het werk, op jouw route

- Havo: 3a, 3c en 3d. Vwo: ook 4.
- Eerst twee minuten alleen, dan samen.
- Vast? Lees een hint. Klaar? 7.

Thuis: 3b, 5 en wat niet af is. Havo ook 4, vwo ook 6.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 5 goed ging. Anders doen we eerst scherm 4 samen en kort ik de tijd in tot 7 minuten.
Ik zeg de zes punten: wat (de route), hoe (alleen, 3d met je buur, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; wat huiswerk is, doe je thuis) en klaar (opdracht 7).
Achteraan op het werkblad staan hints per opdracht.
Opdracht 3: een papieren prototype voor "Zeg een reservering af" met minstens vier schermen, dus ook de bevestiging en ongedaan maken (dat was probleem E in O2.3).
Havo: 3a en 3c (6 minuten), 3d testen met de buur (3 minuten), 1 minuut overgang.
Vwo: 3a en 3c (4 minuten), 3d (3 minuten), 4: je schrijft bij twee ontwerpkeuzes op welk model uit de tabel (O1) erbij past, en wat je verwacht (3 minuten).
Huiswerk: 3b, 5 en wat niet af is; havo ook 4, vwo ook 6 (ongeveer 20 minuten).
Ik loop eerst langs de leerlingen die bij controle 3 of 4 twijfelden. Wie bij controle 5 onder de 80% zat, werkt eerst met mij aan scherm 4. Daarna vraag ik bij 3a "Wat is je volgende stap?" en bij 3d en 4 "Hoe controleer je dat?".
-->

---

# Exit-ticket

1. Op je schets staan de knoppen Betaal en Terug. Wat teken je erbij om er een prototype van te maken?
2. Welke trede: snappen mensen wat het plaatje op de knop betekent?
3. Tosti bestellen: kies, betaal, bezig, klaar. Welke toestand ontbreekt?
4. Wat snap je nog niet?

<!--
AFSLUITING (0:46 tot 0:50). Briefje met naam, inleveren bij de deur.
Vraag 1 toetst doel 1 (per knop het scherm waar de tik heen gaat, met een pijl). Vraag 2 toetst doel 2 (een schets: dit is een vraag over betekenis; meer is niet nodig). Vraag 3 toetst doel 3 (de toestand mislukt: het betalen lukt niet, of het product is op).
Na de les noteer ik per vraag het percentage goed en fout. Noemen meer dan een kwart geen mislukte toestand bij vraag 3, dan loop ik aan het begin van O3.2 de vier toestanden nog eens langs met het voorbeeld Tosti bestellen.
Vooruitblik, in de laatste minuut zeg ik: "Volgende les werken jullie in tweetallen aan een eigen ontwerp: schetsen, prototype, test door een ander tweetal, verbeteren. Het resultaat komt terug in de eindopdracht."
-->
