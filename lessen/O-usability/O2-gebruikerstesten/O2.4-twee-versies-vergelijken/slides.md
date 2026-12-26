---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "O2.4 Twee ontwerpen vergelijken: is B echt beter?"
info: Informatica vwo, keuzethema O Usability, subdomein O2 Gebruikersonderzoek.
layout: cover
---

# Is B echt beter?

Twee versies vergelijken

<!--
Les O2.4 (alleen vwo). Vorige les in het thema: O2.3 Van testresultaten naar verbeterpunten.
Klaarleggen: per tweetal een dobbelsteen (of een dobbelsteen-app op de telefoon, als de school dat toestaat), wisbordjes en stiften, werkblad O2.4, exit-tickets.
Zet schudtest.py en valsalarm.py klaar in de digitale leeromgeving; de code van allebei staat ook op het werkblad.
Het bord is leeg: ik teken er straks een tabel met twee kolommen op.
-->

---
clicks: 1
---

# Welke uitkomst is een meting?

Schrijf de letter op je wisbordje.

<Keuze :opties="['De gebruiker vond de test leuk', 'Het ontwerp is rommelig', 'De gebruiker bestelde in 48 seconden', 'De gebruiker lijkt tevreden']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit O2.2 (waarnemen en meten): een meting is een getal dat je met een tweede waarnemer ook zou vinden.
Iedereen schrijft op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
C is goed. A, B en D zijn meningen of indrukken: ze zijn niet te tellen.
Brug: "Vandaag gaat het om metingen van twee versies, en om wat je ermee mag zeggen. Elke meting is dan: gelukt of niet gelukt, volgens de meetregels van O2.2."
-->

---
clicks: 1
---

# Wat doet random.shuffle(pot)?

<Keuze :opties="['Geeft een geschudde kopie terug', 'Schudt de lijst zelf, geeft niets terug', 'Kiest één element uit de lijst', 'Telt de elementen']" :goed="1" />

<!--
VOORKENNIS (0:02 tot 0:04). Ophalen uit D1.21: shuffle verandert de lijst zelf.
Iedereen schrijft een letter op en houdt die tegelijk omhoog. Wie A kiest, schrijft straks pot = random.shuffle(pot), en dat maakt van pot de waarde None. Dat hebben we in D1.21 gezien.
Brug: "Die functie hebben we vandaag nodig, om gebruikers door elkaar te gooien."
Mondelinge vraag uit D1.2 en D1.14 (een eerdere unit): "vaker is 0. Een lus telt drie keer vaker = vaker + 1. Wat is vaker daarna?" (3). Ik gebruik het naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen. Weet iemand het niet, dan lopen we dit ene voorbeeld samen na op het bord.
-->

---

# Twee gelijke knoppen: hoe vaak verschilt het?

Versie A en B zijn precies hetzelfde. Elk 10 gebruikers, bij ongeveer 2 van de 3 lukt de taak. Hoe vaak verschilt het aantal geslaagden met 2 of meer?

- **A** Bijna nooit (minder dan 1 op 10)
- **B** Soms (ongeveer 1 op 4)
- **C** Bijna de helft van de keren
- **D** Meestal (meer dan 3 op 4)

<!--
ONTDEKKEN (0:04 tot 0:06). Dit is een voorspelling, geen controle: ik leg niets uit.
Ik tel de handen per letter en schrijf de aantallen op het bord; die vergelijken we straks met wat de klas zelf vindt.
De goede letter (C) verklap ik nog niet: deze slide toont het antwoord nog niet. Ik noem het pas na de dobbelstenen, op slide 6.
-->

---

# Test het zelf, met een dobbelsteen

- Gooi 10 keer voor versie A
- Gooi 10 keer voor versie B
- 1 tot en met 4 is gelukt
- Schrijf op: A, B en B min A

<Timer :minuten="3" />

