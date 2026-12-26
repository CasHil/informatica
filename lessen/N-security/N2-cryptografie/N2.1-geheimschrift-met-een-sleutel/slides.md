---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "N2.1 Versleutelen met één sleutel"
info: Informatica havo/vwo, keuzethema N Security, subdomein N2 Maatregelen.
layout: cover
---

# Versleutelen met één sleutel

Miljoenen jaren proberen. Dan is het toch veilig?

<!--
Les N2.1. Vorige les: N1.5 (een risicoanalyse maken). Volgende les: N2.2 (versleutelen met twee sleutels).
Ik leg klaar: wisbordjes en stiften, werkblad N2.1 (één per leerling), een briefje per leerling voor het exit-ticket.
Het werkblad deel ik uit op slide 5, na de eerste minuut.
-->

---
clicks: 1
---

# Waarom is Caesar met 25 sleutels niet veilig?

<Keuze :opties="['Iedereen kent de methode', 'Een computer probeert alle 25 sleutels meteen', 'De sleutel is te moeilijk te onthouden', 'Je kunt de letters niet terugvinden']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1. Ophalen uit E2.2: een Caesar-code heeft maar 25 sleutels, die een computer in een fractie van een seconde allemaal probeert.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Wie A kiest, noemt iets wat waar is maar niet de reden: de methode is nooit geheim (E2.2, slide 6).
Wie C kiest, verwart veilig met makkelijk te onthouden.
Tweede ophaalvraag, mondeling, uit D1.4 (een eerdere unit): "Wat is 27 % 26?" (1). Ik kies de leerling met een naamstokje en wacht minstens drie seconden. Dat heb ik straks nodig als een letter na Z weer bij A begint.
Overgang: "Dan moeten we meer sleutels hebben. Hoeveel kunnen we er krijgen?"
-->

---
clicks: 4
---

# Dit doen we de komende lessen

<Stagger :at="1">

- Vandaag: hoe veilig is een geheimschrift?
- Dan: twee sleutels en bewijzen wie je bent
- Daarna: beleid en back-ups
- Aan het eind: je eigen advies

</Stagger>

<!--
OVERZICHT (binnen de drie minuten van de opener, een halve minuut). Voorstructurering: wat de unit oplevert en hoe de lessen samenhangen.
"Dit hele thema gaat over één vraag: hoe houd je gegevens veilig? Vandaag: hoe veilig een geheimschrift echt is. Dan: hoe twee mensen een geheim delen zonder elkaar te kennen, en hoe je bewijst wie je bent. Daarna: wat een organisatie erbij regelt. Aan het eind schrijf je zelf een advies."
Eén klik per punt. Daarna meteen door naar het gehusselde alfabet.
-->

---
clicks: 2
---

# Hussel het alfabet. Is dat veilig?

```
A B C D E F G H I J K L M N O P Q R S T U V W X Y Z
X Y L K W B F Z T N J R Q A H V G M U O P D I C S E
```

Schrijf een gok op: hoeveel sleutels zijn dat?

<div class="vs-ruim"><Voorspel :breed="330" :rijen="[
  { code: 'Aantal sleutels', uit: '4 · 10^26', bij: '26 × 25 × 24 × … × 1' },
  { code: 'Alles proberen', uit: '13 miljoen jaar', bij: 'bij een biljoen per seconde' },
]" /></div>

<style>
.vs-ruim :deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 270px 1fr; }
.vs-ruim :deep(.vs-uit b) { font-size: 26px; }
</style>

<!--
ONTDEKKEN (0:03 tot 0:06). Elke letter krijgt een andere letter, en de sleutel is deze hele regel. Voorbeeld: GEEN wordt FWWA.
Eerst laat ik de klas voorspellen: "Hoeveel sleutels zijn dat? Schrijf een gok op." Dan klik ik. Rij 1: 26 keer 25 keer 24 enzovoort (26 faculteit), ongeveer 4 · 10^26.
Rij 2: 4 · 10^26 gedeeld door 10^12 per seconde is 4 · 10^14 seconden, dat is ongeveer 13 miljoen jaar. Dit is het getal uit E2.2 (1 biljoen per seconde).
De klas let op het getal; een leerling verklaart waarom het zo groot is (26 keer 25 keer 24 enzovoort).
Ik vraag aan de klas: "Is dit veilig?" Ik laat ze ja zeggen. Ik zeg nog niet dat het niet zo is.
-->

