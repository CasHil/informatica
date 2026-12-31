# Lesplan I2.3: Hoe een neuraal netwerk werkt

Een machine met drie knoppen kan leren wanneer hij ja of nee moet zeggen. Voor EN en OF vindt de klas de goede stand vrij snel. Voor XOR zoekt iedereen zich suf, en het lukt niemand. Dat ligt niet aan de klas: één neuron kan het niet. De leerlingen ontdekken waarom, en rekenen met de hand een netwerk van drie neuronen door dat het wel kan.

| | |
| --- | --- |
| **Code** | I2.3 |
| **Domein** | I Cognitive computing, subdomein I2 Kenmerken |
| **Eindtermen** | I2 (de kenmerken van cognitive-computingsystemen uitleggen: een neuraal netwerk als opbouw uit neuronen met knoppen die geleerd worden), D1 (een functie met parameters en `return` lezen en gebruiken) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | I2.2 Machine learning: leren van voorbeelden |
| **Volgende les** | I2.4 Een AI-model trainen en testen |
| **Voorkennis** | het model uit I2.2: een lijn met twee knoppen, een fout, leren is knoppen zoeken; functies met parameters en `return`, `if` (D1.5, D1.11); `and` en `or` (D1.6) |

Woorden in deze les: **neuron** (telt op en kiest aan of uit), **gewicht** (hoe zwaar een invoer meetelt), **bias** (de b uit I2.2), **verborgen laag** (de neuronen tussen invoer en uitvoer), **netwerk** en **knoppen** (alle gewichten en biassen samen). Woorden als activatiefunctie, sigmoïde en ReLU komen niet voor: "groter dan 0" is genoeg.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de uitvoer van één neuron met de hand **uitrekenen** (toepassen). Je laat het zien met de som en de uitvoer.
2. met het vierkant van de vier invoeren **uitleggen** waarom één neuron XOR niet kan en een netwerk met een verborgen laag wel (begrijpen). Je laat het zien in één zin.
3. de uitvoer van een netwerk van drie neuronen met de hand **doorrekenen** en in de Python-functie `netwerk` een neuron en de lagen aanwijzen (toepassen). Je laat het zien met h1, h2 en de uitvoer.

De doelen komen pas op slide 6: de klas botst eerst zelf op de grens van één neuron.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over het model uit I2.2 | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 5 | De neuronmachine: EN, OF en XOR | Zoekt knopstanden in tweetallen |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: één neuron | 7 en 8 | Rekent één neuron hardop, wisbordvraag | Rekent mee |
| 0:17 | Uitleg: één lijn | 9 en 10 | Het vierkant, wisbordvraag | Kijkt, schrijft op |
| 0:20 | Uitleg: twee lagen | 11 en 12 | Rekent het XOR-netwerk hardop, wisbordvraag | Zegt mee |
| 0:25 | Begeleide inoefening | 13 en 14 | Doet rij 1 voor, laat dan los | Werkblad opdracht 3 |
| 0:31 | Uitleg: de code | 15 en 16 | Hetzelfde netwerk in Python, wisbordvraag | Leest mee |
| 0:35 | Uitleg: veel knoppen | 17 | Telt de knopstanden | Voorspelt |
| 0:37 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 4 minuten, daarna volgt een wisbordvraag.

> **Loopt de les uit?** Sla slide 17 over en zeg alleen: "Een netwerk heeft veel knoppen; alles proberen lukt niet meer." Laat havo dan alleen opdracht 2 maken en vwo alleen opdracht 5; de rest is huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Een model met a = 2 en b = −3: wat voorspelt het bij x = 1? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (−1).
- A (5): het minteken van b genegeerd.
- C (1): verkeerd gerekend met het minteken.
- D (−5): het minteken ook voor 2 gezet.

Vraag daarna mondeling: "Wat deden we met de knoppen a en b?" (zoeken naar de kleinste fout) en "Wat geeft `True and False`? En `True or False`?" (False en True). Dat is de brug naar EN en OF.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Drie knoppen en aan of uit: EN en OF lukken, XOR niet | Namen, een verklaring |
| 1 | 7 en 8 | Een neuron: invoer keer gewicht, optellen, bias erbij, groter dan 0 geeft 1 | Andere activatiefuncties |
| 2 | 9 en 10 | Eén neuron trekt één rechte lijn door het vierkant | Een wiskundig bewijs |
| 3 | 11 en 12 | De uitvoer van neuronen is de invoer van het volgende | Meer dan twee lagen |
| 4 | 15 en 16 | Hetzelfde netwerk in Python | Lijsten met gewichten |
| 5 | 17 | Veel knoppen geeft te veel knopstanden om alles te proberen | Hoe het dan wel moet (I2.4) |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 9 niets over lijnen of lagen.

