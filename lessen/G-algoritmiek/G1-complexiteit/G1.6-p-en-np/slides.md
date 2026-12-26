---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "G1.6 P en NP: makkelijk te controleren, moeilijk te vinden"
info: Informatica havo/vwo, keuzethema G Algoritmiek, berekenbaarheid en logica, subdomein G1 Complexiteit.
layout: cover
---

# P en NP: makkelijk te controleren, moeilijk te vinden

Hier hoort een vraag van een miljoen dollar bij.

<!--
Les G1.6 (alleen vwo). Vorige les: G1.5 Heuristieken: snel een oplossing die goed genoeg is. Volgende les: G2.1 De Turingmachine.
Klaarleggen: wisbordjes en stiften, werkblad G1.6, exit-tickets, papier voor de puzzel.
-->

---
clicks: 1
---

# Een algoritme doet 2ⁿ stappen. Hoeveel bij n = 30?

<Keuze :opties="['60', '900', 'ongeveer 1 miljard', 'ongeveer 1 biljoen']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B1.10 en G1.1: exponentiële groei.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Daarna klik ik.
2^30 = 1 073 741 824, ruim een miljard. Wie A of B kiest, rekent 2 keer 30 of 30 keer 30: lineair of kwadratisch gedacht.
Wie D kiest, schat 2^40. Ik vraag: "Wat verdubbelt er bij elke n erbij?" Antwoord: het hele aantal.
Dit getal heb ik zo nodig.
Tweede vraag mondeling, uit B1.2: "Je zoekt met lineair zoeken in 1000 getallen. Hoeveel vergelijkingen in het ergste geval?" (1000). Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
-->

---

# Vind een groep die precies 267 haalt

<ControleOfZoek :vast="0" />

Elk getal mag je één keer gebruiken. Schrijf je groep op papier.

<Timer :minuten="3" />

<!--
ONTDEKKEN (0:03 tot 0:06). In tweetallen, op papier. Papier en pen, geen computer. Ik zeg alleen: "Zoek een groep getallen met som 267."
Er is precies één groep (vijf getallen). Vindt een tweetal hem, dan vraag ik hoe. Meestal gaat het door proberen en bijsturen, niet systematisch.
Na 3 minuten: "Wie heeft hem?" Meestal niemand. Ik zeg nog niets over het aantal groepen.
Ik loop rond en noteer hoeveel combinaties een tweetal probeerde.
-->

---

# Daan zegt: dit is de groep. Klopt het?

<ControleOfZoek :vast="1" />

Reken na op je papier. Hoe lang duurde dat?

<!--
ONTDEKKEN (0:06 tot 0:08). Iedereen rekent Daans groep na: 31 + 49 + 39 + 78 + 70.
Ik vraag: "Hoe lang deed je erover? Moest je nadenken of alleen optellen?" Een halve minuut, zonder nadenken.
Ik zet het verschil op het bord: zoeken kostte drie minuten en leverde niets op, controleren kostte een halve minuut en lukte wel.
Ik zeg: "In G1.4 heette dit een kandidaat en controleren heette nakijken. Vandaag zeggen we voorstel en controleren: hetzelfde." Ik benoem nog niet wat het betekent. Eerst slide 5.
-->

---
clicks: 3
---

# Hoeveel groepen zijn er? Voorspel eerst

Schrijf één getal op: hoeveel groepen bij 12 getallen?

<ControleOfZoek :vanaf="7" />

<!--
ONTDEKKEN (0:08 tot 0:10). Links staat wat controleren kost: elk getal één keer langs, dus n stappen.
De klas let op het getal in de kolom alles proberen, tegenover controleren; een leerling verklaart waarom dat zo veel groter is.
Ik vraag eerst: "Elk getal zit er wel of niet in. Hoeveel groepen zijn er bij 12 getallen?" Ze rekenen met wat ze net deden (2^30).
Klik 1: 4096. Klik 2: 20 getallen geven ruim een miljoen. Klik 3: 30 getallen, ruim een miljard.
Ik zeg: "Controleren groeit met n. Alles proberen groeit met 2ⁿ." Eén voorstel nakijken is dus altijd klein werk.
Ik klik stap voor stap door in het venster dat de klas ziet.
-->

---
clicks: 1
---

# Hoe lang duurt alles proberen bij 60 getallen?

Een computer test een miljard groepen per seconde.

<Keuze :opties="['1 seconde', '18 minuten', '13 dagen', '37 jaar']" :goed="3" />

