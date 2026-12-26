---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.17 Een lijst van dictionaries"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Een lijst van dictionaries

Hoe past een bak vol kaarten in een programma?

<!--
VOORAF. Les D1.17. Vorige les: dictionaries (D1.16). Volgende les: bestanden lezen en schrijven (D1.18).
Zet nummers.py en leerlingen.py klaar waar leerlingen hun werk ophalen.
Deel het werkblad bij slide 3 uit. Laat de klas het pas na slide 5 omdraaien: op bladzijde 2 staat het antwoord op 1d.
Klaarleggen: wisbordjes en stiften, werkblad D1.17 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
Bij veel fouten op vraag 1 van het exit-ticket van D1.16: bij de ophaalvraag de laatjes van vorige les op het bord tekenen.
-->

---
clicks: 1
---

# Wat zet dit programma op het scherm?

```python
speler = {"naam": "Noor", "levens": 3}
speler["levens"] = speler["levens"] - 1
print(speler["levens"])
```

<Keuze :opties="['2', '3', '-1', 'Een foutmelding']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.16: opzoeken met een sleutel, en een waarde veranderen met een toekenning.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is A. Eerst rechts uitrekenen: speler["levens"] is 3, min 1 is 2. Dan bewaren bij de sleutel levens.
Wie B kiest, denkt dat de dictionary niet verandert. Wie C kiest, rekent alleen de min 1 uit. Wie D kiest, denkt dat je een sleutel niet links en rechts mag gebruiken.
Vervolgvraag, mondeling: "Wat beschrijft deze dictionary?" Eén speler. De sleutels zijn zijn eigenschappen. Dat gebruik heb ik vandaag nodig.
Tweede vraag, mondeling, uit S.2: "De robot voert herhaal 3 keer: vooruit, draai links uit. Hoeveel opdrachten zijn dat?" Zes. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Een lus in Python herhaalt ook een blok: op slide 9 is dat één ronde per kaart.
-->

---

# Vier leerlingen, van elk drie gegevens

<Kaartenbak kaal :stappen="[{ kaarten: [
  { naam: 'Sam', klas: '4A', cijfer: '6.5' },
  { naam: 'Noor', klas: '4B', cijfer: '8.0' },
  { naam: 'Daan', klas: '4A', cijfer: '5.5' },
  { naam: 'Yara', klas: '4B', cijfer: '7.0' },
] }]" />

Doe werkblad opdracht 1 in tweetallen. Je hebt drie minuten.

<!--
ONTDEKKEN (0:03 tot 0:08). De kaarten staan ook bovenaan het werkblad. Tweetallen maken opdracht 1a, 1b en 1c met de hand en schrijven bij 1d hun idee op.
a) Het cijfer op de derde kaart. b) De namen van iedereen in 4B. c) Het gemiddelde cijfer.
Ik zeg niets over Python. Ik loop rond en luister hoe ze zoeken.
Na drie minuten bespreek ik alleen het hoe: "Wat deed je bij a, in welke volgorde?" Eerst de derde kaart pakken, dan op die kaart het cijfer lezen. "En bij b?" Elke kaart langs, kijken naar de klas, de naam opschrijven als het klopt.
Antwoorden: a) 5.5. b) Noor en Yara. c) 6.75 (27 gedeeld door 4).
Wie klaar is: "Je hebt 1000 kaarten en ziet er steeds maar één. Hoe vind je het hoogste cijfer van 4A? Wat moet je onthouden?"
Vraag d laat ik twee tweetallen voorlezen: hoe bewaar je één kaart in Python, en hoe de hele stapel? Ik reageer nog niet.
-->

---
clicks: 2
---

# Hoe bewaar je deze kaarten in Python?

<div v-click="1">

```python
leerling = {"naam": "Sam", "klas": "4A", "cijfer": 6.5}
```

</div>
<div v-click="2">

```python
leerlingen = [
    {"naam": "Sam", "klas": "4A", "cijfer": 6.5},
    {"naam": "Noor", "klas": "4B", "cijfer": 8.0},
    {"naam": "Daan", "klas": "4A", "cijfer": 5.5},
    {"naam": "Yara", "klas": "4B", "cijfer": 7.0}
]
```

