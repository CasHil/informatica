---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C4.3 Negatieve getallen en kommagetallen in de computer"
info: Informatica havo/vwo, domein C Informatie, subdomein C4 Standaardrepresentaties.
layout: cover
---

# Negatieve getallen en kommagetallen

Onder nul en achter de komma

<!--
Les C4.3. Vorige les: hexadecimaal (C4.2). Volgende les: beeld, pixels en kleur (C4.4).
Klaarleggen: wisbordjes en stiften, werkblad C4.3 (één per leerling, uitdelen bij slide 11), exit-tickets. Computers met Python (bijvoorbeeld Thonny) alleen voor opdracht 7, dat is huiswerk.
Dit is een volle les met twee delen: negatieve getallen (tot 0:23) en kommagetallen (daarna). Ik houd de tijd in de gaten. Loop ik achter, dan staat in het lesplan (Lesverloop) wat vervalt.
-->

---
clicks: 1
---

# Hoeveel getallen passen in 8 bits?

<Keuze :opties="['8', '64', '256', '255']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C4.1: n bits geven 2 tot de macht n getallen, van 0 tot en met dat getal min 1.
Wie 8 kiest, telt de bits. Wie 64 kiest, rekent 8 keer 8. Wie 255 kiest, noemt het grootste getal: er zijn 256 getallen, want 0 telt mee.
Vervolgvraag mondeling: "Wat is het grootste getal in één byte?" 255. Onthoud dat: vandaag gaat de helft van die 256 getallen iets anders betekenen.
Tweede vraag mondeling, uit D1.3: "Welk datatype heeft het getal 0.1 in Python?" (float). Ik heb dat straks nodig op slide 12.
Was bij vraag 2 van het exit-ticket van C4.2 minder dan 80% goed, dan zet ik vóór de ophaalvraag eerst één hexgetal samen met de klas om naar decimaal.
-->

---
clicks: 5
---

# Een teller van acht lampjes telt af vanaf 0

<Teller :start="0" richting="af" :label-at="5" :rijen="6" />

<!--
ONTDEKKEN deel 1 (0:03 tot 0:07). Eerst voorspellen, voor ik klik: "De teller staat op 00000000. Hij telt één af. Wat komt er te staan?" Laat ze in tweetallen een stand opschrijven. Ik zeg waarop de klas let: de nullen en enen. Een leerling verklaart waarom 11111111 hier -1 is. Mensen zeggen "-1", maar er zijn geen min-lampjes: er zijn alleen nullen en enen.
Klik 1: 11111111. Dat is net een kilometerteller van een auto die achteruit rijdt van 00000 naar 99999. Een byte kan niet verder dan 0, dus de teller springt naar het hoogste getal. Kolom "gewoon": 255.
Klik 2, 3, 4: 11111110, 11111101, 11111100. Elke klik een lager gewoon getal.
Vraag bij klik 4: "Wat voor getal is deze stand als je het als 1 minder dan 0 telt? En 11111110?" Laat ze eerst zeggen: -1, -2, -3, -4.
Klik 5: de kolom "met min-teken". 11111111 is -1, dus: 1 + 11111111 = 100000000, en de negende bit past er niet in. Over blijft 00000000. Dat is precies wat -1 + 1 moet geven.
-->

---
layout: statement
build: words
---

# Met min-teken: een 1 vooraan is <Marker>negatief</Marker>

Dit heet twee-complement. Zo is 11111111 het getal -1.

<!--
ONTDEKKEN deel 1 (0:07 tot 0:08). Zeg: "11111111 is 255 als je gewoon leest, en -1 als je met min-teken leest. De bits zijn gelijk. Het programma spreekt vooraf af hoe het leest."
De ontdekking krijgt een naam: twee-complement. De helft van de bytes (de 128 die met een 1 beginnen) is negatief, de andere helft is 0 of positief. Zo kan een computer met dezelfde optelschakeling optellen en aftrekken.
Zeg: dit werkt voor elke lengte, niet alleen 8 bits. Vandaag doen we 8 bits.
Let op: vorige les ging over hex, dit gaat niet over hex. Bits blijven bits.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Bytes en negatieve getallen omzetten
- Uitleggen waarom kommagetallen soms afwijken
- Kommagetallen veilig vergelijken

</Stagger>

