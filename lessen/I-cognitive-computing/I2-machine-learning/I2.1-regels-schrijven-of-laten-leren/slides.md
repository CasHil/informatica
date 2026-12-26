---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "I2.1 Zelf regels schrijven of een computer laten leren"
info: Informatica havo/vwo, keuzethema I Cognitive computing, subdomein I2 Kenmerken.
layout: cover
---

# Zelf regels schrijven of een computer laten leren

Vang jij alle spam met één regel?

<!--
Les I2.1. Vorige les: I1.2 Wat AI doet: waarnemen, leren, redeneren, handelen. Volgende les: I2.2 Machine learning: leren van voorbeelden.
Klaarleggen: wisbordjes en stiften, kladpapier, werkblad I2.1 (één per leerling, pas uitdelen bij slide 16), exit-tickets.
-->

---
clicks: 1
---

# Welk proces verandert wat een systeem weet?

<Keuze :opties="['Waarnemen', 'Leren', 'Redeneren', 'Handelen']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit I1.2. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik. Antwoord: B.
Wie C kiest, verwart wat het systeem weet met wat het ermee besluit. Wie A kiest, kijkt naar wat binnenkomt, niet naar wat het systeem onthoudt.
Ik zeg: "Vandaag gaan we echt iets bouwen: een spamfilter."
Mondelinge vraag uit een eerdere unit (I1.1): "Welke vraag stelden we om te beoordelen of gedrag intelligent is?" Goed: "Wat doet het systeem bij iets nieuws?" Naamstokje, minstens drie seconden wachten, een tweede leerling herhaalt het antwoord in eigen woorden. Ik zeg erbij: "Vandaag krijgen we zulke nieuwe berichten."
-->

---
clicks: 1
---

# Wat print dit programma?

```python
telling = {"nu": 2}
telling["nu"] = telling.get("nu", 0) + 1
telling["klik"] = telling.get("klik", 0) + 1
print(telling)
```

<Keuze :opties="['{\'nu\': 3, \'klik\': 1}', '{\'nu\': 3}', 'Een KeyError', '{\'nu\': 2, \'klik\': 1}']" :goed="0" />

<!--
VOORKENNIS (0:02 tot 0:04). Ophalen uit D1.16: een dictionary bijwerken met get en een standaardwaarde. Iedereen antwoordt op het wisbordje. Antwoord: A.
Wie B kiest, ziet de tweede regel over het hoofd. Wie C kiest, kent get met standaardwaarde nog niet. Dan laat ik zien dat get("klik", 0) nul geeft als het woord er niet staat.
Ik zeg erbij: "Dit patroon gebruiken we zo om woorden te tellen."
Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld op het bord met een ander woord voordat ik verderga.
Wie B of C kiest, kan een dictionary-update nog niet naspelen. Dan loop ik de drie regels samen na en noem ik de waarden hardop.
-->

---

# Hoe leert een computer? Dat zoeken we uit

- Vandaag: een regel of leren van voorbeelden
- Daarna leren met een lijn en netwerk
- Dan testen of het leren werkt
- Later taalmodellen, grenzen en belonen

<!--
OVERZICHT (binnen de vier minuten van de opener, een halve minuut). Ik klik niet. De voorstructurering van de unit: wat levert hij op en hoe hangen de lessen samen.
Ik zeg: "Deze unit gaat over één vraag: hoe leert een computer? Vandaag begin je met woorden tellen. Daarna leert hij met getallen, eerst met een lijn en dan met een netwerk, en daarna kijken we of wat hij leert ook klopt. Aan het eind kijken we naar taalmodellen, naar de grenzen van AI en naar leren door belonen."
-->

---

# Schrijf één regel die spam herkent

Schrijf in één minuut: "als het bericht … bevat, dan spam".

<div class="cols-2">
<div>

**Spam**

gratis prijs claim nu<br>
win een gratis telefoon nu<br>
claim je prijs nu klik hier<br>
goedkope pillen klik hier nu<br>
je hebt gewonnen klik hier

</div>
<div>

**Geen spam**

