---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "N1.2 Wat beveilig je? Vertrouwelijk, kloppend, beschikbaar"
info: Informatica havo/vwo, keuzethema N Security, subdomein N1 Risicoanalyse.
layout: cover
---

# Wat beveilig je?

Geheim, kloppend of bereikbaar: wat weegt het zwaarst?

<!--
Les N1.2. Vorige les: N1.1 (denken als een aanvaller). Volgende les: N1.3 (kwetsbare software, hoe een aanvaller binnenkomt).
Ik leg klaar: wisbordjes en stiften, werkblad N1.2 (één per leerling), exit-tickets.
De drie eigenschappen kennen de leerlingen uit E2.1. Vandaag gaat het erom hoe zwaar elke eigenschap weegt, en wat een maatregel kost.
-->

---
clicks: 1
---

# Je 7 wordt stiekem een 4. Wat is geraakt?

<Keuze :opties="['Vertrouwelijkheid (geheim)', 'Integriteit (kloppend)', 'Beschikbaarheid (bereikbaar)']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1, uit E2.1. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
De korte namen (geheim, kloppend, bereikbaar) staan nu bij de opties: ik gebruik ze de rest van de les. Ik zeg dat hardop.
Goed: B, integriteit: de gegevens kloppen niet meer. Wie A kiest, denkt dat "niemand merkt het" geheim betekent. Ik vraag: "Heeft iemand het cijfer gelezen of veranderd?"
Wie C kiest, denkt aan "het ging mis". Ik vraag: "Kon je erbij?"
Heeft minder dan 80% het goed, dan schrijf ik de drie woorden met korte uitleg op het bord (geheim, kloppend, bereikbaar) en ga ik door.
Mondelinge ophaalvraag uit D1.4: "Wat geeft (100 - 99) / 100 in Python?" (0.01). Ik wacht drie seconden, kies een leerling met een naamstokje en laat een tweede leerling in eigen woorden zeggen welke volgorde Python rekent. Wie het niet weet, is nog niet klaar voor slide 12: ik reken die som dan eerst op het bord, haakjes eerst.
Overgang: "Allemaal belangrijk. Maar even belangrijk? Dat gaan we uitzoeken."
-->

---
layout: statement
build: lines
clicks: 1
---

# Tien punten, vier systemen

Verdeel per systeem 10 punten. Doe dit in tweetallen bij opdracht 0.

<!--
ONTDEKKEN (0:03 tot 0:08). Werkblad opdracht 0. Vier systemen: het dossier op de spoedeisende hulp, een weer-app, het saldo in een bank-app, het rooster op de schoolsite.
Regel: per systeem precies 10 punten, in tweetallen, 4 minuten. Hoe meer punten, hoe zwaarder het weegt. Niet allemaal 3-3-4: kies.
Ik zeg niets over goed of fout. Ik loop rond en luister naar de redenen: "als dit uitvalt, dan ...".
-->

---

# Wat kreeg de meeste punten?

<Punten />

<!--
ONTDEKKEN (0:08 tot 0:11). Ik bedien deze slide in het venster dat de klas ziet. Per systeem vraag ik: "Wat kreeg de meeste punten?" De klas steekt de hand op en ik voer met + en - de verdeling in die de klas het vaakst koos.
Wat meestal opvalt: bij het dossier is het niet te kiezen (geheim én bereikbaar), bij de weer-app valt alles laag uit, bij het bank-saldo komt kloppend bovenaan. Er is geen goed antwoord: de reden telt.
Ik vraag: "Waarom kreeg het weer niets bij geheim?" (Er staat niets geheims in.) "Waarom het saldo wel bij kloppend?" (Een verkeerd saldo is erger dan even niet kijken.)
Ontdekking in één zin, door een leerling: "Het hangt van het systeem af wat het zwaarst weegt."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Hoog, midden of laag kiezen, met reden
- Zeggen wat omhoog en omlaag gaat
- De uitvaltijd uit een percentage berekenen

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Deze komen na de ontdekking: de klas heeft zelf gezien dat de verdeling per systeem verschilt.
Waarom dit ertoe doet: wie alles even zwaar neemt, geeft geld en moeite uit aan de verkeerde plek. En een maatregel die één eigenschap beschermt, kan een andere schaden.
Per doel zeg ik het werkwoord en het criterium: kiezen (bij de webagenda een niveau met reden), noemen (bij een maatregel omhoog en omlaag), berekenen (de uitvaltijd bij 99,9% en 99,99%).
Dit sluit aan op N1.1: een aanvaller wil een activum; vandaag kijken we welke eigenschap van dat activum het zwaarst telt.
-->

