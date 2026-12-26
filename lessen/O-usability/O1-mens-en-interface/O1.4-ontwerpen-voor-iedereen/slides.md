---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "O1.4 Toegankelijk ontwerpen voor iedereen"
info: Informatica havo/vwo, keuzethema O Usability, subdomein O1 Gebruikersinterfaces.
layout: cover
---

# Toegankelijk ontwerpen voor iedereen

Wat als niet iedereen ziet wat jij ziet?

<!--
Les O1.4. Vorige les: O1.3 Snel de juiste knop raken (Fitts en Hick). Volgende les: O2.1 Een gebruikerstest opzetten.
Klaarleggen: wisbordjes en stiften, werkblad O1.4 (één per leerling), exit-tickets.
Open de dia's in het venster dat de klas ziet: slide 3 gebruikt kleurfilters en heeft een goede projector nodig.
-->

---
clicks: 1
---

# Een formulier toont een fout alleen met een rood randje

Welke vuistregel wordt het meest overtreden?

<Keuze :opties="['Regel 1: laat zien wat er gebeurt', 'Regel 4: doe overal hetzelfde', 'Regel 9: help bij fouten', 'Regel 10: geef hulp']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit F1.2: de vuistregelkaart mag erbij. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: C. Een rood randje zegt niet wat er mis is en wat je kunt doen.
Wie A kiest: het scherm laat wel iets zien, maar niet wat er mis is.
Tweede vraag, mondeling, uit C4.4: "Een kleur op een scherm is een mengsel van drie getallen. Welke drie?" (rood, groen en blauw). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Dat heb ik straks bij de kegeltjes.
Vervolgvraag, nog zonder antwoord: "Wie ziet dat rode randje niet?" Ik laat de vraag even hangen en kom er op slide 3 op terug.
-->

---
clicks: 3
---

# Hoeveel treinen zijn te laat? Schrijf op.

<KleurBord />

<!--
ONTDEKKEN (0:03 tot 0:08). Het bord staat op klik 0. De klas schrijft het aantal op het wisbordje en houdt het omhoog (3).
Klik 1: "Zo ziet iemand zonder werkende M-kegeltjes het bord (een benadering)." De klas schrijft opnieuw en houdt het omhoog. Het wordt veel lastiger: alleen licht en donker verschillen nog.
Klik 2: grijstinten, zoals een zwart-wit print of een scherm in fel zonlicht. Nu is het echt een gok.
Klik 3: dezelfde grijstinten, maar nu staan er tekst en een vorm bij de kleur. Wie kan het nu wel zien?
De klas let op wat er tussen klik 0 en klik 1 verandert; een leerling (naamstokje) verklaart waarom het bord ineens zo lastig te lezen is.
Vragen die helpen: "Wat veranderde er tussen klik 0 en klik 1?" "Wat stond er op het bord behalve kleur?" (niets: alleen kleur).
Ik zeg nog niet "kleurenblind" of "contrast": eerst laten merken dat de informatie verdween. Bij klik 2 hebben rood en groen precies dezelfde grijswaarde: dan is er niets meer om op af te gaan.
-->

---
layout: statement
build: words
---

# Zeg nooit <Marker>alleen met kleur</Marker> wat iets betekent

<!--
ONTDEKKEN (0:08 tot 0:09). De ontdekking in één zin, nu krijgt het een naam. Een leerling zegt het eerst in eigen woorden.
Ik vraag: "Wie heeft dit weleens meegemaakt zonder kleurenblind te zijn?" Zonlicht, nachtstand, een oud scherm, een zwart-wit print.
Verbinding: het rode randje van slide 2 is hetzelfde probleem.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen waarom iemand rood en groen verwart
- Met een getal beoordelen of tekst leesbaar is
- Een aanpassing noemen en wie die helpt

</Stagger>

