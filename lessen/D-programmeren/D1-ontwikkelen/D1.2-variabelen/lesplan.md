# Lesplan D1.2: Variabelen: een naam voor een waarde

| | |
| --- | --- |
| **Code** | D1.2 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een programmeertaal) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.1 Je eerste programma: opdrachten in volgorde |
| **Volgende les** | D1.3 Invoer en datatypes |
| **Voorkennis** | een programma loopt van boven naar beneden, `print` met tekst tussen aanhalingstekens en met een komma tussen stukken tekst, commentaar met `#`, een foutmelding lezen (regelnummer, laatste regel) en de startroutine in de editor (alles D1.1) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. van een programma van hoogstens zes regels met toekenningen per regel **bijhouden** welke waarde elke variabele heeft, en de uitvoer voorspellen (toepassen). Je laat het zien door na elke regel de waarden in een tabel te zetten en de uitvoer op te schrijven;
2. **uitleggen** wat het teken `=` doet (begrijpen): eerst de waarde rechts bepalen, dan die waarde bewaren in de variabele links, waarbij de oude waarde verdwijnt. Je laat het zien door dat in één zin op te schrijven;
3. voor een variabele een naam **kiezen** die in Python mag en die zegt wat erin zit (toepassen). Je laat het zien door bij een lijst namen te zeggen welke mag en een goede naam te verzinnen.

Waarom dit ertoe doet: zonder variabelen kan een programma niets onthouden. Geen score, geen naam, geen saldo. Elk programma dat we hierna maken, gebruikt ze. En wie nu het verkeerde beeld opbouwt ("b zit vast aan a", "= betekent is gelijk aan"), loopt daar bij lussen en functies weer tegenaan.

De doelen komen op slide 7, na de drie voorspelrondes. Dat is een bewuste keuze: de leerlingen lopen eerst zelf tegen de verrassing aan dat `b` niet meeverandert met `a`. Daarna geef ik het een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium. Elk doel wordt na de uitleg gecontroleerd op hetzelfde niveau: doel 1 bij moment 1, 2 en 4, doel 3 bij moment 3 en doel 2 in het exit-ticket (vraag 2); alle drie komen ook terug in het exit-ticket. Moment 1 en 2 bereiden doel 2 voor.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over `print` uit D1.1, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5, 6 | Drie voorspelrondes zonder uitleg, telt de stemmen | Schrijft elke voorspelling op (opdracht 1), overtuigt de buur, zegt de regel in eigen woorden |
| 0:11 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en voordoen | 8 | Speelt de computer met één vakje | Zegt per klik: geheugen of scherm? |
| 0:15 | Uitleg stap 2 en voordoen | 9 | Zelfde met twee vakjes: eerst rechts, dan links | Voorspelt wat er in `b` komt |
| 0:18 | Controle van begrip | 10 | Wisbordvraag | Schrijft, steekt op |
| 0:20 | Uitleg stap 3 en voordoen | 11 | `punten = punten + 1`, leest `=` als "wordt" | Stemt: fout of niet? Leest hardop mee |
| 0:23 | Controle van begrip | 12 | Wisbordvraag | Schrijft, steekt op |
| 0:25 | Uitleg stap 4 en controle | 13, 14 | Regels en afspraak voor namen, wisbordvraag | Kiest, verzint een naam |
| 0:29 | Begeleide inoefening | 15 | Vult regel 1 en 2 van de tabel in op het bord, laat dan los | Werkblad opdracht 2, uitvoer op het wisbordje |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:43 | Nabespreken: wisselpuzzel | 17 | Bedient de puzzel, de klas zegt de regels | Zegt regels voor, verklaart waarom de 3 verdwijnt |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

De tijden tellen op tot 50 minuten: 3 + 8 + 1 + 3 + 3 + 2 + 3 + 2 + 4 + 5 + 9 + 3 + 4.

Het langste stuk uitleg achter elkaar is het voordoen op slide 8 en 9 samen: 6 minuten, waarin de klas bij elke klik voorspelt.

