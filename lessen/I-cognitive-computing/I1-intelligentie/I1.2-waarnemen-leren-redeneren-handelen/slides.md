---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "I1.2 Wat AI doet: waarnemen, leren, redeneren, handelen"
info: Informatica havo/vwo, keuzethema I Cognitive computing, subdomein I1 Intelligent gedrag.
layout: cover
---

# Vier processen

Waarnemen, leren, redeneren, handelen

<!--
Les I1.2. Vorige les: I1.1 Wanneer noem je een computer intelligent? Volgende les: I2.1 Zelf regels schrijven of een computer laten leren.
Klaarleggen: wisbordjes en stiften, kladpapier, werkblad I1.2 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Wat is de test voor intelligent gedrag?

<Keuze :opties="['Wat doet het bij iets nieuws?', 'Hoe snel is het?', 'Hoeveel regels heeft het?', 'Hoe groot is het geheugen?']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit I1.1. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik. Antwoord: A.
Wie B kiest, verwart snel met slim. Wie C kiest, denkt aan een programma met vaste regels.
Vervolgvraag, mondeling: "Noem een programma met vaste regels en een AI-systeem uit vorige week." Twee leerlingen antwoorden.
Tweede vraag, mondeling, uit D1.13: "Wat geeft sum([30, 45]) / len([30, 45]) terug?" (37.5). Ik wacht minstens drie seconden, kies met een naamstokje en laat een tweede leerling het in eigen woorden herhalen.
Ik zeg: "Vandaag kijken we wat zo'n systeem doet, stap voor stap."
-->

---
layout: statement
---

# Een auto ziet een fietser. Wat gebeurt er in de auto?

<!--
ONTDEKKEN (0:04 tot 0:08). Iedereen schrijft in één minuut op kladpapier zo veel mogelijk stappen op, in volgorde. Geen goed of fout.
Daarna drie of vier leerlingen lezen hun stappen voor. Ik schrijf ze op het bord, zonder te ordenen of te corrigeren.
Ik vraag erbij: "Welke stappen lijken op elkaar?" De klas mag groeperen. Ik verwacht: iets zien, iets bedenken, iets doen.
Ik noem de vier namen nog niet. Ik vraag alleen: "Hoe weet de auto dat het een fietser is?" Dan laat ik dat even bezinken.
-->

---
clicks: 5
---

# Het systeem doet vier soorten werk

<Kringloop :teksten="['Uit camera- en radarsignalen herkent het: een fietser.', 'Vooraf geleerd uit duizenden voorbeelden: zo ziet een fietser eruit.', 'Een fietser kan oversteken. Remmen is veiliger.', 'De rem gaat aan.']" terug="Kijk opnieuw: is de weg vrij?" />

<!--
ONTDEKKEN (0:08 tot 0:12). Eén klik per vak. Bij elke klik vraag ik: "Welke stappen van het bord horen hier?" Een leerling wijst aan, ik verplaats ze.
Klik 1: waarnemen. Klik 2: leren; hier ontbrak iets op het bord, want de klas noemde het niet. Dat is de vraag van net: hoe weet de auto dat het een fietser is? Door te leren van voorbeelden.
Klik 3: redeneren. Klik 4: handelen. Klik 5: de lus: de auto kijkt meteen opnieuw.
Pas nu noem ik de vier namen hardop. Ik vraag: "Welke processen stonden in jullie eigen lijstje?" Ik hoor graag: bijna alles viel onder waarnemen, redeneren en handelen, en leren vergaten we.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Noemen: de vier processen, met één zin
- Aanwijzen: welk proces een voorbeeld is
- Uitleggen: wat een fout bij waarnemen veroorzaakt

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Ik laat dit pas na de ontdekking zien, zodat de vier namen niet vooraf verklapt worden.
Waarom dit ertoe doet: als je later zelf een systeem bouwt, bouw je deze vier delen. Weet je waar het misgaat, dan weet je waar je moet zoeken.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria. Doel 1 komt terug in het exit-ticket, doel 2 bij controle 1, 2 en 3, doel 3 bij controle 4.
-->

---
clicks: 1
---

# Waarnemen maakt ruwe signalen bruikbaar

Een sensor (een meter, zoals in een thermometer) geeft een getal. Een camera geeft pixels.

<div v-click style="font-size: 24px; margin-top: 18px">

Thermostaat: sensor `1850` wordt `18.5` graden.

</div>

