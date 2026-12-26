---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "R1.1 Modellen en simulaties: de werkelijkheid nabouwen"
info: Informatica havo/vwo, keuzethema R Computational science, subdomein R1 Modelleren.
layout: cover
---

# Modellen en simulaties

Hoe kijk je acht jaar vooruit?

<!--
Les R1.1, de eerste les van keuzethema R. Vorige les: lussen en lijsten uit D1 (geen vorige R-les). Volgende les: R1.2 Een model maken: van metingen naar regels.
Ik leg klaar: wisbordjes en stiften, werkblad R1.1 (één per leerling), exit-tickets, computers voor opdracht 5 en 6 (mag thuis).
-->

---
clicks: 1
---

# Wat print dit programma?

```python
saldo = 100
for jaar in range(3):
    saldo = saldo * 2
print(saldo)
```

<Keuze :opties="['300', '600', '800', '1600']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.2 en D1.8: een variabele die steeds van zijn eigen oude waarde wordt bijgewerkt, in een lus.
Iedereen schrijft een letter op het wisbordje. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C: 100, 200, 400, 800. Wie A kiest, telt 100 + 200. Wie B kiest, rekent 100 keer 2 keer 3. Wie D kiest, doet er een ronde te veel bij.
Brug: "Dit patroon, een getal dat steeds uit zichzelf een nieuw getal maakt, gebruiken we de hele les."
Tweede vraag mondeling, uit D1.3, aan een leerling die ik met een naamstokje kies: "Welk type heeft 0.2?" (een float). Een tweede leerling herhaalt het antwoord. Ik heb dat straks nodig bij groei = 0.2.
Daarna klik ik door naar het overzicht.
-->

---

# In vijf lessen bouw je zelf modellen

- Vandaag: een vijver uitrekenen
- Daarna: een regel uit metingen halen
- Dan: de tijd in stappen, en toeval
- Vwo-extra: hoe gevoelig is een model?

<!--
OVERZICHT (0:00 tot 0:03, een halve minuut). Ik zeg wat het thema oplevert en hoe de lessen samenhangen.
Vandaag reken je een vijver uit; de woorden voor wat je doet krijg je pas na de ontdekking. In R1.2 haal je zelf de regel van een model uit metingen. In R1.3 laat je de tijd in stappen lopen, in R1.4 komt toeval erbij. R1.5 is alleen voor vwo en gaat over hoe gevoelig een model is voor zijn instellingen. Elke les gebruikt de woorden van de vorige.
Dan de overgang: "Eerst vandaag: kunnen we de toekomst van een vijver uitrekenen?"
-->

---

# Zijn er over 8 jaar nog vissen?

- Een vijver heeft 150 vissen
- Elk jaar groeit het aantal met 20%
- Elk jaar vangen we er 40

Schrijf ja of nee op je wisbordje.

<!--
ONTDEKKEN (0:03 tot 0:06). Ik lees de drie regels voor. Op het wisbordje schrijft iedereen ja of nee: zijn er over 8 jaar nog vissen? Op mijn teken gaan alle bordjes tegelijk omhoog. Ik tel de bordjes en zeg niets over wie gelijk heeft.
Dan rekenen ze drie minuten in tweetallen jaar 1, 2 en 3 uit op papier. Ik loop rond; wie sneller is, rekent door.
Vragen die ik kan stellen: "Wat gebeurt er in één jaar met het aantal?" "Je begint steeds met het getal van het jaar ervoor."
Ik zeg nog niets over modellen.
-->

---
clicks: 8
---

# Reken het jaar voor jaar uit

<VijverSpoor />

<!--
ONTDEKKEN (0:06 tot 0:11). Eén klik per jaar. Eerst vraag ik per jaar: "Wat wordt het?", daarna klik ik.
Jaar 1 is 150 + 30 - 40 = 140. Elk jaar dezelfde som, met het getal van het jaar ervoor.
Na jaar 5 vraag ik: "Gaat het goed of fout?" Het aantal neemt steeds sneller af, want er zijn minder vissen die voor groei zorgen.
Bij jaar 8 komt er -15 uit. Vraag: "Kan dat? Wat betekent het?" De vijver is leeg. De som gaat gewoon door, een min-teken is geen vis.
De klas let op welke som elk jaar hetzelfde is. Voordat ik klik, voorspelt de klas het aantal. Na jaar 8 verklaart een leerling wat -15 betekent.
Daarna stel ik twee vragen. 1: "Hadden we dit ook kunnen proberen met een echte vijver?" Dan moeten we acht jaar wachten en de vijver leegvissen. 2: "Wat was handig aan deze som?" Je weet het antwoord voordat je iets kapotmaakt.
-->

