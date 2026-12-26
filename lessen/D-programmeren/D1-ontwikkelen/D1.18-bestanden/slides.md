---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.18 Bestanden lezen en schrijven"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Bestanden lezen en schrijven

Wat weet een programma nog na het afsluiten?

<!--
VOORAF. Les D1.18. Vorige les: een lijst van dictionaries (D1.17). Volgende les: een groot programma opdelen (D1.19).
Deel het werkblad pas uit bij slide 13.
Klaarleggen: wisbordjes en stiften, werkblad D1.18 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny).
Vooraf testen: bewaar een programma in een map, laat het een bestand schrijven en kijk of het tekstbestand in dezelfde map verschijnt. Zie Materiaal in het lesplan.
-->

---
clicks: 1
---

# Wat zet dit programma op het scherm?

```python
namen = ["Sam", "Noor"]
namen.append("Daan")
for naam in namen:
    print(naam)
```

<Keuze :opties="['Sam, Noor en Daan', 'Sam en Noor', 'Alleen Daan', 'Een foutmelding']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.13 en D1.14: append zet een element achteraan, en de lus pakt elke ronde het volgende element.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is A. Wie B kiest, denkt dat append de lijst niet verandert. Wie C kiest, denkt dat append de lijst vervangt. Wie D kiest, twijfelt aan de for over een lijst.
Vervolgvraag, mondeling: "Waar staan Sam, Noor en Daan terwijl het programma loopt?" In het geheugen, in het vakje namen. Die vraag heb ik zo nodig.
Tweede vraag, mondeling, uit S.2: "Waarom moest het stappenplan voor de robot zo precies zijn?" Een computer doet wat er staat, niet wat je bedoelt. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Dat heb ik straks nodig bij het regeleinde.
Deze twee bouwstenen komen vandaag terug: een lus die regel voor regel leest, en append om de regels te bewaren.
-->

---
clicks: 9
---

<script setup>
const code = `gasten = []
naam = input("Wie ben jij? ")
gasten.append(naam)
print("Gasten:", gasten)`
const stappen = [
  { regel: 1, vars: { gasten: '[]' }, zeg: 'Een gastenboek. Het programma start met een lege lijst.' },
  { regel: 2, uit: 'Wie ben jij?', in: 'Sam', vars: { naam: '"Sam"' }, zeg: 'Het vraagt wie ik ben. Ik typ Sam.' },
  { regel: 3, vars: { gasten: '["Sam"]' }, zeg: 'Sam komt in de lijst.' },
  { regel: 4, uit: 'Gasten: [\'Sam\']', zeg: 'Voorspel: ik start het programma zo opnieuw en typ Noor. Wat komt er dan op het scherm?' },
  { stop: true, zeg: 'Het programma is klaar en stopt. Kijk naar het geheugen.' },
  { regel: 1, vars: { gasten: '[]' }, zeg: 'Opnieuw gestart. Regel 1: een lege lijst.' },
  { regel: 2, uit: 'Wie ben jij?', in: 'Noor', vars: { naam: '"Noor"' }, zeg: 'Ik typ Noor.' },
  { regel: 3, vars: { gasten: '["Noor"]' }, zeg: 'Noor komt in de lijst.' },
  { regel: 4, uit: 'Gasten: [\'Noor\']', zeg: 'Sam is vergeten. Het programma weet niets meer van de vorige keer.' },
]
</script>

# Wat weet het gastenboek nog?

<BestandSpoor :code="code" :stappen="stappen" zonder-bestand />

<!--
ONTDEKKEN (0:03 tot 0:07). Een gastenboek van vier regels. Niets nieuws in de code: lijst, input, append, print.
Klik 1 tot en met 4: de eerste keer. Ik typ Sam.
Na klik 4, voordat ik verder klik: iedereen schrijft op het wisbordje wat er op het scherm komt als ik het programma opnieuw start en Noor typ. Ik turf: wie heeft Sam en Noor, wie alleen Noor?
De klas let op wat er na de herstart in de lijst zit. Klik 5: het programma stopt. Alle vakjes zijn weg. Laat dit even staan.
Klik 6 tot en met 9: de tweede keer. Alleen Noor.
Vraag: "Waarom is Sam weg?" Een leerling verklaart het in eigen woorden. Het geheugen wordt leeg als het programma stopt, en regel 1 begint weer met een lege lijst. Ik leg de link met D1.12: het kader van een functie verdwijnt als de functie klaar is. De vakjes van het hoofdprogramma verdwijnen als het programma klaar is.
-->

