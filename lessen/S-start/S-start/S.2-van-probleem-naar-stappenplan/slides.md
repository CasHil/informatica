---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "S.2 Van probleem naar stappenplan"
info: Informatica havo/vwo, startlessen leerjaar 4.
layout: cover
---

# Van probleem naar stappenplan

Zo vertel je een machine wat hij moet doen

<!--
Les S.2. Vorige les: wat is informatica (S.1). Volgende les: je eerste programma in Python (D1.1).
Klaarleggen: wisbordjes en stiften, werkblad S.2 (één per leerling), kladpapier, een stift voor mij als robot, exit-tickets. Geen computers nodig.
-->

---
clicks: 1
---

# Waarom kon een computer de puzzel van vorige les oplossen?

<Keuze :opties="['Hij snapt de puzzel', 'Hij volgt vaste stappen', 'Hij gokt slim', 'Hij kent het antwoord al']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit S.1: de wolf, de geit en de kool. Wisbordjes, tegelijk omhoog, dan klikken.
B: hij probeert volgens vaste stappen elke overtocht. Snappen hoeft niet.
Wie A of C kiest, denkt dat een computer inzicht heeft. Wie D kiest: "En bij een puzzel die niemand ooit heeft opgelost?" Vraag een leerling met B om de vier stappen van vorige les te noemen.
Brug naar vandaag: "Iemand moet die stappen opschrijven. Vandaag ben jij dat."
-->

---

# Schrijf op hoe ik dit huisje teken

<div class="huisje-rij">
<svg viewBox="0 0 200 220" class="huisje">
  <path d="M 30 210 V 100 H 170 V 210 Z M 30 100 L 100 20 L 170 100" />
</svg>
<div>

Schrijf in tweetallen op kladpapier, hoogstens zes zinnen.

Ik ben de robot. Ik doe precies wat er staat.

</div>
</div>

<style>
.huisje-rij { display: flex; gap: 70px; align-items: center; margin-top: 10px; }
.huisje { width: 240px; height: 264px; flex: none; }
.huisje path { fill: none; stroke: var(--c-forest); stroke-width: 7; stroke-linejoin: round; stroke-linecap: round; }
.huisje-rij p { font-size: var(--t-body-lg); }
</style>

<!--
ONTDEKKEN (0:03 tot 0:10). Twee minuten schrijven op kladpapier. Daarna ga ik met mijn rug naar het scherm staan: de robot kent de tekening niet.
Eén tweetal leest zin voor zin voor. Ik voer elke zin letterlijk uit op het bord, zo onhandig als de zin toelaat.
"Teken een vierkant": ik teken een piepklein vierkant in de hoek. "Zet er een dak op": ik schrijf het woord dak erboven, of ik vraag "wat is een dak?"
"Trek een lijn naar rechts": ik trek een lijn van een halve meter. "Nog een keer": ik vraag "wat nog een keer?"
Een tweede tweetal heeft intussen zijn zinnen verbeterd en leest dan voor. Het wordt beter, maar nog niet goed.
Ik lach mee, maar ik help niet: de robot vult nooit zelf iets in.
-->

---
layout: statement
build: words
---

# De robot doet wat er <Marker>staat</Marker>, niet wat je bedoelt

<!--
ONTDEKKEN (0:10 tot 0:12). Eerst de wisbordjes: "Wat moet er beter aan jullie zinnen? Schrijf één woord." Omhoog.
Ik verzamel op het bord. Ik verwacht: preciezer, hoe groot, waar, welke kant, volgorde.
Dan pas deze slide. "Een computer is net zo. Hij vult niets in, hij raadt niets, hij doet wat er staat."
Drie dingen die ik uit hun woorden haal en straks gebruik: alleen opdrachten die de robot kent, elke opdracht kan maar op één manier, en de volgorde telt.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Voorspellen waar de robot eindigt en kijkt
- Een stappenplan schrijven en verbeteren
- Een herhaling kort opschrijven met herhaal

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na het huisje: de leerlingen hebben net gevoeld waarom het precies moet. Per doel een werkwoord en hoe je het laat zien.
Waarom dit ertoe doet: volgende les schrijf je je eerste programma in Python. Dat is een stappenplan voor een computer, met dezelfde regels als vandaag.
-->

