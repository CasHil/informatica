---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "G1.5 Heuristieken: snel een oplossing die goed genoeg is"
info: Informatica havo/vwo, keuzethema G Algoritmiek, berekenbaarheid en logica, subdomein G1 Complexiteit.
layout: cover
---

# Heuristieken: snel een oplossing die goed genoeg is

Alles proberen duurt jaren. Wat doe je dan?

<!--
Les G1.5. Vorige les: meer moeilijke problemen (G1.4). Volgende les: P en NP voor vwo (G1.6), anders wat is rekenen (G2.1).
Klaarleggen: wisbordjes en stiften, werkblad G1.5 (één per leerling, met de kaart en de afstandstabel), exit-tickets, liniaal of rekenmachine.
-->

---
clicks: 1
---

# Een rugzak met 45 voorwerpen: hoe lang duurt alles proberen?

Bij 40 voorwerpen duurde het 18 minuten.

<Keuze :opties="['Ongeveer 20 minuten', 'Ongeveer 1,5 uur', 'Ongeveer 10 uur', 'Ongeveer 13 dagen']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit G1.4: alles proberen groeit met 2ⁿ.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Daarna klik ik.
Goed: C. Vijf voorwerpen erbij is 2⁵ = 32 keer zoveel werk: 18 minuten × 32 is ongeveer 10 uur.
Wie A kiest, rekent lineair (45 is iets meer dan 40). Wie B kiest, rekent vijf keer 18 minuten. Wie D kiest, rekent met tien voorwerpen erbij.
Daarna vraag ik mondeling: "Kunnen we dit probleem dan ooit oplossen?" De klas zoekt een paar seconden: dit wordt de vraag van de les.
Tweede vraag mondeling, uit B1.2: "Je zoekt met lineair zoeken in 1000 getallen. Hoeveel vergelijkingen in het ergste geval?" (1000). Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
-->

---

# Vind een korte ronde langs negen steden

Begin en eindig in A. Bezoek elke stad één keer. Schrijf je route en de lengte op bij opdracht 1. Je hebt twee minuten.

<Kaart :breedte="430" />

<!--
ONTDEKKEN (0:03 tot 0:07). Op het werkblad staan de kaart (opdracht 1) en de afstandstabel. Tweetallen of alleen.
Ze schrijven de route als letters op (bijvoorbeeld ACGEBFIHD) en tellen de afstanden uit de tabel op. Dat is nakijken (negen getallen optellen).
Ik zeg niets over een aanpak. Ik loop rond en kijk welke regel ze volgen: "steeds de dichtstbijzijnde", "geen kruisende lijnen", "eerst links, dan rechts".
Na twee minuten rekenen schrijft iedereen de lengte op het wisbordje en houdt het omhoog. Ik schrijf de laagste en de hoogste op het bord. Afrondverschillen van 0,1 tot 0,2 zijn normaal.
-->

---

# Welke rondes vond de klas?

<Rondetekenen />

<!--
ONTDEKKEN (0:07 tot 0:10). Bedien dit in het venster dat de klas ziet.
De klas voorspelt of de lengte klopt met hun getal en let op welke regel de routes volgen. Ik laat twee of drie routes van leerlingen intikken (laagste, hoogste, een tussenin). Een leerling verklaart waarom de ene route korter is.
Dan vraag ik: "Welke regel volgde je?" en schrijf de antwoorden op het bord (dichtstbij, geen kruisingen).
Dan klik ik op "Toon de beste": 21,8. "Er zijn 20 160 verschillende rondes. Wie zat er in de buurt?" Mensen zijn hier goed in; een computer heeft een regel nodig.
Ik zeg: "Een computer kan niet kijken. Hij heeft een regel nodig. Welke regel maakt een goede ronde, zonder 20 160 rondes na te kijken?" Geen naam voor de aanpak: die komt op slide 6.
Bij 20 steden zijn het 19!/2, ongeveer 60 biljard rondes (bij 10⁹ per seconde bijna twee jaar). Ik noem dat alleen als de klas vraagt waarom je niet alles probeert.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Stap voor stap een vaste regel volgen
- Uitrekenen hoe goed je uitkomst is
- Uitleggen hoe je een route korter maakt

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na het zoeken: jullie vonden zelf al dat je met een regel een goede ronde krijgt.
Waarom dit ertoe doet: bij zulke problemen duurt "alles proberen" vaak veel te lang, en dan neem je een goede regel. Wie dat kan, weet ook hoe goed de uitkomst is.
Elk doel heeft een werkwoord en zegt hoe je het laat zien (het criterium): ik kom er bij de controles en het exit-ticket op terug.
Doel 1 wordt gecontroleerd bij controle 1, 2 en 6 en in het exit-ticket (vraag 1). Doel 2 bij controle 4 en 6 en in het exit-ticket (vraag 2). Doel 3 bij controle 5 en in het exit-ticket (vraag 3).
-->

