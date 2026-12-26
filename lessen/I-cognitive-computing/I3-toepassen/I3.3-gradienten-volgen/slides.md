---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "I3.3 Gradiënten: hoe een AI-model zichzelf verbetert"
info: Informatica vwo, thema I Cognitive computing, subdomein I3 Toepassen.
layout: cover
---

# Hoe een AI-model zichzelf verbetert

Kun je een dal vinden in de mist?

<!--
Les I3.3 (alleen vwo). Vorige les: I2.7 Reinforcement learning: leren door belonen (de laatste vwo-les van I2). Daarna sluit dit de verdieping van thema I af.
Klaarleggen: wisbordjes en stiften, werkblad I3.3 (één per leerling), exit-tickets, rekenmachines. Ik bedien de ontdekslide (3) in het venster dat de klas ziet.
-->

---
clicks: 1
---

# Wat wordt de nieuwe schatting?

Schatting 0,60, beloning 1, stapgrootte 0,2, zoals bij leren door belonen.

<Keuze :opties="['0,80', '0,72', '0,68', '1,00']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit I2.7. Iedereen schrijft een letter op het wisbordje. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: C. Verrassing is 1 min 0,60 is 0,40. Een vijfde daarvan is 0,08. 0,60 plus 0,08 is 0,68.
Wie A kiest, telt de stapgrootte 0,2 erbij zonder te vermenigvuldigen met de verrassing. Wie B kiest, rekent met een verkeerde verrassing. Wie D kiest, zet de schatting op de beloning: dat is geen stapje.
Mondelinge ophaalvraag uit D1.8: "Wat doet for ronde in range(1000)? Hoe vaak loopt de lus, en welke waarde heeft ronde de laatste keer?" (1000 keer, laatste waarde 999). Ik wacht minstens drie seconden en kies de beurt met een naamstokje. Ik heb dit straks nodig bij de code.
Brug: "In I2.7 wisten we hoe ver we ernaast zaten: de verrassing. En de stap was een vijfde daarvan. Vandaag weten we niet hoe ver we ernaast zitten. We kunnen alleen de fout meten. Hoe weet je dan welke kant op en hoe ver?"
-->

---

# Vind de laagste fout in de mist

Je ziet de grafiek van de fout niet. Welke a meten we? Elke meting geeft de fout bij a en bij a + 0,01.

<Mist />

<!--
ONTDEKKEN (0:04 tot 0:12). Bedien deze slide in het venster dat de klas ziet. Eerst leg ik het idee uit: je staat in de mist op een berg en voelt alleen de grond. Je mag meten waar je wilt tussen min 0,5 en 2,5, en de klas bepaalt waar.
Nu krijgt iedereen het werkblad, gevouwen: alleen opdracht 1 is te zien. Verder staat het recept, en dat verklapt de ontdekking.
Opdracht: vind de a met de laagste fout in zo weinig mogelijk metingen. Het doel is een fout onder 2,5.
Ik start bij a = 0, typ 0 in het veld en klik op Meet. Dan vraag ik: "De helling is min 286. Wat betekent dat? Welke a meten we nu?" De klas kiest eerst op het wisbordje (werkblad opdracht 1a: schrijf je volgende a), ik turf en kies de meest gekozen a.
Ik verwacht dat de eerste keuze vaak een grote stap is (0,5 tot 1) of juist een kleine (0,1). Ik vraag steeds: "Waarom die a? Waar zegt de helling dat je heen moet?" De ontdekking: een grote negatieve helling betekent een lange stap naar rechts, een kleine helling een korte stap. De klas zegt de verhouding zelf; ik zeg het niet.
Ik zet het landschap pas aan het eind aan ("Toon het landschap") en vergelijk: wij gebruikten X metingen. Alles proberen, van 0 tot 2 in stapjes van 0,01, zou 201 metingen kosten.
De klas let op de helling in de eerste regel en op hoe ver de stap daarna is. Een leerling legt bij elke gekozen a uit waarom die a past bij de helling.
Tijd: 2 minuten uitleg en eerste meting, 5 minuten metingen, 1 minuut terugkijken. Werkblad opdracht 1: noteer elke meting.
-->

---
layout: statement
build: words
---

# Hoe <Marker>steiler</Marker>, hoe groter de stap

