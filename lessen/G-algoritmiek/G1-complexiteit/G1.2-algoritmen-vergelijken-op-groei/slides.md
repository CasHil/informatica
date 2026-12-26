---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "G1.2 Algoritmen vergelijken op groei"
info: Informatica havo/vwo, keuzethema G Algoritmiek, berekenbaarheid en logica, subdomein G1 Complexiteit.
layout: cover
---

# Algoritmen vergelijken op groei

Welk algoritme wint bij grote n?

<!--
Les G1.2. Vorige les: G1.1 Hoe hard groeit het werk van een algoritme? Volgende les: G1.3 Het handelsreizigersprobleem: de kortste rondreis.
Klaarleggen: wisbordjes en stiften, werkblad G1.2 (één per leerling), exit-tickets, rekenmachines.
-->

---
clicks: 1
---

# Welke zin hoort bij exponentieel, zoals 2ⁿ?

<Keuze :opties="['n in de macht; één n erbij is × 2', 'n onderaan; verdubbelen is × 4', 'altijd een groot aantal stappen', 'hetzelfde als kwadratisch']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit G1.1, en het exit-ticket van vorige les: wie daar "heel snel groeien" schreef, krijgt hier de kans. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: A. Bij 2ⁿ staat n in de macht, en één n erbij verdubbelt het werk.
B beschrijft kwadratisch (polynomiaal): n onderaan, verdubbelen geeft × 4. C: de leerling koppelt "exponentieel" aan "groot" en niet aan waar n staat. D: de leerling denkt dat het een andere naam is voor een macht.
Heeft minder dan 80% het goed, dan doe ik de twee proefjes van G1.1 nog één keer op het bord (n verdubbelen, n + 1) en stel ik deze vraag opnieuw, met 2ⁿ en n² als voorbeeld.
Tweede vraag, mondeling, uit B1.3: "Je zoekt met binair zoeken in 1000 getallen. Hoeveel vergelijkingen heb je hoogstens nodig?" Tien. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Wie 500 of 1000 zegt, denkt aan lineair zoeken. Dit getal heb ik straks nodig bij het halveren op slide 7.
-->

---
layout: statement
---

# Wie sorteert de meeste getallen in één seconde?

Een computer doet 10⁹ stappen per seconde. A is selection sort. B is merge sort. Schrijf voor beide een schatting op.

<!--
ONTDEKKEN (0:03 tot 0:05). Tweetallen, ongeveer 2 minuten. Vraag: "Jullie kennen beide algoritmen uit B1.5 en B1.6. Hoeveel getallen sorteert elk in één seconde? Schrijf een schatting op voor A en voor B. Kies bij A uit 100, 1000, 10 000, 100 000 of een miljoen: past dat in 10⁹ stappen?"
Voor A weten ze het aantal vergelijkingen: n(n − 1)/2 (B1.5 en B1.7). Ze proberen het met de rekenmachine, bijvoorbeeld bij n = 10 000.
Voor B gokken ze alleen. Ik zeg: "Merge sort doet bij een miljoen getallen ongeveer twintig miljoen vergelijkingen." Meer niet.
Ik schrijf de schattingen op het bord, A en B apart. Ik kijk ze niet na.
-->

---
clicks: 7
---

# Past het in één seconde?

<ProefN />

<!--
ONTDEKKEN (0:05 tot 0:10). Eén klik is één proef. Bij elke klik zeg ik n en vraag ik: "Past het, ja of nee?" De klas houdt de duim omhoog of omlaag. Pas daarna klik ik.
A, selection sort: n = 10 000 geeft ongeveer 50 miljoen (past), n = 100 000 geeft bijna 5 miljard (past niet), n = 44 000 geeft 968 miljoen (past, net). A haalt dus ongeveer 44 000 getallen.
B, merge sort: n = 1 miljoen geeft 20 miljoen (past), n = 10 miljoen geeft 233 miljoen (past), n = 100 miljoen geeft 2,7 miljard (past niet), n = 30 miljoen geeft 745 miljoen (past). B haalt tussen 30 en 40 miljoen.
Let op de as: elk streepje is tien keer zoveel. Een balk die net iets langer is, doet veel meer stappen.
Ik zeg waarop de klas let: de as, waar elk streepje tien keer zoveel is. Een leerling verklaart waarom B zoveel meer getallen haalt.
Vraag aan de klas: "Waarom past B zoveel meer?" De klas zegt: het aantal stappen groeit rustiger. Ik zeg zelf nog niet "n log n".
-->

