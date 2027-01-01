---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "M2.3 Hoe snel moet een besturing reageren?"
info: Informatica havo/vwo, keuzethema M Physical computing, subdomein M2 Besturen.
layout: cover
---

# Hoe snel moet een besturing reageren?

Een auto staat voor de slagboom. Hoe lang mag dat duren?

<!--
Les M2.3. Vorige les: de regelkring (M2.2). Volgende les: M2.4, practicum modelleren en de opstelling bouwen.
Klaarleggen: wisbordjes en stiften, een groene kaart (A4), werkblad M2.3 (één per leerling), exit-tickets.
Computers: voor opdracht 3, 4d en 6 van het werkblad. Zet sim_microbit.py, scenarios.py en slagboom_les.py klaar op een gedeelde plek.
-->

---
clicks: 1
---

# Hoe vaak per seconde meet dit programma?

```python
while True:
    meting = pin0.read_analog()
    if meting < 400:
        pin1.write_digital(1)
    else:
        pin1.write_digital(0)
    sleep(500)
```

<Keuze :opties="['500 keer', '2 keer', '0,5 keer', '1 keer']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit M2.2 (de regelkring: meten, beslissen, bijsturen) en D1.7 (while).
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B: sleep(500) is een halve seconde wachten, dus twee rondes per seconde.
Wie A kiest, leest 500 als een aantal. Wie C kiest, deelt 500 door 1000 en draait het om.
Ik vraag door: "Wat doet het programma in die halve seconde?" Niets. Dat is straks de kern.
Tweede vraag mondeling, uit M1.3: "Wat doet pin1.write_digital(1)?" (de pin gaat aan: de lamp of de boom krijgt stroom). Ik wacht minstens drie seconden, kies de leerling met een naamstokje en laat een tweede leerling het antwoord herhalen. Wie "leest de pin" zegt, haalt lezen en schrijven door elkaar.
Brug: "Dit programma kijkt twee keer per seconde. Hoe erg is dat? Dat hangt af van de wereld. We spelen de wereld na."
-->

---
layout: statement
---

# Ik ben de wereld. Jullie zijn de besturing.

<!--
ONTDEKKEN (0:04 tot 0:07). Ik zeg niets over reactietijd of sleep. We spelen het spel met de hele klas, 3 minuten.
Ronde 1: "Ogen dicht, jullie slapen drie tellen." Ik tel hardop langzaam: één, twee, drie. Tijdens "twee" houd ik de groene kaart één tel omhoog en laat hem weer zakken. Na "drie": "Ogen open. Wie zag de kaart? Hand omhoog." Bijna niemand: de kaart was al weg.
Ronde 2: "Slaap één tel." Ik houd de kaart op een willekeurig moment één tel omhoog en laat hem zakken. Nu zien de meesten hem, maar pas als ze hun ogen openen. Ik vraag: "Hoe lang stond de kaart er al toen je hem zag?"
Ronde 3 (alleen als er tijd is): ze slapen weer drie tellen, maar de kaart blijft nu staan tot iemand hem ziet. Iedereen ziet hem, alleen veel later.
Vragen die helpen: "Waarom zag niemand de kaart in ronde 1?" "Wat is het verschil tussen ronde 1 en 2?" "Wat zou een echte besturing kunnen doen?"
Ik zeg niet "sleep" en niet "reactietijd". Een leerling mag het zeggen: "je moet vaker kijken".
-->

---
clicks: 3
---

# Haalt elke auto de deadline?

<Tijdlijn />

<!--
ONTDEKKEN (0:07 tot 0:12). Bedien deze slide in het venster dat de klas ziet. Eerst voorspelt de klas, dan klik ik.
De deadline is 3,5 seconde wachten. Klik 0 (staat er al): twee auto's komen aan, op 1,3 s en op 9,5 s. De boom heeft 2 s nodig om te openen. De blauwe streepjes zijn 3,5 s na aankomst.
De klas voorspelt op het wisbordje: bij een ronde van 3000 ms, wachten beide auto's dan korter dan 3,5 s? Ja of nee per auto. Dan klik ik.
Klik 1: ronde 3000. Auto 1: 3,7 s, auto 2: 4,5 s. Beide te laat (blauw). De auto stond er gewoon, maar de lus had nog niet gekeken.
Klik 2: ronde 1000. 2,7 s en 2,5 s. Beide halen het. Vooraf vraag ik: "Wat verwachten jullie bij 1000?"
Klik 3: ronde 250. 2,2 s en 2,0 s. Sneller, maar niet veel sneller: de boom heeft altijd 2 s nodig. Ik vraag: "Waarom gaat het niet naar 0?" Hier komt de boom, de actuator, in beeld.
De klas let op de blauwe streepjes en op de lengte van elke wachttijd.
Voordat ik doorga, verklaart een leerling in eigen woorden wat de ronde met de wachttijd doet.
-->

