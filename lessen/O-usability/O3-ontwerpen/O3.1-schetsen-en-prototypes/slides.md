---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "O3.1 Schetsen en prototypes"
info: Informatica havo/vwo, keuzethema O Usability, subdomein O3 Ontwerp.
layout: cover
transition: fade
---

# Ontwerp het voor je bouwt

Schetsen en prototypes

<!--
Les O3.1. Vorige les: O2.3 Van resultaten naar verbeterpunten. Volgende les: O3.2 Practicum: ontwerpen, testen, verbeteren.
Klaarleggen: per leerling twee vellen papier (half A4 of A5) en een stift, werkblad O3.1, wisbordjes, briefjes voor het exit-ticket. Voor mijn demo: drie kaartjes (A6) met de schermen van slide 8, zelf getekend, plus een vierde met het scherm "Verlengen kan niet". Geen computers voor de leerlingen.
Leenbox is de verzonnen app van O2.3.
-->

---
clicks: 1
---

# Wat zijn de drie delen van een verbeterpunt?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Titel, kleur, prijs', 'Wie, wanneer, waar', 'Probleem met bewijs, verandering, controle', 'Idee, code, test']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit O2.3.
Iedereen schrijft, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is C. Wie A of B kiest, kent de drie delen niet meer: pak het werkblad van O2.3 erbij. Wie D kiest, haalt het door elkaar met de bouwcyclus (D1.9): dat is een andere driehoek.
Vervolgvraag: "Wat was het verbeterpunt voor de klok bij Verlengen in Leenbox?" (de klok kreeg het woord Verleng erbij; controle: 5 van 5 slagen binnen 20 seconden).
Brug: "Een verbeterpunt zegt wat er moet veranderen. Vandaag: hoe laat je zien hoe het eruitziet, voor je het bouwt?"
-->

---

# Teken hoe je een lening verlengt

Eén telefoonscherm, op papier. Een klasgenoot moet het kunnen doen.

<Timer :minuten="3" />

<!--
ONTDEKKEN, ronde 1 (0:03 tot 0:07). Werkblad opdracht 1 heeft een leeg telefoonkader; papier mag ook. De klas tekent individueel, drie minuten, geen overleg. Opdracht: "Je app Leenbox heeft de klok vervangen door een knop waarmee je je lening verlengt. Teken dat ene scherm: de lijst met leningen en hoe je verlengt."
Ik loop rond en kijk of ze alleen het begin tekenen. Ik geef geen voorbeeld van een schets. Wie klaar is, tekent het nog een keer anders (versie 2).
Na twee minuten kort aankondigen dat ze ruilen.
-->

---

# Ruil. Je buur tikt, jij zwijgt

Hij zegt hardop wat hij verwacht. Jij schrijft het op.

<Timer :minuten="2" />

<!--
ONTDEKKEN, ronde 2 (0:07 tot 0:09). Tweetallen. De buur pakt jouw schets en doet de taak: hij tikt met een vinger op het papier waar hij tikken zou en zegt hardop wat hij verwacht ("ik tik op Verleng ... dan gebeurt er ...").
De ontwerper zwijgt, ook als de buur iets verkeerds doet. De ontwerper schrijft op wat de buur zegt (werkblad opdracht 1b). Daarna wisselen ze.
Let op: dit lijkt op de test uit O2.1 (hardop denken). Vraag: "Wat zeg je als de buur vraagt: en wat gebeurt er nu?" Niets.
-->

---

# Teken het scherm erna

Zijn tik maakt iets gebeuren. Teken dat scherm. Je buur tikt opnieuw.

<Timer :minuten="3" />

<!--
ONTDEKKEN, ronde 3 (0:09 tot 0:12). Tweede vel papier. Elke ontwerper tekent het scherm dat verschijnt na de tik van de buur. Dan komt de buur terug, tikt opnieuw, en de ontwerper legt het tweede vel op het eerste: de buur ziet nu een volgend scherm.
Weer zwijgen en opschrijven (werkblad opdracht 1c). Ik loop rond en zie hoe vaak een buur tikt op iets waarvoor geen scherm is.
Voorspellen: "Hoeveel problemen vond je buur de eerste keer? En nu?" Schrijf twee getallen op het werkblad.
-->

---
layout: statement
---

# Wat zag je nu, wat je eerst miste?

Tel de problemen van ronde 2 en ronde 3.

