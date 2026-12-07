# Lesplan I2.3: Een neuraal netwerk van binnen

| | |
| --- | --- |
| **Code** | I2.3 |
| **Domein** | I Cognitive computing, subdomein I2 Kenmerken |
| **Eindtermen** | I2 (de kenmerken van cognitive-computingsystemen uitleggen: een neuraal netwerk als opbouw uit neuronen met knoppen die geleerd worden), D1 (een functie met parameters en `return` lezen en gebruiken) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | I2.2 Leren van voorbeelden: een lijn door punten |
| **Volgende les** | I2.4 Trainen, testen en waarom het misgaat |
| **Voorkennis** | het model uit I2.2: voorspeld = a · x + b, met twee knoppen, een fout en het idee dat leren knoppen zoeken is; een functie met parameters en `return`, `if` (D1.5, D1.11); `and` en `or` als logica (D1.6); een lus in een lus (alleen in opdracht 6, als huiswerk) |

**Aansluiting op I2.1 en I2.2** (nagekeken tegen die lessen): I2.2 introduceert het model met twee knoppen a en b, de fout (kwadraten optellen) en "leren is zoeken naar de knopstand met de kleinste fout" (1281 lijnen proberen). Dat gebruik ik hier, en I2.2 eindigt met de vraag wat er gebeurt met veel knoppen. De term "neuraal netwerk" is in I1 en I2.1 niet uitgelegd; deze les is de eerste die er een van binnen laat zien. Over I2.4 beloof ik alleen wat daar echt komt.

Woorden in deze les: **neuron** (een klein rekenstuk dat optelt en aan of uit kiest), **gewicht** (hoe zwaar een invoer meetelt), **bias** (hetzelfde b als in I2.2: waar het neuron "start"), **laag** en **verborgen laag** (de neuronen tussen invoer en uitvoer), **netwerk** (neuronen in lagen achter elkaar), **knoppen** (alle gewichten en biassen samen, zoals in I2.2). De woorden "activatiefunctie", "sigmoïde" en "ReLU" komen niet voor: de keuze "groter dan 0" is genoeg.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de uitvoer van één neuron met de hand uitrekenen (invoer maal gewicht, optellen, bias erbij, groter dan 0 geeft 1);
2. met het vierkant van de vier invoeren uitleggen waarom één neuron XOR niet kan en een netwerk met een verborgen laag wel;
3. de uitvoer van een netwerk van drie neuronen met de hand uitrekenen en in een Python-functie `netwerk(x1, x2)` aanwijzen wat een neuron is en wat de lagen zijn.

Waarom dit ertoe doet: elk neuraal netwerk, van een spamfilter tot een taalmodel, bestaat uit dit soort neuronen. Een netwerk is niet magisch, het is veel rekenwerk met veel knoppen.

De doelen komen op slide 6, na de puzzel. Dat is een bewuste keuze: de leerlingen botsen eerst zelf op de grens van één neuron en daarna zeg ik wat ze gaan leren.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over het model uit I2.2, wisbordjes | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 3, 4, 5 | Puzzel met de neuronmachine: EN, OF en XOR | Zoekt knopstanden in tweetallen, roept ze |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 | 7, 8 | Voordoen van één neuron. Controle 1 | Rekent mee, wisbordje |
| 0:17 | Uitleg stap 2 | 9, 10 | Het vierkant: één neuron is één lijn. Controle 2 | Volgt, wisbordje |
| 0:20 | Uitleg stap 3 | 11, 12 | Voordoen van twee lagen. Controle 3 | Zegt mee, wisbordje |
| 0:25 | Begeleide inoefening | 13, 14 | Ik doe, wij doen, jij doet. Controle 4 | Werkblad opdracht 3, wisbordje |
| 0:31 | Uitleg stap 4 | 15, 16 | De code van hetzelfde netwerk. Controle 5 | Leest de code, wisbordje |
| 0:35 | Uitleg stap 5 | 17 | Hoeveel knopstanden heeft een netwerk? | Voorspelt, kijkt |
| 0:37 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 4 + 8 + 1 + 4 + 3 + 5 + 6 + 4 + 2 + 9 + 4 = 50 minuten.