<!--
ONTDEKKEN (0:06 tot 0:10). Dezelfde dobbelsteen voor A en voor B: de twee knoppen zijn dus echt gelijk. Dat zeg ik hardop.
Eén worp is één gebruiker. 1 tot en met 4 is "taak gelukt" (kans 2 op 3), 5 of 6 is "mislukt".
Ik loop rond en schrijf op het bord twee kolommen: B min A per tweetal. Na 3 minuten stop ik, ook als niet iedereen klaar is.
Daarna vraag ik: "Hoeveel tweetallen hebben B min A van +2 of meer? Hoeveel van -2 of minder? Hoeveel een verschil van 0 of 1?" Ik turf het.
Let op: ik zeg nog niet wat de uitkomst betekent.
-->

---
clicks: 5
---

# Dezelfde knop, toch vaak een verschil

<Identiek />

<!--
ONTDEKKEN (0:10 tot 0:13). Ik bedien deze slide in het venster dat de klas ziet.
Eerst terug naar de voorspelling van slide 4: de goede letter is C. Pas na de klik laat ik het zien.
Klik 0: ronde 1, A 6 en B 8. "Dat was mijn eerste test. Wat zeggen jullie: B is beter?" Ik laat ze reageren. Het is toeval: de knoppen zijn gelijk.
Klik 1 en 2: ronde 2 (6 tegen 6, geen verschil) en ronde 3 (A 7, B 5: nu is A beter). Het verschil springt heen en weer.
Klik 3: tien rondes. Klik 4: honderd. Klik 5: duizend. Geel: B minstens 2 hoger. Donker: A minstens 2 hoger.
De klas voorspelde met de letter van slide 4 en let op hoe vaak geel en donker voorkomen. Een leerling verklaart waarom gelijke knoppen toch een verschil geven.
Onderaan staat hoe vaak dat was. Ik vergelijk dit met het bord: "Zat onze klas er in de buurt?" Ongeveer 48% van de rondes (24% geel, 24% donker).
Ik zeg hardop: "B is hier in ongeveer een kwart van de rondes minstens 2 hoger, terwijl B niet beter is. Een tester die dan roept dat B beter is, heeft het mis."
-->

---
layout: statement
build: words
---

# Een verschil kan <Marker>toeval</Marker> zijn

<!--
ONTDEKKEN (0:13 tot 0:14). De ontdekking in één zin. De vraag die nu overblijft: hoe groot moet een verschil zijn voor we het geloven?
Dat noemen we vandaag: toeval uitsluiten. Ik zeg het woord "toevalskans" nog niet; dat komt in de volgende stap.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen: waarom een verschil toeval kan zijn
- Aflezen: wat de toevalskans betekent
- Kiezen: aangetoond of niet, met het getal

</Stagger>

<!--
DOELEN (0:14 tot 0:15). De doelen komen pas na het dobbelspel: jullie hebben het idee van doel 1 al zelf gevonden.
Waarom dit ertoe doet: een ontwerpteam beslist op zo'n test of een nieuwe versie live gaat. Wie een toevalsverschil voor winst houdt, bouwt iets om dat niets oplevert. Wie een echte winst wegstopt, laat iets liggen.
Nog niet in deze stap: formules, de woorden p-waarde en t-toets, en wanneer je meer dan twee versies vergelijkt.
-->

---
clicks: 4
---

# Doe alsof er geen verschil is, en schud

<Schudden />

<!--
UITLEG stap 1 (0:15 tot 0:19). Eén nieuw idee: de schudtest. Ik bedien deze slide in het venster dat de klas ziet.
Klik 0 (voorspellen): "Dit is ons echte resultaat: A 12 van 20, B 16 van 20. B min A is +4. Is B beter?" Vraag: "Wat zouden jullie willen weten voordat je het gelooft?"
Klik 1: "Alle 40 gebruikers in één pot: 28 geslaagd, 12 mislukt. Dit is de wereld waarin A en B niet verschillen."
Klik 2 tot 4: "Ik schud en deel de pot in twee groepen van 20. Dit is wat toeval doet." De eerste schudronde geeft al +4: precies wat we vonden, puur door toeval.
De klas let op de eerste schudronde; een leerling verklaart waarom die al +4 kan geven.
Ik zeg bij klik 4: "Drie rondes is te weinig om iets te zeggen. Dat moet de computer duizend keer doen."
-->

