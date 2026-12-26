---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B4.4 Reguliere expressies: tekst zoeken met een patroon"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B4 Grammatica's.
layout: cover
---

# Reguliere expressies

Kun jij mijn geheime regel raden?

<!--
Les B4.4. Vorige les: een grammatica opschrijven, syntaxdiagram en BNF (B4.3). Volgende les: B4.5 (alleen vwo).
Klaarleggen: wisbordjes en stiften, werkblad B4.4 (één per leerling, pas uitdelen bij slide 16), exit-tickets, computers met Python (Thonny of een andere editor) voor het zelfstandig werken.
B4.3 kondigde deze les aan als "een patroon zoeken in tekst". Vandaag controleren we alleen of een heel woord bij een patroon past; zoeken binnen een langere tekst laat ik weg.
Belofte uit B4.3: kon een deel van de klas op het exit-ticket de BNF van een lus niet schrijven, dan loop ik dat antwoord in de eerste minuut na op het bord (zie lesplan).
-->

---
clicks: 1
---

<script setup>
import { aPlusBPlus } from './components/automaten'
</script>

# Welk woord accepteert deze automaat?

<div style="width: 680px; margin-top: -10px"><AutomaatTekening :toestanden="aPlusBPlus.toestanden" :overgangen="aPlusBPlus.overgangen" begin="q0" :breed="848" :hoog="215" /></div>

<Keuze :opties="['ba', 'aab', 'abab', 'b']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophaalvraag uit B3.3 en B3.4: een woord door een getekende automaat laten lopen. Afspraak uit B3.4: geen pijl betekent afgewezen. Iedereen schrijft een letter op het wisbordje en steekt het bordje op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed: B (aab). q0 gaat met a naar q1, q1 blijft bij a, dan gaat het met b naar q2, een eindtoestand.
Wie A of D kiest, begint met b: q0 heeft geen pijl voor b, dus de automaat zit vast en wijst af. Wie C kiest, leest abab: na ab zit je in q2, en q2 heeft geen pijl voor a.
Ik zeg erbij: onthoud deze automaat, we komen er aan het eind van de les op terug.
Dit is een traceervraag: de klas loopt het woord door de automaat.
Tweede ophaalvraag, mondeling, uit D1.11 (een eerdere unit): "Wat geeft een functie zonder return terug?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: None, het niets. Ik heb dit straks nodig bij slide 12, waar fullmatch None geeft als het woord niet past.
-->

---
layout: statement
---

# Ik verberg een regel. Raad hem door woorden te proberen.

<!--
ONTDEKKEN (0:03). Ik leg uit: ik heb een geheime regel voor woorden. Jullie noemen een woord, ik typ het in en jullie zien of het past. Wie weet wat de regel is, zegt het niet hardop: eerst op het wisbordje, daarna laat iedereen het tegelijk zien.
-->

---

# Welke woorden passen bij mijn regel?

<PatroonSpel :patronen="['ba+!?', '(ha)+']" />

<!--
ONTDEKKEN (0:03 tot 0:10). Bedien deze slide in het venster dat de klas ziet. Ik typ elk woord dat de klas noemt; het komt links (past) of rechts (past niet).
Ronde 1 (verborgen: ba+!?). Ik wacht met ingrijpen. Gaan ze alleen raden? Vraag: "Wat zeggen de woorden die niet passen?" Goede voorbeelden: ba, baaa, baa! (past); b, ab, ba!! (past niet). Ik laat ze minstens één woord noemen met een uitroepteken.
Na ongeveer drie minuten: wisbordjes, iedereen schrijft de regel in eigen woorden: "een b, dan een of meer a's, dan eventueel een uitroepteken". Ik toon het patroon pas na de wisbordjes.
Ronde 2 ("Volgend patroon", verborgen: (ha)+). Dit gaat sneller. Voorbeelden: ha, haha, hahaha past; hah, haa, hhaa past niet. Vraag: "Waarom past haa niet?" Het herhaalde stuk is ha, niet de a.
Ik zeg nog niets over plus of haakjes: de klas moet ze eerst zelf missen.
-->