---

# Kraak dit briefje zonder de sleutel

<div style="font-family: var(--f-mono); font-size: 22px; line-height: 1.5; font-weight: 700; margin-top: 12px">IW ETNA QHMFWA HQ ZXRB AWFWA YTN KW BTWOUWAUOXRRTAF KXA FXXA IW UXQWA AXXM ZWO QPUWPQ AWWQ NW VXUNW QWW WA DWMOWR ZWO ATWO XXA KW XAKWMWA</div>

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Hint: tel hoe vaak elke letter voorkomt, met opdracht 1.

</div>

<Timer :minuten="4" />

<!--
ONTDEKKEN (0:06 tot 0:10). In tweetallen, werkblad opdracht 1 (daar staat het hele briefje, met een tabel om de letters te tellen).
Werk met je buur. Eerst één minuut zonder hint en zonder werkblad. Dan deel ik het werkblad uit en klik ik voor de hint. Wie een letter vindt, zegt hem niet hardop maar schrijft hem op het briefje.
Ik loop rond. De meesten komen bij W = E (de letter die 25 keer voorkomt). Ik vraag: "Waarom denk je dat?"
Ik verklap niet dat het een Nederlandse tekst over een afspraak is. Na 4 minuten stop ik, ook als ze niet klaar zijn.
-->

---
clicks: 7
---

# Tel de letters, dan kraak je het stap voor stap

<Kraken />

<!--
ONTDEKKEN (0:10 tot 0:13). Elke klik is één denkstap; de klas zegt eerst wat de volgende letter is. Eerst laat ik de klas voorspellen, dan klik ik.
Klik 1: telling. Klik 2: W is de vaakste letter, dus E. Klik 3: A wordt N. Klik 4: XX is AA (NAAR, GAAN). Klik 5: ZWO staat twee keer, E in het midden: HET. Klik 6: KW en KXA: DE en DAN. Klik 7: de rest.
Het hele briefje: WE ZIJN MORGEN OM HALF NEGEN BIJ DE FIETSENSTALLING DAN GAAN WE SAMEN NAAR HET MUSEUM NEEM JE PASJE MEE EN VERTEL HET NIET AAN DE ANDEREN.
De klas let op welke letter de telling verraadt; een leerling verklaart waarom W een E is.
Ik benadruk dat we niets slims deden: 4 · 10^26 sleutels, en we hebben er geen één geprobeerd.
Ik vraag: "Wat heb ik gebruikt als sleutel?" Niets. Alleen een telling.
-->

---
layout: statement
build: words
---

# Een vaste vervanging verraadt het <Marker>patroon</Marker>
Elke letter wordt steeds dezelfde andere letter, dus de telling blijft zichtbaar.

<!--
UITLEG stap 1, de naam (0:13 tot 0:14). De ontdekking in één zin: elke letter wordt altijd dezelfde andere letter, dus de frequentie van de tekst blijft zichtbaar. Dit heet een vaste vervanging (vakterm: monoalfabetische substitutie; leerlingen hoeven alleen "vaste vervanging" te kunnen zeggen).
Caesar is ook een vaste vervanging, met maar 25 sleutels. Het husselalfabet is er een met heel veel sleutels. Beide kraak je met tellen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen waarom veel sleutels niet genoeg zijn
- Versleutelen en ontsleutelen met een sleutelwoord
- Beoordelen of je nog een patroon ziet

</Stagger>

<!--
DOELEN (0:14 tot 0:15). Deze komen na de ontdekking: de klas heeft het patroon zelf gevonden.
Waarom dit ertoe doet: wie versleuteling kiest of beoordeelt, moet weten dat het aantal sleutels maar de helft van het verhaal is. De andere helft is het patroon. Dit is ook de reden dat je nooit zelf een geheimschrift bedenkt.
Per doel staat het werkwoord en het criterium op de slide.
Doel 1 controleer ik op slide 10, doel 2 op slide 13 en 16, doel 3 op slide 15 en in het exit-ticket.
-->

---
clicks: 1
---

# Husselen verplaatst de balken, niet de hoogtes

