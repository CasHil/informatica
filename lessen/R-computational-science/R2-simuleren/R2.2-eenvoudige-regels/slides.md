---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "R2.2 Eenvoudige regels, ingewikkeld gedrag"
info: Informatica havo/vwo, keuzethema R Computational science, subdomein R2 Simuleren.
layout: cover
---

# Eenvoudige regels, ingewikkeld gedrag

Wat kunnen drie simpele regels allemaal?

<!--
Les R2.2. Vorige les: R2.1 Een epidemie simuleren. Volgende les: R2.3 Klopt het model? Vergelijken met metingen.
Ik leg klaar: wisbordjes en stiften, werkblad R2.2 (één per leerling) met rasters van 6 bij 6, het bestand leven.py (op de leeromgeving of uitgedeeld), exit-tickets.
Op het bord: een leeg raster van 6 bij 6 voor opdracht 1a.
-->

---
clicks: 1
---

# Waarom schrijft het epidemiemodel in een kopie?

<Keuze :opties="['Anders werkt random niet', 'Dan veranderen alle mensen tegelijk', 'Om geheugen te sparen', 'Anders klopt de seed niet']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit R2.1, doel 2: alles verandert tegelijk, je leest uit gisteren en schrijft in een kopie. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Wie A of D kiest, zoekt het bij random: terug naar de twee rijen van R2.1 (gisteren en nieuw). Vandaag komt die kopie terug.
-->

---
clicks: 1
---

# Het epidemiemodel heeft drie toestanden. Welke hoort er niet bij?

<Keuze :opties="['Vatbaar', 'Besmet', 'Hersteld', 'Overleden']" :goed="3" />

<!--
VOORKENNIS (0:02 tot 0:04). Ophalen uit R2.1, doel 1: een model is toestanden plus regels voor een overgang.
Goed: D. Het model had geen sterfte. Wie C kiest, haalt "hersteld" en "immuun" door elkaar.
Mondeling, uit D1.17, een traceervraag: leerlingen is een lijst met twee dictionaries, {"naam": "Mo", "cijfer": 6} en {"naam": "Eva", "cijfer": 8}. "Wat komt er op het scherm bij print(leerlingen[1]["cijfer"])?" Acht. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 6 zegt, telt vanaf 1; wie Eva zegt, leest de tweede haak niet. Dat heb ik straks nodig bij rooster[r][k].
Brug: "Vandaag zijn er maar twee toestanden: levend en dood. En geen toeval."
-->

---

# Drie regels voor een rooster van cellen

- Levend met 2 of 3 buren: blijft levend
- Dood met precies 3 buren: wordt levend
- Alle andere cellen zijn dood

Buren zijn de levende cellen eromheen, hoogstens acht. Alles verandert tegelijk: dat is één generatie.

<!--
ONTDEKKEN (0:04 tot 0:06). Ik lees de drie regels voor, met de volledige zinnen van het werkblad ("levend met 2 of 3 levende buren blijft levend"). Elke cel is levend of dood: dat is de toestand van een cel (R1.2), en er zijn er maar twee. Een stap van het model heet hier een generatie (de tijdstap van R1.3). Alle cellen veranderen tegelijk (de kopie van R2.1). Aan de rand van het rooster tellen cellen buiten het rooster als dood.
Dit is het "Spel van het leven" (Game of Life) van de wiskundige John Conway, bekendgemaakt in Scientific American in 1970 (zie lesplan, Materiaal). Dat zeg ik pas aan het eind van de les.
Er is geen toeval in dit model: dezelfde start geeft altijd hetzelfde.
-->

---
clicks: 2
---

# Teken de volgende generatie

<LifeSpoor :rijen="5" :kolommen="5" :start="[[2, 1], [2, 2], [2, 3]]" :gens="[0, 1, 2]" :cel="64" />