<!--
ONTDEKKEN, de naam (0:12 tot 0:13). Vingerstem: wie vond in ronde 3 meer problemen dan in ronde 2? Wat voor problemen waren het? (De buur wist niet wat er na Verleng kwam. Er was geen scherm voor "al verlengd". Hij tikte naast de knop en er gebeurde niets.)
Ik schrijf drie woorden op het bord: "volgend scherm", "toestand", "niet wat de ontwerper dacht".
Zeg: "Een schets laat zien hoe het eruitziet. Pas als iemand kan tikken, zie je wat er gebeurt."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een papieren prototype maken bij een taak
- Het goedkoopste prototype kiezen voor je vraag
- De toestanden van een scherm vinden

</Stagger>

<!--
DOELEN (0:13 tot 0:14). Eén klik per doel.
Waarom dit ertoe doet: bouwen is duur en een fout in een ontwerp ontdek je met een prototype in een kwartier in plaats van in een week. Eindterm O3 vraagt elementen van een interface te ontwerpen.
Doel 1 wordt gecontroleerd op slide 9 en 15, doel 2 op slide 11, doel 3 op slide 13. Alle drie komen terug in het exit-ticket.
-->

---
clicks: 3
---

# Een prototype is een schets waar je mee kunt tikken

<Schermen modus="pad" />

<!--
UITLEG STAP 1 en VOORDOEN (0:14 tot 0:17). Eén nieuw idee: een prototype heeft schermen en pijlen. Elke tik leidt naar een volgend scherm.
Voor de eerste klik: "Wat moet er straks bij Verleng gebeuren? Teken het in de lucht."
Klik 0: "Dit is scherm 1, mijn schets. Wat de gebruiker moet tikken, zie ik: de gele rand om Verleng."
Klik 1: "Ik tik op Verleng. Er moet iets gebeuren: een tweede scherm, waar je de nieuwe datum ziet en bevestigt. Ik teken de pijl en het scherm. Zonder dit scherm weet mijn tester niet wat Verleng doet."
Klik 2: "Bevestig leidt naar scherm 3: Gelukt. Nu heb ik een pad voor één taak."
Klik 3: "Elke knop heeft een pijl. Ook Annuleer. Als ik een knop teken en niet weet waar hij heen gaat, ontbreekt er een scherm."
Wat niet: nog geen toestanden (slide 12) en geen soorten (slide 10).
-->

---
clicks: 1
---

# Wat kan een prototype wat een schets niet kan?

<Keuze :opties="['Er mooier uitzien', 'Laten zien wat er na een tik gebeurt', 'Echte gegevens tonen', 'Zonder papier werken']" :goed="1" />

<!--
CONTROLE 1 (0:17 tot 0:18). Doel 1. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is B. Wie A kiest, denkt dat een prototype een nettere schets is: hij kan lelijk en toch werken. Wie C kiest, wil al bouwen: echte gegevens komen pas op de hoogste trede. Wie D kiest, denkt dat een prototype een app is; papier is een prima prototype.
Als het tegenvalt: slide 8 klik 1 nog een keer en vraag: "Wat weet je tester nu, wat hij eerst niet wist?"
-->

---
clicks: 4
---

# Kies het goedkoopste prototype dat antwoord geeft

<Ladder />

<!--
UITLEG STAP 2 (0:18 tot 0:21). Eén nieuw idee: er zijn vier soorten prototypes, en je kiest er één op de vraag. De kosten zijn richtgetallen van deze les, niet op schaal.
Per klik één trede. Voor elke klik vraag ik: "Welke vraag past bij deze trede?" en laat raden.
Klik 1: "Een schets. Eén minuut. Je ziet of iemand begrijpt wat het is."
Klik 2: "Papier met schermen. Een kwartier. Je ziet of iemand weet wat hij moet tikken."
Klik 3: "Klikbaar op een scherm, in HTML of Python. Een uur. Nu kun je meten: hoe lang duurt de taak? Op papier schuif ik de schermen zelf, en ik ben trager dan een computer. Seconden meten op papier klopt niet; tikken tellen wel."
Klik 4: "Echt gebouwd. Dagen. Pas dan weet je hoe het met echte gegevens en een trage verbinding gaat. Maar een fout ontdek je hier duurder."
Hardop: "Ik kies de laagste trede die mijn vraag kan beantwoorden. Ik ga niet hoger dan nodig, want elke trede kost tijd en maakt het moeilijker om iets weg te gooien."
-->

---
clicks: 1
---

