---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "E1.1 Een computer in lagen: van app tot chip"
info: Informatica havo/vwo, domein E Architectuur, subdomein E1 Decompositie.
layout: cover
---

# Een computer in lagen

Wat zit er onder je app?

<!--
Les E1.1. Volgende les: E1.2 Processor en geheugen. Eerste les van het domein Architectuur.
Klaarleggen: wisbordjes en stiften, per tweetal een set van twaalf kaartjes (de losse kaartjesbladzijde; geknipt), werkblad (pas uitdelen bij slide 6), exit-tickets.
Dit is de les die de woorden vastlegt voor het hele domein: fysieke laag, logische laag, toepassingslaag.
-->

---
clicks: 1
---

# Waar staat x = 5 in de computer?

Je typte dit bij het programmeren.

<Keuze :opties="['Op het scherm', 'In het geheugen', 'In het toetsenbord', 'In Python zelf']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.2: een variabele is een vakje in het geheugen.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Wie A kiest, verwart wat je ziet met wat er bewaard wordt: print toont, het geheugen bewaart.
Wie D kiest, ziet Python als plek. Python is een programma dat de computer draait; de waarde staat in het geheugen.
Tweede vraag mondeling, uit C4.1: "Een byte heeft acht bits. Wat is het grootste getal dat erin past?" (255). Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
Ik zeg erbij: "Het geheugen is een onderdeel van de computer dat je kunt aanraken. Vandaag kijken we wat er allemaal nog meer in zit."
-->

---
layout: default
---

# Wat gaan we de komende lessen doen?

- Vandaag: wat zit waar in een computer
- Daarna: de onderdelen van binnen
- Dan: het besturingssysteem en vertalen
- Tot slot: netwerk en web

<!--
OVERZICHT (binnen de drie minuten van het begin, een halve minuut). Dit is de eerste les van unit E1.
Ik zeg: "Vandaag leggen we de woorden vast. Daarna kijken we naar de onderdelen van binnen, dan naar het besturingssysteem en hoe een programma wordt vertaald, en tot slot hoe computers met elkaar praten. Steeds kijken we per laag."
-->

---
layout: statement
---

# Wat heeft wat nodig?

Leg met je buur de kaartjes in rijen. Onderaan ligt wat niets anders nodig heeft.

