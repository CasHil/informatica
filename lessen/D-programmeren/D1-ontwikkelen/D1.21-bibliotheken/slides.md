---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.21 Bibliotheken: code van anderen gebruiken"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Bibliotheken: code van anderen gebruiken

Moet je echt alles zelf schrijven?

<!--
VOORAF. Les D1.21. Vorige les: leesbare code (D1.20). Hierna begint het practicum (D1.22 tot en met D1.25).
Klaarleggen: wisbordjes en stiften, werkblad D1.21 (één per leerling, met de kaart van random en math), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
Deel het werkblad bij slide 3 uit. Laat de klas het pas bij slide 13 omdraaien.
-->

---

# Welke functies gebruik je, maar schreef je nooit zelf?

Schrijf er twee op je wisbordje.

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.1 tot en met D1.13: functies van Python zelf. Iedereen schrijft er twee, op mijn teken tegelijk omhoog.
Ik verwacht: print, input, int, len, range. Ik schrijf ze op het bord.
Wie een eigen functie noemt (gemiddelde, bereken_totaal), vraag ik: "Wie heeft die geschreven?" Wie if of for noemt: dat zijn woorden van de taal, geen functies. Een functie herken je aan de haakjes.
Vervolgvraag: "Weet iemand hoe print vanbinnen werkt?" Nee, en dat hoeft niet: je kent de naam, wat erin gaat en wat eruit komt. De functiekaart van D1.19.
Brug: "In D1.9 gebruikte je er nog een. Wie weet hem nog?" random.randint. "Die stond er niet zomaar: er moest een regel boven."
Ophaalvraag uit een eerdere unit (S.2), mondeling: "De robot kende maar drie opdrachten. Wat deed je als je 'twee keer vooruit' wilde?" De regel twee keer opschrijven. "Een computer kent alleen wat hem verteld is. Dat geldt vandaag ook voor Python."
Traceervraag uit D1.13, mondeling, met op het bord x = len(["a", "b", "c"]) en print(x + 1): "Wat staat er op het scherm?" Vier. Wie 3 zegt, vergeet de + 1. Wie een foutmelding zegt, weet nog niet dat len een getal teruggeeft: dat heb ik straks nodig bij "eruit" op de kaart.
Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Kom ik tijd tekort, dan sla ik de vraag over de robot over.
-->

---

# Drie wensen. Welke regel code hoort erbij?

Deze twee regels kreeg je bij het raadspel cadeau.

```python
import random
geheim = random.randint(1, 100)
```

Werkblad opdracht 1. Gebruik de kaart en werk met je buur.

<!--
ONTDEKKEN (0:03 tot 0:08). Werkblad opdracht 1, in tweetallen, vier minuten. Niet op de computer.
De leerlingen krijgen een kaart met acht functies uit random en math, en drie wensen. Het enige voorbeeld zijn de twee regels uit D1.9 op deze slide. Ik leg niets uit over import of de punt.
Ik loop rond en kijk wat ze schrijven. Ik let op drie dingen: wie de naam van de bibliotheek weglaat (choice(namen)), wie bij de wortel import math vergeet (vraag d), en wie namen = random.shuffle(namen) schrijft. Die laatste verbeter ik niet: hij komt terug bij stap 3.
-->

---
clicks: 4
---

# Welke regel schreef jij?

<Wensen />

<!--
ONTDEKKEN (0:08 tot 0:11). Per wens: eerst een tweetal laten voorlezen, dan klikken.
Klik 1: random.choice(namen). Klik 2: math.sqrt(50). "Wat moest er bovenaan staan voor deze werkt?" import math. Elke bibliotheek heeft zijn eigen import.
Klik 3: random.shuffle(namen). Wie had hier namen = ervoor? Ik zeg alleen: "Daar komen we op terug."
Voor klik 4: "Wat hebben deze drie regels gemeen?" Een leerling zegt het in eigen woorden. Klik: de naam van de bibliotheek, een punt, de functie, en tussen haakjes wat erin gaat.
"Heb je een van deze functies zelf geschreven? Weet je hoe ze vanbinnen werken?" Nee. De kaart was genoeg.
-->

---
layout: statement
---

# Iemand heeft het al voor je <Marker>geschreven</Marker>

