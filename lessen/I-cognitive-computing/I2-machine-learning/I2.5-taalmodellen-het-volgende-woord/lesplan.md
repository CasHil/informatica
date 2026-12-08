# Lesplan I2.5: Taalmodellen, het volgende woord voorspellen

| | |
| --- | --- |
| **Code** | I2.5 |
| **Domein** | I Cognitive computing, subdomein I2 Kenmerken (machine learning) |
| **Eindtermen** | I2 (kenmerken van cognitive-computingsystemen uitleggen en het verschil met traditionele artefacten), D1 (een klein programma in een imperatieve taal lezen en gebruiken) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | I2.4 Trainen, testen en waarom het misgaat |
| **Volgende les** | I2.6 Past dit probleem bij AI? Vooroordelen en grenzen |
| **Voorkennis** | trainingsdata en testdata, en dat een model dat overfit op nieuwe voorbeelden slecht scoort (I2.4); een model met knoppen (gewichten en biassen) dat uit voorbeelden leert in plaats van uit regels (I2.1 tot en met I2.3); dictionaries, lijsten, `for` en functies met `return` (D1.8, D1.13, D1.16, D1.10, D1.11) |

**Aansluiting op de buurlessen.** Ik gebruik de vaste woorden van I2.2 tot en met I2.4: *model*, *knoppen* (bij een neuraal netwerk: gewichten en biassen), *trainen*, *trainingsdata*, *testdata*, *overfitten*. In deze les is de tabel met tellingen het model, zijn de negen zinnen de trainingsdata en is het tellen het trainen. Er zijn hier geen knoppen om aan te draaien: de tabel volgt direct uit de telling. Bij het grote taalmodel (slide 12) zijn de gewichten wel knoppen die getraind worden (I2.3). De volgende les, I2.6, haalt de briefjes van het exit-ticket op: slide 17 hier en slide 2 daar horen bij elkaar.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. uit een korte tekst een tabel **maken** van de woorden die op een woord volgen, met hoe vaak, en daaruit een kans in de vorm "3 van 14" aflezen (toepassen). Je laat het zien door de tabel voor "eet" in te vullen en de kans op "het" op te schrijven;
2. met zo'n tabel woord voor woord een zin **bouwen**, en voorspellen wat er gebeurt als je altijd het meest voorkomende woord kiest (toepassen). Je laat het zien door de eerste tien woorden van die keten op te schrijven en te zeggen waarom ze zich herhalen;
3. **uitleggen** waarom een taalmodel een overtuigende zin kan schrijven die niet waar is (begrijpen). Je laat het zien door in twee zinnen op te schrijven hoe een chatbot een bron kan noemen die niet bestaat.

Elk doel wordt op dit niveau gecontroleerd: doel 1 bij controle 1 en 4 en in exit-ticket 1, doel 2 bij controle 2, in opdracht 3a en in exit-ticket 2, doel 3 bij controle 3 en in exit-ticket 3.

Waarom dit ertoe doet: leerlingen gebruiken dagelijks chatbots en voorspeltekst. Wie weet dat zo'n systeem het volgende woord voorspelt, begrijpt waarom het vloeiend schrijft, waarom het fouten maakt en waarom je een antwoord moet controleren.

De doelen komen op slide 7, na de ontdekking: de klas heeft dan zelf gezien dat het volgende woord uit een telling komt. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over overfitten, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5, 6 | Laat de klas een zin afmaken, daarna tweetallen tellen in negen zinnen | Schrijft één woord, telt in tweetallen wat er op "de" volgt |
| 0:10 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 8 | Van aantal naar kans, wisbordvraag (controle 1) | Schrijft de kans |
| 0:15 | Voordoen | 9 | Bouwt een zin, denkt hardop bij elk woord | Voorspelt welke woorden kunnen, zegt mee |
| 0:20 | Controle van begrip | 10 | Wisbordvraag over altijd het vaakste woord (controle 2) | Schrijft, steekt op |
| 0:23 | Uitleg stap 3 | 11 | Laat zien dat dezelfde telling in Python past | Wijst per regel aan wat die doet |
| 0:26 | Uitleg stap 4 | 12, 13, 14 | Van tabel naar groot taalmodel, wisbordvraag over onware zinnen (controle 3) | Schrijft, steekt op |
| 0:32 | Begeleide inoefening | 15 | Doet opdracht 1a voor, laat 1b alleen doen (controle 4) | Vult de tabel van "het" en van "eet" in |
| 0:37 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 7 + 2 + 3 + 5 + 3 + 3 + 6 + 5 + 9 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is stap 4 (slide 12 tot en met 14): ongeveer 6 minuten, met controle 3 erin. Het voordoen op slide 9 duurt 5 minuten, met een voorspelvraag bij elke klik.