<Balken :fases="['plain', 'hussel']" />

<!--
UITLEG stap 1 (0:15 tot 0:17). Eén nieuw idee: het patroon blijft. Eerst laat ik de klas voorspellen bij klik 0: "Ik hussel het alfabet. Wat gebeurt er met deze balken? Stap voor stap: blijven de hoogtes gelijk, of niet?"
De klas let op de hoogtes van de balken; een leerling verklaart wat er met de hoogtes gebeurt.
Klik 1: dezelfde hoogtes, andere letters. De hoogste balk (E, 90 van 417 letters) staat nu bij W. Wie de balken ziet, weet de volgorde van de letters.
Dit is een kopie van de telling op slide 6, maar nu met 417 letters.
-->

---
clicks: 1
---

# Waarom kraak je een vaste vervanging toch?

<Keuze :opties="['Een computer probeert alle sleutels toch', 'Het alfabet is te kort', 'De balken blijven even hoog, dus tellen verraadt de letters', 'Niemand kent het alfabet']" :goed="2" />

<!--
CONTROLE 2 (0:17 tot 0:18). Doel 1. De bordjes gaan tegelijk omhoog.
Goed: C. Wie A kiest, denkt nog steeds aan alles proberen; 4 · 10^26 sleutels is daar te veel voor, we hebben er geen één geprobeerd.
Wie B kiest, denkt dat het aan het alfabet ligt: het alfabet is lang genoeg.
Wie D kiest, verwart "kennen" met "verklappen": de balken verraden het zonder dat iemand iets weet.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 9, klik 0 en 1. Ik vraag: "Welke balk staat bij E, en welke bij W?"
-->

---
clicks: 6
---

# Met sleutelwoord BED schuift niet elke letter gelijk

<SleutelwoordSpoor />

<!--
VOORDOEN, hardop denken (0:18 tot 0:23). Eerst laat ik de klas voorspellen bij klik 0: "Hoe kan ik E elke keer een andere letter geven?" Ik geef de klas dertig seconden en haal twee antwoorden op (bijvoorbeeld: elke letter een andere sleutel).
Eén nieuw idee: het sleutelwoord. Niet één getal maar een rij getallen die zich herhaalt. B is 1, E is 4, D is 3 (A is 0).
Klik 1: "Het sleutelwoord is BED. Dat zijn drie getallen: 1, 4 en 3. Ik zet het onder mijn tekst en herhaal het."
Klik 2: "G, schuif 1: H."
Klik 3: "E, schuif 4: E, F, G, H, I. Dat is I."
Klik 4: "De volgende E, schuif 3: F, G, H. Dat is H. Dezelfde letter, andere uitkomst."
Klik 5: "N, schuif 1 want het sleutelwoord begint opnieuw: O."
Klik 6: "GEEN wordt HIHO. De twee E's werden I en H. Als ik nu tel, vind ik geen E meer."
De klas let op de twee E's; een leerling verklaart waarom ze een andere uitkomst krijgen.
CONTROLE 2b, doel 1, mondeling op het wisbordje: "BED versleutelt de twee E's van GEEN verschillend. Is dat een vaste vervanging? Ja of nee." Goed: nee. Bij een vaste vervanging wordt elke letter altijd dezelfde andere letter. Wie ja zegt, ziet geen verschil: ik wijs op slide 9 de hoogtes aan.
Ontsleutelen is dezelfde schuif terug: min in plaats van plus (komt op slide 16).
-->

---
clicks: 1
---

# Met een sleutelwoord worden de balken veel vlakker

<Balken :fases="['hussel', 'sleutelwoord']" />

<!--
UITLEG stap 2 (0:23 tot 0:25). Eerst laat ik de klas voorspellen bij klik 0: "Wat gebeurt er met de hoogste balk als elke E een andere letter wordt?" Dan klik ik. De klas let op de hoogste balk; een leerling verklaart waarom die zo veel lager is.
Dezelfde 417 letters, nu met het sleutelwoord HERFST (6 letters). De hoogste balk is nu 32 in plaats van 90.
Ik zeg eerlijk dat een sleutelwoord van 6 letters niet veilig is tegen een kraker die weet dat het zo werkt. Elke 6e letter gebruikt dezelfde schuif; dat is dus zes Caesar-codes door elkaar. Dat kraken kost meer werk, maar het kan. Dit hoort bij vwo (opdracht 5c en 5d). Hier gaat het om het idee: laat de uitkomst van de plek afhangen.
-->

