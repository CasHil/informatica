# Lesplan S.2: Van probleem naar stappenplan

| | |
| --- | --- |
| **Code** | S.2 |
| **Domein** | Start (leerjaar 4), aanloop naar B Grondslagen en D Programmeren |
| **Eindtermen** | A2 (informatica als perspectief: een probleem opdelen en precies beschrijven), B1 (een oplossingsrichting uitwerken tot precieze stappen, de aanloop naar het algoritme) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | S.1 Wat is informatica? Een probleem oplossen zonder computer |
| **Volgende les** | D1.1 Je eerste programma: opdrachten in volgorde |
| **Voorkennis** | uit S.1: een computer lost een puzzel op door vaste stappen te volgen, zonder hem te snappen. Van buiten school: een routebeschrijving of recept volgen, de vakjes van zeeslag (A1, B3) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een stappenplan voor de robot stap voor stap **uitvoeren** en zeggen in welk vakje de robot eindigt en waar hij heen kijkt (toepassen). Je laat het zien door het eindvakje en de kijkrichting op te schrijven;
2. een probleem in stukken splitsen en er een stappenplan voor **schrijven** met alleen de opdrachten die de robot kent, en een fout in een stappenplan opsporen en verbeteren (toepassen). Je laat het zien door een stappenplan te schrijven of te verbeteren waarmee de robot op de vlag eindigt;
3. een stuk dat zich herhaalt korter **opschrijven** met `herhaal ... keer` (toepassen). Je laat het zien door een stappenplan met herhaling korter te schrijven.

Waarom dit ertoe doet: een computer doet wat er staat, niet wat je bedoelt. Wie dat vandaag met een robot op een raster ervaart, begrijpt volgende les waarom Python zo precies is. Een programma is een stappenplan voor een computer.

De doelen komen op slide 5, na het huisje. De leerlingen hebben dan zelf gevoeld waarom het precies moet. De slide toont per doel het werkwoord en het criterium.

Ik gebruik in deze les steeds het woord **stappenplan**. Het woord algoritme komt pas in B1.1, met een echte definitie. Elke regel van een stappenplan heet een **opdracht**.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over S.1, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4 | Is de robot en voert zinnen letterlijk uit op het bord | Schrijft in tweetallen zinnen, leest voor, schrijft één woord op |
| 0:12 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en voordoen | 6, 7 | Laat de drie opdrachten zien, schrijft hardop denkend een stappenplan | Voorspelt, zegt regels voor |
| 0:19 | Controle van begrip | 8 | Wisbordvraag | Voert drie opdrachten uit in het hoofd, kiest een letter |
| 0:21 | Uitleg stap 2 | 9, 10 | Voert het foute stappenplan van Sam uit, wisbordvraag | Voorspelt, wijst de foute regel aan |
| 0:26 | Begeleide inoefening | 11 | Splitst hardop, schrijft het eerste stuk, laat dan los | Werkblad opdracht 1, is robot voor de buur |
| 0:32 | Uitleg stap 3 | 12, 13, 14 | Laat twaalf regels een vierkant lopen, daarna `herhaal`, wisbordvraag | Tekent de figuur, ziet de herhaling, kiest een letter |
| 0:37 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 | Exit-ticket | Vult het briefje in |
| 0:49 | Vooruitblik | 17 | Kijkt vooruit naar Python | Luistert |

De tijden per fase: 3 + 9 + 1 + 6 + 2 + 5 + 6 + 5 + 9 + 3 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is slide 6 en 7 samen: 6 minuten, waarin de klas vanaf klik 4 de regels voorzegt.

## Voorkennis activeren

**Slide 2, 3 minuten.** Er is geen eerdere unit; S.1 is de enige les om uit op te halen. Eén ophaalvraag uit S.1: waarom kon een computer de puzzel van de wolf, de geit en de kool oplossen? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (hij volgt vaste stappen).
- Wie A (hij snapt de puzzel) of C (hij raadt slim) kiest, denkt dat een computer inzicht heeft. Een leerling met B noemt de stappen van vorige les: begintoestand opschrijven, elke overtocht proberen, de veilige tekenen, herhalen.
- Wie D kiest, denkt dat het antwoord erin is gestopt. Vraag: "En bij een puzzel die niemand ooit heeft opgelost?"
- Brug naar vandaag: "Iemand moet die stappen opschrijven. Vandaag ben jij dat."

