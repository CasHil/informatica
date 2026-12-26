---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B2.3 Bomen: gegevens met vertakkingen"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B2 Datastructuren.
layout: cover
---

# Bomen

Hoe vind je een getal in drie keer kijken?

<!--
Les B2.3. Vorige les: tupels en records (B2.2). Volgende les: de juiste datastructuur kiezen (B2.4).
Klaarleggen: wisbordjes en stiften, werkblad B2.3 (één per leerling), exit-tickets, kladpapier om te tekenen.
-->

---
clicks: 1
---

# Binair zoeken in 15 getallen: hoogstens hoeveel vergelijkingen?

<Keuze :opties="['4', '7', '8', '15']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B1.3. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is A: halveren 15, 7, 3, 1 geeft vier keer kijken, ⌊log₂ 15⌋ + 1 = 4.
Wie B kiest, geeft de index van het midden of het aantal getallen in de helft. Wie C kiest, rondt 15 gedeeld door 2 naar boven af. Wie D kiest, denkt aan lineair zoeken.
Mondeling, uit D1.16 (een eerdere unit): knoop = {"waarde": 14, "links": None}. "Wat geeft knoop["waarde"]? En knoop["links"]?" Veertien en None. Naamstokje, minstens drie seconden wachten, een tweede leerling herhaalt het in eigen woorden.
Brug: "Vier. Onthoud dat getal; het komt zo terug in een plaatje." Daar komen we vandaag.
-->

---

# Teken alle routes van binair zoeken

`3  7  11  14  19  23  28`

Je kijkt eerst naar 14. Teken elke plek waar je daarna kunt kijken. Trek er lijnen tussen.

<!--
ONTDEKKEN (0:03 tot 0:06). Tweetallen, drie minuten, kladpapier. Nog geen woorden als boom of wortel.
Opdracht: "Binair zoeken op deze zeven getallen kijkt eerst naar 14. Is je getal groter, dan kijk je ergens anders dan als het kleiner is. Teken elke plek waar je kunt kijken, en trek een lijn van waar je was naar waar je daarna kijkt."
Verwacht: 14 bovenaan, 7 en 23 eronder, dan 3, 11, 19 en 28. Veel leerlingen tekenen de getallen onder elkaar of in een rij met pijlen: ook goed, daar bouwen we op voort.
Vragen die helpen: "Waar kijk je als 14 te klein is?" "Welke getallen kun je daarna nog tegenkomen?" "Hoeveel plekken zijn er in totaal?"
Ik loop rond en kies één tekening voor de volgende slide. Niet verklappen.
-->

---
clicks: 4
---

# Zo ziet de kaart van binair zoeken eruit

`3  7  11  14  19  23  28`

<ZoekBoom modus="kaart" :waarden="[14, 7, 23, 3, 11, 19, 28]" :zoek="[19]" :teksten="['Eerst kijk je naar 14.', 'Daarna naar 7 of naar 23.', 'Dan naar een van de laatste vier.']" />

<!--
ONTDEKKEN (0:06 tot 0:09). Ik vergelijk dit met wat de klas tekende. Elke klik is één niveau.
Klik 1: 14. Klik 2: 7 en 23. Klik 3: 3, 11, 19, 28. "Hoeveel vergelijkingen kost een getal in het ergste geval?" Drie, één per niveau.
Klik 4: de route voor 19. 14, dan rechts naar 23, dan links naar 19. De klas zegt voor elke stap wat er gebeurt.
Vraag: "Hoeveel routes zijn er naar 28?" Eén. Elk getal heeft precies één route van boven naar beneden.
Ik zeg nog niets over namen. Wel de vraag: "Kijk naar de tekening: hoe lijkt dit op een plant?" Een omgekeerde boom.
-->

---
layout: statement
---

# De kaart van binair zoeken is een boom

Elk getal heeft precies één route van boven naar beneden.

<!--
ONTDEKKEN (0:09 tot 0:10). De ontdekking in één zin, door een leerling in eigen woorden. Nu krijgt het plaatje zijn naam: een boom.
Een boom staat in de informatica op zijn kop: de wortel bovenaan. Net als een keten (B2.1) bestaat een boom uit knopen. Het verschil: een knoop heeft hier twee wijzers, links en rechts. Een keten heeft per knoop één wijzer, een boom twee.
Ik zeg erbij: "In een boom kun je nooit een rondje lopen: er zijn geen kringen. Daarom is er naar elk getal maar één route." Zoeken is snel als je bij elke knoop ongeveer de helft overslaat. Of dat altijd zo is, zien we straks.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een boom tekenen met wortel en bladeren
- Een getal zoeken en invoegen, en stappen tellen
- Voorspellen hoeveel knopen je bekijkt

