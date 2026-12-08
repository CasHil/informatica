# Lesplan L3.2: Het eens worden zonder baas

| | |
| --- | --- |
| **Code** | L3.2 |
| **Domein** | L Netwerken (keuzethema), subdomein L3 Distributie |
| **Eindtermen** | L3 (vormen van samenwerking en verdeling van functies en gegevens beschrijven), D1 (programmacomponenten ontwikkelen) |
| **Niveau** | alleen vwo (verdieping van thema L); havo slaat deze les over |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L3.1 Client-server, peer-to-peer en de cloud |
| **Volgende les** | L4.1 Afluisteren, vervalsen en platleggen |
| **Voorkennis** | een zwakke schakel (één computer met alles) en kopieën op meer computers (L3.1, ook opdracht 4d), bevestiging en time-out als manier om uitval te merken (L1.3, alleen als zin), de eigenschappen integriteit en beschikbaarheid (E2.1); Python: functies met return (D1.10, D1.11), `//` en gehele deling (D1.4) |

**Aansluiting op L3.1 en op L1 en L2.** L3.1 liet zien dat één computer met alles een zwakke schakel is (slide 6 van L3.1) en dat kopieën alleen bestaan als iemand ze maakt en bijhoudt. Vwo-leerlingen kregen in opdracht 4d van L3.1 (huiswerk) al de vraag welke van twee verschillende kopieën klopt, met twee regels als antwoord ("de laatste wint", "iemand beslist"). Deze les geeft de derde regel: laat de meerderheid beslissen. L3.1 zegt "computer" en "peer"; hier is het woord **knoop** nieuw: een computer in de groep die samen één lijst bewaart (in de cloud een server, in peer-to-peer een peer). De eigenschappen integriteit en beschikbaarheid komen uit E2.1.

Uit L1 en L2 gebruik ik drie dingen, steeds in één zin:

- **L1.3 (bevestiging en time-out).** In het model antwoordt een knoop of hij is uitgevallen. In het echt merk je uitval doordat een bevestiging uitblijft en de time-out afloopt. Dat is alles wat ik ervan zeg; verloren berichten blijven weg uit het model.
- **L1.4 (vertraging).** Knoop 3 in de kaartverkoop is traag: zijn antwoord staat nog in een rij onderweg. Daardoor kunnen Sam en Noor tegelijk "gewonnen" hebben voordat knoop 3 iets zegt.
- **L2.2 (geheugen van de resolver).** Een onthouden antwoord is een kopie die kan verouderen. Dat is hetzelfde probleem als bij opdracht 6 (een lezer die een verouderde kopie ziet), en ik noem het daar.

Vooruit: de meerderheid werkt alleen als knopen eerlijk zijn (controle 3, antwoord C: "knopen mogen niet liegen"). Wat als een knoop dat wel doet? Dat is de laatste zin van de les en het begin van opdracht 4 van L4.1 (vwo): een peer die een kopie verandert. Havo-leerlingen slaan deze les over en komen van L3.1 rechtstreeks bij L4.1.

**Wat bewust weg is.** Hoe knopen elkaar berichten sturen, hoe een leider wordt gekozen en hoe de echte protocollen heten (Paxos, Raft): alleen de kern, de meerderheid. Verloren of vertraagde berichten laat ik in het model weg: een knoop antwoordt of hij is uitgevallen (hoe je dat merkt, is de time-out van L1.3). Blockchain komt niet voor.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** waarom een besluit pas telt bij een meerderheid van alle knopen, en waarom twee verschillende besluiten dan niet allebei kunnen slagen (begrijpen). Je laat het zien door dat in twee zinnen op te schrijven;
2. voor een groep van n knopen **uitrekenen** hoeveel ja's een meerderheid is en hoeveel knopen mogen uitvallen (toepassen). Je laat het zien door die twee getallen op te schrijven voor 7 knopen;
3. **voorspellen** of een groep met uitgevallen knopen nog kan besluiten, en zeggen wat er gebeurt als dat niet kan (toepassen). Je laat het zien door bij 6 knopen en 3 uitvallers "ja" of "nee" op te schrijven, met wat er dan gebeurt.

