---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B2.4 Grafen"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B2 Datastructuren.
layout: cover
transition: slide-left
---

# Wie kent wie?

Grafen

<!--
Les B2.4. Vorige les: B2.3 Bomen. Volgende les: B2.5 De juiste datastructuur kiezen.
Klaarleggen: wisbordjes en stiften, werkblad B2.4 (één per leerling, met de figuren), exit-tickets.
Bedien de interactieve slides in het venster dat de klas ziet.
-->

---
clicks: 1
---

# Wie komt er als eerste uit de wachtrij?

```python
wachtrij = ["Sam", "Noor", "Daan"]
print(wachtrij.pop(0))
```

<Keuze :opties="['Daan', 'Noor', 'Sam', '[&quot;Noor&quot;, &quot;Daan&quot;]']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B2.2: een wachtrij. Wie het eerst komt, gaat het eerst eruit.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
pop(0) haalt het eerste element uit de lijst en geeft het terug: zo bouwde B2.2 de wachtrij op een lijst (append erbij, pop(0) eruit).
Wie A kiest, denkt aan een stapel (de laatste eruit). Wie D kiest, ziet niet dat print alleen het weggehaalde element toont.
Vervolgvraag mondeling: "Wat staat er daarna nog in?" (Noor, Daan). Die wachtrij heb ik straks nodig.
Ophaalvraag uit een eerdere unit, mondeling: "Welk algoritme gebruikten we in B1.9 voor de kortste route in een graaf met gewichten?" (Dijkstra). Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het antwoord herhalen.
-->

---

# Hoe vertel je de computer wie met wie bevriend is?

<div style="display: flex; gap: 40px; align-items: center">
<Graaf :breedte="440" />
<p style="flex: 1">Zonder tekening. Schrijf het zo op dat een ander het kan lezen.</p>
</div>

<!--
ONTDEKKEN (0:03 tot 0:07). Laat het plaatje zien en geef de opdracht. In tweetallen, op papier of op het wisbordje, drie minuten.
Alleen tekst of een tabel, geen tekening. Zo'n tekening kent de klas uit B1.9 (de kaart met kruisingen). Nieuw is de vraag: hoe krijg je hem in een programma? Ik zeg nog niets over "dictionary" of "matrix".
Loop rond. Zoek drie soorten antwoorden: een lijst met paren, een regel per persoon, een tabel met kruisjes. Kies er van elke soort één om te laten zien.
Vragen die helpen: "Kan een ander dit lezen zonder het plaatje?" "Staat Sam-Noor ook als Noor-Sam in je lijst?"
-->

---
clicks: 3
---

# Wat bedacht je? Vaak is het een van deze drie

<div style="display: grid; grid-template-columns: 0.8fr 1.45fr 1.05fr; gap: 24px; margin-top: 14px; font-size: 22px">
<div v-click="1">

**Paren**

`Sam-Noor`<br>
`Sam-Daan`<br>
`Noor-Yara`<br>
`Noor-Mees`<br>
`Daan-Mees`<br>
`Yara-Lieke`<br>
`Mees-Lieke`<br>
`Lieke-Tim`

</div>
<div v-click="2">

**Per persoon**

`Sam: Noor, Daan`<br>
`Noor: Sam, Yara, Mees`<br>
`Daan: Sam, Mees`<br>
`Yara: Noor, Lieke`<br>
`Mees: Noor, Daan, Lieke`<br>
`Lieke: Yara, Mees, Tim`<br>
`Tim: Lieke`

</div>
<div v-click="3">

**Tabel met kruisjes**

<pre class="kruisjes">     Sa No Da Ya
Sam   .  x  x  .
Noor  x  .  .  x
Daan  x  .  .  .
…</pre>

</div>
</div>

<style>
.kruisjes { font-family: var(--f-mono); font-size: 20px; line-height: 1.5; background: none; padding: 0; margin: 0; white-space: pre; }
</style>

