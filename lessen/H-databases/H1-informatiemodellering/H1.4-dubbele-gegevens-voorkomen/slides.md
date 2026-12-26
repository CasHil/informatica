---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H1.4 Normaliseren: dubbele gegevens voorkomen"
info: Informatica havo/vwo, keuzethema H Databases, subdomein H1 Informatiemodellering.
layout: cover
---

# Normaliseren: dubbele gegevens voorkomen

Eén feit, één plek

<!--
Les H1.4. Vorige les: H1.3 (van ER-diagram naar tabellen). Volgende les: H1.5 (een database bouwen met SQL).
Ik leg klaar: wisbordjes en stiften, werkblad H1.4 (één per leerling, met de uitleenlijst erop) en exit-tickets. Alles gaat op papier, dus er zijn vandaag geen computers nodig.
-->

---
clicks: 1
---

# Sam verhuist. Hoeveel rijen pas je aan?

Denk aan de schooldatabase. Sam staat in leerlingen en heeft vier cijfers.

<Keuze :opties="['4', '14', '1', '24']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C5.1: de schooldatabase heeft de gegevens over de leerling op één plek.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: C (1). Alleen de rij van Sam in leerlingen. De cijfers wijzen met een nummer naar die rij.
Wie A kiest, telt de cijfers van Sam en denkt dus dat de woonplaats bij elk cijfer staat. Wie B kiest, denkt aan de grote lijst uit C5.1 (14 regels). Wie D telt alle cijfers.
Tweede vraag mondeling, uit C5.4: "Hoe zet je de gegevens van twee tabellen weer samen in een zoekopdracht?" (met JOIN ... ON: de regel na ON zegt welke rij bij welke rij hoort). Ik heb dat straks nodig bij het teruglezen van een rij.
Daarna zeg ik: "In C5.1 kozen jullie zelf voor losse tabellen. Vorige les eindigde met de vraag hoe je voorkomt dat een feit op twee plekken staat en dat die plekken elkaar tegenspreken. Vandaag zien jullie zelf wat er misgaat en leer je bij elke tabel te beslissen wat erin hoort."
-->

---

# Wat gaat er mis met deze lijst?

<script setup lang="ts">
import { lijst } from './bieb'
</script>

<SplitsSpoor :tabel="lijst" />

Maak opdracht 1a tot en met 1c.

<!--
ONTDEKKEN (0:03 tot 0:08). Werkblad opdracht 1, in tweetallen, vier minuten. De bieb van school houdt de uitleningen bij in één lijst.
Ik zeg: "Drie situaties. Jullie schrijven op wat je moet doen en wat er misgaat." Daarna lees ik ze voor:
a. Mevrouw Bakker wordt de nieuwe mentor van 4H. Hoeveel plekken pas je aan?
b. De bieb koopt Het Vierde Raam van Anna Smid. Nog niemand heeft het geleend. Welke regel schrijf je op?
c. Rij 4 wordt gewist, want het boek is teruggebracht en de lijst wordt opgeruimd. Wat weet je daarna niet meer?
Ik loop rond en noem nog niets over tabellen splitsen of normaliseren. Vragen die helpen: "Wat staat hier steeds opnieuw?" "Wat moet je verzinnen om de regel te kunnen schrijven?"
-->

---
clicks: 3
---

# Dubbele gegevens geven drie soorten fouten

<script setup lang="ts">
import { lijst, rijen4H } from './bieb'
const stappen = [
  {},
  { cellen: rijen4H.map(r => [r, 'mentor']), zeg: 'a. Zes plekken voor één nieuwe mentor. Vergeet je er één, dan spreekt de lijst zichzelf tegen.' },
  { extra: [[11, '?', '?', '?', 'Het Vierde Raam', 'Anna Smid', '?']], zeg: 'b. Je moet een lid en een datum verzinnen, of je laat cellen leeg.' },
  { weg: [3], zeg: 'c. Met rij 4 verdwijnt De Stille Stad en Tim Ouwens uit de lijst. Nergens anders staat het boek.' },
]
</script>