<!--
ONTDEKKEN (0:10 tot 0:11). De klas houdt de wisbordjes tegelijk omhoog.
2^60 = 1,15 miljoen biljoen groepen, gedeeld door een miljard per seconde: 1,15 miljard seconden, ongeveer 37 jaar.
Ter vergelijking: 30 getallen is één seconde, 40 getallen 18 minuten, 50 getallen 13 dagen. Tien getallen erbij maakt het duizend keer zoveel.
Wie B of C kiest, stopt bij 40 of 50 getallen.
De aanname van een miljard per seconde is ruim: Python haalt er ongeveer een miljoenste van.
-->

---
layout: statement
build: words
---

# Een voorstel <Marker>controleren</Marker> is snel. Zelf vinden niet.

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking in één zin. Een leerling zegt hem na in eigen woorden.
Het krijgt straks een naam: alle problemen waarbij je een voorstel snel controleert, heten NP, ook als je ze zelf snel kunt oplossen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen hoe je een voorstel controleert
- Uitleggen wat P en NP zijn
- Uitleggen wat de vraag P = NP is

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Waarom dit ertoe doet: veel problemen waar bedrijven en wetenschap op stuklopen (roosters, routes, vouwen van eiwitten) zijn van dit soort.
Hoe de wereld ze aanpakt en welke vraag al ruim vijftig jaar open staat, weet je na deze les.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Daar kom ik bij de controlemomenten en het exit-ticket op terug.
-->

---
class: code-compact
clicks: 3
---

# Een voorstel controleren is een korte lus

`keuze` zegt per getal of het meedoet.

```python {all|3-5|6|all}
def controleer(getallen, keuze, doel):
    som = 0
    for i in range(len(getallen)):
        if keuze[i]:
            som = som + getallen[i]
    return som == doel
```

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: controleren is een lus die één keer langs de getallen gaat.
Verbinding: de lus is dezelfde controle als wat de klas op slide 4 met pen deed: som op papier en code zijn twee weergaven.
Ik loop de code regel voor regel na en zeg de waarden van som hardop. Haakt een leerling af, dan reken ik Daans groep nog eens op papier.
De lijst keuze zegt per getal True (in de groep) of False. Voor Daan: [False, False, True, False, True, False, True, False, False, True, False, True].
Klik 1, hardop: "Ik loop langs elk van de twaalf getallen. Zit het in de groep? Dan tel ik het erbij. Twaalf keer kijken, hoogstens twaalf keer optellen."
Klik 2: "Aan het eind vergelijk ik met het doel. Dat is alles."
Klik 3: "Er zit geen lus in een lus. Verdubbel ik de lijst, dan verdubbelt mijn werk. Dat is lineair, dus polynomiaal."
Ik laat weg hoe je alle keuze-lijsten maakt. Dat staat in werkblad opdracht 4.
CONTROLE 1 (wisbordje, doel 1): "Is de som 267 een voorstel bij deze puzzel, ja of nee?" Goed: nee, 267 is het doel; het voorstel is Daans groep getallen.
-->

---
clicks: 1
---

# Twee keer zoveel getallen: hoeveel meer controlewerk?

<Keuze :opties="['Ongeveer twee keer zoveel werk', 'Ongeveer 4096 keer zoveel werk', 'Hetzelfde werk', 'Het werk wordt kwadratisch']" :goed="0" />

<!--
CONTROLE 2 (0:16 tot 0:17). De klas houdt de wisbordjes tegelijk omhoog. Doel 1.
Goed: A. De lus gaat langs twee keer zoveel getallen, dus twee keer zoveel stappen.
Wie B kiest, bedoelt "alles proberen" (12 naar 24 getallen: 4096 keer zoveel groepen). Ik vraag: "Over welke van de twee gaat deze vraag?"
Wie C kiest, denkt dat controleren niet van de lengte afhangt. Dan ga ik terug naar slide 9.
Wie D kiest, ziet geen lus in een lus. Dan ga ik terug naar klik 3 van slide 9.
Heeft minder dan 80% het goed, dan laat ik de tabel van slide 5 nog eens zien, de linkerkolom.
-->

---
clicks: 3
---

# P zit binnen NP

<PenNP />

