---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B1.8 Klopt een algoritme altijd?"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B1 Algoritmen.
layout: cover
---

# Klopt een algoritme altijd?

Correctheid: zeker weten dat het goed gaat

<!--
Les B1.8. Vorige les: efficiëntie, stappen tellen (B1.7). Volgende les: de kortste route (B1.9).
Klaarleggen: wisbordjes en stiften, werkblad B1.8 (één per leerling), exit-tickets.
Slide 4 is interactief: typ de lijsten in die de klas noemt, in het venster dat de klas ziet.
-->

---
clicks: 1
---

# Gratis bezorging vanaf 25 euro. Welk paar test de rand?

<Keuze :opties="['10 en 50', '24 en 25', '25 en 26', '0 en 100']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D2.3: een randgeval is een paar, aan elke kant van de grens één.
Iedereen schrijft een letter op en houdt het bordje op mijn teken tegelijk omhoog. Pas daarna klik ik.
Wie C kiest, blijft aan één kant (beide gratis). Wie A of D kiest, noemt twee gewone waarden of twee uitersten.
Vervolgvraag mondeling: "Waarom test je niet gewoon alle bedragen?" Dat is straks de vraag van de les.
Tweede vraag mondeling, een traceervraag uit D1.14. Schrijf op het bord: plek = 0, for ander in [3, 1, 3]: if ander < 3: plek = plek + 1. "Welke waarde heeft plek hierna?" (één). Wie drie zegt, leest de if niet. Wie twee zegt, telt de gelijke 3 mee. Dezelfde regels komen op slide 7 terug.
Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
-->

---
layout: statement
build: lines
clicks: 1
---

# Ik heb een sorteerprogramma gebouwd. Maak het kapot.

Jij kiest de lijst. Het programma sorteert hem.

<!--
ONTDEKKEN (0:03 tot 0:04). Ik zeg niets over hoe het programma werkt. Het is een zwarte doos.
"Ik beloof dat dit elke lijst met hele getallen van klein naar groot sorteert. Jullie mogen lijsten bedenken. Wie ontmaskert het?"
Regel: jullie zeggen eerst wat eruit moet komen, dan voer ik uit.
-->

---

# Bij welke lijst gaat het fout?

Noem een lijst. Zeg ook wat eruit moet komen.

<ZwarteDoos />

<!--
ONTDEKKEN (0:04 tot 0:08). Bedien deze slide in het venster dat de klas ziet. Ik typ de lijst die de klas roept.
Bij elke test vraag ik: "Wat verwacht je?" Dan pas op Enter. Ik zet bij elke lijst die klopt een streepje op het bord.
De klas let op welke lijsten wel en niet slagen. Bijna iedereen kiest lijsten met allemaal verschillende getallen. Die slagen allemaal. Laat de klas vijf of zes lijsten proberen.
Stokt het na zes slagende lijsten: "Welk soort lijst hebben we nog niet geprobeerd?" Niet meer verklappen.
Zodra iemand een dubbel getal noemt (zoals 3 1 3 of 4 4 7), laat ik het programma falen. Vraag: "Waarom zaten jullie er eerst niet op?"
Een leerling verklaart wat de lijsten die slaagden gemeen hadden. Nog niet uitleggen wat er mis is: dat doen we na de doelen.
-->

---
clicks: 3
---

# Kun je alle lijsten testen?

Hoeveel lijsten van 5 getallen zijn er? Gok.

<AlleLijsten />

<!--
ONTDEKKEN (0:08 tot 0:09). Eerst voorspellen: "Hoeveel verschillende lijsten zijn er van 5 getallen, elk van 1 tot 10?" Ik laat ze gokken. De klas let op hoeveel nullen er per klik bij komen.
Klik 1: 100 000. Met één test per seconde ben jij 28 uur bezig. Een computer met een miljoen tests per seconde: een tiende seconde.
Klik 2: 10 getallen: 10 miljard lijsten. Computer: bijna 3 uur. Klik 3: 20 getallen: een 1 met 20 nullen. Computer: 3 miljoen jaar.
"Eén getal erbij is tien keer zoveel lijsten." Conclusie: alle lijsten testen kan niet. Maar je moet toch zeker weten dat het klopt?
Een leerling verklaart waarom één getal erbij tien keer zoveel lijsten geeft.
Ik vraag: hoe dan? Ik laat het twee seconden stil zijn. Dat is het doel van deze les.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Lijsten vinden waarbij het fout gaat, voorwaarden vooraf noemen
- Uitleggen wat geslaagde tests niet bewijzen
- Zeggen wat na ronde k vooraan staat

