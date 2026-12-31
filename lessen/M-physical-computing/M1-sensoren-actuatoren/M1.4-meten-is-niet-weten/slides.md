---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "M1.4 Meetfouten: ruis en ijken"
info: Informatica havo/vwo, keuzethema M Physical computing, subdomein M1 Sensoren en actuatoren.
layout: cover
---

# Meetfouten: ruis en ijken

Mag je een sensor op zijn woord geloven?

<!--
Les M1.4. Vorige les: actuatoren (M1.3). Volgende les: een apparaat beschrijven met een toestandsdiagram (M2.1).
Klaarleggen: wisbordjes en stiften, werkblad M1.4 (één per leerling), exit-tickets.
Hardware is niet nodig. Zijn er micro:bits met een temperatuursensor op pin0, dan laat ik bij slide 4 en 9 echte metingen zien (zie lesplan, Materiaal).
-->

---
clicks: 1
---

# Wat print dit programma?

```python
metingen = [4, 6, 8, 6]
totaal = 0
for m in metingen:
    totaal = totaal + m
print(totaal / len(metingen))
```

<Keuze :opties="['6.0', '24', '4', '8']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit D1.14 (totaal in een lus) en M1.2 (een sensor geeft een getal). Dit is een traceervraag.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: A (6.0). Delen met / geeft een kommagetal. Wie B (24) kiest, stopt bij het totaal en vergeet te delen. Wie C (4) kiest, deelt wel maar neemt het aantal als uitkomst. Wie D (8) kiest, pakt het grootste getal.
Wie dit niet kan nalopen, kan de spoortabel van slide 10 niet volgen: bij slide 10 doe ik de eerste twee rondes dan extra langzaam.
Vraag mondeling, uit D1.8: "Hoe vaak draait for ronde in range(4)?" (vier keer). Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
Ik zeg erbij: dit rekenen hebben we zo nodig, bij metingen van een sensor.
-->

---
clicks: 1
---

# De sensor ligt stil. Je meet tien keer. Wat staat er?

<Keuze :opties="['Tien keer precies hetzelfde getal', 'Elke keer een hoger getal', 'Bijna hetzelfde, maar niet steeds precies', 'Tien volkomen willekeurige getallen']" :goed="2" />

<!--
ONTDEKKEN (0:04 tot 0:06). De temperatuur verandert niet, niemand raakt de sensor aan. De klas voorspelt eerst, op het wisbordje.
Daarna klik ik en ga ik pas naar de volgende slide. Kiest een leerling hier A of D, dan vraag ik: "Wat is volgens jou de reden?"
Dit is een voorspelling: het telt niet als controle van een leerdoel.
-->

---
clicks: 6
---

# Wat is de echte waarde?

<RuisMeter />

Na zes metingen schrijf je je schatting op.

<!--
ONTDEKKEN (0:06 tot 0:11). Eén klik is twee nieuwe metingen. Dit is een echte sensorwaarde (ruw, 0 tot 1023) van een sensor die stil ligt.
De klas let op hoe de stippen verschillen. Een leerling verklaart waarom de metingen verschillen terwijl de sensor stil ligt.
Bij klik 1 tot en met 3 komen de metingen binnen. Na klik 3 vraag ik: "Schrijf je beste schatting van de echte waarde op je wisbordje. Wat doe je met zes getallen die verschillen?"
Klik 4 en 5: nog vier metingen. Ik laat twee leerlingen hun schatting en hun methode zeggen. Verwacht: "het midden", "het gemiddelde", "waar de meeste stippen zijn".
Klik 6: de streep staat op het gemiddelde, 204. Dat is wat jullie net bedacht hebben.
Ik zeg nog niets over ruis. Vragen die helpen: "Waarom is één meting niet genoeg?" "Welke meting zou je geloven?"
-->

---
layout: statement
build: words
---

# Elke meting schommelt een beetje: dat heet <Marker>ruis</Marker>