Waarom dit ertoe doet: elke cloud-database, elke betaalsite en elke dienst met meer dan één server moet het eens worden over wat waar is, zonder dat één computer de baas is. Wie het idee van de meerderheid snapt, snapt waarom zulke systemen een oneven aantal servers hebben en waarom ze soms liever stilvallen dan een fout maken.

De doelen komen op slide 6, na de kaartverkoop. Dat is een bewuste keuze: de leerlingen ontdekken eerst zelf dat "een ja is genoeg" een kaart twee keer verkoopt. Daarna geef ik het een naam (meerderheid, en het vakwoord consensus) en zeg ik wat ze ermee gaan doen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de zwakke schakel (controle 1) en een traceervraag over `//` | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Vertelt het verhaal, laat de kaartverkoop zien, stelt de puzzel | Voorspelt bij elke stap, puzzelt in tweetallen |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom, noemt consensus | Luistert |
| 0:13 | Uitleg stap 1 | 7, 8 | De meerderheid van n, controle 2 | Voorspelt de rij, antwoordt op controle 2 |
| 0:16 | Uitleg stap 2 en voordoen | 9, 10 | Denkt hardop bij twee groepen die een knoop delen, controle 3 | Zegt mee, antwoordt op controle 3 |
| 0:21 | Uitleg stap 3 | 11, 12 | Knopen laten uitvallen, controle 4 | Voorspelt, antwoordt op controle 4 |
| 0:25 | Begeleide inoefening | 13, 14, 15 | Ik doe `meerderheid`, wij doen `kan_besluiten`, jij draait `proef`; controle 5 | Typt mee, draait de simulatie, schrijft twee getallen |
| 0:32 | Zelfstandig werken | 16 | Loopt rond | Werkblad opdracht 2 tot en met 4 (verdieping: 5) |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 4 minuten, waarin de klas de vorm meezegt en controle 3 direct volgt.

Tijden bij elkaar: 3 (voorkennis) + 9 (ontdekken) + 1 (doelen) + 3 (stap 1) + 5 (stap 2 en voordoen) + 4 (stap 3) + 7 (begeleide inoefening) + 13 (zelfstandig) + 5 (afsluiting) = 50 minuten.

**Loopt de les uit?** Eerst kort ik de puzzel op slide 5 in tot één minuut (ik geef het antwoord 3 en laat het de klas nazeggen). Daarna vervalt opdracht 4 van het werkblad (huiswerk) en kort ik het zelfstandig werken in tot opdracht 2 en 3. Slide 12 (controle 4) en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Eén ophaalvraag uit L3.1: één server heeft de hele kaartenlijst en valt uit, en alles staat stil. Wat is die server? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (een zwakke schakel).
- Wie A kiest (een peer), verwart het met peer-to-peer: bij een peer doet iedereen mee, hier doet één computer alles.
- Wie B kiest (een client), denkt aan de bezoeker en niet aan de computer die alles heeft.
- Wie D kiest (een router), haalt het tussenstation erbij. Dat is een andere vraag.
- Bij minder dan 80% goed: ik laat in één minuut slide 6 van L3.1 zien (een computer met alles is een zwakke schakel).
- Tweede vraag, mondeling, uit D1.4 (traceren): "Welke waarde heeft `x` na `x = 9 // 2`? En na `x = 9 // 2 + 1`?" Vier en vijf. Ik wacht minstens drie seconden en kies de leerling met een naamstokje; een tweede leerling spoort de regel in eigen woorden na. Wie 4,5 zegt, rondt niet naar beneden af: ik herhaal dat `//` altijd naar beneden afkapt. Wie dit niet kan, is nog niet klaar om `meerderheid` te schrijven. Dat heb ik straks nodig bij slide 13.
- Na de klik: "Dus we zetten de lijst op vijf computers. Dan valt er niemand meer uit. Maar nu staan er vijf kopieën van de lijst. Wat als ze niet hetzelfde zeggen? Dat was ook opdracht 4d van vorige les: welke kopie klopt? Daar gaat het vandaag over." Wie 4d maakte, noemt een van de twee regels; de rest hoort ze nu.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een ja van één knoop is niet genoeg: de kaart wordt dubbel verkocht (zelf ontdekt) | De naam meerderheid, de formule |
| 1 | 7 | Een meerderheid is meer dan de helft van alle n knopen: n // 2 + 1 | Waarom het werkt |
| 2 | 9 | Twee meerderheden delen altijd een knoop, en die zegt maar één keer ja | Uitval |
| 3 | 11 | Een groep met uitgevallen knopen besluit alleen als er nog een meerderheid van alle knopen werkt; anders besluit hij niets | Een leider kiezen, verloren berichten |

