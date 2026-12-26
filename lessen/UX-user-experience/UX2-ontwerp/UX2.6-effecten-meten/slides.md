---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "UX2.6 Meten wat je ontwerp doet"
info: Informatica vwo, keuzethema User experience, subdomein UX2 Ontwerp.
layout: cover
---

# Meten wat je ontwerp doet

Wat levert het ontwerp op?

<!--
Les UX2.6 (alleen vwo). Bouwt voort op O2.4 (de schudtest) en op het Fitrun-voorbeeld uit UX1.6.
Klaarleggen: wisbordjes en stiften, werkblad UX2.6, exit-tickets. Computers voor het zelfstandig werken; schudscores.py en schudtest.py (uit O2.4) staan klaar in de digitale leeromgeving.
-->

---
clicks: 1
---

# Wat betekent een toevalskans van 0,18?

15 gebruikers per versie. De toevalskans is het deel van de schudrondes met zo'n groot verschil. Boven 0,05 is niets aangetoond.

<Keuze :opties="['Bewezen dat B beter is', 'Niet aangetoond dat B beter is', 'A en B zijn gelijk', 'Aangetoond dat B beter is']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit O2.4. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Boven 5% is het niet aangetoond. Wie A of D kiest, leest 0,18 als "zeker genoeg". Wie C kiest, noemt niet aangetoond "gelijk": dat is de bekende fout uit O2.4.
Ophaalvraag uit een eerdere les, mondeling (D1.21): "Wat doet random.shuffle(pot) met de lijst pot?" De lijst zelf verandert; er komt geen nieuwe lijst terug. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Weet een leerling dit niet, dan loop ik een korte lijst van drie getallen op het bord stap voor stap na.
Brug: "In UX1.6 maakten we Fitrun eerlijk. Het eerlijke ontwerp heeft misschien minder abonnees. Hoe weet je wat het ontwerp echt oplevert? Vandaag meten we het."
-->

---
layout: statement
---

# Fitrun test twee versies. Wat tel je?

Fitrun is een hardloop-app. A: na de proefweek loopt het abonnement stil door. B: een melding op dag 6. Schrijf één ding op dat je zou meten.

<!--
ONTDEKKEN (0:03 tot 0:05). Fitrun (uit UX1.6). Versie A: stil abonnement na de proefweek. Versie B: de eerlijke melding op dag 6 met opzeggen in één tik. Elke versie krijgt 200 gebruikers.
Iedereen schrijft één ding dat hij zou tellen en houdt het bordje op mijn teken tegelijk omhoog. Ik schrijf drie of vier voorbeelden op het bord: abonnees, tevredenheid, opzeggers, klachten.
Ik zeg nog niet welke maat "de goede" is.
-->

---
clicks: 3
---

# Welke versie is beter?

Stem na elke maat: A of B.

<Maten />

<!--
ONTDEKKEN (0:05 tot 0:11). Bedien deze slide in het venster dat de klas ziet. Het werkblad deel ik pas na klik 3 uit: iedereen vult dan opdracht 1 in.
Klik 1: abonnees na dag 8. Ik vraag: "Welke versie kies je, A of B?" Iedereen zet het antwoord op het bordje en ik tel de handen. A heeft 124 abonnees, B 82: A wint ruim.
Klik 2: het cijfer dat gebruikers na 30 dagen gaven (10 per versie): A 2,9, B 3,8. Opnieuw stemmen. Nu wint B.
Klik 3: abonnees na dag 60: A 54, B 62. Opnieuw stemmen. De klas twijfelt: "Is dat verschil groot genoeg?" Ik zeg: "Dat weten we sinds O2.4: dat is een kwestie van toevalskans. Straks."
Waarop de klas let: welke versie bij elke maat wint. Ik noteer de stemmen per klik op het bord. Vraag: "Waarom is de winnaar steeds anders?" Antwoord: elke maat laat iets anders zien.
-->

---
layout: statement
build: words
---

# Wat je meet, bepaalt <Marker>wie wint</Marker>

