---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "N1.6 Practicum: een testomgeving aanvallen en beveiligen"
info: Informatica havo/vwo, keuzethema N Security, subdomein N1 Risicoanalyse. Alleen vwo.
layout: cover
---

# Aanvallen en beveiligen

Alle tests slagen. Is je eigen programma dan veilig?

<!--
Les N1.6, alleen vwo, practicum. Havo slaat deze les over.
Ik leg klaar: wisbordjes en stiften, werkblad N1.6 (één per leerling; de codeblokken moeten digitaal te kopiëren zijn), exit-tickets, computers met Python 3.11 of nieuwer, mijn eigen editor met de kluis klaar op het grote scherm.
Deze les is een practicum en wijkt af van de gewone lesopbouw: korte instructie, veel zelf doen, vier aftekenmomenten (M1 tot en met M4). De tijden in de notities tellen op tot 50 minuten.
Alles wat vandaag gebeurt, gebeurt in een programma dat de leerlingen zelf schrijven, op hun eigen computer, zonder netwerk.
-->

---
clicks: 1
---

# Wat is een kwetsbaarheid?

Je kent het woord uit de eerste les van dit thema.

<Keuze :opties="['Wat een aanvaller wil bereiken', 'Een zwakke plek in het systeem', 'Iemand die iets wil stelen', 'Wat je wilt beschermen']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1. Ophalen uit N1.1: de woorden activum, aanvaller, kwetsbaarheid en bedreiging.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Een kwetsbaarheid is de zwakke plek zelf.
Wie A kiest, noemt de bedreiging. Wie C kiest, noemt de aanvaller. Wie D kiest, noemt het activum.
Heeft minder dan 80% het goed, dan zet ik de vier woorden op het bord, met één voorbeeld uit N1.1 (de fietsenstalling), en vraag ik het nog een keer.
Traceervraag uit D1.16, op het bord: gebruikers = {"sam": "4821"}. "Wat is gebruikers["sam"], en wat geeft "eva" in gebruikers?" ("4821" en False). De klas gebruikt de wisbordjes en ik wacht minstens drie seconden. Wie dit fout heeft, kan nog niet volgen hoe je iets opzoekt in een dictionary.
Overgang: "Vandaag zoek je zelf een kwetsbaarheid, in je eigen programma. In N1.3 kenden jullie de regels al: alleen eigen code, melden. Vandaag zijn ze strenger. Eerst de spelregels."
-->

---

# Vandaag oefen je alleen op jezelf

- Alleen je eigen programma
- Niet op systemen van school, niet op echte sites
- Elders een zwakke plek? Melden
- Geen netwerk, geen echte pins

Binnendringen zonder toestemming heet computervredebreuk en is strafbaar, ook als je het goed bedoelt.

<!--
SPELREGELS (0:03 tot 0:05). Dit zijn de regels van de les. Ik lees ze voor en zeg waarom, kort.
Alleen je eigen programma: het programma dat je zo zelf schrijft, op je eigen computer. Niet op systemen van school en niet op echte sites: ook niet "even kijken", ook niet "ik meld het daarna".
Elders een zwakke plek gezien? Melden bij de eigenaar, bij een docent of bij de ICT-beheerder. Niet proberen of het echt zo is.
Geen netwerk, geen echte pins: het programma maakt geen verbinding; alle namen en pins bedenken ze zelf.
De wet: artikel 138ab van het Wetboek van Strafrecht, computervredebreuk. Ik noem geen strafmaat; het gaat erom dat "zonder toestemming" voldoende is. Bron: Wetboek van Strafrecht, art. 138ab lid 1 (wetten.overheid.nl).
Twee regels erbij: een probe roept alleen je eigen `inloggen` aan (niet het programma van je buur), en twijfel je, dan stop je en vraag je het. Iets proberen op een systeem van een ander "om te helpen" is niet toegestaan. Organisaties die dat willen, zeggen op hun eigen website onder welke regels je mag melden (Coordinated Vulnerability Disclosure, in het Nederlands gecoördineerde kwetsbaarheidsmelding). Bron: Nationaal Cyber Security Centrum (NCSC), CVD-beleid (ncsc.nl/onderwerpen/cvd-beleid).
Zegt een leerling "dan probeer ik het bij school", dan antwoord ik: "Dat is niet de opdracht, en zonder toestemming strafbaar. Wel kun je melden dat je een zwakke plek denkt te zien."
-->