De ontdekopdracht haalt daarna voorkennis van buiten school op: iedereen heeft weleens een routebeschrijving of een recept gevolgd of gegeven.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

**Verbinding:** op slide 13 koppel ik de twaalf regels aan de vier regels met `herhaal` (van weergave naar weergave), en op slide 2 de stappen van S.1 aan het stappenplan van vandaag (van de vorige les naar deze les).

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | De robot doet wat er staat, niet wat je bedoelt (zelf ervaren) | Nog geen vaste opdrachten, geen raster |
| 1 | 6, 7 | Een stappenplan: alleen opdrachten die de robot kent, één per regel, van boven naar beneden | Het woord algoritme, Python, opdrachten met een getal erbij ("vooruit 3") |
| 2 | 9, 10 | De robot merkt een fout niet; jij spoort hem op door het stappenplan zelf regel voor regel uit te voeren | Geen soorten fouten, geen foutmeldingen (komt in D1.1) |
| 3 | 12, 13 | Een stuk dat zich herhaalt schrijf je één keer op, met `herhaal ... keer` erboven | Herhalen tot iets waar is (D1.7), keuzes met "als" (D1.5), een herhaling in een herhaling |

**Ontdekken (slide 3 en 4, 9 minuten).**

1. Slide 3 (2 minuten). Tweetallen schrijven in hoogstens zes zinnen op hoe ik het huisje moet tekenen. Ik zeg er niets bij over hoe precies het moet.
2. Ik ben de robot (5 minuten). Ik zet de projectie op zwart of ga met mijn rug naar het scherm staan: "De robot kent de tekening niet." Een tweetal leest zin voor zin voor, ik voer elke zin letterlijk uit op het bord. Voorbeelden:
   - "Teken een vierkant": ik teken een piepklein vierkant in een hoek van het bord.
   - "Zet er een dak op": "Wat is een dak?" Of ik schrijf het woord dak erboven.
   - "Trek een lijn naar rechts": ik trek een lijn van een halve meter. "Je zei niet hoe lang."
   - "Teken een driehoek erboven": ik teken een losse driehoek een eind boven het vierkant.
   - "En nog een keer": "Wat nog een keer?"
3. Een tweede tweetal mag zijn zinnen eerst twee minuten verbeteren en leest dan voor. Het wordt beter, zelden goed.
4. Slide 4 (2 minuten). Eerst de wisbordjes: "Wat moet er beter aan jullie zinnen? Eén woord." Ik verzamel op het bord en haal er drie eisen uit, in hun woorden: de robot moet de opdracht **kennen**, een opdracht mag maar op **één manier** uit te voeren zijn, en de **volgorde** telt. Dan pas de zin van slide 4.

De robot blijft de hele tijd vriendelijk en dom: hij vult nooit iets in. Ik lach mee, maar help niet.

**Stap 1 (slide 6, 2 minuten).** Ik tik in de demo elke knop één keer aan. "vooruit: één vakje in de richting waarin hij kijkt. Niet twee, niet tot de rand." "draai links, draai rechts: een kwartslag op zijn plek. Hij schuift niet opzij." Dan laat ik de robot omlaag kijken en vraag: "Ik tik draai links. Waar kijkt hij heen?" (voor de klas naar rechts). Links en rechts zijn van de robot. De vakjes hebben een naam zoals bij zeeslag.

**Stap 3 (slide 12 tot en met 14, 5 minuten).** Eerst voorspellen: iedereen tekent op het wisbordje de figuur die bij de twaalf regels hoort. Ik klik de regels door: een vierkant. "Kijk nu naar de lijst, niet naar het raster. Wat valt je op?" Twee leerlingen doen een voorstel om het korter te schrijven. Slide 13: `herhaal 4 keer:` met de drie regels ingesprongen eronder. Eén klik per ronde. "De robot doet nog steeds twaalf opdrachten. Jij schrijft vier regels." Het inspringen laat zien wat bij de herhaling hoort; dat komt in Python precies zo terug. De klas voorspelt de figuur en let op de drie regels die terugkomen; een leerling verklaart waarom het een vierkant is.

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** De robot staat op C1 en kijkt omhoog, de vlag staat op E3. Ik schrijf het stappenplan en de robot loopt mee: één klik per regel. Vóór de eerste klik splits ik het probleem. Daarna zeg ik bij elke regel dezelfde drie zinnen:

1. "Waar staat hij?"
2. "Waar kijkt hij heen?"
3. "Wat moet er nu gebeuren?"

Wat ik hardop zeg per klik:

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik begin niet met schrijven. Ik kijk eerst naar het hele probleem. De vlag staat twee rijen hoger en twee kolommen naar rechts. Dat zijn drie stukken: omhoog lopen, draaien, naar rechts lopen. Nu pas het eerste stuk." |
| 1 | "Waar staat hij? Op C1. Waar kijkt hij heen? Omhoog, dat is de goede kant. Wat moet er gebeuren? Eén vakje omhoog: vooruit." |
| 2 | "Hij staat op C2 en moet naar rij 3. Nog een keer vooruit. 'Twee keer vooruit' kent hij niet, dus ik schrijf de regel gewoon nog een keer." |
| 3 | "Hij staat op C3, de goede rij. Stuk één is klaar. Nu moet hij naar rechts. 'Ga naar rechts' kent hij niet. Hij kijkt omhoog, dus eerst draaien: draai rechts. Kijk: hij blijft op C3 staan." |
| 4 | "Waar kijkt hij heen? Naar rechts. Nu het laatste stuk: vooruit. Hij staat op D3." |
| 5 | "Nog een vakje: vooruit. Hij staat op E3, op de vlag. Vijf regels, drie stukken. Ik lees het stappenplan nog één keer van boven naar beneden om te controleren." |

Vanaf klik 4 zegt de klas de regel voor ik klik. Ik benoem expliciet: splitsen komt vóór schrijven, en draaien en lopen zijn twee aparte opdrachten. Ik loop het stappenplan regel voor regel na en noem het vakje en de kijkrichting hardop. Haakt een leerling af, dan voer ik één regel opnieuw uit met een gum op het raster.

**Slide 9, 3 minuten (een fout opsporen).** Het stappenplan van Sam staat er al helemaal. Eerst voorspelt iedereen op het wisbordje: komt de robot op de vlag, ja of nee, en in welk vakje eindigt hij? Ik zeg waarop de klas let: waar de robot kijkt na elke regel. Na de laatste klik verklaart een leerling waar het misging. Dan voer ik het uit, één klik per regel, en denk hardop:

- Na regel 2: "Hij staat op C3. Tot hier doet hij wat Sam bedoelde."
- Na regel 3: "Draai links. Hij kijkt nu naar links. Sam wilde naar rechts. Hier wijkt het af, maar de robot zegt niets."
- Na regel 5: "Hij staat op A3 en is tevreden. Hij weet niet dat er een vlag is. Alleen jij kunt zien dat het fout is."

De regel die ik hieruit haal: zoek de eerste regel waarna de robot niet meer staat of kijkt zoals jij bedoelde.

## Begeleide inoefening en controle van begrip

Zeven momenten waarop iedereen antwoordt. De regel is steeds dezelfde: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje; een tweede leerling zegt een goed antwoord in eigen woorden na. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, voordat het zelfstandig werken begint.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Robot op B2, kijkt omhoog: vooruit, draai rechts, vooruit. Waar eindigt hij? | A (C3) | 1 | Nog één op het bord vanaf A1, leerlingen schuiven mee met een vinger |
| 2 | 9 | Komt de robot van Sam op de vlag? Ja of nee, en het eindvakje | Nee, A3 | 1 | Samen uitvoeren, na elke regel het vakje laten opschrijven |
| 3 | 10 | Welke regel moet Sam verbeteren? | B (regel 3) | 2 | Terug naar slide 9: na welke regel kijkt de robot voor het eerst verkeerd? |
| 4 | 11 | Welke draai is nodig na drie keer vooruit? | rechts | 2 | Een leerling staat op en speelt de robot voor de klas |
| 5 | 11 | Hoeveel opdrachten heeft jouw stappenplan? | 7 (8 is ook goed) | 2 | Werkblad opdracht 2a samen |
| 6 | 12 | Welke figuur loopt de robot? Teken hem | een vierkant | 1 | De regels in groepjes van drie doorklikken |
| 7 | 14 | herhaal 3 keer: vooruit, draai links. Hoeveel opdrachten? | D (6) | 3 | De zes opdrachten uitschrijven, haken om elke ronde |

