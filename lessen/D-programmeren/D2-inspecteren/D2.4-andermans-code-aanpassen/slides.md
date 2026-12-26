---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D2.4 De code van iemand anders aanpassen"
info: Informatica havo/vwo, domein D Programmeren, subdomein D2 Inspecteren en aanpassen.
layout: cover
---

# De code van iemand anders aanpassen

Twee nieuwe regels. Waar zet je ze?

<!--
VOORAF. Les D2.4. Vorige les: testen (D2.3). Volgende les: opknappen zonder het gedrag te veranderen (D2.5).
Klaarleggen: wisbordjes en stiften, werkblad D2.4 (één per leerling), briefjes voor het exit-ticket.
Het bestand zwembad.py staat klaar op de plek waar de leerlingen bestanden ophalen. Bij binnenkomst: computer aan, zwembad.py openen, scherm omlaag.
Zonder computers kan de les op papier: opdracht 2 heeft een route zonder computer.
-->

---
clicks: 1
---

# Je uitbreiding werkt. Welke tests doe je nu?

<Keuze :opties="['Alleen de nieuwe test', 'Alle tests, ook de oude', 'Geen, hij werkt al', 'Alleen de randgevallen']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit het practicum (D1.24).
Iedereen schrijft een letter en houdt hem op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is B: een uitbreiding die zelf goed werkt, kan iets anders stukmaken. Dat zagen jullie in D1.24.
Wie A kiest, is dat vergeten. Wie C kiest, gelooft een programma dat bij één voorbeeld werkt. Wie D kiest, haalt soorten testgevallen en momenten door elkaar.
Vervolgvraag mondeling: "Wie voerde die tests in het practicum uit?" Jijzelf, met de hand. "En sinds vorige les?" De computer, met assert.
Brug: "In het practicum was het jouw programma. Je wist waar alles stond. Vandaag krijg je het programma van iemand anders."
Tweede vraag mondeling, uit D1.17, als traceervraag: op het bord een lijst `groep` met twee personen (Sam 30, Lot 8), `som = 0`, een lus over `groep` en `som = som + persoon["leeftijd"]`. "Wat is som na de lus?" Goed: 38. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 30 of 8 zegt, ziet maar één persoon. Dan loop ik de lus eerst met de klas na.
-->

---

# Kinderen onder de 4 zijn gratis. Waar zet je dat?

```python
def prijs(leeftijd, heeft_pas):
    bedrag = 6
    # plek A
    if leeftijd < 12:
        bedrag = 4
    # plek B
    if heeft_pas:
        bedrag = bedrag - 1
    # plek C
    return bedrag
```

Nieuw: `if leeftijd < 4:` en `bedrag = 0`. Kies A, B of C.

<style>
.slidev-layout pre.shiki { font-size: 18px !important; }
.slidev-layout pre.shiki .line:nth-child(3) span,
.slidev-layout pre.shiki .line:nth-child(6) span,
.slidev-layout pre.shiki .line:nth-child(9) span { color: var(--c-forest) !important; font-weight: 700; }
</style>

<!--
ONTDEKKEN (0:03 tot 0:05). Sam heeft de kassa van zwembad De Plons geprogrammeerd. Dit is zijn functie prijs: 6 euro, kinderen onder de 12 betalen 4, met een pas gaat er 1 euro af.
De wens van het zwembad: kinderen onder de 4 zijn gratis. De twee nieuwe regels heb ik al. Alleen de plek ontbreekt.
Dertig seconden, één letter op het wisbordje: A, B of C. Tegelijk omhoog. Ik turf op het bord en zeg niet wat goed is. Veel leerlingen kiezen A.
Werkblad, opdracht Ontdekken a.
-->

---
clicks: 3
---