---
layout: statement
---

# De tijd van aankomst tot open boom heet <Marker>reactietijd</Marker>

<!--
ONTDEKKEN (0:12). De naam voor wat ze net zelf zagen. Reactietijd: van gebeurtenis tot effect in de wereld.
Ik pauzeer even. Dan zeg ik: "Auto 1 bij ronde 3000 had een reactietijd van 3,7 s."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De slechtste reactietijd uitrekenen
- De grootste sleep bij een deadline berekenen
- Iets op vaste tijden doen zonder te wachten

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na het spel, zodat ze het idee zelf al gevonden hebben.
Waarom dit ertoe doet: een slagboom, een airbag, een liftdeur en een robotarm hebben allemaal een tijd waarbinnen het moet gebeuren. Een besturing die te laat is, is net zo fout als een besturing die niets doet.
Elk doel heeft een werkwoord en zegt hoe je het laat zien: uitrekenen (opdracht 1d en 2, exit-ticket 1), berekenen (controle 2 en 5, exit-ticket 2) en schrijven (exit-ticket 3). Bij het exit-ticket kom ik erop terug.
-->

---
clicks: 1
---

# Een deadline is de uiterste reactietijd

Een auto mag hoogstens 3500 ms wachten. Je auto komt aan op 4000 ms. De boom is open op 8000 ms. Wat is de reactietijd?

<Keuze :opties="['3500 ms', '8000 ms', '4000 ms', '500 ms']" :goed="2" />

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: de deadline. De eis in de opdracht ("hoogstens 3500 ms") is de deadline.
Een systeem dat zo'n deadline moet halen, heet een realtime systeem. Ik zeg dat één keer; het woord hoeven ze niet te leren.
CONTROLE 1: De klas houdt de wisbordjes tegelijk omhoog. Goed is C: 8000 min 4000.
Wie A kiest, noemt de deadline in plaats van de reactietijd: de deadline is de eis, de reactietijd is wat het systeem doet.
Wie B kiest, leest de eindtijd af zonder het begin af te trekken.
Vervolgvraag: "Haalt dit systeem de deadline?" Nee, 4000 is groter dan 3500.
Heeft minder dan 80% het goed, dan teken ik op het bord een tijdlijn met twee streepjes en de afstand ertussen.
-->

---
clicks: 4
---

# Hoe groot mag de sleep zijn?

<Budget />

<!--
VOORDOEN, hardop denken, stap 2 (0:16 tot 0:21). Eén klik per denkstap.
Klik 0: "De auto mag hoogstens 3500 ms wachten. Dat is mijn hele tijd."
Klik 1: "Eerst wat ik niet kan veranderen. De boom heeft 2000 ms nodig om te openen. Die 2000 gaat er dus altijd vanaf."
Klik 2: "Wat overblijft is voor mijn sleep: 3500 min 2000 is 1500 ms. Waarom de hele sleep? De auto kan net na mijn blik aankomen. Dan wacht hij een hele sleep op de volgende blik. Dat is het slechtste geval."
Klik 3: "Ik test sleep(1000). Slechtste geval: 1000 wachten op de blik en 2000 openen is 3000. Dat is minder dan 3500. Past."
Klik 4: "Ik test sleep(2000). Slechtste geval 2000 plus 2000 is 4000. Dat is meer dan 3500. Past niet."
Ik zeg erbij: "Ik reken met het slechtste geval. Een run waarin het toevallig goed gaat, bewijst niets." (Dat komt terug in opdracht 3b van het werkblad.)
Ik zeg ook: "Met sleep bedoel ik de hele ronde. Rekent je programma 20 ms, dan is de ronde sleep plus 20." (Ronde = sleep plus rekentijd; de rekentijd is meestal klein.)
Ik spreek de formule uit: de slechtste reactietijd is de ronde plus de tijd van de actuator, en die is hoogstens gelijk aan de deadline.
-->

