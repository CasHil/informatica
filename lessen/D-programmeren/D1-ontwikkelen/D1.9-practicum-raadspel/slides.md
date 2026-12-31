---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.9 Practicum: een raadspel programmeren"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Practicum: een raadspel programmeren

Durf jij tegen je eigen programma te spelen?

<!--
VOORAF. Les D1.9, een practicum. Vorige les: for en range (D1.8). Volgende les: functies (D1.10).
Klaarleggen: wisbordjes en stiften, werkblad D1.9 (één per leerling), briefjes voor het exit-ticket, een pen om af te tekenen.
Iedere leerling een computer met Python (bijvoorbeeld Thonny). Zet het eindspel (fase 3: raden met een teller voor de pogingen) klaar in de editor op het grote scherm, met de code uit beeld.
-->

---
clicks: 1
---

# De speler raadt tot het goed is. Welke regel?

<Keuze :opties="['for i in range(10):', 'while gok != geheim:', 'if gok != geheim:', 'while gok == geheim:']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.7 en D1.8: for of while, en de voorwaarde zegt wanneer je doorgaat.
Iedereen schrijft een letter en houdt hem op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is B: je weet niet hoe vaak, dus while. En je gaat door zolang de gok niet gelijk is aan het geheim.
Wie A kiest, kiest een vast aantal rondes: je weet niet vooraf hoe vaak de speler moet raden.
Wie C kiest, herhaalt niet: if doet het blok één keer.
Wie D kiest, schrijft op wanneer de lus stopt in plaats van wanneer hij doorgaat.
Vervolgvraag: "Hoe lees je != hardop?" Is niet gelijk aan.
Traceervraag, mondeling: "Het geheim is 5 en gok is 9. Is gok != geheim waar? Gaat de lus draaien?" Waar, dus ja. Dat heb ik straks nodig bij planvraag c van fase 2.
Ophaalvraag uit S.2, mondeling, beurt willekeurig: "In S.2 vond je de fout in het stappenplan van Sam door het zelf regel voor regel uit te voeren. Hoe heet dat bij een programma?" Testen, of nalopen met een spoortabel.
-->

---
layout: statement
---

# De computer heeft een getal in gedachten

Van 1 tot en met 100. Jullie raden.

<!--
ONTDEKKEN (0:03 tot 0:05). Ik start het eindspel op het grote scherm. De code laat ik niet zien.
De klas raadt, ik typ. Eén spel, hooguit twee. De computer zegt na elke gok Hoger of Lager, en aan het eind in hoeveel pogingen.
Ik zeg niets over de tactiek. Wie merkt dat halveren handig is: mooi, onthoud dat. Dat komt terug in domein B (B1.3).
"Dit spel bouw je vandaag zelf. Niet in één keer: in fasen."
-->

---

# Wat moet dit programma allemaal kunnen?

Schrijf met je buur drie dingen op. Begin elke zin met: Het programma …

<!--
ONTDEKKEN (0:05 tot 0:08). Tweetallen, één wisbordje, anderhalve minuut. CONTROLE 1, zonder norm.
Bordjes omhoog. Ik verzamel op het bord wat ik zie: kiest een getal, vraagt een gok, zegt hoger of lager, gaat door tot het goed is, telt de pogingen.
Doorvragen: "Wat doet het programma maar één keer? Wat doet het steeds opnieuw?"
Nu de naam: wat jullie net opschreven, heet een eis. Een eis zegt wat het programma moet kunnen, niet hoe de code eruitziet.
CONTROLE 2, wisbordje: "Is while gok != geheim: een eis, ja of nee?" (nee: een eis zegt in gewone woorden wat het programma moet kunnen, geen code).
Ik zet een streep in de lijst op het bord: boven de streep is fase 1, eronder fase 2 en 3.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Je schrijft eerst eisen en een plan
- Je bouwt een spel met een lus
- Je test elke fase met een tabel

</Stagger>

