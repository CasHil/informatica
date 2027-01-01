---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "R2.1 Een epidemie simuleren"
info: Informatica havo/vwo, keuzethema R Computational science, subdomein R2 Simuleren.
layout: cover
---

# Een epidemie simuleren

Honderd mensen, één zieke, en toeval

<!--
Les R2.1. Vorige les: R1.4 Toeval in een model. Volgende les: R2.2 Eenvoudige regels, ingewikkeld gedrag.
Ik leg klaar: wisbordjes en stiften, werkblad R2.1 (één per leerling), het bestand epidemie.py (zet het op de leeromgeving of deel het uit; typen kost te veel tijd), exit-tickets.
De getallen in dit model horen bij geen echte ziekte.
-->

---
clicks: 1
---

# Hoe vaak is deze regel waar?

`random.random() < 0.15`

Je probeert het 1000 keer. Schat het aantal.

<Keuze :opties="['15 keer', '150 keer', '850 keer', '1000 keer']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit R1.4, doel 1: een kans in code. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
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
- Dan: modellen toetsen en proeven doen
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
- Bij een gezonde: 15% kans op besmetting
- Elke dag 20% kans op herstel
- Hersteld betekent: niet meer besmetbaar

<!--
ONTDEKKEN (0:05 tot 0:06). Ik lees de vier regels voor. De getallen horen bij geen echte ziekte; dat is een aanname van het model (R1.1). Een run is één keer de simulatie draaien (in R1.4 heette dat een rit). De ontmoetingen zijn willekeurig: iedereen kan iedereen tegenkomen.
Ik vraag: "Welke regels bevatten toeval?" De kans op besmetting en de kans op herstel (de ontmoetingen zelf ook).
-->

---
clicks: 1
---

# Hoe verloopt het aantal besmette mensen?

<Keuze :opties="['Het stijgt elke dag even snel', 'Het stijgt, piekt en daalt weer', 'Het stijgt tot 100 en blijft zo', 'Het blijft ongeveer gelijk']" :goed="1" />

<!--
ONTDEKKEN (0:06 tot 0:08). Eerst voorspelt de klas: iedereen schrijft een letter en laat die nog niet zien. Als er tijd is, tekent iedereen ook de curve op het wisbordje.
Niet klikken, anders staat het antwoord er al. Ik ga met de pijl omlaag naar slide 7. Na klik 1 daar kom ik even terug en klik ik het antwoord aan.
Wie C kiest, vergeet dat mensen herstellen. Wie A kiest, vergeet dat er steeds minder gezonde mensen over zijn.
-->

---
clicks: 4
---

# Laat de regels draaien

<EpidemieCurves />

<!--
ONTDEKKEN (0:08 tot 0:12). Eerst voorspelt de klas, dan klik ik. De getallen komen uit echt Python (random.seed(5)): hetzelfde model als straks in epidemie.py.
Bij klik 1: één run, drie toestanden. Het aantal besmette mensen stijgt, piekt rond dag 17 (33 mensen) en daalt. Aan het eind is 95 van de 100 mensen ziek geweest.
Ik vraag: "Waarom daalt het weer?" Er zijn steeds minder gezonde mensen om te besmetten, en mensen herstellen.
Bij klik 2: het aantal besmette mensen per dag in drie runs. Ik vraag: "Dezelfde regels: zijn de lijnen gelijk?" Bijna, maar niet precies.
Bij klik 3: acht runs. Bij de vijfde is bijna geen lijn te zien. Ik zwijg even en vraag dan: "Wat is daar gebeurd?"
Bij klik 4: twintig runs. Vier lopen niet op gang (blauw). De eerste besmette herstelde voordat hij iemand besmette. Dat staat nergens in de regels: het is toeval.
De klas let bij klik 1 op de vorm van de lijn (stijgen, pieken, dalen) en bij klik 3 en 4 op de lijnen die bijna vlak blijven. Een leerling verklaart waarom de lijn bij de vijfde run vlak blijft, in eigen woorden.
-->

