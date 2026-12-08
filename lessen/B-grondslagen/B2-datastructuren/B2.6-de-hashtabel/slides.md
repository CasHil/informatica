---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B2.6 De hashtabel"
info: Informatica vwo, domein B Grondslagen, subdomein B2 Datastructuren.
layout: cover
transition: slide-left
---

# Direct op de goede plek

De hashtabel

<!--
Les B2.6, alleen vwo. Vorige les: B2.5 De juiste datastructuur kiezen. Daarna: B3.1.
Klaarleggen: wisbordjes en stiften, werkblad B2.6 (één per leerling, met de tabel met lettercodes), exit-tickets.
Bedien de interactieve slides in het venster dat de klas ziet.
-->

---
clicks: 1
---

# Bij welke bewerking is een dictionary veel sneller?

<Keuze :opties="['Opvragen op index', 'Voorin invoegen', 'Zoeken op naam', 'Toevoegen, plek maakt niet uit']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B2.5, de kostentabel bij n = 10 000.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed: C. Zoeken op naam kost in een lijst hoogstens 10 000 stappen en in een dictionary 1.
Wie A kiest, kijkt naar de lijst, niet naar het verschil: opvragen op index is bij een lijst al 1 stap, en een dictionary kan het niet. Wie B kiest, verwart de dictionary met de keten: voorin invoegen kost bij de keten 2 en bij de lijst 10 001, en een dictionary kan het niet. Wie D kiest, ziet niet dat toevoegen overal maar 1 of 2 stappen kost.
Vervolgvraag: "Hoe kan een dictionary een naam vinden zonder alle namen langs te lopen?" Dat is vandaag het raadsel. In B2.5 hebben we dat aangenomen.
Ophaalvraag uit een eerdere unit, mondeling (B1.2): "Lineair zoeken in een lijst van tien namen: hoeveel vergelijkingen in het ergste geval, en gemiddeld?" (tien, en ongeveer vijf). Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het herhalen.
Traceervraag op het wisbordje: totaal = 0, for getal in [3, 4]: totaal = totaal + getal, print(totaal % 5). Antwoord 2. Wie 7 schrijft, vergeet de rest bij delen; wie dit niet kan, is nog niet klaar voor de code van slide 7.
-->

---

# Verzin een regel: van naam naar vakje

Dezelfde naam, altijd hetzelfde vakje. Zo min mogelijk namen in één vakje.

<RegelDemo />

<!--
ONTDEKKEN (0:03 tot 0:08). Het spel. Op het bord of op de slide staan tien namen en tien vakjes, 0 tot en met 9. Elke naam moet zonder zoeken in één vakje komen.
In tweetallen, vier minuten, op papier. De regel moet een getal van 0 tot en met 9 geven voor elke naam. Rekenen mag.
Doel: zo min mogelijk namen in het drukste vakje. Wie klaar is, telt dat getal en schrijft het boven zijn regel.
Loop rond. Verwachte regels: aantal letters, eerste letter, letters optellen. Ik zeg nog niets over een hashfunctie.
Vraag aan een paar tweetallen: "Wat is jullie regel, en hoeveel namen zitten in je drukste vakje?" Schrijf de getallen op het bord.
-->

---
clicks: 3
---

# Welke regel laat de minste namen botsen?

<RegelDemo />

<!--
ONTDEKKEN (0:08 tot 0:11). Drie regels, één per klik. Vóór elke klik: "Wat denk je dat het drukste vakje wordt?"
Ik zeg waarop de klas moet letten: hoeveel namen in het drukste vakje zitten.
Klik 1, aantal letters: vakje 4 krijgt vijf namen (Iris, Finn, Roos, Luuk, Daan). Gemiddeld 2,4 vergelijkingen per naam.
Klik 2, eerste letter: drukste vakje 9 met drie namen (Iris, Sam, Sem). Gemiddeld 1,4.
Klik 3, som van de lettercodes, laatste cijfer: nergens meer dan twee. Gemiddeld 1,2.
Vraag: "Waarom doet de derde het beter?" Elke letter telt mee, dus namen die op elkaar lijken (Sam en Sem) komen toch uiteen: Sam gaat naar 9, Sem naar 3.
Een lijst van tien namen kost gemiddeld 5,5 vergelijkingen. Zelfs de slechtste regel is beter dan zoeken in een lijst.
Een leerling zegt de ontdekking in eigen woorden: "Als de regel de namen goed spreidt, hoef je maar in één vakje te kijken."
-->