ben je er morgen op school<br>
is de koffie gratis vandaag<br>
kun je nu even bellen<br>
wat is de opdracht voor morgen<br>
het huiswerk staat op de site

</div>
</div>

<!--
ONTDEKKEN (0:04 tot 0:08). Ik zeg: "Jullie zijn spamfilterontwikkelaars." Iedereen krijgt één minuut, stil, alleen of in tweetallen, om één regel op papier te schrijven, in de vorm "als het bericht … bevat, dan spam". Eén regel, niet meer.
Ik loop rond. Ik verwacht: "gratis", "klik", "nu", "prijs". Heeft iemand een slimme regel met twee woorden, dan is dat prima: het telt als één regel.
Daarna lees ik twee regels voor. Ik vraag: "Klopt je regel bij alle tien de berichten?" Ik wijs op het woord gratis: het staat in spam én in het koffiebericht.
Ik verklap nog niet wat er volgt: de volgende slide laat zien hoe jouw regel bij nieuwe berichten werkt.
-->

---
clicks: 6
---

# Hoe goed is jouw regel bij nieuwe berichten?

<Berichten :rijen="[{ tekst: 'klik hier voor gratis muziek', spam: true }, { tekst: 'kun je morgen even bellen', spam: false }, { tekst: 'gratis kaartjes voor het concert', spam: false }, { tekst: 'claim nu je gratis prijs', spam: true }, { tekst: 'ik ben nu thuis', spam: false }, { tekst: 'je hebt een pakket gewonnen', spam: true }]" />

<!--
ONTDEKKEN (0:08 tot 0:13). Eerst past iedereen de eigen regel toe op de zes berichten en schrijft op wat die regel zegt (spam of niet). Pas daarna laat ik bij elk bericht met een klik het goede antwoord zien.
Daarna vraag ik op het wisbordje: hoeveel van de zes had jouw regel goed? Ik turf op het bord: 6, 5, 4 of minder.
Ter vergelijking: de regel "bevat gratis" heeft er 4 van 6. Hij vangt bericht 1 en 4, maar markeert het concert (3) ten onrechte als spam en mist het gewonnen pakket (6).
De klas let op welke berichten de eigen regel fout heeft. Een leerling zegt waarom één regel niet genoeg is.
Vragen die helpen: "Welke regel zou je erbij schrijven? En de volgende maand, als spammers een nieuw woord kiezen?" Ik laat de klas ervaren: een regel moet steeds door een mens worden aangepast.
Dan stel ik de kernvraag, zonder uitleg: "Welk woord vinden jullie het verdachtst? Hoe weet je dat?" Ik wil horen: "ik zie het vaak in spam en niet in gewone berichten", dus tellen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen hoe leren anders is dan regels
- De score van een woord uitrekenen
- Met scores beslissen of iets spam is

</Stagger>

<!--
DOELEN (0:13 tot 0:14). Ik laat dit pas na de ontdekking zien, zodat het tellen niet vooraf wordt verklapt.
Waarom dit ertoe doet: bijna elk AI-systeem dat je tegenkomt werkt zo: niet de regels schrijven, maar voorbeelden geven. Dat is het grote verschil met een gewoon programma.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 komt terug bij controle 3 en in het exit-ticket, doel 2 bij controle 1, doel 3 bij controle 2.
-->

---
clicks: 1
class: cols-2-slide
---

# Zelf een regel schrijven, of laten leren

<div class="cols-2">
<div>

**Regel**

Een mens bedenkt de regel en past hem aan.

</div>
<div v-click>

**Leren**

Het programma telt woorden in voorbeelden. Daarbij staat het goede antwoord.

</div>
</div>

<!--
UITLEG stap 1 (0:14 tot 0:16). Eén nieuw idee: twee manieren om gedrag te krijgen.
Links, voor de klik, vraag ik: "Wat hebben jullie net gedaan?" Antwoord: een regel geschreven. Wie moet die aanpassen als spammers veranderen? Een mens.
Rechts staat wat jullie bij de kernvraag bedachten ("ik zie het vaak in spam"): dat is tellen. Het programma doet het voor elk woord, in elk voorbeeld.
Voorbeelden met het goede antwoord zijn nodig om te leren: zonder die labels weet het programma niet wat spam is.
Ik behandel nu nog niet hoe goed het leert en waarom het soms misgaat (I2.4). Hier alleen het idee.
Nieuw voorbeeld voor de klas: "Een muziek-app beveelt nummers aan op basis van wat jij eerder luisterde. Regel of leren?" (Leren: het gebruikt eerdere voorbeelden.)
-->