<!--
DOELEN (0:08 tot 0:09). Ze volgen na het ontdekken. Doel 2: vanaf slide 12 gaat het over kommagetallen; ik verklap het resultaat niet.
Waarom dit ertoe doet: een computer rekent met bits, en wie niet weet hoe negatieve getallen en kommagetallen erin staan, snapt niet waarom een teller kan omklappen of waarom 0.1 + 0.2 niet precies 0.3 is. Dat laatste beloofde ik in D1.4 en D2.3: vandaag leg ik het uit. Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij de controlemomenten en het exit-ticket op terug.
Doel 1 controleren we met wisbordjes op slide 7, 9 en 11. Doel 2 op slide 16 en in het exit-ticket. Doel 3 op slide 18 en in het exit-ticket.
-->

---
clicks: 8
---

# Lees 11111101: wat is dit getal?

<TweeComplement modus="lezen" bits="11111101" />

<!--
UITLEG stap 1 en VOORDOEN (0:09 tot 0:12). Eén nieuw idee: de eerste plek is niet +128 maar -128. De rest is hetzelfde als in C4.1.
Ik zeg bij elke bit dezelfde zin: "Is er een 1? Dan telt de plek mee." Eerste bit: "Een 1 bij min 128: dat telt mee, ik sta op min 128." Dan 1 bij 64: "min 128 plus 64 is min 64." Dan 32: "min 32." 16: "min 16." 8: "min 8." 4: "min 4." 2: "Een 0: dat telt niet mee." 1: "Een 1: min 4 plus 1 is min 3."
Dus 11111101 is -3, en dat klopt met de teller van net: 11111111, 11111110, 11111101 is -1, -2, -3.
Eerste bit is de min-bit: staat er een 1, dan weet je meteen dat het getal negatief is.
-->

---
clicks: 1
---

# Welk getal is 11110000?

<Keuze :opties="['240', '-16', '-112', '-15']" :goed="1" />

<!--
CONTROLE 1 (0:12 tot 0:13). Doel 1. Wisbordjes, tegelijk omhoog. Daarna klikken: -128 + 64 + 32 + 16 = -16.
Wie 240 kiest, leest het als een gewoon getal (128 + 64 + 32 + 16): de min-bit vergeten. Wie -112 kiest, ziet de 1 als min-teken en leest de rest gewoon (1110000 is 112). Wie -15 kiest, rekent één te weinig.
Minder dan 80% goed: terug naar slide 6, nog een keer met 11110000, de klas zegt de zin mee.
-->

---
clicks: 3
---

# Schrijf -5 als byte

<TweeComplement modus="schrijven" :getal="5" />

<!--
UITLEG stap 2 en VOORDOEN (0:13 tot 0:17). Eén nieuw idee: -n schrijf je door n op te schrijven, alle bits om te draaien en er 1 bij te tellen.
Klik 0 (voor ik klik): "Ik schrijf 5 gewoon op: 00000101."
Klik 1: "Nu draai ik elke bit om. Een 0 wordt een 1 en een 1 wordt een 0. Dat is 11111010."
Klik 2: "Dan tel ik er 1 bij: 11111010 plus 1 is 11111011."
Na klik 2 op het bord: 11010111 plus 1. "1 plus 1 is 2, en dat is binair 10. Ik schrijf 0 op en onthoud 1, net als bij 199 plus 1. De eerste 0 die ik tegenkom, wordt 1: 11011000."
Klik 3: "Controle. Ik lees terug: min 128 plus 64 plus 32 plus 16 plus 8 plus 2 plus 1 is min 5." Dat laat ik altijd doen.
Waarom werkt het? 5 + (-5) moet 0 geven. 00000101 + 11111011 = 100000000, en de negende bit valt eraf. Dat is exact de teller van net. (vwo: opdracht 6.)
-->

---
clicks: 1
---

# Hoe schrijf je -6 als byte?

<Keuze :opties="['11111010', '11111001', '10000110', '00000110']" :goed="0" />

<!--
CONTROLE 2 (0:17 tot 0:18). Doel 1. Wisbordjes, tegelijk omhoog. Daarna klikken: 6 is 00000110, omdraaien geeft 11111001, plus 1 is 11111010.
Wie 11111001 kiest, draait om maar vergeet er 1 bij te tellen. Wie 10000110 kiest, zet alleen een 1 voor 00000110 (een min-bit erbij): dan geeft 6 + (-6) niet 0. Wie 00000110 kiest, vergeet het min-teken.
Minder dan 80% goed: nog één keer op het bord, -3 (11111101), en dan teruglezen.
-->