</Stagger>

<!--
DOELEN (0:09 tot 0:10). Na het spel, want de leerlingen hebben net zelf gemerkt dat testen niet genoeg is.
Waarom dit ertoe doet: een algoritme dat in een pinautomaat, een vliegtuig of een medische app draait, moet voor elke invoer kloppen. Je kunt niet alles testen.
Doel 1 controleer ik bij controle 2, 5 en 6, doel 2 bij controle 1, doel 3 bij controle 3 en 4 en in het exit-ticket.
-->

---
clicks: 11
---

# Waarom ging [3, 1, 3] mis?

<script setup>
const code = `lijst = [3, 1, 3]
uitkomst = [0] * len(lijst)
for getal in lijst:
    plek = 0
    for ander in lijst:
        if ander < getal:
            plek = plek + 1
    uitkomst[plek] = getal
print(uitkomst)`
const stappen = [
  { regel: 1, rijen: { lijst: [3, 1, 3] }, zeg: 'Het tegenvoorbeeld heeft twee keer de 3.' },
  { regel: 2, rijen: { uitkomst: [0, 0, 0] }, zeg: 'Drie plekken, vol nullen. [0] * 3 maakt [0, 0, 0].' },
  { regel: 4, vars: { getal: 3, plek: 0 }, zeg: 'Eerste getal: 3. Hoeveel getallen zijn kleiner?' },
  { regel: 7, vars: { plek: 1 }, zeg: 'Alleen de 1. Dus de 3 hoort op plek 1.' },
  { regel: 8, rijen: { uitkomst: [0, 3, 0] }, wijs: { uitkomst: 1 }, zeg: 'De 3 gaat naar plek 1.' },
  { regel: 4, vars: { getal: 1, plek: 0 }, zeg: 'Tweede getal: 1. Niemand is kleiner.' },
  { regel: 8, rijen: { uitkomst: [1, 3, 0] }, wijs: { uitkomst: 0 }, zeg: 'De 1 gaat naar plek 0.' },
  { regel: 4, vars: { getal: 3, plek: 0 }, zeg: 'Derde getal: weer een 3.' },
  { regel: 7, vars: { plek: 1 }, zeg: 'Weer is alleen de 1 kleiner. Weer plek 1.' },
  { regel: 8, rijen: { uitkomst: [1, 3, 0] }, wijs: { uitkomst: 1 }, zeg: 'Plek 1 is bezet: de tweede 3 overschrijft de eerste. Plek 2 blijft leeg.' },
  { regel: 9, uit: '[1, 3, 0]', zeg: 'Er ontbreekt een 3 en er staat een 0 bij.' },
]
</script>

<LijstSpoor :code="code" :stappen="stappen" :vak="62" />

<!--
VOORDOEN, hardop denken (0:10 tot 0:13). Ik loop de code regel voor regel na en noem de waarden van getal, plek en uitkomst hardop. Haakt een leerling af, dan klik ik een stap terug.
Eerst de uitleg van het programma in één zin: elk getal gaat naar de plek "hoeveel getallen zijn kleiner dan ik".
Nieuw: [0] * len(lijst) maakt een lijst met evenveel nullen (zeg het één keer). Verder is alles bekend.
Ik denk hardop, in drie vragen die ik elke keer stel: "Waar gaat dit getal heen?" "Is die plek al bezet?" "Wat gebeurt er dan?"
Klik 1: "Het tegenvoorbeeld heeft twee keer de 3." Klik 2: "Eerst drie nullen." Klik 11: "Een 3 is weg en er staat een 0 bij."
Klik 3 en 4: "Eerste getal 3. Hoeveel zijn kleiner? Alleen de 1. Plek 1." Klik 5: de 3 gaat naar plek 1. Klik 6 en 7: de 1 gaat naar plek 0.
Klik 8 tot 10: "Weer een 3. Weer plek 1. Maar die plek is al bezet. De tweede 3 komt eroverheen." Klik 11: de uitvoer.
Ik zeg erbij: bij verschillende getallen heeft elk getal een eigen aantal kleinere getallen, dus een eigen plek. Daarom leek het zo lang te kloppen.
Dat is ook de les: een tegenvoorbeeld kun je naspelen, zoals in D2.2.
Verbinding: de uitvoer [1, 3, 0] die de klas net op slide 4 zag, komt nu uit de regels van het programma.
-->

