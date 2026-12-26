---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B1.2 Lineair zoeken: van voor naar achter"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B1 Algoritmen.
layout: cover
---

# Lineair zoeken

Hoe vind je iets als alles door elkaar staat?

<!--
VOORAF. Les B1.2. Vorige les: wat is een algoritme (B1.1). Volgende les: binair zoeken (B1.3).
Klaarleggen: wisbordjes en stiften, werkblad B1.2 (één per leerling), briefjes voor het exit-ticket. Geen computers nodig.
Ging vraag 1 van het exit-ticket van B1.1 slecht? Dan een minuut extra voor de vervolgvraag bij slide 2; ronde 3 van het kaartspel vervalt.
-->

---
clicks: 1
---

# Draai de kaarten één voor één om tot je de 7 ziet

Is dit een algoritme?

<Keuze :opties="['Ja, het is een algoritme', 'Nee, omdraaien is vaag', 'Nee, zonder 7 mislukt het', 'Nee, het vindt alleen de 7']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit B1.1: de drie eisen.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C: het moet voor elke invoer werken, ook voor een rij zonder 7. Dan zijn de kaarten op en staat nergens wat je dan doet, dus er komt geen uitvoer.
Wie A kiest, test alleen het gewone geval. "En als er geen 7 ligt?" Het randgeval uit D2.3.
Wie B kiest, vindt omdraaien vaag, maar het is precies genoeg. Wie D kiest, ziet dat het plan alleen de 7 zoekt. Dat is geen fout: een plan voor elk doel maken we straks.
Mondeling, uit D1.14, een traceervraag: for i in range(3): print(i). "Wat staat er op het scherm?" 0, 1, 2. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 1, 2, 3 zegt, weet nog niet dat range(3) bij 0 begint.
Mondeling: "Hoe maak je het af?" Zijn de kaarten op, dan zeg je: hij zit er niet in. Dat zinnetje komt straks terug.
-->

---

# Zoek het getal met zo weinig mogelijk kaarten

<ZoekKaarten />

<!--
ONTDEKKEN (0:03 tot 0:11). Bedien deze slide in het venster dat de klas ziet. De klas roept welke kaart om moet.
Ronde 1: zoek 58 (plek 11). Ik draai om wat ze roepen en tel hardop.
Ronde 2: zoek 44. Zit er NIET in; dat zeg ik niet. "Wanneer mag je zeggen dat hij er niet in zit?" Pas als alle zestien om zijn. "Hoe zorg je dat je er geen overslaat?" Van links naar rechts.
Ronde 3: zoek 8. Klik eerst op Ronde 3 en dan op Van voor naar achter. Plek 3, vier kaarten. (Vervalt als de les uitloopt.)
Daarna: "Is er een slimmere manier?" Midden beginnen? "Wat weet je als in het midden 50 ligt?" Niets. "Hoeveel kaarten heb je nodig met pech?" Alle zestien.
-->

---
layout: statement
build: words
---

# Zonder volgorde kijk je alleen <Marker>één voor één</Marker>

<!--
ONTDEKKEN (0:11 tot 0:12). De zin van de klas. Nu de naam: lineair zoeken. Je loopt langs een lijn, van voor naar achter.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Lineair zoeken met de hand uitvoeren
- Tellen hoeveel vergelijkingen dat kost
- Voorspellen wat een langere lijst kost

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na het kaartspel. Per doel een werkwoord en hoe je het laat zien: ik kom er bij de controle en het exit-ticket op terug.
Waarom: zoeken is wat een computer het vaakst doet. Lineair zoeken werkt altijd, ook als de lijst door elkaar staat. Door vergelijkingen te tellen meet je voor het eerst hoeveel werk een algoritme doet. Dat getal heb je volgende les nodig.
-->

---
clicks: 7
---

# Eén wijzer loopt van voor naar achter

<LineairSpoor />