1. Slide 3, 4 minuten: leg de machine uit (som, groter dan 0 geeft 1). Doel EN: de klas zoekt in tweetallen een stand (opdracht 1a) en roept die; jij voert hem in. Laat meerdere goede standen noemen. Daarna OF (opdracht 1b).
2. Slide 4, 3 minuten: doel XOR. Twee minuten zoeken (opdracht 1c). Voer de beste pogingen in: nooit 4 van de 4. Zeg: "Python probeerde alle 343 standen: voor EN werken er 10, voor OF 14, voor XOR 0."
3. Slide 5, 1 minuut: nu pas de namen neuron, gewicht en bias. "De b is dezelfde als in I2.2."

Helpende vragen: "Wat doet b?" en "Wat gebeurt er met de som als w1 groter wordt?"

**Slide 9, 2 minuten.** Het vierkant: blauw moet 1 zijn, licht moet 0 zijn. De lijn is waar de som precies 0 is. Bij EN knipt één lijn één hoek af, bij OF ook. Bij XOR liggen de blauwe hoeken schuin tegenover elkaar: schuif de lijn en laat zien dat er altijd een hoek aan de verkeerde kant ligt. Zeg erbij dat dit dezelfde soort lijn is als y = a · x + b uit I2.2.

**Slide 15, 3 minuten.** Loop de code regel voor regel na bij `netwerk(1, 0)`, met de waarden hardop: "h1: 1 keer 1 plus 1 keer 0 plus 0 is 1, groter dan nul: 1. h2: 1 plus 0 min 1 is 0: niet groter dan nul, dus 0. Het laatste neuron krijgt 1 en 0: uitvoer 1." Vraag bij elke regel welk neuron van slide 11 het is. Haakt iemand af, ga dan terug naar slide 11.

**Slide 17, 2 minuten.** Laat eerst voorspellen hoeveel knopstanden het netwerk heeft. Tel hardop: 3 + 3 + 3 = 9 knoppen. Stel daarna moment 6 op het wisbordje ("Hoort invoer `x1` bij de knoppen van een neuron, ja of nee?") en pas het tellen toe op een nieuw voorbeeld: "Een neuron heeft drie invoeren. Hoeveel knoppen heeft het?" (4: drie gewichten en één bias.)

## Voordoen (hardop denken)

**Slide 7, 3 minuten.** Neuron w1 = 1, w2 = 1, b = −1, invoer 1 en 0. Vraag eerst: "Wat geeft dit neuron, denk je?" Zeg bij de klik:

"Eerst keer de gewichten: 1 keer 1 is 1, 1 keer 0 is 0. Dan optellen en de bias erbij: 1 plus 0 plus min 1 is 0. Is nul groter dan nul? Nee. De uitvoer is 0."

Zeg erbij dat som 0 en uitvoer 0 twee verschillende dingen zijn. Gebruik elke keer dezelfde drie zinnen: "Keer de gewichten. Optellen, bias erbij. Is het groter dan nul?"

**Slide 11, 4 minuten.** h1 rekent OF (1, 1, 0), h2 rekent EN (1, 1, −1), het laatste neuron heeft gewichten 1 en −1 en bias 0. Invoer 1 en 0. Eén klik per neuron:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "h1: 1 keer 1, plus 1 keer 0, plus 0 is 1. Groter dan nul: uitvoer 1." |
| 2 | "h2: 1 plus 0 plus min 1 is 0. Niet groter dan nul: uitvoer 0." |
| 3 | "Het laatste neuron krijgt niet x1 en x2, maar h1 en h2: 1 en 0. 1 keer 1 plus min 1 keer 0 plus 0 is 1. Uitvoer 1: dat is XOR voor 1 en 0." |

Zeg daarna: "Eén lijn lukte niet. Twee lijnen lukken wel, en het laatste neuron combineert ze." Pas nu het woord verborgen laag.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | w1 = 2, w2 = 3, b = −1, invoer 1 en 1: uitvoer? | D (1) | 1 | Nog een: w1 = 1, w2 = −2, b = 0, invoer 1 en 1 geeft 0 |
| 2 | 10 | Waarom lukt XOR niet met één neuron? | C (één lijn kan de enen niet apart zetten) | 2 | Slide 9: schuif de lijn opnieuw |
| 3 | 12 | Wat is de invoer van het laatste neuron? | B (h1 en h2) | 3 | Slide 11, klik 3: wijs de pijlen aan |
| 4 | 14 | Wanneer geeft het netwerk 1 (opdracht 3)? | A (als x1 en x2 gelijk zijn) | 3 | Vul de tabel samen in op het bord |
| 5 | 16 | Wat is `h2 = neuron(x1, x2, 1, 1, -1)`? | C (een neuron dat EN rekent) | 3 | Laat elk argument van `neuron` benoemen |
| 6 | 17 | Hoort invoer `x1` bij de knoppen van een neuron, ja of nee? | Nee | 3 | Wijs op slide 5 het verschil aan: `x1`, `x2` zijn invoeren; `w1`, `w2`, `b` zijn knoppen |

Wat een fout antwoord betekent:

- Moment 1, A (4): de som als uitvoer gegeven. B (−1): alleen b gegeven. C (0): de leerling denkt dat een min in de som 0 geeft.
- Moment 2, A: de leerling denkt dat meer standen helpen; Python probeerde ze al. B: één neuron verward met een computer. D: b verschuift de lijn alleen, krom maken kan niet.
- Moment 3, A: de lagen niet gezien. C: h2 vergeten. D: bias verward met invoer.
- Moment 4, D: alleen naar de eerste rij gekeken. C: verward met OF.
- Moment 5, A: h2 verward met h1. B: h2 verward met het laatste neuron.
- Moment 6, Ja: de leerling haalt de invoeren door elkaar met de gewichten en de bias waaraan het netwerk draait.

**Slides 13 en 14, 6 minuten: werkblad opdracht 3.** Een nieuw netwerk (h1: 1, 1, −1; h2: −1, −1, 1; uit: 1, 1, 0).

1. Rij (0, 0) doe jij voor met drie klikken; die rij staat al op het werkblad.
2. Rij (0, 1) doe je samen met de klas op wisbordjes. Help met een vraag ("Welke invoer krijgt het laatste neuron?"), niet met het antwoord. (h1 = 0, h2 = 0, uit = 0.)
3. Rij (1, 0) en (1, 1) alleen, 2 minuten. Daarna moment 4.

## Zelfstandig werken

**Slide 18, 9 minuten.** Begin pas als moment 3 en 5 goed gingen.

Havo maakt opdracht 2 (5 minuten) en 4a tot en met 4c (4 minuten), vwo opdracht 2 (4 minuten) en 5 (5 minuten). De eerste twee minuten werkt iedereen zonder hulp. Huiswerk is wat niet af is, en voor vwo opdracht 4 (ongeveer 10 minuten).

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | Knopstanden zoeken voor EN, OF en XOR | samen | samen |
| 2 | vastzetting | Twee neuronen met de hand | in de les | in de les |
| 3 | vastzetting | Een netwerk met twee lagen | samen | samen |
| 4 | vastzetting | Knoppen tellen | a tot en met c in de les | thuis, met d |
| 5 | synthese | Het uitvoerneuron zelf afstellen | extra | in de les |
| 6 | synthese | Het netwerk in Python, standen tellen (computer) | extra | extra |

Wie bij een moment fout had, maakt eerst met jou opdracht 2. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 2) of "Wat is je volgende stap?" (opdracht 5).

## Afsluiting (exit-ticket)

**Slide 19, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. w1 = 1, w2 = 2, b = −2, invoer 1 en 0: uitvoer? (doel 1, antwoord: 0, want de som is −1)
2. Waarom lukt XOR niet met één neuron? (doel 2: één neuron trekt één rechte lijn, en de enen liggen schuin tegenover elkaar)
3. Laatste neuron met invoer h1 = 1 en h2 = 1, gewichten 1 en −1, b = 0: uitvoer? (doel 3, antwoord: 0, want de som is 0)

Na de les: vraag 1: 0 … %, −1 … %, anders … %. Vraag 2 goed … %. Vraag 3: 0 … %, 1 … %, anders … %. Wie bij vraag 3 een 1 geeft, telt een som van 0 als aan. Heeft minder dan 80% vraag 1 of 3 goed, laat dan aan het begin van I2.4 eerst één neuron uitrekenen.

**Slide 20, 1 minuut.** Vooruitblik: een netwerk heeft veel knoppen. Hoe stel je ze in?

## Differentiatie havo/vwo

- **Havo:** neuronen en een klein netwerk met de hand uitrekenen (opdracht 2 en 3) en knoppen tellen (opdracht 4a tot en met 4c).
- **Vwo:** zelf het uitvoerneuron afstellen (opdracht 5) en de knoppen tellen van een netwerk voor een foto (opdracht 4d).
- **Sneller klaar:** opdracht 6, of opdracht 5 voor havo.
- **Meer steun nodig:** reken de eerste twee rijen van neuron P (opdracht 2) samen uit, met de drie zinnen van het voordoen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Neuron | neuron | Telt op en kiest: groter dan 0 geeft 1, anders 0 | 1, 1, −1 met invoer 1 en 1 geeft 1 | De som zelf |
| Knoppen | knoppen | De gewichten en de biassen samen | 3 knoppen bij een neuron met twee invoeren | De invoeren x1 en x2 |
| Verborgen laag | verborgen laag | De neuronen tussen invoer en uitvoer | h1 en h2 in het XOR-netwerk | Het laatste neuron |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een neuron denkt of begrijpt iets | Zegt "het neuron weet dat …" | Zeg zelf "het telt op en vergelijkt" | Slide 7: optellen en vergelijken met 0 | [Mertala en Fagerlund (2024)](https://doi.org/10.1016/j.ijcci.2023.100630), §4.2 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling. Deel het uit bij slide 3, omgevouwen onder opdracht 1: verderop staat het antwoord op de XOR-puzzel.
- Per leerling een wisbordje, stift en briefje voor het exit-ticket.
- Een computer met Python alleen voor opdracht 6 (extra, mag thuis); er zijn geen extra bibliotheken nodig.
- Slide 3, 4 en 9 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