<!--
ONTDEKKEN, de naam (0:11 tot 0:12). De ontdekking staat er al: een enkele meting is een gok, veel metingen samen geven een betere schatting.
Nu krijgt het verschijnsel een naam. Ruis zit in elke sensor: in de sensor zelf, in de spanning, in het omrekenen van spanning naar een getal.
Ik zeg: "Het is geen fout in je programma. Het is hoe sensoren zijn."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De spreiding van metingen berekenen
- Uitleggen wat middelen oplevert en kost
- Een ruwe waarde omrekenen naar graden

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na de ontdekking, zodat ze het gemiddelde zelf hebben bedacht.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria; ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: in M2 laat een regelaar een verwarming of een slagboom beslissen op wat de sensor zegt. Een sensor die 3 graden ruist of 5 graden te hoog meet, laat een systeem de verkeerde kant op sturen.
-->

---
clicks: 1
---

# Hoe groot is de ruis? Meet de spreiding

<RuisMeter :vast="true" />

<!--
UITLEG stap 1 (0:13 tot 0:15). Eén nieuw idee: de spreiding, een getal voor de grootte van de ruis.
Dezelfde tien metingen, nu allemaal zichtbaar. Ik vraag: "Wat is de grootste? Wat is de kleinste?" (207 en 201.)
Klik: de spreiding is de grootste min de kleinste, hier 6. Meer ruis betekent meer spreiding.
Wat er nog niet bij komt: standaardafwijking. Spreiding is genoeg om ruis te vergelijken.
-->

---
clicks: 1
---

# Zes metingen: 203, 207, 201, 205, 204, 206. Spreiding?

<Keuze :opties="['4', '6', '204', '207']" :goed="1" />

<!--
CONTROLE 1 (0:15 tot 0:16), doel 1. De klas houdt de wisbordjes tegelijk omhoog.
Goed: B (6): 207 min 201.
Wie A (4) kiest, trekt de eerste meting van het grootste af (207 min 203): het kleinste getal staat niet vooraan.
Wie C (204) kiest, geeft het gemiddelde (204,3) in plaats van de spreiding. Ik vraag dan: "Wat meet het gemiddelde? Wat meet de spreiding?"
Wie D (207) geeft het grootste getal. Heeft minder dan 80% het goed, dan geef ik nog een rij op het bord (198, 202, 200, 205) en gaan we daarna verder.
-->

---
clicks: 3
---

# Wat gebeurt er met de stippen als je gaat middelen?

<Middelen />

<!--
UITLEG stap 2 (0:16 tot 0:19). Eén nieuw idee: de ruis wordt kleiner als je gemiddelden neemt van meer metingen.
Eerst voorspelt de klas, vóór de eerste klik: "Je neemt 12 keer het gemiddelde van 4 metingen. Liggen de stippen verder uit elkaar, even ver of dichter bij elkaar?" Per antwoord gaat een hand omhoog.
Klik 1: 12 losse metingen, spreiding 10 (de blauwe streep is de echte waarde, 204).
Klik 2: 12 gemiddelden van 4 metingen. De stippen liggen dichter bij elkaar, spreiding 4,5.
Klik 3: gemiddelden van 16. Spreiding 2,4. Vwo: "vier keer zoveel metingen, ongeveer de helft van de ruis". Havo: alleen "meer metingen, minder ruis".
De klas let op de spreiding per rij en op de tijd per rij: 10, 40 en 160 ms. Na klik 3 verklaart een leerling wat het middelen kost. Die kosten komen in controle 2 terug.
De getallen zijn de eerste twaalf uitkomsten van meten.py: wie opdracht 4 draait, ziet dezelfde 10,0, 4,5 en 2,4.
Wat er nog niet bij komt: een bewegend gemiddelde of de mediaan.
-->

---
clicks: 11
---

# Zo middelt de computer vier metingen