**Begeleide inoefening (slide 11, 6 minuten), werkblad opdracht 1.** De robot moet van A1 naar D4.

- Ik doe: ik splits hardop ("eerst omhoog naar rij 4, dan draaien, dan naar kolom D") en schrijf het eerste stuk op het bord: drie keer `vooruit`.
- Wij doen: "Welke draai?" Iedereen schrijft links of rechts op het wisbordje.
- Jij doet: het laatste stuk, alleen.
- Daarna ruilen de buren: de een leest voor, de ander is de robot en schuift met een vinger over het raster, letterlijk.
- Wisbordje: het aantal opdrachten. Ik tik een stappenplan van 7 in de demo in, en daarna een van 8 (eerst draaien, dan lopen): "Twee stappenplannen, allebei goed. Eén is korter."

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (B4): de leerling slaat het draaien over.
- Moment 1, antwoord C (C4): de leerling denkt dat de robot bij `draai rechts` ook een vakje opschuift.
- Moment 1, antwoord D (C2): de leerling draait eerst en vergeet de eerste regel; de volgorde is losgelaten.
- Moment 2, ja: de leerling leest wat Sam bedoelde in plaats van wat er staat. Precies de fout van het huisje.
- Moment 3, antwoord C of D: de leerling wijst aan waar je het ziet misgaan (de robot loopt de verkeerde kant op), niet waar het misgaat.
- Moment 4, links: de leerling kijkt vanuit zichzelf. Laat hem het werkblad een kwartslag draaien, of opstaan en het lopen.
- Moment 5, 6 opdrachten: de draai vergeten. 9 of meer: vier keer vooruit geteld (rij 1 tot en met 4 zijn drie stappen), of een omweg. Een ander aantal is niet vanzelf fout: de buur heeft het uitgevoerd, vraag wat er gebeurde.
- Moment 7, antwoord B (3): de leerling telt de rondes. Antwoord A (2): hij leest de herhaling niet mee. Antwoord C (5): hij telt 3 en 2 op.

## Zelfstandig werken

**Slide 15, 9 minuten.** Begin pas als moment 5 en 7 goed gingen. Gingen ze niet goed, dan doen we opdracht 2a en 4a klassikaal en kort ik het zelfstandig werken in.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3 en 4a; vwo opdracht 2a, 4 en 5a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat niet af is, is huiswerk.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Drie stappenplannen uitvoeren, één met een botsing | in de les | 2a in de les, de rest overslaan |
| 3 | verdieping | Een fout opsporen en verbeteren, twee goede stappenplannen vergelijken | in de les | overslaan |
| 4a | vastzetting | Twaalf regels korter schrijven met `herhaal` | in de les | in de les |
| 4b, 4c | synthese | Een herhaling uitvoeren, zelf een herhaling schrijven | huiswerk | in de les |
| 5a | synthese | Een rechthoek met `herhaal` | extra | in de les |
| 5b, 5c, 5d | verdieping | Redeneren: waarom een vierkant altijd sluit, welke opdrachten je kunt missen, hoe kort het kortste stappenplan is | niet | huiswerk |
| 6 | synthese | Een trap naar E5, een eigen opdracht voor de buur | extra | extra |

Wie bij moment 5 of 7 onder de balk zat, werkt eerst met mij aan de makkelijkste opdracht, 2a. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?", bij 3 en 4a "Wat is je volgende stap?". Op het werkblad staan de labels traceren, uitleggen en schrijven achter de opdrachtletters.

Haalbaarheid: havo doet in 9 minuten opdracht 2 (3 minuten), 3 (4 minuten) en 4a (2 minuten). Vwo doet 2a, 4a tot en met 4c en 5a. Wat niet af is, is huiswerk. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie vastloopt, schuift met een gum als robot over het raster.

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** De robot staat op A1 en kijkt omhoog. Zijn stappenplan: vooruit, draai rechts, vooruit, vooruit. Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Waar eindigt de robot, en waar kijkt hij heen? (doel 1, antwoord: C2, naar rechts)
2. De vlag staat op B3. Verbeter het stappenplan. (doel 2, antwoord: vooruit, vooruit, draai rechts, vooruit)
3. Schrijf korter: vooruit, draai links, vooruit, draai links. (doel 3, antwoord: herhaal 2 keer: vooruit, draai links)