<!--
ONTDEKKEN (0:03 tot 0:06). Ik deel de kaartjes uit, één set per tweetal. Ik zeg alleen de regel:
"Onderaan ligt wat niets anders nodig heeft. Bovenaan ligt wat alles eronder nodig heeft. Je mag rijen maken. Je hebt drie minuten."
Ik zeg nog niets over lagen, hardware of software. Loop rond en vraag: "Heeft Minecraft Windows nodig, of Windows Minecraft?"
Vraagt iemand wat een stuurprogramma is: "een klein programma dat weet hoe één onderdeel werkt, bijvoorbeeld de printer". Meer niet.
Verwacht: sommigen maken twee rijen (onderdelen en programma's), anderen vier. Beide zijn goede vondsten, die bespreken we straks.
-->

---
clicks: 3
---

# Onderaan ligt wat niets anders nodig heeft

<KaartSortering />

<!--
ONTDEKKEN (0:06 tot 0:12). Eerst laat ik twee tweetallen hun stapel noemen, dan klik ik.
Klik 1: de onderste rij, alles wat je kunt aanraken. Klik 2: de rij daarboven. Klik 3: de bovenste rij.
Vragen: "Waarom ligt Windows onder WhatsApp?" (WhatsApp heeft een besturingssysteem nodig om te draaien, andersom niet.) "Waarom ligt de processor onder Windows?" (Windows is een programma, een programma moet ergens draaien.)
Als een tweetal twee rijen had: "Wat is het verschil tussen Windows en WhatsApp? Wat doet Windows voor WhatsApp?" Zo komen we bij de derde rij.
Nog geen namen. Een leerling zegt in eigen woorden wat de drie rijen zijn.
Zegt iemand dat de processor de accu nodig heeft? Goed gezien. Vraag: "Kun je ze allebei aanraken?" Dan mogen ze in dezelfde rij.
-->

---

# Een computer bestaat uit drie lagen

<KaartSortering namen klaar />

<div class="les-bijschrift">

In het examenprogramma heten ze fysiek, logisch en toepassingen.

</div>

<!--
ONTDEKKEN, NAMEN (0:12 tot 0:14). Nu krijgt de stapel zijn naam. Ik lees de drie lagen van onder naar boven voor:
Fysieke laag: wat je kunt aanraken. Logische laag: de software die de onderdelen aanstuurt. Toepassingslaag: de programma's waar jij zelf mee werkt.
Dit zijn de woorden die we de rest van het domein gebruiken. Schrijf ze op.
Jouw eigen Python-programma uit D1 hoort in de toepassingslaag. Thonny ook.
Stuurprogramma: een klein programma dat weet hoe één onderdeel bediend wordt (ook wel driver).
In het examenprogramma staan dezelfde drie lagen als fysiek, logisch en toepassingen. Wat erbij hoort: fysiek is werkgeheugen, processor, achtergrondgeheugen (opslag), rand- en netwerkapparaten en de verbindingen ertussen. Logisch is het besturingssysteem, de talen en compilers (E1.5), het DBMS en het netwerk (E1.4, E1.6). Toepassingen zijn toepassingsprogramma's, databases en webdiensten. Alleen noemen, uitleggen komt later.
Ik zeg één zin: "Er bestaan ook andere indelingen in lagen, bijvoorbeeld voor netwerken. Die komen later; deze drie gebruiken we steeds."
Nog niet: wat een besturingssysteem precies doet (E1.4).
Nu deel ik het werkblad uit. Niet eerder: de namen van de lagen staan erop.
Vul nu 1b en 1c in; dat kost een minuut.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Elk voorbeeld in zijn laag indelen
- De laag tussen Word en opslagchip aanwijzen
- Bepalen welke laag verandert bij een aanpassing

</Stagger>

<!--
DOELEN (0:14 tot 0:15). De doelen komen na de stapel: de leerlingen hebben de lagen net zelf gevonden.
Waarom dit ertoe doet: bij elk apparaat weet je daarmee waar je moet zoeken als iets niet werkt, en wat je moet vervangen om iets te verbeteren.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria voor het exit-ticket.
Elk doel komt terug: doel 1 bij de wisbordvraag hierna, doel 2 bij de reis van Opslaan, doel 3 bij de snellere processor, alle drie in het exit-ticket.
-->

---
clicks: 1
---

# In welke laag zit de camera-app?

<Keuze :opties="['In de fysieke laag', 'In de logische laag', 'In de toepassingslaag', 'In geen enkele laag']" :goed="2" />

<!--
CONTROLE 1 (0:15 tot 0:17). De bordjes gaan tegelijk omhoog. Doel 1.
Goed: C. De app is een programma waar jij mee werkt.
Wie A kiest, denkt "de camera" en "de camera-app" is hetzelfde. Ik laat het verschil zien: de camera is het onderdeel (fysiek), de app is het programma dat de camera gebruikt.
Wie B kiest, rekent alle software tot de logische laag. Ik vraag: "Werkt de camera-app direct met de camera, of via iets anders?" Straks zien we dat het via het besturingssysteem gaat.
Heeft minder dan 80% het goed, dan doe ik nog twee voorbeelden op het bord (Spotify, de accu) voordat ik verderga.
Meteen daarna, duim omhoog of omlaag: "Is Windows een voorbeeld van de fysieke laag?" (nee)
-->

---
clicks: 6
---

# Een vraag gaat omlaag, het antwoord omhoog

<Lagenreis />

<!--
VOORDOEN (0:17 tot 0:23). Bij elke klik hoort één denkstap, die ik hardop zeg. Voor klik 2 stel ik de voorspelvraag: "Praat Word nu rechtstreeks met de opslagchip?" Twee leerlingen gokken, dan klik ik.
Beginstand: "Ik typ een werkstuk. Alles gebeurt in de toepassingslaag: dat is Word."
Klik 1: "Ik klik op Opslaan. Word weet dat het bestand bewaard moet worden, maar Word weet niet hoe een opslagchip werkt."
Klik 2: "Dus Word vraagt het aan de laag eronder: het besturingssysteem. Dat is de logische laag. De vraag gaat omlaag."
Klik 3: "Het besturingssysteem weet hoe deze chip werkt en stuurt hem aan. Nu zijn we bij de fysieke laag."
Klik 4: "De chip schrijft de bits. Nu is je werkstuk blijvend opgeslagen, ook als de computer uitgaat."
Klik 5: "Het antwoord gaat omhoog: gelukt. Eerst naar de logische laag."
Klik 6: "Dan naar Word. Word laat zien: opgeslagen. Jij hebt van al die lagen niets gemerkt."
Ik zeg steeds: "Elke laag praat alleen met de laag onder zich en de laag boven zich."
De klas let op: welke laag geeft de vraag door, en in welke richting gaat de pijl. Na klik 6 verklaart een leerling (naamstokje) waarom Word nooit rechtstreeks met de chip praat; een tweede leerling zegt het in eigen woorden na.
Dit zijn de rijen van de stapel van slide 5, nu als stappen van één actie.
-->

---
clicks: 1
---

# Welke software praat met de opslagchip?

<Keuze :opties="['Word zelf', 'Het besturingssysteem', 'De gebruiker', 'Het scherm']" :goed="1" />

<!--
CONTROLE 2 (0:23 tot 0:25). Doel 2.
Goed: B. Word vraagt, het besturingssysteem stuurt de chip aan.
Wie A kiest, slaat de logische laag over. Dan ga ik terug naar de reis: "Waar ging de vraag naartoe na Word?"
Wie C kiest, bedoelt de persoon. Jij zit boven de toepassingslaag en praat alleen met de app.
Wie D kiest, verwart het scherm met de chip. Het scherm is een fysiek onderdeel, geen software.
Nieuw geval, op de wisbordjes: "Je speelt een liedje af in Spotify. Welke laag zit tussen Spotify en de luidspreker?" Goed: de logische laag.
Heeft minder dan 80% het goed, dan speel ik de reis nog één keer af en noemt de klas bij elke klik hardop de laag.
Meteen daarna, duim omhoog of omlaag: "Is WhatsApp een voorbeeld van de logische laag?" (nee)
-->

---
clicks: 3
---

# Vaak kun je één laag veranderen

<Stagger :at="1">

- Nieuw spel installeren: toepassingslaag
- Update van Android: logische laag
- Meer werkgeheugen: fysieke laag

</Stagger>

<!--
UITLEG stap 3 (0:25 tot 0:27). Eén nieuw idee: vaak kun je één laag veranderen zonder de rest aan te passen, omdat de lagen alleen met hun buren praten.
Per klik zeg ik: "Wat verandert? Wat moet blijven werken?" Bij het nieuwe spel: alleen de toepassingslaag verandert; de telefoon zelf niet.
Een vergelijking: je verwisselt je telefoonhoesje. De telefoon merkt het niet. Dat kan alleen omdat het hoesje en de telefoon een duidelijke afspraak hebben over de vorm.
Zo kan één app op honderden verschillende telefoons draaien: de logische laag verbergt de verschillen. (Vwo, opdracht 5.)
Nog niet: wat er misgaat als de nieuwe laag niet aansluit op de oude (versies, compatibiliteit).
Vraagt iemand of dat altijd kan? Nee: een app voor Android werkt niet op iOS. Vwo zoekt dat uit in opdracht 5b.
-->

---
clicks: 1
---

# Een snellere processor: welke laag verandert?

<Keuze :opties="['De fysieke laag', 'De logische laag', 'De toepassingslaag', 'Alle drie']" :goed="0" />

<!--
CONTROLE 3 (0:27 tot 0:29). Doel 3.
Goed: A. De processor is een onderdeel dat je kunt aanraken.
Wie D kiest, denkt dat alles meeverandert. Ik vraag door: "Moet WhatsApp opnieuw geïnstalleerd worden?" Nee, de app werkt gewoon sneller.
Wie B kiest, denkt dat het besturingssysteem de snelheid bepaalt. Het besturingssysteem gebruikt de processor, maar de processor zelf is hardware.
Wie C kiest, bedoelt dat apps sneller worden. Dat klopt voor jou, maar de verandering zit in het onderdeel.
Mondelinge vervolgvraag: "En als je een nieuwe versie van de camera-app downloadt?" Alleen de toepassingslaag.
-->

---
layout: default
class: cols-2-slide
---

# Samen: een pinautomaat in drie lagen

Werkblad opdracht 2. Fysiek, logisch of toepassing?

<div class="cols-2">
<div>

1. Toetsenpaneel
2. Menu "Kies je bedrag"
3. Stuurprogramma van de kaartlezer

</div>
<div>

4. Kaartlezer
5. Besturingssysteem van de automaat
6. Scherm

</div>
</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:29 tot 0:35). Werkblad opdracht 2. Ik doe, wij doen, jij doet.
Ik doe nummer 1: "Een toetsenpaneel kan ik aanraken, dus fysieke laag." En nummer 2: "Een menu is een programma waar de klant mee werkt: toepassingslaag."
Wij doen nummer 3 en 4: de klas zegt de laag, ik schrijf op het bord. Loopt iemand vast, dan help ik met een vraag: "Wat weet je nu al?" Bij 3: "Het stuurprogramma is software die de kaartlezer aanstuurt, dus logische laag."
Jij doet 5 en 6 alleen.
CONTROLE 4, schrijven en tonen: "Nummer 5, welke laag?" Goed: logische laag. En daarna nummer 3: logische laag. Wie bij 3 fysiek schrijft, ziet "kaartlezer" en "stuurprogramma van de kaartlezer" als hetzelfde.
Antwoorden: 1 fysiek, 2 toepassing, 3 logisch, 4 fysiek, 5 logisch, 6 fysiek.
Hebben leerlingen nummer 3 en 5 voor minder dan 80% goed, dan begint havo opdracht 4 klassikaal (de reis van de foto, stap 1 tot 3). Vwo ziet slide 9 nog eens en de klas noemt bij elke klik de laag.
Wie klaar is, zoekt één onderdeel dat je in twee lagen kunt verdedigen, met een reden.
-->

