---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "I2.1 Regels schrijven of laten leren"
info: Informatica havo/vwo, keuzethema I Cognitive computing, subdomein I2 Kenmerken.
layout: cover
transition: slide-left
---

# Regels of leren?

Een spamfilter op twee manieren

<!--
Les I2.1. Vorige les: I1.2 Waarnemen, leren, redeneren, handelen. Volgende les: I2.2 Leren van voorbeelden: een lijn door punten.
Klaarleggen: wisbordjes en stiften, kladpapier, werkblad I2.1 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Welk proces verandert wat een systeem weet?

<Keuze :opties="['Waarnemen', 'Leren', 'Redeneren', 'Handelen']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit I1.2. Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna klikken. Antwoord: B.
Wie C kiest, verwart wat het systeem weet met wat het ermee besluit. Wie A kiest, kijkt naar wat binnenkomt, niet naar wat het systeem onthoudt.
Zeg: "Vandaag gaan we leren echt bouwen, met een spamfilter."
Mondelinge vraag uit een eerdere unit (I1.1): "Welke vraag stelden we om te beoordelen of gedrag intelligent is?" Goed: "Wat doet het systeem bij iets nieuws?" Naamstokje, minstens drie seconden wachten, een tweede leerling herhaalt het antwoord in eigen woorden. Zeg erbij: "Vandaag krijgen we zulke nieuwe berichten."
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
VOORKENNIS (0:02 tot 0:04). Ophalen uit D1.16: een dictionary bijwerken met get en een standaardwaarde. Wisbordjes. Antwoord: A.
Wie B kiest, ziet de tweede regel over het hoofd. Wie C kiest, kent get met standaardwaarde nog niet: laat zien dat get("klik", 0) nul geeft als het woord er niet staat.
Zeg erbij: "Dit patroon gebruiken we zo om woorden te tellen."
Minder dan 80% goed: nog één voorbeeld op het bord met een ander woord, voor ik verder ga.
Wie B of C kiest, kan een dictionary-update nog niet naspelen: loop de drie regels samen na met de waarden hardop.
-->

---

# Hoe leert een computer? Dat zoeken we uit

- I2.1: regel of leren uit voorbeelden
- I2.2 en I2.3: lijn en netwerk
- I2.4: testen of het leren werkt
- I2.5 tot I2.7: taal, grenzen, belonen

<!--
OVERZICHT (binnen de vier minuten van de opener, een halve minuut). Ik klik niet. De voorstructurering van de unit: wat levert hij op en hoe hangen de lessen samen.
Zeg: "Deze unit gaat over één vraag: hoe leert een computer? Vandaag begin je met woorden tellen. Daarna leert hij met getallen, eerst met een lijn en dan met een netwerk, en daarna kijken we of wat hij leert ook klopt. Aan het eind kijken we naar taalmodellen, naar de grenzen van AI en naar leren door belonen."
-->

---

# Schrijf één regel die spam herkent

<div class="cols-2" style="font-size: 22px; margin-top: 18px; line-height: 1.5">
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
ONTDEKKEN (0:04 tot 0:08). Jij bent spamfilter-ontwikkelaar. Eén minuut stil, alleen of in tweetallen: schrijf één regel op papier, in de vorm "als het bericht … bevat, dan spam". Eén regel, niet meer.
Loop rond. Verwacht: "gratis", "klik", "nu", "prijs". Wie een slimme regel heeft met twee woorden: prima, dat telt als één regel.
Daarna lees ik twee regels voor. Vraag: "Klopt je regel bij alle tien de berichten?" Let op het woord gratis: het staat in spam én in de koffieregel.
Nog niet verklappen wat er volgt: de volgende slide laat zien hoe je regel bij nieuwe berichten werkt.
-->

---
clicks: 6
---

# Hoe goed is jouw regel bij nieuwe berichten?