---
clicks: 1
---

# Hoe groot mag de sleep nu zijn?

De boom opent in 2000 ms. De deadline is 4500 ms. Wat is de grootste sleep die de deadline zeker haalt?

<Keuze :opties="['2500 ms', '2000 ms', '1500 ms', '4500 ms']" :goed="0" />

<!--
CONTROLE 2 (0:21 tot 0:23). De klas houdt de wisbordjes tegelijk omhoog.
Goed is A: 4500 min 2000 is 2500.
Wie B kiest, haalt de tijd van de boom en de sleep door elkaar: 2000 is de actuator, niet de sleep.
Wie C kiest, neemt het antwoord van het vorige voorbeeld over (3500 min 2000). Ik vraag dan welke deadline hier staat. Wie D kiest, vergeet de boom helemaal.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, klik 2, en doen we dit voorbeeld samen.
CONTROLE 3 (mondeling op wisbordjes, doel 1): "De motor van de boom heeft 2000 ms nodig. Hoort die 2000 ms bij de ronde, ja of nee?" Goed: nee. Een ronde is alleen één keer door de lus (sleep plus rekentijd); de actuator komt daar nog bovenop.
-->

---
clicks: 3
---

# Wat als je ook iets wilt melden?

<Blind />

<!--
UITLEG stap 3 (0:23 tot 0:26). Eén nieuw idee: een lange sleep maakt je blind, ook als je hem nodig hebt voor iets anders.
Situatie: het programma moet elke 5 s melden dat het werkt, maar de auto mag niet 5 s wachten.
Eerst voorspelt de klas: "Ik zet sleep(5000) in de lus, zodat de melding elke 5 s komt. Wat gebeurt er met de auto op 1,3 s?" Dan klik ik.
Klik 1: de lus kijkt op 0 s en op 5 s en slaapt ertussen. Alles daartussen is blind.
Klik 2: de auto op 1,3 s wordt pas op 5 s gezien: 3,7 s wachten, te laat.
Klik 3: de oplossing. Korte rondes, en de klok bekijken in plaats van erop te wachten. Dat zien ze op de volgende slide.
De klas let op wat de lus tussen twee blikken doet. Een leerling verklaart waarom de auto op 1,3 s te laat wordt gezien.
-->

---
clicks: 1
---

# Kijk op de klok in plaats van te wachten

Hoe vaak kijkt de lus tussen twee meldingen naar de auto?

```python
laatste = running_time()   # milliseconden sinds de start
while True:
    pin1.write_digital(pin0.read_digital())
    sleep(100)
    if running_time() - laatste >= 5000:
        print("alles werkt")
        laatste = running_time()
```

<Keuze :opties="['5', '10', '500', '50']" :goed="3" />

<!--
UITLEG stap 4 en CONTROLE 4 (0:26 tot 0:28). running_time() geeft het aantal milliseconden sinds het starten. De lus draait steeds, en elke ronde controleert hij of er 5000 ms voorbij zijn.
Ik loop de code regel voor regel na en noem de waarden hardop: "laatste is 0, nu is het 100, het verschil is 100, dat is kleiner dan 5000." Haakt een leerling af, dan tel ik op het bord de rondes van 100 ms tot 5000 met hem door.
Hardop: "laatste onthoudt wanneer ik voor het laatst meldde. Elke ronde reken ik uit: hoe lang geleden was dat? Is het 5000 of meer, dan meld ik en onthoud ik het nieuwe tijdstip."
Voordat ik klik, vraag ik: "Hoe vaak controleert de lus de auto tussen twee meldingen?" Goed is D: 5000 gedeeld door 100 is 50.
Wie C kiest, deelt niet: 500 is 5000 gedeeld door 10. Wie A kiest, telt de seconden.
Ik zeg ook: de melding komt iets later dan 5000 (tot 5100), want hij wacht op een ronde. Dat is hier geen probleem.
Ik zeg ook: dit is het antwoord op de vraag over het trappenhuislicht uit M2.1. Een tijd in een diagram (na 25 seconden uit) programmeer je met de klok, niet met een lange sleep.
Heeft minder dan 80% het goed, dan tel ik stap voor stap op het bord: elke 100 ms een ronde, 10 rondes per seconde.
-->

---
clicks: 1
---

# Samen: een liftdeur sluit en ziet een hand