<script setup>
const testsO = ['prijs(30, False) == 6', 'prijs(8, False) == 4', 'prijs(8, True) == 3', 'prijs(3, False) == 0', 'prijs(3, True) == 0']
const uitslag = (s, kreeg) => testsO.map((t, i) => ({ t, s: s[i], kreeg: kreeg[i] }))
const standenO = [
  {
    code: `def prijs(leeftijd, heeft_pas):
    bedrag = 6
    # plek A
    if leeftijd < 12:
        bedrag = 4
    # plek B
    if heeft_pas:
        bedrag = bedrag - 1
    # plek C
    return bedrag`,
    tests: uitslag(['open', 'open', 'open', 'open', 'open'], []),
    zeg: 'Vijf tests. De eerste drie had Sam al. De laatste twee zijn nieuw: ze komen uit de wens.',
  },
  {
    code: `def prijs(leeftijd, heeft_pas):
    bedrag = 6
    «if leeftijd < 4:»
    «    bedrag = 0»
    if leeftijd < 12:
        bedrag = 4
    if heeft_pas:
        bedrag = bedrag - 1
    return bedrag`,
    tests: uitslag(['goed', 'goed', 'goed', 'fout', 'fout'], [, , , '4', '3']),
    zeg: 'Plek A: de oude tests kloppen, de nieuwe niet. Een kind van 3 betaalt gewoon 4 euro.',
  },
  {
    code: `def prijs(leeftijd, heeft_pas):
    bedrag = 6
    if leeftijd < 12:
        bedrag = 4
    «if leeftijd < 4:»
    «    bedrag = 0»
    if heeft_pas:
        bedrag = bedrag - 1
    return bedrag`,
    tests: uitslag(['goed', 'goed', 'goed', 'goed', 'fout'], [, , , , '-1']),
    zeg: 'Plek B: een kind van 3 is gratis. Maar met een pas krijgt het een euro toe.',
  },
  {
    code: `def prijs(leeftijd, heeft_pas):
    bedrag = 6
    if leeftijd < 12:
        bedrag = 4
    if heeft_pas:
        bedrag = bedrag - 1
    «if leeftijd < 4:»
    «    bedrag = 0»
    return bedrag`,
    tests: uitslag(['goed', 'goed', 'goed', 'goed', 'goed'], []),
    zeg: 'Plek C: alle vijf goed. De regel voor gratis komt als laatste en wint.',
  },
]
</script>

# Dezelfde regels, drie plekken. Welke tests gaan mis?

<Vangnet :standen="standenO" :nummers="false" />

<!--
ONTDEKKEN (0:05 tot 0:09). Vijf tests: drie die Sam al had, twee nieuwe voor de wens. Werkblad, opdracht Ontdekken b: de leerlingen vullen per plek in wat er gebeurt.
Vóór elke klik: "Welke tests gaan mis op deze plek?" Eerst voorspellen, dan klikken. De klas let op de lijst met tests: welke worden rood, en welk getal komt er dan uit?
Klik 1, plek A: de nieuwe tests kloppen niet. "Hoe kan dat? De regel staat er toch?" Laat een leerling hardop sporen: bedrag wordt 0, en de regel erna maakt er weer 4 van.
Klik 2, plek B: vier tests kloppen. Een kind van 3 met een pas betaalt min 1 euro: het zwembad betaalt de peuter. Laat dat even hangen. "Als ik alleen de test zonder pas had gedaan?" Dan had ik gedacht dat het af was.
Klik 3, plek C: alle vijf goed.
Voor ik doorga zegt een leerling in eigen woorden waarom C werkt, en wat je moest weten om dat te zien: wat de regels ervoor en erna met bedrag doen.
Wie C koos omdat het "onderaan hoort": "Is onderaan altijd goed?" Dat komt terug op slide 13.
-->

---
layout: statement
---

# Eerst begrijpen, dan pas <Marker>veranderen</Marker>

<!--
ONTDEKKEN (0:09 tot 0:10). De ontdekking in één zin. Dezelfde twee regels doen op een andere plek iets anders. De plek kun je niet kiezen zonder te weten wat de regels eromheen doen.
En je zag het aan de tests: zonder tests had plek B er goed uitgezien.
Dit was een functie van zes regels. Het echte programma van Sam is 46 regels. Hoe pak je dat aan?
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Van elke functie de functiekaart invullen
- De plek voor een wens aanwijzen
- Iets veranderen, met tests vooraf en achteraf

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na de puzzel: de leerlingen hebben dan zelf gezien dat de plek ertoe doet.
Waarom dit ertoe doet: bijna niemand begint met een leeg bestand. Je krijgt code van een klasgenoot, van internet, of van jezelf van een half jaar geleden. Wie verandert zonder te begrijpen, maakt iets stuk wat hij niet ziet.
In het practicum deed je een uitbreiding in vier stappen: kopie, eis en test, bouwen, alle tests. Die blijven. Bij andermans code komen er twee stappen vóór: verkennen en de plek zoeken.
-->