</Stagger>

<!--
DOELEN (0:10 tot 0:11). Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, en ik kom er bij het exit-ticket op terug. Waarom dit ertoe doet: een gesorteerde lijst zoekt snel, maar invoegen kost opschuiven (B2.1). Een boom kan allebei snel, als hij goed gevormd is. Dat is het verschil dat we vandaag meten.
Eindterm B2: vergelijken op efficiëntie (stappen) en elegantie (hoe eenvoudig, en wat er misgaat als de boom scheef is).
-->

---
clicks: 3
---

# Een boom heeft een wortel, kinderen en bladeren

<ZoekBoom modus="markeer" :waarden="[14, 7, 23, 3, 11, 19, 28]" :markeringen="[
  { knopen: [14], tekst: 'De wortel: de bovenste knoop. Hier begin je altijd.' },
  { knopen: [7, 23], tekst: 'De kinderen van 14: de knopen onder 14, met een kant ertussen.' },
  { knopen: [3, 11, 19, 28], tekst: 'De bladeren: knopen zonder kinderen.' },
]" />

<!--
UITLEG stap 1 (0:11 tot 0:13). Eén nieuw idee: de woorden bij een boom. Knoop kennen ze van B2.1.
Klik 1: wortel. Klik 2: kinderen van 14 zijn 7 en 23. Ik zeg erbij: elke knoop heeft hoogstens twee kinderen, een linker en een rechter. Een lijn tussen een knoop en zijn kind heet een kant (soms tak).
Klik 3: bladeren zijn de knopen zonder kinderen: 3, 11, 19 en 28. De kinderen van 7 zijn 3 en 11.
Vraag: "Welke zijn de kinderen van 23?" 19 en 28. "Is 7 een blad?" Nee.
Nog niet aan bod: de woorden diepte of hoogte (ik zeg niveau), bomen met meer dan twee kinderen, het woord ouder. Mappen op je computer vormen ook een boom, maar dan met meer dan twee kinderen per knoop: dat noem ik hooguit in een zin.
-->

---
clicks: 1
---

# Hoeveel bladeren heeft deze boom?

Een wortel heeft twee kinderen. Elk kind heeft weer twee kinderen. Verder heeft niemand kinderen.

<Keuze :opties="['2', '3', '4', '7']" :goed="2" />

<!--
CONTROLE 1 en 1b (0:13 tot 0:14), doel 1. Wisbordjes, tegelijk omhoog.
Goed is C: de vier kleinkinderen zijn de bladeren. De wortel en zijn twee kinderen hebben kinderen, dus geen blad.
Wie A kiest, telt de kinderen van de wortel. Wie B kiest, telt het aantal niveaus. Wie D kiest, telt alle knopen.
CONTROLE 1b (wisbordje): "Een knoop met één kind. Is dat een blad? Ja of nee." Goed: nee, een blad is een knoop zonder kinderen.
Heeft minder dan 80% het goed, dan doe ik slide 7, klik 3, opnieuw en laat ik een leerling de bladeren aanwijzen.
-->

---
clicks: 2
---

# Bij elke knoop ga je links of rechts

<ZoekBoom modus="volledig" :waarden="[14, 7, 23, 3, 11, 19, 28]" :zoek="[19, 20]" />

<!--
UITLEG stap 2 en VOORDOEN, hardop denken (0:14 tot 0:17). Eén nieuw idee: de regel van de zoekboom. Kleiner dan de knoop: links. Groter: rechts.
Klik 1, zoek 19: "Ik begin bij de wortel. 19 is groter dan 14, dus rechts. 23. 19 is kleiner dan 23, dus links. 19: gevonden. Drie knopen bekeken."
Klik 2, zoek 20: "14: rechts. 23: links. 19: 20 is groter dan 19, dus rechts. Daar is niets. 20 zit er niet in. Ook drie knopen bekeken."
Ik zeg: "In een zoekboom staat links van elke knoop alles wat kleiner is en rechts alles wat groter is. Daarom werkt dit." Dat is dezelfde reden als bij binair zoeken (B1.3): na elke stap valt een helft af.
Voor klik 1: de klas zegt "links" of "rechts" op elke stap, voordat ik klik. Ik zeg waarop de klas let: het getal tegenover de knoop. Een leerling verklaart waarom die kant klopt.
-->

---
clicks: 1
---

# Zoek 11: hoeveel knopen bekijk je?

<ZoekBoom modus="volledig" :waarden="[14, 7, 23, 3, 11, 19, 28]" :teller="false" />