<!--
DOELEN (0:09 tot 0:10). Waarom dit ertoe doet: wat voor jou vanzelf werkt, werkt niet voor iedereen, en bijna iedereen zit weleens in zo'n situatie.
Elk doel komt terug: doel 1 bij controle 1, doel 2 bij controle 2 en 4, doel 3 bij controle 3 en 5 en in het exit-ticket.
-->

---
clicks: 2
---

# Hoe kunnen twee kleuren er hetzelfde uitzien?

<KegelBeeld />

<!--
UITLEG stap 1 (0:10 tot 0:13). Eén nieuw idee: je ziet kleur doordat drie soorten kegeltjes samen een verschil meten.
Verbinding: je weet uit C4.4 dat een scherm kleuren mengt uit rood, groen en blauw. Je oog doet iets vergelijkbaars: L (lang), M (middel) en S (kort).
Klik 0: twee lampjes. De klas let op welk lampje bij L of bij M het grootst is; na klik 2 verklaart een leerling waarom het verschil weg is. De klas voorspelt: "Wat gebeurt er als de M-kegeltjes niet werken?" Wisbordje: dezelfde kleur of een andere?
Klik 1: de hersenen vergelijken L en M. Bij rood is L groter, bij groen is M groter. Dat verschil is "rood" tegenover "groen".
Klik 2: zonder M blijft alleen L over. Beide lampjes geven hier 70. Het verschil is weg.
Ik zeg eerlijk dat de getallen zijn gekozen om het idee te laten zien. In het echt werkt het bij de meeste mensen met rood-groenkleurenblindheid niet zo zwart-wit: een soort kegeltje werkt anders of niet.
Nog niet in deze stap: andere vormen van kleurenblindheid, hoe de hersenen de signalen verwerken.
-->

---
clicks: 1
---

# Wat helpt iemand die rood en groen verwart?

<Keuze :opties="['Feller rood kiezen', 'Tekst of een vorm erbij zetten', 'Rood en groen omwisselen', 'De stippen groter maken']" :goed="1" />

<!--
CONTROLE 1 (0:13 tot 0:14). Doel 1. Wisbordjes, tegelijk omhoog, en dan pas klik ik.
Goed: B. Het verschil moet via een ander kanaal komen: tekst ("+8 min"), een vorm (driehoek), een plaats.
Wie A, C of D kiest: de leerling zoekt de oplossing in de kleur zelf. Terug naar slide 6, klik 2.
Zegt iemand "maak het groen donkerder"? Dat helpt een beetje, want licht en donker zie je nog wel. Maar je weet dan niet welke stip "vertraagd" betekent. Tekst of een vorm zegt het altijd.
Heeft minder dan 80% het goed, dan laat ik slide 3 klik 3 nog eens zien en vraag ik: "Wat staat er nu bij de kleur?"
-->

---
clicks: 5
---

# Welke teksten lees je goed? Schrijf op.

<ContrastRij :rijen="[
  { kleur: '#BBBBBB', achtergrond: '#FFFFFF' },
  { kleur: '#999999', achtergrond: '#FFFFFF' },
  { kleur: '#767676', achtergrond: '#FFFFFF' },
  { kleur: '#595959', achtergrond: '#FFFFFF' },
]" />

<!--
UITLEG stap 2 (0:14 tot 0:18). Eén nieuw idee: contrast is een getal, geen gevoel.
Voor de eerste klik: elke leerling schrijft op welke teksten (A tot D) goed te lezen zijn. De klas let op welke teksten het getal haalt; na klik 5 verklaart een leerling (naamstokje) waarom C net goed is. Een projector wast kleuren uit: dat zeg ik erbij.
Klik 1 tot 4 onthult de verhouding van A tot D. De verhouding is de helderheid van de lichtste kleur gedeeld door die van de donkerste kleur (met 0,05 erbij).
Klik 5 zet de grens erbij: 4,5 tegen 1 voor gewone tekst, 3 tegen 1 voor grote tekst (vanaf 24 px of 18,7 px vet). Bron: WCAG 2.2, W3C, 2023.
"C is net goed: 4,54. Maar die kleur op crème (#F5EFE0) is 3,96: de achtergrond telt mee."
In Nederland moeten overheidswebsites en -apps aan WCAG voldoen (zie het lesplan voor de bron).
Nog niet in deze stap: de formule zelf (vwo doet die op het werkblad), contrast van knoppen en pictogrammen (3 tegen 1).
-->