<!--
UITLEG stap 1 en VOORDOEN, hardop denken (0:13 tot 0:18).
Eerst één keer: "De nummers onder de vakjes zijn de plekken. Plek en index betekenen hetzelfde: in D1 zeiden we index, hier zeggen we meestal plek."
Bij elke klik dezelfde drie vragen: "Welke plek is aan de beurt?" "Wat staat daar?" "Is het mijn doel?" Elke keer dat je kijkt, is dat één vergelijking.
Klik 2: "Ik ga niet springen. De rij staat door elkaar en 8 zegt niets over de rest."
Klik 1: "Plek 0. Daar staat 27. Is het 36? Nee. Eén vergelijking."
Klik 3 tot en met 6: "Plek 2: 41, nee. Plek 3: 15, nee. Plek 4: 63, nee. Plek 5: 4, nee."
Klik 7: "Plek 6: 36. Gevonden, ik stop. Zeven vergelijkingen: de plek plus één."
Vanaf klik 3 zegt de klas mee en roept het antwoord voor ik klik. Waarop de klas let: de wijzer en de teller. Klik 7: gevonden op plek 6, zeven vergelijkingen: de plek plus één.
Na klik 7: "En als ik 45 had gezocht?" Alle tien, en dan pas weet ik dat hij er niet in zit.
-->

---
clicks: 1
---

# 63 staat op plek 4. Hoeveel vergelijkingen?

`27  8  41  15  63  4  36  52  19  70`

<Keuze :opties="['4', '5', '10', '1']" :goed="1" />

<!--
CONTROLE 1, 1b en 1c (0:18 tot 0:20). Doel 2. Wisbordjes, tegelijk omhoog.
Goed is B: plek 0, 1, 2, 3 en 4 zijn vijf vergelijkingen.
Wie A kiest, telt de plek. De plekken beginnen bij 0, dus het zijn er één meer.
Wie C kiest, denkt dat lineair zoeken na de vondst doorloopt. Wie D kiest, denkt dat je direct naar plek 4 kunt kijken.
CONTROLE 1b (wisbordje): "Je begint in het midden van een rij kaarten. Is dat lineair zoeken? Ja of nee." Goed: nee, lineair zoeken gaat van plek 0 één voor één naar achteren.
CONTROLE 1c (wisbordje): "Alleen het getal op plek 0 opvragen, zonder te kijken of het je doel is: is dat een vergelijking? Ja of nee." Goed: nee, een vergelijking kijkt of het element gelijk is aan het doel.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, klik 1 tot en met 5, en tellen we hardop mee.
-->

---
clicks: 4
---

# Lineair zoeken in Python

```python {all|2|3|4|5}{lines:true}
def lineair_zoeken(lijst, doel):
    for i in range(len(lijst)):
        if lijst[i] == doel:
            return i
    return -1
```

<!--
UITLEG stap 2 (0:20 tot 0:22). Bij elke klik: "Welke zin van net is dit?"
Klik 1, regel 2: welke plek is aan de beurt? Alle plekken, van 0 tot en met len - 1. De lus over de indexen uit D1.14: we hebben de plek nodig, want die geven we terug.
Klik 2, regel 3: is het mijn doel? Eén vergelijking.
Klik 3, regel 4: gevonden. return stopt de functie meteen, ook midden in de lus. Dat return stopt, ken je uit D2.1. Dat het ook midden in een lus kan, is voor de meesten nieuw.
Klik 4, regel 5: staat NA de lus. Hier kom je alleen als alle plekken aan de beurt zijn geweest. -1 is de afspraak voor "zit er niet in": een echte plek is nooit -1.
-->

---
clicks: 11
---

# Wat als het doel er niet in zit?

<LijstSpoor :code="codeN" :stappen="stappenN" />