Loopt de les uit: slide 11 (Python) vervalt als eerste en wordt huiswerk-opdracht 4; daarna kort ik het zelfstandig werken in en wordt opdracht 3 huiswerk. Het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit I2.4: een model scoort 98% op de trainingsdata en 60% op de testdata. Wat is er aan de hand? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: D (het model is overfit: te precies op de trainingsdata gepast).
- Wie A kiest (de computer rekent fout), denkt dat een slecht resultaat een fout in de machine is. Het getal 98% klopt wel: het zegt iets over de trainingsdata.
- Wie B kiest (het model is te simpel), draait het om: een te simpel model scoort ook slecht op de trainingsdata.
- Wie C kiest (de testdata zijn fout), zoekt de fout bij de data. Soms kan dat, maar hier is er geen reden voor.
- Vervolgvraag, mondeling: "Wat doe je om dat te zien?" Testen op testdata: voorbeelden die het model nooit zag. Dat idee komt vandaag terug bij de zinnen die het model nooit las.
- Ophaalvraag uit een eerdere unit, mondeling (D1.16): "In `punten = {"Sam": 7}`: wat is de sleutel en wat is de waarde?" Sleutel "Sam", waarde 7. Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het antwoord in eigen woorden herhalen. Een fout antwoord zegt dat de klas de tabel op slide 11 straks als losse regels ziet: dan loop ik die code langzamer na. Dit is de brug naar de teller (`teller[volgend]`) op slide 11.
- Brugzin: "Een model leert uit voorbeelden. Vandaag kijken we naar het model waar je elke dag mee praat: wat is zijn trainingsdata, en wat leert het eigenlijk?"

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Het volgende woord volgt uit wat je eerder las: je kunt het tellen (zelf ontdekt) | Geen naam, geen kans, geen computer |
| 1 | 8 | Een telling wordt een kans: "3 van 14" | Geen procenten of breuken rekenen |
| 2 | 9, 10 | Een zin bouw je woord voor woord uit die tabel, en je kiest niet altijd het vaakste woord | Geen kanskeuze met formule; de klas kiest met de hand |
| 3 | 11 | Dezelfde telling als programma | Geen nieuwe Python: alleen D1-stof |
| 4 | 12 tot 14 | Een groot taalmodel doet hetzelfde werk met een neuraal netwerk (de knoppen zijn getraind, niet geteld), en voorspelt wat past, niet wat waar is | Geen transformers, geen attention, geen training van chatbots (dat is een apart vakgebied) |

**Ontdekken (slide 3 tot en met 6, 7 minuten).**

1. Slide 3: "Ik ga vanavond naar de …". Iedereen schrijft één woord op het wisbordje, steekt op. Ik turf op het bord de drie vaakste woorden. Vraag: "Waarom schreven jullie dit woord?" Verwacht: omdat het logisch is, omdat je het vaak zegt. Ik zeg: "Jullie hebben dit nooit uit een regel geleerd. Jullie hebben het vaak gehoord." (2 minuten)
2. Slide 4: "Wat leest een machine?" De klas krijgt negen zinnen (de tekst staat ook op het werkblad). In tweetallen: schrijf op welke woorden er in de tekst op "de" volgen en hoe vaak. (3 minuten)
3. Slide 5: ik laat het antwoord zien in de component (kat 4, bank 3, hond 3, mat 3, vis 1; samen 14). Een leerling zegt in eigen woorden wat de tabel is. (1 minuut)
4. Slide 6: nu pas de naam: dit is een eenvoudig taalmodel, een model dat het volgende woord voorspelt. De tabel is het model, de negen zinnen zijn de trainingsdata en het tellen is het trainen (woorden uit I2.4). (1 minuut)

Ik zeg tot slide 6 niets over kansen. Vragen die helpen: "Welk woord komt vaakst na de?" en "Is dat een regel of een telling?"

**Zin bouwen (slide 9).** De klas voorspelt bij elke klik welke woorden kunnen volgen. Ik laat de klas letten op de tabel: die kijkt alleen naar het laatste woord en is na "op de" weer gelijk aan het begin. Een leerling verklaart waarom het model "de kat slaapt op de mat" kan bouwen terwijl die zin nergens stond.

