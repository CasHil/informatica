---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "R1.5 Hoe gevoelig is een model?"
info: Informatica vwo, keuzethema R Computational science, subdomein R1 Modelleren.
layout: cover
---

# Hoe gevoelig is een model?

Welke meetfout doet het meeste kwaad?

<!--
Les R1.5 (alleen vwo). Vorige les in het thema: R1.4 (toeval in een model). Daarna volgt het thema met de simulaties van R2.
Ik leg klaar: wisbordjes en stiften, werkblad R1.5 (één per leerling), exit-tickets. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
-->

---
clicks: 1
---

# Wat is n na drie dagen?

```python
n = 10
for dag in range(3):
    n = n + 0.5 * n
```

<Keuze :opties="['15', '22,5', '33,75', '25']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.8 (for met range) en R1.2 en R1.3: n is de toestand, de regel in de lus is de modelregel, elke ronde is één dag.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: C. 10, dan 15, dan 22,5, dan 33,75. Wie A kiest, telt maar één dag. Wie B kiest, telt twee dagen. Wie D kiest, telt 0,5 keer 10 drie keer erbij op (er staat n erin).
Vervolgvraag: "Wat is de groei per dag hier?" 0,5, dus 50% van wat er al is.
Tweede vraag mondeling, uit C4.3, aan een leerling die ik met een naamstokje kies: "Is 0.1 + 0.2 == 0.3 in Python waar?" (nee, kommagetallen zijn benaderingen). Een tweede leerling herhaalt het antwoord. Ik heb dat straks nodig bij het afronden van de percentages.
-->

---

# Een vijver vol algen

```python
def simuleer(start, groei, maximum, dagen):
    n = start
    for dag in range(dagen):
        n = n + groei * n * (1 - n / maximum)
    return n
```

`n` is het aantal algen. Hoe voller, hoe minder groei.

`simuleer(10, 0.5, 1000, 12)` geeft 656,05. Eén meting is **10% te hoog**. Welke fout telt het zwaarst?

**A** start 11, **B** groei 0,55, **C** maximum 1100

<!--
ONTDEKKEN (0:03 tot 0:06). Het model is gegeven, niemand hoeft het te bouwen. Ik geef twee zinnen uitleg: "Elke dag komt er groei bij. Hoe voller de vijver, hoe minder: bij n gelijk aan maximum is de groei nul."
Daarna de vraag. Iedereen schrijft A, B of C op het wisbordje en houdt het op mijn teken tegelijk omhoog. Dit is een voorspelling, nog geen controle: ik tel de letters en schrijf ze op het bord.
Ik zeg nog niets over de uitkomst. Ik vraag een leerling met B en een met A om in één zin te zeggen waarom.
-->

---
clicks: 4
---

# Probeer het: 10% hoger, wat verandert er?

<Gevoeligheid />

<!--
ONTDEKKEN (0:06 tot 0:11). Eén klik per instelling. Voordat ik klik, vraag ik: "Hoeveel procent denken jullie dat het antwoord verandert?" Een paar leerlingen noemen een getal.
Bij klik 1: start +10% geeft maar +4,3%. Bij klik 2: groei +10% geeft +18,2%. Bij klik 3: maximum +10% geeft +5,1%. Bij klik 4: de volgorde.
Vragen die helpen: "Waarom is het antwoord bij start niet 10% hoger?" (de vijver remt af bij het maximum) "Wat valt je op bij de groei?" (de uitkomst verandert méér dan 10%).
De klas let hierop: welke balk het hoogst is. Een leerling verklaart waarom start maar 4,3% geeft.
Ik zeg de naam nog niet. Ik vergelijk met de stemming van net: wie had B?
-->

---
layout: statement
build: words
---

# Gevoeligheid: hoeveel <Marker>verandert</Marker> de uitkomst bij 10% meer?