---
clicks: 1
---

# Het programma slaagt voor 1000 lijsten. Wat weet je?

<Keuze :opties="['Het klopt voor elke lijst', 'Er zit geen fout meer in', 'Het klopt voor deze 1000 lijsten', 'Het is bewezen']" :goed="2" />

<!--
CONTROLE 1 en 1b (0:13 tot 0:14), doel 2. Wisbordjes, tegelijk omhoog.
Goed is C: je weet alleen iets over de lijsten die je hebt getest.
Wie A of D kiest, denkt dat veel tests samen een bewijs vormen. Terug naar slide 5: bij 20 getallen test je maar een heel klein deel.
Wie B kiest, denkt dat geslaagde tests alle fouten opruimen. Jullie eerste zes lijsten slaagden ook en toch zat er een fout in.
Vraag er mondeling achteraan: "En als één lijst faalt?" Dan weet je zeker dat het fout is. Dat heet een tegenvoorbeeld.
CONTROLE 1b (wisbordje): "grootste_getal([4, 9, 2]) geeft 9, en dat klopt. Is [4, 9, 2] een tegenvoorbeeld? Ja of nee." Goed: nee, een tegenvoorbeeld is een invoer waarbij het fout gaat.
Heeft minder dan 80% het goed, laat dan slide 4 nog eens zien, met de lijsten zonder dubbele getallen.
-->

---
clicks: 6
---

# Zes soorten lijsten test je altijd

Dit is `plaats_sorteer`, het programma van daarnet. Wat geeft het terug?

<Voorspel :rijen="[
  { code: '[]', uit: '[]', bij: 'leeg' },
  { code: '[7]', uit: '[7]', bij: 'één getal' },
  { code: '[1, 2, 3]', uit: '[1, 2, 3]', bij: 'al gesorteerd' },
  { code: '[3, 2, 1]', uit: '[1, 2, 3]', bij: 'omgekeerd' },
  { code: '[4, 4, 7]', uit: '[4, 0, 7]', bij: 'dubbele getallen' },
  { code: '[5, 5, 5]', uit: '[5, 0, 0]', bij: 'allemaal gelijk' },
]" :breed="190" />

<style>
:deep(.vs) { gap: 6px; margin-top: 8px; }
:deep(.vs-rij) { grid-template-columns: 190px 36px 210px 1fr !important; }
:deep(.vs-uit) { height: 44px; }
:deep(.vs-code) { font-size: 28px !important; }
</style>

<!--
UITLEG stap 2 (0:14 tot 0:16). Eén nieuw idee: lijsten hebben vaste randsoorten, zoals getallen in D2.3 een grens hadden. `plaats_sorteer` is de naam van het programma uit de zwarte doos (de code van slide 7, nu als functie).
Per rij zegt of schrijft de klas de uitvoer, dan klik ik. Vraag: "Welke soort ving de fout?" Dubbele getallen, en allemaal gelijk.
"Waren jullie eerste zes lijsten ook al van deze soorten?" Nee: allemaal door elkaar en verschillend.
De lege lijst: wat is de uitkomst volgens de eis? Een lege lijst is al gesorteerd. Ik zeg dat met zoveel woorden: het is een keuze van de eis.
Ik laat buiten beschouwing: tekst in de lijst, negatieve getallen of lijsten van miljoenen getallen.
-->

---
clicks: 1
class: code-compact
---

# Bij welke lijst gaat deze functie fout?

De functie moet het grootste getal geven.