---
layout: statement
build: words
---

# Eén korte regel voor een <Marker>heel rijtje</Marker> woorden

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin, net door de leerlingen zelf bedacht. Dit is wat we een reguliere expressie noemen: een patroon dat een hele taal beschrijft, zoals een grammatica dat ook kan (B4.1 tot en met B4.3).
Ik laat de naam vallen: reguliere expressie, in het kort regex. De patronen van zojuist waren ba+!? en (ha)+. Wat die tekens betekenen, volgt nu.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Zien of een woord bij een patroon past
- Een patroon schrijven en in Python testen
- Een patroon omzetten in een automaat

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na het spel: ze hebben zelf ervaren dat een korte regel een heel rijtje woorden beschrijft.
Waarom dit ertoe doet: in een formulier, een zoekopdracht of een spamfilter wordt elke tekst met zo'n patroon gecontroleerd. En de link met B3: elk patroon is een automaat.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 controleer ik met controle 1 en 2, doel 2 met controle 3 en 5, doel 3 met controle 4. Alles komt terug op het exit-ticket.
-->

---
clicks: 4
---

# Het teken zegt hoe vaak

<div style="font-size: var(--t-body)">

<table>
<thead><tr><th>teken</th><th>hoe vaak</th><th>past bij</th></tr></thead>
<tbody>
<tr><td><code>a?</code></td><td v-click="1">0 of 1 keer</td><td v-click="1">niets, a</td></tr>
<tr><td><code>a*</code></td><td v-click="2">0 of meer keer</td><td v-click="2">niets, a, aa, aaa</td></tr>
<tr><td><code>a+</code></td><td v-click="3">1 of meer keer</td><td v-click="3">a, aa, aaa</td></tr>
<tr><td><code>(ha)+</code></td><td v-click="4">de groep ha, 1 of meer keer</td><td v-click="4">ha, haha, hahaha</td></tr>
</tbody>
</table>

</div>
<!--
UITLEG stap 1 (0:12 tot 0:16). Eén nieuw idee: een teken ná een letter of groep zegt hoe vaak die er mag staan. Elke klik zet één rij erbij (klik 1 tot 4). Het vraagteken is nieuw: eerst raden wat a? betekent, dan klikken. De ster en de plus kennen ze uit B4.3 (digit* en "0"+ in de regel voor een getal in Python): "Waar zagen jullie deze twee in de vorige les? Wat betekenden ze daar?" Hier betekenen ze hetzelfde. Eén verschil: in BNF staan letterlijke tekens tussen aanhalingstekens, in een patroon niet.
Per klik zeg ik:
Klik 1: "a met een vraagteken: de a mag er zijn of niet. Past bij het lege woord en bij a."
Klik 2: "a met een ster: nul of meer keer, net als in B4.3. Past bij het lege woord, a, aa, aaa."
Klik 3: "a met een plus: een of meer keer. Past niet bij het lege woord. Plus en ster verschillen alleen in het minimum."
Klik 4: "Haakjes maken een groep. (ha)+ is ha, haha, hahaha. Zonder haakjes is ha+ een h met een of meer a's. Daarom paste haa niet."
Hardop denken: "In ba+!? slaat de plus op de a ervoor. Dus: een b, dan een of meer a's. Het vraagteken slaat op het uitroepteken ervoor: mag, hoeft niet."
Voor elke klik voorspelt de klas bij welke woorden de rij past, en ze letten op wat het teken doet met het stuk ervoor. Na klik 3 verklaart een leerling het verschil tussen ster en plus.
Klik 4: haakjes maken van een stuk één eenheid. In (ha)+ is ha de eenheid: ha, haha. Zonder haakjes is ha+ een h met daarna een of meer a's: ha, haa, haaa. Dat is wat ik net vroeg bij "Waarom past haa niet?".
Nog niet erbij: |, [ ] en Python. Die komen straks.
-->