---
clicks: 10
---

# Spam: elk woord +1. Geen spam: −1

<WoordScores />

<!--
UITLEG stap 2 (0:16 tot 0:21). Eén nieuw idee: een score per woord. Spam telt +1 voor elk woord erin, gewoon telt -1.
Eerst laat ik voorspellen: bij klik 1 vraag ik "welke woorden gaan omhoog?" Dan klik ik. De klas let op de score van gratis: bij klik 7 zakt die. Een leerling legt uit waarom. Bij elke klik leg ik uit wat er gebeurt.
Klik 1 en 2: gratis en nu stijgen. Klik 3 en 4: klik en hier komen erbij, nu stijgt naar vier. Klik 5: klik, hier en je stijgen. Dan zijn de spamberichten klaar.
Klik 6: het eerste gewone bericht: je, morgen gaan omlaag. Klik 7: gratis gaat terug van 2 naar 1, want het staat ook in een gewoon bericht. Dit is het mooie moment: het koffiebericht.
Klik 8: nu zakt van 4 naar 3. Klik 9 en 10: morgen en is en de zakken.
Eindstand: nu 3, klik 3, hier 3, claim 2, prijs 2, gratis 1, je 0, morgen -2, is -2, de -3. Ik vraag: "Welk woord is nu het verdachtst?" Drie woorden hebben dezelfde score.
Het programma kreeg nergens de regel "klik is verdacht". Het kwam uit de tien voorbeelden.
-->

---
clicks: 1
---

# Wat is de score van "morgen" na alle tien?

<Keuze :opties="['2', '-2', '0', '-1']" :goed="1" />

<!--
CONTROLE 1 (0:21 tot 0:22). Doel 2. Iedereen antwoordt op het wisbordje. Antwoord: B.
"morgen" staat in twee gewone berichten ("ben je er morgen op school", "wat is de opdracht voor morgen"): twee keer -1 is -2.
Wie A kiest, telt twee keer, maar vergeet dat gewone berichten het getal omlaag halen. Wie C kiest, ziet alleen het eindbeeld "je" en leest de balk verkeerd. Wie D kiest, telt maar één bericht mee.
Heeft minder dan 80% het goed, dan ga ik op slide 9 terug naar klik 6 en 9, nu met het woord "morgen" gemarkeerd.
-->

---
clicks: 3
---

# Zo staat het in Python

```python {all|1-7|9-13}{lines:true}
def leer(voorbeelden):
    scores = {}
    for voorbeeld in voorbeelden:
        punt = voorbeeld["punt"]
        for woord in voorbeeld["tekst"].split():
            scores[woord] = scores.get(woord, 0) + punt
    return scores

def beoordeel(bericht, scores):
    totaal = 0
    for woord in bericht.split():
        totaal = totaal + scores.get(woord, 0)
    return totaal
```

<!--
UITLEG stap 3 (0:22 tot 0:24). Eén nieuw idee: leer en beoordeel zijn twee aparte functies.
De voorbeelden vormen een lijst met dictionaries (D1.17): {"tekst": "gratis prijs claim nu", "punt": 1}. Punt is 1 voor spam en -1 voor gewoon.
split() knipt een tekst in een lijst woorden. Regel 6 is het telpatroon van de ophaalvraag: get met standaardwaarde 0, erbij het punt (regel 4 haalt het uit het voorbeeld).
Klik 2: regel 1 tot 7 is leren. Klik 3: regel 9 tot 13 is beoordelen: som van de scores van de woorden. Een woord dat het programma niet kent (get geeft 0) telt niet mee.
Ik loop de code regel voor regel na en zeg de waarden hardop; de leerlingen hoeven niet te typen (werkblad opdracht 5 doet dat). Haakt iemand af, dan ga ik terug naar slide 9 en wijs ik aan welk woord in de code `woord` is.
-->

