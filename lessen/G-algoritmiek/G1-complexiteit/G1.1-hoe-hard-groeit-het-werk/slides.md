---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "G1.1 Hoe hard groeit het werk van een algoritme?"
info: Informatica havo/vwo, keuzethema G Algoritmiek, berekenbaarheid en logica, subdomein G1 Complexiteit.
layout: cover
---

# Hoe hard groeit het werk?

Kan een snelle computer alles aan?

<!--
Les G1.1, de eerste les van thema G. Vorige les: B1.7 (stappen tellen) en voor vwo B1.10. Volgende les: G1.2 Algoritmen vergelijken op groei.
Klaarleggen: wisbordjes en stiften, werkblad G1.1 (één per leerling), exit-tickets, rekenmachines.
-->

---
clicks: 1
---

# Hoeveel stappen zijn het bij n = 300?

Een algoritme groeit kwadratisch. Bij n = 100 doet het ongeveer 10 000 stappen.

<Keuze :opties="['30 000', '60 000', '90 000', '900 000']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B1.7: kwadratisch betekent n keer zo groot, n² keer zo groot. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: C. Drie keer zo breed en drie keer zo hoog is negen keer zoveel (de driehoek van B1.7).
A: de leerling denkt lineair. B: de leerling telt 3 + 3 of rekent zes keer. D: een nul te veel.
Vwo-leerlingen kennen ook O(n²) uit B1.10: "Wat zegt O(n²) hier?" Hoogstens ongeveer c keer n² stappen. Meer niet; vandaag komt de notatie niet terug.
Tweede vraag, mondeling, uit B1.3: "Binair zoeken heeft bij 1000 elementen hoogstens 10 vergelijkingen. Hoeveel bij 2000?" Elf: één halvering erbij. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Wie 20 zegt, denkt dat een dubbele lijst dubbel werk geeft: dat lineaire denken zet ik straks tegenover exponentieel.
-->

---

# Eerst zes lessen: wanneer is werk te veel?

- Les 1: hoe hard het werk groeit
- Les 2: algoritmen vergelijken op groei
- Les 3 en 4: problemen zonder snel algoritme
- Les 5 en 6: goed genoeg, en P en NP (vwo)

<!--
OVERZICHT (0:02 tot 0:03). Eerste les van het thema, dus eerst de lijn van de eerste zes lessen.
Ik zeg: "In dit thema leer je zien welk werk een computer niet meer aankan, ook niet de snelste. Eén vraag loopt erdoorheen: groeit het werk rustig of ontploft het?"
Vandaag is dat de groei zelf. Ik kondig niets aan dat niet in de lessen van dit thema staat.
-->

---
layout: statement
---

# Hoeveel handdrukken? Hoeveel teams?

Neem drie spelers, daarna vier. Iedereen schudt iedereen de hand: tel de handdrukken. Schrijf ook alle teams op, van niemand tot iedereen.

<!--
ONTDEKKEN (0:03 tot 0:06). Tweetallen, 3 minuten. Opdracht: "Neem n = 3: Sam, Noor en Daan. Tel de handdrukken. Schrijf alle teams op, ook het lege team en het team met allemaal." Daarna n = 4.
Verwacht: n = 3 geeft 3 handdrukken en 8 teams (leeg, S, N, D, SN, SD, ND, SND). n = 4 geeft 6 en 16.
Ik zeg nog niets over groei. Loop rond: wie telt teams systematisch? Vraag: "Hoe weet je dat je er geen mist?"
-->

---
clicks: 5
---

# Wat valt op als er een speler bij komt?

<TelDuo />

<!--
ONTDEKKEN (0:06 tot 0:10). Eén klik is één speler erbij, van n = 2 tot n = 7. Voor elke klik laat ik de klas eerst voorspellen: "Hoeveel handdrukken, hoeveel teams?" op het wisbordje, zonder dat ik ze nakijk.
Handdrukken: 1, 3, 6, 10, 15, 21. Er komt steeds één meer bij dan de vorige keer. Teams: 4, 8, 16, 32, 64, 128. Steeds twee keer zoveel.
Vraag aan de klas: "Waarom verdubbelt het aantal teams?" Antwoord: elk bestaand team kan de nieuwe speler wel of niet bevatten.
Ik zeg het patroon in hun woorden na, maar nog zonder de woorden kwadratisch of exponentieel.
Ik zeg waarop de klas let: wat er met het getal gebeurt bij één speler erbij. Een leerling verklaart waarom het aantal teams verdubbelt.
-->

---
clicks: 4
---

# En bij n = 10? En bij n = 30?