---
clicks: 5
---

<script setup>
const kaarten = [
  { naam: 'hoofdprogramma', erin: '', eruit: '', roept: 'bon' },
  { naam: 'bon(groep)', erin: 'een lijst met personen', eruit: 'niets: hij print de bon', roept: 'prijs, totaal' },
  { naam: 'totaal(groep)', erin: 'een lijst met personen', eruit: 'een getal: de som', roept: 'prijs' },
  { naam: 'prijs(leeftijd, heeft_pas)', erin: 'een getal, True of False', eruit: 'een getal: het bedrag', roept: 'niemand' },
]
const uitvoer = { kop: 'Uitvoer', regels: ['Alle tests geslaagd', 'Zwembad De Plons', 'Noor volwassene 5', 'Daan kind 4', 'Yara kind 0', 'Totaal: 9'] }
const stappenV = [
  { toon: 0, paneel: uitvoer, zeg: 'Eerst uitvoeren. Een bon met drie namen en een totaal. En er zitten tests in: ze kloppen.' },
  { toon: 1, licht: 0, paneel: uitvoer, zeg: 'Dan kijken. Regel 29 draait als eerste, daarna de tests. Het hoofdprogramma, regel 46, roept bon aan.' },
  { toon: 2, licht: 1, paneel: uitvoer, zeg: 'bon: erin gaat een lijst met personen. Eruit komt niets, hij print. Hij roept prijs en totaal aan.' },
  { toon: 3, licht: 2, paneel: uitvoer, zeg: 'totaal: erin dezelfde lijst, eruit één getal. Hij roept prijs aan, voor elke persoon één keer.' },
  { toon: 4, licht: 3, paneel: uitvoer, zeg: 'prijs: erin een leeftijd en of iemand een pas heeft, eruit een bedrag. Hij roept niemand aan.' },
]
</script>

# Verkennen: wat doet elk deel?

<Plattegrond :kaarten="kaarten" :stappen="stappenV" />

<!--
UITLEG stap 1 (0:11 tot 0:15). Eén nieuw idee: verkennen. Eerst uitvoeren, dan van elke functie de functiekaart. Je hoeft niet elke regel te snappen.
Het hele programma staat op het werkblad, met regelnummers. Hardop: "Dit programma heb ik niet geschreven. Ik verander niets voor ik weet wat elk deel doet."
Klik 1: uitvoeren. Klik 2: waar begint het (D2.1, eerst kijken). De def-regels worden alleen opgeslagen. Regel 29 (de lijst familie) draait als eerste, dan de tests van Sam (36 tot 43): daarom staat Alle tests geslaagd bovenaan. Regel 46 is het hoofdprogramma.
Vóór klik 3: "Vul op je werkblad de kaart van totaal en van prijs in. Erin, eruit. Eén minuut." Werkblad, onderdeel Verkennen.
Wie klaar is: "Bedenk een groep van vier personen die samen precies 13 euro betaalt." Bijvoorbeeld leeftijd 30, 8, 8 met pas en 2: 6 + 4 + 3 + 0.
Klik 3, 4 en 5: de kaarten. De klas zegt voor wat erin gaat en eruit komt, daarna klik ik.
Na klik 5: "Ik heb nog geen enkele regel gespoord. Ik weet nu wat elk deel doet, nog niet hoe. Dat is genoeg om de weg te vinden."
Niet in deze les: het hele programma regel voor regel sporen.
-->

---
clicks: 1
---

# Wat komt er uit `bon(groep)`?

<Keuze :opties="['Het totaalbedrag', 'Een lijst met prijzen', 'Niets, hij print de bon', 'De tekst van de bon']" :goed="2" />

