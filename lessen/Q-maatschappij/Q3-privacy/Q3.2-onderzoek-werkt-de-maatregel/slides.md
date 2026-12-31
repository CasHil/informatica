---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "Q3.2 Onderzoeken of een privacymaatregel werkt"
info: Informatica havo/vwo, keuzethema Q Maatschappij, subdomein Q3 Privacy.
layout: cover
---

# Onderzoeken of een privacymaatregel werkt

Werkt het echt?

<!--
Les Q3.2. Vorige les: Q3.1 (privacy beschermen met techniek, wet en gedrag). Volgende les in het thema: Q4.1 (kunst, muziek en games).
Klaarleggen: de kaartjes A en B (uit het werkblad, voor de les geknipt, half A en half B, in een bakje; één per leerling), wisbordjes en stiften, werkblad Q3.2, exit-tickets. Geen computer nodig.
De getallen op slide 4 en 8 zijn voorbeeldgetallen tot ik de getallen van de klas heb ingetypt.
-->

---
clicks: 1
---

# k = 2 in een ledenlijst. Wat betekent dat?

Uit de vorige les. Schrijf de letter op je wisbordje.

<Keuze :opties="['Er passen minstens twee leden bij je gegevens', 'Twee leden staan er alleen', 'De lijst heeft twee kolommen', 'Twee leden zijn weggehaald']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit Q3.1. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is A. Wie B kiest, verwart k = 2 met "twee staan alleen": k = 1 is de groep die er alleen staat. Wie C of D kiest, haalt iets erbij dat niet in de lijst zit.
Mondelinge traceervraag uit D1.14 (andere unit), met de code op het bord: totaal = 0; for getal in [4, 1, 5]: totaal = totaal + getal. "Welke waarde heeft totaal na de lus?" Goed: 10 (0, 4, 5, 10). Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het spoor in eigen woorden herhalen. Wie het hier fout heeft, kan de code van slide 11 straks nog niet volgen. Dan doe ik één ronde samen met de klas op het bord.
Brug: "Vorige les zeiden we dat een grotere k iemand moeilijker te vinden maakt. Hoe weten we dat zo'n maatregel echt werkt? Dat onderzoeken we vandaag."
-->

---
layout: statement
---

# Deel jij je locatie?

Pak een kaartje. Lees het, schrijf D of N, en leg het ondersteboven neer.

<!--
ONTDEKKEN (0:03 tot 0:07). Elke leerling trekt nu (of bij binnenkomst) een kaartje A of B uit het bakje. Ze lezen alleen hun eigen kaartje en laten het niet zien. De tekst staat op het laatste blad van het werkblad, dat ik apart print, in twee versies:
Kaartje A: "De app Ritmo is net geïnstalleerd. Bovenaan staat: Mijn locatie delen met vrienden: AAN. Je kunt dit laten staan of uitzetten. Wat doe je? Schrijf D als je het laat staan (je deelt). Schrijf N als je het uitzet."
Kaartje B: dezelfde tekst, maar "UIT", "laten staan of aanzetten", "D als je het aanzet (je deelt), N als je het uit laat staan".
Iedereen schrijft D of N op het kaartje (zonder naam). Ik haal ze op en deel pas daarna het werkblad uit, want daar staat het verschil op. Dan zeg ik wat er anders was: op A stond het delen aan, op B uit. Iedereen voorspelt bij opdracht 1a welk kaartje vaker deelt. Pas dan tel ik: hoeveel D op A, hoeveel op B.
Heb ik geen kaartjes, dan deel ik de klas in twee helften (links en rechts van het gangpad). Dat kan, maar de groepen kunnen dan al verschillen; dat is een goed gesprek bij controle 3. Liever kaartjes.
-->

---

# Is dit verschil echt, of toeval?

<Schudden fase="tel" />