---
clicks: 1
---

# Welk woord past niet bij dit patroon?

<p class="patroon"><code>ab+c?</code></p>

<Keuze :opties="['abb', 'abc', 'ac', 'abbbc']" :goed="2" />

<style>
.slidev-layout p.patroon { margin: 0 0 6px; }
.slidev-layout p.patroon code { font-size: 44px; }
</style>

<!--
CONTROLE 1 (0:16 tot 0:17), doel 1. Wisbordjes, tegelijk omhoog, dan klikken.
Goed: C (ac). Het patroon is: een a, een of meer b's, en eventueel een c. In ac staat geen b, en er is minstens één b nodig.
Het vraagteken hoort bij het patroon; het is niet het vraagteken van mijn vraag. Daarom staat het patroon apart.
Wie A kiest, denkt dat de c verplicht is: het vraagteken slaat op de c, dus die mag ontbreken, en abb past. Wie B of D kiest, heeft de vraag omgedraaid gelezen (welk woord past wel).
Minder dan 80% goed: nog twee voorbeelden op het bord: ab+c? past bij abc en abbb; past niet bij a en abcc.
CONTROLE 1b en 1c, doel 1, mondeling op een wisbordje: "Beschrijft ba+!? meer dan één woord, ja of nee?" Goed: ja, ba, baa! en baaa passen. Wie nee zegt, ziet een patroon als één woord. Dan: "Past haa bij (ha)+, ja of nee?" Goed: nee, de haakjes maken van ha één groep. Wie ja zegt, leest (ha)+ als ha+.
-->

---
clicks: 2
---

# Twee manieren om te kiezen

<div class="cols-2">
<div>

**Of**

`ja|nee` past bij ja en nee

`(ja|nee)!?` past bij nee!, ja, ...

</div>
<div v-click>

**Eén uit de rij**

`[0-9]` is één cijfer

`[a-c]` is a, b of c

</div>
</div>

<p v-click="2" class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)"><code>[ ]</code> is steeds één teken. Met + herhaal je het.</p>

<!--
UITLEG stap 2 (0:17 tot 0:20). Eén nieuw idee: kiezen. Het streepje | kennen ze uit B4.1 en B4.3 (CIJFER → 0 | 1 | 2, "+" | "-"): het betekent "of" tussen hele stukken. Nieuw zijn de rechte haken. De haakjes bepalen waar de keuze ophoudt: ja|nee is ja of nee, en (ja|nee)! is ja! of nee!.
Klik 1: de rechte haken. [0-9] is geen tien tekens maar één teken uit die rij. Een rij zoals a-c betekent a tot en met c. [aeiou] is één klinker.
Klik 2: [0-9]+ is één of meer cijfers, een getal. Dat is hoe je met + een tekenklasse herhaalt.
Hardop denken bij [a-c]+: "Eén teken uit a, b of c. De plus erachter: één of meer van die tekens. Dus abc, cab, aaa. Niet abcd."
-->

---
clicks: 1
---

# Welk woord past bij dit patroon?

<p class="patroon"><code>[0-9][a-c]+</code></p>

<Keuze :opties="['7abc', '77a', 'abc', '7d']" :goed="0" />

<style>
.slidev-layout p.patroon { margin: 0 0 6px; }
.slidev-layout p.patroon code { font-size: 44px; }
</style>

<!--
CONTROLE 2 (0:20 tot 0:21), doel 1. Wisbordjes.
Goed: A (7abc). Eén cijfer, dan een of meer tekens uit a tot en met c.
Wie B kiest, denkt dat er meer cijfers mogen: het patroon heeft één [0-9], zonder plus. Wie C kiest, mist het cijfer vooraan. Wie D kiest, ziet niet dat de d buiten a-c valt.
Minder dan 80% goed: vertaal [0-9][a-c]+ als "één cijfer, dan een of meer van a, b, c" en loop alle vier de woorden opnieuw na.
-->

---
clicks: 3
---