---
layout: statement
---

# Merge sort sorteert bijna <Marker>900 keer</Marker> zoveel getallen

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking: 39 620 077 gedeeld door 44 721 is ongeveer 886 keer zoveel, in dezelfde seconde, op dezelfde computer. Beide algoritmen sorteren hetzelfde. Het verschil zit in de groei, niet in de computer.
Ik zeg: "Dat is het thema van deze les. Als het werk met n op een andere manier groeit, past er meer of minder in dezelfde tijd."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Zes groeiklassen van langzaam naar snel ordenen
- Het grootste n berekenen dat nog past
- Twee algoritmen vergelijken en het kruispunt vinden

</Stagger>

<!--
DOELEN (0:11). Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug. Waarom dit ertoe doet: wie een algoritme kiest voor veel gegevens, kijkt eerst naar de groei. Een snellere computer of een slimme truc helpt veel minder dan een algoritme met een rustiger groei.
Controle: doel 1 bij controle 1, 2, 3 en het exit-ticket, doel 2 bij controle 4, controle 6 en het exit-ticket, doel 3 bij controle 5 en het exit-ticket.
-->

---
clicks: 4
---

# Hoe vaak kun je een getal halveren?

log₂ n is hoe vaak je n kunt halveren tot 1.

<Voorspel :rijen="[
  { code: '8', uit: '3', bij: '8, 4, 2, 1' },
  { code: '1024', uit: '10', bij: '2¹⁰ is 1024: tien keer' },
  { code: '1 000 000', uit: '20', bij: 'ongeveer 20' },
  { code: '10⁹', uit: '30', bij: 'een miljard: 30 keer' },
]" :breed="220" />

<style>
:deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 130px 1fr !important; }
</style>

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: log₂ n is hoe vaak je n kunt halveren tot er 1 overblijft. Je kent dit van binair zoeken (B1.3). Bij elke klik schrijft iedereen een getal op het wisbordje.
Verband met merge sort (B1.6): de rij wordt in log₂ n lagen samengevoegd, en elke laag bekijkt alle n getallen. Dus ongeveer n keer log₂ n stappen. Bij 8 getallen: 3 lagen, 24 stappen (de echte telling was 17, een bovengrens volstaat).
Het getal blijft klein: een miljard halveren duurt maar dertig keer. Daarom groeit n log₂ n maar een beetje sneller dan n.
Ik zeg waarop de klas let: hoe klein het getal blijft. Een leerling verklaart waarom een miljard maar dertig keer halveert.
Wat er niet bij komt: logaritmes met andere grondtallen en het rekenen met log (vwo: werkblad opdracht 5).
CONTROLE 1 (wisbordje, doel 1): "Is log₂ 16 gelijk aan 8, ja of nee?" Goed: nee, het is 4 (16, 8, 4, 2, 1). Wie ja zegt, deelt door 2 in plaats van te halveren. Onder de 80% halveer ik 16 samen op het bord.
-->

---
clicks: 2
---

# Zes groeiklassen op een ladder

<Ladder />

<!--
UITLEG stap 1 (0:14 tot 0:16). Eén klik per n: 10, 100, 1000. Bij elke klik voorspelt de klas: "Welke balk wordt het langst, en welke blijft kort?" De balk is het aantal cijfers van het aantal stappen: elk streepje is tien keer zoveel.
Van kort naar lang: log₂ n, n, n · log₂ n, n², n³, 2ⁿ. Bij n = 1000 past de balk van 2ⁿ niet meer op de pagina: het getal heeft 302 cijfers.
Koppel aan de algoritmen: binair zoeken is log₂ n, lineair zoeken is n, merge sort is n · log₂ n, selection sort is n², alle teams langsgaan (G1.1) is 2ⁿ. n³ komt van een algoritme met drie lussen binnen elkaar.
Alles tot en met n³ is polynomiaal (G1.1); 2ⁿ is exponentieel. Er bestaat nog een snellere groei dan 2ⁿ; die zien we in G1.3.
Een leerling verklaart waarom de balk van 2ⁿ niet meer op de pagina past.
Verbinding: elke groeiklasse koppel ik aan een algoritme dat ze kennen.
CONTROLE 2 (wisbordje, doel 1): "Mijn programma duurt 0,4 seconden. Is dat een groeiklasse, ja of nee?" Goed: nee, een groeiklasse zegt hoe het werk groeit als n groter wordt, niet hoe lang één run duurt.
-->

