---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "S.1 Wat is informatica?"
info: Informatica havo/vwo, startlessen leerjaar 4.
layout: cover
---

# Wat is informatica?

Informatica zonder computer: kan dat?

<!--
Les S.1, de eerste les informatica. Volgende les: van probleem naar stappenplan (S.2).
Klaarleggen: wisbordjes en stiften, werkblad S.1 (één per leerling), kladpapier om in vier stukjes te scheuren, exit-tickets. Geen computers nodig.
-->

---

# Waar denk jij aan bij informatica?

Schrijf één woord op je wisbordje.

<!--
VOORKENNIS (0:00 tot 0:03). Iedereen schrijft één woord, op mijn teken tegelijk omhoog.
Ik lees een stuk of acht bordjes voor en turf op het bord in groepen: apparaten, programmeren, games en apps, iets anders.
Ik geef nog geen oordeel. "Aan het eind van de les vraag ik het nog een keer."
Daarna: "Wie kent het raadsel van de wolf, de geit en de kool?" Kenners verklappen niets: zij krijgen straks een moeilijkere vraag.
-->

---
clicks: 4
---

# Zo hangen de eerste lessen samen

<Stagger :at="1">

- Vandaag: een probleem oplossen zonder computer
- Ook vandaag: precies opschrijven wie waar staat, en een kaart tekenen
- Volgende les: een stappenplan voor een robot
- Daarna: zulke stappen in Python

</Stagger>

<!--
OVERZICHT (0:03 tot 0:04). Voorstructurering: wat de eerste twee lessen opleveren en hoe ze samenhangen. Eén klik per punt.
"Vandaag los je een puzzel op zonder computer, en je schrijft precies op waar alles staat. Volgende les schrijf je zelf een stappenplan voor een robot. Daarna volgt Python: zulke stappen voor een echte computer."
Daarna meteen door naar het raadsel.
-->

---

# Breng de wolf, de geit en de kool over

- De boer neemt hooguit één ding mee
- Alleen de boer kan varen
- Wolf en geit nooit samen zonder boer
- Geit en kool nooit samen zonder boer

<!--
ONTDEKKEN (0:04 tot 0:08). Een boer staat links van de rivier met een wolf, een geit en een kool. Alles moet naar rechts.
In tweetallen: scheur een blaadje in vier stukjes, schrijf er B, W, G en K op, leg een pen neer als rivier. Schuif en tel je overtochten. Drie minuten.
Ik loop rond en zeg niets over de oplossing. Wie vastzit: "Mag de boer ook iets terug meenemen?"
Wie het raadsel kent: "Vind een tweede oplossing die echt anders is."
-->

---

# Hoe krijg je alles naar de overkant?

<Rivier />

<!--
ONTDEKKEN (0:08 tot 0:12). Bedien deze slide in het venster dat de klas ziet.
Een tweetal dicteert zijn oplossing, ik klik. Tik op een dier of de kool om het in de boot te zetten, dan "Vaar over".
Laat eerst een fout toe (bijvoorbeeld eerst de wolf mee): de melding laat zien wat er wordt opgegeten. "Stap terug" en door.
De kortste oplossing heeft 7 overtochten: geit heen, leeg terug, wolf heen, geit terug, kool heen, leeg terug, geit heen.
Vraag daarna: "Wie had een andere oplossing?" (kool en wolf omgewisseld). Laat die ook zien als er tijd is.
-->

---
layout: statement
build: words
---

# Weet je zeker dat het niet <Marker>korter</Marker> kan?

<!--
ONTDEKKEN (0:12 tot 0:13). De vraag waar de rest van de les om draait. Laat hem even hangen.
"Jullie vonden 7. Niemand vond 5. Bewijst dat dat 5 niet kan?" Nee: misschien hebben we niet goed genoeg gezocht.
"Hoe kun je het zeker weten zonder eindeloos te proberen?" Laat twee leerlingen een idee noemen, reageer nog niet inhoudelijk.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een toestand van de puzzel opschrijven
- Een kaart van alle toestanden tekenen
- Uitleggen waarom een computer dit kan

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen na de puzzel: het woord "toestand" zegt nu iets. Per doel een werkwoord en hoe je het laat zien.
Waarom dit ertoe doet: informatica gaat niet over apparaten. Het gaat over een probleem zo precies beschrijven dat een machine die alleen stappen volgt het kan oplossen.
-->

---

# Een toestand zegt wie links staat en wie rechts

<div class="toestand-groot">WK | BG</div>

Links van de streep staan de wolf en de kool. Rechts staan de boer en de geit.

<div v-click>

Schrijf op je wisbordje de nieuwe toestand: de boer vaart alleen terug.

</div>

<style>
.toestand-groot {
  font-size: 96px;
  font-weight: 900;
  color: var(--c-forest);
  line-height: 1;
  margin: 18px 0 26px;
}
</style>