<Voorspel :rijen="[
  { code: 'handdrukken, n = 10', uit: '45' },
  { code: 'teams, n = 10', uit: '1024' },
  { code: 'handdrukken, n = 30', uit: '435' },
  { code: 'teams, n = 30', uit: '1 073 741 824' },
]" :breed="400" />

<style>
:deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 330px 1fr !important; }
</style>

<!--
ONTDEKKEN (0:10 tot 0:12). Voor elke klik schrijft iedereen een getal op het wisbordje. Ik kijk niet na, ik laat ze gokken en klik dan.
Verwacht: bij n = 10 zitten bijna alle gokken dicht bij 45 en 1024 of er ver onder. Bij n = 30 gokken de meesten teams te laag. Een klas heeft ongeveer 30 leerlingen: 435 handdrukken doe je in een pauze, een miljard teams niet.
Ik zeg waarop de klas let: hoe ver de eigen gok van het getal zit. Een leerling zegt waarom teams zoveel sneller groeien dan handdrukken.
Vraag: "Stel dat een computer één team per seconde bekijkt. Hoe lang duurt het voor n = 30?" Meer dan 34 jaar. Houd de vraag open; slide 14 beantwoordt hem.
-->

---
layout: statement
build: words
---

# Het ene werk groeit rustig, het andere <Marker>ontploft</Marker>

<!--
ONTDEKKEN (0:12). De ontdekking in één zin. Nu krijgen beide soorten een naam. Dit is het thema van de komende lessen: welk werk is te hard voor een computer, ook de snelste?
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uit een tabel de soort groei afleiden
- In eigen woorden exponentieel uitleggen
- Met rekenwerk bepalen of iets haalbaar is

</Stagger>

<!--
DOELEN (0:13). Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug. Waarom dit ertoe doet: voor elk programma dat met veel gegevens werkt, bepaalt de groei of het over een seconde klaar is of nooit. De komende lessen gaan over problemen waar dat echt misgaat.
Controle: doel 1 bij controle 3 en 5, doel 2 bij controle 1, 2 en het exit-ticket, doel 3 bij controle 4 en het exit-ticket.
-->

---
layout: default
---

# Complexiteit is hoe het werk groeit met n

n is hoe groot de invoer is. Wordt n groter, dan doet een algoritme meer stappen. We tellen in het ergste geval.

<!--
UITLEG stap 1 (0:14 tot 0:16). Eén nieuw idee: het woord complexiteit. Het is geen nieuwe techniek: het is wat jullie in B1.7 deden, nu met een naam.
Koppel aan de ontdekking: "Een algoritme dat alle paren langsloopt, doet n(n − 1)/2 stappen. Een algoritme dat alle teams langsloopt, doet 2ⁿ stappen. Dat zijn hun complexiteiten."
Benoem: het gaat om het algoritme, niet om het probleem. Voor één probleem kunnen er snelle en trage algoritmen zijn (lineair en binair zoeken in B1.3). Of een probleem zelf moeilijk is, komt in G1.3.
Ik neem het ergste geval, zoals in B1.2, want daar kun je op rekenen.
CONTROLE 1 (wisbordje, doel 2): "Op mijn laptop duurt dit programma 3 seconden. Is dat de complexiteit, ja of nee?" Goed: nee. Complexiteit gaat over hoe het aantal stappen groeit met n, niet over seconden op één computer. Heeft minder dan 80% het goed, dan vraag ik: "Verandert dat getal op een snellere laptop? En de groei met n?"
-->

---
clicks: 2
class: cols-2-slide
---

# Polynomiaal of exponentieel: waar staat n?

<div class="cols-2">
<div v-click>

**Polynomiaal**

n, n², n³. De n staat onderaan en de macht staat vast.

</div>
<div v-click>

**Exponentieel**

2ⁿ. De n staat in de macht.

</div>
</div>

<!--
UITLEG stap 1 (0:16 tot 0:17). Eén klik per kolom. Polynomiaal: n tot een vaste macht (en sommen daarvan, zoals 3n² + 5n). Exponentieel: een vast getal, zoals 2, tot de macht n. Het verschil zit in waar n staat.
Handdrukken is polynomiaal (kwadratisch), teams is exponentieel. Alle voorbeelden die je tot nu toe zag (lineair, kwadratisch, binair zoeken) zijn polynomiaal of beter.
Vwo: dit zijn dezelfde twee soorten waar B1.10 de naam O(nᵏ) en O(2ⁿ) aan gaf. Ik noem het even.
Nog niet: n log n, n! en andere soorten. Die komen in G1.2 en G1.3.
-->

---
clicks: 1
---

# Welk aantal stappen groeit exponentieel?

<Keuze :opties="['n³', '2ⁿ', 'n(n − 1) / 2', '1000 n']" :goed="1" />

