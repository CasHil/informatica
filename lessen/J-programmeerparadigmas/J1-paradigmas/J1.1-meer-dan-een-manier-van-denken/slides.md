---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "J1.1 Programmeerparadigma's: verschillende manieren van programmeren"
info: Informatica havo/vwo, thema J Programmeerparadigma's, subdomein J1 Alternatief paradigma.
layout: cover
---

# Programmeerparadigma's

Kan één probleem op meer dan één manier?

<!--
Les J1.1, eerste les van thema J. Vorige les uit de kern: D1.14. Volgende les: J1.2 Functioneel.
Klaarleggen: wisbordjes en stiften, papier voor de robotopdracht, werkblad J1.1 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
cijfers = [7, 5, 8]
totaal = 0
for cijfer in cijfers:
    totaal = totaal + cijfer
print(totaal)
```

<Keuze :opties="['8', '15', '20', '0']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.14. Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Pas daarna klik ik.
Antwoord C, 20. Wie A kiest, overschrijft het totaal in plaats van op te tellen. Wie D kiest, denkt dat het vakje na de lus leeg is.
Vervolgvraag mondeling: "Hoe vaak krijgt totaal een nieuwe waarde?" Drie keer. Ik zet "het vakje verandert" op het bord.
Tweede ophaalvraag mondeling, uit B1.2: "Je zoekt een getal dat er niet in zit, in een lijst van 500 getallen. Hoeveel vergelijkingen doet lineair zoeken?" Vijfhonderd: je moet alles bekijken. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie iets anders zegt, denkt nog aan het beste geval.
-->

---

# Eén probleem, steeds een andere manier

- Vandaag: twee manieren van vragen
- Daarna functioneel: werken met functies
- Dan objectgeoriënteerd: werken met objecten
- Ten slotte logisch, en alles vergelijken

<!--
OVERZICHT (0:03 tot 0:04). Dit is de voorstructurering voor het hele thema: ik noem in één minuut wat de negen lessen opleveren.
Elke les gaat over een andere manier van denken over hetzelfde soort probleem. Vandaag is de eerste stap: het verschil tussen zelf de stappen bedenken en zeggen wat je wilt.
Ik leg nu nog niets uit. De namen komen in de les zelf.
-->

---
layout: statement
---

# Je bent de baas van een domme robot

Hij ziet één prijs tegelijk en kan één getal onthouden. Schrijf de stappen om de laagste prijs te vinden.

`14  9  21  6  17  11`

<!--
ONTDEKKEN (0:04 tot 0:07). Tweetallen, op papier, 3 minuten. Nog geen woorden als lus, hoe of wat.
Daarna wisselen tweetallen van papier. Het andere tweetal voert de stappen uit, op een nieuwe rij: 8 3 12 5 9 4 (antwoord 3).
Ik loop rond en kijk waar de robot vastloopt. Vaak een stap als "kijk of er een lagere is" zonder te zeggen waarmee je vergelijkt.
Ik zeg nog niets over imperatief of declaratief.
-->

---
layout: statement
---

# Nu heb je een slimme assistent

Je mag één zin zeggen. Schrijf hem op je wisbordje.

<!--
ONTDEKKEN (0:07 tot 0:09). Iedereen schrijft één zin, op mijn teken tegelijk omhoog.
Verwacht: "Geef de laagste prijs." Laat twee verschillende zinnen zien en vraag: "Hoeveel stappen moest jij nu bedenken?"
-->

---
clicks: 7
---

# Hetzelfde antwoord, twee manieren

<TweeManieren />

<!--
ONTDEKKEN (0:09 tot 0:11). Bedien deze slide in het venster dat de klas ziet.
Klik 1 tot en met 6: de robot loopt de prijzen af en het vakje links verandert. Ik laat de klas zeggen wat het vakje wordt, voordat ik klik.
Vóór klik 7 vraag ik: "Wat antwoordt de slimme assistent?" Klik 7: dezelfde 6.
De klas let op het vakje links: wanneer verandert het, en wie bedenkt de stappen? Een leerling verklaart waarom de assistent hetzelfde antwoord geeft zonder dat jij de stappen noemt.
-->

---
layout: statement
build: words
---

# Je zegt <Marker>hoe</Marker> of je zegt <Marker>wat</Marker>

<!--
ONTDEKKEN (0:11 tot 0:13). Een leerling zegt het verschil in eigen woorden. Dit is de ontdekking in één zin.
Ik gebruik nog geen vakterm. Die komen op slide 9 en 11.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen wat een paradigma is
- Bepalen of een regel hoe of wat zegt
- Eén opdracht op twee manieren oplossen

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen pas na het spel: ze hebben het verschil net zelf gevonden.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: wie meer manieren van denken kent, kiest gericht, en leest ook andermans programma's.
-->

---
clicks: 9
---

# Elke regel verandert een vakje

<script setup>
const codeI = `prijzen = [14, 9, 21, 6, 17, 11]
laagste = prijzen[0]
for prijs in prijzen:
    if prijs < laagste:
        laagste = prijs
