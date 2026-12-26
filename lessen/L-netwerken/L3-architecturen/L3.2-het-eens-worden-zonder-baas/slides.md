---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "L3.2 Hoe computers het eens worden zonder baas"
info: Informatica vwo, keuzethema L Netwerken, subdomein L3 Distributie.
layout: cover
---

# Hoe computers het eens worden zonder baas

Wie krijgt de laatste kaart? Verdieping voor vwo.

<!--
Les L3.2, alleen vwo. Vorige les: L3.1 Client-server, peer-to-peer en de cloud. Volgende les in het thema: L4.1 Aanvallen op een netwerk: afluisteren, vervalsen, platleggen.
Klaarleggen: wisbordjes en stiften, papier voor de puzzel (vijf cirkels per tweetal), werkblad L3.2, exit-tickets.
Op de computers: consensus.py en knopen.py in dezelfde map (zie lesplan, Materiaal). Nog niet openen: dat gebeurt op slide 13.
-->

---
clicks: 1
---

# Eén server valt uit en alles staat stil

Wat is die server?

<Keuze :opties="['Een peer', 'Een client', 'Een zwakke schakel', 'Een router']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1: iedereen schrijft een letter op en op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C, uit L3.1. A: bij een peer doet iedereen mee, hier doet één computer alles. B: de client is de bezoeker. D: een router is een tussenstation.
Heeft minder dan 80% het goed, dan herhaal ik in één minuut slide 6 van L3.1.
Na de klik zeg ik: "Dus we zetten de lijst op vijf computers. Dan valt niemand meer uit. Maar nu staan er vijf kopieën van de lijst. Wat als ze niet hetzelfde zeggen? Dat was opdracht 4d van vorige les: welke kopie klopt? Daar gaat het vandaag over."
Tweede vraag, mondeling, uit D1.4 (traceren): "Welke waarde heeft x na x = 9 // 2? En na x = 9 // 2 + 1?" (4 en 5). Ik wacht minstens drie seconden en kies een leerling met een naamstokje; een tweede leerling spoort de regel in eigen woorden na. Wie 4,5 zegt, rondt niet naar beneden af. Dan herhaal ik dat // altijd naar beneden afkapt. Dat heb ik straks nodig bij slide 13.
-->

---
layout: statement
---

# Eén concertkaart, vijf kopieën van de lijst

Vijf computers, de knopen, bewaren elk een kopie.

<!--
ONTDEKKEN (0:03 tot 0:04). Het verhaal: "Er is nog één kaart voor het concert. Vijf computers, we noemen ze knopen, bewaren elk een kopie van de lijst, zodat er geen zwakke schakel is. Sam en Noor willen allebei de kaart."
Knoop: een computer in de groep die samen de lijst bewaart. Er is geen baas: geen knoop beslist voor de anderen.
-->

---
clicks: 6
---

# Wie krijgt de kaart?

<Kaartverkoop />

<!--
ONTDEKKEN (0:04 tot 0:09). Bij elke klik hoort één stap. Vóór elke klik voorspelt de klas met een handopsteking.
Ik zeg waarop de klas let: het aantal ja's van Sam en van Noor. Een leerling verklaart na klik 3 waarom de kaart dubbel verkocht is. Klik 1 en 2: wat gebeurt er nu? Vóór klik 3 vraag ik: "Als één ja genoeg is, wie heeft de kaart?" Klik 3: beide. Dubbel verkocht. De lijst klopt niet meer (integriteit, E2.1).
Vóór klik 4 en 5 vraag ik: "En bij twee ja's? En bij drie?" Klik 5: bij drie heeft niemand genoeg, de kaart blijft vrij. Veilig, maar niemand is blij.
Klik 6: knoop 3 antwoordt Sam. Sam heeft 3 ja's, Noor 2. De kaart is van Sam.
Knoop 3 is traag: zijn antwoord staat nog in een rij onderweg (L1.4). Ik zeg nog niets over meerderheid.
-->

---
layout: statement
---

# Hoeveel ja's zijn genoeg bij vijf knopen?

Teken vijf cirkels. Elke knoop zegt maar één keer ja. Zoek het kleinste aantal zonder dubbele verkoop.

