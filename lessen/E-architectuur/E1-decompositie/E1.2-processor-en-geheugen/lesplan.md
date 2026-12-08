# Lesplan E1.2: Processor en geheugen

| | |
| --- | --- |
| **Code** | E1.2 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van digitale artefacten uitleggen met de lagen fysiek, logisch en toepassing, hun componenten en de interactie daartussen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.1 Een computer in lagen |
| **Volgende les** | E1.3 Ophalen en uitvoeren: de processor stap voor stap |
| **Voorkennis** | de drie lagen: fysieke laag, logische laag, toepassingslaag (E1.1); een variabele is een vakje in het geheugen (D1.2, [lesplan](../../../D-programmeren/D1-ontwikkelen/D1.2-variabelen/lesplan.md)); een byte is acht bits en bewaart een getal van 0 tot en met 255 (C4.1, [lesplan](../../../C-informatie/C4-standaardrepresentaties/C4.1-tellen-met-twee-cijfers/lesplan.md)); een lijst en zijn index (D1.13) |

**Aanname over de buren.** De woorden van E1.1 (fysieke laag, logische laag, toepassingslaag) gebruik ik zonder ze opnieuw uit te leggen. Vandaag zitten we helemaal in de fysieke laag. In D1.2 heette geheugen "vakjes met een naam"; deze les laat zien dat het geheugen zelf alleen nummers kent. E1.3 (die ik ook bouw) krijgt het slot "de opdrachten komen zelf uit het geheugen"; deze les legt de opdrachten LEES, SCHRIJF en rekenen in de processor vast, E1.3 zet ze om in een eigen kleine machine. Het besturingssysteem (E1.4) en vertalen naar machinecode (E1.5) komen niet aan bod. Ik neem niet aan dat K3 (machinetaal, keuzethema) is gedaan.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **beschrijven** wat de processor, het werkgeheugen en de opslag doen (begrijpen). Je laat het zien door per onderdeel één taak op te schrijven;
2. opdrachten die een adres en een inhoud gebruiken (LEES, SCHRIJF, rekenen in de processor) **uitvoeren** en zeggen wat er daarna in het geheugen staat (toepassen). Je laat het zien door na elke opdracht A, B en het geheugen op te schrijven;
3. **voorspellen** wat er verdwijnt en wat blijft als de stroom uitvalt (toepassen). Je laat het zien door te noemen wat je kwijt bent en wat de opslag nog heeft.

Waarom dit ertoe doet: wie weet wat waar staat, snapt waarom een computer traag wordt als het werkgeheugen vol is, waarom je werk kwijt kunt raken en wat je moet kopen als je een apparaat sneller wilt maken. Het is ook de basis voor E1.3: daar spelen we de processor zelf.

De doelen komen op slide 6, na het kluisjesspel: de leerlingen vinden eerst zelf hoe je met een geheugen praat. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de lagen | Schrijft een letter, houdt het bordje omhoog |
| 0:03 | Ontdekken: spel | 3 | Legt de spelregels uit | Luistert |
| 0:04 | Ontdekken: kluisjes | 4 | Speelt het geheugen, voert de vragen uit | Schrijft in tweetallen vragen op voor een som (opdracht 1) |
| 0:12 | Uitleg stap 1 | 5 | Geeft adres en inhoud hun naam | Zegt het in eigen woorden |
| 0:14 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:15 | Controle 1 | 7 | Wisbordvraag adres of inhoud | Schrijft, houdt het bordje omhoog |
| 0:17 | Voordoen | 8 | Speelt 7 + 5 door processor en geheugen | Voorspelt, noemt per klik wat gebeurt |
| 0:22 | Controle 2 | 9 | Wisbordvraag over lezen | Schrijft, houdt het bordje omhoog |
| 0:24 | Uitleg stap 2 | 10 | Laat werkgeheugen en opslag zien | Voorspelt wat na stroomuitval blijft |
| 0:27 | Controle 3 | 11 | Wisbordvraag stroomuitval | Schrijft, houdt het bordje omhoog |
| 0:29 | Begeleide inoefening | 12 | Ik doe 1 en 2, wij doen 3 en 4 | Werkblad opdracht 2, laatste drie alleen |
| 0:34 | Controle 4 | 13 | Wisbordvraag uitkomst | Schrijft, houdt het bordje omhoog |
| 0:35 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 5 minuten, waarin de klas voorspelt en per klik zegt wat er gebeurt.

