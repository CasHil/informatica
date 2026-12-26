---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "I2.5 Hoe een chatbot tekst schrijft"
info: Informatica havo/vwo, domein I Cognitive computing, subdomein I2 Kenmerken.
layout: cover
---

# Hoe een chatbot tekst schrijft

Weet hij eigenlijk wat hij zegt?

<!--
Les I2.5. Vorige les: een AI-model trainen en testen (I2.4). Volgende les: past dit probleem bij AI (I2.6).
Klaarleggen: wisbordjes en stiften, werkblad I2.5 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Wat is er aan de hand?

Het model scoort 98% op de trainingsdata en 60% op de testdata.

<Keuze :opties="['De computer rekent fout', 'Het model is te simpel', 'De testdata zijn fout', 'Het model is overfit']" :goed="3" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit I2.4. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: D, overfitten: te precies op de trainingsdata afgestemd. Wie A kiest, zoekt de fout in de machine. Wie B kiest, draait het om: een te simpel model scoort ook op de trainingsdata slecht. Wie C kiest, zoekt de fout bij de testdata: er is geen reden voor.
Vervolgvraag: "Hoe zie je dit?" Antwoord: door te testen op data die het model nooit zag. Dat komt vandaag terug.
Tweede vraag mondeling, uit D1.16: "In punten = {"Sam": 7}: wat is de sleutel en wat is de waarde?" (sleutel "Sam", waarde 7). Ik wacht minstens drie seconden, kies met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Ik heb dit straks nodig bij de teller in Python.
Brugzin: "Een model leert uit trainingsdata. Vandaag kijken we naar het model waar je elke dag mee praat: wat is zijn trainingsdata, en wat leert het?"
-->

---
layout: statement
---

# Ik ga vanavond naar de …

Schrijf één woord op je wisbordje

<!--
ONTDEKKEN (0:03 tot 0:05). Iedereen schrijft één woord op. Op mijn teken gaan alle bordjes tegelijk omhoog. Ik turf de drie vaakste woorden op het bord.
Ik vraag: "Waarom schreef je dit woord?" Ik verwacht: omdat het logisch is, omdat je het vaak zegt.
Ik zeg: "Niemand van jullie leerde dit uit een regel. Jullie hebben het vaak gehoord." Nog niets over kansen of modellen.
-->

---

# Welke woorden volgen in deze tekst op "de"?

```text
de kat zit op de mat .
de hond zit op de bank .
de kat eet de vis .
de hond eet het brood .
de kat slaapt op de bank .
de hond slaapt op de mat .
het kind eet het brood .
het kind zit op de bank .
de kat zit op de mat .
```

Tel in tweetallen hoe vaak elk woord volgt.

<!--
ONTDEKKEN (0:05 tot 0:08). Dit is alles wat de machine gelezen heeft. Het werkblad deel ik pas later uit.
In tweetallen: schrijf op welke woorden er op "de" volgen en hoe vaak. Tel ook de keren dat "de" in het midden van een zin staat.
Ik loop rond: wie alleen de eerste woorden telt, ziet "op de" en "eet de" over het hoofd. Het punt aan het eind telt als een woord.
Controle van het antwoord op de volgende slide: kat 4, bank 3, hond 3, mat 3, vis 1.
-->

---

# Dit volgde er op "de"

<Volgwoord :corpus="['de kat zit op de mat','de hond zit op de bank','de kat eet de vis','de hond eet het brood','de kat slaapt op de bank','de hond slaapt op de mat','het kind eet het brood','het kind zit op de bank','de kat zit op de mat']" :pad="['de']" />

<!--
ONTDEKKEN (0:08 tot 0:09). Ik vergelijk met jullie telling: kat 4, bank 3, hond 3, mat 3, vis 1. Samen 14.
Ik vraag een leerling: "Zeg in eigen woorden wat deze tabel is." Ik verwacht: wat er na "de" kwam, en hoe vaak.
Ik vraag: "Is dit een regel of een telling?" Een telling.
-->

---
layout: statement
build: words
---

# Een <Marker>taalmodel</Marker> voorspelt het volgende woord