---
clicks: 1
---

# Welke tekst haalt de grens voor gewone tekst niet?

<Keuze :opties="['Grijs op wit, 4,48 : 1', 'Grijs op wit, 4,54 : 1', 'Grijs op wit, 7,0 : 1', 'Zwart op wit, 21 : 1']" :goed="0" />

<!--
CONTROLE 2 (0:18 tot 0:19). Doel 2. Wisbordjes, tegelijk omhoog.
Goed: A. 4,48 zit net onder 4,5. Wie B kiest, leest de grens verkeerd (vanaf 4,5 is goed).
Wie C of D kiest, denkt dat een hoger getal slechter is.
Vervolgvraag mondeling: "Tekst van 28 px, niet vet, met 3,5 : 1: haalt die de grens?" (ja, het is grote tekst: 3 tegen 1).
Heeft minder dan 80% het goed, dan laat ik slide 8 staan en zet ik de grens nog eens op het scherm.
-->

---
clicks: 4
---

# Wanneer heb jij zelf hulp van een ontwerp nodig?

<Onthul :kop="['Gaat over', 'Altijd', 'Een tijdje', 'Nu even']" :breed="[140, 200, 200, 230]" :rijen="[
  ['zien', 'blind', 'oogdruppels', 'zon op je scherm'],
  ['horen', 'doof', 'oorontsteking', 'lawaaiige trein'],
  ['bewegen', 'verlamde arm', 'arm in gips', 'kind op je arm'],
  ['denken', 'dyslexie', 'weinig geslapen', 'haast of stress'],
]" />

<!--
UITLEG stap 3 (0:19 tot 0:21). Eén nieuw idee: een beperking is niet alleen van een groep mensen, maar ook van een moment.
Na de laatste klik vraag ik: "Wie heeft deze week iets uit de laatste kolom meegemaakt?" Handen. De klas let op de kolom "Nu even"; een leerling (naamstokje) verklaart waarom dit ook voor jou geldt.
Bij elke klik hoort één rij. Ik zeg de vier groepen hardop: zien, horen, bewegen, denken. Bij denken: je werkgeheugen is klein (O1.2), bij haast is het nog kleiner.
Bron voor de indeling (altijd, tijdelijk, situatie): Microsoft Inclusive Design Toolkit, 2016. Bron: Microsoft Design (2016), Inclusive 101 Guidebook, Persona Spectrum, p. 42, https://inclusive.microsoft.design/, geraadpleegd 2026-12-08. Let op: in dat schema staan alleen aanraken, zien, horen en spreken; "denken" voegde Microsoft later toe.
Nog niet in deze stap: namen van aandoeningen of wat je wel of niet mag zeggen over mensen; houd het bij wat het ontwerp kan doen.
-->

---
clicks: 4
---

# Voor elke groep bestaat een aanpassing

<Onthul :kop="['Gaat over', 'Aanpassing']" :breed="[160, 720]" :rijen="[
  ['zien', 'Tekst bij elke afbeelding, contrast van 4,5 : 1'],
  ['horen', 'Ondertitels bij elke video'],
  ['bewegen', 'Knoppen van minstens 24 pixels, alles ook met het toetsenbord'],
  ['denken', 'Korte zinnen, laten herkennen in plaats van onthouden'],
]" />