---
clicks: 4
---

# Wat nam je ongemerkt aan?

Wat zat niet in onze som? Overleg samen.

<Stagger :at="1">

- Elk jaar groeit het aantal precies 20%
- We vangen elk jaar precies 40
- Er is altijd genoeg eten en ruimte
- Ziekte en weer doen niet mee

</Stagger>

<!--
ONTDEKKEN (0:11 tot 0:13). Eerst stel ik de vraag, dan klik ik. Tweetallen, één minuut: "Noem iets uit de echte vijver dat niet in onze som zat."
Ik verzamel drie of vier antwoorden (jonge vissen, roofvissen, voer, het weer). Daarna laat ik de vier aannames per klik zien en koppel ik ze aan wat de klas noemde.
Bij de derde vraag ik: "Wat gebeurt er als de vijver niet groeit maar het programma doet alsof?" Dat houd ik vast: de wat-als-slide komt hierop terug.
-->

---
layout: statement
build: words
---

# Een <Marker>model</Marker> laat bewust dingen weg

<!--
BEGRIPPEN en CONTROLE 1 (0:13 tot 0:14). De ontdekking in één zin: onze som was een model. Ik zeg het woord pas nu.
"Een model is een nagebouwd stukje werkelijkheid, met alleen wat nodig is voor je vraag. Onze vraag was: zijn er over 8 jaar nog vissen? Daarvoor hadden we groei en vangst nodig, geen vissoorten."
Wisbordvraag (controle 1, doel 1): "Is een plattegrond van school een model, ja of nee?" Goed is ja: de plattegrond laat meubels en mensen weg en houdt alleen wat je nodig hebt om de weg te vinden. Wie nee zegt, denkt vaak aan een maquette of computerprogramma.
-->

---
layout: statement
build: words
---

# Wat je aanneemt, heet een <Marker>aanname</Marker>

<!--
BEGRIPPEN en CONTROLE 2 (0:14 tot 0:15). "Elk jaar precies 20% groei" is een aanname van ons model. Een model zonder aannames bestaat niet.
Het gaat er niet om dat alle aannames waar zijn. Het gaat erom dat je weet welke je maakt, en of ze ertoe doen voor je vraag.
Wisbordvraag (controle 2, doel 1): "In een rekenmodel voor een busrit neem je aan dat elk stoplicht op groen staat. Is de reistijd van 12 minuten een aanname, ja of nee?" Goed is nee: 12 minuten is een uitkomst, dat elk stoplicht op groen staat is de aanname.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een model uitleggen en een aanname noemen
- Het aantal vissen na jaar 3 narekenen
- Aanwijzen welke regel je verandert

</Stagger>

<!--
DOELEN (0:15 tot 0:16). De doelen komen na de ontdekking: de klas heeft het idee van een model al zelf gebruikt.
Waarom dit ertoe doet: wetenschappers en bedrijven testen eerst op de computer wat ze niet zomaar in het echt kunnen proberen, zoals een vijver, een dijk of een ziekte.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Elk doel komt straks terug: doel 1 bij controle 1, 2 en 6, doel 2 bij controle 3, 4 en 7, doel 3 bij controle 5. Alle drie staan ze in het exit-ticket.
-->

---
class: code-compact
clicks: 13
---

# De computer rekent alle jaren voor je

<div class="modelspoor">
<CodeSpoor :code="code" :stappen="stappen" />
</div>

<style>
.modelspoor :deep(.cs) { grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr) !important; }
.modelspoor :deep(.cs-code) { font-size: 16px !important; }
.modelspoor :deep(.cs-vak) { min-width: 0; }
.modelspoor :deep(.cs-vakjes) { gap: 8px !important; }
.modelspoor :deep(.cs-waarde) { font-size: 17px !important; padding: 4px 8px !important; }
.modelspoor :deep(.cs-scherm) { font-size: 15px; line-height: 1.25; padding: 6px 12px; }
</style>

<script setup>
const code = `vissen = 150
groei = 0.2
vangst = 40
jaar = 0
while vissen > 0 and jaar < 20:
    vissen = vissen + groei * vissen - vangst
    jaar = jaar + 1
    print(jaar, round(vissen))`