<script setup>
const code = `totaal = 0
for ronde in range(4):
    totaal = totaal + pin0.read_analog()
gemiddelde = totaal / 4
print(gemiddelde)`
const stappen = [
  { regel: 1, vars: { totaal: 0 }, zeg: 'Eerst een leeg vakje voor het totaal. Er is nog niets gemeten.' },
  { regel: 2, vars: { ronde: 0 }, zeg: 'Ronde 0. Hier meet ik voor de eerste keer.' },
  { regel: 3, vars: { totaal: 204 }, zeg: 'De sensor geeft 204. Dat tel ik bij het totaal op: 0 plus 204.' },
  { regel: 2, vars: { ronde: 1 }, zeg: 'Ronde 1. Weer meten.' },
  { regel: 3, vars: { totaal: 411 }, zeg: 'Nu geeft de sensor 207, een ander getal. 204 plus 207 is 411.' },
  { regel: 2, vars: { ronde: 2 }, zeg: 'Ronde 2.' },
  { regel: 3, vars: { totaal: 613 }, zeg: 'De sensor geeft 202. 411 plus 202 is 613.' },
  { regel: 2, vars: { ronde: 3 }, zeg: 'Ronde 3, de laatste.' },
  { regel: 3, vars: { totaal: 818 }, zeg: 'De sensor geeft 205. 613 plus 205 is 818.' },
  { regel: 4, vars: { gemiddelde: '204.5' }, zeg: 'Klaar met meten. Delen door het aantal metingen, 4: 818 gedeeld door 4 is 204,5.' },
  { regel: 5, uit: '204.5', zeg: 'Eén getal, en minder ruis dan elk van de vier metingen.' },
]
</script>

<CodeSpoor :code="code" :stappen="stappen" />

<style>
.cs { grid-template-columns: minmax(0, 1.8fr) minmax(0, 1fr); }
.cs-code { font-size: 18px; }
</style>

<!--
VOORDOEN (0:19 tot 0:23). Eén klik per denkstap. Dit is de spoortabel uit D1.7, nu met een sensor erin. Ik lees de gedachte voor, met mijn eigen woorden, loop de code regel voor regel na en noem de waarden van totaal hardop. Haakt iemand af, dan ga ik een klik terug.
De eerste vier metingen van slide 4: 204, 207, 202, 205. Bij elke ronde zeg ik dezelfde zin: "De sensor geeft een ander getal, dus ik meet opnieuw."
Bij klik 10: "Het totaal gedeeld door het aantal metingen. Dat 4 staat op twee plaatsen: in de lus en bij het delen. Wat als ik 16 wil? Dan moet ik beide veranderen." Dat is wat de functie meet_gemiddeld(aantal) in het werkblad oplost.
Op een echte micro:bit staat tussen de metingen een sleep(10): de sensor heeft even tijd nodig. Dat zie je in de volgende vraag.
-->

---
class: code-compact
clicks: 1
---

# Hoe lang duurt dit, en wat levert het op?

```python
totaal = 0
for ronde in range(16):
    totaal = totaal + pin0.read_analog()
    sleep(10)
gemiddelde = totaal / 16
```

<Keuze :opties="['Minder ruis, even snel', 'Even veel ruis, 16 keer trager', 'Geen ruis meer, 16 keer trager', 'Minder ruis, 16 keer trager']" :goed="3" />

<!--
CONTROLE 2 (0:23 tot 0:24), doel 2. De klas houdt de wisbordjes tegelijk omhoog.
Goed: D. 16 metingen met 10 ms ertussen kosten 160 ms, een enkele meting 10 ms. Je betaalt tijd, en je krijgt minder ruis.
Wie A kiest, ziet de tijd niet. Ik loop de lus dan na: elke ronde heeft een sleep.
Wie B kiest, ziet de winst niet. Ik ga dan terug naar de slide met de drie rijen.
Wie C kiest, denkt dat middelen de ruis helemaal wegneemt. Het wordt kleiner, niet nul: de spreiding van 16 was nog 2,4.
Heeft minder dan 80% het goed, dan ga ik terug naar de rij met 16 en lees ik de spreiding en de tijd samen voor.
-->

---
clicks: 4
---

# Welke temperatuur hoort bij ruw 236?

<IjkLijn />