---
clicks: 4
---

# Wat komt er na 127?

<Teller :start="125" richting="op" :label-at="0" :rijen="5" />

<!--
UITLEG stap 3 (0:18 tot 0:20). Eén nieuw idee: een byte heeft een bereik: -128 tot en met 127. Eerst voorspellen: "De teller staat op 125 en telt op. Wat gebeurt er na 127?"
Klik 1 en 2: 126, 127. Klik 3: 10000000. De bit vooraan is 1, dus negatief: -128. De teller klapt om, net zoals bij de kilometerteller.
Klik 4: -127. Dit heet overloop (overflow) en komt echt voor: een score of teller die plots negatief wordt.
Het bereik van n bits is -2 tot de macht (n-1) tot en met 2 tot de macht (n-1) min 1. Voor 8 bits: -128 tot en met 127. (Havo: onthoud -128 tot 127.)
CONTROLE 3 op het wisbordje: "Geeft 100 plus 50 in een byte met min-teken overloop, ja of nee?" (Ja: 150 is groter dan 127; 100 plus 5 past nog wel.) Wie nee schrijft, vraag ik: "Wat is het grootste positieve getal in een byte met min-teken?"
Niet in deze les: waarom de formule zo is, en andere manieren om negatieve getallen op te slaan.
-->

---
clicks: 1
---

# Samen: twee bytes lezen en -20 schrijven

Opdracht 1. Bij 1c schrijf je op je wisbordje.

<div v-click>

**20 is 00010100. Omgedraaid 11101011, plus 1: -20 is 11101100**

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:20 tot 0:23). Werkblad opdracht 1.
1a (11111110): ik doe het op het bord, de klas zegt het mee: -128 + 64 + 32 + 16 + 8 + 4 + 2 = -2. 1b (10110000): in tweetallen: -128 + 32 + 16 = -80. 1c (-20): alleen, dan wisbordje omhoog, dan klikken: 11101100.
Wie 11101011 schrijft, vergeet de 1 erbij te tellen. Wie 10010100 schrijft, zet alleen een min-bit voor 20 (00010100 met 1 vooraan). Wie 00010100 schrijft, vergeet het min-teken.
Minder dan 80% goed: nog één voorbeeld op het bord, -9 (00001001, 11110110, 11110111), en maak het zelfstandig werken korter: opdracht 1 en 2 alleen.
-->

---
clicks: 3
---

# Wat print Python bij 0.1 + 0.2?

```python
print(0.1 + 0.2)
```

<div v-click>

```text
0.30000000000000004
```

</div>

<div v-click>

```python
print(0.1 + 0.2 == 0.3)
```

</div>

<div v-click>

```text
False
```

</div>

<!--
ONTDEKKEN deel 2 (0:23 tot 0:25). Eerst voorspellen: iedereen schrijft het op, ook de tweede regel. Ik zeg waarop de klas let: de laatste cijfers. Na slide 14 verklaart een leerling wat er gebeurd is. Ik loop de regel na en zeg de uitkomst hardop. De meesten zeggen 0.3 en True.
Klik 1: 0.30000000000000004. Klik 2 en 3: de vergelijking is False. De computer zegt dat 0.1 + 0.2 niet gelijk is aan 0.3.
Dit is de verrassing die ik in D1.4 (de 5 aan het eind van 3.3333333333333335) en in D2.3 (de test van gemiddelde) heb beloofd. De computer rekent niet fout, hij bewaart sommige kommagetallen niet precies. Vandaag ontdekken we waarom.
Opdracht 3 op het werkblad gaat hierover, met de kaarten van de volgende slide.
Op de volgende slide maken tweetallen alleen 3b. Vraag c en d daarna mondeling.
-->

---

# Kun je 0,3 maken met deze kaarten?

Elke kaart is de helft van de vorige: 1/2, 1/4, 1/8 …

<Breuken :waarden="[0.5, 0.25, 0.125, 0.0625, 0.03125, 0.015625, 0.0078125, 0.00390625]" :doelen="[0.75, 0.625, 0.3]" />