---
layout: statement
build: words
---

# Dezelfde regels, <Marker>soms geen epidemie</Marker>

<!--
ONTDEKKEN (0:12). De ontdekking in één zin. Ik zeg nu: één besmette in een groep levert soms een uitbraak en soms niet; je weet het pas als je het vaak draait.
Dit is het idee uit R1.4: één run zegt weinig. Een epidemie komt op gang als minstens 10 mensen ziek zijn geweest. Het model laat zien wat je met de hand nauwelijks kunt uitrekenen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De toestanden en overgangen noemen
- Eén dag met de hand naspelen
- Concluderen waarom één run niet genoeg is

</Stagger>

<!--
DOELEN (0:13 tot 0:14). De doelen komen na de ontdekking, anders verklappen ze het.
Elk doel heeft een werkwoord en zegt hoe je het laat zien: dat zijn de criteria, en ik kom er bij de controlemomenten en het exit-ticket op terug.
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
UITLEG stap 1 en CONTROLE 1 (0:14 tot 0:17). Eén nieuw idee: een model is toestanden plus modelregels voor een overgang (R1.2). Wat verandert is de toestand van een persoon; de regels blijven. De getallen 15% en 20% zijn instellingen (R1.1).
Ik wijs elke pijl aan: "Alleen een gezonde kan besmet worden, en alleen via een ontmoeting met een besmette. Alleen een besmette kan herstellen." Er is geen pijl terug.
Dit heet het SIR-model (susceptible, infected, recovered), bedacht door Kermack en McKendrick in 1927 (zie lesplan, Materiaal). Ik gebruik de Nederlandse letters V, B en H; de Engelse zijn S, I en R.
Wisbordvraag (controle 1, doel 1): "Is CONTACTEN = 4 een toestand van dit model, ja of nee?" Goed is nee: dat is een instelling die vast blijft; alleen V, B en H zijn toestanden.
Dat doe ik nog niet: een vierde toestand (besmet maar nog niet ziek), vaccineren, dood.
-->

---
clicks: 1
---

# Een hersteld persoon ontmoet een besmette. Wat gebeurt er?

<Keuze :opties="['Hij wordt weer besmet', 'Hij raakt weer vatbaar', 'Hij besmet de ander', 'Er gebeurt niets: hij is immuun']" :goed="3" />

<!--
CONTROLE 2 (0:17 tot 0:18). Doel 1. Alle wisbordjes gaan tegelijk omhoog.
Goed: D. Wie A kiest, ziet geen pijl van H naar B. Ik wijs naar de slide. Wie C kiest, denkt dat hersteld besmettelijk blijft: alleen B besmet anderen.
Heeft minder dan 80% het goed, dan ga ik terug naar het schema en wijs ik elke pijl aan.
-->

---
clicks: 7
---

# Eén dag, mens voor mens

<DagSpoor />