<!--
ONTDEKKEN (0:07 tot 0:12). Bedien deze slide in het venster dat de klas ziet. Ik typ de getallen van de klas in, eerst het vak na "van" en dan het aantal D (A: aantal D van aantal kaartjes, B: dito). De balken en het verschil verschijnen. Iedereen vult werkblad opdracht 1b in.
Eerst gaan we terug naar de voorspellingen. Daarna: "Bewijst dit dat de standaard iets doet? Hoeveel van jullie vinden van wel? Wie zegt: misschien toeval?"
Vragen die helpen: "Stel dat we dit morgen met een andere klas doen: krijgen we dan hetzelfde?" "Wat als het één leerling anders was geweest?"
Achtergrond voor mezelf: standaardinstellingen sturen gedrag sterk (bijvoorbeeld bij orgaandonatie: Johnson en Goldstein, Science, 2003). De AVG vraagt "gegevensbescherming door standaardinstellingen" (artikel 25 lid 2). Bron: Johnson en Goldstein (2003), Do Defaults Save Lives?, Science 302(5649), pp. 1338–1339; Verordening (EU) 2016/679 (AVG), art. 25 lid 2. Ik zeg dit pas nadat de klas het verschil gezien heeft.
De klas let op of A en B veel van elkaar verschillen. Een leerling verklaart straks waarom een verschil in een kleine klas toeval kan zijn.
Ik zeg nog niet "schudden". Ik stel alleen de vraag: kan dit toeval zijn? Antwoord komt op slide 8.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Opzetten: doel, meting en vergelijking
- Beoordelen: kan dit verschil toeval zijn?
- Schrijven: uitkomst, bewijst wel, bewijst niet

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Eén klik per doel. Ze komen na de ontdekking, anders verklap ik de schudtest.
Doel 1: opzetten, je laat het zien door doel, meting en vergelijking op te schrijven (controle 1, begeleide inoefening en exit-ticket vraag 1). Doel 2: beoordelen, je laat het zien door te zeggen hoe vaak de schudtest een even groot verschil gaf en wat dat betekent (controle 2 en 3, exit-ticket vraag 2). Doel 3: schrijven, je laat het zien door uitkomst, wat het wel bewijst en wat het niet bewijst op te schrijven (controle 4, exit-ticket vraag 3).
Waarom dit ertoe doet: bedrijven en scholen zeggen vaak dat een maatregel "werkt". Wie weet hoe je dat onderzoekt, ziet wanneer een bewijs sterk is en wanneer het alleen zo klinkt. Dat heb je ook nodig voor de eindopdracht (Q4.2): een standpunt met bewijs.
-->

---
clicks: 3
---

# Een onderzoek heeft drie vragen

<div class="dr">
<div v-click="1" class="dr-rij"><b>Doel</b><span>Wat moet de maatregel tegenhouden?</span><i>dat leden hun locatie delen zonder erbij na te denken</i></div>
<div v-click="2" class="dr-rij"><b>Meting</b><span>Welk getal laat zien of dat lukt?</span><i>hoeveel leerlingen D schrijven</i></div>
<div v-click="3" class="dr-rij"><b>Vergelijking</b><span>Waarmee vergelijk je?</span><i>kaartje A (standaard aan) tegen kaartje B (standaard uit)</i></div>
</div>

<style>
.dr { display: flex; flex-direction: column; gap: 14px; margin-top: 8px; }
.dr-rij { display: grid; grid-template-columns: 190px 1fr; gap: 6px 22px; background: var(--c-track); border-radius: var(--r-sm); padding: 14px 20px; align-items: baseline; }
.dr-rij b { font-size: 30px; color: var(--c-forest); grid-row: span 2; }
.dr-rij span { font-size: 21px; color: var(--c-moss); font-weight: 700; }
.dr-rij i { font-size: 26px; font-style: normal; line-height: 1.2; }
</style>