Een maat is een getal dat je meet om iets te weten. Kies hem dus met zorg.

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking in één zin. Een maat is een getal dat je meet om iets te weten over een effect. Het woord "maat" krijgt hier zijn betekenis; vanaf nu zeg ik "maat" en niet "meting" of "cijfer".
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een maat bij een effect kiezen
- Zeggen of een verschil is aangetoond
- Met twee maten een besluit nemen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Ze komen na de ontdekking. Doel 1: een maat kiezen bij denken, doen of voelen en opschrijven wat die niet laat zien (controle 1 en exit-ticket). Doel 2: uit de schudtest op cijfers concluderen, met de toevalskans en de zin aangetoond of niet aangetoond (controle 2 en 4). Doel 3: met hoofdmaat en tegenmaat besluiten, in drie zinnen (controle 3). Elk doel heeft een werkwoord en een criterium (Je laat het zien door …).
Waarom dit ertoe doet: wie een ontwerp verantwoordt (eindterm P2), moet kunnen zeggen waaraan hij ziet dat het werkt. Een verkeerde maat laat je het verkeerde ontwerp kiezen.
-->

---
clicks: 3
---

# Bij elk effect hoort een andere maat

<Stagger :at="1">

- Denken: hoeveel goed of fout
- Doen: tel wat gebruikers doen
- Voelen: een cijfer van 1 tot 5

</Stagger>

<!--
UITLEG stap 1 (0:13 tot 0:14). Eén nieuw idee: de maat hoort bij het effect (UX1.2). Denken: een vraag over wat de gebruiker begrijpt, geteld als goed of fout. Doen: iets wat je kunt zien en tellen (abonnee ja of nee, klikken, tijd). Voelen: de gebruiker geeft een cijfer; je kunt een gevoel niet tellen, wel vragen.
Ik zeg erbij: "Een maat is een vervanger voor wat je echt wilt weten. Abonnee na dag 8 is niet 'tevreden klant'. Vraag altijd: wat zegt deze maat niet?"
Wat er niet bij komt: hoe je een goede vragenlijst schrijft, en hoeveel gebruikers je nodig hebt.
-->

---
clicks: 1
---

# Snappen mensen hoe ze moeten opzeggen?

Welke maat past bij deze vraag van Fitrun?

<Keuze :opties="['Aantal abonnees na dag 8', 'Aantal klikken op Opzeggen', 'Cijfer 1 tot 5 op: opzeggen is makkelijk', 'Vraag: hoe zeg je op? Tel goed en fout']" :goed="3" />

<!--
CONTROLE 1 (0:14 tot 0:16), doel 1. Goed: D. Het effect is denken; of iemand iets snapt, meet je met een vraag die goed of fout kan zijn.
Fout A of B: de leerling kiest een gedrag (doen) en leest daar begrip uit. Fout C: een cijfer zegt wat iemand vindt, niet of hij het weet. Ik vraag: "Kun je met deze maat zien of iemand het fout heeft?"
Heeft minder dan 80% het goed, dan doe ik slide 7 opnieuw en vraag ik bij elke maat: "welk effect meet dit?"
-->

---

# Dezelfde schudtest, nu met cijfers

In de pot zitten alle cijfers van A en B samen, van 1 tot 5. Je vergelijkt de som van twee even grote groepen.

| | cijfers van 10 gebruikers | som |
| --- | --- | --- |
| A | 2 3 3 2 4 3 2 3 3 4 | 29 |
| B | 4 4 3 5 4 3 4 4 3 4 | 38 |

<!--
UITLEG stap 2 (0:16 tot 0:17). Eén nieuw idee: de pot uit O2.4 hoeft niet alleen nullen en enen te bevatten. Met cijfers werkt het hetzelfde: schudden, twee groepen, kijken of het verschil minstens zo groot is. Omdat de groepen even groot zijn, vergelijk ik de sommen; dat scheelt delen.
Het echte verschil: 38 min 29 is 9 punten (gemiddeld 3,8 tegen 2,9).
Wat er niet bij komt: waarom dit mag, en wat bij ongelijke groepen.
-->

