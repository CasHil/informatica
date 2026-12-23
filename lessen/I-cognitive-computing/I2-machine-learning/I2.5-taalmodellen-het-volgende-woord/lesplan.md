# Lesplan I2.5: Taalmodellen, het volgende woord voorspellen

"Ik ga vanavond naar de …" Iedereen vult een woord in, en veel leerlingen schrijven hetzelfde. Een taalmodel doet dat ook: het telt wat er vaak volgt. De klas maakt zo'n telling van een kort verhaaltje over een kat en een hond, en bouwt er woord voor woord een nieuwe zin mee. Die klinkt goed en is toch niet waar. De leerlingen kunnen daarna uitleggen hoe dat komt.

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

Woorden in deze les: de vaste woorden van I2.2 tot en met I2.4 (**model**, **knoppen**, **trainen**, **trainingsdata**, **testdata**, **overfitten**), en nieuw: **taalmodel** en **kans** ("3 van 14"). Hier is de tabel met tellingen het model, zijn de negen zinnen de trainingsdata en is het tellen het trainen. Pas bij het grote taalmodel (slide 12) zijn er weer knoppen die getraind worden.

I2.6 begint met de briefjes van het exit-ticket: slide 17 hier en slide 2 daar horen bij elkaar.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. uit een korte tekst een tabel **maken** van de woorden die op een woord volgen, en daaruit een kans als "3 van 14" aflezen (toepassen). Je laat het zien met de tabel voor "eet" en de kans op "het".
2. met zo'n tabel woord voor woord een zin **bouwen**, en voorspellen wat er gebeurt als je altijd het vaakste woord kiest (toepassen). Je laat het zien met de eerste tien woorden van die zin en waarom ze zich herhalen.
3. **uitleggen** waarom een taalmodel een overtuigende zin kan schrijven die niet waar is (begrijpen). Je laat het zien in twee zinnen over een chatbot die een bron noemt die niet bestaat.

De doelen komen pas op slide 7: de klas ziet eerst zelf dat het volgende woord uit een telling komt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over overfitten | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 6 | Laat een zin afmaken, dan tellen in negen zinnen | Schrijft één woord, telt in tweetallen |
| 0:10 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: kans | 8 | Van aantal naar kans, wisbordvraag | Schrijft de kans op |
| 0:15 | Voordoen | 9 | Bouwt een zin, denkt hardop | Voorspelt, zegt mee |
| 0:20 | Controle van begrip | 10 | Wisbordvraag: altijd het vaakste woord | Schrijft een letter op |
| 0:23 | Uitleg: de code | 11 | Dezelfde telling in Python | Wijst per regel de stap aan |
| 0:26 | Uitleg: het grote model | 12 tot 14 | Van tabel naar netwerk, wisbordvraag | Schrijft een letter op |
| 0:32 | Begeleide inoefening | 15 | Doet "het" voor, laat dan los | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 12 tot 14: 6 minuten, met een wisbordvraag erin.

> **Loopt de les uit?** Sla slide 11 over; opdracht 4 is toch huiswerk. Kort daarna het zelfstandig werken in en maak opdracht 3 huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een model scoort 98% op de trainingsdata en 60% op de testdata. Wat is er aan de hand? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: D (het model is overfit).
- A: de leerling zoekt de fout in de machine.
- B: omgedraaid; een te simpel model scoort ook op de trainingsdata slecht.
- C: de leerling zoekt de fout bij de testdata, zonder reden.

Vraag daarna mondeling:

- "Hoe zie je dat?" Door te testen op voorbeelden die het model nooit zag. Dat komt vandaag terug.
- "In `punten = {"Sam": 7}`: wat is de sleutel en wat de waarde?" "Sam" en 7. Dat heb je nodig bij de teller op slide 11.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Het volgende woord kun je tellen | Namen, kansen |
| 1 | 8 | Een telling wordt een kans: "3 van 14" | Procenten, breuken |
| 2 | 9 en 10 | Een zin bouw je woord voor woord; altijd het vaakste woord loopt vast | Een formule voor kiezen |
| 3 | 11 | Dezelfde telling als programma | Nieuwe Python |
| 4 | 12 tot 14 | Een groot taalmodel doet hetzelfde met een netwerk, en voorspelt wat past, niet wat waar is | Transformers, attention |