<!--
CONTROLE 1 (0:15 tot 0:17), doel 1. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is C: in bon staat geen return. Hij zet regels op het scherm en geeft niets terug.
Wie A of D kiest, ziet wat op het scherm komt als iets wat eruit komt: print tegenover return (D1.11). Wie B kiest, heeft de kaart niet ingevuld.
Vervolgvraag mondeling: "Kun je bon testen met een assert?" Nee, er komt niets terug om te vergelijken. Je test hem door de bon die je verwacht vooraf op te schrijven.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, klik 3. Een leerling zoekt op het werkblad een return in bon.
-->

---
clicks: 4
---

<script setup>
const kaarten2 = [
  { naam: 'hoofdprogramma', erin: '', eruit: '', roept: 'bon' },
  { naam: 'bon(groep)', erin: 'een lijst met personen', eruit: 'niets: hij print de bon', roept: 'prijs, totaal' },
  { naam: 'totaal(groep)', erin: 'een lijst met personen', eruit: 'een getal: de som', roept: 'prijs' },
  { naam: 'prijs(leeftijd, heeft_pas)', erin: 'een getal, True of False', eruit: 'een getal: het bedrag', roept: 'niemand' },
]
const fTotaal = ['13|def totaal(groep):', '14|    som = 0', '15|    for persoon in groep:', '16|        som = som + prijs(persoon["leeftijd"], persoon["pas"])', '17|    return som']
const stappenP = [
  { licht: 1, paneel: { kop: 'In bon', regels: ['27|    print("Totaal:", totaal(groep))'], wijs: 27 }, zeg: 'De wens gaat over het totaal. De tekst Totaal staat op regel 27, in bon. Maar bon rekent daar niet.' },
  { licht: 2, paneel: { kop: 'De functie totaal', regels: fTotaal }, zeg: 'Ik volg de aanroep. De functie totaal maakt het getal. Daar moet ik zijn.' },
  { licht: 2, paneel: { kop: 'De functie totaal', regels: fTotaal, wijs: 16 }, zeg: 'Nu pas spoor ik, en alleen deze functie. De familie: som wordt 5, dan 9, dan 9.' },
  { licht: 2, paneel: { kop: 'De functie totaal', regels: [...fTotaal.slice(0, 4), '>hier: na de lus, vóór de return', fTotaal[4]] }, zeg: 'De korting gaat over de hele groep. Dus niet in de lus, maar erna, als de som klaar is.' },
]
</script>

# De wens: vanaf 5 personen 3 euro korting

<Plattegrond :kaarten="kaarten2" :stappen="stappenP" :alles="true" />

<!--
VOORDOEN, hardop denken (0:17 tot 0:21). Uitleg stap 2. Eén nieuw idee: de plek zoek je vanaf de wens. Welke functie gaat hierover? Volg de aanroep, en spoor dan alleen die functie.
De wens: een groep van 5 of meer personen krijgt 3 euro korting op het totaal.
Klik 0: "Waar zou jij beginnen te zoeken? Niet bij regel 1. Ik begin bij wat ik op het scherm zie veranderen."
Vóór klik 1 en vóór klik 2 zegt de klas welke functie het is; daarna klik ik. Een leerling verklaart waarom het die functie is.
Klik 1: de tekst Totaal staat op regel 27. De zoekfunctie van de editor (Ctrl+F) vindt die tekst, maar zegt niet of je op de goede plek bent: bon print alleen wat totaal teruggeeft.
Klik 2: volg de aanroep naar totaal.
Klik 3: sporen, alleen deze vijf regels. Noor 5, Daan 4, Yara 0. Regel 17 geeft 9 terug. Dat klopt met de bon.
Klik 4: de plek. Niet in de lus (dan gaat de korting er per persoon af), maar na de lus en vóór de return.
-->

---
clicks: 1
---

# Een pas geeft 2 euro korting. Welke functie verander je?

<Keuze :opties="['prijs', 'totaal', 'bon', 'Het hoofdprogramma']" :goed="0" />

