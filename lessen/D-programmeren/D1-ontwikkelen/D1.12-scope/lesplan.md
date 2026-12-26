# Lesplan D1.12: Scope: welke variabelen een functie kan zien

Drie korte programma's, drie voorspellingen, drie keer mis. Een functie rekent iets uit en toch kent Python de uitkomst buiten de functie niet. In één zin schrijven tweetallen op wat ze gemeen hebben: wat in de functie gebeurt, blijft in de functie. Daarna tekenen de leerlingen welke vakjes bij welke aanroep horen en herstellen ze zulke fouten met een parameter en `return`.

| | |
| --- | --- |
| **Code** | D1.12 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal, met abstractie en zo gestructureerd dat anderen ze kunnen begrijpen: functies die alleen via parameters en return met de rest van het programma praten) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken en een korte eigen instructie voor vwo |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.11 Functies met parameters en return |
| **Volgende les** | D1.13 Lijsten: veel waarden in één variabele |
| **Voorkennis** | variabelen als vakjes, eerst rechts uitrekenen en dan links bewaren, een waarde kopiëren maakt geen draadje tussen vakjes (D1.2); `NameError` bij een naam die Python niet kent (D1.2); functies definiëren en aanroepen, de bladwijzer (D1.10); parameters, argumenten, `return`, de aanroep wordt vervangen door de waarde, `print` tegenover `return` (D1.11) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. van een programma waarin dezelfde naam binnen en buiten een functie voorkomt, **voorspellen** wat er geprint wordt (toepassen). Je laat het zien door de uitvoer op te schrijven en de vakjes van het hoofdprogramma en het kader van de functie te tekenen (opdracht 2).
2. een `NameError` doordat een lokale variabele buiten de functie wordt gebruikt, **herstellen** met `return` en een toekenning bij de aanroep (toepassen). Je laat het zien door het programma van opdracht 4 op twee plekken te verbeteren.
3. **uitleggen** dat een functie haar gegevens via parameters krijgt en haar uitkomst met `return` teruggeeft, en waarom je een functie geen globale variabelen laat veranderen (begrijpen). Je laat het zien in het exit-ticket (vraag 3) en bij opdracht 5d.

De doelen komen op slide 7, na de drie voorspelprogramma's: de leerlingen schrijven de regel eerst zelf op, daarna krijgt die een naam. Gebruik het woord "scope" één keer, als vakterm bij lokaal en globaal; verder heet het "eigen vakjes" en "kader".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `return` in een som | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 6 | Laat drie programma's voorspellen, toont de uitvoer, vraagt om de regel | Voorspelt, schrijft de regel in één zin |
| 0:11 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: het kader | 8 | Speelt de computer met twee soorten vakjes | Zegt bij elke klik in welk kader we zijn |
| 0:17 | Controle | 9 | Wisbordvraag | Schrijft op |
| 0:19 | Uitleg: parameter en `return` | 10 | Speelt het herstelde programma af | Voorspelt wat erin gaat en wat terugkomt |
| 0:23 | Controle | 11 | Wisbordvraag | Schrijft op |
| 0:25 | Uitleg: naar buiten kijken | 12 tot 14 | Wisbordvraag, daarna de regel en de samenvatting | Voorspelt en schrijft op |
| 0:30 | Begeleide inoefening | 15 | Doet 2a voor, laat dan los | Werkblad opdracht 2: vakjes tekenen |
| 0:36 | Zelfstandig werken | 16 en 17 | Geeft vwo drie minuten instructie, loopt rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 5 minuten, met bij elke klik de vraag "In welk kader ben ik nu?".

> **Loopt de les uit?** Sla de samenvatting van slide 14 over (die staat ook op het werkblad) en laat de vwo-instructie van slide 17 vervallen. Vwo maakt dan net als havo opdracht 3 en 4; slide 17 en opdracht 6 schuiven naar D1.13. Sla slide 12 en 13 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** `getal = dubbel(5)` en daarna `print(getal + 1)`. Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (11).
- C (`None`): `print` en `return` door elkaar gehaald. Laat een leerling het verschil in één zin zeggen.
- D (12): eerst 1 opgeteld en dan verdubbeld.