<!--
UITLEG stap 3, vervolg (0:21 tot 0:23). Bij elke klik hoort één rij. Eerst laat ik de klas de rij voorspellen: "Wat zou jij hier doen?" Dan klik ik.
Zien: het tekstalternatief wordt voorgelezen door een schermlezer. Bewegen: knoppen van minstens 24 bij 24 CSS-pixels staan in WCAG 2.2 (criterium 2.5.8); denk aan de wet van Fitts uit O1.3: groter is makkelijker te raken. Let op: in O1.3 mat je in mm, hier staat het in CSS-pixels (een pixel op het scherm, ongeveer een kwart mm); de knop van 24 px is dus klein, ruwweg 6 mm. Denken: vuistregel 6 uit F1.2.
Ik zeg: dit zijn voorbeelden, geen volledige lijst. De hele lijst is WCAG, 86 criteria in versie 2.2, waarvan 55 op niveau A en AA. Bron: W3C, Web Content Accessibility Guidelines (WCAG) 2.2, https://www.w3.org/TR/WCAG22/, geraadpleegd 2026-12-08.
Ik vraag: "Welke van deze vier helpt jou ook weleens?" Drie leerlingen antwoorden.
-->

---
clicks: 1
---

# Waarom helpen ondertitels ook wie goed hoort?

<Keuze :opties="['Ze zijn gratis', 'Ze zien er mooi uit', 'Soms is het te druk of moet het stil zijn', 'Ze maken de video korter']" :goed="2" />

<!--
CONTROLE 3 (0:23 tot 0:24). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: C. Een aanpassing voor de een is een gemak voor de ander, omdat iedereen weleens in zo'n situatie zit.
Wie A, B of D kiest: de leerling ziet nog geen verband met de situatie. Terug naar slide 10, de kolom "Nu even".
Vraag door: "Noem een ander voorbeeld uit de tabel." (contrast in zonlicht, grote knoppen met één hand).
-->

---
clicks: 4
---

# Drie vragen voor elk scherm

<ScherCheck />

<!--
VOORDOEN, hardop denken (0:24 tot 0:28). Eén klik per denkstap. Het scherm: een bestelscherm voor een treinkaartje.
Vóór klik 1: "Ik kijk eerst naar het hele scherm. Ik zie een veld met een rood randje."
Klik 1: "Vraag 1: wat als de kleur wegvalt? Het rode randje is dan grijs, en er staat niets bij wat zegt dat het fout is. Probleem: kleur is de enige boodschapper."
Klik 2: "Vraag 2: is de tekst donker genoeg? De woorden Naam en Reisdatum zijn lichtgrijs, ongeveer 2,3 tegen 1. Dat is onder de 4,5. Probleem."
Klik 3: "Vraag 3: kan ik alles goed raken? De knop Koop is 14 pixels hoog. Onder de 24. Met een trillende hand of in de trein mis je hem. Probleem."
Klik 4: "Verbeterd: een tekst bij de fout met een driehoek, donkere labels met 7 tegen 1, een grote knop."
Ik zeg bij elke klik de drie vragen mee met de klas. De goede vervolgvraag is steeds: "Wie heeft hier last van, en wanneer nog meer?"
-->

---
clicks: 1
---

# Grijze tekst op wit haalt 2,85 : 1. Wat doe je?

<Keuze :opties="['Een groter lettertype', 'Een andere lichte achtergrond', 'Meer kleur gebruiken', 'De tekst donkerder maken, tot minstens 4,5&nbsp;:&nbsp;1']" :goed="3" />