---
layout: statement
build: words
---

# Hoe groter de schade, hoe groter het <Marker>belang</Marker>

Per eigenschap: hoog, midden of laag. Met een reden.

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: het belang van een eigenschap. De vraag is steeds: wat gebeurt er als dit misgaat, en voor wie?
Hardop: "Bij het weer: een verkeerde temperatuur, jammer, laag. Bij het dossier: een verkeerde bloedgroep kan iemand doden, hoog." Het belang is dus geen gevoel, maar een reden in één zin.
Dit is een schatting van mensen, geen meting. Twee goede mensen kunnen verschillen; ze moeten het wel kunnen uitleggen.
-->

---
clicks: 1
---

# Een brandmelder op school. Welke eigenschap weegt het zwaarst?

<Keuze :opties="['Geheim', 'Kloppend', 'Bereikbaar']" :goed="2" />

<!--
CONTROLE 2 (0:14 tot 0:15), doel 1. De bordjes gaan tegelijk omhoog, dan klik ik.
Goed: C. Een melder die niet werkt als het brandt, is de ergste uitval. Er is niets geheims aan een alarm.
Wie B kiest, vindt een vals alarm ook vervelend, maar dat is niet erger dan geen alarm. Ik vraag: "Wat is erger: één keer te veel of één keer te weinig?"
Wie A kiest, krijgt de vraag: "Wie zou er iets willen weten van een alarm?"
CONTROLE 2b, doel 1, mondeling op het wisbordje: "Iemand zegt: geheim is hoog, want ik vind het belangrijk. Is dat een goede reden? Ja of nee." Goed: nee. Het belang is de schade als het misgaat, geen voorkeur. Wie ja zegt, noemt een voorkeur: ik vraag "Wat gaat er mis als het uitvalt, en voor wie?"
Heeft minder dan 80% het goed, dan bespreek ik nog één geval, de weer-app van slide 4, en laat ik de klas de reden zeggen.
-->

---
clicks: 3
---

# Elke maatregel kost iets

Voorspel bij elke klik: wat gaat omhoog, wat omlaag?

<Afweging
  :stappen="[
    { naam: 'Begin: iedereen op de afdeling mag erbij met een pasje', v: 2, i: 3, b: 5 },
    { naam: 'Maatregel: inloggen met pas én sms-code', v: 4, i: 3, b: 3 },
    { naam: 'Maatregel: alleen de eigen arts mag erbij', v: 5, i: 3, b: 1 },
    { naam: 'Maatregel: bij nood mag iedereen erbij, alles wordt vastgelegd', v: 4, i: 4, b: 4 },
  ]"
/>

<!--
UITLEG stap 2 (0:15 tot 0:19). Eén nieuw idee: een afweging. Het dossier op de spoedeisende hulp. Alle niveaus zijn een schatting om de afweging te laten zien, geen meting.
Bij elke klik laat ik de klas eerst voorspellen: "Wat gaat omhoog? Wat gaat omlaag?" Dan klik ik. De klas let op de balken die veranderen; een leerling verklaart waarom de ene balk zakt.
Klik 1: sms-code. Geheim omhoog. Bereikbaar omlaag: een arts met een bewusteloze patiënt heeft zijn telefoon niet bij de hand of geen bereik.
Klik 2: alleen de eigen arts. Geheim nog hoger, maar bereikbaar bijna weg: de dienstdoende arts mag er niet bij. Ik zeg: "Veilig is niet hetzelfde als goed."
Klik 3: noodtoegang met logboek. Iedereen mag er bij nood bij, maar alles wordt vastgelegd en achteraf bekeken. Geheim iets lager dan de strengste stand, bereikbaar weer hoog, en kloppend omhoog doordat je kunt zien wie iets deed.
Ik zeg: een afweging los je niet altijd op door één eigenschap te kiezen; soms voeg je een tweede maatregel toe. Dat heet hier de afweging; N2 komt terug op maatregelen.
-->