**Slides 3 tot 6, 7 minuten.** Zeg tot slide 6 niets over kansen.

1. Slide 3, 2 minuten: "Ik ga vanavond naar de …". Iedereen schrijft één woord op; turf de drie vaakste. Vraag: "Waarom dit woord?" Zeg: "Dat leerde je niet uit een regel. Je hebt het vaak gehoord."
2. Slide 4, 3 minuten: in tweetallen tellen welke woorden op "de" volgen en hoe vaak. Let op wie "op de" en "eet de" overslaat.
3. Slide 5, 1 minuut: vergelijk met de telling (kat 4, bank 3, hond 3, mat 3, vis 1; samen 14). Vraag: "Is dit een regel of een telling?"
4. Slide 6, 1 minuut: nu pas de naam taalmodel. "De tabel is het model, de negen zinnen zijn de trainingsdata, het tellen is het trainen."

**Slide 12, 3 minuten.** "Het idee is hetzelfde: voorspel het volgende stukje tekst. Maar de tabel is een neuraal netwerk geworden, dat veel woorden tegelijk leest." De knoppen worden getraind, niet geteld. Vraag: "Wat is hier trainen, en wat testen?" Stel daarna moment 3 op het wisbordje: "Hoort het antwoord dat een chatbot jou geeft bij zijn trainingsdata, ja of nee?" (Nee: dat bouwt het model zelf.)

**Slide 14, 1 minuut.** "Een taalmodel is goed in wat past. Wat het zegt, controleer je zelf."

**Verbinding:** op slide 11 wijst een leerling bij elke regel code de stap in de tabel aan. Op slide 6 koppel je de tabel aan de woorden van I2.4.

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Bouw "de kat slaapt op de mat". Die zin staat niet in de tekst. Laat bij elke klik eerst voorspellen welke woorden kunnen volgen.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik begin met 'de'. Wat kan er volgen? Kat, bank, hond, mat, vis. Kat kwam het vaakst: 4 van de 14. Moet ik altijd kat kiezen?" |
| 1 | "Ik kies kat. Ik kijk alleen nog naar het laatste woord. Na kat: zit 2 keer, eet 1 keer, slaapt 1 keer. Ik kies slaapt. Niet het vaakste, maar het kan." |
| 2 | "Na slaapt kwam altijd op: 2 van de 2. Geen keuze." |
| 3 | "Na op kwam altijd de: 6 van de 6." |
| 4 | "De, weer. De tabel is dezelfde als aan het begin. Het model weet niet meer dat er 'kat slaapt op' stond. Ik kies mat." |
| 5 | "Na mat komt altijd een punt: de zin is af." |
| 6 | "Deze zin stond niet in de tekst. Ik heb hem gebouwd. De kans erop is 3 van 196, ongeveer 1,5 procent." |

Sluit af met: "Zo werkt een taalmodel: kijk wat er op het laatste woord volgde, kies een woord, en herhaal."