<Berichten :rijen="[{ tekst: 'klik hier voor gratis muziek', spam: true }, { tekst: 'kun je morgen even bellen', spam: false }, { tekst: 'gratis kaartjes voor het concert', spam: false }, { tekst: 'claim nu je gratis prijs', spam: true }, { tekst: 'ik ben nu thuis', spam: false }, { tekst: 'je hebt een pakket gewonnen', spam: true }]" />

<!--
ONTDEKKEN (0:08 tot 0:13). Eerst: iedereen past zijn eigen regel toe op de zes berichten en schrijft op wat zijn regel zegt (spam of niet). Pas dan klik ik per bericht het goede antwoord.
Daarna wisbordje: hoeveel van de zes had jouw regel goed? Ik turf op het bord: 6, 5, 4 of minder.
Ter vergelijking: de regel "bevat gratis" heeft er 4 van 6. Hij vangt bericht 1 en 4, maar vlagt het concert (3) en mist de gewonnen pakket (6).
Waarop let de klas: welke berichten haar eigen regel fout heeft. Een leerling zegt waarom één regel niet genoeg is.
Vragen die helpen: "Welke regel zou je erbij schrijven? En de volgende maand, als spammers een nieuw woord kiezen?" Laat de klas voelen: een regel moet steeds door een mens worden aangepast.
Dan de kernvraag, zonder uit te leggen: "Welk woord vinden jullie het verdachtst? Hoe weet je dat?" Ik wil horen: "ik zie het vaak in spam en niet in gewone berichten", dus tellen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen: het verschil in twee zinnen
- Uitrekenen: de score van een woord
- Beoordelen: som en besluit opschrijven

</Stagger>

<!--
DOELEN (0:13 tot 0:14). Na de ontdekking, zodat het tellen niet vooraf wordt verklapt.
Waarom dit ertoe doet: bijna elk AI-systeem dat je tegenkomt werkt zo: niet de regels schrijven, maar voorbeelden geven. Dat is het grote verschil met een gewoon programma.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Doel 1 komt terug bij controle 3 en in het exit-ticket, doel 2 bij controle 1, doel 3 bij controle 2.
-->

---
clicks: 1
class: cols-2-slide
---

# Een regel schrijf je, scores laat je leren

<div class="cols-2">
<div>

**Regel**

Een mens bedenkt hem en past hem aan.

</div>
<div v-click>

**Leren**

Het programma haalt de scores uit voorbeelden met het goede antwoord.

</div>
</div>

<!--
UITLEG stap 1 (0:14 tot 0:16). Eén nieuw idee: twee manieren om gedrag te krijgen.
Links, voor de klik: "Wat hebben jullie net gedaan?" Een regel geschreven. Wie moet hem aanpassen als spammers veranderen? Een mens.
Rechts: wat jullie bedachten bij de kernvraag ("ik zie het vaak in spam"): dat is tellen. Het programma doet het voor elk woord, in elk voorbeeld.
Voorbeelden met het goede antwoord erbij zijn de brandstof: zonder die labels weet het programma niet wat spam is.
Bewust nog niet: hoe goed het leert en waarom het soms misgaat (I2.4). Hier alleen het idee.
-->

---
clicks: 10
---

# Elk voorbeeld verandert de scores

<WoordScores />

<!--
UITLEG stap 2 (0:16 tot 0:21). Eén nieuw idee: een score per woord. Spam telt +1 voor elk woord erin, gewoon telt -1.
Eerst voorspellen: bij klik 1 vraag ik "welke woorden gaan omhoog?" Dan klikken. De klas let op de score van gratis: bij klik 7 zakt die. Een leerling verklaart waarom. Per klik leg ik uit wat er gebeurt.
Klik 1 en 2: gratis en nu stijgen. Klik 3 en 4: klik en hier komen erbij, nu stijgt naar vier. Klik 5: gewonnen, hebt, hier. Spam klaar.
Klik 6: het eerste gewone bericht: je, morgen gaan omlaag. Klik 7: gratis gaat terug van 2 naar 1, want het staat ook in een gewoon bericht. Dit is het mooie moment: de koffieregel.
Klik 8: nu zakt van 4 naar 3. Klik 9 en 10: morgen en is en de zakken.
Eindstand: nu 3, klik 3, hier 3, claim 2, prijs 2, gratis 1, je 0, morgen -2, is -2, de -3. Vraag: "Welk woord is nu het verdachtst?" Drie woorden gelijk.
Het programma kreeg nergens de regel "klik is verdacht". Het kwam uit de tien voorbeelden.
-->