<!--
ONTDEKKEN (0:09 tot 0:12). Puzzel in tweetallen op papier: vijf cirkels, Sam en Noor. "Vind het kleinste aantal ja's waarbij Sam en Noor nooit allebei genoeg hebben. Elke knoop zegt maar één keer ja."
Verwacht: 3. Een snel tweetal probeert 4 en 6 knopen: 3 en 4. Een tweetal legt uit waarom 2 niet werkt (2 en 2 past naast elkaar).
Vragen die ik stel: "Wat is het kleinste aantal dat altijd past?" "Waarom 2 niet?"
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen waarom een meerderheid veilig is
- Meerderheid en uitval uitrekenen bij 7 knopen
- Voorspellen of de groep nog kan besluiten

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na de kaartverkoop: de leerlingen hebben het idee dan al zelf gevonden.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Ik noem de vakterm: dit heet consensus, het eens worden over één waarde zonder baas.
Wisbordvraag (controle 1a): "Sam bekijkt de kaartverkoop op zijn telefoon. Is zijn telefoon een knoop, ja of nee?" Goed is nee: een knoop bewaart een kopie van de lijst, Sam vraagt alleen.
Waarom dit ertoe doet: elke dienst met meer dan één server moet het eens worden over wat waar is. Daarom hebben ze een oneven aantal servers en vallen ze soms liever stil dan een fout te maken.
Controle na afloop: doel 1 hoort bij controle 3 en vraag 1 van het exit-ticket, doel 2 bij controle 2 en 4, doel 3 bij controle 4 en vraag 3 van het exit-ticket.
-->

---
clicks: 4
---

# Een meerderheid is meer dan de helft van álle knopen

Voorspel per rij: hoeveel ja's zijn een meerderheid?

<Voorspel :rijen="[
  { code: 'n = 3', uit: '2', bij: 'meer dan 1,5' },
  { code: 'n = 4', uit: '3', bij: 'meer dan 2' },
  { code: 'n = 5', uit: '3', bij: 'meer dan 2,5' },
  { code: 'n = 6', uit: '4', bij: 'meer dan 3' },
]" />

<!--
UITLEG stap 1 (0:13 tot 0:15). Eén nieuw idee: de meerderheid van n. Per rij: iedereen schrijft het getal op het wisbordje, dan klik ik.
Let op n = 4: precies de helft (2) is geen meerderheid. En n = 6: 3 is de helft, 4 is meer dan de helft.
Na de laatste klik zeg ik: "Met een formule: n // 2 + 1. Die schrijven we straks in Python." Het gaat om álle n knopen, ook als sommige uit zijn: dat komt op slide 11.
-->

---
clicks: 1
---

# Bij 9 knopen: wat is een meerderheid?

<Keuze :opties="['4', '5', '6', '9']" :goed="1" />

<!--
CONTROLE 2 (0:15 tot 0:16). Wisbordjes, tegelijk omhoog.
9 // 2 + 1 = 5. A (4): de helft afgerond zonder plus 1. C (6): tweederde, niet meer dan de helft. D (9): "iedereen moet ja zeggen": veilig, maar dan valt de groep stil bij één uitvaller (komt op slide 11).
Heeft minder dan 80% het goed, dan doe ik slide 7 nog eens, nu met n = 7 en n = 8 erbij.
Wisbordvraag (controle 2b): "Is 2 van 4 knopen een meerderheid, ja of nee?" Goed is nee: een meerderheid is meer dan de helft, dus 3.
-->

---
clicks: 4
---

# Passen twee groepen naast elkaar?

<Overlap />

<!--
VOORDOEN, hardop denken (0:16 tot 0:20). Bij elke klik hoort één denkstap. Vóór klik 1 vraag ik: "Waar passen twee groepen van 2 in een rij van 5?"
Klik 1: "Drempel 2. Sam heeft ja's van knoop 1 en 2."
Klik 2: "Noor heeft knoop 4 en 5. Dat past naast elkaar: 2 en 2 is 4, er zijn 5. Beiden hebben genoeg: dubbel verkocht."
Klik 3: "Nu drempel 3. Sam heeft drie knopen nodig, Noor ook. Samen zes, er zijn maar vijf. Zo ver mogelijk uit elkaar, en het past niet."
Klik 4: "Knoop 3 zit in allebei. Hij zegt maar één keer ja. Dus een van de twee mist een ja."
De klas let op de knoop die in beide groepen zit. Na klik 4 verklaart een leerling waarom een van de twee groepen er een ja mist.
Ik zeg: "Twee groepen van meer dan de helft passen niet naast elkaar. Daarom zegt een meerderheid: niemand anders heeft er ook een."
-->

