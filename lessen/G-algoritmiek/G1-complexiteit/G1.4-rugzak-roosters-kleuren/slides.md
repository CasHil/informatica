---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "G1.4 Rugzak, rooster en kleuren: meer moeilijke problemen"
info: Informatica havo/vwo, keuzethema G Algoritmiek, berekenbaarheid en logica, subdomein G1 Complexiteit.
layout: cover
---

# Rugzak, rooster en kleuren

Hoe weet je dat het niet beter kan?

<!--
Les G1.4. Vorige les: het handelsreizigersprobleem (G1.3). Volgende les: heuristieken, snel een oplossing die goed genoeg is (G1.5).
Klaarleggen: wisbordjes en stiften, werkblad G1.4 (één per leerling, met de figuren), exit-tickets.
-->

---
clicks: 1
---

# n wordt 1 groter. Wat doet 2ⁿ?

<Keuze :opties="['Eén stap erbij', 'n stappen erbij', 'Twee keer zoveel stappen', 'Het blijft gelijk']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit G1.1 en G1.3: alles proberen groeit exponentieel.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Daarna klik ik.
Goed: C. 2ⁿ⁺¹ is twee keer 2ⁿ. Wie A kiest, denkt aan lineaire groei; wie B kiest, aan kwadratisch.
Mondeling erachteraan: "Welk probleem uit de vorige les had zoveel mogelijkheden?" (alle routes van de handelsreiziger).
Tweede vraag mondeling, uit B1.3: "Hoeveel vergelijkingen heeft binair zoeken hoogstens nodig in 1000 getallen?" (tien). Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
Gaat dit mis, dan reken ik 2, 4, 8, 16 op het bord door: het wordt straks de kern van de les.
-->

---
class: cols-2-slide
---

# Je rugzak mag 10 kilo wegen

Haal zoveel mogelijk punten. Schrijf op wat je meeneemt, met kilo's en punten.

<div class="cols-2">
<div>

| voorwerp | kg | punten |
| --- | --- | --- |
| tent | 4 | 9 |
| slaapzak | 3 | 7 |
| kookset | 2 | 5 |
| eten | 3 | 8 |

</div>
<div>

| voorwerp | kg | punten |
| --- | --- | --- |
| waterfles | 2 | 6 |
| regenjas | 1 | 4 |
| camera | 1 | 5 |
| boek | 2 | 3 |

</div>
</div>

<!--
ONTDEKKEN (0:03 tot 0:06). Tweetallen, drie minuten, op papier of in het schrift. Ze schrijven op wat ze meenemen en hoeveel punten dat is.
Ik zeg niets over een aanpak. Ik loop rond en kijk wie systematisch werkt en wie gokt.
Aan het eind houdt elk tweetal het wisbordje met het aantal punten omhoog. Ik schrijf de hoogste score op het bord (de beste is 30, dat weet de klas nog niet).
-->

---

# Is jouw rugzak de beste?

<RugzakDemo />

<!--
ONTDEKKEN (0:06 tot 0:10). Ik bedien dit in het venster dat de klas ziet.
Eerst de rugzak van het tweetal met de hoogste score: ik klik de voorwerpen aan, we zien gewicht en waarde.
Dan de vraag: "Hoe weet je zeker dat er niets beters is?" De klas antwoordt. Ik verwacht: "Alles proberen."
Ik laat ook zien dat de tent de meeste punten heeft, maar niet in de beste rugzak zit. Ik klik op "Toon de beste": 30 punten (slaapzak, eten, waterfles, regenjas, camera).
Ik vraag: "Hoeveel rugzakken zijn er eigenlijk?" en ga naar de volgende slide.
-->

---
clicks: 7
---

# Elk voorwerp: erin of eruit

<Combinaties :basis="2" woord="voorwerpen" kandidaat="rugzakken" :ns="[1, 2, 3, 8, 20, 40, 60]" />

