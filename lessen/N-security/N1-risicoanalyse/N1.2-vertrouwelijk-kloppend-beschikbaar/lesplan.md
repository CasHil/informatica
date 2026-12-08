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

**Aansluiting op E2.1 en N1.1.** E2.1 gaf de drie eigenschappen en liet de leerlingen zes gevallen indelen: *welke* eigenschap raakt het. Dat herhaal ik niet; de les begint met één ophaalvraag. Wat hier nieuw is: de eigenschappen wegen niet even zwaar, een maatregel die één eigenschap beschermt kan een andere schaden, en één eigenschap (beschikbaarheid) kun je meten. De woorden van N1.1 (activum, aanvaller, kwetsbaarheid, bedreiging) gebruik ik als bekend. E2.1 gebruikte de vaktermen (en "gegevens kloppen en blijven heel" bij integriteit). Hier komen de korte namen erbij: geheim voor vertrouwelijkheid, kloppend voor integriteit, bereikbaar voor beschikbaarheid. Ze staan al bij de antwoordopties van de ophaalvraag (slide 2), zodat ze bekend zijn voor het ontdekken begint; op de balken van slide 8 staan alleen de korte namen.

**Een schatting, geen meting.** Het belang (hoog, midden, laag) en de niveaus op de balken van slide 8 zijn een oordeel van mensen met een reden, geen getal uit een meting. Twee goede mensen kunnen verschillen. Ze moeten wel kunnen uitleggen waarom. Dit is de voorbereiding op de risicoanalyse in N1.5 (titel in `curriculum.md`); daar worden kans en schade systematisch gewogen. Vandaag alleen: wat weegt het zwaarst, en wat kost een maatregel.

**Wat bewust weg is.** Kans en schade als getal (N1.5). Welke maatregelen bestaan en hoe ze werken (N2). Mensen als zwakke plek (N1.4). Authenticiteit en onloochenbaarheid als aparte eigenschappen. Het onderscheid tussen beschikbaarheid en betrouwbaarheid.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. voor een systeem per eigenschap (geheim, kloppend, bereikbaar) hoog, midden of laag **kiezen** en dat met één zin motiveren door te zeggen wat er misgaat bij uitval (beoordelen). Je laat het zien door bij de webagenda van de huisarts per eigenschap een niveau met één zin reden op te schrijven;
2. bij een maatregel **noemen** welke eigenschap omhoog gaat en welke omlaag kan, en die afweging in één zin verwoorden (toepassen). Je laat het zien door dat bij een maatregel voor het huisartsdossier op het wisbordje te schrijven;
3. uit een beschikbaarheidspercentage de uitvaltijd per jaar **berekenen** (toepassen). Je laat het zien door de uitvaltijd bij 99,9% en 99,99% uit te rekenen.

Waarom dit ertoe doet: wie alles even zwaar neemt, geeft tijd en geld uit aan de verkeerde plek. En een maatregel is geen gratis cadeau: wie hem kiest zonder te kijken wat hij kost, maakt het soms erger.

De doelen komen op slide 5, na de ontdekking. De slide toont per doel het werkwoord en het criterium. Dat is bewust: de klas heeft dan zelf gezien dat de verdeling per systeem verschilt, en doel 1 zou dat verklappen.

## Lesverloop in één oogopslag

| Tijd | Min | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- | --- |
| 0:00 | 3 | Voorkennis activeren | 2 | Ophaalvraag over integriteit (controle 1) | Schrijft een letter, steekt op |
| 0:03 | 8 | Ontdekken | 3, 4 | Tien punten per systeem, daarna de klasverdeling invoeren | Verdeelt in tweetallen, stemt, noemt redenen |
| 0:11 | 1 | Leerdoelen | 5 | Noemt de doelen en het waarom | Luistert |
| 0:12 | 3 | Uitleg stap 1 | 6, 7 | Het belang en de schade bij uitval, wisbordvraag (controle 2) | Schrijft, steekt op |
| 0:15 | 5 | Uitleg stap 2 | 8, 9 | De afweging met de balken, wisbordvraag (controle 3) | Voorspelt omhoog of omlaag, schrijft, steekt op |
| 0:20 | 6 | Uitleg stap 3 | 10, 11, 12, 13 | Percentage naar uitvaltijd, de code, wisbordvraag (controle 4) | Schat, voorspelt, schrijft, steekt op |
| 0:26 | 4 | Voordoen | 14 | Denkt hardop bij een digitale toets | Kijkt, zegt het niveau voor |
| 0:30 | 5 | Begeleide inoefening | 15 | Ik doe, wij doen, jij doet met het huisartsdossier (controle 5) | Werkblad opdracht 1, wisbordje |
| 0:35 | 11 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | 4 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 3 + 8 + 1 + 3 + 5 + 6 + 4 + 5 + 11 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is stap 2 op slide 8 en 9: 5 minuten, waarin de klas bij elke klik eerst voorspelt.

