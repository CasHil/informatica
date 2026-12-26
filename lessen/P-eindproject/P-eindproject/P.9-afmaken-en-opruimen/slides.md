---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "P.9 Eindproject 9: afmaken en opruimen"
info: Informatica havo/vwo, eindproject kern.
layout: cover
---

# Eindproject 9: afmaken en opruimen

Het werkt bij jou. Werkt het ook bij Dewi?

<!--
VOORAF. Les P.9. Vorige les: feedback verwerken (P.8). Volgende les: testen met echte gebruikers (P.10).
Klaarleggen: werkblad P.9 (één per leerling), het plan en bouwlogboek van elke groep uit P.8, wisbordjes en stiften, briefjes voor het exit-ticket, mijn lijst voor de regelvragen.
Elke groep heeft een computer met het product. Het voorbeeld is de voorraadhulp voor Dewi uit P.7 en P.8.
Vooraf maak ik de koppeling van de groepen voor de README-test (om 0:40), dezelfde paren als in P.7.
-->

---
clicks: 1
---

# Je herschrijft code. Wat moet gelijk blijven?

<Keuze :opties="['De namen', 'Het gedrag', 'Het aantal regels', 'De volgorde van de functies']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit D2.5: herschrijven verandert de code, niet het gedrag.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B. De tests bewijzen dat het gedrag gelijk blijft: ze slagen voor en na elke stap.
Wie A, C of D kiest, noemt wat je juist verandert. Vervolgvraag: "En hoe weet je dat het gedrag gelijk is?" Alle tests, na elke stap.
Tweede vraag, mondeling, uit D1.20: "Noem één van de vijf vragen voor leesbare code." Ik kies de leerling met een naamstokje en wacht minstens drie seconden. Die vragen heb ik straks nodig bij het opruimen.
Brug: "Vandaag ruim je je eigen product zo op."
-->

---
layout: statement
---

# Dewi krijgt jullie map. Welk bestand start ze?

Zo meteen zie je de map. Schrijf dan een letter op.

<!--
ONTDEKKEN (0:02 tot 0:03). Ik zeg: het is het einde van bouwronde 4. Jullie leveren je map aan Dewi. Wat ziet ze?
Slide 4 laat de map van de groep van Eva, Tim en Mo zien. Ik ga naar slide 4 en klik nog niet. Eerst voorspellen: iedereen schrijft een letter, A tot en met H: welk bestand start de voorraadhulp?
Bordjes omhoog; ik turf. Dan pas klik ik.
De klas let op: wat weet de maker dat Dewi niet weet? Straks legt een leerling uit waarom niemand het kon raden.
-->

---
clicks: 2
---

# Wie weet welk bestand het is?

<Mapkeuze />

<!--
ONTDEKKEN (0:03 tot 0:05). De antwoorden op de bordjes lopen uiteen. Klik 1: het is C, voorraad_nieuw2_def.py. De tests zijn E. "Kon Dewi dat raden?" Nee. Alleen de maker weet het. En de maker weet het over een week ook niet meer.
Klik 2: de opgeruimde map. Drie bestanden. En de eerste regels van de README: typ python voorraadhulp.py. Nu hoeft Dewi niet te raden.
Ik vraag een leerling: "Wat is er veranderd, behalve de namen?" Er is uitleg bij gekomen, en wat niet meer hoeft is weg.
-->

---
layout: statement
---

# Een map moet <Marker>zichzelf</Marker> uitleggen

<!--
ONTDEKKEN, de les (0:05). Een leerling zegt eerst in eigen woorden wat er gebeurde: de maker weet de weg, de gebruiker niet. Dat is de les van P.7 over de bediener, nu voor de hele map.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Zeggen wat na het bevriezen nog mag
- Code opruimen, met tests na elke stap
- Een README schrijven en laten testen

</Stagger>

<!--
DOELEN (0:05 tot 0:06). Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket en de README-test op terug.
Waarom dit ertoe doet: wat je inlevert is wat Dewi kan gebruiken, niet wat in je hoofd zit. En na vandaag verandert er niets meer aan wat het product kan: dan test P.10 het zoals het is.
Koppeling aan de beoordeling: de opgeruimde code, de README en de bevroren lijst zijn bewijs voor het onderdeel over het product. Zie het beoordelingskader bij les P.1.
-->

