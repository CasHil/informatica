---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "J1.5 Objectgeoriënteerd programmeren: gegevens en gedrag samen"
info: Informatica havo/vwo, keuzethema J Programmeerparadigma's, subdomein J1 Alternatief paradigma.
layout: cover
---

# Objectgeoriënteerd programmeren

Wie beslist wat er met je geld gebeurt?

<!--
Les J1.5. Vorige les: J1.4 Recursie in plaats van lussen. Volgende les: J1.6 Overerving en polymorfie: klassen uitbreiden.
Klaarleggen: wisbordjes en stiften, werkblad J1.5 (één per leerling), exit-tickets, drie kaarten (A5 of systeemkaarten) met een naam en een saldo voor het spel: Sam 100, Noor 20, Daan 0.
-->

---
clicks: 1
---

# In scores.append(12): wat is scores?

<Keuze :opties="['De methode', 'Het ding waar de methode mee werkt', 'De waarde die erbij komt', 'Het argument']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit D1.13 en D1.15: een methode roep je aan met een punt.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Pas daarna klik ik.
Goed is B: scores is de lijst waar append voor werkt. De methode is append, het argument is 12.
Wie A kiest, leest de zin van links naar rechts maar ziet niet welk deel de methode is. Wie C of D kiest, zoekt het ding in de haakjes.
Vervolgvraag, mondeling: "En in naam.upper()? Wat is het ding en wat de methode?" naam en upper. Dit ding voor de punt is straks het hele idee.
Tweede ophaalvraag mondeling, uit B3.1: "Een garagedeur heeft één knop. Wat is de toestand en wat is de invoer?" De toestand is open of dicht, de invoer is op de knop drukken. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Straks is het saldo de toestand van de kaart en een bericht de invoer.
-->

---
layout: statement
---

# Wie mag aan jouw kaart komen?

Eén kaart is een rekening. Wat gaat er mis?

<!--
ONTDEKKEN (0:04 tot 0:08). Drie leerlingen staan voor de klas, elk met een kaart: Sam saldo 100, Noor saldo 20, Daan saldo 0. Ik ben het programma.
Ronde 1, wat we al kennen (een dictionary met sleutels): ik pak de kaart van Noor, kras haar saldo door en schrijf -30. De klas reageert. Ik vraag: "Kan dat bij een echte bank? Wat voor fouten kunnen er gebeuren als iedereen op elke kaart mag schrijven?"
Ik streep -30 door en zet het saldo van Noor weer op 20. Ronde 2, de nieuwe regel: ik mag niet op een kaart schrijven. Ik mag alleen een bericht roepen en de eigenaar beslist. "Noor, stort 30." Noor schrijft zelf 50 op haar kaart. "Noor, neem 80 op." Noor kijkt op haar eigen kaart en zegt: dat gaat niet. "Noor, neem 15 op." Noor schrijft 35.
In tweetallen vullen de leerlingen op het werkblad de opdracht Ontdekken in (a en b). Ik zeg nog niet het woord object of methode. Vragen die helpen: "Wie weet het saldo van Noor?" "Wie beslist of het mag?"
Vwo-leerlingen kennen klassen uit D1.26. Ik laat hen een kaart spelen en verklap niets.
-->

---
clicks: 4
---

# Elke kaart beslist zelf wat er met zijn saldo gebeurt

<Berichten />

<!--
ONTDEKKEN (0:08 tot 0:11). Het spel in beeld. Bij elke klik laat ik de klas eerst voorspellen: "Wat doet de kaart?"
Klik 1: sam.storten(30). Het saldo van sam wordt 130. Klik 2: noor.opnemen(50). 50 is meer dan 20: de kaart weigert, het saldo blijft 20. Klik 3: noor.opnemen(15). Het saldo wordt 5. Klik 4: sam.opnemen(130). Dat is precies het saldo: dat mag.
Schrijfwijze: eerst het ding, dan een punt, dan wat het ding moet doen. Dat ken je van scores.append(12).
De klas let op wat er met het saldo gebeurt en wie beslist; een leerling verklaart waarom de kaart bij klik 2 weigert.
Ik wijs op wat het programma NIET doet: het schrijft nergens zelf een saldo. Het stuurt een bericht. De kaart kent de regels.
-->