<!--
ONTDEKKEN (0:07 tot 0:09). Dit zijn de drie soorten die leerlingen meestal bedenken. Toon de vorm van de klas als die anders is.
Klik na klik één vorm. Daarna de vraag: "Zoek de vrienden van Mees. Welke vorm is het snelst?"
Bij paren moet je alle acht paren langs om Mees te zoeken (aan beide kanten). Bij "per persoon" lees je één regel. Bij de tabel lees je één rij.
Laat de klas stemmen door een hand op te steken. Zeg: de tweede en de derde vorm hebben namen, die krijgen we zo.
Een paar staat maar één keer, een regel per persoon noemt elke vriendschap twee keer. Dat komt terug bij het tellen van vakjes.
-->

---
clicks: 1
---

# Dit ken je: een graaf

<div style="display: flex; gap: 40px; align-items: center">
<Graaf :breedte="400" :markeer="$clicks >= 1 ? ['Sam', 'Noor', 'Daan'] : []" :kanten-markeer="$clicks >= 1 ? [['Sam', 'Noor'], ['Sam', 'Daan']] : []" />
<div v-click="1" style="flex: 1; font-size: 26px">

- **Knoop**: een punt, hier een persoon
- **Kant**: een lijn tussen twee knopen
- **Buren**: knopen met een kant ertussen

</div>
</div>

<!--
ONTDEKKEN (0:09 tot 0:10). Ophalen uit B1.9, daar was het een kaart met kruisingen en wegen. Eerst vragen, dan klikken: "Hoe heet zo'n tekening? Hoe heet een punt? Een lijn? En Noor en Daan, wat zijn dat van Sam?"
Na de klik aanwijzen: Sam is een knoop. De lijn Sam-Noor is een kant. Noor en Daan zijn de buren van Sam.
In B2.1 was een knoop een element van een keten, met een wijzer. Hier is een knoop een punt van de graaf; de kanten zijn de verbindingen.
De vraag van het eind van B2.3: is dit een boom? Nee. Sam, Noor, Mees en Daan vormen een kring: je kunt Mees via Noor en via Daan bereiken. In een boom kan dat niet.
Een kant heeft hier geen richting en geen gewicht. Gewichten kende B1.9; vandaag komen ze alleen terug op het werkblad voor vwo (opdracht 6).
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een graaf opschrijven als dictionary of matrix
- De opslag kiezen door vakjes te tellen
- Een graaf breedte eerst doorlopen

</Stagger>

<!--
DOELEN (0:10 tot 0:11). Bewust na de ontdekking: de leerlingen hebben net zelf drie opschrijfvormen bedacht.
Per doel noem ik het werkwoord en hoe je het laat zien (het criterium): ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: wegennetwerken, vriendschappen, het internet en routeplanners zijn grafen. In B1.9 zocht je de kortste route met de hand, in een tekening. Een programma heeft geen tekening: vandaag zie je hoe het een graaf bewaart en afloopt.
Wat er niet bij komt: kanten met een gewicht in de uitleg, kanten met een richting, en het doorlopen in de diepte.
-->

---
clicks: 3
---

# Een dictionary met een lijst als waarde

<GraafOpslag vorm="lijst" />

<!--
UITLEG stap 1 (0:11 tot 0:14). Eén nieuw idee: de waarde in een dictionary mag zelf een lijst zijn.
De sleutel is de knoop, de waarde is de lijst met zijn buren. Dat is "per persoon" van net, nu in Python.
Klik 1: Sam. "Sleutel Sam, en achter de dubbele punt de lijst met zijn buren: Noor en Daan." De kanten lichten op in de tekening.
Klik 2: Noor. Laat de klas de lijst voorzeggen vóór je klikt. Klik 3: alle rijen.
Eerder zat een dictionary in een lijst (D1.17), nu zit een lijst in een dictionary.
Verbinding: laat een leerling dezelfde kant aanwijzen in de tekening van slide 3, in deze dictionary van lijsten en straks in de matrix.
Wat staat er in de lijst van Tim? Alleen Lieke. En in de lijst van Lieke staat Tim. Elke kant staat dus twee keer.
In de vakliteratuur heet deze opslag een adjacentielijst. Dat woord noem ik één keer; wij zeggen dictionary van lijsten.
-->