<!--
ONTDEKKEN deel 2 (0:25 tot 0:28). Interactief: ik bedien de kaarten in het venster dat de klas ziet. De kaarten zijn de plekken achter de komma: een half, een kwart, een achtste, enzovoort, elk de helft van de vorige. Net als 8, 4, 2, 1, alleen dan verder.
Eerst doel 0,75: de klas zegt welke kaarten (een half en een kwart). Dan 0,625 (een half en een achtste). Beide lukken precies.
Dan 0,3 (werkblad opdracht 3b, 2 minuten in tweetallen; vraag c en d daarna mondeling): "Kom zo dichtbij als je kunt. Lukt het precies?" Ik laat ze gokken, ik klik "Zo dichtbij mogelijk": 0,30078125, verschil 0,00078125.
Ik zeg waarop de klas let: welke getallen precies lukken. Een leerling verklaart waarom 0,75 wel past en 0,3 niet. Vraag: "Wat als ik er meer kaarten bij zet?" Je komt dichterbij, maar niet precies. Vraag ook: "Welke getallen lukken precies?" Halven, kwarten, achtsten en hun optelsommen, zoals 3/4 en 5/8.
-->

---
clicks: 6
---

# Houden deze cijfers ooit op?

<Herhaling />

<!--
UITLEG stap 4 (0:28 tot 0:30). Eén nieuw idee: een breuk die niet past, heeft eindeloos veel cijfers. Je kent dat al: 1/3 is 0,333... en je kunt het in decimalen nooit helemaal opschrijven.
Verbinding: dit verklaart de 5 aan het eind van 3.3333333333333335 uit D1.4. Zo is 1/10 in bits ook eindeloos: 0,0 0011 0011 0011 ... Het groepje 0011 herhaalt zich. Een computer bewaart een vast aantal bits (Python gebruikt er 64 per kommagetal, ongeveer 16 cijfers nauwkeurig) en rondt dus af op het dichtstbijzijnde getal dat past.
Klik 1: 0,33. Klik 2: 0,3333. Klik 3 en 4: de bits herhalen ook. Klik 5 en 6: afronden.
Dit is het antwoord op D1.4: de 5 aan het eind van 3.3333333333333335 is zo'n afgerond eind van een eindeloze breuk.
De verschuivende komma van Python: bij een kommagetal bewaart de computer ook waar de komma staat, zodat grote en kleine getallen passen. Dat is één zin. Het aantal bits blijft vast, dus 0,1 blijft een afgeronde waarde. De indeling van die 64 bits (IEEE 754) komt hier niet aan bod.
-->

---
clicks: 2
---

# Python bewaart 0.1 niet precies

```python
print(format(0.1, ".20f"))
```

<div v-click>

```text
0.10000000000000000555
```

</div>

<div v-click>

`".20f"` toont 20 cijfers achter de komma. Ver achteraan klopt het niet.

</div>

<!--
UITLEG stap 4, vervolg (0:30 tot 0:31). `format(0.1, ".20f")` laat 20 cijfers achter de komma zien in plaats van de korte versie die print normaal toont. Hier hoort ".20f" bij: 20 cijfers achter de komma (f van float). Ik leg niet uit hoe format werkt: alleen dit.
Klik 1: 0.10000000000000000555. De computer bewaart iets heel dichtbij 0,1, maar niet precies 0,1. Daarom wordt de som 0.30000000000000004: de kleine afwijkingen van 0.1 en 0.2 tellen op en komen niet precies op de 0.3 uit.
Klik 2: dit is niet fout, het is een gevolg van de keuze: een vast aantal bits. 0.5 + 0.25 is wel precies 0.75, want halven en kwarten passen precies.
-->

---
clicks: 1
---

# Waarom is 0.1 + 0.2 niet precies 0.3?

<Keuze :opties="['Python heeft een rekenfout', 'De computer rekent alleen met hele getallen', '0,1 is in bits eindeloos en wordt afgerond', '0,1 en 0,2 zijn te klein om op te tellen']" :goed="2" />

<!--
CONTROLE 5 (0:31 tot 0:32). Doel 2. Wisbordjes, tegelijk omhoog. Daarna klikken: C.
Wie A kiest, denkt dat Python een bug heeft: de computer doet precies wat is afgesproken, met een vast aantal bits. Wie B kiest, vergeet dat Python wel kommagetallen bewaart, maar sommige alleen bij benadering. Wie D kiest, verwart groot en klein met precies.
Vraag erbij: "Welk kommagetal is wel precies?" 0.5 en 0.75: halven en kwarten.
Minder dan 80% goed: slide 14 nog één keer, klik 3 tot en met 6.
-->

---
clicks: 3
---