<!--
UITLEG stap 3 (0:24 tot 0:28). Eén nieuw idee: ijken. De sensor geeft een ruw getal (M1.2). Om er graden van te maken heb je ijkpunten nodig: twee plekken waarvan je de echte temperatuur weet.
Klik 1: ijswater is 0 graden. De sensor geeft gemiddeld 140. (Gemiddeld: denk aan de ruis, we middelen eerst.)
Klik 2: water van 40 graden, gemeten met een goede thermometer. De sensor geeft 268.
Klik 3: de rechte lijn door beide punten. Dat is een aanname: de sensor reageert overal even sterk. Vwo komt daarop terug in opdracht 6 (huiswerk).
Klik 4: de sensor geeft 236. Ik vraag eerst: "Hoeveel graden? Schrijf het op." (30.) Dan klik ik.
Wat er nog niet bij komt: een formule. Die komt op de volgende slide, uit dezelfde stappen.
-->

---
clicks: 4
---

# Ijken: zo rekent de computer 236 om

<script setup>
const code = `ruw = 236
verschil = ruw - 140
graden = verschil * 40 / 128
print(graden)`
const stappen = [
  { regel: 1, vars: { ruw: 236 }, zeg: 'De sensor geeft 236.' },
  { regel: 2, vars: { verschil: 96 }, zeg: 'Hoeveel hoger is dat dan bij ijswater? Daar gaf de sensor 140. 236 min 140 is 96.' },
  { regel: 3, vars: { graden: '30.0' }, zeg: 'Van ijswater tot water van 40 graden steeg de sensor met 128 (268 min 140). Die 128 horen bij 40 graden. Dus 96 hoort bij 96 keer 40 gedeeld door 128.' },
  { regel: 4, uit: '30.0', zeg: 'Hetzelfde antwoord als op de lijn: 30 graden.' },
]
</script>

<CodeSpoor :code="code" :stappen="stappen" />

<!--
VOORDOEN (0:28 tot 0:31). Eén klik per denkstap, ik zeg wat de tekst onder de code zegt.
Drie getallen om te onthouden: 140 (de ruwe waarde bij 0 graden), 128 (hoeveel de ruwe waarde stijgt over het hele bereik, 268 min 140) en 40 (de graden over dat bereik).
Ik zeg: "Eerst het begin eraf, dan de verhouding." Dat is het hele idee van ijken.
Daarna schrijf ik de functie op het bord: def graden(ruw): return (ruw - 140) * 40 / 128. Dezelfde regels in één functie (D1.11).
-->

---
clicks: 1
---

# De sensor geeft 172. Hoeveel graden is dat?

0 graden is 140 en 40 graden is 268.

<Keuze :opties="['10 graden', '32 graden', '54 graden', '40 graden']" :goed="0" />

<!--
CONTROLE 3 (0:31 tot 0:32), doel 3. De klas houdt de wisbordjes tegelijk omhoog.
Goed: A. (172 min 140) is 32, keer 40 gedeeld door 128 is 10.
Wie B (32 graden) kiest, trekt 140 af maar vergeet de verhouding: ruwe eenheden zijn geen graden.
Wie C (54) kiest, deelt alleen door 3,2 zonder het begin eraf te halen. Ik ga dan terug naar klik 1 van de lijn.
Wie D (40) kiest, pakt het tweede ijkpunt. Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld samen met de klas op het bord: ruw 212 (22,5 graden).
-->

---
clicks: 1
---

# In ijswater geeft de sensor rustig 150. Wat helpt?

De metingen schommelen nauwelijks, maar ijswater is 0 graden en daar hoort 140 bij.

<Keuze :opties="['Meer metingen middelen', 'IJken', 'Een snellere micro:bit', 'Niets, het is gewoon ruis']" :goed="1" />

<!--
CONTROLE 4 (0:32 tot 0:33), doelen 2 en 3 samen. Twee soorten fout, twee middelen.
Goed: B. De metingen liggen rustig bij elkaar (weinig ruis), maar de hele rij zit te hoog: dat is een afwijking, en daar helpt ijken.
Wie A kiest, past het middel voor ruis toe op een afwijking: een gemiddelde van tien keer 150 is nog steeds 150.
Wie D kiest, verwart ruis met afwijking: ruis schommelt, een afwijking blijft staan.
Ik zeg er uitdrukkelijk bij: ruis haal je weg met middelen, een afwijking met ijken. Middelen helpt niet tegen een verkeerd ijkpunt, ijken helpt niet tegen ruis.
-->