<!--
ONTDEKKEN (0:11). De ontdekking krijgt een naam. Gevoeligheid is de verandering van de uitkomst in procenten, als je één instelling van het model 10% verandert.
Een model heeft instellingen die je meet of schat (R1.1): ze staan tussen de haakjes van simuleer. Een instelling die je niet precies weet, is een aanname met een marge.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De gevoeligheid in procenten uitrekenen
- De gevoeligste instelling op één dag aanwijzen
- De uitkomst als bereik opschrijven

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug. Waarom: een model rekent met getallen die je meet of schat. Wie weet welk getal er toe doet, weet waar nauwkeurig meten zich loont, en hoe zeker de uitkomst echt is.
Elk doel komt terug: doel 1 bij controle 1, 2 en 6, doel 2 bij controle 3, 4 en 6, doel 3 bij controle 5 en in het exit-ticket.
-->

---
clicks: 4
---

# Verander één ding en vergelijk

<script setup>
const code = `basis = simuleer(10, 0.5, 1000, 12)
nieuw = simuleer(10, 0.55, 1000, 12)
pct = (nieuw - basis) / basis * 100
print(round(pct, 1))`
const stappen = [
  { regel: 1, vars: { basis: 656.05 }, zeg: 'Eerst draai ik het model met de gemeten waarden. Daarmee vergelijk ik straks.' },
  { regel: 2, vars: { nieuw: 775.27 }, zeg: 'Nu alleen de groei 10% hoger: 0,55. De rest laat ik precies zo.' },
  { regel: 3, vars: { pct: 18.17 }, zeg: 'Hoeveel meer is het? Ik deel het verschil door de basis en doe het keer 100: dat geeft procenten.' },
  { regel: 4, uit: '18.2', zeg: 'Afgerond op één decimaal. Groei 10% hoger geeft 18,2% meer algen.' },
]
</script>

<CodeSpoor :code="code" :stappen="stappen" />

<!--
UITLEG stap 1, VOORDOEN (hardop denken) en CONTROLE 1 (0:12 tot 0:15). Eén nieuw idee: het recept voor één meting. Eén klik per stap. Ik loop de code regel voor regel na en zeg de waarden hardop. Haakt iemand af, dan laat ik de balk van slide 4 weer zien en ga ik een klik terug.
Bij klik 1 zeg ik: "Eerst draai ik het model met de gemeten waarden. Dat is mijn basis: 656."
Bij klik 4 zeg ik: "Afgerond: 18,2. Groei 10% hoger geeft 18,2% meer algen."
Bij klik 2 zeg ik: "Ik verander maar één getal. Als ik er twee verander, weet ik niet meer wat welk effect deed."
Bij klik 3 zeg ik: "Ik deel door de basis, niet door de nieuwe uitkomst. Het gaat om hoeveel het verandert ten opzichte van waar ik begon."
Na klik 4 laat ik zien dat dit dezelfde 18,2 is als net in de grafiek. Wisbordvraag (controle 1, doel 1): "Een model geeft met de gewone waarden 400, en met 10% hogere groei 460. Is 460 de basis, ja of nee?" Goed is nee: 400 is de basis, 460 is de uitkomst na de verandering.
-->

---
clicks: 1
---

# De uitkomst gaat van 200 naar 230. Hoeveel procent hoger?

<Keuze :opties="['15%', '30%', '30', '115%']" :goed="0" />

<!--
CONTROLE 2 (0:15 tot 0:17). Doel 1. Alle wisbordjes gaan tegelijk omhoog. (230 min 200) gedeeld door 200, keer 100 is 15%.
Wie B kiest, vergeet te delen door de basis (30 is het verschil, geen percentage). Wie C schrijft het verschil op zonder procent. Wie D deelt de nieuwe uitkomst door de oude: 230 gedeeld door 200 is 1,15.
Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld op het bord (100 naar 120) voordat ik verderga.
-->

---
clicks: 3
---

# Zet ze op volgorde van invloed

<Stagger :at="1">

- groei: 18,2%
- maximum: 5,1%
- start: 4,3%

</Stagger>

Het min-teken laat je weg: het gaat om de grootte.