<!--
UITLEG stap 1 en VOORDOEN (0:13 tot 0:16). Eén nieuw idee: een onderzoek naar een maatregel heeft drie delen. Ik denk hardop, bij elke klik één deel. Vaste zinnen: "Wat moet het tegenhouden?" "Welk getal laat dat zien?" "Waarmee vergelijk ik?"
Klik 1: "Ik wil weten of 'standaard uit' helpt. Wat moet het tegenhouden? Dat je zomaar je locatie deelt, zonder erbij na te denken. Dat is mijn doel, in één zin."
Klik 2: "Welk getal laat zien of dat lukt? Hoeveel leerlingen er delen. Niet: hoe leuk ze de app vinden. Het getal moet over het doel gaan."
Klik 3: "Waarmee vergelijk ik? Een getal alleen zegt niets. Twaalf van veertien delen: is dat veel? Ik vergelijk met een groep die de standaard anders kreeg. Daarom had iedereen een willekeurig kaartje."
Wat er niet bij komt: onderzoeksontwerp in het algemeen, enquêtes, steekproeven (wel kort bij slide 10).
Voor de volgende slide: "Een meting moet het doel meten, niet iets ernaast." Daar gaat controle 1 over.
-->

---
clicks: 1
---

# Een wachtwoordmanager moet gehackte accounts tegengaan. Welke meting past?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Hoe vaak de app wordt gedownload', 'Hoeveel accounts er gehackt worden', 'Hoe mooi de app is', 'Hoe lang de wachtwoorden zijn']" :goed="1" />

<!--
CONTROLE 1 (0:16 tot 0:18), doel 1. Alle bordjes gaan tegelijk omhoog.
Goed is B: het getal gaat over het doel. Wie A kiest, meet gebruik in plaats van het effect. Wie C kiest, meet smaak. Wie D kiest, meet iets ernaast (een tussenstap): lange wachtwoorden zijn wel nuttig, maar het doel is minder gehackte accounts; D kan een extra meting zijn.
Heeft minder dan 80% het goed, dan doe ik slide 6 opnieuw en vraag ik bij elk antwoord: "Gaat dit getal over het doel?"
Vervolgvraag: "Waarmee zou je vergelijken?" (mensen zonder de app, of dezelfde mensen ervoor).
-->

---

# Schud de kaartjes opnieuw

<Schudden fase="schud" />

<div class="les-bijschrift">Vaak zo'n verschil? Dan kan het toeval zijn. Zelden? Dan waarschijnlijk niet.</div>

<!--
UITLEG stap 2 en VOORDOEN (0:18 tot 0:23). Bedien deze slide in het venster dat de klas ziet. Nieuw idee: toeval testen door te schudden.
Ik denk hardop: "Stel dat de letter helemaal niets uitmaakt. Dan zijn die [aantal D samen] D's gewoon mensen die D schreven, ongeacht hun kaartje. Ik schud alle kaartjes opnieuw en verdeel ze willekeurig over A en B. Hoe groot is het verschil dan?"
Dit heet de schudtest. De klas let op de blauwe balken, de beurten met een even groot verschil. Een leerling verklaart wat veel of weinig blauwe balken betekent.
Knop "Schud 1 keer": de vakjes veranderen (gevuld is D). "Dit verschil was ... Ik schud nog een keer."
Knop "10 keer", dan "100 keer". Het staafdiagram laat zien hoe vaak welk verschil voorkomt. De blauwe balken zijn "even groot of groter dan ons verschil".
"Kijk: in [aantal] van de [totaal] keer was een willekeurig verdeeld verschil net zo groot als dat van ons. Is dat vaak of zelden?" Dan de conclusie, die eerst de klas zegt: alleen bij "zelden" komt dit verschil waarschijnlijk niet door toeval. Iedereen vult werkblad opdracht 1c in.
Wat de getallen betekenen: ik noem geen p-waarde. De klas ziet gewoon "hoe vaak". Heeft de klas O2.4 gehad, dan zeg ik: "Dit is de schudtest van O2.4: het deel van de rondes met een even groot verschil is de toevalskans." Anders gebruik ik dat woord niet.
Achtergrond voor mezelf: dit is een permutatietest. Bron: SciPy-documentatie, scipy.stats.permutation_test.
Met de voorbeeldgetallen (12 van 14 tegen 5 van 14) is het verschil 50 procentpunten; in mijn controle was het in ongeveer 2% van de schudbeurten zo groot (python3, 20.000 keer). Met jullie eigen getallen kan dat heel anders zijn: dat is het punt.
-->

