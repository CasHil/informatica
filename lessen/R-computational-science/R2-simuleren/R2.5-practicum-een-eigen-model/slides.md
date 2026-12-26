---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "R2.5 Practicum: je eigen model bouwen"
info: Informatica havo/vwo, keuzethema R Computational science, subdomein R2 Simuleren.
layout: cover
---

# Practicum: je eigen model bouwen

Je programma geeft een getal. Geloof je het?

<!--
Les R2.5, de eerste van twee lessen van de eindopdracht van thema R (R2.5 en R2.6). Vorige les: R2.4 Experimenteren met een simulatie. Volgende les: R2.6 Eindopdracht.
Ik leg klaar: werkblad R2.5 (één per leerling; ze bewaren het tot en met R2.6), wisbordjes en stiften, briefjes voor het exit-ticket, een pen om af te tekenen. De lijst met tweetallen hangt bij de deur.
Computers: vanaf ongeveer 0:35 (practicum deel 2). In deel 1 werken de tweetallen op papier.
-->

---
clicks: 1
---

# Welk woord in deze regel is de toestand?

```python
temp = temp - factor * (temp - kamer)
```

<Keuze :opties="['factor', 'kamer', 'temp', 'stap']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit R1.2: toestand, modelregel en instelling. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C: temp is het getal dat verandert. Factor en kamer zijn instellingen: je kiest ze en ze blijven gelijk. Stap komt niet in de regel voor.
Wie A of B kiest, verwart toestand en instelling: "Welk getal staat links van het =-teken en verandert elke ronde?" Wie D kiest, noemt iets uit de lus.
Tweede vraag mondeling, uit D1.8: "Wat print for s in range(3): print(s)?" (0, 1, 2). Ik heb dat straks nodig bij het voordoen. Wie 1, 2, 3 zegt, telt vanaf één: dan laat ik het zien met range(3) op het bord. Ik wacht minstens drie seconden en kies met een naamstokje.
Brug: "Vandaag bouw je zo'n model zelf, voor een verschijnsel dat je kiest. De les erna ga je er een vraag mee beantwoorden."
-->

---
clicks: 1
---

# Een springer valt 30 seconden. Welke uitkomst kan kloppen?

Zijn parachute is nog dicht. Ter vergelijking: wandelen is 1,5 m/s, een auto op de snelweg 33 m/s, geluid 340 m/s.

<Keuze :opties="['294 m/s', '55 m/s', '3 m/s', 'Dat kun je niet weten']" :goed="1" />

<!--
ONTDEKKEN (0:03 tot 0:06). Drie programma's, drie uitkomsten na 30 seconden: 294, 55 en 3 meter per seconde. Ik zeg niet welk programma wat doet.
Iedereen schrijft een letter op en houdt het bordje tegelijk omhoog. Goed is B: 55 m/s is ongeveer 200 km/u; dat is wat een springer haalt zonder open scherm. 294 m/s is bijna de snelheid van geluid: dat kan niet. 3 m/s is wandeltempo: zo langzaam valt niemand.
Ik vraag: "Hoe wist je dat? Het programma wist het niet." De klas gebruikte iets wat ze al wist. Ik schrijf het op het bord: een controlefeit. Zonder controlefeit weet je niet of je programma klopt.
Ik zeg eerlijk dat de 294 van een programma zonder luchtweerstand komt (9,8 maal 30). Dat is een aanname (R1.1): het model laat iets weg. De 3 komt van een programma waarin de luchtweerstand te groot is. Bij 3 m/s is c ongeveer 1,1, met een kleine tijdstap. Dat past bij een open parachute.
Brug naar R2.3: "Vorige keer legde je een model naast metingen. Een controlefeit is zo'n meting of bekend feit, maar dan voordat je het model bouwt."
-->

---
clicks: 5
---

# Wat moet de computer weten?

<Modelkaart />