---
clicks: 1
---

# Het inlogscherm van school telt geen pogingen. Wat doe je?

<Keuze :opties="['Even proberen, melden doe ik daarna', 'Een programma schrijven dat pins probeert', 'Niet proberen, wel melden', 'Een vriend het laten proberen']" :goed="2" />

<!--
CONTROLE 2 (0:05 tot 0:07). Doel 1. De klas schrijft, de bordjes gaan op mijn teken omhoog, dan klik ik.
Goed: C. Je weet dat het zwak is zonder het te proberen; melden is het goede einde.
Wie A kiest, denkt dat een goede bedoeling de wet opzijzet. Wie B kiest, begint zelf een aanval op een echt systeem. Wie D kiest, laat een ander het risico lopen.
Ik vraag aan een leerling bij A: "Heeft de school gezegd dat je mag proberen?" Nee. Dus ook niet.
Heeft minder dan 80% het goed, dan loop ik de vier regels nog één keer langs en vraag ik bij elk antwoord: "mag ik dit op míjn eigen programma?"
-->

---

<script setup>
const standenA = [{
  code: `def inloggen(naam, pin):
    if naam not in gebruikers:
        return "Onbekende gebruiker"
    if gebruikers[naam] != pin:
        return "Verkeerde pin"
    return "Welkom " + naam`,
  tests: [
    { t: 'sam, goede pin:\nWelkom sam', s: 'goed' },
    { t: 'sam, foute pin:\nVerkeerde pin', s: 'goed' },
    { t: 'eva, onbekend:\nOnbekende gebruiker', s: 'goed' },
  ],
}]
</script>

# Alle tests slagen. Is dit programma veilig?

Jij bent de aanvaller. Wat zou je proberen?

<Vangnet :standen="standenA" :nummers="false" />

<!--
ONTDEKKEN (0:07 tot 0:09). Dit is mijn eigen kluis, een programma dat ik zelf geschreven heb en alleen op mijn eigen computer draait. Gebruikers: sam, noor en daan, met pins van vier cijfers. Geen van die namen of pins is echt.
Ik vraag aan de klas: "Alle drie de tests slagen. Is hij veilig?" Twee minuten, tweetallen. "Jullie zijn de aanvaller en kennen de code niet. Wat zou je proberen?"
Ik verwacht: pins proberen, namen proberen. Ik schrijf de ideeën op het bord. Ik zeg nog niet welke werken.
Ik vraag: "Hoeveel pins zijn er van vier cijfers?" Tienduizend. "Hoeveel pogingen heb je dan hoogstens nodig?" Tienduizend.
Overgang: "Hoe lang duurt dat? Voorspel het, dan kijken we."
-->

---
clicks: 3
---

# Hoe lang duurt het om een pin te raden?

Sams pin heeft vier cijfers. Gok: hoeveel pogingen?

<PogingenTeller :grens="false" />

<!--
ONTDEKKEN (0:09 tot 0:12). Ik bedien de slide met klikken. Het beeld hangt alleen af van het kliknummer: vooruit, terug en springen geven hetzelfde beeld.
Vóór klik 1 zeg ik: "Dit is mijn probe: een lus die elke pin van 0000 tot 9999 probeert. Wat is Sams pin en hoeveel pogingen duurt het?" Op het wisbordje schrijven ze een getal tussen 1 en 10 000. Niet iedereen heeft het goed, en dat is niet erg.
Klik 1: drie pogingen, drie keer fout. Klik 2: duizend pogingen, nog steeds binnen een fractie van een seconde. Klik 3: gevonden na 4822 pogingen. Op mijn eigen computer duurt dat minder dan een honderdste seconde (ik draai het zo ook echt in de editor, meting 0,007 seconde).
Ik vraag: "Welke test in mijn rij zei dat dit kon?" Geen enkele. "Is er een fout in de code?" Niet echt: elke regel doet wat hij moet. Wat ontbreekt, is een eis: dat het aantal pogingen beperkt is.
Dit is de ontdekking: een kwetsbaarheid is vaak een eis die er niet was. Tests bewijzen wat je bedacht hebt, niet wat je vergat.
Ik zeg nog niet wat de oplossing is. De rechterkant (met grens) komt later in de les.
De klas let op hoe snel de teller loopt. Na klik 3 verklaart een leerling waarom geen enkele test dit zag.
-->