---
layout: statement
build: words
---

# Het ding beheert <Marker>zijn eigen</Marker> gegevens

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking van de klas in één zin. De kaart heeft gegevens (naam, saldo) en gedrag (storten, opnemen). Beide zitten bij elkaar.
Nu krijgt het een naam: een object. Het paradigma heet objectgeoriënteerd: je bouwt een programma uit dingen met gegevens en gedrag die elkaar berichten sturen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Voorspellen wat er met twee objecten gebeurt
- Zelf een controle in een object schrijven
- Twee kenmerken van zo'n programma noemen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na het spel: de klas heeft het idee dan zelf gevonden.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: bijna elk groot programma is zo opgebouwd, van apps tot spellen. En je gebruikte het al: een lijst en een tekst zijn objecten met methoden.
Vandaag schrijf je maar één klasse. De volgende les gaat over klassen die van elkaar afstammen.
-->

---
clicks: 8
---

<script setup>
const code = `class Rekening:
    def __init__(self, eigenaar, saldo):
        self.eigenaar = eigenaar
        self.saldo = saldo

sam = Rekening("Sam", 100)
noor = Rekening("Noor", 20)
print(noor.saldo)`
const stappen = [
  { regel: 1, zeg: 'class: Python onthoudt de mal Rekening. Er is nog geen enkele rekening.' },
  { regel: 6, maak: { id: 'a', klasse: 'Rekening' }, zeg: 'Rekening met haakjes: Python maakt eerst een nieuwe, lege kaart van de klasse Rekening.' },
  { regel: 2, wacht: [6], hang: { self: 'a' }, vars: { eigenaar: '"Sam"', saldo: 100 }, zeg: 'Python roept zelf __init__ aan. self hangt aan de nieuwe kaart. eigenaar en saldo krijgen de waarden tussen de haakjes.' },
  { regel: 3, wacht: [6], zet: { a: { eigenaar: '"Sam"' } }, zeg: 'self.eigenaar: op de kaart van self komt een attribuut eigenaar, met de waarde van de parameter.' },
  { regel: 4, wacht: [6], zet: { a: { saldo: 100 } }, zeg: 'Hetzelfde voor saldo. Elke rekening heeft nu twee attributen.' },
  { regel: 6, hang: { self: null, sam: 'a' }, vars: { eigenaar: null, saldo: null }, zeg: '__init__ is klaar. self en de parameters verdwijnen. De kaart blijft en krijgt het naamkaartje sam.' },
  { regel: 7, maak: { id: 'b', klasse: 'Rekening' }, zet: { b: { eigenaar: '"Noor"', saldo: 20 } }, hang: { noor: 'b' }, zeg: 'Dezelfde mal, een tweede kaart: eigen eigenaar, eigen saldo.' },
  { regel: 8, uit: '20', zeg: 'Een attribuut lezen: eerst het object, dan een punt, dan de naam van het attribuut.' },
]
</script>

# Een lege kaart, en `__init__` vult hem

<ObjectSpoor :code="code" :stappen="stappen" klein />

<!--
UITLEG stap 1 en VOORDOEN, hardop denken (0:13 tot 0:18). Eén nieuw idee: een klasse is de mal, een object is een kaart die met de mal is gemaakt, en __init__ vult de nieuwe kaart.
Ik speel de computer. Bij elke klik hoort één denkstap: ik lees de zin onder de code hardop voor. Ik loop de code regel voor regel na en zeg de waarden van de attributen hardop. Vaste vraag: "Aan welke kaart hangt self?"
Bij klik 1 zeg ik erbij: "Een mal is geen kaart." Bij klik 8: "Net als scores.append, maar zonder haakjes: het is een gegeven, geen actie."
Klik 3: ik geef twee waarden mee en er zijn drie parameters. self vult Python zelf in.
Vóór klik 7 vraag ik: "Wat komt er nu bij?" De klas voorspelt eerst, dan klik ik. De klas let op de kaart waar self aan hangt; een leerling verklaart waarom de tweede kaart eigen waarden heeft.
Woorden: de kaart is een object, een regel op de kaart een attribuut. De mal is de klasse.
-->