---
clicks: 1
---

# Het echte verschil is 9. Welke ronde telt mee?

Na het schudden heet de ene groep nep-A, de andere nep-B.

<Keuze :opties="['Nep-B is 10 punten hoger dan nep-A', 'Nep-B is 3 punten hoger dan nep-A', 'Nep-A is 9 punten hoger dan nep-B', 'Nep-A en nep-B zijn gelijk']" :goed="0" />

<!--
CONTROLE 2 (0:17 tot 0:18), doel 2. Goed: A. Een ronde telt mee als toeval minstens zo'n groot verschil geeft, dezelfde kant op.
Fout B: de leerling telt elk verschil ten gunste van B. Fout C: de leerling let niet op de richting. Fout D: de leerling zoekt rondes zonder verschil. Ik vraag: "Is dit minstens zo groot als het echte verschil?"
Heeft minder dan 80% het goed, dan zet ik slide 9 en O2.4 slide 9 naast elkaar.
-->

---
clicks: 4
---

# De schudtest met cijfers

```python {1-3|4-6|7-8|9-10|11}
import random
a = [2, 3, 3, 2, 4, 3, 2, 3, 3, 4]
b = [4, 4, 3, 5, 4, 3, 4, 4, 3, 4]
echt = sum(b) - sum(a)
pot = a + b
vaker = 0
for ronde in range(1000):
    random.shuffle(pot)
    if sum(pot[10:]) - sum(pot[:10]) >= echt:
        vaker = vaker + 1
print(vaker / 1000)
```

<!--
VOORDOEN (0:18 tot 0:22). Ik klik per denkstap. Steeds dezelfde drie zinnen: "Wat is het echte verschil? Wat doet toeval? Hoe vaak is toeval zo groot?"
Klik 0: "De eerste drie regels ken je: import, en nu twee lijsten met cijfers. A en B zijn de cijfers van 10 gebruikers."
Klik 1: "Wat is het echte verschil? De som van B min de som van A: 9. Dan stop ik alles in één pot, a plus b, en zet de teller op nul."
Klik 2: "Wat doet toeval? Duizend keer: eerst schudden. De lijst verandert zelf, dus geen pot = ervoor, zoals in O2.4."
Klik 3: "De eerste 10 in de pot zijn nep-A, de rest nep-B. Is nep-B minstens 9 hoger? Dan telt de ronde mee. Het getal 10 is de groepsgrootte. In het bestand schudscores.py staat len(a); dat doet hetzelfde."
Klik 4: "Hoe vaak is toeval zo groot? Delen door 1000. Ik krijg ongeveer 0,011: in 1,1% van de rondes geeft toeval zo'n verschil."
Wat nieuw is ten opzichte van O2.4: de pot bevat cijfers, en ik vergelijk sommen.
Ik loop de code regel voor regel na en zeg de waarden hardop. Haakt een leerling af, dan ga ik terug naar O2.4 slide 9 en doe ik één ronde met een kleine pot op het bord.
-->

---
clicks: 1
---

# Uitvoer: 0.011

Toeval geeft zo'n verschil in ongeveer 1 van de 100 rondes. Onder 5%: aangetoond dat B hoger scoort.

<v-click>

De gemiddelde cijfers: A 2,9 en B 3,8. De test zegt niet hoeveel een gebruiker daarvan merkt.

</v-click>

<!--
VOORDOEN (0:22 tot 0:23). De uitvoer van een eigen run wijkt iets af: 0.004 tot 0.018 is normaal (1000 rondes). De exacte waarde is 0,0109 (alle 184.756 indelingen nagelopen).
Ik zeg de conclusie in de zinnen van O2.4: "Aangetoond dat B hoger scoort. Niet bewezen." Klik: toeval alleen geeft zo'n verschil zelden, maar uitgesloten is het niet. De toevalskans zegt ook niet dat het veel scheelt.
-->

---
clicks: 4
---