**Loopt de les uit:** sla slide 12 (de code) over en laat de uitkomst op slide 11 voor zich spreken; kort daarna het zelfstandig werken in tot opdracht 2. Het exit-ticket gaat nooit weg.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Een cijfer in het systeem verandert stilletjes van 7 in 4. Welke eigenschap is geraakt? Iedereen schrijft een letter en steekt op mijn teken tegelijk op.

- Goed antwoord: B, integriteit (E2.1).
- Wie A kiest (vertrouwelijkheid), denkt dat "niemand merkt het" geheim betekent. Vraag: "Heeft iemand het cijfer gelezen of veranderd?"
- Wie C kiest (beschikbaarheid): "Kon je erbij?"
- Ophaalvraag uit een eerdere unit, mondeling (D1.4): "Wat geeft `(100 - 99) / 100` in Python?" Nul komma nul één (`0.01`). Ik wacht drie seconden en kies een leerling met een naamstokje; een tweede leerling zegt in eigen woorden in welke volgorde Python rekent. Wie het niet weet, is nog niet klaar voor slide 12: ik loop die som dan eerst op het bord na, haakjes eerst.
- Overgang: "Alle drie belangrijk. Maar even belangrijk? Dat gaan we uitzoeken."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Wat het zwaarst weegt, hangt van het systeem af (zelf ontdekt) | Nog geen namen |
| 1 | 6, 7 | Het belang is de schade bij uitval, in hoog, midden of laag, met een reden | Kans, getallen (N1.5) |
| 2 | 8, 9 | Een maatregel verhoogt de ene eigenschap en kan een andere verlagen: een afweging | Welke maatregelen er zijn (N2) |
| 3 | 10, 11, 12, 13 | Beschikbaarheid is te meten als percentage, en dat percentage vertaalt zich in uitvaltijd | Meten van geheim of kloppend |

**Ontdekken (slide 3 en 4, 8 minuten).**

1. Slide 3, 5 minuten: in tweetallen verdelen de leerlingen per systeem tien punten over geheim, kloppend en bereikbaar (werkblad opdracht 0). Vier systemen: het dossier op de spoedeisende hulp, een weer-app, het saldo in een bank-app, het rooster op de schoolsite. Regel: precies tien punten, dus kiezen. Ik loop rond en luister naar redenen: "als dit uitvalt, dan ...".
2. Slide 4, 3 minuten: de klas stemt. Per systeem vraag ik: "Wat kreeg de meeste punten?" en voer met de knoppen de meest gekozen verdeling in. Bij het dossier is er geen duidelijke winnaar (geheim én bereikbaar), bij de weer-app valt alles laag uit, bij het bank-saldo staat kloppend meestal bovenaan. Er is geen goed antwoord, de reden telt.
3. Een leerling zegt de ontdekking in één zin: "Het hangt van het systeem af wat het zwaarst weegt."

**Afweging (slide 8, 4 minuten).** Bij elke klik voorspelt de klas eerst wat omhoog en omlaag gaat. Ze let op de balken die veranderen; na de klik verklaart een leerling waarom de ene balk zakt.

**Uitvaltijd (slide 10 tot en met 12, 5 minuten).** De klas schat eerst per percentage de uitval in uren en let daarna op hoe elke extra negen de uitval tien keer kleiner maakt. Een leerling verklaart waarom 99% toch ruim drie dagen is.

**Verbinding:** op slide 12 laat ik zien dat de code dezelfde som is als op slide 11, dus van rekenen met de hand naar Python (twee weergaven van hetzelfde).

Ik zeg tot slide 5 niets over goed of fout. Vragen die helpen: "Waarom kreeg het weer niets bij geheim?" "Waarom het saldo wel bij kloppend?"

## Voordoen (hardop denken)

**Slide 14, 4 minuten.** Een digitale toets op school. Eerst per eigenschap het belang met reden, daarna de afweging. Eén klik per eigenschap.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst geheim. Als de vragen vooraf uitlekken, is de toets niets meer waard. Hoog." |
| 2 | "Dan kloppend. Wat als een antwoord verloren gaat of verandert? Het systeem bewaart na elke vraag, dus dat is zeldzaam. Midden." |
| 3 | "Bereikbaar. Alleen tijdens het uur van de toets, maar dan is uitval een ramp: iedereen moet opnieuw. Hoog, maar alleen in dat uur." |

Daarna de afweging, zonder klik: "Een maatregel: de toets alleen vanaf het schoolnetwerk. Dat verhoogt geheim, want niemand kan thuis meekijken. Het verlaagt bereikbaar: valt het schoolnetwerk uit, dan kan niemand toetsen. Mijn oplossing: antwoorden lokaal bewaren, dan kan de toets doorgaan." Vanaf klik 2 laat ik de klas het niveau eerst zeggen.