<!--
ONTDEKKEN en CONTROLE 1 (0:06 tot 0:09). De modelkaart van het programma dat 55 m/s gaf. Het verschijnsel staat er al. Vóór elke klik schrijven de tweetallen op het wisbordje wat ze op die regel verwachten; ik loop langs en kies er één. De klas let erop of het antwoord past bij wat er verschijnt. Na klik 5 verklaart een leerling waarom de laatste regel erbij hoort.
Bij klik 1: de toestand, het getal dat verandert. Bij klik 2: de modelregel. Bij klik 3: de instellingen g en c. Bij klik 4: het begin, de tijdstap van 1 seconde (R1.3) en hoe lang. Bij klik 5: het controlefeit. Die regel vergeten de meeste tweetallen; ik vraag dan: "Wat is dit en waarom staat het erbij?"
Wisbordvraag (controle 1, doel 1): "Een leerling draait haar eigen programma, ziet 42 en schrijft dat op als controlefeit op de modelkaart. Is dat een geldig controlefeit, ja of nee?" Goed is nee: een controlefeit weet je zonder je programma.
Mondeling erachteraan: "De Python-code van de springer: is dat de modelkaart? Ja of nee?" Goed: nee, de kaart schrijf je vóór het programma. Wie ja zegt, ziet de kaart als het programma.
Ik zeg: "Vijf dingen op één kaart. Als je die kunt invullen, kun je het programma schrijven. Als je de laatste regel niet kunt invullen, weet je straks niet of je programma klopt."
c is zo gekozen dat de eindsnelheid ongeveer 55 m/s is: de wortel uit 9,8 gedeeld door 0,0032 is 55,3.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een modelkaart invullen
- Elke stap met je handrekening vergelijken
- Vertellen wat thuis af moet zijn

</Stagger>

<!--
DOELEN (0:09 tot 0:10). De doelen komen na de ontdekking: de leerlingen hebben net zelf het controlefeit gevonden.
Waarom dit ertoe doet: wie een model bouwt zonder kaart en zonder controle, weet na een uur niet of het klopt. Wie dat wel doet, kan er in R2.6 een vraag mee beantwoorden.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Doel 1 controleer ik bij CONTROLE 1 en 3 en bij mijlpaal 1, doel 2 bij CONTROLE 2 en 4 en bij mijlpaal 2, doel 3 in het exit-ticket.
-->

---
clicks: 9
---

<script setup>
const code = `v = 0
g = 9.8
c = 0.0032
for s in range(3):
    v = v + g - c * v * v
    print(s + 1, round(v, 1))`
const stappen = [
  { regel: 1, vars: { v: 0 }, zeg: 'De toestand v is de snelheid. Hij begint op 0.' },
  { regel: 2, vars: { g: 9.8 }, zeg: 'Instelling: de zwaartekracht.' },
  { regel: 3, vars: { c: 0.0032 }, zeg: 'Instelling: de luchtweerstand.' },
  { regel: 5, vars: { s: 0, v: 9.8 }, zeg: 'Met de hand: 9,8 min 0 is 9,8. Erbij: 9,8.' },
  { regel: 6, uit: '1 9.8', zeg: 'Eén seconde: 9,8.' },
  { regel: 5, vars: { s: 1, v: 19.29 }, zeg: 'Met de hand: 0,0032 keer 9,8 keer 9,8 is 0,31. Dus 9,8 min 0,31 is 9,49. Erbij: 19,29.' },
  { regel: 6, uit: '2 19.3', zeg: 'Twee seconden: 19,3.' },
  { regel: 5, vars: { s: 2, v: 27.9 }, zeg: 'Weer dezelfde regel: de luchtweerstand is nu groter, dus de winst is kleiner.' },
  { regel: 6, uit: '3 27.9', zeg: 'Drie seconden: 27,9.' },
]
</script>

# Eerst twee stappen met de hand, dan het programma

<CodeSpoor :code="code" :stappen="stappen" />

