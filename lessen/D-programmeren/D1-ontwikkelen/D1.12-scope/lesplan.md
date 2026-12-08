# Lesplan D1.12: Wat een functie wel en niet kan zien (scope)

| | |
| --- | --- |
| **Code** | D1.12 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal, met abstractie en zo gestructureerd dat anderen ze kunnen begrijpen: functies die alleen via parameters en return met de rest van het programma praten) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken en een korte eigen instructie voor vwo |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.11 Parameters en return |
| **Volgende les** | D1.13 Lijsten: veel waarden onder één naam |
| **Voorkennis** | variabelen als vakjes, eerst rechts uitrekenen en dan links bewaren, een waarde kopiëren maakt geen draadje tussen vakjes (D1.2); `NameError` bij een naam die Python niet kent (D1.2); functies definiëren en aanroepen, de bladwijzer (D1.10); parameters, argumenten, `return`, de aanroep wordt vervangen door de waarde, `print` tegenover `return` (D1.11); het spel "raad het getal" (D1.9, alleen in opdracht 7) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. van een programma waarin dezelfde naam binnen en buiten een functie voorkomt, **voorspellen** wat er geprint wordt (toepassen). Je laat het zien door de uitvoer op te schrijven en de vakjes van het hoofdprogramma en het tijdelijke kader van de functie te tekenen (opdracht 1);
2. een `NameError` die ontstaat doordat een lokale variabele buiten de functie wordt gebruikt, **herstellen** met `return` en een toekenning bij de aanroep (toepassen). Je laat het zien door het programma van opdracht 3 op twee plekken te verbeteren;
3. **uitleggen** dat een functie zijn gegevens via parameters krijgt en zijn uitkomst met `return` teruggeeft, en waarom je een functie geen globale variabelen laat veranderen (begrijpen). Je laat het zien door dat in eigen woorden op te schrijven (exit-ticket vraag 3) en bij opdracht 4c aan te wijzen wat een aanroep met parameters verraadt.

Waarom dit ertoe doet: omdat elke functie zijn eigen vakjes heeft, kun je een functie gebruiken zonder te weten welke namen erin staan. Niets van binnen lekt naar buiten. Daardoor kun je een groot programma in stukken bouwen, en kunnen meerdere mensen aan één programma werken zonder elkaars variabelen te slopen.

De doelen komen op slide 7, na de drie voorspelprogramma's. Dat is een bewuste keuze: de leerlingen formuleren de regel eerst zelf, daarna krijgt die een naam. De slide toont per doel het werkwoord en het criterium.

Het woord "scope" gebruik ik in de les één keer, als vakterm bij de woorden lokaal en globaal. De leerlingen werken met "eigen vakjes" en "kader".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over `return` in een expressie, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5, 6 | Laat tweetallen drie programma's voorspellen, onthult de uitvoer, vraagt om de regel | Voorspelt, is verrast, schrijft de regel in één zin |
| 0:11 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en voordoen | 8 | Speelt de computer met twee soorten vakjes | Zegt bij elke klik in welk kader we zijn |
| 0:17 | Controle 1 | 9 | Wisbordvraag | Schrijft, steekt op |
| 0:19 | Uitleg stap 2 en voordoen | 10 | Speelt het gerepareerde programma af | Voorspelt wat erin gaat en wat terugkomt |
| 0:23 | Controle 2 | 11 | Wisbordvraag | Schrijft, steekt op |
| 0:25 | Uitleg stap 3 en controle 3 | 12, 13, 14 | Wisbordvraag over naar buiten kijken, daarna de regel en de samenvatting | Voorspelt, schrijft, steekt op |
| 0:30 | Begeleide inoefening en controle 4 | 15 | 1a op het bord, daarna loslaten | Werkblad opdracht 1: vakjes tekenen |
| 0:36 | Zelfstandig werken | 16, 17 | Geeft vwo drie minuten instructie bij het bord, loopt daarna rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 8 + 1 + 5 + 2 + 4 + 2 + 5 + 6 + 10 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 5 minuten, met de vraag "In welk kader ben ik nu?" bij elke klik.