# Python controleert het hele woord

```python
import re

def past(patroon, tekst):
    return re.fullmatch(patroon, tekst) is not None
```

<Voorspel :rijen="[
  { code: 'past(&quot;ba+!?&quot;, &quot;baa!&quot;)', uit: 'True' },
  { code: 'past(&quot;ja|nee&quot;, &quot;janee&quot;)', uit: 'False' },
  { code: 'past(&quot;[0-9]+&quot;, &quot;2025&quot;)', uit: 'True' },
]" :breed="560" />

<!--
UITLEG stap 3 (0:21 tot 0:25). Eén nieuw idee: re.fullmatch(patroon, tekst) kijkt of de héle tekst bij het patroon past. Het geeft een resultaat als de tekst past, anders None. Ik zet het in een functie met de naam past, zodat het True of False wordt.
Ik loop de functie regel voor regel na en noem de waarden hardop: patroon is `ba+!?`, tekst is `baa!`, fullmatch geeft iets terug, dus is not None is True. Haken leerlingen af, dan doe ik één voorbeeld nog eens met de waarden onder elkaar.
Hardop denken: "import re haalt de bibliotheek erbij, zoals import random in D1.21. fullmatch: het hele woord moet passen, niet een stukje. Past het niet, dan komt er None terug, het niets van een functie zonder return (D1.11). is not None lees je als: er kwam wel iets terug."
Eerst voorspellen, dan klikken. Klik 1: baa! past: b, a's, uitroepteken. True. Klik 2: janee past niet: ja of nee, niet allebei achter elkaar. False. Hier zeg ik: dat komt door "hele woord". Klik 3: 2025 past bij een of meer cijfers. True.
Het patroon staat tussen aanhalingstekens; het is gewoon tekst. Er bestaat meer dan fullmatch, maar de andere varianten (zoeken in een tekst) laat ik weg.
-->

---
clicks: 1
---

# past("[a-c]+", "abcd") geeft …

<Keuze :opties="['True', 'False', 'Een foutmelding', 'None']" :goed="1" />

<!--
CONTROLE 3 (0:25 tot 0:26), doel 2. Wisbordjes.
Goed: B (False). De d valt buiten a tot en met c, dus het hele woord past niet. fullmatch geeft intern None; onze functie maakt er False van.
Wie A kiest, kijkt alleen naar het begin abc: fullmatch kijkt naar het hele woord. Wie C kiest, verwacht een fout: een woord dat niet past is geen fout. Wie D kiest, ziet dat fullmatch None geeft, maar vergeet is not None in de functie.
Minder dan 80% goed: doe slide 11, klik 2 (janee) nog eens.
-->

---
clicks: 3
---

<script setup>
import { aVraag, aSter, aPlus } from './components/automaten'
</script>

# Elk patroon is een kleine automaat

<div style="display: grid; grid-template-columns: repeat(3, 270px); gap: 19px; margin-top: 14px">
<div v-click="1">
<AutomaatTekening :toestanden="aVraag.toestanden" :overgangen="aVraag.overgangen" begin="q0" :breed="270" :hoog="150" />

<p style="font-size: var(--t-body); margin: 0"><code>a?</code> je mag de a overslaan</p>
</div>
<div v-click="2">
<AutomaatTekening :toestanden="aSter.toestanden" :overgangen="aSter.overgangen" begin="q0" :breed="270" :hoog="150" />

<p style="font-size: var(--t-body); margin: 0"><code>a*</code> nul keer of vaker</p>
</div>
<div v-click="3">
<AutomaatTekening :toestanden="aPlus.toestanden" :overgangen="aPlus.overgangen" begin="q0" :breed="270" :hoog="150" />

<p style="font-size: var(--t-body); margin: 0"><code>a+</code> één keer, dan herhalen</p>
</div>
</div>