const stappen = [
  { regel: 1, vars: { vissen: 150 }, zeg: 'Het begin: 150 vissen.' },
  { regel: 2, vars: { groei: 0.2 }, zeg: 'De groei is 0,2, dus 20%.' },
  { regel: 3, vars: { vangst: 40 }, zeg: 'We vangen 40 per jaar.' },
  { regel: 4, vars: { jaar: 0 }, zeg: 'We beginnen bij jaar 0.' },
  { regel: 5, zeg: 'Zijn er nog vissen en is het nog geen jaar 20? Ja, dus de lus draait.' },
  { regel: 6, vars: { vissen: 140.0 }, zeg: 'De som van net: 150 + 0,2 maal 150, min 40. Dat is 140.' },
  { regel: 7, vars: { jaar: 1 }, zeg: 'Een jaar verder.' },
  { regel: 8, uit: '1 140', zeg: 'Het jaar en het aantal verschijnen op het scherm.' },
  { regel: 5, zeg: 'Nog vissen? Ja. Terug naar boven.' },
  { regel: 6, vars: { vissen: 128.0 }, zeg: 'Dezelfde regel. Nu begint de som bij 140.' },
  { regel: 7, vars: { jaar: 2 }, zeg: 'Jaar 2.' },
  { regel: 8, uit: '2 128', zeg: 'Weer een regel in de uitvoer.' },
  { regel: 5, vars: { vissen: '-14.99', jaar: 8 }, uit: '3 114\n4 96\n5 76\n6 51\n7 21\n8 -15', zeg: 'Zo gaat het door tot de vijver leeg is. Dan stopt de lus.' },
]
</script>

<!--
UITLEG stap 2: de simulatie (0:16 tot 0:22). Eén klik per denkstap. Ik zeg de zinnen op de slide hardop; de klas leest mee.
Bij klik 1 tot 4: vier vakjes, het begin en de instellingen. Bij klik 5 tot 8: de eerste ronde. Ik zeg: "Regel 6 is dezelfde som als net op papier."
Klik 1: "Ik maak een vakje vissen en zet er 150 in." Klik 2: "De groei is 0,2, dat is 20%." Klik 3: "We vangen 40 per jaar." Klik 4: "Ik tel de jaren en begin bij 0."
Klik 5: "Zijn er nog vissen en is het nog geen jaar 20? Ja." Klik 6: "150 plus 0,2 keer 150, min 40. Dat is 140." Klik 7: "Een jaar verder." Klik 8: "Laat jaar en aantal zien: 1 en 140."
Klik 10: "Dezelfde regel, nu vanaf 140: dat geeft 128." Klik 13: "Bij jaar 8 is vissen niet meer groter dan 0. De lus stopt."
Bij klik 9 tot 12: de tweede ronde, en de klas zegt mee. Ik vraag: "Welke regel is steeds hetzelfde, welk getal steeds anders?" Regel 6, en vissen.
Bij klik 13: de rest in één keer. De computer rekent 8 jaar in een oogwenk. In Python staat in het geheugen 140.0 (een kommagetal, D1.3); round() maakt er in de uitvoer 140 van. De -15 is de som die doorloopt: de vijver is leeg. Het geheugen toont op de slide -14.99; Python zelf bewaart meer cijfers.
Wat ik nog niet uitleg: waarom de lus bij 20 jaar stopt (veiligheid, zodat hij niet eindeloos draait) en hoe je er een grafiek van maakt.
-->

---
layout: statement
---

# Een model laten draaien heet een <Marker>simulatie</Marker>

Zo probeer je wat je in het echt niet kunt proberen

<!--
BEGRIPPEN en CONTROLE 3 (0:22 tot 0:23). Het woord simulatie, nu de klas er een heeft gezien. Dit is het antwoord op de vraag van de les: waarom de werkelijkheid nabouwen?
Er zijn drie redenen, en de klas noemt ze: het duurt in het echt te lang (acht jaar), het is te duur of onomkeerbaar (de vijver leeg), je kunt veel varianten snel proberen.
Een simulatie is geen bewijs dat het in het echt zo gaat: het is zo goed als de aannames. Hoe je dat toetst, komt later in dit thema aan bod, niet vandaag.
Wisbordvraag (controle 3, doel 2): "Een dokter test een nieuw medicijn op echte patiënten. Is dat een simulatie, ja of nee?" Goed is nee: dat is testen in het echt, niet een model laten draaien.
-->

---
clicks: 1
---

# Welke regel is de stap van één jaar?

<div class="regel-vraag">
<div>

```python {lines:true}
vissen = 150
groei = 0.2
vangst = 40
jaar = 0
while vissen > 0 and jaar < 20:
    vissen = vissen + groei * vissen - vangst
    jaar = jaar + 1
    print(jaar, round(vissen))
```

</div>
<div>

<Keuze :opties="['Regel 5', 'Regel 6', 'Regel 7', 'Regel 8']" :goed="1" />

</div>
</div>