**Loopt de les uit?** Sla slide 17 (knopstanden tellen) over en zeg alleen "een netwerk heeft veel knoppen, alles proberen lukt niet meer": dat levert 2 minuten op. Daarna het zelfstandig werken inkorten tot opdracht 2 (havo) of opdracht 5 (vwo); de rest wordt huiswerk. Het exit-ticket vervalt nooit.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit I2.2: een model met a = 2 en b = −3, wat voorspelt het voor x = 1? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (−1).
- Wie A (5) kiest, rekent 2 + 3 en negeert het minteken van b.
- Wie C (1) kiest, rekent verkeerd met het minteken.
- Wie D (−5) kiest, rekent −2 − 3: het gewicht krijgt het teken van b.

Vraag mondeling: "Hoe heette het getal dat zegt hoe slecht een lijn past?" De fout. "En wat deden we met de knoppen a en b?" Zoeken naar de laagste fout. Vandaag meer knoppen en een andere uitvoer: aan of uit.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Drie knoppen en een aan of uit: EN en OF lukken, XOR niet (zelf ontdekt) | Nog geen namen, geen bewijs |
| 1 | 7, 8 | Een neuron: invoer maal gewicht, optellen, bias erbij, groter dan 0 geeft 1 | Geen activatiefuncties met andere vormen |
| 2 | 9, 10 | Eén neuron trekt één rechte lijn door het vierkant van de invoeren | Geen wiskundig bewijs, geen hogere dimensies |
| 3 | 11, 12 | Een tweede laag: de uitvoer van neuronen is de invoer van het volgende | Geen netwerken met meer dan twee lagen |
| 4 | 15, 16 | Hetzelfde netwerk als Python-functies | Geen lijsten met gewichten, geen numpy |
| 5 | 17 | Veel knoppen betekent te veel knopstanden om alles te proberen | Geen oplossing: die volgt in I2.4 |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3, 4 minuten. De neuronmachine met drie knoppen (w1, w2 en b) en een tabel met vier rijen. Ik leg uit: de som is w1 · x1 + w2 · x2 + b; is die groter dan 0, dan is de uitvoer 1, anders 0. Doel EN: alleen 1 als x1 en x2 allebei 1 zijn. De klas zoekt in tweetallen op het wisbordje (opdracht 1a); ik voer de standen in. Er zijn 10 goede standen en ik laat er meerdere noemen. Daarna doel OF (14 goede standen). Vragen die helpen: "Wat doet b?" "Wat gebeurt er met de som als w1 groter wordt?"
2. Slide 4, 3 minuten. Doel XOR: 1 als precies één van de twee 1 is. Twee minuten zoeken (opdracht 1c). Ik voer de beste pogingen in: nooit 4 van 4. "Python heeft alle 343 standen geprobeerd: voor EN werken er 10, voor OF 14, voor XOR 0."
3. Slide 5, 1 minuut. Dan pas de namen: neuron, gewicht, bias. Brug naar I2.2: a was de helling, b het cijfer bij 0 uur; hier is b de bias en zijn er twee gewichten.

Ik zeg tot slide 5 niets over lijnen of lagen. De oorzaak (de lijn) krijgt de klas bij slide 9.

## Voordoen (hardop denken)

**Slide 7, 3 minuten.** Neuron w1 = 1, w2 = 1, b = −1, invoer 1 en 0. Voor de klik vraag ik: "Wat geeft dit neuron, denk je?" Dan één klik.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst maal de gewichten: 1 maal 1 is 1, 1 maal 0 is 0. Dan tel ik op en doe de bias erbij: 1 plus 0 plus min 1 is 0. Is nul groter dan nul? Nee. De uitvoer is 0." |