<SplitsSpoor :tabel="lijst" :stappen="stappen" />

<!--
ONTDEKKEN (0:08 tot 0:10). Eerst laat ik de tweetallen horen wat ze hadden (30 seconden), daarna volgt per klik het antwoord.
Klik 1: a. Zes plekken (rijen 1, 2, 5, 8, 9 en 10). Ik vraag: "Wat gebeurt er als je er één vergeet?" Een leerling zegt: de lijst zegt twee dingen tegelijk.
Klik 2: b. Het nieuwe boek past er alleen in als je een lid en een datum verzint.
Klik 3: c. Wissen haalt meer weg dan je bedoelt.
Ik zeg nog niet "anomalie" of "redundantie". Ik vraag: "Alle drie komen door hetzelfde. Waardoor?" Het antwoord: verschillende dingen (lid, klas, boek) staan in één lijst, en gegevens staan dubbel.
-->

---
clicks: 3
---

# Welke kolommen horen bij elkaar?

<script setup lang="ts">
import { lijst, metNamen, metNummers } from './bieb'
const stappen = [
  {},
  { kleur: { nr: 3, datum: 3, lid: 0, klas: 1, mentor: 1, boek: 2, schrijver: 2 } },
  { tabellen: metNamen },
  { tabellen: metNummers, zeg: 'De gekleurde streep onder een kop wijst naar de tabel waar het nummer vandaan komt.' },
]
</script>

<SplitsSpoor :tabel="lijst" :stappen="stappen" />

<!--
ONTDEKKEN (0:10 tot 0:12). De klas voorspelt eerst en kijkt daarna. Klik 0: "Knip de lijst in tabellen waarin niets dubbel staat. Welke kolommen blijven bij elkaar?" De tweetallen zetten op het werkblad dezelfde letter onder kolommen die bij elkaar horen (opdracht 1d), één minuut.
De klas let op welke kolommen bij hetzelfde ding horen en op wat in elke tabel maar één keer staat.
Klik 1: vier groepen: nr en datum (de uitlening zelf), lid, klas en mentor, boek en schrijver. "Klopt dit met jullie letters? Waar verschilt het?"
Klik 2: de lijst is geknipt in vier tabellen. Elk lid, elke klas en elk boek staat één keer. Een leerling legt uit waarom klas en mentor samen een eigen tabel krijgen. Ik vraag: "Bij uitlening 4 staat Noor. Wat als er twee leden Noor heten?" Dan weet je niet welke Noor.
Klik 3: een nummer wijst naar de rij. Dat kennen ze uit C5.1 (verwijzing en primaire sleutel) en H1.2 (een naam kan dubbel zijn, dus de sleutel is een nummer). Dit zijn de tabellen die H1.5 bouwt.
De volgende slide geeft het kernidee een naam.
-->

---
layout: statement
build: words
---

# Elke tabel gaat over <Marker>één soort ding</Marker>

<!--
ONTDEKKEN (0:12). Bijna elke leerling zei dit net in eigen woorden. Ik laat een leerling het herhalen en zeg dan: "Dit knippen heet normaliseren: je zet elk feit op één plek."
Daarna volgen de leerdoelen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Voorspellen wat er misgaat bij dubbele gegevens
- Zeggen bij welk ding elke kolom hoort
- Een lijst knippen in tabellen en teruglezen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na de ontdekking: de klas heeft het idee net zelf gevonden.
Per doel staat een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij de controlemomenten en het exit-ticket op terug.
Waarom dit ertoe doet: een database met dubbele gegevens spreekt zichzelf vroeg of laat tegen. Wie goed normaliseert, hoeft nooit op meer dan één plek iets te wijzigen. Het is ook de controle op je eigen model uit H1.1 tot en met H1.3.
-->

---
layout: default
---

# Dubbele gegevens heten redundantie

Hetzelfde feit staat op meer dan één plek. Dat geeft drie fouten:

- Wijzigen: je vergeet een plek
- Toevoegen: je moet iets verzinnen
- Verwijderen: je raakt iets kwijt

<!--
UITLEG stap 1 (0:13 tot 0:14). Eén nieuw woord: redundantie. De drie fouten kennen ze al van opdracht 1 a, b en c: ik wijs terug naar de letters.
Ik zeg erbij: "In het boek heet zo'n fout een anomalie. Daar vraag ik niet naar."
Gegevens die met opzet dubbel staan, komen hier niet aan bod (werkblad opdracht 7).
-->

---
clicks: 1
---

# Wat weet je niet meer zonder rij 3?

| kaart | film | regisseur |
| --- | --- | --- |
| 1 | Zee | Aarts |
| 2 | Zee | Aarts |
| 3 | Wolk | Bos |
| 4 | Zee | Aarts |

<Keuze :opties="['Niets', 'Dat de film Wolk bestaat, en van wie', 'Wie de regisseur van Zee is', 'Hoeveel kaartjes er zijn']" :goed="1" />

<!--
CONTROLE 1 (0:14 tot 0:16). Doel 1. De klas houdt de wisbordjes tegelijk omhoog. Daarna klik ik.
Goed: B. Wolk en Bos komen alleen in rij 3 voor. Zee en Aarts staan nog in rij 1, 2 en 4.
Wie A kiest, denkt dat wissen alleen dat ene kaartje raakt. Dan ga ik terug naar slide 4, klik 3.
Wie C kiest, haalt door elkaar wat dubbel staat (Zee, Aarts) en wat maar één keer staat (Wolk, Bos).
Wie D kiest, telt kaartjes. Dat kan nog steeds (3 rijen).
Heeft minder dan 80% het goed, dan doe ik nog een voorbeeld op het bord: rij 1 wissen. Wat weet je dan niet meer? (Niets: Zee staat er nog twee keer.)
Controle 1b, mondeling: "In cijfers staat leerling_id = 3 bij vier cijfers. Is dat redundantie, ja of nee?" Goed: nee, want het gegeven over de leerling staat één keer in leerlingen. Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
-->

---
layout: default
---

# Eén cel, één waarde

<script setup lang="ts">
const tabel = { naam: 'spelers', kolommen: ['naam', 'sporten', 'klas'], rijen: [['Sam', 'hockey', '4H'], ['Noor', 'tennis, judo', '4V'], ['Daan', 'voetbal', '4H']] }
const stappen = [{ cellen: [[1, 'sporten']], zeg: 'Hoeveel sporten heeft Noor? En hoe zoek je iedereen die judo doet?' }]
</script>

<SplitsSpoor :tabel="tabel" :stappen="stappen" groot />

<!--
UITLEG stap 2 (0:16 tot 0:17). Eén nieuw idee: in een cel staat één waarde, geen lijstje. De markering ligt op "tennis, judo".
Ik vraag de klas, mondeling: "Hoe zoek je iedereen die judo doet?" Je moet in de tekst zoeken, want de database ziet "tennis, judo" als één waarde.
Ik zeg: "Dit is de eerste regel van normaliseren: één waarde per cel." (Vwo: de officiële naam is eerste normaalvorm, op het werkblad.)
-->

---
clicks: 1
---

# Hoe maak je er één waarde per cel van?

| naam | sporten | klas |
| --- | --- | --- |
| Noor | tennis, judo | 4V |

<Keuze :opties="['De cel breder maken', 'Een puntkomma gebruiken', 'De kolom sporten noemen', 'Noor twee rijen geven']" :goed="3" />

<!--
CONTROLE 2 (0:17 tot 0:19). Doel 3, eerste stap. De klas gebruikt de wisbordjes. Daarna klik ik.
Goed: D. Eén rij voor tennis, één voor judo. Dan staat in elke cel één waarde.
Wie A, B of C kiest, laat de lijst in de cel staan: alleen de opmaak of de naam verandert. Ik vraag: "Staan er nu twee waarden in één cel?"
Na de klik zeg ik: "Klopt. Maar kijk: wat staat er nu twee keer?" (De klas 4V en de naam Noor.) "Dat lossen we met de volgende stap op: elk ding in een eigen tabel."
Heeft minder dan 80% het goed, dan laat ik de tabel van slide 10 opnieuw zien en vraag ik: "Hoe zoek je iedereen die judo doet?"
-->