---
clicks: 1
---

# Welk verschil komt het minst waarschijnlijk door toeval?

Elke groep heeft 12 kaartjes. Schrijf de letter op je wisbordje.

<Keuze :opties="['8 van 12 tegen 7 van 12', '9 van 12 tegen 6 van 12', '11 van 12 tegen 3 van 12', '6 van 12 tegen 5 van 12']" :goed="2" />

<!--
CONTROLE 2 (0:23 tot 0:25), doel 2. Alle bordjes gaan tegelijk omhoog.
Goed is C: 11 tegen 3 is een verschil van 67 procentpunten; bij schudden komt zo'n verschil in ongeveer 0,3% van de keren voor (python3). Het verschil bij B (25 procentpunten) komt bij 12 tegen 12 in ongeveer 40% van de schudbeurten voor, dus dat kan heel goed toeval zijn. A en D zijn nog kleiner.
Wie A, B of D kiest, kijkt naar "er is een verschil" in plaats van naar hoe groot het is vergeleken met wat toeval doet. Ik vraag: "Welk verschil is het grootst? Zou je het ook zien als niets uitmaakt?"
Heeft minder dan 80% het goed, dan zet ik op de schud-slide beide groepen op 12, typ ik 9 en 6, schud ik 100 keer en tel ik de blauwe balken.
-->

---
clicks: 1
---

# Waarom trokken jullie een willekeurig kaartje?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Zodat de groepen niet al van elkaar verschillen', 'Zodat niemand weet wat er gemeten wordt', 'Omdat het sneller is', 'Zodat A altijd wint']" :goed="0" />

<!--
CONTROLE 3 (0:25 tot 0:26), doel 2 en doel 1 (vergelijking). Alle bordjes gaan tegelijk omhoog.
Goed is A. Als leerlingen zelf hadden gekozen of een kaartje hadden meegenomen, verschillen de groepen al voor de maatregel begint: wie zin heeft om te delen zou A pakken. Dan weet je niet of de standaard of de leerling het verschil maakte.
Wie B kiest, haalt een andere reden erbij (blind testen): die is er soms ook, maar niet hier. Wie C kiest, denkt aan snelheid: willekeurig is niet sneller, maar eerlijker. Wie D kiest, haalt een vooroordeel erbij.
Heeft minder dan 80% het goed, dan vraag ik: "Als alle sportieve leerlingen kaartje A hadden gekozen, wat weet je dan na afloop?"
-->

---
clicks: 3
---

# Een programma meet k voor je

```python {all|2|3-6|7-8}{lines:true}
def kleinste_groep(leden, velden):
    groepen = {}
    for lid in leden:
        sleutel = ""
        for veld in velden:
            sleutel = sleutel + str(lid[veld]) + " "
        groepen[sleutel] = groepen.get(sleutel, 0) + 1
    return min(groepen.values())
```

<div class="les-bijschrift">.get(sleutel, 0) geeft het aantal tot nu toe, of 0 als de groep nieuw is. .values() zijn alle aantallen.</div>

<!--
UITLEG stap 3, deel 1 (0:26 tot 0:29). Eén nieuw idee: een meting kun je ook door een programma laten doen, en het programma is dan zelf de meting. De klas kent alle onderdelen (D1.14, D1.16, D1.17).
Ik loop de code regel voor regel na met het eerste lid {"wijk": "741", "geslacht": "v"} en velden ["wijk", "geslacht"], en zeg de waarden hardop: sleutel is eerst "", dan "741 ", dan "741 v "; groepen wordt {"741 v ": 1}. Haakt een leerling af, dan doe ik één lid met de hand op het bord.
Klik 1 (regel 2): een lege dictionary: voor elke groep een teller. Klik 2 (regel 3 tot 6): per lid maak ik een sleutel van de waarden in de gekozen velden, bijvoorbeeld "741 meisje ". Klik 3 (regel 7 en 8): ik tel die groep een op, en geef de kleinste groep terug.
Bij klik 2 vraag ik: "Welke zin van Q3.1 is dit?" (een groep is een stel rijen die precies hetzelfde zijn). En: "Wat gebeurt er als ik meer velden meegeef?" (meer kolommen, kleinere groepen, kleinere k).
Voorspellen kan: zie de volgende slide.
-->