---
clicks: 1
---

# Wat is de score van "morgen" na alle tien?

<Keuze :opties="['2', '-2', '0', '-1']" :goed="1" />

<!--
CONTROLE 1 (0:21 tot 0:22). Doel 2. Wisbordjes. Antwoord: B.
"morgen" staat in twee gewone berichten ("ben je er morgen op school", "wat is de opdracht voor morgen"): twee keer -1 is -2.
Wie A kiest, telt twee keer maar vergeet dat gewone berichten het getal omlaag halen. Wie C kiest, ziet alleen het eindbeeld "je" en leest de balk verkeerd. Wie D telt maar één bericht.
Minder dan 80% goed: slide 9 terug naar klik 6 en 9, nu met het woord "morgen" gemarkeerd.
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
Voorbeelden zijn een lijst dictionaries (D1.17): {"tekst": "gratis prijs claim nu", "punt": 1}. Punt is 1 voor spam en -1 voor gewoon.
split() knipt een tekst in een lijst woorden. Regel 6 is het telpatroon van de retrievalvraag: get met standaardwaarde 0, erbij het punt (regel 4 haalt het uit het voorbeeld).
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
Klik 4: "Gratis: 1. Het staat in spam én in de koffieregel, dus netjes in het midden."
Klik 5: "Muziek: dat woord stond nergens in de voorbeelden. Score 0. Het programma weet er niets van."
Klik 6: "Nu optellen: 3 plus 3 min 1 plus 1 plus 0 is 6."
Klik 7: "Groter dan 0, dus: spam."
Klik 8: "En het klopt. Dit bericht stond niet bij de voorbeelden: het programma heeft iets nieuws goed gedaan."
Vanaf klik 3 laat ik de klas de score hardop noemen vóór ik klik.
-->

---
clicks: 8
---

# Dit programma maakt ook fouten

<Beoordeel bericht="ik ben nu thuis" :scores="{ ik: 0, ben: -1, nu: 3, thuis: 0 }" :scores2="{ ik: -1, ben: -1, nu: 1, thuis: 0 }" :echt="false" />

<!--
VOORDOEN deel 2 (0:27 tot 0:30). Eerlijk: het programma is niet perfect.
Klik 1 tot 4: ik, ben, nu, thuis: 0, -1, 3, 0. "Nu" is 3 omdat het vaak in spam stond.
Klik 5: som is 2. Klik 6: groter dan 0, dus spam. Klik 7: maar dit is een gewoon bericht: fout.
De klas let op het woord nu in de som. Vraag: "Wat ging mis?" Een leerling verklaart het. Het woord nu staat in de voorbeelden vooral in spam. Het programma kent alleen die tien voorbeelden.
Klik 8: "Wat doen we? Niet een regel schrijven. Meer voorbeelden geven." Twee gewone berichten erbij (ik kom nu naar huis; bel me nu even): nu zakt van 3 naar 1 en ik en ben worden negatief. Som -1: geen spam, klopt nu.
Zeg: "Hetzelfde programma, andere voorbeelden, ander gedrag. Niemand heeft een regel aangepast." Waarom het misgaat en hoe je dat meet is I2.4. Hier alleen opmerken: de kwaliteit hangt af van de voorbeelden.
-->

---
clicks: 1
---

# Wat is de score van "kun je morgen even bellen"?

<Keuze :opties="['-1', '0', '5', '-5']" :goed="3" />

<!--
CONTROLE 2 (0:30 tot 0:31). Doel 3. Wisbordjes. Antwoord: D. Per woord: kun -1, je 0, morgen -2, even -1, bellen -1. Totaal -5. Dus geen spam.
Wie C kiest, vergeet de minnen. Wie B telt alleen "je". Wie A pakt één woord.
Minder dan 80% goed: op het bord per woord opschrijven en optellen, met slide 9 erbij, voor ik verder ga.
-->