<!--
CONTROLE 2 (0:21 tot 0:23), doel 2. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is A: prijs maakt het bedrag van één persoon, en daar gaat de pas eraf (regel 7 en 8).
Wie C kiest, zoekt de plek waar hij het resultaat ziet, niet waar het gemaakt wordt. Wie B kiest, denkt dat alles met geld in totaal zit: totaal telt alleen op. Wie D kiest, verwart de gegevens (wie heeft een pas) met de regel (wat een pas waard is).
Vervolgvraag mondeling: "Welke regel in prijs?" Regel 8.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, en samen vanaf de bon de aanroep volgen tot de functie die het bedrag maakt.
CONTROLE 2b, wisbordje: "Maak de bon mooier. Is dat een wens die je kunt bouwen, ja of nee?" (nee: een wens is pas een eis als je hem kunt testen).
-->

---
clicks: 3
---

<script setup>
const oud = `def totaal(groep):
    som = 0
    for persoon in groep:
        som = som + prijs(persoon["leeftijd"], persoon["pas"])
    return som`
const nieuw = `def totaal(groep):
    som = 0
    for persoon in groep:
        som = som + prijs(persoon["leeftijd"], persoon["pas"])
    «if len(groep) >= 5:»
    «    som = som - 3»
    return som`
const standenT = [
  { start: 13, code: oud, tests: [{ t: 'totaal([]) == 0', s: 'goed' }, { t: 'totaal(familie) == 9', s: 'goed' }], zeg: 'Eerst uitvoeren wat er al is. Twee tests voor totaal, allebei goed. Het werkte voordat ik begon.' },
  { start: 13, code: oud, tests: [{ t: 'totaal([]) == 0', s: 'goed' }, { t: 'totaal(familie) == 9', s: 'goed' }, { t: 'totaal(vier) == 24', s: 'goed' }, { t: 'totaal(vijf) == 27', s: 'fout', kreeg: '30' }], zeg: 'De nieuwe tests komen uit de wens. Vijf volwassenen: 30 min 3 is 27. Klopt nog niet: de korting is nog niet gebouwd.' },
  { start: 13, code: nieuw, tests: [{ t: 'totaal([]) == 0' }, { t: 'totaal(familie) == 9' }, { t: 'totaal(vier) == 24' }, { t: 'totaal(vijf) == 27' }], zeg: 'Nu de verandering: twee regels, na de lus. Verder raak ik niets aan.' },
  { start: 13, code: nieuw, tests: [{ t: 'totaal([]) == 0', s: 'goed' }, { t: 'totaal(familie) == 9', s: 'goed' }, { t: 'totaal(vier) == 24', s: 'goed' }, { t: 'totaal(vijf) == 27', s: 'goed' }], zeg: 'Alle tests opnieuw, ook de oude. Vier keer goed. Wat getest is, werkt.' },
]
</script>

# Eerst de tests, dan één kleine verandering

<Vangnet :standen="standenT" :maat="15" kolommen="minmax(0, 2.6fr) minmax(0, 1fr)" />

<!--
VOORDOEN, hardop denken (0:23 tot 0:27). Uitleg stap 3. Eén nieuw idee: de tests zijn je vangnet. De bestaande tests eerst, dan de nieuwe test uit de wens, dan één kleine verandering, dan alle tests opnieuw.
Klik 0: "Eerst voer ik uit wat er al is. Gaat er straks iets mis, dan ligt het aan mij. En ik bewaar een kopie, zoals in het practicum."
Vóór klik 1: "De wens zegt: vanaf 5 personen. Welke twee groepen test ik?" De rand, als paar: 4 en 5 (D2.3). De klas voorspelt welke test niet klopt en let op de lijst met tests; na klik 1 verklaart een leerling waarom die ene test rood is.
Klik 1: vier en vijf zijn lijsten met vier en vijf volwassenen zonder pas. Vier keer 6 is 24. Vijf keer 6 is 30, min 3 is 27. Dat haal ik uit de wens, niet uit de code. De laatste klopt nog niet: ik weet nu dat mijn test een fout kan vinden.
Klik 2: de verandering, op regel 17 en 18. "De naam som zou ik zelf anders kiezen. Maar dat is een andere klus: opknappen doe ik niet tegelijk."
Klik 3: alle tests opnieuw.
Vraag: "Alles groen. Wie vindt een groep waarbij de bon toch onzin is?" Vijf peuters: 0 min 3 is -3. De wens zegt daar niets over. Dat vraag je aan het zwembad, en dan komt er een test bij.
Slotzin: "Zes stappen: verkennen, de plek zoeken, en dan de vier uit het practicum. Kopie, eis en test, bouwen, alle tests."
Niet in deze les: versiebeheer. De kopie is een bestand met een nieuwe naam.
-->

