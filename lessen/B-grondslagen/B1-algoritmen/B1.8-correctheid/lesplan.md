# Lesplan B1.8: Correctheid, klopt het altijd?

| | |
| --- | --- |
| **Code** | B1.8 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (correctheid van algoritmen onderzoeken: precondities en postconditie, testen met randgevallen, een tegenvoorbeeld zoeken, redeneren met een zin die na elke ronde waar blijft), D2 (testen van programmacode) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B1.7 Efficiëntie: stappen tellen |
| **Volgende les** | B1.9 De kortste route: een algoritme op een graaf |
| **Voorkennis** | testgevallen in drie soorten (gewoon, rand, ongeldig), een randgeval als paar aan weerszijden van de grens, verwacht komt uit de eis (D2.3); een programma naspelen met een spoortabel (D2.1, D2.2); lijsten, index, `len()` (D1.13); `for ... in lijst` en `range` (D1.8, D1.14); selection sort met rondes, `plek_van_kleinste` en wisselen (B1.4); de drie eisen aan een algoritme, vooral "voor elke invoer" en "stopt altijd" (B1.1) |

**Aannames.** B1.4 laat selection sort in n − 1 rondes lopen, met het gesorteerde deel links; dat komt overeen met het lesplan van B1.4. Vwo heeft daar in het zelfstandig werken al opgeschreven wat na elke ronde waar blijft (het linkerdeel is gesorteerd en geen kaart links is groter dan een kaart rechts); voor havo is de zin nieuw. De zin van deze les zegt hetzelfde in andere woorden, en dat benoem ik bij slide 11 als een vwo-leerling het herkent. Insertion sort (B1.5) komt alleen voor in vwo-opdracht 5. Precondities en postconditie zijn nieuw in deze les; ze leunen op binair zoeken (B1.3) en op de verwachte uitkomst uit de eis (D2.3). Het bewijzen dat een postconditie altijd geldt valt buiten de les: we controleren hem met tests. Nieuw voor de leerlingen en in één zin uitgelegd: `[0] * len(lijst)` maakt een lijst met evenveel nullen; en in opdracht 7 (huiswerk) `sorted()`, dat een gesorteerde kopie geeft (B1.4 liet het bewust weg; hier is het alleen de controle).

**Beloftes uit eerdere lessen.** B1.3 (opdracht 5, vwo) noemde het redeneren "de aanloop naar correctheid in B1.8": dat is de zin "na ronde k" in deze les en vwo-opdracht 6 (binair zoeken: klopt het én stopt het). B1.1 (opdracht 5, vwo) beloofde dat B1.8 laat zien wat bewijzen is voor het wisselgeld-algoritme met euromunten. Dat bewijs is te zwaar voor deze les. In plaats daarvan doet vwo-opdracht 5d een tegenvoorbeeld voor de munten 4, 3 en 1 en test het programma voor alle bedragen tot 1000 cent met een gegeven controlefunctie: sterker dan een paar tests, maar nog steeds geen bewijs. Dat zeg ik er hardop bij.

Woorden in deze les: **correct** (voor elke geldige invoer de uitvoer die de eis vraagt, en het stopt), **preconditie** (voorwaarde vooraf: wat waar moet zijn voordat het algoritme begint, en dus wat de aanroeper zorgt; bij binair zoeken: de lijst is gesorteerd), **postconditie** (garantie achteraf: wat waar is nadat het algoritme klaar is, als de preconditie klopte; bij binair zoeken: de uitkomst is de plek van het doel, of −1 als het doel er niet in staat; je controleert hem met een test), **tegenvoorbeeld** (één invoer waarbij het fout gaat), **randlijsten** (de zes soorten lijsten: leeg, één getal, al gesorteerd, omgekeerd, dubbele getallen, allemaal gelijk), **invariant** (een zin die vóór de lus waar is en na elke ronde waar blijft; bij selection sort: na ronde k staan de k kleinste getallen vooraan, op volgorde). Gewoon geval, randgeval, verwacht en gekregen zoals in D2.3.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een foute functie met een eis een tegenvoorbeeld **vinden**, met lijsten gekozen uit de zes soorten randlijsten, en bij een algoritme de preconditie (wat vooraf waar moet zijn) en de postconditie (wat achteraf gegarandeerd is) **noemen** (toepassen). Je laat het zien door een lijst op te schrijven waarbij de functie een verkeerde uitkomst geeft, en door bij binair zoeken de preconditie en de postconditie te noemen;
2. **uitleggen** waarom een programma dat veel tests doorstaat nog niet bewezen goed is, en waarom één tegenvoorbeeld wel bewijst dat het fout is (begrijpen). Je laat het zien door in twee zinnen op te schrijven wat 50 geslaagde tests wel en niet zeggen;
3. met de zin "na ronde k staan de k kleinste vooraan" **bepalen** wat er na ronde k vooraan staat, en in een foute versie in welke ronde de zin niet meer waar is (toepassen). Je laat het zien door de getallen vooraan op te schrijven en de ronde aan te wijzen.