---

# Nu jij: werk alleen verder

- Havo: opdracht 3 en 4
- Vwo: opdracht 5 en 3b
- De eerste twee minuten werk je alleen
- Vast? Hint, dan je buur, dan ik

Thuis: opdracht 6 en wat niet af is. Klaar? Begin alvast.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 3 en 4 goed gingen (ongeveer 80%).
Ik zeg wat er op de slide staat en wijs de timer aan. Opdracht 6 is voor iedereen huiswerk.
Wie bij controle 3 of 4 onder de 80% zat, werkt eerst met mij aan opdracht 2. Ik vraag bij opdracht 4 "Wat is je volgende stap?" en bij opdracht 3 "Hoe controleer je dat?".
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Havo: opdracht 3 kost ongeveer 5 minuten, opdracht 4 ongeveer 4. Vwo: opdracht 5 ongeveer 5, opdracht 3b ongeveer 1. Wie een controlevraag miste, begint met heel opdracht 3.
Opdracht 6 is huiswerk. Alles is op papier, geen computer nodig.
-->

---

# Wat neem je mee uit deze les?

Schrijf op een briefje, met je naam erop.

1. Noem een voorbeeld uit elke laag
2. Welke laag zit tussen Word en de opslagchip?
3. Je koopt meer opslag. Welke laag verandert?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Vraag 2 lees ik voor als: "Word slaat een bestand op. Welke laag zit tussen Word en de opslagchip?"
Antwoorden: 1 bijvoorbeeld processor, Android, WhatsApp (doel 1). 2 de logische laag, het besturingssysteem (doel 2). 3 de fysieke laag (doel 3).
Ik sorteer de briefjes na de les op vraag 2 en noteer per antwoord het percentage: wie "geen" of "toepassing" zegt, ziet de reis nog niet. Is minder dan 80% goed bij vraag 2, dan speel ik aan het begin van E1.2 de reis in één minuut opnieuw af.
-->

---
layout: end
---

# Wat doet de processor eigenlijk?

Volgende les: processor en geheugen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op E1.2. We hebben nu één blokje in de fysieke laag gezien zonder erin te kijken. Volgende les openen we de processor en het geheugen.
-->