<!--
DOELEN (0:08 tot 0:09).
Waarom dit ertoe doet: tot nu toe kreeg je losse opdrachten van vijf regels. Echte programma's zijn groter. Wie dan meteen gaat typen, verdwaalt. Programmeurs bouwen een klein stukje, testen het, en bouwen dan verder. Dat oefen je vandaag.
Dit is een practicum: korte start, daarna bouwen jullie het grootste deel van de les zelf.
-->

---
clicks: 10
---

# Eerst het plan: wat doet de computer?

<Spelverloop />

<!--
VOORDOEN, hardop denken (0:09 tot 0:11). Het plan in een plaatje, nog geen code. Ik speel de computer. Eén klik per stap. De zinnen staan op de slide.
Voor klik 1: "Wat doe ik als eerste?" Voor klik 5: "De speler zat ernaast. Naar welk blokje ga ik nu?" Laat aanwijzen. Niet naar "Kies een geheim getal": dan zou het getal veranderen.
De klas let op waar de pijl terugkomt; een leerling verklaart waarom hij niet naar het begin gaat.
Klik 5 en 8: de blauwe pijl is de lus. Alles tussen "Vraag een gok" en "Zeg Lager of Hoger" wordt herhaald.
Klik 10: drie gokken. Het geheime getal is één keer gekozen.
Dit plaatje staat ook op het werkblad. Het is het plan voor fase 2. Fase 1 is hetzelfde plaatje zonder de pijl terug.
-->

---
clicks: 3
---

# Fase 1 heeft drie eisen

<Stagger :at="1">

1. De computer kiest een geheim getal
2. De speler doet één gok
3. Het programma zegt Lager, Hoger of Goed

</Stagger>

<!--
VOORDOEN, hardop denken (0:11 tot 0:12). Ik schrijf nog geen code. Eerst wat het moet kunnen.
"Ik begin klein. Geen lus, geen teller. Eén gok. Als dat werkt, bouw ik verder."
Klik 1: "Een getal van 1 tot en met 100. Hoe laat ik de computer kiezen? Daar krijg je een kant-en-klare regel voor."
Klik 2: "Eén gok. Dat is input, en de gok moet een getal worden: int."
Klik 3: "Drie mogelijkheden. Dat is if, elif, else. Afspraak: Lager betekent dat het geheime getal lager is dan jouw gok."
"Hoe weet ik straks of het klopt? Ik moet het geheime getal kunnen zien. Tijdens het testen laat ik het printen."
-->

---
clicks: 5
---

# Elke eis wordt een stukje code

```python {all|1-3|4|5-6|7-8|9-10}{lines:true}
import random

geheim = random.randint(1, 100)
gok = int(input("Raad het getal (1 tot en met 100): "))
if gok > geheim:
    print("Lager")
elif gok < geheim:
    print("Hoger")
else:
    print("Goed geraden!")
```

<!--
VOORDOEN, hardop denken (0:12 tot 0:16). Ik typ dit live in de editor en voer na elk stukje uit. De slide is het spiekbriefje: per klik het stuk dat ik net typte.
Zeg vooraf: "Wie het zonder voorbeeld aandurft, bouwt fase 1 nu zelf. Bij de volgende vraag doet iedereen weer mee."
Klik 1: "Regel 1 en 3 krijg je cadeau. random.randint(1, 100) kiest een heel getal van 1 tot en met 100, beide grenzen doen mee. Hoe import werkt, komt in D1.21." Ik zet er tijdelijk print("Spiek:", geheim) onder en voer uit: elke keer een ander getal.
Klik 2: "Eis 2. Ik vraag een gok. input geeft tekst, dus int eromheen." Uitvoeren: werkt het vragen?
Klik 3: "Eis 3. Ik begin met één geval: de gok is te hoog. Dan is het geheim lager." Uitvoeren met een gok boven het spiekgetal.
Klik 4: "Tweede geval: te laag." Uitvoeren met een gok eronder.
Klik 5: "Wat blijft er over als het niet hoger en niet lager is? Gelijk. Daar hoef ik geen voorwaarde voor te schrijven: else." Uitvoeren met het spiekgetal zelf.
"Drie tests, voor elke tak één. Nu weet ik dat fase 1 werkt. Pas nu ga ik verder."
CONTROLE 3, wisbordje: "Is 'ik heb het gespeeld en het werkte' een goede test, ja of nee?" (nee: een test noemt een invoer en de verwachte uitkomst).
-->