<!--
CONTROLE 1 (0:06 tot 0:09). Doel 1. Dit is het "wij doen" met de regels. Eerst zonder te klikken: iedereen tekent de volgende generatie van deze drie cellen op het wisbordje en houdt het tegelijk omhoog.
Goed (klik 1): drie cellen onder elkaar, in het midden. De cel in het midden had twee buren en blijft leven. De twee uiteinden hadden één buur: dood. De cellen boven en onder het midden hadden precies drie buren: levend.
Wie vier of vijf cellen tekent, laat een of beide uiteinden leven, terwijl die maar één buur hebben. Wie alleen de middelste cel overhoudt, vergeet de geboorte: de cellen boven en onder het midden hebben precies drie buren. Wie alleen die twee nieuwe cellen tekent, vergeet dat de middelste cel met twee buren blijft leven.
Bij klik 2: weer de rij. Dit patroon heet de knipper. Heeft minder dan 80% het goed, dan doen we het samen cel voor cel, zoals bij de voordoen-slide hierna.
-->

---
clicks: 1
---

# Wat zie je van deze vorm na 4 generaties?

<LifeSpoor :rijen="3" :kolommen="3" :gens="[0]" :cel="36" />

<Keuze :opties="['Verdwenen', 'Dezelfde vorm, één cel opgeschoven', 'Precies hetzelfde, dezelfde plek', 'Een groot vierkant']" :goed="1" />

<!--
ONTDEKKEN (0:09 tot 0:10). Eerst voorspelt de klas: iedereen schrijft een letter en laat die nog niet zien. De vorm staat op de dia. De klas kiest eerst, daarna klik ik op het antwoord.
Goed: B (deze vorm heet het zweefvliegtuig). Wie A kiest, denkt dat kleine patronen doodgaan. Wie C kiest, heeft de knipper nog in het hoofd. Het is een voorspelling: er valt niets te verliezen.
-->

---
clicks: 4
---

# Het zweefvliegtuig

<LifeSpoor :rijen="7" :kolommen="7" :cel="48" />

<!--
ONTDEKKEN (0:10 tot 0:12). Eén klik per generatie. De stippelrand laat zien welke cel in de vorige generatie nog leefde.
Bij klik 1 tot 3: de vorm verandert elke generatie. Bij klik 4: na vier generaties is het dezelfde vorm, één rij lager en één kolom naar rechts. Vijf cellen, elke generatie vijf.
Ik vraag: "Wat is er veranderd, wat is er hetzelfde?" Het patroon verplaatst zich, de cellen zelf niet.
De klas let op de vorm en op de plek van het patroon. Een leerling verklaart het verschil in eigen woorden.
Ik zeg nog niets over de regels.
-->

---
clicks: 4
---

# Hoeveel cellen leven er na 100 generaties?

Schrijf één getal op.

<LifeSpoor :rijen="30" :kolommen="60" :start="[[14, 37], [14, 38], [15, 36], [15, 37], [16, 37]]" :gens="[0, 10, 30, 60, 100]" :cel="10" />

<!--
ONTDEKKEN (0:12 tot 0:14). Eén klik per getoonde generatie: 0, 10, 30, 60 en 100. De klas voorspelt eerst. Ik vraag: "Hoeveel cellen leven er na 100 generaties?" Iedereen schrijft een getal op.
De klas let op hoe het aantal cellen verandert tijdens het groeien; een leerling zegt of het getal dat ze voorspelden te laag of te hoog was. Het patroon begint met vijf cellen en heet de R-pentomino. Na 10 generaties zijn er 11, na 30 27, na 60 79 en na 100 121. Het groeit en wordt rommelig.
Op een oneindig rooster stopt de groei pas na 1103 generaties, bij 116 cellen (zie lesplan, Materiaal). Hier is het rooster begrensd, maar tot generatie 100 raakt het de rand niet.
-->

---
layout: statement
build: words
---

# In de regels staat nergens <Marker>bewegen</Marker>