Waarom dit ertoe doet: algoritmen draaien in pinautomaten, vliegtuigen en medische apps, en je kunt niet alle invoer testen. Informatici combineren daarom slim testen (de randen) met redeneren (waarom blijft het waar).

De doelen komen op slide 6, na het spel met de zwarte doos. Dat is een bewuste keuze: de leerlingen merken eerst zelf dat zes geslaagde tests niets zeggen. De slide toont per doel het werkwoord en het criterium. Waarom selection sort voor elke lijst klopt, doe ik voor op slide 12; de leerlingen schrijven die redenering zelf in opdracht 3b.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een randgeval (D2.3) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Zwarte doos: typt de lijsten van de klas in, daarna de telling van alle lijsten | Voorspelt de uitvoer, bedenkt lijsten, zoekt de fout |
| 0:09 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:10 | Voordoen, uitleg stap 1 | 7 | Spoort het tegenvoorbeeld [3, 1, 3] hardop na | Kijkt, zegt mee |
| 0:13 | Controle 1 | 8 | Wisbordvraag: wat weet je na 1000 tests? | Schrijft, steekt op |
| 0:14 | Uitleg stap 2 | 9 | De zes soorten randlijsten, eerst voorspellen | Zegt de uitvoer voor |
| 0:16 | Controle 2 | 10 | Wisbordvraag: welke lijst ontmaskert `grootste_getal`? | Schrijft, steekt op |
| 0:18 | Uitleg stap 3, voordoen | 11, 12 | Selection sort met de zin, daarna de redenering in drie stappen | Voorspelt wat vooraan staat, zegt de zin |
| 0:24 | Controle 3 en 4 | 13, 14 | Twee wisbordvragen over de zin | Schrijft, steekt op |
| 0:27 | Uitleg stap 4, controle 5 | 15 | Binair zoeken met de preconditie vooraf en de postconditie achteraf, op een gesorteerde en een niet-gesorteerde lijst | Voorspelt de uitkomsten, benoemt preconditie en postconditie |
| 0:30 | Begeleide inoefening, controle 6 | 16 | Testtabel op het bord, drie foute versies | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Samen: 3 + 6 + 1 + 3 + 1 + 2 + 2 + 6 + 3 + 3 + 4 + 11 + 5 = 50 minuten (exit-ticket 4 minuten, vooruitblik 1 minuut).

Het langste stuk uitleg achter elkaar is slide 11 en 12 samen: 6 minuten, met een voorspelling bij elke wissel en bij elke stap de vraag "Klopt de zin nog?".

Slide 5 duurt standaard maar 1 minuut (ik klik snel naar klik 3 en zeg de conclusie). Loopt de les uit, dan sla ik slide 5 over (ik zeg de zin "alle lijsten testen kan niet" bij slide 4) en doe ik bij opdracht 1 alleen versie A en D. Levert dat te weinig tijd op, dan kort ik het zelfstandig werken in tot 7 minuten. Controle 3, controle 4 en het exit-ticket sla ik nooit over: daar zit doel 3. Ook controle 5 (slide 15) sla ik niet over; loopt het uit, dan klik ik op slide 15 sneller door de rondes.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D2.3: gratis bezorging vanaf 25 euro; welk paar test de rand? Iedereen schrijft een letter op het wisbordje en steekt het op mijn teken tegelijk omhoog.