</div>

<!--
ONTDEKKEN (0:08 tot 0:10). Opdracht 1d van het werkblad.
Voor klik 1: "Eén kaart heeft drie gegevens met elk een naam. Welke structuur ken je daarvoor?" Een dictionary, net als de speler van de ophaalvraag.
Klik 1: één kaart als dictionary. De sleutels zijn de eigenschappen: naam, klas, cijfer.
Voor klik 2: "Nu heb je er vier. Of dertig. Hoe bewaar je veel waarden onder één naam?" Een lijst.
Klik 2: de stapel is een lijst, en elk element is een dictionary. Tussen de haken mag je op een nieuwe regel verdergaan; dat leest prettiger.
Ik wijs aan: de rechte haken van de lijst, de accolades van elke kaart, de komma's tussen de kaarten.
CONTROLE 1 (wisbordje): "Is [6.5, 8.0, 5.5] een lijst van dictionaries, ja of nee?" Goed: nee, dat is een lijst met getallen; bij een lijst van dictionaries is elk element een dictionary.
-->

---
layout: statement
build: words
---

# Een lijst van kaarten, elke kaart een <Marker>dictionary</Marker>

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin. Er is geen nieuwe structuur bij gekomen: de leerlingen kenden de lijst en de dictionary al. Nieuw is dat je ze in elkaar zet.
De lijst zorgt voor de volgorde en het aantal. De dictionary geeft elk gegeven een naam.
Bijna alle gegevens in apps hebben deze vorm: berichten, producten, nummers in een afspeellijst.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een waarde op een kaart opzoeken
- Met een lus alle kaarten langsgaan
- Een kaart veranderen of toevoegen

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de ontdekking: de leerlingen hebben de drie vragen dan al met de hand beantwoord.
Waarom dit ertoe doet: een lijst met dingen die elk een paar eigenschappen hebben, is de vorm van bijna alle gegevens. Wie dit kan lezen en doorlopen, kan met echte gegevens werken. Het is ook de vorm van een tabel: elke kaart is een rij, elke sleutel een kolom.
-->

---
clicks: 5
---

<script setup>
const kaarten = [
  { naam: '"Sam"', klas: '"4A"', cijfer: '6.5' },
  { naam: '"Noor"', klas: '"4B"', cijfer: '8.0' },
  { naam: '"Daan"', klas: '"4A"', cijfer: '5.5' },
  { naam: '"Yara"', klas: '"4B"', cijfer: '7.0' },
]
const stappenA = [
  { code: 'print(leerlingen[1]["cijfer"])', kaarten, zeg: 'Twee paar haken achter elkaar. Voorspel: wat komt er op het scherm?' },
  { markeer: 'leerlingen[1]', kaart: 1, zeg: 'Ik lees van links naar rechts. leerlingen is de hele lijst. [1] is de kaart op index 1: een hele dictionary.' },
  { markeer: '["cijfer"]', kaart: 1, sleutel: 'cijfer', zeg: 'Nu heb ik één kaart in mijn hand. ["cijfer"]: ik zoek op die kaart de sleutel cijfer.' },
  { kaart: 1, sleutel: 'cijfer', uit: '8.0', zeg: 'Daar hoort 8.0 bij. Eerst de kaart, dan de sleutel.' },
  { code: 'print(leerlingen[3]["naam"])', zeg: 'Voorspel: welke kaart, welke sleutel, wat komt eruit?' },
  { kaart: 3, sleutel: 'naam', uit: 'Yara', zeg: 'Welke kaart? Index 3. Welke sleutel? naam. Daar staat Yara.' },
]
</script>

# Eerst de kaart, dan de sleutel

<Kaartenbak :stappen="stappenA" />