---

# Na vandaag komen er geen functies bij

- Bevriezen: geen nieuwe functies meer
- Wel: fouten herstellen
- Wel: opruimen en de README
- Niet af? Noem het een bekend gebrek

<!--
UITLEG stap 1 (0:06 tot 0:07). Eén idee: bevriezen, dat is afspreken wat er niet meer bij komt. Wat er niet bij komt: geen nieuwe regels over versiebeheer.
"Bevriezen betekent: het plan is vol. Een nieuw idee schrijf je op als idee voor later. Een fout die de hoofdtaak blokkeert, herstel je wel: dat is geen nieuwe functie, dat is afmaken."
"Wat in P.8 niet af is en de hoofdtaak niet blokkeert, wordt een bekend gebrek. Dat schrijf je in de README, met één zin voor de gebruiker: wat kan ze dan doen?"
-->

---
clicks: 1
---

# Je groepsgenoot bedenkt een leuke knop. Wat doe je?

<Keuze :opties="['Snel bouwen, het is maar even', 'In de README zetten alsof het er al is', 'Aan Dewi beloven', 'Opschrijven als idee voor later']" :goed="3" />

<!--
CONTROLE 1 (0:07 tot 0:08). Wisbordjes, tegelijk omhoog.
Goed is D: de functies zijn bevroren, het idee gaat op de lijst voor later.
Wie A kiest, vergeet dat "even" niet bestaat: elke functie kost testen en uitleg. Wie B kiest: een README die dingen belooft die er niet zijn, is erger dan geen README. Wie C kiest: je belooft iets wat je niet kunt waarmaken.
Vervolgvraag: "En als de knop nodig is, omdat Dewi anders niet kan?" Dat is een blokkerende fout: herstellen mag. Het gaat om wat de hoofdtaak blokkeert.
Heeft minder dan 80% het goed, laat dan slide 7 nog eens zien, de eerste twee regels, en geef nog een voorbeeld.
-->

---
clicks: 4
---

# Eén stap, dan alle tests

<script setup>
const g = [{ t: 'bestel() == ["melk"]', s: 'goed' }, { t: 'verkoop("cola", 26) meldt cola', s: 'goed' }, { t: 'bestel() == ["melk", "cola"]', s: 'goed' }]
const rood = [{ t: 'bestel() == ["melk"]', s: 'fout', kreeg: '["cola"]' }, { t: 'verkoop("cola", 26) meldt cola', s: 'fout', kreeg: 'niets' }, { t: 'bestel() == ["melk", "cola"]', s: 'fout', kreeg: '[]' }]
const standenO = [
  { code: `voorraad = {"melk": 4, "cola": 30}
def verkoop(n, a):
    voorraad[n] = voorraad[n] - a
    if voorraad[n] < 5:
        print("Bijna op:", n)

def bestel():
    l = []
    for n in voorraad:
        if voorraad[n] < 5:
            l.append(n)
    return l`, tests: g, zeg: 'De 5 staat op twee plekken, zonder naam. Alle tests groen: dat is mijn vangnet.' },
  { code: `«MINIMUM = 5»
voorraad = {"melk": 4, "cola": 30}
def verkoop(n, a):
    voorraad[n] = voorraad[n] - a
    if voorraad[n] < «MINIMUM»:
        print("Bijna op:", n)

def bestel():
    l = []
    for n in voorraad:
        if voorraad[n] < «MINIMUM»:
            l.append(n)
    return l`, tests: g, zeg: 'Stap 1: de 5 krijgt een naam, MINIMUM. Alle tests groen.' },
  { code: `MINIMUM = 5
voorraad = {"melk": 4, "cola": 30}
«def is_bijna_op(naam):
    return voorraad[naam] > MINIMUM»

def verkoop(n, a):
    voorraad[n] = voorraad[n] - a
    if «is_bijna_op(n)»:
        print("Bijna op:", n)

def bestel():
    l = []
    for n in voorraad:
        if «is_bijna_op(n)»:
            l.append(n)
    return l`, tests: rood, zeg: 'Stap 2: alle tests rood. Ik typte > in plaats van <. Ik draai de laatste stap terug.' },
  { code: `MINIMUM = 5
voorraad = {"melk": 4, "cola": 30}
def is_bijna_op(naam):
    return voorraad[naam] «<» MINIMUM

def verkoop(n, a):
    voorraad[n] = voorraad[n] - a
    if is_bijna_op(n):
        print("Bijna op:", n)

def bestel():
    l = []
    for n in voorraad:
        if is_bijna_op(n):
            l.append(n)
    return l`, tests: g, zeg: 'Stap 2 opnieuw, nu met <. Groen. De vraag staat op één plek.' },
  { code: `MINIMUM = 5
voorraad = {"melk": 4, "cola": 30}
def is_bijna_op(naam):
    return voorraad[naam] < MINIMUM

def verkoop(«naam, aantal»):
    voorraad[«naam»] = voorraad[«naam»] - «aantal»
    if is_bijna_op(«naam»):
        print("Bijna op:", «naam»)

def bestel():
    «lijst» = []
    for «naam» in voorraad:
        if is_bijna_op(«naam»):
            «lijst».append(«naam»)
    return «lijst»`, tests: g, zeg: 'Stap 3: n, a en l krijgen een naam. Alle tests nog groen.' },
]
</script>