---

# Deze robot kent precies drie opdrachten

<RobotDemo start="C3" />

<!--
UITLEG stap 1 (0:13 tot 0:15). Bedien deze slide in het venster dat de klas ziet.
Eén nieuw idee: een stappenplan bestaat alleen uit opdrachten die de robot kent, onder elkaar, in volgorde.
Ik tik elke knop één keer aan en zeg wat er gebeurt. "vooruit: één vakje in de richting waarin hij kijkt. Niet twee, niet tot de rand."
"draai links en draai rechts: een kwartslag op zijn plek. Hij gaat niet opzij. Links en rechts zijn links en rechts van de robot, niet van jou."
Laat de klas voorspellen: "Hij kijkt nu omlaag. Ik tik draai links. Waar kijkt hij heen?" (naar rechts, voor de klas).
De vakjes hebben een naam zoals bij zeeslag: kolom A tot en met E, rij 1 tot en met 5.
-->

---
clicks: 5
---

# Ik splits het probleem en schrijf regel voor regel

<RobotSpoor opbouw :opdrachten="['vooruit', 'vooruit', 'draai rechts', 'vooruit', 'vooruit']" start="C1" doel="E3" />

<!--
VOORDOEN, hardop denken (0:15 tot 0:19). Eén klik per regel die ik schrijf. Bij elke regel zeg ik: "Waar staat hij? Waar kijkt hij heen? Wat moet er nu gebeuren?"
Start: "De vlag staat twee rijen hoger en twee kolommen naar rechts. Drie stukken: omhoog, draaien, naar rechts."
Klik 1: "Hij staat op C1 en kijkt omhoog, de goede kant. Eén vakje omhoog: vooruit."
Klik 2: "Hij staat op C2 en moet naar rij 3. 'Twee keer vooruit' kent hij niet, dus ik schrijf de regel nog een keer."
Klik 3: "Nu naar rechts. 'Ga naar rechts' kent hij niet. Eerst draaien: draai rechts. Hij blijft op C3."
Klik 4: "Hij kijkt naar rechts. Vooruit: hij staat op D3."
Klik 5: "Nog een keer vooruit. Hij staat op de vlag. Vijf regels, drie stukken."
Ik loop het stappenplan regel voor regel na en noem het vakje en de kijkrichting hardop. Haakt een leerling af, dan voer ik één regel opnieuw uit met een gum op het raster.
Vanaf klik 4 zegt de klas de regel voordat ik klik.
-->

---
clicks: 4
---

# De robot staat op B2. Waar eindigt hij?

<RobotSpoor :at="2" :opdrachten="['vooruit', 'draai rechts', 'vooruit']" start="B2">
  <Keuze :opties="['C3', 'B4', 'C4', 'C2']" :goed="0" />
</RobotSpoor>

<!--
CONTROLE 1, 1b en 1c (0:19 tot 0:21). Wisbordjes: de letter, tegelijk omhoog. Klik 1 laat het antwoord zien, klik 2 tot en met 4 voeren het stappenplan uit.
A: B2, vooruit naar B3, draaien op de plek, vooruit naar C3.
Wie B kiest, slaat het draaien over. Wie C kiest, denkt dat de robot bij draai rechts ook een vakje opschuift. Wie D kiest, draait eerst en vergeet de eerste regel.
CONTROLE 1b (wisbordje): "Is 'ga naar rechts' een opdracht die deze robot kent? Ja of nee." Goed: nee, draaien en lopen zijn twee opdrachten.
CONTROLE 1c (wisbordje): "Is 'ga naar de vlag' een stappenplan voor deze robot? Ja of nee." Goed: nee, een stappenplan bestaat alleen uit opdrachten die de robot kent.
Minder dan 80% goed: nog één op het bord vanaf A1 (vooruit, vooruit, draai rechts, vooruit: B3), leerlingen schuiven mee met een vinger op het werkblad.
-->

