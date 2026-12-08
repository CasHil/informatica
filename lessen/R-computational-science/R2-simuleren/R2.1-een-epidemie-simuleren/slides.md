---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "R2.1 Een epidemie simuleren"
info: Informatica havo/vwo, keuzethema R Computational science, subdomein R2 Simuleren.
layout: cover
transition: slide-left
---

# Een epidemie simuleren

Honderd mensen, één zieke, en toeval

<!--
Les R2.1. Vorige les: R1.4 Toeval in een model. Volgende les: R2.2 Eenvoudige regels, ingewikkeld gedrag.
Klaarleggen: wisbordjes en stiften, werkblad R2.1 (één per leerling), het bestand epidemie.py (zet het op de leeromgeving of deel het uit; typen kost te veel tijd), exit-tickets.
Dit is een model met verzonnen getallen, geen echte ziekte.
-->

---
clicks: 1
---

# random.random() < 0.15 is waar. Hoe vaak bij 1000 keer?

Ongeveer. Schrijf de letter op je wisbordje.

<Keuze :opties="['15 keer', '150 keer', '850 keer', '1000 keer']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit R1.4, doel 1: een kans in code. Iedereen schrijft, op mijn teken tegelijk omhoog, daarna klikken.
Goed: B. 15% van 1000 is 150. Wie A kiest, leest 0.15 als 15 keer. Wie C kiest, draait het teken om (85%).
-->

---
clicks: 1
---

# Een toevalsmodel is één keer gedraaid. Wat doe je?

<Keuze :opties="['De uitkomst geloven', 'De mooiste uitkomst kiezen', 'Vaak herhalen en alle uitkomsten bekijken', 'De seed op 0 zetten']" :goed="2" />

<!--
VOORKENNIS (0:02 tot 0:04). Ophalen uit R1.4, doel 2: één run zegt weinig.
Goed: C. Wie D kiest, haalt de seed erbij: de seed maakt een run herhaalbaar, maar niet representatief.
Mondeling, uit D1.8, een traceervraag: totaal = 0, dan for i in range(4) met totaal = totaal + i erin. "Welke waarde heeft totaal aan het eind?" Zes. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 4 of 10 zegt, vergeet dat range(4) bij 0 begint en bij 3 stopt: dat heb ik straks nodig bij range(AANTAL).
Brug: "Vandaag doen we dat met een model waar het ertoe doet: een ziekte."
-->

---
clicks: 4
---

# In R2 draai je modellen en onderzoek je ze

<Stagger :at="1">

- Vandaag: een epidemie met toeval
- Dan: regels die samen patronen maken
- Dan: klopt het model, en proeven doen
- Daarna: je eigen model en een eindopdracht

</Stagger>

<!--
OVERZICHT (0:04 tot 0:05). Voorstructurering: wat R2 oplevert en hoe de lessen samenhangen.
"Vandaag een epidemie met toeval. Daarna regels die samen een patroon maken, dan de vraag of een model klopt en hoe je er proeven mee doet. Aan het eind bouw je zelf een model."
Eén klik per punt. Daarna meteen door naar de regels van de epidemie.
-->

---

# Eén besmette in een groep van honderd

- Elke besmette ontmoet per dag 4 mensen
- Ontmoet hij een gezonde: 15% kans op besmetting
- Elke dag 20% kans op herstel
- Hersteld betekent: niet meer besmetbaar

<!--
ONTDEKKEN (0:05 tot 0:06). Lees de vier regels voor. Het zijn verzonnen getallen, geen echte ziekte: een aanname van het model (R1.1), net als dat iedereen iedereen kan tegenkomen. Een run is één keer de simulatie draaien (in R1.4 heette dat een rit). De ontmoetingen zijn willekeurig: iedereen kan iedereen tegenkomen.
Vraag: "Welke regels hebben toeval in zich?" De kans op besmetting en de kans op herstel (de ontmoetingen zelf ook).
-->

---
clicks: 1
---

# Hoe verloopt het aantal besmette mensen?

<Keuze :opties="['Het stijgt elke dag even snel', 'Het stijgt, piekt en daalt weer', 'Het stijgt tot 100 en blijft zo', 'Het blijft ongeveer gelijk']" :goed="1" />

<!--
ONTDEKKEN (0:06 tot 0:08). Eerst voorspellen: iedereen schrijft een letter, niet tonen. Teken ook de curve op het wisbordje als er tijd is.
Klik pas na de simulatie op de volgende slide, of laat de letter pas na de curves zien: dan is het een echte voorspelling.
Wie C kiest, vergeet dat mensen herstellen. Wie A kiest, vergeet dat er steeds minder gezonden over zijn.
-->

