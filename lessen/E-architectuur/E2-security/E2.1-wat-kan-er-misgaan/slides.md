---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "E2.1 Digitale bedreigingen: wat kan er misgaan?"
info: Informatica havo/vwo, domein E Architectuur, subdomein E2 Security.
layout: cover
---

# Digitale bedreigingen

Wat kan er allemaal misgaan?

<!--
Les E2.1. Vorige les: E1.9 (een app ontleden, alle lagen samen). Volgende les: E2.2 (versleuteling).
Klaarleggen: wisbordjes en stiften, kladpapier per tweetal, werkblad E2.1 (één per leerling, uitdelen bij slide 14), exit-tickets.
-->

---
clicks: 1
---

# Het scherm is stuk. Welke laag?

Een telefoon valt op de grond.

<Keuze :opties="['De fysieke laag', 'De logische laag', 'De toepassingslaag']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: A. De hardware is stuk. Wie B of C kiest, denkt aan wat de telefoon draait en niet aan waar hij van gemaakt is.
Mondelinge vervolgvragen: "En een app die vastloopt?" (toepassingslaag). "En het besturingssysteem dat een pakketje doorgeeft?" (logische laag).
Ophaalvraag uit een eerdere unit (E1.6): "Wat staat er op de buitenkant van een pakketje?" (Aan, Van en een nummer). Ik wacht minstens drie seconden, kies de leerling met een naamstokje en laat een tweede leerling het antwoord herhalen.
Heeft minder dan 80% het goed, teken dan de drie lagen op het bord en laat de klas er telefoononderdelen in zetten, voordat ik verder ga.
-->

---

# Drie lessen: eerst het gevaar, dan de verdediging

- Vandaag: wat kan er misgaan, en waar
- Daarna: versleuteling tegen meekijken
- Dan: wachtwoorden veilig bewaren en meer
- Elke maatregel hoort bij een gevaar

<!--
OVERZICHT (binnen 0:00 tot 0:03, een halve minuut). Ik zeg wat de unit oplevert: vandaag bedenken we waar het mis kan gaan. In de twee lessen daarna horen daar maatregelen bij.
De drie lessen hangen samen: elke maatregel is het antwoord op een van de gevaren die we nu gaan sorteren.
-->

---
layout: statement
build: lines
clicks: 1
---

# Zes keer ging er iets mis

Maak straks met je buur groepen. Geef elke groep een naam.

<!--
ONTDEKKEN (0:03 tot 0:07). Ik lees de zes gevallen voor vanaf slide 5 en laat die slide staan.
Opdracht: "Welke gevallen horen bij elkaar? Maak groepen en geef elke groep een naam." Vier minuten, in tweetallen, op kladpapier. Het werkblad deel ik nog niet uit.
Ik zeg niets over geheim, juist of bereikbaar. Ik loop rond en noteer welke groepsnamen ik hoor. Die gebruik ik straks.
-->

---
clicks: 2
---

# Wat gaat er telkens mis?

<Gevallen />

<!--
ONTDEKKEN (0:07 tot 0:11). Bedien deze slide in het venster dat de klas ziet.
Eerst staan de zes gevallen door elkaar. Zo blijven ze staan terwijl de tweetallen groeperen. Daarna laat ik twee of drie tweetallen hun groepen noemen, in hun eigen woorden, en schrijf die woorden op het bord.
Klik 1: de kaartjes schuiven in drie groepen. Ik zeg waarop de klas let: welke kaartjes samen in een kolom komen. Ik vraag: "Klopt dit met jullie groepen? Wat hebben de twee kaartjes in een kolom gemeen?" Een leerling verklaart waarom de kaartjes zo schuiven.
Klik 2: de namen. Ik vraag eerst hoe de klas de groepen zelf zou noemen en geef daarna de vakterm.
Vertrouwelijkheid: iemand ziet iets wat hij niet mag zien. Integriteit: iets is veranderd. Beschikbaarheid: je komt er niet meer bij.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Zeggen welke eigenschap in gevaar is
- De laag aanwijzen en zeggen waarom
- Een nieuw geval in één zin indelen

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na het sorteren: de klas heeft de drie eigenschappen dan zelf gevonden.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: je kunt niets beveiligen als je niet weet wat er mis kan gaan. Elke maatregel in de volgende lessen is een antwoord op een van deze gevallen.
-->

---
clicks: 4
---

# Vier eigenschappen moeten kloppen