Binnen 600 ms moet de deur stilstaan. De motor stopt 150 ms nadat het programma dat zegt. Wat is de grootste sleep?

<Keuze :opties="['150 ms', '450 ms', '600 ms', '750 ms']" :goed="1" />

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:28 tot 0:34). Werkblad opdracht 1: eerst de liftdeur samen, dan de robotarm alleen.
Ik doe, wij doen, jij doet. Ik deed de slagboom. Nu doen we de lift samen: de klas zegt de stappen, ik schrijf ze op het bord: deadline, minus actuator, is de grootste sleep. Bij aarzeling vraag ik: "Welke tijd gaat er altijd eerst vanaf?"
De klas houdt de wisbordjes tegelijk omhoog. Goed is B: 600 min 150 is 450.
Wie A kiest, neemt de tijd van de motor als sleep. Wie C kiest, vergeet de motor. Wie D telt erbij op in plaats van af.
Dan klik ik en maken we 1a en 1b af: welke van sleep 1000, 500, 400, 100 voldoen? (400 en 100; 500 is te lang.)
Daarna 1c en 1d alleen (2 minuten): een robotarm, deadline 300, motor 100. Antwoord 200. Ik loop rond en kijk of ze 300 min 100 doen.
Heeft minder dan 80% 1c goed, dan geef ik nog één voorbeeld op het bord voor het zelfstandig werken.
-->

---

# Werk nu zelf verder op het werkblad

- Havo nu: 2a–2d, 3a, 4a, 4b. Thuis: 2e, 3b, 3c, 4c, 4d.
- Vwo nu: 2a–2d, 3a, 5a. Thuis: 2e, 3b, 3c, 4, 5b–5d, 6.
- Eerst twee minuten zonder hulp.
- Vast? Lees een hint onderaan.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Begin pas als controle 4 en 5 goed gingen. Gingen ze niet goed, dan doe ik eerst opdracht 1c en 1d klassikaal.
Ik zeg de route: havo 2a tot en met 2d, 3a, 4a en 4b; vwo 2a tot en met 2d, 3a en 5a. Vond je opdracht 1 lastig, dan begin je bij mij. De eerste twee minuten werkt iedereen zonder hulp; daarna eerst je buur, dan ik. Wie vastloopt, kan ook een hint lezen achteraan het werkblad.
Opdracht 3 heeft een computer nodig met sim_microbit.py, scenarios.py en slagboom_les.py in één map. De klas begint op papier met opdracht 2 en start de computer daarna. Zonder computer start ik het programma op het scherm.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Ik vraag "Hoe controleer je dat?" en "Wat is je volgende stap?".
Wie klaar is: havo opdracht 4c, vwo opdracht 6. De rest is huiswerk (havo ongeveer 15 minuten, vwo ongeveer 30).
-->

---

# Wat neem je mee uit deze les?

1. Lus met sleep(800), klep 1200 ms. Slechtste reactietijd? Haalt dat 2500 ms?
2. De deadline is 2500 ms, de klep 1000 ms. Grootste sleep?
3. Welke if-regel doet iets elke 1500 ms, zonder sleep?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:50). De klas schrijft de antwoorden op een briefje met naam erop en levert het in bij de deur.
Volledige vragen: 1. Een lus met sleep(800) bestuurt een klep die 1200 ms nodig heeft. Wat is de slechtste reactietijd, en haalt dat een deadline van 2500 ms? (doel 1: 2000 ms, ja) 2. De deadline is 2500 ms en de klep heeft 1000 ms nodig. Grootste sleep? (doel 2: 1500 ms) 3. Schrijf de regel die iets elke 1500 ms laat gebeuren zonder sleep(1500). (doel 3: if running_time() - laatste >= 1500:)
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 1 of 2, dan loop ik in M2.4 bij stap 2c eerst langs de tweetallen met die fout. Is minder dan 80% goed bij vraag 3, dan laat ik aan het begin van de volgende les de regel van slide 11 nog eens zien.
-->

---
layout: end
---

# Volgende les: kies je eigen proces

Je maakt het model en bouwt de opstelling

<!--
AFSLUITING (0:49). Vooruitblik op M2.4, het eerste practicum van drie lessen. Jullie kiezen een proces (een kamer, een plantenbak of een slagboom), maken een model en bouwen de opstelling.
Wat jullie vandaag leerden, de deadline en de ronde, komt terug in jullie eisen en in de keuze van de sleep in M2.5.
-->