Na de les sorteer ik de briefjes op vraag 2 en noteer ik het percentage per antwoord. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, fout … %. Wie bij vraag 2 vastloopt, zet ik bij het samenstellen van de tweetallen in D1.1 naast iemand die het had.

**Slide 17, 1 minuut.** Vooruitblik op D1.1: "Onze robot kent drie opdrachten. Python kent er meer, maar de regels blijven: alleen opdrachten die hij kent, precies opgeschreven, van boven naar beneden."

## Differentiatie havo/vwo

- **Havo:** stappenplannen uitvoeren, schrijven en verbeteren op het raster, en een gegeven herhaling herkennen en korter opschrijven. De nadruk ligt op precies lezen wat er staat.
- **Vwo:** schrijft zelf herhalingen (ook een rechthoek, waar het herhaalde stuk langer is dan één zijde) en redeneert over stappenplannen in het algemeen: waarom `herhaal 4 keer` met een kwartslag altijd terugkomt op het begin, dat één draaiopdracht genoeg is omdat drie keer rechts hetzelfde is als links, en waarom een stappenplan van m + k + 1 opdrachten niet korter kan. Dat is de aanloop naar correctheid en efficiëntie in B1.
- **Sneller klaar (beide):** opdracht 6.
- **Meer steun nodig:** een gum als robot op het werkblad, met een pijltje erop voor de kijkrichting. Bij draaien het werkblad meedraaien.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Stappenplan | stappenplan | Opdrachten onder elkaar, in volgorde, die de robot allemaal kent | `vooruit`, `draai rechts`, `vooruit` | "Ga naar de vlag" |
| Opdracht | opdracht | Eén regel van een stappenplan | `draai links` | "Ga naar rechts" |
| Herhaling | herhaling | Een stuk dat je één keer opschrijft met `herhaal ... keer` erboven | `herhaal 4 keer:` met drie regels eronder | Dezelfde drie regels vier keer uitschrijven |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De robot begrijpt wat ik bedoel | Zinnen als "teken een dak", antwoord "ja" bij moment 2 | Slide 3: ik voer elke zin letterlijk uit | Het huisje: de robot vult nooit iets in | Hypothese |
| Links en rechts zijn links en rechts van mij | `draai links` waar rechts nodig is, vooral als de robot omlaag kijkt | Slide 6: "Links en rechts zijn van de robot" zeggen | Werkblad meedraaien, of zelf opstaan en lopen | Hypothese |
| Bij draaien schuift de robot ook op | Antwoord C bij moment 1 | Slide 6: elke knop één keer aantikken | Slide 6: de knop aantikken en naar het vakje kijken | Hypothese |
| Het aantal vakjes is het rijnummer | Vier keer vooruit van rij 1 naar rij 4 | Slide 7: de stappen tellen, niet de vakjes | Tel de stappen, niet de vakjes: "van 1 naar 4 is drie keer stappen" | Hypothese |
| De fout zit in de regel waar je het ziet misgaan | Antwoord C of D bij moment 3 | Slide 9: eerst voorspellen waar de robot eindigt | Zoek de eerste regel waarna de robot anders staat of kijkt dan bedoeld | Hypothese |
| Er is maar één goed stappenplan | "Maar ik heb iets anders dan het bord" | Slide 11: twee goede stappenplannen laten zien | Slide 11: een stappenplan van 7 en een van 8, allebei goed | Hypothese |
| `herhaal 3 keer` voert drie opdrachten uit | Antwoord B bij moment 7 | Slide 13: één klik per ronde | De rondes uitschrijven | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- S.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (de controlemomenten, doel 1 tot en met 3), kladpapier voor de zinnen bij het huisje (dient doel 2), een bordstift voor de robot (dient doel 2), briefjes voor het exit-ticket. Het werkblad met de hulpkaart dient alle doelen.
- Geen computers voor de leerlingen.
- Slide 6 en 11 zijn interactief en hangen niet aan het kliknummer. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Tijdens het voorlezen bij slide 3 mag de klas het huisje zien, de robot niet: zet de projectie voor jezelf op zwart of ga met je rug naar het scherm staan.