Vraag daarna mondeling, uit S.1: "Je schreef daar een toestand op, zoals `WK | BG`. Wat zegt zo'n toestand?" Wie er op dat moment staat: een momentopname. Zeg: "Vandaag tekenen we ook een momentopname: welke vakjes bestaan er op dit punt in het programma?"

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Wat een functie met haar variabelen doet, merk je buiten niet, en buiten kun je er niet bij | De woorden lokaal, globaal en kader |
| 1 | 8 | Een functie krijgt bij elke aanroep een eigen kader met vakjes; het kader verdwijnt als de functie klaar is | Parameters |
| 2 | 10 | Een parameter is ook een vakje in het kader: de waarde gaat erin, en de enige weg terug is `return` | Functies die functies aanroepen (vwo, slide 17) |
| 3 | 12 en 13 | Naar buiten kijken kan, maar een toekenning in een functie maakt altijd een eigen vakje | `global` (alleen noemen); `UnboundLocalError` (vwo, opdracht 5) |

Slide 14 vat de drie stappen samen. Niet in deze les: lijsten als argument (komt bij de lijsten) en recursie (D1.28; vwo ziet in opdracht 6 één voorbeeld).

**Slides 3 tot 6, 8 minuten.**

1. Werkblad opdracht 1a tot en met 1c, 3 minuten: in tweetallen voorspellen de leerlingen de uitvoer van drie programma's, zonder ze uit te voeren. Zeg niets over lokaal of globaal.
2. Slide 3, 2 minuten: programma a. "Wie had `Buiten: 16`?" Handen, dan de klik: `Buiten: 15`. Vraag "Hoe kan dat?" en reageer nog niet.
3. Slide 4, 1 minuut: programma b. "Wie had 7?" Klik: een `NameError`. "De functie heeft het toch uitgerekend. Waar is die 7 gebleven?"
4. Slide 5, 2 minuten: programma c. "Wie had 11?" Klik: 10. Dan opdracht 1d: in tweetallen schrijven ze in één zin op wat de drie programma's gemeen hebben. Twee tweetallen lezen hun zin voor.
5. Slide 6: een functie heeft eigen vakjes, en die bestaan alleen zolang de functie bezig is. Nu pas de namen lokaal en globaal.

**Verbinding:** op slide 8 en 10 staat elke regel code naast de kaders: dezelfde toestand als tekst en als vakjes. Op slide 10 koppel je de parameter aan `b = a` uit D1.2: de waarde gaat erin, er loopt geen draadje tussen de vakjes.

## Voordoen (hardop denken)

Zeg bij elke regel in welk kader je bent. Kan een leerling dat niet zeggen, ga dan terug naar slide 8, klik 4, en laat die leerling bij de volgende klik het kader noemen.

**Slide 8, 5 minuten.** Programma 1a, met rechts de vakjes van het hoofdprogramma en het tijdelijke kader van de functie. Stel bij elke regel hardop de vraag: "In welk kader ben ik nu?"

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "`def`: ik onthoud de naam `feest`. Er komt nog geen vakje bij." |
| 2 | 5 | "Ik ben in het hoofdprogramma. Ik maak daar een vakje `leeftijd` met 15." |
| 3 | 6 | "Een aanroep: bladwijzer bij regel 6. De functie krijgt een eigen kader. De stippellijn betekent: tijdelijk." |
| 4 | 2 | "Ik ben in het kader van `feest`. `leeftijd = 16` is een toekenning, dus ik maak een vakje hier, in dit kader. Het vakje van het hoofdprogramma is nog 15: er zijn nu twee vakjes `leeftijd`." |
| 5 | 3 | "Welke `leeftijd` print ik? Ik kijk eerst in mijn eigen kader: 16." |
| 6 | 6 | "Het blok is op. Terug naar de bladwijzer. Het kader verdwijnt met alles erin; de 16 is weg." |
| 7 | 7 | "Ik ben weer in het hoofdprogramma: `leeftijd` is 15. Nooit veranderd." |