<!--
UITLEG stap 4 (0:26 tot 0:28). Eén nieuw idee: elk patroon is een automaat. Eerst de drie kleine. Voor elke klik vraag ik: "Teken zelf de automaat bij a?" Dat doen ze op het wisbordje, daarna klik ik.
Klik 1, a?: de begintoestand is ook een eindtoestand (het lege woord mag), met één pijl a naar een tweede eindtoestand. Daarna kan er niets meer: bij aa zit de automaat vast en wordt het woord afgewezen.
Klik 2, a*: één toestand die zowel begin- als eindtoestand is, met een lus voor a: nul keer, of telkens opnieuw.
Klik 3, a+: de begintoestand is geen eindtoestand (er moet minstens één a zijn); na de eerste a zit je in een eindtoestand met een lus voor a.
De onderdelen kennen ze uit B3: een lus betekent blijven (B3.2), en dat is hier de * of de +. Overslaan, de ?, is een begintoestand die ook eindtoestand is. Pijlen die er niet staan, betekenen afgewezen (B3.4). Daarna volgt het hele patroon ba+!?.
-->

---
clicks: 5
---

<script setup>
import { baPlus } from './components/automaten'
</script>

# Dit is de automaat van ba+!?

<AutomaatSpoor :automaat="baPlus" woord="baa!" />

<!--
UITLEG stap 4, vervolg (0:28 tot 0:30). Het patroon uit het spel als automaat. Eerst voorspellen: "Welke pijlen verwacht je? Wat is de eindtoestand?"
Klik 1: de b is een pijl naar q1. Klik 2: de eerste a is een pijl naar q2; q2 is een eindtoestand, want ba past al. Klik 3: de tweede a is de lus op q2: dat is de plus. Klik 4: het uitroepteken is een pijl naar q3; q3 is ook een eindtoestand (het vraagteken: mag, hoeft niet). Klik 5: geaccepteerd.
De klas voorspelt de pijlen en let op wat de b, de a, de lus en het uitroepteken worden. Een leerling verklaart waarom q3 ook een eindtoestand is.
Verbinding: patroon en automaat zijn twee weergaven van dezelfde taal.
Ik zeg het verband hardop: elke letter is een pijl, + is een lus, ? is een toestand die ook een eindtoestand is. Daarom herkent een patroon alleen wat een automaat kan. Dat komt in B4.5 (vwo) terug.
-->

---
clicks: 1
---

<script setup>
import { aPlusBPlus } from './components/automaten'
</script>

# Welk patroon hoort bij deze automaat?

<div style="width: 560px; margin-top: -14px"><AutomaatTekening :toestanden="aPlusBPlus.toestanden" :overgangen="aPlusBPlus.overgangen" begin="q0" :breed="848" :hoog="215" /></div>

<Keuze :opties="['a*b*', '(ab)+', 'a+b+', 'a|b']" :goed="2" />

<!--
CONTROLE 4 (0:30 tot 0:31), doel 3. Dit is de automaat van de ophaalvraag. Wisbordjes.
Goed: C (a+b+). Eén of meer a's (pijl plus lus), dan één of meer b's.
Wie A kiest, laat een leeg woord of alleen b's toe: bij a*b* is q0 zelf een eindtoestand, in de tekening niet. Wie B kiest, leest ab als eenheid: de automaat heeft lussen op a en b apart. Wie D kiest, denkt aan één teken: a|b is a of b.
Minder dan 80% goed: doe slide 13, klik 3 nog eens en speel aab en abb na op de automaat.
-->

---
clicks: 3
---

# Samen: een patroon voor een postcode

<div class="cols-2">
<div>

**Goed**

`1234 AB` `1234AB` `9999 ZZ`

**Fout**

`0123 AB` `1234 A` `12345 AB` `1234 ab`

</div>
<div>

Schrijf één patroon dat bij alle goede woorden past en bij geen enkel fout woord.

<div v-click="1"><code>[1-9]</code> eerste cijfer</div>
<div v-click="2"><code>[0-9][0-9][0-9]</code> drie cijfers</div>
<div v-click="3"><code>&nbsp;?[A-Z][A-Z]</code> spatie, twee letters</div>