print(laagste)`
const stappenI = [
  { regel: 1, rijen: { prijzen: [14, 9, 21, 6, 17, 11] }, zeg: 'Het vakje prijzen met de hele lijst.' },
  { regel: 2, vars: { laagste: 14 }, wijs: { prijzen: 0 }, zeg: 'Het eerste getal is mijn voorlopige laagste.' },
  { regel: 4, vars: { prijs: 14 }, wijs: { prijzen: 0 }, zeg: '14 lager dan 14? Nee. Niets verandert.' },
  { regel: 5, vars: { prijs: 9, laagste: 9 }, wijs: { prijzen: 1 }, zeg: '9 lager dan 14? Ja. Het vakje verandert.' },
  { regel: 4, vars: { prijs: 21 }, wijs: { prijzen: 2 }, zeg: '21 is niet lager.' },
  { regel: 5, vars: { prijs: 6, laagste: 6 }, wijs: { prijzen: 3 }, zeg: '6 is lager. Het vakje verandert.' },
  { regel: 4, vars: { prijs: 17 }, wijs: { prijzen: 4 }, zeg: '17 is niet lager.' },
  { regel: 4, vars: { prijs: 11 }, wijs: { prijzen: 5 }, zeg: '11 is niet lager.' },
  { regel: 6, uit: '6', zeg: 'Alle vakjes samen heten de toestand. Stappen die hem veranderen heten imperatief.' },
]
</script>

<LijstSpoor :code="codeI" :stappen="stappenI" />

<!--
UITLEG stap 1 en VOORDOEN (0:14 tot 0:19). Bij elke klik hoort één denkstap, en ik zeg deze zin:
1 "Eerst maakt Python het vakje prijzen met de hele lijst."
2 "De eerste prijs is voorlopig de laagste: laagste krijgt 14."
3 "prijs is 14. Lager dan 14? Nee. Er verandert niets."
4 "prijs is 9. Lager dan 14? Ja. laagste wordt 9."
5 "21 is niet lager. Het vakje blijft 9."
6 "6 is lager dan 9. laagste wordt 6."
7 "17 is niet lager. Het blijft 6."
8 "11 is niet lager. Het blijft 6."
9 "De lus is klaar. print laat zien wat er in het vakje staat: 6."
Weet de klas niet meer wat er in het vakje staat, dan klik ik terug en laat ik iemand het zeggen.
Na klik 9: "Alle vakjes samen, op één moment, zijn de toestand van het programma.
Een programma als reeks opdrachten die de toestand veranderen, heet imperatief."
Zet de woorden toestand en imperatief op het bord.
-->

---
clicks: 1
---

# Hoe vaak krijgt laagste in de lus een nieuwe waarde?

<Keuze :opties="['1', '2', '4', '6']" :goed="1" />

<!--
CONTROLE 1 (0:19 tot 0:20). Wisbordjes gaan tegelijk omhoog. Daarna klik ik. Antwoord B: 2 keer (14 naar 9, 9 naar 6).
D (6): telt elke ronde van de lus. C (4): telt de rondes met een vergelijking die iets deed. A (1): mist een verandering.
Heeft minder dan 80% het goed, laat dan slide 9 nog eens zien en let alleen op het vakje laagste.
-->

---
clicks: 1
---

# Je kunt ook zeggen wat je wilt

```python
prijzen = [14, 9, 21, 6, 17, 11]
laagste = min(prijzen)
```

<v-click>

Er loopt nog steeds een lus, maar jij schrijft hem niet. Dit heet declaratief.

</v-click>

<!--
UITLEG stap 2 (0:20 tot 0:23). Eerst laat ik de klas voorspellen: "Wat staat er in laagste?" (6). Daarna klik ik. De klas let op wat er met de lus gebeurt; een leerling verklaart waarom het antwoord dezelfde 6 is.
"Er zijn nog steeds stappen, alleen bedenk ik ze niet. Python kiest het hoe. Ik zeg wat ik wil."
Daarna noem ik declaratief: jij zegt wat, de taal bedenkt hoe.
-->

---
clicks: 1
---

# Welke regel zegt alleen wat je wilt?

<Keuze :opties="['<code>teller = 0</code>', '<code>for p in prijzen:</code>', '<code>i = i + 1</code>', '<code>rij = sorted(prijzen)</code>']" :goed="3" />

<!--
CONTROLE 2 (0:23 tot 0:24). Wisbordjes. Antwoord D: sorted(prijzen) zegt wat je wilt, niet hoe er gesorteerd wordt.
A en C veranderen een vakje: stappen. B is een stap van een lus.
Ik zeg vooraf in één zin wat sorted doet: de prijzen van klein naar groot. Python heeft het ingebouwd, net als min, max, sum en len.
Heeft minder dan 80% het goed, ga dan terug naar slide 11 en vraag: "Zie je een stap die jij moet bedenken?"
-->

---
clicks: 4
---

# Er zijn meer manieren van denken

Zo'n manier van denken heet een paradigma.

<Stagger :at="1">

- Imperatief: stappen die de toestand veranderen
- Functioneel: functies zetten waarden om
- Objectgeoriënteerd: gegevens en gedrag samen
- Logisch: feiten en regels

</Stagger>

<!--
UITLEG stap 3 (0:24 tot 0:27). Eén idee: paradigma is een manier van denken, geen programmeertaal. Python kan meerdere.
Ik noem alleen de namen en de zin per paradigma. Elk krijgt een eigen les. Imperatief en objectgeoriënteerd zeggen vooral hoe, functioneel en logisch meer wat.
Ik zeg erbij: de grens loopt geleidelijk, en boeken delen het niet allemaal hetzelfde in.
CONTROLE 3 (wisbordje): "Is Python een paradigma, ja of nee?" (Antwoord: nee, Python is een programmeertaal; een paradigma is een manier van denken, en Python kan er meer dan één.)
-->

---
clicks: 5
---

# Hoe of wat? Schrijf H of W

<Voorspel :breed="500" :rijen="[
  { code: 'for n in namen: print(n)', uit: 'H', bij: 'jij bepaalt de lus' },
  { code: 'rij = sorted(namen)', uit: 'W', bij: 'de taal sorteert' },
  { code: 'grootste = max(cijfers)', uit: 'W', bij: 'jij zegt alleen wat' },
  { code: 'teller = teller + 1', uit: 'H', bij: 'een vakje verandert' },
  { code: 'aantal = len(namen)', uit: 'W', bij: 'jij telt niet zelf' },
]" />

<!--
CONTROLE 4 en BEGELEIDE INOEFENING (0:27 tot 0:31). Eerst alle vijf op het wisbordje: vijf letters achter elkaar (H W W H W). Daarna per klik één antwoord.
Ik doe regel 1 voor: "Ik bepaal de stappen zelf, lus en print. Dus hoe." Regel 2 en 3 doen we samen op wisbordjes; ik help met een vraag ("Wie bedenkt de stappen?"), niet met het antwoord. Regel 4 en 5 doet iedereen alleen.
Wie bij regel 3 "H" schrijft, ziet de toekenning. Ik vraag: "Wie bedenkt hoe je het grootste vindt?" Dat zegt het antwoord.
Heeft minder dan 80% het goed, vraag dan per regel hardop: "Bepaal ik de stappen?"
-->

---
clicks: 1
---

# Zoek het grootste cijfer op twee manieren

```python
cijfers = [7, 5, 8]
```

Schrijf het op papier: met een lus en zonder.

<div v-click>

```python
grootste = cijfers[0]
for cijfer in cijfers:
    if cijfer > grootste:
        grootste = cijfer