**Slide 11, 3 minuten.** Loop de functie regel voor regel na met `wat_volgt(woorden, "de")` en zeg de waarden hardop: "De teller is leeg. Het eerste woord is 'de', dus ik pak het woord erna: 'kat'. Kat staat nog niet in de teller, dus die wordt 0 en dan 1." Vraag bij elke klik: "Welke stap van de tabel is dit?" Haakt iemand af, ga dan terug naar slide 5 en doe de teller op het bord na. Vraag daarna klassikaal naar een nieuw woord: "Wat geeft `wat_volgt(woorden, 'op')` terug?" (`{'de': 6}`.)

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Hoe groot is de kans op "mat" na "de"? | C (3 van 14) | 1 | Slide 5: een leerling leest de balk van "mat" voor |
| 2 | 10 | Je kiest steeds het vaakste woord, vanaf "de". Wat gebeurt er? | A (de zin herhaalt zich) | 2 | Schrijf samen uit: de kat zit op de kat zit op de |
| 3 | 12 | Hoort een nieuw antwoord van een chatbot bij zijn trainingsdata, ja of nee? | Nee | 3 | Slide 6: trainingsdata zijn de teksten vóór het gebruiken, niet de uitvoer |
| 4 | 13 | Waarom schrijft een model soms onzin? | B (het voorspelt wat past, niet wat waar is) | 3 | Slide 9: "Waar controleerde het model of iets waar was?" |
| 5 | 15 | Wat volgt er op "eet", en met welke kans? | het 2 van 3, de 1 van 3 | 1 | Doe opdracht 1b samen |

Wat een fout antwoord betekent:

- Moment 1, A (2 van 14): "mat" verkeerd geteld. B (3 van 9): gedeeld door het aantal zinnen. D (1 van 5): gedeeld door het aantal verschillende woorden.
- Moment 2, B: de leerling denkt dat het model een eind kiest. C of D: de leerling denkt dat het model iets nieuws verzint; zonder toeval komt steeds dezelfde zin.
- Moment 3, Ja: de leerling haalt trainingsdata (de teksten waarvan het model leerde) en uitvoer (de nieuw gebouwde zin) door elkaar.
- Moment 4, A: dat is een zoekmachine. C: het model heeft geen bedoeling. D: de telling klopt, maar meet wat past.
- Moment 5, "het 2 van 4": een andere zin meegeteld. "het 1 van 3": maar één van de twee zinnen gezien.

**Slide 15, 5 minuten: werkblad opdracht 1.**

1. "Het" doe jij voor (brood 2, kind 2: kans 2 van 4); het staat ook in het kader op het werkblad.
2. Opdracht 1a, "eet", doe je samen met de klas op wisbordjes. Help met een vraag ("In welke zinnen staat 'eet', en welk woord staat er direct achter?"), niet met het antwoord. Daarna moment 5.
3. Opdracht 1b, "slaapt" en "kind", alleen.

## Zelfstandig werken

**Slide 16, 9 minuten.** Begin pas als moment 4 en 5 goed gingen; doe anders eerst opdracht 1b klassikaal.

De slide zegt het al: havo maakt opdracht 2 en 3, vwo opdracht 2, 3 en 5. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 6. Opdracht 4 is huiswerk (computer nodig, ongeveer 15 minuten); wat verder niet af is, ook.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Wat volgt er op een woord? | samen | samen |
| 2 | vastzetting | De kans op een hele zin | in de les | in de les, met 2c |
| 3 | vastzetting | Altijd het vaakste woord | in de les | in de les |
| 4 | verdieping | De telling in Python (computer) | huiswerk | huiswerk |
| 5 | verdieping | Twee woorden als context | extra | in de les of huiswerk |
| 6 | synthese | Stellingen over chatbots | extra | huiswerk |