<Stagger :at="1">

- Vertrouwelijkheid: alleen wie het mag, ziet het
- Integriteit: gegevens kloppen en blijven heel
- Beschikbaarheid: erbij kunnen als het nodig is
- Onloochenbaarheid: niemand kan ontkennen dat hij het deed

</Stagger>

<!--
UITLEG stap 1 (0:12 tot 0:13). Eén nieuw idee: de eigenschappen. Bij de eerste drie klikken hoort één eigenschap, met het kaartje van net erbij: "Welk kaartje was dit?"
Klik 4, onloochenbaarheid: "Je kunt niet ontkennen dat je iets hebt gedaan of verstuurd." Voorbeeld: een bestelling of betaling met een digitale handtekening: later kan niemand zeggen dat hij het niet was. Een gewone handtekening onder een contract werkt hetzelfde. Hoe zo'n digitale handtekening werkt, komt in E2.2 bij de private sleutel. De gevallen en wisbordvragen van deze les gaan over de eerste drie; onloochenbaarheid is er één keer bij (opdracht 6 op het werkblad).
Ik noem de afkorting BIV (Beschikbaarheid, Integriteit, Vertrouwelijkheid) alleen als ezelsbruggetje; ze hoeven hem niet te kennen.
Nog niet: hoe je ze beschermt. Dat komt in E2.2 en E2.3.
-->

---
clicks: 1
---

# Welke eigenschap is geraakt?

Een leerling kopieert stiekem het toetsbestand. De docent kan er nog bij.

<Keuze :opties="['Beschikbaarheid', 'Vertrouwelijkheid', 'Integriteit', 'Alle drie']" :goed="1" />

<!--
CONTROLE 2 (0:13 tot 0:15). De bordjes gaan tegelijk omhoog.
Goed: B. Het bestand is niet veranderd (niet C) en de docent komt er nog bij (niet A), maar iemand ziet wat hij niet mag zien.
Wie A kiest, denkt dat "gestolen" hetzelfde is als "kwijt", maar een kopie laat het origineel staan. Ik vraag: "Kan de docent het bestand nog openen?"
Wie D kiest, vraag ik per eigenschap: "Wat is hier veranderd?" en "Kan hij er nog bij?"
Heeft minder dan 80% het goed, dan doe ik nog twee kaartjes van slide 5 hardop met de vraag "Welke eigenschap?" en ga ik pas daarna verder.
Controlevraag, duim omhoog of omlaag (moment 2b): "Een vinder leest de klaslijst op een usb-stick. Is de beschikbaarheid geraakt?" (nee, de school kan er nog bij)
-->

---
clicks: 3
---

# Bij elk geval hoort een laag

<Gevallen :begin="2" />

<!--
UITLEG stap 2 en VOORDOEN (0:15 tot 0:21). Eén nieuw idee: bij elk geval hoort een laag, waar de zwakke plek zit. Ik bedien de slide in het venster dat de klas ziet.
Voor de eerste klik zeg ik: "Zet de zes kaartjes op de drie lagen." De klas krijgt een minuut om na te denken, daarna klik ik. De klas let erop of haar kaartje op dezelfde laag komt als bij mij, vooral bij open wifi. Een leerling verklaart waarom open wifi in de logische laag staat.
Ik denk hardop bij het kaartje "usb-stick": "Waar zit de zwakke plek? In het ding zelf: je kunt hem pakken. Dus de fysieke laag. Welke eigenschap? Vertrouwelijkheid."
Bij "open wifi": "Het signaal gaat door de lucht, maar dat is niet de zwakke plek. De zwakke plek is dat de pakketjes leesbaar zijn voor wie meeluistert. Pakketjes horen bij de logische laag (E1.9)."
Bij "4 wordt 8": "De zwakke plek zit in het programma zelf dat het cijfer opslaat: de toepassingslaag."
Bij "trui van 1 euro": "Weer het programma van de winkel: toepassingslaag, integriteit. Twee kaartjes in één vak mag."
Bij "lekkage": "Water in de serverruimte raakt hardware: fysieke laag. Niemand komt erbij: beschikbaarheid."
Bij "ticketsite": "Te veel mensen tegelijk; de pakketjes komen er niet doorheen. Logische laag, beschikbaarheid."
Klik 1: de kaartjes staan op de lagen. Klik 2: vier lege vakjes. Ik vraag: "Bestaat dit ook? Bedenk een geval." Eén minuut, in tweetallen.
Klik 3: onze voorbeelden. Ik zeg erbij dat elk vakje gevuld kan worden.
-->

