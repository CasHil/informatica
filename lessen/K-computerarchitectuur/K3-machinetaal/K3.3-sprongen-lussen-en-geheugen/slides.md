---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "K3.3 Lussen en geheugen in machinetaal"
info: Informatica vwo, keuzethema K Computerarchitectuur, subdomein K3 Machinetaal.
layout: cover
---

# Lussen en geheugen in machinetaal

Kan een programma zichzelf slopen?

<!--
Les K3.3 (alleen vwo). Vorige les: K3.2 programmeren in machinetaal. Volgende les: K4.1 (waarom chips verschillen). Daarna komt K4.3 (snellere processors).
Klaarleggen: wisbordjes en stiften, per tweetal een kladblaadje, werkblad K3.3 (één per leerling, uitdelen op slide 6), exit-tickets. Voor het huiswerk: machine.py in de leeromgeving.
Dezelfde machine als in K3.1 en K3.2: 20 cellen, elke instructie is een getal.
-->

---
clicks: 1
---

# In cel 2 staat 504. Welke cel volgt?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Cel 3', 'Cel 2', 'Cel 4', 'Cel 5']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit E1.3. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: C. 504 is opcode 5 (SPRING) met operand 04: de teller wordt 4. Wie A (cel 3) kiest, vergeet de sprong. Wie B kiest, denkt dat de machine blijft staan. Wie D kiest, leest de opcode 5 als celnummer.
Mondeling, uit D1.7, een traceervraag: n = 2, dan while n > 0 met n = n - 1 erin. "Hoe vaak wordt n = n - 1 uitgevoerd?" Twee keer. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 1 of 3 zegt, loopt een while-lus nog niet goed na.
Mondeling daarna: "In Python herhaal je iets met while. Welke instructie herhaalt iets in de machine?" Ik verwacht: SPRING naar een eerdere cel.
-->

---
layout: statement
---

# Hoe tel je 1000 keer iets op?

De machine heeft maar 20 cellen.

<!--
ONTDEKKEN (0:03 tot 0:05). Ik zeg eerst: "4 keer 2 past met LAAD en TEL. 1000 keer 2 niet in 20 cellen."
Een leerling noemt SPRING terug naar een eerdere cel. Goed, dat kennen ze uit E1.3. Ik vraag nog niet naar het stoppen.
-->

---

# Dit moet 4 keer 2 uitrekenen. Cel 1 doet nog niets.

<Machine programma="gat" modus="kaal" />

Neem aantal en uitkomst over. Voer vier rondes uit.

<!--
ONTDEKKEN (0:05 tot 0:09). Ik leg uit: cel 1 bevat 700, dat is TEL #0: A plus 0. Die instructie doet niets, ik heb hem als plaatshouder neergezet. De machine loopt gewoon door.
Cel 12 is de uitkomst (begint op 0), 13 het aantal keer (2), 14 het getal 1, 15 het getal dat erbij komt (4). Lees de getallen met de instructiekaart: 113 is LAAD 13, 314 is AFTREK 14.
Tweetallen voeren vier rondes uit op een kladblaadje (werkblad opdracht 1a, nog niet uitdelen) en schrijven na elke ronde aantal en uitkomst op.
Ik zeg niets over wat in cel 1 moet. Ik loop rond en kijk wie ziet dat het niet stopt.
-->

---
clicks: 5
---

# Na vijf rondes loopt hij nog steeds door

<Machine programma="gat" modus="ronde" />