<!--
CONTROLE 2 (0:17 tot 0:18). Doel 2. De klas houdt de wisbordjes tegelijk omhoog.
Goed: B. Alleen bij 2ⁿ staat n in de macht.
A: n³ heeft een macht, maar n staat onderaan: polynomiaal. C: kwadratisch, ook polynomiaal. D: een grote factor maakt het niet exponentieel, het blijft lineair.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 10 en vraag ik bij elke optie: "Waar staat n?"
-->

---
clicks: 3
---

# Twee proefjes laten de groei zien

<Proefjes />

<!--
VOORDOEN (0:18 tot 0:24). Ik denk hardop, met één klik per denkstap. De klas voorspelt eerst, daarna klik ik.
Klik 0: "Vier geheime algoritmen. Ik weet alleen hoeveel stappen ze doen bij n = 10. Ik wil weten hoe het werk groeit. Ik doe twee proefjes. Proefje 1: n twee keer zo groot."
Klik 1: "20 en dan 40. Ik deel elk nieuw getal door het oude. A: 100 gedeeld door 50 is 2, en 200 gedeeld door 100 ook 2. B: 4 en 4. C: 8 en 8. D: 1024, en dan 1 048 576. Dat is niet steeds dezelfde factor, hij wordt zelf steeds groter. Mijn regel: kijk of de factor gelijk blijft."
Klik 2: "Proefje 2: n maar één erbij, 11. A: 55 gedeeld door 50 is 1,1. B: 1,21. C: 1,331. Een beetje meer. D: 2048 gedeeld door 1024 is precies 2. Eén erbij en het werk verdubbelt, bij elke n."
Klik 3: "A, B en C: bij verdubbelen blijft de factor gelijk en één erbij valt mee. Polynomiaal. D: bij elke n erbij verdubbelt het werk. Exponentieel."
Ik zeg waarop de klas let: blijft de factor gelijk? Een leerling verklaart waarom rij D niet polynomiaal is.
Ik zeg eerlijk dat vier getallen niets bewijzen: ze laten een patroon zien dat bij de formule hoort. De formule bewijst het (vwo-opdracht 4).
-->

---
clicks: 1
---

# Wat voor groei is Q?

Algoritme Q doet 800, 1600 en 3200 stappen bij n = 10, 11 en 12.

<Keuze :opties="['Lineair', 'Kwadratisch', 'Exponentieel', 'Kubisch']" :goed="2" />

<!--
CONTROLE 3 (0:24 tot 0:25). Doel 1. De klas gebruikt de wisbordjes.
Goed: C. Elke n erbij is twee keer zoveel: proefje 2 met constante factor 2.
A: de leerling ziet "twee keer zoveel" en denkt aan verdubbelen van n, niet aan één erbij. Vraag: "Wat is hier verdubbeld, n of de stappen?"
B en D: de leerling raadt een polynomiale naam. Laat 800 × 2 × 2 × 2 doorrekenen tot n = 20.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 12 bij klik 2 en zet ik de twee proefjes naast elkaar.
-->

---
clicks: 7
---

# Wanneer is werk niet meer haalbaar?

Haalbaar is: binnen een dag klaar, bij 10⁹ stappen per seconde.

<Tijdmuur />

<!--
UITLEG stap 3 (0:25 tot 0:30). Eén nieuw idee: haalbaar is klaar binnen een dag. Ik zeg het woord haalbaar hardop bij de blauwe lijn. De computer doet 1 miljard stappen per seconde. De as is logaritmisch: even ver naar rechts betekent steeds evenveel keer zoveel tijd. De streepjes staan bij 1 s, 1 uur, 1 dag, 1 jaar en de leeftijd van het heelal. De blauwe lijn is één dag.
Bij elke klik vraag ik: "Haalt een balk de blauwe lijn? Welke?" Ik wijs aan. Een leerling verklaart waarom de balk bij elke n erbij twee keer zo lang wordt. n = 10 tot 30: alles ver links. n = 40: 2ⁿ is 18 minuten. n = 50: 13 dagen, voorbij de dag. n = 60: 37 jaar. n = 80: 38 miljoen jaar. n = 100: ongeveer 2900 keer de leeftijd van het heelal.
Terug naar slide 6: n = 30 spelers, een team per seconde: 34 jaar. Met een miljard teams per seconde duurt n = 30 maar ruim een seconde; n = 60 zou al 37 jaar duren.
Ik zeg: n² en n³ blijven bij n = 100 hooguit een milliseconde. Een snellere computer verandert hier weinig aan: een computer die 1000 keer sneller is, haalt bij 2ⁿ maar 10 extra (vwo kent dit uit B1.10; havo: zie opdracht 3 van het werkblad).
-->

