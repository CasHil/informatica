# Lesplan N1.2: Vertrouwelijk, kloppend, beschikbaar

| | |
| --- | --- |
| **Code** | N1.2 |
| **Domein** | N Security (keuzethema), subdomein N1 Risicoanalyse |
| **Eindtermen** | N1 (risico's, bedreigingen en kwetsbaarheden analyseren, technisch en menselijk: hier het belang van de drie eigenschappen wegen en afwegen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N1.1 Denken als een aanvaller |
| **Volgende les** | N1.3 Kwetsbaarheden in software |
| **Voorkennis** | de drie eigenschappen vertrouwelijkheid, integriteit en beschikbaarheid (E2.1); activum, aanvaller, bedreiging en kwetsbaarheid (N1.1); een functie met een parameter en `return` (D1.11), rekenen met haakjes en `/` (D1.4); alleen vwo-opdracht 5: `hashlib` en een hash (E2.3) |

E2.1 liet de leerlingen gevallen indelen naar de eigenschap die geraakt wordt; dat herhaal je alleen in de ophaalvraag. Nieuw is dat de eigenschappen niet even zwaar wegen, dat een maatregel een andere eigenschap kan schaden en dat je beschikbaarheid kunt meten. Naast de vaktermen gebruik je de korte namen geheim, kloppend en bereikbaar; ze staan al bij de antwoorden van slide 2.

Het belang (hoog, midden, laag) is een oordeel met een reden, geen meting: twee goede antwoorden kunnen verschillen. Kans en schade als getal komen in N1.5, maatregelen in N2.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. voor een systeem per eigenschap (geheim, kloppend, bereikbaar) hoog, midden of laag **kiezen** en dat met één zin motiveren: wat gaat er mis bij uitval (beoordelen). Je ziet het bij moment 2 en exit-vraag 1.
2. bij een maatregel **noemen** welke eigenschap omhoog gaat en welke omlaag kan (toepassen). Je ziet het bij moment 3 en 5 en exit-vraag 2.
3. uit een beschikbaarheidspercentage de uitvaltijd per jaar **berekenen** (toepassen). Je ziet het bij moment 4, exit-vraag 3 en werkblad opdracht 3.

De doelen komen pas op slide 5: de klas heeft dan zelf gezien dat de verdeling per systeem verschilt, en doel 1 zou dat verklappen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Moment 1, een mondelinge rekenvraag | Schrijft een letter op, antwoordt |
| 0:03 | Ontdekken | 3 en 4 | Tien punten per systeem, voert de klasverdeling in | Verdeelt in tweetallen, noemt redenen |
| 0:11 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: belang | 6 en 7 | Belang als schade bij uitval, moment 2 | Schrijft een letter op |
| 0:15 | Uitleg: afweging | 8 en 9 | De afweging met de balken, moment 3 | Voorspelt wat omhoog en omlaag gaat |
| 0:20 | Uitleg: uitvaltijd | 10 tot 13 | Van percentage naar uitvaltijd, de code, moment 4 | Schat, voorspelt, rekent |
| 0:26 | Voordoen | 14 | Denkt hardop bij een digitale toets | Zegt het niveau voor |
| 0:30 | Begeleide inoefening | 15 | Huisartsdossier: ik doe, wij doen, jij doet, moment 5 | Werkblad opdracht 1, wisbordje |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is stap 2 op slide 8 en 9: 5 minuten, waarin de klas bij elke klik eerst voorspelt.

> **Loopt de les uit?** Sla slide 12 (de code) over; de uitkomst op slide 11 spreekt voor zich. Kort het zelfstandig werken in tot opdracht 2. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Moment 1: een cijfer in het systeem verandert stilletjes van 7 in 4. Welke eigenschap is geraakt? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B, integriteit (E2.1).
- A (vertrouwelijkheid): de leerling denkt dat "niemand merkt het" geheim betekent. Vraag: "Heeft iemand het cijfer gelezen of veranderd?"
- C (beschikbaarheid): vraag "Kon je erbij?"

Daarna mondeling, met een naamstokje en drie seconden wachttijd: "Wat geeft `(100 - 99) / 100` in Python?" Goed is `0.01`. Weet de klas het niet, reken de som dan eerst op het bord, haakjes eerst, want je hebt hem nodig op slide 12.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Wat het zwaarst weegt, hangt van het systeem af | Namen |
| 1 | 6 en 7 | Het belang is de schade bij uitval: hoog, midden of laag, met een reden | Kans, getallen (N1.5) |
| 2 | 8 en 9 | Een maatregel verhoogt de ene eigenschap en kan een andere verlagen | Welke maatregelen er zijn (N2) |
| 3 | 10 tot 13 | Beschikbaarheid meet je als percentage, en dat geeft een uitvaltijd | Geheim of kloppend meten |

**Slide 3, 5 minuten.** In tweetallen verdelen de leerlingen per systeem precies tien punten over geheim, kloppend en bereikbaar (werkblad opdracht 0). Loop rond en luister naar redenen als "als dit uitvalt, dan ...". Zeg tot slide 5 niets over goed of fout; helpende vragen zijn "Waarom kreeg het weer niets bij geheim?" en "Waarom het saldo wel bij kloppend?".

**Slide 4, 3 minuten.** Vraag per systeem wat de meeste punten kreeg en voer met de knoppen de meest gekozen verdeling in. Bij het dossier wint niets duidelijk, bij de weer-app valt alles laag uit en bij het bank-saldo staat kloppend meestal bovenaan. Een leerling zegt de ontdekking in één zin: het hangt van het systeem af wat het zwaarst weegt.

**Slide 8, 4 minuten.** Bij elke klik voorspelt de klas eerst wat omhoog en wat omlaag gaat. Na de klik legt een leerling uit waarom de ene balk zakt. Vraag bij elke stap: "Wie kan er nu niet meer bij?"

**Slide 10 en 11, 3 minuten.** De klas schat eerst per percentage de uitval in uren. Laat zien dat elke extra negen de uitval tien keer kleiner maakt, en laat een leerling uitleggen waarom 99% toch ruim drie dagen per jaar is.

**Slide 12, 1 minuut.** Dezelfde som als op slide 11, nu in Python. Loop de code na en noem de waarden hardop: "Een jaar is 365 keer 24, dat is 8760 uur. 100 min 99 is 1. 8760 keer 1 gedeeld door 100 is 87,6." Python print `87.6`, met een punt: dat is geen fout.

## Voordoen (hardop denken)

**Slide 14, 4 minuten.** Een digitale toets op school, één klik per eigenschap. Vanaf klik 2 zegt de klas eerst het niveau.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst geheim. Als de vragen vooraf uitlekken, is de toets niets meer waard. Hoog." |
| 2 | "Dan kloppend. Wat als een antwoord verloren gaat of verandert? Het systeem bewaart na elke vraag, dus dat is zeldzaam. Midden." |
| 3 | "Bereikbaar. Alleen tijdens het uur van de toets, maar dan is uitval een ramp: iedereen moet opnieuw. Hoog, maar alleen in dat uur." |

Daarna de afweging, zonder klik: "De toets mag alleen vanaf het schoolnetwerk. Dat verhoogt geheim, want niemand kijkt thuis mee. Het verlaagt bereikbaar: valt het schoolnetwerk uit, dan kan niemand toetsen; daarom bewaar ik de antwoorden lokaal."

## Begeleide inoefening en controle van begrip

Bij elk moment antwoordt iedereen tegelijk op het wisbordje, en je gaat pas verder bij ongeveer 80% goed. Lukt dat niet, doe dan wat in de laatste kolom staat en geef een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Cijfer 7 wordt stil een 4. Welke eigenschap? | B, integriteit | voorkennis | De drie woorden op het bord, elk met een voorbeeld uit E2.1 |
| 2 | 7 | Brandmelder op school: welke eigenschap weegt het zwaarst? | C, beschikbaarheid | 1 | Nog een geval (de weer-app), met de reden erbij |
| 2b | 7 | "Geheim is hoog, want ik vind het belangrijk." Is dat een goede reden? (ja of nee) | Nee | 1 | Vraag: "Wat gaat er mis als het uitvalt, en voor wie?" |
| 3 | 9 | Bewaker bij het archief: wat gaat omhoog en omlaag? | A, geheim omhoog en bereikbaar omlaag | 2 | Nog een maatregel op het bord: een kopie op een andere plek |
| 4 | 13 | Dienst belooft 99,9%: hoeveel uur per jaar uit de lucht? | B, 8,8 uur | 3 | Samen: 100 min 99,9 is 0,1, en 0,1% van 8760 |
| 4b | 13 | Is 99,9% het deel van het jaar dat de dienst uitvalt? (ja of nee) | Nee, het is het deel dat hij werkt | 3 | Zeg: 99,9% werkt, 0,1% valt uit; schrijf beide op het bord |
| 5 | 15 | Eigen maatregel voor het huisartsdossier | zie hieronder | 2 | Opdracht 1b samen doen |

Wat de foute antwoorden zeggen:

- Moment 2, B (integriteit): de leerling denkt aan een vals alarm; vraag "Wat is erger: één keer te veel of één keer te weinig?" A: vraag "Wie wil iets weten van een alarm?"
- Moment 2b, ja: de leerling noemt een voorkeur in plaats van de schade bij uitval.
- Moment 3, C (alles omhoog): de leerling denkt dat een maatregel gratis is; terug naar slide 8. B of D draait de eigenschappen om; vraag per eigenschap "Wie kan er nu wel of niet bij?"
- Moment 4, A (0,9 uur): 0,1% van 8,76 in plaats van 8760. C: 1% in plaats van 0,1%. D: 10% van het jaar.
- Moment 4b, ja: de leerling verwart het beschikbaarheidspercentage met de uitvaltijd.
- Moment 5: een maatregel zonder prijs ("een goed wachtwoord"); vraag "Wat kost het?"

**Slide 15, 5 minuten: werkblad opdracht 1, het dossier van de huisarts.**

- Ik doe: rij 1, die al op het werkblad staat. Versleutelen: geheim omhoog, bereikbaar omlaag, want een kwijte sleutel is alles kwijt.
- Wij doen: rij 2, een back-up op een andere plek; de klas zegt voor.
- Jij doet: moment 5, een eigen maatregel op het wisbordje. Goed zijn onder meer dubbele inlog (geheim omhoog, bereikbaar omlaag) en een back-up (bereikbaar en kloppend omhoog, geheim kan omlaag door de extra kopie).

## Zelfstandig werken

**Slide 16, 11 minuten.** Begin pas als moment 3 en 5 goed gingen; anders eerst opdracht 1b klassikaal. De slide toont de instructie:

- Wat: havo opdracht 2 en 3a tot en met 3c, vwo opdracht 2 en 3a tot en met 3g. Vond je opdracht 1 lastig, begin dan met 1b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp.
- Hoe lang: 11 minuten, met de timer op de slide.
- Hulp: eerst de buur, dan jij.
- Klaar: opdracht 6. Opdracht 4 en 5 zijn huiswerk.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 1b | Afwegingen aanvullen | wie 1 lastig vond | wie 1 lastig vond | 3 |
| 2 | Vijf maatregelen: omhoog en omlaag | in de les | in de les | 5 (havo), 4 (vwo) |
| 3a tot en met 3c | Uitvaltijd en de kosten van uitval | in de les | in de les | 6 (havo), 4 (vwo) |
| 3d tot en met 3g (vwo) | Twee onderdelen na elkaar | overslaan | in de les | 3 |
| 4 | De uitvaltijd in Python voorspellen, onderzoeken en schrijven | huiswerk (a tot en met e) | huiswerk (a tot en met f) | 10 |
| 5 (vwo) | Kloppend controleren met een hash | extra | huiswerk | 10 |
| 6 (extra) | Een eigen systeem afwegen | extra | extra | 10 |

Loop eerst langs wie bij de wisbordjes twijfelde; wie bij moment 3 of 5 fout zat, werkt de eerste minuten met jou aan opdracht 1b. Geef feedback op de aanpak, bijvoorbeeld "Wat is je volgende stap?" of "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten.** Drie vragen op het briefje onderaan het werkblad, met naam, inleveren bij de deur:

1. De webagenda van de huisarts: per eigenschap hoog, midden of laag, met één zin reden. (doel 1)
2. Je versleutelt alle bestanden met één sleutel. Wat gaat omhoog en wat kan omlaag? (doel 2, goed: geheim omhoog, bereikbaar omlaag)
3. Een dienst belooft 99,99%. Hoeveel minuten per jaar is hij uit de lucht? (doel 3, goed: ongeveer 53, precies 52,6)

Noteer na de les per vraag het percentage goed. Is vraag 2 onder 80%, geef dan aan het begin van N1.3 één voorbeeld van een maatregel met wat omhoog en omlaag gaat.

**Slide 18, 1 minuut.** Vooruitblik: vandaag zag je wat er op het spel staat en wat een maatregel kost. In N1.3 komt een oorzaak van zwakke plekken: een programma dat zijn invoer te veel vertrouwt.

## Differentiatie havo/vwo

- **Havo:** opdracht 2 en 3a tot en met 3c in de les, thuis opdracht 4a tot en met 4e. Het belang met een reden bepalen en de uitvaltijd met de hand uitrekenen.
- **Vwo:** daarnaast opdracht 3d tot en met 3g (twee onderdelen na elkaar: de kansen vermenigvuldigen), thuis opdracht 4f en opdracht 5 (een hash laat zien dát iets veranderd is, niet door wie).
- **Sneller klaar:** opdracht 6, een eigen systeem afwegen.
- **Meer steun nodig:** opdracht 1b, waar de afwegingen half zijn ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Hoe zwaar een eigenschap weegt | belang | De schade bij uitval, hoog, midden of laag, met een reden | Het dossier: bereikbaar hoog, want zonder dossier geen zorg | "Ik vind geheim belangrijk" |
| Wat een maatregel kost | afweging | Een maatregel verhoogt de ene eigenschap en kan een andere verlagen | Versleutelen: geheim omhoog, bereikbaar omlaag | Een maatregel waar alles omhoog gaat |
| Het deel van de tijd dat het werkt | beschikbaarheidspercentage | Het deel van de tijd dat het systeem werkt | 99,9% is 8,76 uur uitval per jaar | De uitvaltijd zelf |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Alles is even belangrijk | Overal ongeveer 3, 3 en 4 bij slide 3 | Precies tien punten laten verdelen (slide 3) | Slide 4: het weer en het dossier naast elkaar | Hypothese |
| Een maatregel is altijd goed | C bij moment 3 | Bij elke klik laten voorspellen wat omlaag gaat (slide 8) | Slide 8: elke stap kost een eigenschap | Hypothese |
| Veilig is hetzelfde als goed | "Alleen de eigen arts mag erbij, perfect" bij slide 8 | Bij elke stap vragen wie er nu niet bij kan | Slide 8, klik 2: bereikbaar is bijna weg | Hypothese |
| 99% is bijna 100%, dus genoeg | Schat een paar minuten bij slide 11 | Eerst laten schatten, dan rekenen | Slide 11: 87,6 uur is ruim 3,5 dag | Hypothese |
| Beschikbaarheid gaat alleen over de computer | Noemt alleen "de server is stuk" | Een voorbeeld met een kwijte sleutel of een afwezige bewaker (moment 3) | Ook een kwijte sleutel maakt iets onbereikbaar | Hypothese |

## Materiaal

- De [dia's](slides.md). Slide 4 bedien je zelf in het venster dat de klas ziet; slide 8, 11 en 14 gaan per klik, ook terug.
- Het [werkblad](werkblad.md), één per leerling, met het exit-ticket onderaan.
- Wisbordjes en stiften.
- Een computer met Python, thuis, voor opdracht 4 en 5.
- Een jaar telt in deze les 365 × 24 = 8760 uur; schrikkeljaren tellen niet mee.