<script setup>
const codeN = `def lineair_zoeken(lijst, doel):
    for i in range(len(lijst)):
        if lijst[i] == doel:
            return i
    return -1

rij = [12, 7, 30]
print(lineair_zoeken(rij, 9))`
const stappenN = [
  { regel: 7, rijen: { rij: [12, 7, 30] }, zeg: 'Een lijst met drie getallen. Ik zoek 9.' },
  { regel: 8, rijen: { lijst: [12, 7, 30] }, vars: { doel: 9 }, zeg: 'De aanroep: lijst krijgt de rij, doel krijgt 9.' },
  { regel: 2, vars: { i: 0 }, zeg: 'Welke plek is aan de beurt? Plek 0.' },
  { regel: 3, wijs: { lijst: 0 }, zeg: 'Is lijst[0] gelijk aan 9? 12 is niet 9. Geen return.' },
  { regel: 2, vars: { i: 1 }, zeg: 'Volgende plek: 1.' },
  { regel: 3, wijs: { lijst: 1 }, zeg: '7 is niet 9.' },
  { regel: 2, vars: { i: 2 }, zeg: 'Volgende plek: 2.' },
  { regel: 3, wijs: { lijst: 2 }, zeg: '30 is niet 9.' },
  { regel: 2, zeg: 'Nog een plek? range(3) is op. De lus is klaar.' },
  { regel: 5, zeg: 'Pas nu regel 5: return -1. Drie vergelijkingen, en 9 zit er niet in.' },
  { regel: 8, uit: '-1', zeg: 'De print laat -1 zien.' },
]
</script>

<!--
UITLEG stap 2, vervolg (0:22 tot 0:25). Eerst voorspellen, hardop: "Wat print dit?"
Bij klik 2: lijst is de parameter. Het beeld toont hem als eigen rij; het is dezelfde rij, met de naam die de functie eraan geeft.
Waarop de klas let: wanneer regel 5 aan de beurt komt. Na klik 10 verklaart een leerling waarom regel 5 pas na de lus komt. Ik loop de code regel voor regel na en noem de waarden hardop.
Dan klikken. Klik 9 en 10 zijn waar het om gaat: pas als de lus helemaal klaar is, komt regel 5.
"Regel 5 staat onder de for en niet in de lus. Stond hij in de lus, wat dan?" Dan zou de functie al na plek 0 -1 teruggeven.
Loopt de les uit, dan klik ik snel door en vertel ik alleen klik 9 tot en met 11.
-->

---
clicks: 1
---

# Wat geeft deze aanroep terug?

```python
lineair_zoeken([5, 8, 5, 2], 5)
```

<Keuze :opties="['0', '2', '[0, 2]', '-1']" :goed="0" />

<!--
CONTROLE 2 (0:25 tot 0:27). Doel 1. Wisbordjes, tegelijk omhoog.
Goed is A: op plek 0 staat al een 5, en return stopt de functie meteen.
Wie B kiest, denkt dat de lus doorloopt en de laatste vondst onthoudt. Wie C kiest, denkt dat de functie alle plekken verzamelt (dat doet vwo in opdracht 4). Wie D kiest, denkt dat twee keer hetzelfde getal een fout is.
Heeft minder dan 80% het goed, dan ga ik terug naar de code en vraag ik: "Wat doet return midden in de lus?"
-->

---
clicks: 1
---

# Samen: drie keer zoeken op het werkblad

Opdracht 1. Vul per plek de tabel in en tel de vergelijkingen.

`23  8  41  15  8  62  37  4  50  19`

<div v-click>

1c: wat geeft de functie terug, en na hoeveel vergelijkingen?

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 3 (0:27 tot 0:32). 1a (zoek 15) vul ik op het bord in en de klas zegt wat ik moet invullen: plek 3, vier vergelijkingen. 1b (zoek 37) in tweetallen: plek 6, zeven. 1c (zoek 30) alleen.
Klik: op het wisbordje de uitvoer en het aantal bij 1c. Goed: -1 na 10 vergelijkingen.
Wie klaar is, denkt na over: "Kan een slimmer algoritme in deze rij altijd met minder dan tien vergelijkingen klaar zijn?" Verklap het antwoord niet: vwo zoekt het uit in opdracht 5b.
Wie 9 schrijft, telt de laatste plek niet mee. Wie geen -1 schrijft, vergeet de uitvoer.
Heeft minder dan 80% het goed, dan doen we 1c samen op het bord en kort ik het zelfstandig werken in.
-->

---
clicks: 3
---

# Hoeveel vergelijkingen? Dat hangt van de plek af

<Stagger :at="1">

- Doel op plek 0: 1, het beste geval
- Doel op plek p: p + 1 vergelijkingen
- Doel achteraan of afwezig: n, het ergste geval

</Stagger>