---
clicks: 1
---

# Waarom doen we alle uitkomsten in één pot?

<Keuze :opties="['Zo zijn beide groepen even groot', 'Zo kunnen we het totaal uitrekenen', 'Zo kiezen we de grootste groep', 'We doen alsof A en B niet verschillen']" :goed="3" />

<!--
CONTROLE 1 (0:19 tot 0:20). Wisbordjes, tegelijk omhoog. Controleert doel 1: het verschil kan er zijn zonder dat de versies verschillen.
D is goed. A klopt niet als reden: de groepen waren al even groot.
Wie B kiest, ziet de pot als rekenhulp: terug naar slide 9, klik 1: de pot is de wereld zonder verschil.
Wie C kiest, snapt de test niet: er wordt niemand gekozen.
Heeft minder dan 80% het goed, dan laat ik slide 9 nog eens zien, klik 1 en 2 samen, en vraag ik een leerling het in eigen woorden te zeggen.
-->

---
class: code-compact
---

# Zo schudt Python de pot duizend keer

```python {all|3|4|5-6|7-8|9-10|11}
import random

pot = [1] * 28 + [0] * 12
vaker = 0
for ronde in range(1000):
    random.shuffle(pot)
    a = sum(pot[:20])
    b = sum(pot[20:])
    if b - a >= 4:
        vaker = vaker + 1
print(vaker / 1000)
```

<!--
VOORDOEN, hardop denken (0:20 tot 0:24). De eerste regel is import random uit D1.21. Eén klik per denkstap. Ik loop de code regel voor regel na en noem de waarden hardop. Haakt een leerling af, dan ga ik terug naar de pot van slide 9, klik 1 en 2, en doe ik één schudronde met de klas.
Klik 1: "28 enen en 12 nullen. Een één is een gebruiker bij wie het lukte. Dat is onze pot." Eerst geef ik de drie hulpmiddelen kant-en-klaar: [1] * 28 is een lijst met 28 enen, sum telt de getallen in een rij op, en pot[:20] is de eerste 20 elementen, pot[20:] de rest.
Klik 2: "Ik tel nog niets. Vaker is mijn teller: hoe vaak was toeval minstens zo groot als wat we vonden?"
Klik 3: "Duizend keer. Elke keer: schud de pot. De lijst zelf verandert, dus geen pot = ervoor."
Klik 4: "De eerste 20 zijn versie A, de rest versie B. Ik tel hoeveel enen elke groep heeft."
Klik 5: "Is B min A minstens 4? Dat was ons echte verschil. Dan telt deze ronde mee."
Klik 6: "Aan het eind deel ik door 1000. Dat is het deel van de rondes."
Ik vraag: wie weet wat 4 hier is? Het gevonden verschil (16 min 12).
-->

---
clicks: 1
---

# Hoe vaak haalt toeval een verschil van +4?

<Schudden :start="5" />

<!--
VOORDOEN (0:24 tot 0:25). Dit is de uitvoer van de code op de vorige slide, duizend schudrondes, nu als diagram.
Klik 0: tien rondes. "Is dit genoeg?" Nee: het diagram springt nog.
Klik 1: duizend rondes. Het getal in het midden is hoe vaak B min A minstens +4 was: 142 van 1000, dus ongeveer 14 of 15 van elke 100 rondes (exact uitgerekend: 15,0%).
"Dit noemen we de toevalskans: het deel van de schudrondes waarin toeval een even groot verschil geeft." In de statistiek heet dit de p-waarde; dat woord zeg ik één keer.
Draait de klas de code zelf, dan komt er niet precies hetzelfde getal uit: ongeveer 0,12 tot 0,18 is normaal. Dat geldt voor elke schudtest.
-->

---

# Wat mag je dan zeggen?

<v-clicks>