- Goed antwoord: B (24 en 25), aan elke kant van de grens één.
- Wie C (25 en 26) kiest, blijft aan één kant: beide zijn gratis.
- Wie A of D kiest, noemt twee gewone waarden of twee uitersten (zo kwam het woord "randgeval" in D1.23 aan bod).
- Vervolgvraag, mondeling: "Waarom test je niet gewoon alle bedragen?" Dat is de vraag van de les.
- Tweede vraag, mondeling, een traceervraag uit D1.14. Ik schrijf op het bord: `plek = 0`, dan `for ander in [3, 1, 3]:` met daarin `if ander < 3:` en `plek = plek + 1`. "Welke waarde heeft `plek` hierna?" Eén. Wie drie zegt, leest de `if` niet. Wie twee zegt, telt de gelijke 3 ook mee. Wie dat nog niet kan naspelen, is niet klaar voor slide 7: dan doe ik de lus eerst regel voor regel voor. Dezelfde regels komen op slide 7 terug.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling steeds iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Geslaagde tests bewijzen niets, en alle invoer testen kan niet (zelf ontdekt) | Nog geen namen, geen code |
| 1 | 7, 8 | Één tegenvoorbeeld bewijst dat het fout is; je zoekt de oorzaak door het na te spelen | Geen reparatie (opdracht 7) |
| 2 | 9, 10 | Voor lijsten zijn er zes vaste soorten randlijsten | Geen tekst of negatieve getallen in de lijst |
| 3 | 11, 12 | Een zin die na elke ronde waar blijft, laat zien dat selection sort klopt | Geen formeel bewijs, geen inductie, geen andere algoritmen (vwo: opdracht 5) |
| 4 | 15 | Een algoritme belooft alleen iets als de invoer aan een preconditie voldoet; de postconditie is wat het dan garandeert en controleer je met een test | Geen bewijs dat een postconditie altijd geldt, geen formele notatie, geen precondities controleren in code (alleen opdracht 8c, `assert`) |

**Verbinding:** op slide 7 koppel ik de uitvoer [1, 3, 0] die de klas op slide 4 zag aan de regels van het programma die dat veroorzaken (van uitvoer naar code). Op slide 11 leg ik de zin naast selection sort uit B1.4 (vorige les). Op slide 15 leg ik binair zoeken uit B1.3 naast de eis van die les: de uitkomst die de test verwacht, is de postconditie, en de lijst die gesorteerd moet zijn, is de preconditie.

Bewust niet in deze les: bewijzen voor elk algoritme, en het verschil tussen "het antwoord is goed als het stopt" en "het stopt altijd" (alleen vwo, opdracht 6).

**Ontdekken (slide 3 tot en met 5, 6 minuten).**

1. Slide 3: "Ik heb een sorteerprogramma gebouwd. Maak het kapot." Ik zeg niets over hoe het werkt.
2. Slide 4, de zwarte doos. De klas roept lijsten, ik vraag eerst "Wat verwacht je?" en typ dan in. De klas let op welke lijsten wel en niet slagen. Vijf of zes lijsten met verschillende getallen slagen allemaal. Stokt het: "Welk soort lijst hebben we nog niet geprobeerd?" Noemt iemand een dubbel getal, dan faalt het programma: `[3, 1, 3]` geeft `[1, 3, 0]`. Ik vraag: "Waarom hadden jullie hier eerst niet aan gedacht?" Een leerling verklaart wat de lijsten die slaagden gemeen hadden: alle getallen verschillend. (Het verborgen programma: elk getal gaat naar de plek "aantal kleinere getallen"; bij dubbele getallen krijgen twee getallen dezelfde plek.)
3. Slide 5: eerst voorspellen hoeveel lijsten van 5 getallen (1 tot 10) er zijn. Ik zeg waarop de klas let: hoeveel nullen er per klik bij komen. Klik voor klik: 100 000, 10 miljard, een 1 met 20 nullen. Tijden: jij met 1 test per seconde: 28 uur, 317 jaar, 3 biljoen jaar. Een computer met een miljoen tests per seconde: 0,1 seconde, bijna 3 uur, 3 miljoen jaar. "Eén getal erbij is tien keer zoveel lijsten." Een leerling verklaart waarom één getal erbij tien keer zoveel lijsten geeft. Conclusie: alles testen kan niet.

## Voordoen (hardop denken)