<!--
ONTDEKKEN (0:09 tot 0:11). Eén klik per ronde. Eerst laat ik de klas hun tabel vergelijken: klopt het?
Uitkomst 4, 8, 12, 16 en aantal 1, 0, -1, -2.
Ik vraag: "Na welke ronde had hij moeten stoppen? Wat zag je op dat moment?" Verwacht: na ronde 2, aantal is 0.
Dan vraag ik: "Wat moet cel 1 doen?" Een leerling zegt: kijken of het 0 is en dan naar STOP. Ik zeg het in één zin terug: cel 1 moet alleen springen als het getal nul is.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Voorspellen waar SPRING0 heen springt
- Een lus in machinetaal afmaken
- Uitleggen welke cellen je mag gebruiken

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Nu deel ik het werkblad uit. Wie opdracht 1 op het blaadje heeft, gaat later door met opdracht 2. Ze hebben zelf bedacht dat de machine een "soms springen" nodig heeft; nu krijgt het een naam.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria. Doel 1 controleer ik bij CONTROLE 1, 2 en 6, doel 2 bij CONTROLE 3, 4 en 6, doel 3 bij CONTROLE 5. Alle drie komen terug in het exit-ticket.
Waarom dit ertoe doet: while en for bestaan niet in de processor. Er is alleen een sprong die soms springt. En een programma en zijn gegevens staan in hetzelfde geheugen.
-->

---
clicks: 2
---

# Eén nieuwe instructie: SPRING0

<Kaart />

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee. Dit is de kaart van K3.1. Klik 1: een nieuwe instructie, SPRING0 n: is A nul, dan wordt de teller n. Is A niet nul, dan gaat de machine gewoon naar de volgende cel.
Klik 2: het getal. Opcode 10 is nieuw, want 0 tot en met 9 zijn bezet. Dus 1008 is opcode 10, operand 08. Let op: niet opcode 1 (LAAD). De opcode is alles voor de laatste twee cijfers.
Ik zeg erbij: SPRING0 kijkt alleen naar A en verandert A niet. Elke chip kiest zijn eigen getallen: de MAAL van K3.1 (opdracht 5) had op een andere chip ook opcode 10.
Er zijn geen andere voorwaarden (zoals kleiner dan nul): dat komt alleen terug in opdracht 5e.
CONTROLE 1 (wisbordje): "Is 500 (SPRING 0) een voorwaardelijke sprong, ja of nee?" (Nee: 500 springt altijd; alleen SPRING0 kijkt of A nul is.)
-->

---
clicks: 1
---

# A is 0. In cel 3 staat 1009. Welke cel volgt?

<Keuze :opties="['Cel 4', 'Cel 3', 'Cel 10', 'Cel 9']" :goed="3" />

<!--
CONTROLE 2 (0:14 tot 0:15). Wisbordjes, tegelijk omhoog.
Goed: D. 1009 is SPRING0 9 en A is nul, dus de teller wordt 9. Wie A (cel 4) kiest, leest 1009 als LAAD 9 of denkt dat bij nul niet gesprongen wordt. Wie B (cel 3) kiest, denkt dat de machine blijft staan. Wie C (cel 10) kiest, leest de opcode als celnummer.
Daarna vraag ik mondeling: "En als A 5 was?" Cel 4. Heeft minder dan 80% het goed, dan laat ik slide 9 klik 2 en klik 18 naast elkaar zien.
-->

---
clicks: 19
---

# Volg de lus: 4 keer 2 uitrekenen

<Machine programma="product" />

<!--
VOORDOEN (0:15 tot 0:21). Eén klik per instructie, 19 klikken. Bij elke klik zeg ik het getal, de opcode en de operand, en de waarden van A en de teller hardop. Voor elke sprong vraag ik: "Waar staat de teller straks?" Haakt een leerling af, dan ga ik terug naar de kaart van slide 7.
Klik 1: 113, opcode 1 (LAAD), operand 13. A wordt 2, het aantal keer dat ik nog moet.
Klik 2: 1008, opcode 10 (SPRING0), operand 8. A is 2, niet nul, dus gewoon naar cel 2. Dit is de test: kan ik eruit?
Klik 3 en 4: 314 en 413. Een keer minder, en terugzetten in cel 13.
Klik 5 tot 7: uitkomst laden, 4 erbij, terugzetten. Klik 8: 500, SPRING 0, altijd springen.
Klik 9 tot 16: dezelfde cellen, nieuwe getallen. De klas voorspelt de teller bij klik 10 en 16. Bij klik 10 is A 1, dus 1008 springt niet. Na ronde twee: aantal 0, uitkomst 8.
Klik 17 en 18: A is 0, nu springt SPRING0 wel. Klik 19: STOP (0), cel 12 is 8. Het programma heeft negen instructies, maar de machine voert er negentien uit.
De klas let op A en de teller; bij klik 18 legt een leerling uit waarom SPRING0 nu wel springt.
Ik zeg twee keer: SPRING0 kijkt alleen naar A, het verandert A niet.
-->

