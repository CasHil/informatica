---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "E2.1 Wat kan er misgaan? Bedreigingen"
info: Informatica havo/vwo, domein E Architectuur, subdomein E2 Security.
layout: cover
transition: slide-left
---

# Wat kan er misgaan?

Bedreigingen

<!--
Les E2.1. Vorige les: E1.9 (een app ontleden in lagen). Volgende les: E2.2 (versleuteling).
Klaarleggen: wisbordjes en stiften, werkblad E2.1 (één per leerling, opdracht 0 met de zes gevallen), exit-tickets.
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
- Dan: wachtwoorden, hashes en meer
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

Maak in tweetallen groepen. Geef elke groep een naam.

<!--
ONTDEKKEN (0:03 tot 0:07). De zes gevallen staan op het werkblad (opdracht 0). Ik lees ze kort voor.
Opdracht: "Welke gevallen horen bij elkaar? Maak groepen en geef elke groep een naam." Vier minuten, in tweetallen, op papier.
Ik zeg niets over geheim, juist of bereikbaar. Ik loop rond en noteer welke groepsnamen ik hoor. Die gebruik ik straks.
-->

---
clicks: 2
---

# Wat gaat er telkens mis?

<Gevallen />

<!--
ONTDEKKEN (0:07 tot 0:11). Bedien deze slide in het venster dat de klas ziet.
Eerst staan de zes gevallen door elkaar. Ik laat twee of drie tweetallen hun groepen noemen, in hun eigen woorden, en schrijf die woorden op het bord.
Klik 1: de kaartjes schuiven in drie groepen. Ik zeg waarop de klas let: welke kaartjes samen in een kolom komen. Ik vraag: "Klopt dit met jullie groepen? Wat hebben de twee kaartjes in een kolom gemeen?" Een leerling verklaart waarom de kaartjes zo schuiven.
Klik 2: de namen. Ik vraag eerst hoe de klas de groepen zelf zou noemen en geef daarna de vakterm.
Vertrouwelijkheid: iemand ziet iets wat hij niet mag zien. Integriteit: iets is veranderd. Beschikbaarheid: je komt er niet meer bij.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Benoemen: de eigenschap, op je wisbordje
- Aanwijzen: de laag, met reden erbij
- Indelen: een nieuw geval in één zin

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen bewust na het sorteren: de klas heeft de drie eigenschappen dan zelf gevonden.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: je kunt niets beveiligen als je niet weet wat er mis kan gaan. Elke maatregel in de volgende lessen is een antwoord op een van deze gevallen.
-->

---
clicks: 3
---

# Drie dingen moeten kloppen

<Stagger :at="1">

- Vertrouwelijkheid: alleen wie het mag, ziet het
- Integriteit: gegevens kloppen en blijven heel
- Beschikbaarheid: erbij kunnen als het nodig is

</Stagger>

<!--
UITLEG stap 1 (0:12 tot 0:13). Eén nieuw idee: de drie eigenschappen. Bij elke klik hoort één eigenschap, met het kaartje van net erbij: "Welk kaartje was dit?"
Ik noem de afkorting BIV (Beschikbaarheid, Integriteit, Vertrouwelijkheid) alleen als ezelsbruggetje; ze hoeven hem niet te kennen.
Bewust nog niet: hoe je ze beschermt. Dat komt in E2.2 en E2.3.
-->

---
clicks: 1
---

# Wat is hier geraakt?

Een leerling kopieert stiekem het toetsbestand. De docent kan er nog bij.

<Keuze :opties="['Beschikbaarheid', 'Vertrouwelijkheid', 'Integriteit', 'Alle drie']" :goed="1" />

<!--
CONTROLE 2 (0:13 tot 0:15). De bordjes gaan tegelijk omhoog.
Goed: B. Het bestand is niet veranderd (niet C) en de docent komt er nog bij (niet A), maar iemand ziet wat hij niet mag zien.
Wie A kiest, denkt dat "gestolen" hetzelfde is als "kwijt", maar een kopie laat het origineel staan. Ik vraag: "Kan de docent het bestand nog openen?"
Wie D kiest, vraag ik per eigenschap: "Wat is hier veranderd?" en "Kan hij er nog bij?"
Heeft minder dan 80% het goed, dan doe ik nog twee kaartjes van slide 5 hardop met de vraag "Welke eigenschap?" en ga ik pas daarna verder.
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
-->

---
clicks: 4
---

# Vier namen voor bedreigingen

<Stagger :at="1">

- Diefstal of verlies: fysieke laag
- Afluisteren van pakketjes: logische laag
- Overbelasting door nepverkeer: logische laag
- Misbruik van een fout: toepassingslaag

</Stagger>

<!--
UITLEG stap 3 (0:23 tot 0:24). Eén nieuw idee: de bedreigingen hebben namen. Bij elke klik wijs ik het kaartje van slide 9 aan.
Overbelasting kan door nepverkeer komen, maar ook door drukte die niemand bedoeld heeft. Alleen de naam, geen techniek.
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

Een schadelijk programma versleutelt alle bestanden van de bibliotheek.

</div>
</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:25 tot 0:31). Ik doe het eerste geval voor op het bord en zeg hardop: "Wat is er mis? Kan niemand erbij: beschikbaarheid. Waar zit de zwakke plek? De stroom is hardware: fysieke laag."
Tweede geval doen we samen: de klas zegt het antwoord en ik schrijf het op. Antwoord: integriteit, toepassingslaag.
Het derde geval doen de leerlingen alleen (jij doet): ze schrijven twee woorden op het wisbordje, eigenschap en laag, en houden het tegelijk omhoog. Antwoord: beschikbaarheid, logische laag (malware in het besturingssysteem).
Wie fysieke laag schrijft, vergeet dat de computers zelf heel zijn: het programma is het probleem. Wie vertrouwelijkheid schrijft, vergeet dat de daders niet meelezen maar buitensluiten.
Heeft minder dan 80% het goed, dan doe ik opdracht 1 nog een keer met een ander geval uit het werkblad (opdracht 2, geval G). Pas daarna werken ze zelfstandig.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 2 en 3. Vwo: 2 en 4
- Alleen. Eerste twee minuten: geen hulp
- Vast? Hulpkaart, je buur, dan ik
- Klaar? Begin aan het huiswerk

<Timer :minuten="13" />

<!--
ZELFSTANDIG WERKEN (0:31 tot 0:44). Begin pas als controle 5 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (begin aan het huiswerk).
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 4 of 5 onder de 80% bleef, werkt eerst met mij aan geval G tot en met I. Daarna vraag ik bij opdracht 2 "Wat is je volgende stap?" en bij 3 en 4 "Hoe controleer je dat?". Een computer is niet nodig.
Huiswerk: opdracht 5 (alle leerlingen, ongeveer 10 minuten); vwo ook opdracht 4c (ongeveer 4 minuten).
-->

---

# Wat neem je mee uit deze les?

1. Een leerling leest alle e-mailadressen in het beheerdersscherm. Welke eigenschap?
2. Een server staat in de kelder. Bij hoogwater is hij weg. Zeg in één zin: welke laag, welke eigenschap, waarom?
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
