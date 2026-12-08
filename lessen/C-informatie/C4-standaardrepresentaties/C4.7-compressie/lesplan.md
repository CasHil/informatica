# Lesplan C4.7: Compressie, kleiner zonder verlies en met

| | |
| --- | --- |
| **Code** | C4.7 |
| **Domein** | C Informatie, subdomein C4 Standaardrepresentaties |
| **Eindtermen** | C4 (standaardrepresentaties van getallen en media gebruiken en aan elkaar relateren), B2 (boomstructuur lezen, vwo: een boom bouwen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C4.6 Geluid: meten wat je hoort |
| **Volgende les** | C4.8 Fouten ontdekken en herstellen |
| **Voorkennis** | bit, byte en `2 ** n` (C4.1), een zwart-wit plaatje als rijen pixels van één bit (C4.5), samples per seconde en bits per sample (C4.6), een boom met wortel, kant en blad (B2.3) |

Aanname over de buren (nagekeken tegen de lessen zelf): C4.5 laat zien dat een plaatje een rooster pixels is en dat een zwart-wit pixel één bit is; "een grijswaarde is 8 bits" zeg ik op slide 15 zelf erbij, want C4.5 doet dat alleen in een werkbladopdracht. C4.6 laat zien dat een cd 44 100 samples per seconde heeft met 16 bits per sample en twee kanalen, en sluit met de vraag hoe een liedje van ruim 40 MB als 4 of 5 MB op een telefoon past: slide 16 is het antwoord daarop. De getallen staan op slide 2, 15 en 16; wie ze mist, kan de les nog volgen omdat de berekening op het bord staat. Ik neem aan dat B2.3 een boom met wortel, takken en bladeren heeft laten tekenen en lezen. Ik leg dat hier niet opnieuw uit, ik gebruik alleen "links is 0, rechts is 1". Het bouwen van een boom met het idee van Huffman doet alleen het vwo, op het werkblad. Wat de les niet behandelt: de werking van JPEG of mp3 (alleen het idee "afronden"), LZ-codes zoals in zip, en de naam of het bewijs van Huffman.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een rij pixels van 24 bij 1 en een rij stukken (run-length) in elkaar **omzetten** (toepassen). Je laat het zien door rij c als stukken te schrijven, 0 6 12 6 terug te zetten naar pixels en te zeggen bij welk plaatje het geen winst oplevert;
2. een bitreeks met een codeboom (links 0, rechts 1) **lezen** (toepassen), en uitrekenen hoeveel bits een bericht kost met korte codes voor wat vaak voorkomt (vwo: zo'n boom zelf bouwen). Je laat het zien door 110010 met de boom te lezen en de bits van een weerbericht te tellen;
3. het verschil tussen compressie zonder verlies en met verlies **uitleggen** (begrijpen). Je laat het zien door te zeggen wanneer verlies mag en bij een voorbeeld te kiezen welk bestand dat niet mag.

Waarom dit ertoe doet: elke foto, elk liedje en elke film die je verstuurt of streamt is gecomprimeerd. Wie weet hoe, snapt waarom een plaatje korrelig wordt en waarom een zip van een werkstuk nooit één letter mag verliezen.

De doelen komen op slide 6, na het dicteerspel en de naam. Dat is een bewuste keuze: de leerlingen ontdekken eerst zelf dat je stukken kunt tellen in plaats van pixels, daarna zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over bits van een plaatje, wisbordjes | Rekent 24 maal 12, schrijft een letter |
| 0:03 | Ontdekken: dicteren | 3 | Geeft de opdracht, loopt rond en turft getallen | Dicteert in tweetallen een plaatje, de ander tekent |
| 0:06 | Ontdekken: tellen | 4 | Laat voorspellen, klikt de stukken van het huis uit | Schrijft een voorspelling, vergelijkt met 39 |
| 0:09 | Naam | 5 | Geeft het idee de naam run-length encoding | Luistert |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1, controle 1 | 7 | Eén idee: stuk, kleur wisselt, begin met wit | Schrijft een letter, steekt op |
| 0:13 | Uitleg stap 1, controle 2 | 8 | Laat A, B of C voorspellen en toont de bits | Schrijft een letter, steekt op |
| 0:15 | Begeleide inoefening, controle 3 | 9 | Rij a voor, rij b samen, rij c alleen | Werkblad opdracht 1, schrijft op wisbordje |
| 0:19 | Ontdekken deel 2 | 10 | Opdracht: een weerbericht in minder dan 48 bits | Bedenkt in tweetallen codes van nullen en enen |
| 0:21 | Uitleg stap 2 | 11 | Laat zien dat een code niet het begin van een andere mag zijn | Leest 0 1 voor en ziet het probleem |
| 0:23 | Voordoen | 12 | Leest 1001101110 met de boom, een klik per bit | Zegt de zin mee vanaf bit 4 |
| 0:26 | Controle 4 | 13 | Wisbordvraag: 110010 lezen | Schrijft een letter, steekt op |
| 0:27 | Controle 5 | 14 | Wisbordvraag: bits van het bericht tellen | Rekent zelf, schrijft een letter |
| 0:29 | Uitleg stap 3 | 15 | Bedient GrijsBeeld: afronden maakt run-length kleiner | Voorspelt, zegt waar het te veel wordt |
| 0:32 | Uitleg stap 3 | 16 | Cd tegen mp3, zonder nieuw begrip | Rekent het cd-getal na |
| 0:34 | Controle 6 | 17 | Wisbordvraag: welk bestand mag niet met verlies | Schrijft een letter, steekt op |
| 0:35 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 19 | Deelt het exit-ticket uit | Vult briefje in |
| 0:49 | Vooruitblik | 20 | Vraag: wat als een bit omvalt? | Luistert |

Totale tijd: 3 + 3 + 3 + 1 + 1 + 2 + 2 + 4 + 2 + 2 + 3 + 1 + 2 + 3 + 2 + 1 + 10 + 4 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is stap 3 op slide 15 en 16: 5 minuten, met voorspellingen van de klas erin.

Loopt de les uit: sla slide 16 (mp3) over en vertel het getal in één zin, en doe slide 15 alleen met de knoppen "niet" en "32". Daarna kort ik het zelfstandig werken in tot 7 minuten. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag: hoeveel bits heeft een zwart-wit plaatje van 24 bij 12 pixels, met één bit per pixel? Iedereen rekent en schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (288).
- Wie A (36) kiest, telt 24 en 12 op in plaats van ze te vermenigvuldigen. Laat het rooster zien: 12 rijen van 24.
- Wie C (144) kiest, rekent 12 maal 12 of deelt door twee. Vraag: "Hoe lang is een rij?"
- Wie D (24) kiest, telt één rij.
- Tweede vraag, mondeling, uit B2.3: "Hoe heet een knoop van een boom zonder kinderen?" Een blad. Dat heb ik straks nodig bij de codeboom. Zegt een leerling "een eindpunt" of "een tak", dan geef ik de naam en laat ik het bij slide 12 nog eens zien.
- Vervolgvraag, mondeling: "En als elke pixel 8 bits kreeg, zoals bij grijs?" Dat is 2304. Dat getal heb ik op slide 15 nodig.

Ik zeg erbij: onthoud 288. Zo meteen proberen we eronder te komen.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Je kunt stukken tellen in plaats van pixels (zelf ontdekt, daarna de naam run-length) | Nog geen bits per getal in de dicteerronde |
| 1 | 7, 8, 9 | Een rij begint met wit, de kleur wisselt per getal, en het helpt alleen bij lange stukken | Geen kleuren, geen waarden |
| 2 | 10, 11, 12 | Korte codes voor wat vaak voorkomt, en geen code mag het begin van een andere zijn | Hoe je de boom bouwt (vwo, werkblad) |
| 3 | 15, 16 | Afronden gooit informatie weg en maakt het kleiner: compressie met verlies | Hoe JPEG of mp3 echt werkt |

**Verbinding:** op slide 12 zeg ik dat de codeboom dezelfde boom is als in B2.3, nu met 0 en 1 op de kanten (van de vorige unit naar deze les), en op slide 16 haal ik het cd-getal van C4.6 terug.

**Ontdekken (slide 3 en 4, 6 minuten).**

1. Slide 3, tweetallen, 3 minuten. Eén dicteert het plaatje (het huis, 24 bij 12), de ander tekent het na op kladpapier met alvast getekende hokjes. Regel: elk getal dat je zegt kost een euro, wie met de minste euro's de tekening goed krijgt, wint. Ik zeg niets over run-length.
2. Ik loop rond en turf hoeveel getallen een tweetal zegt. Ik verwacht "rij 1 leeg" en "rij 2: 11 wit, 2 zwart, 11 wit". Sommigen noemen elke pixel. Vragen die helpen: "Wat zeg je bij een lege rij?" en "Hoe weet je partner dat het eerste getal wit is?" Afspraak die ze meestal zelf maken: elke rij begint met wit, begint hij met zwart, dan is het eerste getal 0.
3. Slide 4. Eerst voorspellen: "Hoeveel getallen heeft het hele plaatje nodig?" Iedereen schrijft een getal. Dan klik ik: 3 rijen, 8 rijen, alle rijen, en het totaal: 39 getallen. Ik vraag: "Wie had minder dan 39?" Een getal tot en met 24 past in 5 bits (2 tot de macht 5 is 32, uit C4.1). Dus 39 maal 5 is 195 bits tegen 288.
4. Slide 5. Dan pas de naam: run-length encoding. "Een run is een stuk gelijke pixels, length is de lengte. Je bewaart de lengtes."

## Voordoen (hardop denken)

**Slide 9, rij a, ik doe (2 minuten).** Rij a is `........####............`. Ik zeg:

1. "Ik begin bij wit. Ik tel de punten: acht."
2. "Dan wisselt het naar zwart. Vier hekjes."
3. "Dan weer wit: twaalf punten."
4. "Samen 8 plus 4 plus 12 is 24. Dat klopt met de lengte van de rij. Mijn antwoord is 8 4 12."

Rij b doen we samen: ik vraag eerst "Met welke kleur begint de rij?", de klas zegt "zwart", dus het eerste getal is 0. Rij c doet iedereen alleen op het wisbordje.

**Slide 12, 3 minuten.** De boom: zon 0, wolk 10, regen 110, storm 111. Ik lees 1001101110. Eén klik per bit. Ik zeg elke bit dezelfde drie vragen: "Welk bit? Welke kant op? Ben ik bij een blad?" Bij een blad: "Opschrijven en terug naar de wortel."

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Een 1: rechts. Nog geen blad, ik ga door." |
| 2 | "Een 0: links. Nu ben ik bij wolk. Opschrijven, terug naar de wortel." |
| 3 | "Een 0. Meteen een blad: zon. Opschrijven." |
| 4 | "Een 1: rechts." |
| 5 | "Weer een 1: nog steeds geen blad." |
| 6 | "Een 0: links, regen. Opschrijven." |
| 7 | "Een 1: rechts. Nog geen blad." |
| 8 | "Weer een 1: rechts. Nog steeds geen blad." |
| 9 | "Nog een 1: ik ben bij storm. Opschrijven, terug naar de wortel." |
| 10 | "Een 0: zon. Het bericht is klaar: wolk, zon, regen, storm, zon." |

Vanaf klik 4 laat ik de klas de drie vragen meezeggen. Ik benoem de keuze in de boom: zon komt het vaakst voor en hangt het dichtst bij de wortel, met 1 bit. Storm komt het minst voor en kost 3 bits. Tien bits voor vijf uren is hier net zoveel als de vaste code: de winst zit in een hele dag met veel zon.

## Begeleide inoefening en controle van begrip

Zes controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk, op een wisbordje of met een opgestoken letter, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje; een goed antwoord laat ik door een tweede leerling in eigen woorden herhalen. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Rij 3 5 16, begint met wit, 24 lang. Hoeveel zwarte pixels? | C (5) | 1 | Nog één rij op het bord, 0 4 20, en de klas zegt welke kleur het eerste stuk heeft |
| 2 | 8 | Welk plaatje krijgt na run-length meer bits: A (vlak), B (dambord), C (huis)? | B (1470 tegen 288) | 1 | Eén rij van het dambord als stukken op het bord (0 1 1 1 1 ...): elke pixel is een stuk |
| 3 | 9 | Rij c, `......##########......##`, als stukken | 6 10 6 2 | 1 | Nog één rij op het bord, `..####..####..####.....`, dan opdracht 1 samen |
| 4 | 13 | Lees 110010 met de boom | A (regen, zon, wolk) | 2 | Slide 12 nog een keer, nu met 110010, de klas zegt de zin mee |
| 5 | 14 | 14 keer zon, 6 wolk, 3 regen, 1 storm: hoeveel bits? | B (38) | 2 | Samen de bits van wolk uitrekenen (6 maal 2 is 12), de rest zelf |
| 6 | 17 | Welk bestand mag je niet met verlies comprimeren? | D (je werkstuk als tekstbestand) | 3 | Nog drie voorbeelden: een zip met programmacode, een foto op een app, een rekenblad |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (3): de leerling leest het eerste getal als zwart en vergeet de afspraak "begin met wit". Antwoord B (8): telt de twee kleine getallen bij elkaar. Antwoord D (16): kijkt naar het grootste getal.
- Moment 2, antwoord A: ziet dat het vlak weinig zwart heeft maar niet dat de stukken groot zijn. Antwoord C: laat zich leiden door de details van het huis.
- Moment 3, antwoord "6 10 6": het laatste stuk is vergeten, controleer altijd of het optelt tot 24. Antwoord "6 10 8": de laatste twee zwarte pixels zijn bij de witte geteld.
- Moment 4, antwoord B: zet de drie woorden in omgekeerde volgorde (leest van rechts naar links). Antwoord C: stopt te vroeg bij 11 of verwart regen en storm. Antwoord D: leest 110 goed, maar knipt 010 als 01 0 en dus in de verkeerde volgorde: hij ziet niet dat 0 al een blad is.
- Moment 5, antwoord A (24): geeft elk uur één bit. Antwoord C (36): geeft storm één bit in plaats van drie. Antwoord D (48): rekent nog met de vaste code.
- Moment 6, antwoord A, B of C: de leerling denkt dat alles wat groot is verlies mag hebben. Vraag: "Merk je één pixel of één toon die anders is?" Nee, bij plaatjes en geluid is het oog of het oor de rechter.

**Begeleide inoefening (slide 9, 4 minuten, werkblad opdracht 1).** Rij a doe ik voor, rij b doen we samen, rij c doet iedereen alleen op het wisbordje (moment 3). De drie rijen op slide 9 zijn dezelfde als op het werkblad.

## Zelfstandig werken

**Slide 18, 10 minuten.** Begin pas als moment 3, 5 en 6 goed gingen. Anders eerst opdracht 1d klassikaal en het zelfstandig werken inkorten tot 7 minuten.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2a, 2b, 3 en 4a; vwo opdracht 3a, 3b en 5a tot en met 5d. Vond je opdracht 1 lastig, begin dan met 1d.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6, als de computer er staat.

Vwo: de boom bouwen is niet voorgedaan. Ik doe daarom bij de start één minuut aan het bord voor de vwo-leerlingen voor: aantallen 5, 2, 1 en 1, steeds de twee kleinste samenvoegen (1 en 1 geeft 2, 2 en 2 geeft 4, 4 en 5 geeft 9), links 0 en rechts 1: 0, 10, 110, 111.

Budget per opdracht (alles op papier, de computer opstarten zou al 3 minuten kosten):

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1d | vastzetting | Een rij terugtekenen uit stukken | 2 | wie 1 lastig vond | wie 1 lastig vond |
| 2a, 2b | vastzetting | Een plaatje van 12 bij 6 als stukken en bits tellen | 3 | in de les | overslaan |
| 2c | verdieping | Het dambord van 12 bij 6 (75 getallen tellen) | 4 | huiswerk | overslaan |
| 3 | vastzetting | Berichten lezen en bits tellen met de boom (vwo: 3a en 3b, 3c is huiswerk) | 4 (vwo 3) | in de les | in de les |
| 4a | verdieping | Zonder of met verlies? Zes voorbeelden met reden | 3 | in de les | huiswerk |
| 4b | verdieping | Opslag van een liedje met rekenen | 5 | huiswerk | huiswerk |
| 5a tot en met 5d | synthese | Een boom bouwen met het Huffman-idee (5e is huiswerk) | 6 | extra | in de les |
| 6 | synthese | Python: stukken van een rij maken | 15 | extra | extra |
| 7 | verdieping | Waarom kan niets alles kleiner maken? | 5 | extra | huiswerk |

Totaal in de les: havo 3 + 4 + 3 = 10 minuten (wie langzamer is laat 4a vallen; opdracht 1d alleen voor wie opdracht 1 lastig vond). Vwo 1 (mini-instructie) + 3 + 6 = 10 minuten. Wie bij moment 3, 5 of 6 onder de balk zat, werkt na de extra opgave eerst met mij aan opdracht 1d, de makkelijkste, en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Wat is je volgende stap?", bij 3 en 4a "Hoe controleer je dat?".

Huiswerk, ongeveer 15 minuten havo (opdracht 2c en 4b en wat van opdracht 2 en 3 nog niet af is) en 20 minuten vwo (opdracht 3c, 4a, 4b, 5e en 7). Opdracht 6 is extra voor wie een computer heeft.

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Schrijf 0 6 12 6 als rij van 24 pixels. (doel 1, antwoord: 6 zwarte, 12 witte, 6 zwarte, dus `######............######`)
2. Lees 1011100 met de boom van zon, wolk, regen, storm. (doel 2, antwoord: 10 wolk, 111 storm, 0 zon, 0 zon)
3. Wanneer mag compressie wel verlies hebben? (doel 3, antwoord: bij foto, geluid en film als je het verschil niet merkt, nooit bij tekst, programma's of getallen)
4. Wat snap je nog niet?

Na de les noteer ik per vraag het percentage: goed … %, fout … %. Bij vraag 1 let ik op 6 12 6 (het begin met wit vergeten), bij vraag 2 op losse bits lezen of storm missen. Is minder dan 80% goed bij vraag 2, dan geef ik de klas extra boomoefening mee als huiswerk en lees ik aan het begin van de volgende les één bericht met de boom samen met de klas voor op het bord.

Slide 20 is de vooruitblik (1 minuut): we hebben bits weggehaald. Wat als er onderweg een bit omvalt? In een gecomprimeerd bestand verandert dan misschien alles wat erna komt (lees 110010 met één omgevallen bit: de codes schuiven op). C4.8 begint met een letter waarvan één bit omvalt, en laat zien hoe je zo'n fout ontdekt en herstelt.

## Differentiatie havo/vwo

- **Havo:** run-length lezen en schrijven (opdracht 1 en 2), de boom lezen en bits tellen (opdracht 3), verlies of geen verlies kiezen (opdracht 4). De boom is gegeven, hij wordt niet gebouwd.
- **Vwo:** dezelfde doelen, maar opdracht 2 vervalt. In opdracht 5 bouwt het vwo zelf een boom: steeds de twee zeldzaamste samenvoegen (het idee van Huffman, zonder die naam te hoeven weten). Opdracht 7 laat zien dat geen enkele compressie alles kleiner kan maken (huiswerk).
- **Sneller klaar (beide):** opdracht 6, run-length coderen in Python.
- **Meer steun nodig:** opdracht 1d en slide 7 nog eens, met 0 4 20 en 4 6 4 2 8 op het bord.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Run-length | run-length | Een rij opschrijven als de lengtes van stukken gelijke pixels | 8 4 12 voor `........####............` | Elke pixel apart opschrijven |
| Compressie zonder verlies | zonder verlies | Kleiner maken, en het origineel precies terugkrijgen | Run-length, de codeboom, zip | Een jpeg |
| Compressie met verlies | met verlies | Kleiner maken door informatie weg te gooien die je nauwelijks mist | Een mp3 | Een zip van een werkstuk |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Compressie maakt altijd kleiner | Antwoord A of C bij moment 2 | Het dambord laten voorspellen voor de klik (slide 8) | Slide 8: het dambord wordt 1470 bits tegen 288, run-length helpt alleen bij lange stukken | Hypothese |
| Het eerste getal van een rij is altijd de kleur zwart | Antwoord A bij moment 1 | Elke keer de afspraak "begin met wit" hardop noemen | Afspraak "begin met wit", en rij b waar het eerste getal 0 is | Hypothese |
| Een kortere code is altijd beter | Geeft zon 0, wolk 1, regen 01 | De klas zelf laten bedenken en voorlezen (slide 10) | Slide 11: 0 1 kan twee dingen zijn, geen code mag het begin van een andere zijn | Hypothese |
| Een zip of mp3 kun je terugzetten zoals het was | Zegt "dan zet ik het weer groter" bij een jpeg | Bij elke compressie zeggen of het met of zonder verlies is | Slide 15: de afgeronde waarden zijn weg, het origineel is niet terug te krijgen | Hypothese |
| Compressie met verlies is slecht | Zegt "dat is toch kwijt" | Eerst vragen of je het verschil merkt (slide 16) | Slide 16: je merkt het niet, en je krijgt elf keer kleiner | Hypothese |
| Elk bestand wordt kleiner als je het zipt | Vraagt waarom een jpg niet kleiner wordt | Het dambord op slide 8 als tegenvoorbeeld noemen | Opdracht 7: een bestand zonder herhaling of verlies kun je niet kleiner maken | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C4.7` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (bij elk controlemoment antwoordt iedereen; doel 1, 2 en 3), kladpapier met een rooster van 24 bij 12 hokjes (voor slide 3, 12 rijen alvast getekend), briefjes voor het exit-ticket.
- Slide 4, 8, 12 en 15 zijn de beelden van de les: slide 4 en 8 dienen doel 1, slide 12 doel 2 en slide 15 doel 3.
- Slide 15 is interactief (knoppen) en hangt niet aan het kliknummer. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- Bron cd-getal: 44 100 samples per seconde, 16 bits, 2 kanalen geeft 1 411 200 bits per seconde (het cd-formaat Red Book, uit C4.6). De 128 kbit per seconde van een mp3 is een veel gebruikte bitrate, geen vaste regel. Moderne streamingdiensten gebruiken meestal AAC of Ogg Vorbis (of lossless) in plaats van mp3, met bijvoorbeeld 96, 160 of 320 kbit/s bij Spotify (webspeler: 128 of 256 kbit/s AAC) en 256 kbit/s AAC bij Apple Music (bron: Spotify Support, Audiokwaliteit; Apple Support, Lossless-audio in Apple Music, https://support.spotify.com/nl/article/audio-quality/, geraadpleegd 2026-12-08).
- Computers met Python voor opdracht 6 mogen als huiswerk.