**Verbinding:** op slide 11 wijst een leerling bij elke regel van de Python-functie de stap van de tabel aan (van weergave naar weergave: tabel en code), en op slide 6 zeg ik hardop dat de tabel het model is, de negen zinnen de trainingsdata en het tellen het trainen (de woorden van I2.2 tot en met I2.4).

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Ik bouw de zin "de kat slaapt op de mat". Die staat niet in de tekst. Eén klik per woord. De component toont na elke klik wat er in de tekst op het laatste woord volgde.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik begin met 'de'. Wat kan er nu volgen? Kijk naar de tabel: kat, bank, hond, mat, vis. Kat kwam het vaakst voor, vier van de veertien keer." (Vraag aan de klas: "Moet ik altijd kat kiezen?") |
| 1 | "Ik kies kat. Nu kijk ik alleen nog naar het laatste woord: kat. Na kat volgde zit twee keer, eet één keer, slaapt één keer. Ik kies slaapt. Dat is niet het vaakste, maar het kan." |
| 2 | "Slaapt. In de tekst volgde daarna altijd op: twee van de twee. Geen keuze meer." |
| 3 | "Op. Daarna altijd de, zes van de zes." |
| 4 | "De, weer. Maar kijk: de tabel is dezelfde als in het begin. Het model weet niet meer dat hier eerst 'kat slaapt op' stond. Ik kies mat." |
| 5 | "Mat. Na mat staat altijd een punt: de zin is af." |
| 6 | "De zin is 'de kat slaapt op de mat'. In de tekst stond hij niet. Ik heb hem gebouwd. Het kan: de kans erop is 3 van 196, ongeveer 1,5 procent. Zeldzaam, maar niet onmogelijk." |

(De kans is 4/14 × 1/4 × 1 × 1 × 3/14 = 3/196. Dit rekenwerk laat ik de klas niet doen; het staat in opdracht 2 voor wie wil.)

Slotzin: "Zo werkt een taalmodel: kijk wat er op het laatste woord volgde, kies een woord, herhaal."

**Slide 11, 3 minuten (code).** Ik loop de functie regel voor regel na met `wat_volgt(woorden, "de")` en noem de waarden hardop: "De teller is nog leeg. Het eerste woord in de lijst is 'de', dus ik pak het woord erna: 'kat'. Kat staat nog niet in de teller, dus die wordt 0 en dan 1." Afhakers merk ik aan het wisbordje bij de vraag "Welke stap van de tabel is dit?". Dan ga ik terug naar slide 5 en maak ik de teller op het bord stap voor stap na, voordat ik doorga.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op het wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Hoe groot is de kans op "mat" na "de"? | C (3 van 14) | 1 | Terug naar slide 5: de leerling leest de balk voor |
| 2 | 10 | Je kiest steeds het vaakste woord, begin bij "de". Wat gebeurt er? | A (de zin herhaalt zich) | 2 | Samen op het bord uitschrijven: de kat zit op de kat zit op de |
| 3 | 13 | Waarom schrijft een taalmodel soms iets wat niet waar is? | B (het voorspelt wat past, niet wat waar is) | 3 | Terug naar slide 9: waar in de zin controleerde het model of iets waar was? |
| 4 | 15 | Wat volgt er op "eet", en welke kans heeft "het"? | "het" 2 van 3 en "de" 1 van 3 | 1 | Opdracht 1b samen doen |

De goede letters zijn D (voorkennis), C, A en B: opeenvolgende vragen hebben nooit dezelfde letter.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (2 van 14): de leerling telt "mat" fout, bijvoorbeeld alleen in de eerste drie zinnen. Antwoord B (3 van 9): de leerling deelt door het aantal zinnen in plaats van het aantal keren dat "de" voorkomt. Antwoord D (1 van 5): de leerling deelt door het aantal verschillende woorden. Dit is de misconceptie dat een kans uit een lijst met opties komt in plaats van uit tellen.
- Moment 2, antwoord B (de zin eindigt snel): de leerling denkt dat het model een eind kiest. Antwoord C (elke zin is anders): de leerling denkt dat het model nieuwe dingen verzint. Antwoord D: idem. Leg uit: zonder toeval is de uitkomst steeds dezelfde keten.
- Moment 3, antwoord A (het zoekt het op in een database): dat is een zoekmachine, geen taalmodel. Antwoord C (het wil liegen): het model heeft geen bedoeling. Antwoord D (er zit een rekenfout in de telling): de telling klopt, het gaat om wat die telling meet.
- Moment 4: "het" 2 van 3 en "de" 1 van 3. Wie "het 2 van 4" schrijft, telt de kat of de zinnen erbij; wie 1 van 3 voor "het" schrijft, ziet alleen een van de twee zinnen.

