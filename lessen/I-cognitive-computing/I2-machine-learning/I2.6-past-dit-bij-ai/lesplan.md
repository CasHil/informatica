# Lesplan I2.6: Past dit probleem bij AI? Vooroordelen en grenzen

| | |
| --- | --- |
| **Code** | I2.6 |
| **Domein** | I Cognitive computing, subdomein I2 Kenmerken (machine learning) |
| **Eindtermen** | I2 (de kenmerken van cognitive-computingsystemen uitleggen, het verschil met traditionele artefacten, en beoordelen of een probleem zich ervoor leent), F2 (maatschappelijke gevolgen van informatiesystemen beoordelen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | I2.5 Taalmodellen: het volgende woord voorspellen |
| **Volgende les** | I3.1 Practicum: een eigen model trainen |
| **Voorkennis** | een taalmodel voorspelt wat past, niet wat waar is (I2.5); een model leert uit voorbeelden, regels schrijf je zelf (I2.1); wat een model is en dat het leert uit trainingsdata en getest wordt op testdata (I2.2, I2.4); lijsten van dictionaries (D1.17, alleen vwo-opdracht 3) |

**Aansluiting op de buurlessen.** Ik gebruik de woorden van I2.2 tot en met I2.4: *model*, *trainen*, *trainingsdata* en *testdata*. Het woord *fout* heeft in I2.2 en I2.4 een vaste betekenis (de foutmaat van een model). Daarom heet de derde vraag hier "Wat kost een verkeerde uitkomst?": het gaat om de gevolgen voor mensen, niet om een getal. Het exit-ticket van I2.5 sorteerde briefjes op "liegen of opzoeken"; dat komt op slide 2 terug. De volgende les, I3.1, pakt het exit-ticket van deze les op (vraag 2) en gebruikt de map `materiaal` die ik op slide 16 uitdeel.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een probleem met drie vragen (kun je de regel opschrijven, zijn er veel goede voorbeelden, wat kost een verkeerde uitkomst) **beoordelen** of regels, een model dat uit voorbeelden leert of een mens het best past (evalueren). Je laat het zien door bij een nieuwe casus de drie vragen te beantwoorden en A, B of C te kiezen, met een reden;
2. met een tabel van besluiten uit het verleden **uitleggen** dat een model een vooroordeel uit de data overneemt, en waarom een kolom weghalen dat niet altijd oplost (begrijpen). Je laat het zien door in twee zinnen op te schrijven waarom een andere kolom de groep verraadt;
3. **uitleggen** waarom bij grote gevolgen een mens de uitkomst van een model moet kunnen nakijken en herstellen (begrijpen). Je laat het zien door in een of twee zinnen te zeggen wie anders de dupe is en wie het kan herstellen.

Waarom dit ertoe doet: leerlingen gaan zo'n model zelf trainen (I3.1) en er een toepassing voor bouwen (I3.2). Wie eerst kan beoordelen of AI past en waar het misgaat, kiest een betere toepassing en kan die beter verantwoorden. Het is ook wat het examen vraagt: beoordelen of een probleem zich voor cognitive computing leent.

De doelen komen op slide 6, na het stemspel waarin de klas de drie vragen zelf vindt. De slide toont per doel het werkwoord en het criterium. Doel 1 wordt gecontroleerd bij controle 1 en 4 en in exit-ticket 1, doel 2 bij controle 2 en in exit-ticket 2, doel 3 bij controle 3 en in exit-ticket 3.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag uit I2.5, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4 | Zes problemen, elk met stemmen op een wisbordje, daarna de verschillen bespreken | Kiest regels, voorbeelden of mens, verdedigt de keuze |
| 0:10 | Naam en doelen | 5, 6 | Geeft de drie vragen hun naam, noemt de doelen | Luistert |
| 0:12 | Voordoen | 7 | Past de drie vragen hardop toe op één casus | Zegt het antwoord voor de klik |
| 0:16 | Controle van begrip | 8 | Wisbordvraag (controle 1) | Schrijft, steekt op |
| 0:18 | Uitleg stap 2 | 9 | Laat 24 besluiten ordenen, steeds één klik | Voorspelt eerst, kijkt dan |
| 0:23 | Controle van begrip | 10 | Wisbordvraag over de kolom weghalen (controle 2) | Schrijft, steekt op |
| 0:25 | Uitleg stap 3 | 11 | Risicoklassen van de Europese AI-verordening | Luistert, noemt een voorbeeld |
| 0:28 | Controle van begrip | 12 | Wisbordvraag over de mens bij de uitkomst (controle 3) | Schrijft, steekt op |
| 0:30 | Begeleide inoefening | 13 | Casus samen, daarna een casus alleen (controle 4) | Past de drie vragen toe |
| 0:36 | Zelfstandig werken | 14 | Loopt rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 7 + 2 + 4 + 2 + 5 + 2 + 3 + 2 + 6 + 10 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is stap 2 op slide 9: 5 minuten, met een voorspelling vooraf en een klik per tabel.

Loopt de les uit: slide 11 (de AI-verordening) vervalt als eerste en gaat naar het werkblad (opdracht 5). Daarna kort ik het zelfstandig werken in. Het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit I2.5: een chatbot noemt een bron die niet bestaat. Waarom kan dat? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (het model voorspelt wat past, het controleert niet of het waar is).
- Wie A kiest (het zocht in een database), gaat nog uit van opzoeken.
- Wie B kiest (het wilde liegen), geeft het model een bedoeling.
- Wie D kiest (de computer is kapot), ziet niet dat dit gewoon werkt zoals het gemaakt is.
- Ophaalvraag uit een eerdere unit, mondeling (I1.2): "Welk van de vier processen waarnemen, leren, redeneren en handelen is het proces waarin een vooroordeel uit voorbeelden terechtkomt?" Leren. Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen. Noemt iemand waarnemen, dan vraag ik: "Waar kwamen de voorbeelden vandaan?" Dit heb ik straks nodig bij slide 9.
- Brugzin: "Zo'n model is goed in sommige taken en slecht in andere. Vandaag leren jullie van tevoren zien welke."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Soms is een regel genoeg, soms leer je uit voorbeelden, soms moet een mens beslissen (zelf ontdekt) | Geen naam, nog geen criteria |
| 1 | 5, 7, 8 | Drie vragen: kun je de regel opschrijven, zijn er veel goede voorbeelden, wat kost een verkeerde uitkomst | Geen vierde vraag; eerlijkheid komt in stap 2 |
| 2 | 9, 10 | Een model neemt vooroordelen over uit de data, ook als je de gevoelige kolom weghaalt | Geen maatregelen of rekenmethodes tegen vooroordeel |
| 3 | 11, 12 | Hoe groter de gevolgen van een fout, hoe meer toezicht van een mens | Geen wetsartikelen; alleen de vier risicoklassen |

**Ontdekken (slide 3 en 4, 7 minuten).**

1. Slide 3: "Wie moet dit doen: een regel, een model, een mens?" Ik leg de drie antwoorden uit: A regels (iemand schrijft ze op), B voorbeelden (een model leert ze), C een mens beslist, eventueel met hulp.
2. Slide 4: zes problemen, elk met één klik. Voor elke klik: iedereen schrijft A, B of C op het wisbordje en steekt op. Bij onenigheid vraag ik twee leerlingen met een andere letter om hun reden. Ik zeg zelf nog niet wat goed is.
3. Na de zesde klik: "Wat wist je bij de eerste drie, en waar twijfelde je?" De twijfel zit bij 4, 5 en 6. Ik vraag: "Wat moet je weten om te kiezen?" De klas zegt, in eigen woorden: kun je de regel opschrijven, heb je voorbeelden, wat gebeurt er als het fout gaat. Ik schrijf die drie op het bord.

Vragen die helpen: "Kan iemand de regel opschrijven?", "Hoe erg is één fout?", "Wie wordt er geraakt?"

**Tabel van besluiten (slide 9).** De klas voorspelt eerst waar een model naar zou kijken. Ik laat de klas letten op de kleur: hoeveel gele blokjes (toegelaten) per wijk, per cijfer en per club. Een leerling verklaart daarna waarom een leerling met een 9 in wijk B minder kans heeft dan een leerling met een 5 in wijk A.

**Verbinding:** op slide 11 koppel ik de risicoklassen aan de derde vraag van slide 5 (wat kost een verkeerde uitkomst): de wet zegt in vier klassen wat dezelfde vraag voor de samenleving betekent. Op slide 9 koppel ik de tabel aan het model uit I2.4: het model telt wat in de trainingsdata staat.

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** Casus: een school wil met een model kiezen wie extra begeleiding krijgt. Eén klik per vraag. Eerst vraag ik de klas het antwoord, dan klik ik.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerste vraag: kun je de regel opschrijven? Wie extra begeleiding nodig heeft: ik zou niet weten welke regel dat is. Een cijfer onder de 5,5? Dat mist de leerling die thuis iets heeft meegemaakt. Dus geen duidelijke regel." |
| 2 | "Tweede vraag: zijn er veel goede voorbeelden? We hebben oude lijsten van wie begeleiding kreeg. Maar waren dat de goede keuzes, of de keuzes die toen werden gemaakt? Dat is niet hetzelfde. Hier is het antwoord: er zijn voorbeelden, maar twijfelachtig." |
| 3 | "Derde vraag: wat kost een verkeerde uitkomst? Als het model iemand overslaat, krijgt die leerling geen hulp. Dat is groot. Als het model iemand te veel kiest, kost het hulp die elders nodig is. Fouten hebben hier echte gevolgen." |
| 4 | "Mijn conclusie: een model kan helpen een lijst te maken, maar een mens beslist. Ik heb dus niet alleen 'ja of nee' gezegd. Ik heb gezegd wat het model mag doen en wie het laatste woord heeft." |

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op het wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Een app controleert of een getal priem is. Wat past? | A (regels: er is een exacte methode) | 1 | Terug naar slide 4, probleem 1: kun je de regel opschrijven? |
| 2 | 10 | Je haalt de kolom "wijk" uit de data. Is het probleem weg? | B (nee, een andere kolom verraadt de wijk) | 2 | Terug naar slide 9, klik 2: de kolom "club" geeft hetzelfde beeld |
| 3 | 12 | Een model beslist mee over toeslagen en heeft meestal gelijk. Wat moet er blijven? | D (een mens die kan nakijken en herstellen) | 3 | Terug naar de risicoklassen: wat zit bovenaan en waarom |
| 4 | 13 | Een casus alleen: antwoord op de drie vragen | zie antwoorden, casus 1c | 1 | Opdracht 1b samen doen |

De goede letters zijn C (voorkennis), A, B, D: opeenvolgende vragen hebben nooit dezelfde letter.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (leren van voorbeelden): de leerling denkt dat AI altijd beter is. Antwoord C (beide even goed): ook dat is een misconceptie, want een regel is goedkoper, sneller en volledig uit te leggen. Antwoord D (geen van beide): de leerling begrijpt het probleem niet.
- Moment 2, antwoord A (ja): de leerling denkt dat een kolom weghalen de oorzaak wegneemt. Antwoord C (het model werkt niet meer): de leerling denkt dat de data dan onbruikbaar is. Antwoord D (alleen als de cijfers hoog zijn): geen verband.
- Moment 3, antwoord A (niemand, 95% is genoeg): de leerling denkt dat een percentage de gevolgen voor de overige 5% rechtvaardigt. Antwoord B (een model zonder fouten): bestaat niet. Antwoord C (niemand, het model beslist): negeert wie er geraakt wordt.
- Moment 4: zie casus 1c in de antwoorden. Wie alleen "AI" of "geen AI" zegt, geeft geen reden; vraag door op de drie vragen.

**Ik doe, wij doen, jij doet (slide 13, 6 minuten), werkblad opdracht 1.** Ik doe: de casus van slide 7. Wij doen: casus 1a (de bibliotheek), de klas noemt de drie antwoorden en ik schrijf ze op. Jij doet: casus 1b alleen, daarna op het wisbordje een van A, B of C.

## Zelfstandig werken

**Slide 14, 10 minuten.** Begin pas als controle 2 en 3 goed gingen. Gingen ze niet goed, doe dan eerst casus 1b klassikaal.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo en vwo opdracht 1c en 2; vwo ook 2f. Opdracht 3, 4 en 5 zijn huiswerk.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1c | verdieping | Een casus met grote gevolgen beoordelen | in de les | in de les | 3 |
| 2 | vastzetting (a tot en met e), verdieping (f) | Uit de tabel met 24 besluiten tellen per wijk, per cijfer en per club | in de les (a tot en met e) | in de les (a tot en met f, 7 minuten) | 6 |
| 3 | synthese | Python: de kans per kolom laten uitrekenen | extra, huiswerk | huiswerk | 15 |
| 4 | verdieping | Stellingen over grenzen van AI | huiswerk | huiswerk | 8 |
| 5 | vastzetting | Vier systemen in een risicoklasse zetten | in de les als er tijd is | huiswerk | 5 |
| 6 | synthese | Een eigen probleem kiezen en beoordelen (aanloop naar I3.2) | extra | extra | 10 |

Wie bij controle 2 of 3 fout had, werkt de eerste minuten met mij aan casus 1b en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij 1c vraag ik "Wat is je volgende stap?", bij 2 "Hoe controleer je dat je telling klopt?".

Havo in de les: 1c en 2 (9 minuten). Vwo in de les: 1c en 2 inclusief 2f (10 minuten). Opdracht 3 vraagt een computer en is voor vwo huiswerk, voor havo een extra.

**Huiswerk:** havo ongeveer 15 minuten (opdracht 4 en 5), vwo ongeveer 30 minuten (opdracht 3, 4 en 5). Een computer opstarten en de code overtypen kost ongeveer 3 minuten; daarom is opdracht 3 voor niemand les.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Op een briefje, naam erop, inleveren bij de deur:

1. Noem de drie vragen waarmee je beoordeelt of AI past. (doel 1)
2. Een model leert uit besluiten van vroeger. Waarom kan het oneerlijk zijn voor een groep, ook als je de kolom met die groep weghaalt? (doel 2; antwoord: de besluiten van vroeger waren al oneerlijk, andere kolommen verraden de groep)
3. Waarom moet bij grote gevolgen een mens kunnen nakijken en herstellen? (doel 3)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: alle drie de vragen … %, twee of minder … %. Vraag 2: "andere kolom verraadt de groep" of "besluiten van vroeger" … %, "het model discrimineert zelf" of "de computer is racistisch" … %. Vraag 3: goed … %, fout … %. Is bij vraag 2 minder dan 80% goed, dan begin ik I3.1 met een mondelinge vraag: "Waarom blijft de oneerlijkheid als je de kolom weghaalt?" Ik laat een leerling antwoorden, wacht minstens drie seconden, en zeg dan dat het model leert uit data die mensen maakten.

Slide 16 is de vooruitblik: volgende les train je zelf een model en kijk je wat het leert. Ik deel dan de map `materiaal` van I3.1 uit, zodat de leerlingen hem op hun laptop hebben.

## Differentiatie havo/vwo

- **Havo:** de drie vragen toepassen op casussen, vooroordeel lezen uit tellingen op papier, de vier risicoklassen herkennen. Python is huiswerk en mag met de code erbij.
- **Vwo:** hetzelfde, en in opdracht 3 (huiswerk) de kans per kolom met een functie laten uitrekenen over een lijst van dictionaries. Daarna de vraag waarom "wijk" en "club" hetzelfde beeld geven (proxy: een kolom die een andere kolom verraadt).
- **Sneller klaar (beide):** opdracht 6, een eigen probleem kiezen en met de drie vragen beoordelen. Dat is de aanloop naar de eindopdracht (I3.2).
- **Meer steun nodig:** opdracht 1b met de drie vragen als zinnen ingevuld ("De regel kan ik opschrijven: ja of nee").

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Vooroordeel in data | vooroordeel | Een patroon in de trainingsdata dat sommige groepen benadeelt en dat het model overneemt | Wijk B wordt vaker afgewezen in de tabel van 24 besluiten | Een rekenfout in het programma |
| Proxy | proxy | Een kolom die een andere kolom verraadt | "Club" verraadt de wijk | De kolom "wijk" zelf |
| Mens in de lus | mens die nakijkt | Iemand die de uitkomst kan nakijken en herstellen | Een medewerker die een afwijzing opnieuw bekijkt | Iemand die de uitkomst alleen ziet |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| AI is altijd beter dan regels | Antwoord B of C bij controle 1 | Eerst de vraag "kun je de regel opschrijven?" stellen (slide 5) | Slide 4, probleem 1 en 4: een regel is exact, uit te leggen en gratis | Hypothese |
| Een computer is neutraal | "Het is een machine, dus eerlijk" | Bij slide 9 vooraf laten voorspellen waar het model naar kijkt | Slide 9: het model leert de besluiten van mensen | Hypothese |
| Het vooroordeel zit in het model zelf | "Het model is racistisch"; exit-ticket 2 | Zeggen "het model telt wat in de data staat" | Het model telt wat in de data staat; de data weerspiegelt het verleden | Hypothese |
| Gevoelige kolom weghalen lost het vooroordeel op | Antwoord A bij controle 2 | Slide 9 eerst per wijk en per club laten tellen | Slide 9, klik 2: club geeft hetzelfde beeld als wijk | Hypothese |
| 95% goed is goed genoeg | Antwoord A bij controle 3 | Bij elk percentage vragen wie de rest is | Vraag: "Wie zijn de overige 5%?" En: 95% op testdata uit dezelfde oude besluiten meet alleen hoe goed het model die besluiten nabootst | Hypothese |
| Een mens in de lus lost alles op | "Dan kijkt er toch iemand naar" | Bij de mens zeggen wat hij moet kunnen: nakijken, herstellen, tijd hebben | Alleen als die mens kan nakijken, de uitkomst kan herstellen en echt tijd heeft | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- I2.6` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) en [antwoorden](antwoorden.md). Het werkblad heeft de tabel met 24 besluiten (verzonnen gegevens).
- Wisbordjes en stiften (iedereen antwoordt bij de controlemomenten, doel 1 tot en met 3), briefjes voor het exit-ticket (doel 1 tot en met 3). Een computer met Python voor opdracht 3 (huiswerk, doel 2).
- Slide 4 en 7 gebruiken het eigen onderdeel `Keuzerij` (doel 1), slide 9 het eigen onderdeel `Besluiten` (doel 2). Het beeld hangt alleen aan het kliknummer: vooruit, terug en springen geven hetzelfde beeld.
- Python 3.11 of nieuwer. Er staat geen foutmelding op een slide.
- **Bronnen en jaartallen (feiten over regelgeving en voorbeelden veranderen).** Ik heb geen bron kunnen openen; alles hieronder komt uit mijn eigen kennis.
  - Verordening (EU) 2024/1689, de AI-verordening (in het Engels "AI Act"): in werking getreden op 1 augustus 2024. De verboden praktijken gelden vanaf 2 februari 2025, de regels voor algemene AI-modellen vanaf 2 augustus 2025, de meeste regels voor hoog-risicosystemen vanaf 2 augustus 2026. Nakijken: de datums, want er lag eind 2025 een voorstel om delen uit te stellen, en de stand in december 2026. Bron om na te kijken: eur-lex.europa.eu en digital-strategy.ec.europa.eu.
  - De vier klassen op slide 11 (onaanvaardbaar, hoog, beperkt, minimaal) komen uit de uitleg van de Europese Commissie. De voorbeelden zijn bewust algemeen gehouden. Nakijken: of de voorbeelden nog kloppen.
  - Jeffrey Dastin, Reuters (2018): een selectiemodel voor sollicitaties dat een groot webbedrijf bouwde bleek vrouwen te benadelen omdat het leerde van eerdere aannames; het bedrijf stopte ermee. Nakijken: de feiten. Noem het in de les als "een groot techbedrijf".
  - Autoriteit Persoonsgegevens (2020): onderzoek naar het gebruik van nationaliteit in een risicomodel bij kinderopvangtoeslag; de AP oordeelde dat dit onrechtmatig en discriminerend was. Parlementaire ondervragingscommissie, "Ongekend onrecht" (december 2020). Nakijken: de exacte formuleringen. In de les gebruik ik dit alleen als voorbeeld van een systeem waarbij gevolgen groot waren en niemand de uitkomst goed kon nakijken; ik noem geen personen.
  - Alle gegevens in de tabel met 24 besluiten zijn verzonnen. Er zijn geen echte wijken, scholen of leerlingen.