---
layout: default
---

# Bij welk ding hoort een kolom?

1. Waar gaat één rij over?
2. Test elke kolom: de ... van de ...
3. Klinkt dat gek? Dan een eigen tabel

<!--
UITLEG stap 3 (0:19 tot 0:21). Eén nieuw idee: de test met "de ... van de ...". Een "ding" is wat je in H1.1 een entiteit noemde: elke tabel hoort bij één entiteit. Ik doe het voor met de uitleenlijst van slide 3:
"Waar gaat één rij over? Over een uitlening. De datum van de uitlening: klinkt goed. De mentor van de uitlening? Dat klinkt gek. Het is de mentor van de klas. Dus: eigen tabel, met de klas als sleutel."
Hier komt geen theorie van afhankelijkheden: die staat in opdracht 6 voor vwo.
Twijfelt de klas bij de test (de klas van de uitlening?), dan zeg ik: de klas hoort bij het lid, niet bij de uitlening. Dus ook een eigen tabel.
-->

---
clicks: 1
---

# Welke kolom hoort niet bij de reis?

| reis | bestemming | land | datum |
| --- | --- | --- | --- |
| 1 | Rome | Italië | 2026-03-12 |
| 2 | Parijs | Frankrijk | 2026-04-02 |
| 3 | Rome | Italië | 2026-05-21 |

<Keuze :opties="['land', 'datum', 'bestemming', 'reis']" :goed="0" />

<!--
CONTROLE 3 (0:21 tot 0:23). Doel 2. De klas gebruikt de wisbordjes. Daarna klik ik.
Goed: A. Het land van de reis? Klinkt gek: het is het land van de bestemming. Rome staat twee keer met Italië.
Wie B kiest: de datum van de reis klinkt prima. Wie C kiest: de bestemming van de reis ook. Ik laat ze de test hardop doen.
Wie D kiest: reis is de sleutel, die hoort er altijd bij.
Heeft minder dan 80% het goed, dan testen we samen nog één kolom: "de mentor van de uitlening".
-->

---
clicks: 7
---

# Voorbeeld: pizzabestellingen

<script setup lang="ts">
import { pizza, pizzaTabellen } from './bieb'
const t = pizzaTabellen.map(x => ({ ...x }))
const stappen = [
  {},
  { vet: ['bestel_id'], zeg: 'Waar gaat één rij over? Over één bestelling.' },
  { vet: ['bestel_id', 'klant'], zeg: 'De klant van de bestelling. Klinkt goed.' },
  { vet: ['bestel_id', 'adres'], cellen: [[0, 'adres'], [2, 'adres'], [5, 'adres']], zeg: 'Het adres van de bestelling? Nee: van de klant. Noor staat er drie keer.' },
  { vet: ['bestel_id', 'pizza'], zeg: 'De pizza van de bestelling. Klinkt goed.' },
  { vet: ['bestel_id', 'prijs'], cellen: [[0, 'prijs'], [3, 'prijs'], [4, 'prijs']], zeg: 'De prijs van de bestelling? Nee: van de pizza. Margherita staat er drie keer.' },
  { tabellen: t, zeg: 'Elk ding in een eigen tabel. De bestelling wijst met klant en pizza naar de rest.' },
  { tabellen: t.map((x, i) => ({ ...x, markeer: i === 0 ? [2] : i === 1 ? [0] : [1] })), zeg: 'Controle: bestelling 3 is nog helemaal terug te lezen.' },
]
</script>

<SplitsSpoor :tabel="pizza" :stappen="stappen" groot />