<p class="les-bijschrift">n is het aantal elementen in de lijst.</p>

<!--
UITLEG stap 3 en CONTROLE 3b (0:32 tot 0:34). De klas zegt het antwoord voordat ik klik.
Klik 2: op plek 6 dus 7, zoals bij de wijzer.
Klik 3: "Bij het ergste geval reken je met pech. Dan weet je zeker dat het nooit langer duurt."
CONTROLE 3b (wisbordje): "Een rij heeft 20 getallen. Is 10 vergelijkingen, het gemiddelde, het ergste geval? Ja of nee." Goed: nee, het ergste geval is 20 (doel achteraan of er niet in).
Het gemiddelde geval bespreek ik nog niet (vwo, opdracht 5).
-->

---
clicks: 4
---

# Hoe groeit het ergste geval?

<Voorspel :rijen="[
  { code: '10 elementen', uit: '10', bij: 'vergelijkingen' },
  { code: '100 elementen', uit: '100', bij: 'vergelijkingen' },
  { code: '1000 elementen', uit: '1000', bij: 'vergelijkingen' },
  { code: '2000 elementen', uit: '2000', bij: 'vergelijkingen' },
]" :breed="290" />

<!--
UITLEG stap 4 (0:34 tot 0:36). Bij elke regel voorspelt de klas eerst, daarna klik ik.
Waarop de klas let: het aantal vergelijkingen ten opzichte van de lengte van de lijst.
Na de laatste: "Wat valt je op?" Een leerling zegt het in eigen woorden. Het ergste geval groeit even hard als de lijst. Twee keer zo lang, twee keer zoveel.
"Dat heet lineair. Daar komt de naam ook vandaan."
-->

---
clicks: 1
---

# 300 namen: hoogstens 300 vergelijkingen. En 900 namen?

<Keuze :opties="['301', '600', '900', '90 000']" :goed="2" />

<!--
CONTROLE 4 (0:36 tot 0:38). Doel 3. Wisbordjes, tegelijk omhoog.
Goed is C: drie keer zo lang, drie keer zoveel.
Wie A of B kiest, ziet dat het meer wordt, maar rekent niet met drie keer zo lang.
Wie D kiest, vermenigvuldigt 300 met 300. "Kijk je elke naam één keer of vaker?"
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide en vraag ik: "Hoeveel keer zo lang? Dus hoeveel keer zoveel?"
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2, dan 3a en 3b
- Vwo: opdracht 2d, 2e, 3a, 3b en 4a
- Eerste twee minuten: geen hulp
- Vast? Hint, dan buur, dan ik

Klaar? Maak opdracht 6.

Thuis havo: 3c. Thuis vwo: 3c, 4b en 5.

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Ik begin pas als controle 3 en 4 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; wat niet af is, doe je thuis) en klaar (opdracht 6).
Wie bij controle 3 of 4 een fout had, werkt eerst met mij aan opdracht 1b.
Alles op papier. Opdracht 3c is huiswerk op de computer, voor vwo ook opdracht 4b en 5.
Ik loop eerst langs wie twijfelde. Veelgemaakte fouten: de plek tellen in plaats van de vergelijkingen, en bij opdracht 4 de return in de lus laten staan. "Wanneer stopt de functie?"
-->

---

# Laat zien wat je nu kunt

`[14, 3, 22, 9, 3, 17]`

1. Je zoekt 17. Wat is de uitvoer? Hoeveel vergelijkingen?
2. Wat is het ergste geval bij 1000 elementen? Wanneer?
3. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
1: 5, na zes vergelijkingen. (doel 1 en 2)
2: 1000, als het doel achteraan staat of er niet in zit. (doel 2 en 3)
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan neem ik aan het begin van B1.3 een minuut extra voor de ophaalvraag, die bijna hetzelfde is. Wie 500 schreef, denkt aan het gemiddelde.
-->

---
layout: end
---

# En als de rij op volgorde staat?

Volgende les: binair zoeken

<!--
AFSLUITING (0:49). Lineair zoeken kijkt nooit naar de volgorde. Maar de namen in je contacten staan op alfabetische volgorde. Kan het dan sneller? Ik laat de vraag open.
-->