Vraag voor klik 4: "Waar komt dit vakje?" en voor klik 6: "Wat gebeurt er met het kader?" Zeg na klik 6: "Daarom kreeg je bij programma b een `NameError`. Het vakje `totaal` zat in een kader dat al weg was." Geef daarna de woorden: een vakje in een kader is een lokale variabele, een vakje van het hoofdprogramma een globale; in het Engels heet dat scope.

**Slide 10, 4 minuten.** Programma 1c, hersteld: de functie heeft een `return`, en op regel 6 staat `score =` voor de aanroep. De klas voorspelt eerst wat `score` wordt.

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "`def`: ik onthoud de naam `verhoog`." |
| 2 | 5 | "Hoofdprogramma: een vakje `score` met 10." |
| 3 | 6 | "Een toekenning, dus eerst rechts. Daar staat een aanroep. In `score` zit 10; die waarde neem ik mee. Bladwijzer, nieuw kader." |
| 4 | 1 | "De parameter `x` is een vakje in het kader. Wat gaat erin: het vakje `score`, of de 10? De 10. Net als bij `b = a` in D1.2." |
| 5 | 2 | "`x` wordt 11, in het kader van `verhoog`. In `score` zit nog steeds 10." |
| 6 | 3 | "`return x`: de 11 gaat mee terug." |
| 7 | 6 | "Het kader verdwijnt. Alleen de 11 blijft over, op de plek van de aanroep." |
| 8 | 6 | "Nu pas links van de `=`: de 11 gaat in `score`." |
| 9 | 7 | "`score` is 11." |

Zeg na klik 9: "Zonder `return` en zonder `score =` was de 11 met het kader verdwenen. Een functie krijgt wat ze nodig heeft via haar parameters, en geeft haar uitkomst terug met `return`."

**Slide 13, 2 minuten.** Na slide 12 (naar buiten kijken kan) het omgekeerde. De klas voorspelt hardop wat `print(punten)` laat zien; dan de klik: 0. Zeg: "Er staat een `=` in de functie. Een toekenning in een functie maakt altijd een eigen vakje, ook als er buiten al een vakje met die naam is."

Zeg over `global`: "Python heeft een woord om dit toch te doen: `global`. Wij gebruiken het niet. Aan de aanroep zie je dan niet meer wat de functie verandert." Zeg ook: "Aan `tel_op(10)` zie je niet dat de uitkomst van `bonus` afhangt. Beter is `tel_op(10, bonus)`."

**Slide 17, 3 minuten, alleen vwo.** Een functie die een functie aanroept. Denk hardop bij drie momenten en klik de rest vlot door:

- Klik 6: "Een aanroep terwijl de eerste functie nog bezig is. Tweede bladwijzer, tweede kader, bovenop het eerste. Dit heet een stapel."
- Klik 7 en 8: "Ook deze functie heeft een `x`, in een ander kader. De bovenste wordt 11, de onderste blijft 10."
- Klik 10: "Naar welke bladwijzer ga ik terug? Naar de laatste. Wat het laatst op de stapel kwam, gaat er het eerst af."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | De functie zet `kleur` op "rood", buiten is het "blauw": wat wordt er geprint? | A (blauw) | 1 | Speel het programma na; een leerling tekent de twee kaders |
| 1b | 9 | De functie zet `kleur = "rood"`. Is dat vakje `kleur` een globale variabele, ja of nee? | Nee, lokaal | 1 | Wijs het kader van de functie aan: het vakje ligt daarin |
| 2 | 11 | `tel()` drie keer aanroepen: wat komt er op het scherm? | B (1 1 1) | 1 | Teken op het bord drie keer een kader en veeg het uit |
| 2b | 11 | Bestaat het kader van `tel()` nog als de functie klaar is, ja of nee? | Nee | 1 | Veeg op het bord het kader uit |
| 3 | 12 | De functie gebruikt `bonus` uit het hoofdprogramma: wat wordt er geprint? | A (15) | 3 | Slide 13 legt het direct uit; moment 4 controleert opnieuw |
| 4 | 15 | Werkblad 2c: de uitvoer | 4 8 | 1 en 3 | 2c samen op het bord met kaders |