**Ontdekken (slide 3 tot en met 5, 9 minuten).**

1. **Verhaal (slide 3, 1 minuut).** "Er is nog één kaart voor het concert. Vijf computers, we noemen ze knopen, bewaren elk een kopie van de lijst, zodat er geen zwakke schakel is. Sam en Noor willen allebei de kaart."
2. **Kaartverkoop (slide 4, 5 minuten).** Zes klikken. Bij klik 1 en 2 stel ik de vraag: "Wat gebeurt er nu?" Voor klik 3 vraag ik: "Als één ja genoeg is, wie heeft de kaart?" De klas voorspelt met een handopsteking. Klik 3 laat het zien: beide. Bij klik 4 en 5 voorspellen ze weer: "En bij twee ja's? En bij drie?" Klik 6: knoop 3 antwoordt Sam (zijn antwoord stond nog in de rij, zoals in L1.4). Ik zeg dit pas na klik 3: "Dubbel verkocht. Dat kan niet: de lijst klopt niet meer."
3. **Puzzel (slide 5, 3 minuten).** In tweetallen op papier: vijf cirkels, Sam en Noor. "Vind het kleinste aantal ja's waarbij Sam en Noor nooit allebei genoeg hebben. Elke knoop zegt maar één keer ja." Verwacht: 3. Een tweetal dat sneller is, probeert het met 4 en 6 knopen: 3 en 4.

**Verbinding:** op slide 14 koppel ik elke regel van `kan_besluiten` aan een klik van de animatie op slide 11 (van code naar beeld), en op slide 2 koppel ik de kopieën aan opdracht 4d van L3.1 (vorige les).

**Demo's.** Waarop de klas let en wie verklaart:

- Slide 4 (de kaartverkoop): de klas let op het aantal ja's van Sam en van Noor. Een leerling verklaart waarom de kaart bij twee ja's dubbel wordt verkocht.
- Slide 9 (twee groepen): de klas let op de knoop die in beide groepen zit. Een leerling verklaart waarom een van de twee groepen er een ja mist.
- Slide 11 (de uitval): de klas let op het aantal werkende knopen tegenover het aantal dat nodig is. Een leerling verklaart waarom de groep bij twee werkende knopen niets besluit.

Ik zeg tot slide 6 niets over meerderheid. Vragen die helpen: "Wat is het kleinste aantal dat altijd past?", "Waarom 2 niet?"

## Voordoen (hardop denken)

**Slide 9, 4 minuten (vier klikken), daarna controle 3 op slide 10.** Ik denk hardop; de klas zegt de vorm mee ("Samen zijn dat…"). Voor klik 1 vraag ik: "Waar passen twee groepen van 2 in een rij van 5?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Drempel 2. Sam heeft ja's van knoop 1 en 2." |
| 2 | "Noor heeft ja's van knoop 4 en 5. Dat past naast elkaar: 2 en 2 is 4, en er zijn 5. Beiden hebben genoeg, dus dubbel verkocht." |
| 3 | "Nu drempel 3. Sam heeft drie knopen nodig, Noor ook. Samen zes. Er zijn maar vijf. Ik zet ze zo ver mogelijk uit elkaar, en het past niet." |
| 4 | "Kijk: knoop 3 zit in allebei de groepen. Die knoop zegt maar één keer ja, tegen de eerste die vraagt. Dus een van de twee mist een ja. Twee groepen van meer dan de helft passen niet naast elkaar." |

Na klik 4: "Dat is het hele idee. Is een groep groter dan de helft, dan raakt hij elke andere zo'n groep. Daarom zegt een meerderheid: niemand anders heeft er ook een."

