---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B1.3 Binair zoeken: snel zoeken in een gesorteerde lijst"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B1 Algoritmen.
layout: cover
---

# Binair zoeken

Hoe vind je snel één getal tussen een miljoen?

<!--
Les B1.3. Vorige les: lineair zoeken (B1.2). Volgende les: sorteren (B1.4).
Klaarleggen: wisbordjes en stiften, werkblad B1.3 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Hoeveel vergelijkingen kost lineair zoeken bij 1000 elementen?

In het ergste geval.

<Keuze :opties="['10', '500', '1000', '1 000 000']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit B1.2.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Wie B kiest, denkt aan het gemiddelde geval. Ik leg het verschil met het ergste geval uit.
Vervolgvraag, mondeling: "En als de lijst tien keer zo lang wordt?" (tien keer zoveel).
Tweede vraag, mondeling, uit D1.13: "Welke index heeft het eerste element van een lijst?" (nul). Ik heb dat straks nodig bij laag = 0.
-->

---
layout: statement
build: lines
clicks: 1
---

# Ik heb een getal onder de 100 in gedachten

Jij mag alleen vragen: is het hoger of lager dan …?

<!--
ONTDEKKEN (0:04 tot 0:07). Eerst één ronde klassikaal met mijn getal, turf de vragen op het bord.
Dan in tweetallen één ronde. Opdracht: "Tel je vragen. Wie heeft de minste nodig?"
Ik zeg nog niets over halveren. Loop rond en luister welke strategie leerlingen kiezen.
-->

---

# Vind het getal door zo weinig mogelijk vakjes te openen

<ZoekDemo />

<!--
ONTDEKKEN (0:07 tot 0:12). Bedien deze slide in het venster dat de klas ziet.
De rij is gesorteerd, van klein naar groot. De klas zegt welk vakje open moet.
Ronde 1: laat ze vrij kiezen. Ronde 2 (Nieuwe ronde): zet "Toon wat wegvalt" aan en vraag "Kan het met minder?"
Vraag door: "Waarom dat vakje?" "Wat weet je nu over alles links ervan?"
Voordat ik afspeel, voorspelt de klas hoeveel vakjes lineair en binair openen. Daarna klik ik op "Speel lineair af" en "Speel binair af" bij dezelfde rij en laat ik het verschil in de teller zien.
Voordat ik naar de volgende slide ga, zegt een leerling de strategie in eigen woorden.
-->

---
layout: statement
build: words
---

# Met elke vraag valt <Marker>de helft</Marker> af

<!--
ONTDEKKEN (0:12). De ontdekking in één zin, net door een leerling gezegd. Nu krijgt het een naam: binair zoeken.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Binair zoeken met de hand uitvoeren
- Uitleggen waarom de lijst gesorteerd moet zijn
- Voorspellen hoeveel vergelijkingen je nodig hebt

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na het spel: de leerlingen hebben het idee dan al zelf gevonden.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: elke zoekfunctie in een app, database of zoekmachine gebruikt dit idee.
-->

---
layout: default
class: cols-2-slide
---

# Werkt dit ook als de rij door elkaar staat?

Je zoekt 23. Je kijkt in het midden en ziet 14.

<div class="cols-2">
<div>

**Gesorteerd**

`3  7  11  14  19  23  28`

14 is te klein, dus alles links ervan valt af.

</div>
<div v-click>

**Door elkaar**

`19  3  28  14  7  23  11`

14 is te klein. Maar 23 kan links én rechts staan: je weet niet welke helft afvalt.

</div>
</div>

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: de voorwaarde.
Voor de klik, CONTROLE 1 op het wisbordje: "Kan binair zoeken op een rij die door elkaar staat? Ja of nee, en één woord waarom."
Dan klik ik: rechts kan 23 overal staan, zowel links als rechts van 14.
CONTROLE 1b (wisbordje): "Je loopt een gesorteerde lijst van begin tot eind één voor één langs. Is dat binair zoeken? Ja of nee." Goed: nee, dat is lineair zoeken; bij binair zoeken valt elke stap de helft af.
Vraag: "Waar gebruik jij dit al?" Woordenboek, contactenlijst, bladzijde zoeken in een boek.
-->

---
clicks: 8
---

# Tussen laag en hoog kan het getal nog staan

<BinairSpoor />