# Snelle maat, hoofdmaat of tegenmaat?

Je kiest hoofdmaat en tegenmaat vóór de test.

<Besluit />

<!--
UITLEG stap 3 (0:23 tot 0:26). Eén nieuw idee: je kiest vooraf een hoofdmaat (het echte doel) en een tegenmaat (wat niet slechter mag worden). De snelle maat is makkelijk te meten maar staat ver van het doel.
Klik 1: abonnee na dag 8: A 124, B 82, toevalskans bijna 0: A is aangetoond beter op de snelle maat. De stille verlenging werkt op dag 8.
Klik 2: hoofdmaat: abonnees na dag 60. A 54, B 62, toevalskans 0,22: niet aangetoond dat er een verschil is. De winst van A is weg.
Klik 3: tegenmaat: het cijfer. A 2,9, B 3,8, toevalskans 0,011: B is aangetoond prettiger.
Klik 4: besluit: B. Let op de zin: niet aangetoond is niet gelijk. B is op dag 60 niet aangetoond beter, en B is wel aangetoond prettiger. Het besluit steunt op de tegenmaat. Ik zeg: "De hoofdmaat wijst geen winnaar aan. Alleen B doet het beter op wat niet slechter mag worden. Daarom B."
Wat er niet bij komt: hoe je kiest wat zwaarder weegt (dat is een ontwerpbesluit, geen rekensom).
-->

---
clicks: 1
---

# Hoofdmaat beter, tegenmaat slechter. Wat doe je?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Invoeren: de hoofdmaat wint', 'Niet zomaar invoeren: eerst wegen wat de tegenmaat kost', 'Nog 1000 schudrondes draaien', 'De tegenmaat weglaten']" :goed="1" />

<!--
CONTROLE 3 (0:26 tot 0:27), doel 3. Goed: B. De tegenmaat is er om dit moment te herkennen: een winst op het doel die iets anders stukmaakt.
Fout A of D: de leerling laat de uitkomst van de snelle maat winnen (dat was A bij Fitrun op dag 8). Fout C: de leerling denkt dat meer rondes de uitslag veranderen; de rondes verkleinen alleen de spreiding.
Twee korte vragen erachteraan, ja of nee, op het wisbordje: "Abonnee na dag 8: is dat de hoofdmaat van Fitrun?" Goed: nee, dat is de snelle maat. "Het cijfer na 30 dagen: is dat de tegenmaat?" Goed: ja. Bij een fout antwoord vraag ik: "Welke maat meet het echte doel, en wat mag niet slechter worden?"
Heeft minder dan 80% het goed, dan doe ik slide 13 klik 1 en 3 opnieuw en stel ik de vraag "wat mag niet slechter worden?"
-->

---
clicks: 3
---

# Nu jullie: Dommel test twee herinneringen

Cijfer 1 tot 5 voor "ik voel me uitgerust", na een week. Werkblad opdracht 2.

| | cijfers van 10 gebruikers |
| --- | --- |
| A | 3 3 2 4 3 3 4 2 3 4 |
| B | 3 4 3 4 3 4 3 4 3 4 |

<div class="mt-5">
<Stagger :at="1">

- Ik doe: de sommen en het verschil
- Wij doen: voorspel, dan draaien
- Jij doet: de conclusie op je wisbordje

</Stagger>
</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:27 tot 0:34), doel 2. Werkblad opdracht 2.
Klik 1, ik doe: A is 31, B is 35; verschil 4 punten (gemiddeld 3,1 tegen 3,5). "Is dat veel? Dat weet ik pas na de schudtest."
Klik 2, wij doen: eerst voorspellen op het bordje: "groter of kleiner dan 5%?" Tweetallen, handen tellen. Dan draai ik schudscores.py met deze getallen op het scherm. De klas let op de uitvoer tegenover 0.05; een leerling verklaart waarom de uitvoer niet precies 0.15 hoeft te zijn. Uitvoer ongeveer 0.15 (exact 0,154; 0.13 tot 0.18 is normaal).
Klik 3, jij doet: iedereen schrijft de conclusie in één zin op het wisbordje en houdt het omhoog. Goed: "Niet aangetoond dat B uitgeruster maakt: toeval geeft zo'n verschil in ongeveer 15% van de rondes." Fout: "B is niet beter" of "A en B zijn gelijk" (O2.4), of "15% kans dat B beter is". Fout: "bewezen".
Controle 4: heeft ongeveer 80% het goed? Zo niet, dan doen we het reservevoorbeeld samen: A 3 3 3 4 3 2 3 4 3 3 (31), B 3 3 4 4 3 3 3 3 4 3 (33), toevalskans 0,337, niet aangetoond.
-->