</div>
</div>

<!--
BEGELEIDE INOEFENING (0:31 tot 0:36). Deel nu het werkblad uit, opdracht 1. Een Nederlandse postcode heeft vier cijfers (het eerste is geen 0), dan een spatie die vaak wegblijft, en twee hoofdletters. De combinaties SA, SD en SS worden niet gebruikt; onze versie laat elke combinatie van twee hoofdletters toe.
Eerst doen de leerlingen 1a en 1b alleen, in een minuut: voorspellen of [A-Z][A-Z] past bij AB (ja), ABC (nee) en ab (nee), en het patroon aanpassen zodat ook A past: [A-Z][A-Z]?.
Ik doe 1c: het eerste deel. "Eerste cijfer: niet nul, dus [1-9]. Eén teken uit de rij, één keer." Klik 1.
Wij doen, CONTROLE 5 (schrijf-en-laat-zien): de rest. Help wie twijfelt met een vraag: "Wat weet je nu al?" Iedereen schrijft het volledige patroon op het wisbordje en laat het zien. Dan klik ik 2 en 3 en we kijken hoe iedereen het heeft aangepakt. Goed: [1-9][0-9][0-9][0-9] ?[A-Z][A-Z]. Let op de spatie met het vraagteken erachter: de spatie mag er zijn of niet.
Fouten: [A-z] in plaats van [A-Z]; spatie vergeten (dan past 1234 AB niet); [0-9]+ in plaats van drie keer [0-9] (dan past 12345 AB wel). Minder dan 80% goed: zet het patroon deel voor deel op het bord; daarna schrijft iedereen het opnieuw.
Jij doet, straks bij het zelfstandig werken: opdracht 3b op het werkblad, het patroon testen in Python met alle woorden uit de lijst.
Wie het patroon meteen heeft: "In het echt bestaan SA, SD en SS niet. Pas je patroon aan."
-->

---

# Nu jij: werk verder op het werkblad

- Havo: opdracht 2 en 3
- Vwo: opdracht 3 en 4a tot en met 4c
- De eerste twee minuten werk je alleen
- Vast? Hint, dan je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Maak 4d en 4e. Vwo: daarna 6.<br>
Thuis havo: 4a t/m 4c, 5a en 5b. Vwo: 2, 4d en 5.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Ik start alleen als controle 4 en 5 goed gingen. Anders loop ik eerst het postcodepatroon deel voor deel na op het bord en kort ik de tijd in tot 7 minuten.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (verder in opdracht 4).
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Opdracht 3 heeft een computer nodig: ik zet de computers aan voordat de klas eraan toe is.
Huiswerk havo: opdracht 4a tot en met 4c, 5a en 5b. Huiswerk vwo: opdracht 2, 4d en 5. Opdracht 6 is extra voor vwo.
-->

---

# Laat zien wat je meeneemt

1. Schrijf een patroon dat past bij a, ab en abb, niet bij b of ba
2. Teken de automaat bij dat patroon
3. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Vraag 1: doel 2 (schrijven). Vraag 2: doel 3 (omzetten).
Antwoord 1 (doel 2): ab*. Ook goed: ab?b? en a|ab|abb. Fout: ab+ (past niet bij a), a*b* (past wel bij b).
Antwoord 2 (doel 3), bij ab*: q0 heeft een pijl a naar q1; q1 is een eindtoestand met een lus voor b. q0 is geen eindtoestand en heeft geen pijl voor b.
Na de les noteer ik per antwoord het percentage. Wie + en * door elkaar haalt, krijgt het briefje terug met de woorden a en b erbij, die het verschil laten zien.
-->

---
layout: end
---

# Een patroon is een automaat

Vwo: volgende les komt de grammatica erbij

<!--
AFSLUITING (0:49). Elk patroon is een automaat. Vwo: in B4.5 komt de grammatica erbij: drie beschrijvingen van één taal. Havo: dit was de laatste les over automaten en grammatica's.
-->