---

# Na deze les kun je drie dingen

- De spelregels op een voorbeeld toepassen
- Twee gaten aantonen met een meting
- Beide gaten dichten en het nadeel noemen

Je kluis is je eigen programma. Een gat is een zwakke plek erin. Een probe meet een gat. Bij een hertest draai je alles opnieuw.

<!--
LEERDOELEN (0:12 tot 0:13). Waarom: wie als aanvaller leert denken, bouwt beter. En je mag het alleen zo leren.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria.
Doel 1 is gecontroleerd bij controle 2 en komt terug in het exit-ticket (vraag 1). Doel 2 controleer ik bij controle 3, bij M2 en in het exit-ticket (vraag 2). Doel 3 bij controle 4, bij M3 en in het exit-ticket (vraag 3).
Niet in deze les: andere aanvalstechnieken, werken met een netwerk of een echte site, en de vraag hoe groot het risico is (dat deed N1.5).
De vier aftekenmomenten: M1 de kluis draait met tests, M2 twee gaten gemeten, M3 gedicht en opnieuw bewezen, M4 de melding.
-->

---

# Bouw je eigen kluis

Drie gebruikers, elk met een pin van vier cijfers. Schrijf `inloggen(naam, pin)` en drie tests.

- Goede pin: "Welkom" en de naam
- Verkeerde pin: een melding
- Onbekende naam: een melding

Dit is opdracht 1. Vast? Lees een hint.

<!--
BOUWEN, M1 (0:13 tot 0:20). Ik doe, wij doen, jij doet.
Voorspellen en aanpassen (1 minuut): ik zet de drie regels van opdracht 1a op het bord. De klas schrijft de uitvoer op het wisbordje: 1590, False, False. Dan voegen tweetallen een naam toe (1b), zodat de tweede regel True print.
Ik doe (1 minuut), in mijn editor op het grote scherm, hardop: "Eerst de gebruikers: een dictionary. Naam links, pin rechts, pin als tekst in aanhalingstekens. Dan de functie: eerst kijk ik of de naam er is. Zo niet, dan geef ik een melding terug."
Wij doen (1 minuut): de klas zegt wat de tweede `if` doet: de pin vergelijken met wat er staat. "Wat moet er staan als alles goed is?" Welkom plus de naam.
Jij doet (4 minuten): de leerlingen schrijven de rest van de kluis (1c) en de drie tests met `assert` (1d) en laten ze slagen. Wie vastzit, opent het voorbeeld op het werkblad (opdracht 1), maar typt het over en leest het.
Instructie voor het zelfstandig werken, in het kort: wat (opdracht 1), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (7 minuten), hulp (eerst een hint onder aan het werkblad, dan de buur, dan ik), het werk (ik teken af bij M1; de kluis lever je morgen in), klaar (begin aan opdracht 2).
M1 aftekenen (ik loop rond): de kluis draait en alle drie de tests slagen. Dat is het bewijs dat het programma "werkt", precies zoals op slide 5.
Computers: de eerste minuut gaat op aan opstarten. Wie niet op tijd is, doet de eerste regels op papier.
Ik zeg nog eens dat de pins niet echt zijn.
-->

---
clicks: 3
---

# Lees je eigen code als een aanvaller

```python {all|5,7|3-8|1}{lines:true}
gebruikers = {"sam": "4821", "noor": "1590", "daan": "7305"}

def inloggen(naam, pin):
    if naam not in gebruikers:
        return "Onbekende gebruiker"
    if gebruikers[naam] != pin:
        return "Verkeerde pin"
    return "Welkom " + naam
```

<ol class="av-vragen">
<li v-click="1">Wat verraadt de melding?</li>
<li v-click="2">Hoe vaak mag ik proberen?</li>
<li v-click="3">Wat staat er leesbaar?</li>
</ol>

<style>
.av-vragen { margin-top: 10px; }
.av-vragen li { font-size: 24px; font-weight: 700; color: var(--c-forest); margin-bottom: 4px; }
</style>