---
clicks: 2
---

# Hoe onthoudt een spel je highscore?

Ook als je telefoon uit is geweest. Schrijf op je wisbordje wat het spel moet doen.

<Stagger :at="1">

- Vóór het stoppen: ergens opschrijven wat blijft
- Bij de start: dat weer teruglezen

</Stagger>

<!--
ONTDEKKEN (0:07 tot 0:09). Tweetallen, één minuut, op het wisbordje: "Wat moet het spel doen vóór het stopt? En wat als het weer start?"
Ik zeg het woord bestand nog niet. Ik loop rond en luister. Veel leerlingen schrijven "opslaan". Ik vraag door: "Waar dan? Wat staat daar precies?"
Twee tweetallen lezen voor. Dan klik 1 en 2: de twee helften. Opschrijven voordat het stopt, teruglezen bij de start.
Vergelijk met jezelf: wat je alleen onthoudt, kun je kwijtraken. Wat je in je agenda schrijft, staat er morgen nog.
Na klik 2 vraag ik, en ik laat de vraag open: "En de allereerste keer dat het spel start? Wat leest het dan terug?"
-->

---
layout: statement
build: words
---

# Het geheugen is tijdelijk, een <Marker>bestand</Marker> blijft

<!--
ONTDEKKEN (0:09 tot 0:10). De ontdekking in één zin. Nu de naam: de plek die blijft, heet een bestand. Het staat op de schijf van de computer, niet in het geheugen van het programma.
Leerlingen kennen bestanden al: hun programma's zelf zijn bestanden, en foto's en documenten ook. Vandaag maakt en leest hun programma zelf een bestand.
Wij gebruiken tekstbestanden: bestanden met alleen letters, cijfers en leestekens, regel onder regel. Je kunt ze openen met Kladblok of een andere teksteditor.
CONTROLE 1 (wisbordje): "Blijft een lijst in het geheugen bewaard als het programma stopt, ja of nee?" Goed: nee, het geheugen wordt leeg; alleen een bestand op de schijf blijft.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen waarom een bestand blijft bestaan
- Een bestand lezen en de lijst opschrijven
- Naar een bestand schrijven en de inhoud voorspellen

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na de ontdekking: de leerlingen hebben dan zelf bedacht dat een programma moet opschrijven en teruglezen.
Waarom dit ertoe doet: elk programma dat iets moet onthouden, gebruikt bestanden. Een highscore, je instellingen, een boodschappenlijst, de cijferlijst van vorige les. Zonder bestand begint elk programma elke keer bij nul.
-->

---
clicks: 8
---

<script setup>
const code = `with open("gasten.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        print(regel)`
const begin = 'Sam\nNoor\nDaan\n'
const stappen = [
  { regel: 1, zeg: 'open opent het bestand gasten.txt. Binnen dit blok heet het geopende bestand: bestand.' },
  { regel: 2, lees: 0, zeg: 'for loopt door het bestand zoals door een lijst. Elke ronde krijgt regel de volgende regel tekst.' },
  { regel: 3, lees: 0, uit: 'Sam\n', zeg: 'Ik print de regel: Sam. Kijk goed naar het scherm.' },
  { regel: 2, lees: 1, zeg: 'Terug naar boven. De volgende regel van het bestand.' },
  { regel: 3, lees: 1, uit: 'Noor\n', zeg: 'Noor. En weer een lege regel eronder.' },
  { regel: 2, lees: 2, zeg: 'De volgende regel.' },
  { regel: 3, lees: 2, uit: 'Daan\n', zeg: 'Daan, met een lege regel.' },
  { regel: 2, zeg: 'De regels zijn op: de lus is klaar. Ik ga het blok van with uit, en with sluit het bestand vanzelf.' },
]
</script>

# Een bestand lees je regel voor regel

<BestandSpoor :code="code" :stappen="stappen" :begin="begin" zonder-geheugen />