---
clicks: 1
---

<script setup>
const opties = [
  '<code>Rekening("Yara", 50)</code>',
  '<code>Rekening(self,<br>"Yara", 50)</code>',
  '<code>__init__("Yara", 50)</code>',
  '<code>{"eigenaar": "Yara", "saldo": 50}</code>',
]
</script>

# Wat komt achter `yara =` voor saldo 50?

<Keuze :opties="opties" :goed="0" />

<!--
CONTROLE 1 (0:18 tot 0:20). Wisbordjes gaan tegelijk omhoog. Doel 1.
Goed is A: de naam van de klasse met haakjes, en alleen de waarden die na self komen.
Wie B kiest, telt de parameters van __init__: self vult Python zelf in. Wie C kiest, roept de maker zelf aan: je roept de klasse aan, Python roept __init__ aan. Wie D kiest, ziet een object nog als een dictionary.
Daarna controle 1b, mondeling op het wisbordje: "Is sam de klasse, ja of nee?" Nee: sam is een object, de klasse is Rekening. Ja betekent dat klasse en object door elkaar lopen.
Heeft minder dan 80% het goed, ga dan terug naar de vorige slide, klik 2 tot en met 6. Daarna schrijft iedereen de regel voor een rekening van Daan met saldo 0.
-->

---
clicks: 7
---

<script setup>
const codeB = `class Rekening:
    def __init__(self, eigenaar, saldo):
        self.eigenaar = eigenaar
        self.saldo = saldo

    def storten(self, bedrag):
        self.saldo = self.saldo + bedrag

sam = Rekening("Sam", 100)
noor = Rekening("Noor", 20)
sam.storten(30)
print(sam.saldo, noor.saldo)`
const stappenB = [
  { regel: 1, zeg: 'De mal van net, met één functie erbij: storten. Een functie in een klasse heet een methode, het woord van scores.append.' },
  { regel: 9, maak: { id: 'a', klasse: 'Rekening' }, zet: { a: { eigenaar: '"Sam"', saldo: 100 } }, hang: { sam: 'a' }, zeg: 'Dit ken je: een nieuwe kaart, __init__ vult hem, naamkaartje sam.' },
  { regel: 10, maak: { id: 'b', klasse: 'Rekening' }, zet: { b: { eigenaar: '"Noor"', saldo: 20 } }, hang: { noor: 'b' }, zeg: 'En een tweede kaart: noor.' },
  { regel: 6, wacht: [11], hang: { self: 'a' }, vars: { bedrag: 30 }, zeg: 'sam.storten(30). Wie staat er voor de punt? sam. Aan die kaart hangt Python het kaartje self. bedrag krijgt 30.' },
  { regel: 7, wacht: [11], zet: { a: { saldo: 130 } }, zeg: 'self.saldo: het saldo op de kaart van self. 100 plus 30 is 130. De kaart van noor blijft zoals hij was.' },
  { regel: 11, hang: { self: null }, vars: { bedrag: null }, zeg: 'De methode is klaar. Het kaartje self verdwijnt. De kaart houdt zijn nieuwe waarde.' },
  { regel: 12, uit: '130 20', zeg: 'Eén mal, twee kaarten, elk met eigen waarden.' },
]
</script>

# Het object voor de punt wordt self

<ObjectSpoor :code="codeB" :stappen="stappenB" klein />