---
clicks: 1
---

# Waarom kunnen Sam en Noor niet allebei winnen?

<Keuze :opties="['Een van de twee is sneller', 'Er is maar één kaart', 'Knopen mogen niet liegen', 'Hun groepen delen een knoop die één keer ja zegt']" :goed="3" />

<!--
CONTROLE 3 (0:20 tot 0:21). Wisbordjes, tegelijk omhoog.
Goed is D. A: waar, maar het zegt niet waarom het werkt. B: bij drempel 2 verkoop je hem toch dubbel. C: een knoop liegt niet, hij zegt ja tegen de eerste en nee tegen de tweede.
Heeft minder dan 80% het goed, dan doe ik slide 9, klik 3 en 4, en vraag ik: "Hoeveel knopen zijn er, hoeveel hebben ze samen nodig?"
Wisbordvraag (controle 3b): "Een baas beslist voor alle vijf knopen. Is dat consensus, ja of nee?" Goed is nee: consensus is het eens worden zonder baas.
Dit is doel 1.
-->

---
clicks: 3
---

# Hoeveel knopen mogen er uitvallen?

<Uitval :n="5" />

<!--
UITLEG stap 3 (0:21 tot 0:23). Eén nieuw idee: uitval telt tegen de meerderheid van álle knopen. Vóór elke klik voorspelt de klas: "Kan de groep nog besluiten?" De klas let op het aantal werkende knopen tegenover het aantal dat nodig is. Na klik 3 verklaart een leerling waarom de groep niets besluit.
Klik 1: 4 werken, nodig 3, ja. Klik 2: 3 werken, precies genoeg. Klik 3: 2 werken, nodig 3: niemand kan een besluit nemen. De kaart blijft vrij: liever geen besluit dan een fout besluit.
Waarom álle knopen en niet de knopen die werken? Stel dat het netwerk in tweeën breekt: 3 knopen aan de ene kant, 2 aan de andere. Telt elke kant alleen zijn eigen knopen, dan denken allebei dat ze een meerderheid hebben en verkopen ze allebei de kaart. Telt de meerderheid van 5, dan kan alleen de kant met 3 beslissen.
-->

---
clicks: 1
---

# Bij 6 knopen: hoeveel mogen er uitvallen?

<Keuze :opties="['2', '3', '4', '1']" :goed="0" />

<!--
CONTROLE 4 (0:23 tot 0:25). Wisbordjes, tegelijk omhoog.
Meerderheid van 6 is 4, dus er mogen er 6 min 4 is 2 uitvallen. B (3): de helft van 6, maar 3 werkende knopen zijn geen meerderheid. C (4): de meerderheid zelf. D (1): rekent met 5 knopen.
Dit is doel 2 en 3. Heeft minder dan 80% het goed, dan ga ik terug naar slide 11 en tellen we de knopen na elke klik.
Ik zeg: "Let op: 6 knopen verdragen er maar 2, net als 5. De zesde knoop helpt niet. Dat zie je zo in de tabel."
-->

---
class: code-compact
---

# Ik doe: meer dan de helft in Python

```python {all|2}{lines:true}
def meerderheid(n):
    return n // 2 + 1
```

<!--
BEGELEIDE INOEFENING, ik doe (0:25 tot 0:27). Leerlingen openen knopen.py en typen mee. Ik loop de code regel voor regel na en noem de waarden hardop.
Hardop: "Meer dan de helft van n. De helft van 5 is 2,5, maar knopen zijn heel, dus n // 2 is 2. Meer dan de helft is dus 3: plus 1 op regel 2. Bij 4: de helft is 2, en 2 is precies de helft, niet meer. Dus 3: 4 // 2 + 1. Klopt."
Run het: print(meerderheid(5)) geeft 3.
-->