---
clicks: 8
---

# Een bericht beoordelen: scores optellen

<Beoordeel bericht="klik hier voor gratis muziek" :scores="{ klik: 3, hier: 3, voor: -1, gratis: 1, muziek: 0 }" :echt="true" />

<!--
VOORDOEN, hardop denken (0:24 tot 0:27). Eén klik per denkstap. Dit zeg ik:
Klik 1: "Eerste woord: klik. Dat kent het programma: score 3."
Klik 2: "Hier: ook 3."
Klik 3: "Voor: dit stond in een gewoon bericht, score min 1."
Klik 4: "Gratis: 1. Het staat in spam én in het koffiebericht."
Klik 5: "Muziek: dat woord stond nergens in de voorbeelden. Score 0. Het programma weet er niets van."
Klik 6: "Nu optellen: 3 plus 3 min 1 plus 1 plus 0 is 6."
Klik 7: "Groter dan 0, dus: spam."
Klik 8: "En het klopt. Dit bericht stond niet bij de voorbeelden: het programma heeft iets nieuws goed gedaan."
Vanaf klik 3 laat ik de klas de score hardop noemen voordat ik klik.
-->

---
clicks: 8
---

# Dit programma maakt ook fouten

<Beoordeel bericht="ik ben nu thuis" :scores="{ ik: 0, ben: -1, nu: 3, thuis: 0 }" :scores2="{ ik: -1, ben: -1, nu: 1, thuis: 0 }" :echt="false" />

<!--
VOORDOEN deel 2 (0:27 tot 0:30). Ik zeg eerlijk dat het programma niet perfect is.
Klik 1 tot 4: ik, ben, nu, thuis: 0, -1, 3, 0. "Nu" is 3 omdat het vaak in spam stond.
Klik 5: som is 2. Klik 6: groter dan 0, dus spam. Klik 7: maar dit is een gewoon bericht: fout.
De klas let op het woord nu in de som. Ik vraag: "Wat ging mis?" Een leerling legt het uit. Het woord nu staat in de voorbeelden vooral in spam. Het programma kent alleen die tien voorbeelden.
Klik 8: "Wat doen we? Niet een regel schrijven. Meer voorbeelden geven." Twee gewone berichten erbij (ik kom nu naar huis; bel me nu even): nu zakt van 3 naar 1 en ik en ben worden negatief. Som -1: geen spam, klopt nu.
Ik zeg: "Hetzelfde programma, andere voorbeelden, ander gedrag. Niemand heeft een regel aangepast." Waarom het misgaat en hoe je dat meet, komt in I2.4. Hier merk ik alleen op: de kwaliteit hangt af van de voorbeelden.
-->

---
clicks: 1
---

# Wat is de som van "kun je morgen even bellen"?

Scores: kun −1, je 0, morgen −2, even −1, bellen −1

<Keuze :opties="['-1', '0', '5', '-5']" :goed="3" />

<!--
CONTROLE 2 (0:30 tot 0:31). Doel 3. Iedereen antwoordt op het wisbordje. Antwoord: D. Per woord: kun -1, je 0, morgen -2, even -1, bellen -1. Totaal -5. Dus geen spam.
Wie C kiest, vergeet de minnen. Wie B kiest, telt alleen "je". Wie A kiest, pakt één woord.
Heeft minder dan 80% het goed, dan schrijf ik op het bord per woord de score op en tel ik die op, met slide 9 erbij, voordat ik verderga.
-->

---
clicks: 1
---

# Spammers schrijven "bitcoin". Wat doet het lerende programma?

<Keuze :opties="['Een mens schrijft een regel, anders blijft het onbekend', 'Het programma leert het zodra er voorbeelden met dat woord zijn', 'Het programma loopt vast', 'Het programma raadt het zelf']" :goed="1" />