<!--
ONTDEKKEN (0:10 tot 0:12). De klas voorspelt eerst, daarna klik ik. Bij elke rij vraag ik: "Hoeveel rugzakken, denk je?"
Klik 1 tot 3: 2, 4, 8. Elk voorwerp verdubbelt het aantal. Ik vraag: "Waarom verdubbelt het?" (erin of eruit).
Klik 4: 8 voorwerpen, 256 rugzakken: dat was onze rij. Klik 5: 20 voorwerpen, ruim een miljoen.
Klik 6 en 7: bij 40 voorwerpen duurt het 18 minuten en bij 60 voorwerpen 37 jaar, bij een miljard rugzakken per seconde.
Ik zeg waar de klas op let: wat het getal doet bij elk voorwerp erbij. Een leerling verklaart waarom het verdubbelt.
Ik zeg: "Een echte verhuizer heeft honderden spullen." De ontdekking: wie geen slimmere manier kent, moet alles proberen, en dat groeit met 2ⁿ.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een oplossing nakijken en de stappen tellen
- Uitrekenen hoeveel mogelijke oplossingen er zijn
- Een situatie indelen als rugzak of kleuren

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na het rugzakspel: de klas heeft het idee zelf gevonden.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Daar kom ik bij de controlemomenten en het exit-ticket op terug.
Waarom dit ertoe doet: roosters, routes en planningen zijn bijna altijd van dit type. Wie het herkent, weet dat er geen kant-en-klare snelle truc is en kiest een andere aanpak (volgende les).
Het woord kandidaat: elke rugzak die je zou kunnen kiezen, is een kandidaat.
-->

---

# Eén rugzak nakijken kost weinig werk

```python {all|4-7|8-10}{lines:true}
def controleer(keuze):
    gewicht = 0
    waarde = 0
    for i in range(len(keuze)):
        if keuze[i] == 1:
            gewicht = gewicht + gewichten[i]
            waarde = waarde + waarden[i]
    if gewicht > 10:
        return -1
    return waarde
```

<!--
UITLEG stap 1 en VOORDOEN (0:13 tot 0:16). Eén nieuw idee: een kandidaat nakijken kost n stappen. De lijsten gewichten en waarden zijn de kolommen van slide 3; keuze is een lijst van nullen en enen (1 is meenemen).
Ik denk hardop, per klik:
Klik 1 (regel 4 tot 7), met na elk voorwerp gewicht en waarde hardop: "Ik loop één keer langs alle voorwerpen. Bij elk vraag ik: neem ik het mee? Zo ja, dan tel ik de kilo's en de punten erbij. Acht voorwerpen, acht keer kijken. Dat zijn n stappen."
Klik 2 (regel 8 tot 10): "Dan één vraag: is het te zwaar? Ja: min 1, de rugzak telt niet. Nee: dan geef ik de punten terug."
Voorbeeld: keuze = [0, 1, 0, 1, 1, 1, 1, 0] geeft 30. Ik zeg erbij: nakijken is dus snel, ook bij 1000 voorwerpen (1000 stappen). Het probleem is het zoeken van de beste.
CONTROLE 1 (wisbordje, doel 1): "Is '30 punten' een kandidaat van het rugzakprobleem, ja of nee?" Goed: nee, de lijst met gekozen voorwerpen is de kandidaat en 30 is de waarde ervan.
-->

---
clicks: 1
---

# Past deze rugzak? Tent, eten, waterfles, regenjas, boek

<Keuze :opties="['Ja, hij weegt 10 kg', 'Nee, hij weegt 12 kg', 'Ja, hij weegt 9 kg', 'Nee, hij weegt 11 kg']" :goed="1" />