Een verzameling kant-en-klare functies heet een bibliotheek.

<!--
ONTDEKKEN (0:11). De ontdekking in één zin. Nu de namen: random en math zijn bibliotheken. Python zelf noemt ze modules; je komt beide woorden tegen. De kaart die erbij hoort, heet documentatie.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een bibliotheek importeren en een functie aanroepen
- Aflezen wat erin gaat en wat eruit komt
- Zeggen of een functie iets teruggeeft

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de drie wensen: de leerlingen hebben dan al drie functies uit een bibliotheek gebruikt.
Per doel zie je het werkwoord en hoe je het laat zien: dat zijn de criteria, en ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: volgende les begint je eigen programma. Wil je een dobbelsteen, een willekeurige vraag of een wortel, dan hoef je die niet zelf te bouwen. Programmeurs zoeken eerst of iets al bestaat.
-->

---
clicks: 5
---

# Eerst importeren, dan pas gebruiken

<Kast />

<!--
UITLEG stap 1 en VOORDOEN, hardop denken (0:12 tot 0:17). Eén nieuw idee: Python kent een bibliotheek pas na import, en je pakt een functie eruit met bibliotheek, punt, functie.
Ik loop de code regel voor regel na en zeg de waarden hardop. Haakt een leerling af, dan klik ik terug en vraag ik: "Wat ligt er nu op tafel?"
Stand 0: "Python kent print en input altijd. Ik wil een dobbelsteen gooien. Kent hij random ook?" De klas voorspelt, en let op wat Python al kent en wat nog in de kast staat.
Klik 1: NameError. Een leerling verklaart waarom regel 3 faalt. In Python 3.12 en nieuwer staat er een hint achter: Did you forget to import 'random'? Lees foutmeldingen altijd tot het eind.
Klik 2: "import random betekent: pak de bibliotheek random uit de kast. Die regel staat helemaal bovenaan, nog boven de constanten." Dat is de regel die ik vorige les beloofde.
Klik 3: "Ik lees van links naar rechts. random: ga naar de bibliotheek. De punt: daarin. randint: deze functie." De punt kennen ze van scores.append(12) uit D1.13: eerst waar je moet zijn, dan wat je daar wilt.
Klik 4: "De functie geeft een getal terug, net als een eigen functie met return. Ik vang het op in worp."
Klik 5: "Deze keer 4. Voer ik het opnieuw uit, dan kan het iets anders zijn."
De standaardbibliotheek krijg je bij Python. Er bestaan ook bibliotheken die je eerst moet installeren; die hebben we in het practicum niet nodig.
CONTROLE 1 (wisbordje): "Heb je voor len() een import nodig, ja of nee?" Goed: nee, len() kent Python altijd; random en math zijn bibliotheken die je eerst importeert.
-->

---
clicks: 1
---

# Bovenaan staat import&nbsp;math. Welke regel werkt?

<Keuze :opties="['<code>sqrt(16)</code>', '<code>math.sqrt(16)</code>', '<code>math(sqrt(16))</code>', '<code>sqrt.math(16)</code>']" :goed="1" />

<!--
CONTROLE 2 (0:17 tot 0:19). Wisbordjes, tegelijk omhoog.
Goed is B: eerst de bibliotheek, dan de punt, dan de functie.
Wie A kiest, denkt dat import de functies los op tafel legt. Python kent dan alleen de naam math: NameError: name 'sqrt' is not defined.
Wie C kiest, ziet math als een functie. Wie D kiest, draait de volgorde om: je gaat eerst naar de bibliotheek en pakt daar de functie.
Minder dan 80% goed: terug naar de vorige slide, klik 3, en samen random.choice(namen) op dezelfde manier lezen.
-->

---
class: cols-2-slide
clicks: 1
---

# De documentatie is de functiekaart

<div class="cols-2">
<div>

```text
randint(a, b)
    Return random integer
    in range [a, b], including
    both end points.
```

Dit laat `help(random.randint)` zien.

</div>
<div v-click>

| | |
| --- | --- |
| **naam** | `randint` |
| **erin** | twee hele getallen |
| **eruit** | een heel getal van a tot en met b |

</div>
</div>