<!--
UITLEG stap 2 en VOORDOEN, hardop denken (0:20 tot 0:25). Eén nieuw idee: bij een aanroep van een methode wordt het object voor de punt self.
Ik lees bij elke klik de zin onder de code hardop voor. Weet de klas niet meer aan welke kaart self hangt, dan zet ik de klik terug en laat ik een leerling het kaartje aanwijzen.
Vaste vraag bij elke aanroep: "Wie staat er voor de punt?" De klas let op het kaartje self; een leerling verklaart waarom de kaart van noor niet verandert.
Klik 4: de haakjes bevatten één getal, en toch heeft storten twee parameters. De eerste, self, krijgt het object voor de punt.
Na klik 7: "Ik typ nu noor.storten(5). Aan welke kaart hangt self dan?" Aan die van noor. "En storten(noor, 5)?" Een NameError: de naam storten bestaat alleen in de klasse.
-->

---
clicks: 1
---

# Python voert noor.storten(10) uit. Wat is self?

<Keuze :opties="['De klasse Rekening', 'Het object van sam', 'Het object van noor', 'Niets: bedrag is de enige parameter']" :goed="2" />

<!--
CONTROLE 2 (0:25 tot 0:27). Wisbordjes gaan tegelijk omhoog. Doel 1.
Goed is C: het object voor de punt.
Wie A kiest, haalt mal en kaart door elkaar. Wie B kiest, heeft onthouden wat er net gebeurde en leest de aanroep niet. Wie D kiest, denkt dat de haakjes bepalen wat er wordt meegegeven.
Daarna controle 2b, mondeling op het wisbordje: "Is len(lijst) een methode, ja of nee?" Nee: er staat geen object voor de punt en er is geen self.
Heeft minder dan 80% het goed, ga dan terug naar de vorige slide, klik 4 en 5. Een leerling loopt met een geel plakbriefje "self" naar de goede kaart op het bord.
-->

---
clicks: 12
---

<script setup>
const codeC = `class Rekening:
    def __init__(self, eigenaar, saldo):
        self.eigenaar = eigenaar
        self.saldo = saldo

    def opnemen(self, bedrag):
        if bedrag > self.saldo:
            return False
        self.saldo = self.saldo - bedrag
        return True

noor = Rekening("Noor", 20)
print(noor.opnemen(50))
print(noor.opnemen(15))
print(noor.saldo)`
const stappenC = [
  { regel: 6, zeg: 'Een nieuwe methode: opnemen. Hij moet iets beslissen, en dat doet het object zelf.' },
  { regel: 12, maak: { id: 'a', klasse: 'Rekening' }, zet: { a: { eigenaar: '"Noor"', saldo: 20 } }, hang: { noor: 'a' }, zeg: 'Dit ken je: de kaart van noor met saldo 20.' },
  { regel: 6, wacht: [13], hang: { self: 'a' }, vars: { bedrag: 50 }, zeg: 'noor.opnemen(50). Voor de punt staat noor, dus self is de kaart van noor. bedrag is 50.' },
  { regel: 7, wacht: [13], zeg: 'Is 50 groter dan self.saldo, dat is 20? Ja. Dus regel 8.' },
  { regel: 8, wacht: [13], geeft: 'False', zeg: 'return False. Er verandert niets aan de kaart. Het object zegt nee.' },
  { regel: 13, hang: { self: null }, vars: { bedrag: null }, uit: 'False', zeg: 'Terug op regel 13: False staat op de plek van de aanroep en wordt geprint.' },
  { regel: 6, wacht: [14], hang: { self: 'a' }, vars: { bedrag: 15 }, zeg: 'noor.opnemen(15). Weer de kaart van noor. bedrag is nu 15.' },
  { regel: 7, wacht: [14], zeg: 'Is 15 groter dan 20? Nee. Regel 8 wordt overgeslagen.' },
  { regel: 9, wacht: [14], zet: { a: { saldo: 5 } }, zeg: 'Het nieuwe saldo is 20 min 15, dus 5.' },
  { regel: 10, wacht: [14], geeft: 'True', zeg: 'return True. Het object zegt: gelukt.' },
  { regel: 14, hang: { self: null }, vars: { bedrag: null }, uit: 'True', zeg: 'Terug op regel 14: True wordt geprint.' },
  { regel: 15, uit: '5', zeg: 'Het saldo op de kaart is 5.' },
]
</script>