<!--
ONTDEKKEN (0:14). De ontdekking in één zin. Ik vraag: "Waar staat in de drie regels dat het zweefvliegtuig beweegt, of dat het patroon groeit?" Nergens. De regels gaan over één cel en haar buren.
Het gedrag komt voort uit het samenspel van heel veel cellen. Dat noemen we emergent gedrag: gedrag van het geheel dat in de onderdelen niet te vinden is.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De nieuwe generatie invullen
- Rij en kolom in rooster[r][k] lezen
- Uitleggen waar de beweging vandaan komt

</Stagger>

<!--
DOELEN (0:15 tot 0:16). De doelen komen na de ontdekking, anders verklappen ze het.
Elk doel heeft een werkwoord en zegt hoe je het laat zien: dat zijn de criteria, en ik kom er bij de controlemomenten en het exit-ticket op terug.
Waarom dit ertoe doet: veel verschijnselen die gepland lijken, ontstaan uit simpele regels per deel: een file, een zwerm vogels, wijken waar mensen vaker bij mensen als zijzelf wonen. Onderzoekers bouwen zulke modellen om te zien welke regels genoeg zijn.
-->

---
clicks: 5
---

# Eerst buren tellen, dan beslissen

<BurenTeller />

<!--
VOORDOEN, hardop denken en CONTROLE 2 (0:16 tot 0:23). Het zweefvliegtuig in een rooster van 5 bij 5, generatie 0. Dikke donkere rand: de cel waar ik naar kijk. Blauwe rand: de acht buren. Ik zeg elke cel dezelfde vier zinnen: "Leeft deze cel?" "Hoeveel van de acht buren leven?" "Welke regel past?" "Wat wordt hij?"
Bij klik 0: "Dit is generatie 0. Alle cellen veranderen tegelijk, dus ik kijk steeds naar dit rooster, niet naar het nieuwe."
Bij klik 1: "De cel bovenaan leeft. Buren: alleen de cel rechtsonder leeft. Dat is één. Te weinig, dus dood." Wisbordvraag (controle 2, doel 1): "Telt een levende cel zichzelf mee als buur, ja of nee?" Goed is nee: alleen de acht blauwe vakjes eromheen tellen mee.
Bij klik 2: "Deze cel is dood. Ik tel de buren: drie levende. Precies drie, dus hij wordt levend."
Bij klik 3: "Deze cel is dood. Ik tel vijf levende buren. Dat is niet precies drie. Een dode cel blijft dood."
Bij klik 4: "Deze cel leeft, drie buren. Twee of drie is goed, dus hij blijft leven."
Bij klik 5: "Zo ga ik voor alle 25 cellen. Dit is de nieuwe generatie." Ik wijs de verplaatsing aan: cellen die dood gingen, cellen die erbij kwamen.
Ik zeg erbij dat cellen geen regel voor een buur hebben: elke cel kijkt alleen naar zijn acht buren.
-->

---
clicks: 1
---

# Een levende cel heeft 4 levende buren. Wat wordt hij?

<Keuze :opties="['Hij wordt dood', 'Hij blijft levend', 'Hij blijft levend of wordt dood', 'Dat hangt van de rand af']" :goed="0" />

<!--
CONTROLE 3 (0:23 tot 0:24). Doel 1. Alle wisbordjes gaan tegelijk omhoog.
Goed: A. Levend blijft alleen bij 2 of 3 buren: bij 4 is het te vol. Wie B kiest, leest "meer buren is beter" of onthoudt alleen "3". Wie D kiest, haalt de rand erbij: ook de rand telt buren buiten het rooster als dood, maar dit gaat over vier buren.
Heeft minder dan 80% het goed, dan neem ik de drie regels van slide 4 nog eens door en tekent de klas nu zelf een cel met 4 buren.
-->

---
clicks: 3
---

# Rij, dan kolom: wat is rooster[0][1]?