**Slide 12 (de code), 1 minuut.** Ik loop de code regel voor regel na en zeg de waarden hardop: "percentage is 99. Een jaar is 365 keer 24, dat is 8760 uur. 100 min 99 is 1. 8760 keer 1 is 8760, gedeeld door 100 is 87,6." Haken leerlingen af, dan reken ik dezelfde som op het bord met de hand en loop ik de code daarna nog een keer na.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Cijfer 7 wordt stil een 4. Welke eigenschap? | B, integriteit | voorkennis | De drie woorden op het bord, elk met een voorbeeld uit E2.1 |
| 2 | 7 | Brandmelder op school: welke eigenschap weegt het zwaarst? | C, beschikbaarheid | 1 | Nog een geval (de weer-app) en laat de reden zeggen |
| 3 | 9 | Bewaker bij het archief: wat gaat omhoog en omlaag? | A, geheim omhoog en bereikbaar omlaag | 2 | Nog een maatregel op het bord: een kopie op een andere plek |
| 4 | 13 | Dienst belooft 99,9%: hoeveel uur per jaar uit de lucht? | B, 8,8 uur | 3 | Samen op het bord: 100 min 99,9 is 0,1; 0,1% van 8760 |
| 5 | 15 | Maatregel voor het huisartsdossier met wat omhoog en omlaag gaat | zie hieronder | 2 | Opdracht 1b samen doen |

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 1.** Het dossier van de huisarts.

- Ik doe: rij 1 van de tabel. Maatregel: versleutelen. Omhoog: geheim. Omlaag: bereikbaar, als de sleutel kwijt is is alles kwijt.
- Wij doen: rij 2, een back-up op een andere plek, de klas zegt het voor.
- Jij doet: op het wisbordje een eigen maatregel met wat omhoog gaat en wat omlaag kan (controle 5). Goed zijn onder meer: dubbele inlog (geheim omhoog, bereikbaar omlaag); back-up (bereikbaar en kloppend omhoog, geheim kan omlaag want er is een extra kopie); streng wachtwoordbeleid (geheim omhoog, gemak omlaag).

Wat de foute antwoorden betekenen:

- Moment 2, antwoord B (integriteit): de leerling denkt aan een vals alarm; vraag "Wat is erger: één keer te veel of één keer te weinig?" Antwoord A: "Wie wil iets weten van een alarm?"
- Moment 3, antwoord C (alles omhoog): de leerling denkt dat een maatregel gratis is; terug naar slide 8. Antwoord B of D draait de eigenschappen om: vraag per eigenschap "Wie kan er nu wel of niet bij?"
- Moment 4, antwoord A (0,9 uur): de leerling rekent 0,1% van 8,76 in plaats van van 8760. Antwoord C: 1% in plaats van 0,1%. Antwoord D: 10% van het jaar.
- Moment 5, een maatregel zonder prijs ("een goed wachtwoord"): vraag "Wat kost het?". Of de eigenschappen omdraaien.

## Zelfstandig werken

**Slide 16, 11 minuten.** Begin pas als controle 3 en 5 goed gingen. Anders eerst opdracht 1b klassikaal en het zelfstandig werken inkorten.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 2, 3 en 7. Vond je 1 lastig, begin dan met 1b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Min | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1b | vastzetting | Afwegingen aanvullen | 3 | wie 1 lastig vond | wie 1 lastig vond |
| 2 | vastzetting | Vijf maatregelen: omhoog en omlaag | 5 | in de les | in de les (4 minuten) |
| 3 | vastzetting | Uitvaltijd uitrekenen, kosten van uitval | 6 | in de les | in de les (4 minuten) |
| 4 | synthese | Python: de uitvaltijd | 10 | huiswerk (4a tot en met 4c) | huiswerk (4a tot en met 4d) |
| 5 | verdieping | Python: kloppend controleren met een hash | 10 | extra | huiswerk |
| 6 | synthese | Een eigen systeem afwegen | 10 | extra | extra |
| 7 | verdieping | Twee onderdelen na elkaar | 3 | overslaan | in de les |

Het zelfstandig werken is 11 minuten en telt de opstarttijd van een computer niet: opdracht 4, 5 en 6 zijn huiswerk of extra. Huiswerk: havo ongeveer 10 minuten (opdracht 4a tot en met 4c), vwo ongeveer 20 minuten (opdracht 4 en 5). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 3 of 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 1b en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Wat is je volgende stap?", bij opdracht 3 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur.