**Slide 7, 3 minuten: het tegenvoorbeeld naspelen.** Ik loop de code regel voor regel na en noem de waarden hardop (`getal`, `plek` en `uitkomst`). Haakt een leerling af, dan zet ik een klik terug en vraag ik een tweede leerling de laatste stap in eigen woorden te herhalen. Eerst één zin over het programma: elk getal gaat naar de plek "hoeveel getallen zijn kleiner dan ik". Nieuw: `[0] * len(lijst)` maakt een lijst met evenveel nullen. Ik stel mezelf steeds dezelfde drie vragen: "Waar gaat dit getal heen?" "Is die plek al bezet?" "Wat gebeurt er dan?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Het tegenvoorbeeld heeft twee keer de 3. Dat is precies wat we niet geprobeerd hadden." |
| 2 | "Eerst drie nullen. [0] * 3 geeft [0, 0, 0]." |
| 3, 4 | "Eerste getal: 3. Hoeveel getallen zijn kleiner? Alleen de 1. Dus de 3 hoort op plek 1." |
| 5 | "De 3 gaat naar plek 1." |
| 6, 7 | "Tweede getal: 1. Niemand is kleiner, dus plek 0." |
| 8, 9 | "Derde getal: weer een 3. Weer is alleen de 1 kleiner. Weer plek 1." |
| 10 | "Maar plek 1 is al bezet. De tweede 3 gaat er overheen, en plek 2 blijft leeg." |
| 11 | "Een 3 is weg en er staat een 0 bij. Dit naspelen is wat jullie in D2.2 deden." |

**Slide 11 en 12, 6 minuten: de zin.** Slide 11, de klas let op welke getallen vooraan staan; voor elke wissel voorspellen: "Welke getallen staan er na ronde 2 vooraan?" Twee klikken per ronde: eerst de kleinste van de rest (geel), dan de wissel. Na klik 2, 4 en 6 vraag ik: "Wat is er nu waar?" Klik 4: de 2 staat al op de goede plek, dus er is niets te wisselen. De zin blijft toch waar. Klik 9: het laatste getal is vanzelf het grootste. Nu krijgt de zin zijn naam: **invariant**.

Slide 12, drie klikken, steeds met dezelfde vraag "Klopt de zin nog?":

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Vóór ronde 1 staat er niets vooraan. Nul kleinste vooraan: dat klopt, want niets is niets." |
| 2 | "Stel dat de zin klopt na ronde k. In ronde k + 1 zoek ik de kleinste van de rest. Alles vooraan is kleiner of gelijk aan alles in de rest. Dus de kleinste van de rest hoort er direct achter. Nu staan er k + 1 kleinste vooraan." |
| 3 | "Na de laatste ronde staan er n − 1 kleinste vooraan, op volgorde. Het ene getal dat overblijft, is dan het grootste en staat achteraan. Gesorteerd. En het stopt, want er zijn maar n − 1 rondes." |

Daarna: "Dit geldt voor elke lijst, ook die met dubbele getallen en de lege lijst. Het is geen test maar een redenering."

## Begeleide inoefening en controle van begrip

Zes controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje en ga ik pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Het programma slaagt voor 1000 lijsten. Wat weet je? | C (het klopt voor deze 1000 lijsten) | 2 | Slide 5: bij 20 getallen test je een druppel in de zee |
| 2 | 10 | Welke lijst ontmaskert `grootste_getal` (start op 0)? | B ([-4, -2, -9]) | 1 | Samen naspelen met [-4, -2, -9] |
| 3 | 13 | Selection sort op 9 4 7 1 6 3: wat staat na ronde 3 vooraan? | D (1 3 4) | 3 | Slide 11, klik 6: de zin hardop invullen |
| 4 | 14 | In welke ronde klopt de zin niet meer (foute versie op 5 3 4 1 2)? | C (ronde 2) | 3 | Ronde voor ronde de zin invullen met de klas |
| 5 | 15 | Schrijf de preconditie van binair zoeken op (daarna mondeling de postconditie) | De lijst is gesorteerd; de uitkomst is de plek van het doel, of −1 als het doel er niet in staat | 1 | Klik 1 van slide 15 nog eens en vraag: "Wat moet waar zijn voordat het programma begint?" |
| 6 | 16 | Welke rij van jouw tabel vangt versie A, C en D? | A: rij 6, C: rij 5, D: rij 3 | 1 | Het verschil `- 2` tegenover `- 1` op het bord uitschrijven |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A of D: de leerling denkt dat veel tests samen een bewijs zijn. Antwoord B: de leerling denkt dat geslaagde tests alle fouten opruimen; de eerste zes lijsten slaagden ook.
- Moment 2, antwoord A of C: de leerling kiest een gewone lijst. Antwoord D: de leerling ziet de startwaarde 0 maar beseft niet dat 0 hier ook het juiste antwoord is.
- Moment 3, antwoord A: de leerling neemt de eerste drie getallen van de beginrij en gebruikt de zin nog niet. B: dat is de stand na ronde 1 (1 4 7 ...). C: dat is de stand na ronde 2 (1 3 7 ...); de leerling telt de rondes verkeerd of stopt een ronde te vroeg.
- Moment 4, antwoord B: de leerling kijkt of de rij gesorteerd is in plaats van of de zin klopt (na ronde 1 klopt de zin wel). D: de fout is groot, maar ontstond al in ronde 2. A: de zin is nog niet begrepen.
- Moment 5: wie "het doel zit in de lijst" schrijft, noemt een wens in plaats van een voorwaarde; het programma mag ook −1 geven. Wie "de uitkomst is de plek" schrijft, noemt de postconditie. Wie "het programma stopt" schrijft, noemt een eis uit B1.1, geen preconditie. Zegt een leerling dat het programma rechts "stuk" is: de fout zit in de aanroep, niet in het programma (zie de tabel met misconcepties).
- Moment 6: wie een andere rij noemt, heeft de soort niet in zijn tabel (vaak "dubbele getallen" of "leeg").