- Toevalskans 5% of minder: **aangetoond**
- Meer dan 5%: **niet aangetoond**, en dat is niet hetzelfde als gelijk

</v-clicks>

<div class="les-bijschrift">5% is een afspraak, geen natuurwet.</div>

<!--
UITLEG stap 2 (0:25 tot 0:27). Eén nieuw idee: wat de toevalskans toelaat.
Klik 1: "Aangetoond: bij deze groepen is toeval een slechte verklaring. Je zegt: B scoort hoger, en dat is niet alleen toeval."
Klik 2: "Niet aangetoond: we weten het niet. B kan beter zijn, maar de test is te klein om het te zien. Dat is iets anders dan: gelijk."
Vergelijking: een rechter die zegt "niet bewezen" zegt niet "onschuldig".
Nog niet in deze stap: waarom precies 5% (afspraak, het bepaalt wel hoeveel valse alarmen je krijgt; verdieping opdracht 3), en het woord "significant".
-->

---
clicks: 1
---

# Toevalskans 15%. Welke conclusie klopt?

<Keuze :opties="['Niet aangetoond dat B beter is', 'B is bewezen beter', 'A en B zijn gelijk', 'De test is mislukt']" :goed="0" />

<!--
CONTROLE 2 (0:27 tot 0:28). Controleert doel 2 en 3: de toevalskans lezen en vertalen naar een zin. Wisbordjes, tegelijk omhoog.
A is goed. B: "bewezen" kan nooit uit een kans van 15%. C: geen bewijs van een verschil is geen bewijs van gelijkheid. D: de test is gelukt, hij laat alleen niets zien.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 13, klik 2, en doen we de rechter vergelijking.
-->

---
clicks: 3
---

# Hetzelfde verschil, meer gebruikers: wat gebeurt er?

<Groepsgrootte />

<!--
UITLEG stap 3 (0:28 tot 0:31). Eén nieuw idee: groepsgrootte. Ik bedien de slide in het venster dat de klas ziet.
Overal 60% tegenover 80%: hetzelfde verschil van 20 procentpunt. Voor elke rij is het getal de toevalskans (exact uitgerekend; de schudtest komt er dichtbij).
De klas let op het getal in de rij; een leerling verklaart waarom de kans daalt terwijl het verschil gelijk blijft.
De klas voorspelt eerst: klik 0 laat 10 per versie zien (31%). Ik vraag: "Wat gebeurt er bij 50 per versie?" De klas schrijft het op, dan komt klik 2. En bij 100? Dan klik 3.
Conclusie hardop: "Het verschil is niet groter geworden. Maar toeval haalt zo'n verschil in een grote groep zelden. Meer gebruikers is geen grotere winst: het is meer zekerheid."
Nog niet in deze stap: hoeveel gebruikers je nodig hebt (dat hangt af van de kleinste winst die je wilt zien).
-->

---
clicks: 1
---

# 50 per versie, kans 2,4%. Welke zin klopt?

<Keuze :opties="['De kans dat B beter is, is 97,6%', 'B is bewezen beter dan A', 'Toeval geeft zo\'n verschil in 2,4% van de rondes', 'Het verschil is groot, dus belangrijk']" :goed="2" />

<!--
CONTROLE 3 (0:31 tot 0:32). Controleert doel 3 en 2. Wisbordjes, tegelijk omhoog.
C is goed. A is de bekendste fout: de toevalskans is niet de kans dat B beter is, maar hoe vaak toeval dit verschil geeft als er niets verschilt.
B: "bewezen" is te sterk. D: aangetoond zegt niets over hoe groot of hoe belangrijk het effect is.
Heeft minder dan 80% het goed, dan laat ik slide 12 nog eens zien en laat ik een leerling de zin "het deel van de schudrondes waarin toeval ..." herhalen.
-->

---
clicks: 1
---

# Schrijf de conclusie in één zin

40 per versie. A: 24 gelukt. B: 32 gelukt. Uitvoer van de schudtest: `0.043`

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Aangetoond: toeval geeft zo'n verschil in 4,3% van de rondes. B scoort hoger.