# Het object beslist zelf

<ObjectSpoor :code="codeC" :stappen="stappenC" klein />

<!--
UITLEG stap 3 en VOORDOEN (0:27 tot 0:30). Eén nieuw idee: een methode kijkt naar de gegevens van self en beslist. Zo bewaakt het object zijn eigen gegevens.
Eerst vraag ik hardop: "Wat print regel 13? En regel 14?" De klas voorspelt. De klas let op wat self.saldo is bij de vergelijking; een leerling verklaart waarom de weigering niets verandert. Dan klik ik en lees ik de zin onder de code hardop voor.
Klik 5: de kaart verandert niet bij een weigering. Dat is wat het programma van het spel ook zag.
Klik 7 en 8: dezelfde methode, nu geslaagd. Ik zeg erbij: het programma buiten de klasse hoeft de regel niet te kennen.
Return False of True is hier de manier waarop het object het resultaat meldt.
-->

---
clicks: 1
---

# Twee rekeningen, één opname: wat staat er?

```python
sam = Rekening("Sam", 100)
noor = Rekening("Noor", 20)
noor.opnemen(15)
print(sam.saldo, noor.saldo)
```

<Keuze :opties="['85 5', '85 20', '100 20', '100 5']" :goed="3" />

<!--
CONTROLE 3 (0:30 tot 0:32). Wisbordjes gaan tegelijk omhoog. Doel 1.
Goed is D: alleen het object van noor verandert. self was de kaart van noor.
Wie A kiest, laat beide kaarten veranderen: de leerling denkt dat self alle rekeningen is. Wie B kiest, haalt 15 van sam af en laat noor staan. Wie C kiest, ziet niet dat de opname gelukt is.
Heeft minder dan 80% het goed, laat dan slide 11 nog eens zien, klik 7 en 9, en teken de twee kaarten op het bord.
-->

---
clicks: 2
---

# Een dictionary accepteert elk getal, een object beslist zelf

<div class="cols-2">
<div>

```python
noor = {"saldo": 20}
noor["saldo"] = -30
```

</div>
<div>

```python
noor = Rekening("Noor", 20)
noor.opnemen(50)
```

</div>
</div>

<div v-click="1">

**Objectgeoriënteerd:** gegevens en gedrag zitten samen in één object.

</div>

<div v-click="2">

**En:** je praat met het object via zijn methoden.

</div>

<!--
UITLEG stap 4 (0:32 tot 0:34). Eén nieuw idee: de twee kenmerken van het paradigma. Links de dictionary van het begin: niemand houdt je tegen. Rechts het object: je stuurt een bericht, het object kijkt naar zijn eigen saldo.
Klik 1: kenmerk één. Het saldo (gegeven) en opnemen (gedrag) zitten samen in de klasse Rekening. Je hoeft niet te onthouden welke functie bij welke dictionary hoort.
Klik 2: kenmerk twee. Je zegt niet hoe het saldo verandert; je vraagt het object iets en het object beheert zijn eigen gegevens.
Ik zeg eerlijk: Python dwingt dat niet af. Je kunt noor.saldo = -30 gewoon typen. In Python is "gebruik de methoden" een afspraak. Andere talen kunnen het afdwingen.
Ik vergelijk het met J1.2: opnemen verandert de kaart, dat is een bijwerking. Een object is de plek waar toestand en de functies die haar veranderen bij elkaar blijven.
Beide kenmerken komen terug in het exit-ticket (doel 3).
-->

---
clicks: 1
---

# Samen: schrijf de klasse Boek

```python
class Boek:
    def __init__(self, titel):
        self.titel = ...
        self.uitgeleend = ...

    def uitlenen(self):
        ...
```

<div v-click>

```python
b = Boek("Max")
print(b.uitlenen(), b.uitlenen())
```