<!--
UITLEG stap 2 (0:17 tot 0:18). Eén nieuw idee: rangschikken en gebruiken. De gevoeligste instelling staat bovenaan: die meet je het nauwkeurigst, want een kleine fout daar telt het zwaarst.
Een negatief percentage (instelling lager, uitkomst lager) is even gevoelig als een positief: groei 10% lager geeft 19,9% minder. Een daling zie je straks bij opdracht 1c.
Ik vraag: "En de laatste? Waarom hoef je start niet zo nauwkeurig te meten?" Antwoord: een fout daar telt veel minder.
-->

---
clicks: 1
---

# Een kraam: wat meet je het eerst nauwkeuriger?

Elk getal is om de beurt 10% hoger gezet.

<Keuze :opties="['prijs: winst +6%', 'klanten: winst +8%', 'huur: winst −12%', 'maakt niet uit']" :goed="2" />

<!--
CONTROLE 3 (0:18 tot 0:20). Doel 2. Alle wisbordjes gaan tegelijk omhoog. Goed: C, want 12 is het grootst. Het min-teken zegt alleen de richting.
Wie B kiest, vergeet dat het min-teken niet telt voor de volgorde. Wie A kiest, neemt de eerste. Wie D denkt dat elke fout even zwaar telt: dan ga ik terug naar de grafiek van slide 4.
Ik zeg erbij: in de vijver geldt de volgorde voor dag 12. Dat de dag ertoe doet, ontdekken we nu.
-->

---

# En als je na 30 dagen kijkt?

Welke instelling is dan het gevoeligst? Zeg je gok tegen je buur.

<!--
UITLEG stap 3 (0:20 tot 0:21). Eerst voorspelt de klas, dan kijken we. Geen wisbordje: twee of drie leerlingen noemen hun gok met de reden.
Verwacht: groei, want dat was het net. Of maximum, omdat de vijver dan vol is.
-->

---
clicks: 4
---

# Na 30 dagen is de vijver vol

<Gevoeligheid :stappen="30" />

<!--
UITLEG stap 3 (0:21 tot 0:23). Eén klik per instelling. Bij klik 1: start +10%, bijna geen verschil. Bij klik 2: groei +10%, ook geen verschil. Bij klik 3: maximum +10%, precies 10% meer.
Ik zeg: "Het antwoord is een eigenschap van de vraag. Wat gevoelig is op dag 12, is dat op dag 30 niet. De vijver zit dan vol bij het maximum, wat de start of de groei ook was."
Bij klik 4: de volgorde. Alleen maximum telt nog.
-->

---
clicks: 1
---

# Je voorspelt de algen op dag 60. Wat meet je goed?

<Keuze :opties="['start', 'groei', 'maximum', 'alle drie even']" :goed="2" />

<!--
CONTROLE 4 (0:23 tot 0:24). Doel 2. Alle wisbordjes gaan tegelijk omhoog. Goed: C. Op dag 60 is de vijver vol, net als op dag 30 (uitkomst 1000, bij maximum 1100 wordt het 1100).
Wie B kiest, plakt het antwoord van dag 12 vast aan de instelling. Dan ga ik terug naar slide 12. Wie D denkt dat alles even zwaar telt.
Heeft minder dan 80% het goed, dan zet ik dag 5 en dag 30 naast elkaar (werkblad opdracht 2).
-->

---
clicks: 3
---

# Weet je groei niet precies? Draai het model twee keer

<Band />

<!--
UITLEG stap 4 (0:24 tot 0:27). Eén nieuw idee: onzekerheid wordt een bereik. De groei is tussen 0,45 en 0,55 gemeten, beste schatting 0,5.
Voordat ik klik, vraag ik: "Wat verwacht je als groei 0,45 is?" Lager. Bij klik 1: 525. Bij klik 2: 775 bij 0,55. Bij klik 3: het bereik: tussen 525 en 775 algen. De klas let hierop: hoe breed het bereik is. Een leerling verklaart waarom een enkel getal te veel belooft.
Ik zeg: "Zeg dus niet: 656, maar zeg: tussen 525 en 775. Eén getal doet alsof je meer weet dan je weet." Kleine fouten in een instelling geven een breed bereik als het model gevoelig is.
Wat ik weglaat: statistiek (kansverdelingen, standaardafwijking). Hier alleen de twee uiterste waarden.
-->

---
clicks: 1
---

