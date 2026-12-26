---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "N2.5 Eindopdracht: beveiligingsadvies voor een echte toepassing"
info: Informatica havo/vwo, keuzethema N Security. Eindopdracht.
layout: cover
---

# Eindopdracht: beveiligingsadvies

Jij bent de adviseur. Wat pak je als eerste aan?

<!--
Les N2.5, de eindopdracht die het thema Security afsluit. Vorige les: N2.4 (beveiliging organiseren). Dit is een practicumles: de tijdsverdeling wijkt af van de gewone lesopbouw (zie lesplan).
Ik leg klaar: per leerling het werkblad N2.5 (met de scenario's), een wisbordje, een stift en een briefje voor het exit-ticket. Voor mezelf een lijst voor aftekenen en de regelvragen.
Het werkblad deel ik pas uit op slide 7. Eerder verklapt het de ontdekking.
-->

---
clicks: 1
---

# Welk risico pak je eerst aan?

<Keuze :opties="['Kans 1, gevolg 2', 'Kans 3, gevolg 2', 'Kans 2, gevolg 1', 'Kans 1, gevolg 3']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1. Ophalen uit N1.5: risico is kans maal gevolg. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. 3 × 2 = 6. De andere zijn 2, 2 en 3.
Wie D kiest, kijkt alleen naar het gevolg (3 × 1 = 3, maar het scoort lager). Wie A of C kiest, kijkt naar één getal.
Heeft minder dan 80% het goed, dan doe ik nog twee voorbeelden op het bord. Dit is het gereedschap voor de eindopdracht: elk risico krijgt een score en je begint bij de hoogste.
Tweede vraag mondeling, uit N1.4: "Welke drie soorten kwetsbaarheid zijn er?" (mens, techniek en organisatie). Ik heb dat straks nodig bij de kolom Soort. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
-->

---
layout: statement
build: lines
clicks: 1
---

# Fietsdeel: een app voor deelfietsen

Welke zwakke plek is het grootste risico?

<!--
ONTDEKKEN (0:03 tot 0:05). Na een klik komt de vraag onder de kop. Fietsdeel bestaat niet echt. Het is een app waarmee je een fiets opent met je telefoon en betaalt via een betaaldienst; vier medewerkers gebruiken een beheerportaal. De server staat bij een hostingbedrijf.
Ik zeg: "Ik laat zo zes zwakke plekken zien. Geef elke plek een soort en een score. Na de zesde voorspel je: welke soort staat bovenaan en waar staat de versleuteling? Schrijf het op." Dit is voorspellen. Er wordt niets aangevallen: het is een denkoefening op papier.
-->

---
clicks: 7
---

# Zes zwakke plekken in Fietsdeel

<FietsdeelNet />

<!--
ONTDEKKEN (0:05 tot 0:09). Eerst laat ik de klas het systeem lezen (klik 0). Dan komt er bij elke klik een plek bij, met kans, gevolg en score (schalen van 1 tot 3, kans maal gevolg, zoals N1.5). Elke plek is een kwetsbaarheid, wat er gebeurt de bedreiging (N1.1). Ik vraag steeds eerst: "Welke soort is het: mens, techniek of organisatie? En wat denk je dat de score is?"
De plekken komen in een gemengde volgorde, met hun nummer uit het advies (de bolletjes op de tekening). Per klik:
1: plek 3, nepmail aan gebruikers (mens): 3 × 2 = 6.
2: plek 6, de versleuteling zelf wordt gekraakt (techniek): 1 × 3 = 3.
3: plek 2, fout in de app, ritten van anderen zichtbaar (techniek): 2 × 3 = 6.
4: plek 5, slot-opdracht afgeluisterd en herhaald (techniek): 2 × 2 = 4.
5: plek 4, server valt uit, geen herstelbare back-up (organisatie): 2 × 3 = 6.
6: plek 1, beheerder met overal hetzelfde wachtwoord (mens): 3 × 3 = 9.
Voordat ik klik 7 doe, schrijft de klas de voorspelling op het bordje: welke soort bovenaan, waar de versleuteling. De klas let op de soort en de score van elke plek en op waar de versleuteling uiteindelijk staat. Klik 7: dezelfde lijst, gesorteerd. Een leerling, gekozen met een naamstokje, verklaart waarom de versleuteling onderaan staat. Ik vraag: "Waar staat de versleuteling? Waar staan de mensen?" De versleuteling staat onderaan, de mensen bovenaan.
-->

---
layout: statement
build: words
---

# Het grootste risico is zelden de <Marker>versleuteling</Marker> zelf

<!--
ONTDEKKEN (0:09 tot 0:10). De ontdekking in één zin. Een goed advies begint niet bij de techniek maar bij de hoogste score, en kiest dan de techniek of regel die daar past. Een leerling zegt: "Dus je kiest eerst wat het grootst is."
Nieuw geval om af te sluiten: "Een medewerker van een kantine gebruikt overal hetzelfde wachtwoord. Welke soort kwetsbaarheid is dat, en lost versleuteling dat op?" Mens; nee, het wachtwoord zelf is het gat.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Risico's vinden en een score geven
- Techniek en organisatie kiezen, met grens
- Beoordelen wat er daarna overblijft

</Stagger>

<!--
DOELEN (0:10 tot 0:11). Na de ontdekking: de klas ziet dat de hoogste score bepaalt waar je begint.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: dit is wat een beveiligingsadviseur doet. Een advies van één A4, met reden bij elke keuze. En je legt het zelf uit.
-->

---

# Zo loopt de eindopdracht

<Planning />

<!--
ROUTE (0:11 tot 0:12). Eén zin per fase. "Vandaag deel 1 en deel 2. Ik teken af bij 0:29 en bij 0:40: dan laat je me je schets en je eerste tabel zien en ik stel een vraag. Wat je vandaag niet af krijgt, maak je thuis af, ongeveer 35 minuten voor havo, 45 voor vwo. Daarna is er een gesprek van twee minuten per leerling."
Afspraken: "Het advies lever je in op de afgesproken plek. Wat je van anderen of van een AI-hulp gebruikt, schrijf je op. Je moet elke keuze zelf kunnen uitleggen. Je probeert niets uit op een echt systeem: dat is strafbaar."
-->

---

# Hierop word je beoordeeld

| Onderdeel | Weging |
| --- | --- |
| Toepassing en gegevens | 10 |
| Risicoanalyse | 25 |
| Technische maatregelen | 20 |
| Organisatorische maatregelen | 15 |
| Afweging en restrisico | 10 |
| Verzorging en werkwijze | 5 |
| Uitleg in het gesprek | 15 |

<!--
RUBRIC (0:12 tot 0:14). Totaal 100. Elk onderdeel heeft vier niveaus (0 tot 3); op het werkblad staat wat niveau 2 betekent. Ik loop niet alles langs: "Kijk naar de drie zwaarste: risicoanalyse, technische en organisatorische maatregelen."
Het cijfer is 1 + 9 × (punten : 100). Het volledige model heb ik bij me; wie het wil zien, vraagt erom.
-->

---
clicks: 4
---

# Fietsdeel: ik adviseer bij plek 1

<div v-click class="les-stap">

**1. Risico.** De beheerder hergebruikt een wachtwoord. Mens. Kans 3, gevolg 3: score 9.

</div>

<div v-click class="les-stap">

**2. Technische maatregel.** Een passkey: de server bewaart alleen het open slot. Grens: een kwijtgeraakte telefoon.

</div>

<div v-click class="les-stap">

**3. Organisatorische maatregel.** Minste rechten per beheerder, elk kwartaal nakijken. Grens: mensen omzeilen regels.

</div>

<div v-click class="les-stap">

**4. Restrisico.** Nu kans 1, gevolg 2: score 2, laag. Ik accepteer dit.

</div>

<style>
.les-stap { margin: 0 0 8px; font-size: 24px; }
.les-stap p { margin: 2px 0; }
</style>

<!--
VOORDOEN (0:14 tot 0:17). Eén rij uit het advies, hardop. Bij elke klik zeg ik letterlijk:
Klik 1: "Eerst het risico. De beheerder hergebruikt een wachtwoord: een lek op een andere site is een sleutel hier. Soort: mens. Kans 3, want het gebeurt vaak. Gevolg 3, want het beheerportaal ziet alle ritten. Score 9, hoog."
Klik 2: "Technische maatregel: een passkey, uit N2.3. De server bewaart alleen het open slot. Er is geen wachtwoord om te hergebruiken. De grens: raakt de beheerder de telefoon kwijt, dan is er een herstelroute nodig."
Klik 3: "Organisatorische maatregel, uit N2.4: minste rechten. Een beheerder krijgt alleen de rechten die hij nodig heeft, en elk kwartaal kijkt de eigenaar na wie nog rechten heeft. De grens: mensen omzeilen een regel die lastig is."
Klik 4: "Restrisico: wat blijft er? Een beheerder met te veel rechten tijdelijk, of een kwijtgeraakte telefoon. Kans 1, gevolg 2, score 2: laag. Van de vier keuzes uit N1.5 was dit verkleinen, en wat overblijft accepteer ik, met een reden: het risico is laag. Het kost 50 euro per maand en een extra handeling bij het inloggen: dat noem ik, zodat Fietsdeel kan kiezen."
Ik schrijf de rij bij elke klik in de tabel van het werkblad; de leerlingen zien mijn voorbeeld erbij.
Wij doen, een nieuw geval: plek 4. "De server valt uit en de back-up laat zich niet terugzetten. Welke soort is dit, welke score, en welke organisatorische maatregel past?" Organisatie; kans 2, gevolg 3, score 6; een herstelproef elk half jaar, met als grens een ramp die het draaiboek niet noemt.
-->

---
clicks: 1
---

# Welk antwoord krijgt de meeste punten voor maatregelen?

<Keuze :opties="['Versleuteling', 'Back-up, want die is belangrijk', 'Tweede stap voor beheerders en minste rechten, met grens', 'Alles beveiligen']" :goed="2" />

<!--
CONTROLE 2 (0:17 tot 0:18). Doel 2. De bordjes gaan tegelijk omhoog.
Goed: C. Het hoogste niveau heeft een technische én een organisatorische maatregel, gekoppeld aan het risico, met een grens.
Wie A kiest, noemt alleen een naam (niveau 1). Wie B kiest, noemt een maatregel zonder koppeling aan het risico. Wie D kiest, geeft geen keuze.
Bij een fout antwoord laat ik de klas de rubric op het werkblad openslaan: maatregelen, niveau 1 tegenover niveau 3.
CONTROLE 2b (mondeling, bordjes ja of nee): "Een passkey kost 50 euro per maand. Is dat de grens van de passkey?" Goed: nee. De grens is de aanval die nog doorkomt, zoals een kwijtgeraakte telefoon; kosten zijn een nadeel. Wie ja zegt, verwart grens met nadeel: ik vraag "welke aanval komt er nog doorheen?"
-->

---
clicks: 1
---

# Welke zin is een goed restrisico?

<Keuze :opties="['De maatregel kost geld', 'Alle risico\'s zijn weg', 'De beheerder vindt de tweede stap lastig', 'Een nepsite die ook de code vraagt: nu kans 2, gevolg 2']" :goed="3" />

<!--
CONTROLE 3 (0:18 tot 0:19). Doel 3. De bordjes gaan tegelijk omhoog.
Goed: D. Een restrisico is wat blijft nadat de maatregel er is, met een nieuwe score. Het hoort bij de maatregel.
Restrisico is het nieuwe woord van vandaag, gebouwd op N1.5: je scoort opnieuw en kiest dan verkleinen of accepteren. Wie A kiest, noemt een nadeel (kosten), geen restrisico. Wie B kiest, gelooft dat een maatregel alles oplost. Wie C kiest, noemt een gemak, geen risico.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 9, klik 4, en vraag ik: wat blijft er over, met een nieuwe score?
-->

---

# Deel 1: de toepassing en je risico's

- Kies een scenario en teken het.
- Schrijf drie risico's op (stap 3).
- De eerste twee minuten werk je alleen.
- Vast? Hint, dan buur, dan ik.

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Thuis de rest: havo 4, vwo 5 risico's.

</div>

<Timer :minuten="10" />

<!--
PRACTICUM DEEL 1 (0:19 tot 0:29). Mijlpaal 1 om 0:29.
Eerst kiest iedereen een scenario en maakt de schets (stap 1 en 2, ongeveer 4 minuten).
CONTROLE 4 (0:23 tot 0:25), schrijf-en-toon, alleen: "Schrijf op het wisbordje je eerste risico in vier delen: plek, wat gebeurt er, soort (mens, techniek of organisatie), score." De bordjes gaan op mijn teken omhoog. Ik scan de bordjes: goed als de score klopt met kans maal gevolg en de soort past bij wat er gebeurt. Heeft minder dan 80% het goed, dan zet ik twee voorbeelden op het bord (plek 2 en 3 van Fietsdeel) en laat ik nog een bordje schrijven.
Voor en na de controle werken ze in tweetallen of alleen (de eindopdracht is individueel, maar overleggen mag; ieder schrijft zijn eigen advies). Ik zeg de zes punten: wat (scenario, schets, risico's), hoe (alleen of met overleg, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (de hints onderaan het werkblad, dan de buur, dan ik), het werk (ik teken af bij M1; de rest thuis) en klaar (controlelijst en uitleg voorbereiden). Ik zeg: "Schets eerst, dan de gegevens, dan de risico's." Tijdens het rondlopen vraag ik "Hoe controleer je dat de score klopt?".
Mijlpaal 1: ik teken af als drie dingen klaar zijn: de schets, de gegevens met de belangrijkste eigenschap, en drie risico's met plek, soort, kans, gevolg, een korte reden en een score. Regelvraag: "Waarom heeft dit risico deze score?" of "Welke soort is dit?"
-->

---

# Deel 2: maatregelen en wat er overblijft

- Bij je hoogste risico's: techniek en organisatie
- Schrijf de grens en het restrisico
- Kies verkleinen of accepteren

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Thuis: afmaken, stap 5 en 6. Klaar? Stap 7.

</div>

<Timer :minuten="11" />

<!--
PRACTICUM DEEL 2 (0:29 tot 0:40). Mijlpaal 2 om 0:40.
Tabel: risico, maatregel, soort (techniek of organisatie), wat dekt het en wat niet (grens), nieuwe score. Daarna de keuze uit N1.5 voor wat overblijft: verkleinen, vermijden, overdragen of accepteren. Technische maatregelen uit de keuzelijst op het werkblad: versleutelen met gedeelde sleutel, sleutelpaar of hybride (N2.2), handtekening of certificaat (N2.3), passkey of tweede stap of hash met zout (N2.3, E2.3), updates. Organisatorisch: back-up met 3-2-1 (N2.4), minste rechten en beleid, een geoefend draaiboek.
Mijlpaal 2: ik teken af als er minstens drie maatregelrijen met grens staan, voor het hoogste en het tweede risico (de rest mag thuis), waarvan minstens één technisch en één organisatorisch is. Regelvraag: "Wat blijft er over bij deze maatregel?" of "Waarom deze en niet een andere?"
Wie klaar is, maakt de tabel met cryptokeuzes (welke techniek waar, en waarom).
Tijdbewaking: bij 0:34 zeg ik "Je moet nu twee maatregelen hebben" en bij 0:38 "Schrijf nu je restrisico".
-->

---

# Klopt je advies?

- Elk risico heeft reden, score en soort
- Elke maatregel heeft een grens
- Je restrisico noemt wat blijft
- Je kunt elke keuze uitleggen

<Timer :minuten="5" />

<!--
AFRONDEN (0:40 tot 0:45). De leerling loopt de controlelijst na, schrijft op wat nog moet voor thuis, en bereidt de uitleg voor: één rij uit het advies waar je zelf bij bent geweest, met de vier vragen (risico, maatregel, grens, restrisico).
Wat veel misgaat, en wat ik dan vraag: een maatregel zonder grens ("welke aanval komt er nog doorheen?"); een risico zonder score ("hoe vaak, hoe erg?"); alleen techniek ("wat doet de organisatie?"); "versleuteling" als antwoord op alles ("tegen welk risico?").
-->

---

# Wat neem je mee uit deze les?

1. Je zwaarste risico met score en soort
2. Een technische en een organisatorische maatregel erbij
3. Wat blijft er over? Accepteer je het?
4. Wat moet je thuis nog doen?

<!--
EXIT-TICKET (0:45 tot 0:49). De klas schrijft de antwoorden op een briefje met naam en levert het in bij de deur. Het briefje is ook mijn bewijs van wat vandaag is gedaan.
1. Doel 1 (analyseren): een risico met plek, kans, gevolg en score en de soort.
2. Doel 2 (kiezen): een technische en een organisatorische maatregel die aan dat risico gekoppeld zijn.
3. Doel 3 (beoordelen): een restrisico met een nieuwe score, en verkleinen of accepteren met een reden.
4. Planning: wat blijft voor thuis (in minuten). Ik gebruik het om de planning te bewaken.
Na de les noteer ik per antwoord het percentage. Is bij vraag 1, 2 of 3 minder dan 80% goed, dan begin ik M3 en M4 met een voorbeeld op het bord van wat daar misging.
-->

---
layout: end
---

# Maak het thuis af en oefen je uitleg

Twee minuten, één rij, vier vragen

<!--
AFSLUITING (0:49 tot 0:50). Inleveren: afgesproken plek en uiterlijke datum (zie lesplan). Het gesprek volgt op een moment dat ik zelf kies; ik laat het weten. Dit sluit het thema Security af voor havo en vwo. Vwo: N2.6 (RSA) en N1.6 (practicum testomgeving) zijn verdieping; dat staat los van deze opdracht.
-->