Loopt de les uit: kort het zelfstandig werken in en laat de wisselpuzzel (slide 17) vallen. Vwo heeft hem dan al in opdracht 5b gehad. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.1: wat zet `print("Hoi", "Sam")` met daaronder `# print("Doei")` op het scherm? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (`Hoi Sam`).
- Wie B kiest (`HoiSam`), vergeet dat de komma een spatie geeft.
- Wie C kiest (met `Doei`), vergeet dat de computer een regel met een hekje overslaat.
- Wie D kiest, zet de aanhalingstekens op het scherm.
- Vervolgvraag, mondeling: "Wat moet ik veranderen als het programma Noor moet groeten?" De tekst in de code. Dat heb ik straks nodig als contrast: tot nu toe staat elke waarde vast in de code.
- Tweede vraag, mondeling, uit S.1 (een eerdere unit): "Wat was een toestand in de puzzel met de wolf, de geit en de kool?" De situatie op één moment, precies opgeschreven, bijvoorbeeld `WK | BG`. Ik wacht minstens drie seconden en kies een leerling met een naamstokje; een tweede leerling zegt het antwoord in eigen woorden. Zegt iemand "de oplossing" of "een stap", dan heeft hij toestand nog niet losgemaakt van beweging: ik vraag "En als niemand beweegt: wat staat waar?"
- De opener is al een traceervraag over code (wat zet dit programma op het scherm?). Wie fout traceert, is nog niet klaar om variabelen te leren; dan loop ik de vier antwoorden langs.

Als het exit-ticket van D1.1 veel fouten liet zien bij het hekje of de spatie, loop ik de vier antwoorden één voor één langs.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot en met 6 | Een naam staat voor een waarde; een nieuwe waarde vervangt de oude; `b = a` geeft `b` de waarde, niet `a` zelf (zelf ontdekt) | Nog geen vakjes, nog geen vaktermen |
| 1 | 8 | Een variabele is een vakje met een naam waar één waarde in past; `naam = waarde` stopt de waarde erin | Geen datatypes: getal en tekst zijn allebei gewoon "een waarde" (D1.3) |
| 2 | 9 | De computer leest een toekenning van rechts naar links: eerst de waarde rechts bepalen, dan links bewaren. `b = a` kopieert dus | Geen lijsten of objecten, waar kopiëren anders werkt (D1.13) |
| 3 | 11 | `=` betekent "wordt": dezelfde naam mag links en rechts staan (`punten = punten + 1`) | Geen ander rekenwerk dan plus 1, geen `+=` (D1.4) |
| 4 | 13 | Je kiest de naam zelf: de regels van Python en onze afspraak (kleine letters, `_`, de naam zegt wat erin zit) | Geen lijst van woorden die Python zelf gebruikt |

**Verbinding:** op slide 8 zeg ik dat de tabel met de waarde per regel (ook opdracht 2) dezelfde toestand is die ze in S.1 voor de puzzel opschreven (`WK | BG`): toen wat waar stond, nu wat in welk vakje zit (van een eerdere les naar deze).

Invoer met `input()` blijft bewust weg (D1.3). Elke waarde staat vandaag in de code.

**Ontdekken (slide 3 tot en met 6, 8 minuten).** Drie voorspelrondes, werkblad opdracht 1. De leerlingen hebben nog nooit een variabele gezien. Ik leg niets uit. Gokken mag, niets opschrijven mag niet. De vaste volgorde per ronde: eerst de voorspelling op het werkblad, dan de letter op het wisbordje, dan klik ik het antwoord open.

1. Slide 3, 2 minuten: `leeftijd = 15` en `print(leeftijd)`. Goed: 15. Ik vraag alleen: "Er staan geen aanhalingstekens om leeftijd. Wat doet Python dan blijkbaar?"
2. Slide 4, 2 minuten: `score` krijgt eerst 10, dan 25. Goed: 25. Ik vraag: "Waar is de 10 gebleven?"
3. Slide 5, 3 minuten: `a = 5`, `b = a`, `a = 7`, `print(b)`. Ik tel de bordjes en schrijf de stand op het bord. Ik zeg niet wat goed is. Eén minuut in tweetallen: "Overtuig je buur." Daarna opnieuw stemmen, dan pas de klik. Goed: 5. De meeste klassen kiezen eerst 7. Dat is precies de fout die ik wil zien voordat ik iets uitleg.
4. Vraag na de klik: "`b` is 5 gebleven, terwijl `a` 7 werd. Wat heeft `b` dus gekregen op regel 2?" Een leerling zegt het in eigen woorden. Dan slide 6: "b kreeg de waarde van a, niet a zelf." Nu pas valt het woord variabele. Bij ronde 3 zeg ik vooraf waar de klas op let: wat `b` is nadat `a` verandert. Na de klik verklaart een leerling het verschil met de stemming.