```python
def grootste_getal(lijst):
    grootste = 0
    for getal in lijst:
        if getal > grootste:
            grootste = getal
    return grootste
```

<Keuze :opties="['[3, 8, 5]', '[-4, -2, -9]', '[1, 2, 3]', '[0, 0, 0]']" :goed="1" />

<!--
CONTROLE 2 en 2b (0:16 tot 0:18), doel 1. Wisbordjes, tegelijk omhoog. Eis: geef het grootste getal van een lijst.
Goed is B: bij alleen negatieve getallen blijft grootste op 0 staan. De functie geeft 0, de eis wil -2.
Vraag na de klik: "Had een van de zes soorten deze fout gevonden?" Met positieve getallen niet. "De zes zijn het minimum. Kijk daarna in de code waar het mis kan gaan: hier de startwaarde 0."
Wie A of C kiest, kiest een gewone lijst. Wie D kiest, ziet dat 0 de startwaarde is, maar bij [0, 0, 0] is 0 ook het goede antwoord: de fout blijft dan onzichtbaar.
Hier bedenk ik de lijst vanuit de code (waar kan het misgaan?). Het verwachte antwoord haal ik nog steeds uit de eis, niet uit de code.
CONTROLE 2b (wisbordje): "Is een lijst van 1000 verschillende getallen een randlijst? Ja of nee." Goed: nee, een randlijst is een van de zes soorten, geen grote lijst.
Heeft minder dan 80% het goed, speel dan de startwaarde samen na met [-4, -2, -9].
-->

---
clicks: 9
---

# Wat blijft na elke ronde waar?

<RondeSpoor />

<!--
UITLEG stap 3 (0:18 tot 0:22). Eén nieuw idee: een zin die na elke ronde waar blijft. Vóór klik 1 zeg ik: "Dit is selection sort uit B1.4."
Voor elke wissel laat ik de klas voorspellen: "Welke getallen staan er na ronde 2 vooraan?" Ik laat ze het hardop zeggen en klik dan. De klas let op welke getallen vooraan staan; een leerling verklaart wat er na elke ronde waar is.
Twee klikken per ronde: eerst de kleinste van de rest (geel), dan de wissel. Vooraan wordt donkerblauw.
Na klik 2: "Wat is er nu waar?" Een leerling zegt het. Na klik 4 en 6 weer. Richting klik 8: "Wat verandert er in de zin?" Het getal.
Klik 4: de 2 staat al op plek 1, dus er is niets te wisselen. De zin blijft toch waar.
Klik 9: er is geen ronde 5, want het laatste getal is vanzelf het grootste. Dan de naam: invariant.
-->

---
clicks: 3
---

# Waarom blijft de zin waar?

**Na ronde k staan de k kleinste vooraan, op volgorde.**

<Stagger :at="1">

- Aan het begin klopt het: niets vooraan.
- Elke ronde komt de volgende kleinste erbij.
- Het laatste getal is dan het grootste.

</Stagger>

<!--
VOORDOEN, hardop denken (0:22 tot 0:24). Ik redeneer in drie stappen, elke keer met dezelfde vraag: "Klopt de zin nog?"
Klik 1: "Vóór ronde 1 staat er niets vooraan. Nul kleinste vooraan: dat klopt, want niets is niets."
Klik 2: "Stel dat de zin klopt na ronde k. In ronde k + 1 zoek ik de kleinste van de rest. Alles vooraan is kleiner of gelijk aan alles in de rest, dus de kleinste van de rest is de volgende in de rij. Ik zet hem erachter. Nu staan er k + 1 kleinste vooraan."
Klik 3: "Na ronde n - 1 staan n - 1 kleinste vooraan, op volgorde. Het ene getal dat overblijft, is dan het grootste en staat achteraan. Gesorteerd. En het stopt, want er zijn maar n - 1 rondes."
Dit geldt voor elke lijst, ook voor lijsten met dubbele getallen en voor de lege lijst. Het is geen test maar een redenering.
-->

---
clicks: 1
---

# Wat staat na ronde 3 vooraan?

Selection sort op `9 4 7 1 6 3`.

<Keuze :opties="['9 4 7', '1 4 7', '1 3 7', '1 3 4']" :goed="3" />

