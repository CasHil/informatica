---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "M2.2 De regelkring: meten, beslissen en bijsturen"
info: Informatica havo/vwo, keuzethema M Physical computing, subdomein M2 Ontwikkeling.
layout: cover
---

# De regelkring

Hoe blijft een kamer vanzelf op 20 graden?

<!--
Les M2.2. Vorige les: een apparaat beschrijven met een toestandsdiagram (M2.1). Volgende les: Hoe snel moet een besturing reageren? (M2.3).
Klaarleggen: wisbordjes en stiften, werkblad M2.2 (één per leerling), exit-tickets.
Hardware is niet nodig: de kamer is nagebootst (zie lesplan, Materiaal).
-->

---
clicks: 1
---

# De sensor geeft ruw 220. Hoeveel graden?

0 graden is 140 en 40 graden is 268.

<Keuze :opties="['25 graden', '80 graden', '35 graden', '20 graden']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit M1.4: ijken met twee punten.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: A. (220 min 140) is 80, keer 40 is 3200, gedeeld door 128 is 25.
Wie B (80 graden) kiest, vergeet de verhouding. Wie C (35) kiest, rekent met ruw 252 uit de les. Wie D (20) kiest, rekent met ruw 204.
Tweede vraag mondeling, uit D1.10 en D1.11: "Wat geeft dubbel(7) terug bij def dubbel(x): return x * 2?" (veertien). Ik wacht minstens drie seconden, kies de leerling met een naamstokje en laat een tweede leerling het antwoord herhalen. Wie "x * 2" of "7" zegt, ziet nog niet dat een functie een waarde teruggeeft: dat heb ik straks nodig bij regel.
Brugzin: "Vandaag gebruiken we die graden om iets te besturen: de verwarming van een kamer."
-->

---
clicks: 3
---

# Hoe houd je een kamer op 20 graden?

<KamerGrafiek />

<!--
ONTDEKKEN (0:04 tot 0:12). Dezelfde kamer, dezelfde verwarming, drie keer een uur. De kamer begint op 15 graden, het doel is 20.
Eerst leg ik uit, nog zonder klik: "Plan 1 is een vast schema: de verwarming staat 8 minuten vol aan en daarna op stand 30 procent. Ik heb het uitgerekend voor een gewone dag, 10 graden buiten. Plan 2 kijkt de hele tijd naar de thermometer en zet de verwarming aan als het kouder is dan 20, anders uit."
Klik 1: het schema op een gewone dag. Eerst voorspel ik met de klas: "Waar eindigt de temperatuur na een uur?" Uitkomst: 20,0. Het schema werkt.
Klik 2: hetzelfde schema op een koude dag (4 graden buiten). De klas voorspelt: "Wat gebeurt er nu?" Het wordt maar 15,0. Ik vraag: "Wat is er mis met het schema?" Antwoord: het weet niet dat het kouder is.
Klik 3: plan 2 op de koude dag. Het komt op 20,0, zonder dat iemand iets heeft aangepast. Ik vraag: "Hoe weet plan 2 dat het koud is?" Antwoord: het kijkt naar de thermometer.
Dit is voorspellen, waarnemen, verklaren. De klas let op waar de lijn na een uur eindigt en of iemand iets heeft aangepast. Aan het eind verklaart een leerling waarom plan 2 de kou wel aankan.
Ik zeg nog niets over een regelkring. Vragen die helpen: "Wat doet plan 2 anders?", "Wat moet plan 1 weten om te kunnen werken?"
-->

---
layout: statement
build: words
---

# Meten en bijsturen heet een <Marker>regelkring</Marker>

<!--
ONTDEKKEN, de naam (0:12 tot 0:13). De ontdekking staat er al: het schema stuurt blind, plan 2 meet het resultaat. Dat laatste is wat een regelkring doet.
Ik vergelijk dit met M2.1: daar reageerde het voetgangerslicht op een knop. Hier reageert het systeem op iets wat het zelf veroorzaakt: de verwarming verandert de temperatuur, en de temperatuur bepaalt wat de verwarming doet.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De onderdelen van een regelkring aanwijzen
- Voorspellen wat de regelaar teruggeeft
- Verklaren waarom de temperatuur schommelt

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen na de ontdekking, zodat de klas het verschil tussen een vast schema en meten zelf heeft gezien.
Waarom dit ertoe doet: bijna elke automatische besturing is zo gebouwd: thermostaten, cruisecontrol, een koelkast. Wie de kring begrijpt, kan hem bouwen en weet waarom hij soms schommelt.
Elk doel heeft een werkwoord en zegt hoe je het laat zien: aanwijzen (controle 1, 2 en 5), voorspellen (controle 3 en 6) en verklaren (controle 4). Bij het exit-ticket kom ik erop terug.
-->

