---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C4.4 Tekst: van ASCII tot Unicode"
info: Informatica havo/vwo, domein C Informatie, subdomein C4 Standaardrepresentaties.
layout: cover
transition: slide-left
---

# Elk teken is een nummer

Van ASCII tot Unicode

<!--
Les C4.4. Vorige les: negatieve getallen en kommagetallen (C4.3). Volgende les: beeld, pixels en kleur (C4.5).
Klaarleggen: wisbordjes en stiften, werkblad C4.4 (één per leerling, met de ASCII-tabel op de achterkant), exit-tickets.
Computers met Python (bijvoorbeeld Thonny) alleen voor opdracht 6, dat is huiswerk.
-->

---
clicks: 1
---

# Hoeveel verschillende codes passen in 5 bits?

Schrijf de letter op je wisbordje.

<Keuze :opties="['32', '25', '10', '5']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C4.1: n bits geven 2 tot de macht n codes. Iedereen schrijft, op mijn teken tegelijk omhoog. Daarna pas klikken: 2 ** 5 is 32.
Wie 25 kiest, rekent 5 keer 5. Wie 10 kiest, rekent 5 keer 2. Wie 5 kiest, telt de bits in plaats van de codes.
Vervolgvraag mondeling: "Aan het eind van vorige les vroeg ik: hoeveel bits heeft een letter minstens nodig?" Laat ze zeggen dat ze dat zo gaan uitzoeken.
Tweede vraag mondeling, uit D1.15: "Wat geeft len(\"Zoë\")?" (3). Ik heb dat straks nodig op slide 15.
-->

---

# Hoeveel bits heb je nodig voor een toetsenbord?

- Elk teken krijgt een eigen code
- Alle codes zijn even lang
- Schat: hoeveel tekens zijn dat?

<Timer :minuten="4" />

<!--
ONTDEKKEN (0:03 tot 0:07). Werkblad opdracht 1, in tweetallen, op papier. Ze schrijven op welke soorten tekens je nodig hebt voor een Nederlandse tekst, schatten hoeveel het er per soort zijn en kiezen dan het aantal bits.
Ik loop rond en luister naar: "hoofdletters en kleine letters zijn aparte tekens", "cijfers", "leestekens", "Enter en spatie". Ik zeg nog niets over ASCII.
Vragen die helpen: "Is een A hetzelfde teken als een a?", "Hoe zet je een nieuwe regel in een bestand?", "Hoeveel bits is genoeg: 5, 6, 7 of 8?"
Na vier minuten, ook als niet iedereen klaar is, naar de volgende slide. Laat een paar tweetallen hun gekozen aantal bits noemen, zonder te zeggen wie gelijk heeft.
-->

---
clicks: 5
---

# Waar wordt het vol?

<Tekenbalk />

<!--
ONTDEKKEN (0:07 tot 0:11). Ik bedien deze slide met klikken. Ik zeg waarop de klas let: het aantal tekens naast 32, 64 en 128. Een leerling verklaart na klik 5 waarom het er zeven zijn. Voor elke klik voorspelt de klas: "Past dit nog in 6 bits?" Duim omhoog of omlaag.
Klik 1: 26 kleine letters. 5 bits is genoeg (32 plekken). Klik 2: de hoofdletters erbij, 52: nu is 5 bits te weinig, 6 bits (64) is genoeg. Klik 3: cijfers erbij, 62: bijna vol.
Klik 4: spatie en leestekens (33), samen 95: past niet meer in 6 bits. Zeven bits dus. Klik 5: de stuurcodes (33), zoals Enter en Tab: samen precies 128. Het past tot op het laatste vakje.
Vraag: "Is dat toeval?" Nee, ze hebben het zo ontworpen. Ik zeg dit niet eerder dan na klik 5.
Wie 8 bits koos, had ook gelijk dat het past: maar 7 is genoeg, en elke bit kost geheugen en verkeer.
-->

---
layout: statement
build: words
---

# Dit heet <Marker>ASCII</Marker>