---
clicks: 1
---

# Een bewaker bij het archief. Wat verandert er?

<Keuze :opties="['Geheim omhoog, bereikbaar omlaag', 'Kloppend omhoog, geheim omlaag', 'Alles gaat omhoog', 'Bereikbaar omhoog, geheim omlaag']" :goed="0" />

<!--
CONTROLE 3 (0:19 tot 0:20), doel 2. De bordjes gaan tegelijk omhoog, dan klik ik.
Goed: A. Alleen wie de bewaker toelaat komt erbij: geheim omhoog. Maar ook de leraar die even iets nodig heeft, moet wachten: bereikbaar omlaag.
Wie C kiest, denkt dat een maatregel gratis is. Dan ga ik terug naar slide 8.
Wie B of D kiest, draait de eigenschappen om. Ik vraag per eigenschap "Wie kan er nu wel of niet bij?"
Heeft minder dan 80% het goed, dan zet ik nog één maatregel op het bord (een tweede kopie van de bestanden op een andere plek) en laat ik de klas per eigenschap zeggen of het omhoog of omlaag gaat.
-->

---
layout: statement
build: words
---

# Beschikbaarheid meet je in <Marker>procenten</Marker>

Een dienst werkt 99% van de tijd. Schat: hoeveel uur per jaar niet?

<!--
UITLEG stap 3 (0:20 tot 0:22). Eén nieuw idee: een beschikbaarheidspercentage is een afspraak over de tijd dat het systeem werkt. Het resterende deel is de uitvaltijd.
Eerst laat ik de klas schatten: "Een jaar heeft 8760 uur. Hoeveel uur mag een dienst die 99% beschikbaar is uit de lucht zijn?" Ik schrijf drie schattingen op het bord en verbeter ze nog niet.
Dit gaat over de eigenschap bereikbaar, maar het idee (een eis meetbaar maken) geldt voor elke eis.
-->

---
clicks: 3
---

# Voorspel: hoelang ligt het per jaar stil?

<Voorspel :breed="200" :rijen="[
  { code: '99 %', uit: '87,6', bij: 'uur: ruim 3,5 dag stil' },
  { code: '99,9 %', uit: '8,76', bij: 'uur: ongeveer een werkdag' },
  { code: '99,99 %', uit: '52,6', bij: 'minuten: minder dan een uur' },
]" />

<!--
UITLEG stap 3, vervolg (0:22 tot 0:24). Per rij eerst iedereen op het wisbordje: hoeveel uur? Dan klik ik. De klas let op hoe elke extra negen de uitval tien keer kleiner maakt; een leerling verklaart waarom 99% toch ruim drie dagen is.
Rekenen: een jaar heeft 365 × 24 = 8760 uur. Bij 99% valt 1% uit: 8760 × 0,01 = 87,6 uur. Bij 99,9%: 0,1%, dus 8,76 uur. Bij 99,99%: 0,01%, dus 0,876 uur, ongeveer 52,6 minuten.
Ik zeg: "Elke extra negen maakt de uitval tien keer kleiner. Dat kost veel meer moeite en geld." Dat is weer een afweging.
Wie de uitkomsten ver ernaast schat, denkt dat 99% bijna 100% is: ja, maar 1% van een jaar is nog steeds ruim drie dagen.
-->

---
class: code-compact
clicks: 1
---

# Dezelfde som in Python: wat print dit?