<!--
UITLEG stap 1 en VOORDOEN, hardop denken (0:12 tot 0:17). Eén nieuw idee: twee paar haken lees je van links naar rechts. Het eerste paar pakt een kaart uit de lijst, het tweede zoekt op die kaart een sleutel.
Dit is vraag a van het ontdekken: het cijfer op de derde kaart. Hier eerst met de tweede kaart.
Klik 0: iedereen schrijft een voorspelling op het wisbordje. Dit is een voorspelling, geen controle. De klas let op welke kaart en welke sleutel er in de expressie staan. Na klik 3 verklaart een leerling in eigen woorden hoe het antwoord ontstaat.
Bij elke opzoeking stel ik hardop twee vragen: "Welke kaart?" "Welke sleutel?"
Klik 1: "Ik lees van links naar rechts." leerlingen[1] is een hele dictionary. Als ik die zou printen, kreeg ik de hele kaart van Noor.
Klik 2: "Op die kaart zoek ik de sleutel cijfer." Klik 3: "Daar staat 8.0. Eerst de kaart, dan de sleutel."
Klik 4: de klas zegt de twee antwoorden voordat ik klik. Klik 5: Yara.
Vraag: "Hoe vraag je het cijfer op de derde kaart op?" leerlingen[2]["cijfer"]. De derde kaart staat op index 2.
CONTROLE 2 (wisbordje): "Is leerlingen[1] een losse waarde of een hele kaart?" Goed: een hele kaart (zonder tweede paar haken krijg je de hele dictionary).
-->

---
clicks: 1
---

# Wat zet dit programma op het scherm?

```python
films = [
    {"titel": "Zeewind", "jaar": 2019},
    {"titel": "Nachttrein", "jaar": 2022},
    {"titel": "Duinpad", "jaar": 2015}
]
print(films[1]["titel"])
```

<Keuze :opties="['Nachttrein', 'Zeewind', '2022', 'Een foutmelding']" :goed="0" />

<!--
CONTROLE 3 (0:17 tot 0:19). Wisbordjes, tegelijk omhoog. Doel 1.
Goed is A. Welke kaart? Index 1, de tweede film. Welke sleutel? titel.
Wie B kiest, telt vanaf 1. Wie C kiest, pakt de goede kaart maar de verkeerde sleutel.
Wie D kiest, denkt dat twee paar haken achter elkaar niet kan.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide en doen we samen films[2]["jaar"] met de twee vragen.
-->

---
clicks: 11
---

<script setup>
const kaartenL = [
  { naam: '"Sam"', klas: '"4A"', cijfer: '6.5' },
  { naam: '"Noor"', klas: '"4B"', cijfer: '8.0' },
  { naam: '"Daan"', klas: '"4A"', cijfer: '5.5' },
  { naam: '"Yara"', klas: '"4B"', cijfer: '7.0' },
]
const codeL = `for leerling in leerlingen:
    if leerling["klas"] == "4B":
        print(leerling["naam"])`
const stappenL = [
  { code: codeL, kaarten: kaartenL, zeg: 'Wie zitten er in 4B? Dat zocht je net met de hand. Voorspel wat de lus print.' },
  { regel: 1, kaart: 0, wijzer: 'leerling', zeg: 'De lus pakt het eerste element. Dat is een hele kaart. leerling is nu de kaart van Sam.' },
  { regel: 2, kaart: 0, wijzer: 'leerling', sleutel: 'klas', zeg: 'Wat staat er op deze kaart bij klas? 4A. Is dat 4B? Nee. Ik sla het blok over.' },
  { regel: 1, kaart: 1, wijzer: 'leerling', zeg: 'Terug naar boven. leerling is nu de volgende kaart: die van Noor.' },
  { regel: 2, kaart: 1, wijzer: 'leerling', sleutel: 'klas', zeg: 'Wat staat er op deze kaart bij klas? 4B. Ja.' },
  { regel: 3, kaart: 1, wijzer: 'leerling', sleutel: 'naam', uit: 'Noor', zeg: 'Dan print ik van dezelfde kaart de naam: Noor.' },
  { regel: 1, kaart: 2, wijzer: 'leerling', zeg: 'De volgende kaart: die van Daan.' },
  { regel: 2, kaart: 2, wijzer: 'leerling', sleutel: 'klas', zeg: 'Wat staat er bij klas? 4A. Nee.' },
  { regel: 1, kaart: 3, wijzer: 'leerling', zeg: 'De volgende kaart: die van Yara.' },
  { regel: 2, kaart: 3, wijzer: 'leerling', sleutel: 'klas', zeg: 'Wat staat er bij klas? 4B. Ja.' },
  { regel: 3, kaart: 3, wijzer: 'leerling', sleutel: 'naam', uit: 'Yara', zeg: 'Van dezelfde kaart de naam: Yara.' },
  { regel: 1, zeg: 'De kaarten zijn op. De lus is klaar. Twee namen, zoals jullie met de hand vonden.' },
]
</script>