---
clicks: 1
---

# Sleutelwoord BED. Wat wordt KOM?

<Keuze :opties="['LPN', 'JKJ', 'NSN', 'LSP']" :goed="3" />

<!--
CONTROLE 3 (0:25 tot 0:26). Doel 2, versleutelen. K+1 is L, O+4 is S, M+3 is P: LSP.
Wie A kiest, schuift alles met 1: de leerling gebruikt maar één letter van het sleutelwoord.
Wie B kiest, schuift terug (ontsleutelen).
Wie C kiest, zet het sleutelwoord in de verkeerde volgorde (DEB).
CONTROLE 3b, doel 2, mondeling op het wisbordje: "Is Caesar met sleutel 3 een sleutelwoord? Ja of nee." Goed: nee, dat is één schuif voor alles. Een sleutelwoord geeft per letter een andere schuif en herhaalt zich.
Heeft minder dan 80% het goed, dan zet ik nog een woord op het bord en zet ik de drie rijen opnieuw naast elkaar (tekst, sleutel, uitkomst).
-->

---
clicks: 2
---

# Een vaste vervanging verraadt ook de vorm van een plaatje

<BeeldCijfer />

<!--
UITLEG stap 3 (0:26 tot 0:29). Eén nieuw idee: hetzelfde patroon in een plaatje. Eerst laat ik de klas voorspellen bij klik 0: "Ik vervang elke kleur door steeds dezelfde andere kleur. Wat zie je?"
Klik 1: het huis is nog te zien, alleen de kleuren zijn anders. Ik vraag: "Welk idee van net is dit?" (vaste vervanging, patroon blijft).
Klik 2: elke kleur schuift met een getal dat per plek anders is. Het huis is weg. Ik vraag: "Welk idee is dit?" (sleutelwoord, de uitkomst hangt van de plek af).
Ik leg het verband met de balken van slide 9 en 12. Bij letters en bij kleuren laat een vaste vervanging hetzelfde patroon zien, alleen in een andere weergave.
De klas let op de vorm; een leerling verklaart welk idee van net het plaatje laat zien.
Moderne versleuteling doet dit ook. AES (E2.2) werkt op blokken bits, en in een goede modus hangt de uitkomst ook af van de plek en van een eenmalige startwaarde. Eén modus (ECB) doet het niet; daarmee zie je in een versleutelde foto nog de vorm. Daarom gebruik je geteste versleuteling in software en bedenk je nooit zelf een geheimschrift.
-->

---
clicks: 1
---

# Elke kleur wordt steeds dezelfde andere kleur. Veilig?

<Keuze :opties="['Nee, de vorm is nog te zien', 'Ja, de kleuren zijn anders', 'Ja, er zijn veel kleuren', 'Nee, de sleutel is te kort']" :goed="0" />

<!--
CONTROLE 4 (0:29 tot 0:30). Doel 3. De bordjes gaan tegelijk omhoog.
Goed: A. Wie B of C kiest, kijkt naar het aantal kleuren of naar de kleuren zelf, niet naar het patroon.
Wie D kiest, haalt het aantal sleutels erbij: het kan ook zonder sleutel te kennen.
CONTROLE 4b, doel 1 en 3, mondeling op het wisbordje: "De sleutel is HERFST. Wat bedoelen we met het patroon: A het woord HERFST zelf, of B wat de versleutelde tekst nog verraadt over hoe vaak een letter voorkomt?" Goed: B. Wie A zegt, houdt het patroon voor de sleutel: ik ga terug naar slide 9.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 14, klik 1. Ik vraag: "Wat zie je nog?"
-->

---
clicks: 2
---

# Ontsleutelen is terug schuiven

Ik doe: OIHN. Wij doen: TEP. Sleutelwoord BED.

<div v-click="1" class="les-bijschrift" style="font-size: 28px; color: var(--c-ink); font-weight: 700">

Jij doet: versleutel WAT met sleutelwoord BED.

</div>

