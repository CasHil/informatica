---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B2.1 Array of gekoppelde lijst"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B2 Datastructuren.
layout: cover
---

# Array of gekoppelde lijst

Rij of keten: hoe bewaar je een lijst namen?

<!--
Les B2.1. Vorige les: efficiëntie, stappen tellen (B1.7) en de lijst uit D1.13. Volgende les: tupels en records (B2.2).
Klaarleggen: wisbordjes en stiften, werkblad B2.1 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
lijst = ["Sam", "Noor", "Daan", "Eva", "Lars"]
print(lijst[len(lijst) - 1])
```

<Keuze :opties="['Eva', 'Lars', 'Sam', 'Een foutmelding']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.13: index, len en het laatste element. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B: len is 5, de laatste index is 4, dat is Lars.
Wie A kiest, telt vanaf 1 of vergeet de min één. Wie C kiest, weet niet wat de index doet. Wie D kiest, gebruikt len(lijst) als index: die bestaat niet (IndexError).
Ik zeg erbij: "Python springt hier in één keer naar vakje 4. Onthoud dat; het komt zo terug."
Tweede ophaalvraag, mondeling, uit B1.7 (een eerdere unit): "Lineair zoeken kost bij 1000 namen 1000 vergelijkingen. Hoeveel keer zoveel stappen bij 2000 namen?" Twee keer zoveel. Ik kies een leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen. Wie "één erbij" zegt, haalt binair zoeken door elkaar met lineair zoeken.
-->

---

# Zo hangt deze unit samen

- Gegevens bewaren kan op veel manieren
- Elke manier past bij andere taken
- Je vergelijkt ze door stappen te tellen
- Eerst rij en keten, daarna nog drie andere manieren

<!--
OVERZICHT van de unit (0:02 tot 0:03, binnen de drie minuten van de opening). B2.1 is de eerste les van de unit, dus ik zeg in één minuut wat de unit oplevert en hoe de lessen samenhangen.
Ik zeg: "In deze unit bewaren we gegevens op verschillende manieren. Elke manier past bij andere taken. Dat vergelijken we door stappen te tellen, zoals in B1.7. Vandaag rij en keten; daarna tupels en records, en bomen."
Ik verklap de ontdekking van vandaag niet: welke taak snel is bij welke manier, vinden ze zo zelf.
-->

---
clicks: 2
---

# Yara dringt voor. Hoeveel namen schuiven op?

Schrijf één getal op.

<RijKeten taak="voorin" toon="rij" />

<!--
ONTDEKKEN (0:03 tot 0:05). De klas voorspelt eerst: de rij heeft vijf vakjes en een leeg zesde vakje. Yara moet in vakje 0.
Iedereen schrijft een getal op het wisbordje en houdt het tegelijk omhoog. Pas daarna klik ik.
Klik 1: iedereen schuift één vakje op, van achteren naar voren. Ik zeg: "Dat zijn vijf stappen: vijf namen die verhuizen."
Klik 2: Yara op vakje 0. Zes stappen. Ik zeg nog niets over een keten.
Ik zeg waarop de klas let: hoeveel namen van vakje wisselen. Een leerling verklaart daarna waarom het er vijf zijn: Yara moet in vakje 0 en daar staat al iemand.
-->

---
layout: statement
---

# Kan Yara voorin zonder dat iemand opschuift?

Bedenk het met je buur. Teken het.

<!--
ONTDEKKEN (0:05 tot 0:07). Tweetallen, twee minuten, tekenen op papier of wisbordje. Ik loop rond en luister.
Vragen die helpen: "Wat als elke naam een briefje heeft met wie er na hem komt?" Alleen als niemand er zelf op komt.
Veel tweetallen bedenken pijlen of briefjes. Ik laat één tweetal op het bord tekenen voor de volgende slide.
-->

---
clicks: 2
---

# Elke naam weet alleen wie er na hem komt

<RijKeten taak="voorin" toon="beide" :vanaf="2" />

<!--
ONTDEKKEN (0:07 tot 0:09). De rij is al klaar: zes stappen. Ik vergelijk dit met wat het tweetal tekende.
Klik 1: Yara is een nieuwe knoop. Hij wijst naar Sam. Eén stap. Sam, Noor, Daan, Eva en Lars staan nog precies waar ze stonden.
Klik 2: de kop wijst nu naar Yara. Twee stappen. Vraag: "Zes tegen twee. En als de rij 1000 lang is?"
-->

---
clicks: 6
---

# Hoeveel stappen tot de vijfde naam? Rij en keten

<RijKeten taak="opvragen" toon="beide" />

<!--
ONTDEKKEN (0:09 tot 0:12). De klas voorspelt eerst: iedereen schrijft twee getallen op het wisbordje, rij en keten.
Klik 1: de rij springt naar vakje 4. Eén stap. Klik 2 tot en met 6: de keten loopt knoop voor knoop, de klas telt hardop mee. Vijf stappen.
Wie bij de keten 4 schreef, telt de wijzers in plaats van de knopen. Ik laat zien dat je elke knoop onderweg bekijkt, ook de eerste.
Ik zeg waarop de klas let: hoeveel vakjes of knopen ik bekijk. Een leerling verklaart waarom de keten er vijf nodig heeft en de rij één: in de keten ken je alleen de kop.
Vraag: "Wie wint nu?" De rij wint hier, de keten won net. Dat is de ontdekking van de volgende slide.
-->

---
layout: statement
---

# Wat de ene snel kan, doet de andere traag

De rij heet **array**. De keten heet **gekoppelde lijst**.

<!--
ONTDEKKEN (0:12 tot 0:13). De ontdekking in één zin, net door de klas gezien: de rij is snel bij opvragen, de keten is snel bij voorin invoegen.
Nu krijgen de twee hun vakterm. Een Python-lijst is een array, geen keten: daarom is lijst[4] zo snel.
Een leerling zegt de ontdekking in eigen woorden voordat ik verder ga.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een nieuwe naam in een keten tekenen
- Stappen tellen bij 1000 en 2000 namen
- Rij of keten kiezen en zeggen waarom

</Stagger>

<!--
DOELEN (0:13 tot 0:14). Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, en ik kom er bij het exit-ticket op terug. Waarom dit ertoe doet: elke app bewaart rijen gegevens, en de manier waarop je ze bewaart bepaalt of de app snel blijft bij 100 of bij 100 000 namen.
Eindterm B2: datastructuren vergelijken op elegantie en efficiëntie. Vandaag vergelijken we twee. Elke volgende les in B2 bevat zo'n vergelijking.
-->

---
clicks: 4
---

# Een keten bestaat uit knopen en wijzers

<RijKeten taak="namen" toon="keten" />

<!--
UITLEG stap 1 (0:14 tot 0:16). Eén nieuw idee: de bouwstenen van een keten. Bij elke klik één woord.
Klik 1: een knoop is een naam met een wijzer. Klik 2: de wijzer wijst naar de volgende knoop. Klik 3: de kop is de enige plek die je kent: van daaruit begin je altijd.
Klik 4: de laatste knoop heeft geen volgende. Dat tekenen we met een kruis. In Python heet dat None (D1.11).
Nog niet aan bod: verwijderen, dubbel gekoppelde ketens, de kop en de staart.
-->

---
clicks: 1
---

# Hoeveel knopen bekijk je om Eva te vinden?

`kop → Sam → Noor → Daan → Eva → Lars`

Je hebt alleen de kop.

<Keuze :opties="['1', '3', '4', '5']" :goed="2" />

<!--
CONTROLE 1 en 1b (0:16 tot 0:17), doel 1 en 2. Wisbordjes, tegelijk omhoog.
Goed is C: Sam, Noor, Daan, Eva. Eva is de vierde knoop, dus vier knopen bekijken.
Wie B kiest, telt de wijzers (drie) en vergeet de laatste knoop zelf te bekijken. Wie A kiest, denkt aan een rij: één sprong. Wie D kiest, loopt te ver: Lars hoef je niet te bekijken.
CONTROLE 1b (wisbordje): "Namen op briefjes, en op elk briefje staat wie er daarna komt. Is dat een rij? Ja of nee." Goed: nee, in een rij liggen de elementen naast elkaar in vakjes; wijzers horen bij een keten.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 7 en doe ik klik 2 tot en met 6 opnieuw, terwijl de klas hardop meetelt.
-->

---
clicks: 6
---

# Mila invoegen na Noor: eerst zoeken, dan twee wijzers

<RijKeten taak="midden" toon="beide" />

<!--
VOORDOEN, hardop denken (0:17 tot 0:21). Eén klik per denkstap. Ik zeg wat ik denk, de klas telt mee.
Klik 1: "Eerst de rij. Mila moet in vakje 2. Daar staat Daan. Dus Lars schuift op, dan Eva, dan Daan. Altijd van achteren beginnen, anders overschrijf ik iemand. Drie stappen."
Klik 2: "Nu is vakje 2 vrij. Mila erin. Vier stappen."
Klik 3: "Nu de keten. Ik heb alleen de kop. Waar moet Mila achter? Achter Noor. Ik begin bij Sam. Stap 1."
Klik 4: "Dit is Noor. Hier moet ik zijn. Stap 2."
Klik 5: "Eerst een nieuwe knoop voor Mila. Haar wijzer wijst naar Daan, want die komt na haar. Stap 3."
Klik 6: "Pas nu laat ik Noor naar Mila wijzen. Stap 4. Let op: de volgorde. Eerst Mila naar Daan, dan Noor naar Mila."
Slot: "Vier tegen vier. In het midden is er geen winnaar. De rij moet opschuiven, de keten moet zoeken."
-->

---
clicks: 1
---

# Wat gaat mis als Noor eerst naar Mila wijst?

<Keuze :opties="['De rest van de keten is kwijt', 'Mila wijst naar Noor', 'Niets, de volgorde maakt niet uit', 'De kop wijst naar Mila']" :goed="0" />

<!--
CONTROLE 2 en 2b (0:21 tot 0:22), doel 1. Wisbordjes, tegelijk omhoog.
Goed is A: de wijzer van Noor was de enige plek die Daan kende. Als die wijst naar Mila voordat Mila naar Daan wijst, kan niemand Daan, Eva en Lars nog vinden.
Wie C kiest, ziet de wijzers als losse dingen. Ik laat de klas het op papier proberen met één potlood.
CONTROLE 2b (wisbordje): "Index 3 van een rij. Is dat een wijzer? Ja of nee." Goed: nee, een wijzer zegt welke knoop er na deze komt; een index is een plek in de rij.
Wie B of D kiest, leest de vraag niet nauwkeurig: terug naar klik 5 en 6 van de vorige slide.
Heeft minder dan 80% het goed, dan doe ik klik 5 en 6 nog één keer, nu in omgekeerde volgorde, en laat ik de klas zeggen wat er gebeurt.
-->

---
clicks: 2
---

# In Python is een wijzer een nummer

```python {all|1-7|8-12}{lines:true}
geheugen = [
    {"naam": "Sam",  "volgende": 2},
    {"naam": "Daan", "volgende": 3},
    {"naam": "Noor", "volgende": 1},
    {"naam": "Eva",  "volgende": None},
]
kop = 0
def pak(geheugen, kop, index):
    plek = kop
    for stap in range(index):
        plek = geheugen[plek]["volgende"]
    return geheugen[plek]["naam"]