# Rond af voordat je vergelijkt

`round(x, 2)` rondt `x` af op twee cijfers achter de komma.

```python
print(round(0.1 + 0.2, 2))
```

<div v-click>

```text
0.3
```

</div>

<div v-click>

```python
print(round(0.1 + 0.2, 2) == 0.3)
```

</div>

<div v-click>

```text
True
```

</div>

<!--
UITLEG stap 5 (0:32 tot 0:34). Eén nieuw idee: vergelijk kommagetallen nooit rechtstreeks met ==, rond eerst af. round(x, 2) rondt af op twee cijfers achter de komma. Wie D2.3 opdracht 6 deed, kent het. Voor de rest is dit nieuw, dus ik leg het in één zin uit.
Klik 1 en 2: afgerond is de som precies 0.3. Klik 3 en 4: de vergelijking is nu True. Zo werkte de test van gemiddelde(0.1, 0.2) in D2.3.
Voor geld: reken in hele centen (integers), niet in euro's met komma: 10 cent + 20 cent is altijd precies 30 cent. Dat staat in opdracht 5.
De computer rondt af op ongeveer 16 cijfers. Dan zie je het verschil nog. Wij ronden af op 2 cijfers, dan is het weg.
Vraagt iemand of ze dan echt gelijk zijn? "Je weet nu dat ze op twee cijfers gelijk zijn. Kies zoveel cijfers als je nodig hebt."
Niet in de klas: een marge met abs(). Dat is een tweede manier, voor vwo in opdracht 5a, 5c en 7c.
-->

---
clicks: 1
---

# Welke vergelijking is veilig?

<Keuze :opties="['0.1 + 0.2 == 0.3', 'round(0.1 + 0.2, 2) == 0.3', 'int(0.1 + 0.2) == 0.3', '0.1 + 0.2 - 0.3 == 0']" :goed="1" />

<!--
CONTROLE 6 (0:34 tot 0:35). Doel 3. Wisbordjes, tegelijk omhoog. Daarna klikken: round(..., 2) == 0.3 is True.
Wie A kiest, vergelijkt rechtstreeks: dat is False. Wie C kiest, rondt af op een heel getal: int(0.3) is 0, en 0 is niet 0.3. Wie D kiest, trekt eerst af en vergelijkt met 0: het verschil is 5.55e-17, niet precies 0. Het probleem blijft hetzelfde.
Minder dan 80% goed: nog één keer slide 17, en samen een som kiezen (0.1 * 3 == 0.3) en veilig vergelijken.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 2, 4 en 5a
- Vwo: 2b, 5a tot en met 5c, 6a, 6b
- Eerst twee minuten zonder hulp
- Vast? Hint, dan buur, dan docent

Thuis havo: 5b, 5d, 5e en 7. Thuis vwo: 5d, 5e, 6c, 6d en 7.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Begin pas als controle 4, 5 en 6 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (huiswerk staat op de dia) en klaar (begin aan het huiswerk).
Wie bij controle 4, 5 of 6 onder de 80% bleef, werkt eerst met mij aan opdracht 2a. Daarna loop ik rond en kijk ik eerst bij de leerlingen die bij de wisbordjes twijfelden. Ik vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
Opdracht 7 (Python) is huiswerk. Computer opstarten kost te veel van deze elf minuten.
-->

---

# Laat zien wat je meeneemt

1. Zet 11110110 om naar een getal
2. Schrijf -9 als byte
3. Waarom is 0.1 + 0.2 niet precies 0.3?
4. Hoe vergelijk je kommagetallen veilig?

Schrijf onderaan wat je nog niet snapt.

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: -10 (11110110 is -128 + 64 + 32 + 16 + 4 + 2); -9 is 11110111 (9 is 00001001, omgedraaid 11110110, plus 1 is 11110111); 0,1 is in bits eindeloos, de computer rondt af; rond af met round() voor je vergelijkt.
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 3, dan ga ik in C4.4 tijdens de tweetallen van de eerste opdracht eerst naar die leerlingen en teken ik een minuut 1/3 in decimalen naast 0,1 in bits.
-->

---
layout: end
---

# Hoe zit een plaatje in bits?

Volgende les: beeld en kleur

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op C4.4. We hebben getallen in bits gezet. Een plaatje is ook een rij getallen: elk puntje heeft een waarde. Vraag: "Hoeveel bits heeft één puntje minstens nodig?"
-->
