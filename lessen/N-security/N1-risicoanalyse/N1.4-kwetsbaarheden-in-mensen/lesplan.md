# Lesplan N1.4: Kwetsbaarheden in mensen

| | |
| --- | --- |
| **Code** | N1.4 |
| **Domein** | N Security (keuzethema), subdomein N1 Risicoanalyse |
| **Eindtermen** | N1 (risico's, bedreigingen en kwetsbaarheden analyseren, technisch en menselijk: hier de menselijke kant, met de kans), F4 (socio-technische maatregelen relateren aan menselijke factoren) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N1.3 Kwetsbaarheden in software |
| **Volgende les** | N1.5 Een risicoanalyse maken |
| **Voorkennis** | uit F4.1: de hefboom haast en stop, controleer, meld, en dat schaamte meldingen tegenhoudt; uit F4.2: het vierogenprincipe, minste rechten en dat de veilige weg de makkelijkste moet zijn; uit E2.1: vertrouwelijkheid; uit N1.1: kwetsbaarheid (een zwakke plek in het systeem, ook een mens, zie plek 1 en 9 van de fietsenstalling en de kantine-app) en aanvaller; uit N1.3: een programma dat zijn invoer vertrouwt en injectie (alleen in één zin als overgang); machtsverheffen met `**` en een functie met `return` (D1.4, D1.11) |

**Aansluiting op N1.1, N1.2 en N1.3.** N1.1 voerde aanvalsoppervlak, activum, aanvaller met motief, kwetsbaarheid en bedreiging in; N1.4 gebruikt "kwetsbaarheid" (ook bij een mens: een plek op het aanvalsoppervlak waar iets mis mee is) en "aanvaller". N1.2 gaf het belang als schade bij uitval (hoog, midden, laag) en de namen geheim, kloppend en bereikbaar; N1.4 noemt die eigenschappen alleen één keer, bij het voordoen (vertrouwelijkheid). N1.3 liet zien dat een programma zijn invoer als opdracht kan lezen (injectie) en eindigde met de vraag "wat als de zwakke plek een mens is?". Dat is deze les: een mens vertrouwt ook. N1.3 beloofde dat wie bij het exit-ticket injectie niet kon uitleggen hier een korte herhaling krijgt: die staat in de overgang van slide 2 (één zin). Deze les levert het deel kans (met mensen). N1.5 voegt daar het gevolg aan toe (in N1.2 heette dat schade of belang) en maakt er een risico van; N1.5 begint met dezelfde som als exit-ticket vraag 1 (20 mensen, 5%).

**Wat deze les is, en wat niet.** F4.1 leerde social engineering herkennen (hefbomen, stop, controleer, meld) en F4.2 leerde afspraken en gewoontes als verdediging. Deze les gaat een stap verder in drie richtingen: (1) de kans bij een groep (hoe groter de groep, hoe groter de kans dat iemand een misser maakt, dus waarom "iedereen moet opletten" geen maatregel is), (2) menselijke fouten zijn van drie soorten (misleiding, vergissing en omweg) met elk een eigen oorzaak, (3) de maatregel moet bij de oorzaak passen. F4.1 deed alleen misleiding; vergissing is hier nieuw; omweg is F4.2 (de veilige weg moet de makkelijkste zijn) met een eigen naam.

**Defensief en verzonnen.** Alle bedrijven, namen en berichten zijn verzonnen (een bakkerij met een kassa). De les is analyse en verdediging: leerlingen berekenen kansen, delen fouten in en kiezen maatregelen. Ze schrijven nergens zelf een bericht dat iemand moet misleiden en kijken niet hoe een aanvaller iemand overhaalt. Zegt een leerling "dan stuur ik zo'n bericht naar een klasgenoot", dan zeg ik: dat is niet de opdracht, en zo'n bericht kan iemand echt schade doen.

**Wat bewust weg is.** Het woord risico en de combinatie met het gevolg (N1.5). Binnenstaanders met kwade bedoelingen. Hoe een aanvaller mensen kiest of overhaalt. Psychologische theorieën. Statistieken over hoeveel inbraken door mensen komen (staan hier niet, want cijfers verschillen per bron).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de kans dat minstens één van n mensen een misser maakt **berekenen** met 1 − (1 − p)^n (toepassen). Je laat het zien door die kans uit te rekenen voor 20 mensen met 5% per persoon;
2. een menselijke fout **indelen** als misleiding, vergissing of omweg en de oorzaak noemen (begrijpen). Je laat het zien door bij drie gevallen de soort en de oorzaak op te schrijven;
3. bij elke soort een maatregel **kiezen** die bij de oorzaak past, en zeggen welke maatregel niet past (toepassen). Je laat het zien door bij een geval een maatregel te noemen die past, een die niet past, en te zeggen waarom "iedereen moet beter opletten" geen maatregel is.

Waarom dit ertoe doet: bij mensen is de kans op een misser nooit nul. Wie een systeem bouwt dat steunt op "iedereen let altijd op", bouwt op een kans die bij een grote groep bijna 100% is. Een risicoanalyse (N1.5) begint bij zo'n kans.

De doelen staan op slide 6, na de ontdekking. Dat is bewust: de klas ziet eerst zelf dat het grote bedrijf elke keer misgaat, voordat de som en de naam komen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Min | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- | --- |
| 0:00 | 3 | Voorkennis activeren | 2 | Ophaalvraag uit F4.1 (controle 1) | Schrijft een letter, steekt op |
| 0:03 | 2 | Ontdekken, deel 1 | 3 | Vraagt de kans bij 100 mensen met 5% per persoon | Schrijft een gok, steekt op |
| 0:05 | 4 | Ontdekken, deel 2 | 4 | `Campagne`: acht keer hetzelfde bericht naar een klein en een groot bedrijf | Zegt voor elke klik of het misgaat, duim omhoog of omlaag |
| 0:09 | 1 | De zin | 5 | Zegt "Eén misser is genoeg" | Zegt het in eigen woorden |
| 0:10 | 1 | Leerdoelen | 6 | Noemt de drie doelen en het waarom | Luistert |
| 0:11 | 3 | Uitleg stap 1 | 7 | `KansBalk`: de kans groeit met de groep | Voorspelt per klik |
| 0:14 | 2 | Uitleg stap 1, de som | 8 | Voorspelrij met de formule in Python | Voorspelt, rekent mee |
| 0:16 | 1 | Controle van begrip | 9 | Wisbordvraag (controle 2) | Schrijft, steekt op |
| 0:17 | 2 | Uitleg stap 1, de tegenwerping | 10 | Training verlaagt de kans niet tot nul | Voorspelt, noemt omstandigheden |
| 0:19 | 3 | Uitleg stap 2 | 11 | Drie soorten fouten, drie oorzaken | Zegt welk voorbeeld bij welke soort hoort |
| 0:22 | 1 | Controle van begrip | 12 | Wisbordvraag (controle 3) | Schrijft, steekt op |
| 0:23 | 5 | Voordoen, uitleg stap 3 | 13 | Denkt hardop bij Daan en de klantenlijst | Voorspelt de soort, zegt de vraag voor |
| 0:28 | 1 | Controle van begrip | 14 | Wisbordvraag (controle 4) | Schrijft, steekt op |
| 0:29 | 4 | Begeleide inoefening | 15 | Ik doe, wij doen, jij doet (controle 5) | Werkblad opdracht 2a tot en met 2c |
| 0:33 | 12 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | 4 | Afsluiting | 17 | Exit-ticket | Vult briefje in |
| 0:49 | 1 | Vooruitblik | 18 | Slotvraag: welk risico eerst? | Luistert |

Totale tijd: 3 + 2 + 4 + 1 + 1 + 3 + 2 + 1 + 2 + 3 + 1 + 5 + 1 + 4 + 12 + 4 + 1 = 50 minuten (de minuten staan in de sprekersnotities per slide).

Het langste stuk uitleg achter elkaar is 5 minuten: slide 7 en 8 samen (0:11 tot 0:16), waarin de klas bij elke klik voorspelt, en het voordoen op slide 13.

**Loopt de les uit:** slide 10 (training) wordt een mondelinge opmerking bij slide 7 ("en als iedereen veel beter oplet? Probeer 1 op 100 op de rekenmachine") en het zelfstandig werken wordt 9 minuten: havo doet opdracht 1a, 1b en 2c en 2d, vwo opdracht 1c en 3a. De rest gaat naar huiswerk (dan ongeveer 10 minuten meer). Het exit-ticket gaat nooit weg.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Een bericht geeft haast. Wat is stap 1? Iedereen schrijft een letter en steekt op mijn teken tegelijk op.

- Goed antwoord: B, stoppen en niets aanklikken (F4.1: stop, controleer, meld).
- Wie A kiest, geeft toe aan de druk; precies dat wil het bericht.
- Wie C kiest, verspreidt het zonder te controleren.
- Wie D kiest, stopt wel, maar meldt niet: de volgende ontvanger krijgt hetzelfde bericht.
- Overgang: "Jullie weten hoe je dit herkent. Maar wat gebeurt er als een heel bedrijf dit bericht krijgt?" Aansluiting op N1.3: "Vorige les las een programma zijn invoer als opdracht. Een mens kan dat ook doen." Waren er bij N1.3 briefjes met een fout bij vraag 2 (injectie)? Voeg dan één zin toe: "Injectie is gegevens die als opdracht worden gelezen." Meer niet: dat is geen nieuwe stof.
- Ophaalvraag uit een eerdere unit (D1.4), mondeling, direct na controle 1: "Wat geeft `2 ** 3` in Python?" Acht. De klas schrijft het op het wisbordje. Die `**` heb ik straks nodig op slide 8 (`0.95 ** 10`). Wie 6 antwoordt, verwart `**` met `*`: ik schrijf `2 * 3` en `2 ** 3` naast elkaar op het bord.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Bij een groot bedrijf gaat een bericht elke keer mis, ook als elke medewerker meestal goed oplet (zelf ontdekt) | Nog geen som, geen naam |
| 1 | 7, 8, 9, 10 | De kans op minstens één misser is 1 − (1 − p)^n; training verlaagt p maar niet tot nul | Waarom vermenigvuldigen mag (onafhankelijk); alleen in vwo opdracht 4c |
| 2 | 11, 12 | Drie soorten menselijke fouten met elk een eigen oorzaak: misleiding, vergissing, omweg | Binnenstaanders, psychologie |
| 3 | 13, 14 | De maatregel moet bij de oorzaak passen: de fout opvangen in het ontwerp, niet alleen vragen om opletten | Welke techniek precies (dat is N2); geen risico (N1.5) |

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3, 2 minuten: "Elke medewerker let 19 van de 20 keer goed op. Het nepbericht gaat naar 100 medewerkers. Hoe groot is de kans dat het bij minstens één lukt?" Iedereen schrijft een letter op het wisbordje; ik tel de verdeling op het bord. Bijna iedereen kiest 5% of 25%. Ik zeg niet wat goed is.
2. Slide 4, 4 minuten: `Campagne`. Links een bakkerij met 10 mensen, rechts een keten met 100. Elke klik is een nieuw nepbericht naar beide. Gele stippen klikten (kans 5% per persoon, met een vaste seed getrokken, dus altijd hetzelfde beeld). Ik vraag voor elke klik: "Gaat het deze keer mis, links? En rechts?" De klas steekt een duim omhoog of omlaag. Na acht klikken: links 3 van 8, rechts 8 van 8.
3. Slide 5, 1 minuut: "Eén misser is genoeg." Een leerling zegt het in eigen woorden. Ik vraag: "Welke persoon is hier dom?" (niemand: ze klikken maar 1 op 20 keer.)

**Wat de klas let op bij de demo's.** Bij `Campagne` (slide 4) voorspelt de klas per klik of het misgaat en let ze op het verschil tussen links en rechts. Na klik 8 verklaart een leerling waarom rechts elke keer misgaat. Bij `KansBalk` (slide 7) voorspelt de klas de gele balk voor elke klik, let ze op hoe snel hij groeit, en verklaart een leerling waarom 2 mensen niet precies 10% geven.

**Verbinding:** op slide 8 zet ik de balken van slide 7 naast de som in Python (twee weergaven van dezelfde kans: 40% op de balk is 0.4013 in de rij). Op slide 13 haal ik de 100 mensen van slide 4 terug om te laten zien waarom "let beter op" een vergissing niet oplost (van de som naar de maatregel).

Ik zeg tot slide 5 niet "kans" of "formule". Vragen die helpen: "Wat is het verschil tussen links en rechts?" (aantal mensen), "Wie moet er nu opletten?" (iedereen, elke keer).

## Voordoen (hardop denken)

**Slide 13, 5 minuten.** Eerst voorspellen bij klik 0: "Welke soort is dit?" Dan één klik per denkstap. Steeds hetzelfde drietal vragen: eerst de soort, dan de oorzaak, dan de maatregel. Letterlijk:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst: wat is geraakt? Een klantenlijst bij de verkeerde persoon. Dat is vertrouwelijkheid (E2.1)." |
| 2 | "Welke soort? Is er iemand die Daan misleidde? Nee. Deed hij het met opzet om tijd te winnen? Nee. Hij wilde het goed doen. Dus vergissing." |
| 3 | "Waarom ging het mis? Het is vrijdag 16:55: haast. En het mailprogramma vult een adres aan dat bijna lijkt op het goede. Dat is een oorzaak in het systeem, niet in Daan." |
| 4 | "Welke maatregel past bij een vergissing? Eén die de fout opvangt. Een waarschuwing bij een extern adres. De mail een paar minuten vasthouden, zodat je hem terug kunt halen. Een tweede paar ogen bij bijlagen met klantgegevens: dat is het vierogenprincipe uit F4.2." |
| 5 | "Welke past niet? 'Let beter op.' Terug naar de 100 mensen: ook als Daan maar één keer op de duizend mails een fout maakt, blijft er bij genoeg mails een fout. De maatregel moet de fout opvangen, niet verbieden." |

Vanaf klik 3 laat ik de klas de vraag voor de volgende klik zeggen. Ik zeg erbij dat bedrijf en namen verzonnen zijn.

**Slide 8, 2 minuten (de som).** Eerst voorspellen: "Wat komt er uit?" De kans dat niemand klikt is 0,95 keer zichzelf, zoveel keer als er mensen zijn. Daarom is "minstens één klikt" één min dat. Ik doe rij 1 voor: "0.95 ** 10 is 0,5987. Dus één min dat is 0,4013: 40%. Dezelfde 40% als op de balk." Bij de code loop ik elke rij regel voor regel na en zeg ik de waarden hardop. Haakt een leerling af, dan doe ik rij 1 nog eens met 2 mensen (0.95 ** 2 is 0,9025, dus 1 min dat is 0,0975) en zet ik de balk van slide 7 ernaast.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Na elke vraag wacht ik minstens drie seconden. Bij een mondelinge vraag kies ik de leerling met een naamstokje en laat ik een goed antwoord door een tweede leerling in eigen woorden herhalen. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom, een andere uitleg en een extra opgave; pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Een bericht geeft haast. Wat is stap 1? | B (stoppen en niets aanklikken) | voorkennis | De drie woorden stop, controleer, meld uit F4.1 hardop herhalen |
| 2 | 9 | 10 mensen, elk 10% kans: minstens één? | C (65%) | 1 | De som op het bord, rij voor rij, met 0,9 in plaats van 0,95 |
| 3 | 12 | Sam geeft zijn wachtwoord aan Yara om sneller de kassa te openen: welke soort? | A (omweg) | 2 | Slide 11 klik 2: de drie oorzaken hardop lezen |
| 4 | 14 | De mail gaat naar de verkeerde: welke maatregel? | D (waarschuwing bij een extern adres) | 3 | Terug naar slide 13 klik 5, en de som van slide 10 erbij |
| 5 | 15 | Wachtwoord op een geeltje: welke maatregel? | C (inloggen sneller maken) | 3 | Opdracht 2b samen doen, met de vraag "Waarom doet Sam dit?" |

Wat de foute antwoorden betekenen:

- Moment 2, A: de leerling denkt dat de kans niet groeit met de groep. B: de leerling geeft het antwoord op de omgekeerde vraag (niemand maakt een misser, 35%). D: de leerling ziet dat het groot is maar rekent niet.
- Moment 3, B: de leerling zoekt een aanvaller; er is niemand die Sam misleidt. C: de leerling denkt dat Sam het per ongeluk deed; hij deed het met opzet, om tijd te winnen.
- Moment 4, A: de leerling vertrouwt op opletten; de som van slide 8 en 10 weerlegt dat. B: de leerling verbiedt wat nodig is; mensen zoeken dan een omweg. C: de leerling zoekt een schuldige; mensen melden dan geen fouten meer (F4.1).
- Moment 5, A of B: de leerling vertrouwt op een regel of opletten. D: de leerling ruimt het symptoom op; morgen hangt het er weer.

**Begeleide inoefening (slide 15, 4 minuten), werkblad opdracht 2.**

- Ik doe (1 minuut): geval 2a, het telefoontje van "de leverancier". Ik zeg: "Soort: misleiding. Oorzaak: haast en autoriteit. Maatregel: terugbellen via het nummer uit het contract, en een wijziging van een rekeningnummer pas na akkoord van een tweede persoon."
- Wij doen (1 minuut): geval 2b (Sam en het wachtwoord, net bij controle 3 behandeld, nu met oorzaak en maatregel). De klas zegt soort, oorzaak en maatregel.
- Jij doet (2 minuten, controle 5): de slide, een variant van 2b waarin alleen de maatregel gekozen wordt. Iedereen kiest op het wisbordje. Goed: C.

## Zelfstandig werken

**Slide 16, 12 minuten.** Begin pas als controle 4 en 5 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 2b klassikaal en kort het zelfstandig werken in tot 9 minuten (zie boven). Geen computer in de les; een rekenmachine mag.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 1 en 2c tot en met 2e; vwo opdracht 1c, 3a, 3b, 4a en 4b. Vond je opdracht 2 lastig, begin dan met 2a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 3c.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1a en 1b | vastzetting | Kansen berekenen met de formule en de rekenmachine | in de les | overslaan | 4 |
| 1c | verdieping | 600 mensen, 1% per persoon: kans en wat dat zegt | in de les | in de les | 2 |
| 2c tot en met 2e | vastzetting | Drie gevallen: soort, oorzaak, maatregel die past en die niet past | in de les | huiswerk | 5 |
| 3a | verdieping | Een dag in de bakkerij: drie kwetsbaarheden, soort en oorzaak | huiswerk | in de les | 3 |
| 3b | verdieping | Bij elke kwetsbaarheid een maatregel die past | niet | in de les | 2 |
| 4a en 4b | verdieping | Vanaf hoeveel mensen 50% en 90%? | niet | in de les | 4 |
| 4c | synthese | Twee redenen waarom het model niet klopt | niet | huiswerk | 3 |
| 5 | synthese | Python: functie `kans_minstens_een` en een tabel | huiswerk | huiswerk | 15 |
| 3c | verdieping | Waarom Sam niets zegt, en wat een bedrijf kan doen | extra | extra | |

Wie bij controle 4 of 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2b, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Wat is je volgende stap?", bij 3 en 4 "Hoe controleer je dat?".

Opstarten (werkblad pakken, rekenmachine): 1 minuut. Havo: 1 + 4 (1a en 1b) + 2 (1c) + 5 (2c tot 2e) = 12. Vwo: 1 + 2 (1c) + 5 (3a en 3b) + 4 (4a en 4b) = 12. Vwo 4a en 4b gaat sneller als de leerling begint bij de balken van slide 7 (14 en 45 liggen daartussen) en dan rekent.

**Huiswerk.** Havo: opdracht 3a (3 minuten) en opdracht 5 (ongeveer 15 minuten, computer), samen ongeveer 18 minuten. Vwo: opdracht 2c tot 2e (5 minuten), 4c (3 minuten) en opdracht 5 (ongeveer 15 minuten), samen ongeveer 23 minuten. Wie opdracht 5 niet af krijgt, doet a en b.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Kans dat minstens één van 20 mensen klikt, elk 5%? (doel 1; 64%)
2. Een medewerker mailt een bestand naar zijn privémail om thuis te werken. Soort en maatregel? (doel 2 en 3; omweg, veilig thuis werken makkelijker maken)
3. Waarom helpt "let beter op" niet tegen vergissingen? (doel 3; elke persoon houdt een kans op een fout, bij veel mensen of mails is er altijd minstens één misser, dus het systeem moet de fout opvangen)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per vraag het percentage: vraag 1 goed … %, fout … % (5%, 100% of 36%); vraag 2 goed … %, fout … % (misleiding of vergissing); vraag 3 goed … %, fout … %. Is minder dan 80% goed bij vraag 1, dan open ik de volgende les met één kansvoorbeeld op het bord: dezelfde som, met een andere groep. Is minder dan 80% goed bij vraag 2 of 3, dan vraag ik aan het begin van de volgende les eerst een wisbordvraag over de drie soorten.

**Slide 18** is de vooruitblik: deze les ging over één deel van een risico, de kans. In N1.5 komt daar het gevolg bij (de schade, zoals het belang in N1.2) en leer je risico's rangschikken om te kiezen wat je eerst aanpakt.

## Differentiatie havo/vwo

- **Havo:** de formule gebruiken met een rekenmachine (opdracht 1), de drie soorten indelen en een maatregel kiezen (opdracht 2), kwetsbaarheden in een verhaal aanwijzen (opdracht 3a). Geen redenering over het model.
- **Vwo:** daarnaast zoeken vanaf welke groepsgrootte de kans 50% of 90% is (opdracht 4a en 4b, in de les), en benoemen waarom het model niet klopt (opdracht 4c, huiswerk: gelijke kans en onafhankelijkheid zijn aannames, en ze kunnen de echte kans zowel groter als kleiner maken). Daarmee oefenen ze een model kritisch te lezen, wat in N1.5 terugkomt: een score is daar een onderbouwde schatting, geen meting.
- **Sneller klaar (beide):** opdracht 3c (waarom Sam niets zegt) of een begin met opdracht 5.
- **Meer steun nodig:** opdracht 2a en 2b nog een keer, met de vraag "Wist de persoon dat het niet mocht? Wie zette hem onder druk?" Daarmee vind je misleiding, omweg of vergissing.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| De kans bij een groep | kans op minstens één misser | De kans dat in een groep van n mensen minstens één persoon een misser maakt | 40% bij 10 mensen met 5% per persoon | De 5% van één persoon |
| Vergissing | vergissing | Je wilt het goed doen en het gaat per ongeluk mis | Noor typt 5000 in plaats van 500 | Sam die zijn wachtwoord met opzet deelt |
| Omweg | omweg | Je weet de regel en kiest een makkelijkere weg, omdat de veilige weg te lastig is | Een klantenlijst op een usb-stick omdat inloggen op afstand niet werkt | Een telefoontje dat je onder druk zet |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een goede medewerker maakt geen fouten | Slide 3, antwoord 5% of 25% | Eerst laten voorspellen (slide 3), dan pas de som | Slide 4: acht keer dezelfde 5%, en het grote bedrijf gaat elke keer mis | Hypothese |
| De kans bij 10 mensen is 10 keer de kans bij één | Moment 2, antwoord 100% of "50%" | Bij elke klik van de balk eerst een gok laten opschrijven (slide 7) | De balken: bij twee mensen is het 9,8% in plaats van 10% (de kans telt maar één keer) | Hypothese |
| Fouten van mensen zijn domheid | "Dat zou mij niet gebeuren" | Op slide 5 vragen "Welke persoon is hier dom?" en zeggen dat niemand het is | De drie soorten: geen enkele is domheid; de kans is een eigenschap van de situatie (haast, vermoeidheid) | Hypothese |
| Strengere regels lossen een omweg op | Moment 4, antwoord B; opdracht 2d | Bij elke omweg eerst vragen "Waarom doet Sam dit?" | De omweg bestaat omdat de veilige weg te lastig is; maak die makkelijker | Hypothese |
| Wie fouten bestraft, krijgt minder fouten | Moment 4, antwoord C | Het woord "schuld" niet gebruiken bij een fout; praten over de oorzaak | F4.1: mensen melden dan geen fouten meer, en juist melden helpt | Hypothese |
| Training lost het op | Moment 4, antwoord A | De som van slide 10 laten voorspellen voordat de training ter sprake komt | Slide 10: ook 1 op 1000 geeft bij 100 mensen nog 9,5% per bericht | Hypothese |

Het exit-ticket toetst de eerste, tweede en vierde rij (vraag 1, 3 en 2).

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- N1.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (doel: controle van begrip, iedereen antwoordt), briefjes voor het exit-ticket, rekenmachines (doel 1; rekenmachine-app op de telefoon mag niet; de telefoon is dicht).
- Computer met Python 3 voor opdracht 5 (thuis); in de les is geen computer nodig.
- `Campagne` (slide 4) en `KansBalk` (slide 7) dienen doel 1, `Soorten` (slide 11) doel 2 en `Denkstappen` (slide 13) doel 3.
- Slide 4, 7, 11 en 13 zijn kliksgestuurd en dus terug te klikken: elk beeld hangt alleen van het kliknummer af. De uitkomsten in `Campagne` zijn met Python getrokken (kans 5%, seed 136) en staan vast in het onderdeel; de kans op minstens één klik is bij 10 mensen 40% (hier 3 van 8) en bij 100 mensen 99,4% (hier 8 van 8).
- Alle getallen in de deck zijn uitgerekend met Python (zie `antwoorden.md`). De kansen per persoon (5%, 1%, 0,1%) zijn rekenvoorbeelden en geen metingen. Er staan geen foutmeldingen in de les; de Python-opdracht 5 print alleen getallen (met een punt als decimaalteken), dus er is geen verschil tussen Python-versies vanaf 3.8. Ik noem geen cijfers over hoeveel inbraken door menselijke fouten komen; die verschillen per bron en jaar, en horen hier niet.
