---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C4.2 Hexadecimale getallen en omrekenen"
info: Informatica havo/vwo, domein C Informatie, subdomein C4 Standaardrepresentaties.
layout: cover
---

# Hexadecimale getallen en omrekenen

Kan het korter dan nullen en enen?

<!--
Les C4.2. Vorige les: tellen met alleen 0 en 1 (C4.1). Volgende les: negatieve getallen en kommagetallen (C4.3).
Klaarleggen: wisbordjes en stiften, werkblad C4.2 (één per leerling, dubbelzijdig), exit-tickets.
Opdracht 1 ligt boven. De leerlingen draaien het blad pas om bij opdracht 2 (slide 16).
Computers met Python (bijvoorbeeld Thonny) alleen voor opdracht 5, dat is huiswerk.
-->

---
clicks: 1
---

# Hoeveel is 1111 waard?

<Keuze :opties="['4', '8', '15', '16']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C4.1: de plekwaarden 8, 4, 2, 1. Iedereen schrijft, op mijn teken tegelijk omhoog. Daarna pas klikken: 8 + 4 + 2 + 1 = 15.
Wie 4 kiest, telt de enen. Wie 8 kiest, kijkt alleen naar de eerste kaart. Wie 16 kiest, haalt het aantal mogelijkheden door elkaar met de grootste waarde: er zijn 16 groepjes, het grootste is 15.
Vervolgvraag mondeling: "Hoeveel verschillende groepjes van vier bits bestaan er?" 16, want 2 ** 4. Zeg: onthoud dat getal, we hebben het zo nodig.
Tweede vraag mondeling, uit D1.4: "Wat geven 200 // 16 en 200 % 16 in Python?" (12 en 8). Ik heb dat straks nodig bij slide 13.
Was bij vraag 2 van het exit-ticket van C4.1 minder dan 80% goed, dan zet ik vóór de ophaalvraag eerst één getal samen met de klas om naar binair.
-->

---

# Schrijf deze 24 bits over

<p style="font-family: var(--f-mono); font-size: 52px; font-weight: 700; letter-spacing: 0.02em; margin: 24px 0">000111110001110101010010</p>

Schrijf ze op je wisbordje. Je hebt 30 seconden.

<!--
ONTDEKKEN (0:03 tot 0:05). Ik zet de timer op 30 seconden. Daarna wisselen de leerlingen met hun tafelgenoot en controleren elkaar: "Hoeveel fouten? Waar ging het mis?"
Er staan altijd fouten in: een nul te veel, een groepje overgeslagen. Dat is het punt. Ik zeg nog niets over een oplossing.
Dit zijn drie bytes. Ik verklap niet wat ze betekenen: dat komt aan het eind van de les.
-->

---

# Verzin een kortere schrijfwijze

- Opdracht 1a: schrijf de bits korter
- Verzin zo nodig eigen tekens
- Je tafelgenoot zet het terug in bits
- Wie heeft de kortste schrijfwijze?

<Timer :minuten="3" />

<!--
ONTDEKKEN (0:05 tot 0:08). Werkblad opdracht 1, in tweetallen, op papier. Ik loop rond en luister naar wat ze verzinnen.
Wat ik verwacht: groepjes van drie of vier met een eigen teken, of de bits per byte als gewoon getal (31 29 82). Dat laatste is een goede korte schrijfwijze. Vraag erbij: "Kun je 82 terugzetten naar bits zonder te rekenen?" Nee, dat is rekenwerk uit C4.1. Is er een schrijfwijze waarbij je het terugziet?
Vragen die helpen: "Hoe groot is je groepje?", "Hoeveel verschillende groepjes bestaan er? Heb je genoeg tekens?", "Waar gaat het mis als een getal uit twee cijfers bestaat?"
Na drie minuten, ook als niet iedereen klaar is, naar de volgende slide.
-->

---
clicks: 4
---

# Welke korte schrijfwijze hebben jullie bedacht?

<Nibbles modus="ontdek" bits="000111110001110101010010" />