---
clicks: 9
---

# Steeds naar de dichtstbijzijnde stad

<Gulzig />

<!--
UITLEG stap 1 en VOORDOEN (0:11 tot 0:16). Eén nieuw idee: neem steeds de beste keuze van dit moment en ga nooit terug. Bij elke klik vraag ik de klas: "Welke stad kies ik?" Pas daarna klik ik.
Voor klik 1 staat de kaart er zonder route. Ik denk hardop en zeg bij elke klik dezelfde twee zinnen: "Welke steden heb ik nog niet? Welke ligt het dichtst bij waar ik nu sta?"
Klik 1: "Ik sta in A. Dichtstbij is C, 1,0. Ik ga naar C." Klik 2: "Vanuit C: B is 4,0, D is 4,1. B is net het dichtst. A tel ik niet mee: die had ik al." Klik 3: B naar F, 2,2. Klik 4: F naar I, 3,0 (B is dichterbij, maar die had ik al). Klik 5: I naar H, 3,2.
Klik 6: H naar D, 1,0. Klik 7: "Nu zit ik in D. Nog twee steden: G (7,3) en E (7,6). Dat is een lange stap, maar de regel zegt: de kleinste." Klik 8: G naar E, 1,0. Klik 9: "Alles bezocht. Terug naar A: 5,7." Totaal 28,3.
Dan de naam: "Een regel die steeds het beste van nu kiest, heet een gulzige regel. Een regel die snel een goede oplossing geeft, zonder garantie dat hij de beste is, heet een heuristiek." Ik zeg erbij dat de beste ronde 21,8 was.
De klas let op de steden die al bezocht zijn; een leerling verklaart waarom die niet meer meedoen.
Wat ik nog niet laat zien: een slimmere regel, of beginnen in een andere stad.
CONTROLE 1 (wisbordje, doel 1): "Is 'alle 20 160 rondes proberen' een heuristiek, ja of nee?" Goed: nee, een heuristiek is snel maar geeft geen garantie op de beste; alles proberen geeft wel garantie maar is niet snel.
-->

---
clicks: 1
---

# Je bent in F. Waar gaat de gulzige regel heen?

Al bezocht: A, C en B. Nog te bezoeken: D, E, G, H en I.

<Keuze :opties="['B, op 2,2', 'I, op 3,0', 'H, op 3,6', 'D, op 4,5']" :goed="1" />

<!--
CONTROLE 2 (0:16 tot 0:17), doel 1. De klas houdt de wisbordjes tegelijk omhoog, daarna klik ik.
Goed: B (de letter I). Van de steden die je nog niet had, ligt I het dichtst bij F (3,0).
Wie "B, op 2,2" kiest, kijkt niet of B al bezocht is: B was de derde stad. Ik ga terug naar klik 3 en 4 op slide 6 en vraag: "Mag ik hier nog heen?"
Wie H kiest, pakt de op één na dichtstbijzijnde. Wie D kiest, let op iets anders dan de afstand.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 6, klik 4, en doen we de keuze nog een keer samen, met de lijst van afstanden.
-->

---
clicks: 3
---

# De regel als programma

Wat doet elke regel? Zeg het in gewone woorden.

```python {all|2-3|4-8|9}{lines:true}
def dichtstbij(huidige, bezocht):
    kortste = 1000
    beste = ""
    for stad in steden:
        d = afstand(huidige, stad)
        if not bezocht[stad] and d < kortste:
            kortste = d
            beste = stad
    return beste
```