---
layout: statement
build: words
---

# Een <Marker>hashfunctie</Marker> stuurt elke naam naar één vakje

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking krijgt een naam. Een vakje heet bij ons een emmer, want er kunnen meer namen in. Twee namen in één emmer is een botsing.
Zo werkt een dictionary van binnen. De naam van de tabel is hashtabel.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De emmer van een naam uitrekenen
- Uitleggen wat een botsing is
- Verklaren waarom zoeken meestal 1 stap kost

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Bewust na de ontdekking.
Per doel noem ik het werkwoord en hoe je het laat zien (het criterium): ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: elke dictionary in Python, elke database-index en veel zoekfuncties werken zo. Wie dit begrijpt, begrijpt ook waarom een dictionary soms toch traag is, en waarom een lijst geen sleutel mag zijn.
Wat er niet bij komt: de hashfuncties die Python echt gebruikt, hoe Python een botsing oplost (dat doet hij net anders), en bewijzen over gemiddelde kosten.
-->

---
clicks: 9
---

<script setup>
const code = `sleutel = "Sem"
totaal = 0
for letter in sleutel:
    totaal = totaal + ord(letter)
print(totaal % 10)`
const stappen = [
  { regel: 1, vars: { sleutel: '"Sem"' }, zeg: 'De sleutel is Sem.' },
  { regel: 2, vars: { totaal: 0 }, zeg: 'Ik begin met totaal 0.' },
  { regel: 3, vars: { letter: '"S"' }, zeg: 'Eerste letter: S.' },
  { regel: 4, vars: { totaal: 83 }, zeg: 'ord geeft de code van de letter: S is 83. Totaal wordt 83.' },
  { regel: 3, vars: { letter: '"e"' }, zeg: 'Tweede letter: e.' },
  { regel: 4, vars: { totaal: 184 }, zeg: 'e is 101. 83 plus 101 is 184.' },
  { regel: 3, vars: { letter: '"m"' }, zeg: 'Derde letter: m.' },
  { regel: 4, vars: { totaal: 293 }, zeg: 'm is 109. 184 plus 109 is 293.' },
  { regel: 5, uit: '3', zeg: '293 gedeeld door 10 geeft rest 3. Sem gaat naar emmer 3.' },
]
</script>

# Zo rekent de computer de emmer uit

<CodeSpoor :code="code" :stappen="stappen" />

<!--
UITLEG stap 1 en VOORDOEN (0:13 tot 0:17). Eén nieuw idee: de hashfunctie is een som van lettercodes en een rest bij delen.
Nieuw: ord(letter) geeft het nummer van een teken. S is 83, e is 101, m is 109. Dat is een vaste code (C4.4); we gebruiken hem alleen als getal. De rest bij delen (%) kennen ze uit D1.4.
Ik loop de code regel voor regel na en zeg de waarden van letter en totaal hardop. Haakt een leerling af, dan klik ik terug en vraag ik: "Wat is het totaal nu?"
Verbinding: elke regel van de code is een stap van de regel uit het spel: letters optellen, dan de rest bij delen.
Ik zeg bij elke ronde: "Welke letter? Wat is de code? Wat is het totaal?"
Klik 9: "Totaal 293. Rest bij delen door 10: 3. Sem gaat naar emmer 3." Het getal 10 is het aantal emmers; met % komt er altijd een getal van 0 tot en met 9 uit, dus altijd een emmer die bestaat.
Ik zeg: dezelfde naam geeft altijd hetzelfde getal. Dat is wat we nodig hebben om hem straks terug te vinden. Sam is 289, dus emmer 9; Sem is 293, dus emmer 3: bijna dezelfde naam, andere emmer.
-->