<div v-click="2" class="les-bijschrift" style="font-size: 40px; color: var(--c-forest); font-weight: 900">

XEW

</div>

<!--
BEGELEIDE INOEFENING (0:30 tot 0:34), werkblad opdracht 2. CONTROLE 5.
Ik doe (1 min), voordat ik klik: "OIHN, sleutelwoord BED. Ontsleutelen is terug schuiven. O min 1 is N. I min 4 is E. H min 3 is E. N min 1 is M. NEEM." Ik schrijf onder elkaar: tekst, sleutel, uitkomst.
Wij doen (1 min): TEP. De klas zegt de letters hardop mee: T min 1 is S, E min 4 is A, P min 3 is M: SAM.
Klik 1, jij doet (2 min, CONTROLE 5): iedereen versleutelt WAT op het wisbordje met sleutelwoord BED. De bordjes gaan op mijn teken omhoog. Klik 2: XEW (W+1 is X, A+4 is E, T+3 is W).
Wie XBU schrijft, schuift alles met 1 en gebruikt dus maar één letter van het sleutelwoord. Wie VWQ schrijft, schuift terug in plaats van vooruit. Wie ZEU schrijft, zet het sleutelwoord in de verkeerde volgorde.
Heeft minder dan 80% het goed, dan doe ik nog één woord op het bord (BOOT, dat wordt CSRU), met de drie rijen tekst, sleutel en uitkomst.
Begin pas met zelfstandig werken als controle 5 goed ging.
-->

---

# Nu jij, op het werkblad

- Havo doet 2d (eerste 6 letters), 3 en 4a-4c.
- Vwo doet 2d (eerste 6 letters), 3, 5c en 5d.
- De eerste twee minuten werk je alleen.
- Vast? Hint, dan buur, dan ik.

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Thuis havo: rest van 2d, 4d-4f en 6.<br>Thuis vwo: rest van 2d, 4, 5a, 5b en 6. Klaar? 2e of 7.

</div>

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:45). Begin pas als controle 5 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (de hints onderaan het werkblad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 2e of 7).
Wie bij controle 5 fout had, werkt eerst met mij aan opdracht 2a en 2b. Daarna loop ik rond, begin ik bij de leerlingen die bij de wisbordjes twijfelden en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Opdracht 6 (Python) is huiswerk voor iedereen: computer nodig.
Havo: 1 min opstarten, 3 min opdracht 2, 4 min opdracht 3, 3 min opdracht 4. Vwo: 1 min opstarten, 2 min opdracht 2d, 4 min opdracht 3, 4 min opdracht 5c en 5d (5a, 5b en opdracht 4 zijn huiswerk).
-->

---

# Wat neem je mee uit deze les?

1. Waarom kraak je een vaste vervanging, zelfs met 10^30 sleutels?
2. Ontsleutel EEQ met sleutelwoord BED
3. Een klasgenoot zegt: "Mijn zelfbedachte geheimschrift is veilig." Wat antwoord je?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). De klas schrijft de antwoorden op een briefje met naam en levert het in bij de deur.
Antwoorden: 1. De letters houden hun frequentie: tellen verraadt ze (doel 1 en 3). 2. DAN (E min 1 is D, E min 4 is A, Q min 3 is N) (doel 2). 3. Aantal sleutels is niet genoeg, kijk of patronen lekken; en gebruik geteste versleuteling in plaats van een zelfbedachte methode (doel 3).
Na de les noteer ik per antwoord het percentage: vraag 1 goed … %, fout … %; vraag 2 DAN … %, anders … %; vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, dan begin ik de volgende les met vijf minuten ontsleutelen op het bord. Heeft minder dan 80% vraag 1 of 3 goed, dan begin ik met de vraag "Waarom helpt een vaste vervanging niet, ook niet met 10^30 sleutels?".
-->

---
layout: end
---

# Hoe krijgt de ander de sleutel?

Volgende les: twee sleutels

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op N2.2. Beide kanten hebben dezelfde sleutel nodig: met één sleutel moet je die eerst veilig bij de ander krijgen. Dat is het sleutelprobleem uit E2.2, en daar bouwen we in N2.2 op voort.
Ik stel een vraag zonder antwoord: "Als jullie de sleutel moeten mailen, wat zie je dan?"
-->