<!--
UITLEG stap 1 en CONTROLE 1 en 1b (0:14 tot 0:16). Eén nieuw idee: de toestand. Vier letters en een streep, meer is er niet nodig.
B is de boer, W de wolf, G de geit, K de kool. De streep is de rivier. De boot hoef ik niet te tekenen: die is waar de boer is.
"Alles wat voor de puzzel telt, staat hierin. De kleur van de boot niet, het weer niet."
Klik: iedereen schrijft de toestand na "de boer vaart alleen terug" op het wisbordje. Goed: BWK | G. Wie WK | BG schrijft, heeft de overtocht niet uitgevoerd. De volgorde van de letters maakt niet uit, ik houd B, W, G, K aan.
CONTROLE 1b (wisbordje): "Hoort de kleur van de boot bij de toestand? Ja of nee." Goed: nee. Alleen wat voor de regels telt, staat in de toestand.
Staat er links niemand, dan schrijf ik een streepje: - | BWGK.
-->

---
clicks: 1
---

# Welke toestand is niet veilig?

Onveilig: er wordt iets opgegeten.

<Keuze :opties="['WK | BG', 'G | BWK', 'WG | BK', 'BWG | K']" :goed="2" />

<!--
CONTROLE 2 (0:16 tot 0:18). Wisbordjes, tegelijk omhoog, dan klikken.
C: links staan wolf en geit zonder de boer.
Wie D kiest, ziet wolf en geit samen en vergeet dat de boer erbij staat. Wie A kiest, denkt dat de wolf de kool eet: terug naar de regels.
Minder dan 80% goed: nog twee toestanden op het bord (GK | BW en BGK | W), mondeling per rij.
-->

---
clicks: 5
---

# Ik probeer elke overtocht en teken wat veilig is

<ToestandKaart />

<!--
VOORDOEN, hardop denken (0:18 tot 0:23). Eén klik per denkstap.
Bij elke toestand zeg ik: "Waar is de boer? Wat kan hij meenemen? Is wat er dan ontstaat veilig?"
Start: "Ik begin met wat ik weet. Iedereen staat links: BWGK, streep, niemand."
Klik 1: "De boer is links. Hij kan niets, de wolf, de geit of de kool meenemen. Ik schrijf alle vier op, ook als ik denk dat ze fout zijn."
Klik 2: "Boer alleen weg: wolf, geit en kool blijven achter, mis. Wolf mee: geit en kool samen, mis. Kool mee: wolf en geit samen, mis. Alleen met de geit kan het: WK, streep, BG."
Klik 3: "De boer is rechts, met de geit. Met de geit terug ben ik weer bij het begin. Alleen terug geeft iets nieuws: BWK, streep, G. Veilig."
Klik 4: "De boer is links. Wolf mee: K, streep, BWG. Kool mee: W, streep, BGK. Allebei veilig. De kaart splitst."
Klik 5: "Nu jullie. Waar is de boer in K, streep, BWG? Wat kan hij meenemen? Wat is dan veilig?"
Vanaf klik 3 zegt de klas de drie zinnen mee.
Voor klik 2 eerst voorspellen: "Welke van deze vier zijn veilig?" Ik zeg waarop de klas let: de boer en wat er links en rechts achterblijft. Na klik 2 verklaart een leerling waarom drie van de vier niet veilig zijn. Dan klikken.
Bij klik 3: een lijn is een overtocht en je kunt hem heen en terug varen. Terug naar het begin teken ik niet opnieuw.
Bij klik 5 stop ik. De vraag op de volgende slide is de volgende stap van de kaart.
-->

---
clicks: 1
---

# Bij K | BWG: welke overtocht terug is niet veilig?

<Keuze :opties="['Boer alleen', 'Boer met wolf', 'Boer met geit', 'Alle drie veilig']" :goed="0" />

<!--
CONTROLE 3 en 3b (0:23 tot 0:25). De boer staat rechts met de wolf en de geit. Wisbordjes.
A: vaart hij alleen, dan blijven wolf en geit samen achter (BK | WG).
B is veilig, maar brengt je terug naar BWK | G. C is veilig en nieuw: BGK | W.
Wie D kiest, kijkt alleen naar de kant waar de boer aankomt. Zeg: "Kijk naar de kant waar de boer wegging."
CONTROLE 3b (wisbordje): "De boer staat links. Is 'alleen de wolf naar rechts' een overtocht? Ja of nee." Goed: nee, alleen de boer kan varen.
Minder dan 80% goed: de drie overtochten op het bord uitschrijven voor we naar het werkblad gaan.
-->

---
clicks: 1
---

# Samen: maak de kaart af op het werkblad

Opdracht 1. Probeer bij elke toestand alle overtochten. Teken alleen wat veilig is.

Klaar? Opdracht 2f.

<div v-click>