Loopt de les uit: sla de samenvatting van slide 14 over (dezelfde drie regels staan op het werkblad) en laat de vwo-instructie van slide 17 vervallen. Vwo maakt dan net als havo opdracht 2 en 3; slide 17 en opdracht 5 schuiven naar het zelfstandig werken van D1.13 (het lesplan van D1.13 houdt daar rekening mee). Stap 3 (slide 12 en 13) en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.11: `getal = dubbel(5)` en daarna `print(getal + 1)`. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (11). `dubbel(5)` wordt 10, die gaat in `getal`, en 10 + 1 is 11.
- Wie C (`None`) kiest, haalt `print` en `return` door elkaar: deze functie heeft een `return`. Ik laat een leerling het verschil in één zin zeggen.
- Wie D (12) kiest, telt eerst 1 op en verdubbelt dan.

Tweede vraag, mondeling, uit S.1: "Je schreef daar een toestand op, zoals `WK | BG`. Wat zegt zo'n toestand?" Wie er op dat moment staat, bij de puzzel. Een toestand is een momentopname. Vandaag tekenen we ook een momentopname: welke vakjes bestaan er op dit punt in het programma? Wie "de oplossing van de puzzel" zegt, verwart toestand met route: ik vraag "Was dat één moment, of de hele weg?"

Ik haal dit op omdat stap 2 van vandaag erop leunt: de enige weg naar buiten is `return`. Mijn brugzin: "Tijdens de aanroep zat er een 5 in het vakje `x`. Waar is dat vakje nu? Kan regel 5 erbij?" Ik laat de vraag hangen.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5, 6 | Wat een functie met zijn variabelen doet, merk je buiten niet, en buiten kun je er niet bij (zelf ontdekt) | Nog geen woorden "lokaal", "globaal" of "kader" |
| 1 | 8 | Een functie krijgt bij elke aanroep een eigen kader met vakjes; het kader verdwijnt als de functie klaar is | Nog geen parameters |
| 2 | 10 | Een parameter is ook een vakje in het kader: de waarde gaat erin, en de enige weg terug is `return` | Geen functies die functies aanroepen (vwo, slide 17) |
| 3 | 12, 13 | Naar buiten kijken kan, maar een toekenning in een functie maakt altijd een eigen vakje | `global` noem ik alleen als iets wat bestaat en wat wij niet gebruiken. Geen `UnboundLocalError` (vwo, opdracht 4d) |

**Verbinding:** op slide 8 en 10 koppel ik elke regel code aan de kaders ernaast (van weergave naar weergave): dezelfde toestand, één keer als tekst en één keer als vakjes. Op slide 10 koppel ik de parameter aan `b = a` uit D1.2: de waarde gaat erin, er loopt geen draadje tussen de vakjes.

Slide 14 vat de drie stappen samen in drie regels en brengt geen nieuw idee.

Bewust niet in deze les: lijsten als argument (een functie kan de inhoud van een lijst wel veranderen; dat komt aan bod bij de lijsten, zodra het speelt), en recursie (D1.28; vwo ziet in opdracht 5d één voorbeeld als vooruitblik).

**Ontdekken (slide 3 tot en met 6, 8 minuten).**

1. Werkblad, opdracht Ontdekken (3 minuten). In tweetallen voorspellen de leerlingen de uitvoer van drie korte programma's. Ze voeren niets uit. Ik zeg niets over lokaal of globaal en loop rond om te zien wat ze voorspellen.
2. Slide 3 (2 minuten). Programma a: de functie zet `leeftijd` op 16, het hoofdprogramma had 15. "Wie had Buiten: 16?" Handen, dan de klik: `Buiten: 15`. Ik vraag "Hoe kan dat?", verzamel ideeën en reageer nog niet.
3. Slide 4 (1 minuut). Programma b: de functie rekent `totaal` uit, het hoofdprogramma wil hem printen. "Wie had 7?" Klik: een `NameError`. "De functie heeft hem toch uitgerekend. Waar is die 7 gebleven?"
4. Slide 5 (2 minuten). Programma c: `verhoog(score)`. "Wie had 11?" Klik: 10. Dan vraag d van het werkblad: schrijf in één zin op wat de drie programma's gemeen hebben. Eén minuut, in tweetallen. Twee tweetallen lezen hun zin voor.
5. Slide 6. De zin van de leerlingen: een functie heeft zijn eigen vakjes, en ze bestaan alleen zolang de functie bezig is. Nu pas de namen: lokaal en globaal.

## Voordoen (hardop denken)