<!--
VOORDOEN, hardop denken (0:20 tot 0:23). Drie vragen die een aanvaller aan elk programma stelt. Eén klik per vraag; de plek in de code wordt gemarkeerd. Ik zeg de zinnen uit het lesplan.
Klik 1: "Wat zegt de melding aan iemand die niet is ingelogd? Hij zegt 'onbekende gebruiker' of 'verkeerde pin'. Dat zijn twee verschillende antwoorden. Wat leer ik daarvan?" (Welke namen bestaan.)
Klik 2: "Hoe vaak mag ik proberen? Ik zoek een teller. Ik zie geen teller. Dus: zo vaak als ik wil."
Klik 3: "Wat staat hier leesbaar? De pins zelf, in de code. Als iemand dit bestand ziet, ziet hij alle pins." Dit is het derde gat: alleen voor de verdiepingsroute.
Vóór klik 1 krijgt iedereen een minuut om de drie antwoorden bij opdracht 2 zelf op te schrijven. Dan pas klik ik.
Ik zeg: dit zijn drie vragen die je bij elk programma stelt, ook bij je eigen werk. Op het werkblad staan ze bij opdracht 2.
Ik let op: de regelnummers (3 tot 8) kloppen met de code die de leerlingen zelf schrijven als ze dezelfde volgorde aanhouden.
-->

---
clicks: 1
---

# Noors pin is 1590. Hoeveel pogingen?

```python
def raad_pin(naam):
    for getal in range(10000):
        pin = str(getal).zfill(4)
        antwoord = inloggen(naam, pin)
        if antwoord == "Welkom " + naam:
            return "gevonden na", getal + 1
        if antwoord == "Geblokkeerd":
            return "geblokkeerd na", getal
```

<Keuze :opties="['1591', '1590', '10000', '1']" :goed="0" />

<!--
PROBE 1 (0:23 tot 0:27). CONTROLE 3. Doel 2. Dit is de probe, een stukje code dat alleen in je eigen programma iets uitprobeert. `zfill(4)` vult links aan met nullen: 7 wordt 0007. Dat is de enige nieuwe methode; de rest ken je.
De regel "geblokkeerd" doet nu nog niets; die is voor straks.
Iedereen voorspelt: de klas schrijft, de bordjes gaan op mijn teken omhoog, dan klik ik. Daarna draaien ze de probe zelf met Noor en schrijven de uitkomst op het werkblad (opdracht 3).
Goed: A. Pin 1590 is de 1591e pin vanaf 0000: 0000 is poging 1, dus 1590 is poging 1591.
Wie B kiest, vergeet dat het tellen bij 1 begint (de index is 1590, de poging is 1591). Wie C kiest, denkt dat je alles moet proberen. Wie D kiest, ziet niet dat de probe elke pin probeert.
CONTROLE 3b en 3c, mondeling op het wisbordje: "Kan code waarin elke regel doet wat hij moet, toch een gat hebben? Ja of nee." Goed: ja. Een gat is een zwakke plek, vaak een eis die ontbrak. Ook een typefout kan een gat maken, zoals or in plaats van and. En: "Is een programma dat een echte site aanvalt een probe? Ja of nee." Goed: nee. Een probe roept alleen je eigen inloggen aan (spelregel 2).
Heeft minder dan 80% het goed, dan tellen we samen 0000, 0001, 0002 op het bord: de derde poging heeft pin 0002.
Eis aan de uitvoer: alle leerlingen halen ('gevonden na', 1591). Wie iets anders krijgt, kijkt eerst of de pin van noor 1590 is en of de tests nog slagen.
-->

---
clicks: 4
---

<script setup>
const rijenB = [
  { code: 'bestaat("sam")', uit: 'True', bij: 'Verkeerde pin' },
  { code: 'bestaat("eva")', uit: 'False', bij: 'Onbekende gebruiker' },
  { code: 'bestaat("daan")', uit: 'True', bij: 'Verkeerde pin' },
  { code: 'bestaat("joep")', uit: 'False', bij: 'Onbekende gebruiker' },
]
</script>

# Welke namen bestaan? Voorspel True of False.

<Voorspel :breed="360" :rijen="rijenB" />