---
clicks: 1
---

# Wat is vrienden["Mees"]?

<Keuze :opties="['[&quot;Noor&quot;, &quot;Daan&quot;, &quot;Lieke&quot;]', '&quot;Noor&quot;', '3', 'Een KeyError']" :goed="0" />

<!--
CONTROLE 1 (0:14 tot 0:15). Wisbordjes, tegelijk omhoog. Doel 1: een dictionary van lijsten lezen.
Goed: A. De sleutel Mees geeft de hele lijst met buren terug.
Wie B kiest, pakt alleen het eerste element: denkt dat een dictionary één waarde geeft. Laat zien dat de waarde een lijst is.
Wie C kiest, telt de buren in plaats van ze te noemen. Vraag: "En hoe kom je aan het getal 3?" (len).
Wie D kiest, denkt dat Mees niet bestaat. Wijs Mees aan op de vorige slide.
Minder dan 80% goed: klik terug naar de vorige slide en lees de regel van Mees samen.
-->

---
clicks: 3
---

# Een matrix: een 1 als er een kant is

<GraafOpslag vorm="matrix" />

<!--
UITLEG stap 2 (0:15 tot 0:18). Eén nieuw idee: dezelfde graaf als een tabel van 1 en 0. De derde vorm van zonet.
Klik 1: rij Sam. "Zeven kolommen, één per knoop. Een 1 als Sam en die knoop buren zijn: Noor en Daan." De rij licht op en de kanten ook.
Klik 2: alle rijen. Vraag: "Waar staat de 1 voor Yara en Tim? Waar staat de 0?"
Klik 3: Sam-Noor en Noor-Sam zijn allebei 1. Elke kant staat twee keer. Dat geldt ook voor de dictionary van lijsten.
Verbinding: de matrix is dezelfde graaf als de dictionary van de vorige slide en de tekening van slide 3. Een leerling wijst de kant Sam-Noor aan in alle drie.
De kolomkoppen zijn de eerste twee letters van de naam. Op het werkblad staat de volgorde van de rijen en kolommen erbij.
-->

---
clicks: 1
---

# Hoeveel enen staan er in de hele matrix?

De graaf heeft 8 kanten.

<Keuze :opties="['8', '16', '7', '49']" :goed="1" />

<!--
CONTROLE 2 (0:18 tot 0:19). Doel 1: de matrix lezen en begrijpen dat elke kant twee keer staat.
Goed: B (16). Elke kant is een 1 in twee vakjes: Sam-Noor en Noor-Sam.
Wie A kiest, telt de kanten, niet de enen: de symmetrie is nog niet gezien. Klik terug naar klik 3 van de vorige slide.
Wie C kiest, telt de knopen. Wie D kiest, telt alle vakjes (7 × 7) in plaats van de enen.
Minder dan 80% goed: tel samen de enen in de rij van Sam, Noor en Daan (2 + 3 + 2) en kijk waar de rest vandaan komt.
-->

---
clicks: 3
---

# Elke opslag is voor iets anders snel

| Vraag | Dictionary van lijsten | Matrix |
| --- | --- | --- |
| Wie zijn de buren van Noor? | <span v-click="1">lees één lijst</span> | <span v-click="1">loop een hele rij langs</span> |
| Zijn Yara en Tim buren? | <span v-click="2">zoek Tim in de lijst van Yara</span> | <span v-click="2">kijk in één vakje</span> |
| Hoeveel vakjes voor onze graaf? | <span v-click="3">elke kant twee keer: 16</span> | <span v-click="3">7 × 7 = 49</span> |

