---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B1.4 Sorteren: een lijst op volgorde zetten"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B1 Algoritmen.
layout: cover
---

# Sorteren

Wie zet de lijst op volgorde, en wat kost dat?

<!--
VOORAF. Les B1.4. Vorige les: binair zoeken (B1.3). Volgende les: twee sorteeralgoritmen vergelijken (B1.5).
Klaarleggen: per tweetal een setje van acht kaartjes (61, 18, 4, 37, 12, 29, 85, 50), vooraf geknipt. Wisbordjes en stiften, werkblad B1.4 (één per leerling), briefjes voor het exit-ticket. Geen computers.
Ging vraag 2 van het exit-ticket van B1.3 (100 getallen: 7) slecht? Dan eerst op het bord: "60 gesorteerde getallen, hoeveel vergelijkingen hoogstens?" 60, 30, 15, 7, 3, 1: zes. Twee minuten; het zelfstandig werken wordt 5 minuten (havo opdracht 5 en vwo opdracht 6 worden huiswerk).
-->

---
clicks: 1
---

# 1000 gesorteerde getallen. Hoeveel vergelijkingen hoogstens?

Met binair zoeken.

<Keuze :opties="['10', '500', '1000', '20']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B1.3. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog.
Goed is A: 1000, 500, 250, 125, 62, 31, 15, 7, 3, 1. Tien stappen.
Wie B kiest, denkt aan het gemiddelde van lineair zoeken. Wie C kiest, aan lineair zoeken in het ergste geval. Wie D kiest, verwart het met een miljoen.
Mondeling, uit D1.14, een traceervraag: kleinste = 7, dan voor elk getal in [9, 4, 6]: is het getal kleiner dan kleinste? Dan wordt kleinste dat getal. "Welke waarde heeft kleinste aan het eind?" Vier. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 6 zegt, onthoudt de laatste in plaats van de kleinste.
Mondeling: "En als diezelfde 1000 getallen door elkaar staan?" Binair kan niet, lineair kost tot 1000.
"Van 1000 naar 10. Maar alleen als iemand eerst de volgorde maakt. Wie doet dat, en hoe?"
-->

---

# Sorteer met zo weinig mogelijk wissels

- Leg de kaartjes op plek 0 tot en met 7
- Sorteer van klein naar groot
- Je mag alleen twee kaartjes wisselen
- Je buur turft elke wissel

<SelectieSpoor :lijst="[61, 18, 4, 37, 12, 29, 85, 50]" :vak="80" stil />

<!--
ONTDEKKEN (0:03 tot 0:11). Tweetallen, setje van acht kaartjes, in deze volgorde op de plekken bovenaan het werkblad. Van klein naar groot.
Vier minuten spelen. Wie klaar is: terug naar deze beginvolgorde en nog een keer, met minder wissels.
Ik zeg niets over de aanpak. Hulpvragen: "Welk kaartje hoort op plek 0? Hoe weet je dat zeker?" "Is er een wissel waarna een kaartje meteen goed ligt?"
Nabespreken (3 minuten): "Wie had er minder dan 10? Minder dan 8?" Het minimum is 7: elke wissel zet hier één kaartje goed, en het laatste ligt vanzelf goed.
Vraagt iemand waarom het niet met 6 kan? Volg de kaartjes: 61 hoort op plek 6, daar ligt 85. Die hoort op plek 7, daar ligt 50. Ga zo door en je komt langs alle acht kaartjes terug bij 61: één kring van acht. Een wissel knipt hoogstens één kring in tweeën. Aan het eind is elk kaartje een eigen kring, dus zijn er minstens 7 wissels nodig.
Twee tweetallen vertellen hun aanpak. Ik luister naar: de kleinste zoeken en op plek 0 zetten, dan de kleinste van de rest op plek 1.
"Hoe vond je de kleinste?" "Ik zag het." "Een computer ziet het niet in één keer. Hoe moet hij het doen?" Het kaartspel van D1.14: de kleinste tot nu toe.
Een andere aanpak (opschuiven, buren ruilen)? "Mooi, die bewaren we. Volgende les vergelijken we twee manieren."
-->

---
layout: statement
build: words
---

# Zoek steeds de <Marker>kleinste</Marker> en wissel hem naar voren

<!--
ONTDEKKEN (0:11 tot 0:12). De zin van de klas. Nu de naam: sorteren door selectie, in het Engels selection sort. Beide namen op het bord: volgende lessen zeggen selection sort. Je selecteert elke ronde de kleinste.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Zeggen of sorteren de moeite waard is
- Een rij sorteren, ronde voor ronde
- De regels aanwijzen die kaarten wisselen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na het kaartjesspel. Per doel een werkwoord en hoe je het laat zien: ik kom er bij de controle en het exit-ticket op terug.
"Waarom? Binair zoeken is enorm snel, maar alleen als de lijst gesorteerd is. Je contacten, je bestanden en de producten in een webwinkel worden voortdurend gesorteerd. Vandaag leren we een manier om dat te doen, en wanneer het de moeite waard is."
-->