<!--
PROBE 2 (0:27 tot 0:30). Doel 2. De probe: `def bestaat(naam): return inloggen(naam, "0000") != "Onbekende gebruiker"` (op het werkblad, opdracht 3c). Ze typen of kopiëren hem, voorspellen eerst met deze slide, draaien hem dan.
Bij elke rij schrijven ze op het wisbordje True of False. Ik klik per rij.
Ik zeg: "Jullie hebben geen pin gebruikt. Toch weet je nu wie er een account heeft. Welke eigenschap raakt dit?" (Vertrouwelijkheid: wie klant is, is geheim.)
M2 aftekenen (ik loop rond): twee dingen gemeten en opgeschreven: het aantal pogingen bij Noor (1591) en de lijst met namen die bestaan (sam, daan: ja; eva, joep: nee).
Wie klaar is, schrijft de derde vraag (wat staat leesbaar) op; die is voor de verdiepingsroute.
De klas let op wat de melding verraadt. Een leerling verklaart waarom True of False genoeg is om te weten wie een account heeft.
-->

---
clicks: 3
---

<script setup>
const kop = `def inloggen(naam, pin):
    if naam not in gebruikers:
`
const oud = `        return "Onbekende gebruiker"
    if gebruikers[naam] != pin:
        return "Verkeerde pin"
    return "Welkom " + naam`
const eenMelding = (m) => `        return "${m}"
    if gebruikers[naam] != pin:
        return "${m}"
    return "Welkom " + naam`
const standenC = [
  {
    code: kop + oud,
    tests: [
      { t: 'sam, goede pin:\nWelkom sam', s: 'goed' },
      { t: 'sam, foute pin:\nVerkeerde pin', s: 'goed' },
      { t: 'eva, onbekend:\nOnbekende gebruiker', s: 'goed' },
    ],
    zeg: 'Hoe de kluis nu is.',
  },
  {
    code: kop + eenMelding('«Naam of pin klopt niet»'),
    tests: [
      { t: 'sam, goede pin:\nWelkom sam', s: 'goed' },
      { t: 'sam, foute pin:\nVerkeerde pin', s: 'fout', kreeg: 'Naam of pin klopt niet' },
      { t: 'eva, onbekend:\nOnbekende gebruiker', s: 'fout', kreeg: 'Naam of pin klopt niet' },
    ],
    zeg: 'Gat 1 dicht. Twee tests falen: de eis is veranderd.',
  },
  {
    code: kop + eenMelding('Naam of pin klopt niet'),
    tests: [
      { t: 'sam, goede pin:\nWelkom sam', s: 'goed' },
      { t: 'sam, foute pin:\nNaam of pin klopt niet', s: 'goed' },
      { t: 'eva, onbekend:\nNaam of pin klopt niet', s: 'goed' },
    ],
    zeg: 'Ik pas de tests aan de nieuwe eis aan.',
  },
  {
    code: `«pogingen = {}»

def inloggen(naam, pin):
    «if naam not in pogingen:»
        «pogingen[naam] = 0»
    «if pogingen[naam] >= 3:»
        «return "Geblokkeerd"»
    if naam in gebruikers and gebruikers[naam] == pin:
        «pogingen[naam] = 0»
        return "Welkom " + naam
    «pogingen[naam] = pogingen[naam] + 1»
    return "Naam of pin klopt niet"`,
    tests: [
      { t: 'sam, goede pin:\nWelkom sam', s: 'goed' },
      { t: 'sam, foute pin:\nNaam of pin klopt niet', s: 'goed' },
      { t: 'eva, onbekend:\nNaam of pin klopt niet', s: 'goed' },
      { t: 'daan, 3 fouten, dan goed:\nGeblokkeerd', s: 'goed' },
    ],
    zeg: 'Gat 2 dicht, met een nieuwe test.',
  },
]
</script>

# Eerst de melding, dan de teller

<Vangnet :standen="standenC" :maat="16" :nummers="false" kolommen="minmax(0, 2.2fr) minmax(0, 1fr)" />