---
clicks: 1
---

# Welke rij groeit van langzaam naar snel?

<Keuze :opties="['n, n², log₂ n, 2ⁿ', 'n², n, 2ⁿ, log₂ n', 'log₂ n, n, n², 2ⁿ', 'n, log₂ n, 2ⁿ, n²']" :goed="2" />

<!--
CONTROLE 3 (0:16 tot 0:17). Doel 1. De klas houdt de wisbordjes tegelijk omhoog.
Goed: C. log₂ n is de langzaamste groei, 2ⁿ de snelste.
A: de leerling zet n² vóór log₂ n. Ik wijs naar de ladder: de balk van log₂ n blijft het kortst. B: de leerling zet 2ⁿ en log₂ n op de verkeerde plek, vaak omdat "log" onbekend voelt. D: de leerling zet 2ⁿ vóór n²: bij n = 4 zijn ze gelijk (16), maar bij n = 100 niet.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 8 en vraag ik per klasse: "Hoeveel cijfers heeft het getal bij n = 1000?"
-->

---
clicks: 4
---

# Hoe groot mag n zijn binnen een seconde?

<Voorspel :rijen="[
  { code: 'n²', uit: '31 622', bij: 'wortel van 10⁹' },
  { code: 'n³', uit: '1000', bij: 'n · n · n is 10⁹' },
  { code: '2ⁿ', uit: '29', bij: '2²⁹ is nog kleiner dan 10⁹' },
  { code: 'n · log₂ n', uit: '39 620 077', bij: 'proberen, zoals bij merge sort' },
]" :breed="190" />

<style>
:deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 280px 1fr !important; }
</style>

<!--
VOORDOEN (0:17 tot 0:22). Ik denk hardop, met één klik per rij. De computer doet 10⁹ stappen per seconde. We zoeken het grootste n waarvoor het aantal stappen hoogstens 10⁹ is. De klas voorspelt eerst, daarna klik ik.
Klik 1: "n² mag hoogstens een miljard zijn. Welk getal keer zichzelf is een miljard? Dat is de wortel. Mijn rekenmachine zegt 31 622,8. Dus n = 31 622, want 31 623 is net te veel."
Klik 2: "n³ is een miljard. Een miljard is duizend keer duizend keer duizend. Dus n = 1000. Hier hoef ik de rekenmachine niet te gebruiken."
Klik 3: "Voor 2ⁿ bestaat geen wortel, dus ik verdubbel. 2¹⁰ is 1024, ongeveer duizend. 2²⁰ is ongeveer een miljoen. 2³⁰ is 1 073 741 824: net boven een miljard. Dus de grootste n is 29."
Klik 4: "n keer log₂ n kan ik niet omkeren. Dan probeer ik, net als bij de proeven: 30 miljoen past (745 miljoen), 40 miljoen niet. Met de rekenmachine kom ik uit op 39 620 077."
Wat ik doe: ik zoek eerst uit welke bewerking het omgekeerde is, ik controleer met het getal erbij en erboven, en ik schrijf op wat ik gevonden heb.
-->

---
clicks: 1
---

# Een n³-algoritme met 10¹² stappen: wat is het grootste n?

<Keuze :opties="['100', '10 000', '1 000 000', '1000']" :goed="1" />

<!--
CONTROLE 4 (0:22 tot 0:23). Doel 2. De klas gebruikt de wisbordjes.
Goed: B. 10 000 × 10 000 × 10 000 = 10¹². Controle: derdemachtswortel van 10¹² is 10 000.
A: de leerling deelt 10¹² door 10¹⁰ of rekent verkeerd. C: de leerling gebruikt de wortel (n²) in plaats van de derdemachtswortel. D: het antwoord bij 10⁹ stappen, de leerling past het niet aan.
Heeft minder dan 80% het goed, dan doe ik het nog een keer op het bord: eerst n³ = 10⁹ geeft 1000. Nu zijn er 1000 keer zoveel stappen, dus n wordt 10 keer zoveel, want 10 × 10 × 10 = 1000.
-->