<!--
UITLEG stap 3 (0:19 tot 0:21). Eén nieuw idee: de opslag bepaalt wat snel is. Dit is de vergelijking die bij eindterm B2 hoort.
Vóór elke klik: "Wat denk je?" Laat de klas eerst zeggen, dan klikken.
Rij 1: in de dictionary staan de buren bij elkaar. In de matrix moet je alle n vakjes van de rij langs, ook de nullen.
Rij 2: in de matrix kijk je in één vakje. In de lijst zoek je tot je Tim vindt: hoogstens zoveel stappen als Yara buren heeft.
Rij 3: 8 kanten, elk bij twee knopen: 16 plekken in de lijsten. De matrix heeft voor elke knoop een rij en een kolom: 7 × 7 = 49 vakjes, waarvan 33 een 0. Wacht met de grote getallen tot de volgende slide.
-->

---
clicks: 1
---

# 1000 mensen met elk ongeveer 5 vrienden. Hoeveel vakjes?

<Keuze :opties="['Matrix 1000, lijsten 5000', 'Matrix 5000, lijsten 1&nbsp;000&nbsp;000', 'Allebei 5000', 'Matrix 1&nbsp;000&nbsp;000, lijsten 5000']" :goed="3" />

<!--
CONTROLE 3 (0:21 tot 0:22). Doel 2: kiezen met tellen.
Goed: D. De matrix heeft 1000 × 1000 = 1 000 000 vakjes, bijna allemaal 0. De lijsten hebben samen 1000 × 5 = 5000 plekken.
Wie A kiest, denkt dat de matrix één vakje per knoop heeft. Wie B kiest, draait de twee om. Wie C kiest, ziet geen verschil.
Zeg erbij: bij een netwerk met 1 miljoen mensen heeft de matrix een biljoen vakjes (1 000 000 000 000). Dat past niet in het geheugen van een gewone computer.
Waar de matrix wel wint: als bijna iedereen met iedereen verbonden is, of als je heel vaak vraagt "zijn deze twee buren?".
Minder dan 80% goed: reken 1000 × 1000 op het bord en vraag hoeveel van die vakjes een 1 bevatten.
-->

---
clicks: 4
---

# In welke ronde hoort Tim het geheim?

Sam vertelt het door. In elke ronde vertelt iedereen die het weet het aan al zijn vrienden.

<GeheimRonden />

<!--
ONTDEKKEN 2 (0:22 tot 0:25). Eerst voorspellen, dan kijken. De klas schrijft op het wisbordje in welke ronde Tim het hoort, ik tel de antwoorden. Daarna klikken.
Ik zeg waarop de klas moet letten: in welke ronde elke persoon het hoort, en wie het eerst hoort.
Klik 1 (ronde 1): Noor en Daan. Klik 2: Yara en Mees (Mees hoort het van Noor en van Daan, in dezelfde ronde). Klik 3: Lieke. Klik 4: Tim.
Goed: ronde 4. Vraag door: "Wie hoort het eerst, de buren of de buren van de buren?" De buren. Het geheim verspreidt zich laag na laag.
Een leerling verklaart wat het getal bij een knoop betekent: het aantal kanten tussen Sam en die persoon.
Let op: dit is de kortste route in aantal kanten. Met gewichten (B1.9) heb je Dijkstra nodig; hier telt elke kant even zwaar.
Vraag: "Hoe zou een computer dit bijhouden? Hij kan maar één knoop tegelijk doen." Dat is de volgende slide.
-->

---
clicks: 7
---

# In de wachtrij staat wie nog aan de beurt komt

<GraafSpoor />