<!--
UITLEG stap 2 (0:17 tot 0:20). Eén nieuw idee: de gulzige regel is snel, omdat je maar één keer langs alle steden loopt per stap. Python zoals in D1: `steden` is een dictionary, `bezocht` is een dictionary met waar of onwaar per stad, `afstand` is een functie die gegeven is.
Ik loop de code regel voor regel na en zeg de waarden van kortste en beste hardop. Haakt een leerling af, dan ga ik terug naar slide 6.
Verbinding: elke regel hoort bij een zin die ik op slide 6 zei (route op de kaart en programma zijn twee weergaven van dezelfde regel).
Ik denk hardop, per klik:
Klik 1 (regel 2 en 3): "Ik begin met een beste afstand die ik zeker kan verbeteren: 1000. En nog geen beste stad."
Klik 2 (regel 4 tot 8): "Ik loop langs alle steden. Is deze stad nog niet bezocht, en ligt hij dichterbij dan de kortste tot nu toe? Dan onthoud ik hem."
Klik 3 (regel 9): "Aan het eind geef ik de beste terug." Ik vraag: "Hoeveel steden bekijk ik per keer?" Antwoord: alle negen. En dat doe ik voor elke volgende stad: acht keer.
Bij negen steden zijn dat 8 × 9 = 72 afstanden. De hele route staat in rondes.py in de digitale leeromgeving (huiswerk).
-->

---
clicks: 1
---

# Twintig steden: hoeveel afstanden bekijkt deze regel?

De regel loopt negentien keer langs twintig steden.

<Keuze :opties="['Ongeveer 400', 'Ongeveer 20', 'Ongeveer een miljoen', 'Ongeveer 60 biljard']" :goed="0" />

<!--
CONTROLE 3 (0:20 tot 0:21), doel 2. De klas gebruikt de wisbordjes, daarna klik ik.
Goed: A. 19 × 20 = 380, ongeveer 400. Alle routes proberen was 19!/2, ongeveer 60 biljard (D).
Wie B kiest, telt maar één keer langs de steden. Wie C kiest, denkt dat "veel" ook "exponentieel" is: n × n is niets vergeleken met 2ⁿ of (n−1)!. Wie D kiest, verwart deze regel met alles proberen.
Ik zeg: "n keer n is polynomiaal (G1.1): haalbaar, ook bij een miljoen steden is het in ongeveer een kwartier klaar."
Heeft minder dan 80% het goed, dan ga ik terug naar slide 8 en tellen we de lus samen.
-->

---
clicks: 3
---

# Hoe goed is 28,3?

<Verdeling />

<!--
UITLEG stap 3 (0:21 tot 0:24). Eén nieuw idee: je kunt een heuristiek beoordelen door hem te vergelijken met de beste oplossing, in procenten. De klas voorspelt eerst, daarna klik ik.
Klik 0: ik vraag: "Hoe zouden de 20 160 rondes verdeeld zijn?" De klas let op waar 28,3 tussen de rondes valt; een leerling verklaart waarom dat zo ver naar links is. Ik verwacht: ergens in het midden. Klik 1: de beste is 21,8, helemaal links.
Klik 2: de gulzige route (28,3) is korter dan 20 085 van de 20 160 rondes (74 rondes zijn korter). "Een regel van drie zinnen verslaat 99,6% van alle rondes." Daarna zeg ik eerlijk: "Maar hij is niet de beste."
Hoeveel procent langer? (28,3 − 21,8) gedeeld door 21,8 is ongeveer 0,30, dus 30%. Ik schrijf de som op het bord.
Klik 3: gemiddeld is een willekeurige route 41,9, bijna twee keer de beste.
Ik zeg: "Bij negen steden kon ik de beste kiezen omdat de computer alle rondes kon proberen. Bij 20 steden kan dat niet meer. Dan weet je niet hoe ver je zit, en je vergelijkt met de beste die je kent."
Een heuristiek geeft geen garantie: andere beginsteden geven andere routes (vanaf H is de gulzige route 30,5).
-->

---
clicks: 1
---

# Route: 26,2. Beste: 21,8. Hoeveel procent langer?

<Keuze :opties="['4,4 %', '83 %', '120 %', '20 %']" :goed="3" />