---
clicks: 3
---

# Samen: zet ruwe waarden om in graden

0 graden is 140, 40 graden is 268.



| ruw | rekenen | graden |
| --- | --- | --- |
| 188 | ik doe | <b v-click="1">15</b> |
| 220 | wij doen | <b v-click="2">25</b> |
| 252 | jij doet | <b v-click="3">35</b> |

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:33 tot 0:38). Werkblad opdracht 1.
Ik doe 188 op het bord, hardop: "188 min 140 is 48. 48 keer 40 is 1920, gedeeld door 128 is 15."
Wij doen 220: leerlingen zeggen de stappen voor, ik schrijf. Bij aarzeling vraag ik: "Welk getal haal je er eerst af?" Ik klik pas als ze het antwoord op het wisbordje hebben.
Jij doet 252: iedereen werkt alleen, schrijft het antwoord op het wisbordje en houdt het op mijn teken tegelijk omhoog. Klik 3 toont 35. Wie een ander antwoord heeft, laat zien welke stap misging.
Heeft minder dan 80% 252 goed, dan doe ik eerst nog een voorbeeld samen op het bord: ruw 156 (5 graden).
-->

---

# Werk nu zelf verder op het werkblad

- Maak opdracht 2 en 3 alleen
- Werk eerst twee minuten zonder hulp
- Vast? Lees een hint onderaan
- Nog vast? Vraag buur, dan mij

Thuis havo: 4, 5. Vwo: 4, 6, 7. Klaar? Doe 4.

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Begin pas als controle 4 en 5 goed gingen.
Ik zeg: opdracht 2 en 3, alleen; de eerste twee minuten zonder hulp; vast, eerst een hint onderaan het blad, dan je buur, dan ik; ik kijk mee; thuis havo opdracht 4 en 5, vwo 4, 6 en 7; klaar, dan begin je aan opdracht 4.
Wie bij controle 4 of 5 onder de 80% zat, begint met mij aan opdracht 2b.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Hoe controleer je dat?" of "Hoe weet je welk middel past?".
Opdracht 2 (5 minuten) en 3 (3 minuten) kunnen op papier. Opdracht 4 en 5 (Python met meten.py en ijken.py) zijn huiswerk, of in de les voor wie al klaar is en een computer heeft.
Ik laat leerlingen de computer pas opstarten als ze klaar zijn met opdracht 2 en 3, want opstarten kost minuten van de 8.
-->

---

# Wat neem je mee uit deze les?

1. Een stille sensor geeft 398, 405, 401, 396. Spreiding? Waarom verschillen ze?
2. Je meet 8 keer, met 10 ms ertussen. Hoe lang duurt dat, en wat win je?
3. Ruw 204. 0 graden is 140, 40 graden is 268. Hoeveel graden?

<!--
EXIT-TICKET (0:46 tot 0:50). De klas schrijft de antwoorden op een briefje met naam erop en levert het in bij de deur.
Antwoorden: 1 Spreiding 9 (405 min 396), want ruis: elke meting schommelt een beetje (doel 1). 2 Ongeveer 80 ms (8 keer 10), je wint minder ruis (doel 2). 3 (204 min 140) is 64, keer 40 gedeeld door 128 is 20 graden (doel 3).
Na de les noteer ik per vraag het percentage goed en fout. Is minder dan 80% goed bij vraag 3, dan pak ik omrekenen in M2.2 uitgebreider op: die les opent met een ijkopgave. Is het bij vraag 1 of 2 minder dan 80%, dan begin ik de volgende les met één opgave over spreiding en de tijd van 8 metingen.
-->

---
layout: end
---

# Hoe bestuur je een proces?

Volgende les: een apparaat beschrijven met een toestandsdiagram

<!--
AFSLUITING (0:49). Vooruitblik op M2.1. We kunnen nu een betrouwbaar getal meten. Maar wat doe je ermee? Een voetgangerslicht reageert niet altijd hetzelfde op dezelfde knop. In M2.1 beschrijf je zo'n proces met toestanden, zoals in B3.
-->