Daarna benadruk ik: som 0 en uitvoer 0 zijn twee verschillende dingen. Ik zeg elke keer dezelfde drie zinnen: "Maal de gewichten." "Tel op en doe de bias erbij." "Is het groter dan nul?"

**Slide 11, 4 minuten.** Twee lagen: h1 is OF (gewichten 1 en 1, bias 0), h2 is EN (gewichten 1 en 1, bias −1), het laatste neuron heeft gewichten 1 en −1 en bias 0. Invoer 1 en 0. Eén klik per neuron.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "h1: 1 maal 1, plus 1 maal 0, plus 0 is 1. Groter dan nul. Uitvoer 1." |
| 2 | "h2: 1 plus 0 plus min 1 is 0. Niet groter dan nul. Uitvoer 0." |
| 3 | "Het laatste neuron krijgt nu niet x1 en x2, maar h1 en h2. h1 is 1, h2 is 0. 1 maal 1 plus min 1 maal 0 plus 0 is 1. Groter dan nul: uitvoer 1. Dat is XOR voor 1 en 0." |

Daarna: "Eén lijn lukte niet. Twee lijnen lukken wel, en het laatste neuron combineert ze." Pas nu de woorden laag en verborgen laag.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Neuron w1 = 2, w2 = 3, b = −1, invoer 1 en 1: uitvoer? | D (1) | 1 | Nog een voorbeeld: w1 = 1, w2 = −2, b = 0, invoer 1 en 1: som −1, uitvoer 0 |
| 2 | 10 | Waarom lukt XOR niet met één neuron? | C (één lijn scheidt de enen niet af) | 2 | Terug naar het vierkant op slide 9: schuif de lijn en laat de gele hoek zien die altijd aan de verkeerde kant ligt |
| 3 | 12 | Wat is de invoer van het laatste neuron? | B (h1 en h2) | 3 | Slide 11, klik 3, en wijs de pijlen aan |
| 4 | 14 | Wanneer geeft het netwerk 1 (uitvoer 1, 0, 0, 1)? | A (als x1 en x2 gelijk zijn) | 3 | De tabel samen invullen op het bord |
| 5 | 16 | Wat is `h2 = neuron(x1, x2, 1, 1, -1)`? | C (een neuron dat EN rekent) | 3 | De functie neuron nog eens per argument laten benoemen |

**Begeleide inoefening (slide 13, 5 minuten), werkblad opdracht 3.** Een nieuw netwerk (h1: 1, 1, −1; h2: −1, −1, 1; uit: 1, 1, 0).

- Ik doe: rij (0, 0): ik klik drie keer en vul de eerste rij van de tabel op het bord in (h1 = 0, h2 = 1, uit = 1).
- Wij doen: rij (0, 1). De klas zegt h1, h2 en uit voor; ik schrijf mee (0, 0, 0).
- Jij doet: rij (1, 0) en (1, 1) alleen op het werkblad (2 minuten). Dan moment 4 op het wisbordje.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (4): de leerling geeft de som als uitvoer. Antwoord B (−1): de leerling geeft alleen b. Antwoord C (0): de leerling denkt dat een min in de som uitvoer 0 geeft.
- Moment 2, antwoord A: de leerling denkt dat meer knopstanden helpen; Python probeerde er al 343. Antwoord B: de leerling verwart "één neuron" met "een computer". Antwoord D: de leerling denkt dat b de lijn krom kan maken; b verschuift de lijn alleen.
- Moment 3, antwoord A: de leerling ziet de lagen niet. Antwoord C: de leerling vergeet h2. Antwoord D: de leerling verwart bias met invoer.
- Moment 4, antwoord D (als beide uit zijn): de leerling kijkt alleen naar de eerste rij. Antwoord C (OF): de leerling verwart het met OF.
- Moment 5, antwoord A (OF): de leerling verwart h2 met h1. Antwoord B: de leerling verwart h2 met het laatste neuron.

## Zelfstandig werken