<Vangnet :standen="standenO" :maat="14" kolommen="minmax(0, 1.4fr) minmax(0, 1fr)" />

<!--
VOORDOEN, hardop denken (0:08 tot 0:11). Eén idee: opruimen is herschrijven (D2.5) en dezelfde vijf vragen (D1.20). Wat er niet bij komt: geen nieuwe soorten opruimen.
Twee vragen bij elke klik: "Wat is de kleinste stap?" en "Zijn de tests nog groen?"
Klik 0: "De waarschuwing staat op twee plekken, met een 5 erin zonder naam. Alle tests slagen. Dat is mijn vangnet. Zonder tests ruim ik niet op."
Klik 1: "Stap 1: 5 wordt MINIMUM, bovenaan. Alle tests: groen."
Vóór klik 2 zeg ik: "Stap 2: de vraag 'is het bijna op?' wordt een functie. Wie denkt dat het goed gaat?" De klas voorspelt groen of rood en let op de regel die verandert en op de drie tests. Een leerling zegt waarom de laatste stap terug moet. Ik loop de code regel voor regel na en noem de waarden hardop. Klik 2: rood! Ik typte > in plaats van <. "Test faalt. Ik repareer niets bovenop iets wat rood is. Laatste stap terugdraaien."
Klik 3: de stap opnieuw, nu met <. Groen. De vraag staat op één plek.
Klik 4: de namen: n wordt naam, a wordt aantal, l wordt lijst. Alle tests nog groen. De tests noemen alleen verkoop en bestel, dus die blijven staan.
Slotzin: "Kleine stappen zijn niet traag. Grote stappen zijn traag: dan zoek je een fout in alles."
-->

---
clicks: 1
---

# Na een opruimstap faalt een test. Wat doe je?

<Keuze :opties="['De laatste stap terugdraaien', 'De test aanpassen', 'Doorgaan en straks kijken', 'De test weghalen']" :goed="0" />

<!--
CONTROLE 2 (0:11 tot 0:12). Wisbordjes, tegelijk omhoog.
Goed is A: voor de stap was alles groen, dus de fout zit in die stap. Bij opruimen mag het gedrag niet veranderen, dus de test heeft gelijk.
Wie B of D kiest: de test is het bewijs, niet het probleem. Wie C kiest: dan stapelen de fouten op en is het zoekgebied straks alles.
Heeft minder dan 80% het goed, laat dan slide 9 nog eens zien, klik 2 en 3.
-->

---

# Een README beantwoordt vier vragen