Zeven bits, 128 tekens

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking krijgt een naam: ASCII, American Standard Code for Information Interchange, uit de jaren zestig. Elk teken heeft een nummer van 0 tot en met 127.
De eerste 32 nummers (en nummer 127) zijn stuurcodes. Enter is er een, Tab ook. Dat komt zo terug.
Een byte heeft acht bits. De achtste bit bleef bij ASCII nul. Onthoud dat: er was dus nog ruimte.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Omzetten: tekst naar nummers, bits en hex
- Uitleggen: wat een code point is
- Uitrekenen: bytes in UTF-8 en waarom encoding

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Ze volgen bewust na het ontdekken: de leerlingen hebben ASCII dan zelf gevonden.
Waarom dit ertoe doet: elke tekst op een computer is een rij nummers, en als schrijver en lezer het niet eens zijn over de afspraak, krijg je rommel op je scherm. Je hebt dat in D1.18 bijna meegemaakt: daarom stond er encoding="utf-8".
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij de controlemomenten en het exit-ticket op terug.
Doel 1 controleren we op slide 9 en 18, doel 2 op slide 13 en in het exit-ticket, doel 3 op slide 16, 18 en in het exit-ticket.
-->

---
clicks: 5
---

<script setup>
const rijen = [
  { code: 'ord("A")', uit: '65', bij: 'het nummer van A' },
  { code: 'ord("B")', uit: '66', bij: 'volgende letter, volgend nummer' },
  { code: 'ord("a")', uit: '97', bij: 'kleine letters beginnen bij 97' },
  { code: 'chr(100)', uit: "'d'", bij: 'chr geeft het teken bij een nummer' },
  { code: 'ord("5")', uit: '53', bij: 'het teken 5 is niet het getal 5' },
]
</script>

# Python kent de tabel: ord en chr

<Voorspel :rijen="rijen" :breed="200" />

<!--
UITLEG stap 1 (0:13 tot 0:15). Eén nieuw idee: elk teken heeft een nummer, en Python laat het zien. ord geeft het nummer van een teken, chr geeft het teken bij een nummer. Eerst voorspellen, dan klikken.
Rij 1: "A is 65", dat staat op de achterkant van het werkblad. Rij 2: "Wat denk je dat B is?" Rij 3: de kleine letters beginnen bij 97, het verschil met de hoofdletter is 32. Rij 4: chr is het omgekeerde: 100 is de d (97 is a, dus 100 is de vierde letter).
Rij 5 is de verrassing: ord("5") is 53. Het teken 5 is een plaatje van een vijf met een nummer, geen getal om mee te rekenen. Vergelijk met D1.3: "5" tussen aanhalingstekens is tekst.
Bewust niet: alle nummers uit je hoofd leren. Je kent drie ankers (spatie 32, A is 65, a is 97) en telt vanaf daar.
-->

---
clicks: 4
---

# Zet Hoi om in bytes

<Tekstbytes tekst="Hoi" />

<!--
VOORDOEN (0:15 tot 0:18). Hardop denken, één klik per teken. Ik zeg elke keer dezelfde drie vragen: "Welk nummer? Welke bits? Welke hex?"
Klik 1: "H. De hoofdletters beginnen bij A is 65. H is de achtste letter, dus 65 plus 7 is 72. In bits: 64 plus 8, dat is 01001000. In hex: 0100 is 4, 1000 is 8, dus 48."
Klik 2: "o. De kleine letters beginnen bij 97. De o is de vijftiende letter, dus 97 plus 14 is 111. Bits: 01101111. Hex: 6 en F."
Klik 3: "i. De negende letter: 97 plus 8 is 105. Bits 01101001, hex 69."
Klik 4: "Drie tekens, drie bytes: 48 6F 69. Zo staat Hoi in een bestand. Elk ASCII-teken is precies één byte."
Vanaf klik 3 zegt de klas de drie vragen mee. Ik controleer elk nummer met ord in Python als er tijd is.
-->

---
clicks: 1
---

# Welk nummer heeft de C in de ASCII-tabel?

De A is 65. Schrijf de letter op je wisbordje.

<Keuze :opties="['3', '43', '67', '99']" :goed="2" />