<!--
ONTDEKKEN (0:12 tot 0:13). De ontdekking in één zin, net door een leerling in eigen woorden gezegd. Nu krijgt het een naam: de helling is de verandering van de fout per stapje in a.
Ik vraag: "En welke kant op?" Tegen de helling in: is de helling negatief, dan gaat a omhoog; is hij positief, dan gaat a omlaag.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De helling uit twee fouten bepalen
- Een stap tegen de helling uitrekenen
- Aanwijzen waar Python de hellingen meet

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen pas na het spel: de klas heeft zelf gevonden hoe je stapt.
Waarom dit ertoe doet: een groot neuraal netwerk, ook een taalmodel, leert door steeds de helling te meten en een stukje omlaag te stappen. Wie dit snapt, ziet wat training is.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Controle: doel 1 bij controle 1, doel 2 bij controle 2, 3 en 4, doel 3 bij controle 5, 6 en 7. Alle drie komen terug in het exit-ticket.
-->

---
clicks: 4
---

# De helling meet je met twee fouten

<HellingMeten />

<!--
UITLEG stap 1 (0:14 tot 0:16). Eén nieuw idee: de helling als getal. Eén klik per regel.
Klik 1: "De fout bij a is 0: 103,52. Dat is de Mist van zonet." Klik 2: "Een stapje van 0,01 verder. De fout wordt 100,66." Klik 3: "Het verschil is min 2,86: de fout daalt." Klik 4: "Dat verschil heeft alleen betekenis per stapje. Deel het door 0,01, dan heb je de helling: min 286. Per hele stap van 1 in a zou de fout dus 286 dalen, als de helling hetzelfde bleef."
Ik zeg erbij: het getal 0,01 is willekeurig gekozen; het kleinere stapje is nauwkeuriger. In Python straks 0,001.
Het woord afgeleide laat ik hier weg. Wie het kent uit wiskunde: dit is hetzelfde, nu gemeten in plaats van uitgerekend met een formule.
-->

---
clicks: 1
---

# Welke helling, en welke kant gaat a op?

Fout bij a = 1: 19,92. Fout bij a = 1,01: 21,14.

<Keuze :opties="['Helling +122, a omhoog', 'Helling +122, a omlaag', 'Helling −122, a omlaag', 'Helling +1,22, a omlaag']" :goed="1" />

<!--
CONTROLE 1 (0:16 tot 0:17). Iedereen houdt het wisbordje tegelijk omhoog. Doel 1.
Goed: B. Verschil 21,14 min 19,92 is 1,22. Gedeeld door 0,01 is 122. Positief: de fout stijgt als a groter wordt, dus a moet omlaag.
Wie A kiest, rekent goed, maar kiest de verkeerde kant: hij volgt de helling in plaats van er tegenin te gaan. Wie C kiest, krijgt het teken verkeerd. Wie D kiest, vergeet te delen door 0,01.
Heeft minder dan 80% het goed, dan laat ik slide 6, klik 3 en 4, nog eens zien: verschil, dan delen door het stapje. Ik teken een mini-schets van een helling omhoog op het bord.
-->

---
clicks: 4
---

# Elke stap gaat tegen de helling in

<AfdalenSpoor />

<!--
VOORDOEN, hardop denken (0:17 tot 0:21). Eén klik per stap. Voor de eerste klik vraag ik: "Helling min 286, stapgrootte 0,002. Hoe ver, en welke kant?" Dan klik ik.
Bij elke stap zeg ik dezelfde drie zinnen: "Wat is de helling hier?" "Stap is min de stapgrootte maal de helling." "Nieuwe a is de oude a plus die stap."
Klik 0: "We staan op a is nul. De fout is 103,52. Ik meet de helling."
Klik 1: "Helling min 286. Min 0,002 maal min 286 is plus 0,572. a wordt 0,57. De fout is nu 5,87, van 103 naar 6."
Klik 2: "Nu is de helling min 53: veel vlakker. De stap is plus 0,106. a wordt 0,68."
Klik 3: "Helling min 8. Een heel klein stapje: a wordt 0,70."
Klik 4: "De helling is 0. Stap 0. We staan op de bodem: de fout is 2,16."
Ik benadruk: de stap wordt vanzelf kleiner naarmate de helling afneemt. Niemand zegt wanneer te stoppen: als de helling bijna 0 is, gebeurt er bijna niets meer. I2.2 en I2.4 kwamen op hetzelfde resultaat uit, met 1281 en 200 pogingen.
Het recept staat op het werkblad: nieuwe a = oude a min stapgrootte maal helling. We rekenen met een helling op gehele getallen en a op twee decimalen.
-->

---
clicks: 1
---

# Wat wordt de nieuwe a?

Helling −53, stapgrootte 0,002, a = 0,57.