---
clicks: 5
---

# De regelkring: meten, beslissen, bijsturen

<Kring />

<!--
UITLEG stap 1 (0:14 tot 0:18). Eén nieuw idee: de kring. Eén klik per onderdeel, ik vraag steeds eerst "wat komt hierna?".
Klik 1: de kamer, het proces dat we willen sturen. Klik 2: de thermometer is de sensor. Hij meet wat de kamer doet en geeft een getal (M1).
Klik 3: de regelaar beslist. Hij vergelijkt het getal met het doel, 20, en kiest wat er moet gebeuren. Het doel komt van buiten: een mens kiest het.
Klik 4: de verwarming is de actuator. Hij doet wat de regelaar kiest. Daardoor verandert de kamer.
Klik 5: de kring is rond. Wat de verwarming doet, meet de sensor weer. Ik zeg: "Dit is het verschil met plan 1: plan 1 had geen pijl terug."
Wat er nog niet bij komt: wat er gebeurt als de sensor ruist of de actuator traag is (slide 10 raakt het even).
-->

---
clicks: 1
---

# Het raam gaat open. Wat merkt de regelkring het eerst?

<Keuze :opties="['De verwarming', 'De thermometer', 'De regelaar', 'Niets, het doel is hetzelfde']" :goed="1" />

<!--
CONTROLE 1 (0:18 tot 0:19), doel 1. De klas houdt de wisbordjes tegelijk omhoog.
Goed: B. Het raam beïnvloedt de kamer, en de sensor meet de kamer. De regelaar hoort het pas van de sensor.
Wie A kiest, denkt dat de actuator het ziet: de verwarming doet alleen wat de regelaar zegt.
Wie C kiest, slaat de sensor over: de regelaar kijkt niet in de kamer, alleen naar het getal van de sensor.
Wie D kiest, ziet niet dat de kamer koud wordt zonder dat iemand het doel verandert. Ik ga dan terug naar slide 3, klik 2 en 3: de kring merkt het.
Heeft minder dan 80% het goed, dan laat ik slide 6 nog eens zien en volg ik de pijlen met mijn vinger.
CONTROLE 2 (mondeling op wisbordjes, doel 1): "Een tuinlamp gaat met een klok om 18:00 aan en om 23:00 uit. Is dat een regelkring, ja of nee?" Goed: nee. De klok meet het licht niet: er is geen terugkoppeling naar een sensor.
-->

---
clicks: 5
---

# Een aan/uit-regelaar in Python

```python {all|1|3-6|8-10|11|12}{lines:true}
DOEL = 20

def regel(temperatuur):
    if temperatuur < DOEL:
        return 1
    return 0

while True:
    ruw = pin0.read_analog()
    temperatuur = (ruw - 140) * 40 / 128
    pin1.write_digital(regel(temperatuur))
    sleep(1000)
```

<!--
UITLEG stap 2 en VOORDOEN (0:19 tot 0:23). Eén nieuw idee: de beslissing als functie van de meting. Eén klik per denkstap.
Klik 1 (regel 1): "Het doel staat bovenaan, één keer. Wil je 22 graden, dan verander je alleen hier."
Klik 2 (regel 3 tot en met 6): "De regelaar is een functie. Hij krijgt de temperatuur en geeft 1 of 0 terug: verwarming aan of uit. Is het kouder dan het doel? Dan aan. Anders uit. Dat is het hele besluit."
Klik 3 (regel 8 tot en met 10): "In de lus eerst meten. De sensor geeft een ruwe waarde. Daar maak ik met de ijking van M1.4 graden van."
Klik 4 (regel 11): "Bijsturen. De uitkomst van regel gaat naar de verwarming. Binnen de haakjes gebeurt eerst het besluit, daarna schrijft pin1 het."
Klik 5 (regel 12): "Een kamer verandert langzaam. In de nabootsing is één seconde slapen één minuut in de kamer."
Ik wijs erop dat er geen variabele toestand is. De meting zegt alles. In M2.1 had het voetgangerslicht geheugen nodig omdat dezelfde knop verschillend moest reageren. Hier hoeft dat niet.
-->