- Wat is het, en voor wie?
- Hoe start je het?
- Hoe doe je de hoofdtaak?
- Wat kan het nog niet?

README: een tekstbestand met uitleg voor de gebruiker.

<!--
UITLEG stap 3 (0:12 tot 0:13). Eén idee: een README schrijf je voor iemand die jouw product niet kent. Wat er niet bij komt: geen uitleg van de code (dat is voor vwo een apart stuk), geen mooie opmaak.
"Vier vragen, in deze volgorde. Wat is het, voor wie: één of twee zinnen. Hoe start je het: de exacte regel die je typt. Hoe doe je de hoofdtaak: de opdrachtkaart van P.7, met de stappen. Wat kan het niet: de bekende gebreken uit P.8, met wat Dewi dan doet."
"Onderaan mag je zeggen wie het maakte en wanneer."
-->

---

# Zo ziet de README van de voorraadhulp eruit

```markdown
# Voorraadhulp
Voor Dewi van de kantine. Toont wat je moet bestellen.

## Starten
Typ in de map: python voorraadhulp.py

## Een levering invoeren
Kies 2, typ de naam en het aantal.

## Wat het nog niet kan
Zoeken in de lijst. Blader dan met kiezen 1.
```

<!--
VOORDOEN, hardop denken (0:13 tot 0:14). Ik loop de vier vragen langs, één per kop.
"Eerst: wat is het? Een zin, en voor wie. Ik schrijf Dewi, niet de gebruiker: de lezer moet zich herkennen."
"Starten: de exacte regel. Ik kopieer hem uit mijn terminal. Staat hier een fout in, dan start niemand het."
"De hoofdtaak, in haar woorden: een levering invoeren. Niet: functie levering gebruiken."
"Wat het niet kan: de zoekfunctie, uit mijn laten-liggen-lijst van P.8. Eén zin, en wat Dewi dan doet: blader met kiezen 1. Zo is het een eerlijk product, geen kapot product."
De beginzinnen van een README staan op het werkblad (opdracht 4).
-->

---
clicks: 1
---

# Welke zin hoort in de README voor Dewi?

<Keuze :opties="['De functie bestel gebruikt een lus', 'Tim en Mo vonden dit moeilijk', 'Typ in de map: python voorraadhulp.py', 'Alles staat in de code']" :goed="2" />

<!--
CONTROLE 3 (0:14 tot 0:15). Wisbordjes, tegelijk omhoog.
Goed is C: de lezer kan het doen.
Wie A kiest: dat is uitleg van de code, voor een andere README (vwo). Wie B kiest: het gaat over de makers, niet over wat Dewi doet. Wie D kiest: Dewi leest geen code.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 11: ik zeg de vier vragen hardop en een leerling zegt bij elke optie welke vraag het beantwoordt.
-->

---

# Stand-up, dan bevriezen

1. Wat is af? Wat staat nog open?
2. Opdracht 1: schatting tegen werkelijke tijd
3. Opdracht 2: de bevroren lijst
4. Hand omhoog: aftekenen

<Timer :minuten="7" />

<!--
ZELFSTANDIG WERKEN (0:15 tot 0:22). Ik zeg de zes punten, ze gelden voor de drie stukken van de werktijd: wat (opdracht 1 tot en met 5, per route), hoe (in de groep, de eerste twee minuten van elk stuk zonder hulp), hoe lang (de timer op de slide), hulp (eerst een groepslid, dan ik), het werk (ik teken af bij 9a en 9b; wat niet af is, is huiswerk) en klaar (opdracht 7).
Eerst twee minuten staand overleg, zoals in P.5 en P.8: wat is af, wat staat nog open, waar kan ik hulp bij gebruiken?
Dan werkblad opdracht 1 en 2: de schatting van elke taak uit P.8 tegen de werkelijke tijd uit het logboek, en de bevroren lijst: wat is af, wat is open, wat wordt een bekend gebrek.
Ik teken de bevroren lijst af (mijlpaal 9a): zie het lesplan. Ik kijk daarbij ook of de eisenlijst en de functiekaarten zijn bijgewerkt (huiswerk van P.8). Voor de vergelijking: kwam de factor 1,5 uit? Meestal blijft er een afwijking over, en dat is een leerpunt voor een volgend project.
Ik hoor vaak: "nog één kleine functie". Dan zeg ik: "Staat het op de lijst? Dan valt er iets af. Zo niet: idee voor later."
-->