<Keuze :opties="['0,46', '0,11', '0,57', '0,68']" :goed="3" />

<!--
CONTROLE 2 (0:21 tot 0:23). Iedereen houdt het wisbordje tegelijk omhoog. Doel 2. De klas rekent eerst 30 seconden.
Goed: D. Stap is min 0,002 maal min 53 is plus 0,106. 0,57 plus 0,106 is 0,676, afgerond 0,68.
Wie A kiest, trekt de stap af in plaats van het minteken te gebruiken: dat is een stap tegen de daling in. Wie B kiest, geeft alleen de stap en vergeet de oude a erbij op te tellen. Wie C kiest, rekent niets uit.
Heeft minder dan 80% het goed, dan laat ik klik 2 van de vorige slide nog eens zien met de drie zinnen. Bij min keer min: "de helling is negatief, dus we gaan omhoog".
-->

---
clicks: 1
---

# Nu jij: drie stappen na elkaar

Stapgrootte 0,002, a op twee decimalen. Reken rij 3 uit.

| a | fout bij a | fout bij a + 0,01 | helling | stap | nieuwe a |
| --- | --- | --- | --- | --- | --- |
| 1,50 | 131,12 | 134,38 | 326 | −0,652 | 0,85 |
| 0,85 | 6,45 | 7,06 | <span v-click="1">61</span> | <span v-click="1">−0,122</span> | <span v-click="1">0,73</span> |
| 0,73 | 2,28 | 2,41 | | | |

<!--
BEGELEIDE INOEFENING (0:23 tot 0:26). Werkblad opdracht 2, drie rijen, stapgrootte 0,002.
Ik doe: rij 1 staat al in de tabel. Ik zeg hardop: "134,38 min 131,12 is 3,26. Gedeeld door 0,01 is 326. De helling is positief, dus omlaag: min 0,002 maal 326 is min 0,652. 1,50 min 0,652 is 0,85."
Wij doen: rij 2 samen op wisbordjes; ik help met een vraag ("Is de helling positief of negatief, dus welke kant gaat a op?"), niet met het antwoord (verschil 0,61, helling 61, stap min 0,122). Dan klik ik: nieuwe a is 0,73.
Jij doet: rij 3 alleen (1 minuut) op het werkblad. Dan door naar de volgende slide, CONTROLE 3.
Ik let op het volgende: bij rij 1 is de helling positief en gaat a omlaag, bij rij 2 ook. Tijdens het rondlopen controleer ik of ze de stap met het juiste teken bij de oude a optellen.
-->

---
clicks: 1
---

# Rij 3: wat wordt de nieuwe a?

<Keuze :opties="['0,70', '0,76', '0,73', '0,47']" :goed="0" />

<!--
CONTROLE 3 (0:26 tot 0:28). Iedereen houdt het wisbordje tegelijk omhoog. Doel 2.
Goed: A. Verschil 2,41 min 2,28 is 0,13. Gedeeld door 0,01 is 13. Stap is min 0,002 maal 13 is min 0,026. 0,73 min 0,026 is 0,704, afgerond 0,70.
Wie B kiest, telt de stap erbij in plaats van eraf: hij volgt de helling in plaats van er tegenin te gaan (0,73 plus 0,026 is 0,756). Wie C kiest, laat a staan: hij heeft de stap niet toegepast of heeft te vroeg afgerond. Wie D kiest, deelt door 0,001 in plaats van 0,01 (helling 130, stap 0,26).
Heeft minder dan 80% het goed, dan doe ik rij 3 samen op het bord. Zelfstandig werken begint pas daarna.
-->

---
clicks: 8
---

# Welke stapgrootte komt het snelst beneden?

<AfdalenSpoor :stapgroottes="[0.0005, 0.002, 0.006]" :uitleg="false" />

<!--
UITLEG stap 3 (0:28 tot 0:31). Eén nieuw idee: de stapgrootte is een knop die jij kiest. Eerst laat ik voorspellen: "We doen drie keer hetzelfde, met een stapgrootte van 0,0005, 0,002 en 0,006. Welke komt het eerst beneden?" Op het wisbordje kiest iedereen links, midden of rechts. Dan klik ik. Alle drie beginnen bij a = 0.
Klik 1 tot 3: de linker kruipt, de middelste is al bijna beneden, de rechter springt over het dal (a = 1,72, dan min 0,78).
Klik 4 tot 8: links is na 8 stappen nog niet beneden (0,59). Midden staat stil op 0,70. Rechts springt steeds verder weg: de fout wordt groter in plaats van kleiner.
De klas let op waar elke bol na een klik landt ten opzichte van de bodem. Een leerling (naamstokje) legt uit waarom de rechter wegspringt.
Ik zeg: te klein is te langzaam. Te groot springt zo ver over het dal heen dat je aan de andere kant hoger uitkomt. Daar is het steiler, dus de volgende stap is nog groter. Dat is geen toeval: het gebeurt altijd als de stapgrootte te groot is voor deze kromme.
In I2.4 en I2.7 had de stap ook zo'n knop (bij I2.7: 0,2). Het goede getal vind je door proberen. Vaktaal: stapgrootte is hier de leersnelheid uit I3.1.
-->