---
clicks: 1
---

# Geheim 37, gok 50. Wat zegt het programma?

<Keuze :opties="['Hoger', 'Lager', 'Goed geraden!', 'Niets']" :goed="1" />

<!--
CONTROLE 4 (0:16 tot 0:18). Wisbordjes, tegelijk omhoog.
Goed is B: 50 > 37 is waar, dus de eerste tak. Het geheim is lager dan de gok.
Wie A kiest, leest de melding als oordeel over de gok ("je zit hoger"). Afspraak nog een keer zeggen: de melding zegt waar het geheim zit.
Wie D kiest, denkt dat er pas na een lus iets gebeurt.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 8 en doe ik de drie tests nog een keer hardop.
-->

---
clicks: 1
---

# Fase 2: welke regels komen in de lus?

<div class="cols-2" style="grid-template-columns: 1.5fr 1fr">
<div>

```python {all}{lines:true}
import random

geheim = random.randint(1, 100)
gok = int(input("Raad: "))
if gok > geheim:
    print("Lager")
elif gok < geheim:
    print("Hoger")
else:
    print("Goed geraden!")
```

</div>
<div class="smal">

<Keuze :opties="['3 tot en met 10', 'Alleen 4', '4 tot en met 10', '5 tot en met 10']" :goed="2" />

</div>
</div>

<style>
.smal ol.keuze { grid-template-columns: 1fr; margin-top: 4px; }
</style>

<!--
CONTROLE 5 (0:18 tot 0:20). Wisbordjes, tegelijk omhoog. Dit is het plan voor fase 2, nog zonder code.
Goed is C: vragen en vergelijken worden herhaald.
Wie A kiest, kiest elke ronde een nieuw geheim getal: dan is het spel niet te winnen. Terug naar het schema: "Kies een geheim getal" staat boven de pijl terug.
Wie B kiest, herhaalt alleen het vragen: de speler krijgt geen Hoger of Lager.
Wie D kiest, vraagt nooit opnieuw: de gok verandert niet, dus een oneindige lus (D1.7).
Na het goede antwoord: "Alles wat in de lus komt, schuift vier spaties op. De printregels staan dan acht spaties naar rechts."
Heeft minder dan 80% het goed, dan ga ik terug naar slide 6, klik 5. Dit moet goed gaan voor ik ze loslaat.
De regel met while geef ik niet: die stond op slide 2.
Daarna formuleren we samen het plan van fase 1 in drie zinnen op het bord (voor op het werkblad). Ik help met een vraag ("Wat doet het programma als eerste?") in plaats van het voor te zeggen.
-->

---

# Bouw het spel in fasen

1. Fase 1, 2 en 3 van het werkblad
2. De eerste twee minuten werk je alleen
3. Vast? Lees een hint, dan je buur
4. Klaar? Je buur tekent af, ga door

<Timer :minuten="12" />

<!--
PRACTICUM, deel 1 (0:20 tot 0:32). Werkblad. Per fase: eerst het plan in woorden, dan typen, dan testen, dan aftekenen.
Ik zeg de zes punten: wat (fase 1 tot en met 3), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (aftekenen; wat niet af is, is huiswerk) en klaar (je buur tekent af, ga door).
Fase 1 en 2 (vwo ook fase 3) tekent een buur af: plan ingevuld, alle tests van het werkblad gezien. Ik teken alleen de laatste fase af (havo 3, vwo 4), met één vraag:
Fase 3: "Wat zegt je programma als pogingen = 0 bovenaan in de lus staat?" Altijd 1 poging.
Fase 4: "Wat gebeurt er als je bij de zevende poging goed raadt?" Je wint; laat de test zien.
Niemand wacht op mij: wie klaar is, zet zijn naam op het bord en bouwt door.
Ik loop eerst langs de leerlingen die bij controle 5 fout zaten. Wie nog onder de balk zit, bouwt fase 1 met mij. Ik vraag "Wat is je volgende stap?" of "Hoe controleer je dat?".
Wie vastloopt in fase 1, mag slide 8 zien: fase 1 is voorgedaan. Ik zet hem niet standaard terug.
Veel gezien in fase 2: gok bestaat nog niet als de while de vraag stelt (NameError), en de input staat niet in het blok (oneindige lus: stopknop).
Om 0:26 moet iedereen fase 1 af hebben. Wie daar nog niet is, help ik eerst.
-->