# De lus pakt elke ronde één hele kaart

<Kaartenbak :stappen="stappenL" />

<!--
UITLEG stap 2 en VOORDOEN, hardop denken (0:19 tot 0:24). Eén nieuw idee: als je door een lijst van dictionaries loopt, is de lusvariabele elke ronde een hele kaart. Daarna zoek je op die kaart met een sleutel.
Dit is vraag b van het ontdekken: de namen van iedereen in 4B. De lus over een lijst met een if erin kennen ze uit D1.14 (tellen).
Voor klik 1 voorspelt de klas wat de lus op het scherm zet. Ze let op wat er per ronde in leerling zit. Na klik 11 verklaart een leerling waarom er twee namen staan.
Ik speel de computer. Bij elke ronde dezelfde twee zinnen: "Welke kaart heb ik nu?" "Wat staat er op deze kaart bij klas?"
Klik 1: "leerling is nu de kaart van Sam. Ik heb geen index nodig." Klik 2: "Bij klas staat 4A. Dat is geen 4B, dus ik sla het blok over." Klik 3 tot 5: "Noor zit in 4B, dus ik print van deze kaart de naam."
Vanaf klik 6 zegt de klas mee. Klik 7 tot en met 10 gaan vlot.
Klik 11: for stelt geen vraag. De kaarten zijn op, dus de lus is klaar.
Let op de naam: leerlingen (meervoud) is de lijst, leerling (enkelvoud) is één kaart. Die gewoonte neem ik over in alle voorbeelden.
CONTROLE 4 (wisbordje): "Is leerling in for leerling in leerlingen: een index of een kaart?" Goed: een kaart (de lus pakt elke ronde een hele dictionary, geen index).
Iets veranderen op een kaart komt in de volgende stap.
-->

---
clicks: 1
---

# Wat print dit programma?

<div class="cols-2" style="grid-template-columns: 1.5fr 1fr">
<div>

```python
totaal = 0
for leerling in leerlingen:
    if leerling["klas"] == "4A":
        totaal = totaal + 1
print(totaal)
```

</div>
<div>

```text
naam  klas  cijfer
Sam   4A    6.5
Noor  4B    8.0
Daan  4A    5.5
Yara  4B    7.0
```

</div>
</div>

<Keuze :opties="['2', '4', '12.0', 'Sam Daan']" :goed="0" />

<!--
CONTROLE 5 (0:24 tot 0:26). Wisbordjes, tegelijk omhoog. Doel 2.
Goed is A: de lus gaat vier kaarten langs, twee keer is de klas 4A, dus twee keer komt er 1 bij. Dit is het telrecept uit D1.14.
Wie B kiest, telt alle kaarten en ziet de if niet. Wie C kiest, telt de cijfers van 4A op: er staat + 1, niet + leerling["cijfer"].
Wie D kiest, denkt dat de lus namen print zoals op de vorige slide. De enige print staat buiten de lus.
Vervolgvraag, mondeling: "Wat moet ik veranderen om de cijfers van 4A op te tellen?" totaal + leerling["cijfer"]. Dat komt terug in opdracht 2c.
Heeft minder dan 80% het goed, dan maak ik op het bord een spoortabel met de kolommen leerling["naam"], leerling["klas"] en totaal.
-->

---
clicks: 5
---