---
clicks: 4
---

# Laat de regels draaien

<EpidemieCurves />

<!--
ONTDEKKEN (0:08 tot 0:12). Eerst voorspellen, dan klikken. De getallen komen uit echt Python (random.seed(5)): hetzelfde model als straks in epidemie.py.
Klik 1: één run, drie toestanden. Het aantal besmette stijgt, piekt rond dag 17 (33 mensen) en daalt. Aan het eind is 95 van de 100 mensen ziek geweest.
"Waarom daalt het weer?" Er zijn steeds minder gezonden om te besmetten, en mensen herstellen.
Klik 2: besmette per dag van drie runs. Vraag: "Zelfde regels: zijn de lijnen gelijk?" Bijna, maar niet precies.
Klik 3: acht runs. Kijk bij de vijfde: bijna geen lijn. Stil laten. "Wat is daar gebeurd?"
Klik 4: twintig runs. Vier lopen niet op gang (geel). De eerste besmette herstelde voor hij iemand besmette. Dat staat nergens in de regels: het is toeval.
De klas let bij klik 1 op de vorm van de lijn (stijgen, pieken, dalen) en bij klik 3 en 4 op de lijnen die bijna vlak blijven. Een leerling verklaart waarom de lijn bij de vijfde run vlak blijft, in eigen woorden.
-->

---
layout: statement
build: words
---

# Dezelfde regels, <Marker>soms geen epidemie</Marker>

<!--
ONTDEKKEN (0:12). De ontdekking in één zin. Noem het nu: één besmette in een groep levert soms een uitbraak en soms niet; je weet het pas als je het vaak draait.
Dit is het idee uit R1.4: één run zegt weinig. Op gang komen noemen we: minstens 10 mensen ziek geweest. Het model laat zien wat je met de hand nauwelijks kunt uitrekenen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Beschrijven: de toestanden en overgangen noemen
- Uitvoeren: de rij "nieuw" invullen
- Concluderen: waarom één run niet genoeg is

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen na de ontdekking, anders verklappen ze het.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, en ik kom er bij de controlemomenten en het exit-ticket op terug.
Waarom dit ertoe doet: met zo'n model onderzoeken wetenschappers ziektes, maar ook geruchten en brandende bossen. Je kunt er proeven mee doen die in het echt niet kunnen of niet mogen.
-->

---

# Elke persoon heeft één van drie toestanden

<div style="display: flex; align-items: center; gap: 18px; margin-top: 36px; font-size: 26px; font-weight: 700">
<div style="background: var(--c-sage); padding: 18px 26px; border-radius: 6px">V<br><span style="font-weight: 300; font-size: 20px">vatbaar (gezond)</span></div>
<div style="text-align: center; font-size: 20px">kans 15%<br>per ontmoeting →</div>
<div style="background: var(--c-sunflower); padding: 18px 26px; border-radius: 6px">B<br><span style="font-weight: 300; font-size: 20px">besmet</span></div>
<div style="text-align: center; font-size: 20px">kans 20%<br>per dag →</div>
<div style="background: var(--c-moss); color: var(--c-cream); padding: 18px 26px; border-radius: 6px">H<br><span style="font-weight: 300; font-size: 20px">hersteld</span></div>
</div>

<!--
UITLEG stap 1 (0:14 tot 0:17). Eén nieuw idee: een model is toestanden plus modelregels voor een overgang (R1.2). Wat verandert is de toestand van een persoon; de regels blijven. De getallen 15% en 20% zijn instellingen (R1.1).
Wijs elke pijl aan: "Alleen een gezonde kan besmet worden, en alleen via een ontmoeting met een besmette. Alleen een besmette kan herstellen." Er is geen pijl terug.
Dit heet het SIR-model (susceptible, infected, recovered), bedacht door Kermack en McKendrick in 1927 (zie lesplan, Materiaal). Zeg de letters V, B en H: de Nederlandse letters; de Engelse zijn S, I en R.
Bewust nog niet: een vierde toestand (besmet maar nog niet ziek), vaccineren, dood.
-->

---
clicks: 1
---

# Hersteld ontmoet een besmette. Wat gebeurt er?

<Keuze :opties="['Hij wordt weer besmet', 'Hij raakt weer vatbaar', 'Hij besmet de ander', 'Er gebeurt niets: hij is immuun']" :goed="3" />

<!--
CONTROLE 1 (0:17 tot 0:18). Doel 1. Wisbordjes, tegelijk omhoog.
Goed: D. Wie A kiest, ziet geen pijl van H naar B: kijk naar de slide. Wie C kiest, denkt dat hersteld besmettelijk blijft: alleen B besmet anderen.
Minder dan 80% goed: terug naar het schema, elke pijl aanwijzen.
-->