<!--
CONTROLE 3 (0:24 tot 0:25), doel 3. Wisbordjes, tegelijk omhoog.
Goed is D: de drie kleinste zijn 1, 3 en 4, op volgorde. (Na ronde 3 staat de rij als 1 3 4 9 6 7.)
Wie A kiest, neemt de eerste drie getallen van de beginrij en gebruikt de zin nog niet. Wie B kiest, geeft de stand na ronde 1 (1 4 7).
Wie C kiest, geeft de stand na ronde 2 (1 3 7) en is dus een ronde te vroeg gestopt.
Heeft minder dan 80% het goed, ga dan op slide 11 terug naar klik 6 en vul de zin hardop in.
-->

---
clicks: 1
class: code-compact
---

# In welke ronde klopt de zin niet meer?

Foute selection sort. De zin: de k kleinste staan vooraan.

```text
begin     5 3 4 1 2
ronde 1   1 3 4 5 2
ronde 2   3 1 4 5 2
ronde 3   3 4 1 5 2
```

<Keuze :opties="['in geen enkele ronde', 'ronde 1', 'ronde 2', 'ronde 3']" :goed="2" />

<!--
CONTROLE 4 en 4b (0:25 tot 0:27), doel 3. Wisbordjes, tegelijk omhoog. De zin: na ronde k staan de k kleinste vooraan.
Goed is C: na ronde 1 staat de 1 vooraan (klopt). Na ronde 2 moeten 1 en 2 vooraan staan, maar daar staan 3 en 1.
Wie B kiest, kijkt of de rij gesorteerd is in plaats van de zin te controleren (na ronde 1 klopt de zin wel).
Wie D kiest, ziet dat het erg fout is, maar niet dat de fout al in ronde 2 ontstond.
Wie A kiest, snapt de zin nog niet: ga terug naar slide 11, klik 6.
Dit is de fout uit werkblad opdracht 4: de kleinste wordt in de hele lijst gezocht in plaats van alleen in de rest. De zin laat zien wanneer het misgaat.
CONTROLE 4b (wisbordje): "Is 'op 5 3 4 1 2 geeft deze functie 1 2 3 4 5' een invariant? Ja of nee." Goed: nee, een invariant is een zin die na elke ronde waar blijft, geen test op één lijst.
Heeft minder dan 80% het goed, vul dan samen ronde voor ronde de zin in.
-->

---
clicks: 6
---

# Een voorwaarde vooraf, een garantie achteraf

<PreEnPost :lijst="[35, 9, 21, 42, 4, 27, 13]" :doel="27" />