<Keuze :opties="['2', '3', '4', '7']" :goed="1" />

<!--
CONTROLE 2 (0:17 tot 0:18), doel 2. Wisbordjes, tegelijk omhoog.
Goed is B: 14, dan links naar 7, dan rechts naar 11. Drie knopen.
Wie A kiest, telt de kanten (twee) en niet de knopen. Wie C kiest, loopt door na het vinden. Wie D kiest, zoekt lineair.
Heeft minder dan 80% het goed, dan doe ik slide 9, klik 1, opnieuw en zegt de klas bij elke knoop links of rechts.
-->

---
clicks: 5
---

# Dezelfde regel in Python

```python {all|1|3-4|5-6|7-10|11}{lines:true}
# knoop = {"waarde": 14, "links": ..., "rechts": ...}
def zoek(boom, doel):
    knoop = boom
    while knoop is not None:
        if doel == knoop["waarde"]:
            return True
        elif doel < knoop["waarde"]:
            knoop = knoop["links"]
        else:
            knoop = knoop["rechts"]
    return False
```

<!--
UITLEG stap 2, vervolg (0:18 tot 0:21). Eén ding is nieuw: een knoop als dictionary met drie sleutels. Het is dezelfde code als bij binair zoeken (B1.3), met een knoop in plaats van laag en hoog.
Ik loop de code regel voor regel na en noem de waarden hardop: welke knoop, welk getal, welke kant. Haakt een leerling af, dan ga ik terug naar slide 9.
Klik 1 (regel 1): "Een knoop is een dictionary: de waarde, en een kind links en een kind rechts. Heeft een knoop geen kind, dan staat er None." Dat ken je van B2.1 (het einde van de keten).
Klik 2 (regel 3 en 4): "Ik begin bij de wortel. Zolang er een knoop is, ga ik door." Nieuw is de schrijfwijze is not None: lees het als "is niet niets", er is dus nog een knoop.
Klik 3 (regel 5 en 6): "Is dit het getal? Dan klaar: True."
Klik 4 (regel 7 tot 10): "Is het doel kleiner dan de waarde in de knoop? Dan naar links. Anders naar rechts."
Klik 5 (regel 11): "Als de lus stopt, was er geen knoop meer: het getal zit er niet in. False."
Mondelinge vraag: "Wat doet zoek(boom, 20) bij de boom van slide 9?" Eerst 14 (rechts), dan 23 (links), dan 19 (rechts), dan None: False. Dit is geen controlemoment.
Nog niet aan bod: invoegen in code (vwo, werkblad opdracht 6c), recursie (vwo-extra, opdracht 7).
-->

---
clicks: 7
---

# Invoegen is zoeken tot je een leeg plekje vindt

<ZoekBoom modus="invoegen" :waarden="[14, 7, 23, 3, 11, 19, 28]" />

<!--
UITLEG stap 3 en VOORDOEN, hardop denken (0:21 tot 0:25). Eén nieuw idee: invoegen is zoeken tot je een lege plek vindt, en daar hang je de nieuwe knoop. Telregel: een knoop bekijken is een stap, een knoop maken is een stap (B2.1).
Klik 1: "Een lege boom. 14 wordt de wortel. Eén stap."
Klik 2: "7. Begin bij de wortel: 7 is kleiner dan 14, dus links. Daar is niets. Hier komt 7. Twee stappen."
Klik 3: "23. Groter dan 14: rechts. Leeg. Twee stappen."
Klik 4: "3. Kleiner dan 14: links, 7. Kleiner dan 7: links. Leeg. Drie stappen." Vanaf hier zegt de klas elke keer wat er gebeurt voordat ik klik.
Klik 5 tot en met 7: 11, 19, 28. Elk drie stappen. Samen 17 stappen voor zeven getallen. Ik zeg: "Dit is precies de boom van het begin. De volgorde 14, 7, 23, 3, 11, 19, 28 maakt hem."
-->

---
clicks: 1
---

# Voeg 15 in. Waar komt de nieuwe knoop?

<ZoekBoom modus="volledig" :waarden="[14, 7, 23, 3, 11, 19, 28]" :teller="false" />

<Keuze :opties="['Links van 11', 'Rechts van 11', 'Links van 19', 'Rechts van 19']" :goed="2" />