# Maximum 900 tot 1100. Welk bereik krijg je op dag 30?

<Keuze :opties="['0 tot 1100', '1000 precies', '656 tot 1000', '900 tot 1100']" :goed="3" />

<!--
CONTROLE 5 (0:27 tot 0:28). Doel 3. Alle wisbordjes gaan tegelijk omhoog. Goed: D. Op dag 30 is de uitkomst gelijk aan het maximum, dus het bereik is het bereik van de instelling.
Wie B kiest, rekent met de beste schatting en geeft geen bereik. Wie C pakt het antwoord van dag 12. Wie A noemt een bereik dat alle tien uitkomsten omvat, wat niets zegt.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 14, klik 3.
-->

---

# Samen: welke instelling telt in de app?

Opdracht 1 op het werkblad: gebruikers per week, met telkens één instelling 10% hoger.

| instelling | uitkomst na 20 weken | verschil |
| --- | --- | --- |
| basis | 3207 | |
| start +10% | 3528 | 10,0% |
| groei +10% | 3870 | ? |
| vertrek +10% | 2974 | ? |

<!--
BEGELEIDE INOEFENING (0:28 tot 0:34) en CONTROLE 6. Nu deel ik het werkblad uit, niet eerder: opdracht 2 verklapt de ontdekking.
Opdracht 1 op het werkblad. 1a (start, 10,0%) doe ik voor op het bord, de klas zegt de stappen. 1b (groei: 20,7%) in tweetallen. 1c (vertrek: min 7,3%) alleen.
Na 1c schrijft de klas op het wisbordje: het percentage van vertrek (min 7,3) en de rangorde (groei, start, vertrek). Dit is CONTROLE 6 voor doel 1 en 2.
Wie het verschil deelt door de nieuwe uitkomst (2974) gebruikt de verkeerde basis. Wie 7,3 zonder min-teken schrijft, is goed voor de rangorde, maar niet voor de richting.
Heeft minder dan 80% het goed, dan doe ik opdracht 1c samen en kort ik het zelfstandig werken in.
-->

---

# Nu jij: werk verder op het werkblad

- Basis: 2 en 3. Verdieping: 2, 4, 5
- Opdracht 2 samen, de rest alleen
- Twee minuten zonder hulp. Vast? Hint, buur
- Klaar? Opdracht 6, dan 7

Thuis basis: 6. Thuis verdieping: 5 afmaken en 6.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Begin pas als controle 5 en 6 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (opdracht 2 in het tweetal dat ik heb samengesteld, bestuurder en navigator wisselen na drie minuten; de rest alleen; de eerste twee minuten zonder hulp), hoe lang (de timer, het opstarten van de computer telt mee), hulp (een hint achter op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 5 of 6 onder de 80% bleef, werkt eerst met mij aan opdracht 1c. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
Opdracht 6 (chaos) is huiswerk, maar mag ook in de les beginnen.
-->

---

# Wat neem je mee uit deze les?

1. De uitkomst gaat van 50 naar 56. Hoeveel procent hoger?
2. Welke telt op dag 30 het zwaarst: start, groei of maximum?
3. Na 12 dagen: 399 algen bij groei 0,4 en 870 bij groei 0,6. De groei ligt ertussen. Wat schrijf je op?

<!--
EXIT-TICKET (0:46 tot 0:50). Ze schrijven het op een briefje met hun naam en leveren dat bij de deur in.
Antwoorden: 1) 12% (6 gedeeld door 50). Doel 1. 2) maximum. Doel 2. 3) Het model draaien met 0,4 en met 0,6 en de uitkomst opschrijven als "tussen ... en ...". Doel 3.
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 3, dan laat ik aan het begin van de volgende les een model twee keer draaien en schrijft de klas de uitkomst als bereik op.
-->

---
layout: end
---

# Meet het gevoeligste getal het nauwkeurigst

Een uitkomst zonder marge is een gok

<!--
AFSLUITING (0:49). Ik zeg: een model is maar zo zeker als zijn instellingen. Welke instelling zou je dus eerst nauwkeurig meten? Ik beloof niets over een volgende les; het thema gaat verder met de simulaties van R2.
-->