<!--
DICHTEN (0:30 tot 0:37). Eén klik per stand; de blauwe stukken zijn nieuw. Daarna werken de leerlingen in hun eigen kluis. Eerst twee minuten uitleg, dan vijf minuten zelf aan het werk, met deze slide aan.
Klik 0: "Dit is mijn kluis. Alle tests groen." Klik 1: "Gat 1: allebei dezelfde melding. Kijk: twee tests worden rood. Is de code fout? Nee: de eis is veranderd. De oude tests beschreven het gat." Klik 2: "Ik pas de tests aan de nieuwe eis aan. Nu weer groen." Klik 3: "Gat 2: een teller per naam. Drie fouten, dan blokkeert hij. Ook een nieuwe test erbij, want die eis ontbrak."
Ik let op bij klik 3: de teller wordt ook voor namen die niet bestaan bijgehouden. Anders zou "Geblokkeerd" verraden wie een account heeft. Ik vraag: "Waarom telt hij ook namen die niet bestaan?" Dat is het eerste gat dat terugkomt.
Een dictionary kun je op zijn plaats veranderen, dus je hoeft er geen `global` voor te schrijven. Vraagt een leerling waarom, dan zeg ik dat je hem niet opnieuw maakt (D1.12).
Tests hangen nu van de volgorde af, omdat het programma onthoudt hoeveel pogingen er waren. Daarom doet de test met daan als laatste en gebruiken de probes Noor.
Elke leerling past zijn eigen kluis aan en laat de tests (en de nieuwe test) slagen.
-->

---
clicks: 1
---

# Wat is het nadeel van blokkeren na drie pogingen?

<Keuze :opties="['Het programma wordt trager', 'Sam moet een langere pin kiezen', 'Een aanvaller kan Sam buitensluiten', 'Niets, nu is hij veilig']" :goed="2" />

<!--
CONTROLE 4 (0:37 tot 0:39). Doel 3. De klas schrijft, de bordjes gaan op mijn teken omhoog, dan klik ik.
Goed: C. Wie Sams naam kent, kan drie keer iets fout invullen. Dan is Sam buitengesloten. Dat is de eigenschap beschikbaarheid (bereikbaar, N1.2): je dicht het ene gat (vertrouwelijkheid) en opent een ander (beschikbaarheid). Dat is de afweging uit N1.2: een maatregel kan een andere eigenschap schaden. Verantwoorden is die afweging noemen.
Wie A kiest, bedenkt iets wat klopt maar niet de zwakte is. Wie B kiest, verwart de teller met de pin. Wie D kiest, denkt dat een oplossing nooit een nadeel heeft.
Ik vraag: "Hoe zou je dat nadeel kleiner maken?" (De blokkade verloopt na een tijdje; een tweede stap; Sam kan het zelf opheffen.) Ik werk dat niet uit, ik noem het alleen.
Heeft minder dan 80% het goed, dan bekijk ik nog één keer klik 3 van slide 12 en vraag ik: "wat kan iemand doen die alleen Sams naam kent?"
-->

---
clicks: 3
---

# Nu moet de probe vastlopen

<PogingenTeller />

<!--
HERTEST, M3 (0:39 tot 0:42). Ik bedien de slide met klikken. Links de kluis van de les, rechts de kluis na de teller. De leerlingen draaien hun eigen tests en probes opnieuw; deze slide laat zien wat er moet gebeuren. Eerst laat ik de klas voorspellen, dan klik ik.
Klik 1: drie pogingen, allebei fout. Klik 2: links gaat het door, rechts "Geblokkeerd". Klik 3: links vindt de probe de pin na 4822 pogingen, rechts stopt hij na drie.
In hun eigen programma: `raad_pin("noor")` geeft nu ("geblokkeerd na", 3) en `bestaat` geeft voor alle vier de namen True. Ze controleren ook: roep `inloggen("sam", "0000")` en `inloggen("eva", "0000")` elk vier keer aan, in een vers gestart programma. Pas als beide rijtjes gelijk zijn, is gat 1 dicht.
Verbinding: links het beeld van slide 6, rechts na de fix: dezelfde probe, voor en na. De klas let op het verschil in de teller; een leerling verklaart waarom de probe nu stopt.
CONTROLE 4b, mondeling op het wisbordje: "Na de teller draai je alleen de nieuwe test. Is dat een hertest? Ja of nee." Goed: nee, een hertest is alle tests én alle probes opnieuw. Wie ja zegt, vergeet dat een fix iets anders kan breken: ik wijs terug naar de twee rode tests van slide 12.
Regel voor elke fix: de tests opnieuw én de probes opnieuw. Wie dat vergeet, merkt niet dat een fix iets anders stuk maakt (zoals de tests van slide 12).
M3 aftekenen: alle tests slagen, `raad_pin("noor")` geeft geblokkeerd na 3, en `bestaat` laat geen verschil meer zien.
Geeft de probe iets anders, dan kijken we eerst of de teller bij Noor al hoger is dan 0 (de tests hebben Noor niet aangeraakt, de probe wel eerder; start het programma opnieuw).
-->

