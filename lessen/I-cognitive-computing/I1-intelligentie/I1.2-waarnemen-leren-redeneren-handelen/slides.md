---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "I1.2 Waarnemen, leren, redeneren, handelen"
info: Informatica havo/vwo, keuzethema I Cognitive computing, subdomein I1 Intelligent gedrag.
layout: cover
transition: slide-left
---

# Vier processen

Waarnemen, leren, redeneren, handelen

<!--
Les I1.2. Vorige les: I1.1 Wat noemen we intelligent? Volgende les: I2.1 Regels schrijven of laten leren.
Klaarleggen: wisbordjes en stiften, kladpapier, werkblad I1.2 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Wat is de test voor intelligent gedrag?

<Keuze :opties="['Wat doet het bij iets nieuws?', 'Hoe snel is het?', 'Hoeveel regels heeft het?', 'Hoe groot is het geheugen?']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit I1.1. Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna klikken. Antwoord: A.
Wie B kiest, verwart snel met slim. Wie C kiest, denkt aan een programma met vaste regels.
Vervolgvraag mondeling: "Noem een programma met vaste regels en een AI-systeem uit vorige week." Twee leerlingen antwoorden.
Tweede vraag mondeling, uit D1.13: "Wat geeft sum([30, 45]) / len([30, 45]) terug?" (37.5). Ik wacht minstens drie seconden, kies met een naamstokje en laat een tweede leerling het in eigen woorden herhalen.
Zeg: "Vandaag kijken we wat zo'n systeem doet, stap voor stap."
-->

---
layout: statement
---

# Een auto ziet een fietser. Wat gebeurt er in de auto?

<!--
ONTDEKKEN (0:04 tot 0:08). Iedereen schrijft in één minuut op kladpapier zo veel stappen als de leerling kan bedenken, in volgorde. Geen goed of fout.
Daarna drie of vier leerlingen lezen hun stappen voor. Ik schrijf ze op het bord, zonder te ordenen of te corrigeren.
Vraag erbij: "Welke stappen lijken op elkaar?" De klas mag groeperen. Verwacht: iets zien, iets bedenken, iets doen.
Zeg nog niet de vier namen. Vraag alleen: "Hoe weet de auto dat het een fietser is?" Laat dat even hangen.
-->

---
clicks: 5
---

# Het gaat in vier soorten werk

<Kringloop :teksten="['Camera en radar leveren ruwe meetwaarden.', 'Uit duizenden voorbeelden weet het: dit patroon is een fietser.', 'Een fietser kan oversteken. Remmen is veiliger.', 'De rem gaat aan.']" terug="Kijk opnieuw: is de weg vrij?" />

<!--
ONTDEKKEN (0:08 tot 0:12). Eén klik per vak. Bij elke klik: "Welke stappen van het bord horen hier?" Een leerling wijst aan, ik verplaats ze.
Klik 1: waarnemen. Klik 2: leren; hier ontbrak iets op het bord, de klas zei het niet. Dat is de vraag van net: hoe weet de auto dat het een fietser is? Door te leren van voorbeelden.
Klik 3: redeneren. Klik 4: handelen. Klik 5: de lus: de auto kijkt meteen opnieuw.
Noem pas nu de vier namen hardop. Vraag: "Waar zat jullie eigen lijstje?" Ik hoor graag: bijna alles viel in waarnemen, redeneren en handelen, leren vergaten we.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Noemen: de vier processen, met één zin
- Aanwijzen: welk proces een voorbeeld is
- Uitleggen: gevolg van een fout bij waarnemen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Na de ontdekking, zodat de vier namen niet vooraf verklapt werden.
Waarom dit ertoe doet: als je later zelf een systeem bouwt, bouw je deze vier delen. Weet je waar het misgaat, dan weet je waar je moet zoeken.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria. Doel 1 komt terug in het exit-ticket, doel 2 bij controle 1 en 2, doel 3 bij controle 3.
-->

---
clicks: 1
---

# Waarnemen maakt ruwe signalen bruikbaar

Een sensor geeft een getal. Een camera geeft pixels.

<div v-click style="font-size: 24px; margin-top: 18px">

Thermostaat: sensor `1850` wordt `18.5` graden.

</div>

<!--
UITLEG stap 1 (0:13 tot 0:15). Eén nieuw idee: waarnemen is het omzetten van signalen die de wereld levert naar iets waar je mee kunt werken.
Vraag vooraf: "Wat is het verschil tussen 1850 en 18,5 graden?" Antwoord: de eerste is een signaal, de tweede betekenis.
Bij een camera geldt hetzelfde: miljoenen pixelwaarden worden "een fietser, 12 meter voor ons".
Bewust nog niet: hoe herkennen werkt. Een neuraal netwerk (I2.3) is er de basis voor, maar pixels herkennen werken we niet uit. Hier alleen: signaal wordt betekenis.
-->

---
clicks: 1
---

# Leren verbetert het systeem met ervaring

Wat het weet, komt uit voorbeelden. Meer ervaring geeft ander gedrag.