```python
def uitval_in_uren(percentage):
    uren_per_jaar = 365 * 24
    return uren_per_jaar * (100 - percentage) / 100

print(round(uitval_in_uren(99), 2))
print(round(uitval_in_uren(99.9), 2))
```

<div v-click class="les-bijschrift" style="font-size: 26px; color: var(--c-ink)">

Uitvoer: <b>87.6</b> en <b>8.76</b>

</div>

<!--
UITLEG stap 3, vervolg (0:24 tot 0:25). Drie ideeën van eerder: een functie met een parameter en return (D1.11), rekenen met haakjes (D1.4), round() om afrondfouten te verbergen (decimale getallen hebben soms een staartje; zonder round staat er 8.759999999999502).
Eerst laat ik de klas voorspellen wat er verschijnt, dan klik ik. Ik loop de code regel voor regel na en zeg de waarden hardop: percentage is 99, een jaar is 365 keer 24 is 8760 uur, 100 min 99 is 1, 8760 keer 1 gedeeld door 100 is 87,6. Haakt iemand af, dan reken ik dezelfde som op het bord en loop ik de code nog een keer na. Dit is dezelfde som als op slide 11. De uitvoer gebruikt een punt als decimaalteken: dat is Python, geen fout.
-->

---
clicks: 1
---

# Een dienst belooft 99,8%. Hoeveel uur stil per jaar?

<Keuze :opties="['1,8 uur', '17,5 uur', '87,6 uur', '175 uur']" :goed="1" />

<!--
CONTROLE 4 (0:25 tot 0:26), doel 3. De bordjes gaan tegelijk omhoog, dan klik ik.
Goed: B (17,52 uur). Wie A kiest, neemt 0,02% in plaats van 0,2% van 8760 uur: een factor tien te klein. Wie C kiest, neemt 1% in plaats van 0,2%. Wie D kiest, neemt 2%: tien keer te groot.
CONTROLE 4b, doel 3, mondeling op het wisbordje: "Is 99,8% het deel van het jaar dat de dienst uitvalt? Ja of nee." Goed: nee, het is het deel dat hij werkt. Wie ja zegt, verwart het percentage met de uitvaltijd: ik schrijf 99,8% werkt en 0,2% valt uit op het bord.
Heeft minder dan 80% het goed, dan reken ik samen met de klas de rij op het bord uit: 100 min 99,8 is 0,2; 0,2% van 8760 is 17,52.
-->

---
clicks: 3
---

# Samen kijken: een digitale toets op school

<Voorspel :breed="260" :rijen="[
  { code: 'Geheim', uit: 'hoog', bij: 'Vragen mogen niet vooraf uitlekken' },
  { code: 'Kloppend', uit: 'midden', bij: 'Antwoorden worden na elke vraag bewaard' },
  { code: 'Bereikbaar', uit: 'hoog', bij: 'Bij uitval moet iedereen opnieuw beginnen' },
]" />

<!--
VOORDOEN (0:26 tot 0:30), hardop denken. Eerst de drie eigenschappen, dan de afweging. Eén klik per eigenschap.
Klik 1: "Eerst geheim. Als de vragen vooraf uitlekken, is de toets niets meer waard. Hoog."
Klik 2: "Dan kloppend. Wat als een antwoord verloren gaat of wordt veranderd? Het systeem bewaart na elke vraag, dus een verloren antwoord is zeldzaam. Midden."
Klik 3: "Bereikbaar. Alleen tijdens het uur van de toets, maar dan is uitval een ramp: iedereen moet opnieuw. Dus hoog, maar alleen in dat uur."
Dan de afweging, zonder klik, uit mijn hoofd: "Een maatregel: de toets alleen vanaf het schoolnetwerk. Dat verhoogt geheim, want niemand kan thuis meekijken. Het verlaagt bereikbaar: valt het schoolnetwerk uit, dan kan niemand toetsen. Antwoorden bewaren op het apparaat zelf: wie al begonnen is, kan doorwerken als het netwerk uitvalt."
Vanaf klik 2 laat ik de klas eerst het niveau zeggen.
-->