<!--
VOORDOEN (0:23 tot 0:28). Ik denk hardop, met één denkstap per klik. Ik zeg elke keer dezelfde test: "de ... van de bestelling".
Voor klik 1: "Wie het al ziet, schrijft nu de drie tabellen op en kijkt straks na."
Klik 1: "Waar gaat één rij over? Over één bestelling. De sleutel is bestel_id, die is voor elke rij anders."
Klik 2: "De klant van de bestelling. Dat klinkt goed, dus klant blijft."
Klik 3: "Het adres van de bestelling? Hmm. Het is het adres van de klant. En kijk: Noor staat drie keer met hetzelfde adres. Dit hoort niet in deze tabel."
Klik 4: "De pizza van de bestelling. Klinkt goed. Blijft."
Klik 5: "De prijs van de bestelling? Nee, de prijs van de pizza. Margherita staat drie keer met 9. Hoort ook ergens anders."
Klik 6: "Dus drie dingen: bestelling, klant, pizza. Elk een eigen tabel. De klant krijgt zijn adres, de pizza zijn prijs, en de bestelling houdt klant en pizza als verwijzing."
Klik 7: "Nu controleer ik: kan ik bestelling 3 nog helemaal teruglezen? Noor, pizza Salami. Adres uit klanten: Kerkstraat 4. Prijs uit pizzas: 11. Niets verloren, niets dubbel."
Bij klik 7 laat ik de klas de controle meezeggen. Ik gebruik hier geen nummers als sleutel voor klant en pizza en geen klanten met dezelfde naam. Vooraf zeg ik: "In deze lijsten hebben twee verschillende mensen of dingen nooit dezelfde naam. In het echt kies je een nummer, zoals in H1.2." De bieb kreeg op slide 5 al nummers.
-->

---
clicks: 2
---

# Samen: de sportclub

<script setup lang="ts">
import { sportclub, sportTabellen } from './bieb'
const stappen = [
  { zeg: 'Waar gaat één rij over? Test elke kolom: de ... van de inschrijving.' },
  { vet: ['nr', 'trainer'], cellen: [[0, 'trainer'], [2, 'trainer'], [1, 'trainer'], [4, 'trainer']], zeg: 'De trainer van de inschrijving? Nee: van de sport.' },
  { tabellen: sportTabellen, zeg: 'Twee tabellen. Controle: inschrijving 5 is Sam, judo, trainer Smid.' },
]
</script>

<SplitsSpoor :tabel="sportclub" :stappen="stappen" groot />

<!--
BEGELEIDE INOEFENING, wij doen (0:28 tot 0:31). Werkblad opdracht 2. De klas zegt de test en ik klik.
Klik 0: "Waar gaat een rij over?" (Een inschrijving.) De klas test sporter, sport en trainer hardop. Ik laat een leerling bij "trainer" zeggen dat het gek klinkt.
Klik 1: de trainer hoort bij de sport. Bos staat twee keer bij voetbal, Smid twee keer bij judo.
Klik 2: twee tabellen. Ik vraag: "Staat Sam nu nog dubbel?" Ja, in inschrijvingen, twee keer. Dat mag: Sam is hier alleen een naam en heeft geen eigen gegevens. Een vwo-leerling kan zeggen dat een sporter met eigen gegevens een eigen tabel verdient (werkblad opdracht 6c).
Ter controle lopen we inschrijving 5 samen na: welke inschrijving hoort bij welke trainer?
-->

---
clicks: 1
---

# Concertkaartjes: welke tabellen?

Een kaartje heeft: kaart, bezoeker, adres, concert, datum.

<Keuze :opties="['<span style=&quot;font-size:0.72em;line-height:1.2;display:inline-block&quot;>kaartjes(kaart, bezoeker, adres, concert)<br>concerten(concert, datum)</span>', '<span style=&quot;font-size:0.72em;line-height:1.2;display:inline-block&quot;>bezoekers(bezoeker, adres, concert, datum)<br>kaartjes(kaart, bezoeker)</span>', '<span style=&quot;font-size:0.72em;line-height:1.2;display:inline-block&quot;>kaartjes(kaart, bezoeker, concert)<br>bezoekers(bezoeker, adres)<br>concerten(concert, datum)</span>', '<span style=&quot;font-size:0.72em;line-height:1.2;display:inline-block&quot;>kaartjes(kaart)<br>bezoekers(bezoeker, adres)<br>concerten(concert, datum)</span>']" :goed="2" />