<!--
VOORDOEN, hardop denken (0:16 tot 0:22). Bij elke klik hoort één denkstap: ik lees de gedachte onder de rij voor en vul aan.
Zeg steeds dezelfde drie zinnen: "Waar is het midden?" "Wat staat daar?" "Welke helft valt af?"
Mijn zinnen per klik:
1: "Het kan nog overal zitten. Laag is 0, hoog is 14."
2: "Waar is het midden? 0 plus 14 is 14, gedeeld door 2 is 7. Daar staat 31."
3: "31 is kleiner dan 37. Alles links ervan valt af, en 31 zelf ook. Laag wordt 8."
4: "Waar is het midden? 8 plus 14 is 22, de helft is 11. Daar staat 52."
5: "52 is te groot. Alles rechts ervan valt af. Hoog wordt 10."
6: "Midden: 8 plus 10 is 18, de helft is 9. Daar staat 41."
7: "Te groot. Hoog wordt 8. Laag en hoog wijzen nu naar hetzelfde vakje."
8: "Midden is 8. Daar staat 37. Gevonden, in vier vergelijkingen. Lineair waren het er negen."
Vanaf klik 4 zegt de klas de drie zinnen mee.
Ik zeg erbij dat midden zelf ook afvalt (laag = midden + 1). Delen en naar beneden afronden komt terug op de volgende slide.
Bij klik 8: vier vergelijkingen voor vijftien elementen. Lineair waren het er negen geweest (37 staat op index 8): dat is het contrast met B1.2.
-->

---
clicks: 1
---

# laag = 0 en hoog = 9. Wat is midden?

<Keuze :opties="['4', '4,5', '5', '9']" :goed="0" />

<!--
CONTROLE 2 en 2b (0:22 tot 0:23). Wisbordjes, tegelijk omhoog.
(0 + 9) // 2 = 4. Een index is altijd een heel getal, en // rondt altijd naar beneden af.
Wie C kiest, rondt 4,5 naar boven af.
CONTROLE 2b (wisbordje): "Op plek 0 staat 2 en op plek 9 staat 90. Is midden gelijk aan 46? Ja of nee." Goed: nee, midden is de index 4, niet het gemiddelde van de getallen.
Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld op het bord (laag = 5, hoog = 8) voordat ik verderga.
-->

---
clicks: 1
---

# Op midden staat 20 en je zoekt 35. Wat verandert?

<Keuze :opties="['laag = midden', 'laag = midden + 1', 'hoog = midden − 1', 'hoog = midden']" :goed="1" />

<!--
CONTROLE 3 (0:23 tot 0:25). 20 is te klein, dus de linkerhelft en midden zelf vallen af.
Wie A kiest, snapt de richting, maar vergeet dat midden al bekeken is. Ik laat zien dat de lus dan kan blijven hangen.
Wie C of D kiest, draait de richting om. Dan ga ik terug naar de rij met wijzers.
-->

---
class: code-compact
---

# Dezelfde stappen, nu in Python

```python {all|2-3|4-5|6-7|8-11|12}
def binair_zoeken(lijst, doel):
    laag = 0
    hoog = len(lijst) - 1
    while laag <= hoog:
        midden = (laag + hoog) // 2
        if lijst[midden] == doel:
            return midden
        elif lijst[midden] < doel:
            laag = midden + 1
        else:
            hoog = midden - 1
    return -1
```

<!--
UITLEG stap 2 (0:25 tot 0:29). Elke regel hoort bij een zin die ik net hardop heb gezegd. Bij elke klik laat ik een leerling de zin van slide 8 aanwijzen en zeg ik de waarden van laag, hoog en midden hardop. Haakt iemand af, dan laat ik eerst de wijzers van slide 8 weer zien.
Eén ding is nieuw, bij de laatste klik: wat als het getal er niet in zit? Dat doe ik voor op het bord.
Rij 3 7 11 14 19 23 28, ik zoek 20. Midden 3: 14, te klein, laag = 4. Midden 5: 23, te groot, hoog = 4. Midden 4: 19, te klein, laag = 5.
"Nu is laag 5 en hoog 4. Laag is voorbij hoog geschoven: er is geen vakje meer over. Dus 20 zit er niet in, en de functie geeft -1 terug."
-->

---
clicks: 1
---

# Samen: zoek 23 op het werkblad