---
clicks: 16
---

# Elke ronde komt er één kaart goed te liggen

<SelectieSpoor :lijst="[35, 29, 42, 18, 7, 13]" :detail="1" />

<!--
UITLEG stap 1 en VOORDOEN, hardop denken (0:13 tot 0:19). Ronde 1 per vergelijking, daarna twee klikken per ronde: de kleinste, dan de wissel.
Bij elke ronde drie vragen: "Waar begint het ongesorteerde deel?" "Wat is daar de kleinste?" "Met welke plek wissel ik?"
Klik 1 tot 6: het kaartspel van D1.14, met het wisbordje rechts. "Dat zie ik niet in één keer, dus ik doe wat de computer doet."
Klik 7: wissel met plek 0. "Plek 0 is klaar: die kaart verhuist nooit meer."
Mijn zinnen per klik:
1: "Ronde 1. Het ongesorteerde deel is alles. De kleinste zie ik niet in één keer, dus ik doe wat de computer doet. De kleinste tot nu toe is 35, op plek 0."
2 tot en met 6: "29 is kleiner: 29, plek 1. 42 niet. 18 wel: plek 3. 7 wel: plek 4. 13 niet. De kleinste is 7, op plek 4."
7: "Ik wissel met plek 0. 7 gaat naar voren, 35 naar plek 4. Plek 0 is klaar en verandert nooit meer."
8 en 9: "Ronde 2 begint op plek 1. De kleinste is 13, op plek 5. Wissel met plek 1."
10 tot en met 13: "Ronde 3: 18 naar plek 2. Ronde 4: 29 naar plek 3."
14 en 15: "Ronde 5: de kleinste van 35 en 42 is 35. Die ligt al goed, dus geen wissel."
16: "De laatste kaart is vanzelf de grootste. Zes kaarten, vijf rondes."
Vanaf klik 8 zegt de klas de kleinste voordat ik klik. Waarop de klas let: de grenslijn en het wisbordje. Na klik 16 verklaart een leerling waarom de laatste kaart vanzelf goed ligt.
Klik 15: 35 ligt al goed, geen wissel. Klik 16: de laatste kaart ligt vanzelf goed. Zes kaarten, vijf rondes.
Loopt de les uit, dan doe ik ronde 2 tot 5 sneller en zegt de klas alleen de kleinste.
-->

---
clicks: 1
---

# Hoe ziet de rij eruit na ronde 1?

`5  2  8  1  9  3`

<Keuze :opties="['1, 5, 2, 8, 9, 3', '2, 5, 8, 1, 9, 3', '1, 2, 8, 5, 9, 3', '1, 2, 3, 5, 8, 9']" :goed="2" />

<!--
CONTROLE 1 en 1b (0:19 tot 0:21). Doel 2. Wisbordjes, tegelijk omhoog.
Goed is C: de kleinste is 1, op plek 3. Wissel met plek 0: de 5 gaat naar plek 3.
Wie A kiest, schuift alles op in plaats van te wisselen. Dat is een andere manier van sorteren.
Wie B kiest, ruilt de eerste twee buren. Wie D kiest, sorteert alles in één keer.
CONTROLE 1b (wisbordje): "Hoort plek 1 (de 2) na ronde 1 al bij het gesorteerde deel? Ja of nee." Goed: nee, na ronde 1 ligt alleen plek 0 vast in het gesorteerde deel.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, klik 1 tot en met 7.
-->

---
clicks: 1
---

# Hoeveel rondes heb je nodig voor acht kaarten?

<Keuze :opties="['8', '7', '4', '28']" :goed="1" />

<!--
CONTROLE 2 (0:21 tot 0:23). Doel 2. Wisbordjes, tegelijk omhoog.
Goed is B: na zeven rondes ligt de laatste kaart vanzelf goed.
Wie A kiest, laat de laatste kaart met zichzelf vergelijken. Wie C kiest, denkt aan halveren uit B1.3.
Wie D kiest, telt vergelijkingen (7 + 6 + ... + 1). Goed getal, andere vraag.
Heeft minder dan 80% het goed, dan laat ik slide 6 nog eens zien, klik 14 tot en met 16.
-->

---
clicks: 1
---

# Samen: sorteer deze rij op het werkblad

Opdracht 1. Per ronde: de kleinste, de wissel, de nieuwe rij.

`41  16  33  8  27  12`

<div v-click>