Doel 2 controleer je in opdracht 4, waar je bij iedereen op het scherm meekijkt, en in het exit-ticket. Wat een fout antwoord betekent:

- Moment 1, B (rood): er is volgens de leerling maar één vakje `kleur`. Terug naar slide 8, klik 4.
- Moment 1b, ja: de leerling noemt elk vakje met dezelfde naam globaal, of denkt dat alles uit het hoofdprogramma komt.
- Moment 2, A (1 2 3): het vakje `teller` blijft volgens de leerling bestaan tussen de aanroepen. Dit moet deze vraag vangen.
- Moment 2b, ja: de leerling denkt dat het kader tot de volgende aanroep blijft bestaan.
- Moment 3, D (een foutmelding): de leerling past de regel van stap 1 te streng toe. Goed gedacht; zeg dat erbij. Naar buiten kijken kan, van buiten naar binnen niet. B (10): een onbekende naam is volgens de leerling nul.
- Moment 4, `8 16`: de functie verandert volgens de leerling het globale `getal`. `4 16`: de uitkomst van regel 6 blijft volgens de leerling ergens bewaard.

**Slide 15, 6 minuten: werkblad opdracht 2.** Links het hoofdprogramma, rechts het kader van de functie.

1. 2a vul jij in op het bord; de klas zegt voor. Veeg bij "net na regel 6" het kader uit.
2. 2b in tweetallen: de wissel uit D1.2, nu in een functie. In het kader wordt gewisseld, in het hoofdprogramma niet.
3. 2c alleen. Daarna de uitvoer op het wisbordje (moment 4).

## Zelfstandig werken

**Slides 16 en 17, 10 minuten.** Begin pas als moment 4 goed ging. Anders doe je 2c samen op het bord, vervalt de vwo-instructie en maakt iedereen opdracht 3a tot en met 3c.

De slide geeft de route: havo maakt opdracht 3 en 4, vwo komt eerst drie minuten bij het bord voor slide 17 en maakt daarna opdracht 4 en 6. De eerste twee minuten werkt iedereen alleen. Wie klaar is, begint aan opdracht 7. Opdracht 3 en 6 zijn op papier, opdracht 4 op de computer.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | Drie programma's voorspellen | samen | samen |
| 2 | vastzetting | Vakjes en kaders tekenen | samen | samen |
| 3 | vastzetting | Vier programma's: wat verandert er wel en niet? | in de les | overslaan |
| 4 | vastzetting | Een `NameError` herstellen met `return` en een toekenning | in de les | in de les |
| 5a tot d | verdieping | Een functie die globale vakjes leest herschrijven met parameters | huiswerk | huiswerk |
| 5e tot g | verdieping | `UnboundLocalError` uitleggen en oplossen zonder `global` | overslaan | huiswerk |
| 6 | verdieping | Een stapel kaders tekenen; vooruitblik op recursie | overslaan | in de les, f en g thuis als het niet af is |
| 7 | vastzetting | Twee keer dezelfde naam in twee functies | huiswerk | huiswerk |

Huiswerk havo: opdracht 5a tot en met 5d en opdracht 7, ongeveer 25 minuten. Huiswerk vwo: opdracht 5 en 7, ongeveer 30 minuten.

Wie bij moment 3 of 4 fout had, begint met jou aan opdracht 3a. Loop na de vwo-instructie eerst langs wie twijfelde. Vraag bij opdracht 3 en 4 "Hoe controleer je dat?" en bij 6 "Wat is je volgende stap?". Veel gezien bij opdracht 4: wel `return totaal`, maar de waarde niet opvangen bij de aanroep, zodat de `NameError` blijft (daar gaat 4e over). Zet iemand `print` in de functie, wijs dan op de opdracht: de functie print niet zelf.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Wat print het programma op de slide? Leg uit. (doel 1, antwoord 7)
2. In `bereken()` staat `totaal = 3 + 4`. Na de aanroep `bereken()` geeft `print(totaal)` een `NameError`. Hoe los je dat op? (doel 2)
3. Hoe krijgt een functie haar gegevens, en hoe komt de uitkomst terug? (doel 3)
4. Wat snap je nog niet?