```python
rooster = [[0, 1, 0],
           [0, 0, 1],
           [1, 1, 1]]
```

<Voorspel :rijen="[
  { code: 'rooster[0][1]', uit: '1' },
  { code: 'rooster[2][0]', uit: '1' },
  { code: 'rooster[1][1]', uit: '0' },
]" :breed="260" />

<!--
CONTROLE 4 (0:24 tot 0:26). Doel 2. Het rooster in code is een lijst van rijen: elke rij is zelf een lijst. Eerst de rij, dan de kolom, allebei vanaf 0.
Dit is nieuw: een lijst van lijsten is nog niet behandeld. Ik zeg eerst: "Het rooster is een lijst met lijsten erin. rooster[0] is de hele bovenste rij; met de tweede haak pak ik daar één cel uit." Het zijn de dubbele haken van D1.17 (leerlingen[1]["cijfer"]), nu met twee getallen: "eerst waar je moet zijn, dan wat je daar pakt". Per rij schrijven de leerlingen het antwoord op het wisbordje, daarna klik ik.
Goed: 1, 1, 0. Wie rij en kolom verwisselt, krijgt 0, 0 en 0 (rooster[1][0], rooster[0][2], rooster[1][1]): de eerste twee verschillen. Wie vanaf 1 telt, leest een andere cel.
Heeft minder dan 80% het goed, dan wijs ik nog drie cellen aan met een teken op het bord.
-->

---
clicks: 5
---

# Eén generatie in Python

```python {all|2|3-5|6-7|8-9|10}
def volgende(rooster):
    nieuw = leeg_rooster()
    for r in range(RIJEN):
        for k in range(KOLOMMEN):
            n = buren(rooster, r, k)
            if rooster[r][k] == 1 and (n == 2 or n == 3):
                nieuw[r][k] = 1
            elif rooster[r][k] == 0 and n == 3:
                nieuw[r][k] = 1
    return nieuw
```

<!--
UITLEG stap 2 en CONTROLE 5 (0:26 tot 0:30). Eén nieuw idee: dit is het voorbeeld van de vorige slides in code. Het is dezelfde vorm als dag() uit R2.1: lees uit het oude rooster, schrijf in een nieuw rooster.
Bij klik 1: "Het nieuwe rooster begint helemaal dood. Alles wat ik niet op 1 zet, is dus dood: dat is regel 3, 'alle andere cellen zijn dood'."
Bij klik 2: "De buitenste lus loopt over de rijen, de binnenste over de kolommen van die rij: samen komt elke cel één keer langs (een lus in een lus, ik lees hem alleen voor). Ik tel de buren, met de functie buren (die staat in leven.py; die telt de acht cellen om r en k en slaat cellen buiten het rooster over)."
Bij klik 3: "Eerste regel: levend met 2 of 3 buren blijft levend. Voor rij 1, kolom 2 van de L is n gelijk aan 3." Bij klik 4: "Tweede regel: dood met precies 3 buren wordt levend." Bij klik 5: "En het nieuwe rooster is de volgende generatie."
Wisbordvraag (controle 5, doel 1): "Je werkt in een rooster van 5 bij 5 alleen de eerste rij bij. Is dat één generatie, ja of nee?" Goed is nee: bij één generatie veranderen alle cellen van het hele rooster tegelijk.
Dat doe ik nog niet: hoe buren zelf werkt (leerlingen mogen het lezen in het bestand), en een oneindig rooster.
-->

---
clicks: 1
---

# Waar staat in de regels dat het zweefvliegtuig beweegt?

<Keuze :opties="['In regel 1', 'Het is toeval', 'Nergens: het komt uit het samenspel', 'In een aparte regel in de code']" :goed="2" />