<!--
UITLEG stap 2 (0:17 tot 0:21). Eén nieuw idee: twee namen voor twee soorten problemen. Ik stel steeds een ja-of-nee-vraag: "is er een groep met som 267?"
Klik 1, hardop: "Dit is NP. Problemen waarbij ik een voorstel in polynomiale tijd kan controleren. Zoals Daans groep. Handelsreiziger: 'is er een route onder 900 kilometer?' Een voorstel is een route, ik tel de afstanden. Rugzak en kleuren ook."
Klik 2: "En dit is P. Problemen die ik ook in polynomiale tijd kan oplossen. Zoals: "is er een route van A naar B korter dan 10 km?" De methode van B1.9 vindt de kortste snel. Waarom ligt P in NP? Als ik het zelf snel kan oplossen, kan ik elk voorstel ook snel controleren: ik los het zelf op en vergelijk."
Klik 3: "Het stuk van NP dat buiten P ligt. Voor handelsreiziger, rugzak, kleuren en een groep getallen met een bepaalde som kent niemand een snelle methode. Maar niemand heeft bewezen dat het niet bestaat."
Ik zeg nadrukkelijk: NP betekent niet 'niet polynomiaal'. NP betekent: een voorstel is snel te controleren. De N staat voor 'nondeterministic', de naam komt van een machinemodel (G2).
Ik laat weg: NP-volledig, en problemen waar het antwoord geen ja of nee is.
-->

---
clicks: 1
---

# Hoe controleer je een route onder 900 km?

Je krijgt één route als voorstel.

<Keuze :opties="['Alle andere routes ook rekenen', 'Het aantal steden tellen', 'Elke stad een keer langs, afstanden optellen', 'De langste afstand schrappen']" :goed="2" />

<!--
CONTROLE 3 (0:21 tot 0:23). De klas houdt de wisbordjes tegelijk omhoog. Doel 1.
Goed: C. Het voorstel is de route zelf. Afvinken en optellen kost n stappen.
Wie A kiest, haalt controleren en vinden door elkaar: alle andere routes heb je alleen nodig bij zoeken. Ik vraag: "Moet Daan voor mijn controle alle andere groepen proberen?"
Wie B of D kiest, ziet niet wat bij een voorstel hoort: een volledige route met lengte. Dan ga ik terug naar slide 11, klik 1.
-->

---
clicks: 4
---

# Schrijf per rij op: P, NP of ?

<Voorspel :breed="430" :rijen="[
  { code: 'Route A–B onder 10 km?', uit: 'P', bij: 'snel te vinden' },
  { code: 'Rondreis onder 900 km?', uit: 'NP', bij: 'lengte optellen is snel' },
  { code: 'Rugzak, 500 punten?', uit: 'NP', bij: 'max 10 kg: optellen is snel' },
  { code: 'Kortste rondreis?', uit: '?', bij: 'controleren: alle rondreizen vergelijken' },
]" />

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:23 tot 0:28). Doel 2. Deel nu het werkblad uit. Per rij schrijft iedereen eerst "P of NP" op het wisbordje; daarna klik ik.
De klas let op wat het voorstel is en of ik het snel kan controleren; een leerling verklaart waarom de uitkomst klopt.
Ik doe rij 1: "De kortste route van A naar B vind ik zelf snel, dat was B1.9. Is die korter dan 10 km, dan is het ja. Dus P. En dus ook in NP."
Wij doen rij 2 en 3: "Wat is het voorstel? Kan ik het snel controleren? Kan ik het snel vinden?"
Rij 3 is de vraag "is er een rugzak met minstens 500 punten en hoogstens 10 kilo?". Jij doet rij 4 alleen: de klas schrijft. Antwoord: een vraagteken: niet snel te controleren, voor zover bekend. "Is dit de kortste?" vraagt om alle andere rondreizen te vergelijken. "Is er een rondreis onder 900 km?" is de ja-nee-vorm die wel te controleren is. Ik wijs erop dat de kortste route van A naar B (B1.9) iets anders is en gewoon in P zit.
Wie bij rij 4 NP kiest, ziet niet dat de vorm van de vraag telt. Dan ga ik terug naar slide 11.
Heeft minder dan 80% het goed, dan vullen we samen de tweede regel van werkblad opdracht 1 in.
-->

---
clicks: 1
---

# Een probleem zit in P. Zit het ook in NP?

<Keuze :opties="['Nee, P en NP sluiten elkaar uit', 'Ja: wat je snel vindt, controleer je snel', 'Alleen als er een voorstel is', 'Alleen bij kleine n']" :goed="1" />