**Ik doe, wij doen, jij doet (slide 15, 5 minuten), werkblad opdracht 1.** Ik doe: de tabel van "het" (brood 2, kind 2) vul ik voor, met de balkjes. Wij doen: opdracht 1a, "eet" erbij. Jij doet: 1b, "slaapt" en "kind" alleen. Controle 4 is het wisbordje na 1a.

## Zelfstandig werken

**Slide 16, 9 minuten.** Begin pas als controle 3 en 4 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 1b klassikaal en kort het zelfstandig werken in.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 2, 3 en daarna 5. Opdracht 4 is huiswerk.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | De kans op een hele zin uitrekenen | in de les | in de les, ook de langere zin | 5 (havo), 6 (vwo) |
| 3 | vastzetting | Altijd het vaakste woord: schrijf de zin op | in de les | in de les | 3 |
| 4 | verdieping | Python: de tellende functie draaien en uitbreiden (traceren en uitleggen, geen code schrijven) | huiswerk | huiswerk | 15 |
| 5 | verdieping | Twee woorden als context | extra | in de les | 8 |
| 6 | synthese | Wat betekent "voorspellen" bij een chatbot? Stellingen | in de les als er tijd is | huiswerk | 6 |

Havo in de les: opdracht 2 en 3 (8 minuten). Vwo in de les: opdracht 2, 3 (9 minuten) en daarna 5 als je klaar bent; 5 mag huiswerk zijn. Opdracht 4 vraagt een computer (opstarten en Thonny openen kost ongeveer 3 minuten) en is huiswerk.

Wie bij controle 3 of 4 fout had, werkt de eerste minuten met mij aan opdracht 1b en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat de kansen kloppen?", bij 3 "Wat is je volgende stap?".

**Huiswerk:** havo ongeveer 15 minuten (opdracht 4), vwo ongeveer 30 minuten (opdracht 4, 5 en 6 voor wie ze nog niet af had).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Op een briefje, naam erop, inleveren bij de deur:

1. In de tekst volgt op "kind" twee keer een ander woord: eet en zit. Wat is de kans op "zit"? (doel 1; antwoord: 1 van 2)
2. Een taalmodel kiest elke keer het vaakste woord. Wat merk je aan de tekst die het schrijft? (doel 2; antwoord: dezelfde woorden herhalen zich)
3. Een chatbot geeft een mooi antwoord met een bron die niet bestaat. Leg in twee zinnen uit hoe dat kan. (doel 3; antwoord: het voorspelt wat bij zo'n antwoord past, een bron met een echte uitstraling past, het model controleert niet of hij bestaat)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed (1 van 2) … %, fout … %. Vraag 2: goed (herhaling) … %, fout … %. Vraag 3: past/voorspelt … %, "liegt" of "opzoeken" … %. Is bij vraag 3 minder dan 80% goed, dan laat ik aan het begin van I2.6 de ophaalvraag op slide 2 (dezelfde vraag, met de letters) langer duren en bespreek ik de antwoorden A en B (zoeken, liegen) met de klas.

Slide 18 is de vooruitblik: een model dat zo goed praat, wanneer kun je het dan vertrouwen? I2.6 begint met de ophaalvraag over de bron die niet bestaat.

## Differentiatie havo/vwo

- **Havo:** een tweewoordstelling (welk woord volgt op één woord) tot en met het uitrekenen van de kans op een korte zin. Alles gebeurt op papier; Python is huiswerk en mag met de code erbij.
- **Vwo:** hetzelfde, en in opdracht 5 twee woorden als context. Die opdracht laat zien dat meer context betere zinnen geeft en tegelijk dat het model dan overfit op de tekst: het geeft alleen terug wat in de trainingsdata stond, dezelfde afweging als in I2.4.
- **Sneller klaar (beide):** opdracht 6 (stellingen, op papier); thuis opdracht 4d, een eigen tekst van minstens acht zinnen en kijken wat het model ervan maakt.
- **Meer steun nodig:** opdracht 1b met de tabel van "het" al voor de helft ingevuld; schrijf zelf een tweede tabel erbij op het bord.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Taalmodel | taalmodel | Een model dat het volgende woord voorspelt uit wat het in de trainingsdata telde | De tabel van "de" met kat 4, bank 3 | Een zoekmachine die een pagina opzoekt |
| Kans | kans | Hoe vaak een woord volgde, van alle keren dat er iets volgde | "3 van 14" voor "mat" na "de" | Een voorgevoel dat iets logisch is |
| Trainingsdata | trainingsdata | De tekst waaruit het model telt | De negen zinnen | Een zin die het model zelf bouwt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een taalmodel zoekt het antwoord op | Antwoord A bij controle 3 | Op slide 6 zeggen dat de tabel een telling is, geen archief | Slide 9: het model bouwt een zin die nergens stond | Hypothese |
| Een taalmodel weet wat het zegt | "Het snapt mijn vraag" | Op slide 9 hardop zeggen dat het model alleen het laatste woord ziet | Slide 9, klik 4: na "op de" is de tabel gelijk aan het begin, het model heeft geen geheugen voor de zin | Hypothese |
| Een taalmodel liegt | "De chatbot loog tegen me"; "liegt" in exit-ticket 3 | Het woord "voorspellen" gebruiken en "liegen" niet | Liegen vraagt een bedoeling. Het model voorspelt wat past | Hypothese |
| Een model kiest altijd het meest waarschijnlijke woord | Antwoord B, C of D bij controle 2 | Eerst laten voorspellen op slide 10 | Slide 10: dan krijg je steeds dezelfde zin en een herhaling | Hypothese |
| Kans is een voorgevoel | "Kat heeft de meeste kans omdat het logisch is" | De kans altijd als "3 van 14" zeggen | Slide 8: de kans is geteld, niet gevoeld | Hypothese |
| Meer woorden in het model betekent meer begrip | Gebruikt "slimmer" voor "groter" | Op slide 12 "meer knoppen" zeggen, niet "slimmer" | Slide 12: meer knoppen is meer rekenwerk en meer wat het kan opslaan; of het klopt is een andere vraag | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- I2.5` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) en [antwoorden](antwoorden.md). Het werkblad heeft de tekst van negen zinnen en de code van opdracht 4.
- Wisbordjes en stiften (iedereen antwoordt bij de controlemomenten, doel 1 tot en met 3), briefjes voor het exit-ticket (doel 1 tot en met 3). Een computer met Python voor opdracht 4 (huiswerk, doel 1).
- Slide 5 en 9 gebruiken het eigen onderdeel `Volgwoord` (doel 1 en 2). Het beeld hangt alleen aan het kliknummer: vooruit, terug en springen geven hetzelfde beeld.
- Python 3.11 of nieuwer. Er staat geen foutmelding op een slide.
- **Bronnen en jaartallen (feiten over taalmodellen veranderen snel).** Alles hieronder heb ik uit mijn eigen kennis; ik heb geen bron kunnen openen.
  - Claude Shannon, "A Mathematical Theory of Communication" (1948): hij bouwde Engelse tekst door woordparen te tellen en verder te gaan met het volgende woord. Dit is de oudste bekende vorm van wat we in de les doen. Nakijken: de exacte bladzijde en het voorbeeld.
  - Vaswani en anderen, "Attention Is All You Need" (2017): de transformer, de bouw van de meeste taalmodellen sinds ongeveer 2018.
  - Brown en anderen, "Language Models are Few-Shot Learners" (2020): GPT-3 met 175 miljard parameters (gewichten), getraind op ongeveer 300 miljard tokens. Nakijken: de getallen in het artikel zelf. Dit getal staat op slide 12 als "orde van grootte"; nieuwere modellen zijn groter of kleiner en hun grootte is vaak niet openbaar. Nakijken: wat je in 2026 over de nieuwste modellen kunt zeggen, voor je dat laat vallen.
  - Ji en anderen, "Survey of Hallucination in Natural Language Generation" (ACM Computing Surveys, 2023): overzicht van verzonnen inhoud in gegenereerde tekst. Nakijken.
  - Een token is een stukje tekst (een woord, een deel van een woord of een leesteken). Nederlandse woorden vallen vaak in meer tokens uiteen dan Engelse. Nakijken: dit hangt van het model af.
  - Voorbeeld voor de klas: in 2023 kwamen advocaten in een Amerikaanse rechtszaak in de problemen omdat ze uitspraken hadden aangehaald die een chatbot had verzonnen (Mata tegen Avianca, 2023). Nakijken: de feiten. Noem geen namen van de advocaten.