<!--
CONTROLE 2 (0:16 tot 0:17), doel 1. De klas houdt de wisbordjes tegelijk omhoog, daarna klik ik.
Goed: B. 4 + 3 + 2 + 1 + 2 = 12 kg, dus te zwaar. De functie geeft -1.
Wie A of C kiest, rekent verkeerd of vergeet een voorwerp: dan rekenen we samen na, voorwerp voor voorwerp.
Wie D kiest, vergeet één voorwerp. Heeft minder dan 80% het goed, dan doen we nog één kandidaat samen (slaapzak, kookset, eten, boek: 10 kg, 23 punten).
Daarna vraag ik: "Hoeveel stappen kostte dit nakijken?" (vijf voorwerpen aangevinkt, acht om langs te lopen: n).
-->

---
clicks: 1
---

# Dertig voorwerpen. Hoeveel rugzakken zijn er?

<Keuze :opties="['60', '900', 'Ongeveer een miljoen', 'Ongeveer een miljard']" :goed="3" />

<!--
CONTROLE 3 (0:17 tot 0:18), doel 2. De klas gebruikt de wisbordjes, daarna klik ik.
Goed: D. 2³⁰ = 1 073 741 824, ruim een miljard. Bij 20 voorwerpen was het ruim een miljoen; tien erbij is 1024 keer zoveel.
Wie A kiest, telt 2 × 30 (verdubbelen en optellen verward). Wie B kiest, rekent 30 × 30. Wie C kiest, noemt het getal van 20 voorwerpen op slide 5.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 5 en doe ik drie klikken: elk voorwerp verdubbelt.
-->

---
clicks: 8
---

# Buren mogen niet dezelfde kleur hebben

<KleurStappen />

<!--
UITLEG stap 2 en VOORDOEN (0:18 tot 0:23). Eén nieuw idee: kleuren. Regel: twee knopen met een kant ertussen krijgen een andere kleur. Knopen en kanten kennen ze uit B1.9.
Eerst op papier (werkblad opdracht 1a, figuur 1): tweetallen, twee minuten, drie kleuren, probeer zonder botsingen. Ik houd het kort: wie niet slaagt, probeert het nog een keer tijdens het voordoen.
Daarna klik ik het voor, met dezelfde zin bij elke knoop: "Welke buren hebben al een kleur? Welke kleuren zijn nog over?"
Klik 1: D, vier buren, begin bij de lastigste. Klik 2: A mag geen 1. Klik 3 tot 6: er is steeds één kleur over. Klik 7: C mag 1 of 3, ik kies. Klik 8: nul botsingen.
Vraag aan de klas na klik 8: "Hoeveel kleuren had ik nodig?" Drie. Kan het met twee? Nee: A, B en D zijn alle drie elkaars buur.
-->

---
clicks: 1
---

# Klopt deze kleuring?

<KleurGraaf :knopen="[{id:'A',x:60,y:170},{id:'B',x:180,y:60},{id:'C',x:180,y:280},{id:'D',x:310,y:170},{id:'E',x:430,y:60},{id:'F',x:430,y:280},{id:'G',x:560,y:170},{id:'H',x:310,y:300}]" :kanten="[['B','E'],['C','H'],['B','D'],['A','C'],['A','H'],['A','D'],['A','B'],['E','F'],['D','F'],['E','G'],['D','E'],['F','G']]" :kleur="{A:2,B:3,C:1,D:1,E:2,F:3,G:1,H:2}" :breedte="460" :hoogte="252" :vb-breedte="620" :vb-hoogte="340" :toon-botsing="$clicks > 0" />

<Keuze :opties="['Ja, die klopt', 'Nee, er zijn twee botsingen', 'Nee, er is één botsing', 'Eerst alles proberen']" :goed="2" />

<!--
CONTROLE 4 (0:23 tot 0:24), doel 1. De klas gebruikt de wisbordjes, daarna klik ik. De tekening toont de botsing pas na de klik: de klas moet hem zelf vinden.
Goed: C. A en H zijn buren en hebben allebei kleur 2. De andere elf kanten zijn goed.
Wie D kiest, denkt dat nakijken even moeilijk is als zoeken: dat is precies de misvatting. Nakijken is één keer langs alle kanten (12 stappen).
Wie A kiest, kijkt niet bij elke kant. Wie B kiest, telt een kant dubbel.
Na de klik maakt iedereen werkblad opdracht 1c (figuur 2), een minuut. Daar is het knoop H, kleur 3.
-->

