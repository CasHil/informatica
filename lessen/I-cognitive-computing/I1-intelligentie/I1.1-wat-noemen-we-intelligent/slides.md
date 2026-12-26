---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "I1.1 Wanneer noem je een computer intelligent?"
info: Informatica havo/vwo, keuzethema I Cognitive computing, subdomein I1 Intelligent gedrag.
layout: cover
---

# Wanneer noem je een computer intelligent?

Mens of programma: merk jij het verschil?

<!--
Les I1.1. Eerste les van keuzethema I. Volgende les: I1.2 Wat AI doet: waarnemen, leren, redeneren, handelen.
Klaarleggen: wisbordjes en stiften, werkblad I1.1 (één per leerling, pas uitdelen bij slide 16), exit-tickets.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
def groet(naam):
    if naam == "Sam":
        return "Hoi Sam!"
    return "Goedendag."

print(groet("Noor"))
```

<Keuze :opties="['Hoi Noor!', 'Goedendag.', 'Hoi Sam!', 'Een foutmelding']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.5 en D1.10: een functie met if en een vaste uitkomst.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik. Antwoord: B.
Wie A kiest, denkt dat het programma de naam zelf overneemt: dat staat nergens in de code.
Wie C kiest, leest de if verkeerd: Noor is niet Sam.
Ik zeg erbij: "Dit programma doet alleen wat de schrijver heeft bedacht. Onthoud dat voor straks." Dat is ook B1.1: een algoritme is een vaste lijst stappen.
Tweede vraag mondeling, uit B1.1: "Wat is een algoritme?" (een stappenplan met precieze stappen dat voor elke invoer werkt en stopt). Ik wacht minstens drie seconden, kies met een naamstokje en laat een tweede leerling het in eigen woorden herhalen.
-->

---

# Eerst wat intelligent is, dan hoe het werkt

- Vandaag: de test voor intelligent gedrag
- Volgende les: de vier processen erachter
- Daarna: leren van voorbeelden

<!--
OVERZICHT (0:03 tot 0:04). De voorstructurering van de unit: wat levert hij op en hoe hangen de lessen samen. Ik klik niet; dit duurt één minuut.
Ik zeg: "Aan het eind van deze unit weet je wat we bedoelen als we een systeem intelligent noemen en waaruit dat gedrag bestaat. Vandaag begin je met één test."
Ik loop de drie punten langs: vandaag de test (I1.1), dan de vier processen (I1.2), daarna hoe een systeem leert van voorbeelden (I2). Ik verklap de ontdekking niet.
-->

---
clicks: 2
---

# Een van deze twee is een programma

<Gesprek :vragen="['Ik ben moe.', 'Ik heb slecht geslapen.']" :p="['Waarom ben je moe?', 'Hoe lang heb je al slecht geslapen?']" :q="['Ik ook. In december wil je alleen maar slapen.', 'Vervelend. Te laat naar bed, of lag je te piekeren?']" />

<!--
ONTDEKKEN (0:04 tot 0:08). Ik typ dezelfde zinnen naar twee onbekenden, P en Q. Bij elke klik komt er één zin.
Na klik 2: iedereen schrijft P, Q of "weet ik niet" op het wisbordje en houdt het tegelijk omhoog. Dat is de eerste stemming.
Verwacht een verdeelde klas. Ik vraag een leerling die P koos: "Waarom?" en een leerling die Q koos: "Waarom?"
Ik zeg nog niet wie het programma is. Ik vraag: "Hoe kunnen we het zeker weten?" Ik wil horen: stel een vraag die het niet verwacht.
-->

---
clicks: 3
---

# Stel een vraag die niemand voorzag

<Gesprek :vragen="['Wat is groter, een olifant of een muis?', 'Wat is 17 keer 23?']" :p="['Wat denk jij zelf?', 'Wat denk jij zelf?']" :q="['Een olifant, natuurlijk. Waarom vraag je dat?', 'Even rekenen: 391.']" :labels="['Programma', 'Mens']" />

<!--
ONTDEKKEN (0:08 tot 0:11). Klik 1: olifant. Klik 2: rekensom. Ik vraag de klas vóór klik 3: "Wie is het programma?" Klik 3: P is het programma.
Ik vraag: "Wat deed jullie oordeel omslaan?" Een leerling legt het uit. Dit antwoord wil ik horen: P had geen antwoord op iets wat niemand had voorzien.
Wie bij de eerste stemming P koos, had gelijk, maar op de verkeerde grond. Ik zeg dat erbij: in het eerste gesprek was het programma te overtuigend.
-->

---

# Dit is alles wat P kan

```python {all|2|3-4|5-6|7-8|9}{lines:true}
def antwoord(zin):
    zin = zin.lower().strip(".?! ")
    if zin.startswith("ik ben "):
        return "Waarom ben je " + zin[7:] + "?"
    if zin.startswith("ik heb "):
        return "Hoe lang heb je al " + zin[7:] + "?"
    if "vader" in zin or "moeder" in zin:
        return "Vertel eens meer over je gezin."
    return "Wat denk jij zelf?"