Na de les: vraag 1 goed … %, 100 … %. Vraag 2 `return` en opvangen … %, alleen `return` … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 1 goed, zet dan aan het begin van D1.13 dit programma met de twee kaders op het bord.

**Slide 19.** Vooruitblik: in elk vakje past één waarde. Wat als je dertig cijfers wilt bewaren?

## Differentiatie havo/vwo

- **Havo:** voorspellen wat een functie wel en niet verandert, met één niveau van aanroepen, en een `NameError` herstellen met `return` (opdracht 3 en 4).
- **Vwo:** slaat opdracht 3 over, krijgt drie minuten instructie over functies die functies aanroepen (slide 17) en maakt opdracht 6, met een functie die zichzelf aanroept als vooruitblik op recursie (D1.28). Thuis ook 5e tot en met 5g: de `UnboundLocalError` verklaren en oplossen zonder `global`.
- **Sneller klaar:** opdracht 7, twee functies met dezelfde naam voor een variabele.
- **Meer steun nodig:** teken bij opdracht 3 eerst voor elk programma de tabel van opdracht 2 (hoofdprogramma en kader), en schrijf daarna pas de uitvoer op.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Het tijdelijke geheugen van een aanroep | kader | De vakjes die een functie krijgt zolang ze bezig is | Het kader van `feest()` met `leeftijd` 16 | Het hoofdprogramma |
| Een vakje in een kader | lokale variabele | Een vakje dat alleen bestaat in het kader van de functie | `x` in `def verhoog(x):` | `score` in het hoofdprogramma |
| Een vakje van het hoofdprogramma | globale variabele | Een vakje dat bij het hoofdprogramma hoort | `score = 10` buiten een functie | `totaal` in `bereken()` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een naam is in het hele programma hetzelfde vakje | Voorspelt `Buiten: 16`; B bij moment 1 | Laat slide 3 tot en met 5 eerst voorspellen | Slide 8, klik 4: twee vakjes met dezelfde naam | [Becker e.a. (2019)](https://doi.org/10.1145/3287324.3293860), samenvatting; [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 44 |
| Een parameter is hetzelfde vakje als de variabele die je meegeeft | Voorspelt 11 bij programma 1c; `2 1` bij opdracht 2b | Slide 10, klik 4: "het vakje of de waarde?" | Slide 10, klik 4: de waarde gaat erin | [Becker e.a. (2019)](https://doi.org/10.1145/3287324.3293860), samenvatting; [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 45 en 53 |
| `return` is genoeg om de waarde buiten te hebben | Opdracht 4e en 7a: wel `return`, geen toekenning bij de aanroep | Noem bij slide 10 "eerst rechts, dan links van de `=`" | Slide 10, klik 7 en 8 | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 38; [Alzahrani en Vahid (2021)](https://peer.asee.org/36814.pdf), tabel 10, 'Return ignored' |
| Lokale vakjes blijven bestaan tot de volgende aanroep | A bij moment 2 | Zeg bij slide 8 dat het kader verdwijnt | Elke aanroep begint met een leeg kader | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 5 |
| Een functie kan niets van buiten zien | D bij moment 3 | Laat slide 12 eerst voorspellen | Slide 12: eerst het eigen kader, dan het hoofdprogramma, maar alleen kijken | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 48 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 4 en 5. Opdracht 1, 2, 3, 6 en 7 zijn op papier.
- De `NameError` is in elke versie van Python 3 gelijk. De `UnboundLocalError` van opdracht 5e luidt in Python 3.10 en ouder `local variable 'teller' referenced before assignment`.
- Slide 8, 10 en 17 zijn animaties met een tijdelijk kader per aanroep. Je kunt erin terugklikken of naar een slide springen: het beeld blijft hetzelfde. Slide 17 is alleen voor de vwo-groep; de klok van slide 16 is dan niet in beeld, dus houd de tijd zelf bij.