---
clicks: 1
---

# Tot welke n kan het binnen een dag?

Het 2ⁿ-algoritme duurt bij n = 40 achttien minuten.

<Keuze :opties="['n = 46', 'n = 120', 'n = 41', 'n = 50']" :goed="0" />

<!--
CONTROLE 4 (0:30 tot 0:31). Doel 3. De klas gebruikt de wisbordjes. Een dag is 1440 minuten. Elke n erbij verdubbelt: 18, 36, 72, 144, 288, 576, 1152 (n = 46, ongeveer 19 uur; zonder afronden 19,5 uur), 2304 (n = 47, ruim een dag).
Goed: A. Een leerling zegt de verdubbelrij hardop.
B: de leerling rekent lineair: 18 minuten erbij per n. C: de leerling stopt na één verdubbeling. D: de leerling onthoudt dat n = 50 al 13 dagen is en kiest dat getal.
Heeft minder dan 80% het goed, dan verdubbel ik de rij op het bord en begint het zelfstandig werken met opdracht 2a klassikaal.
-->

---
clicks: 1
---

# Opdracht 1b: wat voor groei is dit?

| n = 10 | n = 11 | n = 20 |
| --- | --- | --- |
| 5120 | 10 240 | 5 242 880 |

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Exponentieel: bij één n erbij verdubbelt het werk. Van n = 10 naar n = 20 wordt het al 1024 keer zoveel.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:31 tot 0:36). Werkblad opdracht 1. Het voorbeeld in het kader doe ik voor: "Ik deel 140 door 70 en 280 door 140: allebei 2. Eén erbij: 77 gedeeld door 70 is 1,1. Dus polynomiaal, zelfs lineair." Daarna doen we de eerste factor van 1a samen op het wisbordje, met hulp als vraag ("Welke twee getallen deel je door elkaar voor n = 10 naar 20?"), dan de rest van 1a in tweetallen en 1b alleen.
Na 1b, op het wisbordje, voordat ik klik: "Polynomiaal of exponentieel? En met welke factor groeit het van n = 10 naar n = 11?" Goed: exponentieel, × 2 (5 · 2ⁿ).
Wie polynomiaal zegt, deelde 5 242 880 door 10 240 en zag niet dat de factor zelf groeit: ik ga terug naar slide 12, rij D. Wie × 1,1 zegt, kijkt naar het verschil en niet naar de factor.
Heeft minder dan 80% het goed, dan doen we opdracht 1b nog een keer samen en wordt het zelfstandig werken korter (alleen opdracht 2a).
-->

---

# Werk nu zelf verder op het werkblad

- Havo: opdracht 2a, 3a en 3b
- Vwo: opdracht 2a, 4a, 4b en 4c
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Havo 3c, vwo 4d.<br>Thuis havo: 2b tot en met 2d, 3c, 3d en 6.<br>Thuis vwo: 2b tot en met 2d, 4d, 4e, 5 en 6.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 4 en 5 goed gingen. Ik zeg wat er op de slide staat en wijs de timer aan. Alles gaat op papier, een rekenmachine mag.
Huiswerk is de rest: havo opdracht 2b tot en met 2d, 3c, 3d en 6; vwo 2b tot en met 2d, 4d, 4e, 5 en 6. Voor opdracht 6 is een computer nodig.
Ik loop eerst langs wie bij controle 4 of 5 twijfelde: die werkt eerst met mij aan opdracht 2a. Ik vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
-->

---

# Wat neem je mee uit deze les?

1. n = 5, 6, 7: 32, 64, 128 stappen. Welke groei? Hoeveel bij n = 10?
2. Wat is exponentieel, in je eigen woorden?
3. n = 100 000 en 10⁹ stappen per seconde. Is n² haalbaar? En 2ⁿ?

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur. Vraag 1 is doel 1 (exponentieel, n = 10: 1024), vraag 2 is doel 2, vraag 3 is doel 3 (n² wel: 10 seconden; 2ⁿ niet: al bij n = 60 is het 37 jaar).
Na de les sorteer ik op vraag 2. Wie "heel snel" of "heel groot" schrijft, heeft de naam nog niet gekoppeld aan "n staat in de macht". Die leerlingen krijgen aan het begin van G1.2 de ophaalvraag over het verschil.
-->

---
layout: end
---

# Welk algoritme kies jij?

Volgende les: algoritmen vergelijken op groei

<!--
AFSLUITING (0:49). Vooruitblik op G1.2: twee algoritmen voor dezelfde taak, en welke je kiest. De groei bepaalt dat meer dan hoe snel de computer is.
-->