---
clicks: 4
---

# Wat geeft regel(...)? Schrijf het eerst op

<script setup>
const rijen = [
  { code: 'regel(17.0)', uit: '1', bij: 'kouder dan 20: aan' },
  { code: 'regel(19.9)', uit: '1', bij: 'net te koud: aan' },
  { code: 'regel(20.0)', uit: '0', bij: 'niet kouder dan 20: uit' },
  { code: 'regel(23.5)', uit: '0', bij: 'te warm: uit' },
]
</script>

<Voorspel :rijen="rijen" :breed="230" />

<!--
CONTROLE 3 (0:23 tot 0:25), doel 2. Voor elke klik schrijft iedereen het antwoord op het wisbordje en houdt het tegelijk omhoog.
Klik 1 en 2: 1. Klik 3: 0. Dit is de lastige: bij precies 20 is de temperatuur niet kleiner dan het doel, dus uit. De grens zit juist in de vraag.
Klik 4: 0.
Wie bij regel(20.0) 1 schrijft, leest `<` als "kleiner of gelijk". Ik laat het zien met regel 4: 20.0 < 20 is False.
Heeft minder dan 80% het goed, dan geef ik één rij extra op het bord: regel(20.1) en regel(19.99).
-->

---
clicks: 3
---

# Wat doet de temperatuur met zo'n regelaar?

<KamerGrafiek modus="slinger" />

<!--
UITLEG stap 3 (0:25 tot 0:28). Eén nieuw idee: de aan/uit-regelaar schommelt rond het doel. Eerst voorspelt de klas: "Teken op je wisbordje hoe de temperatuur gaat lopen, vanaf 15. Is hij precies 20 en daarna stil?" Daarna klik 1.
Klik 1: de temperatuur stijgt, zakt door het doel heen en schommelt dan. De strook onderin is de verwarming: aan als de balk er staat.
Klik 2: de hoogste temperatuur is 21,9, bijna 2 graden te warm. Ik vraag: "Waarom gaat het door het doel heen?" Antwoord: de verwarming staat bij 20 uit, maar hij is nog warm en de kamer warmt nog even door. De verwarming reageert traag.
Klik 3: de verwarming is 7 keer aan of uit gezet in een uur. Ik zeg: "Een echte verwarmingsketel hoort dit niet te doen. Dat is vervelend en het kan beter. Vwo-leerlingen werken dat later uit (M2.7). Nu is dit goed genoeg."
De klas let op de top van de curve en op de strook van de verwarming. Een leerling verklaart waarom de temperatuur door het doel gaat.
Wat er nog niet bij komt: hysterese en proportionele regeling.
-->

---
clicks: 1
---

# Welke zin klopt over deze regelaar?

<Keuze :opties="['De temperatuur blijft precies op 20', 'De regelaar is kapot als het boven 20 komt', 'De temperatuur schommelt om het doel, dat hoort erbij', 'De verwarming staat de hele tijd aan']" :goed="2" />

<!--
CONTROLE 4 (0:28 tot 0:29), doel 3. De klas houdt de wisbordjes tegelijk omhoog.
Goed: C. De regelaar doet precies wat zijn code zegt; de traagheid van de verwarming zorgt voor het schommelen.
Wie A kiest, verwacht een rechte lijn. Ik ga dan terug naar slide 10, klik 1.
Wie B kiest, denkt dat de regelaar een fout maakt: hij gaat uit bij 20, maar de verwarming heeft nog warmte over. De fout zit niet in de code.
Wie D kiest, heeft de strook onderin niet gezien: de verwarming is soms aan, soms uit.
Heeft minder dan 80% het goed, dan laat ik slide 10 nog eens zien, nu met de verwarmingsstrook erbij.
-->

---
clicks: 1
---

# Het wordt buiten kouder. Wat verander je in de regelaar?

<Keuze :opties="['Het doel', 'De code van regel', 'Hoe vaak je meet', 'Niets: de verwarming staat vanzelf vaker aan']" :goed="3" />