---
clicks: 7
---

# Elke knoop: één van drie kleuren

<Combinaties :basis="3" woord="knopen" kandidaat="kleuringen" :ns="[1, 2, 3, 8, 20, 30, 40]" />

<!--
UITLEG stap 2, vervolg (0:24 tot 0:26). De klas voorspelt, daarna klik ik. Het patroon is hetzelfde als bij de rugzak, maar nu gaat het keer drie per knoop.
Klik 4: onze puzzel met 8 knopen heeft 6561 kleuringen, waarvan er maar 12 goed zijn (twee verschillende, elk met de kleuren op 6 manieren verwisseld). Ik vraag: "Hoe vind je er een goede tussen?"
De klas let op wat het getal doet bij elke knoop erbij; een leerling verklaart waarom het keer drie gaat.
Klik 5 tot 7: bij 20 knopen duurt het drie seconden, bij 30 knopen ruim twee dagen en bij 40 knopen bijna vier eeuwen. Dezelfde les als bij de rugzak: nakijken is snel, alles proberen niet.
Toepassing op het wisbordje: "Vier knopen met drie kleuren: hoeveel kleuringen zijn dat?" Goed: 81, want 3⁴ = 81.
-->

---
clicks: 3
---

# Een rooster is een kleurprobleem

<RoosterKleuren />

<!--
UITLEG stap 3 (0:26 tot 0:29). Eén nieuw idee: een rooster is een vermomd kleurprobleem.
Voor de klik: "Zes toetsen. Een leerling kan niet twee toetsen tegelijk maken. Hoeveel tijdsloten heb je minstens nodig?" Ik laat ze gokken en schrijf de gokken op het bord. De klas let op wat een kant is; een leerling verklaart waarom twee toetsen van dezelfde leerling niet in hetzelfde tijdslot mogen.
Klik 1: de toetsen worden knopen. Klik 2: een leerling die twee toetsen maakt, geeft een kant. Zo ontstaat de graaf. Klik 3: een tijdslot is een kleur. Er zijn drie tijdsloten nodig, en twee kan niet (sk, na en wi zijn elkaars buur).
Verbinding: het rooster en de kleurgraaf zijn dezelfde situatie in twee weergaven: toets is knoop, tijdslot is kleur.
Ik zeg: "Het rooster van onze school is ook zo'n graaf, met honderden knopen en kanten. Dat is geen toeval: dit soort planningen is hetzelfde probleem in een ander jasje."
-->

---
clicks: 1
---

# Welk probleem is dit?

Een bedrijf plant 15 klussen in 4 tijdvakken. Een medewerker kan niet twee klussen tegelijk doen.

<Keuze :opties="['Rugzak', 'Kleuren', 'Kortste route', 'Sorteren']" :goed="1" />

<!--
CONTROLE 5 (0:29 tot 0:30), doel 3. De klas gebruikt de wisbordjes, daarna klik ik.
Goed: B. Klussen zijn knopen, twee klussen met dezelfde medewerker krijgen een kant, tijdvakken zijn kleuren.
Wie A kiest, ziet "verdelen over" en denkt aan een rugzak. Ik vraag: "Is er iets dat niet past?" (er is geen gewicht of waarde).
Wie C of D kiest, zoekt een bekend algoritme. Dan ga ik terug naar slide 13.
-->

---
layout: statement
---

# Veel kandidaten, elk snel na te kijken