<!--
VOORDOEN, hardop denken (0:18 tot 0:26). Acht mensen, 2 ontmoetingen per besmette, kans op besmetting 0,5 en kans op herstel 0,2. Alleen zijn de getallen kleiner dan in het echte model.
Bovenste rij: gisteren. Onderste rij: de kopie waar ik de nieuwe toestand in schrijf. Donkere rand: wie nu aan de beurt is. Dikke rand met afgeronde hoeken: met wie hij praat. Ik gooi alleen bij een gezonde: de worp moet kleiner zijn dan de kans.
Bij klik 0: "Gisteren: 2 en 5 zijn besmet, 7 is hersteld. De onderste rij is een kopie. Ik lees steeds uit de bovenste rij en schrijf in de onderste."
Bij klik 1: "Besmette 2 ontmoet 3. Is 3 gezond? Ja. Dan gooi ik: 0,08. Is dat kleiner dan 0,5? Ja. 3 wordt besmet, in de onderste rij."
Bij klik 2: "2 ontmoet 7. Is 7 gezond? Nee, hersteld. Dan gooi ik niet en er gebeurt niets."
Bij klik 3: "Nu mag 2 herstellen. Ik gooi: 0,02, kleiner dan 0,2. 2 is hersteld."
Bij klik 4: "Nu 5. Die ontmoet 4. Gezond, ik gooi: 0,71. Niet kleiner dan 0,5, niets." Bij klik 5: "5 ontmoet 0. Gezond, 0,93, niets." Bij klik 6: "5 gooit voor herstel: 0,48, niet kleiner dan 0,2. 5 blijft besmet."
Bij klik 7: "De onderste rij is morgen. 3 is nieuw besmet, 2 is hersteld. Let op: 3 was gisteren nog gezond. Hij besmet vandaag nog niemand: ik las steeds uit de bovenste rij."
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
UITLEG stap 2 (0:26 tot 0:29). Eén nieuw idee: de code leest uit de oude toestand en schrijft in een kopie. Bij elke klik wijs ik terug naar de rijen van de vorige slide.
Bij klik 1 (regel 2): "Dit is de onderste rij: een kopie. .copy() kennen jullie van lijsten."
Bij klik 2 (regels 3 en 4): "Voor elk mens kijk ik in de bovenste rij: is hij besmet?"
Bij klik 3 (regels 5 tot 8): "Hij ontmoet CONTACTEN mensen. random.randrange(AANTAL) kiest een nummer van 0 tot en met AANTAL min 1, zoals randint(0, 99). Is die persoon gezond en valt de worp onder de kans? Dan wordt hij in de kopie besmet." Ontmoet iemand zichzelf of een besmette, dan gebeurt er niets, ook geen worp: de en stopt bij de eerste onwaarheid.
Bij klik 4: "Dan gooit hij nog voor herstel."
Bij klik 5: "En de nieuwe rij is morgen."
-->

---
clicks: 1
---

# Waarom werkt de code in een kopie?

<Keuze :opties="['Anders werkt random niet', 'Anders is de lijst te kort', 'Een net besmette zou vandaag al besmetten', 'Anders klopt de seed niet']" :goed="2" />

<!--
CONTROLE 3 (0:29 tot 0:30). Doel 2. Alle wisbordjes gaan tegelijk omhoog.
Goed: C. Zonder kopie zou 3 uit het voorbeeld, die vandaag besmet raakt, in dezelfde ronde al mensen kunnen besmetten. Alle mensen veranderen tegelijk: dat hoort bij een dag.
Wie A of D kiest, zoekt het bij random. Ik laat de voordoen-slide zien, waar de bovenste rij niet veranderde.
Heeft minder dan 80% het goed, dan laat ik de slide met de twee rijen nog eens zien, klik 7.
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
UITLEG stap 3 en CONTROLE 4 (0:30 tot 0:33). Eén nieuw idee: de dag herhalen en per dag opschrijven hoeveel er besmet zijn. Dat is de lus uit R1.3: de toestand is de lijst, de modelregel is dag(), de tijdstap is één dag en staat vast.
["V"] * AANTAL maakt een lijst met honderd keer "V". Dan wordt mens 0 besmet. count telt hoe vaak "B" voorkomt.
Ik klik: de eerste zestien waarden van run 1 uit de grafiek (seed 5). Dat is het blauwe vlak van de eerste run die ze net zagen.
Wisbordvraag (controle 4, doel 3): "De computer rekent dag 14 van de epidemie door. Is dat een run, ja of nee?" Goed is nee: dat is één dag, een run is het hele model van dag 0 tot dag 50.
Dat doe ik nog niet: het gemiddelde of een grafiek tekenen (dat komt in R2.3 en R2.4).
-->

---
clicks: 1
---

# KANS staat op 0. Wat zie je?

<Keuze :opties="['De eerste besmette herstelt, niemand erbij', 'Iedereen wordt besmet', 'De epidemie duurt langer', 'De eerste blijft altijd besmet']" :goed="0" />