---
clicks: 5
---

# Wat levert een computer op die 1000 keer sneller is?

<Voorspel :rijen="[
  { code: 'n', uit: '1 000 000 000 000', bij: '1000 keer zoveel' },
  { code: 'n · log₂ n', uit: '28 781 593 877', bij: 'ruim 700 keer' },
  { code: 'n²', uit: '1 000 000', bij: '32 keer' },
  { code: 'n³', uit: '10 000', bij: '10 keer' },
  { code: '2ⁿ', uit: '39', bij: '10 erbij' },
]" :breed="190" />

<style>
:deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 330px 1fr !important; }
</style>

<!--
UITLEG stap 2 (0:23 tot 0:25). Dezelfde vraag, maar nu met 10¹² stappen in een seconde (een computer die 1000 keer sneller is). Bij elke klik vraag ik: "Hoeveel groter wordt n?" De klas gebruikt de wisbordjes en ik kijk niet na.
n: 1000 keer zoveel. n log n: ruim 700 keer zoveel. n²: 32 keer (31,6). n³: 10 keer. 2ⁿ: van 29 naar 39, dus 10 erbij.
Ik zeg waarop de klas let: hoeveel groter n wordt. Hoe rustiger de groei, hoe meer een snellere computer oplevert. Een leerling verklaart waarom 2ⁿ er maar 10 bij krijgt. Bij 2ⁿ levert een computer die 1000 keer sneller is maar 10 erbij op, zoals in G1.1.
Wat er niet bij komt: een formule voor de winst (vwo, werkblad opdracht 5).
Toepassing op het wisbordje: "Een computer is 100 keer sneller. Hoeveel keer zo groot wordt n bij n²?" Goed: 10 keer, want √100 = 10.
-->

---
clicks: 5
---

# X doet 1000 · n stappen, Y doet n². Wie wint?

<Kruising />

<!--
UITLEG stap 3 (0:25 tot 0:28). Eén nieuw idee: de vaste factor telt bij kleine n, de groeiklasse bij grote n. Bij elke klik vraag ik: "Wie heeft de minste stappen? X, Y of even veel?" Wisbordjes (letter X of Y).
n = 10: X doet 10 000, Y doet 100: Y wint. n = 100: Y. n = 1000: allebei een miljoen, gelijk. n = 10 000: X wint, 10 miljoen tegen 100 miljoen. n = 1 miljoen: X wint, een miljard tegen een biljoen.
Ik zeg waarop de klas let: wie de minste stappen heeft. Een leerling verklaart waarom de winnaar na n = 1000 wisselt. Het getal n waarbij ze evenveel stappen doen, noem ik het kruispunt.
Ik zeg: "Y lijkt beter tot n = 1000. Daarna wint X, en het verschil wordt steeds groter. Kies je op een tabel met alleen kleine n, dan kies je verkeerd." Dit is de misconceptie van G1.1 (kleine getallen in de tabel).
Wat er niet bij komt: formele O-notatie. Vwo kent die uit B1.10.
-->

---
clicks: 1
---

# Bij welke n zijn 50 · n² en 2000 · n gelijk?

P doet 50 · n² stappen. Q doet 2000 · n stappen.

<Keuze :opties="['n = 20', 'n = 25', 'n = 400', 'n = 40']" :goed="3" />

<!--
CONTROLE 5 (0:28 tot 0:29). Doel 3. De klas gebruikt de wisbordjes. Rekenen: 50 · n² = 2000 · n geeft n = 2000 / 50 = 40. Controle: 50 · 1600 = 80 000 en 2000 · 40 = 80 000.
Goed: D. Voor n > 40 is Q beter, voor n < 40 is P beter.
A: de leerling deelt 2000 door 100 of rekent 50 / 2000. B: de leerling deelt 50 door 2. C: een nul te veel, bijvoorbeeld 2000 / 5.
Heeft minder dan 80% het goed, dan vullen we samen de rij n = 10, 40, 100 in voor beide algoritmen en tellen we de stappen. Daarna maken ze opdracht 4a op papier.
-->