**Slide 18, 9 minuten.** Alleen starten als moment 3 en 5 goed gingen. Anders eerst opdracht 2 voor één neuron klassikaal.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 1 | Knopstanden zoeken voor EN, OF en XOR | in de les gedaan | in de les gedaan | al gedaan (bij ontdekken) |
| 2 | Twee neuronen met de hand uitrekenen | in de les | in de les | 5 voor havo, 3 voor vwo |
| 3 | Een netwerk invullen (begeleid) | in de les gedaan | in de les gedaan | al gedaan (begeleide inoefening) |
| 4a, 4b | Knoppen tellen | in de les | huiswerk | 3 |
| 4c | Knoppen tellen bij een foto | extra | huiswerk | 4 |
| 5 | Een netwerk zelf afstellen | extra | in de les | 6 |
| 6 | Python: het netwerk en het knopstanden tellen | huiswerk | huiswerk | 20 tot 25 met opstarten van de computer |

Havo: opdracht 2 (5) plus 4a en 4b (3) is 8 minuten, met 1 minuut over voor nakijken. Vwo: opdracht 2 (3) plus 5 (6) is 9 minuten.

**Huiswerk.** Havo: opdracht 6 (ongeveer 20 minuten, inclusief opstarten van de computer) en 4c als extra. Vwo: opdracht 4 (ongeveer 7 minuten) en opdracht 6 (ongeveer 25 minuten).

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Opdracht 2 en 4 kunnen op papier; opdracht 6 heeft een computer met Python nodig.

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Neuron met w1 = 1, w2 = 2, b = −2 en invoer 1 en 0: uitvoer? Antwoord: 0 (som −1). (doel 1)
2. Waarom lukt XOR niet met één neuron? Antwoord: één neuron trekt één rechte lijn en de enen liggen schuin tegenover elkaar. (doel 2)
3. Laatste neuron met invoer h1 = 1 en h2 = 1, gewichten 1 en −1 en b = 0: uitvoer? Antwoord: 0 (som 0, niet groter dan 0). (doel 3)

Na de les sorteer ik de briefjes op vraag 1 en 3. Wie bij 3 antwoordt 1, kreeg de grens "groter dan 0" nog niet. I2.4 begint dan met één neuron als opwarmer. Slide 20 is de vooruitblik: een netwerk heeft veel knoppen, hoe stel je ze in?

## Differentiatie havo/vwo

- **Havo:** rekent neuronen en een klein netwerk met de hand uit (opdracht 2 en 3), telt knoppen (4a, 4b), en voert de code thuis uit. Geen afstelling van knoppen.
- **Vwo:** stelt zelf de knoppen van het laatste neuron af voor "gelijk" (opdracht 5) en telt de knoppen van een netwerk voor een foto (4c). Thuis wijzigt het vwo de Python-code en telt het alle knopstanden die EN, OF en XOR halen (6c).
- **Sneller klaar (beide):** opdracht 6, of opdracht 5 (havo).
- **Meer steun nodig:** opdracht 2, alleen de eerste twee rijen van neuron P, met de drie zinnen van het voordoen.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een neuron "denkt" of "begrijpt" iets | Zegt "het neuron weet dat..." | Slide 7: het telt op en vergelijkt met 0, meer niet |
| De som 0 geeft uitvoer 1 | Antwoord 1 bij een som van 0 | Slide 7: "Is nul groter dan nul?" |
| Meer standen proberen lost XOR op | Antwoord A bij moment 2 | Slide 9: het vierkant, de lijn |
| De lagen krijgen allemaal x1 en x2 | Antwoord A bij moment 3 | Slide 11: pijlen aanwijzen |
| Het netwerk heeft gewoon "veel" knoppen | Vraagt niet hoeveel | Slide 17 en opdracht 4: tel ze |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- I2.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 6 (mag huiswerk zijn). Alles werkt met gewoon Python, zonder extra bibliotheken.
- Slide 3, 4 en 9 zijn interactief en hangen niet aan het kliknummer. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- De logische functies EN, OF en XOR komen uit D1.6 (`and`, `or`); XOR wordt in de les uitgelegd als "precies één van de twee".