Bij alle code in deze les loop ik de code regel voor regel na en zeg ik de waarden hardop, steeds met het kader erbij waarin ik ben. Haakt een leerling af (hij kan niet zeggen in welk kader we zijn), dan ga ik terug naar slide 8, klik 4, en laat ik hem bij de volgende klik het kader noemen.

**Slide 8, 5 minuten.** Programma a van het werkblad, nu met rechts twee soorten geheugen: de vakjes van het hoofdprogramma, en het tijdelijke kader van de functie. Ik speel de computer, één klik per denkstap. Bij elke regel stel ik mezelf dezelfde vraag hardop: "In welk kader ben ik nu?"

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "`def`: ik onthoud de naam `feest`. Ik voer het blok niet uit. Er komt nog geen vakje bij." |
| 2 | 5 | "In welk kader ben ik? In het hoofdprogramma. Ik maak daar een vakje `leeftijd` en stop er 15 in." |
| 3 | 6 | "Een aanroep. Ik leg de bladwijzer bij regel 6. En nu het nieuwe: de functie krijgt een eigen kader voor zijn vakjes. Het is nog leeg. De stippellijn betekent: tijdelijk." |
| 4 | 2 | "In welk kader ben ik? In dat van `feest`. Hier staat `leeftijd = 16`. Een toekenning, dus ik maak een vakje, en wel hier, in het kader waar ik nu ben. Kijk naar boven: het vakje van het hoofdprogramma is nog steeds 15. Er zijn nu twee vakjes die `leeftijd` heten." |
| 5 | 3 | "`print("Binnen:", leeftijd)`. Welke `leeftijd`? Ik kijk eerst in mijn eigen kader. Daar zit 16." |
| 6 | 6 | "Het blok is op. Terug naar de bladwijzer. En het kader? Dat verdwijnt, met alles wat erin zat. De 16 is weg." |
| 7 | 7 | "In welk kader ben ik? Weer in het hoofdprogramma. Ik kijk in mijn eigen vakjes: `leeftijd` is 15. Nooit veranderd." |

De klas let op welk kader actief is en welke vakjes erbij komen of verdwijnen; een leerling verklaart na klik 7 waarom `leeftijd` buiten nog 15 is. Voor klik 4 vraag ik: "Waar komt dit vakje?" Voor klik 6: "Wat gebeurt er met het kader?" Na klik 6 leg ik de link met programma b: "Daarom kreeg je daar een `NameError`. Het vakje `totaal` zat in een kader dat al weg was." Daarna de woorden: een vakje in een kader is een lokale variabele, een vakje van het hoofdprogramma een globale variabele. Hoe ver een naam zichtbaar is, heet in het Engels scope.

**Slide 10, 4 minuten.** Programma c van het werkblad, nu gerepareerd: de functie heeft een `return` gekregen en op regel 6 staat `score =` voor de aanroep.

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "`def`: ik onthoud de naam `verhoog`." |
| 2 | 5 | "Hoofdprogramma: een vakje `score` met 10." |
| 3 | 6 | "Een toekenning, dus eerst rechts. Daar staat een aanroep: `verhoog(score)`. Wat zit er in `score`? 10. Die waarde neem ik mee. Bladwijzer, nieuw kader." |
| 4 | 1 | "De parameter `x` is een vakje in het kader. Wat gaat erin: het vakje `score`, of de 10? De 10. Net als bij `b = a` in D1.2: er loopt geen draadje tussen de vakjes." |
| 5 | 2 | "`x` wordt 11. In welk kader? In dat van `verhoog`. In `score` zit nog steeds 10." |
| 6 | 3 | "`return x`. Ik kijk in het vakje: 11. Die waarde gaat mee terug." |
| 7 | 6 | "Het kader verdwijnt. Het vakje `x` is weg. Het enige wat overblijft, is de 11, en die staat op de plek van de aanroep." |
| 8 | 6 | "Nu pas links van de `=`: de 11 gaat in het vakje `score`." |
| 9 | 7 | "`score` is 11." |

De klas voorspelt vooraf wat `score` wordt, let op de waarde die het kader in gaat en uit komt, en een leerling verklaart waarom `x` en `score` niet gelijk blijven. Na klik 9 zeg ik: "Zonder regel 3 en zonder `score =` was de 11 samen met het kader verdwenen. Dat zagen jullie bij het voorspellen: de score bleef 10." En de vuistregel: "Een functie krijgt wat hij nodig heeft via zijn parameters, en geeft zijn uitkomst terug met `return`."