<style>
.regel-vraag { display: grid; grid-template-columns: 600px 1fr; gap: 28px; align-items: start; }
.regel-vraag .slidev-code { font-size: 17px !important; }
.slidev-layout .regel-vraag ol.keuze { grid-template-columns: 1fr; margin-top: 8px; }
</style>

<!--
CONTROLE 4 (0:23 tot 0:24). Doel 2. Alle wisbordjes gaan tegelijk omhoog.
Goed is B, regel 6: daar groeit en vangt de vijver, dat is het model in één regel.
Wie A kiest, wijst de lus aan. Ik zeg: de lus herhaalt de stap, de stap zelf staat in regel 6.
Wie C kiest, wijst de jaarteller aan. Die telt alleen mee.
Wie D kiest, wijst de uitvoer aan: die laat het resultaat zien maar rekent niets.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, klik ik opnieuw 5 tot en met 8 en laat ik de klas zeggen welke regel de som doet.
-->

---
layout: statement
build: words
---

# Bovenaan staan de <Marker>instellingen</Marker>

Verander ze en draai opnieuw

<!--
BEGRIPPEN (0:24 tot 0:25). Instelling: een getal dat je bij het begin kiest en dat in het model niet vanzelf verandert (groei, vangst, het beginaantal). Het aantal vissen verandert wel, dat is geen instelling.
In de natuurkunde heten instellingen vaak parameters. Dat woord gebruiken we hier niet, want parameter betekent bij functies al iets (D1.11).
-->

---
clicks: 1
---

# We vangen 30 per jaar. Welke regel verander je?

<div class="regel-vraag">
<div>

```python {lines:true}
vissen = 150
groei = 0.2
vangst = 40
jaar = 0
while vissen > 0 and jaar < 20:
    vissen = vissen + groei * vissen - vangst
    jaar = jaar + 1
    print(jaar, round(vissen))
```

</div>
<div>

<Keuze :opties="['Regel 3', 'Regel 4', 'Regel 6', 'Regel 8']" :goed="0" />

</div>
</div>

<style>
.regel-vraag { display: grid; grid-template-columns: 600px 1fr; gap: 28px; align-items: start; }
.regel-vraag .slidev-code { font-size: 17px !important; }
.slidev-layout .regel-vraag ol.keuze { grid-template-columns: 1fr; margin-top: 8px; }
</style>

<!--
CONTROLE 5 (0:25 tot 0:26). Doel 3. Alle wisbordjes gaan tegelijk omhoog.
Goed is A: vangst = 30 staat in regel 3. De stap in regel 6 verandert niet, daar staat alleen de naam vangst.
Wie C kiest, past het model aan in plaats van de instelling. Ik zeg: "Voor een andere vraag aan hetzelfde model verander je alleen de instelling."
Wie B kiest, verwart de vangst met de jaarteller.
Heeft minder dan 80% het goed, dan laat ik slide 10 nog eens zien, klik 3 en klik 6, en vraag ik: waar komt het getal 40 vandaan?
-->

---

# Hoeveel vangst houdt de vijver vol?

Schrijf een getal op je wisbordje.

<VijverWatAls />

<!--
ONDERZOEKEN (0:26 tot 0:29). Ik bedien deze slide in het venster dat de klas ziet. Eerst voorspelt de klas, dan klik ik.
Ik begin met vangst 40 en begin 150: de lijn zakt naar nul. Ik vraag: "Welke vangst houdt de vijver precies gelijk, op 150 vissen?" Ik geef 30 seconden; de klas schrijft een getal op het wisbordje.
Ik klik op 30: de lijn is vlak. Ik vraag: "Waarom precies 30?" Antwoord: 20% van 150 is 30, de groei en de vangst zijn precies even groot.
Daarna klik ik op 29 en 31: kleine verschillen in vangst geven grote verschillen na 20 jaar. Dit is een kantelpunt.
Bij 20 schiet de lijn omhoog (2017 vissen). De klas ziet dit en ik ga door naar de volgende vraag.
De klas let op de lijn bij vangst 30, 29 en 31. Een leerling verklaart waarom het precies 30 is.
Dan zet ik begin op 100 met vangst 30: nu zakt de lijn. Dezelfde vangst, ander beginaantal, andere uitkomst. Dit komt terug in opdracht 3.
-->

---
clicks: 1
---

# Bij vangst 20 komen er 2017 vissen. Wat is er mis?

<Keuze :opties="['De computer rekent fout', 'Het model neemt aan dat er altijd ruimte is', 'Vangst 20 mag niet', '20 is een te klein getal']" :goed="1" />