---
clicks: 5
---

# Lukt het Sam? Schrijf zijn eindvakje op.

<RobotSpoor :opdrachten="['vooruit', 'vooruit', 'draai links', 'vooruit', 'vooruit']" start="C1" doel="E3" />

<!--
UITLEG stap 2 en CONTROLE 2 (0:21 tot 0:24). Eén nieuw idee: de robot merkt een fout niet. Hij voert alles uit en eindigt gewoon ergens anders.
Eerst voorspellen op het wisbordje: "Komt de robot op de vlag? Schrijf ja of nee, en het vakje waar hij eindigt." Dan pas klikken, één klik per regel.
Hij eindigt op A3. "Zei de robot dat er iets mis was? Nee. Hij deed precies wat er stond."
Ik zeg waarop de klas let: waar de robot kijkt na elke regel. Na de laatste klik verklaart een leerling waar het misging.
Laat nog niet zeggen welke regel fout is: dat is de volgende slide.
-->

---
clicks: 1
---

# Welke regel moet Sam verbeteren?

<RobotSpoor :at="-9" :opdrachten="['vooruit', 'vooruit', 'draai links', 'vooruit', 'vooruit']" start="C1" doel="E3">
  <Keuze :opties="['Regel 1', 'Regel 3', 'Regel 4', 'Regel 5']" :goed="1" />
</RobotSpoor>

<!--
CONTROLE 3 (0:24 tot 0:26). Wisbordjes, tegelijk omhoog, dan klikken.
B: regel 3 moet draai rechts zijn. Alles daarna klopt, maar gaat door die ene regel de verkeerde kant op.
Wie C of D kiest, wijst de plek aan waar je het ziet misgaan, niet de plek waar het misgaat. "Zoek de eerste regel waarna de robot niet meer staat of kijkt zoals jij bedoelde."
Zo spoor je een fout op: voer het stappenplan zelf uit, regel voor regel, en kijk waar het afwijkt van wat je bedoelde.
-->

---

# Samen: breng de robot van A1 naar D4

<RobotDemo start="A1" doel="D4" />

<!--
BEGELEIDE INOEFENING, CONTROLE 4 en 5 (0:26 tot 0:32). Werkblad opdracht 1. Bedien deze slide in het venster dat de klas ziet.
Ik doe: ik splits hardop ("eerst omhoog naar rij 4, dan draaien, dan naar kolom D") en schrijf het eerste stuk op het bord: drie keer vooruit.
Wij doen: "Welke draai?" Iedereen schrijft links of rechts op het wisbordje. Goed: rechts.
Jij doet: het laatste stuk, alleen (opdracht 1b). Daarna ruilen met je buur (1c): de buur is de robot en schuift met een vinger over het raster, letterlijk.
Wisbordje: het aantal opdrachten in je stappenplan (1d). Goed: 7 (of 8 voor wie eerst draait en dan loopt, ook goed).
Ik tik één stappenplan van een leerling in. Daarna een van 8: "Twee stappenplannen, allebei goed."
Minder dan 80% goed: werkblad opdracht 2a samen voor we verder gaan.
-->

---
clicks: 12
---

# Teken eerst: welke figuur loopt de robot?

<RobotSpoor :opdrachten="['vooruit', 'vooruit', 'draai rechts', 'vooruit', 'vooruit', 'draai rechts', 'vooruit', 'vooruit', 'draai rechts', 'vooruit', 'vooruit', 'draai rechts']" start="B2" />

<!--
UITLEG stap 3 en CONTROLE 6 (0:32 tot 0:34). Eerst voorspellen: iedereen tekent de figuur op het wisbordje. Dan klik ik de twaalf regels door.
Een vierkant. "Kijk nu naar de lijst, niet naar het raster. Wat valt je op?" Drie regels komen vier keer terug. Ik zeg waarop de klas let: welke regels terugkomen. Een leerling verklaart waarom het een vierkant is.
"Ik heb geen zin om twaalf regels te schrijven. Hoe zou jij dit korter opschrijven?" Laat twee leerlingen een voorstel doen.
-->