<!--
ONTDEKKEN (0:09 tot 0:10). Nu krijgt het een naam: taalmodel. Dit is het eenvoudigste dat bestaat. De chatbot die je kent doet hetzelfde werk, groter.
Koppel aan I2.2 tot I2.4: de tabel is het model, de negen zinnen zijn de trainingsdata, het tellen is het trainen. Hier geen knoppen om aan te draaien: de tabel volgt direct uit de telling.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uit tekst een tabel en kans maken
- Een zin bouwen en herhaling voorspellen
- Uitleggen waarom een chatbot onwaarheden schrijft

</Stagger>

<!--
DOELEN (0:10 tot 0:12). Pas na de ontdekking: ze hebben het idee zelf gevonden.
Waarom dit ertoe doet: je gebruikt elke dag een chatbot of voorspeltekst. Wie weet wat die doet, weet ook wanneer je hem niet moet geloven.
Per doel staat het werkwoord en hoe je het laat zien: maken (de tabel invullen), bouwen (de keten opschrijven), uitleggen (twee zinnen).
Doel 1 controleer ik bij controle 1 en 5, doel 2 bij controle 2, doel 3 bij controle 3 en 4 en in het exit-ticket.
-->

---
clicks: 1
---

# Hoe groot is de kans op "mat" na "de"?

<Keuze :opties="['2 van 14', '3 van 9', '3 van 14', '1 van 5']" :goed="2" />

<!--
UITLEG stap 1 (0:12 tot 0:15). Eén nieuw idee: een telling wordt een kans, geschreven als "3 van 14". "Mat" kwam drie keer na "de", en "de" had in totaal 14 volgwoorden.
CONTROLE 1: iedereen houdt het wisbordje tegelijk omhoog, daarna klik ik.
Wie A kiest, telt "mat" verkeerd. Wie B kiest, deelt door het aantal zinnen (9). Wie D kiest, deelt door het aantal verschillende woorden (5).
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide en leest een leerling de balk van "mat" voor.
Ik reken in deze stap niet met procenten en breuken. "3 van 14" is genoeg.
-->

---
clicks: 6
---

# Bouw een zin, woord voor woord

<Volgwoord :corpus="['de kat zit op de mat','de hond zit op de bank','de kat eet de vis','de hond eet het brood','de kat slaapt op de bank','de hond slaapt op de mat','het kind eet het brood','het kind zit op de bank','de kat zit op de mat']" :pad="['de','kat','slaapt','op','de','mat','.']" />

<!--
VOORDOEN, hardop denken (0:15 tot 0:20). Eerst laat ik voorspellen: "Wat kan er nu komen?" Dan klik ik. Ik zeg waarop de klas let: het model gebruikt alleen het laatste woord. Aan het eind legt een leerling uit waarom het model een zin kan bouwen die nergens stond.
Klik 0: "Ik begin met de. Wat kan er volgen? Kat, bank, hond, mat of vis. Kat komt het vaakst, 4 van de 14. Moet ik altijd kat kiezen?"
Klik 1: "Ik kies kat. Ik kijk alleen nog naar het laatste woord. Na kat: zit twee keer, eet een keer, slaapt een keer. Ik kies slaapt. Dat is niet het vaakste woord, maar het kan."
Klik 2: "Slaapt. Daarna altijd op, twee van de twee." Klik 3: "Op. Daarna altijd de, zes van de zes."
Klik 4: "De. De tabel is weer dezelfde als in het begin. Het model weet niet meer dat hier eerst kat slaapt op stond. Ik kies mat."
Klik 5: "Mat, en daarna altijd een punt." Klik 6: "Af. Deze zin stond nergens in de tekst. Ik heb hem gebouwd. De kans erop was 3 van 196, ongeveer 1,5 procent."
-->

---
clicks: 2
---

# Altijd het vaakste woord kiezen. Wat gebeurt er?

Je begint bij "de".

<Keuze :opties="['De zin herhaalt zich', 'De zin eindigt snel', 'Elke zin is anders', 'Er komt een nieuwe zin uit']" :goed="0" />

<div v-click="2" class="mt-4">

de kat zit op de kat zit op de kat zit op …

</div>