<!--
UITLEG stap 2 (0:19 tot 0:22). Eén nieuw idee: documentatie lees je als een functiekaart. Je zoekt drie dingen: de naam, wat erin gaat, wat eruit komt.
Links staat wat Python zelf over randint zegt. Het is Engels, zoals bijna alle documentatie. Ik lees het voor en vertaal met de klas.
Voor de klik: "Wat gaat erin? Wat komt eruit?" Dan klikken.
"Including both end points": beide grenzen doen mee. Dat staat er niet voor niets: bij range doet de laatste niet mee.
De kaart op het werkblad is dezelfde documentatie, vertaald en ingekort. De echte staat op docs.python.org.
-->

---
clicks: 1
---

# Wat kan random.randint(1, 6) geven?

<Keuze :opties="['0 tot en met 5', '1 tot en met 5', '0 tot en met 6', '1 tot en met 6']" :goed="3" />

<!--
CONTROLE 3 (0:22 tot 0:24). Wisbordjes, tegelijk omhoog.
Goed is D: de documentatie zegt dat beide grenzen meedoen.
Wie B kiest, denkt aan range(1, 6): daar doet de 6 niet mee. Twee functies, twee afspraken. Daarom lees je de documentatie en gok je niet.
Wie A of C kiest, denkt dat tellen altijd bij 0 begint.
Minder dan 80% goed: terug naar de vorige slide, de zin "including both end points" samen lezen, en op het bord: randint(0, 2) geeft 0, 1 of 2.
Wie vooruitloopt: "En random.randint(6, 1)?" Een ValueError: het eerste getal mag niet groter zijn dan het tweede.
-->

---
clicks: 4
---

<script setup>
const codeS = `import random

namen = ["Sam", "Noor", "Daan"]
random.shuffle(namen)
print(namen)`
const stappenS = [
  { regel: 1, zeg: 'Pak de bibliotheek random uit de kast.' },
  { regel: 3, vars: { namen: '["Sam", "Noor", "Daan"]' }, zeg: 'Een vakje namen met een lijst van drie namen.' },
  { regel: 4, vars: { namen: '["Daan", "Sam", "Noor"]' }, zeg: 'Geen = op deze regel. Toch verandert het vakje: shuffle schudt de lijst zelf.' },
  { regel: 5, uit: "['Daan', 'Sam', 'Noor']", zeg: 'De lijst staat in een nieuwe volgorde. Deze keer zo.' },
]
</script>

# Soms geeft een functie niets terug

<CodeSpoor :code="codeS" :stappen="stappenS" />

<!--
UITLEG stap 3 en VOORDOEN (0:24 tot 0:27). Eén nieuw idee: niet elke functie geeft iets terug. Sommige veranderen iets. De documentatie zegt welke van de twee.
Eerst de kaart op het werkblad: bij shuffle staat onder "eruit": niets. De echte documentatie zegt: "Shuffle list x in place, and return None." In place: op de plek zelf.
Klik 1 en 2: de import en de lijst.
Voor klik 3: "Er staat geen = op regel 4. Wat gebeurt er met het vakje namen?" Klik: het vakje verandert toch. shuffle schudt de lijst die je hem geeft.
Klik 4: de nieuwe volgorde. Bij een volgende uitvoering een andere.
Voor klik 3 voorspelt de klas wat er met het vakje namen gebeurt. Ze let op de lijst in het vakje na regel 4, en een leerling verklaart na de klik waarom het vakje toch veranderde. Ik noem de waarden in het vakje hardop.
Link met D1.13: "Waar zag je eerder een regel zonder = die toch een lijst verandert?" Bij append. "Wat zat er in het vakje na rij = rij.append(3)?" None. shuffle doet hetzelfde: de lijst zelf verandert, er komt niets terug.
Vergelijk met choice: die geeft een naam terug en laat de lijst met rust. Die uitkomst moet je dus opvangen.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
import random