---
clicks: 1
---

# De nieuwe test klopt, een oude test niet meer. Wat nu?

<Keuze :opties="['De oude test weghalen', 'Nalopen wat mijn verandering raakt', 'Inleveren, de wens werkt', 'De oude test aanpassen']" :goed="1" />

<!--
CONTROLE 3 (0:27 tot 0:29), doel 3. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is B: de oude test zegt dat ik iets heb stukgemaakt wat eerst werkte. Het zoekgebied is klein: mijn laatste verandering.
Wie A of D kiest, ziet een test die niet klopt als een probleem van de test. Een test verander je alleen als de wens de eis verandert. Wie C kiest, vindt de nieuwe test genoeg.
Vervolgvraag mondeling: "Wanneer mag je een oude test wel aanpassen?" Als de wens zegt dat de uitkomst anders moet worden. Dat komt in opdracht 5.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 4, klik 2. Daar klopte de nieuwe test, en toch kreeg de peuter geld toe.
-->

---
clicks: 2
---

<script setup>
const basis = `def prijs(leeftijd, heeft_pas):
    bedrag = 6
    if leeftijd < 12:
        bedrag = 4
    if heeft_pas:
        bedrag = bedrag - 1
    if leeftijd < 4:
        bedrag = 0
    return bedrag`
const lijstS = ['de tests van regel 36 tot en met 40', 'prijs(70, False) == 5', 'prijs(64, False) == 6', 'prijs(65, False) == 5', 'prijs(70, True) == 4']
const standenS = [
  { start: 3, code: basis, tests: [{ t: lijstS[0], s: 'goed' }], zeg: 'Wie 65 jaar of ouder is, betaalt 5 euro. Een pas geeft ook dan 1 euro korting.' },
  {
    start: 3,
    code: `def prijs(leeftijd, heeft_pas):
    bedrag = 6
    if leeftijd < 12:
        bedrag = 4
    if heeft_pas:
        bedrag = bedrag - 1
    if leeftijd < 4:
        bedrag = 0
    «if leeftijd >= 65:»
    «    bedrag = 5»
    return bedrag`,
    tests: lijstS.map((t, i) => (i === 4 ? { t, s: 'fout', kreeg: '5' } : { t, s: 'goed' })),
    zeg: 'Onderaan, net als de regels voor gratis. Een senior met een pas betaalt 5: de korting is weg.',
  },
  {
    start: 3,
    code: `def prijs(leeftijd, heeft_pas):
    bedrag = 6
    if leeftijd < 12:
        bedrag = 4
    «if leeftijd >= 65:»
    «    bedrag = 5»
    if heeft_pas:
        bedrag = bedrag - 1
    if leeftijd < 4:
        bedrag = 0
    return bedrag`,
    tests: lijstS.map(t => ({ t, s: 'goed' })),
    zeg: 'Na regel 6, vóór de pas. Alle tests goed, ook die van Sam.',
  },
]
</script>

# Samen: senioren betalen 5 euro