**Slide 13, 2 minuten.** Na de wisbordvraag van slide 12 (naar buiten kijken kan) het omgekeerde. De klas voorspelt hardop wat `print(punten)` laat zien, dan klik ik: 0. De klas let op het vakje dat bij de toekenning in de functie ontstaat, en een leerling verklaart waarom `punten` 0 blijft. Mijn zinnen: "Er staat een `=` in de functie. Een toekenning in een functie maakt altijd een eigen vakje, ook als er buiten al een vakje met die naam is. Dit is hetzelfde als het programma met `leeftijd`." Dan over `global`: "Python heeft een woord om dit toch te doen: `global`. Je komt het tegen als je op internet zoekt. Wij gebruiken het niet. Een functie die stiekem vakjes van het hoofdprogramma verandert, is niet te vertrouwen: aan de aanroep zie je niet wat hij doet." En over het kijken naar buiten: "Ook dat vermijd ik. Aan `tel_op(10)` zie je niet dat de uitkomst van `bonus` afhangt. Beter is `tel_op(10, bonus)`."

**Slide 17, 3 minuten, alleen vwo, tijdens het zelfstandig werken.** Een functie die een functie aanroept. Ik denk hardop bij vier klikken en klik de rest vlot door:

- Klik 6: "Een aanroep terwijl de eerste functie nog bezig is. Tweede bladwijzer, tweede kader, bovenop het eerste. Dit heet een stapel."
- Klik 7 en 8: "Ook deze functie heeft een `x`. Het is een ander vakje, in een ander kader. De bovenste wordt 11, de onderste blijft 10."
- Klik 10: "Naar welke bladwijzer ga ik terug? Naar de laatste die ik heb gelegd. Wat er het laatst op de stapel kwam, gaat er het eerst weer af."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje; een tweede leerling herhaalt een goed antwoord in eigen woorden. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | De functie zet `kleur` op "rood", buiten is hij "blauw": wat wordt er geprint? | A (blauw) | 1 | Het programma op het bord naspelen; een leerling tekent de twee kaders |
| 2 | 11 | `tel()` drie keer aanroepen: wat komt er op het scherm? | B (1 1 1) | 1 | Drie keer een kader tekenen en uitvegen op het bord |
| 3 | 12 | De functie gebruikt `bonus` uit het hoofdprogramma: wat wordt er geprint? | A (15) | 3 | Dit is een echte voorspelvraag en de uitleg volgt direct op slide 13; daarna controleer ik het opnieuw bij moment 4 en doe ik zo nodig 1c samen |
| 4 | 15 | Werkblad 1c: de uitvoer | 4 8 | 1, 3 | 1c samen op het bord met kaders, zelfstandig werken inkorten |

Doel 2 (de `NameError` herstellen) komt in de ontdekking aan bod (slide 4) en bij het voordoen (slide 8 na klik 6, slide 10). Ik controleer het in opdracht 3, waar ik bij iedereen op het scherm meekijk, en in het exit-ticket (vraag 2).

**Begeleide inoefening (slide 15, 6 minuten), werkblad opdracht 1.** De leerlingen vullen per moment in welke vakjes er zijn en wat erin zit: links het hoofdprogramma, rechts het kader van de functie.

- 1a: ik teken op het bord twee kaders en vul de tabel in, de klas zegt voor (ik doe, jullie helpen). Bij "net na regel 6" veeg ik het kader van de functie uit.
- 1b: in tweetallen (wij doen). De wissel uit D1.2, nu in een functie. In het kader wordt er gewisseld, in het hoofdprogramma niet.
- 1c: alleen (jij doet). Daarna op het wisbordje de uitvoer.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (rood): de leerling denkt dat er maar één vakje `kleur` is. Terug naar slide 8, klik 4.
- Moment 1, antwoord C: de leerling denkt dat de functie ook print. Antwoord D: verward met het programma met `totaal`; hier bestaat `kleur` wel in het hoofdprogramma.
- Moment 2, antwoord A (1 2 3): de leerling denkt dat het vakje `teller` blijft bestaan tussen de aanroepen. Dit is de misconceptie die deze vraag moet vangen.
- Moment 2, antwoord C (0 1 2): print voor het optellen gezet, en het vakje laten bestaan. Antwoord D: de leerling denkt dat alleen het eindresultaat geprint wordt.
- Moment 3, antwoord D (een foutmelding): de leerling past de regel van stap 1 consequent toe. Goed gedacht; ik zeg dat erbij. Naar buiten kijken kan, van buiten naar binnen niet.
- Moment 3, antwoord B (10): de leerling denkt dat een onbekende naam nul is.
- Moment 4, `8 16`: de leerling denkt dat de functie het globale vakje `getal` verandert. `8 8`: alleen bij de eerste aanroep. `4 16`: de leerling denkt dat de uitkomst van regel 6 ergens bewaard blijft.