---
clicks: 1
---

# Een kat trekt de stekker uit de server

De webshop is weg. Welke laag en welke eigenschap?

<Keuze :opties="['Fysieke laag, vertrouwelijkheid', 'Logische laag, beschikbaarheid', 'Fysieke laag, beschikbaarheid', 'Toepassingslaag, beschikbaarheid']" :goed="2" />

<!--
CONTROLE 3 (0:21 tot 0:23). Op het wisbordje staan laag en eigenschap in één antwoord.
Goed: C. De stekker is hardware (fysiek) en de webshop is niet meer te bereiken (beschikbaarheid).
Wie B kiest: de laag klopt niet. De pakketjes zijn niet het probleem, de server krijgt geen stroom. Ik vraag: "Wat zou je aanraken om het te herstellen?"
Wie A kiest: de eigenschap klopt niet. Ik vraag: "Ziet iemand iets wat hij niet mag zien?"
Wie D kiest: de app zelf is in orde, hij heeft alleen geen stroom.
Controlevraag, duim omhoog of omlaag (moment 3b): "Bij open wifi is de zwakke plek het signaal door de lucht." (nee, de leesbare pakketjes)
-->

---
clicks: 4
---

# Vier namen voor bedreigingen

<Stagger :at="1">

- Diefstal, verlies of een schijfcrash: fysieke laag
- Afluisteren of onderscheppen van pakketjes: logische laag
- Overbelasting door drukte of een DDoS-aanval: logische laag
- Misbruik van een fout in een app, zoals SQL-injectie: toepassingslaag

</Stagger>

<!--
UITLEG stap 3 (0:23 tot 0:24). Eén nieuw idee: de bedreigingen hebben namen. Bij elke klik wijs ik het kaartje van slide 9 aan.
Klik 1: een schijfcrash is een kapotte harde schijf of SSD: de gegevens zijn weg (beschikbaarheid). Klik 2: afluisteren is meelezen met pakketjes onderweg; het vakwoord is onderscheppen. Klik 3: bij een DDoS-aanval (distributed denial of service) sturen heel veel computers tegelijk nepverkeer, zodat de site niet meer bereikbaar is. Overbelasting kan ook door drukte die niemand bedoeld heeft. Klik 4: bij SQL-injectie typt een aanvaller in een invulvak geen naam maar een stukje SQL-code, en de database voert dat uit: de fout zit in de app die invoer niet controleert. Alleen de naam, geen techniek; SQL zelf is domein C. Zit de fout in het besturingssysteem, dan is het de logische laag. Dat zie je zo bij een virus.
Nieuw geval, op de wisbordjes: "In de trein ziet iemand op de open wifi welke sites jij opent. Welke van de vier namen past?" Goed: afluisteren of onderscheppen, logische laag.
Malware komt nog niet aan bod. Dat is de volgende slide, omdat malware in meer dan één vakje past.
-->

---
clicks: 1
---

# Een virus kopieert, verandert en sluit je buiten

Wat is geraakt?

<Keuze :opties="['Alleen vertrouwelijkheid', 'Alleen beschikbaarheid', 'Vertrouwelijkheid en beschikbaarheid', 'Alle drie']" :goed="3" />

<!--
CONTROLE 4 (0:24 tot 0:25). Eén bedreiging kan meer dan één eigenschap raken. Dat is het enige nieuwe: schadelijke programma's heten samen malware.
Goed: D. Kopiëren raakt vertrouwelijkheid, wijzigen raakt integriteit, buitensluiten raakt beschikbaarheid.
Wie A, B of C kiest, kijkt naar één woord in de zin. Ik laat per werkwoord (kopieert, verandert, sluit buiten) de eigenschap noemen.
Wie klaar is, bedenkt een virus dat maar één eigenschap raakt.
-->

---
clicks: 1
---

# Een nepmail vraagt je wachtwoord

"Je account wordt geblokkeerd. Log snel in via deze link." Wat is dit?

<Keuze :opties="['Een DDoS-aanval', 'Phishing', 'Een SQL-injectie', 'Een schijfcrash']" :goed="1" />