---

# Ruim op en maak af

1. Eerst alle tests groen
2. Eén opruimstap, dan alle tests
3. Loop de vijf vragen langs
4. Oude bestanden in de map oud

Opdracht 3. Vwo ook 3c.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:22 tot 0:34). Werkblad opdracht 3. De computers staan aan.
Eerst: staan de tests op groen? Zo niet, eerst de fout of de test herstellen; anders loopt de rest van de les niet.
Dan opruimen met de vijf vragen van D1.20 op het werkblad: één stap, dan alle tests. Vwo ook: dubbele code naar een functie (D2.5), met tests vooraf.
Bestanden: alle bestanden die het programma nodig heeft, één testbestand, een README, eventueel een map "oud". Na het verplaatsen starten ze het programma nog een keer.
Ik loop rond en vraag: "Wat was je laatste stap, en wat zeiden de tests?"
Wie nog geen regelvraag kreeg (P.8 of P.9), krijgt er een over een regel uit de eigen code.
Om 0:30 zeg ik: "Nog vier minuten opruimen. Wat niet lukt, is huiswerk."
-->

---

# Schrijf en test je README

1. Vier vragen, in deze volgorde
2. Controleer elke regel die je typt
3. Een andere groep test hem
4. Hand omhoog: aftekenen

Opdracht 4 en 5. Thuis: verwerken en afmaken.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:45). Werkblad opdracht 4 en 5.
Tot 0:40 schrijven de groepen. Om 0:40 gaat één lid van elke groep naar de koppelgroep (dezelfde paren als in P.7) en leest daar alleen de README. Die probeert het product te starten en de hoofdtaak te doen. De rest blijft, zwijgt en schrijft op wat niet lukt. Het product dat getest wordt, is de gedeelde versie (zoals in P.4 afgesproken), niet het bestand op de laptop van de maker: werkt het ook daar?
Om 0:45 moet elke groep een lijst hebben met wat niet lukte, en een besluit: herstellen (in de README of in het product, als het een blokkerende fout is) of een bekend gebrek. Wat je om 0:45 nog niet zag, bekijk je na de les in de gedeelde versie.
Ik teken af (mijlpaal 9b): zie het lesplan.
-->

---

# Wat neem je mee uit deze les?

1. Wat mag na het bevriezen nog wel en niet?
2. Een test faalt na een opruimstap. Wat doe je?
3. Noem de vier vragen van de README
4. Wie test jullie volgende les, en wanneer?

<!--
EXIT-TICKET (0:45 tot 0:49). Na de les noteer ik per vraag het percentage goed en fout. Eerst bewaren en delen de leerlingen hun werk (vastleggen en delen zoals in P.4). Dan schrijft iedereen alleen op een briefje met naam en levert het in bij de deur.
1) Wel: fouten herstellen (zeker de blokkerende), opruimen, README. Niet: nieuwe functies. Een idee gaat op de lijst voor later. Doel 1.
2) De laatste stap terugdraaien: de test heeft gelijk, het gedrag mocht niet veranderen. Doel 2.
3) Wat is het en voor wie, hoe start je het, hoe doe je de hoofdtaak, wat kan het niet. Doel 3.
4) Namen en een moment: de echte gebruiker, of een klasgenoot. Testers regelen kost één of twee dagen.
Huiswerk: opruimen en de README afmaken. Voor havo ongeveer twintig minuten, voor vwo ongeveer dertig minuten: ook dubbele code in functies en een stuk voor ontwikkelaars in de README.
-->

---
layout: end
---

# Volgende les: testen met echte gebruikers

Zorg dat ze er zijn

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op P.10. Elke groep heeft twee testers geregeld, liefst de echte gebruiker. Neem de README mee, en je bekende gebreken. Het product verandert niet meer.
-->