<!--
CONTROLE 5 (0:29 tot 0:30), doel 1. De klas houdt de wisbordjes tegelijk omhoog. Ik verwijs terug naar slide 3, klik 3.
Goed: D. De kring merkt de kou via de sensor. De regelaar hoeft de oorzaak niet te kennen: hij ziet alleen dat de kamer kouder is dan het doel.
Wie A kiest, verwart doel en verstoring: het doel is wat we willen, de kou is wat de kamer afkoelt.
Wie B of C kiest, wil iets bijstellen wat niet kapot is.
Ik zeg: dit is de kracht van terugkoppeling. Het schema van plan 1 moest de kou kennen, de kring niet.
Heeft minder dan 80% het goed, dan laat ik slide 3 bij klik 2 en 3 naast elkaar zien.
-->

---
clicks: 1
---

# Koelkast, doel 5 graden, meting 7,2. Wat geeft regel?

```python
DOEL = 5

def regel(temperatuur):
    if temperatuur > DOEL:
        return 1      # 1 = koelen
    return 0
```

<Keuze :opties="['0, koelen uit', '1, koelen aan', '5', '7,2']" :goed="1" />

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:30 tot 0:35). Werkblad opdracht 1. Ik deel het blad uit terwijl slide 12 nog staat en laat opdracht 1a invullen. Deze slide toont de code, dus die komt pas daarna.
Ik doe: "Een koelkast moet koud blijven, dus de regeling draait om. Bij een verwarming stond hier kleiner dan, bij een koelkast groter dan: koelen als het warmer is dan het doel." Ik schrijf DOEL en het teken op het bord.
Wij doen: de klas zegt welke getallen er moeten staan (1 voor koelen aan, 0 voor uit) en waarom; bij aarzeling vraag ik: "Wanneer moet de koeling aan: als het warmer of kouder is dan 5?"
Jij doet: bij CONTROLE 6 schrijft iedereen het antwoord op het wisbordje: meting 7,2. Goed: B (1, koelen aan): 7,2 is warmer dan 5. Daarna werkblad opdracht 1b: de tabel met vier metingen.
Wie A kiest, draait de vergelijking om. Wie C of D kiest, geeft een getal uit de vraag: de functie geeft alleen 1 of 0 terug.
Heeft minder dan 80% controle 6 goed, dan doe ik opdracht 1b samen met de klas voordat ze zelfstandig werken.
-->

---

# Werk nu zelf verder op het werkblad

- Havo maakt 2a, 2b en 3a
- Vwo maakt 2a, 2b, 2c, 3a
- Werk eerst twee minuten zonder hulp
- Vast? Lees een hint onderaan

Thuis havo: 4. Vwo: 3b, 3c, 4, 5.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Begin pas als moment 4 tot en met 6 goed gingen.
Ik zeg de route: havo 2a, 2b en 3a; vwo 2a tot en met 2c en 3a. Vond je opdracht 1b lastig, dan begin je bij mij.
De eerste twee minuten werkt iedereen zonder hulp. Daarna: eerst een hint onderaan het blad, dan je buur, dan ik.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Ik vraag "Hoe controleer je dat?" en "Wat is je volgende stap?".
Thuis maakt havo opdracht 4, en vwo 3b, 3c, 4 en 5. Wie klaar is en een computer heeft, begint in de les aan opdracht 4. De computer gaat pas aan als opdracht 2 en 3 af zijn.
-->

---

# Wat neem je mee uit deze les?

1. Een regelkring stuurt een proces. Welke drie andere onderdelen heeft de kring, en wat is de terugkoppeling?
2. DOEL is 20. Wat geven regel(19.9) en regel(20.0)?
3. Waarom schommelt de temperatuur bij aan/uit regelen?

<!--
EXIT-TICKET (0:46 tot 0:50). De klas schrijft de antwoorden op een briefje met naam erop en levert het in bij de deur.
Antwoorden: 1 Sensor, regelaar en actuator, en de terugkoppeling: wat de actuator doet, meet de sensor weer (doel 1). 2 regel(19.9) is 1 (aan), regel(20.0) is 0 (uit) (doel 2). 3 De verwarming reageert traag: de regelaar zet hem uit bij 20, maar de kamer warmt nog door, en andersom (doel 3).
Ik sorteer de briefjes na de les op vraag 3.
-->

---
layout: end
---

# Hoe snel moet je reageren?

Volgende les: hoe snel moet een besturing reageren?

<!--
AFSLUITING (0:49). Vooruitblik op M2.3. In de nagebootste kamer was een minuut meten genoeg. Maar bij een slagboom of een robot is een seconde te laat. Hoe zorg je dat een programma op tijd reageert?
-->