---
clicks: 1
---

# Welke emmer krijgt Eva bij 10 emmers?

E = 69, v = 118, a = 97.

<Keuze :opties="['3', '4', '28', '284']" :goed="1" />

<!--
CONTROLE 1 (0:17 tot 0:18). Wisbordjes, tegelijk omhoog. Doel 1.
Goed: B. 69 + 118 + 97 = 284. 284 gedeeld door 10 geeft rest 4.
Wie D kiest, vergeet de rest bij delen: het totaal is geen emmer. Wie A kiest, telt de letters: dat was de eerste regel uit de ontdekking. Wie C kiest, deelt door 10 en neemt de uitkomst (28) in plaats van de rest.
Minder dan 80% goed: Sem nog één keer, maar nu zonder animatie op het bord; de klas zegt de som voor.
-->

---
clicks: 5
---

# Twee namen in dezelfde emmer noem je een botsing

<Hashtabel modus="vullen" />

<!--
UITLEG stap 2 (0:18 tot 0:22). Eén nieuw idee: een botsing, en emmers lossen die op.
Klik 0: "Vijf namen staan er al in: Jesse in 6, Iris in 7, Sam in 9, Eva in 4, Finn in 5. Wat doet Lieke?"
Klik 1: "Lieke: 76 + 105 + 101 + 107 + 101 is 490. Rest 0. Emmer 0 is leeg, erin."
Klik 2: "Sem: 293, emmer 3. Leeg, erin."
Klik 3: "Roos: 419, emmer 9. Daar zit Sam al. Wat nu? Een emmer is een lijstje: Roos komt erachter. Dit is een botsing, en niemand gaat verloren."
Klik 4: "Luuk: 417, emmer 7. Daar zit Iris. Weer een botsing: Luuk komt achter Iris."
Klik 5: "Daan: 372, emmer 2. Leeg."
Ik benadruk dat een emmer meer dan één naam mag bevatten. Dat is het hele idee, anders raken we de naam kwijt.
-->

---
clicks: 3
---

# Zoeken: eerst rekenen, dan één emmer bekijken

<Hashtabel modus="zoeken" />

<!--
UITLEG stap 2, vervolg (0:22 tot 0:25). Zoeken gaat precies zoals invoegen: reken de emmer uit, en kijk alleen daar.
Klik 1: "Luuk. Dezelfde som als net: 417, emmer 7. Daar staan Iris en Luuk. Iris is het niet, Luuk wel: twee vergelijkingen."
Klik 2: "Nina. De som is 390, rest 0, emmer 0. Daar staat Lieke. Dat is Nina niet. Meer staat er niet: Nina zit er niet in. Eén vergelijking."
Klik 3: "Jip. Rest 1. Emmer 1 is leeg: Jip zit er niet in, nul vergelijkingen."
Ik zeg: we hebben nooit de andere emmers bekeken. Dat is de truc: de hashfunctie vertelt waar je moet kijken.
Vraag: "Hoeveel namen had de tabel? Tien. Hoeveel hebben we vergeleken? Twee, één, nul."
-->

---
clicks: 1
---

# Je zoekt Roos in de tabel. Hoeveel namen vergelijk je?

<Hashtabel modus="zoeken" :at="9" :zonder-tekst="true" />

<Keuze :opties="['2', '1', '10', '9']" :goed="0" />

<!--
CONTROLE 2 (0:25 tot 0:26). Doel 2. Wisbordjes, tegelijk omhoog. Roos staat in emmer 9, achter Sam.
Goed: A. Emmer 9 bevat Sam en Roos. Sam is het niet, Roos wel: 2 vergelijkingen.
Wie B kiest, ziet de botsing niet en denkt dat het altijd 1 is. Wie C kiest, loopt alle namen langs. Wie D kiest, verwart het emmernummer met het aantal vergelijkingen.
Minder dan 80% goed: Roos samen op het bord: eerst rekenen, dan alleen emmer 9 bekijken.
-->