<!--
CONTROLE 4 (0:24 tot 0:25), doel 2. De klas gebruikt de wisbordjes, daarna klik ik.
Goed: D. 26,2 min 21,8 is 4,4; 4,4 gedeeld door 21,8 is 0,20.
Wie A kiest, geeft het verschil en vergeet te delen. Wie B deelt andersom (21,8 gedeeld door 26,2). Wie C zegt hoeveel procent van de beste deze route is (120%): dat klopt, maar de vraag was "langer".
Heeft minder dan 80% het goed, dan doe ik de som nog één keer op het bord, met "verschil gedeeld door de beste".
-->

---
clicks: 6
---

# Haal kruisingen weg tot geen ruil meer helpt

<Verbeteren />

<!--
UITLEG stap 4 en VOORDOEN (0:25 tot 0:30). Eén nieuw idee: een route die zichzelf kruist, kan altijd korter. Twee klikken per ronde: eerst de kruising, dan de ruil. De klas voorspelt eerst: "Welke twee kanten kruisen?" De klas let op de lengte voor en na de ruil; een leerling verklaart waarom de route korter wordt.
Voor klik 1: "Dit is de gulzige route, 28,3. Welke lijnen kruisen?"
Klik 1: "Ik zoek kruisingen. C–B en D–G kruisen elkaar. Als twee kanten kruisen, kan ik ze ruilen en wordt het korter." Klik 2: "Ik haal die twee kanten weg en maak twee nieuwe. Het stuk ertussen loop ik nu omgekeerd. Nieuwe lengte: 24,3."
Klik 3: "Nog een kruising: C–D en E–A." Klik 4: "Nu 22,7." Klik 5: "C–E en G–B kruisen." Klik 6: "Nu 21,8 en geen kruising meer. Ik stop."
Ik zeg erbij: "Dit was de beste route. Dat is geluk. Een route zonder kruisingen hoeft niet de beste te zijn." Ik noem de naam: dit is verbeteren door kleine ruilen. Waarom werkt het? Een rechte lijn is de kortste weg: wie kruist, loopt een omweg.
Ik stop als ik geen ruil meer vind die korter is. Dan heb ik een goede route, niet per se de beste.
-->

---
clicks: 1
---

# Je haalt een kruising weg. Wat weet je zeker?

<Keuze :opties="['De route is korter geworden', 'De route is nu de beste', 'De route is even lang gebleven', 'Er komt nooit een nieuwe kruising']" :goed="0" />

<!--
CONTROLE 5 (0:30 tot 0:31), doel 3. De klas gebruikt de wisbordjes, daarna klik ik.
Goed: A. Twee kruisende kanten zijn altijd langer dan de twee kanten die je ervoor in de plaats zet.
Wie B kiest, denkt dat "geen kruising meer" "de beste" betekent: een route zonder kruising kan toch nog langer zijn. Wie C kiest, ziet niet dat de ruil iets oplevert. Wie D kiest, vergeet dat er op slide 12 bij klik 2 en 4 juist een nieuwe kruising bijkwam.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 12, klik 1 en 2, en tellen we de lengte voor en na.
-->

---
clicks: 8
---

# Gulzig bij de rugzak: meeste punten eerst

<GulzigRugzak regel="punten" />

<!--
BEGELEIDE INOEFENING, ik doe (0:31 tot 0:32). Deel nu het blad met opdracht 2 en verder uit. Het idee werkt ook buiten routes: de rugzak van G1.4 (10 kilo). Regel: neem steeds het voorwerp met de meeste punten, als het nog past.
Ik denk hardop: "Tent, 9 punten, 4 kilo: past. Eten, 8 punten, samen 7: past. Slaapzak, 7 punten, samen 10: past precies. Daarna past niets meer." Klik door; bij elk voorwerp zeg ik "past het nog?"
Totaal: 24 punten. De beste rugzak heeft 30. Ik zeg: "24 van 30 is 80%. Dat is slechter dan we hoopten."
-->

---
clicks: 8
---

# Samen: punten per kilo, opdracht 2

<GulzigRugzak regel="perkilo" />