**Slide 13 en 14, in de begeleide inoefening.** Ik loop de code regel voor regel na en noem de waarden hardop (n is 5, levend is 3). Haken leerlingen af, dan ga ik terug naar de rij van slide 7 en laat ik de klas het getal 3 daar aanwijzen voordat ik de regel opnieuw lees. Daar denk ik hardop bij de code: "Meer dan de helft van n. De helft van 5 is 2,5; hele knopen, dus `5 // 2` is 2. Meer dan de helft is 3: dus plus 1. Bij 4 is de helft 2, en 2 is precies de helft, niet meer dan de helft. Dus 3: `4 // 2 + 1`. Klopt." En: "Hoeveel knopen werken er nog? n min uitgevallen. Moeten die minstens een meerderheid zijn van álle n knopen, niet van de knopen die nog werken."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Eén server met de hele lijst valt uit. Wat is hij? | C (een zwakke schakel) | voorkennis | Slide 6 van L3.1 in één minuut |
| 2 | 8 | 9 knopen: hoeveel ja's is een meerderheid? | B (5) | 2 | Slide 7 nog eens: de rij voorspellen met 7 en 8 erbij |
| 3 | 10 | Waarom kunnen Sam en Noor niet allebei winnen? | D (hun meerderheden delen een knoop die één keer ja zegt) | 1 | Slide 9 nog eens: klik 3 en 4 |
| 4 | 12 | 6 knopen: hoeveel mogen er uitvallen? | A (2) | 2 en 3 | Terug naar slide 11: tel de knopen na elke klik |
| 5 | 15 | Wat staat er bij "dubbel verkocht" voor drempel 2, en voor drempel 3? | ongeveer 63% en 0% | 1 | Slide 4, klik 4 en 5: dubbel bij 2, niet bij 3 |

**Begeleide inoefening (slide 13 tot en met 15, 7 minuten), werkblad opdracht 1.**