<!--
CONTROLE 5 (0:28 tot 0:30). De klas houdt de wisbordjes tegelijk omhoog. Doel 2.
Goed: B. Je vindt de oplossing zelf en vergelijkt. P ligt binnen NP, zoals op slide 11.
Wie A kiest, leest P en NP als twee losse hokjes. Dan ga ik terug naar de cirkel op slide 11.
Wie C kiest, ziet niet dat je een voorstel ook zelf kunt maken. Wie D kiest, haalt n erbij: "polynomiaal" gaat over groei bij grote n.
Heeft minder dan 80% het goed, dan zeg ik de redenering hardop: "Ik los het zelf op en vergelijk met het voorstel."
-->

---
layout: statement
---

# Is alles wat je snel controleert ook snel te vinden?

Dat is de vraag P = NP. Niemand weet het antwoord.

<!--
UITLEG stap 3 (0:30 tot 0:33). Eén nieuw idee: een open vraag.
Ik zeg: "Dat is een van de bekendste open vragen van de informatica. In 2000 zette het Clay Mathematics Institute hem op een lijst van zeven problemen, met een miljoen dollar voor wie hem oplost." Bron: Clay Mathematics Institute, Millennium Problems.
"De meeste onderzoekers denken dat P niet gelijk is aan NP. Bewezen is het niet. Waren ze wel gelijk, dan bestaat er een snelle methode voor handelsreiziger, rooster en kleuren."
Ik laat weg: NP-volledig, en hoe je het bewijst.
-->

---
clicks: 1
---

# Wat zou P = NP betekenen?

<Keuze :opties="['Computers worden sneller', 'Snel controleren is soms onmogelijk', 'Handelsreiziger heeft geen snelle methode', 'Wat je snel controleert, vind je ook snel']" :goed="3" />

<!--
CONTROLE 6 (0:33 tot 0:34). De klas houdt de wisbordjes tegelijk omhoog. Doel 3.
Goed: D. P = NP betekent dat de twee cirkels van slide 11 samenvallen.
Wie C kiest, zegt het omgekeerde: dat zou betekenen dat P niet gelijk is aan NP, en ook dat is niet bewezen.
Wie A of B kiest, haalt snelheid van computers of de definitie van NP erbij: terug naar slide 11.
Heeft minder dan 80% het goed, dan laat ik slide 11 nog eens zien, nu zonder klikken, en vraag ik: "Welke cirkel zou verdwijnen?"
Pas daarna gaat de klas zelfstandig werken.
-->

---

# Werk nu zelf verder op het werkblad

- Iedereen eerst opdracht 1
- Basis: daarna opdracht 2
- Verdieping: daarna 3d, 5a–c en 5f
- Eerst twee minuten zonder hulp

Vragen over P en NP goed? Kies verdieping.
Vast? Eerst je buur, dan ik. Klaar? Doe de andere route.
Thuis basis: 4. Thuis verdieping: 3a–c, 4, 5d en 5e.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Begin pas als controle 4 tot en met 6 goed gingen.
Opdracht 1: 6 minuten. Daarna basis opdracht 2 (6 minuten) of verdieping opdracht 3d, 5a tot en met 5c en 5f (6 minuten).
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (de opdracht van de andere route).
Huiswerk is 3a tot en met 3c, 4 (Python), 5d en 5e voor de verdieping en opdracht 4 voor de basis. Wie bij controle 4, 5 of 6 fout had, vult eerst met mij de tweede regel van opdracht 1 in. Daarna loop ik rond en vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
-->

---

# Wat neem je mee uit deze les?

Schrijf je antwoorden met je naam op een briefje.

1. Wat is bij kleuren met 3 kleuren het voorstel, en hoe controleer je het?
2. Wat zijn P en NP? Zit P in NP?
3. Wat is de open vraag?

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur. Doel 1 tot en met 3. Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan begin ik de volgende vwo-les met één voorbeeld van een probleem in P dat ook in NP ligt.
Goed: (1) een kleur per gebied, kijk bij elke grens of de kleuren verschillen. (2) P is snel te vinden, bij NP is een voorstel snel te controleren, P ligt binnen NP. (3) Is P gelijk aan NP, oftewel: is alles wat je snel controleert ook snel te vinden?
-->

---
layout: end
---

# Wat kan een computer eigenlijk?

Volgende les: de Turingmachine, een denkbeeldige rekenmachine

<!--
AFSLUITING (0:49). Vooruitblik: met P en NP vergelijken we de snelheid van algoritmen. In G2 vragen we wat een computer überhaupt kan. Een belofte voor G2.1 is er niet; het is alleen de rode draad van het thema.
-->