grootste = max(cijfers)
```

</div>

<!--
CONTROLE 5 en BEGELEIDE INOEFENING (0:31 tot 0:35). Iedereen schrijft beide manieren op papier en houdt het omhoog. Dan klik ik.
Lus: uitkomst 8. max: 8. Wie grootste = 0 begint, klopt hier, maar de vaste aanpak uit D1.14 is het eerste element.
Heeft minder dan 80% het goed, doe dan de lus samen op het bord, zin voor zin uit slide 9.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 1, 2a, 2b
- Vwo: opdracht 1 en 2
- Eerst twee minuten zonder hulp
- Vast? Eerst je buur, dan ik

Klaar? Opdracht 5. Thuis havo: 2c, 2d, 3. Vwo: 3, 4.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 4 en 5 goed gingen.
Nu deel ik het werkblad uit. Niet eerder: het kader bovenaan verklapt de ontdekking.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; opdracht 3, 2c en 2d zijn voor havo huiswerk) en klaar (opdracht 5).
Opdracht 1 op papier (3 min). Opdracht 2 heeft een computer nodig, start-up telt mee.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Hoe weet je dat je lus klopt?".
-->

---

# Schrijf dit op een briefje, met naam

1. Wat is een paradigma? Eén zin.
2. Zegt <code>min(getallen)</code> hoe of wat? Leg uit.
3. Tel met code hoeveel getallen er in de lijst <code>getallen</code> staan: één keer met een lus en één keer zonder.
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 een manier van denken over programma's (geen taal). 2 wat, want de taal bedenkt hoe het kleinste gevonden wordt. 3 een teller in een for-lus, en len(getallen).
Na de les sorteer ik de briefjes op vraag 1 en noteer ik per antwoord het percentage.
-->

---
layout: end
---

# Wat als niets mag veranderen?

Volgende les: functioneel

<!--
AFSLUITING (0:49). Vooruitblik op J1.2: een paradigma waarin een functie nooit iets verandert. Wat leveren we dan in?
-->