# Je wilt de tijd van een taak meten. Welk prototype?

<Keuze :opties="['Een schets', 'Een papieren prototype', 'Echt gebouwd', 'Klikbaar op een scherm']" :goed="3" />

<!--
CONTROLE 2 (0:21 tot 0:22). Doel 2. Wisbordjes, tegelijk omhoog.
Goed is D: klikbaar, want de computer reageert zelf. Op papier schuif jij de schermen en meet je je eigen traagheid. Wie B kiest, zegt "papier is het goedkoopst": dat klopt voor vragen over plek en betekenis, niet voor tijd. Wie C kiest, bouwt te vroeg. Wie A kiest, heeft geen pad van schermen.
Als het tegenvalt: slide 10 nog een keer, trede 3 en de vraag die erbij staat.
Vervolgvraag, mondeling: "En als je wilt weten of testers de knop Verleng vinden?" Papier.
-->

---
clicks: 3
---

# Elke knop kent meer dan één uitkomst

<Schermen modus="toestanden" />

<!--
UITLEG STAP 3 (0:22 tot 0:25). Eén nieuw idee: een scherm heeft toestanden: normaal, bezig, gelukt, mislukt. Eerst voorspellen: "Verleng kan bij je lening lukken. Wat kan er nog meer gebeuren? Schrijf er twee op." Dan klikken.
Klik 0: "Normaal: de lijst met leningen."
Klik 1: "Bezig: de app denkt na. Zonder dit scherm tikt de gebruiker twee keer. Dat zagen we bij Reserveren in O2.3, probleem C."
Klik 2: "Gelukt: het scherm dat zegt wat er is veranderd."
Klik 3: "Mislukt: iemand anders heeft de oplader gereserveerd. Dit scherm vergeten de meeste ontwerpers. Je buur liep er in ronde 3 tegenaan toen hij verlengde en er was geen scherm."
Zeg: de mislukte toestand is de plek waar de tien vuistregels uit F1.2 gebruikt worden: regel 9, help bij fouten, in gewone taal.
Wat niet: geen tien vuistregels herhalen.
-->

---
clicks: 1
---

# Je tekent Reserveer, Bevestig en Gelukt. Wat mist?

<Keuze :opties="['De toestand Mislukt, de oplader is al weg', 'Nog een scherm Gelukt', 'Het beginscherm', 'Een schermbeveiliging']" :goed="0" />

<!--
CONTROLE 3 (0:25 tot 0:26). Doel 3. Wisbordjes, tegelijk omhoog.
Goed is A. Wie B kiest, tekent meer van hetzelfde. Wie C kiest, mist niets: het beginscherm is er al. Wie D bedenkt iets dat niet bij de taak hoort.
Als het tegenvalt: slide 12 klik 3 nog een keer en vraag: "Wat gebeurt er als iemand anders net sneller was?"
-->

---
clicks: 3
---

# Jij speelt de computer

<Stagger :at="1">

- Tester tikt, jij legt het scherm
- Je zegt niets, ook niet "bijna"
- Schrijf op wat hij zegt en doet

</Stagger>

<!--
VOORDOEN (0:26 tot 0:29). Ik speel computer met een leerling als tester en de drie kaartjes van slide 8. Dit is papieren prototype testen. (In het vak: de ontwerper speelt de computer.) Drie klikken voor de drie regels.
Hardop denken, terwijl ik het doe:
- "De tester zegt: ik tik op Verleng. Ik zeg niets en leg scherm 2 neer."
- "Nu tikt hij naast de knop op de regel zelf. Daar is geen scherm voor. Ik zeg niets, er gebeurt niets. Ik schrijf op: verwachtte dat de hele regel een knop is."
- "Hij zegt: en wat doet Bevestig? Ik antwoord niet. Ik schrijf op: onduidelijk wat Bevestig doet. Dat is een waarneming voor mijn verbeterlijst."
- "Daarna tikt hij op Bevestig en ik leg scherm 3 neer. Nu pak ik het vierde kaartje: wat als de oplader net weg is? Dat is de test van slide 12."
Wat niet: geen uitleg geven als de tester vastloopt. Dat is de les van O2.1 (zwijgen, hardop denken).
-->

---
clicks: 1
---

# De tester tikt op iets zonder scherm. Wat doe je?

<Keuze :opties="['Zeggen dat die knop nog niet werkt', 'Hem helpen: tik op de grote knop', 'Niets laten gebeuren, opschrijven wat hij verwachtte', 'Snel een nieuw scherm tekenen']" :goed="2" />