---
clicks: 1
---

# Fase 3: waar zet je pogingen = 0?

<Keuze :opties="['Boven de lus', 'In de lus, bovenaan', 'In de lus, onderaan', 'Onder de lus']" :goed="0" />

<!--
CONTROLE 6 (0:32 tot 0:34). Handen van het toetsenbord. Wisbordjes, tegelijk omhoog.
Goed is A: de startwaarde hoort vóór de lus, net als totaal = 0 in D1.8.
Wie B kiest, zet de teller elke ronde terug op 0: het programma zegt dan altijd "in 1 pogingen".
Wie C kiest, heeft hetzelfde idee, maar het loopt eerder mis: in de eerste ronde moet er 1 bij een vakje dat nog niet bestaat (NameError).
Wie D kiest, maakt de teller pas als het spel voorbij is.
Vervolgvraag: "En pogingen = pogingen + 1?" In de lus, één keer per gok.
Heeft minder dan 80% het goed, dan maak ik op het bord een spoortabel met de kolommen gok en pogingen, voor twee rondes.
-->

---

# Bouw verder en laat aftekenen

- Havo: tot en met fase 3
- Vwo: tot en met fase 4
- Thuis: fase afmaken en de terugblik

<Timer :minuten="11" />

<!--
PRACTICUM, deel 2 (0:34 tot 0:45). Verder met het werkblad. Ik teken de laatste fase af. Vwo dat fase 4 af heeft, gaat door met fase 5; havo dat fase 3 af heeft, mag verder met fase 4.
Veel gezien in fase 3: de teller staat in de else en telt alleen de goede gok.
Fase 4: de voorwaarde krijgt een tweede deel met and. Let op de zevende poging: raadt de speler dan goed, dan heeft hij gewonnen.
Bij fase 4 staat de vraag "Lukt het jou altijd binnen zeven keer?" Ik verklap de tactiek niet.
Om 0:43: "Bewaar je programma. Schrijf op je werkblad tot welke fase je bent gekomen."
-->

---

# Laat zien wat je meeneemt

Nieuwe fase: het programma zegt Warm bij een bijna goede gok.

1. Schrijf daarvoor één eis en één test
2. Waarom staat `randint` niet in de lus?
3. Welke fase is afgetekend?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
1) Bijvoorbeeld de eis: "Zit de gok minder dan 5 naast het geheime getal, dan zegt het programma Warm." Test: geheim 37, gok 40, verwacht Warm. Een goede eis is te testen.
2) Dan kiest de computer elke ronde een nieuw getal en kun je nooit gericht raden.
3) Havo: fase 3 is het doel. Vwo: fase 4.
Huiswerk: het spel afmaken tot en met jouw fase (havo 3, vwo 4), en de terugblik onderaan het werkblad. Havo ongeveer 15 minuten, vwo ongeveer 25 minuten.
-->

---
layout: end
---

# Je programma groeit. Hoe houd je overzicht?

Volgende les: functies

<!--
AFSLUITING, terwijl ik de briefjes ophaal. Vooruitblik op D1.10. Het spel is nu één lang stuk code van boven naar beneden. Bij fase 5 merk je dat het onoverzichtelijk wordt. Volgende les geef je een stuk code een naam, zodat je het kunt gebruiken zonder het opnieuw te lezen.
-->