**Begeleide inoefening (slide 16, 4 minuten), werkblad opdracht 1.** De eis: `is_gesorteerd(lijst)` geeft `True` als geen getal kleiner is dan het getal ervoor. De leerlingen vullen een testtabel van zes rijen: twee gewone lijsten en vier randen (leeg, één getal, dubbele getallen, en een rand die bij deze eis hoort: alleen het laatste paar staat verkeerd). Rij 1 vul ik op het bord in (ik doe), rij 2 en 3 in tweetallen (wij doen), rij 4 tot en met 6 alleen (jij doet). Een lege lijst is gesorteerd: dat is een keuze van de eis, en ik zeg dat. Voor elke versie vraag ik eerst het rijnummer, dan klik ik (voorspellen, dan kijken). Bij de laatste klik slaagt versie B voor alle zes. De vraag "klopt B dan altijd?" laat ik open: dat weten we pas met een redenering.

## Zelfstandig werken

**Slide 17, 11 minuten.** Pas beginnen als moment 3, 4, 5 en 6 goed gingen. Anders doe ik opdracht 3a klassikaal en kort ik het zelfstandig werken in.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3a en 4a; vwo opdracht 2b, 2c, 3b, 5a en 5b.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee en geef opmerkingen, geen cijfer. Wat huiswerk is, doe je thuis.
- Klaar: opdracht 7a en 7b op papier.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2a | vastzetting | `kleinste_getal` met startwaarde 100: tegenvoorbeeld | in de les | overslaan | 2 |
| 2b, 2c | verdieping | `plek_kleinste` (laatste getal overgeslagen) en een goede functie | in de les | in de les | 2 (havo), 3 (vwo) |
| 3a | vastzetting | De zin invullen voor selection sort op 8 5 2 6 9 3 | in de les | huiswerk | 4 |
| 3b | synthese | De redenering opschrijven (havo: invullen) | huiswerk | in de les | 3 |
| 4a | vastzetting | Foute versie: in welke ronde klopt de zin niet meer | in de les | huiswerk | 3 |
| 4b | verdieping | Welke randlijst vangt de foute versie | huiswerk | huiswerk | 3 |
| 5a, 5b | verdieping | Insertion sort: welke zin klopt daar | extra | in de les | 5 |
| 5c, 5d | verdieping | Redeneren bij insertion sort; wisselgeld 4, 3, 1 | extra | huiswerk | 8 |
| 6 | verdieping | Binair zoeken: klopt het én stopt het | extra | huiswerk | 10 |
| 7 | synthese | Python: repareer `plaats_sorteer` en test met veel lijsten | huiswerk | huiswerk | 15 |
| 8 | vastzetting | Precondities en postcondities: preconditie of postconditie, een aanroep die de preconditie schendt, `assert` als test | huiswerk (8a, 8b: 6 min) | huiswerk (8a tot en met 8d: 12 min) | 6 of 12 |

Wat past er in elf minuten? Alles gaat op papier, dus er hoeft geen computer op te starten; het uitdelen en beginnen zit in de tijden. Havo: 2a, 2b en 2c (4), 3a (4) en 4a (3) is 11. Vwo: 2b en 2c (3), 3b (3), 5a en 5b (5) is 11.