Schrijf de rij na ronde 3 op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 3 (0:23 tot 0:28). Ronde 1 doe ik op het bord en de klas zegt wat ik moet invullen: 8 op plek 3, wissel met plek 0: 8 16 33 41 27 12.
Ronde 2 in tweetallen: 12 op plek 5: 8 12 33 41 27 16. Ronde 3 tot en met 5 alleen.
Klik: de rij na ronde 3. Goed: 8 12 16 41 27 33.
Klaar? "Zet deze zes getallen zo neer dat sorteren door selectie precies 2 wissels doet." Bijvoorbeeld 12 8 16 27 41 33.
Een ronde te weinig: 8 12 33 41 27 16. Doorgesorteerd in het hoofd: 8 12 16 27 33 41. Een kaart weg of dubbel: de leerling heeft overschreven in plaats van gewisseld.
Heeft minder dan 80% het goed, dan maken we opdracht 1 samen af en kort ik het zelfstandig werken in.
-->

---
clicks: 3
---

# De kleinste zoeken: onthoud de kleinste tot nu toe

```python {all|2|3|4-5}{lines:true}
def plek_van_kleinste(lijst, start):
    plek_kleinste = start
    for i in range(start + 1, len(lijst)):
        if lijst[i] < lijst[plek_kleinste]:
            plek_kleinste = i
    return plek_kleinste
```

<!--
UITLEG stap 2 (0:28 tot 0:30). Eerst de functiekaart, zoals in D1.19. Erin: de lijst en de plek waar het ongesorteerde deel begint. Eruit: de plek van de kleinste in dat deel.
Ik loop de code regel voor regel na met de rij van slide 6 (35, 29, 42, 18, 7, 13) en start 0, en noem de waarden hardop: plek_kleinste is 0, i is 1, lijst[1] is 29, kleiner dan 35, dus plek_kleinste wordt 1. Uitkomst: 4, net als op slide 6. Wie afhaakt, ziet eerst de grenslijn van slide 6 terug.
Klik 1, regel 2: de kleinste tot nu toe is de eerste van het deel. We onthouden de plek, niet de waarde: straks moeten we weten waar hij ligt.
Klik 2, regel 3: de rest van het deel, range(start, stop) uit D1.8.
Klik 3, regel 4 en 5: kleiner dan wat ik heb? Dan onthoud ik deze plek. Het kaartspel van D1.14.
-->

---
clicks: 3
---

# Elke ronde: zoek de kleinste en wissel

```python {all|2|3|4-6}{lines:true}
def sorteer(lijst):
    for plek in range(len(lijst) - 1):
        k = plek_van_kleinste(lijst, plek)
        hulp = lijst[plek]
        lijst[plek] = lijst[k]
        lijst[k] = hulp
```

<!--
UITLEG stap 2, vervolg (0:30 tot 0:32).
Klik 1, regel 2: één ronde per plek, behalve de laatste. Daarom len(lijst) - 1.
Klik 2, regel 3: zoek de kleinste in het ongesorteerde deel, vanaf plek.
Klik 3, regel 4 tot en met 6: de wisselpuzzel uit D1.2, met een hulpvakje.
"sorteer geeft niets terug. Hij verandert de lijst zelf, net als shuffle uit D1.21."
Vraagt iemand wat er gebeurt als de kleinste al vooraan ligt? Dan is k gelijk aan plek en wisselt de code de kaart met zichzelf. Er verandert dan niets. Met de hand slaan we die wissel over en tellen we hem niet.
-->

---
clicks: 1
---

# Welke regels wisselen twee kaarten?

```python {all}{lines:true}
def sorteer(lijst):
    for plek in range(len(lijst) - 1):
        k = plek_van_kleinste(lijst, plek)
        hulp = lijst[plek]
        lijst[plek] = lijst[k]
        lijst[k] = hulp
```

<Keuze :opties="['regel 2', 'regel 3', 'regel 5', 'regel 4 tot en met 6']" :goed="3" />

<!--
CONTROLE 4 (0:32 tot 0:34). Doel 3. Wisbordjes, tegelijk omhoog.
Goed is D: hulp bewaart de ene kaart, dan gaan ze over en weer.
Wie A kiest, wijst de lus over de rondes aan. Wie B kiest, het zoeken van de kleinste.
Wie C kiest, ziet maar één regel. Zonder regel 4 en 6 ben je een kaart kwijt, zoals bij de wisselpuzzel.
Heeft minder dan 80% het goed, dan doe ik de wisselpuzzel van D1.2 op het bord, met twee vakjes en een hulpvakje.
-->

---
clicks: 4
---

# Wat kost sorteren, en wat levert het op?

Een lijst van 1000 getallen. Hoeveel vergelijkingen hoogstens?

<Voorspel class="loont" :rijen="[
  { code: '1 keer lineair', uit: '1000', bij: 'zonder sorteren' },
  { code: 'sorteren, ronde 1', uit: '999', bij: 'en dan nog 998 rondes' },
  { code: '1000 keer lineair', uit: '1 000 000', bij: 'zonder sorteren' },
  { code: '1000 keer binair', uit: '10 000', bij: 'plus 500 000 voor het sorteren' },
]" :breed="350" />