```

<!--
UITLEG stap 2 (0:22 tot 0:25). Eén nieuw idee: hoe je een keten in Python namaakt, zonder klassen. De lijst geheugen is het geheugen: elk vakje is een knoop.
Klik 1 (regel 1 tot 7): "Sam staat in vakje 0, en zijn wijzer is 2. Kijk in vakje 2: Noor. Noor wijst naar 1: Daan. Daan wijst naar 3: Eva. Eva wijst naar None: het einde." Ik teken de pijlen mee op het bord. De volgorde in de keten is niet de volgorde in het geheugen.
Klik 2 (regel 8 tot 12): "pak loopt index keer één wijzer langs. pak(geheugen, 0, 3) begint bij vakje 0, gaat naar 2, naar 1, naar 3. Daar staat Eva."
Vraag mondeling: "Wat geeft pak(geheugen, 0, 2)?" Daan. Dit is geen controlemoment; het antwoord is Daan.
Dit is een model, geen echte Python-keten: Python heeft zelf geen gekoppelde lijst. Voor vwo: wie D1.26 heeft gehad, kan dit ook als klasse Knoop (werkblad opdracht 5d).
-->

---
clicks: 6
---

# Wat kost het bij 1000 namen?

<KostenTabel :kolommen="['Rij', 'Keten']" :rijen="[
  { taak: 'index 500 opvragen', waarden: ['1', '501'] },
  { taak: 'voorin invoegen', waarden: ['1001', '2'] },
  { taak: 'achteraan toevoegen', waarden: ['1', '1002'] },
]" />

<!--
UITLEG stap 3 (0:25 tot 0:28). Eén nieuw idee: dezelfde taken, nu bij n = 1000. Telregels: een vakje of knoop bekijken is een stap, een element verplaatsen is een stap, een nieuwe knoop maken, met zijn wijzer erin, is een stap, en de kop of de wijzer van een andere knoop aanpassen is een stap.
Voor elke klik schrijft de klas het getal op het wisbordje. Pas daarna klik ik. Dat is het vooruitkijken uit B1.7. Ik zeg waarop de klas let: welke taak de structuur in één of twee stappen doet en welke in bijna n stappen. Een leerling verklaart na elke rij waarom.
Rij: index 500 opvragen is één stap. Keten: de 501 knopen van de eerste tot en met die met index 500.
Rij voorin: 1000 verplaatsen en één neerzetten: 1001. Keten voorin: twee stappen, hoe lang de keten ook is.
Achteraan: Python doet append in ongeveer één stap. Af en toe moet Python alles naar een grotere plek kopiëren (vwo-opdracht 6). Keten achteraan: 1000 knopen bekijken, een nieuwe knoop, één wijzer: 1002.
Dit is het moment van eindterm B2: wie wint, hangt af van de taak. Er is geen beste structuur, er is een beste structuur voor deze taak.
-->

---
clicks: 1
---

# Rij van 1000: voorin invoegen kost 1001. En bij 2000?

<Keuze :opties="['1002', '1001', '4002', '2001']" :goed="3" />

<!--
CONTROLE 3 (0:28 tot 0:29), doel 2. Wisbordjes, tegelijk omhoog. Dit is de verdubbelproef van B1.7 op een nieuwe situatie.
Goed is D: n + 1 stappen, dus bij 2000 namen is het 2001. Het werk groeit lineair: twee keer zoveel namen, ongeveer twee keer zoveel stappen.
Wie A kiest, denkt "er komt één stap bij" zoals bij binair zoeken. Wie B kiest, denkt dat het gelijk blijft (dat geldt voor de keten, niet voor de rij). Wie C kiest, denkt kwadratisch.
Heeft minder dan 80% het goed, dan teken ik een rij van 4 en een rij van 8 op het bord en tellen we de verplaatsingen.
-->

---
clicks: 1
---

# Welke kies je voor een lijst berichten?

Er zijn 1000 berichten. Het nieuwste komt voorin. Je leest de eerste tien.

<Keuze :opties="['Rij: opvragen is één stap', 'Keten: voorin invoegen is twee stappen', 'Allebei even duur', 'Keten: opvragen is één stap']" :goed="1" />

<!--
CONTROLE 4 en 4b (0:29 tot 0:31), doel 3. Wisbordjes, tegelijk omhoog.
Goed is B. Een nieuw bericht voorin kost bij een rij 1001 stappen, bij een keten 2. De tien nieuwste lezen kost bij een keten 10 stappen.
Wie A kiest, kijkt naar één taak (opvragen) en vergeet de andere taak die steeds terugkomt.
Wie C kiest, telt niet na: laat de stappen van het invoegen uitschrijven. Wie D kiest, denkt dat je in een keten kunt springen: dat kan alleen in een rij (slide 7).
CONTROLE 4b (wisbordje): "Een rij met een leeg vakje achteraan. Is dat een keten? Ja of nee." Goed: nee, een keten bestaat uit knopen met wijzers; een leeg vakje is ruimte in een rij.
Een slimme leerling zegt: "Zet de nieuwste achteraan in de rij." Klopt: dan is append één stap. Zeg: "Slim: dan gebruik je de rij aan de kant waar hij snel is. Daar gaat de volgende les over."
-->

---
layout: default
clicks: 1
---

# Samen: opdracht 1 op het werkblad

Keten: `kop → Sam → Noor → Daan → Eva → Lars`

- 1a Index 3 opvragen: rij en keten?
- 1b Yara voorin: rij en keten?
- 1c Mo achteraan: rij en keten?

Vwo: maak 1c, 1d en 1e.

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Opdracht 1c: rij 1, keten 7.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:31 tot 0:36). Telregels staan bovenaan het werkblad.
Vwo slaat 1a en 1b over en maakt 1c, 1d en 1e. Iedereen doet mee met controle 5.
Opdracht 1a, ik doe: bij de rij is het één stap, bij de keten vier (Sam, Noor, Daan, Eva). Ik zeg het hardop en teken de pijlen.
Opdracht 1b, wij doen: in tweetallen, twee minuten. Rij 6 (vijf verplaatsingen en Yara neerzetten), keten 2.
Opdracht 1c, jij doet: alleen. Na twee minuten schrijft de klas rij en keten op het wisbordje (controle 5). Pas daarna klik ik. Rij 1 (er is nog een leeg vakje), keten 7 (vijf knopen bekijken, een nieuwe knoop, de wijzer van Lars).
Wie bij de keten 2 schrijft, vergeet dat je eerst het einde moet vinden. Wie 5 of 6 schrijft, bekijkt de knopen wel, maar vergeet de nieuwe knoop of de wijzer van Lars.
Heeft minder dan 80% het goed, dan schrijven we opdracht 1c samen op het bord uit voordat het zelfstandig werken begint.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2, 3, 4a en 4b
- Vwo: opdracht 2, 3, 5a, 5b en 5c
- Eerste twee minuten: geen hulp
- Vast? Hint, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Havo: opdracht 4c. Vwo: opdracht 6a. Thuis havo: 1d, 1e en 4c tot en met 4f. Thuis vwo: 4 en 6.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Ik begin pas als controle 3, 4 en 5 goed gingen. Ging controle 5 slecht, dan doe ik eerst opdracht 1c klassikaal en wordt opdracht 3 voor havo huiswerk.
Ik zeg de zes punten: wat (de route), hoe (alleen, op papier, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (havo opdracht 4c, vwo opdracht 6a).
Wie bij controle 3, 4 of 5 onder de 80% zat, werkt eerst met mij aan opdracht 2a, de makkelijkste. Tijdens het rondlopen vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
Tijdsindeling: opdracht 2 duurt 4 minuten, opdracht 3 duurt 3 minuten en opdracht 4a en 4b 3 minuten (havo). Vwo: opdracht 2 duurt 3 minuten, opdracht 3 duurt 2 minuten en 5a tot en met 5c samen 5 minuten.
Ik loop eerst langs de leerlingen die bij controle 2 of 3 twijfelden. Voor havo zijn 1d, 1e en 4c tot en met 4f huiswerk, voor vwo opdracht 4 en 6. Krijgt vwo 5b en 5c niet af, dan zijn ze huiswerk. Opdracht 5d is extra. Opdracht 7 heeft een computer nodig.
-->

---

# Laat zien wat je meeneemt

1. Teken Yara voorin: `kop → Sam → Noor`
2. Voorin invoegen bij 500 namen: hoeveel stappen? Rij en keten.
3. Index 300 opvragen: rij of keten, waarom?

Schrijf onderaan wat je nog niet snapt.

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Vraag 1 (doel 1): een nieuwe knoop Yara met een wijzer naar Sam, en de kop die naar Yara wijst. Sam en Noor veranderen niet.
Vraag 2 (doel 2), voluit: hoeveel stappen kost een nieuwe naam voorin bij 500 namen, in de rij en in de keten? Rij 501 (500 verplaatsen en één neerzetten), keten 2. De leerling noemt beide.
Vraag 3 (doel 3), er wordt nooit ingevoegd: de rij, want opvragen is één stap en in een keten zijn het er 301.
Na de les noteer ik per antwoord het percentage. Wie 2 bij de rij schrijft, past de ketenregel toe op de rij, en wie 501 bij de keten schrijft, andersom.
-->

---
layout: end
---

# Hoe bewaar je één ding met eigenschappen?

Volgende les: tupels en records

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op B2.2. Een rij en een keten bewaren veel gelijke dingen achter elkaar. Maar hoe bewaar je één ding met meerdere eigenschappen, zoals een leerling met naam, klas en cijfer?
-->