Huiswerk: havo 3b, 4b, 7 en 8a en 8b, ongeveer 31 minuten (de computer opstarten meegeteld). Vwo 3a, 4a, 4b, 5c, 6, 7 en 8, ongeveer 52 minuten (4 + 3 + 3 + 4 + 10 + 15 + 12, de computer opstarten meegeteld); 5d is extra. De slotvraag van opdracht 2 ("weet je dan zeker dat het klopt?") stel ik klassikaal in de laatste halve minuut van het zelfstandig werken. Leerlingen die er niet aan toekomen, maken hem als huiswerk.

Wie bij moment 3, 4, 5 of 6 onder de 80% zat, werkt de eerste minuten met mij aan de makkelijkste opdracht van de route: 2a voor havo, 2b voor vwo. Daarna gaat die leerling zelfstandig verder. Ik loop eerst langs de leerlingen die bij moment 3 of 4 een foute letter kozen. Tijdens het rondlopen vraag ik naar de aanpak, niet naar het antwoord: bij opdracht 2 "Hoe controleer je dat?", bij opdracht 3 en 4 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Een functie slaagt voor 50 tests. Is hij goed? (doel 2; niet zeker: je weet alleen iets over die 50 lijsten, maar één tegenvoorbeeld is genoeg om te zeggen dat het fout is)
2. Noem drie soorten lijsten die je altijd test. (doel 1; bijvoorbeeld leeg, één getal, dubbele getallen, al gesorteerd, omgekeerd, allemaal gelijk)
3. Selection sort op 8 3 6 1: wat staat na ronde 2 vooraan? (doel 3; 1 en 3, want na ronde 2 staan de 2 kleinste vooraan)
4. Wat is de preconditie van binair zoeken, en wat gebeurt er als je hem niet haalt? (doel 1; de lijst is gesorteerd. Zonder die voorwaarde mag het programma een verkeerde uitkomst geven, bijvoorbeeld −1 terwijl het doel er wel in staat)

Na de les noteer ik per antwoord het percentage. Vraag 1: niet zeker … %, ja … %. Vraag 2: drie goede soorten … %, minder … %. Vraag 3: 1 en 3 … %, anders … %. Vraag 4: preconditie goed … %, ook het gevolg goed … %. Ik sorteer de briefjes op vraag 1. Wie "ja" schrijft, denkt nog dat tests bewijzen. Is bij een vraag minder dan 80% goed, dan begin ik B1.9 met één wisbordvraag van dat soort, hoogstens twee minuten, en laat ik de leerlingen daarna pas aan de nieuwe stof beginnen.

**Slide 19, vooruitblik.** Een routeplanner die bij elke kruising de kortste weg neemt: klopt dat altijd? In B1.9 zoeken ze een tegenvoorbeeld op een kaart. Die belofte staat in het lesplan van B1.9.

## Differentiatie havo/vwo