<!--
CONTROLE 2 (0:20 tot 0:23). Iedereen antwoordt op het wisbordje. De uitkomst: na de komt kat (4), na kat komt zit (2), na zit komt op, na op komt de. Dan begint het opnieuw.
Klik 1: het antwoord. Klik 2: de zin, zodat ze de herhaling zien.
Wie B kiest, denkt dat het model een eind kiest. Wie C of D kiest, denkt dat een model uit zichzelf nieuwe dingen verzint: zonder toeval is de uitkomst steeds dezelfde keten.
Gevolg voor echte chatbots: ze kiezen niet altijd het vaakste woord. Er zit toeval in, daarom krijg je een andere zin als je dezelfde vraag nog eens stelt.
-->

---
class: code-compact
---

# Dezelfde telling in Python

```python {all|1-2|3-4|5-8|9}
def wat_volgt(woorden, woord):
    teller = {}
    for i in range(len(woorden) - 1):
        if woorden[i] == woord:
            volgend = woorden[i + 1]
            if volgend not in teller:
                teller[volgend] = 0
            teller[volgend] = teller[volgend] + 1
    return teller
```

<!--
UITLEG stap 3 (0:23 tot 0:26). Geen nieuwe Python: een lijst met woorden, een dictionary als teller, een for-lus. Per klik vraag ik: "Welke stap van de tabel is dit?"
Klik 1: de functie krijgt de lijst van alle woorden en het woord waar het om gaat. Klik 2: ik loop door de lijst en kijk of dit het woord is. Klik 3: ik pak het woord erna en tel het in de dictionary. Klik 4: ik geef de tabel terug.
wat_volgt(woorden, "de") geeft {'kat': 4, 'mat': 3, 'hond': 3, 'bank': 3, 'vis': 1}. Dat is de tabel van slide 5.
Ik loop de code regel voor regel na met "de" en zeg de waarden hardop: de teller is leeg, het eerste "de" wordt gevolgd door "kat", dus kat wordt 1. Haakt iemand af, dan laat ik eerst de tabel van slide 5 weer zien en maak ik de teller op het bord stap voor stap na.
Het hele programma met de tekst staat op het werkblad (opdracht 4).
Nieuw voorbeeld voor de klas: "Wat geeft wat_volgt(woorden, 'op') terug?" ({'de': 6}.)
-->

---

# Het grote model heeft een netwerk, geen tabel

<Stat :value="175" label="miljard knoppen (gewichten) in GPT-3, een groot taalmodel uit 2020" />

<!--
UITLEG stap 4 (0:26 tot 0:29). Het idee is hetzelfde: voorspel het volgende woord (eigenlijk het volgende token, een stukje tekst) uit wat ervoor staat. Het verschil: de tabel is een neuraal netwerk geworden (I2.3), dat veel woorden tegelijk leest, niet maar één. De knoppen (gewichten en biassen, I2.3) worden getraind, niet geteld.
Het getal is een orde van grootte uit het GPT-3-artikel (Brown en anderen, 2020). Nieuwere modellen verschillen en hun grootte is vaak niet openbaar. Ik controleer een actueel getal voordat ik het noem.
Het model is getraind op veel tekst: bij GPT-3 ongeveer 300 miljard tokens. De "voorbeelden" van het model zijn dus zinnen van mensen.
Ik vraag: "Wat is hier het trainen, en wat is het testen?" Trainen: knoppen zetten op veel tekst (trainingsdata). Testen: het volgende woord voorspellen in tekst die het model nog niet zag (testdata).
CONTROLE 3 (wisbordje): "Hoort een nieuw antwoord van een chatbot bij zijn trainingsdata, ja of nee?" (Antwoord: nee, dat antwoord bouwt het model zelf; de trainingsdata zijn de teksten waarvan het eerder leerde.)
-->

---
clicks: 1
---

# Waarom schrijft een model soms onzin?

Een chatbot schrijft: "De hoogste berg van Nederland ligt in Zeeland."

<Keuze :opties="['Het zocht het op in een database', 'Het voorspelt wat past, niet wat waar is', 'Het wil liegen', 'De telling bevat een rekenfout']" :goed="1" />