---
clicks: 3
---

# Hoe voller een emmer, hoe trager het zoeken

| Situatie | Namen per emmer | Vergelijkingen gemiddeld |
| --- | --- | --- |
| <span v-click="1">Functie die altijd 0 geeft, 1000 namen</span> | <span v-click="1">1000</span> | <span v-click="1">ongeveer 500</span> |
| <span v-click="2">Goede functie, 1000 namen, 10 emmers</span> | <span v-click="2">ongeveer 100</span> | <span v-click="2">ongeveer 50</span> |
| <span v-click="3">Goede functie, 1000 namen, 1000 emmers</span> | <span v-click="3">gemiddeld 1</span> | <span v-click="3">tussen 1 en 2</span> |

<!--
UITLEG stap 3 (0:26 tot 0:28). Eén nieuw idee: de snelheid hangt af van hoe goed de namen over de emmers verdeeld zijn.
In een emmer met k namen zoek je gemiddeld halverwege, dus (k + 1) gedeeld door 2 vergelijkingen: 500,5 bij 1000 namen en 50,5 bij 100.
Vóór elke klik: "Wat denk je dat er in de laatste kolom komt?" Ik zeg waarop de klas moet letten: het aantal namen per emmer. Een leerling verklaart waarom rij 3 het snelst is.
Verbinding: de 1 uit de kostentabel van B2.5 is het gemiddelde aantal namen per emmer.
Rij 1: de hashfunctie "altijd 0" stuurt alles naar emmer 0. Dan is de tabel een lijst en zoeken kost hoogstens n.
Rij 2: goede spreiding, maar te weinig emmers.
Rij 3: gemiddeld één naam per emmer. Ik zeg eerlijk: ook een goede functie geeft niet precies één naam per emmer. Sommige emmers blijven leeg, in andere zitten er twee of drie. Onze tien namen in tien emmers kwamen op 1,2. Het blijft een klein, vast getal, hoe groot de tabel ook is. Dat noemde B2.5 "1 stap".
Daarom laat Python de tabel van een dictionary groeien zodra hij ongeveer twee derde vol is. Dan krijgt elke sleutel een nieuwe plek (opdracht 6).
Python lost botsingen net anders op dan ons lijstje per emmer en gebruikt een andere hashfunctie. Het idee is hetzelfde.
De 1 in de kostentabel van B2.5 is dus het gewone geval bij een goede functie en een niet te volle tabel. In het ergste geval (alles botst) is het n.
-->

---
clicks: 1
---

# Wat maakt zoeken in een dictionary traag?

<Keuze :opties="['Een lange sleutel', 'Veel lege emmers', 'Sleutels die op elkaar lijken', 'Veel sleutels in dezelfde emmer']" :goed="3" />

<!--
CONTROLE 3 (0:28 tot 0:29). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: D. Veel sleutels in één emmer betekent veel vergelijkingen.
Wie A kiest, denkt dat de hashfunctie van een lange sleutel traag is; dat kost wat rekentijd, maar geen vergelijkingen. Wie B kiest, ziet dat lege emmers niets kosten (je kijkt er niet naar). Wie C kiest, vergeet dat Sam en Sem in verschillende emmers kwamen: dat hoeft dus niet.
Minder dan 80% goed: terug naar de tabel van de vorige slide, rij 1 en rij 3.
-->

---
clicks: 2
---

# Nu zelf: zes namen in een tabel met 7 emmers

Opdracht 1. Eerst Bo samen: B = 66, o = 111, samen 177. De rest bij 7 is 2.

<div v-click="1" style="margin-top: 20px; font-size: 24px">

Bo 2 · Ravi 3 · Kai 4 · Mila 2 (botsing) · Fenna 5 · Lars 3 (botsing)

</div>
<div v-click="2" style="margin-top: 16px; font-size: 24px">