<!--
CONTROLE 3 en 3b (0:25 tot 0:26), doel 2. Wisbordjes, tegelijk omhoog.
Goed is C: 15 is groter dan 14, dus rechts naar 23. 15 is kleiner dan 23, dus links naar 19. 15 is kleiner dan 19, dus links. Daar is niets: links van 19.
Wie A of B kiest, gaat naar links: 15 is groter dan 14. Wie D kiest, vergeet bij 19 te vergelijken.
CONTROLE 3b (wisbordje): "14 staat bovenaan, 7 rechts van 14 en 23 links van 14. Is dat een zoekboom? Ja of nee." Goed: nee, in een zoekboom staat links alles wat kleiner is en rechts alles wat groter is.
Heeft minder dan 80% het goed, dan doe ik slide 12, klik 5 en 6, opnieuw en laat ik de klas de route voor 15 zeggen.
-->

---
clicks: 8
---

# Van klein naar groot invoegen: teken de boom

<ZoekBoom modus="invoegen" :waarden="[3, 7, 11, 14, 19, 23, 28]" :zoek="[28]" />

<!--
UITLEG stap 4 (0:26 tot 0:29). Eén nieuw idee: de volgorde van invoegen bepaalt de vorm. De klas voorspelt eerst: "Dezelfde zeven getallen, nu van klein naar groot. Teken de boom." Na een minuut klik ik. Ik zeg waarop de klas let: hoeveel kinderen elke knoop krijgt. Een leerling verklaart waarom de boom scheef wordt.
Klik 1: 3 wortel. Klik 2: 7 is groter, dus rechts van 3. Klik 3: 11 gaat rechts van 7. Het wordt een rij: elke knoop heeft alleen een rechterkind.
Klik 7: zeven knopen onder elkaar, samen 28 stappen tegen 17 daarnet.
Klik 8: zoek 28: alle zeven knopen bekeken. Dit is geen boom meer die iets uitspaart: dit is een keten (B2.1). Ik zeg: "Een boom die zo scheef is, heeft geen voordeel meer."
Ik wil dat de klas zegt: de boom in balans heeft drie niveaus, de scheve boom zeven.
-->

---
clicks: 1
---

# 1 tot 5 op volgorde: hoeveel knopen bekijk je voor 5?

<Keuze :opties="['2', '3', '4', '5']" :goed="3" />

<!--
CONTROLE 4 en 4b (0:29 tot 0:30), doel 3. Wisbordjes, tegelijk omhoog.
Goed is D: 1, 2, 3, 4, 5 geeft een scheve boom, een keten van vijf knopen. Om 5 te vinden bekijk je ze allemaal.
Wie A of B kiest, denkt aan een boom in balans (3 niveaus voor 5 knopen). Wie C kiest, vergeet de laatste knoop.
CONTROLE 4b (wisbordje): "Je voegt 4, 2, 6, 1, 3, 5, 7 in. Is de boom in balans? Ja of nee." Goed: ja, elk niveau is vol (4; 2 en 6; 1, 3, 5 en 7).
Heeft minder dan 80% het goed, dan doe ik slide 14 opnieuw tot en met klik 4 en laat ik een leerling de boom op het bord tekenen.
-->

---
clicks: 6
---

# Het ergste geval bij 1023 getallen: hoeveel stappen?

<KostenTabel kolombreedte="minmax(0, 190px)" :kolommen="['Gesorteerde lijst', 'Boom in balans', 'Boom scheef']" :rijen="[
  { taak: 'zoeken', waarden: ['10', '10', '1023'] },
  { taak: 'invoegen', waarden: ['1034', '11', '1024'] },
]" />

<!--
UITLEG stap 4, vervolg (0:30 tot 0:32). De vergelijking van eindterm B2. De lijst is gesorteerd en je zoekt er binair in. 1023 is bijna 1024, een macht van twee: een boom in balans met 1023 knopen heeft precies tien niveaus.
Ik zeg waarop de klas let: waar het getal van de boom in balans verschilt van dat van de scheve boom. Een leerling verklaart dat verschil.
Per rij van de tabel schrijft de klas drie getallen op het wisbordje (lijst, boom in balans, scheve boom). Dan klik ik de drie cellen open. Twee rondes dus, niet zes.
Zoeken in de lijst: tien vergelijkingen (B1.3). Zoeken in een boom in balans: tien knopen. Zoeken in een scheve boom: 1023, zoals in een keten.
Invoegen in de lijst: eerst de plek zoeken met binair zoeken (10), dan 1023 opschuiven en één neerzetten (B2.1): 1034. Wie 1024 schrijft, heeft het opschuiven goed en vergeet het zoeken: ik benoem dat; het beeld blijft hetzelfde. Invoegen in een boom in balans: tien knopen bekijken en één maken, 11. Invoegen in een scheve boom: 1023 bekijken en één maken, 1024.
Slotzin: "De boom in balans is de enige die allebei snel kan. Daarom is hij slim. Maar alleen als de boom in balans blijft."
-->