Hoeveel toestanden heeft jouw kaart? Schrijf het getal op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:25 tot 0:31). Het begin van de kaart staat al op het werkblad.
Ik doe: vanaf K | BWG op het bord, met de drie zinnen (de overtocht van controle 3). Wij doen: W | BGK, de klas zegt het mee. Jij doet: de rest, tot iedereen rechts staat.
Klik als de meesten klaar zijn: het aantal toestanden op het wisbordje. Goed: 10.
Wie 8 of 9 heeft, is een tak vergeten. Wie meer dan 10 heeft, heeft een toestand twee keer getekend of een onveilige laten staan.
Minder dan 80% goed: we lopen de kaart op de volgende slide samen na en ik kort het zelfstandig werken in.
-->

---
clicks: 3
---

# Elke route van begin naar eind is een oplossing

<ToestandKaart volledig />

<!--
UITLEG stap 2, de kaart lezen (0:31 tot 0:34). Leerlingen vergelijken met hun eigen kaart.
Voor de eerste klik, CONTROLE 5 op het wisbordje: "Kan het in minder dan 7 overtochten? Ja of nee." Goed: nee.
Klik 1 en 2: de twee routes van 7. Klik 3: korter kan niet, want elke route gaat over minstens 7 lijnen.
"Dit is het antwoord op de vraag van net. We hebben niet harder gezocht, we hebben het probleem anders getekend."
Wie ja zegt: laat hem een kortere route aanwijzen op de kaart. Die is er niet.
CONTROLE 5b (wisbordje): "Is een tekening van de rivier met de boot een kaart van de puzzel? Ja of nee." Goed: nee, een kaart toont alle veilige toestanden en overtochten.
Ik zeg waarop de klas let: het aantal lijnen van elke route. Een leerling verklaart waarom korter dan 7 niet kan.
-->

---

# Zo maakt een computer de kaart, zonder na te denken

1. Schrijf de toestand van het begin op
2. Probeer daar elke overtocht
3. Teken alleen de veilige toestanden
4. Herhaal bij elke nieuwe toestand

<!--
UITLEG stap 3 en CONTROLE 6 (0:34 tot 0:36). Eén nieuw idee: een computer snapt niets, hij volgt precieze stappen.
"Kijk wat ik net deed. Ik was niet slim. Ik heb bij elke toestand alles geprobeerd en opgeschreven wat mocht."
"Dat kan een machine ook, en veel sneller. Daarom moest alles zo precies: de toestand, de regels, de stappen."
Wisbordjes, tegelijk omhoog: "Moet de computer de puzzel snappen om deze stappen te volgen? Ja of nee." Goed: nee.
Wie ja schrijft, denkt dat een computer slim is. Vraag: "Bij welke van de vier stappen moet je nadenken?" Bij geen: het is alleen proberen en de regels nalopen.
Daarna aan één leerling: "Wanneer is de computer klaar?" Als er geen nieuwe toestand meer bij komt.
Volgende les schrijven de leerlingen zelf zulke stappen.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2a tot en met 2e, en 3
- Vwo: opdracht 2 en 3
- Eerste twee minuten zonder hulp
- Vast? Lees een hint, dan je buur

Klaar? Opdracht 5. Thuis: maak af, vwo ook 4.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:45). Begin pas als controle 4 en 5 goed gingen. Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; wat niet af is, is huiswerk) en klaar (opdracht 5).
Opdracht 3 is een nieuwe puzzel (kikkers): daar moet blijken of de leerling zelf een toestand kan opschrijven en een kaart kan tekenen.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat niet af is, is huiswerk. Vwo maakt thuis ook opdracht 4. Opdracht 5 is extra.
-->

---

# Laat zien wat je meeneemt

1. Boer en kool staan rechts. Schrijf de toestand op.
2. Hoe zie je op de kaart de kortste oplossing?
3. Waarom kan een computer deze puzzel oplossen?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
1: WG | BK (doel 1). Bonus voor wie erbij zet dat deze toestand niet veilig is.
2: de route van begin naar eind met de minste lijnen (doel 2).
3: hij probeert volgens vaste stappen elke overtocht, daar is geen inzicht voor nodig (doel 3).
Ik sorteer de briefjes na de les op vraag 3 en noteer het percentage per antwoord: dat bepaalt de start van S.2.
-->

---
layout: end
---

# Waar denk je nu aan bij informatica?

Schrijf één woord op je wisbordje. Volgende les: stappenplannen.

<!--
AFSLUITING (0:49 tot 0:50). Terug naar de eerste slide: "Waar denk je nu aan bij informatica?" Iedereen schrijft opnieuw één woord op het wisbordje, omhoog.
Ik vergelijk met de turflijst van het begin. Woorden die ik hoop te zien: probleem, precies, stappen, puzzel.
Vooruitblik: de computer volgt stappen. Volgende les schrijf jij ze.
-->