De tijden tellen op tot 50 minuten: 3 + 1 + 8 + 2 + 1 + 2 + 5 + 2 + 3 + 2 + 5 + 1 + 10 + 4 + 1 = 50.

**Loopt de les uit:** doe de laatste drie regels van slide 12 klassikaal in plaats van alleen (dat scheelt één minuut) en korter het zelfstandig werken in tot opdracht 4 (havo en vwo); opdracht 3 (havo) en opdracht 5 (vwo) vervallen dan. Controle 2, controle 3, controle 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit E1.1: in welke laag zit het werkgeheugen? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (de fysieke laag).
- Wie B kiest, rekent het geheugen tot de software, misschien door D1.2 (variabelen in het geheugen). Het geheugen zelf is een chip; het besturingssysteem regelt hoe hij gebruikt wordt.
- Wie C kiest, verwart wat in het geheugen staat (de programma's en hun getallen) met het geheugen zelf.
- Wie D kiest, heeft de lagen niet als niveaus begrepen. Terug naar E1.1: "Kun je het aanraken?"
- Bij minder dan 80% goed herhaal ik in één minuut de stapel van E1.1 voor ik het spel start.
- Mondeling: "In D1.2 zat `x = 5` in het geheugen. Vandaag openen we dat geheugen."
- Tweede vraag, mondeling, uit D1.13 (een eerdere unit): "Welke index heeft het eerste element van een lijst?" Nul. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Dat heb ik straks nodig: het eerste vakje van het geheugen heeft adres 0.
- Was minder dan 80% goed bij vraag 2 van het exit-ticket van E1.1 (de reis door de lagen), dan speel ik nu in één minuut de reis van Opslaan opnieuw af (slide 9 van E1.1: de vraag gaat omlaag, het antwoord omhoog) voor ik het spel start.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Het geheugen kent alleen nummers, en je vraagt er één vakje per keer (zelf ontdekt) | Nog geen namen |
| 1 | 5 | Het nummer heet adres, het getal in het vakje inhoud | Hoe Python namen aan adressen koppelt |
| 2 | 8 | De processor rekent in een paar eigen vakjes en praat met het geheugen via LEES en SCHRIJF | Hoe de processor zijn opdrachten krijgt (E1.3) |
| 3 | 10 | Werkgeheugen is snel en vergeet, opslag is trager en onthoudt | Hoe een SSD of RAM-chip werkt, cache |

**Verbinding:** op slide 5 zeg ik dat de index van een lijst (D1.13) hetzelfde idee is als het adres van een vakje, en dat Python de naam `x` (D1.2) aan een adres koppelt (eerdere lessen naar deze les). In opdracht 6 staat dezelfde reeks opdrachten als in opdracht 2, nu in Python (van weergave naar weergave).

**Ontdekken: jij bent de processor (slide 3 en 4, 9 minuten).** Dit is de kern van de les. Ik ben het geheugen en speel dat met de component op slide 4.

1. Slide 3 (1 minuut). Ik zeg de regels hardop, niet op de slide: "Jij bent de processor, ik ben het geheugen. Je mag alleen getallen vragen aan mij. Ik zeg niets uit mezelf. Je hebt twee handen: in elke hand past één getal. Rekenen mag je zelf, in je hoofd of op papier. Je schrijft je vragen aan mij op, in volgorde."
2. Slide 4 (8 minuten). De opdracht staat op de slide: tel de inhoud van kluisje 0 tot en met 3 op en bewaar het totaal in kluisje 9. De kluisjes zijn dicht. De getallen zijn 14, 9, 23 en 6; het totaal is 52. De leerlingen weten dat niet vooraf. Tweetallen schrijven in drie minuten hun vragen op (werkblad opdracht 1). Ik loop rond en zeg alleen: "Hoe weet ik welk getal je bedoelt?"
3. Een tweetal leest zijn vragen voor, ik voer ze uit: LEES (klik op het kluisje, het gaat open) en SCHRIJF (knop SCHRIJF, getal typen, klik op kluisje 9).
4. Ik vraag: "Hoe wist ik welk getal je wilde?" (met het nummer van het kluisje) "Hoeveel keer moest je iets aan mij vragen?" (vijf: vier keer lezen, één keer schrijven; meer dan vijf kan, dan is een getal twee keer gevraagd) "Hoeveel getallen had je tegelijk vast?" (twee: een hand is een register, maar dat woord komt straks).
5. Een leerling zegt in eigen woorden wat het geheugen deed (bewaarde, gaf alleen antwoord op een nummer) en wat de processor deed (rekende, hield tussenuitkomsten vast). Tot slide 5 gebruik ik geen woorden als adres, inhoud of register.

Het aantal vragen telt de component zelf mee ("Vragen aan het geheugen"). Minder dan vijf kan niet: dan ontbreekt een LEES of de SCHRIJF. Meer dan vijf betekent dat een getal twee keer is gevraagd. Ik vraag: "Hoe hield je het tussentotaal vast?" (in een hand, op papier). Dat is precies wat de processor met zijn registers doet.

**Adres en inhoud (slide 5, 2 minuten).** Het geheugen toont acht vakjes met een getal erin en een nummer eronder. Ik geef de namen: het nummer is het **adres**, het getal erin de **inhoud**. Ik koppel aan eerder werk: "In D1.2 gaf Python een vakje een naam, zoals `x`. Het geheugen zelf kent alleen nummers; Python houdt bij welke naam bij welk nummer hoort. Een lijst in D1.13 is hetzelfde idee: de index is het nummer van het vakje." Een vakje bewaart één byte (C4.1): een getal van 0 tot en met 255. Grotere getallen gebruiken meer vakjes naast elkaar; hoe dat gaat laat ik bewust weg.

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** Ik reken 7 + 5 uit en bewaar de uitkomst op adres 6. Eén klik per denkstap. Voor klik 2 vraag ik: "Wat komt er terug uit vakje 3?" Twee leerlingen gokken; het antwoord staat in het vakje (7). De processor heeft twee eigen vakjes, A en B (registers).

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "We rekenen 7 + 5 en willen de uitkomst bewaren op adres 6. De processor heeft zelf twee vakjes, A en B. Dat zijn registers: razendsnel, maar er passen er maar een paar." |
| 1 | "LEES 3. Ik stuur het adres 3 naar het geheugen." |
| 2 | "Het geheugen stuurt de inhoud terug: 7. Die staat nu in A. Kijk: in vakje 3 staat nog steeds 7. Lezen maakt niets kapot." |
| 3 | "LEES 4. Weer een adres naar het geheugen." |
| 4 | "5 komt terug in B. Het geheugen heeft niets gerekend." |
| 5 | "A = A + B. Dit doet de processor zelf, in zijn eigen vakjes. Er gaat niets naar het geheugen. 12 in A." |
| 6 | "SCHRIJF A naar 6. Nu stuur ik twee dingen: het adres en de inhoud." |
| 7 | "Vakje 6 is overschreven: de oude 9 is weg. Schrijven wist wat er stond. Lezen niet." |

**Demo: voorspellen, waarnemen, verklaren.** De klas voorspelt vóór klik 2 wat er uit vakje 3 terugkomt. Ik zeg waar ze op moet letten: wat er in vakje 3 staat vóór en na het lezen. Na klik 7 verklaart een leerling, gekozen met een naamstokje, waarom lezen niets verandert en schrijven wel. Bij de code (regel voor regel) zeg ik bij elke regel de waarden van A en B hardop; haakt een leerling af, dan doe ik die regel nog eens met de kluisjes van slide 4.

Ik zeg elke keer dezelfde zin: bij lezen "Ik zeg een adres, ik krijg een inhoud", bij schrijven "Ik zeg een adres en een inhoud." Nu blijkt ook wie rekent: de processor, nooit het geheugen.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | LEES 3 geeft 7. Wat is die 3? | B (het adres) | 2 | Eén voorbeeld op het bord: "LEES 5 geeft 1. Wat is 5, wat is 1?" |
| 2 | 9 | Wat staat na LEES 3 in vakje 3? | C (nog steeds 7) | 2 | Klik 1 en 2 van slide 8 nog eens, steeds met de vraag "wat staat er nu in vakje 3?" |
| 3 | 11 | De stroom valt uit, wat ben je kwijt? | D (wat je niet had opgeslagen) | 1 en 3 | Terug naar slide 10, klik 3 |
| 4 | 13 | Wat staat op adres 6 na afloop? | A (7) | 2 | De tabel samen afmaken, regel voor regel, voor het zelfstandig werken begint |

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling draait adres en inhoud om. Terug naar slide 5: "Het nummer eronder is het adres."
- Moment 1, C: de leerling denkt dat 3 het resultaat is van een berekening. Er wordt niets uitgerekend, het geheugen zoekt een vakje.
- Moment 1, D: de leerling kiest een woord dat hij niet kent. Geen probleem, maar herhaal de vraag.
- Moment 2, A: de leerling denkt dat een getal wordt meegenomen als je het leest. Terug naar klik 2: na het lezen stond er nog steeds 7.
- Moment 2, B: de leerling verwart lezen met wissen. Alleen SCHRIJF overschrijft.
- Moment 2, D: de leerling verwart adres en inhoud.
- Moment 3, A: de leerling weet niet dat er twee soorten geheugen zijn.
- Moment 3, B: de leerling denkt dat alles weg is. De opslag blijft bewaard zonder stroom.
- Moment 3, C: de leerling denkt dat Word zelf verdwijnt. Word staat in de opslag en gaat bij de volgende start weer als kopie naar het werkgeheugen.
- Moment 4, B (5): de leerling neemt wat er oorspronkelijk op adres 6 stond; de laatste SCHRIJF is vergeten. C (4): de leerling neemt B in plaats van A. D (11): de leerling neemt de uitkomst van de eerste SCHRIJF (op adres 3).

**Doel 1** is niet alleen met controle 3 gecontroleerd: na controle 3 vraag ik mondeling "welk onderdeel rekende, welk bewaarde tijdelijk, welk bewaarde blijvend?" en het exit-ticket (vraag 1) laat iedereen het opschrijven.

**Begeleide inoefening (slide 12, 5 minuten), werkblad opdracht 2.** Het programma staat op de slide; het geheugen begint met 4, 9, 2, 0, 8, 1, 5, 3 op adres 0 tot en met 7.

- Ik doe regel 1 en 2 voor: "LEES 1: adres 1 bevat 9, dus A is 9. LEES 2: adres 2 bevat 2, dus B is 2."
- Wij doen regel 3 en 4: de klas zegt A na regel 3 (11) en wat er in vakje 3 komt (11).
- Jij doet regel 5 tot en met 7 alleen. Daarna controle 4.

Antwoord in de tabel (A, B, wat er in het geheugen verandert):

| Regel | A | B | Geheugen |
| --- | --- | --- | --- |
| 1 | 9 | | |
| 2 | 9 | 2 | |
| 3 | 11 | 2 | |
| 4 | 11 | 2 | adres 3 wordt 11 |
| 5 | 11 | 4 | |
| 6 | 7 | 4 | |
| 7 | 7 | 4 | adres 6 wordt 7 |

Na afloop: 4, 9, 2, 11, 8, 1, 7, 3.

## Zelfstandig werken

**Slide 14, 10 minuten.** Begin pas als controle 3 en 4 goed gingen. Anders eerst opdracht 2 klassikaal afmaken en de zelfstandige tijd inkorten. De opdrachten zijn op papier; er is geen computer nodig in de les.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 3 en 4; vwo opdracht 4 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 6 is huiswerk.
- Klaar: opdracht 6, onderdeel a en b op papier.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | Welk onderdeel doet dit? (processor, werkgeheugen of opslag; zes situaties) | in de les | overslaan | 4 |
| 4 | vastzetting | Een tweede programma uitvoeren (zeven regels) | in de les | in de les | 4 havo, 3 vwo |
| 5 | synthese | Een programma schrijven en redeneren (twee registers, waarom geen snel geheugen voor alles) | extra | in de les | 6 |
| 6 | verdieping | Het geheugen in Python nabouwen met een lijst | huiswerk | huiswerk | 12 |

Havo: opdracht 3 (4) en 4 (4), twee minuten ruimte. Vwo: opdracht 4 (3) en 5 (6), één minuut ruimte. Wie klaar is, begint aan opdracht 6 op papier (a en b).

**Huiswerk:** opdracht 6, ongeveer 12 minuten inclusief het opstarten van de computer en Thonny, voor beide routes. Havo: wat van opdracht 4 niet af is erbij (hoogstens 3 minuten). Vwo: wat van opdracht 5 niet af is erbij (hoogstens 4 minuten).

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 4 (de makkelijkste) en gaat daarna zelfstandig verder. Ik geef opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Wat is je volgende stap?", bij opdracht 4 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat doet de processor? Wat doet het werkgeheugen? Wat doet de opslag? (doel 1; de processor rekent en voert opdrachten uit, het werkgeheugen bewaart tijdelijk wat nu gebruikt wordt, de opslag bewaart blijvend)
2. Voer uit: LEES 2 naar A (adres 2 bevat 8), A = A + A, SCHRIJF A naar 5. Wat staat op adres 5? (doel 2; 16)
3. Je typt een verslag en de stroom valt uit. Wat is weg? (doel 3; alles wat je niet had opgeslagen)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 2 en noteer ik per antwoord het percentage. Vraag 2: 16 … %, 8 … %, 4 … %, anders … %. Vraag 1 en 3: goed … %, fout … %. Wie 8 schrijft, heeft de A = A + A gemist; wie 4 schrijft, verdubbelt het adres 2 in plaats van de inhoud 8. Is minder dan 80% goed bij vraag 2, dan doe ik aan het begin van E1.3 één extra opdrachtenreeks van drie regels op het bord voor ik verder ga (zie E1.3, Voorkennis activeren). Slide 16 is de vooruitblik: vandaag gaf ik de opdrachten. Een echte processor krijgt ze niet van mij maar uit het geheugen. In E1.3 spelen we zelf die processor, met een eigen kleine machine.

## Differentiatie havo/vwo

- **Havo:** de onderdelen herkennen (opdracht 3) en een programma van LEES, SCHRIJF en rekenen uitvoeren (opdracht 2 en 4).
- **Vwo:** dezelfde kern, maar in opdracht 5 zelf een programma schrijven (twee getallen van plaats verwisselen: dat lukt alleen met twee registers) en redeneren waarom een computer niet alleen uit razendsnel geheugen bestaat (duur, weinig ruimte, en snel geheugen vergeet bij stroomuitval).
- **Sneller klaar (beide):** opdracht 6.
- **Meer steun nodig:** opdracht 2 nog eens, met de tabel alvast getekend; bij opdracht 3 de drie onderdelen bovenaan op een kaartje.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Het nummer van een vakje | adres | Het nummer dat je tegen het geheugen zegt | 3 in "LEES 3" | De 7 die je terugkrijgt |
| Het getal in een vakje | inhoud | Het getal dat het geheugen teruggeeft | 7 in vakje 3 | Het nummer van het vakje |
| Geheugen dat vergeet | werkgeheugen | Snel geheugen voor wat nu gebruikt wordt, leeg bij stroomuitval | Waar de kopie van Word staat | De SSD of harde schijf (dat is de opslag) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het geheugen rekent mee | Antwoord C bij controle 1 | Bij elke klik zeggen wie rekent (slide 8) | Slide 8: het geheugen bewaart en antwoordt, de processor rekent | Hypothese |
| Lezen haalt het getal weg | Antwoord A of B bij controle 2 | De klas voorspelt wat er in vakje 3 staat na het lezen | Slide 8, klik 2: het vakje heeft na het lezen dezelfde inhoud | Hypothese |
| Adres en inhoud door elkaar | Antwoord A bij controle 1, 4 bij het exit-ticket | Elke keer dezelfde zin: "Ik zeg een adres, ik krijg een inhoud" | De kluisjes: het nummer erop is het adres, wat erin zit de inhoud | Hypothese |
| "Geheugen" is één ding | Antwoord A of B bij controle 3 | Altijd "werkgeheugen" of "opslag" zeggen, nooit alleen "geheugen" | Slide 10: werkgeheugen vergeet, opslag onthoudt; in de winkel heet de opslag vaak "geheugen" | Hypothese |
| Een programma draait vanuit de opslag | Een leerling zegt dat Word direct in de opslag werkt | Slide 10, klik 1 laten voorspellen | Slide 10, klik 1: er gaat een kopie naar het werkgeheugen | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- E1.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. De wisbordjes dienen de controlemomenten bij doel 1, 2 en 3.
- De kluisjes op slide 4 zijn een interactieve component (doel 2: de leerling ontdekt adres en inhoud) die ik zelf bedien (hangt niet aan het kliknummer; "Opnieuw" zet alle kluisjes terug). Slide 8 en 10 hangen aan het kliknummer, dus terugklikken en direct springen werken.
- Geen computer nodig voor de leerlingen in de les; opdracht 6 (huiswerk) heeft Python nodig (3.11 of nieuwer, bijvoorbeeld Thonny).
- Feiten: ik noem alleen dat de opslag trager is dan het werkgeheugen, geen getal. Er is niets wat ik niet kon nakijken. De omschrijving van een byte als 0 tot en met 255 komt uit C4.1.