<!--
ONTDEKKEN (0:08 tot 0:11). Eerst de klas laten zeggen wat ze zouden doen, dan klikken. Ik gebruik hun ideeën: "Wie had groepjes van vier?"
Bespreek 1b bij klik 1 en 1c bij klik 2. Schrijven hoeft niet.
Ik zeg waarop de klas let: de lengte van het resultaat en of je het kunt terugzetten. Een leerling verklaart waarom vier bits.
Klik 1: groepjes van vier. Waarom vier? Omdat er maar 16 verschillende groepjes bestaan, en dat zijn precies 16 tekens die je nodig hebt. Bij groepjes van twee heb je nog lange rijen, bij groepjes van acht zijn het er 256 tekens.
Klik 2: elk groepje als gewoon getal: 1, 15, 1, 13, 5, 2. Vraag: "Wat gaat er mis als ik ze achter elkaar schrijf: 11511352?" Je kunt niet meer zien waar een groepje ophoudt.
Klik 3: de getallen van 10 en meer zijn geel: twee cijfers voor één groepje.
Klik 4: we hebben één teken per groepje nodig, zestien verschillende. We hebben maar tien cijfers, dus na de 9 nemen we letters: A is 10, B is 11, tot F is 15. Het resultaat: 1F1D52, zes tekens in plaats van 24 bits.
-->

---
layout: statement
build: words
---

# Deze schrijfwijze heet <Marker>hexadecimaal</Marker>

Kort zeg je hex. De tekens: 0–9 en A–F.

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking krijgt een naam. Hexa is zes en decimaal is tien: zestien. Vaak kort: hex.
Een hexadecimaal getal is dus geen ander getal, maar een andere schrijfwijze. Net als binair vorige les: één getal, drie schrijfwijzen (binair, decimaal, hex).
De afkorting hex gebruik ik vanaf nu ook. Hoe je hex in Python schrijft (0x) bewaar ik voor opdracht 5.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Bits omzetten naar hex en terug
- Hex omzetten naar decimaal en terug
- Rood, groen en blauw uit kleurcodes lezen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Ze volgen na het ontdekken: de leerlingen hebben de korte schrijfwijze dan zelf gevonden.
Waarom dit ertoe doet: hex is de schrijfwijze van de informatica voor wat in een computer zit. Kleurcodes, adressen en bestanden in de volgende lessen laten je hex zien. Wie het niet leest, ziet alleen een muur van tekens. Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij de controlemomenten en het exit-ticket op terug.
Doel 1 controleren we met wisbordjes op slide 9 en 11, doel 2 op slide 14 en 16, doel 3 op slide 16 en in het exit-ticket.
-->

---
clicks: 2
---

# Een teken voor 0 tot en met 15

<Hextabel />

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: de zestien tekens en wat ze waard zijn. Eerst voorspellen: "Wat is 0111?" (7). Klik 1: de eerste tien tekens zijn gewoon de cijfers.
Klik 2: de letters. Ik leg uit: A is 10, B is 11, C is 12, D is 13, E is 14, F is 15. F is dus het grootste teken, vier enen: 1111.
Benoem dat de kolom decimaal hier hetzelfde is als in C4.1: 1011 is 8 + 2 + 1 is 11, en 11 is B. Je hoeft de tabel niet uit je hoofd te leren: je kunt elk groepje met de kaarten van 8, 4, 2, 1 uitrekenen.
Niet in deze les: kleine letters (a tot en met f mag ook, de waarde is gelijk).
-->

---
clicks: 1
---

# Hoeveel is het teken E waard?

<Keuze :opties="['5', '14', '13', '15']" :goed="1" />

<!--
CONTROLE 1 (0:16 tot 0:17). Doel 1 en 2. Wisbordjes, tegelijk omhoog. Daarna klikken: A is 10, B is 11, C is 12, D is 13, E is 14.
Weet je het meteen? "Kan dit ook met groepjes van 5 bits? Hoeveel tekens heb je dan nodig?" (32)
Wie 5 kiest, telt de letters (E is de vijfde) en vergeet dat A bij 10 begint. Wie 13 kiest, begint een te vroeg met tellen. Wie 15 kiest, haalt E door elkaar met F.
Minder dan 80% goed: terug naar slide 8, klik 2, en laat de klas hardop van A tot F tellen vanaf tien.
-->

---
clicks: 3
---

# Zet 10111100 om naar hexadecimaal

<Nibbles modus="voordoen" bits="10111100" />