---
clicks: 7
---

# Eén dag, mens voor mens

<DagSpoor />

<!--
VOORDOEN, hardop denken (0:18 tot 0:26). Acht mensen, 2 ontmoetingen per besmette, kans op besmetting 0,5 en kans op herstel 0,2. Alleen de getallen zijn kleiner dan in het echte model.
Bovenste rij: gisteren. Onderste rij: de kopie waar ik de nieuwe toestand in schrijf. Zwarte rand: wie nu aan de beurt is. Dikke rand met afgeronde hoeken: met wie hij praat. Kleiner gooien: alleen bij een gezonde.
Klik 0: "Gisteren: 2 en 5 zijn besmet, 7 is hersteld. De onderste rij is een kopie. Ik lees steeds uit de bovenste rij en schrijf in de onderste."
Klik 1: "Besmette 2 ontmoet 3. Is 3 gezond? Ja. Dan gooi ik: 0,08. Is dat kleiner dan 0,5? Ja. 3 wordt besmet, in de onderste rij."
Klik 2: "2 ontmoet 7. Is 7 gezond? Nee, hersteld. Dan gooi ik niet en er gebeurt niets."
Klik 3: "Nu mag 2 herstellen. Ik gooi: 0,02, kleiner dan 0,2. 2 is hersteld."
Klik 4: "Nu 5. Die ontmoet 4. Gezond, ik gooi: 0,71. Niet kleiner dan 0,5, niets." Klik 5: "5 ontmoet 0. Gezond, 0,93, niets." Klik 6: "5 gooit voor herstel: 0,48, niet kleiner dan 0,2. 5 blijft besmet."
Klik 7: "De onderste rij is morgen. 3 is nieuw besmet, 2 is hersteld. Let op: 3 was gisteren nog gezond. Hij besmet vandaag nog niemand: ik las steeds uit de bovenste rij."
-->

---
clicks: 5
---

# Dezelfde dag in Python

```python {all|2|3-4|5-8|9-10|11}
def dag(toestand):
    nieuw = toestand.copy()
    for i in range(AANTAL):
        if toestand[i] == "B":
            for ontmoeting in range(CONTACTEN):
                ander = random.randrange(AANTAL)
                if toestand[ander] == "V" and random.random() < KANS:
                    nieuw[ander] = "B"
            if random.random() < HERSTEL:
                nieuw[i] = "H"
    return nieuw
```

<style>
.slidev-layout pre.shiki, .slidev-layout .slidev-code { font-size: 17px !important; }
</style>

<!--
UITLEG stap 2 (0:26 tot 0:29). Eén nieuw idee: de code leest uit de oude toestand en schrijft in een kopie. Per klik wijs ik terug naar de rijen van de vorige slide.
Klik 1 (regel 2): "Dit is de onderste rij: een kopie. .copy() kennen jullie van lijsten."
Klik 2 (regels 3 en 4): "Voor elk mens kijk ik in de bovenste rij: is hij besmet?"
Klik 3 (regels 5 tot 8): "Hij ontmoet CONTACTEN mensen. random.randrange(AANTAL) kiest een nummer van 0 tot en met AANTAL min 1, zoals randint(0, 99). Is die persoon gezond en valt de worp onder de kans? Dan wordt hij in de kopie besmet." Ontmoet iemand zichzelf of een besmette: niets gebeurt, ook geen worp: de en stopt bij de eerste onwaarheid.
Klik 4: "Dan gooit hij nog voor herstel."
Klik 5: "En de nieuwe rij is morgen."
-->

---
clicks: 1
---

# Waarom werkt de code in een kopie?

<Keuze :opties="['Anders werkt random niet', 'Anders is de lijst te kort', 'Een net besmette zou vandaag al besmetten', 'Anders klopt de seed niet']" :goed="2" />

<!--
CONTROLE 2 (0:29 tot 0:30). Doel 2. Wisbordjes, tegelijk omhoog.
Goed: C. Zonder kopie zou 3 uit het voorbeeld, die vandaag besmet raakt, in dezelfde ronde al mensen kunnen besmetten. Alle mensen veranderen tegelijk: dat hoort bij een dag.
Wie A of D kiest, zoekt het bij random: laat de voordoen-slide zien, waar de bovenste rij niet veranderde.
Minder dan 80% goed: slide met de twee rijen nog eens, klik 7.
-->

---
clicks: 1
---

# Honderd mensen, vijftig dagen

```python
toestand = ["V"] * AANTAL
toestand[0] = "B"
besmet = []
for nr in range(DAGEN):
    besmet.append(toestand.count("B"))
    toestand = dag(toestand)
```

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); margin-top: 14px">