<!--
UITLEG stap 1 en VOORDOEN, hardop denken (0:11 tot 0:15). Eén nieuw idee: met with open(...) as bestand doe je een bestand open, en met een for-lus krijg je de regels één voor één.
Onder de code staat het bestand op de schijf: drie regels. Iemand heeft het met een teksteditor gemaakt.
Voor klik 1: ik lees regel 1 hardop voor als een zin: "Met het bestand gasten.txt open, onder de naam bestand." encoding="utf-8" zet ik er altijd bij: dan gaan letters als é en ë op elke computer goed.
Voor klik 2: iedereen schrijft op het wisbordje wat er op het scherm komt. Dit is een voorspelling, geen controle. De klas let op wat er tussen de regels op het scherm staat.
Klik 2 tot en met 7: per ronde één regel van het bestand. De klas zegt de regel voordat ik klik.
Na klik 3 vraag ik: "Wat is er anders dan je voorspelde?" De lege regels. Ik leg het nog niet uit: "Onthoud die lege regels. Daar is de volgende slide voor."
Klik 8: with is een blok, net als if en for. Na het blok is het bestand dicht. Je hoeft het niet zelf te sluiten.
Schrijven en wat er gebeurt als het bestand niet bestaat (vwo, opdracht 5), komen later.
-->

---
clicks: 10
---

<script setup>
const code = `with open("gasten.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        naam = regel.strip()
        print(naam)`
const begin = 'Sam\nNoor\nDaan\n'
const stappen = [
  { regel: 1, zeg: 'Hetzelfde bestand. Nu zie je wat er echt in staat: achter elke regel staat \\n.' },
  { regel: 2, lees: 0, vars: { regel: '"Sam\\n"' }, zeg: 'In regel zit niet Sam, maar Sam met \\n erachter. \\n is één teken: het regeleinde, de Enter.' },
  { regel: 3, lees: 0, vars: { naam: '"Sam"' }, zeg: 'strip haalt het regeleinde eraf en geeft een nieuwe tekst terug. Die bewaar ik in naam.' },
  { regel: 4, lees: 0, uit: 'Sam', zeg: 'Ik print naam. Geen lege regel meer: alleen de Enter die print zelf zet.' },
  { regel: 2, lees: 1, vars: { regel: '"Noor\\n"' }, zeg: 'De volgende regel. Wat zit er in regel?' },
  { regel: 3, lees: 1, vars: { naam: '"Noor"' }, zeg: 'Wat maakt strip ervan?' },
  { regel: 4, lees: 1, uit: 'Noor', zeg: 'Noor, direct onder Sam.' },
  { regel: 2, lees: 2, vars: { regel: '"Daan\\n"' }, zeg: 'De laatste regel.' },
  { regel: 3, lees: 2, vars: { naam: '"Daan"' }, zeg: 'Zonder regeleinde: Daan.' },
  { regel: 4, lees: 2, uit: 'Daan', zeg: 'Drie namen onder elkaar, zonder lege regels.' },
]
</script>

# Wat zit er echt in een regel?

<BestandSpoor :code="code" :stappen="stappen" :begin="begin" toon-einde />

<!--
UITLEG stap 2 en VOORDOEN, hardop denken (0:15 tot 0:19). Eén nieuw idee: aan het eind van elke regel in een bestand staat een regeleinde. In Python schrijf je dat als \n. Met strip() haal je het eraf.
Eerst de vraag van net: "Waar kwamen de lege regels vandaan?" Ik laat ze gokken. Na klik 2 verklaart een leerling het in eigen woorden.
Klik 1: het bestand met de regeleinden zichtbaar. In een teksteditor zie je ze niet: je ziet alleen dat de tekst op een nieuwe regel verdergaat.
Klik 2: het geheugen erbij. In regel zit "Sam\n". Het zijn vier tekens: S, a, m en het regeleinde. De schuine streep en de n samen zijn één teken. Net als de spatie in D1.15: je ziet hem niet, maar hij telt mee.
Dan de verklaring: print zet zelf ook een Enter achter wat hij print. Eén uit het bestand en één van print: samen een lege regel.
Klik 3: strip is een methode van tekst, net als lower en upper uit D1.15. Hij verandert regel niet, maar geeft een nieuwe tekst terug. Ik vraag de klas: "Waarom staat er naam = voor?" Omdat je de nieuwe tekst anders kwijt bent.
Klik 5 tot en met 10: de klas zegt bij elke klik wat er in het vakje komt. Dit gaat vlot.
Dit patroon gebruik je bijna altijd bij lezen: regel.strip().
CONTROLE 2 (wisbordje): "Hoeveel tekens telt \"Sam\\n\"?" Goed: 4 (S, a, m en het regeleinde \n als één teken). Wie 3 zegt, telt \n niet mee. Wie 5 zegt, telt \ en n als twee tekens.
-->