<!--
UITLEG stap 2 en VOORDOEN (0:17 tot 0:21). Eén nieuw idee: omzetten gaat per groepje van vier, los van de rest. Ik zeg dezelfde zin bij elk groepje: "Welke kaarten zijn open? Hoeveel is dat? Welk teken is dat?"
Klik 1: "Ik zet een streep in het midden: twee groepjes van vier. Vanaf rechts beginnen, en bij een byte komt het altijd precies uit."
Klik 2: "Eerste groepje: 1011. Open zijn 8, 2 en 1. Dat is 11. Welk teken is 11? B."
Klik 3: "Tweede groepje: 1100. Open zijn 8 en 4. Dat is 12. Welk teken is 12? C. Dus 10111100 is BC."
Vanaf klik 3 zegt de klas de drie vragen mee. Ik benoem dat een byte altijd twee hextekens is: 8 bits, twee groepjes.
CONTROLE 2 op het wisbordje: "Is BC een ander getal dan 10111100, ja of nee?" (Nee: hetzelfde getal, korter geschreven.) Wie ja schrijft, vraag ik: "Welk decimaal getal zijn ze allebei?"
-->

---
clicks: 1
---

# Welke bits horen bij hex 3F?

<Keuze :opties="['00111111', '11110011', '00011111', '00110001']" :goed="0" />

<!--
CONTROLE 3 (0:21 tot 0:23). Doel 1: de andere kant op. Wisbordjes, tegelijk omhoog. Daarna klikken: 3 is 0011 en F is 1111, dus 00111111.
Wie 11110011 kiest, zet de groepjes in de verkeerde volgorde (F eerst). Wie 00011111 kiest, schrijft 3 als 0001: alleen de laagste kaart is open, de kaart van 2 vergeten. Wie 00110001 kiest, leest F als 1.
Hint: elk teken wordt apart vier bits. 3 is 2 + 1, dus 0011. F is 15, dus alle vier open.
Minder dan 80% goed: nog één voorbeeld op het bord, A5 naar bits (1010 0101), de klas zegt het mee.
-->

---
clicks: 4
---

# Zet 3F om naar decimaal

<Hexrekenen modus="naarDecimaal" hex="3F" />

<!--
UITLEG stap 3 (0:23 tot 0:26). Eén nieuw idee: bij twee hextekens telt het linkse zestien keer. Voorspel eerst: "Is 3F groter of kleiner dan 3 plus F?" Ik zeg waarop de klas let: het zestien keer. Een leerling verklaart daarna waarom het linkse teken zwaarder telt.
Hardop denken, één klik per stap. Klik 1: "Net als bij 3407: de plek links is meer waard. Hier is dat 16 keer, want een groepje heeft 16 mogelijkheden." Klik 2: "3 is 3 en F is 15." Klik 3: "3 keer 16 is 48. 15 keer 1 is 15." Klik 4: "48 plus 15 is 63."
Controle via bits: 3F is 0011 1111 is 32 + 16 + 8 + 4 + 2 + 1 = 63. Het klopt.
Niet in deze les: drie of meer hextekens (vwo, opdracht 6).
-->

---
clicks: 4
---

# Zet 200 om naar hex

<Hexrekenen modus="naarHex" :getal="200" />

<!--
UITLEG stap 3 (0:26 tot 0:28). Dezelfde stap, andersom. Dit zijn // en % uit D1.4: // geeft hoe vaak 16 erin past, % wat overblijft.
Klik 1: "200 // 16 is 12. Zo vaak past 16 erin: dat is het linkse teken." Klik 2: "200 % 16 is 8. Dat is wat overblijft: het rechtse teken." Klik 3: "12 is C. 8 blijft 8." Klik 4: "C8. Controle: 12 keer 16 is 192, plus 8 is 200."
Ik loop de twee regels na en zeg de waarden hardop. Alternatief voor wie het liever via bits doet: 200 is 11001000 (C4.1), en dat is 1100 en 1000, dus C en 8. Beide manieren geven C8.
-->

---
clicks: 1
---

# Zet A5 om naar decimaal

<Keuze :opties="['105', '165', '15', '255']" :goed="1" />

<!--
CONTROLE 4 (0:28 tot 0:29). Doel 2. Wisbordjes, tegelijk omhoog. Daarna klikken: A is 10, 10 keer 16 is 160, plus 5 is 165.
Wie 105 kiest, schrijft A als 10 en zet de 5 erachter (10 en 5 achter elkaar): de plek links is 16 keer, niet 10 keer. Wie 15 kiest, telt A + 5. Wie 255 kiest, denkt dat alles met een letter FF is.
Minder dan 80% goed: terug naar slide 12, klik 1 tot en met 4 met A5.
-->

---

# Een kleurcode is drie bytes achter elkaar

<Kleurcode />