<!--
CONTROLE 1 (0:18 tot 0:20). Doel 1. Wisbordjes, tegelijk omhoog. Daarna klikken: A is 65, B is 66, C is 67.
Wie 3 kiest, geeft de plek in het alfabet. Wie 43 kiest, kijkt niet naar de vraag: dat is een leesteken. Wie 99 kiest, rekent vanaf de kleine a (97): de kleine c is 99.
Minder dan 80% goed: terug naar slide 7 en nog twee letters op het bord (E is 69, Z is 90), de klas telt vanaf 65.
-->

---
clicks: 3
---

# Dezelfde byte, drie tabellen, drie letters

<Codetabellen />

<!--
UITLEG stap 2 (0:20 tot 0:23). Eén nieuw idee: ASCII is te klein, en zonder afspraak weet je niet welk teken bij een byte hoort.
Eerst het probleem: "ASCII heeft geen é, ë, ç, en geen €. Wat hebben ze gedaan?" Een byte heeft acht bits: 128 nummers extra. Elk land vulde die tweede helft op zijn eigen manier.
Voorspel: "Wat staat er bij byte E9 in een westerse tabel?" Ik zeg waarop de klas let: dezelfde byte in drie tabellen. Een leerling verklaart daarna waarom je zonder afspraak rommel krijgt. Klik 1: é. Klik 2: in een Cyrillische tabel (ISO 8859-5) is dezelfde byte щ. Klik 3: in een Griekse tabel (ISO 8859-7) is het ι.
Een tekst met é uit Nederland, geopend op een computer in Rusland, werd dus een tekst met щ. Zonder afspraak weet je niet welke tabel bedoeld is. Niemand kon één bestand met Nederlands, Grieks en Russisch maken.
Bewust niet: de namen van alle codetabellen. Voor Windows bestond er voor Russisch weer een andere (E9 is daar й). Het gaat om het idee.
-->

---
layout: statement
build: words
---

# Eén lijst voor <Marker>alle</Marker> tekens

Dat is Unicode

<!--
UITLEG stap 2 (0:23 tot 0:24). Unicode is een lijst waarin elk teken van elke taal één nummer heeft: Nederlands, Grieks, Russisch, Chinees, wiskundetekens, emoji. Meer dan 150.000 tekens, en de lijst groeit nog.
Er is geen tweede tabel meer nodig. De eerste 128 nummers zijn gelijk aan ASCII: de A is 65, ook in Unicode. Oude ASCII-bestanden blijven dus kloppen.
-->

---
clicks: 5
---

<script setup>
const rijen = [
  { code: 'ord("A")', uit: '65', bij: 'U+0041, net als ASCII' },
  { code: 'ord("é")', uit: '233', bij: 'U+00E9' },
  { code: 'ord("€")', uit: '8364', bij: 'U+20AC' },
  { code: 'ord("😀")', uit: '128512', bij: 'U+1F600' },
  { code: 'chr(26085)', uit: "'日'", bij: 'een teken uit het Chinees' },
]
</script>

# Het nummer van een teken heet code point

<Voorspel :rijen="rijen" :breed="230" />

<!--
UITLEG stap 2 (0:24 tot 0:25). Het nummer van een teken in Unicode heet code point. Python geeft het met ord, ook voor tekens buiten ASCII.
Eerst voorspellen: "Is het nummer van é groter of kleiner dan 128?" Groter, dus het past niet in 7 bits. Dan klikken.
In de laatste kolom staat hoe je een code point in Unicode opschrijft: U+ en dan het nummer in hex (C4.2). U+20AC is 20AC in hex, en dat is 8364. De 😀 heeft een nummer van meer dan 100.000: er zijn dus veel meer dan 65.536 tekens.
Vraag: "Is het code point van é ook een byte?" Daar komen we zo op terug: een nummer is nog geen byte.
-->

---
clicks: 1
---

# Wat is een code point?

<Keuze :opties="['Een byte in een bestand', 'Het nummer van één teken in Unicode', 'Een soort lettertype', 'Het aantal bits van een teken']" :goed="1" />

<!--
CONTROLE 2 (0:25 tot 0:26). Doel 2. Wisbordjes, tegelijk omhoog. Daarna klikken: het nummer van één teken in Unicode.
Wie A kiest, haalt het nummer door elkaar met de bytes in een bestand: dat is precies het volgende idee. Wie C kiest, denkt aan het uiterlijk van het teken: een lettertype tekent een teken, het nummer is hetzelfde. Wie D kiest, haalt het nummer door elkaar met de lengte.
Minder dan 80% goed: terug naar slide 12, rij 2 en 3, en de klas zegt "het nummer van é is 233" hardop.
-->