## Voordoen (hardop denken)

Ik speel drie keer de computer met `<CodeSpoor>`: links de code, rechts het geheugen met vakjes en daaronder het scherm. Eén klik per regel. Ik loop de code regel voor regel na en noem de waarden hardop. Haken leerlingen af (ze voorspellen bij een klik iets anders), dan loop ik hetzelfde programma nog eens na met een leerling die de vakjes op het bord tekent. Ik zeg bij elke toekenning dezelfde twee zinnen, zodat de leerlingen het patroon horen:

1. "Eerst rechts: welke waarde staat daar?"
2. "Dan links: in welk vakje gaat die waarde?"

**Slide 8, 3 minuten.** Voor elke klik vraag ik: "Wat verandert er: het geheugen of het scherm?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Er staat score = 10. Ik maak een vakje in mijn geheugen, plak de naam score erop en stop er 10 in. Op het scherm gebeurt niets." |
| 2 | "print(score). Geen aanhalingstekens, dus score is geen tekst maar een naam. Ik zoek het vakje met die naam, kijk wat erin zit en zet dat op het scherm. De 10 blijft ook gewoon in het vakje." |
| 3 | "Weer score =. Het vakje bestaat al, ik maak geen tweede. Ik stop er 25 in. De 10 is weg, voorgoed." |
| 4 | "Dezelfde regel als regel 2, andere uitvoer. Het hangt af van wat er op dat moment in het vakje zit." |

Daarna de woorden: variabele, waarde, toekennen. En: een getal schrijf je zonder aanhalingstekens, tekst met.

**Slide 9, 3 minuten.** Het programma uit voorspelronde 3. Voor klik 2 vraag ik: "Wat komt er in het vakje b: de letter a of een getal?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "a = 5. Vakje a, daar gaat 5 in." |
| 2 | "b = a. Ik begin altijd rechts van de =. Daar staat a. Ik kijk in vakje a: daar zit 5. Dan pas ga ik naar links: ik maak vakje b en stop die 5 erin. Er loopt geen draadje tussen de vakjes. b heeft zijn eigen 5." |
| 3 | "a = 7. Rechts staat 7. Links staat a. In vakje a gaat 7, de 5 is daar weg. Vakje b? Daar staat niets over in deze regel. Dat blijft dus zoals het was." |
| 4 | "Ik kijk in a: 7. Ik kijk in b: 5. Op het scherm komt 7 5." |

**Slide 11, 3 minuten.** Voor klik 2: "Bij wiskunde is punten = punten + 1 onzin: een getal is nooit gelijk aan zichzelf plus 1. Is dit dan een fout?" Stemmen met de hand.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "punten = 10. Vakje punten, daar gaat 10 in." |
| 2 | "Ik lees het teken = als wordt: punten wordt punten plus 1. Dezelfde volgorde als altijd. Eerst rechts: ik kijk in het vakje punten, daar zit 10. 10 plus 1 is 11. Dan pas links: 11 gaat in het vakje punten. De 10 is weg." |
| 3 | "print laat zien wat er nu in het vakje zit: 11." |

Vanaf nu zeggen we in de klas hardop "wordt" als we een `=` zien.

**Slide 13, 2 minuten.** "Beide programma's doen voor de computer precies hetzelfde. Welke lees jij liever over een maand terug?" Dan de regels van Python (letters, cijfers, het lage streepje; geen spaties; het eerste teken is geen cijfer; hoofdletters tellen, dus `Score` en `score` zijn twee vakjes) en onze afspraak (kleine letters, woorden aan elkaar met `_`, de naam zegt wat erin zit).

## Begeleide inoefening en controle van begrip