---
clicks: 4
---

# Hetzelfde stuk vier keer: schrijf het één keer

<RobotSpoor per-ronde :herhaal="4" :opdrachten="['vooruit', 'vooruit', 'draai rechts']" start="B2" />

<!--
UITLEG stap 3 (0:34 tot 0:35). Eén nieuw idee: herhaling als afkorting. Eén klik per ronde.
"herhaal 4 keer, en dan ingesprongen wat er herhaald wordt. De robot doet precies hetzelfde als net: twaalf opdrachten. Jij schrijft er vier regels voor."
Het inspringen laat zien wat bij de herhaling hoort. Dat komt in Python precies zo terug.
Ik zeg er nog niet bij: herhalen tot iets waar is. Dat komt in D1.7. De herhaling van vandaag wordt in D1.8 een for-lus.
-->

---
clicks: 1
---

# Hoeveel opdrachten voert de robot uit?

```text
herhaal 3 keer:
    vooruit
    draai links
```

<Keuze :opties="['2', '3', '5', '6']" :goed="3" />

<!--
CONTROLE 7 en 7b (0:35 tot 0:37). Wisbordjes, tegelijk omhoog, dan klikken.
D: 3 rondes van 2 opdrachten is 6.
Wie A kiest, leest de herhaling niet mee. Wie B kiest, telt de rondes in plaats van de opdrachten. Wie C kiest, telt op in plaats van te vermenigvuldigen.
CONTROLE 7b (wisbordje): "Sam maakt er twee herhalingen van: herhaal 3 keer vooruit, en daaronder herhaal 3 keer draai links. Doet de robot nog hetzelfde? Ja of nee." Goed: nee. Ik schrijf beide stappenplannen op het bord. Nu loopt hij eerst drie vakjes rechtdoor en draait dan drie keer op zijn plek. Wat samen terugkomt, hoort onder één herhaal.
Minder dan 80% goed: ik schrijf de zes opdrachten uit op het bord en zet er haken om per ronde.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2, 3 en 4a
- Vwo: opdracht 4a, 5a, 5c en 5d
- Hoe: alleen, eerste twee minuten zonder hulp
- Vast? Lees een hint, dan je buur

Klaar? Opdracht 6. Thuis havo: 4b en 4c. Thuis vwo: 4b, 4c, 5b en 5e.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als controle 5 en 7 goed gingen. Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; wat niet af is, is huiswerk) en klaar (opdracht 6).
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Tip voor wie vastloopt: schuif met een gum als robot over het raster en zet een pijltje voor de kijkrichting.
Wat niet af is, is huiswerk: havo 4b en 4c, vwo 4b, 4c, 5b en 5e.
-->

---

# Laat zien wat je meeneemt

De robot staat op A1 en kijkt omhoog. Dit is zijn stappenplan:

```text
vooruit, draai rechts, vooruit, vooruit
```

1. Waar eindigt de robot, en waar kijkt hij heen?
2. De vlag staat op B3. Verbeter het stappenplan.
3. Schrijf korter met `herhaal`:<br>`vooruit, draai links, vooruit, draai links`

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
1: C2, hij kijkt naar rechts (doel 1).
2: vooruit, vooruit, draai rechts, vooruit. Regel 2 en 3 wisselen van plek (doel 2).
3: herhaal 2 keer: vooruit, draai links (doel 3).
Ik sorteer de briefjes na de les op vraag 2 en noteer het percentage per antwoord: wie daar vastloopt, zet ik bij het samenstellen van de tweetallen in D1.1 naast iemand die het had.
-->

---
layout: end
---

# Welke opdrachten kent een computer?

Volgende les: je eerste programma in Python

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op D1.1. Onze robot kent drie opdrachten. Python kent er meer, maar de regels blijven: alleen opdrachten die hij kent, precies opgeschreven, van boven naar beneden.
-->