- Slide 13, ik doe (2 minuten): ik schrijf `meerderheid` in knopen.py. De leerlingen typen mee.
- Slide 14, wij doen (3 minuten): `kan_besluiten`. De klas zegt de drie regels voor; ik schrijf. Eén valkuil benoem ik zelf: `levend` vergelijk je met `meerderheid(n)` en niet met `meerderheid(levend)`.
- Slide 15, jij doet (2 minuten): iedereen draait `proef(5, 2)` en `proef(5, 3)` en schrijft de getallen bij "dubbel verkocht" op het wisbordje (controle 5).

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A: verwart zwakke schakel met peer. Antwoord B: denkt aan de bezoeker. Antwoord D: haalt het tussenstation erbij.
- Moment 2, antwoord A (4): de helft afgerond (9 // 2 = 4) zonder plus 1. Terug naar "meer dan de helft".
- Moment 2, antwoord C (6): neemt tweederde, niet meer dan de helft.
- Moment 2, antwoord D (9): "iedereen moet ja zeggen". Dat is veilig, maar dan valt de groep stil bij één uitvaller (slide 11).
- Moment 3, antwoord A: een van de twee is sneller. Dat is waar, maar dat zegt niet waarom het werkt.
- Moment 3, antwoord B: er is maar één kaart. Waar, maar bij drempel 2 verkoop je hem toch dubbel.
- Moment 3, antwoord C: knopen mogen niet liegen. Een knoop liegt hier niet: hij zegt ja tegen de eerste en nee tegen de tweede.
- Moment 4, antwoord B (3): de helft van 6. Maar 3 is niet meer dan de helft.
- Moment 4, antwoord C (4): de meerderheid zelf. Vraag: "Hoeveel werken er dan nog?"
- Moment 4, antwoord D (1): rekent met 5 knopen of ziet de even n niet.
- Moment 5, getal 0% bij drempel 2: draait `proef(5, 3)` twee keer. Of de simulatie is niet gestart: kijk naar de import.
- Foutmelding `TypeError: '>=' not supported between instances of 'int' and 'NoneType'` bij het draaien: `meerderheid` geeft nog `None` terug (geen `return` met een waarde). De melding is zo in alle versies vanaf Python 3.8.

## Zelfstandig werken

**Slide 16, 13 minuten.** Begin pas als moment 4 en 5 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 2 klassikaal en kort het zelfstandig werken in tot 8 minuten. Elke leerling heeft knopen.py al open; opstarten kost geen tijd meer.

De instructie telt mee in de dertien minuten en staat ook op de slide:

- Wat: basis opdracht 2, 3 en 4; verdieping opdracht 2, 3 en 5a en 5b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: dertien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Tabel met meerderheid en maximale uitval voor n van 3 tot en met 9 (een lus) | in de les | in de les | 3 |
| 3 | vastzetting (3c en 3d: verdieping) | `proef` voor drempel 1 tot en met 5 en voor uitval 0 tot en met 3 | in de les | in de les | 5 |
| 4 | verdieping | Op papier: 3 of 4 knopen, en een netwerk dat in tweeën breekt | in de les | huiswerk | 3 |
| 5 | verdieping | `pat_kans`: twee knopen willen tegelijk leider zijn | huiswerk (extra) | in de les (5a en 5b) | 5 (verdieping), 8 (thuis) |
| 6 | synthese | Lees- en schrijfgroepen: waarom R + W > n | extra | huiswerk | 10 (thuis) |

Telt per route: basis 3 + 5 + 3 = 11 minuten plus 2 voor typen en vastlopen; verdieping 3 + 5 + 5 = 13 minuten. Realistisch: opdracht 3 kost de meeste tijd, want elk getal komt uit een run van enkele seconden en leerlingen willen die lezen.

Wie bij moment 4 of 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2 en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3a vraag ik "Hoe controleer je dat?", bij opdracht 4 en 5 "Wat is je volgende stap?".

**Huiswerk:** basis wat niet af is, plus eventueel opdracht 5 (ongeveer 8 minuten); verdieping opdracht 4, 5c en 6 (ongeveer 20 minuten). Opdracht 6 is voor wie klaar is extra.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten, slide 18 sluit af (1 minuut).** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom telt een besluit pas bij een meerderheid van alle knopen, en niet bij de helft? (doel 1)
2. Zeven knopen: hoeveel ja's is een meerderheid en hoeveel knopen mogen uitvallen? (doel 2, antwoord: 4 en 3)
3. Zes knopen, drie vallen uit. Kan de groep nog besluiten? Wat gebeurt er? (doel 3, antwoord: nee, 3 is minder dan 4; er wordt niets besloten, de kaart blijft vrij)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed (de gedeelde knoop) … %, "eerlijker" of vergelijkbaar … %, anders … %. Vraag 2: 4 en 3 … %, anders … %. Vraag 3: nee, niets besloten … %, anders … %. Is minder dan 80% goed bij vraag 1, dan begin ik de volgende les met de animatie van slide 9 en vraag ik: "Welke knoop zit in beide groepen?" Antwoorden als "een meerderheid is eerlijker" of "dan zijn de meeste knopen blij" laten zien dat de leerling de kern mist (twee meerderheden delen een knoop). Die leerling begint met opdracht 4.

**Slide 18, 1 minuut.** Eén zin: een groep zonder baas is veilig als elk besluit een meerderheid van alle knopen nodig heeft, en dat kost soms beschikbaarheid. Dan de brug naar L4.1: "Dit werkt als alle knopen eerlijk zijn. Wat als één knoop liegt of een kopie verandert? Dat is opdracht 4 van de volgende les, voor vwo." Havo-leerlingen hebben deze les niet gehad en beginnen L4.1 vanuit L3.1.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over. Het thema loopt zonder deze les door naar L4.1.
- **Vwo, basis:** de ontdekking, de meerderheid als formule in Python, de simulatie van dubbel verkopen en uitval (opdracht 2 tot en met 4).
- **Vwo, verdieping:** de patstelling met meer kandidaten (opdracht 5) en de lees- en schrijfgroepen (opdracht 6). Dat zijn de eerste stappen naar hoe echte systemen een leider kiezen en gegevens lezen zonder verouderde kopie.
- **Sneller klaar (beide):** opdracht 6.
- **Meer steun nodig:** slide 4 nog eens, klik voor klik, met de vraag "wie heeft de kaart?" bij elke drempel; en opdracht 2 met de eerste twee regels al ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Knoop | knoop | Een computer in de groep die samen één lijst bewaart | Een van de vijf computers in de kaartverkoop | Een client die alleen een vraag stelt |
| Meerderheid | meerderheid | Meer dan de helft van alle n knopen: n // 2 + 1 | 3 van 5, en 3 van 4 | 2 van 4 |
| Consensus | consensus | Het eens worden over één waarde zonder dat een knoop de baas is | De groep besluit dat Sam de kaart heeft | Een baas die voor iedereen beslist |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een ja van één knoop is genoeg | Bij slide 4, klik 3: "Sam heeft het toch gevraagd" | Eerst laten voorspellen wie de kaart heeft (slide 4) | Slide 4, klik 3: dubbel verkocht | Hypothese |
| De helft is een meerderheid | Moment 2, antwoord A; puzzel met 2 bij 5 of 3 bij 6 | Bij n = 4 stilstaan op slide 7: 2 is precies de helft | Slide 9, klik 2: twee helften passen naast elkaar | Hypothese |
| De meerderheid telt alleen de knopen die nog werken | `meerderheid(levend)` in `kan_besluiten` | De valkuil zelf benoemen op slide 14 | Opdracht 4b: een netwerk dat in tweeën breekt, beide kanten denken dat ze een meerderheid hebben | Hypothese |
| Meer knopen is altijd beter | Antwoord bij opdracht 2b | Opdracht 2 laten maken met de tabel van 3 tot 9 | De tabel: 4 knopen verdragen één uitvaller, net als 3 | Hypothese |
| Een knoop die uitvalt, verandert de uitslag | Vraag bij slide 11 | Voor elke klik voorspellen (slide 11) | Slide 11: alleen het aantal ja's telt, de meerderheid blijft die van n | Hypothese |
| Als niemand wint, is er iets stuk | Reactie bij slide 4, klik 6 | Vooraf zeggen dat geen besluit ook een uitkomst is | "Liever geen besluit dan een fout besluit." Er komt een nieuwe poging (verdieping, opdracht 5) | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- L3.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- In `materiaal/`: [consensus.py](materiaal/consensus.py) (dient doel 1 en 3: de simulaties `proef` en `pat_kans`, niet aanpassen) en [knopen.py](materiaal/knopen.py) (dient doel 2 en 3: het beginbestand met `meerderheid` en `kan_besluiten`). Zet beide in dezelfde map voor elke leerling. Python 3.11 of nieuwer; Thonny is een voorbeeld. Foutmelding die kan voorkomen: `TypeError: '>=' not supported between instances of 'int' and 'NoneType'`, zo in alle versies vanaf 3.8.
- Papier voor de puzzel op slide 5 (vijf cirkels per tweetal; dient doel 1), wisbordjes en stiften (controle van begrip bij alle drie de doelen), briefjes voor het exit-ticket.
- De simulaties gebruiken vaste zaden (`zaad=1`): twee leerlingen met dezelfde opdracht krijgen dezelfde getallen. De getallen in het antwoordenblad komen daaruit. `proef(n, drempel, uitval)`: elke werkende knoop zegt ja tegen de eerste vrager (een muntworp tussen Sam en Noor); 10000 runs. `pat_kans(n, kandidaten, uitval)`: elke kandidaat stemt op zichzelf, elke andere werkende knoop op een willekeurige kandidaat.
- Achtergrond voor de docent: het idee van de meerderheid ("quorum") zit in echte consensusprotocollen zoals Paxos (Lamport) en Raft (Ongaro en Ousterhout). Raft laat knopen een willekeurige tijd wachten voor ze zich kandidaat stellen, om patstellingen te vermijden: dat is opdracht 5c. Het model hier is een sterke vereenvoudiging (geen verloren of vertraagde berichten, geen knoop die tijdelijk wegvalt en terugkomt). Tip: bekijk vooraf welke namen en voorbeelden jouw schoolboek gebruikt.
- Slide 4, 9 en 11 zijn click-driven (`<Kaartverkoop>`, `<Overlap>`, `<Uitval>`): klik in het venster dat de klas ziet; terug en springen werkt.