---

# Werk nu zelf verder op het werkblad

- Basisroute: opdracht 3 en 4
- Verdieping: opdracht 3 en 5
- Alleen, eerste twee minuten zonder hulp
- Vast? Hint, buur, dan ik

Klaar? Opdracht 6. Thuis: wat overblijft van 4, 5 en 6.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Computers nodig. Begin pas als controle 2 en 4 goed gingen. Gingen ze niet goed, dan doen we eerst een nieuw voorbeeld klassikaal en kort ik in tot 9 minuten.
Ik zeg de zes punten: wat (opdracht 3 en 4 of 5), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6). Wie onder de 80% zat bij controle 2 of 4, werkt eerst met mij aan 3a. Ik vraag tijdens het rondlopen: "Hoe controleer je dat je de versies de goede kant op hebt gezet?"
Basis: lezen 1 minuut, opstarten 2, 3a 2, 3b 2, 3c 1, opdracht 4 in drie zinnen 4 = 12. Verdieping: lezen 1, opstarten 2, 3a 2, 3b 2, 3c 1, opdracht 5 (redeneren) 4 = 12.
Onder het werkblad staan hints: lees er één tegelijk.
Het bestand schudscores.py voor cijfers en schudtest.py (O2.4) voor ja/nee-uitkomsten staan klaar. Overtypen kost ongeveer 4 minuten.
Huiswerk basis: opdracht 5 en 6 (ongeveer 9 minuten). Huiswerk verdieping: opdracht 4 en 6 (ongeveer 8 minuten).
-->

---

# Wat neem je mee uit deze les?

1. Welke maat past bij "vinden mensen de melding vervelend?" En wat zie je er niet mee?
2. De schudtest geeft 0.31. Wat concludeer je?
3. Gebruikers komen vaker terug (aangetoond). Hun cijfer voor "ik slaap goed" daalt (aangetoond). Wat besluit je?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur. Volledige vragen: 1 Welk effect, en welke maat past bij: vinden mensen de melding vervelend? (doel 1; antwoord: effect voelen; maat: een cijfer van 1 tot 5 dat de gebruiker zelf geeft. Je ziet niet wat mensen doen, bijvoorbeeld of ze de melding uitzetten.) 2 De schudtest op de cijfers van twee versies geeft 0.31. Wat concludeer je? (doel 2; antwoord: niet aangetoond dat er een verschil is; toeval geeft zo'n verschil in 31% van de rondes; niet "gelijk".) 3 Gebruikers komen vaker terug bij de nieuwe versie (hoofdmaat, aangetoond). Hun cijfer voor "ik slaap goed" daalt (tegenmaat, aangetoond). Wat besluit je en waarom? (doel 3; antwoord: niet zomaar invoeren; weeg wat de tegenmaat kost; je kiest bewust.) 4 Wat snap je nog niet helemaal?
Na de les noteer ik per antwoord het percentage (goed … %, fout … %), vooral op vraag 2 (zit "gelijk" erbij?) en op vraag 3.
-->

---
layout: end
---

# Een goede maat is een eerlijke vraag

Je kiest hem vóór je test

<!--
AFSLUITING (0:50). Eén slot: je kiest hoofdmaat en tegenmaat voordat je test, niet erna. Verdieping: opdracht 5 gaat hierover (kies je erna, dan vind je altijd wel een winnaar).
-->