<script setup>
const kaartenV = [
  { naam: '"Sam"', klas: '"4A"', cijfer: '6.5' },
  { naam: '"Noor"', klas: '"4B"', cijfer: '8.0' },
  { naam: '"Daan"', klas: '"4A"', cijfer: '5.5' },
  { naam: '"Yara"', klas: '"4B"', cijfer: '7.0' },
]
const kaartenV2 = [kaartenV[0], kaartenV[1], { naam: '"Daan"', klas: '"4A"', cijfer: '6.0' }, kaartenV[3]]
const tess = { naam: '"Tess"', klas: '"4A"', cijfer: '7.5' }
const codeNieuw = `nieuw = {"naam": "Tess", "klas": "4A", "cijfer": 7.5}
leerlingen.append(nieuw)`
const stappenV = [
  { code: 'leerlingen[2]["cijfer"] = 6.0', kaarten: kaartenV, zeg: 'Daan heeft een herkansing gemaakt. Voorspel: wat verandert er?' },
  { markeer: 'leerlingen[2]', kaart: 2, zeg: 'Welke kaart? Index 2: die van Daan.' },
  { markeer: '["cijfer"]', kaarten: kaartenV2, kaart: 2, sleutel: 'cijfer', nieuw: true, zeg: 'Welke sleutel? cijfer. Die bestaat al, dus de waarde verandert in 6.0. Alleen op deze kaart.' },
  { code: codeNieuw, regel: 1, los: tess, zeg: 'Tess komt erbij. Ik maak eerst een losse kaart: een dictionary met dezelfde drie sleutels.' },
  { regel: 2, kaarten: [...kaartenV2, tess], kaart: 4, nieuw: true, zeg: 'append zet de kaart achteraan in de lijst. Hij krijgt index 4.' },
  { code: 'print(len(leerlingen))', uit: '5', zeg: 'len telt de elementen van de lijst: vijf kaarten.' },
]
</script>

# Een kaart veranderen, een kaart erbij

<Kaartenbak :stappen="stappenV" />

<!--
UITLEG stap 3 en VOORDOEN, hardop denken (0:26 tot 0:29). Eén nieuw idee: veranderen en toevoegen werken zoals de leerlingen het al kennen, alleen op de goede laag. Een waarde veranderen doe je op één kaart (D1.16). Een kaart toevoegen doe je aan de lijst (append, D1.13).
Klik 0: de klas voorspelt en let op welke kaart er verandert. Klik 1 en 2: weer "Welke kaart?" en "Welke sleutel?". Alleen de kaart van Daan verandert. Een leerling verklaart waarom de andere kaarten blijven staan.
Klik 3: "Tess komt erbij. Ik maak eerst een losse kaart." Ik benadruk: dezelfde drie sleutels, precies zo gespeld. Anders vindt de lus van net deze kaart niet.
Klik 4: "append zet de kaart achteraan de lijst, op index 4." append is van de lijst, niet van de dictionary. Klik 5: "len telt de kaarten: vijf. Niet vijftien gegevens."
Vraag: "Wat is leerlingen[4]["naam"]?" Tess.
Een kaart weghalen en sorteren komen hier nog niet aan bod.
-->

---
clicks: 2
---

<script setup>
const code = t => `<code style="font-size: 20px; white-space: nowrap">${t}</code>`
</script>

# Welke regel geeft de tweede leerling het cijfer 9?

<Keuze :opties="[code('leerlingen[1][&quot;cijfer&quot;] = 9'), code('leerlingen[&quot;cijfer&quot;][1] = 9'), code('leerlingen[2][&quot;cijfer&quot;] = 9'), code('leerlingen[1] = 9')]" :goed="0" />

<div v-click="2" class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); margin-top: 28px">

Nu op je wisbordje: de regel die de kaart `nieuw` achteraan in de lijst zet.

</div>

<!--
CONTROLE 6 (0:29 tot 0:31). Wisbordjes, tegelijk omhoog. Doel 3 (en doel 1). Twee delen: veranderen en toevoegen.
Deel 1, klik 1. Goed is A: eerst de kaart op index 1, dan de sleutel cijfer.
Wie B kiest, draait de volgorde om. De lijst heeft indexen, geen sleutels: dit geeft een TypeError.
Wie C kiest, telt vanaf 1: dat is de derde leerling.
Wie D kiest, vervangt de hele kaart door het getal 9. De naam en de klas zijn dan weg, en de lus van net loopt daarna vast.
Deel 2, klik 2: iedereen schrijft de regel op en steekt op. Goed: leerlingen.append(nieuw).
Wie nieuw.append(leerlingen) schrijft, draait om wie wat krijgt: append is van de lijst. Wie leerlingen[4] = nieuw schrijft, wil een index gebruiken die nog niet bestaat: dat geeft een IndexError, net als in D1.13.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide. Bij deel 1 laat ik klik 1 en 2 zien met de twee vragen, bij deel 2 klik 3 en 4.
-->