<!--
CONTROLE 4 (0:31 tot 0:34). Doel 3. Eerst denkt iedereen alleen na met de test ("het adres van het kaartje?") en schrijft de tabellen op bij opdracht 2e. Daarna gaan de wisbordjes tegelijk omhoog.
Goed: C. Het adres hoort bij de bezoeker, de datum bij het concert, en het kaartje wijst naar beide.
A: het adres staat nog bij het kaartje: dubbel bij een bezoeker met meer kaartjes. B: de datum en het concert hangen aan de bezoeker.
D: elke kolom heeft een plek, maar het kaartje wijst nergens meer naar, dus een kaart weet niet meer van wie hij is. Ik wijs op de controle: kan ik kaart 3 nog helemaal teruglezen?
Heeft minder dan 80% het goed, dan doe ik opdracht 3a en 3b eerst met de klas en kort ik het zelfstandig werken in.
Controle 4b, mondeling: "Ik haal de kolom mentor uit de uitleenlijst, zodat hij niet dubbel staat. Is dat normaliseren, ja of nee?" Goed: nee, want dan ben ik de mentor kwijt. Normaliseren is knippen in tabellen waarin niets verloren gaat.
-->

---

# Nu jij: werk alleen verder

- Havo: 3. Vwo: 3 en 6a-c
- Eerst twee minuten zonder hulp
- Vast? Eerst je buur, dan ik
- Klaar? Havo: 4. Vwo: 8

Thuis havo: 4, 5 en 7. Thuis vwo: 4, 6d, 6e en 7.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:45). Begin pas als controle 3 en 4 goed gingen. Gingen ze niet goed, dan doe ik eerst opdracht 3 met de klas.
Ik zeg wat op de slide staat: de route, de eerste twee minuten zonder hulp, de timer, hulp (eerst de buur, dan ik) en klaar (havo opdracht 4, vwo opdracht 8). Wat niet af is, is huiswerk.
Wie bij controle 3 of 4 een fout antwoord had, werkt eerst met mij aan opdracht 3a tot en met 3c.
Tijd: havo opdracht 3 in 11 minuten. Vwo opdracht 3 in 5 en opdracht 6a tot en met 6c in 6. Ze werken op papier, zonder computer.
Ik loop eerst langs de leerlingen die bij controle 3 of 4 een foute letter hadden en vraag "Hoe controleer je dat je niets kwijt bent?" of "Wat is je volgende stap?".
Huiswerk: havo opdracht 4, 5 en 7, vwo opdracht 4, 6d, 6e en 7.
-->

---

# Wat neem je mee uit deze les?

1. Noem twee fouten van dubbele gegevens
2. Welke kolom hoort niet in `afspraken`? Waar dan wel?
3. Wat snap je nog niet helemaal?

`afspraken(afspraak, patiënt, tandarts, kamer)`

Elke tandarts werkt altijd in dezelfde kamer.

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Vraag 1 (doel 1): twee van wijzigen (je vergeet een plek), toevoegen (je moet iets verzinnen) of verwijderen (je raakt iets kwijt).
Vraag 2 (doel 2 en 3): kamer. De kamer hoort bij de tandarts: tandartsen(tandarts, kamer), en afspraken(afspraak, patiënt, tandarts) wijst ernaar.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 2 goed, dan begin ik de volgende les met één extra splitsopgave op het bord, nog vóór de ophaalvraag.
-->

---
layout: end
---

# Hoe bouw je dit in een database?

Volgende les: een database bouwen met SQL

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op H1.5. We hebben nu vier tabellen op papier: leden, klassen, boeken en uitleningen. Volgende les bouwen we ze met SQL op de computer.
-->