---
clicks: 1
---

# Kies een maatregel voor het dossier van de huisarts

Schrijf op: de maatregel, wat omhoog gaat en wat omlaag kan.

<div v-click class="les-bijschrift" style="font-size: 26px; color: var(--c-ink)">

Hou je bordje omhoog. Ik loop langs.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:30 tot 0:35), doel 2. Werkblad opdracht 1.
Ik doe: de eerste rij van de tabel (versleutelen: geheim omhoog, bereikbaar omlaag als de sleutel kwijt is). Wij doen: de tweede (een back-up op een andere plek). Jij doet: op het wisbordje je eigen maatregel voor het huisartsdossier met wat omhoog gaat en wat omlaag kan (2 minuten).
Dan klik ik: de bordjes gaan omhoog, ik loop langs en kies twee goede en één fout voorbeeld uit.
Goed: versleutelen (geheim omhoog, bereikbaar omlaag bij een kwijtgeraakte sleutel); een back-up (bereikbaar en kloppend omhoog, geheim kan omlaag omdat er een kopie bij is); dubbele inlog (geheim omhoog, bereikbaar omlaag); streng wachtwoordbeleid (geheim omhoog, gemak omlaag).
Fout is een maatregel zonder prijs ("een goed wachtwoord"): dan vraag ik "Wat kost het?" Of de leerling draait de eigenschap om.
Heeft minder dan 80% het goed, dan doen we opdracht 1b (ingevulde afwegingen) samen voordat het zelfstandig werken begint.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: maak 2 en 3a tot en met 3c.
- Vwo: maak 2 en 3a tot en met 3g.
- De eerste twee minuten werk je alleen.
- Vast? Lees een hint, vraag je buur.

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Lastig? Begin met 1b. Klaar? Maak opdracht 6.<br>Thuis havo: 4a tot en met 4e. Thuis vwo: 4 en 5.

</div>

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Begin pas als controle 3 en 5 goed gingen; anders eerst opdracht 1b klassikaal.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint onder aan het werkblad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 3 of 5 fout had, werkt eerst met mij aan opdracht 1b. Daarna loop ik rond, eerst langs de leerlingen die bij de wisbordjes twijfelden, en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Havo: opdracht 2 (maatregelen en afwegingen, 5 minuten) en 3 (uitvaltijd uitrekenen, 6 minuten). Vwo: opdracht 2 (4 minuten), 3a tot en met 3c (4 minuten) en 3d tot en met 3g (twee onderdelen na elkaar, 3 minuten).
Opdracht 4, 5 en 6 hebben een computer nodig of zijn extra: huiswerk.
-->

---

# Vul het exit-ticket in

1. Webagenda huisarts: hoog, midden of laag? Waarom?
2. Alles met één sleutel: wat omhoog, wat omlaag?
3. 99,95%: hoeveel uur stil per jaar?

<!--
EXIT-TICKET (0:46 tot 0:49). De klas schrijft de antwoorden op een briefje met naam en levert het in bij de deur.
1: geheim hoog (medische gegevens), kloppend hoog (verkeerde medicijnen), bereikbaar midden of hoog: reden telt (doel 1). 2: geheim omhoog; bereikbaar omlaag want sleutel kwijt is alles kwijt (doel 2). 3: ongeveer 4,4 uur (4,38) (doel 3).
Na de les noteer ik per antwoord het percentage (goed … %, fout … %). Is minder dan 80% goed bij vraag 2, dan geef ik aan het begin van N1.3 één voorbeeld van mij op het bord.
-->

---
layout: end
---

# Hoe komt een zwakke plek in een programma?

Volgende les: kwetsbare software, hoe een aanvaller binnenkomt

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik N1.3. Vandaag zagen we wat er op het spel staat. Volgende les kijken we naar een van de meest voorkomende oorzaken: een programma dat iets invoert vertrouwt dat het niet had mogen vertrouwen. Dat doen we met kleine Python-voorbeelden op je eigen computer.
-->