Lars zoeken: in emmer 3 staan Ravi en Lars. **2 vergelijkingen**.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:29 tot 0:35). Werkblad opdracht 1, met de tabel met lettercodes. Zeven emmers, 0 tot en met 6.
Ik doe: Bo. "Codes opzoeken: 66 en 111. Samen 177. 177 gedeeld door 7 is 25, rest 2. Emmer 2." Wij doen: Ravi (82, 97, 118, 105: 402, rest 3) en Kai (75, 97, 105: 277, rest 4).
Jij doet: Mila (387, rest 2: botsing met Bo), Fenna (488, rest 5) en Lars (402, rest 3: botsing met Ravi). Let op: Ravi en Lars hebben dezelfde som door toeval: een leuk voorbeeld van een botsing.
CONTROLE 4: op het wisbordje "emmer en aantal vergelijkingen" voor Lars: 3 en 2. Laat klik 1 en klik 2 pas na het schrijven zien.
Wie 1 vergelijking schrijft, ziet Ravi niet staan: Lars is na Ravi in de emmer gezet. Wie een andere emmer heeft, rekent mis: let op de som van 76 + 97 + 114 + 115.
Minder dan 80% goed: Lars samen op het bord.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Basis: opdracht 2, 3
- Verdieping: opdracht 2, 3c, 3d, 5
- De eerste twee minuten werk je alleen
- Vast? Hulpkaart, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 7. Ik kijk mee.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 2, 3 en 4 goed gingen.
Ik zeg de zes punten: wat (de opdrachten per route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7).
Wie bij controle 2, 3 of 4 onder de balk zat, werkt eerst met mij aan opdracht 2.
Alles op papier, een rekenmachine mag. Basis: opdracht 2 (zes namen in 7 emmers, drie sommen staan er al) 5 minuten, 3a en 3b 3 minuten, 3c en 3d 2 minuten. Verdieping: opdracht 2 (4 minuten), 3c en 3d (2 minuten), 5 (4 minuten).
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
Huiswerk, met een computer voor opdracht 4 en 6d. Basis: 4a, 4b en 6a tot en met 6c. Verdieping: 3a, 3b, 4 en 6.
-->

---

# Laat zien wat je meeneemt

1. Lot (L = 76, o = 111, t = 116): welke emmer bij 7 emmers?
2. Wat is een botsing, en wat doet de tabel ermee?
3. Waarom zoekt een dictionary meestal in 1 stap, en wanneer niet?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Vraag 1 (doel 1): 76 + 111 + 116 = 303. 303 gedeeld door 7 is 43, rest 2 (7 × 43 = 301). Emmer 2.
Vraag 2 (doel 2): twee sleutels die dezelfde emmer krijgen. De tabel zet ze allebei in die emmer en vergelijkt bij zoeken één voor één.
Vraag 3 (doel 3): de hashfunctie vertelt direct welke emmer; daar staan maar een paar sleutels. Het is traag als bijna alle sleutels in één emmer zitten (slechte functie of te volle tabel).
Ik sorteer de briefjes na de les op vraag 3 en noteer per antwoord het percentage. Wie alleen "de hashfunctie" schrijft zonder "wanneer niet", krijgt opdracht 3d terug als huiswerk. Is minder dan 80% goed, dan begin ik B3.1 met één wisbordvraag over wanneer zoeken in een dictionary meer dan 1 stap kost.
-->

---
layout: end
---

# Een dictionary rekent zijn emmer uit

Einde van B2

<!--
AFSLUITING (0:49 tot 0:50). Terugblik op B2: lijst, keten, stapel, wachtrij, boom, graaf en nu de hashtabel. Elk met zijn eigen manier van zoeken en zijn eigen kosten.
De hashtabel zoekt het snelst, maar kent geen volgorde. De zoekboom (B2.3) zoekt iets trager en houdt alles gesorteerd. Er is dus ook hier geen beste structuur (B2.5).
Volgende les: B3.1, toestanden en overgangen.
-->