```

<!--
ONTDEKKEN (0:11 tot 0:14). P heeft vier vaste regels: drie keer een if en één vaste reactie. Geen enkele regel begrijpt iets. Per klik één stuk: welk antwoord uit het gesprek komt hieruit? Ik loop de code na met "Ik ben moe" en noem de waarden hardop: zin is "ik ben moe", zin[7:] is "moe". Haken leerlingen af, dan laat ik hen zelf een zin door de regels volgen.
"Ik ben moe" komt in regel 3 en 4 terecht, "Ik heb slecht geslapen" in regel 5 en 6. "Wat is groter?" valt door naar regel 9.
Voor wie vraagt: `startswith` is waar als de zin zo begint, `strip` haalt tekens van begin en eind weg, `zin[7:]` is de zin vanaf teken 7, dus zonder "ik ben ". Dit is een eenvoudige versie van ELIZA, een gespreksprogramma uit 1966 dat veel mensen voor de gek hield.
Ik vraag: "Hoeveel regels moet ik erbij schrijven om elke vraag te beantwoorden?" De klas voelt: te veel.
-->

---
layout: statement
build: words
---

# Je ontdekte het met een vraag die <Marker>niemand voorzag</Marker>

<!--
ONTDEKKEN (0:14). De ontdekking in één zin. Nu krijgt het een naam: intelligent gedrag zie je bij iets nieuws.
Ik laat één leerling in eigen woorden zeggen wat jullie zojuist deden.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Zeggen of gedrag intelligent is, en waarom
- Vaste regels en AI uit elkaar houden
- Cognitive computing in één zin uitleggen

</Stagger>

<!--
DOELEN (0:14 tot 0:15). Ik laat dit pas na de ontdekking zien, zodat het spel niets verklapt.
Waarom dit ertoe doet: in dit keuzethema bouw je zelf iets met AI. Dan moet je weten wat het wel en niet kan, en wat je er eigenlijk mee bedoelt.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria. Elk doel komt terug: doel 1 bij controle 1, doel 2 bij controle 2, doel 3 bij controle 3 en 4 en in het exit-ticket.
-->

---
clicks: 4
---

# Wat doet het bij iets nieuws?

<NieuweSituatie />

<!--
UITLEG stap 1 (0:15 tot 0:18). Eén nieuw idee: de test voor intelligent gedrag. Wat doet het systeem in een situatie die niemand specifiek heeft uitgeschreven?
Vóór elke klik zegt de klas wat ze verwacht. Dan klik ik. Ik zeg waarop de klas let: is de situatie echt nieuw? Een leerling legt uit waarom het schaakprogramma wel en de rekenmachine niet met iets nieuws omgaat.
Bij de rekenmachine, deur en thermostaat is er niets nieuws: één regel dekt alle gevallen. Bij het schaakprogramma is de stand echt nieuw, en toch kiest het een goede zet.
Ik zeg erbij: het schaakprogramma zoekt vooruit met een slimme regel die een mens schreef. Intelligent gedrag betekent dus niet automatisch dat het systeem leert. Hoe het werkt is een andere vraag.
Nieuw voorbeeld voor de klas: "Een kassa scant een nieuwe streepjescode. Is de situatie nieuw?" (Nee, één regel zoekt de prijs op in een lijst.)
-->

---
clicks: 1
---

# Welk systeem laat het meeste intelligent gedrag zien?

<Keuze :opties="['De koffieautomaat', 'De roltrap die start als er iemand aankomt', 'De app die een onbekende plant herkent', 'De parkeerautomaat']" :goed="2" />

<!--
CONTROLE 1 (0:18 tot 0:20). Doel 1. Iedereen houdt het wisbordje tegelijk omhoog. Antwoord: C.
Wie A, B of D kiest, kijkt naar "slim lijken" in plaats van naar de test. Ik vraag: "Wat gebeurt er bij iets nieuws?" Eén regel dekt alles bij A, B en D. Geen twee planten zien er hetzelfde uit, en toch vindt de app de naam.
Heeft minder dan 80% het goed, dan laat ik slide 9 nog één keer zien, nu met "voorzien of niet?" als vraag bij elke rij.
-->

---
clicks: 1
class: cols-2-slide
---

# Vaste regels doen alleen wat de schrijver voorzag

<div class="cols-2">
<div>

**Programma met vaste regels**

Een mens schreef een regel voor elk geval. Iets nieuws gaat mis.

</div>
<div v-click>

**Kunstmatige intelligentie**

Een systeem dat ook bij iets nieuws gedrag laat zien dat wij bij mensen intelligent noemen.

</div>
</div>

<!--
UITLEG stap 2 (0:20 tot 0:23). Eén nieuw idee: twee soorten systemen. Links het programma van het begin (groet en P), rechts de naam voor het andere: kunstmatige intelligentie, afgekort AI.
Eerst links. Ik vraag: "Wat is een voorbeeld uit het begin van de les?" Dan klik ik voor rechts.
Let op de omschrijving: AI wordt omschreven door het gedrag, niet door de techniek. Zo hoort P er niet bij: P laat dat gedrag niet zien. Het schaakprogramma van slide 9 wel: geen regel per stand, wel een algemene manier van vooruitzoeken.
Ik behandel nu nog niet hoe AI het doet (leren van voorbeelden, volgende les en I2.1).
-->

---
clicks: 4
---

# Is dit AI? Drie vragen

<Onderzoek systeem="Een app die foto's met een hond zoekt" :stappen="[{ vraag: 'Wat is het doel?', antwoord: 'Foto’s met een hond vinden.' }, { vraag: 'Wat is nieuw?', antwoord: 'Een ras en een houding die de app nog nooit zag.' }, { vraag: 'Wie voorzag dat?', antwoord: 'Niemand schreef regels over oren en staarten.' }]" oordeel="Ja: AI." />

<!--
VOORDOEN, hardop denken (0:23 tot 0:26). Eén klik per denkstap. Ik zeg per klik:
Klik 1: "Eerst het doel. Wat probeert dit systeem te bereiken? Foto's met een hond vinden."
Klik 2: "Nu de test van daarnet. Wat is hier nieuw? Een hond die de app nog nooit zag, in een houding die niemand bedacht. Vindt hij hem toch? Ja."
Klik 3: "Had een programmeur dat kunnen voorzien? Ik zou geen regel kunnen schrijven die elke hond dekt. Het gedrag komt dus niet uit regels die iemand uitschreef."
Klik 4: "Dus: gedrag dat we bij een mens intelligent noemen. Dit is AI."
Vanaf klik 2 laat ik de klas de vraag zelf zeggen voordat ik klik.
-->

---
clicks: 1
---

# Een lift stuurt je naar de verdieping die je indrukt

<Keuze :opties="['Een programma met vaste regels', 'Kunstmatige intelligentie', 'Beide', 'Geen van beide']" :goed="0" />

<!--
CONTROLE 2 (0:26 tot 0:28). Doel 2. Iedereen antwoordt op het wisbordje. Antwoord: A.
Ik pas de drie vragen toe: het doel is duidelijk. Wat is nieuw? Niets, want elke knop heeft één regel.
Wie B kiest, vindt "slim" en "AI" hetzelfde. Dan ga ik terug naar slide 9 en de test.
Wie C kiest, twijfelt omdat de lift automatisch gaat: de regel gaat wel automatisch, maar de situatie is niet nieuw.
Heeft minder dan 80% het goed, dan doe ik een tweede voorbeeld op het bord (een sluisdeur op een timer) voordat ik verderga.
-->

---
clicks: 1
class: cols-2-slide
---

# Cognitive computing: systemen die leren van data

<div class="cols-2">
<div>

**Het systeem**

Het neemt waar, leert van data en redeneert, ook bij taal en beeld.

</div>
<div v-click>

**Anders dan vaste regels**

Er is geen vooraf geschreven regel voor elk geval. Het systeem redt zich ook als het niet zeker weet wat het ziet.

</div>
</div>

<!--
UITLEG stap 3 (0:28 tot 0:30). Eén nieuw idee: cognitive computing is de naam van dit thema. Het gaat om AI-systemen die waarnemen, leren van data en redeneren en anders werken dan programma's met vaste regels.
Waarnemen, leren en redeneren werk ik hier nog niet uit: dat is de volgende les. Ik zeg dat: "Volgende week ontleden we die drie."
Een voorbeeld dat de klas kent: een systeem dat röntgenfoto's bekijkt en de arts een lijst met kansen geeft.
CONTROLE 3 (wisbordje). Ik lees dit nieuwe voorbeeld voor: "Een app zet gesproken zinnen om in tekst. Hij leerde van duizenden opnames en leidt uit de rest van de zin af of je 'mij' of 'mei' zegt. Is dat cognitive computing, ja of nee?" (Antwoord: ja, het neemt geluid waar, leert van opnames en redeneert welk woord het beste past. Wie nee schrijft, denkt alleen aan robots of medische foto's.)
Het examenprogramma definieert cognitive computing niet: I1 vraagt naar de processen voor intelligent gedrag en I2 naar de kenmerken en het verschil met traditionele digitale artefacten. In de praktijk lopen "cognitive computing" en "AI" door elkaar; dat zeg ik er eerlijk bij. Bron: Examenprogramma informatica havo/vwo (vanaf 2019), examenblad.nl; keuzethemas.nl/keuzemodule/cognitive-computing.
-->

---
clicks: 1
---

# Welke omschrijving past bij cognitive computing?

<Keuze :opties="['Een snelle computer', 'Een programma dat alleen rekent', 'Een rekenmachine met geheugen', 'Een systeem dat waarneemt, leert van data en redeneert']" :goed="3" />

<!--
CONTROLE 4 (0:30 tot 0:32). Doel 3. Iedereen antwoordt op het wisbordje. Antwoord: D.
Wie A kiest, verwart snelheid met intelligentie. Wie B of C kiest, kijkt naar een traditioneel programma.
Heeft minder dan 80% het goed, dan laat ik slide 14 nog één keer zien, met de drie werkwoorden hardop.
-->

---
clicks: 1
---

# Samen: opdracht 1 op het werkblad

Vul per systeem de hele rij in.

<div v-click>

Systeem 3, alleen: vaste regels of AI? Schrijf V of A op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING (0:32 tot 0:37). Ik deel nu het werkblad uit, niet eerder: bovenaan staat de test. Opdracht 1 heeft vier systemen en gebruikt de drie vragen uit de les.
Systeem 1 (verkeerslicht op een timer) doe ik voor op het bord. Het doel zeg ik hardop; de tabel begint bij vraag 2. Systeem 2 (stemassistent die nieuwe zinnen verstaat) doen we samen op wisbordjes; ik help met een vraag ("Wat is hier nieuw?"), niet met het antwoord. Systeem 3 (een webwinkel met een lijstje dat een medewerker schreef: wie een tent koopt, ziet een slaapzak) doet iedereen alleen.
Dan klik ik. Iedereen schrijft V (vaste regels) of A (AI) op het wisbordje. CONTROLE 5 (0:36): wie dit kan, mag door naar zelfstandig werken.
Antwoord systeem 3: V. Ik zeg erbij: als het systeem zelf patronen zocht in wat klanten kochten, dan past het ook bij een nieuwe klant, en dan was het wel AI.
Heeft minder dan 80% het goed, dan neem ik een nieuw systeem: een app die een lied herkent dat jij neuriet. Die bespreken we klassikaal voordat ik de klas loslaat.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: opdracht 2 en 3
- Vwo: opdracht 2, 4a en 4b
- Alleen, eerst twee minuten zonder hulp
- Vast? Eerst je buur, dan ik

Klaar? Opdracht 5. Thuis havo: wat niet af is. Thuis vwo: 4c en 4d.

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:45). Begin pas als controle 1 tot 5 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; wat niet af is doe je thuis) en klaar (opdracht 5).
Wie bij controle 1 tot 5 onder de 80% zat, werkt eerst met mij aan opdracht 2a en b. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Opdracht 5 is extra en vraagt een computer; zonder computer kun je a, c en d op papier doen. Havo: opdracht 2 (5 min) en 3 (3 min). Vwo: opdracht 2 (4 min) en 4a en 4b (4 min), 4c en 4d zijn huiswerk.
-->

---

# Wat neem je mee uit deze les?

1. Wat is de test voor intelligent gedrag?
2. Noem een programma met vaste regels en een AI-systeem
3. Wat is cognitive computing, in één zin?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 Wat doet het bij een situatie die niemand voorzag? 2 Bijvoorbeeld een lift en een foto-app die honden vindt. 3 Een AI-systeem dat waarneemt, leert van data en redeneert, in plaats van alleen vaste regels te volgen.
Na de les noteer ik per vraag het percentage goed en fout. Is minder dan 80% goed bij vraag 1, dan stel ik aan het begin van I1.2 de ophaalvraag over de test nog een keer.
-->

---
layout: end
---

# Hoe denkt zo'n systeem?

Volgende les: waarnemen, leren, redeneren, handelen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op I1.2: we ontleden het gedrag in vier processen.
-->