Vier controlemomenten na de uitleg, bovenop de drie voorspelrondes en de ophaalvraag. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | `eerste = "Sam"`, `tweede = eerste`, `eerste = "Noor"`, `print(eerste, tweede)` | A (`Noor Sam`) | 1 en 2 | Twee vakjes op het bord, een leerling vult ze regel voor regel in |
| 2 | 12 | `beurt = 1`, twee keer `beurt = beurt + 1`, `print(beurt)` | C (3) | 1 en 2 | Regel 2 hardop lezen met "wordt", vakje tekenen |
| 3 | 14 | Welke naam mag niet: `speler1`, `aantal_punten`, `1e_speler`, `Score`? | C (`1e_speler`) | 3 | De regels van slide 13 nog eens langs elk antwoord leggen |
| 4 | 15 | Uitvoer van het programma met `munten`, `levens` en `bonus` | `0 3 5` | 1 | Opdracht 3a klassikaal op het bord |

De voorspelrondes op slide 3, 4 en 5 tellen niet als controle: daar mag de klas het fout hebben.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (`Noor Noor`): de leerling denkt nog dat `tweede` vastzit aan `eerste`. Terug naar slide 9, klik 2 en 3.
- Moment 1, antwoord C (`Sam Sam`): de leerling denkt dat de eerste waarde blijft. Terug naar slide 8, klik 3.
- Moment 1, antwoord D (`Sam Noor`): de volgorde in `print` omgedraaid, of gegokt.
- Moment 2, antwoord D (foutmelding): de leerling leest `=` als "is gelijk aan".
- Moment 2, antwoord B (2): de leerling pakt bij regel 3 de oude waarde 1, of denkt dat dezelfde regel twee keer niets nieuws doet.
- Moment 2, antwoord A (1): de eerste waarde blijft.
- Moment 3, antwoord D (`Score`): mag wel, maar het is een ander vakje dan `score` en past niet bij onze afspraak.
- Moment 3, antwoord A of B: de leerling denkt dat cijfers of het lage streepje nergens mogen.
- Moment 4, `0 3 0`: `bonus` verandert mee met `munten`. `5 3 5`: regel 5 overgeslagen. `0 3 4`: bij regel 4 de oude waarde van `munten` gepakt.

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 2.** Een tabel met per regel de waarde van elke variabele.

- Ik doe: regel 1 en 2 vul ik op het bord in, hardop. "munten wordt 4. levens bestaat nog niet, daar zet ik een streepje."
- Wij doen: regel 3 en 4 in tweetallen. Ik stel de tweetallen samen: een leerling die bij de ophaalvraag twijfelde, zit naast iemand die het goed had. De een zegt hardop wat er gebeurt, de ander schrijft; ze wisselen bij regel 4. Ik vraag een tweetal naar regel 4: "Wat staat er rechts? Wat zit daar op dit moment in?"
- Jij doet: regel 5 en 6 alleen. Dan op het wisbordje wat er op het scherm komt (moment 4).

## Zelfstandig werken

**Slide 16, 9 minuten.** Begin pas als moment 4 goed ging. Anders doe ik eerst opdracht 3a klassikaal op het bord en kort ik de tijd voor zelfstandig werken in; de wisselpuzzel (slide 17) vervalt dan.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 3 en 4a; vwo opdracht 3b, 3c, 4c, 5a en 5b. Vond je moment 4 lastig, begin dan met 3a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat niet af is, en wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 3a | vastzetting | Vakjes bijhouden met tekst als waarde | in de les | overslaan |
| 3b | vastzetting | Vakjes bijhouden met kopiëren en overschrijven | in de les | in de les |
| 3c | vastzetting | `print("stad")` tegenover `print(stad)` | in de les | in de les |
| 4a | vastzetting | Welke namen mogen? | in de les | huiswerk |
| 4b | verdieping | Betere namen kiezen | huiswerk | huiswerk |
| 4c | verdieping | Een foutmelding lezen: tikfout in een naam | extra | in de les |
| 5 | verdieping | Redeneren: `5 = aantal`, de wisselpuzzel | extra (5b) | in de les (5a, 5b), 5c extra |
| 6 | synthese | Een eigen programma op de computer | huiswerk | huiswerk |

Tellen wat er in negen minuten past. Havo: 3a (2 minuten), 3b (3 minuten), 3c (1 minuut), 4a (2 minuten). Vwo: 3b (3 minuten), 3c (1 minuut), 4c (1 minuut), 5a (1 minuut), 5b (3 minuten). Dat is krap. Wat niet af is, gaat mee als huiswerk; vwo kijkt 5b na bij de wisselpuzzel op slide 17.