---
clicks: 3
---

# Meer kolommen, kleinere k?

<div class="kg">
<div class="kg-lijst">
<span v-for="(l, i) in [['741','v'],['741','v'],['741','m'],['742','v'],['742','m'],['742','m']]" :key="i"><b>{{ l[0] }}</b>{{ l[1] }}</span>
</div>

<Voorspel :rijen="[
  { code: 'kleinste_groep(leden, [&quot;wijk&quot;])', uit: '3', bij: '' },
  { code: 'kleinste_groep(leden, [&quot;geslacht&quot;])', uit: '3', bij: '' },
  { code: 'kleinste_groep(leden, [&quot;wijk&quot;, &quot;geslacht&quot;])', uit: '1', bij: '' },
]" :breed="660" />
</div>

<style>
.kg-lijst { display: flex; gap: 10px; margin-top: 4px; }
.kg-lijst span { display: flex; flex-direction: column; align-items: center; background: var(--c-track); border-radius: var(--r-sm); padding: 6px 16px; font-size: 24px; line-height: 1.2; }
.kg-lijst b { color: var(--c-forest); }
.kg :deep(.vs-code) { font-size: 26px; }
.kg :deep(.vs) { margin-top: 14px; gap: 10px; }
.kg :deep(.vs-bij) { display: none; }
</style>

<!--
UITLEG stap 3, deel 2 (0:29 tot 0:31). De lijst `leden` bestaat uit zes dictionaries met de sleutels wijk en geslacht (de zes vakjes bovenaan). Eerst voorspelt de klas op het wisbordje bij elke rij wat eruit komt. Dan klik ik. De klas let op of meer kolommen de groepen kleiner maken. Een leerling verklaart waarom k bij twee kolommen samen kleiner is.
Klik 1: wijk alleen: 741 heeft drie leden, 742 heeft er drie. k = 3. Klik 2: geslacht alleen: v drie, m drie. k = 3. Klik 3: wijk en geslacht samen: (741, v) twee, (741, m) een, (742, v) een, (742, m) twee. k = 1.
De les: twee kolommen, die ieder veilig lijken, kunnen samen iemand aanwijzen. Dat is het idee van Noor uit Q3.1, nu door een programma getoond.
Controleer met python3: kleinste_groep op deze zes leden geeft 3, 3 en 1. De vraag "wat meet het programma?" komt terug bij controle 4.
Voor de presentatie: de code staat op de slide als tekst; de leerlingen typen niets over.
-->

---
clicks: 3
---

# Een conclusie heeft drie delen

<div class="co">
<div v-click="1" class="co-rij"><b>Uitkomst</b><span>k is 3 als je alleen de wijk weet</span></div>
<div v-click="2" class="co-rij"><b>Bewijst wel</b><span>met alleen de wijk is niemand precies te vinden</span></div>
<div v-click="3" class="co-rij"><b>Bewijst niet</b><span>dat de lijst veilig is: extra gegevens of een groep met dezelfde bijzonderheid kunnen iemand toch verraden</span></div>
</div>

<style>
.co { display: flex; flex-direction: column; gap: 14px; margin-top: 8px; }
.co-rij { display: grid; grid-template-columns: 200px 1fr; gap: 22px; background: var(--c-track); border-radius: var(--r-sm); padding: 16px 22px; align-items: baseline; }
.co-rij b { font-size: 30px; color: var(--c-forest); }
.co-rij span { font-size: 26px; line-height: 1.2; }
</style>