<!--
CONTROLE 4 (0:29 tot 0:30). Doel 1 (het prototype gebruiken). Wisbordjes, tegelijk omhoog.
Goed is C: een tik zonder scherm is een waarneming. Wie A kiest, legt uit en verpest de test. Wie B helpt: dan merk je nooit dat de knop niet te vinden is. Wie D tekent halverwege een scherm: hij verandert het prototype tijdens de test, dus de tester ziet iets wat de volgende tester niet ziet.
Als het tegenvalt: de drie regels van slide 14 samen herhalen en één voor één met een voorbeeld.
Daarna begeleide inoefening. Mijn doel: nog niet zelf aan de slag voor minstens 80% C had.
-->

---

# Maak het prototype van Reserveren

Taak: een oplader voor morgen reserveren. Werkblad opdracht 2.

<Timer :minuten="5" />

<!--
BEGELEIDE INOEFENING (0:30 tot 0:36). Ik doe, wij doen, jij doet. Doel 1 en 3. Werkblad opdracht 2 heeft vier lege telefoonkaders.
Ik doe (1 minuut): scherm 1 op het bord: "Kies oplader" met drie rijen en een knop Reserveer. "Ik teken de gele rand om Reserveer: hier tikt de tester. Dan komt een pijl."
Wij doen (2 minuten): scherm 2 "Bevestig" en scherm 3 "Gelukt" samen. De klas tekent mee; ik vraag per scherm: "Wat staat erop? Waar tik je?"
Jij doet (2 minuten): scherm 4, alleen. Welke toestand ontbreekt nog?
Daarna controle 5, schrijven en laten zien zonder slide: "Hoeveel schermen heeft jouw prototype nu minstens?" Goed is 4: kies, bevestig, gelukt, mislukt. Wie 3 schrijft, vergat de toestand mislukt. Wie 2 schrijft, telt alleen begin en eind. Wie 5 of meer schrijft, krijgt de vraag "welke extra?"; goed als het een toestand is, zoals Bezig.
Als minder dan 80% het goed heeft: scherm 4 samen tekenen, dan pas zelfstandig.
-->

---

# Aan het werk, op jouw route

Alleen starten na controle 5.

| Route | Opdrachten | Tijd |
| --- | --- | --- |
| Havo | 3a, 3b, 3c | 10 min |
| Vwo | 3a, 3b, 3c, 4 | 10 min |

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Alleen als controle 5 goed ging. Anders eerst scherm 4 samen en de tijd inkorten tot 7 minuten.
Opdracht 3: een papieren prototype voor "Zeg een reservering af" met minstens vier schermen, dus ook de bevestiging en ongedaan maken (dat was probleem E in O2.3).
Havo: 3a schermen tekenen (5 minuten), 3c testen met de buur (3 minuten), 2 minuten overgang.
Vwo: 3a (4 minuten), 3c (3 minuten), 4: schrijf bij twee ontwerpkeuzes het model van de modellenkaart (O1) dat erbij past, met wat je verwacht (3 minuten).
Huiswerk: havo opdracht 4 en 5 (ongeveer 14 minuten), vwo opdracht 5 en 6 (ongeveer 14 minuten).
Ik loop eerst langs de leerlingen die bij controle 3 of 4 twijfelden.
-->

---

# Exit-ticket

1. Wat kan alleen een prototype?
2. Welk prototype: vinden mensen de knop Verleng?
3. Tosti bestellen: kies, betaal, klaar. Wat mist?
4. Wat snap je nog niet?

<!--
AFSLUITING (0:46 tot 0:50). Briefje met naam, inleveren bij de deur.
Vraag 1 toetst doel 1 (een prototype laat zien wat er na een tik gebeurt, je kunt ermee tikken). Vraag 2 toetst doel 2 (papier of zelfs een schets: dit is een vraag over plek en betekenis; klikbaar of gebouwd is niet nodig). Vraag 3 toetst doel 3 (de toestand mislukt: het betalen lukt niet, of het product is op).
Na de les sorteer ik de briefjes op vraag 3. Noemen meer dan een kwart geen mislukte toestand, dan begin ik O3.2 met slide 12.
Vooruitblik, in de laatste minuut zeg ik: "Volgende les werken jullie in tweetallen aan een eigen ontwerp: schetsen, prototype, test door een ander tweetal, verbeteren. Het product gaat in de eindopdracht."
-->