Opdracht 3, 4 en 5 zijn op papier. Dat is een keuze: eerst leren lezen wat een programma met variabelen doet, dan pas zelf typen. Wie tijd over heeft, typt een programma uit opdracht 3 over en controleert zijn tabel (startroutine uit D1.1), of begint aan opdracht 6. Opdracht 6 is voor iedereen huiswerk en heeft een computer met Python nodig. Het huiswerk is voor havo ongeveer 20 minuten (4b en 6) en voor vwo ongeveer 25 minuten (4a, 4b en 6).

Ik loop eerst langs de leerlingen die bij moment 1 of 4 fout zaten. Ik laat ze vakjes tekenen en hardop "wordt" zeggen. Wie onder de balk zat, werkt de eerste minuten met mij aan opdracht 3a en gaat daarna zelfstandig verder. Over de aanpak vraag ik: "Hoe controleer je dat?" of "Wat is je volgende stap?" Ik geef opmerkingen, geen cijfer.

**Nabespreken: de wisselpuzzel (slide 17, 3 minuten).** Vwo heeft de puzzel in opdracht 5b gehad, havo ziet hem nu voor het eerst. Ik bedien de slide, de klas zegt de regels.

- "a moet 8 worden en b moet 3. Ik mag alleen regels gebruiken van de vorm naam = naam. Wat is de eerste regel?" De klas zegt bijna altijd `a = b`.
- Voordat ik klik: "Wat zit er daarna in a? En waar is de 3 dan?" Klikken: de 3 staat in geen enkel vakje meer.
- "Stap terug. Hoe redden we de 3 voordat we hem overschrijven?" Een vwo-leerling zegt het: eerst in een derde vakje bewaren. `hulp = a`, `a = b`, `b = hulp`.
- Slotzin: "In een vakje past één waarde. Wie iets nieuws in een vakje stopt, is het oude kwijt."

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. `x = 2`, `y = x`, `x = 9`, `print(x, y)`: wat komt er op het scherm? (doel 1, bijhouden, antwoord: `9 2`)
2. Wat doet `teller = teller + 1`? Leg uit in één zin. (doel 2, uitleggen, antwoord: de computer telt 1 op bij de waarde van `teller` en bewaart de uitkomst weer in `teller`)
3. Verzin een goede naam voor het aantal doelpunten. (doel 3, kiezen, bijvoorbeeld `doelpunten` of `aantal_doelpunten`)

Na de les noteer ik per antwoord het percentage. Vraag 1: `9 2` … %, `9 9` … %, `2 2` … %, anders … %. Vraag 2: goed … %, anders … %. Vraag 3: goed … %, anders … %. Wie `9 9` schrijft, denkt nog dat `y` aan `x` vastzit. Heeft minder dan 80% vraag 1 goed, dan teken ik bij de ophaalvraag aan het begin van D1.3 de twee vakjes op het bord en loop ik de regels na.

**Slide 19, 1 minuut.** Vooruitblik: vandaag stond elke waarde in de code. Volgende les mag de gebruiker iets intypen, en zien we dat tekst en getallen verschillende soorten waarden zijn.

## Differentiatie havo/vwo