</div>

<!--
CONTROLE 4 (0:32 tot 0:35). De klas schrijft en laat het zien op het wisbordje. Dit is "jij doet": iedereen schrijft zelf een zin, daarna kijkt de buur mee. Loopt iemand vast, dan help ik met een vraag ("Is 0.043 kleiner of groter dan 0,05, en welk woord hoort daarbij?").
Ik loop langs en kijk of er drie dingen in staan: aangetoond of niet, het getal, en wie hoger scoort. Eerst schrijft de klas, dan pas klik ik.
Veelgemaakt: "B is bewezen beter" (te sterk), "er is 4,3% kans dat B beter is" (verkeerd gelezen). Ik lees twee zinnen voor zonder naam.
Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld op het bord (20 per versie, uitvoer 0.12) voordat de klas zelfstandig werkt.
-->

---

# Draai nu zelf de schudtest

- Basis: opdracht 2, a tot en met d
- Verdieping: 2a, 2c, dan 3
- De eerste twee minuten werk je zonder hulp
- Vast? Eerst je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 6. Ik kijk mee.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 2 en 3 goed gingen en minstens de helft van de zinnen bij controle 4 goed was.
Ik zeg de zes punten: wat (de route), hoe (alleen achter een eigen computer, de eerste twee minuten zonder hulp), hoe lang (de timer, tien minuten), hulp (eerst je buur, dan ik), het werk (ik lees de conclusies mee; het werkblad neem je mee: wat niet af is, is huiswerk, en je levert het de volgende les in) en klaar (opdracht 6). Start met het bestand schudtest.py.
Wie bij controle 2 tot en met 4 fout had, werkt eerst met mij aan opdracht 2a. Ik vraag "Hoe controleer je dat je conclusie bij de toevalskans past?".
Computers starten kost ongeveer 2 minuten; reken dat mee. Ik loop eerst langs de leerlingen die bij een wisbordje twijfelden.
Basis: drie meetuitkomsten door het bestand laten draaien en een conclusie schrijven. Verdieping: twee uitkomsten, en dan zelf onderzoeken hoe vaak een test een vals alarm geeft.
Wat niet af is, is huiswerk: ongeveer 10 minuten voor de basisroute, 15 voor de verdieping.
-->

---

# Wat neem je mee uit deze les?

1. Twee gelijke knoppen: A 4 van 10, B 7 van 10. Kan dat? Waarom?
2. De schudtest drukt 0.032 af. Wat betekent dat?
3. 15 per versie, kans 0,18. Wat concludeer je, en wat doe je dan?

<!--
EXIT-TICKET (0:45 tot 0:50). Op een briefje, naam erop, inleveren bij de deur. Ze schrijven eerst 4 minuten. Het werkblad nemen ze mee naar huis.
Antwoord 1: ja, bij gelijke knoppen komt dat vaak voor (een verschil van 3 of meer, in welke richting dan ook, komt bij gelijke knoppen in ongeveer 1 op 4 rondes voor); dat is toeval. Doel 1.
Antwoord 2: in 3,2% van de schudrondes was toeval minstens zo groot als het gevonden verschil; aangetoond. Doel 2.
Antwoord 3: niet aangetoond (meer dan 5%); meer gebruikers testen. Niet: "gelijk" of "bewezen". Doel 3.
Na de les noteer ik per vraag het percentage goed en fout. Zegt een kwart of meer bij vraag 3 "gelijk", dan herhaal ik aan het begin van de volgende les (O1.5) in één minuut de rechter-vergelijking van slide 13.
-->

---
layout: end
---

# Wat als het verschil klein is, maar aangetoond?

Opdracht 5 op het werkblad

<!--
AFSLUITING (0:49). Een vraag om mee te nemen: 5000 gebruikers per versie, een verschil van 2 procentpunt, aangetoond. Is het de moeite? Dat staat in opdracht 5 van het werkblad (huiswerk, verdieping). Geen belofte over de volgende les.
-->