<!--
CONTROLE 4 (0:29 tot 0:31). Iedereen houdt het wisbordje tegelijk omhoog. Goed: B.
Wie A kiest, denkt aan een zoekmachine: een taalmodel bouwt de zin, het zoekt hem niet op. Wie C kiest, geeft het model een bedoeling. Wie D kiest, ziet over het hoofd dat de telling klopt: de telling meet wat past, niet wat waar is.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 9. Ik vraag: "Waar in de zin controleerde het model of iets waar was?" Nergens.
Voorbeeld uit de praktijk (2023): advocaten in een Amerikaanse rechtszaak haalden uitspraken aan die niet bestonden: een chatbot had ze bedacht. Ik controleer de feiten van tevoren (Mata tegen Avianca) en noem geen namen.
-->

---
layout: statement
---

# Vloeiend is niet hetzelfde als <Marker>waar</Marker>

<!--
UITLEG stap 4, afronding (0:31 tot 0:32). Een taalmodel is goed in wat past, en niet gemaakt om te controleren wat klopt. Wat het zegt, controleer je. Dat is de brug naar de volgende les: wanneer is AI de goede keuze?
-->

---
clicks: 1
---

# Samen: wat volgt er op "eet"?

Opdracht 1a. Schrijf de woorden en kansen op je wisbordje.

<div v-click>

Antwoord: het 2 van 3, de 1 van 3. Vul daarna "slaapt" en "kind" zelf in.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:32 tot 0:37). Ik doe: de tabel van "het" voor (brood 2, kind 2; die staat ook in het kader op het werkblad). Wij doen: opdracht 1a, "eet", samen op wisbordjes; ik help met een vraag ("In welke zinnen staat 'eet', en welk woord staat er direct achter?"), niet met het antwoord. Op het wisbordje vraag ik: welke woorden volgen op eet en met welke kans?
Dan klik ik voor het antwoord. Wie "het 2 van 4" schrijft, telt "de kat eet de vis" of een andere zin mee. Wie voor "het" 1 van 3 schrijft, ziet maar één van twee zinnen.
Jij doet: opdracht 1b, "slaapt" en "kind", alleen. Heeft minder dan 80% het goed, dan doen we 1b samen en wordt het zelfstandig werken korter.
-->

---

# Nu jij: werk op het werkblad

- Havo: opdracht 2, 3. Vwo: 2, 3, 5.
- Alleen, de eerste twee minuten zonder hulp
- Vast? Eerst je buur, dan ik
- Klaar? Opdracht 6 of 7.

Thuis havo: 4 en wat niet af is. Thuis vwo: 4, 6 en wat niet af is.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als controle 4 en 5 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6 of 7).
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Opdracht 2 en 3 kunnen op papier.
Opdracht 4 vraagt een computer: huiswerk, ongeveer 15 minuten. Wie thuis geen computer heeft, maakt alleen de voorspellingen en draait het programma op school. Vwo: opdracht 5 is huiswerk als de tijd op is. Opdracht 6 (stellingen) is op papier.
-->

---

# Wat neem je mee uit deze les?

1. Wat is de kans op "zit" na "kind"?
2. Een model begint bij "de" en kiest steeds het vaakste woord. Wat merk je?
3. Een chatbot noemt een bron die niet bestaat. Hoe kan dat?
4. Wat snap je nog niet helemaal?

Schrijf je antwoorden met je naam op een briefje.

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 van 2. Dezelfde woorden herhalen zich. Het model voorspelt wat bij zo'n antwoord past. Een bron die echt lijkt, past goed, en het model controleert niet of die bron bestaat.
Na de les noteer ik per antwoord het percentage. Is bij vraag 3 minder dan 80% goed, dan laat ik aan het begin van I2.6 de ophaalvraag op slide 2 langer duren.
-->

---
layout: end
---

# Wanneer vertrouw je een model?

Volgende les: wanneer gebruik je AI?

<!--
AFSLUITING (0:49). Vooruitblik op I2.6. Een model dat zo goed praat, voor welke problemen kies je het, en voor welke juist niet? Wat als de voorbeelden waarvan het leert niet eerlijk zijn?
-->