<!--
CONTROLE 3 (0:31 tot 0:32). Doel 1. Iedereen antwoordt op het wisbordje. Antwoord: B.
Wie A kiest, denkt aan een programma met vaste regels: bij leren schrijft niemand de regel, er komen nieuwe voorbeelden bij.
Wie C kiest, vergeet dat een onbekend woord score 0 geeft en geen fout. Wie D kiest, denkt dat het programma gokt: het kent het woord pas na voorbeelden.
Ik benadruk: "leert zodra er voorbeelden zijn" betekent ook dat iemand die voorbeelden moet labelen. Dat werk verdwijnt niet.
Heeft minder dan 80% het goed, dan laat ik slide 8 en 9 nog één keer zien, met "wie schrijft de regel?" als vraag.
-->

---
clicks: 1
---

# Samen: opdracht 1 op het werkblad

Reken de scores uit bij vier berichten.

<div v-click>

Alleen: wat is de som van "gratis koffie"? Schrijf het getal op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING (0:32 tot 0:37). Ik deel nu het werkblad uit, niet eerder: bovenaan staat hoe het leren werkt. Opdracht 1 heeft vier korte voorbeelden (twee spam, twee gewoon). Bij elk woord hoort een score.
Ik doe "win" en "gratis" voor op het bord (gratis: +1, +1, -1 is 1). "Kom" en "morgen" doen we samen op wisbordjes; ik help met een vraag ("In welke berichten staat 'kom', en met welk punt?"), niet met het antwoord. "Koffie" doet iedereen alleen.
Daarna doen we het bericht "klik hier voor prijs" samen (3). Dan klik ik en schrijft iedereen de som van "gratis koffie" op het wisbordje. Antwoord: 0 (gratis +1, koffie -1).
CONTROLE 4 (0:36): wie dit kan, mag door naar zelfstandig werken. Bij som 0 vraag ik: "Spam of niet?" De grens is "groter dan 0", dus niet spam. Een andere grens geeft ander gedrag.
Heeft minder dan 80% het goed, dan maken we opdracht 1 samen af. Pas daarna laat ik de klas los.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: opdracht 2a, 2b en 3
- Vwo: opdracht 2, 4a en 4b
- Alleen, eerst twee minuten zonder hulp
- Vast? Eerst je buur, dan ik

Klaar? Opdracht 5. Thuis havo: 2c en 2d. Thuis vwo: 4c tot en met 4e.

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:45). Begin pas als controle 1 tot 4 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik), het werk (ik kijk mee; wat niet af is doe je thuis) en klaar (opdracht 5).
Wie bij een controle een fout had, werkt eerst met mij aan opdracht 1. Daarna loop ik rond en vraag ik "Hoe controleer je dat?".
Havo: opdracht 2a en 2b (6 min) en 3 (2 min); 2c en 2d zijn huiswerk. Vwo: opdracht 2 (5 min) en 4a en 4b (3 min); 4c tot en met 4e zijn huiswerk. Alles op papier. Opdracht 5 is extra en vraagt een computer.
-->

---

# Wat neem je mee uit deze les?

1. Wat is het verschil tussen een regel en leren?
2. Wat is de score van een woord dat in drie spamberichten en in één gewoon bericht staat?
3. Waarom doet het programma anders bij andere voorbeelden?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 Een regel schrijft een mens; bij leren haalt het programma de scores uit voorbeelden met het goede antwoord. 2 3 - 1 = 2. 3 De scores worden uit de voorbeelden uitgerekend, dus andere voorbeelden geven andere scores.
Na de les noteer ik per antwoord het percentage. Ik sorteer de briefjes op vraag 3: die bepaalt of ik I2.2 start met de vraag "wat verandert er als de voorbeelden veranderen?".
-->

---
layout: end
---

# Hoe leert het met getallen?

Volgende les: een lijn door punten

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op I2.2: bij woorden telden we. Hoe leer je bij getallen, bijvoorbeeld de prijs van een tweedehandsfiets? Een lijn door punten. Die getallen zoek je door te proberen, niet door te tellen. Ik zeg: "De scores van vandaag zijn de dingen die het programma leert. Volgende les heten zulke getallen knoppen: je draait eraan tot het klopt."
-->