namen = ["Sam", "Noor", "Daan"]
namen = random.shuffle(namen)
print(namen)
```

<Keuze :opties="['De namen, geschud', 'None', 'De namen, niet geschud', 'Een foutmelding']" :goed="1" />

<!--
CONTROLE 4 (0:27 tot 0:29). Wisbordjes, tegelijk omhoog.
Goed is B. shuffle schudt de lijst en geeft None terug. Die None gaat door de = in het vakje namen. De geschudde lijst ben je kwijt.
Wie A kiest, behandelt shuffle als choice: een functie die zijn uitkomst teruggeeft. Dat is de fout die ik bij het ontdekken al zag.
Wie C kiest, denkt dat er niets gebeurt. Wie D kiest: Python vindt dit prima, dat maakt de fout zo lastig te vinden.
Minder dan 80% goed: terug naar de vorige slide, en op het bord twee kolommen: geeft iets terug (randint, choice, sqrt) en verandert iets (shuffle).
-->

---
clicks: 1
---

# Samen: van wens naar regel code

Werkblad opdracht 2. Zoek op de kaart en lees wat erin gaat en wat eruit komt.

<p v-click>Schrijf op je wisbordje de regel die een willekeurige naam uit <code>namen</code> in <code>winnaar</code> zet.</p>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:29 tot 0:34). Werkblad opdracht 2, met de kaart ernaast.
2a doe ik voor op het bord (ik doe): een dobbelsteen. "Ik zoek op de kaart: een willekeurig heel getal. randint. Erin: de laagste en de hoogste. Eruit: een getal, dus ik vang het op."
2b in tweetallen (wij doen): wat kan eruit komen? Ik bespreek math.sqrt(144): 12.0, een kommagetal.
2c alleen (jij doet). Dan klikken: de regel op het wisbordje.
Goed: winnaar = random.choice(namen).
Wie choice(namen) schrijft, vergeet de bibliotheek. Wie random.choice(namen) zonder winnaar = schrijft, gooit de uitkomst weg. Wie random.randint(namen) schrijft, heeft de kaart niet gelezen: randint wil twee getallen.
Minder dan 80% goed: 2c samen op het bord, en opdracht 3a doe ik voor op het grote scherm.
-->

---

# Nu jij: laat het toeval meedoen

- Havo: opdracht 3, 4a en 4b
- Vwo: opdracht 3, dan 6a tot en met 6c
- Eerste twee minuten alleen, zonder hulp
- Vast? Lees een hint, vraag je buur

Thuis havo: 4c, 4d en 5. Thuis vwo: 5 en 6d tot en met 6f. Klaar? Opdracht 7.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Ik begin pas als controle 5 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint, dan je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 7).
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 3a. Ik vraag "Wat is je volgende stap?" of "Hoe controleer je dat?".
Opdracht 3 is op de computer: een loting bouwen met choice, randint en shuffle. Opdracht 4 (havo): vier kapotte programma's repareren, eerst de foutmelding lezen. Opdracht 6 (vwo): datetime, een tweede manier van importeren en een valkuil.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Ik kijk bij iedereen naar de naam van het bestand: wie zijn bestand random.py noemt, krijgt een rare fout.
De hints staan op het werkblad. Helpt een hint en je buur niet, dan kom ik.
Thuis: havo maakt 4c, 4d en 5, vwo 5 en 6d tot 6f.
-->

---

# Laat zien wat je meeneemt

De documentatie zegt: `math.floor(x)` geeft x naar beneden afgerond.

1. Schrijf twee regels: `getal` wordt willekeurig 1 tot en met 10
2. Wat geeft `math.floor(7.9)`?
3. `kaarten = random.shuffle(kaarten)`. Wat zit er in `kaarten`?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Vraag 1 hoort bij doel 1 (import random en getal = random.randint(1, 10)), vraag 2 bij doel 2 (7), vraag 3 bij doel 3 (None: shuffle geeft niets terug).
Na de les noteer ik per antwoord het percentage. Is vraag 3 onder de 80% goed, dan laat ik aan het begin van de volgende les kaarten = random.shuffle(kaarten) zien en vraag ik wat er in kaarten zit.
Na de les sorteer ik op vraag 1. Wie de import vergeet of de naam van de bibliotheek weglaat, krijgt het briefje terug met de foutmelding erbij geschreven die Python zou geven.
-->

---
layout: end
---

# Wat ga jij bouwen?

Hierna: je eigen programma

<!--
AFSLUITING (0:50, terwijl ik de briefjes ophaal). Vooruitblik op het practicum (D1.22 tot en met D1.25). Je kunt nu een probleem opdelen, leesbare code schrijven en bibliotheken gebruiken. Denk alvast na over een programma dat je zelf wilt maken.
-->