## Zelfstandig werken

**Slide 16 en 17, 10 minuten.** Begin pas als moment 4 goed ging. Anders doe ik 1c samen op het bord met kaders, vervalt de vwo-instructie en maakt iedereen opdracht 2a tot en met 2c; slide 17 en opdracht 5 schuiven dan naar de start van de volgende les.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo eerst het bord (slide 17), dan opdracht 3 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond. Havo begint meteen; de vwo-leerlingen komen eerst drie minuten bij het bord voor slide 17 (een functie roept een functie aan) en gaan daarna aan het werk.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Vier programma's: wat verandert er wel en niet? Op papier | in de les | overslaan |
| 3 | vastzetting | Een `NameError` herstellen met `return` en een toekenning | in de les | in de les |
| 4 a tot c | verdieping | Een functie die globale vakjes leest herschrijven met parameters en `return` | huiswerk | huiswerk |
| 4d | verdieping | `UnboundLocalError` uitleggen en oplossen zonder `global` | overslaan | huiswerk |
| 5 | verdieping | Een stapel kaders tekenen; vooruitblik op recursie | overslaan | in de les |
| 6 | vastzetting | Twee keer dezelfde naam in twee functies | huiswerk | huiswerk |
| 7 | synthese | "Raad het getal" met functies zonder globale vakjes | extra | extra |

Wat de leerling in tien minuten doet: havo vier korte voorspellingen op papier (4 minuten) en opdracht 3 op de computer: vijf regels overtypen, de fout lezen, twee plekken aanpassen (6 minuten). Vwo: drie minuten instructie, opdracht 3 (4 minuten) en opdracht 5a tot en met 5c op papier (3 minuten); 5d maakt wie tijd over heeft, anders is het huiswerk.

Huiswerk havo: opdracht 4a tot en met 4c en opdracht 6, ongeveer 25 minuten (4b op de computer, de rest mag op papier). Huiswerk vwo: opdracht 4 met 4d erbij en opdracht 6, ongeveer 30 minuten, plus 5d als die in de les niet af is. Wat van de eigen route in de les niet af is, komt erbij.

Wie bij moment 3 of 4 fout had, werkt de eerste minuten met mij aan opdracht 2a en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Hoe controleer je dat?", bij 5 "Wat is je volgende stap?". Na de vwo-instructie loop ik eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie bij opdracht 3: wel `return totaal` toevoegen, maar de waarde bij de aanroep niet opvangen. Dan blijft de `NameError`. Opdracht 3d gaat daarover. Wie `print` in de functie zet om het op te lossen, wijs ik op de opdracht: de functie print niet zelf.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat print het programma op de slide? Leg uit. (doel 1, antwoord: 7)
2. `print(totaal)` geeft een NameError. Hoe los je dat op? (doel 2)
3. Hoe krijgt een functie zijn gegevens, en hoe komt de uitkomst terug? (doel 3)
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: 7 … %, 100 … %, anders … %. Vraag 2: goed (`return` en opvangen) … %, alleen `return` … %, anders … %. Vraag 3: goed … %, fout … %. Is minder dan 80% goed bij vraag 1, dan zet ik aan het begin van D1.13 dit programma met de twee kaders op het bord en laat ik een leerling het uitleggen.

Slide 19 is de vooruitblik: tot nu toe past er in elk vakje één waarde. Wat als je dertig cijfers wilt bewaren?

## Differentiatie havo/vwo