<!--
CONTROLE 6 (0:30 tot 0:32). Doel 3. Alle wisbordjes gaan tegelijk omhoog.
Goed: C. Wie A kiest, wijst een regel aan die over één cel gaat. Wie B kiest, haalt toeval erbij: er is hier geen toeval, dezelfde start geeft elke keer hetzelfde. Wie D kiest, zoekt een regel voor het patroon: die is er niet.
Ik rond het woord emergent af: gedrag dat uit het samenspel van onderdelen komt en niet in de onderdelen zelf staat.
Contrast met R2.1: de epidemie had toeval nodig om soms niet op gang te komen; dit rooster heeft geen toeval en doet toch iets verrassends.
-->

---

# Samen: de L-vorm van het werkblad

Pak je werkblad, opdracht 1a. Teken de volgende generatie van de L.

<!--
BEGELEIDE INOEFENING (0:32 tot 0:35). Doel 1 en 2. Ik deel nu pas het werkblad uit: het verklapt dat een patroon beweegt. Opdracht 1a, op het bord een raster van 6 bij 6 met de L (rij 1 kolom 1, rij 2 kolom 1, rij 2 kolom 2).
Ik doe de eerste cel hardop, de klas doet de rest in tweetallen. Daarna schrijft iedereen op het wisbordje hoeveel cellen er leven (4).
De uitkomst is een blok van twee bij twee: het verandert niet meer (opdracht 2 laat zien dat het blok blijft).
Heeft minder dan 80% het goed, dan wijs ik de dode cel rechtsboven in de L aan (rij 1, kolom 2): die heeft drie buren en wordt levend.
-->

---

# Werk nu zelf verder

- Iedereen: opdracht 1b, 1c, 1d en 2
- Daarna havo 3, vwo 4, dan 5
- Niet af? Thuis havo 3, vwo 4
- Twee minuten alleen. Vast? Hint, buur

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Begin pas als controle 3, 4 en 6 goed gingen; anders doe ik eerst de T van opdracht 1 klassikaal. Het bestand leven.py staat klaar op de leeromgeving.
Ik zeg de zes punten: wat (opdracht 1b tot en met 1d en opdracht 2, daarna de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achter op het blad, dan je buur, dan ik), het werk (ik kijk mee; wat niet af is van opdracht 3 of 4 doe je thuis) en klaar (opdracht 5).
Wie bij controle 3, 4 of 6 een fout antwoord gaf, werkt eerst met mij aan de T van opdracht 1. Tijdens het rondlopen vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
De T van opdracht 1 (3 minuten) is op papier en kan meteen, ook terwijl de computers opstarten. Opdracht 2 (6 minuten, de 2 minuten opstarten komen daar bovenop): leven.py draaien en een ander patroon kiezen.
Opdracht 3 (havo) en 4 (vwo) zijn voor wie klaar is, anders huiswerk (ongeveer 12 minuten).
Ik loop eerst langs wie bij controle 3 of 4 twijfelde.
-->

---

# Wat neem je mee uit deze les?

1. Een levende cel heeft één levende buur. Wat wordt hij?
2. Welke rij en kolom is rooster[2][4]?
3. Welke regel laat het zweefvliegtuig bewegen? Leg uit.
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Ze schrijven het op een briefje met hun naam en leveren dat bij de deur in.
Antwoorden: 1 Dood (te weinig buren) (doel 1). 2 Rij 2, kolom 4: de derde rij en de vijfde kolom, want je telt vanaf 0 (doel 2). 3 Uit het samenspel van veel cellen: geen regel zegt iets over bewegen. Dat heet emergent gedrag (doel 3).
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 2 goed, dan laat ik aan het begin van R2.3 eerst op het bord zien dat een index bij 0 begint.
-->

---
layout: end
---

# Volgende les: klopt het model?

Een model vergelijken met metingen

<!--
AFSLUITING (0:49). Vooruitblik op R2.3: tot nu toe hebben we modellen gebouwd en gedraaid. Maar klopt een model ook met de werkelijkheid? Dat gaan we controleren met metingen.
Ik noem de naam alsnog: het Spel van het leven, John Conway, 1970.
-->