<div v-click style="font-size: 24px; margin-top: 18px">

Thermostaat: de laatste vijf dagen thuis om 42 minuten na vijf uur. Gemiddeld.

</div>

<!--
UITLEG stap 2 (0:15 tot 0:17). Eén nieuw idee: leren is kennis opbouwen uit ervaring. Het systeem krijgt geen regel; het haalt hem uit de gegevens.
Vraag vooraf: "Wie schreef de tijd 17:42 in het programma?" Niemand: het rekende hem uit de laatste vijf dagen.
Leren kan vooraf (de foto-app is getraind; vooraf leren heet trainen, die naam komt in I2.2 terug) of tijdens het gebruik (het spamfilter wordt beter als jij berichten aanwijst).
Bewust nog niet: hoe leren precies gaat. Dat is I2.1 en verder. Hier alleen het gemiddelde als eenvoudigste vorm.
-->

---
clicks: 1
---

# Een spamfilter wordt beter als jij berichten aanwijst

Welk proces is dat?

<Keuze :opties="['Waarnemen', 'Leren', 'Redeneren', 'Handelen']" :goed="1" />

<!--
CONTROLE 1 (0:17 tot 0:18). Doel 2. Wisbordjes. Antwoord: B.
Wie A kiest, kijkt naar het lezen van het bericht. Wie C kiest, denkt dat een besluit nemen verbeteren is. Het filter verbetert wat het weet.
Minder dan 80% goed: terug naar slide 7 en de zin "meer ervaring geeft ander gedrag".
-->

---
clicks: 1
---

# Redeneren leidt een besluit af uit wat je weet

Waargenomen en geleerde gegevens samen. Ook bij onzekerheid.

<div v-click style="font-size: 24px; margin-top: 18px">

Thermostaat: koud, en je komt over 27 minuten. Ketel aan.

</div>

<!--
UITLEG stap 3 (0:18 tot 0:20). Eén nieuw idee: redeneren combineert wat je ziet en wat je weet tot een besluit.
Vraag vooraf: "Wat moet de thermostaat weten voor hij de ketel aanzet?" Het is te koud én hij weet dat jij om 17:42 komt. Twee dingen samen.
Opwarmen duurt 30 minuten, dus aan vanaf 17:12.
Zeg: "In het echt is het vaak onzeker: een kans dat het een fietser is." Alleen noemen. Rekenen met kansen komt in I2.5.
-->

---
clicks: 1
---

# Handelen is de uitkomst in de wereld

De ketel gaat aan. De rem gaat in. Een stem zegt iets.

<div v-click style="font-size: 24px; margin-top: 18px">

Daarna kijkt het systeem opnieuw: het is een lus.

</div>

<!--
UITLEG stap 4 (0:20 tot 0:22). Eén nieuw idee: handelen verandert iets in de wereld, en daardoor verandert wat het systeem de volgende keer waarneemt.
Vraag: "Wat neemt de thermostaat daarna waar?" Een warmere kamer. De lus sluit.
Zonder handelen is er alleen een advies. Bij cognitive computing (I1.1) blijft dat vaak bij een mens: het systeem adviseert, de arts handelt.
-->

---
clicks: 1
---

# Een navigatie-app vindt route 2 vijf minuten korter

Welk proces is dat?

<Keuze :opties="['Waarnemen', 'Leren', 'Redeneren', 'Handelen']" :goed="2" />

<!--
CONTROLE 2 (0:22 tot 0:23). Doel 2. Wisbordjes. Antwoord: C.
Het besluit volgt uit de gegevens: dat is redeneren. Wie D kiest, ziet de uitkomst; handelen is pas het sturen of het tonen van de route.
Wie A kiest, ziet het lezen van de wegdata als het besluit. De app vergelijkt de routes, en dat is redeneren.
Minder dan 80% goed: nog één voorbeeld op het bord (de lift uit I1.1 redeneert niet: hij heeft geen keuze).
-->

---

# Vier stukjes code, vier processen

```python {all|1-2|4-5|7-10}{lines:true}
def waarnemen(ruw):
    return ruw / 100

def leren(aankomsten):
    return sum(aankomsten) / len(aankomsten)

def redeneren(temp, verwacht, nu):
    if temp < 20 and nu >= verwacht - 30:
        return "aan"
    return "uit"
```

<!--
VOORDOEN deel 1 (0:23 tot 0:26). De thermostaat in Python. Handelen is het print dat straks volgt.
Per klik één functie. Vraag: "Welk proces is dit?" De klas zegt het vóór ik het zeg.
Regel 2: sensor 1850 wordt 18.5. Regel 5: het gemiddelde van de aankomsttijden, in minuten na 17:00. Regel 8: koud én het is bijna tijd? Dan "aan".
Alleen lezen, niet zelf schrijven: functies kennen ze uit D1.10 en D1.11.
Ik loop de functies regel voor regel na en noem de waarden hardop. Haken leerlingen af, dan reken ik de eerste functie op het bord uit met dezelfde getallen.
-->

---
clicks: 5
---

# Zo loopt één ronde van de thermostaat