- **Havo:** randlijsten kiezen en een tegenvoorbeeld vinden (opdracht 1 en 2), de zin voor selection sort invullen en in een foute versie de ronde aanwijzen (opdracht 3a en 4a). De redenering is een invuloefening.
- **Vwo:** schrijft de redenering zelf (3b), ontdekt dat insertion sort een andere zin heeft (5) en onderscheidt in opdracht 6 "het antwoord klopt als het stopt" van "het stopt altijd". Opdracht 5d laat zien hoe ver testen gaat: alle bedragen tot 1000 zijn getest, maar bewezen is het niet.
- **Sneller klaar (beide):** opdracht 7a en 7b op papier (de `assert`-regels en de reparatie van `plaats_sorteer`); uitvoeren en testen met 10 000 willekeurige lijsten (7c) gebeurt thuis.
- **Meer steun nodig:** bij opdracht 1 blijft mijn ingevulde rij 1 op het bord staan, en bij 3a vul ik ronde 1 samen met deze leerlingen in.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Tegenvoorbeeld | tegenvoorbeeld | Eén invoer waarbij een programma een verkeerde uitvoer geeft | [3, 1, 3] bij `plaats_sorteer` | Een lijst waarbij het programma slaagt |
| Randlijst | randlijst | Een van de zes vaste soorten lijst waarbij een aanname van het algoritme kan falen | De lege lijst | Een lijst van 1000 verschillende getallen |
| Preconditie en postconditie | voorwaarde vooraf (preconditie), garantie achteraf (postconditie) | Wat waar moet zijn voordat een algoritme begint, en wat het daarna belooft als dat zo was | Binair zoeken: de lijst is gesorteerd (pre); de uitkomst is de plek van het doel of −1 (post) | "Het programma stopt" (dat is een eis uit B1.1) |
| De zin (vakterm: invariant) | de zin | Een uitspraak die vóór de eerste ronde waar is en na elke ronde waar blijft | Na ronde k staan de k kleinste vooraan | Een test die je op één lijst uitvoert |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Veel geslaagde tests betekent dat het klopt | Antwoord A of D bij moment 1; "ja" op het exit-ticket | Slide 4: de klas ziet zelf dat zes geslaagde tests een fout niet uitsluiten | Slide 4: zes tests slaagden en toch zat er een fout in; slide 5: alles testen kan niet | Hypothese |
| Het programma is goed als het bij mijn voorbeeld werkt | De leerling test één lijst en stopt | Bij elke functie eerst vragen: welke soort lijst heb ik nog niet geprobeerd? | De zes soorten randlijsten | Hypothese |
| Een randgeval is een rare of grote lijst | De leerling noemt een lijst van 1000 getallen | Randlijsten benoemen als vaste soorten (slide 9) | Een randlijst is een soort lijst waarbij een aanname van het algoritme niet meer opgaat | Hypothese |
| De zin "na ronde k" gaat over het hele programma | De leerling controleert of de hele rij gesorteerd is (antwoord B bij moment 4) | Op slide 11 bij elke stap vragen: wat staat er vooraan? | De zin gaat over de voorste k plekken, niet over de rest | Hypothese |
| Een invariant is een test | De leerling zegt: "ik voer de zin uit" | Slide 12 steeds beginnen met "Stel dat de zin klopt na ronde k" | Het is een redenering voor elke lijst, geen controle op één lijst | Hypothese |
| Als binair zoeken −1 geeft voor een lijst die niet gesorteerd is, is het programma kapot | "Het programma werkt niet" bij de rechterkant van slide 15 | Slide 15: eerst de voorwaarde controleren (klik 1) | De postconditie geldt alleen als de preconditie klopt: de fout zit bij wie het programma met een ongesorteerde lijst aanroept. Een tegenvoorbeeld moet de preconditie wel halen | Hypothese |
| Als een programma bij een geschonden preconditie het goede antwoord geeft, was de preconditie niet nodig | Zegt "bij 9 werkte het toch" | Op slide 15 zeggen dat het goede antwoord rechts toeval kan zijn | Zoek in opdracht 8d alle getallen op die rechts wel gevonden worden en dus geluk hebben | Hypothese |
| Een lege lijst is ongeldig | De leerling weigert rij 3 in te vullen | Op slide 9 zeggen dat de eis bepaalt wat de lege lijst geeft | De eis zegt: geen getal kleiner dan het getal ervoor; dan is leeg gesorteerd | Hypothese |

## Materiaal

- Unplugged-alternatief: [Doolhof](https://www.informaticaunplugged.nl/de-werkvormen/doolhof/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 15 minuten). Gebruik: de rechterhandregel werkt bij drie doolhoven en faalt bij het vierde: een tegenvoorbeeld vinden, dient doel 1. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- B1.8` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3.11 of nieuwer alleen voor opdracht 7 (huiswerk) en 5d (vwo, extra: het bestand [`munten.py`](munten.py) met `gulzig` en `minimaal`, klaarzetten in de digitale leeromgeving).
- Slide 4 (`ZwarteDoos`) is interactief en hangt niet van het kliknummer af: bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. Ga je van de slide af en terug, dan zijn de tests gewist. Getallen van 1 tot en met 99, hoogstens 8 per lijst. Slide 5, 11, 15 en 16 hangen alleen van het kliknummer af. Slide 15 gebruikt het onderdeel `PreEnPost` (dient doel 1: de preconditie en de postconditie van binair zoeken, links met een gesorteerde en rechts met een niet-gesorteerde lijst). Het rekent de rondes en de controle zelf uit; de lijst en het doel staan in de slide (`:lijst`, `:doel`). Slide 15 heeft zes klikken: voorwaarde controleren, vier rondes, garantie controleren.
- Slide 16 toont bij versie D alleen de naam `IndexError`, niet de hele melding (`IndexError: list index out of range`, in elke Python 3 gelijk). Verder geen foutmeldingen, dus geen verschil tussen Python-versies. `sorted()` en `random.randint` in opdracht 7 bestaan in elke Python 3.