---
clicks: 1
---

# Spammers gaan het woord "bitcoin" gebruiken. Wat nu?

<Keuze :opties="['Een mens schrijft een regel, anders blijft het onbekend', 'Het programma leert het zodra er voorbeelden met dat woord zijn', 'Het programma loopt vast', 'Het programma raadt het zelf']" :goed="1" />

<!--
CONTROLE 3 (0:31 tot 0:32). Doel 1. Wisbordjes. Antwoord: B.
Wie A kiest, denkt aan een programma met vaste regels: bij leren schrijft niemand de regel, er komen nieuwe voorbeelden bij.
Wie C kiest: een onbekend woord geeft score 0, geen fout. Wie D kiest, denkt dat het programma gokt: het kent het woord pas na voorbeelden.
Let op: "leert zodra er voorbeelden zijn" betekent ook dat iemand die voorbeelden moet labelen. Dat werk verdwijnt niet.
Minder dan 80% goed: slide 8 en 9 nog één keer, met "wie schrijft de regel?" als vraag.
-->

---
clicks: 1
---

# Samen: opdracht 1 op het werkblad

Vier voorbeelden, scores uitrekenen.

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Alleen: wat is de score van "gratis koffie"? Schrijf het getal op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING (0:32 tot 0:37). Opdracht 1: vier korte voorbeelden (twee spam, twee gewoon). Score per woord.
Ik doe "win" en "gratis" voor op het bord (gratis: +1, +1, -1 is 1). Wij doen "kom" en "morgen" in tweetallen. Jij doet "koffie" alleen.
Daarna het bericht "klik hier voor prijs" samen (3), dan klik: wisbordje met de score van "gratis koffie". Antwoord: 0 (gratis +1, koffie -1).
CONTROLE 4 (0:36): wie dit kan, mag door naar zelfstandig werken. Bij score 0 vraag ik: "Spam of niet?" De grens is "groter dan 0", dus niet spam. Een andere grens geeft ander gedrag.
Minder dan 80% goed: opdracht 1 samen afmaken, dan pas loslaten.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2 en 3
- Vwo: opdracht 2 en 4
- Alleen. Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 5. Ik kijk mee.

</div>

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:37 tot 0:45). Alleen starten als controle 1 tot 4 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 5).
Wie bij een controle fout had, werkt eerst met mij aan opdracht 1. Daarna loop ik rond en vraag ik "Hoe controleer je dat?".
Havo: opdracht 2 (6 min) en 3 (2 min). Vwo: opdracht 2 (5 min) en 4a (3 min); 4b en 4c zijn huiswerk. Alles op papier. Opdracht 5 is huiswerk met computer.
-->

---

# Laat zien wat je meeneemt

1. Wat is het verschil tussen een regel en leren?
2. Wat is de score van een woord dat in 3 spamberichten en 1 gewoon bericht staat?
3. Waarom geeft een ander voorbeeldenlijstje ander gedrag?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 Een regel schrijft een mens; bij leren haalt het programma de scores uit voorbeelden met het goede antwoord. 2 3 - 1 = 2. 3 De scores worden uit de voorbeelden uitgerekend, dus andere voorbeelden geven andere scores.
Na de les noteer ik per antwoord het percentage. Ik sorteer de briefjes op vraag 3: die bepaalt of ik I2.2 start met de vraag "wat verandert er als de voorbeelden veranderen?".
-->

---
layout: end
---

# Hoe leert het met getallen?

Volgende les: een lijn door punten

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op I2.2: bij woorden telden we. Hoe leer je bij getallen, bijvoorbeeld de prijs van een tweedehandsfiets? Een lijn door punten. Die getallen zoek je door te proberen, niet door te tellen. Zeg: "De scores van vandaag zijn de dingen die het programma leert. Volgende les heten zulke getallen knoppen: je draait eraan tot het klopt."
-->