<!--
CONTROLE 6 (0:29 tot 0:31). Doel 1. Alle wisbordjes gaan tegelijk omhoog.
Goed is B: een aanname die niet klopt. De computer rekent precies uit wat wij hem vertellen; de fout zit in wat wij aannamen.
Wie A kiest, geeft de computer de schuld. Ik zeg: "Hij doet precies wat de regel zegt. Als de uitkomst gek is, kijk je naar de aannames."
Wie C of D kiest, zoekt de fout in de instelling. De instelling is niet fout: het model heeft geen grens.
Vervolgvraag, mondeling, voor wie sneller is: "Hoe zou je die aanname veranderen?" Dat is werkblad opdracht 6 (vwo).
Heeft minder dan 80% het goed, dan ga ik terug naar de vier aannames op slide 6 en vraag ik welke hier meespeelt.
-->

---
clicks: 3
---

# Samen: een andere vijver

```python
vissen = 200
groei = 0.1
vangst = 10
```

<Voorspel :rijen="[
  { code: 'vissen na jaar 1', uit: '210', bij: 'ik doe' },
  { code: 'vissen na jaar 2', uit: '221', bij: 'wij doen' },
  { code: 'vissen na jaar 3', uit: '233', bij: 'jij doet' },
]" :breed="340" />

<!--
BEGELEIDE INOEFENING en CONTROLE 7 (0:31 tot 0:36). Doel 2. Werkblad opdracht 1: de spoortabel.
Nu deel ik het werkblad uit, niet eerder: bovenaan staat hoe je een jaar uitrekent.
Ik doe: jaar 1 op het bord. "200 plus 0,1 keer 200 is 20, dus 220, min 10 is 210." Dan klik ik (klik 1).
Wij doen: jaar 2 eerst in tweetallen, daarna met de hele klas. 210 + 21 - 10 = 221. Dan klik ik (klik 2).
Jij doet: jaar 3 alleen; iedereen schrijft het getal op het wisbordje en houdt het tegelijk omhoog. 221 + 22,1 - 10 = 233,1. Het programma print 233 (afgerond). Dan klik ik (klik 3).
Veelgemaakte fouten: 230 of 231 (de leerling vergeet dat de groei bij het nieuwe getal hoort, niet bij 200), 243 (vangst vergeten).
Heeft minder dan 80% het goed, dan doen we jaar 3 nog eens samen, met de drie stappen apart: groei uitrekenen, optellen, aftrekken.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: 1 afmaken, 2a, 2b en 3
- Vwo: 1 afmaken, 2, 3 en 4
- Twee minuten alleen. Vast? Hint, buur, docent
- Klaar? Opdracht 7

Thuis havo: 5. Thuis vwo: 5 en 6.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:45). Begin pas als controle 7 voor ongeveer 80% goed ging; anders doe ik eerst jaar 4 van opdracht 1 klassikaal.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint achter op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; opdracht 5 doe je thuis) en klaar (opdracht 7). Tegen vwo zeg ik: "Eerst 2 en 3. Opdracht 4 als je tijd over hebt."
Wie bij controle 7 onder de 80% bleef, werkt eerst met mij aan opdracht 1. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Hoe controleer je dat?" of "Wat is je volgende stap?". Opdracht 2 (de kassa) is op papier; geen computer nodig.
Huiswerk: opdracht 5 (typen, draaien, drie proeven; ongeveer 15 minuten). Vwo: ook opdracht 6, ongeveer 15 minuten extra.
Wie klaar is, doet opdracht 7.
-->

---

# Wat neem je mee uit deze les?

1. Wat is een model? Noem één aanname
2. 100 vissen, groei 0,5, vangst 40. Hoeveel na jaar 1?
3. Welke regel verander je voor groei 10%?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). Ze schrijven het op een briefje met hun naam en leveren dat bij de deur in.
Antwoorden: 1. een nagebouwd stukje werkelijkheid met alleen wat je vraag nodig heeft, plus een van de vier aannames (precies 20%, precies 40, genoeg eten en ruimte, geen ziekte of weer). 2. 100 + 50 - 40 = 110. 3. Regel 2 (groei = 0.1).
Doel 1 is vraag 1, doel 2 vraag 2, doel 3 vraag 3. Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan reken ik aan het begin van R1.2 eerst één vijverronde op het bord voor.
-->

---
layout: end
---

# Waar komen de regels vandaan?

Volgende les: een model maken, van metingen naar regels

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op R1.2. "Jullie kregen 20% groei en 40 vangst gewoon van mij. Maar hoe weet je dat een kopje thee elke stap 10% van het verschil met de kamer verliest? Volgende les halen we de regel zelf uit metingen."
-->