<!--
VOORDOEN, hardop denken (0:25 tot 0:29). Eén klik per knoop die uit de wachtrij komt. Ik zeg elke keer dezelfde drie zinnen: "Wie is de eerste in de rij?" "Wie zijn de buren?" "Wie is nieuw?"
Begin (klik 0): "Ik begin bij Sam. Hij gaat in de wachtrij en op de lijst bezocht. Bezocht is mijn geheugen: wie ik al gezien heb."
Klik 1: "Sam komt eruit. Buren: Noor en Daan. Allebei nieuw, dus achteraan in de rij en op bezocht. Dat zijn de mensen van ronde 1."
Klik 2: "Noor is de eerste in de rij. Buren: Sam, Yara, Mees. Sam staat al bij bezocht, dus die sla ik over. Yara en Mees zijn nieuw."
Klik 3: "Daan. Buren: Sam en Mees. Mees heb ik net al gezien, via Noor. Niemand nieuw." Daarom hebben we bezocht nodig: zonder die lijst zou Mees twee keer in de rij komen.
Klik 4: "Yara. Noor is al geweest, Lieke is nieuw." Klik 5: "Mees. Noor, Daan en Lieke heb ik al." Klik 6: "Lieke. Tim is nieuw." Klik 7: "Tim. Geen nieuwe buren. De wachtrij is leeg, klaar."
Aan het eind zeg ik: de volgorde waarin ze uit de rij komen, is de volgorde van de rondes. Daarom heet dit breedte eerst: je werkt eerst de hele laag af voordat je een laag verder gaat.
Ik benoem expliciet dat nieuwe buren achteraan komen. Wie het eerst in de rij kwam, gaat het eerst eruit.
Vraagt een leerling naar de kosten van pop(0) (B2.2: n stappen): klopt, bij een grote graaf bouw je de wachtrij anders (keten met kop en staart, of deque). Bij zeven knopen merk je het niet.
-->

---
clicks: 1
---

# Na Sam en Noor: wie staat in de wachtrij?

Noem de voorste als eerste.

<Keuze :opties="['Yara, Mees, Daan', 'Daan, Yara, Mees', 'Noor, Daan, Yara', 'Daan, Mees, Yara']" :goed="1" />

<!--
CONTROLE 4 (0:29 tot 0:30). Doel 3. De buren van Noor staan in de dictionary in de volgorde Sam, Yara, Mees.
Goed: B. Na Sam: Noor, Daan. Noor eruit, Yara en Mees achteraan: Daan, Yara, Mees.
Wie A kiest, zet nieuwe knopen vooraan: dat is een stapel, geen wachtrij. Terug naar de vraag van het begin van de les.
Wie C kiest, laat Noor in de rij staan: die is er al uit. Wie D kiest, draait de volgorde van de buren om: kijk in de lijst van Noor.
Minder dan 80% goed: klik de vorige slide terug naar klik 2 en vul de rij samen opnieuw.
-->

---
clicks: 2
---

# Nu zelf: de volgorde vanaf Tim, daarna vanaf Yara

<div style="display: flex; gap: 40px; align-items: flex-start">
<Graaf :breedte="380" />
<div style="flex: 1; font-size: 24px">

Opdracht 1 op het werkblad.

<div v-click="1" style="margin-top: 22px">

**Vanaf Tim**
`Tim, Lieke, Yara, Mees, Noor, Daan, Sam`

</div>
<div v-click="2" style="margin-top: 22px">

**Vanaf Yara**
`Yara, Noor, Lieke, Sam, Mees, Tim, Daan`