Wat staat er op het scherm? Schrijf het op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:34 tot 0:39). Werkblad opdracht 1. Eerst doen de leerlingen 1a en 1b alleen, in een minuut: voorspellen wat noor.opnemen(10) en het saldo geven (True en 15) en één getal aanpassen zodat de opname mislukt (bijvoorbeeld een opname boven 25: False en 25). Dan doe ik 1c op het bord: "Een boek heeft een titel. Die komt van buiten, dus self.titel = titel. Een nieuw boek is niet uitgeleend: self.uitgeleend = False." We doen 1d in tweetallen: de methode uitlenen. Ik help met een vraag, niet met het antwoord: "Wat weet je nu al?" Als het boek al is uitgeleend: return False. Anders: uitgeleend wordt True en return True. Jij doet 1e: alleen voorspellen.
Na het voorspellen op het wisbordje klik ik: True False. De eerste keer lukt het, de tweede keer niet: het boek onthoudt zijn eigen toestand.
Wie False False schrijft, ziet niet dat uitgeleend na de eerste keer True is. Wie True True schrijft, ziet de if niet. Wie "True" schrijft, leest alleen de eerste aanroep.
Heeft minder dan 80% het goed, maak dan 1d samen af op het bord en kort het zelfstandig werken in.
Na 1e vraag ik: "Waar zie je beide kenmerken in de klasse Boek?" Een leerling wijst titel en uitgeleend aan als de gegevens en uitlenen als het gedrag, samen in één klasse.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Basisroute: opdracht 2, 3a, 3b
- Verdiepingsroute: opdracht 3c en 5
- Eerste twee minuten: geen hulp
- Vast? Eerst je buur, dan ik

Thuis basisroute: 3c en 4. Verdiepingsroute: 4 en 6. Klaar? Opdracht 7.

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:39 tot 0:47). Begin pas als controle 3 en 4 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; huiswerk is voor de basisroute 3c en 4, voor de verdiepingsroute 4 en 6) en klaar (opdracht 7).
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Bijna alles is op papier: de computer opstarten kost al twee minuten.
Basisroute: opdracht 2 (4 minuten) en 3a en 3b (4 minuten). Verdiepingsroute: 3c (3 minuten) en 5 op papier (5 minuten). Wat niet af is, wordt huiswerk.
Vaste vraag aan wie vastloopt: "Welke kaart is self? Teken hem." Vraag over de aanpak: "Hoe controleer je dat je tabel klopt?"
-->

---
class: code-compact
---

# Laat zien wat je meeneemt

```python
class Lamp:
    def __init__(self):
        self.helderheid = 5
    def helderder(self):
        self.helderheid = self.helderheid + 1
a = Lamp(); b = Lamp()
a.helderder()
```

1. Hoe helder zijn lamp `a` en lamp `b` nu?
2. Schrijf de methode `dimmen`: de helderheid gaat 1 omlaag, nooit onder 0.
3. Noem twee kenmerken van objectgeoriënteerd programmeren.
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:47 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. 6 en 5 (doel 1). 2. def dimmen(self): if self.helderheid > 0: self.helderheid = self.helderheid - 1 (doel 2). 3. Gegevens en gedrag zitten samen in één object; je gebruikt het object via zijn methoden en het beheert zijn eigen gegevens (doel 3).
Na de les sorteer ik de briefjes op vraag 2 en noteer ik per antwoord het percentage: wie self vergeet of de controle weglaat, krijgt zijn briefje terug met de vraag welke kaart self is. Ik beloof niets over J1.6: die les gaat over een ander idee.
-->

---
layout: end
---

# Eén klasse, meer soorten

Volgende les: overerving, klassen die van elkaar afstammen

<!--
AFSLUITING (0:49, terwijl de briefjes worden ingeleverd). Vooruitblik op J1.6. Vandaag één klasse Rekening. Wat als er twee soorten rekeningen zijn die veel delen en op één punt verschillen? Dat is het onderwerp van de volgende les.
-->