---
clicks: 1
---

# Samen: lezen, lopen, rekenen

Werkblad opdracht 2, met de lijst `leerlingen` van je werkblad.

```python
totaal = 0
for leerling in leerlingen:
    totaal = totaal + leerling["cijfer"]
print(totaal / len(leerlingen))
```

<div v-click>

Opdracht 2c: schrijf de uitvoer op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 7 (0:31 tot 0:37). Op papier, met de lijst leerlingen zoals die op bladzijde 2 van het werkblad staat (vier kaarten, Daan heeft 5.5).
2a: drie expressies. Ik doe de eerste op het bord met de twee vragen, en de klas doet de andere twee hardop mee (ik doe, jullie helpen). Bij leerlingen[2] zonder tweede haken: dat is de hele kaart.
2b: de lus met cijfer >= 7, in tweetallen (wij doen). Uitvoer: Noor 4B en Yara 4B.
2c is het programma op deze slide: alleen (jij doet). Dit is vraag 1c van het ontdekken. Dan klikken en op het wisbordje: de uitvoer.
Goed: 6.75. Het totaal is 27.0, gedeeld door 4 kaarten.
Wie 27.0 schrijft, vergeet de laatste regel. Wie 9.0 schrijft, deelt door 3: het aantal sleutels in plaats van het aantal kaarten. Wie vier getallen schrijft, denkt dat de print in de lus staat.
Heeft minder dan 80% het goed, dan doen we 2c samen op het bord met een spoortabel. Pas daarna gaat de klas zelfstandig werken.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 3, dan 4a en 4b
- Vwo: opdracht 4b en 6, dan 5a
- Eerste twee minuten: geen hulp
- Vast? Lees een hint, vraag je buur

Klaar? Opdracht 7. Thuis havo: 4c tot en met 4f. Thuis vwo: 4c tot en met 4f en 5b tot en met 5e.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Ik begin pas als controle 5 en 7 goed gingen.
Opdracht 3 en 5a zijn op papier. Opdracht 4 en 6 zijn op de computer. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.
Dit gaat vaak mis: een komma vergeten tussen twee kaarten, een sleutel anders gespeld dan in de lijst (KeyError), en leerlingen["naam"] in de lus in plaats van leerling["naam"] (TypeError).
Ik zeg wat er op de slide staat en wijs de timer aan. Wat niet af is, en wat huiswerk is, doe je thuis.
Wie bij controle 5 of 7 fout had, werkt eerst met mij aan opdracht 3a of 4a. Ik vraag bij het rondlopen "Wat is je volgende stap?" of "Hoe controleer je dat?".
Huiswerk havo, ongeveer 20 minuten: 4c tot en met 4f. Huiswerk vwo, ongeveer 30 minuten: 4c tot en met 4f en 5b tot en met 5e.
Wat van de route niet af is, komt bij het huiswerk.
-->

---

# Laat zien wat je meeneemt

```python
dieren = [
    {"naam": "Bo", "soort": "hond", "leeftijd": 4},
    {"naam": "Mik", "soort": "kat", "leeftijd": 9}
]
```

1. Wat geeft `dieren[1]["soort"]`?
2. Schrijf een lus die van elk dier de naam print
3. Geef het eerste dier de leeftijd 5
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1) kat. 2) for dier in dieren: met in het blok print(dier["naam"]). 3) dieren[0]["leeftijd"] = 5.
Na de les noteer ik per antwoord het percentage. Wie dieren["naam"] in de lus schrijft, heeft de lusvariabele nog niet als kaart gezien. Heeft minder dan 80% vraag 2 goed, dan let ik bij de ophaalvraag van D1.18 extra op deze leerlingen en loop ik bij het zelfstandig werken als eerste langs hen.
-->

---
layout: end
---

# Waar blijven je gegevens na het stoppen?

Volgende les: bestanden

<!--
AFSLUITING (0:49), terwijl je de briefjes ophaalt. Vooruitblik op D1.18. De kaart van Tess die je net toevoegde, is weg zodra het programma stopt. Volgende les: gegevens bewaren in een bestand.
-->