---
clicks: 4
---

# Een lus heeft vier delen

<LusDelen />

<!--
UITLEG stap 2 (0:21 tot 0:23). Per klik één deel: test, aftellen, werk, terug. Links machinetaal met de getallen, rechts Python.
Ik vraag bij elke klik: "Welke regel in Python is dit?" Bij klik 4 zeg ik: het terugspringen staat niet in Python, want while doet dat zelf aan het einde van het blok.
Welke instructie herhaalt? SPRING 0 (500). Welke stopt? SPRING0 8 (1008). Dit komt terug in het exit-ticket.
Ik leg de verbinding: de vier delen staan naast de Python-regels van while uit D1.7.
CONTROLE 3 (wisbordje): "Is een programma van negen instructies zonder SPRING terug een lus, ja of nee?" (Nee: zonder sprong terug herhaalt niets zich.)
-->

---
clicks: 1
---

# Het aantal is 5. Hoe vaak wordt 215 uitgevoerd?

<Keuze :opties="['5', '6', '1', '4']" :goed="0" />

<!--
CONTROLE 4 (0:23 tot 0:24). Goed: A. 215 is TEL 15. Bij aantal 2 twee keer (slide 9), dus bij 5 vijf keer.
Wie B (6) kiest, telt de laatste test mee. Wie C kiest, ziet één ronde. Wie D kiest, telt er één te weinig.
Heeft minder dan 80% het goed, dan doe ik slide 9 opnieuw en tellen we hoe vaak 215 voorbijkomt.
-->

---

# Programma en gegevens delen één geheugen

<Machine programma="product" modus="kaal" zones />

<!--
UITLEG stap 3 (0:24 tot 0:26). Eén nieuw idee: de machine kent geen verschil tussen instructies en gegevens, het zijn allemaal getallen. Jij bepaalt waar wat staat.
Cel 0 tot en met 8 programma, 12 tot en met 15 gegevens, de rest (9 tot en met 11 en 16 tot en met 19) vrij. Een vrije cel bevat 0.
Ik vraag: "Welke cellen mag BEWAAR veilig beschrijven?" Gegevens en vrije cellen. Ik laat de klas het zeggen voordat ik naar de volgende slide ga.
-->

---
clicks: 8
---

# Wat gaat er mis met BEWAAR 7?

Voorspel: loopt hij door, stopt hij of loopt hij vast?

<Machine programma="bug" />

<!--
UITLEG stap 3 vervolg (0:26 tot 0:27). Eerst voorspellen: in cel 6 staat nu BEWAAR 7 in plaats van BEWAAR 12. Wat gebeurt er? Handen omhoog: loopt door, stopt of loopt vast. De klas let op cel 7 en op wat de machine daar ophaalt.
Dan klik ik. Klik 7: BEWAAR 7 (407) schrijft de uitkomst 4 in cel 7. Cel 7 was 500, SPRING 0.
Klik 8: de machine haalt het getal 4 op als instructie, snapt er niets van en stopt met een foutmelding: 4 is geen instructie. Een leerling legt uit waarom de machine stopt.
Opdracht 4b gaat hierover.
-->

---
clicks: 1
---

# Je wilt een nieuw getal bewaren. Welke cel?

<Keuze :opties="['Cel 13', 'Cel 7', 'Cel 10', 'Cel 15']" :goed="2" />