- **Havo:** voorspellen wat een functie wel en niet verandert met één niveau van aanroepen (hoofdprogramma en één functie), en een `NameError` herstellen met `return` (opdracht 2 en 3, beide vastzetting).
- **Vwo:** slaat de voorspelopdracht over, krijgt drie minuten eigen instructie over functies die functies aanroepen (slide 17: een stapel kaders, het laatste erop gaat er het eerst af) en maakt opdracht 5, met in 5d een functie die zichzelf aanroept als vooruitblik op recursie (D1.28). Opdracht 5 is verdieping. In het huiswerk hoort opdracht 4d erbij: de `UnboundLocalError` verklaren en oplossen zonder `global`.
- **Sneller klaar (beide):** opdracht 7, het spel uit D1.9 met functies zonder globale vakjes.
- **Meer steun nodig:** bij opdracht 2 eerst voor elk programma de tabel van opdracht 1 tekenen (twee kolommen: hoofdprogramma en kader), daarna pas de uitvoer opschrijven.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Het tijdelijke geheugen van een aanroep | kader | De vakjes die een functie krijgt zolang hij bezig is | Het kader van `feest()` met `leeftijd` 16 | Het hoofdprogramma |
| Een vakje in een kader | lokale variabele | Een vakje dat alleen bestaat in het kader van de functie | `x` in `def verhoog(x):` | `score` in het hoofdprogramma |
| Een vakje van het hoofdprogramma | globale variabele | Een vakje dat bij het hoofdprogramma hoort | `score = 10` buiten een functie | `totaal` in `bereken()` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een naam is in het hele programma hetzelfde vakje | Voorspelt `Buiten: 16`; antwoord B bij moment 1 | Eerst laten voorspellen bij de drie programma's (slide 3 tot en met 5) | Slide 8, klik 4: twee vakjes met dezelfde naam op twee plekken | Hypothese |
| Wat de functie uitrekent, is daarna gewoon beschikbaar | Voorspelt 7 bij programma b; `NameError` bij opdracht 3 | Slide 4 laten voorspellen en de 7 laten zoeken | Slide 8, klik 6: het kader verdwijnt. De weg naar buiten is `return` | Hypothese |
| Een parameter is hetzelfde vakje als de variabele die je meegeeft | Voorspelt 11 bij programma c; `2 1` bij opdracht 1b | Slide 10, klik 4: vraag "het vakje of de waarde?" | Slide 10, klik 4: de waarde gaat erin, niet het vakje | Hypothese |
| `return` is genoeg om de waarde buiten te hebben | Opdracht 3d en 6a: wel `return`, geen toekenning bij de aanroep | Bij slide 10 de volgorde "eerst rechts, dan links van de `=`" noemen | Slide 10, klik 7 en 8: de waarde staat op de plek van de aanroep, daarna moet hij nog een vakje in | Hypothese |
| Lokale vakjes blijven bestaan tot de volgende aanroep | Antwoord A bij moment 2 | Bij slide 8 zeggen dat het kader verdwijnt | Elke aanroep begint met een leeg kader | Hypothese |
| Een functie kan niets van buiten zien | Antwoord D bij moment 3 | Eerst laten voorspellen bij slide 12 | Slide 12: eerst het eigen kader, dan het hoofdprogramma. Maar alleen kijken | Hypothese |
| Met `global` is het probleem opgelost | Leerling vindt `global` op internet en gebruikt het overal | Slide 13: zeggen dat wij het niet gebruiken, met de reden | Slide 13: aan de aanroep zie je dan niet meer wat de functie doet. Opdracht 4c | Hypothese |

Deze misconcepties worden getoetst bij moment 1 tot en met 4 en in het exit-ticket.

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.12` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Doel: iedereen antwoordt tegelijk bij elk controlemoment (doel 1 tot en met 3).
- Naamstokjes voor de willekeurige beurt.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3 en 7. De opdracht Ontdekken en opdracht 1, 2 en 5 zijn op papier.
- De foutmeldingen op slide 4 en in de antwoorden zijn die van Python 3.11 en nieuwer (nagelopen met Python 3.11 tot en met 3.13). De `NameError` is in elke versie van Python 3 gelijk. De `UnboundLocalError` van opdracht 4d luidt in Python 3.10 en ouder `local variable 'teller' referenced before assignment`.
- Slide 8, 10 en 17 gebruiken het gedeelde onderdeel `GeheugenSpoor` (doel 1 en 2; slide 17 is de verdieping voor vwo): `CodeSpoor`, uitgebreid met een tijdelijk kader per aanroep en een bladwijzer. D1.10 gebruikt hetzelfde onderdeel, daar nog zonder kaders. Deze les heeft geen eigen onderdelen in `components/`. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Slide 17 is alleen voor de vwo-groep. De klok van slide 16 is dan niet in beeld; ik houd de tijd zelf bij.