Wie bij moment 4 of 5 fout had, maakt eerst met jou opdracht 1b. Vraag tijdens het rondlopen "Hoe controleer je dat de kansen kloppen?" (opdracht 2) of "Wat is je volgende stap?" (opdracht 3).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Wat is de kans op "zit" na "kind"? (doel 1: 1 van 2)
2. Een model begint bij "de" en kiest steeds het vaakste woord. Wat merk je? (doel 2: dezelfde woorden herhalen zich)
3. Een chatbot noemt een bron die niet bestaat. Hoe kan dat? (doel 3: het voorspelt wat bij zo'n antwoord past, en controleert niet of de bron bestaat)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %. Vraag 2 goed … %. Vraag 3: "voorspelt" of "past" … %, "liegt" of "zoekt op" … %. Heeft minder dan 80% vraag 3 goed, neem dan aan het begin van I2.6 de ophaalvraag op slide 2 langer en bespreek "zoeken" en "liegen".

**Slide 18.** Vooruitblik: een model dat zo goed praat, wanneer vertrouw je het?

## Differentiatie havo/vwo

- **Havo:** tabellen maken en de kans op een korte zin uitrekenen (opdracht 1 tot en met 3), op papier. Python is huiswerk.
- **Vwo:** daarbij twee woorden als context (opdracht 5): meer context geeft betere zinnen, maar het model overfit dan op de tekst, net als in I2.4.
- **Sneller klaar:** opdracht 6, en thuis opdracht 4f met een eigen tekst.
- **Meer steun nodig:** doe "slaapt" uit opdracht 1b samen op het bord.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Taalmodel | taalmodel | Een model dat het volgende woord voorspelt uit wat het in de trainingsdata telde | De tabel van "de": kat 4, bank 3 | Een zoekmachine die een pagina opzoekt |
| Kans | kans | Hoe vaak een woord volgde, van alle keren dat er iets volgde | "3 van 14" voor "mat" na "de" | Een gevoel dat iets logisch is |
| Trainingsdata | trainingsdata | De tekst waaruit het model telt | De negen zinnen | Een zin die het model zelf bouwt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een taalmodel zoekt het antwoord op | Moment 4, A | Zeg op slide 6 dat de tabel een telling is, geen archief | Slide 9: het model bouwt een zin die nergens stond | [Shoufan en Esmaeil (2026, preprint)](https://arxiv.org/abs/2602.17671), §4.3 (Search-Engine Model); [Sadidi en Prestel (2025)](https://doi.org/10.1007/s44217-025-01071-8), onderdeel D "Students' interpretation of ChatGPT's functionality" (in de arXiv-versie) |
| Een taalmodel weet wat het zegt | "Het snapt mijn vraag" | Zeg op slide 9 dat het model alleen het laatste woord ziet | Slide 9, klik 4: na "op de" is de tabel weer dezelfde | [Sadidi en Prestel (2025)](https://doi.org/10.1007/s44217-025-01071-8), onderdeel D "Students' interpretation of ChatGPT's functionality" (in de arXiv-versie); [Mertala en Fagerlund (2024)](https://doi.org/10.1016/j.ijcci.2023.100630), §4.2 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Een computer met Python voor opdracht 4 (huiswerk).
- Slide 5 en 9 bouwen de telling en het kiezen van de woorden stap voor stap op.
- Bronnen (feiten over taalmodellen veranderen snel):
  - Claude Shannon, "A Mathematical Theory of Communication" (1948): bouwde Engelse tekst door woordparen te tellen. Nakijken: de bladzijde en het voorbeeld.
  - Vaswani en anderen, "Attention Is All You Need" (2017): de transformer, de bouw van de meeste taalmodellen sinds ongeveer 2018.
  - Brown en anderen, "Language Models are Few-Shot Learners" (2020): GPT-3 met 175 miljard gewichten, getraind op ongeveer 300 miljard tokens. Nakijken: de getallen in het artikel, en wat je in 2026 over nieuwere modellen kunt zeggen.
  - Ji en anderen, "Survey of Hallucination in Natural Language Generation" (ACM Computing Surveys, 2023): overzicht van gegenereerde tekst die niet klopt. Nakijken.
  - Een token is een stukje tekst: een woord, een deel van een woord of een leesteken. Nederlandse woorden vallen vaak in meer tokens uiteen dan Engelse. Nakijken: dit hangt van het model af.
  - Voorbeeld voor de klas: in 2023 kwamen advocaten in een Amerikaanse rechtszaak in de problemen omdat ze uitspraken aanhaalden die een chatbot had bedacht (Mata tegen Avianca). Nakijken: de feiten. Noem geen namen van de advocaten.