<!--
CONTROLE 5 (0:27 tot 0:28). Goed: C, cel 10 is vrij.
Cel 13 (A) bevat het aantal. Cel 7 (B) is een instructie: 500, SPRING 0. Cel 15 (D) bevat het getal 4 dat je nog nodig hebt.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 12 en vraag ik: "Wat staat er in cel 7, en wat in cel 10?"
-->

---
clicks: 3
---

# Samen: tel 3 + 2 + 1 op met een lus

<Machine programma="som" modus="kaal" :verberg="[0,1,2,3,4,5,6,7]" :groepen="[[0,1],[2,3],[4,5,6,7]]" />

Vul opdracht 2 in op je werkblad.

<!--
BEGELEIDE INOEFENING (0:28 tot 0:34), werkblad opdracht 2. Cel 12 is de som (0), cel 13 is n (3), cel 14 is een (1). Cel 8 is STOP. De klas schrijft bij elke cel de instructie én het getal (kaart erbij).
Ik doe (2 min): cel 0 en 1. "Een lus begint met de test. LAAD 13 is 113, SPRING0 8 is 1008. De test doet niets met A, dus A is nog steeds n." Klik 1 laat het zien.
Wij doen (2 min): cel 2 en 3, het werk. Ik vraag: "Wat staat er nu nog in A, en welke instructie telt de som daarbij op?" (TEL 12 is 212, BEWAAR 12 is 412.) De klas zegt het mee. Dan klik ik (klik 2).
Jij doet (2 min): cel 4 tot en met 7, het aftellen en het terugspringen. Dat kennen ze van slide 10. Wie het getal niet vindt, schrijft eerst de woorden en vult de getallen bij klik 3 in. Na twee minuten doe ik klik 3.
-->

---
clicks: 1
---

# n begint op 3. Wat staat aan het eind in de som?

<Keuze :opties="['3', '6', '9', '0']" :goed="1" />

<!--
CONTROLE 6 (0:34 tot 0:35). Goed: B. 3 plus 2 plus 1 is 6.
Wie A kiest, leest alleen de eerste ronde. Wie C kiest, rekent 3 keer 3. D is de beginwaarde van de som.
Heeft minder dan 80% het goed, dan lopen we opdracht 2 samen na, ronde voor ronde, met aantal en som op het bord.
-->

---

# Werk nu zelf verder op het werkblad

- Basis: opdracht 3 en 4
- Verdieping: opdracht 4 en 5
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik

Klaar? 6a op papier, dan 7. Thuis basis: 5 en 6. Thuis verdieping: 6.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 5 en 6 goed gingen.
Basis: opdracht 3 (5 min) en 4 (4 min). Verdieping: opdracht 4 (3 min) en 5 (6 min). Wat niet af is, wordt huiswerk.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Op papier; opdracht 6 heeft een computer nodig.
De instructie telt mee in de tien minuten. De eerste twee minuten werkt iedereen zonder hulp. Ik kijk tijdens het rondlopen mee. Wie bij een controle onder de 80% zat, werkt eerst met mij aan opdracht 3. Feedbackvragen op aanpakniveau: "Wat is je volgende stap?" en "Hoe controleer je dat?"
-->

---

# Wat neem je mee uit deze les?

1. A is 0, cel 4 bevat 1009. Welke cel volgt?
2. Wat doet SPRING in een lus? En SPRING0?
3. Een programma staat in cel 0 tot en met 8. Wat kan BEWAAR 3 stukmaken?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 cel 9 (bij A is 3: cel 5). 2 terug herhaalt, SPRING0 stopt als A nul is. 3 cel 3 is een instructie en wordt overschreven door een getal.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 2 goed, dan begin ik de volgende les met één minuut over slide 10 van deze les.
-->

---
layout: end
---

# Waarom zijn er zoveel soorten chips?

Volgende les: van telefoon tot supercomputer

<!--
AFSLUITING (0:49 tot 0:50). Een programma van negen instructies voerde er 19 uit. Elke instructie kost drie stappen. Hoeveel stappen zijn dat? Daar komt K4.3 op terug.
-->