---

# Een melding heeft drie delen

1. Wat ik vond, met mijn meting
2. Wat een aanvaller daarmee kon
3. Wat ik deed, en het bewijs

Schrijf nu 5a. Thuis: 5b en 7. Verdieping: ook de rest van 6.

<!--
MELDING, M4 (0:42 tot 0:46). Zo schrijft een beheerder een melding. Eén melding schrijven ze in de les (basis: gat 2, de pogingen). De tweede (gat 1, de namen) is huiswerk.
Voorbeeld van mij, hardop en op papier: "Ik vond dat de kluis onbeperkt pogingen toeliet. Met een lus van tienduizend pogingen vond ik Noors pin na 1591 pogingen, in minder dan een seconde. Een aanvaller kan zo elk account openen. Ik heb een teller gemaakt die na drie fouten blokkeert; mijn probe stopt nu na drie pogingen en alle tests slagen."
Ik let op bij het lezen: staat er een meting in? Staat er wat een aanvaller ermee kon? Staat er hoe ze weten dat het dicht is?
Ik noem het nadeel dat de oplossing meebrengt (buitensluiten). Dat hoort er ook in; dat is eerlijk melden.
Verdieping: de slide "Klaar?" staat tijdens het schrijven klaar voor wie al klaar is.
-->

---

# Klaar? Dicht ook het derde gat

- De pins staan leesbaar in de code
- Bewaar alleen een hash met zout
- Alle tests blijven slagen

Dit is opdracht 6. Er staan hints bij.

<!--
VERDIEPING (staat aan tijdens 0:42 tot 0:46, geen eigen minuten). Opdracht 6 op het werkblad: de leerlingen schrijven `registreren(naam, pin)` met een hash en een zout (E2.3) en laten de tests blijven slagen.
Eén vraag voor de leerlingen die klaar zijn: "Is een hash van een pin van vier cijfers veilig als iemand de hash heeft?" De meting op het werkblad (10 000 hashes in een fractie van een seconde) beantwoordt dat: nee, want er zijn maar tienduizend pins. Dit doen ze niet met een aanvalsprogramma; ze meten alleen de snelheid.
De rest is huiswerk.
-->

---

# Vul het exit-ticket in

1. Een webwinkel telt geen pogingen. Wat doe je?
2. Noem een gat uit je kluis en hoe je dat gemeten hebt.
3. Noem een nadeel van blokkeren na drie pogingen.

<!--
EXIT-TICKET (0:46 tot 0:49). De klas schrijft de antwoorden op een briefje met naam en levert het in bij de deur. Elk doel komt terug: vraag 1 doel 1, vraag 2 doel 2, vraag 3 doel 3.
Antwoorden: 1) Niet proberen; melden bij de eigenaar (computervredebreuk, ook als je het goed bedoelt). 2) Bijvoorbeeld: pogingen onbeperkt, gemeten met de probe (1591 pogingen voor Noor); of de melding verraadt welke namen bestaan, gemeten met bestaat(). 3) Een aanvaller kan Sam buitensluiten, of Sam komt zelf niet meer binnen.
Ik sorteer de briefjes na de les op vraag 1. Wie daar iets anders dan "niet proberen, melden" schrijft, spreek ik de volgende les aan.
-->

---
layout: statement
---

# Alleen je eigen programma

<!--
AFSLUITING (0:49 tot 0:50). Ik zeg: "Jullie hebben vandaag gedaan wat een beveiligingsonderzoeker doet: een systeem aanvallen dat van henzelf is en daarna dichten. Zonder toestemming doet niemand dat bij een ander."
Inleveren: het werkblad met de twee meldingen (de tweede als huiswerk) en de kluis.py.
Geen vooruitblik op een volgende les: dit is de laatste les van het thema.
-->