<style>
.loont { gap: 12px; margin-top: 14px; }
.loont :deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 200px 1fr; }
</style>

<!--
UITLEG stap 3 (0:34 tot 0:37). Eén nieuw idee: sorteren kost meer dan één keer zoeken, en loont pas als je vaak zoekt. Bij elke regel voorspelt de klas eerst, daarna klik ik.
Waarop de klas let: hoe het aantal per regel verandert. Na klik 2 verklaart een leerling waarom ronde 1 al evenveel werk kost als één keer lineair zoeken.
Klik 1: één keer lineair zoeken in 1000 getallen door elkaar: hoogstens 1000.
Klik 2: "Wat kost alleen ronde 1 van sorteren door selectie?" 999: de eerste kaart is de kleinste tot nu toe, de andere 999 vergelijk je ermee. "Dat is al net zoveel werk als één keer lineair zoeken. En dan komen er nog 998 rondes." Zoek je één keer: niet sorteren.
Klik 3: duizend keer zoeken zonder sorteren: duizend keer 1000 is een miljoen.
Klik 4: duizend keer binair zoeken: duizend keer 10 is 10 000. "Daar komt het sorteren bij, maar dat doe je één keer. Met sorteren door selectie is dat hier ongeveer een half miljoen vergelijkingen. Samen ongeveer 510 000 tegen 1 000 000, en bij elke extra zoekvraag wordt het verschil groter."
Hoe je de vergelijkingen van sorteren telt, komt volgende les.
-->

---
clicks: 1
---

# Wanneer is eerst sorteren de moeite waard?

<Keuze :opties="['Eén zoekvraag, 30 namen', 'Een webwinkel zoekt de hele dag producten', 'Je print 10 getallen', 'De lijst verandert na elke zoekvraag helemaal']" :goed="1" />

<!--
CONTROLE 5 (0:37 tot 0:39). Doel 1. Wisbordjes, tegelijk omhoog.
Goed is B: één keer sorteren, daarna duizenden keren snel binair zoeken.
Wie A of C kiest, denkt dat sorteren altijd loont. "Hoeveel werk is ronde 1 alleen al?"
Wie D kiest: dan moet je steeds opnieuw sorteren, en wint lineair zoeken.
Heeft minder dan 80% het goed, dan laat ik de vorige slide nog een keer zien: regel 1 en 2 tegenover regel 3 en 4.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2a en 5
- Vwo: opdracht 3a, 3b en 6
- Eerste twee minuten: geen hulp
- Vast? Eerst je buur, dan ik

Klaar? Maak opdracht 7.

Thuis havo: 2b, 2c en 3. Thuis vwo: 2b, 2c, 3c, 4 en 5.

<Timer :minuten="7" />

<!--
ZELFSTANDIG WERKEN (0:39 tot 0:46). Ik begin pas als controle 3 en 5 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (buur, dan ik), het werk (ik kijk mee; wat niet af is, doe je thuis) en klaar (opdracht 7).
Wie bij controle 3 of 5 een fout had, werkt eerst met mij aan opdracht 1.
Alles op papier. Huiswerk havo: 2b, 2c en 3. Huiswerk vwo: 2b, 2c, 3c, 4 (computer) en 5.
Ik loop eerst langs wie twijfelde. Dat zie ik vaak: wisselen met plek 0 in plaats van met het begin van het ongesorteerde deel, en kaarten die verdwijnen. "Tel je kaarten: zijn het er nog zes?"
-->

---

# Laat zien wat je nu kunt

1. Sorteer `6 4 1 7 3`. Wat is de rij na ronde 1 en 2?
2. Waarom sorteert een zoekapp zijn lijst één keer?
3. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Vraag 2 voluit: een app zoekt elke seconde in dezelfde lijst van een miljoen namen. Waarom loont het om die één keer te sorteren?
1: 1 4 6 7 3 en 1 3 6 7 4. (doel 2) Wie 1 6 4 7 3 schrijft, schuift op. Wie na ronde 2 al 1 3 4 6 7 schrijft, sorteert in zijn hoofd door.
2: daarna binair zoeken, zo'n 20 vergelijkingen per zoekvraag in plaats van een miljoen; sorteren gebeurt maar één keer. (doel 1)
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 1, dan neem ik aan het begin van B1.5 extra tijd voor de wisbordvraag over ronde 1.
-->

---
layout: end
---

# Kan het ook anders?

Volgende les: twee manieren van sorteren vergelijken

<!--
AFSLUITING (0:49). "Bij het kaartjesspel hadden sommigen een andere aanpak. Is die beter of slechter? Volgende les vergelijken we twee manieren van sorteren."
-->