<!--
VOORDOEN, hardop denken (0:10 tot 0:15). Eén klik per denkstap. Het programma is het model van de modelkaart, drie stappen lang. Het is dezelfde indeling als bij het thee-model van R1.2; de lus is die van R1.3, met een tijdstap van 1 seconde.
Ik loop de code regel voor regel na en noem de waarden hardop. Bij klik 4 en 6 rekent de klas mee op het wisbordje; ze letten erop of hun getal gelijk is aan het getal in het vakje, en een leerling verklaart waarom de winst per seconde kleiner wordt. Haakt iemand af, dan doe ik één stap nog eens op het bord. Wie twijfelt, krijgt een vraag: "Wat weet je nu al?" Ik zeg bij klik 4 en 6 eerst de handrekening hardop en vergelijk dan met het getal in het vakje:
Bij klik 1 tot 3: "Eerst de toestand, dan de twee instellingen. Dat is de kaart."
Bij klik 4: "Nieuwe snelheid is oude snelheid plus 9,8 min de luchtweerstand. De luchtweerstand is nul, want ik val nog niet. Dus 9,8."
Bij klik 5: "En de print laat 1 en 9,8 zien. Dit klopt met mijn handrekening."
Bij klik 6: "Nu heb ik snelheid 9,8. Luchtweerstand: 0,0032 keer 9,8 keer 9,8, dat is ongeveer 0,31. Dus 9,8 min 0,31 is 9,49. Erbij: 19,29."
Bij klik 7: "Print: 2 en 19,3. Mijn handrekening zegt hetzelfde."
Bij klik 8 en 9: "Elke seconde wint hij minder, want de luchtweerstand groeit. Daarom stijgt de snelheid steeds langzamer. Dit moet uiteindelijk naar 55 gaan."
Ik zeg: "Mijn werkwijze: twee stappen op papier, dan het programma. Als ze verschillen, zoek ik eerst waarom."
-->

---
clicks: 1
---

# Konijnen: aantal 20. Wat is het aantal na één jaar?

```python
aantal = aantal + groei * aantal * (1 - aantal / plaats)
```

Groei 0,5. Plaats voor 1000 konijnen. Het stuk `1 - aantal / plaats` remt de groei als het eiland vol raakt.

<Keuze :opties="['30', '10', '20,2', '29,8']" :goed="3" />

<!--
CONTROLE 2 (0:15 tot 0:17). Alle wisbordjes gaan tegelijk omhoog. Goed is D: 1 min 20 gedeeld door 1000 is 0,98; 0,5 keer 20 keer 0,98 is 9,8; 20 plus 9,8 is 29,8.
Wie A kiest, laat de rem (1 min aantal gedeeld door plaats) weg: 20 plus 10. Wie B kiest, geeft alleen de toename zonder het begin. Wie C kiest, rekent 0,5 keer 20 keer 0,02: de rem verkeerd om.
Heeft minder dan 80% het goed, dan schrijf ik de regel in drie stukken op het bord: de rem, de toename, het nieuwe aantal.
-->

---
clicks: 4
---

# Bouw in vier stappen en controleer elke stap

<Stagger :at="1">

- Eén stap, naast je handrekening
- Een lus: eerst drie stappen, dan alles
- Alleen de uitvoer die je nodig hebt
- De uitvoer naast je controlefeit

</Stagger>

<!--
UITLEG stap 3 (0:17 tot 0:19). Eén nieuw idee: je bouwt in stappen en controleert na elke stap, net als bij het raadspel in D1.9. Eén klik per stap; bij elke stap zeg ik wat ik dan test.
1. "Eén stap. De instellingen staan bovenaan, met namen. Ik voer de modelregel één keer uit en print de uitkomst. Klopt die met mijn handrekening? Zo niet, dan zoek ik de fout hier, en niet later in een lus van honderd stappen."
2. "De lus. Eerst drie stappen: klopt het nog met mijn handrekening? Dan de hele duur. Ik kijk of het getal doet wat ik verwacht: stijgen, dalen of gelijk blijven."
3. "De uitvoer. Print niet alle honderd stappen, maar bijvoorbeeld elke vijfde."
4. "Het controlefeit. Ik leg de uitvoer ernaast en schrijf in mijn logboek of het klopt."
Wisbordvraag: "Een tweetal laat de lus meteen honderd stappen draaien en krijgt 3000 als uitkomst. Bij welke bouwstap had het de fout eerder gezien?" Goed: stap 1 of 2, bij één stap of drie stappen naast de handrekening.
Dit is opdracht 4a tot en met 4d op het werkblad. Dit komt niet in deze les: grafieken met een bibliotheek, en meerdere modellen tegelijk.
-->

---

# Zo loopt de eindopdracht

<Eindroute :nu="1" />

<!--
PLANNING (0:19 tot 0:20). Vandaag is het eerste blok. Vijf mijlpalen, drie aftekenmomenten.
Mijlpaal 1: de modelkaart (vandaag, door mij). Mijlpaal 2: het model draait en klopt met het controlefeit; dat is huiswerk en het wordt aan het begin van R2.6 afgetekend, door een buurtweetal en bij steekproef door mij. Mijlpaal 3 en 4: in R2.6, vraag en plan, proeven en conclusie; die controleert je buur, ik doe steekproeven. Mijlpaal 5: het verslag, met een gesprek van enkele minuten.
Ik noem nu de inleverdatum van het verslag. Die kies ik vóór de les, bijvoorbeeld vijf schooldagen na R2.6.
-->

