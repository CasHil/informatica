# Lesplan J1.2: Functioneel, functies zonder bijwerkingen

| | |
| --- | --- |
| **Code** | J1.2 |
| **Domein** | J Programmeerparadigma's, subdomein J1 Alternatief paradigma |
| **Eindtermen** | J1 (van het functionele paradigma de kenmerken beschrijven en er programma's in ontwikkelen: zuivere functies zonder bijwerkingen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | J1.1 Meer dan één manier van denken |
| **Volgende les** | J1.3 Functies als waarde: map, filter, reduce |
| **Voorkennis** | functies met parameters en `return`, een parameter krijgt de waarde (D1.11, D1.12); lijsten, `append` (D1.13); `for` over een lijst (D1.14); `random.randint` (D1.9; `random()` zonder argumenten wordt op slide 10 en 11 in één zin uitgelegd); toestand, imperatief en declaratief, het woord paradigma (J1.1) |

**Aanname.** J1.1 introduceert paradigma, imperatief, declaratief en toestand zoals in het lesplan van J1.1 staat. Ik gebruik die woorden. Dat een functie een meegegeven lijst kan veranderen (twee namen voor één lijst, D1.13 opdracht 5) kennen alleen vwo-leerlingen uit het werkblad; voor havo is het hier nieuw en de les begint ermee. J1.3 gaat uit van zuivere functies en van de woorden "zuiver" en "bijwerking" uit deze les.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** wat een bijwerking is (begrijpen). Je laat het zien door de drie soorten te noemen: een meegegeven lijst veranderen, een globale variabele veranderen, iets tonen of opslaan;
2. van een functie **bepalen** of hij zuiver is: zelfde invoer, zelfde uitkomst, geen bijwerking (toepassen). Je laat het zien door Z of N te schrijven en bij N de reden;
3. een functie die een lijst verandert **herschrijven** tot een zuivere functie die een nieuwe lijst teruggeeft (toepassen). Je laat het zien door de functie op te schrijven.

Waarom dit ertoe doet: een zuivere functie is een kleine rekenmachine. Je kunt hem testen zonder de rest van het programma, en je hoeft nooit bang te zijn dat hij ergens iets stuk maakt. Het functionele paradigma bouwt programma's alleen uit zulke functies.

De doelen komen op slide 7, na de ontdekking. De leerlingen ervaren eerst zelf dat een functie meer kan doen dan een waarde teruggeven. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een getal en een functie, mondelinge vraag uit B3.1 | Schrijft een letter, houdt het bordje omhoog, antwoordt |
| 0:03 | Ontdekken | 3, 4, 5, 6 | Twee programma's voorspellen, dan de animatie met naamkaartjes | Voorspelt twee uitvoeren, ziet de verrassing |
| 0:12 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en controle 1 | 8, 9 | Bijwerking en drie soorten | Schrijft, steekt op |
| 0:17 | Uitleg stap 2 en controle 2 | 10, 11 | Zuivere functie, vijf functies beoordelen | Schrijft Z of N vijf keer |
| 0:23 | Uitleg stap 3 en voordoen | 12 | Denkt hardop bij het maken van een nieuwe lijst | Zegt mee wat er in het geheugen staat |
| 0:28 | Controle 3 | 13 | Wisbordvraag over `sorted` | Schrijft, steekt op |
| 0:30 | Functioneel | 14 | Noemt het paradigma | Luistert |
| 0:32 | Begeleide inoefening, controle 4 | 15 | Herschrijven samen, dan alleen | Schrijft de functie op papier |
| 0:36 | Zelfstandig werken | 16 | Loopt rond | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 5 minuten, waarin de klas hardop zegt wat er in het geheugen staat.

Optelling: 3 + 9 + 1 + 4 + 6 + 5 + 2 + 2 + 4 + 9 + 4 + 1 = 50 minuten.

Loopt de les uit: sla slide 14 over (de naam "functioneel" komt ook in de vooruitblik en in J1.3 terug) en kort het zelfstandig werken in; opdracht 3 wordt dan huiswerk. Slide 13 mag in noodgeval ook vervallen. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.12: een functie `verhoog` die een getal met 1 ophoogt en teruggeeft, aangeroepen als `verhoog(a)` zonder de uitkomst op te slaan. Wat print `print(a)`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (5). De functie krijgt de waarde 5, rekent in een eigen vakje en gooit de uitkomst weg.
- Wie B (6) kiest, denkt dat de functie het vakje `a` verandert. Dat is precies de misvatting die vandaag telt, maar bij lijsten blijkt het soms wel zo te zijn: de brug naar de ontdekking.
- Wie C (`None`) kiest, haalt `print` en `return` door elkaar.

Als de briefjes van J1.1 (vraag 1) laten zien dat veel leerlingen "paradigma" voor een programmeertaal houden, begin dan met één zin: "Een paradigma is een manier van denken, geen taal. Python kan er meer dan één."

Tweede ophaalvraag, mondeling, uit B3.1: "Een garagedeur heeft één knop. Wat zijn de twee toestanden en wat is de invoer?" Open en dicht, en drukken op de knop. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie de knop als toestand noemt, verwart toestand en invoer; dat verschil heb ik straks nodig bij "zelfde invoer, zelfde uitkomst".

Brugzin: "Een getal in een functie kan niets veranderen buiten de functie. Geldt dat voor alles wat je meegeeft?"

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5, 6 | Een functie kan een lijst veranderen die je meegeeft (zelf ontdekt) | Nog geen naam; geen `copy()` |
| 1 | 8 | Bijwerking: alles wat een functie doet buiten zijn `return`, met drie soorten | Geen formele definitie van zuiverheid |
| 2 | 10 | Zuivere functie: zelfde invoer, zelfde uitkomst, geen bijwerking | Geen uitleg waarom het "functioneel" heet |
| 3 | 12 | Een nieuwe lijst teruggeven in plaats van de oude te veranderen | Geen `map` en `filter` (J1.3), geen recursie (J1.4) |
| 4 | 14 | Functioneel: een programma van alleen zuivere functies | Geen programmeertalen als Haskell |

**Verbinding:** op slide 12 zeg ik hardop dat `+` een nieuwe rij maakt, tegenover de gedeelde rij van slide 4 (van code naar geheugenbeeld en terug), en op slide 14 koppel ik "functioneel" aan het imperatief van J1.1.

**Ontdekken (slide 3 tot en met 6, 9 minuten).**

1. Slide 3 (3 minuten). Functie `verdubbel` die in de lijst die hij krijgt elk getal verdubbelt en de lijst teruggeeft. Aanroep met `punten = [3, 5]`. Iedereen schrijft twee lijsten op: wat print `nieuw` en wat print `punten`? Dan klik: `[6, 10]` en `[6, 10]`. De helft van de klas denkt `[3, 5]` voor `punten`; laat de verrassing even staan.
2. Slide 4 (3 minuten). De animatie met naamkaartjes laat zien waarom: `punten` en `lijst` wijzen naar dezelfde rij vakjes. Dit is het idee van D1.13 opdracht 5, hier hardop voor de hele klas. Ik zeg: "Bij een getal krijgt de functie de waarde. Bij een lijst krijgt hij de lijst zelf." De klas let op de kaartjes: aan welke rij hangen `punten` en `lijst`? Na de laatste klik verklaart een leerling waarom ook `punten` is veranderd.
3. Slide 5 (2 minuten). Een tweede `verdubbel`, nu met een nieuwe lijst `resultaat` en `append`. Voorspel weer twee uitvoeren: `[6, 10]` en `[3, 5]`. De klas let op het aantal rijen in het geheugen. Een leerling verklaart waarom `punten` nu niet verandert.
4. Slide 6 (1 minuut). Een leerling zegt in eigen woorden het verschil tussen de twee functies. Pas daarna het woord bijwerking.

## Voordoen (hardop denken)

**Slide 12, 5 minuten.** De functie `met_extra` geeft een nieuwe lijst terug in plaats van de oude te veranderen. Eén klik per denkstap.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "`a` is de lijst `[1, 2]`. Eén naamkaartje, één rij vakjes." |
| 2 | "Ik roep `met_extra` aan. In de functie krijgt `lijst` een kaartje aan dezelfde rij, en `getal` is 3. Pas op: nu zijn er twee namen aan één rij." |
| 3 | "`lijst + [getal]` maakt een nieuwe rij. Kijk: een nieuwe rij met 1, 2, 3. De oude rij blijft zoals hij was. `nieuwe` hangt aan de nieuwe rij." |
| 4 | "`return nieuwe`: de functie is klaar, de gele kaartjes verdwijnen. `b` hangt aan de nieuwe rij. De oude rij hangt nog aan `a`." |
| 5 | "`print(a)`: `[1, 2]`. Niets veranderd." |
| 6 | "`print(b)`: `[1, 2, 3]`. De uitkomst is nieuw." |

Ik loop de code regel voor regel na en noem de kaartjes en rijen hardop. Haken leerlingen af (ze kunnen niet zeggen aan welke rij `a` nog hangt), dan zet ik de klik terug en vraag ik een leerling aan te wijzen welke rij bij `a` hoort.

Na klik 6: "Ik heb de regel verteld: een zuivere functie maakt nieuwe waarden en verandert er geen." Dat is de kern van het functionele paradigma, op slide 14 met een naam.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje; een tweede leerling herhaalt een goed antwoord in eigen woorden. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Welke functie heeft een bijwerking? | C (`l.append(1)`) | 1 | Slide 4 nog een keer: wat gebeurt er met de rij van de aanroeper? |
| 2 | 11 | Zuiver of niet, vijf functies | Z N N Z N | 2 | Per functie hardop: zelfde invoer, zelfde uitkomst? Verandert er iets buiten? |
| 3 | 13 | Wat print `print(cijfers)` na `sorted(cijfers)`? | D (`[3, 1, 2]`) | 2 en 3 | Slide 12: `sorted` maakt een nieuwe lijst, zoals `+` |
| 4 | 15 | Schrijf `voeg_toe` zuiver | `return lijst + [naam]` | 3 | Slide 12 met `voeg_toe` in plaats van `met_extra` samen doen |

Wat de foute antwoorden betekenen:

- Moment 1, B (`l + [1]`): de leerling denkt dat `+` de lijst verandert. Laat op slide 12 zien dat er een nieuwe rij komt. Antwoord A of D: de leerling kiest een functie die gewoon rekent; vraag: "Wat verandert er buiten de functie?"
- Moment 2: `print(x)` als Z aanmerken komt vaak voor, want er verandert niets in het geheugen. Het scherm is iets buiten de functie: dat is een bijwerking. `random()` als Z aanmerken: de functie verandert niets, maar dezelfde aanroep geeft een andere uitkomst, dus niet zuiver.
- Moment 3, A (`[1, 2, 3]`): de leerling denkt dat `sorted` de lijst zelf sorteert. Antwoord B (`None`): verwarring met `sort()`, dat `None` teruggeeft. C: onduidelijk, vraag om de spoortabel.
- Moment 4: `lijst.append(naam)` met `return lijst`: de functie verandert de oude lijst nog steeds. Laat de aanroeper `print(a)` doen.

**Begeleide inoefening.** Ik doe: `met_extra` (slide 12). Wij doen: `voeg_toe`, de leerlingen zeggen de regel, ik schrijf hem op. Jij doet: moment 4 op papier, dan werkblad opdracht 1.

## Zelfstandig werken

**Slide 16, 9 minuten.** Begin pas als moment 3 en 4 goed gingen. Gingen ze niet goed, doe dan eerst moment 4 klassikaal met een tweede voorbeeld (`verwijder_laatste`) en kort het zelfstandig werken in.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 1 en 2; vwo opdracht 2 en 3a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 5.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Naamkaartjes tekenen en uitvoer voorspellen | in de les | skip | 4 |
| 2 | vastzetting | Zuiver of niet, zes functies, op papier | in de les | in de les | 5 |
| 3 | synthese | Functies zuiver maken in Python (computer opstarten telt 2 min) | huiswerk | 3a in de les, 3b huiswerk | 12 havo, 4 plus 5 vwo |
| 4 | verdieping | `sort` tegenover `sorted`; een functie die telt en toont splitsen | skip | huiswerk | 10 |
| 5 | synthese | Drie zuivere functies samenstellen (extra) | extra | extra | 10 |

Huiswerk: havo ongeveer 15 minuten (opdracht 3), vwo ongeveer 15 minuten (3b en 4). Wie bij moment 3 of 4 fout had, werkt de eerste minuten met mij aan opdracht 2 en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Waar zie je dat?", bij opdracht 3 "Hoe controleer je dat de oude lijst ongemoeid blijft?".

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Op een briefje, naam erop, inleveren bij de deur:

1. Wat is een bijwerking? Noem drie soorten. (doel 1)
2. `def f(l): l.append(1)`: is die functie zuiver? Schrijf een zuivere versie. (doel 2 en 3; antwoord: nee; `def f(l): return l + [1]`)
3. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: alle drie de soorten goed … %, twee … %, minder … %. Vraag 2: nee en een goede zuivere versie … %, nee zonder goede versie … %, ja … %. Is minder dan 80% goed bij vraag 2, dan begin ik de volgende les met één extra functie om zuiver te maken op het bord. Slide 18 is de vooruitblik: als functies zuiver zijn, kun je ze als waarde doorgeven, en dat is J1.3.

## Differentiatie havo/vwo

- **Havo:** het idee van naamkaartjes en een bijwerking herkennen en wegwerken met een nieuwe lijst (opdracht 1 en 2, vastzetting; opdracht 3, synthese).
- **Vwo:** daarnaast de subtiliteit dat `append` op een lijst die de functie zelf maakt geen bijwerking is, en `sort` tegenover `sorted` (opdracht 4, verdieping). Ook het idee dat je bijwerkingen niet kunt wegdenken (een programma moet iets tonen) en ze daarom naar de rand van het programma verplaatst.
- **Sneller klaar (beide):** opdracht 5 (synthese), drie zuivere functies samenstellen.
- **Meer steun nodig:** bij opdracht 3 de vorm van slide 12 overnemen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Bijwerking | bijwerking | Alles wat een functie doet buiten zijn `return` | `lijst.append(5)` op een meegegeven lijst | `return x + 1` |
| Zuivere functie | zuivere functie | Zelfde invoer geeft dezelfde uitkomst, zonder bijwerking | `sorted(lijst)` | `random()` |
| Functioneel | functioneel | Een programma van alleen zuivere functies | `som(kwadrateer(lijst))` | Een lus die `totaal` steeds verandert |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een functie kan niets buiten zichzelf veranderen | De verrassing op slide 3 | Eerst voorspellen op slide 3, dan pas de animatie | Slide 4: twee namen, één rij | Hypothese |
| `+` verandert de lijst, net als `append` | Moment 1, antwoord B | Slide 12 laat de nieuwe rij zien | Slide 12 nog eens, klik 3 | Hypothese |
| `print` is geen bijwerking | Moment 2, regel 3 | Slide 8: "het scherm staat buiten de functie" | Het scherm staat buiten de functie: vraag "Wat verandert er buiten?" | Hypothese |
| Zuiver is hetzelfde als goed of slim | Een leerling zegt "bijwerkingen zijn slecht" | Slide 8: bijwerkingen zijn niet slecht, je moet weten waar ze zitten | Programma's moeten iets doen; je houdt ze aan de rand en de rest zuiver | Hypothese |
| Een functie die zelf een lijst maakt en `append` doet, heeft een bijwerking | Vwo, opdracht 3c | Slide 5: de nieuwe lijst is van de functie zelf | De lijst is van de functie zelf; niemand buiten merkt het | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- J1.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) en [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny) voor opdracht 3.
- Slide 4 en 12 gebruiken de naamkaartjes van `DeelLijst`; ze dienen doel 1 en 3 (zien dat een lijst gedeeld wordt en dat `+` een nieuwe rij maakt).
- Op slide 8 komt `global` alleen als naam voor (D1.12 raadde het af); leerlingen schrijven het niet.
- Slide 4 en 12 zijn click-driven (`DeelLijst`, in de map `components/`): bedien ze in het venster dat de klas ziet. Er worden in deze les geen foutmeldingen getoond.