- **Havo:** vakjes bijhouden met de tabel als steun (3a, 3b: vastzetting), het verschil tussen een naam en tekst (3c: vastzetting) en de regels voor namen (4a: vastzetting). De wisselpuzzel zien ze klassikaal op slide 17.
- **Vwo:** slaat de eenvoudigste tabel over, leest een foutmelding bij een tikfout in een naam (4c: verdieping) en redeneert in opdracht 5 (verdieping): waarom `5 = aantal` niet kan (links moet een vakje staan), en de wisselpuzzel, die ze zelf oplossen voordat hij klassikaal langskomt. Opdracht 5c (drie waarden doordraaien) is voor wie nog tijd heeft.
- **Sneller klaar (beide):** opdracht 6 op de computer (synthese).
- **Meer steun nodig:** bij elke regel vakjes tekenen in plaats van de tabel invullen, en opdracht 3a samen met de docent.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Variabele | variabele | Een vakje met een naam waar één waarde in past | `score` in `score = 10` | De tekst `"score"` tussen aanhalingstekens |
| Waarde | waarde | Wat er op dit moment in het vakje zit | `10` of `"Sam"` | De naam van het vakje |
| Toekennen | toekennen | Eerst de waarde rechts bepalen, dan die bewaren in het vakje links | `punten = punten + 1` | `print(punten)`, dat alleen laat zien wat erin zit |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `b = a` koppelt `b` aan `a`: verandert `a`, dan verandert `b` mee | Antwoord 7 in voorspelronde 3, B bij moment 1, `9 9` op het exit-ticket | Voorspelronde 3 (slide 5) vóór de uitleg, zodat de fout zichtbaar wordt | Slide 9, klik 2 en 3: "Er loopt geen draadje tussen de vakjes." | Du Boulay (1986), "Some difficulties of learning to program" |
| `=` betekent "is gelijk aan" | Vindt `punten = punten + 1` onmogelijk; D bij moment 2; schrijft `5 = aantal` | Vanaf slide 11 elke `=` hardop als "wordt" lezen | Opdracht 5a: `5 = aantal` kan niet | Du Boulay (1986), "Some difficulties of learning to program" |
| De computer leest een toekenning van links naar rechts | Kan niet zeggen welke waarde er bij `b = a` wordt bewaard | Bij elke toekenning dezelfde twee zinnen zeggen (slide 8 en 9) | De twee vaste zinnen: eerst rechts, dan links | Hypothese |
| Een variabele onthoudt ook zijn oude waarden | D bij voorspelronde 2 (`10 25`); verwacht dat wisselen in twee regels lukt | Op slide 8 hardop zeggen: "De 10 is weg, voorgoed" | Slide 8, klik 3; de wisselpuzzel op slide 17 | Hypothese |
| `print("score")` en `print(score)` doen hetzelfde | A bij voorspelronde 1; fout in opdracht 3c | Slide 8, klik 2: "Geen aanhalingstekens, dus een naam" | Met aanhalingstekens is het tekst, zonder is het een naam van een vakje | Hypothese |
| De computer begrijpt de naam (`leeftijd` moet wel een leeftijd zijn) | Verwacht een foutmelding bij `leeftijd = "Yara"` | Op slide 13 twee programma's naast elkaar laten zien | Slide 13: voor de computer zijn `x` en `leeftijd` gelijk. De naam is er voor mensen | Pea (1986), "Language-independent conceptual bugs in novice programming" (de computer zou de bedoeling snappen) |
| Hoofdletters maken niet uit | Krijgt `NameError` bij `Score` en `score` | Slide 13: hoofdletters tellen, `Score` en `score` zijn twee vakjes | Moment 3, antwoord D bespreken | Hypothese |

## Materiaal

- Unplugged-alternatief: [Steen-schaar-papier](https://www.informaticaunplugged.nl/de-werkvormen/steen-schaar-papier/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 10 minuten). Gebruik: standen bijhouden: wat verandert (variabele) en wat niet (constante), dient doel 1. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- D1.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3 zijn alleen nodig voor opdracht 6 (huiswerk, of in de les voor wie klaar is). Welke editor maakt niet uit; Thonny is een voorbeeld en heeft een venster "Variables" dat de vakjes laat zien.
- De foutmeldingen in het werkblad en de antwoorden zijn die van Python 3.11 en nieuwer (nagelopen met Python 3.9 tot en met 3.14 op 2026-12-06). De tekst verschilt per versie:
  - De `NameError` van opdracht 4c: de streepjes `^^^^^^^` onder de naam staan er pas vanaf 3.11, de hint `Did you mean: 'leeftijd'?` pas vanaf 3.10. Het regelnummer en `name 'leeftjd' is not defined` zijn in elke versie gelijk, en daar gaan de vragen over.
  - De melding bij `5 = aantal` (opdracht 5a) is vanaf 3.10 `cannot assign to literal here. Maybe you meant '==' instead of '='?`, daarvoor alleen `cannot assign to literal`.
  - Een editor zet bij `File` het volledige pad van het bestand.
- Slide 17 is interactief en hangt niet aan het kliknummer. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