---
clicks: 1
---

# Stapgrootte 0,006: wat zie je?

<Keuze :opties="['De bol is het snelst beneden', 'De bol springt heen en weer en de fout groeit', 'De bol komt langzaam beneden', 'Er verandert niets']" :goed="1" />

<!--
CONTROLE 4 (0:31 tot 0:32). Iedereen houdt het wisbordje tegelijk omhoog. Doel 2.
Goed: B. De stap is te groot: de bol springt over het dal heen en landt steeds hoger op de wand.
Wie A kiest, denkt dat een grotere stap altijd sneller is. Wie C kiest, beschrijft de kleine stapgrootte (0,0005). Wie D kiest, ziet de beweging buiten beeld niet.
Heeft minder dan 80% het goed, dan laat ik slide 12 nog eens zien, klik 2 en 5 van het rechter paneel. Ik vraag: "Welke kant op, en hoe ver, vergeleken met de afstand tot de bodem?"
-->

---
class: code-compact
---

# Twee knoppen: één helling per knop

`f` is de fout hier. `h` is een klein stapje.
De hellingen van alle knoppen samen heten de gradiënt.

```python {all|6-8|9-10}
a = 0
b = 0
h = 0.001
STAP = 0.002
for ronde in range(1000):
    f = fout(a, b)
    helling_a = (fout(a + h, b) - f) / h
    helling_b = (fout(a, b + h) - f) / h
    a = a - STAP * helling_a
    b = b - STAP * helling_b
```

<!--
UITLEG stap 4 (0:32 tot 0:35). Geen nieuw idee, dezelfde stappen met twee knoppen. De functie fout(a, b) is die van I2.2. Eén klik per deel.
Ik loop de code regel voor regel na en noem de waarden hardop: ronde 1, f is 299,00, helling_a is min 480, helling_b is min 94, a wordt 0,96 en b 0,19. Haakt de klas af, dan ga ik terug naar rij 1 van opdracht 2. Ik wijs erop dat elke regel bij een kolom van de tabel van opdracht 2 hoort.
Klik 0 (alles): "Dit is de hele machine. Begin bij a is 0 en b is 0. Duizend rondes."
Klik 1: de hellingen. "f is de fout hier. Dan de fout een stapje verder in a, en de fout een stapje verder in b. Twee hellingen: één per knop. Samen heten ze de gradiënt." Ik benoem: h is nu 0,001, nauwkeuriger dan 0,01.
Klik 2: de stap. "Elke knop gaat tegen zijn eigen helling in, met dezelfde stapgrootte." Belangrijk: ik reken eerst beide hellingen uit en verander dan pas a en b. Wie dat omdraait, meet b bij een andere a.
Uitkomst na 1000 rondes: a = 0,701, b = 2,719, fout 2,155. De eerste stap vanaf (0, 0) heeft helling min 480 voor a en min 94 voor b (opdracht 4).
Een bewijs dat de gradiënt de steilste richting is, laat ik weg. Wie het wil weten: dat komt bij wiskunde, bij partiële afgeleiden.
CONTROLE 5 (wisbordje): "Een model heeft drie knoppen. Hoeveel getallen zitten er in de gradiënt?" (Antwoord: 3, één helling per knop. Wie 1 schrijft, denkt aan één enkele helling in plaats van alle hellingen samen.)
-->

---
clicks: 1
---

# Wat berekent deze regel?

`helling_b = (fout(a, b + h) - f) / h`

<Keuze :opties="['De nieuwe waarde van b', 'De fout bij b = h', 'Hoe de fout verandert als b een beetje groter wordt', 'Hoeveel b nog moet veranderen']" :goed="2" />