</div>
</div>
</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:30 tot 0:35). Werkblad opdracht 1: een tabel met kolommen "uit de wachtrij", "nieuwe buren", "wachtrij daarna".
Ik doe: de eerste regel vanaf Tim op het bord. Wij doen: de klas zegt de rest voor, ik schrijf. Jij doet: Yara, alleen.
Na Yara op het wisbordje: de volgorde van alle zeven namen. Daarna klik 2. Klik 1 toont de volgorde vanaf Tim; laat die pas zien na het samen doen.
Wie "Yara, Noor, Sam, Mees, Lieke ..." schrijft, pakt de buren in alfabetische volgorde of kiest zelf een volgorde: de volgorde van de lijst in de dictionary telt, en nieuwe knopen komen achteraan.
Wie Daan te vroeg zet, heeft Mees of Sam te vroeg uit de wachtrij gehaald. Laat de tabel nalopen.
Minder dan 80% goed: nog één keer samen vanaf Tim, regel voor regel, voor het zelfstandig werken.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Opdracht 2, 4a, 4b; vwo ook 3c
- De eerste twee minuten werk je alleen
- Vast? Hulpkaart, dan buur, dan ik
- Klaar? Opdracht 7

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Ik kijk mee. De rest is huiswerk.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 4 en 5 goed gingen.
Ik zeg de zes punten: wat (de opdrachten per route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7, vwo eerst 4c).
Wie bij controle 4 of 5 onder de balk zat, werkt eerst met mij aan opdracht 2a.
Tijdsindeling, alles op papier en zonder computer. Havo: opdracht 2 (5 minuten: lijsten 2, matrix 3), 4a en 4b (5: een eigen tabel van acht regels). Vwo: opdracht 2 (4), 4a en 4b (4), 3c (2).
Ik loop eerst langs de leerlingen die bij controle 1 tot en met 5 twijfelden en vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
Huiswerk: havo 3a, 3b, 5a en 5b; vwo 3a, 3b, 5 en 6. Opdracht 5 heeft een computer nodig.
-->

---

# Laat zien wat je meeneemt

<div style="display: flex; gap: 36px; align-items: center">
<div style="flex: 1">

1. Schrijf deze graaf als dictionary van lijsten
2. Dictionary van lijsten of matrix? 10 000 mensen, 20 vrienden
3. Breedte eerst vanaf Eva: welke volgorde?
4. Wat snap je nog niet?

</div>
<Graaf
  :breedte="340"
  :knopen="[{ naam: 'Eva', x: 50, y: 150 }, { naam: 'Bo', x: 150, y: 150 }, { naam: 'Fenna', x: 250, y: 70 }, { naam: 'Ravi', x: 250, y: 230 }]"
  :kanten="[['Eva', 'Bo'], ['Bo', 'Fenna'], ['Bo', 'Ravi'], ['Fenna', 'Ravi']]"
/>
</div>

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Vraag 1 (doel 1): {"Eva": ["Bo"], "Bo": ["Eva", "Fenna", "Ravi"], "Fenna": ["Bo", "Ravi"], "Ravi": ["Bo", "Fenna"]}. De volgorde in een lijst mag anders zijn.
Vraag 2 (doel 2): elke gebruiker heeft ongeveer 20 vrienden; zeg dat erbij. Met de rekensom: lijsten. De matrix heeft 10 000 × 10 000 = 100 000 000 vakjes, de lijsten samen 10 000 × 20 = 200 000 plekken.
Vraag 3 (doel 3): Eva, Bo, Fenna, Ravi. Eva's enige buur is Bo. Bo heeft Fenna en Ravi als nieuwe buren, in die volgorde.
Ik sorteer de briefjes na de les op vraag 3 en noteer per antwoord het percentage. Wie die fout heeft, krijgt opdracht 4 van het werkblad nog een keer als huiswerk. Is minder dan 80% goed, dan begin ik B2.5 met één wisbordvraag over de volgorde uit de wachtrij.
-->

---
layout: end
---

# Welke opslag kies je wanneer?

Volgende les: de juiste datastructuur kiezen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op B2.5. Vandaag vergeleken we twee opslagvormen voor één soort gegevens. Volgende les kiezen we tussen alle structuren die je nu kent: lijst, keten, dictionary, stapel, wachtrij, boom en graaf. Met tellen, en met de vraag welke vorm je gegevens hebben.
-->