<Vangnet :standen="standenS" :maat="16" />

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:29 tot 0:35), doel 2 en 3. Werkblad opdracht 1.
De wens: wie 65 jaar of ouder is, betaalt 5 euro. Een pas geeft ook dan 1 euro korting.
1a: welke functie? De klas roept het: prijs. De eerste test vul ik op het bord in: prijs(70, False), verwacht 5 (ik doe).
1b: de andere drie tests in tweetallen (wij doen). De rand bij 65 is een paar: 64 en 65. De vierde is de senior met een pas.
1c: de plek, alleen (jij doet).
CONTROLE 4 op het wisbordje: "Na welke regel zet je de twee nieuwe regels? Schrijf ook de test op voor een senior met een pas." Goed: na regel 6 (na regel 4 is ook goed), en prijs(70, True) == 4.
Wie "na regel 10" of "na regel 8" schrijft, doet de vorige verandering na. Wie bij de senior met pas 5 verwacht, heeft de tweede zin van de wens niet gebruikt.
Dan pas klikken. De klas let op welke test rood wordt. Klik 1: de regels onderaan. Eén test klopt niet. Klik 2: na regel 6. Alles goed.
"Vorige keer was onderaan goed. Nu niet. Waarom?" De regel voor gratis moest de pas overschrijven. De regel voor senioren moet vóór de pas komen.
Heeft minder dan 80% het goed bij het wisbordje, dan sporen we eerst samen prijs(70, True) met de regels onderaan. Pas daarna volgt de demo.
-->

---

# Nu jij: bouw de wens, met tests erbij

- Havo: opdracht 2, dan 3a en 3b
- Vwo: opdracht 2, dan 4a en 4b
- Eerste twee minuten: alleen, zonder hulp
- Vast? Lees een hint, dan je buur

Klaar? Opdracht 6.

Thuis havo: 3c tot en met 3f. Thuis vwo: 3, 5 en de rest van 4.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 4 goed ging. Anders bouw ik opdracht 2 klassikaal op mijn scherm.
Ik zeg de zes punten: wat (opdracht 2, daarna havo 3a en 3b, vwo 4a en 4b), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer van tien minuten), hulp (een hint op het werkblad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk staat op de slide) en klaar (opdracht 6).
Schermen omhoog: zwembad.py staat open. Eerst een kopie bewaren onder een nieuwe naam.
Wie bij controle 4 een fout antwoord had, werkt eerst met mij aan opdracht 2.
Ik loop eerst langs de leerlingen die bij controle 4 "na regel 10" schreven.
Mijn vaste vragen: "Heb je de tests uitgevoerd vóór je iets veranderde?" "Welke functie maakt dit getal?" "Wat doen de regels vóór en na jouw plek met bedrag?" "Welke tests voer je nu uit?"
Huiswerk: havo opdracht 3c tot en met 3f. Vwo opdracht 3, de rest van opdracht 4 en opdracht 5. Klaar? Opdracht 6.
-->

---

# Laat zien wat je meeneemt

```python {all}{lines:true}
def bezorgkosten(afstand, spoed):
    kosten = 3
    if afstand > 10:
        kosten = 5
    if spoed:
        kosten = kosten + 2
    return kosten
```

De wens: binnen 1 kilometer is bezorgen gratis. Spoed kost ook dan 2 euro.

1. Vul de functiekaart in: erin, eruit
2. Nieuwe regels: na welke regel, en waarom?
3. Schrijf één nieuwe assert. Welke tests daarna?

<style>
.slidev-layout pre.shiki { font-size: 16px !important; }
.slidev-layout p { margin: 10px 0 0; font-size: 21px; }
.slidev-layout ol:not(.keuze) { margin-top: 4px; }
.slidev-layout ol:not(.keuze) > li { font-size: 21px; margin: 0.2em 0; }
</style>

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1. Erin een afstand (getal) en of het spoed is (True of False), eruit de kosten als getal (doel 1). 2. Na regel 4, of na regel 2: vóór de regels over spoed, want spoed moet er nog bij kunnen (doel 2). 3. Bijvoorbeeld assert bezorgkosten(0.5, True) == 2, of assert bezorgkosten(0.5, False) == 0; daarna alle tests, ook de oude (doel 3).
Ik sorteer de briefjes na de les op vraag 2. Wie "na regel 6" schrijft, doet de zwembadles na: daar was onderaan goed. Hier maakt onderaan spoed gratis.
-->

---
layout: end
---

# Het werkt. Kan het ook beter?

Volgende les: herschrijven

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op D2.5. Het programma van Sam werkt, en je hebt er dingen bij gebouwd. Mooier is het er niet op geworden: de 12 staat er twee keer in, en na vandaag de 65 ook.
Volgende les knap je het op zonder dat het iets anders gaat doen. Je vangnet neem je mee.
-->