besmet: 1, 2, 2, 2, 3, 5, 6, 7, 6, 7, 10, 11, 17, 22, 31, 26, ...

</div>

<!--
UITLEG stap 3 (0:30 tot 0:33). Eén nieuw idee: de dag herhalen en per dag opschrijven hoeveel er besmet zijn. Dat is de lus uit R1.3: de toestand is de lijst, de modelregel is dag(), de tijdstap is één dag en staat vast.
["V"] * AANTAL maakt een lijst met honderd keer "V". Dan wordt mens 0 besmet. count telt hoe vaak "B" voorkomt.
Klik: de eerste zestien waarden van run 1 uit de grafiek (seed 5). Dat zijn de punten van de gele lijn die ze net zagen.
Bewust nog niet: het gemiddelde of een grafiek tekenen (dat komt in R2.3 en R2.4).
-->

---
clicks: 1
---

# KANS staat op 0. Wat zie je?

<Keuze :opties="['De eerste besmette herstelt, niemand erbij', 'Iedereen wordt besmet', 'De epidemie duurt langer', 'De eerste blijft altijd besmet']" :goed="0" />

<!--
CONTROLE 3 (0:33 tot 0:35). Doel 2 en 3. Wisbordjes, tegelijk omhoog.
Goed: A. Zonder kans op besmetting gaat de pijl van V naar B nooit af. De eerste herstelt na gemiddeld 5 dagen (kans 0,2 per dag): de epidemie is er niet.
Wie B kiest, leest KANS als 100%. Wie D kiest, vergeet de kans op herstel.
Brug: "Dit is een proef met het model. In R2.4 doen we er veel meer."
-->

---
clicks: 1
---

# Tel mislukte runs: 4 van 20. Bij 100 runs?

Ongeveer hoeveel lopen niet op gang?

<Keuze :opties="['0 tot 2', 'Ongeveer 20 tot 25', 'Ongeveer 50', 'Ongeveer 100']" :goed="1" />

<!--
CONTROLE 4 (0:35 tot 0:37). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: B. 4 van 20 is 1 op 5; over een groot aantal runs is het ongeveer een kwart (2000 runs van dit model gaven ongeveer 25% mislukt). Met 100 runs is het getal zelf niet vast: 18 of 30 kan ook.
Wie A kiest, vergeet de kans: een groep lijkt gelukkig, maar de runs laten het zien. Wie C kiest, vergelijkt met "munt opgooien".
Zeg erbij: "Eén run zegt weinig. Twintig is beter. Met 1000 weet je het veel beter. Dat deden we met de stoplichten."
-->

---

# Nu jij: draai het model zelf

- Alle routes: opdracht 1 en 2
- Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan buur, dan ik
- Klaar? Havo opdracht 3, vwo opdracht 4

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als controle 3 en 4 goed gingen; anders doe ik eerst opdracht 1 klassikaal.
Het bestand epidemie.py staat klaar op de leeromgeving.
Ik zeg de zes punten: wat (opdracht 1 en 2, daarna de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 3, 4 of 5).
Wie bij controle 3 of 4 fout had, werkt eerst met mij aan opdracht 1. Daarna loop ik rond en vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
Opdracht 1 is op papier: een dag nalopen met gegeven getallen, ook terwijl de computers opstarten (4 minuten). Opdracht 2: epidemie.py openen en draaien, mislukte runs tellen (5 minuten, met opstarten).
Opdracht 3 en 4 zijn voor wie klaar is, anders huiswerk (ongeveer 10 minuten).
Ik loop eerst langs wie bij controle 1 of 2 twijfelde.
-->

---

# Laat zien wat je meeneemt

1. Noem de drie toestanden
2. Besmette ontmoet gezonde, worp 0,31, KANS 0,15. Wat nu?
3. Waarom is één run niet genoeg?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 vatbaar, besmet, hersteld (doel 1). 2 Niets: 0,31 is niet kleiner dan 0,15, de gezonde blijft gezond (doel 2). 3 Toeval: soms komt de epidemie niet op gang, soms wel; pas als je vaak draait zie je het patroon (doel 3).
Ik sorteer de briefjes na de les op vraag 2 en 3: wie twijfelt, krijgt aan het begin van R2.2 één dag met de hand nog eens.
-->

---
layout: end
---

# Volgende les: eenvoudige regels

Hoe ingewikkeld gedrag uit kleine regels komt

<!--
AFSLUITING (0:49). Vooruitblik op R2.2: ook zonder toeval kan een model verrassend gedrag laten zien. Je krijgt een rooster van cellen met drie regels.
-->