<!--
UITLEG stap 1 (0:13 tot 0:15). Eén nieuw idee: waarnemen is signalen uit de wereld omzetten in iets waarmee je kunt werken.
Ik vraag vooraf: "Wat is het verschil tussen 1850 en 18,5 graden?" Antwoord: de eerste is een signaal, de tweede heeft betekenis.
Bij een camera geldt hetzelfde: miljoenen pixelwaarden worden "een fietser, 12 meter voor ons".
Ik behandel nu nog niet hoe herkennen werkt. Een neuraal netwerk (I2.3) is daar de basis voor, maar pixels herkennen werken we niet uit. Hier gaat het alleen om een signaal dat betekenis krijgt.
CONTROLE 1 (wisbordje), nieuw voorbeeld: "Een microfoon zet geluid om in woorden. Is dat waarnemen, ja of nee?" (Antwoord: ja, een ruw signaal wordt bruikbaar. Wie nee schrijft, denkt dat waarnemen alleen kijken met een camera is.)
-->

---
clicks: 1
---

# Leren verbetert het systeem met ervaring

Wat het systeem weet, komt uit voorbeelden. Met meer ervaring gedraagt het zich anders.

<div v-click style="font-size: 24px; margin-top: 18px">

Thermostaat: de laatste vijf dagen was je gemiddeld om 42 minuten na vijf uur thuis.

</div>

<!--
UITLEG stap 2 (0:15 tot 0:17). Eén nieuw idee: leren is kennis opbouwen uit ervaring. Het systeem krijgt geen regel, maar haalt die zelf uit de gegevens.
Ik vraag vooraf: "Wie schreef de tijd 17:42 in het programma?" Niemand: het rekende die tijd uit met de laatste vijf dagen.
Leren kan vooraf (de foto-app is getraind; vooraf leren heet trainen, die naam komt in I2.2 terug) of tijdens het gebruik (het spamfilter wordt beter als jij berichten aanwijst).
Ik behandel nu nog niet hoe leren precies gaat. Dat komt in I2.1 en verder. Hier alleen het gemiddelde als eenvoudigste vorm.
-->

---
clicks: 1
---

# Een spamfilter wordt beter als jij berichten aanwijst

Welk proces is dat?

<Keuze :opties="['Waarnemen', 'Leren', 'Redeneren', 'Handelen']" :goed="1" />

<!--
CONTROLE 2 (0:17 tot 0:18). Doel 2. Iedereen antwoordt op het wisbordje. Antwoord: B.
Wie A kiest, kijkt naar het lezen van het bericht. Wie C kiest, denkt dat een besluit nemen verbeteren is. Het filter verbetert wat het weet.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 7 en lees ik de zin "met meer ervaring gedraagt het zich anders" voor.
-->

---
clicks: 1
---

# Redeneren leidt een besluit af uit wat je weet

Je combineert waargenomen en geleerde gegevens, ook als je niet alles zeker weet.

<div v-click style="font-size: 24px; margin-top: 18px">

Thermostaat: het is koud en jij komt over 27 minuten. De ketel gaat aan.

</div>

<!--
UITLEG stap 3 (0:18 tot 0:20). Eén nieuw idee: redeneren combineert wat je ziet en wat je weet tot een besluit.
Ik vraag vooraf: "Wat moet de thermostaat weten voordat hij de ketel aanzet?" Het is te koud én hij weet dat jij om 17:42 komt. Twee dingen samen.
Opwarmen duurt 30 minuten, dus aan vanaf 17:12.
Ik zeg: "In het echt is het vaak onzeker: een kans dat het een fietser is." Ik noem het alleen. Rekenen met kansen komt in I2.5.
Nieuw voorbeeld voor de klas: "Een schaakprogramma vergelijkt drie zetten en kiest de beste. Welk proces is dat?" (Redeneren.)
-->

---
clicks: 1
---

# Handelen verandert iets in de wereld

De ketel gaat aan. De rem gaat in. Een stem zegt iets.

<div v-click style="font-size: 24px; margin-top: 18px">

Daarna kijkt het systeem opnieuw. Zo ontstaat een lus.

</div>

<!--
UITLEG stap 4 (0:20 tot 0:22). Eén nieuw idee: handelen verandert iets in de wereld, en daardoor verandert wat het systeem de volgende keer waarneemt.
Ik vraag: "Wat neemt de thermostaat daarna waar?" Een warmere kamer. De lus sluit.
Zonder handelen is er alleen een advies. Bij cognitive computing (I1.1) doet vaak een mens dat: het systeem adviseert, de arts handelt.
Nieuw voorbeeld voor de klas: "De slagboom gaat omhoog. Welk proces is dat?" (Handelen: iets in de wereld verandert.)
-->