<!--
UITLEG stap 3, deel 3 (0:31 tot 0:33). Eén nieuw idee: schrijf elke conclusie in drie delen. Het derde deel is het moeilijkst en het belangrijkst.
Klik 1: de uitkomst, als getal. Klik 2: wat dat wel bewijst, in woorden die klein genoeg zijn. Klik 3: wat het niet bewijst. Mogelijke redenen om te noemen: te weinig gegevens, toeval, het gat van de maatregel (Q3.1), een andere oorzaak (het derde ding dat meebewoog), of: het meet iets naast het doel.
Ik zeg ook: "Een voorbeeld of een model laat zien wat kan gebeuren; het is geen meting van hoe het echt gaat." Q4.1 bouwt daarop voort. Heeft de klas O2.4 gehad, dan zeg ik: "niet aangetoond" is hetzelfde als "bewijst niet" bij een onderzoek zonder bewijs. Het betekent niet dat bewezen is dat er niets is.
Ik zeg erbij: "Hoe sterker het woord, hoe meer bewijs je nodig hebt. 'Veilig' is een sterk woord."
-->

---
clicks: 1
---

# Welke conclusie is te sterk?

Een school hangt een camera op. Eerst 6 gestolen fietsen, daarna 2.

<Keuze :opties="['Na de camera werden minder fietsen gestolen', 'Het is maar op één school gemeten', 'Er kan ook iets anders veranderd zijn', 'De camera voorkomt diefstal']" :goed="3" />

<!--
CONTROLE 4 (0:33 tot 0:34), doel 3. Alle bordjes gaan tegelijk omhoog.
Goed is D: "voorkomt" zegt dat de camera de oorzaak is, en dat is niet aangetoond. A is precies de uitkomst. B en C zijn eerlijke grenzen (wat het niet bewijst).
Wie A, B of C kiest, leest de vraag verkeerd: er staat "te sterk". Ik lees hem voor en vraag: "Welke zin zegt meer dan het onderzoek heeft laten zien?"
Heeft minder dan 80% het goed, dan loop ik slide 13 klik 2 en 3 na met de vraag: "Welk woord is hier groter dan het bewijs?"
-->

---
clicks: 3
---

# Samen: wordt het veiliger met een tweede stap?

Een school zet de tweede stap bij het inloggen (een extra code naast je wachtwoord) standaard aan voor alle leerlingen.

<div class="bi">
<div v-click="1" class="bi-rij"><b>Doel</b><span>minder gehackte leerlingaccounts</span></div>
<div v-click="2" class="bi-rij"><b>Meting</b><span>aantal gehackte accounts per 100 leerlingen per kwartaal</span></div>
<div v-click="3" class="bi-rij bi-nu"><b>Vergelijking</b><span>Schrijf op je wisbordje: waarmee vergelijk je?</span></div>
</div>

<style>
.bi { display: flex; flex-direction: column; gap: 10px; margin-top: 10px; }
.bi-rij { display: grid; grid-template-columns: 190px 1fr; gap: 18px; background: var(--c-track); border-radius: var(--r-sm); padding: 12px 20px; font-size: 24px; align-items: baseline; }
.bi-rij b { font-size: 26px; color: var(--c-forest); }
.bi-nu { background: var(--c-sunflower); color: var(--c-ink); }
</style>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:34 tot 0:39), doel 1. Werkblad opdracht 2. Ik doe, wij doen, jij doet.
Ik doe (klik 1): het doel. Wij doen (klik 2): de meting; ik vraag eerst "welk getal?" en laat een tweetal het zeggen: aantal gehackte accounts per 100 leerlingen, in een kwartaal. Het gaat over het doel (controle 1). Jij doet (klik 3): de vergelijking, alleen, op het wisbordje, tegelijk omhoog.
Goede antwoorden: "dezelfde school in het kwartaal ervoor", "een andere school zonder tweede stap", "de helft van de klassen zonder, de helft met, willekeurig verdeeld" (het sterkste). Geen vergelijking: "kijken of het lukt", "het aantal nu" (zonder iets om het mee te vergelijken).
Bij "het kwartaal ervoor" vraag ik: "Wat kan er in dat kwartaal anders zijn geweest?" (de toetsweek, een lek bij een andere dienst). Dat is geen fout, het is een zwakte voor de conclusie.
Heeft minder dan 80% het goed, dan doe ik opdracht 2c klassikaal en wordt het zelfstandig werken korter. Ik schrijf op het bord: "doel, meting, vergelijking" en vul samen een tweede voorbeeld in (een camera bij de fietsenstalling).
-->