<!--
UITLEG stap 4 (0:27 tot 0:30). Eén nieuw idee: een algoritme belooft alleen iets als de invoer aan een voorwaarde voldoet. Eerst voorspellen: "Binair zoeken uit B1.3 zoekt 27 in dezelfde zeven getallen. Links op volgorde, rechts door elkaar. Wat geeft elke kant terug?" De klas schrijft twee uitkomsten op, ik klik pas daarna.
Klik 0: de twee lijsten. Ik zeg: "Binair zoeken werkt alleen als de lijst gesorteerd is. Dat is een preconditie: wat vooraf waar moet zijn. Wie het programma aanroept, moet dat zorgen."
Klik 1: de voorwaarde wordt gecontroleerd. Links een vinkje, rechts een kruis: 35 staat vóór 9, dus niet gesorteerd.
Klik 2 tot en met 5: de rondes. Links vindt het programma 27 in drie rondes op plek 4. Rechts kijkt het in ronde 1 naar plek 3 (42), concludeert dat 27 links moet staan en gooit daarmee de rechterhelft weg, juist waar 27 staat (plek 5). Na vier rondes blijft er niets over en geeft het −1 terug. Ik laat de klas voor elke ronde voorspellen of het programma naar links of naar rechts gaat.
Klik 6: de postconditie: wat het programma achteraf belooft. Voor binair zoeken: de uitkomst is de plek van het doel, of −1 als het doel er niet in staat. Ik laat het controleren als test: links staat op plek 4 echt 27 (klopt), rechts geeft het programma −1 terwijl 27 er wel in staat (klopt niet). Die controle is gewoon een test, zoals in de les: de verwachte uitkomst komt uit de eis.
Wat de klas moet zien: de postconditie geldt alleen als de preconditie klopt. Rechts is de fout niet van binair zoeken maar van wie het aanroept met een lijst die niet gesorteerd is. Een kapotte voorwaarde vooraf is dus iets anders dan een tegenvoorbeeld: een tegenvoorbeeld mag alleen een invoer zijn die de voorwaarde wel haalt.
Ik zeg erbij dat een programma bij een geschonden voorwaarde soms toch het goede antwoord geeft (zoek 9 rechts: gevonden op plek 1). Dat is geluk, geen garantie. Bewijzen dat het altijd klopt (vwo) valt buiten deze les.
CONTROLE 5 en 5b, doel 1. Stel deze vraag na klik 6: de uitleg van de voorwaarde staat dan niet meer in beeld. Is het al 0:30, sla 5b dan over.
Wisbordjes, tegelijk omhoog: "Schrijf de preconditie van binair zoeken op, in een paar woorden." Goed: de lijst is gesorteerd. Wie "het doel zit in de lijst" schrijft, noemt een wens, geen voorwaarde: het programma mag ook −1 geven. Wie "de uitkomst is de plek" schrijft, noemt de postconditie. Daarna kiest een naamstokje een leerling voor de postconditie, en een tweede leerling herhaalt hem in eigen woorden. Heeft minder dan 80% het goed, laat dan klik 1 nog eens zien en vraag: "Wat moet waar zijn voordat het programma begint?" De vraag over wat er kapot gaat, staat ook in het exit-ticket.
CONTROLE 5b (wisbordje): "Is 'het programma stopt' de postconditie van binair zoeken? Ja of nee." Goed: nee, de postconditie zegt iets over de uitkomst: de plek of −1.
-->

---
clicks: 6
---

# Samen: vind de drie foute versies

<script setup>
const T = (t, s, kreeg) => ({ t, s, kreeg })
const open = [
  T('is_gesorteerd([2, 5, 9]) == True', 'open'),
  T('is_gesorteerd([9, 2, 5]) == False', 'open'),
  T('is_gesorteerd([]) == True', 'open'),
  T('is_gesorteerd([7]) == True', 'open'),
  T('is_gesorteerd([4, 4, 7]) == True', 'open'),
  T('is_gesorteerd([1, 3, 2]) == False', 'open'),
]
const ok = (...i) => open.map((t, n) => ({ ...t, s: i.includes(n) ? 'fout' : 'goed' }))
const A = 'def is_gesorteerd(lijst):\n    for i in range(len(lijst) - 2):\n        if lijst[i] > lijst[i + 1]:\n            return False\n    return True'
const C = 'def is_gesorteerd(lijst):\n    for i in range(len(lijst) - 1):\n        if lijst[i] >= lijst[i + 1]:\n            return False\n    return True'
const D = 'def is_gesorteerd(lijst):\n    vorige = lijst[0]\n    for getal in lijst:\n        if getal < vorige:\n            return False\n        vorige = getal\n    return True'
const B = 'def is_gesorteerd(lijst):\n    for i in range(len(lijst) - 1):\n        if lijst[i] > lijst[i + 1]:\n            return False\n    return True'
const resA = ok(5).map((t, n) => n === 5 ? { ...t, kreeg: 'True' } : t)
const resC = ok(4).map((t, n) => n === 4 ? { ...t, kreeg: 'False' } : t)
const resD = ok(2).map((t, n) => n === 2 ? { ...t, kreeg: 'IndexError' } : t)
const standen = [
  { code: A, tests: open, zeg: 'Versie A: welke rij van jouw tabel vangt hem?' },
  { code: A, tests: resA, zeg: 'Versie A kijkt niet naar het laatste paar.' },
  { code: C, tests: open, zeg: 'Versie C: welke rij vangt hem?' },
  { code: C, tests: resC, zeg: 'Versie C keurt gelijke buren af.' },
  { code: D, tests: open, zeg: 'Versie D: welke rij vangt hem?' },
  { code: D, tests: resD, zeg: 'Versie D kijkt naar lijst[0] van een lege lijst.' },
  { code: B, tests: ok(), zeg: 'Versie B slaagt voor alle zes rijen.' },
]
</script>