---
clicks: 4
---

# UTF-8 maakt van een nummer 1 tot 4 bytes

<Utf8Bytes />

<!--
UITLEG stap 3 (0:26 tot 0:29). Eén nieuw idee: een code point moet nog in bytes. Dat doet een encoding, en de bekendste heet UTF-8. Voorspel eerst: "Hoeveel bytes heeft de é?" Ik zeg waarop de klas let: de beginbits. Een leerling verklaart waarom een vervolgbyte met 10 begint.
Klik 1: A. ASCII-tekens zijn één byte, met een 0 vooraan. Het zijn precies dezelfde bits als in ASCII.
Klik 2: é. Twee bytes. De eerste begint met 110 (dat zegt: dit is een teken van twee bytes), de tweede met 10 (dat zegt: ik ben een vervolgbyte). De overige bits zijn het nummer.
Klik 3: €. Drie bytes: 1110, daarna twee keer 10.
Klik 4: 😀. Vier bytes: 11110, daarna drie keer 10.
Wijs op de kleur: dat zijn de vaste beginbits die UTF-8 erbij zet. Waarom lengtes verschillen: veelgebruikte tekens (ASCII) kosten één byte, zeldzame vier. Engelse tekst is dus even groot als in ASCII.
Bewust niet: hoe je de bits van het nummer in de lege plekken zet (vwo, opdracht 5). Havo telt alleen bytes.
-->

---
clicks: 5
---

<script setup>
const code = `tekst = "Zoë"
opslag = tekst.encode("utf-8")
print(len(tekst))
print(len(opslag))
print(opslag)`
const stappen = [
  { regel: 1, vars: { tekst: '"Zoë"' }, zeg: 'Een tekst van drie tekens.' },
  { regel: 2, vars: { opslag: "b'Zo\\xc3\\xab'" }, zeg: 'encode maakt er bytes van, met de afspraak UTF-8.' },
  { regel: 3, uit: '3', zeg: 'len van de tekst telt tekens: drie.' },
  { regel: 4, uit: '4', zeg: 'len van de bytes telt bytes: vier. De ë is er twee.' },
  { regel: 5, uit: "b'Zo\\xc3\\xab'", zeg: 'De bytes zelf: Z en o als letters, de ë als C3 en AB.' },
]
</script>

# Tekens tellen is niet bytes tellen

<CodeSpoor :code="code" :stappen="stappen" />

<!--
UITLEG stap 3 (0:29 tot 0:30). Eén klik per regel. Eerst voorspellen voor regel 3 en 4: "Hoeveel tekens heeft Zoë? En hoeveel bytes?" Wisbordjes mogen, maar het is een voorspelling, nog geen controle. Ik loop de regels na en zeg de waarden hardop. Een leerling verklaart waarom de twee getallen verschillen.
Klik 1 en 2: encode("utf-8") maakt van de tekst een rij bytes. Klik 3: len van de tekst telt tekens, zoals bij D1.15: drie. Klik 4: len van de bytes telt bytes: vier, want de ë heeft er twee. Klik 5: de bytes zelf. Z en o zie je als letters, de ë staat als \xc3\xab: twee bytes in hex.
De b voor de aanhalingstekens betekent: dit is een rij bytes, geen tekst. Voor een bestand maakt dat verschil: een schijf rekent in bytes.
-->

---
clicks: 1
---

# Hoeveel bytes is "Renée" in UTF-8?

<Keuze :opties="['5', '7', '10', '6']" :goed="3" />

<!--
CONTROLE 3 (0:30 tot 0:31). Doel 3. Wisbordjes, tegelijk omhoog. Daarna klikken: R, e, n en e zijn één byte, de é zijn er twee: 4 + 2 is 6.
Wie 5 kiest, telt tekens in plaats van bytes. Wie 7 kiest, geeft de é of drie bytes of telt de é dubbel. Wie 10 kiest, telt alle tekens als twee bytes.
Minder dan 80% goed: terug naar slide 14, klik 2, en laat de klas Renée tekenen als vijf blokjes waarvan er één dubbel is.
-->