---
class: code-compact
---

# Wij doen: kan de groep nog besluiten?

```python {all|2|3}{lines:true}
def kan_besluiten(n, uitgevallen):
    levend = n - uitgevallen
    return levend >= meerderheid(n)
```

<!--
BEGELEIDE INOEFENING, wij doen (0:27 tot 0:30). De klas zegt welke regels ik moet schrijven en ik schrijf ze op.
Regel 2: "Hoeveel knopen werken er nog? n min uitgevallen." Regel 3: "Moeten die minstens een meerderheid zijn van álle n knopen." Ik benoem de valkuil: niet meerderheid(levend). Dat is precies het gebroken netwerk van slide 11.
Run: kan_besluiten(5, 2) is True, kan_besluiten(5, 3) is False.
-->

---
clicks: 1
---

# Jij doet: draai proef(5, 2) en proef(5, 3)

Hoeveel procent dubbel verkocht? Schrijf twee getallen op je wisbordje.

<v-click>

**Drempel 2: ongeveer 63%. Drempel 3: 0%.**

</v-click>

<!--
CONTROLE 5 (0:30 tot 0:32). Iedereen draait knopen.py en past de laatste regel aan, eerst proef(5, 2), dan proef(5, 3). Op mijn teken tegelijk omhoog.
Verwacht: drempel 2 geeft 62,6%, drempel 3 geeft 0,0%. Dit is doel 1: de simulatie bevestigt wat de animatie liet zien.
Wie een TypeError ziet ('>=' not supported between 'int' and 'NoneType'): meerderheid geeft nog niets terug.
Heeft minder dan 80% het goed, dan doe ik slide 4, klik 4 en 5 nog eens.
-->

---

# Werk nu zelf verder

- Basis: doe 2, 3 en 4
- Verdieping: doe 2, 3, 5a, 5b
- Eerst twee minuten alleen, zonder hulp
- Vast? Eerst een hint, dan je buur

Klaar? 6. Thuis basis: de rest. Thuis verdieping: 4, 5c-e en 6.

<Timer :minuten="13" />

<!--
ZELFSTANDIG WERKEN (0:32 tot 0:45). Begin pas als controle 4 en 5 goed gingen. Anders doe ik opdracht 2 klassikaal en kort ik de tijd in tot 8 minuten.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achteraan op het blad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
Opdracht 5 (patstelling) is voor de verdieping; opdracht 6 (lees- en schrijfgroepen) is extra.
Huiswerk: basis wat niet af is, plus eventueel opdracht 5 (ongeveer 8 minuten); verdieping opdracht 4, 5c tot en met 5e en 6 (ongeveer 20 minuten).
-->

---

# Wat neem je mee uit deze les?

1. Waarom moet het een meerderheid van álle knopen zijn?
2. Bij 7 knopen: wat is een meerderheid, en hoeveel mogen uitvallen?
3. Van 10 knopen vallen er 5 uit. Kan de groep nog besluiten?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden. Vraag 1 (doel 1): twee meerderheden delen altijd een knoop, dus niet twee verschillende besluiten. Bij de helft kunnen twee helften naast elkaar passen. Vraag 2 (doel 2): meerderheid 4, uitval 3. Vraag 3 (doel 3): nee, een meerderheid is 6 en er werken er maar 5. Er wordt niets besloten: de kaart blijft vrij.
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 1, dan begin ik de volgende les met de animatie van slide 9 en vraag ik: welke knoop zit in beide groepen? Antwoorden als "een meerderheid is eerlijker" laten zien dat de kern ontbreekt.
-->

---
layout: end
---

# Liever stil dan fout

Het eens worden zonder baas

<!--
AFSLUITING (0:49 tot 0:50). Eén zin: een groep zonder baas is veilig als elk besluit een meerderheid van alle knopen nodig heeft, en dat kost soms beschikbaarheid. Dan de brug naar L4.1 (vwo, opdracht 4): "Dit werkt als alle knopen eerlijk zijn. Wat als één knoop liegt of een kopie verandert?" De klas ruimt op.
-->