---
clicks: 1
---

# Samen: opdracht 1 op het werkblad

Voeg in deze volgorde in: 40, 20, 60, 10, 30, 50, 70

- 1a en 1b: eerst 40, 20, 60, 10, 30
- 1c: voeg 50 en 70 toe
- 1d: noem wortel en bladeren
- 1e: voeg 45 toe

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

45: links van 50. Vier stappen.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:32 tot 0:37). Werkblad opdracht 1, kladpapier of het werkblad.
Wie na 1c klaar is, begint alvast aan 4e.
1a, ik doe: 40 is de wortel. 20 is kleiner, dus links. 60 is groter, dus rechts. Ik teken het op het bord en zeg bij elke knoop links of rechts.
1b, wij doen: 10 en 30 in tweetallen, twee minuten. 10 gaat links van 20, 30 gaat rechts van 20.
1c, jij doet: 50 en 70 alleen; 1d (wortel en bladeren) zegt de klas hardop. Daarna voegt iedereen 45 in (1e). Op het wisbordje: waar komt 45? Antwoord: links van 50. 45 is groter dan 40, kleiner dan 60, kleiner dan 50. Drie knopen bekeken en één gemaakt: vier stappen.
Wie rechts van 50 schrijft, vergelijkt niet met 50. Wie links van 60 schrijft, stopt te vroeg.
Heeft minder dan 80% het goed, dan doen we 1e samen op het bord en zegt de klas de route bij elke knoop.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2, 3, 4a, 4b en 4d
- Vwo: opdracht 3, 4a, 4b, 4d en 6c
- Eerste twee minuten: geen hulp
- Vast? Hint, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Maak opdracht 5c. Thuis havo: 4c, 4e, 4f, 4g, 5a, 5b, 6a en 6b. Thuis vwo: dat ook, plus 2 en 6d.

</div>

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Ik begin pas als controle 3, 4 en 5 goed gingen. Anders doe ik eerst opdracht 1e klassikaal.
Ik zeg de zes punten: wat (de route), hoe (alleen, op papier, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 5c).
Wie bij controle 3, 4 of 5 onder de 80% zat, werkt eerst met mij aan opdracht 3, het getal 45, waarvan de route in opdracht 1e al is voorgedaan. Tijdens het rondlopen vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
Tijdsindeling: havo opdracht 2 duurt 3 minuten, opdracht 3 duurt 3 en opdracht 4 duurt 3. Vwo: opdracht 3 duurt 2 minuten, opdracht 4 duurt 3 en opdracht 6c duurt 4.
Ik loop eerst langs de leerlingen die bij controle 2 of 3 twijfelden. Vwo maakt 6c op papier af; testen (6d) is huiswerk. Opdracht 4c, 4e, 4f, 4g, 5, 6a en 6b zijn huiswerk, opdracht 7 is extra voor vwo (thuis, computer).
-->

---

# Laat zien wat je meeneemt

1. Voeg 5, 3 en 8 in. Teken de boom. Noem wortel en bladeren
2. Voeg 4 in. Waar komt hij en hoeveel stappen?
3. 1 tot 6 op volgorde: hoeveel knopen bekijk je voor 6?

Schrijf onderaan wat je nog niet snapt.

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Ik zeg de vragen voluit: 1. Voeg 5, 3 en 8 in, teken de boom en benoem wortel en bladeren. 2. Voeg daarna 4 in: waar komt 4 en hoeveel stappen kost dat? 3. De getallen 1 tot 6 op volgorde ingevoegd: hoeveel knopen bekijk je om 6 te vinden?
Vraag 1 (doel 1): 5 is de wortel, 3 links, 8 rechts. De leerling schrijft "wortel" bij 5 en "blad" bij 3 en 8.
Vraag 2 (doel 2): 4 is kleiner dan 5 (links), groter dan 3 (rechts): rechts van 3. Twee knopen bekeken en één gemaakt: drie stappen.
Vraag 3 (doel 3): zes knopen. De boom is scheef, een keten. Wie het woord keten noemt, krijgt een compliment.
Na de les noteer ik per antwoord het percentage. Wie 3 schrijft bij vraag 3, denkt dat een boom altijd snel is.
-->

---
layout: end
---

# Welke structuur kies je wanneer?

Volgende les: de juiste datastructuur kiezen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op B2.4. We kennen nu een rij, een keten, een tupel, een record en een boom. Welke kies je voor welke taak? Dat vergelijken we de volgende les op elegantie en efficiëntie.
-->