<!--
CONTROLE 5 (0:33 tot 0:35). Doel 2 en 3. Alle wisbordjes gaan tegelijk omhoog.
Goed: A. Zonder kans op besmetting gaat de pijl van V naar B nooit af. De eerste herstelt na gemiddeld 5 dagen (kans 0,2 per dag): de epidemie is er niet.
Wie B kiest, leest KANS als 100%. Wie D kiest, vergeet de kans op herstel.
Brug: "Dit is een proef met het model. In R2.4 doen we er veel meer."
-->

---
clicks: 1
---

# 4 van 20 runs komen niet op gang. Bij 100?

Hoeveel runs verwacht je ongeveer?

<Keuze :opties="['0 tot 2', 'Ongeveer 20 tot 25', 'Ongeveer 50', 'Ongeveer 100']" :goed="1" />

<!--
CONTROLE 6 (0:35 tot 0:37). Doel 3. Alle wisbordjes gaan tegelijk omhoog.
Goed: B. 4 van 20 is 1 op 5; over een groot aantal runs is het ongeveer een kwart (2000 runs van dit model gaven ongeveer 25% mislukt). Met 100 runs is het getal zelf niet vast: 18 of 30 kan ook.
Wie A kiest, vergeet dat mislukken een vaste kans heeft: die 4 van 20 was geen geluk. Wie C kiest, vergelijkt met "munt opgooien".
Ik zeg erbij: "Eén run zegt weinig. Twintig is beter. Met 1000 weet je het veel beter. Dat deden we met de stoplichten."
-->

---

# Nu jij: draai zelf het model

- Iedereen: opdracht 1 en 2
- Twee minuten alleen. Vast? Hint, buur, docent
- Klaar? Havo 3, vwo 4, dan 5

Thuis havo: 3. Thuis vwo: 4.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:46). Begin pas als controle 5 en 6 goed gingen; anders doe ik eerst heel opdracht 1 klassikaal.
Nu deel ik het werkblad uit. Eerst doen we persoon 1 van opdracht 1a samen op het wisbordje, met hulpvragen ("Wat is de toestand van persoon 3 gisteren?", "Is 0,35 kleiner dan 0,4?", "In welke rij schrijf je het resultaat?"). Daarna werken ze zelf verder.
Het bestand epidemie.py staat klaar op de leeromgeving.
Ik zeg de zes punten: wat (opdracht 1 en 2, daarna de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint achter op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 3, 4 of 5).
Wie bij controle 5 of 6 een fout antwoord gaf, werkt eerst met mij aan opdracht 1. Daarna loop ik rond en vraag ik "Hoe controleer je dat?" of "Wat is je volgende stap?".
Opdracht 1 is op papier: een dag nalopen met gegeven getallen, ook terwijl de computers opstarten (4 minuten). Opdracht 2: epidemie.py openen en draaien, mislukte runs tellen (5 minuten, met opstarten).
Opdracht 3 en 4 zijn voor wie klaar is, anders huiswerk (ongeveer 10 minuten).
Ik loop eerst langs wie bij controle 2 of 3 twijfelde.
-->

---

# Wat neem je mee uit deze les?

1. Noem de drie toestanden
2. Besmet ontmoet gezond. Worp 0,31, KANS 0,15. En dan?
3. Waarom is één run niet genoeg?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Ze schrijven het op een briefje met hun naam en leveren dat bij de deur in.
Antwoorden: 1 vatbaar, besmet, hersteld (doel 1). 2 Niets: 0,31 is niet kleiner dan 0,15, de gezonde blijft gezond (doel 2). 3 Toeval: soms komt de epidemie niet op gang, soms wel; pas als je vaak draait zie je het patroon (doel 3).
Ik sorteer de briefjes na de les op vraag 2 en 3. Wie twijfelt, doet aan het begin van R2.2 nog eens één dag met de hand.
-->

---
layout: end
---

# Volgende les: eenvoudige regels

Hoe ingewikkeld gedrag uit kleine regels komt

<!--
AFSLUITING (0:49). Vooruitblik op R2.2: ook zonder toeval kan een model verrassend gedrag laten zien. Je krijgt een rooster van cellen met drie regels.
-->