Opdracht 1. Vul per ronde laag, hoog en midden in.

`2  5  8  12  16  23  38  45  46  56  72  81  90  95  99`

<div v-click>

Hoeveel vergelijkingen had je nodig? Schrijf het getal op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:29 tot 0:34). Ronde 1 vul ik op het bord in en de klas zegt wat ik moet invullen. Ronde 2 in tweetallen, ronde 3 alleen.
Klaar met 23? "Hoeveel getallen in deze rij vind je in precies 1, 2, 3 en 4 vergelijkingen?" Antwoord: 1, 2, 4 en 8.
Na ronde 3 op het wisbordje: laag, hoog en midden van die ronde (4, 6, 5). Daarna klik ik: het aantal vergelijkingen (3).
Wie 4 schrijft, zoekt door na de vondst. Wie 2 schrijft, telt de ronde waarin het getal gevonden wordt niet mee.
Heeft minder dan 80% het goed, dan zoek ik met de klas nog één getal op het bord: 90 (ronde 1: laag 0, hoog 14, midden 7, daar staat 45, te klein).
-->

---

# Hoeveel keer kun je halveren?

<Halveren />

<!--
UITLEG stap 3 (0:34 tot 0:36). Bedien deze slide in het venster dat de klas ziet. De klas voorspelt eerst op het wisbordje, daarna klik ik. Ik zeg waarop de klas let: het aantal balken.
Elke balk is wat er nog over is als ik in het midden kijk. Het aantal balken is het aantal vergelijkingen.
"De lijst is 1000 lang. Hoeveel vergelijkingen?" Laat ze gokken, klik dan 1000. Daarna 1 miljoen.
Vraag: "Binair zoeken heeft 12 regels code, lineair zoeken maar 5. Is lineair zoeken dus sneller?" Nee: bij 1000 getallen doet binair zoeken hoogstens 10 vergelijkingen en lineair zoeken 1000. We tellen vergelijkingen, geen regels.
8 miljard (alle mensen op aarde) alleen als er tijd is.
Een leerling verklaart waarom het er zo weinig zijn. Havo: tel hoe vaak je kunt halveren tot er één over is, plus die laatste. Vwo: dat is ⌊log₂ n⌋ + 1.
-->

---
clicks: 1
---

# De lijst wordt twee keer zo lang. Hoeveel vergelijkingen komen erbij?

<Keuze :opties="['1', '2', 'Twee keer zoveel', 'De helft erbij']" :goed="0" />

<!--
CONTROLE 5 en 5b (0:36 tot 0:37). Eén extra halvering brengt de dubbele lijst terug naar de oude lengte.
Wie C kiest, denkt nog lineair. Dan ga ik terug naar de balken en vergelijken we 1000 met 1 miljoen.
Wie B kiest, ziet dat het weinig is, maar koppelt verdubbelen nog niet aan één extra halvering.
CONTROLE 5b (wisbordje): "Je vindt het getal in ronde 1. Is 1 vergelijking het ergste geval? Ja of nee." Goed: nee, het ergste geval is het grootste aantal vergelijkingen dat je ooit nodig hebt.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: opdracht 2, 3 en 4a
- Vwo: opdracht 3, 4b, 4c, 6b, 6c
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik

Klaar? Maak opdracht 7.

Thuis havo: 4b, 4c en 5. Thuis vwo: 5 en 6a.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als controle 4 en 5 goed gingen.
Ik zeg wat er op de slide staat en wijs de timer aan. Wat niet af is, doe je thuis, samen met het huiswerk op de slide. Opdracht 5 is huiswerk, want daar is een computer voor nodig.
Wie bij controle 4 of 5 fout had, zoekt eerst met mij 90 op. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
-->

---

# Wat neem je mee uit deze les?

1. Waarom moet de lijst gesorteerd zijn?
2. Een lijst heeft 100 elementen. Hoeveel vergelijkingen hoogstens?
3. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoord op vraag 2: 7 (100, 50, 25, 12, 6, 3, 1). Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan begint B1.4 met een extra halveeropgave.
-->

---
layout: end
---

# Wie sorteert de lijst?

Volgende les: sorteren

<!--
AFSLUITING (0:49). Vooruitblik op B1.4. Binair zoeken is snel, maar iemand moet eerst de volgorde maken. Wat kost dat?
-->