---

# Hiervoor krijg je een cijfer

| onderdeel | punten | wie |
| --- | --- | --- |
| Modelkaart en model | 25 | samen |
| Controle van het model | 10 | samen |
| Vraag en proefplan | 15 | alleen |
| Proeven en resultaten | 15 | alleen |
| Conclusie | 15 | alleen |
| Verslag | 5 | alleen |
| Uitleg in het gesprek | 15 | alleen |

<!--
BEOORDELING (0:20 tot 0:21). Zeven onderdelen, samen 100. Het model en de controle bouw je samen met je partner (35 procent, voor beiden gelijk). Vraag, proeven, conclusie, verslag en gesprek doe je alleen, op hetzelfde model (65 procent). Elke leerling stelt dus een eigen vraag en schrijft een eigen verslag.
De niveaus per onderdeel en de regels over eigen werk staan op het werkblad (korte versie) en bij R2.6. De leerlingen zien nu al waar ze op beoordeeld worden.
Cijfer: 1 plus 9 keer (punten gedeeld door 100), zie R2.6.
Wie de eigen code niet kan uitleggen, krijgt eerst een gesprek en nog geen cijfer. Dat is de afspraak.
-->

---

# Kies een model uit het menu

| | verschijnsel | toestand |
| --- | --- | --- |
| A | Radioactief verval (natuurkunde) | aantal atomen dat nog over is |
| B | Konijnen op een eiland (biologie) | aantal konijnen |
| C | Valschermspringer (natuurkunde) | snelheid |
| D | Sparen en bijstorten (economie) | saldo |
| E | Een medicijn in het bloed (biologie) | hoeveelheid in het bloed |
| F | Eigen idee, ik keur het goed | |

<!--
MENU (0:21 tot 0:23). Zes keuzes; de details staan op het werkblad.
Havo en vwo hetzelfde menu; het verschil zit in de eisen. A en E hebben toeval (A) of een terugkerend moment (E); B, C en D zijn voorspelbaar en het makkelijkst. Ik zeg: "Kies niet het moeilijkste; kies er een waar je een vraag over wilt stellen."
Eigen idee: het verschijnsel moet één toestand hebben die per stap verandert, uit een ander vak komen en een controlefeit hebben. Ik keur dat tijdens deel 1 goed.
Wie dit uit de lessen kent: de epidemie van R2.1 mag niet; die is al gebouwd.
-->

---
clicks: 1
---

# Welk controlefeit past bij het konijnenmodel?

<Keuze :opties="['Het aantal stopt bij de plaats op het eiland', 'Het aantal stijgt voor altijd', 'Het aantal wordt nul', 'Het aantal verdubbelt elk jaar']" :goed="0" />

<!--
CONTROLE 3 (0:23 tot 0:24). Alle wisbordjes gaan tegelijk omhoog. Goed is A: het model remt af als het aantal de plaats nadert, dus het aantal gaat naar 1000.
Wie B of D kiest, vergeet de rem (1 min aantal gedeeld door plaats). Wie C kiest, denkt dat het uitsterft.
Mondeling erachteraan: "Bij de konijnen: is groei 0,5 de toestand? Ja of nee?" Goed: nee, de toestand is het aantal konijnen; groei is een instelling. Wie ja zegt, verwart toestand en instelling.
Heeft minder dan 80% het goed, dan geef ik nog één voorbeeld: sparen met bijstorten, met de formule als controlefeit.
Daarna starten de tweetallen. Wie nog geen model heeft gekozen, kiest nu.
-->

---

# Deel 1: kaart en handrekening

- Wat: opdracht 1 tot en met 3
- De eerste twee minuten werk je zonder hulp
- Vast? Hint, partner, dan ik
- Klaar? Steek je hand op, start 4a

<Timer :minuten="10" />