<!--
UITLEG stap 4 (0:30 tot 0:31). De verbinding in één zin. Rugzak, kleuren en rooster hebben dit gemeen: een enorm aantal kandidaten, en elke kandidaat is in een handvol stappen na te kijken.
Daarbij komt: voor het algemene probleem kent niemand een algoritme dat altijd snel de beste vindt. Of zo'n algoritme bestaat, weet niemand (voor de vwo-leerlingen: dat is de vraag P tegen NP, zie G1.6).
Een kanttekening voor mezelf: een rugzak met kleine gewichten is met een slimmere methode (dynamisch programmeren) wel snel op te lossen. Dat gaat over kleine getallen; voor het algemene probleem blijft de zin staan. Ik noem het alleen als een leerling erom vraagt.
-->

---
clicks: 3
---

# Rugzak, kleuren of geen van beide?

1. Pakketten laden: 800 kilo, meeste waarde <span v-click="1" style="background: var(--c-sunflower); border-radius: 6px; padding: 0 0.25em; font-weight: 700">rugzak</span>
2. Een naam zoeken in een gesorteerde lijst <span v-click="2" style="background: var(--c-sunflower); border-radius: 6px; padding: 0 0.25em; font-weight: 700">geen</span>
3. Vergaderingen plannen, niemand in twee tegelijk <span v-click="3" style="background: var(--c-sunflower); border-radius: 6px; padding: 0 0.25em; font-weight: 700">kleuren</span>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:31 tot 0:34), doel 3. Situatie 1 doe ik voor ("een maximum en een waarde: rugzak"). Situatie 2 doen we samen op het wisbordje, met hulp als vraag ("Is er een maximumgewicht, of botsen er dingen? Of kennen we al een snelle manier?"). Situatie 3 doet iedereen alleen op het wisbordje. Ik klik na elke situatie voor het antwoord.
Klik 1: rugzak (een maximum en een waarde). Klik 2: geen, dit is zoeken en dat is snel (B1.3). Klik 3: kleuren (vergaderingen zijn knopen, twee vergaderingen met dezelfde persoon een kant).
Wie bij 2 iets anders schrijft, haalt "moeilijk" en "veel mogelijkheden" door elkaar. Ik vraag: "Hoe zoek je in een gesorteerde lijst?" (halveren).
Heeft minder dan 80% het goed, dan doen we werkblad opdracht 2a samen voor het zelfstandig werken.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: opdracht 2, 3 en 4a tot en met 4d
- Vwo: opdracht 3e, 4b, 4c, 5 en 7
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 4e.<br>Thuis havo en vwo: 4e en 6.

</div>

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:45). Begin pas als controle 4, 5 en 6 goed gingen.
Ik zeg wat er op de slide staat en wijs de timer aan. Alles op papier, een rekenmachine mag.
Wie bij controle 4, 5 of 6 fout had, werkt eerst met mij aan opdracht 2a. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Huiswerk: opdracht 4e als die niet af is, en opdracht 6 (Python, daar is een computer voor nodig).
-->

---

# Wat neem je mee uit deze les?

1. Rugzak, maximaal 10 kg: slaapzak, kookset, eten, boek. Past hij? Hoeveel punten?
2. Je kleurt 9 knopen met 3 kleuren. Hoeveel kleuringen zijn er?
3. Zes kinderen, drie teams. Wie ruzie heeft, zit niet samen. Welk probleem?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur. Op de achterkant schrijven ze wat ze nog niet snappen.
Antwoorden: 1 past (3 + 2 + 3 + 2 = 10 kg), 23 punten (doel 1). 2 3⁹ = 19 683 (doel 2). 3 kleuren: kinderen zijn knopen, ruzie is een kant, teams zijn kleuren (doel 3).
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan begin ik G1.5 met één extra opgave over 3ⁿ. Wie 27 of 81 schrijft, heeft keer drie verward met een vermenigvuldiging of een andere macht.
-->

---
layout: end
---

# Hoe lossen programma's dit dan op?

Volgende les: goed genoeg

<!--
AFSLUITING (0:49). Vooruitblik op G1.5. Alles proberen kan niet. Toch maken programma's roosters en routes. Wat doen ze dan? Ze nemen genoegen met een goede oplossing, niet de beste.
-->