1. De webagenda van de huisarts: per eigenschap hoog, midden of laag, met één zin reden. (doel 1)
2. Je versleutelt alle bestanden met één sleutel. Wat gaat omhoog en wat kan omlaag? (doel 2, antwoord: geheim omhoog, bereikbaar omlaag, want een kwijte sleutel betekent dat alles weg is)
3. Een dienst belooft 99,99%. Hoeveel minuten per jaar uit de lucht? (doel 3, antwoord: ongeveer 53 minuten, precies 52,6)

Na de les noteer ik per antwoord het percentage. Vraag 1: per eigenschap niveau met reden goed … %, zonder reden … %. Vraag 2: geheim omhoog en bereikbaar omlaag … %, "alles omhoog" … %, anders … %. Vraag 3: 52,6 … %, anders … %. Is minder dan 80% goed bij vraag 2, dan geef ik aan het begin van N1.3 één voorbeeld van een maatregel met wat omhoog en omlaag gaat op het bord (dat staat niet in het lesplan van N1.3 en kost 1 minuut).

Slide 18 is de vooruitblik: vandaag zagen we wat er op het spel staat en wat een maatregel kost. In N1.3 kijken we naar een van de oorzaken van zwakke plekken: een programma dat zijn invoer te veel vertrouwt.

## Differentiatie havo/vwo

- **Havo:** het belang bepalen met een reden (opdracht 1 en 2), de uitvaltijd uitrekenen met de hand en een rekenmachine (opdracht 3), de Python-functie lezen en uitvoeren (opdracht 4a tot en met 4c).
- **Vwo:** opdracht 7 (twee onderdelen die allebei moeten werken: de percentages vermenigvuldigen), opdracht 4d (een functie schrijven die een eis toetst) en opdracht 5 (kloppend controleren met een hash: je ziet dát iets veranderd is, niet door wie).
- **Sneller klaar (beide):** opdracht 6, een eigen systeem afwegen.
- **Meer steun nodig:** opdracht 1b, waar de afwegingen half zijn ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Hoe zwaar een eigenschap weegt | belang | De schade bij uitval, hoog, midden of laag, met een reden | Het dossier: bereikbaar hoog, want zonder dossier geen zorg | "Ik vind geheim belangrijk" |
| Wat een maatregel kost | afweging | Een maatregel verhoogt de ene eigenschap en kan een andere verlagen | Versleutelen: geheim omhoog, bereikbaar omlaag | Een maatregel waar alles omhoog gaat |
| Het deel van de tijd dat het werkt | beschikbaarheidspercentage | Het deel van de tijd dat het systeem werkt | 99,9% is 8,76 uur uitval per jaar | De uitvaltijd zelf |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Alles is even belangrijk | "alle drie 3, 3 en 4" bij slide 3 (opdracht 0) | De klas eerst kiezen laten met precies tien punten (slide 3) | Slide 4: het weer en het dossier naast elkaar | Hypothese |
| Een maatregel is altijd goed | Antwoord C bij moment 3 | Bij elke klik eerst laten voorspellen wat omlaag gaat (slide 8) | Slide 8: elke stap kost een eigenschap | Hypothese |
| Veilig is hetzelfde als goed | "alleen de eigen arts mag erbij, perfect" bij de voorspelling op slide 8 | De vraag "wie kan er nu niet bij?" bij elke stap | Slide 8, klik 2: bereikbaar bijna weg | Hypothese |
| 99% is bijna 100%, dus genoeg | Een schatting van een paar minuten bij slide 11 | Eerst laten schatten en pas dan rekenen (slide 11) | Slide 11: 87,6 uur is ruim 3,5 dag | Hypothese |
| Beschikbaarheid gaat alleen over de computer | Noemt alleen "de server is stuk" (exit-ticket vraag 2) | Een voorbeeld met een kwijte sleutel of een afwezige bewaker (moment 3) | Ook een sleutel die kwijt is of een bewaker die er niet is | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- N1.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften voor de controle van begrip (alle doelen), briefjes voor het exit-ticket (doel 1 tot en met 3).
- Een computer met Python voor het huiswerk (opdracht 4, 5 en 6).
- Slide 4 is een interactief onderdeel dat de docent bedient, ook in het venster dat de klas ziet. Slide 8, 11 en 14 zijn click-driven: één klik per stap, ook terug klikken kan. De afwegingsbalken van slide 8 dienen doel 2 en de voorspelrijen van slide 11 doel 3.
- De rekening: een jaar heeft 365 × 24 = 8760 uur (schrikkeljaren negeren we). Python print `8.76`, met een punt als decimaalteken: dat is geen fout.

Aanname: N1.1 heeft de woorden activum, aanvaller, kwetsbaarheid, bedreiging en aanvalsoppervlak ingevoerd (ik heb die les zelf gebouwd). Wat N1.4 en N1.5 precies bevatten, weet ik niet; ik noem N1.5 alleen met de titel uit `curriculum.md`, "Een risicoanalyse maken", en beloof geen onderdeel daarvan.