<!--
CONTROLE 6 (0:35 tot 0:36). Iedereen houdt het wisbordje tegelijk omhoog. Doel 3.
Goed: C. Fout een stapje verder minus fout hier, gedeeld door het stapje: de helling van b.
Wie A kiest, verwart de helling met de stap die erna komt (b = b min STAP maal helling). Wie B leest fout(a, b + h) als b = h. Wie D kiest, ziet de helling als de afstand tot de bodem: de helling zegt niets over hoe ver de bodem is.
Heeft minder dan 80% het goed, dan lees ik de regel in drie stukken: "fout hier", "fout een stapje verder in b", "het verschil per stapje".
-->

---
clicks: 1
---

# Hoe vaak roept Python fout() aan per stap?

Stel: het model heeft een miljoen knoppen.

<Keuze :opties="['2', '3', '1000', '1 000 001']" :goed="3" />

<!--
CONTROLE 7 (0:36 tot 0:38). Iedereen houdt het wisbordje tegelijk omhoog. Doel 3.
Goed: D. Eén keer voor f en één keer extra voor elke knop. Bij twee knoppen is het 3, bij een miljoen knoppen 1 000 001.
Wie A kiest, telt alleen de f en een enkele helling. Wie B kiest, denkt aan onze twee knoppen. Wie C kiest, vergeet dat elke knop een eigen meting nodig heeft.
Uitleg na de controle. Alles proberen met negen knoppen en zeven standen is 7 tot de macht 9, ruim 40 miljoen (I2.3). Met meten kost een stap maar 10 keer fout(). Dat is veel beter dan alles proberen. Maar bij een miljoen knoppen kost elke stap een miljoen keer fout() en zijn er duizenden stappen nodig. Dat is nog steeds te veel. Echte netwerken rekenen alle hellingen tegelijk uit, achteruit door het netwerk: terugrekenen (backpropagation). Daar wordt de kettingregel uit de wiskunde voor gebruikt. De naam is genoeg.
Brug naar I3.1: het recept daar was gewicht min leersnelheid maal fout maal invoer. Dat is dit recept, met de helling uit een formule in plaats van gemeten. Dat is opdracht 5 voor wie verdieping doet.
-->

---

# Werk nu zelf verder op het werkblad

- Rij 3 fout? Opdracht 3, dan 4 (basis)
- Rij 3 goed? 4, 5a, 5b (verdieping)
- Alleen, eerst twee minuten zonder hulp
- Vast? Eerst je buur, dan ik

Thuis basis: 6a tot 6c. Verdieping: 5c, 5d, 6. Klaar? Opdracht 7.

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Begin pas als controle 3 en 6 goed gingen. Ik zeg de zes punten: wat (de opdrachten per route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; wat niet af komt is huiswerk) en klaar (opdracht 7 op het werkblad). Anders doe ik eerst opdracht 2 nog eens klassikaal.
Wie rij 3 (controle 3) fout had, doet de basis; wie hem goed had, de verdieping. Basis: 3 (4 minuten) en 4 (4 minuten). Verdieping: 4 (4 minuten) en 5a, 5b (4 minuten); 5c en 5d zijn huiswerk. Opdracht 6 is huiswerk en heeft een computer met Python nodig.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
-->

---

# Schrijf dit op een briefje, met naam

1. Fout bij a = 2 is 344,32, bij 2,01 is 349,62. Helling, en welke kant op?
2. Helling 530, stapgrootte 0,002, a = 2,00. Nieuwe a?
3. Wat gaat mis bij een te grote stapgrootte?

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. Verschil 5,30, gedeeld door 0,01 is helling 530. Positief, dus a omlaag (doel 1). 2. Stap is min 0,002 maal 530 is min 1,06. 2,00 min 1,06 is 0,94 (doel 2). 3. De stap springt over het dal heen en de fout wordt groter in plaats van kleiner; de bol vliegt weg (doel 2).
Doel 3 is gecontroleerd met controle 5, 6 en 7 en komt terug in opdracht 6. Ik schrijf op het bord een vierde regel: "Wat snap je nog niet?"
Na de les noteer ik per vraag het percentage goed en fout. Ik sorteer de briefjes op vraag 1: wie 5,30 of 1,06 antwoordt, vergeet het delen door 0,01 of het minteken.
-->

---
layout: end
---

# Meten, dalen, opnieuw

Zo leren neurale netwerken

<!--
AFSLUITING (0:49 tot 0:50). Dit is de laatste les van thema I. Vat in één zin samen: een neuraal netwerk leert door te meten hoe de fout verandert als een knop beweegt, en stapt een stukje omlaag, vaak, met veel knoppen tegelijk. Wat in I2.2 een lijn was, is in een taalmodel hetzelfde recept met miljarden knoppen.
-->