---
clicks: 1
---

# Wat zet dit programma op het scherm?

In `kleuren.txt` staan drie regels: rood, groen en blauw.

```python
kleuren = []
with open("kleuren.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        kleuren.append(regel.strip())
print(len(kleuren), kleuren[1])
```

<Keuze :opties="['3 groen', '3 rood', '1 groen', 'Een foutmelding']" :goed="0" />

<!--
CONTROLE 3 (0:19 tot 0:21). Wisbordjes, tegelijk omhoog. Doel 2.
Goed is A: de lus leest drie regels, elke regel gaat zonder regeleinde in de lijst. Op index 1 staat groen.
Dit is het patroon om een bestand in een lijst te zetten: lege lijst, lus, append met strip.
Wie B kiest, telt vanaf 1. Wie C kiest, denkt dat het hele bestand één element wordt.
Wie D kiest, denkt dat de lijst na het blok van with niet meer bestaat. Het bestand is dan dicht, maar de lijst staat gewoon in het geheugen.
Heeft minder dan 80% het goed, dan speel ik het programma na op het bord met een vakje kleuren dat elke ronde groeit.
-->

---
clicks: 7
---

<script setup>
const code = `gasten = ["Sam", "Noor"]
with open("gasten.txt", "w", encoding="utf-8") as bestand:
    for naam in gasten:
        bestand.write(naam + "\\n")`
const stappen = [
  { regel: 1, vars: { gasten: '["Sam", "Noor"]' }, zeg: 'Twee gasten in een lijst, in het geheugen. Het bestand bestaat nog niet.' },
  { regel: 2, bestand: '', zeg: 'De "w" is van write: schrijven. Het bestand bestaat niet, dus Python maakt het. Het is nog leeg.' },
  { regel: 3, vars: { naam: '"Sam"' }, zeg: 'De lus over de lijst: naam is Sam.' },
  { regel: 4, bestand: 'Sam\n', nieuw: 0, zeg: 'Eerst rechts uitrekenen: Sam plus \\n. write schrijft precies die tekens. Anders dan print zet write zelf geen Enter.' },
  { regel: 3, vars: { naam: '"Noor"' }, zeg: 'De volgende ronde: naam is Noor.' },
  { regel: 4, bestand: 'Sam\nNoor\n', nieuw: 1, zeg: 'Noor komt op een nieuwe regel, omdat er achter Sam een \\n staat.' },
  { regel: 3, zeg: 'De lijst is op. Ik ga het blok uit en with sluit het bestand. Nu staat alles op de schijf, ook als het programma stopt.' },
]
</script>

# Bij schrijven zet jij zelf het regeleinde

<BestandSpoor :code="code" :stappen="stappen" toon-einde zonder-uitvoer />

<!--
UITLEG stap 3 en VOORDOEN, hardop denken (0:21 tot 0:25). Eén nieuw idee: met de modus "w" open je een bestand om te schrijven, en bestand.write(tekst) schrijft precies de tekst die je geeft. Het regeleinde zet je er zelf achter.
Dit is de eerste helft van het antwoord op de highscore-vraag: opschrijven voordat het stopt.
Klik 1: de lijst staat in het geheugen. Klik 2: het tweede argument van open is de modus. Zonder modus lees je, met "w" schrijf je.
Voor klik 4 vraag ik: "Wat zit er in naam? Wat schrijf ik dus in het bestand?" Sam en het regeleinde. De plus plakt twee teksten aan elkaar (D1.3).
Na klik 4: "Wat gebeurt er als ik + "\n" vergeet?" Dan komt Noor er direct achter: SamNoor op één regel. Dat komt terug bij controle 5.
Klik 7: er komt niets op het scherm. write schrijft naar het bestand, print naar het scherm.
Getallen schrijven komt later: write wil tekst; een getal moet eerst door str(). Dat staat op het werkblad bij opdracht 5c.
-->