<!--
CONTROLE 4, wij doen (0:28 tot 0:30). Doel 2. Wisbordjes, tegelijk omhoog.
Goed: D. Een groter lettertype helpt pas vanaf 24 px (dan is 3 tegen 1 genoeg), en 2,85 haalt ook dan de 3 niet.
Wie A kiest: grote tekst heeft een lagere grens, maar 2,85 blijft eronder. Wie B of C kiest: de leerling kijkt niet naar de verhouding.
Heeft minder dan 80% het goed, dan laat ik slide 8 zien en kiezen we samen één kleur (#595959 geeft 7,0).
-->

---
clicks: 2
---

# Welke groep, en welke aanpassing?

1. Een video met spraak, zonder ondertitels
2. Een knop van 14 pixels in de hoek
3. Een grafiek met lijnen die alleen door kleur verschillen

<v-click>

Schrijf per geval op je wisbordje: zien, horen, bewegen of denken, en één aanpassing.

</v-click>

<v-click>

1: horen, ondertitels. 2: bewegen, een grotere knop. 3: zien, een andere lijnvorm of een label bij elke lijn.

</v-click>

<!--
CONTROLE 5, jij doet (0:30 tot 0:33). Dit zijn de gevallen van werkblad opdracht 1; het blad deel ik pas hierna uit. Eerst klik ik: de leerlingen schrijven per geval de groep en een aanpassing op, zelfstandig, 2 minuten. Loopt iemand vast, dan help ik met een vraag ("Wat mist de gebruiker hier precies?"). Op mijn teken tegelijk omhoog (dit is de controle voor het zelfstandig werken).
Met klik 2 toon ik de antwoorden. Meerdere aanpassingen zijn goed, zolang de groep klopt.
Wie bij 3 "horen" schrijft, kijkt naar het soort informatie (een lijn) en niet naar wie het niet ziet.
Ik ga pas door naar het zelfstandig werken als ongeveer 80% de groep en de aanpassing goed heeft. Anders los ik geval 3 samen met de klas op.
-->

---

# Werk nu zelf verder op het werkblad

- Havo maakt nu opdracht 2 en 4.
- Vwo maakt nu opdracht 3 en 4.
- Werk eerst twee minuten alleen.
- Vast? Lees een hint, vraag je buur.

Thuis havo: 6. Thuis vwo: 5. Ook wat niet af is. Klaar? Opdracht 7.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:45). Begin pas als controle 5 goed ging. Ging die niet goed, doe dan eerst geval 3 klassikaal.
Ik deel het werkblad uit, noem de route en zet de timer aan. De eerste twee minuten werkt iedereen alleen. Vast? Eerst een hint onderaan het werkblad, dan de buur, dan ik.
Havo: opdracht 2 (4 minuten) en 4 (7 minuten). Vwo: opdracht 3 (6 minuten) en 4 (5 minuten).
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 2. Daarna vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Huiswerk: havo opdracht 6 (de wet), vwo opdracht 5 (Python, computer nodig).
-->

---

# Wat neem je mee uit deze les?

1. Waarom zijn rood en groen soms niet te onderscheiden?
2. Grijze tekst heeft een contrast van 4,2 : 1. Goed voor gewone tekst? En voor grote?
3. Noem een aanpassing voor bewegen en wie die ook helpt.

Schrijf op een briefje met je naam.

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 (doel 1) twee kleuren geven bij het L-kegeltje hetzelfde signaal als het M-kegeltje niet werkt; je hebt dan geen verschil meer. 2 (doel 2) voor gewone tekst niet (onder 4,5), voor grote tekst wel (boven 3). 3 (doel 3) bijvoorbeeld een grotere knop; die helpt ook wie in de trein staat of een arm in het gips heeft.
Na de les noteer ik per antwoord het percentage goed en fout. Is minder dan 80% goed bij vraag 2, dan begin ik de volgende les met nog één contrastvraag op het bord.
-->

---
layout: end
---

# Werkt het ook echt voor iedereen?

Volgende les: een gebruikerstest opzetten

<!--
AFSLUITING (0:49 tot 0:50). Regels en getallen zeggen wat een ontwerp zou moeten kunnen. Of echte mensen het ook kunnen, zie je pas als je het ze laat doen. Dat is de gebruikerstest van O2.1.
-->