---
clicks: 1
---

# Een navigatie-app vindt route 2 vijf minuten korter

Welk proces is dat?

<Keuze :opties="['Waarnemen', 'Leren', 'Redeneren', 'Handelen']" :goed="2" />

<!--
CONTROLE 3 (0:22 tot 0:23). Doel 2. Iedereen antwoordt op het wisbordje. Antwoord: C.
Het besluit volgt uit de gegevens: dat is redeneren. Wie D kiest, ziet de uitkomst, maar handelen is pas het sturen of tonen van de route.
Wie A kiest, ziet het lezen van de wegdata als het besluit. De app vergelijkt de routes, en dat is redeneren.
Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld op het bord (de lift uit I1.1 redeneert niet: hij heeft geen keuze).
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
VOORDOEN deel 1 (0:23 tot 0:26). De thermostaat in Python. Handelen is de printregel die straks volgt.
Bij elke klik komt één functie. Ik vraag: "Welk proces is dit?" De klas zegt het voordat ik het zeg.
Regel 2: sensor 1850 wordt 18.5. Regel 5: het gemiddelde van de aankomsttijden, in minuten na 17:00. Regel 8: koud én het is bijna tijd? Dan "aan".
De klas leest alleen en schrijft niet zelf: ze kennen functies uit D1.10 en D1.11.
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
Vanaf klik 2 laat ik de klas de som zelf zeggen voordat ik klik. Ik zeg waarop de klas let: welk proces werkt bij elke klik. Bij klik 5 legt een leerling uit waarom het gedrag morgen anders is, zonder dat de code veranderde.
-->

---
clicks: 1
---

# De sensor meet 10 graden te hoog. Wat gaat mis?

<Keuze :opties="['Niets, het systeem herstelt dat zelf', 'Alleen het waarnemen', 'Alleen het handelen', 'Alles erna, want elke stap bouwt op de vorige']" :goed="3" />

<!--
CONTROLE 4 (0:30 tot 0:33). Doel 3. Iedereen antwoordt op het wisbordje. Antwoord: D.
Een verkeerd getal bij waarnemen: de thermostaat denkt dat het 28,5 graden is. Redeneren geeft "uit", handelen laat de ketel uit. Het gedrag is fout, ook al klopt de rest.
Wie B kiest, ziet de fout alleen op de plek waar hij ontstaat. Wie A kiest, denkt dat de lus fouten rechtzet. Dat gebeurt alleen als er iets verandert in wat het systeem waarneemt. Hier zet de ketel uit, dus de kamer blijft koud en de sensor blijft dezelfde fout geven.
Heeft minder dan 80% het goed, dan laat ik slide 13 nog één keer zien, klik 1 en 3, met 28,5 graden erin.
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
Waarnemen doe ik voor op het bord (het lezen van de woorden). Leren doen we samen op wisbordjes; ik help met een vraag ("Wat verandert er als jij spamberichten aanwijst?"), niet met het antwoord. Redeneren doet iedereen alleen. Dan klik ik en vraag ik op het wisbordje: welk proces is "naar de spammap"? Antwoord: handelen.
CONTROLE 5 (0:37): wie dit kan, mag door naar zelfstandig werken.
Heeft minder dan 80% het goed, dan doe ik handelen van opdracht 1 klassikaal en vullen we de laatste vakken samen in voordat ik de klas loslaat.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: opdracht 2 en 3
- Vwo: opdracht 2 en 4
- De eerste twee minuten geen hulp
- Vast? Eerst je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 5. Ik kijk mee.

</div>

<Timer :minuten="7" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:45). Begin pas als controle 1 tot 5 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; wat niet af is en opdracht 5 doe je thuis) en klaar (opdracht 5).
Wie bij controle 1 tot 5 onder de 80% zat, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Havo: opdracht 2 (4 min) en 3 (3 min). Vwo: opdracht 2 (4 min) en 4a tot en met 4c (3 min); 4d is huiswerk. Alles op papier. Opdracht 5 is huiswerk met computer.
-->

---

# Wat neem je mee uit deze les?

1. Noem de vier processen en zeg bij elk wat het doet
2. Welk proces is "een camera zet pixels om in een persoon"?
3. Wat gaat er mis als waarnemen een fout geeft?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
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