<!--
PRACTICUM, deel 1 (0:24 tot 0:34). Ik deel nu pas het werkblad uit: het verklapt wat een controlefeit is. Ze schrijven de inleverdatum bij mijlpaal 5. Tweetallen, op papier: opdracht 1 tot en met 3. De typer schrijft de kaart en de meelezer rekent mee; bij de handrekening wisselen ze.
Tijd: model kiezen 2 minuten, kaart 5 minuten, handrekening 3 minuten. Ik zeg de zes punten: wat (opdracht 1 tot en met 3), hoe (tweetal, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achter op het blad, dan de partner, dan ik), het werk (ik teken mijlpaal 1 af) en klaar (hand op en door met 4a).
Ik loop langs elk tweetal, ongeveer een minuut per tweetal, en teken mijlpaal 1 af (zie het lesplan): is de toestand één getal dat verandert, staan de instellingen met getallen, is er een controlefeit dat je zonder het model weet, en staat de handrekening van twee stappen op papier?
Ik teken mijlpaal 1 af tijdens deel 1 en deel 2. Niemand wacht op mij: wie klaar is, gaat door met 4a op de computer.
-->

---
clicks: 1
---

# Handrekening 29,8, programma 30,0. Wat doe je?

<Keuze :opties="['Dichtbij genoeg', 'De handrekening negeren', 'Reken beide na, stap voor stap', 'Het getal in het programma aanpassen']" :goed="2" />

<!--
CONTROLE 4 (0:34 tot 0:35). Alle wisbordjes gaan tegelijk omhoog. Goed is C: het verschil heeft een oorzaak, en die zoek je eerst. In dit voorbeeld ontbreekt de rem: 20 plus 0,5 keer 20 is 30.
Wie A kiest, laat een fout zitten die later groter wordt. Wie B kiest, gooit het controlemiddel weg. Wie D kiest, past het programma aan tot het klopt, en leert niets.
Heeft minder dan 80% het goed, dan zet ik het konijnenvoorbeeld op het bord: de handrekening en het programma naast elkaar.
Daarna gaan de computers aan.
-->

---

# Deel 2: typ één stap en maak er een lus van

- Wat: opdracht 4a en 4b
- De eerste twee minuten werk je zonder hulp
- Vast? Hint, partner, dan ik
- Klaar? 4c en 4d, anders thuis

<Timer :minuten="11" />

<!--
PRACTICUM, deel 2 (0:35 tot 0:46). Computers aan; opstarten kost ongeveer 3 minuten. Wie mijlpaal 1 nog niet heeft, teken ik nu af. Ik zeg de zes punten: wat (opdracht 4a en 4b: typ één stap, vergelijk met je handrekening, maak er dan een lus van), hoe (tweetal, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (partner, dan ik), het werk (4c en 4d zijn huiswerk; mijlpaal 2 toon je in R2.6) en klaar (4c beginnen). Typer en meelezer wisselen na 4b.
Voor het einde stuurt de typer het bestand naar de partner: in R2.6 heeft ieder het programma nodig.
Wat ik zie: een lus van honderd stappen zonder eerst één stap te controleren. Dan zeg ik: "Laat de lus eerst drie keer draaien; klopt dat met je handrekening?"
Wie in de les al klaar is met 4c en 4d, heeft het huiswerk af: mijlpaal 2 vraagt dat het model draait en dat de uitvoer naast het controlefeit is gelegd. Opdracht 5 is extra.
Om 0:44 zeg ik: "Leg je pen neer. Schrijf in je logboek wat af is en wat je thuis doet."
-->

---

# Wat neem je mee uit deze les?

1. Wat is de toestand en het controlefeit van jouw model?
2. Wat is af bij mijlpaal 2?
3. Handrekening en programma verschillen. Wat doe je eerst?

<!--
EXIT-TICKET (0:46 tot 0:49). Ze schrijven het op een briefje met hun naam, ieder voor zich, ook als ze in een tweetal werken. Ze leveren het bij de deur in.
Vraag 1 (doel 1): één getal dat verandert, en een feit dat je zonder het model weet. Vraag 2 (doel 3): het model draait, de uitvoer is naast het controlefeit gelegd, het logboek is bijgewerkt. Vraag 3 (doel 2): beide nalopen, stap voor stap.
Na de les leg ik de briefjes per tweetal naast elkaar en noteer ik het percentage per antwoord. Schrijven twee partners een andere toestand of een ander controlefeit op, dan spreek ik dat tweetal in R2.6 als eerste aan bij het aftekenen van mijlpaal 2.
Vooruitblik (0:49 tot 0:50): "Aan het begin van de volgende les laat je zien dat je model draait. Dan beantwoord je er een vraag mee, met proeven zoals vorige week."
-->