<!--
UITLEG phishing en CONTROLE (0:25 tot 0:26). Eén nieuw woord: phishing is een nepbericht dat je laat denken dat het echt is, zodat je zelf je wachtwoord of gegevens geeft, vaak op een nepsite die op de echte lijkt. Er is niets stuk aan de computer: de aanvaller misbruikt de mens.
Goed: B. Eigenschap: vertrouwelijkheid (het wachtwoord komt bij een vreemde). Vraagt iemand naar de laag? Zeg: "Geen van de drie. De zwakke plek is hier de mens, en die staat niet in onze lagen. Daarover gaat F4."
Wie A kiest, denkt aan overbelasting: er is geen nepverkeer, één persoon wordt misleid. Wie C kiest, denkt dat elke aanval met code werkt. Wie D kiest, kijkt naar hardware.
Ik vraag erbij: "Waaraan zie je een phishingmail?" (afzender klopt niet, haast, link naar een vreemd adres). Maatregelen komen in E2.3.
-->

---
layout: default
class: cols-2-slide
---

# Samen: drie gevallen, werkblad opdracht 1

Per geval: welke eigenschap en welke laag?

<div class="cols-2">
<div>

**Ik doe**

Bij een stroomstoring ligt het schoolnetwerk een uur plat.

</div>
<div>

**Wij doen, daarna jij**

Een hacker verandert de openingstijden op de site van een sportschool.

Een virus komt binnen via een fout in het besturingssysteem en zet alle bestanden van de bibliotheek op slot.

</div>
</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:26 tot 0:32). Ik doe het eerste geval voor op het bord en zeg hardop: "Wat is er mis? Kan niemand erbij: beschikbaarheid. Waar zit de zwakke plek? De stroom is hardware: fysieke laag."
Tweede geval doen we samen: de klas zegt het antwoord en ik schrijf het op. Loopt iemand vast, dan help ik met een vraag: "Wat weet je nu al?" Antwoord: integriteit, toepassingslaag.
Het derde geval doen de leerlingen alleen (jij doet): ze schrijven twee woorden op het wisbordje, eigenschap en laag, en houden het tegelijk omhoog. Antwoord: beschikbaarheid, logische laag (de fout zit in het besturingssysteem).
Wie fysieke laag schrijft, vergeet dat de computers zelf heel zijn: de fout zit in de software. Wie vertrouwelijkheid schrijft, vergeet dat de daders niet meelezen maar buitensluiten.
Heeft minder dan 80% het goed, dan doe ik opdracht 1 nog een keer met een ander geval uit het werkblad (opdracht 2, geval G). Pas daarna werken ze zelfstandig.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 2, 3. Vwo: 2 (G, H, K), 6d, 4ab
- Twee minuten alleen. Vast? Buur, dan ik
- Klaar? Begin aan opdracht 5
- Thuis havo: 5. Vwo: 4c, 5

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:32 tot 0:44). Begin pas als controle 5 goed ging.
Ik zeg wat er op de slide staat, zeg dat de eerste twee minuten iedereen alleen werkt, en wijs de timer aan.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 4 of 5 onder de 80% bleef, werkt eerst met mij aan geval G tot en met I. Daarna vraag ik bij opdracht 2 "Wat is je volgende stap?" en bij 3 en 4 "Hoe controleer je dat?". Een computer is niet nodig.
Vwo doet in de les opdracht 2 G, H en K, dan 6d, dan 4a en 4b (samen ongeveer 11 minuten).
Huiswerk: opdracht 5 (alle leerlingen, ongeveer 10 minuten); vwo ook opdracht 4c (ongeveer 4 minuten).
-->

---

# Wat neem je mee uit deze les?

1. Een leerling leest alle e-mailadressen in het beheerdersscherm. Welke eigenschap?
2. Een server staat in de kelder. Bij hoogwater gaat hij kapot. Zeg in één zin: welke laag, welke eigenschap, waarom?
3. Wat snap je nog niet?

<!--
EXIT-TICKET (0:44 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 vertrouwelijkheid (doel 1; toepassingslaag als je de laag wilt vragen). 2 fysieke laag (de server is hardware), beschikbaarheid (niemand komt erbij) (doel 2 en 3).
Na de les noteer ik per antwoord het percentage. Is bij vraag 2 minder dan 80% goed, dan begin ik E2.2 met één minuut lagen ophalen.
-->

---
layout: end
---

# Hoe houd je pakketjes geheim?

Volgende les: versleuteling

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op E2.2. Op open wifi kan een vreemde meekijken. Je hebt geen invloed op de wifi, wel op wat er in het pakketje zit.
-->