<!--
UITLEG stap 4 (0:29 tot 0:33). Eén nieuw idee: een kleurcode is #RRGGBB: drie bytes, elk als twee hextekens. De bytes zeggen hoeveel rood, groen en blauw er in de kleur zit, van 0 tot en met 255. Hoe kleuren in beeld mengen is stof voor een latere les over beeld.
De 24 bits van het begin van de les waren deze code: 1F1D52. Laat de klas zien dat de kleur op het scherm de donkerblauwe kleur van de slides is.
Voorspel eerst: "Wat is #FFFFFF?" Ik zeg waarop de klas let: de drie waarden naast de kleur. Typ het of klik op wit: alles op 255. "En #000000?" Zwart. Daarna typ ik #F2B705 (zonnebloem): F2 is 242 rood, B7 is 183 groen, 05 is 5 blauw.
Vraag: "Waarom is hex hier handig?" Een byte is altijd precies twee tekens, dus een kleurcode is altijd zes tekens lang. In decimaal wisselt de lengte (0 tot 255). Een leerling verklaart dit in eigen woorden.
CONTROLE 5 op het wisbordje: "Is #3C7A0 een geldige kleurcode, ja of nee?" (Nee: een kleurcode heeft altijd zes tekens, twee per byte.) Wie ja schrijft, vraag ik: "Hoeveel hextekens heeft één byte?"
Dit is een invoerveld: tikken werkt in het venster dat de klas ziet.
-->

---
clicks: 2
---

# Samen: zet 10110011, 90 en #3C7A00 om

Maak opdracht 2. Schrijf 2b en 2c ook op je wisbordje.

<div v-click>

**90 = 5 × 16 + 10 = 5A**

</div>

<div v-click>

**#3C7A00: groen is 7A = 122**

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 en 7 (0:33 tot 0:38). Werkblad opdracht 2.
2a (10110011 naar hex): ik doe het op het bord, de klas zegt het mee: 1011 is 11 is B, 0011 is 3. B3.
2b (90 naar hex, wij doen): in tweetallen, dan CONTROLE 6 op het wisbordje, daarna klik 1: 90 // 16 is 5, 90 % 16 is 10, en 10 is A. Dus 5A. Wie A5 schrijft, zet de tekens in de verkeerde volgorde. Wie 90 schrijft, heeft niets omgezet. Wie 5 10 schrijft, vergeet dat 10 één teken moet worden.
2c (jij doet): #3C7A00, hoeveel groen? Alleen. CONTROLE 7 op het wisbordje, daarna klik 2: de middelste twee tekens zijn 7A: 7 keer 16 is 112, plus 10 is 122. Wie 3C noemt, kijkt naar het rode deel. Wie 7 noemt, leest alleen het eerste teken van het paar.
Minder dan 80% goed bij controle 6 of 7: samen nog één voorbeeld op het bord (A0 naar decimaal, en het groene deel van #0C1F40) en het zelfstandig werken beperken tot opdracht 3a, 3b en 4.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 3 en 4a
- Vwo: 3d, 4c, 6a en 6c
- Eerst 2 minuten alleen, daarna met je buur

Thuis havo: 4b tot en met 4d, 5a en 5b. Thuis vwo: 3c, 4a, 4b, 4d, 5, 6b, 6d en 6e.

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 7, of 5 op de computer.

</div>

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Begin pas als controle 6 en 7 goed gingen.
Ik zeg de instructie hardop: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik) en klaar (opdracht 7, of 5 op de computer).
Wie bij controle 6 of 7 onder de 80% bleef, werkt eerst met mij aan opdracht 3a. Wie een controlevraag fout had, doet eerst de havo-route. Daarna loop ik rond en kijk ik eerst bij de leerlingen die bij de wisbordjes twijfelden. Ik vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
Opdracht 5 (Python) is huiswerk, en wat niet af is ook. Computer opstarten kost te veel van deze acht minuten.
-->

---

# Schrijf je antwoorden op een briefje

1. Zet 11010100 om naar hex.
2. Zet 2F om naar decimaal.
3. Hoeveel rood zit er in #FF8000?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: D4 (1101 is 13 is D, 0100 is 4); 47 (2 keer 16 is 32, plus 15); 255 (FF is 15 keer 16 plus 15). Doel 3 is vraag 3: de eerste twee tekens.
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan zet ik aan het begin van C4.3 eerst één hexgetal samen met de klas om naar decimaal.
-->

---
layout: end
---

# Hoe schrijf je een min-teken met bits?

Volgende les: negatieve getallen en kommagetallen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op C4.3. Tot nu toe waren alle getallen 0 of groter en hele getallen. Ik laat ze één minuut nadenken: "Wat zou je met de bits van 8 kaarten kunnen doen om -5 te maken?"
-->