<!--
BEGELEIDE INOEFENING, wij doen (0:32 tot 0:34). Andere regel: punten per kilo. De klas vult op werkblad opdracht 2 de kolom "per kilo" in (camera 5, regenjas 4, waterfles 3, eten 2,67, kookset 2,5, slaapzak 2,33, tent 2,25, boek 1,5) en voorspelt op het wisbordje welk voorwerp als eerste erin gaat. Ik help met een vraag ("Welk voorwerp geeft de meeste punten per kilo? Past het er nog bij?"). De klas let op wat de kolom per kilo aan de volgorde verandert; een leerling verklaart waarom de uitkomst beter is. Daarna klik ik.
Camera (1 kg), regenjas (2 kg), waterfles (4 kg), eten (7 kg), kookset (9 kg). Slaapzak past niet meer (12), tent niet (13), boek niet (11). Totaal 28 punten, 9 kilo.
Ik zeg: "Dezelfde aanpak, een andere regel, en een veel betere uitkomst. De keuze van de regel doet ertoe."
-->

---
clicks: 1
---

# 28 van 30 punten: hoeveel procent van het beste?

<Keuze :opties="['2 %', '7 %', '93 %', '107 %']" :goed="2" />

<!--
CONTROLE 6 (0:34 tot 0:35), doel 1 en 2. De klas gebruikt de wisbordjes, daarna klik ik.
Goed: C. 28 gedeeld door 30 is 0,93. Dit is een maximumprobleem, dus de vraag is: "hoeveel procent van het beste?" Bij de route was het "hoeveel procent langer?" Bij een ronde zoek je de kortste, bij een score de hoogste, dus kijk bij elk probleem welke kant beter is.
Wie A kiest, geeft het verschil in punten (2) als percentage. Wie B kiest, rekent 2 gedeeld door 30 (7%): dat is hoeveel de uitkomst van het beste afwijkt, niet hoeveel procent van het beste je hebt. Wie D deelt 30 door 28.
Heeft minder dan 80% het goed, dan doen we opdracht 2d samen voor het zelfstandig werken.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: opdracht 3a–c, 4a en 5a–d
- Vwo: opdracht 4b, 5a–d en 6a–c
- Eerst twee minuten alleen, zonder hulp
- Vast? Eerst je buur, dan ik

Klaar? Bedenk een rugzak waar punten per kilo minder dan de helft haalt.
Thuis havo: 3d, 3e, 4b, 5e, 5f en 7. Thuis vwo: 5e, 5f, 6d, 6e en 7.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 2, 4 en 6 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (het volgende onderdeel, dan de rugzak op de slide). Een goed antwoord: maximaal 10 kg, A weegt 1 kg en is 3 punten, B weegt 10 kg en is 20 punten. De regel haalt 3 van de 20.
Wie bij controle 2, 4 of 6 fout had, werkt eerst met mij aan opdracht 3a. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Opdracht 7 (Python met rondes.py) is huiswerk: daar is een computer voor nodig.
-->

---

# Wat heb je in deze les geleerd?

Schrijf je antwoorden met je naam op een briefje.

1. Je staat in H en was al in D. D 1,0, I 3,2, F 3,6, B 4,5. Waar ga je heen?
2. Gulzig geeft 34, het beste is 40. Hoeveel procent van het beste?
3. Je haalt een kruising weg. Wat gebeurt er met de lengte? Wanneer stop je?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur. Op de achterkant schrijven ze wat ze nog niet snappen.
Antwoorden: 1 naar I, op 3,2 (doel 1); D ligt dichterbij, maar daar was je al. 2 34 gedeeld door 40 is 0,85, dus 85% van het beste (doel 2). 3 hij wordt korter, en je stopt als geen ruil de route nog korter maakt (doel 3): twee kruisende kanten zijn altijd langer dan de twee die je ervoor terugzet.
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan begin ik de volgende les met één extra percentageopgave. Wie 6 of 15% schrijft, rekent met het verschil in plaats van met het beste. Zij krijgen opdracht 4 nog een keer.
-->

---
layout: end
---

# Is alles uit te rekenen?

Binnenkort: wat is rekenen?

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik. We hebben gezien dat sommige problemen te veel werk zijn en dat je dan genoegen neemt met goed genoeg. Hoeveel werk het ook is, in principe kun je alle problemen die we zagen uitrekenen. Is dat altijd zo? Dat is een andere vraag, en daar gaat het volgende deel van het thema over. Ik beloof niets over de uitkomst.
Voor vwo komt eerst G1.6 (P en NP) en daarna dit.
-->