---
clicks: 5
---

<script setup>
const codeW = `with open("gasten.txt", "w", encoding="utf-8") as bestand:
    bestand.write("Daan\\n")`
const codeA = `with open("gasten.txt", "a", encoding="utf-8") as bestand:
    bestand.write("Daan\\n")`
const begin = 'Sam\nNoor\n'
const stappen = [
  { regel: 1, bestand: '', zeg: '"w" betekent: begin met een leeg bestand. Wat erin stond, is weg. Meteen bij het openen.' },
  { regel: 2, bestand: 'Daan\n', nieuw: 0, zeg: 'Daan staat erin. Sam en Noor zijn we kwijt.' },
  { code: codeA, bestand: 'Sam\nNoor\n', zeg: 'Opnieuw, met het oude bestand. Eén letter is anders: "a" van append, erachteraan.' },
  { regel: 1, zeg: '"a" laat staan wat er staat en gaat achteraan verder.' },
  { regel: 2, bestand: 'Sam\nNoor\nDaan\n', nieuw: 2, zeg: 'Daan komt onder Noor. Zo groeit een gastenboek.' },
]
</script>

# Met w begin je opnieuw, met a schrijf je erachter

<BestandSpoor :code="codeW" :stappen="stappen" :begin="begin" toon-einde zonder-geheugen zonder-uitvoer />

<!--
UITLEG stap 4 (0:25 tot 0:28). Eén nieuw idee: de modus "w" maakt het bestand eerst leeg, de modus "a" schrijft achter wat er al staat.
Het bestand heeft al twee regels. Het programma schrijft Daan erbij met "w".
Voor klik 1: iedereen schrijft op het wisbordje wat er na afloop in het bestand staat. Dit is een voorspelling, geen controle. De klas let op welke namen er na afloop in het bestand staan. De meesten verwachten drie namen. Na klik 2 verklaart een leerling waarom Sam en Noor weg zijn.
Klik 1 en 2: het bestand is leeg zodra het opengaat. Alleen Daan blijft over.
Klik 3: terug naar het begin, nu met "a". Dat is de a van append, dat woord kennen jullie van de lijst. Klik 4 en 5: Daan komt erachter.
Wanneer welke? "w" als je programma de hele lijst in het geheugen heeft en alles opnieuw opschrijft. "a" als je er alleen iets bij wilt zetten.
Waarschuwing die ik hardop geef: met "w" ben je de oude inhoud kwijt, zonder waarschuwing en zonder prullenbak.
CONTROLE 4 (wisbordje): "In open(\"gasten.txt\", \"a\"): is \"gasten.txt\" de modus, ja of nee?" Goed: nee, dat is de bestandsnaam; \"a\" is de modus.
-->

---
clicks: 1
---

<script setup>
const klein = t => `<span style="font-size: 22px">${t}</span>`
</script>

# Wat staat er daarna in het bestand?

In `kleuren.txt` staat één regel: `"rood\n"`.

```python
with open("kleuren.txt", "a", encoding="utf-8") as bestand:
    bestand.write("groen")
    bestand.write("blauw\n")
```

<Keuze :opties="[klein('2 regels: rood, groenblauw'), klein('3 regels: rood, groen, blauw'), klein('1 regel: groenblauw'), klein('1 regel: roodgroenblauw')]" :goed="0" />

<!--
CONTROLE 5 (0:28 tot 0:30). Wisbordjes, tegelijk omhoog. Doel 3.
Goed is A. "a" laat rood staan. Achter groen staat geen \n, dus blauw komt er direct achter op dezelfde regel.
Wie B kiest, denkt dat write net als print zelf een regeleinde zet.
Wie C kiest, verwart "a" met "w": dan was rood weg geweest.
Wie D kiest, vergeet dat er achter rood al een regeleinde in het bestand stond.
Heeft minder dan 80% het goed, dan ga ik terug naar de slide met Sam en Noor, klik 3 tot en met 6. Daarna schrijf ik deze vraag teken voor teken op het bord: rood, \n, groen, blauw, \n.
-->

---
clicks: 1
---

# Samen: de boodschappenlijst

Werkblad, opdracht 1. Eerst staat dit in `boodschappen.txt`:

```text
brood
kaas
appels
```

<p v-click>Opdracht 1c: schrijf op je wisbordje wat er nu in het bestand staat.</p>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:30 tot 0:36). Op papier.
1a: lezen en printen met een streepje ervoor. Ik speel de computer op het bord en de klas zegt wat ik moet opschrijven (ik doe, jullie helpen). Uitvoer: drie regels, zonder lege regels ertussen.
1b: twee keer write met "a", in tweetallen (wij doen). Het bestand heeft daarna vijf regels. Achter thee staat geen regeleinde.
1c: alleen (jij doet). Het programma leest het bestand van 1b in een lijst en schrijft met "w" twee elementen terug. Dan klikken en op het wisbordje: de inhoud van het bestand.
Goed: twee regels, brood en thee. "w" maakt het bestand eerst leeg; op index 0 staat brood en op index 4 thee.
Wie zeven regels schrijft, denkt dat "w" erachter schrijft. Wie brood en melk schrijft, telt de index vanaf 1. Wie "broodthee" op één regel schrijft, ziet de + "\n" niet.
Heeft minder dan 80% het goed, dan doen we 1c samen op het bord, met de lijst als rij vakjes. Pas daarna gaat de klas zelfstandig werken.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2a tot en met 2c, dan 3a
- Vwo: opdracht 5a tot en met 5c
- Eerste twee minuten alleen, zonder hulp
- Vast? Lees een hint, vraag je buur

Thuis havo: 2d, 2e, 3b, 3c en 4. Thuis vwo: 4, 5d, 5e en 6. Klaar? Opdracht 7.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Ik begin pas als controle 5 en 6 goed gingen.
Alles is op de computer. Eerst zeggen: "Bewaar je programma in je eigen map voordat je het start. Het tekstbestand komt in dezelfde map."
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden, en langs wie bij het exit-ticket van D1.17 de lus fout had.
Dit gaat vaak mis: het programma niet bewaard (het tekstbestand staat dan ergens anders), de dubbele punt achter de regel met with vergeten, het regeleinde vergeten, en schrijven naar een bestand dat is geopend om te lezen.
Ik zeg wat er op de slide staat en wijs de timer aan. Wat niet af is, en wat huiswerk is, doe je thuis.
Wie bij controle 5 of 6 fout had, werkt eerst met mij aan opdracht 2a of 3a. Ik vraag bij het rondlopen "Wat is je volgende stap?" of "Hoe controleer je dat?".
De hints staan op het werkblad. Helpt een hint en je buur niet, dan kom ik.
Huiswerk havo, ongeveer 25 minuten: 2d, 2e, 3b, 3c en 4. Opdracht 3d is voor havo extra. Vwo slaat opdracht 3 over.
Wat van de route niet af is, komt bij het huiswerk. Huiswerk vwo, ongeveer 30 minuten: 4, 5d, 5e en 6.
-->

---

# Laat zien wat je meeneemt

```python
dieren = []
with open("dieren.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        dieren.append(regel.strip())
```

1. Waarom is een lijst na het stoppen weg en een bestand niet?
2. In `dieren.txt` staan kat en hond. Wat zit er in `dieren`?
3. Daarna schrijf je `"vis\n"` met modus `"w"`. Wat staat er in het bestand?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1) Een lijst staat in het geheugen van het programma en dat wordt leeg als het programma stopt. Een bestand staat op de schijf en blijft. 2) ["kat", "hond"]: twee teksten zonder regeleinde, dankzij strip. 3) Alleen vis. "w" maakt het bestand eerst leeg.
Na de les noteer ik per antwoord het percentage. Wie drie dieren opschrijft, haalt "w" en "a" door elkaar. Heeft minder dan 80% vraag 3 goed, dan zet ik aan het begin van de volgende les de twee modi nog eens op het bord.
-->

---
layout: end
---

# Hoe houd je overzicht in een groot programma?

Volgende les: een groot programma opdelen

<!--
AFSLUITING (0:49), terwijl je de briefjes ophaalt. Vooruitblik op D1.19. Je kunt nu gegevens bewaren in lijsten en dictionaries, en ze in een bestand zetten. Daarmee kun je grotere programma's maken. Volgende les: hoe je een groot probleem in stukken verdeelt.
-->