---

# Werk nu zelf verder op het werkblad

- Havo: maak opdracht 3 en 4.
- Vwo: maak opdracht 4 en 5a.
- Werk eerst twee minuten zonder hulp.
- Vast? Lees een hint, vraag je buur.

Klaar? Maak 6a of 7. Thuis maak je 6, vwo ook 5b tot en met d.

<Timer :minuten="7" />

<!--
ZELFSTANDIG WERKEN (0:39 tot 0:46). Ik begin pas als controle 2 en 5 goed gingen. Anders doe ik eerst opdracht 2c klassikaal en werken ze korter zelfstandig.
Havo: opdracht 3 (een onderzoek opzetten voor een eigen maatregel, 4 minuten) en opdracht 4 (een conclusie schrijven bij gegeven getallen, 3 minuten). Vwo: opdracht 4 (3 minuten) en opdracht 5a (de schudtest lezen, 4 minuten; 5b tot en met d over de datalekmeldingen is huiswerk). Opdracht 6 (het programma op een nieuwe lijst) is huiswerk voor iedereen, ongeveer 15 minuten, met een computer.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint onderaan het blad, dan de buur, dan ik), het werk (ik kijk mee; 5b tot en met d en 6 zijn huiswerk) en klaar (opdracht 6a op papier of opdracht 7).
Ik loop eerst langs wie bij controle 2 of 4 twijfelde en vraag "Wat is je volgende stap?" of "Hoe controleer je dat?". Ze hebben alleen een werkblad en een pen nodig.
-->

---

# Wat neem je mee uit deze les?

1. Een les tegen wachtwoorden delen: doel, meting, vergelijking?
2. A: 9 van 12, B: 6 van 12. Bij schudden: 40 van de 100 keer. Wat zeg je?
3. Eén zin: wat bewijst een uitkomst niet?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur. Volledige vragen: 1 "De school wil dat leerlingen minder wachtwoorden delen en geeft een les over wachtwoorden. Noem het doel, de meting en de vergelijking." 2 "Bij kaartje A deelden 9 van 12, bij kaartje B 6 van 12. Bij schudden kwam zo'n verschil 40 van de 100 keer voor. Wat kun je zeggen?" 3 "Schrijf één zin die zegt wat een uitkomst niet bewijst." 4 "Wat snap je nog niet?"
Antwoorden: 1 doel: minder wachtwoorden gedeeld; meting: hoeveel leerlingen zeggen dat ze het deden (of aantal gemelde gevallen); vergelijking: klassen zonder de les, of dezelfde klas ervoor. 2 het verschil is 25 procentpunten; bij 12 tegen 12 komt dat bij toeval vaak voor (ongeveer 40%); dus: dit bewijst niet dat de standaard iets uitmaakt; je hebt meer kaartjes nodig. 3 elke zin met een echte grens: toeval, te weinig leerlingen, een andere oorzaak, meet iets naast het doel. Vraag 4: wat ze nog niet snappen.
Ik sorteer de briefjes na de les op vraag 2 en noteer per antwoord het percentage. Dat is het lastigste idee.
-->

---
layout: end
---

# Hoe verandert techniek wat we maken?

Volgende les: kunst, muziek en games

<!--
AFSLUITING. Vooruitblik op Q4.1: tot nu toe ging het om privacy. De volgende les gaat over cultuur: techniek verandert wat mensen maken, wat ze zien en wat ze kiezen. Ook daar zijn "werkt dat?" en "bewijst dat iets?" de vragen. Ik beloof geen vast slot voor Q3.2 terug, behalve dat de eindopdracht (Q4.2) een standpunt met bewijs vraagt.
-->