<Kringloop :teksten="['Sensor geeft 1850: dat is 18,5 graden.', 'Laatste vijf dagen: gemiddeld 42 minuten na 17:00.', 'Het is 17:15, opwarmen duurt 30 min: ketel aan.', 'De ketel gaat aan.']" terug="Morgen: een nieuwe dag erbij" />

<!--
VOORDOEN deel 2 (0:26 tot 0:30). Eén klik per denkstap. Dit zeg ik:
Klik 1: "Ik begin bij wat er binnenkomt. De sensor geeft 1850. Dat zegt me niets. Gedeeld door 100 is 18,5 graden. Nu weet ik hoe koud het is."
Klik 2: "Wat weet ik over jou? Vijf dagen: 30, 45, 60, 30 en 45 minuten na vijf uur. Samen 210, gedeeld door 5 is 42. Dat is wat ik geleerd heb."
Klik 3: "Nu combineer ik. Het is 18,5, kouder dan 20. Het is 15 minuten na vijf. Opwarmen duurt 30 minuten. 42 min 30 is 12. 15 is later dan 12, dus ik moet nu aan."
Klik 4: "En dan doe ik het: ketel aan."
Klik 5: "Morgen komt er een dag bij. Dan is mijn gemiddelde anders. Bij 90 erbij wordt het 50, dan zet hij de ketel om 15 nog niet aan. Het gedrag veranderde, zonder dat iemand de code aanpaste."
Vanaf klik 2 laat ik de klas de som zelf zeggen vóór ik klik. Ik zeg waarop de klas let: welk proces werkt bij elke klik. Bij klik 5 verklaart een leerling waarom het gedrag morgen anders is, zonder dat de code veranderde.
-->

---
clicks: 1
---

# De sensor meet 10 graden te hoog. Wat gaat mis?

<Keuze :opties="['Niets, het systeem herstelt dat zelf', 'Alleen het waarnemen', 'Alleen het handelen', 'Alles erna, want elke stap bouwt op de vorige']" :goed="3" />

<!--
CONTROLE 3 (0:30 tot 0:33). Doel 3. Wisbordjes. Antwoord: D.
Een verkeerd getal bij waarnemen: de thermostaat denkt dat het 28,5 graden is. Redeneren zegt "uit", handelen laat de ketel uit. Het gedrag is fout, ook al klopt de rest.
Wie B kiest, ziet de fout alleen op de plek waar hij ontstaat. Wie A kiest, denkt dat de lus fouten rechtzet: alleen als er iets verandert in wat het systeem waarneemt. Hier zet de ketel uit, dus de kamer blijft koud en de sensor blijft dezelfde fout geven.
Minder dan 80% goed: nog één keer slide 13, klik 1 en 3, met 28,5 graden erin.
-->

---
clicks: 1
---

# Samen: opdracht 1 op het werkblad

Een spamfilter in vier processen.

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Alleen: welk proces is "het bericht gaat naar de spammap"? Schrijf het op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING (0:33 tot 0:38). Opdracht 1: het spamfilter, vier vakken invullen.
Waarnemen doe ik voor op het bord (het lezen van de woorden). Leren doen we samen in tweetallen. Redeneren doet iedereen alleen. Dan klikken: wisbordje, welk proces is "naar de spammap"? Antwoord: handelen (D).
CONTROLE 4 (0:37): wie dit kan, mag door naar zelfstandig werken.
Minder dan 80% goed: opdracht 1 handelen klassikaal en de laatste vakken samen invullen voor ik de klas loslaat.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2 en 3
- Vwo: opdracht 2 en 4
- Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 5. Ik kijk mee.

</div>

<Timer :minuten="7" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:45). Alleen starten als controle 1 tot 4 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; wat niet af is en opdracht 5 doe je thuis) en klaar (opdracht 5).
Wie bij controle 1 tot 4 onder de balk zat, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Havo: opdracht 2 (4 min) en 3 (3 min). Vwo: opdracht 2 (4 min) en 4a en 4b (3 min); 4c is huiswerk. Alles op papier. Opdracht 5 is huiswerk met computer.
-->

---

# Laat zien wat je meeneemt

1. Noem de vier processen en zeg bij elk wat het doet
2. Welk proces is "een camera zet pixels om in een persoon"?
3. Wat gaat er mis als waarnemen een fout geeft?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 waarnemen (signalen bruikbaar maken), leren (beter worden met ervaring), redeneren (besluit afleiden), handelen (iets doen in de wereld). 2 Waarnemen. 3 Alles erna bouwt erop voort, dus het gedrag wordt fout.
Na de les noteer ik per vraag het percentage goed en fout. Is minder dan 80% goed bij vraag 1, dan neem ik in I2.1 bij de eerste wisbordvraag extra tijd voor het verschil tussen leren en redeneren.
-->

---
layout: end
---

# Regels of leren?

Volgende les: regels schrijven of laten leren

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op I2.1: leren was een van de vier. Hoe laat je een systeem iets leren, en waarom schrijf je dat niet gewoon als regels?
-->