---
layout: default
---

# Nu jij: eerst samen, dan alleen

Opdracht 1. Zoek steeds het grootste n en schrijf het op.

- **a.** n² stappen, hoogstens 10⁶
- **b.** n² stappen, hoogstens 10¹⁰
- **c.** 2ⁿ stappen, hoogstens 10⁶. Welke n kan nog net?

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:29 tot 0:34). Werkblad opdracht 1. 1a doe ik voor, 1b doen we samen, 1c doet iedereen alleen. Antwoorden: 1000; 100 000; 19.
Ik doe 1a: "n² is een miljoen, dus n is de wortel: 1000."
Wij doen 1b op het wisbordje; ik help met een vraag ("Welk getal keer zichzelf is 10¹⁰?") en zeg pas daarna: "100 000." Daarna schrijft iedereen het antwoord op 1c op het wisbordje en houdt het op mijn teken omhoog: 2ⁿ met hoogstens 10⁶ stappen. 2²⁰ = 1 048 576 is net te veel, dus 19. Goed: 19.
Wie 20 zegt, neemt 2²⁰ als "ongeveer 10⁶", maar dat ligt net erboven. Wie 6 zegt, neemt de macht van 10. Wie 1000 zegt, gebruikt n² in plaats van 2ⁿ.
Heeft minder dan 80% het goed, dan doen we opdracht 1c nog een keer, nu met de verdubbelrij 2¹⁰ = 1024, 2¹⁹, 2²⁰. Het zelfstandig werken wordt dan korter (alleen opdracht 2).
-->

---
layout: default
---

# Welke opdrachten maak je zelf?

- Havo: opdracht 2, 3a, 3b, 4a en 4b
- Vwo: opdracht 2, 4a, 4b en 5a tot en met 5c
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Havo 3c, vwo 5d.<br>Thuis havo: 3c, 3d, 4c en 6.<br>Thuis vwo: 4c, 5d tot en met 5f en 6.

</div>

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46, 12 minuten). Begin pas als controle 5 en 6 goed gingen. Ik zeg wat er op de slide staat en wijs de timer aan. Alles op papier, een rekenmachine mag. Ik loop eerst langs de leerlingen die bij controle 5 of 6 twijfelden; wie onder de balk zat, werkt eerst met mij aan opdracht 2a. Ik vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
Huiswerk is de rest: havo opdracht 3c, 3d, 4c en 6; vwo opdracht 4c, 5d tot en met 5f en 6. Voor opdracht 6 is een computer nodig.
-->

---
layout: default
---

# Wat neem je mee uit deze les?

1. Zet van langzaam naar snel groeiend: n², 2ⁿ, n · log₂ n, n, log₂ n
2. Een n²-algoritme, 10 seconden, 10⁹ stappen per seconde. Grootste n?
3. P: 3 · n² stappen, Q: 600 · n. Wie wint bij n = 1000?

<!--
EXIT-TICKET (0:46 tot 0:49). Eerst zeg ik: "Draai je werkblad om." Daar staat de volgorde van vraag 1 op. Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur. Vraag 1 is doel 1: log₂ n, n, n · log₂ n, n², 2ⁿ. Vraag 2 is doel 2: 10¹⁰ stappen, wortel is 100 000. Vraag 3 is doel 3: P doet 3 000 000 stappen en Q 600 000, dus Q wint, 5 keer zo weinig stappen (al vanaf n = 200).
Na de les sorteer ik op vraag 3. Wie P kiest omdat "3 kleiner is dan 600", heeft nog niet gekeken naar n. Die leerlingen krijgen aan het begin van G1.3 de ophaalvraag over het kruispunt (G1.3, slide 2).
-->

---
layout: end
---

# Welke groei gaat nog harder dan 2ⁿ?

Volgende les: het handelsreizigersprobleem

<!--
AFSLUITING (0:49). Vooruitblik op G1.3: er bestaat een groei die nog harder gaat dan 2ⁿ, en een beroemd probleem waar hij vanzelf bij hoort. Meer zeg ik niet.
-->