<Vangnet :standen="standen" kop="Jullie zes rijen" :maat="17" />

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:30 tot 0:34), doel 1. Werkblad opdracht 1: de eis is "geen getal is kleiner dan het getal ervoor".
Rij 1 vul ik op het bord in en de klas zegt mee (ik doe). Rij 2 en 3 in tweetallen (wij doen). Rij 4 tot en met 6 alleen (jij doet).
Dan stel ik bij elke versie dezelfde vraag, voordat ik klik: "Welke rij van jouw tabel vangt deze versie? Schrijf het rijnummer op je wisbordje en houd het omhoog." Dan klik ik.
Goed: versie A rij 6 (laatste paar verkeerd), versie C rij 5 (dubbele getallen), versie D rij 3 (leeg). Elke versie wordt door precies één rij gevangen.
Klik 6: versie B klopt voor alle zes. "Betekent dat dat B altijd klopt?" Nee: dat weten we pas met een redenering. Dat oefent vwo in opdracht 5 en 7.
Heeft een leerling bij versie C geen rij die hem vangt, dan ontbreekt de soort "dubbele getallen" in zijn tabel. Laat hem die nu toevoegen.
Heeft minder dan 80% versie A goed, schrijf dan het verschil tussen range(len(lijst) - 2) en range(len(lijst) - 1) samen op het bord uit.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2, 3a, 4a, 4b
- Vwo: opdracht 2b–2d, 3b, 5a–5c
- Eerste twee minuten: geen hulp
- Vast? Hint, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Maak 6a–6c. Thuis havo: 3b, 4c, 4d, 6, 7a–7d. Thuis vwo: 4, 5d, 6, 7.

</div>

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:45). Ik begin pas als controle 3, 4, 5 en 6 goed gingen. Alles gaat op papier; opdracht 6 voeren de leerlingen thuis op de computer uit.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6a tot en met 6c op papier).
Wie bij controle 3, 4, 5 of 6 onder de 80% zat, werkt eerst met mij aan opdracht 2a (havo) of 2b (vwo). Ik loop eerst langs de leerlingen die bij controle 3 of 4 een foute letter kozen en vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
Huiswerk havo: opdracht 3b, 4c, 4d, 6 en 7a tot en met 7d (ongeveer 30 minuten). Vwo: opdracht 4, 5d, 6 en 7 (ongeveer 45 minuten); 5e en 5f zijn extra.
-->

---

# Laat zien wat je meeneemt

1. Een functie slaagt voor 50 tests. Weet je zeker dat hij klopt?
2. Noem drie soorten lijsten die je altijd test
3. Selection sort op 8 3 6 1. Wat staat na ronde 2 vooraan?
4. Binair zoeken: wat is de preconditie? En wat als die niet klopt?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden. 1: niet zeker (doel 2): je weet alleen iets over die 50 lijsten; één tegenvoorbeeld is genoeg om te zeggen dat het fout is.
2: bijvoorbeeld leeg, één getal, dubbele getallen, al gesorteerd, omgekeerd, allemaal gelijk (doel 1). 3: 1 en 3, en de zin: na ronde 2 staan de 2 kleinste vooraan (doel 3). 4: de lijst is gesorteerd; als dat niet zo is, mag het programma een verkeerde uitkomst geven, bijvoorbeeld −1 terwijl het doel er wel in staat (doel 1).
Ik noteer per antwoord het percentage. Ik sorteer de briefjes na de les op vraag 1: wie "ja" schrijft, denkt nog dat tests bewijzen. Is bij een vraag minder dan 80% goed, dan begin ik B1.9 met één wisbordvraag van dat soort.
-->

---
layout: end
---

# Kiest een routeplanner altijd de kortste weg?

Volgende les: de kortste route

<!--
AFSLUITING (0:49). Vooruitblik op B1.9: een routeplanner die bij elke kruising de kortste weg neemt. Klopt dat altijd? Zoek een tegenvoorbeeld op een kaart.
-->