---
clicks: 3
---

# Waarom stond er encoding="utf-8" in D1.18?

<VerkeerdLezen />

<!--
UITLEG toepassing (0:31 tot 0:34). Geen nieuw idee, een verklaring voor iets wat ze al deden. Een bestand bevat alleen bytes, geen letters. De schrijver kiest een encoding, de lezer moet dezelfde kiezen.
In het bestand staat gasten.txt met de gast Zoë: 5A 6F C3 AB. Voorspel eerst: "Wat leest een lezer met een andere afspraak?" Ik zeg waarop de klas let: de bytes blijven gelijk. Een leerling verklaart waarom ZoÃ« verschijnt.
Klik 1: dezelfde afspraak (UTF-8): Zoë. Klik 2: een westerse tabel (Latin-1) leest C3 en AB als twee losse tekens: Ã en «. Dat geeft ZoÃ«. Klik 3: ASCII kent geen byte boven 127: UnicodeDecodeError.
Daarom zet je in open altijd encoding="utf-8" erbij: dan is de afspraak niet afhankelijk van de computer. Tot en met Python 3.14 kiest Python zonder dit argument op Windows de systeemcodering (zoals cp1252); vanaf Python 3.15 is UTF-8 standaard. Bron: PEP 686 — Make UTF-8 mode default (peps.python.org).
-->

---
clicks: 1
---

# Samen: opdracht 2 op je werkblad

- a. Dag: nummers en hex
- b. 72 101 121: welke tekst?
- c. Hoeveel bytes is "5 €"?

<div v-click>

**"5 €" is 1 + 1 + 3 = 5 bytes**

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:34 tot 0:38). Werkblad opdracht 2.
2a (Dag naar nummers en hex): ik doe het op het bord, de klas zegt voor: D is 68, a is 97, g is 103. In hex 44 61 67. 2b (72 101 121): in tweetallen: H, e, y. 2c (hoeveel bytes is "5 €" in UTF-8): alleen, wisbordje omhoog. Dan klikken: 5, 1 en spatie 1 en de € 3.
Wie 3 schrijft, telt tekens. Wie 4 schrijft, geeft de € twee bytes of vergeet de spatie. Wie 6 schrijft, telt de spatie dubbel of de € als vier bytes.
Minder dan 80% goed: nog één voorbeeld op het bord ("10 €" is 1 + 1 + 1 + 3 = 6) en het zelfstandig werken beperken tot opdracht 3a, 3b en 4a.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 3 en 4a, 4b
- Vwo: opdracht 3a, 3b, 3d, 4a, 4b
- Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Vwo begint aan 5a, havo aan 7. Ik kijk mee.

</div>

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Alleen starten als controle 4 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (vwo 5a, havo 7).
Wie bij controle 4 onder de balk bleef, werkt eerst met mij aan opdracht 3a. Daarna loop ik rond en kijk ik eerst bij de leerlingen die bij de wisbordjes twijfelden. Ik vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
Opdracht 6 (Python) is huiswerk. Computer opstarten kost te veel van deze acht minuten.
-->

---

# Laat zien wat je meeneemt

1. A is 65. Welk nummer heeft de E?
2. Wat is een code point?
3. Hoeveel bytes is "Zoë!" in UTF-8?
4. Waarom `encoding="utf-8"` bij open?
5. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 69 (A B C D E, dus 65 plus 4); het nummer van één teken in Unicode (ook goed: het nummer waaronder het teken in de Unicode-lijst staat); 5 (Z, o en ! zijn één byte, ë twee); zodat schrijver en lezer dezelfde afspraak gebruiken en letters als é en ë goed blijven.
Vraag 1 is doel 1, vraag 2 doel 2, vraag 3 en 4 doel 3. Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 3, dan zet ik aan het begin van C4.5 eerst één voorbeeld op het bord waarin tekens en bytes naast elkaar staan.
-->

---
layout: end
---

# Een plaatje is ook maar een rij getallen

Volgende les: beeld, pixels en kleur

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op C4.5. Tekst werd nummers. Hoe zou je een plaatje in nummers zetten? Ik laat ze één minuut nadenken: "Hoeveel bits kost één stipje op je scherm?"
-->
